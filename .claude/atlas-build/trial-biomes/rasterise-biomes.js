/* rasterise-biomes.js — the biome trial (2026-12-05): RESOLVE Ecoregions 2017 biomes + Natural Earth glaciated areas,
   rasterised to one equirectangular class map of the Mediterranean. NOT part of the site; nothing it writes ships.

   NODE_PATH=<scratch>/nm/node_modules node rasterise-biomes.js <Ecoregions2017.shp> <ne_10m_glaciated_areas.shp> <out dir> [palettes.json]

   Region 20°W–50°E, 25°N–50°N at 0.01° a pixel (7000 × 2500; ~1.1 km north–south, ~0.89 km east–west at 37°N).
   Output: classes.png — 8-bit grey, the value is the class: 1–14 the RESOLVE BIOME_NUM, 15 permanent ice (Natural Earth,
   painted last, on top), 16 RESOLVE's "Rock and Ice" (BIOME_NUM 98, if any falls in the region), 0 no data (sea, lakes).
   Every no-data pixel within 12 px of a class takes its nearest class (a ring dilation), so where the Atlas's OSM coast and
   RESOLVE's coast disagree the land still has a biome; the Atlas's own coast decides land and sea at draw time.
   With palettes.json, also writes preview-<name>-<light|dark>.png (flat colours, no hillshade) for each palette. */
"use strict";
const fs = require("fs"), path = require("path");
const shapefile = require("shapefile");
const { PNG } = require("pngjs");

const [SHP, GLAC, OUT, PALS] = process.argv.slice(2);
if (!SHP || !GLAC || !OUT) { console.error("usage: rasterise-biomes.js <eco.shp> <glac.shp> <out> [palettes.json]"); process.exit(2); }
const LON0 = -20, LON1 = 50, LAT0 = 25, LAT1 = 50, STEP = 0.01;
const W = Math.round((LON1 - LON0) / STEP), H = Math.round((LAT1 - LAT0) / STEP);
const cls = new Uint8Array(W * H);
const ICE = 15, ROCK = 16;

// even-odd scanline fill of one polygon (its rings: outer + holes) at pixel centres
function fillPolygon(rings, value) {
  let yMin = Infinity, yMax = -Infinity; const edges = [];
  for (const ring of rings) for (let i = 0, n = ring.length; i < n - 1; i++) {
    const x0 = (ring[i][0] - LON0) / STEP, y0 = (LAT1 - ring[i][1]) / STEP, x1 = (ring[i + 1][0] - LON0) / STEP, y1 = (LAT1 - ring[i + 1][1]) / STEP;
    if (y0 === y1) continue;
    edges.push(y0 < y1 ? [y0, y1, x0, (x1 - x0) / (y1 - y0)] : [y1, y0, x1, (x0 - x1) / (y0 - y1)]);
    yMin = Math.min(yMin, y0, y1); yMax = Math.max(yMax, y0, y1);
  }
  const r0 = Math.max(0, Math.ceil(yMin - 0.5)), r1 = Math.min(H - 1, Math.floor(yMax - 0.5));
  if (r0 > r1) return;
  edges.sort((a, b) => a[0] - b[0]);
  let active = [], k = 0; const xs = [];
  for (let r = r0; r <= r1; r++) {
    const yc = r + 0.5;
    while (k < edges.length && edges[k][0] <= yc) active.push(edges[k++]);
    active = active.filter((e) => e[1] > yc);
    xs.length = 0; for (const e of active) xs.push(e[2] + (yc - e[0]) * e[3]);
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const c0 = Math.max(0, Math.ceil(xs[i] - 0.5)), c1 = Math.min(W - 1, Math.floor(xs[i + 1] - 0.5));
      for (let c = c0, o = r * W + c0; c <= c1; c++, o++) cls[o] = value;
    }
  }
}
const inBox = (geom) => {
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  for (const p of polys) for (const pt of p[0]) { if (pt[0] < a) a = pt[0]; if (pt[0] > b) b = pt[0]; if (pt[1] < c) c = pt[1]; if (pt[1] > d) d = pt[1]; }
  return !(b < LON0 || a > LON1 || d < LAT0 || c > LAT1);
};
async function paint(file, valueOf, tally) {
  const src = await shapefile.open(file, file.replace(/\.shp$/, ".dbf"));
  for (let r = await src.read(); !r.done; r = await src.read()) {
    const f = r.value; if (!f.geometry || !inBox(f.geometry)) continue;
    const v = valueOf(f.properties); if (!v) continue;
    tally(f.properties, v);
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const p of polys) fillPolygon(p, v);
  }
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const seen = {};
  await paint(SHP, (p) => (p.BIOME_NUM >= 1 && p.BIOME_NUM <= 14 ? p.BIOME_NUM : p.BIOME_NUM === 98 ? ROCK : 0),
    (p, v) => { const k = v + " " + p.BIOME_NAME; seen[k] = (seen[k] || 0) + 1; });
  let glac = 0; await paint(GLAC, () => ICE, () => glac++);
  // ring dilation into no data, 12 px
  let grown = 0;
  for (let pass = 0; pass < 12; pass++) {
    const src = cls.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const o = y * W + x; if (src[o]) continue;
      const v = (x > 0 && src[o - 1]) || (x < W - 1 && src[o + 1]) || (y > 0 && src[o - W]) || (y < H - 1 && src[o + W]);
      if (v) { cls[o] = v; grown++; }
    }
  }
  const hist = {}; for (const v of cls) hist[v] = (hist[v] || 0) + 1;
  const png = new PNG({ width: W, height: H, colorType: 0, inputColorType: 0, bitDepth: 8 });
  png.data = Buffer.from(cls);
  const buf = PNG.sync.write(png, { colorType: 0, inputColorType: 0 });
  fs.writeFileSync(path.join(OUT, "classes.png"), buf);
  const meta = { lon0: LON0, lon1: LON1, lat0: LAT0, lat1: LAT1, w: W, h: H, step: STEP, ecoregions: seen, glacierPolygons: glac, dilated: grown, histogram: hist, bytes: buf.length };
  fs.writeFileSync(path.join(OUT, "classes.json"), JSON.stringify(meta, null, 1));
  console.log(JSON.stringify(meta, null, 1));
  if (PALS) {
    const pals = JSON.parse(fs.readFileSync(PALS, "utf8")).palettes;
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const sw = 2;   // previews at half size
    for (const [name, p] of Object.entries(pals)) for (const theme of ["light", "dark"]) {
      const lut = []; for (let i = 0; i < 17; i++) lut.push(hex((p[theme][i] || (theme === "light" ? "#ffffff" : "#000000"))));
      const pw = W / sw, ph = H / sw, out = new PNG({ width: pw, height: ph });
      for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) { const c = lut[cls[y * sw * W + x * sw]], o = (y * pw + x) * 4; out.data[o] = c[0]; out.data[o + 1] = c[1]; out.data[o + 2] = c[2]; out.data[o + 3] = 255; }
      fs.writeFileSync(path.join(OUT, `preview-${name}-${theme}.png`), PNG.sync.write(out));
    }
  }
})().catch((e) => { console.error(e); process.exit(1); });
