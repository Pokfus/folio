#!/usr/bin/env node
/* fact-questions.js — the hand-written fact questions (2027-01-02, on request: "all questions should be hand written"): one for
   each thing a card's data section states that is not one of its dates. date-questions.js is the same for the dates.

     node .claude/fact-questions.js dump [file]                 every fact row and its question, as a reader sees it (needs Playwright)
     node .claude/fact-questions.js show <prefix> <lo> <hi>     the cards still to write: question, data section, rows, background
     node .claude/fact-questions.js check <batch.txt>           the rules below; prints each question with its fact filled in
     node .claude/fact-questions.js put [--good] <batch.txt>…   check, store in fact-clues/<prefix>.js, rebuild the index (needs Playwright)
     node .claude/fact-questions.js index                       rebuild fact-clues/index.js alone (needs Playwright)
     node .claude/fact-questions.js audit                       the rules over every stored question (offline)

   `show` and `check` read the last dump (FACT_DUMP, or fact-questions.jsonl in the system temp folder). Run `dump` first.

   A BATCH LINE is   us-385|Opened|The @ began business in the city of _____, where its marble headquarters …
   `@`, `[another form]`, `_____` and <i>…</i> are as in docs/date-questions.md. Two more forms:
     id|key|question|answer     a shorter answer, when the row's own is a fragment ("Jamestown, founded" → "Jamestown"). Its words come from the row.
     id|key|-|reason            a row not worth a question (it repeats another row, or nothing sensible can be blanked). It is never asked.

   A FACT QUESTION NOBODY HAS WRITTEN IS NOT ASKED: `factWritten` in app.js reads fact-clues/index.js. The boxes of the geography and
   artwork cards (population, area, material) and a flag's design have one wording a label, in FIGURE_QUESTIONS (derivative-clues.js). */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.join(__dirname, ".."), DIR = path.join(ROOT, "fact-clues");
const DUMP = process.env.FACT_DUMP || path.join(os.tmpdir(), "fact-questions.jsonl");
const { faults: common } = require("./date-questions.js");

const cards = (() => { let m; return () => m || (m = new Map(require("./card-io.js").loadCards().cards.map(c => [c.id, c]))); })();
const readDump = f => fs.readFileSync(f || DUMP, "utf8").trim().split("\n").map(l => JSON.parse(l));
const prefixOf = id => id.replace(/-\d+$/, "");
const file = p => path.join(DIR, p + ".js");
function load(p) { const w = {}; if (fs.existsSync(file(p))) new Function("window", fs.readFileSync(file(p), "utf8"))(w); return w.FOLIO_FACT_CLUES || {}; }
const files = () => fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith(".js") && f !== "index.js").map(f => f.slice(0, -3)).sort() : [];
const plain = s => (s || "").replace(/<sup.*?<\/sup>/g, "").replace(/&KN\{([^}]+)\}/g, "$1").replace(/<(?!\/?i>)[^>]+>/g, "").replace(/\s+/g, " ").trim();

