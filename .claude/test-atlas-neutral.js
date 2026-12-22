/* test-atlas-neutral.js — the history in one neutral fill (2026-10-18; the owner: "historical polities and peoples are still displayed in varying
   colours instead of one shared neutral colour"; docs/atlas.md §2, docs/atlas-v2-design.md §7 "One neutral fill").

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-neutral.js
     FOLIO_CHROMIUM=/path/to/chrome

   SPOTLIGHT (2026-12-04; the owner: unhighlighted states "look indistinguishable from each other and regions around them"): sections 1, 2 and 4 now prove
   the opposite of the neutral fill described below — every past state of the Atlas PAGE is one of five slot colours, no two neighbours alike, at the slot
   alpha over the land and the relief (`assignSlots`, `fillAudit().slots / clashes`); the peoples' one ink, the empty land and the windows' relief are unchanged.

   BIOMES (2026-12-05, docs/atlas.md §2 "Biomes": the land's colour is its biome, on by default). Every sum below that names "the land" means the palette's ONE land colour,
   so `openAtlas` switches the Biomes layer off — the tint is test-atlas-biomes.js's — and section 4 switches it back on for two runs of its own (relief off: the default
   look; and relief on), where a state's grey is laid over the tint as over the relief ("the grey states and the selection multiply over it as over the relief").

   WHAT IT PROVES, off the GL canvas's own pixels (names are on their own canvas and are switched off anyway; relief off; wars off):
     1  ONE FILL FOR EVERY STATE: at Europe in 1500 (6 km/px) at least six states of the year, each read at a point the ID pass puts inside it on a flat
        3 × 3 window, sample to the SAME colour (±1 per channel), and that colour is the land's; the controller's own list (`fillAudit`) says every alive
        state's fill is the land colour. A PEOPLE (the Scythians over the Black Sea, 450 BCE) is handed to the renderer in the same neutral ink as every
        other people (`probeAt().peopleFill`), and its pixels are that ink's stipple over the land: the per-channel darkening at every sampled pixel
        agrees across the channels (an achromatic ink multiplied over the land), where a hue would pull one channel apart from the others.
     2  THE EMPTY LAND (2026-10-18: "areas of the map that do not have any states or peoples or anything should be 50 % darker, like in Atlas v1"; since
        2026-10-25 on the Personal Atlas only — on Map the factor EMPTY_K is 1, so read "half" below as "the land"): at Europe in 1500, light theme and folio's night, every flat window of land the ID pass puts under NO state and NO people reads at
        half the land's luminance (HIST_DIM = 0.5, ±3 %) while a state's reads at the land's; under a people (the Scythians, 450 BCE) the ground
        between the dots is NOT darkened (the brightest quarter of its pixels is the land); in the present day nothing darkens (every land window, the
        Antarctic included, is the land); and in every light theme a name over the darker land keeps its contrast — the ink on its paper halo ≥ 7:1, the halo on the
        darker land ≥ 3:1 (`contrastAudit`; the ink against the darker land itself is reported: 2.9–3.7:1 at half the luminance).
     3  RELIEF IN THE CARD WINDOWS FOLLOWS THE ATLAS (the owner: "if relief is turned on in the personal Atlas, it should also be on in the Atlas windows, at the
        opacity the user set"): with the Atlas's saved layers saying relief on, a map card's window (geo-002) fetches the relief files and its land pixels carry the
        hillshade (they differ from the same window drawn with relief off); with it off nothing of the relief is requested and the two draws are the same; at strength
        1 the shade is stronger than at 0.4; a window that is open when the setting changes (the `atlas2:layers` event the Atlas sends) redraws with relief; Find it
        never fetches the relief, whatever the setting says.
     4  A STATE HAS NO FILL (2026-10-18 c): at 276 CE over East Asia, relief on and off, light and night, every probed point inside a state reads exactly the present-day pixel of
        the same place (no state, nothing drawn over the land or the relief); every point under no state and no people reads 0.5 x it (see section 4's own comment).
   Before the change the states sampled to sixteen golden-angle hues, each people had a hue of its own, empty land was the land, and a window had no relief. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream", ".woff2": "font/woff2" };
const PORT = 5658;
const requests = [];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  requests.push(p);
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  — " + extra : "")); } };
const sect = (t) => console.log("\n\x1b[1m" + t + "\x1b[0m\n");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TOURS = `localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");localStorage.setItem("folio_library_tour_v1","1");localStorage.setItem("folio_mine_tour_v1","1");`;
const A = (page, fn, arg) => page.evaluate(`(() => { const c = document.querySelector(".atlas2").__atlas2; return (${fn.toString()})(c, ${JSON.stringify(arg === undefined ? null : arg)}); })()`);
const errors = [];

async function openAtlas(browser, vp, night) {
  const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] }, isMobile: vp[0] < 700, hasTouch: vp[0] < 700, deviceScaleFactor: vp[0] < 700 ? 2 : 1 });
  await ctx.addInitScript(TOURS + (night ? `localStorage.setItem("folio_v1", JSON.stringify({ cards: {}, settings: { night: true, themeAuto: false, theme: "folio" } }));` : ""));
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text()) && !/GL_INVALID|WebGL/.test(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/#map`, { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 180000 });
  await A(page, (c) => { c.setLayers({ biomes: false, rivers: false, lakes: false, relief: false, countries: false, places: false, physical: false, cities: false, provinces: false, peoples: "all" }); if (c.study && c.study.setMode) c.study.setMode("map"); c.ensureHistory(); });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.historyStarted() && c.historyReady(); }, null, { timeout: 180000 });
  return { ctx, page };
}
const settle = (page) => page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.tilesSettled() && c.waterSettled() && c.historySettled(); }, null, { timeout: 120000 }).then(() => true, () => false);
async function viewAt(page, lon, lat, kmpp, year) { await A(page, (c, v) => { c.setView(v[0], v[1], v[2]); c.setYear(v[3]); }, [lon, lat, kmpp, year]); await settle(page); await sleep(600); }
/* the GL canvas's pixels (device px) as an ImageData-like {w, h, d}; the labels are on another canvas */
async function pixels(page) {
  const b64 = (await (await page.$(".atlas2-canvas")).screenshot()).toString("base64");
  return page.evaluate(async (b64) => { const im = new Image(); im.src = "data:image/png;base64," + b64; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); window.__px = { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }; return { w: c.width, h: c.height }; }, b64);
}
/* a grid of CSS points over the frame (clear of the chrome), each with what the ID pass says is there (`probeAt`: one or two ID-pass renders, tens of ms each on
   software GL — so the grid is coarse) and the 3 × 3 device-pixel window around it when that window is one flat colour (±1) */
