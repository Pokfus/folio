#!/usr/bin/env node
"use strict";
/*
  forms-table-fix.js — A WORD'S FORMS ARE A TABLE, in every language deck (Nov 2026). Standalone Node
  helper, zero deps. Not part of the site.

    node .claude/decks/forms-table-fix.js [--check]

  WHAT IT IS FOR. The request (2026-11-28): "conjugations should always be in table format", first for
  Turkish, then "in all language collections". Every generator on the shelf writes a word's short
  paradigm — a verb's tenses, a noun's plural and cases, the principal parts — as the Forms row:
    <div class="uc-forms"><span class="uc-fi"><span class="uc-fl">label</span>form …</span>…</div>
  and every card.css laid it out as a wrapping line of labelled words, which on a card reads as a
  paragraph. The JLPT decks' Conj field (`.uc-conj > .uc-cj`, label / form / romaji stacked) was a
  column of blocks, not a table either. The full conjugation grids (`.uc-cjg`, `.uc-cj-grid`) already
  are tables and are not touched.

  HOW. CSS only — the cards are not edited, so no card id, schedule or "card corrected" count moves. A
  real <table> cannot ship (`SANITIZE_TAGS` unwraps it), so the block lays the existing spans out with
  CSS tables: `.uc-forms` is the table, each `.uc-fi` a row, its `.uc-fl` the label cell, and whatever
  follows the label (the form, a transliteration `.uc-fr`, a script span) falls into ONE anonymous cell
  — which is why this is `display: table`, not a grid: a grid would make a transliteration a third
  column on some cards and not others. Every selector is under `.uc-forms` / `.uc-conj`, and the block
  is APPENDED, so it wins over each card.css's own row rules without editing 40 files that differ.

  The block sits between the two marker comments and is replaced whole on a re-run (idempotent). It is
  written into every deck type whose CSS styles `.uc-forms` (and the JLPT block into types styling
  `.uc-cjl`). A generator re-run writes its own card.css without the block: run this after it, then
  `node .claude/build-lang-decks.js`, which REFUSES a deck that shows forms without the block.
  `--check` writes nothing and exits 1 when a deck would change.
*/
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "..", "decks");
const CHECK = process.argv.includes("--check");
const BEGIN = "/* forms-table:begin (.claude/decks/forms-table-fix.js) */";
const END = "/* forms-table:end */";

const FORMS = `
.uc-forms {
  display: table;
  border-collapse: collapse;
  width: auto;
  max-width: 100%;
  margin: 12px auto 0;
  text-align: left;
}
.uc-forms .uc-fi {
  display: table-row;
  margin: 0;
}
.uc-forms .uc-fi + .uc-fi {
  margin: 0;
  border-top: 1px solid var(--rule, rgba(0,0,0,0.10));
}
.uc-forms .uc-fl {
  display: table-cell;
  margin: 0;
  padding: 4px 16px 4px 0;
  text-align: right;
  vertical-align: middle;
}
`;
const CONJ = `
.uc-conj:has(> .uc-cj) {
  display: table;
  border-collapse: collapse;
  width: auto;
  max-width: 100%;
  margin: 12px auto 0;
  text-align: left;
}
.uc-conj > .uc-cj {
  display: table-row;
  line-height: 1.5;
  text-align: left;
}
.uc-conj > .uc-cj + .uc-cj {
  border-top: 1px solid var(--rule, rgba(0,0,0,0.10));
}
.uc-conj > .uc-cj > .uc-cjl {
  display: table-cell;
  padding: 5px 16px 5px 0;
  text-align: right;
  vertical-align: middle;
}
`;
exports.BEGIN = BEGIN;

function blockFor(css) {
  const strip = css.split(BEGIN)[0];
  const parts = [];
  if (/\.uc-forms\b/.test(strip)) parts.push(FORMS);
  if (/\.uc-cjl\b/.test(strip)) parts.push(CONJ);
  return parts.length ? BEGIN + parts.join("") + END + "\n" : "";
}
function withBlock(css) {
  const i = css.indexOf(BEGIN);
  let base = css;
  if (i >= 0) {
    const j = css.indexOf(END, i);
    base = css.slice(0, i) + (j >= 0 ? css.slice(j + END.length).replace(/^\n/, "") : "");
  }
  const b = blockFor(base);
  if (!b) return base;
  return base.replace(/\n*$/, "\n") + b;
}
exports.withBlock = withBlock;

if (require.main === module) {
  let changed = 0, types = 0;
  for (const f of fs.readdirSync(DIR).filter((n) => n.endsWith(".folio-deck.json")).sort()) {
    const p = path.join(DIR, f);
    const raw = fs.readFileSync(p, "utf8");
    if (raw.indexOf("uc-forms") < 0 && raw.indexOf("uc-cjl") < 0) continue;
    const d = JSON.parse(raw);
    const py = /^\{"[^"]+": /.test(raw);
    const ser = (o) => (py ? pyDump(o) : JSON.stringify(o)) + (raw.endsWith("\n") ? "\n" : "");
    if (ser(d) !== raw) { console.error("! " + f + " does not round-trip through its serialiser — not touched"); process.exitCode = 1; continue; }
    let dirty = false;
    for (const t of Object.values((d.meta && d.meta.types) || {})) {
      if (!t || typeof t.css !== "string") continue;
      const next = withBlock(t.css);
      if (next.indexOf(BEGIN) >= 0) types++;
      if (next !== t.css) { t.css = next; dirty = true; }
    }
    if (!dirty) continue;
    changed++;
    if (CHECK) { console.log("would change " + f); continue; }
    /* the deck files are written by two serialisers on the shelf — Python's json.dumps (", " and ": ")
       and JSON.stringify (no spaces). Keep whichever this file already uses, so the diff is the CSS;
       a file neither reproduces byte for byte was refused above. */
    fs.writeFileSync(p, ser(d));
    console.log("wrote " + f);
  }
  console.log((CHECK ? "check: " : "") + changed + " deck(s) " + (CHECK ? "out of date" : "changed") + "; " + types + " type(s) carry the block");
  if (CHECK && changed) process.exit(1);
}

/* Python's json.dumps(ensure_ascii=False) with its default separators. */
function pyDump(v) {
  if (Array.isArray(v)) return "[" + v.map(pyDump).join(", ") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).map((k) => JSON.stringify(k) + ": " + pyDump(v[k])).join(", ") + "}";
  return pyStr(v);
}
function pyStr(v) {
  // the same escapes as JSON.stringify for strings and integers; a float or an odd character that
  // differs is caught by the round-trip check before anything is written
  return JSON.stringify(v);
}
