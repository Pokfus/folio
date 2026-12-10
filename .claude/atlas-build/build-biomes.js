#!/usr/bin/env node
/* build-biomes.js — the BIOME land tint (2026-12-05): RESOLVE Ecoregions 2017 by biome + Natural Earth's glaciated areas, rasterised.

     node --max-old-space-size=6000 build-biomes.js              → out/biomes/
     node --max-old-space-size=6000 build-biomes.js --install    …and copy it into atlas/data/biomes/ (replacing what is there)

   WHY (the owner, 2026-12-05, after the Mediterranean trial in trial-biomes/): a land colour that says what the land IS — forest, grassland,
   desert, tundra, ice — in place of the height ramp, readable in any year (biomes are potential natural vegetation, not today's fields;
   docs/atlas-land-cover-options.md). The colours are NOT here: a texel is a CLASS, and atlas.js colours it per theme (BIOME_PALETTE).

   CLASSES (one byte a texel): 0 no data, 1–14 RESOLVE's BIOME_NUM, 15 permanent ice (Natural Earth, painted last, over everything),
   16 RESOLVE's "Rock and Ice" ecoregion (filed under BIOME_NUM 11 with the biome name "N/A"; kept apart from tundra).

   TWO LEVELS, as the relief has (atlas.js picks; atlas-gl.js samples):
   - B0.png — the whole world, 4096 × 2048 (0.088° ≈ 9.8 km a texel), every texel filled: a no-data texel (the sea, a lake, an island
     RESOLVE leaves out) takes the class of the nearest classed texel, so ANY pixel the Atlas's own coast calls land has a biome.
   - tiles/<x>-<y>.png — 10° × 10° at 0.01° (1000 × 1000, ≈ 1.1 km a texel), on a 36 × 18 grid whose rows count from the SOUTH (row 0 at
     90° S, column 0 at 180° W — atlas.js `cellsFor`'s convention); image rows run north to south. A tile is written only when it holds a
     classed texel. No-data texels within 6 of a classed one take its class (a ring dilation), so where the OSM coast and RESOLVE's
     disagree by a kilometre the land still has the fine class; the renderer falls back to B0 where a tile has none.
   Every file is an 8-bit greyscale PNG (lossless: a class must not be smeared). biomes.json carries the sources block (§2.10a, read by
   #credits), the class names, the grid and the list of tiles with their sizes. check-biomes.js (CI) proves it against the files. */
"use strict";
const fs = require("fs"), path = require("path");
const { PNG } = require("pngjs");
const { ensureSource, headerSources } = require("./fetch-sources.js");
const { readShp, readDbf } = require("./lib/shp.js");

const HERE = __dirname, OUT = path.join(HERE, "out", "biomes"), TARGET = path.join(HERE, "..", "..", "atlas", "data", "biomes");
const INSTALL = process.argv.includes("--install");
const ICE = 15, ROCK = 16;
const CLASS_NAMES = ["", "Tropical and subtropical moist broadleaf forests", "Tropical and subtropical dry broadleaf forests", "Tropical and subtropical coniferous forests",
  "Temperate broadleaf and mixed forests", "Temperate conifer forests", "Boreal forests and taiga", "Tropical and subtropical grasslands, savannas and shrublands",
  "Temperate grasslands, savannas and shrublands", "Flooded grasslands and savannas", "Montane grasslands and shrublands", "Tundra", "Mediterranean forests, woodlands and scrub",
  "Deserts and xeric shrublands", "Mangroves", "Permanent ice", "Rock and ice"];
const DEG = 10, SIZE = 1000, COLS = 36, ROWS = 18, FINE = 0.01, B0W = 4096, B0H = 2048, DILATE = 6;

const grid = (w, h, step) => ({ w, h, step, inv: 1 / step, data: new Uint8Array(w * h) });
const fine = grid(COLS * SIZE, ROWS * SIZE, FINE), coarse = grid(B0W, B0H, 360 / B0W);