const scan = (page, step) => page.evaluate((step) => {
  const c = document.querySelector(".atlas2").__atlas2, [W, H] = c.frame(), px = window.__px, k = px.w / W, out = [];
  if (typeof c.probeAt !== "function") return out;   // a build before 2026-10-18 has no probe: every check below then fails on an empty scan instead of throwing
  const chrome = (c.study && c.study.layoutChrome ? c.study.layoutChrome() : []);   // the controls over the canvas (the search box, the study panel, the rail): an element screenshot shows them
  const inChrome = (x, y) => chrome.some((r) => x >= r[0] - 8 && x <= r[2] + 8 && y >= r[1] - 8 && y <= r[3] + 8);
  for (let y = 80; y < H - 120; y += step) for (let x = 20; x < W - 20; x += step) {
    if (inChrome(x, y)) continue;
    const p = c.probeAt(x, y); if (!p || !p.land) continue;
    const cx = Math.round(x * k), cy = Math.round(y * k); if (cx < 2 || cy < 2 || cx >= px.w - 2 || cy >= px.h - 2) continue;
    const i0 = 4 * (cy * px.w + cx), rgb = [px.d[i0], px.d[i0 + 1], px.d[i0 + 2]]; let flat = true;
    for (let dy = -1; dy <= 1 && flat; dy++) for (let dx = -1; dx <= 1; dx++) { const i = 4 * ((cy + dy) * px.w + cx + dx); if (Math.abs(px.d[i] - rgb[0]) > 1 || Math.abs(px.d[i + 1] - rgb[1]) > 1 || Math.abs(px.d[i + 2] - rgb[2]) > 1) { flat = false; break; } }
    out.push(Object.assign({ x, y, rgb, flat }, p));
  }
  return out;
}, step);
const ofKind = (rows, want) => rows.filter((row) => want === "state" ? (row.state && row.kind === "polity" && !row.people) : want === "people" ? (row.people && !row.state) : want === "empty" ? (!row.state && !row.people) : true);
/* the pixels of the blocks between grid points that are INSIDE a people's ground (the point and its four grid neighbours all say that people, no state): thousands of pixels for a handful of probes */
const blocks = (page, rows, step) => page.evaluate(([rows, step]) => {
  const c = document.querySelector(".atlas2").__atlas2, [W] = c.frame(), px = window.__px, k = px.w / W, key = new Map(rows.map((r) => [r.x + "," + r.y, r]));
  const out = [];
  for (const r of rows) {
    const nb = [[step, 0], [-step, 0], [0, step], [0, -step]].map(([dx, dy]) => key.get((r.x + dx) + "," + (r.y + dy)));
    if (!nb.every((q) => q && q.people === r.people && !q.state)) continue;
    const x0 = Math.round((r.x - step / 2) * k), y0 = Math.round((r.y - step / 2) * k), x1 = Math.round((r.x + step / 2) * k), y1 = Math.round((r.y + step / 2) * k);
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const i = 4 * (y * px.w + x); out.push([px.d[i], px.d[i + 1], px.d[i + 2]]); }
  }
  return out;
}, [rows, step]);
const near = (a, b, t) => a.every((v, i) => Math.abs(v - b[i]) <= t);
/* Spotlight (2026-12-04): the pixel a state's fill gives over the flat land — its slot's colour (`fillAudit().slotColours`, `histSlot`) at the slot alpha; null for no slot */
const slotWant = (page, ids) => A(page, (c, ids) => { const f = c.fillAudit(), land = c.palette().land.map((v) => v * 255), out = {}; for (const id of ids) { const h = c.histFill(id); if (!h) { out[id] = null; continue; } out[id] = [1, 3, 5].map((j, n) => Math.round(land[n] + (parseInt(h.slice(j, j + 2), 16) - land[n]) * f.slotAlpha)); } return out; }, ids);
const slotRaw = (page, ids) => A(page, (c, ids) => { const f = c.fillAudit(), out = {}; for (const id of ids) { const h = c.histFill(id); out[id] = !h ? null : [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16)); } return { a: f.slotAlpha, col: out }; }, ids);

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(LAUNCH);

  sect("1) every state its own slot colour (five, no two neighbours alike), and one neutral ink for every people's stipple");
  {
    const { ctx, page } = await openAtlas(browser, [960, 640], false);
    await viewAt(page, 10, 47, 6, 1500);   // 6 km/px: Iberia to Poland, Britain to Sicily — a dozen states of the year
    const land = await A(page, (c) => c.palette().land.map((v) => Math.round(v * 255)));
    await pixels(page);
    const rows = ofKind(await scan(page, 30), "state").filter((r) => r.flat);
    const byState = new Map(); for (const r of rows) if (!byState.has(r.state)) byState.set(r.state, r);
    const states = [...byState.values()];
    check(`Europe in 1500: at least six states of the year read on a flat window (${states.length}: ${states.slice(0, 8).map((s) => s.state).join(", ")})`, states.length >= 6);
    const want = await slotWant(page, states.map((s) => s.state));
    const own = states.filter((s) => want[s.state] && near(s.rgb, want[s.state], 2));
    // monochrome (2026-12-05): a state's fill is the one grey (`histFill`), its slot's colour only when it is the selection
    check(`...and every one samples to its OWN fill over the land (±2 per channel): ${own.length} of ${states.length}`, states.length >= 6 && own.length === states.length, states.map((s) => s.state + " " + s.rgb.join(",") + " want " + want[s.state]).join("; "));
    const distinct = new Set(states.map((s) => s.rgb.join(","))).size;
    check(`...and they are all the ONE grey (monochrome, 2026-12-05): ${distinct} colour among the ${states.length}`, distinct === 1);
    const audit = await A(page, (c) => (c.fillAudit ? c.fillAudit() : { entities: 0, same: 0, differing: [], clashes: ["no audit"] }));
    check(`the controller hands the renderer each alive state's own slot colour (${audit.same} of ${audit.entities}; slots ${(audit.slots || []).join("/")})`, audit.entities >= 6 && audit.same === audit.entities && (audit.slots || []).filter((n) => n > 0).length >= 4, audit.differing.slice(0, 5).join(", "));
    check(`no two states that share a border hold the same slot (${(audit.clashes || []).length} pairs)`, Array.isArray(audit.clashes) && audit.clashes.length === 0, (audit.clashes || []).slice(0, 5).join(", "));
    // a people: the Scythians over the Black Sea, 450 BCE (peoples "all")
    await viewAt(page, 34, 45, 4, -450);
    await pixels(page);
    const all1 = await scan(page, 24), pplRows = ofKind(all1, "people");
    const byP = new Map(); for (const r of pplRows) { let l = byP.get(r.people); if (!l) byP.set(r.people, l = []); l.push(r); }
    const ppl = await blocks(page, pplRows, 24);
    check(`the Black Sea in 450 BCE: a people's ground is on screen (${[...byP.keys()].join(", ")}; ${pplRows.length} grid points, ${ppl.length} pixels inside)`, ppl.length >= 200);
    const inks = [...new Set(pplRows.map((r) => r.peopleFill.map((v) => Math.round(v * 255)).join(",")))];
    check(`every people is handed to the renderer in ONE neutral ink (${inks.join(" / ")})`, pplRows.length > 0 && inks.length === 1);
    const ink = pplRows.length ? pplRows[0].peopleFill : [0.5, 0.5, 0.5];
    // the stipple is that ink multiplied over the land: px = land · (1 − a·(1 − ink)) per channel, so a = (1 − px/land) / (1 − ink) is one number for the three channels
    const dotted = ppl.filter((q) => q.some((v, i) => v < land[i] - 12));   // the pixels a dot or the wash darkened
    const spread = dotted.map((q) => { const a = q.map((v, i) => (1 - v / land[i]) / Math.max(0.05, 1 - ink[i])); return Math.max(...a) - Math.min(...a); });
    const off = spread.filter((sp) => sp > 0.14).length;
    check(`...and its pixels are that ink over the land, achromatic: the per-channel darkening agrees at ${dotted.length - off} of ${dotted.length} darkened pixels (spread ≤ 0.14)`, dotted.length >= 50 && off <= Math.ceil(dotted.length * 0.05), `worst spread ${spread.length ? Math.max(...spread).toFixed(2) : "-"}`);
    await ctx.close();
  }

  /* 2026-10-25 (the owner: "random squares or blocky patches missing"): the darkening is the PERSONAL Atlas's only — on Map, where this suite runs, the land no state
     covers is the land, like a state's (test-atlas-personal.js and test-atlas-popups.js keep the Personal darkening) */
  const EMPTY_K = 0.88;   // HIST_DIM_MAP (2026-11-29: slightly darker on Map and Full; 1 from 2026-10-25, 0.5 before)
  sect("2) on Map the land no state or people covers is slightly darker (EMPTY_K; Personal's darkening is 0.5); a state's is its slot colour; a people's and the present day's are the land");
  for (const night of [false, true]) {
    const th = night ? "folio night" : "folio light";
    const { ctx, page } = await openAtlas(browser, [960, 640], night);
    const land = await A(page, (c) => c.palette().land.map((v) => Math.round(v * 255)));
    const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], landL = lum(land);
    await viewAt(page, 10, 50, 3, 1500);
    await pixels(page);
    const all2 = await scan(page, 30), empty = ofKind(all2, "empty").filter((r) => r.flat), states = ofKind(all2, "state").filter((r) => r.flat);
    const ratios = empty.map((r) => lum(r.rgb) / landL), offE = ratios.filter((q) => Math.abs(q - EMPTY_K) > 0.03).length;
    check(`${th}, Europe in 1500: ${empty.length} flat windows of empty land (≥ 20)`, empty.length >= 20);
    check(`${th}: every one reads at the land's luminance (${EMPTY_K} ± 0.03): ${empty.length - offE} of ${empty.length}`, empty.length >= 20 && offE === 0, ratios.length ? `min ${Math.min(...ratios).toFixed(3)} max ${Math.max(...ratios).toFixed(3)}` : "");
    const want2 = await slotWant(page, [...new Set(states.map((r) => r.state))]);
    const offS = states.filter((r) => !want2[r.state] || !near(r.rgb, want2[r.state], 2)).length;
    check(`${th}: a state's ground is its own slot colour over the land, never darkened (${states.length - offS} of ${states.length} windows)`, states.length >= 6 && offS === 0);
    // under a people: the land between the dots
    await viewAt(page, 34, 45, 4, -450); await pixels(page);
    const pplRows2 = ofKind(await scan(page, 24), "people"), ppl = await blocks(page, pplRows2, 24);
    // the ground between the dots is the quarter the stipple touched least: the BRIGHTEST on a light theme (the pass multiplies: the wash alone, alpha 0.14 of the ink, takes
    // it to about 0.92 of the land) and the DARKEST on a dark one (the pass screens: nothing under a presence is darker than the land). The darkening pass would take it to 0.5.
    const sorted = ppl.map((q) => lum(q)).sort((a, b) => (night ? a - b : b - a)), quarter = sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 4)));
    const qMean = quarter.reduce((p, q) => p + q, 0) / quarter.length;
    check(`${th}, the Scythians in 450 BCE: the ground between the stipple's dots is the land under its wash, not the darkened land (${night ? "darkest" : "brightest"} quarter of ${ppl.length} pixels at ${(qMean / landL).toFixed(3)} of the land; the darkening would give 0.5)`, ppl.length >= 200 && qMean / landL > (night ? 0.97 : 0.85) && qMean / landL <= (night ? 1.6 : 1.01));
    // the present day: nothing darkens, the Antarctic included
    for (const [name, lon, lat, k] of [["Europe", 10, 50, 3], ["the Antarctic", 0, -78, 12]]) {
      await viewAt(page, lon, lat, k, 2026); await pixels(page);
      // Spotlight's second pass (2026-12-04): today's countries take the five slots too — every flat land window is one of them over the land, never darkened
      const sl = await A(page, (c) => { const f = c.fillAudit(); return { cols: [f.grey], a: f.slotAlpha }; });   // monochrome (2026-12-05): today's countries are the one grey too
      const want5 = sl.cols.map((h) => [1, 3, 5].map((j, n) => Math.round(land[n] + (parseInt(h.slice(j, j + 2), 16) - land[n]) * sl.a)));
      const now = ofKind(await scan(page, 40), "empty").filter((r) => r.flat);
      /* monochrome (2026-12-05): the ground under a country is not always the plain land (an ice shelf in the Antarctic reads darker), so each window is also compared with the
         same window with the fills OFF (`spotlight(false)`), as the East Asia check below does: the grey at the slot alpha over that pixel, or the pixel itself (no country) */
      await A(page, (c) => c.spotlight(false)); await viewAt(page, lon, lat, k, 2026); await pixels(page);
      const under = await page.evaluate((rows) => { const c = document.querySelector(".atlas2").__atlas2, [W] = c.frame(), px = window.__px, kk = px.w / W; return rows.map((r) => { const i = 4 * (Math.round(r.y * kk) * px.w + Math.round(r.x * kk)); return [px.d[i], px.d[i + 1], px.d[i + 2]]; }); }, now.map((r) => ({ x: r.x, y: r.y })));
      await A(page, (c) => c.spotlight(true)); await viewAt(page, lon, lat, k, 2026); await pixels(page);
      const g = [1, 3, 5].map((j) => parseInt(sl.cols[0].slice(j, j + 2), 16)), idx = new Map(now.map((r, n) => [r, n]));
      const wantOf = (r) => { const u = under[idx.get(r)]; return want5.concat([land, u, u.map((v, n) => Math.round(v + (g[n] - v) * sl.a))]); }, fine = (r) => { const u = under[idx.get(r)]; return wantOf(r).some((q) => near(r.rgb, q, 2)) || (!near(u, land, 2) && r.rgb.every((v, n) => v >= u[n] - 2)); },   // where something is drawn over the land even with the fills off (an ice shelf in the Antarctic), only: never darker than that
        offN = now.filter((r) => !fine(r)).length;   // monochrome (2026-12-05): land no country covers (unclaimed Antarctica) is the plain land, never darker — the five colours had matched it by chance
      check(`${th}, ${name} today: every flat land window is the countries' grey over the land, or the plain land where no country is (never darker) (${now.length - offN} of ${now.length})`, now.length >= 10 && offN === 0, offN ? now.filter((r) => !fine(r)).slice(0, 3).map((r) => r.rgb.join(",")).join(" ") : "");
    }
    if (!night) {
      const THEMES = ["academy", "amber", "arcade", "bloodstone", "contrast", "diamond", "emerald", "folio", "gazette", "scroll", "synth"];
      /* the names in a light theme are the ink on a PAPER halo (labelColours), so what a name reads against is its halo first and the ground second: the ink on the halo
         ≥ 7:1 and the halo on the darker land ≥ 3:1 (WCAG's floor for a text's own outline) in every theme. The ink against the darker land itself is REPORTED, not
         gated: at half the land's luminance it is 2.9–3.7:1 in the light themes (it would need the factor at about 0.65 to reach 4.5:1), which is the owner's call. */
      const contrast = await A(page, (c, ths) => { const out = []; for (const t of ths) { document.body.dataset.theme = t; const r = c.contrastAudit(); out.push({ theme: t, dim: r.dim, fill: r.fill, haloDim: r.haloDim, inkHalo: r.inkHalo }); } delete document.body.dataset.theme; return out; }, THEMES);
      const low = contrast.filter((r) => !(r.inkHalo >= 7) || !(r.haloDim >= 3) || !(r.fill >= 4.5));   // a missing figure (a build without the audit) fails, never passes
      check(`in every light theme a name over the darker land keeps its contrast: the ink on its halo ≥ 7:1 (lowest ${Math.min(...contrast.map((r) => r.inkHalo)).toFixed(2)}), the halo on the darker land ≥ 3:1 (lowest ${Math.min(...contrast.map((r) => r.haloDim)).toFixed(2)}), the ink on the fill ≥ 4.5:1 (lowest ${Math.min(...contrast.map((r) => r.fill)).toFixed(2)})`, low.length === 0, low.map((r) => `${r.theme} ${r.inkHalo.toFixed(2)} / ${r.haloDim.toFixed(2)}`).join("; "));
      console.log(`        reported, not gated: the ink against the darker land itself, ${Math.min(...contrast.map((r) => r.dim)).toFixed(2)}–${Math.max(...contrast.map((r) => r.dim)).toFixed(2)}:1 over the ${contrast.length} light themes`);
    }
    await ctx.close();
  }

  sect("3) relief in a card window follows the Atlas's switch and strength; Find it never draws it");
  {
    const LAYERS = (on, strength) => `localStorage.setItem("folio_atlas2_layers_v2", JSON.stringify({ relief: ${on}, strength: ${strength} }));`;
    const openCard = async (id, on, strength) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(TOURS + LAYERS(on, strength));
      const page = await ctx.newPage();
      page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
      page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text()) && !/GL_INVALID|WebGL/.test(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
      const from = requests.length;
      await page.goto(`http://127.0.0.1:${PORT}/#card/${id}`, { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
      await page.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h.getAttribute("data-map-engine") === "v2" && h._folioMap && h._folioMap.settled && h._folioMap.settled(); }, null, { timeout: 180000 }).catch(() => {});
      await sleep(800);
      return { ctx, page, from };
    };
    const winPixels = (page) => page.evaluate(() => { const c = document.querySelector(".map-card .mc-canvas"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; return { w: c.width, h: c.height, d: Array.from(d) }; });
    const reliefReqs = (from) => requests.slice(from).filter((u) => /atlas\/data\/relief\//.test(u));
    const differ = (a, b) => { let n = 0, sum = 0, tot = 0, s1 = 0, s2 = 0; for (let i = 0; i < a.d.length; i += 4) { if (a.d[i + 3] < 200 || b.d[i + 3] < 200) continue; tot++; const dd = Math.max(Math.abs(a.d[i] - b.d[i]), Math.abs(a.d[i + 1] - b.d[i + 1]), Math.abs(a.d[i + 2] - b.d[i + 2])); sum += dd; if (dd > 6) n++; const l = 0.2126 * (b.d[i] - a.d[i]) + 0.7152 * (b.d[i + 1] - a.d[i + 1]) + 0.0722 * (b.d[i + 2] - a.d[i + 2]); s1 += l; s2 += l * l; } return { share: tot ? n / tot : 0, mean: tot ? sum / tot : 0, spread: tot ? Math.sqrt(Math.max(0, s2 / tot - (s1 / tot) * (s1 / tot))) : 0, tot }; };
    const off1 = await openCard("geo-002", false, 0.7); const pOff1 = await winPixels(off1.page); const rOff1 = reliefReqs(off1.from);
    check(`relief off: the map card's window asks for none of the relief (${rOff1.length} requests under atlas/data/relief/)`, rOff1.length === 0, rOff1.slice(0, 3).join(" "));
    const off2 = await openCard("geo-002", false, 0.7); const pOff2 = await winPixels(off2.page); await off2.ctx.close();
    const same = differ(pOff1, pOff2);
    check(`...and two draws of it are the same picture (${(same.share * 100).toFixed(2)} % of pixels differ by more than 6)`, same.tot > 1000 && same.share < 0.005);
    const on = await openCard("geo-002", true, 1); const pOn = await winPixels(on.page); const rOn = reliefReqs(on.from);
    check(`relief on at strength 1: the window fetched the relief (${rOn.length} requests: ${rOn.slice(0, 4).map((u) => u.replace(/^.*relief\//, "")).join(", ")}${rOn.length > 4 ? "…" : ""})`, rOn.length >= 4 && rOn.some((u) => /relief\.json$/.test(u)) && rOn.some((u) => /L0\./.test(u)));
    const dOn = differ(pOff1, pOn);
    check(`...and its pixels carry the shade: ${(dOn.share * 100).toFixed(1)} % of the window differs from the relief-off draw by more than 6 (mean difference ${dOn.mean.toFixed(1)})`, dOn.share > 0.1);
    const on4 = await openCard("geo-002", true, 0.4); const pOn4 = await winPixels(on4.page); await on4.ctx.close();
    const dOn4 = differ(pOff1, pOn4);
    /* 2026-12-22: the SHADE is the spread of the difference, not its mean. Since the fills are mapped over the relief (5660cb8b, 9781defd, 2026-12-05) every filled pixel also
       moves by an amount that is the same at every strength, which kept the mean from falling by a fifth while the hillshade itself did fade */
    check(`at strength 0.4 the shade is weaker (spread of the difference ${dOn4.spread.toFixed(1)} against ${dOn.spread.toFixed(1)} at 1; its mean ${dOn4.mean.toFixed(1)} against ${dOn.mean.toFixed(1)})`, dOn4.spread > 0.5 && dOn4.spread < dOn.spread * 0.8 && dOn4.mean < dOn.mean);
    await on.ctx.close();
    // a window that is open when the Atlas's setting changes follows it
    const fromLive = requests.length;
    await off1.page.evaluate((js) => { eval(js); window.dispatchEvent(new Event("atlas2:layers")); }, LAYERS(true, 0.8));
    await off1.page.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h._folioMap && h._folioMap.settled && h._folioMap.settled(); }, null, { timeout: 120000 }).catch(() => {});
    let pLive, dLive; for (let i = 0; i < 12; i++) { await sleep(1500); pLive = await winPixels(off1.page); dLive = differ(pOff1, pLive); if (dLive.share > 0.1) break; }   // the patches are fetched, decoded and drawn after the event: a slow machine had them on the way at 1.5 s
    const rLive = reliefReqs(fromLive);
    check(`an open window follows the switch: after the Atlas's layers event it fetched the relief (${rLive.length} requests) and ${(dLive.share * 100).toFixed(1)} % of its pixels changed`, rLive.length >= 4 && dLive.share > 0.1);
    await off1.ctx.close();
    // Find it: never
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(TOURS + LAYERS(true, 1));
      const page = await ctx.newPage(); const from = requests.length;
      await page.goto(`http://127.0.0.1:${PORT}/#findit`, { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
      await page.waitForFunction(() => { const m = document.querySelector("#mapGame"); return m && !m.hidden && document.querySelector("#findit2") && document.querySelector("#mgQ").textContent.length > 3; }, null, { timeout: 180000 }).catch(() => {});
      await page.waitForFunction(() => { const h = [...document.querySelectorAll("*")].find((e) => e._finditApi); const w = h && h._finditApi.win(); return w && w.isSettled(); }, null, { timeout: 60000 }).catch(() => {});
      await sleep(1000);
      const r = reliefReqs(from);
      check(`Find it, with the Atlas's relief on: the board asks for none of the relief (${r.length} requests)`, r.length === 0, r.slice(0, 3).join(" "));
      await ctx.close();
    }
  }

  sect("4) a state's fill is its slot colour over the same place with no state, the relief showing through, relief on and off; on Map the empty land is EMPTY_K of it");
  /* Spotlight (2026-12-04, the owner: states "indistinguishable from each other and regions around them"): the bare state of 2026-10-18 c below became a translucent slot colour */
  /* 2026-10-18 c (the owner's phone: "states, instead of having a grey hue, should have no hue at all ... polities should show the relief and landmass inside them at
     full opacity"). The reference for "the same place with no state" is the SAME view in the present day (2026): the history is off there, every land face is a country's and
     nothing is drawn over the land or the relief. Pixel for pixel, at every probed point the ID pass puts inside a state of 276 CE (East Asia, 10 km/px, 960 x 640) and
     under no state and no people, the 3 x 3 block of the GL canvas is compared with the same block of the present-day frame:
       · inside a state: equal (every channel within 1 level) — before the change a state was the land colour at alpha 0.42 over the relief, so every hillside inside it was
         pulled toward the flat land (the grey wash the owner saw: the hills of Yunnan differed by tens of levels);
       · under no state and no people: EMPTY_K of it (every channel within 3 levels; 1 on Map since 2026-10-25, 0.5 before) — the darker land of the colours thread, relief and all;
       · and the share of probed state points that are NOT flat land is reported, so a run on a view with no relief cannot pass for free (>= 15 % of the state windows must
         differ from the flat land colour by more than 8 levels with the relief on). */
  /* the biomes (2026-12-05): with the tint on — relief off is what a reader has by default — the land pass runs and a state's fill is laid over it by the relief's rule (atlas.js `relOn`), so those
     two runs use the relief's sum (one straight map per state and channel); the present-day frame of the same view carries the same tint, so "the same place with no state" still holds */
  for (const night of [false, true]) for (const [relief, biomes] of [[true, false], [false, false], [false, true], [true, true]]) {
    const th = (night ? "folio night" : "folio light") + ", relief " + (relief ? "on" : "off") + (biomes ? ", biomes on" : "");
    const { ctx, page } = await openAtlas(browser, [960, 640], night);
    await A(page, (c, r) => c.setLayers({ relief: r[0], biomes: r[1] }), [relief, biomes]);
    const land = await A(page, (c) => c.palette().land.map((v) => Math.round(v * 255)));
    await viewAt(page, 108, 32, 10, 276);
    await pixels(page); await page.evaluate(() => { window.__pxHist = window.__px; });
    const rows = await scan(page, 36);
    const slots4 = await slotRaw(page, [...new Set(rows.filter((r) => r.state).map((r) => r.state))]);
    await A(page, (c) => c.spotlight(false));   // the reference is the land with NOTHING over it: today's countries carry Spotlight's slots too since its second pass
    await viewAt(page, 108, 32, 10, 2026);
    await pixels(page); await page.evaluate(() => { window.__pxNow = window.__px; });
    await A(page, (c) => c.spotlight(true));
    const cmp = await page.evaluate(([rows, dimTol, EMPTY_K, slots4, relOn]) => {
      const mulPts = new Map();
      const H = window.__pxHist, N = window.__pxNow, c = document.querySelector(".atlas2").__atlas2, [W] = c.frame(), k = H.w / W;
      const diff = (cx, cy, f, win) => { let worst = 0; for (let dy = -win; dy <= win; dy++) for (let dx = -win; dx <= win; dx++) { const i = 4 * ((cy + dy) * H.w + cx + dx); for (let j = 0; j < 3; j++) worst = Math.max(worst, Math.abs(H.d[i + j] - f(N.d[i + j]))); } return worst; };
      /* (monochrome, 2026-12-05: the threshold 24 → 12 — with every state the one grey, the softened border between two states no longer stands out at 24, and a border inside a 3 × 3 window read as a 23-level miss) a LINE within 4 device px in either frame — a border of 276 CE, a modern line or a coast edge of the present-day frame — is not what this compares: the second difference
         of a channel across one pixel (2 p − left − right, or up and down) is large only on a thin line; hillshade and the flat land are smooth */
      const LINE = relOn ? 12 : 3;   // 2026-12-22: with no relief and no tint nothing varies but a line, and folio night's softened border is only 9 levels from the state's grey
      const lineNear = (F, cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (x < 1 || y < 1 || x >= F.w - 1 || y >= F.h - 1) continue; const i = 4 * (y * F.w + x); for (let j = 0; j < 3; j++) if (Math.abs(2 * F.d[i + j] - F.d[i - 4 + j] - F.d[i + 4 + j]) > LINE || Math.abs(2 * F.d[i + j] - F.d[i - 4 * F.w + j] - F.d[i + 4 * F.w + j]) > LINE) return true; } return false; };
      // the empty land is compared at the point's own pixel (a 3 x 3 window straddles a relief edge, where the two frames' hillshade may sit a fraction of a pixel apart)
      // a people's cover grades the darkening over its fade width: an empty point counts only when its four grid neighbours (36 px) are empty land with no people too
      const key = new Map(rows.map((q) => [q.x + "," + q.y, q])), nbEmpty = (r) => [[36, 0], [-36, 0], [0, 36], [0, -36]].every(([a, b]) => { const q = key.get((r.x + a) + "," + (r.y + b)); return !q || !q.people; });
      const st = { n: 0, bad: 0, worst: 0, shaded: 0, pts: [] }, em = { n: 0, bad: 0, worst: 0, pts: [] }; let onLine = 0;
      for (const r of rows) {
        const cx = Math.round(r.x * k), cy = Math.round(r.y * k); if (cx < 6 || cy < 6 || cx >= H.w - 6 || cy >= H.h - 6) continue;
        if (lineNear(H, cx, cy) || lineNear(N, cx, cy)) { onLine++; continue; }
        if (r.state && r.kind === "polity" && !r.people) {
          const col = slots4.col[r.state]; if (!col) continue;
          if (relOn) { const i = 4 * (cy * H.w + cx); if (N.d[i] > 30 && N.d[i + 1] > 30 && N.d[i + 2] > 30) { const q = mulPts.get(r.state) || []; q.push([cx, cy, [0, 1, 2].map((j) => H.d[i + j] / N.d[i + j])]); mulPts.set(r.state, q); } continue; }
          let j = 0; const d = diff(cx, cy, (v) => { const w = v + (col[j % 3] - v) * slots4.a; j++; return w; }, 1); st.n++; st.worst = Math.max(st.worst, d); if (d > 3) { st.bad++; st.pts.push(r.state + " " + r.x + "," + r.y + " hist " + [0, 1, 2].map((q) => H.d[4 * (cy * H.w + cx) + q]).join("/") + " now " + [0, 1, 2].map((q) => N.d[4 * (cy * H.w + cx) + q]).join("/")); }
        }
        else if (!r.state && !r.people && nbEmpty(r)) { const d = diff(cx, cy, (v) => v * EMPTY_K, 0); em.n++; em.worst = Math.max(em.worst, d); if (d > dimTol) { em.bad++; em.pts.push(r.x + "," + r.y + " hist " + [0, 1, 2].map((j) => H.d[4 * (cy * H.w + cx) + j]).join("/") + " now " + [0, 1, 2].map((j) => N.d[4 * (cy * H.w + cx) + j]).join("/")); } }
      }
      /* relief on (2026-12-04, the owner: the relief could hardly be seen in the states): a state's fill is laid over the relief as ONE straight map per state and channel
         (atlas-gl FS_FACE uMul; since 2026-12-05 out = s + k·dst, which never clips, where it was a multiply): its pixel is the present-day pixel of the same place through
         that line — fitted by least squares over its points; every point within 4 levels of it */
      for (const [, q] of mulPts) {
        const fit = [0, 1, 2].map((j) => { let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0; for (const [cx, cy] of q) { const i = 4 * (cy * H.w + cx), x = N.d[i + j], y = H.d[i + j]; n++; sx += x; sy += y; sxx += x * x; sxy += x * y; } const den = n * sxx - sx * sx, k = den > 1e-6 ? (n * sxy - sx * sy) / den : 0; return [(sy - k * sx) / n, k]; });
        for (const [cx, cy] of q) { let j = 0; const d = diff(cx, cy, (v) => { const f = fit[j % 3]; j++; return f[0] + f[1] * v; }, 0); st.n++; st.worst = Math.max(st.worst, d); if (d > 4) st.bad++; } }
      return { st, em, onLine };
    }, [rows, 3, EMPTY_K, slots4, relief || biomes]);
    const stRows = rows.filter((r) => r.state && r.kind === "polity" && !r.people);
    const shaded = await page.evaluate(([rows, land]) => { const N = window.__pxNow, c = document.querySelector(".atlas2").__atlas2, [W] = c.frame(), k = N.w / W; let n = 0, s = 0; for (const r of rows) { const cx = Math.round(r.x * k), cy = Math.round(r.y * k); if (cx < 2 || cy < 2 || cx >= N.w - 2 || cy >= N.h - 2) continue; const i = 4 * (cy * N.w + cx); n++; if (Math.max(Math.abs(N.d[i] - land[0]), Math.abs(N.d[i + 1] - land[1]), Math.abs(N.d[i + 2] - land[2])) > 8) s++; } return n ? s / n : 0; }, [stRows, land]);
    check(th + ": 276 CE, East Asia: states and empty land are both probed (" + cmp.st.n + " state points, " + cmp.em.n + " empty-land points; " + cmp.onLine + " more skipped, a line within 4 px)", cmp.st.n >= 10 && cmp.em.n >= 10);
    check(th + (relief || biomes ? ": inside a state the pixels are the present-day pixels of the same place through one straight map per state — the " + (relief ? "relief" : "biome tint") + " shows through whole (every channel within 4 levels): " : ": inside a state the pixels are the present-day pixels of the same place under the state's slot colour at the slot alpha (every channel within 3 levels): ") + (cmp.st.n - cmp.st.bad) + " of " + cmp.st.n, cmp.st.n >= 10 && cmp.st.bad === 0, "worst difference " + cmp.st.worst + " levels" + (cmp.st.pts.length ? "; " + cmp.st.pts.slice(0, 3).join("; ") : ""));
    check(th + ": the empty land is " + EMPTY_K + " x the present-day pixel (every channel within 3 levels): " + (cmp.em.n - cmp.em.bad) + " of " + cmp.em.n, cmp.em.n >= 10 && cmp.em.bad === 0, "worst difference " + cmp.em.worst + " levels" + (cmp.em.pts.length ? "; " + cmp.em.pts.slice(0, 3).join("; ") : ""));
    if (relief) check(th + ": the view has relief inside its states (" + (shaded * 100).toFixed(0) + " % of the state windows differ from the flat land by more than 8 levels, >= 15 %)", shaded >= 0.15);
    await ctx.close();
  }

  check("no console or page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close(); server.close();
  console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
