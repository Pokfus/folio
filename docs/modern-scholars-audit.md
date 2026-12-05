# Modern scholars named in backgrounds — the cards to fix

The rule (docs/card-authoring.md "Background", `CLAUDE.md`): a history or geography card's background never
names a modern (post-1800) scholar, except whoever coined the answer term and writers of the period itself.
Science and philosophy collections are exempt. Written 2026-12-05, on request, after Egypt and India cards
were found still naming them a day after the rule was written. The rule was a sentence in the authoring spec
with no check, the Egypt chronology told writers to name "whose figure it is", and no card written before it
was swept.

**What this list is.** The output of `node .claude/scholar-names.js --list` on 2026-12-05: every card in a
history or geography collection whose background contains the surname of a modern author of one of its own
sources. It is a list TO READ, not a verdict:
- **It over-reads**: a period writer the rule allows (Paul Le Jeune, a Jesuit of the 1630s), an author's
  surname that is also a place or a dynasty (Anzick, Gupta), the subject of the card (the founder of a survey,
  the decipherer of a script, which may be the coiner exception), and modern authors who are not Western.
- **It under-reads**: a scholar the background names but no source cites, and a modern book cited in
  translation (read as an ancient text).

**How to fix a card.** Restate the view without the name ("one radiocarbon model puts it…", "an older reading
held…") and leave the name in the footnote; `node .claude/add-card.js <patch.json> --replace` then accepts it
(a patch may keep a name the shipped card had, as a lead, but never add one). A name the rule allows goes in
`.claude/scholar-allow.json` with the card id. Strike a card from this list when it is fixed, or re-run the
script and replace the list.

## The list

```
## cnh — 104 card(s)
  cnh-037  Menglong
  cnh-038  Lin
  cnh-059  Yao
  cnh-067  Wang
  cnh-069  Huan
  cnh-071  Wang
  cnh-077  Medhurst, Legge
  cnh-080  Huan
  cnh-103  Liu
  cnh-104  Liu
  cnh-143  Chavannes
  cnh-191  Liu
  cnh-235  Kuan
  cnh-270  Shou
  cnh-277  Shou
  cnh-283  Shou
  cnh-285  Shou
  cnh-286  Shou
  cnh-291  Guanzhong
  cnh-314  Wang
  cnh-321  Xuanling
  cnh-331  Shou
  cnh-335  Shou
  cnh-348  Theobald, Biot
  cnh-417  Parker, Cordier
  cnh-419  Parker
  cnh-420  Parker
  cnh-423  Tao
  cnh-438  Yule
  cnh-444  Chun
  cnh-471  Stein
  cnh-498  Zongyi
  cnh-499  Zhen
  cnh-500  Hobson
  cnh-504  Chen
  cnh-520  Wang
  cnh-524  Youguang
  cnh-533  Chen
  cnh-537  Martini
  cnh-539  Martini
  cnh-540  Martini
  cnh-541  Martini
  cnh-542  Xiuchu
  cnh-546  Gerbillon
  cnh-552  Yun, Xixiong
  cnh-553  Wang
  cnh-559  Morse
  cnh-564  Morse
  cnh-568  Guifen
  cnh-569  Carl
  cnh-572  Klein
  cnh-605  Dewey
  cnh-606  Rummel
  cnh-627  Tongfa
  cnh-657  Shaoqi
  cnh-658  Kuisong
  cnh-669  Shaoqi
  cnh-684  International
  cnh-719  Wallace
  cnh-729  Fund
  cnh-735  Baoqi
  cnh-736  Zhiji
  cnh-751  Wang
  cnh-753  Little
  cnh-754  Wang
  cnh-758  Lin
  cnh-759  Lin, Doolittle
  cnh-770  Chen
  cnh-772  Chengdu
  cnh-783  Tibetan
  cnh-802  Sixie
  cnh-812  Blakiston, Bird
  cnh-813  Chen
  cnh-815  Hosie
  cnh-816  Hosie, Rockhill
  cnh-819  Yule, Burnell
  cnh-820  Hunter, Yule, Burnell
  cnh-824  Zongyi
  cnh-851  Deming
  cnh-853  Legge
  cnh-859  Dunyi
  cnh-869  Yuanlao
  cnh-876  Hongjing
  cnh-878  Hong
  cnh-891  Edkins
  cnh-893  Stein
  cnh-902  Groot
  cnh-911  Deqing
  cnh-917  Wade
  cnh-920  Tong
  cnh-923  Deqing
  cnh-937  Stein, Pelliot
  cnh-943  Hirth
  cnh-950  Qichang, Wang
  cnh-951  Yanyuan
  cnh-960  Jia
  cnh-966  Chavannes
  cnh-970  Defu
  cnh-982  Stein
  cnh-987  Wylie
  cnh-990  Jiazhen
  cnh-994  Yingxing, Hosie
  cnh-998  Shizhen
  cnh-1000  Hong
## eg — 27 card(s)
  eg-025  Dee
  eg-026  Dee
  eg-027  Wengrow
  eg-029  Petrie
  eg-037  Dee
  eg-038  Dee
  eg-050  Dee
  eg-051  Dee
  eg-053  Dee
  eg-056  Dee
  eg-057  Dee
  eg-058  Dee
  eg-059  Dee
  eg-060  Dee
  eg-061  Dee
  eg-062  Dee
  eg-064  Dee
  eg-107  Associates
  eg-108  Lehner, Associates
  eg-109  Petrie
  eg-127  Sethe
  eg-160  Oudheden
  eg-197  Petrie
  eg-343  Shelley, Oldfather
  eg-738  Oldfather
  eg-899  Champollion
  eg-970  Piranesi, Denon
## gc — 47 card(s)
  gc-004  Zhu
  gc-005  Liu
  gc-504  Zhu
  gc-505  Wang
  gc-016  Chang
  gc-018  Liu
  gc-516  Zhu
  gc-518  Wang
  gc-030  Chang
  gc-531  Chang
  gc-031  Chang
  gc-801  Liu, Bird
  gc-805  Garnier
  gc-806  Hunter
  gc-812  Bailey, Ward
  gc-813  Chen
  gc-815  Zhongyan
  gc-816  Zhu
  gc-817  Ward
  gc-821  Chengda
  gc-822  Liu
  gc-823  Needham
  gc-827  Hedin
  gc-829  Littledale, Hedin
  gc-830  Bird
  gc-832  Hosie
  gc-836  Colquhoun
  gc-905  Little, Bird
  gc-906  Stein, Hedin
  gc-908  Xiake, Qianyi
  gc-910  Houston
  gc-911  Stein
  gc-912  Merzbacher
  gc-914  Chengda, Little
  gc-915  Wang
  gc-916  Xiake
  gc-917  Wang
  gc-918  Kawaguchi, Hedin, Thubron
  gc-921  Xiake
  gc-922  Xiake
  gc-927  Rock, Ward
  gc-928  Ward
  gc-929  Zhu, Xiake
  gc-930  Xiake, Fortune, Hong
  gc-932  Ward
  gc-935  Tilman, Hedin
  gc-936  Ward
## geo — 27 card(s)
  geo-749  Roberts
  geo-801  Schoolcraft, Twain
  geo-901  Bird, Canada
  geo-802  Guard, Longfellow
  geo-914  Ellis
  geo-918  Hitchcock
  geo-919  Dodge
  geo-910  Manly
  geo-911  Brewer
  geo-804  Frémont, Stansbury
  geo-805  Powell
  geo-806  Marquette
  geo-808  Hennepin, Canada
  geo-812  Clark
  geo-902  Ives, Powell
  geo-904  Stuck
  geo-905  Vancouver
  geo-816  Frémont, Twain
  geo-817  House
  geo-832  Fitzgerald
  geo-836  Clark
  geo-839  Fisheries
  geo-916  Whitney, Hittell
  geo-917  Bates, Climb
  geo-920  Kephart
  geo-923  Vancouver
  geo-939  Hawthorne
## gr — 15 card(s)
  gr-008  Evans
  gr-010  Evans
  gr-019  Evans
  gr-020  Evans
  gr-022  Evans
  gr-023  Evans
  gr-024  Evans
  gr-030  Evans
  gr-062  Schliemann
  gr-092  Tsountas
  gr-668  Bury
  gr-790  Ampelius
  gr-874  Mark
  gr-876  Mark
  gr-924  Games
## gru — 32 card(s)
  gru-015  Kennan
  gru-018  Murchison
  gru-026  Kennan
  gru-042  Reclus
  gru-043  Reclus
  gru-044  Reclus
  gru-045  Reclus
  gru-046  Reclus
  gru-047  Reclus
  gru-505  Kennan
  gru-509  Kennan
  gru-520  Murchison
  gru-522  Murchison
  gru-517  Meerovich
  gru-548  Reclus
  gru-551  Reclus
  gru-543  Reclus
  gru-831  Nansen
  gru-834  Déchy
  gru-836  Cochrane
  gru-810  Melville
  gru-901  Kennan
  gru-905  Sauer, Kennan
  gru-906  Kennan
  gru-907  Reserve
  gru-914  Fersman
  gru-915  Gmelin
  gru-917  Turner, Roerich
  gru-919  Kennan
  gru-936  Mummery, Cockin, Holder, Woolley
  gru-925  Keyserling
  gru-931  Lesseps
## gw — 61 card(s)
  gw-515  Stanley
  gw-752  Winter
  gw-718  Saint-Martin
  gw-802  Initiative, Speke
  gw-807  Lynch
  gw-809  Livingstone
  gw-810  Nansen, Canada
  gw-813  Speke, Burton
  gw-818  Kennan
  gw-819  Exquemelin
  gw-821  Shackleton
  gw-827  Livingstone, Stanley, Casement
  gw-833  Livingstone
  gw-834  Burton, Stanley, Cameron
  gw-835  Lander
  gw-840  Australia, Sturt
  gw-901  Hillary
  gw-903  Whymper
  gw-905  Herzog, Buhl
  gw-906  Krapf
  gw-907  Alcock
  gw-912  Livingstone
  gw-917  Shelley
  gw-918  Whymper, Lunn
  gw-920  FitzGerald
  gw-925  Stoker
  gw-927  Bryce
  gw-928  Burnes, Robertson, Streather
  gw-929  Tod
  gw-932  Australia, Blaxland, Strzelecki
  gw-933  Krapf, Mackinder
  gw-940  Whitehead, John
  gw-841  Twain
  gw-842  Rockhill, Bird
  gw-843  Dickens
  gw-845  Longfellow, Canada
  gw-941  Canada, Bird
  gw-942  Ives, Powell
  gw-943  Houston
  gw-946  Stuck
  gw-947  Merzbacher
  gw-948  Canada
  gw-949  Vancouver
  gw-302  Wallace
  gw-303  Wallace
  gw-304  Sibree, Ellis
  gw-305  Boas
  gw-308  Simpson, Jenness
  gw-310  Greely, Sverdrup, Canada
  gw-311  Wallace
  gw-312  Zealand
  gw-313  Wallace
  gw-314  Zealand
  gw-315  Canada
  gw-317  Morga
  gw-319  Morga
  gw-321  Capron, Bird
  gw-324  McClure
  gw-327  Canada, Parry
  gw-328  Bellingshausen
  gw-329  Chile
## in — 178 card(s)
  in-007  Cunningham
  in-044  Macdonell
  in-045  Macdonell
  in-134  Prinsep
  in-135  Bühler
  in-185  Gupta
  in-199  Watters
  in-284  Venkayya
  in-290  Sastri
  in-241  Burgess
  in-248  Fergusson
  in-249  Fergusson
  in-251  Bhandarkar
  in-256  Caldwell
  in-260  Chambers
  in-301  Barani
  in-302  Nizami
  in-303  Barani
  in-305  Nizami
  in-308  Barani
  in-311  Barani
  in-312  Barani
  in-313  Barani
  in-314  Barani
  in-315  Barani
  in-316  Barani
  in-317  Barani
  in-319  Barani
  in-320  Haig, Barani
  in-321  Barani
  in-322  Afif
  in-323  Barani
  in-324  Qureshi, Barani, Afif
  in-325  Qureshi, Barani, Afif
  in-326  Barani
  in-328  Nizami
  in-331  Barani
  in-333  Yazdi, Ahmad
  in-334  Yazdi, Ahmad
  in-335  Ahmad
  in-342  Nuniz
  in-348  Nuniz, Sewell
  in-349  Nuniz
  in-350  Nuniz
  in-367  Sherwani
  in-381  Tod
  in-382  Tod
  in-394  Linschoten
  in-410  Kipling
  in-415  Yadgar
  in-420  Tod
  in-421  Tod
  in-441  Hawkins
  in-451  Fergusson
  in-453  Fergusson
  in-455  Moreland
  in-456  Qanungo, Sarkar
  in-458  Sarkar, Sharma, Faruki
  in-459  Sharma, Faruki
  in-460  Sarkar, Sharma, Faruki
  in-464  Duff
  in-465  Duff
  in-466  Duff
  in-467  Cunningham, Malcolm
  in-468  Macauliffe, Malcolm, Cunningham
  in-469  Malcolm
  in-471  Sarkar
  in-472  Moreland, Haig
  in-473  Moreland, Fraser
  in-474  Irvine, Fraser
  in-475  Sarkar, Haig, Moreland, Duff
  in-476  Sarkar, Irvine, Sadiki
  in-477  Fraser
  in-479  Sarkar, Fraser, Hanway
  in-480  Sarkar, Fraser, Hanway
  in-488  Irvine
  in-489  Sarkar
  in-490  Sarkar
  in-492  Sarkar
  in-494  Wilks
  in-498  Sarkar
  in-513  West
  in-515  Hunter, Dutt
  in-519  Dutt
  in-520  Dutt
  in-521  Dutt
  in-522  Dutt, Munro
  in-525  Duff
  in-526  Munro
  in-529  Sleeman
  in-530  Cunningham
  in-553  Curzon
  in-554  Banerjea
  in-556  Roberts
  in-557  Roberts, MacMunn
  in-558  Dutt
  in-509  Orme
  in-510  Orme
  in-541  Sen, Majumdar
  in-542  Sen, Holmes, Majumdar, Disraeli
  in-543  Sen, Kaye, Majumdar
  in-544  Engels
  in-545  Sen
  in-546  Inglis
  in-547  Sen, Holmes, Majumdar
  in-548  Holmes
  in-549  Kaye
  in-550  Disraeli, Azad, Sen, Majumdar
  in-561  Stephen
  in-563  Prinsep
  in-565  Banerjea
  in-568  Digby
  in-569  Dutt, Digby
  in-570  McNeill, Lal, Curzon
  in-575  Ghosh
  in-576  Dutt
  in-577  Dutt, Morison
  in-579  Dutt
  in-592  Pant
  in-593  Lambton
  in-595  Prinsep, Lambton
  in-535  Wilberforce
  in-584  Dutt
  in-585  Darling, Chirol, Calvert
  in-586  Darling, Dutt
  in-601  Farquhar
  in-603  Fergusson, Havell
  in-604  Byron, Havell
  in-605  Chirol
  in-606  Banerjea, Chirol, Strachey, Rai
  in-607  Sastri, Farquhar
  in-610  Sastri, Banerjea
  in-624  Rai
  in-625  Morley
  in-627  Morley
  in-629  Rai
  in-633  Curtis
  in-636  Doke
  in-637  Polak
  in-638  Doke
  in-639  Prasad
  in-649  Miller
  in-653  Coupland, Sitaramayya
  in-654  Keer
  in-655  Coupland
  in-656  Sitaramayya
  in-657  Coupland
  in-658  Sitaramayya
  in-660  Coupland
  in-661  Sitaramayya
  in-663  Prasad
  in-664  Prasad
  in-665  Prasad
  in-667  Cousins
  in-670  Sitaramayya
  in-672  Azad
  in-673  Azad
  in-674  Azad
  in-675  Tuker, Azad
  in-676  Azad
  in-677  Azad
  in-679  Azad
  in-682  Moon, Khosla
  in-683  Radcliffe
  in-684  Radcliffe
  in-685  Menon
  in-687  Menon, Moon
  in-688  Moon
  in-689  Menon, Moon
  in-690  Menon
  in-694  Smriti
  in-695  Prasad, Morley
  in-745  India
  in-756  College
  in-784  Kane
  in-786  Kane
  in-795  Savarkar
  in-734  Sabha
## jp — 2 card(s)
  jp-256  Jinja
  jp-224  Kuonji, Shū
## ko — 15 card(s)
  ko-016  Yun
  ko-018  Province
  ko-126  Busik
  ko-128  Busik
  ko-132  Kim
  ko-161  Kim
  ko-177  Jongjik
  ko-204  Suiliang
  ko-229  Busik, Kim
  ko-235  Kim
  ko-279  Deuk-gong, Yak-yong
  ko-285  Kim
  ko-287  Kim
  ko-289  Kim
  ko-296  Kim
## rm — 86 card(s)
  rm-047  Rome
  rm-067  Rome
  rm-068  Rome
  rm-093  Rose, Capitolini
  rm-106  Abbott
  rm-122  Forsythe
  rm-131  Abbott, Greenidge, Botsford, Lendering
  rm-132  Abbott, Greenidge, Lendering
  rm-139  Lanciani
  rm-140  Mattingly, Forsythe
  rm-144  Festus
  rm-170  Brunt
  rm-178  Haverfield
  rm-179  Buck
  rm-180  Forsythe
  rm-183  Gsell
  rm-184  Tarn, Gsell
  rm-197  Scullard, Tarn
  rm-198  Scullard, Schulten
  rm-207  Hallward, Schulten, Lendering
  rm-208  Hallward, Schulten
  rm-214  Ihne
  rm-216  Dodge
  rm-219  Hart, Schlieffen
  rm-223  Hallward, Lendering
  rm-224  Hallward, Hart
  rm-228  Hallward
  rm-231  Dodge, Ihne
  rm-232  Hallward
  rm-235  Ridley
  rm-237  Holleaux
  rm-238  Holleaux
  rm-245  Holleaux
  rm-246  Holleaux
  rm-247  Bevan, Shuckburgh
  rm-248  Bevan
  rm-253  Benecke
  rm-263  Schulten
  rm-264  Schulten, Martins
  rm-265  Schulten
  rm-267  Long
  rm-268  Malmendier, Poitras, Geranio, Cimma
  rm-278  Brunt
  rm-283  Greenidge
  rm-285  Last
  rm-286  Last, Rickman
  rm-287  Brunt
  rm-289  Beard
  rm-291  Syme
  rm-309  Broughton
  rm-311  Reinach
  rm-312  Reinach
  rm-321  Syme
  rm-348  Lintott, Nippel
  rm-395  Mommsen, Syme
  rm-396  Shipley
  rm-487  Platner, Ashby
  rm-491  Gibbon
  rm-504  Rawlinson
  rm-508  Pontificalis
  rm-534  Lanciani
  rm-556  Victor
  rm-559  Victor
  rm-560  Victor
  rm-564  Victor
  rm-565  Victor
  rm-568  Bury
  rm-571  Bury, Segrè
  rm-572  Kropff
  rm-621  Gibbon
  rm-639  Gibbon
  rm-656  Starr
  rm-655  Starr
  rm-707  Abbott
  rm-708  Abbott
  rm-782  Haverfield
  rm-816  Lanciani
  rm-825  Lanciani
  rm-827  Storey
  rm-841  Platner, Ashby
  rm-842  Platner, Ashby
  rm-849  Augusta
  rm-877  Nibby
  rm-921  Platner, Ashby
  rm-979  Nîmes
  rm-1000  Palladio
## ru — 57 card(s)
  ru-004  Krzewińska
  ru-006  Sadykov
  ru-007  Krzewińska
  ru-009  Rostovtzeff
  ru-010  Minns
  ru-019  Bury
  ru-021  Gretzinger
  ru-042  Howard-Johnston
  ru-080  Dimnik
  ru-082  Dimnik
  ru-092  Sagaster
  ru-094  Ostrowski
  ru-112  Hrytsak
  ru-114  Wynar
  ru-161  Krom
  ru-168  Thyrêt
  ru-184  Krom
  ru-188  Zajc
  ru-232  Margeret
  ru-281  Gordon
  ru-282  Gordon
  ru-284  Gordon
  ru-342  Dashkova
  ru-347  Morley
  ru-328  Bain
  ru-374  Wiener
  ru-375  Wiener
  ru-378  Waliszewski
  ru-382  Czartoryski
  ru-384  Czartoryski
  ru-354  Holderness
  ru-420  Kennan
  ru-432  Moltke
  ru-434  Görgei
  ru-459  Kipling
  ru-474  Wallace
  ru-475  Wallace
  ru-477  Lowe
  ru-564  Reed
  ru-571  Reed
  ru-572  Reed
  ru-594  Graves
  ru-595  DuGarm
  ru-600  Graves
  ru-602  Nansen
  ru-603  Nansen
  ru-625  Mandel
  ru-629  Gregory
  ru-646  Dewey
  ru-651  Knight
  ru-667  Berggolts
  ru-696  Yevtushenko
  ru-941  Denner
  ru-949  Denner
  ru-910  Glinski
  ru-927  Mirsky
  ru-984  Izenberg
## us — 103 card(s)
  us-002  Anzick
  us-006  Anzick
  us-013  Kidder
  us-096  Meriam
  us-111  Francis
  us-118  Jeune
  us-123  Donck
  us-126  White
  us-127  White
  us-153  Underhill
  us-168  Burke
  us-170  America
  us-171  Malthus
  us-172  Blackstone, Cooper
  us-193  Brattle
  us-194  Brattle
  us-195  Boylston
  us-196  Canada
  us-202  Miquelon
  us-205  Blackstone
  us-212  Dulany
  us-213  Whately, Dulany, Otis
  us-251  Burgoyne
  us-298  Montpelier
  us-340  Clark
  us-345  Montpelier
  us-366  Latrobe
  us-389  Purvis
  us-454  Ball
  us-455  Northup
  us-457  Helper
  us-472  Northup, Kemble
  us-473  Northup
  us-474  Kemble
  us-475  Jacobs
  us-476  Kemble
  us-478  Kemble
  us-479  Jacobs
  us-480  Northup, Kemble
  us-462  Northup
  us-466  Northup
  us-483  Jacobs
  us-486  Higginson
  us-487  Higginson
  us-431  Grimké
  us-432  Grimké
  us-440  Melville
  us-427  Dickens
  us-413  Vallejo
  us-414  Gregg
  us-419  Pike
  us-491  Olmsted, Grandy
  us-492  Grandy, Olmsted
  us-493  Olmsted, Grandy
  us-499  Dew
  us-532  Webster
  us-535  Seward
  us-536  Webster
  us-505  Chandler
  us-553  Stephens
  us-554  Stephens
  us-513  Heyrick
  us-517  Gilbert
  us-589  Davis
  us-651  Turner
  us-681  Twain, Warner
  us-685  Tarbell
  us-687  Brandeis
  us-665  Turner
  us-670  Wilber, Powell
  us-618  Bellows
  us-677  Blount
  us-691  Cooke
  us-696  Frederick
  us-704  Altgeld
  us-770  Creel
  us-781  Palmer
  us-782  Mitchell
  us-783  McKay
  us-790  McKay
  us-799  Wright
  us-721  Steffens
  us-722  Steffens
  us-723  Burnham, Bennett
  us-728  Sullivan
  us-734  Zangwill, Kallen, Bourne
  us-735  Kellor
  us-743  Steffens, Tarbell
  us-744  Sinclair
  us-755  Dewey
  us-851  Compton, Lawrence, Bard
  us-853  Hersey
  us-858  Kennan
  us-890  Productions
  us-904  Defense, Fund
  us-908  Wright
  us-925  Wright
  us-939  Humphrey
  us-964  Carson
  us-967  Goldwater
  us-992  Count
  us-996  Institution
  us-981  Walsh
## wh — 209 card(s)
  wh-002  Thomsen
  wh-003  Thomsen, Lubbock
  wh-024  Dubois
  wh-028  Frere, Prestwich
  wh-042  Linnaeus
  wh-046  Lubbock
  wh-055  Goodwin, Lowe
  wh-067  Lartet
  wh-068  Lartet
  wh-078  Cartailhac
  wh-094  Bowler
  wh-106  Westropp
  wh-031  Wrangham
  wh-111  Lubbock
  wh-112  Childe
  wh-115  Breasted
  wh-120  Zeder
  wh-163  Wengrow, Graeber
  wh-170  Childe
  wh-259  Lazaridis
  wh-270  Petrie
  wh-281  Thomsen
  wh-290  Finkelstein
  wh-369  Gibbon
  wh-370  Gibbon
  wh-375  Gibbon
  wh-376  Davids, Raychaudhuri
  wh-377  Macdonell
  wh-387  Prinsep
  wh-391  Falk, Cribb
  wh-392  Coomaraswamy
  wh-412  Hou
  wh-422  Tallet
  wh-435  Haas, Creamer, Shady
  wh-461  Muslim
  wh-486  Hallam
  wh-497  Bryce
  wh-502  Reynolds
  wh-506  Choniates
  wh-512  XIII
  wh-532  Zhen
  wh-544  Nitobe
  wh-549  Sewell
  wh-557  Mouhot
  wh-560  Mabbett, Vickery, Coedès
  wh-561  Raffles
  wh-562  Sastri
  wh-565  Groeneveldt
  wh-566  Conrad, Fisher, Masonen
  wh-573  Barth, Haour
  wh-574  Barth, Last, Hunwick, Hallam
  wh-575  Roth
  wh-576  Pitt-Rivers
  wh-579  Bent, Randall-MacIver
  wh-580  Lopes
  wh-583  Mollien
  wh-581  Derat, Piovanelli, Muehlbauer, Gervers
  wh-582  Gervers, Phillipson
  wh-591  Thomsen
  wh-596  Pegolotti
  wh-598  Halperin
  wh-605  Sahagún
  wh-606  Sahagún
  wh-610  Lima
  wh-614  Burger, Bingham
  wh-629  Alberti
  wh-635  Schaff
  wh-638  Pollard, Helmer
  wh-643  Polanco
  wh-646  Outram, White
  wh-648  Leeson, Russ, Scot
  wh-653  Stukeley
  wh-662  Payne
  wh-666  Sahagún
  wh-667  Prescott, Kolata
  wh-671  Bakewell
  wh-673  Bourne
  wh-674  Bourne
  wh-676  Vink
  wh-679  Percy
  wh-684  Mun
  wh-687  Lybyer, Getz
  wh-688  Nicol
  wh-689  Veinstein, Gül, Ágoston
  wh-690  Emecen, Atçıl, Ágoston, Dede
  wh-699  Richards
  wh-700  Lane-Poole, Dale
  wh-702  Sarkar, Havell, Bernier
  wh-703  Bernier, Sarkar
  wh-704  Sarkar, Lane-Poole, Bernier
  wh-707  Sarkar, Sardesai, Duff
  wh-710  Horsey, Kizilov
  wh-713  Sirén
  wh-714  Morse
  wh-718  Walravens
  wh-719  Hunter, Morse
  wh-720  Staunton, Backhouse, Bland, Platt, Kitson
  wh-723  Castle
  wh-726  Clarkson, Buxton
  wh-727  Falconbridge
  wh-729  Harlow
  wh-730  Ligon, Harlow, Beckles
  wh-731  Ligon
  wh-733  Initiative
  wh-734  Dallas
  wh-739  Livingstone
  wh-740  Lyon
  wh-743  Clarkson, Buxton
  wh-744  Long
  wh-750  Cole
  wh-753  Cain
  wh-757  Versailles
  wh-759  Gouges
  wh-760  Linton, Hesse, Biard
  wh-762  Fontainebleau
  wh-763  Rey, Foord, Bourrienne
  wh-764  Delage, Lentz, Scalise, Cases
  wh-768  Beard
  wh-773  Bundestag, Maurice
  wh-774  Hobhouse
  wh-775  Mazzini
  wh-776  Toynbee, Blanqui
  wh-777  Tull
  wh-778  Slater
  wh-780  Hills, Smiles
  wh-781  Baines
  wh-782  Ure, Toynbee
  wh-783  Wrigley, Wagner, Galloway
  wh-784  Bishop, Turner, Spring
  wh-785  Circle
  wh-786  Smiles
  wh-787  Smiles
  wh-788  Chadwick
  wh-789  Hutchins, Ure
  wh-790  Hutchins, Ure
  wh-791  Sherwood
  wh-793  Engels
  wh-794  Engels
  wh-795  Itoh
  wh-796  Mokyr, Geddes, Homburg, Gordon, Wengenroth
  wh-799  Smil
  wh-801  Renan
  wh-807  Seton-Watson
  wh-808  Engelhardt
  wh-809  Wallace
  wh-810  Wallace
  wh-811  Wallace
  wh-815  Foner, Initiative
  wh-826  Hopkins, Hobson, Ferry
  wh-830  Stead
  wh-821  Lister, Koch
  wh-816  Denial
  wh-817  Nation
  wh-818  Fawcett
  wh-819  Godwin, Fawcett
  wh-820  Chadwick, Snow
  wh-839  Wedderburn, Nevinson
  wh-848  Austin, Day, Lugard
  wh-850  Patterson
  wh-831  Laband, Guy
  wh-832  Heyningen, Hobhouse
  wh-834  Bundestag
  wh-835  Götzen, Steinmeier
  wh-851  Livingstone
  wh-852  Tuck, Wakefield, Bennoune
  wh-854  Tribunal
  wh-842  Morse, Meadows
  wh-878  Matters, Perris, Kluck, Falkenhayn
  wh-879  Falkenhayn
  wh-856  Hatton, Williamson, Foerster
  wh-858  Alberdi
  wh-859  Markham
  wh-887  Kévorkian
  wh-863  Sykes, Curzon
  wh-866  Herzl
  wh-867  Keynes
  wh-868  Field
  wh-870  Williamson, Keynes
  wh-893  Keynes, Feldman
  wh-896  Reed
  wh-899  Werth
  wh-910  Orwell
  wh-954  Snow
  wh-955  Kim
  wh-942  Tribunal
  wh-946  Orwell
  wh-947  Snowden, Siegelbaum, Berghahn, Poiger
  wh-948  Siegelbaum
  wh-949  Hogan, Long, Eichengreen
  wh-921  Ramsay
  wh-934  Vashem, Tribunal
  wh-935  Vashem
  wh-936  Tse-tung
  wh-940  District
  wh-957  McNamara
  wh-960  Castro
  wh-973  Reddy
  wh-974  Attlee
  wh-986  International
  wh-987  Siegelbaum, Yekelchyk
  wh-988  Kramer, Sarotte
  wh-989  Schuman
  wh-993  Lab
  wh-979  Macmillan, Lumumba
  wh-997  Lynch
  wh-998  Weart
  wh-1000  Crutzen, Stoermer
  wh-968  Walder
  wh-981  Conference
## ww2 — 76 card(s)
  ww2-148  Daladier
  ww2-200  Bloch
  ww2-189  Attlee, Ciano
  ww2-163  Tribunal
  ww2-164  Tribunal
  ww2-241  Wavell
  ww2-244  Wavell
  ww2-245  Wavell
  ww2-246  Wavell
  ww2-247  Cunningham
  ww2-248  Cunningham
  ww2-292  Reichenau
  ww2-294  Reichenau
  ww2-295  Bundestag
  ww2-299  Blau
  ww2-281  Mikoyan
  ww2-284  Mikoyan
  ww2-378  Wittmer
  ww2-365  Schlabrendorff
  ww2-366  Plötzensee
  ww2-319  Harriman
  ww2-392  Tribunal
  ww2-382  Berlin
  ww2-386  Berlin
  ww2-464  Nagumo
  ww2-466  Nagumo
  ww2-408  Carlson
  ww2-409  Muscolino
  ww2-442  Headquarters
  ww2-447  Headquarters
  ww2-449  Percival
  ww2-450  Percival
  ww2-424  Chennault
  ww2-428  White, Jacoby
  ww2-454  Canada
  ww2-473  Area
  ww2-582  Attlee
  ww2-584  Anderson
  ww2-585  Staff
  ww2-560  Tovey
  ww2-512  Wavell
  ww2-518  Giffard
  ww2-519  Wavell, Leese
  ww2-520  Leese
  ww2-572  Wavell
  ww2-573  Auchinleck
  ww2-576  Auchinleck
  ww2-612  Nikolai
  ww2-614  Arnsberg
  ww2-674  House
  ww2-675  Tribunal
  ww2-719  Stroop
  ww2-731  Tribunal
  ww2-752  Treblinka
  ww2-753  Treblinka
  ww2-761  Dossin
  ww2-773  Shoah
  ww2-776  CDEC
  ww2-791  Tribunal
  ww2-813  Fund
  ww2-819  Tribunal
  ww2-849  White
  ww2-851  Canada
  ww2-895  Morse
  ww2-837  Radcliffe
  ww2-838  Price
  ww2-972  Tribunal
  ww2-973  Tribunal
  ww2-981  Weizsäcker, Steinmeier
  ww2-982  Kōno
  ww2-985  Kennan
  ww2-991  Beveridge
  ww2-996  Arnold-Forster
  ww2-998  Habermas
  ww2-999  Holocaust
  ww2-936  Compton, Lawrence, Bard
1039 card(s) name a modern scholar in the background (history and geography collections).
```
