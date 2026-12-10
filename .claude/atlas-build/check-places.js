#!/usr/bin/env node
/* check-places.js — the gate for atlas/data/places.js (Atlas v2 Phase 3a; docs/atlas-v2-design.md §2.8, §2.11).

     node .claude/atlas-build/check-places.js [--quiet]

   Reads the committed file the way the browser will (a script assigning window.ATLAS_PLACES), the gazetteer beside it, the
   history entity table and the Wikidata cache. Zero dependencies. Exit 1 on any failure. WHAT IT PROVES:
     header     the first line carries `sources` with every field §2.10a asks for and an accepted licence (CC0)
     in step    the file is what places-spec.json builds (build-places.js --check)
     table      `cols` as build-places.js writes them; every id `pl:q<number>` with its `qid`; every kind in the taxonomy; counts
                per kind match; no id and no QID shared with the gazetteer or the entity table (one row per item across the
                registry); every `within` resolves to a registry row that is a city, a town, a capital, a site, a country or a
                province; aliases distinct and never the name; names plain (no markup)
     Wikidata   every row's item is in the cache (places-wikidata.json `items`) with a coordinate within 1 km of the row's `at`
                and with classes — the row was checked against the service, never typed; a manual row the same
     anchors    (2026-10-18) every area place a card links (a region, an island, a sea, a lake …) has its label anchor inside the area the linking card
                draws, or within 25 km of its outline or of the locator's own coordinate (lib/place-anchors.js); an exception is an `allow` entry with a
                reason in place-anchors.json, a decision of the owner's. The gazetteer's own label points are listed, not gated
     years      (2026-12-05) every `years` entry, a row's or the side table's for a gazetteer settlement, is what lib/place-years.js generates from the cache's
                `dates` with place-years.json's overrides (each with a source URL and the day it was checked; a drop with a note), or a hand row's own
     size       the file is under 0.3 MB (decimal), so the registry's two files stay under 0.9 MB together */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const R = require(path.join(ROOT, ".claude", "places-registry.js"));
