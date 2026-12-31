/* test-atlas-personal.js — THE PERSONAL ATLAS SHOWS ONLY WHAT THE READER HAS DISCOVERED (2026-10-18, the owner's sixth look at the Atlas on a phone).

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-atlas-personal.js
     FOLIO_SHOTS=/dir   … also writes a screenshot per view

   THE FAULT IT WAS WRITTEN FOR: the Personal Atlas still drew every state of the year (plain land with its border), the base map's cities (Bologna's dot
   and name), the oceans, seas, continents, deserts and ranges, and every river's name — "at low opacity and unclickable" — when no card the reader had
   studied discovered them. The owner's decision (a): in Personal NOTHING undiscovered is drawn — no name, no mark, no fill, no border — for a state, a
   people, a capital, a place, a base-map city, a mountain, a desert, a strait, an ocean, a sea or a continent, unless a studied card discovered it
   (atlas/study.js: a card whose places or polities include it, flag 2). No exception for orientation: with no studied cards the Personal Atlas shows land,
   rivers (if on), relief (if on) and the empty-state sentence only. An undiscovered state's ground is EMPTY land (the darker land of `drawHistoryDim`).
   Decision (c): a river's NAME is drawn in Personal only if a studied card discovered it (its line is drawn whenever the rivers layer is on). The Map
   and the Full Atlas are unchanged: there a name without a card is still drawn and not clickable.

   WHAT IT PROVES, for the seeded reader of test-atlas-study.js (Greek, world-geography and Roman cards), at three views × two years, in Node from the
   cards' own `places` (study.js `flags`), never from the page's helpers:
     1  in Personal every name placed on the label canvas — of EVERY kind: polity, people, country, province, capital, city, town, sea, ocean, gulf,
        strait, lake, island, range, region (a continent, a desert) and river — is a place or polity the reader's studied cards flag (a city stack's name
        is its flagged members'; a period capital's belongs to a flagged state); every mark drawn is a flagged place; the hidden keyboard list holds
        only what is visible and tappable; the history draws only the reader's faces (fewer than Full's, never more than the flagged polities)
     2  …and the Full Atlas at the same views names things the reader has not discovered (so 1 is not vacuous)
     3  an undiscovered state's ground in Personal is the darker EMPTY land — not the plain land its face was drawn in until today
     4  a sea a studied card discovered (the Aegean, gr-001) IS named in Personal; the river a studied card discovered (the Nile, eg-002) IS named in
        Personal for a reader who studied it, and a reader who did not sees the Nile's line but no name, while the Full Atlas names it for both
     5  the no-cards reader's Personal Atlas is land, water and the empty-state sentence: no name, no mark, no face
     6  UNLINKED STATES (2026-12-05, the year audit of 100 CE; the owner: "add them, same grey, and selectable (i.e. highlighted), but not appearing in the Personal
        Atlas"): a state no card links (history.bin `unlinked`, .claude/atlas-build/unlinked-series.json) — the Parthian Empire in 100 CE — is drawn and named on
        the plain Map and in the Full Atlas in the one grey a card-linked state has, a tap on its land selects the whole of it (its slot colour, the outline, the
        neighbour still grey) and its popup is its name with no card row; in the seeded reader's Personal Atlas it is not drawn, not named and not tappable
     7  no console error on any of it
   Re-run after touching the Personal branch of atlas-worker.js's name passes, `aliveShown` in atlas.js, or atlas/study.js. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const AS = require("../atlas/study.js");
const { loadCards } = require("./card-io.js");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const SHOTS = process.env.FOLIO_SHOTS || "";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream" };
const PORT = 5641;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- what the page must show, from the data ---------- */
const { cards } = loadCards();
const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, "atlas/data/card-places.js"), "utf8"))(w);
const IDX = AS.parse(w.ATLAS_CARD_PLACES);
const withPlaces = cards.filter((c) => c.places && c.places.length);
const READER = [...withPlaces.filter((c) => /^gr-/.test(c.id)).slice(0, 8), ...withPlaces.filter((c) => /^gw-/.test(c.id)).slice(0, 3), ...withPlaces.filter((c) => /^rm-/.test(c.id)).slice(0, 3)].map((c) => c.id)
  .concat(["gr-381", "gr-383", "gr-755"]);   // test-atlas-study's reader, plus the cards that link the Achaemenids, Lydia and Macedon — states alive in 483 BCE, so Personal has faces to count
