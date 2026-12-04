// A BOOK'S OWN PICTURES (Dec 2026, `bookFigsApply` in app.js; books/figures/<id>.js from .claude/book-figures.json;
// docs/library-feature.md "A book's own pictures").
//
//   NODE_PATH=<scratch>/node_modules node .claude/test-book-figures.js [--shots]
//
// Wikimedia is never reached: every upload.wikimedia.org request is answered here with a small grey PNG, and one
// picture's address is answered 404 to prove a picture that cannot load takes its frame away. Asserted:
//   1. the pictures land in their chapters, in the book's order, each after the paragraph its row names, never
//      inside a <p>, a quotation or the front matter; a figure carries its printed label and caption and links
//      to its Commons page;
//   2. a reader's highlight made AFTER a picture is put back on exactly the words it was made on — the caption is
//      outside the offsets (`bkTextNodes`); the read-aloud player skips a picture (`.ls-skip`);
//   3. two pictures after one paragraph keep the table's order (Plate V before Plate VI in Section 12);
//   4. a broken picture is removed, not left as a broken box;
//   5. a book with no pictures asks for no figures file;
//   6. Euclid (Dec 2026): every figure of the eight books after its paragraph, with no label or caption (the edition
//      prints none), each drawn at its printed share of a 28em measure (`pw`, the table's `pageWidth`).
//   7. Ebbinghaus (Dec 2026): a ROW's own `pageWidth` wins over the book's — six figures cut from the scans at
//      different scales, each drawn at its printed share, so a narrower FILE (Fig. 1, 491 px) can be drawn wider
//      than a broader one (Fig. 3, 541 px); two figures after one paragraph (Figs. 3 and 4); no label or caption.
//   8. The Origin (Dec 2026): a book's ONE picture, a folding plate wider than the printed page — no `pageWidth`, so
//      drawn across the measure; it stands in Section 5 only, just before the paragraph that introduces it ("The
//      accompanying diagram…"), with no label or caption (the plate prints none), and fits a phone's width.
//   9. Uncle Tom's Cabin (Dec 2026): a printed CAPTION with no label (the 1852 plates are unnumbered) — the caption
//      line alone, no <b>; six plates in six chapters of two volumes, each after its paragraph, across the measure.
//  10. The Descent of Man (Dec 2026): FIVE pictures after one paragraph (Figs. 72–76 in Section 19), in the table's
//      order; and one book-level `pageWidth` with pictures both under it (drawn at their share) and wider than it
//      (Fig. 70, 1,700 px of a 1,400 px measure: `pw` held to 1, drawn across the measure).
// --shots writes docs/mockups/library-figures/darwin-section-3.png (desktop) and -phone.png.
//
// Re-run after touching bookFigsApply, bookIngest's figures queue, bookBundle, bkTextNodes, any `.bk-fig` rule in
// styles.css, or .claude/book-figures.js.
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SHOTS = process.argv.includes("--shots");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const SUPA = /^https:\/\/[a-z0-9]+\.supabase\.co/;
const asked = [];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  asked.push(p);
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}

