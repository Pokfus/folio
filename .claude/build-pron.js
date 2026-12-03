#!/usr/bin/env node
/* build-pron.js — the Library read-aloud's pronunciation lexicons (docs/library-audiobook-plan.md §4).

     node .claude/build-pron.js              write listen/pron/<id>.js for every book in .claude/book-pron.json, and the index
     node .claude/build-pron.js --check      CI: regenerate in memory, exit 1 when a file differs or is missing
     node .claude/build-pron.js --report <id>   counts and up to 40 accepted / rejected names, with reasons (names only)
     node .claude/build-pron.js --self-test  the romanization rules' own assertions

   WHAT A LEXICON IS: { printed token -> English respelling }, applied by the player to the ENGLISH utterance
   only (listen/segment.js `respell`), so the device's English voice says "Doong Jwaw" for Dong Zhuo instead of
   reading the pinyin as English spelling. The page is never changed.

   DETECTION, per book. A capitalised token is a candidate when every hyphen part parses in one of the book's
   declared systems (pinyin, Wade–Giles — .claude/pron/zh-rules.js). Three filters keep English words out:
     (a) its lower-case form occurs in this book more than a third as often as the capitalised one ("He", "Men");
     (b) it is a WESTERN CAPITAL: capitalised mid-sentence at least twice in the English books NOT configured
         here ("China", "Duke", "Sun");
     (c) RESCUE: a one-syllable token refused only by (b) is kept when it stands directly beside an accepted
         token at least twice ("Sun Quan");
     (d) a name that is also an English word ("He" Jin) is kept only as a pair with its neighbour.
   Overrides (book, then shelf) win; an override equal to its key keeps the familiar English form. Systems are
   declared per book, never guessed. Never hand-edit an output file: change the config or the rules and re-run. */
"use strict";
const fs = require("fs"), path = require("path");
const R = require("./pron/zh-rules.js");
const ROOT = path.resolve(__dirname, "..");
const CONF = JSON.parse(fs.readFileSync(path.join(__dirname, "book-pron.json"), "utf8"));
const OUT_DIR = path.join(ROOT, "listen", "pron");

