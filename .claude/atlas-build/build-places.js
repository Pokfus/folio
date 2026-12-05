#!/usr/bin/env node
/* build-places.js — the Phase 3 places file: atlas/data/places.js from places-spec.json (Atlas v2 Phase 3a;
   docs/atlas-v2-design.md §2.8, §7 "Phase 3a — as built").

     node .claude/atlas-build/build-places.js [--install] [--dry] [--check] [--fetch-dates]

   WHAT IT WRITES: out/places.js (and with --install, atlas/data/places.js, then credits.js through build-credits.js) —
   `window.ATLAS_PLACES`, a table in the gazetteer's shape (rows under `cols`, trailing zeros trimmed) of the places the
   CARDS need that the v0 gazetteer does not carry: ancient cities and sites, caves, battlefields, temples, mountains,
   historical regions. One row per Wikidata item, id `pl:q<number>`; the display name is the item's English Wikipedia title
   (CC0 sitelink) where it has one, else its English label; the card's own spelling is an alias; `at` is the item's
   coordinate (P625) — never a typed pair; `kind` is the taxonomy kind the item's classes (P31, through subclass-of) give
   and `sub` the finer kind (battle, cave, building); `within` the registry id of the containing city where the card said so.

   WHY A FILE OF ITS OWN. The gazetteer is 0.59 MB of the owner's 0.6 MB budget (decimal), and the cards need some 1,100
   places more; they are lazy together with the gazetteer and read as ONE registry by .claude/places-registry.js (Node) and,
   in Phase 3b, by the worker. The rows come from the cards' locators through .claude/migrate-places.js (`by: migration`,
   with the evidence) or from the owner through add-place.js (`manual: true`, with a reason); both write places-spec.json
   and this script is the only writer of the file. Sources: Wikidata (CC0) alone — every coordinate, class, label and
   title; the header says so, and check-credits.js carries it onto the credits page.

   THE YEARS (2026-12-05): each row's `years` [from, to] is GENERATED here from the cache's `dates` (the item's P571, P576, P585, P580, P582,
   P1619; lib/place-years.js has the rules) with the sourced overrides of place-years.json; the gazetteer's card-linked settlements get
   theirs in the table's `years` side table. --fetch-dates fills the cache for card-linked items it lacks (network; minutes).

   --check  regenerate in memory and compare with atlas/data/places.js; exit 1 when the committed file lags the spec. */
"use strict";
const fs = require("fs"), path = require("path");
const HERE = __dirname, ROOT = path.join(HERE, "..", "..");
const DATA = path.join(ROOT, "atlas", "data");
const OUT = path.join(HERE, "out");
const SPEC = path.join(HERE, "places-spec.json");
const CACHE = path.join(HERE, "places-wikidata.json");
const TARGET = path.join(DATA, "places.js");
const R = require(path.join(ROOT, ".claude", "places-registry.js"));
const COLS = ["id", "name", "kind", "sub", "qid", "within", "at", "aliases", "wiki", "years"];   // `years` [from, to] (2026-12-05): a place that existed only in those years (the Polish Corridor) is named on the Atlas only then
const KINDS = R.PLACE_KINDS;
const YEARS = path.join(HERE, "place-years.json");   // the sourced overrides of the generated years (2026-12-05)
const PY = require("./lib/place-years.js");
const loadYears = () => { try { return JSON.parse(fs.readFileSync(YEARS, "utf8")).overrides || {}; } catch (e) { if (e.code === "ENOENT") return {}; throw e; } };

/* THE YEARS A PLACE EXISTS (2026-12-05, the owner's decision "Generate, tradition counts"): from the cache's `dates` (the item's
   P571 inception, P576 end, a battle's P585 point in time or P580–P582, a building's P1619 opening) through lib/place-years.js, with
   place-years.json's sourced overrides. Returns { rows: Map(id → [from, to]) for this file's rows, gaz: { gazetteer row id: [from, to] }
   for the gazetteer's settlements the cache holds dates for (the card-linked ones; the gazetteer has no years column and no room),
   tradition: [ids], stats }. A hand row's own `years` (the Polish Corridor's, with its reason) is never replaced. */
