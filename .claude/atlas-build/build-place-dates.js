#!/usr/bin/env node
/* build-place-dates.js — the SECOND SOURCES of a place's first year (2026-12-06, the owner's request: "For cities and places
   without an earliest Wikidata date, see if you can find another source for an earliest date"; docs/atlas-v2-design.md §7
   "Places by year: the second sources").

     node .claude/atlas-build/build-place-dates.js [--install] [--check] [--fetch-wikidata] [--fetch-pleiades [dump.csv.gz]] [--report]

   Writes .claude/atlas-build/place-dates.json — per Wikidata item of a card-linked place of a kind that has years (a city, a town,
   a site that is no cave and no battle): every start year a second source states, the one the precedence chose, and the guard's
   verdict. build-places.js reads that file (and nothing else of this script's inputs) and gives a place its start from it ONLY
   where Wikidata's inception (P571) and place-years.json's sourced override give none. Precedence of a start, first wins:

     Wikidata P571 (or a building's P1619) → a sourced override's `from` → the place's own card's founding row ("card") →
     Wikidata's construction statements ("P793": significant event → construction, with its date; "P729" service entry, a site only) →
     Wikidata P1249, time of earliest written record ("P1249") → Pleiades' minDate ("pleiades").

   THE SOURCES, each with its own cache (nothing is ever written from memory: a year is the source's answer or absent)
     · card       Folio's own cited content, read mechanically (lib/date-line-years.js): a card that LINKS the place and whose ANSWER
                  is the place's name or one of its aliases, and a date-line row whose label is one of the listed founding labels
                  (a building label too for a site), whose whole value is a plain date. Never read from prose.
     · wikidata   places-wikidata.json `more[QID]` (--fetch-wikidata): P1249, P729, P793 with its P585 / P580 qualifier, P31 with a
                  P580 qualifier (fetched, measured, NOT used: it dates a status — the charter, the municipality — the very thing
                  37 overrides had to drop), and P1584, the item's Pleiades id. CC0.
     · pleiades   place-dates-pleiades.json (--fetch-pleiades): the rows of Pleiades' dated places dump that the items' P1584 name (or a
                  hand link of place-years.json, `second: true` + `pleiades`, where the item carries none) —
                  title, minDate, maxDate, the time periods. CC BY 3.0. A minDate is the START OF THE EARLIEST PERIOD THE PLACE IS
                  ATTESTED IN (-750 = Archaic), not a founding: such a start is `attested`, never `founded`. maxDate is NEVER an
                  end here (decision, 2026-12-06): Pleiades closes a place at the end of its last ATTESTED ancient period, and most
                  of these places are lived in or stand as ruins today — an end would hide Athens' agora or Petra in every modern
                  year (the Machu Picchu rule of place-years.json). So it hides nothing.
     NOT USED, measured: DBpedia (CC BY-SA 3.0). Its dbo:foundingDate is the incorporation date the overrides drop (Manchester 1853,
     Nagasaki 1889) and its dbp:establishedDate is a parse fragment of the infobox ("5" for Timbuktu's "5th century BC", "1" for
     Manchester's "1st century"); share-alike data would also need a data file of its own (sources.json `_about`).

   THE GUARD: a start is not applied when any card that links the place is dated BEFORE it — the card's `timeline` (at / from) or
   any year its date line states (lib/date-line-years.js yearsOfLine). Such a place keeps no start (always shown) and is listed in
   the file under `guarded` with the card and its year. The guard is about what the cards need, not about who is right.

   --check regenerates in memory and compares (check-places.js runs it: the table lags when a card's date line or links change).
   The file carries no clock, so two builds are byte-identical. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const { spawnSync } = require("child_process");
const HERE = __dirname, ROOT = path.join(HERE, "..", "..");
const R = require("../places-registry.js");
const PY = require("./lib/place-years.js");
const DL = require("./lib/date-line-years.js");
const TARGET = path.join(HERE, "place-dates.json");
const WD = path.join(HERE, "places-wikidata.json");
const PLEIADES = path.join(HERE, "place-dates-pleiades.json");
const YEARS = path.join(HERE, "place-years.json");
const SPEC = path.join(HERE, "places-spec.json");
const PLEIADES_SOURCE = {
  id: "pleiades-places",
  name: "Pleiades — a gazetteer of ancient places: for the places Folio's cards point at that Wikidata dates no beginning of, the first year of the earliest time period Pleiades attests the place in (minDate), joined through the Wikidata item's Pleiades ID (P1584)",
  url: "https://atlantides.org/downloads/pleiades/dumps/",
  licence: "CC-BY-3.0",
  licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
  licenceQuote: "Copyright © Ancient World Mapping Center and Institute for the Study of the Ancient World. Sharing and remixing permitted under terms of the Creative Commons Attribution 3.0 License (cc-by). (https://pleiades.stoa.org, the foot of every page, read 2026-12-06)",
  attribution: "Pleiades: A Gazetteer of Past Places (https://pleiades.stoa.org), Ancient World Mapping Center and Institute for the Study of the Ancient World, CC BY 3.0",
};
const CONSTRUCTION = new Set(["Q385378", "Q1068633", "Q19841649"]);   // construction; groundbreaking ceremony; foundation-stone laying — P793 values read as a beginning

const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
function linkedIndex() {
  const w = {}; new Function("window", fs.readFileSync(path.join(R.DATA, "card-places.js"), "utf8"))(w);   // eslint-disable-line no-new-func
  const cp = w.ATLAS_CARD_PLACES, by = new Map();
  for (const [card, idx] of Object.entries(cp.cards)) for (const i of idx) { const id = cp.ids[i]; if (!by.has(id)) by.set(id, []); by.get(id).push(card); }
  return by;
}
/* the rows that can have years and that a card links: { id, qid, kind, sub, name, aliases } */
function eligibleRows(by) {
  const spec = readJson(SPEC, { rows: {} }), out = [];
  const w = {}; new Function("window", fs.readFileSync(R.PLACES, "utf8"))(w);   // eslint-disable-line no-new-func
  const T = w.ATLAS_PLACES, ci = (n) => T.cols.indexOf(n);
  for (const r of T.rows) {
    const id = r[ci("id")], kind = r[ci("kind")], sub = r[ci("sub")] || "";
    if (!by.has(id) || !r[ci("qid")] || (spec.rows[id] && spec.rows[id].years)) continue;
    if (!(kind === "city" || kind === "town" || (kind === "site" && sub !== "cave" && sub !== "battle"))) continue;
    out.push({ id, qid: "Q" + r[ci("qid")], kind, sub, name: r[ci("name")], aliases: r[ci("aliases")] || [] });
  }
  for (const g of R.readTable(R.GAZETTEER, "ATLAS_GAZETTEER").rows) if (/^city:/.test(g.id) && g.qid && by.has(g.id)) out.push({ id: g.id, qid: g.qid, kind: g.kind, sub: "", name: g.name, aliases: (g.aliases || []).concat((T.alias && T.alias[g.id]) || []) });
  return out;
}
const yearOfDate = (d) => { const m = /^(-?)0*(\d{1,6})(-\d{2}){0,2}$/.exec(String(d == null ? "" : d)); if (!m || !Number(m[2])) return null; return (m[1] ? -1 : 1) * Number(m[2]); };

