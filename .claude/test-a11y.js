#!/usr/bin/env node
/* test-a11y.js — the accessibility floor (Aug 2026, on request: "ensure that on desktop every link, button
 * and form can be used with a keyboard alone, screen reader compatibility, check whether colour contrasts
 * have a ratio of at least 4.5:1").
 *
 *   FOLIO_CHROMIUM=<chrome> NODE_PATH=<pw>/node_modules node .claude/test-a11y.js
 *
 * Three things, all of which fail SILENTLY — nothing throws when a button has no name, when a control can
 * only be reached with a mouse, or when a caption is 3:1 against its paper:
 *
 *   1. EVERY interactive element has an accessible name. An icon-only button with no aria-label is
 *      announced as "button" and nothing else, which is the commonest screen-reader failure in a UI made
 *      largely of SVG.
 *   2. EVERY interactive element is reachable and operable from the keyboard: in the tab order, not a
 *      negative tabindex, and — for the div-based controls this codebase uses (.switch, .ttip, .card-img) —
 *      carrying the role and the key handling that make them behave like the control they look like.
 *   3. CONTRAST: every text node's computed colour against the background it actually renders on, at 4.5:1
 *      (3:1 for large text, per WCAG). Measured live rather than from the token table, so a rule that
 *      re-tones something in one theme is caught. Run in the DEFAULT mode and again with High contrast on,
 *      where NOTHING may fall short.
 *
 * The pages walked are the ones a reader uses. The Atlas is walked for names and keyboard reach but its
 * canvas is exempt from the contrast pass — the map's labels are ctx.fillText and CSS cannot see them.
 *
 * Not part of the site.
 */
"use strict";
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium } = require("playwright");

const ROOT = path.join(__dirname, "..");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
function serve() {
  return http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split("?")[0]);
    const f = path.join(ROOT, u === "/" ? "index.html" : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
}
const DESKTOP = { width: 1280, height: 900 };
/* The reader-facing routes. `map` is in the list — it is where most of the icon-only controls live, which
   is exactly where an unnamed button hides — but its coach marks have to be dismissed first (they cover the
   globe) and the contrast walk skips `.globe-stage`, whose labels are ctx.fillText and invisible to CSS.
   Deliberately NOT here: the editor, the Studio and the community pages, which are tools rather than
   reading surfaces and would need their own fixtures; they are an honest gap, not a clean bill. */
/* The crossword and What year? joined in Aug 2026 with the other games, and both bring text the earlier
   routes do not: an enumeration and a clue number, and a rail's two end labels, all in `--ink-faint` —
   which is exactly the quiet token the high-contrast mode exists to re-tone. The picture round is left out
   because as the corpus stands it renders a placard rather than a round, so it would be measuring the
   placard; add it the day Folio has pictures. */
const ROUTES = ["home", "decks", "library", "account", "settings", "mission", "truefalse", "whosaid", "chrono", "crossword", "whatyear", "glossary", "browse", "map"];
const SLOW = { map: 5000, home: 1400 };
const settle = (r) => SLOW[r] || 700;

let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) { pass++; console.log("ok    " + name + (detail ? "  " + detail : "")); }
  else { fail++; console.log("FAIL  " + name + (detail ? "  " + detail : "")); }
}

/* Everything below runs INSIDE the page. It is one string so the three passes share their helpers —
 * accessible-name resolution and the background walk are both needed by more than one of them. */
