/* Authored prompts for the date and detail questions drawn in app.js.
   Study loads these alongside the card backgrounds. Scheduling only needs
   the source rows, so it works without fetching any of this text. */
(() => {
  "use strict";

  // The short data labels often refer to a different subject from the card.
  // Keep the relationship in a complete sentence, available before the background
  // loads. @ marks the card name and [text] a name without an answer or date in it.
  // {on:Signed} inserts "on _____" only for Signed. {Signed} always needs a
  // date in that position, so show the source value when asking about another
  // event. A #2 distinguishes the second date under one label.
  const REVIEWED_DATES = {
    "wh-437": ["Byzantine writers traditionally dated the founding of the Greek settlement of Byzantion to {Byzantion}, centuries before Constantine built @ on the same site.", "Constantine the Great inaugurated @ {on:Inaugurated} where the Greek settlement of Byzantion had stood, giving the Roman Empire a new capital on the Bosporus.", "Crusaders and Venetians stormed @ from the harbour {on:Crusader capture} during the Fourth Crusade, beginning a period of Latin rule that lasted until 1261.", "The forces of the Ottoman sultan Mehmed II captured @ {on:Ottoman conquest} after breaking through the land walls that had protected the Byzantine capital."],
    "ww2-001": ["The clash between Japanese and Chinese forces at the Marco Polo Bridge {on:Start} marked the beginning of full-scale war in China before the @ reached Europe."],
    "ww2-002": ["The German delegation signed the [Armistice] at Compiègne {on:Signed}, several hours before the guns fell silent on the Western Front of the First World War."],
    "ww2-003": ["The @ met from {Ran} as delegates from 32 countries gathered to negotiate the peace settlements that followed the First World War."],
    "ww2-004": ["The Allied powers and Germany signed the @ {on:Signed}, and its provisions came into force {on:In force}, including restrictions on the size of the German army."],
    "ww2-005": ["Germany signed the Treaty of Versailles {on:Signed} and accepted responsibility under @ for the loss and damage caused by the First World War.", "The Treaty of Versailles came into force {on:In force}, making @ the legal basis for the Allied demand that Germany pay reparations."],
    "ww2-006": ["The Reparation Commission notified Germany {on:Sum fixed} that its @ totalled 132 billion gold marks and later revised the schedule of payments {in:Postponed} at Cannes."],
    "ww2-007": ["The Treaty of Versailles, signed {on:Created}, provided for the creation of the @ to give the newly independent Polish state access to the Baltic Sea."],
    "ww2-008": ["By {Empires ended}, four empires had collapsed or faced dissolution as the First World War ended, leaving room for new @ in Europe.", "In the census of {Poland}, ethnic Poles accounted for about 69% of the population of Poland, one of the @ of postwar Europe."],
    "ww2-009": ["The Hungarian delegation signed the @ {on:Signed} and the Hungarian parliament ratified it {on:Ratified}, accepting the loss of much of the former kingdom’s territory."],
    "ww2-010": ["Turkey and the Allied powers signed the @ {on:Signed} after two rounds of negotiations that replaced the earlier settlement imposed at Sèvres.", "The two rounds of negotiations that produced the @ spanned the period from 20 November {Talks}, with a break between the sessions in Switzerland.", "The Turkish assembly proclaimed a republic {on:Republic}, a few months after the signing of the @ had settled the terms of peace with the Allies."],
    "ww2-011": ["The Covenant signed at Versailles {on:Covenant} established the [League of Nations mandate] system, whose supervisory commission first met in Geneva {in:Commission} to review reports from the administering powers.", "Iraq gained independence {in:Independent} and Lebanon declared its independence {in:Independent#2}, both having come under the [League of Nations mandate] system after the First World War."],
    "ww2-012": ["The @ existed from {In existence} as an international organisation dedicated to preserving peace through cooperation among its member states.", "Representatives of the member states of the @ gathered in Geneva {on:First Assembly} for the first meeting of its Assembly after the First World War."],
    "ww2-013": ["The Republican politician @ represented Massachusetts in the United States Senate {from:Senator} and helped defeat an attempt {in:Treaty defeated} to ratify the Treaty of Versailles."],
    "ww2-014": ["The Allied counteroffensive began {in:Army beaten} and the German army command sought an armistice {in:Armistice sought}, contradicting the @ that civilians had betrayed an undefeated army.", "Paul von Hindenburg lent credibility to the @ in parliamentary testimony {on:Hindenburg} and later appointed Adolf Hitler chancellor {on:Hitler appointed} as president of Germany."],
    "ww2-015": ["The German republic later known as the @ was proclaimed in Berlin {on:Proclaimed}, its constitution was signed {on:Constitution} and Hitler became chancellor {on:Ended} as parliamentary rule collapsed."],
    "ww2-016": ["Naval mutinies {in:Naval mutinies} helped trigger the @, during which Philipp Scheidemann proclaimed a republic in Berlin {on:Republic} as the imperial government collapsed.", "Germans elected a national assembly {on:Assembly elected} during the @, and further fighting in the streets of Berlin {in:Berlin fighting} left nearly 1,200 people dead."],
    "ww2-017": ["The order {on:Ehrhardt brigade} to dissolve the Ehrhardt brigade helped provoke the @, which began in Berlin {on:Putsch began} and collapsed {on:Collapsed} in the face of a general strike.", "German foreign minister Walther Rathenau was shot dead in Berlin {on:Rathenau shot} by members of a group formed by veterans of the failed @."],
    "ww2-018": ["French and Belgian troops began the @ {on:Troops entered}, the German government ended passive resistance {on:Resistance ended} and the last occupying forces withdrew {in:Troops left} under the Dawes Plan."],
    "ww2-019": ["During the @, the face value of the largest banknote reached 100 trillion marks {in:Highest note} as savings lost much of their purchasing power.", "Germany introduced the Rentenmark {on:Rentenmark} to halt the crisis of @ and later introduced the Reichsmark {on:Reichsmark} under the new monetary arrangements."],
    "ww2-020": ["The committee of experts chaired by Charles Dawes presented its report on German reparations {on:Report}, setting out the proposals that became the @.", "The London settlement on German reparations endorsed the @ {on:Ratified}, and the Young Plan replaced it {in:Replaced} with a new schedule of payments."],
    "ww2-021": ["The conference that produced the @ opened in Switzerland {on:Conference} and the negotiators agreed {on:Treaties} to guarantee Germany’s western borders.", "Germany joined the League of Nations {on:League entry} after negotiating the @ but broke the guarantees of its western borders {on:Broken} by remilitarising the Rhineland."],
    "ww2-022": ["Aristide Briand approached the United States {in:Briand’s letter} about renouncing war, an initiative that led to the signing of the @ in Paris {on:Signed} by 15 countries.", "By {Signatories}, 63 states had joined the @, which sought to outlaw war as an instrument of national policy in international relations.", "Japan’s invasion of Manchuria {in:First test} posed the first major test of the @ and exposed the lack of a means to enforce it."],
    "ww2-023": ["German output rose by about half over the years {Recovery}, a period of economic recovery often called the @ in Germany.", "The Reichstag passed a national unemployment insurance law {in:Insurance law} during the @, establishing a right to benefits for workers who lost their jobs.", "By {Unemployed}, unemployment in Germany had reached five million, far beyond the 700,000 people the insurance scheme established during the @ was designed to support.", "Germany’s coalition government collapsed {in:Coalition broke} over the funding of the unemployment insurance system introduced during the economic recovery of the @."],
    "ww2-024": ["The @ met in Italy {in:Conference} to discuss the economic reconstruction of Europe and the return of Soviet Russia to international trade.", "The United States declined to attend the @ {in:United States} despite Allied hopes of bringing Soviet Russia back into the European trading system.", "During the @, Germany and Soviet Russia signed the Treaty of Rapallo {on:Rapallo}, restoring diplomatic relations between the two former enemies.", "The United States withheld diplomatic recognition from the Soviet Union until {US recognition}, more than a decade after declining to attend the @."],
    "ww2-025": ["German foreign minister Walther Rathenau signed the @ with Soviet Russia {on:Signed} and was assassinated {on:Rathenau shot} in Berlin just ten weeks later.", "Germany and the Soviet Union followed the @ with the Treaty of Berlin {on:Berlin Treaty}, promising neutrality if either country came under attack."],
    "ww2-026": ["The nine powers attending the @ met from {Conference} to negotiate limits on naval armaments and settle competing claims in the western Pacific.", "After Japan attacked Shanghai {in:US released}, the United States questioned its obligation to observe the naval limits negotiated at the @ a decade earlier.", "The naval limits negotiated at the @ were due to expire {in:Limits expired} under the terms agreed at a later conference held in London {in:Limits expired#2} by the naval powers."],
    "ww2-027": ["The @ opened in Geneva {on:Conference} and received a fresh proposal {on:Hoover plan} from US president Herbert Hoover for substantial reductions in armaments.", "Germany announced its withdrawal from the @ {on:Germany left} and the powers pursued parallel negotiations {in:Final phase} as efforts to secure a general agreement on arms limits faltered."],
    "ww2-028": ["The @ covered the years {Biennio rosso} and brought a wave of strikes, land seizures and factory occupations to Italy after the First World War.", "The Italian parliament elected during the @ sat from {Parliament} after Italy held its first general election under proportional representation."],
    "ww2-029": ["Woodrow Wilson appealed to the Italian people {on:Wilson’s appeal} over the Adriatic dispute, fuelling Italian nationalist claims of a @ at the Paris Peace Conference.", "The Italian delegation stayed away from the Paris Peace Conference {from:Italy absent} during the dispute over Fiume that helped popularise the idea of a @.", "Gabriele d’Annunzio seized Fiume {in:Fiume seized} to protest against Italy’s supposed @ and was driven out {in:Fiume settled} after the city was declared independent."],
    "ww2-030": ["Article 156 of the Treaty of Versailles, signed {in:Article 156}, settled the @ in Japan’s favour by transferring German rights in the Chinese province.", "The May Fourth protests broke out in China {in:May Fourth} over the handling of the @, and Japan agreed {in:Returned} to return the leased territory to China."],
    "ww2-031": ["The League of Nations presented a draft Covenant without Japan’s @ {on:Draft reported} and a revised proposal received majority support {on:Second try} but failed to secure unanimous approval.", "Japan expressed its regret at the rejection of the @ in a plenary session {on:Plenary}, several years before the United States barred Japanese immigration {in:US exclusion} by law."],
    "ww2-032": ["Germany’s reparations bill was fixed {in:Reparations} at 132 billion gold marks, adding to the international debts that complicated the postwar return to the @.", "Britain abandoned the @ {in:Britain off gold} as the financial crisis deepened and pressure mounted on the Bank of England’s reserves of gold.", "By {Defaults}, almost every European debtor except Finland had defaulted on its war loans to the United States amid the collapse of the international @.", "The United States suspended domestic convertibility of dollars into gold {in:Britain off gold#2}, following Britain in abandoning the @ during the Great Depression."],
    "ww2-034": ["The downturn that became the @ began in the United States {in:Began}, several weeks before the collapse of share prices on Wall Street.", "By {Money supply}, the American money supply had fallen by nearly 30% from its level in the autumn of 1930 as the @ deepened.", "The contraction in the American economy during the @ reached its low point {in:Bottom}, the month President Roosevelt declared a national bank holiday.", "The value of world trade fell by about two thirds over the years {World trade} as the @ spread beyond the United States."],
    "ww2-035": ["Hermann Müller’s coalition collapsed {on:Müller falls} and President Hindenburg appointed Heinrich Brüning chancellor {on:Brüning named}, beginning a period of frequent resort to emergency decrees under @.", "By {Unemployed}, unemployment in Germany had risen above six million during the crisis in which successive chancellors relied on emergency decrees under @.", "President Hindenburg appointed Adolf Hitler chancellor of Germany {in:Hitler named} after a series of presidential cabinets had relied on emergency decrees under @ to govern."],
    "ww2-036": ["King Victor Emmanuel III appointed Mussolini prime minister {in:Mussolini named} after the March on Rome, bringing @ to power in Italy for the first time.", "The transformation of Italy into a one-party state under @ took about seven years from Mussolini’s appointment as prime minister {in:One-party state} after the March on Rome.", "The official account of @ appeared under Mussolini’s name {in:Doctrine}, several years before the Italian regime introduced racial laws {in:Racial laws} that targeted Jews."],
    "ww2-037": ["@ founded the Fasci Italiani di Combattimento in Milan {on:Fasci founded} before becoming prime minister of Italy following the Fascist March on Rome.", "The first period in power of @ lasted through the years {In power}, beginning after the March on Rome and ending with his removal by the king."],
    "ww2-038": ["Fascist columns began moving towards the capital on the night of {Columns move} during the @, putting pressure on the king to appoint Mussolini prime minister.", "King Victor Emmanuel III appointed Mussolini prime minister {on:Appointed} after the Fascist mobilisation known as the @ brought thousands of supporters towards the capital."],
    "ww2-039": ["Mussolini’s government passed the laws known as the @ {from:Passed}, dismantling political opposition and consolidating the dictatorship in Italy through a series of measures.", "An attempt on Mussolini’s life in Bologna {in:Public security} preceded the consolidated public security law enacted {on:Bologna attempt} as part of the @ in Italy.", "By {Special Tribunal}, the Special Tribunal set up under the @ was already trying cases against political opponents of Mussolini’s regime in Italy."],
    "ww2-040": ["Italy passed laws regulating trade unions and employers’ organisations {in:Syndical laws} and created a Ministry of Corporations {in:Ministry created} as part of its efforts to build a @.", "Fascist Italy issued the Charter of Labour {in:Carta del Lavoro} and widened the powers of the National Council of Corporations {in:Council} as it developed its @."],
    "ww2-041": ["The official film of the March on Rome appeared {in:Official film} and a Munich publisher released a German biography of Mussolini {in:German life} as the cult of the @ spread.", "Hitler took power in Germany {in:A German Führer} as admirers of Mussolini’s cult of the @ promoted their own leader under the title of Führer.", "Mussolini proclaimed an Italian empire {in:Empire} after the conquest of Ethiopia, giving the Fascist regime a new theme for its cult of the @."],
    "ww2-042": ["Italian troops crossed the Ethiopian frontier {on:Start} at the start of the @ and entered the capital Addis Ababa {on:End} after seven months of fighting."],
    "ww2-044": ["@ launched the Beer Hall Putsch in Munich {on:Beer Hall Putsch} and later became chancellor of Germany {on:Chancellor from} when President Hindenburg appointed him to head a coalition."],
    "ww2-045": ["The German Workers’ Party was founded in Munich {on:Founded} and adopted the name National Socialist German Workers’ Party {on:Renamed}, commonly abbreviated to @ in German.", "The @ established its paramilitary wing, the Sturmabteilung, {in:Militia} and Hitler reconstituted the party {in:Refounded} after the ban imposed following the Beer Hall Putsch."],
    "ww2-046": ["Hitler and his supporters attempted to seize power in Munich {from:Attempted} in the @, and Hitler stood trial for treason {in:Trial} before a Bavarian court."],
    "ww2-047": ["Hitler began work on @ in Landsberg prison {in:Begun} and published the first volume {in:Published} after his release from prison following the failed Beer Hall Putsch.", "By {Printed}, more than 12 million copies of @ had been printed, and the German copyright expired at the end of {Copyright} under the term then in force."],
    "ww2-048": ["The idea of a German @ gained currency during the war of {Idea} before the Nazi Party defined membership in its national community by descent.", "The Nazi Party set out its ancestry requirements for membership of the @ in its programme {in:Programme} and came to power in Germany {in:In power} under Adolf Hitler."],
    "ww2-049": ["The emergence of @ in the {Racial form} gave older forms of hostility towards Jews a new justification based on supposedly hereditary differences.", "The forgery known as the Protocols of the Elders of Zion appeared around {Forged plot} and helped spread the conspiracy theories associated with @ across Europe.", "The Nazi Party gave political expression to @ {in:In the programme} when its programme excluded Jews from citizenship on the basis of supposed descent."],
    "ww2-050": ["Friedrich Ratzel coined the term @ {in:Coined}, long before the Nazi leadership used the idea to justify the conquest of territory in eastern Europe.", "The German advance to Minsk {in:In the east} during the First World War preceded Hitler’s plans to conquer territory in eastern Europe for German @.", "Hitler published the two volumes of Mein Kampf {from:In the book} and began pursuing his plans for German @ by force {in:Acted on} with the invasion of Poland."],
    "ww2-051": ["The Nazi Party adopted a programme defining membership by descent {in:Programme} and took power in Germany {in:In power} with a racist ideology based on a supposed @."],
    "ww2-052": ["Hermann Müller’s coalition fell {on:Coalition falls} several months before the [Reichstag election] {in:Election}, when the Nazi Party won nearly a fifth of the vote.", "After its breakthrough in the @, the Nazi Party became the largest party in the Reichstag {in:Largest party} with 37.3% of the vote."],
    "ww2-053": ["Chancellor Franz von Papen used emergency powers under Article 48 {on:Coup} to depose Otto Braun’s Prussian government in the coup known as the @."],
    "ww2-054": ["President Hindenburg appointed Hitler chancellor {on:Appointed} at the start of the Nazi seizure of power known in German as the @.", "By {One party}, the Nazi seizure of power known as the @ had transformed Germany into a one-party state under Adolf Hitler."],
    "ww2-055": ["The @ broke out in Berlin {on:Fire} and President Hindenburg signed an emergency decree {on:Decree} suspending constitutional protections before the election held {on:Election} under Nazi intimidation."],
    "ww2-056": ["The Reichstag passed the @ {on:Passed}, giving Hitler’s cabinet the power to legislate without parliamentary approval even when its laws violated the constitution.", "The deputies who passed the @ had been elected under the emergency decree issued {on:Elected under} after the burning of the Reichstag in Berlin.", "By {One party}, Germany had become a one-party state following the passage of the @, which transferred legislative powers to Hitler’s cabinet."],
    "ww2-057": ["The Nazis gained legislative powers through the Enabling Act {in:Instrument} and used them to advance @ by purging the civil service {on:Civil service} and abolishing independent trade unions {in:Unions} across Germany.", "By {One party}, the Nazi policy of @ had eliminated competing political parties and left the Nazi Party as the only legal party in Germany."],
    "ww2-058": ["The Nazis destroyed the independent trade unions {on:Unions dissolved} and eliminated rival political parties {from:Parties banned} as the @ brought workers and employers into a single organisation.", "Robert Ley took charge of the @ {in:Led by} after the Nazi regime had abolished the independent trade unions and denied workers the right to strike."],
    "ww2-059": ["The Nazi leadership carried out the purge known as the @ {from:Purge} and declared the killings lawful {on:Declared lawful} in a measure retroactively authorising the violence."],
    "ww2-060": ["The passage of the Enabling Act {in:Enabling Act} and the death of President Hindenburg {on:Hindenburg dies} helped Hitler concentrate political authority in his own hands in accordance with the @."],
    "ww2-061": ["The @ began as a bodyguard for Hitler {in:Founded} and Heinrich Himmler took command {in:Himmler}, eventually building it into a powerful organisation within the Nazi regime.", "The @ gained independence from the SA after the purge of {Independent}, and Hitler appointed Himmler chief of the German police {in:All police} as SS power expanded."],
    "ww2-062": ["The Nazis had centralised the @ by the end of {Centralised}, bringing the political police forces of the German states under a single command.", "The @ became part of the Security Police under Reinhard Heydrich {in:Security Police} and later entered the Reich Security Main Office {in:Into the RSHA} as its secret state police department."],
    "ww2-063": ["The Nazis opened their first [concentration camp] facilities for political opponents {in:First camps}, shortly after Adolf Hitler became chancellor of Germany and began suppressing opposition.", "The Nazis opened the Dachau @ {on:Dachau opens} and its commandant Theodor Eicke issued disciplinary regulations {in:Regulations} that became a model for other camps."],
    "ww2-064": ["The ministry responsible for @ was established {in:Ministry founded} under Joseph Goebbels to control the press, radio, cinema and other aspects of German cultural life.", "Joseph Goebbels served as the minister responsible for @ from {Minister}, controlling much of Germany’s public cultural life under Hitler.", "An antisemitic campaign of @ helped prepare the German public for the Nuremberg race laws announced {in:Timed before} at the party rally in Nuremberg."],
    "ww2-065": ["@ served as Nazi district leader of Berlin {from:Berlin Gauleiter} and became Reich minister for propaganda {on:Reich minister} after Hitler took power in Germany."],
    "ww2-066": ["The main wave of Nazi @ took place across German university towns {in:Main burnings} as students destroyed works they considered unworthy of German culture.", "The public @ in Berlin took place {on:Berlin} when students threw thousands of volumes into a bonfire and Joseph Goebbels addressed the crowd."],
    "ww2-067": ["The Nazi boycott of Jewish businesses {on:Boycott} preceded the civil service law enacted {on:Civil service law} that introduced the @ to exclude Jews from government employment.", "By {Restrictions}, German authorities had imposed more than 400 restrictions on Jews, extending discrimination beyond the exclusions first imposed under the @.", "The Nuremberg Laws of {Redefined} and their implementing regulations defined Jewish ancestry more systematically than the earlier rules associated with the @ in Germany."],
    "ww2-068": ["The Nazi regime announced the @ {on:Announced} and issued a regulation {on:Definition} defining whom it classified as Jewish by counting a person’s Jewish grandparents."],
    "ww2-069": ["The Nazi pogrom known as @ took place {from:Riot}, when attackers burned synagogues, smashed Jewish businesses and assaulted Jews across Germany and Austria."],
    "ww2-070": ["Delegates from 32 countries met at the @ {from:Conference} to discuss the growing number of refugees seeking to escape Nazi persecution in Europe.", "By {Emigrated by 1938}, about 250,000 Jews had emigrated from Germany, and the @ brought together representatives of 32 countries to consider the refugee crisis."],
    "ww2-071": ["The German liner [St Louis] sailed from Hamburg {on:Sailed} with almost 1,000 refugees and returned to Europe {in:Returned} after Cuba and the United States refused them entry."],
    "ww2-072": ["The German authorities ordered the reporting of children with certain disabilities {on:Reporting decree}, a step towards the wider programme of killing associated with @.", "The centralised programme of killing disabled patients by gas at six centres under @ ran from {Gassings} before Hitler ordered a halt to that phase.", "Hitler ordered a halt to the centralised gassings under @ {in:Halted}, although the killing of disabled patients by other means continued in Germany."],
    "ww2-073": ["The German criminal code included @ from {In the code} and the Nazis broadened its scope {in:Rewritten} to make it easier to prosecute men for homosexual acts."],
    "ww2-074": ["The Vatican signed a concordat with Nazi Germany {on:Concordat} before Protestant opponents of state control issued the Barmen Declaration {in:Barmen declaration} as a foundation of the @.", "The German authorities arrested more than 700 pastors {in:Pastors arrested} after members of the @ protested against Nazi interference in religious life.", "While the Protestant @ faced Nazi repression, Pope Pius XI issued an encyclical {on:Papal encyclical} condemning breaches of the German government’s agreement with the Catholic Church."],
    "ww2-075": ["Germany openly reintroduced military @ {on:Conscription} and signed a naval agreement with Britain {on:Naval treaty} allowing a German fleet larger than the Versailles settlement permitted.", "After restoring @, Hitler sent troops into the demilitarised Rhineland {on:Rhineland} and wrote a memorandum {in:Autarky memo} calling for economic self-sufficiency to prepare Germany for war."],
    "ww2-076": ["@ returned to head the Reichsbank {from:Reichsbank head} and helped establish the Mefo company {in:Mefo company} to finance German rearmament through a system of credit bills."],
    "ww2-077": ["Hitler wrote a memorandum on economic self-sufficiency {in:Memorandum} and launched the @ {in:Plan begins} under Hermann Göring to prepare Germany for war.", "Hitler intended the @ to make the German economy ready for war by {Deadline}, four years after placing Hermann Göring in charge of the programme."],
    "ww2-078": ["The Nazis began putting their vision of a @ into practice {in:Promised} after taking power in Germany, excluding Jews and other groups from the national community."],
    "ww2-079": ["The Nazi Party founded the @ in Weimar {on:Founded} and the organisation had about 100,000 members {in:Members} when Hitler came to power in Germany.", "Germany placed young people under the authority of the @ by law {on:Compulsory}, and membership had reached about 7.2 million by {Peak} under Nazi rule."],
    "ww2-080": ["The Nazis condemned swing music from {Music condemned} and passed a youth law {in:Youth service} that put pressure on independent groups such as the @ to conform.", "Opposition to Nazi conformity took many forms, from the protest that led to the arrest of 700 pastors {in:Confessing protest} to the musical gatherings of the @.", "The White Rose distributed leaflets in Munich {from:Munich leaflets} while other young Germans, including the @, defied the Nazi regime through their choice of music."],
    "ww2-081": ["The Meiji Constitution was promulgated {on:Constitution} and the first Imperial Diet convened {in:Diet opened}, establishing the framework of parliamentary government in the @.", "The postwar constitution took effect {on:Dissolved}, replacing the Meiji Constitution and ending the political system under which the @ had fought the Second World War."],
    "ww2-082": ["Taiwan became part of the @ {in:Taiwan} after the war with China, and the Treaty of Portsmouth {in:Portsmouth} confirmed further Japanese gains after the war with Russia.", "Japan annexed Korea {in:Korea annexed} and seized German islands in the Pacific {in:Pacific islands} as the @ continued to expand beyond the Japanese home islands."],
    "ww2-083": ["Japan imposed a protectorate on Korea {on:Protectorate} and signed a treaty of annexation {on:Annexation} before installing the @ to administer the colony.", "The March First independence movement challenged the @ {on:Independence movement}, decades before Japanese colonial rule ended {in:Ended} with Japan’s defeat in the Second World War."],
    "ww2-084": ["The political movement known as @ flourished {from:Era} and saw the formation {in:First party cabinet} of Japan’s first party cabinet under Hara Takashi.", "Japan extended the vote to adult men {in:Manhood suffrage} during the period of @, which ended with the assassination of Prime Minister Inukai Tsuyoshi {on:Ended} by naval officers."],
    "ww2-085": ["Japan introduced national conscription {in:Founded} to build the @ and issued an imperial rescript {in:Direct rescript} stressing the direct loyalty of soldiers to the emperor.", "Japan introduced a rule {in:Serving-officer ministers} requiring the army minister to be a serving officer, giving the @ considerable influence over the formation of cabinets.", "The @ was dissolved {in:Dissolved} following Japan’s defeat in the Second World War and the beginning of the Allied occupation of the country."],
    "ww2-086": ["The @ was active {from:Active} within the Japanese army and became embroiled in the struggle over military leadership that led to General Nagata’s murder {on:Nagata murdered} in Tokyo.", "The failure of the military uprising in Tokyo {on:Rising} led to a purge of the @ {in:Purged} that ended its influence in the Japanese army."],
    "ww2-087": ["The @ began {on:Date} with an explosion on the South Manchuria Railway near Mukden, and the Lytton Commission reported {in:Reported by} on the subsequent Japanese occupation."],
    "ww2-088": ["Japan formed the @ {in:Formed} to guard its interests in southern Manchuria, where its garrison numbered about 10,000 soldiers {in:Garrison} before the Mukden Incident.", "The Japanese @ occupied Manchuria {from:Occupied Manchuria} after an explosion on the railway near Mukden provided a pretext for military action against Chinese forces."],
    "ww2-089": ["Provincial leaders issued a declaration of independence {on:Declared} before the organic law of @ established a regency {on:Organic law} under the former Chinese emperor Puyi.", "The Japanese puppet state of @ collapsed {in:Ended} when Soviet forces invaded Manchuria in the closing days of the Second World War."],
    "ww2-090": ["The League of Nations appointed the commission responsible for the @ {in:Commission appointed} and its members visited Manchuria {in:In Manchuria} to investigate the Japanese occupation.", "The commission signed the @ {on:Signed} and the League of Nations Assembly adopted its findings {in:Adopted by Assembly} despite objections from the Japanese delegation."],
    "ww2-091": ["The Assembly vote on Manchuria {on:Assembly vote} prompted the [Japanese withdrawal from the League of Nations], for which Tokyo gave formal notice {on:Notice given} under the Covenant.", "The @ took effect {on:Effective}, two years after Japan gave formal notice in response to the League’s findings on the occupation of Manchuria."],
    "ww2-092": ["Rebel army officers launched the [military uprising in Tokyo] {on:Rising} and loyal forces suppressed it {on:Suppressed} after the emperor demanded an end to the revolt.", "The Japanese cabinet of Prime Minister Okada fell {on:Cabinet fell} in the aftermath of the @, a failed military uprising in Tokyo."],
    "ww2-093": ["Japan’s army and navy ministers agreed on a draft of the @ {on:Drafted}, the five ministers approved it {on:Approved} and a signed statement followed {on:Signed statement} outlining expansion overseas."],
    "ww2-094": ["Japan adopted the phrase @ {in:Phrase adopted} to describe a proposed regional order that it claimed would free Asian countries from western colonial rule.", "Japanese ministers met {on:Planning meeting} to plan the new regional order that the government would promote under the name of the @.", "The Japanese project for a @ collapsed {in:Ended} when Japan surrendered to the Allies and lost control of its overseas empire."],
    "ww2-095": ["Japanese and Chinese troops clashed near Beijing {on:Date} in the @, and a proposal for a local truce followed {on:Truce proposed} as the fighting threatened to spread."],
    "ww2-096": ["Fighting at the Marco Polo Bridge {on:Start} marked the outbreak of the @, which ended {on:End} with the formal surrender of Japan to the Allies."],
    "ww2-098": ["Japanese troops captured the Chinese capital {on:City fell} immediately before the @, in which soldiers killed large numbers of civilians and disarmed prisoners of war."],
    "ww2-099": ["Chiang Kai-shek’s detention at Xi’an {from:Xi’an detention} helped bring about the @, and the Communists published their manifesto {in:Manifesto} calling for cooperation against the Japanese invasion.", "The New Fourth Army incident {in:Ended} effectively ended military cooperation between the Nationalists and Communists in the @ against Japan, although the alliance formally survived."],
    "ww2-100": ["The undeclared fighting known as the @ took place {from:Period} along the frontiers separating the Soviet Far East and Mongolia from Japanese-controlled Manchuria.", "The @ included fighting at Lake Khasan {from:Lake Khasan} and a larger campaign near Nomonhan {from:Nomonhan} involving Japanese, Soviet and Mongolian troops."],
    "ww2-1000": ["Delegates adopted the @ {on:Adopted} to establish the International Criminal Court, and the treaty entered into force {on:In force} after receiving the necessary ratifications."],
    "ww2-101": ["The @ began along the disputed frontier between Mongolia and Manchukuo {on:Opened} and ended {in:Ended} with the defeat of the Japanese Kwantung Army.", "After the @, Japan and the Soviet Union agreed on the disputed boundary {on:Boundary agreed} and signed a neutrality pact {on:Neutrality Pact} to reduce the risk of further fighting."],
    "ww2-102": ["Japan’s defeat at Khalkhin Gol {from:Khalkhin Gol} helped shift attention towards the @, and military planners redirected resources {in:Funds switched} from preparations for war against the Soviet Union.", "Japan signed the Tripartite Pact {on:Tripartite Pact} and moved troops into French Indochina {from:Into Indochina} as it pursued its strategy of a @ towards the resources of Southeast Asia."],
    "ww2-103": ["Japanese and German representatives initialled the @ {on:Initialled} and formally signed it {on:Signed} in Berlin, pledging cooperation against the Communist International.", "Italy joined the @ {on:Italy joined} after Germany and Japan had agreed to work together against the activities of the Communist International."],
    "ww2-104": ["Germany, Italy and Japan signed the @ in Berlin {on:Signed}, and Hungary joined {on:Hungary joined} before Bulgaria became a member {on:Bulgaria joined} of the expanding Axis alliance."],
    "ww2-105": ["The Triple Intervention {in:Triple Intervention} and the rejection of Japan’s racial equality proposal at the Paris Peace Conference {in:Paris conference} strengthened arguments for @ among Japanese nationalists.", "Japanese ministers called for an end to outside interference in East Asia {in:East for Asiatics} before Japan announced the Greater East Asia Co-Prosperity Sphere {in:Sphere announced} as an expression of @."],
    "ww2-106": ["The League of Nations Covenant entered into force {on:Covenant in force}, committing its members to the principle of @ against aggression by other states.", "The Manchurian crisis {from:Manchuria} and the League’s failure to halt the Italian invasion of Abyssinia {from:Abyssinia} exposed the weaknesses of @ in the interwar years.", "Germany’s remilitarisation of the Rhineland {in:Rhineland} exposed the limits of @ when the other European powers condemned the move without reversing it."],
    "ww2-107": ["The Mukden Incident {on:Mukden Incident} triggered the crisis over Manchuria that led the United States to announce the @ {in:Doctrine issued} rejecting territorial changes imposed by force.", "The Lytton Report appeared {in:Lytton Report} and the League of Nations adopted it {in:League adopted it}, supporting the principle of nonrecognition expressed in the @ over Manchuria."],
    "ww2-108": ["During the @ the League imposed economic sanctions on Italy {from:Sanctions} while British and French ministers proposed a settlement in Paris {in:Paris proposals} that favoured the invader.", "After the @, Italy and Germany signed a friendship agreement {on:Rome-Berlin Axis} that provided the basis for what Mussolini called the Rome-Berlin Axis."],
    "ww2-109": ["British and French ministers devised the @ in Paris {in:Paris talks}, and public outrage at its concessions to Italy forced British foreign secretary Samuel Hoare to resign {on:Resignation} in London."],
    "ww2-110": ["German troops entered the demilitarised zone {on:Troops entered} and the League Council condemned the [remilitarisation of the Rhineland] {in:League Council} as a breach of Germany’s treaty obligations."],
    "ww2-111": ["Spanish military officers launched an uprising in Spanish Morocco {on:Start} that began the @, which ended {on:End} when General Franco declared victory over the Republic."],
    "ww2-112": ["The @ began recruiting foreign volunteers {in:Formed} to fight for the Spanish Republic, which formally bade them farewell in Barcelona {in:Withdrawn} as they withdrew."],
    "ww2-113": ["The German and Italian air raid known as the @ took place {on:Raid} during the Spanish Civil War and inspired a painting by Pablo Picasso.", "Pablo Picasso painted his response to the @ {in:Picasso's painting} for the Spanish Republic’s pavilion at the international exhibition in Paris that summer."],
    "ww2-114": ["Britain and France agreed {in:Agreement} to promote non-intervention in the Spanish Civil War, and the @ held its first meeting in London {on:First meeting} to coordinate the policy."],
    "ww2-115": ["Germany and Italy agreed {on:Agreement} to pursue a common foreign policy, and Mussolini used the term @ {on:Named} in a speech delivered in Milan.", "Germany and Italy turned the political understanding known as the @ into a formal military alliance {on:Pact of Steel} when they signed the Pact of Steel."],
    "ww2-116": ["German troops entered Austria {on:Troops enter}, the annexation law followed {on:Annexation law} and the Nazis held a tightly controlled plebiscite {on:Plebiscite} to claim popular approval for the @."],
    "ww2-117": ["The Karlsbad Programme demanded autonomy {on:Karlsbad Programme} for Germans in Czechoslovakia, several months before the transfer of the @ to Germany {in:Ceded} under the Munich Agreement."],
    "ww2-118": ["Germany, Britain, France and Italy signed the @ {on:Signed}, allowing German forces to occupy the Sudetenland {from:Occupation} without the participation of Czechoslovakia in the negotiations.", "German forces occupied Bohemia and Moravia {on:Overturned}, destroying the territorial settlement reached under the @ and ending the independence of the Czech lands."],
    "ww2-119": ["Neville Chamberlain served as British prime minister {from:Chamberlain in office} and pursued a policy of @ that culminated in the signing of the Munich Agreement {on:Munich Agreement} with Hitler."],
    "ww2-120": ["The polemic @ appeared in London {in:Published} under the pseudonym Cato, blaming British advocates of appeasement for leaving the country unprepared for war.", "By {Impressions}, the British polemic @ had gone through 26 impressions as readers sought an explanation for the failure of appeasement."],
    "ww2-121": ["@ served as British prime minister {from:Prime Minister} and signed the Munich Agreement {on:Munich Agreement} after travelling to Germany three times during the crisis over Czechoslovakia."],
    "ww2-122": ["German forces occupied the Czech lands {on:Occupied} and Hitler proclaimed the @ {on:Proclaimed}, establishing a system of German rule that lasted until {Ended} in central Europe."],
    "ww2-123": ["Britain announced its guarantee of Polish independence {on:Guarantee} and formalised the @ by treaty {on:Treaty signed} before declaring war on Germany {on:Invoked} following the invasion of Poland."],
    "ww2-124": ["The @ began {on:Invasion}, Italian troops occupied Tirana {on:Tirana occupied} and the Albanian crown was offered to King Victor Emmanuel III {on:Crown offered} after King Zog fled."],
    "ww2-125": ["Germany and Italy signed the @ {on:Signed}, and the approaching invasion of Poland tested the alliance {in:First tested} when Italy indicated that it was unprepared for war."],
    "ww2-126": ["The @ opened {in:Talks opened} with the aim of forming a common front against Germany, and a British and French military mission reached Moscow {in:Military mission} for talks.", "The @ collapsed {in:Abandoned} when the Soviet government chose to conclude a non-aggression pact with Germany instead of an alliance with the western powers."],
    "ww2-127": ["Germany and the Soviet Union signed the @ {on:Signed} in Moscow, and Germany violated the agreement {on:Broken} by launching its invasion of the Soviet Union."],
    "ww2-128": ["Germany and the Soviet Union secretly assigned each other a @ in eastern Europe {on:Signed} and revised the division {on:Revised} after their invasion of Poland."],
    "ww2-129": ["@ served as Soviet foreign commissar {from:Commissar} and pursued a policy of collective security through cooperation with Britain and France against Nazi Germany.", "Stalin dismissed @ as Soviet foreign commissar {on:Dismissed} and replaced him with Vyacheslav Molotov shortly before the Soviet Union began negotiations with Germany."],
    "ww2-130": ["The Treaty of Versailles provided for the creation of the @ when the Allies and Germany signed the treaty {on:Treaty} after the First World War.", "Germany annexed the @ {in:Annexed} at the outset of its invasion of Poland, ending the port’s status under the League of Nations."],
    "ww2-131": ["American @ was particularly influential {from:Dominant} between the end of the First World War and the Japanese attack on Pearl Harbor.", "The United States passed a series of Neutrality Acts {from:Neutrality Acts} reflecting the influence of @, which lost much of its support after Japan attacked Pearl Harbor {on:Ended} in Hawaii."],
    "ww2-132": ["The United States enacted the first of its @ {on:First Act} and renewed it {on:Renewed} to prevent the sale of American arms to countries at war.", "Congress extended the @ {on:Extended} to cover civil wars and lifted the arms embargo {on:Embargo lifted} to allow purchases on a cash-and-carry basis."],
    "ww2-133": ["Franklin Roosevelt delivered the @ in Chicago {on:Speech} and faced questions from reporters {on:Press call} about how the United States might isolate aggressive nations.", "Delegates met in Brussels {from:Brussels} to discuss the war in China following President Roosevelt’s @, which had urged international action against aggression."],
    "ww2-134": ["France voted funds for the @ {on:Law voted}, and the fortified frontier remained relatively quiet {from:Frontier quiet} as the opposing armies faced each other during the Phoney War."],
    "ww2-135": ["The government published a white paper {in:White paper} outlining the need for @ and reached an agreement with Germany {on:Naval agreement} to limit the size of the German navy.", "The introduction of peacetime conscription {from:Conscription} marked a new stage in @ as the threat of war in Europe increased following Germany’s occupation of Prague."],
    "ww2-137": ["The German army had three formations of the type known as a @ {in:Panzer divisions} and deployed five {in:In Poland} for the invasion of Poland."],
    "ww2-138": ["The Italian air power theorist @ published The Command of the Air {in:Book published}, arguing that strategic bombing could decide the outcome of future wars."],
    "ww2-139": ["Germany adopted the name @ for its armed forces {on:Named} and aimed to have an army ready for war by {War-ready by} under its rearmament programme.", "The German @ invaded Poland {on:Invaded Poland}, opening the war in Europe and prompting declarations of war from Britain and France two days later."],
    "ww2-140": ["Hitler outlined his plans for territorial expansion at a meeting {on:Conference} recorded in the @, which his military aide wrote {on:Minuted} from notes taken at the conference.", "Prosecutors introduced the @ as evidence {from:In evidence} at the trial of the leading Nazi defendants before the International Military Tribunal at Nuremberg."],
    "ww2-141": ["The German military leadership issued instructions for @ {on:Plan issued} and launched the invasion of Poland {on:Attack}, with the last major organised resistance ending {on:Last surrender} at Kock."],
    "ww2-142": ["Reinhard Heydrich gave orders for the staged attack known as the @ on {Ordered} to provide a pretext for Germany’s planned invasion of Poland.", "SS men staged the @ {on:Staged} at a German radio station, and Alfred Naujocks later described his role {on:Sworn account} in a sworn statement for the Nuremberg trials."],
    "ww2-143": ["Polish commanders adopted a @ along the frontier {in:Deployment}, leaving their units exposed to encirclement during the German campaign {from:Campaign} to conquer Poland."],
    "ww2-146": ["The Red Army crossed the eastern frontier {on:Crossing} at the start of the @, and a joint German and Soviet statement followed {on:Announced} justifying the intervention."],
    "ww2-147": ["Germany and the Soviet Union signed the @ {on:Signed} in Moscow, revising the secret protocol attached to their earlier non-aggression pact signed {on:Amends} before the invasion of Poland."],
    "ww2-148": ["Britain delivered an ultimatum to Germany {on:British note} at nine in the morning, giving Berlin two hours to respond before a British @ would follow.", "Britain’s @ against Germany took effect {on:Britain at war} at 11 in the morning after the deadline for a reply to the British ultimatum passed.", "The French @ against Germany took effect {on:France at war} at five in the afternoon, several hours after Britain entered the war over Poland."],
    "ww2-149": ["The period known as the @ lasted through the months {Period} on the Western Front before Germany attacked the Low Countries and France.", "French forces mounted limited attacks in the Saar {in:Saar attacks} during the @, when the main Allied and German armies otherwise remained largely inactive."],
    "ww2-150": ["Hitler decreed the annexation of western Polish territories {on:Annexation}, bringing much of the region into a German system of administration based on units called [Reichsgaue].", "The decree annexing parts of western Poland took effect {on:Effective}, bringing some of the conquered land under a German administrative unit known as a @.", "German civilian rule replaced military administration in occupied Poland {on:Civil rule} as the Nazi authorities organised parts of the annexed territory into units called [Reichsgaue]."],
    "ww2-151": ["Hitler decreed the creation of the @ {on:Decreed} and the new administration took effect {on:In force} in the parts of occupied Poland outside the annexed territories.", "Germany added Galicia {in:Districts} as a fifth district of the @ after the invasion of the Soviet Union extended German rule further east."],
    "ww2-152": ["German authorities arrested university professors and other academics in Kraków {on:Arrests} during @, deporting most of those detained to the Sachsenhausen concentration camp."],
    "ww2-153": ["Hans Frank ordered the intensification of the @ {on:Ordered}, and German authorities carried out mass arrests and executions {in:Under way} targeting members of the Polish elite."],
    "ww2-154": ["The Red Army entered eastern Poland {on:Red Army in} and the Soviet Union annexed the occupied territory {in:Annexed}, beginning a process of @ interrupted {in:Ended} by the German invasion."],
    "ww2-155": ["The Soviet leadership approved the execution of Polish prisoners {on:Decided} and the NKVD carried out the killings known as the @ {from:Killings} at several sites.", "German authorities announced the discovery of mass graves {in:Graves found}, but the Soviet government waited until {Admitted} to acknowledge responsibility for the @ in occupied Poland."],
    "ww2-156": ["The Soviet @ carried out four waves of mass deportations {from:Deportations}, removing people from occupied eastern Poland to distant regions of the Soviet Union.", "By {Waves}, the @ had carried out four successive waves of deportations from the Polish territories occupied by the Soviet Union.", "The Soviet government issued a decree {in:Amnesty decree} granting an amnesty to Polish citizens held by the @ after the invasion of eastern Poland."],
    "ww2-157": ["The @ operated in France {from:In France} before transferring to London after the collapse of French resistance to the German invasion.", "The @ moved to London {in:In London} and retained American recognition until {US mission ends}, when the United States closed its diplomatic mission to the government."],
    "ww2-158": ["The @ began organising in France {from:In France} before regrouping in Britain {in:In Britain} after the German defeat of France forced many Polish soldiers to evacuate.", "An agreement {in:Army in USSR} allowed the formation of a Polish army in the Soviet Union, many of whose soldiers later joined the @ under British command."],
    "ww2-159": ["The Soviet Union invaded Finland {on:Start} to begin the @, and the fighting ended {on:End} following the signing of the Moscow Peace Treaty."],
    "ww2-160": ["Soviet negotiators presented their terms to Finland {on:Terms given} and the two countries signed the @ {on:Signed} before the fighting ended {on:Fighting ends} at noon on the Finnish front."],
    "ww2-161": ["The [Soviet occupation of the Baltic states] began with the crisis of {Ultimatums}, when Lithuania accepted an ultimatum and Moscow issued demands to Latvia and Estonia.", "The Soviet Union formally incorporated Lithuania {on:Lithuania joins} during the @ after Soviet forces had taken control of all three countries in the region."],
    "ww2-162": ["Moscow presented an ultimatum to Romania {on:Ultimatum} and secured its acceptance {on:Accepted}, leading to the @ and the formal reorganisation of the territories {on:Annexed} under Soviet rule."],
    "ww2-163": ["The Allied Supreme War Council approved an earlier scheme for intervention in Scandinavia {on:Earlier scheme} before British warships laid mines off Norway {on:Mines laid} in connection with @."],
    "ww2-164": ["Hitler issued the directive for @ {on:Directive} and German forces invaded Denmark and Norway {on:Carried out} in a combined operation designed to secure Germany’s northern flank."],
    "ww2-165": ["German forces invaded Norway {on:Start} at the start of the @, which ended {on:End} with the capitulation of the remaining Norwegian forces on the mainland."],
    "ww2-167": ["The House of Commons held the @ {from:Debated} to examine the government’s conduct of the campaign against the German invasion of Norway.", "The government won the vote following the @ {on:Vote} by a reduced majority, and Winston Churchill replaced Neville Chamberlain as prime minister {on:Churchill PM} shortly afterwards."],
    "ww2-168": ["@ returned to the Admiralty {on:Admiralty again} at the outbreak of war with Germany and served his first term as British prime minister {from:Prime Minister} through much of the conflict."],
    "ww2-169": ["British sailors boarded a German supply ship in Norwegian waters {on:Boarded} during the @, freeing British prisoners captured by the Admiral Graf Spee."],
    "ww2-172": ["Hitler issued a directive for an attack in the west {on:Directive} and the German army produced the first version of @ {on:First version} for an advance through the Low Countries.", "The German army issued the final version of @ {on:Final version} and launched the offensive {on:Launched} with its main armoured thrust passing through the Ardennes."],
    "ww2-173": ["Allied commanders settled on the main options for the @ {in:Options settled} and put it into effect {on:Put into effect} by advancing into Belgium in response to the German invasion."],
    "ww2-177": ["The term Blitzkrieg appeared in a German military publication {in:Word in print} before the emergence of the @ about a supposedly coherent German doctrine of rapid warfare.", "German officers still put the word Blitzkrieg in quotation marks {in:Still in quotes} but had generally dropped them by {Quotes dropped} as the @ gained currency."],
    "ww2-178": ["The armoured forces of @ crossed the Meuse at Sedan {on:Sedan crossing}, several years before he served {from:Chief of staff} as chief of the German army general staff."],
    "ww2-179": ["@ met Hitler {on:Met Hitler} to discuss the plan for the invasion of France that would send German armoured forces through the Ardennes.", "@ remained in custody from {Imprisoned} after a British military court convicted him of war crimes committed on the Eastern Front."],
    "ww2-180": ["The armoured units of @ began their advance through the Ardennes {on:Attack began} and crossed the Meuse {on:Meuse crossed} during the opening stages of the German invasion of France.", "An order of battle dated {Grouping recorded} listed the armoured formations of Guderian and Reinhardt among the forces operating under Kleist and Hoth during the advance of [Panzer Group Kleist]."],
    "ww2-181": ["The @ mobilised {in:Mobilised} at the outbreak of war with Germany, and by {Front broken} German armoured forces had broken through its front at the Meuse.", "The defeat of the @ {from:Defeated} followed the German breakthrough in the Ardennes and the encirclement of Allied forces in the north."],
    "ww2-182": ["@ held supreme command of the Allied forces in France {from:Commander} and issued Directive Number 12 {on:Directive No. 12} shortly before his replacement by General Weygand."],
    "ww2-183": ["The @ began {on:Invaded} and Queen Wilhelmina left for England {on:Queen to England} before the Dutch commander ordered a ceasefire {on:Cease-fire} following the bombing of Rotterdam."],
    "ww2-184": ["German aircraft carried out the @ {on:Bombed}, destroying much of the city centre as the Dutch army faced demands for surrender.", "The Dutch commander ordered a ceasefire {on:Dutch cease-fire} after the @ and the threat of similar attacks against other cities in the Netherlands."],
    "ww2-185": ["@ reigned as king of Belgium {from:King} and surrendered the Belgian army {on:Army surrendered} after the German invasion, a decision that divided his country.", "The Belgian king @ abdicated {in:Abdicated}, leaving the throne to his son Baudouin after years of controversy over his conduct during the German occupation."],
    "ww2-187": ["British authorities ordered the @ {on:Ordered} and the last ships left {on:Ended} after rescuing hundreds of thousands of Allied soldiers from northern France."],
    "ww2-188": ["German commanders issued the [halt order] {on:Ordered}, Hitler endorsed it {on:Endorsed} and the restriction was lifted {on:Lifted} after delaying the armoured advance towards Dunkirk."],
    "ww2-189": ["Italy declared war on France and Britain {on:War declared} shortly before launching the @ in the Alps as German troops advanced on Paris.", "Italian forces attacked through the Alpine passes {from:Alpine attack} during the @, and French representatives signed an armistice with Italy {on:Armistice} near Rome."],
    "ww2-190": ["France declared Paris an [open city] {on:Paris declared} and German soldiers entered the capital {on:Germans enter} without a battle as the French armies retreated south."],
    "ww2-191": ["The German offensive {on:Began} triggered the @, the mass flight of civilians across France that reached its height {from:Peak} as German troops advanced south.", "France and Germany signed an armistice {on:Armistice} after the German advance had driven millions of civilians from their homes during the @ in France."],
    "ww2-192": ["Marshal Pétain requested an [armistice] with Germany {on:Requested}, French representatives signed it at Compiègne {on:Signed} and the agreement took effect {on:In force} after Italy also agreed to terms."],
    "ww2-193": ["The National Assembly granted Pétain full powers {on:Full powers} and the government of @ issued its first statute against Jews {in:Jewish statute} under its own authority.", "German forces occupied the southern zone {in:South occupied} and the regime of @ collapsed {in:Ended} as the Allies liberated much of France from German occupation."],
    "ww2-194": ["@ called on the French to stop fighting {on:Stop fighting} before serving {from:Head of state} as head of the French State based in the spa town of Vichy."],
    "ww2-196": ["Charles de Gaulle used the name @ in a broadcast {on:Named} and Britain recognised him {on:Recognised} as leader of the French who continued the fight against Germany.", "The forces of @ reached a strength of about 60,000 {in:Peak strength} before merging with other French troops fighting alongside the Allies in North Africa."],
    "ww2-197": ["The constitution of the Fifth Republic was promulgated {on:Fifth Republic} and @ served {from:President} as its first president after returning to office during the crisis over Algeria."],
    "ww2-199": ["German forces landed on Guernsey {on:Began} at the beginning of the @, and British forces liberated Guernsey and Jersey {on:Ended} after Germany surrendered."],
    "ww2-200": ["Marc Bloch wrote @ {from:Written} after the collapse of France, German forces executed him {on:Author shot} and the book appeared posthumously {in:Published} as an account of the defeat."],
    "ww2-201": ["Winston Churchill delivered his [Their finest hour] speech {on:Delivered} after promising {on:Earlier pledge} in an earlier address to the House of Commons that Britain would fight on the beaches."],
    "ww2-202": ["Britain’s [war cabinet crisis] unfolded {from:Debated} as ministers debated whether to approach Mussolini about possible peace terms with Germany during the retreat to Dunkirk.", "Churchill addressed the wider Cabinet {on:Outer Cabinet} during the [war cabinet crisis], winning support for continuing the war against Germany without seeking terms."],
    "ww2-203": ["Churchill pressed Roosevelt {on:Requested} for the immediate transfer of American warships, and the two governments concluded the [destroyers-for-bases deal] {on:Agreed} to strengthen British defences at sea."],
    "ww2-204": ["Roosevelt proposed lending military equipment to Britain {on:Proposed}, Congress made @ law {on:Became law} and the United States signed a master agreement with Britain {on:UK agreement} governing the aid."],
    "ww2-205": ["Churchill and Roosevelt met off Newfoundland {from:Conference} and issued the @ {on:Issued}, setting out principles that other Allied governments endorsed {on:Allies adhere} at a meeting in London."],
    "ww2-206": ["The @ campaigned {from:Active} to keep the United States out of the war in Europe and held a meeting at Yale {on:Yale meeting} to promote its cause."],
    "ww2-207": ["Hitler issued [Directive Number 16] {on:Issued} ordering preparations for the invasion of Britain after the German victory over France and the Low Countries.", "Hitler set a deadline of {Ready by} in [Directive Number 16] for completing preparations for a possible German invasion of Britain across the English Channel."],
    "ww2-208": ["Hitler ordered preparations for @ {on:Ordered} after the fall of France, directing the German armed forces to plan an invasion of southern England.", "German planners considered {Deadline} a deadline for mounting @ before deteriorating weather made a crossing of the English Channel too hazardous.", "Hitler set aside preparations for @ {in:Shelved} as German military planning shifted towards the coming invasion of the Soviet Union."],
    "ww2-209": ["The theory of a [Blitzkrieg economy] concerns German production {from:Applies to} and emerged {in:First argued} as analysts tried to explain why Germany had maintained civilian consumption during wartime."],
    "ww2-210": ["Hitler made a public peace overture to Britain {on:Peace offer} before issuing [Directive Number 18] {on:Issued} to guide German military planning in the Mediterranean and elsewhere."],
    "ww2-212": ["Britain established @ {on:Formed} to organise fighter defences against air attack as the Royal Air Force reorganised its forces by function.", "The air defence organisation known as @ operated under the name Air Defence of Great Britain {from:Renamed} before reverting to its original title.", "Britain merged @ with Bomber Command {on:Merged} to create Strike Command as part of the postwar reorganisation of the Royal Air Force."],
    "ww2-213": ["Britain developed the @ {from:Built up} to coordinate its air defences, and the Battle of Britain tested the network {from:Tested} against sustained German air attacks."],
    "ww2-214": ["A demonstration near Daventry {on:Daventry test} helped establish the feasibility of radar, and the @ network was ready {in:Chain ready} to warn Britain of approaching aircraft.", "German aircraft attacked the @ radar station at Ventnor {on:Ventnor hit} during the Battle of Britain in an attempt to disrupt British early warning."],
    "ww2-215": ["@ led RAF Fighter Command {from:Fighter Command} and appealed to the War Cabinet {on:Cabinet protest} against sending more fighter squadrons to France at the expense of home defence."],
    "ww2-216": ["Germany publicly acknowledged the existence of the @ {in:Announced} before the air force fought the Battle of Britain {from:Against Britain} and finally surrendered {on:Surrendered} with the rest of Germany’s armed forces."],
    "ww2-217": ["Hitler suggested {on:First proposed} as a possible starting point for the offensive known as @, but poor weather delayed the main Luftwaffe attack until the following week.", "After bad weather forced repeated postponements, the Luftwaffe launched its main offensive against the RAF {on:Launched}, the day known as @."],
    "ww2-218": ["@ commanded Number 11 Group {in:Led 11 Group} and directed fighter operations over London and south-east England during the Battle of Britain.", "The fighters under @ faced particularly heavy pressure during the week of {Critical week} as the Luftwaffe attacked airfields in south-east England."],
    "ww2-219": ["@ commanded the Luftwaffe {from:Luftwaffe chief} and received the rank of Reichsmarschall {on:Reichsmarschall} following the German victories in the opening campaigns of the war."],
    "ww2-221": ["Churchill praised the airmen he called the @ {on:Speech} in a speech to the House of Commons during the Battle of Britain.", "The qualifying period for the Battle of Britain clasp spanned {Clasp period} and helped define the group of airmen remembered as the @."],
    "ww2-222": ["The Polish pilots of [Number 303 Squadron] became operational {on:Operational} after one of them shot down an enemy aircraft during a training flight.", "The combat record of [Number 303 Squadron] in the Battle of Britain covers the period {In the battle}, including a victory during a training flight before formal operations began."],
    "ww2-223": ["The Luftwaffe began the @ {on:Began} with a major attack on London, and the sustained bombing campaign against British cities ended {in:Ended} as German priorities shifted east."],
    "ww2-224": ["Stanley Baldwin told the House of Commons {on:Said} that the “@”, a claim tested {from:Tested} as Britain defended its cities against German air raids."],
    "ww2-225": ["German aircraft devastated the city centre during the @ on the night of {Raid}, destroying the medieval cathedral and damaging many factories.", "German bombers returned to the city {on:Later raids} for two further major raids after the destruction of the cathedral during the @."],
    "ww2-226": ["Britain issued its first circular on @ {on:First circular} and brought legislation into force {on:Act in force} before renaming the organisation Civil Defence {in:Renamed} during the war."],
    "ww2-227": ["The British government announced the @ {on:Announced} and began deliveries {in:Deliveries began} so that families with gardens could install protection against air raids before war broke out."],
    "ww2-228": ["The @ moved children out of British cities {from:Exodus}, but many returned home {from:Drift home} when the expected German bombing failed to materialise immediately."],
    "ww2-229": ["The German bombing campaign against British cities lasted through the period {The Blitz} and gave rise to the popular image of civilian resilience known as the @."],
    "ww2-230": ["Neville Chamberlain formed a @ {on:Formed}, Winston Churchill assembled a smaller five-member body {on:Churchill's five} and he reorganised it again {in:Reconstructed} after setbacks in the war."],
    "ww2-231": ["Churchill took the title of @ {in:Title taken} alongside the premiership and defended the arrangement {on:Defended} in the House of Commons after criticism of his direction of the war."],
    "ww2-232": ["The @ began broadcasting {in:Launched} when the BBC combined its national and regional programmes in preparation for war with Germany.", "Neville Chamberlain announced Britain’s entry into the war against Germany {on:War announced} in a broadcast to listeners of the newly established @."],
    "ww2-233": ["The Statute of Westminster named six territories with the status of @ {on:Defined} and recognised their legislative independence within the British Commonwealth.", "Britain’s declaration of war was followed by separate decisions across the Commonwealth {from:War declared} as each @ determined its response to the German invasion of Poland."],
    "ww2-234": ["Canada passed the @ {on:Passed} to mobilise resources for home defence and authorised the dispatch of conscripts overseas {in:Sent overseas} after heavy losses in Europe."],
    "ww2-235": ["Britain repeatedly assured Australia {from:Assurances} that the @ would protect its interests, and Churchill renewed the pledge {in:Churchill pledge} before Japanese forces captured the base {in:Base lost} during the Pacific War."],
    "ww2-236": ["South Africa established the @ {in:Founded} and entered the war against Germany {on:At war} before thousands of South African soldiers were captured {in:Tobruk} at Tobruk."],
    "ww2-237": ["Britain proposed the @ {on:Proposed}, the participating governments signed the agreement {on:Signed} and the training programme in Canada officially ended {on:Ended} after producing thousands of aircrew."],
    "ww2-238": ["Units of the @ fought in British Somaliland {in:Somaliland} against Italian forces and later served in Burma {from:Burma} against the Japanese army."],
    "ww2-239": ["Britain and the United States announced the @ {on:Announced} to coordinate policy in the region and established a system of West Indian conferences {in:Conferences} to involve local representatives."],
    "ww2-240": ["Britain created the @ {in:Formed} under Lord Beaverbrook, who left the post {in:Beaverbrook left} after overseeing increased output of fighters during the Battle of Britain."],
    "ww2-241": ["Britain established its Middle East Command {in:Command formed} before Italy’s entry into the war {on:Italy at war} opened new fronts in the [Mediterranean and Middle East theatre].", "The last Axis forces in Tunisia surrendered {on:Africa cleared}, ending the fighting in North Africa within the wider [Mediterranean and Middle East theatre] of the war."],
    "ww2-242": ["Italy invaded Greece from Albania {on:Start} to begin the @, and Greek commanders signed an armistice with the Axis powers {on:End} after Germany intervened."],
    "ww2-246": ["Italy’s declaration of war {on:Start} opened the @, which ended {on:End} with the fall of the last major Italian stronghold at Gondar in Ethiopia."],
    "ww2-250": ["The Italian invasion of Greece {on:Start} opened the @, and the fall of Crete to German forces {on:End} marked the end of the main conventional fighting."],
    "ww2-251": ["Yugoslavia signed the Tripartite Pact {on:Pact signed}, prompting army officers to overthrow the government {on:Coup} in the @ that brought King Peter II to power."],
    "ww2-252": ["Hitler ordered the [invasion of Yugoslavia] {on:Ordered} after the coup in Belgrade, Axis forces attacked {on:Invaded} and Yugoslav representatives signed the surrender {on:Surrender signed} after a brief campaign."],
    "ww2-255": ["The surrender of the Yugoslav army {on:Surrender} opened the way for the [partition of Yugoslavia], and the Rome agreements {on:Rome agreements} assigned much of the Dalmatian coast to Italy."],
    "ww2-256": ["Croatian nationalists proclaimed the @ {on:Proclaimed} during the Axis invasion of Yugoslavia, and the regime collapsed {in:Ended} as the Partisans took control of the country."],
    "ww2-257": ["British air attacks from Habbaniya {on:Start} opened the @, which ended {on:End} with an armistice agreed at the Washash bridge near Baghdad."],
    "ww2-258": ["The @ began {on:Invasion}, the Iranian government ordered a ceasefire {on:Ceasefire} and Reza Shah abdicated {on:Shah abdicates} in favour of his son under pressure from the occupying powers."],
    "ww2-259": ["British and Soviet forces occupied Iran {in:Iran occupied} and used the @ {from:Supply route} to transport Allied supplies to the Soviet Union through the Persian Gulf."],
    "ww2-260": ["Hitler ordered the invasion of Yugoslavia under the name @ {on:Ordered} before setting a new date {on:New D-Day set} for the invasion of the Soviet Union, which began {on:Barbarossa begins} with Operation Barbarossa."],
    "ww2-261": ["Hitler signed the directive for @ {on:Directive} and Germany invaded the Soviet Union {on:Invasion} before the Red Army launched its winter counteroffensive near Moscow {on:Soviet riposte} against the invaders."],
    "ww2-262": ["General Erich Marcks presented his plan for the invasion of the Soviet Union {on:Marcks plan} before Hitler signed [Directive Number 21] {on:Signed} ordering preparations for the attack.", "Hitler set a deadline of {Ready by} in [Directive Number 21] for completing military preparations for the German invasion of the Soviet Union."],
    "ww2-263": ["The German high command signed the @ {on:Signed} and distributed it {on:Sent out} to limit military prosecutions of German soldiers for crimes against Soviet civilians."],
    "ww2-264": ["Konrad Meyer submitted a draft of @ {on:Meyer's draft} and the Reich Security Main Office probably developed a related plan {in:RSHA plan} for the reshaping of occupied eastern Europe.", "Konrad Meyer submitted a memorandum {on:Meyer's memo} outlining the costs and settlement proposals of @ for German colonisation of occupied eastern Europe."],
    "ww2-265": ["German state secretaries met {on:Secretaries met} to discuss feeding the army from Soviet resources, and economic planners issued guidelines {on:Guidelines} setting out the priorities of the @."],
    "ww2-266": ["The German high command issued the @ {on:Issued}, supplemented it {on:Supplemented} and suspended it {on:Suspended} after authorising the murder of captured Soviet political officers."],
    "ww2-267": ["Stalin purged large numbers of officers from the @ {from:Officers purged} before the creation of new mechanised corps {from:New corps} and the German invasion of the Soviet Union {on:Invaded} disrupted military reorganisation."],
    "ww2-268": ["The Soviet intelligence agent @ worked in Tokyo {from:In Tokyo} and sent Moscow a warning {on:War warning} about the imminent German invasion of the Soviet Union."],
    "ww2-269": ["The Soviet military court tried the defendants in the @ {on:Tried} and the authorities shot them {on:Shot} during the wider purge of the Red Army.", "The purge of the Soviet officer corps {from:Purge ran} extended far beyond the senior commanders executed after the secret trial in the @."],
    "ww2-270": ["German forces applied the encirclement tactics known as @ near Minsk {in:Minsk pocket}, around Kiev {in:Kiev pocket} and at Vyazma {in:Vyazma pocket} during their invasion of the Soviet Union."],
    "ww2-273": ["The attacks on Jews known as the @ took place {from:Pogroms} and included a massacre at the Lietūkis garage {on:Lietūkis garage} in the Lithuanian city.", "German authorities sealed the ghetto in the Lithuanian city {on:Ghetto sealed} after the @ had claimed the lives of many Jewish residents."],
    "ww2-275": ["German @ invaded the Soviet Union {on:Invaded} and captured Schlüsselburg {on:Took Schlüsselburg}, cutting the last land route into Leningrad before the long siege.", "The German formation that had besieged Leningrad lost the name @ {on:Renamed} when the high command redesignated it Army Group Courland."],
    "ww2-277": ["A German air raid destroyed much of the food stored in the @ {on:Burned} before bread rations fell to their lowest level {on:Lowest ration} in besieged Leningrad."],
    "ww2-278": ["The ice road across Lake Ladoga opened {on:Ice road opens} as part of the @, and buses carried evacuees from besieged Leningrad across the frozen lake {from:Buses run} to safety."],
    "ww2-281": ["Soviet leaders created the @ {on:Created} and reorganised it {on:Reorganised} to coordinate the movement of people and industrial plants away from the advancing German armies."],
    "ww2-283": ["@ led the Soviet offensive at Khalkhin Gol {in:Khalkhin Gol} and later served {from:Defence minister} as defence minister of the Soviet Union after the death of Stalin."],
    "ww2-284": ["Soviet leaders established the @ {on:Created} under Stalin and expanded its membership {in:Enlarged} as it directed the country’s mobilisation for war against Germany."],
    "ww2-285": ["Soviet leaders formed the @ {on:Formed}, appointed Stalin its chairman {on:Stalin chairman} and reorganised it {in:Supreme High Command} as the headquarters of the Supreme High Command."],
    "ww2-286": ["The decree ordering [Soviet mobilisation] was issued {on:Decree} and the first day of the call-up followed {on:First day} as German forces advanced into the Soviet Union.", "Compulsory military training for civilians began {on:Training law} as part of [Soviet mobilisation] after the German invasion had inflicted heavy losses on the Red Army."],
    "ww2-287": ["Stalin signed [Order Number 227] {on:Signed} to discourage unauthorised retreats, and the Soviet authorities published its full text for the general public {in:Published in full} during the reforms of glasnost."],
    "ww2-288": ["Stalin’s order {on:Created} established penal battalions known as [shtrafbat] for officers, and a later order {on:Detachments end} disbanded the blocking detachments used to prevent unauthorised retreats."],
    "ww2-289": ["German regulations issued {on:Arms rule} encouraged guards to use weapons against captives and contributed to the wider [German mistreatment of Soviet prisoners of war] following the invasion.", "By {Two million dead}, some two million men had died as a result of [German mistreatment of Soviet prisoners of war], including deliberate starvation and exposure."],
    "ww2-290": ["Hitler established the @ {on:Created} under Alfred Rosenberg to administer civilian rule in parts of the Soviet Union conquered by German forces."],
    "ww2-291": ["German authorities established the @ {on:Established} under Erich Koch, who spoke in Kiev {on:Koch in Kiev} about German rule before the administration was formally dissolved {on:Dissolved} after the Soviet advance."],
    "ww2-292": ["Stalin appealed for resistance behind German lines {on:Stalin's call} and the Soviet leadership established a central staff {on:Central Staff} to coordinate the operations of [Soviet partisans].", "Groups of @ fought behind German lines {from:Fought}, attacking railways and disrupting supplies to the forces occupying the western Soviet Union."],
    "ww2-293": ["The German Sixth Army reported its ration strength at Stalingrad {on:At Stalingrad}, including thousands of Soviet auxiliaries known as @ among the men it fed.", "A German strength return for the Eastern Front dated {Eastern Front} counted Soviet auxiliaries known as @ among the personnel supporting the German army."],
    "ww2-294": ["Field Marshal Walter von Reichenau issued the @ {on:Issued} and the German high command circulated it {on:Circulated} to encourage other commanders to follow his example in occupied Soviet territory."],
    "ww2-295": ["The International Military Tribunal’s decision {on:IMT verdict} against classifying the German high command as a criminal organisation helped the @ take hold.", "The American tribunal in the High Command Case delivered judgments {from:Generals' trial} that contradicted the @ by holding senior officers responsible for crimes.", "An exhibition challenging the @ opened {in:Exhibition} and prompted a debate {on:Bundestag debate} in the German parliament about the army’s role in Nazi crimes."],
    "ww2-296": ["Hitler decided {on:Hitler decides} to forbid a general retreat before Moscow, sent the @ to the front {on:Sent to front} and replaced Walther von Brauchitsch {on:Brauchitsch out} as army commander."],
    "ww2-297": ["Autumn rains began {on:Autumn rains} and the spring thaw followed {in:Spring thaw}, creating the muddy conditions known as @ that hindered movement on the Eastern Front."],
    "ww2-298": ["The lowest temperature recorded north-west of Moscow during the [Russian winter] fell to 53 degrees below zero Celsius {on:Coldest reading} as German troops struggled against the cold.", "A collection of warm clothing for German troops began {in:Fur collection} as the severity of the [Russian winter] exposed shortages of equipment on the Eastern Front."],
    "ww2-299": ["Hitler issued Directive Number 41 {on:Directive No. 41} for @, German forces launched the offensive {on:Launched} and Directive Number 45 {on:Directive No. 45} split the advance towards Stalingrad and the Caucasus."],
    "ww2-300": ["Hitler ordered @ {on:Directive No. 45} in Directive Number 45, and German troops captured the oil centre of Maikop {on:Maikop taken} during their advance into the Caucasus.", "German mountain troops reached the summit of Mount Elbrus {on:Elbrus summit} during @, shortly before Field Marshal Wilhelm List left command {on:List resigns} amid disagreements with Hitler."],
    "ww2-302": ["Hitler ordered @ {on:Ordered} to capture Stalingrad, and German armoured units reached the Volga {on:Volga reached} north of the city during the advance."],
    "ww2-303": ["The @ opened {in:Opened} and fell to German forces {from:Captured} during the battle for the industrial districts along the Volga in northern Stalingrad.", "The last German troops holding out around the @ surrendered {on:Last stand}, two days after Friedrich Paulus had given up in the southern pocket."],
    "ww2-304": ["@ took command of the Soviet 62nd Army {on:62nd Army} as German forces were closing in on the industrial districts and river crossings of Stalingrad."],
    "ww2-305": ["Soviet leaders approved the idea behind @ {in:Approved}, the Red Army launched the offensive {on:Launched} and its spearheads met {on:Ring closed} to encircle the Axis forces at Stalingrad."],
    "ww2-306": ["The formation that became the @ was mobilised {in:Formed}, Soviet forces encircled it at Stalingrad {on:Encircled} and the trapped troops surrendered {from:Surrendered} in two main groups."],
    "ww2-307": ["Göring promised to supply the encircled troops by air {on:Promised}, the @ reached its highest daily tonnage {on:Best day} and the effort ended {in:Ended} with the German surrender."],
    "ww2-308": ["@ served as deputy chief of the German army general staff {from:Deputy chief} before surrendering to Soviet forces {on:Surrendered} as commander of the southern pocket at Stalingrad."],
    "ww2-309": ["German forces launched @ {on:Launched} to relieve Stalingrad, reached the Mishkova River {on:Mishkova reached} and abandoned the attempt {on:Called off} as Soviet forces threatened their flank."],
    "ww2-310": ["Soviet commanders began planning @ {on:Planned}, launched the offensive {on:Launched} and completed it {on:Ended} with the surrender of the final German pocket at Stalingrad."],
    "ww2-311": ["An American tribute to the defenders of the city {on:US tribute} preceded Churchill’s presentation of the @ to Stalin {on:Presented} at the Tehran Conference."],
    "ww2-312": ["Soviet and German forces fought for control of @ {from:Fought over} because the hill overlooked the city of Stalingrad and the crossings of the Volga.", "The Soviet Union built the memorial complex on @ {from:Memorial built} and formally opened it {on:Opened} to commemorate the defenders of Stalingrad."],
    "ww2-316": ["The first rifle divisions earned the title of [Soviet Guards] {on:First divisions} and special ranks followed {on:Guards ranks} before the restoration of unified command {on:Single command} in the Red Army."],
    "ww2-317": ["The decision {on:Move decided} to evacuate tank production to Chelyabinsk helped create @, where workers began assembling the T-34 {in:T-34 assembly} to supply the Red Army.", "Isaak Zaltsman lost his post {in:Zaltsman out} after directing the industrial complex known as @, which had supplied Soviet forces with tanks during the war."],
    "ww2-318": ["The diesel engine for the @ was ready {in:V-2 diesel ready}, the main Kharkiv factory moved east {in:Plant 183 moved} and American engineers began testing the tank {in:Aberdeen test} at Aberdeen."],
    "ww2-319": ["Allied representatives signed the @ {on:Signed}, Roosevelt offered credit {on:Credit offered} and the United States extended Lend-Lease to the Soviet Union {on:Lend-Lease} to support the war against Germany.", "The initial schedule of Allied supplies to the Soviet Union under the @ covered deliveries through the end of {Covered to} along several wartime supply routes."],
    "ww2-320": ["The first of the Allied @ sailed {in:First convoy} to supply the Soviet Union before heavy losses forced a suspension {from:Suspended} on the northern route.", "The Allies cancelled the scheduled sailings of the @ {from:Cancelled} to make ships available for the landings in French North Africa."],
    "ww2-321": ["Soviet authorities formed the women’s night bomber regiment nicknamed the @ {in:Formed} and sent it to the front {on:At the front} before awarding it Guards status {in:Made Guards} for its combat service."],
    "ww2-322": ["Soviet officials announced the formation of the @ to foreign journalists {on:Announced} before the bureau denied Soviet responsibility for the Katyn killings {on:Katyn denial} in a wartime statement.", "The @ published a review of two years of fighting {on:2-year review} to mark the anniversary of the German invasion of the Soviet Union."],
    "ww2-323": ["Soviet theorists began defining [operational art] {from:Defined} as the link between tactics and strategy, an idea that Aleksandr Svechin put into print {in:In print} for Soviet officers.", "The Soviet counteroffensive at Stalingrad began {on:Tested} and demonstrated how Red Army commanders applied [operational art] to coordinate attacks on widely separated fronts."],
    "ww2-324": ["The Soviet deportation of Chechens and Ingush known as @ began {on:Began}, and the authorities allowed the deported peoples to return home {in:Return allowed} after Stalin’s death."],
    "ww2-325": ["Wanda Wasilewska published an article {on:Wasilewska article} promoting the @, and Moscow announced {in:Division to front} that the first Polish division raised under its auspices would go to the front."],
    "ww2-326": ["Germany announced the discovery of mass graves {on:Graves announced} and brought members of the international @ to examine the site {from:At the graves} in the forest near Smolensk.", "Members of the international @ signed their forensic report {on:Protocol signed} after examining the bodies of Polish officers buried in the forest near Smolensk."],
    "ww2-327": ["@ served as prime minister of the Polish government in exile {from:Prime Minister} when the Soviet Union broke off diplomatic relations {in:Moscow break} over the investigation of the Katyn massacre."],
    "ww2-328": ["American planners proposed @ {in:Proposed} and an Allied communiqué {on:Communiqué} discussed a second front in Europe before Britain rejected the proposed cross-Channel landing {on:Dropped by London} as too risky."],
    "ww2-329": ["Allied foreign ministers gathered at the @ {from:Held} and signed protocols {on:Protocols signed} recording agreements reached during their discussions of wartime cooperation and postwar security."],
    "ww2-330": ["Roosevelt and Churchill met at the @ {from:Held}, where the Allies approved a directive for the combined bomber offensive {on:Bomber directive} and ordered preparations {on:Sicily ordered} for the invasion of Sicily."],
    "ww2-331": ["Roosevelt announced the policy of [unconditional surrender] {on:Announced} at Casablanca, before Italy agreed to an armistice {in:Italy surrenders} and Germany signed its surrender {on:Germany signs} at Reims."],
    "ww2-332": ["Churchill, Roosevelt and Stalin met at the @ {from:Held} and issued a joint declaration {on:Declaration} pledging cooperation in the conduct of the war and the peace that would follow."],
    "ww2-333": ["Britain, the Soviet Union and the United States formed the @ {from:Formed}, bringing together three major powers with very different political systems against Nazi Germany.", "Stalin protested against the delay in opening a second front {on:Stalin's protest} before the leaders of the @ met at Tehran {from:Tehran meeting} to agree on the invasion of France."],
    "ww2-334": ["Representatives of 26 countries signed the @ {on:Signed} and the last signatories joined {on:Last adherents} in a pledge to fight the Axis without making a separate peace."],
    "ww2-335": ["Stalin described the change in the war as a [radical turning point] {on:Named} in a speech following the Red Army’s recapture of Orel {on:Orel retaken} after the Battle of Kursk."],
    "ww2-338": ["Soviet commanders established a strategic reserve {in:Reserve formed}, gave it the name @ {on:Named} and committed its troops to the offensive that recaptured Belgorod {on:Takes Belgorod} alongside the Voronezh Front."],
    "ww2-341": ["Hitler ordered construction of the @ {on:Ordered} and the last elements of Army Group Centre reached the Panther position {on:Panther manned} before Soviet troops breached the Wotan sector {in:Wotan broken} at Melitopol."],
    "ww2-344": ["The Hague regulations adopted {in:Hague rule} restricted the destruction of enemy property, a legal issue raised by wartime [scorched earth] policies on the Eastern Front.", "Stalin ordered a [scorched earth] policy {on:Stalin’s order} as Soviet forces retreated, and German troops destroyed property during their own retreat towards the Dnieper {in:Dnieper retreat} two years later."],
    "ww2-348": ["German @ invaded the Soviet Union {on:Invaded}, suffered a devastating defeat in Belarus {from:Broken} and lost its name {on:Renamed} when the surviving formation became Army Group North."],
    "ww2-351": ["The Polish Home Army launched the @ {on:Start} against the German occupation and signed terms of surrender {on:End} after more than two months of fighting."],
    "ww2-352": ["Allied crews flew supply missions during the @ {from:Flights}, including an American operation {on:B-17 mission} in which B-17 bombers dropped supplies for the Polish resistance."],
    "ww2-353": ["Soviet-backed Polish leaders established the @ {on:Decreed}, issued its manifesto {on:Manifesto} and transformed it into a provisional government {on:Made government} in competition with the Polish government in London."],
    "ww2-355": ["Romania changed sides in @ {on:Coup}, declared war on Germany {on:War on Germany} and signed an armistice {on:Armistice signed} with the Allies as Soviet troops advanced into the country."],
    "ww2-356": ["The Soviet Union declared war on Bulgaria {on:War declared} before the [Bulgarian coup d’état] brought the Fatherland Front to power {on:Coup} and the new government signed an armistice {on:Armistice} with the Allies."],
    "ww2-358": ["The German invasion of Slovakia triggered the @ {on:Start}, and the fall of Banská Bystrica {on:End} ended the main phase of organised resistance."],
    "ww2-360": ["Finland ordered its troops to cease fire {on:Ceasefire} before signing the @ {on:Signed} with the Soviet Union and Britain to end the Continuation War."],
    "ww2-361": ["The Red Army opened its [Baltic offensive] {on:Opened} and attacked towards Memel {on:Memel thrust} before Hitler ordered German forces to hold the Courland pocket {on:Courland order} against Soviet attacks."],
    "ww2-362": ["Hitler introduced the designation @ in Order Number 11 {on:Order 11} and the German garrison at Ternopol was cut off {on:Ternopol cut off} before attempting a breakout {on:Breakout} under cover of darkness."],
    "ww2-364": ["@ was seriously wounded in North Africa {on:Wounded} and later planted a bomb {on:Bomb plot} at Hitler’s headquarters in East Prussia in an attempt to kill him."],
    "ww2-365": ["@ arranged for a bomb to be placed on Hitler’s aircraft {on:Aircraft bomb} during a visit to the Eastern Front, but the device failed to explode."],
    "ww2-366": ["The Nazi @ operated {from:In operation} and tried the first group of defendants {from:First July trial} accused of taking part in the failed bomb plot against Hitler.", "The last known execution following a sentence of the Nazi @ took place {on:Final execution} as Allied armies advanced into Germany in the closing weeks of the war."],
    "ww2-367": ["The Nazi regime raised the @ {from:Formed} to reinforce Germany’s defences, and members of the militia helped defend Breslau until {Breslau holds} in the final stages of the war."],
    "ww2-368": ["@ served as Hitler’s armaments minister {from:Minister} and received a prison sentence {on:Sentenced} at the Nuremberg trial for his role in the exploitation of forced labour."],
    "ww2-369": ["Nazi Germany issued discriminatory decrees governing @ {on:Decrees} and deported large numbers of civilians from the occupied Soviet Union {from:Deportations} to work in Germany."],
    "ww2-370": ["The first V-1 attack on London came {on:First V-1}, V-2 attacks began {in:V-2 attacks} and German jet fighters entered combat in greater numbers {in:Jet fighters} amid promises of a new @."],
    "ww2-373": ["The first refugee columns set out {in:Treks begin} during the [evacuation of East Prussia] as Soviet forces approached the eastern frontier of Germany.", "Sea transports continued until {Sea transports} during the [evacuation of East Prussia], carrying civilians and troops west across the Baltic as German resistance collapsed."],
    "ww2-374": ["The [mass suicide in Demmin] took place in {Occurred} as Soviet forces entered the town during the collapse of Nazi Germany."],
    "ww2-376": ["Allied leaders met at the @ {from:Met} and made a secret agreement on Soviet entry into the war against Japan that became public {on:Japan deal public} a year later."],
    "ww2-377": ["Allied representatives proposed a boundary for Poland {in:Drawn}, the @ acquired its name {in:Named} and the Allied leaders endorsed it {on:Agreed at Yalta} at Yalta as the basis for Poland’s eastern border."],
    "ww2-378": ["British MPs protested against the Yalta settlement {on:Commons protest} and the US Republican platform addressed Eastern European grievances {in:Platform pledge} that supporters of the [Western betrayal] interpretation emphasised.", "President George W Bush discussed the legacy of the Yalta settlement in Riga {on:Riga speech}, returning to the controversy over the alleged [Western betrayal] of eastern Europe."],
    "ww2-382": ["@ served as Berlin’s last military commander {from:Berlin commander} and surrendered the German garrison {on:Surrendered} to Soviet forces after Hitler’s death in the capital."],
    "ww2-383": ["Workers constructed the @ {from:Built} beneath the Reich Chancellery in Berlin, where Hitler celebrated his last birthday {on:Last birthday} and took his own life {on:Hitler’s suicide} as Soviet troops advanced into Berlin."],
    "ww2-384": ["Hitler signed his political testament {on:Testament} shortly before taking his own life {on:Died}, and German radio announced the @ {on:Announced} to the remaining population of the Reich."],
    "ww2-385": ["Soviet soldiers raised a flag on the Reichstag {on:First flag} before Yevgeny Khaldei staged the photograph @ {on:Photographed} to symbolise the capture of Berlin."],
    "ww2-386": ["@ served as chief of the German army general staff {from:Chief of staff} and sought an armistice {on:Armistice bid} in talks with Soviet commanders after Hitler’s death in Berlin."],
    "ww2-387": ["German representatives signed the @ at Reims {on:Signed at Reims}, committing all forces under German command to surrender unconditionally to the Allies.", "German commanders signed the @ again in Berlin on the night of {Signed in Berlin} in the presence of Soviet and western Allied representatives.", "The @ required German forces to cease operations {on:Fighting to end} at one minute past 11 at night in Central European Time."],
    "ww2-388": ["Britain and the United States celebrated @ {on:Celebrated} and the Soviet Union marked victory {on:Soviet victory} because the German surrender took effect after midnight in Moscow."],
    "ww2-389": ["Soviet authorities created the @ {in:Created} to investigate crimes committed by the German occupiers, and Soviet prosecutors presented its findings at Nuremberg {on:At Nuremberg} as evidence against Nazi leaders."],
    "ww2-390": ["Stalin gave a figure of seven million {in:Stalin’s figure} for the [Soviet war dead], decades before a new demographic assessment appeared {from:Audit published} after officials re-examined the wartime losses."],
    "ww2-391": ["Germany invaded the Soviet Union {on:Start} under the name Operation Barbarossa, opening the @, which ended {on:End} with the surrender of Nazi Germany."],
    "ww2-392": ["@ served as chief of the German army general staff {from:Chief of staff} and recorded Hitler’s address {on:Diary entry} to senior officers on the coming war against the Soviet Union in his diary."],
    "ww2-393": ["The Soviet Union first observed @ {on:First held} to mark the surrender of Nazi Germany, which had taken effect after midnight in Moscow.", "The Soviet Union treated @ as a working day {from:Working day} and restored it {in:Day off again} as a public holiday on the anniversary of the victory over Nazi Germany."],
    "ww2-394": ["Allied representatives signed the @ {on:Signed} to arrange the return of prisoners of war and civilians liberated by the armies of the other side."],
    "ww2-395": ["Soviet authorities established special camps {on:Special camps} and renamed them [filtration camps] {on:Renamed} before disbanding the system {on:Disbanded} after screening returning prisoners of war and civilians."],
    "ww2-396": ["The @ authorised the formation of political parties {on:Parties allowed} and was dissolved {in:Dissolved} following the establishment of the German Democratic Republic in the Soviet occupation zone."],
    "ww2-397": ["The first order transferring a firm in the province of Saxony to a @ was issued {on:First Saxon order} as part of Soviet postwar reparations policy.", "The Thale works returned to East German control {on:Thale handed over} after operating as a @ under Soviet ownership in the years following the war."],
    "ww2-398": ["The armistice agreements with Romania {on:Romania}, Bulgaria {on:Bulgaria} and Hungary {on:Hungary} each provided for an @ to supervise compliance with the terms imposed by the Allies."],
    "ww2-399": ["Stalin delivered his [election speech] in Moscow {on:Delivered} before George Kennan sent his Long Telegram {on:Long telegram} analysing the Soviet outlook for American officials."],
    "ww2-400": ["The Potsdam Protocol {on:Potsdam protocol} placed former German territories east of the @ under Polish administration, and the frontier received final recognition {in:Final word} during German reunification."],
    "ww2-401": ["Japan adopted a policy towards the war in China {on:Policy adopted}, developed a settlement plan {on:Settlement plan} and incorporated the conflict it called the @ into plans {on:Folded into war} for a wider war."],
    "ww2-402": ["The Nationalists declared Nanjing their capital {in:Capital declared} at the beginning of the @, and Chiang Kai-shek’s detention at Xi’an {in:Chiang kidnapped} preceded a party plenum {in:Party plenum} on relations with the Communists."],
    "ww2-403": ["German advisers assisted China’s @ {from:German mission} before Germany recalled its mission {in:German recall} and the Chinese forces withdrew from Wuhan {on:Wuhan abandoned} during the war against Japan."],
    "ww2-404": ["The Chinese Communists reorganised their forces into the @ {in:Reorganised}, issued a declaration of cooperation {on:CCP declaration} and began work {in:Wutai base begun} to establish a base in the Wutai Mountains."],
    "ww2-405": ["The Nationalist government moved its seat inland {in:Seat moved} and abandoned Wuhan {in:Wuhan abandoned} as factories were transferred to [Free China] {from:Factory move} to keep industry beyond the reach of Japanese forces."],
    "ww2-406": ["The ancient city of Jiangzhou was established {in:Founding} on the site of @, which later served as China’s wartime capital during the Japanese invasion."],
    "ww2-407": ["The first large raids in the [bombing of Chongqing] came {from:First big raids}, incendiary attacks devastated the city centre {from:Downtown burned} and Japan promised {on:Halt promised} to suspend attacks on the city."],
    "ww2-409": ["Chinese forces breached a dike {on:Dike breached} to cause the [Yellow River flood], checking the Japanese advance {in:Advance checked} before engineers restored the river to its former course {in:River restored} after the war."],
    "ww2-412": ["Prime Minister Konoe proclaimed a @ {on:Proclaimed} and announced his terms {on:Konoe's terms} for a settlement in China before the United States rejected the proposal {on:US rejection} in a diplomatic note."],
    "ww2-413": ["Japanese troops conducted sweeps through villages {in:Village drives} and burned Si-Tu-Ti {in:Si-Tu-Ti burned} during operations associated with the @ against resistance in northern China."],
    "ww2-414": ["The Japanese-backed @ was inaugurated in Nanjing {on:Inaugurated} and signed a treaty with Japan {on:Treaty with Japan} formalising relations between the two governments during the occupation."],
    "ww2-415": ["The Japanese-backed @ was inaugurated in Beijing {on:Inaugurated}, opened a currency bank {in:Currency bank opens} and merged {in:Absorbed by Nanjing} with the rival administration in Nanjing under Wang Jingwei."],
    "ww2-417": ["Nationalist troops began their attack {on:Attack begins} during the @ and captured the Communist commander Ye Ting {on:Ye Ting captured} before Chiang Kai-shek defended the action {on:Chiang's speech} in a speech."],
    "ww2-418": ["Nationalist authorities offered the Communists a special area in northern Shaanxi {in:Special area offered} during negotiations over the status of the @ in wartime China.", "The Communists demanded an end to the blockade {in:Blockade demands} of the @ before the American diplomat John Service reported {in:Service's report} on conditions in the region."],
    "ww2-419": ["Japan formally established the organisation later known as @ in occupied Manchuria {in:Designated}, and its personnel took part in biological attacks {from:Germ expeditions} during the war in China."],
    "ww2-420": ["The Soviet Politburo approved the proposed sentences {on:Sentences approved} before the @ took place {from:Trial} to hear charges against Japanese personnel involved in biological warfare."],
    "ww2-421": ["The Japanese military opened a station in Shanghai {in:First station} to exploit [comfort women] before the war ministry reported {in:Ministry count} that the system included 400 facilities.", "Japan issued the Kono statement {on:Kono statement} acknowledging the military’s role in the coercive system that subjected [comfort women] to sexual exploitation during the war."],
    "ww2-422": ["Britain agreed {in:Closure agreed} to close the @ temporarily under Japanese pressure and reopened the route {on:Closure ends} to allow supplies to reach China from Burma.", "Japanese advances cut the land route to China {in:Land route cut} before the first convoy over the new connecting road reached Kunming {on:Convoy arrives} via the remaining section of the @."],
    "ww2-423": ["American military aircraft carried 85 tons over the @ {in:First lift}, the airlift reached its peak monthly tonnage {in:Peak month} and operations ceased {in:Closed} after Japan’s surrender."],
    "ww2-424": ["A contract to recruit the American pilots known as the @ was signed {on:Contract signed} before the group first saw combat {on:First combat} and formally disbanded {on:Disbanded} in China."],
    "ww2-425": ["@ commanded Chinese troops in India {from:Chinese in India} and opened the training centre at Ramgarh {on:Ramgarh opens} to rebuild units that had retreated from Burma."],
    "ww2-426": ["Washington announced its intention {on:Announced} to negotiate the @, which the two countries signed {on:Signed} before Roosevelt submitted it {on:To the Senate} to the Senate for approval."],
    "ww2-427": ["Officials recorded a dinner conversation {on:Dinner record} during the @ before the Allies agreed on the text of their declaration {on:Text agreed} and released it {on:Published} to the public."],
    "ww2-428": ["Drought struck Henan {from:Drought} before the [Chinese famine] reached its most severe phase {from:Famine} in a province already suffering from the war against Japan.", "Japanese forces launched a major offensive in Henan {in:Japanese attack} after the province had been devastated by the [Chinese famine] during the war."],
    "ww2-430": ["The Chinese government issued its decree introducing the @ {on:Decree} and the fund supporting the currency ran out {in:Fund exhausted} as the war with Japan continued.", "Chinese and American officials discussed exchange rates {from:Rate talks} before the Nationalist government replaced the @ {on:Replaced} with a new currency called the gold yuan."],
    "ww2-431": ["Japanese forces opened the @ {on:Start} to destroy airfields in eastern China after the Doolittle raid, and the main phase of fighting ended {on:End} along the railway."],
    "ww2-432": ["Foreign residents proposed the @ {on:Proposed} before Japanese forces captured the Chinese capital {on:Nanking falls}, leaving many civilians dependent on the protection of the international committee."],
    "ww2-433": ["@ commanded the Japanese expeditionary forces in China {from:China command} and formally surrendered them {on:Surrenders} to representatives of the Chinese government at Nanjing."],
    "ww2-434": ["American military planners prepared a staff study {on:Staff study} for the intervention known as @ before Japanese forces surrendered {on:Tientsin surrender} to American marines at Tientsin.", "President Truman issued a statement {on:Truman statement} explaining American policy in China while marines deployed under @ assisted with the repatriation of Japanese troops."],
    "ww2-435": ["Five divisions began leaving the Japanese @ {in:Divisions leave} to reinforce the Pacific islands, and the remaining command surrendered {on:Surrender} at Nanjing after Japan’s defeat."],
    "ww2-436": ["An @ approved the southern advance {on:Southern advance}, authorised preparations for war {on:War preparation} and made the final decision {on:War decided} to fight the United States, Britain and the Netherlands."],
    "ww2-437": ["Japanese troops sailed {on:Troops sail} ahead of the [Japanese occupation of southern French Indochina], and representatives of Japan and Vichy France signed an agreement {on:Agreement signed} authorising the deployment."],
    "ww2-438": ["The Roosevelt administration announced the freezing of Japanese assets {on:Announced} and the president signed @ {on:Signed} to restrict financial transactions following Japan’s advance into Indochina."],
    "ww2-439": ["Japan submitted Proposal B {on:Proposal B}, the United States delivered the @ {on:Note handed} and Japan rejected the American terms {on:Rejected} as negotiations approached their end."],
    "ww2-440": ["@ commanded Japan’s Combined Fleet {from:Combined Fleet} and directed the operation that led to the Japanese defeat {in:Midway} at the Battle of Midway."],
    "ww2-442": ["Japanese officers tested the Pearl Harbor plan in war games {from:War games} and approved it {on:Plan approved} before the navy issued [Combined Fleet Operation Order Number 1] {on:Order issued} for the attack.", "The Japanese carrier force sailed {on:Force sailed} to attack Pearl Harbor under the plan set out in [Combined Fleet Operation Order Number 1] earlier that month."],
    "ww2-443": ["Japanese aircraft attacked @ {on:Attacked} at Pearl Harbor, where American salvage crews later raised the sunken battleship West Virginia {in:West Virginia raised} for repairs.", "By {Maryland repaired}, the American battleship Maryland had returned to service after repairs to damage sustained during the Japanese attack on @ at Pearl Harbor."],
    "ww2-444": ["Roosevelt dictated the first draft of his @ {on:Dictated} following the attack on Pearl Harbor and delivered it {on:Delivered} to a joint session of Congress.", "Congress declared war on Japan {on:War declared} shortly after President Franklin Roosevelt delivered his @ in response to the attack on Pearl Harbor."],
    "ww2-445": ["Hitler announced the [German declaration of war on the United States] {on:Declared} in a speech to the Reichstag after the Japanese attack on Pearl Harbor.", "Congress adopted a resolution recognising a state of war with Germany {on:US resolution} in response to the [German declaration of war on the United States]."],
    "ww2-446": ["An American destroyer encountered a German submarine {on:Encounter} in the @, prompting Roosevelt’s broadcast {on:Roosevelt broadcast} and a later reference by Germany {on:Cited by Germany} in its declaration of war."],
    "ww2-447": ["Japan formed the Southern Army {on:Southern Army} to conduct the @, which opened {on:Opened} with attacks across Southeast Asia according to local time."],
    "ww2-448": ["The British naval group called @ sailed from Singapore {on:Sailed} and lost both its capital ships {on:Sunk} to Japanese aircraft off the coast of Malaya."],
    "ww2-449": ["Japanese landings at Kota Bharu {on:Start} began the @, which ended {on:End} with the surrender of the British-led forces defending Singapore."],
    "ww2-452": ["American and Filipino forces surrendered on the Bataan Peninsula in the Philippines {on:Surrender} and Japanese guards forced prisoners to undertake the @ {in:March} with little food or water.", "The United States Supreme Court rejected General Homma’s petition {on:Homma petition} after a military commission convicted him of responsibility for atrocities including the @."],
    "ww2-453": ["Japanese landings at Tarakan {on:Start} opened the @, which ended {on:End} with the surrender of Dutch forces at Kalijati on the island of Java."],
    "ww2-455": ["Japanese forces captured Moulmein {on:Moulmein taken} and Rangoon {on:Rangoon taken} before advancing north during the [Japanese conquest of Burma] to seize Lashio {on:Lashio taken} and Mandalay {on:Mandalay taken} from the Allies."],
    "ww2-456": ["The first Japanese raids in the [bombing of Darwin] took place {on:First raids} and the last raid came {on:Last raid} after repeated attacks on the northern Australian port."],
    "ww2-457": ["Japanese leaders adopted the @ {on:Adopted} to concentrate their remaining strength on a smaller defensive perimeter in the Pacific as Allied forces advanced.", "Japan intended to complete preparations for the @ by {Posture due by} to protect the home islands and the routes to essential resources in Southeast Asia."],
    "ww2-458": ["Japanese officials began preparing occupation currency {in:Preparation} before issuing [Japanese invasion money] {from:Philippines} in the Philippines as a replacement for the existing Philippine peso."],
    "ww2-459": ["Japan hosted the @ in Tokyo {from:Held} after sponsoring declarations of independence in Burma {on:Burma declared} and the Philippines {on:Philippines} during its wartime occupation of Southeast Asia."],
    "ww2-460": ["British authorities completed @ {in:Completed}, Allied prisoners arrived in the surrounding Changi area {on:Prisoners arrive} and returning Allied forces liberated the prisoners {on:Liberated} after Japan surrendered."],
    "ww2-461": ["Construction of the @ began {in:Building begins}, Japanese officials shortened the deadline {in:Deadline cut} and the tracks advancing from Thailand and Burma finally met {on:Lines meet}, joining the two countries."],
    "ww2-462": ["American planners began preparing the @ {in:Planned}, the carrier Hornet sailed {on:Hornet sails} and its bombers attacked Japan {on:Raid} before continuing towards China."],
    "ww2-465": ["The American intelligence unit @ began issuing reports every six hours {in:6-hour reports} and identified the Japanese attack date {on:Date cipher read} before the Battle of Midway began {on:Battle} in the Pacific."],
    "ww2-466": ["Japan’s @ attacked Pearl Harbor {on:Pearl Harbor} and lost four of its aircraft carriers {from:Destroyed} in the decisive fighting at the Battle of Midway."],
    "ww2-471": ["American military planners approved @ {in:Approved} and completed its last revision {in:Last revised} before Admiral King revived its proposed Central Pacific route {in:Revived} at the Casablanca Conference."],
    "ww2-472": ["Allied forces demonstrated [leapfrogging] by landing on Vella Lavella {on:Vella Lavella} to bypass a Japanese stronghold on the neighbouring island of Kolombangara.", "Allied leaders agreed at Quebec {in:Rabaul bypassed} to bypass the Japanese base at Rabaul, a major application of the strategy known as [leapfrogging].", "The Allied landings at Hollandia {on:Hollandia} demonstrated [leapfrogging] by bypassing Japanese defensive positions further east on the coast of New Guinea."],
    "ww2-473": ["@ left Corregidor {on:Left Corregidor} and served {from:Area command} as supreme commander in the Southwest Pacific, directing the Allied advance back towards the Philippines."],
    "ww2-474": ["The US Navy chose [Chester Nimitz] to command the Pacific Fleet for the wartime period {Pacific Fleet} after the Japanese attack on Pearl Harbor.", "Representing the United States, Admiral [Chester Nimitz] signed the Japanese surrender document {on:Signed surrender} aboard the battleship Missouri in Tokyo Bay."],
    "ww2-475": ["The US Navy appointed Nimitz to command the @ {on:Nimitz appointed} after the Japanese attack on Pearl Harbor devastated the American battleship force.", "By {Losses made good}, the @ had replaced its losses at Pearl Harbor, well before its ships gathered in Tokyo Bay {on:In Tokyo Bay} for Japan’s formal surrender."],
    "ww2-476": ["The @ attacked Japanese bases in the Marshall Islands {on:Marshalls strikes}, struck Truk {from:Truk raid} and supported the Allied advance towards Hollandia {on:Hollandia strikes} in New Guinea."],
    "ww2-477": ["The United States ordered @ against Japan {on:Ordered}, a policy Admiral Nimitz later described {on:Nimitz's answers} in written answers submitted for the trial of Karl Dönitz."],
    "ww2-478": ["The United States formed the [Joint Army–Navy Assessment Committee] {in:Formed} and the committee delivered its final report on Japanese shipping losses {on:Final report} after the Pacific War."],
    "ww2-484": ["@ became Japan’s war minister {on:War minister} before taking over as prime minister and leading the country into war with Britain and the United States."],
    "ww2-488": ["Japanese commanders ordered the formation of organised [kamikaze] units {on:Units ordered} and launched their first successful attacks {on:First attack} against American carriers off the Philippines."],
    "ww2-491": ["Joe Rosenthal took the photograph @ {on:Taken} as American marines hoisted a second flag on Mount Suribachi during the fighting for the island.", "Joe Rosenthal won the Pulitzer Prize for photography {in:Prize} for @, which later inspired the Marine Corps War Memorial dedicated {on:Memorial} near Arlington."],
    "ww2-493": ["Japanese authorities mobilised the @ {on:Mobilised} as nursing assistants during the Battle of Okinawa and disbanded their unit {on:Disbanded}, decades before a museum opened {on:Museum opened} to commemorate them."],
    "ww2-494": ["American B-29 bombers began [air raids on Japan] from China {on:First B-29 raid} and attacked Tokyo from the Mariana Islands {on:From the Marianas} as new bases became available.", "The major incendiary phase of American [air raids on Japan] began with the attack on Tokyo {from:Fire raids begin} and continued until the final raids {in:Last raids} before Japan’s surrender."],
    "ww2-495": ["American B-29 bombers took off {on:Bombers take off} from bases in the Mariana Islands to carry out @ against densely populated areas of Tokyo.", "American bombers carried out the incendiary attack on Tokyo known as @ on the night of {Fire raid}, destroying much of the city’s residential area."],
    "ww2-496": ["@ took command of XXI Bomber Command {on:XXI Bomber Cmd} in the Pacific before leading the American Strategic Air Command {from:Led SAC} in the early Cold War."],
    "ww2-497": ["Tokyo organised a local network of neighbourhood groups {in:Tokyo network} before the Japanese government extended the @ system {on:Nationwide} across the country to mobilise civilians."],
    "ww2-498": ["Japan granted emergency powers to the government {on:Emergency powers} before establishing the @ {on:Established} to coordinate the production of military equipment for the armed forces."],
    "ww2-499": ["An [Imperial General Headquarters Announcement] reported the fall of Saipan {on:Saipan bulletin} and a later bulletin {on:Leyte bulletin} claimed major Japanese successes in the fighting off Leyte."],
    "ww2-500": ["Japan introduced military volunteering in Taiwan {in:Taiwan volunteers} and reorganised youth groups under the Imperial Subjects’ Public Service Association {in:Imperial Subjects’ association} as part of the @ in the colonies."],
    "ww2-501": ["Japanese authorities recruited labourers known as [rōmusha] during their occupation of the Dutch East Indies {from:Occupation} and sent many to work on the Burma Railway {from:Burma railway} under harsh conditions."],
    "ww2-502": ["American bombers flew the first missions of @ {on:First missions} to disrupt Japanese imports and laid the final mines {on:Ended} as the Pacific War drew to a close."],
    "ww2-503": ["American planners set target dates {on:Dates set} for the landings proposed under @ and issued orders {on:Olympic ordered} for Operation Olympic against the southern Japanese island of Kyushu.", "Allied planners set a target date of {Olympic target} for Operation Olympic, the planned first stage of @ against the Japanese island of Kyushu.", "The planned landing near Tokyo under Operation Coronet was scheduled for {Coronet target} as the second major stage of @ against the Japanese home islands."],
    "ww2-504": ["The Swedish economist @ discussed a Japanese peace initiative with American officials at Wiesbaden {on:Wiesbaden talk} and later headed the International Monetary Fund {from:IMF head} in Washington."],
    "ww2-505": ["The United States, Britain and China issued the @ {on:Issued}, the Soviet Union joined it {on:Soviet adherence} and Japan accepted its terms {on:Accepted} to end the war."],
    "ww2-506": ["Admiral Stark recommended a policy of [Europe first] in his Plan Dog memorandum {in:Plan Dog}, and American and British planners endorsed the strategy {in:ABC-1} through their ABC-1 agreement.", "British and American leaders reaffirmed the strategy of [Europe first] {on:Restated} at their Washington conference after Japan’s attack brought the United States into the war."],
    "ww2-507": ["Japan incorporated the slogan [hakkō ichiu] into national policy {on:National policy} and foreign minister Matsuoka invoked the idea {on:Matsuoka letter} in a letter explaining Japan’s international aims."],
    "ww2-508": ["Roosevelt signed the executive order enabling the [internment of Japanese Americans] {on:Order signed}, and the government announced the lifting of the general exclusion order {in:Exclusion lifted} before the war ended.", "The last War Relocation Authority camp closed {on:Last camp closed} and the United States formally apologised {on:Apology} for the wartime @ through the Civil Liberties Act."],
    "ww2-509": ["The US Army formed the @ {in:Formed} and attached the 100th Infantry Battalion {on:100th joins} before the regiment helped rescue the Lost Battalion {on:Lost Battalion} in the Vosges mountains.", "President Harry Truman reviewed the returning soldiers of the @ {on:Truman review} and praised the Japanese American unit for its wartime service in Europe."],
    "ww2-510": ["Admiral @ commanded the United States Fleet {from:Fleet command} and argued for a stronger effort in the Pacific {in:Casablanca} at the Casablanca Conference."],
    "ww2-511": ["Japan’s invasion of Burma {in:Start} began the @, which ended {in:End} when Japan announced its surrender after Allied forces had recaptured Rangoon."],
    "ww2-512": ["British commanders formed @ {on:Formed} and ordered the destruction of the Yenangyaung oilfields {on:Oilfields fired} as the Japanese advance threatened to capture them intact.", "The retreating formations of @ reached Tamu {from:Reaches Tamu} on the frontier with India and came under the authority of IV Corps {on:Under IV Corps} after leaving Burma."],
    "ww2-513": ["Scientists first produced [mepacrine] {in:First made} and experiments in Australia demonstrated {in:Daily dose proven} that a daily dose of the drug could prevent attacks of malaria.", "During the monsoon {in:Sick per wounded}, before widespread preventive use of [mepacrine], the Eastern Army in Burma admitted 120 sick soldiers to hospital for each wounded man.", "By {Sick per wounded#2}, as preventive measures including daily [mepacrine] took effect, the ratio of sick to wounded soldiers in Burma had fallen to ten to one."],
    "ww2-514": ["Orde Wingate formed the brigade that became the @ {in:Brigade formed}, led its first expedition {from:First expedition} and sent troops into Burma by air {from:Second fly-in} on the second operation."],
    "ww2-515": ["@ led Gideon Force in East Africa {in:Gideon Force} before commanding the Chindits {from:Chindits} in long-range operations behind Japanese lines in Burma."],
    "ww2-519": ["@ took command of Burma Corps {in:Burma Corps} during the Allied retreat towards India and later served {from:Gov.-General} as governor-general of Australia after his military career."],
    "ww2-521": ["The @ expanded rapidly {from:Expanded} in the Second World War as volunteers joined units that fought in Africa, Europe and Asia.", "The @ reached its peak recorded strength {on:Peak strength} shortly after the formal surrender of Japan and before the demobilisation of its wartime recruits.", "The authorities divided the @ {in:Divided} between the newly independent states of India and Pakistan as British rule on the subcontinent ended."],
    "ww2-522": ["A conference in India {in:Conference} led to the creation of the @, which began work {in:Began work} and was wound up {in:Wound up} after coordinating wartime supplies across the region."],
    "ww2-523": ["Japanese forces began the [bombing of Calcutta] {from:First raids} and attacked the docks again {on:Dock raid} to disrupt the movement of Allied supplies through the Indian port."],
    "ww2-524": ["The [Bengal famine] extended across the years {Famine} as rising rice prices and wartime disruption placed food beyond the reach of millions of people.", "Deaths during the [Bengal famine] reached their highest levels {from:Deaths peaked} as starvation and disease spread among people who could no longer afford sufficient food."],
    "ww2-525": ["The Indian government appointed the @ {in:Appointed} to investigate wartime food shortages and the causes of the catastrophic loss of life in Bengal.", "The @ first met in New Delhi {on:First met} and issued its report on Bengal {on:Bengal report} after taking evidence from witnesses in Calcutta and the districts."],
    "ww2-526": ["The Congress leadership adopted the resolution launching the @ {on:Resolution} and British authorities arrested Gandhi and other senior leaders {on:Arrests} before protests spread across India."],
    "ww2-527": ["@ served as president of the Indian National Congress {from:Congress head} and later escaped from India {in:Left India} to seek foreign support for the struggle against British rule."],
    "ww2-528": ["Officers formed the first @ {from:Formed} using troops captured by Japan, and Subhas Chandra Bose revived it {in:Revived} before its soldiers advanced towards Imphal {in:To Imphal} alongside Japanese forces."],
    "ww2-529": ["The first of the @ took place {from:First trial} at the Red Fort in Delhi, and the authorities remitted the sentences of transportation {on:Sentences remitted} after widespread protests."],
    "ww2-530": ["Japan sponsored the proclamation of the @ {on:Proclaimed} under Ba Maw, but the Burmese army turned against the Japanese {on:Army rising} as Allied troops advanced."],
    "ww2-531": ["@ led the Burmese army’s revolt against Japan {on:Rising} and later headed the Executive Council {from:Council leader} during the negotiations for independence from Britain."],
    "ww2-532": ["Thailand declared war on Britain and the United States {on:War declared} despite opposition from the @, and the regent declared the wartime proclamation void {on:Declaration void} after Japan surrendered.", "Thailand signed a peace agreement with Britain {on:Peace with Britain} after the @ had helped the Allies oppose the Japanese occupation of the country."],
    "ww2-533": ["Japanese commanders presented an ultimatum {on:Ultimatum} at the start of the @ and overcame the remaining organised French resistance {on:Country held} to secure control of the colony."],
    "ww2-534": ["The [Vietnamese famine] reached its height {from:At its height} in the north of the country as wartime disruption prevented adequate supplies of rice from reaching the region."],
    "ww2-535": ["Vietnamese Communists founded the @ {in:Founded}, formed the first unit of its Liberation Army {on:Liberation Army} and took control of Hanoi {on:Took Hanoi} during the August Revolution."],
    "ww2-536": ["Japanese authorities established the @ {on:Founded} in Java, members of the force revolted at Blitar {on:Blitar revolt} and the organisation disbanded {on:Disbanded} after Japan’s surrender."],
    "ww2-537": ["The Japanese-sponsored @ proclaimed independence {on:Independence} under José Laurel, whose cabinet moved to Baguio {on:Cabinet to Baguio} as American troops advanced through the Philippines."],
    "ww2-538": ["The @ fought against the Japanese occupation {from:Active} and formally disbanded {on:Disbanded} after British forces returned to Malaya at the end of the war."],
    "ww2-539": ["Japanese commanders ordered @ {on:Ordered} and screened Chinese civilians in Singapore {from:City screening} before a British military court tried officers involved in the killings {in:Trial} after the war."],
    "ww2-540": ["Sukarno read the @ {on:Proclaimed} after Japan announced its surrender, but the Netherlands did not formally transfer sovereignty until {Dutch transfer} following years of armed conflict."],
    "ww2-542": ["Britain introduced the wartime @ {in:Introduced} to protect merchant shipping, and American authorities gradually organised coastal convoys {from:US coast} in response to German submarine attacks."],
    "ww2-543": ["Germany had 57 boats in its @ fleet {in:At outbreak} at the outbreak of war in Europe and commissioned 1,162 boats {from:Commissioned} during the conflict."],
    "ww2-544": ["Admiral @ headed the German navy {from:Navy chief} and served as Hitler’s successor {from:Head of state} as head of state during the final collapse of Nazi Germany."],
    "ww2-545": ["German submarines began using coordinated @ attacks in the Atlantic {in:First used}, and Admiral Dönitz called off operations against the main North Atlantic convoys {on:Called off} after heavy losses."],
    "ww2-546": ["German submariners called the period of successful attacks on Atlantic shipping {from:Period} the @, and several leading commanders were lost {in:Aces lost} as British defences improved."],
    "ww2-547": ["Allied planners gave priority {on:Priority set} to closing the @, achieved continuous air coverage {in:Covered} and obtained access to bases in the Azores {in:Azores base} to strengthen patrols."],
    "ww2-548": ["The first British @ entered service {in:First in service} and ships of this type joined the North Atlantic convoy battles {in:North Atlantic} to protect merchant vessels from German submarines."],
    "ww2-549": ["The Hedgehog weapon was ready by the end of {Hedgehog ready} and a unit equipped with the Leigh Light began work {in:Leigh Light unit} to improve Allied [anti-submarine warfare]."],
    "ww2-550": ["The British first used the name @ {on:Name first used} for their underwater detection project, and development accelerated {in:Developed} at the Admiralty research establishment in Portland."],
    "ww2-551": ["The United States established a shore network for [high-frequency direction finding] {in:US shore network} and Allied escorts began carrying the equipment {in:In escort ships} to locate German submarines at sea."],
    "ww2-552": ["The capture of German naval material at Narvik {in:Narvik capture} helped the staff of @ before a later interruption {from:Shark blackout} in their work on German submarine signals."],
    "ww2-554": ["German submarine losses reached exceptional levels {in:U-boats lost} during the period known as @, forcing Admiral Dönitz to withdraw his boats from the North Atlantic convoy routes.", "Admiral Dönitz withdrew German submarines from the main North Atlantic convoy routes {from:Withdrawal} after the severe losses of the campaign known as @."],
    "ww2-555": ["German designers completed a mock-up of the @ {in:Mock-up ready}, the first boat was launched {on:First launched} and the design made its only wartime patrol {from:Only war patrol} just before Germany surrendered."],
    "ww2-556": ["Norway created @ {in:Set up} to manage its merchant fleet after the German invasion and ended its wartime operations {on:Wound up} following the defeat of Germany."],
    "ww2-557": ["American shipyards launched the first @ {on:First launched} and received the last contracts {in:Last contracts} for the standard cargo vessel designed to replace Allied shipping losses."],
    "ww2-558": ["The United States began the @ {in:Begun} and placed its final orders for Liberty ships {in:Liberty orders} as American shipyards shifted production towards newer designs."],
    "ww2-559": ["The United States converted two liners {in:US conversions} for use as [auxiliary cruisers] during the war with Spain, decades before German merchant raiders attacked Allied shipping.", "The German [auxiliary cruiser] Atlantis left Kiel {on:Atlantis sails} and began its first operational cruise {on:First cruise} before another German raider sank the Australian cruiser Sydney {on:Sydney sunk} off Western Australia."],
    "ww2-560": ["The battleship Bismarck left Norway {on:Left Norway} during @, sank the British battlecruiser Hood {on:Hood sunk} and was itself sunk {on:Bismarck sunk} after a pursuit across the North Atlantic."],
    "ww2-561": ["German warships left Brest {on:Left Brest} and reached Germany {on:Reached Germany} during the @, passing through the English Channel despite British attempts to intercept them."],
    "ww2-562": ["The merchant ships of @ sailed {on:Sailed} for the Soviet Union, received orders to scatter {on:Order to scatter} and reached port in small groups until the last arrivals {on:Last ships in} despite heavy losses."],
    "ww2-563": ["The Allies established the @ {on:Formed} to protect convoys in the western Atlantic before Canada assumed responsibility {on:Canada's theatre} for the Northwest Atlantic theatre."],
    "ww2-564": ["Admiral Harold Stark prepared the first draft of the @ {on:First draft} and revised it {on:Revised} for President Roosevelt to explain his proposed strategy for a two-ocean war."],
    "ww2-565": ["The British War Cabinet approved the @ {on:Cabinet decision}, new milling rules followed {on:Milling rules} and restrictions on bread sales took effect {on:Sales rules} to conserve wheat during the war."],
    "ww2-566": ["A German submarine sank a British liner {on:Laconia sunk} in the @, an American aircraft attacked the rescuers {on:U-156 bombed} and Dönitz issued orders {on:Laconia order} restricting future rescue attempts."],
    "ww2-567": ["Britain introduced the wartime @ system {on:Introduced} and made certification compulsory {on:Compulsory} to check neutral cargoes before they sailed for destinations subject to the blockade."],
    "ww2-568": ["Admiral Dönitz described the @ in his command diary {on:Diary entry} as the submarines’ main task before breaking off the North Atlantic convoy battle {on:Battle broken off} following heavy losses."],
    "ww2-569": ["Italian troops invaded Egypt from Libya {on:Start} at the start of the @, which ended {on:End} when the remaining Axis forces surrendered in Tunisia."],
    "ww2-570": ["Germany formed the @ {in:Formed} to support Italian forces in Libya, and its remaining troops surrendered {from:Surrendered} with other Axis formations in Tunisia."],
    "ww2-571": ["@ took command of the Afrika Korps {in:Afrika Korps} and was promoted to field marshal {on:Field marshal} after German and Italian forces captured Tobruk."],
    "ww2-573": ["British forces launched @ {on:Launched}, relieved Tobruk {on:Tobruk relieved} and forced the Axis garrison at Halfaya Pass to surrender {on:Halfaya surrenders} during the fighting on the frontier between Egypt and Libya."],
    "ww2-575": ["Axis forces began their assault {on:Assault} and the garrison surrendered {on:Surrender} before British MPs debated a motion of censure {on:Censure vote} over the @ and other setbacks."],
    "ww2-577": ["@ led the British Eighth Army {from:Eighth Army} and opened the offensive {on:El Alamein} that broke the Axis position at the Second Battle of El Alamein."],
    "ww2-580": ["Allied planners adopted the name @ {on:Code-named} for the landings in French North Africa, which began {on:Landings} before armistice talks opened {on:Armistice talks} between French and American commanders in Morocco."],
    "ww2-581": ["Admiral Darlan ordered a ceasefire {on:Cease-fire} and French leaders agreed {on:Agreement} that he should become high commissioner under the arrangement known as the @ in North Africa.", "The formal agreement implementing the @ was signed {on:Signed} shortly before the admiral was assassinated {on:Darlan killed} at his headquarters in Algiers."],
    "ww2-582": ["The Allied race to reach Tunis {on:Start} opened the @, which ended {on:End} with the surrender of the remaining German and Italian forces in North Africa.", "By {Troops}, the opposing forces in the @ numbered about 500,000 Allied troops and 350,000 Axis troops as reinforcements arrived in North Africa."],
    "ww2-586": ["The @ became an organ of the Italian state {in:Organ of state} and held its final meeting {from:Last meeting} before the new government abolished it {on:Abolished} after Mussolini’s removal."],
    "ww2-587": ["Italian and Allied representatives signed the @ {on:Signed} and announced it {on:Announced} before meeting in Malta {on:Long terms} to sign more detailed surrender terms.", "The peace treaty with Italy took effect {on:Ended}, bringing the wartime armistice arrangements that began with the @ to an end."],
    "ww2-588": ["Germany issued orders for @ {on:Orders} and launched the operation {on:Launched} to disarm Italian forces after Italy announced its armistice with the Allies.", "Rome surrendered to German forces {on:Rome yields} during @ and the Germans completed the main phase of disarming Italian units in the Balkans {on:Balkans done} soon afterwards."],
    "ww2-589": ["Mussolini and his supporters established the @ {from:Proclaimed} in German-occupied Italy, and the new Fascist party adopted the Verona Manifesto {on:Verona Manifesto} as its political programme.", "The @ collapsed {from:Ended} as the Allied advance and the partisan uprising ended Mussolini’s rule in the German-occupied north of Italy."],
    "ww2-590": ["The Allied landings on the Italian mainland began {on:Start} during the @, and the surrender of German forces in Italy took effect {on:End} near the end of the European war."],
    "ww2-593": ["Benedict traditionally founded the abbey of @ {in:Founded} and a new basilica was consecrated {in:New basilica} before Allied bombers destroyed much of the monastery {on:Bombed} during the Italian campaign."],
    "ww2-595": ["Allied forces opened the offensive that led to the [liberation of Rome] {on:Offensive opened} and entered the Italian capital {on:Troops entered} after breaking through the German defences to the south."],
    "ww2-596": ["German forces built the @ {in:Built} across northern Italy, where the Allies launched Operation Olive {on:Olive launched} and finally broke through {in:Broken through} during the spring offensive."],
    "ww2-597": ["The @ took shape {in:Began} after the armistice, grew to an estimated 130,000 members {in:Peak strength} and launched a general insurrection {in:Insurrection} against the remaining occupation forces."],
    "ww2-598": ["The announcement of the armistice with the Allies {on:Start} triggered the @, which ended {in:End} with the collapse of Mussolini’s German-backed regime in northern Italy."],
    "ww2-599": ["German troops carried out the @ {from:Killings} and an Italian court sentenced Walter Reder {on:Reder sentenced} before further convictions followed {on:Later verdict} in a later trial of former SS men."],
    "ww2-600": ["Partisans captured Mussolini {on:Captured} and shot him {on:Shot} before displaying his body in Milan {on:Piazzale Loreto} following the [death of Benito Mussolini] in northern Italy.", "The Italian authorities returned Mussolini’s remains for reburial in Predappio {in:Reburied}, more than a decade after the @ and the public display of his body in Milan."],
    "ww2-601": ["German representatives signed the terms of the [surrender at Caserta] {on:Signed} and the agreement took effect {on:In force}, ending organised German resistance in Italy."],
    "ww2-602": ["British and American leaders held the @ {from:Held} in Washington to settle Allied strategy for the next stage of the war in Europe.", "Allied leaders at the @ selected {Target date set} as the target date for the proposed invasion of north-western Europe across the English Channel."],
    "ww2-603": ["Allied forces captured the @ {on:Occupied} and formed the United States Fifteenth Air Force {on:Fifteenth formed} to attack targets in Europe from bases in southern Italy."],
    "ww2-604": ["President Roosevelt appealed to the warring governments {on:Roosevelt's appeal} to spare civilians and unfortified cities as the threat of [strategic bombing] grew in Europe.", "The United States published its summary report {on:Survey reported} assessing the effects of [strategic bombing] on Germany’s ability to wage war in Europe."],
    "ww2-605": ["Britain established @ {on:Formed} during a reorganisation of the Royal Air Force, and Arthur Harris led it {from:Harris commanded} through much of the offensive against German cities."],
    "ww2-606": ["British authorities issued the @ {on:Issued} and Air Chief Marshal Portal clarified its meaning {on:Portal's minute} in a minute concerning attacks on built-up areas.", "The @ guided British bombing policy until {In force until}, when the Casablanca directive established new priorities for the combined Anglo-American offensive against Germany."],
    "ww2-608": ["British investigators examined photographs taken {from:Photographs} on bombing operations before issuing the @ {on:Report dated} to document how often crews failed to reach their intended targets."],
    "ww2-609": ["Allied leaders issued the Casablanca directive {on:Directive} setting out the aims of the @, and the Pointblank directive followed {on:Pointblank} with priorities for attacking German air power."],
    "ww2-610": ["The US Army activated the @ {on:Activated} and its heavy bombers flew their first mission {on:First mission} from Britain against a railway target in occupied France."],
    "ww2-611": ["American heavy bombers began daylight [precision bombing] operations from Britain {on:First US raid} before Allied leaders met at Casablanca {in:Casablanca} to coordinate their air offensive against Germany."],
    "ww2-612": ["The Allied [bombing of Hamburg] under the name Operation Gomorrah took place {from:Gomorrah} and included a firestorm that devastated much of the city."],
    "ww2-617": ["The @ flew its first long-range escort mission with the Eighth Air Force {on:First escort} and began accompanying American bombers over Berlin {in:Over Berlin} as Allied fighter range increased."],
    "ww2-618": ["The Allied air offensive known as @ took place {from:Fought} as American and British bombers attacked German aircraft factories and fought the Luftwaffe over Europe."],
    "ww2-619": ["The RAF conducted its sustained [bombing of Berlin] campaign {from:Battle of Berlin}, and American bombers first reached the capital {on:First US raid} before a major American raid {on:US raid} near the end of the war."],
    "ww2-620": ["British and American forces carried out the main [bombing of Dresden] raids {from:Raids} and Churchill questioned the policy of bombing German cities {on:Churchill minute} in a memorandum after the attack."],
    "ww2-621": ["@ served as bishop of Chichester {from:Bishop} and spoke in the House of Lords {on:Lords speech} against the bombing of German cities by the Royal Air Force."],
    "ww2-622": ["British bombers first used the radar countermeasure called Window {from:Window used} to disrupt the @, and its architect lost his command {on:Kammhuber out} after the raids on Hamburg."],
    "ww2-623": ["Allied claims of German fighter losses were particularly high {from:Heaviest losses} as the Luftwaffe struggled to sustain the @ against the combined bomber offensive.", "On {Aircraft on D-Day}, the demands of the @ left few German aircraft available to oppose the Allied landings on the beaches of Normandy."],
    "ww2-624": ["German authorities created the @ {on:Formed} to increase fighter production and broadened its remit {on:Widened} to cover a wider range of armaments."],
    "ww2-625": ["The Allies opened their main @ against German fuel production {on:Start} and carried out the final raids {on:End} shortly before the end of the war in Europe."],
    "ww2-626": ["Nazi Germany established the @ {in:Founded} to organise civilian protection against air raids and made participation in air defence a legal duty {in:Made a duty} before the war."],
    "ww2-627": ["The United States established the @ {on:Established}, which published its summary of the European campaign {on:European report} and its assessment of the Pacific campaign {on:Pacific report} after Japan’s surrender."],
    "ww2-628": ["The RAF first used the expression [lack of moral fibre] {on:Term first used} and issued further guidance {on:Waverer letter} about aircrew who refused to continue flying on operations."],
    "ww2-629": ["Germany launched the first operational [V-1 flying bomb] attack against Britain {on:First launched} after the Allied landings in Normandy opened a new front in France.", "Germany used the @ against targets in Britain and continental Europe {from:In use} as advancing Allied armies forced German troops from their launch sites."],
    "ww2-630": ["German engineers first launched a [V-2 rocket] successfully {on:First launch} and Germany used the weapon {from:Used} against targets including London and Antwerp in the closing months of the war."],
    "ww2-631": ["The SS established @ {on:Founded} and forced prisoners to assemble V-2 rockets {from:V-2 assembly} in underground tunnels before evacuating the camp {in:Evacuated} as American forces approached."],
    "ww2-632": ["The @ opened its headquarters in Britain {on:Command opened} and began providing continuous fighter cover {on:Column cover} for American armoured columns during the breakout from Normandy."],
    "ww2-633": ["The Allies gained [air supremacy] over western Europe {from:Won} before the Normandy landings, and the American bombing survey published its findings {on:Survey report} about the defeat of the Luftwaffe."],
    "ww2-634": ["Allied planners drew up the first version of @ {in:First drafted}, adopted it {in:Adopted} as a basis for invading France and set it aside {in:Set aside} to prepare for landings in North Africa."],
    "ww2-635": ["Allied staff completed the outline plan for @ {in:Outline plan}, secured approval {in:Approved} and launched the invasion {on:Launched} with landings on the Normandy coast."],
    "ww2-636": ["Allied troops landed in Normandy {on:Normandy assault} while @ encouraged German commanders to expect a larger landing in the Pas-de-Calais later that summer.", "The Allied deception plan known as @ suggested that the main invasion would fall on the Pas-de-Calais in the third week of {Fake main blow} after the Normandy landings."],
    "ww2-637": ["Germany built the @ {from:Built} along the coast of western Europe, and Hitler demanded stronger defences {on:Hitler's demand} before the Allies breached them {on:Breached} in Normandy."],
    "ww2-641": ["Allied planners adopted the code name for the [Mulberry harbour] project {in:Code-named} and began using the artificial port {on:First used} before a storm {from:Storm} damaged the installations off Normandy."],
    "ww2-646": ["Resistance fighters began the uprising {on:Rising} that led to the [liberation of Paris], and the German commander surrendered {on:German surrender} as French and American troops entered the capital."],
    "ww2-651": ["The @ operated {from:Ran} to supply Allied armies advancing across France, reaching its highest daily tonnage {on:Peak day} soon after the truck route opened."],
    "ww2-653": ["German soldiers shot American prisoners during the @ {on:Massacre} and a military tribunal opened proceedings {on:Trial opened} before sentencing the convicted defendants {on:Sentences} at Dachau."],
    "ww2-655": ["Eisenhower and Montgomery discussed the Allied @ in Brussels {on:Brussels talks} before the Allied chiefs met at Malta and agreed {on:Malta accord} how to advance into Germany."],
    "ww2-658": ["Eisenhower revised his plans {on:Plan changed} for the @ and American forces reached the Elbe {on:Elbe reached} before German representatives signed the surrender {on:Reims surrender} at Reims."],
    "ww2-659": ["American and Soviet patrols made the contact commemorated as @ {on:First contact}, their commanders met {on:Commanders meet} and the Allies publicly announced the meeting {on:Announced} as Germany faced defeat."],
    "ww2-660": ["Allied forces opened a front in France {on:Front in France} that intensified Germany’s @, and Hitler launched the Ardennes offensive {on:Ardennes gamble} in an attempt to reverse the western advance."],
    "ww2-661": ["Nazi rule extended across much of [German-occupied Europe] {from:Occupied} as the Wehrmacht conquered territory and installed military and civilian administrations in different countries.", "Hitler boasted of German control over the continent {on:Hitler's boast} in a speech delivered as the Nazi state exploited the resources of @ for its war effort."],
    "ww2-662": ["Germany established a @ in Norway {on:Norway} and another in the Netherlands {in:Netherlands} before Hitler issued a decree {on:Eastern decree} governing civilian administration in occupied Soviet territory."],
    "ww2-663": ["Germany presented its first demand for [occupation costs] to France {on:First demand}, reduced the daily payment {in:Reduced} and increased it again {in:Raised} after occupying the southern zone."],
    "ww2-664": ["The Vichy government introduced the @ {on:Introduced} to compel French workers to provide labour for Germany as the war increased the demand for manpower.", "The original French law establishing the @ required men born in the years {Liable} to undertake compulsory labour for the German war effort."],
    "ww2-665": ["@ served as Hitler’s chief official for labour recruitment {from:Labour chief} and directed the forced deportation of millions of workers from occupied Europe to Germany."],
    "ww2-667": ["German authorities imposed a food embargo {in:Food embargo} that contributed to the [Dutch famine] in the western Netherlands before liberation {on:Liberation} allowed relief supplies to reach the population."],
    "ww2-668": ["The @ affected the country {from:Famine} as Axis occupation, disrupted transport and the Allied blockade combined to restrict the supply of food.", "The worst winter of the @ was that of {Worst winter}, when the collapse of food supplies brought widespread starvation to Athens and other cities.", "Relief shipments under Swedish supervision began reaching the country {in:Swedish relief} during the @ to ease shortages created by occupation and the wartime blockade."],
    "ww2-669": ["The German @ operated {from:In force} and faced a change of leadership {on:Stülpnagel resigned} when Otto von Stülpnagel resigned over the policy of reprisals against civilians."],
    "ww2-670": ["@ headed the government of Vichy France {from:Head of govt} and declared his desire for a German victory {on:Radio speech} in a radio broadcast to the French public."],
    "ww2-671": ["Vichy France created the @ {on:Created}, members murdered Jewish hostages at Rillieux {on:Rillieux killings} and a French court convicted Paul Touvier {in:Touvier convicted} for his part in the crime."],
    "ww2-672": ["The German [occupation of Denmark] began {on:Occupied}, the Danish government ceased functioning {on:Government stopped} and liberation came {on:Liberated} to most of the country after the German surrender."],
    "ww2-673": ["@ announced an attempted coup {on:Coup} during the German invasion of Norway and later served {from:Minister-pres.} as minister-president under the German occupation."],
    "ww2-674": ["Germany established the @ {on:Established} and Dutch workers went on strike {on:February strike} against the persecution of Jews before the occupation authorities in the Netherlands issued a decree {in:Labour decree} imposing compulsory labour."],
    "ww2-675": ["Hitler decreed the annexation of Polish territory {on:Annexed} that became part of the @, and Polish authorities executed its former governor Arthur Greiser {on:Greiser hanged} after the war."],
    "ww2-677": ["The SS founded @ {in:Founded} and the postwar tribunal examining its activities delivered judgment {on:RuSHA judgment} in the trial of the SS Race and Settlement Main Office."],
    "ww2-678": ["@ exercised authority as Reich Protector of Bohemia and Moravia {from:Reich Protector} before being replaced in practice by Reinhard Heydrich and sentenced {in:Sentenced} at Nuremberg."],
    "ww2-679": ["@ served as acting Reich Protector of Bohemia and Moravia {from:Reich Protector} and died of wounds inflicted by agents of the Czechoslovak government in exile."],
    "ww2-680": ["The agents assigned to @ parachuted into occupied Czechoslovakia {on:Parachuted}, attacked Reinhard Heydrich {on:Attack} and fought German forces {on:Crypt battle} in the crypt of a Prague church."],
    "ww2-681": ["German police and SS units destroyed the Czech village and murdered its men {on:Massacre} during the @ in reprisal for the assassination of Reinhard Heydrich."],
    "ww2-682": ["Germany established the @ {in:Established} and installed Milan Nedić’s collaborationist government {on:Nedić government} before German forces withdrew {in:Germans left} as the Red Army and Yugoslav Partisans advanced."],
    "ww2-683": ["The Ustaša authorities operated the @ {from:In operation} in the Independent State of Croatia, where surviving prisoners attempted a mass breakout {on:Breakout} as the war drew to a close."],
    "ww2-684": ["The @ lasted through the period {Occupation} and included German, Italian and Bulgarian zones of control across the mainland and islands.", "German authorities deported most of the Jews of Salonika {from:Salonika deported} during the @, sending them by train to the Auschwitz killing centre.", "German troops completed their withdrawal from mainland Greece {on:Last Germans left} near the end of the @, although some island garrisons held out longer."],
    "ww2-685": ["Vidkun Quisling became minister-president of occupied Norway {in:Quisling premier} and German pressure intensified {in:Into Vichy cabinet} to bring advocates of [collaborationism] into the Vichy government in France."],
    "ww2-686": ["German authorities formed Battalion 118 of the @ {in:Battalion 118}, its members participated in the destruction of Khatyn {in:Khatyn} and the battalion left Belarus {in:Left Belarus} during the German retreat."],
    "ww2-687": ["The Germans formed the @ {from:Formed} with recruits from several European countries and sent it into action {in:Into action} during the invasion of the Soviet Union.", "The @ fought in Hungary {from:Budapest} and took part in German efforts to relieve the Axis forces encircled in Budapest by the Red Army."],
    "ww2-690": ["Women accused of [horizontal collaboration] were killed at Monterfil in Brittany {on:Monterfil killing} after being publicly shorn during the liberation of France.", "Norway enacted legislation {in:Norway law} affecting the citizenship of women who married German men during the occupation, a form of conduct associated with accusations of [horizontal collaboration]."],
    "ww2-691": ["Wilhelm Frick ordered the establishment of [Wehrmacht brothels] {on:Reich decree} throughout Germany for soldiers going to war after the invasion of Poland."],
    "ww2-692": ["Residents of Le Chambon and surrounding villages sheltered Jewish refugees {from:Le Chambon}, including many [hidden children] whose families sought to protect them from deportation."],
    "ww2-693": ["German commanders ordered a ratio of hostages to be killed in reprisals {on:Ratio ordered} before German troops carried out the @ {from:Killings} in occupied Serbia."],
    "ww2-694": ["Members of the Waffen-SS carried out the @ {on:Massacre} and a French court in Bordeaux tried some of those involved {in:Bordeaux trial} for their role in the killings."],
    "ww2-695": ["Italian partisans attacked German police in Via Rasella {on:Via Rasella}, German forces carried out the @ {on:Massacre} and an Italian court sentenced Erich Priebke {in:Priebke verdict} to life imprisonment."],
    "ww2-696": ["German authorities imposed the term @ {in:Term imposed} for operations against alleged partisans and issued a field manual {in:Field manual} setting out instructions for these campaigns."],
    "ww2-697": ["After Hitler announced the resettlement policy known as @ {on:Announced}, ethnic Germans moved from Bukovina {from:Bukovina moves} and German authorities later halted the Zamość resettlement campaign {in:Zamość halted} after resistance by Poles."],
    "ww2-698": ["Italy adopted a position of @ {in:Italy} when war began in Europe, Turkey announced a similar position {in:Turkey} and Spain claimed the same status {from:Spain} during the conflict."],
    "ww2-699": ["The Allies warned neutral governments about transactions involving @ {on:Allied warning} and later signed an agreement with Switzerland {on:Washington deal} in Washington concerning the return of looted assets."],
    "ww2-700": ["The Allies established the @ {on:Created} before the invasion of Sicily, shortened its name {on:Renamed AMG} and ended most of its responsibilities in Italy {on:Ended} after the war."],
    "ww2-701": ["An organised [resistance movement] in occupied Europe could take many forms {from:Active} under the German occupation, from intelligence gathering and sabotage to armed action against Axis forces.", "States signed the Hague Convention {on:Hague rules} and adopted the Third Geneva Convention {on:Geneva III}, setting out conditions relevant to the treatment of captured members of a [resistance movement] in war."],
    "ww2-703": ["The @ operated {from:Active} under German occupation, held the first meeting of its National Council {on:CNR first met} and brought armed groups together {in:FFI formed} as the French Forces of the Interior."],
    "ww2-704": ["@ served as de Gaulle’s delegate in occupied France {from:Delegate} and worked to unite the separate organisations of the resistance under a national council.", "The French resistance leader @ parachuted into Provence on the night beginning {Parachuted} to act as de Gaulle’s representative and coordinate resistance groups."],
    "ww2-705": ["The Vichy government introduced compulsory labour service {on:STO law} in a law that drove many young men to join the French @ to avoid deportation to Germany."],
    "ww2-706": ["The British government approved the charter of the @ {on:Charter approved}, established its headquarters in Baker Street {on:Baker Street} and disbanded the organisation {in:Disbanded} following the end of the war."],
    "ww2-707": ["The United States established the @ {on:Established} to gather intelligence and conduct special operations overseas before abolishing the wartime agency {on:Abolished} after Japan’s surrender."],
    "ww2-708": ["Allied planners chose the name @ {in:Name chosen} for a programme that sent its first team into occupied France {in:First team} to work with local resistance groups."],
    "ww2-709": ["Soviet authorities seized leaders of the @ {from:Leaders seized} and tried them in Moscow {from:Moscow trial} as the Soviet Union consolidated its influence over postwar Poland."],
    "ww2-710": ["Polish resistance forces adopted the name @ {on:Named}, received orders for Operation Tempest {on:Tempest ordered} and formally disbanded {on:Dissolved} as the Red Army advanced through Poland."],
    "ww2-711": ["The @ shared its work on German naval and military communications with British and French representatives {from:Enigma shared} shortly before Germany invaded Poland.", "The @ became the sole channel {in:Sole SIS link} for a stream of intelligence to British officials and secured an agreement {on:US funds agreed} for American funding of its wartime work."],
    "ww2-712": ["The @ fought Axis occupation forces {from:Active} and won formal support from the Allied leaders {on:Tehran backing} at the closing session of the Tehran Conference."],
    "ww2-713": ["@ survived the German raid on Drvar {on:Drvar raid} while leading the Yugoslav Partisans and later served {from:President} as president of Yugoslavia until his death."],
    "ww2-714": ["The royalist @ fought in Yugoslavia {from:Active} under Draža Mihailović, whom the postwar government executed {on:Mihailović shot} after a trial for treason and war crimes."],
    "ww2-715": ["The @ fought Axis forces {from:Active} and destroyed the Gorgopotamos bridge with British assistance {on:Gorgopotamos} before the Varkiza agreement {on:Varkiza} sought to settle the conflict between rival Greek forces."],
    "ww2-716": ["The Communist-led @ fought in the Italian resistance {from:Active} and some units began operating alongside the British Eighth Army {in:With 8th Army} as Allied troops advanced north."],
    "ww2-717": ["German authorities established a new regime in occupied Norway {on:Regime set up} before the @ formed Milorg {from:Milorg founded} to coordinate military resistance until liberation {from:Liberation} at the end of the war."],
    "ww2-718": ["Underground groups organised [Jewish resistance] in the ghettos {from:Undergrounds} before the Warsaw Ghetto Uprising began {on:Warsaw rising} and prisoners revolted at Auschwitz-Birkenau {in:Birkenau revolt} against the SS."],
    "ww2-719": ["The @ began {on:Start} when Jewish fighters resisted the final deportation, and German authorities declared it over {on:End} after destroying the Great Synagogue."],
    "ww2-720": ["The Bielski group of @ operated {from:Bielski group} in the forests of western Belarus, sheltering Jewish families and fighting against the German occupation."],
    "ww2-721": ["Prisoners formed the @ {in:Formed} and established a military council {in:Military Council} before members of the Sonderkommando launched their own revolt {on:Sonderkommando revolt} at Birkenau."],
    "ww2-722": ["Jewish prisoners launched the @ {on:Start}, killing several SS personnel and breaking through the perimeter of the German extermination camp in occupied Poland."],
    "ww2-723": ["Opposition to Hitler known as the [German resistance to Nazism] took many forms {from:Active} under the dictatorship, from individual protest to organised attempts to overthrow the regime.", "The [German resistance to Nazism] included Georg Elser’s attempt {on:Elser's bomb} to kill Hitler in Munich and the later military coup attempt {on:Coup attempt} in Berlin."],
    "ww2-724": ["The @ distributed leaflets {from:Leaflets} opposing Nazi rule, and the authorities arrested Hans and Sophie Scholl {on:Arrested} and executed them {on:Executed} after a trial in Munich."],
    "ww2-725": ["A provisional committee began work {on:Committee} before Polish activists established the council known as @ {on:Council founded} to help Jews in occupied Poland until {Active until} as German rule collapsed."],
    "ww2-726": ["A warning {on:Warning} about the planned arrests helped organise the @ before German forces began their roundup {from:Roundup} and thousands escaped {in:Flight} across the water to Sweden."],
    "ww2-727": ["Israel established Yad Vashem by law {in:Yad Vashem Law} and opened the Avenue of the @ {in:Avenue opened} to honour non-Jews who risked their lives to rescue Jews during the Holocaust.", "By {Awarded by 2024}, Yad Vashem had recognised 28,707 people as @ for risking their lives to protect Jews from Nazi persecution during the Holocaust."],
    "ww2-728": ["Abba Kovner called for resistance {on:Kovner's call} in Vilna, and Emanuel Ringelblum recorded the work of the @ {on:In Ringelblum} as Jewish women carried messages between isolated ghettos."],
    "ww2-729": ["Hitler issued the @ decree {on:Decree} and Keitel explained it {on:Keitel's letter} in a letter before the German authorities extended the measures {on:Extended} against suspected resistance members."],
    "ww2-730": ["The French historian Henry Rousso coined the term @ {in:Term coined} to describe a postwar interpretation of France that emphasised national resistance to the German occupation.", "Jean Desgranges published his book {in:Desgranges' book} before the Gaullist interpretation of wartime France reached its height {from:Gaullist high point}, a period later studied under the term @."],
    "ww2-731": ["The Nazi persecution of Jews that culminated in the @ extended across the years {Persecution} from Hitler’s accession to power to Germany’s surrender.", "The systematic mass murder of European Jews during the @ occurred mainly {from:Mass murder} as Nazi Germany and its collaborators extended the killings across occupied Europe.", "The Allied governments issued a joint declaration {on:Allied statement} publicly condemning the mass murder of European Jews during the @ and promising punishment for those responsible."],
    "ww2-732": ["The underground Oyneg Shabes archive collected testimony {from:Oyneg Shabes} in the Warsaw Ghetto, preserving evidence that became central to the development of @ after the war.", "A Jewish historical commission began documenting Nazi crimes in Poland {in:Commission} and the Jewish Historical Institute emerged {in:Institute} as a permanent centre for @ in Warsaw."],
    "ww2-734": ["The Nazi regime introduced [anti-Jewish legislation] through the civil service law {on:Civil Service}, announced the Nuremberg Laws {on:Nuremberg Laws} and imposed further economic restrictions {on:Pogrom decrees} after the November pogrom."],
    "ww2-735": ["The population of @ numbered about 9.5 million {in:In 1933} when the Nazi Party came to power in Germany and began to exclude Jews from public life."],
    "ww2-736": ["Germany and the Soviet Union divided Poland {in:Partition}, and German authorities ordered [Polish Jews] in the General Government to wear identifying armbands {on:Armband decree} before mass expulsions {from:Expulsions} in annexed territory."],
    "ww2-737": ["German authorities established the first of the [Nazi ghettos] in occupied Poland {in:First ghetto} and destroyed most of them {from:Liquidations} as they deported Jewish residents to killing centres."],
    "ww2-738": ["German authorities sealed the @ {on:Sealed}, deported hundreds of thousands of residents to Treblinka {from:Deportations} and destroyed the ghetto {from:Destroyed} after armed resistance to the final deportation."],
    "ww2-739": ["German authorities sealed the @ {on:Sealed}, sent residents to the Chełmno killing centre {from:To Chełmno} and liquidated the ghetto {in:Liquidated} by deporting most remaining prisoners to Auschwitz."],
    "ww2-740": ["The epidemic of @ in the Warsaw Ghetto lasted through the years {Warsaw epidemic} and spread rapidly under conditions of extreme overcrowding and deprivation.", "The epidemic of @ in the Warsaw Ghetto reached its peak {in:Peak} before declining despite the overcrowding and severe food shortages imposed by German authorities."],
    "ww2-741": ["Reinhard Heydrich ordered the formation of a @ in each Jewish community {on:Ordered}, and the head of the Warsaw council died by suicide {on:Czerniaków died} during mass deportations."],
    "ww2-742": ["Heydrich wrote about a territorial solution {on:Heydrich letter} before the Reich Security Main Office drafted the @ {in:RSHA plan} and work on the proposal stopped {in:Work stopped} as Britain continued fighting."],
    "ww2-743": ["German @ operated in Poland {in:In Poland} and followed the invading armies into the Soviet Union {on:In the USSR}, carrying out mass shootings of Jews and other civilians."],
    "ww2-744": ["German forces and their auxiliaries carried out the @ {from:Massacre}, murdering local Jews and thousands of Jews deported from territory under Hungarian control."],
    "ww2-745": ["German forces and their auxiliaries murdered more than 33,000 Jews at @ {from:Massacre} before the Red Army recaptured Kyiv {on:Kyiv retaken} from German occupation."],
    "ww2-746": ["German officers met at the @ {from:Held} to discuss operations against supposed partisans, and German troops murdered Jewish civilians {on:Krucha killings} at Krucha shortly afterwards."],
    "ww2-747": ["Local Polish perpetrators murdered Jewish neighbours in the @ {on:Pogrom} under German occupation, and a Polish court tried defendants {from:Łomża trial} in the town of Łomża after the war."],
    "ww2-748": ["The mass shootings known as the @ took place mainly {from:Shootings} as German units and their auxiliaries murdered Jews across occupied eastern Europe."],
    "ww2-749": ["Göring instructed Heydrich {on:Göring order} to prepare plans for the so-called @, and senior officials discussed coordination of the murder of European Jews {on:Wannsee} at Wannsee.", "Himmler ordered a halt to mass gassings at Auschwitz {in:Killing stopped} during the final phase of the @, although the murder of Jews continued elsewhere."],
    "ww2-751": ["Göring gave Heydrich a mandate {on:Göring’s mandate} to coordinate Nazi policy towards European Jews before Heydrich convened the @ {on:Held} to discuss implementation of their systematic murder."],
    "ww2-752": ["The deportations that began @ started {on:Began}, the operation acquired its name {in:Named} and the mass shootings of Operation Harvest Festival {from:Ended} marked its final phase."],
    "ww2-753": ["The Nazis operated the [extermination camp] at Bełżec {from:Bełżec}, the one at Sobibór {from:Sobibór} and the one at Treblinka II {from:Treblinka II} as part of Operation Reinhard in occupied Poland."],
    "ww2-754": ["German authorities operated the @ {from:First period} in its first phase and resumed killing there {from:Second period} when they renewed deportations from the Łódź Ghetto."],
    "ww2-755": ["The first transport of Polish political prisoners reached the @ {on:First transport}, the prisoner population peaked {in:Peak population} and Soviet troops liberated the camp {on:Liberated} as they advanced through Poland."],
    "ww2-756": ["Construction of @ began {in:Begun}, the first prisoners arrived {in:Opened} and Soviet troops liberated the camp {on:Liberated} after the SS forced most surviving prisoners to march west."],
    "ww2-757": ["The SS began regular selections of Jewish deportees arriving at Auschwitz {on:Regular from} and ended this practice {in:Ended}, known in German as @, near the end of mass gassings."],
    "ww2-758": ["German personnel tested a [gas chamber] on disabled patients in occupied Poland {in:First test} before the wider use of poison gas to murder prisoners.", "The last mass killings by poison gas took place {in:Last gassings} as Allied forces advanced into Germany and the Nazis dismantled their [gas chamber] facilities."],
    "ww2-759": ["SS personnel first used @ to murder prisoners at Auschwitz {on:First used on people} and British authorities tried officials of the firm that supplied it {from:Tesch trial} at Hamburg after the war."],
    "ww2-760": ["Members of the @ revolted at Auschwitz-Birkenau {on:Birkenau revolt}, attacking SS guards and destroying a crematorium with explosives smuggled to them by other prisoners."],
    "ww2-761": ["The systematic deportation of Jews from the German Reich on [Holocaust trains] began {in:From the Reich}, followed by transports to the Operation Reinhard camps {from:Reinhard camps} and mass deportations from Hungary {from:From Hungary} to Auschwitz."],
    "ww2-762": ["The @ transported Jews to killing centres {from:Deportations} and a railway official wrote {on:Treblinka report} about the trains carrying deportees from Warsaw to Treblinka.", "Berlin opened a memorial at Grunewald station {on:Memorial opened} to commemorate the people deported by the @ from the German capital during the Holocaust."],
    "ww2-763": ["The SS operated @ {from:In operation} near Lublin, murdered thousands of Jewish prisoners there {on:Erntefest} during Operation Harvest Festival and abandoned the camp as Soviet troops arrived {from:Liberated} in eastern Poland."],
    "ww2-764": ["The SS created the @ {in:Created} and placed it under the direction of Richard Glücks {from:Glücks in charge} as the camp system expanded across occupied Europe.", "The SS incorporated the @ {in:Under the WVHA} into its Economic and Administrative Main Office as the regime increasingly exploited prisoners for forced labour."],
    "ww2-765": ["Oswald Pohl ordered fuller exploitation of prisoner labour {on:Pohl's order} before SS and justice officials agreed {on:SS–justice deal} to transfer prisoners for what they called “@”."],
    "ww2-766": ["The German company @ began building its industrial complex at Auschwitz {in:Plant begun} and exploited prisoners held at Monowitz {from:Monowitz camp} before American judges delivered their verdicts {from:Judgment} at Nuremberg."],
    "ww2-767": ["German doctors carried out [Nazi human experimentation] {from:Experiments}, the Doctors’ Trial took place {from:Doctors' Trial} at Nuremberg and the authorities executed seven of those convicted {on:Executions} after the war."],
    "ww2-768": ["The SS Economic and Administrative Main Office issued instructions {on:WVHA order} for distributing property stolen from Jewish victims before Globocnik submitted a report {on:Globocnik report} detailing @ during Operation Reinhard."],
    "ww2-769": ["The first phase of @ took place {from:First phase} as Jewish business owners faced growing pressure to sell, before a decree {on:Forced from} made their exclusion from economic life compulsory."],
    "ww2-770": ["Germany invaded Poland {on:Invasion} before the main killing phase of the @ under Operation Reinhard {from:Main killing} and the liquidation of the Łódź Ghetto {in:Łódź ghetto ends} by German authorities."],
    "ww2-771": ["The German invasion {on:Invasion} began the @, which included the murder of tens of thousands of Jews at Babi Yar {from:Babi Yar} outside Kyiv."],
    "ww2-772": ["German forces occupied Hungary {on:Occupation} before the mass deportations that sent hundreds of thousands of Jews to Auschwitz during the @.", "The main wave of deportations during the @ lasted from {Deportations} as German officials and Hungarian authorities sent hundreds of thousands of Jews to Auschwitz.", "Regent Miklós Horthy ordered a halt to mass deportations {on:Halt ordered} during the @, although trains continued to leave for Auschwitz for another two days."],
    "ww2-773": ["German authorities ordered Jews to register {in:Registration} during the @ and carried out deportations {from:Deportations}, with the last train for Auschwitz leaving Westerbork {on:Last train} from the occupied Netherlands."],
    "ww2-774": ["@ lived in hiding with her family in Amsterdam {from:In hiding} and kept a diary until their arrest by the German security police."],
    "ww2-775": ["Axis forces invaded Greece {in:Axis invasion} before the deportations of Jews from Salonika {from:Salonika deported} and the last major deportations {in:Last deportations} during the @ under German occupation."],
    "ww2-776": ["Italy introduced Fascist racial laws {in:Racial laws} before Germany began its occupation {on:German occupation} and rounded up Jews in Rome {on:Rome round-up} during the @ under Nazi rule."],
    "ww2-777": ["Bulgaria began preparing discriminatory measures against Jews {in:Anti-Jewish laws} before the wartime deportations that formed part of the @ and the territories it occupied.", "Bulgarian authorities deported Jews from occupied territories {in:Deportations} during the @ but abandoned plans {in:Cancelled} to deport Jews from the country’s prewar territory."],
    "ww2-778": ["Himmler founded the @ {on:Founded} under Reinhard Heydrich, who led it {from:Heydrich} before Ernst Kaltenbrunner took over {from:Kaltenbrunner} as the organisation’s next permanent chief."],
    "ww2-779": ["@ led the SS {from:Reich Leader SS} and delivered a speech {on:Posen speech} at Posen in which he spoke openly to senior SS officers about the murder of European Jews."],
    "ww2-780": ["@ headed the office responsible for Jewish affairs and deportations {from:Head of IV B4} before Israeli agents captured him in Argentina {in:Seized} and brought him to Jerusalem for trial."],
    "ww2-781": ["Members of @ murdered Jewish civilians at Józefów {on:Józefów} and historians debated the perpetrators’ motives {on:Debated} at the United States Holocaust Memorial Museum in Washington."],
    "ww2-782": ["Gerhart Riegner dictated the warning known as the @ {on:Dictated}, Rabbi Stephen Wise received it {on:Reached Wise} and made its contents public {on:Confirmed} after confirmation from American officials."],
    "ww2-783": ["The Bermuda conference on refugees took place {from:Bermuda} before Roosevelt established the @ {on:Created} to rescue victims of Nazi persecution, and the agency closed {on:Closed} after the war."],
    "ww2-784": ["Two prisoners escaped from the camp {in:Escape} and supplied evidence that informed the @ before the US War Department rejected a bombing request {on:Refused} citing military priorities."],
    "ww2-785": ["The SS forced prisoners on [death marches] {from:Period} as Allied armies approached, evacuating Auschwitz {from:From Auschwitz} and murdering prisoners at Gardelegen {on:Gardelegen} near the end of the war."],
    "ww2-786": ["During the [liberation of Nazi concentration camps], Soviet forces reached Majdanek {from:Majdanek} and Auschwitz {on:Auschwitz} before British troops entered Bergen-Belsen {on:Bergen-Belsen} in northern Germany."],
    "ww2-787": ["The Harrison report described conditions facing @ {in:Harrison report} and the Kielce pogrom {on:Kielce pogrom} showed the dangers confronting Jews who returned to Poland after the war."],
    "ww2-788": ["Prosecutors presented [evidence and documentation for the Holocaust] at the Nuremberg trial {from:Nuremberg trial}, where former Auschwitz commandant Rudolf Höss testified {on:Höss testifies} about the killing process.", "The British court ruling against David Irving {in:Irving ruling} examined extensive [evidence and documentation for the Holocaust] in deciding the libel case he brought against Deborah Lipstadt."],
    "ww2-789": ["The Institute for Historical Review was founded {in:IHR founded} and the discredited Leuchter Report appeared {in:Leuchter Report} as part of organised efforts to promote @ in public debate.", "A British judge ruled against David Irving {in:Irving judgment} and the United Nations General Assembly adopted a resolution {on:UN resolution} rejecting @ and establishing an annual day of remembrance."],
    "ww2-790": ["Soviet troops liberated Auschwitz {on:Auschwitz freed}, an event that the United Nations later chose to commemorate each year on @ in memory of the victims.", "The United Nations General Assembly established @ {on:Designated} and the first observance {on:First held} marked the anniversary of the liberation of Auschwitz."],
    "ww2-792": ["After German authorities began establishing camps called [Zigeunerlager] {from:Set up}, they confined Roma and Sinti at Marzahn {in:Marzahn} and opened another camp at Lackenbach {in:Lackenbach} for Roma in annexed Austria."],
    "ww2-793": ["Himmler ordered the deportation of Roma to Auschwitz {on:Auschwitz order} and the SS destroyed the Roma family camp {from:Camp destroyed} during the genocide known as the @.", "The West German government formally recognised the racial persecution and genocide of the Roma and Sinti {in:Bonn recognised}, decades after the @ under Nazi rule."],
    "ww2-794": ["Staff at the @ murdered disabled patients with gas {from:Gassings} and resumed killing by other means {from:Second phase} before an American military tribunal tried members of the staff {from:Trial} after the war."],
    "ww2-795": ["Concentration camp authorities introduced the @ {from:Introduced} to identify men classified as homosexual, and prisoners wore the badge until {Worn until} under Nazi rule.", "Germany overturned Nazi-era convictions for consensual homosexual acts {in:Verdicts quashed} long after the liberation of prisoners forced to wear the @ in concentration camps."],
    "ww2-797": ["The Soviet high command issued [Order Number 270] {on:Issued} to punish surrender, and its text first appeared in the Soviet press {in:First published} during the period of glasnost."],
    "ww2-798": ["Allied courts investigated [Japanese war crimes] committed {from:Committed}, British authorities held trials {from:British trials} and the Tokyo tribunal delivered its judgments {in:Tokyo verdicts} against senior Japanese leaders."],
    "ww2-799": ["Japanese transports known as [hell ships] carried prisoners of war {from:In use} and included the Montevideo Maru, sunk {on:Montevideo Maru}, and the Arisan Maru, sunk {on:Arisan Maru} by American submarines."],
    "ww2-800": ["The statutes governing the Japanese @ were issued {in:Statutes}, giving the military police powers that extended beyond the discipline of soldiers to surveillance of civilians.", "The @ sent prisoners to Japanese research units as special consignments {from:Special consignments} and participated in the screening of Chinese civilians {from:Sook Ching} during Sook Ching in Singapore."],
    "ww2-801": ["Japanese forces murdered civilians during the @ {in:Massacre} as American and Filipino troops fought to recapture the Philippine capital from Japan.", "The battle for the Philippine capital took place {from:Battle fought} and American authorities later executed General Yamashita {on:Yamashita hanged} after a trial that included evidence of the @."],
    "ww2-802": ["Japanese guards forced prisoners across Borneo during the @ {from:Marches}, and the last prisoners remaining at the camps died {in:Last prisoners die} near the end of the Pacific War."],
    "ww2-803": ["Prosecutors indicted German commanders {on:Indicted} in the @ and the American tribunal ruled {on:Judgment} that commanders bore responsibility for unlawful reprisals against civilians in south-eastern Europe."],
    "ww2-804": ["Lord Cherwell presented his memorandum on @ {on:Cherwell minute} before the Hamburg firestorm {from:Hamburg firestorm} demonstrated the destructive impact of concentrated incendiary bombing on urban housing."],
    "ww2-805": ["The first set of @ was signed {on:Signed} and a second conference adopted revised rules {on:Revised} governing the conduct of hostilities and military occupation."],
    "ww2-806": ["States signed the @ {on:Signed} to regulate the treatment of captured soldiers and adopted a replacement {on:Replaced} following the experience of the Second World War."],
    "ww2-807": ["Soviet authorities carried out the [deportation of the Crimean Tatars] {from:Deported}, withdrew the collective accusation of treason {on:Charge lifted} and recognised the right of return {in:Return allowed} decades after the war."],
    "ww2-808": ["Soviet security forces carried out the @ {from:Killings} as German troops advanced, and the discovery of bodies fuelled a pogrom {on:Lwów pogrom} against Jews in Lwów."],
    "ww2-810": ["The [massacres of Poles in Volhynia and Eastern Galicia] {from:Massacres} included coordinated attacks on Polish villages {on:Bloody Sunday} remembered by survivors as Bloody Sunday."],
    "ww2-811": ["Germany and the Soviet Union agreed on [population transfer] {on:German–Soviet} before Stalin deported the Chechens {on:Chechens deported} and the Allies discussed the removal of Germans {from:Potsdam} at Potsdam."],
    "ww2-812": ["The siege of Leningrad {from:Leningrad siege} raised the issue of [starvation of civilians] in the postwar trial of Field Marshal von Leeb, who was acquitted {in:Leeb acquitted} on that charge.", "States adopted the first Additional Protocol to the Geneva Conventions {on:Prohibited}, explicitly prohibiting the @ as a method of warfare in international armed conflicts."],
    "ww2-813": ["Allied Control Council Law Number 10 recognised rape as a crime against humanity {on:Control Council} and the Tokyo tribunal delivered judgments {in:Tokyo judgment} that addressed [wartime sexual violence].", "Japan issued the Kono statement {on:Kono statement} acknowledging the role of the military in a system of [wartime sexual violence] against women in occupied territories."],
    "ww2-814": ["Hitler issued a decree {on:Hitler's decree} that laid the groundwork for the @, which shipped looted art to Germany {from:Art shipments} before the execution of Alfred Rosenberg {on:Rosenberg hanged} after Nuremberg."],
    "ww2-815": ["The British raid on Lübeck began {on:Lübeck raid} and the Luftwaffe carried out the @ {from:Raids} against historic British cities, devastating central Exeter {on:Exeter gutted} in one of the attacks."],
    "ww2-816": ["The Allies established the @ {on:Founded} and it managed displaced persons camps {from:Camps run} before other international bodies took over its responsibilities {in:Replaced} after the war."],
    "ww2-817": ["Estimates of [civilian casualties] in the Second World War that include the fighting in China cover the period {War} across both Asia and Europe.", "The first Additional Protocol to the Geneva Conventions was adopted {on:Geneva protocol} to strengthen protections for non-combatants and reduce [civilian casualties] in armed conflicts."],
    "ww2-818": ["After Stalin announced an estimate of Soviet war losses {in:Stalin's figure}, a demographic review {in:Soviet audit} and a disputed claim of 42 million deaths {in:42 million claim} fuelled debate about @."],
    "ww2-819": ["The Nuremberg Charter defined @ {on:Charter signed} and Allied Control Council Law Number 10 followed {on:Control Council} before the Rome Statute codified the offence {in:Rome Statute} for the International Criminal Court."],
    "ww2-820": ["Raphael Lemkin coined the term @ {in:Word coined}, the Nuremberg indictment used it {in:Indictment} and the United Nations adopted a convention {on:UN convention} making it an international crime."],
    "ww2-821": ["The mobilisation of the [war economy] in the major European belligerents extended across the years {Mobilised} as governments redirected labour and production towards military needs.", "American military production reached its peak {in:US output peak} after factories across the United States had converted to the needs of the [war economy] during the conflict."],
    "ww2-822": ["Britain extended national service to women {on:UK service law} and Joseph Goebbels called for @ {on:Goebbels speech} in his speech at the Sportpalast in Berlin."],
    "ww2-823": ["Britain raised the force later called the @ {on:Raised}, stood it down {on:Stood down} as the threat of invasion receded and formally disbanded it {on:Disbanded} after the war."],
    "ww2-824": ["Wartime food @ began {on:Began}, the government introduced a points scheme {on:Points scheme} and the last controls on meat were lifted {on:Ended} after years of postwar shortages."],
    "ww2-825": ["Britain authorised the revival of the @ {in:Sanctioned}, membership reached 52,000 {in:52,000 members} and Lady Denman resigned {in:Denman resigns} as director of the organisation before the end of the war."],
    "ww2-826": ["Roosevelt established the @ {on:Established}, Congress strengthened price controls {on:Price law} and the government abolished the agency {on:Abolished} as wartime restrictions were lifted in the United States."],
    "ww2-827": ["President Roosevelt established the @ {on:Established} to coordinate American industrial mobilisation, and the government abolished the agency {on:Abolished} following the surrender of Japan."],
    "ww2-828": ["The song about @ appeared {in:Song} and Norman Rockwell depicted the character {in:Rockwell cover} on the cover of the Saturday Evening Post to celebrate women in American industry."],
    "ww2-829": ["Roosevelt signed @ {on:Signed} banning discrimination in defence employment, reorganised the committee responsible for enforcement {on:New committee} and the committee ceased operating {on:Committee ends} after the war."],
    "ww2-830": ["The Pittsburgh Courier published a reader’s letter {on:Letter printed} that inspired the @, launched {on:Launched} to oppose racism at home and fascism abroad before the newspaper dropped its emblem {in:Insignia dropped} after victory."],
    "ww2-831": ["Hitler appointed Fritz Sauckel {on:Sauckel named} to organise the recruitment and deportation of labourers known as @, whose numbers exceeded 7.5 million by the end of {Over 7.5 million} in Germany."],
    "ww2-832": ["The Nazi regime introduced the @ {in:Instituted} and began awarding the decoration {in:Mother's Day} at official Mother’s Day ceremonies to promote large families."],
    "ww2-833": ["Germany introduced a wartime [ration card] system for food {in:Introduced} and issued separate cards for clothing {in:Clothing cards} to regulate civilian consumption as the war began."],
    "ww2-834": ["German schoolboys served as @ {from:In service} to help operate anti-aircraft defences while increasing numbers of adult men were sent to the front."],
    "ww2-835": ["The Soviet Union established the title @ {on:Instituted} and amended its award regulations {on:Amended} as part of wartime measures encouraging mothers to raise large families."],
    "ww2-836": ["Japan formed the @ {in:Founded} to mobilise political support for the war, and the organisation lost its influence {in:Faded away} as Japan approached defeat."],
    "ww2-837": ["Britain established the @ {in:Founded} to direct wartime publicity and dissolved it {in:Wound up} after responsibility for government information passed to new peacetime bodies."],
    "ww2-838": ["The United States established the @ {on:Established}, stopped censoring wartime communications {on:Censoring ended} and formally abolished the agency {on:Abolished} after the surrender of Japan."],
    "ww2-839": ["Germany introduced the inexpensive @ radio receiver {in:Introduced} to widen the audience for Nazi propaganda and banned listening to foreign broadcasts {in:Listening ban} when war began."],
    "ww2-840": ["The US Army commissioned the @ series {in:Commissioned} and released the films {from:Released} to explain the reasons for American participation in the war to military personnel."],
    "ww2-841": ["Britain established the @ {in:Set up} to commission works documenting wartime life, dissolved it {in:Wound up} and distributed its collection {in:Collection split} among museums and other public institutions."],
    "ww2-842": ["The Geneva Convention signed {on:Geneva rules} provided protections for an accredited [war correspondent], years before Ernie Pyle was killed {on:Pyle killed} while covering the Pacific War."],
    "ww2-843": ["Roosevelt signed the [Selective Training and Service Act] {on:Signed} and the first registration followed {on:Registration} before Congress extended the period of service {in:Extended} for American conscripts."],
    "ww2-844": ["Roosevelt authorised @ {on:Authorised} as an alternative for conscientious objectors, the first camp opened {on:First camp} and the programme ended {in:Work ended} after the return to peace."],
    "ww2-845": ["Hitler ordered the expansion of @ {in:Ordered} and the programme operated {from:In operation} to move children from German cities threatened by bombing into camps and private homes."],
    "ww2-846": ["The British [Education Act] received its second reading as a bill {on:Second reading} and royal assent {on:Royal Assent} before coming into force {on:In force} to reorganise schooling in England and Wales."],
    "ww2-847": ["Britain set a target for hospital beds {in:Beds target} before activating the @ {in:In operation} and issued a policy statement {on:Policy statement} about the wartime provision of medical care."],
    "ww2-848": ["The British parliament debated temporary housing legislation {on:Bill debated} and heard estimates {on:Cost reported} of the cost of each [prefab] intended to relieve the postwar housing shortage."],
    "ww2-849": ["Fighting broke out on Belle Isle {on:Began} at the start of the [Detroit race riot], and federal troops were sent {on:Troops sent} to restore order in the city."],
    "ww2-850": ["@ served as bishop of Münster {from:Bishop} and delivered a sermon {on:Sermon} denouncing the Nazi killing of people with disabilities in German institutions."],
    "ww2-851": ["Women who married Canadian servicemen moved to Canada {from:Canadian moves} under arrangements for [war brides], while the United States passed its own legislation {on:US act} and amended it {on:Amended} to widen eligibility."],
    "ww2-852": ["Britain held tribunals {from:Tribunals} to review each [enemy alien] classification before the Arandora Star sank {on:Arandora Star} and the Dunera sailed {on:Dunera sailed} carrying internees to Australia."],
    "ww2-853": ["After Britain proposed the talks {on:Proposed} that became the @, British and American delegates met {from:Held} to discuss refugees and their governments issued a statement {on:Statement} about the outcome."],
    "ww2-854": ["Britain announced the rescue scheme known as the @ {on:Announced}, the first group arrived {on:First arrival} and the last transport from Germany reached Britain {on:Last arrival} as the war began."],
    "ww2-855": ["The British government commissioned a survey of social insurance {on:Survey ordered} and published the @ {in:Published} before the House of Commons debated its proposals {in:Commons debate} for postwar reform."],
    "ww2-856": ["Britain established its ministry for [economic warfare] {on:Ministry founded} and made shipping certificates compulsory {in:Navicerts} before the Allies attacked German oil production {from:Oil offensive} to undermine the enemy economy."],
    "ww2-857": ["Britain began its [shadow factory] scheme {in:Scheme begun} to expand aircraft production and publicly identified participating firms {on:Firms named} as the government accelerated rearmament."],
    "ww2-858": ["Roosevelt requested the @ {on:Requested}, American military planners submitted their estimates {in:Submitted} and a newspaper published details {on:Leaked} shortly before Japan attacked Pearl Harbor."],
    "ww2-859": ["Ford began building the @ bomber plant {in:Built}, held its dedication {on:Dedicated} and delivered B-24 bombers {from:B-24 deliveries} to support the American war effort."],
    "ww2-860": ["Roosevelt outlined his vision of America as the [Arsenal of Democracy] {on:Broadcast} in a radio broadcast before Congress passed the Lend-Lease Act {in:Lend-Lease Act} to supply the Allies."],
    "ww2-861": ["Hitler appointed Albert Speer armaments minister {on:Speer appointed} and subsequently renamed his department the @ {on:Renamed} as it assumed wider responsibility for German industry."],
    "ww2-862": ["Joseph Goebbels delivered his @ {on:Delivered} calling for total war before Hitler issued a decree {on:Total war decree} granting him broader authority over the German war effort."],
    "ww2-863": ["The Soviet economist @ led Gosplan {from:Led Gosplan} and helped organise the country’s wartime production as German forces occupied major industrial regions in the west."],
    "ww2-864": ["Stalin addressed the Soviet people by radio {on:Stalin broadcast} as the main wave of the @ {from:Main wave} moved factories eastward beyond the reach of advancing German troops."],
    "ww2-865": ["Britain announced plans for a @ {on:Announced} and formally created the department {on:Created} to coordinate military procurement as the risk of war in Europe increased."],
    "ww2-866": ["Japan passed the @ {in:Passed} and issued ordinances {on:Funds ordinances} governing the use of funds before establishing the Ministry of Munitions {in:Munitions Ministry} to strengthen wartime economic controls."],
    "ww2-867": ["Britain and France agreed {in:Anglo-French deal} to share the costs of @, and Portugal later banned tungsten exports {on:Portuguese ban} after Allied efforts to deny Germany access to the metal."],
    "ww2-868": ["The United States approved construction of the @ pipeline {on:Approved} and completed it {on:Completed} to carry crude oil to the east coast beyond the reach of German submarines."],
    "ww2-869": ["American bombers attacked the Romanian oil refineries at Ploiești {on:Raid} in @ before the Allies returned {from:Raids resumed} for a sustained campaign against the same targets."],
    "ww2-870": ["Friedrich Bergius applied for his first patent {in:First patent} and shared the Nobel Prize in Chemistry {in:Nobel Prize} before Allied bombers attacked the Leuna plant {on:Leuna bombed} that used the @ to produce synthetic fuel."],
    "ww2-871": ["Germany introduced wartime [rationing] cards {on:German cards}, Japan began distributing rice under controls {in:Japanese rations} and Roosevelt called on Americans {on:US appeal} to accept restrictions on civilian consumption."],
    "ww2-872": ["Washington announced its first Liberty Loan campaign {on:US Liberty Loan} and introduced the Series E [war bond] {on:Series E launch} during preparations for American entry into the Second World War.", "The United States marketed Series E savings bonds under the name [war bond] {from:US war bond name} to encourage the public to help finance the fighting overseas."],
    "ww2-873": ["Britain and the United States announced the @ {on:Announced} and approved its charter {on:Charter} to coordinate the distribution of military equipment between Allied forces."],
    "ww2-874": ["Roosevelt established the @ {on:Established} to control American merchant shipping, and the federal government abolished the agency {on:Abolished} after the war had ended."],
    "ww2-875": ["The United States established the @ {on:Established} to coordinate the allocation of labour and abolished it {on:Abolished} as workers began returning to peacetime employment."],
    "ww2-876": ["Germany founded @ {in:Founded} to carry out major construction projects and placed it under Albert Speer {in:Under Speer} following the death of its founder Fritz Todt."],
    "ww2-877": ["The Nazi government established the @ {in:Founded} to expand German steel production and created an eastern subsidiary {in:Eastern arm} after the invasion of the Soviet Union."],
    "ww2-881": ["Roosevelt created the National Defense Research Committee {on:NDRC founded} before establishing the @ {on:Created} to coordinate wartime research, and the government dissolved the office {on:Abolished} after the war."],
    "ww2-882": ["American operators at Opana detected approaching Japanese aircraft by @ {on:Opana warning} before the attack on Pearl Harbor, and centimetric sets entered wider Allied service {in:10-cm sets} during the Atlantic campaign."],
    "ww2-883": ["British researchers developed the high-power @ {in:Developed} and the Tizard Mission carried it to North America {from:Tizard Mission} to support Allied cooperation in radar development."],
    "ww2-884": ["The British anti-submarine weapon called @ was in production by the end of {In production} and helped the American destroyer escort England sink six Japanese submarines {from:USS England} in the Pacific."],
    "ww2-885": ["The United States ordered the @ {on:Ordered} and received the first deliveries {in:First deliveries} before using the bomber in the Tokyo fire raid {from:Tokyo fire raid} and the atomic attack on Hiroshima {on:Hiroshima} during the Pacific War."],
    "ww2-886": ["The @ first flew with a piston engine {on:First flight}, made its first flight under jet power {on:First jet flight} and entered combat {from:In combat} against Allied aircraft over Europe."],
    "ww2-887": ["The United States produced the @ {from:In production} and British troops first used the tank in combat {in:First battle} at the Second Battle of El Alamein."],
    "ww2-888": ["The US Army standardised the @ rifle {on:Standardised}, began issuing it {in:First issued} and adopted its replacement {in:Replaced} after using the weapon throughout the Second World War and the Korean War."],
    "ww2-889": ["Development of the @ began {in:Work began}, the US Navy first used it in combat {on:First combat} and American ground forces employed it {on:Used on land} during the Battle of the Bulge."],
    "ww2-890": ["@ worked at the German rocket centre at Peenemünde {from:At Peenemünde} and helped develop the V-2 rocket that first struck London {on:V-2 on London} during the war."],
    "ww2-891": ["Germany began work on the rocket centre at @ {in:Site begun}, achieved the first successful A-4 flight {on:First A-4 flight} and suffered a major RAF raid {from:RAF raid} on the research site."],
    "ww2-892": ["The loss of access to quinine after Japanese advances {in:Quinine cut off} and the typhus epidemic in Naples {from:Naples epidemic} posed challenges for Allied [military medicine] during the war."],
    "ww2-893": ["Alexander Fleming published his findings on @ {in:Fleming's paper}, the Oxford team treated its first patient {in:First patient} and American production expanded {from:Under the WPB} under the War Production Board."],
    "ww2-894": ["The Spanish Civil War saw mobile [blood transfusion] services {from:Spanish service} before the American Red Cross organised wartime donations {from:Red Cross donors} and supplies began moving by air {in:US airlift} to Allied forces."],
    "ww2-895": ["Experiments at Biggin Hill {from:Biggin Hill} helped establish @ before RAF specialists formed a section {in:RAF section} and the US Navy set up a research group {on:US Navy group} to study wartime problems."],
    "ww2-896": ["British intelligence adopted the Ultra prefix {in:Ultra prefix} for highly classified reports based on [cryptanalysis] during the Second World War in Europe.", "American naval intelligence used @ to make progress in reading Japanese naval messages {in:JN 25 penetrated}, several months before the Battle of Midway.", "Britain introduced a new convoy code {in:New convoy code} after German @ compromised Allied shipping communications during the Battle of the Atlantic."],
    "ww2-897": ["The German armed services adopted the @ {from:Adopted} and the navy introduced a four-rotor version {in:Fourth wheel} for communications with its Atlantic submarine force."],
    "ww2-898": ["Britain’s wartime intelligence organisation operated at @ {from:Codebreaking}, bringing together mathematicians, linguists and other specialists to study intercepted military communications from the Axis powers."],
    "ww2-899": ["The British mathematician @ worked at Bletchley Park {from:At Bletchley} and made important contributions to the Allied intelligence effort during the Battle of the Atlantic."],
    "ww2-900": ["British intelligence adopted the prefix @ {in:Prefix adopted} and established a link with Cairo {in:Cairo link} to supply selected intelligence to senior commanders in the Middle East."],
    "ww2-901": ["The Polish mathematician @ worked for the Cipher Bureau {from:Cipher Bureau} and achieved his first major success with German Enigma traffic {in:Broke Enigma} before the Second World War."],
    "ww2-902": ["The first @ became operational at Bletchley Park {in:Working} to assist British intelligence officers studying high-level German military communications during the war.", "British intelligence used the @ {from:In use} in the final years of the war, but its existence remained secret until {Declassified} under official restrictions."],
    "ww2-904": ["A demonstration {on:Demonstrated} led the US Marine Corps to recruit the first [Navajo code talkers] {in:First recruits} to transmit messages during the war in the Pacific.", "The United States declassified the work of the @ {in:Declassified} and honoured the original recruits {in:Gold Medals} with Congressional Gold Medals for their wartime service."],
    "ww2-905": ["The United States activated the @ {on:Activated} and deployed the unit {from:In action} to mislead German forces about the location and strength of Allied formations in Europe.", "The American government declassified the wartime work of the @ {in:Declassified} and authorised a Congressional Gold Medal {in:Gold Medal} for its role in military deception."],
    "ww2-906": ["Admiral Wilhelm Canaris led the @ {from:Canaris chief} as Germany’s military intelligence service before Hitler dismissed him from the post during a reorganisation of intelligence.", "Hitler removed Admiral Wilhelm Canaris from command of the @ {in:Canaris removed} and transferred much of German military intelligence to the Reich Security Main Office."],
    "ww2-907": ["British intelligence began operating the @ {in:Began} and brought the agent known as Garbo to Britain {in:Garbo arrives} before using double agents {in:Fortitude} to support Operation Fortitude.", "John Masterman completed a classified report {in:Report} on the wartime operation of the @, which used double agents to supply misleading information to German intelligence."],
    "ww2-908": ["Soviet intelligence recruited members of the @ in the {Recruited} while they were young men associated with Cambridge University in Britain.", "Guy Burgess and Donald Maclean defected to the Soviet Union {on:Defections}, raising suspicion about their fellow members of the @ in Britain.", "Kim Philby admitted spying for the Soviet Union {in:Philby confesses} and Anthony Blunt confessed {in:Blunt confesses} as investigators uncovered the extent of the activities of the @."],
    "ww2-909": ["Albert Einstein signed the @ {on:Signed}, Alexander Sachs delivered it to President Roosevelt {on:Delivered} and Roosevelt sent his reply {on:Reply} promising to investigate the scientific questions it raised."],
    "ww2-910": ["The US Army established the Manhattan Engineer District {on:MED founded} and put Leslie Groves in charge {on:Groves in charge} of the undertaking known as the @.", "Scientists conducted the first nuclear test of the @ {on:Trinity test} in New Mexico before the Army formally dissolved the project’s wartime administrative district {on:Disbanded} after the war."],
    "ww2-911": ["[Robert Oppenheimer] directed the wartime laboratory at Los Alamos {from:Los Alamos} and witnessed the first nuclear explosion {on:Trinity test} at the Trinity test in New Mexico."],
    "ww2-912": ["The United States conducted the @ {on:Exploded} in the New Mexico desert, producing the first nuclear explosion in the history of the world."],
    "ww2-913": ["German scientists organised the first @ {in:Begun} and members of the Allied Alsos mission reached the research site at Haigerloch {on:Alsos at Haigerloch} near the end of the European war.", "British authorities detained German scientists associated with the @ {from:Farm Hall} at Farm Hall in England to assess the state of Germany’s wartime nuclear research."],
    "ww2-914": ["Scientists in Chicago signed the @ {on:Signed} and an advisory panel rejected its proposal {on:Rejected} for a demonstration of the atomic bomb before its use against Japan."],
    "ww2-915": ["Roosevelt requested a report on postwar science policy {on:Requested} and Vannevar Bush presented @ {on:Presented} before Congress created the National Science Foundation {in:NSF founded} to support research."],
    "ww2-916": ["Allied troops suffered losses from [friendly fire] during the airborne operation in Sicily {on:Sicily drop}, the landings on Kiska {from:Kiska} and the bombing before Operation Cobra {on:Cobra bombing} in Normandy."],
    "ww2-918": ["American commanders adopted the term exhaustion {in:'Exhaustion' adopted} for [combat stress reaction] before General Patton struck a hospitalised soldier {on:Patton incident} during the campaign in Sicily."],
    "ww2-919": ["The US Army tried @ by court martial {on:Court-martial} for desertion during the campaign in Europe and sentenced him to death by firing squad."],
    "ww2-920": ["The US Army requested a compact field ration {in:Requested} and standardised the @ {in:Standardised} to supply troops who could not rely on regular meals."],
    "ww2-923": ["The British government established @ {in:Founded} to help Allied service personnel evade capture in enemy territory and escape from prisoner of war camps."],
    "ww2-924": ["Congress established the Women’s Army Auxiliary Corps {on:Auxiliary corps} and created the @ {on:Women's Army Corps} to give its members full military status in the United States Army."],
    "ww2-925": ["The United States created the @ {on:Founded} and authorised temporary commissions for nurses {on:Commissions} before the corps reached its peak wartime strength {in:Peak strength} near the end of the Pacific War."],
    "ww2-926": ["Britain brought the @ under essential work regulations {in:Essential Work} to maintain the supply of civilian seafarers needed to crew ships on wartime convoy routes.", "Members of the British @ could qualify for the Atlantic Star through service during the period from 3 September {Atlantic Star} while transporting supplies across the ocean."],
    "ww2-928": ["Congress established the @ {on:Founded} to commemorate American military service overseas, and the first postwar shipment of American war dead arrived home {on:First dead home} from overseas cemeteries."],
    "ww2-929": ["The United States introduced @ {on:Began} to reduce the weight of letters shipped overseas and ended the service {on:Ended} after Japan’s surrender."],
    "ww2-930": ["The US Army outlined its points system for demobilisation {in:Announced}, calculated the @ as of {Score date} and ended the system {in:Ended} as soldiers returned home."],
    "ww2-931": ["Japanese commanders issued orders for @ {on:Issued} to prepare for an Allied invasion of Japan, and a volunteer service law followed {on:Volunteer law} to mobilise civilians."],
    "ww2-932": ["@ served as Japan’s prime minister {from:Prime minister} and used the word mokusatsu {on:Mokusatsu} when speaking to journalists about the Allied demand for surrender at Potsdam."],
    "ww2-933": ["Japan established the @ {on:Formed} and its members agreed {from:Talks agreed} to approach Moscow before reaching a deadlock {from:Deadlocked} over the terms of surrender."],
    "ww2-934": ["The Japanese diplomat @ served as ambassador to the Soviet Union {from:In Moscow} and tried to persuade Tokyo that Soviet mediation could not bring peace."],
    "ww2-935": ["The Allied leaders met at the @ {from:Held} to discuss postwar Europe, and the declaration demanding Japan’s surrender was issued {on:Declaration} during their meeting."],
    "ww2-936": ["American officials established the @ {in:Formed} to advise the government on the wartime and postwar implications of the atomic bomb.", "The @ held its first meeting {on:First met} and discussed the use of the atomic bomb against Japan {on:Key meeting} at a key session in Washington."],
    "ww2-937": ["The American @ first met {on:First met}, considered a list of Japanese cities {from:Target list} and made recommendations before the military issued its final order {on:Final order} for the atomic attacks."],
    "ww2-938": ["An American B-29 dropped the atomic bomb called @ over Hiroshima {on:Dropped}, marking the first use of a nuclear weapon in war."],
    "ww2-939": ["An American B-29 dropped the atomic bomb called @ over Nagasaki {on:Dropped}, three days after the nuclear attack on Hiroshima."],
    "ww2-940": ["Radioactive fallout known as @ followed the atomic bombings of Hiroshima and Nagasaki {on:Fell}, and Japan abandoned an appeal {in:Appeal dropped} over the recognition of affected survivors."],
    "ww2-941": ["The Japanese term [hibakusha] refers to survivors of the atomic bombings of Hiroshima and Nagasaki {on:Bombings}, many of whom formed a national organisation {in:Hidankyo} to campaign for recognition.", "Japan passed a medical care law for [hibakusha] {in:Medical care law} and the survivors’ organisation Nihon Hidankyo received the Nobel Peace Prize {in:Nobel Prize} for campaigning against nuclear weapons."],
    "ww2-942": ["President Truman issued a directive {on:Directive} that led to the creation of the @, which operated {from:In operation} and opened a laboratory {in:Hijiyama laboratory} at Hijiyama in Hiroshima."],
    "ww2-943": ["Stalin pledged Soviet entry into the war against Japan {on:Yalta pledge} at Yalta, Moscow declared war {on:Declared} and Soviet forces carried out the @ {from:Offensive} in the last days of the conflict."],
    "ww2-944": ["The Yalta agreement {on:Yalta agreement} preceded the @, during which a truce on Shumushu {on:Shumushu truce} was followed by the last August landings {on:Landings end} further south.", "Japan signed the San Francisco peace treaty {on:Peace treaty} and renounced its claims to the Kurils several years after the @ at the end of the Pacific War."],
    "ww2-945": ["Japan and the Soviet Union signed the @ {on:Signed}, Moscow announced its intention to end it {on:Renunciation} and Soviet forces attacked Japanese positions {on:Soviet attack} in Manchuria."],
    "ww2-946": ["Survivors of the atomic bombings filed the lawsuit known as the @ {in:Suit filed} and the Tokyo District Court ruled {on:Judgment} that the attacks violated international law."],
    "ww2-947": ["Emperor Hirohito recorded the @ {on:Recorded} and Japanese radio transmitted it {on:Broadcast} at noon to announce Japan’s acceptance of the Allied terms of surrender."],
    "ww2-948": ["The @ took place on the night of {Night of} when Japanese army officers attempted to prevent the broadcast announcing the emperor’s acceptance of surrender."],
    "ww2-949": ["Allied officials gave Japanese representatives the proposed text of the @ {on:Text handed over} in Manila and delegates signed it {on:Signed} aboard the Missouri in Tokyo Bay."],
    "ww2-950": ["The US Navy launched the battleship @ {on:Launched} and Japanese representatives signed the surrender document {on:Surrender signed} aboard the ship in Tokyo Bay.", "The US Navy decommissioned the @ for the final time {on:Final decommissioning} and the ship opened to visitors {on:Opened to visitors} as a floating museum at Pearl Harbor."],
    "ww2-951": ["President Truman approved [General Order Number 1] {on:Approved} and Allied officials handed it to Japanese representatives {on:Handed over} to specify which commanders would receive the surrender of Japanese forces."],
    "ww2-952": ["Japan signed the surrender document {on:Surrender} at the start of the Allied [occupation of Japan] and its new constitution came into force {in:New constitution} under occupation rule.", "Japan signed the San Francisco peace treaty {on:Peace treaty} and the main Allied [occupation of Japan] ended {on:Treaty in force} when the treaty came into force."],
    "ww2-953": ["President Truman designated Douglas MacArthur as @ {on:Designated} and the occupation authorities established his general headquarters {on:GHQ set up} to direct the administration of defeated Japan."],
    "ww2-954": ["Allied occupation officials issued the Shinto Directive {on:Shinto Directive} before Emperor Hirohito delivered the rescript known as the @ {on:Issued} in his New Year message."],
    "ww2-955": ["Japan’s forces in Singapore surrendered {on:Singapore} and the Allies transported large numbers of [Japanese Surrendered Personnel] home {from:Main lifts} after holding them in Southeast Asia.", "The last groups of [Japanese Surrendered Personnel] retained for labour in Southeast Asia returned home {from:Last labourers} in a series of monthly repatriation voyages."],
    "ww2-956": ["The first ships began the [Japanese repatriation from Huludao] {on:Began}, carrying people who had remained in Manchuria after the defeat of Japan.", "The main phase of @ took place {from:Main phase} and the last groups sailed {in:Last groups} from the Chinese port after the collapse of Japan’s empire."],
    "ww2-957": ["American officials proposed the 38th parallel {in:Line chosen} for the @, Japanese forces surrendered in Seoul {on:Seoul surrender} and two separate Korean states emerged {from:Two states} on the peninsula."],
    "ww2-958": ["Representatives of Japan and 48 other countries signed the @ {on:Signed}, several months before it came into force {on:In force} and ended the Allied occupation of Japan."],
    "ww2-959": ["Japan began sending missions overseas {in:Recovery missions} to recover the remains of its war dead and established @ {in:Established} to receive the unidentified remains."],
    "ww2-960": ["Britain celebrated @ {on:Britain} after the emperor’s broadcast, while the United States officially observed the occasion {on:United States} when Japan signed the surrender document."],
    "ww2-961": ["The tracing bureau that became the @ was established {on:Tracing bureau}, adopted the name International Tracing Service {in:Renamed ITS} and opened its records {in:Opened} to researchers studying Nazi persecution."],
    "ww2-962": ["European estimates of @ generally cover the period {War fought} from Germany’s invasion of Poland to the defeat of the Axis powers.", "Stalin announced an early estimate of Soviet losses {in:Stalin's figure} that later investigations of @ revised sharply upward as additional demographic evidence became available."],
    "ww2-963": ["The women known as @ cleared rubble in German cities {from:Clearing} before Berlin unveiled a memorial to them {in:Berlin memorial} and politicians debated {in:Pension debate} how to recognise their work in pensions."],
    "ww2-964": ["The United Nations established the @ {in:Established}, its preparatory commission began operations {on:Operating} and the organisation formally dissolved {on:Dissolved} after resettling displaced people across the world."],
    "ww2-965": ["Hundreds of thousands fled westward in the {Flight} during the [flight and expulsion of Germans] as Soviet forces advanced towards the eastern borders of Germany.", "The Potsdam Agreement {on:Potsdam} provided for transfers of German populations from Poland, Czechoslovakia and Hungary during the [flight and expulsion of Germans].", "The main postwar expulsions in the [flight and expulsion of Germans] took place {from:Expulsions} as millions of people left central and eastern Europe."],
    "ww2-966": ["President Truman sent Earl Harrison to Europe {in:Mission sent} to investigate conditions in displaced persons camps, received the @ {on:Delivered} and released it to the public {on:Released} after reviewing its findings."],
    "ww2-967": ["The @ met in San Francisco {from:Met}, delegates signed the Charter {on:Charter signed} and the new international organisation came into existence {on:In force} when the Charter took effect."],
    "ww2-968": ["Allied leaders negotiated the @ {from:Conference}, recorded the terms in a protocol {on:Protocol} and received French acceptance with reservations {on:France accedes} after the conference ended."],
    "ww2-969": ["The Allies assumed supreme authority in @ {on:Berlin Declaration} under the Berlin Declaration, the Control Council met {on:Control Council} and the Soviet representative walked out {on:Soviet walkout} amid growing tensions."],
    "ww2-970": ["Allied leaders agreed on [denazification] at Potsdam {in:Potsdam}, the American zone adopted the Liberation Law {on:Liberation Law} and the Control Council issued Directive 38 {in:Directive 38} to coordinate policy."],
    "ww2-971": ["The Moscow Declaration promised punishment for Nazi crimes {in:Moscow Declaration} before the Allies signed the @ {on:Signed} to establish the International Military Tribunal at Nuremberg."],
    "ww2-972": ["States signed the Kellogg–Briand Pact {on:Kellogg–Briand Pact} renouncing war, the London Charter defined @ {on:Charter} and the Nuremberg tribunal sentenced defendants {on:Judgment} for launching aggressive wars."],
    "ww2-973": ["The United Nations General Assembly affirmed the @ {on:Affirmed} and the International Law Commission formulated them {in:Formulated} as a statement of individual responsibility under international law."],
    "ww2-974": ["Allied Control Council Law Number 10 was enacted {on:Law No. 10} and an American ordinance followed {on:Ordinance No. 7} to establish the tribunals that conducted the [subsequent Nuremberg trials] {from:Held} in Germany."],
    "ww2-975": ["Allied authorities established the @ {on:Established}, held the Tokyo trial {from:Trial} and executed seven convicted defendants {on:Executions} after the court delivered its judgments."],
    "ww2-976": ["An American report described escape networks known as [ratlines] {in:La Vista report} before Klaus Barbie fled to South America {in:Barbie leaves} and the Ryan report appeared {in:Ryan report} detailing the American role in his escape."],
    "ww2-977": ["British troops liberated Bergen-Belsen {on:Camp liberated}, a military court conducted the @ {from:Trial} and the authorities executed those condemned to death {on:Executions} after the proceedings."],
    "ww2-978": ["Norway’s government in exile issued a treason decree {on:Treason decree} before Vidkun Quisling received a death sentence {on:Quisling sentenced} during the [legal purge in Norway] after liberation.", "The last prisoners held as a result of the [legal purge in Norway] were released {in:Last released} more than a decade after the defeat of Nazi Germany."],
    "ww2-979": ["France introduced the offence of @ by ordinance {on:Ordinance}, codified its provisions {on:Codified} and later adopted an amnesty law {on:Amnesty} affecting people convicted of wartime collaboration."],
    "ww2-980": ["Konrad Adenauer pledged compensation for Nazi persecution {on:Adenauer's pledge} before West Germany and Israel signed the @ {on:Signed} and the scheduled deliveries ended {in:Payments ended} under its terms."],
    "ww2-981": ["The Frankfurt Auschwitz trial {from:Auschwitz trial}, President Weizsäcker’s speech {on:Bundestag speech} and the opening of Berlin’s Holocaust memorial {on:Memorial opened} marked stages in Germany’s process of @ after the war."],
    "ww2-982": ["Japan’s prime minister issued the @ {on:Issued} to mark the 50th anniversary of the end of the war, expressing remorse for Japanese colonial rule and aggression."],
    "ww2-983": ["The United States created the @ {on:Created} to administer Marshall Plan aid to Europe and abolished it {in:Abolished} as responsibility passed to a new agency."],
    "ww2-984": ["East Germany tightened controls along the @ {on:Sealed} and reopened crossings {on:Opened} in the same announcement that led to the opening of the Berlin Wall."],
    "ww2-985": ["George Kennan sent the Long Telegram {on:Long Telegram} and published his article under the name X {in:X article} before American officials proposed a more militarised policy of @ {on:NSC-68} in NSC-68."],
    "ww2-986": ["The @ began {on:Began} after demonstrations in French Algeria, and settler militias in Guelma continued killing Algerians {in:Ended} as colonial authorities suppressed the unrest."],
    "ww2-987": ["British forces intercepted the @ {on:Intercepted} off the coast of Palestine and forced its Jewish passengers ashore in Germany {in:Forced ashore} after they refused to disembark in France."],
    "ww2-988": ["States adopted the @ {on:Signed} to protect civilians in wartime, and the treaty entered into force {on:In force} after the first governments ratified it."],
    "ww2-989": ["The United Nations General Assembly adopted the @ {on:Adopted} and the treaty came into force {on:In force} after the required number of countries had ratified it."],
    "ww2-990": ["Representatives of 23 countries signed the @ {on:Signed} and the World Trade Organization began work {on:Superseded} under a new framework for international trade."],
    "ww2-991": ["The British government presented the bill that became the @ {on:Bill presented} and brought the new insurance system into operation {in:In force} as part of its postwar welfare reforms."],
    "ww2-992": ["Britain removed the @ for women teachers {in:British teachers} and later abolished it {on:Civil Service} in the home Civil Service, allowing women to keep their posts after marriage."],
    "ww2-993": ["President Roosevelt signed the @ {on:Signed} to provide education and other benefits for returning veterans, and the original education programme ended {on:Original ended} after the war."],
    "ww2-994": ["Congress authorised the @ {on:Authorised} before crews built it on the National Mall in Washington {from:Built} and veterans gathered {on:Dedicated} for its dedication."],
    "ww2-995": ["Tom Brokaw published the book that popularised the name [Greatest Generation] {in:Book published} for Americans who lived through the Depression and the Second World War."],
    "ww2-996": ["British television first broadcast the documentary series The @ {on:First shown}, combining archival footage with interviews with people who experienced the Second World War."],
    "ww2-997": ["France enacted the Gayssot Act {in:Gayssot Act}, the European Union adopted a framework decision {on:EU decision} and Poland passed a controversial [memory law] {in:Polish law} concerning accounts of Nazi crimes."],
    "ww2-998": ["Ernst Nolte’s article in a German newspaper {on:Began} triggered the @, a public debate in West Germany that unfolded mainly {from:Main phase} over interpretations of the Nazi past."],
    "ww2-999": ["Emanuel Ringelblum began a chronicle {in:Begun} that became the @, whose documents were buried {from:Buried} in the Warsaw Ghetto and recovered {in:Recovered} after the war."],
    "me-101": ["The @ of southern Mesopotamia was at its most urban in {Urban peak}, when large walled cities held over three quarters of the occupied land and few people remained in villages.","The changing @ of the southern plain was mapped during {Main surveys}, when teams crossed the desert dating pottery on ancient mounds before new farmland spread over the area."],
    "me-102": ["The office that became the @ won control over finds in {State ownership}, when a law made ancient objects national property and ended the generous shares of foreign expeditions."],
    "me-103": ["The United Nations @ were adopted on {Imposed}, days after the invasion of Kuwait, and they soon cut the country’s archaeologists off from foreign colleagues and supplies.","Most of the @ were ended on {Mostly lifted} by a United Nations resolution that still forbade trade in cultural property taken illegally from the country’s museums and sites."],
    "me-104": ["The @ took place during {Looted}, when professional thieves and crowds broke into the national collection in Baghdad as American-led troops were taking control of the city.","After the @, some of the galleries in Baghdad were opened again in {Reopened}, although scholars objected that the city was still too dangerous."],
    "me-105": ["Iraq struck at the @ in {State property} with a law declaring ancient objects found in the country to be national property, so that anything taken without permission counts as stolen.","The UNESCO Convention of {UNESCO treaty} was a response to the growing @, asking its member countries to act against the theft and illegal export of cultural property."],
    "me-106": ["State archaeologists began to fight the @ in {Rescue digs}, when they opened guarded excavations at badly damaged Sumerian sites and hired families who had been living from illegal digging."],
    "me-107": ["The @ was first reported on {Bulldozed}, when the Iraqi government announced that armed men had driven bulldozers into the ruins of the ancient Assyrian capital.","After the @, Iraqi forces recovered the ruined Assyrian capital from the Islamic State in {Site retaken}, and archaeologists could begin to record and clear the rubble."],
    "me-108": ["Iraq called for the @ at the United Nations in {Iraq’s UN list} by circulating a list of famous Mesopotamian works held in Paris, Berlin, London and other foreign cities.","A notable case in the @ came on {Tablet returned}, when American officials handed Iraq a clay tablet describing a dream of Gilgamesh that had been sold with false papers."],
    "me-109": ["An early step in the @ of Nimrud’s sculpture came in {Lions scanned}, when a team worked at night in the British Museum to record two winged lions with a white-light scanner.","A result of @ reached Iraq when full-size copies of two winged lions from Nimrud were presented on {Copies in Mosul} to a university whose city had recently been freed."],
    "me-110": ["Some @ lie beneath modern reservoirs, as became clear in {Kemune dug}, when low water behind the Mosul Dam exposed Kemune and gave archaeologists a brief chance to work there."],
    "me-131": ["In northern Syria the settled patches at Tell Sabi Abyad were still tiny during {Small hamlets}, a warning against picturing the @ as a sudden rush of large villages everywhere."],
    "me-132": ["@, near the city of Larsa, preserves the oldest known farming village of southern Mesopotamia, and its first phase, now called Ubaid 0, began {First phase} on one chronology.","The houses of @ were abandoned during the {Turned workshops}, at the very end of the Ubaid period, and pottery workshops took over the mound beside the plain of Larsa."],
    "me-133": ["Because of @, settlements older than the first known farming villages of southern Mesopotamia, which are dated on one chronology from {Known villages}, may still lie buried deep under river silt."],
    "me-134": ["Painted pottery of the @ style linked the Samarra tradition with the earliest Ubaid wares during {Period}, when Samarra influence reached far beyond central Mesopotamia into the southern plain."],
    "me-135": ["One argument against a single @ is that herding ran ahead of full farming, since sheep and goats became far more common around {Herds multiply} while many people still ate wild plants.","Pots were a late addition to the @ in Upper Mesopotamia, where the first ceramic containers came into use during {Pottery arrives}, long after people had begun to farm and herd."],
    "me-136": ["Farming villages spread over the southern Mesopotamian plain in the @, which lasted during {Period} and gave way to the Uruk period, when the first great cities appeared.","Communities in northern Mesopotamia adopted southern pottery styles rather late, so there the @ is reckoned to start only around {Begins in north}, long after its beginning on the southern plain."],
    "me-137": ["People first settled at @, beside the marshes near Ur, during {First settled}, and the place grew into a sacred town that later generations remembered as the first city in the world.","The houses, cemetery and long series of temples at @, the sacred town of the god Enki, were uncovered from {Main excavation} by Iraqi archaeologists working at the mound of Abu Shahrayn."],
    "me-138": ["A deep trench beneath the ziggurat of the @ at Eridu passed through many building levels, and the oldest belong to the first settlement of the place during {Earliest remains}, before writing.","Long after the Third Dynasty of Ur had raised a ziggurat in the @, a king of Larsa who reigned during {Larsa repairs} claimed that he had restored the holy places of Eridu."],
    "me-139": ["Dark-painted @ was made across Mesopotamia during {Period made}, and it is found from northern Syria to the Gulf coast, where it arrived by boat from the area around Ur and Eridu."],
    "me-140": ["Archaeologists first explored @, a low mound west of Ur, in {First explored}, and the painted pottery they found there later gave a name to an entire prehistoric period of Mesopotamia."],
    "me-111": ["The @ in Upper Mesopotamia covers {Lasted}, from the age of the first great stone buildings to the end of the painted Halaf pottery tradition.","Halfway through the @, the people of Upper Mesopotamia took up pottery around {Pottery adopted}, although at first they made and used only a small number of pots."],
    "me-112": ["In Southwest Asia the @ unfolded during {Lasted}, while villagers at places such as Çayönü slowly moved from wild foods to crops and herds.","As part of the @, communities in the Zagros Mountains were managing and breeding their own goats by about {Goats herded by}, according to bones from the village of Ganj Dareh."],
    "me-113": ["The @ was a slow process, but in the villages of Southwest Asia the evidence for fully domesticated plants begins during {First signs}, as shared storage came to an end."],
    "me-114": ["An early step in the @ came in the Zagros Mountains around {Goats managed}, when the people of Ganj Dareh were managing goats that still looked like wild ones.","The @ was slow for the biggest species, and at Çayönü cattle became permanently smaller than their wild ancestors only around {Smaller cattle}, after centuries of management."],
    "me-115": ["Hunter-gatherers gathered, feasted and built great stone rings at @ during {In use}, in the age before pottery and long before the first towns of Mesopotamia."],
    "me-116": ["At Göbekli Tepe the @ stood in great round buildings during {In use}, when the people of the region still lived by hunting game and gathering wild plants."],
    "me-117": ["The village of @ was lived in during {Lived in}, and its layers follow one community from round huts and wild foods to rectangular houses, crops and herds."],
    "me-118": ["The farming village of @ was certainly established in the Zagros foothills by {Settled by}, when its people still cooked and ate without any pottery vessels.","After many generations of farming, the villagers seem to have left @ around {Abandoned}, by which time handmade pottery had become common in their mud-walled homes."],
    "me-119": ["The @ flourished during {Flourished}, when villagers on the rainy northern plains were growing grain without irrigation and firing red-painted pottery in kilns."],
    "me-120": ["The @ took shape in central Mesopotamia around {Arose}, among farmers who settled in country too dry to rely on rain and learned to water their fields.","Fine painted bowls of the @ were first unearthed in {First found}, when archaeologists were exploring the ruins of a much later city on the Tigris."],
    "me-121": ["Villagers at @ dug channels around {Canals dug} to bring river water down from the foothills, leaving some of the earliest irrigation canals yet identified in Mesopotamia."],
    "me-122": ["The @ flourished during {Dates} among the small farming villages of northern Mesopotamia, whose people lived in round tholoi and shared one remarkable style of painted pottery."],
    "me-123": ["Potters in the villages of northern Mesopotamia began to make @ around {First made}, using a fine clay, better kilns and a lustrous paint to cover bowls with patterns."],
    "me-124": ["@ was a farming village, best known for its Halaf levels, during {Occupied}, when round tholoi and fine painted bowls were made on a low mound close to Nineveh.","The Burnt House at @ was set on fire around {Burnt House} with its painted plates, stamp seals and obsidian necklace inside, in what may have been a deliberate ritual."],
    "me-125": ["During {Obsidian spreads}, @ linking the villages of the Zagros foothills with the volcanoes of eastern Anatolia grew until obsidian reached almost every settlement of the region."],
    "me-126": ["At Shimshara, a village beside a mountain pass in what is now Iraqi Kurdistan, @ was already used for most stone tools around {At Shimshara}, although it had to be brought from Anatolia."],
    "me-127": ["In the Zagros hills east of Mesopotamia, @ spread during {Zagros villages}, when people exchanged seasonal camps for mudbrick villages such as Bestansur that were lived in all year."],
    "me-128": ["At Sabi Abyad in northern Syria a @ might live in a small round house from {Round homes} onwards, while rectangular buildings came to serve mainly as shared stores."],
    "me-129": ["At Bestansur in the foothills of Iraqi Kurdistan, @ during {At Bestansur} placed the remains of dozens of villagers beneath the floors of a single room in one large building."],
    "me-130": ["The @ of Sabi Abyad in northern Syria were shaped from sun-dried clay around {Sabi Abyad set} and lay inside the village’s houses when these burned down in a great fire."],
    "me-151": ["Families at Ur and Eridu placed a few @ in graves during {Buried with dead}, in the last part of the Ubaid period, although older ones had been used only inside the villages."],
    "me-152": ["Tell Brak and other northern towns swelled during the @, which lasted during {Period} and joined the age of Ubaid villages to the age of the first great cities."],
    "me-153": ["The first ages worked out by @ were published in {Published}, and the method has since allowed villages older than any written record to be placed in time."],
    "me-154": ["Farming villages on the southern plain developed skilled crafts, temples and other early signs of @ during {Ubaid period}, before the great cities of the Uruk period arose there."],
    "me-155": ["The mound whose painted pottery gave the Ubaid @ its name was first explored in {Ubaid site dug}, and matching pots were later reported from Turkey to the shores of the Gulf."],
    "me-141": ["Villagers and temple builders in Mesopotamia both relied on the plan of the @ during {Widely used}, before homes laid out around a central courtyard took its place."],
    "me-142": ["Samples taken from a @ near Nippur show that river water was already building up silt there during {Dated at Nippur}, although farmers farther south may have used such banks earlier still."],
    "me-143": ["Evidence for a @ is stronger in south-western Iran, where copper and luxury pottery reveal a prominent elite at Susa {Elites at Susa}, than in the plain graves of southern Mesopotamia."],
    "me-144": ["Graves reveal @ most plainly during {Rich tombs}, when a few adults at Tepe Gawra were buried with gold ornaments, ivory combs and lapis lazuli while other people received far less."],
    "me-145": ["Visitors who came to @ during {Small temple} would have found a small temple with a deep porch at the eastern edge of the settlement, facing out towards the villages around it.","After a brief exploration in the previous century, full excavation of @ began in {First main dig} with an American expedition from Pennsylvania, which returned to the mound for further seasons."],
    "me-146": ["Communities from the Gulf to eastern Turkey were using similar painted pottery when the @ was at its greatest, during {Widest reach}, although each region kept many habits of its own."],
    "me-147": ["Painted pots from southern Mesopotamia travelled along the @ in growing numbers {Trade flourishes}, when villages near Ur and Eridu lay on or close to its shore."],
    "me-148": ["Tar that once sealed a @ was left behind in {Kuwait remains} at a settlement on the coast of Kuwait, where the pieces still show the print of the hull."],
    "me-149": ["Mourners had filled much of the @ {Mostly dug}, laying most of their dead in boxes of mud brick with a few pots at the head or the feet."],
    "me-150": ["Graves from Mesopotamia, Iran and eastern Turkey show that @ was at its most common in the Near East during {Most widespread}, when infants in many communities had their heads bound."],
    "me-156": ["During {Span}, the @ brought the first cities, crude bevelled-rim bowls and the earliest written records to the plains of southern Iraq, where Ubaid villages had stood before."],
    "me-157": ["@ grew during {Grew into a city} from one settlement among many into the largest place on the southern plain, with crowded precincts for the goddess Inanna and the sky god."],
    "me-158": ["During {Uruk's lead}, Uruk counted as a @, because it far outgrew every other settlement on the southern Mesopotamian plain and drew people and power towards itself.","The idea of the @ was put forward in {Term coined} by a geographer who noticed that a country's leading place is often out of all proportion to the rest."],
    "me-159": ["Builders at Uruk filled the @ with enormous halls and courts during {Main early halls}, sweeping away older structures to make room for each new design."],
    "me-160": ["The @ put up at Uruk during {At Uruk} enlarged the plan of an ordinary house into huge mud-brick halls, a task for skilled builders and crowds of labourers."],
    "me-161": ["Around {Used from} Mesopotamian builders began to decorate important walls with the @, whose painted ends formed zigzags, diamonds and stripes like those of woven mats and textiles."],
    "me-162": ["Builders at Uruk raised the @ during {Built} on a tall terrace that earlier generations had already enlarged many times, and then coated the whole building with whitewash."],
    "me-163": ["Specialists in Mesopotamia began to join and smooth coils of clay on the @ around {In Mesopotamia}, many centuries before stone parts of such turning devices are known there."],
    "me-164": ["Workers without special training pressed the @ out of coarse clay in huge numbers during {In use}, and its broken pieces now help archaeologists to recognise settlements of the Uruk period."],
    "me-165": ["Archaeologists working near the Egyptian pyramids found two ancient bakeries in {Giza bakeries found}, where rows of hollows in the floor had held one @ after another while the loaves baked."],
    "me-166": ["Scribes in Mesopotamia wrote the thousands of surviving lists that show the @ at work during {Ration lists}, naming people or their jobs beside a monthly share of grain."],
    "me-167": ["Villagers at Tell Sabi Abyad in northern Syria left hundreds of examples of the @ behind around {Tell Sabi Abyad find}, when fire swept through the storerooms where baskets and jars had been kept."],
    "me-168": ["People in a few early farming villages of the Near East were already shaping @ around {First appear}, thousands of years before anyone sealed such little objects inside hollow balls of clay."],
    "me-169": ["In a book published in {Major study}, Denise Schmandt-Besserat set out the @ at length and argued that small clay counters from ancient villages had gradually turned into the first written signs."],
    "me-170": ["Officials at Uruk began to seal small counting tokens inside the hollow @ around {First made}, at about the same time as numbers were first pressed into flat clay tablets."],
    "me-171": ["Villagers in northern Iraq pressed the first @ into clay during {First known}, and the practice soon spread to their neighbours in Syria, Anatolia and Iran.","The @ had closed jars and doors for many centuries when a new engraved form that could be rolled over clay came into use around {Joined by} in Iran and Mesopotamia."],
    "me-172": ["Officials, merchants and rulers across Mesopotamia and Iran rolled the engraved @ over clay jars, doors and tablets during {In use}, and Assyrian offices late in that span often preferred stamps."],
    "me-173": ["A marble cylinder seal on which the @ feeds plants to animals was carved around {Uruk seal}, close to the time when his image vanished from Mesopotamian art."],
    "me-174": ["The @ appears beside numbers on clay accounts from the city of Uruk that date to around {In accounts by}, among the oldest written records known from Mesopotamia."],
    "me-175": ["The @ from the Eanna precinct, most of them brief accounts of goods and animals, are usually dated to the years {Written}, before the more regular script of the Uruk III group."],
    "me-176": ["The @ accounts, with their large quantities of barley and malt for a brewery at Uruk, were written during {Tablets from}, when the script was still used almost entirely for bookkeeping."],
    "me-177": ["One of the @, the catalogue of titles and professions, was already being copied by scribes in the city of Uruk around {Already at Uruk}, when writing itself was new.","Scribes at Fara were still copying @ from Uruk around {Copied at Fara}, although many of the words and sign forms in them had disappeared from everyday use."],
    "me-178": ["In the course of the @, groups from southern Mesopotamia founded one settlement after another beside the middle Euphrates during {On the Euphrates}, among them Sheikh Hassan and Habuba Kabira."],
    "me-179": ["Before any southern colonists arrived, the people of @ built storerooms and a tall stone enclosure wall during {Local phase}, and they already traded for shells and obsidian.","Potters, seal users and builders with southern Mesopotamian habits lived in one corner of @ during {Uruk contact}, while their Anatolian neighbours kept to their own traditions."],
    "me-180": ["Around {Founded} settlers from southern Mesopotamia chose a thinly peopled stretch of the middle Euphrates for @, a town which they laid out with regular plots and drains.","The walled colony of @ was deserted during {Abandoned}, at about the same time as other southern settlements on the middle Euphrates in Syria."],
    "me-181": ["Modern capitalism was the first subject of @, which Immanuel Wallerstein set out in {Set out in} by dividing the trading world into a core, a periphery and a zone between."],
    "me-182": ["Southern settlements along the Syrian Euphrates emptied and long-distance contacts were cut when the @ came around {Date}, although tablets show that officials in the south kept up their accounts."],
    "me-183": ["Signs for several southern cities were cut on shared seals in the @, which ran during {Period} and led into the age of the Early Dynastic city-states."],
    "me-184": ["Temple stores, sealed goods and thousands of tablets suggest that @ in southern Mesopotamia had produced a working government around {In place by}, most likely with its centre at the city of Uruk."],
    "me-185": ["Monumental buildings, writing and full-time craft workers stand among the features of the @ that V. Gordon Childe set out in {List published} to separate early cities from villages."],
    "me-186": ["The mound and outer town of @ together covered about 130 hectares during {Early peak}, before settlers from southern Mesopotamia arrived and its Eye Temple was rebuilt in their style."],
    "me-187": ["One city dwarfed all its neighbours around {Uruk at 200 ha}, when Uruk filled some 200 hectares and gave southern Mesopotamian @ its first giant, with crowded lanes and great public buildings."],
    "me-188": ["Fees for hiring ships and penalties for careless boatmen appear in rules on @ that belong to the reign of Hammurabi of Babylon, who held power during {Laws on boats} and gathered his laws together."],
    "me-189": ["Scribes in the city-state of Lagash were recording @ by {Early records by}, with special words for the canals and other parts of a network that watered the fields."],
    "me-190": ["Canals and dams became the root of despotic power in the @, which Karl August Wittfogel set out in {Published in} in a book that ranged from Mesopotamia to China."],
    "me-191": ["A sample dated to {Eridu channel} from a channel at Eridu, dug where it left an old course of the Euphrates, shows how early @ may have watered fields in southern Mesopotamia."],
    "me-192": ["Burnt lentils and grain from a storeroom at Gurga Chiya, destroyed by fire around {Gurga Chiya}, show how a village household kept an @ long before the great cities."],
    "me-193": ["During {Brak workshops} the growth of @ at Tell Brak could be seen in one quarter, where light shelters were replaced by a workshop and then a massive industrial building.","By {Weavers at Ur} @ had reached a huge scale in southern Mesopotamia, where thousands of women around Ur worked in a single industry, the weaving of cloth."],
    "me-194": ["At Ur @ followed people into the ground during {Royal graves, Ur}, when a few rulers were buried with sacrificed servants while most of the dead received modest goods.","Under {Ranks in law} written law made @ plain, because the price of an injury depended on whether the victim was a free man, a lesser person or a slave."],
    "me-195": ["Kings of the Third Dynasty of Ur ruled during {Kings on top}, by which time the older of the two @, the temple, had become little more than a branch of royal power.","From {Dues contracted} the @ of Mesopotamia handed much of the gathering of crops to merchants, who paid silver for the right to collect what farmers owed."],
    "me-196": ["Tablets written at Girsu during {Bawa’s estate} describe the fields, staff and rations of the goddess Bawa’s @, one of the best known from any Sumerian city."],
    "me-197": ["Settlers from the south founded Habuba Kabira around {Planned town}, and its regular plots, ranked streets and drains are the earliest full example of @ known from the Mesopotamian world.","A clay tablet of about {Map of Nippur} carries a map of Nippur with its walls, temples and canals, useful evidence for anyone studying @ in ancient Mesopotamia."],
    "me-198": ["Around {Early example} settlers from the south founded Habuba Kabira on the Syrian Euphrates, a town with one of the earliest known examples of @ in Mesopotamia and its neighbours.","During {Wall of Lagash} a ruler named Ur-Nanshe governed Lagash and claimed credit for its new defences, at a time when royal inscriptions named @ among the main works of a king."],
    "me-199": ["Tell Brak may have fed all its people from a @ reaching only about 5 kilometres from the city during {Tell Brak’s need}, before it grew too large for nearby fields.","Crops kept in a large building at Tell Brak around {Local grain} came from the city’s own @, although rainfall there was low and wetter farmland lay farther north."],
    "me-200": ["Tell Brak covered about 130 hectares during {Tell Brak’s peak}, and scholars who assume a @ of 100 to 150 people per hectare reckon that thousands of residents filled it."],
    "me-201": ["Clerks at Umma recorded barley and measuring vessels issued by the director of the @ during {Ur’s records}, when the kings of the Third Dynasty of Ur controlled the southern cities."],
    "me-202": ["King Zimri-Lim of Mari wrote to his queen around {Mari letter} that nobody should share a sick woman’s cup, seat or bed, a famous early order against the spread of @ in a palace."],
    "me-203": ["Walter Christaller’s study of the towns of southern Germany laid out @ in {Published}, and archaeologists later compared its hexagons with the ancient mounds mapped around Uruk."],
    "me-204": ["By {Cities in Syria}, writing and monumental buildings had taken hold in Syria, where powerful families copied the burials of rival courts in a pattern that fits @ rather than rule by one centre."],
    "me-205": ["During {Kingdom of Ur}, the @ of the Third Dynasty of Ur filled its archives with dated receipts and accounts, which survive today in tens of thousands on clay."],
    "me-206": ["A @ is thought to have emerged at the city of Uruk around {Uruk}, in a place of great temples and administrative buildings that had no older government to copy."],
    "me-207": ["During {Early seals}, Egyptians at Abydos took over and altered the Mesopotamian cylinder seal, which gives the history of @ one of its clearest and oldest pieces of evidence.","In the {Amarna letters}, @ were conducted in Akkadian, when the rulers of Babylon and of the Nile exchanged letters about costly presents and the marriage of princesses."],
    "me-208": ["Between {Great cities}, the planned towns of the @ flourished far to the east of Sumer and sent beads and seals by sea towards the cities of southern Mesopotamia."],
    "me-209": ["Mesopotamia has the oldest known script, from {First writing}, but the later signs of China and Mesoamerica are so unlike it that scholars see @ and not borrowing."],
    "me-210": ["A book published in {Stage theory} gave @ its best-known early form, a path from savagery through barbarism to civilisation which every people on earth was supposed to follow in the same order."],
    "me-211": ["Ur, Kish, Lagash and Umma fought over water and farmland while separate dynasties ruled the cities of @ during {City-states}, until the kings of Akkad took control of the whole region.","King Ur-Nammu gathered the old city-states of @ into one state under the Third Dynasty of Ur, which lasted through {Last kingdom} and was the last time the land led Mesopotamian politics."],
    "me-212": ["Houses, tools and pottery changed without any abrupt break in southern villages of {Early villages}, and so studies of @ no longer need to suppose that a great invasion brought a new people."],
    "me-213": ["The royal title King of Sumer and Akkad gave the Sumerians their modern name in {People named}, an early step in the @, although rivals went on denying that their language was real."],
    "me-214": ["In a Babylonian hymn of {Early texts}, the deity Ninshubur calms the hearts of the gods with phrases in @, using the same words that lamentation priests sang in the temples."],
    "me-215": ["Babylonian teachers listed Sumerian verb forms beside Akkadian ones in tables made during {Early grammars}, and so recorded, piece by piece, the @ that made Sumerian so unlike their own language."],
    "me-216": ["At Abu Salabikh around {Early contact} scribes with Semitic names wrote Sumerian literature, and such contact is what may have turned the languages of Mesopotamia into a @ with shared grammar."],
    "me-217": ["Scribes with Semitic names who wrote Sumerian literature at Abu Salabikh around {Early evidence} give some of the earliest clear evidence for @ between the Sumerian and Akkadian languages of Mesopotamia."],
    "me-218": ["Everyday speech in Sumerian seems to have faded during {Sumerian fades}, as people in the south turned to Akkadian, although this ancient case of @ is hard to date exactly."],
    "me-219": ["Pupils at Nippur who spoke Akkadian at home copied Sumerian word lists, proverbs and hymns during {School use}, when their schools treated Sumerian as a @ and not as everyday speech."],
    "me-220": ["King Shulgi of Ur, whose reign is dated to {Shulgi’s reign}, calls himself a son of Sumer in a praise poem, a claim to @ that is known to us from later copies."],
    "me-221": ["Clerks at Shuruppak listed workmen sent from Uruk, Nippur, Umma and other cities around {Shuruppak lists}, and their tablets give the first secure use of the name @ for a group of Sumerian cities."],
    "me-222": ["A hymn praises a king of Ur, in power {King Shulgi}, as herdsman and shepherd of the @, making his subjects a flock whom he guards on behalf of the gods."],
    "me-223": ["A hymn to a king of Ur, in power {Shulgi’s claim}, makes him a son of Sumer by origin, though he seems to have learned Sumerian, a puzzle for anyone judging @ by language."],
    "me-224": ["A ruler of Lagash prayed to the @ in hymns composed around {Gudea’s hymns} for his new temple of Ningirsu, and these are among the earliest texts to name the group."],
    "me-225": ["A carved monument at Girsu, set up around {Eannatum’s stele}, shows @ at work, since the ruler of Lagash who beat Umma claims on it to be the son of a god."],
    "me-226": ["Inner walls already marked off the @ of a great Sumerian town by {Lagash districts}, when a district once filled with houses had been taken over by kilns and furnaces."],
    "me-227": ["Temple, palace and tomb were the main homes of @ throughout {Main period}, a long span that runs from the vase of Uruk to the statues of Gudea."],
    "me-228": ["Carvers at the temples of Inanna opened the story of @ around {Uruk carvings}, when they gave a woman’s face soft cheeks and deep eyes meant for inlay."],
    "me-229": ["Temples of Sumer and the Diyala region gained many a @ in {Main period}, and about 550 of these stone people with clasped hands have survived from those centuries."],
    "me-230": ["Eleven stringed instruments buried with the royal dead of Ur in {Lyres of Ur} are the best solid evidence for @, since nothing like them survives from any other Sumerian city."],
    "me-231": ["Late in the age of the rival Sumerian city-states, during {Widespread}, the tufted @ became the usual dress of male worshippers carved in stone for the temples."],
    "me-232": ["A journal issue published in {Name introduced} gave @ its name, and studies of Early Dynastic houses in Mesopotamia using similar ideas appeared around the same time."],
    "me-233": ["Scribes who spoke Semitic languages were already using the @ beside spellings by sound by {In use by}, when cuneiform was being adapted for cities such as Ebla in Syria."],
    "me-234": ["In the south of Mesopotamia scribes wrote down the first clear examples of @ around {Earliest works}, among them a father’s advice to his son and a hymn to a temple.","Pupils learning to be scribes at Nippur wrote out during {Most copies made} the bulk of the tablets from which @ is known today, in a language few then spoke."],
    "me-235": ["Envoys from a land called Sngr brought gifts to Egypt in {In Egypt’s texts}, and that name is widely accepted as an early relative of the biblical @.","The Hebrew Bible’s word @ kept no clear memory of the Sumerians, and in {Language named} a French scholar had to rename their lost language from an old royal title."],
    "me-236": ["Southern Mesopotamia was divided among many rival city-states during {Dates}, the span that archaeologists call the @, until the conquests of Sargon of Akkad brought their independence to an end."],
    "me-237": ["Sumer’s city-states left their fullest written record during {Dates}, in the phase named @, when archives and royal inscriptions begin to tell us about rulers and wars."],
    "me-238": ["Rivals such as Ur, Umma and Lagash shared southern Mesopotamia during {Heyday}, when the @ was the normal form of government, before Sargon of Akkad conquered them all."],
    "me-239": ["With a vast new northern quarter and a large brick palace, @ covered about 230 hectares during {At its largest}, a size that few cities of Mesopotamia could match."],
    "me-240": ["If real kings stand behind the legends of Gilgamesh and Enmerkar, historians would place their @ in {Supposed era}, though no inscription of Gilgamesh himself has ever been found."],
    "me-241": ["A king of the @ rebuilt a small temple of the goddess Ninhursag at Tell al-Ubaid around {Temple restored}, giving its front a row of copper bulls and inlaid friezes."],
    "me-242": ["Rulers and their attendants were laid in the first great tombs of the @ during {Royal tombs}, long before the last of its roughly two thousand ordinary graves was dug."],
    "me-243": ["Six of the royal tombs cut at Ur during {At Ur} held more than 20 extra bodies each, which makes this cemetery the clearest case of @ in all Mesopotamia."],
    "me-244": ["Dressed in gold leaves and a cloak of thousands of beads, @ was laid in a vaulted chamber at Ur during {Buried}, when rulers of the city took attendants with them to the grave."],
    "me-245": ["Shell figures on a ground of blue stone make @, put together in {Made}, among the earliest surviving pictures of a Sumerian army with chariots and prisoners."],
    "me-246": ["Mourners laid inlaid boards for @ in rich tombs during {Boards at Ur}, and people went on playing the same race for more than two thousand years afterwards."],
    "me-247": ["During {Greatest extent} the city of @ spread over more ground than almost any other in Sumer, with crowded quarters standing apart from one another among the watercourses of the marshy south."],
    "me-248": ["Masons at Girsu carved @ around {Carved}, covering both faces of a tall slab with a battle, a god with his net and a long text about the quarrel with Umma."],
    "me-249": ["Scribes of one side recorded the @, a quarrel that dragged on through {Fought}, as the just defence of fields and canals belonging to the god Ningirsu."],
    "me-250": ["With spearmen massed behind him, @ of Lagash overcame his neighbours in {Ruled}, and he had his triumph over Umma carved in stone for the temple of the god Ningirsu."],
    "me-251": ["Around {Ruled}, while rival cities in Sumer fought over fields and water, [Entemena] of Lagash set down the history of his city’s border war with Umma on clay cones."],
    "me-252": ["Shrines at Lagash were burned and stripped of silver when Umma attacked around {Ruled}, and the lament that describes it declares that the sin was not the fault of [Urukagina], king of Girsu."],
    "me-253": ["Widows and orphans at Lagash were promised protection from the powerful around {Announced}, when the @ were set down on clay cones in the name of the god Ningirsu."],
    "me-254": ["Lagash fell to its old enemy Umma around {Ruled}, and the attacker, @, went on to rule from Uruk over most of Sumer before Sargon of Akkad defeated him."],
    "me-255": ["Rival cities fought over fields and canals throughout {When}, and by the end of that age [Sumerian warfare] relied on temple workers who marched out with spears, axes and large shields."],
    "me-256": ["In the period {In graves at Ur}, smiths in the cities of Sumer cast the [socketed axe] in copper or bronze, and examples were buried with the dead in the cemetery at Ur."],
    "me-257": ["Rulers paid high prices for the [kunga] in the years {When bred}, because it could pull a heavy war wagon faster than a donkey and could still be trained for the harness."],
    "me-258": ["The [Walls of Uruk] were probably raised in {Probably built}, when the city had grown to its greatest size, and later poets gave the credit for them to Gilgamesh."],
    "me-259": ["When the [Temple Oval] was begun in {First built}, its builders at Khafajah filled a vast pit with clean sand so that the sanctuary would rise from pure ground."],
    "me-260": ["Most of the figures in the [Tell Asmar Hoard] were probably carved between {Probably made}, when the people of Eshnunna filled the temple of Abu with statues that prayed on their behalf."],
    "me-261": ["The earliest known sculptures in Mesopotamia with wax modelled around a clay core date to {Hollow casting}, a step in @ that later made life-size metal heads of rulers possible."],
    "me-262": ["Estates such as the household of the lady at Girsu kept accounts late in {Early Dynastic}, and these give the fullest early picture of the @, with its fields, herds and workshops."],
    "me-263": ["Scribes at Abu Salabikh and Adab made the earliest surviving copies of the @ during {Oldest copies}, long before the father’s son was given the name of the hero of the Flood."],
    "me-264": ["Scribes copied hymns, proverbs and long word lists on the clay tablets of @ during {Library written}, making one of the earliest collections of Sumerian literature that has come down to us."],
    "me-265": ["Lugalzagesi was captured at the @, which is dated only roughly, to {Fought}, and his fall let Sargon of Akkad overrun Ur, Lagash and Umma as far as the sea."],
    "me-266": ["Sumer was divided among rivals such as Ur, Umma and Lagash during {In early Sumer}, the period when the @ was the chief political unit on the southern plain."],
    "me-267": ["Tablets written in {Best recorded}, name the @ of the god Ningirsu in sales of property, and one holder of the post later became ruler of Lagash."],
    "me-268": ["Scribes had already written the title @ on clay during {Oldest records}, long before Sargon of Akkad added it to his claims over Kish and the whole land."],
    "me-269": ["Among the @ of Mesopotamia, ‘king of the four quarters’ was first used during {Four quarters}, when the kings of Akkad claimed to rule the whole world.","Of all the @ in use, ‘king of Sumer and Akkad’ was the choice of Ur-Nammu of Ur during {Sumer and Akkad}, before his son Shulgi exchanged it for a claim to the four quarters."],
    "me-270": ["Lagash, Umma and Nippur were each governed by an @ for much of {As city rulers}, the age when Sumer was divided among many rival city-states.","The title of @ had come down in the world by the time it was used during {As governors}, when its holders ran provinces and could be dismissed by their master."],
    "me-271": ["A king of Kish in {Ruled}, @ left his name and title on an alabaster vase, which is rare proof of a ruler whom later scribes turned into a legend."],
    "me-272": ["Dated to {Best-known copy}, a four-sided clay prism from Mesopotamia carries the best-known list of the @, and it opens with Alulim ruling at Eridu for 28,800 years."],
    "me-273": ["Silulu of Assur called his god king and himself only governor on a seal dated to {Assur example}, a clear case of @ in words, whoever gave the orders in practice."],
    "me-274": ["At Isin a new king sought @ throughout {Isin example} by copying the customs of fallen Ur and presenting himself as the rightful successor of its dynasty."],
    "me-275": ["Iddin-Dagan reigned at Isin in {Isin example}, and a long hymn written for the king gives the fullest surviving picture of a @ with the goddess Inanna."],
    "me-276": ["Naram-Sin took a new step in @ during {First god-king}, when scribes began to write the sign for a god in front of the name of the living king."],
    "me-277": ["At Girsu the temple of Ningirsu was built by @ of Lagash during {Ruled}, and a carved plaque of the king with a builder’s basket records the work."],
    "me-278": ["Claims about @ open the laws of Ur-Nammu, who was king of Ur in {Ur-Nammu’s laws}, and they promise that the widow and the orphan will be safe from the rich and powerful."],
    "me-279": ["Praise for the @ was sung at Larsa under Rim-Sin, king in {Larsa example}, whom a hymn describes as chosen to guide the people of Sumer and Akkad like a flock."],
    "me-280": ["Scribes at Girsu in {Girsu records} kept detailed accounts of workers and rations for the part of the @ that was managed by the wife of the ruler."],
    "me-281": ["Tablets from Ur that were written during {Early mention} already contain the word @, although it is not certain what kind of building or office their writers meant by it."],
    "me-282": ["Under the kings of Ur, who ruled during {Clear example}, a @ took in grain, timber and animals from the provinces and sent other goods back to them in return."],
    "me-283": ["Sent from the royal court at Isin in {Famous trial}, a murder case came before the @ of Nippur, where a potter and a bird catcher were among those who spoke."],
    "me-284": ["The theory of @ was put forward in {Proposed} to explain how the first Mesopotamian cities were governed, and it pictured an assembly of free men that elected temporary leaders."],
    "me-285": ["Tablets dated to {Best recorded} often show the @ working beside a mayor or judges, whereas earlier Sumerian texts give their title but do not explain their duties."],
    "me-286": ["Writing did not end @ when the first known collection of laws was made in {Written laws}, because judges and families in the region still relied mostly on long practice."],
    "me-287": ["Entemena of Lagash announced a @ in {First known}, the oldest that is known, and it cancelled barley debts and let people doing forced labour return to their own cities."],
    "me-288": ["Entemena of Lagash proclaimed @ in {Early example}, cancelling barley loans that carried interest and boasting that he had returned the child to the mother and the mother to the child."],
    "me-289": ["Ammi-saduqa of Babylon proclaimed a @ in {Famous edict}, in the first year of his reign, and three damaged tablets preserve parts of this cancellation of debts."],
    "me-290": ["Soldiers from six Sumerian cities were counted and fed at Shuruppak during {Active}, and the tablets recording them are the chief evidence for the @ and its shared defence."],
    "me-291": ["A defeated kingdom accepted the @ around {Agreed}, and its clauses on fortresses, envoys, trade and killings make it the oldest diplomatic agreement known between two states."],
    "me-292": ["Mesilim bore the title @ during {Mesilim’s time}, when he measured the border between Lagash and Umma and set up a stone to mark it for both cities."],
    "me-293": ["Ur-Nammu of Ur is the earliest ruler known to have called himself @, a title he used during {First used} on buildings at Nippur and Larsa."],
    "me-294": ["Scribes at Nippur and elsewhere copied the @ during {Copies made}, preserving its tale of early kings who repaired the temples of Enlil and Ninlil after each fall into ruins."],
    "me-295": ["Lagash, Umma and other southern cities fought over land and counted their years separately during {Rival cities}, an age of @ that ended when Akkad brought them under one king."],
    "me-296": ["Scribes copied @ on clay around {Copies date from}, a tale in which beer loosens a god’s grip on kingship, crafts and music and his daughter carries them off to Uruk."],
    "me-297": ["Astronomers at @ were still pressing wedge signs into clay around {Last dated text}, when they made the latest cuneiform tablet that anyone has been able to date."],
    "me-298": ["The kings of @ governed the cities of Sumer and Akkad during {Ruled the south}, until invaders from Elam took their capital and led the last of them away as a prisoner."],
    "me-299": ["A great wall was built around the @ of the moon god at Ur during {Ur-Nammu’s wall}, in the reign of the king who was also raising the ziggurat inside it."],
    "me-300": ["New rulers of the Third Dynasty of Ur travelled to @ to be crowned in the city of Enlil during {Crowned Ur kings}, before a second ceremony in their own capital."],
    "bio-875": ["The English ecologist Arthur Tansley proposed the @ {in:Proposed} in a paper on the vocabulary used to describe vegetation.","Raymond Lindeman’s paper on energy in a Minnesota lake, a landmark for the @, was published {in:Tested on a lake}, a few months after his death."]
  };

  const WW2_PEOPLE = {
    "ww2-013": "led Republican opposition to American membership of the League of Nations",
    "ww2-037": "led the Fascist movement and became prime minister of Italy",
    "ww2-044": "led the Nazi Party and established a totalitarian dictatorship in Germany",
    "ww2-065": "directed the propaganda ministry of Nazi Germany during Adolf Hitler’s dictatorship",
    "ww2-076": "helped finance the rearmament of Germany as president of the Reichsbank",
    "ww2-121": "pursued a policy of appeasement towards Nazi Germany as British prime minister",
    "ww2-129": "promoted collective security as the Soviet commissar for foreign affairs",
    "ww2-138": "argued that air power could decide the outcome of future wars",
    "ww2-168": "led Britain as prime minister during much of the Second World War",
    "ww2-178": "commanded German armoured forces during the German invasion of France",
    "ww2-179": "helped devise the German attack through the Ardennes in France",
    "ww2-182": "commanded Allied armies in France during the opening German offensive in the west",
    "ww2-194": "headed the Vichy government in France during the German occupation",
    "ww2-197": "led Free France and became the first president of the Fifth Republic",
    "ww2-215": "led the pilots of RAF Fighter Command through the Battle of Britain",
    "ww2-218": "directed the air defence of London during the Battle of Britain",
    "ww2-219": "commanded the Luftwaffe and held the senior Nazi rank of Reichsmarschall",
    "ww2-268": "worked as a Soviet intelligence agent in Tokyo under journalistic cover",
    "ww2-283": "commanded Soviet forces at Khalkhin Gol and later helped capture Berlin",
    "ww2-304": "commanded the Soviet 62nd Army in the defence of Stalingrad",
    "ww2-308": "commanded the German Sixth Army during the Battle of Stalingrad",
    "ww2-327": "led the Polish government in exile after the German invasion of Poland",
    "ww2-364": "planted a bomb at Adolf Hitler’s military headquarters in East Prussia",
    "ww2-365": "helped organise military resistance to Hitler on the Eastern Front",
    "ww2-368": "directed German wartime armaments production and exploited forced labour under Hitler",
    "ww2-382": "commanded the German defence of Berlin in the final days of the war",
    "ww2-386": "sought an armistice with Soviet commanders in Berlin after Hitler’s death",
    "ww2-392": "served as chief of the German army general staff under Hitler",
    "ww2-425": "commanded Chinese troops in India during the war against Japan",
    "ww2-433": "commanded the Japanese expeditionary forces in China at the end of the war",
    "ww2-440": "commanded Japan’s Combined Fleet during the attack on Pearl Harbor",
    "ww2-473": "led the Allied advance in the Southwest Pacific and returned to the Philippines",
    "ww2-474": "commanded the United States Pacific Fleet during the war against Japan",
    "ww2-484": "served as Japan’s prime minister during the attack on Pearl Harbor",
    "ww2-496": "directed the American campaign of incendiary bombing against Japanese cities",
    "ww2-504": "helped convey a Japanese peace initiative to American officials in Europe",
    "ww2-510": "commanded the United States Fleet during the war against the Axis",
    "ww2-515": "led the long-range operations of the Chindits behind Japanese lines in Burma",
    "ww2-519": "commanded the British Fourteenth Army in the campaign against Japan in Burma",
    "ww2-527": "led the Indian National Army in its campaign against British rule",
    "ww2-531": "led the Burmese army’s revolt against the Japanese occupation of his country",
    "ww2-544": "commanded the German navy and succeeded Hitler as head of state",
    "ww2-571": "commanded the Afrika Korps during the desert war in North Africa",
    "ww2-577": "commanded the British Eighth Army at the Second Battle of El Alamein",
    "ww2-607": "directed the British bombing campaign against German cities during the war",
    "ww2-621": "opposed the bombing of German cities as the Anglican bishop of Chichester",
    "ww2-654": "commanded Allied forces during the Normandy landings and later became US president",
    "ww2-665": "directed the recruitment and deportation of forced labourers to Nazi Germany",
    "ww2-670": "headed the Vichy government and advocated French collaboration with Germany",
    "ww2-673": "led the Norwegian government that collaborated with Nazi Germany during the occupation",
    "ww2-678": "served as Germany’s foreign minister before becoming Reich Protector in Prague",
    "ww2-679": "led the Reich Security Main Office and chaired the Wannsee Conference",
    "ww2-704": "worked to unite the French Resistance as a delegate of Charles de Gaulle",
    "ww2-713": "led the Yugoslav Partisans and later became president of Yugoslavia",
    "ww2-774": "kept a wartime diary while hiding from Nazi persecution in Amsterdam",
    "ww2-779": "led the SS and played a central role in organising the Holocaust",
    "ww2-780": "organised deportations of European Jews to ghettos and killing centres",
    "ww2-850": "denounced the Nazi killing of disabled patients as bishop of Münster",
    "ww2-863": "directed Soviet economic planning through the state planning committee Gosplan",
    "ww2-890": "directed the development of the German V-2 rocket at Peenemünde",
    "ww2-899": "worked at Britain’s intelligence centre at Bletchley Park during the Battle of the Atlantic",
    "ww2-901": "worked as a mathematician for the Polish Cipher Bureau before the war",
    "ww2-911": "directed the Los Alamos laboratory during the Manhattan Project",
    "ww2-919": "received a death sentence from an American court martial for desertion",
    "ww2-932": "served as prime minister of Japan at the time of its surrender",
    "ww2-934": "represented Japan as ambassador in Moscow during the Second World War",
  };

  const WW2_ACTIONS = {
    "ww2-097": "Chinese armies defended a major port against Japanese forces for nearly three months before retreating towards Nanjing after heavy losses",
    "ww2-144": "Polish troops counterattacked the flank of the German advance on Warsaw before encirclement forced the surviving units to withdraw",
    "ww2-145": "German artillery and aerial bombardment disrupted water and power supplies in the Polish capital before its defenders agreed to surrender",
    "ww2-166": "British destroyers attacked German naval forces in Norwegian fjords and Allied ground troops retook a vital iron ore port before withdrawing",
    "ww2-170": "British cruisers fought the Admiral Graf Spee before its crew scuttled the damaged German warship four days later outside Montevideo",
    "ww2-171": "German armoured columns crossed the Ardennes, trapped Allied armies near the Channel and forced the French government to seek an armistice",
    "ww2-174": "German armoured forces broke through French defences on the Meuse and opened a route west towards the English Channel",
    "ww2-186": "British tanks attacked the flank of the German armoured advance that had cut the northern Allied armies off from the rest of France",
    "ww2-195": "British and Free French forces failed to persuade a strategic West African port to abandon Vichy rule despite a naval bombardment",
    "ww2-198": "British warships attacked a French squadron near Oran to prevent its battleships from falling into German or Italian hands",
    "ww2-211": "RAF Fighter Command prevented the Luftwaffe from gaining the air superiority needed for a German invasion across the Channel",
    "ww2-220": "British fighters repelled major daylight attacks on London in an action later commemorated as a turning point in the air campaign",
    "ww2-243": "Greek troops forced the Italian Julia Alpine Division to retreat from the mountain passes during the opening stage of Mussolini’s invasion",
    "ww2-244": "British and Commonwealth forces under Richard O’Connor drove the Italian Tenth Army out of Egypt and captured large numbers of prisoners",
    "ww2-245": "British armoured forces cut the coastal road south of Benghazi and trapped the retreating Italian Tenth Army in the final action of Operation Compass",
    "ww2-247": "British torpedo aircraft flying from the carrier Illustrious attacked Italian battleships at anchor in their naval base under cover of darkness",
    "ww2-248": "British warships sank three Italian heavy cruisers and two destroyers in a night action during the fighting south of Greece",
    "ww2-249": "Axis aircraft repeatedly attacked the British island base from which submarines and aircraft threatened the supply routes to North Africa",
    "ww2-253": "German forces broke through Allied defences in the Balkans and forced British and Commonwealth troops to evacuate from the coast",
    "ww2-254": "German airborne forces captured a Mediterranean island from British, Commonwealth and Greek troops despite heavy losses among the attacking paratroopers",
    "ww2-271": "German forces advancing from the north and south trapped large parts of the Soviet Western Front in two pockets early in Operation Barbarossa",
    "ww2-272": "German forces encircled large Soviet formations on the road to Moscow but encountered prolonged resistance that delayed the advance towards the capital",
    "ww2-274": "German armoured forces encircled much of the Soviet Southwestern Front east of the Ukrainian capital after a southward turn by Guderian’s forces",
    "ww2-276": "German forces cut the principal land routes to the Soviet Union’s second city, where hundreds of thousands died from hunger before relief arrived",
    "ww2-279": "Germany’s Army Group Centre encircled Soviet forces at Vyazma and Bryansk but failed to capture Moscow before the Soviet winter counterattack",
    "ww2-280": "Soviet defenders halted the German advance on their capital and launched a winter counterattack that drove the attackers away from the city",
    "ww2-282": "Red Army troops forced German armies back from the Soviet capital in a major winter attack following the failure of Operation Typhoon",
    "ww2-301": "German forces fought for control of an industrial city on the Volga before Soviet troops surrounded the Sixth Army and forced its surrender",
    "ww2-313": "German troops advanced towards the oilfields of the southern Soviet Union before withdrawing through the mountains and the Kuban bridgehead",
    "ww2-314": "Soviet forces broke the Italian Eighth Army on the middle Don and threatened the flank of the German relief effort towards Stalingrad",
    "ww2-315": "German forces under Manstein counterattacked after the Soviet winter advance and recaptured a major industrial city in eastern Ukraine",
    "ww2-336": "German forces attacked a heavily defended salient before Soviet counteroffensives drove them back and recaptured Orel, Belgorod and Kharkov",
    "ww2-337": "German armoured forces attacked both sides of the Soviet salient around Kursk but failed to break through its deep defensive belts",
    "ww2-339": "Soviet tanks counterattacked the Second SS Panzer Corps on the southern face of the Kursk salient during the German offensive",
    "ww2-340": "Soviet armies launched a counteroffensive north of Kursk and forced German troops to withdraw as the Red Army regained the initiative around Kursk",
    "ww2-342": "Soviet forces advanced across eastern Ukraine and established bridgeheads on the western bank of the river from Gomel to Zaporozhye",
    "ww2-343": "Red Army troops recaptured the Ukrainian capital and held it against a German counterattack led by Field Marshal Erich von Manstein",
    "ww2-345": "Soviet troops lifted the long siege of the former Russian imperial capital and drove Germany’s Army Group North back towards the Baltic",
    "ww2-346": "Soviet forces recaptured Sevastopol and defeated the German Seventeenth Army in its final defence of the peninsula on the Black Sea",
    "ww2-347": "Soviet troops trapped German forces at Vitebsk and Bobruisk, recaptured Minsk and destroyed much of Army Group Centre in a summer offensive",
    "ww2-350": "Konev’s First Ukrainian Front broke through the German defences in western Ukraine and secured a bridgehead across the Vistula in Poland",
    "ww2-354": "Soviet troops shattered the German and Romanian front and encircled much of the reconstituted Sixth Army as Romania changed sides",
    "ww2-357": "Soviet troops and Yugoslav Partisans drove German forces out of the Yugoslav capital and disrupted the retreat of German troops from Greece",
    "ww2-359": "Soviet and Romanian forces surrounded the Hungarian capital and defeated its German and Hungarian defenders after weeks of street fighting",
    "ww2-371": "Soviet forces broke out of their Polish bridgeheads and advanced across Poland to within striking distance of the German capital",
    "ww2-372": "Soviet armies cleared the northern flank of their advance towards Berlin and captured the Baltic ports of Danzig and Gdynia",
    "ww2-375": "Soviet forces cut off German troops on the Baltic coast and captured Königsberg after months of fighting and civilian flight",
    "ww2-379": "Soviet troops advanced from western Hungary into Austria and captured the Austrian capital as German resistance in the region collapsed",
    "ww2-380": "Zhukov’s First Belorussian Front attacked the German defensive positions above the Oder and opened the eastern approach to Berlin",
    "ww2-381": "The Red Army surrounded the German capital and forced its garrison to surrender shortly after Hitler’s death in his underground bunker",
    "ww2-408": "Chinese troops surrounded and defeated a Japanese force in Shandong during the campaign for the railway junction at Xuzhou",
    "ww2-410": "Chinese armies resisted a prolonged Japanese advance along the Yangtze before withdrawing from the temporary centre of Nationalist resistance",
    "ww2-411": "Chinese forces repelled the first major Japanese attempt to capture the provincial capital of Hunan after an advance from the north",
    "ww2-416": "Chinese Communist forces launched coordinated attacks on railways, bridges and Japanese strongholds across the occupied provinces of northern China",
    "ww2-429": "Japanese forces advanced across central and southern China to link their occupied territories by rail and capture American air bases",
    "ww2-441": "Japanese carrier aircraft struck the American Pacific Fleet at anchor and attacked nearby airfields, bringing the United States into the war",
    "ww2-450": "Japanese forces crossed the Johore Strait and compelled General Percival to surrender the British fortress at the southern end of Malaya",
    "ww2-451": "American and Filipino forces defended the peninsula overlooking Manila Bay until hunger, disease and Japanese attacks forced their surrender",
    "ww2-454": "Japanese troops crossed from mainland China and forced the British-led garrison of the colony to surrender on Christmas Day",
    "ww2-463": "American and Japanese aircraft carriers fought without their surface fleets meeting and Japan abandoned its seaborne attack on Port Moresby",
    "ww2-464": "American carrier aircraft sank four Japanese fleet carriers during the attempt to seize an atoll north-west of the Hawaiian Islands",
    "ww2-467": "American marines captured Henderson Field and Allied forces held the airfield against repeated Japanese attempts to regain it in the southern Solomons",
    "ww2-468": "American warships prevented Japanese battleships from neutralising Henderson Field and disrupted a major convoy carrying reinforcements to the island",
    "ww2-469": "Australian and American troops fought Japanese forces along the northern approaches to Australia before advancing towards the Philippines from island airfields",
    "ww2-470": "Australian troops checked the Japanese overland advance towards Port Moresby and forced the attackers back through the mountainous interior",
    "ww2-479": "Japanese troops occupied Attu and Kiska before American and Canadian forces recovered the islands in the northern Pacific",
    "ww2-480": "American marines crossed a coral reef under fire and captured a heavily defended Japanese airfield in the central Pacific",
    "ww2-481": "American forces captured Tarawa and Makin before advancing across the central Pacific to take the atolls of Kwajalein and Eniwetok",
    "ww2-482": "American forces captured a major Japanese base in the Marianas and secured a site for long-range bombing missions against Japan",
    "ww2-483": "American carrier aircraft and submarines defeated a Japanese fleet attempting to disrupt the invasion of Saipan west of the Marianas",
    "ww2-485": "American marines and soldiers faced weeks of resistance from Japanese troops defending a network of caves and ridges in the Palau Islands",
    "ww2-486": "American troops landed at Lingayen Gulf and recaptured Manila while Japanese forces under Yamashita continued resisting in the mountains",
    "ww2-487": "Japanese naval forces tried to destroy the American invasion fleet in the Philippines but suffered heavy losses in several separate engagements",
    "ww2-489": "American and Filipino forces recaptured the Philippine capital from Japanese troops in street fighting that destroyed much of the city",
    "ww2-490": "American marines captured Mount Suribachi and fought Japanese troops defending a network of fortified tunnels on a volcanic island south of Japan",
    "ww2-492": "American forces captured a major island close to Japan after prolonged fighting that killed large numbers of civilians and soldiers",
    "ww2-516": "British and Indian troops held an isolated administrative position near the Indian frontier with supplies delivered by air despite Japanese encirclement",
    "ww2-517": "British and Indian troops supplied by air held a plain in north-eastern India against Japan’s Fifteenth Army until the attackers withdrew",
    "ww2-518": "A small Allied garrison defended a ridge above the road from Dimapur to Imphal before reinforcements helped drive Japanese forces back",
    "ww2-520": "British and Indian forces crossed the Irrawaddy and cut Japanese communications in central Burma, opening the way for the advance on Rangoon",
    "ww2-541": "Allied escorts protected merchant convoys against German submarines in a prolonged struggle over the sea routes linking North America and Britain",
    "ww2-553": "German submarines attacked two eastbound Allied convoys in the mid-ocean air gap and sank 21 merchant ships at the cost of one submarine",
    "ww2-572": "Allied troops held a besieged Libyan port against Axis attacks for months before British forces relieved the garrison during Operation Crusader",
    "ww2-574": "Rommel’s armoured forces outflanked British positions in Libya and forced the Eighth Army to retreat after the Free French defence of Bir Hakeim",
    "ww2-576": "The British Eighth Army stopped Rommel’s advance towards Alexandria but neither side secured a decisive victory in the fighting along the Egyptian coast",
    "ww2-578": "Montgomery’s Eighth Army broke through German and Italian defences in Egypt after 12 days of fighting and forced the Axis forces to retreat",
    "ww2-583": "Axis forces drove back the American Second Corps through a Tunisian mountain pass before a renewed Allied defence halted the advance",
    "ww2-584": "Allied troops broke through the final defensive lines in North Africa and forced the last organised Axis armies in North Africa to surrender",
    "ww2-585": "British, Canadian and American troops invaded a Mediterranean island while many German defenders escaped across the Strait of Messina",
    "ww2-591": "Allied forces established three landing zones on the Italian mainland and held their beachheads against German counterattacks after the announcement of the Italian armistice",
    "ww2-592": "Allied armies launched four assaults on the German Gustav Line before Polish troops raised their flag above the ruins of a Benedictine abbey",
    "ww2-594": "Allied troops landed south of Rome to outflank the Gustav Line but spent months defending their beachhead before breaking out towards the capital",
    "ww2-613": "British bombers attacked Essen, Wuppertal and neighbouring industrial cities in a sustained night offensive against the centre of German heavy industry",
    "ww2-614": "Aircrews of RAF Number 617 Squadron attacked German dams at low altitude with special bombs and breached two major reservoirs",
    "ww2-615": "American heavy bombers attacked ball-bearing factories and an aircraft assembly plant in a coordinated raid that cost the Eighth Air Force heavily",
    "ww2-616": "The American Eighth Air Force returned to bomb German ball-bearing factories and lost 60 heavy bombers in the raid remembered as Black Thursday",
    "ww2-638": "Allied troops reached five beaches by sea while airborne divisions secured the flanks of the invasion of German-occupied France",
    "ww2-639": "American troops landed between Vierville-sur-Mer and Colleville-sur-Mer under heavy fire in one of the most difficult assaults of the Normandy invasion",
    "ww2-640": "British airborne troops captured bridges near Bénouville and Ranville to protect the eastern flank of the Allied landings in France",
    "ww2-642": "British armoured divisions attacked towards the Bourguébus ridge but German anti-tank defences limited their advance to a few kilometres",
    "ww2-643": "British and Canadian forces fought for a major Norman road junction that the Allies had hoped to capture on the first day of the invasion",
    "ww2-644": "American troops broke through German positions in the Normandy hedgerows and advanced towards Avranches, opening the way out of the Normandy beachhead",
    "ww2-645": "Allied troops closed the escape route near Chambois and trapped large numbers of German troops retreating from the Normandy front",
    "ww2-647": "American and French forces landed in Provence and captured Toulon and Marseille before advancing north through the Rhône valley",
    "ww2-648": "American troops surrounded a historic German city near the Belgian frontier and captured it after fierce fighting against the garrison",
    "ww2-649": "Allied airborne troops seized bridges across the Netherlands but failed to hold the final crossing of the Lower Rhine at Arnhem",
    "ww2-650": "Canadian-led forces cleared the approaches to Antwerp of German defenders so that Allied shipping could finally reach the Belgian port",
    "ww2-652": "German forces launched a winter offensive to split the Allied armies but failed to reach Antwerp after stiff resistance around Bastogne",
    "ww2-656": "Allied troops made an assault crossing north of the Ruhr with support from airborne troops landing behind German lines in Operation Varsity",
    "ww2-657": "American armies encircled German Army Group B in the industrial heartland of western Germany and captured hundreds of thousands of prisoners",
  };

  // Direct questions for short detail labels. The same label may mean
  // different things on different cards, even in a single collection.
  const REVIEWED_DETAILS = {
    "cnh-003": {"Role": "Who is @ in Chinese creation myths?", "Famous for": "What happened to @ as heaven and earth drew apart, and for how long?", "First written": "Which state did Xu Zheng serve when he recorded the story of @?", "Later honours": "How did Daoists later honour @ in southern China?"},
    "cnh-004": {"Role": "Which two roles did the goddess @ play in Chinese tradition?", "Famous for": "How did @ create the first people in Chinese myth?", "Mends the sky": "Which text, probably presented to the Han court in 139 BCE, tells how @ repaired the sky?", "Partner": "Who is paired with @ in Han art, and how are the two depicted?"},
    "cnh-005": {"Role": "What place does @ hold among China’s legendary early rulers?", "Legendary reign": "How does the chronology that starts @’s legendary reign in 3322 BCE relate to the one that starts it in 2852 BCE?", "Drew 8 trigrams": "What kind of writings on the Book of Changes credit @ with drawing the eight trigrams?", "Partner": "Which goddess is paired with @ in Han art?"},
    "cnh-006": {"Name means": "What does the name @ mean?", "Traditional": "What event in the legendary life of @ does one traditional chronology place in 2737 BCE?", "Traditional#2": "How widely agreed is the traditional date of 2737 BCE for the start of @’s reign?", "Herbal named so": "How many drugs does the early herbal named after @ list?"},
    "cnh-015": {"Oldest version": "On what material was an early version of the story of @ found in a Qin tomb?", "In Huainanzi": "Which story about @ is told in the Huainanzi?", "Husband": "Who was the husband of @, and for what feat was he famous?", "Named after her": "What did China begin naming after @ in 2007?"},
    "cnh-018": {"Main early text": "Which early text recounts the conflict of @ with his rival, and when was it probably presented at court?", "Rival": "Whom did @ fight for the throne in Chinese myth?", "Broke": "Which mountain did @ break, and what did it support?", "Servant": "Who served @ in Chinese myth, and what form did this servant take?"},
    "cnh-020": {"Early record": "Which early Daoist text mentions the @ around 400–300 BCE?", "Mass worship": "How far did the wave of worship of the @ spread in 3 BCE?", "Home": "Where was the @ said to live?", "Holds": "Which two sources of immortality did the @ possess?"},
    "cnh-022": {"Members": "How many men and women traditionally make up the @?", "Grouped": "In what kind of works did the familiar @ first appear together around 1200–1300 CE?", "Famous feat": "How did the @ cross the sea in their best-known adventure?", "Symbols of": "What two blessings do the @ symbolise?"},
    "cnh-030": {"Rank": "Where does the @ rank in relation to the Three Purities in Daoism?", "State cult": "Which ruler promoted the state cult of the @ from 1012?", "Merged": "With which high god was the @ identified in 1116?", "Birthday": "When is the birthday of the @ celebrated in the lunar calendar?"},
    "cnh-033": {"Also called": "By which two English names is @ known?", "Imperial rite": "Which Han ruler performed a rite for @ around 133 BCE?", "Reports to": "To whom does @ report on the household, and when?", "Offered": "What did families offer @ to influence his report, and why?"},
    "cnh-034": {"Job": "What were the @ supposed to prevent at the entrance to a house?", "First pair": "Which pair of @ did Wang Chong describe, and when was his account written?", "Later pair": "Which two Tang generals later became a popular pair of @?", "Put up": "When and where do households put up images of the @?"},
    "cnh-036": {"Stars": "Which two stars represent the @ respectively?", "Celebrated": "On which lunar date is the reunion of the @ celebrated?", "Stars named": "Which ancient Chinese poetry collection names the stars of the @?", "Named a couple": "What kind of document buried in 217 BCE describes the @ as a couple?"},
    "cnh-038": {"First honoured": "Which imperial court first honoured @ in 1123?", "Named Tianhou": "What does Tianhou, the title given to @ in 1737, mean?"},
    "cnh-039": {"God of": "Which three concerns do worshippers associate with @?", "Human life": "Which historical general came to be worshipped as @, and when did he die?", "Titled emperor": "Which Ming ruler gave @ an imperial title in the early 17th century?", "State worship": "How widely had the Qing ordered official worship of @ by 1725?"},
    "cnh-077": {"Name means": "What does the name @ mean?", "Commanded": "Which forces of nature and human affairs was @ believed to control?", "Joined with": "With which concept did the Zhou link @?"},
    "cnh-868": {"Title raised": "What title did the Yuan emperor bestow on the [god of Zitong] in 1316, and what does it mean?", "State worship": "Which dynasty brought @ into state worship in 1801?", "Origins": "Which two earlier objects of worship came together in the cult of @?", "Power": "What rewards did candidates for the state examinations seek from @?"},
    "cnh-870": {"Made king": "What royal title did the god later known as @ receive in 725 CE?", "Made emperor": "Which dynasty elevated @ to the rank of emperor in 1011?", "Titles removed": "Who removed the formal titles of @ in 1370?", "Power": "What authority did @ exercise over the living and the dead?"},
    "cnh-871": {"Cult arose": "How certain is the proposed date of 220–589 CE for the rise of the @ cult?", "Titles granted": "Who granted titles to the gods of Chinese cities on 7 February 1369, and which [City God] shrines did the decree cover?", "Role": "What duties did a @ perform for the living and the dead?"},
    "cnh-900": {"Scroll": "Which preacher wrote a scroll in 1629 at the supposed command of the @?", "Scripture": "Which periods in the teaching of the @ did a scripture compiled in 1652 describe?", "Edict": "How many temples of the @ did an edict of 23 April 1839 report destroyed, and in which province?", "Role": "What relationship did followers believe the @ had to humanity?"},
    "me-224": {"Name": "What is the name of the @ usually understood to mean?", "Father": "Which god was regarded as the father of the @?", "Main task": "What was the main task of the @ among the gods?"},
    "eg-164": {"Early image": "What kind of object bears an early image of @ from around 2950 BCE?", "Form": "Which animal did @ resemble, and what alternative identification has been suggested?", "Name means": "What does the name @ mean?", "Cult centre": "Which Egyptian city was the centre of worship of @, and what did the Greeks call it?"},
    "eg-216": {"Main witness": "Which inscribed monument from the reign of Senusret III describes the @?", "Held": "How often and at what point in the flood season were the @ held?", "Main festival": "Where did the main celebration of the @ take place?", "Story": "Which events in the god’s story did the @ re-enact?"},
    "eg-298": {"Promoted": "Which king made the @ the focus of worship at his court?", "First image": "How did artists initially depict the @ before they used a sun disc with rays ending in hands?", "Name": "How was the formal name of the @ written to resemble a royal name?", "Main cult city": "Which city was the main centre of worship of the @, and what is it called today?"},
    "eg-311": {"Cult centre": "In which city did the sacred bull @ have its cult centre?", "Gods": "Which forms of the sun god were associated with @?", "Colour": "What colour was the @ bull according to Plutarch?", "Known tombs": "Under which two pharaohs were known tombs for @ bulls built?"},
    "eg-402": {"Bull cemetery": "For which sacred animals did a cemetery open at Armant under Nectanebo II in connection with @?", "Role": "Which aspect of royal power did the god @ represent?", "Appearance": "What kind of head and headdress distinguished @ in Egyptian art?", "Temples": "At which four sites near Thebes did @ have temples?"},
    "eg-433": {"Aspect": "What aspects of the afterlife did the Egyptian god @ represent?", "Cult centre": "Which city was the main centre of worship of @?", "Form": "In what two forms did Egyptian artists depict @?", "Joined with": "With which two gods did Egyptians combine @, and what name did they give the resulting deity?"},
    "eg-462": {"Names": "What were the names of the four @?", "Parents": "Who were the parents of the @ according to the Book of the Dead?", "Guarded": "Which organs did the four @ guard after embalming?", "Usual heads": "Which four kinds of heads did artists usually give the @?"},
    "eg-473": {"Known from": "Which period of Egyptian kingship provides evidence for the worship of @ around 3000–2890 BCE?", "Home": "Where did the living @ bull reside?", "Mark": "What distinctive marking appeared on the forehead of the @ bull?", "Burial": "Where did priests bury the @ bull, and how long did the rites last?"},
    "eg-523": {"Cult centre": "Where was the main centre of worship of @ in the Nile Delta?", "Emblem": "Which pair of weapons formed the emblem of @?", "Identified with": "Which Greek goddess did the Greeks identify with @?", "Festival": "What festival honoured @, and how was it celebrated at night?"},
    "eg-528": {"First burial": "Under which pharaoh did the first known burial of a @ bull take place?", "Last epitaph": "Under whose rule did the @ bull commemorated by the last known epitaph die in 340 CE?", "Embodied": "Which god and which divine soul did the living @ bull embody?", "Home": "Where did the @ bull live, and what is that town called today?"},
    "eg-553": {"Aspect": "Which form of the Egyptian god Horus did the name @ refer to?", "Parents": "Who were the parents of @ in Egyptian myth?", "Form": "How did Egyptian artists show the youth of @ in his hairstyle and dress?", "Gesture": "Which gesture of @ signified childhood in Egyptian art?"},
    "eg-569": {"Origin": "Which older Egyptian cult gave rise to the worship of @?", "Form": "How was @ usually depicted, and which creature sat beside him?", "Partner": "Which goddess was the partner of @?", "Power": "For what kind of help did sick worshippers appeal to @?"},
    "eg-662": {"Early statues": "Which early statues from around 3300 BCE provide evidence of worship of @?", "Forms": "What forms did artists give to @?", "Local gods": "How did worship of @ vary from one large town to another?", "Joined gods": "How could two @ be combined, and what is a well-known example?"},
    "eg-663": {"Sun temples": "Who built special sun temples for @ during Egypt’s Fifth Dynasty?", "Role": "What three roles did @ hold in Egyptian religion?", "Main cult centre": "Which city was the main centre of worship of @, and what does its Greek name mean?", "Night journey": "How long did @’s nightly journey take, where did he go and how did he travel?"},
    "eg-664": {"Early temple": "Which Theban king probably built an early temple for @ at Karnak around 2112–2063 BCE?", "Name means": "What does the name @ mean?", "Rank": "What rank did @ attain, and with what celestial power was he identified?", "Greek match": "Which Greek god was identified with @, and under what name was he honoured at Siwa?"},
    "eg-665": {"Promoted": "Which ruler appears to have been the first to promote the @?", "Father": "Who was the father in the @?", "Mother": "Who was the mother in the @, and what crown did she wear?", "Son": "Who was the son in the @, and what celestial body did he represent?"},
    "eg-666": {"Home": "Which old royal city was the main home of @?", "Patron of": "Which groups of workers regarded @ as their patron?", "Form": "How did Egyptian artists depict the body and head covering of @?", "Living image": "Which sacred animal did worshippers keep at the temple of @ as his living image?"},
    "eg-667": {"First attested": "Where in Egypt were most of the earliest references to @ found?", "Realm": "Which realm did @ rule, and in what capacity?", "Family": "How was @ related to Isis and Horus?", "Cult centre": "In which city did worshippers of @ point to his tomb?"},
    "eg-668": {"First attested": "What kind of evidence first attests to @ around 2494–2345 BCE?", "Temple closed": "Where was the temple of @ that is traditionally said to have closed around 535–537 CE?", "Family": "How was @ related to Osiris and Horus?", "Power": "What supernatural power did @ use to heal and protect others?"},
    "eg-669": {"Temple built": "Where was the great temple of @ built between 237 and 57 BCE?", "Form": "In which bird and human forms did artists depict @?", "Name means": "What does the name @ mean?", "Stood for": "Whom did @ represent in Egyptian kingship?"},
    "eg-670": {"First sure image": "On what royal object does the earliest certain image of @ appear?", "Realm": "Which landscapes and forces of nature did the Egyptians associate with @?", "In myth": "What did @ do to his brother Osiris in Egyptian myth?", "Defended": "What did @ protect during the sun’s journey, and against which enemy?"},
    "eg-671": {"Parents": "Who were the parents of @ in the creation story of Heliopolis?", "Husband": "Which god appears as the husband of @ in many Egyptian texts?", "Role": "What two roles did @ play in Egyptian funeral rites?", "Name means": "What does the name @ mean?"},
    "eg-672": {"Form": "In what animal form did Egyptian artists depict @?", "Form#2": "How did Egyptian artists portray @ when they gave him a human body?", "Role": "What duties did @ have in Egyptian funerary religion?", "Cult centre": "Where was the main centre of worship of @, and what is the site called today?", "Parents": "Who were the parents of @ in most Egyptian accounts?"},
    "eg-673": {"Role": "Which two intellectual pursuits and which celestial body did Egyptians associate with @?", "Forms": "In what three forms did Egyptian artists depict @?", "Cult centre": "What were the Greek and Egyptian names for the main centre of worship of @?", "Greek match": "Which Greek god did the Greeks identify with @?"},
    "eg-674": {"Name means": "What does the name @ mean?", "Role": "Which three aspects of life did @ preside over?", "Forms": "In what animal and human forms did artists depict @?", "Cult centre": "Where was the main centre of worship of @ in Upper Egypt?"},
    "eg-675": {"Statues": "Under which king were large numbers of statues of @ made around 1390–1352 BCE?", "Name means": "What does the name @ mean?", "Form": "How did Egyptian artists combine human and animal features when depicting @?", "Family": "How was @ related to Ptah and Nefertem?"},
    "eg-676": {"First known": "On what objects and at which site is @ first attested around 2800 BCE?", "Form": "Which two animals did artists use to represent @ at different times?", "Main temple": "Where was the main temple of @ in the Nile Delta?", "Greek match": "Which Greek goddess did Herodotus identify with @?"},
    "eg-677": {"First known": "What image on an early royal sealing may provide evidence of worship of @?", "Form": "How did artists depict @ when they gave him a human body?", "Main homes": "Which two Egyptian towns were important centres of worship of @?", "Joined with": "With which god was @ combined, and what was the resulting creator god called?"},
    "eg-678": {"Form": "How did Egyptian artists combine human and animal features when depicting @?", "Main temples": "At which two sites did @ have major temples?", "Companions": "Which two goddesses were the companions of @ at Elephantine?", "Known for": "How did @ create people in Egyptian myth?"},
    "eg-679": {"Goddess of": "Which part of the natural world did @ personify?", "Parents": "Who were the parents of @ in the creation story of Heliopolis?", "Children": "Which four deities were children of @ in the family of Osiris?", "Known for": "How did the Egyptians explain sunset and sunrise through the actions of @?"},
    "eg-680": {"Made by": "Who created @ in the creation story of Heliopolis?", "Brother": "Which god was the brother of @, and what did he represent?", "Children": "Who were the children of @, and what did they personify?", "Known for": "Which animal form did @ take in the myth of the Distant Goddess?"},
    "eg-681": {"Meaning": "Which three principles did @ embody in Egyptian thought?", "Shown as": "How did Egyptian artists portray @, and what did she wear on her head?", "Daughter of": "Which god was the father of @?", "Judgement": "What role did the feather of @ play in the judgement of the dead?"},
    "eg-682": {"On ivory knives": "Alongside whom does @ appear on ivory knives from around 1985–1773 BCE?", "Salve jars": "How did Egyptian craftsmen link jars that probably held salve to the goddess @?", "Name means": "What does the name @ mean?", "Protected": "Whom did @ protect during childbirth and early life?"},
    "eg-683": {"First named": "How far back can we trace the name and image of @ in Egypt?", "Widely popular": "How widely did the cult of @ spread from around 700 BCE?", "Shown as": "How did artists depict the stature, mane and headdress of @?", "Guarded": "Which members of the household did @ protect?"},
    "eg-700": {"First known": "Where is the earliest known representation of @ from the reign of Sahure?", "God of": "What power did @ personify, and what else did his name mean?", "Companions": "Which two gods accompanied @, and what did they represent?", "Later seat": "Where did @ later receive worship as a child of Khnum?"},
    "eg-706": {"God of": "Which phase of the sun’s daily cycle did @ represent?", "Shown as": "In what two forms did artists depict @?", "Name means": "What does the name @ mean?", "Sunset form": "Which form of the sun god at sunset corresponded to @ at dawn?"},
    "eg-707": {"What it does": "How did religious @ bring distinct Egyptian gods together?", "Best-known case": "Which combination of gods provides the best-known Egyptian example of @?", "Each god keeps": "What did each Egyptian god retain when joined to another through @?", "Often joined": "Which sun god frequently joined with other deities through @?"},
    "eg-709": {"First recorded": "What kind of records first mention @ in Egypt around 1427–1400 BCE?", "Goddess of": "Which three domains did worshippers associate with the goddess @?", "Came from": "From which region did the worship of @ reach Egypt?", "Egyptian family": "How did Egyptians relate @ to Ptah and Seth?"},
    "eg-712": {"Aspect": "What did the name @ mean in Egyptian accounts of creation, and what did the god personify?", "Partner": "Which goddess was paired with @ in the group of eight at Hermopolis?", "Called": "Which title expressed the belief that @ existed before the creator god?", "Still found": "Where did Egyptians believe the waters of @ remained after creation?"},
    "eg-714": {"Early list": "In which texts does an early list of the @ appear around 2375–2181 BCE?", "Meaning": "What does the term @ mean in Egyptian religion?", "Head": "Who headed the @ at Heliopolis?", "Cult centre": "Which Egyptian city was the chief centre of worship of the @ headed by Atum?"},
    "eg-715": {"Aspect": "What did @ personify between the earth and the sky?", "Made by": "Who created @ in the creation story of Heliopolis?", "Sister": "Which goddess was both sister and partner to @?", "Children": "Who were the children of @, and what did they personify?"},
    "eg-717": {"Members": "Which four male gods usually made up the @ along with their female partners?", "Stood for": "What state of the universe did the @ represent?", "Shown as": "What animal features distinguished the male and female members of the @ in Egyptian art?", "Home": "What were the Egyptian and Greek names for the city that worshipped the @?"},
    "eg-718": {"Role": "Which roles did @ play in creation and in the daily cycle of the sun?", "Main cult centre": "What were the Greek and Egyptian names for the main centre of worship of @?", "Children": "Which two children did @ produce from his own body?", "Shown as": "How was @ depicted as a human ruler?", "Shown as#2": "What serpent form could @ take in Egyptian art?"},
    "eg-737": {"Legend carved": "On which part of the temple at Edfu was the legend of @ carved around 110 BCE?", "Sign": "Which winged emblem represented @?", "Task": "Whom and what did @ protect?"},
    "eg-963": {"Early relief": "Which royal temple at Abusir shows @ recording the spoils of war?", "Goddess of": "Which three skills did @ preside over?", "Name means": "What does the name @ mean?", "Chief rite": "Which ritual did @ perform with the king when laying out a new building?"},
    "gjp-037": {"Domain": "In what year was the Toyama domain established in the area that is now @?"},
    "gr-085": {"Chief at Pylos": "Which of the @ appears to have been the chief god at Pylos?", "Widely honoured": "Which of the @ was widely honoured under a title meaning ‘the Lady’?", "No sure trace": "Which two later Greek goddesses have no certain identification among the @?"},
    "gr-086": {"Name means": "What does the Mycenaean title @ mean?", "Worshipped at": "Which four palace centres preserve evidence of worship of @?", "Main sanctuary": "Where was the main sanctuary of @ in the kingdom of Pylos?"},
    "gr-884": {"Goddess of": "What did @ personify in Greek myth?", "Partner": "Which partner of @ was also a child she bore alone?", "Children": "Which two groups of divine beings and which monster were children of @?", "In legend": "In one Greek tradition, what role did @ have at Delphi before Apollo?"},
    "gr-885": {"God of": "What did @ personify in Greek myth?", "Mother and wife": "Who was both mother and wife to @ in Greek myth?", "Children": "Which three groups of children did @ father with Gaia?", "Overthrown by": "Who overthrew @, and what tool did he use?"},
    "gr-886": {"Theogony": "Whose poem about the origins of the gods tells of the @ around 700–650 BCE?", "Parents": "Who were the parents of the @?", "Number": "How many @ did Hesiod name, and which was the youngest?", "Fate": "What happened to the defeated @ after their war with the Olympians?"},
    "gr-887": {"Theogony": "Whose poem about the origins of the gods tells how @ seized power?", "Parents": "Who were the parents of @ in Greek myth?", "Won power by": "How did @ overthrow his father Uranus?", "Children": "What did @ do to his first five children, and which child escaped?"},
    "gr-889": {"Theogony": "Whose poem about the origins of the gods tells how @ saved Zeus?", "Husband": "Which brother did @ marry in Greek myth?", "Children": "Which six gods were the children of @ and Cronus?", "Famous trick": "What did @ give Cronus to swallow in place of Zeus?"},
    "gr-890": {"Theogony": "Whose poem about the origins of the gods tells how @ came to power?", "Parents": "Who were the parents of @ in Greek myth?", "Great shrines": "Where were the major sanctuaries of @ that hosted the Olympic Games and an oracle, respectively?"},
    "gr-891": {"Theogony": "Whose poem about the origins of the gods recounts the birth of @?", "Parents": "Who were the parents of @ in Greek myth?", "Great shrines": "Which three centres of worship were especially famous for their sanctuaries of @?"},
    "gr-892": {"Theogony": "Whose poem about the origins of the gods recounts the birth of @?", "Parents": "Who were the parents of @ in Greek myth?", "Great shrines": "Which two sanctuaries of @ were associated with the Isthmian Games and a league of seven communities, respectively?"},
    "gr-893": {"Theogony": "Whose poem about the origins of the gods recounts the birth of @?", "Parents": "Who were the parents of @ in Greek myth?", "Daughter": "Which daughter did @ have with Zeus?", "Chief festivals": "Which two major Greek festivals honoured @?"},
    "gr-894": {"Theogony": "Whose poem about the origins of the gods recounts the birth of @?", "Parents": "Who were the parents of @ in Greek myth?", "Honour": "Which offerings at Greek banquets went to @?"},
    "gr-895": {"Theogony": "Whose poem about the origins of the gods recounts the birth of @?", "Parents": "Who were the parents of @ in Greek myth?", "Wife": "Who was the wife of @ in Greek myth?", "Other names": "What other name for @ referred to the wealth beneath the earth?"},
    "gr-896": {"Panathenaia": "What change to the Panathenaia in honour of @ is traditionally dated to 566 BCE?", "Parthenon": "What was the Parthenon, built between 447 and 432 BCE, in relation to @?", "Goddess of": "Which two pursuits does a Homeric hymn associate with @?", "Parents": "Who were the parents of @, and how was she born?"},
    "gr-897": {"Mantiklos bronze": "What connection did the bronze figure dedicated by Mantiklos have with @?", "Delphi temple": "What happened in 548 BCE to the temple of @ at Delphi built around 600 BCE?", "Parents": "Who were the parents of @ in Greek myth?"},
    "gr-898": {"Ephesus temple": "What happened to the temple of @ at Ephesus in 356 BCE?", "Ephesus temple#2": "How did the people of Ephesus respond after the fire at the temple of @ in 356 BCE?", "Goddess of": "Which three activities or concerns did the Greeks associate with @?", "Parents": "Who were the parents of @ in Greek myth?", "Great shrines": "Which three places were famous for their sanctuaries of @?"},
    "gr-899": {"Acharnae altars": "To which two deities were the altars dedicated at [Acharnae] around 335–325 BCE?", "God of": "What did the Greeks see @ as the god of, and which side of it did he embody?", "Parents": "Who were the parents of @ in Greek myth?", "Children": "Which three children did @ have with Aphrodite?"},
    "gr-900": {"Paphos temple": "On which island was the early temple of @ at Paphos built?", "Goddess of": "Which three qualities did the Greeks associate with @?", "Origin": "How do the accounts of the birth of @ in Hesiod and Homer differ?", "Also called": "Which two names for @ link her to islands where she was worshipped?"},
    "gr-901": {"Athens temple": "What was made for the temple of @ in Athens between 421 and 415 BCE?", "Parents": "Who were the parents of @ according to Homer?", "Parents#2": "Who was the sole parent of @ according to Hesiod?", "Fell to": "Where did @ land after Zeus threw him from Olympus in one Homeric account?", "Famous work": "What did @ make for the son of Thetis in the Iliad?"},
    "gr-902": {"Herms damaged": "Where and over what span of time were the stone figures of @ mutilated in 415 BCE?", "Parents": "Who were the parents of @ in Greek myth?", "Birthplace": "Where was @ born according to the Homeric hymn?", "First deeds": "What two extraordinary deeds did @ perform shortly after his birth?"},
    "gr-903": {"First named": "What kind of records from around 1400–1200 BCE preserve the name of @?", "Parents": "Who were the parents of @ in Greek myth?", "God of": "Which drink, state of mind and performing art did the Greeks associate with @?", "Followers": "Which two groups of followers accompanied @ in Greek myth?"},
    "gr-906": {"Clay plaques": "Where were the clay plaques depicting @ from around 490–450 BCE found?", "Parents": "Who were the parents of @ in Greek myth?", "Husband": "Who carried off @ and became her husband?", "Her year": "How did @ divide the year between the underworld and the other gods in the Homeric hymn?"},
    "gr-908": {"Parents": "Who were the parents of @ according to Hesiod?", "Famous deed": "What did @ steal from Zeus, and for whom?", "Punishment": "How did Zeus punish @ for helping human beings?", "Freed by": "Who freed @, and how?"},
    "gr-915": {"Parents": "Who were the parents of the @ in Hesiod’s account?", "Number": "How many @ did Hesiod name, and how many did some local cults honour?", "Haunts": "Which two mountains and which region were associated with the @?", "Named after them": "Which institution in Alexandria and which modern institutions take their names from the @?"},
    "gr-916": {"Names": "What were the individual names of the three @?", "Parents": "Which two accounts of the parentage of the @ appear in Greek myth?", "Role": "What did the @ assign to each person at birth?", "Altars": "Where did the Greeks set up altars to the @ in the Peloponnese?"},
    "gr-917": {"Eumenides": "Whose play about the @ appeared in Athens in 458 BCE under the title Eumenides?", "Born from": "What gave rise to the @ in Hesiod’s account?", "They punish": "Which offences did the @ punish in Greek myth?", "Late names": "Which three names did later writers give the @?"},
    "gr-959": {"Parents": "Who were the parents of @ in the Odyssey?", "Home": "Where did @ live in the Odyssey?", "Famous deed": "What did @ do to the companions of Odysseus?", "Overcome with": "What helped Odysseus resist the magic of @, and who gave it to him?"},
    "gr-962": {"Father": "Who was the father of @ according to Homer?", "Home": "Where did @ live in the Odyssey?", "Known for": "How long did @ keep Odysseus on her island?", "Offer": "What did @ offer Odysseus if he would stay with her?"},
    "gr-995": {"Reached Athens": "From which sanctuary did the cult of @ reach Athens in 420/419 BCE?", "Parents": "Who fathered @, and which two women are named as his mother in different accounts?", "Learned from": "Who taught @ the art of healing?", "Killed by": "Who killed @, how and for what reason?"},
    "in-052": {"God of": "Which three forces or activities did Vedic poets associate with @?", "God of#2": "What rank did @ hold among the Vedic gods?", "Weapon": "What weapon did @ wield, and what was its Sanskrit name?", "Great deed": "How did @ release the waters in Vedic myth?", "Hymns": "About how many hymns in the Rigveda are devoted to @, and how does that compare with other gods?"},
    "in-053": {"God of": "Which element did @ embody, particularly during Vedic rituals?", "Role": "What role did @ play between worshippers and the gods?", "Hymns": "How many Rigvedic hymns honour @, and where does that place him among the gods?", "Rides": "Which animal does @ ride in later Hindu art?"},
    "in-054": {"God of": "What principle did @ uphold in early Vedic religion?", "God of#2": "Which part of the natural world did @ come to govern in later tradition?", "Weapon": "What did @ use to bind wrongdoers, and how did this change over time?", "Partner": "Which god is often praised alongside @ in Vedic hymns?", "Mother": "Who was the mother of @ and the other Adityas?"},
    "in-055": {"What it was": "What three things did the name @ refer to in Vedic religion?", "Hymns": "How many hymns in the ninth book of the Rigveda are devoted to @?", "Iranian twin": "What is the Iranian counterpart of the Vedic drink @?", "Which plant": "How certain is the identification of the plant used to make @?", "Which plant#2": "Which plant is a leading candidate for the original source of @?"},
    "in-770": {"Devi Mahatmya": "What is the latest century by which the [Devi Mahatmya] is thought to have been composed?"},
    "in-771": {"Copper image": "Where does the copper relief of @ slaying the buffalo demon, dated around 800–1000 CE, come from?"},
    "in-773": {"Public festival": "In which city was the public festival of @ celebrated in 1894?"},
    "ps-565": {"Domain": "In research on @, what do scientists compare across languages by asking people to group different shades?"},
    "ps-619": {"Domain": "In @, what do infants track when a ball rolls behind a screen?", "Domain#2": "In @, which ability lets infants distinguish larger from smaller groups without counting?", "Domain#3": "In @, which domain helps infants represent the layout of their surroundings?"},
    "ps-664": {"Domain": "What aspect of mental life do psychologists study under the term @?"},
    "ps-668": {"Domain": "What kind of judgement do psychologists study when they assess @ through difficult personal dilemmas?"},
    "ps-777": {"Domain": "How broad or narrow can the range of abilities described as @ be?"},
    "rm-127": {"Name means": "What does the name @ mean?", "Altar": "Where in Rome did the altar of @ stand?"},
    "rm-837": {"Goddess of": "Which Roman public work did the goddess @ protect?", "Identified with": "With which Roman goddess was @ identified?", "Shrine": "What shape was the shrine of @, and where did it stand?", "On a coin": "Which Roman moneyer depicted the shrine of @ on a coin in 42 BCE?"},
    "rm-904": {"Domain": "Which four aspects of nature did the Romans believe @ governed?", "Greek match": "Which Greek god did the Romans identify with @?", "Emblems": "Which three emblems did Roman artists associate with @?", "Main temple": "Where was @’s main temple in Rome, and which two goddesses shared it?"},
    "rm-905": {"Domain": "Whom did @ protect, and which two events in their lives were especially under her care?", "Greek match": "Which Greek goddess did the Romans identify with @?", "Sacred days": "Which day of each Roman month was sacred to @?", "Famous temple": "Which temple of @ housed the Roman mint?"},
    "rm-906": {"Realm": "Which three pursuits did the Romans associate with @?", "Greek match": "Which Greek goddess did the Romans identify with @?", "Festival": "What was the name of @’s March festival, and when did it begin?", "Main temple": "On which hill did @ share a temple with two other deities, and who were they?"},
    "rm-907": {"Members": "Which three Roman gods made up the @?", "Older shrine": "On which hill did the @ have an older shrine?", "Copies": "What were local copies of the temple of the @ called, and where were they most common?"},
    "rm-908": {"Early dedication": "Where did a group of companions dedicate a stone to @ in the late 6th century BCE?", "Main temple": "Which temple dedicated to @ stood in the Forum of Augustus, and when was it dedicated?", "Realm": "Which military and agricultural concerns did Romans entrust to @?", "Sons": "Which legendary twin founders of Rome were said to be sons of @?"},
    "rm-909": {"Early temple": "Which Roman landmark stood near the site where work began on a temple of @ in 295 BCE?", "Realm": "What three qualities did the Romans associate with @?", "Greek match": "Which Greek goddess did the Romans identify with @?", "Son": "Which son of @ did the Julii claim as an ancestor?"},
    "rm-910": {"Realm": "What did @ protect in Roman domestic life?", "Greek match": "Which Greek goddess did the Romans identify with @?", "Temple": "What shape was the temple of @, and where did it stand in Rome?", "Priestesses": "Who tended the sacred fire of @ in Rome?"},
    "rm-911": {"God of": "What kinds of entrances and transitions did the Romans associate with @?", "Shown with": "How many faces did @ have in Roman art, and what did he carry?", "Shrine doors": "When did the Romans open the doors of the shrine of @, and when did they close them?", "Named after him": "Which month takes its name from @?"},
    "rm-912": {"God of": "Which agricultural activities did the Romans associate with @?", "Greek match": "Which Greek god did the Romans identify with @?", "Festival": "What festival honoured @, and on what date did it begin?", "Temple": "Where was the temple of @ in Rome, and what public funds did it hold?"},
    "rm-913": {"Shown as": "How did Roman artists usually depict the household @?", "House shrine": "What was the household shrine to the @ called, and where was it often located?", "Festival": "Which festival honoured the @ at crossroads, and when was it held?", "Worshipped with": "Which other household gods did Romans worship alongside the @?"},
    "rm-914": {"For women": "What was the usual name for a Roman woman’s counterpart to a man’s @?", "Honoured with": "What did a Roman man offer to his @ on his birthday?", "In paintings": "How did Roman household paintings usually depict a man’s @?", "The emperor’s": "How did Romans invoke the emperor’s @ when making solemn promises?"},
    "rm-922": {"Also called": "By what other name was the @ known, and where did her cult originate?", "Temple dedicated": "On which Roman hill was the temple of the @ dedicated in 191 BCE?", "Festival": "Which festival honoured the @ in Rome, and in what month was it held?"},
    "ru-026": {"God of": "Which forces of nature did the Slavs believe @ ruled?", "Oaths by him": "In what kind of agreement did the Rus’ swear by @ in 907, 944 and 971 CE?", "Idol raised": "In which city does the chronicle say that an idol of @ was set up in 980 CE?", "Thrown down": "Where was the idol of @ in Kyiv thrown in 988 CE?"},
    "ww2-001": {"Start": "What happened in China on 7 July 1937 at the start of full-scale fighting in Asia during the @?", "In Europe": "Which invasion on 1 September 1939 opened the @ in Europe?", "Europe ends": "What is the common abbreviation for the day that marked victory in Europe in the @?", "End": "Which formal act on 2 September 1945 ended the @?", "Casualties": "What is the estimated total death toll of the @?"},
    "ww2-002": {"Signed": "At what time in the morning was the @ signed at Compiègne?", "Guns silent": "When did firing cease on the Western Front after the signing of the @?", "Ran for": "How long was the initial term of the @, and could it be extended?"},
    "ww2-003": {"Delegations": "How many countries sent delegations to the @?", "Plenary met": "How often did the full @ meet in plenary session?", "Treaties": "How many main peace treaties followed the @, and which came first and last?"},
    "ww2-004": {"Signed": "In which town did the Allies and Germany sign the peace treaty in the Hall of Mirrors on 28 June 1919?", "Length": "How many articles and parts made up the @?", "German army": "What restriction did the @ impose on the size of the German army?"},
    "ww2-005": {"Place in treaty": "Where in the Treaty of Versailles was the clause assigning Germany responsibility for wartime loss and damage?"},
    "ww2-006": {"Sum fixed": "What sum did the commission set for German @ on 28 April 1921?", "Today's value": "What modern dollar equivalent does one estimate give for the 132 billion gold marks assessed as German @?", "Annuity": "How did the London schedule combine a fixed payment and an export levy for German @?"},
    "ww2-007": {"Created": "Which peace treaty provided for the creation of the @?", "Land lost": "How much territory did Germany lose in Europe under the settlement that created the @?", "People lost": "How many people lived in all the European territories Germany lost under the settlement that created the @?", "Saar": "Who received responsibility for the Saar under the settlement that created the @, and for how long?"},
    "ww2-008": {"Empires ended": "How many imperial regimes collapsed or were collapsing by 1918 as the @ emerged?", "New states": "How many new @ emerged in central and eastern Europe after the First World War?", "Hungary lost": "What share of its population did Hungary lose in the settlement that created the @?", "Poland": "How did the 1921 census describe the ethnic Polish share of Poland, one of the @?"},
    "ww2-009": {"Signed": "Which palace hosted the signing of the peace treaty that set Hungary’s borders in June 1920?", "Ratified": "Which defeated country ratified the @ on 15 November 1920?", "Hungary kept": "How much of its former territory did Hungary retain under the @?", "Army capped": "What was the maximum size of the Hungarian army under the @?"},
    "ww2-010": {"Signed": "Which Swiss city hosted the signing of the peace treaty with Turkey on 24 July 1923?", "Talks": "On what day and month in 1922 did the talks leading to the @ open?", "Talks#2": "How many rounds of talks produced the @?", "Capitulations": "What happened to the capitulations under the @, and which article addressed them?", "Republic": "The Turkish republic was _ on 29 October 1923 after the signing of the @."},
    "ww2-011": {"Covenant": "Which article established the @ system and when was the Covenant signed?", "Commission": "Where did the Permanent Mandates Commission meet for the first time in 1921 to supervise the @ system?", "Classes": "How many classes of @ existed, and how were they designated?", "Independent": "Which territory under a British @ became independent in 1932?", "Independent#2": "Which territory under a French @ declared independence in 1943?"},
    "ww2-012": {"First Assembly": "Where did the first Assembly of the @ meet in November 1920?", "Covenant": "How many articles did the Covenant of the @ contain, and where did it appear in the Treaty of Versailles?", "Members": "How many states belonged to the @ over its lifetime, and how many at its peak?"},
    "ww2-014": {"Army beaten": "Which military action beginning in July 1918 contradicted the later @ about Germany’s defeat?", "Armistice sought": "Who sought an armistice in October 1918 despite the later @ blaming civilians for the defeat?", "Hindenburg": "Paul von Hindenburg _ before a parliamentary inquiry on 18 November 1919, lending authority to the @.", "Hitler appointed": "Which president who promoted the @ appointed Hitler chancellor in 1933?"},
    "ww2-015": {"Proclaimed": "In which city was the republic later called the @ proclaimed?", "Constitution": "The constitution of the @ was _ by President Ebert on 11 August 1919.", "Governments": "How many governments did the @ have, and over how many years?", "Ended": "What appointment on 30 January 1933 marked the end of the @?"},
    "ww2-016": {"Republic": "During the @ a republic was _ in Berlin on 9 November 1918.", "Berlin fighting": "What was the death toll of the March 1919 fighting in Berlin during the @?"},
    "ww2-017": {"Ehrhardt brigade": "What happened to the Ehrhardt brigade on 29 February 1920 just before the @?", "Putsch began": "In which city did the @ begin on 13 March 1920?", "Collapsed": "How soon after it began did the @ collapse?", "Rathenau shot": "In which city was Rathenau assassinated in 1922 by members of a group formed by veterans of the @?"},
    "ww2-018": {"Troops entered": "How many French divisions entered the region at the start of the @?", "Expelled": "How many people did the occupying authorities expel during the @?", "Resistance ended": "Which German chancellor ended passive resistance during the @?", "Troops left": "Under which reparations plan did troops withdraw in 1925 to end the @?"},
    "ww2-019": {"Highest note": "What was the face value of the largest banknote issued during @?", "Real wages": "How low did real wages fall relative to prewar wages during @?", "Rentenmark": "At what ratio did the Rentenmark replace paper marks at the end of @?", "Reichsmark": "Which reparations plan accompanied the introduction of the Reichsmark after @?"},
    "ww2-020": {"Report": "Which group presented the report on German reparations on 9 April 1924?", "Ratified": "Which conference ratified the @ in August 1924?", "Annual payment": "How did annual German reparations payments rise under the @?", "Replaced": "What replaced the @ in 1930?"},
    "ww2-021": {"Conference": "The conference that negotiated the @ _ on 5 October 1925.", "Conference#2": "In which Swiss town did the negotiations on Germany’s western borders open in October 1925?", "Treaties": "The negotiations for the @ were _ on 16 October 1925 before the formal signing in London.", "League entry": "What change in League of Nations membership followed the @ in September 1926?", "Broken": "Which German action in March 1936 violated the @?"},
    "ww2-022": {"Briand’s letter": "To whom did Briand address the proposal that led to the @?", "Signed": "In which city was the @ signed in August 1928?", "Signatories": "How many states signed the @ initially, and how many had joined by 1929?", "First test": "What event in 1931 provided the first major test of the @?"},
    "ww2-023": {"Recovery": "How did German output change during the economic recovery of the @?", "Insurance law": "How much support could a worker receive under the 1927 insurance law of the @?", "Unemployed": "How many unemployed people did the insurance scheme of the @ anticipate, and how many were there by 1930?", "Coalition broke": "What dispute broke up Germany’s coalition in March 1930 after the @?"},
    "ww2-024": {"Conference": "Roughly how many countries attended the international economic conference in Italy in April 1922?", "United States": "How did the United States respond to its invitation to the @?", "Rapallo": "Which two states signed the Rapallo treaty during the @?", "US recognition": "How long after the Bolshevik revolution did the US recognise the Soviet Union, having stayed away from the @?"},
    "ww2-025": {"Signed": "In which Italian town did Germany and Soviet Russia sign their agreement of 16 April 1922?", "Disposed of": "Which provision of the Versailles treaty concerning Russian claims did the @ address?", "Rathenau shot": "How soon after signing the @ was Walther Rathenau assassinated?", "Berlin Treaty": "What commitment did the Berlin Treaty add to the relationship established by the @?"},
    "ww2-026": {"Five-Power ratio": "What capital-ship ratio did the @ set for the United States, Britain and Japan, in that order?", "US released": "Following which Japanese attack in 1932 did Washington question its obligations under the @ treaties?", "Limits expired": "What happened in 1930 to the limits negotiated at the @?"},
    "ww2-027": {"Conference": "The @ _ in Geneva on 2 February 1932.", "Conference#2": "Which city hosted the @ that began in February 1932?", "Hoover plan": "What effect did Hoover’s proposal of 22 June 1932 have on the @?", "Germany left": "What other organisation did Germany quit when it left the @ in October 1933?", "Final phase": "What issue occupied the last phase of the @ in 1934?"},
    "ww2-028": {"Land occupied": "In which half of 1919 did land occupations spread during the @?"},
    "ww2-029": {"Wilson’s appeal": "To whom did Wilson appeal directly in April 1919 amid Italian claims of a @?", "Fiume seized": "Which Italian nationalist seized Fiume in protest against a supposed @?", "Fiume settled": "What status did the Fiume settlement establish after protests over Italy’s supposed @?"},
    "ww2-030": {"Article 156": "How did Article 156 of the Treaty of Versailles dispose of German rights in the settlement of the @?", "May Fourth": "How did the May Fourth movement respond to the handling of the @?", "Jinan": "How did the Japanese population of Jinan change over the First World War as the @ developed?", "Returned": "After which international conference did Japan agree to return the leased territory at issue in the @?"},
    "ww2-031": {"Draft reported": "Was the first draft of the League Covenant presented with or without Japan’s @?", "Second try": "What support did the revised @ receive in the vote of 11 April 1919?", "Plenary": "How did Japan respond at the plenary session to the rejection of the @?", "US exclusion": "What restriction did the United States impose in 1924 after opposing Japan’s @?"},
    "ww2-032": {"Reparations": "The German reparations bill was _ in 1921 as countries struggled to restore the @.", "Reparations#2": "What reparations bill did Germany face in 1921 amid efforts to return to the @?", "Allied war debts": "How much did the Allies owe the United States after the war as governments tried to restore the @?", "Britain off gold": "Which country followed Britain off the @ in 1933?", "Defaults": "Which European borrowers had defaulted on their American war debts by mid-1933 during the collapse of the @?"},
    "ww2-033": {"Black Monday": "How did the Dow change on Black Monday during the @?", "Black Tuesday": "How did the Dow change on Black Tuesday during the @?"},
    "ww2-034": {"Began": "In which country did the downturn of August 1929 that became the @ begin?", "Money supply": "How did the US money supply change from autumn 1930 to 1933 during the @?", "Bottom": "What national banking measure did Roosevelt take in March 1933 during the @?", "World trade": "How much did the value of world trade change from 1929 to 1934 during the @?"},
    "ww2-035": {"Müller falls": "What kind of government fell with Müller before the turn to rule by decree under @?", "Brüning named": "Which president appointed Brüning to govern with the help of @?", "Unemployed": "How did unemployment in Germany change by 1933 during the turn to emergency decrees under @?", "Hitler named": "Hindenburg expected Hitler to continue _ of governing by presidential decree under @."},
    "ww2-036": {"Mussolini named": "Which king appointed Mussolini prime minister as @ came to power in Italy?", "One-party state": "How long did it take Italian @ to establish a one-party state after 1922?", "Doctrine": "The official doctrine of @ was _ in 1932 under the Italian dictator’s name.", "Doctrine#2": "Under whose name did the official doctrine of Italian @ appear in 1932?", "Racial laws": "What external influence contributed to the racial laws introduced under Italian @ in 1938?"},
    "ww2-038": {"Columns move": "At what time of day did the Fascist columns begin moving on 27–28 October during the @?", "Marchers": "Approximately how many people took part in the @?", "Appointed": "Whom did King Victor Emmanuel III appoint prime minister after the @?"},
    "ww2-039": {"Public security": "What type of measure brought together public security rules under the @ in 1926?", "Special Tribunal": "What was the Special Tribunal already doing by 1927 under the @?"},
    "ww2-040": {"Council": "How did the authority of the National Council of Corporations change in 1930 and 1932 under Italy’s @?"},
    "ww2-041": {"Official film": "Which film of the March on Rome promoted the cult of the @ in 1922?", "German life": "Which city saw the publication of a German biography of the @ in 1924?", "Empire": "The Italian empire celebrated by the cult of the @ was _ in 1936."},
    "ww2-045": {"Founded": "Where was the German Workers’ Party, the predecessor of the @, founded?", "Militia": "What was the name of the paramilitary wing of the @ established in 1921?", "Refounded": "What had to end before Hitler could reconstitute the @ in 1925?"},
    "ww2-046": {"Trial": "Where did Hitler stand trial for treason after the @?", "Sentence": "What sentence did Hitler receive after the @, and how much of it did he serve?"},
    "ww2-047": {"Begun": "Where did Hitler begin writing @ in 1924?", "Published": "In which year did the second volume of @ appear?", "Published#2": "Which volume of @ was published in 1925?", "Published#3": "Which volume of @ was published in 1926?", "Printed": "How many copies of @ had been printed by 1944?", "Copyright": "When did the German copyright on @ expire?"},
    "ww2-048": {"Idea": "What strand of nationalism influenced the idea of a German @ before the First World War?", "Programme": "How did the Nazi programme of 1920 determine membership of the @?", "Ranking": "How did Nazi ideology classify people when defining the @?"},
    "ww2-049": {"Older hatred": "How far back did hostility towards Jews predate modern @?"},
    "ww2-050": {"Coined": "Who coined the German term @ in 1901?", "In the east": "Which German advance in 1918 foreshadowed territorial ambitions associated with @?"},
    "ww2-051": {"Programme": "What criterion did the Nazi Party use in its 1920 programme to exclude Jews in line with its belief in a supposed @?", "Doctrine": "How did the Nazis use invented traits in their doctrine of an @?", "Consequence": "What consequences did the Nazi belief in a supposed @ have for those excluded?"},
    "ww2-052": {"Nazi share": "What share of the vote did the Nazis win in the @?", "Largest party": "What share did the Nazis win in July 1932 after their breakthrough in the @?"},
    "ww2-053": {"Coup": "What happened to Prussia’s government in the @?", "Commissioner": "Who became commissioner for Prussia during the @, and from what date?", "Basis": "What constitutional provision did Papen invoke during the @?"},
    "ww2-054": {"By": "Who appointed Hitler chancellor at the start of the @?", "Transformed": "How quickly did the @ turn Germany into a one-party state?"},
    "ww2-055": {"Suspended": "What did the emergency decree after the @ suspend?", "Election": "What share of the vote did the Nazi Party win in the election after the @?"},
    "ww2-056": {"Effect": "What legislative power did the @ give Hitler’s cabinet?", "Elected under": "The Reichstag that passed the @ had been elected under _ of 28 February 1933."},
    "ww2-057": {"Instrument": "Which law of March 1933 gave the Nazis a legislative instrument for @?", "Civil service": "The civil service was _ under the law of 7 April 1933 as part of @.", "Unions": "The independent trade unions were _ in May 1933 as part of @."},
    "ww2-058": {"Wages set by": "Who fixed wages after the creation of the @?", "Led by": "Who led the @ from 1933?"},
    "ww2-059": {"Killed": "Whom did Hitler have killed during the @ among the SA leadership?", "Aftermath": "How did the @ affect SS influence over the German police?"},
    "ww2-060": {"Offices merged": "Which titles did Hitler combine after Hindenburg’s death to implement the @?", "Army oath": "How did the new army oath embody the @?"},
    "ww2-061": {"Founded": "In what capacity did the @ originally serve Hitler?", "Himmler": "What was Himmler’s title in the @ from January 1929?", "Independent": "The @ became independent of the SA _ of June 1934."},
    "ww2-062": {"Centralised": "The @ had been centralised by _ of 1936.", "Security Police": "Who led the Security Police when it incorporated the @ in 1936?", "Power": "What power allowed the @ to detain people without judicial review?"},
    "ww2-063": {"Capacity": "How many prisoners was the early Nazi @ at Dachau designed to hold?", "Regulations": "Who issued the disciplinary regulations for the Dachau @ in October 1933?"},
    "ww2-064": {"Minister": "Who headed the ministry for @ from 1933 to 1945?", "Chief instrument": "What mass medium and device were central to the spread of @ in German homes?", "Timed before": "What measures in 1935 did a campaign of antisemitic @ prepare the public to accept?"},
    "ww2-066": {"Towns involved": "In how many university towns did Nazi @ take place in May 1933?", "Organised by": "Who organised the main wave of Nazi @ in 1933?"},
    "ww2-067": {"Restrictions": "How many restrictions had Nazi authorities imposed on Jews by 1939 after introducing the @?", "Redefined": "Which laws revised the ancestry criteria of the @ in 1935?"},
    "ww2-068": {"Laws": "What subjects did the two @ address?", "Definition": "What type of measure issued on 14 November 1935 defined Jewish ancestry under the @?", "A Jew": "How many Jewish grandparents normally led the Nazi authorities to classify a person as Jewish under the @?"},
    "ww2-069": {"Synagogues burnt": "How many synagogues were burned during @?", "Men imprisoned": "About how many Jewish men were imprisoned during @?", "Fine": "What collective fine did the Nazis impose on German Jews after @?"},
    "ww2-070": {"Countries": "How many countries sent delegates to the @?", "Emigrated by 1938": "How many Jews had emigrated from Germany by the year of the @?", "Offered refuge": "Which country offered to accept a large number of refugees at the @?"},
    "ww2-071": {"Sailed": "From which port did the @ sail in May 1939?", "Passengers": "How many passengers left Hamburg aboard the @?", "Refused by": "Which two countries refused most passengers on the @ entry before the ship returned to Europe?"},
    "ww2-072": {"Killed at six centres": "How many disabled patients did Nazi authorities record killing at the six gassing centres of @?"},
    "ww2-073": {"Rewritten": "The Nazis rewrote @ in 1935 in _ to expand the range of acts punishable by law.", "Arrests": "Approximately how many men did Nazi authorities arrest under @ and related provisions?", "Convictions": "What share of those arrested under @ and related provisions were convicted?"},
    "ww2-074": {"Pastors arrested": "How many pastors did the German authorities arrest in March 1935 after protests by the @?"},
    "ww2-077": {"Directed by": "Who directed Hitler’s @?", "Deadline": "How much time did Hitler allow to prepare Germany for war under the programme announced in 1936?"},
    "ww2-078": {"Open to": "Whom did the Nazis promise to include in their ideal of a @ regardless of social class?", "Closed to": "Which groups did the Nazis explicitly exclude from their @ on racial grounds?", "Cost": "What freedom of association did Germans lose as Nazi organisations imposed the @?"},
    "ww2-079": {"Founded": "Where was the @ founded in July 1926?", "Members": "How many members did the @ have in January 1933?", "Peak": "How many members did the @ have by 1940?"},
    "ww2-080": {"Youth service": "Nazi legislation made youth service _ in 1936, increasing the pressure on groups such as the @.", "Confessing protest": "What was the result for pastors of the 1935 church protest, another example of dissent alongside the @?"},
    "ww2-085": {"Serving-officer ministers": "When did Japan reinstate the requirement that the army minister be a serving officer of the @?", "Serving-officer ministers#2": "The rule requiring a serving officer of the @ as army minister was _ in 1936."},
    "ww2-087": {"Place": "Where did the railway explosion of 18 September 1931 occur?", "Reported by": "Which body investigated the @ and reported in 1932?"},
    "ww2-088": {"Garrison": "How large was the @ garrison in Manchuria in 1931?"},
    "ww2-089": {"Regent": "Who served as the first regent of @?"},
    "ww2-095": {"Place": "Where did the @ occur in July 1937?"},
    "ww2-098": {"Worst period": "During which part of the occupation did the worst violence of the @ occur?", "Tribunal estimate": "What death toll did the Tokyo tribunal estimate for the @ in the city and surrounding area?"},
    "ww2-103": {"Term": "How long was the original term of the @?"},
    "ww2-104": {"Term": "How long was the initial term of the @?"},
    "ww2-112": {"Volunteers": "How many foreign volunteers served with the @ in Spain?"},
    "ww2-117": {"Area": "How much territory did Germany acquire in the @ under the Munich settlement?"},
    "ww2-120": {"Impressions": "How many impressions had @ gone through by November 1940?", "Named": "How many supporters of appeasement did the authors of @ single out?"},
    "ww2-127": {"Term": "How long was the original term of the @ intended to be?"},
    "ww2-137": {"Panzer divisions": "How many formations of the type known as a @ did Germany have in October 1937?", "In Poland": "How many formations of the type known as a @ did Germany deploy in Poland in September 1939?"},
    "ww2-141": {"Attack": "What was the scheduled start time of the German attack on Poland under @ on 1 September 1939?"},
    "ww2-146": {"Crossing": "At what time did the Red Army cross the frontier on 17 September 1939 in the @?"},
    "ww2-147": {"Signed": "Where was the @ signed on 28 September 1939?", "Amends": "The @ revised the secret _ attached to the non-aggression pact of 23 August 1939."},
    "ww2-148": {"British note": "When did Britain deliver its ultimatum to Germany on 3 September 1939 before its @?", "Britain at war": "At what time did Britain’s @ against Germany take effect on 3 September 1939?", "France at war": "At what time did France’s @ against Germany take effect on 3 September 1939?"},
    "ww2-151": {"Districts": "How many districts did the @ have at first, and what changed in 1941?"},
    "ww2-152": {"Deported": "How many academics were deported after @, and to which camp?", "Died": "How many of the academics detained during @ died as a result?"},
    "ww2-156": {"Waves": "How many waves of deportations did the @ carry out in occupied eastern Poland by mid-1941?"},
    "ww2-160": {"Fighting ends": "At what time on 13 March 1940 did the fighting in Finland cease under the @?"},
    "ww2-167": {"Vote": "What was the result of the Commons vote at the end of the @?"},
    "ww2-168": {"Prime Minister": "When did @ serve his second term as British prime minister?"},
    "ww2-184": {"Bombed": "At roughly what time did the bombs fall during the @ on 14 May 1940?"},
    "ww2-196": {"Peak strength": "How many people served in the forces of @ by 1943 before the merger with other French forces?"},
    "ww2-319": {"Covered to": "The first @ covered deliveries of Allied supplies to the Soviet Union through the _."},
    "ww2-362": {"Breakout": "At what time of day did the German garrison attempt to break out of the @ at Ternopol on 15 April 1944?"},
    "ww2-363": {"Valkyrie issued": "At about what time did the officers behind the @ issue the Valkyrie orders in Berlin?", "Leaders shot": "At what time of day were the leaders of the @ shot in Berlin?"},
    "ww2-383": {"Depth": "How far below ground was the @ in Berlin?"},
    "ww2-387": {"Fighting to end": "What time in Central European Time did the @ specify for the cessation of fighting on 8 May 1945?"},
    "ww2-406": {"Founding": "The city now called @ was founded _ around 316 BCE."},
    "ww2-421": {"First station": "In which city did the Japanese military establish an early station for the exploitation of [comfort women] in 1932?", "Ministry count": "How many facilities did the Japanese ministry count in September 1942 in the system that exploited [comfort women]?"},
    "ww2-430": {"Decree": "The decree introducing the @ was issued on 3 November 1935 and became _ that year.", "Replaced": "Which currency replaced the @ in August 1948?"},
    "ww2-447": {"Southern Army": "Japan’s Southern Army was _ on 6 November 1941 to carry out the @.", "Planned span": "How long did Japanese planners expect the @ to take?"},
    "ww2-460": {"Size": "How much ground did the original @ complex occupy?"},
    "ww2-471": {"Revived": "At which conference did Admiral King revive the central Pacific route proposed in @?"},
    "ww2-472": {"Rabaul bypassed": "At which conference did the Allies decide to bypass Rabaul as part of their strategy of [leapfrogging]?"},
    "ww2-491": {"Prize": "Which award did Joe Rosenthal receive for @ in 1945?", "Memorial": "The memorial inspired by @ was _ on 10 November 1954."},
    "ww2-495": {"Fire raid": "American bombers carried out @ on the _ of 9–10 March 1945."},
    "ww2-513": {"Sick per wounded": "How many sick soldiers per wounded soldier entered hospital in Burma in 1943 before wider use of [mepacrine]?", "Sick per wounded#2": "How many sick soldiers per wounded soldier were recorded in Burma by 1945 as [mepacrine] use spread?"},
    "ww2-543": {"At outbreak": "How large was Germany’s @ fleet in September 1939?", "Commissioned": "How many boats did Germany commission for its @ fleet during the war?"},
    "ww2-545": {"Called off": "In which ocean region did Admiral Dönitz suspend @ attacks on the main convoy routes in May 1943?"},
    "ww2-549": {"Hedgehog ready": "The Hedgehog weapon for [anti-submarine warfare] was ready by the _."},
    "ww2-559": {"US conversions": "What ships did the United States convert into [auxiliary cruisers] in 1898 and for which conflict?", "Atlantis sails": "Which port did the German [auxiliary cruiser] Atlantis leave on 11 March 1940?", "First cruise": "Which German [auxiliary cruiser] began its first operational cruise on 31 March 1940?"},
    "ww2-623": {"Aircraft on D-Day": "How many operational German aircraft remained in France on D-Day as the [defence of the Reich] absorbed fighter strength?"},
    "ww2-632": {"D-Day strength": "How strong was the @ at the time of the Normandy landings?"},
    "ww2-636": {"Fake main blow": "In which week of July 1944 did @ suggest the main attack on the Pas-de-Calais would occur?"},
    "ww2-664": {"Liable": "The French @ law initially applied to _ between 1920 and 1922."},
    "ww2-722": {"Casualties": "What was the estimated death toll during the @ and its immediate aftermath?", "Result": "How many prisoners escaped in the @?"},
    "ww2-727": {"Awarded by 2024": "How many individuals had Yad Vashem recognised as @ by 1 January 2024?"},
    "ww2-735": {"In 1933": "What was the estimated population of @ in 1933?", "Eve of war": "How large were the two biggest national populations of @ on the eve of war?"},
    "ww2-755": {"Peak population": "How many prisoners were held in the @ complex at its peak in summer 1944?", "Deaths": "How many people died in the @ complex over the course of its operation?"},
    "ww2-831": {"Over 7.5 million": "The number of foreign workers known as @ in Germany had passed 7.5 million by the _."},
    "ww2-859": {"Floor area": "What was the floor area of the @ bomber plant?"},
    "ww2-872": {"US Liberty Loan": "What happened on 28 April 1917 in the first American Liberty Loan [war bond] drive?", "US war bond name": "Which American savings bonds did the government market under the name @ from 1942 to 1945?", "Original term": "What was the original maturity period of the American Series E @?"},
    "ww2-884": {"In production": "The British anti-submarine weapon @ was in production by the _."},
    "ww2-912": {"Yield estimate": "What was the estimated explosive yield of the @ in tons of TNT?"},
    "ww2-926": {"Atlantic Star": "On which day and month in 1939 did the qualifying period for the Atlantic Star begin for the @?"},
    "ww2-938": {"Dropped": "At what local time did the atomic bomb @ explode over Hiroshima on 6 August 1945?"},
    "ww2-939": {"Dropped": "At what local time did the atomic bomb @ explode over Nagasaki on 9 August 1945?"},
    "ww2-947": {"Broadcast": "At what time of day did Japanese radio transmit the @ on 15 August 1945?"},
    "ww2-994": {"Size": "What area does the @ occupy on the National Mall?"},
    "ww2-996": {"Episodes": "How many episodes made up the British documentary series The @?"},
    "bio-801": {"Layers formed": "Which three cell layers are present in most animals, including humans, once @ is complete?", "Human timing": "How long into human development does @ take place, turning a two-layered disc into a three-layered one?", "Inward route": "Through which midline structure do cells of a chick or mouse embryo pass inwards during @?", "Future gut": "In a frog embryo, what is the name of the new cavity opened up by @ that later becomes the digestive tract?"},
    "bio-802": {"What changes": "Most cells of one body share the same DNA, so what comes to differ between them during @?", "Gene controllers": "Which proteins drive @ by binding to DNA and promoting or blocking the copying of particular genes?", "Starting cells": "What name is given to the unspecialised cells that can keep dividing and still supply new cells for @?", "Muscle switch": "Which single protein can push a fibroblast of connective tissue into becoming muscle, overriding its earlier @?"},
    "bio-803": {"Outcome": "Cell differentiation produces specialised cell types, but what does @ produce?", "Folding example": "Which forerunner of the brain and spinal cord takes shape by @ when a flat plate of cells rolls up?", "Freeing fingers": "What removes the tissue between the developing digits of a hand during @?", "Chemical theory": "Which British mathematician proposed that reacting and diffusing chemicals could create the patterns behind @?"},
    "bio-804": {"Butterfly stage": "Which stage lies between caterpillar and adult butterfly during complete @?", "Frog trigger": "Which chemical messenger must be present before a tadpole can begin @?", "New adult parts": "Inside an insect pupa, from which clusters of cells set aside in the embryo do new body structures grow during complete @?", "Exception": "Which Mexican salamander normally keeps its gills and breeds without ever going through @?"},
    "bio-805": {"Main benefit": "What does @ do for the young that allows it to evolve despite its cost to the adults?", "Typical brood": "Compared with animals that abandon their eggs, how many young do species with extensive @ usually produce?", "Devoted fathers": "In which Antarctic birds does @ require males to fast for about 65 days while they warm an egg?", "Birds that cheat": "Which birds avoid the work of @ by laying their eggs in the nests of other species?"},
    "bio-806": {"Central question": "Which two features of living things, where they occur and how many there are, does @ set out to explain?", "Nonliving side": "What does @ call the nonliving parts of the surroundings, such as air, water and soil?", "First defined by": "Which 19th-century German biologist coined the word @ and gave the science its original definition?", "Widest level": "Which larger unit completes the four general levels of study in @, after individual organisms, populations and communities?"},
    "bio-807": {"Members share": "What three things must individuals have in common to count as one @?", "Gains come from": "Which two processes add individuals to a @?", "Losses come from": "Which two processes take individuals away from a @?", "Linked group": "What is the name for a network of scattered groups connected by migrants, when each group is a @ in its own right?"},
    "bio-808": {"Calculation": "Once the organisms have been counted, how is @ worked out?", "Body size trend": "Across Australian mammals and many other animals, how does @ typically relate to body size?", "Plant sampling": "What is the marked-out square that ecologists place on the ground to estimate the @ of plants?", "World average": "Roughly what was the human @ of the world’s land in 2026?"},
    "bio-809": {"Rate r equals": "When nobody moves in or out, how is the per-head rate of @ calculated?", "Movement": "Besides births and deaths, which balance between arrivals and departures affects @?", "Ceiling": "What is the name for the highest rate of @ that a species could reach under ideal conditions?", "Human peak rate": "How fast was worldwide human @ when its annual rate reached the highest level on record?"},
    "bio-810": {"Curve": "What shape does a graph of numbers against time take during @?", "What is constant": "Although more individuals are added each time, which rate remains steady during @?", "Needed setting": "What must the surroundings provide for a wild or laboratory population to keep up @?", "Seasonal version": "What is the equivalent of @ called in deer and other species that breed in yearly pulses?"},
    "bio-811": {"Curve": "What shape does a graph of numbers against time take in @?", "Fastest at": "In the basic model of @, at what size does a population add individuals most rapidly?", "Crowding effect": "How does a rising density alter the rate of increase per head under @?", "Devised by": "Which 19th-century mathematician, interested in how resources limit human numbers, first published the equation for @?"},
    "bio-812": {"Symbol": "Which letter stands for the @ in equations of population growth?", "Balance reached": "What is true of the birth and death rates when a population without migration is steady at the @?", "Going above it": "What is it called when a population temporarily exceeds the @?", "Harm from excess": "What may happen to the surroundings if animals remain above the @, leaving less food for later generations?"},
    "bio-813": {"Opposes": "What name is given to the maximum rate of increase that @ prevents a population from reaching?", "Curve it gives": "What shape does a growth curve take once @ has slowed it and made it level off?", "Growth stops at": "At which population level does @ bring births and deaths into balance?", "Dramatic case": "Which herd in the Bering Sea rose from 29 animals to about 6,000 before @ in the form of bare pasture and deep snow destroyed it?"},
    "bio-814": {"Young deer": "According to research in the Scottish Highlands, how did @ show itself among calves and other juveniles of the red deer?", "Crowded mice": "How do stress hormones alter the sexual development of white-footed mice in a case of @?", "Unrelated cause": "What sort of event threatens individuals equally at any population size, and so falls outside @?", "Reverse pattern": "What is the name for the kind of @ in which individuals do worse when they are scarce?"},
    "bio-815": {"Divided up": "What resource does a @ share out between growth, survival and breeding?", "Breeding once": "What is the term for a @ in which an animal, like the Chinook salmon, spawns a single time and then dies?", "Older scheme": "Which influential but oversimplified theory placed each @ on a scale from many small young to few well-tended ones?", "Evolved quickly": "Which small fish evolved a slower @ within about 20 generations of being moved away from predators?"},
    "bio-816": {"Usual start": "How many newborns does a @ conventionally begin with?", "Type I example": "Which wild mountain animals of North America give a @ that stays high until old age?", "Type II risk": "How does the chance of dying behave when a @ plotted on a logarithmic scale is a straight, sloping line?", "Type III loss": "What happens to the offspring of a cod or an oak to make its @ fall almost at once?"},
    "bio-817": {"Usual diagram": "What kind of chart, often triangular, displays the @ of a population?", "Wide base means": "What does an @ with a very large share of children suggest about the future of a population?", "Growth built in": "What is the name for growth that continues because a young @ holds so many future parents?", "Lost to fishing": "Which part of the @ do fishing fleets tend to strip from cod stocks?"},
    "bio-818": {"Symbol": "Which capital letter stands for @ in the equations of ecology?", "A full count": "What is the term for finding the @ by counting every single individual?", "Penguin evidence": "What did surveyors on Signy Island count to follow the @ of gentoos and chinstraps?", "Risk when small": "Which fate becomes more likely when @ is so low that mates are scarce and one flood can strike every member?"},
    "bio-819": {"Worked answer": "In a @ study, 80 deer are tagged and 20 of the next 100 caught bear tags; how large is the herd?", "Simplest version": "By what double-barrelled name is the basic form of @, with one marking and one later catch, known?", "Key assumption": "What term describes a group with no births, deaths or movement between samples, as basic @ requires?", "Trap-shy animals": "How is the result of @ distorted if tagged animals learn to keep away from traps?"},
    "bio-820": {"Suits": "Which kinds of organism can be counted reliably inside a @ because they will not run or fly out of it?", "Placed": "How should each @ be positioned in a uniform meadow to avoid bias?", "Redwood plot": "How large an area might a @ need to enclose when giant redwoods are being counted?", "Laid along": "Along what kind of sampling line is a @ set at intervals to show change up a shore?"},
    "bio-821": {"Classic pair": "Which two mammals of North America’s northern forests provide the best-known @?", "Hare peaks": "How often do snowshoe hare numbers reach a high point in their famous @?", "Who lags": "Which partner in a @ reaches its peak later than the other?", "Classic model": "Which pair of equations, named after two mathematicians, generates a @ from hunting and breeding alone?"},
    "bio-822": {"Rivals": "Between which individuals, in contrast to rivalry between species, does @ take place?", "Worst when": "At what stage of a population’s growth is @ most severe?", "Dense trees": "What do foresters call the deaths of shaded trees through @ in a crowded stand?", "Squirrel contest": "What do red squirrels defend, leaving some females on poor ground, in a case of @?"},
    "bio-823": {"Main cause": "Which change, brought by clean water, vaccines and antibiotics, set off rapid @?", "Fastest rate": "How high did the annual rate of @ climb in the early 1960s before it began to fall?", "World total": "Roughly how many people had @ produced by the time of the United Nations estimates for 2024?", "Expected peak": "At roughly what total does the United Nations expect @ to stop, in the later part of this century?"},
    "bio-824": {"Falls first": "Which of the two vital rates drops earliest in a @?", "Falls later": "Which vital rate stays high for a time and so causes rapid growth during a @?", "Middle stage": "What happens to the number of people while the two rates are far apart in a @?", "Steady fertility": "What average fertility keeps numbers steady in the long run once a @ is complete?"},
    "bio-825": {"Main result": "What does a @ set out to estimate about a population over a chosen period?", "Common software": "Which computer program, named like a whirlpool, is widely used to run a @?", "Puaiohi finding": "What action did a @ favour as the best help for a rare thrush on Kauai?", "Best used for": "For what purpose is a @ more trustworthy than for forecasting an exact date of extinction?"},
    "bio-826": {"Made up of": "What does an @ consist of, given that a population contains just one kind of organism?", "Species count": "What term do ecologists use for the simple number of species living in an @?", "Feeding links": "What kind of diagram shows who eats whom within an @?", "Clements’s view": "To what did Frederic Clements liken an @, believing its members worked together like the parts of one body?"},
    "bio-827": {"Koala’s": "What kind of woodland is the @ of the koala, giving it both leaves to eat and safety in the branches?", "Small patch": "What is the term for a small patch with its own conditions inside a @, such as the damp, dark part of a cave?", "Between tides": "Which coastal @ is covered by the sea at high water and left exposed to air and sun at low water?", "Land farmed": "Roughly what share of the world’s habitable land, much of it once @ for wild species, is now used for agriculture?"},
    "bio-828": {"Specialist": "Which Australian marsupial has a narrow @, feeding on the leaves of eucalyptus trees?", "Generalist": "Which North American mammal has a broad @, eating anything from acorns and crayfish to household rubbish?", "Without rivals": "What is the name for the version of an @ that a species could fill if it had no competitors or predators?", "Actually filled": "What is the name for the part of an @ that a species really fills once its rivals and enemies are present?"},
    "bio-829": {"Test organism": "Which genus of single-celled organisms, grown in laboratory cultures, gave the classic demonstration of the @?", "Loser’s fate": "What does the @ predict will happen to the weaker of two species with identical needs in one unchanging place?", "Plankton puzzle": "What is the puzzle called in which dozens of tiny drifting species share a few resources, in apparent defiance of the @?", "Way round it": "By what arrangement can similar species escape the @, each using food or space in its own way?"},
    "bio-830": {"Bumblebees’ cue": "Which feature of flowers, matched by tongue length, underlies @ among the bumblebees of the Colorado mountains?", "Auks’ divide": "In @ off southwest Greenland, how do razorbills and common guillemots feeding in the same waters differ?", "Borneo cats": "What do leopard cats and marbled cats divide between them in the forests of Borneo, a case of @ recorded by camera traps?", "Finches’ trait": "Which feature of Darwin’s finches reflects @, differing where several species share an island?"},
    "bio-831": {"Direct contest": "What kind of @ involves fighting, blocking or robbing a rival, as when one desert ant plugs another’s nest with stones?", "Using it up": "What kind of @ needs no meeting at all, because each species simply consumes what the other requires?", "UK invader": "Which North American mammal has displaced a smaller native relative from most of England and Wales, partly through @?", "Shared enemy": "Which effect looks like @ but arises because two species feed the same predator?"},
    "bio-832": {"Plant hunter": "Which plant practises @ by trapping insects between the two lobes of a leaf?", "Lone lion": "How often did single lions succeed in the Serengeti, where @ was more successful when they hunted in groups?", "Fenced hares": "What happened to snowshoe hare numbers in Canadian forest plots when fences reduced @ by mammals?", "Unequal stakes": "Which principle sums up the unequal stakes of @, where the hunter risks going hungry and the hunted risks death?"},
    "bio-833": {"Grass eaters": "What name is given to animals, such as cows, whose @ is almost entirely of grass?", "Twig eaters": "What name is given to animals, such as moose, whose @ centres on the leaves and twigs of woody plants?", "Reef guardian": "Which fish helped to keep seaweed from smothering damaged reefs at Moorea through its @?", "Chemical shield": "Which large family of plant compounds, including caffeine and nicotine, probably evolved as a defence against @ by insects?"},
    "bio-834": {"Inside the host": "In @, what are organisms such as tapeworms and flukes called, which live within the host’s body?", "On the surface": "In @, what are organisms such as ticks and lice called, which feed on the outside of the host?", "Malaria carrier": "Which insect carries the malaria microbe from person to person, a case of @ that needs two hosts?", "In the nest": "What form of @ is practised by cuckoos and cowbirds, which leave other birds to raise their young?"},
    "bio-835": {"Coral’s lodger": "Which organisms live inside reef corals and supply them with sugars, a famous case of @?", "Root partners": "Which microbes live in swellings on the roots of peas and beans in a @ that feeds both sides?", "Cannot part": "Which adjective describes a @ in which a partner cannot survive or reproduce without the other, as with yucca plants and their moths?", "Optional": "Which adjective describes a @ that helps both partners although either could live without the other?"},
    "bio-836": {"Tree-top plants": "What are plants called that grow on trees and use them only for support, an example of @?", "Cattle follower": "Which white bird shows @ by catching the insects that grazing animals disturb?", "Shark rider": "Which fish, often cited in discussions of @, clings to larger animals and eats scraps from their meals?", "Effect on host": "In @, what effect does the relationship have on the partner that does not benefit?"},
    "bio-837": {"Both gain": "Which form of @ leaves each of the two partner species better off?", "One is harmed": "Which form of @ helps one partner at the other’s expense?", "Squid’s partner": "With what does the Hawaiian bobtail squid form a @ that lights up its underside?", "Composite growth": "Which crusty or leafy growth on rocks and bark is really a @ between a fungus and a food-making partner?"},
    "bio-838": {"First example": "Which animal, removed from a rocky shore in Washington state, led Robert Paine to the idea of the @?", "Kelp’s guardian": "Which mammal acts as a @ in Pacific kelp forests by eating sea urchins?", "Dam builder": "Which rodent is a @ because its building work diverts rivers and creates wetlands?", "Overrun shore": "Which shellfish crowded out other life when a starfish, the @ that ate them, was taken away?"},
    "bio-839": {"Stream example": "Which tree-felling rodent is the textbook @, turning running water into ponds?", "Savanna example": "Which colonial insect acts as an @ on Kenyan grassland, raising evenly spaced, nutrient-rich mounds?", "Tundra example": "Which predator is an @ in the far north, enriching the soil of its dens until they turn lush and green?", "Reef example": "Which marine animal is an @ because its living and dead skeletons shelter many other species from waves?"},
    "bio-840": {"Begins with": "What kind of organism, able to make its own food, stands at the start of every @?", "Arrows point": "Which way do the arrows run in a diagram of a @, following the movement of energy?", "Usual length": "How many feeding positions does a @ in nature generally contain, counting the organism at its base?", "Limited by": "What happens between one step of a @ and the next that leaves too little to support many levels?"},
    "bio-841": {"Made up of": "What simpler feeding sequences cross and join to make up a @?", "Detrital base": "What material lies at the base of a detrital @, in the place that living plants hold in a grazing one?", "Connectance": "What does the measure called connectance describe about the feeding links in a @?", "Key predator": "Which fur-bearing mammal was hunted out of a Pacific @, allowing urchins to multiply and consume the kelp?"},
    "bio-842": {"First level": "Which organisms, able to make their own food, occupy the lowest @?", "Second level": "What are the animals of the second @ called, since they feed directly on plants or algae?", "Energy passed on": "Roughly what share of the food eaten at one @ typically becomes new tissue available to the next?", "Isotope clue": "Which heavy isotope becomes more plentiful from food to consumer, so that it can indicate an animal’s @?"},
    "bio-843": {"Fewest levels": "What is the smallest number of feeding levels that a @ must involve?", "Kelp’s protector": "Which marine mammal is the predator in the best-supported @ on North America’s Pacific coast?", "Kelp grazer": "Which spiny animal is the middle link of the Pacific coast’s best-known @, grazing down the seaweed?", "Disputed case": "Which returning predators, in which American park, feature in a much-debated @ involving elk, aspen and willow?"},
    "bio-844": {"First arrivals": "What are the early colonists called that grow quickly on newly available ground at the start of @?", "Helping process": "What is it called when early species in @ alter the soil and so make it easier for later ones to establish?", "Alaskan example": "Which Alaskan inlet, uncovered by retreating ice, has the world’s longest-running plot study of plant @?", "Set off by": "What general name covers events such as fires, storms and eruptions, which commonly start @?"},
    "bio-845": {"Key difference": "What condition of the ground at the outset chiefly distinguishes @?", "New-land example": "Which Icelandic island, built by eruptions and protected from birth, illustrates the first type in @?", "First settlers": "Which small, hardy organisms commonly colonise bare rock first in the slower half of @?", "Fire example": "Which American national park, where surviving roots resprouted after enormous fires, illustrates the faster type in @?"},
    "bio-846": {"Championed by": "Which plant ecologist made the @ famous as the fixed end point of succession?", "Chief critic": "Which ecologist rejected the @, arguing that species assemble individually and partly by chance?", "Set by": "In the original theory, which regional condition determined what kind of @ would eventually form?", "Compared to": "To what did early theorists liken a @, believing that it developed and repaired itself as a whole?"},
    "bio-847": {"Counts": "What does an ecologist add up in order to state the @ of a habitat?", "Ignores": "Which aspect of the species in a community has no effect at all on its @?", "Partner measure": "Which measure of how equally individuals are shared among species is usually considered alongside @?", "Highest near": "Near which line of latitude does the @ of land animals and plants generally reach its peak?"},
    "bio-848": {"Combines": "Which two components of a community are usually merged into one figure by a @?", "Simpson’s basis": "What imaginary draw from a community lies behind Simpson’s version of the @?", "Shannon’s basis": "What property, borrowed from the study of information, does Shannon’s version of the @ measure?", "Usually ignores": "Which relationship among the organisms counted is overlooked by most classical forms of the @?"},
    "bio-849": {"Basic pattern": "What general trend linking space and the variety of life is described by the @?", "Usual formula": "What type of mathematical function is most commonly fitted to the @?", "90% habitat loss": "In a typical calculation from the @, what happens to the number of species if only a tenth of a habitat is left?", "Delayed effect": "What name is given to losses predicted from the @ that have not yet taken place after habitat is destroyed?"},
    "bio-850": {"Theory’s authors": "Which pair of biologists developed the equilibrium theory of @?", "Two key features": "Which two characteristics of a place are used in @ to predict how many species it will hold?", "Balance between": "Which two opposing processes settle the number of species in the equilibrium model of @?", "Habitat islands": "What isolated places, apart from land surrounded by sea, are often studied with the ideas of @?"},
    "bio-851": {"Living part": "What does an @ contain besides its rock, water, air and climate?", "Main energy": "What powers almost every @, entering through green plants and algae?", "Commonest kind": "Which kind of @ covers about three-quarters of the planet’s surface?", "Recovery speed": "What do ecologists call the speed at which an @ regains its balance after a fire or a storm?"},
    "bio-852": {"Usual source": "Where does the @ through most ecosystems begin?", "Final form": "In what form does energy leave an ecosystem at the end of its @?", "Direction": "Unlike nutrients, which are reused, in what direction does the @ through an ecosystem run?", "Share captured": "What share of the solar energy reaching the ground enters the biological @ through photosynthesis?"},
    "bio-853": {"Main process": "Which process carries out nearly all of the world’s @?", "Ocean’s share": "How much of the world’s @ takes place at sea?", "Chief sea makers": "Which drifting organisms carry out most of the @ in the open ocean?", "Richest on land": "Which land ecosystems have the highest @, thanks to warmth, rain and light?"},
    "bio-854": {"Starting total": "What is the name of the larger total from which @ is worked out?", "What is deducted": "Which cost is taken off the total that plants fix to give @?", "Share kept": "Across many sites, what fraction of the carbon that plants fix remains as @?", "Human share": "How much of each year’s @ goes to people’s crops, timber and livestock, by one estimate?"},
    "bio-855": {"Rough average": "What figure do textbooks often give for the @ of a step in a food chain?", "Range in models": "Across what span of values do models of ocean food webs let the @ of a step vary?", "Stages": "Which three stages, multiplied together, determine the @ of a feeding step?", "Poor converters": "Which animals lower the @ of their step by burning most of their food to keep warm?"},
    "bio-856": {"What is counted": "What does each bar of a @ record?", "Usual base": "Which organisms form the lowest bar of a @?", "Inverted example": "In which habitat can a few large plants feeding many insects turn a @ upside down?", "Introduced by": "Which zoologist introduced the @ in a book called Animal Ecology?"},
    "bio-857": {"What is shown": "What does each bar of a @ represent?", "Usual unit": "In what unit are the bars of a @ commonly measured?", "Inverted example": "In which sea do 21 grams of animals over 4 grams of algae turn the @ upside down?", "Why it can flip": "What allows the lowest bar of a @ at sea to be smaller than the one above?"},
    "bio-858": {"What is shown": "What quantity does each bar of a @ measure?", "Shape": "What is true of the outline of a @ in every ecosystem?", "Main loss": "What accounts for much of the shrinkage between one bar of a @ and the next?", "Rough transfer": "On average, roughly how much is passed from one bar of a @ to the bar above?"},
    "bio-859": {"Main groups": "Which two groups of organism include nearly every important @?", "Food": "What does a @ live on, in contrast to a hunter or a grazing animal?", "Animal helpers": "What are animals such as earthworms and millipedes called, which swallow the remains a @ breaks down?", "What it returns": "What does the work of a @ put back into soil and water?"},
    "bio-860": {"What is reused": "What does a @ pass again and again between living things and their surroundings?", "Returned by": "Which process releases elements from dead remains and so closes the @?", "Nitrogen from": "What is the main source of nitrogen, an element of every protein, in its @?", "Phosphorus from": "What is the main source of phosphorus, an element with almost no gas stage, in its @?"},
    "bio-861": {"Largest store": "Where is most of the carbon in the @ held?", "Drawn down by": "Which process in plants and algae draws carbon dioxide out of the air in the @?", "Given back by": "Which three processes put carbon dioxide back into the air in the fast part of the @?", "Slow round trip": "How long does a journey through rock take in the slow part of the @?"},
    "bio-862": {"Main store": "Where is the great reserve of gas that supplies the @?", "Capture": "What is the name of the step that brings gas from the air into the living part of the @?", "Return to air": "Which step of the @ turns nitrate back into gas where oxygen is absent?", "Key workers": "Which organisms drive nearly every step of the @?"},
    "bio-863": {"Time in the sea": "For how long, on average, does the element stay dissolved in the ocean during the @?", "Missing stage": "Which important stage of the carbon and nitrogen cycles is almost absent from the @?", "Form taken up": "In what dissolved form do roots take up the element that moves through the @?", "Released by": "Which slow process supplies the living part of the @ with new material?"},
    "bio-864": {"Energy source": "What supplies the energy that lifts water from sea to sky and so keeps the @ going?", "Largest store": "Which single store holds about 96.5% of all the water taking part in the @?", "Loss from leaves": "By which process do plants add vapour to the @ through tiny pores?", "Time in the air": "On average, how long does a molecule in the @ stay aloft as vapour or cloud before it falls again?"},
    "bio-865": {"Amino acid": "Which amino acid, whose paired atoms help proteins hold their shape, puts the element of the @ into living tissue?", "Plankton gas": "Which gas, formed from a compound made by marine algae, is the main natural supply to the air in the @?", "Burial mineral": "Which iron-bearing mineral locks material from the @ in seabed mud for geological ages?", "Pollution effect": "What harmful kind of precipitation resulted when coal burning overloaded the atmospheric part of the @?"},
    "bio-866": {"Food and timber": "Into which of the four classes of @ do material goods that people harvest fall?", "Flood control": "Which class of @ covers the ways in which nature moderates water flow, climate and disease?", "Recreation": "Which class of @ covers enjoyment, beauty and spiritual meaning?", "Soil formation": "Which class of @ works behind the scenes, making the other three possible through processes such as photosynthesis?"},
    "bio-867": {"Share of land": "How much of the land fit for life is now taken up by one kind of @ or another?", "Main land use": "Which use, other than growing crops, takes up about two-thirds of the area of the world’s farmland, counting every @ together?", "Single crop": "What is an @ called when one crop species fills a large area, giving its pests abundant food?", "Nitrogen in crop": "Roughly what share of the nitrogen added to the cropland of an average @ worldwide leaves in the harvested crop?"},
    "bio-868": {"Main nutrients": "Which two nutrients, both plentiful in fertiliser and sewage, are the chief drivers of @?", "Toxic bloomers": "Which photosynthetic microbes, some of them poisonous to livestock and people, often dominate fresh water affected by @?", "Oxygen used by": "What consumes most of the oxygen in the water when a bloom caused by @ dies and sinks?", "Lifeless area": "What is the popular name for water so short of oxygen after @ that most animals must leave or die?"},
    "bio-869": {"Cause": "What imbalance between two rates leads to @ in an animal’s tissues?", "Found in fat": "Which industrial chemicals, once used in electrical equipment, undergo @ mainly in an animal’s fat?", "Mercury store": "In which tissue of a fish does @ concentrate mercury, so that trimming the fat does not remove it?", "Human half-loss": "If a person stops eating contaminated fish, roughly how long does it take to lose half the mercury built up by @?"},
    "bio-870": {"Most affected": "Which animals in a food chain carry the highest pollutant levels because of @?", "Pesticide": "Which insecticide, banned in the United States in 1972, harmed birds of prey through @?", "Recovered bird": "Which American fish-eating bird rebounded after a ban ended the worst of the @ that was thinning its eggshells?", "Toxic metal": "Which metal, turned by bacteria into a form that is easily absorbed, reaches high levels in large fish through @?"},
    "bio-871": {"Resisting change": "What is the name for an ecosystem’s ability to stay nearly unchanged during a disturbance, as distinct from its @ afterwards?", "After collapse": "If a lake or reef loses its @ and is pushed too far, what may it settle into?", "Reef takeover": "Which organisms replaced corals on reefs in Seychelles whose @ failed after severe bleaching?", "Warning sign": "What change after small disturbances can reveal that the @ of a rainforest is weakening?"},
    "bio-872": {"Immediate effect": "What does an @ such as a fire or storm do to the total mass of living things in a community?", "What follows": "Which process rebuilds a community from the surviving soil, seeds and roots after an @?", "Opened by fire": "Which North American conifer can store seeds in sealed cones until the heat of an @ releases them?", "Diversity peak": "At what level of @ does a well-known but disputed hypothesis predict that the most species will coexist?"},
    "bio-873": {"Used as a guide": "What kind of healthier site or reconstructed past state helps @ to set goals and judge success?", "Passive method": "What is the approach in @ that simply removes the pressure and lets an ecosystem recover by itself?", "Eelgrass success": "In which bays of the eastern United States did @ bring back huge meadows of eelgrass from seed?", "Dams removed": "On which river in Washington State were two dams taken down in a major project of @ to reopen it to salmon?"},
    "bio-874": {"Simplest form": "What kind of drawing, with boxes joined by arrows, is the most basic conceptual @?", "Fisheries tool": "Which widely used software suite builds an @ from groups of marine organisms linked by feeding?", "Global example": "Which @ simulates animals on land and at sea, from tiny invertebrates to the largest whales?", "How it is tested": "How do scientists check whether an @ gives believable results?"},
    "bio-875": {"Proposed": "Which English ecologist coined the key term when he proposed the @?", "Tested on a lake": "Which young American ecologist, using a small Minnesota lake, published an influential application of the @?", "Rival idea": "What did Frederic Clements call a plant community that grew and matured like a living body, an idea challenged by the @?", "Popular textbook": "Which book by Eugene Odum made the @ a central idea for generations of students?"},
    "bio-876": {"Main control": "Which physical condition of a region does most to decide which @ develops there on land?", "Recognised by": "Which living members of a community are normally used to recognise a land @ and give it its name?", "Usual land count": "How many main types of @ do introductory textbooks often recognise on land?", "Coldest type": "Which land @ has the lowest temperatures and is known for its lack of trees?"},
    "bio-877": {"Key conditions": "Which two weather-related conditions most commonly define the @ of a land species?", "Niche recorded": "Which version of a species’ niche does a @ reflect when it is drawn from places the species actually occupies?", "Often left out": "Which two biological processes, tested with laboratory fruit flies, can make a prediction based only on a @ go wrong?", "Future use": "What is a @ model chiefly used to do for wild species in a warming world?"},
    "bio-878": {"Climate": "What kind of climate lets @ grow without a cold or long dry season?", "Tallest layer": "What is the name of the uppermost layer of @, formed by scattered giants that stand above the main roof of leaves?", "Largest example": "Which South American region contains the largest area of @?", "Share of species": "Roughly what share of Earth’s known land plant and animal species lives in @?"},
    "bio-879": {"Tree control": "In wetter areas, which two kinds of disturbance keep trees from turning a @ into closed woodland?", "Yearly rhythm": "Into which two contrasting seasons is the year divided in a typical @?", "African migrant": "Which antelope migrates in vast herds across the Serengeti, the famous @ of Tanzania?", "In Brazil": "What is the name of the largest @ in the Americas, now more than half cleared?"},
    "bio-880": {"Rain limit": "Below roughly what yearly total of rain or snow is a region commonly classed as a @?", "Driest example": "Which coastal @ of South America is the driest outside the polar regions?", "Mountain cause": "What name is given to the dry area behind mountains where a @ can form because moist air has lost its rain?", "Seed-fed mammal": "Which hopping North American rodent lives in the @ and gets nearly all its water from dry food?"},
    "bio-881": {"American name": "By what name is the @ of central North America usually known?", "Largest example": "Which @ is the largest in the world, stretching from Hungary to China?", "Dark soil type": "Which type of thick, dark and fertile soil typically develops beneath a @?", "Most living mass": "In which part of the plants is most of the living material of a tallgrass @ found?"},
    "bio-882": {"Typical trees": "What type of tree, including oak, beech and maple, is most characteristic of a @?", "Autumn change": "What happens to most trees of a deciduous @ before winter arrives?", "Soil enricher": "Which layer on the ground of a @ returns nutrients to the soil as it decays?", "Ancient remnant": "Which surviving @ on the border of Poland and Belarus shelters a large population of European bison?"},
    "bio-883": {"Other name": "Which five-letter word is another common name for the @?", "Main trees": "Which type of cold-tolerant tree forms most of the @?", "Deciduous member": "Which conifer of the @ sheds all its needles each year, unlike spruce, fir and pine?", "Largest share": "Which region contains about two-thirds of the world’s @?"},
    "bio-884": {"Frozen ground": "What is the name of the permanently frozen layer beneath Arctic @ that blocks deep roots and drainage?", "Growing season": "About how long do plants of the Arctic @ have for growth each year?", "Mountain form": "What is the name for @ found above the treeline rather than in the far north?", "Large grazer": "Which large deer, known in Europe as the reindeer, grazes the Arctic @?"},
    "bio-885": {"Rainy season": "In which season does most rain fall where @ grows?", "Californian form": "What is the local name for the @ found in California?", "Cape form": "What is the local name for the @ of South Africa, famous for its enormous number of plant species?", "Typical leaves": "What kind of leaves do many shrubs of @ have, helping them to endure summer drought?"},
    "bio-886": {"Main gradient": "Which changing feature of the land sorts the plants of a @ into belts?", "Forest limit": "What is the boundary in a @ called above which it is too cold and windy for forest?", "African example": "Which isolated Tanzanian volcano supports a @ with five vegetation zones, from forest to an icy summit?", "Value downstream": "What vital resource does a @ provide to people living far below through its snow and ice?"},
    "bio-887": {"Salt content": "What is the usual salt content of the water in a @, far below that of the sea?", "Lake food base": "Which drifting, photosynthetic organisms form the base of the food web in a lake, a standing-water @?", "Mixing seasons": "In which two seasons does a deep temperate lake, one type of @, commonly mix from top to bottom?", "Deepest lake": "Which Siberian lake is the world’s deepest @?"},
    "bio-888": {"Leaf eaters": "What name is given to the invertebrates in a @ that feed on fallen leaves?", "Shallow part": "What is a shallow, stony and fast-flowing section of a @ called?", "Deep part": "What is a deeper and slower section of a @ called, where the variety of fish is often greatest?", "Nutrient carrier": "Which migrating fish carries nutrients from the sea up into a @?"},
    "bio-889": {"Soil type": "What name is given to the oxygen-poor ground that develops when a @ stays waterlogged?", "Adapted plants": "What are the plants that can live with their roots in the saturated ground of a @ called?", "Acidic peat type": "Which kind of @ is fed mainly by rain and carpeted with sphagnum moss?", "Soil carbon held": "Roughly what share of all the carbon in the world’s soils is held by the @, a habitat covering 5–8% of the land?"},
    "bio-890": {"Upper layer": "Which kind of water tends to float on top in a poorly mixed @ because it is less dense?", "Glacier-cut form": "What is the name for a deep, narrow @ in a valley carved by ice and later flooded by the sea?", "Salt-proof grass": "Which salt-marsh plant of the @ has root filters that remove salt and leaves that expel the excess?", "Drowned valley": "Which large American @ formed when the rising Atlantic flooded the valley of the Susquehanna River?"},
    "bio-891": {"Food web base": "Which drifting, mostly single-celled organisms make the food on which a typical @ depends?", "Coastal belt": "Which shallow belt of a @ lies above the continental shelf and supports most of the world’s fisheries?", "Sunless waters": "What is the name for the part of a @ too deep and dark for photosynthesis?", "Nutrient supply": "By what process does cold, fertile water rise to feed the surface of a @ when wind pushes the top layer away?"},
    "bio-892": {"Builders": "Which colonial animals, made up of polyps with hard skeletons, construct a @?", "Partner algae": "What are the microscopic algae called that live inside the animals of a @ and feed them by photosynthesis?", "Building mineral": "Of which mineral, also found in chalk and seashells, is the framework of a @ mainly made?", "Heat stress": "What is it called when the animals of a @ expel their algae in overheated water and turn white?"},
    "bio-893": {"Upper limit": "At roughly what depth, where sunlight begins to fade rapidly, does the @ begin?", "Main food supply": "What name is given to the drifting flakes of dead plankton, droppings and other debris that feed most animals in the @?", "Vent fuel": "Which chemical in volcanic fluid do bacteria of the @ use as an energy source to make food without light?", "Lowest layer": "What is the name for the part of the @ below 6,000 m, found mainly in ocean trenches?"},
    "bio-894": {"What defines it": "What do the plants or animals of a @ have in common that sets it apart from a biome, which is based on climate?", "Classic number": "How many regions of the kind now called a @ did the best-known 19th-century map recognise?", "South America": "Which classic @ includes the tropical forests where sloths live?", "Chief cause": "What condition, produced by oceans and drifting continents, does most to make the life of one @ unlike that of another?"},
    "bio-895": {"Southern strait": "Which narrow channel beside Bali does the @ follow at its southern end?", "Lasting barrier": "What kept most land animals from walking across the @ even when ice ages lowered the ocean and joined Java to Asia?", "Zone to the east": "What is the name for the region of islands with mixed wildlife just beyond the @, including Sulawesi and Lombok?", "Eastern birds": "Which crested, parrot-like birds are abundant on Lombok, just east of the @, but almost unknown to its west?"},
    "bio-896": {"Zoo-bred bird": "Which giant American vulture, reduced to 22 birds, was saved by captive breeding in a famous project of @?", "Small-group risk": "Which genetic problem, caused when relatives mate, does @ try to prevent in small, isolated populations?", "Trade treaty": "Which international agreement, often used in @, controls cross-border trade in threatened animals and plants?", "Revived antelope": "Which desert antelope, once extinct in the wild, returned to Chad thanks to zoo herds and @?"},
    "bio-897": {"Mauritian bird": "Which fearless, pigeon-like island bird became a symbol of @ after sailors and their animals destroyed it?", "Giant sea mammal": "Which huge relative of the manatee was hunted to @ only 27 years after Europeans first met it?", "Lost marsupial": "Which wolf-like Australian marsupial suffered @ on the mainland long before it vanished from Tasmania?", "Worst episode": "During which of the five great episodes of mass @ may as many as 96% of species have disappeared?"},
    "bio-898": {"Main driver": "What is the chief cause of the @, unlike the volcanoes and asteroid blamed for earlier die-offs?", "Where birds died": "In what kind of place have about 90% of the recorded bird losses of the @ occurred?", "Now threatened": "According to a global assessment, roughly how many animals and plants could become victims of the @?", "Mass threshold": "What share of all species must usually be lost before an episode such as the @ would count as a mass extinction?"},
    "bio-899": {"Altered margins": "What are the changes in wind, light and moisture around the border of a patch created by @ called?", "Isolated cat": "Which American big cat became inbred after habitat loss and @ cut its last population off from its relatives?", "Linking strip": "What is a strip of suitable land that links patches separated by @ so that animals can move between them?", "Guiding theory": "Which theory, first worked out for land surrounded by sea, predicts that @ leaves fewer species in small, remote patches?"},
    "bio-900": {"Guam predator": "Which climbing reptile is the @ that wiped out several native birds on the Pacific island of Guam?", "Ballast stowaway": "Which striped freshwater shellfish became an @ in North America after travelling in the ballast water of ships?", "Atlantic invader": "Which venomous Indo-Pacific fish, probably released from aquariums, is now an @ off the eastern United States?", "Best defence": "Which approach to an @ is cheaper and more reliable than trying to control or eradicate it later?"}
  };

  // These rows need a connection that can't be inferred from a label
  // alone, or a more specific clue to distinguish two dates on one card.
  function historyDateClue(id, row, term, blank, plain, dowEvent) {
    const { label, before, hint } = row;
    const prefix = before.trim().toLowerCase();
    if (id.startsWith("me-")) {
      if (id === "me-001" && label === "Urban Uruk") return `By ${blank}, Uruk in southern ${term} had grown into a city with monumental buildings whose mud walls carried mosaics of coloured clay cones.`;
      if (id === "me-002" && label === "Alexander") return `Arrian’s account of the campaign that brought Alexander to Babylon in ${blank} illustrates the narrower sense of ‘${term}’ in Greek historical writing.`;
      if (id === "me-003" && label === "Trade network") return `During ${blank} merchants crossed ${term} with caravans carrying tin and textiles from the city of Ashur on the Tigris towards markets in Anatolia.`;
      if (id === "me-004" && label === "Urban Uruk") return `By ${blank} Uruk, a city closely associated with the ${term}, had large public buildings and a growing demand for written records of goods.`;
      if (id === "me-005" && label === "Persian Babylon") return `When Cyrus took Babylon in ${blank}, the Persian kings inherited an administrative world in which ${term} already connected communities speaking different local languages.`;
      if (id === "me-006" && label === "Spoken decline") return `By ${blank} the ${term} was losing ground to Akkadian in everyday speech, though the precise timing of the change probably varied from town to town.`;
      if (id === "me-007" && label === "Hammurabi") return `On the Middle Chronology, the Babylonian king Hammurabi ruled during ${blank} and used ${term} to set out examples of royal justice on a stone monument.`;
      if (id === "me-008" && label === "Alexander enters") return `Alexander’s entry into Babylon in ${blank} marks a familiar dividing line in ${term} because it brought the city under a Macedonian king.`;
      if (id === "me-009" && label === "Babylon I ends") return `In the conventional ${term} of Babylonia, the Hittite raid of ${blank} on the Middle Chronology marks the end of Babylon’s first dynasty.`;
      if (id === "me-010" && label === "Persian conquest") return `In ${blank} Cyrus of Persia conquered ${term}, bringing the independent kingdom founded by Nabopolassar to an end while preserving Babylon as a major city.`;
      if (id === "me-011" && label === "Phonetic signs") return `From ${blank} the regular use of signs for their sound in ${term} made it possible to represent much more of the language people spoke.`;
      if (id === "me-012" && label === "Uruk accounts") return `During the period ${blank}, scribes using ${term} at Uruk recorded distributions of goods and compiled lists that helped organise a growing stock of signs.`;
      if (id === "me-013" && label === "Urban Uruk") return `Uruk helped earn southern Mesopotamia the description ‘${term}’ because by ${blank} it had monumental buildings decorated with elaborate patterns of coloured clay cones.`;
      if (id === "me-014" && label === "Early herding") return `At Ganj Dareh on the eastern side of the ${term}, evidence of goat herding dates to ${blank} in the foothills of the Zagros.`;
      if (id === "me-015" && label === "Susa tablets") return `At Susa in the lowlands of ${term}, clay accounts dating to ${blank} show how quickly new forms of record keeping appeared beyond southern Mesopotamia.`;
      if (id === "me-016" && label === "Conquest") return `The ${term} in ${blank} brought the great southern capital into a Persian empire that stretched far beyond the lands once ruled from the city.`;
      if (id === "me-017" && label === "Ahwar listed") return `In ${blank} the southern marshes of ${term} joined the World Heritage List alongside the remains of the ancient settlements of Ur, Uruk and Eridu.`;
      if (id === "me-018" && label === "Ur III kingdom") return `The cities ruled by the Third Dynasty of Ur during ${blank} kept much of their ${term} through local temples and distinct provincial administrations.`;
      if (id === "me-019" && label === "Babylon I ends") return `The step beyond ${term} that puts the end of Babylon’s first dynasty in ${blank} depends on adopting the Middle Chronology for Mesopotamia.`;
      if (id === "me-020" && label === "Nippur find") return `A tablet excavated at Nippur in ${blank} makes a particularly useful ${term} because its arrangement in rows and columns shows how a clerk organised information.`;
      if (id === "me-021" && label === "Nineveh falls") return `In ${blank} the allies who captured Nineveh brought down the great Assyrian capital on the ${term} after laying siege to it for several months.`;
      if (id === "me-022" && label === "Babylon taken") return `When Cyrus of Persia took Babylon in ${blank}, he gained a capital whose districts lay on both banks of the ${term} in southern Mesopotamia.`;
      if (id === "me-023" && label === "Basin records") return `Records for ${blank} show large variations in annual flow across the basin where the ${term} bring much of the water available for irrigation.`;
      if (id === "me-024" && label === "Urban Uruk") return `By ${blank} the southern ${term} supported the large city of Uruk, whose builders used the clay beneath their feet to make monumental buildings.`;
      if (id === "me-025" && label === "Nineveh falls") return `The fall of Nineveh in ${blank} followed decades of drought that may have reduced the harvests from ${term} in the surrounding Assyrian heartland.`;
      if (id === "me-026" && label === "Reflooding began") return `In ${blank} residents began breaking through the banks of drainage works in southern Iraq, allowing water to return to large parts of the ${term}.`;
      if (id === "me-027" && label === "Nineveh falls") return `In the decades before Nineveh fell in ${blank}, a decline in ${term} may have put particular strain on cereal growers in the Assyrian heartland.`;
      if (id === "me-028" && label === "Approximate age") return `Mineral deposits dating to ${blank} in an Iranian cave contain layers of dust that record the ${term} in western Asia.`;
      if (id === "me-029" && label === "Eridu samples") return `Material from the waterways around Eridu spans ${blank} and offers evidence for the long history of ${term} in southern Iraq.`;
      if (id === "me-030" && label === "Sennacherib") return `During his reign in ${blank}, the Assyrian king Sennacherib extended a ${term} to bring water from the hills to his capital at Nineveh.`;
      if (id === "me-031" && label === "Sumerian records") return `Sumerian records from ${blank} have been used to investigate whether ${term} influenced the choice between growing wheat and barley on the southern plain.`;
      if (id === "me-032" && label === "Records studied") return `The ${term} draws on records from ${blank} that appear to show a change in the balance between wheat and barley in Sumerian agriculture.`;
      if (id === "me-033" && label === "Ur herds") return `Animal teeth from Early Dynastic Ur dating to ${blank} give a rare glimpse of the grazing grounds that supported livestock in ${term}.`;
      if (id === "me-034" && label === "Ration texts") return `The ${term} ration texts of Mesopotamia dating to ${blank} record what institutions allotted to workers and provide evidence for one important part of their diet.`;
      if (id === "me-035" && label === "Ur accounts") return `Under the Third Dynasty of Ur during ${blank}, accountants included the fruit of the ${term} among goods whose values they could compare using standard rates.`;
      if (id === "me-036" && label === "Ur herds") return `Teeth from animals buried at Ur during ${blank} help reconstruct the grazing practices that supported ${term} in the surrounding region of southern Iraq.`;
      if (id === "me-037" && label === "Gulf exchanges") return `During ${blank} merchants helped southern cities overcome ${term} by moving copper and hard stone across the Persian Gulf from the mountains of Oman.`;
      if (id === "me-038" && label === "Gudea") return `The sculpture of Gudea, who ruled Lagash during ${blank}, illustrates the use of imported ${term} for images of rulers in southern Mesopotamia.`;
      if (id === "me-039" && label === "Assyrian routes") return `During ${blank} the Assyrian branch of ${term} left thousands of records at Kanesh, where merchants dealt in textiles and tin in return for precious metals.`;
      if (id === "me-040" && label === "Settlement") return `At Qal’at al-Bahrain, the ancient harbour associated with ${term}, evidence for the sequence of human occupation extends back to ${blank} on the island.`;
      if (id === "me-041" && label === "Goat herding") return `At Ganj Dareh in the ${term}, evidence from a village dated to ${blank} places goat herding among the early farming practices of western Iran.`;
      if (id === "me-042" && label === "Caravan trade") return `During ${blank} the northern margins of the ${term} lay beside caravan routes connecting merchants on the Tigris with the towns and markets of Anatolia.`;
      if (id === "me-043" && label === "Assyrian trade") return `During ${blank} Assyrian traders in ${term} kept records of their purchases and shipments on clay tablets in the lower town at Kanesh.`;
      if (id === "me-044" && label === "Ziggurat of Ur") return `At Ur in ${blank}, builders used ${term} between fired bricks on the outside of the great stepped tower dedicated to the moon god.`;
      if (id === "me-045" && label === "Monumental Uruk") return `At Uruk by ${blank}, builders decorated monumental walls of ${term} with thousands of small clay cones whose coloured ends formed patterns across the surface.`;
      if (id === "me-046" && label === "Uruk records") return `At Uruk during ${blank} a ${term} could carry numerical impressions alongside pictures of goods, giving a clerk a lasting record of a distribution.`;
      if (id === "me-047" && label === "Wedge example") return `A comparison of early pictures with signs from ${blank} shows how the ${term} had turned curved outlines into combinations of straight wedges.`;
      if (id === "me-048" && label === "Nineveh sacked") return `The sack of Nineveh in ${blank} illustrates one remarkable feature of ${term}, since thousands of fragments survived the destruction of the royal buildings.`;
      if (id === "me-049" && label === "Ur III estimate") return `In ${blank} an estimate for the Ur III portion of the ${term} alone reached some 120,000 documents even before adding an uncertain number in the Iraq Museum.`;
      if (id === "me-050" && label === "Ur III survey") return `A survey published in ${blank} counted about 15,000 ${term} among the records of the Third Dynasty of Ur and separated them from roughly 16,500 known only through catalogues.`;
      if (id === "me-051" && label === "Barley records") return `Among the surviving ${term} are barley ration lists dating to ${blank} that document the distribution of food to people working for large institutions.`;
      if (id === "me-052" && label === "Ur III records") return `Under the Third Dynasty of Ur during ${blank}, officials kept ${term} in labelled containers so they could retrieve the records needed to draw up larger accounts.`;
      if (id === "me-053" && label === "Kanesh trade") return `At Kanesh in Anatolia, ${term} from the trading network active during ${blank} connect the households of Assyrian merchants with their partners back in Ashur.`;
      if (id === "me-054" && label === "Kanesh archives") return `At Kanesh in Anatolia, ${term} from the Assyrian trading network of ${blank} show how merchants managed obligations over the course of long journeys.`;
      if (id === "me-055" && label === "Sennacherib") return `Among the ${term} of Sennacherib, who ruled during ${blank}, are detailed accounts of his efforts to transform Nineveh into a fitting capital for Assyria.`;
      if (id === "me-056" && label === "Ur excavations") return `Excavations at Ur during ${blank} showed how the search for a ${term} could lead ancient builders deep into the brickwork of an existing monument.`;
      if (id === "me-057" && label === "Nineveh falls") return `One of the ${term} records the siege and capture of Nineveh in ${blank} by the armies of Babylonia and their allies from Media.`;
      if (id === "me-058" && label === "Oxford prism") return `A clay prism dating to ${blank} preserves a particularly extensive version of the ${term} that brings the succession down to the rulers of Isin.`;
      if (id === "me-059" && label === "Copy") return `The ${term} dates to ${blank} and probably came from Larsa in southern Iraq, although the exact setting in which it was found is uncertain.`;
      if (id === "me-060" && label === "Gilgamesh copy") return `Among the surviving ${term} of the <i>Epic of Gilgamesh</i> is a late copy dated to ${blank}, many centuries after the hero appeared in Sumerian poems.`;
      if (id === "me-061" && label === "Ur excavations") return `Excavations at Ur during ${blank} showed how widely the contents of a ${term} could become dispersed after the documents left their original setting.`;
      if (id === "me-062" && label === "Nineveh sacked") return `When Nineveh fell in ${blank}, the buildings housing the ${term} were destroyed and thousands of broken pieces of the collection survived among the ruins.`;
      if (id === "me-063" && label === "Nippur dig") return `The excavation that began at Nippur in ${blank} illustrates the importance of field records for establishing the ${term} of tablets now kept outside Iraq.`;
      if (id === "me-064" && label === "Ur III survey") return `A survey of Ur III records in ${blank} illustrates ${term} through the extraordinary concentration of surviving accounts in a handful of southern administrative centres.`;
      if (id === "me-065" && label === "Ration lists") return `Mesopotamian barley lists from ${blank} illustrate an ${term} because they record the amount issued to a worker while leaving its use largely unknown.`;
      if (id === "me-066" && label === "Ur III system") return `Under the Third Dynasty of Ur during ${blank}, a common ${term} naming a royal achievement helped officials in different cities identify the same accounting period.`;
      if (id === "me-067" && label === "Assyrian trade") return `In the Assyrian trading network of ${blank}, ${term} helped merchants at Kanesh place their business dealings within a sequence also known in their homeland.`;
      if (id === "me-068" && label === "Hammurabi begins") return `The Middle Chronology used here for early ${term} places the beginning of Hammurabi’s reign at Babylon in ${blank}, a conventional point of reference for comparing rulers.`;
      if (id === "me-069" && label === "Babylon I ends") return `The ${term} places the end of Babylon’s first dynasty in ${blank}, between the earlier date of the long scheme and the later date of the short scheme.`;
      if (id === "me-070" && label === "Nineveh falls") return `The placement of the capture of Nineveh in ${blank} is an example of ${term} based on a chronicle arranged by the years of a Babylonian king.`;
      if (id === "me-071" && label === "Akkadian test") return `On ${blank} a commission comparing four translations of an Assyrian inscription found broad agreement, providing a public test of the ${term} used for Akkadian.`;
      if (id === "me-072" && label === "Main account") return `The main narrative of the ${term} took shape in ${blank}, after Darius had suppressed a series of revolts against his rule across the Persian empire.`;
      if (id === "me-073" && label === "Names recognised") return `In ${blank} a comparison of the names and titles of kings at Persepolis gave readers of ${term} a way to identify several signs by their sounds.`;
      if (id === "me-074" && label === "Akkadian test") return `On ${blank} the agreement of independent translations of an Assyrian inscription showed that readers could handle the ${term} of its signs with considerable success.`;
      if (id === "me-075" && label === "Oxford pilot") return `The Oxford project begun with a pilot in ${blank} drew on the recovery of Sumerian through ${term} to make its literature accessible in translation.`;
      if (id === "me-076" && label === "Spoken decline") return `By ${blank} Sumerian, a ${term} once spoken across much of southern Mesopotamia, was giving way to Akkadian as a language of everyday conversation.`;
      if (id === "me-077" && label === "Translation test") return `A public test of the methods of ${term} took place on ${blank} when a commission compared independent translations of an inscription of Tiglath-Pileser I.`;
      if (id === "me-078" && label === "Toronto edition") return `An edition of tablets in Toronto published on ${blank} illustrates how an ${term} can reconstruct a journey to Girsu from an account of provisions.`;
      if (id === "me-079" && label === "Project launched") return `Work on the ${term} began in ${blank} with the aim of documenting the vocabulary of Akkadian over the whole span of its recorded history.`;
      if (id === "me-080" && label === "Computer study") return `A study published on ${blank} tested how well a computer could choose sign readings and identify word boundaries in the ${term} of Akkadian texts.`;
      if (id === "me-081" && label === "Gilgamesh study") return `A ${term} of the Babylonian epic of Gilgamesh published in ${blank} brought the surviving cuneiform manuscripts together in two volumes for comparison.`;
      if (id === "me-082" && label === "Cylinder study") return `A study published on ${blank} demonstrated the use of ${term} to present a continuous view of a cylinder bearing laws associated with Ur-Namma.`;
      if (id === "me-083" && label === "Early grant") return `Grants for the period ${blank} supported work by the ${term} on the digitisation of early collections of cuneiform tablets in several museums.`;
      if (id === "me-084" && label === "Hymn edition") return `An edition published on ${blank} describes a ${term} between two pieces of a hymn to Babylon recovered from the library at Sippar.`;
      if (id === "me-085" && label === "King list study") return `A study of the Sumerian King List published in ${blank} used ${term} with photographs to correct a drawing of the Weld-Blundell Prism.`;
      if (id === "me-086" && label === "Public test") return `A commission that met on ${blank} tested the reliability of ${term} from Akkadian by comparing independent English versions of an Assyrian royal inscription.`;
      if (id === "me-087" && label === "Prism copy") return `A copy of the Sumerian King List from ${blank} preserves the account of the rulers of Uruk that illustrates ${term} in descriptions of Gilgamesh.`;
      if (id === "me-088" && label === "Archive survey") return `A survey published in ${blank} illustrates the scale of ${term} through an estimate of 120,000 documents from the period of the Third Dynasty of Ur alone.`;
      if (id === "me-089" && label === "Akkadian study") return `A study published on ${blank} tested ${term} from Akkadian into English using both sequences of cuneiform signs and texts in Roman letters.`;
      if (id === "me-090" && label === "Edition online") return `An edition of the ${term} published online on ${blank} brought together evidence from 20 manuscripts, including copies from the library at Sippar.`;
      if (id === "me-091" && label === "Nippur dig") return `An American expedition began work at Nippur in ${blank}, extending the reach of ${term} into a major religious centre on the southern plain.`;
      if (id === "me-092" && label === "Layard began") return `Austen Henry Layard began his ${term} in ${blank} under the impression that the ruins he had chosen to investigate belonged to Nineveh.`;
      if (id === "me-093" && label === "Layard’s dig") return `Austen Henry Layard began work at ${term} in ${blank} and uncovered a royal palace at the site of the Assyrian capital.`;
      if (id === "me-094" && label === "Iraqi law") return `An Iraqi antiquities law of ${blank} allowed a ${term} between the government and excavators during the years of the joint expedition to Ur.`;
      if (id === "me-095" && label === "Work began") return `The ${term} began on ${blank} and continued for some 18 years as the expedition followed the lines of the ancient defences and monumental buildings.`;
      if (id === "me-096" && label === "Joint expedition") return `The joint ${term} ran from ${blank} and supplied the museums with objects from the royal cemetery and deposits buried beneath religious buildings.`;
      if (id === "me-097" && label === "Nineveh shaft") return `A shaft dug at Nineveh in ${blank} revealed the ${term} of the mound of Kuyunjik from its summit down to the soil beneath the earliest settlement.`;
      if (id === "me-098" && label === "Ur fieldwork") return `A team returned to the ${term} at Ur in ${blank} to investigate an area of houses that had already been partly explored by an earlier expedition.`;
      if (id === "me-099" && label === "Bahrain sequence") return `At the ancient capital of Dilmun on Bahrain the sequence of ${term} begins in ${blank} and continues into the sixteenth century CE.`;
      if (id === "me-100" && label === "Lagash study") return `A study published on ${blank} combined an ${term} of the surface at Lagash with images from drones and investigations of structures buried beneath the ground.`;
    }
    if (dowEvent) {
      if (dowEvent === "high") return "The Dow Jones Industrial Average closed at a record 381.17 points on " + blank + ", several weeks before the " + term + " in October.";
      if (dowEvent === "low") return "On " + blank + ", nearly three years after the " + term + ", the Dow Jones Industrial Average closed at 41.22 points, 89% below its peak.";
      if (label === "Black Monday" || label === "Black Tuesday") {
        const loss = label === "Black Monday" ? "13%" : "12%";
        return "During the " + term + ", the Dow Jones Industrial Average fell nearly " + loss + " on " + blank + ", the day known as " + label + ".";
      }
      if (label === "Black Thursday") return id === "us-793"
        ? "On " + blank + ", the day known as Black Thursday, a record 12.9 million shares changed hands on the New York Stock Exchange during the " + term + "."
        : "During the " + term + ", investors lost $9 billion in a single day on " + blank + ", which became known as Black Thursday.";
      if (label === "Worst days") return "On " + blank + ", the two worst trading days of the " + term + ", the Dow Jones Industrial Average fell 12.8% and 11.7%, respectively.";
    }
    if (id === "us-789") {
      if (label === "Share price peak") return prefix
        ? "By September 1929, near the end of the " + term + ", the Dow Jones Industrial Average had risen to about six times its August " + blank + " level."
        : "The Dow Jones Industrial Average peaked on " + blank + " near the end of the " + term + ", having risen about sixfold since 1921.";
      if (label === "Crash") return "On " + blank + ", near the end of the " + term + ", the Dow Jones Industrial Average fell nearly 13% on the first day and nearly 12% on the second.";
    }
    switch (id) { // France — each clue follows its data row even if the rows move.
      case "fr-001":
        if (label === "Estates-General") return "Representatives of the clergy, nobility and the rest of the people of " + term + " met at Versailles on " + blank + " for the opening of the Estates-General.";
        if (label === "European Union") return "The European Union dates the membership of " + term + " to " + blank + ", when the Treaty of Rome establishing the European Economic Community came into force.";
        if (label === "Constitution") return "The constitution of " + blank + " established the institutions of the Fifth Republic in " + term + ", with a president who appoints the prime minister.";
        break;
      case "fr-002":
        if (label === "Press example") return "On " + blank + " the French weekly <i>Le Nouvel Observateur</i> used the familiar nickname of the " + term + " in a discussion of customs barriers around metropolitan France.";
        break;
      case "fr-003":
        if (label === "UNESCO listing") return "The Chaîne des Puys and the Limagne fault in the " + term + " joined the World Heritage List in " + blank + " for their record of continental rifting.";
        break;
      case "fr-004":
        if (label === "Valley listed") return "In " + blank + " the valley of the " + term + " between Sully-sur-Loire and Chalonnes entered the World Heritage List for its landscape of towns, châteaux and cultivated land.";
        break;
      case "fr-005":
        if (label === "First skeleton") return "The first Neanderthal skeleton found at " + term + " came to light in " + blank + " and belonged to an adolescent whose skull showed a strongly projecting face.";
        break;
      case "fr-006":
        if (label === "Chauvet drawings") return "Radiocarbon measurements date most of the black drawings tested at Chauvet to " + blank + ", an early period in the history of French " + term + ".";
        if (label === "Vézère listed") return "The Vézère valley in France, famous for Palaeolithic " + term + " at sites including Lascaux, joined the World Heritage List in " + blank + " with a group of prehistoric sites.";
        break;
      case "fr-007":
        if (label === "Human visits") return "Radiocarbon dates on reindeer bones place people inside " + term + " " + blank + ", although the link between these visits and the paintings remains uncertain.";
        if (label === "Found") return "Four teenagers entered " + term + " on " + blank + " and discovered an extraordinary collection of paintings and engravings in a cave near Montignac in the Dordogne.";
        if (label === "Closed") return "The original cave of " + term + " closed to the public in " + blank + " after crowds of visitors altered conditions around the prehistoric paintings.";
        break;
      case "fr-008":
        if (label === "Early visits") return "The first known human visits to " + term + " took place " + blank + ", when artists made most of the black drawings that have yielded radiocarbon dates.";
        if (label === "Later visits") return "Charcoal traces show that people returned to " + term + " " + blank + ", long after artists had made most of the dated black drawings on its walls.";
        if (label === "Found") return "Three cavers entered " + term + " on " + blank + " and found extraordinary drawings of lions and rhinoceroses in chambers that rockfalls had sealed for millennia.";
        break;
      case "fr-009":
        if (label === "Southern farming") return "Charred grains dated to " + blank + " place some of the first farming communities of " + term + " near the Mediterranean coast of the Hérault.";
        if (label === "Bury burial gap") return "At Bury in the Paris Basin, a break in burials dated to " + blank + " separates two groups who used the same stone tomb in " + term + ".";
        break;
      case "fr-010":
        if (label === "Morbihan complex") return "The wider group of monuments around the Gulf of Morbihan that includes the " + term + " took shape during the period " + blank + " over many generations of building.";
        if (label === "World Heritage") return "In " + blank + " the " + term + " and neighbouring monuments around the Gulf of Morbihan joined the World Heritage List as a single archaeological landscape.";
        break;
      case "fr-011":
        if (label === "Pottery spreads") return "The distinctive pottery of the " + term + " spread across western and central Europe during the period " + blank + ", often accompanying copper objects in individual graves.";
        if (label === "In France") return "By " + blank + " the characteristic vessels of the " + term + " had reached communities on both the Atlantic and the Mediterranean sides of present-day France.";
        break;
      case "fr-012":
        if (label === "Iron Age phase") return "During the period " + blank + " the Iron Age communities of the " + term + " traded with the Mediterranean and buried some of their dead with costly imported goods.";
        break;
      case "fr-013":
        if (label === "Active") return "The Greek geographer " + term + " was active in " + blank + " and left one of the earliest written references to the Celts near the port of Massalia.";
        if (label === "Ionian Revolt") return "When the leaders of Miletus debated revolt against the Persian king in " + blank + ", " + term + " tried to dissuade them by listing the peoples under Persian rule.";
        break;
      case "fr-014":
        if (label === "Founded") return "Settlers from the Greek city of Phocaea founded " + term + " in " + blank + " on the Mediterranean coast of Gaul at the site of modern Marseille.";
        if (label === "Local wine jars") return "The Greek port of " + term + " began to produce its own wine jars in " + blank + " as Etruscan vessels became less common along the coast of southern Gaul.";
        if (label === "Siege") return "After backing Pompey against Julius Caesar in the Roman civil war, " + term + " surrendered its warships and treasury in " + blank + " at the end of a siege.";
        break;
      case "fr-015":
        if (label === "Verdun partition") return "The division of the Frankish empire at Verdun in " + blank + " helps explain why calling ancient Gaul France is an " + term + ".";
        break;
      case "fr-016":
        if (label === "Narbo founded") return "Rome founded the colony of Narbo Martius in southern " + term + " in " + blank + " on the overland route between Italy and the Roman possessions in Spain.";
        if (label === "Caesar’s wars") return "Julius Caesar used the lower Rhône valley as a base for his campaigns of " + blank + " to bring the independent peoples of " + term + " under Roman control.";
        break;
      case "fr-017":
        if (label === "Caesar invaded") return "Among the " + term + " whom Julius Caesar encountered when he marched north in " + blank + " were the Aedui, who had already appealed to Rome for help.";
        if (label === "Great revolt") return "Many of the " + term + " rose against Julius Caesar in " + blank + " under the leadership of Vercingetorix, who won support even among Rome’s longstanding allies the Aedui.";
        break;
      case "fr-018":
        if (label === "Roman alliance") return "The alliance between Rome and the " + term + " dates back to " + blank + " and grew so close that the Romans called their Gallic allies brothers.";
        if (label === "Joined revolt") return "The " + term + " turned against their Roman allies in " + blank + " and hosted the assembly at Bibracte that confirmed Vercingetorix as commander of the revolt.";
        if (label === "Senate access") return "Leading men of the " + term + " won the right to enter the Roman Senate in " + blank + ", ahead of their neighbours in central Gaul.";
        break;
      case "fr-019":
        if (label === "Caesar’s wars") return "In his account of the campaigns of " + blank + ", Julius Caesar singled out druids and horsemen as the two groups of men who enjoyed particular respect in " + term + ".";
        break;
      case "fr-020":
        if (label === "Caesar’s wars") return "In his account of the wars he fought in Gaul during " + blank + ", Julius Caesar describes the " + term + " presiding over sacrifices for households and entire communities.";
        if (label === "Claudius ruled") return "During the reign of Claudius, which spanned " + blank + ", the Roman government tried to suppress the religious practices of the " + term + " in Gaul.";
        break;
      case "fr-021":
        if (label === "Caesar’s account") return "When Julius Caesar described " + term + " in his account of the campaigns of " + blank + ", he gave the god of war the familiar Roman name Mars.";
        break;
      case "fr-022":
        if (label === "Expansion") return "‘" + term + "’ is the term archaeologists use for a type of large settlement that spread rapidly towards the end of the period " + blank + " in Iron Age Gaul.";
        break;
      case "fr-023":
        if (label === "Helvetian defeat") return "Julius Caesar defeated the migrating Helvetii near " + term + " in " + blank + " after turning towards the capital of the Aedui in search of grain.";
        if (label === "Gallic assembly") return "At an assembly held at " + term + " in " + blank + ", representatives of the Gallic peoples chose Vercingetorix to lead their revolt against Rome despite a rival bid from the Aedui.";
        break;
      case "fr-024":
        if (label === "Avaricum siege") return term + " helped feed the Roman invaders after the siege of Avaricum in " + blank + ", when Caesar’s soldiers captured the grain stored inside the town.";
        break;
      case "fr-025":
        if (label === "Revolt issues") return term + " from the uprising against Rome in " + blank + " includes gold pieces bearing the name of Vercingetorix, the Arvernian leader who united many of the Gallic peoples.";
        break;
      case "fr-026":
        if (label === "Massalia founded") return term + " owed much to the Greek settlers who founded Massalia " + blank + " and planted vines near their port on the site of modern Marseille.";
        if (label === "Lattara imports") return term + " left traces in the Etruscan jars of " + blank + " found at Lattara, where residues in the pottery reveal what merchants brought across the Mediterranean.";
        if (label === "Lattara press") return term + " involved local production as well as imports, according to evidence from a limestone press dating to " + blank + " found at the coastal settlement of Lattara.";
        break;
      case "fr-027":
        if (label === "Caesar’s wars") return "A clue to how people wrote the " + term + " comes from Caesar’s account of the campaigns of " + blank + ", which mentions the use of Greek letters for public records.";
        break;
      case "fr-028":
        if (label === "Early Roman aid") return "Roman soldiers came to the region later called " + term + " in " + blank + " when the Greek city of Massalia appealed for help against its neighbours.";
        if (label === "Coast annexed") return "Rome annexed part of the future province of " + term + " in " + blank + ", securing the coast between the area of modern Montpellier and the Pyrenees.";
        if (label === "Narbo founded") return "The province of " + term + " took its name from Narbo Martius, a colony that Rome founded in " + blank + " at a river crossing on the Via Domitia.";
        break;
      case "fr-029":
        if (label === "Start") return "The " + term + " began in " + blank + " when the migration of the Helvetii gave Julius Caesar a reason to take his army beyond the Roman frontier.";
        if (label === "Alesia") return "The siege of Alesia marked a turning point in the " + term + " in " + blank + ", when the failure of a relief army forced Vercingetorix to surrender.";
        if (label === "Uxellodunum") return "Late in the " + term + ", Roman soldiers besieging Uxellodunum in " + blank + " tunnelled into the hillside to divert the spring that supplied the defenders with drinking water.";
        if (label === "End") return "The " + term + " ended with Caesar’s departure in " + blank + ", by which time formerly independent peoples across Gaul had become subjects of the Roman Republic.";
        break;
      case "fr-030":
        if (label === "Gergovia victory") return term + " defeated Julius Caesar at Gergovia in " + blank + " by using the steep ground above the Roman camps to beat back an assault.";
        if (label === "Surrender") return term + " surrendered to Julius Caesar at Alesia in " + blank + " after a Gallic relief army failed to break through the outer line of Roman fortifications.";
        if (label === "Death") return "The Romans held " + term + " captive until " + blank + ", when Julius Caesar displayed the defeated Gallic commander at his triumph in Rome and had him put to death.";
        break;
      case "fr-031":
        if (label === "Date") return "During the " + term + " in " + blank + ", Julius Caesar surrounded the forces of Vercingetorix and built a second line of defences to hold off a Gallic relief army.";
        break;
      case "fr-032":
        if (label === "Gallic council") return "Julius Caesar summoned a council of Gallic peoples in " + blank + " to meet at Lutetia, a settlement of the " + term + " at a crossing of the Seine.";
        if (label === "Joined revolt") return "The " + term + " joined the revolt against Rome in " + blank + " and faced an army under Titus Labienus, one of Caesar’s commanders, along the Seine.";
        break;
      case "fr-033":
        if (label === "Erected") return "The " + term + " by Aimé Millet went up on Mont Auxois in " + blank + " at the command of Napoleon III, overlooking the site of the Gallic defeat at Alesia.";
        break;
      case "fr-034":
        if (label === "Third Republic") return "The phrase ‘" + term + "’ became familiar to French schoolchildren under the Third Republic, which governed France during " + blank + " and held up Vercingetorix as a model of patriotism.";
        if (label === "Illustrated text") return "In the schoolbook tradition of ‘" + term + "’, an illustration published in " + blank + " showed French pupils the moment when Vercingetorix threw down his weapons before Julius Caesar.";
        break;
      case "fr-035":
        if (label === "Debut") return "The comic hero " + term + " made his debut on " + blank + " in the first issue of the French magazine Pilote, in an adventure that also introduced Obelix.";
        break;
      case "fr-036":
        if (label === "Coast annexed") return "The Mediterranean province of " + term + " grew out of the annexation of coastal territory in " + blank + " that helped secure the route between Italy and Spain.";
        if (label === "Caesar’s wars") return "The territory of " + term + " expanded far beyond the Mediterranean coast during the campaigns of " + blank + ", when Julius Caesar defeated a series of Gallic coalitions.";
        break;
      case "fr-037":
        if (label === "Augustus ruled") return "The " + term + " took shape under the emperor Augustus, whose reign spanned " + blank + ", when Rome organised its conquests beyond the Alps into Aquitania, Lugdunensis and Belgica.";
        break;
      case "fr-038":
        if (label === "Colony founded") return "Lucius Munatius Plancus founded the Roman colony of " + term + " in " + blank + " at the meeting of the Rhône and the Saône, on the site of modern Lyon.";
        if (label === "Altar dedicated") return "Ancient accounts place the dedication of the altar to Rome and Augustus at " + term + " in " + blank + ", on the hill where representatives of the Three Gauls met.";
        if (label === "Claudius born") return "The future emperor Claudius was born at " + term + " on " + blank + ", the day Suetonius associates with the dedication of the altar to Rome and Augustus.";
        if (label === "Persecution") return "Christians living in " + term + " suffered persecution in " + blank + " during the reign of Marcus Aurelius, when the city was still a prosperous centre of Roman government.";
        break;
      case "fr-039":
        if (label === "Founded") return "The foundation of " + term + " dates to " + blank + ", when the Aedui began to replace their old capital at Bibracte with a new town under Roman rule.";
        if (label === "Revolt") return "Julius Sacrovir took control of " + term + " in " + blank + ", hoping that by seizing the pupils in its schools he could win their influential parents over to his revolt.";
        if (label === "Theatre built") return "The Roman theatre at " + term + " dates to " + blank + ", when builders took advantage of a natural slope east of the town centre to lay out its curved seating.";
        break;
      case "fr-040":
        if (label === "Coast annexed") return "Rome secured the approaches to the Pyrenees by annexing coastal territory in " + blank + ", clearing the way for the construction of the " + term + " across southern Gaul.";
        if (label === "Road built") return "Construction of the " + term + " began " + blank + ", when Rome also founded the colony of Narbo Martius at a river crossing on the route to Spain.";
        break;
      case "fr-041":
        if (label === "Built") return "Roman engineers probably built the " + term + " during the period " + blank + " to carry water from a spring near Uzès across the Gardon towards Nîmes.";
        if (label === "World Heritage") return "The " + term + " joined the World Heritage List in " + blank + ", long after water ceased to flow across its three tiers of Roman arches.";
        break;
      case "fr-042":
        if (label === "Arena cleared") return "Of the Roman arenas preserved in " + term + ", the one at Nîmes lost its interior buildings in " + blank + " after centuries of use as a fortress and residential quarter.";
        break;
      case "fr-043":
        if (label === "Avitacum letter") return "In a letter dating to the period " + blank + ", Sidonius Apollinaris invited a friend to visit his " + term + " at Avitacum and described its lakeside dining room.";
        break;
      case "fr-044":
        if (label === "Citizenship") return "The edict that Caracalla issued in " + blank + " gave almost all free " + term + " the legal status that some had previously gained by holding local office.";
        break;
      case "fr-045":
        if (label === "South annexed") return "The establishment of a province in southern Gaul in " + blank + " encouraged " + term + " by bringing Roman soldiers and merchants along the route between Italy and Spain.";
        if (label === "Caesar’s wars") return "The campaigns of Julius Caesar during " + blank + " extended the reach of " + term + " to communities of northern Gaul that retained many of their older political boundaries.";
        if (label === "Citizenship") return "One legal milestone in the history of " + term + " came in " + blank + ", when the emperor Caracalla granted Roman citizenship to almost all free inhabitants of the empire.";
        break;
      case "fr-046":
        if (label === "Boatmen’s pillar") return "An important monument of " + term + " dates to the years " + blank + ", when Parisian boatmen dedicated a pillar to Jupiter during the reign of Tiberius.";
        break;
      case "fr-047":
        if (label === "Spread in Gaul") return "After the campaigns of Julius Caesar during " + blank + ", many inhabitants of Gaul learned " + term + " while continuing to speak the languages of their own communities.";
        if (label === "Strasbourg Oaths") return "The Strasbourg Oaths of " + blank + " preserve an early attempt to write a Romance language of northern Gaul using spelling conventions inherited from " + term + ".";
        break;
      case "fr-048":
        if (label === "Founded") return "The " + term + " began in " + blank + " when troops on the Rhine proclaimed Postumus emperor and his forces seized Cologne from the family of Gallienus.";
        if (label === "Postumus killed") return "The first ruler of the " + term + " died in " + blank + " when his own troops killed him after he put down a challenge to his rule at Mainz.";
        if (label === "Defeated") return "The " + term + " came to an end in " + blank + " when Aurelian defeated Tetricus in Gaul after recovering the eastern territories held by Palmyra.";
        break;
      case "fr-049":
        if (label === "Lyon persecution") return term + " comes into view in a letter sent to Asia Minor after the persecution of " + blank + " by survivors from the churches of Lyon and Vienne.";
        if (label === "Against Heresies") return term + " found a defender in Bishop Irenaeus of Lyon, whose work Against Heresies dates to " + blank + " and appeals to the authority of the apostles.";
        break;
      case "fr-050":
        if (label === "Persecution") return "A letter preserved by Eusebius describes how the " + term + " faced persecution in " + blank + " under Marcus Aurelius, from attacks in the streets to questioning by the governor.";
        break;
      case "fr-051":
        if (label === "Birth") return "The birth of " + term + " at Sabaria in Pannonia dates to " + blank + ", before his childhood in Italy and his service in the Roman army.";
        if (label === "Became bishop") return "The townspeople who chose " + term + " as their bishop in " + blank + " drew him away from the community of monks he had gathered at Ligugé.";
        if (label === "Death") return "After a journey to settle a quarrel among the clergy, " + term + " died on " + blank + " at Candes and his tomb later drew pilgrims to Tours.";
        break;
      case "fr-052":
        if (label === "Lyon bishop") return "Among the earliest known " + term + " was Pothinus, who died during the persecution of " + blank + " at Lyon and was succeeded by the priest Irenaeus.";
        if (label === "Nicaea council") return "The Council of Nicaea in " + blank + " recognised the authority of the bishop of each provincial capital over appointments such as those of the " + term + ".";
        if (label === "Bourges election") return "Among the " + term + " was Sidonius Apollinaris, whom the citizens of Bourges called upon in " + blank + " to help settle a dispute over their choice of bishop.";
        break;
      case "fr-053":
        if (label === "Began") return "Historians traditionally date the start of the " + term + " to " + blank + ", when Roman soldiers murdered Severus Alexander and opened a succession of short imperial reigns.";
        if (label === "Valerian taken") return "During the " + term + " the Persian king Shapur captured Valerian in " + blank + ", leaving Gallienus to confront renewed threats along the Rhine.";
        if (label === "Gaul recovered") return "Aurelian restored imperial rule over Gaul during the " + term + " by defeating Tetricus in " + blank + " at a battle near the town of Châlons.";
        if (label === "Diocletian") return "The accession of Diocletian in " + blank + " marks the conventional end of the " + term + " and the beginning of a reorganisation of Roman government.";
        break;
      case "fr-054":
        if (label === "Strasbourg") return "Leading troops of the " + term + " near Strasbourg in " + blank + ", Julian defeated the Alamanni and carried the fighting across the Rhine.";
        if (label === "Paris") return "Soldiers of the " + term + " proclaimed Julian emperor at Paris in " + blank + " after orders to send troops east to fight the Persians provoked opposition.";
        break;
      case "fr-055":
        if (label === "Visigoths") return "After campaigns in Spain, the Visigoths settled in Aquitaine in " + blank + " as " + term + " whose kings could supply fighting men to Roman commanders.";
        if (label === "Against Attila") return "Among the " + term + " who joined the Roman general Aetius in " + blank + " were the Visigoths under Theodoric, who died fighting the forces of Attila.";
        break;
      case "fr-056":
        if (label === "Settled in Gaul") return "The " + term + " grew from the settlement of a Gothic army in Aquitaine in " + blank + " after Roman commanders recalled the troops from Spain.";
        if (label === "Vouillé") return "The " + term + " lost much of Aquitaine after the battle of Vouillé in " + blank + ", when Clovis defeated Alaric and the Gothic king died in the fighting.";
        if (label === "Muslim conquest") return "The Muslim conquest of Spain began in " + blank + " and brought down the " + term + ", whose rulers had once governed from Toulouse in southern Gaul.";
        break;
      case "fr-057":
        if (label === "Resettled") return "After losing their kingdom on the Rhine, the " + term + " received new lands from the Romans in " + blank + " in the district of Sapaudia near Lake Geneva.";
        if (label === "Conquered") return "The Frankish kings Childebert and Chlotar completed their conquest of the " + term + " in " + blank + ", bringing the Rhône valley under Merovingian rule.";
        break;
      case "fr-058":
        if (label === "Defeated") return "The defeat of " + term + " by Clovis dates to " + blank + ", when the Roman ruler fled from northern Gaul to the Visigothic court in Toulouse.";
        break;
      case "fr-059":
        if (label === "Goths settled") return "One of the kingdoms that emerged during " + term + " grew from the Roman settlement of the Visigoths in " + blank + " in the province of Aquitaine.";
        if (label === "Aetius killed") return "The Roman general Aetius, a leading figure of " + term + ", was killed in " + blank + " after bringing together an alliance strong enough to face Attila.";
        if (label === "Provence ceded") return "One of the last Roman concessions during " + term + " came in " + blank + ", when the imperial government ceded its remaining possessions in Provence to the Visigoths.";
        if (label === "Clovis died") return "By the death of Clovis in " + blank + ", Frankish conquests during " + term + " had brought much of Aquitaine as well as northern territories under Merovingian rule.";
        break;
      case "fr-060":
        if (label === "Citizenship") return "Although Caracalla extended Roman citizenship to almost all free inhabitants in " + blank + ", the " + term + " remained an important unit of local government in Gaul.";
        break;
      case "fr-061":
        if (label === "Salians settled") return "The future emperor Julian reached an agreement with the Salian " + term + " in " + blank + " after they moved into Roman territory west of the Rhine.";
        if (label === "Clovis died") return "By the time Clovis died in " + blank + ", the " + term + " ruled enough of Gaul for each of his four sons to inherit a substantial kingdom.";
        break;
      case "fr-062":
        if (label === "Birth") return "The birth of " + term + " dates to " + blank + ", when his father Childeric ruled a group of Salian Franks from Tournai in northern Gaul.";
        if (label === "Accession") return "When " + term + " succeeded his father Childeric in " + blank + ", he inherited a kingdom centred on Tournai in what is now Belgium.";
        if (label === "Beat Visigoths") return "Victory over the Visigoths at Vouillé in " + blank + " gave " + term + " control of much of Aquitaine and left his rivals a narrow strip along the Mediterranean coast.";
        if (label === "Death") return "When " + term + " died in Paris on " + blank + ", his four surviving sons divided the lands he had brought together through his conquests in Gaul.";
        break;
      case "fr-063":
        if (label === "Traditional date") return "The traditional date of " + blank + " for the " + term + " at Reims rests on a disputed sequence of events linking the king’s conversion with victory over the Alamanni.";
        if (label === "Possible date") return "Some historians place the " + term + " as late as Christmas in " + blank + " on the evidence of a letter from Bishop Avitus of Vienne congratulating the king.";
        break;
      case "fr-064":
        if (label === "Orléans council") return "The " + term + " brought bishops into royal government when Clovis summoned them in " + blank + " to a council in the city of Orléans.";
        break;
      case "fr-065":
        if (label === "Clovis acceded") return "Clovis began his reign over the " + term + " in " + blank + " when he succeeded his father Childeric as ruler of the Salian Franks at Tournai.";
        if (label === "Realm divided") return "After the death of Clovis in " + blank + ", his four sons divided the " + term + " among themselves and sometimes joined forces against their neighbours.";
        if (label === "Pepin acceded") return "Pepin the Short became the first Carolingian ruler of the " + term + " in " + blank + " when he deposed the last king of the Merovingian dynasty.";
        if (label === "Treaty of Verdun") return "The Treaty of Verdun in " + blank + " ended a war among the grandsons of Charlemagne by dividing the lands of the " + term + " into three shares.";
        break;
      case "fr-066":
        if (label === "Probable origin") return "The Salian Franks probably first put the " + term + " into writing in " + blank + ", when Clovis was extending his rule across Gaul.";
        if (label === "Royal dispute") return "When Louis X died in " + blank + ", the claim of his daughter to the French crown raised a question that later lawyers tried to settle by invoking the " + term + ".";
        break;
      case "fr-067":
        if (label === "Clovis succeeds") return "Clovis of the " + term + " succeeded his father Childeric at Tournai in " + blank + " and went on to bring much of Gaul under Frankish rule.";
        if (label === "First partition") return "Four brothers of the " + term + " shared the Frankish kingdom in " + blank + " after the death of their father Clovis left them his conquests in Gaul.";
        if (label === "Supplanted") return "Pepin the Short ended the rule of the " + term + " in " + blank + " when he deposed Childeric and took the Frankish crown for himself.";
        break;
      case "fr-068":
        if (label === "Division") return "The " + term + " in " + blank + " gave the Frankish king’s four sons separate courts at Reims, Orléans, Paris and Soissons after their father died.";
        if (label === "Reunited") return "Chlothar outlived his brothers and in " + blank + " brought the lands they had shared at the " + term + " back under a single ruler.";
        if (label === "Divided again") return "When Chlothar died in " + blank + ", his four sons shared the Frankish realm much as he and his brothers had done at the " + term + ".";
        break;
      case "fr-069":
        if (label === "Eastern kingdom") return "Sigebert received the eastern lands known as " + term + " in " + blank + " when he and his brothers divided the kingdom of their father Chlothar.";
        if (label === "Tertry victory") return "Pepin of Herstal led the forces of " + term + " to victory at Tertry in " + blank + ", extending his authority over the western kingdom of Neustria.";
        break;
      case "fr-070":
        if (label === "Birth") return "Born in " + blank + ", probably at Clermont, " + term + " belonged to a prominent family in Gaul that had already supplied the church with several bishops.";
        if (label === "Bishop") return "When " + term + " became a bishop in " + blank + ", he took charge of a city famous for the shrine of Saint Martin and the miracles attributed to him.";
        if (label === "Trial") return "An accusation that " + term + " had slandered Queen Fredegund brought the bishop to trial in " + blank + " during the reign of her husband Chilperic.";
        if (label === "Death") return "The bishop and historian " + term + " died probably on " + blank + " in the city where he had spent years recording the deeds of Frankish kings.";
        break;
      case "fr-071":
        if (label === "Frankish code") return "The Salian Franks probably began writing down their laws in " + blank + ", giving us a record of how the " + term + " owed for a killing varied with social rank.";
        break;
      case "fr-072":
        if (label === "Provence gained") return "The Frankish kings gained a Mediterranean port for " + term + " in " + blank + ", when the Ostrogoths handed over Provence and the harbour of Marseille.";
        if (label === "Eastern conflict") return "An attack on Frankish merchants at the eastern limits of " + term + " led to a military campaign in " + blank + " against the Slavs under Samo.";
        break;
      case "fr-073":
        if (label === "Founder exiled") return "After the expulsion of Columbanus in " + blank + ", Eustace took charge of " + term + " and continued the work of its Irish founder in eastern Gaul.";
        break;
      case "fr-074":
        if (label === "Birth") return "Born in Leinster in " + blank + ", the Irish monk " + term + " trained at Bangor before crossing the sea to establish religious communities in Gaul.";
        if (label === "Left Ireland") return "The abbot " + term + " left Ireland in " + blank + " with a company of 12 monks who helped him establish religious communities in Gaul.";
        if (label === "Expelled") return "The expulsion of " + term + " from Luxeuil in " + blank + " followed disputes with Frankish bishops over the date of Easter and with the king over his conduct.";
        if (label === "Death") return "The Irish abbot " + term + " died on " + blank + " at Bobbio in Italy, where a gift of land from the Lombard king had allowed him to found a monastery.";
        break;
      case "fr-075":
        if (label === "Birth") return "Born in " + blank + ", " + term + " was a son of the Frankish king Chlothar and began his own reign in the eastern kingdom of Austrasia.";
        if (label === "Austrasian king") return "Leading families in Austrasia wanted a ruler with a court of his own in their lands, and in " + blank + " the Frankish king sent his son " + term + " to govern them.";
        if (label === "Frankish king") return "After the death of his father Chlothar in " + blank + ", " + term + " gained the wider Frankish kingship and moved his court west from Austrasia to Paris.";
        if (label === "Death") return "The Frankish king " + term + " died on " + blank + " and was buried at the abbey of Saint-Denis near Paris, a house he had generously supported.";
        break;
      case "fr-076":
        if (label === "Usual start") return "The period of the " + term + " is usually dated from the death of Dagobert in " + blank + ", when leading nobles governed on behalf of his young sons.";
        if (label === "Last king ousted") return "Pepin the Short deposed the last of the " + term + " in " + blank + ", sending Childeric to a monastery and founding a new Frankish royal line.";
        break;
      case "fr-077":
        if (label === "Tertry victory") return "Pepin of Herstal, the " + term + " in Austrasia, defeated his western rivals at Tertry in " + blank + " and extended his authority into Neustria.";
        if (label === "Pepin elected") return "The Franks elected Pepin the Short as king in " + blank + ", giving the " + term + " the royal title to match the power he already held.";
        break;
      case "fr-078":
        if (label === "Birth") return "Born in " + blank + ", " + term + " was a son of Pepin of Herstal who fought for control of the Frankish kingdoms after his father died.";
        if (label === "Mayor") return "From " + blank + ", " + term + " held the office of mayor of the palace in Austrasia and fought to establish his authority over the other Frankish kingdoms.";
        if (label === "Tours victory") return "The Franks under " + term + " defeated a Muslim army from Spain in " + blank + " between Poitiers and Tours, strengthening their influence in neighbouring Aquitaine.";
        if (label === "Death") return "Before his death at Quierzy on " + blank + ", " + term + " arranged for his sons Pepin and Carloman to divide responsibility for governing the Frankish lands.";
        break;
      case "fr-079":
        if (label === "Date") return "Charles Martel led the Franks to victory at the " + term + " in " + blank + " against an army that had marched north from the Umayyad territories in Spain.";
        break;
      case "fr-080":
        if (label === "King of Franks") return "The last Merovingian king " + term + " ruled during the years " + blank + " until Pepin the Short deposed him and took the Frankish crown himself.";
        if (label === "Death") return "The last Merovingian king " + term + " died in " + blank + " after Pepin the Short had stripped him of his crown and sent him to a monastery.";
        break;
      case "fr-081":
        if (label === "Birth") return "Born in " + blank + ", " + term + " succeeded his father Charles Martel as one of the chief officers of the Frankish kingdom alongside his brother Carloman.";
        if (label === "Accession") return "The Franks elected " + term + " as their king in " + blank + " after he removed Childeric, the last of the long-haired Merovingian rulers.";
        if (label === "Papal anointing") return "At Saint-Denis in " + blank + ", Pope Stephen anointed " + term + " and his sons Charles and Carloman while seeking Frankish help against the Lombards in Italy.";
        if (label === "Death") return "The death of " + term + " at Saint-Denis on " + blank + " left the Frankish kingdom to his two sons, Charles and his younger brother Carloman.";
        break;
      case "fr-082":
        if (label === "Election") return "The election of Pepin the Short as king at Soissons in " + blank + " marked the " + term + " that ended Merovingian rule over the Franks.";
        if (label === "Sons anointed") return "Pope Stephen strengthened the new dynasty after the " + term + " by anointing Pepin and both his sons in " + blank + " at the abbey of Saint-Denis.";
        break;
      case "fr-083":
        if (label === "First meeting") return "The negotiations that led to the " + term + " began at Ponthion on " + blank + " when Pope Stephen met the Frankish king to seek help against the Lombards.";
        if (label === "Promise") return "At Quierzy in " + blank + ", the Frankish king made the promise known as the " + term + " to secure territory in Italy for Pope Stephen.";
        if (label === "Settlement") return "The settlement imposed on the Lombard king Aistulf in " + blank + " gave effect to the " + term + " and helped lay the foundations of the Papal States.";
        break;
      case "fr-084":
        if (label === "Birth") return "The Frankish king " + term + " was born in " + blank + ", one of two sons of Pepin the Short who would inherit their father’s kingdom together.";
        if (label === "Frankish king") return "After the death of Pepin the Short in " + blank + ", " + term + " became king of the Franks alongside his younger brother Carloman.";
        if (label === "Emperor") return "Pope Leo placed an imperial crown on the head of " + term + " on " + blank + " in Rome as the assembled Romans acclaimed the Frankish king as emperor.";
        if (label === "Death") return "The emperor " + term + " died at Aachen on " + blank + " and was buried in the church he had built beside his palace near the hot springs.";
        break;
      case "fr-085":
        if (label === "Pope attacked") return "A violent attack on Pope Leo in Rome in " + blank + " sent him across the Alps to seek Frankish help before the " + term + ".";
        if (label === "Coronation") return "At the " + term + " on " + blank + ", Pope Leo placed a crown on the Frankish king’s head in Saint Peter’s and the assembled Romans acclaimed him as emperor.";
        if (label === "East recognises") return "Only in " + blank + ", after years of conflict following the " + term + ", did the emperor in Constantinople recognise his Frankish rival’s imperial title.";
        break;
      case "fr-086":
        if (label === "School reforms") return "Charlemagne called for the establishment of schools in one of his " + term + " in " + blank + " as part of a wider effort to improve the education of the clergy.";
        if (label === "Envoys’ orders") return "Among the " + term + " issued by Charlemagne in " + blank + " was an order to his envoys to stop counts from letting their relatives escape military service.";
        break;
      case "fr-087":
        if (label === "Inspection rules") return "The emperor Charlemagne issued orders in " + blank + " for the " + term + " to investigate abuses by local officials and bring difficult cases to his attention.";
        break;
      case "fr-088":
        if (label === "Flourished") return "The " + term + " flourished during the years " + blank + " as scholars at court and in monasteries improved the teaching of Latin and copied ancient texts.";
        if (label === "Schools decree") return "A decree issued by Charlemagne in " + blank + " promoted the " + term + " by calling for schools where boys could learn to read the books of the church.";
        if (label === "Alcuin at Tours") return "The scholar Alcuin helped spread the " + term + " through his work at Tours during the years " + blank + ", when he headed the abbey of Saint Martin.";
        break;
      case "fr-089":
        if (label === "Example") return "The Gospels of Lothair, copied at Tours in " + blank + ", show how scribes at the abbey of Saint Martin used the clear script known as " + term + ".";
        break;
      case "fr-090":
        if (label === "Assembly") return "Charlemagne called an assembly at " + term + " in " + blank + ", bringing leading figures in his empire to one of his favourite residences near the hot springs.";
        if (label === "Charlemagne died") return "Charlemagne died at " + term + " on " + blank + " and was buried beside his palace in the octagonal church that still forms the heart of the cathedral.";
        if (label === "Otto I crowned") return "The coronation of Otto at " + term + " in " + blank + " began a long series of ceremonies in which German kings laid claim to the legacy of Charlemagne.";
        break;
      case "fr-091":
        if (label === "Birth") return "Born at Chasseneuil near Poitiers on " + blank + ", " + term + " became king of Aquitaine as a child and later inherited the Frankish empire.";
        if (label === "Co-emperor") return "Charlemagne made " + term + " joint emperor at Aachen on " + blank + " after the deaths of two older sons left Louis as heir to the empire.";
        if (label === "Sole emperor") return "On " + blank + " the death of Charlemagne left " + term + " sole ruler of the empire and free to begin reforms at the imperial court in Aachen.";
        if (label === "Death") return "When " + term + " died on " + blank + " on the island of Petersau in the Rhine, his surviving sons renewed their struggle for control of the empire.";
        break;
      case "fr-092":
        if (label === "Fontenoy") return "Before exchanging the " + term + ", Charles the Bald and Louis the German defeated their brother Lothar at Fontenoy on " + blank + " in a battle that Nithard witnessed.";
        if (label === "Oaths sworn") return "Charles the Bald and Louis the German swore the " + term + " on " + blank + " to pledge their support for one another against their elder brother Lothar.";
        break;
      case "fr-093":
        if (label === "Agreed") return "Three grandsons of Charlemagne agreed to the " + term + " in " + blank + ", dividing the empire into western, middle and eastern kingdoms under separate rulers.";
        break;
      case "fr-094":
        if (label === "Partition") return "The division of the Frankish empire at Verdun in " + blank + " gave Charles the Bald control of " + term + ", including Aquitaine and the lands around Paris.";
        if (label === "Odo elected") return "The leading men of " + term + " elected Odo king in " + blank + " after the count had distinguished himself by defending Paris against a Viking fleet.";
        if (label === "New dynasty") return "Hugh Capet became king of " + term + " in " + blank + ", beginning a dynasty that would occupy the throne much longer than earlier rivals of the Carolingians.";
        break;
      case "fr-095":
        if (label === "Paris attacked") return "During the " + term + ", a Scandinavian fleet rowed up the Seine to attack Paris in " + blank + ", revealing how vulnerable the inland city was to seaborne raiders.";
        if (label === "Bridges built") return "To obstruct the passage of ships during the " + term + ", the Franks built bridges in " + blank + " linking the island at the heart of Paris to both riverbanks.";
        if (label === "Siege begins") return "One of the longest sieges of the " + term + " began on " + blank + " when a large fleet reached the fortified bridges blocking the Seine at Paris.";
        if (label === "Siege ends") return "In " + blank + " the emperor Charles the Fat paid silver to end the siege of Paris, one of the most sustained attacks of the " + term + ".";
        break;
      case "fr-096":
        if (label === "Agreement") return "Under the " + term + " in " + blank + ", the West Frankish king Charles the Simple recognised Rollo’s control of lands along the lower Seine around Rouen.";
        break;
      case "fr-097":
        if (label === "Birth") return "Born in " + blank + " as the youngest son of Louis the German, " + term + " eventually held kingdoms on both sides of the Rhine.";
        if (label === "Emperor") return "During his imperial reign of " + blank + ", " + term + " briefly reunited most of Charlemagne’s former lands before a rebellion broke his hold on the eastern kingdom.";
        if (label === "Deposed") return "A revolt in the eastern Frankish kingdom in " + blank + " brought down " + term + " and transferred power to his nephew Arnulf at the end of a brief imperial reunion.";
        if (label === "Death") return "The deposed emperor " + term + " died at Neidingen on " + blank + ", shortly after a rebellion in the eastern kingdom had brought his nephew Arnulf to power.";
        break;
      case "fr-098":
        if (label === "Baldwin I") return "Baldwin Iron Arm, the first known " + term + ", ruled during the years " + blank + " after marrying Judith, daughter of the West Frankish king Charles the Bald.";
        if (label === "Baldwin II") return "Baldwin II held office as " + term + " during the years " + blank + " and extended the influence of the family that his father Baldwin Iron Arm had established.";
        if (label === "Arnulf I") return "During the years " + blank + " Arnulf I held the title of " + term + " and used his patronage of monasteries to strengthen the position of his dynasty.";
        break;
      case "fr-099":
        if (label === "Birth") return "Born in " + blank + " to Lothar and Emma, " + term + " became the last member of the Carolingian dynasty to rule the western Frankish kingdom.";
        if (label === "Crowned") return "Lothar had his son " + term + " crowned on " + blank + " to give the boy a public claim to royal authority during his father’s lifetime.";
        if (label === "Sole king") return "The death of Lothar on " + blank + " left " + term + " as sole ruler of the western Frankish kingdom after several years of shared kingship.";
        if (label === "Death") return "A hunting accident led to the death of " + term + " on " + blank + " and opened the way for the election of Hugh Capet as king.";
        break;
      case "fr-100":
        if (label === "Western division") return "The Latin word Francia, the source of the modern " + term + ", came to designate the western kingdom that Charles the Bald received in " + blank + " at Verdun.";
        break;
    }
    if (id === "rm-335") {
      if (label === "Jerusalem taken") return "In the course of " + term + ", Roman forces took Jerusalem in " + blank + " after a three-month siege of the Temple, whose treasure Pompey left untouched according to Josephus.";
      if (label === "Syria annexed") return "The annexation of Syria in " + blank + " as part of " + term + " deposed Antiochus XIII after rival Seleucid princes proved unable to keep order.";
      if (label === "Ratified") return "After delays in the Senate, a law passed in " + blank + " during Caesar’s consulship ratified all the decrees of " + term + " at once.";
    }
    if (id === "jp-721") {
      if (label === "Exile government") return "After nationwide protests failed to win freedom from Japanese rule, the " + term + " established a provisional government in exile on " + blank + " in Shanghai.";
      if (label === "Cairo pledge") return "The Allied pledge at Cairo on " + blank + " promised the " + term + " a free and independent Korea but left the timing open with the words ‘in due course’.";
    }
    if (id === "rm-369") {
      if (label === "Amnesty") return "Two days after the assassination on the " + term + ", the Roman Senate granted Caesar’s killers an amnesty on " + blank + ", before his funeral turned the crowd against them.";
      if (label === "Funeral") return "At the funeral of Julius Caesar on " + blank + ", the crowd turned against the men who had killed him on the " + term + ", despite the Senate’s amnesty.";
    }
    if (id === "ww2-705" && label === "First camps") return "In " + blank + " workers from Grenoble settled on a farm at Ambel, establishing the first camp of the Vercors " + term + " for men resisting forced labour in Germany.";
    if (id === "jp-721" && label === "Itō shot") return "An Jung-geun struck an early blow for the " + term + " in " + blank + " when he shot Itō Hirobumi, the statesman who had led Japan’s takeover of Korea.";
    if (id === "jp-061") {
      if (label === "Era") return "During the " + term + ", conventionally dated to " + blank + ", Japan’s rulers adopted Buddhism, used writing to run the government and sent embassies to China.";
      if (label === "First temple") return "Craftsmen sent by the Korean kingdom of Baekje helped build Japan’s first Buddhist temple during " + blank + ", around the beginning of the " + term + ".";
    }
    if (id === "jp-869" && label === "Peace treaty") return "The peace treaty signed in San Francisco on " + blank + " recognised the need for " + term + " but judged Japan’s resources insufficient, and most Allies waived their claims.";
    if (id === "us-608") {
      if (label === "Bureau created") return "On " + blank + " the War Department created a bureau to organise the Black regiments of the Union army that became known as the " + term + ".";
      if (label === "Equal pay act") return "An act of " + blank + " granted equal pay to the " + term + ", but only men free before the war were owed it from enlistment.";
    }
    if (id === "rm-062" && label === "Replaced") return "Caesar’s new calendar replaced the " + term + " on " + blank + ", ending a system under which priests could add a month to lengthen an official’s term.";
    if (id === "wh-589" && label === "Reached Europe") return "The " + term + " reached eastern Europe in " + blank + ", riding in from the steppe as mounted archers and herders who went on to build a short-lived empire.";
    if (id === "us-667" && label === "Whose land") return "The Fort Laramie treaty of " + blank + " reserved for the Sioux the very land where Custer’s expedition later found gold and set off the " + term + ".";
    if (id === "cnh-278" && label === "Heir") return "The warlord Cao Cao named " + term + " his heir in " + blank + " after hesitating between him and his younger brother Cao Zhi, a gifted poet.";
    if (id === "rm-369" && label === "Caesar killed") return "The " + term + " became synonymous with assassination on " + blank + " when conspirators stabbed Julius Caesar at a Senate meeting in a hall beside Pompey’s theatre.";
    if (id === "ww2-705" && label === "Vercors crushed") return "German forces crushed the " + term + " in the Vercors in " + blank + ", capturing a resistance cave hospital and killing wounded fighters, doctors and nurses.";
    if (id === "cnh-770") {
      if (label === "Chen Wangting") return "A historian traced the origins of " + term + " to Chen Wangting, who lived during " + blank + " and came from Chen Village in the Chinese province of Henan.";
      if (label === "Simplified form") return "China’s state sports bureau devised a simplified form of " + term + " in " + blank + " so that members of the public could learn the routine.";
      if (label === "UNESCO list") return "UNESCO added " + term + " to its list of humanity’s intangible cultural heritage on " + blank + ", tracing the practice to Wenxian county in the Chinese province of Henan.";
    }
    if (id === "wh-466" && label === "Roman") return "The Roman general Pompey made " + term + " part of a new province in " + blank + ", after the city had passed through Assyrian, Babylonian, Persian and Greek hands.";
    if (id === "rm-480" && label === "Natural History") return "The Natural History of " + term + " appeared in " + blank + ", a work in 37 books dedicated to Titus that readers copied in full for over a thousand years.";
    if (id === "us-411" && label === "San Francisco") return prefix.startsWith("nearly")
      ? "The California gold rush turned San Francisco into a " + term + " that held nearly 25,000 people by the end of " + blank + ", many living in tents or wooden huts."
      : "By " + blank + " the population of San Francisco, a " + term + " transformed by the California gold rush, had risen from nearly 25,000 to about 36,000.";
    if (id === "ru-576") {
      if (label === "Voting (OS)") return "By the Russian calendar, voting in the " + term + " was set for " + blank + ", less than three weeks after the Bolsheviks seized power.";
      if (label === "Voting (NS)") return "By the Western calendar, voting in the " + term + " was set for " + blank + ", though some districts went to the polls later.";
    }
    if (id === "rm-926") {
      if (label === "Julius Caesar") return "In an early example of Roman " + term + ", Julius Caesar officially became a god in " + blank + ", two years after his murder.";
      if (label === "Augustus") return "After the funeral of Augustus in " + blank + ", a senator claimed to have seen him rise to heaven, supporting the emperor’s " + term + ".";
      if (label === "Last on coins") return "The Roman emperor Constantine, who died in " + blank + " after receiving baptism, was the last ruler whose " + term + " was commemorated on coins.";
    }
    if (id === "us-638") {
      if (label === "First opened") return "The first " + term + " opened in Alexandria, Virginia, in " + blank + ", when Union troops took the city and Black women who had taught in secret began teaching openly.";
      if (label === "Recorded size") return "By " + blank + " the Freedmen’s Bureau counted 122,317 pupils in 2,571 " + term + ", with freed people paying some or all of the costs at over a thousand schools.";
      if (label === "Bureau aid ended") return "Federal support for " + term + " dwindled as the Freedmen’s Bureau’s school work ended in " + blank + " and southern states set up segregated public schools.";
    }
    if (id === "us-921" && label === "Debate ended") return "After 60 working days of debate on the " + term + ", senators voted 71 to 29 on " + blank + " to end the debate, a first for a civil rights bill.";
    if (id === "ru-897") {
      if (label === "Decree") return "The decree that launched " + term + " on " + blank + " required illiterate people aged eight to fifty to learn to read and write in Russian or their native language.";
      if (label === "Commission") return "To run the Soviet literacy campaign known as " + term + ", the education commissariat set up a commission in " + blank + " to oversee schools, train teachers and publish primers.";
    }
    if (id === "ru-704") {
      if (label === "Cosmonaut") return "The Soviet pilot " + term + " served as a cosmonaut during " + blank + ", having been chosen for the first group of twenty and then for the first Vostok flights.";
      if (label === "Vostok 1") return "On " + blank + " the Soviet pilot " + term + " became the first person to fly in space when he completed a single orbit of Earth aboard Vostok 1.";
    }
    if (id === "ru-036") {
      if (label === "Seat at Kyiv") return "Tradition dates the founding of " + term + " to " + blank + ", when Oleg seized power in Kyiv, a centre of trade along the rivers of eastern Europe.";
      if (label === "Ended") return "The Mongol siege of Kyiv in " + blank + " is often taken to mark the end of " + term + ", and the Novgorod Chronicle calls it the city’s final calamity.";
    }
    if (id === "ww2-903") {
      if (label === "Purple in use") return "Japan began using the diplomatic cipher machine known as Purple in " + blank + ", providing the main source of the American intelligence codenamed " + term + ".";
      if (label === "Purple broken") return "A pattern that Genevieve Grotjan spotted in " + blank + " helped American analysts read Japanese diplomatic messages sent in Purple, the main source of intelligence codenamed " + term + ".";
      if (label === "Atlantic Wall") return "A message intercepted on " + blank + " as part of " + term + " described German positions along the Atlantic Wall and helped Eisenhower’s staff plan the invasion of Normandy.";
    }
    if (id === "us-411" && label === "Virginia City") return "The Nevada " + term + " of Virginia City grew so fast on silver and gold that by " + blank + " it and nearby Gold Hill had a combined population of 25,000.";
    if (id === "wh-309") {
      if (label === "First inscribed") return "The oldest inscriptions in " + term + " date to " + blank + ", including one on a stone from Tel Dan in Israel that mentions the house of David.";
      if (label === "Egyptian papyri") return "Egypt’s dry climate preserved papyri written in " + term + " during " + blank + " by a Jewish community at Elephantine, where Greek later replaced the language.";
      if (label === "Neo-Aramaic") return "Modern forms of " + term + " known as Neo-Aramaic have been spoken since " + blank + " by communities of Christians, Jews and Mandaeans and still have perhaps half a million speakers.";
    }
    if (id === "rm-508" && label === "Agrippa's temple") return "Marcus Agrippa built the first " + term + " in Rome during " + blank + ", a period inferred from an inscription naming his third consulship and a report by Cassius Dio.";
    if (id === "jp-060") {
      if (label === "Embassies") return "The " + term + " sent embassies to the southern Chinese court during " + blank + ", according to the Song shu, which calls the rulers Zan, Chin, Sei, Ko and Bu.";
      if (label === "Recorded in") return "The Chinese Song shu recorded the " + term + " in the " + blank + ", naming five rulers who sent envoys from the Japanese archipelago to the southern court.";
    }
    if (id === "wh-311") {
      if (label === "Archaic period") return "The Archaic period of " + term + " spanned roughly " + blank + ", when cities that governed themselves shared a language, gods and sacrifices with their neighbours.";
      if (label === "Classical period") return "The Classical period of " + term + " spanned " + blank + ", encompassing the democracy of Athens and ending with the death of Alexander the Great.";
      if (label === "Hellenistic") return "In the Hellenistic period of " + term + ", dated to " + blank + ", cities continued to exist under royal dynasties such as the Ptolemies and Seleucids.";
    }
    if (id === "wh-352") {
      if (label === "Start") return "The " + term + " began in " + blank + " when gladiators escaped from a training school at Capua armed with kitchen knives and spits.";
      if (label === "End") return "Spartacus died in the last battle of the " + term + " in " + blank + ", after which the Romans crucified thousands of captives along the road from Capua to Rome.";
    }
    if (id === "wh-764") {
      if (label === "Drafted") return "Four lawyers drafted the " + term + " during " + blank + ", seeking a single set of civil laws for regions that had followed different legal traditions.";
      if (label === "Promulgated") return "France promulgated the " + term + " on " + blank + ", giving the country a single set of written civil laws governing people, property and contracts.";
    }
    if (id === "wh-884") {
      if (label === "Hague ban") return "The Hague agreement of " + blank + " restricted " + term + " by forbidding shells designed solely to spread choking gas among the opposing troops.";
      if (label === "First big attack") return "The first large attack with deadly gas in modern " + term + " came on " + blank + " near Ypres, where German troops opened thousands of chlorine cylinders.";
      if (label === "Geneva Protocol") return "The Geneva Protocol of " + blank + " restricted " + term + " by banning the use of gas in war, a weapon that had killed soldiers in the trenches.";
    }
    if (id === "wh-947") {
      if (label === "Early use") return "Mrs Philip Snowden used the expression " + term + " in " + blank + " in an account of a Labour and trade union delegation’s journey to Russia.";
      if (label === "Fulton speech") return "Winston Churchill made the phrase " + term + " famous in a speech on " + blank + " at Westminster College in Fulton, Missouri, where President Truman introduced him.";
      if (label === "Berlin wired") return "Barbed wire divided Berlin on " + blank + ", turning the border between the two parts of the city into a physical barrier along the " + term + ".";
      if (label === "Hungary opened") return "Hungary opened a gap in the " + term + " on " + blank + " by taking down the barbed wire that had helped to divide Europe into two blocs.";
    }
    if (id === "ru-391" && label === "End") return "The " + term + " ended on " + blank + " by the Julian calendar, when Russia and Sweden signed the peace at Fredrikshamn, now the Finnish town of Hamina.";
    if (id === "ru-731") {
      if (label === "Prices freed") return "As part of the " + term + ", the Russian government lifted price controls on " + blank + " for about 90% of final goods and services.";
      if (label === "Gaidar in office") return "Yegor Gaidar served in the Russian government during " + blank + ", the period in which he launched the " + term + " to dismantle Soviet economic controls.";
    }
    if (id === "ko-780") {
      if (label === "Start") return "The " + term + " began on " + blank + " as United Nations troops withdrew by sea from northeastern Korea and thousands of civilians followed them to the harbour.";
      if (label === "End") return "The last ships of the " + term + " sailed on " + blank + " after naval guns helped to protect the troops defending the perimeter around the harbour.";
    }
    if (id === "us-971") {
      if (label === "Break-in") return "The break-in that set off the " + term + " took place on " + blank + ", when police found five men carrying bugging equipment in Democratic National Committee offices.";
      if (label === "Tapes ruling") return "The Supreme Court ruled unanimously on " + blank + " that President Nixon had to turn over recordings sought by investigators in the " + term + ".";
      if (label === "Nixon resigned") return "Richard Nixon resigned on " + blank + " during the " + term + " after a recording revealed that he had agreed to use the CIA to block the FBI investigation.";
    }
    if (id === "in-469" && label === "Sikh Guru") return "The tenure of " + term + " as the tenth and last human Guru of the Sikhs spanned " + blank + ", during which he founded the Khalsa.";
    if (id === "in-658" && label === "Congress chief") return "The Bengali nationalist " + term + " served as president of the Indian National Congress during " + blank + " before a break with Gandhi’s supporters pushed him out.";
    if (id === "gr-822") {
      if (label === "Birth") return "The mathematician " + term + " is said to have been born during " + blank + " at Perga in southern Turkey, when Ptolemy III ruled Egypt.";
      if (label === "Active") return "The Greek mathematician " + term + " worked in the " + blank + ", studying the curves made by cutting a cone in his eight books on conics.";
    }
    if (id === "jp-766" && label === "Fight to the end") return "The " + term + " adopted a policy on " + blank + " in the emperor’s presence that called on the whole Japanese nation to fight to the end.";
    if (id === "gr-006" && label === "New palaces") return "The New Palace phase of " + term + " spanned " + blank + ", when rebuilt palaces on Crete helped extend the island’s influence across the Aegean.";
    if (id === "wh-737" && label === "Losses in 1892") return "The French invasion of the " + term + " in " + blank + " cost an estimated 2,000 to 4,000 Dahomean soldiers their lives in seven weeks of fighting.";
    if (id === "ru-098" && label === "City fell") return "The Mongol " + term + " ended on " + blank + " with the fall of the city that housed the metropolitan of all Rus’.";
    if (id === "wh-838" && label === "Delhi stormed") return "British forces stormed Delhi on " + blank + " during the " + term + " and later exiled Bahadur Shah Zafar, the last Mughal emperor, to Burma.";
    if (id === "wh-940") {
      if (label === "Hiroshima bombed") return "The first of the " + term + " took place on " + blank + ", when the United States dropped a uranium bomb on Hiroshima.";
      if (label === "Nagasaki bombed") return "The second of the " + term + " took place on " + blank + ", when cloud obscured Kokura and the American crew dropped its plutonium bomb on Nagasaki.";
    }
    if (id === "ww2-373" && label === "Gustloff sunk") return "The Wilhelm Gustloff sank on " + blank + " during the " + term + ", one of about 80 ships lost as civilians fled the Soviet advance.";
    if (id === "ww2-681" && label === "Rebuilding began") return "Reconstruction after the " + term + " began in " + blank + " near Prague, where German police and SS men had destroyed a Czech mining village in reprisal for Heydrich’s assassination.";
    if (id === "ww2-787" && label === "DP camps closed") return "By " + blank + " most of the camps that had housed Jewish " + term + " as displaced persons in Germany, Austria and Italy had closed.";
    if (id === "ko-135" && label === "Term proposed") return "Yu Deuk-gong first argued for the " + term + " in " + blank + " in a preface that criticised Goryeo for neglecting to write the history of Balhae.";
    if (id === "us-432" && label === "Written") return "Sarah Grimké wrote the 15 public " + term + " during " + blank + ", addressing the rights and condition of women in a series first printed in a newspaper.";
    if (id === "us-496" && label === "Gabriel hanged") return "The leader of " + term + " was hanged in Richmond on " + blank + " after an enslaved crewman gave him away following his escape by ship to Norfolk.";
    if (id === "us-804" && label === "Name spread") return "The name " + term + " caught on after Franklin Roosevelt used it in a radio address on " + blank + " to describe the rush of events early in his presidency.";
    if (id === "ru-581" && label === "Mirbach killed") return "The assassination of Count Mirbach, the German ambassador, on " + blank + " set off the " + term + " in Moscow, an armed revolt by the Left Socialist-Revolutionaries.";
    if (id === "ru-706" && label === "Anadyr approved") return "Moscow approved Operation Anadyr on " + blank + " before the " + term + ", intending to deter an American invasion of Cuba by stationing Soviet missiles there.";
    if (id === "ru-724" && label === "Ceaușescu killed") return "During the Eastern European " + term + " that brought down communist governments, Nicolae Ceaușescu and his wife were executed on " + blank + " after a hasty trial in Romania.";
    if (id === "ko-216" && label === "Goguryeo falls") return "Silla and Tang China brought down Goguryeo in " + blank + " during the " + term + ", having already defeated the kingdom of Baekje together.";
    if (id === "in-662") {
      if (label === "Leaders arrested") return "The government arrested Gandhi and other Congress leaders on " + blank + " at the start of the " + term + ", shortly after he urged his listeners to act as free people.";
      if (label === "Gandhi released") return "After his arrest during the " + term + ", Gandhi remained a prisoner at the Aga Khan Palace in Poona until " + blank + " when the authorities released him.";
    }
    if (id === "in-682" && label === "Dominions formed") return "The " + term + " created the two independent dominions of India and Pakistan on " + blank + ", dividing the provinces of Bengal and Punjab between them.";
    if (id === "jp-959" && label === "Kangien opened") return "The opening of Kangien in Kyushu in " + blank + " helped spread " + term + " beyond the samurai, drawing more than 4,800 students from almost every province over its lifetime.";
    if (id === "ko-801" && label === "In power") return "The " + term + " grew during Kim Il-sung’s rule in " + blank + ", as he removed rivals who could challenge his account of how Korea won its independence.";
    if (id === "wh-147") {
      if (label === "Flourished") return "The " + term + " flourished during " + blank + " along the middle Yellow River in northern China, with more than 3,000 sites in Henan alone.";
      if (label === "First dug") return "The geologist Johan Gunnar Andersson excavated the site that gave the " + term + " its name in " + blank + " at Yangshao in western Henan.";
    }
    if (id === "wh-334") {
      if (label === "Wider view") return "One broader definition places the " + term + " in " + blank + ", from Alexander’s invasion of Persia to the defeat of Antony and Cleopatra at Actium.";
      if (label === "Usual dates") return "Historians conventionally date the " + term + " to " + blank + ", from the death of Alexander the Great to that of Cleopatra VII of Egypt.";
    }
    if (id === "wh-812") {
      if (label === "Began") return "The " + term + " began on " + blank + " when Confederate guns opened fire on Fort Sumter in South Carolina, prompting four more states to join the Confederacy.";
      if (label === "Lee surrenders") return "Robert E Lee surrendered at Appomattox Court House in Virginia on " + blank + ", usually taken as the end of the " + term + " despite weeks of further fighting.";
      if (label === "Slavery ended") return "After the " + term + ", the United States ratified the 13th Amendment on " + blank + ", abolishing slavery except as a punishment for crime.";
    }
    if (id === "bio-109") {
      if (label === "First culture") return "The first successful experiment in " + term + " took place in " + blank + ", when researchers kept frog embryo cells alive in body fluid to study how nerve fibres grow.";
      if (label === "HeLa line") return "Human " + term + " became more reliable in " + blank + " when tumour cells from Henrietta Lacks kept dividing in the laboratory and became the HeLa line.";
    }
    if (id === "astro-475" && label === "Pulses resolved") return "A high-speed recording of " + term + " made on " + blank + " revealed that its signal consisted of short pulses spaced about 1.34 seconds apart.";
    if (id === "rm-289" && label === "Later uses" && hint) {
      const opponent = hint.startsWith("date 1") ? "Saturninus" : hint.startsWith("date 2") ? "Catiline" : "Julius Caesar";
      return "The Roman Senate invoked the " + term + " against " + opponent + " in " + blank + ", using its strongest emergency measure against someone it regarded as an enemy at home.";
    }
    if (id === "ru-742" && label === "Ukraine cut-offs") return hint?.startsWith("date 1")
      ? "A dispute over gas prices between " + term + " and Ukraine in " + blank + " reduced supplies to Central and Western Europe and raised doubts over Russia’s reliability."
      : "In " + blank + " a dispute between " + term + " and Ukraine stopped gas deliveries to 18 European countries, leaving many people in the Balkans without heating.";
    if (id === "ru-897" && label === "Census") return hint?.startsWith("date 1")
      ? "During the Soviet literacy campaign known as " + term + ", the census of " + blank + " found that 76.3% of town dwellers could read, compared with 45.2% of rural residents."
      : "Despite claims that " + term + " had made literacy nearly universal, the Soviet census of " + blank + " found that just 66% of women could read.";
    if (id === "ru-969" && label === "Bell tower") return "The " + (hint?.startsWith("date 1") ? "earlier" : "later") + " of the two dates given for the bell tower at the " + term + " is " + blank + ", alongside two wooden churches on an island in Lake Onega.";
    if (id === "in-472" && label === "Bernier writes") return "François Bernier described the pressures behind the " + term + " in " + (hint?.startsWith("date 1") ? "the years " : "the ") + blank + ", explaining why officials squeezed peasants for money before their assignments expired.";
    if (id === "wh-876" && label === "Allied attacks") return "The final Allied attacks on the " + term + " spanned " + blank + ", from the French-led attack that turned the tide to the armistice that ended the fighting.";
    if (id === "us-566" && label === "First delay") return "During the " + term + ", McClellan spent the period " + blank + " besieging Yorktown, where Magruder marched his Confederate troops about to make his force look larger.";
    if (id === "rm-577" && label === "Church council") return "At the Council of Nicaea in " + blank + ", the emperor " + term + " used his influence to persuade the assembled church leaders to agree on a creed.";
    if (id === "ww2-363") {
      if (label === "Bomb explodes") return "In the " + term + ", Stauffenberg’s bomb exploded on " + blank + " inside a briefing hut at the Wolf’s Lair, leaving the intended victim only lightly injured.";
      if (label === "Valkyrie issued") return "At about four in the afternoon on " + blank + ", the officers behind the " + term + " issued orders under Operation Valkyrie to seize the military districts.";
      if (label === "Leaders shot") return "On the night of " + blank + ", several leaders of the " + term + " were shot after their attempt to seize power in Berlin failed.";
    }
    // The party was founded and renamed. The card's term is the ideology.
    if (id === "ww2-043") {
      if (label === "Party founded") return "The German Workers’ Party, from which " + term + " grew, was founded in Munich on " + blank + ", several months before Adolf Hitler joined it.";
      if (label === "Hitler joins") return "In " + blank + ", Adolf Hitler joined the German Workers’ Party, a small antisemitic group in Munich that gave rise to " + term + ".";
      if (label === "Renamed") return "At a meeting of 2,000 people on " + blank + ", the German Workers’ Party, from which " + term + " grew, adopted the name National Socialist German Workers’ Party.";
      if (label === "Programme") return "The Nazi Party’s 25-point programme, published in " + blank + ", reflected the antisemitism of " + term + " in its demand that Jews be denied German citizenship.";
    }
    if (id === "ww2-046" && label === "Party banned") return "The ban on the Nazi Party during the years " + blank + " followed the failure of the " + term + ", Hitler’s attempt to seize power in Bavaria.";
    if (id === "us-375" && label === "Party formed") return "Opponents of the Freemasons formed the " + term + " in " + blank + " after a convention in the town of LeRoy in New York State.";
    if (id === "ww2-028") {
      if (label === "Land occupied") return "In the second half of " + blank + " the " + term + " spread to the Italian countryside in an unprecedented wave of rural strikes and land occupations.";
      if (label === "Factories held") return "Steelworkers occupied factories in " + blank + " during the " + term + ", and Giovanni Giolitti refused to use force to restore the owners’ property.";
    }
    if (id === "wh-659") {
      if (label === "Gama sails") return "Vasco da Gama sailed from Lisbon on " + blank + " to find a way to India by the " + term + ", swinging far out into the Atlantic.";
      if (label === "Off Calicut") return "After rounding the southern tip of Africa on the " + term + ", Vasco da Gama anchored off Calicut on " + blank + " on the west coast of India.";
      if (label === "Losses") return "By " + blank + " the Portuguese had lost 237 ships in 1,930 voyages along the " + term + " around southern Africa to the monsoon seas.";
    }
    if (id === "cnh-826" && label === "Exam standard") return "During " + blank + " generations of future officials studied " + term + " through Zhu Xi’s reading of the classics, the standard for the state examinations.";
    if (id === "us-943" && label === "Re-elected") return "The election of " + blank + " extended the " + term + " for a second term after a landslide victory by 520 electoral votes to 17.";
    if (id === "wh-062") {
      if (label === "Oldest found") return "Some of the oldest known " + term + " date back at least " + blank + " and come from Bizmoune Cave in Morocco, where researchers found 33 of them.";
      if (label === "String marks") return "The " + term + " from Qafzeh in Israel date to " + blank + " and bear traces of ochre and marks left by a string through their holes.";
      if (label === "Grave ornament") return "Among the earliest uses of " + term + " as grave ornaments is a cone shell found beside an infant buried " + blank + " at Border Cave in southern Africa.";
    }
    if (id === "ww2-413" && label === "Gas used, Shanxi") return "During the " + term + " campaign in North China, a Japanese brigade used mustard gas for eight days in " + blank + " against Communist forces in Shanxi.";
    if (id === "us-246" && label === "Struck out") return "During the debates of " + blank + " Congress struck Jefferson’s charge against the king over the Atlantic slave trade from the " + term + ".";
    if (id === "us-070" && label === "Grand River") return "Governor Frederick Haldimand granted land to " + term + " and Britain’s other Native allies on " + blank + " in a strip along both sides of the Grand River.";
    if (id === "in-666" && label === "Left for Bihar") return "After the " + term + ", Gandhi left his camp at Haimchar on " + blank + " to help victims of the attacks on Muslims in Bihar.";
    if (id === "wh-015" && label === "In use") return "Archaeologists trace the use of " + term + " over the span " + blank + ", from the earliest flaked stones in Kenya to modern experiments in making stone tools.";
    if (id === "wh-836" && label === "Date") return "At the " + term + " on " + blank + ", near the village of Palashi north of Calcutta, Clive’s force of about 3,000 men faced an army many times its size.";
    if (id === "ps-001") {
      if (label === "As a science") return "In the " + blank + ", " + term + " gained recognition as an independent academic discipline, taking up questions about the mind that philosophers had long studied.";
      if (label === "First institute") return "In " + blank + ", Wilhelm Wundt founded the world’s first institute for experimental " + term + " in Leipzig, four years after he began lecturing there.";
    }
    // An “As …” caption can date a career, a publication or even the first use of a name.
    if (id === "gr-654") {
      if (label === "As painter") return "During " + blank + ", " + term + " worked as a red-figure vase painter in Athens, where he painted a mixing bowl showing Herakles strangling the giant Antaios.";
      if (label === "Sarpedon bowl") return "On a mixing bowl dating to " + blank + ", the Athenian vase painter " + term + " depicted Sleep and Death lifting the body of Sarpedon as the god Hermes watched.";
      if (label === "As potter") return "After his career as a vase painter, " + term + " ran a pottery workshop in Athens during " + blank + ", signing cups decorated by younger artists.";
    }
    if (id === "cnh-286" && label === "As a god") return "In " + blank + ", the Ming court granted the rank of emperor to " + term + ", a general whom people across China worshipped as a god.";
    if (id === "cnh-300" && label === "As a group") return "The earliest surviving texts to name the " + term + " date from the " + blank + ", although scholars doubt that the seven writers ever met as a group.";
    if (id === "us-300" && label === "As a book") return "In " + blank + ", all 85 essays in the " + term + " were collected in two volumes titled The Federalist after most had appeared in newspapers.";
    if (id === "us-523" && label === "As a book") return "On " + blank + ", a Boston publisher issued Harriet Beecher Stowe’s " + term + " in two volumes before the last instalment appeared in The National Era.";
    if (id === "us-964" && label === "As a book") return "After appearing in three parts in The New Yorker, Rachel Carson’s " + term + " came out as a book on " + blank + ", warning readers about the dangers of pesticides.";
    if (id === "eg-483" && label === "As pharaohs") return "Rulers from the " + term + " reigned as pharaohs of Egypt during " + blank + ", the period usually assigned to Egypt’s 25th Dynasty.";
    if (id === "eg-532" && label === "As pharaoh") return "After defeating Psamtik III at Pelusium, the Persian king " + term + " ruled Egypt as pharaoh during " + blank + ", founding its 27th Dynasty.";
    if (id === "wh-261" && label === "In China") return "The horse-drawn " + term + " first appeared in China in " + blank + ", arriving from the northern steppes towards the end of the Shang dynasty.";
    if (id === "wh-261" && label === "Earliest") return "The earliest firm evidence for the " + term + " comes from Sintashta graves dating to " + blank + ", where archaeologists found traces of spoked wheels alongside pairs of horses.";
    if (id === "in-875") {
      if (label === "Anti-nautch") return "In " + blank + ", Christian missionaries in Madras began a campaign against temple and court dancing, including the dances a " + term + " performed before a deity.";
      if (label === "Madras ban") return "A law passed in Madras in " + blank + " made it illegal to dedicate a girl to the service of a Hindu temple as a " + term + " dancer.";
    }
    if (id === "cnh-009" && label === "Classic telling") return "In " + blank + ", Sima Qian described the Yellow Emperor’s victory over Chiyou at the " + term + " in the first chapter of his Shiji.";
    if (id === "gr-780") {
      if (label === "Founding") return "In " + blank + ", Seleucus I founded " + term + " on the banks of the Orontes in northern Syria and settled it with people from nearby Antigonia.";
      if (label === "Capital") return "By " + blank + ", " + term + " was the capital of the Seleucid empire, home to the royal court and the largest mint in the kingdom.";
      if (label === "Roman rule") return "When the Roman general Pompey took control of Syria in " + blank + ", the Greek city of " + term + " became the capital of the new province.";
    }
    if (id === "ru-340" && label === "Coup") return "On " + blank + " by the Julian calendar, the guards of Saint Petersburg staged the " + term + " that replaced Emperor Peter III with his wife Catherine II.";
    if (id === "jp-956" && label === "Inoue lectures") return "In lectures published during " + blank + ", the Buddhist philosopher Inoue Enryō examined more than 400 mysteries and helped popularise the word " + term + " in Japan.";
    if (id === "jp-358" && label === "Counted") return "In " + blank + ", Alessandro Valignano estimated that the " + term + " numbered 150,000 in Japan, roughly a quarter of all the Christians in Asia.";
    if (id === "jp-358" && label === "At the ban") return "When the Tokugawa government banned Christianity in " + blank + ", Japan had nearly 300,000 " + term + ", many of whom continued to practise their faith in secret.";
    if (id === "jp-358" && label === "Claimed") return "By the time Francis Xavier left Japan in " + blank + ", the Jesuits claimed that the " + term + ", Japan’s converts to Catholicism, numbered 1,000.";
    if (id === "wh-738") {
      if (label === "Denkyira beaten") return "Dutch reports date Osei Tutu’s victory over Denkyira at Feyiase to " + blank + ", a turning point in the rise of the " + term + " in present-day Ghana.";
      if (label === "Governor slain") return "In " + blank + ", the army of the " + term + " killed the British governor Sir Charles MacCarthy, two years before its defeat at Dodowa.";
      if (label === "Palace burned") return "British troops burned the royal palace of the " + term + " in " + blank + " after taking Kumasi during the war over the port of Elmina.";
    }
    if (id === "rm-246" && label === "Date") return "The " + term + " in " + blank + " ended the Greek campaign of Antiochus III at the pass where Leonidas and his Spartans had faced the Persians.";
    if (id === "rm-261") {
      if (label === "First landing") return "The " + term + " began in " + blank + " when Gnaeus Scipio landed at Emporium during the war against Hannibal and secured the coast as far as the Ebro.";
      if (label === "Two provinces") return "During the " + term + ", two praetors drew lots in " + blank + " to decide who would govern Hispania Citerior and who would govern Hispania Ulterior.";
      if (label === "Numantia fell") return "During the " + term + ", Scipio Aemilianus forced Numantia to surrender in " + blank + " by cutting off the food supply to the town.";
      if (label === "Cantabrian wars") return "The Cantabrian Wars of " + blank + " completed the " + term + " by bringing the northern mountains under Roman rule in campaigns led in part by Augustus.";
    }
    if (id === "rm-629" && label === "Checked Attila") return "When Attila invaded Gaul in " + blank + ", " + term + " joined forces with the Visigoths to face the Huns on the Catalaunian Plains.";
    if (id === "gr-849" && label === "First treaty") return "Under the first treaty of the " + term + ", signed in " + blank + ", Queen Teuta agreed to pay tribute to Rome and give up most of Illyria.";
    if (id === "astro-569" && label === "Detected") return "On " + blank + ", the Big Ear radio telescope in Ohio picked up the " + term.replace("Wow!", "“Wow!”") + ", a burst of radio emission that lasted about 72 seconds.";
    if (id === "ps-278" && label === "Operation") return "To control his epileptic seizures, " + term + " underwent an operation on " + blank + " that left him unable to form new memories of facts and events.";
    if (id === "jp-583" && label === "Six-year course") return "Under the school system created by the " + term + ", the Japanese government decided in " + blank + " to extend compulsory schooling from four years to six.";
    if (id === "ps-064" && label === "Chomsky's review") return "Noam Chomsky challenged " + term + " in a review published in " + blank + ", arguing that reinforcement could not explain how children learn language.";
    if (id === "gr-111" && label === "Low point") return `One estimate puts the population of Greece at just 250,000 to 350,000 in ${blank} during the ${term}, roughly half the number under the Mycenaean palaces.`;
    if (id === "us-062" && label === "Debt bondage ban") return `Forced labour linked to the ${term} persisted in New Mexico under American rule until ${blank} when the United States Congress outlawed debt bondage there.`;
    if (id === "wh-518" && label === "Agincourt") return `Henry V won the battle of Agincourt in ${blank} during the ${term}, taking advantage of civil war in France before going on to conquer Normandy.`;
    if (id === "cnh-651" && label === "Famine") return `The ${term} struck Henan during ${blank}, when drought, locusts and grain levies by rival armies drove millions of people from their homes.`;
    if (id === "ww2-349") {
      if (label === "Field Regulations") return `The Red Army’s Provisional Field Regulations of ${blank} set out a principle of the ${term}, striking enemy forces at every level simultaneously.`;
      if (label === "Purges begin") return `The purges of the Red Army began in ${blank} and nearly wiped out the Soviet theory of the ${term} by killing many of its architects.`;
      if (label === "In Belorussia") return `Soviet forces put the ${term} into practice in Belorussia during ${blank}, encircling German troops at Minsk in their offensive against Army Group Centre.`;
    }
    if (id === "ru-138" && label === "Grand prince") return `A rival from Suzdal held the title at first, but a new khan made ${term} grand prince of Vladimir in ${blank}.`;
    if (id === "ru-234") {
      if (label === "Siege begins") return `King Sigismund III of Poland opened the ${term} on ${blank}, when his army began a siege that would last for more than a year and a half.`;
      if (label === "In Moscow") return `During the ${term}, a Polish garrison held the Kremlin in ${blank}, until hunger and a Russian militia forced it to surrender.`;
      if (label === "Smolensk falls") return `In the ${term}, the fortress of Smolensk fell to a storming party on ${blank}, about 20 months after the siege began.`;
      if (label === "Truce of Deulino") return `The Truce of Deulino ended the fighting of the ${term} on ${blank}, leaving Smolensk and other captured towns to the Polish–Lithuanian Commonwealth.`;
    }
    if (id === "us-446" && label === "First captives") return `The first recorded captives in the history of ${term} were 22 Africans landed on Manhattan on ${blank} by a Dutch West India Company ship.`;
    if (id === "us-670" && label === "Ended by") return `The drought of the ${blank} discredited the belief that ${term} as crops failed and settlers abandoned parts of the High Plains.`;
    if (id === "us-700") {
      if (label === "Took its name") return `Nine Philadelphia garment cutters chose the name ${term} on ${blank} for their secret society, hoping to keep employers from punishing members.`;
      if (label === "Peak") return `Reported membership of the ${term} reached its peak in ${blank}, when successful railway strikes and hopes of a shorter working day drew more than 700,000 members.`;
    }
    if (id === "ru-420" && label === "Decembrists") return `The first years of Decembrist imprisonment in the ${term} spanned ${blank}, from the commutation of death sentences to the transfer from Chita prison.`;
    if (id === "us-920" && label === "Federal trial") return `In the federal trial over the ${term}, a jury convicted seven men on ${blank} of conspiring to violate the civil rights of the victims.`;
    if (id === "us-936") {
      if (label === "First big march") return `The first large march expressing ${term} took place in Washington on ${blank} at the call of Students for a Democratic Society.`;
      if (label === "Majority view") return `A Gallup poll in ${blank} showed that ${term} had become the majority view, with 53% of respondents calling the war a mistake.`;
      if (label === "Student strike") return `The student strike of ${blank} spread ${term} across American colleges and universities, with students at 883 campuses taking part by one count.`;
    }
    if (id === "us-958" && label === "Office seized") return `Protesters in the ${term} reached Washington on the Trail of Broken Treaties and seized the Bureau of Indian Affairs on ${blank}, holding it for a week.`;
    if (id === "us-984" && label === "Prisoners") return `During the American ${term}, drug offences accounted for 45% of federal prisoners in ${blank}, compared with 13% of state prisoners a year earlier.`;
    if (id === "us-987") {
      if (label === "Budget") return `An economic expansion during the ${term} helped the federal government run budget surpluses in ${blank}, four consecutive years in which revenue exceeded spending.`;
      if (label === "Impeached") return `On ${blank} the House voted to impeach the president for perjury and obstruction of justice, setting up a Senate trial during the ${term}.`;
    }
    if (id === "ru-749") {
      if (label === "First imposed") return `In ${blank} the European Union and the United States first imposed ${term} over the annexation of Crimea, freezing assets and restricting travel.`;
      if (label === "Oil price cap") return `The price cap on Russian crude oil took effect on ${blank} as part of the ${term} aimed at weakening Moscow’s ability to finance the war.`;
    }
    if (id === "ru-882" && label === "First revision") return `Officials compiled the first Russian ${term} during ${blank}, recording a corrected total of 5,710,715 male souls for purposes of taxation.`;
    if (id === "ru-913") {
      if (label === "First groups") return `Jewish intellectuals and artisans in Białystok formed the first groups of ${term} inside the empire in ${blank} with the aim of abolishing the state.`;
      if (label === "Peak") return `At the peak of ${term} in ${blank}, the movement counted 255 groups in 180 towns, with strong support among shoemakers, tailors and other craftsmen.`;
      if (label === "Moscow raid") return `The Cheka raided Moscow mansions on ${blank} in an attack on armed groups that had made the city a centre of ${term}.`;
      if (label === "Mass arrests") return `A Bolshevik circular issued in ${blank} after the Kronstadt rising set off mass arrests of supporters of every branch of ${term}.`;
    }
    if (id === "in-447" && label === "Reigned") return `The reign of ${term} as the fifth Mughal emperor spanned ${blank} and ended when his son Aurangzeb removed him from power.`;
    if (id === "in-481" && label === "Panipat") return `At Panipat on ${blank}, ${term} destroyed the Maratha army in a battle that left nearly 40,000 prisoners by one eyewitness account.`;
    if (id === "in-573" && label === "Gift to Britain") return `India helped Britain with the cost of the war in ${blank} by giving £100 million, in addition to the overseas service of the ${term}.`;
    if (id === "jp-667") {
      if (label === "Socialist League") return `During the revival of ${term}, Sakai Toshihiko, Yamakawa Hitoshi and Ōsugi Sakae joined forces in ${blank} to found the Japan Socialist League.`;
      if (label === "Ana-boru split") return `At a labour conference in Osaka in ${blank}, the ana-boru debate within ${term} led to an open split between anarchists and Bolsheviks.`;
    }
    if (id === "jp-772" && label === "SCAP in Japan") return `After accepting Japan’s surrender, ${term} oversaw the occupation of Japan during ${blank}, serving as Supreme Commander for the Allied Powers.`;
    if (id === "jp-854") {
      if (label === "1.57 Shock") return `Public concern about ${term} grew in ${blank} when the announcement of a fertility rate of just 1.57 children per woman shocked Japan.`;
      if (label === "Decline began") return `Japan’s population began to shrink in ${blank}, as the falling birth rate and ageing population together known as ${term} changed the country’s demographics.`;
    }
    if (id === "ko-812" && label === "UN inquiry") return `The UN Human Rights Council set up a commission of inquiry into ${term} in ${blank} that later found evidence of crimes against humanity.`;
    if (id === "ko-854" && label === "UN membership") return `A milestone for ${term} came in ${blank} when both Korean states joined the United Nations, the organisation that had helped Seoul resist the invasion.`;
    if (id === "wh-879") {
      if (label === "Start") return `The ${term} opened on ${blank} with a German bombardment by some 1,200 guns aimed at the French defences above the Meuse.`;
      if (label === "End") return `By the end of the ${term} on ${blank}, French troops had regained most of the ground they had lost east of the Meuse.`;
    }
    if (id === "wh-124") {
      if (label === "Natufian camp") return "The first Natufian camp at " + term + " dates to " + blank + ", when hunter-gatherers stayed at an oasis in the Jordan Valley just north of the Dead Sea.";
      if (label === "Stone tower") return "The stone tower at " + term + " was built " + blank + " on the western edge of the village, with an internal staircase and a wall half its height beside it.";
      if (label === "First city walls") return "The first city walls at " + term + " rose in " + blank + ", long after villagers built a much earlier wall beside the settlement’s stone tower.";
    }
    if (id === "rm-091") {
      if (label === "Began") return "According to Roman tradition, the " + term + " began in " + blank + " when two consuls elected for a year replaced the last king of Rome.";
      if (label === "Conventional end") return "The Senate gave Octavian the name Augustus in " + blank + ", the year conventionally taken to mark the end of the " + term + ".";
    }
    if (id === "wh-353" || id === "rm-343") {
      if (label === "Consul") return "An alliance with Pompey and Crassus helped " + term + " become consul in " + blank + ", an office he used to advance their shared aims.";
      if (label === "Conquered Gaul" || label === "In Gaul") return "The campaigns of " + term + " in Gaul spanned the years " + blank + ", before he crossed the Rubicon into Italy and started a civil war.";
      if (label === "Dictator") return "In " + blank + " the Roman general " + term + " became dictator for life, shortly before conspirators led by Cassius and Brutus killed him at a senate meeting.";
      if (label === "Death") return "The Roman dictator " + term + ", who died on " + blank + ", was stabbed at a senate meeting by conspirators led by Cassius and Brutus.";
    }
    if (id === "astro-467") {
      if (label === "Neutrinos") return "On " + blank + " detectors in Japan and the United States registered a brief burst of neutrinos escaping from the collapsing core of " + term + ".";
      if (label === "Sighted in Chile") return "Before dawn on " + blank + " an observer in Chile noticed " + term + " on a photographic plate and could also see it with the naked eye.";
    }
    if (id === "in-882") {
      if (label === "Urban share" && before.includes("9.3%")) return "Under British rule, " + term + " was still limited in " + blank + ", when just 9.3% of the population lived in towns and cities.";
      if (label === "Urban share" && before.includes("31.2%")) return "The census of " + blank + " showed how far " + term + " had advanced, counting 377.1 million urban residents, or 31.2% of the population.";
      if (label === "Million-plus") return "Only two Indian cities had more than a million residents in " + blank + ", before the rapid growth of large cities accelerated " + term + ".";
    }
    if (id === "us-884" && label === "First debate") return "Chicago hosted the first of the televised " + term + " on " + blank + ", bringing the two presidential candidates face to face before a national audience.";
    if (id === "bio-369" && label === "Publication") return "John Murray published Charles Darwin’s " + term + " in London on " + blank + ", presenting his argument for descent with modification through natural selection.";
    if (id === "ps-415" && label === "Published") return "Mario Ponzo published the " + term + " in " + blank + ", giving psychologists a way to test how perceived distance affects judgments of size.";
    if (id === "ps-080" && label === "Emigrated") return "The German-born psychologist " + term + " emigrated to the United States in " + blank + " after working closely with the Gestalt psychologists Wertheimer, Köhler and Koffka.";
    if (id === "wh-340") {
      if (label === "Traditionally") return "The traditional dates of the " + term + " are " + blank + ", from the replacement of Rome’s last king by two consuls to Octavian’s rise as Augustus.";
      if (label === "Caesar dictator") return "During the civil wars of the " + term + ", Julius Caesar first held the dictatorship briefly in " + blank + ", before eventually becoming dictator for life.";
    }
    if (id === "gr-484") {
      if (label === "Mocked") return "Aristophanes mocked the " + term + " in " + blank + " by having a salesman in his comedy Birds offer a city in the clouds another town’s weights and measures.";
      if (label === "Date" && prefix) return "One proposed date for the Athenian " + term + " is " + blank + ", close to the staging of Aristophanes’ comedy Birds with its joke about weights and measures.";
      if (label === "Date" && hint?.startsWith("date 1")) return "An old form of the Greek letter sigma on one copy once led scholars to place the " + term + " in the " + blank + ", the earlier of two proposed decades.";
      if (label === "Date") return "Some copies of the " + term + " come from cities that joined the Athenian empire later, supporting the later proposed decade of the " + blank + " for the law.";
    }
    if (id === "wh-499") {
      if (label === "Abbey founded") return "Irish monks founded the monastery targeted in the " + term + " in " + blank + ", on an island off the coast of Northumbria that became a place of pilgrimage.";
      if (label === "Raid") return "The " + term + " took place on " + blank + " when Vikings attacked a monastery on Holy Island, shocking Christian scholars as far away as Charlemagne’s court.";
      if (label === "Monks left") return "Long after the " + term + ", the monks finally left the island in " + blank + ", taking the body of Saint Cuthbert with them.";
    }
    if (id === "ko-597" && label === "Danseong data") return "Household registers from Danseong covering " + blank + " shed light on " + term + " by showing how people once identified by personal names alone acquired family names.";
    if (id === "ww2-484" && label === "Prime minister") return "The premiership of " + term + " spanned " + blank + " and saw Japan go to war with both the United States and Britain.";
    if (id === "ww2-607" && label === "Bomber Command") return "The British air officer " + term + " led RAF Bomber Command during " + blank + " and became closely associated with the bombing of German cities.";
    if (id === "ww2-654") {
      if (label === "commander") return "As Supreme Commander of the Allied Expeditionary Force during " + blank + ", " + term + " directed the invasion of north-west Europe and the subsequent campaigns against Germany.";
      if (label === "President") return "After directing the Allied invasion of north-west Europe, " + term + " served two terms during " + blank + " as the 34th president of the United States.";
    }
    if (id === "us-456" && label === "Average price") return "Under " + term + " in the United States, the average price paid for an enslaved person was about $400 in " + blank + " before doubling over the following decade.";
    if (id === "us-906") {
      if (label === "Manifesto") return "As part of " + term + ", 101 members of Congress signed the Southern Manifesto on " + blank + ", denouncing the Supreme Court’s ruling in Brown as an abuse of judicial power.";
      if (label === "Schools closed") return "Virginia’s policy of " + term + " kept nearly 13,000 students out of school in " + blank + ", when Governor Almond closed nine white schools, six of them in Norfolk.";
    }
    if (id === "us-936" && label === "Famous speech") return "Martin Luther King Jr spoke out on " + blank + " against the war, joining the movement known as " + term + " alongside students, clergy and veterans.";
    if (id === "us-943" && label === "In office") return "The " + term + " spanned " + blank + " and ended with a resignation, the first by a sitting president of the United States.";
    if (id === "in-631") {
      if (label === "TS president") return "The presidency of " + term + " at the Theosophical Society spanned " + blank + ", long after her review of The Secret Doctrine had drawn her to Theosophy.";
      if (label === "INC president") return "Released after internment by the Madras government, " + term + " presided over the Indian National Congress in " + blank + " at its December meeting in Calcutta.";
    }
    if (id === "wh-122" && /^(PPNA|PPNB)$/.test(label)) {
      return "Archaeologists date the " + (label === "PPNA" ? "earlier" : "later") + " phase of the " + term + ", known as the " + label + ", to " + blank + " on evidence that includes changes in house building and stone tools.";
    }
    if (id === "bio-196") {
      if (label === "Onset") return "Rocks in southern Africa suggest that the " + term + " began " + blank + ", when oxygen first started to accumulate on a large scale in Earth’s atmosphere.";
      if (label === "Build-up ended") return "Oxygen continued to build up in Earth’s atmosphere during the " + term + " until " + blank + ", according to evidence from rocks in southern Africa.";
    }
    if (id === "astro-099" && label === "Proposed spike") {
      return "The " + term + " takes its name from a proposed spike in impacts " + blank + ", when the Moon and the inner planets may have come under intense bombardment.";
    }
    if (id === "pal-636") {
      if (label === "First skeletons") return "The oldest known " + term + " skeletons date to " + blank + " and come from rocks in southern Brazil, where some of the earliest members of this reptile group lived.";
      if (label === "Named") return "The name " + term + " was introduced in " + blank + " for a group of reptiles originally known from just a few giant fossil animals from England.";
      if (label === "Non-avians end") return "The extinction that wiped out every non-avian " + term + " occurred " + blank + ", leaving birds as the only surviving branch of the group.";
    }
    if (id === "ps-182") {
      if (label === "Cohen's survey") return "Jacob Cohen surveyed 70 psychology articles in " + blank + " and found a median " + term + " of only 0.46 for detecting a medium-sized effect.";
      if (label === "Re-surveyed" && hint?.startsWith("date 1")) return "In " + blank + " Peter Sedlmeier and Gerd Gigerenzer published a repeat survey that put median " + term + " for medium effects at 0.44, close to Cohen’s estimate.";
      if (label === "Re-surveyed" && hint?.startsWith("date 2")) return "An analysis of 3,801 cognitive neuroscience and psychology papers published in " + blank + " found little improvement in " + term + " because sample sizes had remained small.";
    }
    if (id === "gr-231") {
      if (label === "Settled") return term + ", settled in " + blank + ", held two-fifths of the Peloponnese long before its first city walls were built in late Hellenistic times.";
      if (label === "Empire") return "After defeating Athens, " + term + " ruled an empire during the years " + blank + " and was known for the common meals it credited to Lycurgus.";
      if (label === "Lost freedom") return "The city of " + term + " lost its freedom to the Achaean League in " + blank + " after once controlling two-fifths of the Peloponnese.";
    }
    if (id === "gr-001") {
      if (label === "First palaces") return "The first palaces of the " + term + " appeared on Crete in " + blank + ", as communities around the Aegean developed long-distance trade by sea.";
      if (label === "Palaces fall") return "The mainland palaces of the " + term + " fell in " + blank + ", long after the first palaces had appeared on the island of Crete.";
    }
    if (id === "wh-001") {
      if (label === "Began") return prefix
        ? "Flaked stones found at Lomekwi in Kenya may push the beginning of " + term + " back to " + blank + ", earlier than the usual estimate based on stone tools."
        : "The conventional start of " + term + " is " + blank + ", based on the earliest stone tools generally accepted as evidence of human activity.";
      if (label === "Ended") return "Writing brought " + term + " to an end at different times in different parts of the world, beginning in " + blank + " with Mesopotamia.";
      if (label === "English word") return "Daniel Wilson used the English word ‘prehistoric’ in " + blank + " to describe the time before written records that we now call " + term + ".";
    }
    if (id === "wh-961") {
      if (label === "13 days") return "The 13 days of the " + term + " spanned " + blank + " and ended with a secret understanding that American Jupiter missiles would leave Turkey.";
      if (label === "Warheads in Cuba") return "Soviet warheads were in Cuba during the period " + blank + ", a longer interval than the 13 days of the " + term + ".";
      if (label === "Quarantine") return "The quarantine of Cuba during the " + term + " lasted through the period " + blank + ", extending beyond the 13 days of the confrontation.";
    }
    if (id === "wh-879" && label === "Fort Douaumont" && /^(lost|retaken)$/.test(prefix)) {
      return "During the " + term + ", France " + (prefix === "lost" ? "lost" : "retook") + " Fort Douaumont on " + blank + " in the struggle over the ring of forts around the city.";
    }
    if (id === "ru-734") {
      if (label === "Decree 1400") return "Decree 1400 was issued on " + blank + " during the " + term + ", which pitted Yeltsin against a parliament that resisted his economic reforms.";
      if (label === "Shelling") return "Tanks shelled the White House on " + blank + " during the " + term + ", a struggle between Yeltsin and opponents of his economic reforms in parliament.";
      if (label === "Referendum") return "In a referendum on " + blank + " following the " + term + ", voters approved a new basic law that greatly strengthened the presidency.";
    }
    if (id === "ko-849" && /^(Conservative|Liberal) win$/.test(label) && hint) {
      const side = label.split(" ")[0].toLowerCase();
      return "The " + (hint.startsWith("date 1") ? "earlier" : "later") + " of the two " + side + " presidential victories in this sequence of " + term +
        " came in " + blank + " under a constitution limiting presidents to one term.";
    }
    if (id === "in-001" && label === "Population" && before.endsWith(" people in ")) {
      return "The population of the " + term + " reached " + plain(before.slice(0, -4)) + " in " + blank + " across a region that includes India, Pakistan and Bangladesh.";
    }
    if (id === "jp-001" && label === "Settled") {
      return "People first settled the islands of " + term + " at least " + blank + ", long before the population of the archipelago reached about 124 million.";
    }
    if (id === "ww2-001") {
      if (label === "In Europe") return "The invasion of Poland by Germany on " + blank + " marked the beginning of the " + term + " in Europe, after fighting had already begun in Asia.";
      if (label === "Europe ends") return "Known as VE Day, the date " + blank + " marked the end of the " + term + " in Europe, though the war against Japan continued.";
      if (label === "End") return "Japanese representatives signed the instrument of surrender aboard the battleship Missouri in Tokyo Bay on " + blank + ", formally ending the " + term + ".";
    }
    if (id === "us-001") {
      if (label === "US citizens") return "In " + blank + " the United States extended citizenship to all " + term + " born in the country, including members of the Cherokee, Lakota and Hopi nations.";
      if (/^Census,/.test(label)) return "In the United States census of " + blank + ", 3.7 million people identified as " + term + " alone and 9.7 million did so alone or in combination.";
      if (/^Tribes,/.test(label)) return "The federal government of the United States recognised 575 tribes in " + blank + " among the many distinct nations of " + term + ".";
    }
    return "";
  }

  /* EVERY FACT IS ASKED IN FULL SENTENCES WITH CLUES (2027-01-02, on request: "derivative questions are still not formulated the same way as normal card questions (i.e. full sentences
     with clues, rather than a minimal term …)"). A data row is a label and a fragment ("Named for · the Greek letter delta"), which used to be shown as it stood. Where no question is
     authored for the row (REVIEWED_DETAILS), it is composed here, in this order:
       1. the sentence of the card's own background that states the fact, with the fact blanked;
       2. the card's own question with its answer filled in, as the clue, then a question made out of the label ("What was the Nile Delta named for?").
     A clue that would give the answer away is left out. Everything is plain text until `html` marks the term and the blank. */
  const PREP = /\b(?:for|by|to|in|from|with|as|at|after|on|of|into|near|against|over|under|through|before|between|upon|until)$/i;
  const IRREGULAR = new Set("found built begun born held made known written taken drawn sent set cut won lost burnt split spread sold sung told fought struck sunk seen led left put given hidden paid met worn woven shown grown overthrown laid bought kept chosen shot rebuilt thrown broken stolen sworn spoken cast brought caught read hung dug fed understood bred torn driven forgotten beaten rewritten undone".split(" "));
  const ACTIVE = new Set("died began ended arose rose fell ruled reigned lived fled became left returned joined married retired came went emerged appeared collapsed started ceased moved resigned declined survived lasted grew flourished surrendered broke escaped arrived disappeared erupted failed succeeded burned".split(" "));
  const PERSON_ACTIVE = new Set("wrote won lost took served worked studied taught trained fought travelled visited gave made built founded painted composed led conquered commanded governed sailed invaded campaigned preached discovered published saw met sent said held".split(" "));
  const BOTH = new Set("won lost fought built founded published held made led sent met painted composed conquered discovered trained".split(" "));
  const VERBS3 = new Set("covers holds shows means offers controls contains includes feeds drains joins links lasts begins ends opens runs reports lies rests depends leads flows belongs stands sits measures uses needs requires produces removes carries differs applies acts explains describes tells survives allows prevents gives makes takes turns follows comes goes works serves separates compares affects adds".split(" "));
  const ADVERBS = new Set("first last probably finally also newly later officially once now twice best widely still formally long mostly mainly usually often partly never largely again".split(" "));
  // the nouns a thing has, so "the outcome of the war"; any other is asked "in the case of" it
  const HAS = new Set(("outcome result results meaning origin origins source sources cause causes purpose aim aims goal size extent length height width depth area weight mass volume population growth capital capitals name names title titles " +
    "rank role roles function functions members membership leader leaders founder founders author authors contents subject subjects setting shape form forms structure parts material materials region regions territory homeland heartland centre centres seat site sites " +
    "location mouth route course end start beginning casualties losses deaths dead toll commander commanders strength father mother parents husband wife wives children son sons daughter successor predecessor heir teacher pupil pupils rival rivals allies enemies partner owner builder architect " +
    "language languages script text texts copies version versions edition evidence example examples types kinds type kind stages steps phases effect effects consequence consequences aftermath legacy importance symbol symbols emblem emblems colour colours cult temple temples tomb burial " +
    "method methods process mechanism basis measure limit limits range scope duration age date period peak number share cost price value tax budget reign accession office offices duties duty powers power status surface temperature composition output product products input exports industry crops climate " +
    "theme themes topic topics plot hero setting style technique decoration feature features motif find finds discovery discoverer discoverers achievement achievements works work book books deed deeds career fate death birth burial reburial festival rite rites ritual offerings god gods goddess consort " +
    "target trigger signal substrate pattern patterns model test focus claim idea ideas argument goal question criticism application applications use uses advantage risk risks boundary boundaries borders neighbours basin outflow outlet inflow tributaries islands peaks summit divisions provinces districts headquarters army fleet " +
    "motto religion faith flag design symbolism population density elevation volume charter constitution currency cities city layout plan walls gates harbours harbour base garrison").split(" "));
  const PEOPLE = /^(?:(?:\w+ )?(?:father|mother|parents?|founders?|authors?|commanders?|leaders?|husband|wife|successors?|predecessor|builders?|owners?|teachers?|partner|rivals?|consort|son|sons|daughter|brother|sister|opponents?|king|queen|regent|general|architects?|artists?|sculptor|patron|inventors?|discoverers?|first holder|holder|heir|killer|victor|loser|winner))$/i;
  const PLACE = new Set(["location", "place", "setting", "where", "lies", "position", "found at", "findspot"]);
  const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
  const DATE = "(?:(?:c\\. |about |around |probably |perhaps |possibly |late |early |mid-|autumn |spring |summer |winter )*(?:\\d{1,2}(?:\\s?[–-]\\s?\\d{1,2})? )?(?:(?:" + MONTH + ") )?\\d{1,4}(?:/\\d{1,4})?(?:\\s?[–-]\\s?(?:c\\. )?\\d{1,4})?(?: ?(?:BCE|CE|BC|AD))?|(?:late |early |mid-)?\\d{1,2}(?:st|nd|rd|th)(?:\\s?[–-]\\s?\\d{1,2}(?:st|nd|rd|th))? century(?: (?:BCE|CE))?)";
  const DATE_ONLY = new RegExp("^" + DATE + "$"), HAS_YEAR = /\d{3,4}|\d (?:BCE|CE)|century/;
  const rxq = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const flat = h => String(h || "").replace(/<sup[^>]*>[\s\S]*?<\/sup>/g, "").replace(/<(?:br|\/p|\/div)[^>]*>/g, " ").replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const upper = s => s.replace(/^([“‘"(]*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  const sentencesOf = text => text.split(/(?<!\b[A-Z]|\bSt|\bMt|\bDr|\bMr|\bc|\bca|\bGen|\bMrs|\bJr|\bvs|\bno|\bNo)(?<=[.?!][’”]?) +(?=[“‘A-Z\d])/).map(s => s.trim()).filter(Boolean);
  const when = d => (/^(?:by|in|on|from|before|after|probably|perhaps|possibly|until|between|since|during|at|as|late in|early in)\b/i.test(d) ? d[0].toLowerCase() + d.slice(1) :
    /^(?:c\. |about |around )/.test(d) ? d.replace(/^(?:c\. |about |around )/, "around ") : /^\d{1,2}(?:\s?[–-]\s?\d{1,2})? (?!BCE|CE|BC\b|AD\b)[A-Z]/.test(d) ? "on " + d : /century/.test(d) ? "in the " + d : "in " + d);
  const STOP = new Set("the a an of and or in on at to by for from with as its his her their was were is are that this which who it he she they about into over under than then but not one two three".split(" "));
  const wordsOf = s => (s.toLowerCase().match(/[\p{L}\d]+/gu) || []).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.length > 5 ? w.slice(0, 5) : w);

  /* q: { title, question, abstract, label, before, answer, after, context, year, person, flag, hide, subject } — plain text but for question and abstract (authored HTML). */
  function factSentence(q, mark, blank, esc) {
    const TERM = "\u0001", GAP = "\u0002", CAP = "\u0003";   // the term, the blank, the term at the start of a sentence
    const answer = q.answer.trim(), core = answer.replace(/^(?:the|a|an) /i, "").replace(/[,;:]+$/, "");
    const leak = new RegExp("(?<![\\p{L}\\d])" + rxq(core) + "(?![\\p{L}\\d])", "iu");
    const termRx = new RegExp("(?<![\\p{L}\\d])" + rxq(q.title) + "(?![\\p{L}\\d])", "giu");
    const html = text => {
      let out = text.replace(/\s+([.,;?])/g, "$1").replace(/\s+/g, " ").trim();
      if (q.hide) out = out.replace(q.hide, "…");
      const shown = q.hide ? q.title.replace(q.hide, "…") : q.title;
      let first = true;   // the term is marked once
      return esc(out).replace(new RegExp("[" + TERM + CAP + "]", "g"), c => { const w = c === CAP ? upper(shown) : shown, f = first; first = false; return f ? mark(w) : esc(w); })
        .replace(new RegExp(GAP, "g"), () => blank);
    };
    const abs = flat(q.abstract), rawQ = String(q.question || ""), openQ = flat(rawQ.replace(/<span class="blank">[\s\S]*?<\/span>/g, GAP));
    // the article the card's own sentence gives the term: "the Nile Delta", "a hoplite", "Cleopatra"
    const art = q.subject || /^[A-Z]{2,}\d*$/.test(q.title) ? "" : (openQ.match(new RegExp("\\b(the|an?) (?:so-called )?" + GAP, "i")) || abs.match(new RegExp("^(The|An?) " + rxq(q.title) + "(?![\\p{L}\\d])", "iu")) || ["", ""])[1].toLowerCase();
    const T = q.flag ? "the flag of " + TERM : q.subject || (art ? art + " " : "") + TERM, TC = q.flag ? "The flag of " + TERM : q.subject ? upper(q.subject) : art ? upper(art) + " " + TERM : CAP;
    function direct0() { return new RegExp(GAP + "[^.]{0,80}?\\b(?:is|was|has|had)\\b").test(openQ); }
    const many = !direct0() && art === "the" && /[^suis]s$/.test(q.title) && !/ of | in | for /.test(q.title) || new RegExp(GAP + "(?:,[^,]{3,80},)? (?:were|are|have)\\b").test(openQ);
    const lead = openQ + " " + (sentencesOf(abs)[0] || "");
    const direct = openQ.match(new RegExp(GAP + "[^.]{0,80}?\\b(is|are|has|have|means|was|were|had)\\b"));
    const now = direct ? /^(?:is|are|has|have|means)$/.test(direct[1]) : (lead.match(/\b(?:is|are|has|have|means|marks|lies|can)\b/g) || []).length > (lead.match(/\b(?:was|were|had|became|\w+ed)\b/g) || []).length;
    const be = (plural) => now ? (plural ? "are" : "is") : (plural ? "were" : "was"), did = now ? (many ? "do" : "does") : "did";

    /* ---- the clue ---- */
    const gives = (text, loose) => {
      const t = text.toLowerCase(); if (leak.test(text)) return true;
      if ((answer.match(/\d{3,}/g) || []).some(n => new RegExp("\\b" + n + "\\b").test(text))) return true;
      const a = wordsOf(core).filter(w => !wordsOf(q.title).includes(w)), have = new Set(wordsOf(t));
      return a.length > 0 && a.filter(w => have.has(w)).length / a.length >= (loose ? 0.75 : 0.5);
    };
    const clue = (() => {
      if (q.subject) return "";
      const own = openQ.replace(new RegExp(GAP, "g"), TERM), c = [];
      if (!q.flag && openQ.includes(GAP) && !/on the map|is shaded|flag is shown|flag shown|shown (?:here|above)|pictured/i.test(openQ)) c.push(own);
      const first = sentencesOf(abs).find(s => termRx.test(s) | (termRx.lastIndex = 0)); if (first && first.split(" ").length <= 45) c.push(first.replace(termRx, TERM));
      for (const s of sentencesOf(abs)) { termRx.lastIndex = 0; if (s !== first && termRx.test(s) && s.split(" ").length <= 35 && !/^(?:It|He|She|They|This|That|These|Those|But|Yet|So|Its|His|Her|Their|Another|Both)\b/.test(s)) c.push(s.replace(termRx, TERM)); }
      // the sentence after the first, its pronoun turned back into the name
      const second = sentencesOf(abs)[1];
      if (!q.flag && first && first === sentencesOf(abs)[0] && /^(?:It|He|She) (?:is|was|has|had|became|lies|began|stood|ruled|served|wrote|made|led|won|took|runs|covers|marks|forms|helps|can|may|did|\w+ed)\b/.test(second || "") && second.split(" ").length <= 35)
        c.push(second.replace(/^(?:It|He|She)\b/, (art ? upper(art) + " " : "") + TERM));
      for (const loose of [false, true]) for (let s of c) {
        s = s.trim(); if (!/[.?!][’”]?$/.test(s)) s += ".";
        if (q.flag && (!/\bflag\b/i.test(s) || /\bthem\b/.test(s))) continue;
        if (q.hide ? true : !gives(s.replace(new RegExp(TERM, "g"), ""), loose)) return s[0] === TERM ? CAP + s.slice(1) : s;
      }
      return "";
    })();

    /* ---- the label ---- */
    const label = q.label.trim(), first = label.split(" ")[0], ws = label.toLowerCase().split(" ");
    const proper = /[A-Z\d]/.test(first.slice(1)) || /^\p{Lu}\p{L}+[’']s$/u.test(first) && !/^(?:Today|World|King|Queen|Women|Men|Father|Mother)/.test(first) ||
      /(?:[^dh]ian|ean|ese|nish|lish|tish|wish|kish)$|^(?:Mongol|Greek|French|Dutch|Roman|German|Arab|Viking|Nazi|Soviet|Hindu|Buddhist|Muslim|Christian|Nile|Tang|Song|Ming|Qing|Han|Zhou|Shang|Rome|Athens|Sparta|Manchu|Turkish|Mughal|Ottoman|Maratha|Sikh|Latin|Sanskrit|Czech|US|UN|EU|UK)$/.test(first) ||
      new RegExp("[\\p{Ll},] " + rxq(first) + "(?![\\p{L}])", "u").test(abs + " " + openQ);
    const l = proper ? label : label[0].toLowerCase() + label.slice(1);
    const before = q.before.trim(), after = q.after.replace(/\.$/, ""), ctx = q.context.split(" · ")[0].replace(/\s*\([^)]*\)/g, "").trim();
    const isPart = w => !/^(?:need|creed|deed|seed|feed|reed|breed|speed|greed|bed|seabed|riverbed|red|dead|shed|watershed|hundred|sacred|used|breed|weed|embed)$/.test(w) && /ed$/.test(w) || IRREGULAR.has(w);
    const isVerb = w => isPart(w) || ACTIVE.has(w) || PERSON_ACTIVE.has(w);
    const i0 = ADVERBS.has(ws[0]) && ws.length > 1 ? 1 : 0, prep = PREP.test(label), lastW = ws[ws.length - 1];
    const active = w => ACTIVE.has(w) || (q.person && PERSON_ACTIVE.has(w)) || (PERSON_ACTIVE.has(w) && !BOTH.has(w));
    const plural = w => /s$/.test(w) && !/(?:ss|us|is|ics|basis|means|series|news)$/.test(w) || /^(?:people|men|women|children|feet|dead|data|media|phenomena|criteria)$/.test(w);
    const dateBefore = new RegExp("^(" + DATE + ")(?: \\([^)]*\\))?\\s*[,:;]?$").exec(before), D = dateBefore && HAS_YEAR.test(dateBefore[1]) ? dateBefore[1] : "";
    const ctxDate = DATE_ONLY.test(ctx) && HAS_YEAR.test(ctx) ? ctx : "", at = D || ctxDate, atW = at ? " " + when(at) : "";
    const isDate = HAS_YEAR.test(answer) && (DATE_ONLY.test(answer) || answer.split(" ").length < 8 && new RegExp("^(?:\\d|c\\. |" + MONTH + ").*\\b(?:" + MONTH + ")\\b.*\\d{3,4}(?: (?:BCE|CE))?$").test(answer)), body = before || after;
    // the event a label names, as a clause: "it was crowned", "the school was opened", "the treaty ended"
    const clause = (() => {
      if (prep) return "";
      if (ws.length - i0 === 1 && isVerb(ws[i0])) { const adv = i0 ? ws[0] + " " : ""; return active(ws[i0]) ? [T, adv + ws[i0]] : [T, (many ? "were " : "was ") + adv + ws[i0]]; }
      if (ws.length > 1 && isVerb(lastW) && !isVerb(ws[0]) && !/^(?:last|first) (?:read|cast)$/.test(l)) {
        const noun = l.slice(0, l.length - lastW.length).trim(), adv = (noun.match(/ (first|last|finally|officially)$/) || [""])[0], n = adv ? noun.slice(0, -adv.length) : noun, nw = n.toLowerCase().split(" ").pop();
        if (ADVERBS.has(n.toLowerCase())) return "";
        const NP = (proper || /^(?:his|her|its|the|all|most|two|three|four|\d)/i.test(n) ? "" : "the ") + n;
        return active(lastW) && !BOTH.has(lastW) ? [NP, adv.trim() + " " + lastW] : [NP, (plural(nw) ? "were" : "was") + adv + " " + lastW];
      }
      if (ws.length > 1 && i0 === 0 && /^(?:became|made|named|called|declared|crowned|elected|created|added|sent|moved|returned|joined|renamed|left|given|ceded|sold|lost|taken|born|settled|admitted|abolished|retaken|begun|signed|banned|freed|opened)$/.test(ws[0])) return active(ws[0]) ? [T, l] : [T, (many ? "were " : "was ") + l];
      return "";
    })();
    const own = clause && clause[0] === T, say = clause ? (own ? TC : upper(clause[0])) + " " + clause[1] : "", inT = clause && !own && !clue ? " in the story of " + T : "";
    const np = (/^(?:the|its|his|her|their|all|most|other|some|two|three|four)\b/i.test(l) || /^\S+[’']s?\b/.test(l) && proper || proper && !/ \p{Ll}/u.test(label) ? "" : "the ") + l, head = lastW.replace(/[^\p{L}]/gu, "");
    const tail = (() => {   // ", dated c. 510 BCE" after the gap is a fact to show beside the question
      const m = after.match(new RegExp("^,? (?:in |on |by |from )?(" + DATE + ")$")); return m && HAS_YEAR.test(m[1]) ? m[1] : "";
    })();
    const fragment = (/^[,;:]/.test(after) ? "" : "") + (D ? when(D) + before.slice(before.indexOf(D) + D.length) : before) + (before ? " " : "") + GAP + after;

    const quoted = () => "Which fact about " + T + " goes with the words “" + l + "”" + (D ? " and the date " + D : tail ? " and the date " + tail : "") + "?";
    let ask = (() => {
      if (q.kind === "design") return "The flag of " + TERM + " can be described like this: " + before + (before ? " " : "") + GAP + after + ".";
      // a Russian date in both calendars: the row's answer is the calendar's name, or the date in the other one
      const cal = answer.match(/^(.*?)\b(New|Old) Style\b/);
      if (cal) {
        const what = /^(?:date|fought|battle)$/i.test(label) ? T : /^(?:birth|born|death|died)$/i.test(label) ? "the " + (/^b/i.test(label) ? "birth" : "death") + " of " + T : "“" + label + "” in the account of " + T;
        const given = (before.match(new RegExp(DATE)) || [at || (HAS_YEAR.test(ctx) ? (ctx.match(new RegExp(DATE)) || [""])[0] : "")])[0];
        if (!/\d/.test(cal[1].replace(/\(.*?\)/g, ""))) { if (given) return "By which calendar is " + given + " the date of " + what + "?"; }
        else if (DATE_ONLY.test(cal[1].trim().replace(/[,(]+$/, ""))) return "What is the " + cal[2] + " Style date of " + what + "?";
      }
      // ages
      if (/\(\s*(?:aged?|at)(?: about)?$/i.test(before) || /^aged? /i.test(before) && /^[\d–\- ]+$/.test(answer)) {
        const d = (before.match(new RegExp("^(" + DATE + ")(?=[ ,(])")) || [])[1], on = d && HAS_YEAR.test(d) ? " " + when(d) : "";
        if (/^(?:death|died|dies|killed|executed|murdered|assassinated)/i.test(label)) return "How old was " + T + " at death" + on + "?";
        return own ? say + on + ". How old was " + T + " at the time?" : clause ? "How old was " + T + " when " + clause.join(" ") + on + "?" : "How old was " + T + on + ", at the time of " + (proper ? "“" + label + "”" : np) + "?";
      }
      // continuation lines: the first line is the clue, this line is the rest of it
      if (q.context) {
        const place = /^\p{Lu}[\p{L}’' -]+(?:,|$)/u.test(answer) && !body;
        if (/^(?:birth|born)$/i.test(label)) return ctxDate ? (place ? "Where was " : "What is known about the birth of ") + T + (place ? " born" : "") + " " + when(ctxDate) + "?" : "What else is known about the birth of " + T + ", besides this: " + flat(q.context.replace(/ · /g, ", ")) + "?";
        if (/^(?:death|died|dies)$/i.test(label)) return (place ? "Where did " + T + " die" : "What is known about the death of " + T) + (ctxDate ? " " + when(ctxDate) : ", besides this: " + flat(q.context.replace(/ · /g, ", "))) + "?";
        const c = flat(q.context.replace(/ · /g, ", "));
        const told = clause ? say + " " + (ctxDate || new RegExp("^" + DATE).test(c) ? when(c) : ": " + c) : upper(np) + " of " + T + " " + be(plural(head)) + (ctxDate ? " dated " + ctxDate : " " + (/^[A-Z]/.test(c) ? ": " : "") + c);
        return told.replace(" :", ":") + ". " + (body ? "The record adds: " + fragment + "." : "What else is known about this?");
      }
      // the labels that turn up on hundreds of cards
      if (!after || tail) {
        const late = tail ? " " + when(tail) : "";
        if (/^(?:birth|born)$/i.test(label)) return isDate && !body ? "When was " + T + " born?" : !before || D ? (isDate ? "When was " : /^[\p{Lu}]/u.test(answer) ? "Where was " : "") + (isDate || /^[\p{Lu}]/u.test(answer) ? T + " born" + atW + late + "?" : TC + " was born" + atW + " " + GAP + late + ".") : TC + " was born " + fragment + ".";
        if (/^(?:death|died|dies)$/i.test(label)) return isDate && !body ? "When did " + T + " die?" : (!before || D) && /^\p{Lu}/u.test(answer) ? "Where did " + T + " die" + atW + late + "?" : (!before || D) && !isDate ? "What is known about the death of " + T + atW + late + "?" : TC + " died " + fragment + ".";
        if (!before && label === "Location" && q.artwork) return TC + " is held at " + GAP + ".";
        if (!before && PLACE.has(l.toLowerCase())) return "Where " + be(many) + " " + T + late + "?";
        if (!before && /^found$/i.test(label) && !isDate) return "Where " + (many ? "were " : "was ") + T + " found" + late + "?";
      }
      if (q.geo && !body) {
        if (/^constitution$/i.test(label)) return "What date is given for the constitution in force in " + T + "?";
        if (/^population growth$/i.test(label)) return "By how much has the population of " + T + " changed, and over which years?";
        if (/^rank in /i.test(label)) return "How does " + T + " rank by population " + l.slice(5).replace(/^in (?!the |its )/, (m) => /^in (?:prefecture|province|state|country)/.test(l.slice(5)) ? "in its " : m) + "?";
        if (/^(?:independence|statehood|abolition|unification)$/i.test(label)) return "When did " + T + " gain " + l + "?";
        if (/^UN member(?:ship)?$/.test(label)) return "When did " + T + " join the United Nations?";
        if (/^countries$/i.test(label)) return "Which country or countries " + (now ? "does " : "did ") + T + " lie in or touch?";
        if (/^protected as$/i.test(label)) return "Under what name is " + T + ", or part of it, protected?";
        if (/^area as drawn$/i.test(label)) return "How large was " + T + " as the map draws it?";
        if (/^map year$/i.test(label)) return "Which year’s borders does the map of " + T + " show?";
      }
      if (/^(?:name )?meaning$|^name means$|^means$/i.test(label) && !body) return "What does the name " + (q.person || art ? "of " + T : "“" + TERM + "”") + " mean?";
      const nm = label.match(/^(.+) means$/i); if (nm && !body) return "What does the " + nm[1].toLowerCase() + " of " + T + " mean?";
      // a label with a preposition at its end: "Named for", "Home to", "Rests on"
      if (prep && !body) {
        const w0 = ws[i0] || "";
        if (VERBS3.has(w0)) return "What does " + T + " " + w0.replace(/ies$/, "ie").replace(/([^i])es$/, (m, a) => /[sxz]$|ch$|sh$/.test(a) ? a : a + "e").replace(/([^se])s$/, "$1") + " " + ws.slice(i0 + 1).join(" ") + "?";
        if (isPart(w0)) { const by = ws[ws.length - 1] === "by"; return (by ? "Who or what " : "What ") + (by ? be(many).replace(/^is$/, "was").replace(/^are$/, "were") + " " + T + " " + l + "?" : (many ? "were " : "was ") + T + " " + l + "?"); }
        if (active(w0)) return "What is known about how " + T + " " + l + "?";
        if (/^(?:home|capital|heir|patron|part|close|next|due|common|famous|active|similar|known|best known|now|early|successor|opposed|sacred|source|ancestor)\b/.test(l)) return "What " + be(many) + " " + T + " " + l + "?";
        if (/^(?:god|goddess|lord|lady|king|queen|ruler|symbols?|head|son|daughter|brother|sister|wife|husband) of$/.test(l)) return "What or whom " + be(many) + " " + T + " the " + l + "?";
        return quoted();
      }
      if (ws.length === 1 && VERBS3.has(ws[0]) && !/^(?:means|uses|lies)$/.test(ws[0]) && !body) return "What does " + T + " " + ws[0].replace(/([^s])s$/, "$1") + "?";
      if (/^now in$/i.test(label) && !body) return "Where is " + T + " now?";
      if (/^(?:before|after|in|on|at|under|over|by|from|with|during|since|until|among|near|for|to|behind|inside|outside|against)$/.test(ws[0]) && !body) return isDate ? "What date is given for " + T + " under the heading “" + label + "”?" : "What is recorded about " + T + " " + l + "?";
      const adv = l.match(/^(.+) (today|now|then|later|earlier)$/); if (adv && !clause && !body) return "What " + (/today|now/.test(adv[2]) ? (plural(adv[1].split(" ").pop()) ? "are" : "is") : be(plural(adv[1].split(" ").pop()))) + " the " + adv[1] + " of " + T + " " + adv[2] + "?";
      if (q.geo && !body && /^rain and heat$/i.test(label)) return "Which years do the rainfall and temperature figures for " + T + " cover?";
      // an event
      if (clause) {
        if (!body && isDate) return "When " + (/^(?:was|were) /.test(clause[1]) ? clause[1].split(" ")[0] + " " + clause[0] + " " + clause[1].replace(/^\w+ /, "") + inT + "?" : "was it that " + clause.join(" ") + inT + "?");
        if (/\b(?:called|named|renamed|nicknamed|known)$/.test(l) && !body) return "What " + (many ? "were " : "was ") + clause[0] + " " + clause[1].replace(/^(?:was|were) /, "") + inT + "?";
        if (body && (D || /^(?:by|in|on|at|from|under|near|to|with|between|after|before|for|about|around|c\.|probably|perhaps|possibly|late|early|mid|until|over|nearly|as)\b/i.test(before) || !before) && !(before && !D && /^[A-Z]/.test(before) && !/^(?:By|In|On|At|From|Under|Near|To|With|Between|After|Before|For|About|Around|Probably|Perhaps|Possibly|Late|Early|Mid|Until|Over|Nearly|As)\b/.test(before)))
          if (before) return say + inT + " " + (D ? fragment : fragment[0].toLowerCase() + fragment.slice(1)) + ".";
        if (!body && /^(?:by|in|on|at|from|under|near|to|with|between|after|before|for|until|over|as|when|during|along|inside|across|off|beside|outside)\b/i.test(answer)) return say + inT + " " + GAP + ".";
        if (!body && /^(?:about |around |nearly |some |over |more than )?[\d,.]+/.test(answer)) return say + inT + ". What figure is given for this?";
        if (!before && tail) return "What is known about how " + clause.join(" ") + inT + " " + when(tail) + "?";
        const ld = before.match(new RegExp("^(" + DATE + ")(?=[ ,;(])")); if (ld && HAS_YEAR.test(ld[1])) return say + inT + " " + when(ld[1]) + before.slice(ld[1].length) + (/[(–-]$/.test(before) ? "" : " ") + GAP + after + ".";
        if (body) return "The record says that " + clause.join(" ") + inT + ": " + fragment + ".";
        return "What is known about how " + clause.join(" ") + inT + "?";
      }
      if (!body) {   // the figure boxes, and the plain measures
        const of = (w) => "The " + l + " of " + T + (q.year ? " in " + q.year + " was " : " " + w + " ") + GAP + ".";
        if (/^(?:Length|Height|Width|Depth|Diameter|Mass|Population|Area|Surface area|Maximum depth|Average depth|Elevation|Capital|Main export|Largest city|Highest point)$/.test(label)) return of("is");
        if (label === "Artist") return "The artist who created " + T + " was " + GAP + ".";
        if (label === "Range" && q.kind === "figure") return "The mountain range that includes " + T + " is the " + GAP + ".";
        if (/^(?:Country|State|Province)$/.test(label)) return TC + " is in " + GAP + ".";
        if (label === "Prefecture") return TC + " is in the prefecture of " + GAP + ".";
      }
      // a noun
      const named = proper && !label.split(" ").slice(1).some(w => /^\p{Ll}/u.test(w) && !/^(?:of|the|and|de|la|le)$/.test(w)) && ws.length < 5 && !/(?:[’']s)\b/.test(first) && !/[A-Z]/.test(first.slice(1));
      const ofT = (HAS.has(head) || PEOPLE.test(label) || q.kind === "figure" ? " of " : " in the case of ") + T, who = PEOPLE.test(label) && !/^\d/.test(answer);
      const year = q.year ? " in " + q.year : "";
      if (named) return body && !D && !tail ? "In the account of " + T + ", “" + label + "” stands for " + fragment + "." : isDate && !body ? "What date goes with “" + label + "” in the account of " + T + "?" : "What is recorded about “" + label + "”" + (at ? " " + when(at) : tail ? " " + when(tail) : "") + " in connection with " + T + "?";
      const odd = ws.length > 1 && (IRREGULAR.has(ws[0]) || isVerb(ws[0]) && (!/ed$/.test(ws[0]) || PREP.test(ws[1])) || /^(?:unlike|as|like|not|no|how|why|who|what|if|so)$/.test(ws[0]) || ws.slice(1).some(w => /^(?:to|into|for|by|as|from|at|under|after|before)$/.test(w)) && !/^(?:road|right|way|route|threat|reason|name|word|term|claim|link|time|tax|tribute)/.test(l));
      if (odd && (!body || D && !after || tail && !before)) return isDate && !body ? "What date goes with the words “" + l + "” in the account of " + T + "?" : quoted();
      if (!body && isDate) return "What date is given for " + np + ofT + "?";
      if (!body || D && !after || tail && !before) return (who ? "Who " : "What ") + be(plural(head)) + " " + np + ofT + (D ? " " + when(D) : tail ? " " + when(tail) : year) + "?";
      return "One entry in the account of " + T + ", “" + label + "”, reads: " + before + (before && !/[(–-]$/.test(before) ? " " : "") + GAP + after + ".";
    })();

    if (q.besides) ask = /\?$/.test(ask) ? ask.slice(0, -1) + (ask.includes(", besides this: ") ? "; " : ", besides this: ") + q.besides + "?" : ask.slice(0, -1) + " (besides this: " + q.besides + ").";

    /* ---- the background's own sentence ---- */
    if (!q.plain && !q.besides && !q.flag && !q.hide && !q.subject && core.length > 3 && !/^[\d,.–\- ]+$/.test(core) && !gives(q.title)) {
      const stems = wordsOf(label), near = [...(before + " " + after + " " + q.context).matchAll(/\d{3,4}/g)].map(m => m[0]);
      const all = new RegExp("(?<![\\p{L}\\d])" + rxq(core) + "(?![\\p{L}\\d])", "giu"); let best = null;
      for (const s of sentencesOf(abs)) {
        if ((s.match(all) || []).length !== 1) continue;   // one blank to a question
        const n = s.split(" ").length; if (n < 9 || n > 45 || /[“‘(][^”’)]*$/.test(s.replace(/[\p{L}]’[\p{L}]/gu, "")) ) continue;
        const have = new Set(wordsOf(s.replace(all, ""))), has = termRx.test(s); termRx.lastIndex = 0;
        const score = stems.filter(w => have.has(w)).length * 3 + near.filter(y => s.includes(y)).length * 2 + (core.split(" ").length >= 3 ? 2 : 0) + (has ? 1 : 0);
        if (score >= 3 && (!best || score > best.score)) best = { s, n, has, score };
      }
      if (best) {
        let s = best.s.replace(all, GAP).replace(termRx, TERM); if (s[0] === TERM) s = CAP + s.slice(1);
        if (best.has) return html(s);
        if (clue && (clue + " " + s).split(" ").length <= 60) return html(clue + " " + s);
      }
    }
    return html((clue ? clue + " " : "") + ask) + (ask.endsWith("?") ? "<br>" + blank : "");
  }

  window.FolioDerivativeClues = { REVIEWED_DATES, WW2_ACTIONS, WW2_PEOPLE, REVIEWED_DETAILS, historyDateClue, factSentence };
})();
