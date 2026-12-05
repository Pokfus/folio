/* trial-fine.js — a one-region trial of a finer relief hillshade from Copernicus GLO-90 (3″).
   node trial-fine.js <glo90 dir> <out dir> <lat0> <lat1> <lon0> <lon1>   (the 2.5°-aligned region to tile)
   Writes <out>/fine-75/<x>-<y>.jpg (7.5″, 1200² per 2.5° tile) and <out>/fine-3/<x>-<y>.jpg (3″, 2400²), same grid
   and naming as atlas/data/relief-detail/ (144 × 72, rows from the south), and prints sizes. Hillshade = build-relief-detail.js's. */
"use strict";
const fs = require("fs"), path = require("path");
const sharp = require("sharp"), { fromFile } = require("geotiff");
const [dir, out] = process.argv.slice(2, 4);
const [LAT0, LAT1, LON0, LON1] = process.argv.slice(4, 8).map(Number);
const SEA_SHADE = 180, AZ = 315 * Math.PI / 180, ALT = 45 * Math.PI / 180, R = 6371008.8, D2R = Math.PI / 180;
const lx = Math.sin(AZ) * Math.cos(ALT), ly = Math.cos(AZ) * Math.cos(ALT), lz = Math.sin(ALT);
const QUALITY = 80, TILE_DEG = 2.5;

// the 3″ mosaic over the region plus 1° all round (for the border texels), 1200 texels a degree in both axes
const B0 = Math.floor(LAT0) - 1, B1 = Math.ceil(LAT1) + 1, W0 = Math.floor(LON0) - 1, W1 = Math.ceil(LON1) + 1, PD = 1200;
const MW = (W1 - W0) * PD, MH = (B1 - B0) * PD, mosaic = new Float32Array(MW * MH);   // rows north → south
async function load() {
  for (let lat = B0; lat < B1; lat++) for (let lon = W0; lon < W1; lon++) {
    const f = path.join(dir, `Copernicus_DSM_COG_30_N${String(lat).padStart(2, "0")}_00_E${String(lon).padStart(3, "0")}_00_DEM.tif`);
    if (!fs.existsSync(f)) continue;                                             // no file = open sea
    const im = await (await fromFile(f)).getImage(); const w = im.getWidth(), h = im.getHeight();
    const r = await im.readRasters({ interleave: true });
    const oy = (B1 - lat - 1) * PD, ox = (lon - W0) * PD;
    for (let y = 0; y < PD; y++) for (let x = 0; x < PD; x++) {                // nearest in x when a tile is narrower (above 50°)
      const v = r[Math.floor(y * h / PD) * w + Math.floor(x * w / PD)];
      mosaic[(oy + y) * MW + ox + x] = Number.isFinite(v) && v > -1000 ? v : 0;
    }
  }
}
// area-weighted resample by an integer-or-not factor, separable
function resample(src, sw, sh, dw, dh) {
  const tmp = new Float32Array(dw * sh), dst = new Float32Array(dw * dh);
  const weights = (sn, dn) => { const f = sn / dn, ws = []; for (let i = 0; i < dn; i++) { const a = i * f, b = a + f, row = []; for (let s = Math.floor(a); s < Math.ceil(b); s++) row.push([s, (Math.min(b, s + 1) - Math.max(a, s)) / f]); ws.push(row); } return ws; };
  const wx = weights(sw, dw), wy = weights(sh, dh);
  for (let y = 0; y < sh; y++) for (let x = 0; x < dw; x++) { let s = 0; for (const [i, w] of wx[x]) s += src[y * sw + i] * w; tmp[y * dw + x] = s; }
  for (let y = 0; y < dh; y++) for (let x = 0; x < dw; x++) { let s = 0; for (const [i, w] of wy[y]) s += tmp[i * dw + x] * w; dst[y * dw + x] = s; }
  return dst;
}
function hillshade(g, w, h, perDeg) {
  const res = 1 / perDeg, dyM = R * res * D2R, s = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    const lat = (B1 - (y + 0.5) * res) * D2R, dx = Math.max(1, dyM * Math.cos(lat));
    for (let x = 1; x < w - 1; x++) {
      const c0 = y * w + x, hh = g[c0];
      if (hh <= 0) { s[c0] = SEA_SHADE; continue; }   // GLO-90 is 0 over the sea; build-relief-detail flattens below 0 (ETOPO has bathymetry)
      const a = g[c0 - w - 1], b = g[c0 - w], c = g[c0 - w + 1], d = g[c0 - 1], f = g[c0 + 1], gg = g[c0 + w - 1], k = g[c0 + w], i = g[c0 + w + 1];
      const p = ((c + 2 * f + i) - (a + 2 * d + gg)) / (8 * dx), q = ((a + 2 * b + c) - (gg + 2 * k + i)) / (8 * dyM);
      let v = (-p * lx - q * ly + lz) / Math.sqrt(1 + p * p + q * q); if (v < 0) v = 0;
      s[c0] = Math.round(v * 255);
    }
  }
  return s;
}
async function tiles(shade, w, perDeg, sub) {
  const T = TILE_DEG * perDeg, od = path.join(out, sub); fs.mkdirSync(od, { recursive: true });
  const buf = Buffer.alloc(T * T); const sizes = {};
  for (let lat = LAT0; lat < LAT1; lat += TILE_DEG) for (let lon = LON0; lon < LON1; lon += TILE_DEG) {
    const oy = Math.round((B1 - lat - TILE_DEG) * perDeg), ox = Math.round((lon - W0) * perDeg);
    let land = false;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const v = shade[(oy + y) * w + ox + x]; buf[y * T + x] = v; if (v !== SEA_SHADE) land = true; }
    if (!land) continue;
    const key = Math.round((lon + 180) / TILE_DEG) + "-" + Math.round((lat + 90) / TILE_DEG);
    const jpg = await sharp(buf, { raw: { width: T, height: T, channels: 1 } }).toColourspace("b-w").jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();
    fs.writeFileSync(path.join(od, key + ".jpg"), jpg); sizes[key] = jpg.length;
  }
  return sizes;
}
(async () => {
  const t0 = Date.now(); await load(); console.log(`mosaic ${MW}×${MH} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  const s3 = hillshade(mosaic, MW, MH, 1200); const z3 = await tiles(s3, MW, 1200, "fine-3");
  const w75 = MW * 0.4, h75 = MH * 0.4, g75 = resample(mosaic, MW, MH, w75, h75);
  const s75 = hillshade(g75, w75, h75, 480); const z75 = await tiles(s75, w75, 480, "fine-75");
  const rep = { region: { LAT0, LAT1, LON0, LON1 }, "3s": z3, "7.5s": z75 };
  fs.writeFileSync(path.join(out, "sizes.json"), JSON.stringify(rep, null, 1));
  console.log(JSON.stringify(rep, null, 1), `\n${((Date.now() - t0) / 1000).toFixed(1)} s`);
})().catch((e) => { console.error(e); process.exit(1); });