/* PURE: the table from its inputs. rows: eligibleRows; cards: Map(id → { answer, answerDate, timeline }); by: Map(place id → [card ids]);
   wd: cache.dates, more: cache.more, pl: the Pleiades cache's rows, ov: place-years.json's overrides */
function tableOf(rows, cards, by, wd, more, pl, ov) {
  const out = {}, guarded = [], counts = { rows: 0, need: 0, card: 0, P793: 0, P729: 0, P1249: 0, pleiades: 0, guarded: 0, none: 0 };
  const seen = new Set();
  for (const r of rows.slice().sort((a, b) => Number(a.qid.slice(1)) - Number(b.qid.slice(1)) || (a.id < b.id ? -1 : 1))) {
    if (seen.has(r.qid)) continue; seen.add(r.qid); counts.rows++;
    const o = ov[r.qid] || null, m = more[r.qid] || {}, e = { name: r.name, id: r.id };
    const links = (by.get(r.id) || []).slice().sort();
    // (1) the place's own card
    const names = new Set([r.name].concat(r.aliases).map((n) => R.fold(n)));
    let best = null;
    for (const cid of links) {
      const c = cards.get(cid); if (!c || !names.has(R.fold(DL.plain(c.answer)))) continue;
      for (const row of DL.rowsOf(c.answerDate)) {
        const how = DL.startLabel(row.k, r.kind); if (!how) continue;
        const y = DL.yearOf(row.v); if (!y) continue;
        if (!best || y.year < best[0]) best = [y.year, cid, row.k].concat(how === "tradition" || y.tradition ? [1] : []);
      }
    }
    if (best) e.card = best;
    // (2) Wikidata's other statements
    const cons = (m.P793 || []).filter((s) => CONSTRUCTION.has(s[2])).map((s) => PY.yearOf(s, false)).filter((y) => y != null);
    if (cons.length) e.P793 = Math.min(...cons);
    const serv = r.kind === "site" ? (m.P729 || []).map((s) => PY.yearOf(s, false)).filter((y) => y != null) : [];
    if (serv.length) e.P729 = Math.min(...serv);
    const rec = (m.P1249 || []).map((s) => PY.yearOf(s, false)).filter((y) => y != null);
    if (rec.length) e.P1249 = Math.min(...rec);
    // (3) Pleiades
    const pids = (o && o.second && o.pleiades ? [String(o.pleiades)] : m.P1584 || []).filter((p) => pl[p] && Number.isInteger(pl[p].min) && pl[p].min !== 0).sort((a, b) => pl[a].min - pl[b].min || Number(a) - Number(b));
    if (pids.length) e.pleiades = [pl[pids[0]].min, pids[0]];
    // does it need a second start? (no start from Wikidata's inception and no sourced override of one)
    let gen = null; try { gen = PY.resolve(r.kind, r.sub, wd[r.qid], o, null); } catch (err) { gen = null; }
    const need = !(o && (o.drop === true || o.drop === "from")) && !(gen && gen.years[0] != null);
    const src = e.card ? "card" : e.P793 != null ? "P793" : e.P729 != null ? "P729" : e.P1249 != null ? "P1249" : e.pleiades ? "pleiades" : null;
    if (!src) { if (need) counts.none++; continue; }
    const from = src === "card" ? e.card[0] : src === "pleiades" ? e.pleiades[0] : e[src];
    if (need) {
      counts.need++;
      const to = gen ? gen.years[1] : null;
      let g = null;
      for (const cid of links) {
        const c = cards.get(cid); if (!c) continue;
        const ys = DL.yearsOfLine(c.answerDate); const t = c.timeline && yearOfDate(c.timeline.at != null ? c.timeline.at : c.timeline.from); if (t != null) ys.push(t);
        const y = ys.length ? Math.min(...ys) : null;
        if (y != null && y < from && (!g || y < g[1])) g = [cid, y];
      }
      if (g) { e.guard = g; guarded.push(r.qid); counts.guarded++; }
      else if (to != null && from > to) { e.guard = ["end", to]; guarded.push(r.qid); counts.guarded++; }
      else { e.use = src; e.from = from; if (src === "card" && e.card[3]) e.tradition = true; counts[src]++; }
    }
    out[r.qid] = e;
  }
  return { rows: out, guarded, counts };
}

