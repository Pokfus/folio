#!/usr/bin/env node
/* Default 2 — use the real first lesson, then make sure folding a collection never changes the goal.
   This runs as a signed-out visitor. Serve only local assets and exercise the offline fallbacks. */
const assert = require("node:assert/strict");
const path = require("node:path"), fs = require("node:fs");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, ".."), base = "http://folio.test/";

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, serviceWorkers: "block" });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => {
      const url = route.request().url();
      if (!url.startsWith(base)) return route.abort();
      const f = path.resolve(root, decodeURIComponent(new URL(url).pathname.slice(1)) || "index.html");
      if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return route.fulfill({ status: 404 });
      return route.fulfill({ path: f });
    });
    const $ = sel => page.locator(sel);
    const home = async () => {
      await page.goto(base + "#home");
      await $("#b-review").waitFor();
    };
    await page.goto(base + "#settings");
    await $('.theme-opt[data-theme="default2"]').click();
    await home();
    await page.reload();
    await $(".d2-head").waitFor();
    assert.equal(await $(".tabbar .tab:visible").count(), 5);
    assert.equal(await $('.tabbar .tab[aria-current="page"]').getAttribute("data-route"), "home");
    assert.equal(await $(".d2-search").getAttribute("href"), "#search");
    assert.equal(await $(".rv-addfirst,.home-week,.rv-legend").count(), 0);
    assert.equal(await $("[data-d2-subject]").count(), 3);
    const start = $('[data-d2-subject="col-8"]');
    await start.waitFor();
    for (const [width, height] of [[320, 620], [641, 780], [1024, 768], [1440, 900], [390, 844]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.fonts.ready);
      const box = await start.boundingBox(), bar = await $(".tabbar").boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= (bar ? bar.y : height), "first choice in view at " + width);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "fits " + width);
      const games = await $(".game-tile").evaluateAll(els => els.map(el => el.offsetTop));
      assert.ok(games.length === 4 && games[0] === games[1] && games[2] === games[3] && games[2] > games[0], "two by two at " + width);
    }
    console.log("ok    Default 2 persists, navigation fits and the lesson is visible from 320 to 1440px");
    await $("#d2How").click();
    await $(".folio-tour .tour-card").waitFor();
    await page.keyboard.press("Escape");
    await $("#d2How:focus").waitFor();
    assert.equal(await $("[data-d2-subject]").count(), 3);
    await $(".d2-records").click();
    assert.equal(await $(".gt-flipped").count(), 4);
    await $(".d2-records").click();
    assert.equal(await $(".gt-flipped").count(), 0);
    await $(".dq-pause").click();
    assert.match(await $(".dq-pause").innerText(), /resume/i);
    console.log("ok    Records and quote controls work with an offline connection");
    await start.click();
    await $("#reveal-btn").click();
    await $(".grade.easy").click();
    await page.waitForFunction(() => Object.keys(JSON.parse(localStorage.folio_v1).cards || {}).length > 0);
    await home();
    const resume = $("[data-d2-start]");
    await resume.waitFor();
    assert.match(await resume.innerText(), /Resume World History/i);
    const summary = await $(".d2-summary").innerText();
    assert.match(summary, /1 of 4 studied/);
    const chevron = $(".active-deck .dk-chev:visible").first();
    await chevron.click();
    assert.ok(await $(".active-deck[data-d2-subdeck]:visible").count() > 0);
    assert.equal(await $(".d2-summary").innerText(), summary);
    await chevron.click();
    assert.equal(await $(".d2-summary").innerText(), summary);
    await $(".d2-games-jump").click();
    assert.equal(await $(".games-head:focus").count(), 1);
    console.log("ok    Resume follows the actual deck and the daily goal survives expanding and folding it");
    assert.equal(await $(".d2-day").count(), 0, "compare days only once there is history");
    assert.match(await $(".d2-activity").innerText(), /1 answer\b/);
    await resume.click();
    for (let i = 2; i <= 4; i++) {
      await $("#reveal-btn").click();
      await $(".grade.easy").click();
      await page.waitForFunction(n => Object.keys(JSON.parse(localStorage.folio_v1).cards).length >= n, i);
    }
    await home();
    await $(".d2-optional").first().waitFor();
    assert.match(await $(".d2-goal").innerText(), /daily goal met/i);
    assert.equal(await $(".d2-track").getAttribute("aria-valuenow"), "4");
    assert.equal(await $(".d2-track").getAttribute("aria-valuemax"), "4");
    await $(".d2-optional").first().click();
    assert.equal(await chevron.getAttribute("aria-expanded"), "true");
    assert.equal(await $(".d2-track").getAttribute("aria-valuemax"), "4");
    console.log("ok    Optional practice keeps completed daily study intact");
    await $('.tabbar [data-route="account"]').click();
    await $(".d2-account-settings").click();
    await $('.theme-opt[data-theme="folio"]').click();
    await home();
    assert.equal(await $(".d2-head,.d2-study,.d2-records,.d2-quote").count(), 0);
    assert.equal(await $(".tabbar .tab:visible").count(), 6);
    assert.ok(await $(".active-deck:visible").count());
    assert.deepEqual(errors, []);
    console.log("ok    Switching back restores Folio and retains the deck");
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
