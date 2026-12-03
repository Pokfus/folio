/* .claude/hultzsch.js — the `hultzsch` layout of .claude/fetch-book.js (Dec 2026, Ashoka's edicts).

   E. Hultzsch, Inscriptions of Asoka, Corpus Inscriptionum Indicarum I (Oxford, 1925). No transcription exists
   anywhere (Wikisource has none, Gutenberg none), so the book is read off the Internet Archive's OCRs of the
   printing — the same situation as the `ocrvote` books, and the vote is theirs (.claude/ocr-vote.js). What is
   new is the PAGE: the "Texts and Translations" (printed pp. 1–182) set, for each edict at each site, a head
   ("THIRD ROCK-EDICT: GIRNAR"), the text in Devanagari or Kharoshthi type (which every OCR reads as noise), the
   same text in transliteration, then a head TRANSLATION and Hultzsch's English, with his footnotes at the foot
   of every page. Only the English is wanted. So each witness is walked in reading order with a two-state
   machine: a TRANSLATION head opens a unit (titled by the last edict head before it) and starts keeping prose;
   any other structural head stops it. Running heads, page numbers, footnotes (smaller type below the body) and
   the plates (whole leaves of rubbings, captioned "Scale One-sixth") are dropped by geometry.

   Units, not leaves, are the chapters: several edicts share a page. The PRIMARY's units must come out exactly
   as the entry declares (`ocr.units`, the transcribed titles in order); every other witness must come out with
   the same number, which is the check that no TRANSLATION head was missed or invented by any of them.

   Then: the names. The translation prints Hultzsch's diacritics (Dēvānāṁpriya Priyadarśin, Kaliṅga, the
   Mahāmātras), which no OCR keeps — they read Devanampriya, PriyadarSin, Priyadarfiin, Bevanampriya. Each
   token is mapped through the entry's `names` table (patterns → the form read off the page images) in every
   witness BEFORE the vote, so the vote compares like with like and a name never loses to a misreading of
   itself. A name the table does not hold stays as the vote leaves it — without its diacritics — and the run
   lists the capitalised words no dictionary knows, which is how the table was built.

   Every word comes from one of the scans; the table restores marks the OCR lost, never a letter it did not
   read (each pattern requires the letters, and only adds the marks). */
"use strict";
const fs = require("fs");
const path = require("path");
const ov = require("./ocr-vote.js");

const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const letters = (t) => t.replace(/[^A-Za-z]/g, "");
const capsy = (t) => { const l = letters(t); return l.length >= 4 && l.replace(/[^A-Z]/g, "").length / l.length > 0.75; };