const B = require("./build-places.js");
const { LICENCES } = require("./fetch-sources.js");
const quiet = process.argv.includes("--quiet");
const BUDGET = 300000;
let pass = 0, fail = 0;
const ok = (m, d) => { pass++; if (!quiet) console.log(`  \x1b[32mok\x1b[0m    ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };
const bad = (m, d) => { fail++; console.log(`  \x1b[31mFAIL\x1b[0m  ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };

console.log("\n\x1b[1mplaces\x1b[0m " + path.relative(ROOT, B.TARGET) + "\n");
if (!fs.existsSync(B.TARGET)) { bad("atlas/data/places.js exists", "run: node .claude/atlas-build/build-places.js --install"); console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(1); }
const text = fs.readFileSync(B.TARGET, "utf8");
const first = text.split("\n")[0];
const m = /^\/\* sources: (\[.*\]) \*\/$/.exec(first);
if (!m) bad("first line carries `sources`"); else {
  const src = JSON.parse(m[1]); const faults = [];
  for (const s of src) { for (const k of ["id", "name", "version", "url", "licence", "licenceUrl", "attribution", "retrieved"]) if (!s[k]) faults.push(s.id + " lacks " + k); if (!Object.prototype.hasOwnProperty.call(LICENCES, s.licence)) faults.push(s.id + " licence " + s.licence); }
  faults.length ? bad("header sources complete with accepted licences", faults.join("; ")) : ok("header sources complete with accepted licences", src.map((s) => s.id + " (" + s.licence + ")").join(", "));
}
const step = B.build({ check: true, log: () => {} });
step.ok ? ok("in step with places-spec.json", step.rows.length + " rows") : bad("in step with places-spec.json", step.why);
const bytes = Buffer.byteLength(text, "utf8");
bytes <= BUDGET ? ok("size " + bytes + " bytes ≤ " + BUDGET) : bad("size over the 0.3 MB budget", bytes + " bytes");
let P;
try { P = R.readTable(B.TARGET, "ATLAS_PLACES"); } catch (e) { bad("the file parses as a table", e.message); console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(1); }
P.table.cols.join() === B.COLS.join() ? ok("cols as build-places.js writes them") : bad("cols", P.table.cols.join());
const rows = P.rows;
const reg = R.loadRegistry();
const gz = R.readTable(R.GAZETTEER, "ATLAS_GAZETTEER").rows;
const gzQ = new Map(gz.filter((r) => r.qid).map((r) => [r.qid, r.id])), gzId = new Set(gz.map((r) => r.id));
const entQ = new Map(reg.entities.filter((e) => e.qid).map((e) => [e.qid, e.id]));
let badId = 0, badKind = 0, badName = 0, dupId = 0, sharedQ = [], badWithin = [], badAlias = 0;
const seen = new Set(), seenQ = new Set(), counts = {};
for (const r of rows) {
  if (!/^pl:q\d+$/.test(r.id) || "pl:q" + String(r.qid).slice(1) !== r.id) badId++;
  if (seen.has(r.id)) dupId++; seen.add(r.id);
  if (seenQ.has(r.qid)) dupId++; seenQ.add(r.qid);
  if (!R.PLACE_KINDS.includes(r.kind)) badKind++;
  counts[r.kind] = (counts[r.kind] || 0) + 1;
  if (!r.name || /[<>]/.test(r.name) || r.name.length > 90) badName++;
  if (gzId.has(r.id) || gzQ.has(r.qid)) sharedQ.push(r.id + " ~ " + (gzQ.get(r.qid) || "id")); if (entQ.has(r.qid)) sharedQ.push(r.id + " ~ " + entQ.get(r.qid));
  if (r.within) { const w = reg.rows.get(r.within); if (!w || !/^(capital|city|town|site|country|admin1|region|island)$/.test(w.kind)) badWithin.push(r.id + " within " + r.within); }
  const fa = new Set([R.fold(r.name)]); for (const a of r.aliases) { if (fa.has(R.fold(a))) badAlias++; fa.add(R.fold(a)); }
}
badId ? bad("every id is pl:q<number> matching its qid", badId) : ok("every id is pl:q<number> matching its qid");
dupId ? bad("no id or QID twice", dupId) : ok("no id or QID twice");
badKind ? bad("every kind in the taxonomy", badKind) : ok("every kind in the taxonomy (" + R.PLACE_KINDS.length + " kinds)");
const cm = Object.keys(Object.assign({}, counts, P.table.counts || {})).filter((k) => (P.table.counts || {})[k] !== (counts[k] || 0));
cm.length ? bad("counts per kind match the header", cm.join(", ")) : ok("counts per kind: " + Object.entries(counts).map(([k, n]) => k + " " + n).join(", "));
badName ? bad("names plain and under 90 characters", badName) : ok("names plain and under 90 characters");
sharedQ.length ? bad("no row duplicates a gazetteer row or an entity (by id or QID)", sharedQ.slice(0, 6).join("; ")) : ok("no row duplicates a gazetteer row or an entity (by id or QID)");
badWithin.length ? bad("every `within` resolves to a containing row of a fitting kind", badWithin.slice(0, 6).join("; ")) : ok("every `within` resolves to a containing row of a fitting kind", rows.filter((r) => r.within).length + " rows within another");
badAlias ? bad("aliases distinct and never the name", badAlias) : ok("aliases distinct and never the name");
/* the Wikidata check, offline: the cache holds the item with its coordinate and classes */
const cache = B.loadCache(); const items = cache.items || {};
const unchecked = [], far = [], noClass = [];
for (const r of rows) { const it = items[r.qid]; if (!it) { unchecked.push(r.id); continue; } if (!it.coord) { far.push(r.id + " (no coordinate)"); continue; } const d = R.km(it.coord, r.at); if (d > 1) far.push(r.id + " " + d.toFixed(1) + " km"); if (!it.classes || !it.classes.length) noClass.push(r.id); }
unchecked.length ? bad("every row's item is in the Wikidata cache", unchecked.length + ": " + unchecked.slice(0, 5).join(", ")) : ok("every row's item is in the Wikidata cache", rows.length + " items, retrieved " + (cache.retrieved || "never"));
far.length ? bad("every row's `at` is the item's coordinate (within 1 km)", far.slice(0, 5).join("; ")) : ok("every row's `at` is the item's coordinate (within 1 km)");
noClass.length ? bad("every row's item carries classes", noClass.slice(0, 5).join(", ")) : ok("every row's item carries classes");
/* THE YEARS (2026-12-05): every `years` entry — a row's column, or the table's side table for a gazetteer settlement — is what lib/place-years.js generates from the
   cache's `dates` with place-years.json's overrides, or a hand row's own with its reason; [from, to], a non-zero integer or null a side, never both null, from ≤ to */
{
  const spec = B.loadSpec().rows || {}, ov = B.loadYears();
  const shape = (y) => Array.isArray(y) && y.length === 2 && y.every((v) => v === null || (Number.isInteger(v) && v !== 0)) && (y[0] !== null || y[1] !== null) && (y[0] === null || y[1] === null || y[0] <= y[1]);
  let PYR = null; try { PYR = B.placeYears(rows.map((r) => ({ id: r.id, kind: r.kind, sub: r.sub || "", qid: r.qid, years: (spec[r.id] && spec[r.id].years) || null })), cache, ov, B.loadSecond()); } catch (e) { bad("the years generate (place-years.json is well-formed)", e.message); }
  if (PYR) {
    const wrong = [];
    for (const r of rows) {
      const hand = spec[r.id] && spec[r.id].years, want = hand || PYR.rows.get(r.id) || null, have = r.years || null;
      if (have && !shape(have)) wrong.push(r.id + " is not [from, to]");
      else if (JSON.stringify(have) !== JSON.stringify(want)) wrong.push(r.id + " has " + JSON.stringify(have) + ", the build gives " + JSON.stringify(want));
      if (hand && !spec[r.id].yearsReason) wrong.push(r.id + " is a hand row without a yearsReason");
    }
    const side = P.table.years || {};
    for (const [id, y] of Object.entries(side)) { if (!gzId.has(id) || !/^city:/.test(id)) wrong.push(id + " is not a gazetteer settlement"); else if (!shape(y)) wrong.push(id + " is not [from, to]"); else if (JSON.stringify(y) !== JSON.stringify(PYR.gaz[id] || null)) wrong.push(id + " differs from the build"); }
    for (const id of Object.keys(PYR.gaz)) if (!side[id]) wrong.push(id + " is missing from the side table");
    if (JSON.stringify(P.table.tradition || []) !== JSON.stringify(PYR.tradition)) wrong.push("the tradition list differs");
    if (JSON.stringify(P.table.how || {}) !== JSON.stringify(PYR.how)) wrong.push("the `how` codes differ");
    if (JSON.stringify(P.table.attested || []) !== JSON.stringify(PYR.attested)) wrong.push("the attested list differs");
    const unsourced = Object.entries(ov).filter(([, o]) => (o.drop || o.second ? !o.note : !/^https?:\/\/\S+$/.test(String(o.source || "")) || !o.checked)).map(([q]) => q);
    wrong.length ? bad("every years entry is generated or overridden, [from, to] with from ≤ to", wrong.length + ": " + wrong.slice(0, 5).join("; ")) : ok("every years entry is generated or overridden, [from, to] with from ≤ to", rows.filter((r) => r.years).length + " rows, " + Object.keys(side).length + " gazetteer settlements, " + PYR.tradition.length + " traditional");
    /* THE SECOND SOURCES (2026-12-06): place-dates.json is exactly what build-place-dates.js generates from the cards, the Wikidata cache and the Pleiades cache
       (so a card dated before a place's second-source start, or a changed founding row, cannot go unseen), and every start it gives stands in no linked card's way */
    try {
      const D = require("./build-place-dates.js"), g = D.generate(), have = fs.existsSync(D.TARGET) ? fs.readFileSync(D.TARGET, "utf8") : "";
      have === g.body ? ok("place-dates.json (the second sources of a first year) is in step with the cards and the caches", JSON.stringify(g.t.counts)) : bad("place-dates.json (the second sources of a first year) is in step with the cards and the caches", "it lags — run: node .claude/atlas-build/build-place-dates.js --install && node .claude/atlas-build/build-places.js --install");
      const hdr = JSON.parse((/^\/\* sources: (.*) \*\/$/m.exec(fs.readFileSync(B.TARGET, "utf8")) || [0, "[]"])[1]), lic = g.t.counts.pleiades && !hdr.some((x) => x.id === "pleiades-places" && x.licence === "CC-BY-3.0" && x.sha256);
      lic ? bad("a Pleiades start is credited in the file's sources header (CC BY 3.0, the dump's sha256)", "no pleiades-places source") : ok("a Pleiades start is credited in the file's sources header (CC BY 3.0, the dump's sha256)", g.t.counts.pleiades + " starts");
    } catch (e) { bad("place-dates.json generates", e.message); }
    unsourced.length ? bad("every override carries a source URL and the day it was checked (a drop: a note)", unsourced.join(", ")) : ok("every override carries a source URL and the day it was checked (a drop: a note)", Object.keys(ov).length + " overrides");
  }
}
/* the area places' label anchors (2026-10-18): a region matched to a homonym stands in the wrong country */
{
  const A = require("./lib/place-anchors.js");
  const ALLOW = JSON.parse(fs.readFileSync(path.join(__dirname, "place-anchors.json"), "utf8")).allow || {};
  const { loadCards } = require(path.join(ROOT, ".claude", "card-io.js"));
  const res = A.audit(reg, loadCards().cards, ALLOW);
  const unallowed = res.offenders.filter((o) => !o.allowed);
  unallowed.length ? bad("every area place's label anchor lies in the area its card draws (or within " + A.ANCHOR_KM + " km of it)", unallowed.slice(0, 6).map((o) => o.name + " (" + o.id + ") " + Math.round(o.km) + " km off, " + o.card).join("; ")) : ok("every area place's label anchor lies in the area its card draws (or within " + A.ANCHOR_KM + " km of it)", res.checked + " places.js rows checked, " + res.offenders.length + " allowed with a reason");
  const stale = Object.keys(ALLOW).filter((id) => !res.offenders.some((o) => o.id === id));
  stale.length ? bad("every place-anchors.json entry still fires", stale.join(", ")) : ok("every place-anchors.json entry still fires");
  if (!quiet) for (const g of res.gazetteerBeyond) console.log("  note  gazetteer " + g.name + " (" + g.id + ", " + g.kind + ") " + Math.round(g.km) + " km from " + g.card + "'s area — a label point, listed not gated");
}
/* the glossary's "show on the Atlas" table (Phase 3c, task 2): atlas/data/glossary-places.js is a pure function of glossary.js, the spec and the registry */
{
  const GP = require("./build-glossary-places.js");
  console.log("\n\x1b[1mglossary-places\x1b[0m " + path.relative(ROOT, GP.TARGET) + "\n");
  if (!fs.existsSync(GP.TARGET)) bad("atlas/data/glossary-places.js exists", "run: node .claude/atlas-build/build-glossary-places.js --install");
  else {
    const t3 = fs.readFileSync(GP.TARGET, "utf8");
    /^\/\* sources: \[\] \*\/$/.test(t3.split("\n")[0]) ? ok("first line carries `sources` (empty: ids only)") : bad("first line carries `sources`");
    const st = GP.build({ check: true, log: () => {} });
    st.ok ? ok("in step with glossary.js, the spec and the registry", Object.keys(st.table.ids).length + " terms, " + st.table.left.length + " left out") : bad("in step with glossary.js, the spec and the registry", st.why);
    const w3 = {}; new Function("window", t3)(w3); const ids3 = (w3.ATLAS_GLOSSARY_PLACES || {}).ids || {};
    const dead = Object.entries(ids3).filter(([, id]) => !reg.rows.has(id));
    dead.length ? bad("every id in the table resolves in the registry", dead.slice(0, 5).map((e) => e.join("→")).join(", ")) : ok("every id in the table resolves in the registry");
  }
}
/* the polity index (Phase 3c, task 3): atlas/data/polity-index.js is a pure function of history.bin's header */
{
  const PI = require("./build-polity-index.js");
  console.log("\n\x1b[1mpolity-index\x1b[0m " + path.relative(ROOT, PI.TARGET) + "\n");
  if (!fs.existsSync(PI.TARGET)) bad("atlas/data/polity-index.js exists", "run: node .claude/atlas-build/build-polity-index.js --install");
  else {
    const st4 = PI.build({ check: true, log: () => {} });
    st4.ok ? ok("in step with history.bin's header", st4.index.counts.polities + " polities, " + st4.index.counts.ranges + " ranges, " + st4.index.counts.capitals + " capitals") : bad("in step with history.bin's header", st4.why);
    const first = fs.readFileSync(PI.TARGET, "utf8").split("\n")[0];
    /^\/\* sources: \[.*cliopatria.*\] \*\/$/.test(first) ? ok("first line carries `sources` (Cliopatria and Wikidata, copied from history.bin)") : bad("first line carries `sources`");
  }
}
/* the light card-to-places index (Phase 3b, decision 4): atlas/data/card-places.js is a pure function of the cards' `places` */
{
  const C = require("./build-card-places.js");
  console.log("\n\x1b[1mcard-places\x1b[0m " + path.relative(ROOT, C.TARGET) + "\n");
  if (!fs.existsSync(C.TARGET)) bad("atlas/data/card-places.js exists", "run: node .claude/atlas-build/build-card-places.js --install");
  else {
    const t2 = fs.readFileSync(C.TARGET, "utf8");
    /^\/\* sources: \[\] \*\/$/.test(t2.split("\n")[0]) ? ok("first line carries `sources` (empty: no third-party data)") : bad("first line carries `sources`");
    let st; try { st = C.build({ check: true, log: () => {} }); } catch (e) { bad("the index builds within its budget", e.message); st = null; }
    if (st) {
      st.ok ? ok("in step with the cards' `places`", st.index.counts.cards + " cards, " + st.index.ids.length + " ids, " + st.index.counts.links + " links") : bad("in step with the cards' `places`", st.why);
      const bytes2 = Buffer.byteLength(t2, "utf8");
      bytes2 <= C.BUDGET ? ok("size " + bytes2 + " bytes ≤ " + C.BUDGET + " (a split is proposed above it, not built)") : bad("size over the " + C.BUDGET + "-byte budget: propose a split", bytes2 + " bytes");
      const w2 = {}; new Function("window", t2)(w2); const X = w2.ATLAS_CARD_PLACES;
      const unresolved = X.ids.filter((id) => !reg.rows.has(id));
      unresolved.length ? bad("every id in the index resolves in the registry", unresolved.slice(0, 5).join(", ")) : ok("every id in the index resolves in the registry", X.ids.length + " ids");
      const badIdx = Object.entries(X.cards).filter(([, a]) => !Array.isArray(a) || !a.length || a.some((i) => !Number.isInteger(i) || i < 0 || i >= X.ids.length) || new Set(a).size !== a.length);
      badIdx.length ? bad("every entry is a non-empty list of distinct indices into `ids`", badIdx.slice(0, 3).map((e) => e[0]).join(", ")) : ok("every entry is a non-empty list of distinct indices into `ids`");
    }
  }
}
/* the wars table (Phase 2d): atlas/data/wars.js is a pure function of the war cards, the specs and history.bin's entity table */
{
  const Wb = require("./build-wars.js");
  console.log("\n\x1b[1mwars\x1b[0m " + path.relative(ROOT, Wb.TARGET) + "\n");
  if (!fs.existsSync(Wb.TARGET)) bad("atlas/data/wars.js exists", "run: node .claude/atlas-build/build-wars.js --install");
  else {
    const t3 = fs.readFileSync(Wb.TARGET, "utf8");
    /^\/\* sources: \[\] \*\/$/.test(t3.split("\n")[0]) ? ok("first line carries `sources` (empty: Folio's own words and registry ids)") : bad("first line carries `sources`");
    let st; try { st = Wb.build({ check: true, log: () => {} }); } catch (e) { bad("the table builds within its budget", e.message); st = null; }
    if (st) {
      st.ok ? ok("in step with the cards, the specs and history.bin", st.count.wars + " wars, " + st.count.members + " members, " + st.count.extentSides + " authored-extent sides") : bad("in step with the cards, the specs and history.bin", st.why + (st.problems && st.problems.length ? ": " + st.problems.slice(0, 4).join("; ") : ""));
      const w3 = {}; new Function("window", t3)(w3); const X = w3.ATLAS_WARS;
      const missing = []; for (const [id, w] of Object.entries(X.wars)) for (const k of ["v", "l"]) { for (const m of w[k].m) if (!reg.rows.has(m[0])) missing.push(id + " " + m[0]); if (w[k].x && !reg.rows.has(w[k].x)) missing.push(id + " " + w[k].x); }
      missing.length ? bad("every member and every extent of the table resolves in the registry", missing.slice(0, 5).join(", ")) : ok("every member and every extent of the table resolves in the registry");
      const bytes3 = Buffer.byteLength(t3, "utf8");
      bytes3 <= Wb.BUDGET ? ok("size " + bytes3 + " bytes ≤ " + Wb.BUDGET) : bad("size over the " + Wb.BUDGET + "-byte budget", bytes3 + " bytes");
    }
  }
}
console.log(`\n${pass} ok, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
