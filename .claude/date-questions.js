#!/usr/bin/env node
/* date-questions.js — the hand-written date questions (2027-01-02, on request: "all questions should be hand
   written", and "the questions follow all the same formulation rules as the original card questions").

     node .claude/date-questions.js dump [file]                 every date row and its question, as a reader sees it (needs Playwright)
     node .claude/date-questions.js show <prefix> <lo> <hi>     the cards still to write: question, rows, background
     node .claude/date-questions.js check <batch.txt>           the rules below; prints each question with its date filled in
     node .claude/date-questions.js put <batch.txt> [...]       check, store in date-clues/<prefix>.js, rebuild the index (needs Playwright)
     node .claude/date-questions.js index                       rebuild date-clues/index.js alone (needs Playwright)
     node .claude/date-questions.js audit                       the rules over every stored question (offline)

   `show` and `check` read the last dump (DATE_DUMP, or date-questions.jsonl in the system temp folder). Run `dump` first.

   A BATCH LINE is   gr-001|Era|The @ lasted through _____, from the first bronze working until …
   `@` is the card's answer ([bull-leaping fresco] for another form of it, a plural or a small letter), `_____` the date, and a
   second row under one label is `Dates#2` (show prints the key to use). <i>…</i> for titles and foreign words; no other markup.

   A DATE QUESTION NOBODY HAS WRITTEN IS NOT ASKED: `dateWritten` in app.js reads date-clues/index.js. A new or re-dated card
   therefore needs its questions written here, and `put` or `index` run, before its dates are studied. */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.join(__dirname, ".."), DIR = path.join(ROOT, "date-clues");
const DUMP = process.env.DATE_DUMP || path.join(os.tmpdir(), "date-questions.jsonl");
const { checkQuestion } = require("./check-questions.js");
const { numberWords } = require("./house-numbers.js");
const { scholarReport } = require("./scholar-names.js");

const cards = (() => { let m; return () => m || (m = new Map(require("./card-io.js").loadCards().cards.map(c => [c.id, c]))); })();
const readDump = f => fs.readFileSync(f || DUMP, "utf8").trim().split("\n").map(l => JSON.parse(l));
const written = x => x.s === "reviewed" || x.s === "clue";
const prefixOf = id => id.replace(/-\d+$/, "");
const file = p => path.join(DIR, p + ".js");
function load(p) { const w = {}; if (fs.existsSync(file(p))) new Function("window", fs.readFileSync(file(p), "utf8"))(w); return w.FOLIO_DATE_CLUES || {}; }

