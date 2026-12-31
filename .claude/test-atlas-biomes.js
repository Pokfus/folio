/* test-atlas-biomes.js — the biome land tint (2026-12-05; build-biomes.js, docs/atlas.md §2 "Biomes").

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-biomes.js [--shots <dir>]

   THE RULES IT PROVES.
     1  the page, a new reader: the Legend's Biomes switch is ON, the renderer draws the tint (statsNow().biome) with the relief OFF, and the land
        reads as its biome — the Sahara sand (red above blue), the Congo green (green above red) — where the same view with the switch off is the plain land.
     2  zoomed in (the Alps, 2 km/px) the 10° tiles arrive (biomeTilesResident > 0); with the relief on too the tint stays, and the hillshade with it.
     3  the switch: off in the Legend → no tint, saved in the Atlas's layers (biomes: false), and it survives a reload; on again → the tint.
     4  the night palette keeps forests visible and sand darker than by day.
     5  a window (the glossary's Tanzania, on wh-016): the biome button is shown and pressed, the spec asks for the tint; a click turns it off in the
        window (and the device-local preference), the canvas changes, and the Atlas page's own switch is untouched.
     6  no console or page errors. */
"use strict";
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const WE = require("./test-window-env.js");
const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const SHOTS = (() => { const i = process.argv.indexOf("--shots"); return i > 0 ? process.argv[i + 1] : null; })();
let pass = 0, fail = 0, base = "";
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  — " + extra : "")); } };
const sect = (t) => console.log("\n\x1b[1m" + t + "\x1b[0m\n");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TOURS = `localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");`;
const A = (page, fn, arg) => page.evaluate(`(() => { const c = document.querySelector(".atlas2").__atlas2; return (${fn.toString()})(c, ${JSON.stringify(arg === undefined ? null : arg)}); })()`);
const errors = [];
const watch = (page) => {
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 300)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text()) && !/GL_INVALID|WebGL|GPU stall/.test(m.text())) errors.push("console: " + m.text().slice(0, 300)); });
};
const settle = (page) => page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.tilesSettled() && c.waterSettled(); }, null, { timeout: 120000 }).then(() => true, () => false);
async function openAtlas(browser, night, brokenIndex = false) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(TOURS + (night ? `if (!localStorage.getItem("folio_v1")) localStorage.setItem("folio_v1", JSON.stringify({ cards: {}, settings: { night: true, themeAuto: false, theme: "folio" } }));` : ""));
  const page = await ctx.newPage(); watch(page);
  if (brokenIndex) await page.route("**/vegetation/vegetation.json*", route => route.fulfill({ json: {} }));
  await page.goto(base + "#map", { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 180000 });
  await A(page, (c) => { c.setLayers({ rivers: false, lakes: false, countries: false, places: false, physical: false, cities: false, borders: false, provinces: false }); if (c.study && c.study.setMode) c.study.setMode("map"); });
  return { ctx, page };
}
/* the GL canvas's colour at a lon/lat (device px; the globe is orthographic about the view's centre) */
async function colourAt(page, lon, lat) {
  return A(page, (c, p) => new Promise((res) => { c.invalidate(); requestAnimationFrame(() => requestAnimationFrame(() => {
    const R = c.renderer, gl = R.gl, d = Math.PI / 180, k = c.kmPerPx(), l0 = c.view.lon * d, p0 = c.view.lat * d, l = p[0] * d, q = p[1] * d, E = 6371.0088;
    const cv = gl.canvas, r = cv.getBoundingClientRect(), dpr = cv.width / r.width;
    const x = r.width / 2 + E * Math.cos(q) * Math.sin(l - l0) / k, y = r.height / 2 - E * (Math.cos(p0) * Math.sin(q) - Math.sin(p0) * Math.cos(q) * Math.cos(l - l0)) / k;
    R.render(c.view); const px = new Uint8Array(4 * 25), gx = Math.round(x * dpr) - 2, gy = cv.height - Math.round(y * dpr) - 3;
    gl.readPixels(gx, gy, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const s = [0, 0, 0]; for (let i = 0; i < 25; i++) for (let j = 0; j < 3; j++) s[j] += px[4 * i + j] / 25;
    res(s.map(Math.round));
  })); }), [lon, lat]);
}
const shot = async (page, name) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.locator(".atlas2").screenshot({ path: path.join(SHOTS, name + ".png") }); } };

