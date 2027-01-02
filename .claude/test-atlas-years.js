/* test-atlas-years.js — places by year and battles in their year on the Atlas PAGE (Atlas v2, 2026-12-05; docs/atlas-v2-design.md §7
   "Places by year, battles in their year").

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-years.js
     FOLIO_CHROMIUM=/path/to/chrome

   THE RULES. (A) A place whose registry row carries `years` (places.js: generated from the item's Wikidata dates by build-places.js, with the
   sourced overrides of place-years.json) is not marked, not named, not a stack member, not tappable and not in the hidden keyboard list in a
   past year outside them; a city that is not there has no stack; a present-day year shows every point place as today. (B) A battle is
   marked in its own year only — the years of the battle card's timeline (card-places.js `battles`) — as the LARGE saltire (12 px
   half-extent at Text size Medium ×1, 10 on a phone) with the card's answer in bold beside it, right or left, laid before every other name.

   WHAT IT PROVES, in the Full Atlas (nothing studied, so every mark is a card's):
     1  DATA — places.js carries a years entry for Amritsar, Saint Petersburg and Rome (Rome's flagged traditional), and card-places.js a
        battle table whose every row resolves;
     2  YEAR 100 — Amritsar and Saint Petersburg are not marked (no mark of the city, no stack of it, no name, no key), the Golden Temple
        (1589) is not marked, and Rome is; in the present year all three are;
     3  A BATTLE — picked from the data (the first one-year battle of the table at a site, with no other battle at its place) — is, in its
        year: one mark of class battle, a saltire, at the large size (and at least 2.5 times an ordinary site's glyph), with a hit area of at
        least 32 px; its name the card's answer in the bold `battle` style, vertically centred right or left of the mark and 3 px off it; it
        is tappable, is in the hidden keyboard list as a Battle, and a click on it opens the place's popup with the card's row; with the
        Legend's Places switch off it is gone. The year before and the year after: no battle mark and no battle name anywhere in the view;
     4  no registry battle row is marked in a year that is not its own (every mark of class battle in a view is a year's battle);
     5  A PHONE (390 px): the same battle in its year is the saltire at the phone's size (10 px × the text scale), and its name, when drawn,
        stands right or left of it;
     6  THE PERSONAL ATLAS with nothing studied shows no battle (a battle is the reader's only when its card is).
   Re-run after touching the worker's study pass (`rowAlive`, the battles block, the stacks' city check), study.js `alive` / `battleMarks` /
   `battleHalf`, build-places.js `placeYears`, build-card-places.js `battlesOf`, or atlas.js `placeOf` / the saltire's size in `drawMarks`. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".bin": "application/octet-stream" };
const PORT = 5683;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  — " + extra : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const A = (page, fn, arg) => page.evaluate(`(() => { const c = document.querySelector(".atlas2").__atlas2; return (${fn.toString()})(c, ${JSON.stringify(arg === undefined ? null : arg)}); })()`);
const errors = [];

/* the data, read as the browser reads it */
const w = {}; for (const f of ["places.js", "card-places.js", "gazetteer.js"]) new Function("window", fs.readFileSync(path.join(ROOT, "atlas", "data", f), "utf8"))(w);   // eslint-disable-line no-new-func
const P = w.ATLAS_PLACES, CP = w.ATLAS_CARD_PLACES, G = w.ATLAS_GAZETTEER;
const pcol = (c) => P.cols.indexOf(c), gcol = (c) => G.cols.indexOf(c);
const prow = new Map(P.rows.map((r) => [r[0], { id: r[0], name: r[1], kind: r[2], sub: r[pcol("sub")] || "", at: r[pcol("at")], years: r[pcol("years")] || null }]));
const gazByName = (n) => { const r = G.rows.find((x) => x[1] === n && /^city:/.test(x[0])); return r ? { id: r[0], name: r[1], at: r[gcol("at")] } : null; };
const AMRITSAR = gazByName("Amritsar"), PETERSBURG = gazByName("Saint Petersburg"), ROME = gazByName("Rome");
const TEMPLE = [...prow.values()].find((r) => r.name === "Golden Temple");
/* THE SECOND SOURCES (2026-12-06): a place Wikidata dates no beginning of, whose start is its own card's founding row (code c), Wikidata's
   construction or earliest written record (b, s, w) or Pleiades' minDate (p) — picked from the data: a site or a town of places.js that is
   no battle, begins in a year the rail reaches and has no end, the well-known ones first */
