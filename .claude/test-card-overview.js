#!/usr/bin/env node
/* THE OVERVIEW OF A BATTLE OR A WAR (Dec 2026, on request: "between the main answer box and the background section, add
   an 'Overview' section" — one side on the left, the other on the right, "each subsection aligned with the one on the
   left", and below them "a full width subsection stating the treaty that ended the war and the consequences"). A card's
   optional heavy field `overview` is drawn by cardOverviewHTML as `.card-overview`:
   · us-575 (Gettysburg) has the section, labelled "Overview", with both sides named;
   · every subsection on the left stands at the SAME height as its partner on the right (the one grid, row by row);
   · the section is AFTER the answer box and BEFORE the Background;
   · "Ended by" and "Consequences" span the full width;
   · the card's date line no longer carries a Troops row (set-overview.js lifted it into the sides);
   · a battle without the field (us-238, Bunker Hill) has no section;
   · on a phone the two sides stay side by side and the page does not scroll sideways.
       NODE_PATH=<scratch>/node_modules node .claude/test-card-overview.js
   Re-run after touching `cardOverviewHTML`, `.claude/set-overview.js`, the `overview` field in card-io.js /
   CARD_EXTRA_FIELDS, or the `.card-overview` rules in styles.css. Not part of the site. */
const { chromium } = require("playwright");
const base = require("url").pathToFileURL(require("path").join(__dirname, "..", "index.html")).href;
let pass = 0, fail = 0;
const check = (n, ok, x) => { if (ok) { pass++; console.log("ok    " + n + (x ? "  " + x : "")); } else { fail++; console.log("FAIL  " + n + "  " + (x || "")); } };
(async () => {
  const browser = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  const errs = [];
  const open = async (page, id) => {
    await page.goto(base + "#card/" + id, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => document.querySelector(".abstract"), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    return page.evaluate(() => {
      const ov = document.querySelector(".card-overview");
      const before = (a, b) => !!(a && b) && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
      const troopsRow = [...document.querySelectorAll(".answer .dt-k")].some((k) => /^(Troops|Forces)$/.test(k.textContent.trim()));
      if (!ov) return { has: false, troopsRow };
      const L = [...ov.querySelectorAll(".ov-cell.ov-l")], R = [...ov.querySelectorAll(".ov-cell.ov-r")];
      const tops = L.map((l, i) => Math.abs(l.getBoundingClientRect().top - (R[i] ? R[i].getBoundingClientRect().top : -999)));
      const box = ov.getBoundingClientRect();
      const full = [...ov.querySelectorAll(".ov-full")];
      return { has: true, troopsRow, label: (ov.querySelector(".label") || {}).textContent,
        names: [...ov.querySelectorAll(".ov-name")].map((n) => n.textContent),
        keys: L.map((l) => (l.querySelector(".ov-k") || {}).textContent),
        level: tops.length > 0 && tops.every((d) => d < 1.5), worst: Math.max(0, ...tops),
        leftOfRight: L.length && R.length && L[0].getBoundingClientRect().right <= R[0].getBoundingClientRect().left + 1,
        full: full.map((f) => (f.querySelector(".ov-k") || {}).textContent),
        fullWide: full.length > 0 && full.every((f) => f.getBoundingClientRect().width >= box.width * 0.85),
        afterAnswer: before(document.querySelector(".answer"), ov), beforeBg: before(ov, document.querySelector(".bg-head")),
        pageFits: document.documentElement.scrollWidth <= window.innerWidth + 1 };
    });
  };
  for (const vp of [{ name: "desktop", width: 1200, height: 900 }, { name: "phone", width: 390, height: 844 }]) {
    console.log("\n" + vp.name);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    page.on("pageerror", (e) => errs.push(String(e)));
    const t = await open(page, "us-575");
    check("us-575 has an Overview section", t.has && /overview/i.test(t.label || ""), t.label);
    check("...naming both sides", t.names && t.names.length === 2 && t.names.every((n) => n.trim()), JSON.stringify(t.names));
    check("...with States, Leaders, Troops and Casualties", t.keys && t.keys.join(",") === "States,Leaders,Troops,Casualties", t.keys && t.keys.join(","));
    check("...each subsection level with its partner", t.level, "worst " + t.worst + "px");
    check("...the first side on the left", !!t.leftOfRight);
    check("...Ended by and Consequences across the full width", t.full && t.full.join(",") === "Ended by,Consequences" && t.fullWide, t.full && t.full.join(","));
    check("...between the answer box and the Background", t.afterAnswer && t.beforeBg);
    check("...and the date line has lost its Troops row", !t.troopsRow);
    check("...and the page does not scroll sideways", t.pageFits);
    const n = await open(page, "us-238");
    check("us-238 (no overview field) has no section", !n.has);
    await page.close();
  }
  check("no page errors", !errs.length, errs.slice(0, 3).join(" | "));
  await browser.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