/* ---- the rules ---- */
// the full names of the modern scholars with a glossary entry: a card's own sources need not cite the one it names
const scholars = (() => { let m; return () => m || (m = (() => {
  const w = require("./gloss-io.js").loadGlossary(), T = w.GLOSSARY_TAGS || {}, D = w.GLOSSARY_DATES || {};
  return Object.keys(T).filter(k => T[k].includes("person") && T[k].some(t => /historian|historiography|archaeolog|scholar|egyptolog|sinolog|indolog|linguist/.test(t)) &&
    !/BCE/.test(D[k] || "") && Math.max(0, ...(String(D[k] || "").match(/\d{3,4}/g) || []).map(Number)) > 1800).map(k => k.replace(/_\(.*\)$/, "").replace(/_/g, " ")).filter(n => n.includes(" "));
})()); })();
const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
const BLANK = '<span class="blank">_____</span>';
function faults(card, key, date, text) {
  const out = [], bad = m => out.push(m);
  const t = text.replace(/_+/g, "_"), bare = t.replace(/<\/?i>/g, "");
  if (t.split("_").length !== 2) return ["needs exactly one _____"];
  const names = bare.match(/@|\[[^\]]+\]/g) || [];
  if (names.length !== 1) return ["names the card once, as @ or [another form]; found " + names.length];
  const title = card.answer.replace(/<[^>]+>/g, "");
  const stem = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/[\p{L}\d]{3,}/gu) || [];
  if (names[0] !== "@" && !stem(names[0]).some(w => stem(title).some(v => v.slice(0, 4) === w.slice(0, 4)))) bad("[" + names[0].slice(1, -1) + "] is not a form of “" + title + "”");
  const name = names[0] === "@" ? title : names[0].slice(1, -1);
  const html = t.replace(/@|\[[^\]]+\]/, () => name).replace("_", BLANK), f = [];
  checkQuestion(html, "", f);
  f.forEach(x => bad(x[1]));
  const around = bare.replace(/@|\[[^\]]+\]/, " \u0001 "), [before, after] = around.split("_");
  const n = s => (s.match(/[\p{L}\p{N}\u0001][^\s]*/gu) || []).length;
  if (n(before) < 3) bad("the blank sits in the middle: put at least three words before it");
  if (n(after) < 4) bad("the blank sits in the middle: put at least four words after it");
  if (!/^[\p{Lu}‘“\u0001\s]/u.test(around)) bad("starts with a capital");
  if (/[()—]|\s[–-]\s|\d–|–\d/.test(bare)) bad("no brackets or dashes");
  if (/<(?!\/?i>)/.test(t)) bad("no markup but <i>");
  if (/["']/.test(bare.replace(/@|\[[^\]]+\]/, ""))) bad("curly quotation marks and apostrophes only");
  // no date but the blank, and none of the blank's own
  if (new RegExp("\\b(?:1\\d{3}|20\\d{2})s?\\b|\\b\\d[\\d,]*s? ?(?:BCE|CE|BP|AD|BC)\\b|\\b(?:century|millennium|millennia)\\b|\\byears ago\\b|\\b\\d{1,2} (?:" + MONTH + ")\\b|\\b(?:January|February|April|June|July|August|September|October|November|December)\\b|\\b(?:in|of|early|late|mid|during|by|until|since) (?:March|May)\\b").test(around.replace(/\bAugust (?=[A-Z])/g, ""))) bad("no date but the blank");
  for (const d of date.match(/\d{3,}/g) || []) if (around.includes(d)) bad("gives away " + d);
  for (const w of numberWords(around)) bad("numerals from 11 up: " + w);
  // Psychology and Philosophy may name researchers, as on their cards
  if (!/^(?:ps|phi)-/.test(card.id)) for (const w of new Set([...scholarReport({ ...card, abstract: around }).flagged.map(s => s.name), ...scholars().filter(s => around.includes(s))])) bad("names a modern scholar: " + w);
  // the words round the blank must fit the date
  const word = (before.trim().split(/\s+/).pop() || "").toLowerCase(), first = (after.trim().split(/\s+/)[0] || "");
  const day = new RegExp("^\\d{1,2} (?:" + MONTH + ")").test(date), the = /^(?:(?:early|late|mid|mid-)[ -])?(?:\d{1,2}(?:st|nd|rd|th)\b|\d{2,4}s\b)/i.test(date), year = /^(?:c\. )?\d{1,4}(?: BCE| CE)?$/.test(date);
  if (day && /^(?:in|the)$/.test(word)) bad("“" + word + " " + date + "” does not read");
  if (!day && word === "on") bad("“on " + date + "” does not read");
  if (/^c\./.test(date) && /^(?:about|around|roughly|approximately)$/.test(word)) bad("“" + word + " " + date + "” says about twice");
  if (the && /^(?:in|during|by|from|until|to|of|since|after|before|around)$/.test(word)) bad("write “" + word + " the _____” before " + date);
  if (year && word === "the") bad("“the " + date + "” does not read");
  if (/ago$/.test(date) && word === "in") bad("“in " + date + "” does not read");
  if (/^(?:BCE|CE|AD|BC)\b/.test(first) && /(?:BCE|CE)$/.test(date)) bad("the era is already in the date");
  const all = (before + date + after).replace(/\u0001/g, name);
  if ([...all.replace(/\b(that that|had had)\b/g, "").matchAll(/\b(\p{L}+) (\1)\b/giu)].some(m => /^\p{Ll}/u.test(m[2]))) bad("a word is doubled");
  if (/\bthe (?:the|a|an)\b|\ba (?:the|an)\b/i.test(all)) bad("two articles together");
  if (/\s{2,}|\s[,.;]/.test(bare)) bad("stray space");
  if (/\b(?:chronolog|timeline|data section|this card|the card)\b/i.test(around)) bad("no talk about the card");
  return out;
}
const fill = (card, date, text) => text.replace(/@|\[([^\]]+)\]/, (m, a) => a || card.answer).replace(/_+/, "[" + date + "]");