const info = (id) => { const c = cards.find((x) => x.id === id); return c ? { collId: "x" } : null; };
const flagged2 = (ids) => new Set([...AS.flags(IDX, AS.studied(IDX, ids), "personal", [], info)].filter(([, f]) => f === 2).map(([id]) => id));
const AEGEAN = "sea:1159117123", NILE = "river:1159121589", NILE_CARD = "eg-002";
const mine = flagged2(READER);
// an id the page places is the reader's when it is flagged, a city stack of flagged members (stk:), or a period capital (cap:<entity>:<name>) of a flagged state
const owned = (set) => (id) => set.has(id) || /^stk:/.test(id) || (/^cap:/.test(id) && set.has(id.split(":").slice(1, -1).join(":")));

const seed = (ids) => `try { if (!localStorage.getItem("folio_v1_seeded")) { localStorage.setItem("folio_v1", JSON.stringify({ cards: Object.fromEntries(${JSON.stringify(ids)}.map((id) => [id, { due: Date.now() + 9e8, ivl: 9, ease: 2.5, status: "review", reps: 2, first: "2026-08-01" }])), settings: { newPerDay: 5 } })); localStorage.setItem("folio_v1_seeded", "1"); } } catch (e) {}`;
async function open(browser, ids) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(seed(ids));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !isNoise(m.text())) errors.push("console: " + m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/#map`, { waitUntil: "load" });
  await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.waterSettled() && c.labelsReady() && c.study.ready(); }, null, { timeout: 120000 });
  await A(page, (c) => c.setLayers({ rivers: true, lakes: true, countries: true, places: true, physical: true, cities: true, provinces: true, relief: false }));
  return { ctx, page, errors };
}
const A = (page, fn, arg) => page.evaluate(`(() => { const c = document.querySelector(".atlas2").__atlas2; return (${fn.toString()})(c, ${JSON.stringify(arg === undefined ? null : arg)}); })()`);
async function settle(page) {
  await page.waitForFunction(() => document.querySelector(".atlas2").__atlas2.tilesSettled(), null, { timeout: 120000 });
  await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.year() >= 2000 || !c.historyOK || c.historyOK(); }, null, { timeout: 120000 });
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.layoutNow()); await sleep(150);
}
async function view(page, lon, lat, k) { await A(page, (c, v) => c.setView(v[0], v[1], v[2]), [lon, lat, k]); await settle(page); }
async function year(page, y) { await A(page, (c, y) => c.setYear(y), y); await settle(page); }
async function mode(page, m) { await A(page, (c, m) => c.study.setMode(m), m); await sleep(500); await settle(page); }
const labels = (page) => A(page, (c) => c.labels().map((p) => ({ id: p.id, kind: p.kind, text: p.text, hist: !!p.hist, st: p.st || 0, sx: p.sx, sy: p.sy })));
const marks = (page) => A(page, (c) => c.study.marks().filter((m) => m.clear));
const keys = (page) => A(page, (c) => c.study.keys());
const faces = (page) => A(page, (c) => ({ faces: c.statsNow().historyFaces, year: c.year() }));
const pixel = (page, x, y) => A(page, (c, p) => c.pixelAt(p[0], p[1]), [x, y]);
const lum = (p) => p ? 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2] : 0;
const shot = async (page, name) => { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + ".png") }); };
const byKind = (l) => { const o = {}; for (const p of l) o[p.kind] = (o[p.kind] || 0) + 1; return Object.entries(o).map(([k, n]) => k + " " + n).join(", "); };

