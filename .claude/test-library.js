#!/usr/bin/env node
/* ============================================================
   test-library.js — the Library: the shelf, one book, and the reader's place.

     NODE_PATH=<scratch>/node_modules node .claude/test-library.js

   What this guards, and why each one is here rather than left to a screenshot:

   · THE RENAME. Two pages called Library — one of them titled Collections — is how a reader ends up
     on the wrong one, and nothing throws when a label is stale. The old #decks address must still
     work (every link ever shared points at it) while calling itself Collections everywhere.
   · THE TEXT IS LAZY. A book is ~450 KB. If books/<id>.js ever reaches the eager load path the site
     gets slower for every visitor who never opens a book, and the only symptom is a slower site —
     nobody reports that. So: not requested on boot, not on the shelf, only on the book itself.
   · THE READER'S PLACE. The whole point of the feature. It has to survive a RELOAD (not just a
     re-render), come back on the same chapter, and be stored as a fraction rather than a pixel
     offset — a pixel offset silently moves the place the moment the text size or the width changes,
     which is exactly the case a phone hits and a test window does not.
   · THE APPARATUS. Gloss links must resolve inside the prose and the translator's notes must be
     numbered by the site's own footnote pass. A note marker whose number has no entry behind it is
     REMOVED by wireFootnotes, so a mis-wired book loses its markers silently.
   · THE LICENCE. The book page states the translation and the grounds it is public domain on. That
     sentence is the reason the text may be served at all; if it ever stops rendering, the site is
     hosting a book with nothing on the page saying why it may.
   ============================================================ */

const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

let pass = 0, fail = 0;
const check = (label, ok, detail) => {
  if (ok) { pass++; console.log("  ok   " + label); }
  else { fail++; console.log("  FAIL " + label + (detail ? "  → " + detail : "")); }
};

const PHONE = { width: 390, height: 844 };
const DESK = { width: 1280, height: 900 };
/* THE TIMELINE SHELF AT ITS WIDEST (Nov 2026). From 1100px the Library page is the Reading room, a
   different page with a suite of its own (test-library-room.js); the banners this file's section 2 reads
   are the page below that width, two to a row from 1025px. */
const SHELF = { width: 1080, height: 900 };

/* Read the SHIPPED book files and look for Wikisource's own stylesheet in them. Done in Node, over
   every chapter of every book, rather than in the page over whichever chapter happens to be open —
   the leak sat in 24 of Seneca's 335 notes and each one is only visible to a reader who opens that
   chapter's fold, so a one-chapter check is a check that passes by luck. */
function shippedBookLeaks() {
  const dir = path.join(ROOT, "books");
  const bad = { n: 0, notes: [], html: [] };
  if (!fs.existsSync(dir)) return bad;
  fs.readdirSync(dir).filter((f) => f.endsWith(".js")).forEach((f) => {
    global.window = {};
    delete require.cache[require.resolve(path.join(dir, f))];
    require(path.join(dir, f));
    (global.window.FOLIO_BOOKS_IN || []).forEach((b) => {
      (b.chapters || []).forEach((c) => {
        bad.n++;
        // a CSS rule set, however it arrived: the class MediaWiki scopes them with, a surviving
        // <style> tag, or a bare `selector{prop:value}` in what should be a sentence
        (c.notes || []).forEach((s, i) => {
          if (/\.mw-parser-output|<style|\{[^{}]*:[^{}]*\}/.test(s)) bad.notes.push(b.id + " " + c.n + "#" + (i + 1));
        });
        if (/\.mw-parser-output|<style/.test(c.html || "")) bad.html.push(b.id + " " + c.n);
      });
    });
  });
  return bad;
}

/* Both halves of one book, read off the files that shipped and measured against each other. Written
   for The City of God, whose reader serves one book and so cannot be proved inert by re-running a
   sibling — see the note at its call site. Returns null when the book is not on disk. */
function shippedPair(id) {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, id + ".js"), laF = path.join(dir, id + ".la.js");
  if (!fs.existsSync(enF) || !fs.existsSync(laF)) return null;
  global.window = {};
  [enF, laF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === id);
  const la = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === id);
  if (!en || !la) return null;
  const nums = (h) => (h.match(/class="bk-n"[^>]*>(\d+)</g) || []).map((s) => +s.match(/>(\d+)</)[1]);
  const out = { en: en.chapters, la: la.chapters, secEn: 0, secLa: 0, pairs: 0, gaps: [], notSeq: [], noteFaults: [], caput: 0 };
  la.chapters.forEach((c) => { out.caput += (c.html.match(/CAPUT/g) || []).length; });
  en.chapters.forEach((c) => {
    const o = la.chapters.find((x) => x.n === c.n);
    const a = nums(c.html), b = o ? nums(o.html) : [];
    out.secEn += a.length; out.secLa += b.length;
    if (!a.every((v, i) => v === i + 1)) out.notSeq.push("en " + c.n);
    if (!b.every((v, i) => v === i + 1)) out.notSeq.push("la " + c.n);
    const sa = new Set(a), sb = new Set(b);
    const miss = a.filter((v) => !sb.has(v)), extra = b.filter((v) => !sa.has(v));
    if (a.length && !miss.length && !extra.length) out.pairs++;
    else out.gaps.push(c.n + ": en-only " + miss.join(",") + " la-only " + extra.join(","));
    const m = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((x) => +x[1]);
    if (m.some((v) => v > (c.notes || []).length)) out.noteFaults.push(c.n + " marker past end of list");
    for (let i = 1; i <= (c.notes || []).length; i++) if (!m.includes(i)) { out.noteFaults.push(c.n + " note " + i + " unreferenced"); break; }
  });
  return out;
}

/* THE SUMMA, read off the one file that shipped. A single column, so shippedPair cannot serve; and
   its reader (markArticuli) is written for this book alone, so there is no sibling to diff it
   against and this sweep is what stands in for one. */
function shippedBook(id) {
  const f = path.join(ROOT, "books", id + ".js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const b = (global.window.FOLIO_BOOKS_IN || []).find((x) => x.id === id);
  if (!b) return null;
  const o = { chapters: b.chapters.length, secs: 0, none: [], disorder: [], strayArt: 0,
              notes: 0, noteFaults: [], parts: [], intro: b.intro || "" };
  b.chapters.forEach((c) => {
    const n = (c.html.match(/class="bk-n"[^>]*>(\d+)</g) || []).map((s) => +s.match(/>(\d+)</)[1]);
    o.secs += n.length;
    o.parts[c.p - 1] = (o.parts[c.p - 1] || 0) + 1;
    if (!n.length) o.none.push(c.n);
    /* Ascending with no duplicate rather than a clean 1..N: fourteen questions are short a heading in
       the transcription and the numbering shows WHERE, which is the honest rendering — 1 and 4 on a
       page that prints its first and fourth headings and nothing between. */
    if (n.some((v, i) => i && v <= n[i - 1])) o.disorder.push(c.n + " [" + n.join(",") + "]");
    o.strayArt += (c.html.match(/<b>\s*Art\.\s*\d/g) || []).length;
    o.notes += (c.notes || []).length;
    const m = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((x) => +x[1]);
    if (m.some((v) => v > (c.notes || []).length)) o.noteFaults.push(c.n + " marker past end of list");
    for (let i = 1; i <= (c.notes || []).length; i++)
      if (!m.includes(i)) { o.noteFaults.push(c.n + " note " + i + " unreferenced"); break; }
  });
  return o;
}

/* THE RIGVEDA, read off the two files that shipped. Its reader (extractSukta / suktaSanskrit) serves
   ONE book, so there is no sibling to diff it against and this sweep is what stands in for one.

   EVERY FAULT IT HUNTS IS SILENT. The transcription uses four different shapes and 1,023 of the 1,028
   hymns are plain text with no markup at all; a shape that stops being recognised does not throw and
   does not shorten the book — its hymns come through as one unnumbered block, which looks like a
   hymn. The Sanskrit pages each carry Sayana's commentary at ten times the length of the text, so a
   leak there makes a hymn longer rather than shorter. And mandala 8 numbers the Valakhilya
   differently in the two editions, which is the fault that would pair 55 hymns with hymns that are
   not their counterparts while both columns stayed complete and every count read healthy. */
function rigvedaChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "rigveda.js"), saF = path.join(dir, "rigveda.sa.js");
  if (!fs.existsSync(enF) || !fs.existsSync(saF)) return null;
  global.window = {};
  [enF, saF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "rigveda");
  const sa = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "rigveda");
  if (!en || !sa) return null;
  const nums = (h) => (h.match(/class="bk-n"[^>]*>(\d+)</g) || []).map((s) => +s.match(/>(\d+)</)[1]);
  const byN = {}; sa.chapters.forEach((c) => { byN[c.n] = c; });
  const o = { chapters: en.chapters.length, saChapters: sa.chapters.length, enV: 0, saV: 0,
              pairs: 0, unpaired: [], mandalas: [], empty: [], disorder: [], notes: 0,
              noteOn: [], noteFaults: [], commentary: [], titles: 0, m8pairs: 0, m8: 0,
              intro: en.intro || "" };
  en.chapters.forEach((c) => {
    const a = nums(c.html), b = byN[c.n] ? nums(byN[c.n].html) : [];
    o.enV += a.length; o.saV += b.length;
    o.mandalas[c.p - 1] = (o.mandalas[c.p - 1] || 0) + 1;
    if (!a.length) o.empty.push(c.t);
    if (a.some((v, i) => i && v <= a[i - 1])) o.disorder.push("en " + c.t);
    if (b.some((v, i) => i && v <= b[i - 1])) o.disorder.push("sa " + c.t);
    /* the tab IS the citation — "10.129", not a running number */
    if (/^\d+\.\d+$/.test(c.t)) o.titles++;
    const A = new Set(a), B = new Set(b);
    const exact = a.length && !a.filter((v) => !B.has(v)).length && !b.filter((v) => !A.has(v)).length;
    if (exact) o.pairs++; else o.unpaired.push(c.t);
    if (c.p === 8) { o.m8++; if (exact) o.m8pairs++; }
    o.notes += (c.notes || []).length;
    if ((c.notes || []).length) o.noteOn.push(c.t);
    const m = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((x) => +x[1]);
    if (m.some((v) => v > (c.notes || []).length)) o.noteFaults.push(c.t + " marker past end of list");
    for (let i = 1; i <= (c.notes || []).length; i++)
      if (!m.includes(i)) { o.noteFaults.push(c.t + " note " + i + " unreferenced"); break; }
  });
  /* Sayana's bhashya is Sanskrit prose about the hymn rather than the hymn, and it names its own
     sources constantly; a leak shows up as the commentary's stock vocabulary inside the verse. */
  sa.chapters.forEach((c) => {
    if (/सायण|भाष्यम्|इत्यनुक्रमणिकाया|निरु\./.test(c.html)) o.commentary.push(c.t);
  });
  return o;
}

/* DON QUIXOTE, read off the file that shipped. It needed no new reader at all — `body: "plain"` and
   `dropHeadings` between them are the whole configuration — so unlike the Summa's and the Aeneid's
   this is not standing in for a sibling diff. What it stands in for is that those two GATES are
   still firing, and both fail silently and in opposite directions: without `dropHeadings` every one
   of the 126 chapters opens by repeating the title Folio has just printed above it, and without the
   ws-noexport rule each opens on the wiki's own bibliographic header rendered as a quotation. In
   neither case does anything throw, nothing is lost, and the chapter is LONGER rather than shorter,
   which is the shape every count reads as healthy.

   The other half is the PART SPLIT. The chapters run 1..126 straight through while the novel is
   cited by part and chapter, so page() sends 1–52 to Volume 1 and 53–126 to Volume 2 and the titles
   carry the citation; get that boundary wrong by one and the book comes back complete, in order,
   with 126 chapters of real Cervantes filed under the wrong numbers. */
function quixoteChecks() {
  const f = path.join(ROOT, "books", "don-quixote.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const b = (global.window.FOLIO_BOOKS_IN || []).find((x) => x.id === "don-quixote");
  if (!b) return null;
  const o = { chapters: b.chapters.length, p1: 0, p2: 0, tab53: "", cited: 0, titles: new Set(),
              heads: [], junk: [], verse: 0, quotes: 0, marks: 0, notes: 0, shortest: 1e9,
              chars: 0, open: 0, close: 0, windmills: false, front: false,
              intro: b.intro || "" };
  b.chapters.forEach((c) => {
    if (c.p === 1) o.p1++; else if (c.p === 2) o.p2++;
    if (/^(I|II)\.\d+ \S/.test(c.t)) o.cited++;
    o.titles.add(c.t);
    /* the chapter's own title left standing in the prose — what the title peel exists to prevent,
       and the one thing that fails silently on this path: the chapter is simply longer */
    if (/^\s*<(p|blockquote)>\s*(CHAPTER|[A-Z][A-Z ,'-]{20,})/.test(c.html)) o.heads.push(c.n);
    /* Gutenberg's own furniture: the Doré plate captions, its licence boilerplate, its markers */
    if (/\.jpg|Full Size|PROJECT GUTENBERG|www\.gutenberg|\*\*\*/i.test(c.html)) o.junk.push(c.n);
    if (/<blockquote/.test(c.html)) o.verse++;
    o.quotes += (c.html.match(/<blockquote/g) || []).length;
    o.open += (c.html.match(/<p(?=[ >])/g) || []).length;
    o.close += (c.html.match(/<\/p>/g) || []).length;
    o.marks += (c.html.match(/class="bk-n"/g) || []).length;
    o.notes += (c.notes || []).length;
    const len = c.html.replace(/<[^>]*>/g, "").length;
    o.chars += len;
    if (len < o.shortest) o.shortest = len;
  });
  o.tab53 = b.chapters[52] ? b.chapters[52].t : "";
  /* THE SENTENCE THIS BOOK'S WHOLE SOURCE DECISION TURNS ON. The Wikisource copy of the same
     translation reads "thirty forty windmills that there are on plain"; a fault of that kind is
     invisible to every count there is, and this is the only assertion on the shelf that can see
     one, so it is written out in full rather than matched loosely. */
  o.windmills = /thirty or forty windmills that there are on that plain/
    .test((b.chapters[7] || {}).html || "");
  /* and Part II's dedication and preface, which Gutenberg sets inside chapter 52's span */
  o.front = /DEDICATION OF VOLUME|COUNT OF LEMOS/i.test((b.chapters[51] || {}).html || "");
  return o;
}
/* THE SATYRICON, read off the two files that shipped. Its reader is the seventeenth layout and it
   serves ONE book, so like the City of God's and the Aeneid's it cannot be proved inert by re-running
   a sibling — the shipped-data sweep is what stands in for that check.

   EVERY FAULT IT HUNTS IS SILENT. The display quotations are matched BALANCED because <quote> nests
   inside <l>, and a non-greedy pair reports lines as standing outside any block; the block is closed
   and reopened at every boundary the text is cut at, and without that the Bellum Civile — one
   quotation with five section milestones inside it — comes back as five unclosed blocks that still
   render every word. The Latin's 385 notes are an apparatus and are dropped, so a leak makes a
   chapter LONGER. And the Greek is beta code, so a decoder that stopped firing would leave
   "Si/bulla, ti/ qe/leis;" in the most-quoted sentence in the book. Not one of those throws, shortens
   a chapter or disturbs the pairing. */
function satyriconChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "satyricon.js"), laF = path.join(dir, "satyricon.la.js");
  if (!fs.existsSync(enF) || !fs.existsSync(laF)) return null;
  global.window = {};
  [enF, laF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "satyricon");
  const la = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "satyricon");
  if (!en || !la) return null;
  const o = { en: en.chapters.length, la: la.chapters.length, intro: en.intro || "",
              enQ: 0, laQ: 0, laLines: 0, enLines: 0, notes: 0, markers: 0, dead: 0, unref: 0,
              marks: 0, apparatus: [], beta: [], greek: 0, gaps: 0, bal: [], shortest: 1e9,
              paired: 0, sentinel: false };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup"];
  const laBy = {};
  la.chapters.forEach((c) => {
    laBy[c.n] = c.html;
    o.laQ += (c.html.match(/<blockquote>/g) || []).length;
    o.laLines += (c.html.match(/<br>/g) || []).length;
    o.gaps += (c.html.match(/…/g) || []).length;
    o.greek += (c.html.match(/[Ͱ-Ͽἀ-῿]/g) || []).length;
    /* the apparatus, which would make a chapter longer rather than shorter if it leaked */
    if (/Buecheler|Heinsius|Salmasius|Tornaesius|<hi\b/.test(c.html)) o.apparatus.push(c.n);
    if (c.html.includes("@@")) o.sentinel = true;
    if (c.html.length < o.shortest) o.shortest = c.html.length;
  });
  en.chapters.forEach((c) => {
    o.enQ += (c.html.match(/<blockquote>/g) || []).length;
    o.enLines += (c.html.match(/<br>/g) || []).length;
    o.marks += (c.html.match(/class="bk-n"/g) || []).length;
    if (laBy[c.n] != null) o.paired++;
    if (c.html.includes("@@")) o.sentinel = true;
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    o.markers += ms.length;
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
    if (c.html.length < o.shortest) o.shortest = c.html.length;
  });
  /* beta code left standing anywhere: a letter run broken by one of its mark characters */
  [en, la].forEach((bk) => bk.chapters.forEach((c) => {
    if (/[a-z]{2,}[)(\\/\\\\=|][a-z]/.test(c.html.replace(/<[^>]*>/g, ""))) o.beta.push(c.n);
  }));
  /* tag balance over BOTH shipped columns — the sweep this repo prescribes after any stripTags- or
     extractor-adjacent change, and the only thing that can see the crossing-quotation fault */
  [["en", en], ["la", la]].forEach(([tag, bk]) => bk.chapters.forEach((c) => {
    TAGS.forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(tag + " §" + c.n + " " + t + " " + open + "/" + shut);
    });
  }));
  o.sibyl = /Σίβυλλα, τί θέλεις;/.test(laBy[48] || "") && /ἀποθανεῖν θέλω/.test(laBy[48] || "");
  /* §120 sits INSIDE the Bellum Civile, so it must open on a block rather than on prose */
  o.midPoem = /^<blockquote>/.test(laBy[120] || "");
  return o;
}


/* THE MAXIMS OF PTAHHOTEP, read off the one file that shipped. Its reader serves ONE book — a Project
   Gutenberg HTML page holding three works — so it cannot be proved inert by re-running a sibling, and
   the shipped-data sweep is what stands in for that check.

   EVERY FAULT IT LOOKS FOR IS SILENT, and the first two matter most because this book has no
   short-chapter guard worth the name: one of its forty-seven sections is twenty-eight characters,
   which is the content rather than a truncation, so `minChars` is 20 and cannot catch an extraction
   that returned the page furniture instead of the text. What stands in for it is the KEY RUN — the
   marks are letters AND numbers interleaved (A, B, 1..37, C, 38..43, D), so a reader written for
   either alone loses one end of the poem entirely while the chapter count and every other figure
   still read healthy. And the volume holds three works plus an introduction whose own heading is the
   WORDS of this one's title, so a slice made on the heading takes the essay about the poem: hence an
   assertion on the text itself at both ends.

   The rest are the ordinary shipped-data sweeps. The printed page numbers survive `stripTags` as
   prose (`{42}` mid-sentence) and make a section LONGER, which no count can see; the transcriber's
   links into the note fold do the same; and a `bk-n` on the one column would change how `bookRows`
   treats a book that has none. */

/* ROMANCE OF THE THREE KINGDOMS, read off the two files that shipped. Its head reader serves one
   book and cannot be proved inert by re-running a sibling, so the shipped-data sweep stands in for
   that check — and everything it looks for is silent.

   THE TITLES ARE THE HALF THAT WOULD ROT QUIETLY. They are read off each chapter's own second
   centred block, because this edition's contents pages print them in capitals and without the
   diacritics; the reader that takes them handles TWO shapes, since two chapters of the hundred and
   twenty put the number and the title inside one block instead of two. A regression there does not
   throw, does not shorten a chapter and does not disturb the pairing — the tab simply falls back to
   the words "Chapter 14", which on a bar of a hundred and twenty tabs nobody would notice. Hence an
   assertion that every title is present, distinct, and not the generic form.

   THE FURNITURE IS THE OTHER HALF, and it fails the way this file keeps recording: a leak makes a
   chapter LONGER, so every count reads as healthy. On the English side the printed head, the
   volume's half-title, the printer's colophon and MediaWiki's own inline stylesheet all survive the
   tag strip as prose; on the Chinese side so do the navigation tables at both ends of the page and
   the wiki's public-domain banner, which some chapters carry and some do not.

   And the pairing: one marker a side per chapter, which is what makes a hundred and twenty rows out
   of a book neither edition numbers below the chapter. */
function threeKingdomsChecks() {
  const fe = path.join(ROOT, "books", "three-kingdoms.js");
  const fz = path.join(ROOT, "books", "three-kingdoms.zh.js");
  if (!fs.existsSync(fe) || !fs.existsSync(fz)) return null;
  global.window = {};
  delete require.cache[require.resolve(fe)];
  delete require.cache[require.resolve(fz)];
  require(fe); require(fz);
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "three-kingdoms");
  const zh = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "three-kingdoms");
  if (!en || !zh) return null;
  const o = { en: en.chapters.length, zh: zh.chapters.length, bal: [], marksEn: [], marksZh: [],
              notes: 0, markers: 0, dead: 0, unref: 0, titles: en.chapters.map((c) => c.t),
              enLeak: [], zhLeak: [], shortEn: 1e9, shortZh: 1e9, verseEn: 0, verseZh: 0,
              parts: [...new Set(en.chapters.map((c) => c.p))].sort().join(","),
              paired: 0, seq: en.chapters.map((c) => c.n).join(",") };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup"];
  const bal = (c, who) => TAGS.forEach((t) => {
    const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
    const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
    if (open !== shut) o.bal.push(who + " " + c.n + " " + t + " " + open + "/" + shut);
  });
  /* The printed head and the printer's boundary marks; the transcriber's inline stylesheet, which is
     what put a paragraph of CSS in the middle of chapter 3's title on the first run; and the page
     numbers the Republic's structural rule lifts out with the colophon. */
  const EN_LEAK = /CHAPTER [IVXLCDM]+\.|end of volume|PRINTED BY KELLY|mw-parser-output|\{\d+\}/i;
  /* the wiki's navigation at both ends of the page, its back-to-top link and its licence banner */
  const ZH_LEAK = /目錄|上一回|下一回|返回頁首|公有领域|Public domain|mw-parser-output/;
  en.chapters.forEach((c) => {
    bal(c, "en");
    o.marksEn.push((c.html.match(/class="bk-n"/g) || []).length);
    if (EN_LEAK.test(c.html)) o.enLeak.push(c.n);
    if (c.html.length < o.shortEn) o.shortEn = c.html.length;
    o.verseEn += (c.html.match(/<blockquote>/g) || []).length;
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    o.markers += ms.length;
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
  });
  const zhBy = {};
  zh.chapters.forEach((c) => {
    bal(c, "zh");
    zhBy[c.n] = c;
    o.marksZh.push((c.html.match(/class="bk-n"/g) || []).length);
    if (ZH_LEAK.test(c.html)) o.zhLeak.push(c.n);
    if (c.html.length < o.shortZh) o.shortZh = c.html.length;
    o.verseZh += (c.html.match(/<blockquote>/g) || []).length;
  });
  en.chapters.forEach((c) => { if (zhBy[c.n]) o.paired++; });
  o.generic = o.titles.filter((t) => /^Chapter \d+$/.test(t)).length;
  o.blank = o.titles.filter((t) => !t || !t.trim()).length;
  o.distinct = new Set(o.titles).size;
  /* The Maos' own additions, which the front matter names and which are the plainest evidence a
     reader has that both columns are their recension rather than the 1522 text. */
  const one = en.chapters[0] ? en.chapters[0].html : "";
  const oneZh = zhBy[1] ? zhBy[1].html : "";
  o.divide = /Empires wax and wane; states cleave asunder and coalesce/.test(one);
  o.yangshen = /滾滾長江東逝水/.test(oneZh) && /分久必合，合久必分/.test(oneZh);
  return o;
}

/* THE CONSOLATION OF PHILOSOPHY — five books of alternating prose and verse, from two Gutenberg
   pages. Everything below is invisible from the outside and each of the assertions was written for
   a fault that had actually happened on the way in. The pairing runs on the SECTION'S POSITION IN
   ITS BOOK rather than on a printed compound citation, which neither edition carries, so the shape
   of each book is what has to be checked: a clean 0..N on the English side and 1..N on the Latin,
   the same N in both, and every numbered row facing a counterpart. The summary is numbered 0
   deliberately and draws with an empty Latin cell, so five of the eighty-three rows are English
   only and that is the correct figure rather than a gap. */
function boethiusChecks() {
  const fe = path.join(ROOT, "books", "boethius-consolation.js");
  const fl = path.join(ROOT, "books", "boethius-consolation.la.js");
  if (!fs.existsSync(fe) || !fs.existsSync(fl)) return null;
  global.window = {};
  delete require.cache[require.resolve(fe)];
  delete require.cache[require.resolve(fl)];
  require(fe); require(fl);
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "boethius-consolation");
  const la = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "boethius-consolation");
  if (!en || !la) return null;
  const WANT = [13, 16, 24, 14, 11];
  const o = { en: en.chapters.length, la: la.chapters.length, bal: [], notes: 0, markers: 0,
              dead: 0, unref: 0, enLeak: [], laLeak: [], paired: 0, enOnly: 0, laOnly: 0,
              shape: [], seqBad: [], titles: en.chapters.map((c) => c.t), laNotes: 0,
              songs: 0, chaps: 0, verseEn: 0, verseLa: 0, greekLa: 0, greekEn: 0,
              realGreekEn: 0, realGreekLa: 0, shortEn: 1e9, shortLa: 1e9, lines: 0 };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup", "span"];
  const bal = (c, who) => TAGS.forEach((t) => {
    const open = (c.html.match(new RegExp("<" + t + "(?=[ >])", "g")) || []).length;
    const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
    if (open !== shut) o.bal.push(who + " " + c.n + " " + t + " " + open + "/" + shut);
  });
  /* The transcriber's furniture on the English side — the running page anchors, the note list's own
     caption, the poem containers and the licence boilerplate — plus the bracketed romanisation this
     edition sets beside a Greek letter it has already printed. */
  const EN_LEAK = /PROJECT GUTENBERG|FOOTNOTES:|Page_\d|pginternal|fnanchor|class="poem"|class="stanza"|class="blockquot"|\[Greek:|<h[1-6]|<div|<ul|<li[ >]/i;
  /* On the Latin side, the volume's own structure: it holds four other works before the Consolation
     and Symmachus's epigram after it, and the printer's book heads duplicate the tab. */
  const LA_LEAK = /PROJECT GUTENBERG|\bLIBER [IVX]|EXPLICIT|INCIPIT|SYMMACHI|THE (FIRST|SECOND|THIRD|FOURTH|FIFTH) BOOK|<h[1-6]|<div|id="id\d|margin-left/;
  const marks = (h) => [...h.matchAll(/<span class="bk-n" data-n="(\d+)">([\s\S]*?)<\/span>/g)]
    .map((m) => ({ n: +m[1], t: m[2] }));
  const laBy = {};
  la.chapters.forEach((c) => {
    bal(c, "la");
    laBy[c.n] = c;
    if (LA_LEAK.test(c.html)) o.laLeak.push(c.n);
    if (c.html.length < o.shortLa) o.shortLa = c.html.length;
    o.verseLa += (c.html.match(/<blockquote>/g) || []).length;
    o.laNotes += (c.notes || []).length;
    o.greekLa += (c.html.match(/\[Greek:/g) || []).length;
    o.realGreekLa += (c.html.match(/[Ͱ-Ͽἀ-῿]/g) || []).length;
    /* Lines of VERSE, so counted inside the quotation blocks alone: the prose carries two line
       breaks of its own, inside the two-line Euripides quotation of III.6, which the edition sets
       as verse in the middle of a sentence and which is not a metre. */
    (c.html.match(/<blockquote>[\s\S]*?<\/blockquote>/g) || []).forEach((bq) => {
      o.lines += (bq.match(/<br>/g) || []).length + 1;
    });
  });
  en.chapters.forEach((c, i) => {
    bal(c, "en");
    if (EN_LEAK.test(c.html)) o.enLeak.push(c.n);
    if (c.html.length < o.shortEn) o.shortEn = c.html.length;
    o.verseEn += (c.html.match(/<blockquote>/g) || []).length;
    o.greekEn += (c.html.match(/\[Greek:/g) || []).length;
    o.realGreekEn += (c.html.match(/[Ͱ-Ͽἀ-῿]/g) || []).length;
    const me = marks(c.html), ml = marks((laBy[c.n] || { html: "" }).html);
    o.songs += me.filter((m) => /^Song /.test(m.t)).length;
    o.chaps += me.filter((m) => /^Ch\. /.test(m.t)).length;
    /* The English runs 0 (the summary) then 1..N; the Latin runs 1..N and has no summary of its
       own. A book short of a section, or one whose numbers repeat, would ship as a pairing gap and
       nothing else here would say so. */
    const wantEn = [0].concat(WANT[i] ? Array.from({ length: WANT[i] }, (_, k) => k + 1) : []).join(",");
    const wantLa = WANT[i] ? Array.from({ length: WANT[i] }, (_, k) => k + 1).join(",") : "";
    if (me.map((m) => m.n).join(",") !== wantEn) o.seqBad.push("en " + c.n);
    if (ml.map((m) => m.n).join(",") !== wantLa) o.seqBad.push("la " + c.n);
    o.shape.push(me.length - 1 + "/" + ml.length);
    const set = new Set(ml.map((m) => m.n));
    me.forEach((m) => { if (set.has(m.n)) o.paired++; else o.enOnly++; });
    const eset = new Set(me.map((m) => m.n));
    ml.forEach((m) => { if (!eset.has(m.n)) o.laOnly++; });
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    o.markers += ms.length;
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, k) => { if (!ms.includes(k + 1)) o.unref++; });
  });
  o.shape = o.shape.join(" ");
  /* Every book opens on its own summary, and only the first opens on a poem — which is what makes
     the metre-and-prose alternation derivable on the Latin side, where nothing but the setting
     tells the two apart. */
  o.summaries = en.chapters.filter((c) => /<span class="bk-n" data-n="0">Summary<\/span>/.test(c.html)).length;
  const firstMark = (h) => (marks(h)[1] || { t: "" }).t;
  o.firstKind = en.chapters.map((c) => (/^Song /.test(firstMark(c.html)) ? "m" : "p")).join("");
  o.blankTitles = o.titles.filter((t) => !t || !t.trim() || /^Book \d+$/.test(t)).length;
  o.distinct = new Set(o.titles).size;
  /* Content at both ends and at the middle: the poem the book opens on, the prose beneath it, the
     great hymn at the centre of Book III, and the last sentence of the work. */
  const e1 = en.chapters[0] ? en.chapters[0].html : "", l1 = laBy[1] ? laBy[1].html : "";
  const e3 = en.chapters[2] ? en.chapters[2].html : "", l3 = laBy[3] ? laBy[3].html : "";
  const e5 = en.chapters[4] ? en.chapters[4].html : "", l5 = laBy[5] ? laBy[5].html : "";
  o.opens = /Who wrought my studious numbers/.test(e1) && /Carmina qui quondam studio florente peregi/.test(l1);
  o.prose1 = /a woman of a countenance exceeding venerable/.test(e1) && /Haec dum mecum tacitus ipse reputarem/.test(l1);
  o.hymn = /Maker of earth and sky, from age to age/.test(e3) && /O qui perpetua mundum ratione gubernas/.test(l3);
  o.ends = /before the eyes of a Judge who seeth all things/.test(e5) && /ante oculos agitis iudicis cuncta cernentis/.test(l5);
  /* The two Greek letters on Philosophy's gown, which are a letter NAME in the transcription and are
     decoded because a name says exactly which letter it is. The romanised quotations are not, and
     the front matter says so — so the count of what is LEFT is asserted too, in both directions. */
  o.gown = /Π Graecum/.test(l1) && /the letter θ/.test(e1);
  o.summaryCites = /Boethius' complaint \(Song I\.\)/.test(e1);
  return o;
}

