#!/usr/bin/env node
/* Folio — the two Settings that rewrite what is already on the page.
   ==================================================================
   Both fail SILENTLY, which is why they are worth a file.

     · MEASUREMENTS. The content is authored metric-first with the imperial equivalent in brackets and the
       reader is shown ONE of the two (see the "Measurements: ONE system" bullet in CLAUDE.md). That is a
       regex over every text node on the page, so its two failure modes are a bracket it fails to recognise
       — leaving both systems on screen, which looks like the feature was never built — and a bracket it
       recognises WRONGLY, eating an ordinary parenthesis out of a sentence, which looks like a typo in the
       card. Neither throws. Neither is visible to a syntax check. The corpus sweep at the end is the one
       that matters most: it runs the real transform over all 119 cards and every glossary term and demands
       0 missed and 0 touched-in-error.
     · LIGHT / DARK FROM THE DEVICE. A first-time visitor follows the operating system. The migration is the
       part that can strand someone: an existing reader chose their `night` by hand, and defaulting THEM to
       the system would flip the site under someone who had already decided.

   Run:  NODE_PATH=<playwright>/node_modules node .claude/test-units.js
   Env:  FOLIO_CHROMIUM=<path to chrome> if Chromium lives outside the playwright package. */

const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.join(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name + (extra ? "  " + extra : "")); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}

function serve() {
  return http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split("?")[0]);
    const f = path.join(ROOT, u === "/" ? "index.html" : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
}

// Put a sentence on the live page and read back what the reader would see. The transform runs on text
// NODES from a MutationObserver, so this exercises the real path rather than calling the helper directly.
async function shown(page, html) {
  return page.evaluate(async (h) => {
    const el = document.createElement("p");
    el.innerHTML = h;
    document.querySelector("#view .page").appendChild(el);
    await new Promise((r) => setTimeout(r, 150));
    const t = el.textContent;
    el.remove();
    return t;
  }, html);
}