function placeYears(rows, cache, ov) {
  const dates = cache.dates || {}, out = { rows: new Map(), gaz: {}, tradition: [], stats: { generated: 0, override: 0, dropped: 0 } };
  const used = new Set();
  const one = (id, kind, sub, qid) => {
    const o = ov[qid]; if (o) used.add(qid);
    if (o && o.drop && !o.note) throw new Error("place-years.json " + qid + ": a drop needs a note");
    if (o && o.drop && o.drop !== true && o.drop !== "from" && o.drop !== "to") throw new Error("place-years.json " + qid + ": drop is true, \"from\" or \"to\"");
    const side = o && (o.drop === "from" || o.drop === "to") ? o.drop : null;
    let r; try { r = PY.resolve(kind, sub, dates[qid], side ? null : o); } catch (e) { throw new Error("place-years.json " + qid + ": " + e.message); }
    if (r && side) { const y = r.years.slice(); y[side === "from" ? 0 : 1] = null; r = y[0] == null && y[1] == null ? null : { years: y, tradition: false, how: "override" }; }
    if (!r) { if (o && o.drop) out.stats.dropped++; return null; }
    out.stats[r.how]++; if (r.tradition) out.tradition.push(id);
    return r.years;
  };
  for (const r of rows) { const y = one(r.id, r.kind, r.sub || "", r.qid); if (y && !r.years) out.rows.set(r.id, y); }
  for (const g of R.readTable(R.GAZETTEER, "ATLAS_GAZETTEER").rows) { if (!/^city:/.test(g.id) || !g.qid || (!(g.qid in dates) && !ov[g.qid])) continue; const y = one(g.id, g.kind, "", g.qid); if (y) out.gaz[g.id] = y; }
  const idle = Object.keys(ov).filter((q) => !used.has(q)); if (idle.length) throw new Error("place-years.json: no registry row for " + idle.join(", "));
  out.tradition.sort();
  return out;
}

function loadSpec() { return fs.existsSync(SPEC) ? JSON.parse(fs.readFileSync(SPEC, "utf8")) : { _about: "", rows: {} }; }
function loadCache() { try { return JSON.parse(fs.readFileSync(CACHE, "utf8")); } catch (e) { return { retrieved: null, items: {} }; } }

/* validate one spec row; returns the faults (none = valid) */
function faults(id, r) {
  const f = [];
  if (!/^pl:q\d+$/.test(id)) f.push("id is not pl:q<number>");
  if (!r || typeof r !== "object") return ["not an object"];
  if (!r.name || typeof r.name !== "string" || /[<>]/.test(r.name) || r.name.length > 90) f.push("name");
  if (!KINDS.includes(r.kind)) f.push("kind " + r.kind + " is not in the taxonomy (" + KINDS.join(", ") + ")");
  if (r.sub && typeof r.sub !== "string") f.push("sub");
  if (!/^Q\d+$/.test(String(r.qid)) || "pl:q" + String(r.qid).slice(1) !== id) f.push("qid " + r.qid + " does not match the id");
  if (!Array.isArray(r.at) || r.at.length !== 2 || !isFinite(r.at[0]) || !isFinite(r.at[1]) || Math.abs(r.at[0]) > 180 || Math.abs(r.at[1]) > 90) f.push("at is not [lon, lat]");
  if (r.within && !R.validId(r.within)) f.push("within is not a place id");
  if (r.aliases && (!Array.isArray(r.aliases) || r.aliases.some((a) => typeof a !== "string"))) f.push("aliases");
  if (r.wiki && typeof r.wiki !== "string") f.push("wiki");
  if (r.manual && !r.reason) f.push("a manual row needs a reason");
  if (r.years != null && (!Array.isArray(r.years) || r.years.length !== 2 || !r.years.every(Number.isInteger) || r.years[0] > r.years[1] || !r.yearsReason)) f.push("years is not [from, to] with a yearsReason");
  return f;
}

