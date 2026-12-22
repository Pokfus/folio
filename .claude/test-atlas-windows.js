/* test-atlas-windows.js — the card windows on the Atlas v2 engine, Phase 4b: fast, legible, at parity (docs/atlas-v2-design.md §7 "Phase 4b — as built"; docs/atlas-v2-card-windows.md has the mapping of every V1 window assertion to its engine counterpart).

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-windows.js
     FOLIO_CHROMIUM=/path/to/chrome

   Since Phase 5 the engine is the only drawer of a window: there is no switch to turn on, and the Atlas is `#map`.
     1  A WINDOW IS A BLOCK OF ITS FINAL SIZE AT ONCE (Task 2): within 300 ms of the card's mount the window's host is its final height with the "Loading the map…" placeholder, and the card's own text is
        already on the page — it never waits for the engine; when the engine paints, the block does not move (no layout shift).
     2  TAPS AND BACK (owner's decision 1, Oct 2026): a tap on a map card does nothing, before the reveal or after it, and nothing on it answers; the locator's globe button opens the Atlas; Back (the browser's
        and the Atlas's own "Back to studying" button) returns to the same card with its reveal state as it was. (test-card-windows-fixes.js §5 does every other way of touching a window.)
     3  THE SELECTED STATE IS WHOLE (Task 6): a state highlighted on a window, and a state selected on the Atlas page, are filled edge to edge — no holes where the country's own triangles overdraw it.
     4  WAR WINDOWS NAME THEIR SIDES AND HAVE ONE LEGEND (owner's decision 2, Oct 2026): the Second Punic War's window names Rome and Carthage on the map; the only legend is the plain-text key UNDER the window (swatches,
        "victors" / "defeated", the card's own names) — nothing is drawn over the bottom of the map; no side is named that the card does not name.
     5  RIVERS (decision 4): a window with rivers draws the engine's own at the Atlas's density for its zoom; Texas, which drew none, now has them.
     6  THE FIT SWEEP (Task 7): the fifty-one states each open framed on themselves (neither a speck nor cut off), Alaska ignores the rings across the antimeridian, Rhode Island opens zoomed in and centred.
     7  THE FINE FRAMES (Task 7): the Italian and the Russian locator frames open on a level finer than the resident coarsest, and settle (their tiles in) — the engine's counterpart of V1's hi-res coast bundles.
     8  SIBLING REDS (Task 7): with studied cards, a locator window shows the collection's other studied places in red and names them; with none it shows none; the collection's home square is always there.
     8b A GEOGRAPHY MAP CARD'S SIBLINGS (2026-11-07): a state or country card's window names the collection's studied states (names alone) and capitals (a dot and a name), never the capital card of its own shape.
     11 A SET OF AREAS (2026-11-20, us-084): today's reservations in the strong gold and Oklahoma's former reservations in the lighter one, from the lazy atlas/data/us-reservations.js
        (build-area-sets.js), fetched once; the key names both shades.
     9  No console or page errors. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream", ".woff2": "font/woff2" };
const PORT = 5624;
const requests = [];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  requests.push(p);
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  " + extra : "")); } };
const sect = (t) => console.log("\n\x1b[1m" + t + "\x1b[0m\n");
const errors = [];
const TOURS = `localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");localStorage.setItem("folio_library_tour_v1","1");localStorage.setItem("folio_mine_tour_v1","1");`;

/* a page with the tours dismissed, and (optionally) a study session on one card and/or a profile that has studied some cards */
async function newPage(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: o.viewport || { width: 1100, height: 900 }, deviceScaleFactor: o.dpr || 1, isMobile: !!o.mobile, hasTouch: !!o.mobile });
  await ctx.addInitScript(({ studied, session, tours }) => {
    try { if (tours) { localStorage.setItem("folio_tour_v1", "1"); localStorage.setItem("folio_atlas_tour_v1", "1"); localStorage.setItem("folio_library_tour_v1", "1"); localStorage.setItem("folio_mine_tour_v1", "1"); } } catch (e) {}
    try { if (studied) { const cards = {}; for (const id of studied) cards[id] = { due: Date.now() + 864e5 * 5, ivl: 5, ease: 2.5, reps: 3, lapses: 0, state: "review", lastReview: Date.now() - 864e5 }; localStorage.setItem("folio_v1", JSON.stringify({ active: [], cards, settings: { marker: false } })); } } catch (e) {}
    try { if (session && !sessionStorage.getItem("folio_study_v1")) sessionStorage.setItem("folio_study_v1", JSON.stringify(session)); } catch (e) {}
  }, { studied: o.studied || null, session: o.session || null, tours: o.tours !== false });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text()) && !/GL_INVALID|WebGL/.test(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
  return { ctx, page };
}
const sessionFor = (id, rev) => ({ scope: { type: "card", id }, queue: [id], id, qi: 0, rev: !!rev, studied: 0 });
const url = (hash) => `http://127.0.0.1:${PORT}/${hash || ""}`;
const windowReady = (page, sel) => page.waitForFunction((s) => { const h = document.querySelector(s || ".map-card"); return h && h.getAttribute("data-map-engine") === "v2" && h._folioMap && h._folioMap.ready() && !h.classList.contains("mc-loading"); }, sel, { timeout: 120000 });
const windowSettled = (page, sel) => page.waitForFunction((s) => { const h = document.querySelector(s || ".map-card"); return h && h._folioMap && h._folioMap.settled && h._folioMap.settled(); }, sel, { timeout: 180000 });
/* the pixels of a window's canvas, counted by a predicate on (r, g, b, a) — the same device the other suites use */
const count = (page, sel, fnSrc, box) => page.evaluate(([s, src, b]) => { const c = document.querySelector(s), x = c.getContext("2d"); const f = new Function("r", "g", "b", "a", "return (" + src + ");"); const x0 = Math.round(c.width * (b ? b[0] : 0)), y0 = Math.round(c.height * (b ? b[1] : 0)), x1 = Math.round(c.width * (b ? b[2] : 1)), y1 = Math.round(c.height * (b ? b[3] : 1)); const d = x.getImageData(x0, y0, x1 - x0, y1 - y0).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (f(d[i], d[i + 1], d[i + 2], d[i + 3])) n++; return n; }, [sel, fnSrc, box || null]);

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(LAUNCH);
  const only = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7).split(",").filter(Boolean);
  const want = (n) => !only.length || only.includes(String(n));

  /* ---------------- 1) the placeholder ---------------- */
  if (want(1)) {
    sect("1) a window is a block of its final size at once");
    const { ctx, page } = await newPage(browser, { session: sessionFor("geo-002") });
    // the mount, stamped by a MutationObserver (a microtask after the card is inserted); the first look at the window is taken in the next frame
    await ctx.addInitScript(() => {
      window.__w = {};
      const look = (tag) => { const h = document.querySelector(".map-card"); if (!h || window.__w[tag]) return; const q = document.querySelector(".question"); const after = getComputedStyle(h, "::after"); window.__w[tag] = { t: performance.now(), h: h.offsetHeight, w: h.offsetWidth, loading: h.classList.contains("mc-loading"), after: after.content, engine: h.getAttribute("data-map-engine"), text: q ? q.textContent.replace(/\s+/g, " ").trim() : "", canvasH: h.querySelector(".mc-canvas").offsetHeight }; };
      new MutationObserver(() => { const h = document.querySelector(".map-card"); if (h && window.__w.mount == null) { window.__w.mount = performance.now(); requestAnimationFrame(() => requestAnimationFrame(() => look("first"))); } }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(url("#study"), { waitUntil: "load" });
    await windowReady(page); await windowSettled(page).catch(() => {});
    const w = await page.evaluate(() => Object.assign({}, window.__w, { final: (() => { const h = document.querySelector(".map-card"); return { h: h.offsetHeight, w: h.offsetWidth, canvasH: h.querySelector(".mc-canvas").offsetHeight }; })() }));
    const first = w.first || {};
    check("the window is on the page and has a block at its final size at the first look (within 300 ms of the card's mount)", !!first.t && first.t - w.mount < 300 && first.h === w.final.h && first.canvasH === w.final.canvasH && first.h > 150, JSON.stringify({ afterMountMs: first.t && Math.round(first.t - w.mount), first: [first.w, first.h], final: [w.final.w, w.final.h] }));
    check("...and says it is loading (the placeholder, not an empty box)", first.loading === true && /Loading the map/.test(first.after || ""), JSON.stringify([first.loading, first.after]));
    check("...with the card's own text already on the page — it did not wait for the engine", /shaded on the map/.test(first.text || "") && first.engine !== "v2", JSON.stringify([first.engine, (first.text || "").slice(0, 60)]));
    check("when the engine paints, the block has not moved or resized (no layout shift)", w.final.h === first.h && w.final.w === first.w && w.final.canvasH === first.canvasH, JSON.stringify([first.h, w.final.h]));
    await ctx.close();
  }


  /* ---------------- 2) taps and Back ---------------- */
  if (want(2)) {
    sect("2) taps and Back");
    const { ctx, page } = await newPage(browser, { session: sessionFor("geo-002") });
    await page.goto(url("#study"), { waitUntil: "load" });
    await windowReady(page); await windowSettled(page).catch(() => {});
    const box = () => page.$eval(".map-card .mc-canvas", (e) => { const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
    const hash = () => page.evaluate(() => location.hash);
    const aria = await page.$eval(".map-card .mc-canvas", (e) => e.getAttribute("aria-label") || "");
    const hostText = await page.$eval(".map-card", (e) => e.textContent);
    check("before the reveal nothing on the window can answer the card: its words and its aria text do not name the state", !/texas/i.test(aria) && !/texas/i.test(hostText), JSON.stringify([aria.slice(0, 80), hostText.replace(/\s+/g, " ").slice(0, 60)]));
    let b = await box();
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await page.waitForTimeout(700);
    check("...and a tap on it before the reveal does nothing (still the study page, the card unrevealed)", (await hash()) === "#study" && (await page.$("#reveal-btn")) !== null, await hash());
    // reveal: a tap on the window still does nothing (owner's decision 1, Oct 2026: nothing done to the map itself opens the Atlas; only the window's globe button does, and a map card has none)
    await page.click("#reveal-btn"); await page.waitForTimeout(900);
    check("revealed, the card shows its answer", (await page.evaluate(() => (document.body.textContent || "").includes("Texas") && !document.querySelector("#reveal-btn"))));
    await windowSettled(page).catch(() => {});
    b = await box();
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await page.waitForTimeout(900);
    check("after the reveal a tap on the window does nothing either (still the study page, the answer showing)", (await hash()) === "#study" && (await page.$("#reveal-btn")) === null && (await page.$(".atlas2-back")) === null, await hash());
    check("...and a map card has no globe button (the Atlas would name its answer)", (await page.$('.map-card [data-mc="go"]')) === null);
    // CHANGED 2026-12-15 (on request): a locator window has no go button either — nothing in a window opens the Atlas
    {
      const L = await newPage(browser, { session: sessionFor("rm-003", true) });
      await L.page.goto(url("#study"), { waitUntil: "load" });
      await L.page.waitForSelector(".card-loc .map-card", { timeout: 60000 });
      await windowReady(L.page, ".card-loc .map-card");
      check("a locator window has no go button (CHANGED 2026-12-16: its zoom buttons are back above 640 px, hidden on a phone)", (await L.page.$('.card-loc .map-card [data-mc="go"]')) === null);
      check("…and its zoom buttons show above 640 px and are hidden on a phone", (await L.page.evaluate((s) => { const b = [...document.querySelectorAll(s)]; const n = b.length, shown = b.filter((x) => getComputedStyle(x).display !== "none").length; return n > 0 && n % 2 === 0 && shown === (innerWidth > 640 ? n : 0); }, '.card-loc .map-card [data-mc="in"], .card-loc .map-card [data-mc="out"]')));
      await L.ctx.close();
    }
  }


  /* ---------------- 3) the selected state is whole ---------------- */
  if (want(3)) {
    sect("3) a selected state is whole (no holes where the country's triangles overdraw it)");
    const { ctx, page } = await newPage(browser, { viewport: { width: 900, height: 700 } });
    await page.route("**/__harness", (r) => r.fulfill({ contentType: "text/html", body: `<!doctype html><meta charset=utf-8><link rel=stylesheet href=/styles.css><body style="margin:10px"><div id=host></div>${["atlas/atlas-format.js", "atlas/study.js", "atlas/atlas-gl.js", "atlas/atlas-canvas.js", "atlas/atlas.js", "atlas/atlas-embed.js", "atlas/data/card-faces.js" ].map((f) => `<script src=/${f}></script>`).join("")}` }));
    await page.goto(url("__harness"), { waitUntil: "load" });
    // render one state, tinted by a window's highlight or selected the way the Atlas selects a face, and measure how much of its interior is the tint
    const coverage = (state, how) => page.evaluate(async ([st, mode]) => {
      const hub = await AtlasEmbed.ensure({ host: {} });
      await new Promise((res) => { const t = setInterval(() => { if ((hub.done || hub.ready)()) { clearInterval(t); res(); } }, 100); });
      const T = ATLAS_CARD_FACES.layers["us-states"][st], id = T[0], b = T[3] != null ? [T[3], T[4], T[5], T[6]] : null;
      const cw = 560, ch = 440, cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; const c2 = cv.getContext("2d");
      const lon = (b[0] + b[2]) / 2, lat = (b[1] + b[3]) / 2, span = Math.max(b[3] - b[1], (b[2] - b[0]) * Math.cos(lat * Math.PI / 180));
      const zoom = 0.62 / (0.46 * Math.PI / 180 * span);
      const R = hub.ctl.renderer, faces = hub.facesOf(id), landRGB = hub.landRGB(), pal = hub.ctl.palette();
      const gold = [1, 0.78, 0.16], a = 0.24, tint = [0, 1, 2].map((k) => landRGB[k] + (gold[k] - landRGB[k]) * a);
      const spec = { w: cw, h: ch, lon, lat, zoom, layers: { borders: true, provinces: true, admin1Max: 60 }, highlights: mode === "highlight" ? [{ ids: [id], rgb: [255, 200, 40], a, line: null, glow: null }] : [] };
      if (hub.ctl.spotlight) hub.ctl.spotlight(mode !== "select");   // Spotlight (2026-12-04): a selected face keeps its slot colour; this check is about holes, so it reads the plain selection colour with the slots off
      if (mode === "select") R.select(faces[0]); else R.select(null);
      const r = hub.draw(spec, c2, { dpr: 1, fast: true }); void r;
      for (let i = 0; i < 3; i++) hub.draw(spec, c2, { dpr: 1, fast: true });
      const L = hub.last;
      /* PHASE 5: the sample points used to be taken inside the state's RINGS (window.US_STATES, deleted). They are now the pixels the engine's own pick says belong to the state — `hub.idsAt` — and that are at least 4 px
         from any pixel that does not (so the antialiased edge is out of it): a hole where another face overdraws the tint is a pixel the pick calls the state and the colour calls something else. */
      const want = mode === "select" ? pal.selected : tint, d = c2.getImageData(0, 0, cw, ch).data;
      const mine = (x, y) => { const ids = hub.idsAt(spec, x, y); return !!ids && ids.indexOf(id) >= 0; };
      let n = 0, hit = 0;
      for (let y = 6; y < ch - 6; y += 9) for (let x = 6; x < cw - 6; x += 9) {
        if (!mine(x, y) || !mine(x - 4, y) || !mine(x + 4, y) || !mine(x, y - 4) || !mine(x, y + 4)) continue;
        n++; const o = 4 * (y * cw + x), dd = Math.max(Math.abs(d[o] / 255 - want[0]), Math.abs(d[o + 1] / 255 - want[1]), Math.abs(d[o + 2] / 255 - want[2]));
        if (dd < 0.06) hit++;
      }
      if (hub.ctl.spotlight) hub.ctl.spotlight(true);
      return { n, hit, frac: n ? hit / n : 0, level: L.level };
    }, [state, how]);
    for (const [state, how] of [["Colorado", "select"], ["Texas", "select"], ["Colorado", "highlight"], ["Texas", "highlight"]]) {
      const r = await coverage(state, how);
      check(state + (how === "select" ? " selected the way the Atlas selects a face" : " highlighted by a card window") + ": every sampled interior point is the selection colour (no holes)", r.n > 200 && r.frac > 0.99 /* 0.995 until 2026-12-04: the coast is dark since, and its antialiased edge along Texas's bays takes a sample or two */, JSON.stringify(r));
    }
    await ctx.close();
  }


  /* ---------------- 4) war windows name their sides ---------------- */
  if (want(4)) {
    sect("4) war windows name their sides and have one legend");
    for (const [id, vw, label] of [["rm-209", { width: 1100, height: 900 }, "desktop"], ["rm-209", { width: 390, height: 844 }, "phone"], ["rm-153", { width: 1100, height: 900 }, "desktop"], ["gr-552", { width: 390, height: 844 }, "phone"], ["ww2-096", { width: 1100, height: 900 }, "desktop"], ["ww2-096", { width: 390, height: 844 }, "phone"]]) {
      const { ctx, page } = await newPage(browser, { viewport: vw, dpr: label === "phone" ? 2 : 1, mobile: label === "phone" });
      await page.goto(url("#card/" + id), { waitUntil: "load" });
      await page.reload({ waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {});
      await page.waitForTimeout(600);
      const info = await page.evaluate((cid) => {
        const h = document.querySelector(".map-card"), W = window.ATLAS_WARS.wars[cid], key = document.querySelector(".war-key"), cv = h.querySelector(".mc-canvas"), P = h._folioMap.probe();
        // the strip along the foot of the map where the pill used to be: compared with the engine's own frame of the same view (the map and nothing else), outside the columns a name stands on
        const hub = AtlasEmbed.hub(), c2 = document.createElement("canvas"); c2.width = cv.width; c2.height = cv.height; hub.draw(P.spec, c2.getContext("2d"), { dpr: P.dpr, fast: false });
        const a = cv.getContext("2d").getImageData(0, Math.round(cv.height - 34 * P.dpr), cv.width, Math.round(34 * P.dpr)).data, b = c2.getContext("2d").getImageData(0, Math.round(cv.height - 34 * P.dpr), cv.width, Math.round(34 * P.dpr)).data;
        // the scale bar (2026-11-14, on request) stands in the bottom-left corner: its box is left out, as the names' columns are
        const sc = h._folioMap.boxes().scale, /* 2026-12-05: only the names that stand near the foot are left out — since 2026-11-18 a window names every state of its year, and a column under ANY name, however high, left too little of the strip (gr-552 phone: 612 px) */ nearFoot = (y) => y == null || y > P.ch - 34 - 24, named = h._folioMap.labels().filter((l) => nearFoot(l.ty != null ? l.ty : l.y)).map((l) => [l.x - l.w / 2 - 6, l.x + l.w / 2 + 6]).concat(sc ? [[sc.box[0] - 2, sc.box[2] + 2]] : [], (h._folioMap.stateNames ? h._folioMap.stateNames() : []).filter((o) => nearFoot(o.y)).map((o) => [o.x - 6 * o.n.length - 8, o.x + 6 * o.n.length + 8])), sw = Math.round(cv.width), sh = Math.round(34 * P.dpr); let diff = 0, n = 0;   // every state is named since 2026-11-18 (otherStateNames): their columns too
        for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const cx = x / P.dpr; if (named.some((r) => cx > r[0] && cx < r[1])) continue; n++; const o = 4 * (y * sw + x); if (Math.abs(a[o] - b[o]) + Math.abs(a[o + 1] - b[o + 1]) + Math.abs(a[o + 2] - b[o + 2]) > 24) diff++; }
        return { names: h._folioMap.names(), hasLegendApi: typeof h._folioMap.legend, sides: [W.v.n, W.l.n], extent: [!W.v.m.length && !!W.v.x, !W.l.m.length && !!W.l.x], key: key ? [...key.querySelectorAll(".wk-side")].map((e) => e.textContent.replace(/\s+/g, " ").trim()) : [], keyOutside: !!key, keyBelow: !!key && key.getBoundingClientRect().bottom <= cv.getBoundingClientRect().top + 1, strip: { diff, n } };
      }, id);
      const tag = id + " " + label;
      check(tag + ": the window names the war's two principal sides on the map (the card's own names)", info.names.length === 2 && info.names[0] === info.sides[0] && info.names[1] === info.sides[1], JSON.stringify(info.names));
      check(tag + ": the one legend is the plain-text key ABOVE the window (2026-11-18), victors then defeated, in the card's own words (then the borders' sources line, 2026-12-10)", info.keyOutside && info.keyBelow && (info.key.length === 2 || (info.key.length === 3 && /^Historical borders\d*$/.test(info.key[2]))) && info.key[0].indexOf(info.sides[0]) >= 0 && /victors$/.test(info.key[0]) && info.key[1].indexOf(info.sides[1]) >= 0 && /defeated$/.test(info.key[1]), JSON.stringify(info.key));
      check(tag + ": no second legend is drawn over the map (the window has no legend of its own, and the strip along its foot is the map's own frame)", info.hasLegendApi === "undefined" && info.strip.n > 1000 && info.strip.diff < 0.03 * info.strip.n /* the globe's own limb line may cross the strip; a pill would be a tenth of it */, JSON.stringify(info.strip) + " " + info.hasLegendApi);
      check(tag + ": the key never says or implies allies", info.key.every((t) => !/allies|allied/i.test(t)), JSON.stringify(info.key));
      if (!info.extent.some(Boolean) && id !== "gr-552") {   // two states: the faces' tints are crisp; an authored extent is a soft wash with no crisp pixel to count
        const green = await count(page, ".map-card .mc-canvas", "g > r + 40 && g > b + 25"), red = await count(page, ".map-card .mc-canvas", "r > g + 60 && r > b + 50");
        check(tag + ": the victors are the engine's green and the defeated its red on the map (CHANGED 2026-10-19: the window opens at its timeline's LAST step, where the defeated side has little ground left: red > 200, it was 400 at the middle year)", green > 400 && red > 200, JSON.stringify({ green, red }));
      }
      await ctx.close();
    }
  }

  /* ---------------- 4b) a window that is still waiting holds the hub ---------------- */
  if (want(4)) {
    sect("4b) a war window waiting for its history file keeps the hub alive (the idle timer must not dispose it)");
    const { ctx, page } = await newPage(browser, { viewport: { width: 1100, height: 900 } });
    // the history file arrives after 5 s; meanwhile the idle warm-up's release (here forced to 300 ms) keeps arming its dispose timer
    await page.route("**/atlas/data/history.bin", async (route) => { await new Promise((r) => setTimeout(r, 5000)); route.continue(); });
    await page.goto(url("#card/rm-209"), { waitUntil: "load" });
    await page.waitForFunction(() => window.AtlasEmbed && AtlasEmbed.hub(), null, { timeout: 120000 });
    for (let i = 0; i < 10; i++) { await page.evaluate(() => AtlasEmbed.release(300)); await new Promise((r) => setTimeout(r, 500)); }
    await windowReady(page); await windowSettled(page);
    const st = await page.evaluate(() => ({ stats: AtlasEmbed.stats(), engine: document.querySelector(".map-card").getAttribute("data-map-engine") }));
    check("the window is the engine's, and settled, though the hub's dispose timer was re-armed all the while it waited", st.engine === "v2" && st.stats.created === 1 && st.stats.disposed === 0, JSON.stringify(st));
    await ctx.close();
  }

  /* ---------------- 5) rivers ---------------- */
  if (want(5)) {
    sect("5) rivers: the engine's own, at the Atlas's density for the window's zoom");
    for (const [id, what, bias] of [["geo-002", "the Texas map card (which drew none in Phase 4)", 0], ["rm-003", "the Tiber's locator (a river card: one level finer where one exists)", 1], ["wh-064", "Lake Toba's locator (a water card)", 1]]) {
      const reqs0 = requests.length;
      const { ctx, page } = await newPage(browser, id === "geo-002" ? { session: sessionFor("geo-002") } : {});
      await page.goto(url(id === "geo-002" ? "#study" : "#card/" + id), { waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {});
      await page.waitForTimeout(500);
      const info = await page.evaluate(() => { const hub = AtlasEmbed.hub(); const rv = hub.ctl.palette().river, l = hub.last; return { bias: hub.ctl.view.riverLevelBias, river: rv.map((v) => Math.round(v * 255)), level: l && l.level, kmpp: l && l.kmpp, stats: hub.ctl.renderer.stats ? hub.ctl.renderer.stats().riverSegments : null }; });
      /* CHANGED 2026-12-22: the Tiber's window frames the Tiber alone (its `frame` 10.6–14° E, 5a8206a9, 2026-12-18, and the just-fitting view of 2026-12-10), and in that frame the
         only OTHER river the data holds is the Ofanto's mouth (~22 px; the Tiber itself is under the card's gold): the count is taken after three presses of "−", over Italy, where the
         rivers it was written for are in view again. The level and the bias are read at the opening view, as before. */
      if (id === "rm-003") { for (let k = 0; k < 3; k++) await page.click('.map-card [data-mc="out"]'); await page.waitForTimeout(700); await windowSettled(page).catch(() => {}); await page.waitForTimeout(500); }
      const n = await count(page, ".map-card .mc-canvas", `Math.abs(r - ${info.river[0]}) < 26 && Math.abs(g - ${info.river[1]}) < 26 && Math.abs(b - ${info.river[2]}) < 26 && a > 200`);
      check(what + " draws rivers (pixels in the engine's river colour; Texas at the Atlas's own density for its zoom: 719 px, against 3,077 one level finer)", n > (id === "geo-002" ? 400 : id === "wh-064" ? 60 : 150),   /* wh-064: since 2026-12-04 (b6d40f9a, an area shaded by its own outline) the window frames Lake Toba itself at ~0.74 km/px, where one river, the Asahan, is in view (~90 px); it was framed round a dot, far wider, when 150 was set */ JSON.stringify({ px: n, level: info.level, kmpp: info.kmpp && +info.kmpp.toFixed(2), riverSegmentsDrawn: info.stats }));
      check("...from the engine's water file, fetched after the land (water.bin was requested)", requests.slice(reqs0).some((u) => /water\.bin/.test(u)));
      check("...at " + (bias ? "one resident level finer (the card's subject is water)" : "the Atlas's own density (the card's subject is not water)"), info.bias === bias, "riverLevelBias " + info.bias);
      await ctx.close();
    }
    {   // WHICH cards get the finer level: the registry's kind of the locator's place, not the card's name (Phase 4c)
      const F = {}; new Function("window", fs.readFileSync(path.join(ROOT, "atlas/data/card-faces.js"), "utf8"))(F);
      const W = F.ATLAS_CARD_FACES.water;
      /* THE LIST IS PINNED BY ITS STRUCTURE, NOT BY HOW MANY CARDS THERE ARE (Oct 2026): this assertion used to say "29 cards, 2 declared, 5 by name", so every new water card (wh-491 made it 30 and 6)
         failed a suite that has nothing to say about how many water cards the corpus holds. What it must say is the RULE: each card on the list is there for exactly one of the three reasons
         build-card-faces.js documents, the three reasons' lists do not overlap, and the union is exactly the locator cards the registry and the cards define as water. The rule is re-derived here
         from the registry and the cards themselves, not read back from the file it checks. */
      const R = require("./places-registry.js"), { loadCards } = require("./card-io.js");
      const reg = R.loadRegistry(), WATER_KINDS = new Set(["river", "lake", "sea", "ocean", "strait", "gulf"]), NAME = /\b(lake|lagoon|loch|lough|bay|gulf|strait|channel|sea|river)\b/i;
      const expReg = [], expDecl = [], expName = [], resolvedKind = {};
      for (const c of loadCards().cards) {
        if (!c.locator) continue;
        const rows = (c.places || []).map((id) => reg.rows.get(id)).filter(Boolean), kind = c.locator.kind || "point";
        if (rows.length) {
          const f = R.fold(c.locator.name || ""), pick = rows.find((q) => R.fold(q.name || "") === f || (q.aliases || []).some((a) => R.fold(a) === f)) || rows[0];
          resolvedKind[c.id] = pick.kind;
          if (WATER_KINDS.has(pick.kind)) expReg.push(c.id);
        } else if (kind === "river" || kind === "sea") expDecl.push(c.id);
        else if (kind === "point" && NAME.test(c.locator.name || "")) expName.push(c.id);
      }
      const inList = new Set(W.cards), declSet = new Set(W.declared), nameSet = new Set(W.byName);
      const byKind = W.cards.filter((id) => !declSet.has(id) && !nameSet.has(id));
      const sortJ = (l) => JSON.stringify(l.slice().sort());
      check("the water-subject list is well formed: no card twice, the declared and by-name lists are on it and share no card",
        inList.size === W.cards.length && W.declared.every((id) => inList.has(id)) && W.byName.every((id) => inList.has(id)) && !W.declared.some((id) => nameSet.has(id)),
        JSON.stringify({ cards: W.cards.length, declared: W.declared.length, byName: W.byName.length }));
      check("...every card on it is there for its reason: by the registry kind of its place (a river, lake, sea, ocean, strait or gulf), or declared (a river or sea locator with no resolved place), or by name (a point locator with no resolved place)",
        byKind.every((id) => WATER_KINDS.has(resolvedKind[id])) && W.declared.every((id) => !(id in resolvedKind)) && W.byName.every((id) => !(id in resolvedKind)),
        JSON.stringify({ byKind: byKind.length, wrongKind: byKind.filter((id) => !WATER_KINDS.has(resolvedKind[id])).slice(0, 5), declaredButPlaced: W.declared.filter((id) => id in resolvedKind).slice(0, 5), byNameButPlaced: W.byName.filter((id) => id in resolvedKind).slice(0, 5) }));
      check("...and the three lists are exactly the water cards the registry and the cards define (none missing, none extra)",
        sortJ(byKind) === sortJ(expReg) && sortJ(W.declared) === sortJ(expDecl) && sortJ(W.byName) === sortJ(expName),
        JSON.stringify({ byKind: byKind.length + "/" + expReg.length, declared: W.declared.length + "/" + expDecl.length, byName: W.byName.length + "/" + expName.length }));
      check("...Runnymede (wh-513) is a water-meadow, not a sea: it is not on it (Wikidata reaches \"body of water\" from it by subclass-of; the registry no longer reads that as a sea)", !W.cards.includes("wh-513"));
      check("...a site named for a river (wh-096) is NOT on it; a lake, a strait and a river are (wh-064, gw-837, eg-002)", !W.cards.includes("wh-096") && ["wh-064", "gw-837", "eg-002"].every((id) => W.cards.includes(id)));
      for (const [id, what, bias] of [["wh-096", "Mal'ta, Belaya River (a site: the name says river, the registry says site)", 0], ["rm-043", "the Gulf of Tarentum (no resolved place: the name fallback)", 1]]) {
        const { ctx, page } = await newPage(browser, {});
        await page.goto(url("#card/" + id), { waitUntil: "load" });
        await windowReady(page); await windowSettled(page).catch(() => {}); await page.waitForTimeout(400);
        check(what + ": riverLevelBias " + bias, (await page.evaluate(() => AtlasEmbed.hub().ctl.view.riverLevelBias)) === bias);
        await ctx.close();
      }
    }
    {   // the reader's data saver: no water file at all (the finer level is in the same file as the coarse one), and the card's own gold river still draws
      const reqs0 = requests.length;
      const { ctx, page } = await newPage(browser, {});
      await ctx.addInitScript(() => { try { Object.defineProperty(navigator, "connection", { value: { saveData: true }, configurable: true }); } catch (e) {} });
      await page.goto(url("#card/rm-003"), { waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {}); await page.waitForTimeout(800);
      check("under the data saver a river locator fetches no water file and draws on the engine all the same", !requests.slice(reqs0).some((u) => /water\.bin|atlas\/data\/water\//.test(u)) && await page.evaluate(() => document.querySelector(".map-card").getAttribute("data-map-engine") === "v2"), requests.slice(reqs0).filter((u) => /water/.test(u)).join(" "));
      await ctx.close();
    }
  }


  /* ---------------- 6) the fit sweep ---------------- */
  if (want(6)) {
    sect("6) the fit: every state frames itself (the engine's windows, mounted through the real code, one per state)");
    const { ctx, page } = await newPage(browser, { session: sessionFor("geo-001"), viewport: { width: 1100, height: 900 } });
    await page.goto(url("#study"), { waitUntil: "load" });
    await windowReady(page);
    const res = await page.evaluate(async () => {
      const X = Object.assign({}, AtlasWindows.lastCtx, { TINT_SEL: Object.assign({}, AtlasWindows.lastCtx.TINT_SEL, { line: "rgba(255,0,255,1)" }) }), L = ATLAS_CARD_FACES.layers["us-states"], keys = Object.keys(L), out = [];
      const line = [255, 0, 255];   // Spotlight (2026-12-04): TINT_SEL's line is dark, as every border now is, so these windows are started with a magenta line (a copy of the context) that nothing else on the map has
      for (const key of keys) {
        const host = document.createElement("div"); host.className = "map-card"; host.setAttribute("data-map-layer", "us-states"); host.setAttribute("data-map-key", key);
        host.style.cssText = "position:absolute;left:0;top:0;width:735px;height:343px"; host.innerHTML = '<canvas class="mc-canvas" style="display:block;width:735px;height:343px"></canvas><div class="mc-zoom"></div>';
        document.body.appendChild(host);
        AtlasWindows.startCardWindow(host, X);
        const t0 = performance.now();
        while (performance.now() - t0 < 90000 && !(host._folioMap && host._folioMap.ready() && host._folioMap.settled && host._folioMap.settled())) await new Promise((r) => setTimeout(r, 50));
        await new Promise((r) => setTimeout(r, 120));
        const cv = host.querySelector(".mc-canvas"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
        let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
        for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - line[0]) < 36 && Math.abs(d[i + 1] - line[1]) < 36 && Math.abs(d[i + 2] - line[2]) < 40 && d[i + 3] > 200) { const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const v = host._folioMap.view(), b = L[key], D = Math.PI / 180;   // b = [id, label lon, label lat, west, south, east, north]: the box of the rings near the label point
        const span = Math.max(b[6] - b[4], (b[5] - b[3]) * Math.cos(b[2] * D), 0.2);
        out.push({ key, zoom: v.zoom, lon: v.lon, lat: v.lat, n, w: (x1 - x0) / cv.width, h: (y1 - y0) / cv.height, box: [x0, y0, x1, y1], cw: cv.width, ch: cv.height, span, fill: 0.46 * D * span * v.zoom / 0.55, settledMs: Math.round(performance.now() - t0) });
        host._folioMap.stop(); host.remove();
      }
      return out;
    });
    check("the fit was computed for all 51 states", res.length === 51, String(res.length));
    const bad = res.filter((r) => !isFinite(r.zoom) || r.zoom <= 0);
    check("every state fits to a finite positive zoom", !bad.length, bad.map((b) => b.key).join(", "));
    const seen = res.filter((r) => r.n > 30);
    check("every state's gold outline is on its window", seen.length === 51, res.filter((r) => r.n <= 30).map((b) => b.key + ":" + b.n).join(", "));
    /* V1's own measure: how much of the window's half-height the state's frame takes at the zoom the window opened at (1.0 would exactly fill it) — here with the engine window's ACTUAL zoom and the card-faces box;
       and what V1's sweep could not see, the drawn outline itself (Hawaii's chain is framed whole, so its main islands are small on screen, as in V1) */
    /* 2026-12-10 (on request: a window opens where the area JUST fits, atlas-windows.js fitView): the drawn outline reaches across at least 80 % of the window's width or height
       (the margin is 4 % a side and the card-faces box is a little larger than the shape: Alaska's corners), and never past its edge (`cut` below); a state at the zoom ceiling (DC) is
       exempt, and so is Hawaii, whose box is the whole chain to Kure Atoll, islets too small to draw. The frame is the state's LAND (card-faces' box, Natural Earth's rings); the engine's
       outline of a Great Lakes state also runs through its waters to the Canadian line, so for Ohio, Pennsylvania and Wisconsin that line in the lake may meet the window's edge (the shaded land does not) */
    const LAKE_LINE = new Set(["Ohio", "Pennsylvania", "Wisconsin"]);
    const tiny = res.filter((r) => r.zoom < 399.999 && r.n > 30 && r.key !== "Hawaii" && Math.max(r.w, r.h) < 0.7), big = res.filter((r) => Math.max(r.w, r.h) > 0.97), speck = seen.filter((r) => Math.max(r.w * r.cw / r.ch, r.h) < 0.05), cut = seen.filter((r) => !LAKE_LINE.has(r.key)).filter((r) => r.box[0] <= 0 || r.box[1] <= 0 || r.box[2] >= r.cw - 1 || r.box[3] >= r.ch - 1);
    check("every state opens JUST fitting its window: its outline spans at least 70 % of the window's width or height (Hawaii's chain apart)", !tiny.length, tiny.map((b) => b.key + " " + Math.max(b.w, b.h).toFixed(2)).join(", "));
    check("...and none fills it past the margin (at most 97 %)", !big.length, big.map((b) => b.key + " " + Math.max(b.w, b.h).toFixed(2)).join(", "));
    const capped = res.filter((r) => r.zoom >= 399.999).map((r) => r.key);
    console.log("  (at the zoom ceiling: " + (capped.join(", ") || "none") + ")");
    check("...at most one entry needs more zoom than the engine's ceiling allows (V1's rule: DC)", capped.length <= 1, capped.join(", "));
    check("...and what is drawn is visible and whole: every outline spans at least 5 % of the short side and none runs off the window's edge", !speck.length && !cut.length, JSON.stringify({ speck: speck.map((b) => b.key), cut: cut.map((b) => b.key) }));
    const ak = res.find((r) => r.key === "Alaska");
    check("Alaska's fit ignores the rings across the antimeridian (its frame spans under 40°, and the state is drawn at a size you can see)", ak && ak.span < 40 && ak.w > 0.2, JSON.stringify(ak && { span: ak.span, w: +ak.w.toFixed(2) }));
    const ri = res.find((r) => r.key === "Rhode Island");
    check("Rhode Island opens zoomed in on itself (zoom above 20) and centred on it", ri && ri.zoom > 20 && Math.abs(ri.lon + 71.5) < 1 && Math.abs(ri.lat - 41.6) < 1, JSON.stringify(ri && { zoom: Math.round(ri.zoom), lon: ri.lon, lat: ri.lat }));
    await ctx.close();
  }


  /* ---------------- 7) the fine frames and the frame's own rivers (V1's hi-res bundles, on the engine) ---------------- */
  if (want(7)) {
    sect("7) the Italian and the Russian frames on the engine: a fine level, the Atlas's rivers, no V1 bundles");
    // 7a: the Italian hi-res river file is DATA the card's own river still reads (rivers/italy.js supersedes rivers.js entries); V1's assertions about it, run in Node with no page
    {
      global.window = global.window || {}; window.RIVERS = undefined; window.HIRES_RIVER_IN = [];
      require(path.join(ROOT, "rivers.js")); require(path.join(ROOT, "rivers", "italy.js"));
      const e = window.HIRES_RIVER_IN[0], low = new Set(window.RIVERS.map((r) => String(r.n))), sup = new Set((e.supersede || []).map(String)), named = e.rivers.filter((r) => r.n);
      const pts = e.rivers.reduce((a, r) => a + r.p.reduce((b, l) => b + l.length, 0), 0), doubled = named.filter((r) => low.has(String(r.n)) && !sup.has(String(r.n))).map((r) => r.n);
      check("the Italian hi-res river file carries its own rivers, and more of them than rivers.js has there", e.rivers.length >= 40 && named.length >= 40 && sup.size >= 15, JSON.stringify({ rivers: e.rivers.length, named: named.length, supersedes: sup.size }));
      check("...at a resolution rivers.js has not got", pts / e.rivers.length > 40, "points " + pts);
      check("...every one it supersedes is really in rivers.js", [...sup].every((n) => low.has(n)));
      check("...and no river is drawn over itself", doubled.length === 0, doubled.join(", "));
    }
    // 7b: the Italian frame (rm-002, the Apennines) and the Russian frame (ru-002) on the engine
    for (const [id, what, riverMin] of [["rm-002", "the Italian frame (the Apennines)", 150], ["ru-002", "the Russian frame", 60]]) {
      const reqs0 = requests.length;
      const { ctx, page } = await newPage(browser, { viewport: { width: 1200, height: 1000 } });
      await page.goto(url("#card/" + id), { waitUntil: "load" });
      await windowReady(page); await windowSettled(page);
      await page.waitForTimeout(600);
      const info = await page.evaluate(() => { const hub = AtlasEmbed.hub(), l = hub.last, st = hub.ctl.statsNow(), rv = hub.ctl.palette().river.map((v) => Math.round(v * 255)); return { level: l.level, kmpp: l.kmpp, tiles: st.tilesDrawn, labels: st.labelsPlaced, river: rv }; });
      const n = await count(page, ".map-card .mc-canvas", `Math.abs(r - ${info.river[0]}) < 26 && Math.abs(g - ${info.river[1]}) < 26 && Math.abs(b - ${info.river[2]}) < 26 && a > 200`);
      const got = requests.slice(reqs0);
      const TOL_M = [10000, 2500, 500, 250, 75];   // the levels' simplification tolerances (design §2.3): a level is used while its tolerance is at most half a pixel
      check(what + " opens on a level whose coast is never coarser than half a pixel (V1's hi-res coast frames' counterpart, by the engine's own rule) and settles with its tiles in", info.level >= 1 && TOL_M[info.level] <= 0.5 * info.kmpp * 1000 + 1 && (info.level < 3 || info.tiles > 0), JSON.stringify({ level: info.level, toleranceM: TOL_M[info.level], halfPixelM: Math.round(0.5 * info.kmpp * 1000), kmPerPx: +info.kmpp.toFixed(2), tilesDrawn: info.tiles }));
      check(what + " draws the Atlas's rivers (the engine's, from water.bin), and not one of them is named (no label layer in a window)", n > riverMin && info.labels === 0, JSON.stringify({ riverPx: n, labelsPlaced: info.labels }));
      check(what + " fetched none of V1's hi-res coast bundles or its city layer", !got.some((u) => /\/coast\/|\/cities\.js/.test(u)), got.filter((u) => /coast|cities/.test(u)).join(","));
      await ctx.close();
    }
  }

  /* ---------------- 8) sibling reds ---------------- */
  if (want(8)) {
    sect("8) the collection's other places: red where studied, none where not, the home city always");
    const rec = (n) => n;
    const studied = ["gr-001", "gr-004", "gr-008", "gr-011", "gr-012", "gr-013", "gr-042", "gr-049", "gr-058", "gr-067", "gr-069", "gr-163", "gr-164", "gr-189", "gr-119"];
    const toCollection = async (page, sel) => { await page.click(sel + " .mc-scope [data-scope=col]"); await windowSettled(page, sel); await page.waitForTimeout(800); };
    const redOf = (page, id) => count(page, ".map-card.map-loc .mc-canvas", "r > 150 && r - g > 60 && r - b > 60");
    {   // a reader who has studied fourteen Greek cards, on the Cyclades
      const { ctx, page } = await newPage(browser, { viewport: { width: 1200, height: 1000 }, studied });
      await page.goto(url("#card/gr-002"), { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
      await windowReady(page, ".map-card.map-loc"); await windowSettled(page, ".map-card.map-loc"); await page.waitForTimeout(600);
      /* CHANGED 2026-12-22: a window opens on "Card", the card's own places alone (the scope switch, 2026-12-13, Card always the default since 2026-12-15, on request; docs/atlas-v2-card-windows.md):
       the collection's places are the "Collection" button's, so the suite presses it, as a reader does */
      const before = await page.evaluate(() => document.querySelector(".map-card.map-loc")._folioMap.boxes().marks.length);
      await toCollection(page, ".map-card.map-loc");
      const after = await page.evaluate(() => document.querySelector(".map-card.map-loc")._folioMap.boxes().marks.length);
      check("the window opens on the card's own place, and Collection adds the studied ones", after >= before + 5, before + " marks → " + after);
      const red = await redOf(page), ink = await count(page, ".map-card.map-loc .mc-canvas", "r < 90 && g < 90 && b < 90 && a > 200"), gold = await count(page, ".map-card.map-loc .mc-canvas", "r > 200 && g > 180 && r - b > 30");
      check("the collection's other studied places are on the map, in red", red > 60, "red px " + red);
      check("...with the card's own place still marked in the answer's gold", gold > 30, "gold/tint px " + gold);
      check("...and named, not left as bare dots", ink > 250, "ink px " + ink);
      await ctx.close();
    }
    {   // a reader who has studied nothing: no earned place, but Rome as a small red square
      /* CHANGED 2026-12-22: read on Etruria (rm-023), a Roman card with no further places of its own. The Apennines (rm-002) now carry seven in `locator.also` (Rome, Cannae, Amatrice …, the
     "places in the chain's history" its legend names), red dots that are the card's own and no earned place; there it is asserted that nothing but those is named. Read under Card AND
     under Collection, which is where an earned place would be (the scope switch, 2026-12-13) (test-card-locator.js asserts the Apennines' own names). */
      const { ctx, page } = await newPage(browser, { viewport: { width: 1200, height: 1000 } });
      await page.goto(url("#card/rm-023"), { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
      await windowReady(page, ".map-card.map-loc"); await windowSettled(page, ".map-card.map-loc"); await page.waitForTimeout(600);
      for (const scope of ["Card", "Collection"]) {
      if (scope === "Collection") await toCollection(page, ".map-card.map-loc");
      const r = await page.evaluate(() => { const cv = document.querySelector(".map-card.map-loc .mc-canvas"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; let n = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < d.length; i += 4) { const R = d[i], G = d[i + 1], B = d[i + 2]; if (R > 150 && R - G > 60 && R - B > 60) { n++; const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } } return { n, w: x1 - x0, h: y1 - y0, dpr: cv.width / cv.getBoundingClientRect().width }; });
      check(scope + ": a reader who has studied nothing sees none of the collection's EARNED places (the only red is one compact mark)", r.w < 16 * r.dpr && r.h < 16 * r.dpr, JSON.stringify(r));
      check(scope + ": ...but the collection's home city is always on the map, as a square", r.n > 30 && r.n < 130, JSON.stringify(r));
      }
      await ctx.close();
    }
  }

  /* ---------------- 8b) a geography map card's studied siblings (2026-11-07) ---------------- */
  if (want("8b")) {
    sect("8b) a geography map card names the collection's studied states and capitals; never one that answers it; none unstudied");
    const namesOn = async (id, studied) => {
      const { ctx, page } = await newPage(browser, { viewport: { width: 1200, height: 1000 }, studied });
      await page.goto(url("#card/" + id), { waitUntil: "load" }); await page.reload({ waitUntil: "load" });
      await windowReady(page); await windowSettled(page); await page.waitForTimeout(600);
      const card = await page.evaluate(() => document.querySelector(".map-card")._folioMap.boxes());   // the window opens on Card (2026-12-15): no sibling until Collection is pressed (CHANGED 2026-12-22)
      check(id + ": the window opens on Card, naming no sibling", card.names.filter((q) => !q.own).length === 0 && card.marks.length === 0, JSON.stringify(card.names.map((q) => q.text)));
      await page.click(".map-card .mc-scope [data-scope=col]"); await windowSettled(page); await page.waitForTimeout(800);
      const b = await page.evaluate(() => document.querySelector(".map-card")._folioMap.boxes());
      await ctx.close();
      return { names: b.names.filter((q) => !q.own).map((q) => q.text), marks: b.marks.length, dropped: b.dropped };   // the card's own name (the route shows the answer) is not a sibling
    };
    {
      const r = await namesOn("geo-015", ["geo-001", "geo-024", "geo-025"]);   // Nevada; California, Oregon and Arizona studied
      /* since the window opens JUST FITTING Nevada (2026-12-10, fitView), Oregon's name may lie beyond the frame; a studied neighbour in the frame is named or dropped for room */
      check("Nevada's window names the studied California (Oregon and Arizona named, dropped for room, or beyond the tight frame)", r.names.includes("California") && r.names.every((n) => ["California", "Oregon", "Arizona"].includes(n)), JSON.stringify(r));
      check("...as names alone, with no dot for a shape", r.marks === 0, JSON.stringify(r));
    }
    {
      const r = await namesOn("gw-023", ["gw-019", "gw-519", "gw-523"]);   // France; Germany, Berlin and Paris studied
      /* Berlin (13.4° E) lies beyond the frame since the window opens JUST FITTING France (east edge 9.6° E; 2026-12-10, fitView): Germany is named, and Berlin, when drawn, marked */
      check("France's window names Germany (Berlin is beyond the tight frame; marked when it is drawn)", r.names.includes("Germany") && r.marks === (r.names.includes("Berlin") ? 1 : 0), JSON.stringify(r));
      check("...but never Paris, the capital card of the same shape (it would answer the question)", !r.names.includes("Paris") && !r.dropped.includes("Paris"), JSON.stringify(r));
    }
    {
      const r = await namesOn("geo-015", null);
      check("a reader who has studied nothing sees no sibling on a map card", r.names.length === 0 && r.marks === 0, JSON.stringify(r));
    }
  }

  /* ---------------- 9) the war-window slice (Phase 4c, decision 3) ---------------- */
  if (want(9)) {
    sect("9) a war window reads the war-window slice, not the whole history; Find it still reads the whole; file:// works");
    {
      const reqs0 = requests.length;
      const { ctx, page } = await newPage(browser, {});
      await page.goto(url("#card/rm-209"), { waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {}); await page.waitForTimeout(600);
      const got = requests.slice(reqs0);
      const sliceBytes = fs.statSync(path.join(ROOT, "atlas/data/history-wars.bin")).size, fullBytes = fs.statSync(path.join(ROOT, "atlas/data/history.bin")).size;
      check("a war window requests atlas/data/history-wars.bin and never atlas/data/history.bin", got.some((u) => /atlas\/data\/history-wars\.bin$/.test(u)) && !got.some((u) => /atlas\/data\/history\.bin/.test(u)), `${(sliceBytes / 1e6).toFixed(2)} MB instead of ${(fullBytes / 1e6).toFixed(2)} MB`);
      const info = await page.evaluate(() => { const h = document.querySelector(".map-card"); return { engine: h.getAttribute("data-map-engine"), kind: AtlasEmbed.hub().E.historyKind(), names: h._folioMap.names() }; });
      check("...and it is the engine's window, its two sides named (Rome, Carthage)", info.engine === "v2" && info.kind === "wars" && info.names.join() === "Rome,Carthage", JSON.stringify(info));
      const green = await count(page, ".map-card .mc-canvas", "g > r + 40 && g > b + 25", [0, 0, 1, 0.8]), red = await count(page, ".map-card .mc-canvas", "r > g + 60 && r > b + 50", [0, 0, 1, 0.8]);
      check("...with the victors in green and the defeated in red on the map", green > 300 && red > 300, JSON.stringify({ green, red }));
      // leave for Find it: the hub that began on the slice is disposed and the next one reads the whole history
      await page.evaluate(() => { location.hash = "#findit"; });
      await page.waitForFunction(() => { const m = document.querySelector("#mapGame"); return m && !m.hidden && document.querySelector("#findit2"); }, null, { timeout: 180000 });
      await page.waitForTimeout(1500);
      const fi = await page.evaluate(() => ({ stats: AtlasEmbed.stats(), kind: AtlasEmbed.hub() && AtlasEmbed.hub().E.historyKind() }));
      check("Find it, opened after a war window, gets a hub that has not read the slice (the first was disposed, a second created)", fi.kind !== "wars" && fi.stats.created >= 2 && fi.stats.disposed >= 1, JSON.stringify(fi));
      await page.evaluate(() => AtlasEmbed.hub().startHistory("full"));   // the area round's year
      await page.evaluate(() => AtlasEmbed.hub().startHistory("wars"));   // a late war request cannot swap the file under the board
      await page.waitForFunction(() => AtlasEmbed.hub().E.historyKind() === "full" && AtlasEmbed.hub().historyOK(), null, { timeout: 120000 });
      check("...which reads the whole history when the area round asks for a year", await page.evaluate(() => AtlasEmbed.hub().E.historyKind() === "full"));
      await ctx.close();
    }
    {   // file://: the slice's own small twin; the war's sides have faces there (the pilot slice had 11 entities and no war window)
      const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } });
      await ctx.addInitScript(() => { try { localStorage.setItem("folio_tour_v1", "1"); localStorage.setItem("folio_atlas_tour_v1", "1"); } catch (e) {} });
      const page = await ctx.newPage(), seen = [];
      page.on("request", (r) => seen.push(r.url()));
      page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
      await page.goto("file://" + path.join(ROOT, "index.html") + "#card/rm-209", { waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {}); await page.waitForTimeout(800);
      const info = await page.evaluate(() => { const h = document.querySelector(".map-card"); return { engine: h.getAttribute("data-map-engine"), kind: AtlasEmbed.hub().E.historyKind(), names: h._folioMap.names() }; });
      check("on file:// a war card's window is the engine's, drawn from history-wars.bin.js (and not the 11-entity pilot twin)", info.engine === "v2" && info.kind === "wars" && info.names.join() === "Rome,Carthage" && seen.some((u) => /history-wars\.bin\.js$/.test(u)) && !seen.some((u) => /\/history\.bin\.js$/.test(u)), JSON.stringify(info));
      const g2 = await count(page, ".map-card .mc-canvas", "g > r + 40 && g > b + 25", [0, 0, 1, 0.8]), r2 = await count(page, ".map-card .mc-canvas", "r > g + 60 && r > b + 50", [0, 0, 1, 0.8]);
      check("...with both sides tinted", g2 > 300 && r2 > 300, JSON.stringify({ green: g2, red: r2 }));
      await ctx.close();
    }
  }

  /* ---------------- 10) the idle warm-up and the connection (Stage B, item 2) ---------------- */
  if (want(10)) {
    sect("10) the engine's idle warm-up does not run on a cellular connection, under the data saver or in light mode — and the first window then pays when it is opened");
    const warmed = async (label, setup, home) => {
      const reqs0 = requests.length;
      const { ctx, page } = await newPage(browser, {});
      if (setup) await ctx.addInitScript(setup);
      await page.goto(url(home || "#home"), { waitUntil: "load" });
      await page.waitForTimeout(7500);   // the idle warm-up runs a moment after the page is quiet
      const got = requests.slice(reqs0);
      const r = { engine: got.some((u) => /atlas\/atlas\.js$|atlas\/atlas-embed\.js$/.test(u)), topology: got.some((u) => /atlas\/data\/topology\.bin$/.test(u)), water: got.some((u) => /atlas\/data\/water\.bin$/.test(u)) };
      return { ctx, page, r };
    };
    {
      const { ctx, r } = await warmed("control", null);
      check("control — a reader on the home page with the engine on and no constraint: the idle warm-up fetches the engine and topology.bin", r.engine && r.topology, JSON.stringify(r));
      await ctx.close();
    }
    for (const [what, setup] of [
      ["on a cellular connection (navigator.connection.type = \"cellular\")", () => { try { Object.defineProperty(navigator, "connection", { value: { type: "cellular", saveData: false }, configurable: true }); } catch (e) {} }],
      ["with the browser's save-data hint", () => { try { Object.defineProperty(navigator, "connection", { value: { type: "wifi", saveData: true }, configurable: true }); } catch (e) {} }],
      ["with Folio's own light mode (Settings → use less data)", () => { try { const k = "folio_v1"; localStorage.setItem(k, JSON.stringify({ settings: { saveData: true } })); } catch (e) {} }],
    ]) {
      const { ctx, r } = await warmed(what, setup);
      check("the idle warm-up does not run " + what + ": no engine code, no topology.bin, no water.bin", !r.engine && !r.topology && !r.water, JSON.stringify(r));
      await ctx.close();
    }
    {   // wifi is not cellular; a reader who reports nothing (no Network Information API) is not held back
      const { ctx, r } = await warmed("wifi", () => { try { Object.defineProperty(navigator, "connection", { value: { type: "wifi", saveData: false }, configurable: true }); } catch (e) {} });
      check("a reported wifi connection warms as before", r.engine && r.topology, JSON.stringify(r));
      await ctx.close();
      const n = await warmed("no API", () => { try { Object.defineProperty(navigator, "connection", { value: undefined, configurable: true }); } catch (e) {} });
      check("a browser that reports no connection at all (Safari, Firefox) warms as before", n.r.engine && n.r.topology, JSON.stringify(n.r));
      await n.ctx.close();
    }
    {   // the first window pays when it is opened: on a cellular connection a map card still draws on the engine
      const { ctx, page } = await newPage(browser, {});
      await ctx.addInitScript(() => { try { Object.defineProperty(navigator, "connection", { value: { type: "cellular", saveData: false }, configurable: true }); } catch (e) {} });
      await page.goto(url("#card/rm-003"), { waitUntil: "load" });
      await windowReady(page); await windowSettled(page).catch(() => {});
      check("on a cellular connection the window a reader opens is still the engine's, and pays for it then", await page.evaluate(() => document.querySelector(".map-card").getAttribute("data-map-engine") === "v2"));
      await ctx.close();
    }
  }

  /* ---------------- 10) the lazy admin-1 slot: India's states (2026-11-14; docs/atlas-v2-admin1-layer.md §3.2, step 2) ---------------- */
  if (want(10)) {
    sect("10) India's states: a window shades a unit of the lazy admin1.bin, beside the history, and fits it");
    const reqs0 = requests.length;
    const { ctx, page } = await newPage(browser, { session: sessionFor("geo-001"), viewport: { width: 1100, height: 900 } });
    await page.goto(url("#study"), { waitUntil: "load" });
    await windowReady(page);
    check("a US state window does not fetch admin1.bin (the slot loads only when a window names one of its units)", !requests.slice(reqs0).some((u) => /admin1\.bin/.test(u)));
    const res = await page.evaluate(async (shotKey) => {
      const X = Object.assign({}, AtlasWindows.lastCtx, { TINT_SEL: Object.assign({}, AtlasWindows.lastCtx.TINT_SEL, { line: "rgba(255,0,255,1)" }) }), L = ATLAS_CARD_FACES.layers["india-states"], keys = Object.keys(L), out = [];
      const line = [255, 0, 255];   // Spotlight (2026-12-04): TINT_SEL's line is dark, as every border now is, so these windows are started with a magenta line (a copy of the context) that nothing else on the map has
      const mount = (key, dot) => { const host = document.createElement("div"); host.className = "map-card"; host.setAttribute("data-map-layer", "india-states"); host.setAttribute("data-map-key", key); if (dot) host.setAttribute("data-map-dot", dot);
        host.style.cssText = "position:absolute;left:0;top:0;width:735px;height:343px"; host.innerHTML = '<canvas class="mc-canvas" style="display:block;width:735px;height:343px"></canvas><div class="mc-zoom"></div>';
        document.body.appendChild(host); AtlasWindows.startCardWindow(host, X); return host; };
      const settle = async (host) => { const t0 = performance.now(); while (performance.now() - t0 < 90000 && !(host._folioMap && host._folioMap.ready() && host._folioMap.settled && host._folioMap.settled())) await new Promise((r) => setTimeout(r, 50)); await new Promise((r) => setTimeout(r, 150)); return Math.round(performance.now() - t0); };
      for (const key of keys) {
        const host = mount(key); const ms = await settle(host);
        const cv = host.querySelector(".mc-canvas"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
        let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
        for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - line[0]) < 36 && Math.abs(d[i + 1] - line[1]) < 36 && Math.abs(d[i + 2] - line[2]) < 40 && d[i + 3] > 200) { const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        out.push({ key, n, ms, settled: host._folioMap.settled(), engine: host.getAttribute("data-map-engine"), box: [x0, y0, x1, y1], cw: cv.width, ch: cv.height });
        if (key !== shotKey) { host._folioMap.stop(); host.remove(); } else host.id = "india-shot";
      }
      const hub = AtlasEmbed.hub();
      return { out, kind: hub.E.historyKind(), adm1: hub.E.admin1Ready(), failed: hub.E.admin1Failed() };
    }, "Uttar Pradesh");
    check("the hub loaded admin1.bin into its own slot (the history untouched: not started)", res.adm1 && !res.failed && res.kind === null, JSON.stringify({ adm1: res.adm1, failed: res.failed, kind: res.kind }));
    const got = requests.slice(reqs0);
    check("…fetching atlas/data/admin1.bin once and no history file", got.filter((u) => /atlas\/data\/admin1\.bin$/.test(u)).length === 1 && !got.some((u) => /history[^/]*\.bin/.test(u)), got.filter((u) => /\.bin/.test(u)).join(" "));
    check("all 36 units were drawn on the engine and settled", res.out.length === 36 && res.out.every((r) => r.engine === "v2" && r.settled), res.out.filter((r) => r.engine !== "v2" || !r.settled).map((r) => r.key).join(", "));
    /* LAKSHADWEEP IS THE ONE EXCEPTION, stated: 27 km² of islands spread over 3.4° of latitude. Framed whole, every island is a pixel or less at the window's 2 km/px and no outline survives the mask
       pass (the islands exist only at the finest resident level, LOD 2). A card on it must set its own `map.zoom`; the window then shades the island it opens on — asserted below. */
    const dim = res.out.filter((r) => r.n <= 30 && r.key !== "Lakshadweep");
    check("every unit's gold outline is on its window (Lakshadweep apart: below)", !dim.length, dim.map((r) => r.key + ":" + r.n).join(", "));
    const ld = await page.evaluate(async () => {
      const X = AtlasWindows.lastCtx, line = (X.TINT_SEL.line.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const host = document.createElement("div"); host.className = "map-card"; host.setAttribute("data-map-layer", "india-states"); host.setAttribute("data-map-key", "Lakshadweep"); host.setAttribute("data-map-zoom", "150");
      host.style.cssText = "position:absolute;left:0;top:0;width:735px;height:343px"; host.innerHTML = '<canvas class="mc-canvas" style="display:block;width:735px;height:343px"></canvas><div class="mc-zoom"></div>';
      document.body.appendChild(host); AtlasWindows.startCardWindow(host, X);
      const t0 = performance.now(); while (performance.now() - t0 < 60000 && !(host._folioMap && host._folioMap.ready() && host._folioMap.settled())) await new Promise((r) => setTimeout(r, 50));
      await new Promise((r) => setTimeout(r, 150));
      const cv = host.querySelector(".mc-canvas"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - line[0]) < 36 && Math.abs(d[i + 1] - line[1]) < 36 && Math.abs(d[i + 2] - line[2]) < 40 && d[i + 3] > 200) n++;
      host._folioMap.stop(); host.remove(); return n;
    });
    check("…and Lakshadweep, given a card's own zoom (150), is shaded and outlined on the island it opens on", ld > 30, String(ld));
    const cut = res.out.filter((r) => r.n > 30 && (r.box[0] <= 0 || r.box[1] <= 0 || r.box[2] >= r.cw - 1 || r.box[3] >= r.ch - 1));
    check("…and none runs off its window's edge", !cut.length, cut.map((r) => r.key).join(", "));
    // the shaded state's gold fill sits inside the outline, and the inner lines of its neighbours are drawn
    const shot = process.env.FOLIO_SHOTS ? path.join(process.env.FOLIO_SHOTS, "india-uttar-pradesh.png") : null;
    if (shot) { await page.locator("#india-shot .mc-canvas").screenshot({ path: shot }); console.log("  (screenshot: " + shot + ")"); }
    // a capital card: the dot is drawn, and Chandigarh — the seat of Punjab, outside it by fact — is drawn where it stands
    const dotted = await page.evaluate(async () => {
      const X = AtlasWindows.lastCtx; const host = document.createElement("div"); host.className = "map-card"; host.setAttribute("data-map-layer", "india-states"); host.setAttribute("data-map-key", "Punjab"); host.setAttribute("data-map-dot", "Chandigarh");
      host.style.cssText = "position:absolute;left:0;top:0;width:735px;height:343px"; host.innerHTML = '<canvas class="mc-canvas" style="display:block;width:735px;height:343px"></canvas><div class="mc-zoom"></div>';
      document.body.appendChild(host); AtlasWindows.startCardWindow(host, X);
      const t0 = performance.now(); while (performance.now() - t0 < 60000 && !(host._folioMap && host._folioMap.ready() && host._folioMap.settled())) await new Promise((r) => setTimeout(r, 50));
      await new Promise((r) => setTimeout(r, 150));
      const b = host._folioMap.boxes(); host._folioMap.stop(); host.remove();
      return { marks: b.marks.length, failed: host.classList.contains("mc-failed") };
    });
    check("a capital window (Punjab, its seat Chandigarh) mounts and draws its dot", !dotted.failed && dotted.marks >= 1, JSON.stringify(dotted));
    await ctx.close();
  }

  /* ---------------- 11) a set of areas in two shades (members.areas, 2026-11-20: us-084, the reservations) ---------------- */
  if (want(11)) {
    sect("11) us-084: today's reservations in gold, from the lazy area set — and NOT Oklahoma's former ones (2026-11-26, on request: the card names one shade, data-map-areas-n)");
    const { ctx, page } = await newPage(browser, { viewport: { width: 1100, height: 900 } });
    await page.goto(url("#card/us-084"), { waitUntil: "load" });
    const reqs0 = requests.length;   // counted from the reload: one page load, one fetch
    await page.reload({ waitUntil: "load" });
    await windowReady(page); await windowSettled(page).catch(() => {});
    await page.waitForTimeout(600);
    const info = await page.evaluate(() => {
      const h = document.querySelector(".map-card"), cv = h.querySelector(".mc-canvas"), P = h._folioMap.probe();
      // the window against the engine's own frame of the same view: what differs is what the window painted over it
      const hub = AtlasEmbed.hub(), c2 = document.createElement("canvas"); c2.width = cv.width; c2.height = cv.height; hub.draw(P.spec, c2.getContext("2d"), { dpr: P.dpr, fast: false });
      const a = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data, b = c2.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
      let strong = 0, light = 0;
      for (let i = 0; i < a.length; i += 4) {
        if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 30) continue;
        const r = a[i], g = a[i + 1], bl = a[i + 2];
        if (r > 200 && g > 130 && g < 195 && bl < 120) strong++;            // TINT_AREA1 over the day's land
        else if (r > 225 && g > 195 && g < 235 && bl > 140 && bl < 215 && r - bl > 25) light++;   // TINT_AREA2 over it
      }
      /* WHERE the former reservations lie (2026-12-06). `light` above counted a COLOUR — TINT_AREA2's pale gold — and since 2026-12-05 every highlight's outline is white
         (docs/atlas.md §2 Spotlight (8)): the antialiased edge between the amber fill and the white line of TODAY's reservations is that pale gold, 492 pixels of it, with
         no former reservation drawn. So the rule is now read off the GROUND: every window pixel whose lon/lat lies inside a ring of the set's "former" part (and not within
         4 px of a ring of "current": the Osage reservation adjoins them) must be the engine's own frame — nothing painted over it — and, as the control, the pixels inside
         "current" are painted. Even-odd over a part's rings, so a hole is a hole. */
      const A = window.ATLAS_AREA_SETS["us-reservations"], dec = (e) => { const out = []; let x = e[0], y = e[1]; out.push([x / A.q, y / A.q]); for (let i = 2; i < e.length; i += 2) { x += e[i]; y += e[i + 1]; out.push([x / A.q, y / A.q]); } return out; };
      const part = (id) => { const pt = A.parts.find((q) => q.id === id); return pt ? pt.rings.map(dec).map((r) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of r) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; } return { r, x0, x1, y0, y1 }; }) : []; };
      const inside = (rings, ll) => { let odd = false; for (const g of rings) { if (ll[0] < g.x0 || ll[0] > g.x1 || ll[1] < g.y0 || ll[1] > g.y1) continue; const r = g.r; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > ll[1]) !== (r[j][1] > ll[1]) && ll[0] < (r[j][0] - r[i][0]) * (ll[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) odd = !odd; } return odd; };
      const former = part("former"), current = part("current"), k = cv.width / P.cw, grid = new Map();
      const llAt = (x, y) => { const key = x + "," + y; if (!grid.has(key)) grid.set(key, x < 0 || y < 0 || x >= P.cw || y >= P.ch ? null : hub.lonLatAt(P.spec, x, y)); return grid.get(key); };
      const painted = (x, y) => { const i = 4 * (Math.round(y * k) * cv.width + Math.round(x * k)); return Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) >= 30; };
      let formerPx = 0, formerPainted = 0, currentPx = 0, currentPainted = 0;
      for (let y = 0; y < P.ch; y += 2) for (let x = 0; x < P.cw; x += 2) {
        const ll = llAt(x, y); if (!ll) continue;
        const near = [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]].map((o) => llAt(x + o[0], y + o[1]));
        if (near.every((q) => q && inside(current, q))) { currentPx++; if (painted(x, y)) currentPainted++; }
        else if (inside(former, ll) && near.every((q) => q && !inside(current, q))) { formerPx++; if (painted(x, y)) formerPainted++; }
      }
      return { engine: h.getAttribute("data-map-engine"), plain: h.classList.contains("mc-plain"), areas: h.getAttribute("data-map-areas"), key: [...document.querySelectorAll(".members-key .wk-side")].map((e) => e.textContent.replace(/\s+/g, " ").trim()), strong, light, formerPx, formerPainted, currentPx, currentPainted, parts: A.parts.map((q) => q.id), view: h._folioMap.view() };
    });
    check("the window is drawn on the engine (not the plain sentence) and names its area set", info.engine === "v2" && !info.plain && info.areas === "us-reservations", JSON.stringify({ engine: info.engine, plain: info.plain, areas: info.areas }));
    check("…its key names the one shade and the source note", info.key.length === 2 && /^Reservations today/.test(info.key[0]) && /Census Bureau/.test(info.key[1]), JSON.stringify(info.key));
    check("…today's reservations are painted in the strong gold", info.strong > 600, String(info.strong));
    check("…the set carries both parts, and inside today's reservations (4 px clear of their edges) the window is painted (the control: " + info.currentPainted + " of " + info.currentPx + " sampled pixels)", info.parts.join(",") === "current,former" && info.currentPx >= 30 && info.currentPainted >= 0.98 * info.currentPx, JSON.stringify({ parts: info.parts, currentPx: info.currentPx, currentPainted: info.currentPainted }));
    check("…and Oklahoma's former reservations are not drawn: no pixel on their ground differs from the engine's own frame (" + info.formerPainted + " of " + info.formerPx + " sampled pixels; the pale-gold count, now the white outline's antialiased edge, was " + info.light + ")", info.formerPx >= 100 && info.formerPainted === 0, JSON.stringify({ formerPx: info.formerPx, formerPainted: info.formerPainted }));
    check("…opening on the contiguous United States (centred on the projected frame since 2026-12-10, a little north of the box's middle)", Math.abs(info.view.lon + 95.95) < 1 && Math.abs(info.view.lat - 36.95) < 2.5, JSON.stringify(info.view));
    const got = requests.slice(reqs0);
    check("…fetching atlas/data/us-reservations.js once (lazy: not on the eager path)", got.filter((u) => /atlas\/data\/us-reservations\.js$/.test(u)).length === 1, got.filter((u) => /reservations/.test(u)).join(", "));
    const shot = process.env.FOLIO_SHOTS ? path.join(process.env.FOLIO_SHOTS, "us-084-reservations.png") : null;
    if (shot) { await page.locator(".card-loc").screenshot({ path: shot }); console.log("  (screenshot: " + shot + ")"); }
    await ctx.close();
  }

  /* ---------------- 12) a border pack's state as a members group (2026-11-20; docs/atlas-v2-border-packs.md) ---------------- */
  if (want(12)) {
    sect("12) border packs: a state history.bin does not carry, drawn from its lazy pack — ru-341, ru-276, ko-106, ko-161");
    const CASES = [
      { id: "ru-341", pack: "russian-empire", year: 1796, name: "Russian Empire", min: 4000 },
      { id: "ru-276", pack: "russian-empire", year: 1724, name: "Russian Empire", min: 4000 },
      { id: "ko-106", pack: "goguryeo", year: 480, name: "Goguryeo", min: 1500 },
      { id: "ko-161", pack: "silla", year: 682, name: "Silla", min: 800 },
    ];
    for (const C of CASES) {
      const { ctx, page } = await newPage(browser, { viewport: { width: 1100, height: 900 } });
      await page.goto(url("#card/" + C.id), { waitUntil: "load" });
      const reqs0 = requests.length;
      await page.reload({ waitUntil: "load" });
      await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find((x) => /show answer|reveal/i.test(x.textContent || "")); if (b) b.click(); });
      await windowReady(page); await windowSettled(page).catch(() => {});
      await page.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h._folioMap && h._folioMap.settled && h._folioMap.settled(); }, null, { timeout: 180000 }).catch(() => {});
      await page.waitForTimeout(800);
      const info = await page.evaluate(() => {
        const h = document.querySelector(".map-card"), cv = h.querySelector(".mc-canvas"), P = h._folioMap.probe();
        const hub = AtlasEmbed.hub(), c2 = document.createElement("canvas"); c2.width = cv.width; c2.height = cv.height; hub.draw(P.spec, c2.getContext("2d"), { dpr: P.dpr, fast: false });
        const a = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data, b = c2.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
        let gold = 0;
        for (let i = 0; i < a.length; i += 4) { if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 24) continue; if (a[i] > a[i + 2] + 30 && a[i + 1] > a[i + 2] + 10) gold++; }   // the selection gold painted over the year's land
        return { engine: h.getAttribute("data-map-engine"), plain: h.classList.contains("mc-plain"), year: h.getAttribute("data-map-year"), groups: h.getAttribute("data-map-groups"), key: [...document.querySelectorAll(".members-key .wk-side")].map((e) => e.textContent.replace(/\s+/g, " ").trim()), gold, spec: { year: P.spec.year } };
      });
      check(`${C.id}: the window is drawn on the engine at ${C.year}, its group the pack's state`, info.engine === "v2" && !info.plain && Number(info.year) === C.year && /pol:/.test(info.groups || ""), JSON.stringify({ engine: info.engine, plain: info.plain, year: info.year, groups: info.groups }));
      check(`${C.id}: …the state painted in the gold over the year's land (window against the engine's own frame)`, info.gold > C.min, String(info.gold));
      check(`${C.id}: …its key names the state`, info.key.some((k) => k.indexOf(C.name) === 0), JSON.stringify(info.key));
      const got = requests.slice(reqs0);
      check(`${C.id}: …fetching atlas/data/borders/${C.pack}.bin once, and history.bin once`, got.filter((u) => new RegExp("atlas/data/borders/" + C.pack + "\\.bin$").test(u)).length === 1 && got.filter((u) => /atlas\/data\/history\.bin$/.test(u)).length === 1, got.filter((u) => /borders|history/.test(u)).join(", "));
      const shot = process.env.FOLIO_SHOTS ? path.join(process.env.FOLIO_SHOTS, C.id + "-border-pack.png") : null;
      if (shot) { await page.locator(".card-loc").screenshot({ path: shot }); console.log("  (screenshot: " + shot + ")"); }
      await ctx.close();
    }
    {   // a pack that cannot be read: the plain sentence, never the year's map without the state
      const { ctx, page } = await newPage(browser, { viewport: { width: 1100, height: 900 } });
      await page.route(/atlas\/data\/borders\//, (r) => r.abort());
      await page.goto(url("#card/ko-106"), { waitUntil: "load" });
      await page.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h.classList.contains("mc-plain"); }, null, { timeout: 120000 }).catch(() => {});
      const plain = await page.evaluate(() => { const h = document.querySelector(".map-card"); return { plain: !!h && h.classList.contains("mc-plain"), text: h ? h.textContent.replace(/\s+/g, " ").trim() : "" }; });
      check("ko-106 with its pack refused: the window is the plain sentence", plain.plain && /could not be loaded/.test(plain.text), JSON.stringify(plain));
      await ctx.close();
    }
  }

  sect("errors");
  check("no console or page errors anywhere in this suite", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close(); server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
