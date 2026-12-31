#!/usr/bin/env node
/* THE EXAMPLE SECTION (2026-11-20, on request: phi-049 "between the background section and sources section, add an
   Example section showcasing a truth table"). A card's optional heavy field `example` ({ intro, table: { head, rows },
   note }) is drawn by cardExampleHTML as `.card-example`:
   · phi-049 has the section, labelled "Example", with a header row and four body rows of T/F;
   · example and history tables fold with the Background while Sources stays available;
   · cards without authored tables tell the history of the topic, with sources and row headings;
   · on a phone the table never widens the page (it scrolls inside `.ex-scroll`);
   · a table wider than its box starts at the box's LEFT edge, so all of it can be scrolled to (2026-12-15: a centring
     flex box left the left half unreachable), and a narrow one is still centred.
       node .claude/test-card-example.js
   Re-run after touching `cardExampleHTML`, the `example` field in card-io.js / CARD_EXTRA_FIELDS, or the
   `.card-example` rules in styles.css. Not part of the site. */
const { chromium } = require("playwright");
const base = require("url").pathToFileURL(require("path").join(__dirname, "..", "index.html")).href;
let pass = 0, fail = 0;
const check = (n, ok, x) => { if (ok) { pass++; console.log("ok    " + n + (x ? "  " + x : "")); } else { fail++; console.log("FAIL  " + n + "  " + (x || "")); } };
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM });
  const errs = [];
  const open = async (page, id) => {
    await page.goto(base + "#card/" + id, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => document.querySelector(".abstract"), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    return page.evaluate(() => {
      const ex = document.querySelector(".card-example");
      const after = (a, b) => !!(a && b) && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_PRECEDING);
      if (!ex) return { has: false };
      const bg = document.querySelector(".bg-collapse"), src = document.querySelector(".src-label");
      return { has: true, label: (ex.querySelector(".label") || {}).textContent,
        head: [...ex.querySelectorAll("thead th")].map((t) => t.textContent),
        rows: [...ex.querySelectorAll("tbody tr")].map((r) => [...r.cells].map((c) => c.textContent).join("")),
        inBg: bg && bg.contains(ex), beforeSrc: !src || after(src, ex),
        pageFits: document.documentElement.scrollWidth <= window.innerWidth + 1 };
    });
  };
  const checkFold = async (page, label) => {
    const table = page.locator(".card-example .ex-table");
    const toggle = async () => {
      await page.locator(".bg-head .label").click();
      await page.locator(".bg-collapse").evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
    };
    await toggle();
    check(label + " folds with Background and leaves Sources available",
      await table.isHidden() && await page.locator(".bg-collapse").evaluate(el => el.offsetHeight === 0) &&
      await page.locator(".src-head").isVisible());
    await toggle();
    check(label + " reopens with Background", await table.isVisible() && await page.locator(".abstract").first().isVisible());
  };
  for (const vp of [{ name: "desktop", width: 1200, height: 900 }, { name: "phone", width: 390, height: 844 }]) {
    console.log("\n" + vp.name);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    page.on("pageerror", (e) => errs.push(String(e)));
    const t = await open(page, "phi-049");
    check("phi-049 has an Example section", t.has && /example/i.test(t.label || ""), t.label);
    check("...with a header row and four rows of T/F", t.head && t.head.length >= 3 && t.rows.length === 4 && t.rows.every((r) => /^[TF]+$/.test(r)), JSON.stringify(t.rows));
    check("...inside Background and before the sources", t.inBg && t.beforeSrc);
    check("...and the page does not scroll sideways", t.pageFits);
    await checkFold(page, "Example");
    if (vp.name === "phone") {
      await open(page, "rm-383");
      const w = await page.evaluate(() => { const b = document.querySelector(".ex-scroll"), t = b && b.querySelector("table");
        if (!b || !t) return null; b.scrollLeft = 0; const bl = b.getBoundingClientRect().left, tl = t.getBoundingClientRect().left;
        return { wide: b.scrollWidth > b.clientWidth + 1, off: Math.round(tl - bl) }; });
      check("a wide table (rm-383) starts at its box's left edge, all of it reachable", w && w.wide && w.off >= 0 && w.off <= 1, JSON.stringify(w));
      await open(page, "phi-049");
      const c = await page.evaluate(() => { const b = document.querySelector(".ex-scroll"), t = b.querySelector("table");
        const B = b.getBoundingClientRect(), T = t.getBoundingClientRect(); return Math.abs((T.left - B.left) - (B.right - T.right)); });
      check("...and a narrow table (phi-049) is still centred", c <= 2, String(c));
    }
    const n = await open(page, "phi-022");
    check("history sits inside Background and precedes sources", n.label === "History" && n.pageFits && n.inBg && n.beforeSrc);
    await checkFold(page, "History");
    check("phi-022 traces the idea from Aristotle to present usage", n.rows[0].includes("Aristotle") && n.rows.at(-1).includes("Present day"));
    for (const [id, first, last] of [
      ["gr-579", "Background", "Later accounts"], ["gr-001", "3100", "1050 BC"],
      ["astro-207", "1066", "1986"], ["wh-016", "million years ago", "1934"]
    ]) {
      const t = await open(page, id);
      check(id + " shows a history table", t.label === "History" && t.head.join("/") === "Date or period/Development" &&
        t.rows.length >= 2 && t.rows[0].includes(first) && t.rows.at(-1).includes(last), t.rows?.length + " rows");
      const history = page.locator(".card-history");
      check(id + " has row headers, footnotes and no peer links", await history.locator('tbody th[scope="row"]').count() === t.rows.length &&
        await history.locator("tbody tr:has(.fn[data-fn])").count() === t.rows.length && !await history.locator("[data-kin]").count());
      check(id + " fits without horizontal scrolling", t.pageFits && await history.locator(".ex-scroll").evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    }
    const research = await open(page, "gr-138");
    check("dates of research are marked as publication years", research.label === "History of research" && research.head[0] === "Published");
    await page.close();
  }
  check("no page errors", !errs.length, errs.slice(0, 3).join(" | "));
  await browser.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