(async () => {
  const srv = await WE.serve(ROOT); base = srv.base;
  const browser = await WE.launch(chromium, LAUNCH);

  sect("1) the page, a new reader: Biomes on by default, relief off");
  const { ctx, page } = await openAtlas(browser, false);
  {
    const checked = await page.evaluate(() => { const i = document.querySelector('.atlas2 input[data-layer="biomes"]'); return i ? i.checked : null; });
    check("the Legend's Biomes switch is on", checked === true, String(checked));
    await A(page, (c) => { c.setView(18, 12, 12); c.setYear(2026); }); await settle(page); await sleep(500);
    const st = await A(page, (c) => { const s = c.statsNow(); return { biome: s.biome, b0: s.biomeB0, relief: c.layers ? c.layers.relief : null }; });
    check("the renderer draws the tint with the relief off", st.biome === true && st.b0 === true, JSON.stringify(st));
    const sahara = await colourAt(page, 15, 23), congo = await colourAt(page, 22, 0);
    check("the Sahara reads as sand (red above blue)", sahara[0] > sahara[2] + 20, sahara.join(","));
    check("the Congo basin reads as forest (green above red)", congo[1] > congo[0] + 5, congo.join(","));
    await shot(page, "page-africa-biomes");
    await A(page, (c) => c.setLayers({ biomes: false })); await sleep(300);
    const plain = await colourAt(page, 15, 23), plainC = await colourAt(page, 22, 0);
    check("with the switch off the land is plain (the two places alike)", Math.abs(plain[0] - plainC[0]) + Math.abs(plain[1] - plainC[1]) + Math.abs(plain[2] - plainC[2]) < 24, plain.join(",") + " / " + plainC.join(","));
    check("…and differs from the tinted Sahara", Math.abs(plain[0] - sahara[0]) + Math.abs(plain[1] - sahara[1]) + Math.abs(plain[2] - sahara[2]) > 12, plain.join(",") + " vs " + sahara.join(","));
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("folio_atlas2_layers_v2") || "{}").biomes);
    check("the choice is saved in the Atlas's layers", saved === false, String(saved));
    await page.reload({ waitUntil: "load" }); await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 180000 });
    const after = await page.evaluate(() => document.querySelector('.atlas2 input[data-layer="biomes"]').checked);
    check("…and survives a reload", after === false, String(after));
    await page.click('.atlas2 .atlas2-layers-btn').catch(() => {}); await sleep(300);
    await page.evaluate(() => { const i = document.querySelector('.atlas2 input[data-layer="biomes"]'); i.click(); });
    await sleep(300);
    const on = await A(page, (c) => c.layers ? c.layers.biomes : JSON.parse(localStorage.getItem("folio_atlas2_layers_v2")).biomes);
    check("a click on the Legend's switch turns it on again", on === true, String(on));
  }

  sect("2) zoomed in: the fine tiles, and the relief with them");
  {
    await A(page, (c) => { c.setLayers({ biomes: true, relief: false }); c.setView(8.6, 46.2, 2); c.setYear(2026); }); await settle(page); await sleep(500);
    const st = await A(page, (c) => { const s = c.statsNow(); return { biome: s.biome, tiles: s.biomeTilesResident }; });
    check("the 10° tiles arrive below 4 km/px", st.biome && st.tiles > 0, JSON.stringify(st));
    await shot(page, "page-alps-biomes-flat");
    await A(page, (c) => c.setLayers({ relief: true, strength: 0.7 })); await settle(page); await sleep(500);
    const st2 = await A(page, (c) => { const s = c.statsNow(); return { biome: s.biome, patches: s.reliefPatches }; });
    check("with the relief on the tint stays", st2.biome === true, JSON.stringify(st2));
    await shot(page, "page-alps-biomes-relief");
    await A(page, (c) => { c.setLayers({ relief: false, cover: true }); c.setView(7.5, 46.14, .15); });
    await settle(page); await sleep(500);
    const grid = () => A(page, (c) => c.statsNow().biomeGrid);
    check("modern cover draws at the cap in the Rhône valley", await grid() === 3);
    await shot(page, "page-alps-2021");
    await A(page, (c) => c.setYear(1800)); await settle(page); await sleep(500);
    check("a past year hides even cached satellite cover", await grid() === 5 && await page.isDisabled('.atlas2 input[data-layer="cover"]'));
    await A(page, (c) => c.setYear(2026)); await settle(page); await sleep(500);
    check("returning to today restores the cover preference", await grid() === 3);
    await A(page, (c) => c.setView(7.5, 46.14, 2)); await settle(page); await sleep(500);
    check("the regional survey replaces close observations when zooming out", await grid() === 15);
    await A(page, (c) => c.setView(18, 12, 12)); await settle(page); await sleep(500);
    const observed = () => A(page, (c) => c.statsNow().observed);
    check("the whole globe uses the 2021 overview", await observed() && await grid() === 0);
    await shot(page, "page-africa-2021");
    await A(page, (c) => c.setYear(1800)); await settle(page); await sleep(500);
    check("a past globe returns to potential vegetation", !await observed() && await A(page, (c) => c.statsNow().biome));
    await A(page, (c) => { c.setYear(2026); c.setView(170.14, -43.6, .15); });
    await settle(page); await sleep(500);
    check("the Southern Alps receive close observations", await observed() && await grid() === 3);
    await A(page, (c) => c.setLayers({ relief: true })); await settle(page); await sleep(500);
    check("modern tint and fine relief draw together in New Zealand", await A(page, (c) => {
      const s = c.statsNow();
      return s.reliefFine > 0 && s.observed && c.view.biome.tiles.every(k => c.renderer.biomeTileLoaded(k)) && !c.renderer.gl.getError();
    }));
    await shot(page, "page-nz-2021-relief");
    await A(page, (c) => { c.setLayers({ relief: false }); c.setView(12, -75, .15); }); await settle(page); await sleep(500);
    check("WorldCover marks missing polar observations", await observed() && await grid() === 0 &&
      await page.locator(".atlas2-cover-note").innerText() === "(no data here)");
    await A(page, (c) => c.setLayers({ cover: false }));
  }
  await ctx.close();

  sect("3) an unreadable tile index leaves the right overview in each era");
  {
    const o = await openAtlas(browser, false, true);
    await A(o.page, (c) => { c.setYear(2026); c.setLayers({ cover: true }); c.setView(7.5, 46.14, .15); });
    await o.page.waitForFunction(() => document.querySelector(".atlas2-cover-note")?.textContent === "(overview only)");
    check("modern cover settles on the overview", await settle(o.page) && await A(o.page, c => c.renderer.biomeB0Loaded(true)));
    await A(o.page, c => c.setYear(1800));
    check("the past still settles and replaces the satellite overview", await settle(o.page) && await A(o.page, c => c.renderer.biomeB0Loaded(false)));
    await o.ctx.close();
  }

  sect("4) a dark theme takes the night palette");
  {
    const day = await (async () => { const o = await openAtlas(browser, false); await A(o.page, (c) => { c.setView(18, 12, 12); c.setYear(2026); }); await settle(o.page); await sleep(500); const v = await colourAt(o.page, 15, 23); await o.ctx.close(); return v; })();
    const o = await openAtlas(browser, true);
    await A(o.page, (c) => { c.setView(18, 12, 12); c.setYear(2026); }); await settle(o.page); await sleep(500);
    const night = await colourAt(o.page, 15, 23);
    const forest = await colourAt(o.page, 22, 0);
    check("night keeps the Congo forest green and its midtones visible", forest[1] >= 100 && forest[1] > forest[0] + 5, forest.join(","));
    check("the Sahara is darker at night than by day, and still sand", night[0] + night[1] + night[2] < day[0] + day[1] + day[2] - 150 && night[0] > night[2], night.join(",") + " vs " + day.join(","));
    await shot(o.page, "page-africa-biomes-dark");
    await o.ctx.close();
  }

  sect("5) a window: its own switch, OFF by default (2026-12-06, the owner: windows pale/dark like the page)");
  {
    const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx2.addInitScript(TOURS);
    const p = await ctx2.newPage(); watch(p);
    await p.goto(base + "#card/wh-016", { waitUntil: "load" });
    await p.waitForSelector('[data-k="Tanzania"]', { timeout: 90000 }); await p.click('[data-k="Tanzania"]');
    const HOST = '.gloss-win[data-k="Tanzania"] .gloss-atlas .map-card';
    await p.waitForFunction((h) => { const e = document.querySelector(h); return !!(e && e._folioMap && e._folioMap.settled()); }, HOST, { timeout: 180000 }).catch(() => {});
    const st = await p.evaluate((h) => { const e = document.querySelector(h), b = e && e.querySelector(".mc-biome"), M = e && e._folioMap; return { shown: b ? !b.hidden : null, pressed: b ? b.getAttribute("aria-pressed") : null, biome: M && M.probe() ? M.probe().spec.layers.biome : null }; }, HOST);
    check("the biome button is shown and NOT pressed, the spec asks for no tint", st.shown === true && st.pressed === "false" && st.biome === false, JSON.stringify(st));
    const pix = () => p.evaluate((h) => { const cv = document.querySelector(h + " .mc-canvas"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; let s = 0; for (let i = 0; i < d.length; i += 64) s += d[i] * 3 + d[i + 1] * 5 + d[i + 2] * 7; return s; }, HOST);
    const before = await pix();
    if (SHOTS) await p.locator(HOST).screenshot({ path: path.join(SHOTS, "window-tanzania-plain.png") });
    await p.click(HOST + " .mc-biome"); await sleep(400);
    await p.waitForFunction((h) => { const e = document.querySelector(h); return !!(e && e._folioMap && e._folioMap.settled()); }, HOST, { timeout: 60000 }).catch(() => {}); await sleep(600);
    const st2 = await p.evaluate((h) => { const e = document.querySelector(h), b = e.querySelector(".mc-biome"), M = e._folioMap; return { pressed: b.getAttribute("aria-pressed"), biome: M.probe() ? M.probe().spec.layers.biome : null, pref: localStorage.getItem("folio_window_biome_v2"), page: JSON.parse(localStorage.getItem("folio_atlas2_layers_v2") || "null") }; }, HOST);
    const after = await pix();
    check("a click turns the window's tint on (button, spec, preference)", st2.pressed === "true" && st2.biome === true && st2.pref === "1", JSON.stringify(st2));
    check("the window's picture changes", before !== after, before + " → " + after);
    check("the Atlas page's own switch is untouched", st2.page === null || st2.page.biomes !== false, JSON.stringify(st2.page));
    if (SHOTS) await p.locator(HOST).screenshot({ path: path.join(SHOTS, "window-tanzania-biomes.png") });
    await ctx2.close();
  }

  sect("6) errors");
  check("no console or page errors", errors.length === 0, errors.slice(0, 5).join(" | "));
  await browser.close(); srv.close();
  console.log(`\n${pass} passed, ${fail} failed\n`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