/* LE MORTE D'ARTHUR — one column, 21 books, 503 of Caxton's chapters.
   Everything here fails silently. A chapter dropped from the 503 leaves twenty perfectly good books
   and a run of numbers nobody counts; a rubric lost leaves a section head that is a bare figure on a
   bar of eighty-eight; a transcriber's note leaking back in puts an unsigned collation of the
   Winchester manuscript under a book offered as the 1906 Everyman; and a chapter that is really
   Project Gutenberg's text rather than this one reads perfectly and is a different book. */
/* THE ECCLESIASTICAL HISTORY — both columns, read off the shipped files.
   The pairing here is exact by measurement rather than by construction, so what has to be asserted
   is that it STAYS exact: 140 chapters a side in 34/20/30/32/24, a clean 1..N in every book on both
   sides, and the two columns' lists identical. Every fault this book can have is silent — a mark
   that stops being recognised folds its chapter into the one before it, which shortens nothing
   visibly, and a heading whose footnote marker is flattened leaves a bare figure in a title while
   its note sits in a fold nothing points at. */
function bedeChecks() {
  const fe = path.join(ROOT, "books", "bede-history.js");
  const fl = path.join(ROOT, "books", "bede-history.la.js");
  if (!fs.existsSync(fe) || !fs.existsSync(fl)) return null;
  global.window = {};
  for (const f of [fe, fl]) { delete require.cache[require.resolve(f)]; require(f); }
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "bede-history");
  const la = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "bede-history");
  if (!en || !la) return null;
  const WANT = [34, 20, 30, 32, 24];
  const nums = (h) => (h.match(/class="bk-n"[^>]*>(\d+)</g) || []).map((s) => +s.match(/>(\d+)</)[1]);
  const o = { books: en.chapters.length, laBooks: la.chapters.length, shape: [], laShape: [],
              seqBad: [], differ: [], secs: 0, laSecs: 0, notes: 0, markers: 0, drops: 0,
              orphans: 0, titles: 0, bareNum: [], headMarks: 0, bal: [], leak: [], laLeak: [],
              lead: 0, laLead: 0, vBad: 0 };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup", "span"];
  /* The transcriber's furniture on each side: Gutenberg's TEI classes and page marks, and the wiki's
     own containers, edit links and running heads. A leak makes a chapter LONGER, so no count of
     chapters or sections can see it and the shipped file has to be swept. */
  const LEAK_EN = /tei-|pginternal|\[pg |pagenum|<h[1-6]|<div|<dl[ >]|<dt[ >]|noteref/i;
  const LEAK_LA = /mw-parser-output|mw-heading|mw-editsection|ws-noexport|titulusHeaderBox|recensere|HISTORIAE ECCLESIASTICAE|<h[1-6]|<div|<table/i;
  en.chapters.forEach((c, i) => {
    const ns = nums(c.html);
    o.secs += ns.length; o.shape.push(ns.length);
    if (!ns.every((v, k) => v === k + 1)) o.seqBad.push("EN " + c.n);
    o.notes += (c.notes || []).length;
    o.markers += (c.html.match(/<sup class="fn"/g) || []).length;
    if (LEAK_EN.test(c.html)) o.leak.push(c.n);
    /* Every marker resolves and every note is referenced — the assertion that found the heading
       markers, and the only one that can see either failure. */
    const n = (c.notes || []).length, used = new Set();
    for (const m of c.html.matchAll(/<sup class="fn" data-fn="(\d+)">/g)) {
      const v = +m[1];
      if (v < 1 || v > n) o.drops++;
      used.add(v);
    }
    for (let k = 1; k <= n; k++) if (!used.has(k)) o.orphans++;
    /* Bede's own descriptive heading beside each number, and no bare figure left in one. */
    for (const m of c.html.matchAll(/<b>([\s\S]*?)<\/b>/g)) {
      o.titles++;
      o.headMarks += (m[1].match(/<sup class="fn"/g) || []).length;
      if (/\b\d{2,4}\b\s*(\[|$)/.test(m[1].replace(/<sup[^>]*><\/sup>/g, ""))) o.bareNum.push(c.n);
    }
    TAGS.forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "(?=[ >])", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push("EN " + c.n + " " + t + " " + open + "/" + shut);
    });
    const lc = la.chapters.find((x) => x.n === c.n);
    if (!lc) { o.differ.push("no Latin for book " + c.n); return; }
    const ls = nums(lc.html);
    o.laSecs += ls.length; o.laShape.push(ls.length);
    if (!ls.every((v, k) => v === k + 1)) o.seqBad.push("LA " + c.n);
    if (LEAK_LA.test(lc.html)) o.laLeak.push(c.n);
    if (ns.join() !== ls.join()) o.differ.push("book " + c.n);
    TAGS.forEach((t) => {
      const open = (lc.html.match(new RegExp("<" + t + "(?=[ >])", "g")) || []).length;
      const shut = (lc.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push("LA " + c.n + " " + t + " " + open + "/" + shut);
    });
  });
  o.shapeOK = o.shape.join() === WANT.join() && o.laShape.join() === WANT.join();
  /* Bede's letter to Ceolwulf opens Book I on both sides, unnumbered — the row `bookRows` pairs on
     key -1 === -1 because neither column carries a marker there. */
  const b1 = en.chapters.find((c) => c.n === 1), l1 = la.chapters.find((c) => c.n === 1);
  o.lead = b1 ? b1.html.indexOf('class="bk-n"') : -1;
  o.laLead = l1 ? l1.html.indexOf('class="bk-n"') : -1;
  o.prefaceEn = !!(b1 && /most glorious king Ceolwulf/i.test(b1.html.slice(0, o.lead)));
  o.prefaceLa = !!(l1 && /GLORIOSISSIMO REGI CEOLUULFO/.test(l1.html.slice(0, o.laLead)));
  /* Sellar's own words, at the two places a reader would notice them going: the sparrow simile she
     is quoted for, and the Old English of Bede's Death Song — which is the ONE verse block in the
     five books and would vanish silently if the line-group rule stopped firing. */
  const all = en.chapters.map((c) => c.html).join("\n");
  o.sparrow = /swift flight of a sparrow through the house wherein you sit at supper in winter, with your ealdormen and thegns/.test(all);
  o.caedmon = /Now must we praise the Maker of the heavenly kingdom/i.test(all);
  o.letters = (all.match(/<blockquote>/g) || []).length;
  /* And the Latin's own, at the opening of the work and at the last chapter of Book V. Probed on the
     text with the tags OFF, because this transcription sets a drop capital on the first word of every
     chapter — "<b>B</b>rittania" — so a pattern written against the markup matches nothing. */
  const laAll = la.chapters.map((c) => c.html).join("\n");
  const laFlat = laAll.replace(/<[^>]+>/g, "");
  o.laOpens = /Brittania Oceani insula, cui quondam Albion nomen fuit/.test(laFlat);
  o.laCloses = /dominicae autem incarnationis anno DCCXXXI/.test(laFlat);
  /* WHOSE LATIN IT IS. The transcription names Migne and prints consonantal v as u, which Migne does
     not — so the u-forms are the fingerprint, and a shelf that quietly acquired a v-orthography text
     would be a different edition under the same claim. Counted in both directions. */
  o.u = { uero: (laFlat.match(/\buero\b/g) || []).length, uita: (laFlat.match(/\buita\b/g) || []).length,
          ciuitate: (laFlat.match(/\bciuitate\b/g) || []).length };
  o.v = { vero: (laFlat.match(/\bvero\b/g) || []).length, vita: (laFlat.match(/\bvita\b/g) || []).length,
          civitate: (laFlat.match(/\bcivitate\b/g) || []).length };
  /* The Continuation is a later hand's and is deliberately not shelved; it would announce itself as
     a sixth book or as annals appended to the fifth. */
  o.noContinuation = !/BAEDAE CONTINUATIO/.test(laAll) && !/Anno DCCXXXIII/.test(laAll);
  return o;
}

/* THE TRAVELS OF MARCO POLO — one column, and that is the first thing to assert rather than the
   last. A single-column book cannot fail a PAIRING, which is what catches most faults on this
   shelf, so everything about it has to be checked directly — Malory's position, and here with an
   apparatus five times the size of his. Two things in particular are invisible any other way. The
   NOTES are the reason this edition was taken: 788 of them, one cited twice, spliced into their
   own chapters and renumbered from 1, so a marker that stops resolving leaves a superscript
   pointing at somebody else's note and the chapter reads perfectly either way. And Yule's THREE
   EDITORIAL MARKS — the brackets round what he takes from Ramusio, Cordier's —H. C. signature, and
   the ⚜ on each chapter of Book Fourth given in gist — are the edition telling the reader whose
   words they are looking at; a mark that stops being recognised is tidied away in silence and looks
   exactly like a mark that was never there. */
function poloChecks() {
  const f = path.join(ROOT, "books", "marco-polo.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const b = (global.window.FOLIO_BOOKS_IN || []).find((x) => x.id === "marco-polo");
  if (!b) return null;
  const CITE = [null, /^Prol\. \d+ — ./, /^I \d+ — ./, /^II \d+ — ./, /^III \d+ — ./, /^IV \d+ — ./];
  const o = { chapters: b.chapters.length, shape: [0, 0, 0, 0, 0], seq: [], titles: [], notes: 0,
              markers: 0, drops: 0, orphans: 0, repeats: 0, bkn: 0, bal: [], leak: [], ent: [],
              gist: 0, ram: 0, cordier: 0, cordierNotes: 0, verse: 0, greek: 0 };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup", "span"];
  /* Gutenberg's own furniture on this transcription: the TEI class names it wraps everything in,
     its internal links, its page marks and the headings and containers a chapter must not carry.
     A leak makes a chapter LONGER, so no count of chapters or notes can see one. `tei-` is anchored
     INSIDE a tag rather than matched loose: Polo's notes are full of Mongolian place names, and the
     Kentei-Khan, the mountain by the sources of the Onon, carries the letters in its own name. */
  const LEAK = /<[^>]*tei-|pginternal|pagenum|<div|<h[1-6]|figcenter|center-container|\[pg /i;
  b.chapters.forEach((c, i) => {
    if (c.p >= 1 && c.p <= 5) o.shape[c.p - 1]++;
    if (c.n !== i + 1) o.seq.push(c.n);
    if (!CITE[c.p] || !CITE[c.p].test(c.t)) o.titles.push(c.n + ": " + c.t);
    const notes = c.notes || [];
    o.notes += notes.length;
    o.bkn += (c.html.match(/class="bk-n"/g) || []).length;
    if (LEAK.test(c.html) || LEAK.test(notes.join(""))) o.leak.push(c.n);
    /* Every marker resolves and every note is referenced. Yule cites one note twice, which is the
       Seneca rule working: a marker carries the note it POINTS AT, never its place in the queue. */
    const used = new Set();
    let m = 0;
    for (const x of c.html.matchAll(/<sup class="fn" data-fn="(\d+)">/g)) {
      m++;
      const v = +x[1];
      if (v < 1 || v > notes.length) o.drops++;
      used.add(v);
    }
    o.markers += m;
    o.repeats += m - used.size;
    for (let k = 1; k <= notes.length; k++) if (!used.has(k)) o.orphans++;
    const hay = c.html + "\n" + notes.join("\n");
    TAGS.forEach((t) => {
      const open = (hay.match(new RegExp("<" + t + "(?=[ >])", "g")) || []).length;
      const shut = (hay.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.n + " " + t + " " + open + "/" + shut);
    });
    if (/&[a-zA-Z]{2,8};/.test(hay.replace(/&(amp|lt|gt|quot|#\d+);/g, ""))) o.ent.push(c.n);
    if (/⚜/.test(c.html)) o.gist++;
    o.ram += (c.html.match(/\[[^[\]]{25,}\]/g) || []).length;
    const sig = notes.join("").split("—H. C.").length - 1;
    o.cordier += sig;
    o.cordierNotes += notes.filter((n) => /—H\. C\./.test(n)).length;
    o.verse += (notes.join("").match(/<blockquote>/g) || []).length;
    o.greek += (hay.match(/[Ͱ-Ͽ]/g) || []).length;
  });
  const all = b.chapters.map((c) => c.html).join("\n");
  o.opens = /^<p>It came to pass in the year of Christ 1260, when Baldwin was reigning at Constantinople/.test(b.chapters[0].html);
  o.closes = /noble and illustrious citizen of the City of Venice, Messer Marco the son of Messer Nicolo Polo\.?<\/p>\s*$/.test(b.chapters[b.chapters.length - 1].html);
  /* The two sentences a reader opens the book for, at the two ends of it: the paper money of Cathay
     and the stones that burn. Either would go silently if a chapter were dropped from the middle. */
  o.paper = /paper.{0,40}(money|currency)/i.test(all) && /Kaan.{0,200}bark of.{0,40}(Mulberry|tree)/i.test(all);
  o.coal = /kind of black stones? existing in beds in the mountains, which they dig out and burn/i.test(all);
  return o;
}

function malloryChecks() {
  const f = path.join(ROOT, "books", "morte-darthur.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "morte-darthur");
  if (!en) return null;
  /* Caxton's own chapter counts, book by book — the figure the import is built on, restated here so
     a change to MALORY_CHAPTERS has to be made deliberately in two places. */
  const WANT = [27, 19, 15, 28, 12, 18, 35, 41, 43, 88, 14, 14, 20, 10, 6, 17, 23, 25, 13, 22, 13];
  const o = { books: en.chapters.length, secs: 0, rubrics: 0, bal: [], seqBad: [], shape: [],
              shapeBad: [], notes: 0, markers: 0, leak: [], chars: 0, kept: {} };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup", "span"];
  /* The transcriber's furniture: the wiki's own containers and classes, the scan's page anchors, the
     inline stylesheets MediaWiki deduplicates into the page, and the "Wikisource contributor note"
     template — the last being what `dropNotes` exists to keep out. */
  const LEAK = /mw-parser-output|TemplateStyles|prp-pages|ws-noexport|wst-|pagenum|pageindex|data-page-|Wikisource contributor|<h[1-6]|<div|<ul|<li[ >]|\{[a-z-]+:/i;
  en.chapters.forEach((c, i) => {
    o.chars += c.html.length;
    o.notes += (c.notes || []).length;
    o.markers += (c.html.match(/<sup class="fn"/g) || []).length;
    if (LEAK.test(c.html)) o.leak.push(c.n);
    TAGS.forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "(?=[ >])", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.n + " " + t + " " + open + "/" + shut);
    });
    const nums = [...c.html.matchAll(/<span class="bk-n">(\d+)<\/span>/g)].map((m) => +m[1]);
    o.secs += nums.length;
    o.shape.push(nums.length + "/" + WANT[i]);
    if (nums.length !== WANT[i]) o.shapeBad.push(c.n + ": " + nums.length + " of " + WANT[i]);
    if (nums.some((v, k) => v !== k + 1)) o.seqBad.push(c.n);
    /* EVERY section head carries Caxton's rubric beside its number. A rubric lost is not a missing
       chapter and no count of chapters can see it — on the bar of eighty-eight that Book X is, it is
       the only thing telling one adventure from the next. */
    o.rubrics += (c.html.match(/<span class="bk-n">\d+<\/span><b>[^<]/g) || []).length;
  });
  o.shape = o.shape.join(" ");
  const one = en.chapters.find((c) => c.n === 1) || { html: "" };
  const last = en.chapters.find((c) => c.n === 21) || { html: "" };
  /* Caxton's preface stands at the head of Book I, before the first numbered chapter and claiming no
     number of its own — the printed book's own arrangement, and the reason `pageMark` returns null
     for it. Measured as the text BEFORE the first marker, so a preface filed as chapter 1 fails. */
  o.lead = one.html.slice(0, one.html.indexOf('<span class="bk-n">'));
  o.prefaceHere = /nine worthy and the best that ever were/.test(o.lead);
  o.opensOnUther = /befell in the days of Uther Pendragon/.test(one.html);
  o.colophon = /Caxton me fieri fecit/.test(last.html);
  o.epilogue = /the ninth year of the reign of\s*\n?King Edward the Fourth/.test(last.html);
  /* The chapter whose rubric this edition sets as a centred block rather than as a subsubheading —
     one page in 503, and the shape a rule written for the other 502 silently turns into a stray
     indented shout at the top of the chapter. */
  o.oddRubric = /COMMUNICATION BETWEEN SIR GAWAINE AND SIR LAUNCELOT/.test(
    (en.chapters.find((c) => c.n === 20) || { html: "" }).html);
  /* WHICH TEXT THIS IS. The other free English copy differs from this one about a thousand times and
     always the same way, so a handful of readings is a fingerprint: if the shelf ever quietly
     acquires that transcription instead, these say so, and nothing else here would.

     EVERY WORD BELOW WAS COUNTED IN BOTH COPIES BEFORE IT WAS USED, and that is not a formality —
     the first list included `advision`, which reads like a perfect discriminator and occurs 25 times
     in the other copy as well (it differs only in the rubrics of one book), and `trappings` and
     `rightwise`, which THIS edition also uses once each beside its own older forms. A negative test
     on a word both copies carry passes or fails on nothing. These eight are zero in the other copy
     and non-zero here. */
  const all = en.chapters.map((c) => c.html).join(" ");
  for (const w of ["alit", "pyght", "hool", "trappours", "jesseraunte", "stynte", "doole", "bisene"])
    o.kept[w] = (all.match(new RegExp("\\b" + w + "\\b", "gi")) || []).length;
  return o;
}

function ptahhotepChecks() {
  const f = path.join(ROOT, "books", "ptahhotep.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const bk = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "ptahhotep");
  if (!bk) return null;
  const keys = ["A", "B"];
  for (let i = 1; i <= 37; i++) keys.push(String(i));
  keys.push("C");
  for (let i = 38; i <= 43; i++) keys.push(String(i));
  keys.push("D");
  const o = { n: bk.chapters.length, intro: bk.intro || "", titles: bk.chapters.map((c) => c.t),
              want: keys.map((k) => "§ " + k), notes: 0, markers: 0, dead: 0, unref: 0,
              marks: 0, braces: 0, links: 0, bal: [], shortest: 1e9, longest: 0, ke: 0 };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup"];
  bk.chapters.forEach((c) => {
    o.marks += (c.html.match(/class="bk-n"/g) || []).length;
    o.braces += (c.html.match(/\{\d+\}/g) || []).length;
    o.links += (c.html.match(/pginternal|chap02fn/g) || []).length;
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    o.markers += ms.length;
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
    if (c.html.length < o.shortest) o.shortest = c.html.length;
    if (c.html.length > o.longest) o.longest = c.html.length;
    /* the two OTHER works in the same volume, neither of which is this book */
    if (/Ke'gemni|Amenemhe'et/.test(c.html)) o.ke++;
    TAGS.forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.t + " " + t + " " + open + "/" + shut);
    });
  });
  const first = bk.chapters[0] ? bk.chapters[0].html : "";
  const last = bk.chapters[bk.chapters.length - 1] ? bk.chapters[bk.chapters.length - 1].html : "";
  /* the poem's own incipit, which stands before the first mark and is given to the section after it */
  o.incipit = /^<p>The Instruction of the Governor of his City/.test(first);
  /* the essay ABOUT the poem opens "Of the personality of Ptah-hotep" — the poem itself does not */
  o.isPoem = /'O Prince, my Lord, the end of life is at hand/.test(first);
  o.closes = /fivescore and ten years of life/.test(last);
  /* Gunn's own square-bracketed stand-in for the maxim he would not English in 1906 */
  const s32 = bk.chapters.find((c) => c.t === "§ 32");
  o.omission = !!s32 && /\[Concerning continence\]/.test(s32.html);
  return o;
}

/* THE CLASSIC OF TEA, read off the two files that shipped. Its reader serves ONE book — a section of an
   OCR'd trade volume on the English side and ten wiki pages of WIKITEXT on the Chinese — so it cannot be
   proved inert by re-running a sibling, and the shipped-data sweep is what stands in for that check.

   EVERY FAULT IT LOOKS FOR IS SILENT. The English is Google's OCR of a printed page, and its faults are the
   kind no count sees: five italic words read as other English words ("one ton, two torn"), a fraction read
   as a percent sign, and a footnote mark read as a letter; so the repaired strings are asserted PRESENT and
   the damaged ones ABSENT. The ten parts and the eight footnotes (2, 3, 0, 0, 0, 1, 2, 0, 0, 0 by part) are
   asserted exactly, because a part short of its notes would still read. The Chinese is typed wikitext, and
   what leaks from that is markup — a `{{*|…}}` note, an `[[File:…]]`, a `'''` — or the typist's ASCII
   punctuation between characters, neither of which a count of parts can see. And the two columns pair on a
   single marker per part: a second marker in either would change how bookRows pairs them. */
/* DIODORUS (Oct 2026) — the first book read off LacusCurtius. What a count of books cannot see: a
   second marker for one chapter (Thayer re-marks a chapter carried over a page break as "(19)"), a
   marker that cites one of THAYER'S notes, which are his copyright and must not ship, his tooltip mark
   `º` or a scrap of his markup in the prose, and the two columns falling out of step on the chapter. */
function diodorusChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "diodorus-library.js"), grF = path.join(dir, "diodorus-library.grc.js");
  if (!fs.existsSync(enF) || !fs.existsSync(grF)) return null;
  global.window = {};
  [enF, grF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "diodorus-library");
  const gr = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "diodorus-library");
  if (!en || !gr) return null;
  const keys = (h) => [...h.matchAll(/class="bk-n" data-n="(\d+)"/g)].map((m) => +m[1]);
  const o = { books: en.chapters.map((c) => c.n).join(","), grBooks: gr.chapters.map((c) => c.n).join(","),
    dupes: [], unpaired: [], dead: 0, unref: 0, leaks: [], intro: en.intro || "" };
  en.chapters.forEach((c) => {
    const k = keys(c.html), g = gr.chapters.find((x) => x.n === c.n);
    if (new Set(k).size !== k.length) o.dupes.push(c.n);
    const gk = new Set(g ? keys(g.html) : []);
    if (k.length !== gk.size || k.some((x) => !gk.has(x))) o.unpaired.push(c.n + ": " + k.length + "/" + gk.size);
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    ms.forEach((n) => { if (n < 1 || n > c.notes.length) o.dead++; });
    c.notes.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
    const text = c.html + "\n" + c.notes.join("\n");
    (text.match(/Thayer|º|onMouse|E\/Roman\/|CLASS=|[\u0001-\u0004]/g) || []).forEach((m) => o.leaks.push(c.n + ":" + m));
  });
  return o;
}

function chajingChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "classic-of-tea.js"), zhF = path.join(dir, "classic-of-tea.zh.js");
  if (!fs.existsSync(enF) || !fs.existsSync(zhF)) return null;
  global.window = {};
  [enF, zhF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "classic-of-tea");
  const zh = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "classic-of-tea");
  if (!en || !zh) return null;
  const TITLES = ["The Origin of Tea", "The Utensils", "Manipulation of Leaf", "Implements for Preparation",
    "Infusion", "Drinking", "Historical Record", "Producing Districts", "General Summary", "Memo Regarding Plates"];
  const ZH = zh.chapters;
  const enAll = en.chapters.map((c) => c.html).join("\n");
  const zhAll = ZH.map((c) => c.html).join("\n");
  const o = {
    n: en.chapters.length, nz: ZH.length,
    titles: en.chapters.map((c) => c.t), want: TITLES,
    notesBy: en.chapters.map((c) => (c.notes || []).length),
    dead: 0, unref: 0, enMarks: [], zhMarks: [], bal: [],
    intro: en.intro || "", quotes: (enAll.match(/<blockquote>/g) || []).length,
    damaged: [], missing: [],
    zhStrays: [], implements: 0, zhNotes: (zhAll.match(/〔/g) || []).length, zhNotesShut: (zhAll.match(/〕/g) || []).length,
  };
  en.chapters.forEach((c, i) => {
    o.enMarks.push((c.html.match(/class="bk-n" data-n="(\d+)"/g) || []).join("|"));
    const ns = c.notes || [];
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, k) => { if (!ms.includes(k + 1)) o.unref++; });
    ["p", "blockquote", "sup", "span"].forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.t + " " + t + " " + open + "/" + shut);
    });
  });
  ZH.forEach((c) => o.zhMarks.push((c.html.match(/class="bk-n" data-n="(\d+)"/g) || []).join("|")));
  /* the OCR's own faults, each one found by reading the page: absent */
  [[/Digitized|⟦|\([a-z]/, "scan furniture or an unconverted aspirate"],
   [/shengsy|\bton\b|\btorn\b|Sheriff|wTood|cKa|cKuan|Chfi|Chliu|uKia/, "a misread word"],
   [/\d%/, "a fraction read as a percent sign"],
   [/[A-Za-z]- [a-z]/, "a line-end hyphen left in"],
   [/\bb\.c\.|\ba\.d\./, "A.D. or B.C. left in lower case"],
   [/\d-\d/, "a hyphen where the page has an en dash"],
   [/ [;:,.\]]/, "a space before punctuation"]]
    .forEach(([rx, why]) => { if (rx.test(enAll + (en.chapters.map((c) => (c.notes || []).join(" ")).join(" ")))) o.damaged.push(why); });
  /* the repaired strings, each of which the OCR had wrong: present */
  [["five shengs, one tou, two tous, or three tous", "Part II's italic words"],
   ["approximately 1⅓ pounds", "footnote 5's fraction"], ["about 2⅓ gallons", "item 12's fraction"],
   ["10 shengs=1 tou=2.315 gallons", "footnote 3"], ["Ch‘i,", "the state of Ch‘i"], ["Ch‘un Ch‘iu", "Yen Tzu Ch‘un Ch‘iu"],
   ["A.D. 242–283]", "Sun Hao's dates"], ["53 B.C.–A.D. 18", "Yang Hsiung's dates"], ["goosefoot", "a word the scan breaks across a line"],
   ["Eastern-Han", "a compound the scan breaks across a line"], ["sweetish-bitter", "a compound the scan breaks across a line"]]
    .forEach(([s, why]) => {
      const hay = enAll + en.chapters.map((c) => (c.notes || []).join(" ")).join(" ");
      if (!hay.includes(s)) o.missing.push(why);
    });
  const p = (n) => (en.chapters[n - 1] || { html: "" }).html;
  o.opens = /^<p><span class="bk-n" data-n="1">1<\/span><\/p>\n<p>Tea is a fine tree of the South\./.test(p(1));
  o.closes = /Thus, the Tea Classic is complete from the beginning to the end\.<\/p>$/.test(p(10));
  /* footnote 6 hangs after the semicolon, where the page puts it and the OCR did not */
  o.mark6 = /d\. 1105 B\.C\.\];<sup class="fn" data-fn="1"><\/sup> Yen Ying/.test(p(6));
  /* the paragraph that crosses a page between "your uncle" and a bracket, and the one split inside a quotation */
  o.joined = /social status of your uncle \[by becoming a high official/.test(p(7)) && /“When Huan Wen \[A\.D\. 312–373\] was the governor/.test(p(7));
  o.lines24 = (p(4).match(/<p>\d{1,2}\.—/g) || []).length;
  /* the Chinese */
  const zp = (n) => (ZH[n - 1] || { html: "" }).html;
  o.implements = (zp(4).match(/<p><b>/g) || []).length;
  if (/\{\{|\}\}|\[\[|\]\]|'''|&lt;|&gt;|︰/.test(zhAll)) o.zhStrays.push("wiki markup or a presentation form");
  if (/[\p{Script=Han}][,.;:?!]|[,.;:?!][\p{Script=Han}]/u.test(zhAll)) o.zhStrays.push("ASCII punctuation beside a character");
  if (/[A-Za-z']/.test(zhAll.replace(/<[^>]*>/g, ""))) o.zhStrays.push("a Latin letter or apostrophe in the text");
  if (/\s[\p{Script=Han}]|[\p{Script=Han}]\s/u.test(zhAll.replace(/<\/p>\n<p>/g, "").replace(/<[^>]*>/g, ""))) o.zhStrays.push("a space beside a character");
  o.zhOpens = /^<p><span class="bk-n" data-n="1">1<\/span><\/p>\n<p>茶者，南方之嘉木也。/.test(zp(1));
  o.zhCloses = /於是《茶經》之始終備焉。<\/p>$/.test(zp(10));
  o.zhMao = !/明州縣/.test(zhAll) ? "" : "明州縣";   // the one character the wiki shows as an image is LEFT OUT, not guessed
  o.zhRare = /𣗪|𥥛|𡏻|𨫀/.test(zhAll);
  o.zhLen = zhAll.replace(/<[^>]*>/g, "").length;
  return o;
}

/* ============================================================
   THE RUSSIAN PRIMARY CHRONICLE (Oct 2026) — Cross's 1930 translation, read off the Internet Archive OCR's
   word coordinates. Its faults are the silent kind, so each check names one: a year head whose figures
   disagree (AM − 5508 is the year of our era, and the printer misnumbered three), a Karski page marker out
   of its run, a quotation mark doubled by the OCR (`“‘` where the page has “), a speck read as a word, a
   footnote whose mark went missing. The repaired strings are asserted present and the damaged ones absent,
   as the Classic of Tea's are.
   ============================================================ */
function chronicleChecks() {
  const f = path.join(ROOT, "books", "russian-primary-chronicle.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const b = (global.window.FOLIO_BOOKS_IN || []).find((x) => x.id === "russian-primary-chronicle");
  if (!b) return null;
  const ch = b.chapters;
  const all = ch.map((c) => c.html + " " + (c.notes || []).join(" ")).join("\n");
  const o = { n: ch.length, heads: 0, badHeads: [], karski: [], dead: 0, unref: 0, notes: 0, bal: [], damaged: [], missing: [],
    intro: b.intro || "", first: ch[0] && ch[0].t, appx: ch.slice(-4).map((c) => c.t) };
  let prev = 0, prevK = 1;
  ch.forEach((c, i) => {
    const m = /^(\d{4})(?:–(\d{4}))? \((\d{3,4})(?:–(\d{3,4}))?\)$/.exec(c.t);
    if (m) {
      o.heads++;
      const a = +m[1], z = +(m[2] || m[1]), ad = +m[3], adz = +(m[4] || m[3]);
      // printed "6542–6543 (1034–1036)" is Cross's own and is left as printed
      if ((a - 5508 !== ad || z - 5508 !== adz) && c.t !== "6542–6543 (1034–1036)") o.badHeads.push(c.t);
      if (a < prev || (a === prev && c.t !== "6453 (945)")) o.badHeads.push("out of order: " + c.t);
      prev = z;
    }
    // Karski's pages run up through the annals; the appendices restart at 240 (the Testament) and Appendix
    // III gives the Hypatian text's own columns.
    if (i === ch.length - 4) prevK = 239;
    if (i === ch.length - 1) prevK = 258;
    for (const k of c.html.matchAll(/class="bk-n" data-n="(\d+)"/g)) {
      const n = +k[1];
      if (n < prevK || n > prevK + 1) { if (!(n === 256 && prevK === 240) && !(n === 66)) o.karski.push(c.t + ": " + prevK + "→" + n); }
      prevK = n;
    }
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((x) => +x[1]);
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, k) => { if (!ms.includes(k + 1)) o.unref++; });
    ["p", "sup", "span", "i", "b"].forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.t + " " + t + " " + open + "/" + shut);
    });
  });
  [[/⟦|\|/, "a footnote placeholder or a gutter bar"],
   [/“‘(?!In the third year)|‘‘|’’|”’’|”“/, "a doubled quotation mark"],
   [/\[\d{1,3}\s*\](?!\d)/, "a Karski number left in brackets in the prose"],
   [/[A-Za-z]- [a-z]/, "a line-end hyphen left in"],
   [/\d-\d/, "a hyphen where the page has an en dash"],
   [/\bisa\b|\bIam\b|lamhere|\bvou\b|\bina\b|witha|donot|thoughtssin|difhculty|SvyatopoJk|Iimen|Ilyricum|\(Js\.|\(Mait\.|Zdzd|Jbid/, "a misread word"],
   [/Lacuna of 4[34] lines/, "the lacuna note as both OCRs misread it"],
   [/9493 \(985\)|6694 \(986\)|6686–6688|\(2064\)|\(g91\)/, "a misnumbered year head"]]
    .forEach(([rx, why]) => { if (rx.test(all)) o.damaged.push(why); });
  [["Arabia the Mighty", "Arabia the Mighty"], ["Lacuna of 4½ lines.", "the lacuna note"],
   ["Chios, Lesbos, Cythera, Zacynthus, Cephallenia, Ithaca, and Corcyra", "a textfloat line the first pass lost"],
   ["fled from Vsevolod to Tmutorakan on April 10", "a line-end hyphen across a textfloat line"],
   ["In the hope of God’s grace, I Sylvester", "Sylvester's colophon"],
   ["toward the close of [66]18.", "Cross's supplied figures, not a page marker"],
   ["“Woe is me! how am I driven out hence!", "a quotation the OCR doubled"],
   ["forever.’”", "a nested close"]]
    .forEach(([s, why]) => { if (!all.includes(s)) o.missing.push(why); });
  return o;
}

/* THE CHRONICLE OF NOVGOROD (Nov 2026) — Michell and Forbes's 1914 translation, read off the Internet
   Archive's ABBYY export, every footnote mark read off the page images. Its faults are the silent kind too:
   a year head out of its run, a mark that resolves to nothing, a quotation mark the engine set twice, an
   italic word it broke (Knyaz, Posadnik-ship, Nemtsy, Igumen), a pencil stroke read as letters. */
function novgorodChecks() {
  const f = path.join(ROOT, "books", "novgorod-chronicle.js");
  if (!fs.existsSync(f)) return null;
  global.window = {};
  delete require.cache[require.resolve(f)];
  require(f);
  const b = (global.window.FOLIO_BOOKS_IN || []).find((x) => x.id === "novgorod-chronicle");
  if (!b) return null;
  const ch = b.chapters;
  const all = ch.map((c) => c.html + " " + (c.notes || []).join(" ")).join("\n");
  const o = { n: ch.length, titles: ch.map((c) => c.t), heads: 0, order: [], dead: 0, unref: 0, notes: 0, bal: [],
    damaged: [], missing: [], intro: b.intro || "" };
  let prev = 0;
  const rerun = ["1356", "1432", "1446"];   // printed twice — see headRuns in the importer
  ch.forEach((c) => {
    for (const m of c.html.matchAll(/<p>\[?A\.D\. (\d{4})\./g)) {
      o.heads++;
      const y = +m[1];
      if (y < prev && !(y === 1355 && prev === 1356)) o.order.push(prev + "→" + y);
      if (y === prev && !rerun.includes(String(y)) && y !== 1016 && y !== 1355) o.order.push("twice " + y);
      prev = y;
    }
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((x) => +x[1]);
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, k) => { if (!ms.includes(k + 1)) o.unref++; });
    ["p", "sup"].forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(c.t + " " + t + " " + open + "/" + shut);
    });
  });
  [[/⟦|[|^{}\\■®•]/, "a mark placeholder or a speck"],
   [/‘‘|’’|””|““|“\s/, "a doubled or stranded quotation mark"],
   [/[A-Za-z]- [a-z]/, "a line-end hyphen left in"],
   [/\bK(?:iiyaz|iyaz|ttyaz|tiyaz|nvaz)\b|Posadnik-s(?!hip)|\bNemisy\b|\bIgmnen|\bloan\b|Metropohtan|\bhfe\b|tliey/, "an italic or li/h misreading"],
   [/A\.M\. 7708|A\.D\. nil|corpses in the mN/, "a misread head or a struck-through line"]]
    .forEach(([rx, why]) => { if (rx.test(all)) o.damaged.push(why); });
  [["A.D. 1200. A.M. 6708.", "the printer's misnumbered year, corrected"],
   ["corpses in the market-place, corpses in the street", "a line struck through in pencil"],
   ["the Holy Archistrategos Mikhail protect", "italics run together"],
   ["Bezmezdniki = ἀνάργυροι", "the Greek of a note, retyped"],
   ["One sazhen = 1⅙ fathom.", "a fraction in a note"],
   ["[A.D. 1471. A.M. 6979.", "the editors' record of 1471"],
   ["in the next, amen.”", "the last words of the annals"]]
    .forEach(([s, why]) => { if (!all.includes(s)) o.missing.push(why); });
  return o;
}


/* STRABO'S GEOGRAPHY, read off the two files that shipped. Its reader is the chaptered TEI reader's
   section path (teiBookSections in fetch-book.js), which no other book takes, so this sweep stands in
   for re-running a sibling. What it can see: the 1,573 English sections and 1,580 Greek ones (the
   seven extra are fragments of book 7 the translation leaves out), every marker carrying its
   `data-n` key and keys rising within a book, every English key present in the Greek, notes that
   resolve both ways, a doubled `<q><q>` that has crept back past the ten genuine interrupted quotes,
   and paragraphs that balance — the two silent faults the reader was written against. */
function straboChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "strabo-geography.js"), grF = path.join(dir, "strabo-geography.grc.js");
  if (!fs.existsSync(enF) || !fs.existsSync(grF)) return null;
  global.window = {};
  [enF, grF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "strabo-geography");
  const gr = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "strabo-geography");
  if (!en || !gr) return null;
  const keys = (h) => [...h.matchAll(/class="bk-n"( data-n="(\d+)")?/g)].map((m) => (m[2] ? +m[2] : NaN));
  const o = { n: en.chapters.length, ng: gr.chapters.length, secEn: 0, secGr: 0, nokey: 0, disorder: [],
              enOnly: [], dead: 0, unref: 0, qq: 0, bal: [], intro: en.intro || "" };
  en.chapters.forEach((c) => {
    const g = gr.chapters.find((x) => x.n === c.n);
    const a = keys(c.html), b = g ? keys(g.html) : [];
    o.secEn += a.length; o.secGr += b.length;
    o.nokey += a.concat(b).filter((v) => isNaN(v)).length;
    [a, b].forEach((k) => { if (k.some((v, i) => i && v <= k[i - 1])) o.disorder.push(c.n); });
    const sb = new Set(b);
    a.forEach((v) => { if (!sb.has(v)) o.enOnly.push(c.n + ":" + v); });
    const ns = c.notes || [];
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    ms.forEach((v) => { if (v < 1 || v > ns.length) o.dead++; });
    ns.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
    o.qq += (c.html.match(/<q><q>/g) || []).length;
    const open = (c.html.match(/<p>/g) || []).length, shut = (c.html.match(/<\/p>/g) || []).length;
    if (open !== shut) o.bal.push(c.n + " " + open + "/" + shut);
  });
  return o;
}

/* THE RAMAYANA, read off the two files that shipped. Its reader serves ONE book — a Project Gutenberg
   TEI on the English side and a four-shaped wiki on the Sanskrit — so it cannot be proved inert by
   re-running a sibling, and the shipped-data sweep is what stands in for that check.

   EVERY FAULT IT LOOKS FOR IS SILENT. The pairing rests on Griffith having numbered around his own
   omissions, and on two measured places where the editions divide differently; get either wrong and
   the poem is complete, every count is healthy, and cantos sit beside passages that are not theirs.
   So the count of PAIRED cantos is asserted exactly, and the three that pair with nothing are asserted
   BY NAME — a fourth would mean a shift had moved. A `bk-n` appearing on either side would silently
   change how bookRows pairs the columns (neither edition numbers below the canto, so both must stay
   unmarked). And the Sanskrit's page furniture — the citation header and the स्रोतः credit naming the
   audio reciters — makes a sarga LONGER if it leaks, which no count of sargas or verses can see. */
function ramayanaChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "ramayana.js"), saF = path.join(dir, "ramayana.sa.js");
  if (!fs.existsSync(enF) || !fs.existsSync(saF)) return null;
  global.window = {};
  [enF, saF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "ramayana");
  const sa = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "ramayana");
  if (!en || !sa) return null;
  const o = { en: en.chapters.length, sa: sa.chapters.length, intro: en.intro || "",
              lines: 0, notes: 0, markers: 0, dead: 0, unref: 0, marks: 0, bal: [],
              unpaired: [], parts: {}, header: [], credit: [], danda: 0, omitNotes: 0,
              unnamed: [], shortestEn: 1e9, shortestSa: 1e9 };
  const TAGS = ["p", "blockquote", "i", "b", "q", "sup"];
  const saBy = {};
  sa.chapters.forEach((c) => {
    saBy[c.n] = c.html;
    o.danda += (c.html.match(/॥/g) || []).length;
    /* The page's own furniture, either of which would make a sarga LONGER rather than shorter, so no
       count of chapters or verses can see it. Both tests are narrower than they look, and each was
       narrowed after a false positive:
       · the OPENING citation header only. The traditional closing colophon reads the same way
         ("इत्यार्षे श्रीमद्रामायणे … सर्गः ॥१-२॥") and is TEXT the edition prints — 38 sargas carry
         one — so a test on the wording alone condemns the poem for containing itself.
       · the reciters' names and the transcription's host, NOT the word स्रोतः, which heads the credit
         block and is also the ordinary Sanskrit for a stream: it occurs mid-verse in four sargas. */
    if (/^<p>[^॥<]{0,90}सर्गः/.test(c.html)) o.header.push(c.n);
    if (/पाठकौ|sanskrit\.github\.io/.test(c.html)) o.credit.push(c.n);
    o.marks += (c.html.match(/class="bk-n"/g) || []).length;
    if (c.html.length < o.shortestSa) o.shortestSa = c.html.length;
  });
  en.chapters.forEach((c) => {
    o.lines += (c.html.match(/<br>/g) || []).length + (c.html.match(/<p>/g) || []).length;
    o.marks += (c.html.match(/class="bk-n"/g) || []).length;
    o.parts[c.p] = (o.parts[c.p] || 0) + 1;
    /* A tab reads "1.1 · Nárad" — the citation, then Griffith's own name for the canto. Both halves
       are asserted: the citation is what the pairing is measured in, and the name is content the
       edition prints that was dropped for a whole run and found only by looking at the chapter bar. */
    const cite = c.t.split(" · ")[0];
    if (!/ · \S/.test(c.t)) o.unnamed.push(c.t);
    if (saBy[c.n] == null) o.unpaired.push(cite);
    /* Griffith's bracketed statements of what he left out, kept where he printed them */
    if (/\[I (?:omit|am compelled)|Cantos? .{0,30}(?:are |is )?omitted/.test(c.html)) o.omitNotes++;
    const ns = c.notes || [];
    o.notes += ns.length;
    const ms = [...c.html.matchAll(/data-fn="(\d+)"/g)].map((m) => +m[1]);
    o.markers += ms.length;
    ms.forEach((n) => { if (n < 1 || n > ns.length) o.dead++; });
    ns.forEach((_, i) => { if (!ms.includes(i + 1)) o.unref++; });
    if (c.html.length < o.shortestEn) o.shortestEn = c.html.length;
  });
  [["en", en], ["sa", sa]].forEach(([tag, bk]) => bk.chapters.forEach((c) => {
    TAGS.forEach((t) => {
      const open = (c.html.match(new RegExp("<" + t + "\\b", "g")) || []).length;
      const shut = (c.html.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (open !== shut) o.bal.push(tag + " " + c.t + " " + t + " " + open + "/" + shut);
    });
  }));
  return o;
}

/* THE AENEID, read off the two files that shipped. Its reader is `cards: "both"` plus the mid-line
   lift, and like The City of God's it serves ONE book, so it cannot be proved inert by re-running a
   sibling — the shipped-data sweep is what stands in for that check.

   Every fault it looks for is SILENT on the page. Williams marks 69 of his 396 card boundaries as
   milestones standing INSIDE a line, and slicing the book at one cuts the <l> in half: teiVerse matches
   a complete <l>…</l> pair and nothing else, so both halves vanish and one line of verse disappears at
   each of the 69 — with every book still pairing, nothing throwing, and the poem 99.5% present. Hence
   the line COUNTS, which are the only thing that can see it. The weld sweep is the second half of the
   same rule (the tag sat where the space belonged at 13 of the 69), and the <choice> sweep is a third
   fault that shipped live in Lucretius's Latin for weeks as "aeraër" for aër. */
function aeneidChecks() {
  const dir = path.join(ROOT, "books");
  const enF = path.join(dir, "virgil-aeneid.js"), laF = path.join(dir, "virgil-aeneid.la.js");
  if (!fs.existsSync(enF) || !fs.existsSync(laF)) return null;
  global.window = {};
  [enF, laF].forEach((f) => { delete require.cache[require.resolve(f)]; require(f); });
  const en = (global.window.FOLIO_BOOKS_IN || []).find((b) => b.id === "virgil-aeneid");
  const la = (global.window.FOLIO_BOOK_ORIG_IN || []).find((b) => b.id === "virgil-aeneid");
  if (!en || !la) return null;
  const nums = (h) => (h.match(/class="bk-n"[^>]*>(\d+)</g) || []).map((s) => +s.match(/>(\d+)</)[1]);
  // a line of verse is one <br> or one opening <p>; that is how teiVerse joins them
  const lines = (h) => (h.match(/<br>/g) || []).length + (h.match(/<p>/g) || []).length;
  const o = {
    enBooks: en.chapters.length, laBooks: la.chapters.length,
    enCards: 0, laCards: 0, enLines: 0, laLines: 0,
    shared: 0, enOnly: [], laOnly: [], exact: 0, disorder: [], welds: [], doubled: [],
  };
  en.chapters.forEach((c) => {
    const p = la.chapters.find((x) => x.n === c.n);
    const a = nums(c.html), b = p ? nums(p.html) : [];
    o.enCards += a.length; o.laCards += b.length;
    o.enLines += lines(c.html); o.laLines += p ? lines(p.html) : 0;
    if (!a.every((v, i) => i === 0 || v > a[i - 1])) o.disorder.push("en " + c.n);
    if (!b.every((v, i) => i === 0 || v > b[i - 1])) o.disorder.push("la " + c.n);
    if (new Set(a).size !== a.length) o.disorder.push("en dup " + c.n);
    if (new Set(b).size !== b.length) o.disorder.push("la dup " + c.n);
    const sa = new Set(a), sb = new Set(b);
    a.forEach((v) => { if (sb.has(v)) o.shared++; else o.enOnly.push(c.n + "." + v); });
    b.forEach((v) => { if (!sa.has(v)) o.laOnly.push(c.n + "." + v); });
    if (a.length && b.length && !a.filter((v) => !sb.has(v)).length && !b.filter((v) => !sa.has(v)).length) o.exact++;
  });
  // two words run together by a stripped tag — the shape the space rule exists to prevent
  [[en, "en"], [la, "la"]].forEach(([bk, tag]) => {
    bk.chapters.forEach((c) => {
      const txt = c.html.replace(/<[^>]*>/g, " ");
      for (const m of txt.matchAll(/[a-z”’][,;:.!?][“‘A-Za-z]/g)) {
        o.welds.push(tag + " " + c.n + ": " + txt.slice(Math.max(0, m.index - 24), m.index + 18).trim());
      }
    });
  });
  // a <choice> printing BOTH of its readings, which is what the resolver exists to stop
  const hay = JSON.stringify(en) + JSON.stringify(la);
  ["Pasiphae Pasiph", "PasiphaePasiph", "Deiphobus Deïph", "Aloidae Aloïd", "gesture gestare", "gesturegestare"]
    .forEach((s) => { if (hay.includes(s)) o.doubled.push(s); });
  return o;
}

(async () => {
  // every request the page makes, so "is the book lazy?" is answered by observation
  const asked = [];
  const server = http.createServer((req, res) => {
    const url = req.url.split("?")[0];
    asked.push(url);
    const file = path.join(ROOT, url === "/" ? "index.html" : decodeURIComponent(url));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end("no"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, r));
  const base = "http://127.0.0.1:" + server.address().port + "/";

  const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM || undefined });
  const errs = [];
  /* …and suppresses the first-visit coach marks (Aug 2026) — BOTH of them, the shelf's and the one shown
     the first time a book is opened. They are full-screen overlays on document.body, so on a fresh profile
     every click below lands on the scrim instead of the shelf and the whole file times out; the book half
     is worse, since it is over the PAGE the gesture sections swipe (that is how it announced itself when
     the card was split — one real-touch swipe, silently eaten). Set BEFORE the first navigation, hence the
     await at every call site. The cards themselves are `.claude/test-tour.js`'s section 5 — this file is
     about the shelf and the book under them. */
  const watch = async (p) => {
    p.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });
    p.on("pageerror", (e) => errs.push(String(e)));
    await p.addInitScript(() => {
      try {
        localStorage.setItem("folio_library_tour_v1", "1");
        localStorage.setItem("folio_book_tour_v1", "1");
        localStorage.setItem("folio_tour_v1", "1");
      } catch (e) {}
      /* A badge earned while reading (opening a book, a favourite) opens a centred popup over the page,
         which is the reader's reward and not this suite's subject — so it is put away as it arrives. */
      new MutationObserver(() => {
        const b = document.querySelector('.ach-pop [data-act="later"]'); if (b) b.click();
      }).observe(document, { childList: true, subtree: true });   // `document`, since the root element does not exist yet when an init script runs
    });
  };

  /* ================= 1. the rename ================= */
  console.log("\n1. Collections — the page that used to be called Library");
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#decks", { waitUntil: "load" });
    await page.waitForTimeout(900);
    const d = await page.evaluate(() => ({
      h1: (document.querySelector(".page-head h1") || {}).textContent || "",
      eyebrow: (document.querySelector(".page-head .eyebrow") || {}).textContent || "",
      title: document.title,
      // the top bar must not offer two tabs both reading "Library"
      tabs: [...document.querySelectorAll(".topbar .tab")].map((t) => ({ r: t.dataset.route, l: t.querySelector(".tab-label").textContent.trim() })),
      rows: document.querySelectorAll(".collection-row, .collection").length,
    }));
    check("the old #decks address still resolves", d.rows > 0 || /Collection/i.test(d.h1), JSON.stringify({ rows: d.rows, h1: d.h1 }));
    check("...titled Collections", /^Collections$/i.test(d.h1.trim()), d.h1);
    check("...and its eyebrow no longer says Library", !/library/i.test(d.eyebrow), d.eyebrow);
    check("...with a Collections <title>", /Collections/i.test(d.title), d.title);
    const libTabs = d.tabs.filter((t) => /^library$/i.test(t.l));
    check("exactly one tab is called Library, and it is the books one",
      libTabs.length === 1 && libTabs[0].r === "library", JSON.stringify(d.tabs));
    /* …and the DESKTOP's Collections tab sits between Home and Library (Sep 2026, on request). This
       assertion used to read the other way round — that no tab claimed the collections at all — which
       was true for the fortnight between Collections leaving both bars and coming back to the top one.
       What the rename actually needs is the pair the next two lines make: a tab pointing at `#decks`
       that is NOT called Library, and exactly one called Library which is the books page, that being
       what "two pages called Library" was ever about. The phone's bar is asserted separately in
       test-layout.js, where the five-cell bar and the page swipe are checked against each other. */
    const decksTab = d.tabs.find((t) => t.r === "decks");
    check("...the top bar's Collections tab points at #decks and sits between Home and Library",
      !!decksTab && /^Collections$/i.test(decksTab.l) &&
      d.tabs.findIndex((t) => t.r === "home") < d.tabs.indexOf(decksTab) &&
      d.tabs.indexOf(decksTab) < d.tabs.findIndex((t) => t.r === "library"), JSON.stringify(d.tabs));
    await page.close();
  }

  /* ================= 2. the shelf, and the book staying lazy ================= */
  console.log("\n2. The shelf — and the text that must not load with it");
  let bookHref = "";
  {
    asked.length = 0;
    const page = await browser.newPage({ viewport: SHELF });
    await watch(page);
    await page.addInitScript(() => { if (!localStorage.folio_v1) localStorage.folio_v1 = JSON.stringify({ active: ["egypt"] }); });
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    check("no book text is fetched on boot", !asked.some((u) => u.startsWith("/books/")), asked.filter((u) => u.startsWith("/books/")).join(","));
    /* THE HOME PAGE'S SUGGESTED READING BOX (a reader who has never opened a book) shows a passage — and since
       Nov 2026 it is the day's row of HOME_EXCERPTS, drawn WITH the title and author, so even scrolling the box
       into view fetches no book text. Its passage carries the paragraph it opens (data-p). */
    {
      const sug = await page.evaluate(() => { const b = document.querySelector("#b-reading[data-suggest]"); return b ? b.dataset.book : ""; });
      check("...the home page shows a Suggested reading box for a reader who has opened no book", !!sug, sug);
      if (sug) {
        const pas = await page.evaluate(() => { const n = document.querySelector("#b-reading .hb-next"); return n ? { len: n.querySelector(".hb-next-p").textContent.length, n: n.dataset.n, p: n.dataset.p } : null; });
        check("...its passage is drawn with the title and author, addressed to a paragraph", !!pas && pas.len > 40 && pas.n != null && /^\d+$/.test(pas.p || ""), JSON.stringify(pas));
        await page.evaluate(() => document.querySelector("#b-reading").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(1200);
        const got = asked.filter((u) => u.startsWith("/books/"));
        check("...and scrolling the box into view fetches no book text", got.length === 0, got.join(","));
      }
      asked.length = 0;   // the suggested book is accounted for; what follows is judged on its own
    }

    await page.evaluate(() => { location.hash = "library"; });
    await page.waitForTimeout(700);
    const d = await page.evaluate(() => ({
      tiles: [...document.querySelectorAll(".book-tile")].map((t) => ({
        id: t.dataset.book,
        title: (t.querySelector(".bk-tile-title") || {}).textContent || "",
        author: (t.querySelector(".bk-tile-author") || {}).textContent || "",
        meta: (t.querySelector(".bk-tile-meta") || {}).textContent || "",
        when: (t.querySelector(".bk-tile-when") || {}).textContent || "",
        blurb: !!t.querySelector(".bk-tile-blurb"),
        spine: !!t.querySelector(".bk-spine"),
        /* At the Medium scale and on one-line names (2026-12-22): Large is the default text size now, and a long title or a list of
           translators wrapping is the book's own name, not the blurb creeping back. */
        h: (() => {
          const fs = parseFloat(getComputedStyle(document.body).getPropertyValue("--fs")) || 1;
          const extra = [".bk-tile-title", ".bk-tile-author"].reduce((n, s) => {
            const e = t.querySelector(s); if (!e) return n;
            const cs = getComputedStyle(e), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.25;
            return n + Math.max(0, e.getBoundingClientRect().height - lh);
          }, 0);
          return Math.round((t.getBoundingClientRect().height - extra) / fs);
        })(),
      })),
      cols: getComputedStyle(document.querySelector(".book-grid")).gridTemplateColumns.split(" ").length,
      sortOpts: [...document.querySelectorAll("#bkSort option")].map((o) => o.value),
      sortLabels: [...document.querySelectorAll("#bkSort option")].map((o) => o.textContent),
      sortDir: (document.querySelector("#bkSortDir") || {}).textContent || "",
      note: (document.querySelector(".lib-note") || {}).textContent || "",
      blurb: (document.querySelector(".page-head p") || {}).textContent || "",
    }));
    check("the shelf shows a tile per book", d.tiles.length >= 1, JSON.stringify(d.tiles.map((t) => t.id)));
    /* WHAT A BANNER HAS TO SAY, asserted over EVERY book rather than over whichever one the shelf
       puts first. These two used to read tiles[0] and so quietly meant "Seneca", which held only
       while he led the shelf and broke when Aesop's Fables was added (Aug 2026) — reporting a
       missing Stoic on a page where nothing was wrong. Checking every banner is both order-proof
       and a stronger claim: a book added later with no author or no length now fails here, which
       is exactly the mistake this pair exists to catch. The named anchor is kept beside it, since
       a generic shape check would pass on a shelf of blanks. */
    const seneca = d.tiles.find((t) => t.id === "seneca-letters");
    const nameless = d.tiles.filter((t) => !/\S/.test(t.title) || !/\S/.test(t.author));
    check("...naming the work and its author",
      !nameless.length && seneca && /Letters from a Stoic/i.test(seneca.title) && /Seneca/i.test(seneca.author),
      JSON.stringify(nameless.length ? nameless : seneca));
    // "124 letters", "313 fables", "8 books" — a figure and the unit that book counts in
    const lengthless = d.tiles.filter((t) => !/\d+\s+\S+/.test(t.meta));
    check("...saying how long it is",
      !lengthless.length && /\d+\s+letters/i.test(seneca.meta),
      JSON.stringify(lengthless.length ? lengthless.map((t) => t.id + ":" + t.meta) : seneca.meta));
    check("...each with its coloured spine", d.tiles.every((t) => t.spine));
    /* The tile is SMALL (Aug 2026, on request), and the two halves of that are asserted separately
       because they fail in opposite ways: the blurb creeping back would make it tall again, and the
       date going missing would leave a history shelf saying nothing about when anything was written.
       The height ceiling is what a "smaller tile" actually means — it was ~200px with the blurb. */
    check("...with the year it was written, where the blurb used to be",
      /\d/.test(d.tiles[0].when) && !d.tiles.some((t) => t.blurb), JSON.stringify({ when: d.tiles[0].when, blurb: d.tiles.some((t) => t.blurb) }));
    check("...and short with it", d.tiles.every((t) => t.h <= 120), JSON.stringify(d.tiles.map((t) => t.h)));
    // TWO to a row on a wide screen since the Oct 2026 Timeline design (on request), hung off one line down
    // the left; the phone section below still holds the banner to the full width there
    check("the shelf is two banners to a row on a wide screen, off the timeline", d.cols === 2, String(d.cols));
    check("...and can be sorted, by title, author and date as well as by reading",
      ["title", "author", "written"].every((v) => d.sortOpts.includes(v)), d.sortOpts.join(","));
    /* EVERY ORDER REVERSES, and the choice is REMEMBERED (Aug 2026, on request). Three things are asserted
       and each fails silently on its own: the select must not carry a direction in its option labels (it
       used to say "Title (A – Z)", which a reverse button turns into a control contradicting itself); the
       button must name the direction in THIS field's words rather than as a bare arrow; and the pair must
       survive a full reload, which is the whole of "the page should remember". */
    check("...the select names the FIELD, leaving the direction to the button beside it",
      d.sortLabels.every((l) => !/A – Z|Z – A|Oldest|Newest|recent first/i.test(l)) && !!d.sortDir,
      JSON.stringify({ labels: d.sortLabels, dir: d.sortDir }));
    const rev = await page.evaluate(async () => {
      const sel = document.querySelector("#bkSort");
      sel.value = "title"; sel.dispatchEvent(new Event("change", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 500));
      const az = [...document.querySelectorAll(".bk-tile-title")].map((t) => t.textContent);
      const azLbl = document.querySelector("#bkSortDir").textContent.trim();
      document.querySelector("#bkSortDir").click();
      await new Promise((r) => setTimeout(r, 500));
      return { az, azLbl, za: [...document.querySelectorAll(".bk-tile-title")].map((t) => t.textContent),
               zaLbl: document.querySelector("#bkSortDir").textContent.trim() };
    });
    check("...ordered A – Z, and reversed to Z – A",
      rev.za.join("|") === rev.az.slice().reverse().join("|") && /A – Z/.test(rev.azLbl) && /Z – A/.test(rev.zaLbl),
      JSON.stringify(rev));
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(1200);
    const kept = await page.evaluate(() => ({
      sel: document.querySelector("#bkSort").value,
      lbl: document.querySelector("#bkSortDir").textContent.trim(),
      list: [...document.querySelectorAll(".bk-tile-title")].map((t) => t.textContent),
    }));
    check("...and the shelf opens the way it was left, after a reload",
      kept.sel === "title" && /Z – A/.test(kept.lbl) && kept.list.join("|") === rev.za.join("|"), JSON.stringify(kept));

    /* FAVOURITES (Aug 2026, on request): starred from the banner's own long-press sheet — the same gesture
       and the same shell as an added deck's row on the home page — and pinned to a section at the top. The
       assertions that matter are the ones about the SHELF rather than the sheet: a starred book must not be
       listed twice (a reader scrolling past their own favourite again has to work out which is the real
       one), and the headings must not appear at all until something is starred. */
    const sheet = await page.evaluate(async () => {
      const el = document.querySelector(".book-tile"), r = el.getBoundingClientRect();
      const x = r.left + 40, y = r.top + 20;
      const send = (t) => el.dispatchEvent(new PointerEvent(t, { pointerId: 3, pointerType: "touch", clientX: x, clientY: y, bubbles: true, cancelable: true }));
      send("pointerdown");
      await new Promise((z) => setTimeout(z, 700));
      send("pointerup");
      await new Promise((z) => setTimeout(z, 300));
      return { open: !!document.querySelector(".deck-menu"), hash: location.hash,
        acts: [...document.querySelectorAll(".deck-menu .dm-item")].map((i) => i.dataset.act) };
    });
    check("holding a banner opens its options rather than the book",
      sheet.open && sheet.hash === "#library", JSON.stringify(sheet));
    check("...offering the two things asked for: favourite and share",
      sheet.acts.join(",") === "fav,share", sheet.acts.join(","));
    const starred = await page.evaluate(async () => {
      document.querySelector('.deck-menu [data-act="fav"]').click();
      await new Promise((z) => setTimeout(z, 600));
      /* By the book's id, not its title: two works on the shelf are both "The Histories" (Herodotus
         and Polybius, Oct 2026), so a title count reads two books as one listed twice. */
      const titles = [...document.querySelectorAll(".book-tile")].map((t) => t.dataset.book);
      return {
        heads: [...document.querySelectorAll(".lib-sec-head")].map((h) => h.textContent),
        first: [...document.querySelectorAll(".lib-sec")][0].querySelectorAll(".book-tile").length,
        dup: titles.length !== new Set(titles).size,
        stars: document.querySelectorAll(".bk-star").length,
        stored: Object.keys(JSON.parse(localStorage.getItem("folio_v1")).bookFavs || {}).length,
      };
    });
    check("starring puts the book in a Favourites section at the top",
      starred.heads[0] === "Favourites" && starred.first === 1, JSON.stringify(starred.heads));
    check("...with the rest below it, and no book listed twice", !starred.dup && /Everything else/i.test(starred.heads[1] || ""), JSON.stringify(starred));
    check("...the banner wearing a star, and the choice stored as progress", starred.stars === 1 && starred.stored === 1, JSON.stringify(starred));
    // …and Share hands out a link that opens the book here. navigator.share is absent in headless Chromium,
    // so this exercises the clipboard fallback — which is the desktop path either way.
    const shared = await page.evaluate(async () => {
      window.__copied = null;
      navigator.clipboard.writeText = (t) => { window.__copied = t; return Promise.resolve(); };
      const el = document.querySelector(".book-tile"), r = el.getBoundingClientRect();
      const send = (t) => el.dispatchEvent(new PointerEvent(t, { pointerId: 4, pointerType: "touch", clientX: r.left + 40, clientY: r.top + 20, bubbles: true, cancelable: true }));
      send("pointerdown");
      await new Promise((z) => setTimeout(z, 700));
      send("pointerup");
      await new Promise((z) => setTimeout(z, 300));
      document.querySelector('.deck-menu [data-act="share"]').click();
      await new Promise((z) => setTimeout(z, 400));
      return window.__copied;
    });
    check("Share hands out a #book/<id> link", /#book\/[a-z0-9-]+$/.test(shared || ""), String(shared));

    // put the shelf back the way the rest of this file expects to find it
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("folio_v1")); s.bookFavs = {};
      s.settings.bookSort = "recent"; s.settings.bookSortRev = false;
      localStorage.setItem("folio_v1", JSON.stringify(s));
    });
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(1000);
    /* The shelf's own licence paragraph is GONE (Aug 2026, on request) and its replacement is the
       short line under the heading. Both halves are asserted, because they fail in opposite ways: the
       paragraph creeping back would undo the request, and the line going missing would leave a page of
       public-domain books saying nothing about being free to read. The RULE that paragraph described
       has not gone anywhere — it is asserted below, in the front matter, beside the edition it is
       actually about. */
    check("the shelf says what it holds, in one line", /public domain/i.test(d.blurb) && /free to read/i.test(d.blurb), d.blurb.slice(0, 90));
    check("...and no longer carries the licence paragraph", !d.note, d.note.slice(0, 90));
    check("...and STILL no book text has been fetched", !asked.some((u) => u.startsWith("/books/")), asked.filter((u) => u.startsWith("/books/")).join(","));
    /* SECTIONS 3–6 READ SENECA SPECIFICALLY, so they name him rather than taking whatever the shelf
       happens to put first. This used to be `d.tiles[0].id`, which worked only for as long as Seneca
       led the shelf under the "recent" sort with nothing yet read — and stopped the day Aesop's
       Fables was added (Aug 2026). The failure is a confusing one rather than a useful one: every
       Seneca assertion below fails at once, reporting Gummere missing, no Latin control and four
       proper nouns nobody recognises, none of which is a fault in the book being opened. Two of
       those checks can ONLY pass on Seneca — the four common nouns that mean something else in him,
       and the original-language control, which Aesop deliberately has not got — so the target is
       pinned here in the same way lines further down already pin `#book/seneca-letters`. That the
       first tile opens at all is asserted separately, in the shelf and search sections above. */
    bookHref = "seneca-letters";
    check("...and the shelf still holds the book sections 3–6 are about",
      d.tiles.some((t) => t.id === bookHref), d.tiles.map((t) => t.id).join(","));
    /* THE SEARCH BOX (Aug 2026, on request). Three of these fail silently. A filter that quietly loses the
       favourites split, or one whose repainted banners have no listener on them, both leave a shelf that
       LOOKS right — the second only bites when a reader tries to open the book they just searched for, and
       it is a real risk here because the hold sheet is a per-element gesture rather than a delegated one.
       And re-sorting is the case the glossary record's own filter documents: two independent handlers, each
       rebuilding the list from scratch, throw away whatever the reader had typed. */
    const search = await page.evaluate(async () => {
      const box = document.querySelector("#bkFilter");
      const type = async (v) => {
        box.value = v;
        box.dispatchEvent(new Event("input", { bubbles: true }));
        await new Promise((z) => setTimeout(z, 120));
      };
      const titles = () => [...document.querySelectorAll(".bk-tile-title")].map((t) => t.textContent);
      const count = () => (document.querySelector("#bkCount") || {}).textContent || "";
      const out = { box: !!box, all: titles().length, count0: count() };
      await type("seneca");
      out.count1 = count();
      out.byAuthor = [...document.querySelectorAll(".bk-tile-author")].map((t) => t.textContent);
      await type("sun tzu");                    // the shelf spells him Tzŭ — the fold is the point
      out.folded = titles();
      await type("republic plato");             // two words, the wrong way round
      out.anyOrder = titles();
      await type("zzzz");
      out.none = { line: !!document.querySelector(".lib-none"), tiles: document.querySelectorAll(".book-tile").length };
      out.countNone = count();
      await type("");
      out.cleared = titles().length;
      out.count2 = count();
      return out;
    });
    check("the shelf has a search box", search.box);
    check("searching by author narrows the shelf",
      search.byAuthor.length === 1 && /Seneca/i.test(search.byAuthor[0]), JSON.stringify(search.byAuthor));
    check("...diacritics fold, so “Sun Tzu” finds “Sun Tzŭ”",
      search.folded.length === 1 && /Art of War/i.test(search.folded[0]), JSON.stringify(search.folded));
    check("...the words may come in any order",
      search.anyOrder.length === 1 && /Republic/i.test(search.anyOrder[0]), JSON.stringify(search.anyOrder));
    check("...nothing matching says so rather than drawing an empty shelf",
      search.none.line && search.none.tiles === 0, JSON.stringify(search.none));
    check("...and clearing it puts every book back", search.cleared === search.all, search.cleared + " of " + search.all);
    /* HOW MANY BOOKS ARE ON THE SHELF (Aug 2026, on request). It is a claim about the list, so it is read
       against the list rather than against a number written into this test — a count that has gone stale
       reads exactly like a count that is right. Filtered, it says BOTH numbers, because "1 book" over a
       narrowed shelf reads as a library of one; unfiltered it says the one, "41 of 41" being a sum nobody
       asked for; and it comes back when the box is cleared. */
    check("the shelf says how many books it holds",
      new RegExp("^" + search.all + " texts?$").test(search.count0.trim()), search.count0 + " vs " + search.all + " tiles");
    check("...and how many the filter is showing, of how many",
      new RegExp("^1 of " + search.all + " texts$").test(search.count1.trim()), search.count1);
    check("...saying nothing matched rather than a bare zero",
      /^0 of \d+ texts$/.test(search.countNone.trim()), search.countNone);
    check("...and it goes back when the search is cleared", search.count2 === search.count0, search.count2);
    // a banner the SEARCH painted must still be a book you can open — the hold sheet is wired per element
    const afterFilter = await page.evaluate(async () => {
      const box = document.querySelector("#bkFilter");
      box.value = "meditations";
      box.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((z) => setTimeout(z, 150));
      document.querySelector(".book-tile").click();
      await new Promise((z) => setTimeout(z, 700));
      return location.hash;
    });
    check("...and a banner it painted still opens its book", /^#book\//.test(afterFilter), afterFilter);
    await page.evaluate(() => { location.hash = "#library"; });
    await page.waitForTimeout(700);
    const kept2 = await page.evaluate(async () => {
      const before = document.querySelector("#bkFilter").value;
      const sel = document.querySelector("#bkSort");
      sel.value = "title";
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      await new Promise((z) => setTimeout(z, 500));
      return { before: before, after: document.querySelector("#bkFilter").value,
        tiles: document.querySelectorAll(".book-tile").length };
    });
    check("the query survives leaving the page and coming back", kept2.before === "meditations", JSON.stringify(kept2));
    check("...and re-sorting keeps both the query and the narrowed shelf",
      kept2.after === "meditations" && kept2.tiles === 1, JSON.stringify(kept2));


    /* A banner spans the FULL width on a phone too (Aug 2026, on request — it was briefly two narrow
       tiles side by side, which was asked for and then asked back). The count is read off the GRID as
       well as off the banner, so this still holds the day a second book lands. */
    await page.setViewportSize(PHONE);
    await page.waitForTimeout(400);
    const ph = await page.evaluate(() => {
      const g = document.querySelector(".book-grid"), t = document.querySelector(".book-tile");
      return { cols: getComputedStyle(g).gridTemplateColumns.split(" ").length,
        w: Math.round(t.getBoundingClientRect().width), page: Math.round(g.getBoundingClientRect().width),
        h: Math.round(t.getBoundingClientRect().height) };
    });
    check("[phone] the shelf is still one banner per row", ph.cols === 1, JSON.stringify(ph));
    check("[phone] ...spanning the full width", ph.w >= ph.page - 1, JSON.stringify(ph));
    check("[phone] ...and still short, without the blurb", ph.h <= 120, JSON.stringify(ph));
    await page.close();
  }

  /* ================= 3. one book ================= */
  console.log("\n3. One book — chapters on tabs, gloss links, the translator's notes");
  {
    asked.length = 0;
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/" + bookHref, { waitUntil: "load" });
    await page.waitForTimeout(2500);
    const d = await page.evaluate(() => ({
      h1: (document.querySelector(".page-head h1") || {}).textContent || "",
      tabs: document.querySelectorAll(".bk-tab").length,
      on: [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch),
      chTitle: (document.querySelector(".bk-ch-t") || {}).textContent || "",
      paras: document.querySelectorAll(".bk-prose p").length,
      words: ((document.querySelector(".bk-prose") || {}).textContent || "").trim().split(/\s+/).length,
      // the bar and its contents panel are one sticky block, so it is the WRAPPER that pins
      barSticky: getComputedStyle(document.querySelector(".bk-barwrap")).position,
      barInWrap: !!document.querySelector(".bk-barwrap > .bk-bar") && !!document.querySelector(".bk-barwrap > #bkTocPanel"),
      // the lit tab in the top bar — a book belongs under the Library
      lit: [...document.querySelectorAll(".topbar .tab.active")].map((t) => t.dataset.route).join(","),
      rights: (document.querySelector(".bk-rights") || {}).textContent || "",
      // the front matter is chapter 0, and nothing else may be
      zeros: [...document.querySelectorAll(".bk-tab")].filter((t) => t.dataset.ch === "0").length,
      footRights: !!document.querySelector(".bk-page ~ .bk-rights, .bk-foot ~ .bk-rights"),
    }));
    check("the book's text was fetched, and only now", asked.some((u) => u.startsWith("/books/")), asked.filter((u) => u.startsWith("/books/")).join(","));
    check("the book opens on its own page", /Letters from a Stoic/i.test(d.h1), d.h1);
    check("...with a tab per chapter", d.tabs >= 60, String(d.tabs));
    check("...exactly one of them selected", d.on.length === 1, d.on.join(","));
    check("...showing that chapter's title", d.chTitle.trim().length > 3, d.chTitle);
    check("...and its prose, in paragraphs", d.paras >= 3 && d.words > 300, JSON.stringify({ paras: d.paras, words: d.words }));
    check("the chapter bar sticks to the top as the reader scrolls", d.barSticky === "sticky", d.barSticky);
    check("...carrying its contents panel with it", d.barInWrap, String(d.barInWrap));
    check("a book lights the Library tab", d.lit === "library", d.lit);

    /* THE FRONT MATTER (Aug 2026, on request): a real chapter 0 rather than a panel, and the "About
       this text" box that used to sit under EVERY chapter is gone with it. Both halves are checked —
       a front matter that fails to appear and a rights box that comes back at the foot of all 65
       letters are opposite failures and neither raises anything. */
    check("the book opens on its own front matter", d.on[0] === "0" && /about this book/i.test(d.chTitle),
      JSON.stringify({ on: d.on, title: d.chTitle }));
    check("...which is one chapter, numbered 0, not a second copy", d.zeros === 1, String(d.zeros));
    check("...carrying the translator and the grounds it is free on",
      /Gummere/i.test(d.rights) && /public domain/i.test(d.rights), d.rights.slice(0, 120));
    check("...and NOT repeated below every chapter, as it used to be", !d.footRights, String(d.footRights));

    // the section numbers by which this text is cited belong to the letters, not to the front matter
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "1"); t.click(); });
    await page.waitForTimeout(500);
    const l1 = await page.evaluate(() => ({
      sections: document.querySelectorAll(".bk-prose .bk-n").length,
      rights: document.querySelectorAll(".bk-rights").length,
    }));
    check("the cited section numbers are kept", l1.sections >= 3, String(l1.sections));
    check("...and a letter carries no rights box of its own", l1.rights === 0, String(l1.rights));

    // the apparatus: gloss links in the prose, and the translator's notes numbered by the site's own pass
    const ap = await page.evaluate(() => {
      // find a chapter that actually carries notes
      const tabs = [...document.querySelectorAll(".bk-tab")];
      return { tabs: tabs.length };
    });
    void ap;
    // step to a chapter with notes (letter 3 carries three)
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "3"); t.click(); });
    await page.waitForTimeout(600);
    const n = await page.evaluate(() => {
      const markers = [...document.querySelectorAll(".bk-prose sup.fn")];
      const items = document.querySelectorAll(".bk-notes .src-item").length;
      return {
        markers: markers.length,
        numbered: markers.map((m) => m.textContent.trim()),
        items,
        label: (document.querySelector(".bk-notes .src-label") || {}).textContent || "",
        shut: !!document.querySelector(".bk-notes .src-collapse.collapsed"),
        expanded: (document.querySelector(".bk-notes .src-head") || {}).getAttribute
          ? document.querySelector(".bk-notes .src-head").getAttribute("aria-expanded") : "",
        gloss: document.querySelectorAll(".bk-prose .ttip").length,
      };
    });
    check("the translator's notes render as a numbered fold", n.items >= 3, String(n.items));
    check("...labelled Notes, not Sources", /notes/i.test(n.label), n.label);
    // OPEN by default (Aug 2026, on request — it started shut). An apparatus a reader has to go looking
    // for is one they will not look at, and this is the translator's commentary rather than a works list.
    check("...open by default, not collapsed", !n.shut && n.expanded === "true",
      JSON.stringify({ shut: n.shut, ariaExpanded: n.expanded }));
    check("...with a marker in the prose for each", n.markers >= 3, String(n.markers));
    check("...numbered in reading order by the site's own footnote pass",
      n.numbered.length >= 3 && n.numbered.slice(0, 3).join(",") === "1,2,3", n.numbered.join(","));
    check("...and no marker points past the end of the list",
      n.numbered.every((x) => +x <= n.items), JSON.stringify({ markers: n.numbered, items: n.items }));

    /* NO STYLESHEET IN THE PROSE, and this is checked over the WHOLE book rather than one chapter.
       Wikisource ships each note's font templates as an inline <style> element — the Greek face for a
       quotation, the small caps for A.D./B.C. — and the importer used to drop the tags and leave the
       CSS TEXT behind, so 24 of Seneca's 335 notes read "…on the Palatine, .mw-parser-output
       .wst-asc{font-variant:all-small-caps}…A.D. 41." (reported Aug 2026, with a screenshot).

       It fails SILENTLY in every way that matters: the note is a non-empty string of the right shape,
       the count is right, the markers all resolve, and nothing anywhere throws. Only a reader opening
       the fold ever sees it — which is why this reads the shipped DATA rather than one rendered page,
       and why it also sweeps the prose, where the same leak would land if the wrapper markup moves
       again. */
    /* TAPPING A MARKER LANDS ON THE NOTE, CLEAR OF THE TAB BAR (Aug 2026, on a bug report: on a phone
       the jump "doesn't quite go far enough to see the actual note").

       Two things conspired and the assertion has to be able to catch both. scrollIntoView({block:
       "nearest"}) brings the item's bottom flush with the VIEWPORT's — and a phone has a 58px tab bar
       fixed over the foot of it, so the note arrived underneath the bar. And when the fold was shut the
       scroll was computed against a list still zero pixels tall, stopping short by its whole height.

       So the check is not "is it in the viewport" — which the old behaviour passed — but "is it above
       the tab bar", measured against the bar's own rendered box rather than a hard-coded 58. */
    {
      const phone = await browser.newPage({ viewport: PHONE });
      await watch(phone);
      await phone.goto(base + "#book/seneca-letters", { waitUntil: "networkidle" });
      await phone.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "3"); t.click(); });
      await phone.waitForTimeout(600);
      const jump = await phone.evaluate(async () => {
        const m = document.querySelector(".bk-prose sup.fn");
        m.scrollIntoView({ block: "center" });                    // start from the marker, as a reader is
        await new Promise((r) => setTimeout(r, 400));
        m.click();
        await new Promise((r) => setTimeout(r, 900));             // let the smooth scroll settle
        const n = +m.getAttribute("data-fn");
        const item = document.querySelectorAll(".bk-notes .src-item")[n - 1];
        const r = item.getBoundingClientRect();
        const bar = document.querySelector(".tabbar");
        const barTop = bar && bar.offsetHeight ? bar.getBoundingClientRect().top : window.innerHeight;
        return { top: r.top, bottom: r.bottom, barTop, h: window.innerHeight, n };
      });
      check("[phone] tapping a marker brings its note fully into view",
        jump.top >= 0 && jump.bottom <= jump.h, JSON.stringify(jump));
      check("[phone] ...clear of the tab bar, not tucked behind it",
        jump.bottom <= jump.barTop, JSON.stringify(jump));
      // …and from a fold the reader had shut, where the scroll used to be computed against a flat list
      const shutJump = await phone.evaluate(async () => {
        document.querySelector(".bk-notes .src-head").click();    // shut it
        await new Promise((r) => setTimeout(r, 600));
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 300));
        const m = document.querySelector(".bk-prose sup.fn");
        m.click();
        await new Promise((r) => setTimeout(r, 900));
        const n = +m.getAttribute("data-fn");
        const r = document.querySelectorAll(".bk-notes .src-item")[n - 1].getBoundingClientRect();
        const bar = document.querySelector(".tabbar");
        const barTop = bar && bar.offsetHeight ? bar.getBoundingClientRect().top : window.innerHeight;
        return { top: r.top, bottom: r.bottom, barTop, h: window.innerHeight };
      });
      check("[phone] ...and so does a marker that had to open the fold first",
        shutJump.top >= 0 && shutJump.bottom <= shutJump.barTop, JSON.stringify(shutJump));
      await phone.close();
    }

    const leak = shippedBookLeaks();
    check("no note carries Wikisource's own stylesheet as text",
      leak.n > 0 && !leak.notes.length, JSON.stringify({ chapters: leak.n, bad: leak.notes.slice(0, 6) }));
    check("...nor does any chapter's prose", leak.n > 0 && !leak.html.length, JSON.stringify(leak.html.slice(0, 6)));

    /* THE CAPUT READER HAS NO SIBLING TO DIFF AGAINST (Aug 2026, adding The City of God). Every other
       book on this shelf shares its extractor with at least one more, so a change to one is proved
       inert by re-running the other and comparing bytes; this reader serves one book. What stands in
       for that is a sweep of the SHIPPED data — the same argument the Gita's stream cut rests on.

       The assertion that earns its place is the last one: an unconverted CAPUT in the Latin is a
       chapter mark wearing a costume the four the pass knows about do not cover, and it is silent
       everywhere else — the prose is all present, the book is the right length, and that chapter's
       Latin simply folds into the one above it. Exactly one is expected, Book I's bracketed
       resumption, which Migne prints and which is deliberately left as printed. */
    const cog = shippedPair("city-of-god");
    if (cog) {
      check("[city of god] the two columns carry the same number of chapters",
        cog.en.length === 22 && cog.la.length === 22, `en ${cog.en.length} la ${cog.la.length}`);
      check("...and 661 chapter numbers on each side",
        cog.secEn === 661 && cog.secLa === 661, `en ${cog.secEn} la ${cog.secLa}`);
      check("...numbered a clean 1..N in every book, both sides",
        !cog.notSeq.length, JSON.stringify(cog.notSeq.slice(0, 6)));
      check("...pairing exactly, every book, in both directions",
        cog.pairs === 22, `${cog.pairs}/22 — ${JSON.stringify(cog.gaps.slice(0, 4))}`);
      check("[city of god] every footnote marker resolves and every note is pointed at",
        !cog.noteFaults.length, JSON.stringify(cog.noteFaults.slice(0, 6)));
      check("[city of god] no unconverted CAPUT beyond Book I's bracketed resumption",
        cog.caput === 1, `${cog.caput} left`);
    } else {
      check("[city of god] both halves of the book are on disk", false, "missing books/city-of-god*.js");
    }

    /* THE CONFESSIONS — the CAPUT reader's second book, so the sibling diff above is now the cheap
       first check and this is what stands beside it. Two of these earn their place.

       The chapter TOTALS are the one thing that could see a sixth costume: 278 in the Latin against
       276 in the English, and a mark the pass fails to recognise folds its chapter into the one above
       it with the prose all present, the book the right length and nothing thrown — which is exactly
       how the FIFTH was found, and it was found by the pairing warning rather than by any count of
       the Latin on its own. And the two English-only gaps are asserted BY NAME. Book I's chapters 19
       and 20 have never been transcribed at the source, so those two rows draw the Latin beside an
       empty cell; naming them is what tells a documented gap from a chapter the extractor has just
       started losing, which is the difference between the shelf's honest rendering and a silent
       truncation. */
    const conf = shippedPair("confessions");
    if (conf) {
      check("[confessions] thirteen books on each side",
        conf.en.length === 13 && conf.la.length === 13, `en ${conf.en.length} la ${conf.la.length}`);
      check("...276 chapter numbers in the English and 278 in the Latin",
        conf.secEn === 276 && conf.secLa === 278, `en ${conf.secEn} la ${conf.secLa}`);
      check("...numbered a clean 1..N in every book, both sides",
        !conf.notSeq.length, JSON.stringify(conf.notSeq.slice(0, 6)));
      check("...twelve of the thirteen pairing on every chapter number",
        conf.pairs === 12, `${conf.pairs}/13 — ${JSON.stringify(conf.gaps.slice(0, 4))}`);
      check("...the exception being Book I's two untranslated chapters, and only those",
        conf.gaps.length === 1 && /^1: en-only  la-only 19,20$/.test(conf.gaps[0]),
        JSON.stringify(conf.gaps));
      check("[confessions] every footnote marker resolves and every note is pointed at",
        !conf.noteFaults.length, JSON.stringify(conf.noteFaults.slice(0, 6)));
      check("[confessions] no unconverted CAPUT anywhere in the Latin",
        conf.caput === 0, `${conf.caput} left`);
    } else {
      check("[confessions] both halves of the book are on disk", false, "missing books/confessions*.js");
    }

    /* THE SUMMA — one column, no sibling on its reader, and by a wide margin the largest thing on the
       shelf, so the shipped data is the only check there is. Three of these earn their place.

       THE ARTICLE COUNT IS THE ONE NUMBER THAT CAN SEE A HEADING SHAPE THE PASS DOES NOT KNOW. The
       question heading is typed a dozen ways across the 614 pages — "Quesiton.", "question.",
       "Question. - 112 -", the bare title, and on three pages "Art. 1" — and a shape markArticuli
       fails to place is silent: the prose is all there, the chapter is the right length, nothing
       throws, and one section simply is not numbered. It was found by this count moving.

       NO CHAPTER MAY CARRY A LEFTOVER "Art." HEADING BEYOND THE ONE THE EDITION MISNUMBERS, which is
       the City of God's unconverted-CAPUT rule: an article heading left as bold is one the pass could
       not read, and it looks exactly like a heading that was meant to be bold.

       AND THE GAPS ARE ASSERTED BY NAME. Fourteen questions are short an article in the transcription
       and two carry no article headings at all; naming them is what tells a documented gap from a
       chapter the extractor has just started losing — the difference between the shelf's honest
       rendering and a silent truncation. */
    const summa = shippedBook("summa-theologica");
    if (summa) {
      check("[summa] all 614 questions", summa.chapters === 614, String(summa.chapters));
      check("...divided into the edition's six Parts, each the right length",
        JSON.stringify(summa.parts) === JSON.stringify([119, 114, 189, 90, 99, 3]),
        JSON.stringify(summa.parts));
      /* 3,094 until E38 restored question 35 (+4), then 3,098 until E39 read 27 article heads the
         transcription had left as prose. A pinned total is exactly the assertion that ought to fire
         on a change like either, and it did both times — so raise it deliberately, against a figure
         derived from the edition, and never to whatever the run happens to print. E40 then took it
         DOWN to 3,124: Supplement q.12's three articles stand where question 11's five were being
         printed a second time, and q.180 gained the article it had lost. A pinned total that only
         ever goes up is not measuring the book. E41 then put it at 3,125, for II-II q.153's first
         article, whose heading the pass had been dropping as the question's own. */
      check("...3,125 articles across them", summa.secs === 3125, String(summa.secs));
      check("...every chapter's articles ascending, with no duplicate",
        !summa.disorder.length, JSON.stringify(summa.disorder.slice(0, 6)));
      /* Both of these were pinned to a fault rather than to a fact, and E39 removed the fault: I-II
         q.28 and Supplement q.39 were "the two questions with no article headings" until their heads
         — bare paragraphs and preformatted blocks — were read as headings, and the one stray head the
         edition misnumbers went with the rest. Pinned to zero now, which is a fact about the book
         rather than about how far the importer had got. */
      check("[summa] every question has its article headings read",
        summa.none.length === 0, summa.none.join(","));
      check("[summa] no article heading is left unread anywhere",
        summa.strayArt === 0, String(summa.strayArt));
      check("[summa] the seven notes the translators added, and their markers resolve",
        summa.notes === 7 && !summa.noteFaults.length,
        summa.notes + " — " + JSON.stringify(summa.noteFaults.slice(0, 4)));
      /* It has no facing original and its front matter is where that is explained, so the page has to
         say so — a reader who knows the Summa will go looking for the Latin. */
      check("[summa] the front matter says why there is no Latin",
        /207 of the 611/.test(summa.intro), summa.intro.slice(0, 60));
      /* THIS ASSERTION USED TO PIN THE OPPOSITE (E49). It read `/Fourteen questions/`, holding the
         front matter to its statement that fourteen questions were missing an article heading and
         could not be cited from the page — which E39, E40 and E41 had made untrue, putting all 27
         headings back. So the suite was keeping a book's apology for a defect it no longer had, and
         the day the prose was corrected this is what failed. A test that pins prose pins it as it
         was written; when the thing the prose describes is repaired, the assertion moves with it. */
      check("[summa] ...and that the lost article headings were put back",
        /Twenty-seven article headings were lost/.test(summa.intro) &&
        !/missing an article heading/.test(summa.intro), "");
      /* AND THE COUNT IN IT IS READ AGAINST THE MARKS THE BOOK ACTUALLY DRAWS (E49), never against a
         number written here. That sentence said "3,094 articles" for four batches after the book held
         3,125 — E38, E39, E40 and E41 each put articles back and none of them touched the prose that
         counts them. A second pinned figure would go stale the same way; this one cannot, because both
         sides of it come from the file. `check-counts.js` asks the same question of all 48 books. */
      const said = /each of its ([\d,]+) articles is a numbered section/
        .exec(summa.intro.replace(/<[^>]*>/g, ""));   // the figure is set in <b>, so read the prose
      check("[summa] ...and the article count in the front matter is the one the book draws",
        !!said && +said[1].replace(/,/g, "") === summa.secs,
        (said ? said[1] + " stated" : "no such sentence") + ", " + summa.secs + " drawn");
      /* E35: the front matter used to say "No prose is missing — the words are all there", and that
         turned out to be untrue of two questions. It now says which two, and what was done. A page
         that has stopped saying so is a page claiming more than the book delivers. */
      check("[summa] ...and that two articles were missing and are back",
        /Two articles were missing outright/.test(summa.intro) && /q\. 47/.test(summa.intro), "");
    } else {
      check("[summa] the book is on disk", false, "missing books/summa-theologica.js");
    }

    /* THE RIGVEDA — the same kind of check as the Summa's and the Aeneid's, and for the same reason:
       one book on its own reader, so the shipped data is what stands in for a sibling diff. */
    const rv = rigvedaChecks();
    if (rv) {
      check("[rigveda] all 1,028 hymns on both sides",
        rv.chapters === 1028 && rv.saChapters === 1028, `en ${rv.chapters} sa ${rv.saChapters}`);
      check("...divided into the ten mandalas, each the right length",
        JSON.stringify(rv.mandalas) === JSON.stringify([191, 43, 62, 58, 87, 75, 104, 103, 114, 191]),
        JSON.stringify(rv.mandalas));
      /* THE VERSE TOTALS ARE THE ASSERTION THAT SEES A TRANSCRIPTION SHAPE GOING. Four shapes are in
         use and 1,023 of the hymns are plain text; a reader that stops recognising one returns those
         hymns as a single unnumbered block, which throws nothing, shortens nothing and looks like a
         hymn. Only the count moves. */
      /* 10,504 since the Library audit of Nov 2026: 8.93's stanza 29 had its numeral read as "2§" and
         .claude/book-emend.json restores it, so that hymn now pairs too (the three figures below moved
         with it: 103 of 103, 1,003, and twenty-five by name). */
      check("[rigveda] 10,504 verses of Griffith and 10,542 of the Sanskrit",
        rv.enV === 10504 && rv.saV === 10542, `en ${rv.enV} sa ${rv.saV}`);
      check("...not one hymn without verse numbers", !rv.empty.length,
        JSON.stringify(rv.empty.slice(0, 6)));
      check("...every hymn's verses ascending, with no duplicate, on both sides",
        !rv.disorder.length, JSON.stringify(rv.disorder.slice(0, 6)));
      /* THE TAB IS THE CITATION and that is the whole reason the hymn is the chapter: a reader
         looking for RV 10.129 has to find a tab reading 10.129. */
      check("[rigveda] every tab is its citation, mandala.hymn", rv.titles === 1028, String(rv.titles));

      /* THE VALAKHILYA MAPPING, and it is the one fault here that no count could ever show. Griffith
         prints those eleven hymns as an appendix, so his 8.49 is the standard 8.60 and his 8.93–8.103
         are the standard 8.49–8.59. Paired on the page number instead, 55 hymns of mandala 8 would sit
         beside hymns that are not theirs — with both columns complete, every mandala the right length
         and nothing thrown. Mandala 8's own pairing rate is what sees it: 102 of its 103 hymns pair
         exactly under the right map, and a handful would under the wrong one. */
      check("[rigveda] mandala 8 pairs on all 103 of its hymns — the Valakhilya map holds",
        rv.m8 === 103 && rv.m8pairs === 103, `${rv.m8pairs} of ${rv.m8}`);
      check("[rigveda] 1,003 of the 1,028 hymns pair on every verse number",
        rv.pairs === 1003, String(rv.pairs));
      /* AND THE 26 THAT DO NOT ARE ASSERTED BY NAME, which is what tells a documented divergence from
         a hymn the extractor has just started losing: six are the metre whose half-verses the two
         traditions count differently, three are the passages Griffith put into Latin and this
         transcription dropped, and sixteen are a single lost numeral apiece (seventeen until the audit
         of Nov 2026 restored 8.93's). */
      check("...and the twenty-five that do not are the known twenty-five",
        rv.unpaired.join(" ") === "1.65 1.66 1.67 1.68 1.69 1.70 1.91 1.95 1.105 1.116 1.117 " +
          "1.128 1.174 1.179 5.44 5.55 9.7 9.73 9.89 10.42 10.48 10.61 10.86 10.97 10.132",
        rv.unpaired.join(" "));

      /* SAYANA'S COMMENTARY IS ON EVERY SANSKRIT PAGE at ten times the length of the text. A leak
         makes a hymn LONGER, so no count of verses or hymns can see it. */
      check("[rigveda] no commentary leaked into the Sanskrit", !rv.commentary.length,
        JSON.stringify(rv.commentary.slice(0, 6)));
      check("[rigveda] Griffith's 27 notes, on the three proofread hymns, and their markers resolve",
        rv.notes === 27 && rv.noteOn.join(",") === "1.1,1.32,5.1" && !rv.noteFaults.length,
        `${rv.notes} on ${rv.noteOn.join(",")} — ${JSON.stringify(rv.noteFaults.slice(0, 3))}`);
      /* The two things a reader will otherwise meet as faults, both stated on the book's own page. */
      check("[rigveda] the front matter says why three passages are missing from the English",
        /1\.179/.test(rv.intro) && /Latin/.test(rv.intro), "");
      check("[rigveda] ...and how Griffith numbers the Valakhilya",
        /Valakhilya/.test(rv.intro), "");
    } else {
      check("[rigveda] the book is on disk", false, "missing books/rigveda.js");
    }

    /* DON QUIXOTE — see quixoteChecks above. Nothing here is standing in for a sibling diff; what it
       watches is the two cleanBody gates and the part boundary, all three of which fail silently. */
    const dq = quixoteChecks();
    if (dq) {
      check("[quixote] all 126 chapters", dq.chapters === 126, String(dq.chapters));
      /* THE PART BOUNDARY. page() cuts at 52 and the citation restarts there; a boundary out by one
         returns a complete novel with every chapter filed under the wrong number. */
      check("...52 in Part I and 74 in Part II", dq.p1 === 52 && dq.p2 === 74, `${dq.p1} / ${dq.p2}`);
      check("...and tab 53 is II.1, where the second part begins",
        dq.tab53.startsWith("II.1 "), dq.tab53.slice(0, 40));
      check("[quixote] every tab opens on its citation, part.chapter", dq.cited === 126, String(dq.cited));
      /* Ormsby heads all 126 differently, so a table that had drifted would show up as a collision. */
      check("...and no two chapters share a title", dq.titles.size === 126, String(dq.titles.size));

      /* THE SENTENCE THE SOURCE DECISION TURNS ON — see quixoteChecks. A transcription that has
         quietly lost a word passes every structural check there is, so this is the assertion, and
         it is the reason this book is not on the Wikisource text that every other check preferred. */
      check("[quixote] the windmills sentence is whole — thirty OR forty, on THAT plain",
        dq.windmills, "the text has lost a word, which is why Wikisource's copy was not used");

      /* THE TWO SWEEPS, both silent: a chapter is LONGER rather than shorter when either stops
         firing, which is what every count reads as healthy. */
      check("[quixote] no chapter opens on its own title in capitals — the title peel is firing",
        !dq.heads.length, JSON.stringify(dq.heads.slice(0, 6)));
      check("...and none carries Gutenberg's plate captions or boilerplate",
        !dq.junk.length, JSON.stringify(dq.junk.slice(0, 6)));
      /* Gutenberg sets no heading between the end of Part I and Part II's dedication, so that
         dedication and the author's preface fall inside chapter 52's span — 1,992 words of front
         matter that would read as the last chapter of the first part. */
      check("...and 52 stops before Part II's dedication rather than swallowing it", !dq.front, "");

      /* THE VERSE, which is the only thing here recovered from TYPOGRAPHY rather than read off a
         tag: Cervantes scatters ballads, sonnets and epitaphs through the novel and Gutenberg marks
         them only by their line length. Lose the rule and they print as prose — nothing throws,
         nothing shortens, and this count is the one thing that can see it. */
      check("[quixote] 143 verse blocks across 41 chapters",
        dq.verse === 41 && dq.quotes === 143, `${dq.verse} chapters, ${dq.quotes} blocks`);
      check("[quixote] <p> balances", dq.open === dq.close, `${dq.open} / ${dq.close}`);

      /* MEASURED RATHER THAN ASSUMED, and this is the one edition on the shelf whose notes are
         famous: neither free transcription of it carries one. The front matter says so, and if a
         note ever appears here it means the source has changed and the front matter has stopped
         being true. There are no section numbers either — the chapter is the only unit the novel
         has. */
      check("[quixote] no notes and no section numbers anywhere",
        dq.notes === 0 && dq.marks === 0, `${dq.notes} notes, ${dq.marks} marks`);
      check("[quixote] every chapter clears the short-chapter guard, 2.13 M characters in all",
        dq.shortest > 2000 && dq.chars > 2050000 && dq.chars < 2200000,
        `shortest ${dq.shortest}, total ${dq.chars}`);
      /* The two things a reader will otherwise meet as absences, both stated on the book's own page. */
      check("[quixote] the front matter says why there is no Spanish column",
        /Spanish Wikisource/.test(dq.intro) && /names no editor/.test(dq.intro), "");
      check("[quixote] ...and that Ormsby's notes are in neither free transcription",
        /note fold/.test(dq.intro) && /footnotes/.test(dq.intro), "");
    }

    /* THE SATYRICON — see satyriconChecks above. */
    const sat = satyriconChecks();
    if (sat) {
      check("[satyricon] 141 sections in each column, all of them paired",
        sat.en === 141 && sat.la === 141 && sat.paired === 141,
        `${sat.en} / ${sat.la}, ${sat.paired} paired`);
      /* THE SECTION IS THE CHAPTER, so there is nothing below it to mark — and both columns being
         unnumbered is what makes the pairing deterministic rather than the Gallic War's luck. */
      check("...and no section markers, because the section IS the tab",
        sat.marks === 0, String(sat.marks));

      /* THE VERSE, and it is the finding this book turns on: the Latin marks 607 lines in 54
         blocks and the translator sets every one of them as prose. Break the balanced matching or
         the boundary rule and the blocks fall apart while every word stays on the page. */
      check("[satyricon] 55 display quotations in the Latin, 54 of them verse, 607 lines",
        sat.laQ === 55 && sat.laLines === 607 - 54, `${sat.laQ} blocks, ${sat.laLines} <br>`);
      check("...and 8 in the English, which renders Petronius's verse as prose",
        sat.enQ === 8 && sat.enLines === 23 - 8, `${sat.enQ} blocks, ${sat.enLines} <br>`);
      /* §120 is INSIDE one quotation spanning six sections — it must open mid-poem. */
      check("...so the Bellum Civile is cut at its boundaries, and §120 opens on a block",
        sat.midPoem, (sat.la ? "§120 opens on prose" : ""));
      /* The crossing-quotation fault is invisible except here. */
      check("[satyricon] every tag balances in both columns",
        !sat.bal.length, JSON.stringify(sat.bal.slice(0, 6)));

      /* THE GREEK. Beta code decoded where it composes and LEFT where it does not; the Sibyl is the
         most quoted sentence in the book and is the one a reader would report. */
      check("[satyricon] §48's Sibyl is in Greek, not in beta code", sat.sibyl, "");
      check("...with no beta code left standing anywhere else",
        !sat.beta.length && sat.greek > 40, JSON.stringify(sat.beta.slice(0, 6)) + ` (${sat.greek} Greek chars)`);

      /* THE APPARATUS is dropped, so a leak makes a chapter LONGER — which no count of chapters,
         sections or words reads as a fault. */
      check("[satyricon] the Latin's apparatus criticus is not in the text",
        !sat.apparatus.length, JSON.stringify(sat.apparatus.slice(0, 6)));
      check("...and no sentinel leaked into either column", !sat.sentinel, "");
      check("[satyricon] 131 notes, every marker resolving and every note referenced",
        sat.notes === 131 && sat.markers === 131 && !sat.dead && !sat.unref,
        `${sat.notes} notes, ${sat.markers} markers, ${sat.dead} dead, ${sat.unref} unreferenced`);
      /* 147 lacunae — the book is a ruin, and the mark the edition prints for that is content. */
      check("[satyricon] the 147 lacunae are marked in the Latin", sat.gaps === 147, String(sat.gaps));
      check("[satyricon] every section clears the short-chapter guard",
        sat.shortest >= 400, String(sat.shortest));

      /* The two things a reader meets as absences, both stated on the book's own first page. */
      check("[satyricon] the front matter says which sections are left in Latin",
        /left in Latin/.test(sat.intro) && /23 to 26/.test(sat.intro), "");
      check("...and that the translator sets the verse as prose",
        /renders all of it as prose|as prose/.test(sat.intro) && /607 lines/.test(sat.intro), "");
      /* the words the OTHER copy has lost, named on the page, so a reader who has met that copy
         elsewhere knows what they are looking at */
      check("[quixote] ...and which words the Wikisource copy drops, and that nothing is merged",
        /\[or\] forty windmills/.test(dq.intro) && /never existed/.test(dq.intro), "");
    } else {
      check("[quixote] the book is on disk", false, "missing books/don-quixote.js");
    }
    /* THE AENEID — the same kind of check and for the same reason: one book on its own reader, so the
       shipped data is what stands in for a sibling diff. See aeneidChecks above for why each of these
       is here; all three faults it hunts are invisible on the page. */
    const ae = aeneidChecks();
    if (ae) {
      check("[aeneid] twelve books on each side", ae.enBooks === 12 && ae.laBooks === 12,
        `en ${ae.enBooks} la ${ae.laBooks}`);
      /* THE LINE COUNTS ARE THE ASSERTION THAT MATTERS, because they are the only thing that can see the
         mid-line lift failing: 13,336 lines of Williams, and 9,843 of Greenough — the traditional 9,896
         plus book 10's split half-line 62b, less the 54 the editor brackets as spurious. Break the lift
         and the English drops by up to 69 with every other check still reading healthy. */
      check("[aeneid] all 13,336 lines of the English are present", ae.enLines === 13336, String(ae.enLines));
      check("[aeneid] ...and all 9,843 of the Latin (9,896 + one split line − 54 bracketed)",
        ae.laLines === 9843, String(ae.laLines));
      check("[aeneid] 396 English card marks and 391 Latin",
        ae.enCards === 396 && ae.laCards === 391, `en ${ae.enCards} la ${ae.laCards}`);
      check("[aeneid] every card number ascends, with no duplicate, on both sides",
        !ae.disorder.length, JSON.stringify(ae.disorder.slice(0, 6)));
      check("[aeneid] 391 numbers carry on both sides and none is Latin-only",
        ae.shared === 391 && !ae.laOnly.length, `shared ${ae.shared}, latin-only ${JSON.stringify(ae.laOnly)}`);
      /* The five English-only cards, named: four are places Williams divides and Greenough does not, and
         2.567 is the Helen episode, whose card empties when its 22 bracketed lines go. */
      check("[aeneid] exactly five English cards draw beside an empty Latin cell",
        ae.enOnly.join(" ") === "2.13 2.567 7.45 12.672 12.728", ae.enOnly.join(" "));
      check("[aeneid] nine of the twelve books pair on every card they have", ae.exact === 9, String(ae.exact));
      /* One run-together survives and it is Perseus's own OCR — book 6 line 1171 reads "the.dead employ"
         in the source verbatim, with no tag near it. Asserted as exactly one so that a regression in the
         space rule (which would return 13) fails here, and so that the survivor cannot later be read as
         that rule having broken. */
      /* …and since the Library audit of Nov 2026 that one is an emendation (.claude/book-emend.json, "the dead
         employ"), so the count is none. */
      check("[aeneid] no words welded by a stripped tag (the source's own 'the.dead' is emended)",
        ae.welds.length === 0, JSON.stringify(ae.welds.slice(0, 5)));
      check("[aeneid] no <choice> printing both of its readings", !ae.doubled.length, JSON.stringify(ae.doubled));
    } else {
      check("[aeneid] both halves of the book are on disk", false, "missing books/virgil-aeneid*.js");
    }
    /* THE RAMAYANA — see ramayanaChecks above for why each of these is here and what it can see. */
    const ram = ramayanaChecks();
    if (ram) {
      check("[ramayana] 493 cantos shipped", ram.en === 493, String(ram.en));
      check("[ramayana] 490 of them have a Sanskrit sarga", ram.sa === 490, String(ram.sa));
      /* The three that pair with nothing are Griffith's own extra divisions, and they are asserted BY
         NAME: a fourth, or a different three, would mean one of the two measured shifts had moved. */
      check("[ramayana] exactly III.57, VI.112 and VI.113 pair with nothing",
        ram.unpaired.length === 3 && ["3.57", "6.112", "6.113"].every((k) => ram.unpaired.includes(k)),
        JSON.stringify(ram.unpaired));
      check("[ramayana] every tab carries Griffith's own name for its canto",
        !ram.unnamed.length, JSON.stringify(ram.unnamed.slice(0, 4)));
      check("[ramayana] the six káṇḍas carry 75/119/76/67/55/101 cantos",
        JSON.stringify([1, 2, 3, 4, 5, 6].map((p) => ram.parts[p] || 0)) === "[75,119,76,67,55,101]",
        JSON.stringify(ram.parts));
      /* 52,560 lines of verse in 1,825 stanzas, plus 18 runs of prose, counted the way `teiVerse`
         joins them: one <br> per line after the first, one opening <p> per block. */
      check("[ramayana] all 52,578 lines and paragraphs of the English are present",
        ram.lines === 52578, String(ram.lines));
      /* NEITHER column may carry a section marker. Griffith numbers no verses, so the canto is the row
         and bookRows pairs the two columns on their both being unnumbered; one marker appearing on one
         side would change that silently and pair by luck instead. */
      check("[ramayana] no bk-n marker on either side", ram.marks === 0, String(ram.marks));
      check("[ramayana] every footnote marker resolves", ram.dead === 0, String(ram.dead));
      /* The assertion that caught the Rigveda's dropped heading-markers: nine of Griffith's canto
         titles carry a note, and the head is dropped, so the marker has to be carried down. */
      check("[ramayana] every note is referenced", ram.unref === 0, String(ram.unref));
      check("[ramayana] Griffith's statements of what he left out are kept",
        ram.omitNotes >= 5, String(ram.omitNotes));
      /* The Sanskrit's own furniture, either of which makes a sarga LONGER if it leaks — which no
         count of sargas or of verses can see. */
      check("[ramayana] no citation header left in the Sanskrit",
        !ram.header.length, JSON.stringify(ram.header.slice(0, 6)));
      check("[ramayana] the reciter credit did not leak into the verse",
        !ram.credit.length, JSON.stringify(ram.credit.slice(0, 6)));
      check("[ramayana] the Sanskrit keeps its printed verse numerals", ram.danda > 20000, String(ram.danda));
      check("[ramayana] tag balance is clean on both columns",
        !ram.bal.length, JSON.stringify(ram.bal.slice(0, 6)));
      check("[ramayana] no canto came back short",
        ram.shortestEn >= 120 && ram.shortestSa >= 40, `en ${ram.shortestEn} sa ${ram.shortestSa}`);
      /* The front matter has to say what is missing: a reader who knows the poem will look for the
         seventh book, and being told why it is absent is the whole of the honesty here. */
      check("[ramayana] the front matter names the missing seventh book",
        /Uttara/.test(ram.intro) && /111/.test(ram.intro), String(ram.intro.length));
    } else {
      check("[ramayana] both halves of the book are on disk", false, "missing books/ramayana*.js");
    }

    /* DIODORUS — see diodorusChecks above. */
    const dd = diodorusChecks();
    if (dd) {
      check("[diodorus] the fifteen surviving books on each side, 1–5 and 11–20",
        dd.books === "1,2,3,4,5,11,12,13,14,15,16,17,18,19,20" && dd.grBooks === dd.books, dd.books + " / " + dd.grBooks);
      check("[diodorus] no chapter is marked twice in the English", dd.dupes.length === 0, dd.dupes.join(", "));
      check("[diodorus] every chapter pairs with the Greek, book by book", dd.unpaired.length === 0, dd.unpaired.join("; "));
      check("[diodorus] every footnote marker resolves", dd.dead === 0, String(dd.dead));
      check("[diodorus] every note is referenced", dd.unref === 0, String(dd.unref));
      check("[diodorus] nothing of Thayer's own (his notes, his º marks, his markup) reaches the page",
        dd.leaks.length === 0, dd.leaks.slice(0, 8).join(", "));
      check("[diodorus] the front matter says which books survive",
        /Books 1 to 5 and 11 to 20/.test(dd.intro), String(dd.intro.length));
    } else {
      check("[diodorus] both halves of the book are on disk", false, "missing books/diodorus-library*.js");
    }

    /* THE CLASSIC OF TEA — see chajingChecks above for what each of these can see. */
    const ct = chajingChecks();
    if (ct) {
      check("[classic-of-tea] ten parts shipped on each side", ct.n === 10 && ct.nz === 10, ct.n + "/" + ct.nz);
      /* The tab carries the digest's own heading for each part; the first is printed with a lower-case
         "the" on the 1935 page and is capitalised, which is the one liberty taken with a title. */
      check("[classic-of-tea] the tabs carry the digest's own titles, Part I to Part X",
        ct.titles.join("|") === ct.want.join("|"), ct.titles.join(", "));
      /* One marker per part, carrying the part's own number, in BOTH columns: neither edition numbers
         anything inside a part, and a second marker would change how bookRows pairs them. */
      check("[classic-of-tea] one pairing marker per part, numbered 1–10, in the English",
        ct.enMarks.every((m, i) => m === 'class="bk-n" data-n="' + (i + 1) + '"'), ct.enMarks.join(" ; "));
      check("[classic-of-tea] ...and the same in the Chinese",
        ct.zhMarks.every((m, i) => m === 'class="bk-n" data-n="' + (i + 1) + '"'), ct.zhMarks.join(" ; "));
      check("[classic-of-tea] the eight footnotes fall 2, 3, 0, 0, 0, 1, 2, 0, 0, 0 by part",
        ct.notesBy.join(",") === "2,3,0,0,0,1,2,0,0,0", ct.notesBy.join(","));
      check("[classic-of-tea] every footnote marker resolves", ct.dead === 0, String(ct.dead));
      check("[classic-of-tea] every note is referenced", ct.unref === 0, String(ct.unref));
      check("[classic-of-tea] every tag is closed", ct.bal.length === 0, ct.bal.join("; "));
      /* The OCR's own faults, each read off the page: gone. */
      check("[classic-of-tea] none of the OCR's faults survives", ct.damaged.length === 0, ct.damaged.join("; "));
      check("[classic-of-tea] every string the OCR had wrong is repaired", ct.missing.length === 0, ct.missing.join("; "));
      check("[classic-of-tea] it opens on the tree of the South and closes on the Tea Classic complete",
        ct.opens && ct.closes, ct.opens + "/" + ct.closes);
      check("[classic-of-tea] footnote 6 hangs after the semicolon, where the page puts it", ct.mark6, "");
      check("[classic-of-tea] the two paragraphs the print runs across a page are one each", ct.joined, "");
      check("[classic-of-tea] Part IV lists the twenty-four implements, numbered as printed", ct.lines24 === 24, String(ct.lines24));
      check("[classic-of-tea] the eleven extracts the print sets in small type are block quotations", ct.quotes === 11, String(ct.quotes));
      /* The front matter has to say what this is and is not: a reader who knows the book will look for
         the whole of it, and being told why they will not find it is the whole of the honesty here. */
      check("[classic-of-tea] the front matter says it is a condensation and names its sources",
        /condensation/.test(ct.intro) && /Ukers/.test(ct.intro) && /Yih/.test(ct.intro) && /not the text Ukers/.test(ct.intro), String(ct.intro.length));
      check("[classic-of-tea] Chinese: twenty-five headed implements in Part IV (the twenty-four, and the carrying basket)",
        ct.implements === 25, String(ct.implements));
      check("[classic-of-tea] Chinese: no wiki markup, ASCII punctuation, Latin letter or stray space left in the text",
        ct.zhStrays.length === 0, ct.zhStrays.join("; "));
      check("[classic-of-tea] Chinese: Lu Yu's small-print notes are bracketed and balanced",
        ct.zhNotes === 50 && ct.zhNotes === ct.zhNotesShut, ct.zhNotes + "/" + ct.zhNotesShut);
      check("[classic-of-tea] Chinese: opens on 茶者，南方之嘉木也 and closes on 《茶經》之始終備焉",
        ct.zhOpens && ct.zhCloses, ct.zhOpens + "/" + ct.zhCloses);
      /* The wiki shows one character (the county of 明州) as an IMAGE. It is left out and reported, never
         guessed; the day it is typed, this check should be replaced by one that expects the character. */
      check("[classic-of-tea] Chinese: the one character the wiki shows as an image is left out, not guessed",
        ct.zhMao === "明州縣", ct.zhMao);
      check("[classic-of-tea] Chinese: the rare characters the wiki wraps in a template are carried", ct.zhRare, "");
      check("[classic-of-tea] Chinese: the full text is there (about 9,300 characters)", ct.zhLen > 9000 && ct.zhLen < 9600, String(ct.zhLen));
    } else {
      check("[classic-of-tea] both halves of the book are on disk", false, "missing books/classic-of-tea*.js");
    }

    /* THE RUSSIAN PRIMARY CHRONICLE — see chronicleChecks above. */
    const rpc = chronicleChecks();
    if (rpc) {
      check("[primary-chronicle] 153 chapters: the opening, 148 entries and four appendix texts", rpc.n === 153 && rpc.heads === 148,
        rpc.n + " / " + rpc.heads);
      check("[primary-chronicle] the opening and the appendices carry the printed titles",
        rpc.first === "These Are the Narratives of Bygone Years" && rpc.appx[0] === "The Testament of Vladimir Monomakh" &&
        rpc.appx[3] === "Events of 1110–1113 from the Hypatian Text", rpc.first + " | " + rpc.appx.join(" | "));
      check("[primary-chronicle] every year head's two figures agree and the heads run in order", rpc.badHeads.length === 0,
        rpc.badHeads.join("; "));
      check("[primary-chronicle] Karski's page markers run without a gap or a step back", rpc.karski.length === 0, rpc.karski.join("; "));
      check("[primary-chronicle] seven notes, every marker resolves and every note is cited",
        rpc.notes === 7 && rpc.dead === 0 && rpc.unref === 0, rpc.notes + " notes, " + rpc.dead + " dead, " + rpc.unref + " unref");
      check("[primary-chronicle] every tag is closed", rpc.bal.length === 0, rpc.bal.join("; "));
      check("[primary-chronicle] none of the OCR's faults survives", rpc.damaged.length === 0, rpc.damaged.join("; "));
      check("[primary-chronicle] every string the OCR had wrong is repaired", rpc.missing.length === 0, rpc.missing.join("; "));
      check("[primary-chronicle] the front matter names the translator, the repairs and what is left out",
        /Cross/.test(rpc.intro) && /misprints/.test(rpc.intro) && /not included/.test(rpc.intro), String(rpc.intro.length));
    } else {
      check("[primary-chronicle] the book is on disk", false, "missing books/russian-primary-chronicle.js");
    }

    /* THE CHRONICLE OF NOVGOROD — see novgorodChecks above. */
    const nov = novgorodChecks();
    if (nov) {
      check("[novgorod-chronicle] ten spans of years and the Appendix", nov.n === 11 && nov.titles[0] === "1016–1149" &&
        nov.titles[9] === "1471" && /^Appendix/.test(nov.titles[10]), nov.titles.join(", "));
      check("[novgorod-chronicle] the year heads run in order, the printed repeats aside", nov.heads > 420 && nov.order.length === 0,
        nov.heads + " heads; " + nov.order.join("; "));
      check("[novgorod-chronicle] 663 notes, every marker resolves and every note is cited",
        nov.notes === 663 && nov.dead === 0 && nov.unref === 0, nov.notes + " notes, " + nov.dead + " dead, " + nov.unref + " unref");
      check("[novgorod-chronicle] every tag is closed", nov.bal.length === 0, nov.bal.join("; "));
      check("[novgorod-chronicle] none of the OCR's faults survives", nov.damaged.length === 0, nov.damaged.join("; "));
      check("[novgorod-chronicle] every string the OCR had wrong is repaired", nov.missing.length === 0, nov.missing.join("; "));
      check("[novgorod-chronicle] the front matter names Shakhmatov, the misprint and what is left out",
        /Shakhmatov/.test(nov.intro) && /7708/.test(nov.intro) && /not included/.test(nov.intro), String(nov.intro.length));
    } else {
      check("[novgorod-chronicle] the book is on disk", false, "missing books/novgorod-chronicle.js");
    }

    /* STRABO'S GEOGRAPHY — see straboChecks above for what each of these can see. */
    const st = straboChecks();
    if (st) {
      check("[strabo-geography] seventeen books on each side", st.n === 17 && st.ng === 17, st.n + "/" + st.ng);
      check("[strabo-geography] 1,573 sections in the English and 1,580 in the Greek",
        st.secEn === 1573 && st.secGr === 1580, st.secEn + "/" + st.secGr);
      check("[strabo-geography] every marker carries a data-n key, rising within its book",
        st.nokey === 0 && st.disorder.length === 0, st.nokey + " unkeyed; " + st.disorder.join(","));
      check("[strabo-geography] every English section has its Greek", st.enOnly.length === 0, st.enOnly.slice(0, 8).join(", "));
      check("[strabo-geography] every footnote marker resolves and every note is referenced",
        st.dead === 0 && st.unref === 0, st.dead + " dead / " + st.unref + " unreferenced");
      check("[strabo-geography] no quotation set twice beyond the ten interrupted ones", st.qq <= 10, String(st.qq));
      check("[strabo-geography] paragraphs balance", st.bal.length === 0, st.bal.join("; "));
      check("[strabo-geography] the front matter names both translators and the lost end of book 7",
        /Hamilton/.test(st.intro) && /Falconer/.test(st.intro) && /book 7 is lost/.test(st.intro), String(st.intro.length));
    } else {
      check("[strabo-geography] both halves of the book are on disk", false, "missing books/strabo-geography*.js");
    }

    /* THE MAXIMS OF PTAHHOTEP — see ptahhotepChecks above for what each of these can see. */
    const pt = ptahhotepChecks();
    if (pt) {
      check("[ptahhotep] 47 sections shipped", pt.n === 47, String(pt.n));
      /* The key run, asserted WHOLE and in order. It is what stands in for a short-chapter guard
         this book cannot have, and the marks are letters and numbers interleaved — a reader written
         for either alone loses one end of the poem with every other figure still reading healthy. */
      /* The tab carries the translator's own citation form, not the word again — see `titleOf` in
         the importer for the two-numbers-under-one-word fault that reading the page turned up. */
      check("[ptahhotep] the tabs run § A, § B, § 1–37, § C, § 38–43, § D",
        pt.titles.join("|") === pt.want.join("|"),
        pt.titles.slice(0, 4).join(", ") + " … " + pt.titles.slice(-3).join(", "));
      /* The volume holds three works and an introduction whose own heading is the WORDS of this
         one's title, so a slice made on the heading takes the essay about the poem instead. */
      check("[ptahhotep] it opens on the poem and not on the essay about it", pt.isPoem, "");
      check("[ptahhotep] ...with the work's own title line before the first mark", pt.incipit, "");
      check("[ptahhotep] ...and closes on the vizier counting his years", pt.closes, "");
      check("[ptahhotep] neither of the volume's other two works leaked in", pt.ke === 0, String(pt.ke));
      /* Gunn's own bracketed stand-in, left exactly as he left it rather than quietly closed up.
         It is also why the shortest chapter is 28 characters and the guard is nearly inert. */
      check("[ptahhotep] the one section Gunn would not translate is kept as he printed it",
        pt.omission, "");
      check("[ptahhotep] no bk-n marker anywhere", pt.marks === 0, String(pt.marks));
      check("[ptahhotep] all 22 notes shipped", pt.notes === 22, String(pt.notes));
      check("[ptahhotep] every footnote marker resolves", pt.dead === 0, String(pt.dead));
      check("[ptahhotep] every note is referenced", pt.unref === 0, String(pt.unref));
      /* Both survive stripTags as prose and make a section LONGER, which no count can see. */
      check("[ptahhotep] no printed page number left in the text", pt.braces === 0, String(pt.braces));
      check("[ptahhotep] no transcriber's link left in the text", pt.links === 0, String(pt.links));
      check("[ptahhotep] tag balance is clean", !pt.bal.length, JSON.stringify(pt.bal.slice(0, 3)));
      check("[ptahhotep] the front matter says why there is no Egyptian column",
        /papyrus/i.test(pt.intro) && /Ke'gemni/.test(pt.intro), String(pt.intro.length));
    } else {
      check("[ptahhotep] the book is on disk", false, "missing books/ptahhotep.js");
    }

    /* ROMANCE OF THE THREE KINGDOMS — see threeKingdomsChecks above for what each of these can see. */
    const tk = threeKingdomsChecks();
    if (tk) {
      check("[three-kingdoms] 120 chapters in the English", tk.en === 120, String(tk.en));
      check("[three-kingdoms] 120 chapters in the Chinese", tk.zh === 120, String(tk.zh));
      check("[three-kingdoms] ...numbered 1 to 120 in order",
        tk.seq === Array.from({ length: 120 }, (_, i) => i + 1).join(","), tk.seq.slice(0, 40));
      /* One marker a side per chapter is the whole pairing: neither edition numbers anything inside
         a chapter, so this is what makes a hundred and twenty rows rather than one block. */
      check("[three-kingdoms] exactly one section marker per English chapter",
        tk.marksEn.every((m) => m === 1), JSON.stringify(tk.marksEn.filter((m) => m !== 1)));
      check("[three-kingdoms] ...and one per Chinese chapter",
        tk.marksZh.every((m) => m === 1), JSON.stringify(tk.marksZh.filter((m) => m !== 1)));
      check("[three-kingdoms] every chapter pairs", tk.paired === 120, String(tk.paired));
      /* The titles are read off each chapter's own printed head — the contents pages set them in
         capitals and drop the accents — and the reader has to handle both the shape that puts the
         number and the title in two centred blocks and the two chapters that put both in one. A
         regression falls back to "Chapter 14" without throwing. */
      check("[three-kingdoms] every chapter carries its own printed title",
        tk.blank === 0 && tk.generic === 0, tk.blank + " blank, " + tk.generic + " generic");
      check("[three-kingdoms] ...and all 120 are distinct", tk.distinct === 120, String(tk.distinct));
      /* Each leak below survives the tag strip as prose and makes a chapter LONGER, so no count of
         chapters, words or markers can see any of them. */
      check("[three-kingdoms] no printed head, boundary mark or stylesheet left in the English",
        !tk.enLeak.length, JSON.stringify(tk.enLeak.slice(0, 5)));
      check("[three-kingdoms] no wiki navigation or licence banner left in the Chinese",
        !tk.zhLeak.length, JSON.stringify(tk.zhLeak.slice(0, 5)));
      check("[three-kingdoms] tag balance is clean on both columns",
        !tk.bal.length, JSON.stringify(tk.bal.slice(0, 3)));
      check("[three-kingdoms] all 16 notes shipped", tk.notes === 16, String(tk.notes));
      check("[three-kingdoms] every footnote marker resolves", tk.dead === 0, String(tk.dead));
      check("[three-kingdoms] every note is referenced", tk.unref === 0, String(tk.unref));
      check("[three-kingdoms] the two volumes are the book's parts", tk.parts === "1,2", tk.parts);
      /* The novel quotes poems constantly, and they are the one thing that must not read as prose:
         set as a nested definition list in the Chinese and inside three nested divs in the English,
         either of which the tag stripper would unwrap into a run-on paragraph. */
      check("[three-kingdoms] the quoted verse is set as verse in both columns",
        tk.verseEn > 300 && tk.verseZh > 300, tk.verseEn + " / " + tk.verseZh);
      check("[three-kingdoms] no chapter came back short",
        tk.shortEn > 5000 && tk.shortZh > 1500, tk.shortEn + " / " + tk.shortZh);
      /* Both columns are the Maos' recension of 1679 rather than the 1522 text, which is what makes
         the pairing possible at all — and the plainest evidence of it is on the first page, since
         the sentence about division and union and the poem above it are both their additions. */
      check("[three-kingdoms] chapter 1 opens on the Maos' own sentence about division and union",
        tk.divide, "");
      check("[three-kingdoms] ...and the Chinese carries their added poem above it", tk.yangshen, "");
    } else {
      check("[three-kingdoms] both columns are on disk", false, "missing books/three-kingdoms*.js");
    }

    /* THE CONSOLATION OF PHILOSOPHY — see boethiusChecks above for what each of these can see. */
    const bo = boethiusChecks();
    if (bo) {
      check("[boethius] five books in the English", bo.en === 5, String(bo.en));
      check("[boethius] ...and five in the Latin", bo.la === 5, String(bo.la));
      /* The shape of each book is the whole of the pairing: the sections are matched on their
         POSITION, neither edition printing a compound citation, so a book short of a section pairs
         everything after it against the wrong passage with both columns complete and every count
         reading healthy. */
      check("[boethius] the five books hold 13, 16, 24, 14 and 11 sections, and the Latin agrees",
        bo.shape === "13/13 16/16 24/24 14/14 11/11", bo.shape);
      check("[boethius] ...numbered 0 then 1..N in the English and 1..N in the Latin",
        !bo.seqBad.length, JSON.stringify(bo.seqBad));
      check("[boethius] all 78 sections pair", bo.paired === 78, String(bo.paired));
      /* Five rows are English only and that is the right figure, not a gap: each book opens on
         James's own summary of its argument, which the Latin has no counterpart for. It is numbered
         0 so that it draws a row of its own — folded into the first numbered row, as the shelf's
         rule would otherwise do, a quarter-page of English faces the opening of the Latin poem and
         reads as a translation of it. */
      check("[boethius] ...and only the five book summaries stand alone",
        bo.enOnly === 5 && bo.laOnly === 0, bo.enOnly + " / " + bo.laOnly);
      check("[boethius] every book prints its summary", bo.summaries === 5, String(bo.summaries));
      check("[boethius] ...and the summary carries the translator's own citations", bo.summaryCites, "");
      /* 39 poems and 39 prose chapters, and only the first book opens on a poem — which is what
         makes the alternation derivable on the Latin side, where the two are told apart by nothing
         but the setting. */
      check("[boethius] 39 songs and 39 chapters, marked in the translator's own words",
        bo.songs === 39 && bo.chaps === 39, bo.songs + " / " + bo.chaps);
      check("[boethius] only the first book opens on a poem", bo.firstKind === "mpppp", bo.firstKind);
      /* Each of these survives the tag strip as prose and makes a chapter LONGER, so no count of
         books, sections or markers can see any of them. */
      check("[boethius] no page anchor, note caption or poem container left in the English",
        !bo.enLeak.length, JSON.stringify(bo.enLeak));
      check("[boethius] no book head, boundary mark or other work left in the Latin",
        !bo.laLeak.length, JSON.stringify(bo.laLeak));
      check("[boethius] tag balance is clean on both columns",
        !bo.bal.length, JSON.stringify(bo.bal.slice(0, 3)));
      check("[boethius] all 19 notes shipped", bo.notes === 19, String(bo.notes));
      check("[boethius] every footnote marker resolves", bo.dead === 0, String(bo.dead));
      check("[boethius] every note is referenced", bo.unref === 0, String(bo.unref));
      check("[boethius] the Latin carries no note fold", bo.laNotes === 0, String(bo.laNotes));
      /* The book alternates prose and verse and the verse is the half that must not read as prose:
         set as nested divs of spans in the English and as one <br>-separated paragraph in the Latin,
         either of which the tag stripper would flatten. Three English poems and six Latin metres are
         printed across a page break and would otherwise show a stanza division the edition has not
         got, so the counts are exact rather than merely positive. */
      check("[boethius] the verse is set as verse in both columns, one block per poem",
        bo.verseLa === 39 && bo.verseEn === 49, bo.verseEn + " / " + bo.verseLa);
      check("[boethius] the Latin's 39 metres come to 896 lines", bo.lines === 896, String(bo.lines));
      check("[boethius] every book carries its own printed title",
        bo.blankTitles === 0 && bo.distinct === 5, bo.blankTitles + " blank, " + bo.distinct + " distinct");
      check("[boethius] no book came back short",
        bo.shortEn > 20000 && bo.shortLa > 20000, bo.shortEn + " / " + bo.shortLa);
      check("[boethius] the work opens on its poem in both columns", bo.opens, "");
      check("[boethius] ...and the prose beneath it", bo.prose1, "");
      check("[boethius] the great hymn is at the centre of Book III", bo.hymn, "");
      check("[boethius] ...and the last sentence of the work is present in both", bo.ends, "");
      /* Boethius writes a little Greek into his Latin. A letter NAME is a closed encoding and is
         decoded; a romanised WORD is not and is left exactly as printed, so both counts are
         asserted — decoding all of it would be inventing Greek, and decoding none of it would leave
         the two letters on Philosophy's gown as the words PI and THETA. */
      check("[boethius] the two Greek letters on Philosophy's gown are decoded in both columns",
        bo.gown && bo.realGreekLa === 2, bo.realGreekLa + " Greek characters in the Latin");
      check("[boethius] ...and the romanised quotations are left as the edition prints them",
        bo.greekLa === 12 && bo.greekEn === 0, bo.greekLa + " left in the Latin, " + bo.greekEn + " in the English");
    } else {
      check("[boethius] both columns are on disk", false, "missing books/boethius-consolation*.js");
    }

    /* THE ECCLESIASTICAL HISTORY — see bedeChecks above for what each of these can see. */
    const bd = bedeChecks();
    if (bd) {
      check("[bede] five books on each side", bd.books === 5 && bd.laBooks === 5,
        bd.books + " / " + bd.laBooks);
      /* 34/20/30/32/24 is the standard division and both columns had to agree on it before a word
         was imported. A mark that stops being recognised folds its chapter into the one before it,
         which shortens nothing visibly and would pair 139 of 140 with no other symptom. */
      check("[bede] 140 chapters a side, in the 34/20/30/32/24 the edition states",
        bd.secs === 140 && bd.laSecs === 140 && bd.shapeOK,
        bd.secs + " / " + bd.laSecs + "  EN " + JSON.stringify(bd.shape) + " LA " + JSON.stringify(bd.laShape));
      check("[bede] ...numbered a clean 1..N in every book on both sides",
        !bd.seqBad.length, JSON.stringify(bd.seqBad));
      /* The pairing is the whole point of the second column, and it is exact by MEASUREMENT rather
         than by construction, so it is the thing most worth watching. */
      check("[bede] ...and the two columns' chapter lists are identical, book for book",
        !bd.differ.length, JSON.stringify(bd.differ));
      /* Bede's letter to King Ceolwulf, unnumbered on both sides, which is what makes it a row of
         its own rather than something folded into chapter 1. */
      check("[bede] Bede's preface to Ceolwulf opens Book I on both sides, unnumbered",
        bd.prefaceEn && bd.prefaceLa && bd.lead > 3000 && bd.laLead > 3000,
        bd.lead + " / " + bd.laLead + " chars before the first marker");
      /* The apparatus is why this translation was chosen over the other free one, which carries
         none — so its integrity is the assertion that justifies the choice. */
      check("[bede] Sellar's 1,050 notes, every marker resolving and every note referenced",
        bd.notes === 1050 && bd.markers === 1050 && !bd.drops && !bd.orphans,
        bd.notes + " notes, " + bd.markers + " markers, " + bd.drops + " past the end, " + bd.orphans + " unreferenced");
      /* Four headings carry a footnote marker. Flattened to text they leave a bare figure in a title
         with its note in a fold nothing points at — the Consolation's finding, and invisible to
         every count: the chapter is complete and the numbering right either way. */
      check("[bede] every chapter carries Bede's own heading, and the four notes hung on one are carried",
        bd.titles === 140 && bd.headMarks === 4 && !bd.bareNum.length,
        bd.titles + " titles, " + bd.headMarks + " markers in one, bare figures in " + JSON.stringify(bd.bareNum));
      check("[bede] no transcriber's furniture in either column",
        !bd.leak.length && !bd.laLeak.length, JSON.stringify(bd.leak) + " / " + JSON.stringify(bd.laLeak));
      check("[bede] tags balance in every book, both columns", !bd.bal.length, JSON.stringify(bd.bal));
      /* The sentence Bede is quoted for, and the display quotations the papal letters are set in —
         Sellar sets his verse as prose, so a quotation is what carries them. */
      check("[bede] the sparrow flies through the hall, with the ealdormen and thegns in it",
        bd.sparrow, "");
      check("[bede] ...and the letters are set as display quotations", bd.letters >= 5, String(bd.letters));
      check("[bede] the Latin opens on Brittania and closes in the year 731",
        bd.laOpens && bd.laCloses, "");
      /* WHOSE LATIN IT IS. The transcription names Migne and does not print what Migne prints: it
         sets consonantal v as u throughout, which is what identifies the text and what a shelf
         quietly acquiring a different edition would lose. Counted in both directions. */
      check("[bede] the Latin is the u-orthography text its header does not describe",
        bd.u.uero > 80 && bd.u.uita > 40 && bd.u.ciuitate > 20 &&
        bd.v.vero < 5 && bd.v.vita < 5 && bd.v.civitate < 5,
        JSON.stringify(bd.u) + " against " + JSON.stringify(bd.v));
      /* Not Bede's, and a tab reading Book VI over it would say the wrong thing. */
      check("[bede] the later hand's continuation is not shelved as a sixth book", bd.noContinuation, "");
    } else {
      check("[bede] both columns are on disk", false, "missing books/bede-history*.js");
    }

    /* THE TRAVELS OF MARCO POLO — see poloChecks above for what each of these can see. */
    const mp = poloChecks();
    if (mp) {
      check("[polo] 235 chapters, numbered 1..N", mp.chapters === 235 && !mp.seq.length,
        mp.chapters + JSON.stringify(mp.seq));
      /* The prologue and the four books, in the lengths Yule's own contents pages state. A chapter
         folded into its neighbour shortens nothing a reader would notice on a bar of 235 tabs. */
      check("[polo] 18/61/82/40/34 — the Prologue and Books First to Fourth",
        mp.shape.join() === [18, 61, 82, 40, 34].join(), JSON.stringify(mp.shape));
      /* The tab IS the citation, this book having no facing column to pair on: "II 76", not
         "Chapter 158". A title that stops opening on one leaves a bar nobody can navigate. */
      check("[polo] every tab opens on the citation the book is cited by",
        !mp.titles.length, JSON.stringify(mp.titles.slice(0, 4)));
      /* One column by DESIGN — the Aesop/Malory/Satyricon case, and here it is a decision rather
         than an absence: Yule's English is an eclectic composite of three texts and states no
         chapter number of the Franco-Italian, so a marker here would pair on nothing. */
      check("[polo] no section markers, there being no facing original to pair on",
        mp.bkn === 0, String(mp.bkn));
      /* The apparatus is why this edition was taken, and it is five times Malory's. One note is
         cited twice, which is the Seneca rule working rather than a fault. */
      check("[polo] 788 notes, every marker resolving and every note referenced",
        mp.notes === 788 && mp.markers === 789 && !mp.drops && !mp.orphans && mp.repeats === 1,
        mp.notes + " notes, " + mp.markers + " markers, " + mp.drops + " past the end, " +
        mp.orphans + " unreferenced, " + mp.repeats + " cited twice");
      check("[polo] tags balance in every chapter, text and notes alike",
        !mp.bal.length, JSON.stringify(mp.bal.slice(0, 4)));
      check("[polo] no transcriber's furniture and no undecoded entity",
        !mp.leak.length && !mp.ent.length, JSON.stringify(mp.leak) + " / " + JSON.stringify(mp.ent));
      /* Yule's three marks. Each says whose words the reader is looking at, and each would be tidied
         away in silence — a mark that stops being recognised looks exactly like one that was never
         there, which is why all three are counted rather than merely spot-checked. */
      check("[polo] Yule's ⚜ on the seventeen chapters of Book Fourth he gives in gist",
        mp.gist === 17, String(mp.gist));
      check("[polo] ...his brackets round what he takes from Ramusio", mp.ram > 120, String(mp.ram));
      check("[polo] ...and Cordier's —H. C., on 348 of the 788 notes",
        mp.cordier === 570 && mp.cordierNotes === 348, mp.cordier + " signatures on " + mp.cordierNotes + " notes");
      /* The verse is all inside the note fold, so it is cut off before the chapter pass ever runs —
         it went missing twice on the way in, once to a figure rule and once to that ordering. */
      check("[polo] the notes' verse survives as display quotations", mp.verse > 120, String(mp.verse));
      check("[polo] the Greek in the notes is Greek", mp.greek > 500, String(mp.greek));
      check("[polo] opens on Baldwin reigning at Constantinople and closes on Messer Marco",
        mp.opens && mp.closes, mp.opens + " / " + mp.closes);
      /* The two things a reader opens this book for, one in each half — either would go in silence
         if a chapter were dropped out of the middle. */
      check("[polo] the paper money of Cathay and the black stones that burn are both in it",
        mp.paper && mp.coal, mp.paper + " / " + mp.coal);
    } else {
      check("[polo] the book is on disk", false, "missing books/marco-polo.js");
    }

    /* LE MORTE D'ARTHUR — see malloryChecks above for what each of these can see. */
    const ml = malloryChecks();
    if (ml) {
      check("[malory] twenty-one books", ml.books === 21, String(ml.books));
      /* The count is Caxton's own and was MEASURED against two independent transcriptions before it
         was believed — four of the books end one chapter short of the figure usually quoted, which
         looks exactly like four untranscribed pages and is not. A book short of a chapter here is
         invisible to everything else: the run still reads 1..N and the prose is still continuous. */
      check("[malory] 503 of Caxton's chapters, and each book holds the number it should",
        ml.secs === 503 && !ml.shapeBad.length, ml.secs + "  " + (ml.shapeBad.join("; ") || ml.shape));
      check("[malory] ...numbered a clean 1..N in every book", !ml.seqBad.length, JSON.stringify(ml.seqBad));
      /* Caxton's rubric on every one of them. Nothing else in this suite would notice its absence —
         the chapter would be complete, the numbering right, and the head a bare figure. */
      check("[malory] every chapter carries Caxton's own rubric beside its number",
        ml.rubrics === 503, String(ml.rubrics));
      check("[malory] ...including the one the edition sets as a centred block instead", ml.oddRubric, "");
      /* Caxton's preface stands BEFORE the first numbered chapter of Book I and claims no number: it
         introduces the whole work, and nobody cites it as Malory I.0. */
      check("[malory] Caxton's preface opens Book I, unnumbered",
        ml.prefaceHere && ml.lead.length > 3000, ml.lead.length + " chars before the first marker");
      check("[malory] Book I then opens on Uther Pendragon", ml.opensOnUther, "");
      check("[malory] Book XXI closes on Malory's epilogue and Caxton's colophon",
        ml.epilogue && ml.colophon, "");
      /* The 27 notes on this transcription are a Wikisource contributor's collation against the
         Winchester manuscript, not the edition's — so the book renders with no note fold at all, and
         no marker is left pointing at one. Both halves, since they fail in opposite directions. */
      check("[malory] no transcriber's apparatus reaches the page",
        ml.notes === 0 && ml.markers === 0, ml.notes + " notes, " + ml.markers + " markers");
      check("[malory] no wiki furniture in the prose", !ml.leak.length, JSON.stringify(ml.leak));
      check("[malory] tags balance in every book", !ml.bal.length, JSON.stringify(ml.bal));
      /* WHICH TEXT IT IS. The other free English copy differs about a thousand times and always the
         same way, so these eight readings are a fingerprint: every one is zero in that copy and
         non-zero here, counted in both before it was used. A shelf that quietly acquired that
         transcription instead would pass every other check above. */
      check("[malory] the text is the one that keeps Malory's own forms",
        Object.values(ml.kept).every((n) => n > 0) && ml.kept.alit > 50, JSON.stringify(ml.kept));
    } else {
      check("[malory] the book is on disk", false, "missing books/morte-darthur.js");
    }
    /* The glossary, linked through the prose. Letter 3 deliberately is NOT the chapter to look at —
       it is about friendship and contains no glossary term at all, and an assertion pointed there
       passes or fails on nothing. Letter 9 names the Greeks, which the glossary has. */
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "9"); t.click(); });
    await page.waitForTimeout(600);
    const g = await page.evaluate(() => ({
      links: [...document.querySelectorAll(".bk-prose .ttip")].map((el) => ({ k: el.dataset.k, s: el.textContent.trim() })),
    }));
    check("the glossary is linked through the prose", g.links.length > 0, JSON.stringify(g.links));

    // a gloss link opens the popup it promises
    if (g.links.length) {
      await page.evaluate(() => document.querySelector(".bk-prose .ttip").click());
      await page.waitForTimeout(450);
      const popped = await page.evaluate(() => document.querySelectorAll(".gloss-win").length);
      check("...and one opens its glossary popup", popped > 0, String(popped));
      await page.evaluate(() => document.querySelectorAll(".gloss-win .gloss-close, .gloss-win [data-close]").forEach((b) => b.click()));
    }

    /* The proper-noun rule, and it is the assertion most worth having: Folio's glossary is a glossary of
       PREHISTORY, and run unrestricted over Roman philosophy it links `genus` (a logical category to a
       Stoic), `epoch`, `iron` and `bronze` to taxonomy, geology and the ages of the world. Those links
       look perfectly normal on the page — a glossary term, styled like every other — while telling the
       reader something untrue about the sentence they are reading. Nothing throws. So: walk the WHOLE
       book and assert no lowercase surface was ever linked.

       Reduced motion is turned on for the walk, and it is not incidental: a chapter change is a slide now
       (slideChapter), so the new chapter is not painted until the swap at the midpoint, and a loop clicking
       125 tabs a hundredth of a second apart would measure the FIRST chapter 125 times over — which reads
       as a book with almost nothing linked in it rather than as a test outrunning an animation. This sweep
       is about what the prose links, so the honest fix is to take the motion out rather than to wait it
       out three books deep. */
    await page.emulateMedia({ reducedMotion: "reduce" });
    const sweep = await page.evaluate(async () => {
      const bad = [], seen = {};
      for (const t of [...document.querySelectorAll(".bk-tab")]) {
        t.click();
        await new Promise((r) => setTimeout(r, 10));
        document.querySelectorAll(".bk-prose .ttip").forEach((el) => {
          const s = (el.textContent || "").trim();
          seen[el.dataset.k] = (seen[el.dataset.k] || 0) + 1;
          if (s && s[0] === s[0].toLowerCase()) bad.push(el.dataset.k + ":" + s);
        });
      }
      return { bad, keys: Object.keys(seen) };
    });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    check("no common noun is linked anywhere in the book", sweep.bad.length === 0, sweep.bad.slice(0, 6).join(", "));
    check("...while the proper nouns still are", sweep.keys.length >= 5, sweep.keys.join(","));
    check("...and the four that mean something else in Seneca are gone",
      !["Genus", "Geological_epoch", "Iron", "Bronze"].some((k) => sweep.keys.includes(k)), sweep.keys.join(","));
    await page.close();
  }

  /* ================= 4. the reader's place ================= */
  console.log("\n4. Where the reader left off — across a reload, not just a re-render");
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/" + bookHref, { waitUntil: "load" });
    await page.waitForTimeout(2500);

    // move to a chapter well into the book and scroll a good way down it
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "12"); t.click(); });
    await page.waitForTimeout(500);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight * 0.45, behavior: "auto" }));
    await page.waitForTimeout(900);

    const saved = await page.evaluate(() => {
      const S = JSON.parse(localStorage.getItem("folio_v1"));
      return S.reading && S.reading["seneca-letters"];
    });
    check("the place is recorded", !!saved, JSON.stringify(saved));
    check("...as a chapter NUMBER, not an index", saved && saved.ch === 12, JSON.stringify(saved));
    check("...and a FRACTION, so it survives a resize or a text-size change",
      saved && typeof saved.y === "number" && saved.y > 0 && saved.y <= 1, JSON.stringify(saved));

    // a real reload — the case that matters, and the one a re-render does not prove
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(2600);
    const back = await page.evaluate(() => ({
      on: [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","),
      head: (document.querySelector(".bk-ch-n") || {}).textContent || "",
      y: window.scrollY,
    }));
    check("a reload comes back on the same chapter", back.on === "12", JSON.stringify(back));
    check("...saying so in the chapter head", /12/.test(back.head), back.head);
    check("...scrolled back down to the place, not to the top", back.y > 200, String(back.y));

    // …and choosing a different chapter starts it at the top rather than mid-paragraph
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "5"); t.click(); });
    await page.waitForTimeout(800);
    const fresh = await page.evaluate(() => ({
      on: [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","),
      y: window.scrollY,
    }));
    check("a deliberate move to another chapter starts it at the top", fresh.on === "5" && fresh.y < 120, JSON.stringify(fresh));
    await page.close();
  }

  /* ================= 5. navigation ================= */
  console.log("\n5. Stepping, contents, and the phone");
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/" + bookHref, { waitUntil: "load" });
    await page.waitForTimeout(2500);
    // the first chapter is the front matter now, so that is where Previous runs out — the arrows step
    // through it like any other chapter rather than treating it as a panel beside the book
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "0"); t.click(); });
    await page.waitForTimeout(500);

    const first = await page.evaluate(() => ({
      prevDisabled: document.querySelector("#bkPrev").disabled,
      nextDisabled: document.querySelector("#bkNext").disabled,
    }));
    check("on the first chapter, Previous is disabled and Next is not",
      first.prevDisabled && !first.nextDisabled, JSON.stringify(first));

    await page.evaluate(() => document.querySelector("#bkNext").click());
    await page.waitForTimeout(500);
    check("Next steps from the front matter into the first letter",
      (await page.evaluate(() => [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","))) === "1");

    await page.evaluate(() => document.querySelector("#bkNext").click());
    await page.waitForTimeout(500);
    const stepped = await page.evaluate(() => [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","));
    check("Next steps one chapter on", stepped === "2", stepped);

    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(500);
    const keyed = await page.evaluate(() => [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","));
    check("→ steps too, as it does on any reader", keyed === "3", keyed);

    // contents
    const toc = await page.evaluate(() => {
      const before = document.querySelector("#bkTocPanel").hidden;
      document.querySelector("#bkToc").click();
      const p = document.querySelector("#bkTocPanel");
      return { before, after: p.hidden, items: p.querySelectorAll(".bk-toc-item").length, parts: p.querySelectorAll(".bk-toc-part").length };
    });
    check("Contents starts closed and opens", toc.before && !toc.after, JSON.stringify(toc));
    check("...listing every chapter", toc.items >= 60, String(toc.items));
    check("...grouped by the volume the edition itself divides it into", toc.parts >= 1, String(toc.parts));

    /* The panel TRAVELS WITH THE BAR (Aug 2026, on a bug report). The bar is sticky and the panel used to
       sit below it in the flow, so opening it a few screens into a chapter drew the contents back at the
       top of the DOCUMENT — off screen, nowhere near the button just pressed. Nothing throws when that
       happens and the panel is still perfectly correct in the DOM, which is why it is asserted here: the
       panel must open under the bar wherever the reader has scrolled to, and be on screen when it does. */
    await page.evaluate(() => { document.querySelector("#bkTocPanel").hidden = true; window.scrollTo(0, 2400); });
    await page.waitForTimeout(400);
    const tocDeep = await page.evaluate(() => {
      document.querySelector("#bkToc").click();
      const p = document.querySelector("#bkTocPanel").getBoundingClientRect();
      const bar = document.querySelector(".bk-bar").getBoundingClientRect();
      return {
        y: Math.round(window.scrollY),
        gap: Math.round(p.top - bar.bottom),          // hangs off the bar's own bottom edge
        onScreen: p.top >= 0 && p.top < window.innerHeight,
        fits: p.height <= window.innerHeight - bar.bottom + 1,
      };
    });
    check("...opening under the bar however far the reader has scrolled",
      tocDeep.y > 1000 && tocDeep.gap >= 0 && tocDeep.gap <= 14 && tocDeep.onScreen, JSON.stringify(tocDeep));
    check("...and fitting in what is left of the screen below it", tocDeep.fits, JSON.stringify(tocDeep));
    await page.evaluate(() => { window.scrollTo(0, 0); });
    await page.waitForTimeout(300);

    await page.evaluate(() => { [...document.querySelectorAll(".bk-toc-item")].find((t) => t.dataset.ch === "40").click(); });
    await page.waitForTimeout(600);
    const jumped = await page.evaluate(() => ({
      on: [...document.querySelectorAll(".bk-tab.on")].map((t) => t.dataset.ch).join(","),
      tocShut: document.querySelector("#bkTocPanel").hidden,
    }));
    check("a contents entry jumps to its chapter and closes the list", jumped.on === "40" && jumped.tocShut, JSON.stringify(jumped));

    // back to the shelf
    await page.evaluate(() => document.querySelector("#bkBack").click());
    await page.waitForTimeout(600);
    // this page is 1280 wide, so the shelf it returns to is the Reading room's rows
    const backToShelf = await page.evaluate(() => ({ hash: location.hash, tiles: document.querySelectorAll(".book-tile, .lr-row").length }));
    check("the back link returns to the shelf", /library/.test(backToShelf.hash) && backToShelf.tiles > 0, JSON.stringify(backToShelf));

    const resumed = await page.evaluate(() => (document.querySelector('.bk-tile-resume, .lr-row[data-book="seneca-letters"] .lb-st-on') || {}).textContent || "");
    check("...and the tile now says where the reader got to", /letter\s+40/i.test(resumed), resumed);
    await page.close();
  }

  {
    const page = await browser.newPage({ viewport: PHONE });
    await watch(page);
    await page.goto(base + "#book/" + bookHref, { waitUntil: "load" });
    await page.waitForTimeout(2600);
    const ph = await page.evaluate(() => {
      const bar = document.querySelector(".bk-bar").getBoundingClientRect();
      const prose = document.querySelector(".bk-prose").getBoundingClientRect();
      const doc = document.documentElement;
      return {
        barW: Math.round(bar.width), vw: window.innerWidth,
        proseW: Math.round(prose.width),
        overflow: doc.scrollWidth > doc.clientWidth + 1,
        titleShown: getComputedStyle(document.querySelector(".bk-tab-t")).display,
        libTab: !!document.querySelector('.tabbar .tab[data-route="library"]'),
        labels: [...document.querySelectorAll(".tabbar .tab")].filter((t) => t.checkVisibility())
          .map((t) => { const l = t.querySelector(".tab-label"); return { w: Math.round(l.getBoundingClientRect().width), need: l.scrollWidth }; }),
      };
    });
    check("[phone] the book page never scrolls sideways", !ph.overflow);
    check("[phone] the chapter bar fits the screen", ph.barW <= ph.vw, JSON.stringify({ bar: ph.barW, vw: ph.vw }));
    check("[phone] chapter titles give way to their numbers", ph.titleShown === "none", ph.titleShown);
    check("[phone] the Library is reachable from the tab bar", ph.libTab);
    check("[phone] ...and no tab label is clipped by the extra cell",
      ph.labels.every((l) => l.w >= l.need - 1), JSON.stringify(ph.labels));
    await page.close();
  }

  /* ================= 6. the original beside the translation =================
     Almost everything here fails SILENTLY, which is why it is worth the assertions. A second column
     that never appears looks like a book with no original; a column paired one section out looks like
     a bilingual page and is worse than not having one, because a reader trusts it; and a tap gesture
     that fires on a glossary link takes the language away instead of opening the term. */
  console.log("\n6. The original beside the translation");
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/" + bookHref, { waitUntil: "load" });
    await page.waitForTimeout(2500);

    // THE LAZINESS: the original is its own file and must not ride in with the translation
    check("the original is not fetched until it is asked for",
      !asked.some((u) => /\.la\.js$/.test(u)), asked.filter((u) => /\.la\.js$/.test(u)).join(","));
    check("...and there is a control to ask for it", !!(await page.$("#bkLang")));

    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "9"); t.click(); });
    await page.waitForTimeout(500);
    check("a chapter reads as one column until then", (await page.$$(".bk-row")).length === 0);

    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);
    check("asking for it fetches it", asked.some((u) => /\.la\.js$/.test(u)));

    const bi = await page.evaluate(() => {
      const box = document.querySelector(".bk-bi");
      const rows = [...document.querySelectorAll(".bk-row")];
      const r1 = document.querySelector(".bk-row[data-sec='1']");
      const a = r1.querySelector(".bk-col-en").getBoundingClientRect();
      const b = r1.querySelector(".bk-col-or").getBoundingClientRect();
      return {
        mode: box.dataset.lang,
        rows: rows.length,
        // the numbered sections, as each column reports them — this is the pairing itself
        secs: rows.filter((r) => r.dataset.sec).map((r) => r.dataset.sec),
        enMarks: rows.filter((r) => r.dataset.sec).map((r) => {
          const m = r.querySelector(".bk-col-en .bk-n"); return m ? m.textContent.trim() : "";
        }),
        orMarks: rows.filter((r) => r.dataset.sec).map((r) => {
          const m = r.querySelector(".bk-col-or .bk-n"); return m ? m.textContent.trim() : "";
        }),
        sideBySide: b.x > a.x + 100 && Math.abs(a.y - b.y) < 4,
        orLang: r1.querySelector(".bk-col-or").getAttribute("lang"),
        tips: { en: document.querySelectorAll(".bk-col-en .ttip").length, or: document.querySelectorAll(".bk-col-or .ttip").length },
      };
    });
    check("a wide screen sets the two languages side by side", bi.mode === "both" && bi.sideBySide,
      JSON.stringify({ mode: bi.mode, sideBySide: bi.sideBySide }));
    check("...as a row per section", bi.rows > 3, String(bi.rows));
    /* THE PAIRING, asserted from the RENDERED text rather than from the row's own data-sec — which
       would only be checking the label against itself. Each column's own section marker must be the
       number the row claims, in both languages: that is what makes the two cells the same passage. */
    check("...each row holding the SAME section number in both languages",
      bi.secs.length > 2 && bi.secs.every((s, i) => bi.enMarks[i] === s && bi.orMarks[i] === s),
      JSON.stringify({ secs: bi.secs, en: bi.enMarks, or: bi.orMarks }).slice(0, 200));
    check("...with the original marked as its own language", bi.orLang === "la", bi.orLang);
    /* The glossary is an ENGLISH glossary of prehistory and geography, and its keys collide with plain
       Latin words far harder than with English ones. Measured on letter 9, which carries terms; letter
       1 carries none, so the same check there would pass on nothing. */
    check("the glossary is linked through the translation only",
      bi.tips.en > 0 && bi.tips.or === 0, JSON.stringify(bi.tips));

    /* Two works, two licences, two boxes. The Latin is out of copyright by AGE and Gummere's English
       by its date of publication, and running the two together is how the distinction that decides
       what may be shelved here gets lost. It is also asserted because it failed silently once: the
       front matter is built when the page is set up, and the original's box comes from a file that
       lands later, so it has to be rebuilt on paint rather than once. */
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "0"); t.click(); });
    await page.waitForTimeout(600);
    const fm = await page.evaluate(() => [...document.querySelectorAll(".bk-rights")].map((s) => s.textContent));
    check("the front matter states the grounds for the translation AND for the original",
      fm.length === 2 && fm.some((s) => /Gummere/i.test(s)) && fm.some((s) => /Latin/i.test(s) && /public domain/i.test(s)),
      JSON.stringify(fm.map((s) => s.slice(0, 60))));
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "9"); t.click(); });
    await page.waitForTimeout(500);

    // a narrow screen shows ONE language — two columns of prose in 390px is two unreadable ones
    await page.setViewportSize(PHONE);
    await page.waitForTimeout(400);
    const narrow = await page.evaluate(() => {
      const r = document.querySelector(".bk-row[data-sec='1']");
      return {
        mode: document.querySelector(".bk-bi").dataset.lang,
        en: r.querySelector(".bk-col-en").offsetHeight,
        or: r.querySelector(".bk-col-or").offsetHeight,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      };
    });
    check("[phone] the same setting shows one language, not two columns",
      narrow.mode === "or" && narrow.en === 0 && narrow.or > 0, JSON.stringify(narrow));
    check("[phone] ...and the page still never scrolls sideways", !narrow.overflow);

    /* TAPPING THE PAGE TURNS IT OVER, and lands on the SAME SECTION — the reason the whole thing is
       paired on section numbers rather than on scroll offsets. The Latin runs about seven tenths the
       length of the English, so a switch that restored the pixel position would land further from the
       reader's sentence the deeper into the chapter they had got; the assertion is therefore that the
       section is the same AND that the scroll actually had to move to keep it. */
    await page.evaluate(() => window.scrollTo(0, 1400));
    await page.waitForTimeout(300);
    const nearestSec = () => page.evaluate(() => {
      const eye = window.scrollY + window.innerHeight * 0.35;
      let best = null;
      document.querySelectorAll(".bk-row").forEach((r) => {
        if (!r.offsetHeight) return;
        const top = r.getBoundingClientRect().top + window.scrollY;
        if (!best || Math.abs(top - eye) < Math.abs(best.top - eye)) best = { sec: r.dataset.sec, top: top };
      });
      return { sec: best && best.sec, y: window.scrollY, mode: document.querySelector(".bk-bi").dataset.lang };
    });
    /* One press of a finger, start to finish. `n` presses in a row makes a double tap; `dx` makes it a
       swipe. Dispatched as real PointerEvents rather than through page.touchscreen because the handler
       is on the page element and keys off pointerType. */
    const tapOn = (sel, n, dx) => page.evaluate(([s, n, dx]) => {
      const el = document.querySelector(s);
      const r = el.getBoundingClientRect();
      for (let i = 0; i < (n || 1); i++) {
        const base = { bubbles: true, cancelable: true, isPrimary: true, pointerType: "touch", pointerId: 1 };
        el.dispatchEvent(new PointerEvent("pointerdown", Object.assign({ clientX: r.x + 4, clientY: r.y + 4 }, base)));
        el.dispatchEvent(new PointerEvent("pointerup", Object.assign({ clientX: r.x + 4 + (dx || 0), clientY: r.y + 4 }, base)));
      }
    }, [sel, n, dx]);

    /* A SINGLE tap must NOT turn the page (Aug 2026, on request). This is the half of the change that
       fails silently: if the double tap regresses to a single one every assertion below still passes,
       because a double tap contains a single one — so the cheap gesture is asserted NOT to fire first. */
    const beforeTap = await nearestSec();
    await tapOn(".bk-col-or p:not(.bk-salut)", 1);
    await page.waitForTimeout(500);
    check("[phone] a SINGLE tap leaves the language alone",
      (await nearestSec()).mode === "or", (await nearestSec()).mode);

    await tapOn(".bk-col-or p:not(.bk-salut)", 2);
    await page.waitForTimeout(500);
    const afterTap = await nearestSec();
    check("[phone] a DOUBLE tap turns the page over to the other language",
      afterTap.mode === "en", afterTap.mode);
    check("[phone] ...landing on the same section the reader was on",
      afterTap.sec === beforeTap.sec && !!beforeTap.sec, "before " + beforeTap.sec + ", after " + afterTap.sec);
    check("[phone] ...which took a real scroll correction, the two lengths differing",
      afterTap.y !== beforeTap.y, beforeTap.y + " → " + afterTap.y);

    /* THE FRONT MATTER HAS NOTHING TO TURN TO (Aug 2026, on request). Chapter 0 is written here, in
       English, about this edition; it has no facing original. The double tap used to flip the stored
       preference there anyway, which is the worst shape of bug this file exists to catch — nothing on
       screen changed (applyLangMode finds no .bk-bi to switch), so the reader's NEXT real chapter opened
       in a language they had not asked for and could not see themselves asking for. Both halves are
       asserted, because they fail in opposite directions: the gesture must do nothing here, and it must
       still work one chapter along. */
    {
      const stored = () => page.evaluate(() => String(localStorage.getItem("folio_book_orig_v1")));
      await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "0"); t.click(); });
      await page.waitForTimeout(600);
      const was = await stored();
      await tapOn(".bk-prose", 2);
      await page.waitForTimeout(500);
      check("[phone] a double tap on the front matter changes nothing", (await stored()) === was, was + " → " + (await stored()));
      const btn = await page.evaluate(() => {
        const b2 = document.querySelector("#bkLang");
        return b2 ? { there: true, dead: b2.disabled, why: b2.title } : { there: false };
      });
      check("[phone] ...and the language control is greyed rather than gone, saying why",
        btn.there && btn.dead && /English only/i.test(btn.why || ""), JSON.stringify(btn));
      await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "9"); t.click(); });
      await page.waitForTimeout(700);
      await tapOn(".bk-col-en p:not(.bk-salut), .bk-prose", 2);
      await page.waitForTimeout(600);
      check("[phone] ...while a real chapter still turns over", (await stored()) !== was, was + " → " + (await stored()));
      // put the reader back on the language this section's later assertions expect
      if ((await page.evaluate(() => document.querySelector(".bk-bi").dataset.lang)) !== "en") {
        await tapOn(".bk-col-or p:not(.bk-salut), .bk-prose", 2);
        await page.waitForTimeout(600);
      }
    }

    // ...but a double tap on something that already does something keeps doing it
    const tip = await page.$(".bk-col-en .ttip");
    if (tip) {
      await tapOn(".bk-col-en .ttip", 2);
      await page.waitForTimeout(300);
      check("[phone] a tap on a glossary term does NOT turn the page",
        (await page.evaluate(() => document.querySelector(".bk-bi").dataset.lang)) === "en");
      await page.evaluate(() => document.querySelectorAll(".gloss-win").forEach((w) => w.remove()));
    }

    /* SWIPE BETWEEN CHAPTERS (Aug 2026, on request). Two things to pin, and the second is the one that
       breaks quietly: a swipe must step the chapter, and it must NOT also register as half a double tap
       — the two gestures end in the same pointerup and are told apart only by how far the finger moved. */
    const chapNow = () => page.evaluate(() => {
      const t = document.querySelector(".bk-tab.on");
      return { ch: t && t.dataset.ch, lang: document.querySelector(".bk-bi") ? document.querySelector(".bk-bi").dataset.lang : null };
    });
    const beforeSwipe = await chapNow();
    await tapOn(".bk-prose", 1, -120);              // a firm swipe left
    await page.waitForTimeout(600);
    const afterSwipe = await chapNow();
    check("[phone] swiping left moves to the next chapter",
      afterSwipe.ch && +afterSwipe.ch === +beforeSwipe.ch + 1, beforeSwipe.ch + " → " + afterSwipe.ch);
    await tapOn(".bk-prose", 1, 120);               // …and back
    await page.waitForTimeout(600);
    check("[phone] swiping right moves back",
      (await chapNow()).ch === beforeSwipe.ch, beforeSwipe.ch + " → " + (await chapNow()).ch);
    check("[phone] ...and two swipes are not read as a double tap",
      (await chapNow()).lang === afterSwipe.lang, "language changed under the swipes");
    // a short drag is a scroll that wandered, not a swipe
    await tapOn(".bk-prose", 1, -30);
    await page.waitForTimeout(500);
    check("[phone] a short sideways drag does not change the chapter",
      (await chapNow()).ch === beforeSwipe.ch, (await chapNow()).ch);

    /* …AND THE STEP IS A SLIDE, NOT A CUT (Aug 2026, on request). Measured MID-FLIGHT, because the
       finished state of a slide and the finished state of a cut are the same chapter in the same place —
       an assertion made after it settles would pass on a hard swap for ever. The panel leaves the way the
       finger went (a swipe left → it goes left, and the next one arrives from the right), and the stage
       clips horizontally while it moves so the travel cannot be scrolled into. */
    const flight = await page.evaluate(async () => {
      const el = document.querySelector(".bk-page"), r0 = el.getBoundingClientRect().left;
      const base = { bubbles: true, cancelable: true, isPrimary: true, pointerType: "touch", pointerId: 1 };
      const p = document.querySelector(".bk-prose"), r = p.getBoundingClientRect();
      p.dispatchEvent(new PointerEvent("pointerdown", Object.assign({ clientX: r.x + 4, clientY: r.y + 4 }, base)));
      p.dispatchEvent(new PointerEvent("pointerup", Object.assign({ clientX: r.x + 4 - 120, clientY: r.y + 4 }, base)));
      await new Promise((rs) => setTimeout(rs, 90));
      const out = document.querySelector(".bk-page").getBoundingClientRect().left;
      const clip = getComputedStyle(document.querySelector(".stage")).overflowX;
      await new Promise((rs) => setTimeout(rs, 120));         // past the midpoint: the new chapter is painted
      const inn = document.querySelector(".bk-page").getBoundingClientRect().left;
      await new Promise((rs) => setTimeout(rs, 600));
      const el2 = document.querySelector(".bk-page");
      return { r0: r0, out: out, in: inn, clip: clip,
               settled: el2.getBoundingClientRect().left,
               clipEnd: getComputedStyle(document.querySelector(".stage")).overflowX };
    });
    check("[phone] the outgoing chapter moves the way the finger went", flight.out < flight.r0 - 4,
      flight.r0 + " → " + flight.out);
    check("[phone] ...and the next one comes in from the other side", flight.in > flight.r0 + 4,
      flight.r0 + " → " + flight.in);
    check("[phone] ...with the stage clipped while it travels, and released after",
      flight.clip === "clip" && flight.clipEnd !== "clip", flight.clip + " → " + flight.clipEnd);
    check("[phone] ...and it lands where a chapter belongs", Math.abs(flight.settled - flight.r0) < 2,
      flight.r0 + " → " + flight.settled);
    await tapOn(".bk-prose", 1, 120);               // …and back to where the assertions below expect it
    await page.waitForTimeout(700);

    /* …and the same swipe as a REAL touch, which is a different test and the reason it is here (Aug 2026,
       on a report that the swipe did nothing on a phone). Everything above dispatches PointerEvents by
       hand, which bypasses the browser's own gesture arbitration and so completes every time. A real
       finger does not: under the default touch-action the browser claims the drag for scrolling the moment
       it passes the slop and fires POINTERCANCEL, pointerup never arrives, and the handler — which
       measures the gesture at pointerup — can never see one. The swipe was broken this way for its whole
       life and every synthetic assertion above passed throughout. `.page` carries `touch-action:pan-y
       pinch-zoom` for it; nothing in JS can substitute, so this is asserted through CDP touch input.
       The two that follow are the other halves: a vertical drag must still SCROLL (that one really is a
       scroll, and pan-y is what keeps it), and the chapter bar must still pan sideways under its own
       finger, since a touch-action that reached into it would take a nested scroller away. */
    const cdp = await page.context().newCDPSession(page);
    const realSwipe = async (x0, y0, dx, dy) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0, id: 1 }] });
      for (let i = 1; i <= 6; i++) {
        await page.waitForTimeout(25);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x0 + dx * i / 6, y: y0 + (dy || 0) * i / 6, id: 1 }] });
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(700);
    };
    await realSwipe(320, 500, -170);
    const afterReal = await chapNow();
    check("[phone] a REAL touch swipe steps the chapter, not just a synthesised one",
      afterReal.ch && +afterReal.ch === +beforeSwipe.ch + 1, beforeSwipe.ch + " → " + afterReal.ch);
    await realSwipe(80, 500, 170);
    check("[phone] ...and back the other way",
      (await chapNow()).ch === beforeSwipe.ch, beforeSwipe.ch + " → " + (await chapNow()).ch);
    /* The chapter bar goes FIRST of the two below, and the order is not arbitrary: a touch that lands
       while an earlier fling is still running is spent stopping it, so a bar pan measured straight after
       the vertical drag reads as a few pixels of scroll and fails on the wrong grounds. */
    const barPans = await page.evaluate(() => {
      const t = document.querySelector("#bkTabs");
      t.scrollTo({ left: 0, behavior: "auto" });
      return t.scrollWidth > t.clientWidth + 4;
    });
    if (barPans) {
      await page.waitForTimeout(600);
      const bar = await page.evaluate(() => { const r = document.querySelector("#bkTabs").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
      const chBefore = (await chapNow()).ch;
      await realSwipe(bar.x + bar.w - 25, bar.y + bar.h / 2, -220);
      check("[phone] ...and the chapter bar still pans sideways under its own finger",
        (await page.evaluate(() => document.querySelector("#bkTabs").scrollLeft)) > 80,
        String(await page.evaluate(() => document.querySelector("#bkTabs").scrollLeft)));
      check("[phone] ...without that pan also stepping a chapter",
        (await chapNow()).ch === chBefore, chBefore + " → " + (await chapNow()).ch);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await realSwipe(200, 620, 0, -300);
    check("[phone] ...while a vertical drag still scrolls the chapter",
      (await page.evaluate(() => window.scrollY)) > 100, String(await page.evaluate(() => window.scrollY)));
    await cdp.detach();

    // the choice is remembered — it is a way of reading, not a per-chapter accident
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(400);
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(3000);
    check("[phone] the reader's choice survives a reload",
      (await page.evaluate(() => { const b = document.querySelector(".bk-bi"); return b && b.dataset.lang; })) === "or");
    await page.close();
  }

  /* THE VERSE THAT WAS IN THE FILE AND NOT ON THE PAGE (Sep 2026, batch E26). Seneca quotes Virgil,
     Ovid and Ennius constantly, and 63 of those quotations sat between two paragraphs and inside
     neither — where `bookSections`, walking the ELEMENT children to split a chapter at its section
     markers, dropped them without a word. The chapter rendered, the sections paired, every count was
     right, and about six thousand characters of poetry were simply not there. So this asserts the
     text, not the markup: three lines that ARE in books/seneca-letters.la.js must be on the screen.
     It only shows in the two-column view, which is why it is here and not in section 3. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base, { waitUntil: "load" });
    await page.evaluate(() => { try { localStorage.setItem("folio_book_orig_v1", "1"); } catch (e) {} });
    await page.goto(base + "#book/seneca-letters/76", { waitUntil: "load" });
    await page.waitForTimeout(3000);
    const seen = await page.evaluate(() => {
      const t = document.body.innerText;
      return {
        ctl: /Vergilius|animus/.test(t),
        one: t.includes("non ulla laborum"),
        two: t.includes("nova mi facies"),
        three: t.includes("omnia praecepi"),
      };
    });
    check("the Latin chapter renders at all", seen.ctl);
    check("...and the Virgil it quotes is on the page, not only in the file",
      seen.one && seen.two && seen.three, JSON.stringify(seen));
    await page.close();
  }

  /* ================= 6c. every English branch is in the correction chain =================
     Sep 2026, batch E31. Five branches — `play`, `fitts`, `terzine`, `eddapoem`, `laisses` — read a
     cached page, handed it to a reader of their own and pushed the result onto `chapters` without
     ever calling `correctRaw`, so a book on one of those branches never got its own corrections.
     Nothing threw and the books built perfectly; the only symptom was a DID NOT FIRE line beside a
     row whose word was plainly in the shipped file.

     ASSERTED STATICALLY, OUT OF THE IMPORTER ITSELF, because there is nothing to click: this is a
     property of a build-time script, and the browser only ever sees its output. The check runs over
     `fetchBook` — the English half, which ends where `fetchOriginal` begins, the original column
     being deliberately OUT of the chain — and holds every `const got = extract…(` to being in the
     chain by ONE OF THE TWO SHAPES: wrapped in `correctGot(`, or preceded by `correctRaw` applied to
     the page it just read. Both are live and both fire on every run, the caches on these branches
     holding raw pages; E29 argues the first is the better of the two and seven branches are still on
     the second. Written to accept either, so it guards against a branch in NEITHER — which is what
     E31 found — rather than against the shape a branch happens to use. The two shipped repairs are
     checked beside it, since a guard on the mechanism and a guard on the result fail for different
     reasons. */
  {
    const src = fs.readFileSync(path.join(ROOT, ".claude", "fetch-book.js"), "utf8");
    const cut = src.indexOf("async function fetchOriginal");
    check("[chain] fetchOriginal is where the English half ends", cut > 0, String(cut));
    const english = src.slice(0, cut);
    const rx = /const got = (correctGot\()?extract([A-Za-z]+)\(/g;
    const bare = [];
    let m, sites = 0;
    while ((m = rx.exec(english))) {
      sites++;
      if (m[1]) continue;                                    /* corrects the extracted prose */
      const above = english.slice(Math.max(0, m.index - 1400), m.index);
      if (/\b(h|raw|xml|texts\[\w+\])\s*=\s*correctRaw\(/.test(above)) continue;   /* corrects the page (or each of a book's files: Joly's two volumes, 2026-12-22) */
      /* A THIRD SHAPE: the extractor runs the chain itself, over the prose it has assembled (`chajing`,
         `chronicle` — an OCR's blocks or paragraphs, where a row is written against a sentence rather
         than against the scan's line breaks). Read off the extractor's own body, not off the lines
         above the call: the Classic of Tea passed until Oct 2026 only because the Bede branch's
         correctRaw happened to sit within the 1,400 characters before it, and adding the chronicle's
         branch between them moved it out of reach. */
      const def = english.indexOf("function extract" + m[2] + "(");
      const next = def < 0 ? -1 : english.indexOf("\nfunction ", def + 10);
      if (def >= 0 && /correctRaw\(/.test(english.slice(def, next < 0 ? english.length : next))) continue;
      bare.push(m[2]);
    }
    check("[chain] every English branch is in the correction chain",
      sites >= 13 && bare.length === 0,
      sites + " call sites, " + bare.length + " outside the chain: " + bare.join(" "));

    const roland = fs.readFileSync(path.join(ROOT, "books", "song-of-roland.js"), "utf8");
    const edda = fs.readFileSync(path.join(ROOT, "books", "poetic-edda.js"), "utf8");
    const bad = [
      ["song-of-roland", roland, /(?<![A-Za-z])(Carlum|Marsilium|Sarrazens)(?![A-Za-z])/g],
      ["poetic-edda", edda, /(?<![A-Za-z])Balled(?![A-Za-z])/g],
    ].flatMap(([id, txt, rx]) => (txt.match(rx) || []).map((w) => id + ":" + w));
    check("[chain] ...and the four E31 repairs are in the shipped books",
      bad.length === 0, bad.join(" "));
    check("[chain] the corrected spellings really are there",
      /(?<![A-Za-z])Carlun(?![A-Za-z])/.test(roland) &&
      /(?<![A-Za-z])Marsiliun(?![A-Za-z])/.test(roland) &&
      /(?<![A-Za-z])Sarrazins(?![A-Za-z])/.test(roland) &&
      /(?<![A-Za-z])Ballad(?![A-Za-z])/.test(edda));

    /* AND correctGot ITSELF REFUSES A SHAPE IT DOES NOT KNOW (Sep 2026, batch E32). Written to fall
       through, it returned an unrecognised object untouched and reported nothing — so pointing it at
       a reader whose parts hang off a name not in its list corrected NOTHING while every count read
       healthy. Sliced out of the importer and run against a marker `correctRaw`, which is the only
       way to see a helper whose whole contract is what it does to somebody else's object. */
    const fn = src.slice(src.indexOf("function correctGot("));
    let depth = 0, end = 0;
    for (let i = fn.indexOf("{"); i < fn.length; i++) {
      if (fn[i] === "{") depth++;
      else if (fn[i] === "}") { depth--; if (!depth) { end = i + 1; break; } }
    }
    const correctGot = new Function("correctRaw", fn.slice(0, end) + "; return correctGot;")
      ((t) => "<" + t + ">");
    const arr = correctGot([{ html: "a", t: "b", notes: ["c"] }])[0];
    check("[chain] correctGot corrects html, title and notes",
      arr.html === "<a>" && arr.t === "<b>" && arr.notes[0] === "<c>", JSON.stringify(arr));
    const map = correctGot({ cantos: { 1: { html: "a", name: "n" } }, counts: {} });
    check("[chain] ...and a reader's named collection of parts",
      map.cantos[1].html === "<a>" && map.cantos[1].name === "<n>", JSON.stringify(map.cantos));
    let threw = "";
    try { correctGot({ stanzas: [{ html: "a" }], counts: {} }); } catch (e) { threw = e.message; }
    check("[chain] ...and it THROWS on a shape it does not know, rather than doing nothing",
      /correctGot: nothing to correct/.test(threw), threw || "(returned quietly)");

    /* ================= 6d. the transcription's italic =================
       Sep 2026, batch E33. Project Gutenberg marks italic with a pair of underscores and
       `extractQuixote` never converted them, so 86 passages of Don Quixote shipped with their marks
       showing. The failure is entirely invisible to every other check on this shelf — the words are
       spelled right, the tags balance, the counts read healthy — so what is asserted is the SHAPE of
       the finished text: no underscore survives in any chapter of the three plain-text books, and
       Don Quixote carries the italics it should. `extractChaucer`'s source is a SCAN rather than a
       Gutenberg text, so its underscores were specks rather than markers and are asserted gone too. */
    for (const id of ["don-quixote", "canterbury-tales", "journey-to-the-west"]) {
      const txt = fs.readFileSync(path.join(ROOT, "books", id + ".js"), "utf8");
      const body = txt.slice(txt.indexOf("chapters:"));
      check("[italic] no underscore reaches the reader in " + id,
        !/_/.test(body.replace(/FOLIO_BOOKS?_[A-Z_]*/g, "")),
        (body.match(/.{0,40}_.{0,40}/) || [""])[0]);
    }
    const dq = fs.readFileSync(path.join(ROOT, "books", "don-quixote.js"), "utf8");
    check("[italic] ...and Don Quixote carries its 86 italic passages",
      (dq.match(/<i>/g) || []).length >= 86, String((dq.match(/<i>/g) || []).length));
    check("[italic] ...including the ones the old rule would have missed",
      dq.includes("<i>terra firma</i>") && dq.includes("<i>tantum pellis et ossa fuit</i>"));

    /* ================= 6e. a plate is not part of the prose =================
       Sep 2026, batch E34. Journey to the West is a scan of an illustrated volume, and the OCR reads
       an engraving as a run of blank lines — so the caption printed under each plate arrived as an
       ordinary line of text in the middle of the paragraph the plate was bound into, three of them
       cutting a sentence in half. The failure is invisible to every word-level check: the captions
       are the book's own words, correctly spelled, in balanced markup.

       Asserted on the SHIPPED text rather than on a count, because a count that has stopped counting
       reads the same as a book with no plates: the three sentences that were cut must read straight
       through, and the engraving's own hatching must be gone. The last of them also pins where the
       book ENDS — the final plate sat between the closing sentence and the index. */
    const jw = fs.readFileSync(path.join(ROOT, "books", "journey-to-the-west.js"), "utf8");
    check("[plates] the caption no longer cuts the women's sentence in half",
      jw.includes("But the women would not let him go") && !jw.includes("Bathing Fool"));
    check("[plates] ...nor the Incarnate One's, in the list of monkeys",
      !jw.includes("Dove settling down") && !jw.includes("The Dove and Rosary"));
    check("[plates] ...nor the temple's", jw.includes("The temple was called the Shang temple"));
    check("[plates] the engraving's own hatching is gone too",
      !jw.includes("-^A^^K^^^i^") && !jw.includes("uH^^^^-^^^") && !jw.includes("Mihi"));
    check("[plates] and the book ends where its translator ends it",
      !jw.includes("ASTtC IjIFE") && jw.includes("perfect saints of all the Universe"));
    check("[plates] the running head 107 read as lOT is gone", !jw.includes("SCRIPTURES lOT"));

    /* ================= 6f. two articles of the Summa that its transcription lost =================
       Sep 2026, batch E35. Wikisource sets article 2 of I-II q.52 twice — the second under article
       3's number — and article 4 of II-II q.43 twice under article 5's, so the book shipped a false
       claim and an article of Aquinas was missing. Put back from Project Gutenberg's transcription of
       the same translation. Asserted on the shipped text: the article that was lost is present, the
       one that was duplicated appears once, and the heading matches the question's own list of points
       of inquiry — which is the witness the repair was made on. */
    const su = fs.readFileSync(path.join(ROOT, "books", "summa-theologica.js"), "utf8");
    /* The book file is JavaScript, so its HTML attributes are written with escaped quotes; the
       assertions that match markup read this unescaped copy, which is what the page carries. Declared
       beside `su` rather than beside its first use — E41 added a block ABOVE that use and every
       assertion in the section threw "Cannot access 'suH' before initialization". */
    const suH = su.replace(/\\"/g, '"');
    check("[summa] q.52 carries its third article again",
      su.includes("Whether every act increases its habit?") &&
      (su.match(/Whether habits increases by addition\?/g) || []).length === 1);
    check("[summa] ...and it is the article the question's own list names",
      su.includes("(3) Whether each act increases the habit?"));
    check("[summa] q.43 carries its fifth article again",
      su.includes("Whether passive scandal may happen even to the perfect?") &&
      (su.match(/Whether scandal is a mortal sin\?/g) || []).length === 1);
    check("[summa] ...and the supplied prose is there, not just the heading",
      su.includes("Passive scandal implies that the mind of the person who takes scandal"));
    /* AND THE ONE THIS BATCH DELIBERATELY DID NOT TOUCH: q.47's duplicated heading is the PRINTING's,
       both transcriptions carrying it, so it must stay as printed. A future batch that "tidies" it
       would be inventing a heading no edition has. */
    check("[summa] q.47's duplicated heading is left as the printing has it",
      (su.match(/Whether solicitude belongs to prudence\?/g) || []).length === 2);

    /* E36 — the other two shapes of duplication in the same transcription. Asserted on the shipped
       text and BOTH WAYS ROUND, because the rule that removes them is one measurement away from
       removing the work's own closing formula: I q.109's article 1 must no longer end by answering
       objections it never raised, and the four articles that legitimately end on "This suffices for
       the Replies to the Objections" must still do so. */
    check("[summa] the paste at the end of q.109 article 1 is gone",
      (su.match(/The demons are not equal in nature/g) || []).length === 1);
    /* The truncated half is a SUFFIX of the legitimate paragraph, so it cannot be tested for by its
       words — only by the fact that it stood as a paragraph of its own, opening mid-sentence. */
    check("[summa] ...and the truncated half of it with it",
      !/<p>whereby some obey others/.test(su) && !/<p>conclusion, but not knowledge/.test(su));
    check("[summa] q.20's eleven-paragraph repeat is gone",
      (su.match(/It would seem that the consequences of the external action increase its goodness/g) || []).length === 1);
    check("[summa] ...and so are the two single ones",
      (su.match(/The same thing cannot be the subject of contraries/g) || []).length === 1 &&
      (su.match(/there were some possessed of the spirit of prophecy/g) || []).length === 1);
    /* ================= 6g. the chapter heads the correction chain nearly lost =================
       Sep 2026, batch E37. Five of the Three Kingdoms' romanisation rows fire only on chapter HEADS,
       because the printing drops the umlaut there and nowhere else — and a cache marked as holding
       the extractor's own output was holding a corrected title, so all five reported themselves dead.
       The house rule says prune a dead row; pruning these would have sent eight titles back to
       Wade-Giles with the build saying nothing.

       Asserted on the shipped titles rather than on the row count, because the count is exactly the
       thing that lied. Both directions: the pinyin is there and the Wade-Giles is not. */
    const tk = fs.readFileSync(path.join(ROOT, "books", "three-kingdoms.js"), "utf8");
    const titles = (tk.match(/\bt: "[^"]*"/g) || []).join(" ");
    check("[heads] the Three Kingdoms' chapter titles are in pinyin",
      /Ding Yuan/.test(titles) && /Guan Yu /.test(titles) && /Zhao Yun/.test(titles) &&
      /Zhou Yu /.test(titles) && /Guan Yunchang/.test(titles));
    check("[heads] ...and carry no Wade-Giles left over",
      !/Ting Yuan|Kuan Yu|Chao Yun|Chou Yu|Kuan Yun-/.test(titles),
      (titles.match(/Ting Yuan|Kuan Yu|Chao Yun|Chou Yu|Kuan Yun-/) || [""])[0]);
    /* AND NOT ROMANISED TWICE, which is what a stale cache made the fix do until the marker was
       versioned: Tao became Dao and Pi became Bi in seven heads that were already right. */
    check("[heads] ...and nothing romanised a second time",
      /Cao Pi|Tao Qian|Gan Ning/.test(titles) && !/Cao Bi|Dao Qian/.test(titles),
      (titles.match(/Cao Bi|Dao Qian/) || [""])[0]);

    /* ================= 6m. the chapters that stopped rather than ended =================
       Sep 2026, batch E43. A shelf-wide sweep for a chapter whose last paragraph has no terminal
       punctuation found 22 of 4,403, five of them the Summa's — and all five are the SOURCE's
       truncation, each wiki page itself stopping where Folio stopped. A truncated chapter is not
       short and not ungrammatical: q.95's still ran to 20 KB with every sentence but the last whole.
       What it cannot be is properly ended, which is the only tell there is. */
    check("[summa] II-II q.148 no longer breaks off on 'wherefore'",
      /but from the lustful will: wherefore it may be referred to either vice\./.test(su));
    check("[summa] Supplement q.95 keeps the rest of its last answer",
      /others reckon them to be vision, comprehension, and fruition/.test(su));
    check("[summa] ...and the nine paragraphs after it, its Replies among them",
      /these five should not be called dowries, but conditions of beatitude\./.test(su) &&
      /Reply to Objection 7: The five things aforesaid mentioned by Boethius/.test(su));
    /* And the three that were missing only a full stop. */
    check("[summa] the three chapters missing only their last mark have it",
      /be removed; and this is done by moral virtue\./.test(su) &&
      /what is more difficult, and at the same time better\./.test(su) &&
      /the point of restitution being immediate\./.test(su));

    /* ================= 6l. the fable that was its neighbour =================
       Sep 2026, batch E42. The Summa's duplicated-chapter check was pointed at the other 47 books
       and found one pair: Aesop's fable 122, "The Old Lion", carrying fable 121's text, because
       Wikisource's page for it transcludes the wrong part of a scan page holding three fables. The
       failure is the quiet one — chapter 122 is perfectly good prose, correctly formatted, and about
       two travellers and an axe. */
    const ae = fs.readFileSync(path.join(ROOT, "books", "aesop-fables.js"), "utf8");
    check("[aesop] The Old Lion is the Old Lion",
      /A Lion, worn out with years, and powerless from disease/.test(ae));
    check("[aesop] ...and the travellers' fable stands once, not twice",
      (ae.match(/Two men were journeying together in each other's company/g) || []).length === 1,
      String((ae.match(/Two men were journeying together in each other's company/g) || []).length));
    /* Its witness is the scan page this book is transcribed FROM, not a second edition — so unlike
       every other supplied text here it validates exactly, on the fable printed beside it. */
    check("[aesop] ...and its neighbour on the same scan page is untouched",
      /A Wolf passing by, saw some Shepherds in a hut eating for their dinner a haunch of mutton/.test(ae));

    /* ================= 6k. the question heading that was really an article =================
       Sep 2026, batch E41. II-II q.153's page heads itself "Question. 153 - Whether the matter of
       lust is only venereal desires and pleasures?" — which is ARTICLE 1's title — and its prologue
       is missing altogether, so the pass claimed that heading as the question's, dropped it as
       furniture, and article 1 went with it: four headings for a stated five, and the printing's
       articles 2 to 5 numbered 1 to 4. Every sentence was on the page and every number was wrong. */
    check("[summa] II-II q.153's first article is its own, not the question's heading",
      /<span class="bk-n">1<\/span> <b>Whether the matter of lust is only venereal desires and pleasures\?/.test(suH));
    check("[summa] ...and the article that had been numbered 1 is numbered 2",
      /<span class="bk-n">2<\/span> <b>Whether no venereal act can be without sin\?/.test(suH));
    /* AND NO ARTICLE IS LEFT TITLED AFTER THE QUESTION IT IS IN. */
    check("[summa] no article heading carries a 'Question. N -' prefix",
      !/<b>Ques[a-z]{0,3}on\.?\s*\d+\s*[-–—]/i.test(suH),
      (suH.match(/<b>Ques[a-z]{0,3}on\.?\s*\d+\s*[-–—][^<]{0,40}/i) || [""])[0]);

    /* ================= 6j. the two articles that were simply gone =================
       Sep 2026, batch E40. Two more losses of E38's kind and one of the programme's own making.

       Supplement q.12 is E38's fault a second time — the wiki's page for it carries question 11's
       text — and it has no Gutenberg volume behind it, so its witness is CCEL's copy of the same
       translation, cross-checked against New Advent's. II-II q.180's article 5 is a LOST ARTICLE
       rather than a lost question: the heading labelled `Art. 5` carries article SIX, so the
       question ran 1,2,3,4,5,7,8 with the fifth absent and the sixth wearing its number. */
    check("[summa] Supplement q.12 is no longer question 11 printed twice",
      su.indexOf("We must now inquire about the seal of confession") ===
      su.lastIndexOf("We must now inquire about the seal of confession"));
    check("[summa] ...and carries satisfaction, with its three articles",
      /We must now consider satisfaction; about which four things have to be considered/.test(su) &&
      /Whether the definition of satisfaction given in the text is suitable\?/.test(su));
    check("[summa] II-II q.180's article 5 is back, before the one that wore its number",
      su.indexOf("reach to the vision of the Divine essence?") > 0 &&
      su.indexOf("reach to the vision of the Divine essence?") <
        su.indexOf("fittingly divided into a threefold movement"));
    /* AND THE FAULT IN OUR OWN SUPPLIED TEXT. Two normalisations of the witness's abbreviations are
       order-dependent and were applied the wrong way round, so 28 replies shipped as "Reply
       Objection 3:" where this book writes "Reply to Objection 3:" 7,590 times. Nothing could see
       it: the words are right and the marker is a form the book does not otherwise use. */
    check("[summa] no reply is left without its 'to'",
      !/Reply Objection \d+:/.test(su), (su.match(/Reply Objection \d+:/g) || []).length + " left");

    /* ================= 6i. the heads the transcription left as prose =================
       Sep 2026, batch E39. Twenty-seven article heads across fourteen questions never became
       headings at all — five spellings of one fault, none of which throws and all of which read as a
       book: an escaped `==== Art. N - …`, the same with no closing run, the same inside a `<pre>`,
       a head with no markup whatever, and a question whose article count is stated only in its own
       prose. Asserted on the two extremes, which between them cover every spelling.

       I-II q.28 had NO article numbers at all — six articles run together as one wall of prose — and
       Supplement q.39 the same, its heads being preformatted blocks. Both fail silently: the chapter
       renders, the words are all there, and only the numbering is gone. */
    check("[summa] I-II q.28's six articles are numbered",
      /<span class="bk-n">6<\/span> <b>Whether love is cause of all that the lover does\?/.test(suH));
    check("[summa] ...and Supplement q.39's six, whose heads were preformatted blocks",
      /<span class="bk-n">6<\/span> <b>Whether lack of members should be an impediment\?/.test(suH));
    /* AND NO ESCAPED HEADING IS LEFT STANDING IN THE PROSE — the shape that made this findable, and
       the one a regression would put straight back. */
    check("[summa] no article heading is left as literal wiki markup",
      !/==== Art\./.test(su), (su.match(/==== Art\.[^<]{0,40}/) || [""])[0]);
    /* III q.30 printed its first and fourth heads and nothing between; both middles are back. */
    check("[summa] III q.30's annunciation articles 2 and 3 are back",
      /<span class="bk-n">2<\/span> <b>Whether the annunciation should have been made by an angel/.test(suH) &&
      /<span class="bk-n">3<\/span> <b>Whether the angel of annunciation should have appeared/.test(suH));

    /* ================= 6h. the question a second witness found missing =================
       Sep 2026, batch E38. Wikisource's Third Part serves question 33 under Question 34 and question
       34 under Question 35, so question 35 — Of Christ's Nativity, eight articles — is on no page of
       it, and Folio shipped chapters 455 and 456 byte-identical with the Nativity absent.

       ASSERTED ON THE SHIPPED TEXT AND FROM BOTH ENDS, because each end fails silently on its own: a
       redirection that stops firing puts the duplicate back, and a supplied question that stops
       firing leaves a chapter titled Of Christ's Nativity holding the question before it. Neither
       throws, and both read as a book. */
    check("[summa] chapters 455 and 456 are no longer the same question twice",
      su.indexOf("We have now to consider the mode and order of Christ's conception") ===
      su.lastIndexOf("We have now to consider the mode and order of Christ's conception"));
    check("[summa] ...and 456 carries question 34, the perfection of the child conceived",
      /We must now consider the perfection of the child conceived/.test(su));
    check("[summa] question 35, Of Christ's Nativity, is in the book",
      /After considering Christ's conception, we must treat of His nativity/.test(su));
    /* Its eight articles, by their own headings — the count alone would pass on eight of anything. */
    check("[summa] ...with all eight of its articles",
      /Whether nativity regards the nature rather than the person\?/.test(su) &&
      /Whether there are two filiations in Christ\?/.test(su) &&
      /Whether Christ was born without His Mother suffering\?/.test(su) &&
      /Whether Christ should have been born in Bethlehem\?/.test(su) &&
      /Whether Christ was born at a fitting time\?/.test(su));
    /* AND THE CONTENTS-PAGE TYPO, which is the only correction row in the importer that fires on a
       chapter title. It could not fire at all until E38 sent a freshly fetched title through the
       chain, so this assertion is about the plumbing as much as about the word. */
    check("[summa] the Supplement's question 25 is headed Of Indulgences",
      /OF INDULGENCES/.test(su) && !/UNDLUGENCES/.test(su));

    /* 55 until E40, and the one that went is the point rather than a loss: chapter 524 was printing
       question 11's text a second time and question 11 uses the formula, so the 55th occurrence was
       the duplicate. Checked chapter by chapter before this was re-pinned — every other chapter that
       carried it still does, in the same number. */
    check("[summa] but the work's own closing formula is untouched, 54 times over",
      (su.match(/This suffices for the Replies to the Objections/g) || []).length === 54,
      String((su.match(/This suffices for the Replies to the Objections/g) || []).length));
  }

  /* ================= 6n. the two columns actually pair (E44) =================
     A bilingual book is drawn as ROWS, and a row is a claim the two editions themselves make: the
     section number by which the passage is cited, on both sides. Where the two columns' keys do not
     meet, every English section draws beside an empty cell and then every original one does — the
     page renders perfectly, the prose is all present, the counts are all right, and the reader is
     handed two columns that never look at each other.

     THUCYDIDES SHIPPED THAT WAY. It is the only book here whose columns come from different
     extractors, and each wrote a locally correct sort key: the Wikisource rule wrote a bare marker,
     the Perseus one writes `data-n` on every marker of every book it reads. app.js pairs on
     `parseInt(data-n ?? text)`, so the English offered 1..146 against the Greek's 100..14600 and the
     work paired 7 of its 1,826 sections — those seven an English chapter number that happened to
     equal a Greek key, which is worse than an empty cell because it reads as a pairing.

     IT IS ASSERTED IN THE BROWSER RATHER THAN OVER THE DATA FILE, and that is the point of putting it
     here at all: `.claude/check-pairing.js` measures the shipped files against app.js's rule as that
     script's author understands it, and this measures what the reader is actually shown. What it asks
     is what was false — that book 1 draws 146 rows rather than 291, that every one carries BOTH
     columns, and that a row's two cells are the SAME PASSAGE, checked on a proper name, Thucydides
     opening with his own, which is the one word that reads alike in Crawley and in Stuart Jones. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/thucydides-peloponnesian-war", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "1"); t.click(); });
    await page.waitForTimeout(600);
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);

    const th = await page.evaluate(() => {
      const rows = [...document.querySelectorAll(".bk-row")];
      const full = rows.filter((r) => {
        const e = r.querySelector(".bk-col-en"), o = r.querySelector(".bk-col-or");
        return e && o && e.textContent.trim() && o.textContent.trim();
      });
      /* THE ROW IS FOUND BY ITS OWN PROSE, not by `data-sec="1"`, and that is deliberate: `data-sec`
         carries the SORT KEY, so chapter 1 of this book is `data-sec="100"` — which is exactly the
         thing under test and would make the assertion circular. It is a within-render anchor for the
         language switch, read out of the DOM and put straight back into a selector on the same DOM,
         so the scale it is written on changes nothing. */
      /* THE MARKER'S OWN DIGIT IS PART OF THE COLUMN'S TEXT, which is what a `bk-n` span IS, so the
         first thing `textContent` hands back for chapter 1 is "1Thucydides, an Athenian…" — with no
         space in the English and one in the Greek, since the two extractors emit the marker
         differently. Strip a leading figure before anchoring, or the row is never found and the
         assertion fails with an empty string, which reads as a missing row rather than as a regex. */
      const body = (r, sel) => r.querySelector(sel).textContent.trim().replace(/^\d+\s*/, "");
      const r1 = rows.find((r) => /^Thucydides, an Athenian/.test(body(r, ".bk-col-en")));
      return {
        rows: rows.length,
        full: full.length,
        secs: rows.map((r) => r.dataset.sec).filter(Boolean).slice(0, 5).join(","),
        en1: r1 ? body(r1, ".bk-col-en").slice(0, 60) : "",
        or1: r1 ? body(r1, ".bk-col-or").slice(0, 60) : "",
      };
    });
    /* 146 chapters in book 1 and one row apiece — before the repair this was 291, being 145 English
       rows, 145 Greek ones and the single accidental pair. */
    check("[pairing] book 1 of Thucydides draws one row per chapter, not two",
      th.rows === 146, th.rows + " rows, sections " + th.secs);
    check("[pairing] ...and every one of them carries both columns",
      th.full === 146, th.full + " of " + th.rows + " rows have text on both sides");
    check("[pairing] ...with chapter 1 opening the work in English",
      /^Thucydides, an Athenian/.test(th.en1), JSON.stringify(th.en1));
    check("[pairing] ...on a row whose key is the Greek's scale, not the printed figure",
      /^100,200,300,400,500$/.test(th.secs), th.secs);
    check("[pairing] ...and in Greek, on the same row",
      /\u0398\u03bf\u03c5\u03ba\u03c5\u03b4\u03af\u03b4\u03b7\u03c2 \u1f08\u03b8\u03b7\u03bd\u03b1\u1fd6\u03bf\u03c2/.test(th.or1), JSON.stringify(th.or1));
    await page.close();
  }

  /* ================= 6o. no footnote markers in a column with no footnotes (E47) =================
     Folio's reader folds notes under the TRANSLATION alone — an original column has nowhere to put one
     — so the importer drops an original's editorial notes. For months it did NOT drop their markers,
     and app.js does not ignore those: `wireFootnotes` takes its list from the first `.src-note` on the
     page, which is the translation's, then walks every `sup.fn` in document order; a marker whose
     number is at or under that count is numbered and made a CONTROL pointing at that note. 483 stood
     in the Old English Beowulf and 84 in the Greek Herodotus, against zero notes on either side, and
     369 of the 567 were clickable — offering a note about the English on a word of the Old English.

     FITT 28 IS PINNED BECAUSE IT WAS THE WORST: twenty markers in the Old English against the
     translation's ten notes, the first sitting on `heal-reced` and opening Gummere's note "By the
     hands of one of his retainers, who, as Tacitus pointed out…". The assertion is on the RENDERED
     page rather than on the data file, since what made this a fault rather than a stray attribute is
     what `wireFootnotes` did with it — and the translation's own ten must still be there, or the fix
     would have taken the apparatus with the fault. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/beowulf", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "28"); t.click(); });
    await page.waitForTimeout(600);
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);
    const fn = await page.evaluate(() => ({
      or: document.querySelectorAll(".bk-col-or sup.fn").length,
      orLive: [...document.querySelectorAll(".bk-col-or sup.fn")].filter((x) => x.getAttribute("role") === "button").length,
      en: document.querySelectorAll(".bk-col-en sup.fn").length,
      notes: document.querySelectorAll(".src-note .src-item").length,
      rows: document.querySelectorAll(".bk-row").length,
    }));
    check("[notes] the Old English column carries no footnote marker at all",
      fn.or === 0, fn.or + " markers, " + fn.orLive + " of them clickable");
    check("[notes] ...while the translation keeps its own ten, with ten notes behind them",
      fn.en === 10 && fn.notes === 10, fn.en + " markers, " + fn.notes + " notes");
    check("[notes] ...and the two columns still pair",
      fn.rows > 0, String(fn.rows));
    await page.close();
  }

  /* ================= 6p. no entry in the fold that no sentence opens (E48) =================
     The mirror of the check above, and the harder one to see: app.js is GRACEFUL about an
     uncited entry — `wireFootnotes` gives it a plain number rather than a jump to nowhere — so
     nothing looks broken, and what the reader gets is a line at the head of the apparatus that
     no marker in the chapter points at.

     THE LYSIS IS PINNED BECAUSE IT WAS THE SHELF'S ONLY ONE, and because it is not a footnote at
     all: Perseus tags the Loeb's one-line argument of the dialogue `type="Com"` and prints it
     ahead of section 203's first paragraph, so the extractor lifted it into the fold and its
     marker went into text the paragraph sweep then threw away. It now stands where the printed
     page puts it, in italic at the head of the section, and the fold holds the thirteen notes
     that are notes. Both halves are asserted, because dropping the line altogether would satisfy
     the first on its own — and that would lose editorial text the reader currently has. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/plato-dialogues", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "20"); t.click(); });
    await page.waitForTimeout(900);
    const got = await page.evaluate(() => {
      const items = [...document.querySelectorAll(".src-note .src-item")];
      const at = new Set([...document.querySelectorAll("#bkPage sup.fn")].map((x) => +x.getAttribute("data-fn")));
      return {
        notes: items.length,
        unpointed: items.map((li, i) => i + 1).filter((n) => !at.has(n)),
        first: (items[0] ? items[0].textContent : "").replace(/^\s*\d+\s*/, "").slice(0, 40),
        argument: [...document.querySelectorAll("#bkPage .bk-prose i")].some(
          (x) => /wrestling-school/.test(x.textContent)),
      };
    });
    check("[notes] every entry in the Lysis's fold has a marker pointing at it",
      got.notes === 13 && got.unpointed.length === 0,
      got.notes + " entries, unpointed: " + (got.unpointed.join(",") || "none"));
    check("[notes] ...and the fold now opens on a note rather than on the dialogue's argument",
      /^i\.e\., of Hermes/.test(got.first), JSON.stringify(got.first));
    check("[notes] ...which stands in the prose instead, in the editor's italic",
      got.argument === true, String(got.argument));
    await page.close();
  }

  /* ================= 6r. neither Homer draws an empty cell (E50) =================
     Both front matters said lines "stand empty in the Greek column" — the wording the genuinely
     one-sided books use — and neither poem has an empty cell: the Iliad's columns carry 425
     numbered places each and the Odyssey's 288, and every one pairs. What a reader meets is a Greek
     block shorter than its own numbering spans, which is a different thing and now says so.

     ASSERTED ON THE RENDERED PAGE, because that is where the claim was wrong: a row whose Greek
     cell is empty is what the old sentence promised, so the test counts them. The second assertion
     pins the corrected count, since "eight" was the figure that had merged two mechanisms. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/homer-iliad", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "9"); if (t) t.click(); });
    await page.waitForTimeout(600);
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);
    const got = await page.evaluate(() => {
      const rows = [...document.querySelectorAll(".bk-row")];
      const blank = rows.filter((r) => {
        const o = r.querySelector(".bk-col-or");
        return o && !o.textContent.replace(/\s|\d/g, "");
      }).length;
      return { rows: rows.length, blank: blank, intro: document.body.innerText };
    });
    check("[homer] the Iliad draws both columns on every row",
      got.rows > 0 && got.blank === 0, got.blank + " of " + got.rows + " rows with an empty Greek cell");
    check("[homer] ...and its front matter no longer says any place stands empty",
      !/stand\s+empty in the Greek/.test(got.intro), "the phrase is gone");
    await page.close();
  }

  /* ================= 6s. the apparatus is not the author's words (E55) =================
     Ihm's marginal references, unwrapped from `<add>`, stood inside Suetonius's own sentences — and
     two of them said something FALSE in Latin: "de Officiis tertio libro 82" is book 82 of a work
     with three, and "ad Brutum 261 oratores enumerans" reads as a count of orators. Nothing else can
     see this. The prose is whole, the tags balance, the chapter is the right length, and a reader who
     does not know the Brutus has 261 sections has no way to tell the reference from the text.

     ASSERTED ON THE RENDERED PAGE rather than on the file, because the claim is about what a reader
     meets; and the second assertion is the one that would catch an over-broad fix, since the sentences
     those references sat in must still be there. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/suetonius-twelve-caesars", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    /* CHAPTER 0 IS THE FRONT MATTER, AND A BOOK OPENS ON IT. Written without this click the first two
       assertions below passed on a page with NO LATIN ON IT AT ALL — the strongest form of the trap
       this file keeps meeting, since a vacuous pass is indistinguishable from a real one in the
       output. Divus Julius is where all eleven references stand, so it is the chapter to ask. */
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "1"); if (t) t.click(); });
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);
    const la = await page.evaluate(() => (document.querySelector(".bk-page") || document.body).innerText);
    check("[suetonius] no marginal reference stands in the Latin",
      !/FPR\s*p\.|frg\.XV|bell\. Gall\. VIII pr\./.test(la), "none of Ihm's page references is printed");
    check("[suetonius] ...and no bare apparatus number sits inside a sentence",
      !/libro 82 semper|ad Brutum 261|eodem Bruto 262/.test(la), "the three numeric ones are gone too");
    check("[suetonius] ...while the sentences that carried them are untouched",
      /de Officiis tertio libro semper/.test(la) && /omitto Calui Licini notissimos uersus/.test(la),
      "both read as Latin again");
    check("[suetonius] ...and the space went with the reference, not the punctuation",
      !/canebantur\s+:/.test(la) && /uulgo canebantur:/.test(la), "no colon left adrift, and the lost space closed");
    await page.close();
  }

  /* ================= 6t. no page furniture standing in the Journey (E55) =================
     Four pieces of the scan's own furniture stood in the prose: two running heads between paragraphs,
     one welded into a sentence, and one that split Richard's note to the reader in half. The worst
     broke the numbered hymn the pilgrims sing between its fifth and sixth verses, which a reader meets
     as a shouted line in the middle of an anthem.

     The last assertion is the one that guards the WIDENING rather than the repair: the rule that
     removes these reads a page number, and admitting dirt after the number also matches "CHAPTER I."
     — so the chapters have to still be there. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/journey-to-the-west", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    /* Counted over the NUMBERED tabs: tab 0 is the front matter, so a bare length is 101. */
    const got = await page.evaluate(() => ({
      chapters: [...document.querySelectorAll(".bk-tab")].filter((t) => +t.dataset.ch >= 1).length,
    }));
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "100"); if (t) t.click(); });
    await page.waitForTimeout(900);
    const ch100 = await page.evaluate(() => (document.querySelector(".bk-page") || document.body).innerText);
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "11"); if (t) t.click(); });
    await page.waitForTimeout(900);
    const ch11 = await page.evaluate(() => (document.querySelector(".bk-page") || document.body).innerText);
    check("[journey] no running head stands in the anthem",
      !/THE PILGRIMS FINISHED WORK/.test(ch100), "chapter 100's own running title is gone");
    check("[journey] ...and the hymn runs from verse 5 to verse 6 unbroken",
      /Shakyamuni/.test(ch100) && /Vairochana/.test(ch100), "both verses are on the page");
    check("[journey] the translator's note is one sentence again",
      /given in Chap\. III\. p\. 38/.test(ch11), "the page break no longer splits it");
    check("[journey] ...and the inscription over the gate is whole",
      /GHOSTS WHO ENTER THE UNDERWORLD/.test(ch11), "its two halves are joined");
    check("[journey] ...while all 100 chapters survive the widened head rule",
      got.chapters === 100, got.chapters + " chapters");
    await page.close();
  }

  /* ================= 6u. the Classic of Tea: a digest, and the Chinese beside it =================
     The page has to SAY it is a condensation and why it may be served, the ten parts have to be tabs, the
     footnotes have to be numbered by the site's own pass (a marker whose note is missing is removed
     silently), and turning the Chinese on has to give one row per part with the same number in both
     columns — the pairing is by part only, so a part that drew no Chinese would show an empty cell. */
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/classic-of-tea", { waitUntil: "load" });
    await page.waitForTimeout(2500);
    const front = await page.evaluate(() => ({
      body: document.body.innerText,
      tabs: [...document.querySelectorAll(".bk-tab")].filter((t) => +t.dataset.ch >= 1).length,
    }));
    check("[classic-of-tea] the book opens, with ten numbered tabs", front.tabs === 10, String(front.tabs));
    check("[classic-of-tea] the page says it is a condensation",
      /condensation/i.test(front.body) && /Translation Digest/.test(front.body), "");
    check("[classic-of-tea] ...and states the licence ground and the limit on it",
      /not\s+renewed/.test(front.body) && /1962/.test(front.body) && /dates are not\s+known/.test(front.body), "");
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "2"); if (t) t.click(); });
    await page.waitForTimeout(900);
    const p2 = await page.evaluate(() => ({
      markers: [...document.querySelectorAll(".bk-prose sup.fn")].length,
      nums: [...document.querySelectorAll(".bk-prose sup.fn")].map((s) => s.textContent.trim()).join(","),
      items: document.querySelectorAll(".bk-notes .src-item").length,
      text: (document.querySelector(".bk-prose") || document.body).innerText,
    }));
    check("[classic-of-tea] Part II's three footnote markers are numbered 1, 2, 3 by the site's own pass",
      p2.markers === 3 && p2.nums === "1,2,3", p2.markers + " [" + p2.nums + "]");
    check("[classic-of-tea] ...with three notes behind them", p2.items === 3, String(p2.items));
    check("[classic-of-tea] Part II reads “one tou, two tous, or three tous”, not the OCR's “ton, torn, tons”",
      /five shengs, one tou, two tous, or three tous/.test(p2.text), "");
    await page.evaluate(() => { const t = [...document.querySelectorAll(".bk-tab")].find((x) => x.dataset.ch === "4"); if (t) t.click(); });
    await page.waitForTimeout(700);
    await page.evaluate(() => document.querySelector("#bkLang").click());
    await page.waitForTimeout(3000);
    const bi = await page.evaluate(() => {
      const box = document.querySelector(".bk-bi");
      const rows = [...document.querySelectorAll(".bk-row")];
      const r = document.querySelector(".bk-row[data-sec='4']");
      const a = r ? r.querySelector(".bk-col-en").getBoundingClientRect() : null;
      const b = r ? r.querySelector(".bk-col-or").getBoundingClientRect() : null;
      return {
        mode: box && box.dataset.lang, rows: rows.length,
        en: r ? r.querySelector(".bk-col-en").innerText : "", zh: r ? r.querySelector(".bk-col-or").innerText : "",
        zhLang: r ? r.querySelector(".bk-col-or").getAttribute("lang") : "",
        side: !!(a && b) && b.x > a.x + 100,
        markEn: r && r.querySelector(".bk-col-en .bk-n") ? r.querySelector(".bk-col-en .bk-n").textContent.trim() : "",
        markZh: r && r.querySelector(".bk-col-or .bk-n") ? r.querySelector(".bk-col-or .bk-n").textContent.trim() : "",
      };
    });
    check("[classic-of-tea] turning the Chinese on sets one row for Part IV, the two columns side by side",
      bi.mode === "both" && bi.rows === 1 && bi.side, JSON.stringify({ mode: bi.mode, rows: bi.rows, side: bi.side }));
    check("[classic-of-tea] ...numbered 4 in both columns", bi.markEn === "4" && bi.markZh === "4", bi.markEn + "/" + bi.markZh);
    check("[classic-of-tea] ...the English holding the tripod stove and the Chinese the 風爐, both complete",
      /ancient tripod/.test(bi.en) && /風爐/.test(bi.zh) && /都籃/.test(bi.zh) && /all-in-one bamboo basket/.test(bi.en), "");
    check("[classic-of-tea] ...the Chinese column is marked lang=zh", /^zh/.test(bi.zhLang), bi.zhLang);
    await page.close();
  }

  /* ================= 7. the switch is a crossfade, not a cut =================
     A regression here is silent in the worst way: the languages still swap, the reader still lands on
     the right passage, and every assertion above still passes — the switch just goes back to being the
     jump it was. So the fade is measured rather than looked at, by sampling the prose's own opacity
     across the press.

     The second assertion is the one that catches a DRIFT rather than a removal: the JS holds the swap
     for BK_FADE and the CSS fades for its own duration, and if those two come apart the reader sees
     the change happen — a flash of the old language at half opacity — which is worse than the cut. It
     is checked by asserting that the first frame carrying the NEW language is a dark one. */
  console.log("\n7. Turning the page over is a crossfade");
  {
    const page = await browser.newPage({ viewport: DESK });
    await watch(page);
    await page.goto(base + "#book/seneca-letters", { waitUntil: "networkidle" });
    await page.evaluate(() => document.querySelectorAll(".bk-tab")[9].click());
    await page.waitForTimeout(300);
    await page.click("#bkLang");                       // first press fetches the original and repaints
    await page.waitForTimeout(2500);

    // every frame for 700ms from the moment of the press: the prose's opacity and which language it holds
    const frames = await page.evaluate(() => new Promise((done) => {
      const seen = [], t0 = performance.now();
      const tick = () => {
        const el = document.querySelector("#bkPage .bk-prose");
        seen.push({ o: el ? +getComputedStyle(el).opacity : null, mode: el ? el.dataset.lang : null });
        if (performance.now() - t0 < 700) requestAnimationFrame(tick); else done(seen);
      };
      document.querySelector("#bkLang").click();
      tick();
    }));
    const min = Math.min(...frames.map((f) => f.o));
    const swap = frames.find((f) => f.mode !== frames[0].mode);
    const rises = frames.filter((f, i) => i && f.o > frames[i - 1].o + 0.02).length;
    check("the prose fades right down rather than cutting", min < 0.05, "min opacity " + min);
    check("...the swap itself happens while nothing is visible",
      !!swap && swap.o < 0.1, swap ? "opacity " + swap.o + " at the swap" : "the language never changed");
    check("...and it comes back over several frames, not in one",
      rises >= 4, rises + " rising frames");
    check("...ending fully visible", frames[frames.length - 1].o > 0.95, String(frames[frames.length - 1].o));
    await page.close();

    // a reader who has asked for less motion is not made to wait out a fade they will not see
    const still = await browser.newPage({ viewport: DESK, reducedMotion: "reduce" });
    await watch(still);
    await still.goto(base + "#book/seneca-letters", { waitUntil: "networkidle" });
    await still.evaluate(() => document.querySelectorAll(".bk-tab")[9].click());
    await still.waitForTimeout(300);
    await still.click("#bkLang");
    await still.waitForTimeout(2500);
    const t0 = Date.now();
    await still.click("#bkLang");
    const mode = await still.evaluate(() => document.querySelector(".bk-bi").dataset.lang);
    const op = await still.evaluate(() => +getComputedStyle(document.querySelector(".bk-prose")).opacity);
    check("[reduced motion] the switch is immediate, not held for a fade",
      mode === "en" && Date.now() - t0 < 120, mode + " after " + (Date.now() - t0) + "ms");
    check("[reduced motion] ...and nothing is left faded out", op > 0.95, String(op));
    await still.close();
  }

  await browser.close();
  server.close();

  /* styles.css @imports the Google Fonts stylesheet and boot asks Supabase for the content overrides;
     no sandbox reaches either, so every run reports a handful of failures that say nothing about this
     code. Filtered by the same reasoning the other suites filter favicon/manifest noise: a real fault
     in the Library would name a file in it.

     HOW AN UNREACHABLE HOST IS SPELLED DEPENDS ON THE SANDBOX, NOT ON THE FAULT. This list was
     written against ERR_CONNECTION_RESET and the run after a container restart reported exactly the
     same two URLs — measured, not assumed — as ERR_CERT_AUTHORITY_INVALID, the egress proxy having
     come back presenting a certificate Chromium will not accept. One environment change, one red
     assertion, and nothing wrong with the Library. Match the whole family. */
  const real = errs.filter((e) => !/favicon|manifest|sw\.js|ServiceWorker|fonts\.(googleapis|gstatic)|ERR_CONNECTION_RESET|ERR_NAME_NOT_RESOLVED|ERR_CERT_|ERR_PROXY_|ERR_TUNNEL_CONNECTION_FAILED|ERR_INTERNET_DISCONNECTED/i.test(e));
  check("no console errors anywhere", real.length === 0, real.slice(0, 3).join(" | "));

  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
