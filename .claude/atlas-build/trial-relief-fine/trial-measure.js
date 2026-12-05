/* trial-measure.js — the fine-relief trial: energy, render cost, upload cost, drag frames, screenshots.
   NODE_PATH=… node trial-measure.js <repo> <shots dir> */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(process.argv[2]), SHOTS = process.argv[3];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".bin": "application/octet-stream" };
const PORT = 5671;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
const PROFILES = [
  { name: "desktop", ctx: { viewport: { width: 1280, height: 800 } } },
  { name: "phone", ctx: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
];
const A = () => document.querySelector(".atlas2").__atlas2;
async function open(browser, profile, withFine) {
  const ctx = await browser.newContext(profile.ctx);
  await ctx.addInitScript(`localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");`);
  if (!withFine) await ctx.route(/relief-fine\//, (r) => r.fulfill({ status: 404, body: "" }));
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`http://127.0.0.1:${PORT}/#map`, { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 });
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.setLayers({ relief: true, strength: 1, rivers: false, lakes: true, borders: true }));
  await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.statsNow().detailIndex, null, { timeout: 60000 });
  if (withFine) await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.statsNow().fineIndex, null, { timeout: 60000 });
  return { ctx, page, errors };
}
const settled = (page) => page.waitForFunction(() => {
  const c = document.querySelector(".atlas2").__atlas2, s = c.statsNow();
  return c.tilesSettled() && s.reliefPending === 0 && s.detailPending === 0 && s.finePending === 0 && c.renderer.reliefLoaded("0")
    && c.view.relief.detail.every((k) => c.renderer.reliefDetailLoaded(k)) && c.view.relief.fine.every((k) => c.renderer.reliefFineLoaded(k));
}, null, { timeout: 120000 }).then(() => true, () => false);
const go = async (page, lon, lat, z) => { await page.evaluate((v) => document.querySelector(".atlas2").__atlas2.setView(v[0], v[1], v[2]), [lon, lat, z]); await settled(page);
  return page.evaluate(() => new Promise((res) => { const c = document.querySelector(".atlas2").__atlas2; c.invalidate(); requestAnimationFrame(() => requestAnimationFrame(() => { const s = c.statsNow(), r = c.renderer.stats(); res({ k: c.kmPerPx(), fineWanted: s.fineWanted, fineDrawn: r.reliefFine, fineMix: s.fineMix, detailDrawn: r.reliefDetail, fineBytes: s.fineBytes }); })); })); };