function loadCards() {
  const io = require(path.join(ROOT, ".claude", "card-io.js")); const m = new Map();
  for (const c of io.loadCards().cards) m.set(c.id, { answer: c.answer, answerDate: c.answerDate, timeline: c.timeline });
  return m;
}
function generate() {
  const by = linkedIndex(), cache = readJson(WD, {}), P = readJson(PLEIADES, { rows: {} }), ov = readJson(YEARS, { overrides: {} }).overrides;
  const t = tableOf(eligibleRows(by), loadCards(), by, cache.dates || {}, cache.more || {}, P.rows || {}, ov);
  const lines = Object.keys(t.rows).map((q) => "  " + JSON.stringify(q) + ": " + JSON.stringify(t.rows[q]));
  const about = "GENERATED by build-place-dates.js — do not edit. The second sources of a place's first year (docs/atlas-v2-design.md §7 \"Places by year: the second sources\"), per Wikidata item of a card-linked city, town or site: `card` [year, card id, the date-line row's label, 1 when traditional], `P793` (Wikidata: construction), `P729` (Wikidata: service entry), `P1249` (Wikidata: earliest written record), `pleiades` [minDate, Pleiades id]. `use` + `from` is the start build-places.js applies — only where Wikidata's inception and place-years.json give none; `guard` [card id, its year] means a linked card is dated before the start, which is therefore NOT applied (the place is always shown). A row with neither `use` nor `guard` has its start from Wikidata or an override already, and is kept for the record.";
  const body = "{\n \"_about\": " + JSON.stringify(about) + ",\n \"counts\": " + JSON.stringify(t.counts) + ",\n \"pleiades\": " + JSON.stringify(P.source || null) + ",\n \"wikidataRetrieved\": " + JSON.stringify(cache.moreRetrieved || null) + ",\n \"rows\": {\n" + lines.join(",\n") + "\n }\n}\n";
  return { body, t };
}

