/* .claude/witness-correct.js — a transcription corrected word by word where independent witnesses of the SAME
   printing agree against it. Used by .claude/fetch-book.js for an entry that declares `witnesses` (Dec 2026,
   Dewing's Procopius; see docs/library-importer.md, "Witness correction"). Not part of the site; no dependencies
   beyond ocr-vote.js's `align` and `shelfDict`.

   WHY. LacusCurtius served Dewing's Wars in December 2026 with words replaced throughout — "the keenest deluge"
   for "the keenest delight", "Puget Sound" for "Persians", "railhead" for "reached", "the Roman ter; for the
   Persians horse made" for "the Roman territory; for the Persians had made" — about one every few hundred words,
   notes included, the same on every fetch. Project Gutenberg's transcription of Books I–VI and every OCR of the
   Loeb volumes read the printed words. So the transcription keeps its structure (chapters, notes, markers) and
   each WORD is put back to the printing where the witnesses say so.

   THE RULE. Each witness (a Gutenberg text, an archive.org OCR `_djvu.txt`) is aligned to the transcription's
   words, volume by volume (`align`: unique words as anchors, a longest common subsequence between them). Every
   gap between two aligned words is a disagreement, keyed by the two words that bound it. A disagreement is
   CORRECTED only when
     · at least two witnesses propose the same words for it, and no witness reads the transcription's words there;
     · the words proposed are English (the shelf's dictionary, the book's own words, the witnesses' own words
       found at least twice) and are not the transcription's words respaced or rehyphenated;
     · it is at most six words on either side, inside one chapter or one note, with only spaces between the words
       it replaces.
   Everything else is left as transcribed and counted. Nothing is invented: every word written comes from a
   witness, in the witness's own case (a Gutenberg witness's, where one agrees). */
"use strict";
const fs = require("fs");
const path = require("path");
const { align, shelfDict } = require("./ocr-vote.js");