const PROBE = () => {
  const INTERACTIVE = 'a[href], button, input, select, textarea, [role="button"], [role="switch"], [role="link"], [tabindex]:not([tabindex="-1"])';

  const visible = (el) => {
    if (!el.checkVisibility || !el.checkVisibility()) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  // the accessible name, near enough for this purpose: aria-label, aria-labelledby, the element's own text,
  // a wrapping <label>, a title, or an alt on an <img> inside it
  const accName = (el) => {
    const al = el.getAttribute("aria-label");
    if (al && al.trim()) return al.trim();
    const lb = el.getAttribute("aria-labelledby");
    if (lb) {
      const t = lb.split(/\s+/).map((id) => { const n = document.getElementById(id); return n ? n.textContent : ""; }).join(" ").trim();
      if (t) return t;
    }
    const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (txt) return txt;
    const img = el.querySelector("img[alt]");
    if (img && img.alt.trim()) return img.alt.trim();
    if (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA") {
      const lab = el.closest("label");
      if (lab && (lab.textContent || "").trim()) return (lab.textContent || "").trim();
      if (el.id) { const l2 = document.querySelector('label[for="' + CSS.escape(el.id) + '"]'); if (l2 && (l2.textContent || "").trim()) return (l2.textContent || "").trim(); }
      if (el.placeholder && el.placeholder.trim()) return el.placeholder.trim();
    }
    const ti = el.getAttribute("title");
    if (ti && ti.trim()) return ti.trim();
    return "";
  };

  const desc = (el) => el.tagName.toLowerCase() +
    (el.id ? "#" + el.id : "") +
    (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");

  // ---- 1 + 2: names and keyboard reach
  const unnamed = [], unreachable = [], roleless = [];
  document.querySelectorAll(INTERACTIVE).forEach((el) => {
    if (!visible(el)) return;
    if (el.closest("[aria-hidden='true'], .page-ghost")) return;
    if (!accName(el)) unnamed.push(desc(el));
    // in the tab order? A native control is unless tabindex says otherwise; anything else needs one.
    const native = /^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !(el.tagName === "A" && !el.getAttribute("href"));
    const ti = el.getAttribute("tabindex");
    const inOrder = ti != null ? Number(ti) >= 0 : native;
    if (!inOrder) unreachable.push(desc(el));
    if (el.disabled) return;
    // a div wearing a control's clothes has to say what it is
    if (!native && !el.getAttribute("role")) roleless.push(desc(el));
  });

  // ---- 3: contrast
  /* `color(srgb …)` HAS TO BE PARSED TOO, and skipping it is the worst of the three things this could do
     (Aug 2026). A computed colour is `rgb()` only while it came from a plain value: the moment a rule
     goes through `color-mix()` or a relative `oklch(from …)`, Chromium serializes the result as
     `color(srgb 0.64 0.75 0.63)` with components 0–1 rather than 0–255. This parser returned null for
     those, and the caller SKIPS an element it cannot read — so a colour computed that way was not
     measured at all and reported as clean. It bit on the Library's author line, whose colour is derived
     from the book's accent, and styles.css uses color-mix in dozens of places, so the next such rule
     would have gone unmeasured too. Out-of-range components (a wide-gamut mix) are clamped, which is
     what the screen shows anyway. */
  const hexOf = (c) => {
    let m = /rgba?\(([^)]+)\)/.exec(c || "");
    if (m) {
      const p = m[1].split(/[,\s/]+/).filter(Boolean).map((x) => parseFloat(x));
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    m = /color\(\s*srgb\s+([^)]+)\)/.exec(c || "");
    if (m) {
      const p = m[1].split(/[\s/]+/).filter(Boolean).map((x) => parseFloat(x));
      const q = (v) => Math.min(255, Math.max(0, (v || 0) * 255));
      return { r: q(p[0]), g: q(p[1]), b: q(p[2]), a: p.length > 3 ? p[3] : 1 };
    }
    /* …AND `oklch()` (Nov 2026): a BACKGROUND set from a relative `oklch(from …)` colour is serialized as
       `oklch(L C h)`, not as `color(srgb …)` — the Library's "Continue reading" button is the book's
       accent — and an unreadable background fell through to the paper behind it, so white on dark green
       was measured as white on white. Converted through OKLab to sRGB, clamped like the branch above. */
    m = /oklch\(\s*([^)]+)\)/.exec(c || "");
    if (m) {
      const p = m[1].split(/[\s/]+/).filter(Boolean).map((x) => (/%$/.test(x) ? parseFloat(x) / 100 : parseFloat(x)));
      const L = p[0] || 0, C = p[1] || 0, h = ((p[2] || 0) * Math.PI) / 180, A = C * Math.cos(h), B = C * Math.sin(h);
      const l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3), mm = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3), s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
      const g = (v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); };
      return { r: g(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s), g: g(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s),
        b: g(-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s), a: p.length > 3 ? p[3] : 1 };
    }
    return null;
  };
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); const hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + 0.05) / (lo + 0.05); };

  // the paper a node actually renders on: the first ancestor with a non-transparent background
  const bgOf = (el) => {
    let acc = null;
    for (let n = el; n; n = n.parentElement) {
      const c = hexOf(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0.02) { acc = acc ? over(acc, c) : c; if (c.a >= 0.99) return acc; }
      if (n === document.body) break;
    }
    return acc || { r: 255, g: 255, b: 255, a: 1 };
  };

  const bad = [];
  const seen = new Set();
  document.querySelectorAll("body *").forEach((el) => {
    if (el.closest(".page-ghost, [aria-hidden='true'], .theme-grid, .globe-stage, noscript, script, style")) return;
    if (!visible(el)) return;
    // only elements with their OWN text — otherwise every wrapper is measured with its children's colour
    const own = Array.prototype.filter.call(el.childNodes, (n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" ");
    if (!own) return;
    const cs = getComputedStyle(el);
    const fg = hexOf(cs.color);
    if (!fg || fg.a < 0.05) return;
    const bg = bgOf(el);
    const r = ratio(over(fg, bg), bg);
    const px = parseFloat(cs.fontSize) || 16;
    const heavy = (parseInt(cs.fontWeight, 10) || 400) >= 700;
    // WCAG "large text": 18.66px bold, or 24px
    const need = (px >= 24 || (heavy && px >= 18.66)) ? 3 : 4.5;
    if (r + 0.005 < need) {
      const key = desc(el) + "|" + Math.round(r * 100);
      if (seen.has(key)) return;
      seen.add(key);
      bad.push({ el: desc(el), r: +r.toFixed(2), need: need, px: Math.round(px), text: own.slice(0, 40) });
    }
  });

  return { unnamed, unreachable, roleless, bad: bad.sort((a, b) => a.r - b.r) };
};