function build(opts) {
  opts = opts || {};
  const log = opts.log || console.log;
  const spec = loadSpec(), cache = loadCache();
  const rows = [];
  for (const [id, r] of Object.entries(spec.rows || {})) { const f = faults(id, r); if (f.length) throw new Error("places-spec.json " + id + ": " + f.join("; ")); rows.push(Object.assign({ id }, r)); }
  rows.sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : 1));
  const seenQ = new Set(); for (const r of rows) { if (seenQ.has(r.qid)) throw new Error("places-spec.json: two rows for " + r.qid); seenQ.add(r.qid); }
  const PYR = placeYears(rows, cache, loadYears());
  for (const r of rows) if (!r.years && PYR.rows.has(r.id)) r.years = PYR.rows.get(r.id);
  const encode = (r) => { const out = COLS.map((c) => { let v = r[c]; if (c === "qid") v = Number(String(v).slice(1)); if (c === "at") v = [Math.round(v[0] * 1e4) / 1e4, Math.round(v[1] * 1e4) / 1e4]; if (c === "aliases") v = (v || []).slice(0, 8); if (c === "wiki" && v && v === r.name) v = 1; return v == null || v === false || v === "" || (Array.isArray(v) && !v.length) ? 0 : v; }); while (out.length > 3 && out[out.length - 1] === 0) out.pop(); return out; };
  const counts = {}; for (const r of rows) counts[r.kind] = (counts[r.kind] || 0) + 1;
  const retrieved = cache.retrieved || "never";
  const sources = [{ id: "wikidata-places", name: "Wikidata — the items behind the places Folio's cards point at: each one's coordinate (P625), classes (P31, through subclass-of), English label and English Wikipedia title, and the years it exists from its inception (P571), end (P576), point in time (P585), start and end time (P580, P582) and date of official opening (P1619)", version: "fetched " + retrieved + " through query.wikidata.org", url: "https://query.wikidata.org/", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", attribution: "Wikidata, CC0 1.0", retrieved, sha256: null }];
  /* the alias overlay: names the migration folded into a row this file does not own (a gazetteer row — "Epidamnos" for Durrës) */
  const alias = {};
  for (const [id, o] of Object.entries(spec.overlay || {})) { const names = (o.aliases || []).filter((n) => typeof n === "string" && n && !/[<>]/.test(n)); if (!R.validId(id)) throw new Error("places-spec.json overlay: " + id + " is not a place id"); if (names.length) alias[id] = names.slice(0, 8); }
  const table = Object.assign({ format: 1, generated: retrieved, generator: "folio atlas-build: build-places.js (" + require("./package.json").version + ")", kinds: KINDS, cols: COLS, counts, rows: rows.map(encode) }, Object.keys(alias).length ? { alias } : {}, Object.keys(PYR.gaz).length ? { years: PYR.gaz } : {}, PYR.tradition.length ? { tradition: PYR.tradition } : {});
  const body = "/* sources: " + JSON.stringify(sources) + " */\n" +
    "/* atlas/data/places.js — GENERATED by .claude/atlas-build/build-places.js from places-spec.json (docs/atlas-v2-design.md §2.8,\n" +
    "   §7 \"Phase 3a — as built\"). Do not edit. The places the cards need that gazetteer.js does not carry — one row per Wikidata\n" +
    "   item, id pl:q<number>, read with the gazetteer as one registry (.claude/places-registry.js; the worker in Phase 3b). Rows\n" +
    "   under `cols` (trailing zeros trimmed; 0 = none): `qid` the item's number, `within` the containing row's id, `at` the item's\n" +
    "   coordinate (lon, lat), `sub` the finer kind (battle, cave, building), `wiki` the enwiki title (1 = the name itself), `years` [from, to] the years it exists (null = open), GENERATED from the item's Wikidata dates with place-years.json's sourced overrides, or a hand row's own: outside them the Atlas page neither marks nor names it. `years` (the table's own key) is { gazetteer row id: [from, to] }, the same for the gazetteer's settlements; `tradition` the ids whose start is a traditional founding date. `alias` (when\n   present) is { gazetteer row id: [names] }: the period names the migration folded into a row this file does not own.\n   FOLDS ON WIKIDATA'S OWN WORD (Phase 2c, Task 0a, owner's decision of 2026-10-12): a period settlement folds into a modern one on\n   P1366 replaced by, P1365 replaces, a shared Wikipedia article, or P460 \"said to be the same as\" — and P460 counts only when the\n   two items are under 25 km apart and in the same kind family (both settlements). Never on distance alone. */\n" +
    "window.ATLAS_PLACES = " + JSON.stringify(table).replace(/\],\[/g, "],\n[") + ";\n";
  const bytes = Buffer.byteLength(body, "utf8");
  log(`places: ${rows.length} rows (${Object.entries(counts).map(([k, n]) => k + " " + n).join(", ")}), ${bytes} bytes (${(bytes / 1e6).toFixed(3)} MB decimal); Wikidata retrieved ${retrieved}; years: ${PYR.rows.size} rows + ${Object.keys(PYR.gaz).length} gazetteer settlements (${PYR.stats.generated} generated, ${PYR.stats.override} overridden, ${PYR.stats.dropped} dropped by an override, ${PYR.tradition.length} traditional)`);
  if (opts.check) { const have = fs.existsSync(TARGET) ? fs.readFileSync(TARGET, "utf8") : ""; const ok = have === body; return { ok, why: ok ? "" : have ? "the committed file differs from what the spec builds" : "atlas/data/places.js is missing", rows, bytes }; }
  if (opts.dry) return { ok: true, rows, bytes, body };
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, "places.js"), body);
  if (opts.install) {
    // the credits page is regenerated only when the file changed: its header carries a fresh `generated` stamp, and a migration
    // run that changes nothing must write nothing (idempotence, measured byte for byte)
    const same = fs.existsSync(TARGET) && fs.readFileSync(TARGET, "utf8") === body;
    if (!same) { fs.writeFileSync(TARGET, body); log("installed atlas/data/places.js"); require("./build-credits.js").build({ install: true, log: () => {} }); log("regenerated atlas/data/credits.js"); } else log("atlas/data/places.js unchanged");
  } else log("wrote out/places.js (--install copies it into atlas/data/ and regenerates credits.js)");
  return { ok: true, rows, bytes, body };
}

