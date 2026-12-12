#!/usr/bin/env node
/* test-rome-card-extras.js — things added from 2026-12-12 while going through the difficulty-1 Ancient Rome (rm-) cards as a
   first-time reader; this thread's own file, so the World History thread's edits to test-card-page-extras.js never conflict.
     1. rm-052 (founding of Rome): an example table of the founding years by whose count — Timaeus, Varro, Cato, Polybius,
        Fabius Pictor, Cincius and modern archaeology — with footnotes and glossary links in its cells; Plutarch's "Tuscany"
        hand-linked to the Etruscans, not today's region; the Plutarch quotation kept; the picture a 960px thumbnail.
     2. rm-053 (Romulus and Remus): the everyday "water" and "birds" and the language "Greek" link nothing (GLOSS_OFF_CARD); the card
        points at Romulus in the Roman gods' family tree, so the explorer shows the twins with Mars and Rhea Silvia; a 960px picture
        whose caption names no photographer.
     3. rm-055 (Aeneas): a table of Livy's line from Aeneas to Romulus and Remus; Ovid's Aeneas made a god at the Numicus (Metamorphoses 14, a passage that names
        him) from the Library; Caesar's denarius (CC BY-SA 4.0) as the picture; Troy, Laurentum and Alba Longa as gold sites beside Lavinium, with a legend line; "Macedonia"
        and "Italy" (the ancient kingdom and Roman Italy, both anachronistic in a legend of the fall of Troy) link nothing.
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
  await new Promise((r) => srv.listen(8825, r));
  const b = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  const page = await b.newPage({ viewport: { width: 900, height: 1000 } });
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  const open = async (id) => {
    await page.goto("http://127.0.0.1:8825/#card/" + id); await page.reload();
    await page.waitForFunction(() => document.querySelector("#cpgBack .abstract .ttip"), null, { timeout: 60000 });
    await page.waitForTimeout(600);
  };
  const facts = () => page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const q = document.querySelector("#cpgBack .card-quote");
    const img = document.querySelector("#cpgBack img");
    return {
      label: ex ? (ex.querySelector(".label") || {}).textContent : "",
      rows: ex ? [...ex.querySelectorAll("tbody tr")].map((r) => [...r.cells].map((td) => td.textContent.trim())) : [],
      cellFn: ex ? ex.querySelectorAll("td sup.fn").length : 0,
      cellLinks: ex ? [...ex.querySelectorAll("td .ttip")].map((s) => s.textContent + "=" + s.dataset.k) : [],
      links: [...document.querySelectorAll("#cpgBack .abstract .ttip")].map((s) => s.textContent + "=" + s.dataset.k),
      quote: q ? q.querySelector("blockquote").textContent : "",
      img: img ? img.getAttribute("src") : "",
    };
  });

  await open("rm-052");
  const d = await facts();
  check("rm-052 has its table, labelled by whose count", d.label === "The founding, by whose count", d.label);
  check("…seven rows, Timaeus first and modern archaeology last", d.rows.length === 7 && /^Timaeus/.test(d.rows[0][0]) && /^Modern archaeology/.test(d.rows[6][0]), JSON.stringify(d.rows.map((r) => r[0])));
  check("…with the years 813, 753, 751, 750, 747 and 728 BCE", ["813 BCE", "753 BCE", "751 BCE", "750 BCE", "747 BCE", "728 BCE"].every((y, i) => d.rows[i][2].startsWith(y)), JSON.stringify(d.rows.map((r) => r[2])));
  check("…footnotes in its cells", d.cellFn >= 14, String(d.cellFn));
  check("…and glossary links in its cells (Carthage, the Trojan War)", d.cellLinks.some((x) => /=Carthage$/.test(x)) && d.cellLinks.some((x) => /=Trojan_War$/.test(x)), JSON.stringify(d.cellLinks));
  check("rm-052's Tuscany opens the Etruscans, not today's region", d.links.includes("Tuscany=Etruscan_civilisation") && !d.links.includes("Tuscany=Tuscany"), JSON.stringify(d.links.filter((x) => /Tuscany/.test(x))));
  check("rm-052 keeps Plutarch's quotation on the Parilia", /called it Parilia/.test(d.quote), d.quote.slice(0, 60));
  check("rm-052's picture is the 960px thumbnail", /\/960px-/.test(d.img), d.img);

  await open("rm-053");
  const e = await facts();
  check("rm-053 links no everyday water or birds, and no Greek for the language", !e.links.some((x) => /=(Water|Bird|Ancient_Greece)$/.test(x)), JSON.stringify(e.links));
  check("…and keeps its real links (Vestal Virgin, Mars, Aventine)", ["Vestal Virgin=Vestal_Virgin", "Mars=Mars_(mythology)", "Aventine=Aventine_Hill"].every((x) => e.links.includes(x)), JSON.stringify(e.links));
  check("rm-053's picture is the 960px thumbnail", /\/960px-/.test(e.img), e.img);
  check("…and its caption names no photographer", await page.evaluate(() => !/Raddato/.test((document.querySelector("#cpgBack figcaption, #cpgBack .img-desc") || {}).textContent || "")));
  await page.waitForFunction(() => document.querySelector("#cpgBack .fam, #cpgBack [class*=fam]"), null, { timeout: 30000 }).catch(() => {});
  const fam = await page.evaluate(() => { const r = document.querySelector("#cpgBack [class*=fam]"); return r ? r.textContent : ""; });
  check("rm-053 shows the family explorer with Remus, Romulus, Mars and Silvia", /Remus/.test(fam) && /Romulus/.test(fam) && /Mars/.test(fam) && /Silvia/.test(fam), fam.slice(0, 120));

  await open("rm-055");
  const g = await facts();
  check("rm-055 has Livy's line, Aeneas first and Rhea Silvia last", g.label === "From Troy to Rome, in Livy's line" && g.rows.length === 8 && /^Aeneas/.test(g.rows[0][0]) && /^Rhea Silvia/.test(g.rows[7][0]), JSON.stringify(g.rows.map((r) => r[0])));
  check("…with glossary links in its cells (Alba Longa, Numitor)", g.cellLinks.some((x) => /=Alba_Longa$/.test(x)) && g.cellLinks.some((x) => /=Numitor$/.test(x)), JSON.stringify(g.cellLinks));
  check("…but never links Latinus Silvius or Romulus Silvius to the founders, nor an elder to the Russian starets", !g.cellLinks.some((x) => /=(Latinus|Romulus|Starets)$/.test(x)), JSON.stringify(g.cellLinks));
  check("…while the background keeps King Latinus linked", g.links.includes("King Latinus=Latinus"), JSON.stringify(g.links.filter((x) => /Latinus/.test(x))));
  check("rm-055 quotes Ovid's Aeneas made a god at the Numicus, naming him", /from her Aeneas every mortal part/.test(g.quote) && /Indiges/.test(g.quote), g.quote.slice(0, 60));
  check("rm-055's picture is Caesar's denarius", /A\._1400_Rv/.test(g.img), g.img);
  check("rm-055 links neither the ancient kingdom of Macedonia nor Roman Italy", !g.links.some((x) => /=(Macedonia_\(ancient_kingdom\)|Roman_Italy)$/.test(x)), JSON.stringify(g.links));
  const note = await page.evaluate(() => (document.querySelector("#cpgBack .card-loc .loc-key") || {}).textContent || "");
  check("rm-055's map has its legend line", /Where Aeneas set out, Troy/.test(note), note.slice(0, 80));
  await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap && h._folioMap.ready && h._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const nm = await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap ? h._folioMap.boxes().names.map((n) => n.text) : []; });
  check("…and names Troy, Lavinium, Laurentum and Alba Longa", ["Troy", "Lavinium", "Laurentum", "Alba Longa"].every((n) => nm.includes(n)), JSON.stringify(nm));

  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close(); srv.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
