#!/usr/bin/env node
/* test-card-page-extras.js — things added on 2026-12-12 while going through wh-001 (Prehistory) and wh-003 (Stone Age) as a first-time reader:
     1. AN ANCIENT CARD'S "EGYPT" OPENS ANCIENT EGYPT (`GLOSS_REDIRECT_ANCIENT`, `cardIsAncient` in app.js): Mitanni (wh-200, c. 1550–1350 BCE)
        links Ancient_Egypt; Nabta Playa (wh-154, from 8600 BCE, before the redirect's period) and the Scramble for Africa (wh-827, 1880–1914) links the present-day country.
     2. THINK IT THROUGH ON THE CARD PAGE (`mountCardBack`'s `opts.elab`): #card/wh-001 shows its three questions, folded.
     3. wh-001 quotes a book on the Library's shelf (Lucretius) and links both words of "Shang China".
     4. A LOCATOR'S LEGEND LINE AND FRAME (`cardLocator` `note`, `frame`): the line stands above wh-001's window, which carries data-map-frame;
        its regions are equal italic labels and Lomekwi an `also` place with role "site".
   Uses playwright (NODE_PATH, as CI). */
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
  await new Promise((r) => srv.listen(8824, r));
  const b = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  const page = await b.newPage({ viewport: { width: 900, height: 1000 } });
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  const open = async (id) => {
    await page.goto("http://127.0.0.1:8824/#card/" + id); await page.reload();
    await page.waitForFunction(() => document.querySelector("#cpgBack .abstract .ttip"), null, { timeout: 60000 });
    await page.waitForTimeout(600);
  };
  /* how many sources a card carries, read off the card (2026-12-22): the World History audits of December 2026 (docs/full-audits/wh-001-100.md, wh-101-200.md) added
     sources and moved markers, and a count typed here goes stale each time while the guard is that a table's marker points INSIDE the card's own list */
  const nsrc = (id) => page.evaluate((id) => { const c = (window.CARD_DATA || []).find((x) => x.id === id); return (c && c.sources || []).length; }, id);
  const inList = async (id, fns) => { const n = await nsrc(id); return n >= 5 && fns.every((x) => x >= 1 && x <= n); };
  const egypt = () => page.evaluate(() => [...document.querySelectorAll("#cpgBack .abstract .ttip")].filter((s) => s.textContent === "Egypt").map((s) => s.dataset.k));

  await open("wh-200");
  const a = await egypt();
  check("an ancient card's Egypt opens Ancient_Egypt (wh-200)", a.length && a.every((k) => k === "Ancient_Egypt"), JSON.stringify(a));
  await open("wh-154");
  const n = await egypt();
  check("a card older than the redirect's period keeps the country (wh-154, 8600 BCE)", n.length && n.every((k) => k === "Egypt"), JSON.stringify(n));
  await open("wh-827");
  const m = await egypt();
  check("a modern card's Egypt keeps the country (wh-827)", m.length && m.every((k) => k === "Egypt"), JSON.stringify(m));

  await open("wh-001");
  const d = await page.evaluate(() => {
    const q = document.querySelector("#cpgBack .card-quote");
    const host = document.querySelector("#cpgBack .card-loc .map-card, #cpgBack .card-loc [data-map-frame]");
    return {
      elab: document.querySelectorAll("#cpgBack .elab details.elab-item").length,
      elabOpen: document.querySelectorAll("#cpgBack .elab details[open]").length,
      elabBeforeBg: !!document.querySelector("#cpgBack .elab + .bg-head, #cpgBack .elab ~ .bg-head"),
      quote: q ? q.querySelector("blockquote").textContent : "",
      quoteBtn: q ? !!q.querySelector(".cq-go") : true,
      note: (document.querySelector("#cpgBack .card-loc .loc-key") || {}).textContent || "",
      frame: !!document.querySelector("#cpgBack .card-loc [data-map-frame]"),
      swatch: !!document.querySelector("#cpgBack .card-loc .loc-key .wk-sw"),
      shang: [...document.querySelectorAll("#cpgBack .abstract .ttip")].map((s) => s.textContent + "=" + s.dataset.k).filter((x) => /Shang|China/.test(x)),
      links: [...document.querySelectorAll("#cpgBack .abstract .ttip")].map((s) => s.textContent + "=" + s.dataset.k),
    };
  });
  check("the card page shows Think it through: three questions, all folded", d.elab === 3 && d.elabOpen === 0, JSON.stringify(d));
  check("…above the Background head", d.elabBeforeBg);
  check("wh-001 quotes Lucretius from the Library, with its Library button", /Shows us a footprint/.test(d.quote) && d.quoteBtn, d.quote.slice(0, 60));
  check("the locator's legend line stands above the window", /Where writing was first invented/.test(d.note), d.note.slice(0, 60));
  check("the locator's frame reaches the window", d.frame);
  check("…and the legend line opens on the gold swatch, as the other legends do", d.swatch);
  check("wh-001's Shang China links both words", d.shang.join() === "Shang=Shang_dynasty,China=China", JSON.stringify(d.shang));
  check("wh-001 links Zapotec glyphs and its hand-linked English", d.links.includes("Zapotec glyphs=Zapotec_script") && d.links.includes("English=English_language"), JSON.stringify(d.links));
  /* a locator's `also` place with role "site" is drawn in the card's gold (cardLocator, atlas-windows.js alsoAt), and the main name may be empty so every region is the same italic label */
  await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap && h._folioMap.ready && h._folioMap.ready(); }, null, { timeout: 120000 });
  await page.waitForTimeout(2500);
  const px = await page.evaluate(() => {
    const h = document.querySelector(".card-loc .map-card"), cv = h.querySelector("canvas"), names = h._folioMap.boxes().names;
    const lk = names.find((n) => n.text === "Lomekwi");
    return { names: names.map((n) => n.text), poster: names.filter((n) => /MESOPOTAMIA/.test(n.text)).length, lk: !!lk };
  });
  check("the window names Lomekwi and the regions, none in capitals (no poster name)", px.lk && px.names.includes("Mesopotamia") && px.names.includes("Egypt") && !px.poster, JSON.stringify(px));
  /* 5. AN EXAMPLE TABLE WITH ITS OWN LABEL AND FOOTNOTES IN ITS CELLS (cardExampleHTML `label`, wh-003), and a date-line row pinned to one source (dateCites) */
  await open("wh-003");
  const t = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    return {
      label: ex ? ex.querySelector(".label").textContent : "",
      rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      bold: ex ? ex.querySelectorAll("td b").length : 0,
      fns: ex ? [...ex.querySelectorAll("td sup.fn")].map((x) => x.textContent.trim()) : [],
      escaped: ex ? /&lt;|<b>|<sup/.test(ex.textContent) : true,
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      bronze: [...document.querySelectorAll("#cpgBack .dt-v")].map((v) => v.textContent).find((x) => /3300/.test(x)) || "",
    };
  });
  check("wh-003's table is labelled by its own label, not 'Example'", t.label === "Two ways to divide it", t.label);
  check("…five rows, the division names bold", t.rows === 5 && t.bold === 8, JSON.stringify(t));
  check("…and its cells' footnote markers are numbered with the card's sources", t.fns.length === 8 && t.fns.every((x) => /^\d+$/.test(x)) && t.fns.includes("16"), JSON.stringify(t.fns));
  check("…with no markup shown as text", !t.escaped);
  check("wh-003 quotes Darwin from the Library", /grinding chipped flints/.test(t.quote), t.quote.slice(0, 60));
  const endDate = await page.evaluate(() => window.FolioEraText("3300 BCE, region by region"));
  check("wh-003's Ended row cites source 13 only (dateCites)", t.bronze.trim().replace(/\s*13$/, "13").endsWith(endDate + "13"), t.bronze);
  /* 6. wh-004: the family table, the Skull link, the hand links, the Chimpanzee term, the data section's pinned citation */
  await open("wh-004");
  const h = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const all = [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k);
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      nsrc: document.querySelectorAll("#cpgBack .sources li, #cpgBack .src-list li").length,
      all, sp: [...document.querySelectorAll("#cpgBack .dt-v")].map((v) => v.textContent).find((x) => /300,000/.test(x)) || "",
    };
  });
  check("wh-004's table: the human family, eight rows", h.label === "The human family, oldest first" && h.rows === 8, JSON.stringify(h).slice(0, 200));
  check("…every footnote in it resolves to one of the card's own sources", h.fns.length > 20 && await inList("wh-004", h.fns), JSON.stringify(h.fns));
  check("wh-004 links Skull (now a general entry, 2026-12-12), Omo_remains, Lactase_persistence, Hominini and Chimpanzee", ["Skull", "Omo_remains", "Lactase_persistence", "Hominini", "Chimpanzee"].every((k) => h.all.includes(k)), JSON.stringify(h.all));
  check("wh-004's 'Our species' row cites source 2 only", /years ago\s*2$/.test(h.sp.trim()), h.sp);
  /* 7. A TABLE'S CELLS ARE GLOSSARY-LINKED, one pass each (2026-12-12): every hominin of wh-004's table, even those the Background linked */
  const cells = await page.evaluate(() => [...document.querySelectorAll("#cpgBack .card-example td .ttip")].map((s) => s.dataset.k));
  check("wh-004's table links each hominin in its own cell", ["Sahelanthropus", "Ardipithecus", "Australopithecus", "Paranthropus", "Homo_habilis", "Homo_erectus", "Neanderthal", "Homo_sapiens"].every((k) => cells.includes(k)), JSON.stringify(cells));
  check("wh-004's Background links the new terms Paleoanthropology, Great_ape and Bipedalism (the gorilla left the text in the December 2026 audit)", ["Paleoanthropology", "Great_ape", "Bipedalism"].every((k) => h.all.includes(k)), JSON.stringify(h.all));
  /* 8. wh-035 (2026-12-12): Neanderthals beside us, the Denisovans in the question, Darwin, the hand and alias links */
  await open("wh-035");
  const nd = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      q: (document.querySelector("#cpgFront, .card-front, #cpgBack") || {}).textContent || "",
    };
  });
  check("wh-035's table: Neanderthals beside us, six rows", nd.label === "Neanderthals beside us" && nd.rows === 6, JSON.stringify(nd).slice(0, 200));
  check("…its footnotes resolve to the card's 22 sources", nd.fns.length >= 12 && nd.fns.every((x) => x >= 1 && x <= 22), JSON.stringify(nd.fns));
  check("wh-035 quotes Jung on the time since the Neanderthals", /eighty generations[\s\S]*Neandertalensis/.test(nd.quote), nd.quote.slice(0, 60));
  check("wh-035 links Mousterian, Archaic_human_admixture, Homo_sapiens (alias 'modern humans'), Brow_ridge and Denisovan", ["Mousterian", "Archaic_human_admixture", "Homo_sapiens", "Brow_ridge", "Denisovan", "Arthritis"].every((k) => nd.all.includes(k)), JSON.stringify(nd.all));
  /* 9. wh-042 (2026-12-12): the routes window with arrows and date boxes, Darwin on one species, the hand links, no Skull switch-off left */
  await open("wh-042");
  const hs = await page.evaluate(() => {
    const host = document.querySelector("#cpgBack [data-map-routes]");
    let tags = []; try { tags = JSON.parse(host.getAttribute("data-map-tags") || "[]"); } catch (e) {}
    return {
      routes: host ? host.getAttribute("data-map-routes").split(";").length : 0, arrows: host ? host.getAttribute("data-map-arrows") : null, curve: host ? host.getAttribute("data-map-curve") : null, styles: host ? host.getAttribute("data-map-route-styles") || "" : "", tags,
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
    };
  });
  check("wh-042's window: 19 curved routes with arrows, the sea legs styled", hs.routes === 19 && hs.arrows === "1" && hs.curve === "1" && hs.styles.split(",").length === 19 && hs.styles.split(",").filter((x) => x.includes("w")).length === 6, JSON.stringify(hs).slice(0, 200));
  check("…and 15 date boxes, each a short text with its offset", hs.tags.length === 15 && hs.tags.every((g) => g.length === 5 && typeof g[2] === "string" && g[2].length <= 40), JSON.stringify(hs.tags).slice(0, 200));
  check("wh-042 quotes Darwin on man spreading step by step", /step by step over the face of the earth/.test(hs.quote), hs.quote.slice(0, 60));
  check("wh-042 links Omo_remains, Recent_African_origin, Neolithic_Revolution, Carl_Linnaeus, Misliya_Cave and Melanesia", ["Omo_remains", "Recent_African_origin_of_modern_humans", "Neolithic_Revolution", "Carl_Linnaeus", "Misliya_Cave", "Melanesia"].every((k) => hs.all.includes(k)), JSON.stringify(hs.all));
  /* 10. wh-051 (2026-12-12): the ice sheets of the Last Glacial Maximum shaded across land and sea with no dot, Earth's ice ages, Darwin on the Glacial period, the new terms, Water and Ice off */
  await open("wh-051");
  const ia = await page.evaluate(() => {
    const host = document.querySelector("#cpgBack [data-map-area]");
    const ex = document.querySelector("#cpgBack .card-example");
    return {
      area: host ? (host.getAttribute("data-map-area") || "").split(";").length : 0, kind: host ? host.getAttribute("data-map-kind") : null,
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      dt: [...document.querySelectorAll("#cpgBack .dt-v")].map((v) => v.textContent).join(" | "),
    };
  });
  check("wh-051's window: the ice sheets as shaded shelf rings", ia.area >= 8 && ia.kind === "shelf", JSON.stringify(ia).slice(0, 200));
  check("wh-051's table: Earth's ice ages, six rows, every footnote one of its own sources", ia.label === "Earth's great ice ages, oldest first" && ia.rows === 6 && ia.fns.length >= 12 && await inList("wh-051", ia.fns), JSON.stringify(ia.fns));
  check("wh-051 quotes Darwin on the ruins of a house burnt by fire", /ruins of a house burnt by fire/.test(ia.quote), ia.quote.slice(0, 60));
  check("wh-051 links Glacial_erratic, Huronian_glaciation, Late_Paleozoic_icehouse, Gondwana and Last_Glacial_Maximum, not Water or Ice", ["Glacial_erratic", "Huronian_glaciation", "Late_Paleozoic_icehouse", "Gondwana", "Last_Glacial_Maximum"].every((k) => ia.all.includes(k)) && !ia.all.includes("Water") && !ia.all.includes("Ice"), JSON.stringify(ia.all));
  check("wh-051's data section writes deep time in the compact notation, c. 34 Mya (docs/date-lines.md; spelt out until the December 2026 audit)", /c\. 34 Mya/.test(ia.dt) && !/million years ago/.test(ia.dt), ia.dt);
  /* 11. wh-054 (2026-12-12): how foragers lived, Lucretius on life before the plough, the foragers' map, the new terms, the Pacific coast's own link */
  await open("wh-054");
  const hg = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const host = document.querySelector("#cpgBack .card-loc .map-card");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!host,
    };
  });
  check("wh-054's table: how foragers lived, five rows, every footnote one of its own sources", hg.label === "How foragers lived" && hg.rows === 5 && hg.fns.length >= 10 && await inList("wh-054", hg.fns), JSON.stringify(hg).slice(0, 200));
  check("wh-054 quotes Lucretius on men before the plough", /roving habit of wild beasts/.test(hg.quote), hg.quote.slice(0, 60));
  check("wh-054 has a map window", hg.map);
  check("wh-054 links Neolithic_Revolution, Pacific_Northwest_Coast, Ethnographic_analogy and Central_African_foragers, its Background's Pacific coast not the ocean", ["Neolithic_Revolution", "Pacific_Northwest_Coast", "Ethnographic_analogy", "Central_African_foragers"].every((k) => hg.all.includes(k)) && await page.evaluate(() => { const a = [...document.querySelectorAll("#cpgBack .abstract .ttip")]; return a.some((s) => s.dataset.k === "Pacific_Northwest_Coast" && /Pacific coast/.test(s.textContent)) && !a.some((s) => s.dataset.k === "Pacific_Ocean"); }), JSON.stringify(hg.all));
  /* 12. wh-075 (2026-12-12): the oldest cave paintings, Pliny on the shadow, the caves' map, the new terms, no wrong senses */
  await open("wh-075");
  const cv = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!document.querySelector("#cpgBack .card-loc .map-card"),
    };
  });
  check("wh-075's table: the oldest cave paintings, eight rows, every footnote one of its 17 sources", cv.label === "The oldest cave paintings" && cv.rows === 8 && cv.fns.length >= 8 && cv.fns.every((x) => x >= 1 && x <= 17), JSON.stringify(cv).slice(0, 200));
  check("wh-075 quotes Pliny on tracing the human shadow", /tracing lines round the human shadow/.test(cv.quote), cv.quote.slice(0, 60));
  check("wh-075 has a map window", cv.map);
  check("wh-075 links Steppe_bison, Sulawesi_warty_pig, Shamanism, Hand_stencil and Hematite, not Somatosensory_system, American_bison or Water", ["Steppe_bison", "Sulawesi_warty_pig", "Shamanism", "Hand_stencil", "Hematite"].every((k) => cv.all.includes(k)) && !["Somatosensory_system", "American_bison", "Water"].some((k) => cv.all.includes(k)), JSON.stringify(cv.all));
  /* 13. wh-082 (2026-12-12): the evidence for early archery, Odysseus strings the bow, the sites' map, the caves' own terms, not the monk */
  await open("wh-082");
  const bw = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!document.querySelector("#cpgBack .card-loc .map-card"),
    };
  });
  check("wh-082's table: the evidence for early archery, eight rows, every footnote one of its own sources", bw.label === "The evidence for early archery" && bw.rows === 8 && bw.fns.length >= 8 && await inList("wh-082", bw.fns), JSON.stringify(bw).slice(0, 200));
  check("wh-082 quotes the Odyssey: Odysseus strings the great bow", /without effort did Odysseus string the great bow/.test(bw.quote), bw.quote.slice(0, 60));
  check("wh-082 has a map window", bw.map);
  check("wh-082 links Fa-Hien_Lena, Grotte_Mandrin, Stellmoor, Sibudu_Cave, Arrowhead and Yew, not Faxian or Sahara", ["Fa-Hien_Lena", "Grotte_Mandrin", "Stellmoor", "Sibudu_Cave", "Arrowhead", "Yew"].every((k) => bw.all.includes(k)) && !["Faxian", "Sahara"].some((k) => bw.all.includes(k)), JSON.stringify(bw.all));
  /* 14. wh-084 (2026-12-12): the mammoth's dated steps, Jefferson on the mammoth, the fossil range on the map, the new terms, not the continents */
  await open("wh-084");
  const wm = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const host = document.querySelector("#cpgBack .card-loc .map-card");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      area: host ? (host.getAttribute("data-map-area") || "").split(";").length : 0,
    };
  });
  check("wh-084's table: from Beringia to Wrangel Island, eight rows, every footnote one of its own sources", wm.label === "From Beringia to Wrangel Island" && wm.rows === 8 && wm.fns.length >= 8 && await inList("wh-084", wm.fns), JSON.stringify(wm).slice(0, 200));
  check("wh-084 quotes Jefferson asking why he inserts the mammoth", /why I insert the mammoth/.test(wm.quote), wm.quote.slice(0, 60));
  check("wh-084's map shades the fossil range in two rings split at the date line", wm.area === 2, String(wm.area));
  check("wh-084 links Mammoth_steppe, Wrangel_Island, Mezhyrich, Asian_elephant and African_bush_elephant, not Asia or Savanna", ["Mammoth_steppe", "Wrangel_Island", "Mezhyrich", "Asian_elephant", "African_bush_elephant"].every((k) => wm.all.includes(k)) && !["Asia", "Savanna"].some((k) => wm.all.includes(k)), JSON.stringify(wm.all));
  /* 15. wh-117 (2026-12-12): where domestication began, Darwin on unconscious selection, the centres on the map, the new terms, not the countries */
  await open("wh-117");
  const dm = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const host = document.querySelector("#cpgBack .card-loc .map-card");
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!host,
      area: host ? (host.getAttribute("data-map-area") || "").split(";").filter(Boolean).length : 0,
    };
  });
  check("wh-117's table: where domestication began, eleven rows, every footnote one of its own sources", dm.label === "Where domestication began" && dm.rows === 11 && dm.fns.length >= 11 && await inList("wh-117", dm.fns), JSON.stringify(dm).slice(0, 200));
  check("wh-117 quotes Darwin on unconscious selection", /which may be called Unconscious/.test(dm.quote), dm.quote.slice(0, 60));
  check("wh-117's map shades its ten centres as regions, not dots", dm.map && dm.area === 10, String(dm.area));
  check("wh-117 links Last_Glacial_Period, Selective_breeding, Capture_myopathy and Legume, not Netherlands, Germany, Ice_Age or the Ottoman millet", ["Last_Glacial_Period", "Selective_breeding", "Capture_myopathy", "Legume"].every((k) => dm.all.includes(k)) && !["Netherlands", "Germany", "Ice_Age", "Millet_(Ottoman_Empire)"].some((k) => dm.all.includes(k)), JSON.stringify(dm.all));
  /* 16. wh-124 (2026-12-12): Joshua 6:20 from the King James Bible, Jericho alone on the map (on request), the tower and the skulls linked, not Water */
  await open("wh-124");
  const jr = await page.evaluate(() => ({
    all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
    quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
    note: (document.querySelector("#cpgBack .card-loc .loc-key") || {}).textContent || "",
    map: !!document.querySelector("#cpgBack .card-loc .map-card"),
    also: ((((window.CARD_DATA || []).find((c) => c.id === "wh-124") || {}).locator || {}).also || []).length,
  }));
  check("wh-124 quotes Joshua 6:20: the wall fell down flat", /the wall fell down flat/.test(jr.quote), jr.quote.slice(0, 60));
  check("wh-124's map explains Jericho and shows no other place", jr.map && /Jericho/.test(jr.note) && jr.also === 0, JSON.stringify([jr.note.slice(0, 60), jr.also]));
  check("wh-124 links Tower_of_Jericho and Plastered_human_skulls, not Water", ["Tower_of_Jericho", "Plastered_human_skulls"].every((k) => jr.all.includes(k)) && !jr.all.includes("Water"), JSON.stringify(jr.all));
  /* 17. wh-128 (2026-12-12): the first pots region by region, Jeremiah at the potter's house, the sites as gold dots, the new terms, not Ivan Pavlov or Korea's Sabi */
  await open("wh-128");
  const pt = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const loc = (((window.CARD_DATA || []).find((c) => c.id === "wh-128") || {}).locator || {});
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!document.querySelector("#cpgBack .card-loc .map-card"),
      sites: (loc.also || []).filter((a) => a.role === "site").length,
    };
  });
  check("wh-128's table: the first pots region by region, nine rows, every footnote one of its own sources", pt.label === "The first pots, region by region" && pt.rows === 9 && pt.fns.length >= 9 && await inList("wh-128", pt.fns), JSON.stringify(pt).slice(0, 200));
  check("wh-128 quotes Jeremiah at the potter's house", /went down to the potter.s house/.test(pt.quote), pt.quote.slice(0, 60));
  check("wh-128's map marks its sites in gold: Xianrendong and seven more", pt.map && pt.sites === 7, String(pt.sites));
  check("wh-128 links Tell_Sabi_Abyad, Yuchanyan_Cave, Boncuklu_Höyük, Pavlov's site, Potter's_wheel and Baltic_Sea, not Ivan_Pavlov, Sabi_(Korea), Baltic_states or Water", ["Tell_Sabi_Abyad", "Yuchanyan_Cave", "Boncuklu_Höyük", "Pavlov_(Břeclav_District)", "Potter's_wheel", "Baltic_Sea"].every((k) => pt.all.includes(k)) && !["Ivan_Pavlov", "Sabi_(Korea)", "Baltic_states", "Water"].some((k) => pt.all.includes(k)), JSON.stringify(pt.all));
  /* 18. wh-139 (2026-12-12): what came to Stonehenge, Franklin's stop on Salisbury Plain, Stonehenge alone in gold (on request), the new terms, not the Rus' or a Greek altar */
  await open("wh-139");
  const sh = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const loc = (((window.CARD_DATA || []).find((c) => c.id === "wh-139") || {}).locator || {});
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!document.querySelector("#cpgBack .card-loc .map-card"),
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).filter((a) => !a.label).length,
    };
  });
  check("wh-139's table: what came to Stonehenge, five rows, every footnote one of its own sources", sh.label === "What came to Stonehenge" && sh.rows === 5 && sh.fns.length >= 5 && await inList("wh-139", sh.fns), JSON.stringify(sh).slice(0, 200));
  check("wh-139 quotes Franklin stopping to view Stonehenge", /to view Stonehenge on Salisbury Plain/.test(sh.quote), sh.quote.slice(0, 60));
  check("wh-139's map: Stonehenge alone in gold, its two other places red dots (no role)", sh.map && sh.roles === 0 && sh.dots === 2, JSON.stringify([sh.roles, sh.dots]));
  check("wh-139 links Durrington_Walls, Preseli_Hills, Sarsen, Salisbury_Plain and the Altar Stone, not Rus'_people or Greek_altar", ["Durrington_Walls", "Preseli_Hills", "Sarsen", "Salisbury_Plain", "Altar_Stone_(Stonehenge)"].every((k) => sh.all.includes(k)) && !["Rus'_people", "Greek_altar"].some((k) => sh.all.includes(k)), JSON.stringify(sh.all));
  /* 19. wh-165 (2026-12-12): early ploughing region by region, the Iliad's ploughmen, every dot red (on request), the new terms */
  await open("wh-165");
  const pl = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const loc = (((window.CARD_DATA || []).find((c) => c.id === "wh-165") || {}).locator || {});
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      map: !!document.querySelector("#cpgBack .card-loc .map-card"),
      kind: (document.querySelector("#cpgBack .card-loc .map-card") || { getAttribute: () => "" }).getAttribute("data-map-kind"),
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).length,
    };
  });
  check("wh-165's table: early ploughing region by region, six rows (nine until the December 2026 audit), every footnote one of its own sources", pl.label === "Early ploughing, region by region" && pl.rows === 6 && pl.fns.length >= 9 && await inList("wh-165", pl.fns), JSON.stringify(pl).slice(0, 200));
  check("wh-165 quotes the Iliad's ploughers wheeling their yokes", /wheeling their yokes/.test(pl.quote), pl.quote.slice(0, 60));
  check("wh-165's map: no gold dot (a region with no area) and ten red sibling dots", pl.map && pl.kind === "region" && pl.roles === 0 && pl.dots === 10, JSON.stringify([pl.kind, pl.roles, pl.dots]));
  check("wh-165 links Sion, Arbon, Ox, Yoke, Ridge_and_furrow and The Farmer's Instructions", ["Sion,_Switzerland", "Arbon", "Ox", "Yoke", "Ridge_and_furrow", "The_Farmer's_Instructions"].every((k) => pl.all.includes(k)), JSON.stringify(pl.all));
  /* 20. wh-166 (2026-12-12): early wheels, Hebe's eight-spoked wheels, every dot red (on request), the new terms, and three Think-it-through answers on it and on wh-165 */
  await open("wh-166");
  const wl = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const loc = (((window.CARD_DATA || []).find((c) => c.id === "wh-166") || {}).locator || {});
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      kind: (document.querySelector("#cpgBack .card-loc .map-card") || { getAttribute: () => "" }).getAttribute("data-map-kind"),
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).filter((a) => !a.label).length,
      elab: document.querySelectorAll("#cpgBack .elab .elab-a").length,
    };
  });
  check("wh-166's table: early wheels, eight rows, every footnote one of its own sources", wl.label === "Early wheels" && wl.rows === 8 && wl.fns.length >= 8 && await inList("wh-166", wl.fns), JSON.stringify(wl).slice(0, 200));
  check("wh-166 quotes the Iliad's eight-spoked wheels", /eight-spoked/.test(wl.quote), wl.quote.slice(0, 60));
  check("wh-166's map: no gold dot and five red sibling dots", wl.kind === "region" && wl.roles === 0 && wl.dots === 5, JSON.stringify([wl.kind, wl.roles, wl.dots]));
  check("wh-166 links Ljubljana_Marshes, Axle, Spoke, Kunga and Boleráz_culture", ["Ljubljana_Marshes", "Axle", "Spoke", "Kunga", "Boleráz_culture"].every((k) => wl.all.includes(k)), JSON.stringify(wl.all));
  check("wh-166 has three Think-it-through answers", wl.elab === 3, String(wl.elab));
  await open("wh-165");
  const pe = await page.evaluate(() => document.querySelectorAll("#cpgBack .elab .elab-a").length);
  check("wh-165 has three Think-it-through answers", pe === 3, String(pe));
  /* 21. wh-167 (2026-12-12): ways to water a field, Herodotus on the Nile, every dot red, a data section, the new terms, not Water or the weapon */
  await open("wh-167");
  const ir = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const c = (window.CARD_DATA || []).find((x) => x.id === "wh-167") || {}, loc = c.locator || {};
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      kind: (document.querySelector("#cpgBack .card-loc .map-card") || { getAttribute: () => "" }).getAttribute("data-map-kind"),
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).filter((a) => !a.label).length,
      dated: /Scorpion King/.test(c.answerDate || "") && /c\. 3100 BCE/.test(c.answerDate || ""),
    };
  });
  check("wh-167's table: ways to water a field, eight rows, every footnote one of its own sources", ir.label === "Ways to water a field" && ir.rows === 8 && ir.fns.length >= 8 && await inList("wh-167", ir.fns), JSON.stringify(ir).slice(0, 200));
  check("wh-167 quotes Herodotus: the river rises of itself", /the river rises of itself/.test(ir.quote), ir.quote.slice(0, 60));
  check("wh-167's map: no gold dot and five red sibling dots", ir.kind === "region" && ir.roles === 0 && ir.dots === 5, JSON.stringify([ir.kind, ir.roles, ir.dots]));
  check("wh-167 has a data section, the Scorpion King dated (the card itself is marked undatable again since the December 2026 audit: the term is a practice)", ir.dated, String(ir.dated));
  check("wh-167 links Choga_Mami, Hydraulic_empire, Shivta and Scorpion_Macehead, not Water or Mace_(bludgeon)", ["Choga_Mami", "Hydraulic_empire", "Shivta", "Scorpion_Macehead"].every((k) => ir.all.includes(k)) && !["Water", "Mace_(bludgeon)"].some((k) => ir.all.includes(k)), JSON.stringify(ir.all));
  /* 22. wh-171 (2026-12-12): the five parts of the land, Herodotus on Assyria's rain, red city dots on the shaded region, four number rows, the new terms, not the battle at Arbela */
  await open("wh-171");
  const me = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const c = (window.CARD_DATA || []).find((x) => x.id === "wh-171") || {}, loc = c.locator || {};
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      fns: ex ? [...ex.querySelectorAll("sup.fn")].map((x) => +x.textContent.trim()) : [],
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      area: Array.isArray(loc.area) && loc.area.length > 10, roles: (loc.also || []).filter((a) => a.role).length,
      dots: (loc.also || []).filter((a) => !a.label).length, labels: (loc.also || []).filter((a) => a.label).map((a) => a.name),
      rowsDate: ((c.answerDate || "").match(/dt-k/g) || []).length,
    };
  });
  check("wh-171's table: the five parts of the land, every footnote Livius but one (the rain of Babylonia, corrected in the December 2026 audit)", me.label === "The five parts of the land" && me.rows === 5 && me.fns.length >= 5 && await (async () => { const lv = await page.evaluate(() => (window.CARD_DATA.find((x) => x.id === "wh-171").sources || []).findIndex((s) => /livius\.org\/articles\/place\/mesopotamia/.test(s)) + 1); return lv > 0 && me.fns.filter((x) => x !== lv).length === 1 && await inList("wh-171", me.fns); })(), JSON.stringify(me).slice(0, 200));
  check("wh-171 quotes Herodotus: little rain in Assyria", /There is little rain in Assyria/.test(me.quote), me.quote.slice(0, 60));
  check("wh-171's map keeps its shaded region and adds seven red city dots, the rivers as labels", me.area && me.roles === 0 && me.dots === 7 && me.labels.join() === "Euphrates,Tigris", JSON.stringify([me.area, me.roles, me.dots, me.labels]));
  check("wh-171 has four number rows", me.rowsDate === 4, String(me.rowsDate));
  check("wh-171 links Assur, Harran, Arameans and Middle_chronology, not Battle_of_Gaugamela, Water or Mediterranean", ["Assur", "Harran", "Arameans", "Middle_chronology"].every((k) => me.all.includes(k)) && !["Battle_of_Gaugamela", "Water", "Mediterranean"].some((k) => me.all.includes(k)), JSON.stringify(me.all));
  /* 23. wh-182 (2026-12-13): the five Sumerian poems, the epic on mortality, red city dots, a family tree, the new terms, not the Orthodox elder */
  await open("wh-182");
  const gi = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const c = (window.CARD_DATA || []).find((x) => x.id === "wh-182") || {}, loc = c.locator || {};
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).filter((a) => !a.label).length,
      family: c.family || "", fam: !!document.querySelector("#cpgBack .card-family"),
      sources: (c.sources || []).filter((s) => /penn\.museum/.test(s)).every((s) => /web\.archive\.org/.test(s)),
    };
  });
  check("wh-182's table: the five Sumerian poems, five rows", gi.label === "The five Sumerian poems" && gi.rows === 5, JSON.stringify([gi.label, gi.rows]));
  check("wh-182 quotes the epic: the life which thou seekest", /the life which thou seekest/.test(gi.quote), gi.quote.slice(0, 60));
  check("wh-182's map: no gold dot and four red city dots", gi.roles === 0 && gi.dots === 4, JSON.stringify([gi.roles, gi.dots]));
  check("wh-182 points into the uruk-kings family and shows its tree", gi.family === "uruk-kings:gilgamesh" && gi.fam, JSON.stringify([gi.family, gi.fam]));
  check("wh-182 links Kish_(Sumer), Gilgamesh_and_Aga and Humbaba, not Starets", ["Kish_(Sumer)", "Gilgamesh_and_Aga", "Humbaba"].every((k) => gi.all.includes(k)) && !gi.all.includes("Starets"), JSON.stringify(gi.all));
  check("wh-182's Penn Museum sources go through the Wayback Machine", gi.sources, String(gi.sources));
  /* 24. wh-183 (2026-12-13): the twelve tablets, the flood birds, red dots where copies were found, 1872 in the data section */
  await open("wh-183");
  const ep = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const c = (window.CARD_DATA || []).find((x) => x.id === "wh-183") || {}, loc = c.locator || {};
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      roles: (loc.also || []).filter((a) => a.role).length, dots: (loc.also || []).filter((a) => !a.label).length,
      pinned: /announced in 1872/.test(c.abstract || ""), five: /five Sumerian poems/.test(c.abstract || ""),
    };
  });
  check("wh-183's table: the story across the 12 tablets, six rows", ep.label === "The story across 12 tablets" && ep.rows === 6, JSON.stringify([ep.label, ep.rows]));
  check("wh-183 quotes the flood birds: I put forth a dove", /I put forth a dove/.test(ep.quote), ep.quote.slice(0, 60));
  check("wh-183's map: no gold dot and four red dots", ep.roles === 0 && ep.dots === 4, JSON.stringify([ep.roles, ep.dots]));
  check("wh-183 dates the flood tale's discovery and counts five Sumerian poems, as wh-182 does", ep.pinned && ep.five, JSON.stringify([ep.pinned, ep.five]));
  /* 25. wh-191 (2026-12-13): Babylon's great buildings, Daniel 4:30, the capital's gold square on the empire's borders of 575 BCE, the pinned dates, the new terms, not Inanna */
  await open("wh-191");
  const bb = await page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const c = (window.CARD_DATA || []).find((x) => x.id === "wh-191") || {}, loc = c.locator || {}, m = c.members || {};
    return {
      label: ex ? ex.querySelector(".label").textContent : "", rows: ex ? ex.querySelectorAll("tbody tr").length : 0,
      all: [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k),
      quote: (document.querySelector("#cpgBack .card-quote blockquote") || {}).textContent || "",
      role: loc.role || "", year: m.year, ids: ((m.groups || [])[0] || {}).ids || [],
      dates: ["1792", "1750", "605", "562", "539"].every((y) => (c.answerDate || "").includes(y)),
    };
  });
  check("wh-191's table: Babylon's great buildings, six rows", bb.label === "Babylon's great buildings" && bb.rows === 6, JSON.stringify([bb.label, bb.rows]));
  check("wh-191 quotes Daniel: Is not this great Babylon", /Is not this great Babylon/.test(bb.quote), bb.quote.slice(0, 60));
  check("wh-191's map: Babylon the capital's square on the Neo-Babylonian Empire of 575 BCE", bb.role === "capital" && bb.year === -575 && bb.ids.join() === "pol:neo_babylonia", JSON.stringify([bb.role, bb.year, bb.ids]));
  check("wh-191's data section carries its pinned reigns and its fall", bb.dates, String(bb.dates));
  check("wh-191 links Ishtar_Gate, Processional_Way, Marduk, Esagila, Etemenanki, Amorites and Code_of_Hammurabi, not Inanna", ["Ishtar_Gate", "Processional_Way", "Marduk", "Esagila", "Etemenanki", "Amorites", "Code_of_Hammurabi"].every((k) => bb.all.includes(k)) && !bb.all.includes("Inanna"), JSON.stringify(bb.all));
  await open("rm-092");
  check("What came of this immediately precedes the Atlas window", await page.locator("#cpgBack .leadsto + .card-loc").count() === 1);
  check("a plural is not a second answer name", (await page.locator("#cpgBack .abstract .ans-term").allTextContents()).join() === "consul");
  check("the language tag or a mention alone does not add a tree", !await page.locator("#cpgBack .card-langtree").count());

  await open("rm-179");
  const tree = page.locator("#cpgBack .card-langtree");
  const latin = await tree.textContent();
  check("Latin has a focused branch, local forms, relatives and descendants", await tree.locator(".lang-focus").textContent() === "Latin" &&
    ["Indo-European", "Italic", "Faliscan", "Oscan", "Umbrian", "Praeneste", "Romanian"].every((x) => latin.includes(x)), latin);
  const treeLinks = tree.locator(".ttip[data-k]");
  const treeLink = (name) => treeLinks.filter({ hasText: new RegExp("^" + name + "$") });
  check("each family in the root, the subject and the names in mixed headings are separate links",
    (await tree.locator(".lang-root .ttip").allTextContents()).join() === "Indo-European,Italic" &&
    await tree.locator('.ttip[data-k="Latin"] .lang-focus').count() === 1 &&
    (await treeLinks.allTextContents()).join() === "Indo-European,Italic,Latino-Faliscan,Latin,Old Latin,Classical Latin,Late Latin,Roman Latin,Latin of Praeneste,Romance,Vulgar Latin,Italian,French,Spanish,Portuguese,Romanian,Faliscan,Sabellic,Oscan,Umbrian");
  await treeLink("French").click();
  await page.waitForSelector(".gloss-win .gloss-lang-context");
  check("French opens the Romance language, even though France has the alias French",
    await page.locator(".gloss-win .gloss-title").textContent() === "French" &&
    (await page.locator(".gloss-win .gloss-lang-context").textContent()).includes("Romance language"));
  check("opening French leaves Italian unvisited",
    await treeLink("French").getAttribute("data-seen") === "1" && !await treeLink("Italian").getAttribute("data-seen"));
  await treeLink("Italian").press("Enter");
  check("two languages covered by one article open independently",
    (await page.locator(".gloss-win .gloss-title").allTextContents()).join() === "French,Italian");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 360, height: 800 });
  check("the language tree fits a phone", await tree.evaluate((el) => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().right <= innerWidth));
  await treeLink("Italic").click();
  await page.waitForSelector(".gloss-sheet.show .gloss-lang-context");
  await page.reload();
  await page.waitForSelector("#cpgBack .card-langtree");
  await page.waitForSelector(".gloss-sheet.show .gloss-desc .ttip[role=button]");
  check("reloading a tree link keeps the selected family and restores the related entry’s links",
    await page.locator(".gloss-sheet.show .gloss-title").textContent() === "Italic");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 900, height: 1000 });
  await open("eg-644");
  check("Coptic has a language tree without a language deck promotion", await page.locator("#cpgBack .lang-focus").textContent() === "Coptic" &&
    (await tree.textContent()).includes("Sahidic") && !await page.locator("#cpgBack .card-langpromo").count());
  check("Egyptian and Coptic use the language entries and each Coptic dialect has its own link",
    await treeLink("Egyptian").getAttribute("data-k") === "Egyptian_language" &&
    await tree.locator('.ttip[data-k="Coptic_language"] .lang-focus').count() === 1 &&
    (await treeLinks.allTextContents()).join().includes("Sahidic,Bohairic,Akhmimic,Fayyumic"));

  const names = () => page.locator("#cpgBack .abstract .ans-term").allTextContents();
  for (const [id, keys] of [
    ["wh-466", ["Barada", "Ancient_Egypt", "Arameans", "Hazael", "Ancient_Greece", "Ancient_Rome",
      "Paul_the_Apostle", "Muslims", "Muawiya_I", "Umayyad_Caliphate", "Caliphate", "Abbasid_Caliphate",
      "Al-Walid_I", "Umayyad_Mosque", "John_the_Baptist", "Jupiter_(god)", "Samarkand"]],
    ["wh-495", ["Franks", "Einhard", "Pepin_the_Short", "Carloman_I", "Pavia", "Lombards", "Saxons",
      "Verden,_Aller", "Christmas", "Pope_Leo_III", "Old_St._Peter's_Basilica", "Louis_the_Pious", "Aachen"]],
    ["wh-206", ["Ancient_Greek", "Ancient_Greece"]],
    ["wh-208", ["Pith"]],
  ]) {
    await open(id);
    const linked = await page.locator("#cpgBack .abstract .ttip").evaluateAll(els => els.map(el => el.dataset.k));
    const missing = keys.filter(k => !linked.includes(k));
    check(id + " links the requested glossary senses", !missing.length, missing.join(", "));
  }
  await open("rm-309");
  check("a full Roman name is bold and another consul stays linked", (await names()).join() === "Sulla,Lucius Cornelius Sulla" &&
    !!await page.locator('#cpgBack .abstract [data-k="Gaius_Marius"]').count(), JSON.stringify(await names()));
  await open("eg-093");
  check("each name appears in bold once across the whole background", (await names()).join() === "Djoser,Netjerikhet,Tosorthros", JSON.stringify(await names()));
  await open("eg-092");
  await page.locator('#cpgBack .abstract [data-k="Djoser"]').first().click();
  await page.waitForSelector(".gloss-win .gloss-desc b");
  const popupNames = await page.locator(".gloss-win .gloss-desc b").allTextContents();
  check("the glossary shows the same names in bold", popupNames.join() === "Djoser,Netjerikhet,Tosorthros", JSON.stringify(popupNames));

  check("no page errors", !errs.length, errs.join(" | ").slice(0, 300));
  await b.close(); srv.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
