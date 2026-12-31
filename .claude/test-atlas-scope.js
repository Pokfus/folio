#!/usr/bin/env node
/* test-atlas-scope.js — the card windows' scope switch, top-left (2026-11-18; Card / Collection since 2026-12-13, on request: "Card should only show the
   location or locations of that specific card. Collection should also show the other locations within the collection … the all option is removed").
   Guards `mountScope` / `sibFor` in atlas/atlas-windows.js. Also checks a person's birth and death places (`locator.also` with a role) are drawn
   and named on wh-380. Since 2026-11-19 also: a studied sea (the Aegean, gr-001) is a name and never a dot, a studied mountain (Olympus, gr-905) is the peak triangle
   on every other Greek card's window, "Discovered!" stands after the section's heading (not over the switch), and at night the chosen half of the switch wears the
   relief button's pressed colours. Also checks the saved choice and every window's full-screen button and X (`mountFull`). Uses playwright (NODE_PATH, as CI). */
"use strict";
const fs = require("fs"), path = require("path"), http = require("http");
const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
const check = (name, ok, info) => { if (ok) { pass++; console.log("  ok    " + name); } else { fail++; console.log("  FAIL  " + name + (info ? "  " + info : "")); } };
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".bin": "application/octet-stream" };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(rq.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { rs.writeHead(404); rs.end(); return; } rs.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" }); rs.end(d); });
});
(async () => {
  let chromium;
  try { chromium = require("playwright").chromium; }
  catch (e) { console.log("(playwright not on NODE_PATH — skipped)\n0 passed, 0 failed"); process.exit(0); }
  await new Promise((r) => srv.listen(8823, r));
  const b = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  const page = await b.newPage({ viewport: { width: 900, height: 1000 } });
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  // a reader who has studied Rome's Ostia and Greece's palaces and sanctuaries
  await page.addInitScript(() => {
    const rec = { due: Date.now() + 9e8, ivl: 9, ease: 2.5, status: "review", reps: 2, first: "2026-08-01" }, cards = {};
    ["gr-004", "gr-008", "gr-011", "gr-012", "gr-013", "gr-042", "gr-049", "gr-058", "gr-067", "gr-069", "rm-003", "gr-001", "gr-905"].forEach((id) => { cards[id] = rec; });
    if (!sessionStorage.getItem("seeded")) { localStorage.setItem("folio_v1", JSON.stringify({ cards, settings: { newPerDay: 5 } })); localStorage.removeItem("folio.atlasWinScope"); sessionStorage.setItem("seeded", "1"); }
  });
  const up = async (id) => {
    await page.goto("http://127.0.0.1:8823/#card/" + id); await page.reload();
    await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap && h._folioMap.ready && h._folioMap.ready(); }, null, { timeout: 120000 });
    await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h._folioMap.settled(); }, null, { timeout: 120000 }).catch(() => {});
    await page.waitForTimeout(800);
  };
  const state = () => page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"), sc = h.querySelector(".mc-scope"); return { scope: sc ? [...sc.querySelectorAll("button")].map((x) => x.dataset.scope + (x.classList.contains("on") ? "*" : "")) : null, marks: h._folioMap.boxes().marks.length, names: h._folioMap.boxes().names.map((n) => n.text) }; });
  const caption = () => page.$eval(".card-loc .map-card", (map) => {
    const key = map.previousElementSibling;
    if (!key || !key.matches(".mc-caption") || key.getBoundingClientRect().bottom > map.getBoundingClientRect().top) return "";
    return key.innerText;
  });
  const wheelOut = async () => { const b = await page.$(".card-loc .mc-canvas").then((e) => e.boundingBox()); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.wheel(0, 248); };
  await up("rm-008");
  for (let i = 0; i < 3; i++) { await wheelOut(); await page.waitForTimeout(400); }   // out to the whole of Italy and Greece
  await page.waitForTimeout(1500);
  const a0 = await state();
  check("a region with no authored note has a caption above the window", /Villanovan culture.*extent/.test(await caption()));
  check("a card window carries the scope switch, Card and Collection, Card on for a new reader", !!a0.scope && a0.scope.join() === "card*,col", JSON.stringify(a0.scope));
  await page.click(".card-loc .mc-scope [data-scope=col]"); await page.waitForTimeout(1500);
  await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); h._folioMap.pan(0, 0); });
  await page.waitForTimeout(1500);
  const a = await state();
  check("Collection explains its extra places and home marker", /Rome.*studied/.test((await caption()).replace(/\s+/g, " ")));
  check("Collection can be chosen", a.scope.join() === "card,col*" && a.marks >= a0.marks, a0.marks + " → " + a.marks);
  await up("gr-008"); await page.waitForTimeout(800);
  check("the next card opens on Collection after reload", (await state()).scope.join() === "card,col*");
  await page.waitForTimeout(1500);
  await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); h._folioMap.pan(0, 0); });
  await page.waitForTimeout(1500);
  const g0 = await state();
  await page.click(".card-loc .mc-scope [data-scope=card]"); await page.waitForTimeout(1500);
  await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); h._folioMap.pan(0, 0); });
  await page.waitForTimeout(1500);
  const gCard = await state();
  check("Card keeps its own note without the Collection explanation", /Amnisos/.test(await caption()) && !/studied/.test(await caption()));
  check("Card shows fewer places than Collection on a Greek card (the other studied Greek places gone)", gCard.marks < g0.marks && gCard.names.length < g0.names.length, g0.marks + " marks, " + g0.names.length + " names → " + gCard.marks + ", " + gCard.names.length);
  await up("rm-008");
  for (let i = 0; i < 3; i++) { await wheelOut(); await page.waitForTimeout(400); }
  await page.waitForTimeout(1500);
  await page.click(".card-loc .mc-scope [data-scope=col]"); await page.waitForTimeout(1500);
  await page.click(".card-loc .mc-scope [data-scope=card]"); await page.waitForTimeout(1500);
  await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); h._folioMap.pan(0, 0); });
  await page.waitForTimeout(1500);
  const bCard = await state();
  check("Card is chosen, and draws no more than Collection", bCard.marks <= a.marks && bCard.scope.join() === "card*,col", a.marks + " → " + bCard.marks);
  check("switching back saves Card", await page.evaluate(() => localStorage.getItem("folio.atlasWinScope")) === "card");
  await page.click(".card-loc .mc-scope [data-scope=col]"); await page.waitForTimeout(1500);
  const c = await state();
  check("Collection again shows the collection's places", c.marks === a.marks, a.marks + " vs " + c.marks);
  await page.click(".card-loc .mc-scope [data-scope=card]");
  await up("rm-008"); await page.waitForTimeout(800);
  check("the next window remembers Card", (await state()).scope.join() === "card*,col");
  check("Card leaves out the collection home square even after zooming out", await page.evaluate(() =>
    !document.querySelector(".card-loc .map-card")._folioMap.boxes().marks.some((m) => m.kind === "home")));
  await up("gr-144");
  const note = await caption();
  check("the alphabet caption explains the ports, the legend and the finds", /Tyre and Byblos.*Phoenician.*Thebes.*Cadmus.*Methone.*Marsiliana/.test(note), note);
  // Repaint without the note in the card data. Neither pin's name occurs elsewhere
  // on the card. The drawn places must be independent of any caption or background.
  await page.evaluate(() => {
    const old = document.querySelector(".card-loc .map-card"), X = AtlasWindows.lastCtx;
    const c = X.CARD_BY_ID["gr-144"], map = old.cloneNode(false);
    map.appendChild(old.querySelector("canvas").cloneNode());
    old._folioMap.stop(); old.replaceWith(map);
    const card = { ...c, locator: { ...c.locator, note: "" } };
    AtlasWindows.startCardWindow(map, { ...X, CARD_BY_ID: { ...X.CARD_BY_ID, [c.id]: card } });
  });
  await page.waitForFunction(() => document.querySelector(".card-loc .map-card")._folioMap.settled());
  const alphabet = await state();
  check("Card draws the primary and additional places even if the text omits them", alphabet.marks === 10 && alphabet.names.includes("Tyre") && alphabet.names.includes("Methone"), JSON.stringify(alphabet));
  await up("ps-038");
  check("a life combines a birthplace from the data section and a role from the locator", /Shrewsbury.*birthplace.*Downe.*death/i.test(await caption()), await caption());
  await up("rm-209");
  check("the war key and the caption for its campaign sites both survive", !!(await page.$(".card-loc .war-key .wk-win")) && /Saguntum.*Capua.*Zama/.test(await caption()), await caption());
  await up("rm-387");
  const actium = await state();
  check("Actium shows just the battle and Nicopolis", actium.names.sort().join("|") === "Actium|Nicopolis" && actium.marks === 2, JSON.stringify(actium));
  await up("gr-946");
  const achilles = await state();
  check("Achilles has one marker at Troy and a Black Sea label", achilles.names.sort().join("|") === "Black Sea|Troy" && achilles.marks === 1, JSON.stringify(achilles));
  await up("wh-380");
  const d = await state();
  check("a person's window names the birth and the death places", d.names.indexOf("Lumbini") >= 0 && d.names.indexOf("Kushinagar") >= 0, d.names.join(", "));
  const ws = await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"), zc = h.querySelector(".mc-scope").getBoundingClientRect(), cv = h.querySelector(".mc-canvas").getBoundingClientRect(); return { left: zc.left - cv.left, top: zc.top - cv.top }; });
  check("the switch sits in the top-left corner", ws.left < 20 && ws.top < 20, JSON.stringify(ws));
  // a Greek card near both: the Aegean Sea is its name alone (no mark under or beside it), Mount Olympus the peak triangle
  await up("gr-140");
  await page.click(".card-loc .mc-scope [data-scope=col]"); await page.waitForTimeout(1500);   // the other studied places are Collection's
  await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); h._folioMap.pan(0, 0); });
  await page.waitForTimeout(2000);
  const g = await page.evaluate(() => { const bx = document.querySelector(".card-loc .map-card")._folioMap.boxes(); return { names: bx.names, marks: bx.marks, dropped: bx.dropped }; });
  const aeg = g.names.find((n) => n.text === "Aegean Sea"), near = (m, b, pad) => { const cx = (m.box[0] + m.box[2]) / 2, cy = (m.box[1] + m.box[3]) / 2; return cx > b[0] - pad && cx < b[2] + pad && cy > b[1] - pad && cy < b[3] + pad; };
  check("a studied sea is named on another card's window, and never a dot (the Aegean Sea, gr-001)", !!aeg && !g.marks.some((m) => m.kind !== "home" && near(m, aeg.box, 10)), JSON.stringify({ names: g.names.map((n) => n.text), dropped: g.dropped, aeg: aeg && aeg.box, marks: g.marks.filter((m) => aeg && near(m, aeg.box, 10)) }));
  check("a studied mountain is the peak triangle on another card's window (Mount Olympus, gr-905)", g.names.some((n) => n.text === "Mount Olympus") && g.marks.some((m) => m.kind === "peak"), g.marks.map((m) => m.kind).join(","));
  const chip = await page.evaluate(() => { const c = document.querySelector(".card-loc .mc-new"); return { inHead: !!(c && c.parentElement.classList.contains("loc-head") && c.previousElementSibling && c.previousElementSibling.classList.contains("label")), inWindow: !!document.querySelector(".card-loc .map-card > .mc-new") }; });
  check("\"Discovered!\" stands after the Location heading, not inside the window over the switch", chip.inHead && !chip.inWindow, JSON.stringify(chip));
  const day = await page.evaluate(() => {
    const on = document.querySelector(".card-loc .mc-scope button.on"), probe = document.createElement("span"); probe.style.cssText = "background:var(--indigo-wash);color:var(--indigo)"; document.body.appendChild(probe);
    const a = getComputedStyle(on), p = getComputedStyle(probe), r = { bg: a.backgroundColor, fg: a.color, wantBg: p.backgroundColor, wantFg: p.color }; probe.remove(); return r;
  });
  check("by day the chosen scope is the answer box's soft blue (indigo wash, indigo ink), not black", day.bg === day.wantBg && day.fg === day.wantFg, JSON.stringify(day));
  const night = await page.evaluate(() => {
    document.body.classList.add("night");
    const on = document.querySelector(".card-loc .mc-scope button.on"), probe = document.createElement("span"); probe.style.cssText = "background:var(--card);color:var(--indigo)"; document.body.appendChild(probe);
    const a = getComputedStyle(on), p = getComputedStyle(probe), r = { bg: a.backgroundColor, fg: a.color, wantBg: p.backgroundColor, wantFg: p.color }; probe.remove(); document.body.classList.remove("night"); return r;
  });
  check("at night the chosen scope wears the relief button's pressed colours (card ground, indigo ink), not white", night.bg === night.wantBg && night.fg === night.wantFg, JSON.stringify(night));
  // FULL SCREEN (2026-12-15): the column's last button fills the screen; an X top right closes it; Escape closes too
  const fs0 = await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"), b = h.querySelector(".mc-zoom .mc-full-btn"), x = h.querySelector(".mc-full-x"); return { btn: !!b && b === h.querySelector(".mc-zoom").lastElementChild, xHidden: !!x && x.hidden }; });
  check("a card window has a full-screen button, the last of its column, and the X hidden", fs0.btn && fs0.xHidden, JSON.stringify(fs0));
  await page.click(".card-loc .mc-full-btn");
  await page.waitForFunction(() => {
    const h = document.querySelector(".map-card.mc-full");
    return h && Math.abs(h.getBoundingClientRect().width - innerWidth) < 2;
  }, null, { timeout: 10000 }).catch(() => {});
  const fs1 = await page.evaluate(() => { const h = document.querySelector(".map-card.mc-full"); if (!h) return null; const r = h.getBoundingClientRect(), cv = h.querySelector(".mc-canvas").getBoundingClientRect(), x = h.querySelector(".mc-full-x"), xr = x.getBoundingClientRect(); return { w: r.width, h: r.height, cvH: cv.height, vw: innerWidth, vh: innerHeight, x: !x.hidden, xRight: innerWidth - xr.right, xTop: xr.top, btnShown: getComputedStyle(h.querySelector(".mc-full-btn")).display !== "none", scroll: getComputedStyle(document.documentElement).overflow, scopeOn: h.querySelector(".mc-scope button.on").dataset.scope }; });
  check("full screen fills the viewport with the map", !!fs1 && Math.abs(fs1.w - fs1.vw) < 2 && Math.abs(fs1.h - fs1.vh) < 2 && fs1.cvH > fs1.vh * 0.9, JSON.stringify(fs1));
  check("…with the X in the top right and the full-screen button gone", !!fs1 && fs1.x && fs1.xRight < 20 && fs1.xTop < 20 && !fs1.btnShown, JSON.stringify(fs1));
  check("…and the page under it does not scroll", !!fs1 && fs1.scroll === "hidden", JSON.stringify(fs1));
  await page.screenshot({ path: process.env.FOLIO_SHOT || "/tmp/folio-fullscreen.png" }).catch(() => {});
  await page.click(".map-card.mc-full .mc-full-x"); await page.waitForTimeout(800);
  const fs2 = await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); return { full: h.classList.contains("mc-full"), xHidden: h.querySelector(".mc-full-x").hidden, cvH: h.querySelector(".mc-canvas").getBoundingClientRect().height, inCard: !!h.closest(".card-loc") }; });
  check("the X closes full screen and the window is back in the card", !fs2.full && fs2.xHidden && fs2.cvH < 400 && fs2.inCard, JSON.stringify(fs2));
  await page.click(".card-loc .mc-full-btn"); await page.waitForTimeout(800);
  await page.keyboard.press("Escape"); await page.waitForTimeout(800);
  check("Escape closes full screen too", await page.evaluate(() => !document.querySelector(".map-card.mc-full")));
  check("no page errors", !errs.length, errs.join(" | "));
  await b.close(); srv.close();
  console.log("\n" + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
})();
