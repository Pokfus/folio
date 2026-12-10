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
   never invents a vertex: every vertex of `add` is a vertex of an AWMC polygon or a point where an AWMC edge meets the box.

   SINCE 2026-12-10 (the year audit of 99 CE; docs/atlas-v2-border-audit.md §8.1) a fix may also name `derive.row` {name, from, to} — a Cliopatria row
   intersected as one more area (its geometry's sha256 kept in `derive.rowSha`) — and `derive.side` {source, names, keep} — the side of a pinned line
   (Natural Earth's river centrelines) that holds the box corner `keep`; `derive.sources` may then be empty. Every vertex is still a source's or a box
   point. Only `side.source` becomes a pin (Cliopatria is source 0 of history.bin already). */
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
  for (const id of fx.derive.sources || []) {
    const src = ensureSource(id, { verifyOnly: true }); pins[id] = src.sha256;
    const g = JSON.parse(fs.readFileSync(src.archive, "utf8")); const polys = [];
    for (const f of g.features) for (const p of polysOf(f.geometry)) { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const q of p[0]) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; } if (x1 < w || x0 > e || y1 < s || y0 > n) continue; polys.push(p.map((r) => r.map((q) => [q[0], q[1]]))); }
    if (!polys.length) throw new Error(`${fx.id}: ${id} has no polygon in the box`);
    area = pc.intersection(area, polys.length === 1 ? polys[0] : pc.union(...polys));
  }
  /* `derive.row` (2026-12-10, the year audit of 99 CE): a Cliopatria row ITSELF is one of the areas intersected — the land a neighbour's row claims, given to this
     fix's series (with `over`). Its geometry's sha256 is written into `derive.rowSha` (Cliopatria is source 0 of history.bin already, so it is not a pin). */
  let rowSha = null;
  if (fx.derive.row) {
    const R = fx.derive.row, f = G.features.find((x) => x.properties.Name === R.name && x.properties.FromYear === R.from && x.properties.ToYear === R.to);
    if (!f) throw new Error(`${fx.id}: no Cliopatria row ${R.name} ${R.from}..${R.to}`);
    rowSha = crypto.createHash("sha256").update(JSON.stringify(f.geometry.coordinates)).digest("hex");
    area = pc.intersection(area, polysOf(f.geometry).map((p) => p.map((r) => r.map((q) => [q[0], q[1]]))));
  }
  /* `derive.minus` (2026-12-10, the year audit of 200 CE): Cliopatria rows taken OUT of the area (applied after the side below), each row's sha256 kept. */
  const minusSha = [];
  const minusRows = (fx.derive.minus || []).map((R) => { const f = G.features.find((x) => x.properties.Name === R.name && x.properties.FromYear === R.from && x.properties.ToYear === R.to); if (!f) throw new Error(`${fx.id}: no Cliopatria row ${R.name} ${R.from}..${R.to} to subtract`); minusSha.push(crypto.createHash("sha256").update(JSON.stringify(f.geometry.coordinates)).digest("hex")); return polysOf(f.geometry).map((p) => p.map((r) => r.map((q) => [q[0], q[1]]))); });
  /* `derive.side`: the side of a pinned river line (Natural Earth's centrelines, public domain) that holds the box corner `keep`. The line's parts whose name
     matches `names` are chained end to start; the chain must enter the box once and leave it once; the side is the chain inside the box closed along the box's
     edge through `keep`. So every vertex is the river's, a box corner or where the river meets the box — none is drawn. */
  if (fx.derive.side) {
    const D = fx.derive.side, src = ensureSource(D.source, { verifyOnly: true }); pins[D.source] = src.sha256;
    const { readShp, readDbf } = require("./lib/shp.js");
    const shp = fs.readdirSync(src.dir).find((x) => /\.shp$/.test(x)), file = path.join(src.dir, shp), dbf = readDbf(file.replace(/\.shp$/, ".dbf"));
    const nameCol = dbf.fields.findIndex((fl) => (fl.name || fl) === "name"), re = new RegExp(D.names);
    const parts = []; let i = 0;
    for (const rec of readShp(file)) { const row = dbf.rows[i++]; const nm = String(Array.isArray(row) ? row[nameCol] : row.name || ""); if (!re.test(nm)) continue; for (const xy of rec.parts) { const pts = []; for (let k = 0; k < xy.length; k += 2) pts.push([xy[k], xy[k + 1]]); parts.push(pts); } }
    const key = (q) => q[0].toFixed(7) + "," + q[1].toFixed(7);
    const chains = parts.map((p) => p.slice());
    for (let joined = true; joined;) { joined = false; for (let a = 0; a < chains.length && !joined; a++) for (let b = 0; b < chains.length && !joined; b++) { if (a === b) continue; if (key(chains[a][chains[a].length - 1]) === key(chains[b][0])) { chains[a] = chains[a].concat(chains[b].slice(1)); chains.splice(b, 1); joined = true; } } }
    const inBox = (q) => q[0] > w && q[0] < e && q[1] > s && q[1] < n;
    const cross = (p, q) => { let best = null; for (const [t0, x0, y0, x1, y1] of [[0, w, s, e, s], [1, e, s, e, n], [2, e, n, w, n], [3, w, n, w, s]]) { const dx = q[0] - p[0], dy = q[1] - p[1], ex = x1 - x0, ey = y1 - y0, den = dx * ey - dy * ex; if (!den) continue; const t = ((x0 - p[0]) * ey - (y0 - p[1]) * ex) / den, u = ((x0 - p[0]) * dy - (y0 - p[1]) * dx) / den; if (t >= 0 && t <= 1 && u >= 0 && u <= 1 && (!best || t < best.t)) best = { t, q: [p[0] + t * dx, p[1] + t * dy], edge: t0, u }; } return best; };
    let run = null;
    for (const c of chains) { let cur = null; for (let k = 1; k < c.length; k++) { const a = c[k - 1], b = c[k]; if (!inBox(a) && inBox(b)) { const x = cross(a, b); cur = { entry: x, pts: [] }; } if (cur && inBox(b)) cur.pts.push(b); if (cur && inBox(a) && !inBox(b)) { const x = cross(b, a); cur.exit = x; if (run) throw new Error(`${fx.id}: the line enters the box more than once`); run = cur; cur = null; } } }
    if (!run || !run.exit) throw new Error(`${fx.id}: the line does not cross the box once`);
    const corners = [[w, s], [e, s], [e, n], [w, n]], pos = (x) => x.edge + x.u;   // perimeter position, counter-clockwise from the south-west corner
    const walk = (from, to, dir) => { const out = []; let p = from; for (let g = 0; g < 4; g++) { const c = dir > 0 ? Math.floor(p) + 1 : Math.ceil(p) - 1; const ahead = dir > 0 ? (to > p ? to : to + 4) : (to < p ? to : to - 4); if (dir > 0 ? c >= ahead : c <= ahead) break; out.push(corners[((c % 4) + 4) % 4]); p = c; } return out; };
    const pe = pos(run.exit), pn = pos(run.entry), K = D.keep;
    const ccw = walk(pe, pn, 1), cw = walk(pe, pn, -1), has = (l) => l.some((c) => c[0] === K[0] && c[1] === K[1]);
    if (has(ccw) === has(cw)) throw new Error(`${fx.id}: the corner ${K} does not decide the side`);
    const ring = [run.entry.q, ...run.pts, run.exit.q, ...(has(ccw) ? ccw : cw)]; ring.push(ring[0]);
    area = pc.intersection(area, [ring]);
  }
  for (const mp of minusRows) area = pc.difference(area, mp);
  if (!area.length) throw new Error(`${fx.id}: the sources share no area in the box`);
  const best = area.map((p) => ({ p, km2: ringKm2(p[0]) })).sort((a, b) => b.km2 - a.km2)[0];
  const ring = best.p[0].slice(0, -1).map((q) => [r5(q[0]), r5(q[1])]);
  const rows = {};
  for (const f of G.features) { const P = f.properties; if (P.Name !== fx.name || P.FromYear > fx.years[1] || P.ToYear < fx.years[0]) continue; rows[P.FromYear + ".." + P.ToYear] = crypto.createHash("sha256").update(JSON.stringify(f.geometry.coordinates)).digest("hex"); }
  const out = { add: ring, addKm2: +ringKm2(ring).toFixed(1), rows, pins };
  const same = JSON.stringify(out) === JSON.stringify({ add: fx.add, addKm2: fx.addKm2, rows: fx.rows, pins: fx.pins }) && (!rowSha || fx.derive.rowSha === rowSha) && (!minusSha.length || JSON.stringify(fx.derive.minusSha) === JSON.stringify(minusSha));
  if (rowSha && WRITE) fx.derive.rowSha = rowSha;
  if (minusSha.length && WRITE) fx.derive.minusSha = minusSha;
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
