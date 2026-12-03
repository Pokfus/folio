#!/usr/bin/env node
/* .claude/book-figures.js — A BOOK'S OWN PICTURES, put back beside its text (Dec 2026, on request).

     node .claude/book-figures.js --write [<id>…]     # (re)generate books/figures/<id>.js from the table
     node .claude/book-figures.js --check             # CI: every anchor resolves once, every file in step

   THE TABLE IS `.claude/book-figures.json`, `{ "<bookId>": { note, pageWidth?, figures: [ … ] } }`.
   `pageWidth` (optional) is the width in pixels of the printed measure in the scans the files were cut
   from: given, each picture is drawn at its printed share of the page (`pw` = w / pageWidth of a 28em
   measure) rather than as wide as the page — Euclid's small diagrams stood beside the text, not across
   it. Without it a picture may fill the measure (Darwin's woodcuts and plates). A ROW may carry its own
   `pageWidth`, which wins over the book's: Ebbinghaus's six figures were cut from the scans at different
   scales (the printed measure is 610 px in one file and 960 in another), so each row states its own. One
   row a picture: `{ ch, after, file, w, h, label, cap, alt, pageWidth? }`.
     · `ch` is the chapter's `n` in books/<id>.js; `after` a phrase that stands in exactly ONE <p>
       of that chapter (tags and note markers ignored) — the picture is drawn after that paragraph.
       A phrase rather than a paragraph number, so a re-import that splits or joins a paragraph
       elsewhere in the chapter cannot quietly move a plate, and one that touches THIS paragraph
       fails --check instead of landing the plate somewhere else.
     · `file` is the Wikimedia Commons file name, `w`/`h` its size in pixels as the file page states
       it. The picture is hot-linked from upload.wikimedia.org exactly as card and glossary pictures
       are (`img-src https:` in _headers); no image is committed to this repository.
     · `label` and `cap` are what the PRINTED book sets under the picture (a plate the edition never
       titled has `cap: ""`; a figure printed with neither, as every one of Euclid's, has both "");
       `alt` says what the picture shows, for a reader who cannot see it.

   WHY A SEPARATE FILE, never a field in books/<id>.js: the book file is sealed by
   `book-emend.lock.json` (its chapters' digest), every highlight a reader has made is an offset into
   its text, and a card quotes passages out of it. A picture that lived in the chapter HTML would move
   all three. As a list beside the text, the prose is byte-for-byte what it was and the reader page
   places the pictures after it has laid the prose out (`bookFigsApply` in app.js), outside the text
   the highlights, the glossary linker and the read-aloud player measure.

   WHAT A PICTURE MAY BE: the edition's own — its plates, woodcuts, maps and diagrams — and never a
   decoration a later printing bound in (the Republic's Venetian frontispiece is "none of it Plato").
   Its licence is read off its Commons page, not assumed, and the table's `note` says where each
   placement and caption was checked. docs/library-feature.md "A book's own pictures".

   Not part of the site. Zero dependencies. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const TABLE = path.join(__dirname, "book-figures.json");
const OUT = path.join(ROOT, "books", "figures");

const args = process.argv.slice(2);
const CHECK = args.includes("--check"), WRITE = args.includes("--write");
if (!CHECK && !WRITE) { console.log("usage: book-figures.js --write [<id>…] | --check"); process.exit(2); }
const only = args.filter((a) => !a.startsWith("--"));

/* ---------- Commons addresses, computed offline ----------
   Commons stores a file under the first one and two hex digits of the MD5 of its name (spaces as
   underscores). A thumbnail is asked for at one of Wikimedia's standard widths, 500 and 960, and a
   file no wider than a width is linked whole at that width (a thumbnail wider than its original is
   an error page). */
function commonsName(file) { return file.replace(/ /g, "_"); }
function commonsUrl(file, width, w) {
  const n = commonsName(file), h = crypto.createHash("md5").update(n).digest("hex");
  const e = encodeURIComponent(n).replace(/%2C/g, ",").replace(/%28/g, "(").replace(/%29/g, ")");
  const base = "https://upload.wikimedia.org/wikipedia/commons/";
  if (!width || w <= width) return base + h[0] + "/" + h.slice(0, 2) + "/" + e;
  return base + "thumb/" + h[0] + "/" + h.slice(0, 2) + "/" + e + "/" + width + "px-" + e;
}
function pageUrl(file) { return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(commonsName(file)).replace(/%2C/g, ","); }

/* ---------- the paragraphs of a chapter, as the reader page counts them ----------
   app.js places a picture after the k-th <p> of the chapter's prose (document order, the count
   `bookParaTexts` uses), so the count here is of the same thing: every <p> of the chapter's html. */
function paraTexts(html) {
  return (html.match(/<p[\s>][\s\S]*?<\/p>/g) || []).map((p) =>
    p.replace(/<sup[\s\S]*?<\/sup>/g, "").replace(/<span class="bk-n"[\s\S]*?<\/span>/g, "")
      .replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim());
}
const norm = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

function loadBook(id) {
  const f = path.join(ROOT, "books", id + ".js");
  if (!fs.existsSync(f)) return null;
  global.window = { FOLIO_BOOKS_IN: [] };
  delete require.cache[require.resolve(f)];
  require(f);
  return window.FOLIO_BOOKS_IN.find((b) => b.id === id) || null;
}