const HOW = P.how || {}, linkedIds = new Set(CP.ids);
const secondPick = (codes) => { const c = [...prow.values()].filter((r) => codes.includes(HOW[r.id]) && linkedIds.has(r.id) && r.sub !== "battle" && r.years && r.years[0] != null && r.years[1] == null && r.years[0] > -3000 && r.years[0] <= 1900 && r.years[0] !== 1); const want = ["Timbuktu", "Elmina", "Great Zimbabwe", "Persepolis", "Tikal", "Abomey", "Murom"]; return c.find((r) => want.includes(r.name)) || c[0] || null; };
const SECOND_CARD = secondPick(["c"]), SECOND_ATT = secondPick(["p", "w"]);
const battles = (CP.battles || []).map((b) => ({ card: b[0], place: CP.ids[b[1]], y0: b[2], y1: b[3], name: b[4] }));
const PICK = battles.find((b) => b.y0 === b.y1 && prow.has(b.place) && prow.get(b.place).kind === "site" && prow.get(b.place).sub !== "battle" && battles.filter((o) => o.place === b.place).length === 1);

async function open(browser, phone) {
  const ctx = await browser.newContext(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(`localStorage.setItem("folio_tour_v1","1");localStorage.setItem("folio_atlas_tour_v1","1");`);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/#map`, { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.waterSettled() && c.labelsReady() && c.study.ready(); }, null, { timeout: 120000 });
  await A(page, (c) => { c.study.setMode("full"); c.ensureHistory(); });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.historyStarted() && c.historyReady(); }, null, { timeout: 180000 });
  return { ctx, page };
}
async function view(page, year, at, kmpp) {
  await A(page, (c, v) => { c.setYear(v.year); c.setView(v.at[0], v.at[1], v.kmpp); }, { year, at, kmpp });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.tilesSettled() && c.waterSettled() && c.historySettled(); }, null, { timeout: 120000 }).catch(() => {});
  /* 2026-12-22: laid out AND drawn — `liveMarks` is what the last frame painted, and on CI's software GL a frame can come later than the fixed 350 ms this waited. Read until three in a row agree. */
  let was = "", same = 0;
  for (let i = 0; i < 25 && same < 2; i++) {
    await page.evaluate(() => document.querySelector(".atlas2").__atlas2.layoutNow()); await page.evaluate(() => { document.querySelector(".atlas2").__atlas2.invalidate(); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }); await sleep(250);
    const now = await A(page, (c) => c.year() + "|" + c.study.liveMarks().map((m) => m.id).sort().join() + "|" + c.labels().filter((p) => p.text).map((p) => p.id).sort().join());
    same = now === was ? same + 1 : 0; was = now;
  }
  return A(page, (c) => ({
    year: c.year(), scale: c.labelScale(),
    marks: c.study.liveMarks(),
    labels: c.labels().filter((p) => p.text).map((p) => ({ id: p.id, text: p.text, style: p.style, box: p.box, st: p.st || 0, study: !!p.study })),
    keys: [...document.querySelectorAll(".atlas2-keys button[data-id]")].map((b) => ({ id: b.getAttribute("data-id"), text: b.textContent })),
  }));
}
const cityShown = (s, city) => s.marks.some((m) => m.id === city.id || m.city === city.id) || s.labels.some((l) => l.id === city.id || l.text === city.name);
const PRESENT = new Date().getUTCFullYear();

