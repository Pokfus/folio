#!/usr/bin/env node
/* THE FAMILY EXPLORER (2026-12-12, on request: "Implement 5. Explorer for all. Ensure family trees for card subjects in the same
   family are linked so that behind the scenes they refer to the same family tree"). app.js cardFamilyHTML / mountCardFamily / famMount
   over the lazy bundle `families` (families.js, one graph per family; a card's light `family` points into it):
   · rm-904 (Jupiter) draws the explorer: its parents Saturn and Ops, its partners right of it on its row and its siblings left (2026-12-19), each partner's children below them, Mars showing a count of its children, and lines (the SVG) between them;
   · a click on Mars moves the focus: its parents are Jupiter and Juno joined by the double (married) line, its children Romulus and
     Remus, and the line above names it Jupiter's child; Back returns to Jupiter;
   · rm-908 (Mars) points into the SAME graph: it opens on Mars with the same parents and children, offers Jupiter's card as a peek,
     and says that only the recorded relations are shown (Mars's own tree is not researched);
   · rm-430 (Claudius) and rm-384 (Cleopatra) are one family: from Claudius, Antonia Minor → Mark Antony reaches Cleopatra's twins;
   · a card with no pointer (rm-001) has no section; on a phone the section is never wider than the card (it scrolls inside);
   · the focus's name is not repeated above the tree: the centre name is its glossary link;
   · on a desktop a mouse drags a wide tree sideways (famMount's drag, `.fx-wide`), and the drag is not a click;
   · no page error.
       NODE_PATH=… node .claude/test-family-explorer.js
   Re-run after touching cardFamilyHTML, mountCardFamily, famMount, famGraph, famRelation, famLines, families.js or the `.card-family`
   / `.fx-` rules in styles.css. Not part of the site. */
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
    await page.waitForFunction(() => !document.querySelector(".card-family:not(.fx-ready)"), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(400);
  };
  const read = (page) => page.evaluate(() => {
    const sec = document.querySelector(".card-family");
    if (!sec) return { has: false };
    const nmOf = (e) => e ? [...e.childNodes].filter((n) => !(n.matches && n.matches("sup.fn"))).map((n) => n.textContent).join("") : undefined;   // a name without its source markers
    const names = (sel) => [...sec.querySelectorAll(sel)].map((b) => nmOf(b.querySelector(".fx-nm")));
    return { has: true, ready: sec.classList.contains("fx-ready"),
      focus: nmOf(sec.querySelector(".fx-focus .fx-nm")),
      parents: names(".fx-par .fx-n"), chips: names(".fx-g > .fx-chip"), partners: names(".fx-sp"), kids: names(".fx-kids > .fx-n"), sibs: names(".fx-sib"),
      row: ((f) => { const fr = f && f.getBoundingClientRect(), cy = (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; }; return fr ? { sibsLeft: [...sec.querySelectorAll(".fx-sib")].every((e) => e.getBoundingClientRect().right <= fr.left + 1 && Math.abs(cy(e) - cy(f)) < 2), spRight: [...sec.querySelectorAll(".fx-sp")].every((e) => e.getBoundingClientRect().left >= fr.right - 1 && Math.abs(cy(e) - cy(f)) < 2) } : null; })(sec.querySelector(".fx-focus")),
      sibLines: sec.querySelectorAll(".fx-sib").length,
      more: [...sec.querySelectorAll(".fx-kids > .fx-n")].map((b) => nmOf(b.querySelector(".fx-nm")) + ":" + ((b.querySelector(".fx-more") || {}).textContent || "")),
      info: (sec.querySelector(".fx-info") || {}).textContent || "", paths: sec.querySelectorAll(".fx-lines path").length,
      dbl: sec.querySelectorAll(".fx-lines path.fx-dbl").length, wed: !!sec.querySelector(".fx-par .fx-link.fx-wed"),
      chip: !!sec.querySelector(".fx-card") || [...sec.querySelectorAll("button")].some((b) => /open card/i.test(b.textContent)),
      partial: !!sec.querySelector(".fx-partial"), srcs: sec.querySelectorAll(".fx-src li").length, famMarks: sec.querySelectorAll(":scope > .label sup.fn").length,
      /* each name's markers (2026-12-15): the number, and the card's Sources entry it points at */
      nameMarks: [...sec.querySelectorAll(".fx-n .fx-nm")].map((e) => ({ n: nmOf(e), behind: !e.parentNode.querySelector(":scope > sup.fn, :scope > .fx-fns") && (!e.querySelector("sup.fn") || e.lastElementChild.matches("sup.fn")), fns: [...e.querySelectorAll("sup.fn")].map((f) => { const n = +f.dataset.fn, li = document.querySelectorAll("#cpgBack .src-note .src-item")[n - 1]; return { n, shown: f.textContent === String(n), src: li ? li.textContent : null }; }) })), cardSrcs: document.querySelectorAll("#cpgBack .src-note .src-item").length, cardSrcText: [...document.querySelectorAll("#cpgBack .src-note .src-item")].map((li) => li.textContent).join(" | "),
      sw: sec.scrollWidth, cw: sec.clientWidth };
  });
  // the button itself, not its centre: a name's source markers sit inside it and a click on one jumps to the Sources (2026-12-15)
  const go = async (page, name) => { await page.locator(".card-family .fx-n", { hasText: name }).first().evaluate((b) => b.click()); await page.waitForTimeout(450); };
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  page.on("pageerror", (e) => errs.push(String(e)));
  await open(page, "gr-946");
  check("Neoptolemus hangs below the link between Achilles and the unnamed parent", await page.evaluate(() => {
    const rect = (sel) => document.querySelector(".card-family " + sel).getBoundingClientRect();
    const a = rect(".fx-focus"), b = rect(".fx-sp.fx-still"), k = rect(".fx-pg [data-fx=neoptolemus]");
    return a.right < b.left && Math.abs(a.top + a.bottom - b.top - b.bottom) < 3 &&
      k.top > Math.max(a.bottom, b.bottom) && Math.abs(k.left + k.right - a.right - b.left) < 4;
  }));
  await go(page, "Neoptolemus");
  check("the unnamed parent remains beside Achilles when the child is in focus", (await read(page)).parents.join("|") === "Achilles|other parent not named");
  await open(page, "rm-904");
  let r = await read(page);
  check("on Jupiter's tree no god carries years (2026-12-19)", !(await page.evaluate(() => document.querySelectorAll(".card-family .fx-life").length)));
  check("Jupiter (rm-904) has the Family explorer", r.has && r.ready && r.focus === "Jupiter", r.focus);
  check("its parents are Saturn and Ops", JSON.stringify(r.parents) === '["Saturn","Ops"]', JSON.stringify(r.parents));
  check("its partners stand right of it on its own row, with their children below (2026-12-19)", r.partners.includes("Juno") && r.partners.includes("Maia") && r.partners.includes("other parent not named") && !r.chips.length && r.row && r.row.spRight, JSON.stringify(r.partners) + " " + JSON.stringify(r.row));
  check("its siblings stand left of it on the same row (2026-12-19)", r.sibs.length > 0 && r.row && r.row.sibsLeft, JSON.stringify(r.row));
  // waited for, not read once: the lines are redrawn when the web fonts land and the names change width (2026-12-22)
  const sl = await page.waitForFunction(() => { const sec = document.querySelector(".card-family"), st = sec.querySelector(".fx-stage").getBoundingClientRect(); const ends = [...sec.querySelectorAll(".fx-lines path")].map((p) => { const m = p.getAttribute("d").match(/H([\d.]+) V([\d.]+)$/); return m ? [+m[1], +m[2]] : null; }).filter(Boolean);
    return [...sec.querySelectorAll(".fx-sib")].every((e) => { const r = e.getBoundingClientRect(), cx = r.left - st.left + r.width / 2, top = r.top - st.top; return ends.some(([x, y]) => Math.abs(x - cx) < 1.5 && Math.abs(y - top) < 1.5); }); }, null, { timeout: 15000, polling: 250 }).then(() => true, () => false);
  check("…each sibling joined to the parents by a line", sl);
  check("Mars shows how many children it has", r.more.includes("Mars:3 children"), JSON.stringify(r.more.filter((x) => /Mars/.test(x))));
  check("its siblings stand beside it", r.sibs.includes("Juno") && r.sibs.includes("Vesta"), JSON.stringify(r.sibs));
  check("lines are drawn between relatives", r.paths >= 15, r.paths + " paths");
  /* the family's sources sit in the card's own Sources section, not under the tree (2026-12-12, on request) */
  check("the family's sources are in the card's Sources section, none under the tree", r.srcs === 0 && /Nature of the Gods/.test(r.cardSrcText) && /Hyginus/.test(r.cardSrcText), r.srcs + " / " + r.cardSrcs);
  /* …and each source's marker stands behind the NAMES its passage gives, not on the Family label (2026-12-15, on request) */
  check("…the Family label carries no markers", r.famMarks === 0, r.famMarks + "");
  const marked = r.nameMarks.filter((m) => m.fns.length), allFns = [].concat(...r.nameMarks.map((m) => m.fns));
  check("…the marker stands BEHIND each name, not on a line below it (2026-12-19)", r.nameMarks.every((m) => m.behind), JSON.stringify(r.nameMarks.filter((m) => !m.behind).map((m) => m.n)));
  check("…at most one marker per name (2026-12-19)", r.nameMarks.every((m) => m.fns.length <= 1), JSON.stringify(r.nameMarks.filter((m) => m.fns.length > 1).map((m) => m.n)));
  check("…the names carry them: Jupiter and most people on screen have at least one", marked.some((m) => m.n === "Jupiter") && marked.length >= r.nameMarks.length / 2, marked.length + " of " + r.nameMarks.length);
  check("…every name's marker is numbered and points at a family source in the card's Sources section", allFns.length > 0 && allFns.every((f) => f.shown && f.src && /Cicero|Hyginus|Ovid|Virgil/.test(f.src)), JSON.stringify(allFns.filter((f) => !(f.shown && f.src)).slice(0, 3)));
  const jm = await page.evaluate(() => { const f = document.querySelector(".card-family .fx-focus sup.fn"); if (!f) return null; const h = location.hash; f.click(); return { h, after: location.hash, focus: document.querySelector(".card-family .fx-focus .ttip, .card-family .fx-focus").textContent }; });
  check("…and a click on a marker does not move the tree's focus", !!jm && /^Jupiter/.test(jm.focus), JSON.stringify(jm));
  check("Jupiter's own tree is researched (no partial notice)", !r.partial);
  await go(page, "Mars");
  r = await read(page);
  check("a click on Mars moves the focus", r.focus === "Mars", r.focus);
  check("Mars's parents are Jupiter and Juno, married (double line)", JSON.stringify(r.parents) === '["Jupiter","Juno"]' && r.wed && r.dbl === 2, JSON.stringify(r.parents) + " dbl=" + r.dbl);
  check("Mars's children include Romulus and Remus", r.kids.includes("Romulus") && r.kids.includes("Remus"), JSON.stringify(r.kids));
  check("the line above names Mars Jupiter's child", /Jupiter's child/.test(r.info), r.info);
  /* the focus's name is not repeated above the tree; the centre name is the glossary link (2026-12-13) */
  const fl = await page.evaluate(() => { const sec = document.querySelector(".card-family"), f = sec.querySelector(".fx-focus");
    return { infoTip: !!sec.querySelector(".fx-info .ttip"), infoName: /^\s*Mars\b/.test((sec.querySelector(".fx-info") || {}).textContent || ""), tag: f.tagName, tip: (f.querySelector(".ttip") || { dataset: {} }).dataset.k || "" }; });
  check("the line above no longer carries the focus's name or a glossary link", !fl.infoTip && !fl.infoName, JSON.stringify(fl));
  check("the centre name is the glossary link, not a button", fl.tag === "DIV" && !!fl.tip, fl.tag + " " + fl.tip);
  await page.locator(".card-family .fx-focus .ttip").click(); await page.waitForTimeout(400);
  check("…and a click on it opens the glossary window", await page.evaluate(() => !!document.querySelector(".gloss-win")));
  await page.keyboard.press("Escape"); await page.waitForTimeout(300);
  check("…and no Open card chip, though Mars has a card of its own (2026-12-15, on request)", r.chip === false);
  await page.locator(".card-family .fx-reset").click(); await page.waitForTimeout(450);
  r = await read(page);
  check("Back returns to Jupiter", r.focus === "Jupiter", r.focus);
  // the SAME graph from Mars's own card
  await open(page, "rm-908");
  r = await read(page);
  check("Mars's card (rm-908) opens the same family on Mars", r.focus === "Mars" && JSON.stringify(r.parents) === '["Jupiter","Juno"]' && r.kids.includes("Romulus"), r.focus + " " + JSON.stringify(r.parents));
  check("…with Jupiter there to click", await page.evaluate(() => { const b = [...document.querySelectorAll(".card-family .fx-n")].find((x) => /Jupiter/.test(x.textContent)); return !!b; }));
  check("…and says only the recorded relations are shown", r.partial);
  const shared = await page.evaluate(() => { const a = window.cardById("rm-904"), b = window.cardById("rm-908"); return a && b ? [a.family, b.family] : null; }).catch(() => null);
  if (shared) check("both cards point into one graph", /^roman-gods:/.test(shared[0]) && /^roman-gods:/.test(shared[1]), JSON.stringify(shared));
  // Claudius and Cleopatra are one family
  await open(page, "rm-430");
  /* a REAL person's years under the name (2026-12-19, on request); a god has none */
  const life = await page.evaluate(() => ({ focus: (document.querySelector(".card-family .fx-focus .fx-life") || {}).textContent, gods: 0 }));
  check("a real person's years and age sit under the name (2026-12-19)", /^10 (BCE|BC) – 54 (CE|AD) \(63\)$/.test(life.focus || "") || /^(BC|AD)? ?10 BC – AD 54 \(63\)$/.test(life.focus || ""), life.focus);
  await go(page, "Antonia Minor"); await go(page, "Mark Antony");
  r = await read(page);
  check("Claudius's family reaches Mark Antony's children by Cleopatra", r.partners.some((c) => /Cleopatra VII/.test(c)) && r.kids.includes("Alexander Helios"), JSON.stringify(r.partners));
  check("…and names him Claudius's grandparent", /Claudius's grandparent/.test(r.info), r.info);
  await open(page, "rm-001");
  r = await read(page);
  check("a card with no family pointer has no section", !r.has);
  const phone = await browser.newPage({ viewport: { width: 375, height: 800 }, deviceScaleFactor: 1 });
  phone.on("pageerror", (e) => errs.push(String(e)));
  await open(phone, "rm-904");
  r = await read(phone);
  check("phone: the section is never wider than the card", r.has && r.sw <= r.cw + 1, r.sw + " / " + r.cw);
  const fv = await phone.evaluate(() => { const f = document.querySelector(".card-family .fx-focus").getBoundingClientRect(), s = document.querySelector(".card-family .fx-scroll").getBoundingClientRect(); return f.left >= s.left - 1 && f.right <= s.right + 1; });
  check("phone: the focus is in view when the tree is wider than the card", fv);
  if (process.env.SHOT) { await phone.locator(".card-family").screenshot({ path: process.env.SHOT + "-phone.png" }); await page.goto("about:blank"); await open(page, "gr-897"); await page.locator(".card-family").screenshot({ path: process.env.SHOT + "-desk.png" }); }
  /* a MOUSE drags a wide tree sideways, and the drag is not also a click on the name it began on (2026-12-13) */
  const desk = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  desk.on("pageerror", (e) => errs.push(String(e)));
  await open(desk, "rm-904");
  await desk.evaluate(() => document.querySelector(".fx-scroll").scrollIntoView({ block: "center" }));
  const wide = await desk.evaluate(() => { const s = document.querySelector(".fx-scroll"); return { wide: s.classList.contains("fx-wide"), left: s.scrollLeft, bar: s.offsetHeight - s.clientHeight }; });
  const fb = await desk.locator(".card-family .fx-focus").boundingBox();
  await desk.mouse.move(fb.x + fb.width / 2, fb.y + fb.height / 2); await desk.mouse.down();
  for (let i = 1; i <= 8; i++) await desk.mouse.move(fb.x + fb.width / 2 - i * 15, fb.y + fb.height / 2);
  await desk.mouse.up(); await desk.waitForTimeout(300);
  const dr = await desk.evaluate(() => ({ left: document.querySelector(".fx-scroll").scrollLeft, focus: ((e) => e ? [...e.childNodes].filter((n) => !(n.matches && n.matches("sup.fn"))).map((n) => n.textContent).join("") : undefined)(document.querySelector(".fx-focus .fx-nm")) }));
  check("desktop: a wide tree is marked scrollable (grab cursor)", wide.wide);
  check("…and shows no scrollbar: it scrolls by dragging only (2026-12-15, on request)", wide.bar === 0, wide.bar + " px");
  check("desktop: a mouse drag scrolls the tree sideways", dr.left >= wide.left + 100, wide.left + " → " + dr.left);
  check("desktop: the drag does not click the name it began on", dr.focus === "Jupiter", dr.focus);
  check("no page errors", !errs.length, errs.join(" | "));
  await browser.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
