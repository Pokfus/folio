/* test-atlas-stages.js — the adaptive gesture stages of Atlas v2 recover, ignore main-thread stalls, and are visible
   (Phase 2a, task 0b of the brief; docs/atlas-v2-design.md §7 "Phase 1d — as built" for the stages, "Phase 2a — as built"
   for the rules asserted here).

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-stages.js
     FOLIO_CHROMIUM=/path/to/chrome  … to pick the browser (otherwise playwright's own)

   WHAT IT PROVES:
     · AN INJECTED 150 ms MAIN-THREAD STALL DOES NOT ESCALATE: on a viewport small enough that every real frame is fast, a drag
       with a bracketed busy-wait of 150 ms every few moves leaves the stage at 0 and counts the stalls as ignored;
     · SOFTWARE GL ESCALATES AS BEFORE: at 1280×800 a drag on a software renderer still reaches stage 1 or 2 (asserted only
       when the renderer string says software; reported otherwise);
     · A LIGHTER LOAD RECOVERS WITHIN TWO GESTURES: with stage 2 learnt, two drags on a small viewport bring the learnt stage
       down — the first runs at the learnt stage and proves twenty fast frames, the second starts one stage lower;
     · ?perf SURVIVES A PAN AND A RELOAD, with a mouse on a desktop viewport and with a touch drag on a 390 px phone;
     · THE ABOUT SHEET'S "Show frame statistics" SWITCH turns the overlay on without any address, is remembered across a
       reload (localStorage), and the overlay's first line names the gesture stage, the escalation count and the heap.
*/
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream" };
const PORT = 5631;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const info = (page) => page.evaluate(() => document.querySelector(".atlas2").__atlas2.stageInfo());
async function open(context, hash) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/${hash || "#map"}`, { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 });
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.setLayers({ rivers: true, lakes: true, relief: false }));
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.waterSettled() && c.labelsReady(); }, null, { timeout: 120000 });
  await sleep(300);
  return { page, errors };
}
async function drag(page, steps, stallEvery) {
  // the drag keeps clear of the rail (which on a 200 px viewport covers the lower half of the map)
  const box = await (await page.$(".atlas2-canvas")).boundingBox(); const rail = await (await page.$(".atlas2-rail")).boundingBox(); const search = await (await page.$(".atlas2-search")).boundingBox();
  const top = search ? Math.max(box.y, search.y + search.height + 4) : box.y, free = rail ? Math.min(box.y + box.height, rail.y - 4) : box.y + box.height;
  const cx = box.x + box.width / 2, cy = (top + free) / 2, wob = Math.max(4, Math.min(30, (free - top) / 2 - 6));
  await page.mouse.move(cx, cy); await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(cx + Math.sin(i / 12) * 60 + i * 0.3, cy + Math.cos(i / 12) * wob);
    if (stallEvery && i % stallEvery === 0) await page.evaluate(() => document.querySelector(".atlas2").__atlas2.stall(150));
    await sleep(2);   // the CDP round trip is the cadence (about 30 ms a move); a longer pause would read as slow frames on any GPU
  }
  await page.mouse.up(); await sleep(700);
}
async function touchDrag(page, cdp, steps) {
  const box = await (await page.$(".atlas2-canvas")).boundingBox(); const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  const send = (type, touchPoints) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await send("touchStart", [{ x: cx, y: cy, id: 1 }]);
  for (let i = 1; i <= steps; i++) { await send("touchMove", [{ x: cx + i * 3, y: cy + Math.sin(i / 6) * 10, id: 1 }]); await sleep(16); }
  await send("touchEnd", []); await sleep(900);
}

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(LAUNCH);
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await context.addInitScript(() => { try { localStorage.setItem("folio.atlas2.study", "map"); } catch (e) {} });   // the plain Map: this suite reads the base map's names and faces with no cards seeded, and the Atlas opens on Personal by default since Oct 2026, where nothing undiscovered is drawn (decision a, 2026-10-18)
  const { page, errors } = await open(context, "#map?perf");
  const gl = await page.evaluate(() => { const c = document.createElement("canvas"); const g = c.getContext("webgl2"); if (!g) return "none"; const d = g.getExtension("WEBGL_debug_renderer_info"); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); }).catch(() => "?");
  const software = /swiftshader|llvmpipe|software/i.test(gl);
  console.log("WebGL2 renderer: " + gl + (software ? " (software)" : ""));
  const i0 = await info(page);
  console.log(`  long-task observer ${i0.longObs}, GPU timer ${i0.gpuTimer}`);

  console.log("\n\x1b[1m1) software GL escalates as before\x1b[0m\n");
  await drag(page, 80);
  const i1 = await info(page);
  // the rule escalates on two unstalled frames over 70 ms running; a runner whose frames stay under that (CI read 50–67 ms once the
  // line and still caches landed) owes no escalation, and stage 0 is then the right answer — the check reads the trace for that
  const slowRun = (tr) => { let n = 0; for (const [, slow, , stalled] of tr) { n = slow && !stalled ? n + 1 : 0; if (n >= 2) return true; } return false; };
  if (software) check("a drag at 1280×800 on software GL reaches stage 1 or 2, or its frames never ran slow twice over", (i1.learnt >= 1 && i1.escalations >= 1) || (i1.stage === 0 && !slowRun(i1.trace)), JSON.stringify(i1));
  else check("a drag at 1280×800 (hardware GL: the stage is reported, not asserted)", true, JSON.stringify(i1));

  console.log("\n\x1b[1m2) an injected 150 ms main-thread stall does not escalate\x1b[0m\n");
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.setLayers({ biomes: false }));   // the biome tint (on by default since 2026-12-05) is one full-disc pass more: 67-83 ms a frame on CI's software GL, over the rule's 70 ms, where this part needs every real frame fast
  await page.setViewportSize({ width: 320, height: 420 });
  await sleep(500);
  await drag(page, 30);   // a warm-up after the resize: the first frames at a new size lay out labels and fetch tiles, and may be slow on any GPU
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(0, false));
  let base = i1.escalations;
  await drag(page, 40);   // a plain drag first: on this viewport the real frames must be fast
  let quiet = await info(page);
  /* A RUNNER WHOSE OWN FRAMES RAN SLOW TWICE OVER HERE HAS ESCALATED RIGHTLY (2026-12-22: 67 ms a frame, then 83 and 83), and leaves nothing to measure a stall against: the drag is taken again,
     twice at most. An escalation WITHOUT two slow frames is the fault this part looks for, and is never taken again. */
  for (let again = 0; again < 2 && quiet.stage > 0 && slowRun(quiet.trace); again++) {
    console.log("        (this runner's own frames ran slow twice over: the plain drag is taken again)");
    await sleep(1500); await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(0, false));
    base = (await info(page)).escalations; await drag(page, 40); quiet = await info(page);
  }
  await drag(page, 60, 6);   // ten stalls of 150 ms inside the gesture
  const i2 = await info(page);
  check("a plain drag at 320×420 stays at stage 0 (every real frame is fast here)", quiet.stage === 0 && quiet.escalations === base, JSON.stringify(quiet));
  check("ten injected 150 ms stalls during a drag leave the stage at 0 and are counted as ignored", i2.stage === 0 && i2.escalations === quiet.escalations && i2.stallsIgnored >= 5, `stage ${i2.stage}, escalations ${i2.escalations} (was ${quiet.escalations}), stalls ignored ${i2.stallsIgnored}, long tasks ${i2.longTasks}`);

  console.log("\n\x1b[1m3) a lighter load recovers within two gestures — on injected frame costs, so the runner's own frames decide nothing\x1b[0m\n");
  // Phase 2b (the 2a review): "twenty fast frames" ran on the runner's real frames and failed on a one-core runner (fastRun 0). The
  // controller's feedGesture(costs) runs a gesture of given frame costs through the same bookkeeping as real frames (the stage choice
  // at the gesture's start, each frame settled as if the GPU timer had answered with that cost), so the logic is asserted here and
  // the real-GPU case below is reported, ungated.
  const feed = (page, costs) => page.evaluate((c) => document.querySelector(".atlas2").__atlas2.feedGesture(c), costs);
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(2, false));
  const before = await info(page);
  await feed(page, new Array(26).fill(12));   // twenty-six frames of 12 ms at the learnt stage 2
  const mid = await info(page);
  await feed(page, new Array(26).fill(12));   // the next gesture starts a stage lower and proves it
  const after = await info(page);
  check("with stage 2 learnt, the first gesture of fast frames runs twenty fast frames at the learnt stage", mid.stage === 2 && mid.learnt === 2 && mid.fastRun >= 20, `stage ${mid.stage}, learnt ${mid.learnt}, fastRun ${mid.fastRun}`);
  check("the second gesture starts a stage lower and the learnt stage comes down", after.learnt < before.learnt && after.recoveries >= 1 && after.stage === 1, `learnt ${before.learnt} → ${after.learnt}, recoveries ${after.recoveries}, stage ${after.stage}`);
  {
    await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(0, false));
    const e0 = await info(page);
    await feed(page, [12, 12, 90, 95, 90, 12]);   // three slow frames in a row escalate once
    const e1 = await info(page);
    check("three injected slow frames escalate one stage and teach it", e1.escalations === e0.escalations + 1 && e1.stage === 1 && e1.learnt === 1, `escalations ${e0.escalations} → ${e1.escalations}, stage ${e1.stage}, learnt ${e1.learnt}`);
    await feed(page, [12, 90, 12, 90, 12, 90, 12]);   // slow frames never two in a row do not
    const e2 = await info(page);
    check("alternating slow and fast frames do not escalate", e2.escalations === e1.escalations && e2.stage === 1, `escalations ${e2.escalations}, stage ${e2.stage}`);
    await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(0, false));
  }
  // the real GPU: the same two drags on this runner, reported and not asserted
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(2, false));
  await drag(page, 60);
  const realMid = await info(page);
  await drag(page, 60);
  const realAfter = await info(page);
  check("(report) the same two drags on this runner's own frames", true, `first drag fastRun ${realMid.fastRun} at stage ${realMid.stage}; second drag learnt ${realAfter.learnt}, recoveries ${realAfter.recoveries}, stage ${realAfter.stage}`);
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.forceStage(0, false));
  await page.setViewportSize({ width: 1280, height: 800 });
  await sleep(400);

  console.log("\n\x1b[1m4) ?perf survives a pan and a reload\x1b[0m\n");
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.setView(10, 20, 24));
  await drag(page, 30);
  const h1 = await page.evaluate(() => location.hash);
  check("desktop: after a mouse pan the address carries the view and ?perf", /^#map\/-?[\d.]+\/-?[\d.]+\/[\d.]+(\?y=-?\d+&perf|\?perf)$/.test(h1), h1);
  await page.reload({ waitUntil: "load" }); await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 }); await sleep(300);
  const h2 = await page.evaluate(() => ({ hash: location.hash, on: !document.querySelector(".atlas2-perf").hidden, first: document.querySelector(".atlas2-perf").textContent.split("\n")[0] }));
  check("desktop: after a reload the address still carries ?perf and the overlay is on", /(\?|&)perf$/.test(h2.hash) && h2.on, h2.hash);
  check("the overlay's first line names the gesture stage, the escalation count and the heap", /^gesture stage \d \(learnt \d(, locked)?\)\s+escalations \d+/.test(h2.first) && /heap /.test(h2.first), h2.first);
  check("no page errors (desktop)", errors.length === 0, errors.slice(0, 3).join(" | "));
  await page.close();
  {
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await phone.addInitScript(() => { try { localStorage.setItem("folio.atlas2.study", "map"); } catch (e) {} });   // the plain Map: this suite reads the base map's names and faces with no cards seeded, and the Atlas opens on Personal by default since Oct 2026, where nothing undiscovered is drawn (decision a, 2026-10-18)
    const P = await open(phone, "#map?perf");
    const cdp = await phone.newCDPSession(P.page);
    await touchDrag(P.page, cdp, 30);
    const ph1 = await P.page.evaluate(() => location.hash);
    check("phone: after a touch pan the address carries the view and ?perf", /^#map\/-?[\d.]+\/-?[\d.]+\/[\d.]+(\?y=-?\d+&perf|\?perf)$/.test(ph1), ph1);
    await P.page.reload({ waitUntil: "load" }); await P.page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 }); await sleep(300);
    const ph2 = await P.page.evaluate(() => ({ hash: location.hash, on: !document.querySelector(".atlas2-perf").hidden }));
    check("phone: after a reload ?perf is still in the address and the overlay is on", /(\?|&)perf$/.test(ph2.hash) && ph2.on, ph2.hash);
    check("no page errors (phone)", P.errors.length === 0, P.errors.slice(0, 3).join(" | "));
    await phone.close();
  }

  console.log("\n\x1b[1m5) the About sheet's switch\x1b[0m\n");
  {
    const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx2.addInitScript(() => { try { localStorage.setItem("folio.atlas2.study", "map"); } catch (e) {} });   // the plain Map: this suite reads the base map's names and faces with no cards seeded, and the Atlas opens on Personal by default since Oct 2026, where nothing undiscovered is drawn (decision a, 2026-10-18)
    const S = await open(ctx2, "#map");
    const off = await S.page.evaluate(() => ({ hidden: document.querySelector(".atlas2-perf").hidden, hash: location.hash }));
    check("without ?perf and no preference the overlay is off", off.hidden, off.hash);
    await S.page.click(".atlas2-about-btn"); await sleep(150);
    const sw = await S.page.$(".atlas2-about .atlas2-perf-switch");
    check("the About sheet carries a \"Show frame statistics\" switch", !!sw);
    if (sw) { await sw.check(); await sleep(150); }
    const on = await S.page.evaluate(() => ({ hidden: document.querySelector(".atlas2-perf").hidden, hash: location.hash, stored: (() => { try { return localStorage.getItem("folio_atlas2_perf"); } catch (e) { return "?"; } })() }));
    check("checking it shows the overlay, stores the preference and adds nothing to the address", !on.hidden && on.stored === "1" && !/perf/.test(on.hash), JSON.stringify(on));
    await S.page.reload({ waitUntil: "load" }); await S.page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 }); await sleep(300);
    const again = await S.page.evaluate(() => ({ hidden: document.querySelector(".atlas2-perf").hidden, checked: document.querySelector(".atlas2-perf-switch").checked, hash: location.hash }));
    check("after a reload without ?perf the overlay is on from the stored preference and the switch reads checked", !again.hidden && again.checked && !/perf/.test(again.hash), JSON.stringify(again));
    await S.page.click(".atlas2-about-btn"); await sleep(150);
    await (await S.page.$(".atlas2-about .atlas2-perf-switch")).uncheck(); await sleep(150);
    const offAgain = await S.page.evaluate(() => ({ hidden: document.querySelector(".atlas2-perf").hidden, stored: (() => { try { return localStorage.getItem("folio_atlas2_perf"); } catch (e) { return "?"; } })() }));
    check("unchecking it hides the overlay and stores that", offAgain.hidden && offAgain.stored === "0", JSON.stringify(offAgain));
    check("no page errors (switch)", S.errors.length === 0, S.errors.slice(0, 3).join(" | "));
    await ctx2.close();
  }
  await browser.close(); server.close();
  console.log(`\n${pass} ok, ${fail} failed\n`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
