# The last day of 1100

**The proposed cutoff is correct.** Monday 31 December 1100 in the proleptic Gregorian calendar is Monday 24 December in the Julian calendar. The next local Julian civil day is Christmas. This distinction changes the account of two successions and an English court.

The [daily test](calendar.csv) runs integer March-based Julian day calculations in both directions. An elapsed Julian year and month count from year 1, with a two-day epoch adjustment, feeds a separate Gregorian ordinal implementation in Python's datetime. Both agree on every date and weekday in Julian 1098–1102, including day-to-day increments. Invalid Gregorian 1100-02-29, Julian 1100-02-30, April 31, day zero and months 0 and 13 are rejected. The noon JDN is an integer date index here. No historical time zone or hour can be recovered from it.

Julian | Gregorian | Weekday | JDN
---|---|---|---:
1099-12-25 | 1099-12-31 | Sunday | 2122826
1099-12-26 | 1100-01-01 | Monday | 2122827
1100-01-01 | 1100-01-07 | Sunday | 2122833
1100-02-28 | 1100-03-06 | Tuesday | 2122891
1100-02-29 | 1100-03-07 | Wednesday | 2122892
1100-03-01 | 1100-03-08 | Thursday | 2122893
1100-12-23 | 1100-12-30 | Sunday | 2123190
1100-12-24 | 1100-12-31 | Monday | 2123191
1100-12-25 | 1101-01-01 | Tuesday | 2123192
1100-12-31 | 1101-01-07 | Monday | 2123198
1101-01-01 | 1101-01-08 | Tuesday | 2123199
1101-12-24 | 1101-12-31 | Tuesday | 2123556

Gregorian 1100 has 365 days. Julian 1100 has 366. Matching nominal dates up to February 28 differ by six days. From March 1 they differ by seven. A Julian February 29 has no same-named Gregorian day that year.

## Authority before the crown

References below use the keys and zero-based passages in [reviewed passages](verified.csv), joined to the [source ledger](sources.csv). Source dates here are Julian unless qualified. Gregorian dates in parentheses are computed, and “around” remains approximate.

