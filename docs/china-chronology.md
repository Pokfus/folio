# China — the chronology the collection commits to

The dates, conventions and name spellings the China collection (`china`, `cnh-001`–`cnh-1000`) uses, in ONE
place, so that no two cards disagree about when something happened or how a name is spelled. Written in Nov
2026 as Batch 0 of the refinement audit (`docs/china-refinement-audit.md`), on the model of
`docs/rome-chronology.md` and `docs/greece-chronology.md`.

**Every date line and every date in a background must agree with this file.** Where a card needs a date
this file does not carry, add the row here in the same commit as the card, with the source it came from.
Where a card's own research shows a row here is wrong, correct the row and grep the collection for the old
figure on the day — a correction does not travel on its own. A row is only ever added from a source a batch
actually read; nothing here is carried over from the bulk-written cards unchecked.

`node .claude/cnh-audit.js` reads the `chronology-pins` block at the foot of this file and reports any pinned
card whose date line does not carry its pinned figures. `node .claude/check-cnh-spellings.js` reads the
Spellings table and reports any variant a card's own voice uses.

**Personal edits are open to correction.** Apply the current audit rules to every card. Older snapshots
below describe previous batches. Update the chronology, pins, timelines, glossary and affected cards in
every collection together when the evidence supports a change.

## Conventions

| case | write | not | why |
|---|---|---|---|
| a year under 1000 | `1046 BCE`, `841 BCE`, `219 CE` | `841`, `219 AD` | `cardYears` reads a bare first-millennium number only through the era; the numeral leads |
| a year from 1000 on | `1899`, `1928` | `1899 CE` | no era needed; the house form |
| the era | `BCE` and `CE` | `BC`, `AD` | site-wide (`check-style.js` refuses "AD"); a quotation or a title keeps its own form |
| an approximate range | `c. 1250 – 1046 BCE` | `c. 1250 – c. 1046 BCE` | a `c.` inside a range breaks the era's leftward carry |
| a century | `c. 300 – 200 BCE` | `3rd century BCE` on the line | a century alone yields no sort year; in prose "the 3rd century BCE" is fine. No decade either, on the line or as a value |
| a dynasty's dates | the conventional dates, e.g. Shang `c. 1600 – 1046 BCE`, with whose convention it is in prose | a dynasty's dates as if recorded | dynastic dates are conventions; the Xia's are inferred, the Shang's earlier reigns are not fixed (`docs/china-card-plan.md`, "Names, dates and romanisation") |
| a legendary date | `Traditional` as the label, e.g. `Traditional` `2357 BCE`; the prose names whose reckoning it is | `Reigned 2357 BCE` as if recorded, `after 2070 BCE` | the sage kings' and the Xia's years are later reckonings (the received chronologies, the *Bamboo Annals*, Liu Xin's), not records |
| the Xia–Shang–Zhou Chronology Project's dates | `c. 2070 – 1600 BCE` with the prose saying it is the Project's (2000) figure, and contested | the Project's years as fact | the Project is itself a subject of the collection (`cnh-065`) and its dates are argued |
| the first securely dated year | `841 BCE`, the Gonghe regency, said so where it matters | an earlier year given the same weight | the transmitted record's continuous year count begins there (Sima Qian's chronological tables); every earlier year is a reconstruction |
| the Shang kings before Wu Ding | no reign years; a reign is placed in order, not dated | a converted regnal year | only from Wu Ding on do the oracle bones give a dated anchor, and even his years are a reconstruction |
| the lunar year | the Western year a source gives; where a Chinese year straddles two Western ones and it matters, the prose says so | a silent choice | the calendar year began between late January and February |
| a regnal year | the Western year a source prints | a conversion of your own ("the 4th year of Wu Ding = …") | a conversion is a figure no source gives |
| a disputed date | two rows (`Dated` / `Also dated`), or in prose "X puts it…; Y puts it…" (X and Y an ancient writer, a museum, a method — never a modern scholar) | one figure chosen silently; `Or` as a label | the Greece rule |
| a myth, a motif, a text or a concept | the date of the text that attests it (`Attested`, `Written`, `Compiled`) | another man's act ("Sima Qian writes") as its date | a myth has no date of its own; the earliest text that tells it does |
| an excavation | a `Found` / `Excavated` row only on a site or find card, after the dates of the thing itself | a discovery year as the card's only date | a discovery year sorts the card into the modern period |
| a radiocarbon range | the range for the site the source dates, and whose | one site's range for a whole culture | the "date belonging to another site" fault |
| no date a source gives | omit it | an estimate | never estimated |

Questions carry **no dates at all** — no year, century, millennium or decade. Period names (the Neolithic,
the Shang, the Warring States) are fine.

A date line's label is ≤ 16 characters and names **no place and no man**: `Attested`,
not `In the Huainanzi`; `Traditional`, not `Sima Qian's date`. Use the four key facts in `docs/date-lines.md`, including non-numeric facts.

## Spellings

