/* ============================================================================
   listen/segment.js — THE LIBRARY'S READ-ALOUD ARITHMETIC (Dec 2026, docs/library-audiobook-plan.md §6).

   A PURE module, loaded by the browser in the lazy `listen` bundle and `require`d by the Node tests and
   by .claude/build-pron.js: no DOM, no Folio global, no clock. It answers four questions:

     sentences(text)       where the sentences of one block of prose start and end ([start, end) pairs,
                           trimmed). The sentence is the player's one unit: what is lit, what ↺ / ↻ step,
                           what a tap starts at, what the reading place remembers.
     forEar(text)          the words as they should be SAID, never as they are shown: whitespace collapsed,
                           "&c." said as "et cetera". The page itself is never changed.
     respell(text, lex)    a book's pronunciation lexicon applied to one sentence (the device voice is
                           given a respelling, so "Dong Zhuo" is said "Doong Jwaw"), with an offset map so
                           a voice's word events still land on the printed word.
     chunks(text)          a long sentence cut for the speech engine (Chrome cuts out on long utterances)
                           while it stays ONE sentence for stepping and highlighting.
   ============================================================================ */
(function (root) {
  "use strict";

  /* Words whose full stop is not a sentence's end. Lower-cased, without the stop. A single capital letter
     (an initial: "C. H. Brewitt-Taylor") and any word with a stop inside it ("B.C.", "i.e.") are handled
     by rule, not listed. "etc." is deliberately absent: it ends sentences as often as not, and the rule
     below (a capital must follow) keeps "etc. and" together anyway. */
  const ABBR = new Set(["mr", "mrs", "ms", "dr", "st", "mt", "jr", "sr", "messrs", "rev", "gen", "col", "capt", "lt",
    "gov", "hon", "prof", "esq", "no", "nos", "vol", "vols", "ch", "chap", "cf", "viz", "vs", "ca", "fl", "fig", "ibid",
    "op", "cit", "ed", "eds", "tr", "trans", "pp", "p", "ll", "mss", "ms", "sect", "lib", "bk", "art", "obj"]);
  const TERM = /[.!?…]/;
  const CLOSE = /["'”’)\]}»›]/;
  const OPEN_NEXT = /[\p{Lu}\p{Lt}\d“‘"'(\[«‹¿¡]/u;
  const CJK_TERM = /[。！？]/;
  const CJK_CLOSE = /[」』”’）》〉]/;
  const LONG_RETRY = 600;   // see the lower-case retry in sentences()
  const MAX_LEN = 420;
  const HARD_CAP = 900;        // past this, a verse "sentence" with line breaks is cut at a line
  const CHUNK = 230;          // the most one utterance carries (see ttsChunks in app.js: Chrome's ~220)

  function isSpace(ch) { return ch === " " || ch === "\n" || ch === "\t" || ch === "\r" || ch === " " || ch === " " || ch === " "; }

  // the word that ends at index i (exclusive), letters and inner stops — "B.C" for "...44 B.C."
  function wordBefore(text, i) {
    let j = i;
    while (j > 0 && /[\p{L}\p{M}.]/u.test(text[j - 1])) j--;
    return text.slice(j, i);
  }

  function isAbbrev(text, stopAt) {
    const w = wordBefore(text, stopAt);
    if (!w) return false;
    if (/^\p{Lu}$/u.test(w)) return true;                 // an initial
    if (w.indexOf(".") >= 0) return true;                 // B.C, i.e, A.D
    return ABBR.has(w.toLowerCase());
  }

  /* Languages whose editions do not capitalise a sentence's first word (the Greek of the Perseus texts,
     much of the Latin): there a stop followed by any letter ends the sentence. Greek's question mark is
     the semicolon (U+037E, or a plain ";" in many transcriptions). */
  const LOWER_START = new Set(["grc", "la", "sa", "ang", "enm", "fro"]);
  const ANY_NEXT = /[\p{L}\d“‘"'(\[«‹]/u;
  function sentences(text, lang, forceLower) {
    const s = String(text || "");
    const lower = forceLower || LOWER_START.has(String(lang || "").toLowerCase());
    const term = lang === "grc" ? /[.!?…;\u037e]/ : TERM;
    const out = [];
    let start = 0;
    const push = (a, b) => {
      while (a < b && isSpace(s[a])) a++;
      while (b > a && isSpace(s[b - 1])) b--;
      if (b > a && /[\p{L}\p{N}]/u.test(s.slice(a, b))) out.push([a, b]);
      else if (b > a && out.length) out[out.length - 1][1] = b;   // a stray mark joins the sentence before
    };
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (CJK_TERM.test(ch)) {
        let j = i + 1;
        while (j < s.length && (CJK_CLOSE.test(s[j]) || CJK_TERM.test(s[j]))) j++;
        push(start, j); start = j; i = j - 1;
        continue;
      }
      if (!term.test(ch)) continue;
      let j = i + 1;
      while (j < s.length && (term.test(s[j]))) j++;      // "?!", "..."
      while (j < s.length && CLOSE.test(s[j])) j++;       // ."  ?”  .)
      // French sets its closing guillemet off with a space: "Allons. »"
      if (j < s.length && isSpace(s[j]) && /[»›]/.test(s[j + 1] || "")) { j += 2; while (j < s.length && CLOSE.test(s[j])) j++; }
      if (j < s.length && !isSpace(s[j])) continue;       // "3.5", "e.g.x", a stop inside a word
      let k = j;
      while (k < s.length && isSpace(s[k])) k++;
      if (k >= s.length) break;                           // the block's end closes the last sentence
      if (!(lower ? ANY_NEXT : OPEN_NEXT).test(s[k])) continue;                // "…?” asked he." stays one sentence
      if (ch === "." && j === i + 1 && isAbbrev(s, i)) continue;
      push(start, j); start = j; i = j - 1;
    }
    push(start, s.length);
    /* A writer who starts sentences in lower case (Lewis and Clark's journals) gives one "sentence" the
       length of a page: past LONG_RETRY characters it is split again with any letter allowed to start one. */
    if (!lower) {
      for (let q = out.length - 1; q >= 0; q--) {
        const [a, b] = out[q];
        if (b - a <= LONG_RETRY) continue;
        const sub = sentences(s.slice(a, b), lang, true).map(([x, y]) => [a + x, a + y]);
        if (sub.length > 1) out.splice(q, 1, ...sub);
      }
    }
    // a verse stanza with no stops is one long "sentence": cut it at its line breaks
    const res = [];
    out.forEach(([a, b]) => {
      if (b - a <= MAX_LEN || s.slice(a, b).indexOf("\n") < 0) { res.push([a, b]); return; }
      let from = a;
      for (let i = a; i < b; i++) {
        if (s[i] === "\n" && i - from >= 120) { res.push([from, i]); from = i + 1; while (from < b && isSpace(s[from])) from++; }
      }
      if (from < b) res.push([from, b]);
    });
    /* …and the last resort for a run with neither a usable stop nor a line break (a Middle English
       passage, a scanned page run together): pieces of at most HARD_CAP, cut at a comma or a space. One
       highlight should never sit on a page of text. */
    const fin = [];
    res.forEach(([a, b]) => {
      let from = a;
      while (b - from > HARD_CAP) {
        const win = s.slice(from, from + HARD_CAP);
        let cut = Math.max(win.lastIndexOf("; "), win.lastIndexOf(": "), win.lastIndexOf(", "));
        if (cut < HARD_CAP * 0.4) cut = win.lastIndexOf(" ");
        if (cut <= 0) cut = HARD_CAP - 1;
        fin.push([from, from + cut + 1]);
        from = from + cut + 1;
        while (from < b && isSpace(s[from])) from++;
      }
      if (from < b) fin.push([from, b]);
    });
    return fin;
  }

  function forEar(text) {
    return String(text || "")
      .replace(/&c\./g, "et cetera")
      .replace(/[­​]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* Apply a lexicon — { "Zhuo": "Jwaw", "Ran You": "Rahn Yoh" } — longest key first, whole words only.
     Returns { text, map } where map is [[outStart, inStart, outLen, inLen], ...] for every replacement,
     which `toSource` reads to carry a voice's word offset back onto the printed text. */
  function compile(lex) {
    const keys = Object.keys(lex || {}).filter(Boolean).sort((a, b) => b.length - a.length);
    if (!keys.length) return null;
    const esc = (k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return { re: new RegExp("(?<![\\p{L}\\p{M}])(?:" + keys.map(esc).join("|") + ")(?![\\p{L}\\p{M}])", "gu"), lex: lex };
  }
  function respell(text, compiled) {
    const src = String(text || "");
    if (!compiled) return { text: src, map: [] };
    const map = [];
    let out = "", last = 0;
    src.replace(compiled.re, (m, at) => {
      const say = compiled.lex[m];
      if (say == null) return m;
      out += src.slice(last, at);
      map.push([out.length, at, say.length, m.length]);
      out += say;
      last = at + m.length;
      return m;
    });
    out += src.slice(last);
    return { text: out, map: map };
  }
  function toSource(map, outIdx) {
    let delta = 0;
    for (let i = 0; i < map.length; i++) {
      const [os, is, ol] = map[i];
      if (outIdx < os) break;
      if (outIdx < os + ol) return is;                    // inside a respelt name: its first letter
      delta = (is + map[i][3]) - (os + ol);
    }
    return outIdx + delta;
  }

  function chunks(text) {
    const t = String(text || "");
    if (t.length <= CHUNK) return [t];
    const out = [];
    let rest = t;
    while (rest.length > CHUNK) {
      const win = rest.slice(0, CHUNK);
      let cut = Math.max(win.lastIndexOf("; "), win.lastIndexOf(": "), win.lastIndexOf(" — "));
      if (cut < CHUNK * 0.4) cut = win.lastIndexOf(", ");
      if (cut < CHUNK * 0.4) cut = win.lastIndexOf(" ");
      if (cut <= 0) cut = CHUNK - 1;
      out.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1);
    }
    if (rest.trim()) out.push(rest.trim());
    return out;
  }

  // seconds a run of characters takes to say at `rate` — an estimate for the dock's "min left" only
  const CHARS_PER_SEC = 15;
  function secondsFor(chars, rate) { return chars / (CHARS_PER_SEC * (rate || 1)); }

  const api = { ABBR, LOWER_START, sentences, forEar, compile, respell, toSource, chunks, secondsFor, CHUNK };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.FolioSegment = api;
})(typeof window !== "undefined" ? window : globalThis);