/* ---- the rules: those of the date questions, and what only a fact can break ---- */
const SMALL = new Set("about after against among around before between during first from into later other over their them then there these they this those through under until were when where which while with".split(" "));
const wordsOf = s => (plain(s).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/[\p{L}]{4,}/gu) || []).filter(w => !SMALL.has(w));
const stem = w => w.length > 6 ? w.slice(0, 6) : w.replace(/s$/, "");
function faults(card, key, row, text, answer) {
  const a = answer || row.a, out = common(card, key, a, text), bad = m => out.push(m);
  if (answer) {
    const from = new Set((plain(row.c + " " + row.b + " " + row.a + " " + row.f).toLowerCase().match(/[\p{L}\d]+/gu) || []));
    const not = (answer.toLowerCase().match(/[\p{L}\d]+/gu) || []).filter(w => !from.has(w));
    if (not.length) bad("the answer may only use the row's own words, not “" + not.join(", ") + "”");
  }
  if (!/_/.test(text)) return out;
  const around = text.replace(/@|\[[^\]]+\]/, " ").replace(/<\/?i>/g, "");
  const title = new Set(wordsOf(card.answer).map(stem)), mine = [...new Set(wordsOf(a).map(stem))].filter(w => !title.has(w)), have = new Set(wordsOf(around).map(stem));
  const given = mine.filter(w => have.has(w));
  if (mine.length && given.length / mine.length >= 0.5) bad("gives the answer away: " + given.join(", "));
  const before = around.split(/_+/)[0].trim().toLowerCase(), last = before.split(/\s+/).pop(), first = plain(a).toLowerCase().split(/\s+/)[0];
  if (last === first) bad("“" + last + " " + first + "”: a word is doubled at the blank");
  if (/^(?:the|a|an|its|his|her|their)$/.test(last) && /^(?:the|a|an|its|his|her|their)$/.test(first)) bad("“" + last + " " + first + "”: two articles at the blank");
  if (last === "a" && /^[aeio]|^(?:8|11|18)\b/.test(first) && !/^(?:one|eu|uni)/.test(first)) bad("“a " + first + "” does not read");
  if (last === "an" && /^[bcdfgjklmnpqrstvwxyz]/.test(first) && plain(a)[0] === plain(a)[0].toLowerCase()) bad("“an " + first + "” does not read");
  const PREPS = /^(?:in|on|at|by|from|to|of|for|with|under|near|as)$/;
  if (PREPS.test(last) && PREPS.test(first)) bad("“" + last + " " + first + "”: two prepositions at the blank");
  return out;
}
const fill = (card, a, text) => text.replace(/@|\[([^\]]+)\]/, (m, x) => x || card.answer).replace(/_+/, "[" + a + "]");

function parse(f) {
  return fs.readFileSync(f, "utf8").split("\n").map(l => l.trim()).filter(l => l && l[0] !== "#").map(l => { const [id, key, text, answer] = l.split("|").map(s => s.trim()); return { id, key, text: text || "", answer: answer || "" }; });
}
function check(f, quiet) {
  const rows = new Map(readDump().map(x => [x.id + "|" + x.k, x])), seen = new Set(), texts = new Set(), good = [];
  let n = 0, skipped = 0;
  for (const b of parse(f)) {
    const at = b.id + "|" + b.key, row = rows.get(at), card = cards().get(b.id);
    const bad = !card || !row ? ["no such card or row"] : b.text === "-" ? (b.answer.length < 8 ? ["say why it is not asked"] : []) : faults(card, b.key, row, b.text, b.answer);
    if (seen.has(at)) bad.push("written twice");
    if (b.text !== "-" && texts.has(b.text)) bad.push("same text as another");
    seen.add(at); texts.add(b.text);
    if (bad.length) { n++; console.log("FAULT " + at + "  " + bad.join("; ") + "\n      " + b.text + (row ? "   → " + (b.answer || row.a) : "")); continue; }
    good.push(b);
    if (b.text === "-") { skipped++; if (!quiet) console.log(b.id + "  NOT ASKED " + b.key + ": " + b.answer); }
    else if (!quiet) console.log(b.id + "  " + fill(card, plain(b.answer || row.a), b.text));
  }
  const ids = new Set([...seen].map(s => s.split("|")[0])), missing = [...rows.values()].filter(x => ids.has(x.id) && x.s === "none" && !seen.has(x.id + "|" + x.k));
  for (const x of missing) console.log("MISSING " + x.id + "|" + x.k);
  console.log(good.length + " good (" + skipped + " not asked), " + n + " at fault, " + missing.length + " missing");
  return { good, bad: n };
}

