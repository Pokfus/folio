/* .claude/pron/zh-rules.js — build-time only (never shipped): romanized Chinese -> an English respelling
   the device's English speech voice says well. Used by .claude/build-pron.js. See
   docs/library-audiobook-plan.md §4.

   The pinyin inventory is GENERATED from initial x final compatibility groups rather than typed out, so a
   gap is a rule to fix, not a missing line. It over-generates a little (a few combinations Mandarin does
   not use); that only matters for detection, where build-pron.js's English-word filters do the real work. */
"use strict";

const G = {
  bpm: "a o ai ei ao an en ang eng i ie iao ian in ing u",
  f: "a o ei ou an en ang eng u",
  dt: "a e ai ei ao ou an en ang eng ong i ie iao iu ian ing u uo ui uan un",
  nl: "a o e ai ei ao ou an en ang eng ong i ia ie iao iu ian in iang ing u uo uan un ü üe",
  gkh: "a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang",
  jqx: "i ia ie iao iu ian in iang ing iong u ue uan un",
  retro: "a e ai ei ao ou an en ang eng ong i u ua uo uai ui uan un uang",
  dent: "a e ai ei ao ou an en ang eng ong i u uo ui uan un",
};
const INITIALS = { b: "bpm", p: "bpm", m: "bpm", f: "f", d: "dt", t: "dt", n: "nl", l: "nl", g: "gkh", k: "gkh", h: "gkh",
  j: "jqx", q: "jqx", x: "jqx", zh: "retro", ch: "retro", sh: "retro", r: "retro", z: "dent", c: "dent", s: "dent" };
const ZERO = "a o e ai ei ao ou an en ang eng er ya yo ye yao you yan yin yang ying yong yi yu yue yuan yun wa wo wai wei wan wen wang weng wu";

const SYL = new Set(ZERO.split(" "));
Object.keys(INITIALS).forEach((ini) => G[INITIALS[ini]].split(" ").forEach((f) => SYL.add(ini + f)));
["m", "p"].forEach((i) => SYL.add(i + "ou")); SYL.add("miu"); SYL.add("me");
SYL.add("lu"); SYL.add("nu"); SYL.add("lü"); SYL.add("nü"); SYL.add("lüe"); SYL.add("nüe");
const VOWEL_START = /^[aoe]/;

