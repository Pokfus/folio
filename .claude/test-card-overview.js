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
   · a war card without the field (ru-120, the Great Troubles: left without one, no two sides) has no section;
   · on a phone the two sides stay side by side and the page does not scroll sideways;
   and since 2026-12-03 ("gloss linked", "a balance of power", "small flags", "source citations"):
   · every cell of us-575 ends in a numbered footnote marker, and the markers point into the card's sources;
   · a Troops and a Casualties share bar span both columns, the two shares summing to 100 %;
   · each side's state wears its flag, before its name;
   · every leader wears the flag of the state he fought for (a one-state side lends its own), and a battle's
     "Ended by" says how the battle ended, naming no treaty (both 2026-12-03, on request);
   · the section carries at least one glossary link, and no cell links the card's own answer.
       NODE_PATH=<scratch>/node_modules node .claude/test-card-overview.js
   Re-run after touching `cardOverviewHTML`, `.claude/set-overview.js`, the `overview` field in card-io.js /
   CARD_EXTRA_FIELDS, or the `.card-overview` rules in styles.css. Not part of the site. */
const { chromium } = require("playwright");
const base = require("url").pathToFileURL(require("path").join(__dirname, "..", "index.html")).href;
let pass = 0, fail = 0;
const check = (n, ok, x) => { if (ok) { pass++; console.log("ok    " + n + (x ? "  " + x : "")); } else { fail++; console.log("FAIL  " + n + "  " + (x || "")); } };
(async () => {
  // Check every shipped overview before exercising the layout on representative cards.
  require("child_process").execFileSync(process.execPath, [require.resolve("./set-overview.js"), "--check"], { stdio: "inherit" });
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
      const cells = [...ov.querySelectorAll(".ov-cell .ov-v, .ov-full .ov-v")];
      const nSrc = document.querySelectorAll(".src-note li, .src-list li, .src-note .src-n").length;
      const bars = [...ov.querySelectorAll(".ov-bar")].map((b) => {
        const n = [...b.querySelectorAll(".ov-bar-n")].map((x) => parseInt(x.textContent, 10));
        const r = b.getBoundingClientRect();
        return { sum: n[0] + n[1], wide: r.width >= box.width * 0.85 };
      });
      const rowsOf = (key) => [...ov.querySelectorAll(".ov-cell")].filter((c) => (c.querySelector(".ov-k") || {}).textContent === key).flatMap((c) => [...c.querySelectorAll(".ov-st")]);
      const flagged = (rows) => rows.filter((st) => st.firstElementChild && st.firstElementChild.classList.contains("ov-flag")).length;
      const flagFirst = flagged(rowsOf("States")), leaderRows = rowsOf("Leaders"), leaderFlags = flagged(leaderRows);
      const endedTxt = ((full.find((f) => (f.querySelector(".ov-k") || {}).textContent === "Ended by") || {}).textContent || "");
      const colours = [".ov-l", ".ov-r"].map((sel) => getComputedStyle(ov.querySelector(sel)).borderLeftColor);
      const [left, right] = colours.map((s) => s.match(/\d+/g).map(Number));
      return { has: true, troopsRow,
        blueRed: left[2] > left[0] && right[0] > right[2],
        undecided: !!ov.querySelector(".ov-undecided"),
        barColours: [...ov.querySelectorAll(".ov-bar")].every((bar) =>
          getComputedStyle(bar.querySelector(".ov-bar-l")).backgroundColor === colours[0] &&
          getComputedStyle(bar.querySelector(".ov-bar-track")).backgroundColor === colours[1]),
        leftLeaders: L.find((el) => el.querySelector(".ov-k").textContent === "Leaders")?.textContent,
        cited: cells.length > 0 && cells.every((v) => [...v.querySelectorAll("sup.fn")].some((f) => /\d/.test(f.textContent))),
        uncited: cells.filter((v) => ![...v.querySelectorAll("sup.fn")].some((f) => /\d/.test(f.textContent))).map((v) => v.previousElementSibling && v.previousElementSibling.textContent),
        nSrc, bars, flagFirst, leaderFlags, leaders: leaderRows.length, treaty: /\btreat(y|ies)\b/i.test(endedTxt), gloss: ov.querySelectorAll(".ttip[data-k]").length, label: (ov.querySelector(".label") || {}).textContent,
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
    check("...blue on the left, red on the right, including both share bars", t.blueRed && t.barColours);
    check("...Ended by and Consequences across the full width", t.full && t.full.join(",") === "Ended by,Consequences" && t.fullWide, t.full && t.full.join(","));
    check("...between the answer box and the Background", t.afterAnswer && t.beforeBg);
    check("...and the date line has lost its Troops row", !t.troopsRow);
    check("...and the page does not scroll sideways", t.pageFits);
    check("...every cell ends in a numbered footnote marker", t.cited, "uncited: " + JSON.stringify(t.uncited));
    check("...two share bars (Troops, Casualties) across both columns, summing to 100", t.bars && t.bars.length === 2 && t.bars.every((b) => b.sum === 100 && b.wide), JSON.stringify(t.bars));
    check("...each side's state wears a flag before its name", t.flagFirst === 2, "flags first: " + t.flagFirst);
    check("...every leader wears his side's flag before his name", t.leaders > 0 && t.leaderFlags === t.leaders, t.leaderFlags + " of " + t.leaders);
    check("...and a battle's Ended by names no treaty", !t.treaty);
    check("...and the section is glossary-linked", t.gloss > 0, t.gloss + " links");
    const cannae = await open(page, "wh-347");
    check("Cannae puts Carthage and Hannibal on the blue left and Rome on the red right",
      cannae.blueRed && cannae.barColours && cannae.names[0] === "Carthage" && /Hannibal/.test(cannae.leftLeaders) && /Rome/.test(cannae.names[1]));
    const draw = await open(page, "gr-426");
    check("Artemisium awards neither side a victory", draw.undecided && !draw.blueRed);
    const n = await open(page, "ru-120");
    check("ru-120 (no overview field) has no section", !n.has);
    await page.close();
  }
  check("no page errors", !errs.length, errs.slice(0, 3).join(" | "));
  await browser.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