/* One witness → units [{ title, paras: [[token…]…], leaf }]. */
function translationStream(pages, w, o, dict, stats) {
  const inRange = pages.filter((p) => p.leaf >= w.from && p.leaf <= w.to);
  /* the body's row height, measured over the whole range on rows of six words or more AS A SHARE OF THE LEAF'S
     WIDTH: one scan changes resolution part-way (leaf 165 of the Archive's copy is half the size of leaf 164) */
  const hs = [];
  for (const p of inRange) for (const r of ov.rowsOf(p)) if (r.ws.length >= 6) hs.push(r.h / p.w);
  const Hrel = med(hs);
  const english = (ws) => { const t = ws.map((x) => x.t.toLowerCase().replace(/[^a-z]/g, "")).filter((x) => x.length > 1); return t.length ? t.filter((x) => dict.has(x)).length / t.length : 0; };
  const structural = new RegExp(o.structural, "i");
  const units = [];
  let mode = "skip", title = "", cur = null, para = null;
  const endPara = () => { if (cur && para && para.length) cur.paras.push(para); para = null; };
  for (const p of inRange) {
    const Hb = Hrel * p.w;
    let rows = ov.rowsOf(p).filter((r) => /[A-Za-z0-9]/.test(r.ws.map((x) => x.t).join("")));
    // a plate: a leaf of rubbings, captioned with its scale, or a leaf with almost no lines of words
    const long = rows.filter((r) => r.ws.filter((x) => /[A-Za-z]{3}/.test(x.t)).length >= 4);
    if (rows.some((r) => /^\W*(Scale|Page)\b/i.test(r.ws.map((x) => x.t).join(" "))) || long.length < 3) { stats.plates++; continue; }
    // the running head (THE INSCRIPTIONS OF ASOKA, or the edict's name with the page number) and a page number
    if (rows.length) {
      const t = rows[0].ws.map((x) => x.t).join(" ");
      if (rows[0].c < p.h * 0.12 && (/ASOKA/i.test(t) || (capsy(t) && /\d/.test(t)) || /^[\divxlc\s.,'*■•]+$/i.test(t))) { rows.shift(); stats.heads++; }
    }
    if (rows.length && /^[\divxlc\s.,'*]+$/i.test(rows[rows.length - 1].ws.map((x) => x.t).join("")) && rows[rows.length - 1].c > p.h * 0.85) rows.pop();
    // the footnotes: from the first small row, set off by a gap, after which most rows are small
    const pitch = med(rows.slice(1).map((r, i) => r.c - rows[i].c).filter((d) => d > Hb && d < Hb * 3)) || Hb * 1.6;
    let fi = rows.length;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].h >= Hb * o.noteRatio || capsy(rows[i].ws.map((x) => x.t).join(" "))) continue;
      const rest = rows.slice(i), small = rest.filter((r) => r.h < Hb * o.noteRatio).length;
      // or the notes' closer line spacing, where a rubbing's specks have inflated the rows' heights
      const restPitch = med(rest.slice(1).map((r, k) => r.c - rest[k].c).filter((d) => d > Hb * 0.8 && d < Hb * 2.2));
      if (rows[i].c - rows[i - 1].c > pitch * 1.25 && (small >= rest.length * 0.65 || (rest.length >= 4 && restPitch && restPitch < pitch * 0.9))) { fi = i; break; }
    }
    stats.notes += rows.length - fi;
    rows = rows.slice(0, fi);
    // the column's left edge: the commonest start of the long rows
    const starts = rows.filter((r) => r.ws.length >= 4).map((r) => r.x0);
    const L = starts.length ? starts.reduce((b, e) => (starts.filter((v) => Math.abs(v - e) <= Hb * 0.4).length > starts.filter((v) => Math.abs(v - b) <= Hb * 0.4).length ? e : b), starts[0]) : 0;
    let dead = false;   // the rest of the page is not translation; a head on it still counts
    for (const r0 of rows) {
      /* specks of a rubbing read as tokens: no letter (and not a figure or a dash), or one letter that is not a
         word (a, I, O) nor a clause letter */
      const speck = (x) => { const n = letters(x.t).length; return (n === 0 && !/^\(?\d+\)?[.,;:)]*$/.test(x.t) && !/^[—–]+$/.test(x.t)) || (n === 1 && !/^[("'‘“\[]*[aAIO][.,;:!?)'’”\]]*$/.test(x.t) && !/^\([A-Za-z]\)/.test(x.t) && !/^\d/.test(x.t)); };
      /* A LACUNA is printed as a run of spaced dots (". . . . ."), which the engines read as a run of "." tokens
         or one "....". A run of two or more dot tokens, or one token of two dots or more, becomes ONE "…"; a lone
         "." is a speck like any other (a full stop is read on its word). */
      const ws0 = [];
      // the dots are also read as the glyphs of a speck ("• • « .", ". * . .", ", ■ . ."): a run of such tokens
      // counts when two of them are dots
      const dotty = (t) => /^[.…•·«»*■,:;\-]+$/.test(t);
      for (let k = 0; k < r0.ws.length; k++) {
        if (dotty(r0.ws[k].t)) {
          let e = k; while (e + 1 < r0.ws.length && dotty(r0.ws[e + 1].t)) e++;
          const run = r0.ws.slice(k, e + 1).map((x) => x.t), dots = run.filter((t) => /^[.…•·]+$/.test(t)).join("");
          // the dots that open a clause ("(G) . . . . . Brāhmaṇas") are often read as ONE glyph
          const opens = k === 1 && /^\([A-Z]{1,2}\)$/.test(r0.ws[0].t) && e + 1 < r0.ws.length;
          if (e === k && !opens && !/^(?:\.{2,}|…)$/.test(run[0])) { ws0.push(r0.ws[k]); continue; }
          if (opens || dots.length >= 2 || /…/.test(dots)) { ws0.push(Object.assign({}, r0.ws[k], { t: "…", x1: r0.ws[e].x1 })); stats.lacunae++; }
          k = e; continue;
        }
        ws0.push(r0.ws[k]);
      }
      // a colon, semicolon or quotation mark set off by the period's spacing ("this :", "Nirgranthas ;") is not a speck
      const r = Object.assign({}, r0, { ws: ws0.filter((x) => x.t === "…" || /^[;:!?‘’“”'"]+$/.test(x.t) || !speck(x)) });
      if (!r.ws.length) continue;
      r.x0 = r.ws[0].x0;
      let t = r.ws.map((x) => x.t).join(" ");
      // a head the engine ran into a row of specks: a run of three capitalised words naming an edict
      const run = /(?:^|\s)((?:[A-Z][A-Z'-]+[:;,.]?\s+){2,}[A-Z][A-Z'-]+)/.exec(t);
      if (!capsy(t) && run && structural.test(run[1]) && letters(run[1]).length >= 12) t = run[1];
      const isHead = capsy(t) && letters(t).length >= 5 && ((r.x0 - L) > Hb * 1.5 || (structural.test(t) && /[A-Z]{4}/.test(t)));
      if (isHead) {
        if (/TRANSLAT/i.test(t)) {
          endPara();
          cur = { title, paras: [], leaf: p.leaf, head: t };
          units.push(cur); mode = "keep"; dead = false; continue;
        }
        if (structural.test(t)) { endPara(); title = t; mode = "skip"; cur = null; continue; }
        if (mode === "keep") stats.oddHeads.push(p.leaf + ": " + t);
        continue;
      }
      if (mode !== "keep") continue;
      /* a row that is not English — a footnote the geometry missed, or a line of the inscription where a head
         was missed — ends the PAGE, not the translation: a translation runs on over the page turn */
      if (dead) continue;
      const low = r.ws.filter((x) => /^[^A-Za-z]*[a-z]/.test(x.t) && letters(x.t).length >= 2);
      // a line of the inscription opens on its line number: a figure, then a clause letter or a word no dictionary knows
      const lineNo = /^[\dIl]{1,2}$/.test(r.ws[0].t) && r.ws[1] && (/^\(/.test(r.ws[1].t) || !dict.has(r.ws[1].t.toLowerCase().replace(/[^a-z]/g, "")));
      // a row with no word of three letters is specks
      if (!r.ws.some((x) => /[A-Za-z]{3}/.test(x.t))) { stats.specks++; continue; }
      if (lineNo || (low.length >= 3 && english(low) < 0.3)) { stats.leaks.push(p.leaf + ": " + t.slice(0, 60)); dead = true; continue; }
      const words = [];
      for (let k = 0; k < r.ws.length; k++) {
        const x = r.ws[k];
        if (/^\d{1,3}\)?$/.test(x.t) && k > 0 && /\($/.test(r.ws[k - 1].t)) { words.push(x.t); continue; }
        const raised = (x.y1 - x.y0) < r.h * 0.7 && x.y1 < r.c + r.h * 0.15;
        // a footnote mark: a raised figure, or one of the glyphs the engines read for it
        if ((raised && /^[\d*’'^®°s]{1,3}$/.test(x.t) && !/^[’']$/.test(x.t)) || /^[\^®©■•°*¤¶§†‡]+$/.test(x.t)) { stats.marks++; continue; }
        const c = x.t.replace(/[\^®©■•°¤¶§†‡*]+/g, "");
        if (c) words.push(c);
      }
      // detached punctuation joins its word
      for (let k = 0; k < words.length; k++) {
        if (/^[,;:.?!)\]”’']+$/.test(words[k]) && k > 0) { words[k - 1] += words[k]; words.splice(k, 1); k--; }
        else if (/^[(\[“‘]+$/.test(words[k]) && k < words.length - 1) { words[k + 1] = words[k] + words[k + 1]; words.splice(k, 1); k--; }
      }
      if (!words.length) continue;
      const clause = /^\([A-Za-z0-9]{1,2}\)/.test(words[0]);
      if (!para || clause || (r.x0 - L) > Hb * 0.7) { endPara(); para = []; }
      const last = para[para.length - 1];
      if (last && /[A-Za-z]-$/.test(last)) { para[para.length - 1] = last + "\u00ad" + words.shift(); }
      para.push(...words);
    }
  }
  endPara();
  return units;
}

/* The names: a token (its core, punctuation kept outside) matched in full by a pattern takes the table's form. */
function nameMapper(table) {
  const rows = table.map(([re, to]) => [new RegExp("^(?:" + re + ")$"), to]);
  let hits = 0;
  const map = (t) => {
    const m = /^([^A-Za-z£]*)([\s\S]*?)([^A-Za-z]*)$/.exec(t);
    if (!m || !m[2]) return t;
    // a name broken over a line end ("Deva-" | "nampriya") is tried whole first
    const whole = m[2].replace(/-?\u00ad/g, "");
    if (whole !== m[2]) for (const [re, to] of rows) if (re.test(whole)) { hits++; return m[1] + whole.replace(re, to) + m[3]; }
    // a hyphenated compound: map each part (dharma-mahāmātras, Dēvānāṁpriya's)
    const parts = m[2].split(/(-\u00ad|-|\u00ad|['’]s\b)/);
    let changed = false;
    const out = parts.map((s) => {
      for (const [re, to] of rows) if (re.test(s)) { const v = s.replace(re, to); if (v !== s) changed = true; return v; }
      return s;
    }).join("");
    if (changed) hits++;
    return m[1] + out + m[3];
  };
  return { map, hits: () => hits };
}

async function hultzschBook(BOOK, ctx) {
  const o = BOOK.ocr, log = ctx.log;
  ov.SHELF.self = ctx.id;
  const files = [];
  for (let k = 0; k < o.witnesses.length; k++) {
    const cf = path.join(ctx.cache, "w" + k + ".djvu.xml");
    if (ctx.force || !fs.existsSync(cf)) { fs.mkdirSync(ctx.cache, { recursive: true }); fs.writeFileSync(cf, await ctx.fetchText(o.witnesses[k].url)); }
    files.push(fs.readFileSync(cf, "utf8"));
  }
  const dict = ov.shelfDict();
  const never = new Set(o.never || []); for (const w of never) dict.delete(w.toLowerCase());
  const fix = ov.mkFixer(dict, never);
  const names = nameMapper(o.names || []);
  const known = new Set();
  for (const [, to] of o.names || []) { const f = to.replace(/\$\d/g, "").toLowerCase(); known.add(f); known.add(f + "s"); }
  let prefixed = 0;
  const ws = o.witnesses.map((w, k) => {
    const stats = { plates: 0, heads: 0, notes: 0, marks: 0, specks: 0, lacunae: 0, leaks: [], oddHeads: [] };
    const units = translationStream(ov.djvuPages(files[k]), w, o, dict, stats);
    const toks = [], pos = [];
    units.forEach((u, ui) => u.paras.forEach((pa, pi) => pa.forEach((t) => {
      let v = names.map(t);
      if (v === t) { v = fix(t); if (v !== t) prefixed++; }
      toks.push(v); pos.push([ui, pi]);
    })));
    log("  witness " + (k + 1) + ": " + units.length + " translations, " + toks.length + " words; " + stats.plates + " plate(s), " +
      stats.heads + " running head(s), " + stats.notes + " footnote row(s), " + stats.marks + " footnote mark(s) dropped, " + stats.lacunae + " lacuna(e) kept");
    for (const l of stats.leaks) log("    ! a line of inscription after a translation (a head missed?) at leaf " + l);
    for (const l of stats.oddHeads) log("    ! a head that is neither TRANSLATION nor an edict's, ignored, at leaf " + l);
    return { units, toks, pos };
  });
  const A = ws[0];
  if (A.units.length !== o.units.length) {
    A.units.forEach((u, i) => log("    " + (i + 1) + " leaf " + u.leaf + ": " + u.title + "  ⇢  " + (o.units[i] || "—")));
    throw new Error("hultzsch: " + A.units.length + " translations read, " + o.units.length + " declared");
  }
  ws.slice(1).forEach((w, k) => { if (w.units.length !== A.units.length) log("    ! witness " + (k + 2) + " read " + w.units.length + " translations against the primary's " + A.units.length + " (its words are still aligned)"); });
  // the edict heads as read, against the declared titles: a loose check that the order is the book's
  A.units.forEach((u, i) => {
    const a = letters(u.title).toUpperCase().slice(0, 6), b = letters(o.units[i]).toUpperCase().slice(0, 6);
    if (a !== b) log("    ? translation " + (i + 1) + " follows the head “" + u.title + "”, declared “" + o.units[i] + "”");
  });
  const others = ws.slice(1).map((w) => ({ t: w.toks, m: ov.align(A.toks, w.toks) }));
  others.forEach((x, k) => log("  witness " + (k + 2) + " aligned on " + x.m.filter((j) => j >= 0).length + " of " + A.toks.length + " words"));
  const extra = new Set(known);
  let r = ov.vote(A.toks, others, dict, extra);
  const lw = (x) => x.replace(/\u00ad/g, "").toLowerCase().replace(/[^a-z']/g, "");
  const tw = new Set(); r.ties.forEach((t) => t.cands.forEach((c) => c.forEach((x) => tw.add(lw(x)))));
  extra.bigram = ov.shelfBigrams([...tw]);
  r = ov.vote(A.toks, others, dict, extra);
  log("  " + names.hits() + " name(s) given their diacritics; " + prefixed + " token(s) repaired by a single confusion; " + r.log.sub +
    " punctuation reading(s) and " + r.log.blocks + " disagreement(s) settled for another witness, " + (r.log.ties || 0) + " of them by the shelf's word pairs");
  const paras = A.units.map((u) => u.paras.map(() => []));
  const put = (i, t) => { const [ui, pi] = A.pos[Math.max(i, 0)]; paras[ui][pi].push(t); };
  for (let i = -1; i < A.toks.length; i++) {
    if (i >= 0 && r.pre.has(i)) r.pre.get(i).forEach((t) => put(i, t));
    // a lacuna the primary read is kept although a witness that missed the dots outvotes it: dots are not a reading
    if (i >= 0 && (!r.del.has(i) || A.toks[i] === "…")) put(i, A.toks[i] === "…" ? "…" : r.out[i]);
    if (r.ins.has(i)) r.ins.get(i).forEach((t) => put(i, t));
  }
  const dehy = (t) => t.replace(/([A-Za-zÀ-ɏḀ-ỿ‘’']+)-\u00ad([A-Za-zÀ-ɏḀ-ỿ‘’']+)/g, (m, a, b) =>
    dict.has((a + b).toLowerCase()) || known.has((a + b).toLowerCase()) ? a + b : (known.has(a.toLowerCase()) || known.has(b.toLowerCase()) || (dict.has(a.toLowerCase()) && dict.has(b.toLowerCase())) ? a + "-" + b : a + b)).replace(/\u00ad/g, "");
  const counts = { specks: 0, spaces: 0, quotes: 0, oddQuotes: 0, figures: 0, slashes: 0, marksQ: 0 };
  const texts = paras.map((u) => u.map((pa) => dehy(pa.join(" ")).replace(/…(?:\s*…)+/g, "…")));
  const I = ov.internalFix([].concat(...texts), new Set([...dict, ...known]));
  const esc = (s) => s.replace(/&(?!amp;|lt;|gt;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const unknown = new Map(), clauses = [];
  const out = texts.map((u, i) => {
    // a paragraph broken without cause (a page turn) is rejoined: one that does not open on a clause letter
    const ps = [];
    for (const t of u) { if (ps.length && !/^\(/.test(t) && !/[.?!:;’”)—]$/.test(ps[ps.length - 1])) ps[ps.length - 1] += " " + t; else ps.push(t); }
    /* THE CLAUSE LETTERS run (A), (B) … (Z), (AA), (BB) … through every edict, and the engines misread them
       ((P) for (F), (II) for (M), (B) for (R)). A letter that breaks the run is set to the one the run wants
       where the letters on BOTH sides agree with that (or it is the last), and every repair is counted. */
    const seq = (k) => (k < 26 ? String.fromCharCode(65 + k) : String.fromCharCode(65 + k - 26).repeat(2));
    const idx = (L) => { L = L.replace(/\s/g, ""); if (/^[A-Z]$/.test(L)) return L.charCodeAt(0) - 65; if (/^([A-Z])\1$/.test(L)) return L.charCodeAt(0) - 65 + 26; return -1; };
    // a clause the vote ran into the one before it ("… the Kaliṅgas (B) …", a witness's reading of the span
    // across the clause taken whole) is set back on its own line when its letter is the next of the run
    for (let k = 0; k < ps.length; k++) {
      const m0 = /^\(([A-Z]{1,2})\)/.exec(ps[k]); if (!m0) continue;
      const m = new RegExp("\\s\\((" + seq(idx(m0[1]) + 1) + ")\\)\\s").exec(ps[k]);
      if (m && idx(m0[1]) >= 0) { ps.splice(k + 1, 0, ps[k].slice(m.index + 1)); ps[k] = ps[k].slice(0, m.index); }
    }
    for (let k = 0; k < ps.length; k++) ps[k] = ps[k].replace(/…(?:\s*…)+/g, "…")
      // a footnote figure the geometry did not see raised ("(of Mahāmātras) 7 also", "harsh treatment. 6"):
      // Hultzsch writes his numbers in words, and his one figure in the text stands between dashes ("two—2—")
      .replace(/(?<=[A-Za-zÀ-ɏḀ-ỿ.,;:)\]’-]) \d{1,2}(?=[ .,;]|$)/g, () => { counts.figures++; return ""; })
      // a footnote mark read as "™"; a closing quotation mark (or a comma) under a mark read as "/" at a word's end:
      // a quotation mark where one is open in the paragraph, else a comma
      .replace(/™/g, () => { counts.figures++; return ""; });
    for (let k = 0; k < ps.length; k++) {
      let open = false;
      ps[k] = ps[k].replace(/[‘’]|(?<=[A-Za-z)\]])\/(?=[\s—]|$)/g, (m, at, str) => {
        if (m === "‘") { open = true; return m; }
        if (m === "’") {
          if (open) { open = false; return m; }
          // a closing mark with nothing open, not an apostrophe (one’s, Brāhmaṇas’, king’s): a footnote mark
          if (/[A-Za-zÀ-ɏḀ-ỿ]/.test(str[at + 1] || "") || /s$/.test(str.slice(0, at))) return m;
          counts.marksQ++; return "";
        }
        counts.slashes++; if (open) { open = false; return "’"; } return at + 1 >= str.length ? "." : ",";
      })
      // a straight mark before a capital opens a quotation (“say:—' This”, “(D)' Meritorious”)
      .replace(/(^|[\s—:;,)])\s*'\s*(?=[A-Z])/g, (m, p) => { counts.marksQ++; return (p === ")" ? ") " : p) + "‘"; })
      .replace(/‘ (?=[A-Z])/g, "‘");
    }
    const lets = ps.map((t) => { const m = /^\(([^)]{1,3})\)/.exec(t); return m ? m[1] : null; });
    for (let k = 0; k < ps.length; k++) {
      if (lets[k] === null) continue;
      const prevK = lets.slice(0, k).reverse().find((x) => x !== null), nextK = lets.slice(k + 1).find((x) => x !== null);
      const want = prevK === undefined ? 0 : idx(prevK) + 1;
      if (prevK !== undefined && idx(prevK) < 0) continue;
      if (idx(lets[k]) === want) continue;
      if (nextK !== undefined && idx(nextK) !== want + 1) continue;
      if (prevK === undefined && nextK === undefined) continue;
      clauses.push((i + 1) + ": (" + lets[k] + ") → (" + seq(want) + ")");
      ps[k] = ps[k].replace(/^\([^)]{1,3}\)/, "(" + seq(want) + ")"); lets[k] = seq(want);
    }
    const html = ps.map((t) => {
      t = ov.tidy(ov.spacing(I.apply(t)), o, counts);
      for (const w of t.match(/[A-ZĀĒĪŌŪŚṢ][A-Za-zÀ-ɏḀ-ỿ]+/g) || []) { const l = w.toLowerCase(); if (!dict.has(l) && !known.has(l)) unknown.set(w, (unknown.get(w) || 0) + 1); }
      return "<p>" + esc(t) + "</p>";
    }).join("\n");
    return { n: i + 1, html, notes: [] };
  });
  log("  " + clauses.length + " clause letter(s) set back into their run: " + clauses.join(", "));
  log("  " + I.map.size + " rare word(s) taken to a frequent one of the book: " + [...I.map].map(([a, b]) => a + "→" + b).join(", "));
  log("  " + out.length + " translations; " + counts.specks + " speck token(s) dropped, " + counts.figures + " stray footnote figure(s), " + counts.slashes + " slash(es) read as a quotation mark or comma, " + counts.marksQ + " quotation mark(s) set right or dropped as a footnote mark, " + counts.spaces + " misread space(s) restored" +
    (o.curly ? "; " + counts.quotes + " straight double quote(s) paired, " + counts.oddQuotes + " paragraph(s) left with one open" : ""));
  if (ctx.listUnknown) log("  capitalised words no dictionary or name row knows: " + [...unknown].sort((a, b) => b[1] - a[1]).map(([w, n]) => w + " " + n).join(", "));
  return out;
}

module.exports = { hultzschBook, translationStream, nameMapper };
