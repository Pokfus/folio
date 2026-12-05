/* trial-shots.js — the biome trial's screenshots, in the REAL Atlas with biome-trial.patch applied (uncommitted).
   NODE_PATH=… node trial-shots.js <repo> <raster dir (classes.png/json from rasterise-biomes.js)> <shots dir>
   Serves the repo on 127.0.0.1; atlas/data/biome-trial/* is served from the raster dir and this folder's palettes.json
   (nothing is written into the repo). Map view, relief on at strength 1, desktop 1600 × 1000 with the page column's 880 px cap lifted (the Atlas frame
   is then 1520 × 850, so 3 km/px holds the whole Mediterranean), light and dark (the folio theme, day and night). */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(process.argv[2]), RASTER = path.resolve(process.argv[3]), SHOTS = path.resolve(process.argv[4]);
const HERE = __dirname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".bin": "application/octet-stream" };
const PORT = 5672;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  let file;
  const m = p.match(/^\/atlas\/data\/biome-trial\/(classes\.png|classes\.json|palettes\.json)$/);
  if (m) file = m[1] === "palettes.json" ? path.join(HERE, m[1]) : path.join(RASTER, m[1]);
  else { file = path.join(ROOT, p); if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; } }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
const TOURS = `localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");`;
const A = (page, fn, arg) => page.evaluate(`(() => { const c = document.querySelector(".atlas2").__atlas2; return (${fn.toString()})(c, ${JSON.stringify(arg === undefined ? null : arg)}); })()`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const settle = (page) => page.waitForFunction(() => {
  const c = document.querySelector(".atlas2").__atlas2, s = c.statsNow();
  return c.tilesSettled() && c.waterSettled() && c.historySettled() && !s.reliefPending && !s.detailPending;
}, null, { timeout: 180000 }).then(() => true, () => false);

const VIEWS = [   // [file stem, lon, lat, km/px, year]
  ["med-117", 15, 38, 3, 117],
  ["med-today", 15, 38, 3, 2026],
  ["nile-levant", 33, 30.6, 1, 2026],
  ["alps", 8.6, 46.2, 0.5, 2026],
];
const PALETTES = ["sage", "atlas", "paper"];

async function openAtlas(browser, night) {
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1, bypassCSP: true });
  await ctx.addInitScript(TOURS + (night ? `localStorage.setItem("folio_v1", JSON.stringify({ cards: {}, settings: { night: true, themeAuto: false, theme: "folio" } }));` : ""));
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/#map`, { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 180000 });
  await page.addStyleTag({ content: "main{max-width:none!important}" }); await sleep(500);
  await A(page, (c) => { c.setLayers({ relief: true, strength: 1 }); if (c.study && c.study.setMode) c.study.setMode("map"); c.ensureHistory(); });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.historyStarted() && c.historyReady(); }, null, { timeout: 180000 });
  return { ctx, page, errors };
}
async function shot(page, v, file) {
  await A(page, (c, v) => { c.setView(v[1], v[2], v[3]); c.setYear(v[4]); }, v);
  await settle(page); await sleep(900);
  await page.locator(".atlas2").screenshot({ path: file });
}
const setPal = (page, name) => page.evaluate((n) => window.__biomeTrial.load(n), name).then(() => sleep(300));

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const log = {};
  for (const theme of ["light", "dark"]) {
    const { ctx, page, errors } = await openAtlas(browser, theme === "dark");
    // today's Atlas (no biome) for the first views
    await setPal(page, null);
    for (const v of VIEWS.slice(0, 2)) await shot(page, v, path.join(SHOTS, `${v[0]}-current-${theme}.png`));
    for (const pal of PALETTES) {
      await setPal(page, pal);
      for (const v of VIEWS) await shot(page, v, path.join(SHOTS, `${v[0]}-${pal}-${theme}.png`));
    }
    // a selected state: a tap on Anatolia's empty land in 117 CE (the Roman Empire), each palette, and today's Atlas
    const sel = {};
    for (const pal of [null].concat(PALETTES)) {
      await setPal(page, pal);
      await shot(page, ["sel", 15, 38, 3, 117], path.join(SHOTS, "tmp.png"));
      // central Anatolia (33°E, 39.2°N) on the orthographic globe centred at (15°E, 38°N), at the view's own km/px
      const xy = await A(page, (c) => { const r = document.querySelector(".atlas2 canvas").getBoundingClientRect(), k = c.kmPerPx(), d = Math.PI / 180;
        const l0 = c.view.lon * d, p0 = c.view.lat * d, l = 33 * d, p = 39.2 * d, R = 6371;
        return [r.left + r.width / 2 + R * Math.cos(p) * Math.sin(l - l0) / k, r.top + r.height / 2 - R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l - l0)) / k]; });
      await page.mouse.click(xy[0], xy[1]); await sleep(1200); await settle(page); await sleep(600);
      sel[pal || "current"] = await A(page, (c) => { try { const s = c.selection(); return { id: s.id, ent: s.ent }; } catch (e) { return String(e); } });
      await page.locator(".atlas2").screenshot({ path: path.join(SHOTS, `select-117-${pal || "current"}-${theme}.png`) });
      await page.keyboard.press("Escape"); await sleep(400);
    }
    log[theme] = { errors, sel };
    await ctx.close();
  }
  try { fs.unlinkSync(path.join(SHOTS, "tmp.png")); } catch (e) {}
  fs.writeFileSync(path.join(SHOTS, "log.json"), JSON.stringify(log, null, 1));
  console.log(JSON.stringify(log, null, 1));
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(2); });