(async () => {
  console.log("\n\x1b[1m1  the data\x1b[0m");
  const side = P.years || {};
  check("places.js carries the years of Amritsar, Saint Petersburg and Rome in its side table", !!(AMRITSAR && PETERSBURG && ROME && side[AMRITSAR.id] && side[PETERSBURG.id] && side[ROME.id]), JSON.stringify({ amritsar: AMRITSAR && side[AMRITSAR.id], petersburg: PETERSBURG && side[PETERSBURG.id], rome: ROME && side[ROME.id] }));
  check("Amritsar and Saint Petersburg begin after 100 CE, Rome before it", side[AMRITSAR.id][0] > 100 && side[PETERSBURG.id][0] > 100 && side[ROME.id][0] < 100);
  check("Rome's start is flagged a traditional founding date", (P.tradition || []).includes(ROME.id));
  check("the Golden Temple's row carries its years", !!(TEMPLE && TEMPLE.years && TEMPLE.years[0] > 100), TEMPLE ? JSON.stringify(TEMPLE.years) : "no row");
  check("card-places.js carries the battle table and every row resolves to a registry place", battles.length > 0 && battles.every((b) => typeof b.place === "string" && Number.isInteger(b.y0) && b.y0 <= b.y1 && b.name), battles.length + " battles");
  check("a battle to test was found in the data", !!PICK, PICK ? `${PICK.card} ${PICK.name}, ${PICK.y0}, at ${prow.get(PICK.place).name}` : "");
  if (!AMRITSAR || !PETERSBURG || !ROME || !PICK) { console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(1); }
  const BAT = prow.get(PICK.place);

  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(Object.assign({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }, LAUNCH));
  try {
    const { ctx, page } = await open(browser, false);
    console.log("\n\x1b[1m2  the year 100 and today, Full Atlas\x1b[0m");
    let s = await view(page, 100, AMRITSAR.at, 1);
    check("100 CE: the rail is on the year", s.year === 100, String(s.year));
    check("100 CE: Amritsar is not marked, not named, not a stack", !cityShown(s, AMRITSAR), JSON.stringify(s.marks.filter((m) => m.city === AMRITSAR.id || m.id === AMRITSAR.id)));
    check("100 CE: the Golden Temple is not marked and not named", !s.marks.some((m) => m.id === TEMPLE.id || (m.members || []).includes(TEMPLE.id)) && !s.labels.some((l) => l.id === TEMPLE.id));
    check("100 CE: neither is in the hidden keyboard list", !s.keys.some((k) => k.id === AMRITSAR.id || k.id === TEMPLE.id || /Amritsar|Golden Temple/.test(k.text)));
    s = await view(page, 100, PETERSBURG.at, 1);
    check("100 CE: Saint Petersburg is not marked, not named, not a stack", !cityShown(s, PETERSBURG));
    s = await view(page, 100, ROME.at, 2);
    check("100 CE: Rome is marked", cityShown(s, ROME), s.marks.filter((m) => m.city === ROME.id).map((m) => m.id + " (" + m.count + ")").join(", "));
    for (const [city, km] of [[AMRITSAR, 1], [PETERSBURG, 1], [ROME, 2]]) { s = await view(page, PRESENT, city.at, km); check(`${PRESENT}: ${city.name} is marked`, cityShown(s, city)); }
    s = await view(page, PRESENT, AMRITSAR.at, 1);
    check(`${PRESENT}: the Golden Temple is marked (itself or in Amritsar's stack)`, s.marks.some((m) => m.id === TEMPLE.id || (m.members || []).includes(TEMPLE.id)));

    console.log("\n\x1b[1m2b  a start from a second source\x1b[0m");
    check("places.js codes every start that is not Wikidata's inception, and lists the attested ones", Object.keys(HOW).length > 0 && (P.attested || []).every((id) => /^[wp]$/.test(HOW[id])), Object.keys(HOW).length + " coded, " + (P.attested || []).length + " attested");
    check("a place dated by its own card's founding row was found in the data", !!SECOND_CARD, SECOND_CARD ? SECOND_CARD.name + " from " + SECOND_CARD.years[0] : "");
    check("a place dated by a first attestation (Pleiades or Wikidata's earliest written record) was found in the data", !!SECOND_ATT && (P.attested || []).includes(SECOND_ATT.id), SECOND_ATT ? SECOND_ATT.name + " from " + SECOND_ATT.years[0] + " (" + HOW[SECOND_ATT.id] + ")" : "");
    for (const pk of [SECOND_CARD, SECOND_ATT]) {
      if (!pk) continue;
      const y0 = pk.years[0], before = y0 - 1 === 0 ? -1 : y0 - 1, shown = (st) => st.marks.some((m) => m.id === pk.id || (m.members || []).includes(pk.id)) || st.labels.some((l) => l.id === pk.id);
      s = await view(page, before, pk.at, 0.3);
      check(`${pk.name} (${HOW[pk.id]}): the year before its start (${before}) it is not marked, not named, not in the keyboard list`, s.year === before && !shown(s) && !s.keys.some((k) => k.id === pk.id), JSON.stringify(s.marks.filter((m) => m.id === pk.id).map((m) => m.id)));
      s = await view(page, y0, pk.at, 0.3);
      check(`${pk.name}: in its first year (${y0}) it is marked`, s.year === y0 && shown(s), s.marks.length + " marks in view");
      s = await view(page, PRESENT, pk.at, 0.3);
      check(`${pk.name}: ${PRESENT}, it is marked`, shown(s));
    }

    // Atlas 1200 and 1400. A stack must not bring a future site back into a medieval view.
    for (const [id, start] of [["pl:q62677", 1220], ["pl:q471765", 1256],
      ["pl:q1031547", 1945], ["pl:q83973", 1420], ["pl:q137975214", 1837], ["pl:q17487868", 1568]]) {
      const row = prow.get(id);
      check(id + " has its documented start", row?.years?.[0] === start);
      for (const year of [start < 1400 ? 1200 : 1400, start - 1, start]) {
        const scene = await view(page, year, row.at, 0.3);
        const shown = scene.marks.some((m) => m.id === id || (m.members || []).includes(id)) ||
          scene.labels.some((l) => l.id === id) || scene.keys.some((k) => k.id === id);
        check(id + " in " + year + " follows the start even in a stack", scene.year === year && shown === (year >= start));
      }
    }

    const lalibela = prow.get("pl:q207590");
    const town = await view(page, 1699, lalibela.at, 0.3);
    check("Lalibela is visible before the spurious 1700 start", town.year === 1699 &&
      town.marks.some((m) => m.id === lalibela.id) && town.labels.some((l) => l.id === lalibela.id && l.text === "Lalibela"));

    const seki = battles.find((b) => b.card === "jp-406");
    check("Sekigahara has one 1600 site and neither company charter is a battle",
      seki && seki.place === "pl:q234188" && seki.y0 === 1600 && seki.y1 === 1600 &&
      !battles.some((b) => ["wh-676", "wh-677", "in-501"].includes(b.card)));
    for (const y of [1599, 1600, 1601]) {
      const scene = await view(page, y, [136.46, 35.37], 0.6);
      const mark = scene.marks.find((m) => m.id === "btl:pl:q234188:1600");
      check(y + " at Sekigahara, a saltire in 1600 only", scene.year === y && (y === 1600 ? mark && mark.shape === "cross" : !mark));
    }
    const ny = await view(page, 1600, [-74.01, 40.7], 0.34);
    check("no New Amsterdam mark or name in 1600", !ny.marks.some((m) => m.id === "pl:q223308") &&
      !ny.labels.some((l) => l.text === "New Amsterdam"));
    const narva = battles.find((b) => b.card === "ru-288");
    check("Narva resolves to the 1700 battle site", narva && narva.place === "pl:q155726" && narva.y0 === 1700 && narva.y1 === 1700);
    for (const y of [1699, 1700, 1701]) {
      const scene = await view(page, y, [28.18, 59.375], 0.6);
      const mark = scene.marks.find((m) => m.id === "btl:pl:q155726:1700");
      check(y + " at Narva, a saltire in 1700 only", scene.year === y && (y === 1700 ? mark && mark.shape === "cross" : !mark));
    }

    console.log("\n\x1b[1m3  a battle in its year: " + PICK.name + ", " + PICK.y0 + "\x1b[0m");
    const Y = PICK.y0, bid = "btl:" + PICK.place + ":" + Y;
    s = await view(page, Y, BAT.at, 2);
    const bm = s.marks.filter((m) => m.cls === "battle"), m0 = bm.find((m) => m.id === bid);
    check("its year: one battle mark at the place, a saltire", !!m0 && m0.shape === "cross" && bm.filter((m) => m.id === bid).length === 1, JSON.stringify(bm.map((m) => m.id)));
    if (m0) {
      const site = s.marks.find((m) => m.cls === "site");
      check("the saltire is the large mark: 12 px half-extent × the text scale", Math.abs(m0.h - 12 * s.scale) < 0.3, m0.h.toFixed(2) + " px at scale " + s.scale);
      check("…at least 2.5 times an ordinary site's glyph in the same view", !site || m0.h >= 2.5 * site.h, site ? `${m0.h.toFixed(1)} against ${site.h.toFixed(1)}` : "no site in view");
      const R0 = await A(page, (c) => c.study.markRadius ? c.study.markRadius(false) : null);
      check("its hit area is at least 32 px", R0 != null && R0 * 2 >= 32 && R0 >= m0.h, "radius " + R0);
      const lb = s.labels.find((l) => l.id === bid);
      check("its name is the card's answer, laid by the study pass", !!lb && lb.text.replace(/\s+/g, " ") === PICK.name && lb.study, lb ? lb.text : "not drawn");
      const style = await A(page, (c) => c.styles.find((t) => t.id === "battle") || null);
      check("…in the bold battle style", !!lb && lb.style === "battle" && !!style && style.weight >= 700, lb ? lb.style : "");
      if (lb) {
        const cy = (lb.box[1] + lb.box[3]) / 2, gapR = lb.box[0] - (m0.x + m0.h), gapL = (m0.x - m0.h) - lb.box[2];
        check("…vertically centred right or left of the saltire, 3 px (× the text scale) off its edge", Math.abs(cy - m0.y) < 1 && (Math.abs(gapR - 3 * s.scale) < 1 || Math.abs(gapL - 3 * s.scale) < 1), JSON.stringify({ dy: +(cy - m0.y).toFixed(2), gapR: +gapR.toFixed(2), gapL: +gapL.toFixed(2) }));
        const others = s.labels.filter((l) => l.id !== bid && l.box);
        check("…over no other name", others.every((o) => o.box[2] <= lb.box[0] || o.box[0] >= lb.box[2] || o.box[3] <= lb.box[1] || o.box[1] >= lb.box[3]));
        const order = s.labels.filter((l) => l.study).map((l) => l.id);
        check("…laid before every other study name", order[0] === bid, order.slice(0, 3).join(", "));
      }
      check("it is tappable and in the hidden keyboard list as a Battle", (await A(page, (c, id) => c.study.tappable(id), bid)) === true && s.keys.some((k) => k.id === bid && /, Battle$/.test(k.text) && k.text.startsWith(PICK.name)), JSON.stringify(s.keys.find((k) => k.id === bid) || null));
      const bb = await (await page.$(".atlas2 canvas")).boundingBox();
      await page.mouse.click(bb.x + m0.x, bb.y + m0.y); await sleep(900);
      const pop = await page.evaluate(() => [...document.querySelectorAll(".atlas2-study-card[data-card]")].map((a) => a.getAttribute("data-card")));
      check("a click on the saltire opens the place's popup with the battle card's row", pop.includes(PICK.card), pop.join(", ") || "no rows");
      await page.keyboard.press("Escape"); await sleep(300);
      await A(page, (c) => c.setLayers({ places: false })); s = await view(page, Y, BAT.at, 2);
      check("with the Legend's Places switch off the battle is gone, mark and name", !s.marks.some((m) => m.cls === "battle") && !s.labels.some((l) => l.id === bid));
      await A(page, (c) => c.setLayers({ places: true }));
    }
    for (const y of [Y - 1, Y + 1].map((v) => (v === 0 ? (Y < 0 ? 1 : -1) : v))) {
      s = await view(page, y, BAT.at, 2);
      check(`${y}: no battle mark and no battle name`, !s.marks.some((m) => m.cls === "battle" && m.id.startsWith("btl:" + PICK.place + ":")) && !s.labels.some((l) => l.text.replace(/\s+/g, " ") === PICK.name || l.style === "battle" && l.id.startsWith("btl:" + PICK.place)), JSON.stringify(s.marks.filter((m) => m.cls === "battle").map((m) => m.id)));
    }

    console.log("\n\x1b[1m4  a registry battle row only in its own year\x1b[0m");
    const regB = [...prow.values()].filter((r) => r.sub === "battle");
    let stray = [];
    for (const r of regB) {
      for (const y of [100, 1500, PRESENT]) {
        if (r.years && y >= r.years[0] && y <= r.years[1]) continue;
        s = await view(page, y, r.at, 2);
        if (s.marks.some((m) => m.id === r.id) || s.labels.some((l) => l.id === r.id)) stray.push(r.name + " in " + y);
      }
    }
    check("no registry battle row is marked or named in a year that is not its own", !stray.length, regB.length + " rows × 3 years" + (stray.length ? ": " + stray.join("; ") : ""));

    // The 1100 audit. Check the real history and dated name table, then the settled page.
    const H = require("../atlas/atlas-format").read(fs.readFileSync(path.join(ROOT, "atlas/data/history.bin"))).header;
    const active = (year, id) => H.steps.some(([e, a, z]) => H.entities[e].id === "pol:" + id && a <= year && year <= z);
    for (const [id, first, last] of [
      ["england", 1100, 1105], ["normandy", 1100, 1105], ["county_of_edessa", 1099, 1103],
      ["valencia", 1099, 1101], ["leon_castile", 1099, 1101], ["liao_dynasty", 1094, 1110],
      ["kingdom_of_dali", 1096, 1107], ["kingdom_of_polonnaruwa", 1072, 1214]
    ]) {
      const continuous = Array.from({ length: last - first + 1 }, (_, i) => first + i).every((y) => active(y, id));
      check(id + " covers its 1100 interval and respects both gaps", continuous && !active(first - 1, id) && !active(last + 1, id));
    }
    const julianDay = (month, day, gregorian, year = 1100) => {
      const a = Math.floor((14 - month) / 12), m = month + 12 * a - 3, y = year + 4800 - a;
      return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) +
        (gregorian ? -Math.floor(y / 100) + Math.floor(y / 400) - 32045 : -32083);
    };
    check("Julian leap day in 1100 precedes the seven-day offset", julianDay(1, 1, false) === julianDay(1, 7, true) &&
      julianDay(2, 29, false) === julianDay(3, 7, true) && julianDay(3, 1, false) === julianDay(3, 8, true));
    const cutoff = julianDay(12, 31, true);
    check("Monday ends the Gregorian year before Christmas in the Julian calendar", cutoff % 7 === 0 &&
      cutoff === julianDay(12, 24, false) && cutoff + 1 === julianDay(12, 25, false));
    const seats = H.cities.filter((v) => v.from <= 1100 && v.to >= 1100);
    check("Cairo remains a Fatimid seat and the Kaifeng place has no added seat", seats.some((v) => v.name === "Cairo" && v.entity === "pol:fatimid") &&
      !seats.some((v) => v.entity === "pol:song" || v.entity === "pol:county_of_edessa"));
    const nw = {};
    new Function("window", fs.readFileSync(path.join(ROOT, "atlas/data/polity-names.js"), "utf8"))(nw);
    const song = (y) => nw.ATLAS_POLITY_NAMES.names["pol:song"].find(([a, z]) => a <= y && y <= z)[2];
    check("the Song name respects both dated transitions", song(1027) === "Northern Song" && song(1028) === "Northern Song dynasty" &&
      song(1126) === "Northern Song dynasty" && song(1127) === "Southern Song");
    await A(page, (c) => c.study.setMode("map"));
    for (const [site, at, owner] of [
      ["London", [-0.12574, 51.50853], "pol:england"], ["Rouen", [1.09932, 49.44313], "pol:normandy"],
      ["Edessa", [38.79392, 37.16708], "pol:county_of_edessa"], ["Jerusalem", [35.21633, 31.76904], null],
      ["Antioch", [36.15722, 36.20655], null], ["Valencia", [-0.72426, 39.86999], "pol:valencia"]
    ]) {
      await view(page, 1100, at, 0.6);
      const result = await A(page, (c) => { const [w, h] = c.frame(); return c.probeAt(w / 2, h / 2); });
      check(site + " ground in 1100", result.land && (result.state || null) === owner, JSON.stringify(result));
    }
    const canvas = await page.locator(".atlas2-canvas").boundingBox();
    await page.mouse.click(canvas.x + canvas.width / 2, canvas.y + canvas.height / 2);
    await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.card().open, null, { timeout: 5000 }).catch(() => {});
    check("Valencia opens by pointer in Standard", await A(page, (c) => c.selectedId() === "pol:valencia" && c.card().id === "pol:valencia" && c.card().open));
    await A(page, (c) => { c.clearSelection(); c.study.setMode("personal"); });
    await view(page, 1100, [-0.72426, 39.86999], 0.6);
    check("Valencia stays out of Personal", await A(page, (c) => !c.alive().some((v) => v.entity === "pol:valencia") && !c.study.tappable("pol:valencia")));

    // The 1000 audit. The 990 source step returns on the same neutral series in 1199.
    const leon = "pol:kingdom_of_leon", kingdom = H.entities.find((e) => e.id === leon);
    const intervals = H.steps.filter(([e]) => H.entities[e].id === leon).map(([, a, b]) => [a, b]);
    check("León has two disjoint runs, with the three later steps intact",
      JSON.stringify(intervals) === JSON.stringify([[990, 1009], [1199, 1199], [1200, 1200], [1201, 1201]]), JSON.stringify(intervals));
    check("León reuses the neutral item without a study link or a seat",
      kingdom && kingdom.unlinked && !kingdom.cards.length && kingdom.qid === "Q175276" && !H.cities.some((v) => v.entity === leon));
    check("León and Castile is a different state in 1100", active(1100, "leon_castile") && !active(1100, "kingdom_of_leon"));
    const j = (m, d) => julianDay(m, d, false, 1000), g = (m, d) => julianDay(m, d, true, 1000);
    check("1000 has a Julian leap day and the offset changes from five to six days",
      j(1, 1) === g(1, 6) && j(2, 29) === g(3, 6) && j(3, 1) === g(3, 7) && j(12, 25) === g(12, 31));
    await A(page, (c) => c.study.setMode("map"));
    for (const year of [989, 990, 1009, 1010, 1000]) {
      await view(page, year, [-5.57032, 42.60003], 1.15);
      const here = await A(page, (c) => { const [w, h] = c.frame(); return c.probeAt(w / 2, h / 2); });
      check("León ground at the source edge in " + year, here.land && (here.state || null) ===
        (year >= 990 && year <= 1009 ? leon : null), JSON.stringify(here));
    }
    const input = page.locator(".atlas2-rail-year");
    for (const value of ["898", "0899", "0900", "901", "902", "899", "900", "998", "0999", "1000", "1001", "999", "1000"]) {
      await input.fill(value);
      await input.press("Enter");
      await page.waitForFunction((y) => document.querySelector(".atlas2").__atlas2.year() === y, Number(value), { timeout: 5000 }).catch(() => {});
      check("the year rail accepts " + value, await A(page, (c) => c.year()) === Number(value));
    }
    await input.blur();
    await view(page, 1000, [-5.57032, 42.60003], 1.15);
    check("León has a title in Standard", await A(page, (c, id) => c.labelsLive().some((l) => l.p.id === id), leon));
    const box = await page.locator(".atlas2-canvas").boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.card().open, null, { timeout: 5000 }).catch(() => {});
    check("León opens a named popup without a study card", await A(page, (c, id) => c.selectedId() === id && c.card().open &&
      c.card().id === id && c.card().title === "Kingdom of León" && !document.querySelector(".atlas2-card .atlas2-study-card"), leon));
    await A(page, (c) => { c.clearSelection(); c.study.setMode("personal"); });
    await view(page, 1000, [-5.57032, 42.60003], 1.15);
    check("León is absent in Personal", await A(page, (c, id) => !c.alive().some((v) => v.entity === id) && !c.study.tappable(id), leon));

    // The timeline expansion includes the 900 audit's entire 879–909 interval in its last step.
    const asturias = "pol:kingdom_of_asturias", ast = H.entities.find((e) => e.id === asturias);
    const astSteps = H.steps.filter(([e]) => H.entities[e].id === asturias).map(([, a, b]) => [a, b]);
    check("Asturias retains all seven steps from 724 through 909",
      JSON.stringify(astSteps) === JSON.stringify([[724, 731], [732, 749], [750, 754], [755, 824], [825, 869], [870, 877], [878, 909]]),
      JSON.stringify(astSteps));
    check("Asturias is neutral, with its own name and item, no seat and no cards",
      ast && ast.unlinked && !ast.cards.length && ast.qid === "Q231392" && ast.name === "Kingdom of Asturias" &&
      !H.cities.some((v) => v.entity === asturias));
    check("León stays absent throughout the Asturias series and its two flanks",
      !H.steps.some(([e, a, b]) => H.entities[e].id === leon && a <= 910 && b >= 723));
    check("Dál Riata and Powys disappear after 899",
      ["dal_riata", "powys"].every((id) => active(899, id) && !active(900, id) && !active(901, id)));
    const j900 = (m, d) => julianDay(m, d, false, 900), g900 = (m, d) => julianDay(m, d, true, 900);
    check("900 has a Julian leap day and ends on 26 December Julian",
      j900(1, 1) === g900(1, 5) && j900(2, 29) === g900(3, 5) && j900(3, 1) === g900(3, 6) &&
      j900(12, 26) === g900(12, 31) && j900(12, 27) === julianDay(1, 1, true, 901));
    await A(page, (c) => c.study.setMode("map"));
    const era = await page.evaluate(() => window.FolioEra());
    for (const year of [723, 724, 877, 878, 879, 899, 900, 901, 909, 910]) {
      await view(page, year, [-5.84476, 43.36029], 1.26);
      const here = await A(page, (c) => { const [w, h] = c.frame(); return c.probeAt(w / 2, h / 2); });
      const owner = year === 723 ? "pol:visigoths" : year === 910 ? null : asturias;
      check("Oviedo ground in " + year, here.land && (here.state || null) === owner, JSON.stringify(here));
      const shown = await input.inputValue();
      check("the rail dates " + year + " in the reader's era", shown === (era === "ad" ? "AD " + year : year + " CE"), shown);
    }
    for (const mode of ["map", "full"]) {
      await A(page, (c, m) => { c.clearSelection(); c.study.setMode(m); }, mode);
      await view(page, 900, [-6, 42], 1.26);
      const hit = await A(page, (c, id) => c.labelsLive().find((l) => l.p.id === id && l.p.text === "KINGDOM OF ASTURIAS")?.hit, asturias);
      check("Asturias has a title in " + mode, !!hit);
      if (hit) {
        await page.mouse.click(box.x + (hit[0] + hit[2]) / 2, box.y + (hit[1] + hit[3]) / 2);
        await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.card().open, null, { timeout: 5000 }).catch(() => {});
        check("the Asturias title opens a neutral popup in " + mode, await A(page, (c, id) =>
          c.selectedId() === id && c.card().open && c.card().id === id && c.card().title === "Kingdom of Asturias" &&
          !document.querySelector(".atlas2-card .atlas2-study-card"), asturias));
      }
    }
    await A(page, (c) => { c.clearSelection(); c.study.setMode("personal"); });
    await view(page, 900, [-6, 42], 1.26);
    check("Asturias stays out of Personal", await A(page, (c, id) =>
      !c.alive().some((v) => v.entity === id) && !c.labelsLive().some((l) => l.p.id === id) && !c.study.tappable(id), asturias));

    console.log("\n\x1b[1m6  the Personal Atlas, nothing studied\x1b[0m");
    await A(page, (c) => c.study.setMode("personal")); s = await view(page, Y, BAT.at, 2);
    check("no battle is marked for a reader who has not studied its card", !s.marks.some((m) => m.cls === "battle") && !s.labels.some((l) => l.style === "battle"));
    await ctx.close();

    console.log("\n\x1b[1m5  a phone\x1b[0m");
    const ph = await open(browser, true);
    s = await view(ph.page, Y, BAT.at, 2);
    const pm = s.marks.find((m) => m.id === bid), pl = s.labels.find((l) => l.id === bid);
    check("the battle in its year is the saltire at the phone's size (10 px × the text scale)", !!pm && pm.shape === "cross" && Math.abs(pm.h - 10 * s.scale) < 0.3, pm ? pm.h.toFixed(2) + " at scale " + s.scale : "no mark");
    check("its name, when drawn, stands right or left of it" + (pl ? "" : " (not drawn here: no side was free)"), !pl || (Math.abs((pl.box[1] + pl.box[3]) / 2 - pm.y) < 1 && (pl.box[0] >= pm.x + pm.h || pl.box[2] <= pm.x - pm.h)));
    await ph.ctx.close();
    check("no page error", !errors.length, errors.slice(0, 3).join(" | "));
  } finally { await browser.close(); server.close(); }
  console.log(`\n${pass} ok, ${fail} failed\n`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
