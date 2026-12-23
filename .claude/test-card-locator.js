#!/usr/bin/env node
/* A LOCATOR SHOWS THE REST OF ITS COLLECTION, AND THE WORLD AROUND IT (Aug 2026, on request).

   "History cards with an atlas locator should also show the collection's other card locations as smaller
   red dots, plus state capitals, million-plus cities, and rivers." Four layers, paid for two different
   ways, and what is asserted here is the PAYMENT as much as the drawing:

   · **THE SIBLING DOTS ARE FREE AND UNCONDITIONAL** — every locator is in `data.js`, which every visitor
     downloads before flipping a card. This is the half the request is really about.
   · **THE CITIES AND RIVERS ARE THE `atlas` BUNDLE, WARMED AT IDLE.** The card must paint WITHOUT them
     and fill in afterwards; a build that awaited them would put ~600 KB behind every history card with a
     map and nothing on screen would say so. Both halves are asserted, because a regression either way
     looks like a map that simply has less on it.

   The pixel counts are the honest test here: the marks are drawn on a canvas, so there is no element to
   query, and "the reds are there" and "the card's own gold is still the biggest mark" are exactly the two
   things a reader would notice going wrong.

   THE RIVERS ARE NOW THE ATLAS'S WHOLE SET, UNLABELLED (Aug 2026, on request: "the same Rivers
   displayed on the Atlas should also be displayed in Atlas windows in cards (only without their
   labels)"). For a fortnight a river was drawn only where the collection taught one, and this file
   asserted the other half of that rule — that a collection with no river card got no river at all. It
   asserts the replacement instead, in two directions, because a regression either way draws a perfectly
   good map: the water-coloured pixels must GROW when the bundle lands, and the dark ink must not, since
   a thousand river names arriving with them is exactly what was asked to be left out.
   Natural Earth **labels a river in the language of the country it runs through**: the Tiber is in there
   as `Tevere`, the Danube also as `Donau`, the Yangtze also as `Chang Jiang`. That is still why
   `locatorSiblings` maps a card's answer term AND its glossary aliases back to the name the collection
   teaches — a river card's own river takes the answer's gold and is named after the reveal, and `Tevere`
   on the paired glossary term is what finds it.

       node .claude/test-card-locator.js

   PHASE 5: the windows are the engine's only (atlas/atlas-windows.js); this file serves the site over http (the engine needs fetch() and a Worker) through test-window-env.js. The rows that asserted the earlier
   window's own MECHANISM are DELETED, each with its engine twin named where it stood: its idle-fetched CITIES / RIVERS globals, the hi-res river and coast tables and the pixel delta of emptying them.

   Re-run after touching `locatorSiblings` / `cardCollectionRoot` / `cardLocatorHTML` / the sibling marks in
   atlas/atlas-windows.js / `uCacheBust` / `CMAP_ANCHOR`. Not part of the site. */
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const WE = require("./test-window-env.js");
let base = "";   // the repo served over http by WE.serve (set in main)
/* WHAT COUNTS AS WATER, and why it is not the ocean's colour any more.
   Both counters used to ask for the map's OCEAN colour (`b>200, b-r>40, g>180`), because a river was
   stroked in exactly that — water continuous with the sea. Since Sep 2026 it is not: a river is drawn in
   its own saturated blue by day (`riverInk`), on a report that rivers were nearly invisible on the light
   paper, where they measured 1.03:1 against the land they cross. The old predicate therefore stopped
   counting rivers at all, and section 4's "the map really draws it" — which measures the hi-res layer BY
   TAKING IT AWAY — collapsed from a delta of ~1,100 pixels to ~110 and failed. Nothing was wrong with the
   map: the check had quietly stopped measuring its subject, which is the one way a pixel test lies.
   Blue-DOMINANT rather than any particular blue, so it covers the ocean, both river inks and their
   antialiased edges, and still excludes the grey land, the coast ink and the selection gold. */
/* It is INJECTED rather than written into each counter, because both counters are serialized into the
   page and a second copy of a predicate is the thing that goes stale — which is exactly what happened
   to the ocean-colour test above. `addInitScript` survives the reloads these sections do. */