/* the book file carries no title (the catalogue row in app.js does), which left "undefined —" in every header */
function catalogueTitle(id) {
  const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8"), at = app.indexOf('id: "' + id + '",');
  const m = at < 0 ? null : /\n\s*title: "((?:[^"\\]|\\.)*)",/.exec(app.slice(at, at + 400));
  return m ? JSON.parse('"' + m[1] + '"') : id;
}
const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const table = JSON.parse(fs.readFileSync(TABLE, "utf8"));
let bad = 0;
const fail = (id, m) => { bad++; console.log(id + ": " + m); };

function build(id, entry) {
  const b = loadBook(id);
  if (!b) { fail(id, "no books/" + id + ".js"); return null; }
  const rows = [];
  (entry.figures || []).forEach((f, k) => {
    const where = "row " + (k + 1) + " (" + (f.label || f.file) + ")";
    for (const key of ["ch", "after", "file", "w", "h", "alt"]) if (f[key] == null || f[key] === "") fail(id, where + ": no `" + key + "`");
    // a figure the edition printed with no label or caption (Euclid's) says so with `label: ""` — never left out
    if (typeof f.label !== "string") fail(id, where + ": no `label` (\"\" where the edition printed none)");
    if (!/\.(png|jpe?g|gif|svg|tiff?|webp)$/i.test(f.file || "")) fail(id, where + ": `file` is not an image file name");
    const c = b.chapters.find((c) => c.n === f.ch);
    if (!c) { fail(id, where + ": the book has no chapter " + f.ch); return; }
    const ps = paraTexts(c.html).map(norm), want = norm(f.after || "");
    const hits = ps.map((t, i) => (t.includes(want) ? i : -1)).filter((i) => i >= 0);
    if (hits.length !== 1) { fail(id, where + ": `after` stands in " + hits.length + " paragraphs of chapter " + f.ch + " (it must stand in exactly one)"); return; }
    rows.push({ k, n: f.ch, at: hits[0] + 1, f });
  });
  rows.sort((a, z) => a.n - z.n || a.at - z.at || a.k - z.k);
  const pw = entry.pageWidth || 0;
  if (pw && !(pw > 0)) fail(id, "`pageWidth` is not a number of pixels");
  rows.forEach(({ k, f }) => { if (f.pageWidth != null && !(f.pageWidth > 0)) fail(id, "row " + (k + 1) + ": `pageWidth` is not a number of pixels"); });
  const lines = rows.map(({ n, at, f }) => { const rpw = f.pageWidth || pw; return (
    "    { n: " + n + ", at: " + at + ', src: "' + esc(commonsUrl(f.file, 960, f.w)) + '", src500: "' + esc(commonsUrl(f.file, 500, f.w)) +
    '", w: ' + f.w + ", h: " + f.h + (rpw ? ", pw: " + Math.min(1, f.w / rpw).toFixed(3) : "") + ', label: "' + esc(f.label) + '", cap: "' + esc(f.cap || "") + '", alt: "' + esc(f.alt) +
    '", href: "' + esc(pageUrl(f.file)) + '" },'); });
  return "/* " + (b.title || catalogueTitle(id)) + " — the edition's own pictures, " + rows.length + " of them.\n" +
    "   " + (entry.note || "").replace(/\*\//g, "* /") + "\n" +
    "   Source: Wikimedia Commons (each picture's file page, linked from its caption), public domain.\n\n" +
    "   GENERATED by .claude/book-figures.js from .claude/book-figures.json — do not edit by hand.\n" +
    "   LAZY: loaded with bundle \"book:" + id + "\" in app.js (the catalogue row's `figures`). It pushes onto\n" +
    "   window.FOLIO_BOOK_FIGS_IN, as the book file pushes onto FOLIO_BOOKS_IN. `at` is the paragraph of chapter\n" +
    "   `n` a picture follows, counted from 1. */\n" +
    "window.FOLIO_BOOK_FIGS_IN = window.FOLIO_BOOK_FIGS_IN || [];\n" +
    "window.FOLIO_BOOK_FIGS_IN.push({\n" +
    '  id: "' + id + '",\n' +
    "  figs: [\n" + lines.join("\n") + "\n  ],\n});\n";
}

const ids = Object.keys(table).filter((id) => !only.length || only.includes(id));
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
for (const id of ids) {
  const text = build(id, table[id]);
  if (text == null) continue;
  const file = path.join(OUT, id + ".js");
  const cur = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (CHECK) { if (cur !== text) fail(id, "books/figures/" + id + ".js is not what the table makes — run: node .claude/book-figures.js --write " + id); }
  else if (cur !== text) { fs.writeFileSync(file, text); console.log("wrote books/figures/" + id + ".js (" + (table[id].figures || []).length + " pictures)"); }
  else console.log(id + ": unchanged");
}
/* a generated file whose book left the table is stale, and so is a book whose catalogue row does not ask for it */
if (CHECK && !only.length) {
  fs.readdirSync(OUT).filter((f) => f.endsWith(".js")).forEach((f) => {
    if (!table[f.slice(0, -3)]) fail(f.slice(0, -3), "books/figures/" + f + " has no row in book-figures.json");
  });
  const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  for (const id of Object.keys(table)) {
    const at = app.indexOf('id: "' + id + '",');
    const row = at < 0 ? "" : app.slice(at, app.indexOf("\n    },", at));
    if (!/\n\s*figures: true,/.test(row)) fail(id, "its catalogue row in app.js does not say `figures: true`, so the reader never loads the pictures");
  }
}
if (CHECK) { console.log(bad ? bad + " problem(s)" : "book figures: " + ids.length + " book(s) in step"); process.exit(bad ? 1 : 0); }
if (bad) process.exit(1);
