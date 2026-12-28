/* A first visit on a phone, with the published content held until the first guess.
   Run with NODE_PATH pointing to Playwright, as for test-atlas-embed.js. */
"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");
const WE = require("./test-window-env.js");

(async () => {
  const server = await WE.serve(path.resolve(__dirname, ".."));
  // Loopback subdomain exercises the published-site branch of isDevOrigin().
  const base = server.base.replace("127.0.0.1", "folio.localhost");
  const browser = await WE.launch(chromium, { executablePath: process.env.FOLIO_CHROMIUM || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      reducedMotion: "reduce", serviceWorkers: "block" });
    page.setDefaultTimeout(90000);
    await page.clock.setFixedTime(new Date("2026-12-25T12:00:00Z"));
    const errors = [], requests = [];
    page.on("pageerror", (e) => errors.push(e.message));
    let publish;
    const pending = new Promise((resolve) => { publish = resolve; });
    await page.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === new URL(base).origin) { requests.push(url.pathname); return route.continue(); }
      if (!url.pathname.endsWith("/content_overrides")) return route.abort();
      const body = url.searchParams.get("select").includes("data,");
      if (body) await pending;
      return route.fulfill({ json: [{ updated_at: "first", ...(body ? { data: {} } : {}) }],
        headers: { "Access-Control-Allow-Origin": "*" } });
    });
    const ready = () => page.waitForFunction(() => {
      const api = document.querySelector("#findit2")?.parentElement._finditApi;
      return api && !api.waiting() && api.win()?.isSettled() && document.querySelector("#mgQ").textContent.length > 1;
    });
    const progress = () => page.evaluate(() => JSON.parse(localStorage.folio_v1).games.findit);
    async function guess(right) {
      await page.evaluate((correct) => {
        const api = document.querySelector("#findit2").parentElement._finditApi;
        const name = api.rounds()[0].n;
        const face = window.ATLAS_CARD_FACES.layers.world[correct ? name : name === "Egypt" ? "France" : "Egypt"];
        api.win().setView(face[1], face[2], 2);
      }, right);
      await ready();
      const r = await page.locator("#fi2Board").boundingBox();
      await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
      await page.tap("#mgConfirm");
    }

    await page.goto(base);
    // Home allows navigation after its timeout even though the content is still in flight.
    await page.click("#welcome-games");
    await page.waitForSelector("#g-findit");
    assert.deepEqual(requests.filter((s) => /glossary-(extra|sources)|topology\.bin|artefacts-extra/.test(s)), []);
    await page.locator("#g-findit").click();
    await ready();
    await guess(false);
    const hint = await page.textContent("#mgFeedback");
    assert.match(hint, /one more try/);
    const board = await page.$("#fi2Board");
    publish();
    await page.waitForFunction(() => localStorage.folio_cloud_ts_v1 === "first");
    assert.equal(await board.evaluate((el) => el.isConnected), true);
    assert.equal(await page.textContent("#mgFeedback"), hint);
    console.log("ok   a late first publish preserves the game and its first miss");

    await page.reload();
    await ready();
    assert.equal(await page.textContent("#mgFeedback"), hint);
    await guess(true);
    assert.equal(await page.textContent("#mgFeedback"), "Found it!");
    assert.deepEqual((await progress()).prog, ["2"]);
    await page.reload();   // before Next
    await ready();
    assert.equal(await page.textContent("#mgRound"), "Round 2 / 5");
    assert.equal(await page.textContent("#mgScore"), "1 found");
    console.log("ok   the second try, result and next round survive reloads");

    await page.evaluate(() => { location.hash = "howfar"; });
    await page.waitForSelector("#hfIn");
    await page.waitForFunction(() => document.querySelector("#howfar").parentElement._howfarApi?.win()?.isSettled());
    assert.deepEqual(requests.filter((s) => /\/atlas\/data\/(relief|biomes)|glossary-(extra|sources)/.test(s)), []);
    const old = await page.$("#hfBoard");
    await page.evaluate(() => {
      AtlasEmbed.setIdleMs(250);
      location.hash = "settings";
      // An observer left attached would keep postponing disposal.
      const id = setInterval(() => { const span = document.createElement("span"); document.body.append(span); span.remove(); }, 50);
      window.stopChanges = () => clearInterval(id);
    });
    await page.waitForFunction(() => AtlasEmbed.stats().live === 0, null, { timeout: 10000 });
    await page.evaluate(() => window.stopChanges());
    assert.equal(await old.evaluate((c) => c.width), 0);
    console.log("ok   both boards skip terrain and release the idle renderer despite page activity");

    // A fifth guess is stored before the player asks to see the score.
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.folio_v1);
      s.games.findit.prog.push("1", "0", "2", "1");
      localStorage.folio_v1 = JSON.stringify(s);
    });
    await page.goto(base + "#findit");
    await page.reload();
    await page.waitForSelector("#mgFeedback [data-gshare]");
    assert.equal(JSON.parse(await page.getAttribute("#mgFeedback [data-gshare]", "data-gshare")).g, "21021");
    const result = await progress();
    assert.ok(result.played && !result.prog && result.s === 4 && result.n === 5);
    await page.reload();
    await page.getByText("Played today", { exact: true }).first().waitFor();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.folio_v1).gameLog.findit.plays), 1);
    await page.click(".daily-review");
    await page.waitForSelector("#mgFeedback [data-place]");
    assert.equal(await page.locator("#mgFeedback [data-place]:not([data-practice])").count(), 5);
    await page.click('[data-place="0"]');
    assert.match(await page.textContent("#mgFeedback"), /second try/);
    await page.click("#mgNext");
    await page.click("[data-practice]");
    await ready();
    assert.match(await page.textContent("#mgRound"), /Unscored/);
    await guess(false);
    assert.deepEqual(await progress(), result);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.folio_v1).gameLog.findit.plays), 1);
    console.log("ok   a finished game restores all five places and practice preserves the score");

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => { location.hash = "home"; });
    await page.click("#welcome-dashboard");
    await page.waitForSelector("#b-term[data-k]");
    assert.deepEqual(errors, []);
    console.log("ok   the desktop term still loads");
  } finally { await browser.close(); server.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
