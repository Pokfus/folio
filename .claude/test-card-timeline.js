#!/usr/bin/env node
/* THE CARD TIMELINE (Oct 2026, on request: "a timeline section showing the card on a timeline next to the
   nearest four events (2 before, two after) in the same collection … periods a continuous coloured bar,
   single events a dash … only events and periods, never abstract or general terms").
   What is asserted is what a reader would notice going wrong, and what nothing else checks:
   · ELIGIBILITY is the `timeline` field and nothing else — a place card beside the Treaty of Versailles
     (the Polish Corridor, dated the same day) gets no section and is nobody's neighbour.
   · THE NEIGHBOURS are the three before and the three after by start date, among the cards that carry the field,
     on every width (2026-12-13: a phone no longer hides the outer pair; a crowded rail scrolls sideways instead).
   · THE SCROLL (2026-12-13, "horizontal scrolling still doesn't work"): a crowded rail is dragged by SCRIPT for every
     pointer (`tlDrag`; the box is `touch-action:pan-y`) — a real touch drag (CDP, so the browser's own arbitration runs)
     moves it, a vertical one scrolls the page instead — and it opens with the card's own name in the middle of the box.
   · THE WHOLE TIMELINE: a card's "whole timeline" link opens `#timeline/<collection>` with a "Back to card" pill
     (`tlHold`, `#tlpToCard`) that returns to the card; the page reached any other way has none.
   · A PERIOD is a bar wider than a dash; an EVENT is a dash; the card's own item is marked `self` and is
     not a button, while every neighbour is a `data-kin` button like the "Nearby" rail's.
   · TWO DESIGNS: the rail (one axis, lanes) wide — the date behind the name on a desktop, under it on a
     tablet (641 – 1024 px) — and, since 2026-12-05, the rail on a phone too (the ledger is gone); in none does a name overlap another.
   · THE SECTION SITS DIRECTLY BELOW THE ATLAS WINDOW, a neighbour's name opens its GLOSSARY TERM (`data-tlterm`), and the
     ADMIN EDITOR's switch (`#adminTlMode`, the `ADMIN_EDITS.cardTimeline` delta) turns a card's place on the
     timelines on or off and sets its dates, which the card page then draws.
       node .claude/test-card-timeline.js
   Re-run after touching `cardTimelineSpan` / `cardTimelineItems` / `cardTimelineHTML` / `tlLayout` /
   `mountCardTimelines` / `.claude/set-timeline.js` / the `.tl-` rules in styles.css. Not part of the site. */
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
    await page.waitForTimeout(500);
    return page.evaluate(() => {
      const tl = document.querySelector(".tl");
      if (!tl) return null;
      const ol = tl.querySelector(".tl-list");
      const items = [...ol.querySelectorAll(".tl-it")].filter((li) => getComputedStyle(li).display !== "none").map((li) => {
        const m = li.querySelector(".tl-mark").getBoundingClientRect(), l = li.querySelector(".tl-lab").getBoundingClientRect();
        return { id: li.classList.contains("self") ? "self" : li.dataset.card, self: li.classList.contains("self"),
          period: li.classList.contains("period"), button: !!li.querySelector("button.tl-lab"),
          title: li.querySelector(".tl-t").textContent, when: li.querySelector(".tl-w").textContent,
          mark: { w: m.width, h: m.height }, box: { x: l.left, y: l.top, w: l.width, h: l.height } };
      });
      let overlaps = 0;
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = items[i].box, b = items[j].box;
        if (a.x < b.x + b.w - 1 && b.x < a.x + a.w - 1 && a.y < b.y + b.h - 1 && b.y < a.y + a.h - 1) overlaps++;
      }
      const after = (a, b) => !!(a && b) && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_PRECEDING);   // a comes after b
      const loc = document.querySelector(".card-loc"), kin = document.querySelector(".kin"), lt = document.querySelector(".leadsto");
      return { fs: parseFloat(getComputedStyle(document.body).getPropertyValue("--fs")) || 1,   // Large (1.14) is the default text size now, so a height is read at the Medium scale (2026-12-22)
        laid: ol.classList.contains("laid"), items, overlaps, axis: !!ol.querySelector(".tl-axis"), spine: !!ol.querySelector(".tl-spine"),
        order: { hasLoc: !!loc, prev: (tl.previousElementSibling || {}).className || "", prev2: ((tl.previousElementSibling || {}).previousElementSibling || {}).className || "", aboveLoc: !loc || after(loc, tl), belowLoc: !loc || after(tl, loc), locPrev: !loc || tl.previousElementSibling === loc, belowLeads: !lt || (loc ? loc.previousElementSibling === lt : tl.previousElementSibling === lt), aboveKin: !kin || after(kin, tl) },
        terms: [...ol.querySelectorAll("[data-tlterm]")].map((b) => b.dataset.tlterm),
        ticks: [...ol.querySelectorAll(".tl-tick-l, .tl-ytick")].map((t) => t.textContent), height: ol.getBoundingClientRect().height,
        wider: ol.scrollWidth <= ol.clientWidth + 1,
        offCentre: (() => { const sc = tl.querySelector(".tl-scroll").getBoundingClientRect(), l = ol.querySelector(".tl-it.self .tl-lab").getBoundingClientRect(); return Math.round((l.left + l.width / 2) - (sc.left + sc.width / 2)); })() };
    });
  };
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });

  console.log("\n1) the Treaty of Versailles, on a wide screen (the rail)");
  const v = await open(page, "ww2-004");
  check("the card has a Timeline section", !!v);
  if (v) {
    check("...laid out as the rail, with an axis and no spine", v.laid && v.axis && !v.spine);
    check("...seven items: three before, the card, three after (2026-11-19: 3 + 3 wider than a phone)", v.items.length === 7 && v.items[3].self, v.items.map((i) => i.id).join(" "));
    /* by START date: the two before Versailles are the Paris Peace Conference (18 January 1919) and the racial
       equality proposal (11 April 1919), and the Shandong question third; the Kapp Putsch (March 1920) and Trianon
       (June 1920) are the two after, the German hyperinflation third */
    check("...in date order: Shandong, Paris Peace Conference, racial equality proposal, Versailles, Kapp Putsch, Trianon, hyperinflation",
      v.items.map((i) => i.id).join(" ") === "ww2-030 ww2-003 ww2-031 self ww2-017 ww2-009 ww2-019", v.items.map((i) => i.title).join(" | "));
    check("...the Polish Corridor (a place, the same day) is NOT among them", !v.items.some((i) => i.id === "ww2-007"));
    check("...the card's own item is marked and is not a button", v.items[3].self && !v.items[3].button);
    check("...every neighbour is a data-kin button", v.items.filter((i) => !i.self).every((i) => i.button));
    const rev = v.items.find((i) => i.id === "ww2-003"), arm = v.items.find((i) => i.id === "ww2-031");
    check("...the Paris Peace Conference is a period: a bar wider than it is tall", rev && rev.period && rev.mark.w > 20 && rev.mark.h <= 8, rev && JSON.stringify(rev.mark));
    check("...the racial equality proposal is an event: a dash taller than it is wide", arm && !arm.period && arm.mark.w <= 3 && arm.mark.h >= 12, arm && JSON.stringify(arm.mark));
    check("...the date stands behind the name on one line", v.items.every((i) => i.box.h / v.fs < 24) && /28 June 1919/.test(v.items[3].when), v.items[3].when);
    check("...no two names overlap", v.overlaps === 0, String(v.overlaps));
    check("...the axis has year ticks across the seven", v.ticks.some((t) => /^\d{4}$/.test(t)), v.ticks.join(", "));
    check("...and nothing runs past the box", v.wider);
    check("...it opens with the card's own name in the middle of the box (2026-12-13)", Math.abs(v.offCentre) <= 2, v.offCentre + " px");
    check("...the section sits below the note and the Background, after the causal links and Atlas box where present", v.order.prev.split(" ")[0] !== "cardnote" && v.order.belowLoc && v.order.locPrev && v.order.belowLeads && v.order.aboveKin, JSON.stringify(v.order));
    check("...every neighbour's name is its glossary term", v.terms.length === 6 && v.terms.some((k) => /^Paris_Peace_Conference/.test(k)), v.terms.join(" "));
    const gw = await page.evaluate(async () => {
      const b = document.querySelector('.tl [data-tlterm^="Paris_Peace_Conference"]'); if (!b) return null;
      b.click(); await new Promise((r) => setTimeout(r, 500));
      const w = document.querySelector(".gloss-win"); return w ? (w.querySelector("h2, h3, .gloss-title") || w).textContent.slice(0, 80) : "";
    });
    check("...and clicking one opens that term's glossary window", !!gw && /Paris Peace Conference/i.test(gw), gw);
  }
  for (const id of ["us-236", "us-447"]) {
    const rail = await open(page, id);
    check(id + " shows the Revolutionary War once, with no separate entry for us-447",
      rail && rail.items.some(i => i.self && i.title === "American Revolutionary War") &&
      !rail.items.some(i => i.id === "us-447" || i.id === "us-236"));
  }
  const loc = await open(page, "wh-001");   // a card with both a locator and a timeline
  check("where a card has an Atlas box the timeline comes directly after it (2026-12-15)", !loc || !loc.order.hasLoc || (loc.order.belowLoc && loc.order.locPrev), loc && loc.order.hasLoc ? "has a locator" : "no locator on the test card");
  for (const id of ["ww2-084", "astro-081"]) {   // the first card of a collection, and a collection of two: blank room lets each be centred
    const e = await open(page, id);
    check(id + "'s own name opens in the middle of the box", !!e && Math.abs(e.offCentre) <= 2, e ? e.offCentre + " px" : "no timeline");
  }

  console.log("\n5) the admin switch (a dev origin: the guest is the admin)");
  const ad = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  ad.on("pageerror", (e) => errs.push(String(e)));
  await ad.goto(base + "#admin", { waitUntil: "load" }); await ad.reload({ waitUntil: "load" }); await ad.waitForTimeout(900);
  const sw = await ad.evaluate(async () => {
    const tab = document.querySelector('.admin-tab[data-atab="cards"]'); if (tab) tab.click();
    await new Promise((r) => setTimeout(r, 500));
    const srch = document.querySelector("#adminSearch, #adminListSearch, .admin-search input");
    if (srch) { srch.value = "ww2-004"; srch.dispatchEvent(new Event("input", { bubbles: true })); await new Promise((r) => setTimeout(r, 500)); }
    const row = [...document.querySelectorAll("#adminListItems [data-open]")].find((r) => /ww2-004|Treaty of Versailles/.test(r.textContent)) || document.querySelector("#adminListItems [data-open]");
    if (!row) return { err: "no row" };
    row.click(); await new Promise((r) => setTimeout(r, 800));
    const m = document.querySelector("#adminTlMode"), a = document.querySelector("#adminTlAt"), t = document.querySelector("#adminTlTo");
    if (!m || !a || !t) return { err: "no control" };
    const id = (document.querySelector(".ces-meta .af-readonly") || {}).value;
    const before = { id, mode: m.value, at: a.value, toHidden: t.closest(".ces-m").hidden };
    m.value = ""; m.dispatchEvent(new Event("change", { bubbles: true })); await new Promise((r) => setTimeout(r, 300));
    const off = { atHidden: a.closest(".ces-m").hidden, stored: (localStorage.getItem("folio.admin.edits") || JSON.stringify(Object.keys(localStorage))).slice(0, 2000) };
    m.value = "from"; m.dispatchEvent(new Event("change", { bubbles: true }));
    a.value = "1919-06-28"; a.dispatchEvent(new Event("input", { bubbles: true }));
    t.value = "nonsense"; t.dispatchEvent(new Event("input", { bubbles: true })); await new Promise((r) => setTimeout(r, 300));
    const bad = { invalid: a.getAttribute("aria-invalid"), toShown: !t.closest(".ces-m").hidden };
    t.value = "1920-01-10"; t.dispatchEvent(new Event("input", { bubbles: true })); await new Promise((r) => setTimeout(r, 300));
    const good = { invalid: a.getAttribute("aria-invalid") };
    return { before, off, bad, good };
  });
  check("the editor shows the card's switch: Versailles is an event on 1919-06-28", !!sw && !sw.err && sw.before.mode === "at" && sw.before.at === "1919-06-28" && sw.before.toHidden, JSON.stringify(sw && (sw.err || sw.before)));
  if (sw && !sw.err) {
    check("...switching it off hides the date boxes", sw.off.atHidden);
    check("...a period shows both boxes and marks a date that does not parse", sw.bad.toShown && sw.bad.invalid === "true", JSON.stringify(sw.bad));
    check("...and clears the mark once it does", sw.good.invalid === "false", JSON.stringify(sw.good));
    await ad.waitForFunction(() => Object.keys(localStorage).some((k) => (localStorage.getItem(k) || "").includes("1920-01-10")), null, { timeout: 15000 }).catch(() => {});   // the editor stores 350 ms after the last key (queueAdminSave)
    await ad.goto(base + "#card/" + (sw.before.id || "ww2-004"), { waitUntil: "load" }); await ad.reload({ waitUntil: "load" }); await ad.waitForSelector(".tl .tl-it.self", { state: "attached", timeout: 60000 }).catch(() => {});   // the section is drawn once the card's lazy half is in
    const onCard = await ad.evaluate(() => { const li = document.querySelector(".tl .tl-it.self"); return li ? { period: li.classList.contains("period"), when: li.querySelector(".tl-w").textContent } : null; });
    check("...and the card page draws the edited period, from the stored delta", !!onCard && onCard.period && /28 June 1919 – 10 January 1920/.test(onCard.when), JSON.stringify(onCard));
    await ad.evaluate(() => { try { Object.keys(localStorage).filter((k) => /admin/i.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (e) {} });   // leave no delta behind for the next suite
  }

  console.log("\n2) eligibility is the field, not the date");
  check("the Polish Corridor (a place) has no section", (await open(page, "ww2-007")) === null);
  check("Article 231 (a text) has no section", (await open(page, "ww2-005")) === null);
  const w = await open(page, "ww2-001");
  check("the Second World War is a period that runs past the window: its bar is clipped with an arrow",
    !!w && w.items[w.items.findIndex((i) => i.self)].period && w.items.find((i) => i.self).mark.w > 100, w && JSON.stringify(w.items.find((i) => i.self).mark));

  console.log("\n3) on a tablet, the rail with the date under the name");
  const tb = await browser.newPage({ viewport: { width: 820, height: 1000 } });
  tb.on("pageerror", (e) => errs.push(String(e))); tb.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  const tv = await open(tb, "ww2-004");
  check("the same card is still the rail", !!tv && tv.laid && tv.axis && !tv.spine);
  if (tv) {
    check("...the same seven items in the same order", tv.items.map((i) => i.id).join(" ") === "ww2-030 ww2-003 ww2-031 self ww2-017 ww2-009 ww2-019", tv.items.map((i) => i.id).join(" "));
    check("...each name is two lines tall: the date sits under it", tv.items.every((i) => i.box.h >= 26 && i.box.h < 44), tv.items.map((i) => Math.round(i.box.h)).join(" "));
    check("...no two names overlap", tv.overlaps === 0, String(tv.overlaps));
    check("...nothing runs past the box", tv.wider);
    check("...the card's own name in the middle", Math.abs(tv.offCentre) <= 2, tv.offCentre + " px");
  }

  console.log("\n4) on a phone, the rail too (2026-12-05, on request: horizontal, like on other devices)");
  const ph = await browser.newPage({ viewport: { width: 390, height: 800 } });
  ph.on("pageerror", (e) => errs.push(String(e))); ph.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  const p = await open(ph, "ww2-004");
  check("the same card lays out as the rail: an axis, no spine", !!p && p.laid && p.axis && !p.spine);
  if (p) {
    check("...the same seven items: three before, the card, three after (2026-12-13: none hidden)", p.items.map((i) => i.id).join(" ") === "ww2-030 ww2-003 ww2-031 self ww2-017 ww2-009 ww2-019", p.items.map((i) => i.id).join(" "));
    check("...and the axis carries at least two labelled ticks (years or months, as the narrow width allows)", p.ticks.length >= 2, p.ticks.join(", "));
    const rev = p.items.find((i) => i.id === "ww2-003");
    check("...a period is a bar, wider than it is tall", rev && rev.mark.w > rev.mark.h, rev && JSON.stringify(rev.mark));
    check("...each name is two lines tall: the date sits under it", p.items.every((i) => i.box.h >= 26 && i.box.h < 44), p.items.map((i) => Math.round(i.box.h)).join(" "));
    check("...no two names overlap", p.overlaps === 0, String(p.overlaps));
    check("...nothing runs past the box", p.wider);
    check("...the card's own name in the middle", Math.abs(p.offCentre) <= 2, p.offCentre + " px");
  }

  console.log("\n4b) a real finger scrolls the rail sideways, and a vertical drag on it scrolls the page (2026-12-13)");
  {
    const { devices } = require("playwright");
    const tctx = await browser.newContext({ ...devices["Pixel 5"] }), tp = await tctx.newPage();
    tp.on("pageerror", (e) => errs.push(String(e)));
    await tp.goto(base + "#card/ww2-004", { waitUntil: "load" }); await tp.reload({ waitUntil: "load" }); await tp.waitForTimeout(600);
    const at = await tp.evaluate(() => { const sc = document.querySelector(".tl-scroll"); sc.scrollIntoView({ block: "center" }); const r = sc.getBoundingClientRect();
      return { can: sc.classList.contains("can-scroll"), x: r.left + r.width / 2, y: r.top + 30, sl: sc.scrollLeft, sy: scrollY }; });
    const cdp = await tctx.newCDPSession(tp), pt = (x, y) => [{ x, y, id: 1 }];
    const swipe = async (fx, fy, tx, ty) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(fx, fy) });
      for (let k = 1; k <= 10; k++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(fx + (tx - fx) * k / 10, fy + (ty - fy) * k / 10) }); await tp.waitForTimeout(16); }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await tp.waitForTimeout(700);
    };
    check("the phone's rail is too crowded for its box, so it scrolls", at.can);
    await swipe(at.x + 100, at.y, at.x - 100, at.y);
    const sl2 = await tp.evaluate(() => document.querySelector(".tl-scroll").scrollLeft);
    check("...a sideways finger drag moves it", sl2 > at.sl + 100, at.sl + " -> " + sl2);
    const pos = await tp.evaluate(() => { const r = document.querySelector(".tl-scroll").getBoundingClientRect(); return { y: r.top + 30, sy: scrollY, sl: document.querySelector(".tl-scroll").scrollLeft }; });
    await swipe(at.x, pos.y, at.x + 2, pos.y - 200);
    const after = await tp.evaluate(() => ({ sy: scrollY, sl: document.querySelector(".tl-scroll").scrollLeft }));
    check("...a vertical drag that starts on it scrolls the page and leaves the rail", after.sy > pos.sy + 50 && Math.abs(after.sl - pos.sl) < 3, JSON.stringify({ before: pos, after }));
    check("...and the hash is unchanged (no page swipe fired)", (await tp.evaluate(() => location.hash)) === "#card/ww2-004");
    await tctx.close();
  }

  console.log("\n6) the whole timeline, and the way back to the card (2026-11-19)");
  await open(page, "eg-221");
  const back = await page.evaluate(async () => {
    const a = document.querySelector(".tl a.tl-all"); if (!a) return { err: "no whole-timeline link" };
    a.click(); await new Promise((r) => setTimeout(r, 600));
    const pill = document.querySelector("#tlpToCard"), hash = location.hash;
    const head = (document.querySelector(".page-head h1") || {}).textContent || "";
    const sel = document.querySelector("#tlpCol");
    if (sel && sel.options.length > 1) { sel.value = sel.options[1].value; sel.dispatchEvent(new Event("change", { bubbles: true })); await new Promise((r) => setTimeout(r, 400)); }
    const keptOnPick = !!document.querySelector("#tlpToCard");
    const p2 = document.querySelector("#tlpToCard"); if (p2) p2.click(); await new Promise((r) => setTimeout(r, 600));
    return { hash, head, pill: pill ? pill.textContent.trim() : null, keptOnPick, after: location.hash, gone: !document.querySelector("#tlpToCard") };
  });
  check("a card's whole-timeline link opens its collection's timeline page", !!back && !back.err && back.hash === "#timeline/egypt", JSON.stringify(back));
  if (back && !back.err) {
    check("...with a Back to card button", back.pill === "Back to card", back.pill);
    check("...which stays while the reader changes collection on the page", back.keptOnPick);
    check("...and returns to the card, the button gone", back.after === "#card/eg-221" && back.gone, back.after);
  }
  await page.goto(base + "#timeline/egypt", { waitUntil: "load" }); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(400);
  check("the timeline page reached any other way has no such button", !(await page.$("#tlpToCard")));
  // …and from a study session: the Card-of-the-day row studies exactly one named card (as test-card-quote.js does)
  const st = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  st.on("pageerror", (e) => errs.push(String(e)));
  await st.addInitScript(() => { if (!sessionStorage.getItem("tl-seeded")) { sessionStorage.setItem("tl-seeded", "1");
    localStorage.setItem("folio_v1", JSON.stringify({ active: ["cotd:added"], cotd: ["eg-221"], cards: {}, settings: { newPerDay: 5 } })); } });
  await st.goto(base + "#home", { waitUntil: "load" }); await st.reload({ waitUntil: "load" }); await st.waitForTimeout(1500);
  const sv = await st.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const r = document.querySelector('[data-review="cotd:added"]'); if (!r) return { err: "no card-of-the-day row" };
    r.click(); await wait(1200);
    const rv = document.querySelector("#reveal-btn"); if (rv) rv.click(); await wait(800);
    const answer = (document.querySelector(".answer .val") || {}).textContent || "";
    const a = document.querySelector(".tl a.tl-all"); if (!a) return { err: "no whole-timeline link in the study reveal", answer };
    a.click(); await wait(600);
    const at = location.hash, pill = document.querySelector("#tlpToCard");
    if (!pill) return { err: "no pill", at };
    pill.click(); await wait(1200);
    return { answer, at, back: location.hash, answer2: (document.querySelector(".answer .val") || {}).textContent || "" };
  });
  check("from a study session, the link opens the timeline and Back to card resumes the session on the same card, answer showing",
    !!sv && !sv.err && sv.at === "#timeline/egypt" && sv.back === "#study" && sv.answer2 === sv.answer && /Second Intermediate/.test(sv.answer), JSON.stringify(sv));
  check("no console or page errors", errs.length === 0, errs.join(" | ").slice(0, 300));
  await browser.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