const texture = (page) => page.evaluate(() => {
  const c = document.querySelector(".atlas2").__atlas2, R = c.renderer, gl = R.gl, w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
  const grab = () => { R.render(c.view); const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
  const energy = (px) => { let s = 0, n = 0; const L = (i) => 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; for (let y = h >> 2; y < (3 * h) >> 2; y++) for (let x = w >> 2; x < (3 * w) >> 2; x++) { const i = (y * w + x) * 4; s += Math.abs(L(i) - L(i + 4)) + Math.abs(L(i) - L(i + 4 * w)); n += 2; } return s / n; };
  const png = (px) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d"); const im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); return cv.toDataURL("image/png"); };
  const on = grab(); R.debug.fine = false; const off = grab(); R.debug.fine = true; R.render(c.view);
  return { on: energy(on), off: energy(off), pngOn: png(on), pngOff: png(off) };
});
const cost = (page) => page.evaluate(() => {
  const c = document.querySelector(".atlas2").__atlas2, R = c.renderer, gl = R.gl, px = new Uint8Array(4);
  const time = () => { R.render(c.view); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t0 = performance.now(); for (let i = 0; i < 20; i++) { R.render(c.view); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t0) / 20; };
  const off0 = (R.debug.fine = false, time()); const on = (R.debug.fine = true, time()); const off1 = (R.debug.fine = false, time()); R.debug.fine = true;
  return { on, off: (off0 + off1) / 2 };
});
// the main-thread cost of one tile's upload (texImage2D + mipmaps + its mesh), forced to finish by a 1-pixel read
const upload = (page) => page.evaluate(async () => {
  const c = document.querySelector(".atlas2").__atlas2, R = c.renderer, gl = R.gl, px = new Uint8Array(4);
  const one = async (url, set, drop, key) => { const bm = await createImageBitmap(await (await fetch(url, { cache: "no-store" })).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t0 = performance.now();
    R[set](key, { w: bm.width, h: bm.height, bitmap: bm, tile: { lon0: 0, lon1: 2.5, lat0: 0, lat1: 2.5 } }); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const ms = performance.now() - t0; R[drop](key); return ms; };
  const d = [], f = [];
  for (let i = 0; i < 6; i++) { d.push(await one("atlas/data/relief-detail/76-54.jpg", "setReliefDetail", "dropReliefDetail", "d:999-0")); f.push(await one("atlas/data/relief-fine/76-54.jpg", "setReliefFine", "dropReliefFine", "f:999-0")); }
  const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
  return { detail600: med(d), fine1200: med(f) };
});
// a drag across the Alps at the cap, cold (nothing of the route resident), frame intervals by rAF
async function drag(page, profile) {
  await page.evaluate((v) => document.querySelector(".atlas2").__atlas2.setView(v[0], v[1], v[2]), [5.6, 45.2, 0.01]); await settled(page);
  const box = await page.evaluate(() => { const r = document.querySelector(".atlas2 canvas").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  await page.evaluate(() => { window.__ft = []; let last = 0; const f = (t) => { if (last) window.__ft.push(t - last); last = t; if (window.__ftOn) requestAnimationFrame(f); }; window.__ftOn = true; requestAnimationFrame(f); });
  const cx = box.x + box.w / 2, cy = box.y + box.h / 2, steps = 240, dx = -box.w * 0.45;
  for (let rep = 0; rep < 6; rep++) {   // six sweeps east, each a fresh stretch of the Alps
    await page.mouse.move(cx, cy); await page.mouse.down();
    for (let i = 1; i <= steps / 6; i++) { await page.mouse.move(cx + dx * i / (steps / 6), cy - 2 * i, { steps: 1 }); await page.waitForTimeout(16); }
    await page.mouse.up(); await page.waitForTimeout(250);
  }
  const ft = await page.evaluate(() => { window.__ftOn = false; return window.__ft; });
  const s = await page.evaluate(() => { const c = document.querySelector(".atlas2").__atlas2, st = c.statsNow(); return { lon: c.view.lon, k: c.kmPerPx(), fineBytes: st.fineBytes, detailBytes: st.detailBytes, fineResident: c.renderer.stats().reliefFineResident }; });
  const sorted = ft.slice().sort((a, b) => a - b), pct = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
  return { frames: ft.length, p50: pct(0.5), p95: pct(0.95), max: sorted[sorted.length - 1], over100: ft.filter((x) => x > 100).length, over200: ft.filter((x) => x > 200).length, end: s };
}

async function dragOnly() {
  const browser = await chromium.launch(); const rows = [];
  for (const profile of PROFILES) for (let rep = 0; rep < 3; rep++) for (const mode of (rep % 2 ? ["current", "fineWarm"] : ["fineWarm", "current"])) {
    const { ctx, page } = await open(browser, profile, mode !== "current");
    if (mode === "fineWarm") { const r0 = await drag(page, profile); }   // the same route once first: every tile resident
    const r = await drag(page, profile); rows.push({ profile: profile.name, rep, mode, frames: r.frames, over100: r.over100, over200: r.over200, max: Math.round(r.max), p95: r.p95 });
    console.log(JSON.stringify(rows[rows.length - 1])); await ctx.close();
  }
  await browser.close(); server.close();
}
(async () => {
  await new Promise((r) => server.listen(PORT, r));
  if (process.env.DRAG_ONLY) return dragOnly();
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const out = {};
  for (const profile of PROFILES) {
    const r = out[profile.name] = {};
    { const { ctx, page, errors } = await open(browser, profile, true);
      r.views = [];
      for (const [name, lon, lat, z] of [["Mont Blanc", 6.86, 45.83, 0.6], ["Mont Blanc", 6.86, 45.83, 0.3], ["Mont Blanc", 6.86, 45.83, 0.01], ["Dolomites", 11.9, 46.5, 0.01], ["Bernese Oberland", 7.95, 46.55, 0.3]]) {
        const st = await go(page, lon, lat, z); const tx = await texture(page);
        const base = path.join(SHOTS, `${profile.name}-${name.replace(/\W+/g, "-")}-${st.k.toFixed(2)}`);
        fs.writeFileSync(base + "-fine.png", Buffer.from(tx.pngOn.split(",")[1], "base64")); fs.writeFileSync(base + "-current.png", Buffer.from(tx.pngOff.split(",")[1], "base64"));
        r.views.push({ name, k: +st.k.toFixed(3), fineWanted: st.fineWanted, fineDrawn: st.fineDrawn, fineMix: +st.fineMix.toFixed(2), energyFine: +tx.on.toFixed(2), energyCurrent: +tx.off.toFixed(2), ratio: +(tx.on / tx.off).toFixed(2) });
      }
      await go(page, 6.86, 45.83, 0.01); r.cost = await cost(page); r.upload = await upload(page);
      r.errors = errors; await ctx.close(); }
    { const { ctx, page } = await open(browser, profile, true); r.dragFine = await drag(page, profile); await ctx.close(); }
    { const { ctx, page } = await open(browser, profile, false); r.dragCurrent = await drag(page, profile); await ctx.close(); }
    console.log(profile.name, JSON.stringify(r, null, 1));
  }
  fs.writeFileSync(path.join(SHOTS, "results.json"), JSON.stringify(out, null, 1));
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(2); });