- Al-Afdal's intervention put Jerusalem back under Fatimid rule in 1098. The 1099 siege began June 7 (June 13). July 15 (July 21) is the capture. The interval between the two includes July 1. The [Gesta](https://la.wikisource.org/wiki/Gesta_Francorum_et_aliorum_Hierosolimitanorum) ¶136 has the eighth-day election and “elegerunt ducem Godefridum principem ciuitatis”. A duke elected prince of the city is different evidence from an attested royal style. Avoid imposing a standard official title on Godfrey from later usage. The August 12 field victory near Ascalon left the city available as an Egyptian base. See Al-Afdal_Shahanshah ¶4, Siege_of_Jerusalem_(1099) ¶63, Battle_of_Ascalon ¶10 and Baldwin_I_of_Jerusalem ¶39.
- Godfrey died July 18, 1100 (July 25). Control of the tower, a delegation from his party, the claims of the patriarch and the succession were separate steps. Compare [Albert VII](https://la.wikisource.org/wiki/Historia_hierosolymitanae_expeditionis/VII) ¶42–43, 61 with Baldwin_I_of_Jerusalem ¶33, 37–40. Fulcher's “in regni principem” belongs to the account of the invitation. His “VI Nonas Octobris” counts inclusively to October 2 (October 9). Baldwin of Boulogne left Edessa. Baldwin of Bourcq's succeeding there does not transfer Edessa to Jerusalem.
- [Fulcher, Historia, ed. Hagenmeyer, 1913](https://archive.org/download/historiahierosol00foucuoft/historiahierosol00foucuoft_djvu.txt), II.1–3, OCR lines 20210, 20268–69, 21050–57, gives “ut regem iam suum” in the reception at **Jaffa**. His account then takes Baldwin into Jerusalem, with the patriarch absent. The November 9 (November 16) entry is approximate. Albert's prince language and the narrative anticipation of kingship are compatible with effective command. Neither establishes the date of the first royal subscription. The 1104 formula quoted in the modern biography ¶40 is retrospective. No original charter dated between entry and Christmas was authenticated here.
- Albert ¶74–76 and Fulcher II.4 support a leader received before the expedition. The operations near Ascalon and beyond the Jordan demonstrate command without fixing a frontier. Fulcher II.5.12, lines 21953, 22009–12, 22032–34, gives the winter-solstice return and reconciliation with Daimbert and the canons. The editor places the return on December 21 (28). His comparison with Albert ¶87–88 gives December 22 (29) from the third day before Christmas. Retain the difference. Both precede the cutoff.
- Fulcher II.6.1, pp. 384–385, lines 22065–67, “apud Bethleem, die nativitatis Domini”, and Albert ¶88 put the anointing and crowning on Christmas at Bethlehem. **Baldwin was already governing on Monday. The reported ceremony belongs to Tuesday, January 1, 1101 Gregorian.** Albert ¶89–90 places the recorded judicial session after the ceremony. Do not shift it into the pre-coronation period. Jerusalem remains the political centre. Bethlehem is the ceremony site.
- For Haifa, prefer Albert ¶45–55 on the Venetians and the dispute involving Tancred and Geldemar, in the sequence after Godfrey's death. The later Lordship_of_Haifa ¶2 attributes the July–August operation to Baldwin. His October departure makes that attribution problematic. Retain the chronological disagreement in [events](events.csv). Arsuf and Caesarea belong to 1101 in the reviewed accounts. Acre follows in 1104, Tripoli in 1109, Beirut in 1110, Tyre in 1124. The Sidon accounts differ on 1110/1111. The battle at Ascalon, temporary passage along the road, and enduring government of the ports require separate evidence.

## Other year boundaries

**Bohemia.** Zbečno (BretHunt ¶25) distinguishes the December 20 attack from death two days later. The Czech account of Břetislav and the reviewed German, Italian, Polish and Russian notices support December 22. These modern accounts can share sources. The sensitivity test for 20, 21 or 22 gives December 27, 28 or 29 Gregorian. The intermediate date lacks verified independent support here. BořivojCZ ¶3–4 records earlier Moravian responsibility for Brno and Znojmo. Bořivoj_II,_Duke_of_Bohemia ¶0, 2 reports December 25 and prior imperial confirmation. On this evidence Břetislav was dead, but a Christmas accession date falls beyond the snapshot. Confirmation, succession rights and enthronement can differ. A subsequent check of Cosmas supports the December 20, 22 and 25 sequence. No personal royal dignity of Vratislav II carried over to a successor.

### Bohemia after the decision

I checked the same narrative in two public-domain Latin editions of Cosmas of Prague, [1607](https://archive.org/download/bub_gb_mZb0Tr1HnY8C/bub_gb_mZb0Tr1HnY8C_djvu.txt) and [Prague 1783](https://archive.org/download/scriptorumrerum01unkngoog/scriptorumrerum01unkngoog_djvu.txt). They transmit one near-contemporary account. Neither is an independent witness to the other. See the [supplemental source ledger](bohemia-sources.csv) and [passage checks](bohemia-passages.csv). The dates below follow the 1100 annal beginning at line 12669 in the latter edition. Weekdays are calculated. OCR readings have errors and the short Latin forms here are normalized for spelling and spacing. No modern translation or facsimile is reproduced.

Julian event | Latin dating | Gregorian | Weekday | 1783 lines
---|---|---|---|---:
December 20, attack on return from hunting | vigilia of Thomas the Apostle | 1100-12-27 | Thursday | 12825–34
December 22, death after cockcrow | XI Kal. Ianuarii | 1100-12-29 | Saturday | 12883–93
December 25, Bořivoj enthroned | in ipsa die nativitatis Christi | 1101-01-01 | Tuesday | 12931–41

The [medieval Roman feast](https://en.wikipedia.org/wiki/Thomas_the_Apostle) fell on December 21. Its vigil gives the attack on December 20. The duke survives the initial wound. Count the January Kalends inclusively as day one and December 31 as day two. Day eleven is December 22. Cosmas describes an envoy to Moravia and an earlier grant by the emperor before the Christmas enthronement. His next annal describes the expulsion of the garrisons and recovery of towns by Conrad's sons (12962–78). The passage supports separating the grant, the death and the ceremony. It does not delimit a new border or identify the exercise of power between the latter two events. Placing the enthronement before the 1101 heading does not establish one universal New Year for other texts.

Lines count from one in the original UTF-8 OCR. Hash each inclusive span joined by LF without an extra final newline. The Thomas reference uses the zero-based HTML paragraph index and its untrimmed text. The 1607 item carries a Public Domain Mark. The 1783 Latin print is public domain by age. Its catalogue supplies no separate licence for the Google scan, which was excluded. I matched the two downloaded text files to their item catalogue digests. Both readings support the approved outcome.

### Further calendar controls

**England.** The [Anglo-Saxon Chronicle](https://www.gutenberg.org/cache/epub/657/pg657-images.html), Ingram with Giles, annals 1100–01, ¶592–593, gives the Thursday death of William Rufus (August 2 → August 9), Friday burial and choice, Sunday coronation at Westminster (August 5 → August 12) and Martinmas marriage (November 11 → November 18). The weekdays agree with the arithmetic. Winchester and the treasury matter for control, Westminster for the crown. The accession charter promises redress (Charter_of_Liberties ¶0, 4). Its exact diplomatic date is unverified. Robert recovered Normandy with exceptions for garrisoned castles. The annal headed **1101** begins with Henry's Christmas court at Westminster, consistent with Christmas 1100 Julian. Alton and the 1101 invasion, then Tinchebray in 1106, bound later claims. An English clause in Henry's first year can follow the August coronation without making January–July his reign. An anniversary under William II cannot be reused for Henry.

**Calendar stress test.** [Era controls](era-controls.csv) gives conditional results, not a reconstruction of scribal practice everywhere. For example, an instrument dated January 10 in Florentine 1099 normalizes to Julian January 10, 1100 (January 16 Gregorian). Pisan 1099 on that January day means January 1099. A March 25 year beginning late, including English Annunciation usage where established, differs from the anticipatory Pisan count. Venetian years change on March 1. A December 25 Christmas year turns earlier than January. Easter years require the particular moving boundary and sometimes repeat dates. This is a hypothetical charter test. A verified original charter exemplifying each style was unavailable.

At the cutoff the September Byzantine calculation gives year 6609 and indiction 9, Hispanic era 1138. A Rus’ annal can instead use March or ultra-March reckoning. Check a synchronism before converting. An indiction alone repeats every 15 years. Imperial election, royal coronation, imperial coronation and pontifical consecration need separate epochs. No additional secure late-December papal, imperial, Scandinavian or eastern itinerary found here. Armenian wandering years, Georgian cycles, individual Rus’ entries, Burmese intercalation and South Asian inscriptional eras including Vikramaditya's were not resolved to exact days.

The Friday-epoch arithmetic Hijri year 493 begins November 17, 1099 Julian, 494 on November 6, 1100 Julian. The cutoff corresponds to arithmetic 19 Safar 494. Observed crescents could shift the date. A solar Jalali reckoning based on transits cannot be substituted for an Arabic lunar report (Tabular_Islamic_calendar ¶129, 131 and Jalali_calendar ¶1). No lunar original was verified for the proposed Aknehir battle date.

**East Asian annals.** The later Song history (Song19 ¶2) has 元符三年正月己卯，哲宗崩 and the summons and enthronement of the Prince of Duan. The candidate Julian February 23, 1100 (March 1 Gregorian) has day index 15, 己卯. The death and new ruler fall in Yuanfu 3. Do not move the new era back to the accession. Liao26 ¶7–8 has 甲戌 in the seventh year. Julian February 12, 1101 (February 19 Gregorian) gives index 10. These are cycle checks, not independent astronomical lunar reconstructions. GoryeoCorrect ¶60–61, 70 has Sukjong's fifth year, envoys and a crown prince. Viet ¶132 explicitly equates the ninth year 庚辰 with Yuanfu 3 and places the epidemic in lunar month twelve. That month is not equivalent to December. The Japanese Kōwa era spans the cutoff. No precise date inferred for Kiyohira's move.

## What changes at annual resolution

The December snapshot determines this historical assessment. A Folio year exposes a single geometry. A dated polity name is checked separately on July 1. The siege of Jerusalem in progress at midyear 1099 cannot establish a July 1 Frankish name. Henry and Robert's separate governments at the end of 1100 need no midyear regnal title. Baldwin's Christmas does not establish a new border. For Song, a name-evidence item ending January 1, 1127 can cover July 1126 only up to that final year, even when the broad series continues. No convention or computed weekday silently changes an existing card timeline.