function loadText(id) {
  global.window = global.window || {};
  window.FOLIO_BOOKS_IN = [];
  const f = path.join(ROOT, "books", id + ".js");
  delete require.cache[f];
  require(f);
  const b = window.FOLIO_BOOKS_IN[0];
  if (!b) throw new Error("no book " + id);
  return (b.chapters || []).map((c) => (c.t || "") + ". " + String(c.html || "")
    .replace(/<sup class="fn"[^>]*><\/sup>/g, "").replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&[a-z#0-9]+;/g, " ")).join("\n");
}

const TOKEN = /[\p{Lu}][\p{L}\p{M}'’ʻ‘]*(?:-[\p{L}\p{M}'’ʻ‘]+)*/gu;
const midSentence = (text, at) => {
  let i = at - 1;
  while (i >= 0 && /\s/.test(text[i])) i--;
  return i >= 0 && /[\p{Ll},;:]/u.test(text[i]);
};
const clean = (t) => t.replace(/['’ʻ‘]+$/, "").replace(/['’]s$/, "");

function westernCaps() {
  const configured = new Set(Object.keys(CONF.books));
  const counts = new Map();
  for (const f of fs.readdirSync(path.join(ROOT, "books"))) {
    const m = f.match(/^([a-z0-9-]+)\.js$/);
    if (!m || configured.has(m[1]) || m[1] === "classic-of-poetry") continue;
    let text;
    try { text = loadText(m[1]); } catch (e) { continue; }
    let x;
    TOKEN.lastIndex = 0;
    while ((x = TOKEN.exec(text))) if (midSentence(text, x.index)) { const t = clean(x[0]); counts.set(t, (counts.get(t) || 0) + 1); }
  }
  const set = new Set();
  counts.forEach((n, t) => { if (n >= 2) set.add(t); });
  return set;
}

function sayFor(tok, systems) {
  for (const s of systems) { const r = R.respellWord(tok, s); if (r) return { say: r, sys: s }; }
  return null;
}

function build(id, western) {
  const cfg = CONF.books[id];
  const text = loadText(id);
  const caps = new Map(), lower = new Map(), adj = new Map();
  let x, prev = null;
  TOKEN.lastIndex = 0;
  while ((x = TOKEN.exec(text))) {
    const t = clean(x[0]);
    caps.set(t, (caps.get(t) || 0) + 1);
    if (prev && prev.end === x.index - 1 && text[x.index - 1] === " ") {
      adj.set(prev.t + " " + t, (adj.get(prev.t + " " + t) || 0) + 1);
    }
    prev = { t: t, end: x.index + x[0].length };
  }
  (text.toLowerCase().match(/[\p{L}\p{M}]+/gu) || []).forEach((w) => lower.set(w, (lower.get(w) || 0) + 1));
  const lowerOnly = new Map();
  // lower-case occurrences: all lower-case word counts minus capitalised ones of the same spelling
  caps.forEach((n, t) => { const lc = t.toLowerCase(); lowerOnly.set(t, Math.max(0, (lower.get(lc) || 0) - n)); });

  const accepted = {}, rejected = [], heldWestern = [];
  caps.forEach((n, t) => {
    const r = sayFor(t, cfg.systems);
    if (!r) return;
    if (lowerOnly.get(t) * 3 > n) { rejected.push([t, "lower-case word"]); return; }
    if (western.has(t)) { heldWestern.push(t); return; }
    accepted[t] = r.say;
  });
  heldWestern.forEach((t) => {
    const r = sayFor(t, cfg.systems);
    const oneSyl = r && r.say.indexOf("-") < 0;
    let beside = 0;
    if (oneSyl) adj.forEach((n, pair) => { const [a, b] = pair.split(" "); if ((a === t && accepted[b]) || (b === t && accepted[a])) beside += n; });
    if (oneSyl && beside >= 2) accepted[t] = r.say;
    else rejected.push([t, "western capital"]);
  });
  /* (d) A name that is ALSO an English word ("He" Jin, "Li" Ru, Ran "You") can never be a one-word entry, or every
     pronoun would be respelt. It is kept as a PAIR with the accepted name beside it, seen at least twice; the
     player matches the longest key first, so the pair wins and the pronoun is untouched. */
  rejected.filter(([, why]) => why === "lower-case word").forEach(([t]) => {
    const r = sayFor(t, cfg.systems);
    if (!r || r.say.indexOf("-") >= 0) return;
    adj.forEach((n, pair) => {
      if (n < 2) return;
      const [a, b] = pair.split(" ");
      if (a === t && accepted[b] && b.indexOf("-") < 0) accepted[pair] = r.say + " " + accepted[b];
      else if (b === t && accepted[a] && a.indexOf("-") < 0) accepted[pair] = accepted[a] + " " + r.say;
    });
  });
  (cfg.skip || []).forEach((t) => delete accepted[t]);
  const ov = Object.assign({}, CONF.shelf.overrides, cfg.overrides || {});
  Object.keys(ov).forEach((k) => {
    if (text.indexOf(k) < 0) return;
    if (k.indexOf(" ") < 0 && ov[k] === k) { delete accepted[k]; return; }   // a familiar form, left alone
    accepted[k] = ov[k];
  });
  return { accepted, rejected };
}

function fileFor(id, words) {
  const cfg = CONF.books[id];
  const keys = Object.keys(words).sort();
  return "/* listen/pron/" + id + ".js — the read-aloud's pronunciation lexicon for this book: " + keys.length + " names.\n" +
    "   Romanization systems: " + cfg.systems.join(", ") + ". Each printed name maps to an English respelling for the\n" +
    "   device's English speech voice (applied to the utterance only; the page is never changed).\n" +
    "   GENERATED by .claude/build-pron.js from .claude/book-pron.json — never hand-edit; change the config and re-run.\n" +
    "   LAZY: bundle \"pron:" + id + "\", loaded by listen/listen.js. */\n" +
    "window.FOLIO_PRON_IN = window.FOLIO_PRON_IN || [];\n" +
    "window.FOLIO_PRON_IN.push({ id: " + JSON.stringify(id) + ", systems: " + JSON.stringify(cfg.systems) + ", words: {\n" +
    keys.map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(words[k])).join(",\n") + "\n} });\n";
}
function indexFile(ids) {
  return "/* listen/pron/index.js — which Library books have a read-aloud pronunciation lexicon (listen/pron/<id>.js).\n" +
    "   GENERATED by .claude/build-pron.js — never hand-edit. Part of the lazy `listen` bundle. */\n" +
    "window.FOLIO_PRON_BOOKS = " + JSON.stringify(ids) + ";\n";
}