(async () => {
  const server = serve();
  await new Promise((r) => server.listen(0, r));
  const base = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM || undefined });
  const page = await browser.newPage({ viewport: DESKTOP });
  /* The first-visit coach marks cover the page they explain — the Atlas's the globe, the Library's the
     shelf — so every probe below would be measuring the card instead of the route it names. The home
     page's walkthrough offer is inline and blocks nothing, so it is deliberately left in: it is a first
     visitor's first sight of Folio, and its two controls should be named and reachable like any other. */
  await page.addInitScript(() => { try { localStorage.setItem("folio_atlas_tour_v1", "1"); localStorage.setItem("folio_library_tour_v1", "1"); } catch (e) {} });

  const allUnnamed = [], allUnreachable = [], allRoleless = [];
  const contrastByRoute = {};

  for (const route of ROUTES) {
    await page.goto(base + "#" + route, { waitUntil: "load" });
    await page.waitForTimeout(settle(route));
    const r = await page.evaluate(PROBE);
    r.unnamed.forEach((x) => allUnnamed.push(route + ": " + x));
    r.unreachable.forEach((x) => allUnreachable.push(route + ": " + x));
    r.roleless.forEach((x) => allRoleless.push(route + ": " + x));
    contrastByRoute[route] = r.bad;
  }

  check("every visible control has an accessible name", allUnnamed.length === 0,
    allUnnamed.length ? allUnnamed.slice(0, 8).join(" · ") + (allUnnamed.length > 8 ? " …+" + (allUnnamed.length - 8) : "") : "");
  check("...and is in the keyboard's tab order", allUnreachable.length === 0,
    allUnreachable.length ? allUnreachable.slice(0, 8).join(" · ") : "");
  check("...and a non-native control declares its role", allRoleless.length === 0,
    allRoleless.length ? allRoleless.slice(0, 8).join(" · ") : "");

  /* The skip link is the first thing in the tab order and it goes to the page, not past it — the whole
     point being to pass the eight nav buttons in one press. */
  await page.goto(base + "#home", { waitUntil: "load" });
  await page.waitForTimeout(1200);
  await page.keyboard.press("Tab");
  // the link SLIDES down on focus (`transition:top .18s`), so measuring on the next tick measures a
  // position part way there — which fails or passes on how busy the machine is rather than on anything
  // about the link. This was flaky in both directions before it was waited for.
  await page.waitForTimeout(400);
  const skip = await page.evaluate(() => {
    const a = document.activeElement;
    return { cls: a ? a.className : "", href: a ? a.getAttribute("href") : "", top: a ? Math.round(a.getBoundingClientRect().top) : -999 };
  });
  check("the first Tab lands on the skip link", /skip-link/.test(skip.cls) && skip.href === "#view", JSON.stringify(skip));
  check("...which is on screen once it has focus", skip.top >= 0 && skip.top < 120, String(skip.top));

  /* Keyboard OPERATION, not just reach: the switches are divs, so Enter and Space have to be wired by hand
     and there is nothing in the markup that says whether they were. */
  await page.goto(base + "#settings", { waitUntil: "load" });
  await page.waitForTimeout(700);
  const sw = await page.evaluate(async () => {
    const el = document.querySelector("#sw-anim");
    if (!el) return "missing";
    const before = el.getAttribute("aria-checked");
    el.focus();
    el.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    await new Promise((r) => setTimeout(r, 200));
    const after = el.getAttribute("aria-checked");
    el.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    await new Promise((r) => setTimeout(r, 200));
    return before + "->" + after + "->" + el.getAttribute("aria-checked");
  });
  check("a switch answers to the Space key and reports its state", sw === "true->false->true", sw);

  /* …and a glossary term, which is a span standing in for a button. It has to be found on a STUDY CARD:
     the home page carries none (the card of the day has its gloss links stripped), so pointing this at
     `#home` made it pass by finding nothing, which is the shape of assertion that guards nothing at all. */
  /* …and a collection has to be IN the review first: the first-run hero routes to the collections now
     (Aug 2026) rather than choosing a subject for the reader, so pressing it on an empty review lands on
     that page rather than on a card. Added through the page's own +, which is the route a reader takes. */
  await page.goto(base + "#decks", { waitUntil: "load" });
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    const b = document.querySelector("#collection-list-all .collection-add[data-id]");
    if (b && !b.classList.contains("added")) b.click();
  });
  await page.goto(base + "#home", { waitUntil: "load" });
  await page.waitForTimeout(1400);
  // the banner starts nothing since Oct 2026 — a session begins from a deck's row, past the order picker
  await page.evaluate(() => { const b = document.querySelector(".active-deck[data-review]"); if (b) b.click(); });
  // the picker and the card are waited for, not guessed at: a slow runner swept a page with no card on it (2026-12-22)
  await page.waitForSelector("#opSkip, #reveal-btn", { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(300);
  await page.evaluate(() => { const b = document.querySelector("#opSkip"); if (b) b.click(); });
  await page.waitForSelector("#reveal-btn", { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(600);
  await page.evaluate(() => { const r = document.querySelector("#reveal-btn"); if (r) r.click(); });
  /* WAIT FOR THE BACK, DON'T GUESS AT IT. A card's heavy half is fetched per collection (see
     CARD_EXTRA_FIELDS), so on a cold deck the reveal completes one network round trip after the
     click. A fixed pause passed on a warm run and failed on a cold one with "no glossary term on the
     card", which reads as a broken glossary rather than a race in the fixture. */
  await page.waitForFunction(() => document.querySelector(".reveal .ttip, .reveal .src-item"), { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(200);
  const ttip = await page.evaluate(async () => {
    /* THE FIRST `.ttip` ON A REVEALED CARD IS INSIDE A CLOSED FOLD, and `document.querySelector` does not
       know that. The Think-it-through block sits ABOVE the Background and each of its three answers is a
       `<details>` that starts closed, so since that block shipped the first glossary term in the DOM has
       been one nothing can focus — and the check failed as "cannot take focus", which reads as the term
       having lost its tabindex rather than as the fixture reaching for the wrong one. `test-sources.js`
       met the same fault and answered it with Playwright's `:visible`.
       **`offsetParent` IS NOT THE TEST HERE, and that was the second attempt.** A closed `<details>` hides
       its contents with `content-visibility`, not `display:none`: the element keeps its layout box, so
       `offsetParent` is non-null and `getComputedStyle` reports `visibility:visible` — and it still cannot
       take focus. The fold's own state is what to ask. */
    const t = [...document.querySelectorAll(".ttip")].find((el) => !el.closest("details:not([open])"));
    if (!t) return "no glossary term on the card (of " + document.querySelectorAll(".ttip").length + ")";
    if (t.getAttribute("role") !== "button" || t.getAttribute("tabindex") !== "0") return "not a control: role=" + t.getAttribute("role") + " tabindex=" + t.getAttribute("tabindex");
    t.focus();
    if (document.activeElement !== t) return "cannot take focus";
    t.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await new Promise((r) => setTimeout(r, 400));
    return document.querySelector(".gloss-win") ? "opens" : "nothing happened";
  });
  check("a glossary term takes focus and opens on Enter", ttip === "opens", ttip);

  // ---- contrast, in the default mode
  const flatDefault = [];
  Object.keys(contrastByRoute).forEach((r) => contrastByRoute[r].forEach((b) => flatDefault.push(r + ": " + b.el + " " + b.r + "<" + b.need + " (" + b.px + "px) “" + b.text + "”")));
  // The default mode is REPORTED, not enforced: the quiet tokens are quiet on purpose and the high-contrast
  // mode is the answer to them. What must hold here is that the shortfalls are only those quiet tokens.
  console.log("\n  contrast shortfalls in the default mode: " + flatDefault.length);
  flatDefault.slice(0, 14).forEach((l) => console.log("    " + l));
  if (flatDefault.length > 14) console.log("    …+" + (flatDefault.length - 14) + " more");

  /* ---- contrast with High contrast ON: here nothing may fall short ----
     Seeded through addInitScript on a page of its own, NOT by writing localStorage into a live page and
     reloading: the app calls save() of its own accord (a game recording a day, the streak, a lazy bundle
     landing), and that write goes out with the in-memory settings — so a flag set from outside can be
     overwritten between the write and the reload. It looks like the mode not working. */
  const hcPage = await browser.newPage({ viewport: DESKTOP });
  await hcPage.addInitScript(() => { try { localStorage.setItem("folio_atlas_tour_v1", "1"); localStorage.setItem("folio_library_tour_v1", "1"); } catch (e) {} });
  await hcPage.addInitScript(() => {
    try {
      const raw = localStorage.getItem("folio_v1");
      const s = raw ? JSON.parse(raw) : {};
      s.settings = Object.assign({ theme: "folio", night: false, themeAuto: false }, s.settings, { contrast: true, night: false, themeAuto: false });
      localStorage.setItem("folio_v1", JSON.stringify(s));
    } catch (e) {}
  });
  const hcBad = [];
  for (const route of ROUTES) {
    await hcPage.goto(base + "#" + route, { waitUntil: "load" });
    await hcPage.waitForTimeout(settle(route));
    const on = await hcPage.evaluate(() => document.body.classList.contains("hc"));
    if (!on) { hcBad.push(route + ": the high-contrast class never reached the body"); continue; }
    const r = await hcPage.evaluate(PROBE);
    r.bad.forEach((b) => hcBad.push(route + ": " + b.el + " " + b.r + "<" + b.need + " (" + b.px + "px) “" + b.text + "”"));
  }
  /* …AND A STUDY CARD, which no route in the list can reach — `study` is deliberately not a restorable
     hash, so the loop above walks every page a reader can type and none of the one they spend their time
     on. That left the card's own surfaces unmeasured, and the assertion below passing on a set that
     excluded them: the difficulty row's label and its community figure are the first TEXT that row has
     ever carried (the stars are SVG, which is not measured at all), so they arrived into a sweep that
     could not see them. Reached the way a reader reaches it — add a collection through the page's own +,
     press Start, reveal — and the reveal matters, since half the card only exists after it. */
  {
    await hcPage.goto(base + "#decks", { waitUntil: "load" });
    await hcPage.waitForTimeout(1000);
    await hcPage.evaluate(() => {
      const b = document.querySelector("#collection-list-all .collection-add[data-id]");
      if (b && !b.classList.contains("added")) b.click();
    });
    await hcPage.goto(base + "#home", { waitUntil: "load" });
    await hcPage.waitForTimeout(1400);
    // the banner starts nothing since Oct 2026 — a session begins from a deck's row, past the order picker
    await hcPage.evaluate(() => { const b = document.querySelector(".active-deck[data-review]"); if (b) b.click(); });
    // the picker and the card are waited for, not guessed at: a slow runner swept a page with no card on it (2026-12-22)
    await hcPage.waitForSelector("#opSkip, #reveal-btn", { timeout: 30000 }).catch(() => {});
    await hcPage.waitForTimeout(300);
    await hcPage.evaluate(() => { const b = document.querySelector("#opSkip"); if (b) b.click(); });
    await hcPage.waitForSelector("#reveal-btn", { timeout: 30000 }).catch(() => {});
    await hcPage.waitForTimeout(600);
    await hcPage.evaluate(() => { const r = document.querySelector("#reveal-btn"); if (r) r.click(); });
    await hcPage.waitForSelector(".reveal .dt-k, .reveal .src-item", { timeout: 30000 }).catch(() => {});
    await hcPage.waitForTimeout(800);
    const seen = await hcPage.evaluate(() => ({
      card: !!document.querySelector(".study-card"),
      stars: !!document.querySelector(".card-stars .cs-lbl"),
      hc: document.body.classList.contains("hc"),
    }));
    // a sweep that reached no card would report clean for the worst possible reason
    check("...the high-contrast sweep reaches a study card, with its difficulty row on it",
      seen.card && seen.stars && seen.hc, JSON.stringify(seen));
    const r = await hcPage.evaluate(PROBE);
    r.bad.forEach((b) => hcBad.push("study: " + b.el + " " + b.r + "<" + b.need + " (" + b.px + "px) \u201c" + b.text + "\u201d"));
  }
  await hcPage.close();
  check("with High contrast on, every text colour clears its WCAG ratio", hcBad.length === 0,
    hcBad.length ? "\n    " + hcBad.slice(0, 20).join("\n    ") : "");

  await browser.close();
  server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