/* --fetch-wikidata: the other statements of every card-linked item (the items the cache's `dates` holds), four plain queries a batch */
function fetchWikidata(log) {
  const W = require("./lib/wikidata.js"), cache = readJson(WD, null); if (!cache) throw new Error("no places-wikidata.json");
  const vals = (batch) => "VALUES ?item { " + batch.map((x) => "wd:" + x).join(" ") + " } ";
  const T = "?n wikibase:timeValue ?v ; wikibase:timePrecision ?prec . ";
  const memo = new Map(), ask = (q) => { if (!memo.has(q)) memo.set(q, W.sparql(q)); return memo.get(q); };   // a batch refused at its third query does not ask the first two again
  const query = (batch) => {
    const out = {}; for (const b of batch) out[b] = {};
    const add = (b, k, row) => { const id = b.item.value.split("/").pop(); (out[id][k] = out[id][k] || []).push(row); };
    const t = (b) => [b.v.value, Number(b.prec.value)];
    for (const b of ask("SELECT ?item ?p ?v ?prec WHERE { " + vals(batch) + "VALUES (?p ?psv) { (p:P1249 psv:P1249) (p:P729 psv:P729) } ?item ?p ?st . ?st ?psv ?n . " + T + "}")) add(b, b.p.value.split("/").pop(), t(b));
    for (const b of ask("SELECT ?item ?v WHERE { " + vals(batch) + "?item wdt:P1584 ?v . }")) add(b, "P1584", b.v.value);
    for (const b of ask("SELECT ?item ?ev ?v ?prec WHERE { " + vals(batch) + "?item p:P793 ?st . ?st ps:P793 ?ev . VALUES ?pq { pqv:P585 pqv:P580 } ?st ?pq ?n . " + T + "}")) add(b, "P793", t(b).concat([b.ev.value.split("/").pop()]));
    for (const b of ask("SELECT ?item ?ev ?v ?prec WHERE { " + vals(batch) + "?item p:P31 ?st . ?st ps:P31 ?ev . ?st pqv:P580 ?n . " + T + "}")) add(b, "P31", t(b).concat([b.ev.value.split("/").pop()]));
    for (const b of batch) for (const p of Object.keys(out[b])) out[b][p] = [...new Set(out[b][p].map((x) => JSON.stringify(x)))].sort().map((x) => JSON.parse(x));
    return out;
  };
  const qids = Object.keys(cache.dates || {}).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
  const n = W.fetchMissing(cache, "more", qids, query, WD, { log });
  if (n !== 0) { const c = readJson(WD, null); c.moreRetrieved = new Date().toISOString().slice(0, 10); fs.writeFileSync(WD, JSON.stringify(c, null, 1) + "\n"); }
  log("wikidata: " + qids.length + " card-linked items, " + Object.keys(readJson(WD, {}).more || {}).length + " in the cache's `more`");
}

/* a CSV with quoted fields (Pleiades' dump) → rows of strings */
function csvRows(text) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === "\"") { if (text[i + 1] === "\"") { f += "\""; i++; } else q = false; } else f += ch; }
    else if (ch === "\"") q = true;
    else if (ch === ",") { row.push(f); f = ""; }
    else if (ch === "\n") { row.push(f); f = ""; rows.push(row); row = []; }
    else if (ch !== "\r") f += ch;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
