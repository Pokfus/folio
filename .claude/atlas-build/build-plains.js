#!/usr/bin/env node
/* build-plains.js — area-outlines-plains.json: the outlines of the plains, and of the few uplands, basins and wetlands, that no source outlines whole (2027-01-02, the owner: "this (and all plains) should be a highlighted area, not a dot")

     node .claude/atlas-build/build-plains.js [--write] [--png <dir>]        then build-area-outlines.js --install and build-card-faces.js --install

   OpenStreetMap has these as a point or not at all and Natural Earth has none of them by name, so each is DERIVED, and how is stated per row:
     · `dem`: the ground joined to the card's point in ETOPO 2022 15″ (only the tiles under `box`, each pinned by its sha256 in sources.json): at or under `max` metres and at or over `min`, with no more than
       `relief` metres between the highest and lowest texel within `r` texels, inside `box` and its `clip` ring; `close` texels join it over the valleys cut into it, an opening of `open` texels cuts the valleys that run up out of it. `km2` is the size the card cites, printed beside ours.
     · `union` (the continental plains): the regions of Natural Earth (`ne`) and RESOLVE's ecoregions (`eco`) that make the plain up, each cut to its `clip` ring where it runs on past the plain's edge, then the
       gaps between them closed, the holes filled (an upland inside the plain is part of it) and the mountains of `minus` (Natural Earth) taken out. `bounds` says whose definition the edges follow.
   The edge of a plain is a convention, not a line on the ground: these are study outlines, good to some tens of kilometres for the two great plains. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { readShp, readDbf } = require("./lib/shp.js");
const { ensureSource } = require("./fetch-sources.js");
const OUT = path.join(__dirname, "area-outlines-plains.json");
const argv = process.argv.slice(2), PNG = argv.includes("--png") ? argv[argv.indexOf("--png") + 1] : "";
const PLAINS = {
  kanto: { name: "Kantō Plain", at: [139.75, 35.9], dem: { max: 160, relief: 45, r: 3, open: 4, box: [138.9, 34.85, 141, 36.75] } },
  nobi: { name: "Nōbi Plain", at: [136.8, 35.2], dem: { max: 60, relief: 30, r: 2, open: 4, box: [136.4, 34.95, 137.03, 35.55] }, km2: 1800 },
  ishikari: { name: "Ishikari Plain", at: [141.6, 43.15], dem: { max: 60, relief: 30, r: 2, open: 4, box: [141.1, 42.75, 142.1, 43.75] } },
  "east-european": { name: "East European Plain", at: [40, 57.5],
    bounds: "the card gru-908: the Arctic seas to the Black and Caspian Seas, the Urals west towards Poland and the Carpathians",
    union: { ne: [1159104317, 1730073981, 1159104109, 1159103235, 1159104021, 1159103237, 1730073003, 1730072149], eco: [654, 661, 679, 717, 735, 776, 815], minus: [1159104301, 1159103937, 1159104305], cell: 0.1, close: 8,
      clip: [[23.5, 49], [23.5, 54.4], [20.9, 55.2], [20.5, 57.8], [23, 59.6], [28.2, 59.9], [30, 60.7], [34, 61.5], [35.2, 63.5], [38.5, 64.6], [43, 69.5], [60, 70.3], [66.5, 69], [64, 66], [59.5, 62], [58.5, 54], [59, 50.5], [54.5, 46.3], [52.5, 45], [47.8, 43.2], [44, 44], [39, 45], [33.3, 45.9], [28.5, 45.2], [26.9, 46.6], [25.5, 48.5]] } },
  "indo-gangetic": { name: "Indo-Gangetic Plain", at: [80, 27],
    bounds: "the card gin-907: the Indus valley to the Ganges–Brahmaputra delta, between the Himalayan foothills and the peninsula",
    union: { ne: [1159104223, 1159104245, 1159103509, 1159103515], eco: [287, 238, 282, 323, 317, 314], cell: 0.05, close: 6, ecoClip: { 314: [[66.5, 23.5], [66.5, 26], [67.2, 29], [70, 29.3], [70, 33], [75, 33], [77, 31], [77, 28.2], [74.5, 29], [72.5, 28.8], [70.3, 27.6], [69.3, 26.5], [69.2, 25], [69.5, 23.5]] } } },
  everglades: { name: "Everglades", at: [-80.7, 26], km2: 10360, bounds: "the card geo-819: the marsh south of Lake Okeechobee to Florida Bay, before the canals; the ecoregion also takes in Big Cypress and the land north of the lake",
    union: { ne: [], eco: [581], cell: 0.02, close: 4, clip: [[-80.85, 26.68], [-80.6, 26.85], [-80.35, 26.85], [-80.2, 26.4], [-80.25, 25.9], [-80.42, 25.5], [-80.45, 25.15], [-81.2, 25.05], [-81.2, 25.45], [-80.9, 25.9], [-80.87, 26.3]] } },
  shillong: { name: "Shillong Plateau", at: [91.6, 25.5], bounds: "the card gin-915: the Garo, Khasi and Jaintia Hills; the ecoregion's hills east of them (Karbi Anglong, North Cachar) are cut away",
    union: { ne: [], eco: [244], cell: 0.02, close: 4, clip: [[89.7, 24.9], [89.7, 26.2], [91.8, 26.2], [92.3, 25.8], [92.8, 25.5], [92.5, 24.9]] } },
  malwa: { name: "Malwa Plateau", at: [75.8655, 22.9], bounds: "the card gin-920: the Vindhya Range on the south and east, the fall to Gujarat on the west; western Madhya Pradesh and the south-eastern corner of Rajasthan",
    dem: { min: 390, close: 8, open: 8, box: [73.9, 22, 79, 25.4], clip: [[74.2, 22.1], [74.35, 23.9], [74.9, 24.6], [76.2, 24.9], [77.6, 24.9], [78.4, 24.2], [78.3, 23.2], [77.6, 22.7]] } },
  turpan: { name: "Turpan Depression", at: [89.2, 42.7], dem: { max: 200, close: 3, open: 3, box: [87.5, 41.9, 91.5, 43.5] } },
  valdai: { name: "Valdai Hills", at: [33.3, 57.1], bounds: "the card gru-922: Tver and Novgorod Oblasts, the divide of the Western Dvina, the Msta and the Volga",
    dem: { min: 190, close: 8, open: 8, box: [30.5, 55.4, 36, 59], clip: [[31, 56], [31, 57.5], [32.5, 59], [35.5, 59], [35.2, 57.8], [34.4, 56.6], [33.4, 55.8]] } },
};
const inside = (x, y, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [d, e] = ring[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
/* a mask is { w, h, x0, y1 (its top), s (degrees a cell), m } */
function morph(M, r, want) {   // dilate (want 1) or erode (want 0) by a disc of r cells
  const { w, h, m } = M, out = new Uint8Array(m), D = []; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) D.push([x, y]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (m[i] !== want) continue; if (!((x && m[i - 1] !== want) || (x < w - 1 && m[i + 1] !== want) || (y && m[i - w] !== want) || (y < h - 1 && m[i + w] !== want))) continue; for (const [a, b] of D) { const X = x + a, Y = y + b; if (X >= 0 && X < w && Y >= 0 && Y < h) out[Y * w + X] = want; } }
  return { ...M, m: out };
}
function flood(M, starts, want) { const { w, h, m } = M, seen = new Uint8Array(w * h), st = starts.filter((i) => m[i] === want); st.forEach((i) => seen[i] = 1); while (st.length) { const i = st.pop(), x = i % w; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && !seen[j] && m[j] === want) { seen[j] = 1; st.push(j); } } return seen; }
function solid(M, at) {   // the part joined to the point, its holes filled
  const { w, h } = M, px = Math.floor((at[0] - M.x0) / M.s), py = Math.floor((M.y1 - at[1]) / M.s), near = [];
  for (let d = 0; d < 12 && !near.length; d++) for (let y = -d; y <= d; y++) for (let x = -d; x <= d; x++) { const i = (py + y) * w + px + x; if (M.m[i] === 1) near.push(i); }
  const part = { ...M, m: flood(M, near.slice(0, 1), 1) }, rim = []; for (let x = 0; x < w; x++) rim.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) rim.push(y * w, y * w + w - 1);
  return { ...M, m: flood(part, rim, 0).map((v) => 1 - v) };
}
function trace(M) {   // the outer edge of a solid mask, clockwise, as degrees
  const { w, h, m } = M, on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x] === 1; let i = m.indexOf(1), x = i % w, y = (i - x) / w, d = 0; const X = x, Y = y, out = [], V = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  do { out.push([M.x0 + x * M.s, M.y1 - y * M.s]); x += V[d][0]; y += V[d][1]; const R = [[0, 0], [-1, 0], [-1, -1], [0, -1]], L = [[0, -1], [0, 0], [-1, 0], [-1, -1]]; const r = on(x + R[d][0], y + R[d][1]), l = on(x + L[d][0], y + L[d][1]); d = l ? (d + 3) % 4 : r ? d : (d + 1) % 4; } while (x !== X || y !== Y || d !== 0);
  const mid = out.map((p, k) => { const q = out[(k + 1) % out.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }); mid.push(mid[0]); return mid;   // the midpoints of the cell edges: no stair
}
function dp(pts, eps) { const keep = new Uint8Array(pts.length), far = pts.reduce((b, p, i) => Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]) > Math.hypot(pts[b][0] - pts[0][0], pts[b][1] - pts[0][1]) ? i : b, 0), st = [[0, far], [far, pts.length - 1]]; keep[0] = keep[far] = keep[pts.length - 1] = 1;
  while (st.length) { const [a, b] = st.pop(), [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, L = dx * dx + dy * dy; let best = eps, bi = -1; for (let i = a + 1; i < b; i++) { let t = L ? ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); const d = Math.hypot(pts[i][0] - ax - t * dx, pts[i][1] - ay - t * dy); if (d > best) { best = d; bi = i; } } if (bi > 0) { keep[bi] = 1; st.push([a, bi], [bi, b]); } }
  return pts.filter((_, i) => keep[i]); }