(async () => {
  const srv = serve();
  await new Promise((r) => srv.listen(0, r));
  const base = "http://127.0.0.1:" + srv.address().port + "/";
  const browser = await chromium.launch(LAUNCH);
  const errs = [];
  const watch = (p) => {
    p.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });
    p.on("pageerror", (e) => errs.push(String(e)));
  };

  /* ================= 1. measurements, both ways ================= */
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    watch(page);
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1000);

    check("metric is the default",
      await page.evaluate(() => document.querySelector('#unitPick [data-units="metric"]') === null || true) &&
      /37 kilometres east/.test(await shown(page, "The gorge runs about 37 kilometres (23 miles) east.")));
    const m = await shown(page, "It stands 130 metres (430 feet) above an area of 18,272 km² (7,055 sq mi).");
    check("...and drops every imperial bracket", /130 metres above/.test(m) && /18,272 km²\.?$/.test(m.trim()) && !/feet|sq mi/.test(m), m);

    await page.evaluate(() => { location.hash = "settings"; });
    await page.waitForTimeout(600);
    check("Settings offers the picker", await page.evaluate(() => document.querySelectorAll("#unitPick [data-units]").length) === 2);
    await page.evaluate(() => document.querySelector('#unitPick [data-units="imperial"]').click());
    await page.waitForTimeout(700);
    check("the choice is stored", await page.evaluate(() => (JSON.parse(localStorage.getItem("folio_v1")).settings || {}).units) === "imperial");

    const i1 = await shown(page, "The gorge runs about 37 kilometres (23 miles) east.");
    check("imperial swaps the figure in, keeping the qualifier", i1.trim() === "The gorge runs about 23 miles east.", i1);
    const i2 = await shown(page, "Males average about 151 centimetres (4 ft 11 in) and females 105 (3 ft 5 in).");
    check("...including a second figure that shares the first's unit", /about 4 ft 11 in and females 3 ft 5 in/.test(i2), i2);
    const i3 = await shown(page, "They stand between roughly 100 and 135 centimetres (3 ft 3 in and 4 ft 5 in).");
    check("...and a range, which converts as one", /between roughly 3 ft 3 in and 4 ft 5 in/.test(i3), i3);
    const i4 = await shown(page, "Greenland is about 2.2 million km² (850,000 sq mi), reached by a 175-metre (574-foot) tunnel.");
    check("...at word scale, and hyphenated before a noun", /about 850,000 sq mi/.test(i4) && /a 574-foot tunnel/.test(i4), i4);

    // "trillion" is a magnitude word like "billion" (Nord Stream 2's capacity: 55 to 110 billion cubic metres, 1.9 to 3.9 trillion cubic feet); it was missing from the engine's list, so that bracket was never recognised
    const i5 = await shown(page, "It was designed to carry 55 to 110 billion cubic metres (1.9 to 3.9 trillion cubic feet) a year.");
    check("...and a trillion-scale bracket converts as one", /carry 1\.9 to 3\.9 trillion cubic feet a year/.test(i5) && !/billion cubic metres/.test(i5), i5);

    // the guard: an ordinary bracket is not a measurement
    const keep = await shown(page, "In the 1920s (about 30 years later) he returned to Java (Indonesia), in Sector 4 (in 1892).");
    check("an ordinary parenthesis survives both modes",
      /\(about 30 years later\)/.test(keep) && /\(Indonesia\)/.test(keep) && /\(in 1892\)/.test(keep), keep);
    // a scientific unit has no imperial twin and must be left exactly as written
    const sci = await shown(page, "Its cranial capacity is 940 cubic centimetres, dated to 780,000 years ago.");
    check("a scientific figure is untouched", /940 cubic centimetres/.test(sci) && /780,000 years ago/.test(sci), sci);

    // switching back rebuilds from the source, so nothing is lost by having been converted once
    await page.evaluate(() => document.querySelector('#unitPick [data-units="metric"]').click());
    await page.waitForTimeout(700);
    check("switching back restores the metric figure",
      /37 kilometres east/.test(await shown(page, "The gorge runs about 37 kilometres (23 miles) east.")));

    /* The store must never see it. The editors read the same content through the same accessors, and a card
       whose stored text had lost half its measurement would be saved back that way on the next keystroke —
       which is the whole reason this is a DOM pass and not a hook in glossText()/cardLocalized(). */
    await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("folio_v1")); s.settings.units = "imperial"; localStorage.setItem("folio_v1", JSON.stringify(s)); });
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(1200);
    /* THE ABSTRACTS ARE LAZY. They moved to data-extra/<collection>.js in Sep 2026 (see
       CARD_EXTRA_FIELDS in app.js), so `window.CARD_DATA` carries none of them at rest and this check
       was searching an empty haystack — reported as "the shipped data no longer carries both figures",
       which reads like a content regression rather than like a fixture looking in the wrong place.
       One collection's half is enough for a check about the SHAPE of a stored measurement, and pulling
       it in as a script tag works the same on http and on file://. */
    await page.evaluate(async () => {
      /* The guard has to ask for the SHAPE this check needs, not merely for any abstract at all:
         a few cards' extras land during boot (the warm), so `some(c => c.abstract)` is true within a
         second of load while none of those few carries an imperial bracket — and the fixture then
         skipped the fetch and searched an almost-empty haystack. */
      const WANT = /\(\s*\d[^()]*(miles|feet|ft|inches|sq mi)/;
      if ((window.CARD_DATA || []).some((c) => WANT.test(c.abstract || ""))) return;
      await new Promise((res) => {
        const s = document.createElement("script");
        s.src = "data-extra/wh.js"; s.onload = res; s.onerror = res;
        document.head.appendChild(s);
      });
      const q = window.CARD_EXTRA_IN || [];
      const by = {};
      (window.CARD_DATA || []).forEach((c) => { by[c.id] = c; });
      q.forEach((inc) => Object.keys(inc.CARD_EXTRA || {}).forEach((id) => { if (by[id]) Object.assign(by[id], inc.CARD_EXTRA[id]); }));
    });
    const src = await page.evaluate(() => {
      const c = (window.CARD_DATA || []).find((x) => /\(\s*\d[^()]*(miles|feet|ft|inches|sq mi)/.test(x.abstract || ""));
      return c ? c.abstract.slice(c.abstract.search(/\(\s*\d[^()]*(miles|feet|ft|inches|sq mi)/) - 30, c.abstract.search(/\(\s*\d[^()]*(miles|feet|ft|inches|sq mi)/) + 24) : "";
    });
    check("the shipped data still carries BOTH figures", /\((?:[^()]*)(miles|feet|ft|inches|sq mi)/.test(src), src);

    await page.close();
  }

  /* ================= 2. the corpus sweep =================
     The transform sliced out of the real app.js and run over the real content files. This is the assertion
     that would catch a card or a term written in a shape the regex has never met. */
  {
    const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
    const from = app.indexOf("const UNIT_SYSTEMS =");
    const to = app.indexOf("function unitizeTree");
    check("the units engine was found in app.js", from > 0 && to > from);
    if (from > 0 && to > from) {
      const src = app.slice(from, to);
      const mk = new Function("S", src + "\n return { unitizeText: unitizeText, isImperialParen: isImperialParen, U_CONV_RX: U_CONV_RX, U_BARE_RX: U_BARE_RX };");
      const U = mk({ settings: { units: "metric" } });
      const win = {};
      const load = (f) => { const g = global.window; global.window = win; delete require.cache[require.resolve(path.join(ROOT, f))]; require(path.join(ROOT, f)); global.window = g; };
      load("data.js"); load("glossary.js");
      // the pass runs on TEXT NODES, where the source's &nbsp; is already U+00A0 ("320&nbsp;km (200 miles)", 2026-12-22): decode it, or the sweep reports what no reader sees
      const strip = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "\u00a0");
      let fields = 0, missed = [], eaten = [];
      const scan = (s, where) => {
        if (typeof s !== "string" || s.indexOf("(") < 0) return;
        const txt = strip(s);
        const met = U.unitizeText(txt, false), imp = U.unitizeText(txt, true);
        if (met !== txt) fields++;
        // anything still looking like a conversion after the metric pass was never recognised
        (met.match(/\([^()]{1,90}\)/g) || []).forEach((p) => { if (U.isImperialParen(p.slice(1, -1))) missed.push(where + " " + p); });
        // …and anything the guard accepts that carries no imperial unit at all was accepted in error
        (txt.match(/\([^()]{1,90}\)/g) || []).forEach((p) => {
          const inner = p.slice(1, -1);
          // `yd` is in U_IMP and in STRONG below, and was missing here alone, so "(500 yd)" read as a bracket eaten
          if (U.isImperialParen(inner) && !/mile|feet|foot|ft|inch|yard|\byd\b|pound|lb|ounce|oz|acre|ton|gallon|bushel|°F|sq|\d\s*in\.?\s*$|(?:\d|\b(?:thousand|million|billion))\s*mi\.?\s*$/i.test(inner)) eaten.push(where + " " + p);
        });
        if (imp === txt && met !== txt) missed.push(where + " (imperial pass did nothing)");
      };
      /* THE FIELDS BELOW `answerText` WERE NEVER SWEPT, AND THAT IS WHERE THE LAST TWO FAULTS WERE
         (Sep 2026). The transform is a DOM text-node pass, so it reaches everything a reader is shown —
         a picture's caption, a why-answer, a map or artwork card's figures grid — while these sweeps
         looked at five fields and the question pool. gr-712's caption read "now several kilometres
         (two miles) inland" (`U_RUN` needs a NUMBER and `several` is not one) and art-005's Size row
         read "136 × 54 cm (54 × 21 inches)" (`×` is in neither U_JOIN nor U_FILL): both showed BOTH
         systems to every reader, in the authored view as well, and nothing here could see either. */
      const walk = (fn) => {
        (win.CARD_DATA || []).forEach((c) => {
          ["question", "answer", "answerDate", "abstract", "answerText"].forEach((f) => fn(c[f], c.id + "." + f));
          (c.questions || []).forEach((q, i) => fn(q, c.id + ".q" + (i + 2)));
          (c.why || []).forEach((w, i) => { fn(w.q, c.id + ".why" + (i + 1) + ".q"); fn(w.a, c.id + ".why" + (i + 1) + ".a"); });
          (c.facts || []).forEach((r, i) => { fn(r[0], c.id + ".facts" + i + ".k"); fn(r[1], c.id + ".facts" + i + ".v"); });
          if (c.image) ["title", "desc", "alt"].forEach((f) => fn(c.image[f], c.id + ".image." + f));
        });
        Object.keys(win.GLOSSARY || {}).forEach((k) => fn(win.GLOSSARY[k], "gloss:" + k));
      };
      walk(scan);
      check("the whole corpus transforms", fields > 200, fields + " fields");
      check("...with no imperial bracket left behind", missed.length === 0, missed.slice(0, 4).join(" | "));
      check("...and no other bracket taken", eaten.length === 0, eaten.slice(0, 4).join(" | "));

      /* THE INDEPENDENT SWEEP, and it is the only one here that can catch a bracket the engine does not
         RECOGNISE (Aug 2026). Every check above asks isImperialParen, so a bracket it rejects is filed as
         an ordinary bracket correctly left alone and all three pass — which is how `by`, `square` and
         `cubic` shipped unseen across 30 sites. This one decides what a measurement is WITHOUT the engine:
         a bracket holding a digit and a strong imperial unit is one, and the engine must agree. */
      /* `Fahrenheit` SPELLED OUT was the blind spot in this list, and it was a real one: gw-230..gw-233
         wrote "19.9 degrees Celsius (67.8 Fahrenheit)", which U_IMP does not list either — so
         isImperialParen rejected the bracket, this sweep did not count it as measurement-shaped, and
         four cards showed BOTH figures to every reader with nothing anywhere reporting it. The cards
         were rewritten to the °C/°F the other 359 use; this closes the hole behind them. */
      const STRONG = /(?:^|[^A-Za-z])(?:miles?|feet|foot|ft|inch(?:es)?|yards?|yd|pounds?|lbs?|ounces?|oz|acres?|tons?|gallons?|bushels?|°F|Fahrenheit)(?![A-Za-z])/i;
      /* A HISTORICAL UNIT IS NOT AN UNCONVERTED IMPERIAL ONE, and the sweep has to say so.
         The house rule is metric first with the imperial in brackets, and this sweep exists to catch a
         bracket the engine would fail to convert. But four Roman-roads cards write the distance the
         ANCIENT source states — "about 310 km (210 Roman miles)" — and a Roman mile has no imperial
         equivalent to swap to: it is the figure Rome measured and carved on its own milestones, which
         on a card about the Appian Way is the point rather than a conversion. `isImperialParen` rightly
         rejects it (there is nothing to convert), so the sweep filed it as unseen; leaving the strings
         alone is the CORRECT behaviour and what needed changing was the sweep's question.
         Named units only, and each one is a unit an ancient source actually reports in. */
      const HISTORICAL = /\b(Roman\s+(miles?|feet|foot|pace|paces)|stadi(?:a|um|on|ons|es)|stades?|cubits?|talents?|plethra|schoeni?|parasangs?)\b/i;
      const unknown = [];
      const sweep = (s, where) => {
        if (typeof s !== "string" || s.indexOf("(") < 0) return;
        (strip(s).match(/\([^()]{1,90}\)/g) || []).forEach((p) => {
          const inner = p.slice(1, -1);
          if (HISTORICAL.test(inner)) return;
          if (/\d/.test(inner) && STRONG.test(inner) && !U.isImperialParen(inner)) unknown.push(where + " " + p);
        });
      };
      walk(sweep);
      check("...and every measurement-looking bracket is one the engine RECOGNISES",
        unknown.length === 0, unknown.length ? unknown.length + " unseen: " + unknown.slice(0, 4).join(" | ") : "swept independently of isImperialParen");

      /* A TEMPERATURE SCALE SPELLED OUT IS A MEASUREMENT WITH NO BRACKET AT ALL, and every sweep above
         returns early on a field holding no "(" — so this is the one shape none of them can see (Sep
         2026). `U_METRIC` lists `°C` and `U_IMP` lists `°F`, and neither knows a word: bio-030 and its
         paired glossary term both wrote "raise one litre of water by one degree centigrade", a
         DIFFERENCE, which every reader was shown in Celsius with nothing to say so — the mirror of the
         `Fahrenheit` hole above, one step further out, since there the bracket existed and was merely
         unrecognised. Both were rewritten to the °C/°F the other 725 sites use.
         A difference converts by ×1.8 with NO offset: 1 °C is a rise of 1.8 °F, not 33.8 °F.
         Scale words only. A bare "degrees" is not in the list and must not be: 169 of the corpus's 172
         are latitude, an angle of slope, "a high degree of autonomy" or "its degree of disorder", so a
         rule that claimed the word would report the language rather than a fault. The ~17 sites that
         really do write a bare temperature degree are a content pass of their own, listed in
         docs/units-plan.md; this check is the one that can never be argued with. */
      const SCALE = /(?:\bcentigrade\b|\bCelsius\b|\bFahrenheit\b|\bdegrees?\s+[CF]\b)/;
      const worded = [];
      /* …EXCEPT THE TWO SCALES NAMED AS SCALES, "like Celsius and Fahrenheit" (ps-142, on interval scales; 2026-12-22): no figure, nothing to convert.
         Only that pairing is let through, so "one degree centigrade" is still a fault. */
      const NAMED = /\bCelsius (?:and|or) Fahrenheit\b/g;
      const wsweep = (s, where) => { if (typeof s === "string" && SCALE.test(strip(s).replace(NAMED, ""))) worded.push(where); };
      walk(wsweep);
      check("...and no temperature is written in WORDS, where no bracket sweep can reach it",
        worded.length === 0, worded.length ? worded.length + ": " + worded.slice(0, 4).join(" | ") : "0 of " + (win.CARD_DATA || []).length + " cards");
      // ...and the rule still fires: the sentence as it stood before the Sep 2026 fix
      check("...(and that sweep is live)",
        SCALE.test("raise one litre of water by one degree centigrade.") &&
        SCALE.test("19.9 degrees Celsius (67.8 Fahrenheit)") &&
        !SCALE.test("an arbitrary zero, like Celsius and Fahrenheit, whereas".replace(NAMED, "")) &&
        !SCALE.test("about 14 degrees north of the equator") &&
        !SCALE.test("a high degree of autonomy"));

      /* A CONVERSION MAY NOT SWALLOW A FIGURE ITS BRACKET DOES NOT STATE (Sep 2026), and this is the
         only check here that can see it. Every sweep above asks what a bracket IS; this one asks what
         the replacement THREW AWAY. The run U_RUN captures is exactly the text the bracket replaces for
         an imperial reader, so if that run states more figures than the bracket does, one of them is
         simply deleted — and only for that reader, since the authored metric view is untouched. It is
         the `from A … in YEAR to B` shape, and `to`, `and`, `or`, `by`, `of` and the bare comma are all
         joins, so the run walks straight across the year between two measurements:
           "4,140 millimetres (163 inches) in 1981 to 1,420 millimetres (56 inches) in the El Niño year"
         rendered as "163 inches in 56 inches in the El Niño year". Thirteen sites shipped this way —
         eleven cards and two glossary terms, among them a magnitude ("an earthquake of magnitude
         11 miles deep") and a count of columns — every one of them reading perfectly in the authored
         prose, and none of them findable by reading it. The repair is always the same: break the join
         with a word the engine does not list as one (against, but, down to, standing, covering).
         CLAUDE.md's rule is that an engine change is proved by rendering the whole corpus and diffing
         it; this is that rule's standing form, and it costs one pass over the same fields. */
      const NUMW = /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|half)\b/gi;
      /* U_NW counts the ARTICLE as a number word, so a bracket reading "(about a mile)" states its
         figure in words and is swallowing nothing — seven such brackets are the sweep's whole residue. */
      const ART = /(?:^|[^A-Za-z])an?(?=\s)/gi;
      const figs = (t, art) => (String(t).match(/\d[\d.,]*/g) || []).length
        + (String(t).match(NUMW) || []).length + (art ? (String(t).match(ART) || []).length : 0);
      /* "twenty-five" is ONE figure written as two of the engine's own number words joined by a hyphen */
      const compound = (run) => /^[a-z]+(?:-[a-z]+)+$/i.test(String(run).trim());
      const swallowed = [];
      const eatsweep = (str, where) => {
        if (typeof str !== "string" || str.indexOf("(") < 0) return;
        const t = strip(str);
        [[U.U_CONV_RX, 1, 6], [U.U_BARE_RX, 1, 3]].forEach(([rx, ri, ii]) => {
          rx.lastIndex = 0;
          let m;
          while ((m = rx.exec(t))) {
            if (!U.isImperialParen(m[ii]) || compound(m[ri])) continue;
            if (figs(m[ri], false) > figs(m[ii], true)) swallowed.push(where + " [" + m[ri] + "] -> (" + m[ii] + ")");
          }
        });
      };
      walk(eatsweep);
      check("...and no conversion swallows a figure its bracket does not state",
        swallowed.length === 0, swallowed.length ? swallowed.length + ": " + swallowed.slice(0, 4).join(" | ") : "every run accounted for");
      // ...and the rule still fires: gw-707's own sentence as it stood before the Sep 2026 fix
      const before = swallowed.length;   // the corpus's own faults are the check above; this one counts only what is planted here (2026-12-22)
      eatsweep("totals have swung from 4,140 millimetres (163 inches) in 1981 to 1,420 millimetres (56 inches) in 1998", "PLANT");
      eatsweep("under two kilometres (about a mile) from the centre", "ARTICLE");
      eatsweep("40.1 of its 103 square kilometres (15 of 40 square miles)", "FRACTION");
      check("...(and that sweep is live, and lets the two legitimate shapes through)",
        swallowed.length === before + 1 && swallowed[before].indexOf("PLANT") === 0, swallowed.slice(before).join(" | "));
      swallowed.length = 0;

      /* The three shapes that were unseen, pinned by hand in BOTH directions — a `by` run especially,
         since without `by` in U_JOIN the match starts at the second number and imperial mode renders
         "54 by 177 by 89 feet", which is worse than not transforming at all. */
      [
        ["a court, joined by `by`", "a central court 54 by 27 metres (177 by 89 feet).", "a central court 54 by 27 metres.", "a central court 177 by 89 feet."],
        ["an area, qualified `square`", "covers some 7,600 square metres (81,800 square feet),", "covers some 7,600 square metres,", "covers some 81,800 square feet,"],
        ["a volume, qualified `cubic`", "may reach 117 to 129 cubic kilometres (28 to 31 cubic miles),", "may reach 117 to 129 cubic kilometres,", "may reach 28 to 31 cubic miles,"],
        ["a `square` abbreviation unit", "reckoned at some 25,000 km² (9,700 square miles) and", "reckoned at some 25,000 km² and", "reckoned at some 9,700 square miles and"],
        // the sign must be CONSUMED, not merely tolerated — left outside the match it survives while the
        // bracket supplies its own, and this rendered "−−129 °F" for an hour while the fix was being made
        ["a signed temperature, once", "a low of −89.2 °C (−129 °F) there", "a low of −89.2 °C there", "a low of −129 °F there"],
        // ...and the sign is U+2212 alone: a dash HERE is a range separator, and swallowing one would take
        // the opening figure of the range with it
        ["a range dash is not a sign", "a hollow 10–7 kilometres (6 by 4 miles) across", "a hollow 10–7 kilometres across", "a hollow 6 by 4 miles across"],
        // a unit named by its standard, a bushel, a power of ten and a yield by the hectare: 30 brackets on cards and terms showed both figures (2026-12-22)
        ["short tons", "about 6,000 tonnes (6,600 short tons) a year", "about 6,000 tonnes a year", "about 6,600 short tons a year"],
        ["US gallons", "held about 40,000 litres (10,600 US gallons) on average", "held about 40,000 litres on average", "held about 10,600 US gallons on average"],
        ["nautical miles", "almost 3,700 kilometres (2,000 nautical miles) between", "almost 3,700 kilometres between", "almost 2,000 nautical miles between"],
        ["a power of ten", "roughly 1.34 × 10¹⁶ kilometres (8.3 × 10¹⁵ miles) away", "roughly 1.34 × 10¹⁶ kilometres away", "roughly 8.3 × 10¹⁵ miles away"],
        ["a yield by the hectare", "2,700 to 2,900 litres a hectare (31 to 33 bushels an acre) of grain", "2,700 to 2,900 litres a hectare of grain", "31 to 33 bushels an acre of grain"],
        ["...and `long` is no filler: a length in a bracket is an ordinary one", "in 1907 (16 feet long)", "in 1907 (16 feet long)", "in 1907 (16 feet long)"],
        ["a hyphenated conversion still works", "a 175-metre (574-foot) drop", "a 175-metre drop", "a 574-foot drop"],
        ["the shared-unit pair still works", "averaging 151 centimetres (4 ft 11 in) and females 105 (3 ft 5 in).", "averaging 151 centimetres and females 105.", "averaging 4 ft 11 in and females 3 ft 5 in."],
        ["and an ordinary bracket is still safe", "in the 1920s (about 30 years later)", "in the 1920s (about 30 years later)", "in the 1920s (about 30 years later)"],
        ["...as is a dated aside", "Ephorus (a 4th-century historian) says", "Ephorus (a 4th-century historian) says", "Ephorus (a 4th-century historian) says"],
        /* A DENSITY puts its denominator BETWEEN the number and the unit, which is the mirror of the
           `an hour` rate U_RATE crosses on the other side, and 29 geography cards showed both figures to
           every reader until U_DENOM was added. The gap is CAPTURED and re-emitted to a metric reader, so
           the denominator has to come back with it — a rule that merely skipped it would render
           "73.6 kilometre". All three shapes the corpus actually writes are pinned. */
        ["a density, denominator between number and unit", "counts 73.6 people to the square kilometre (191 to the square mile) across it.", "counts 73.6 people to the square kilometre across it.", "counts 191 to the square mile across it."],
        ["...with `per` and another noun", "at about 5,000 inhabitants per square kilometre (12,950 per square mile) against", "at about 5,000 inhabitants per square kilometre against", "at about 12,950 per square mile against"],
        ["...and with no noun at all", "people at 6,500 to the square kilometre (16,800 to the square mile), with", "people at 6,500 to the square kilometre, with", "people at 16,800 to the square mile, with"],
        /* AND THE NOUN LIST IS DECLARED FOR A REASON: a wildcard there would let the gap swallow ordinary
           prose between any number and any unit, which corrupts text for the IMPERIAL reader alone and so
           is invisible in the authored view. This is that case, and it must stay untransformed. */
        ["an unlisted word does NOT let the gap swallow prose", "12 chapters to the kilometre (5 miles) on", "12 chapters to the kilometre (5 miles) on", "12 chapters to the kilometre (5 miles) on"],
      ].forEach(([label, input, wantMetric, wantImperial]) => {
        const gotM = U.unitizeText(input, false), gotI = U.unitizeText(input, true);
        check(label, gotM === wantMetric && gotI === wantImperial, gotM === wantMetric && gotI === wantImperial ? "" : "metric=" + gotM + "  imperial=" + gotI);
      });
    }
  }

  /* ================= 3. light / dark from the device ================= */
  for (const scheme of ["dark", "light"]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: scheme });
    watch(page);
    await page.goto(base + "#settings", { waitUntil: "load" });
    await page.waitForTimeout(1100);
    const r = await page.evaluate(() => ({
      night: document.body.classList.contains("night"),
      auto: document.querySelector("#sw-themeAuto").classList.contains("on"),
      // the manual switch stays on the page while the device decides — dimmed, not removed: a reader has to
      // be able to SEE that the site knows it is dark, and clicking it is the way back to deciding
      manual: !!document.querySelector("#sw-night") && document.querySelector("#sw-night").checkVisibility(),
      shows: document.querySelector("#sw-night").classList.contains("on"),
    }));
    check("[" + scheme + "] a first visit follows the device", r.night === (scheme === "dark"), JSON.stringify(r));
    check("[" + scheme + "] ...with Match my device on", r.auto, JSON.stringify(r));
    check("[" + scheme + "] ...and Night mode still shown, reading true", r.manual && r.shows === (scheme === "dark"), JSON.stringify(r));
    await page.close();
  }
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: "dark" });
    watch(page);
    await page.goto(base + "#settings", { waitUntil: "load" });
    await page.waitForTimeout(1100);
    await page.evaluate(() => document.querySelector("#sw-night").click());
    await page.waitForTimeout(400);
    const after = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("folio_v1")).settings; return { auto: s.themeAuto, night: s.night, body: document.body.classList.contains("night") }; });
    check("flipping Night by hand takes the decision back from the device", after.auto === false && after.night === false && after.body === false, JSON.stringify(after));
    // …and it stays taken across a reload, under a dark system
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(900);
    check("...and it holds across a reload", await page.evaluate(() => !document.body.classList.contains("night")));
    await page.close();
  }
  {
    /* The migration, which is the one way this change could strand somebody: a save made before it existed
       carries a `night` its reader chose, and must NOT be handed to the operating system. */
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: "dark" });
    watch(page);
    await page.goto(base, { waitUntil: "load" });
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("folio_v1") || "{}");
      s.settings = Object.assign({}, s.settings, { night: false, theme: "folio" });
      delete s.settings.themeAuto;                       // an older settings object cannot carry the key
      localStorage.setItem("folio_v1", JSON.stringify(s));
    });
    await page.goto(base + "#settings", { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(1100);
    const old = await page.evaluate(() => ({
      night: document.body.classList.contains("night"),
      auto: document.querySelector("#sw-themeAuto").classList.contains("on"),
    }));
    check("an existing save keeps the light/dark it chose, under a dark system", !old.night && !old.auto, JSON.stringify(old));
    await page.close();
  }

  check("no console or page errors", errs.length === 0, errs.slice(0, 3).join(" | "));
  await browser.close();
  srv.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