function parse(f) {
  return fs.readFileSync(f, "utf8").split("\n").map(l => l.trim()).filter(l => l && l[0] !== "#").map(l => { const [id, key, ...t] = l.split("|"); return { id, key, text: t.join("|").trim() }; });
}
function check(f, quiet) {
  const rows = new Map(readDump().map(x => [x.id + "|" + x.k, x])), seen = new Set(), texts = new Set();
  let n = 0; const good = [];
  for (const b of parse(f)) {
    const row = rows.get(b.id + "|" + b.key), card = cards().get(b.id);
    const bad = !card || !row ? ["no such card or row"] : faults(card, b.key, row.d, b.text);
    if (seen.has(b.id + "|" + b.key)) bad.push("written twice");
    if (texts.has(b.text)) bad.push("same text as another");
    seen.add(b.id + "|" + b.key); texts.add(b.text);
    if (bad.length) { n++; console.log("FAULT " + b.id + "|" + b.key + "  " + bad.join("; ") + "\n      " + b.text); }
    else { good.push(b); if (!quiet) console.log(b.id + "  " + fill(card, row.d, b.text)); }
  }
  const ids = new Set(parse(f).map(b => b.id)), missing = [...rows.values()].filter(x => ids.has(x.id) && !written(x) && !seen.has(x.id + "|" + x.k));
  for (const x of missing) console.log("MISSING " + x.id + "|" + x.k);
  console.log(good.length + " good, " + n + " at fault, " + missing.length + " missing");
  return { good, bad: n };
}

function show(p, lo, hi) {
  const plain = s => (s || "").replace(/<sup.*?<\/sup>/g, "").replace(/<(?!\/?i>)[^>]+>/g, "").replace(/\s+/g, " "), by = {};
  for (const x of readDump()) { const n = +x.id.slice(p.length + 1); if (prefixOf(x.id) === p && n >= +lo && n <= +hi) (by[x.id] = by[x.id] || []).push(x); }
  for (const id in by) {
    if (by[id].every(written)) continue;
    const c = cards().get(id);
    console.log("\n## " + id + "  " + c.answer + "\nQ  " + plain(c.question));
    for (const x of by[id]) console.log(written(x) ? "   (written) " + x.k : "-  " + id + "|" + x.k + "|   date: " + x.d + (x.t !== x.d ? "   row: " + x.t : "") + (x.c ? " / " + x.c : ""));
    const keys = by[id].flatMap(x => [...(x.d.match(/\d{2,}/g) || []), ...(x.l + " " + x.t).split(/[^\p{L}]+/u).filter(w => w.length > 5)]);
    console.log("B  " + plain(c.abstract).split(/(?<=[.])\s+(?=[\p{Lu}‘“<])/u).filter((s, i) => i < 2 || keys.some(w => s.includes(w))).join(" "));
  }
}

async function dump(out) {
  const { chromium } = require("playwright"), host = "http://localhost:1";
  const b = await chromium.launch();
  try {
    const p = await b.newPage(); p.setDefaultTimeout(120000);
    p.on("pageerror", e => console.error(e.message));
    await p.route("**/*", r => {
      const u = new URL(r.request().url()); if (u.origin !== host) return r.abort();
      const f = path.join(ROOT, u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname));
      if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
      if (u.pathname !== "/app.js") return r.fulfill({ path: f });
      let a = fs.readFileSync(f, "utf8");
      const tag = (s, y) => { if (!a.includes(s)) throw Error("date-questions: app.js no longer has “" + s + "”"); a = a.replace(s, () => y); };
      tag(": fits(reviewed))) return reviewed;", ": fits(reviewed))) { window.SRC = 'reviewed'; return reviewed; }");
      tag("if (clue && fits(clue)) return clue;", "if (clue && fits(clue)) { window.SRC = 'clue'; return clue; }");
      return r.fulfill({ contentType: "text/javascript", body: a.replace(/\}\)\(\);\s*$/, "window.T = { CARDS, worldDateRows, worldDateQuestion, reviewKey, ensureData, dateCluesBundle };})();") });
    });
    await p.goto(host + "/#home"); await p.waitForFunction(() => !!window.T);
    const rows = await p.evaluate(async files => {
      await T.ensureData("derivativeClues");
      for (const f of files) if (!window.DATE_CLUES_INDEX?.files.includes(f)) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "date-clues/" + f + ".js"; s.onload = ok; s.onerror = no; document.head.append(s); });
        else if (!await T.ensureData(T.dateCluesBundle(f + "-001"))) throw Error("date-clues/" + f + ".js did not load");
      const o = [];
      for (const c of T.CARDS) { const all = T.worldDateRows(c); for (const r of all) { window.SRC = "gen"; const q = T.worldDateQuestion(c, r); o.push({ id: c.id, k: T.reviewKey(all, r), l: r.label, d: r.answer, t: r.text, c: r.continuation, s: window.SRC, q: q.replace(/<[^>]+>/g, "") }); } }
      return o;
    }, files());
    fs.writeFileSync(out || DUMP, rows.map(x => JSON.stringify(x)).join("\n") + "\n");
    return rows;
  } finally { await b.close(); }
}
const files = () => fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith(".js") && f !== "index.js").map(f => f.slice(0, -3)).sort() : [];

