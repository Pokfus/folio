#!/usr/bin/env node
/* derive-awmc-fixes.js — the `add` corrections of geometry-fixes.json, derived (never drawn) from the pinned AWMC extents (2026-12-06, the year audit of 100 CE;
   docs/atlas-v2-border-audit.md §8).

     node --max-old-space-size=6000 .claude/atlas-build/derive-awmc-fixes.js [--write] [--check]      (from the repo root; needs fetch-sources.js cliopatria
                                                                                                         awmc-roman-extent-117 awmc-roman-extent-200)

   An `add` fix of geometry-fixes.json says: "to every Cliopatria row of `series` named `name` alive in `years`, ADD this area". The area is not authored. For each
   fix that names a `derive` block this script takes the polygons of EVERY source in `derive.sources` (the AWMC extents of the Roman Empire in 117 and in 200 CE,
   ODbL, pinned in sources.json), intersects them with one another and with `derive.box` [west, south, east, north] — so the area is land BOTH files call Roman,
   inside a box chosen so that its straight sides fall inside Cliopatria's own Roman polygon or in the sea — and keeps the largest piece. It writes into the fix:

     add      the ring (lon, lat to 5 decimals, open), the only geometry the build reads
     addKm2   its area
     rows     { "<FromYear>..<ToYear>": sha256 of the source row's geometry } for every Cliopatria row the fix touches — the build refuses a row whose geometry
              is no longer that (a stale fix), as the ring fix's `from` does
     pins     { <source id>: sha256 } of the sources the ring was derived from — the build refuses when sources.json pins other bytes

   --check recomputes all of it and fails when the committed file differs; --write rewrites geometry-fixes.json (one fix per line group, as committed). The script
   never invents a vertex: every vertex of `add` is a vertex of an AWMC polygon or a point where an AWMC edge meets the box. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const pc = require("polygon-clipping");
const { ensureSource } = require("./fetch-sources.js");
const HERE = __dirname, FILE = path.join(HERE, "geometry-fixes.json");
const argv = process.argv.slice(2), WRITE = argv.includes("--write"), CHECK = argv.includes("--check");
const D2R = Math.PI / 180;
const ringKm2 = (ring) => { let a = 0; const lat0 = ring.reduce((t, p) => t + p[1], 0) / ring.length, k = Math.cos(lat0 * D2R); for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) a += (ring[j][0] - ring[i][0]) * k * (ring[j][1] + ring[i][1]) / 2; return Math.abs(a) * 111195 * 111195 / 1e6; };
const polysOf = (g) => (!g ? [] : g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []);
const r5 = (v) => Math.round(v * 1e5) / 1e5;
const doc = JSON.parse(fs.readFileSync(FILE, "utf8"));
const todo = doc.fixes.filter((f) => f.derive);
if (!todo.length) { console.log("no fix with a derive block"); process.exit(0); }
const clio = ensureSource("cliopatria", { verifyOnly: true });
const G = JSON.parse(fs.readFileSync(path.join(clio.dir, "cliopatria_polities_only.geojson"), "utf8"));
let bad = 0;
for (const fx of todo) {
  const [w, s, e, n] = fx.derive.box; let area = [[[[w, s], [e, s], [e, n], [w, n], [w, s]]]]; const pins = {};
  for (const id of fx.derive.sources) {
    const src = ensureSource(id, { verifyOnly: true }); pins[id] = src.sha256;
    const g = JSON.parse(fs.readFileSync(src.archive, "utf8")); const polys = [];
    for (const f of g.features) for (const p of polysOf(f.geometry)) { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const q of p[0]) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; } if (x1 < w || x0 > e || y1 < s || y0 > n) continue; polys.push(p.map((r) => r.map((q) => [q[0], q[1]]))); }
    if (!polys.length) throw new Error(`${fx.id}: ${id} has no polygon in the box`);
    area = pc.intersection(area, polys.length === 1 ? polys[0] : pc.union(...polys));
  }
  if (!area.length) throw new Error(`${fx.id}: the sources share no area in the box`);
  const best = area.map((p) => ({ p, km2: ringKm2(p[0]) })).sort((a, b) => b.km2 - a.km2)[0];
  const ring = best.p[0].slice(0, -1).map((q) => [r5(q[0]), r5(q[1])]);
  const rows = {};
  for (const f of G.features) { const P = f.properties; if (P.Name !== fx.name || P.FromYear > fx.years[1] || P.ToYear < fx.years[0]) continue; rows[P.FromYear + ".." + P.ToYear] = crypto.createHash("sha256").update(JSON.stringify(f.geometry.coordinates)).digest("hex"); }
  const out = { add: ring, addKm2: +ringKm2(ring).toFixed(1), rows, pins };
  const same = JSON.stringify(out) === JSON.stringify({ add: fx.add, addKm2: fx.addKm2, rows: fx.rows, pins: fx.pins });
  console.log(`${fx.id}: ${ring.length} vertices, ${out.addKm2} km², ${Object.keys(rows).length} rows (${Object.keys(rows).join(", ")}), other pieces dropped: ${area.length - 1}${same ? " — as committed" : " — DIFFERS from the committed file"}`);
  if (!same) { bad++; if (WRITE) Object.assign(fx, out); }
}
if (WRITE && bad) {
  // the file's own layout: one key per line at one space, the long coordinate arrays on one line each
  const lines = ["{", ' "_about": ' + JSON.stringify(doc._about) + ",", ' "fixes": ['];
  doc.fixes.forEach((f, i) => { lines.push("  {"); const ks = Object.keys(f); ks.forEach((k, j) => { const v = f[k]; const txt = Array.isArray(v) && v.length && typeof v[0] === "string" && k === "evidence" ? "[\n" + v.map((x) => "    " + JSON.stringify(x)).join(",\n") + "\n   ]" : JSON.stringify(v).replace(/^\{"/, '{ "').replace(/\}$/, " }").replace(/","/g, '", "'); lines.push("   " + JSON.stringify(k) + ": " + (typeof v === "object" && !Array.isArray(v) ? JSON.stringify(v) : txt) + (j < ks.length - 1 ? "," : "")); }); lines.push("  }" + (i < doc.fixes.length - 1 ? "," : "")); });
  lines.push(" ]", "}", "");
  fs.writeFileSync(FILE, lines.join("\n")); JSON.parse(fs.readFileSync(FILE, "utf8")); console.log("wrote geometry-fixes.json");
} else if (bad && CHECK) { console.error("geometry-fixes.json lags its sources: run derive-awmc-fixes.js --write"); process.exit(1); }