/* --fetch-pleiades [file]: the day's places dump (or the file given), cut down to the rows the cache's P1584 ids name */
function fetchPleiades(file, log) {
  const cache = readJson(WD, {}), want = new Set();
  for (const m of Object.values(cache.more || {})) for (const p of (m && m.P1584) || []) want.add(String(p));
  for (const o of Object.values(readJson(YEARS, { overrides: {} }).overrides)) if (o.second && o.pleiades) want.add(String(o.pleiades));   // a hand link of place-years.json
  let url = null;
  if (!file) {
    const dir = path.join(HERE, "src", "pleiades-places"); fs.mkdirSync(dir, { recursive: true });
    const idx = spawnSync("curl", ["-sS", "-m", "60", PLEIADES_SOURCE.url], { encoding: "utf8" }).stdout || "";
    const names = [...idx.matchAll(/pleiades-places-(\d{8})\.csv\.gz/g)].map((m) => m[0]).sort(); if (!names.length) throw new Error("Pleiades' dump index listed no dated places file");
    const name = names[names.length - 1]; url = PLEIADES_SOURCE.url + name; file = path.join(dir, name);
    if (!fs.existsSync(file)) { const r = spawnSync("curl", ["-sS", "-f", "-m", "600", "-o", file, url], { encoding: "utf8" }); if (r.status !== 0) throw new Error("curl failed: " + r.stderr); }
  }
  const buf = fs.readFileSync(file), sha = crypto.createHash("sha256").update(buf).digest("hex");
  const rows = csvRows(zlib.gunzipSync(buf).toString("utf8")), head = rows[0], ci = (n) => { const i = head.indexOf(n); if (i < 0) throw new Error("the dump has no column " + n); return i; };
  const I = { id: ci("id"), min: ci("minDate"), max: ci("maxDate"), title: ci("title"), per: ci("timePeriodsKeys") }, out = {};
  for (const r of rows.slice(1)) {
    if (!want.has(r[I.id])) continue;
    const num = (s) => (s === "" || s == null || !isFinite(Number(s)) ? null : Math.trunc(Number(s)));
    out[r[I.id]] = { title: r[I.title], min: num(r[I.min]), max: num(r[I.max]), periods: r[I.per] };
  }
  const base = path.basename(file), ver = (/(\d{4})(\d{2})(\d{2})/.exec(base) || []).slice(1).join("-");
  const source = Object.assign({}, PLEIADES_SOURCE, { version: "places dump of " + ver + " (" + base + ")", file: PLEIADES_SOURCE.url + base, sha256: sha, bytes: buf.length, retrieved: fs.statSync(file).mtime.toISOString().slice(0, 10) });   // the day the dump was downloaded
  const sorted = {}; for (const k of Object.keys(out).sort((a, b) => Number(a) - Number(b))) sorted[k] = out[k];
  fs.writeFileSync(PLEIADES, "{\n \"_about\": \"The rows of Pleiades' places dump that a card-linked Wikidata item's Pleiades ID (P1584) names — written by build-place-dates.js --fetch-pleiades, never by hand. min / max are the dump's minDate / maxDate (the first and last year of the time periods the place is attested in; a negative year is BCE), periods its timePeriodsKeys.\",\n \"source\": " + JSON.stringify(source) + ",\n \"rows\": {\n" + Object.keys(sorted).map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(sorted[k])).join(",\n") + "\n }\n}\n");
  log("pleiades: " + want.size + " ids named by P1584, " + Object.keys(out).length + " found in " + base + " (sha256 " + sha.slice(0, 12) + "…)");
}

module.exports = { tableOf, generate, csvRows, eligibleRows, linkedIndex, TARGET, PLEIADES, PLEIADES_SOURCE, CONSTRUCTION };
if (require.main === module) {
  const argv = process.argv.slice(2);
  try {
    if (argv.includes("--fetch-wikidata")) fetchWikidata(console.log);
    if (argv.includes("--fetch-pleiades")) { const f = argv[argv.indexOf("--fetch-pleiades") + 1]; fetchPleiades(f && !/^--/.test(f) ? f : null, console.log); }
    const g = generate();
    console.log("place-dates: " + JSON.stringify(g.t.counts));
    if (argv.includes("--report")) for (const q of g.t.guarded) console.log("  guarded " + q + " " + g.t.rows[q].name + ": " + JSON.stringify(g.t.rows[q]));
    if (argv.includes("--check")) { const ok = fs.existsSync(TARGET) && fs.readFileSync(TARGET, "utf8") === g.body; console.log(ok ? "place-dates.json is in step with the cards and the caches" : "STALE: place-dates.json lags — run: node .claude/atlas-build/build-place-dates.js --install && node .claude/atlas-build/build-places.js --install"); process.exit(ok ? 0 : 1); }
    if (argv.includes("--install")) { fs.writeFileSync(TARGET, g.body); console.log("wrote .claude/atlas-build/place-dates.json"); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