const WORD = /[A-Za-zÀ-ɏ]+(?:['’][A-Za-z]+)*/g;
// case, apostrophes and diacritics aside: the OCRs drop the diaeresis Dewing prints on "Aïgan"
const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
// a roman numeral other than the pronoun: a chapter number or a running head the OCR read into the text
const ROMAN = /^(?:[IVXLC]{2,}|[VXLC]|[ivxlc]{2,})$/;

/* the words of an HTML string, with their offsets, outside tags */
function htmlWords(html) {
  const out = [];
  const rx = /<[^>]*>|[^<]+/g;
  let m;
  while ((m = rx.exec(html))) {
    if (m[0][0] === "<") continue;
    let w;
    WORD.lastIndex = 0;
    while ((w = WORD.exec(m[0]))) out.push({ t: w[0], s: m.index + w.index, e: m.index + w.index + w[0].length });
  }
  return out;
}

/* a witness's words: a Gutenberg file between its START and END lines, or an OCR's text with its running heads,
   folios and line-end hyphens dealt with */
function witnessWords(raw, kind) {
  let s = raw.replace(/\r/g, "");
  if (kind === "pg") {
    const a = s.search(/^\*\*\* ?START OF.*$/m), z = s.search(/^\*\*\* ?END OF.*$/m);
    s = s.slice(a < 0 ? 0 : s.indexOf("\n", a), z < 0 ? s.length : z);
  }
  // the running heads ("HISTORY OF THE WARS, VII. iii. 5–10", "PROCOPIUS OF CAESAREA") and their OCR variants
  s = s.split("\n").filter((l) => !(l.length < 70 && /^\W*(?:HISTORY OF THE WARS|[A-Z]{1,3}ISTORY OF|PROCOPIUS OF C|PROCOPIUS\s*$)/.test(l))).join("\n");
  /* the footnotes: an OCR's stand at the page foot as a paragraph opening on the note's figure or mark
     ("1 Modern Pavia."); Gutenberg's are a "[1]" paragraph and the paragraph after it. Left in, two OCRs of one
     printing agree on a note's words as if they were missing from the text. */
  const paras = s.split(/\n[ \t]*\n/), keep = [];
  for (let i = 0; i < paras.length; i++) {
    const p = paras[i].trim();
    if (kind === "pg" && (/^\[\d+\]$/.test(p) || /^FOOTNOTES?:?$/.test(p))) { if (/^\[/.test(p)) i++; continue; }
    if (kind !== "pg" && /^(?:\d{1,2}|[*†‡§£])\s+[A-Za-z(]/.test(p)) continue;
    keep.push(paras[i]);
  }
  s = keep.join("\n\n").replace(/([A-Za-z])[-¬]\s*\n\s*([a-z])/g, "$1$2");
  return (s.match(WORD) || []);
}

/* the gaps between aligned words: [{ i0, i1, j0, j1 }] where a[i0] ~ b[j0] and a[i1] ~ b[j1] and nothing between */
function gaps(m, n) {
  const out = [];
  let pi = -1;
  for (let i = 0; i < n; i++) {
    if (m[i] < 0) continue;
    if (pi >= 0 && (i - pi > 1 || m[i] - m[pi] > 1)) out.push({ i0: pi, i1: i, j0: m[pi], j1: m[i] });
    pi = i;
  }
  return out;
}

/* One volume: `units` are the strings to correct (each { get(), set(s) }), in reading order; returns counts and
   a log of every correction and every refused disagreement. */
function correctUnits(units, wits, dict, log, unitName, opts = {}) {
  // the transcription's words, each knowing its unit
  const A = [];
  units.forEach((u, k) => htmlWords(u.get()).forEach((w) => A.push(Object.assign({ u: k }, w))));
  const at = A.map((w) => w.t);
  const props = new Map();          // "i0:i1" -> [{ wit, words }]
  const sides = new Map();          // "i0:i1" -> witnesses reading the transcription there
  const maps = wits.map((W) => ({ W, m: align(at, W.words) }));
  maps.forEach(({ W, m }, wi) => {
    gaps(m, at.length).forEach((g) => {
      if (g.i1 - g.i0 - 1 > 6 || g.j1 - g.j0 - 1 > 6) return;
      const k = g.i0 + ":" + g.i1;
      if (!props.has(k)) props.set(k, []);
      props.get(k).push({ wi, words: W.words.slice(g.j0 + 1, g.j1) });
    });
  });
  // a witness reads the transcription across a gap when it aligns every word from i0 to i1 consecutively
  for (const k of props.keys()) {
    const [i0, i1] = k.split(":").map(Number);
    const s = [];
    maps.forEach(({ m }, wi) => {
      let ok = true;
      for (let i = i0; i < i1 && ok; i++) ok = m[i] >= 0 && m[i + 1] === m[i] + 1;
      if (ok) s.push(wi);
    });
    sides.set(k, s);
  }
  const edits = [];                 // { u, s, e, text }
  const c = { gaps: props.size, fixed: 0, refused: 0 };
  for (const [k, list] of props) {
    const [i0, i1] = k.split(":").map(Number);
    const by = new Map();
    list.forEach((p) => { const key = p.words.map(norm).join(" "); if (!by.has(key)) by.set(key, []); by.get(key).push(p); });
    const [key, agree] = [...by].sort((x, y) => y[1].length - x[1].length)[0];
    const mine = at.slice(i0 + 1, i1);
    const why = (r) => { c.refused++; log.push("  left  " + unitName(A[i0].u) + ": “" + ctx(i0, i1) + "” — " + r + " (" + [...by].map(([kk, v]) => (kk || "∅") + " ×" + v.length).join(", ") + ")"); };
    const ctx = (a, b) => at.slice(Math.max(0, a - 3), Math.min(at.length, b + 4)).join(" ");
    if (agree.length < 2) continue;                       // one witness alone: an OCR's own slip, most often
    if (sides.get(k).length) { why("a witness reads the transcription"); continue; }
    // a proofread transcription that reads otherwise outweighs two OCRs that share a misreading ("ot" for "of")
    if (list.some((p) => wits[p.wi].kind === "pg" && !agree.includes(p))) { why("the Gutenberg witness reads otherwise"); continue; }
    if (A[i0].u !== A[i1].u) { why("crosses a chapter or note"); continue; }
    const words = (agree.find((p) => wits[p.wi].kind === "pg") || agree[0]).words;
    if (words.map(norm).join("") === mine.map(norm).join("")) continue;   // spacing or a hyphen only
    if (words.some((w) => !dict.has(norm(w)) || ROMAN.test(w))) { why("a proposed word is not English"); continue; }
    // a word added or dropped, rather than changed, needs more: the OCRs share a page's layout
    if (!mine.length || !words.length) {
      if (opts.substOnly) { why("an addition or omission in a note"); continue; }
      if (Math.max(mine.length, words.length) > 2 && !agree.some((p) => wits[p.wi].kind === "pg") &&
          !(agree.length >= 3 && agree.length === wits.length)) {
        why("more than two words added or dropped, without Gutenberg or every witness"); continue;
      }
    }
    const u = A[i0].u, html = units[u].get();
    if (mine.length) {
      const s = A[i0 + 1].s, e = A[i1 - 1].e;
      if (/[^\s]/.test(html.slice(s, e).replace(WORD, ""))) { why("punctuation or markup inside"); continue; }
      edits.push({ u, s, e, text: words.join(" ") });
    } else {
      const s = A[i0].e;
      edits.push({ u, s, e: s, text: " " + words.join(" ") });
    }
    if (!words.length) {                                  // a word the printing does not have: take it and one space
      const last = edits[edits.length - 1];
      if (/\s/.test(html[last.s - 1] || "")) last.s--;
    }
    c.fixed++;
    log.push("  fixed " + unitName(u) + ": “" + mine.join(" ") + "” → “" + words.join(" ") + "”  [" + agree.length + "/" + wits.length + "]  …" + ctx(i0, i1) + "…");
  }
  // apply from the end of each unit backwards, so earlier offsets stand
  edits.sort((x, y) => x.u - y.u || y.s - x.s);
  edits.forEach((ed) => { const h = units[ed.u].get(); units[ed.u].set(h.slice(0, ed.s) + ed.text + h.slice(ed.e)); });
  return c;
}

/* The notes are short and stand elsewhere on the printed page, so each is aligned to a window of each witness
   found by its rarest three-word run. */
function noteWindows(noteWords, W, idx) {
  const n = noteWords.map(norm);
  const hits = [];
  for (let i = 0; i + 2 < n.length; i++) {
    const k = n[i] + " " + n[i + 1] + " " + n[i + 2];
    const at = idx.get(k);
    if (at && at.length === 1) hits.push(at[0] - i);
  }
  if (!hits.length) return null;
  hits.sort((a, b) => a - b);
  const mid = hits[hits.length >> 1];
  return [Math.max(0, mid - 20), Math.min(W.length, mid + n.length + 20)];
}

async function correctByWitnesses(chapters, BOOK, CACHE, fetchText, warn) {
  const cfg = BOOK.witnesses;
  const dir = path.join(CACHE, "witnesses");
  fs.mkdirSync(dir, { recursive: true });
  const log = [];
  /* the dictionary: the shelf's words, this book's own and a Gutenberg witness's. NOT the words two OCRs share:
     two scans of one printing read the same small capitals the same wrong way ("XXI. Bur" for "XXI. But"). */
  const dict = shelfDict();
  chapters.forEach((ch) => { htmlWords(ch.html).forEach((w) => dict.add(norm(w.t))); ch.notes.forEach((x) => htmlWords(x).forEach((w) => dict.add(norm(w.t)))); });
  const tot = { gaps: 0, fixed: 0, refused: 0, notesFixed: 0 };
  for (const vol of cfg.volumes) {
    const wits = [];
    for (const w of vol.witnesses) {
      const f = path.join(dir, w.id + ".txt");
      if (!fs.existsSync(f)) {
        const t = await fetchText(w.url);
        if (t.length < 100000) throw new Error("witness " + w.id + " arrived short (" + t.length + " bytes)");
        fs.writeFileSync(f, t);
      }
      wits.push({ id: w.id, kind: w.kind, words: witnessWords(fs.readFileSync(f, "utf8"), w.kind) });
    }
    wits.filter((W) => W.kind === "pg").forEach((W) => W.words.forEach((w) => dict.add(norm(w))));
    const chs = chapters.filter((ch) => ch.n >= vol.from && ch.n <= vol.to);
    /* each witness cut to the volume's own span: the translator's introduction quotes the opening words, and an
       introduction aligned to the first chapter offers its sentences as words the transcription dropped */
    const first = htmlWords(chs[0].html).slice(0, 40).map((w) => norm(w.t));
    const last = htmlWords(chs[chs.length - 1].html).slice(-40).map((w) => norm(w.t));
    wits.forEach((W) => {
      const n = W.words.map(norm), pos = new Map();
      for (let i = 0; i + 2 < n.length; i++) { const k = n[i] + " " + n[i + 1] + " " + n[i + 2]; pos.set(k, pos.has(k) ? -1 : i); }
      const hit = (arr) => { const r = []; for (let i = 0; i + 2 < arr.length; i++) { const p = pos.get(arr[i] + " " + arr[i + 1] + " " + arr[i + 2]); if (p >= 0) r.push(p - i); } return r.sort((a, b) => a - b); };
      const a = hit(first), z = hit(last);
      const from = a.length ? Math.max(0, a[a.length >> 1] - 5) : 0;
      const to = z.length ? Math.min(n.length, z[z.length >> 1] + 45) : n.length;
      W.words = W.words.slice(from, to);
    });
    log.push("Volume " + vol.label + " (parts " + vol.from + "–" + vol.to + "), witnesses " + wits.map((w) => w.id).join(", "));
    // the text
    const units = chs.map((ch) => ({ get: () => ch.html, set: (s) => { ch.html = s; } }));
    const c = correctUnits(units, wits, dict, log, (u) => "part " + chs[u].n);
    tot.gaps += c.gaps; tot.fixed += c.fixed; tot.refused += c.refused;
    // the notes, one at a time against a window of each witness
    const idxs = wits.map((W) => {
      const m = new Map(), n = W.words.map(norm);
      for (let i = 0; i + 2 < n.length; i++) { const k = n[i] + " " + n[i + 1] + " " + n[i + 2]; if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
      return m;
    });
    chs.forEach((ch) => ch.notes.forEach((note, ni) => {
      const nw = htmlWords(note).map((w) => w.t);
      if (nw.length < 4) return;
      const sub = [];
      wits.forEach((W, wi) => {
        const win = noteWindows(nw, W.words, idxs[wi]);
        if (win) sub.push({ id: W.id, kind: W.kind, words: W.words.slice(win[0], win[1]) });
      });
      if (sub.length < 2) return;
      const u = [{ get: () => ch.notes[ni], set: (s) => { ch.notes[ni] = s; } }];
      const nc = correctUnits(u, sub, dict, log, () => "part " + ch.n + " note " + (ni + 1), { substOnly: true });
      tot.notesFixed += nc.fixed; tot.refused += nc.refused;
    }));
  }
  fs.writeFileSync(path.join(CACHE, "witness-log.txt"), log.join("\n") + "\n");
  console.log("  witness correction: " + tot.fixed + " word(s) put back in the text and " + tot.notesFixed +
    " in the notes; " + tot.refused + " disagreement(s) left as transcribed (log: " + path.join(CACHE, "witness-log.txt") + ")");
  return tot;
}

module.exports = { correctByWitnesses, witnessWords, htmlWords };
