#!/usr/bin/env node
/* test-findit-areas.js — Find it scores a desert, a plain, a large lake or a large island on its OUTLINE (2027-01-01, on a report: a tap in the middle of the Arabian Desert was wrong)

     NODE_PATH=… node .claude/test-findit-areas.js [screenshot-dir]

   One game on a phone. Its rounds are swapped for place rounds of our own before each is shown, and each is played with a real tap and the Guess button. The tap of the report is the first.
   Re-run after touching `fi2LandRings`, `fi2WaterRings` or `commit` in atlas/atlas-windows.js, `ECO` / `askRow` in build-area-outlines.js, or gw-915's locator. */
"use strict";
const path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const WE = require("./test-window-env.js");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {}, SHOTS = process.argv[2] || "";
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? "  ok    " : "  FAIL  ") + n + (x ? "  [" + x + "]" : "")); };
const CARDS = new Map(require("./card-io.js").loadCards().cards.map((c) => [c.id, c]));
/* card, where the tap goes, whether it is right, the rule line the round must show */
const ROUNDS = [
  ["gw-915", [45.5, 23.6], true, null, "the report's own tap, central Arabia"],
  ["gw-915", [30, 23], false, "Tap inside it", "a tap in Egypt"],
  ["gw-912", [19.5, -26.5], true, "Tap inside it", "the south-west Kalahari, far from its point"],
  ["gw-304", [49.3, -13.5], true, "Tap inside it", "the north of Madagascar"],
  ["gw-807", [35.5, 31.5], true, "Tap within 150 km", "the Dead Sea, smaller than the circle: the point rule"],
];
(async () => {
  const srv = await WE.serve(path.resolve(__dirname, ".."), 5647), browser = await WE.launch(chromium, LAUNCH), errors = [];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await ctx.addInitScript(() => { for (const k of ["folio_tour_v1", "folio_atlas_tour_v1", "folio_library_tour_v1"]) localStorage.setItem(k, "1"); });
  const page = await ctx.newPage(); page.on("pageerror", (e) => errors.push(String(e))); page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text()) && !/WebGL|GL_/.test(m.text())) errors.push(m.text()); });
  await page.goto(srv.base + "#findit"); await page.waitForFunction(() => { const q = document.querySelector("#mgQ"); return q && q.textContent.length > 3 && document.querySelector("#findit2"); }, null, { timeout: 120000 });
  const swap = (i) => { const c = CARDS.get(ROUNDS[i][0]); return page.evaluate(([i, r]) => { const h = [...document.querySelectorAll("*")].find((e) => e._finditApi); h._finditApi.rounds()[i] = r; }, [i, { kind: "point", n: c.answer, lon: c.locator.at[0], lat: c.locator.at[1], tol: 150, cap: false, ids: [c.id], year: 2027 }]); };
  const settle = () => page.waitForFunction(() => { const h = [...document.querySelectorAll("*")].find((e) => e._finditApi), w = h && h._finditApi.win(); return w && w.isSettled(); }, null, { timeout: 30000 });
  await settle(); await swap(0);
  for (let i = 0; i < ROUNDS.length; i++) {
    const [id, ll, want, rule, what] = ROUNDS[i], name = CARDS.get(id).answer;
    if (rule) { const cue = await page.textContent("#fiCue"); check(name + ": the rule line", cue.startsWith(rule), cue); }
    await page.evaluate((ll) => { const h = [...document.querySelectorAll("*")].find((e) => e._finditApi); h._finditApi.win().setView(ll[0], ll[1], 2.8); }, ll); await settle();
    const p = await page.evaluate((ll) => { const h = [...document.querySelectorAll("*")].find((e) => e._finditApi), q = h._finditApi.win().api.project(ll[0], ll[1]), b = document.getElementById("fi2Board").getBoundingClientRect(); return [b.left + q[0], b.top + q[1]]; }, ll);
    await page.touchscreen.tap(p[0], p[1]); await page.click("#mgConfirm"); await page.waitForTimeout(300);
    const fb = await page.textContent("#mgFeedback");
    check(name + ": " + what + " is " + (want ? "found" : "a miss"), want ? /Found it/.test(fb) : /km away/.test(fb), fb.slice(0, 80));
    if (!want) { await page.touchscreen.tap(p[0], p[1]); await page.click("#mgConfirm"); await page.waitForTimeout(300); }
    await settle(); if (SHOTS) { await page.waitForTimeout(1000); await page.screenshot({ path: path.join(SHOTS, "findit-" + i + ".png") }); }
    if (i + 1 < ROUNDS.length) { await swap(i + 1); await page.click("#mgNext"); await page.waitForTimeout(400); await settle(); }
  }
  check("no page errors", !errors.length, errors.slice(0, 2).join(" | "));
  await browser.close(); srv.close(); console.log("\n" + pass + " ok, " + fail + " failed"); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