/* even-odd scanline fill of one record's rings (outer rings and holes alike) at texel centres; x clamped to the grid (no ring crosses 180°) */
function fill(G, parts, v) {
  const edges = []; let yMin = Infinity, yMax = -Infinity;
  for (const xy of parts) for (let i = 0; i + 3 < xy.length; i += 2) {
    const x0 = (xy[i] + 180) * G.inv, y0 = (90 - xy[i + 1]) * G.inv, x1 = (xy[i + 2] + 180) * G.inv, y1 = (90 - xy[i + 3]) * G.inv;
    if (y0 === y1) continue;
    if (y0 < y1) edges.push(y0, y1, x0, (x1 - x0) / (y1 - y0)); else edges.push(y1, y0, x1, (x0 - x1) / (y0 - y1));
    if (y0 < yMin) yMin = y0; if (y1 < yMin) yMin = y1; if (y0 > yMax) yMax = y0; if (y1 > yMax) yMax = y1;
  }
  const n = edges.length / 4; if (!n) return;
  const order = new Int32Array(n); for (let i = 0; i < n; i++) order[i] = i;
  order.sort((a, b) => edges[4 * a] - edges[4 * b]);
  const r0 = Math.max(0, Math.ceil(yMin - 0.5)), r1 = Math.min(G.h - 1, Math.floor(yMax - 0.5));
  let active = [], k = 0; const xs = [];
  for (let r = r0; r <= r1; r++) {
    const yc = r + 0.5;
    while (k < n && edges[4 * order[k]] <= yc) active.push(order[k++]);
    active = active.filter((e) => edges[4 * e + 1] > yc);
    xs.length = 0; for (const e of active) xs.push(edges[4 * e + 2] + (yc - edges[4 * e]) * edges[4 * e + 3]);
    xs.sort((a, b) => a - b);
    const row = r * G.w;
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const c0 = Math.max(0, Math.ceil(xs[i] - 0.5)), c1 = Math.min(G.w - 1, Math.floor(xs[i + 1] - 0.5));
      if (c1 >= c0) G.data.fill(v, row + c0, row + c1 + 1);
    }
  }
}
function paint(shp, classOf) {
  const rows = readDbf(shp.replace(/\.shp$/, ".dbf"), "utf8").rows; let i = 0, painted = 0;
  for (const rec of readShp(shp)) {
    const v = classOf(rows[i++]); if (!v || !rec.parts.length) continue;
    fill(fine, rec.parts, v); fill(coarse, rec.parts, v); painted++;
  }
  return painted;
}
/* breadth-first growth of the classes into no data: `steps` rings (Infinity = until nothing is empty); x wraps when `wrap` */
function grow(G, steps, wrap) {
  const { w, h, data } = G; let front = [];
  for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o++) {
    if (data[o]) continue;
    if ((x > 0 && data[o - 1]) || (x < w - 1 && data[o + 1]) || (y > 0 && data[o - w]) || (y < h - 1 && data[o + w]) || (wrap && ((x === 0 && data[o + w - 1]) || (x === w - 1 && data[o - w + 1])))) front.push(o);
  }
  let grown = 0;
  for (let s = 0; s < steps && front.length; s++) {
    const vals = front.map((o) => { const x = o % w; return (x > 0 && data[o - 1]) || (x < w - 1 && data[o + 1]) || (o >= w && data[o - w]) || (o + w < data.length && data[o + w]) || (wrap && x === 0 && data[o + w - 1]) || (wrap && x === w - 1 && data[o - w + 1]) || 0; });
    const next = [];
    front.forEach((o, i) => { if (!data[o] && vals[i]) { data[o] = vals[i]; grown++; } });
    for (const o of front) {
      const x = o % w, nb = [x > 0 ? o - 1 : wrap ? o + w - 1 : -1, x < w - 1 ? o + 1 : wrap ? o - w + 1 : -1, o >= w ? o - w : -1, o + w < data.length ? o + w : -1];
      for (const q of nb) if (q >= 0 && !data[q]) { data[q] = 255; next.push(q); }   // 255: queued (filled in the next step)
    }
    for (const q of next) data[q] = 0;
    front = next;
  }
  return grown;
}
const png = (w, h, bytes) => { const p = new PNG({ width: w, height: h, colorType: 0, inputColorType: 0, bitDepth: 8 }); p.data = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.length); return PNG.sync.write(p, { colorType: 0, inputColorType: 0, deflateLevel: 9 }); };