/* a w×h grey PNG, built here so the suite needs no image file */
function png(w, h) {
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 0;
  const raw = Buffer.alloc((w + 1) * h, 0xc8); for (let y = 0; y < h; y++) raw[y * (w + 1)] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
const GREY = png(60, 80);

global.window = {};
require(path.join(ROOT, "books/figures/darwin-expression-of-emotions.js"));
const FIGS = window.FOLIO_BOOK_FIGS_IN[0].figs;
const ID = "darwin-expression-of-emotions";
const BROKEN = FIGS.find((f) => f.label === "Fig. 21.");
require(path.join(ROOT, "books/figures/euclid-elements.js"));
const EFIGS = window.FOLIO_BOOK_FIGS_IN.find((b) => b.id === "euclid-elements").figs;
require(path.join(ROOT, "books/figures/ebbinghaus-memory.js"));
const MFIGS = window.FOLIO_BOOK_FIGS_IN.find((b) => b.id === "ebbinghaus-memory").figs;
const MROWS = require(path.join(ROOT, ".claude/book-figures.json"))["ebbinghaus-memory"].figures;
require(path.join(ROOT, "books/figures/darwin-origin-of-species.js"));
const OFIGS = window.FOLIO_BOOK_FIGS_IN.find((b) => b.id === "darwin-origin-of-species").figs;
require(path.join(ROOT, "books/figures/stowe-uncle-toms-cabin.js"));
const UFIGS = window.FOLIO_BOOK_FIGS_IN.find((b) => b.id === "stowe-uncle-toms-cabin").figs;
require(path.join(ROOT, "books/figures/darwin-descent-of-man.js"));
const DFIGS = window.FOLIO_BOOK_FIGS_IN.find((b) => b.id === "darwin-descent-of-man").figs;

async function open(ctx, hash, vp) {
  const page = await ctx.newPage();
  if (vp) await page.setViewportSize(vp);
  await page.route(SUPA, (r) => r.abort());
  await page.route(/^https:\/\/upload\.wikimedia\.org\//, (r) => {
    const u = r.request().url();
    if (u === BROKEN.src || u === BROKEN.src500) return r.fulfill({ status: 404, body: "" });
    return r.fulfill({ status: 200, contentType: "image/png", body: GREY });
  });
  await page.addInitScript(() => {
    try { ["folio_library_tour_v1", "folio_book_tour_v1", "folio_marker_tour_v1"].forEach((k) => localStorage.setItem(k, "1")); } catch (e) {}
  });
  await page.goto("http://127.0.0.1:" + server.address().port + "/" + hash);
  return page;
}
const ready = (page) => page.waitForSelector(".bk-prose p", { timeout: 20000 });

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });

  /* ---- 1. placement, chapter by chapter ---- */
  const page = await open(ctx, "#book/" + ID + "/1");
  await ready(page);
  const chs = [...new Set(FIGS.map((f) => f.n))];
  for (const n of chs) {
    await page.evaluate((n) => { location.hash = "#book/darwin-expression-of-emotions/" + n; }, n);
    await page.waitForFunction((n) => { const h = document.querySelector(".bk-ch-n"); return h && h.textContent.trim() === "Section " + n; }, n, { timeout: 15000 });
    await page.waitForTimeout(150);
    const want = FIGS.filter((f) => f.n === n);
    const got = await page.evaluate(() => {
      const prose = document.querySelector(".bk-prose");
      const ps = Array.from(prose.querySelectorAll("p"));
      return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
        let prev = f.previousElementSibling; while (prev && prev.matches("figure.bk-fig")) prev = prev.previousElementSibling;
        return {
          label: (f.querySelector("figcaption b") || {}).textContent || "",
          cap: (f.querySelector(".bk-fig-cap") || {}).textContent || "",
          href: (f.querySelector(".bk-fig-src") || {}).href || "",
          after: prev ? ps.indexOf(prev) + 1 : -1,
          nested: !!f.parentElement.closest("p, blockquote"),
          top: f.parentElement === prose,
          skip: f.classList.contains("ls-skip"),
          alt: (f.querySelector("img") || {}).alt || "",
        };
      });
    });
    // the broken picture is lazy and may not have been asked for yet; its removal is checked in part 4
    const expect = want.filter((f) => f !== BROKEN);
    for (let i = got.length - 1; i >= 0; i--) if (got[i].label === BROKEN.label) got.splice(i, 1);
    check("Section " + n + ": " + expect.length + " picture(s), in the book's order",
      got.map((g) => g.label).join("|") === expect.map((f) => f.label).join("|"), JSON.stringify(got.map((g) => g.label)));
    check("Section " + n + ": each after the paragraph its row names", got.every((g, i) => expect[i] && g.after === expect[i].at),
      JSON.stringify(got.map((g) => g.after)) + " vs " + JSON.stringify(expect.map((f) => f.at)));
    check("Section " + n + ": never inside a paragraph or a quotation", got.every((g) => !g.nested && g.top));
    check("Section " + n + ": label, caption, Commons link, alt and .ls-skip", got.every((g, i) =>
      g.cap.startsWith(expect[i].label) && g.cap.includes(expect[i].cap) && g.href === expect[i].href && g.alt === expect[i].alt && g.skip));
  }
  // the front matter and a section with no picture carry none
  await page.evaluate(() => { location.hash = "#book/darwin-expression-of-emotions/4"; });
  await page.waitForFunction(() => document.querySelector(".bk-ch-n").textContent.trim() === "Section 4");
  check("a section with no picture has none", (await page.$$(".bk-fig")).length === 0);

  /* ---- 3. two plates after… : Plate V (p. 255) before Plate VI (p. 264) in Section 12 ---- */
  const s12 = FIGS.filter((f) => f.n === 12).map((f) => f.label);
  check("Section 12: Plate V comes before Plate VI, as the 1872 pages put them", s12.join("|") === "Plate V.|Plate VI.");

  /* ---- 4. the broken picture went ---- */
  await page.evaluate(() => { location.hash = "#book/darwin-expression-of-emotions/13"; });
  await page.waitForFunction(() => document.querySelector(".bk-ch-n").textContent.trim() === "Section 13");
  await page.evaluate(() => Array.from(document.querySelectorAll(".bk-fig img")).forEach((i) => i.scrollIntoView()));
  await page.waitForTimeout(800);
  const labels13 = await page.$$eval(".bk-fig figcaption b", (bs) => bs.map((b) => b.textContent));
  check("a picture that cannot load takes its frame away (Fig. 21 answered 404)", !labels13.includes("Fig. 21.") && labels13.includes("Fig. 20."), JSON.stringify(labels13));

  /* ---- 2. a highlight after a picture lands on its own words ---- */
  const PHRASE = "These actions, as will hereafter be explained";
  await page.evaluate(() => { location.hash = "#book/darwin-expression-of-emotions/3"; });
  await page.waitForFunction(() => document.querySelector(".bk-ch-n").textContent.trim() === "Section 3");
  const off = await page.evaluate((phrase) => {
    const prose = document.querySelector(".bk-prose");
    const w = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode.closest(".bk-fig") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let t = "", n; while ((n = w.nextNode())) t += n.nodeValue;
    const firstFig = prose.querySelector(".bk-fig"), a = t.indexOf(phrase);
    // the phrase must stand AFTER the first picture, or the test proves nothing
    const pos = firstFig && a >= 0 ? firstFig.compareDocumentPosition(Array.from(prose.querySelectorAll("p")).find((p) => p.textContent.includes(phrase))) : 0;
    return { a, after: !!(pos & Node.DOCUMENT_POSITION_FOLLOWING) };
  }, PHRASE);
  check("the test phrase stands after a picture", off.a > 0 && off.after, JSON.stringify(off));
  await page.evaluate(([id, a, len]) => {
    const all = JSON.parse(localStorage.getItem("folio_book_hl_v1") || "{}");
    all[id + "|3"] = [{ a: a, b: a + len, c: "y", i: "figtest" }];
    localStorage.setItem("folio_book_hl_v1", JSON.stringify(all));
  }, [ID, off.a, PHRASE.length]);
  await page.reload();
  await ready(page);
  await page.waitForSelector(".bk-fig");
  const hlText = await page.$$eval('.bk-hl[data-hl="figtest"]', (s) => s.map((x) => x.textContent).join(""));
  check("a highlight made after a picture is put back on exactly its words", hlText === PHRASE, JSON.stringify(hlText));
  const capHl = await page.$$eval(".bk-fig .bk-hl", (s) => s.length);
  check("no highlight lands inside a caption", capHl === 0);

  if (SHOTS) {
    const dir = path.join(ROOT, "docs/mockups/library-figures");
    fs.mkdirSync(dir, { recursive: true });
    const fig = await page.$(".bk-fig");
    await fig.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -160));
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(dir, "darwin-section-3.png") });
  }
  await page.close();

  /* ---- 5. a book with no pictures asks for no figures file ---- */
  asked.length = 0;
  const p2 = await open(ctx, "#book/zhuangzi/1"); // Aesop gained its woodcuts in Dec 2026
  await ready(p2);
  check("a book with no pictures asks for no figures file", !asked.some((u) => u.startsWith("/books/figures/")), JSON.stringify(asked.filter((u) => u.startsWith("/books"))));
  check("…and draws none", (await p2.$$(".bk-fig")).length === 0);
  await p2.close();

  /* ---- 6. Euclid: 277 unlabelled figures, each its printed share of the page (`pw`) ---- */
  const EID = "euclid-elements";
  const pe = await open(ctx, "#book/" + EID + "/1");
  await ready(pe);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const tabName = "Book " + n;   // the head counts tabs: Book XI is "Book 7"
    await pe.evaluate((n) => { location.hash = "#book/euclid-elements/" + n; }, n);
    await pe.waitForFunction((t) => { const h = document.querySelector(".bk-ch-n"); return h && h.textContent.trim() === t; }, tabName, { timeout: 15000 });
    await pe.waitForTimeout(150);
    const want = EFIGS.filter((f) => f.n === n);
    const got = await pe.evaluate(() => {
      const prose = document.querySelector(".bk-prose");
      const ps = Array.from(prose.querySelectorAll("p"));
      return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
        let prev = f.previousElementSibling; while (prev && prev.matches("figure.bk-fig")) prev = prev.previousElementSibling;
        return { src: f.querySelector("img").getAttribute("src"), after: prev ? ps.indexOf(prev) + 1 : -1,
          top: f.parentElement === prose, b: !!f.querySelector("figcaption b"), cap: f.querySelector(".bk-fig-cap").textContent };
      });
    });
    check(tabName + ": " + want.length + " figures, in order, each after the paragraph its row names",
      got.length === want.length && got.every((g, i) => g.src === want[i].src && g.after === want[i].at && g.top),
      JSON.stringify(got.slice(0, 3)) + " vs " + JSON.stringify(want.slice(0, 3).map((f) => [f.src, f.at])));
    check(tabName + ": no label and no caption, as the 1872 page prints none", got.every((g) => !g.b && g.cap === ""));
  }
  // Book I: a small diagram is drawn at its share of a 28em measure, not across it
  await pe.evaluate(() => { location.hash = "#book/euclid-elements/1"; });
  await pe.waitForFunction(() => document.querySelector(".bk-ch-n").textContent.trim() === "Book 1");
  const sized = await pe.evaluate(() => Array.from(document.querySelectorAll(".bk-fig img")).map((i) => {
    const em = parseFloat(getComputedStyle(i).fontSize);
    return { src: i.getAttribute("src"), w: i.getBoundingClientRect().width, em, prose: document.querySelector(".bk-prose").clientWidth };
  }));
  const pwOk = sized.every((z) => {
    const f = EFIGS.find((x) => x.src === z.src);
    const want = Math.min(z.prose, 28 * f.pw * z.em, 0.78 * 900 * f.w / f.h);
    return Math.abs(z.w - want) <= Math.max(1.5, want * 0.015);   // the computed em is rounded
  });
  check("Book I: every figure is its printed share of the measure (28em × w / pageWidth)", pwOk && sized.length > 0,
    JSON.stringify(sized.slice(0, 3)));
  const one = EFIGS.find((f) => f.n === 1 && f.pw < 0.5);
  check("…so a small diagram is narrower than half the measure", !!one && sized.some((z) => z.src === one.src && z.w < 14 * z.em + 1));
  await pe.close();

  /* ---- 7. Ebbinghaus: each row its own printed measure (a row's `pageWidth`) ---- */
  check("Ebbinghaus: every row states its own pageWidth, and the generated pw is w / that row's pageWidth",
    MROWS.length === MFIGS.length && MROWS.every((r) => r.pageWidth > 0 &&
      MFIGS.some((f) => f.src.endsWith("/" + r.file.replace(/ /g, "_").replace(/\(/g, "(")) && Math.abs(f.pw - Math.min(1, r.w / r.pageWidth)) < 0.001)));
  const pm = await open(ctx, "#book/ebbinghaus-memory/1");
  await ready(pm);
  const msized = [];
  for (const n of [...new Set(MFIGS.map((f) => f.n))]) {
    await pm.evaluate((n) => { location.hash = "#book/ebbinghaus-memory/" + n; }, n);
    await pm.waitForFunction((t) => { const h = document.querySelector(".bk-ch-n"); return h && h.textContent.trim() === t; }, "Chapter " + n, { timeout: 15000 });
    await pm.waitForTimeout(150);
    const want = MFIGS.filter((f) => f.n === n);
    const got = await pm.evaluate(() => {
      const prose = document.querySelector(".bk-prose");
      const ps = Array.from(prose.querySelectorAll("p"));
      return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
        let prev = f.previousElementSibling; while (prev && prev.matches("figure.bk-fig")) prev = prev.previousElementSibling;
        const i = f.querySelector("img");
        return { src: i.getAttribute("src"), after: prev ? ps.indexOf(prev) + 1 : -1, top: f.parentElement === prose,
          b: !!f.querySelector("figcaption b"), cap: f.querySelector(".bk-fig-cap").textContent,
          w: i.getBoundingClientRect().width, em: parseFloat(getComputedStyle(i).fontSize), prose: prose.clientWidth };
      });
    });
    check("Ebbinghaus chapter " + n + ": " + want.length + " figure(s), in order, each after the paragraph its row names, no label or caption",
      got.length === want.length && got.every((g, i) => g.src === want[i].src && g.after === want[i].at && g.top && !g.b && g.cap === ""),
      JSON.stringify(got.map((g) => [g.src.slice(-24), g.after])) + " vs " + JSON.stringify(want.map((f) => [f.src.slice(-24), f.at])));
    got.forEach((g) => msized.push(g));
  }
  const mOk = msized.every((z) => {
    const f = MFIGS.find((x) => x.src === z.src);
    const want = Math.min(z.prose, 28 * f.pw * z.em, 0.78 * 900 * f.w / f.h);
    return Math.abs(z.w - want) <= Math.max(1.5, want * 0.015);
  });
  check("Ebbinghaus: every figure is its own row's printed share of the measure", mOk && msized.length === MFIGS.length, JSON.stringify(msized.map((z) => Math.round(z.w))));
  const f1 = msized.find((z) => /Fig\._1_of_Memory/.test(z.src)), f3 = msized.find((z) => /pg_43a/.test(z.src));
  check("…so Fig. 1 (a 491 px file, 0.80 of the page) is drawn wider than Fig. 3 (a 541 px file, 0.61)", !!f1 && !!f3 && f1.w > f3.w, JSON.stringify([f1 && f1.w, f3 && f3.w]));
  await pm.close();

  /* ---- 8. the Origin: one folding plate, across the measure ---- */
  check("Origin: one picture, in Section 5, with no printed share (`pw`) — a folding plate is drawn across the measure",
    OFIGS.length === 1 && OFIGS[0].n === 5 && OFIGS[0].pw === undefined, JSON.stringify(OFIGS.map((f) => [f.n, f.at, f.pw])));
  const po = await open(ctx, "#book/darwin-origin-of-species/4");
  await ready(po);
  await po.waitForTimeout(300);
  check("Origin: Section 4 has no picture", (await po.$$(".bk-fig")).length === 0);
  await po.evaluate(() => { location.hash = "#book/darwin-origin-of-species/5"; });
  await po.waitForSelector(".bk-fig img", { timeout: 15000 });
  const og = await po.evaluate(() => {
    const prose = document.querySelector(".bk-prose");
    const ps = Array.from(prose.querySelectorAll("p"));
    return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
      const i = f.querySelector("img"), prev = f.previousElementSibling, next = f.nextElementSibling;
      return { src: i.getAttribute("src"), after: ps.indexOf(prev) + 1, top: f.parentElement === prose,
        next: next ? next.textContent.trim().slice(0, 40) : "", b: !!f.querySelector("figcaption b"),
        cap: f.querySelector(".bk-fig-cap").textContent, alt: i.getAttribute("alt"),
        w: i.getBoundingClientRect().width, em: parseFloat(getComputedStyle(i).fontSize), prose: prose.clientWidth };
    });
  });
  const o = og[0] || {};
  check("Origin Section 5: one picture, after the paragraph its row names, outside every paragraph",
    og.length === 1 && o.src === OFIGS[0].src && o.after === OFIGS[0].at && o.top, JSON.stringify(og.map((g) => [g.after, g.top])));
  check("…just before the paragraph that introduces it", /^The accompanying diagram/.test(o.next), JSON.stringify(o.next));
  check("…with no label or caption, and its alt text", !o.b && o.cap === "" && o.alt === OFIGS[0].alt);
  const owant = Math.min(o.prose, 28 * o.em, 0.78 * 900 * OFIGS[0].w / OFIGS[0].h);
  check("…as wide as the measure (" + Math.round(o.w) + " px of " + Math.round(owant) + ")", Math.abs(o.w - owant) <= Math.max(1.5, owant * 0.015), JSON.stringify([o.w, owant]));
  await po.evaluate(() => { location.hash = "#book/darwin-origin-of-species/6"; });
  await po.waitForFunction(() => { const h = document.querySelector(".bk-ch-n"); return h && /6/.test(h.textContent); }, null, { timeout: 15000 }).catch(() => {});
  await po.waitForTimeout(300);
  check("Origin: Section 6 has no picture", (await po.$$(".bk-fig")).length === 0);
  await po.close();
  const pop = await open(ctx, "#book/darwin-origin-of-species/5", { width: 390, height: 844 });
  await ready(pop);
  await pop.waitForSelector(".bk-fig img");
  await pop.evaluate(() => document.querySelector(".bk-fig").scrollIntoView());
  await pop.waitForTimeout(300);
  const obox = await pop.$eval(".bk-fig img", (i) => { const r = i.getBoundingClientRect(); return { l: r.left, r: r.right, w: r.width, h: r.height }; });
  check("on a phone the folding plate fits the screen's width (" + Math.round(obox.w) + "×" + Math.round(obox.h) + ")", obox.l >= 0 && obox.r <= 390 && obox.w > 250, JSON.stringify(obox));
  await pop.close();

  /* ---- 9. Uncle Tom's Cabin: a printed caption with no label ---- */
  check("Uncle Tom: six plates, each with a caption and no label, none with a printed share (`pw`)",
    UFIGS.length === 6 && UFIGS.every((f) => f.label === "" && f.cap.length > 10 && f.pw === undefined), JSON.stringify(UFIGS.map((f) => [f.n, f.at, f.label, f.pw])));
  const pu = await open(ctx, "#book/stowe-uncle-toms-cabin/1");
  await ready(pu);
  for (const n of [...new Set(UFIGS.map((f) => f.n))]) {
    await pu.evaluate((n) => { location.hash = "#book/stowe-uncle-toms-cabin/" + n; }, n);
    await pu.waitForFunction((t) => { const h = document.querySelector(".bk-ch-n"); return h && h.textContent.trim() === t; }, "Chapter " + n, { timeout: 15000 });
    await pu.waitForTimeout(150);
    const want = UFIGS.filter((f) => f.n === n);
    const got = await pu.evaluate(() => {
      const prose = document.querySelector(".bk-prose");
      const ps = Array.from(prose.querySelectorAll("p"));
      return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
        const i = f.querySelector("img");
        return { src: i.getAttribute("src"), after: ps.indexOf(f.previousElementSibling) + 1, top: f.parentElement === prose,
          b: !!f.querySelector("figcaption b"), cap: f.querySelector(".bk-fig-cap").textContent,
          w: i.getBoundingClientRect().width, em: parseFloat(getComputedStyle(i).fontSize), prose: prose.clientWidth };
      });
    });
    const g = got[0] || {}, f = want[0];
    const uw = Math.min(g.prose, 28 * g.em, 0.78 * 900 * f.w / f.h);
    check("Uncle Tom chapter " + n + ": one plate after the paragraph its row names, its printed caption alone, across the measure",
      got.length === 1 && g.src === f.src && g.after === f.at && g.top && !g.b && g.cap === f.cap && Math.abs(g.w - uw) <= Math.max(1.5, uw * 0.015),
      JSON.stringify(got.map((x) => [x.after, x.b, x.cap, Math.round(x.w)])) + " vs " + JSON.stringify([f.at, f.cap, Math.round(uw)]));
  }
  await pu.evaluate(() => { location.hash = "#book/stowe-uncle-toms-cabin/6"; });
  await pu.waitForFunction(() => document.querySelector(".bk-ch-n").textContent.trim() === "Chapter 6");
  await pu.waitForTimeout(300);
  check("Uncle Tom: a chapter with no plate has none", (await pu.$$(".bk-fig")).length === 0);
  await pu.close();

  /* ---- 10. The Descent of Man: five pictures after one paragraph; pw both under and held to 1 ---- */
  const d19 = DFIGS.filter((f) => f.n === 19);
  const atCount = {}; d19.forEach((f) => { atCount[f.at] = (atCount[f.at] || 0) + 1; });
  const five = Object.keys(atCount).find((k) => atCount[k] === 5);
  check("Descent: five figures share one paragraph of Section 19 (Figs. 72–76)", !!five &&
    d19.filter((f) => String(f.at) === five).map((f) => f.label).join("|") === "Fig. 72.|Fig. 73.|Fig. 74.|Fig. 75.|Fig. 76.",
    JSON.stringify(atCount));
  check("Descent: a file wider than the measure has pw 1, a narrow one its share",
    DFIGS.some((f) => f.label === "Fig. 70." && f.pw === 1) && DFIGS.some((f) => f.label === "Fig. 34." && f.pw > 0.4 && f.pw < 0.5));
  const pd = await open(ctx, "#book/darwin-descent-of-man/19");
  await ready(pd);
  await pd.waitForSelector(".bk-fig img", { timeout: 15000 });
  await pd.waitForTimeout(300);
  const dg = await pd.evaluate(() => {
    const prose = document.querySelector(".bk-prose");
    const ps = Array.from(prose.querySelectorAll("p"));
    return Array.from(prose.querySelectorAll("figure.bk-fig")).map((f) => {
      let prev = f.previousElementSibling; while (prev && prev.matches("figure.bk-fig")) prev = prev.previousElementSibling;
      const i = f.querySelector("img");
      return { src: i.getAttribute("src"), after: ps.indexOf(prev) + 1, top: f.parentElement === prose,
        label: (f.querySelector("figcaption b") || {}).textContent || "", w: i.getBoundingClientRect().width,
        em: parseFloat(getComputedStyle(i).fontSize), prose: prose.clientWidth };
    });
  });
  check("Descent Section 19: " + d19.length + " figures, in order, each after the paragraph its row names, with its label",
    dg.length === d19.length && dg.every((g, i) => g.src === d19[i].src && g.after === d19[i].at && g.top && g.label === d19[i].label),
    JSON.stringify(dg.map((g) => [g.label, g.after])) + " vs " + JSON.stringify(d19.map((f) => [f.label, f.at])));
  const dOk = dg.every((z) => {
    const f = d19.find((x) => x.src === z.src);
    const want = Math.min(z.prose, 28 * f.pw * z.em, 0.78 * 900 * f.w / f.h);
    return Math.abs(z.w - want) <= Math.max(1.5, want * 0.015);
  });
  check("Descent Section 19: each figure its printed share of the measure, the widest across it", dOk, JSON.stringify(dg.map((z) => Math.round(z.w))));
  await pd.close();

  /* ---- the phone: a tall plate fits the screen ---- */
  const ph = await open(ctx, "#book/" + ID + "/7", { width: 390, height: 844 });
  await ready(ph);
  await ph.waitForSelector(".bk-fig img");
  await ph.evaluate(() => document.querySelector(".bk-fig").scrollIntoView());
  await ph.waitForTimeout(400);
  const box = await ph.$eval(".bk-fig img", (i) => { const r = i.getBoundingClientRect(); return { w: r.width, h: r.height }; });
  check("on a phone Plate I fits the screen (" + Math.round(box.w) + "×" + Math.round(box.h) + ")", box.w <= 390 && box.h <= 844 * 0.8 && box.h > 200, JSON.stringify(box));
  if (SHOTS) await ph.screenshot({ path: path.join(ROOT, "docs/mockups/library-figures/darwin-section-7-phone.png") });
  await ph.close();

  await browser.close();
  server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