function show(p, lo, hi) {
  const by = new Map(), out = [], done = load(p);
  for (const x of readDump()) { const n = +x.id.slice(p.length + 1); if (prefixOf(x.id) === p && n >= +lo && n <= +hi && x.s === "none" && !(done[x.id] && x.k in done[x.id])) by.set(x.id, [...(by.get(x.id) || []), x]); }
  for (const [id, rows] of by) {
    const c = cards().get(id), data = [];
    for (const [, label, v, sub] of c.answerDate.matchAll(/<span class="dt-k">([\s\S]*?)<\/span>\s*<span class="dt-v">([\s\S]*?)<\/span>(?!\s*<\/span>)|<span class="dt-sub">([\s\S]*?)<\/span>/g)) { const t = plain(v || sub); if (!t) continue; label && plain(label) ? data.push(plain(label) + ": " + t) : data.push((data.pop() || "") + " / " + t); }
    out.push("\n## " + id + "  " + c.answer, "Q  " + plain((c.question || "").replace(/<span class="blank">.*?<\/span>/, "@")), "D  " + (data.length ? data.join(" ; ") : plain(c.answerDate)));
    for (const x of rows) out.push("-  " + id + "|" + x.k + "|   answer: " + x.a);
    // the opening sentence, and the six that speak most of the rows
    const own = new Set(wordsOf(c.answer).map(stem)), keys = [...new Set(rows.flatMap(x => wordsOf(x.l + " " + x.a + " " + x.b + " " + x.f).map(stem)))].filter(k => !own.has(k)), nums = [...new Set(rows.flatMap(x => (x.b + x.a + x.f + x.c).match(/\d{2,}/g) || []))];
    const all = plain(c.abstract).split(/(?<=[.])\s+(?=[\p{Lu}‘“<])/u).map((s, i) => { const h = new Set(wordsOf(s).map(stem)); return { s, i, n: i ? keys.filter(k => h.has(k)).length + nums.filter(n => s.includes(n)).length : 99 }; });
    out.push("B  " + all.filter(x => x.n).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, 7).sort((a, b) => a.i - b.i).map(x => x.s).join(" "));
  }
  console.log(out.join("\n"));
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
      return r.fulfill({ contentType: "text/javascript", body: fs.readFileSync(f, "utf8").replace(/\}\)\(\);\s*$/, "window.T = { CARDS, derivativeRows, factAsked, factKeyOf, ensureData, stripHtml };})();") });
    });
    await p.goto(host + "/#home"); await p.waitForFunction(() => !!window.T);
    const rows = await p.evaluate(async files => {
      await T.ensureData("derivativeClues");
      for (const f of files) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "fact-clues/" + f + ".js"; s.onload = ok; s.onerror = no; document.head.append(s); });
      const o = [];
      for (const c of T.CARDS) for (const r of T.derivativeRows(c)) {
        if (!r.kind) continue;
        const q = T.factAsked(c, r), s = q.by;
        o.push({ id: c.id, k: T.factKeyOf(c, r), kind: r.kind, l: r.label, b: r.before || "", a: r.answer, f: r.after || "", c: r.context || "", s, ...(s === "none" || s === "off" ? {} : { q: T.stripHtml(q.html) }) });
      }
      return o;
    }, files());
    fs.writeFileSync(out || DUMP, rows.map(x => JSON.stringify(x)).join("\n") + "\n");
    return rows;
  } finally { await b.close(); }
}

/* One base-36 digit a card number: how many fact rows the card has, when every one of them is written. A card with some left out is in `part`,
   a hex mask of the rows that are written. A card whose rows change in number no longer matches its digit, and its questions wait. */