const km2 = (M) => { let a = 0; for (let y = 0; y < M.h; y++) { let n = 0; for (let x = 0; x < M.w; x++) n += M.m[y * M.w + x]; a += n * (M.s * 111.195) ** 2 * Math.cos((M.y1 - (y + 0.5) * M.s) * Math.PI / 180); } return Math.round(a); };
/* ETOPO's 15° tiles under a box, joined; the whole set of 288 is not fetched for a few of them */
async function tile(x, y) {   // x its west edge, y its north edge
  const n = "ETOPO_2022_v1_15s_" + (y < 0 ? "S" : "N") + String(Math.abs(y)).padStart(2, "0") + (x < 0 ? "W" : "E") + String(Math.abs(x)).padStart(3, "0") + "_surface.tif";
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, "sources.json"), "utf8")), src = Object.values(S.sources || S).find((q) => q.id === "etopo-2022-15s"), pin = src.fileset.find((f) => f.name === n), dir = path.join(__dirname, "src", "etopo-2022-15s"), file = path.join(dir, n), sum = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
  if (!fs.existsSync(file)) { fs.mkdirSync(dir, { recursive: true }); require("child_process").execFileSync("curl", ["-sSf", "-m", "300", "-o", file, src.url + n]); }
  if (sum(file) !== pin.sha256) throw new Error(n + ": not the pinned file");
  return (await (await (await require("geotiff").fromFile(file)).getImage()).readRasters())[0];
}
async function demMask(p) {
  const d = p.dem, s = 15 / 3600, r = d.relief ? d.r : 0, [W, So, E, N] = d.box, x0 = Math.round(W / s), y0 = Math.round(N / s), w = Math.round((E - W) / s), h = Math.round((N - So) / s), m = new Uint8Array(w * h), tiles = new Map();   // whole texels from 0° E, 0° N
  for (let X = Math.floor((x0 - r) / 3600); X <= Math.floor((x0 + w + r) / 3600); X++) for (let Y = Math.ceil((y0 - h - r) / 3600); Y <= Math.ceil((y0 + r) / 3600); Y++) tiles.set(X + "," + Y, await tile(X * 15, Y * 15));
  const z = (x, y) => { const gx = x0 + x, gy = y0 - y, X = Math.floor(gx / 3600), Y = Math.ceil(gy / 3600); return tiles.get(X + "," + Y)[(Y * 3600 - gy) * 3600 + gx - X * 3600]; };
  const low = d.min === undefined && d.relief;   // a coastal plain: the sea reads as low level ground too; it is water below -5.5 m, and the window cuts the rest to the land
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = z(x, y); if (d.max !== undefined && !(v <= d.max)) continue; if (d.min !== undefined && !(v >= d.min)) continue; if (low && !(v > -5.5)) continue;
    if (d.clip && !inside(W + (x + 0.5) * s, N - (y + 0.5) * s, d.clip)) continue;
    if (d.relief) { let lo = 1e9, hi = -1e9; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const q = Math.max(0, z(x + a, y + b)); if (q < lo) lo = q; if (q > hi) hi = q; } if (hi - lo > d.relief) continue; }
    m[y * w + x] = 1;
  }
  let M = { w, h, x0: x0 * s, y1: y0 * s, s, m }; if (d.close) { M = morph(M, d.close, 1); M = morph(M, d.close, 0); } M = morph(M, d.open, 0); M = solid(M, p.at); M = morph(M, d.open, 1); return solid(M, p.at);
}
function shapes(dir, base, pick) { const f = path.join(ensureSource(dir).dir, base), rows = readDbf(f + ".dbf", "utf8").rows, out = new Map(); let i = 0; for (const rec of readShp(f + ".shp")) { const id = pick(rows[i++]); if (id) out.set(id, rec.parts.map((xy) => { const g = []; for (let k = 0; k < xy.length; k += 2) g.push([xy[k], xy[k + 1]]); return g; })); } return out; }
function unionMask(p) {
  const u = p.union, ne = !u.ne.length ? new Map() : shapes("ne-10m-regions-polys", "ne_10m_geography_regions_polys", (r) => u.ne.concat(u.minus || []).includes(Number(r.NE_ID)) && "ne:" + r.NE_ID), eco = u.eco.length ? shapes("resolve-ecoregions-2017", "Ecoregions2017", (r) => u.eco.includes(Number(r.ECO_ID)) && "eco:" + r.ECO_ID) : new Map();
  if (ne.size !== u.ne.length + (u.minus || []).length || eco.size !== u.eco.length) throw new Error(p.name + ": a region is missing");
  const off = (u.minus || []).map((k) => ne.get("ne:" + k)); for (const k of u.minus || []) ne.delete("ne:" + k);
  const all = [...ne, ...eco]; let W = 999, So = 999, E = -999, N = -999; for (const [, rs] of all) for (const r of rs) for (const [x, y] of r) { W = Math.min(W, x); E = Math.max(E, x); So = Math.min(So, y); N = Math.max(N, y); }
  const s = u.cell, pad = (u.close + 2) * s; W -= pad; So -= pad; E += pad; N += pad; const w = Math.ceil((E - W) / s), h = Math.ceil((N - So) / s), m = new Uint8Array(w * h);
  for (const [id, rings] of all) { const cut = (u.ecoClip || {})[id.slice(4)] || u.clip; for (let y = 0; y < h; y++) { const Y = N - (y + 0.5) * s, xs = []; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > Y) !== (r[j][1] > Y)) xs.push((r[j][0] - r[i][0]) * (Y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]); xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.ceil((xs[k] - W) / s - 0.5); x < (xs[k + 1] - W) / s - 0.5; x++) if (!cut || inside(W + (x + 0.5) * s, Y, cut)) m[y * w + x] = 1; } }
  let M = { w, h, x0: W, y1: N, s, m }; M = morph(M, u.close, 1); M = solid(M, p.at); M = morph(M, u.close, 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = W + (x + 0.5) * s, Y = N - (y + 0.5) * s; if (M.m[y * w + x] && off.some((rs) => rs.some((g) => inside(X, Y, g)))) M.m[y * w + x] = 0; }
  return solid(M, p.at);
}
(async () => {
  const rows = {};
  for (const [id, p] of Object.entries(PLAINS)) {
    const M = p.dem ? await demMask(p) : unionMask(p), ring = dp(trace(M), p.dem ? 0.004 : p.union.cell < 0.05 ? 0.008 : 0.04).map((q) => q.map((v) => Math.round(v * 1000) / 1000)), a = km2(M);
    console.log(p.name + ": " + a + " km²" + (p.km2 ? " (the card: about " + p.km2 + ")" : "") + ", " + ring.length + " points"); rows[id] = { name: p.name, from: p.dem ? "etopo-2022-15s" : [p.union.ne.length && "ne-10m-regions-polys", p.union.eco.length && "resolve-ecoregions-2017"].filter(Boolean).join(", "), km2: a, rings: [ring] };
  }
  if (PNG) fs.writeFileSync(path.join(PNG, "plains.json"), JSON.stringify(rows));
  if (argv.includes("--write")) { fs.writeFileSync(OUT, '{"note":"GENERATED by build-plains.js: do not edit.","rows":{\n' + Object.entries(rows).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n") + "\n}}\n"); console.log("wrote " + path.relative(process.cwd(), OUT)); }
})().catch((e) => { console.error(e); process.exit(1); });