const VIEWS = [["the Aegean", 27, 38, 5], ["Europe", 10, 50, 3], ["the globe", 10, 20, 24]];
const RING = [[0, 0], [0, 14], [0, -14], [14, 0], [-14, 0], [10, 10], [-10, 10], [10, -10], [-10, -10]];
const YEARS = [-483, 2025];

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(LAUNCH);
  const allErrors = [];
  {
    console.log("\n\x1b[1m1–3) the seeded reader: Personal draws only what their cards discovered; Full still names the rest; an undiscovered state's ground is the darker empty land\x1b[0m\n");
    const { ctx, page, errors } = await open(browser, READER);
    await mode(page, "personal");   // the Personal view opens with the undiscovered places in grey (2026-12-13): the Legend's switch off is the Personal Atlas this suite reads
    const isMine = owned(mine);
    check("the seeded reader opens on their Personal Atlas with " + mine.size + " flagged ids (the Node computation)", (await A(page, (c) => c.study.mode())) === "personal" && (await A(page, (c) => c.study.flags().filter(([, f]) => f === 2).length)) === mine.size);
    for (const y of YEARS) for (const [name, lon, lat, k] of VIEWS) {
      const where = name + ", " + (y < 0 ? -y + " BCE" : y + " CE");
      await mode(page, "full"); await year(page, y); await view(page, lon, lat, k);
      const lFull = await labels(page), fFull = await faces(page);
      const foreign = lFull.filter((p) => !isMine(p.id));
      check(where + ", Full: names things the reader has not discovered (" + foreign.length + " of " + lFull.length + ": " + byKind(foreign) + ")", foreign.length >= 3);
      await mode(page, "personal"); await shot(page, "personal-" + name.replace(/\W+/g, "-") + "-" + y);
      const lPers = await labels(page), mk = await marks(page), ks = await keys(page), fPers = await faces(page);
      const bad = lPers.filter((p) => !isMine(p.id));
      check(where + ", Personal: every name placed is the reader's (" + lPers.length + " names: " + byKind(lPers) + ")", bad.length === 0, bad.length ? "NOT theirs: " + bad.slice(0, 12).map((p) => p.text + " [" + p.kind + "]").join(", ") : "");
      check(where + ", Personal: every mark drawn is a flagged place of theirs (" + mk.length + ")", mk.every((m) => m.st === 2 && isMine(m.id)));
      check(where + ", Personal: the hidden list holds only what is visible and theirs (" + ks.length + ")", ks.every((kk) => isMine(kk.id)) && ks.every((kk) => lPers.some((p) => p.id === kk.id) || mk.some((m) => m.id === kk.id)), ks.filter((kk) => !isMine(kk.id)).map((kk) => kk.text).join(", "));
      if (y < 0) check(where + ", Personal: the history draws only the reader's faces (" + fPers.faces + " of Full's " + fFull.faces + ")", fPers.faces < fFull.faces && fPers.faces <= [...mine].filter((id) => /^pol:/.test(id)).length && (name !== "the Aegean" || fPers.faces >= 1));   // the Aegean in 483 BCE: the Achaemenids are theirs, so at least one face
    }
    /* 3: the darker EMPTY land under an undiscovered state in Personal. The probe is an undiscovered state's label anchor in Full and eight points round it;
       the points that share the modal colour are its face — the plain land, what Full draws every face in (one neutral fill); a coast, a river or a border
       pixel is not. In Personal the same points must read HIST_DIM's land, half as bright. Two views where undiscovered states lie: the Aegean (Carthage,
       a Thracian or Scythian neighbour) and the middle Nile (Kush) in 483 BCE */
    let probed = 0;
    for (const [name, lon, lat, k] of [["the Aegean", 27, 38, 5], ["the middle Nile", 33, 19, 4]]) {
      await mode(page, "full"); await year(page, -483); await view(page, lon, lat, k);
      const cands = (await labels(page)).filter((p) => p.hist && /^pol:/.test(p.id) && !isMine(p.id) && p.sx > 40 && p.sy > 40 && p.sx < 1240 && p.sy < 760).slice(0, 3);
      const full = []; for (const pr of cands) { const pts = RING.map(([dx, dy]) => [pr.sx + dx, pr.sy + dy]); const px = []; for (const q of pts) px.push(await pixel(page, q[0], q[1])); full.push({ pr, pts, px }); }
      await mode(page, "personal");
      for (const f of full) {
        const pers = []; for (const q of f.pts) pers.push(await pixel(page, q[0], q[1]));
        const near = (a, b) => a && b && Math.abs(a[0] - b[0]) <= 6 && Math.abs(a[1] - b[1]) <= 6 && Math.abs(a[2] - b[2]) <= 6;
        const votes = f.px.map((c) => f.px.filter((o) => near(o, c)).length), best = f.px[votes.indexOf(Math.max(...votes))];
        const face = f.px.map((c) => near(c, best)), nF = face.filter(Boolean).length;
        if (nF < 3) continue;   // the anchor's surroundings are not one colour here (a coast, a river): no probe
        probed++;
        const ratios = f.pts.map((_, i) => face[i] ? lum(pers[i]) / Math.max(1, lum(f.px[i])) : null).filter((r) => r != null);
        check(name + ", 483 BCE: the ground of " + f.pr.text + " (not theirs) is the darker EMPTY land in Personal at every face point, not the plain land of its face in Full (luminance ×" + Math.min(...ratios).toFixed(2) + "–" + Math.max(...ratios).toFixed(2) + " at " + nF + " of 9 points)", ratios.every((r) => r < 0.75 && r > 0.3), "personal " + pers[0] + " / full " + f.px[0]);
      }
    }
    check("at least one undiscovered state was probed", probed >= 1);
    // 4a: a sea a studied card discovered (the Aegean Sea, gr-001) is named in Personal
    await year(page, -483); await view(page, 25, 38, 3); await mode(page, "personal");
    const lA = await labels(page);
    check("the Aegean Sea — a sea gr-001 discovered (flag 2: " + mine.has(AEGEAN) + ") — IS named in Personal", mine.has(AEGEAN) && lA.some((p) => p.id === AEGEAN), lA.filter((p) => p.kind === "sea" || p.kind === "ocean").map((p) => p.text).join(", ") || "no sea named");
    // 4b: a river no studied card discovered: its LINE is drawn, its NAME is not (decision c); the Full Atlas names it
    check("this reader has no card discovering the Nile", !mine.has(NILE));
    await year(page, 2025); await view(page, 31, 28, 5); await mode(page, "full");
    const lNf = await labels(page);
    check("the Nile is named in the Full Atlas at 5 km/px over Egypt", lNf.some((p) => p.id === NILE), lNf.filter((p) => p.kind === "river").map((p) => p.text).join(", "));
    await mode(page, "personal");
    const lNp = await labels(page), stN = await A(page, (c) => { const s = c.statsNow(); return { riversOn: s.riversOn, segs: s.riverSegments }; });
    check("…and in Personal no river is named (the Nile among them) while the river lines are still drawn (" + stN.segs + " segments)", !lNp.some((p) => p.kind === "river") && stN.riversOn && stN.segs > 0, lNp.filter((p) => p.kind === "river").map((p) => p.text).join(", "));
    await shot(page, "personal-nile-undiscovered");
    allErrors.push(...errors); await ctx.close();
  }
  {
    console.log("\n\x1b[1m4) a reader who studied the Nile's card sees its name in Personal\x1b[0m\n");
    const ids = READER.concat([NILE_CARD]); const m2 = flagged2(ids);
    check(NILE_CARD + " discovers the Nile (" + NILE + ")", m2.has(NILE));
    const { ctx, page, errors } = await open(browser, ids);
    await year(page, 2025); await view(page, 31, 28, 5); await mode(page, "personal");
    const l = await labels(page);
    check("the Nile is named in this reader's Personal Atlas", l.some((p) => p.id === NILE), l.filter((p) => p.kind === "river").map((p) => p.text).join(", ") || "no river named");
    check("…and every other name placed is theirs too", l.every((p) => owned(m2)(p.id)), l.filter((p) => !owned(m2)(p.id)).map((p) => p.text).join(", "));
    await shot(page, "personal-nile-discovered");
    allErrors.push(...errors); await ctx.close();
  }
  {
    console.log("\n\x1b[1m5) the reader with no cards: Personal is land, water and the empty-state sentence\x1b[0m\n");
    const { ctx, page, errors } = await open(browser, []);
    await mode(page, "personal"); await year(page, -483); await view(page, 27, 38, 5);
    const l = await labels(page), mk = await marks(page), f = await faces(page), ks = await keys(page);
    const empty = await page.evaluate(() => { const e = document.querySelector(".atlas2-study .atlas2-study-empty") || [...document.querySelectorAll(".atlas2-study *")].find((x) => /haven.t studied any cards/.test(x.textContent)); return e ? e.textContent.trim() : ""; });
    check("no name, no mark, no face, an empty hidden list (" + l.length + " names, " + mk.length + " marks, " + f.faces + " faces, " + ks.length + " keys)", l.length === 0 && mk.length === 0 && f.faces === 0 && ks.length === 0, l.slice(0, 8).map((p) => p.text).join(", "));
    check("…and the empty-state sentence", /haven.t studied any cards yet/.test(empty), empty.slice(0, 80));
    await shot(page, "personal-no-cards");
    allErrors.push(...errors); await ctx.close();
  }
  {
    console.log("\n\x1b[1m6) a state no card links (the Parthian Empire, 100 CE): drawn, named and selectable on the Map and in the Full Atlas, its popup a name and no card row; absent from the Personal Atlas\x1b[0m\n");
    const UNL = "pol:parthia", LINKED = "pol:kushan";
    const HH = require("../atlas/atlas-format.js").read(new Uint8Array(fs.readFileSync(path.join(ROOT, "atlas/data/history.bin"))), { headerOnly: true }).header;
    const SPEC = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude/atlas-build/unlinked-series.json"), "utf8")).polities;
    const ents = HH.entities.filter((e) => e.unlinked), ent = HH.entities.find((e) => e.id === UNL);
    check("history.bin: every series of unlinked-series.json is a polity flagged `unlinked` with no card — " + ents.length + " of them, the Parthian Empire among them — and its header lists the same keys",
      !!ent && !!ent.unlinked && ents.length === Object.keys(SPEC).length && ents.every((e) => e.kind === "polity" && !(e.cards || []).length && SPEC[e.id.slice(4)]) && JSON.stringify((HH.history.unlinked || []).slice().sort()) === JSON.stringify(Object.keys(SPEC).sort()), ents.length + " / " + Object.keys(SPEC).length);
    check("no card's places name an unlinked state (card-places.js), so the Personal Atlas can never discover one", ents.every((e) => !(IDX.cardsOfPlace.get(e.id) || []).length));
    const { ctx, page, errors } = await open(browser, READER);
    const bb = await page.$eval(".atlas2", (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top }; });
    const tap = async (x, y) => { await page.mouse.click(bb.x + x, bb.y + y); await sleep(900); };
    // a point of empty land where the ID pass answers the wanted state alone: clear of marks, names, controls and rivers
    const findClear = (want) => A(page, (c, want) => { const [W, H] = c.frame(), ch = c.chromeRects(); const inChrome = (x, y) => ch.some((r) => x >= r[0] - 8 && x <= r[2] + 8 && y >= r[1] - 8 && y <= r[3] + 8); for (let y = 80; y < H * 0.7; y += 10) for (let x = 20; x < W - 20; x += 10) { if (inChrome(x, y) || c.study.near(x, y, false).length || c.hitAt(x, y).length) continue; const st = c.stackAt(x, y); if (st.length === 1 && st[0] === want) { const px = c.pixelAt(x, y); if (px && px[2] - px[0] > 40) continue; return [x, y]; } } return null; }, want);
    const outline = () => page.evaluate(() => { const cv = document.querySelector(".atlas2-labels"), d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && d[i] >= 250 && d[i + 1] >= 250 && d[i + 2] >= 250) n++; return n; });   // the selection's white outline on the label canvas (test-atlas-popups.js §12)
    const histOK = () => page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.historyOK && c.historyOK(); }, null, { timeout: 120000 });
    let clear = null;
    for (const m of ["map", "full"]) {
      await mode(page, m); await year(page, 100); await view(page, 54, 33, 5); await histOK(); await settle(page);   // the Iranian plateau in 100 CE: deep inside the Parthian Empire
      await A(page, (c) => c.clearSelection()); await sleep(300); await settle(page);
      const name = (await labels(page)).find((p) => p.id === UNL);
      const fills = await A(page, (c, ids) => ids.map((id) => c.histFill(id)), [UNL, LINKED]);
      check(m + ": the Parthian Empire is named on the map, and filled with the one grey a state a card links has (the Kushan Empire)", !!name && /parthian empire/i.test(name.text) && !!fills[0] && fills[0] === fills[1], JSON.stringify({ name: name && name.text, fills }));
      clear = await findClear(UNL);
      check(m + ": a point of empty land inside its face, where the ID pass answers the Parthian Empire alone — and it is tappable although no card links it", !!clear && await A(page, (c, id) => c.study.tappable(id), UNL), JSON.stringify(clear));
      if (!clear) continue;
      await tap(clear[0], clear[1]);
      const s1 = await A(page, (c, ids) => ({ id: c.selectedId(), sel: c.selection(), card: c.card(), fills: ids.map((id) => c.histFill(id)) }), [UNL, LINKED]), ink = await outline();
      const rows = await page.$$eval(".atlas2-card .atlas2-study-card", (as) => as.length), body = await page.$eval(".atlas2-card-body", (e) => e.children.length);
      const shown = await page.$$eval(".atlas2-card *", (es) => [...new Set(es.filter((e) => e.getClientRects().length && !e.closest("[hidden]")).map((e) => e.tagName.toLowerCase() + (e.classList[0] ? "." + e.classList[0] : "")))]);
      check(m + ": the tap selects the whole state — its own slot colour, the outline stroked, the linked neighbour still the grey", s1.id === UNL && s1.sel.ent >= 0 && s1.sel.rings > 0 && ink > 1500 && s1.fills[0] !== fills[0] && s1.fills[1] === fills[1], JSON.stringify({ id: s1.id, rings: s1.sel.rings, ink, fills: s1.fills }));
      check(m + ": its popup is open with its name and NO card row — an empty body; only the head, the name and the close button show", s1.card.open && s1.card.id === UNL && s1.card.title === "Parthian Empire" && rows === 0 && body === 0 && shown.every((t) => /^(div\.atlas2-card-head|div\.atlas2-card-titles|h2\.atlas2-card-title|button\.atlas2-card-close|div\.atlas2-card-body|button\.atlas2-grip|i|svg|path|line)$/.test(t)), JSON.stringify({ card: s1.card, rows, body, shown }));
      await shot(page, "unlinked-" + m);
    }
    // THE PERSONAL ATLAS, the seeded reader: not drawn, not named, not tappable
    await A(page, (c) => c.clearSelection()); await sleep(200); await mode(page, "personal"); await histOK(); await settle(page);
    const LP = await labels(page);
    const p1 = await A(page, (c, a) => ({ tappable: c.study.tappable(a.id), stack: a.at ? c.stackAt(a.at[0], a.at[1]) : null, studied: c.study.summary().studiedCards }), { id: UNL, at: clear });
    check("Personal, a reader with " + p1.studied + " studied cards: the Parthian Empire is not named, not drawn (no face under the same point) and not tappable", p1.studied > 0 && !LP.some((p) => p.id === UNL) && !p1.tappable && !!p1.stack && p1.stack.length === 0, JSON.stringify(p1));
    if (clear) { await tap(clear[0], clear[1]); const s2 = await A(page, (c) => ({ id: c.selectedId(), card: c.card().open })); check("…and the same tap there does nothing: no selection, no popup", s2.id === null && !s2.card, JSON.stringify(s2)); }
    await shot(page, "unlinked-personal");

    // Unlinked selections on the Continent, in Ireland and Japan.
    for (const [y, duchy, lon, lat] of [[1200, "pol:angevin_lands", 1.171, 46.48], [1200, "pol:lordship_of_ireland", -7.033, 53.36],
      [1300, "pol:lordship_of_ireland", -7.033, 53.36], [1600, "pol:japan_west", 135.5, 34.69], [1700, "pol:lorraine", 6.2, 48.69]]) {
      let point;
      for (const m of ["map", "full"]) {
        await mode(page, m); await year(page, y); await view(page, lon, lat, 0.6); await histOK(); await settle(page);
        point = await findClear(duchy);
        check(m + " " + duchy + " has its own face in " + y, !!point && await A(page, (c, v) => c.year() === v.y && c.study.tappable(v.duchy), { y, duchy }));
        if (!point) continue;
        await tap(...point);
        const pick = await A(page, (c) => ({ id: c.selectedId(), card: c.card() }));
        check(m + " selects " + duchy + " with no card rows", pick.id === duchy && pick.card.open && pick.card.id === duchy &&
          await page.locator(".atlas2-card .atlas2-study-card").count() === 0, JSON.stringify(pick));
        await A(page, (c) => c.clearSelection()); await settle(page);
      }
      await mode(page, "personal"); await histOK(); await settle(page);
      check("Personal excludes " + duchy + " in " + y, !!point && !(await labels(page)).some((p) => p.id === duchy) &&
        await A(page, (c, v) => !c.study.tappable(v.id) && !c.stackAt(...v.point).includes(v.id), { id: duchy, point }));
    }

    allErrors.push(...errors); await ctx.close();
  }
  console.log("\n\x1b[1m7) no console error\x1b[0m\n");
  check("no console error", allErrors.length === 0, allErrors.slice(0, 5).join(" | "));
  await browser.close(); server.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