async function index() {
  const rows = await dump(), by = {};
  for (const x of rows) (by[x.id] = by[x.id] || []).push(x.s !== "none" && x.s !== "off");
  const at = {}, part = {};
  for (const [id, w] of Object.entries(by)) {
    const p = prefixOf(id), a = at[p] = at[p] || [];
    if (w.every(Boolean)) a[+id.slice(p.length + 1)] = w.length.toString(36);
    else if (w.some(Boolean)) part[id] = w.reduce((m, x, i) => m + (x ? 2 ** i : 0), 0).toString(16);
  }
  const o = { files: files(), part };
  for (const p of Object.keys(at).sort()) o[p] = Array.from(at[p], v => v || "0").join("");
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(path.join(DIR, "index.js"), "/* Which fact questions are written: how many a card has, one base-36 digit per card number; `part` masks a card with some left out.\n   GENERATED by .claude/fact-questions.js. */\nwindow.FACT_CLUES_INDEX = " + JSON.stringify(o) + ";\n");
  const n = s => rows.filter(x => x.s === s).length;
  console.log(rows.length - n("none") - n("off") + " fact questions written, " + n("off") + " not asked on purpose, " + n("none") + " still hidden");
  return rows;
}
async function put(batches) {
  const new_ = []; let bad = 0;
  const some = batches[0] === "--good"; if (some) batches = batches.slice(1);   // stores every question without a fault and names the rest
  for (const f of batches) { const r = check(f, true); if (!some) bad += r.bad; new_.push(...r.good); }
  if (bad) { console.error("nothing stored: fix the faults first"); process.exit(1); }
  // a flag is carded twice, to name and to draw, with one data section
  for (const b of new_.filter(b => /^fl-/.test(b.id))) { const t = b.id.replace("fl-", "fd-"), c = cards().get(t); if (c && c.answerDate === cards().get(b.id).answerDate) new_.push({ ...b, id: t }); }
  fs.mkdirSync(DIR, { recursive: true });
  for (const p of new Set(new_.map(b => prefixOf(b.id)))) {
    const all = load(p);
    for (const b of new_) if (prefixOf(b.id) === p) (all[b.id] = all[b.id] || {})[b.key] = b.text === "-" ? 0 : b.answer ? [b.text.replace(/_+/, "_"), b.answer] : b.text.replace(/_+/, "_");
    const ids = Object.keys(all).sort((a, b) => a.slice(p.length + 1) - b.slice(p.length + 1));
    fs.writeFileSync(file(p), "/* The fact questions of the " + p + "- cards, written by hand. @ is the card's name, _ the fact; 0 is a row not asked. Write with .claude/fact-questions.js. */\nObject.assign(window.FOLIO_FACT_CLUES = window.FOLIO_FACT_CLUES || {}, {\n" +
      ids.map(id => JSON.stringify(id) + ": " + JSON.stringify(all[id])).join(",\n") + "\n});\n");
  }
  await index();
}
function audit() {
  const rows = fs.existsSync(DUMP) ? new Map(readDump().map(x => [x.id + "|" + x.k, x])) : new Map(); let n = 0, bad = 0;
  for (const p of files()) for (const [id, qs] of Object.entries(load(p))) for (const [k, v] of Object.entries(qs)) {
    const c = cards().get(id), label = k.replace(/#\d+$/, ""), [text, answer] = Array.isArray(v) ? v : [v, ""], row = rows.get(id + "|" + k);
    n++; if (!c || v === 0 && c.answerDate.includes(">" + label + "<")) { if (!c) { bad++; console.log(id + "  no such card"); } continue; }
    const f = !c.answerDate.includes(">" + label + "<") ? ["the card has no row “" + label + "”"] : row ? faults(c, k, row, text, answer) : common(c, k, answer || "", text);
    if (f.length) { bad++; console.log(id + "|" + k + "  " + f.join("; ") + "\n      " + text); }
  }
  console.log(n + " stored fact questions, " + bad + " at fault"); process.exit(bad ? 1 : 0);
}

if (require.main === module) {
  const [cmd, ...a] = process.argv.slice(2), fail = e => { console.error(e); process.exit(1); };
  if (cmd === "dump") dump(a[0]).then(r => console.log(r.length + " rows"), fail);
  else if (cmd === "show") show(...a);
  else if (cmd === "check") process.exit(check(a[0]).bad ? 1 : 0);
  else if (cmd === "put") put(a).catch(fail);
  else if (cmd === "index") index().catch(fail);
  else if (cmd === "audit") audit();
  else { console.log(fs.readFileSync(__filename, "utf8").split("*/")[0]); process.exit(1); }
}