function segmentPinyin(word) {
  const w = String(word || "").toLowerCase().replace(/v/g, "ü");
  const parts = w.split(/['’]/);
  const out = [];
  for (const p of parts) {
    if (!p) return null;
    // DP: fewest syllables; a vowel-initial syllable only at the start of a part
    const best = new Array(p.length + 1).fill(null);
    best[0] = [];
    for (let i = 0; i < p.length; i++) {
      if (!best[i]) continue;
      for (let j = i + 1; j <= Math.min(p.length, i + 6); j++) {
        const s = p.slice(i, j);
        if (!SYL.has(s)) continue;
        if (i > 0 && VOWEL_START.test(s)) continue;
        const cand = best[i].concat([s]);
        if (!best[j] || cand.length < best[j].length) best[j] = cand;
      }
    }
    if (!best[p.length]) return null;
    out.push(...best[p.length]);
  }
  return out;
}

/* Wade–Giles syllable -> pinyin syllable (or null). Aspiration marks are often dropped in print, so an
   unmarked syllable is read as unaspirated (Chou -> zhou): the difference is j against ch to an English
   ear, the smallest error available. */
const WG_WHOLE = { erh: "er", ssu: "si", szu: "si", shih: "shi", jih: "ri", yu: "you", "yü": "yu", yeh: "ye", yen: "yan",
  yung: "yong", "yüeh": "yue", "yüan": "yuan", "yün": "yun" };
function wgToPinyin(syl) {
  let s = String(syl || "").toLowerCase().replace(/ê/g, "e").replace(/ŭ/g, "u");
  const asp = /['’‘ʻ]/.test(s);
  s = s.replace(/['’‘ʻ]/g, "");
  if (!s) return null;
  if (WG_WHOLE[s] && !asp) return WG_WHOLE[s];
  if (/^(tzu|tsu)$/.test(s)) return asp ? "ci" : "zi";
  if (s === "chih") return asp ? "chi" : "zhi";
  const m = s.match(/^(ch|hs|ts|tz|sh|[ptkjmfnlhswy])?(.*)$/);
  let ini = m[1] || "", fin = m[2];
  if (!fin) return null;
  fin = fin.replace(/^ieh$/, "ie").replace(/^ien$/, "ian").replace(/^iung$/, "iong").replace(/^ung$/, "ong")
    .replace(/^uei$/, "ui").replace(/^üeh$/, "üe").replace(/ih$/, "i");
  const front = /^[iü]/.test(fin);
  const map = { ch: asp ? (front ? "q" : "ch") : (front ? "j" : "zh"), hs: "x", ts: asp ? "c" : "z", tz: asp ? "c" : "z",
    k: asp ? "k" : "g", p: asp ? "p" : "b", t: asp ? "t" : "d", j: "r" };
  let p = (ini in map ? map[ini] : ini);
  if ((ini === "k" || ini === "h") && fin === "o") fin = "e";
  if (/^[jqx]$/.test(p)) fin = fin.replace(/^ü/, "u");
  const out = p + fin;
  return SYL.has(out) ? out : null;
}

const FIN = { a: "ah", o: "aw", e: "uh", ei: "ay", ao: "ow", ou: "oh", an: "ahn", en: "un", ang: "ahng", eng: "ung",
  ong: "oong", er: "ar", i: "ee", ia: "yah", ie: "yeh", iao: "yow", iu: "yoh", ian: "yen", in: "een", iang: "yahng",
  ing: "ing", iong: "yoong", u: "oo", ua: "wah", uo: "waw", uai: "wye", ui: "way", uan: "wahn", un: "wun", uang: "wahng",
  "ü": "yoo", "üe": "yweh", "üan": "ywen", "ün": "yoon" };
const JQX_U = { u: "yoo", ue: "weh", uan: "wen", un: "yoon" };
const AI = { b: "bye", p: "pie", m: "my", d: "die", t: "tie", n: "nigh", l: "lie", g: "guy", k: "kye", h: "high",
  zh: "jye", ch: "chye", sh: "shy", z: "zye", c: "tsye", s: "sigh", "": "eye" };
const BUZZ = { zhi: "jer", chi: "cher", shi: "sher", ri: "rer", zi: "zuh", ci: "tsuh", si: "suh" };
const ZERO_SAY = { ya: "yah", yo: "yaw", ye: "yeh", yao: "yow", you: "yoh", yan: "yen", yin: "yin", yang: "yahng",
  ying: "ying", yong: "yoong", yi: "ee", yu: "yoo", yue: "yweh", yuan: "ywen", yun: "yoon", wa: "wah", wo: "waw",
  wai: "why", wei: "way", wan: "wahn", wen: "wun", wang: "wahng", weng: "wung", wu: "woo", ai: "eye" };
const INI_SAY = { q: "ch", x: "sh", zh: "j", c: "ts" };

function respell(syl) {
  const s = String(syl || "").toLowerCase();
  if (BUZZ[s]) return BUZZ[s];
  if (ZERO_SAY[s]) return ZERO_SAY[s];
  const m = s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.*)$/);
  const ini = m[1] || "", fin = m[2];
  if (fin === "ai") return AI[ini];
  if (/^[jqx]$/.test(ini) && JQX_U[fin]) return INI_SAY[ini] ? INI_SAY[ini] + JQX_U[fin] : ini + JQX_U[fin];
  if (fin === "ü") return ini + "yoo";
  if (fin === "üe") return ini + "yweh";
  const f = FIN[fin];
  if (f == null) return null;
  return (INI_SAY[ini] != null ? INI_SAY[ini] : ini) + f;
}

const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function respellWord(word, system) {
  const parts = String(word || "").split("-");
  const out = [];
  for (const part of parts) {
    if (!part) return null;
    let syls;
    if (system === "pinyin") syls = segmentPinyin(part);
    else if (system === "wade-giles") { const p = wgToPinyin(part); syls = p ? [p] : null; }
    if (!syls || !syls.length) return null;
    const said = syls.map(respell);
    if (said.some((x) => !x)) return null;
    out.push(said.join("-"));
  }
  return cap(out.join("-").toLowerCase());
}

module.exports = { SYL, segmentPinyin, wgToPinyin, respell, respellWord };