const t0 = Date.now();
const eco = ensureSource("resolve-ecoregions-2017"), glac = ensureSource("ne-10m-glaciated-areas");
const nEco = paint(path.join(eco.dir, "Ecoregions2017.shp"), (r) => (r.ECO_NAME === "Rock and Ice" ? ROCK : r.BIOME_NUM >= 1 && r.BIOME_NUM <= 14 ? r.BIOME_NUM : 0));
const nIce = paint(path.join(glac.dir, "ne_10m_glaciated_areas.shp"), () => ICE);
console.log(`painted ${nEco} ecoregions, ${nIce} glacier polygons (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
const grownFine = grow(fine, DILATE, false), grownCoarse = grow(coarse, Infinity, true);
console.log(`dilated ${grownFine} fine texels, filled ${grownCoarse} B0 texels (${((Date.now() - t0) / 1000).toFixed(0)} s)`);

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, "tiles"), { recursive: true });
const b0 = png(B0W, B0H, coarse.data); fs.writeFileSync(path.join(OUT, "B0.png"), b0);
const tiles = [], hist = new Array(17).fill(0); let tileBytes = 0;
const buf = new Uint8Array(SIZE * SIZE);
for (let ty = 0; ty < ROWS; ty++) for (let tx = 0; tx < COLS; tx++) {
  const row0 = (ROWS - 1 - ty) * SIZE, col0 = tx * SIZE; let any = false;
  for (let r = 0; r < SIZE; r++) { const src = (row0 + r) * fine.w + col0; buf.set(fine.data.subarray(src, src + SIZE), r * SIZE); }
  for (let i = 0; i < buf.length; i++) if (buf[i]) { any = true; hist[buf[i]]++; }
  if (!any) continue;
  const b = png(SIZE, SIZE, buf), key = tx + "-" + ty;
  fs.writeFileSync(path.join(OUT, "tiles", key + ".png"), b); tiles.push({ key, bytes: b.length }); tileBytes += b.length;
}
const index = {
  format: 1, generated: new Date().toISOString(), generator: "folio atlas-build: build-biomes.js (" + require("./package.json").version + ")",
  sources: headerSources(["resolve-ecoregions-2017", "ne-10m-glaciated-areas"]),
  encoding: "8-bit greyscale PNG; a texel is a class: 0 no data, 1-14 RESOLVE BIOME_NUM, 15 permanent ice (Natural Earth), 16 RESOLVE Rock and Ice",
  classes: CLASS_NAMES,
  b0: { file: "B0.png", width: B0W, height: B0H, bytes: b0.length, filled: true },
  tiles: { dir: "tiles", deg: DEG, size: SIZE, cols: COLS, rows: ROWS, rowsFrom: "south", dilated: DILATE, count: tiles.length, bytes: tileBytes, list: tiles },
  classTexels: hist, totalBytes: b0.length + tileBytes, files: tiles.length + 2,
};
fs.writeFileSync(path.join(OUT, "biomes.json"), JSON.stringify(index, null, 1) + "\n");
console.log(`B0 ${b0.length} B, ${tiles.length} tiles ${tileBytes} B, total ${(index.totalBytes / 1048576).toFixed(2)} MB (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
if (INSTALL) {
  fs.rmSync(TARGET, { recursive: true, force: true }); fs.cpSync(OUT, TARGET, { recursive: true });
  console.log("installed into " + path.relative(process.cwd(), TARGET));
}