function selfTest() {
  const T = [["Zhou", "pinyin", "Joh"], ["Qiu", "pinyin", "Chyoh"], ["Xie", "pinyin", "Shyeh"], ["Dong", "pinyin", "Doong"],
    ["Zhuo", "pinyin", "Jwaw"], ["Yizhou", "pinyin", "Ee-joh"], ["Cao", "pinyin", "Tsow"], ["Quan", "pinyin", "Chwen"],
    ["Xuan", "pinyin", "Shwen"], ["Shandong", "pinyin", "Shahn-doong"], ["Bai", "pinyin", "Bye"], ["Lü", "pinyin", "Lyoo"],
    ["Zigong", "pinyin", "Zuh-goong"], ["Chiung", "wade-giles", "Jyoong"], ["Hsiung", "wade-giles", "Shyoong"],
    ["Tzu", "wade-giles", "Zuh"], ["Ch'in", "wade-giles", "Cheen"], ["Chou", "wade-giles", "Joh"],
    ["Ssu-ma", "wade-giles", "Suh-mah"], ["Kuo", "wade-giles", "Gwaw"], ["Shih", "wade-giles", "Sher"],
    ["Hsi-hsia", "wade-giles", "Shee-shyah"], ["Ko", "wade-giles", "Guh"], ["Yüeh", "wade-giles", "Yweh"]];
  let bad = 0;
  T.forEach(([w, s, want]) => { const got = R.respellWord(w, s); if (got !== want) { bad++; console.log("FAIL  " + w + " (" + s + ") -> " + got + ", want " + want); } });
  ["Heaven", "The", "Master", "England"].forEach((w) => { if (R.respellWord(w, "pinyin")) { bad++; console.log("FAIL  " + w + " parsed as pinyin"); } });
  console.log((T.length + 4 - bad) + " passed, " + bad + " failed");
  return bad === 0;
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) process.exit(selfTest() ? 0 : 1);
  const western = westernCaps();
  const rep = args.indexOf("--report");
  if (rep >= 0) {
    const id = args[rep + 1];
    const { accepted, rejected } = build(id, western);
    const ks = Object.keys(accepted);
    console.log(id + ": " + ks.length + " accepted, " + rejected.length + " rejected");
    console.log("accepted: " + ks.slice(0, 40).map((k) => k + "=" + accepted[k]).join(", "));
    console.log("rejected: " + rejected.slice(0, 40).map(([t, why]) => t + " (" + why + ")").join(", "));
    return;
  }
  const check = args.includes("--check");
  const ids = [], files = {};
  Object.keys(CONF.books).forEach((id) => {
    const { accepted } = build(id, western);
    if (!Object.keys(accepted).length) return;
    ids.push(id);
    files[id + ".js"] = fileFor(id, accepted);
  });
  files["index.js"] = indexFile(ids);
  let stale = 0;
  if (!check) fs.mkdirSync(OUT_DIR, { recursive: true });
  Object.keys(files).forEach((f) => {
    const p = path.join(OUT_DIR, f);
    const have = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
    if (check) { if (have !== files[f]) { stale++; console.log("STALE  listen/pron/" + f); } }
    else if (have !== files[f]) { fs.writeFileSync(p, files[f]); console.log("wrote  listen/pron/" + f + "  " + files[f].length + " bytes"); }
  });
  if (check) {
    console.log(stale ? stale + " stale — run node .claude/build-pron.js" : "ok    " + Object.keys(files).length + " lexicon files current");
    process.exit(stale ? 1 : 0);
  }
}
main();