const IS_WATER = "window.isWater = (d, i) => d[i + 2] - d[i] > 25 && d[i + 2] > 120;";
let pass = 0, fail = 0;
const check = (n, ok, x) => { if (ok) { pass++; console.log("ok    " + n + (x ? "  " + x : "")); } else { fail++; console.log("FAIL  " + n + "  " + (x || "")); } };
(async () => {
  const server = await WE.serve(require("path").join(__dirname, ".."));
  base = server.base;
  const browser = await WE.launch(chromium, { executablePath: process.env.FOLIO_CHROMIUM });
  const errs = [], asked = [];
  const page = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
  await page.addInitScript(IS_WATER);
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });
  page.on("request", (r) => asked.push(r.url()));
  /* THE SIBLINGS ARE THE STUDIED ONES (Sep 2026, on request: "the only locations displayed on the map
     should be ones from cards that the user has already studied, so that the map fills up the more they
     study a collection"). So this reader has a record on a dozen of Ancient Greece's placed cards — the
     Cretan palaces, Akrotiri, Mycenae, Tiryns, Thebes, Olympia, Delphi — and it is those that the red
     marks and their names below are counted from. Section 2's reader has studied nothing, and asserts
     the other half: a map with no studied sibling on it. */
  await page.addInitScript(() => {
    const rec = { due: Date.now() + 9e8, ivl: 9, ease: 2.5, status: "review", reps: 2, first: "2026-08-01" };
    const cards = { "gr-001": rec };
    ["gr-004", "gr-008", "gr-011", "gr-012", "gr-013", "gr-042", "gr-049", "gr-058", "gr-067", "gr-069", "gr-163", "gr-164", "gr-189", "gr-119"].forEach((id) => { cards[id] = rec; });
    localStorage.setItem("folio_v1", JSON.stringify({
      active: ["cotd:added"], cotd: ["gr-002"],
      cards: cards,
      settings: { newPerDay: 5 },
    }));
  });
  await page.goto(base + "#home", { waitUntil: "load" });
  await page.reload({ waitUntil: "load" });
  /* each step waits for what it clicks, then the same beat as before (2026-12-06): on a loaded machine — this suite beside another, a software rasteriser — the
     fixed 1.6 s / 1.2 s / 0.9 s ran out before the row or the Reveal button existed, the click was skipped in silence and every check below read a card that was
     never turned ("the card carries a locator globe {there:false}", then a null canvas). Nothing about the page is asserted differently. */
  await page.waitForSelector('[data-review="cotd:added"]', { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1600);
  await page.evaluate(() => { const r = document.querySelector('[data-review="cotd:added"]'); if (r) r.click(); });
  await page.waitForSelector("#reveal-btn", { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1200);
  await page.evaluate(() => { const r = document.querySelector("#reveal-btn"); if (r) r.click(); });
  await page.waitForSelector(".map-card.map-loc", { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(900);

  const l = await page.evaluate(() => {
    const h = document.querySelector(".map-card.map-loc");
    return h ? { there: true, card: h.getAttribute("data-map-card"), at: h.getAttribute("data-map-at") } : { there: false };
  });
  check("the card carries a locator globe", l.there && l.card === "gr-002", JSON.stringify(l));

  // the world bundle loads first and the card is READABLE before the atlas arrives
  await page.waitForTimeout(2500);
  const early = asked.filter((u) => /\/atlas|\/cities\.js|\/rivers\.js/.test(u)).length;
  const drew = await page.evaluate(() => {
    const cv = document.querySelector(".map-card.map-loc .mc-canvas");
    if (!cv) return null;
    const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let ink = 0, water = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 0) ink++;
      if (isWater(d, i)) water++;
    }
    return { painted: ink > 10, w: cv.width, water: water };
  });
  check("...which paints without waiting for the atlas", !!drew && drew.painted, JSON.stringify({ painted: drew && drew.painted, w: drew && drew.w }));


  /* DELETED (Phase 5): "the cities and rivers arrive at idle" and "...fetched, not bundled into the eager path" read the earlier window's `CITIES` / `RIVERS` globals. The engine's twin is test-atlas-embed.js
     section 3 (the engine and topology.bin arrive only on a card with a window) and test-deck-lazy.js; what is asserted here instead is that the retired city layer is not fetched at all. */
  await page.waitForTimeout(9000);
  check("the retired city layer and shape bundles are not fetched", !asked.some((u) => /\/cities\.js|\/coast\/|\/world\.js|\/lakes\.js/.test(u)), asked.filter((u) => /cities|coast|world\.js|lakes/.test(u)).join(","));


  /* CHANGED 2026-12-22: a window opens on "Card", the card's own places alone (the scope switch, 2026-12-13, Card always the default since 2026-12-15, on request; docs/atlas-v2-card-windows.md):
       the collection's places are the "Collection" button's, so the suite presses it, as a reader does. On Card first: none of the studied places is marked. */
  const dotsNow = () => page.evaluate(() => document.querySelector(".map-card.map-loc")._folioMap.boxes().marks.length);
  const cardDots = await dotsNow();
  await page.click(".map-card.map-loc .mc-scope [data-scope=col]");
  await page.waitForTimeout(2500);
  const colDots = await dotsNow();
  check("the window opens on the card's own place, and Collection adds the studied ones", colDots >= cardDots + 5, cardDots + " marks → " + colDots);

  // the sibling dots: count the red pixels the collection's other 54 places put on the globe
  const red = await page.evaluate(() => {
    const cv = document.querySelector(".map-card.map-loc .mc-canvas");
    const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (r > 150 && r - g > 60 && r - b > 60) n++;      // the sibling red, and nothing else on this map
    }
    return n;
  });
  check("the collection's other places are on the map, in red", red > 60, "red px " + red);

  /* …and the card's own mark is still there in the answer's gold. `gr-002` is a REGION, and since Sep 2026
     a region is clipped to the land: the Cyclades' dashed edge lies at sea and is trimmed away, so what is
     left of the mark is the TINT over each island — the selection gold at 24% over the land colour, which
     is warm where the land is grey and the sea is blue. So the count is of warm pixels: red well above
     blue, and not the sibling red, whose green is low. */
  const gold = await page.evaluate(() => {
    const cv = document.querySelector(".map-card.map-loc .mc-canvas");
    const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] > 180 && d[i] - d[i + 2] > 30) n++;
    return n;
  });
  check("...with the card's own place still marked in the answer's gold", gold > 30, "gold/tint px " + gold);

  /* THE SIBLING DOTS ARE NAMED (Aug 2026, on a bug report: "the other dots don't have their labels").
     A pixel proxy, and deliberately a loose one: the labels are canvas text, so there is no element to
     query, and what a regression would look like is the map keeping its dots and losing its words. The
     card's own label — one line of 13px — cannot reach this on its own; a run with the siblings named
     measures about 400 dark pixels against roughly a third of that for the answer alone. */
  const inked = await page.evaluate(() => {
    const cv = document.querySelector(".map-card.map-loc .mc-canvas");
    const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] < 90 && d[i + 1] < 90 && d[i + 2] < 90 && d[i + 3] > 200) n++;
    return n;
  });
  check("...and named, not left as bare dots", inked > 250, "ink px " + inked);

  check("no console or page errors", errs.length === 0, errs.join(" | ").slice(0, 300));

  /* ============================================================
     2. A PLACE WITH EXTENT IS DRAWN WITH ITS EXTENT (Aug 2026, on request)
     ============================================================
     "For river cards like 'Tiber' ensure it is displayed on the map as an actual river and not just a
     dot. Same goes for mountain ranges like the Apennines … Also regions … Battle locations should be
     identified by a crossed swords icon instead of the red dot."

     Every one of these fails SILENTLY: a river card that has quietly gone back to a dot draws a perfectly
     good map, and so does a range whose triangles have stopped. The marks are on a canvas, so what is
     measured is the SHAPE OF THE INK — a dot is a blob about 11px across and a river, a spine and a
     region are none of them that. The two cards are opened in one browser page each, which is the same
     cost as section 1 and the only way to reach a card's back. */
  const markOf = async (pg, sel) => pg.evaluate((s) => {
    // a locator that asks (gc-802, Oct 2026) draws its window on the FRONT as `.map-front` and none on the back
    const cv = document.querySelector(".map-card.map-loc .mc-canvas, .map-card.map-front .mc-canvas");
    const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let gold = 0, gx0 = 1e9, gx1 = -1e9, gy0 = 1e9, gy1 = -1e9, dark = 0, dx0 = 1e9, dx1 = -1e9;
    for (let i = 0; i < d.length; i += 4) {
      const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (r > 210 && g > 140 && g < 215 && b < 110) { gold++; if (x < gx0) gx0 = x; if (x > gx1) gx1 = x; if (y < gy0) gy0 = y; if (y > gy1) gy1 = y; }
      if (r < 90 && g < 90 && b < 90 && d[i + 3] > 200) { dark++; if (x < dx0) dx0 = x; if (x > dx1) dx1 = x; }
    }
    return { gold: gold, gw: gx1 - gx0, gh: gy1 - gy0, dark: dark, dw: dx1 - dx0, dpr: cv.width / cv.getBoundingClientRect().width };
  }, sel);

  const openCard = async (cid) => {
    const pg = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
    await pg.addInitScript(IS_WATER);
    pg.on("pageerror", (e) => errs.push(cid + ": " + e.message));
    pg.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(cid + ": " + t); });
    await pg.addInitScript((id) => {
      localStorage.setItem("folio_v1", JSON.stringify({ active: ["cotd:added"], cotd: [id], cards: {}, settings: { marker: false } }));
    }, cid);
    await pg.goto(base + "#home", { waitUntil: "load" });
    await pg.reload({ waitUntil: "load" });
    await pg.waitForTimeout(1600);
    await pg.evaluate(() => { const r = document.querySelector('[data-review="cotd:added"]'); if (r) r.click(); });
    await pg.waitForTimeout(1200);
    await pg.evaluate(() => { const r = document.querySelector("#reveal-btn"); if (r) r.click(); });
    await pg.waitForTimeout(9000);   // the atlas warm has to land: the river IS the atlas bundle
    return pg;
  };

  // An unregistered summit with no "Mount" in its name still gets the peak mark.
  const peak = await openCard("gw-918");
  const marks = await peak.evaluate(() => Array.from(document.querySelectorAll(".map-card"))
    .flatMap(el => el._folioMap?.boxes().marks.map(m => m.kind) || []));
  check("the Matterhorn has a triangular summit marker", marks.includes("peak"), marks.join(", "));
  await peak.close();

  // ---- a river card: the Tiber, drawn as a river ----
  const riv = await openCard("rm-003");
  const rm = await markOf(riv, "");
  /* The card's own river takes the answer's gold, so the gold ink is a LINE — and "a line" is two facts,
     both needed. It is LONG: the mark's longer side runs many times the 11px dot it replaced. And it is
     THIN: a line leaves most of its own bounding box empty, where a dot fills about four fifths of one,
     so the fill ratio is what tells them apart and a length test alone would pass a dot beside a label.
     Measured on the Tiber, which runs north-south: 126 gold pixels in a 20×89 box, a fill of 0.07. */
  const rmLong = Math.max(rm.gw, rm.gh), rmFill = rm.gold / Math.max(1, rm.gw * rm.gh);
  check("a river card draws its river, not a dot", rm.gold > 80 && rmLong > 40 * rm.dpr && rmFill < 0.35,
    JSON.stringify({ gold: rm.gold, box: rm.gw + "×" + rm.gh, fill: +rmFill.toFixed(3), dpr: rm.dpr }));
  await riv.close();

  /* …AND ONE THAT FINDS ITS RIVER ONLY THROUGH `locator.rivers` (Oct 2026): the Yellow River is `Huang` in
     rivers.js, a name no glossary alias may carry, so without the field this card silently draws a dot.
     Measured: 627 gold pixels in a 151×57 box, a fill of 0.07. */
  const yr = await openCard("gc-802");
  const ym = await markOf(yr, "");
  const ymLong = Math.max(ym.gw, ym.gh), ymFill = ym.gold / Math.max(1, ym.gw * ym.gh);
  check("...and a river named only by its locator's `rivers` is traced too", ym.gold > 80 && ymLong > 40 * ym.dpr && ymFill < 0.35,
    JSON.stringify({ gold: ym.gold, box: ym.gw + "×" + ym.gh, fill: +ymFill.toFixed(3), dpr: ym.dpr }));
  await yr.close();

  // ---- a range card: the Apennines, drawn as a chain of mountains ----
  const rng = await openCard("rm-002");
  const am = await markOf(rng, "");
  /* The triangles are dark ink walked down 1,200 km of Italy, so the dark ink spans most of the window's
     width — where a dot card's dark ink is one short label. And a range draws NO gold at all: no dot, and
     its name is set in the map's own ink like every other label. */
  check("a range card draws mountains along its spine", am.dark > 300 && am.dw > 120 * am.dpr,
    JSON.stringify({ dark: am.dark, spread: am.dw, dpr: am.dpr }));
  check("...and no gold dot with them", am.gold < 60, "gold px " + am.gold);
  /* …AND THE ONLY RED IS ROME: this reader has studied nothing, so none of the collection's EARNED places
     is on the map (Sep 2026, on request) — but the collection's home city is drawn whether or not any card
     has taught it (Sep 2026, on request: "Rome should always be visible in the Roman collection, with a
     slightly larger red square as icon"). The two rules pull against each other and the measure is the
     SHAPE of the red: one compact square, ~9px a side, and not the scattered dots of section 1's studied
     reader (292 px spread across the Aegean). A regression either way is visible here — a red mark with a
     wide bounding box is the old map back, and no red at all is the home city gone. */
  /* CHANGED 2026-12-22: read on Etruria (rm-023), a Roman card with no further places of its own. The Apennines (rm-002) now carry seven in `locator.also` (Rome, Cannae, Amatrice …, the
     "places in the chain's history" its legend names), red dots that are the card's own and no earned place; there it is asserted that nothing but those is named. Read under Card AND
     under Collection, which is where an earned place would be (the scope switch, 2026-12-13). */
  const names02 = await rng.evaluate(() => { const c = window.CARD_DATA.find((q) => q.id === "rm-002"), F = document.querySelector(".map-card.map-loc")._folioMap; return { names: F.boxes().names.map((q) => q.text), own: [c.locator.name].concat((c.locator.also || []).map((a) => a.name)) }; });
  check("the range's window names its own places and no other", names02.names.length > 1 && names02.names.every((n) => names02.own.includes(n)), JSON.stringify(names02));
  const etr = await openCard("rm-023");
  const redMark = () => etr.evaluate(() => {
    const cv = document.querySelector(".map-card.map-loc .mc-canvas");
    const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    let n = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (r > 150 && r - g > 60 && r - b > 60) { n++; const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    return { n: n, w: x1 - x0, h: y1 - y0, dpr: cv.width / cv.getBoundingClientRect().width };
  });
  for (const scope of ["Card", "Collection"]) {
    if (scope === "Collection") { await etr.click(".map-card.map-loc .mc-scope [data-scope=col]"); await etr.waitForTimeout(2500); }
    const rmRed = await redMark();
    check(scope + ": a reader who has studied nothing sees none of the collection's EARNED places",
      rmRed.w < 16 * rmRed.dpr && rmRed.h < 16 * rmRed.dpr, JSON.stringify(rmRed));
    check(scope + ": ...but the collection's home city is always on the map, as a square",
      rmRed.n > 30 && rmRed.n < 130, JSON.stringify(rmRed));
  }
  await etr.close();

  await rng.close();

  /* SECTIONS 3, 4 AND 5 ARE DELETED (Phase 5). They measured the earlier window's mechanism by taking its tables away (`window.RIVERS = []`, `window.HIRES_RIVER = {}`, `window.CITIES = [...]`,
     `window.HIRES_COAST = {}`) and by reading its hi-res river table; none of those globals exists. Where each went:
       · "the collection's map draws the Atlas's rivers" and "...and not one of them is named"  → test-atlas-windows.js section 5 (the engine's own rivers at the Atlas's density: river-colour pixels in the Texas
         card, the Tiber, the Apennines, Russia) and section 7 (no label layer in a window: labelsPlaced 0);
       · the four rows on the Italian hi-res river file (>= 40 rivers, > 40 points a river, every superseded name in rivers.js, no river drawn over itself) → section 7a, the same four properties read in Node;
       · "...and the map really draws it" and the Russia hi-res coast rows (warm, fetched at idle, drawn on the opening view) → section 7b (a fine level whose tolerance is within half a pixel, settled, rivers drawn,
         no coast/*.js fetched);
       · "a modern city puts nothing on the map" planted a row in the earlier window's CITIES; the engine has no city layer at all, so the row would be vacuous (section 7b asserts no names in a window). */

  check("no console or page errors on the extent cards", errs.length === 0, errs.join(" | ").slice(0, 300));

  await browser.close(); server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