Decided in Batch 0 (Nov 2026) from the plan's rule (`docs/china-card-plan.md`, "Names, dates and
romanisation"): **pinyin throughout, keeping a non-pinyin form only where it IS the English name** (Confucius,
Mencius, the Yangtze, the *I Ching*). In English prose pinyin is written **without tone marks** — tone marks
belong only in the card's `pinyin` field — but **ü is kept** (Nüwa, Lüshi Chunqiu, Zhinü), and the apostrophe
before a syllable opening on a, o or e (Chang'e). A name is written joined or split as the house form says,
once for the collection; the variants become glossary aliases, never glossary slugs to rename.

**How it is checked.** `node .claude/check-cnh-spellings.js [--range=cnh-001:cnh-100]` reads the table below
and reports a **reported variant** wherever it stands in a card's question, background, Think it through or
date line, or in the source list OUTSIDE a quoted or italic title (a 19th-century translation is cited as
printed — Legge's *Shû King* stays *Shû King* in its citation), and in the description of every glossary entry
tagged `china`. Variants in the "aliases only" column are legitimate in some sentences (Yin for the late Shang;
Huangdi as the Yellow Emperor's own name) and are not reported.

**Where a glossary slug already exists, its form is the house form** (a slug is never renamed, and the glossary's
title is what a reader sees on every card that links it). Where the plan line and the live answer differ, the **live answer wins** when it is also the glossary slug and
the form English-language scholarship and the reference works use; the decision is recorded in the note.

| house form | reported variants | aliases only (not reported) | note |
|---|---|---|---|
| Nüwa | Nuwa, Nü Wa, Nu Wa, Nügua, Nugua, Nü-kua, Nu Kua | | always with ü in prose |
| Fuxi | Fu Xi, Fu Hsi, Fu-hsi, Fu-Hsi | Paoxi, Taihao | joined, as the slug |
| Pangu | Pan Gu, P'an-ku, P'an Ku | | |
| Shennong | Shen Nong, Shen-nung, Shen Nung | Yandi | Yandi is a figure of his own whom some texts identify with Shennong; never a spelling of him |
| Yellow Emperor | Huang Di, Huang-ti, Hwang-ti, Huang Ti | Huangdi | English name first; *Huangdi* may follow as his Chinese name |
| Chiyou | Chi You, Ch'ih-yu, Ch'ih Yu | | |
| Zhuolu | Zhuo Lu, Cho-lu, Cholu | | |
| Yu the Great | Yü the Great, Ta Yü | Da Yu, Yu | |
| Gun | | Kun, Kuen | Yu's father; "Kun" collides with other words, so nothing is reported |
| Gonggong | Gong Gong, Kung-kung, Kung Kung | | |
| Zhuanxu | Zhuan Xu, Chuan-hsü, Chuan Hsü | | |
| Houyi | Hou Yi, Hou I, Hou-i | Yi, Yi the Archer | joined: the live answer, the slug and Wikipedia's title; the `pinyin` field reads Hòuyì |
| Chang'e | Chang E, Chang-e, Ch'ang-o, Chang'o | Heng'e | Heng'e is the older name the *Huainanzi* uses; a card quoting that text may name it |
| Kuafu | Kua Fu, K'ua-fu, K'ua Fu | | joined: the live answer and slug win over the plan line's "Kua Fu" |
| Jingwei | Jing Wei, Ching-wei, Ching Wei | | |
| Queen Mother of the West | Xi Wangmu, Xi Wang Mu, Hsi Wang Mu, Hsi-wang-mu | Xiwangmu | English name first; *Xiwangmu* (joined) may follow |
| Kunlun | Kun Lun, K'un-lun, Kuenlun, Kuen-lun, Kuen Lun | | |
| Penglai | Peng Lai, P'eng-lai | | |
| Fenghuang | Feng Huang, Feng-huang | | |
| Qilin | Qi Lin, Ch'i-lin, Kylin | | |
| Taotie | Tao Tie, T'ao-t'ieh, Taotieh | | lower case in prose as a noun ("the taotie"), capitalised as a card's answer |
| Shanhaijing | Shan Hai Jing, Shanhai jing, Shanhai Jing, Shan-hai ching, Shan Hai Ching | Classic of Mountains and Seas | English title first; the Chinese title is joined (one word in the official pinyin orthography), and its `pinyin` field reads Shānhǎijīng |
| Chuci | Chu Ci, Chu ci, Ch'u Tz'u, Ch'u-tz'u | Songs of the South, Songs of Chu | joined, as the slug |
| Qu Yuan | Ch'ü Yüan, Qu-yuan, Quyuan | | |
| Jade Emperor | | Yuhuang Dadi, Yudi | |
| Diyu | Di Yu, Ti-yü | | |
| Yanluo | Yan Luo, Yen-lo, Yen Lo | Yama, Yanluowang | Yama where the Indian god is meant |
| Zao Jun | Zaojun, Tsao Chün, Tsao Chun | Zao Shen, Kitchen God | split: the live answer and plan line; the `pinyin` field reads Zàojūn |
| Menshen | Men Shen | door gods | |
| Mazu | Ma Zu, Ma-tsu, Matsu | Tianhou, Lin Moniang | |
| Guandi | Guan Di, Kuan-ti, Kuan Ti | Guan Gong | the god; Guan Yu the man |
| Guan Yu | Kuan Yu, Kuan Yü | | |
| Niulang, Zhinü | Zhinu, Chih-nü, Niu Lang | Cowherd, Weaver Girl | |
| Qixi | Qi Xi, Ch'i-hsi | | |
| Bai Suzhen, Xu Xian | Pai Su-chen, Hsü Hsien | | |
| Lü Dongbin, He Xiangu, Zhongli Quan, Zhang Guolao, Han Xiangzi, Cao Guojiu, Li Tieguai, Lan Caihe | Lu Dongbin, Lü Tung-pin, Ho Hsien-ku | | the Eight Immortals |
| Xia | Hsia | | |
| Shang | | Yin | Yin is the late Shang capital's name and the Zhou name for the dynasty; legitimate in those senses |
| Yinxu | Yin Xu, Yin-hsü, Yin-hsu | | |
| Anyang | An-yang | | |
| Shaokang | Shao Kang, Shao K'ang | | joined, as the answer |
| Taikang | Tai Kang, T'ai K'ang | | joined, for parity with Shaokang (and the more common form in the hundred) |
| Qi of Xia | Ch'i of Hsia | Qi | "Qi" alone collides with the state of Qi and the concept; never reported |
| Jie of Xia | Chieh | Jie | |
| Tang of Shang | Ch'eng T'ang | Cheng Tang, Tang, Da Yi | |
| Pan Geng | Pangeng, P'an Keng | | |
| Wu Ding | Wuding, Wu Ting | | |
| Fu Hao | Fuhao | Fu Zi | |
| Di Xin | Dixin, Ti Hsin | Zhou Xin, King Zhou of Shang | |
| Shangdi | Shang Di, Shang-ti, Shang Ti | Di | Di alone is the oracle bones' own word and is legitimate |
| Erlitou | Erh-li-t'ou, Er Li Tou, Erh-li-tou | | |
| Peiligang, Jiahu, Yangshao, Banpo, Hongshan, Liangzhu, Longshan, Taosi, Shimao | Yang-shao, Pan-p'o, Hung-shan, Liang-chu, Lung-shan, Lungshan | | the type-site names are modern labels; see `docs/china-refinement-audit.md`, "What China adds" 4 |
| Sanxingdui, Panlongcheng, Xibeigang, Zhengzhou | San Xing Dui, Pan Long Cheng, Hsi-pei-kang, Chengchow, Cheng-chou | | |
| Sima Qian | Ssu-ma Ch'ien, Ssu-ma Chien, Si-ma Qian | | |
| Shiji | Shi ji, Shih chi, Shih-chi, Shih Chi | Records of the Grand Historian | English title first |
| Shangshu | Shujing, Shu jing, Shu Ching, Shu ching, Shû King | Book of Documents, Book of History | English title first; Shangshu (the more used of the two Chinese titles) after it; Legge's *Shû King* only in its citation |
| Bamboo Annals | Chu-shu chi-nien | Zhushu jinian | English title first |
| Huainanzi | Huainan zi, Huai-nan-tzu, Huainan Tzu, Huai Nan Tzu | | |
| Zuo Zhuan | Zuozhuan, Zuo zhuan, Tso chuan, Tso Chuan | Zuo Tradition, Zuo Commentary | the glossary slug's form (`Zuo_Zhuan`, used site-wide), though the hundred wrote Zuozhuan 9 times to 3 at Batch 0 |
| Lüshi Chunqiu | Lushi chunqiu, Lushi Chunqiu, Lü-shih ch'un-ch'iu, Lüshi chunqiu | Annals of Lü Buwei | the glossary slug's form (`Lüshi_Chunqiu`) |
| Liezi | Lie zi, Lieh-tzu, Lieh Tzu | | |
| Shijing | Shi jing, Shih ching, Shih Ching | Classic of Poetry, Book of Songs | English title first |
| Yu gong | Yugong, Yü Kung | Tribute of Yu | English title first |
| Gu Jiegang | Ku Chieh-kang | | |
| Zhou | Chou | | the dynasty; Wade–Giles *Chou* only in a cited title (added for the second hundred, Nov 2026) |
| King Wen, King Wu, King Cheng, King Kang, King Zhao, King Mu, King Li, King Xuan, King You, King Ping | Wen Wang, Wu Wang, King Ch'eng, King Chao, King Hsüan, King Yu of Zhou | Ji Chang, Ji Fa | the Zhou kings: "King" and the posthumous name, English order; Ji Chang and Ji Fa as their own names may follow |
| Duke of Zhou | Duke of Chou, Chou Kung | Zhou Gong, Ji Dan | English title first |
| Houji | Hou Ji, Hou Chi, Hou-chi | Lord Millet | joined |
| Mandate of Heaven | T'ien-ming | Tianming | English name first |
| Tian | | T'ien | the god or heaven; lower case "heaven" in ordinary prose; T'ien unreported, a common Wade–Giles surname (田) in cited authors |
| fengjian | feng-chien, Feng-chien | | lower case in prose as a noun, capitalised as a card's answer |
| zongfa | tsung-fa, Tsung-fa | | lower case in prose |
| Haojing | Hao Jing, Hao-ching | Zongzhou, Hao | joined |
| Chengzhou | Cheng Zhou, Ch'eng-chou | Luoyi, Wangcheng | joined |
| Muye | Mu Ye, Mu-yeh | | |
| Gonghe | Gong He, Kung-ho | | the regency; He, the Earl of Gong, the man |
| Xianyun | Xian Yun, Hsien-yün | | |
| Baosi | Bao Si, Pao Ssu, Pao-ssu | | joined: the live answer and the slug; the `pinyin` field reads Bāosì, as Hòuyì |
| Quanrong | Quan Rong, Ch'üan Jung | Dog Rong | joined |
| Spring and Autumn Annals | Ch'un-ch'iu, Chun Qiu | Chunqiu | English title first; Spring and Autumn period for the age |
| Qi, Jin, Chu, Qin, Lu, Song, Wu, Yue, Wei, Han, Zhao, Yan, Zheng | Ch'i, Ch'in, Ch'u, Chin state, Chao state, Cheng state | | the states: name alone in prose ("the state of Qi" where it could be misread); *Jin* is disambiguated from the later dynasties in the card's own words (`docs/china-card-plan.md`) |
| Wey | | | the small state 衛, written Wey to keep it apart from Wei 魏, as the collection's sources do; say so the first time |
| Guan Zhong | Kuan Chung | Guanzi | never "Guanzhong" (the Wei valley region) |
| Chengpu, Kuiqiu, Maling, Changping | Ch'eng-p'u, Cheng Pu, K'uei-ch'iu, Ma Ling, Chang Ping, Ch'ang-p'ing | | the battles and the covenant |
| Goujian | Gou Jian, Kou-chien | | joined: the live answer and the slug; the `pinyin` field reads Gōujiàn |
| Shang Yang | Shang-yang | Wei Yang, Gongsun Yang, Lord Shang | |
| Li Kui, Wu Qi, Sun Bin, Pang Juan, Bai Qi, Su Qin, Zhang Yi, Li Si, Jing Ke, Han Fei | Li K'uei, Wu Ch'i, Sun Pin, P'ang Chüan, Pai Ch'i, Su Ch'in, Chang I, Li Ssu, Ching K'o, Han Fei-tzu | | the Warring States men, surname and name split |
| King Wuling of Zhao | Wu Ling, Wu-ling | | |
| Fan Ju | Fan Chü | Fan Sui | the Qin minister of "befriend the distant, attack the near"; the *Shiji* writes 範睢, read Fan Sui by some (added B17) |
| Jixia Academy | Chi-hsia, Ji Xia | Jixia | |
| Zhanguo Ce | Zhanguoce, Zhan Guo Ce, Zhanguo ce, Chan-kuo ts'e, Chan-kuo Ts'e | Strategies of the Warring States | the glossary slug's form |
| Li Sao | Lisao, Li-sao, Li sao | Encountering Sorrow | |
| Qin Shi Huang | Qin Shihuang, Ch'in Shih-huang, Shih Huang-ti | First Emperor, Shi Huangdi, Ying Zheng | the slug's form; "the First Emperor" in prose is fine |
| Laozi, Zhuangzi, Mozi, Xunzi, Han Feizi, Sunzi | Lao Tzu, Lao-tzu, Lao Zi, Chuang Tzu, Chuang-tzu, Mo Tzu, Mo-tzu, Mo Zi, Hsün Tzu, Hsün-tzu, Xun Zi, Han Fei Zi, Sun Zi | Sun Tzu | the thinkers and their books joined; Confucius and Mencius keep their English names (Kongzi, Mengzi as aliases); *Sun Tzu* is left unreported, the English name of the book's title in many editions |
| Shuihudi, Liye, Zhangjiashan, Juyan, Mawangdui | Shui-hu-ti, Shuihu Di, Li Ye, Chang-chia-shan, Chü-yen, Ma Wang Dui, Ma-wang-tui | | the excavated archives and tombs, joined (added for the third hundred, Nov 2026) |
| Meng Tian, Xu Fu, Zhao Gao, Huhai, Fusu, Chen Sheng, Wu Guang, Ziying | Meng T'ien, Hsü Fu, Chao Kao, Hu Hai, Fu Su, Ch'en Sheng, Tzu-ying, Zi Ying | Xu Shi, Qin Er Shi, the Second Emperor | the Qin's end; *Xu Shi* is the *Shiji*'s own other writing of Xu Fu, legitimate in a quotation |
| Lingqu | Ling Qu, Ling-ch'ü | Xing'an Canal | joined, as the slug |
| Xiang Yu, Liu Bang, Fan Zeng, Zhang Liang, Han Xin, Xiao He, Xiang Zhuang | Hsiang Yü, Liu Pang, Fan Tseng, Chang Liang, Han Hsin, Hsiao Ho | | the Chu–Han contention |
| Hong Gate, Gaixia | Hongmen (as a name in English prose), Hung-men, Kai-hsia, Gai Xia | Hongmen | English name first for the feast (the slug `Feast_at_Hong_Gate`); *Hongmen* may follow as its Chinese name |
| Emperor Gaozu, Emperor Hui, Emperor Wen, Emperor Jing, Emperor Wu, Emperor Zhao, Emperor Xuan, Emperor Yuan, Emperor Cheng, Emperor Ai, Emperor Ping, Emperor Guangwu, Emperor Ming, Emperor Zhang, Emperor He, Emperor Ling, Emperor Xian | Kao-tsu, Kao-ti, Wu-ti, Wen-ti, Ching-ti, Kuang-wu, Hsien-ti, Ling-ti | Han Gaozu, Gaodi, Han Wudi, Wudi, Liu Bang, Liu Che, Liu Xiu, Liu Xie | the Han emperors: "Emperor" and the posthumous name, English order; the joined Chinese forms (Han Wudi) are legitimate where a cited title or the `pinyin` field uses them |
| Empress Lü | Empress Lu, Lü Hou, Lu Hou | Lü Zhi, Empress Dowager Lü | with ü in prose |
| Xiongnu | Hsiung-nu, Hiung-nu, Xiong Nu, Xiong-nu | Huns (only where a source makes the comparison) | joined, as the slug |
| chanyu | Ch'an-yü, Shan-yü, Shan-yu | shanyu | the Xiongnu ruler's title, lower case in prose; *shanyu* is a common reading of 單于 in English scholarship and is not reported |
| Modu | Mao-tun, Mo-tun | Maodun, Modun | the slug's form (`Modu_Chanyu`) |
| heqin | ho-ch'in, He Qin, Heqin (mid-sentence) | | lower case in prose |
| Huo Qubing, Wei Qing, Zhang Qian, Li Guangli, Ban Chao, Ban Gu, Ban Zhao, Ban Biao, Dong Zhongshu, Sang Hongyang, Cai Lun, Zhang Heng, Liang Ji | Huo Ch'ü-ping, Wei Ch'ing, Chang Ch'ien, Li Kuang-li, Pan Ch'ao, Pan Ku, Pan Chao, Tung Chung-shu, Sang Hung-yang, Ts'ai Lun, Chang Heng, Liang Chi | | the Han men and women, surname and name split |
| Chang'an, Luoyang | Changan, Ch'ang-an, Chang-an, Lo-yang, Loyang, Luo Yang | | the two capitals; the apostrophe in Chang'an |
| Western Regions | Hsi-yü | Xiyu | English name first |
| Silk Road | | Silk Roads, Seidenstrasse | the modern label (Richthofen, 1877) said so where it matters |
| Hexi Corridor, Nanyue, Dunhuang, Jiuquan, Zhangye, Wuwei | Ho-hsi, Nan-yüeh, Nam Viet, Tun-huang, Chiu-ch'üan | Nam Việt | |
| Shiji, Hanshu, Hou Hanshu, Sanguozhi | Han-shu, Hou Han Shu, Hou-Han-shu, San guo zhi, Sanguo zhi, Sanguo Zhi, San-kuo chih | Hou Han shu | English title first (Book of Han, Book of the Later Han, Records of the Three Kingdoms); the Chinese title joined; *Hou Han shu* is the slug's title and not reported |
| Pei Songzhi | P'ei Sung-chih, Pei Song Zhi | | his notes to the *Sanguozhi* (429 CE) |
| Wang Mang, Liu Xiu, Liu Xin | Liu Hsiu, Liu Hsin | | |
| Red Eyebrows, Lülin, Kunyang | Ch'ih-mei, Chimei, Lu Lin, Lulin, K'un-yang | | English name first for the Red Eyebrows |
| Taixue | T'ai-hsüeh, Tai Xue | Imperial University | English name first where the card says so |
| Yellow Turbans, Zhang Jue, Dong Zhuo, Yuan Shao, Lü Bu | Huang-chin, Chang Chüeh, Zhang Jiao, Tung Cho, Yüan Shao, Lu Bu | Zhang Jiao | *Zhang Jiao* is a common reading of 張角 and is an alias, not reported |
| Cao Cao, Cao Pi, Liu Bei, Zhuge Liang, Sun Quan, Sun Jian, Sun Ce, Sun Hao, Sima Yi, Sima Yan, Guan Yu, Zhang Fei, Zhou Yu, Lu Su, Lu Xun (Wu general) | Ts'ao Ts'ao, Tsao Tsao, Caocao, Ts'ao P'i, Liu Pei, Chu-ko Liang, Zhuge-Liang, Sun Ch'üan, Ssu-ma I, Ssu-ma Yen, Chang Fei, Chou Yü, Lu Hsün | Kongming, Mengde, Yunchang, Xuande | the Three Kingdoms men, surname and name split; Zhuge is one surname |
| Cao Wei, Shu Han, Eastern Wu | Ts'ao Wei, Shu-Han, Shuhan, Dong Wu | Wei, Shu, Wu | the slugs' forms; Wei, Shu and Wu alone where the sentence is plainly about the three states |
| Guandu, Red Cliffs, Wuzhang Plains, Yiling | Kuan-tu, Chibi (in English prose), Ch'ih-pi, Wu-chang | Chibi | English name first for Red Cliffs; *Chibi* may follow |
| tuntian, zhantian | t'un-t'ien, Tun Tian, chan-t'ien | | lower case in prose |
| nine-rank system | Jiupin Zhongzheng (in English prose) | jiupin zhongzheng | English name first |
| Romance of the Three Kingdoms | San-kuo yen-i, Sanguo yanyi (in English prose) | Sanguo yanyi | English title first; *Sanguo yanyi* may follow |
| Jin (the dynasty of 266 – 420) | Chin dynasty | Western Jin, Eastern Jin | disambiguated from the state of Jin and the Jurchen Jin in the card's own words (`docs/china-card-plan.md`) |
| qingtan, menfa | ch'ing-t'an, men-fa | | lower case in prose |
| Seven Sages of the Bamboo Grove, Ji Kang, Ruan Ji, Shan Tao, Xiang Xiu, Liu Ling, Ruan Xian, Wang Rong | Chi K'ang, Juan Chi, Xi Kang | Xi Kang | *Xi Kang* is a common reading of 嵇康 and is an alias |
| Disaster of Yongjia, Emperor Huai, Emperor Min | Yung-chia, Huai-ti, Min-ti | Yongjia disaster, Jin Huaidi, Jin Mindi | the fall of the Western Jin (added for the fourth hundred, Nov 2026) |
| Sixteen Kingdoms, Five Barbarians | Shih-liu kuo, Wu Hu (in English prose) | Shiliu guo, Wu Hu, Five Hu | English names first; both are later labels, said so where it matters |
| Jie, Xianbei, Di, Qiang | Chieh, Hsien-pei, Xian-bei, Xian Bei, Ch'iang | | the peoples of the Five Barbarians with the Xiongnu (row above); never "Ti" for the Di |
| Han-Zhao, Later Zhao, Former Yan, Later Yan, Former Qin, Later Qin, Former Liang, Cheng-Han | Hou Zhao, Hou Chao, Ch'ien Yen, Ch'ien Ch'in, Former Ch'in, Later Ch'in, Ch'eng-Han | Northern Han, Han Zhao, Hanzhao | the Sixteen Kingdoms states, English order (Later, Former) |
| Liu Yuan, Liu Cong, Liu Yao, Shi Le, Shi Hu, Fu Jian, Fu Hong, Wang Meng, Murong Huang, Murong Jun, Murong Ke, Murong Chui, Yao Chang | Liu Ts'ung, Shih Le, Shih Hu, Fu Chien, Mu-jung, Mu Rong | Shi Jilong | the Sixteen Kingdoms rulers and ministers, surname and name split; Murong is one surname |
| Fei River, Fotudeng, Kumarajiva | Fei Shui, Fei-shui, Fo-t'u-teng, Fo Tu Deng, Fotu Deng | Feishui, Fotucheng | |
| Jiankang | Chien-k'ang, Jian Kang | Jianye, Nanjing | the southern capital (Jianye under Wu) |
| lodged commanderies | ch'iao-chün | qiaojun | English name first |
| Eastern Jin, Wang Dao, Zu Ti, Huan Wen, Xie An, Xie Xuan, Wang Xizhi, Tao Yuanming, Gu Kaizhi, Liu Yu | Tung Chin, Tsu T'i, Hsieh An, Hsieh Hsüan, Wang Hsi-chih, T'ao Yüan-ming, Ku K'ai-chih, Liu Yü | Tao Qian, Emperor Wu of Song | the Eastern Jin men, surname and name split; *Tao Qian* is the poet's other name, an alias |
| Liu Song, Southern Qi, Liang, Chen, Hou Jing, Emperor Wu of Liang | Liu Sung, Southern Ch'i, Nan Qi, Hou Ching, Liang Wu-ti | Xiao Yan, Liang Wudi | the Southern dynasties; Liu Song and Southern Qi as named to keep them from the later Song and the state of Qi |
| Northern Wei, Tuoba, Pingcheng, Emperor Xiaowen, Eastern Wei, Western Wei, Northern Qi, Northern Zhou, Yuwen Tai, Gao Huan | Bei Wei, T'o-pa, Toba, P'ing-ch'eng, Hsiao-wen, Northern Ch'i, Northern Chou, Yü-wen T'ai, Kao Huan | Tabgach, Yuan Wei, Xiaowendi | the Northern dynasties |
| Six Garrisons, equal-field system, fubing | Liu Chen, chün-t'ien, fu-ping, Fu Bing, fu bing | juntian, juntianzhi | lower case in prose for the institutions |
| Yungang Grottoes, Longmen Grottoes | Yun-kang, Yun Gang, Lung-men, Long Men | | |
| Shen Yue, Wen Xuan, Xiao Tong | Shen Yüeh, Wen hsüan, Hsiao T'ung | Wenxuan, Selections of Refined Literature | *Wen Xuan* split, as the live answer |
| Sui, Tang | T'ang | | the dynasties; in the `pinyin` field split from cháo, lower case: Suí cháo, Táng cháo |
| Emperor Wen of Sui, Emperor Yang of Sui, Emperor Gaozu of Tang, Emperor Taizong, Emperor Gaozong, Emperor Xuanzong | Yang-ti, T'ai-tsung, Kao-tsung, Hsüan-tsung | Sui Wendi, Sui Yangdi, Tang Gaozu, Tang Taizong, Yang Jian, Yang Guang, Li Yuan, Li Shimin, Li Longji | the Sui and Tang emperors: "Emperor" and the posthumous or temple name, English order; the joined Chinese forms (Tang Taizong) where the `pinyin` field or a cited title uses them |
| Wu Zetian, Wu Zhou | Wu Tse-t'ien, Wu Chao | Wu Zhao, Empress Wu | *Wu Zhao* is her own name, an alias |
| Kaihuang Code, Tang Code, Zhenguan, Kaiyuan | K'ai-huang, Chen-kuan, K'ai-yüan | | the reign periods named as eras |
| jinshi, mingjing, jiedushi, fanzhen, sabao, koufentian, zuyongdiao, Zhengshitang | chin-shih, ming-ching, chieh-tu-shih, Jie Du Shi, fan-chen, sa-pao, k'ou-fen-t'ien, zu yong diao, zu-yong-diao, tsu-yung-tiao, Cheng-shih-t'ang | | lower case in prose for the degrees, offices and taxes, joined |
| Grand Canal, Goguryeo, Wagang, Li Mi, Yuwen Huaji, Dou Jiande, Wang Shichong | Koguryo, Koguryŏ, Kao-kou-li, Wa-kang, Yü-wen Hua-chi, Tou Chien-te | Gaogouli | *Goguryeo* the Korean collection's form |
| Xuanwu Gate, Anxi Protectorate, West Market | Hsüan-wu, Xuanwumen (in English prose), An-hsi | Xuanwumen, Xishi, Protectorate General to Pacify the West | English names first |
| Yang Guifei, Yang Guozhong, Li Linfu, Gao Xianzhi, An Lushan, Shi Siming | Yang Kuei-fei, Li Lin-fu, Kao Hsien-chih, An Lu-shan, An Lu Shan, Shih Ssu-ming | Yang Yuhuan | |
| Jieli (Illig Qaghan) | Hsieh-li, Chieh-li | Xieli, Illig Qaghan | the Eastern Turkic khagan captured in 630; *Xieli* is the dictionary reading of 頡利 and an alias (added B36) |
| Talas, Tibetan Empire, Uyghur Khaganate, Nanzhao | Uighur, Uigur, Nan-chao, Nan Zhao | Tubo, Tufan, Huihe, Huihu | *Uyghur* the house form, *Tubo* the Chinese name an alias |
| Famen Temple, Xuanzang, Huichang | Fa-men, Hsüan-tsang, Hsuan-tsang, Hiuen Tsiang, Xuan Zang, Hui-ch'ang | Famensi, Tripitaka, Tang Sanzang | the *Journey to the West*'s Tang Sanzang said to be the novel's |
| regulated verse, Li Bai, Du Fu, Bai Juyi, Han Yu, Wang Wei, Yuan Zhen | lü-shih, Li Pai, Tu Fu, Po Chü-i, Bo Juyi, Han Yü, Yüan Chen | lüshi, Li Taibai, Li Po | the Tang poets, surname and name split; *Li Po*, the older English name, is an alias legitimate in an "also known as" sentence |
| Huang Chao, Zhu Wen, Li Keyong, Five Dynasties and Ten Kingdoms, Later Liang, Later Tang, Sixteen Prefectures | Huang Ch'ao, Chu Wen, Li K'o-yung, Hou Liang, Hou T'ang | Zhu Quanzhong, Sixteen Prefectures of Yan and Yun | |
| Later Zhou, Later Jin, Later Han (of the Five Dynasties), Former Shu, Later Shu, Wuyue, Southern Tang, Northern Han, Guo Wei, Chai Rong, Shi Jingtang, Li Yu (of the Southern Tang), Feng Dao, Qian Liu, Wang Jian | Hou Chou, Hou Chin, Ch'ien Shu, Hou Shu, Wu-yüeh, Wu-yue, Nan T'ang, Pei Han, Kuo Wei, Ch'ai Jung, Shih Ching-t'ang, Li Yü, Feng Tao, Ch'ien Liu | Hou Zhou, Hou Jin, Nan Tang, Bei Han, Wu Yue, Shizong of Later Zhou, Li Houzhu, Last Ruler of Southern Tang | the Five Dynasties and Ten Kingdoms states and men (added for the fifth hundred, Nov 2026), English order; *Wuyue* joined as the slug; the Ten Kingdoms a later label, said so where it matters |
| Khitan, Liao, Abaoji, Yelü, Shangjing, Nanjing (the Liao southern capital), Yanjing, Chanyuan, Gaoliang River, Bureau of Military Affairs | Ch'i-tan, Kitan, A-pao-chi, Apaoji, Yeh-lü, Yelu, Shang-ching, Yen-ching, Ch'an-yüan, Shanyuan, Kao-liang | Qidan, Kitai, Cathay, Yelü Abaoji, Taizu of Liao, Supreme Capital, Shumiyuan | the Liao written "the Khitan Liao" the first time in prose; *Yanjing* the Liao southern capital, later Beijing; *Kitai* and *Cathay* the names the Khitan gave China abroad, said so where it matters |
| Emperor Taizu of Song, Emperor Taizong of Song, Emperor Zhenzong, Emperor Renzong, Emperor Shenzong, Emperor Zhezong, Emperor Huizong, Emperor Qinzong, Emperor Gaozong of Song, Emperor Xiaozong | T'ai-tsu, Chen-tsung, Jen-tsung, Shen-tsung, Che-tsung, Hui-tsung, Ch'in-tsung, Hsiao-tsung | Song Taizu, Song Taizong, Song Renzong, Song Shenzong, Song Huizong, Song Gaozong, Song Xiaozong, Zhao Kuangyin, Zhao Kuangyi, Zhao Ji, Zhao Gou | the Song emperors in English order, "Emperor" and the temple name; the joined Chinese forms (Song Taizu) where the `pinyin` field or a cited title uses them; *Zhao Kuangyin* and the others their own names |
| Kaifeng, Hangzhou, Lin'an | K'ai-feng, Kai-feng, Pien-ching, Pien-liang, Hang-chou, Hangchow, Lin-an | Bianjing, Dongjing, Bianliang, Eastern Capital, Kinsay, Quinsai | Kaifeng the Northern Song capital (*Bianjing*, *Dongjing* and *Bianliang* its period names, aliases); *Lin'an* the Southern Song name of Hangzhou, used where the sentence is about the court's seat; *Quinsai* Marco Polo's form |
| Fan Zhongyan, Han Qi, Fu Bi, Ouyang Xiu, Wang Anshi, Sima Guang, Su Shi, Su Xun, Su Zhe, Li Qingzhao, Zhao Mingcheng, Zhu Xi, Cai Jing, Qin Hui, Yue Fei, Bao Zheng, Di Qing, Guo Xi, Bi Sheng, Zhang Zeduan, Shen Kuo, Meng Yuanlao, Wu Zimu | Fan Chung-yen, Ou-yang Hsiu, Ouyang Hsiu, Wang An-shih, Wang Anshih, Su Shih, Su Tung-p'o, Li Ch'ing-chao, Ts'ai Ching, Ch'in Kuei, Qin Gui, Yüeh Fei, Pao Cheng, Kuo Hsi, Pi Sheng, Chang Tse-tuan, Shen Kua | Su Dongpo, Dongpo, Yi'an, Zhuzi, Zhu Zi, Judge Bao, Bao Gong, Ssu-ma Kuang, Chu Hsi | the Song men and women, surname and name split; Ouyang and Sima one surname each; *Su Dongpo* the poet's sobriquet, an alias; *Qin Gui* a misreading of 秦檜 (house Qin Hui); *Ssu-ma Kuang* and *Chu Hsi* stand as authors of cited translations and are not reported |
| Zizhi Tongjian, New Policies, Qingli Reforms, palace examination, jiaozi, huizi, jiaochao, Dongjing Meng Hua Lu, Mengliang lu, Kaibao Canon | Tzu-chih t'ung-chien, Zizhi Tong Jian, Ch'ing-li, Chiao-tzu, Hui-tzu, Chiao-ch'ao, Tung-ching meng-hua lu, Meng-liang lu, K'ai-pao | Zizhi tongjian, Comprehensive Mirror, Comprehensive Mirror for Aid in Government, Xinfa, Qingli xinzheng, dianshi, Kaibao zang | the Song books, reforms and notes; the slugs' forms (*Zizhi Tongjian*, *Dongjing Meng Hua Lu*, *Mengliang lu*); *Zizhi tongjian*, as the fourth hundred wrote it, not reported; the currencies lower case in prose |
| Western Xia, Tangut, Li Yuanhao, Khara-Khoto, Haoshuichuan, Xingqing | Hsi Hsia, Hsi-hsia, Tangout, Li Yüan-hao, Kara-Khoto, Khara Khoto, Kharakhoto, Hao-shui-ch'uan, Hsing-ch'ing | Xixia, Xi Xia, Da Xia, Great Xia, Dangxiang, Minyak, Heishui, Heishuicheng, Emperor Jingzong of Western Xia, Weiming Yuanhao, Zhao Yuanhao | English name first (Western Xia; the `pinyin` field Xī Xià, split as Běi Wèi); *Khara-Khoto* hyphenated as the slug |
| Jurchen, Jurchen Jin, Wanyan Aguda, Wuqimai, meng'an mouke, Da Qi, Caizhou, Yehuling, Hubudagang, Huining, Zhongdu, Emperor Shizong of Jin | Ju-chen, Juchen, Djurchen, Jurched, Wan-yen A-ku-ta, A-ku-ta, Akuta, meng-an mou-k'o, mengan mouke, Ta Ch'i, Ts'ai-chou, Yeh-hu-ling, Hu-pu-ta-kang, Chung-tu | Nüzhen, Great Jin, Da Jin, Emperor Taizu of Jin, Jin Taizu, Jin Shizong, Wanyan Yong, Wuzhu, Wanyan Zongbi | always "the Jurchen Jin" the first time in prose (`docs/china-card-plan.md`), never "the Jin" alone where the Jin of 266 – 420 could be meant; *meng'an mouke* lower case in prose |
| Genghis Khan, Ögedei, Möngke, Kublai Khan, Khanbaliq, Dadu, Shangdu, Karakorum, semu, Phagpa, Bayan of the Baarin, Yelü Chucai, Ayurbarwada, Guo Shoujing, zaju, xingsheng, Marco Polo, John of Montecorvino | Jenghiz, Ogodei, Ogedei, Ögödei, Mongke, Mangu, Khubilai, Qubilai, Kubilai, Khan-baliq, Khanbalik, Ta-tu, Shang-tu, Qaraqorum, se-mu, Pagpa, Phags-pa, Yeh-lü Ch'u-ts'ai, Kuo Shou-ching, tsa-chü, hsing-sheng | Chinggis Khan, Chinggis, Temüjin, Cambaluc, Xanadu, Hubilie, Basiba, Buyantu Khan, Emperor Renzong of Yuan, Yuan Renzong | the Mongols and the Yuan: *Genghis Khan* as the slug (*Chinggis Khan* the scholarly form, an alias for an "also known as" sentence); *Khubilai* and *Qubilai*, the scholarly spellings, cited as printed in titles but *Kublai* in the card's voice; *Khanbaliq* and *Dadu* both house forms, the Turkic-Mongol and the Chinese names of one city; *Xanadu* Coleridge's form, an alias |
| Water Margin, Song Jiang, Romance of the Western Chamber, Wang Shifu, Guan Hanqing, Yingying | Shui-hu chuan, Sung Chiang, Hsi-hsiang chi, Wang Shih-fu, Kuan Han-ch'ing, Ying-ying | Shuihu zhuan, Outlaws of the Marsh, Xixiang ji, The Story of the Western Wing | English titles first |
| Ming, Hongwu Emperor, Jianwen Emperor, Yongle Emperor, Hongxi Emperor, Xuande Emperor, Zhengtong Emperor, Wanli Emperor, Chongzhen Emperor, Zhu Yuanzhang, Zhu Di | Hung-wu, Chien-wen, Yung-lo, Hung-hsi, Hsüan-te, Cheng-t'ung, Wan-li, Ch'ung-chen, Chu Yüan-chang, Emperor Hongwu, Emperor Yongle, Emperor Wanli, Emperor Chongzhen | Hongwu, Yongle, Wanli, Ming Taizu, Ming Chengzu, Zhu Yunwen, Zhu Qizhen, Zhu Youjian, Chu Ti | the Ming emperors (added for the sixth hundred, Nov 2026) by reign title + Emperor, never "Emperor Hongwu"; the reign title alone where a sentence names the era; *Zhu Yuanzhang* and *Zhu Di* their own names; the `pinyin` field Míng cháo for the dynasty |
| Grand Secretariat, Central Secretariat, lijia, haijin, single whip, Embroidered Uniform Guard, Donglin, Hu Weiyong | li-chia, hai-chin, Hai Jin, i-t'iao-pien, Tung-lin, Hu Wei-yung | Neige, Zhongshu sheng, Jinyiwei, yitiaobianfa, Donglin Academy, Donglin faction | the Ming institutions, lower case in prose for *lijia*, *haijin* and the single whip |
| Zheng He, treasure voyages, treasure ships, Tumu Crisis, Esen, wokou | Cheng Ho, Zheng Ho, T'u-mu, Yesen, wakō, Wako, wo-k'ou, Wo-k'ou | Ma He, Sanbao, Tumu incident, Esen Taishi, Japanese pirates | the early Ming; *wokou* lower case in prose |
| Imjin War, Matteo Ricci, Jesuits, Wang Yangming, Li Zicheng, Wei Zhongxian | Li Ma-tou, Wang Yang-ming, Wang Shou-jen, Li Tzu-ch'eng, Wei Chung-hsien | Japanese invasions of Korea, Imjin waeran, Bunroku–Keichō, Wanli Korean campaign, Li Madou, Xitai, Wang Shouren | the late Ming; the Korean and Japanese names of the war are aliases, as in the `ko-` and `jp-` collections |
| Qing, Manchu, Nurhaci, Hong Taiji, Dorgon, Eight Banners, queue, Wu Sangui, Three Feudatories, Koxinga | Nurhachi, Hung Taiji, Dorgun, Wu San-kuei, Wu San-gui, Cheng Ch'eng-kung, Coxinga | Ch'ing, Nurgaci, Huang Taiji, Abahai, Aisin Gioro, Later Jin, Sanfan, Zheng Chenggong, Guoxingye | the Qing conquest; *Koxinga* the English name (as *Confucius*), *Zheng Chenggong* his own name, an alias legitimate in an "also known as" sentence; *Ch'ing* stands in cited titles (Hummel) and is not reported; *Later Jin* Nurhaci's state of 1616, never the Five Dynasties' Later Jin without saying so |
| Kangxi Emperor, Yongzheng Emperor, Qianlong Emperor, Dzungar, amban, Grand Council, Siku Quanshu, Heshen, Hong Liangji | K'ang-hsi, Yung-cheng, Ch'ien-lung, Emperor Kangxi, Emperor Yongzheng, Emperor Qianlong, Kang Xi, Qian Long, Zunghar, Jungar, Djungar, Chün-chi ch'u, Ssu-k'u ch'üan-shu, Ho-shen, Hung Liang-chi | Kangxi, Yongzheng, Qianlong, Xuanye, Yinzhen, Hongli, Oirat, Zungharia, Junjichu, Siku quanshu, Complete Library of the Four Treasuries | the high Qing: reign title + Emperor, never "Emperor Kangxi"; *Siku Quanshu* the slug's form (*Siku quanshu*, as the Kanseki Repository citations name the edition, not reported); *amban* lower case in prose; *Zunghar* stands in cited titles (Perdue) and is not reported there |
| Macartney, Canton System, Canton, Guangzhou, Cohong, Lin Zexu, Opium Wars, Treaty of Nanking, Nanjing | Kwangchow, Kuang-chou, Co-hong, Lin Tse-hsü, Lin Tse-hsu, Treaty of Nanjing, Nan-ching | Lord Macartney, Commissioner Lin, Nanking, Hong merchants, Thirteen Factories | *Canton* the period name of the port in the trade (the Canton System a modern label, said so), *Guangzhou* the city otherwise; the *Treaty of Nanking* by its English title, *Nanjing* the city |
| Hong Xiuquan, Taiping, Nian, Cixi, Li Hongzhang, Zeng Guofan, Zuo Zongtang, Self-Strengthening | Hung Hsiu-ch'üan, Hung Hsiu-chuan, T'ai-p'ing, Nien, Tz'u-hsi, Tzu Hsi, Tsu Hsi, Tzu-hsi, Li Hung-chang, Tseng Kuo-fan, Tso Tsung-t'ang | Taiping Heavenly Kingdom, Taiping Tianguo, Empress Dowager Ci Xi, Yehenara, General Tso, Ziqiang, Yangwu | the nineteenth century; *Nien* stands in cited titles (Teng Ssu-yü) and is not reported there |
| Boxers, Yihetuan, Kang Youwei, Liang Qichao, Hundred Days' Reform | I-ho-ch'üan, I-ho-t'uan, K'ang Yu-wei, Kang Yu-wei, Liang Ch'i-ch'ao, Liang Chi-chao, Hundred Days Reform | Yihequan, Boxer Uprising, Righteous and Harmonious Fists, Wuxu Reform | |
| Sun Yat-sen, Puyi, Yuan Shikai, Chiang Kai-shek, Kuomintang, Whampoa, Beiyang government | Sun Yatsen, Sun Yat Sen, P'u-i, Pu-yi, Yuan Shih-k'ai, Yuan Shih-kai, Chiang Kai-Shek, Kuo-min-tang, Pei-yang | Sun Zhongshan, Sun Wen, Sun Yixian, Pu Yi, Xuantong Emperor, Hongxian Emperor, Jiang Jieshi, Jiang Zhongzheng, Guomindang, KMT, Huangpu | the Republic: *Sun Yat-sen* and *Chiang Kai-shek* the English names (house forms, never reported); *Kuomintang* the slug's form, *Guomindang* the pinyin an alias; *Whampoa* the period name of the academy, *Huangpu* an alias |
| Chen Duxiu, Hu Shi, Lu Xun, New Culture Movement, May Fourth Movement | Ch'en Tu-hsiu, Chen Tu-hsiu, Lu Hsün, Lu Hsun | Hu Shih, Zhou Shuren, New Youth, Xin Qingnian | *Hu Shi* in the card's voice; *Hu Shih*, his own English spelling and the slug, cited as printed (an author's name) and not reported |
| Mao Zedong, Zhou Enlai, Zhu De, Lin Biao, Peng Dehuai, Liu Shaoqi, Deng Xiaoping, Hua Guofeng | Mao Tse-tung, Mao Tsetung, Mao Tse-Tung, Chou En-lai, Chou Enlai, Chu Teh, Lin Piao, P'eng Te-huai, Peng Teh-huai, Liu Shao-ch'i, Liu Shao-chi, Teng Hsiao-p'ing, Teng Hsiao-ping, Hua Kuo-feng | Chairman Mao, Mao Runzhi | the People's Republic's leaders (added for the seventh hundred, Nov 2026), surname and name split, by the common forms (毛泽东, 周恩来 — never a courtesy name); *Mao Tse-tung* stands in the title of the *Quotations from Chairman Mao Tse-tung* (`cnh-672`'s live answer, kept) and of the *Selected Works*, and a hit inside that title is the title, not a fault |
| Jiang Qing, Kang Sheng, Chen Boda, Zhang Chunqiao, Wang Hongwen, Yao Wenyuan, Gang of Four | Chiang Ch'ing, K'ang Sheng, Ch'en Po-ta, Chen Po-ta, Chang Ch'un-ch'iao, Chang Chun-chiao, Wang Hung-wen, Yao Wen-yuan | Siren bang, Madame Mao | the Cultural Revolution's radicals; "Chiang Ching" is not listed because it would also hit Chiang Ching-kuo |
| Zhang Xueliang, Yang Hucheng, Wang Jingwei, Joseph Stilwell | Chang Hsüeh-liang, Chang Hsueh-liang, Yang Hu-ch'eng, Yang Hu-cheng, Wang Ching-wei | the Young Marshal, Wang Zhaoming, Vinegar Joe | the Xi'an Incident's two generals and the head of the collaborationist regime; *Stilwell* by his English name |
| Chiang Ching-kuo, Lee Teng-hui, Taipei, Kaohsiung, Kinmen, Matsu Islands | Jiang Jingguo, Li Denghui, Taibei, Gaoxiong | Quemoy, Jinmen, Mazu Islands | Taiwan's people and places in their own romanisation, as the ROC writes them (never converted to pinyin); *Quemoy* the older English name of Kinmen, an alias; "Matsu" for the islands is the ROC's own spelling and a hit on the goddess's row (*Mazu*) there is the islands, not a fault |
| Yan'an, Jiangxi Soviet, Ruijin, Zunyi, Xi'an, Chongqing, Wuhan | Yenan, Yen-an, Yan An, Kiangsi, Juichin, Tsunyi, Tsun-i, Sian, Hsi-an, Chungking, Ch'ung-ch'ing | Chinese Soviet Republic, Hankou, Hankow | the wartime and Red Army places; *Chungking*, the period's spelling, only inside a cited title |
| Beijing, Beiping | Peiping, Pei-p'ing, Pei-ching | Peking, Peking University, Convention of Peking | *Beijing* the city; *Beiping* its name from 1928 to 1949 where the sentence is about that time; *Peking*, the older English name, kept in proper names (Peking University, the Convention of Peking, Peking Man) and cited titles and never reported |
| Chinese Communist Party (CCP), People's Liberation Army (PLA), Red Army, Eighth Route Army, New Fourth Army | Pa-lu chün, Hsin-ssu chün, New 4th Army | CPC, Communist Party of China, Balujun, Xinsijun | the party and its armies, the abbreviation after the full name once; *CPC*, the party's own English, an alias for cited titles; the glossary's `Red_Army` is the Soviet army, so a "Red Army" in a China card mislinks (for the owner) |
| Manchukuo, Mukden, Shenyang, Kwantung Army, Hong Kong | Manchoukuo, Man-chou-kuo, Hongkong, Hong-Kong | Manzhouguo, Xinjing, Hsinking, Fengtian, Guandong Army | *Manchukuo* the English name (*Manzhouguo* the pinyin an alias); *Mukden* the period name of Shenyang in the incident's name and the period's sentences, *Shenyang* the city otherwise; the *Kwantung Army* the English name of the Japanese army in Manchuria |
| Nanjing Massacre, Marco Polo Bridge, Taierzhuang | Nanking Massacre, Lukouchiao, Taierhchwang, T'ai-erh-chuang | Rape of Nanking, Lugou Bridge, Tai'erzhuang | the war's events by the slugs' forms; *Rape of Nanking* stands in cited titles (Iris Chang) and an "also known as" sentence |
| Xinjiang, Uyghurs, Kashgar, Xinjiang Production and Construction Corps | Sinkiang, Hsin-chiang, Kashghar | East Turkestan, Eastern Turkestan, Kashi, Bingtuan | the peoples and frontiers (added for the eighth hundred, Nov 2026); *East Turkestan* the name of the two short-lived republics and of the exiles' usage, said whose |
| Tibet, Lhasa, Dalai Lama, Panchen Lama, Golden Urn | Thibet, Lassa | Xizang, Tubo, Panchen Erdeni | *Xizang* the PRC's Chinese name, an alias |
| Altan Khan, Tümed, Hohhot, Rouran, Shatuo, Li Keyong | Juan-juan, Jou-jan, Sha-t'o, Li K'o-yung | Anda, Altan Qan, Guihua, Ruanruan, Ruru | the steppe peoples; *Guihua* the Ming name of Hohhot, kept for that time |
| Lifan Yuan, booi, Willow Palisade, Imperial Household Department | Li-fan yüan, Li-fan Yuan, boo-i | Court of Colonial Affairs, Neiwufu, booi aha | the Qing's Inner Asian offices by the slugs' forms |
| Tiandihui, tusi, gaitu guiliu, jimi, yamen, kowtow, lijin | T'ien-ti hui, t'u-ssu, kai-t'u kuei-liu, chi-mi, ya-men, kotow | Heaven and Earth Society, Hongmen, Triads, native chieftain, koutou, likin | *likin*, the period's English (the glossary's `Likin_(taxation)`), stands in cited titles and an "also called" sentence; *lijin* in the card's voice |
| Zhuang, Nong Zhigao, Miao, Yi, Baiyue, Dian | Nung Chih-kao, Pai-yüeh | Nùng Trí Cao, Hmong, Nuosu, Lolo, Hundred Yue | *Lolo* an old exonym, used only as a quoted or historical name; *Hmong* the self-name of one Miao group, never a synonym for all |
| xiangqi, tai chi, siheyuan, baijiu, Lu Yu, Yuan Mei, Fan Zhongyan, Liu Zhiji | hsiang-ch'i, t'ai chi, T'ai chi ch'üan, Lu Yü, Yüan Mei, Fan Chung-yen, Liu Chih-chi | Chinese chess, taijiquan, tai chi chuan, shaojiu | *tai chi* the English name and the live answer; *taijiquan* the pinyin, an alias |
| Shanxi merchants, Huguang, huiguan | Shansi merchants, Hukuang, hui-kuan | Jin merchants, Jinshang | *Shanxi*, never confused with *Shaanxi* |
| Daodejing, Daoism, Daoist, Huang–Lao, Celestial Masters, Quanzhen, Lingbao, Shangqing | Tao Te Ching, Tao-te ching, Tao Teh King, Dao De Jing, Daode jing, Ch'üan-chen, Ling-pao, Shang-ch'ing | Taoism, Taoist, Huang-Lao, Huanglao, Laozi (the book), Tianshi Dao, Way of the Five Pecks of Rice, Way of the Celestial Masters, Quanzhen School | the Daoist names (added for the ninth hundred, Nov 2026); *Daoism* in the card's voice although the glossary's slug is `Taoism` (its title, and "Taoist" in a cited title, are not reported; for the owner); *Huang–Lao* with the en dash of its slug (the hyphened *Huang-Lao* of earlier cards not reported); Legge's *Tâo Teh King* cited as printed |
| Zhang Daoling, Ge Hong, Ge Xuan, Wang Zhe, Heshang Gong, Baopuzi, Cook Ding | Chang Tao-ling, Zhang Tao-ling, Ko Hung, Ko Hsüan, Wang Che, Wang Ch'ung-yang, Ho-shang Kung, Pao-p'u-tzu, Pao-p'u tzu, Baopu zi | Zhang Ling, Wang Chongyang, Heshanggong, Butcher Ding, Pao Ding, Baopu | *Zhang Ling* the name the histories give him, an alias |
| Liji, Zhongyong, Great Learning, Ten Wings, Wu Xing, He Tu and Luo Shu, Zisi, Zengzi | Li Chi, Li Ki, Chung Yung, Chung-yung, Ta Hsüeh, Ta-hsüeh, Ho-t'u, Lo-shu, Tzu-ssu, Tseng-tzu | Book of Rites, Record of Rites, Doctrine of the Mean, Daxue, Yizhuan, Wuxing, Five Phases, five phases, Five Agents, Hetu, Luoshu, Zeng Shen | the Confucian texts by the live answers; Legge's *Lî Kî* cited as printed; *Wuxing* not reported (it is also a place name, Huzhou's old name) |
| Yan Hui, Zilu, Gaozi, Mozi, Gongshu Ban, Shen Buhai, Hui Shi, Zou Yan, Liu Xin, Wang Bi, Li Ao | Yen Hui, Tzu-lu, Tzu Lu, Kao Tzu, Kao-tzu, Kung-shu Pan, Shen Pu-hai, Hui Shih, Tsou Yen, Wang Pi | Yan Yuan, Zhong You, Ji Lu, Lu Ban, Gongshu Zi, Shenzi | the early thinkers; *Lu Ban*, the craftsman's later name and patron god, an alias of Gongshu Ban said so |
| Zhou Dunyi, Zhang Zai, Cheng Hao, Cheng Yi, Lu Jiuyuan, Wang Fuzhi, Huang Zongxi, Yan Ruoqu, Zhang Zhidong, Zhang Junmai, Ding Wenjiang | Chou Tun-i, Chang Tsai, Ch'eng Hao, Ch'eng I, Cheng I, Lu Chiu-yüan, Wang Fu-chih, Huang Tsung-hsi, Yen Jo-chü, Chang Chih-tung | Lu Xiangshan, Chuanshan, Lizhou, Carsun Chang, V. K. Ting | the later Confucians; *Carsun Chang* and *V. K. Ting*, their own English names, stand in cited titles and an author line |
| Kumarajiva, Dharmaraksa, An Shigao, Huiyuan, Zhiyi, Fazang, Daoxuan, Huineng, Baizhang Huaihai, Tiantai, Huayan, Chan, Pure Land, Mount Wutai, Mogao Caves | Chu-fa-hu, An Shih-kao, Hui-yüan, Chih-i, Fa-tsang, Tao-hsüan, Hui-neng, Pai-chang Huai-hai, Pai-chang, T'ien-t'ai, Hua-yen, Ch'an, Wu-t'ai shan | Kumārajīva, Dharmarakṣa, Zhu Fahu, Wutai Shan, Wutaishan, Qingliang Shan, Qianfodong, Caves of the Thousand Buddhas | the Buddhist names; Sanskrit names without diacritics in the card's voice (the slugs' `Kumārajīva` and `Dharmarakṣa` are their titles); *Zen* only for Japan |
| Liu Ying, Emperor Taiwu, Cui Hao, Kou Qianzhi, Wenchang Wang, Dongyue Dadi, City God, Luo Qing, Eternal Venerable Mother, Aluoben | Ts'ui Hao, K'ou Ch'ien-chih, Wen-ch'ang, Tung-yüeh ta-ti, Ch'eng-huang, Lo Ch'ing | Wenchang Dijun, Zitong Dijun, Zhang Yazi, Emperor of the Eastern Peak, Chenghuang, Luo Zu, Wusheng Laomu, Alopen, Olopun | the gods and the sects; *City God* the English name, *Chenghuang* the Chinese an alias |
| Jiangnan, qianzhuang, sycee, comprador, Pan Jixun, Huang Daopo, Zhengguo Canal, Qimin yaoshu, Hemudu, caoyun, feng shui, luopan | Kiangnan, Chiang-nan, ch'ien-chuang, Pan Chi-hsün, Huang Tao-p'o, Cheng-kuo, Ch'i-min yao-shu, Ho-mu-tu, ts'ao-yün, fengshui | native banks, yuanbao, maiban, Zhengguo Qu, Ch'i-min yao shu, Grain Transport | the economy's names; *sycee* and *comprador* the period's English, lower-case as common nouns; *Hankou* in the card's voice, *Hankow* (the row above) cited as printed |
| Shuowen Jiezi, Xu Shen, Qieyun, Lu Fayan, Guangyun, Zhongyuan Yinyun, Zhou Deqing, Fangyan, Yang Xiong, Yiwenzhi, Kangxi Dictionary | Shuo-wen chieh-tzu, Shuowen Chieh-tzu, Hsü Shen, Ch'ieh-yün, Lu Fa-yen, Kuang-yün, Chung-yüan yin-yün, Chou Te-ch'ing, Fang-yen, Yang Hsiung, I-wen chih | Shuowen, Shuowen jiezi, Explaining Graphs and Analysing Characters, Kangxi zidian, Kangxi Zidian | the dictionaries and the language's names (added for the tenth hundred, Nov 2026); Giles's and Wieger's titles cited as printed |
| small seal script, clerical script, regular script, Classical Chinese, Pinyin, Latinxua Sin Wenz, Simplified Chinese characters, Cheng Miao, Zhong Yao | hsiao-chuan, li-shu, k'ai-shu, Ch'eng Miao, Chung Yao | xiaozhuan, lishu, kaishu, wenyan, Hanyu Pinyin, Latinxua, Sin Wenz, Beifangxua, jiantizi | the scripts in lower case as common nouns where the live answer is (the answers' own capitals kept) |
| Cao Xueqin, Gao E, Pu Songling, Tang Xianzu, Ma Zhiyuan, Sima Xiangru, Liu Xie, Gan Bao, Liu Xiang, Hu Feng, Wang Shizhen, Luo Guanzhong, Shi Nai'an, Wu Cheng'en | Ts'ao Hsüeh-ch'in, Kao E, Kao Ê, P'u Sung-ling, T'ang Hsien-tsu, Ma Chih-yüan, Ssu-ma Hsiang-ju, Liu Hsieh, Kan Pao, Liu Hsiang, Wang Shih-chen, Lo Kuan-chung, Shih Nai-an, Wu Ch'eng-en | Cao Zhan, Liuquan, Ruoshi, Changqing, Yanzhou, Shi Naian | the writers, surname and name split; *Wang Shizhen* the Ming writer (1526 – 1590), never confused with the Qing poet of the same romanisation |
| Dream of the Red Chamber, Jin Ping Mei, Strange Tales from a Chinese Studio, Peony Pavilion, Wenxin Diaolong, Soushen ji, Lienü zhuan, Nineteen Old Poems, Three Hundred Tang Poems, cipai | Hung-lou meng, Hung Lou Meng, Chin P'ing Mei, Chin Ping Mei, Liao-chai chih-i, Liao Chai, Mu-tan t'ing, Wen-hsin tiao-lung, Sou-shen chi, Lieh-nü chuan, T'ang-shih san-pai shou, tz'u-p'ai | Honglou meng, Story of the Stone, The Story of the Stone, Shitou ji, The Golden Lotus, Plum in the Golden Vase, Liaozhai zhiyi, Liaozhai, Mudan ting, Huanhun ji, Gushi shijiu shou, Tangshi sanbai shou, ci | the books by their English titles where the live answer has one, else by the pinyin |
| Wu Daozi, Huang Quan, Xie He, Gu Hongzhong, Han Xizai, Huang Gongwang, Ni Zan, Wang Meng, Wu Zhen, Xiling Seal Society, Mustard Seed Garden, Jingdezhen, Longquan, Ding ware, huanghuali, tulou, Wu Liang Shrine, Nanchan Temple, Ji Cheng, Yuanye | Wu Tao-tzu, Wu Tao-hsüan, Huang Ch'üan, Hsieh Ho, Ku Hung-chung, Han Hsi-tsai, Huang Kung-wang, Ni Tsan, Wu Chen, Hsi-ling, Chieh-tzu yüan, Ching-te-chen, King-te-chen, Kingtehchen, Lung-ch'üan, Ting ware, huang-hua-li, Wu Liang Tz'u, Nan-ch'an, Chi Ch'eng, Yüan-yeh | Wu Daoxuan, Jieziyuan huazhuan, Jieziyuan, Xiling Yinshe, Ding yao, Longquan yao, Wu Liang Ci, Nanchan Si | the painters and the crafts; *Jingdezhen* in the card's voice, d'Entrecolles's *King-te-tching* cited as printed |
| guqin, pipa, bianzhong, Kunqu, Peking opera, Mei Lanfang, Tan Xinpei, Dingjun Mountain, Wei Liangfu | ku-ch'in, p'i-p'a, pien-chung, K'un-ch'ü, Mei Lan-fang, Mei Lan Fang, T'an Hsin-p'ei, Ting-chün shan, Wei Liang-fu | qin, Kunju, Kunqiang, jingju, Beijing opera, Dingjunshan | *Peking opera* the English name and the live answer's form, *Beijing opera* an alias |
| Zhu Shijie, Ma Jun, Ximen Bao, Li Bing, Dujiangyan, Du Shi, Zhaozhou Bridge, Li Chun, Hua Sui, Wujing Zongyao, Dream Pool Essays, Zhoubi Suanjing, Liu Hui, Li Shizhen, Bencao Gangmu, Huangdi Neijing, Bian Que, Qi Bo, Tu Youyou, artemisinin | Chu Shih-chieh, Ma Chün, Hsi-men Pao, Li Ping, Tu-chiang-yen, Tu Shih, Chao-chou, Li Ch'un, Wu-ching tsung-yao, Meng-ch'i pi-t'an, Chou-pi suan-ching, Chou Pei Suan Ching, Li Shih-chen, Pen-ts'ao kang-mu, Pen Ts'ao Kang Mu, Huang-ti nei-ching, Huang Ti Nei Ching, Pien Ch'üeh, Ch'i Po, T'u Yu-yu | Anji Bridge, Mengxi bitan, qinghaosu, Compendium of Materia Medica, The Yellow Emperor's Inner Classic, Suwen, Lingshu, Qinghao | the science and medicine names; Needham's spellings cited as printed in his titles |

## Mythology and legend

Filled batch by batch, from the source each row names. A myth is dated by the text that first attests it
(`docs/china-refinement-audit.md`, "Myth register", holds the versions).

| event | the collection says | source |
|---|---|---|
| the *Huainanzi* presented to the throne | 139 BCE | Zürn, review of Queen and Puett (`cnh-004`, `cnh-018`) |
| the *Shiji* written (the first full telling of Zhuolu) | c. 100 BCE | Chavannes; Hanmo Zhang 2017 (`cnh-009`) |
| the Three Sovereigns recalled at the Qin court; the First Emperor's title | 221 BCE | Mayers; the *Shiji*, Qin annals (`cnh-002`) |
| Pangu first attested (Wei Zhao's fragment, Xu Zheng) | c. 200 – 300 CE | Lü Zongli; Kalinowski (`cnh-003`) |
| Nüwa: Wei–Jin tomb murals / the Buddhist jewel between the deities at Pingcheng | 220 – 316 CE / 435 CE | Zhao 2019; Ou Li-chuan (`cnh-004`) |
| Fuxi: traditional reign opening / also dated | 3322 BCE / 2852 BCE | Legge; Mayers (`cnh-005`) |
| the *Yijing*'s commentaries (Fuxi's trigrams, Shennong's plough) | c. 500 – 100 BCE | Stanford Encyclopedia (`cnh-005`, `cnh-006`) |
| Shennong: traditional date / the *Shennong bencao jing* compiled | 2737 BCE / 25 – 220 CE | Mayers; the SEP (`cnh-006`) |
| Chiyou: placed by the chronologers | c. 2700 – 2600 BCE | Legge (`cnh-008`) |
| Yao's accession in the later traditional chronology | 2357 BCE | Bodde; Mayers (`cnh-010`) |
| the *Shanhaijing*: no single date — its oldest parts c. 400 – 300 BCE in one account; existing by c. 100 BCE | c. 400 – 300 BCE / c. 100 BCE | Dorofeeva-Lichtmann; the BEFEO account (`cnh-017`, `cnh-019`, `cnh-020`) |
| the Bin Gong xu cast (the earliest mention of Yu and the flood) | c. 900 – 800 BCE | Cook 2013; Chen 2019 (`cnh-012`, `cnh-013`) |
| Chang'e: the oldest version (the Wangjiatai *Guicang* slips) / told in the *Huainanzi* | c. 250 BCE / 139 BCE | `cnh-015` |
| the Queen Mother: the *Zhuangzi* / the mass cult / paired with the King Father of the East | c. 400 – 300 BCE / 3 BCE / middle of the 2nd century CE | Suhadolnik 2015 (`cnh-020`) |
| Kunlun: written of as the source of the Yellow River / hills near Khotan given the name | c. 300 – 100 BCE / under Emperor Wu, 141 – 87 BCE | Dorofeeva-Lichtmann 2012; Hirth 1917 (`cnh-019`) |
| Shun's accession in the great annals' system / the *Bamboo Annals*' | 2255 BCE / 2042 BCE | `cnh-011` |
| the Xia opens in the received systems | 2205 BCE / 1989 BCE | `cnh-012` |
| Kuafu recorded in the *Shanhaijing* | c. 100 BCE | Dorofeeva-Lichtmann 1995 (`cnh-016`); a year in the Yellow Emperor's age is no longer given |
| Penglai first attested (the *Shiji* finished) | c. 91 BCE | Mayers (`cnh-021`) |
| the Eight Immortals grouped (13th-century plays) | c. 1200 – 1300 CE | Zhang 2019; Yetts 1922 (`cnh-022`) |
| the Xishuipo clamshell dragon | c. 6,400 years ago | `cnh-023` |
| the fenghuang: first recorded offerings (Huo Guang) / a late report, in legend | 84 BCE / 1368 | `cnh-024` |
| the lin caught: the last entry of the *Spring and Autumn Annals* / the giraffe of the Ming court | 481 BCE / 1414 CE | Chavannes; Legge; Laufer 1928 (`cnh-025`) |
| the Four Symbols: the Zeng Hou Yi lacquer box / the full set | c. 433 BCE / c. 200 – 100 BCE | Hubei Museum; the *Huainanzi* (`cnh-026`) |
| the taotie face first cast (Erligang) | c. 1500 – 1300 BCE | Bagley 2006 (`cnh-027`) |
| the *Shanhaijing* begun (one view) / existing | c. 300 – 200 BCE / c. 100 BCE | Allan 1981; Dorofeeva-Lichtmann 1995 (`cnh-028`) |
| the *Chuci*: the core poems (Qu Yuan’s supposed date) / gathered, probably, by Liu Xiang (his life, not the date of the book) / Wang Yi’s edition (his life) | c. 300 BCE / 77 – 6 or 79 – 8 BCE / c. 89 – 158 CE | Zikpi 2014 (`cnh-029`) |
| the Jade Emperor: the state cult promoted / merged with Shangdi | from 1012 / 1116 CE | Gesterkamp 2008; Doré (`cnh-030`) |
| the ten courts take shape (the *Scripture on the Ten Kings*) | c. 800 – 1000 CE | the Met record; Zhang 2008 (`cnh-032`) |
| the first court sacrifice to the stove | c. 133 BCE | Chavannes (`cnh-033`) |
| the door gods attested (the *Lunheng*) | 76 – 84 CE | Forke (`cnh-034`) |
| the zodiac animals attested (Shuihudi daybook) / years named by animals | c. 217 BCE / c. 100 CE by one account | the Shuihudi daybook project; Hong Kong Observatory (`cnh-035`) |
| the Cowherd and the Weaver Girl: the stars named / the couple in the Shuihudi daybook | c. 900 – 600 BCE / 217 BCE | Zhao 2018; Harkness 2019 (`cnh-036`) |
| the White Snake: the earliest version (Feng Menglong) / the oldest surviving play | 1624 / 1738 CE | Idema 2012; Balivet 2020 (`cnh-037`) |
| Mazu: traditional life / first honoured / named Tianfei / named Tianhou / UNESCO listing | 960 – 987 CE / 1123 / 1278 / 1737 / 2009 | Zhang 2019, 2020 (`cnh-038`); 1122 and 1281 are a 17th-century miracle collection’s |
| Guan Yu dies / titled *di*, emperor / worship ordered in every county | 219 CE (or early 220) / 1614 (or 1615; older works 1594) / 1725 | FitzHerbert 2020; Zavidovskaya 2023 (`cnh-039`) |
| the legendary period: Fuxi's traditional year / the first sure year | 2852 BCE / 841 BCE | Mayers (`cnh-040`) |

## Neolithic and the Xia

| event | the collection says | source |
|---|---|---|
| the Neolithic: the usual span / the first domesticated plants | c. 7000 – 1700 BCE / c. 8000 – 6000 BCE | Smithsonian; Lee et al. 2007 (`cnh-041`) |
| the earliest pottery (Xianrendong, Upper Palaeolithic) | 20,000 – 12,000 BP | `cnh-041`, `cnh-051` |
| Peiligang culture | c. 7000 – 5000 BCE | Wang et al. 2023; Li et al. 2026 (`cnh-042`) |
| early rice (Shangshan) / early millet / early paddies (Chengtoushan) | c. 7400 BCE / c. 5800 BCE / c. 4500 BCE | Zuo et al. 2017; Leipe et al. 2019; Dal Martello 2025 (`cnh-043`) |
| Jiahu lived in / dug from | c. 7000 – 5500 BCE / 1983 | McGovern et al. 2004; Zhang et al. 2004 (`cnh-044`) |
| Yangshao culture / the type site dug | c. 5000 – 3000 BCE / 1921 | Li et al. 2021; Johansson 2016 (`cnh-045`) |
| Banpo first settled / excavated | c. 4800 BCE / 1954 – 1957 | the Banpo Museum (`cnh-046`) |
| Hongshan culture / its ritual peak | c. 4500 – 3000 BCE / c. 5,800 – 5,300 years ago | Ning et al. 2020; Xu et al. 2019 (`cnh-047`) |
| Liangzhu culture | c. 3300 – 2300 BCE | `cnh-048` |
| Liangzhu jade | c. 3300 – 2300 BCE | Wang and Shi 2022; Barnes 2018 carries it to 2000 BCE (`cnh-049`) |
| Longshan culture | c. 2600 – 1900 BCE | Major and Cook 2017; Lee et al. 2007; from 3000 BCE in some accounts (`cnh-050`) |
| the earliest pottery / diverse forms / painted wares | c. 20,000 – 19,000 BP / c. 9000 – 7000 BP / c. 5000 – 3000 BCE | `cnh-051` |
| Sanxingdui in use / pits filled / pits found | c. 1700 – 1000 BCE / c. 1200 – 1000 BCE / 1986 | PNAS 2026; Bagley (`cnh-053`) |
| the Xia: traditional opening / the *Bamboo Annals* system’s / reconstructed (the Chronology Project) | 2205 BCE / 1989 BCE / c. 2070 – 1600 BCE | `cnh-012`, `cnh-054`; Qi’s accession 2196 and Shaokang’s return 2079 BCE by the usual tradition (`cnh-057`, `cnh-055`), Jie’s fall c. 1600 BCE by modern estimate (`cnh-058`) |
| the *Tribute of Yu* written | c. 475 – 221 BCE (the Warring States) | Allan 2017; Li Xiaojie 2023 (`cnh-056`) |
| the Songs of the Five Sons first attested (Mei Ze's copy) | 317 – 322 CE | `cnh-059` |
| the *Bamboo Annals* compiled / found | c. 299 BCE / 279 CE | `cnh-060` |
| the Doubting Antiquity School: Gu Jiegang's letter / the first *Gushi bian* volume | 1923 / 1926 | Chen Minzhen 2019; Hummel (`cnh-061`) |
| Erlitou culture / also dated | c. 1750 – 1530 BCE / c. 1900 or 1800 – 1500 BCE | the excavators' 2014 report in Jia 2019; He et al. 2022 (`cnh-062`, `cnh-052`, `cnh-054`) |
| the Erlitou site’s main occupation / found | c. 1750 – 1530 BCE / 1959 | Jia 2019; Campbell 2014 (`cnh-063`) |
| Erlitou's metalwork / its first bronze vessels | c. 1750 – 1530 BCE / c. 1600 – 1500 BCE | Chen et al. 2022; Peng 2024 (`cnh-064`) |
| the Chronology Project: ran / full report | 1996 – 2000 / 2022 | Shaughnessy 2023; Chen 2023 (`cnh-065`) |

## Shang

| event | the collection says | source |
|---|---|---|
| the Shang (the Chronology Project's) / the last capital | c. 1600 – 1046 BCE / c. 1250 – 1046 BCE | Chen 2023; Campbell 2014 (`cnh-066`) |
| the Basic Annals of Yin written | c. 100 BCE | `cnh-067` |
| Tang of Shang | c. 1600 BCE, by modern estimate; also 1554 BCE | Major and Cook 2017; Schneewind 2022 (`cnh-068`) |
| Yinxu occupied / the first digs / World Heritage | c. 1250 – 1046 BCE / 1928 – 1937 / 2006 | Zhang et al. 2017; Niu 2018; UNESCO (`cnh-069`) |
| Shang bronze inscriptions cast | c. 1300 – 1046 BCE | `cnh-070` |
| oracle bone script in use / identified | c. 1250 – 1046 BCE / 1899, by Wang Yirong | Ottaviano et al. 2026; Liu et al. 2021 (`cnh-071`) |
| Shang divination inscribed | c. 1250 – 1046 BCE | Flad 2008; Fracasso 2013 (`cnh-072`) |
| Wu Ding | c. 1250 – 1192 BCE, often given; some later or shorter | Major and Cook 2017; Schwartz 2019 (`cnh-073`) |
| Fu Hao's death / her tomb buried / excavated | c. 1200 BCE / c. 1200 BCE / 1976 | Yang 2014; Thote and Bagley 2004; Ebrey (`cnh-074`, `cnh-075`) |
| Shang kingship / Shangdi first attested / ancestor worship recorded | c. 1600 – 1046 BCE / c. 1250 BCE / c. 1250 – 1046 BCE | Clark and Sidharta 2026; Zhang et al. 2016 (`cnh-076`, `cnh-077`, `cnh-078`) |
| human sacrifice in the late Shang record / Xibeigang in use | c. 1250 – 1046 BCE | Zhang et al. 2016; Mizoguchi and Uchida 2018 (`cnh-079`, `cnh-080`) |
| Chinese ritual bronzes made / piece-mould casting: first vessels, main use | c. 1600 – 221 BCE / c. 1600 – 1500 BCE, c. 1600 – 256 BCE | Liu et al. 2020; Peng 2024; Song et al. 2026 (`cnh-081`, `cnh-082`) |
| the ding first in bronze / the Hou Mu Wu ding | c. 1600 – 1500 BCE / c. 1200 BCE | Peng 2024; National Museum of China (`cnh-083`) |
| Shang bronze decoration: dense patterns / relief | c. 1500 – 1300 BCE / c. 1200 BCE | Miao Zhe 2011; Bagley 2006 (`cnh-084`) |
| Shang jade made / Fu Hao's jades | c. 1600 – 1046 BCE / c. 1200 BCE | Chen et al. 2023; Yang 2014 (`cnh-085`) |
| the chariot in Shang China | c. 1200 – 1046 BCE | Rawson et al. 2020; Anthony et al. 2026 (`cnh-086`) |
| Shang warfare recorded / the Shang seats / the last seat | c. 1250 – 1046 BCE / c. 1600 – 1046 BCE / c. 1250 – 1046 BCE | Cao 2016; Fracasso 2013; Wang et al. 2022 (`cnh-087`, `cnh-088`) |
| Zhengzhou Shang City, one radiocarbon series (others begin it near 1600 BCE) | c. 1509 – 1315 BCE | Fang et al. 2022 (`cnh-089`) |
| Panlongcheng flourished | c. 1500 – 1300 BCE | Liu et al. 2019 (`cnh-090`) |
| Shang agriculture / the countryside | c. 1600 – 1046 BCE | Lee et al. 2007; Schneewind 2022 (`cnh-091`, `cnh-092`) |
| the Shang calendar attested | c. 1250 – 1046 BCE; the eclipses are often placed around 1200 BCE (one study: five, 1322 – 1278 BCE) | Ottaviano et al. 2026; Pang et al. 1998; Nivison 1999 (`cnh-093`) |
| Shang writing / the first modern shapes (clerical script) | c. 1250 – 1046 BCE / c. 200 BCE | Ottaviano et al. 2026; Yan et al. 2025 (`cnh-094`) |
| the Shang exchange sphere / chariots arrive | c. 1500 – 1000 BCE / c. 1200 BCE | Yan et al. 2026; Rawson et al. 2020 (`cnh-095`) |
| Shang bronze / radiogenic lead appears | c. 1600 – 1046 BCE / c. 1400 BCE | Liu et al. 2018, 2020 (`cnh-096`) |
| the oldest cowries in China (Majiayao culture) | c. 3300 – 2000 BCE | Fauvelle 2024 (`cnh-097`) |
| Shang music attested / the chromatic hilltop bells | c. 1250 – 1046 BCE / 11th century BCE | Major and Cook 2017; Li et al. 2026 (`cnh-098`) |
| the Anyang workshops / Shang burial practice | c. 1250 – 1046 BCE | Zhang et al. 2016, 2017 (`cnh-099`, `cnh-100`) |

## Western Zhou, Eastern Zhou and Qin (the second hundred)

Filled batch by batch from `cnh-101` (B11 on). The earlier snapshots of the second hundred's individuals
(`cnh-102`, `113`–`115`, `132`, `133`, `135`–`137`, `147`–`149`, `151`, `159`, `166`–`168`, `174`, `182`, `186`, `189`,
`192`, `195`) are pinned below and are not rows of this table. *(Dec 2026: the protection is void for `cnh-101`–`200`:
the full audit rewrote every data section to four checked rows, and the pins below follow it; `docs/full-audits/cnh-101-200.md`.)*

| event | the collection says | source |
|---|---|---|
| Shang royal women attested (Wu Ding to the conquest) | c. 1250 – 1046 BCE | Lee 2002 (`cnh-101`) |
| the fall of the Shang: usual / also used / Liu Xin / the spread of at least 44 proposals | 1046 BCE / 1045 BCE / 1122 BCE / 1130 – 1018 BCE | Liu et al. 2021 (`cnh-103`, `cnh-065`) |
| Muye: usual / one 2023 study (1046 a first march, 1044 the battle) / traditional | 1046 BCE / 1044 BCE / 1122 BCE | Liu et al. 2021; Zhang 2023 (`cnh-104`) |
| the Zhou account composed (the Western Zhou chapters) | c. 1046 – 771 BCE | `cnh-105` (some chapters are dated later) |
| the Shang in later memory: the fall / the Shiji / the bones recognised as writing | 1046 BCE / c. 100 BCE / 1899 | `cnh-106` |
| the oracle-bone archives inscribed | c. 1250 – 1046 BCE | `cnh-107` |
| Shang chronology: traditional / usual today / the lunar eclipses / the yearly record begins | 1766 – 1122 BCE / c. 1600 – 1046 BCE / often placed around 1200 BCE (one study: 1322 – 1278) / 841 BCE | Liu et al. 2021; Fracasso 2013; Pang et al. 1998 (`cnh-108`, `cnh-093`) |
| steppe chariots east of the Urals / wheat in central China / the chariot at Anyang | c. 2000 – 1800 BCE / by the late 2nd millennium BCE / by c. 1200 BCE | `cnh-109` |
| the yearly record of Chinese history begins | 841 BCE | `cnh-110` |
| the Zhou dynasty / Western / Eastern | c. 1046 – 256 BCE / c. 1046 – 771 BCE / 770 – 256 BCE | `cnh-111` |
| the Western Zhou / the yearly record begins / the capital lost | c. 1046 – 771 BCE / 841 BCE / 771 BCE | `cnh-112` |
| King Wen leads the Zhou / King Wu reigns / the Duke of Zhou's regency | c. 1099 – 1050 BCE / c. 1049 – 1043 BCE / c. 1042 – 1036 BCE (modern estimates; no birth year in any source read) | Major and Cook 2017 (`cnh-113`–`115`) |
| the Three Guards rise | c. 1042 BCE (no end year in any source read; the *Hanshu*'s three overseers include Wugeng) | `cnh-116` |
| the Mandate attested / the last dynasty to claim it falls | from c. 1046 BCE / 1911 | `cnh-117` |
| fengjian practised / replaced by commanderies everywhere | from c. 1046 BCE / 221 BCE | `cnh-119` |
| the eastern colonies under the kings / as rival states | c. 1046 – 771 BCE / 770 – 221 BCE | `cnh-120` |
| Chengzhou founded: one modern reckoning / the traditional one / the court moves east | c. 1036 BCE / 1109 BCE / 770 BCE | Zhang 2023; Legge (`cnh-121`) |
| Western Zhou royal ritual / bronze inscriptions made | c. 1046 – 771 BCE | `cnh-122`, `cnh-123` |
| zongfa: described in the *Liji* / its principles seen in inscriptions | compiled c. 100 – 1 BCE / by about 900 BCE or a little later (not known for the dynasty's start) | Falkenhausen 2006 (`cnh-125`) |
| the ritual reform / its standards in force | c. 850 BCE on one influential account (others: 10th – early 9th century BCE) / c. 850 – 600 BCE | Falkenhausen 2006 (`cnh-124`) |
| the Documents: oldest speeches / the Xiping stones / the Old Text presented | often c. 1046 – 771 BCE, disputed / 175 – 183 CE / early 4th century CE | Meyer 2021 (`cnh-126`) |
| the Shijing | c. 1000 – 600 BCE (some accounts to c. 400 BCE) | Meisterernst 2019 (`cnh-127`) |
| the "double dawn" (one reading of the *Bamboo Annals*, disputed) | April 899 BCE (printed as the 19th and as the 21st) | Zhang 2023; Pang et al. 1998 (`cnh-128`) |
| the well-field first described (the Mencius) / Wang Mang's ban on sales / lifted | c. 300 BCE / 9 CE / 12 CE | `cnh-129` |
| Western Zhou warfare | c. 1046 – 771 BCE | `cnh-130` |
| the Xianyun wars / the Duo You ding battle | mainly 9th – early 8th century BCE / perhaps 816 BCE (one study; others under King Li) | Shaughnessy 1985; Major and Cook 2017 (`cnh-131`) |
| King Mu / King Li / his death / King Xuan / Qianmu / King You | c. 976 – 922 BCE (others from 957 or 956) / c. 877 – 841 BCE (others from 857 or 853) / 828 BCE / 827 – 782 BCE / 789 BCE / 781 – 771 BCE (one study: 790 – 780) | `cnh-132`, `cnh-133`, `cnh-135`, `cnh-136` |
| the Gonghe regency | 841 – 828 BCE (one study moves it to 850 – 837; the usual dates are defended) | Shaughnessy 2023 (`cnh-134`) |
| the sack of Haojing | 771 BCE, by the usual dates | `cnh-138` |
| the move east: the usual date / on one reading of the Xinian / King Ping's reign | 770 BCE / 738 BCE / 770 – 720 BCE | Milburn 2016; Zhang 2023 (`cnh-139`) |
| the Western Zhou | c. 1046 – 771 BCE (the hoards' burial about 771 BCE is probable, not dated) | `cnh-140` |
| the Eastern Zhou / the last king dies / the last lord falls | 770 – 256 BCE / 256 BCE / 249 BCE (two events, not rival dates) | Falkenhausen 2006 (`cnh-141`, `cnh-145`) |
| the Spring and Autumn period / other ends in use / the chronicle | c. 770 – 476 BCE / 481, 479, 453 BCE / 722 – 481 BCE | Falkenhausen 2006 (`cnh-142`) |
| the Spring and Autumn Annals: the Gongyang and Guliang end / the Zuo end | 481 BCE / 479 BCE | `cnh-143` |
| the Zuo Zhuan: last entry / completed | 468 BCE / c. 300 BCE by the usual view, disputed | Falkenhausen 2006; Pines 2009 (`cnh-144`) |
| King Huan beaten by Zheng at Xuge | 707 BCE (Legge’s conversion prints 706: not a rival date) | Major and Cook 2017 (`cnh-145`) |
| the first hegemony: the Zuo Zhuan's and Sima Qian's year / the meeting preferred by some modern accounts / the royal grant | 679 BCE / 680 BCE / 667 BCE | Legge; Eno 2010; Maspero (`cnh-146`) |
| Kuiqiu | 651 BCE (Legge's conversion prints 650: not a rival date) | Pankenier 1999 (`cnh-147`, `cnh-160`) |
| Duke Huan of Qi / Guan Zhong's death / Chonger's exile / Duke Wen of Jin | 685 – 643 BCE / 645 BCE / 655 – 636 BCE / 636 – 628 BCE (birth years only estimated) | Major and Cook 2017 (`cnh-147`–`149`) |
| Chengpu | 632 BCE | `cnh-150` |
| Qi: founded / Duke Huan / Tian ruler recognised / the exiled last duke dies (the Shiji) / conquered | probably soon after 1046 BCE / 685 – 643 BCE / 386 BCE / 379 BCE / 221 BCE | `cnh-152` |
| Jin: origin / Quwo's line wins the throne / Xintian the capital / split / recognised / last duke removed | early Western Zhou (1106 BCE is a later reckoning) / 678 BCE / 585 BCE / 453 BCE / 403 BCE / 376 BCE | Falkenhausen 2006; Eno 2010 (`cnh-153`) |
| Chu: royal title taken / King Zhuang / Ying lost / conquered | 704 BCE / 613 – 591 BCE (Bi: 597 BCE) / 278 BCE / 223 BCE | Qiang 2021; Pines 2018 (`cnh-154`, `cnh-151`) |
| Qin: Feizi's grant / made a lord / Xianyang the capital / unification | under King Xiao, by one estimate c. 891 – 886 BCE / 770 BCE / 350 BCE / 221 BCE | Pines et al. 2014 (`cnh-155`) |
| Lu: the chronicle / the duke exiled / destroyed by Chu | 722 – 481 BCE / 517 BCE / 249 BCE (another Shiji chapter implies c. 255 BCE) | `cnh-156` |
| Song: Duke Xiang / the assembly / the Hong battle / the peace covenant / title of king / destroyed | 650 – 637 BCE / 641 BCE / 638 BCE / 546 BCE / 318 BCE / 286 BCE | `cnh-157` |
| Yue: at war with Wu / overthrown by Chu | 496 – 473 BCE / between c. 334 and 306 BCE (disputed; not a fixed 333) | `cnh-158` |
| covenants: the peace covenant / the Houma and Wenxian tablets | 546 BCE / 5th century BCE (one study: c. 442 – 424 BCE for some) | `cnh-160` |
| Spring and Autumn warfare | c. 770 – 476 BCE | `cnh-161` |
| the partition of Jin: divided / recognised / last duke ousted | 453 BCE / 403 BCE / 376 BCE (another Shiji chapter still moves a ruler of Jin later) | `cnh-162` |
| the Warring States: openings in use | c. 475 / 481 / 453 / 403 – 221 BCE | Falkenhausen 2006 (`cnh-163`) |
| Han, Zhao, Wei recognised / the Tian of Qi / the seven stand out / Qin conquers the other six | 403 BCE / 386 BCE / by about 300 BCE / 230 – 221 BCE | `cnh-164` |
| Wei: Marquis Wen / King Hui's league / Maling / destroyed | c. 445 – 396 BCE (424 – 387 in the Shiji) / 356 BCE / 341 BCE / 225 BCE | Milburn 2016; Eno 2010 (`cnh-165`, `cnh-167`) |
| Shang Yang's reforms: court debate / first / second decrees | 359 BCE / usually 356 BCE / 350 BCE | `cnh-169` |
| Qin after Shang Yang / royal title / Shu taken | 338 – 221 BCE / 325 BCE / 316 BCE | `cnh-170` |
| Li Kui / Shang Yang | fl. c. 400 BCE (c. 455 – 395 or 391 are estimates) / born c. 390 (estimate), Lord of Shang 340, killed 338 BCE | `cnh-166`, `cnh-168` |
| Warring States warfare | c. 475 (or 453) – 221 BCE; cavalry is older than Zhao's dress order of 307 BCE | `cnh-171` |
| the crossbow: oldest trigger dug up / the Shiji's massed crossbows at Maling | c. 600 – 500 BCE (Qufu) / 341 BCE | `cnh-172` |
| mass infantry: Wu and Yue / in use / Changping | 506 – 476 BCE / 453 – 221 BCE / 260 BCE | `cnh-173` |
| Tianma-Qucun fragments, possibly accidental | c. 900 – 700 BCE, narrowed to c. 800 – 700 BCE | Han and Chen 2013, 169, fig. 1 and Liu and Wood 2025, §3.2 (`cnh-175`) |
| Annealing and the Warring States period | by c. 500 – 400 BCE, usual period 475 – 221 BCE | Liu and Wood 2025, §3.2 and Cartwright, “Warring States Period” (`cnh-175`) |
| coinage: the Guanzhuang mint / round coins / Qin's ban liang / after conquest | c. 640 – 550 BCE / from about 350 BCE / 336 BCE / 221 BCE | Zhao et al. 2021 (`cnh-176`) |
| cities: the period / Han takes Zheng's capital / Linzi sacked | 453 – 221 BCE / 375 BCE / 284 BCE | `cnh-177` |
| the alliances: joint attacks on Qin / unification (the league of 333 BCE is only the Shiji's story of Su Qin) | 318, 296 and 287 BCE / 221 BCE | Pines 2020 (`cnh-178`) |
| Zhang Yi: minister of Qin, died / Su Qin died | from 328, c. 309 BCE / 284 BCE (older books: d. 318) | Maspero; Pines 2020 (`cnh-179`) |
| Maling: the Shiji / the Bamboo Annals | 341 BCE / 343 BCE | `cnh-180` |
| Changping / Bai Qi: Ying taken, death | 260 BCE / 278, 257 BCE (birth year unknown) | `cnh-181`, `cnh-182` |
| the Jixia: founding / King Xuan's favour | unknown / 319 – 301 BCE | Weingarten 2015 (`cnh-183`) |
| the Four Lords: Mengchang's alliance / Handan saved / Chunshen killed | 298 BCE / 257 BCE / 238 BCE | `cnh-184` |
| the Zhanguo Ce: covers / compiled / restored by Zeng Gong | c. 453 – 221 BCE / after 26 BCE (Liu Xiang's lifetime is not the date) / 11th century | Pines 2020; Kim 2019 (`cnh-185`) |
| Qu Yuan: usual dates / King Huai's death in Qin | c. 340 – 278 BCE (modern estimates; no source before the Han) / 296 BCE | Zikpi 2014; Williams (`cnh-186`) |
| the Li Sao / the first Chuci / Wang Yi's edition | c. 300 BCE if by Qu Yuan / 1st century BCE, probably by Liu Xiang (his lifetime is not the date) / 2nd century CE | Zikpi 2014, 2018 (`cnh-187`) |
| the conquest of the six states (Han 230, Zhao 228, Wei 225, Chu 223, Yan 222, Qi 221) | 230 – 221 BCE | Chavannes (`cnh-188`) |
| the end of the Zhou: West Zhou and King Nan / East Zhou | 256 BCE / 249 BCE (250 in Chavannes is a conversion, not a rival date) | Falkenhausen 2006 (`cnh-190`) |
| the Qin dynasty: Ziying's surrender (one event, late 207 by the Western calendar, usually counted as 206) / the revolt | 221 – 206 BCE (some count to 207) / 209 BCE | Major and Cook 2017 (`cnh-191`) |
| Qin Shi Huang: life / king / emperor; books burned / scholars killed | 259 – 210 BCE / 247 / 221 BCE; 213 / 212 BCE | `cnh-192` |
| Li Si: life / chancellor | c. 280 (estimate) – 208 BCE / after 221, by 213 BCE (214 is Giles's alone) | `cnh-195` |
| the unification / the title huangdi in use | 221 BCE / 221 BCE – 1912 | `cnh-193`, `cnh-194` |
| fengjian abolished / small towns merged into counties in Qin (counties are older, in Chu) / pint measure / second edict | 221 BCE / 350 BCE / 344 BCE / 209 BCE | `cnh-196`, `cnh-197`, `cnh-198` |
| the script ordered uniform | 221 BCE | `cnh-199` |
| Qin law: the Yuelu cases / empire-wide / the Shuihudi tomb | 246 – 222 BCE / 221 – 206 BCE / 217 BCE | `cnh-200` |

## Western Han, Xin, Eastern Han and Three Kingdoms (the third hundred)

Filled batch by batch from `cnh-201` (B21 on). The earlier snapshots of the third hundred's individuals
(`cnh-206`, `210`, `215`, `216`, `220`, `223`, `226`, `228`, `229`, `237`, `240`, `246`, `254`, `257`, `259`, `261`–`263`,
`265`, `269`–`272`, `274`, `278`, `280`, `281`, `285`, `286`, `289`, `292`, `294`) are pinned below to their lines as they
stood on main on 2026-11-12 (the years only; ages, days and months left out), and are not rows of this table.

| event | the collection says | source |
|---|---|---|
| the fall of the Qin: the revolt / the surrender / also dated | 209 BCE / 206 BCE / 207 BCE | `cnh-212`, as `cnh-191` |
| Emperor Gaozu of Han | b. 256 (Huangfu Mi) or c. 247 BCE; King of Han 206, emperor 202–195 BCE | Shiji ch. 8 commentary; Major & Cook 198–201 (`cnh-216`) |
| the Lingqu canal | ordered for the invasion of 214 BCE (Korolkov) / finished 214 BCE (Major and Cook) / begun 218 BCE (Yan and Li) | `cnh-204`, `cnh-191` |
| Sima Qian | born c. 145 or 135 BCE; grand astrologer 108 or 107 BCE; castrated c. 98 BCE; death unknown, perhaps c. 86 BCE | Theobald; Utah; Chavannes 1895, xxiv, xl, xliv; Shiji 130 (`cnh-240`) |
| the Four Commanderies / Xuantu / two abolished / Xuantu moved / the Lelang register / Daifang / Lelang lost | 108 BCE / 107 BCE / 82 BCE / 75 BCE / 45 BCE / 204 CE / 313 or 314 CE | *Hanshu* chaps. 6, 7, 28B, 95; Park Jun-hyeong; Lee (`cnh-233`) |
| Wang Mang as acting emperor / the throne taken | early 6 CE – January 9 CE / 9 CE | the *Hanshu* chap. 99; de Crespigny; Major and Cook (`cnh-247`) |
| wangtian decreed / sales allowed again | 9 CE / 12 CE | the *Hanshu* chaps. 24, 99; Wilbur 1943 (`cnh-248`, `cnh-129`) |
| the wuzhu first issued / abolished / issued again / replaced | 118 BCE / 9 CE / 40 CE / 621 CE | the *Hanshu* chaps. 6, 24; the British Museum; Lacouperie (`cnh-249`) |
| Book of Han | from 54 CE, mostly done by c. 80, continued after 92 | Theobald; de Crespigny 2006, 65 (`cnh-260`) |
| Inspectors appointed / governors / inspectors / governors / inspectors / some governors | 106 / 7 / 5 / 1 BCE / 42 / 188 CE | *Hanshu* chaps. 10 and 19; de Crespigny 1981, 5–21 (`cnh-243`) |
| Dong Zhuo | seizes the court Sept. 189; Chancellor of State Nov. 189; court moved and Luoyang burned spring 190; Grand Preceptor 191; killed 22 May 192 | To Establish Peace; Bielenstein 1976, 89 (`cnh-270`) |
| the Shuihudi texts: buried / found | c. 217 BCE / 1975 | Harkness; Liang Ting (`cnh-201`) |
| the burning of the books / the killing of the scholars | 213 BCE / 212 BCE (the *Shiji*’s; doubted) | the *Shiji* chaps. 6, 118, 121; Major and Cook 187–88; Li Kaiyuan (`cnh-202`) |
| the imperial highways / the Straight Road | 220 BCE / ordered 212 BCE, used 210 BCE though “not finished” | the *Shiji* chaps. 6 and 88 (`cnh-203`) |
| the Lingqu canal | ordered for the invasion of 214 BCE (Korolkov) / finished 214 BCE (Major and Cook) / begun 218 BCE (Yan and Li) | `cnh-204`, `cnh-191` |
| the conquest of the south | 220 – 214 BCE (de Crespigny) / begun 221 BCE (Yan and Li) / the mountains crossed 214 BCE (Korolkov); commanderies 214 BCE | `cnh-205` |
| Meng Tian: neishi / Ordos campaign / wall begun / death | 221 BCE / 215 BCE / 214 BCE / after the emperor’s death in 210 BCE (year not given by the Shiji; 210 or 209 in modern works) | Shiji 6, 87, 88, 110; Pulleyblank 1999; Li et al. 2025 (`cnh-206`) |
| Qin’s state wall / Meng Tian’s campaign / the imperial wall | after 272 BCE, under King Zhaoxiang / 215 BCE / begun 214 BCE | Li Xingyi et al. 2025; Li Zehao et al. 2025; Shiji 6, 88, 110 (`cnh-207`) |
| the mausoleum begun / the burial | 247 BCE (Major & Cook; Quinn et al.) or 246 BCE (Zhao et al.; Ma et al.) / 210 BCE | `cnh-208` |
| the Terracotta Army made / found | late 3rd century BCE, probably near the end of the tomb project (to 210 BCE) / 1974 | Yang et al. 2025; Hu et al. 2022; Sun 2009 (`cnh-209`) |
| Xu Fu sent to sea / the great fish / the landing in Japan first written down | 219 BCE / 210 BCE / 955 CE (Yichu) | Shiji 6 and 118 (Chavannes); Wu 2014 (`cnh-210`) |
| Shaqiu plot | 210 BCE, seventh month (summer) | Shiji 6, 87 (`cnh-211`) |
| Revolt of Chen Sheng | 209 BCE | Shiji 48; Eno (`cnh-212`) |
| Han dynasty | 206 (or 202) BCE – 220 CE, Xin 9–23 CE | Eno 4.4 p. 1; Major & Cook pp. 197, 232 (`cnh-213`) |
| Battle of Pengcheng | 205 BCE | Page p. 38 (`cnh-214`) |
| Xiang Yu born | c. 232 BCE (233 by plain subtraction) | Shiji 7; Nánai p. 7 (`cnh-215`) |
| Feast at Hong Gate | 206 BCE (12th month: 11 Jan–9 Feb, Chavannes) | Chavannes 355; Shiji ch. 7, 8, 55, 95 (`cnh-217`) |
| Battle of Gaixia | 202 BCE, early in the year | Eno 4.3, 3; Major & Cook 199 has ‘at the end of 202’ (`cnh-218`) |
| Han founding settlement | 202 BCE; allied kings replaced by 195 BCE, except Changsha | Major & Cook 200–201; Loewe (`cnh-219`) |
| Empress Lü | regent 188–180 BCE; d. 180 BCE; birth unknown | Major & Cook 200, 203 (`cnh-220`) |
| Rule of Wen and Jing: Wen / harvest tax halved, dropped / maiming ended / Jing / tax restored at 1/30 | 180 – 157 BCE / 168, 167 BCE / 167 BCE / 157 – 141 BCE / 156 BCE (Hanshu 5; the treatise in Hanshu 24 implies 155) | Hanshu 4, 5, 23, 24; Major and Cook 206; Ma 2024 (`cnh-221`) |
| Rebellion of the Seven States / kingdoms divided under Wen / the edict letting kings divide their lands | 154 BCE (first to third months; Zhao held out later) / 164 BCE / 127 BCE | Shiji 11, 57, 106; Kamada 1962 (`cnh-222`) |
| Han–Xiongnu wars: Mayi / first four columns / Ordos / Hexi / the desert / a chanyu submits | 133 BCE / 129 BCE / 127 BCE / 121 BCE / 119 BCE / 51 BCE | Major and Cook; Shiji 108, 110, 111; Hanshu 6; Wang 2015 (`cnh-224`) |
| Xiongnu: Modu / a chanyu submits / the split / the northern state broken | 209 BCE / 51 BCE / winter of 48 – 49 CE / 89 – 92 CE | Major and Cook 2017; de Crespigny 2004 (`cnh-225`; Major and Cook have 51 CE for the split) |
| Heqin with the Xiongnu | first treaty 198 BCE; broken off 133 BCE after Mayi; Wang Zhaojun 33 BCE | Wang 2015; Markley 2021; Shiji 110 (`cnh-227`) |
| Huo Qubing | first campaign and marquis 123 BCE at 18; Gansu 121 BCE; Langjuxu 119 BCE; died 117 BCE | Shiji 111; Theobald (`cnh-228`) |
| Zhang Qian | first mission c. 138–126 BCE (139 in some; return 125 in Major and Cook); second 119–115 BCE; died c. 114 BCE | Yang 2013; Wang 2015; Theobald (`cnh-229`) |
| Emperor Wu: life / reign / professors of the classics / Nanyue / Chosŏn / the witch-hunt | 156 – 87 BCE / 141 – 87 BCE / 136 BCE / 111 BCE / 108 BCE / 91 BCE | Hanshu 6; Theobald; Major and Cook (`cnh-223`) |
| Hexi Corridor won / the four commanderies | 121 BCE / 121 and 111 BCE in the Hanshu's annals, 104, 101 and 88 BCE in its geography chapter, Jiuquan first in chap. 96A | *Hanshu* (`cnh-231`) |
| Nanyue founded / a vassal / annexed | 203 BCE (93 years and five kings before 111; other books give 204 or 207) / 196 BCE / 111 BCE | the *Shiji*, chap. 113; Korolkov (`cnh-232`) |
| the salt and iron monopoly / drinks / the debate / suspended | 119 BCE (Major and Cook; Chien, salt) or 117 BCE (Wagner; Liu and Wood) / 98 BCE / 81 BCE / 44–41 BCE | (`cnh-234`) |
| the Salt and Iron debate / the book / Sang Hongyang executed | 81 BCE / 74–49 BCE (Emperor Xuan) / 80 BCE | *Hanshu* chaps. 7, 24B, 66; Wagner (`cnh-235`) |
| Modu Chanyu | reigned 209–174 BCE; Pingcheng 200 BCE; treaty 198 BCE | Theobald; Markley 2021; Wang 2015 (`cnh-226`) |
| Equable transport: first offices; empire-wide | 115 BCE; 110 BCE | Schefold 2017, 3; Tanrıkut 2023, 183; Shiji 30 (`cnh-236`) |
| Dong Zhongshu | c. 179–104 BCE or c. 195–115 BCE (also c. 198–107); memorials 140, 134 or 124 BCE, disputed | Buljan 2020, 3; Major and Cook 2017, 208; Liu 2024, 97–98; Eno 2010, 13 (`cnh-237`) |
| ‘Supremacy of Confucianism’ | Five Classics posts 136 BCE; official pupils 124 BCE; the ‘victory’ itself disputed (after 91–87 BCE, or under Emperor Cheng) | Hanshu 6 and 88; Major and Cook 2017, 207; van Ess 2022; Liu 2024 (`cnh-238`) |
| Taixue | official pupils 124 BCE; rebuilt at Luoyang 29 CE; restored 131 CE; ‘30,000 students’ claimed under Emperor Huan (r. 146–168 CE) | Hanshu 6, 88; de Crespigny 2006, 57–58, and 2008, 35–38; Zhao Lu 2013, 197–99 (`cnh-239`) |
| *Shiji* written | c. 100 BCE (Yang: about 94 BCE) | Major and Cook 2017; Yang (`cnh-241`) |
| Silk Road | first Han mission c. 138–126 BCE; regular caravans from about 115 BCE; name in print 1838, defined 1877 | Major and Cook; Mertens 2019 (`cnh-230`) |
| Weiyang Palace built | c. 200 – 198 BCE | *Hanshu* chap. 1 (200); *Shiji* chap. 8 (told under 199, finished 198) (`cnh-242`) |
| Consort clans: Lü / Huo / Wang / Liang / He | 188–180 BCE / to 66 BCE / to 9 CE / to 159 CE / to 189 CE | Major and Cook 2017, 232–56; Theobald (`cnh-244`) |
| Xin dynasty | 9 – 23 CE (some print 8) | Major and Cook 2017, 236–44; *Hanshu* chap. 99 (`cnh-245`) |
| Wang Mang: born / regent for Emperor Ping / emperor of the Xin / killed | 45 BCE / 1 BCE / 9 CE / October 23 CE | the *Hanshu* chap. 99; Wilbur 1943; Major and Cook (`cnh-246`) |
| the Yellow River: flood and split / breach and new northern channel / its great flood by the Sanyangzhuang excavators / Wang Jing’s works | soon after 2 CE / 11 CE / c. 14 – 17 CE / 69 – 70 CE | Major and Cook; the *Hanshu* chap. 99; Kidder and Liu; Ma et al. (`cnh-250`) |
| the Red Eyebrows rise / rout Lian Dan / enthrone Liu Penzi and take Chang’an / surrender | 18 CE / 22 CE / 25 CE / early 27 CE | the *Hou Hanshu* 11 and 1; Theobald; Major & Cook 243–50 (`cnh-251`) |
| Kunyang | summer 23 CE (the sixth month) | *Hanshu* 99C; *Hou Hanshu* 1; de Crespigny (`cnh-252`) |
| Eastern (Later) Han | 25–220 CE; court moved to Chang’an 190 CE | Major & Cook 249–57; de Crespigny (`cnh-253`) |
| Emperor Guangwu (Liu Xiu) | b. 5 BCE; r. 25–57 CE; academy 29; civil war won 36 | Li 2026; de Crespigny 2006, 57; *Hou Hanshu* 1 (`cnh-254`) |
| Chengjia (Gongsun Shu) | king 24, emperor 25, fell late 36 CE | *Hou Hanshu* 13; Major & Cook 250; Farmer 2020 (`cnh-255`) |
| Ban Zhao | c. 45 – c. 117 CE, both estimated; 92 Ban Gu’s death | Theobald; *Hou Hanshu* 84 gives only ‘over 70’ (`cnh-261`) |
| Cai Lun | paper reported 105; marquis 114; d. 121 CE; birth unrecorded | *Hou Hanshu* 78; Theobald 2016 (`cnh-262`) |
| Zhang Heng | 78–139 CE; seismoscope 132; Longxi earthquake 134 (one study; formerly 138) | *Hou Hanshu* 59; Hsiao and Yan 2009; Feng and Yu 2006 (`cnh-263`) |
| Liang Ji | General-in-Chief 141; Emperor Zhi d. 146; suicide 9 September 159 CE | de Crespigny, *Huan and Ling*, xxiv, 23–31; *Hou Hanshu* 34 (`cnh-265`) |
| *Xiaolian* recommendations | 134 BCE begun; 92 CE one per 200,000 people a year; 132 CE tests and age 40 | *Hanshu* 6; *Hou Hanshu* 37 and 61; de Crespigny 2008, 15–17 (`cnh-264`) |
| Luoyang, Eastern Han capital | 25–190 CE; rebuilt as Wei capital 220 | Bielenstein 1976, 5, 89; UNESCO dossier 431 (`cnh-256`) |
| Ban Chao | 32–102 CE; in the west 73–102; protector general 91; Gan Ying 97 | Hou Hanshu 47; de Crespigny 2025, 8–13, 21 (`cnh-257`) |
| Protectorate of the Western Regions | 60 or 59 BCE–c. 16 CE; 74–75; 91–107 CE | Hanshu 96A; Yu 2004, 8, 97; de Crespigny 2025, 6–13 (`cnh-258`) |
| Ban Gu | 32–92 CE; White Tiger Hall 79; inscription 89 | Hou Hanshu 40; de Crespigny 2003, 13–15 (`cnh-259`) |
| the Partisan Prohibitions: the first arrests / renewed / widened / lifted | winter 166–167 CE / 169 CE / 176 CE / 5 April 184 CE | de Crespigny 2024, 6–17 (`cnh-266`) |
| White Horse Temple | by tradition 68 CE; early dated mention 289 CE; story of the dream no earlier than the late 3rd or 4th century CE | Shmushko 2023; Duan 2023, 48; Chu sanzang ji ji 7 (`cnh-267`) |
| the Yellow Turban Rebellion breaks out / Guangzong / Wan stormed / a late band kills the king of Ji'nan | second month (March) 184 CE / tenth month 184 / 11 January 185 / 24 November 207 | Emperor Huan and Emperor Ling 349–71; To Establish Peace 362 (`cnh-268`) |
| Zhang Jue | no birth date recorded; active over ten years before 184; d. 184 CE | Hou Hanshu 71; Emperor Huan and Emperor Ling 346–65 (`cnh-269`) |
| Yuan Shao: leader of the alliance / General-in-Chief / death | early 190 / offered late 196, conferred third month 197 / 28 June 202 CE (birth unknown) | *Zizhi tongjian* 59–64 with de Crespigny’s notes; *Hou Hanshu* 9 (`cnh-271`) |
| Emperor Xian: born / enthroned / abdicated / died | 181 / 28 September 189 / late 220 (25 November or 11 December) / 21 April 234 CE | *Zizhi tongjian* with de Crespigny’s notes; *Hou Hanshu* 9 (`cnh-272`) |
| Three Kingdoms: start / third emperor / Shu falls / Jin founded / Wu falls | 220 / 23 June 229 / 263 / 4 February 266 / 280 CE | de Crespigny 1991, 17–18, 23, 35 (`cnh-273`) |
| Cao Cao: born / Chancellor / Duke / King / died | 155 / 208 / fifth month 213 / fifth month 216 / 15 March 220 CE | *Zizhi tongjian* 65–69 with de Crespigny’s notes; *Sanguozhi* 1 (`cnh-274`) |
| Guandu | eighth to tenth month of 200 CE at the camps; Wuchao burned in the tenth month | *Zizhi tongjian* 63; *Sanguozhi* 1, 6 (`cnh-275`) |
| the Battle of Red Cliffs | winter 208–209 CE (probably about the end of 208) | de Crespigny, *Generals of the South*, 215–16 (`cnh-276`) |
| Cao Wei: founded / Sima coup / conquers Shu Han / ends | 11 December 220 / early 249 / winter 263 / 4 February 266 (often given as 265) | de Crespigny 1991, 12, 23, 34–35 (`cnh-277`) |
| Cao Pi: born / heir / emperor / died | winter 187 / 217 / 11 December 220 / 29 June 226 CE | *Sanguozhi* 2; de Crespigny 1991, 11–12, 32 (`cnh-278`) |
| Shu Han: Chengdu taken / founded / Zhuge Liang dies / surrenders | 214 / 15 May 221 / 234 / winter 263 CE | de Crespigny 1991, 12, 21–23 (`cnh-279`) |
| Liu Bei: born / takes Chengdu / emperor / defeated at Yiling / died | 161 / summer 214 / 15 May 221 / summer 222 / June 223 CE | *Sanguozhi* 32; de Crespigny 1991, 12–13, 21–22 (`cnh-280`) |
| Guan Yu | captured and kills Yan Liang 200; Fan 219; death in the 12th month of Jian’an 24, so 219 or early 220; rank of emperor c. 1615 (cnh-039: 1614 or 1615) | Generals of the South 312–20; To Establish Peace 554; FitzHerbert 190 (`cnh-286`) |
| tuntian | first under Emperor Wu (r. 141–87 BCE), outposts 101 BCE; Zhao Chongguo 61 BCE; Cao Cao 196; turned into ordinary districts 264, confirmed 266 | EAH 1: 25–27, EAH 2: 146; Theobald; Sheng et al. 2020 (`cnh-287`) |
| Nine-rank system | set up c. 220 under Cao Pi, credited to Chen Qun, earlier roots under Cao Cao; abolished under the Sui and Tang | EAH 1: 27–29; Theobald (`cnh-288`) |
| Sima Yi | 179–251; staff of Cao Cao 208; regent 226; Meng Da 228; Liaodong 238; feigned illness 247; coup 249; grandson founds Jin 266 | EAH 1: 32–34; Jin shu 1 (`cnh-289`) |
| Records of the Three Kingdoms | Chen Shou 233 – c. 297 or 300; written after 280 (Huayang guozhi); Pei Songzhi’s commentary ordered 428, presented 429 | Generals of the South 416–23 (`cnh-290`) |
| Zhuge Liang | 181 – 234 CE; joins Liu Bei 207; mission to Sun Quan 208; regent 223 – 234; south subdued 225; five campaigns 228 – 234 | Tillman 2002, 60; de Crespigny 1991, 22; Sanguozhi 35 (`cnh-281`) |
| Longzhong Plan | 207 CE (Jian'an 12); Yi won 214; Jing lost 219 | To Establish Peace 363–66; de Crespigny 1991, 12, 22 (`cnh-282`) |
| Zhuge Liang's Northern Expeditions | spring 228, winter 228, 229, 231, 234 CE (five); at Hanzhong 227; Wudu and Yinping 229; death autumn 234 | Sanguozhi 35; Tillman 2002, 60 (`cnh-283`) |
| Eastern Wu | King of Wu 221; independent autumn 222; emperor 23 June 229; capital to Jianye autumn 229; fleet to Yizhou 230; surrender spring 280 | Generals of the South 334, 352, 365, 372; de Crespigny 1991, 18 (`cnh-284`) |
| Sun Quan | 182 – 252 CE; succeeds 200; Red Cliffs 208; takes Jing 219; King of Wu 221; independent 222; emperor 23 June 229; heir deposed 250 | Generals of the South 168, 334, 352, 372 (`cnh-285`) |
| Romance of the Three Kingdoms | story 184 – 280 CE; preface 1494; earliest known edition 1522; Mao version 17th century (printing of early 1680) | Ge 2015, 34–38; West (`cnh-291`) |
| Sun Hao | 242 – 283/284 CE; r. 264 – 280; Jiaozhi retaken 271; surrender 280 | Sanguozhi 48; de Crespigny 1991, 17–18 (`cnh-292`) |
| Jin dynasty | early 266 (often 265) – 420 CE; Wu conquered 280; Luoyang fell 311, Chang'an 316; Eastern Jin 317 – 420 | de Crespigny 1991, 143–46, 160–61; Chaussende 2019 (`cnh-293`) |
| Emperor Wu of Jin | 236 – 290 CE; accession 8 February 266; law code 268; conquest of Wu 280; died 16 May 290 | Strange 2008, 62; de Crespigny 1991, 143–53 (`cnh-294`) |
| Conquest of Wu by Jin | orders in the 11th month of 279; Sun Hao's surrender in the 3rd month of 280 (1 May 280) | Jinshu 3; de Crespigny 1991, 145–46 (`cnh-295`) |
| zhantian proclaimed / replaced by the equal-field system | 280 CE / 485 CE | Theobald; the *Jinshu* 26 (`cnh-296`) |
| the War of the Eight Princes / Sima Lun's usurpation / Zhao Qi's list | 291 – 306 CE / 301 CE / 300 – 306 CE | de Crespigny 1991, 152–56; Theobald (`cnh-297`) |
| the great families leading / largely gone | c. 220 – 589 CE / by 907 CE | Yang 2020, 132–35; Wen, Wang and Hout 2024 (`cnh-298`) |
| qingtan flourished / He Yan and Wang Bi died | c. 240 – 420 CE / 249 CE | de Crespigny 1991 I, 33–34; Chan (`cnh-299`) |
| the Seven Sages lived / Ji Kang executed / first named as a group | 205 – 305 CE / 262 or 263 CE / 4th century CE | Chan; Chamness 2018, 13–20 (`cnh-300`) |

## Sixteen Kingdoms to the Tang (the fourth hundred)

Filled batch by batch from `cnh-301` (B31 on), and rebuilt card by card in the combined audit of December 2026
(`docs/full-audits/cnh-301-400.md`). **No line of this hundred is protected any more**: the individuals' cards are pinned
below like the others, to the years that a source opened for the audit prints.

| event | the collection says | source |
|---|---|---|
| the Disaster of Yongjia: Luoyang fell / Emperor Huai killed | 13 July 311 CE / 313 CE | de Crespigny 1991, 160; the *Jinshu* 5; Theobald (`cnh-301`) |
| Emperor Min of Jin: born / reigned / surrendered / killed | 300 CE / 313 – 316 CE / December 316 / February 318 (often 317) | de Crespigny 1991, 160; Holmgren 1982, 87; the *Jinshu* 5 (`cnh-302`) |
| the Sixteen Kingdoms / the Battle of Fei River / the north reunited | 304 – 439 CE / 383 CE / 439 CE | Cheng 2018, 1; Theobald; Holcombe 2019 (`cnh-303`) |
| the Five Barbarians: removal urged / states founded | 280 and 299 CE / 304 – 439 CE | de Crespigny 1991, 159; Theobald (`cnh-304`) |
| Han-Zhao: founded / imperial title / renamed Zhao / ended | 304 CE / 308 CE / 319 CE / 329 CE | Theobald; Xiao et al. 2025, 15–21; de Crespigny 1991, 159–60 (`cnh-305`) |
| Wang Xizhi | c. 303–361, or 307–365 (321–379 only in 19th-century works); Orchid Pavilion 353; left office 355 | Shin 2025, 95; Ng 2013, 2; Nylan and Hahn 2022, 89n6 (`cnh-319`) |
| Tao Yuanming | 365 (usual; 352 also argued)–427; magistrate of Pengze, left in the 11th month of 405 (December) | Chen 2014, 36, 40, 111; Tähtinen 2023 (`cnh-320`) |
| Gu Kaizhi’s dates | often given as c. 344–406 CE; others 345–406, 345–407, 345–411; the Jinshu gives only age 62 | Łakomska 107; Zhong; Hu 168; Zürcher 132 (`cnh-321`) |
| the Chen: founded / its founder's death / fell | 16 November 557 CE / 559 CE / 589 CE | Strange 2008, 207; Theobald; the *Chen shu* 6 (`cnh-329`) |
| the Northern Wei: founded / the emperor's title / the north united / the capital moved / split | 386 CE / 24 January 399 CE / 439 CE / 493 – 495 CE / 534 CE | Liu 2018, 37–40, 61; Theobald (`cnh-330`) |
| The Tuoba: names, shrine and surname | first in dated Chinese records 275; Prince of Dai 315; Dai conquered 376; state revived 386; Gaxian shrine 443 (inscription found 1980); surname Yuan 496 | Theobald, “Tuoba”; Liu 2018, 32–40; Tseng 2012, 237–40 (`cnh-331`) |
| Equal-field system | decreed 485; three heads and tax per couple 486; imposed at Turfan after 640; given up with the two-tax reform of 780 | Theobald, “juntianzhi”; Wei shu 110; Hansen and Rong 2013, 283, 286 (`cnh-332`) |
| Emperor Xiaowen | born 467; reigned 471–499; regent Feng died 490; decided on Luoyang 493, court settled there 495; surname Yuan 496; crown prince deposed early 497; died 499 | Wei shu 7; Liu 2018, 40, 58–61; Theobald, “Northern Wei Dynasty” (`cnh-333`) |
| Pingcheng | southern capital of Dai 313; Northern Wei capital 398–494; outer city planned 406; Bright Hall ordered 486; site = Datong | Tseng 2012, 45, 59–60; Liu 2018, 57–61; Wei shu 2; Holmgren 1982, 63 (`cnh-334`) |
| Yungang Grottoes | ban on Buddhism 446–452; Tanyao's five caves from about 460; court left 494; carving to about 524; World Heritage 2001 | Knauer 1983; Zhang et al. 2026; UNESCO 1039; Wei shu 114 (`cnh-335`) |
| the Longmen Grottoes: begun / the Binyang caves / the great Buddha finished | c. 493 – 494 CE / 500 – 523 CE / 675 or 676 CE | ICOMOS 2000, 66–67; Zhang 2025; the Weishu 114; Tseng 2012, 236 (`cnh-336`) |
| the Six Garrisons: the revolt / the garrisons made provinces | 523 – 529 CE (the Woye rising 524 in the Weishu) / 524 CE | Theobald; the Weishu 9 (`cnh-337`) |
| the Eastern Wei: ruled / Gao Huan died / Northern Qi founded | 534 – 550 CE / 547 CE / 550 CE | Theobald; the Weishu 12 (`cnh-338`) |
| the Northern Zhou: ruled / Emperor Wu / the ban on Buddhism and Daoism / the Qi conquered | 557 – 581 CE / 560 – 578 CE / 574 CE / 577 CE | Theobald; Palumbo 2017, 142–43; the Zhoushu 6 (`cnh-339`) |
| the fubing: the six armies / soldiers' families put on farmers' registers / paid guards proposed | 542 CE / 590 CE / 722 CE | Theobald; Graff 2017, 244–47 (`cnh-340`) |
| Shen Yue: born / <i>Book of Song</i> ordered / presented / died | 441 / 487 / early 488 (Yongming 6, second month) / 513 CE | Wu 2022, 11; Liu 2018, 105; Songshu 100; Liangshu 13 (`cnh-341`) |
| <i>Wen Xuan</i>: compiled / Li Shan’s commentary | c. 520 – 531 CE, probably the middle 520s / 658 CE | LoC; Jeong 2019, 1; Cheang 2014, 317–21; Theobald (`cnh-342`) |
| Sui dynasty: ruled / reunited China / history completed | 581 – 618 CE / 589 CE / 636 CE | McGeary; Theobald; Wright 1979 (`cnh-343`) |
| Emperor Wen of Sui: born / reigned / Chen conquered | 541 (at Tongzhou, not Chang’an) / 581 – 604 CE / 589 CE | Wei 2023, 164; Theobald; Suishu 2 (`cnh-344`) |
| the Sui conquest of Chen / Later Liang taken / Jiankang taken and levelled | 588 – 589 CE / 587 CE / 589 CE | Suishu 2; McGeary; Holcombe 2017; Theobald (`cnh-345`) |
| the Kaihuang Code issued | 581 CE | Sui shu 1, 25; Johnson 24 (`cnh-346`) |
| the Kaihuang Code revised to 500 articles | 583 CE (third year of Kaihuang; month not given) | Sui shu 25 (`cnh-346`) |
| the Sui central departments set up | from 581 CE | Sui shu 28 (`cnh-347`) |
| ministries divided between two vice directors; revenue ministry renamed | 583 CE | Sui shu 28; Enomoto 7 (`cnh-347`) |
| the jinshi examination introduced | 605–607 CE, disputed; some date the system from 622 | Wang and Yang sec. 2.2.4 (`cnh-348`) |
| the examinations abolished | 1905 | Theobald; O’Sullivan and Cheng (`cnh-348`) |
| the mingjing abolished | 1071 | Theobald, examination (`cnh-348`) |
| Emperor Yang born / reigned / killed | 569 / 604–618 / 618 CE | Xiong 9; Yang 3; Sui shu 4 (`cnh-349`) |
| Yang Guang made heir | 600 CE, eleventh month (Xiong 25), so probably December | Xiong 25 (`cnh-349`) |
| Emperor Yang leaves for Jiangdu | 616 CE | Sui shu 4 (`cnh-349`) |
| his tomb found at Yangzhou | March 2013 | Li et al. (`cnh-349`) |
| the Han Canal dug | 486 BCE | Theobald, yunhe (`cnh-350`) |
| the Shanyang Canal | 587 CE | Theobald, yunhe (`cnh-350`) |
| the Tongji, Yongji and Jiangnan canals | 605 / 608 / by 610 CE | Sui shu 3; Lee (`cnh-350`) |
| the Yuan route Beijing–Hangzhou | Jizhou Canal begun 1276, main work 1283–1293 (Tonghui Canal 1291) | Huang et al.; Theobald (`cnh-350`) |
| World Heritage | 2014 | UNESCO (`cnh-350`) |
| the Goguryeo–Sui War: the four invasions / the Salsu rout | 598, 612, 613 and 614 CE / 612 CE; 305,000 sent and 2,700 returned are the Suishu’s figures | Yang 2023, 5; Xiong 2006, 21; the Suishu 4, 61 (`cnh-351`) |
| the Sui walls: first work / repairs / the great levy / the later levy | 581 CE / 586 and 587 CE / 607 CE / 608 CE (585 for Cui Zhongfang’s wall is not in the Suishu) | the Suishu 1, 3, 60; McGeary 2022 (`cnh-352`) |
| the Wagang army: the Xingluo granary taken / routed by Wang Shichong | spring 617 CE / 9th month of 618 CE; Li Mi killed soon after (his dates given as 582–619) | the Jiu Tangshu 53; Yang 2023, 7 (`cnh-353`) |
| Yuwen Huaji: the Jiangdu coup / emperor of Xu / killed | April 618 CE / late 618 CE / early 619 CE; no exact day; birth unknown | Yang 2023, 6–7; the Suishu 85 (`cnh-354`) |
| the Tang dynasty / Zhou interruption / An Lushan rebellion / Huang Chao | 618 – 907 CE / 690 – 705 CE / 755 – 763 CE / 875 – 884 CE | Theobald, tang-event; Yang 2023 (Late Tang), 1–5 (`cnh-355`) |
| Emperor Gaozu of Tang (Li Yuan) | b. 566; rebelled at Taiyuan 617; r. 618–626; d. 635 | Wechsler, Cambridge History of China 3; Yin 2022, 28 (`cnh-356`) |
| Emperor Taizong of Tang (Li Shimin) | b. 599 (McMullen; Old Book of Tang) or 600 (Wechsler); r. 626–649; title Celestial Khagan 630; d. 649 | McMullen 2013, 299; Wechsler, Cambridge History of China 3; Yang 2023, 1 (`cnh-357`) |
| Xuanwu Gate Incident | 626 (4th day of the 6th month, Wude 9); Gaozu abdicates about two months later | Ngo 2024, 16; Luo 2025, 48 (`cnh-358`) |
| Zhenguan era | 627–649; Eastern Turks destroyed 630; Zhenguan code issued 637 (1st month of Zhenguan 11); Zhenguan zhengyao dated 729 | McMullen 2013, 299, 303; Jiu Tang shu 3 (`cnh-359`) |
| Tang Code | revision ordered 627; Zhenguan code issued 637 (Old Book) or 639 (Theobald); Yonghui code 651; commentary decreed 652, issued 653; 502 articles in 12 sections | Theobald, Tanglü shuyi; Ho 2015, 146; Jiu Tang shu 50 (`cnh-360`) |
| Tang land statute | 624, restated 719 and 737; system abandoned 780 | Ikeda 1964, English summary; Theobald juntianzhi (`cnh-361`) |
| Zuyongdiao rates | 624; replaced 780; in Turfan 640 to 755 | Theobald; Jiu Tang shu 48; Hansen and Rong 2013, 283 (`cnh-362`) |
| Zhengshitang renamed Secretariat-Chancellery | 723 (Kaiyuan 11), on Zhang Yue's proposal | Tongdian 21; Zizhi tongjian 212 (`cnh-363`) |
| Hall moved to the Secretariat by Pei Yan | 680s; Tongdian “Yongchun 3, 7th month”, Zizhi tongjian 203 the last month of Hongdao 1 (January 684), Hu Sanxing's note Yongchun 1 (682) | as named (`cnh-363`) |
| Covered-text test (tiejing) | 680; six right in ten required from 681 | Wong 1979, 28; Tongdian 15 (`cnh-364`) |
| Mingjing abolished | 1071 | Theobald, mingjing (`cnh-364`) |
| Battle of Yinshan | 630 (Zhenguan 4, 2nd month); Jieli reached Chang’an in the 3rd month | Zizhi tongjian 193 (`cnh-365`) |
| Anxi Protectorate | founded 640 near Turpan; at Kucha late 640s to 650 and from 658; to Tibet after 670; retaken 692; envoys 781; Jiu Tang shu fall 787; last news c. 791 CE | Stein 1907, 59–65; Jiu Tang shu 40 (`cnh-366`) |
| Sui–Tang Chang'an | ordered 582, occupied 583, curfew system, abandoned and dismantled 904, renamed Xi'an 1369 | Xiong 1988, 2, 279–80; Hsueh 2016, 112 (`cnh-367`) |
| West Market, Chang'an | planned 582, in use until 904; Wang Ya executed there 835 | Xiong 1988, 127, 144–45 (`cnh-368`) |
| Shi Jun (Wirkak), sabao of Liangzhou | appointed probably 539, died 579, buried 580 CE | Dien 2009, 42–45; Sims-Williams 2021 (`cnh-369`) |
| An Jia, sabao | died 579 CE | Dien 2009, 44 (`cnh-369`) |
| Sogdian Whirl dancers at the Tang court | tribute in 718, 719, 727 and 729 CE; tomb painting 745 | Beauchamp 2009, 38–39 (`cnh-370`) |
| Wu Zetian | born 624 (most scholars; 623 and 625 in other histories); empress 655; emperor 690 – 705; died December 705 | Kong 2025, 68, 328–29 (`cnh-371`) |
| Wu Zhou dynasty | 690 – 705; Bright Hall completed 688, burnt and rebuilt | Kong 2025, 280, 314; Wang 2024, 1–2 (`cnh-372`) |
| Emperor Xuanzong | born 685; reigned 712 – 756; died 762 | Beauchamp 2009, 35; Twitchett 1979, 333 (`cnh-373`) |
| Kaiyuan era | 713 – 741; registers of 726: 7,069,565 households, 41,419,712 people | Jiu Tang shu 8 (`cnh-374`) |
| Yang Guifei | born 719 (usually given); guifei 745; killed at Mawei 756 | Beauchamp 2009, 35; Cao and Dong 2026, 21 (`cnh-375`) |
| the Battle of Talas | 751 CE (summer; July by Barthold); 30,000 on the Tang side is the Zizhi tongjian’s figure | Yang 2023, 5; Vieira Pinto 2019, 260; Barthold 1928, 195 (`cnh-376`) |
| An Lushan: born / rebelled / emperor of Yan / killed | c. 703 CE / December 755 CE / early 756 CE / early 757 CE | Pulleyblank 1989; Theobald; the Jiu Tang shu 200A (`cnh-377`) |
| the An Lushan Rebellion: fought / Chang’an lost / retaken / the registers of 754 and 764 | 755 – 763 CE / 756 CE / 757 CE / 52,880,488 and over 16.9 million registered people | Theobald; the Zizhi tongjian 217, 223 (`cnh-378`) |
| the three provinces of Hebei: formed / war with the court / submission | 763 CE / 781 – 785 CE / 819 CE | Theobald; O’Byrne 1982, 154, 267, 270; the Jiu Tang shu 141 (`cnh-379`) |
| the jiedushi: first regular post / ten frontier commands / best troops taken by the Song | 710 or 711 CE / by 742 CE / 965 CE | O’Byrne 1982, 48, 320–21; Theobald; Graff 2017, 247 (`cnh-380`) |
| Li Bai: birth, court, death | 701; Hanlin Academy 742–744; ordination 744; death 762 | Chen 2025; Qin 2026; Ha Jin 2019 (`cnh-391`) |
| Du Fu: birth, court, death | 712; Reminder 757, Huazhou 758; leaves office 759; dies autumn–winter 770 | Hsieh 2025, chronology (`cnh-392`) |
| Bai Juyi: birth, banishment, death | 772; examination 800; Jiangzhou 815; works in Japan 838; death 846 (Old Book of Tang: 847) | Renditions; Beauchamp 2009; Jiu Tang shu 166 (`cnh-393`) |
| Han Yu: birth, relic protest, death | 768; jinshi 792; memorial 819; recall 820; death in the 12th month of 824 | Manley 1986 (`cnh-394`) |
| Huang Chao rebellion | 875–884; Huang leads from 878; Guangzhou 879; Chang’an January 881 to spring 883; death summer 884 | Graff 2017; Chaffee 2018; Theobald 2017; Xiong 1988 (`cnh-395`) |
| Zhu Wen: born / made governor at Bianzhou / emperor / killed at Luoyang | 852 / 883 / 907 / 912 CE | the <i>Xin Wudai shi</i> 1–2; Lorge 2017 (`cnh-396`) |
| the eunuchs of Chang’an killed / Emperor Zhaozong moved and murdered | early 903 / 904 CE | the <i>Xin Wudai shi</i> 1; Lorge 2017 (`cnh-396`) |
| the Five Dynasties / the Song founded / the Northern Han, last of the Ten Kingdoms, falls | 907 – 960 / 960 / 979 CE | Standen; Li, He and Ji 2024 (`cnh-397`) |
| the Later Liang: founded / Weibo goes over to Jin / Kaifeng taken | 907 / 915 / 923 CE | Theobald; Tsang 1997, 44, 52 (`cnh-398`) |
| the Later Tang: founded / Former Shu overrun / Li Cunxu killed / Li Siyuan’s reign / overthrown | 923 / 925 / 926 / 926 – 933 / 936 CE | Barenghi 2017, 6–12; Tsang 1997, 52–57 (`cnh-399`) |
| the Sixteen Prefectures: promised / handed over / two retaken by the Later Zhou / Song attacks fail | 936 / 938 / 959 / 979 and 986 CE | Barenghi 2014, 168; the <i>Liao shi</i> 4; Tsang 1997; Chen 2026 (`cnh-400`) |
| the two-tax system adopted; first collections above all revenue of the previous year | 780 CE | Theobald, “liangshuifa”; O’Byrne 1982, 256 (`cnh-381`) |
| Yang Yan: born / chief minister / Liu Yan put to death / banished and ordered to die | 727 CE / 779–781 CE / 780 CE / late 781 CE (10th month) | O’Byrne 1982, 256–57; Old Book of Tang 118 (`cnh-382`) |
| Liu Yan: born / first salt commissioner / eastern sector / put to death | 715 or 716 CE / 760 CE / 765–779 CE / 780 CE (7th month) | Chien 2004, 8–9; Hino 1963, 26–27; New Book of Tang 149 (`cnh-383`) |
| Tibetan Empire: conventional span / Chang’an held / treaty oaths / pillar | c. 618–842 CE / 763 CE / 821 and 822 CE / 823 CE | Zou et al. 2024; Li 1956, 4–7 (`cnh-384`) |
| Uyghur Khaganate: founded / helped retake the capitals / Manichaeism / destroyed | 744 CE / 757 and 762 CE / 762–763 CE / 840 CE | Theobald; Mackerras 2004, 94–97; Gezer 2026, 77 (`cnh-385`) |
| Nanzhao: united / broke with the Tang / beat the Tang / back to the Tang / held Annan / fell | 738 / 750 / 751 / 794 / 863 – 866 / 902 CE | Theobald; Evans 235; Lu 2025, 666–67 (`cnh-386`) |
| the Famen relic: returned by the empress / Han Yu’s protest / refound / last procession / crypt sealed / crypt found | 662 / 819 / 871 / 873 / 874 CE / 1987 | Barrett 2001, 16; Humble; Wu 2025; Jiu Tang shu 19A; Tan 2021; Wang 1989, 127 (`cnh-387`) |
| Xuanzang: born / left / returned / died | c. 602 (also c. 600, 596) / 629 (also 627) / 645 / 664 CE | Keyworth 2020, 259; Chen 2026; Sen 2006, 28–29 (`cnh-388`) |
| the Huichang persecution: began / Manichaeans struck / height and edict / ended | 842 / 843 / 845 / 846 CE | McRae 2003, 104; Xiong 1988, 241; Jiu Tang shu 18A (`cnh-389`) |
| regulated verse: Yongming roots / the poets credited | 483 – 493 CE / Shen Quanqi c. 656 – 715 and Song Zhiwen 656 – 712 CE; no year is given for the form itself | Wu 2022, 11, 40 (`cnh-390`) |
| the Later Zhao: founded / imperial title / capital at Ye / last Shi ruler killed | 319 CE / 330 CE / from 335 CE / 351 CE | Theobald; He 2013, 4; the Jinshu 107 (`cnh-306`) |
| the Former Yan: kingdom / empire / Luoyang taken / conquered | 337 CE / 352 or 353 CE / 365 CE / 370 CE | Balogh 2021, 149–56; Theobald; Holmgren 1982, 70 (`cnh-307`) |
| the Former Qin: founded / Fu Jian’s reign / the whole north / Fei River / ended | 351 CE / 357 – 385 CE / from 376 CE / 383 CE / 394 CE | Theobald; Pan 2025, 352; Balogh 2021, 141, 156 (`cnh-308`) |
| Fu Jian: born / reign / killed | 338 CE / 357 – 385 CE / 385 CE | Liu 2018, 90; Pan 2025, 352; the Jinshu 113–14 (`cnh-309`) |
| the Battle of Fei River / Fu Jian killed | 383 CE / 385 CE | Theobald; the Jinshu 114 (`cnh-310`) |
| the lodged commanderies: land reform / white registers ended / migrants | 364 CE / 413 CE / about 900,000 by 479 CE (an estimate) | Theobald (qiaozhou, jin-event); Guo et al. 2025 (`cnh-311`) |
| Fotudeng reaches Luoyang / dies at Ye | 310 CE / 349 CE (12th month of Yonghe 4, 348); birth unknown | Huijiao, juan 9; Zürcher 2007, 181 (`cnh-312`) |
| the Eastern Jin / Sima Rui king and emperor / Fei River | 317 – 420 CE / 317 and 318 CE / 383 CE | de Crespigny 1991, 160; Zürcher 2007, 84–86; Jinshu 6 (`cnh-313`) |
| Jiankang: fortified as Jianye / renamed / capital / levelled | 212 CE / 313 CE / 317 – 589 CE / 589 CE | de Crespigny 2018, 249–50; Liu 2018, 86–87; Suishu 31 (`cnh-314`) |
| the Xie: Xie An / leading the court / Fei River / Xie Lingyun | 320 – 385 CE / 373 – 385 CE / 383 CE / 385 – 433 CE | Theobald; Zürcher 2007, 86, 112; Wang 2021; Huang 2010 (`cnh-315`) |
| Wang Dao | 276–339; Sima Rui prince of Jin 317, emperor 318; regent with Yu Liang for Emperor Cheng from 325; no exact day | Theobald, “Wang Dao”; Liu 2018, 42, 86 (`cnh-316`) |
| Zu Ti | 266–321; south after Luoyang fell, 311; appeal to Sima Rui 313 (Zizhi tongjian's date); died at Yongqiu | Theobald, “Zu Ti”, “Huan Wen”; Strange 2008, 97n88 (`cnh-317`) |
| Huan Wen | 312–373; inspector of Jingzhou 345; Cheng-Han 346–347; Chang’an 354; Luoyang 356 (lost 365); Fangtou 369; deposed Sima Yi in the 11th month of the Chinese year 371 (January 372) | Theobald, “Huan Wen”; Balogh 2021, 151, 154; Liu 2018, 42 (`cnh-318`) |
| Liu Yu born | 363 CE at Jingkou; family of Pengcheng | Theobald, Song Wudi; Tian ms 28 (`cnh-322`) |
| Emperor An and Emperor Gong of Jin killed | early 419; 421 (13 November in Zürcher) | Zürcher 158; Theobald (`cnh-322`) |
| Start of the Northern and Southern dynasties | south from 420; north from 386 or 439 | Theobald, Beichao and Nanchao; Tian ms 8 (`cnh-323`) |
| Northern Wei splits | 534 | Theobald, Beichao (`cnh-323`) |
| Northern Wei army reaches the Yangtze at Guabu | campaign from autumn 450; at Guabu 1 February 451 | Strange 132 (`cnh-324`) |
| Emperor Wen of the Liu Song murdered | 453 (Theobald’s dynasty page says 454) | Song shu 5 (`cnh-324`) |
| Tang Yuzhi’s revolt | 486 (4th Yongming year), in Fuyang, Tonglu and Qiantang | Nan Qi shu 3 (`cnh-325`) |
| First city wall of Jiankang | ordered after New Year’s Day 480 | Tian ms 48–49 (`cnh-325`) |
| the Liang / its founder's reign | 502 – 557 CE / 502 – 549 CE | Theobald; Liu 2018, 45–46; Strange 2008, 207 (Chen Baxian's accession 16 November 557) (`cnh-326`) |
| Emperor Wu of Liang | 464 – 549 CE; reigned 502 – 549 CE; bodhisattva vows 519; gave himself to Tongtai Monastery 527, 529, 546 and 547 | Theobald; De Rauw 2008, 151; Cho 2025 (`cnh-327`) |
| the Hou Jing rebellion: began / Jiankang fell / the Han title / ended | 27 September 548 CE / 24 April 549 CE / the 11th month of 551, about New Year 552 CE / 552 CE | Strange 2008, 207, 256; Theobald; the *Zizhi tongjian*'s day converted (`cnh-328`) |

## Five Dynasties to the Yuan (the fifth hundred)

Filled batch by batch from `cnh-401` (B41 on) and rewritten by the audit of December 2026
(`docs/full-audits/cnh-401-500.md`). The individuals' lines of this hundred are no longer protected: every year below, the
rulers' reigns included, rests on a page that was opened, and exact days stay off a card unless a page prints them.

| event | the collection says | source |
|---|---|---|
| Shi Jingtang: born / reigned / died | 892 / 936 – 942 / 942 CE | Barenghi 2014, 138; Tsang 1997, 57; Theobald (`cnh-401`) |
| the Khitan take Kaifeng from the Later Jin | 947 CE | Dugdale 2019, 18 (`cnh-401`, `cnh-414`) |
| the Later Zhou: founded / Gaoping / two prefectures won back / ended | 951 / 954 / 959 / 960 CE | Tsang 1997, 60–61; Li, He and Ji 2024 (`cnh-402`) |
| Guo Wei, founder of the Later Zhou, dies | 954 CE (Theobald's event page prints 953) | Lorge 2017, 284; the Xin Wudai shi 11 (`cnh-402`) |
| Chai Rong: born / reigned / the Southern Tang cedes 14 prefectures | 921 / 954 – 959 / 958 CE | Tsang 1997, 60–61; the Xin Wudai shi 12 (`cnh-403`) |
| the Former Shu: Wang Jian takes Chengdu / founded / Wang Jian dies / ended | 891 / 907 / 918 / 925 CE | Theobald; Davis 2016, 211–12 (`cnh-404`) |
| Wuyue: Qian Liu king of Yue / king of Wuyue / the seawall at Hangzhou / given up to the Song | 902 / 907 / 910 / 978 CE | Theobald; the Xin Wudai shi 67; Li et al. 2024 (`cnh-405`) |
| the Southern Tang: founded / its capital falls | 937 / winter of 975 – 976 CE (Theobald prints 975 and 976; the Song shi's day is 1 January 976 by computation, printed on no card) | the Song shi 3; Theobald (`cnh-406`) |
| Li Yu: born / reigned / died | 937 / 961 – winter of 975 – 976 / 978 CE (no day: the sources' days differ) | Theobald; the Song shi 478 (`cnh-407`) |
| Yue ware: Shangyu the main centre / Shanglin Lake | 25 – 589 / 618 CE – 1127; decline around the 11th century | Hirzel and Chen 2026, 795; Krahl 2010, 186 (`cnh-408`) |
| Feng Dao / the Nine Classics cut and printed | 882 – 954 CE / 932 – 953 CE | Davis 2014, 28; Carter 1925, 50–52 (`cnh-409`) |
| the Northern Han / Taizu's siege / the surrender | 951 – 979 CE / 969 CE / 979 CE, at Jinyang near modern Taiyuan | Theobald; Tsang 1997, 74, 89 (`cnh-410`) |
| the Liao: Abaoji khan / emperor / Shangjing begun / the name Liao / ended | 907 / 916 / 918 / c. 938 CE (sources differ: 926, 937, 938, 947) / 1125 | Miao 2023; Dugdale 2019, 14–22; Crossley 2024 (`cnh-411`) |
| the Khitan first recorded | under 388 CE, in the Wei shu | Dugdale 2019, 11 (`cnh-412`) |
| Abaoji: born / commander / Bohai conquered / died | 872 / 903 / 926 / 926 CE (no day) | Dugdale 2019, 13–15; Liu 2023 (`cnh-413`) |
| the Bureau of Military Affairs: the Liao adopt it / it ends | 947 CE / 1368 | the Liao shi 47; Theobald (`cnh-414`) |
| the Khitan scripts: large / small / suppressed | 920 / c. 925 CE / 1191 | the Liao shi 2; West et al. 2016; Róna-Tas 2026 (`cnh-415`) |
| the Battle of Gaoliang River / the next great Song attack | 979 CE / 986 CE | Chen 2026; the Liao shi 9 (`cnh-416`) |
| the Chanyuan Treaty sworn / the payments raised | January 1005 (the 12th month of a Chinese year that began in 1004) / 1042 | Smith 2025, 112; Wareham 2023, 113; Tsang 1997, 120, 230 (`cnh-417`) |
| the Fogong pagoda | 1056, by a Ming gazetteer (begun; some modern studies say finished) | Architectura Sinica; Wang et al. 2024 (`cnh-418`) |
| the Alliance Conducted at Sea: first Song envoy / terms / Yanjing handed over | 1118 / 1120 / 1123 | Wang 2000, 22–27; the Song shi 22 (`cnh-419`) |
| Emperor Tianzuo of Liao: born / reigned / died | 1075 / 1101 – 1125 / probably 1128 (from his age in the Liao shi 30, which names no year) | Garcia 2012; Dugdale 2019, 22 (`cnh-420`) |
| the Song / the north lost / the Northern Han taken | 960 – 1279 CE / 1127 / 979 CE | Lorge 2017, 270; Li, He and Ji 2024 (`cnh-421`) |
| the inventions table: government paper money / movable type / the compass at sea / the fire lance | 1023–24 / between 1041 and 1048 / 1119 / 1132 | Horesh 2012; Asian Art Museum; Columbia; Andrade (`cnh-421`) |
| Emperor Taizu of Song: born / reigned | 927 / 960 – 976 CE (no days) | Li Yang 2004; the Song shi 1 (`cnh-422`) |
| Jingnan / Later Shu / Southern Han / Southern Tang taken | 963 / 965 / 971 / 975 CE (the capital in the winter of 975 – 976) | Li, He and Ji 2024 (`cnh-422`) |
| Shi Shouxin: born / sent to Yunzhou / punished / died | 928 / 961 / 979 / 984 CE; the "wine banquet" is a disputed story (Li Tao puts it in 961, the Song shi in the early Qiande years) | CBDB; the Song shi 250; Li Yang 2004, 28, 150 (`cnh-423`) |
| Emperor Renzong: born / reigned / the regency ends | 1010 / 1022 – 1063 / 1033 | McGrath 2009; Li Yang 2004, 160 (`cnh-424`) |
| peace between the Song and the Western Xia | 1044 (the last month of the Chinese year, which may run into January 1045) | Canary 2017, 13; Smith 2025 (`cnh-424`) |
| Kaifeng the Song capital / the Jin court moves there / the great flood | 960 CE – 1127 / 1214 / 1642 | Masini et al. 2017; Storozum et al. 2020 (`cnh-425`) |
| the Qingli Reforms proposed / abandoned | 1043 / 1045 | Canary 2017, 14; Smith 2025, 117 (`cnh-426`) |
| the palace examination made regular / nobody failed / abolished | 973 CE / from 1057 / 1905 | the Song shi 155; Theobald (`cnh-427`) |
| Ouyang Xiu: born / to Yiling / to Chuzhou / died | 1007 / 1036 / 1045 / 1072 (no days) | Strassberg 1994, 160–62; Zhang 2019, 67–70 (`cnh-428`) |
| Di Qing: born / beats Nong Zhigao / commissioner / died | 1008 / early 1053 / 1053 – 1056 / 1057 | the Song shi 12 and 290; Tsang 1997, 317–20 (`cnh-429`) |
| Wang Anshi: born / the long memorial / leads the reforms / died | 1021 / 1058 (or 1059) / 1069 – 1076, chief councillor from the winter of 1070 – 71 to 1074 and 1075 – 76 / 1086 (no days) | Strassberg 1994, 174–76; the Song shi 327 (`cnh-430`) |
| the New Policies begun / repealed / revived | 1069 / 1085 – 1086 / from 1094; crop loans 1069, hired service 1071, market law 1072 | de Pee 2022, 219–24; Strange 2014, 679–81 (`cnh-431`) |
| Sima Guang: born / at Luoyang / chief minister / died | 17 November 1019 / 1071 – 1085 / 1086 / 11 October 1086 (the days are printed) | Strange 2014, 664–81 (`cnh-432`) |
| the Zizhi Tongjian ordered / named / completed / first printed | 1066 / 1067 / 1084 (presented on 1 January 1085, by the Chinese year still 1084) / 1086 | de Crespigny, viii–xi; Strange 2014, 676 (`cnh-433`) |
| Cai Jing: born / chief councillor / the blacklist of 309 names / died | 1047 (some print 1046) / from 1102, four times / 1104 / 1126 | the Song shi 472; De Weerdt et al. 2020 (`cnh-434`) |
| the Dongjing Meng Hua Lu's preface | New Year's Eve of the Chinese year 1147, early in 1148 | its preface; de Pee 2022, 9 (`cnh-435`) |
| the jiaozi: limited to 16 houses / the state office / renamed qianyin | 1005 / 12 January 1024 Julian (wuwu, month 11 of Tiansheng 1, mostly 1023) / 1107 | Horesh 2012, 70–72; the Song shi 9 and 181 (`cnh-436`) |
| Xuzhou: Xiang Yu's capital / the flood / Su Shi's memorial on iron / coal found | 206 BCE / 1077 / 1078 / January 1079 | Major and Cook 2017, 199; de Pee 2022, 178; Wagner 2001 (`cnh-437`) |
| the Quanzhou ship / Franklin's letter / the UNESCO listing | c. 1277 / 1785 / 2010 | Green 1997; Kimura 2011 (`cnh-438`) |
| Bi Sheng's clay type / Zhou Bida prints with clay type | 1041 – 1048 / 1193; Bi Sheng's own dates uncertain (990 – 1051 in some modern works) | Shen Kuo in Wang et al. 2020; Huang Kuan-chung (`cnh-439`) |
| the Kaibao Canon ordered / completed | 971 (or 972) CE / 983 CE | Wu Jiang 2021; Theobald (`cnh-440`) |
| Su Shi: born / arrested / at Huangzhou / the Red Cliff pieces / died | January 1037 (the twelfth month of the Chinese year 1036) / 1079 / 1080 – 1084 (not 1086) / 1082 / 1101 | Yang 2015, 11, 68; Strassberg 1994, 183–88 (`cnh-441`) |
| Li Qingzhao: born / married / moved south / died | 1084 / 1101 / 1127 / c. 1155; the Afterword is 1132 or 1134 in the copies, so the card dates it not; the second marriage of 1132 is agreed by the Song sources and was denied only under the Qing | Egan 2019 (`cnh-442`) |
| the Qingming scroll painted / Zhang Zhu's note / the Qing version | 12th century, probably by Zhang Zeduan, by the date of the first note (the city is usually taken to be Kaifeng) / day after the Qingming Festival in 1186 / 1736 | Hansen 1996, pp. 1–5, the Palace Museum and Columbia (`cnh-443`) |
| Guo Xi: born / Early Spring / died | c. 1000 – 1023 / 1072 / c. 1090 | Ma 2020, 73 (`cnh-444`) |
| Emperor Huizong: born / reigned / captive / died | 1082 / 1100 – 1126 (he gave up the throne in January 1126, the last month of the Chinese year 1125) / 1127 / 1135 | Levine 2009; the Song shi 22 (`cnh-445`) |
| the Jingkang incident: first siege / Kaifeng fell / the emperors led north | early 1126 / 9 January 1127 / spring 1127 | Hsu 2000, 124; Wang 2000, 29–32 (`cnh-446`) |
| the Battle of Huangtiandang | 1130; over 40 days, 48 by the Song shi | Wang 2000, 121–31 (`cnh-447`) |
| Emperor Gaozong of Song: born / reigned / settled at Hangzhou / died | 1107 / 1127 – 1162 / 1138 / 1187 | Tao 2009; De Weerdt 2007, 405; the Song shi 32 (`cnh-448`) |
| West Lake: Bai Juyi's dredging / the Su Causeway / the Ten Scenes / World Heritage | 9th century / 1090 / 13th century / 2011 | ICOMOS 2011, 140–44 (`cnh-449`) |
| Yue Fei: born / Yancheng / died / cleared | 1103 / 1140 / early 1142 (the end of the Chinese year 1141, so many works print 1141) / 1162 | Du 2024, 24–32; the Song shi 365 (`cnh-450`) |
| Qin Hui: born / back in the south / chief councillor again / died | c. 1090 / 1130 / 1138 – 1155 / 1155; his title taken in 1206, restored in 1208 | the Song shi 473; Hsu 2000 (`cnh-451`) |
| the Treaty of Shaoxing agreed / completed / broken / renewed | 1141 / 1142 / 1161 / 1165 (some works print 1164); a first peace of the winter of 1138–39 failed | Hsu 2000, 269–72; Schneider 2011, 383 (`cnh-452`) |
| the Battle of Caishi | late 1161; a small clash that later accounts enlarged | Qiu 2026 (`cnh-453`) |
| the huizi issued by the state / small notes / permanent / 329 million strings | Ordered in 1160, issued in 1160 or 1161 / 1163 / 1168 / early 1230s (1231 in Theobald, 1232 in the Song shi) | Theobald dates government issues to 1160, von Glahn 2025 p. 11 to 1161. The Song shi 181 dates the order to Shaoxing 30 and mentions the office the next year (`cnh-454`) |
| Quanzhou a prefecture seat / named / trade office / World Heritage | 700 CE / 711 CE / 1087 / 2021 | the city's government; ICOMOS 2020 (`cnh-455`) |
| Guan ware, northern kiln and Hangzhou production | Ye Zhi places the northern kiln in the Zhenghe era, which began in 1111. The change to Chonghe came in the eleventh lunar month of 1118. Southern Song court 1127 – 1279, capital at Hangzhou from 1138. The V&A vase type dates from the mid-12th century. | Ye Zhi in Tao Zongyi 29, [Song shi 21](https://zh.wikisource.org/wiki/宋史/卷021), Theobald, Cartwright, the Met and V&A C.25-1935 (`cnh-456`) |
| Jian ware fired | from the Tang to the Yuan, mostly under the Song | Tao et al. 2022 (`cnh-457`) |
| the Mengliang lu's preface | mid-autumn of a jiaxu year: probably 1274, 1334 also suggested | Duan 2014, 18–19 (`cnh-458`) |
| Zhu Xi: born / White Deer Grotto / commentaries settled / died | 18 October 1130 / from 1179 / by 1189 / 23 April 1200 (days printed by Wittenborn) | Wittenborn 1979, 10–12; Liu 2014, 279–80 (`cnh-459`) |
| Neo-Confucianism: the ban / the temple / the examinations | c. 1196 – 1202 / 1241 / 1313 – 1905 | De Weerdt 2020; Dai 2012; Berthrong (`cnh-460`) |
| the Battle of Tangdao | November 1161 (16 November by conversion of the Song shi 32) | Miller 2020, 122–23; the Song shi 370 (`cnh-461`) |
| the fire lance first recorded / used by the Jurchen Jin / the oldest securely dated gun | 1132 (De'an) / 1233 / 1298 | Andrade 2022; the Jin shi 116 (`cnh-462`) |
| the siege of Xiangyang / Fancheng fell / Xiangyang surrendered | 1268 – 1273 / January 1273 / March 1273 | Kaziev 2024, 324–26; Rhode 2020 (`cnh-463`) |
| the Battle of Yamen | March 1279, off Yashan (often printed Yaishan); 19 March in the Song shi, 20 March in the Yuan shi | Wright 2015, 73–75 (`cnh-464`) |
| the Western Xia founded / peace with the Song / conquered | 1038 / 1044 / 1227 | Shi 2021; Smith 2025 (`cnh-465`) |
| the Tanguts join the Tang / Tuoba Sigong rewarded / the last dated writing | c. 630 CE / 883 CE / 1502 | Shi 2021, 13–16; Ma 2027 (`cnh-466`) |
| Li Yuanhao: born / in power / emperor / murdered | 1003 / 1032 / 1038 / 1048 (his son or his brother-in-law: accounts differ) | Smith 2025; Theobald (`cnh-467`) |
| the Tangut script / the Pearl in the Palm / the last dated use | 1036 (not 1037) / 1190 / 1502 | Arakawa 2023, 64; Dmitriev 2026 (`cnh-468`) |
| the Tangut canon translated / its blocks carved | 1038 – 1090 / 1293 – 1302, at Hangzhou | Xie 2025; Hua 2016, 171–82 (`cnh-469`) |
| the Battle of Haoshuichuan | spring 1041 (the second Chinese month: March, not February) | Tsang 1997, 225–33 (`cnh-470`) |
| Khara-Khoto taken / the Yuan circuit seat / Kozlov's digs | 1226 / 1286 / 1908 – 1909 (Stein came in 1914); the Ming took it in 1372, or 1374 by another account | Kovalev and Erdenebaatar 2021, 48; Zorin and Sizova 2019 (`cnh-471`) |
| the Mongol conquest of the Western Xia / the capital besieged | 1205 – 1227 / 1209 and 1227; the sources differ on whether Genghis Khan (d. August 1227) died before the surrender | Drobyshev 2021; Shi 2021 (`cnh-472`) |
| the Jurchen Jin / Zhongdu / Kaifeng / Caizhou | 1115 – 1234 by the usual date, 1117 by one study / 1153 / 1214 / early 1234 | Schneider 2011; Qiu 2023 (`cnh-473`) |
| the Jurchen renamed Manchu | 1635 | Sun 2017 (`cnh-474`) |
| Wanyan Aguda: born / rebelled / reigned | 1068 / 1114 / 1115 – 1123 | Garcia 2012; the Jin shi 2 (`cnh-475`) |
| the Battle of Hubudagang | late 1115 (30 December by conversion); one study holds that the armies never met | Garcia 2012, 235–39 (`cnh-476`) |
| Da Qi founded / moved to Kaifeng / abolished | 1130 / 1132 / 1137 | Wang 2000; the Jin shi 77 (`cnh-477`) |
| the meng'an mouke: sizes fixed / the count of 202 and 1,878 | 1114 / the 1180s | the Jin shi 44 (`cnh-478`) |
| the Jurchen large script / the small script / the last monument | 1119 / 1138 / 1413 | West 2023; Zaytsev and West 2025 (`cnh-479`) |
| Emperor Shizong of Jin: born / reigned / peace / the examination / the dress ban | 1123 / 1161 – 1189 / 1165 / 1173 / 1188 | Schneider 2011, 382–95 (`cnh-480`) |
| Jiaochao, Jin treasury / Zhongtong order and first use / Zhiyuan reform / last reform announced | 27 June 1154 / 18 August and 23 November 1260 / 17 April 1287 / 17 December 1350 (printing recorded in 1351, Guan et al. date the issue to 1352) | Julian dates from Jin shi 5, dingmao in month 5, and Yuan shi 4, 14 and 42, bingzi in month 7, guichou in month 10, jiawu in month 3 and jisi in month 11. Compare Yuan shi 93 and 97 (`cnh-492`) |

cnh-481: 1211; 1212; 1215
cnh-482: 1233; 1234
cnh-483: 1271; 1279; 1368
cnh-484: 1189; 1190; 1218; 1230; 1243; 1244
cnh-485: 1215; 1260; 1271; 1279; 1294
cnh-486: 1236; 1265; 1276; 1295
cnh-487: 1267; 1272; 1368
cnh-488:
cnh-489: 1260; 1299
cnh-490: 1282; 1290
cnh-491: 1285; 1311; 1313; 1320
cnh-492: 1154; 1260; 1287; 1350
cnh-493: 1231; 1280; 1291; 1293; 1316
cnh-494: 1292; 1293
cnh-495: 1298
cnh-496: 1247; 1294; 1307; 1328
cnh-497: 1235; 1269; 1270; 1280
cnh-498: 100; 152; 400; 1330; 1615; 1616
cnh-499: 1300; 1498
cnh-500: 1351

## Ming to the early Republic (the sixth hundred)

Filled batch by batch from `cnh-501` (B51 on) and rewritten by the audit of December 2026
(`docs/full-audits/cnh-501-600.md`). The individuals' lines of this hundred are no longer protected: every year below, the
rulers' reigns included, rests on a page that was opened, and exact days stay off a card unless a page prints them.
Dates already set elsewhere that this hundred must agree with: the Yuan driven north 1368 (`cnh-483`), Khanbaliq taken
1368 (`cnh-487`), the Grand Canal's northern rebuild 1276 – 1293 (`cnh-350`), the two-tax system superseded by the
single whip 1581 (`cnh-381`), the examinations ended 1905 (`cnh-348`, `cnh-427`).

| event | the collection says | source |
|---|---|---|
| the Red Turban Rebellions: the rising / the rebel Song state / ended | May 1351 / 1355 / 1368 | Dardess; Karaseva (`cnh-501`) |
| the Northern Yuan: from / the great defeat / its end (three definitions) | 1368 / 1388 / 1388, 1402 or 1635 | Theobald; Robinson; Taupier (`cnh-502`) |
| the Ming | 1368 – 1644 | the *Mingshi* (`cnh-503`) |
| the lijia: early versions / ordered everywhere | 1369 – 1370 / 1381 | Tsurumi; the *Mingshi* (`cnh-505`) |
| the Hu Weiyong case: Hu executed / Li Shanchang reached / closed with a pardon | 1380 / 1390 / 1393 | Hucker (`cnh-506`) |
| the Central Secretariat created / adopted by the Yuan / abolished | 220 – 226 CE / 1260 / 1380 | Theobald (`cnh-507`) |
| the Grand Secretariat formed / set up by the Qing / abolished | 1402 / 1658 / May 1911 | Theobald; Tsai; Brunnert and Hagelstrom (`cnh-508`) |
| the Jingnan campaign: began / Nanjing opened its gate | August 1399 / July 1402 | the *Mingshi*; Tsai (`cnh-509`) |
| Beijing: named Dadu / renamed / Ming capital (confirmed 1441) / capital again | 1272 / 1403 / 1421 / 1949 | Campbell; the *Mingshi* (`cnh-511`) |
| the Forbidden City ordered / finished / the court moved in / the museum | 1406 / 1420 / 1421 / 1925 | Campbell; the Palace Museum (`cnh-512`) |
| the Yongle Encyclopedia ordered / finished (sources differ) / recopied | 1403 / 1407 or 1408 / 1562 – 1567 | Li Zhengfen; Theobald; the Library of Congress (`cnh-513`) |
| the treasure voyages: the first order / the seventh fleet home | 11 July 1405 / 1433 | Wade's *Ming Shi-lu* (`cnh-515`) |
| the Tumu Crisis: the battle / the captive home / enthroned again | 1 September 1449 / 1450 / 1457 | İzbasar (`cnh-517`) |
| the Ming Great Wall: the first long wall / large-scale work / the hollow towers | 1437 / from 1466 / 1569 – 1571 | Yang, Zhang and Li (Theobald later) (`cnh-518`) |
| the wokou: the early wave on Korea / the worst raids on China | 1350 – 1419 / 1552 – 1557 | Peladan; Liu (`cnh-520`) |
| the haijin first ordered / the crackdown / partly lifted | 1371 / 1548 – 1550 / 1567 | the *Mingshi*; Zurndorfer (`cnh-521`) |
| the single whip first named / empire-wide | 1531 / 1581 | Theobald (`cnh-522`; agrees with `cnh-381`) |
| the silver tax commutation / the tael abolished as money | 1436 / 1933 | the *Mingshi*; Ma and Zhao (`cnh-523`) |
| Kraak ware first made (sources differ) / exports collapsed after | c. 1570 – 1580 / 1644 | the V&A; Canepa (`cnh-525`) |
| the Jesuits' first house / tolerated / banned in the provinces / the order dissolved | 1583 / 1692 / 1724 / 1773 | Dunne; Hu (`cnh-526`) |
| the Sanyan's three books | 1620 / 1624 / 1627 | Yang; Leggieri (`cnh-529`) |
| the Imjin War / renewed / ended | 1592 / 1597 / 1598 | Batts and Noordam (`cnh-530`) |
| the Donglin statutes / Yang Lian's impeachment / the purge | 1604 / 1624 / 1625 – 1626 | Theobald; Hucker (`cnh-531`) |
| the Qing named / Beijing taken / the abdication | 1636 / 6 June 1644 / 12 February 1912 | Fang; Theobald; Couling (`cnh-535`) |
| the banners: created / the Mongol and Chinese sets / abolished (two reckonings) | 1601 – 1615 / 1635 – 1642 / 1912 or the late 1920s | Porter; Theobald (1591 for the first four) (`cnh-537`) |
| the Southern Ming | 1644 – 1662 | Theobald; Zhang (`cnh-539`) |
| the queue first ordered / enforced / made optional | 1644 / 1645 / December 1911 | Unno-Yamazaki; Rhoads (`cnh-541`) |
| Yangzhou stormed / the killing ended | 20 May 1645 / 29 May 1645 | Hummel; Yin (`cnh-542`) |
| the Revolt of the Three Feudatories: began / ended | December 1673 / December 1681 | Hummel (`cnh-543`) |
| the Battle of Penghu | 10 – 16 July 1683 | Po; Platform (`cnh-544`) |
| the Treaty of Nerchinsk signed | 1689 (7 September; 27 August Old Style) | Hummel (`cnh-546`) |
| the Dzungars: the usual founding date / in central Tibet / destroyed (sources differ) | 1635 / 1717 – 1720 / 1757 or 1758 | Theobald; Shim; Pilkington (`cnh-547`) |
| the first resident ministers in Tibet (sources differ) / the reforms | 1727 or 1728 / 1751 and 1793 | Dabringhaus; Yu; the *Qingshi gao* (`cnh-548`) |
| the Grand Council's war office (sources differ) / named Junjichu / abolished | 1729, 1730 or 1733 / 1732 / 8 May 1911 | Theobald; Dai; the *Qingshi gao*; Brunnert and Hagelstrom (`cnh-550`) |
| the Siku Quanshu ordered / named / the first set / all seven sets | 1772 / 1773 / 1782 / 1787 | Hummel; Theobald (`cnh-552`) |
| literary inquisition: Su Shi banished / the Zhuang case / the peak | 1079 / 1661 – 1663 / 1735 – 1796 | Koyama; Tangyuenyong (`cnh-553`) |
| the Macartney embassy sailed / the audience | 26 September 1792 / 14 September 1793 | Harrison; Stevenson; Macartney (`cnh-556`) |
| the one-port rule / the regulations / ended | 1757 / 1760 / 1842 | Grant; Liu Yong (`cnh-557`) |
| the White Lotus Rebellion (the end: sources differ) | 1796 – 1804, or 1805 | He Hanwei on Dai; Theobald (`cnh-558`) |
| opium: the first edict / the Company's control / imports banned / a legal import | 1729 / 1773 / 1796 and 1800 / 1858 | Tu; Connelly; UNODC (`cnh-559`) |
| the First Opium War (some count from 1840) | 4 September 1839 – 29 August 1842 | Perdue; Theobald (`cnh-561`) |
| the Treaty of Nanking signed / the agreements that added consular courts | 29 August 1842 / 1843 | Mayers; Stern (`cnh-562`) |
| "unequal treaties": the slogan / all to be replaced / extraterritoriality given up | 1923 / 7 July 1928 / 11 January 1943 | Tse; FRUS; Ma (`cnh-563`) |
| the Taiping: began (sources differ) / Nanjing taken / Nanjing fell | 1850 or 1851 / 19 March 1853 / 19 July 1864 | Theobald; Têng (`cnh-564`) |
| Hong Xiuquan: born / Heavenly King / died | 1814 / 1851 / 1 June 1864 | Têng (1813 for the birth); Harrell-Washington (`cnh-565`) |
| the Nian: began (sources differ) / the alliance / ended | 1851 or 1853 / September 1855 / August 1868 | Theobald; Zhang; Orlandi et al. (`cnh-566`) |
| the Second Opium War / the palace burned | 8 October 1856 – 24 October 1860 / 18 – 19 October 1860 | Perdue and Sebring; Li; Morse (`cnh-567`) |
| the foreign office / the Fuzhou yard / the study mission / the fleet sunk | 1861 / 1866 / 1872 – 1881 / 1884 | Theobald (`cnh-568`) |
| Cixi's regencies / her death | 1861 – 1873, 1875 – 1889 and from 1898 / 15 November 1908 | Fang; Rhoads (`cnh-569`) |
| the First Sino-Japanese War: began / declared / ended | 25 July 1894 / 1 August 1894 / 17 April 1895 | JACAR; the treaty text (`cnh-570`) |
| the Hundred Days: the first decree / the coup (Hummel and Rhoads 22 September for the regency) / the executions | 11 June 1898 / 21 September 1898 / 28 September 1898 | Rhoads; Morse; Hummel (`cnh-571`) |
| the Boxers: began / the legations' siege / the protocol | 1899 / 20 June – 14 August 1900 / 7 September 1901 | Klein; Perdue and Sebring (`cnh-572`) |
| the late Qing reforms: the edict / the examinations ended / the assemblies / the cabinet | 29 January 1901 / 1905 / 1909 and 1910 / 8 May 1911 | Rhoads; Yeung (`cnh-573`) |
| the Xinhai Revolution: began / the Republic founded / the abdication | 10 October 1911 / 1 January 1912 / 12 February 1912 | Rhoads; Fung (`cnh-574`) |
| Puyi: reigned / left the palace / emperor of Manchukuo / died | 1908 – 12 February 1912 / 5 November 1924 / 1934 – 1945 / 17 October 1967 | Rhoads (`cnh-576`) |
| the Republic proclaimed / on Taiwan from / the government moved | 1 January 1912 / 1945 / December 1949 | FRUS; the Office of the Historian (`cnh-577`) |
| Yuan Shikai's presidency, to his death | 10 March 1912 – 6 June 1916 | McCord; Rhoads (`cnh-578`) |
| the Empire of China: the vote / accepted / its first day / cancelled | 11 December 1915 / 12 December 1915 / 1 January 1916 / 22 March 1916 | McCord; DiMarco; Rhoads (`cnh-579`) |
| the Warlord Era (a convention) / the clique wars | 1916 – 1928 / 1920, 1922 and 1924 | McCord; Portwood and Dunn (`cnh-580`) |
| the Beiyang government / recognised by the United States | 1912 – June 1928 / 2 May 1913 | Theobald; the Office of the Historian (`cnh-581`) |
| the Labour Corps sought / its first ship | from October 1916 / 18 January 1917 | the Commonwealth War Graves Commission (`cnh-582`) |
| the Twenty-One Demands presented / the ultimatum / accepted / the treaties | 18 January 1915 / 7 May 1915 / 9 May 1915 / 25 May 1915 | FRUS; Naraoka (`cnh-583`) |
| Qingdao taken / the Paris ruling / the treaty / handed back | November 1914 / 30 April 1919 / 4 February 1922 / December 1922 | the National Diet Library; FRUS (`cnh-584`) |
| May Fourth: began / the Shanghai strike / the dismissals / the treaty unsigned | 4 May 1919 / 5 June 1919 / 10 June 1919 / 28 June 1919 | Ouyang; Wu (`cnh-585`) |
| *New Youth*'s first issue / the literary reform / the label coined | September 1915 / January 1917 / summer 1919 | Li Yilu; Forster; Ciaudo (`cnh-586`) |
| Chen Duxiu led the party / was expelled | 1921 – 1927 / November 1929 | Chevrier; Durand (`cnh-587`) |
| the CCP's First Congress opened / closed (not firmly fixed) / its anniversary set | 23 July 1921 / about a week later / 1941 | Saich (`cnh-590`) |
| the First United Front: the joint statement / the party congress / the break | 26 January 1923 / January 1924 / April – July 1927 | Liu; Zhao; Smith (`cnh-591`) |
| Whampoa: its commandant named / opened / closed | 2 May 1924 / 16 June 1924 / 1929 | Lim; the Academy of Chinese Studies (`cnh-592`) |
| Chiang Kai-shek: head of the government on the mainland, with breaks / president on Taiwan to his death | 1928 – 1949 / March 1950 – 5 April 1975 | the Office of the President (`cnh-593`) |
| the Northern Expedition | 9 July 1926 – 29 December 1928 | Jordan (`cnh-594`) |
| the Shanghai coup | 12 April 1927 | Martin; Jordan (`cnh-595`) |
| the Nanjing decade (two countings) | 1927 – 1937, or 1928 – 1937 | Moazzin; Boecking; Ma (`cnh-596`) |
| the Nationalist government formed / at Nanjing / its five yuan by law / replaced | 1 July 1925 / 18 April 1927 / October 1928 / May 1948 | FRUS; Theobald; the party's chronology (`cnh-597`) |
| the Kuomintang founded / renamed / reorganised | August 1912 / October 1919 / January 1924 | the *Biographical Dictionary of Chinese Christianity*; Bowles; the party's chronology (`cnh-598`) |
| the treaty ports: the first treaty / the factory right / given up | 1842 / 1895 / 11 January 1943 | Nield; Debin Ma; Xiaohua Ma (`cnh-599`) |
| the International Settlement: first land rules / formed / occupied / handed over | 1845 / 1863 / December 1941 / August 1943 | Cong and Mégret; Zhao; Nield (`cnh-600`) |

## The Republic at war to Taiwan (the seventh hundred)

Filled batch by batch from `cnh-601` (B61 on). The earlier snapshots of the seventh hundred's individuals
(`cnh-605`, `608`, `615`, `616`, `648`, `674`, `677`, `678`) are pinned below to their lines as they stood on main on 2026-11-19
(the years only; ages, days and months left out), and are not rows of this table; `cnh-675` (the Gang of Four) names a group
and is audited as an ordinary card. Dates already set elsewhere that this hundred must agree with: the Republic's constitution
1 January 1947 and the government moved December 1949 (`cnh-577`), extraterritoriality given up 11 January 1943 (`cnh-563`,
`cnh-599`, `cnh-600`), the Nanjing decade 1927 – 1937 or 1928 – 1937 (`cnh-596`), the Northern Expedition ended 29 December 1928
(`cnh-594`), the Nationalist government's tutelage ended 25 December 1947 (`cnh-597`).

| event | the collection says | source |
|---|---|---|
| cotton mill (its data section) | First project: October 1878; First opened: 28 December 1889; By late 1926: 122 mills with 3,414,062 spindles; Main rivals: Japanese-owned mills, 2,485,352 spindles in 1936 | the card’s sources (`cnh-601`) |
| First Chinese cotton mill | approved October 1878, opened 28 December 1889, burned October 1893 | Wang 1994 (`cnh-601`) |
| Wuchang (Hubei) mill | running 1892 (Couling: opened 1890) | Wang 1994, table 3 (`cnh-601`) |
| Rural Reconstruction Movement (its data section) | Ding County: 1926, under James Yen; Zouping: 1931 – 1937, under Liang Shuming; At its height: Over 1,000 experiments in 1934, by official count; Broken by: Japan’s invasion of 1937 | the card’s sources (`cnh-602`) |
| Rural Reconstruction Movement | Ding County 1926; Zouping institute 1931, county autonomy 1933; broken by war 1937; Sichuan institute 1940 | Price 1934; Alitto and Tan 2021; Ou 2017; Paulston (`cnh-602`) |
| Diligent Work–Frugal Study Movement (its data section) | Organised: 1916, by Li Shizeng and Cai Yuanpei; Main wave: 17 March 1919 – December 1920; Deported: 14 October 1921, 104 students from Lyon | the card’s sources (`cnh-603`) |
| Diligent Work–Frugal Study Movement | association 1916; first party 17 March 1919; deportation order 14 October 1921 | Bailey 1988; Xinhua 2021 (`cnh-603`) |
| Chinese women's suffrage movement (its data section) | Began: November 1911, with the first suffrage societies; Protest: 19 March 1912; Constitution: Adopted 25 December 1946, promulgated 1 January 1947; Quota law: March 1947, at least 168 assembly seats | the card’s sources (`cnh-604`) |
| ROC constitution | adopted 25 December 1946, promulgated 1 January 1947, in force 25 December 1947 | Office of the President (ROC) (`cnh-604`) |
| Women’s vote in Nationalist rules | equal voting rights from 1928; reserved seats March 1947 | Huang 2012; Liu 2026 (`cnh-604`) |
| Cai Yuanpei (its data section) | Birth: 11 January 1868; Minister: January – July 1912 (age 43–44); Chancellor: 4 January 1917 (age 48) – 18 January 1923; Death: 5 March 1940 (age 72) | the card’s sources (`cnh-605`) |
| Cai Yuanpei | born 11 January 1868; minister January–July 1912; chancellor 4 January 1917 – resigned 18 January 1923 (title to 1927); Academia Sinica 1928; died 5 March 1940 | sources on the card (`cnh-605`) |
| Chinese Civil War (its data section) | Nanchang rising: 1 August 1927, an early Communist revolt; All-out war: From June or July 1946, sources differ; PRC proclaimed: 1 October 1949; Battle deaths: About 1.2 million by one study; estimates vary widely | the card’s sources (`cnh-606`) |
| all-out civil war resumed | 26 June 1946 (Party) or July 1946 (Bjorge) | cpc 1946; Bjorge 42 (`cnh-606`) |
| Chinese Civil War | 1 August 1927 – 1 October 1949, no treaty | Hsu; State Department (`cnh-606`) |
| Jiangxi Soviet (its data section) | Proclaimed: 7 November 1931; Mao as chairman: 27 November 1931; Population: About 3.4 million by late 1933, one estimate; Army ordered out: 10 October 1934 | the card’s sources (`cnh-607`) |
| Jiangxi Soviet: main army ordered out | 10 October 1934 | Hsu (`cnh-607`) |
| Mao Zedong (its data section) | Birth: 26 December 1893; Party chairman: From 20 March 1943 (age 49); Proclaimed PRC: 1 October 1949 (age 55); Death: 9 September 1976 (age 82) | the card’s sources (`cnh-608`) |
| Mao Zedong chairman of the Central Committee | 19 June 1945 | cpc 1945 chronology (`cnh-608`) |
| Liu Shaoqi elected state chairman | 27 April 1959 | Peking Review 2, no. 17, p. 4 (`cnh-608`) |
| encirclement campaigns (its data section) | First attack: 16 December 1930; Fifth began: 25 September 1933, with an attack on Lichuan; Red Army left: 10 October 1934 | the card’s sources (`cnh-609`) |
| First encirclement campaign | 16 December 1930 – 3 January 1931 | cpc 1930; Hsu 78–80 (`cnh-609`) |
| Fifth encirclement campaign | 25 September 1933 – 10 October 1934 | Hsu 122–24 (the Party chronology has Lichuan taken on 28 September) (`cnh-609`) |
| Long March (its data section) | Set out: 10 October 1934; Reached Wuqi: 19 October 1935; Armies united: 9 and 22 October 1936; Length: 25,000 li claimed; 6,000 km by walkers’ estimate | the card’s sources (`cnh-610`) |
| Long March | main force ordered out 10 October 1934 (the Party chronology has the whole force moving from 17 October) | Hsu; cpc 1934 (`cnh-610`) |
| Long March | Wuqi 19 October 1935; Huining 9 October and Jiangtaibao 22 October 1936 | Hsu; cpc 1936 (`cnh-610`) |
| Zunyi Conference (its data section) | Held: 15 – 17 January 1935 | the card’s sources (`cnh-611`) |
| Zunyi Conference: Politburo chairmanship of Mao | 20 March 1943, not January 1935 | Kampen 1989 (MAS) (`cnh-611`) |
| Zunyi resolution | printed as 8 January 1935; an early copy says passed 8 February 1935 | Ch'en 1969; Kampen 1989 (CQ) (`cnh-611`) |
| Yan'an (its data section) | Headquarters: 13 January 1937 – March 1947; Lost: 19 March 1947, to Nationalist troops; Retaken: 22 April 1948 | the card’s sources (`cnh-612`) |
| Yan'an retaken by the Communists | 22 April 1948 | Selected Works of Mao, vol. 4 (the party chronology for 1948 prints 21 April, but its own count, one year, one month and three days after 19 March 1947, gives the 22nd) (`cnh-612`) |
| Yan'an Rectification Movement (its data section) | Usual dates: 1 February 1942 – 1944; Spy hunt: 15 July – 8 August 1943, the ‘rescue’ campaign | the card’s sources (`cnh-613`) |
| Wang Shiwei executed | 1 July 1947 | Independent Chinese PEN Center; Cambridge University Press summary (1947) (`cnh-613`) |
| rescue campaign halted | 8 August 1943, announced by the study committee; Mao's instruction is dated 30 July 1943 in the party chronology | Yu 2013; cpc.people.com.cn 4415996 (`cnh-613`) |
| Mao Zedong Thought (its data section) | Early statement: October 1938, Mao’s call for a Chinese Marxism; Adopted: 23 April – 11 June 1945; Dropped: 26 September 1956; restored 14 April 1969; Redefined: 27 June 1981 | the card’s sources (`cnh-614`) |
| Mao Zedong Thought: term | Wang Jiaxiang's article, dated 5 July and printed 8 July 1943; some say Deng Tuo, 1942 | Zhou Yongkun; Kampen 1989, note 79 (`cnh-614`) |
| Mao Zedong Thought: restored to the constitution | 14 April 1969 | text of the Ninth Congress constitution (`cnh-614`) |
| Zhou Enlai (its data section) | Birth: 5 March 1898; Ceasefire: 10 January 1946, signed for the Communists; Premier: From 1 October 1949 (age 51); Death: 8 January 1976 (age 77) | the card’s sources (`cnh-615`) |
| Zhou Enlai: premier and foreign minister | 1 October 1949; resigned as foreign minister early February 1958 (his successor is usually dated 11 February 1958, not opened) | CIA 1971 (`cnh-615`) |
| Zhu De (its data section) | Birth: 1 December 1886; Joined Mao: April 1928 (age 41); Yangtze order: 21 April 1949 (age 62); Death: 6 July 1976 (age 89) | the card’s sources (`cnh-616`) |
| Zhu De joins Mao | April 1928 | source 1, source 2 (`cnh-616`) |
| Zhu De named commander of the 18th Group (Eighth Route) Army | 22 August 1937 | source 5 (`cnh-616`) |
| Zhu De made marshal | 27 September 1955 | source 1 (`cnh-616`) |
| Zhu De chairman of NPC Standing Committee | April 1959 – 6 July 1976 | source 2; chronology page https://cpc.people.com.cn/GB/143527/147175/10536603.html (`cnh-616`) |
| Xi'an Incident (its data section) | Detained: 12 – 25 December 1936; Sentenced: 31 December 1936 | the card’s sources (`cnh-617`) |
| Zhang Xueliang's sentence commuted to surveillance | 4 January 1937 | Wu 155 (`cnh-617`) |
| Yang Hucheng killed at Chongqing | September 1949 | Wu 252–53 (`cnh-617`) |
| Second United Front (its data section) | Proclaimed: 22 – 23 September 1937; Ended: Disputed: 1941, or 1945 | the card’s sources (`cnh-618`) |
| Second United Front | proclaimed 22–23 September 1937; end disputed, 1941 or 1945 | source 2, source 4, source 5 (`cnh-618`) |
| Outline Land Law (its data section) | Adopted: 13 September 1947; Published: 10 October 1947 | the card’s sources (`cnh-619`) |
| National Land Conference, Xibaipo | 17 July – 13 September 1947 | source 4, source 1 (`cnh-619`) |
| Further equal division ended in old areas | February 1948 | source 1 note 5 (`cnh-619`) |
| Double Tenth Agreement (its data section) | Mao arrived: 28 August 1945; Signed: 10 October 1945 | the card’s sources (`cnh-620`) |
| Chongqing talks | Mao arrives 28 August; talks open 29 August; signed 10 October; Mao leaves 11 October 1945 | source 1, source 4, source 5 (`cnh-620`) |
| Marshall Mission (its data section) | Appointed: 27 November 1945; Ceasefire: 10 January 1946; Army plan: 25 February 1946; Left China: 8 January 1947 | the card’s sources (`cnh-621`) |
| Marshall Mission | appointed 27 November 1945, arrived 20 December 1945, left 8 January 1947 | Cheng; ROC archives (`cnh-621`) |
| Ceasefire | agreed 10 January 1946, to be obeyed by midnight 13 January | ROC archives; FRUS 1946 IX d25 (`cnh-621`) |
| Army plan | signed 25 February 1946 | FRUS 1946 IX d99–100 (`cnh-621`) |
| gold yuan (its data section) | Announced: 19 August 1948; Controls ended: 1 November 1948; Replaced: 2 July 1949; Exchange rate: 1 for 3 million old fabi | the card’s sources (`cnh-622`) |
| Gold yuan | announced 19 August 1948; price and wage limits lifted 1 November 1948; silver yuan 2 July 1949 | FRUS 1949 IX d684; Lin (`cnh-622`) |
| Liaoshen campaign (its data section) | Began: 12 September 1948; Jinzhou fell: 15 October 1948; Ended: 2 November 1948; Nationalist loss: About 470,000 men, by both sides’ records | the card’s sources (`cnh-623`) |
| Liaoshen campaign | 12 September – 2 November 1948; Jinzhou fell 15 October; Changchun surrendered 19 October | Mao vol. 4 notes; ROC archives; Bjorge 255 (`cnh-623`) |
| Huaihai campaign (its data section) | Began: 6 November 1948; Ended: 10 January 1949; Nationalist loss: 555,000 men, by the Communist count; Labourers: 5.43 million, by Communist records | the card’s sources (`cnh-624`) |
| Huaihai campaign | 6 November 1948 – 10 January 1949; Huang Baitao died 22 November 1948; Chiang stepped down 21 January 1949 | Mao vol. 4 notes; Bjorge; ROC archives (`cnh-624`) |
| Pingjin campaign (its data section) | Began: 29 November 1948; Tianjin fell: 15 January 1949; Beiping entered: 31 January 1949 | the card’s sources (`cnh-625`) |
| Pingjin campaign | 29 November 1948 (Taiwan’s archives) or early December 1948 (Mao’s editors) – 31 January 1949; Tianjin fell 15 January; Beiping agreement signed 21, in force 22 January | ROC archives; Mao vol. 4 notes; FRUS 1949 VIII d89 (`cnh-625`) |
| Yangtze River Crossing campaign (its data section) | Fought: 20 April – 2 June 1949; Nanjing taken: 23 April 1949, by Communist accounts; Shanghai taken: 27 May 1949; Front: More than 500 km (300 miles), Hukou to Jiangyin | the card’s sources (`cnh-626`) |
| Yangtze crossing | 20 April – 2 June 1949; Nanjing 23 April (Communist accounts) or 24 April (US embassy); Shanghai 27 May | Mao; FRUS 1949 viii 320; Zhang (`cnh-626`) |
| Great Retreat (its data section) | Peak: June – December 1949; Cabinet moved: 9 December 1949; People moved: About 1 to 1.2 million, by later estimates; Took along: Central bank gold; 2,972 crates of palace treasures | the card’s sources (`cnh-627`) |
| Great Retreat | June – December 1949; relocation announced 7 (Academy of Chinese Studies) or 8 December (Lin); cabinet in Taipei 9 December 1949 | Lin; Wang; FRUS 1949 viii 852 (`cnh-627`) |
| Proclamation of the People's Republic of China (its data section) | Conference: Opened 21 September 1949; Proclaimed: 1 October 1949, about 3 p.m.; Recognised: 2 October 1949, by the Soviet Union | the card’s sources (`cnh-628`) |
| Proclamation of the PRC | conference 21 – 30 September 1949; proclaimed 1 October 1949, about 3 p.m.; Soviet recognition 2 October | People’s Daily; FRUS 1949 viii 619, ix 100 (`cnh-628`) |
| peasant nationalism (its data section) | Years studied: 1937 – 1945; Set out: 1962, in a book by Chalmers Johnson | the card’s sources (`cnh-629`) |
| Peasant nationalism | book 1962 on the years 1937 – 1945 | Johnson 1977; Bernal (`cnh-629`) |
| Siege of Changchun (its data section) | Besieged: May – 19 October 1948; Defection: 17 October 1948, the Nationalist Sixtieth Army; Civilian deaths: Disputed: from 58,063 to 160,000 or more | the card’s sources (`cnh-630`) |
| Siege of Changchun | May (Zhang) or early June (Li) – 19 October 1948; Sixtieth Army defected 17 October | Pomfret; Li and Zhang; FRUS 1948 vii 393; Mao iv (`cnh-630`) |
| Second Sino-Japanese War (its data section) | Began: 7 July 1937; Ended: 2 September 1945; Chinese dead: 12.8 to 20 million, by differing estimates | the card’s sources (`cnh-631`) |
| Second Sino-Japanese War | 7 July 1937 – 2 September 1945; surrender in China signed 9 September 1945; started 18 September 1931 for the Tokyo tribunal and for PRC textbooks since 2017 | cnh-631 source 2, source 6, source 7, source 9 (`cnh-631`) |
| Mukden Incident (its data section) | Date: 18 September 1931; China’s appeal: 21 September 1931 | the card’s sources (`cnh-632`) |
| Mukden explosion | 18 September 1931, between 10 and 10:30 pm | cnh-632 source 1 (`cnh-632`) |
| Manchukuo (its data section) | Proclaimed: 1 March 1932; Made an empire: 1 March 1934; Collapsed: 18 August 1945 | the card’s sources (`cnh-633`) |
| Manchukuo | declared 18 February 1932; proclaimed 1 March 1932; Puyi inaugurated 9 March 1932; empire 1 March 1934; ended 18 August 1945 | cnh-633 source 1, source 2, source 3, source 5 (`cnh-633`) |
| Northeast Anti-Japanese United Army (its data section) | Declared: 20 February 1936; Chief killed: February 1940; Regrouped: August 1942; Returned: September 1945 | the card’s sources (`cnh-634`) |
| Northeast Anti-Japanese United Army | declared 20 February 1936; Yang Jingyu killed February 1940; brigade August 1942; returned September 1945 | cnh-634 source 2, source 3, source 4 (`cnh-634`) |
| Marco Polo Bridge Incident (its data section) | Clash: 7 July 1937; Truce signed: 11 July 1937; Full attack: 28 July 1937 | the card’s sources (`cnh-635`) |
| Marco Polo Bridge Incident | 7 July 1937; truce 11 July (tribunal: 10 July); full attack 28 July 1937 | cnh-635 source 1, source 2, source 3 (`cnh-635`) |
| Fall of Beiping | sources differ: 28 July (Kutoh), captured 8 August (tribunal) | cnh-635 source 2, source 3 (`cnh-635`) |
| Battle of Shanghai (its data section) | Began: 13 August 1937; Flank turned: 5 November 1937; Ended: 12 November 1937; Chinese losses: 187,200 killed or wounded, by He Yingqin’s report | the card’s sources (`cnh-636`) |
| Battle of Shanghai | 13 August – 12 November 1937; Chinese left Nanshi 11 November, one study stops at 8 November | IMTFE chap. 8; Yang; Whitney (`cnh-636`) |
| Nanjing Massacre (its data section) | City fell: 13 December 1937; Killing ceased: Early February 1938, by the Tokyo judgment; Nanjing court: Over 300,000 dead, verdict of 10 March 1947; Tokyo tribunal: Over 200,000 dead, judgment of 12 November 1948 | the card’s sources (`cnh-637`) |
| Nanjing Massacre | 13 December 1937 – early February 1938 (Tokyo); usual ‘six weeks’ ends late January; one Japanese history 4 December 1937 – 28 March 1938 | IMTFE chaps. 8, 10; Yoshida 2006; Askew 2002 (`cnh-637`) |
| Battle of Wuhan (its data section) | Began: 12 June 1938; Ended: 25 October 1938; Armies: About 1 million Chinese, nearly 400,000 Japanese; Japanese losses: 31,486 by Japan’s history; 256,000 by China’s count | the card’s sources (`cnh-638`) |
| Battle of Wuhan | 12 June – 25 October 1938; one Chinese writer 6 June – 26 October; Kutoh has the cities taken 24 October | China Handbook 356–57; Yang Xiaochen; IMTFE (`cnh-638`) |
| Free China (its data section) | Move proclaimed: 20 November 1937; Capital decree: 6 September 1940; Factories moved: 639, with 12,164 skilled workers, by official count | the card’s sources (`cnh-639`) |
| Chongqing named auxiliary capital | 6 September 1940 (celebrated 1 October 1940) | Hongyan chunqiu reprint (`cnh-639`) |
| Move to Chongqing | decided 12 November, proclaimed 20 November 1937; government complete there late 1938 | FRUS 1937 v3 d768; Li 2019 (`cnh-639`) |
| Bombing of Chongqing (its data section) | Began: 18 February 1938; Centre burned: 3–4 May 1939; Tunnel disaster: 5 June 1941; Ended: 23 August 1943 | the card’s sources (`cnh-640`) |
| Bombing of Chongqing | 18 February 1938 – 23 August 1943 (city); a wider-region count runs to 19 December 1944 | Pan Xun 2021; CASS article on krzzjn.com (`cnh-640`) |
| Battle of Taierzhuang (its data section) | Fought: 23 March – 7 April 1938; Xuzhou lost: 19 May 1938; Claimed toll: Up to 20,000 Japanese casualties, by early Chinese reports | the card’s sources (`cnh-641`) |
| the Battle of Taierzhuang | 23 March – 7 April 1938; Japanese withdrawal from the evening of 6 April | Zhao and Cong; Jiang (`cnh-641`) |
| 1938 Yellow River flood (its data section) | Dyke broken: 9 June 1938; Breach closed: 15 March 1947; Death toll: 893,303 over the whole flood, by a 1948 study | the card’s sources (`cnh-642`) |
| the Yellow River dyke broken / the breach closed | 9 June 1938 / 15 March 1947 | Muscolino; Mantle (p. 19) (`cnh-642`) |
| Wang Jingwei regime (its data section) | Inaugurated: 30 March 1940; Japan’s treaty: 30 November 1940; Dissolved: 16 August 1945 | the card’s sources (`cnh-643`) |
| the Wang Jingwei regime inaugurated / recognised by Japan / dissolved | 30 March 1940 / 30 November 1940 / 16 August 1945 | Yang; Tokyo tribunal; Jing (`cnh-643`) |
| Hundred Regiments Offensive (its data section) | Fought: 20 August – 5 December 1940; Claimed toll: 20,645 Japanese casualties, by the Eighth Route Army’s count | the card’s sources (`cnh-644`) |
| the Hundred Regiments Offensive | 20 August – 5 December 1940 (Japanese record: to 3 December) | Van Slyke; Li Jun; Japanese Monograph 70 (`cnh-644`) |
| Jin-Cha-Ji Border Region (its data section) | Moved to Fuping: 18 November 1937; Government: 10 January 1938; Assembly met: 1943 | the card’s sources (`cnh-645`) |
| the Jin-Cha-Ji base begun / Fuping reached / its first government / its assembly | October 1937 / 18 November 1937 / 10 January 1938 / 1943 | Mao’s editors; 12371.cn; Opper (`cnh-645`) |
| New Fourth Army incident (its data section) | Attacked: 6 January 1941; Army abolished: 17 January 1941; Army rebuilt: 20 January 1941; Forces: 9,000 Communists, 80,000 Nationalists, by the Communist account | the card’s sources (`cnh-646`) |
| Attack | 6 January 1941 | China Daily; FRUS 1941 v5 d513 (`cnh-646`) |
| Army abolished | 17 January 1941 | Mao, statement of 22 January (`cnh-646`) |
| Army rebuilt | 20 January 1941 | Mao, order of 20 January (`cnh-646`) |
| Burma Road (its data section) | Built: December 1937 – 1938; Closed: 18 July – 18 October 1940; Cut: 29 April 1942; Road reopened: 4 February 1945 | the card’s sources (`cnh-647`) |
| Burma Road closed | 18 July – 18 October 1940 | Khin; Hansard 18 July 1940 (`cnh-647`) |
| Burma Road cut | 29 April 1942 | Romanus and Sunderland 1953, 134 (`cnh-647`) |
| Joseph Stilwell (its data section) | Birth: 19 March 1883; Commanded CBI: 1942 – 1944; Recalled: 18 October 1944 (age 61); Death: 12 October 1946 (age 63) | the card’s sources (`cnh-648`) |
| Stilwell recalled | 18 October 1944 | Romanus and Sunderland 1956, 468 (`cnh-648`) |
| Operation Ichi-Go (its data section) | Began: 17 April 1944; Ended: 10 December 1944; Japanese force: About 510,000, by a Chinese study | the card’s sources (`cnh-649`) |
| Operation Ichi-Go | 17 April – 10 December 1944 | JM-72, 47, 130 (`cnh-649`) |
| Unit 731 (its data section) | Experiments: 1933 – 1945; Established: 1936; Killed: At least 3,000, by a defendant’s testimony | the card’s sources (`cnh-650`) |
| Unit 731 established | 1936; experiments from 1933; Pingfang from 1939 | Tsuneishi 2005 (`cnh-650`) |
| Chinese famine of 1942–1943 (its data section) | Famine: Autumn 1942 – spring 1943; Press report: 1 February 1943; Relief by rail: April 1943; Deaths: Under 1 million to 5 million, estimates differ | the card’s sources (`cnh-651`) |
| Chinese famine of 1942–1943 | worst autumn 1942 – spring 1943 (wheat ready late May 1943); report 1 February 1943; suspension after the 2 February editorial; relief by rail reported 10 April 1943 | Baker; FRUS 1943 China docs 162, 178 (`cnh-651`) |
| refugee crisis (its data section) | Mass flight: 13 August 1937; Relief body: 27 April 1938; Postwar report: End of 1946; Uprooted: 20 million to nearly 100 million, estimates differ | the card’s sources (`cnh-652`) |
| Refugee crisis | flight from 13 August 1937; National Relief Commission 27 April 1938; report of 82,210,158 at end of 1946 | Polit; China Handbook 1937–1945; Fu 2024 (`cnh-652`) |
| Nanjing surrender ceremony (its data section) | Terms handed: 21 – 23 August 1945; Signed: 9 September 1945, 9 a.m.; Troops covered: More than 1.28 million | the card’s sources (`cnh-653`) |
| Nanjing surrender ceremony | 9 September 1945, 9 a.m.; Zhijiang talks 21–23 August 1945; Taiwan 25 October 1945 | China Handbook; Beijing Review; Fujii; ROC foreign ministry (`cnh-653`) |
| Four Policemen (its data section) | Proposed: 29 May 1942; Set out: 29 November 1943; Chinese talks: 29 September – 7 October 1944; UN established: 24 October 1945 | the card’s sources (`cnh-654`) |
| Four Policemen | 29 May 1942; 29 November 1943; Chinese phase 29 September – 7 October 1944; Charter in force 24 October 1945 | FRUS; UN (`cnh-654`) |
| Nanjing Massacre Memorial Hall (its data section) | Opened: 15 August 1985; Expanded: 13 December 2007; First state rite: 13 December 2014 | the card’s sources (`cnh-655`) |
| Nanjing Massacre Memorial Hall | opened 15 August 1985; second phase 15 August 1995; third 13 December 2007; memorial day decided 27 February 2014; first state rite 13 December 2014; victory hall 7 December 2015 | the hall’s history; Chinese embassy; Matson (`cnh-655`) |
| People's Republic of China (its data section) | Proclaimed: 1 October 1949; Constitution: 4 December 1982, the fourth; Last amended: 11 March 2018; Population: About 1.405 billion on the mainland, end of 2025 | the card’s sources (`cnh-656`) |
| First constitution of the PRC | 20 September 1954 | Steiner, APSR 1955 (cnh-656 source 6) (`cnh-656`) |
| Present constitution of the PRC | 4 December 1982; last amended 11 March 2018 | cnh-656 source 1 (`cnh-656`) |
| Land Reform Movement (its data section) | Law: Adopted 28 June 1950, promulgated 30 June; Completed: Mostly by winter 1952; Land given out: About 47 million ha (115 million acres) | the card’s sources (`cnh-657`) |
| Agrarian Reform Law | adopted 28 June 1950, promulgated 30 June 1950; reform basically complete by winter 1952 | cnh-657 source 1 (`cnh-657`) |
| Campaign to Suppress Counterrevolutionaries (its data section) | Directive: 10 October 1950; Campaign: 1950 – 1953; Executed: Over 712,000, by a 1954 official report; Target: About 1 person in every 1,000 | the card’s sources (`cnh-658`) |
| Campaign to Suppress Counterrevolutionaries | directive 10 October 1950; 1950 – 1953 | cnh-658 source 2, source 3 (`cnh-658`) |
| People's Volunteer Army (its data section) | Crossed Yalu: 19 October 1950; Armistice: 27 July 1953; Last to leave: 26 October 1958; Dead: 197,653 in China’s count; American estimates higher | the card’s sources (`cnh-659`) |
| People’s Volunteer Army | ordered 8 October 1950; crossed the Yalu 19 October 1950; first battle 25 October 1950; last troops home 26 October 1958 (the farewell in Pyongyang was on 25 October) | cnh-659 source 1, source 2, source 7 (`cnh-659`) |
| First Five-Year Plan (its data section) | Years covered: 1953 – 1957; Adopted: 30 July 1955; Soviet projects: 156 agreed, 150 completed; Industry growth: 18% a year officially; 14.4% by another estimate | the card’s sources (`cnh-660`) |
| First Five-Year Plan (China) | 1953 – 1957, adopted 30 July 1955 | cnh-660 source 1 (`cnh-660`) |
| Socialist transformation (its data section) | General line: 15 June 1953; Speeded up: 31 July 1955; Co-operatives: 91.2% of rural households by May 1956; Interest ended: September 1966 | the card’s sources (`cnh-661`) |
| socialist transformation: general line / public / approved | 15 June 1953 / September 1953 / February 1954 | So; Party history page (`cnh-661`) |
| Mao’s speed-up speech | 31 July 1955 | Mao, vol. 5 (`cnh-661`) |
| fixed interest ended | September 1966 | Beijing Review 1979 no. 7 (`cnh-661`) |
| Hundred Flowers Campaign (its data section) | Slogan proposed: 28 April 1956; Mao’s speech: 27 February 1957; Views aired: 8 May – 7 June 1957 | the card’s sources (`cnh-662`) |
| Hundred Flowers: slogan proposed / formally put forward | 28 April / 2 May 1956 | Party history page (`cnh-662`) |
| party forums for outsiders | 8 May – 3 June 1957 | Zhu thesis; Party chronicle (`cnh-662`) |
| Anti-Rightist Campaign (its data section) | Launched: 8 June 1957; Ended: Summer 1958; Review finished: End of 1981; People labelled: About 550,000 | the card’s sources (`cnh-663`) |
| Anti-Rightist Campaign: launched / ended / labels lifted / review finished | 8 June 1957 / summer 1958 / 1978 / end of 1981 | Party history page (`cnh-663`) |
| Great Leap Forward (its data section) | Began: May 1958; Famine: 1959 – 1961; Stopped: Winter 1960; Excess deaths: 16.5 to 45 million, by different estimates | the card’s sources (`cnh-664`) |
| Great Leap Forward: general line / stopped / famine | May 1958 / winter 1960 / 1959–1961 | Party history page; Meng, Qian and Yared (`cnh-664`) |
| people's commune (its data section) | Resolution: 29 August 1958; Townships back: 4 December 1982; Split ordered: 12 October 1983; Fully replaced: 4 June 1985 | the card’s sources (`cnh-665`) |
| people’s communes: resolution / township governments restored in law / separation ordered / completed | 29 August 1958 / 4 December 1982 / 12 October 1983 / reported 4 June 1985 | Peking Review; constitution; Party chronicle (`cnh-665`) |
| Great Chinese Famine (its data section) | Famine: 1959 – 1961; Deaths peaked: Spring 1960; Deaths (est.): 16.5 to 45 million, estimates differ | the card’s sources (`cnh-666`) |
| Great Chinese Famine | 1959 – 1961 (official definition and most studies); 1958 – 1962 in some books; peak spring 1960 | Meng, Qian and Yared 2015; Ó Gráda 2013 (`cnh-666`) |
| Lushan Conference (its data section) | Met: 2 July – 16 August 1959; Peng’s letter: 14 July 1959; Mao’s attack: 23 July 1959; Peng replaced: 17 September 1959, by Lin Biao | the card’s sources (`cnh-667`) |
| Lushan Conference | enlarged Politburo 2 July – 1 August, Eighth Plenum 2 – 16 August 1959; Lin Biao minister 17 September 1959 | Party chronicle 1959 (`cnh-667`) |
| Sino-Soviet split (its data section) | Rift opened: February 1956, over Stalin; Experts recalled: 16 July 1960; Border clashes: 2 and 15 March 1969; Relations mended: 16 May 1989 | the card’s sources (`cnh-668`) |
| Sino-Soviet split | February 1956 (Khrushchev’s speech) – 16 May 1989 (normalisation); bomb refused 20 June 1959; experts recalled 16 July 1960; clashes 2 and 15 March 1969 | Dong Wang; Luan; Lüthi 2012; Novosti 1989 (`cnh-668`) |
| Seven Thousand Cadres Conference (its data section) | Met: 11 January – 7 February 1962; Liu’s speech: 27 January 1962; Mao’s speech: 30 January 1962, accepting the main blame; Attended: More than 7,000 officials | the card’s sources (`cnh-669`) |
| Seven Thousand Cadres Conference | 11 January – 7 February 1962; Liu 27 January; Mao 30 January; Deng 6 February | Liu Shaoqi, Selected Works 2, n. 189; marxists.org texts (`cnh-669`) |
| Cultural Revolution (its data section) | Launched: 16 May 1966; Ended: October 1976; Party’s verdict: 27 June 1981; Deaths (est.): 500,000 to 8 million, estimates differ | the card’s sources (`cnh-670`) |
| Cultural Revolution | 16 May 1966 (circular) – October 1976; Sixteen Points adopted 8 August 1966 | Circular; Peking Review; 1981 resolution (`cnh-670`) |
| Red Guards (its data section) | Name adopted: 29 May 1966, by one member’s account; First rally: 18 August 1966; Last rally: 25 – 26 November 1966; Crowds: 11 million at eight rallies, official press count | the card’s sources (`cnh-671`) |
| Red Guards: name adopted | 29 May 1966 (memoir); posters signed so by 2 June 1966 | Luo Xiaohai (`cnh-671`) |
| First and last rallies | 18 August / 25–26 November 1966 | Peking Review 1966 no. 49 (`cnh-671`) |
| Quotations from Chairman Mao Tse-tung (its data section) | First issued: 1 May 1964; Revised: 1 August 1965, with 427 extracts in 33 chapters; Copies: Just over 1 billion official volumes, 1966 – 1969, estimated; Withdrawn: 12 February 1979 | the card’s sources (`cnh-672`) |
| Quotations: first edition / revised / foreword / withdrawn | 1 May 1964 / 1 August 1965 / 16 December 1966 / 12 February 1979 | agree with the table in china-chronology.md (`cnh-672`) |
| Down to the Countryside Movement (its data section) | Mass phase: 1968 – 1980; Mao’s call: 22 December 1968; Sent: About 17 million; most estimates 17 – 20 million | the card’s sources (`cnh-673`) |
| Down to the Countryside Movement | mass phase 1968–1980; directive printed 22 December 1968 | Xu, Fiskesjö (`cnh-673`) |
| Entrance examinations restored | 1977 | Fiskesjö (`cnh-673`) |
| Lin Biao (its data section) | Birth: 5 December 1907; Defence minister: 17 September 1959 (age 51); Named successor: 14 April 1969 (age 61); Death: 13 September 1971 (age 63) | the card’s sources (`cnh-674`) |
| Lin Biao: defence minister | 17 September 1959 | Peking Review 1959 no. 38 (also the Party chronicle) (`cnh-674`) |
| Lin Biao named successor | 14 April 1969 | party constitution (`cnh-674`) |
| Death | 13 September 1971, near Öndörkhaan | Party biography; SCMP (`cnh-674`) |
| Gang of Four (its data section) | Arrested: 6 October 1976; Tried: 20 November 1980 – 25 January 1981 | the card’s sources (`cnh-675`) |
| Gang of Four arrested / tried / sentenced / commuted | 6 October 1976 / 20 November 1980 – 25 January 1981 / 25 January 1981 / 25 January 1983 | Party; Beijing Review; Christian Science Monitor (`cnh-675`) |
| Toll in the indictment | 729,511 persecuted, 34,800 dead | Beijing Review 1980 no. 48, p. 19 (`cnh-675`) |
| Shanghai Communiqué (its data section) | Visit: 21 – 28 February 1972; Issued: 27 February 1972; Relations begin: 1 January 1979 | the card’s sources (`cnh-676`) |
| Shanghai Communiqué | 27 February 1972 (published in China 28 February); visit 21–28 February 1972; relations 1 January 1979 | FRUS document 203; Chinese embassy; CRS (`cnh-676`) |
| Hua Guofeng (its data section) | Birth: 16 February 1921; Premier: 7 April 1976 – September 1980 (age 55); Party chairman: 7 October 1976 – 29 June 1981 (age 55); Death: 20 August 2008 (age 87) | the card’s sources (`cnh-677`) |
| Hua Guofeng | premier 7 April 1976 – September 1980; party chairman 7 October 1976 – 29 June 1981 | CIA 1977; Xinhua 2008; Beijing Review 27, 1981 (`cnh-677`) |
| Deng Xiaoping (its data section) | Birth: 22 August 1904; Reform begins: December 1978 (age 74); Military chair: June 1981 – November 1989 (age 76); Death: 19 February 1997 (age 92) | the card’s sources (`cnh-678`) |
| Deng Xiaoping | 22 August 1904 – 19 February 1997; general secretary September 1956; military commission chairman June 1981 – November 1989 | People’s Daily life (`cnh-678`) |
| Boluan Fanzheng (its data section) | Period: October 1976 – 27 June 1981; Truth article: 11 May 1978; Third plenum: 18 – 22 December 1978; Cleared: About 3 million officials, by the party’s count | the card’s sources (`cnh-679`) |
| Boluan Fanzheng | October 1976 – 27 June 1981; truth article 11 May 1978; plenum 18 – 22 December 1978 | Teiwes and Sun; ANU Press 2018; the resolution (`cnh-679`) |
| Chinese economic reform (its data section) | Third plenum: 18 – 22 December 1978; Wider reform: 20 October 1984; Market economy: 14 November 1993; Growth: Over 9% a year on average (World Bank) | the card’s sources (`cnh-680`) |
| Reform and opening up | begins 18 – 22 December 1978; decision of 20 October 1984; plenum of 11 – 14 November 1993; no end date set in the sources read | ANU Press 2018; Deng 1984; communiqué 1993 (`cnh-680`) |
| household responsibility system (its data section) | Secret pact: December 1978; Endorsed: 1 January 1982; 15-year terms: January 1984; 30 more years: 5 November 1993 | the card’s sources (`cnh-681`) |
| Household contracts accepted by Document No. 1 | 1 January 1982 | Beijing Review 2007 no. 10; party chronicle 1982 (`cnh-681`) |
| Contract term 15 years or more | January 1984 (party chronicle: 1 January 1984) | Davis et al. 1997 (`cnh-681`) |
| Term extended a further 30 years | 5 November 1993 | party chronicle 1993 (`cnh-681`) |
| special economic zone (its data section) | Decided: 15 July 1979; Zone law: 26 August 1980; Hainan added: 13 April 1988; Tax rate: 15%, against 30% for Chinese firms | the card’s sources (`cnh-682`) |
| Decision to try special zones | 15 July 1979 | party chronicle 1979 (`cnh-682`) |
| Name ‘special economic zone’ | 16 May 1980 | party chronicle 1980; CGTN (`cnh-682`) |
| Guangdong zone regulations | 26 August 1980 | text of the regulations (`cnh-682`) |
| Hainan province and zone | 13 April 1988 | Beijing Review 1988 no. 18 (`cnh-682`) |
| one-child policy (its data section) | Open letter: 25 September 1980; Harshest year: 1983, with 14.4 million abortions; Two children: 1 January 2016; Births averted: 400 million, an official claim still disputed | the card’s sources (`cnh-683`) |
| National Population and Family Planning Law | adopted 29 December 2001, in force 1 September 2002 | text at CECC (`cnh-683`) |
| Three-child policy announced | 31 May 2021 | CECC 2022 (`cnh-683`) |
| Tiananmen Square protests of 1989 (its data section) | Began: 15 April 1989; Martial law: 20 May 1989; Crackdown: 3 – 4 June 1989; Deaths: Hundreds to thousands; officially over 200 people | the card’s sources (`cnh-684`) |
| Troops open fire on the way to the square | after 10 p.m., 3 June 1989 | Brown 2021, xxiii (`cnh-684`) |
| southern tour (its data section) | Talks: 18 January – 21 February 1992; Circulated: 28 February 1992; Congress backing: 12 October 1992 | the card’s sources (`cnh-685`) |
| Deng leaves Beijing | 17 January 1992 | Carter 2021 (`cnh-685`) |
| Talks endorsed by the Politburo | 9–10 March 1992 | party chronicle 1992 (`cnh-685`) |
| 14th Party Congress opens, socialist market economy | 12 October 1992 | party chronicle 1992 (`cnh-685`) |
| Protocol on the Accession of the People's Republic of China (its data section) | Bid opened: 10 July 1986; Approved: 10 November 2001; Joined: 11 December 2001; Key promise: Trading rights for all enterprises within 3 years | the card’s sources (`cnh-686`) |
| China and the WTO | applied to GATT 10 July 1986; US agreement 15 November 1999; approved 10 November 2001; signed 11 November; member 11 December 2001 | Lai; USTR; WTO (`cnh-686`) |
| Chinese Taipei in the WTO | member 1 January 2002 | WTO (`cnh-686`) |
| floating population (its data section) | Towns opened: 1984; Custody ended: 1 August 2003; 2020 census: 375.8 million people | the card’s sources (`cnh-687`) |
| Floating population | 1984 town registration; 1985 temporary residence; census 1 November 2020: 375.8 million | Chan; NBS (`cnh-687`) |
| Custody and repatriation | Sun Zhigang died 20 March 2003; rules adopted 18 June; in force 1 August 2003 | Amnesty; CECC (`cnh-687`) |
| hukou (its data section) | Urban rules: 16 July 1951; National rules: 9 January 1958; Types abolished: 24 July 2014 | the card’s sources (`cnh-688`) |
| Hukou | cities 1951; countryside 1955; national regulation 9 January 1958; opinion dated 24 July 2014, published 30 July 2014 | Chan; Chan and Zhang; State Council (`cnh-688`) |
| handover of Hong Kong (its data section) | Agreement signed: 19 December 1984; Basic Law: 4 April 1990; Handover: 1 July 1997; Promise: Way of life unchanged for 50 years | the card’s sources (`cnh-689`) |
| Joint Declaration | signed 19 December 1984; in force 27 May 1985; registered at the UN 12 June 1985 | CMAB (`cnh-689`) |
| Handover | 1 July 1997 | Joint Declaration (`cnh-689`) |
| Basic Law | adopted 4 April 1990 | 2014 white paper (`cnh-689`) |
| National security law | passed 30 June 2020 | CRS (`cnh-689`) |
| Belt and Road Initiative (its data section) | Land route: 7 September 2013; Sea route: 3 October 2013; Action plan: 28 March 2015; Members: Over 150 countries by June 2023, Beijing says | the card’s sources (`cnh-690`) |
| Belt and Road | belt 7 September 2013, Astana; road 3 October 2013, Jakarta; plan 28 March 2015; Party constitution 24 October 2017 | speeches; NDRC; ANU Press (`cnh-690`) |
| Government-General of Taiwan (its data section) | Ceded: 17 April 1895; Decree powers: March 1896; Civilian head: 29 October 1919, Den Kenjirō; Ended: 25 October 1945 | the card’s sources (`cnh-691`) |
| Taiwan transferred to Japan | 2 June 1895 by document off Keelung | Takekoshi 12–14 (`cnh-691`) |
| Den Kenjirō takes office | 29 October 1919 | Goto 2012, 530 (`cnh-691`) |
| Musha | 27 October 1930 | Barclay 2021 (`cnh-691`) |
| Retrocession Day (its data section) | Surrender: 25 October 1945; Holiday law: 28 May 2025; Beijing’s day: voted 24 October 2025 | the card’s sources (`cnh-692`) |
| Retrocession Day named | 1946 by the ROC government | Office of the President 2011 (`cnh-692`) |
| Commemoration Day of Taiwan’s Restoration | voted 24 October 2025 | Xinhua (`cnh-692`) |
| February 28 incident (its data section) | Spark: 27 February 1947; Revolt spread: 28 February 1947; Troops landed: 8 March 1947; Death toll: 18,000 – 28,000 by one official estimate; disputed | the card’s sources (`cnh-693`) |
| February 28 incident | spark 27 February, landing 8 March, purge ended 16 May 1947 | Memorial Foundation of 228 (`cnh-693`) |
| Lee Teng-hui’s apology | 1995 | Shih 2014 (President Lai’s 2026 speech puts a first apology in 1996) (`cnh-693`) |
| White Terror (its data section) | Period: 1949 – 1987, or to 1992 by another count; Rebellion law: in force 21 June 1949; Compensation: rules of 17 June 1998; Victims: About 20,000 to 200,000, by differing counts | the card’s sources (`cnh-694`) |
| White Terror | 1949–1987; to 1992 by the National Human Rights Museum; 1948–1991 on the government’s portal | Li; NHRM; taiwan.gov.tw (`cnh-694`) |
| Statutes for the Punishment of Rebellion | passed 24 May, in force 21 June 1949, ended 22 May 1991 | NHRM (`cnh-694`) |
| Martial law in Taiwan (its data section) | Declared: 19 May 1949; Lifted: 15 July 1987; Outlying islands: until 6 November 1992 | the card’s sources (`cnh-695`) |
| Martial law in Taiwan | promulgated 19 May, in force 20 May 1949; proclaimed ended 14 July, lifted 15 July 1987 | NHRM; Taiwan Communiqué 31 (`cnh-695`) |
| Kinmen and Matsu | last day 6 November 1992, so free of it from 7 November | redress Act (`cnh-695`) |
| Taiwan Miracle (its data section) | Land reform: 1949 – 1953; US aid: 1951 – 1965; Growth: 8.8% a year, 1953 – 1986 | the card’s sources (`cnh-696`) |
| Taiwan aid | obligations ended 30 June 1965 | Jacoby evaluation (`cnh-696`) |
| Kaohsiung Export Processing Zone | opened 3 December 1966 | UNIDO paper (`cnh-696`) |
| Wild Lily student movement (its data section) | Sit-in: 16 – 22 March 1990; Conference: 28 June – 4 July 1990; Old Assembly: Its members retired by 31 December 1991; Direct vote: 23 March 1996 | the card’s sources (`cnh-697`) |
| J.Y. Interpretation No. 261 | 21 June 1990 | Kuo and Chen (`cnh-697`) |
| National Affairs Conference | 28 June – 4 July 1990 | Taiwan Communiqué 45 (`cnh-697`) |
| Cross-Strait relations (its data section) | Divided: December 1949; Koo–Wang talks: 27 – 29 April 1993; Thaw: 2008 – 2016 | the card’s sources (`cnh-698`) |
| Koo–Wang talks | 27 – 29 April 1993, Singapore | Ma Ying-jeou, 2012 (`cnh-698`) |
| Ma–Xi meeting | 7 November 2015, Singapore | Office of the President (`cnh-698`) |
| Taiwanese identity (its data section) | Martial law ends: 1987; Taiwanese only: 17.6% in 1992, 63.1% in June 2026; Both: 46.4% in 1992, 30.7% in June 2026; Chinese only: 25.5% in 1992, 2.5% in June 2026 | the card’s sources (`cnh-699`) |
| Taiwan identity survey (NCCU) | June 2026: 63.1 / 30.7 / 2.5 | Election Study Center (`cnh-699`) |
| political status of Taiwan (its data section) | Cairo statement: 1 December 1943; Peace treaty: 8 September 1951, in force 28 April 1952; UN seat: 25 October 1971 | the card’s sources (`cnh-700`) |
| Cairo Declaration | text 26 November, released 1 December 1943 | FRUS d343 (`cnh-700`) |

## The imperial state, society and the peoples (the eighth hundred)

Filled batch by batch from `cnh-701` (B71 on). The eighth hundred leaves the dynastic order: it is the themed decks on the imperial
state (`cn-government`), society and everyday life (`cn-society`) and the peoples and frontiers (`cn-peoples`), so a card here often
dates an institution across several dynasties. The earlier snapshots of its two individuals (`cnh-733` Empress Dowager Feng,
`cnh-781` Altan Khan) are pinned below to their lines as they stood on main on 2026-11-19 (the years only; ages, days and months
left out), and are not rows of this table. Dates already set elsewhere that this hundred must agree with: the Qin unification 221
BCE and the empire's end, the abdication of 12 February 1912 (`cnh-191`, `cnh-575`); the examinations ended 1905 (`cnh-348`,
`cnh-427`); the Grand Council c. 1729 (`cnh-550`); the Macartney embassy 1793 (`cnh-556`).

| event | the collection says | source |
|---|---|---|
| the imperial state founded / ended | 221 BCE / 12 February 1912 | Chavannes; FRUS 1912 (`cnh-701`, `cnh-702`) |
| Puyi expelled from the palace | 5 November 1924 | Sixth Tone; the Palace Museum (`cnh-702`) |
| the eight-legged essay most widely written / suspended / order to abolish | c. 1450 – 1850 / 1663, restored 1668 (the *Qingshi gao*) or 1669 (Guo) / 29 August 1901 | Des Forges; Guo (`cnh-705`) |
| the examinations abolished | 2 September 1905 | Bai and Jia (`cnh-706`, `cnh-704`, `cnh-709`, `cnh-348`, `cnh-427`) |
| the rule of avoidance: the Ming general rule / the Qing province ban / the lots reform | 1393 / 1655 / 1824 | Ho Ping-ti; Bó and Chen (`cnh-707`) |
| the palace memorials: the earliest and latest kept / the return decree / the routine form dropped | 1673 / 1911 / 1722 / 1901 | Qin and Gao; the card's sources (`cnh-708`) |
| the Qing Ministry of Rites founded / closed | 1631 / 20 July 1911 | Keliher; the card's sources (`cnh-709`) |
| the censorate renamed Duchayuan / reformed | 1382 / 25 December 1906 | the card's sources (`cnh-710`) |
| the Great Qing code first issued / final statutes / slicing ended / interim code | 1646 or 1647, historians differ / 1740 / 24 April 1905 / 1910 | the card's sources (`cnh-713`) |
| mutilating punishments ended / slicing ended | 167 BCE / 24 April 1905 | Chavannes; Bourgon (`cnh-714`) |
| the Yellow Registers compiled / the archive lost | 1381 – 1642 / 1645 | Zhang (`cnh-715`) |
| lijin first collected / abolished | 3 October 1853 / 1 January 1931 | Beal; FRUS 1931 (`cnh-716`) |
| corvée folded into the land tax / the ting quota frozen | from the 1520s / 1712 | the card's sources; Liu and Fei (`cnh-717`) |
| the kaizhong proposed / the rate cut / silver accepted | 1370 / 1451 / 1492 | An; the card's sources (`cnh-718`) |
| the ever-normal granaries / Wang Anshi's loans proposed / the price debate | c. 54 BCE / 1069 / 1748 | the *Hanshu*; Will and Wong (`cnh-719`) |
| the weisuo: the commands split / the army counted | 1380 / 1392 | the *Mingshi* (`cnh-720`) |
| Green Standard Army (its data section) | CreatedFrom 1644, out of surrendered Ming troopsCalled upFrom 1673, some 400,000 against the Three FeudatoriesStrength661,671 men, in a count of 1812EndA name only by the revolution of 1911 | the card’s sources (`cnh-721`) |
| the imperial examination: begun / abolished | 581 – 618 CE / 2 September 1905 | the card's sources (`cnh-704`) |
| Nine Border Garrisons (its data section) | Dynasty1368 – 1644, under the MingWalls built1465 – 1487, the first large-scale buildingPeace madeApril 1571, with Altan KhanSoldiers380,000, later close to 600,000 | the card’s sources (`cnh-723`; 1571 with `cnh-781`; the wall of 1437 stands on `cnh-518`) |
| Siyi Guan (its data section) | Founded1407, under the Hanlin AcademyRenamed1644, at the start of the QingMerged1748, with the hostel for envoysBegan withEight language bureaus | the card’s sources (`cnh-724`) |
| Yu ji tu (its data section) | Engraved1136, in the fourth lunar monthCopy carved1142at ZhenjiangGrideach square 100 li a sideOther faceHua yi tu, China and foreign lands | the card’s sources (`cnh-726`) |
| Kaogong ji (its data section) | Writtenc. 500 – 400 BCE, or about 200 years laterJoined to Zhoulic. 155 – 129 BCELost6 of its 28 chaptersIdeal capitalnine li square, three gates a side | the card’s sources (`cnh-727`) |
| Hall of Supreme Harmony (its data section) | Completed1420Present name1645Rebuilt1695 or 1697, after a fire in 1679Size11 bays wide, 26.92 m high35.05 m with its terrace | the card’s sources (`cnh-728`) |
| Temple of Agriculture (its data section) | Built1420Partly rebuilt1753 – 1755Last ploughing1906Protected2001 | the card’s sources (`cnh-729`) |
| Eastern Depot (its data section) | Founded1420Rival opened1477, the Western DepotEnded1644, with the MingRun bya senior palace eunuch | the card’s sources (`cnh-730`) |
| Imperial Household Department (its data section) | Replaced1653 – 1661, by 13 officesTook shape1677, with seven offices and three courtsLasted until1924, when Puyi left the Imperial CityStaff22,000 men and women at its height | the card’s sources (`cnh-731`) |
| secret succession (its data section) | Heir first named1723, Hongli, the later Qianlong EmperorFirst enthroned18 October 1735, the Qianlong EmperorLast enthroned9 March 1850, the Xianfeng EmperorEdict keptBehind a plaque in the Palace of Heavenly Purity | the card’s sources (`cnh-732`) |
| Dazexiang uprising (its data section) | Began9 August – 6 September 209 BCEEnded208 BCE, when Chen Sheng was killedRebels900 conscripts bound for YuyangNew state‘Enlarged Chu’, with its seat at Chen | the card’s sources (`cnh-734`, `cnh-717`) |
| Tiandihui (its data section) | Founded1761 or 1762, on a widely accepted viewGreat risingDecember 1786 – 12 March 1788, on TaiwanColonial banJanuary 1845, in Hong KongEnglish nameThe Triads, or Heaven and Earth Society | the card’s sources (`cnh-735`) |
| Shitong (its data section) | Author lived661 – 721 CETried to resign708 CE, from the court’s history officeCompleted710 CE, preface dated the second monthLength20 scrolls | the card’s sources (`cnh-736`) |
| Twenty-Four Histories (its data section) | CoversThe legendary Yellow Emperor to 1644Last completedHistory of Ming, August 1739Earlier sets17 under the Song, 21 under the MingLengthOver 23 million characters | the card’s sources (`cnh-737`) |
| Eight Thousand Sacks incident (its data section) | Left the palace1909, during repairs to the storehouseSoldWinter 1921, for 4,000 yuanBought backFebruary 1922, for 12,000 yuanTo an instituteMarch 1929 | the card’s sources (`cnh-739`) |
| Qing History Project (its data section) | ApprovedAugust 2002Committee formed12 December 2002Draft handed inNovember 2018, in 105 volumesVeto reported7 November 2023 | the card’s sources (`cnh-740`) |
| charitable estate (its data section) | First founded1049 or 1050, by Fan ZhongyanOwned byThe whole descent group in commonRents paid forRice, clothing, schooling, weddings and funeralsQing growthFrom three to 165 estates in Suzhou | the card’s sources (`cnh-744`) |
| one field, two masters (its data section) | Grew popularc. 1500 – 1600, from the mid-MingEndedEarly 1950s, by land reformSubsoil holderDrew a fixed rent and paid the land taxTopsoil holderCould farm, rent out or sell the surface | the card’s sources (`cnh-746`) |
| Shanxi merchants (its data section) | Grain for saltSixth lunar month of 1370, to feed Datong’s armyFirst bank1820s, Rishengchang, once a dye firmHeavy losses1911, when the banks were lootedBank townsPingyao, Qixian and Taigu | the card’s sources (`cnh-747`; 1370 with `cnh-718`) |
| huiguan (its data section) | First hallsEarly Ming, in BeijingMerchant hallsFrom around the turn of the 17th centuryBeijing surveySeptember 1918 – December 1919, 413 halls countedMembersPeople from one province, prefecture or county | the card’s sources (`cnh-748`) |
| widow chastity (its data section) | Shrine built1498, to the widow Qian of ChangshuRemarriage freed1 May 1950, by the Marriage LawAward ruleWidowed before 30 and still unmarried after 50Ming reward30 taels for an arch, and no labour service | the card’s sources (`cnh-750`) |
| Marriage Law of 1950 (its data section) | Adopted13 April 1950In force1 May 1950Replaced1 January 1981BannedForced matches, concubinage, child betrothal | the card’s sources (`cnh-751`) |
| foot binding (its data section) | Earliest findTomb of a woman who died in 1243Banned1660, 1898, 1905 and 1912, but it went onEndedc. 1850 – 1950, region by regionUsual ageAbout five or six years old | the card’s sources (`cnh-753`) |
| Three Character Classic (its data section) | Credited toWang Yinglin, 1223 – 1296, now disputedLength356 lines of three charactersVocabularyAbout 500 different charactersOpening claimPeople are naturally good at birth | the card’s sources (`cnh-754`) |
| five grades of mourning (its data section) | Silk chart168 BCE, from a tomb at MawangduiEntered lawBy 196 CE or in 267 CE: scholars differHeaviest gradeZhancui: three years, as for a fatherLightest gradeSima: three months, as for a third cousin | the card’s sources (`cnh-756`) |
| Chen Clan Ancestral Hall (its data section) | Built1888 or 1890 – 1894Tablets counted1940 – 1941: more than 12,000Museum since1959Protected13 January 1988, as a national monument | the card’s sources (`cnh-757`) |
| Chinese calendar (its data section) | Year start fixed104 BCE, under the HanQing reform1644, by a Jesuit’s Western methodSolar adopted2 January 1912, by Sun Yat-senTypeLunisolar: moon months, leap months added | the card’s sources (`cnh-760`) |
| Suiyuan shidan (its data section) | AuthorYuan Mei, poet and gourmet (1716 – 1798)Published1792Contents12 sections, with 349 recipes by one countIts four heroesChicken, pork, fish and duck | the card’s sources (`cnh-761`) |
| Champa rice (its data section) | Seed sent out1012, from Fujian to the Yangtze regionSpread abroadAcross western Japan, c. 1300 – 1450Ripening timeAbout 100 daysNamed afterChampa, a kingdom in present-day Vietnam | the card’s sources (`cnh-762`) |
| Classic of Tea (its data section) | AuthorLu Yu (733 – 804 CE)Writtenc. 780 CE, by one datingLengthThree volumes, ten chaptersBest waterFrom mountains, then rivers, then wells | the card’s sources (`cnh-763`) |
| baijiu (its data section) | In a court book1330, as alaji, for the Mongol courtMain grainSorghum, a key grain for about 750 yearsStarterQu, a mix of yeasts, moulds and bacteriaUsual strengthAbove 40% alcohol | the card’s sources (`cnh-764`) |
| mandarin square (its data section) | First rules5 July 1391, under the MingQing rules1652, putting badges on an outer jacketIn use until1912, when the empire endedCreaturesBirds for civil officials, beasts for officers | the card’s sources (`cnh-765`) |
| Nanjing City Wall (its data section) | Begun1366, or 1368 by another accountFinished1386, or 1393 with all four ringsStormed19 July 1864, after a mine breached itMain wall35.267 km (21.9 mi), 25.091 km standing | the card’s sources (`cnh-767`) |
| ward-and-market system (its data section) | Drum lawAbout 636 CE, for the street curfewHours extended965 CE, Song markets until midnightWards108 in Chang’an, later 110, and two marketsCurfew penalty20 strokes for being out at night | the card’s sources (`cnh-768`) |
| tai chi (its data section) | Chen Wangting1597 – 1664, often credited as founderSimplified form1956, by the state sports bureauUNESCO list17 December 2020PrincipleSoftness overcomes force, as yin and yang | the card’s sources (`cnh-770`) |
| 1953 Chinese census (its data section) | Ordered3 April 1953Census momentMidnight at the end of 30 June 1953Results issued1 November 1954Mainland count582.6 million people | the card’s sources (`cnh-771`) |
| Huguang fills Sichuan (its data section) | War and ruin1633 – 1681Land order1649Main influx1671 – 1776, by one accountSettlersFrom more than ten provinces | the card’s sources (`cnh-772`) |
| Ethnic Classification Project (its data section) | Names reportedOver 400, in the census of 1953Field survey1954Last recognisedThe Jino, 1979Official list56: the Han and 55 minorities | the card’s sources (`cnh-773`) |
| Ordos Loop (its data section) | First taken215 BCE, by the QinRetaken127 BCE, by the HanMongols enterFirst lunar month, 1462PeaceApril 1571, with the Ming | the card’s sources (`cnh-777`; 1571 with `cnh-723`, `cnh-781`) |
| jimi system (its data section) | First case618 CEFully set up630 CEOfficial countAbout 800 prefectures, 738 CEMeaningHorse’s bridle and ox’s halter | the card’s sources (`cnh-778`) |
| Rouran Khaganate (its data section) | State founded402 CEDefeated429 CE, by the Northern WeiTribute promised478 CEDestroyed552 – 555 CE, by the Türks | the card’s sources (`cnh-779`) |
| Shatuo (its data section) | Joined the Tang808 CEFirst dynasty923 CE, the Later TangThird dynastyEnded 951 CE, the Later HanClan surnameZhuxie, then Li by imperial gift | the card’s sources (`cnh-780`) |
| Manchu people (its data section) | Named12 November 1635, by Hong TaijiTook Beijing6 June 1644, founding Qing rule thereRule ended12 February 1912Population10,423,303 in mainland China, 2020 census | the card’s sources (`cnh-782`) |
| Hui people (its data section) | Major rising1856 – 1873In YunnanRegion founded25 October 1958Population11,377,914 in China (2020 census)Faith and speechIslam; mostly local Chinese | the card’s sources (`cnh-787`) |
| Great Mosque of Xi'an (its data section) | Claimed founding742 CE, on a disputed stone tabletGreat rebuildingFrom 1392Protected1988, as a national monumentLayoutChinese courtyards in a line toward Mecca | the card’s sources (`cnh-788`) |
| Dian kingdom (its data section) | Activec. 500 – 109 BCE, by one studyRoyal seal given109 BCE, by Emperor Wu of HanSeal unearthedDecember 1956Known forBronze drums and cowrie containers | the card’s sources (`cnh-789`) |
| Miao people (its data section) | Major revolt1795 – 1797In western HunanPopulation11,067,929 in China (2020 census)Main groupsHmu, Qho Xiong, A Hmao and HmongHeartlandGuizhou, Hunan, Yunnan and Sichuan | the card’s sources (`cnh-790`) |
| Zhuang people (its data section) | Great revolt1052led by Nong ZhigaoRegion founded5 March 1958GuangxiName rewritten12 October 1965Population19,568,546China, 2020 census | the card’s sources (`cnh-791`) |
| Yi people (its data section) | Region founded1 October 1952LiangshanSlavery endedFrom 1956by the Democratic ReformsScript approved1 October 1980SichuanPopulation9,830,327China, 2020 census | the card’s sources (`cnh-792`) |
| Baiyue (its data section) | Name in useFrom the 3rd century BCEQin conquest214 BCEmade into three commanderiesMeaning‘The Hundred Yue’HomelandSouthern China and northern Vietnam | the card’s sources (`cnh-793`) |
| tusi (its data section) | BeganUnder the Yuan dynastyAbolition drive1723 – 1735under the Yongzheng emperorLate grants1886YunnanRanksFive grades of title under the Ming | the card’s sources (`cnh-794`) |
| Willow Palisade (its data section) | Old line1654 in the west, 1672 in the eastNew lineBy 1683gates dated 1681Full ban1740, on Han civilian migrationLengthAbout 1,300 km (808 miles) | the card’s sources (`cnh-795`) |
| Lifan Yuan (its data section) | Founded1636, as the Mongol OfficeRenamed1638, as the Lifan YuanBecame ministry6 November 1906, by imperial edictRankLevel with the Six Boards | the card’s sources (`cnh-796`) |
| yeonhaengsa (its data section) | Imposed1637, by the peace treaty with the QingMerged1645, into one regular embassy a yearLast sent12 July 1894, from Seoulits last members home on 25 May 1895SizeOften more than 300 people | the card’s sources (`cnh-797`) |
| Ming–Hồ War (its data section) | War decided29 April 1406Invaded19 November 1406Capitals fell20 and 26 January 1407Ended16–17 June 1407with the capture of Hồ Quý Ly and his sons | the card’s sources (`cnh-798`) |
| King of Na gold seal (its data section) | Granted57 CE, in the standard viewFound12 April 178423rd day of the second month, old calendarMaterialAbout 95% gold, 108.7 gramsHandleA coiled snake | the card’s sources (`cnh-799`) |
| regional ethnic autonomy (its data section) | First region1 May 1947Inner MongoliaLaw adopted31 May 1984In force 1 October 1984Law amended28 February 2001Areas155, at the end of 2003five regions, 30 prefectures, 120 counties | the card’s sources (`cnh-800`) |

## Land, trade and money, philosophy and religion (the ninth hundred)

Filled batch by batch from `cnh-801` (B81 on). The ninth hundred is three themed decks: land, trade and money (`cn-economy`),
Chinese philosophy (`cn-thought`) and religion and ritual (`cn-religion`), so a card here often dates a text, a school or a cult
across several dynasties, and a text is dated by its making or its first attestation, never by its traditional author's life.
The earlier snapshots of its thirty-three individuals (the thinkers, the translators and the founders) are pinned below to their lines as they stood on main on 2026-11-19
(the years only; ages, days and months left out), and are not rows of this table. Dates already set elsewhere that this hundred
must agree with: the Qin unification 221 BCE (`cnh-191`); the supremacy of Confucianism 136 BCE (`cnh-238`) and Dong Zhongshu
(`cnh-237`); the White Horse Temple's traditional 68 CE (`cnh-267`); the Northern Wei 386 – 534 CE (`cnh-330`); the Grand Canal's
main works 605 – 610 CE (`cnh-350`); Wu Zetian emperor from 690 CE (`cnh-371`); Xuanzang's journey 629 – 645 CE
(`cnh-388`); the persecution of 845 CE (`cnh-389`); the Song 960 – 1279 (`cnh-421`); the jiaozi office opened 12 January 1024 in the year usually given as 1023 (`cnh-436`, `cnh-801`);
Zhu Xi 1130 – 1200 and the Neo-Confucian masters 1017 – 1200 (`cnh-459`, `cnh-460`); Matteo Ricci in China 1582 – 1610 (`cnh-527`);
Wang Yangming (`cnh-528`); the Treaty of Nanking 29 August 1842 (`cnh-562`); the kaizhong 1370 / 1492 (`cnh-718`, `cnh-747`).

| event | the collection says | source |
|---|---|---|
| Song economic revolution | Dated: c. 750 – 1100 CE / Also dated: 960 – 1127 CE | the card’s sources (`cnh-801`) |
| Qimin yaoshu | Completed: c. 533 – 544 CE | the card’s sources (`cnh-802`) |
| the Hemudu culture dated / also dated | c. 7000 – 5300 BP / c. 7000 – 5000 BP | Eda; Xie (`cnh-803`) |
| Zhengguo Canal | Completed: 246 BCE / Successor: 95 BCE, a new canal with a higher intake / Rebuilt: 20 June 1932, as the Jinghui Canal | the card’s sources (`cnh-804`) |
| Pan Jixun | Birth: 1521 / Third term: From March 1578; works completed March 1580 / Book: 1590, Hefang yilan, on river control / Death: 20 May 1595 (age 73–74) | the card’s sources (`cnh-805`) |
| Fish-scale registers | Early survey: 1387, or 1379 by a local history / Later survey: 1581, under the Wanli emperor / Last compiled: 1866, under the Qing | the card’s sources (`cnh-807`) |
| Rent resistance | Early revolt: 1448 – 1449, led by Deng Maoqi in Fujian / Ordinance: 1727, by the Qing central government | the card’s sources (`cnh-808`) |
| Ban liang | Qin first cast it c. 340 BCE or in the 330s BCE, possibly 336 BCE. Imperial coin from 221 BCE, eight zhu in 186 BCE, four zhu in 175 BCE. Replaced in 118 BCE or, on a different chronology, 119 BCE. | Thierry, Kakinuma, Lacouperie, Sima Qian and the British Museum (`cnh-809`). See also `cnh-176` and `cnh-249` for the conventional years. |
| Great Ming Treasure Note | First issued: 1375, by an office founded in 1374 / Silver tax: 1436, for southern tax grain | the card’s sources (`cnh-810`) |
| Sycee | Taxed in silver: 1436, for southern land tax due in grain / Single whip: 1581, silver taxes across the empire / Abolished: 5 April 1933, for the silver dollar | the card’s sources (`cnh-811`) |
| Hankou | River shifted: 1465 – 1470, linked to the town’s founding / Opened to trade: 9 March 1861, to British ships / Burned: 31 October 1911, on a Qing general’s order / Merged: 1927, with Wuchang and Hanyang | the card’s sources (`cnh-812`) |
| Caoyun | Canal repaired: 1411, on the Shandong stretch / Yearly quota: 4 million shi, fixed in 1472 / Sent by sea: 1826, 1.63 million shi in merchants’ ships / Canal route ends: 1901, late in the Qing | the card’s sources (`cnh-813`) |
| Sogdian Ancient Letters | Written: c. 313 CE; Letter 2 probably in June or July / Found: 1907, by Aurel Stein in a ruined watchtower | the card’s sources (`cnh-814`) |
| Shu brocade | Classic centre: c. 200 BCE – 900 CE / Loom models: c. 157 – 88 BCE, from a Chengdu tomb | the card’s sources (`cnh-815`) |
| Tea Horse Road | Tea agency: 1074, set up by the Song in Sichuan / Official road: 1397, the Ming route from Sichuan to Tibet / Bridge opened: 1706, over the Dadu River at Luding | the card’s sources (`cnh-816`) |
| Belitung shipwreck | Sailed: c. 825 – 850 CE / Found: 1998 | the card’s sources (`cnh-817`) |
| Maritime Trade Supervisorate | Song office: 971 CE / New offices: 999 CE / Office added: 1087 | the card’s sources (`cnh-818`) |
| Junk | Described: 1124, in a Song envoy’s report / Famous wreck: c. 1277, found near Quanzhou / Word in use: c. 1300, from the Malay jong | the card’s sources (`cnh-819`) |
| Comprador | Word attested: 1533 / Ports opened: by the treaty of 29 August 1842 / Famous holder: Tong King-sing, in Shanghai 1863 – 1873 | the card’s sources (`cnh-820`) |
| Qianzhuang | Guild formed: 1776 / Last in Hankou: 1952 | the card’s sources (`cnh-821`) |
| Yangzhou salt merchants | Silver for salt: 1492, in place of grain for the frontier / Rights inherited: 1617, under the syndicate system | the card’s sources (`cnh-822`) |
| Yunnan copper | Mining promoted: 1682 / State control: 1705 / Met mints’ needs: 1738, for the two central mints in Beijing / Peak output: 1764, about 9,000 tonnes by one estimate | the card’s sources (`cnh-823`) |
| Huang Daopo | Birth: c. 1245, by modern accounts / Taught weaving: c. 1295 – 1297 / Death: 1330 (age c. 84–85), by modern accounts / First written of: 1366, by Tao Zongyi | the card’s sources (`cnh-824`) |
| Great Divergence | Dated: 1700 – 1750 / Also dated: 1800 | the card’s sources (`cnh-825`) |
| Chinese philosophy | Early master: Confucius, 551 – 479 BCE by tradition / First sorted: into six schools, by Sima Tan (died 110 BCE) / Exam standard: Zhu Xi’s reading of the classics, 1313 – 1905 | the card’s sources (`cnh-826`) |
| Hundred Schools of Thought | Flourished: c. 500 – 221 BCE / Books burned: 213 BCE, on the advice of Li Si / First sorted: into six schools, by Sima Tan (died 110 BCE) | the card’s sources (`cnh-827`) |
| Confucius | Birth: 551 BCE, by tradition / Death: 479 BCE (age 71–72) | the card’s sources (`cnh-828`) |
| Analects | By tradition: compiled soon after 479 BCE, by his followers / Tomb copies: 59 and 55 BCE | the card’s sources (`cnh-829`) |
| Confucianism | Traced back to: Confucius, 551–479 BCE by tradition / Official study: Five Classics, from 136 BCE / Exam standard: Zhu Xi’s readings, 1313 – 1905 | the card’s sources (`cnh-833`) |
| Mencius | Birth: 372 BCE, by tradition, or c. 380 BCE / Death: 289 BCE (age 82–83), or c. 300 BCE | the card’s sources (`cnh-834`) |
| Xunzi | Birth: c. 310 BCE / Death: After 238 BCE (age c. 72 or more) | the card’s sources (`cnh-835`) |
| Gaozi | Birth: Shortly before 410 BCE, by one modern guess | the card’s sources (`cnh-836`) |
| Laozi | Birth: 604 BCE, by tradition / Made a god: By 165 – 166 CE, under the Later Han | the card’s sources (`cnh-837`) |
| Guodian Chu Slips | Buried: c. 300 BCE / Excavated: Late 1993 | the card’s sources (`cnh-838`) |
| Daoism | Religious body: 142 CE by tradition, the Celestial Masters / Canon edited: 1408 – 1445, under the Ming | the card’s sources (`cnh-841`) |
| Zhuangzi | Birth: c. 369 BCE, by the usual reckoning / Death: c. 298 BCE (age c. 70–71), or c. 280 BCE | the card’s sources (`cnh-842`) |
| Mozi | Birth: c. 476 or c. 460 BCE, both estimates / Active: c. 430 BCE, as founder of the Mohists / Death: c. 390 BCE | the card’s sources (`cnh-843`) |
| Mohism | Founder: Mozi, active c. 430 BCE / At its height: c. 400 – 200 BCE | the card’s sources (`cnh-844`) |
| Legalism | Reforms in Qin: After 359 BCE, by Shang Yang / Named: Before 110 BCE, by Sima Tan, as fajia | the card’s sources (`cnh-845`) |
| Han Feizi | Birth: c. 280 BCE / Death: 233 BCE (age c. 46–47) | the card’s sources (`cnh-846`) |
| School of Names | Named: c. 200 – 100 BCE, by Han scholars | the card’s sources (`cnh-847`) |
| Zou Yan | Birth: c. 305 BCE / Death: c. 240 BCE (age c. 64–65) | the card’s sources (`cnh-850`) |
| Ten Wings | Written: c. 500 – 100 BCE / Oldest copy: c. 175 BCE, on silk, in part | the card’s sources (`cnh-851`) |
| Xiping Stone Classics | Ordered: 175 CE, in the third month / Finished: 183 CE / Wrecked: From 190 CE, only fragments survive | the card’s sources (`cnh-852`) |
| Great Learning | Composed: c. 300 – 200 BCE / Set for exams: 1313, until they ended in 1905 | the card’s sources (`cnh-853`) |
| White Tiger Discussions | Precedent: 51 BCE, in the Stone Canal Pavilion / Held: 79 CE, ordered in the eleventh month | the card’s sources (`cnh-854`) |
| Liu Xin | Birth: c. 53 or 46 BCE / Catalogue: 7 – 1 BCE, the Seven Summaries / Office: 9 CE, National Master to Wang Mang / Death: 23 CE (age c. 67–75) | the card’s sources (`cnh-855`) |
| Wang Bi | Birth: 226 CE / Death: 249 CE (age 22–23) | the card’s sources (`cnh-856`) |
| Li Ao | Birth: 772 CE, or 774 CE / Passed exams: 798 CE (age 23–26) / Death: 836 CE (age 61–64), or 841 CE | the card’s sources (`cnh-857`) |
| Zhang Zai | Birth: 1020 / Called to court: 1069 (age 48–49) / Chief work: Zhengmeng, ‘Correcting Ignorance’, finished in 1076 / Death: 1077 (age 56–57) | the card’s sources (`cnh-858`) |
| Taijitu shuo | Written: By 1073, the year its author died / Edited: 1169, by Zhu Xi / Anthologised: 1175, at the head of a famous collection | the card’s sources (`cnh-859`) |
| Cheng Yi | Birth: 1033 / Works banned: 1102 (age 68–69) / Death: 1107 (age 73–74) | the card’s sources (`cnh-860`) |
| Wang Fuzhi | Birth: 7 October 1619 / Hermit: From 1651 (age 31), after fighting the Manchus / Death: 18 February 1692 (age 72) | the card’s sources (`cnh-861`) |
| Lu Jiuyuan | Birth: 1139 / Goose Lake: Debated Zhu Xi, 1175 (age 35–36) / Death: 18 January 1193 (age 53–54) | the card’s sources (`cnh-862`) |
| Yan Ruoqu | Birth: 11 November 1636 / Death: 9 July 1704 (age 67) / Chief book: Shangshu guwen shuzheng, first printed 1745 | the card’s sources (`cnh-864`) |
| Huang Zongxi | Birth: 24 September 1610 / Political book: Mingyi daifanglu, 1662 – 1663 (age 51–53) / History: Mingru xue’an, compiled 1676 (age 65–66) / Death: 12 August 1695 (age 84) | the card’s sources (`cnh-865`) |
| Quanxue pian | Published: 1898, by Zhang Zhidong | the card’s sources (`cnh-866`) |
| New Confucianism | Early landmarks: 1921 and 1932, by Liang Shuming and Xiong Shili / Manifesto: 1 January 1958, by four thinkers | the card’s sources (`cnh-867`) |
| Wenchang Dijun | Title raised: 1316: Wenchang Dijun, ‘Imperial Sovereign Wenchang’ / State worship: 1801, under the Qing | the card’s sources (`cnh-868`) |
| Qingming Festival | Public holiday: First held on 4 April 2008 | the card’s sources (`cnh-869`) |
| Dongyue Dadi | Made king: 725 CE: ‘King Equal to Heaven’ / Made emperor: 1011, under the Song / Titles removed: 1370, by the first Ming emperor | the card’s sources (`cnh-870`) |
| City God | Cult arose: c. 220 – 589 CE, date debated / Titles granted: 7 February 1369, to all, by the first Ming emperor / Titles removed: 29 June 1370 | the card’s sources (`cnh-871`) |
| Luopan | Needle attested: 1041, in a manual on siting graves / Deviation noted: by 1095, slightly east of south | the card’s sources (`cnh-872`) |
| Chinese almanac | Printing ban: 29 December 835 CE / Dated copy: 877 CE, printed, found at Dunhuang / Imperial guide: 1741, replacing one of 1683 | the card’s sources (`cnh-873`) |
| Fengshan | First certain: 110 BCE, by Emperor Wu of Han / Last held: 1008, by Emperor Zhenzong of Song | the card’s sources (`cnh-874`) |
| Temple of Heaven | Completed: 1420, under the Yongle Emperor / Cults separated: 1530: Heaven here, Earth to the north / Hall burned: September 1889, struck by lightning / World Heritage: 30 November – 5 December 1998 | the card’s sources (`cnh-875`) |
| Lingbao | Released: c. 400 CE, by Ge Chaofu / Catalogued: 437 CE, by Lu Xiujing | the card’s sources (`cnh-876`) |
| Zhang Daoling | Birth: 34 CE, by tradition / Revelation: 142 CE (age 107–108), by tradition / Death: 156 CE (age 121–122), by tradition / First evidence: 173 CE, an inscribed stone naming the movement | the card’s sources (`cnh-877`) |
| Baopuzi | Author: Ge Hong, 283 – 343 CE / Written: c. 317 – 320 CE | the card’s sources (`cnh-878`) |
| Daozang | First printed: 1119, under the Song / Burned: 1281, by order of Kublai Khan / Ming canon: Printed 1445, enlarged 1607 | the card’s sources (`cnh-879`) |
| White Cloud Temple | Founded: 1228; Qiu Chuji buried here 10 August / Canon reprinted: 1923 – 1926, from the temple’s own copy | the card’s sources (`cnh-880`) |
| Wang Zhe | Birth: 11 January 1113 / Conversion: 1159 (age 46) / Began mission: 3 September 1167 (age 54) / Death: 22 January 1170 (age 57) | the card’s sources (`cnh-881`) |
| Chinese Buddhism | First evidence: 65 CE, an imperial edict / Key translations: from 402 CE, by Kumarajiva’s team / Great purge: 845 CE, under Emperor Wuzong | the card’s sources (`cnh-882`) |
| An Shigao | At work: from 148 CE / Death: c. 170 CE | the card’s sources (`cnh-883`) |
| Dharmaraksa | Birth: c. 233 CE / First dated work: 267 CE (age c. 33–34) / Lotus Sutra: 15 September – 6 October 286 CE / Death: c. 310 CE (age c. 76–77) | the card’s sources (`cnh-884`) |
| Kumarajiva | Birth: 344 or 350 CE / Captured: 383 CE (age c. 33–39) / Bureau opened: 402 CE (age c. 52–58) / Death: 15 September 409 or 28 May 413 CE | the card’s sources (`cnh-885`) |
| Daoxuan | Birth: 596 CE / Biographies: 645 CE (age 48–49) / Head monk: 658 CE (age 61–62) / Death: 667 CE (age 70–71) | the card’s sources (`cnh-886`) |
| Zhiyi | Birth: 538 CE / Entered Tiantai: 575 CE (age 36–37) / Named Wise One: 591 CE (age 52–53) / Death: 597 or 598 CE (age 58–60) | the card’s sources (`cnh-887`) |
| Fazang | Birth: 643 CE / New sutra text: 699 CE (age 55–56) / Death: 712 CE (age 68–69) | the card’s sources (`cnh-888`) |
| Huiyuan | Birth: 334 CE / Pure Land vow: 11 September 402 CE (age 67–68) / Treatise: 404 CE (age 69–70), on not bowing to kings / Death: 13 September 416 CE (age 81–82) | the card’s sources (`cnh-889`) |
| Chan Buddhism | Founder named: 547 CE, first mention of Bodhidharma / Southern claim: 730 CE, Huineng called sixth patriarch / Key scripture: c. 780 CE, the Platform Sutra | the card’s sources (`cnh-890`) |
| Baizhang Huaihai | Birth: 749 CE, or 720 CE by tradition / Death: 814 CE (age 64–65 or 93–94) / Rules credited: by 988 CE, 174 years after his death | the card’s sources (`cnh-891`) |
| Dazu Rock Carvings | Earliest dated: 650 – 655 CE / Main carving: 892 – 1252 CE, with a break / World Heritage: 4 December 1999 | the card’s sources (`cnh-892`) |
| Mogao Caves | First cave: 366 CE, by tradition / Oldest standing: c. 410 – 440 CE, by one study / Library Cave: found in 1900 by Wang Yuanlu | the card’s sources (`cnh-893`) |
| Mount Wutai | Court envoys: 661 and 662 CE / First book on it: c. 679 – 684 CE / World Heritage: 26 June 2009 | the card’s sources (`cnh-894`) |
| Emperor Taiwu of Northern Wei | Birth: 408 CE / Accession: 27 December 423 CE / Persecution: ordered in 446 CE (age 37–38) / Death: 11 March 452 CE (age 43–44) | the card’s sources (`cnh-895`) |
| Great Cloud Sutra | Presented: 690 CE, with a new commentary / Zhou proclaimed: 16 October 690 CE | the card’s sources (`cnh-896`) |
| Three teachings | Ranking debates: 568 – 574 CE, at the Northern Zhou court / Tang debates: 624 – 870 CE | the card’s sources (`cnh-897`) |
| Tianzhu shiyi | First manuscript: 1596 / Printed: 1603 | the card’s sources (`cnh-898`) |
| Nestorian Stele | Erected: 4 February 781 CE / Found: 1623 or 1625 / Moved: 2 October 1907 | the card’s sources (`cnh-899`) |
| Eternal Venerable Mother | Scroll: 1629, by the preacher Mingkong / Scripture: 1652, on her three ages / Edict: 23 April 1839 | the card’s sources (`cnh-900`) |

## Language, literature, art and science (the tenth hundred)

Filled batch by batch from `cnh-901` (B91 on). The tenth and last hundred opens with the last two religion cards
(`cn-religion`), then three themed decks: language and literature, art, architecture and music, and science, technology and
medicine, so a card here often dates a script, a book, a ware or an invention across several dynasties, and a text, a school or
a work of art is dated by its own making or its first attestation, never by its author's life. The earlier snapshots of its
fifteen individuals (the writers, painters, scholars and inventors) are pinned below to their lines as they stood on main on 2026-11-20 (the years only; ages, days and months left out),
and are not rows of this table. Dates already set elsewhere that this hundred must agree with: the Qin unification 221 BCE
(`cnh-191`); the Han 206 BCE – 220 CE (`cnh-213`); Cai Lun's paper presented 105 CE (`cnh-262`); Zhang Heng's seismoscope 132 CE
(`cnh-263`); the Orchid Pavilion gathering 353 CE (`cnh-319`); Tao Yuanming c. 365 – 427 CE (`cnh-320`); the Tang 618 – 907 CE
(`cnh-355`); Xuanzang's journey 629 – 645 CE (`cnh-388`); Li Bai 701 – 762 CE (`cnh-391`); the Song 960 – 1279 (`cnh-421`); Bi
Sheng's type 1041 – 1048 (`cnh-439`); the Ming 1368 – 1644 (`cnh-503`); Zheng He's voyages 1405 – 1433 (`cnh-514`); the *Siku
quanshu* ordered 1772 (`cnh-552`); the Boxer siege of 1900 (`cnh-572`); the New Culture Movement and Hu Shi's reform essay of
January 1917 (`cnh-586`, `cnh-588`); Lu Xun's "Diary of a Madman" 1918 (`cnh-589`); the Mogao Caves (`cnh-893`).

| event | the collection says | source |
|---|---|---|
| Three-Self Patriotic Movement: manifesto / founded / partner body | 28 July 1950 / 22 July – 6 August 1954, at a Beijing conference / China Christian Council, from 1980 | the card’s sources (`cnh-901`) |
| Chinese folk religion: revival began / unesco listing | 1978, as China began its reforms / 2009, for the worship of Mazu | the card’s sources (`cnh-902`) |
| four tones of Middle Chinese: described / in a rhyme book | Yongming era, 483 – 493 CE / the Qieyun, 601 CE | the card’s sources (`cnh-903`) |
| Chinese character classification: best-known list | 29 January 100 CE, in the Shuowen Jiezi | the card’s sources (`cnh-904`) |
| Stone Drums: dated / found / taken north | c. 500 – 400 BCE, by one study / c. 600 CE / after the Northern Song fell in 1127 | the card’s sources (`cnh-905`) |
| small seal script: made official / stones set up / later record | 221 BCE, by the First Emperor / 219 BCE, on Mount Yi and Mount Tai / 9,353 entries in the Shuowen Jiezi | the card’s sources (`cnh-906`) |
| Clerical script: in office use / dominant / famous example | 221 – 206 BCE, under the Qin / 206 BCE – 220 CE, under the Han / 148 CE, the Stone Gate Eulogy | the card’s sources (`cnh-907`) |
| Regular script: in common use / matured | 220 – 420 CE, under the Wei and Jin / 618 – 907 CE, under the Tang | the card’s sources (`cnh-908`) |
| Classical Chinese: model period / reform urged / schools switch | Warring States, 475 – 221 BCE / January – February 1917 / ordered 12 January 1920, from that autumn | the card’s sources (`cnh-909`) |
| Fangyan: credited to / compiled / size | Yang Xiong (53 BCE – 18 CE) / 27 years’ work, unfinished c. 14 – 18 CE / 13 books, 675 entries | the card’s sources (`cnh-910`) |
| Zhongyuan Yinyun: completed / rhyme groups | 1324 / 19, named in pairs of characters | the card’s sources (`cnh-911`) |
| Qieyun: compiled / enlarged | 601 CE / as the Guangyun, 1008 or 1007 – 1011 | the card’s sources (`cnh-912`) |
| Kangxi Dictionary: ordered / completed / arranged by / size | 7 April 1710, by the Kangxi Emperor / 1716, with a preface dated 10 May / 214 radicals, then number of strokes / 47,035 to about 49,000 characters | the card’s sources (`cnh-913`) |
| Shuowen Jiezi: postface dated / presented / contents / arrangement | 29 January 100 CE / 19 October 121 CE, by the author’s son / 9,353 characters and 1,163 variants / 540 headings | the card’s sources (`cnh-914`) |
| Latinxua Sin Wenz: work begun / adopted / yan’an trials | 1928, in the Soviet Union / September 1931, at Vladivostok / October 1940 – 1943, in winter schools | the card’s sources (`cnh-915`) |
| Simplified Chinese characters: first table / scheme approved / second draft | August 1935, halted in February 1936 / 28 January 1956 / 20 December 1977, withdrawn 24 June 1986 | the card’s sources (`cnh-916`) |
| Pinyin: approved / un approval / us libraries / made up of | 11 February 1958, by the National People’s Congress / 1977, for writing Chinese place names / 1 October 2000, in place of Wade-Giles / 26 letters and marks for four tones | the card’s sources (`cnh-917`) |
| Yiwenzhi: collation begun / seven summaries / abridged by / totals | 26 BCE, under Liu Xiang / 7 – 1 BCE, by Liu Xin / Ban Gu, 32 – 92 CE / 38 categories, 596 authors or lineages, 13,269 rolls | the card’s sources (`cnh-918`) |
| Three Hundred Tang Poems: compiled / first printed / contents | c. 1763, as a family school reader / 1764 / 310 poems by 77 poets | the card’s sources (`cnh-919`) |
| Nineteen Old Poems: collected / form | c. 530 CE, in the Wen Xuan / five-character lines, 1,270 characters in all | the card’s sources (`cnh-920`) |
| Sima Xiangru: birth / called to court / envoy missions / death | c. 179 BCE / c. 137 BCE (age c. 41–42) / c. 133 – 132 BCE, to the south-west / 117 BCE (age c. 61–62), or 118 BCE | the card’s sources (`cnh-921`) |
| Cipai: early evidence / handbook / example | 906 – 940 CE, lyrics found at Dunhuang / 1715, with 826 tunes in 2,306 forms / ‘Like a Dream’: 33 syllables in seven lines | the card’s sources (`cnh-922`) |
| Ma Zhiyuan: birth / famous play / death / plays | c. 1250, or c. 1260 / Late 13th century, Autumn in the Han Palace / c. 1321 (age c. 61–71), certainly by 1324 / 15 written, seven surviving | the card’s sources (`cnh-923`) |
| Eight Masters of the Tang and Song: members lived / anthology | 768 CE – 1112 / 1579, preface to Mao Kun’s selection | the card’s sources (`cnh-924`) |
| Peach Blossom Spring: set in / written | 376 – 396 CE, the Taiyuan reign / c. 421 CE, a modern estimate | the card’s sources (`cnh-925`) |
| Lienü zhuan: compiled / first printed | 1st century BCE, by tradition for Emperor Cheng / with a preface of 1036 or 1063 | the card’s sources (`cnh-926`) |
| Soushen ji: compiled / present text / size | c. 317 – 336 CE, by one study / printed in 1603, after a late Ming rebuilding / 30 scrolls at first, 464 items in 20 now | the card’s sources (`cnh-927`) |
| Four Great Classical Novels: name first found / state editions / in today’s sense | 14 February 1919, for four other books / 1952 – 1954 / By 1981, in a scholar’s book | the card’s sources (`cnh-928`) |
| Water Margin: first printed / banned / heroes | c. 1500 – 1550, for readers near the court / 1642, as a manual for bandits / 108 outlaws led by Song Jiang | the card’s sources (`cnh-929`) |
| Journey to the West: real journey / whole novel out | 629 – 645 CE / 1592, Nanjing, in 100 chapters | the card’s sources (`cnh-930`) |
| Jin Ping Mei: in manuscript / preface dated | Perhaps by 24 September 1596 / 28 December 1617 – 25 January 1618 | the card’s sources (`cnh-931`) |
| Dream of the Red Chamber: in manuscript / author’s death / first printed | From 1754, about 80 chapters / 1763 or 1764, unfinished / 27 December 1791 preface; 120 chapters | the card’s sources (`cnh-932`) |
| Strange Tales from a Chinese Studio: preface dated / author’s death / first printed / full count | Spring 1679 / 25 February 1715, before it was printed / 1766, with 431 stories / 491 stories by one count, 499 by another | the card’s sources (`cnh-933`) |
| Peony Pavilion: author / preface dated | Tang Xianzu, 1550–1616 / Autumn 1598 | the card’s sources (`cnh-934`) |
| Wenxin Diaolong: completed / oldest print / length | c. 500 CE, by one estimate / 1355 / 50 chapters | the card’s sources (`cnh-935`) |
| Bamboo and wooden slips | Main use c. 450 BCE to the early 4th century CE. Funeral lists for Marquis Yi c. 433 BCE. Cai Lun presented paper in 105 CE and slips remained in use as late as the 7th century CE. | Liu et al., Habberstad, *Hou Hanshu* and Staack (`cnh-936`). See also Guodian (`cnh-838`). |
| Wang Yuanlu: birth / found cave / sold scrolls / death | c. 1849 / 22 June 1900 (age c. 50–51) / 29 May 1907 to Stein, 1908 to Pelliot / 3 June 1931 (age c. 81–82) | the card’s sources (`cnh-937`) |
| Tianyi Pavilion: built / worst theft / made a museum | 1561 – 1566 / 1914, almost half its best titles / 1994 | the card’s sources (`cnh-938`) |
| Diary of a Madman: written / printed | April 1918, the date at its close / 15 May 1918 | the card’s sources (`cnh-939`) |
| Scar literature: early story / name story / term first used / gave way to | November 1977, The Class Teacher / 11 August 1978, The Scar / 2 September 1978, at a magazine’s seminar / ‘Reflective literature’, by the early 1980s | the card’s sources (`cnh-940`) |
| Hu Feng: birth / report / arrest / death | 2 November 1902 / July 1954 (age 51) / 18 May 1955 (age 52), freed 1978 or 1979 / 8 June 1985 (age 82) | the card’s sources (`cnh-941`) |
| Arthur Waley: birth / british museum / first big book / death | 19 August 1889 (16 August in his obituary) / 1913 – 1929 / 1918 (age 28–29) / 27 June 1966 (age 76) | the card’s sources (`cnh-942`) |
| Six principles of Chinese painting: earlier dating / later dating / ranking | c. 490 – 500 CE, under the Southern Qi / c. 502 – 519 CE, under the Liang / 27 painters in six classes | the card’s sources (`cnh-943`) |
| Lantingji Xu: gathering / poems | 22 April 353 CE / 37 or 41, by 26 poets | the card’s sources (`cnh-944`) |
| Four Treasures of the Study, preface and name | Su Yijian’s preface, ninth lunar month of 986 CE. Mei Yaochen (1002–1060) uses the name in a poem. | Siku notice to Wenfang sipu and Zhang 2017, 171–76 (`cnh-945`) |
| Wu Daozi: birth / at court / jialing mural / death | c. 685 – 690 CE / c. 720 – 750 CE / c. 750 CE (age c. 60–65) / c. 758 – 760 CE (age c. 68–75) | the card’s sources (`cnh-946`) |
| Mustard Seed Garden Manual of Painting: part 1 / parts 2 and 3 | 1679, on landscape / 1701, or 1687 in one account | the card’s sources (`cnh-947`) |
| Huang Quan: birth / six cranes mural / at court / death | c. 900 CE, or 903 CE / 944 CE (age c. 40–44) / To 965 CE, for the rulers of Shu / 965 CE (age c. 61–65) | the card’s sources (`cnh-948`) |
| Night Revels of Han Xizai: original / surviving copy | c. 900 – 1000 CE, by Gu Hongzhong / c. 1127 – 1279, by one curator’s view | the card’s sources (`cnh-949`) |
| Four Masters of the Yuan dynasty: lives / famous scroll | 1269 – 1385, first birth to last death / Huang’s Fuchun Mountains, c. 1347 – 1350 | the card’s sources (`cnh-950`) |
| Handscroll: painted by / usual height / illustrated | 4th century CE / 23 – 36 centimetres (9 – 14 inches) / 1508 | the card’s sources (`cnh-951`) |
| Xiling Seal Society: founded / first president | 1904, in late autumn by its own story / Wu Changshuo, elected in 1913 | the card’s sources (`cnh-952`) |
| Mao Gong ding | King Xuan reigned c. 827 – 782 BCE. Škrabal dates the casting to the late ninth century BCE. Reportedly found late in the Daoguang reign, which ended in 1850. Height 53.8 cm (21.2 in), weight 34.7 kg (76.5 lb). The museum lists 499 characters for the rubbing and 500 for the vessel. | National Palace Museum and Škrabal (`cnh-953`) |
| Jade burial suit, period / personal prohibition / tomb entered | Han dynasty, 206 BCE – 220 CE / 24 November 222 CE, for the Wei emperor’s own tomb / 22 May or June 1968, accounts differ | the card’s sources (`cnh-954`) |
| Ding ware: made / most admired | c. 800 – 1300 CE, late Tang to Yuan / 1111 – 1125 CE, by a guide of 1387 | the card’s sources (`cnh-955`) |
| Longquan celadon: dated pieces / shipwreck / unesco listing | c. 1000 – 1450, Northern Song to early Ming / 1323, over 12,000 pieces aboard, by one count / 28 September – 2 October 2009 session | the card’s sources (`cnh-956`) |
| Blue and white pottery: early trial / Jingdezhen / dated vases / private kiln ban | c. 825 – 850 CE, stoneware from Henan / after 1300, porcelain / fourth lunar month of 1351 (Tai gives 26 April, but neither British Museum transcription specifies the day) / 1 January 1439, repeated 22 January 1448 | the card’s sources (`cnh-957`) |
| François Xavier d'Entrecolles: birth / in china / two letters / death | 25 February 1663, or 1664 / from 24 June 1699 / 1 September 1712 (age 47–49); 25 January 1722 / 2 July 1741 (age 76–78) | the card’s sources (`cnh-958`) |
| Carved lacquer: forerunner / gifts to japan | c. 700 – 900 CE, scraped designs on leather armour / 1403, 1406 and 1407, from the Yongle emperor | the card’s sources (`cnh-959`) |
| Chinese embroidery: early finds / tang giant / heritage list | before 221 BCE, silks in a Chu tomb / c. 700 – 800 CE, Buddhist hanging 2.41 metres high / 20 May 2006, with the four famous styles | the card’s sources (`cnh-960`) |
| Huanghuali: early account / full name / in the wild | 3 April 1387, as huali, in a collectors’ guide / 1735, in the records of the Qing court / 2025, about 30 mature trees left on Hainan | the card’s sources (`cnh-961`) |
| Fujian tulou: first built / earliest record / world heritage | c. 1000 – 1300, by the official claim / 1558, according to one architect / 6 July 2008, for 46 buildings | the card’s sources (`cnh-962`) |
| dougong: earliest image / first written / song rules / qing rules | c. 310 BCE, on a bronze table base / 616 CE, in a Buddhist scripture / 1103, in the Yingzao fashi / 1734, in a new building manual | the card’s sources (`cnh-963`) |
| Giant Wild Goose Pagoda: founded / rebuilt / brick casing / size | 652 CE, planned in the third lunar month / 701 – 704 CE / 1573 – 1620 / Seven storeys, c. 64.5 m (212 ft) | the card’s sources (`cnh-964`) |
| Yuanye: written / printed | 1631, the year of the author’s preface / 1634, or 1635 by some accounts | the card’s sources (`cnh-965`) |
| Wu Liang Shrine: carved / honours / dug out | c. 150 CE, the traditional date / Wu Liang, who died on 4 July 151 CE / autumn 1786, by Huang Yi | the card’s sources (`cnh-966`) |
| Bianzhong: early sets / Marquis Yi | c. 1046 – 771 BCE, the Western Zhou / Buried no earlier than 433 BCE | the card’s sources (`cnh-967`) |
| Pipa: name explained / famous poem / music printed | 25 – 220 CE, in an Eastern Han dictionary / autumn 816 CE, by Bai Juyi / 1818, the first pipa anthology | the card’s sources (`cnh-968`) |
| Guqin: early form / strings / studs / illustrated | c. 433 BCE, ten strings / Seven / 13 small studs / Late 16th century | the card’s sources (`cnh-969`) |
| Kunqu: new style / proclaimed / on unesco’s list | 1500s, shaped by Wei Liangfu / 18 May 2001, by UNESCO / 4 November 2008 | the card’s sources (`cnh-970`) |
| Mei Lanfang: birth / stage debut / new york opening / death | 22 October 1894 / 17 August 1904 (age 9) / 17 February 1930 (age 35) / 8 August 1961 (age 66) | the card’s sources (`cnh-971`) |
| Dingjun Mountain: filmed / first showing | 1905, three scenes of an opera / 28 December 1905, by one account | the card’s sources (`cnh-972`) |
| Four Great Inventions: list of three / paper added / chinese name | October 1620, by Francis Bacon / 1893, by Joseph Edkins / 1930, coined by Xiang Da | the card’s sources (`cnh-973`) |
| Needham Question: first noticed / wartime talk / classic wording | c. 1938, by one account / At a meeting of 24 – 25 October 1944 / 1964, in an essay | the card’s sources (`cnh-974`) |
| Fangmatan: tomb 1 / tomb 5 / found | c. 300 BCE or 239 BCE, disputed / 179 – 141 BCE / April 1986, by forestry workers | the card’s sources (`cnh-975`) |
| woodblock printing: likely began / oldest dated / classics printed | c. 600 – 700 CE / 11 May 868 CE, the Diamond Sutra / 932 – 953 CE, under Feng Dao | the card’s sources (`cnh-976`) |
| Hua Sui: birth / first book / death | 1439 / 1490 (age 50–51) / 1513 (age 73–74) | the card’s sources (`cnh-977`) |
| gunpowder: early warning / fire arrows / oldest recipes | c. 800 – 900 CE, in a Daoist book / Shown at court in 969 CE, by later accounts / 1044, in a Song war manual | the card’s sources (`cnh-978`) |
| Heilongjiang hand cannon: likely made / found / size | c. 1288 / July 1970 / 34 cm long, 3.5 kg, bore 2.6 cm | the card’s sources (`cnh-979`) |
| compass: grave manual / iron fish / needle on silk / at sea | 1041, gives the needle’s bearing / 1044, floats with its head to the south / c. 1088, described by Shen Kuo / 1119, in a book by Zhu Yu | the card’s sources (`cnh-980`) |
| Mao Kun map: original drawn / book’s preface / to the throne | c. 1425 – 1430, by one estimate / 1621 / 1628, as part of the Wubei zhi | the card’s sources (`cnh-981`) |
| Dunhuang Star Chart: made / also dated / taken away / stars | c. 649 – 684 CE, by one study / c. 705 – 710 CE or c. 940 CE / 1907, by Aurel Stein / 1,339 in 257 groups, by one count | the card’s sources (`cnh-982`) |
| Beijing Ancient Observatory: platform / six instruments / looted / returned | 1442, brick, 14 metres (46 ft) high / 1669 – 1673, under Ferdinand Verbiest / 1900, by French and German troops / 1902 from France, 14 April 1921 from Germany | the card’s sources (`cnh-983`) |
| SN 185: appeared / vanished / likely remains | 7 December 185 CE / Probably 24 July – 23 August 187 CE / The gas shell RCW 86 | the card’s sources (`cnh-984`) |
| Taichu calendar: counts from / adopted / replaced / average month | 25 December 105 BCE, new moon and winter solstice / 21 June – 20 July 104 BCE, the fifth month / 85 CE, by the Sifen calendar / 29 43/81 days, about 29.53 | the card’s sources (`cnh-985`) |
| Zhoubi Suanjing: compiled / oldest notes / known for | c. 100 BCE – 100 CE, by one estimate / c. 200 – 300 CE, by Zhao Shuang / A right triangle with sides 3, 4 and 5 | the card’s sources (`cnh-986`) |
| Nine Chapters on the Mathematical Art: compiled / liu hui’s notes / contents | c. 200 BCE – 50 CE, date disputed / 263 CE, by a later history / 246 problems, with answers and rules | the card’s sources (`cnh-987`) |
| Zhu Shijie: life / first book / masterpiece | Dates unrecorded; one estimate is 1249 – 1314 / 1299, an introduction for beginners / 1303, Jade Mirror of the Four Unknowns | the card’s sources (`cnh-988`) |
| Ma Jun: active / famous chariot | Under Wei, 220 – 265 CE; life dates unrecorded / 235 CE, or within 233 – 237 CE | the card’s sources (`cnh-989`) |
| Zhaozhou Bridge: built / restored / main span | c. 595 – 605 CE / 1952 – 1958 / c. 37 m (121 ft), rising only c. 7.2 m | the card’s sources (`cnh-990`) |
| Ximen Bao: marquis served / credited with | Wen of Wei, reigned 445–396 or 424–387 BCE / 12 canals, though some credit Shi Qi | the card’s sources (`cnh-991`) |
| Dujiangyan: built / world heritage / land watered | c. 256 BCE, credited to Li Bing / Listed 29 November 2000, with Mount Qingcheng / 756,000 hectares, in a study of 2022 | the card’s sources (`cnh-992`) |
| Du Shi: governor / death | 31 – 38 CE, of Nanyang / 38 CE, in poverty | the card’s sources (`cnh-993`) |
| Drawloom: pattern looms / described / replaced | c. 150 – 100 BCE, oldest models, from a tomb / Early summer 1637, in a book on crafts / Early 1900s, by Jacquard looms | the card’s sources (`cnh-994`) |
| Fan Shengzhi shu: written / quoted / length | Late 1st century BCE / c. 533 – 544 CE, in the Qimin yaoshu / 18 sections, now lost | the card’s sources (`cnh-995`) |
| Traditional Chinese medicine: name in english / state colleges / who chapter | ‘Traditional Chinese Medicine’ first appeared in 1955 / First four opened in 1956 / Adopted 25 May 2019, in force 1 January 2022 | the card’s sources (`cnh-996`) |
| Acupuncture: early texts / bronze figures / unesco heritage | Buried in 168 BCE, moxibustion without needling / Cast in 1027 by Wang Weiyi / Listed on 16 November 2010 | the card’s sources (`cnh-997`) |
| Bencao Gangmu: finished / first printing / world register / contents | First draft in 1578 / Nanjing, 1590, 1593 or 1596; sources differ / UNESCO Memory of the World, 25 May 2011 / 52 scrolls, 1,892 drugs, 11,096 prescriptions | the card’s sources (`cnh-998`) |
| Huangdi Neijing: compiled / key edition / world register | c. 100 – 1 BCE, probably, from older texts / Wang Bing’s, 762 CE / UNESCO Memory of the World, 25 May 2011 | the card’s sources (`cnh-999`) |
| Tu Youyou: birth / malaria project / sample 191 / nobel prize | 30 December 1930 / Headed her institute’s group from January 1969 / 4 October 1971 (age 40) / 10 December 2015 (age 84) | the card’s sources (`cnh-1000`) |

## Chronology pins

The figures each refined card's date line must carry. One line per card, `cnh-NNN: figure; figure`. Only a
figure that is on the date line is pinned. Keep each pin aligned with the verified card, including a card edited by an administrator.

```chronology-pins
cnh-001: 900; 800; 200; 300
cnh-007: 2697; 100
cnh-022: 1200; 1300
cnh-031: 900; 1000
cnh-052: 7000; 1750; 1530
cnh-837: 604; 165; 166
cnh-834: 372; 380; 289; 300
cnh-957: 825; 850; 1300; 1351; 1439; 1448
cnh-963: 310; 616; 1103; 1734
cnh-967: 1046; 771; 433
cnh-002: 221
cnh-003: 200; 300
cnh-004: 139
cnh-005: 2852; 3322; 500; 100
cnh-006: 2737; 500; 100; 25; 220; 365
cnh-008: 2700; 2600; 135
cnh-009: 100
cnh-010: 2357; 2413; 2145
cnh-011: 2255; 2042
cnh-012: 2205; 1989; 900; 800
cnh-014: 139
cnh-013: 900; 800
cnh-015: 250; 139; 2007
cnh-016: 100
cnh-017: 100
cnh-018: 139
cnh-019: 300; 100; 141; 87
cnh-020: 400; 300
cnh-021: 91
cnh-023: 6,400
cnh-024: 84
cnh-025: 481
cnh-026: 433; 200; 100
cnh-027: 1500; 1300; 239; 1092
cnh-028: 300; 200; 100
cnh-029: 300; 77; 79; 89; 158
cnh-030: 1012; 1116
cnh-032: 800; 1000
cnh-033: 133
cnh-034: 76; 84
cnh-035: 217; 100
cnh-036: 900; 600; 217
cnh-037: 1738
cnh-038: 960; 987; 2009
cnh-039: 219; 220; 1725
cnh-040: 2852; 841
cnh-041: 7000; 1700
cnh-042: 7000; 5000
cnh-043: 7400; 5800; 4500
cnh-044: 7000; 5500
cnh-045: 5000; 3000
cnh-046: 4800
cnh-047: 4500; 3000
cnh-048: 3300; 2300
cnh-049: 3300; 2300
cnh-050: 2600; 1900
cnh-051: 20,000; 19,000; 9000; 7000; 5000; 3000
cnh-053: 1700; 1000; 1200
cnh-054: 2205; 2070; 1600
cnh-055: 2079
cnh-056: 475; 221
cnh-057: 2196
cnh-058: 1600
cnh-059: 317; 322
cnh-060: 299; 279
cnh-061: 1926; 1941
cnh-062: 1750; 1530; 1959
cnh-063: 1750; 1530; 1959
cnh-064: 1750; 1530; 1600; 1500
cnh-065: 2070; 1600; 1046; 1996; 2000; 2022
cnh-066: 1600; 1046; 1250
cnh-067: 100
cnh-068: 1600
cnh-069: 1250; 1046; 1928; 1937
cnh-070: 1300; 1046
cnh-071: 1250; 1046
cnh-072: 1250; 1046
cnh-073: 1250; 1192
cnh-074: 1200; 1976
cnh-075: 1200
cnh-076: 1600; 1046
cnh-077: 1250
cnh-078: 1250; 1046
cnh-079: 1250; 1046
cnh-080: 1250; 1046
cnh-081: 1600; 221
cnh-082: 1600; 1500; 256
cnh-083: 1600; 1500; 1200
cnh-084: 1500; 1300; 1200
cnh-085: 1600; 1046; 1200; 755
cnh-086: 1200; 1046
cnh-087: 1250; 1046
cnh-088: 1600; 1046; 1250
cnh-089: 1509; 1315
cnh-090: 1500; 1300
cnh-091: 1600; 1046
cnh-092: 1600; 1046
cnh-093: 1250; 1046
cnh-094: 1250; 1046; 200
cnh-095: 1500; 1000; 1200
cnh-096: 1600; 1046
cnh-097: 3300; 2000
cnh-098: 1250; 1046
cnh-099: 1250; 1046
cnh-100: 1250; 1046
cnh-102: 1046
cnh-113: 1099; 1050
cnh-114: 1049; 1043; 1046
cnh-115: 1042; 1036
cnh-132: 976; 922
cnh-133: 877; 841; 828
cnh-135: 827; 782; 789
cnh-136: 781; 771
cnh-137: 781; 771
cnh-147: 685; 643; 667; 651
cnh-148: 685; 645
cnh-149: 655; 636; 628; 632
cnh-151: 613; 591; 597
cnh-159: 496; 465; 473
cnh-166: 400
cnh-167: 445; 396; 424; 387; 406; 403
cnh-168: 390; 359; 340; 338
cnh-174: 325; 299; 307; 296; 295
cnh-182: 278; 260; 257
cnh-186: 340; 278
cnh-189: 227
cnh-192: 259; 210; 247; 221
cnh-195: 280; 208
cnh-247: 6; 9
cnh-248: 9; 12
cnh-249: 118; 621
cnh-270: 189; 190; 192
cnh-201: 217; 1975
cnh-202: 213; 212
cnh-203: 220; 212
cnh-204: 214
cnh-205: 220; 214
cnh-206: 221; 215; 214; 210
cnh-207: 272; 214
cnh-208: 247; 246; 210
cnh-209: 1974
cnh-210: 219; 210; 955
cnh-221: 180; 167; 157; 141
cnh-222: 154
cnh-224: 133; 127; 121; 119
cnh-225: 209; 51; 48; 89
cnh-227: 198; 133
cnh-228: 123; 119
cnh-229: 138; 119
cnh-223: 156; 141; 136; 111; 108; 87
cnh-226: 209; 200
cnh-230: 138
cnh-246: 45; 9; 23
cnh-250: 11; 69
cnh-251: 18; 25; 27
cnh-252: 23
cnh-253: 25; 220
cnh-254: 25; 57
cnh-255: 25; 36
cnh-261: 45; 117
cnh-262: 105; 121
cnh-263: 78; 132; 139
cnh-265: 141; 159
cnh-264: 134; 92; 132
cnh-256: 190
cnh-257: 73; 91; 102
cnh-258: 60; 74; 91; 107
cnh-259: 79; 92
cnh-267: 289
cnh-268: 184; 185
cnh-269: 184
cnh-276: 208; 209
cnh-277: 220; 249; 263; 266
cnh-278: 187; 217; 220; 226
cnh-279: 221; 223; 234; 263
cnh-280: 161; 214; 221; 222; 223
cnh-286: 200; 219; 220; 1615
cnh-287: 141; 196; 264
cnh-288: 220
cnh-289: 179; 238; 249; 251; 266
cnh-290: 280; 429
cnh-281: 181; 207; 223; 228; 234
cnh-282: 207; 219
cnh-283: 228; 229; 234
cnh-284: 222; 229; 280
cnh-285: 182; 200; 208; 229; 252
cnh-291: 1522; 184; 280
cnh-292: 264; 271; 280
cnh-293: 266; 280; 311; 316; 317; 420
cnh-294: 266; 268; 280; 290
cnh-295: 279; 280
cnh-296: 280; 485
cnh-297: 291; 301; 306
cnh-298: 220; 589; 907
cnh-299: 240; 249; 420
cnh-300: 205; 262; 305
cnh-605: 1868; 1912; 1917; 1923; 1940
cnh-608: 1893; 1943; 1949; 1976
cnh-615: 1898; 1946; 1949; 1976
cnh-616: 1886; 1928; 1949; 1976
cnh-648: 1883; 1942; 1944; 1946
cnh-674: 1907; 1959; 1969; 1971
cnh-677: 1921; 1976; 1981; 2008
cnh-678: 1904; 1978; 1981; 1989; 1997
cnh-733: 442; 441; 466; 476; 485; 490
cnh-781: 1507; 1508; 1571; 1578; 1582
cnh-805: 1521; 1578; 1580; 1595
cnh-824: 1295; 1297; 1330
cnh-828: 551; 479
cnh-829: 479; 55
cnh-836: 410
cnh-843: 460; 430; 390
cnh-844: 430; 400; 200
cnh-847: 200; 100
cnh-850: 305; 240
cnh-855: 46; 7; 1; 9; 23
cnh-856: 226; 249
cnh-857: 772; 774; 798; 836; 841
cnh-858: 1020; 1069; 1076; 1077
cnh-860: 1033; 1102; 1107
cnh-861: 1619; 1651; 1692
cnh-862: 1139; 1175; 1193
cnh-864: 1636; 1704; 1745
cnh-865: 1610; 1662; 1663; 1676; 1695
cnh-877: 34; 142; 156; 173
cnh-881: 1113; 1159; 1167; 1170
cnh-883: 148; 170
cnh-884: 233; 267; 286; 310
cnh-885: 350; 383; 402; 413
cnh-886: 596; 645; 658; 667
cnh-887: 538; 575; 591; 598
cnh-888: 643; 699; 712
cnh-889: 334; 402; 404; 416
cnh-891: 749; 720; 814; 988
cnh-895: 408; 423; 446; 452
cnh-921: 179; 137; 133; 132; 117; 118
cnh-923: 1250; 1260; 1321; 1324
cnh-936: 450; 433; 105
cnh-937: 1849; 1900; 1907; 1908; 1931
cnh-941: 1902; 1954; 1955; 1978; 1979; 1985
cnh-942: 1889; 1913; 1929; 1918; 1966
cnh-946: 685; 690; 720; 750; 758; 760
cnh-948: 900; 903; 944; 965
cnh-958: 1663; 1664; 1699; 1712; 1722; 1741
cnh-971: 1894; 1904; 1930; 1961
cnh-977: 1439; 1490; 1513
cnh-988: 1249; 1314; 1299; 1303
cnh-989: 220; 265; 235; 233; 237
cnh-991: 424; 387
cnh-993: 31; 38
cnh-1000: 1930; 1969; 1971; 2015
cnh-101: 1250; 1046
cnh-103: 1046
cnh-104: 1046
cnh-105: 1046; 771
cnh-106: 1046; 1899
cnh-107: 1250; 1046
cnh-108: 1766; 1122; 1600; 1046; 1200; 841
cnh-109: 2000; 1800; 1250; 1046; 1200
cnh-110: 1250; 1046; 841; 100
cnh-111: 1046; 256; 771; 770
cnh-112: 1046; 771
cnh-116: 1042
cnh-117: 1046
cnh-118: 1046; 771
cnh-119: 1046; 771; 221
cnh-120: 1046
cnh-121: 1036; 1109; 770
cnh-122: 1046; 771
cnh-123: 1046; 771
cnh-124: 850; 600
cnh-125: 1046; 771; 100; 1
cnh-126: 1046; 771; 175; 183
cnh-127: 1000; 600
cnh-128: 841; 1046
cnh-129: 300; 9; 12
cnh-130: 1046; 771
cnh-131: 816
cnh-134: 841; 828
cnh-138: 771
cnh-139: 770; 720
cnh-140: 1046; 771
cnh-141: 770; 256; 249
cnh-142: 770; 476; 453; 722; 481
cnh-143: 722; 481; 479
cnh-144: 722; 468; 300; 221
cnh-145: 771; 707; 325; 256; 249
cnh-146: 679; 667; 632
cnh-150: 632
cnh-152: 1046; 685; 643; 221
cnh-153: 636; 628; 585; 376; 453
cnh-154: 704; 278; 223
cnh-155: 770; 350; 221
cnh-156: 722; 481; 249
cnh-157: 638; 546; 286
cnh-158: 473; 334; 306
cnh-160: 651; 546; 500; 400
cnh-161: 770; 476; 632
cnh-162: 453; 403; 376
cnh-163: 475; 453; 403; 221
cnh-164: 403; 386; 230; 221
cnh-165: 445; 396; 403; 356; 341
cnh-169: 356; 350
cnh-170: 338; 221; 325; 316
cnh-171: 475; 453; 221
cnh-172: 600; 500; 341
cnh-173: 453; 221; 260
cnh-175: 900; 700; 800; 500; 400; 475; 221
cnh-176: 640; 550; 336
cnh-177: 453; 221; 284
cnh-178: 318; 296; 287; 221
cnh-179: 328; 309; 284
cnh-180: 341; 343
cnh-181: 260
cnh-183: 319; 301
cnh-184: 257; 238
cnh-185: 453; 26
cnh-187: 300; 100; 200
cnh-188: 230; 221
cnh-190: 256; 249
cnh-191: 221; 206; 207
cnh-193: 230; 221
cnh-194: 221
cnh-196: 221
cnh-197: 350; 221
cnh-198: 344; 221; 209
cnh-199: 221
cnh-200: 246; 222; 217; 1975
cnh-601: 1878; 1889
cnh-602: 1926
cnh-603: 1916; 1919; 1921
cnh-604: 1911; 1912; 1947
cnh-606: 1927; 1946; 1949
cnh-607: 1931; 1934
cnh-609: 1930; 1933; 1934
cnh-610: 1934; 1935; 1936
cnh-611: 1935
cnh-612: 1937; 1947
cnh-613: 1942; 1944; 1943
cnh-614: 1938; 1945; 1956; 1981
cnh-617: 1936
cnh-618: 1937
cnh-619: 1947
cnh-620: 1945
cnh-621: 1945; 1947; 1946
cnh-622: 1948; 1949
cnh-623: 1948
cnh-624: 1948; 1949
cnh-625: 1948; 1949
cnh-626: 1949
cnh-627: 1949
cnh-628: 1949
cnh-629: 1962; 1937; 1945
cnh-630: 1948
cnh-631: 1937; 1945
cnh-632: 1931
cnh-633: 1932; 1934; 1945
cnh-634: 1936; 1940; 1942; 1945
cnh-635: 1937
cnh-636: 1937
cnh-637: 1937; 1947; 1948
cnh-638: 1938
cnh-639: 1937; 1940
cnh-640: 1938; 1939; 1941; 1943
cnh-641: 1938
cnh-642: 1938; 1947
cnh-643: 1940; 1940; 1945
cnh-644: 1940; 1940
cnh-645: 1937; 1938; 1943
cnh-646: 1941
cnh-647: 1937; 1938; 1940; 1942; 1945
cnh-649: 1944
cnh-650: 1933; 1945; 1936
cnh-651: 1942; 1943
cnh-652: 1937; 1938; 1946
cnh-653: 1945
cnh-654: 1942; 1943; 1944; 1945
cnh-655: 1985; 2007; 2014
cnh-656: 1949; 1982; 2018
cnh-657: 1950; 1952
cnh-658: 1950; 1953
cnh-659: 1950; 1953; 1958
cnh-660: 1953; 1957; 1955
cnh-661: 1953; 1955; 1956; 1966
cnh-662: 1956; 1957
cnh-663: 1957; 1978; 1981
cnh-664: 1958; 1960
cnh-665: 1958; 1982; 1983
cnh-666: 1959; 1961
cnh-667: 1959
cnh-668: 1956; 1960; 1969
cnh-669: 1962
cnh-670: 1966; 1976; 1981
cnh-671: 1966
cnh-672: 1964; 1965; 1966; 1979
cnh-673: 1968; 1980
cnh-675: 1976; 1980; 1981
cnh-676: 1972; 1979
cnh-679: 1976; 1978; 1981
cnh-680: 1978; 1984; 1993
cnh-681: 1978; 1982; 1984; 1993
cnh-682: 1979; 1980; 1988
cnh-683: 1980; 1983; 2016
cnh-684: 1989
cnh-685: 1992
cnh-686: 2001
cnh-687: 1984; 2003; 2020
cnh-688: 1951; 1958; 2014
cnh-689: 1984; 1997
cnh-690: 2013; 2015
cnh-691: 1895; 1896; 1919; 1945
cnh-692: 1945; 2025
cnh-693: 1947
cnh-694: 1949; 1987; 1992; 1998
cnh-695: 1949; 1987
cnh-696: 1949; 1953; 1951; 1965
cnh-697: 1990; 1991; 1996
cnh-698: 1949; 1993; 2008; 2016
cnh-699: 1992; 2026
cnh-700: 1943; 1951; 1952; 1971
cnh-701: 221; 1644; 1912
cnh-702: 221; 690; 1912; 1924
cnh-704: 581; 618; 1905
cnh-705: 1450; 1850; 1663; 1901
cnh-706: 1368; 1905
cnh-707: 202; 220; 1393; 1655; 1824
cnh-708: 1673; 1911; 1722; 1901
cnh-709: 581; 618; 1631; 1905; 1911
cnh-710: 221; 1912; 1382; 1906
cnh-712: 1304; 1894
cnh-713: 1646; 1647; 1740; 436; 1905; 1910
cnh-714: 167; 1905
cnh-715: 1381; 1642; 1645
cnh-716: 1853; 1931; 1890
cnh-717: 1520
cnh-719: 54; 1069; 1748
cnh-720: 1368; 1644; 1380; 1392
cnh-721: 1644; 1673; 1812; 1911
cnh-722: 214; 141; 87; 1368; 1644; 2012
cnh-723: 1368; 1644; 1465; 1487; 1571
cnh-724: 1407; 1644; 1748
cnh-725: 1793; 1816; 1873
cnh-726: 1136; 1142; 100
cnh-727: 500; 400; 200; 155; 129
cnh-728: 1420; 1645; 1695; 1697; 1679
cnh-729: 1420; 1753; 1755; 1906; 2001
cnh-730: 1420; 1477; 1644
cnh-731: 1653; 1661; 1677; 1924
cnh-732: 1723; 1735; 1850
cnh-734: 209; 208; 900
cnh-735: 1761; 1762; 1786; 1788; 1845
cnh-736: 661; 721; 708; 710
cnh-737: 1644; 1739
cnh-739: 1909; 1921; 1922; 1929
cnh-740: 2002; 2018; 105; 2023
cnh-744: 1049; 1050; 165
cnh-745: 1368; 1911
cnh-746: 1500; 1600; 1950
cnh-747: 1370; 1820; 1911
cnh-748: 1918; 1919; 413
cnh-749: 1685; 360; 1720
cnh-750: 1498; 1950
cnh-751: 1950; 1981
cnh-752: 1950
cnh-753: 1243; 1660; 1898; 1905; 1912; 1850; 1950
cnh-754: 1223; 1296; 356; 500
cnh-755: 300; 200; 168
cnh-756: 168; 196; 267
cnh-757: 1888; 1890; 1894; 1940; 1941; 1959; 1988
cnh-758: 2008
cnh-759: 1914
cnh-760: 104; 1644; 1912
cnh-761: 1716; 1798; 1792; 349
cnh-762: 1012; 1300; 1450; 100
cnh-763: 733; 804; 780
cnh-764: 1330; 750
cnh-765: 1391; 1652; 1912
cnh-766: 1368; 1911; 805; 1990; 539; 2004
cnh-767: 1366; 1368; 1386; 1393; 1864
cnh-768: 636; 965; 108; 110
cnh-769: 762; 1102; 1106; 2008
cnh-770: 1597; 1664; 1956; 2020
cnh-771: 1953; 1954
cnh-772: 1633; 1681; 1649; 1671; 1776
cnh-773: 400; 1953; 1954; 1979
cnh-774: 2020
cnh-775: 164
cnh-776: 495; 1996; 1998; 2015
cnh-777: 215; 127; 1462; 1571
cnh-778: 618; 630; 800; 738
cnh-779: 402; 429; 478; 552; 555
cnh-780: 808; 923; 951
cnh-782: 1635; 1644; 1912; 2020
cnh-783: 1951; 1959
cnh-784: 2020
cnh-785: 1759; 1884; 1955; 2020
cnh-786: 1921; 1955; 2020
cnh-787: 1856; 1873; 1958; 2020
cnh-788: 742; 1392; 1988
cnh-789: 500; 109; 1956
cnh-790: 1795; 1797; 2020
cnh-791: 1052; 1958; 1965; 2020
cnh-792: 1952; 1956; 1980; 2020
cnh-793: 214
cnh-794: 1723; 1735; 1886
cnh-795: 1654; 1672; 1683; 1681; 1740; 808
cnh-796: 1636; 1638; 1906
cnh-797: 1637; 1645; 1894; 1895; 300
cnh-798: 1406; 1407
cnh-799: 57; 1784
cnh-800: 1947; 1984; 2001; 155; 2003; 120
cnh-801: 750; 1100; 960; 1127
cnh-802: 533; 544
cnh-803: 7000; 5300; 5000
cnh-804: 246; 95
cnh-807: 1379
cnh-809: 336; 340; 221; 175; 118; 119
cnh-810: 1374
cnh-812: 1465
cnh-813: 1472
cnh-814: 313
cnh-815: 200; 900; 157; 88
cnh-817: 825; 850; 1998
cnh-818: 971; 999; 1087
cnh-820: 1533; 1842; 1863; 1873
cnh-821: 1776; 1952
cnh-823: 1682; 1705
cnh-825: 1700; 1750; 1800
cnh-827: 500; 221; 213; 110
cnh-835: 310; 238
cnh-838: 300; 1993
cnh-842: 369; 298; 280
cnh-846: 280; 233
cnh-851: 500; 100; 175
cnh-852: 175; 183; 190
cnh-853: 300; 200; 1905
cnh-854: 51; 79
cnh-867: 1921
cnh-868: 1316
cnh-869: 2008
cnh-870: 725
cnh-871: 220; 589; 1370
cnh-873: 835; 877; 1683
cnh-874: 110
cnh-875: 1530; 1998
cnh-876: 400; 437
cnh-878: 283; 343; 317; 320
cnh-879: 1607
cnh-880: 1228; 1923
cnh-892: 650; 655; 892; 1252; 1999
cnh-893: 366; 410; 440; 1900
cnh-894: 662; 679; 684; 2009
cnh-896: 690
cnh-898: 1596; 1603
cnh-899: 781; 1623; 1625; 1907
cnh-900: 1839
cnh-301: 311; 313
cnh-302: 300; 313; 316; 318
cnh-303: 304; 439; 383
cnh-304: 280; 299; 304; 439
cnh-305: 304; 308; 319; 329
cnh-319: 303; 361; 307; 365; 353
cnh-320: 365; 405; 427
cnh-321: 344; 406
cnh-329: 557; 589
cnh-330: 386; 439; 534
cnh-331: 275; 386; 443; 496
cnh-332: 485; 486; 780
cnh-333: 467; 471; 499; 493; 495; 496
cnh-334: 398; 494; 406
cnh-335: 460; 524; 2001
cnh-336: 500; 523
cnh-337: 524
cnh-338: 547
cnh-339: 577
cnh-340: 542; 722
cnh-341: 441; 488; 513
cnh-342: 658
cnh-343: 589
cnh-344: 541; 589
cnh-345: 589
cnh-346: 581; 583
cnh-347: 581; 583
cnh-348: 1905
cnh-349: 569; 618
cnh-350: 486; 605; 610; 1276; 1293
cnh-351: 598; 612; 614; 618
cnh-352: 581; 607; 608
cnh-353: 617; 618
cnh-354: 618; 619
cnh-355: 618; 907; 690; 705
cnh-356: 566; 617; 635
cnh-357: 630; 649
cnh-358: 626
cnh-359: 630; 637; 729
cnh-360: 627; 651; 653
cnh-361: 624; 780
cnh-362: 624; 780
cnh-363: 723
cnh-364: 680; 1071
cnh-365: 630
cnh-366: 640; 658; 692; 787; 791
cnh-367: 582; 583; 904; 1369
cnh-368: 582; 904
cnh-369: 539; 579
cnh-370: 745
cnh-371: 624; 655; 690; 705
cnh-372: 690; 705
cnh-373: 685; 712; 756; 713; 741; 762
cnh-374: 713; 741; 726
cnh-375: 719; 745; 756
cnh-376: 751
cnh-377: 703; 755; 756; 757
cnh-378: 755; 763; 756; 757
cnh-379: 763; 781; 785; 819
cnh-380: 710; 711; 742; 965
cnh-391: 701; 742; 744; 762
cnh-392: 712; 757; 758; 770
cnh-393: 772; 815; 846
cnh-394: 768; 819; 824
cnh-395: 875; 879; 881; 883; 884
cnh-396: 852; 907; 912
cnh-397: 907; 960; 979
cnh-398: 907; 912; 923
cnh-399: 923; 926; 936
cnh-400: 936; 938; 979; 986
cnh-381: 780
cnh-382: 727; 780; 781
cnh-383: 760; 780
cnh-384: 618; 763; 842
cnh-385: 744; 840
cnh-386: 738; 902
cnh-387: 873; 874; 1987
cnh-388: 602; 629; 645; 664
cnh-389: 842; 845; 846
cnh-306: 319; 330; 335; 351
cnh-307: 337; 352; 353; 357; 370
cnh-308: 351; 357; 385; 376; 394
cnh-309: 338; 357; 385; 370; 376
cnh-310: 383; 385
cnh-311: 364; 413; 479
cnh-312: 310; 349
cnh-313: 317; 318; 383; 420
cnh-314: 212; 313; 317; 589
cnh-315: 320; 373; 383; 385; 433
cnh-316: 276; 317; 325; 339
cnh-317: 266; 313; 321
cnh-318: 312; 347; 356; 373
cnh-322: 363; 417; 420; 422
cnh-323: 420; 439; 534; 589
cnh-324: 420; 424; 450; 451; 453; 479
cnh-325: 479; 483; 493; 502
cnh-326: 502; 557
cnh-327: 464; 502; 549
cnh-328: 548; 549; 552
cnh-401: 892; 936; 942
cnh-402: 951; 954; 960
cnh-403: 921; 954; 959
cnh-404: 907; 925
cnh-405: 902; 907; 978
cnh-406: 937; 945; 951; 975; 976
cnh-407: 937; 961; 975; 976; 978
cnh-408: 589; 618; 1127
cnh-409: 882; 932; 953; 954
cnh-410: 951; 969; 979
cnh-411: 907; 916; 918; 938; 1125
cnh-412: 388
cnh-413: 872; 907; 916; 926
cnh-414: 947; 1368
cnh-415: 920; 925; 1191
cnh-416: 979; 986
cnh-417: 1005; 1042
cnh-418: 1056
cnh-419: 1118; 1120; 1123
cnh-420: 1075; 1101; 1125; 1128
cnh-421: 960; 1127; 1279
cnh-422: 927; 960; 963; 975; 976
cnh-423: 928; 961; 979; 984
cnh-424: 1010; 1022; 1033; 1044; 1063
cnh-425: 960; 1127; 1214; 1642
cnh-426: 1043; 1045
cnh-427: 973; 1905
cnh-428: 1007; 1045; 1072
cnh-429: 1008; 1053; 1056; 1057
cnh-430: 1021; 1058; 1069; 1076; 1086
cnh-431: 1069; 1085; 1086; 1094
cnh-432: 1019; 1084; 1086
cnh-433: 403; 959; 1066; 1084
cnh-434: 1047; 1102; 1104; 1126
cnh-435: 1148
cnh-436: 1005; 1024; 1107
cnh-437: 206; 1077; 1078; 1079
cnh-438: 1277; 1785; 2010
cnh-439: 1041; 1048; 1193
cnh-440: 971; 972; 983
cnh-441: 1037; 1079; 1082; 1101
cnh-442: 1084; 1101; 1127; 1155
cnh-443: 1186; 1736
cnh-444: 1000; 1023; 1067; 1072; 1085; 1090
cnh-445: 1082; 1100; 1126; 1127; 1135
cnh-446: 1126; 1127
cnh-447: 1130
cnh-448: 1107; 1127; 1141; 1162; 1187
cnh-449: 1090; 2011
cnh-450: 1103; 1140; 1142; 1162
cnh-451: 1090; 1130; 1138; 1155
cnh-452: 1141; 1142; 1161
cnh-453: 1161
cnh-454: 1160; 1161; 1163; 1168
cnh-455: 711; 1087; 2021
cnh-456: 1111; 1118; 1127; 1279; 1138
cnh-458: 1274
cnh-459: 1130; 1179; 1189; 1200
cnh-460: 1196; 1202; 1241; 1313
cnh-461: 1161
cnh-462: 1132; 1233; 1298
cnh-463: 1268; 1273; 1274
cnh-464: 1279
cnh-465: 1038; 1227
cnh-466: 630; 883; 1038; 1227
cnh-467: 1003; 1032; 1038; 1048
cnh-468: 1036; 1190; 1502
cnh-469: 1038; 1090; 1302
cnh-470: 1041; 1044
cnh-471: 1226; 1286; 1908; 1909
cnh-472: 1205; 1209; 1227; 1234
cnh-473: 1115; 1153; 1214; 1234
cnh-474: 1115; 1635
cnh-475: 1068; 1114; 1115; 1123
cnh-476: 1115; 1116
cnh-477: 1130; 1132; 1137
cnh-478: 202; 300; 1114
cnh-479: 1119; 1138; 1413
cnh-480: 1123; 1161; 1165; 1173; 1189
cnh-481: 1211; 1212; 1215
cnh-482: 1233; 1234
cnh-483: 1271; 1279; 1368
cnh-484: 1189; 1190; 1218; 1230; 1243; 1244
cnh-485: 1215; 1260; 1271; 1279; 1294
cnh-486: 1236; 1265; 1276; 1295
cnh-487: 1267; 1272; 1368
cnh-488:
cnh-489: 1260; 1299
cnh-490: 1282; 1290
cnh-491: 1285; 1311; 1313; 1320
cnh-492: 1154; 1260; 1287; 1350
cnh-493: 1231; 1280; 1291; 1293; 1316
cnh-494: 1292; 1293
cnh-495: 1298
cnh-496: 1247; 1294; 1307; 1328
cnh-497: 1235; 1269; 1270; 1280
cnh-498: 100; 152; 400; 1330; 1615; 1616
cnh-499: 1300; 1498
cnh-500: 1351
cnh-808: 1448
cnh-826: 551; 479; 110; 1313; 1905
cnh-833: 551; 479; 136; 1313; 1905
cnh-841: 142; 1408
cnh-845: 359; 110
cnh-882: 65; 402; 845
cnh-890: 547; 730; 780
cnh-897: 568; 574; 624; 870
```