/* --fetch-dates (2026-12-05): ask query.wikidata.org for the date statements of every card-linked place (this file's rows and the gazetteer's
   settlements, from card-places.js) the cache's `dates` lacks — P571, P576, P585, P580, P582, P1619, each with its precision — 50 items a call,
   backing off on a 429 (lib/wikidata.js), the cache written after every batch. An item with no statement is cached as {} and not asked again. */
const DATE_PROPS = ["P571", "P576", "P585", "P580", "P582", "P1619"];
function fetchDates(log) {
  const W = require("./lib/wikidata.js"), cache = loadCache(), spec = loadSpec();
  const w = {}; new Function("window", fs.readFileSync(path.join(DATA, "card-places.js"), "utf8"))(w);   // eslint-disable-line no-new-func
  const linked = new Set((w.ATLAS_CARD_PLACES && w.ATLAS_CARD_PLACES.ids) || []);
  const qids = new Set();
  for (const [id, r] of Object.entries(spec.rows || {})) if (linked.has(id)) qids.add(r.qid);
  for (const g of R.readTable(R.GAZETTEER, "ATLAS_GAZETTEER").rows) if (/^city:/.test(g.id) && g.qid && linked.has(g.id)) qids.add(g.qid);
  const query = (batch) => {
    const q = "SELECT ?item ?p ?v ?prec WHERE { VALUES ?item { " + batch.map((x) => "wd:" + x).join(" ") + " } VALUES (?p ?psv) { " + DATE_PROPS.map((p) => "(p:" + p + " psv:" + p + ")").join(" ") + " } ?item ?p ?st . ?st ?psv ?node . ?node wikibase:timeValue ?v ; wikibase:timePrecision ?prec . }";
    const out = {}; for (const b of batch) out[b] = {};
    for (const b of W.sparql(q)) { const id = b.item.value.split("/").pop(), p = b.p.value.split("/").pop(); (out[id][p] = out[id][p] || []).push([b.v.value, Number(b.prec.value)]); }
    for (const b of batch) for (const p of Object.keys(out[b])) out[b][p].sort();
    return out;
  };
  const n = W.fetchMissing(cache, "dates", [...qids].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))), query, CACHE, { log });
  if (n !== 0) { const c = loadCache(); c.datesRetrieved = new Date().toISOString().slice(0, 10); fs.writeFileSync(CACHE, JSON.stringify(c, null, 1) + "\n"); }
  log("dates: " + qids.size + " card-linked items, " + Object.keys(loadCache().dates || {}).length + " in the cache");
}
module.exports = { build, faults, placeYears, fetchDates, DATE_PROPS, loadYears, YEARS, loadSpec, loadCache, SPEC, CACHE, TARGET, COLS, KINDS };
if (require.main === module) {
  const argv = process.argv.slice(2);
  try {
    if (argv.includes("--fetch-dates")) fetchDates(console.log);
    const r = build({ install: argv.includes("--install"), dry: argv.includes("--dry"), check: argv.includes("--check") });
    if (argv.includes("--check")) { console.log(r.ok ? "atlas/data/places.js is in step with places-spec.json" : "STALE: " + r.why + " — run: node .claude/atlas-build/build-places.js --install"); process.exit(r.ok ? 0 : 1); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