async function index() {
  const rows = await dump(), bits = {}, at = {};
  for (const x of rows) { const p = prefixOf(x.id), n = +x.id.slice(p.length + 1), i = (at[x.id] = (at[x.id] ?? -1) + 1); const a = bits[p] = bits[p] || []; a[n] = (a[n] || 0) | (written(x) ? 1 << i : 0); }
  const o = { files: files() };
  for (const p of Object.keys(bits).sort()) { const s = Array.from(bits[p], v => (v || 0).toString(16)).join("").replace(/0+$/, ""); if (s) o[p] = s; }
  fs.writeFileSync(path.join(DIR, "index.js"), "/* Which date questions are written: one hex digit per card number, one bit per date row. GENERATED by .claude/date-questions.js. */\nwindow.DATE_CLUES_INDEX = " + JSON.stringify(o).replace(/,"/g, ',\n"') + ";\n");
  const left = rows.filter(x => !written(x)).length;
  console.log((rows.length - left) + " date questions written, " + left + " still hidden");
  return rows;
}
async function put(batches) {
  const new_ = []; let bad = 0;
  // --good stores the batches without a fault and names the others
  const some = batches[0] === "--good"; if (some) batches = batches.slice(1);
  for (const f of batches) { const r = check(f, true); if (some && r.bad) { console.log("SKIPPED " + f); continue; } if (some) console.log("STORED " + f); bad += r.bad; new_.push(...r.good); }
  if (bad) { console.error("nothing stored: fix the faults first"); process.exit(1); }
  fs.mkdirSync(DIR, { recursive: true });
  for (const p of new Set(new_.map(b => prefixOf(b.id)))) {
    const all = load(p);
    for (const b of new_) if (prefixOf(b.id) === p) (all[b.id] = all[b.id] || {})[b.key] = b.text.replace(/_+/, "_");
    const ids = Object.keys(all).sort((a, b) => a.slice(p.length + 1) - b.slice(p.length + 1));
    fs.writeFileSync(file(p), "/* The date questions of the " + p + "- cards, written by hand. @ is the card's name, _ the date. Write with .claude/date-questions.js. */\nObject.assign(window.FOLIO_DATE_CLUES = window.FOLIO_DATE_CLUES || {}, {\n" + ids.map(i => JSON.stringify(i) + ": " + JSON.stringify(all[i])).join(",\n") + "\n});\n");
  }
  const rows = new Map((await index()).map(x => [x.id + "|" + x.k, x]));
  const refused = new_.filter(b => !written(rows.get(b.id + "|" + b.key)));
  for (const b of refused) console.log("REFUSED BY THE APP " + b.id + "|" + b.key + "  " + b.text);
  if (refused.length) process.exit(1);
}
function audit() {
  const data = require("./card-io.js").loadCards();
  const byId = new Map(data.cards.map(c => [c.id, c]));
  const { dates } = require("./question-rows.js").questionRows(data);
  let n = 0, bad = 0;
  for (const p of files()) for (const [id, qs] of Object.entries(load(p))) for (const [k, text] of Object.entries(qs)) {
    const c = byId.get(id), date = dates.get(id + "|" + k);
    const f = !c ? ["no such card"] : !date ? ["the card has no date row “" + k + "”"] : faults(c, k, date, text);
    n++; if (f.length) { bad++; console.log(id + "|" + k + "  " + f.join("; ") + "\n      " + text); }
  }
  console.log(n + " stored date questions, " + bad + " at fault"); process.exit(bad ? 1 : 0);
}

module.exports = { faults };
if (require.main === module) {
  const [cmd, ...a] = process.argv.slice(2), fail = e => { console.error(e); process.exit(1); };
  if (cmd === "dump") dump(a[0]).then(r => console.log(r.length + " rows"), fail);
  else if (cmd === "show") show(...a);
  else if (cmd === "check") process.exit(check(a[0]).bad ? 1 : 0);
  else if (cmd === "put") put(a).catch(fail);
  else if (cmd === "index") index().catch(fail);
  else if (cmd === "audit") audit();
  else { console.error("dump | show | check | put | index | audit"); process.exit(1); }
}
