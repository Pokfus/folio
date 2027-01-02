#!/usr/bin/env node
/* check-history.js — the CI gate for atlas/data/history.bin, the step topology of Phase 2a (docs/atlas-v2-design.md §2.3,
   §2.4, §2.11; §7 "Phase 2a — as built").

     node --max-old-space-size=4000 .claude/atlas-build/check-history.js [file] [--quiet] [--determinism]

   Zero dependencies: the same atlas/atlas-format.js the browser reads, the core file beside it. Exit 1 on any failure.

   WHAT IT PROVES:
     header        kindOf "history"; the core's buildId is the committed core's; every source complete; the ODbL source credited
     references    every core-referencing arc names a core arc of the same kind with a vertex range inside it; its two stored
                   vertices are its junctions
     well-formed   ranks, endpoints rank 0, refs name arcs, entities exist, a contested entity's partners exist
     rings close   consecutive arcs of a ring meet end to start and the ring returns to its start
     steps         sorted and non-overlapping per entity, every step inside its entity's span, every step names a face
     per epoch     at every change year: every non-coast arc of the alive faces is used by exactly two alive faces, once each
                   way (or once when flagged OPEN — unmapped land on the other side); every coast reference by at most one
                   alive face, forward (land on its left); no two drawn segments of the alive faces cross, at every level;
                   a contested face's partners are alive
     points        the extent assertions the repo already had for these polities (test-war-cards.js, through the cards'
                   links in polity-spec.json) and the independent list below, evaluated on the built faces: a failing one
                   that KNOWN_FAULTS names is a note (a fault of the source, listed, never forced); any other failing one fails
     determinism   --determinism rebuilds twice (needs the Cliopatria source) and compares the two sha256s
   It prints every count, because a green run that says nothing is one nobody reads. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const F = require("./lib/format.js");
const G = require("./lib/geo.js");
const SegIndex = require("./lib/segindex.js");

const argv = process.argv.slice(2);
const quiet = argv.includes("--quiet"), verbose = argv.includes("--verbose");
const ROOT = path.join(__dirname, "..", "..");
const file = argv.find((a) => !a.startsWith("--")) || path.join(ROOT, "atlas", "data", "history.bin");
/* --determinism (Phase 2b, implemented; the 2a header promised it): the builder runs twice without writing — once with the epoch cache
   emptied (--no-cache: every epoch conflated afresh) and once replaying the cache the first run left — and the two sha256s must equal
   each other and the committed file's. Needs the Cliopatria source under .claude/atlas-build/src/; ~2 × the build's time. */
function determinism() {
  const { spawnSync } = require("child_process"); const crypto = require("crypto");
  const HERE = __dirname; const run = (extra, label) => { const t0 = Date.now(); const r = spawnSync(process.execPath, ["--max-old-space-size=12000", path.join(HERE, "build-history.js"), "--dry"].concat(extra), { cwd: HERE, encoding: "utf8", maxBuffer: 1 << 28 }); const m = /history\.bin: (\d+) bytes .*sha256 ([0-9a-f]{64})/.exec(r.stdout || ""); console.log(`  ${label}: ${((Date.now() - t0) / 1000).toFixed(0)} s, exit ${r.status}, ${m ? m[1] + " bytes, sha256 " + m[2] : "no sha in the output: " + (r.stderr || "").slice(-400)}`); return m ? m[2] : null; };
  const committed = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  console.log(`\ncheck-history --determinism: the committed file ${committed}`);
  const a = run(["--no-cache"], "fresh build (no cache)"), b = run([], "rebuild replaying the cache");
  if (a && b && a === b && a === committed) { console.log("  \x1b[32mok\x1b[0m    two builds and the committed file share one sha256"); process.exit(0); }
  console.log(`  \x1b[31mFAIL\x1b[0m  the builds differ or differ from the committed file: fresh ${a}, cached ${b}, committed ${committed}`); process.exit(1);
}
if (argv.includes("--determinism")) determinism();
let pass = 0, fail = 0;
const ok = (m, d) => { pass++; if (!quiet) console.log(`  \x1b[32mok\x1b[0m    ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };
const bad = (m, d) => { fail++; console.log(`  \x1b[31mFAIL\x1b[0m  ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };
const note = (m) => { if (!quiet) console.log(`        \x1b[2m${m}\x1b[0m`); };

/* ---------- the independent point assertions ----------
   Coordinates: Natural Earth 10m populated places (PD), the present-day city at or beside the ancient site, as atlas/data/gazetteer.js
   carries them (two decimals). The claim is the textbook fact — which polity held the place in that year — and is checked
   against Cliopatria's faces; a failure names a fault of the source or of the conflation, never a fact to bend. */
const ASSERT = [
  // [place, lon, lat, year, "in" | "out", entity id]
  // Keep the two sides of each long shared line separate. An overlap with
  // the wrong neighbour is a failure even if the correct owner is present.
  ["Washington", -77.011, 38.901, 1970, "in", "pol:united_states"], ["Washington", -77.011, 38.901, 1970, "out", "pol:canada"],
  ["Ottawa", -75.702, 45.419, 1970, "in", "pol:canada"], ["Ottawa", -75.702, 45.419, 1970, "out", "pol:united_states"],
  ["Luanda", 13.232, -8.836, 2000, "in", "pol:angola"], ["Luanda", 13.232, -8.836, 2000, "out", "pol:democratic_republic_of_the_congo"],
  ["Kinshasa", 15.313, -4.328, 2000, "in", "pol:democratic_republic_of_the_congo"],
  ["Algiers", 3.049, 36.765, 1980, "in", "pol:algeria"], ["Algiers", 3.049, 36.765, 1980, "out", "pol:france_fifth_republic"],
  ["Baghdad", 44.392, 33.341, 2021, "in", "pol:iraq"], ["Baghdad", 44.392, 33.341, 2021, "out", "pol:united_states"],
  ["Lisbon", -9.139, 38.708, 1601, "in", "pol:portugal_1800"], ["Lisbon", -9.139, 38.708, 1651, "in", "pol:portuguese_empire"],
  ["Gao", -0.05, 16.2667, 1594, "in", "pol:songhai"], ["Gao", -0.05, 16.2667, 1608, "out", "pol:songhai"],
  ["Rome", 12.48, 41.90, -300, "in", "pol:rome"], ["Rome", 12.48, 41.90, -100, "in", "pol:rome"], ["Rome", 12.48, 41.90, 100, "in", "pol:rome"], ["Rome", 12.48, 41.90, 300, "in", "pol:rome"],
  ["Naples", 14.25, 40.85, -200, "in", "pol:rome"], ["Naples", 14.25, 40.85, 200, "in", "pol:rome"],
  ["Milan", 9.19, 45.46, -150, "in", "pol:rome"], ["Milan", 9.19, 45.46, 350, "in", "pol:rome"],
  ["Marseille", 5.37, 43.30, 1, "in", "pol:rome"], ["Lyon", 4.84, 45.75, 1, "in", "pol:rome"], ["Lyon", 4.84, 45.75, 200, "in", "pol:rome"],
  ["Paris", 2.33, 48.87, 100, "in", "pol:rome"], ["Paris", 2.33, 48.87, -200, "out", "pol:rome"],
  ["London", -0.13, 51.51, 150, "in", "pol:rome"], ["London", -0.13, 51.51, 1, "out", "pol:rome"], ["London", -0.13, 51.51, 600, "out", "pol:rome"],
  ["Cologne", 6.96, 50.94, 200, "in", "pol:rome"], ["Berlin", 13.40, 52.52, 200, "out", "pol:rome"], ["Berlin", 13.40, 52.52, 1, "out", "pol:rome"],
  ["Vienna", 16.37, 48.21, 200, "in", "pol:rome"], ["Budapest", 19.04, 47.50, 200, "in", "pol:rome"], ["Prague", 14.46, 50.08, 200, "out", "pol:rome"],
  ["Constanța", 28.65, 44.18, 150, "in", "pol:rome"], ["Bucharest", 26.10, 44.44, 1, "out", "pol:rome"], ["Kyiv", 30.51, 50.43, 150, "out", "pol:rome"],
  ["Madrid", -3.69, 40.40, 100, "in", "pol:rome"], ["Madrid", -3.69, 40.40, -300, "out", "pol:rome"], ["Lisbon", -9.14, 38.72, 100, "in", "pol:rome"],
  ["Seville", -5.99, 37.39, 50, "in", "pol:rome"], ["Cartagena", -0.98, 37.60, -300, "out", "pol:rome"], ["Cartagena", -0.98, 37.60, -230, "in", "pol:carthage"], ["Cartagena", -0.98, 37.60, -150, "in", "pol:rome"],
  ["Tunis", 10.18, 36.80, -300, "in", "pol:carthage"], ["Tunis", 10.18, 36.80, -200, "in", "pol:carthage"], ["Tunis", 10.18, 36.80, -100, "in", "pol:rome"], ["Tunis", 10.18, 36.80, -300, "out", "pol:rome"],
  ["Tunis", 10.18, 36.80, 200, "in", "pol:rome"], ["Tunis", 10.18, 36.80, 500, "out", "pol:rome"],
  ["Palermo", 13.36, 38.12, -300, "in", "pol:carthage"], ["Palermo", 13.36, 38.12, -200, "in", "pol:rome"], ["Palermo", 13.36, 38.12, -200, "out", "pol:carthage"],
  ["Algiers", 3.06, 36.75, 100, "in", "pol:rome"], ["Tripoli", 13.18, 32.89, 200, "in", "pol:rome"], ["Tripoli", 13.18, 32.89, -300, "in", "pol:carthage"],
  ["Athens", 23.73, 37.98, 100, "in", "pol:rome"], ["Athens", 23.73, 37.98, -450, "out", "pol:achaemenid"], ["Athens", 23.73, 37.98, -300, "out", "pol:rome"],
  ["Thessaloniki", 22.94, 40.64, -250, "in", "pol:macedon"], ["Thessaloniki", 22.94, 40.64, -100, "in", "pol:rome"], ["Thessaloniki", 22.94, 40.64, 600, "in", "pol:byzantium"],
  ["Istanbul", 28.98, 41.01, 400, "in", "pol:byzantium"], ["Istanbul", 28.98, 41.01, 600, "in", "pol:byzantium"], ["Istanbul", 28.98, 41.01, 200, "in", "pol:rome"], ["Istanbul", 28.98, 41.01, 600, "out", "pol:sasanian"],
  ["Ankara", 32.86, 39.93, 100, "in", "pol:rome"], ["Ankara", 32.86, 39.93, -500, "in", "pol:achaemenid"], ["Ankara", 32.86, 39.93, 500, "in", "pol:byzantium"],
  ["Izmir", 27.14, 38.42, -500, "in", "pol:achaemenid"], ["Izmir", 27.14, 38.42, 100, "in", "pol:rome"],
  ["Antakya", 36.16, 36.20, -250, "in", "pol:seleucid"], ["Antakya", 36.16, 36.20, -100, "in", "pol:seleucid"], ["Antakya", 36.16, 36.20, 100, "in", "pol:rome"], ["Antakya", 36.16, 36.20, 500, "in", "pol:byzantium"],
  ["Constantinople", 28.98, 41.01, 500, "in", "pol:byzantium"], ["Constantinople", 28.98, 41.01, 600, "in", "pol:byzantium"], ["Thessaloniki", 22.94, 40.64, 500, "in", "pol:byzantium"],
  ["Damascus", 36.29, 33.51, -150, "in", "pol:seleucid"], ["Damascus", 36.29, 33.51, 200, "in", "pol:rome"], ["Damascus", 36.29, 33.51, 500, "in", "pol:byzantium"], ["Damascus", 36.29, 33.51, 600, "out", "pol:sasanian"],
  ["Beirut", 35.50, 33.89, -500, "in", "pol:achaemenid"], ["Beirut", 35.50, 33.89, 100, "in", "pol:rome"],
  ["Jerusalem", 35.22, 31.78, -500, "in", "pol:achaemenid"], ["Jerusalem", 35.22, 31.78, -250, "in", "pol:ptolemaic"], ["Jerusalem", 35.22, 31.78, 200, "in", "pol:rome"], ["Jerusalem", 35.22, 31.78, 500, "in", "pol:byzantium"],
  ["Cairo", 31.24, 30.05, -500, "in", "pol:achaemenid"], ["Cairo", 31.24, 30.05, -250, "in", "pol:ptolemaic"], ["Cairo", 31.24, 30.05, -100, "in", "pol:ptolemaic"], ["Cairo", 31.24, 30.05, 100, "in", "pol:rome"], ["Cairo", 31.24, 30.05, 500, "in", "pol:byzantium"], ["Cairo", 31.24, 30.05, -250, "out", "pol:seleucid"],
  ["Alexandria", 29.92, 31.20, -250, "in", "pol:ptolemaic"], ["Alexandria", 29.92, 31.20, 200, "in", "pol:rome"], ["Alexandria", 29.92, 31.20, -250, "out", "pol:seleucid"], ["Alexandria", 29.92, 31.20, 600, "in", "pol:byzantium"],
  ["Luxor", 32.64, 25.70, -250, "in", "pol:ptolemaic"], ["Luxor", 32.64, 25.70, 200, "in", "pol:rome"],
  ["Baghdad", 44.37, 33.32, -500, "in", "pol:achaemenid"], ["Baghdad", 44.37, 33.32, -250, "in", "pol:seleucid"], ["Baghdad", 44.37, 33.32, 400, "in", "pol:sasanian"], ["Baghdad", 44.37, 33.32, 600, "in", "pol:sasanian"], ["Baghdad", 44.37, 33.32, 400, "out", "pol:byzantium"],
  ["Mosul", 43.13, 36.34, 500, "in", "pol:sasanian"], ["Mosul", 43.13, 36.34, -500, "in", "pol:achaemenid"],
  ["Basra", 47.78, 30.51, 500, "in", "pol:sasanian"], ["Kuwait", 47.98, 29.37, 500, "out", "pol:byzantium"],
  ["Tehran", 51.42, 35.70, -500, "in", "pol:achaemenid"], ["Tehran", 51.42, 35.70, -300, "in", "pol:seleucid"], ["Tehran", 51.42, 35.70, 300, "in", "pol:sasanian"], ["Tehran", 51.42, 35.70, 600, "in", "pol:sasanian"], ["Tehran", 51.42, 35.70, 300, "out", "pol:rome"],
  ["Isfahan", 51.67, 32.65, 400, "in", "pol:sasanian"], ["Isfahan", 51.67, 32.65, -500, "in", "pol:achaemenid"], ["Shiraz", 52.53, 29.60, -450, "in", "pol:achaemenid"], ["Shiraz", 52.53, 29.60, 300, "in", "pol:sasanian"],
  ["Kabul", 69.18, 34.52, -500, "in", "pol:achaemenid"], ["Kabul", 69.18, 34.52, -300, "in", "pol:seleucid"],
  ["Tbilisi", 44.79, 41.72, -500, "out", "pol:rome"], ["Yerevan", 44.51, 40.18, -500, "in", "pol:achaemenid"],
  ["Riyadh", 46.77, 24.64, 400, "out", "pol:sasanian"], ["Riyadh", 46.77, 24.64, 400, "out", "pol:byzantium"], ["Riyadh", 46.77, 24.64, -450, "out", "pol:achaemenid"],
  ["Tashkent", 69.29, 41.31, -450, "out", "pol:achaemenid"], ["Moscow", 37.61, 55.75, 200, "out", "pol:rome"], ["Warsaw", 21.02, 52.26, 200, "out", "pol:rome"],
  ["Ravenna", 12.20, 44.42, 600, "in", "pol:byzantium"], ["Ravenna", 12.20, 44.42, 450, "in", "pol:rome"], ["Naples", 14.25, 40.85, 600, "in", "pol:byzantium"],
  ["Carthage", 10.32, 36.85, -400, "in", "pol:carthage"], ["Carthage", 10.32, 36.85, 600, "in", "pol:byzantium"], ["Carthage", 10.32, 36.85, 450, "out", "pol:rome"],
  ["Split", 16.44, 43.51, 300, "in", "pol:rome"], ["Belgrade", 20.47, 44.80, 200, "in", "pol:rome"], ["Sofia", 23.32, 42.70, 200, "in", "pol:rome"], ["Sofia", 23.32, 42.70, 500, "in", "pol:byzantium"],
  ["Tangier", -5.81, 35.78, 200, "in", "pol:rome"], ["Rabat", -6.84, 34.02, -400, "out", "pol:rome"],
  ["Pella", 22.53, 40.76, -300, "in", "pol:macedon"], ["Pella", 22.53, 40.76, -200, "in", "pol:macedon"], ["Pella", 22.53, 40.76, -100, "in", "pol:rome"],
  ["Sparta", 22.43, 37.07, -300, "out", "pol:macedon"], ["Sparta", 22.43, 37.07, 100, "in", "pol:rome"],
  ["Nicosia", 33.37, 35.17, -250, "in", "pol:ptolemaic"], ["Nicosia", 33.37, 35.17, 200, "in", "pol:rome"],
  ["Benghazi", 20.07, 32.12, -200, "in", "pol:ptolemaic"], ["Benghazi", 20.07, 32.12, 200, "in", "pol:rome"],
  ["Mecca", 39.83, 21.42, 600, "out", "pol:byzantium"], ["Mecca", 39.83, 21.42, 600, "out", "pol:sasanian"], ["Medina", 39.61, 24.47, 640, "out", "pol:byzantium"],
];
/* a failing assertion of the source's own making: listed here with its reason once read, never forced (the brief) */
// the capital facts (Phase 2b) that fail against Cliopatria's polygons, each checked by hand against the raw row of the year
const KNOWN_CAPITAL_FAULTS = {
  // each checked 2026-10-10 against the raw Cliopatria row(s) of the year (point in polygon on the GeoJSON itself): either no row
  // of the polity is alive in that year, or the row's polygon leaves the capital outside — a fault of the source or of the
  // capital statement's dates, never bent here
  "Baghdad 1075 in pol:abbasid": "Cliopatria has no row of this polity alive in 1075; the point lies in seljuk (wh-469)",
  "Tenochtitlan 1429 in pol:aztec": "Cliopatria's row(s) of aztec alive in 1429 leave Tenochtitlan outside the polygon (checked against the raw row) (wh-605)",
  "Wiryeseong 504 in pol:baekje": "Cliopatria's row(s) of baekje alive in 504 leave Wiryeseong outside the polygon (checked against the raw row) (jp-054)",
  "Wiryeseong 660 in pol:baekje": "Cliopatria's row(s) of baekje alive in 660 leave Wiryeseong outside the polygon (checked against the raw row) (jp-054)",
  "Carthage -650 in pol:carthage": "Cliopatria's row(s) of carthage alive in -650 leave Carthage outside the polygon (checked against the raw row) (rm-182)",
  "Puhar 850 in pol:chola": "Cliopatria's row(s) of chola alive in 850 leave Puhar outside the polygon (checked against the raw row) (wh-547)",
  "Puhar 1259 in pol:chola": "Cliopatria's row(s) of chola alive in 1259 leave Puhar outside the polygon (checked against the raw row) (wh-547)",
  "Cairo 1171 in pol:fatimid": "Cliopatria's row(s) of fatimid alive in 1171 leave Cairo outside the polygon (checked against the raw row) (wh-478)",
  "Tbilisi 1122 in pol:georgia": "Cliopatria's row(s) of georgia alive in 1122 leave Tbilisi outside the polygon (checked against the raw row); the point lies in seljuk (wh-454)",
  "Ganghwa Island 1270 in pol:goryeo": "Cliopatria has no row of this polity alive in 1270; the point lies in mongol (wh-540)",
  "Chang'an 9 in pol:han": "Cliopatria's row(s) of han alive in 9 leave Chang'an outside the polygon (checked against the raw row); the point lies in xin (cnh-213)",
  "Luoyang 25 in pol:han": "Cliopatria has no row of this polity alive in 25 (cnh-213)",
  "Xuchang 208 in pol:han": "Cliopatria's row(s) of han alive in 208 leave Xuchang outside the polygon (checked against the raw row) (cnh-213)",
  "Xuchang 220 in pol:han": "Cliopatria's row(s) of han alive in 220 leave Xuchang outside the polygon (checked against the raw row) (cnh-213)",
  "Cusco 1440 in pol:inca": "Cliopatria's row(s) of inca alive in 1440 leave Cusco outside the polygon (checked against the raw row) (wh-612)",
  "Cusco 1571 in pol:inca": "Cliopatria's row(s) of inca alive in 1571 leave Cusco outside the polygon (checked against the raw row); the point lies in spanish_empire (wh-612)",
  "Alexandria on the Caucasus -56 in pol:indo_greeks": "Cliopatria has no row of this polity alive in -56 (gr-784)",
  "Alexandria on the Caucasus 13 in pol:indo_greeks": "Cliopatria's row(s) of indo_greeks alive in 13 leave Alexandria on the Caucasus outside the polygon (checked against the raw row) (gr-784)",
  "Old Dongola 347 in pol:makuria": "Cliopatria's row(s) of makuria alive in 347 leave Old Dongola outside the polygon (checked against the raw row) (wh-585)",
  "Old Dongola 881 in pol:makuria": "Cliopatria's row(s) of makuria alive in 881 leave Old Dongola outside the polygon (checked against the raw row) (wh-585)",
  "Old Dongola 1414 in pol:makuria": "Cliopatria's row(s) of makuria alive in 1414 leave Old Dongola outside the polygon (checked against the raw row) (wh-585)",
  "Malacca 1459 in pol:malacca": "Cliopatria's row(s) of malacca alive in 1459 leave Malacca outside the polygon (checked against the raw row) (wh-565)",
  "Malacca 1485 in pol:malacca": "Cliopatria's row(s) of malacca alive in 1485 leave Malacca outside the polygon (checked against the raw row) (wh-565)",
  "Malacca 1511 in pol:malacca": "Cliopatria's row(s) of malacca alive in 1511 leave Malacca outside the polygon (checked against the raw row) (wh-565)",
  "Cairo 1241 in pol:mamluk_egypt": "Cliopatria's row(s) of mamluk_egypt alive in 1241 leave Cairo outside the polygon (checked against the raw row) (wh-485)",
  "Tell el Fakhariya -1241 in pol:mitanni": "Cliopatria's row(s) of mitanni alive in -1241 leave Tell el Fakhariya outside the polygon (checked against the raw row) (wh-200)",
  "Agra 1540 in pol:mughal": "Cliopatria's row(s) of mughal alive in 1540 leave Agra outside the polygon (checked against the raw row) (wh-699)",
  "Pingcheng 460 in pol:northern_wei": "Cliopatria's row(s) of northern_wei alive in 460 leave Pingcheng outside the polygon (checked against the raw row) (cnh-330)",
  "Pingcheng 533 in pol:northern_wei": "Cliopatria's row(s) of northern_wei alive in 533 leave Pingcheng outside the polygon (checked against the raw row) (cnh-330)",
  "Didymoteicho 1361 in pol:ottoman": "Cliopatria's row(s) of ottoman alive in 1361 leave Didymoteicho outside the polygon (checked against the raw row); the point lies in byzantium (wh-687)",
  "Didymoteicho 1362 in pol:ottoman": "Cliopatria's row(s) of ottoman alive in 1362 leave Didymoteicho outside the polygon (checked against the raw row); the point lies in byzantium (wh-687)",
  "Didymoteicho 1363 in pol:ottoman": "Cliopatria's row(s) of ottoman alive in 1363 leave Didymoteicho outside the polygon (checked against the raw row); the point lies in byzantium (wh-687)",
  "Edirne 1365 in pol:ottoman": "Cliopatria's row(s) of ottoman alive in 1365 leave Edirne outside the polygon (checked against the raw row); the point lies in byzantium (wh-687)",
  "Constantinople 1922 in pol:ottoman": "Cliopatria's row(s) of ottoman alive in 1922 leave Constantinople outside the polygon (checked against the raw row) (wh-687)",
  "Bagan 850 in pol:pagan": "Cliopatria's row(s) of pagan alive in 850 leave Bagan outside the polygon (checked against the raw row) (wh-558)",
  "Xianyang -750 in pol:qin": "Cliopatria's row(s) of qin alive in -750 leave Xianyang outside the polygon (checked against the raw row) (cnh-191)",
  "Xianyang -479 in pol:qin": "Cliopatria's row(s) of qin alive in -479 leave Xianyang outside the polygon (checked against the raw row) (cnh-191)",
  "Mukden 1625 in pol:qing": "Cliopatria's row(s) of qing alive in 1625 leave Mukden outside the polygon (checked against the raw row); the point lies in ming (wh-716)",
  "Beijing 1644 in pol:qing": "Cliopatria's row(s) of qing alive in 1644 leave Beijing outside the polygon (checked against the raw row); the point lies in ming (wh-716)",
  "Rome -500 in pol:rome": "Cliopatria's row(s) of rome alive in -500 leave Rome outside the polygon (checked against the raw row) (rm-091)",
  "Milan 402 in pol:rome": "Cliopatria's row(s) of rome alive in 402 leave Milan outside the polygon (checked against the raw row) (wh-358)",
  "Kyiv 1240 in pol:rus": "Cliopatria's row(s) of rus alive in 1240 leave Kyiv outside the polygon (checked against the raw row) (ru-036)",
  "Babylon -312 in pol:seleucid": "Cliopatria has no row of this polity alive in -312; the point lies in macedon (gr-769)",
  "Babylon -308 in pol:seleucid": "Cliopatria has no row of this polity alive in -308; the point lies in macedon (gr-769)",
  "Chang'an 627 in pol:sui": "Cliopatria's row(s) of sui alive in 627 leave Chang'an outside the polygon (checked against the raw row); the point lies in tang (wh-521)",
};
const KNOWN_FAULTS = {
  // Phase 2b, the cards' extents against every series (checked against the raw rows as above)
  "Megara -413 out pol:peloponnesian_league": "Cliopatria's peloponnesian_league row of -413 includes Megara where the card's extent leaves it out (gr-561)",
  "Zhengzhou -1046 in pol:shang": "Cliopatria's shang row of -1046 leaves Zhengzhou outside where the card's extent has it in (cnh-103)",
  "Zhengzhou -1122 in pol:shang": "Cliopatria's shang row of -1240..-1101 leaves Zhengzhou outside where the card's extent has it in (cnh-103; the year is the card's traditional date, on its date line since 2026-11-12)",
  "Philadelphia 1779 in pol:usa": "Cliopatria's usa row of 1779 leaves Philadelphia outside where the card's extent has it in (us-071)",
  "Newtown 1779 out pol:usa": "Cliopatria's usa row of 1779 includes Newtown where the card's extent leaves it out (us-071)",

  // "Place year in/out entity": "why the source draws it so" — every entry was checked against the raw Cliopatria polygon of the year
  "Rome -343 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Rome unmapped where the card's extent has it in (rm-152)",
  "Capua -343 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Capua unmapped where the card's extent has it in (rm-152)",
  "Neapolis -343 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Neapolis unmapped where the card's extent has it in (rm-152)",
  "Capua -326 in pol:rome": "Cliopatria's Roman Republic -326..-324 leaves Capua unmapped where the card's extent has it in (rm-153)",
  "Capua -298 in pol:rome": "Cliopatria's Roman Republic -301..-292 leaves Capua unmapped where the card's extent has it in (rm-156)",
  "Florence -225 in pol:rome": "Cliopatria's Roman Republic -225..-224 leaves Florence unmapped where the card's extent has it in (rm-162); the row of -223 holds it",
  "Palermo -225 out pol:rome": "Cliopatria's Roman Republic -225..-224 includes Palermo where the card's extent leaves it out (rm-162)",
  "Florence -229 in pol:rome": "Cliopatria's Roman Republic -230..-226 leaves Florence unmapped where the card's extent has it in (rm-237)",
  "Milan -192 out pol:rome": "Cliopatria's Roman Republic -197..-189 includes Milan where the card's extent leaves it out (rm-245)",
  "Bologna -192 out pol:rome": "Cliopatria's Roman Republic -197..-189 includes Bologna where the card's extent leaves it out (rm-245)",
  "Milan -146 out pol:rome": "Cliopatria's Roman Republic -164..-145 includes Milan where the card's extent leaves it out (rm-255)",
  "Bologna -146 out pol:rome": "Cliopatria's Roman Republic -164..-145 includes Bologna where the card's extent leaves it out (rm-255)",
  "Sparta -146 in pol:achaean_league": "Cliopatria's Achaean League -164..-145 gives Sparta to Greek City-States where the card's extent has it in (rm-255)",
  "Milan -89 out pol:rome": "Cliopatria's Roman Republic -91..-88 includes Milan where the card's extent leaves it out (rm-310)",
  "Bologna -89 out pol:rome": "Cliopatria's Roman Republic -91..-88 includes Bologna where the card's extent leaves it out (rm-310)",
  "Florence -264 in pol:rome": "Cliopatria's Roman Republic -264..-257 leaves Florence unmapped where the card's extent has it in (rm-186)",
  "Milan -218 out pol:rome": "Cliopatria's Roman Republic -218..-217 includes Milan where the card's extent leaves it out (rm-209)",
  "Bologna -218 out pol:rome": "Cliopatria's Roman Republic -218..-217 includes Bologna where the card's extent leaves it out (rm-209)",
  "Palermo -223 out pol:rome": "Cliopatria's Roman Republic -223..-223 includes Palermo where the card's extent leaves it out (rm-162)",
  "Milan -149 out pol:rome": "Cliopatria's Roman Republic -164..-145 includes Milan where the card's extent leaves it out (rm-234)",
  "Bologna -149 out pol:rome": "Cliopatria's Roman Republic -164..-145 includes Bologna where the card's extent leaves it out (rm-234)",
  "Milan -200 out pol:rome": "Cliopatria's Roman Republic -202..-198 includes Milan where the card's extent leaves it out (rm-240)",
  "Bologna -200 out pol:rome": "Cliopatria's Roman Republic -202..-198 includes Bologna where the card's extent leaves it out (rm-240)",
  "Milan -171 out pol:rome": "Cliopatria's Roman Republic -188..-171 includes Milan where the card's extent leaves it out (rm-249)",
  "Bologna -171 out pol:rome": "Cliopatria's Roman Republic -188..-171 includes Bologna where the card's extent leaves it out (rm-249)",
  "Larissa -171 in pol:macedon": "Cliopatria's Antigonid Macedonia -197..-171 gives Larissa to Greek City-States where the card's extent has it in (rm-249)",
  "Milan -112 out pol:rome": "Cliopatria's Roman Republic -126..-111 includes Milan where the card's extent leaves it out (rm-292)",
  "Bologna -112 out pol:rome": "Cliopatria's Roman Republic -126..-111 includes Bologna where the card's extent leaves it out (rm-292)",
  "Hippo Regius -112 in pol:numidia": "Cliopatria's Kingdom of Numidia -144..-111 leaves Hippo Regius unmapped where the card's extent has it in (rm-292)",
  "Palermo -58 out pol:rome": "Cliopatria's Roman Republic -63..-51 includes Palermo where the card's extent leaves it out (wh-354)",
  "Palermo -58 out pol:rome": "Cliopatria's Roman Republic -63..-51 includes Palermo where the card's extent leaves it out (rm-350)",
  "Milan -74 out pol:rome": "Cliopatria's Roman Republic -77..-67 includes Milan where the card's extent leaves it out (rm-333)",
  "Bologna -74 out pol:rome": "Cliopatria's Roman Republic -77..-67 includes Bologna where the card's extent leaves it out (rm-333)",
  "Miletus -547 in pol:lydia": "Cliopatria's Lydia -550..-541 gives Miletus to Greek City-States where the card's extent has it in (gr-383)",
  "Rome -396 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Rome unmapped where the card's extent has it in (rm-158)",
  "Capua -396 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Capua unmapped where the card's extent has it in (rm-158)",
  "Tibur -396 in pol:rome": "Cliopatria's Roman Republic -480..-338 leaves Tibur unmapped where the card's extent has it in (rm-158)",
  "Capua -308 in pol:rome": "Cliopatria's Roman Republic -318..-302 leaves Capua unmapped where the card's extent has it in (rm-159)",
  "Mecca 632 in pol:rashidun": "Cliopatria has no row of this polity alive in 632 (wh-463)",
  "Medina 632 in pol:rashidun": "Cliopatria has no row of this polity alive in 632 (wh-463)",
  "Sanaa 632 in pol:rashidun": "Cliopatria has no row of this polity alive in 632 (wh-463)",
  "Pydna -323 in pol:macedon": "Cliopatria's Macedonian Empire -323..-319 leaves Pydna outside its coarse coast (gr-755)",
  "Linzi -220 in pol:qin": "Cliopatria still draws Qi at Linzi in 220 BCE, a year after Qin took it (cnh-205, whose war opens in 221/220 since the China audit of 2026-12-22)",
  "Pydna -334 in pol:macedon": "Cliopatria's Macedonian Empire -337..-334 leaves Pydna unmapped where the card's extent has it in (wh-310)",
  // conflation limits, not source faults: measured and left as they are
  "Palermo -300 in pol:carthage": "Cliopatria draws Carthage's Sicily (301–278 BCE) as a coastal strip under 15 km wide round an unclaimed interior (a keyhole ring); the strip lies within the coast tolerance (D1 15 km) and collapses onto the coast, leaving Palermo in the unclaimed interior",
  "Corfu -229 out pol:illyria": "Cliopatria's Illyrian Kingdom 230–226 BCE covers most of Corfu (20 of the island piece's 34 interior samples), so the island is Illyrian by majority although the town's own point lies outside the drawn polygon (rm-237)",
  "Hippo Regius -480 out pol:carthage": "Cliopatria's Carthage 480–451 BCE leaves a coastal notch at Hippo Regius narrower than the coast tolerance; the notch's chords are coast runs and the notch joins the surrounding face (gr-448)",
  "Syracuse -58 out pol:rome": "Cliopatria's Roman Republic 63–51 BCE excludes Syracuse by a coastal notch under the coast tolerance, which the run rule absorbs into Rome's Sicily (wh-354, rm-350)",
  "Carthage 632 out pol:byzantium|pol:sasanian": "Cliopatria's Eastern Roman Empire 630–632 excludes the city of Carthage by a coastal notch under the coast tolerance, absorbed into the surrounding face (wh-463)",
};

const T_START = Date.now();
function run() {
  const bytes = fs.readFileSync(file);
  console.log(`\ncheck-history: ${path.relative(process.cwd(), file)} (${bytes.length} bytes, ${(bytes.length / 1e6).toFixed(3)} MB decimal)\n`);
  let T, C;
  try { T = F.read(new Uint8Array(bytes)); ok("file parses", `format ${T.header.format}, ${T.header.counts.vertices} vertices, ${T.header.counts.arcs} arcs, ${T.header.counts.faces} faces, ${T.header.counts.entities} entities, ${T.header.counts.steps} steps`); }
  catch (e) { bad("file parses", e.message); return; }
  const H = T.header, Q = T.quantum, LODS = T.lodCount, nA = T.arcOffset.length - 1, nV = T.lon.length;
  const KIND = F.KIND, FLAG = F.FLAG;
  const X180 = Math.round(180 / Q);
  /* header */
  if (H.kindOf !== "history") bad("header kindOf is history", String(H.kindOf)); else ok("header kindOf is history");
  try {
    C = F.readFile(path.join(ROOT, "atlas", "data", "topology.bin"));
    if (!H.core || H.core.buildId !== C.header.buildId) bad("the core's buildId matches the committed core", `${H.core && H.core.buildId} vs ${C.header.buildId}`); else ok("the core's buildId matches the committed core", C.header.buildId);
  } catch (e) { bad("the committed core reads", e.message); return; }
  {
    const REQ = ["id", "name", "version", "url", "licence", "licenceUrl", "attribution", "retrieved"];
    const missing = []; (H.sources || []).forEach((s) => { if (s.authored) return; REQ.forEach((k) => { if (!s[k]) missing.push(`${s.id || "?"}.${k}`); }); });   // 2d: Folio's own authored extents are not a third-party source (no url, no hash)
    if (!H.sources || !H.sources.length) bad("header carries a sources block"); else if (missing.length) bad("every header source is complete", missing.join(", ")); else ok("header sources complete", H.sources.map((s) => `${s.id} (${s.licence})`).join(", "));
    const odbl = (H.sources || []).some((s) => /ODbL/i.test(s.licence)), clio = (H.sources || []).some((s) => s.id === "cliopatria");
    if (!odbl) bad("the OSM source (ODbL) is credited in the header"); else ok("the OSM source (ODbL) is credited in the header");
    if (!clio) bad("Cliopatria (CC BY 4.0) is credited in the header"); else ok("Cliopatria is credited in the header");
    if (!H.history || !/ODbL/.test(H.history.licence || "")) bad("the header states the file's licence (ODbL as a whole)"); else ok("the header states the file's licence", H.history.licence.slice(0, 60) + "…");
    let badArc = 0, badFace = 0; for (let i = 0; i < nA; i++) if (T.arcSource[i] >= H.sources.length) badArc++; for (const f of T.faces) if (f.source >= H.sources.length) badFace++;
    badArc || badFace ? bad("every arc and face traces to a header source", `${badArc} arcs, ${badFace} faces`) : ok("every arc and face traces to a header source");
  }
  /* Phase 5: the file:// twin of the 2b pilot slice (history.bin.js) is gone with v1 (the owner's rule: the twins total at most 12 MB; the war slice's twin, which file:// windows use, is checked by build-war-slice.js --check) — a leftover must not come back */
  {
    const tf = path.join(ROOT, "atlas", "data", "history.bin.js");
    if (fs.existsSync(tf)) bad("the pilot history twin (atlas/data/history.bin.js) is gone", "Phase 5 deleted it; the war slice's twin is history-wars.bin.js"); else ok("the pilot history twin (atlas/data/history.bin.js) is gone");
  }
  /* references */
  const hasRef = !!T.coreArc;
  if (!hasRef) { bad("the coreRef section exists"); return; }
  const refGeom = new Map();   // arc → [[x,y]…] at the finest level (every core vertex)
  {
    let badKind = 0, badRange = 0, badCount = 0, coastRefs = 0, borderRefs = 0, own = 0, badEmpty = 0;
    const empty = H.arcEmpty || [];
    for (let i = 0; i < nA; i++) {
      const ca = T.coreArc[i];
      if (ca < 0) { own++; continue; }
      if (ca >= C.arcOffset.length - 1) { badRange++; continue; }
      if (C.arcKind[ca] !== T.arcKind[i]) badKind++;
      if (T.arcKind[i] === KIND.COAST) coastRefs++; else borderRefs++;
      if (T.arcOffset[i + 1] - T.arcOffset[i] !== 2) badCount++;
      const n = C.arcOffset[ca + 1] - C.arcOffset[ca];
      if (!empty[i] && (T.coreFrom[i] >= n || T.coreTo[i] >= n)) badRange++;
      if (empty[i] && (T.coreFrom[i] !== 0 || T.coreTo[i] !== 0)) badEmpty++;
    }
    badRange ? bad("every core reference names an existing core arc and a range inside it", `${badRange}`) : ok("every core reference names an existing core arc and a range inside it", `${coastRefs} coast references, ${borderRefs} present-day border references, ${own} own arcs`);
    badKind ? bad("a core reference has the core arc's kind", `${badKind}`) : ok("a core reference has the core arc's kind");
    badCount ? bad("a core-referencing arc stores exactly its two junctions", `${badCount}`) : ok("a core-referencing arc stores exactly its two junctions");
    badEmpty ? bad("an empty core range is written as 0..0", `${badEmpty}`) : ok("an empty core range is written as 0..0");
  }
  // the geometry of an arc at level L: own vertices of rank ≤ L, or junction A + the core vertices of the range at that level + junction B
  const JUNC = F.historyJunctions(T, C);
  const geom = (a, L) => F.historyArcGeometry(T, C, a, L, JUNC, H.arcEmpty);
  { let badSeg = 0; for (let i = 0; i < nA; i++) { const a = T.coreArc[i]; if (a < 0) continue; const n = C.arcOffset[a + 1] - C.arcOffset[a]; for (const sg of [T.coreSegA[i], T.coreSegB[i]]) if (sg < 0 || sg >= n) badSeg++; } badSeg ? bad("every junction names a segment inside its core arc", `${badSeg}`) : ok("every junction names a segment inside its core arc", `${JUNC.size} junctions`); }
  /* THE REALISED PATH OF EVERY CORE REFERENCE, PER LEVEL (Phase 2b, after the 2a review's artefacts). A reference stores two
     junctions and a range of the core's vertices; what is DRAWN is historyArcGeometry's path at a level. Two rules, each a
     stated number: (1) the path's length at every level is at least 1/CHORD_FACTOR of the coast it replaces (the full-resolution
     core line between the two junctions: the junction legs plus the inner range), so a range that collapsed to a chord fails;
     (2) no drawn segment's middle lies further than CHORD_OFF_M[L] from the core's own coast or border line — a chord cut
     across land (or across a bay) between two junctions far apart fails, whatever its length ratio. The second is the rule
     the brief asked for by name ("no stroked chord across land exceeds a stated length"): a segment whose middle is within
     the level's tolerance of the real line is the line; one that is not is a chord, and CHORD_MAX_M bounds the longest such
     chord the checker tolerates. A piece the level hid altogether (an islet whose ring collapses to one point at 2.5 km; drawn
     length under twice the tolerance) is exempt from the ratio: nothing is drawn, so nothing is wrong. CHORD_MAX_M bounds the longest
     chord the checker tolerates (the empty range: two junctions on one core segment, where the chord IS the segment). */
  {
    const CHORD_FACTOR = 7, CHORD_OFF_M = [30000, 7500, 1500], CHORD_MAX_M = 20000;   // 3 × the level's tolerance; an empty range's chord stays on its own segment. The factor: a fractal coast loses most of its length at a coarser level honestly (measured on the 2b file: Clew Bay's 79 km of shore drawn as 19 km at 2.5 km, the Georgia sea islands' 317 km as 71 km at 10 km — ratios to 4.5; and, since 2d, Norway's fjords under the Second World War fronts: Sognefjord and Hardangerfjord shore 583–1,497 km drawn as 95–248 km at 30 km, ratios to 6.5 — the factor is 7), while a collapsed range reads as a chord at ratios past 10 and fails the distance rule too
    const vec = (p) => G.vec(p[0], p[1], Q);
    const lenOf = (pts) => { let m = 0; for (let i = 1; i < pts.length; i++) m += G.chordMetres(vec(pts[i - 1]), vec(pts[i])); return m; };
    // every core segment of the kinds referenced, in one index
    const refKinds = new Set(); for (let i = 0; i < nA; i++) if (T.coreArc[i] >= 0) refKinds.add(T.arcKind[i]);
    const segA = [], segV = [];
    for (let a = 0; a < C.arcOffset.length - 1; a++) { if (!refKinds.has(C.arcKind[a])) continue; for (let i = C.arcOffset[a] + 1; i < C.arcOffset[a + 1]; i++) { segA.push(a); segV.push(i); } }
    const CELL = Math.round(0.05 / Q);
    const cidx = SegIndex.build(segA.length, CELL, (k) => [C.lon[segV[k] - 1], C.lat[segV[k] - 1], C.lon[segV[k]], C.lat[segV[k]]]);
    const X180q = X180;
    const distToLine = (x, y, maxM) => {   // metres from (x, y) to the nearest indexed core segment within maxM, else Infinity
      const rU = Math.ceil(maxM / 111000 / Q) + CELL; let best = Infinity; const P = vec([x, y]);
      cidx.near(x, y, rU, (k) => { const i1 = segV[k], i0 = i1 - 1; const ax = C.lon[i0], ay = C.lat[i0]; let bx = C.lon[i1]; if (bx - ax > X180q) bx -= 2 * X180q; else if (ax - bx > X180q) bx += 2 * X180q; let qx = x; if (qx - ax > X180q) qx -= 2 * X180q; else if (ax - qx > X180q) qx += 2 * X180q; const dx = bx - ax, dy = C.lat[i1] - ay; const l2 = dx * dx + dy * dy; let t = l2 ? ((qx - ax) * dx + (y - ay) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t)); let px = Math.round(ax + dx * t); if (px >= X180q) px -= 2 * X180q; if (px < -X180q) px += 2 * X180q; const d = G.chordMetres(P, vec([px, Math.round(ay + dy * t)])); if (d < best) best = d; });
      return best;
    };
    /* A reference whose coarsest drawing is short of 1/7 of its line BECAUSE OF THE COAST ITSELF, listed with its cause (the key is the reference's first point and the level).
       A listed one that no longer fires fails, as KNOWN_ONE_SIDED's do. */
    const KNOWN_SHORT = {
      "-127.7,51.3 L0": "Canada in 1920 (the League of Nations window's states): its coast range on the fjords of central British Columbia, from Rivers Inlet north, is 855 km of inlets that level 0's 10 km coast straightens to 99.5 km (0.12 of the line); the same coast drawn by the present-day face is not a reference and is not tested",
    };
    const shortKnown = new Set();
    let shortPath = 0, chords = 0, longest = 0; const samples = []; const ratioMin = [Infinity, Infinity, Infinity]; let checked = 0;
    for (let i = 0; i < nA; i++) {
      if (T.coreArc[i] < 0) continue; checked++;
      const full = lenOf(geom(i, LODS - 1));   // every core vertex of the range: the line the reference replaces
      for (let L = 0; L < LODS; L++) {
        const g = geom(i, L); const len = lenOf(g);
        if (full > 2 * CHORD_OFF_M[L] && len > 2 * CHORD_OFF_M[L]) { const r = len / full; if (r < ratioMin[L]) ratioMin[L] = r; if (r < 1 / CHORD_FACTOR) { const sk = `${(g[0][0] * Q).toFixed(1)},${(g[0][1] * Q).toFixed(1)} L${L}`; if (KNOWN_SHORT[sk]) { shortKnown.add(sk); continue; } shortPath++; if (samples.length < 8) samples.push(`arc ${i} L${L}: ${(len / 1000).toFixed(1)} km drawn for ${(full / 1000).toFixed(1)} km of line near ${(g[0][0] * Q).toFixed(3)},${(g[0][1] * Q).toFixed(3)}`); } }
        for (let k = 1; k < g.length; k++) {
          const m = G.chordMetres(vec(g[k - 1]), vec(g[k])); if (m <= CHORD_OFF_M[L]) continue;   // a segment shorter than the tolerance cannot leave the line by more than it
          let mx = g[k][0]; if (mx - g[k - 1][0] > X180q) mx -= 2 * X180q; else if (g[k - 1][0] - mx > X180q) mx += 2 * X180q; mx = Math.round((g[k - 1][0] + mx) / 2); if (mx >= X180q) mx -= 2 * X180q; if (mx < -X180q) mx += 2 * X180q;
          const d = distToLine(mx, Math.round((g[k - 1][1] + g[k][1]) / 2), CHORD_OFF_M[L]);
          if (d > CHORD_OFF_M[L]) { chords++; if (m > longest) longest = m; if (samples.length < 8) samples.push(`arc ${i} L${L}: a ${(m / 1000).toFixed(1)} km segment ${(d / 1000).toFixed(1)} km off the line near ${(g[k - 1][0] * Q).toFixed(3)},${(g[k - 1][1] * Q).toFixed(3)}`); }
        }
      }
    }
    { const staleShort = Object.keys(KNOWN_SHORT).filter((k) => !shortKnown.has(k)); if (staleShort.length) bad("every KNOWN_SHORT reference still fires (remove a fixed one)", staleShort.join("; ")); }
    shortPath ? bad(`every core reference draws at least 1/${CHORD_FACTOR} of the line it replaces at every level`, `${shortPath} (${samples.join("; ")})`) : ok(`every core reference draws at least 1/${CHORD_FACTOR} of the line it replaces at every level`, `${checked} references; the smallest ratio per level ${ratioMin.map((r) => (r === Infinity ? "—" : r.toFixed(2))).join(" / ")}`);
    (chords && longest > CHORD_MAX_M) ? bad(`no drawn segment of a core reference leaves the line by more than ${CHORD_OFF_M.join(" / ")} m per level (a chord across land)`, `${chords}, the longest ${(longest / 1000).toFixed(1)} km (${samples.join("; ")})`) : ok(`no drawn segment of a core reference leaves the line by more than ${CHORD_OFF_M.join(" / ")} m per level (a chord across land)`, chords ? `${chords} under ${CHORD_MAX_M / 1000} km (the longest ${(longest / 1000).toFixed(1)} km)` : "none");
  }
  /* well-formed */
  {
    let endRank = 0, rankRange = 0, short = 0;
    for (let i = 0; i < nA; i++) { const s = T.arcOffset[i], e = T.arcOffset[i + 1]; if (T.rank[s] !== 0 || T.rank[e - 1] !== 0) endRank++; if (e - s < 2) short++; }
    for (let i = 0; i < nV; i++) if (T.rank[i] >= LODS) rankRange++;
    endRank ? bad("arc endpoints are rank 0", `${endRank}`) : ok("arc endpoints are rank 0");
    rankRange ? bad("ranks within the LOD count", `${rankRange}`) : ok("ranks within the LOD count", `${LODS} levels: ${H.lod.intervals_m.join(" / ")} m`);
    short ? bad("every arc has ≥ 2 vertices", `${short}`) : ok("every arc has ≥ 2 vertices");
    let badRef = 0; for (const f of T.faces) for (const r of f.rings) for (const ref of r) if (ref === 0 || Math.abs(ref) > nA) badRef++;
    badRef ? bad("face refs name arcs", `${badRef}`) : ok("face refs name arcs");
    let badEnt = 0; for (const f of T.faces) if (f.entity >= H.entities.length) badEnt++;
    badEnt ? bad("face entities exist", `${badEnt}`) : ok("face entities exist", `${H.entities.length} entities: ${H.entities.filter((e) => e.kind === "polity").map((e) => e.name).join(", ")}`);
    const ids = new Set(H.entities.map((e) => e.id));
    let badPartner = 0; for (const e of H.entities) if (e.kind === "contested") { if (!e.partners || e.partners.length < 2 || e.partners.some((p) => !ids.has(p))) badPartner++; }
    badPartner ? bad("every contested entity names two existing partners", `${badPartner}`) : ok("every contested entity names two existing partners", `${H.entities.filter((e) => e.kind === "contested").length} contested entities`);
    let noWiki = H.entities.filter((e) => e.kind === "polity" && !e.wiki).map((e) => e.id);
    note(`polities without a Wikipedia title from the source: ${noWiki.length ? noWiki.join(", ") : "none"}`);
    const cls = H.faceClass || []; if (cls.length !== T.faces.length) bad("every face has an uncertainty class"); else ok("every face has an uncertainty class", `approximate ${cls.filter((c) => c === 1).length}, soft ${cls.filter((c) => c === 2).length}, nested ${cls.filter((c) => c === 5).length}, contested ${cls.filter((c) => c === 4).length}`);
    const acls = H.arcClass || []; if (acls.length !== nA) bad("every arc has an uncertainty class"); else ok("every arc has an uncertainty class", `firm ${acls.filter((c) => c === 0).length}, approximate ${acls.filter((c) => c === 1).length}`);
  }
  /* rings close */
  const startOf = (ref) => { const a = Math.abs(ref) - 1; const g = geom(a, LODS - 1); return ref > 0 ? g[0] : g[g.length - 1]; };
  const endOf = (ref) => { const a = Math.abs(ref) - 1; const g = geom(a, LODS - 1); return ref > 0 ? g[g.length - 1] : g[0]; };
  {
    let open = 0, rings = 0;
    for (const f of T.faces) for (const r of f.rings) { rings++; for (let k = 0; k < r.length; k++) { const e = endOf(r[k]), s = startOf(r[(k + 1) % r.length]); if (e[0] !== s[0] || e[1] !== s[1]) { open++; break; } } }
    open ? bad("rings close (arc ends meet the next arc's start)", `${open} of ${rings}`) : ok("rings close", `${rings} rings`);
  }
  /* steps */
  const byEnt = new Map();
  {
    let badFace = 0, unsorted = 0, overlap = 0, outside = 0;
    for (const st of H.steps) { if (st[3] >= T.faces.length) badFace++; let a = byEnt.get(st[0]); if (!a) byEnt.set(st[0], a = []); a.push(st); const e = H.entities[st[0]]; if (e && e.span && (st[1] < e.span[0] || st[2] > e.span[1])) outside++; }
    for (const [, arr] of byEnt) for (let i = 1; i < arr.length; i++) { if (arr[i][1] < arr[i - 1][1]) unsorted++; if (arr[i][1] <= arr[i - 1][2]) overlap++; }
    badFace ? bad("every step names a face", `${badFace}`) : ok("every step names a face", `${H.steps.length} steps`);
    unsorted ? bad("steps sorted per entity", `${unsorted}`) : ok("steps sorted per entity");
    overlap ? bad("steps do not overlap per entity", `${overlap}`) : ok("steps do not overlap per entity");
    outside ? bad("every step lies inside its entity's span", `${outside}`) : ok("every step lies inside its entity's span");
    let faceEnt = 0; for (const st of H.steps) if (T.faces[st[3]] && T.faces[st[3]].entity !== st[0]) faceEnt++;
    faceEnt ? bad("a step's face belongs to the step's entity", `${faceEnt}`) : ok("a step's face belongs to the step's entity");
  }
  /* per epoch */
  const isDate = (ei) => !!(H.entities[ei] && H.entities[ei].unit === "date");   // 2d: a front's steps are dated YYYYMMDD, not years
  const years = [...new Set(H.steps.filter((s) => !isDate(s[0])).flatMap((s) => [s[1], s[2] + 1]))].sort((a, b) => a - b);
  // Phase 2c: the STATE layer is the planar partition checked per epoch; a people or a culture is a presence over it (no border, no neighbour),
  // checked on its own below
  const isPres = (ei) => { const k = H.entities[ei] && H.entities[ei].kind; return k === "people" || k === "culture" || k === "extent" || k === "front"; };
  const aliveAt = (y) => H.steps.filter((s) => s[1] <= y && s[2] >= y && !isPres(s[0])).map((s) => s[3]);
  const arcVec = (p) => G.vec(p[0], p[1], Q);
  // Geometry is immutable per arc and detail level. Index sixteen neighbouring sets together (one set per epoch or presence face).
  // The mask skips pairs that never coexist. When replaying hits we still check each year's
  // actual uses, including its exact Greenland segments and owners, before counting that year.
  const groupSize = 16;
  function candidates(sets) {
    const active = new Map(), hits = [];
    for (let i = 0; i < sets.length; i++) {
      const bit = 1 << i;
      for (const fi of sets[i]) for (const ring of T.faces[fi].rings) for (const ref of ring) {
        const arc = Math.abs(ref) - 1;
        active.set(arc, (active.get(arc) || 0) | bit);
      }
    }
    const same = (u, v) => u[0] === v[0] && u[1] === v[1];
    for (let L = 0; L < LODS; L++) {
      const segs = [];
      for (const [a, mask] of active) {
        const g = geom(a, L);
        const v = g.map(arcVec);
        for (let i = 1; i < g.length; i++) segs.push([a, g[i - 1], g[i], mask, v[i - 1], v[i]]);
      }
      const idx = SegIndex.build(segs.length, Math.max(80, Math.round(0.2 / Q)), (k) => [segs[k][1][0], segs[k][1][1], segs[k][2][0], segs[k][2][1]]);
      idx.pairs((p, q) => {
        const s = segs[p], t = segs[q];
        if (!(s[3] & t[3]) || same(s[1], t[1]) || same(s[1], t[2]) || same(s[2], t[1]) || same(s[2], t[2])) return;
        if (G.segmentsCross(s[4], s[5], t[4], t[5])) hits.push([L, s, t]);
      });
    }
    return hits;
  }
  {
    let epochs = 0, borderBad = 0, borderOpenBad = 0, coastBad = 0, crossBad = 0, contestedBad = 0, sameSide = 0;
    const samples = [], coastSamples = []; const crossSites = new Map(), crossByLod = [0, 0, 0];
    /* The 1800 and 1900 series and the postwar Denmark series reuse the SAME Greenland hairpin (arcs 67953 × 67955 on 2026-12-24).
       Measured in 10 and 4 alive sets respectively. The two inner vertices miss by one quantum of longitude
       at 67° N (about 11 m). Pin both complete segments in source units regardless of order or direction.
       Any other crossing fails, even at this location, and a listed fault that disappears must be removed. */
    const segmentKey = (p, q) => [p.join(","), q.join(",")].sort().join("/");
    const greenland = [
      [[-53.8865, 67.1355], [-53.84625, 67.13925]],
      [[-53.8465, 67.13925], [-53.86275, 67.13375]],
    ].map((pair) => segmentKey(...pair.map((p) => p.map((v) => Math.round(v / Q))))).sort().join("|");
    const KNOWN_CROSSINGS = ["pol:greenland", "pol:greenland_1800", "pol:denmark_modern"].map((entity) => ({
      entity, at: [-53.8464, 67.1392], segments: greenland, why: "west Greenland coast hairpin, one quantum apart (1900 audit N10, 1800 audit N17)",
    }));
    const knownCross = new Map();
    const knownCrossing = (uses, s, t) => {
      const pair = [segmentKey(s[1], s[2]), segmentKey(t[1], t[2])].sort().join("|");
      return KNOWN_CROSSINGS.find((k) => k.segments === pair && [s, t].every((x) =>
        uses.get(x[0]).every((u) => H.entities[T.faces[u.face].entity].id === k.entity)));
    };
    const seen = new Set();
    let group;
    for (let yi = 0; yi + 1 < years.length; yi++) {
      if (yi % groupSize === 0) group = candidates(years.slice(yi, Math.min(yi + groupSize, years.length - 1)).map(aliveAt));
      const y = years[yi]; const faces = aliveAt(y); if (!faces.length) continue;
      const key = faces.join(","); if (seen.has(key)) continue; seen.add(key); epochs++;
      const uses = new Map();   // arc → [{ face, sign }]
      for (const fi of faces) for (const r of T.faces[fi].rings) for (const ref of r) { const a = Math.abs(ref) - 1; let l = uses.get(a); if (!l) uses.set(a, l = []); l.push({ face: fi, sign: Math.sign(ref) }); }
      for (const [a, l] of uses) {
        if (T.arcKind[a] === KIND.COAST) { if (l.length > 1 || l[0].sign < 0) { coastBad++; if (coastSamples.length < 12) coastSamples.push(`coast arc ${a} at ${y}: used ${l.length}× ${l.map((u) => u.sign + ":" + H.entities[T.faces[u.face].entity].id).join("/")} near ${(T.lon[T.arcOffset[a]] * Q).toFixed(3)},${(T.lat[T.arcOffset[a]] * Q).toFixed(3)}`); } continue; }
        if (l.length === 1) { if (!(T.arcFlags[a] & FLAG.OPEN)) { borderOpenBad++; if (samples.length < 4) samples.push(`border arc ${a} at ${y}: one side, not OPEN`); } continue; }
        if (l.length !== 2) { borderBad++; if (samples.length < 4) samples.push(`border arc ${a} at ${y}: used ${l.length}×`); continue; }
        if (l[0].sign === l[1].sign) sameSide++;
      }
      // a partner is alive through its own face or through any contested face naming it (all of its land may be contested in a year)
      for (const fi of faces) { const e = H.entities[T.faces[fi].entity]; if (e.kind === "contested") { const aliveIds = new Set(); for (const f of faces) { const x = H.entities[T.faces[f].entity]; aliveIds.add(x.id); if (x.kind === "contested") for (const p of x.partners) aliveIds.add(p); } if (!e.partners.every((p) => aliveIds.has(p))) contestedBad++; } }
      for (const [L, s, t] of group) {
        if (!uses.has(s[0]) || !uses.has(t[0])) continue;
        const kc = L === LODS - 1 && knownCrossing(uses, s, t);
        if (kc) { knownCross.set(kc, (knownCross.get(kc) || 0) + 1); continue; }
        crossBad++;
        const kind = (x) => T.arcKind[x] === KIND.COAST ? "coast" : (T.coreRef && T.coreRef[x] ? "border-ref" : "own");
        const site = `${Math.min(s[0], t[0])}×${Math.max(s[0], t[0])} L${L}`;
        crossSites.set(site, (crossSites.get(site) || 0) + 1); crossByLod[L]++;
        if (samples.length < 40 || L === LODS - 1) samples.push(`crossing at ${y} LOD ${L}: arcs ${s[0]}(${kind(s[0])})×${t[0]}(${kind(t[0])}) near ${(s[1][0] * Q).toFixed(3)},${(s[1][1] * Q).toFixed(3)}`);
      }
      void X180;
    }
    for (const k of KNOWN_CROSSINGS) if (knownCross.get(k)) note(`known crossing at the finest level: ${k.entity} near ${k.at.join(",")}, in ${knownCross.get(k)} alive sets — ${k.why}`);
    const goneCross = KNOWN_CROSSINGS.filter((k) => !knownCross.get(k)); if (goneCross.length) bad("KNOWN_CROSSINGS lists only crossings that are still there", goneCross.map((k) => k.entity + " near " + k.at.join(",")).join("; "));
    borderBad ? bad("per epoch: every non-coast arc is used by exactly two alive faces", `${borderBad} arcs; ${samples.join("; ")}`) : ok("per epoch: every non-coast arc is used by exactly two alive faces, or once when OPEN", `${epochs} distinct alive sets over ${years[0]}–${years[years.length - 1] - 1}`);
    borderOpenBad ? bad("per epoch: a one-sided non-coast arc is flagged OPEN", `${borderOpenBad}`) : ok("per epoch: a one-sided non-coast arc is flagged OPEN");
    sameSide ? bad("per epoch: the two faces of an arc walk it in opposite directions", `${sameSide}`) : ok("per epoch: the two faces of an arc walk it in opposite directions");
    coastBad ? bad("per epoch: every coast reference belongs to at most one alive face, forward (land on its left)", `${coastBad}; ${coastSamples.join("; ")}`) : ok("per epoch: every coast reference belongs to at most one alive face, forward");
    // planarity is exact at the finest level (what the reader sees past the tile zooms). At the two coarser levels a coast junction
    // sits on the level's straightened coast and a border's first segment can still cut a bend the level removed (design §2.3,
    // "junctions at coarser levels"): those crossings are counted against a budget — the pilot measured 125 over 174 alive sets
    // (66 at level 0, 59 at level 1), 25 distinct arc pairs — so a regression shows while the known residue does not fail CI
    // the ceiling at full scale (Phase 2b): the 2b build measured COARSE_MEASURED coarse-level crossings over its alive sets (level 0 and
    // level 1; level 2 exact) — bends a coarser level's straightened coast cuts off, the Bay of Cádiz class of residue — and the hard
    // ceiling is a quarter above that; a regression shows, the known residue does not fail CI
    // 2026-12-11, the year audit of 600 CE: 53 more series (the Anglo-Saxon and Welsh kingdoms, the Scandinavian minor kingdoms, the Korean, Japanese and
    // Indochinese states, the Franks, the Lombards …), most of them coastal, took the coarse residue from 1,325 to 2,433 (149 → 199 distinct arc pairs × LOD;
    // level 2 still exact), so the measured base is the new file's
    // Atlas 1600 C5 (crossing-changes.csv). 3038 → 3058 exceeds the former 3042 ceiling. In the 1600
    // set the two coarse levels now have 11 + 10 crossings instead of 2 + 4. The new 1603 set repeats 5.
    // 1904/1154 coarse, 254 distinct pairs × LOD. No changed segments beyond 1595–1608, no new finest
    // crossings. Preserve the two exact Greenland exceptions and the existing quarter-margin formula.
    // 2026-12-31. The 253 additional series and 106 extended ones bring
    // previously empty epochs and their coasts into this count. 4,405 at
    // level 0 and 2,154 at level 1, 338 distinct arc pairs × level. No
    // new finest-level intersection outside the pinned Greenland hairpin.
    const COARSE_MEASURED = 6559, COARSE_BUDGET = Math.ceil(COARSE_MEASURED * 1.25); const fine = crossByLod[LODS - 1], coarse = crossBad - fine;
    (fine || coarse > COARSE_BUDGET) ? bad("per epoch: no two drawn segments of the alive faces cross at the finest level, and under " + COARSE_BUDGET + " at the coarser levels", `${crossBad} (${crossSites.size} distinct arc pairs × LOD; per LOD ${crossByLod.join("/")}); ${(verbose ? samples : samples.slice(0, 6)).filter((s) => s.startsWith("crossing")).join("; ")}`) : ok("per epoch: no two drawn segments of the alive faces cross at the finest level; coarser levels within budget", `${coarse} coarse-level crossings over all alive sets (budget ${COARSE_BUDGET}; per LOD ${crossByLod.join("/")}, ${crossSites.size} distinct arc pairs × LOD)`);
    contestedBad ? bad("per epoch: a contested face's partners are alive", `${contestedBad}`) : ok("per epoch: a contested face's partners are alive");
  }
  /* NO BORDER EDGE WITHOUT A FACE ON BOTH SIDES, UNLESS IT IS A COAST OR AN OUTER LIMIT (2026-10-18, the owner's phone: "two stray straight grey lines in Italy at 1660 CE").
     The per-epoch block above lets an arc used by ONE alive face through when the arc is flagged OPEN (unmapped land on the other side) — but a flag is a claim, and it is
     a claim per arc over every epoch, so an arc flagged OPEN for one year passes in a year its other side IS another state's face (two borders that nearly coincide and
     are drawn twice) or a face lies on both its sides (a seam inside one state). Here the claim is tested in every epoch: for every non-coast arc one alive face uses once,
     a point OFF_DEG (0.0012°, about 135 m) off the middle of its longest segment on each side must be inside the arc's own face on one side and in NO alive face on the
     other (the outer limit); a point inside another alive face is a border edge the other face does not share, a point inside the own face on both sides a seam. The faces
     are tested with the even-odd rule on the finest level's rings, longitudes unwrapped about the point. KNOWN_ONE_SIDED lists what the check found in the committed
     file — Cliopatria's own overlaps and near-coincident rows, each with its cause — and a new one fails; a listed one that no longer fires fails too. */
  {
    const OFF_DEG = 0.0012, MIN_SEG_M = 300;
    // Atlas 1600 C5. Rows 8506 and 8521 share the raw edge. The 419 m open Russian arc (62490)
    // has its midpoint 64 m from the Commonwealth line (62488). The check looks 133 m across it.
    // Pin both ends independently of arc numbering and direction, and only the 1600–01 alive set.
    const peipus = "pol:tsardom_russia|pol:polish_lithuanian_commonwealth|27.5,58.5";
    const lineKey = (ends) => ends.map((pt) => pt.join(",")).sort().join("/");
    const peipusLine = lineKey([[27.5395, 58.5245], [27.54, 58.52825]].map((pt) => pt.map((v) => Math.round(v / Q))));
    // Atlas 1400 C3. At the end of the line shared by 6743 and 6798, the
    // conflated Horde boundary doubles back 24,794 m (arc 50401 at install).
    // Only this complete A-B-A sequence, once in the 1399–1401 set, is known.
    const horde = "pol:golden_horde|self|35.9,48.9";
    const hordeSpur = [[36.079, 48.91875], [35.807, 48.7865], [36.079, 48.91875]]
      .map((pt) => pt.map((v) => Math.round(v / Q)));
    // Atlas 1300 A6. One open Bohemian arc retraces 1,511 and 2,390 m
    // of the preceding arc before returning to the exterior. Both offsets
    // of the longest segment are inside 5981.1. Pin the entire path in
    // history quanta and require both reversed segments on the same ring.
    const bohemia = "pol:kingdom_of_bohemia|self|14.3,51.0";
    const bohemiaLine = [[57215, 203879], [57135, 203899], [57000, 203910], [56974, 203921]];
    // Atlas 1200 A5. A single 14,569 m segment immediately returns along
    // itself. Both 0.0012° probes are inside Cliopatria 5167.5. This path
    // also occurs in the older Scandinavian group. Require the exact three
    // Norwegian epochs and complete path (1200/installed/seam.csv).
    const norway = "pol:kingdom_of_norway|self|16.9,68.1";
    const norwayLine = [[66886, 272321], [68224, 272481], [66886, 272321]];
    // The expanded intervals expose these short gaps and retraced edges.
    // Pin the complete directed paths in source units and their time limits.
    // A changed line, even with the same rounded midpoint, is a new finding.
    const datedEdges = {
      "pol:first_sealand_dynasty|pol:babylonia|48.1,30.8": {
        from: -1600, to: -1459, paths: [[[192340, 123297], [192381, 123288]]],
        why: "The 1,010 m segment faces Babylonia across a gap between 67 and 100 m at its midpoint."
      },
      "pol:vakataka_kingdom|pol:gupta|75.0,24.5": {
        from: 490, to: 500, paths: [[[300148, 98003], [300136, 98003]]],
        why: "The 304 m segment faces the Gupta line across a gap between 67 and 100 m."
      },
      "pol:kalmar_union|self|16.9,68.1": {
        from: 1402, to: 1428, paths: [norwayLine],
        why: "The Kalmar Union repeats the same out-and-back segment as the Norwegian row."
      },
      "pol:timurid_empire|self|71.6,38.8": {
        from: 1497, to: 1501, paths: [[[286674, 154955], [286197, 155472], [286674, 154955]]],
        why: "A 17,701 m segment returns along itself inside the Timurid face."
      },
      "pol:spanish_empire|self|-73.8,-43.3": {
        from: 1828, to: 1833, paths: [[[-295141, -173276], [-295172, -173313]], [[-295172, -173313], [-295150, -173279]]],
        why: "A narrow notch on Chiloé. The 135 m probes cross its two sides, while the 33 m probes stay in the notch."
      },
      "pol:german_africa|pol:british_africa|20.9,-22.0": {
        from: 1885, to: 1889, paths: [[[83792, -87832], [83807, -87831]]],
        why: "The 388 m segment and its neighbour are separated by less than 67 m at the midpoint."
      },
      "pol:france_third_republic|pol:andorra|1.6,42.6": {
        from: 1938, to: 1938, paths: [[[6292, 170537], [6172, 170597], [6111, 170594], [5994, 170561], [5946, 170563]]],
        why: "The French and Andorran lines run almost together. Even the 4 m probe on the other side reaches Andorra."
      },
      "pol:british_africa|self|47.7,31.0": {
        from: 1943, to: 1944, paths: [[[190956, 124059], [190620, 123802], [190956, 124059]]],
        why: "The wartime British row retraces its 10,731 m segment at the head of the Gulf."
      },
      "pol:russian_federation|pol:estonia|27.5,58.5": {
        from: 1992, to: 2021, paths: [[[110158, 234098], [110160, 234113]]],
        why: "Lake Peipus. The same 418 m open edge as in 1600 faces Estonia across a gap under 67 m."
      }
    };
    const KNOWN_ONE_SIDED = {
      ...Object.fromEntries(Object.entries(datedEdges).map(([key, edge]) => [key, edge.why])),
      [norway]: "Norway, 1199–1201. Both offsets lie on the mainland beside a retraced arc (1200 audit A5).",
      [bohemia]: "Bohemia, 1300. The open line doubles back inside the northern boundary (1300 audit A6).",
      [horde]: "Golden Horde, 1399–1401. Both offsets land inside the face beside the Lithuanian junction.",
      [peipus]: "Lake Peipus, 1600–01. The Russian and Commonwealth edges separate just north of the shared arc.",
      "pol:macedon|self|73.5,35.7": "Cliopatria carries the Macedonian Empire's polygon twice in -323..-319 (the rows \"(Macedonian Empire)\" and \"Macedonian Empire\" both hold the point): the conflation leaves a seam inside the face",
      "pol:rome|pol:ptolemaic|20.8,42.4": "the Ptolemaic Kingdom's row of -31 reaches the Balkan coast at 20.8 E 42.4 N, within 135 m of the Roman border without sharing its line (a near-coincident pair of source borders)",
      "pol:byzantium|pol:venice|22.7,37.6": "the Venetian enclave at Methoni/Koroni (1395–1429) lies inside the Byzantine Morea, the two borders within 135 m of each other and unshared (a near-coincident pair of source borders)",
      "pol:ottoman|pol:venice|22.7,37.6": "the same Venetian enclave in 1402, bordering the Ottoman row",
      // Atlas 1700, 2026-12-25. Cliopatria rows 9236 and 9356 share the line. In the 1696 and 1700 alive sets
      // the 418 m open edge (67275) at 27.539750,58.526375 runs 57 m from Sweden's 67273. The 133 m probe crosses it.
      "pol:tsardom_russia|pol:swedish_empire|27.5,58.5": "Lake Peipus, 1696–1701. The Swedish and Russian edges diverge at the start of their shared arc (1700 audit C6).",
      "pol:ussr|pol:estonia_1918|27.5,58.5": "the Soviet row of 1922–1934 and Estonia's meet along the Narva–Pskov line within 135 m without sharing it (a near-coincident pair of source borders)",
      "pol:scandinavian_kingdoms|self|16.9,68.1": "an unlinked state (the year audit of 600 CE): in Cliopatria's 'Scandinavian minor kingdoms' rows of 793–869 the point lies inside one polygon on both sides of the arc, so the conflation leaves a seam inside the face (as Macedon's above); not traced further",
      "pol:soviet_1920|pol:estonia_1918|27.5,58.5": "the same line in 1920: Cliopatria's Soviet republics of 1920 (the League window's states) and Estonia meet along the Narva–Pskov line within 135 m without sharing it",
    };
    const wx = (x, px) => { let d = x - px; if (d > X180) d -= 2 * X180; else if (d < -X180) d += 2 * X180; return d; };
    // A coastline ring is shared by many dated faces. Key it by the actual
    // directed arcs to avoid storing millions of copies of island vertices.
    const ringCache = new Map();
    const ringOf = (fi, ri) => { const k = T.faces[fi].rings[ri].join(","); let r = ringCache.get(k); if (r) return r; const pts = []; for (const ref of T.faces[fi].rings[ri]) { let g = geom(Math.abs(ref) - 1, LODS - 1); if (ref < 0) g = g.slice().reverse(); for (let i = pts.length ? 1 : 0; i < g.length; i++) pts.push(g[i]); } let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity, wrap = false; for (let i = 0; i < pts.length; i++) { if (pts[i][1] < y0) y0 = pts[i][1]; if (pts[i][1] > y1) y1 = pts[i][1]; if (pts[i][0] < x0) x0 = pts[i][0]; if (pts[i][0] > x1) x1 = pts[i][0]; if (i && Math.abs(pts[i][0] - pts[i - 1][0]) > X180) wrap = true; } r = { pts, y0, y1, x0, x1, wrap };
      /* a ring that spans more than half the globe once unwrapped (the Soviet republics of 1920, the Baltic to Chukotka: 190°) folds over itself when its longitudes are
         unwrapped about a test point on the far side (Canada), and the even-odd rule then finds the point inside it (2026-10-25, the League's 1920 states). Such a ring is
         tested on its own continuous longitudes instead, the point shifted by a whole turn either way. */
      /* …and so does any ring whose span holds the test point's antimeridian (the Soviet republics' 20°E–180° ring torn about a point in Canada): every ring that closes on
         its own continuous longitudes (all but a ring round a pole) is tested that way */
      if (!wrap && Math.abs(pts[pts.length - 1][0] - pts[0][0]) < X180) {
        r.upts = pts; r.ux0 = x0; r.ux1 = x1;
      } else { const u = [pts[0].slice()]; for (let i = 1; i < pts.length; i++) { let x = pts[i][0]; while (x - u[i - 1][0] > X180) x -= 2 * X180; while (u[i - 1][0] - x > X180) x += 2 * X180; u.push([x, pts[i][1]]); } if (Math.abs(u[u.length - 1][0] - u[0][0]) < X180) { r.upts = u; r.ux0 = Infinity; r.ux1 = -Infinity; for (const q of u) { if (q[0] < r.ux0) r.ux0 = q[0]; if (q[0] > r.ux1) r.ux1 = q[0]; } } }
      ringCache.set(k, r); return r; };
    const inRing = (px, py, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const ax = wx(pts[i][0], px), ay = pts[i][1], bx = wx(pts[j][0], px), by = pts[j][1]; if ((ay > py) !== (by > py) && 0 < ((bx - ax) * (py - ay)) / (by - ay) + ax) c = !c; } return c; };
    const inPlain = (px, py, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const ax = pts[i][0], ay = pts[i][1], bx = pts[j][0], by = pts[j][1]; if ((ay > py) !== (by > py) && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) c = !c; } return c; };
    const ringsByFace = [];
    const inFace = (px, py, fi) => {
      let face = ringsByFace[fi];
      if (!face) {
        const rings = T.faces[fi].rings.map((_, ri) => ringOf(fi, ri));
        let y0 = Infinity, y1 = -Infinity;
        for (const r of rings) { y0 = Math.min(y0, r.y0); y1 = Math.max(y1, r.y1); }
        face = ringsByFace[fi] = { rings, y0, y1 };
      }
      if (py < face.y0 || py > face.y1) return false;
      let c = false;
      for (const r of face.rings) {
        if (py < r.y0 || py > r.y1 || (!r.wrap && !r.upts && (px < r.x0 || px > r.x1))) continue;
        if (r.upts ? [-1, 0, 1].some((k) => { const sx = px + k * 2 * X180; return sx >= r.ux0 && sx <= r.ux1 && inPlain(sx, py, r.upts); }) : inRing(px, py, r.pts)) c = !c;
      }
      return c;
    };
    const seen = new Set(), found = new Map(); let epochs = 0, tested = 0, skipped = 0;
    for (let yi = 0; yi + 1 < years.length; yi++) {
      const y = years[yi]; const faces = aliveAt(y); if (!faces.length) continue; const key = faces.join(","); if (seen.has(key)) continue; seen.add(key); epochs++;
      const uses = new Map();
      for (const fi of faces) for (const r of T.faces[fi].rings) for (const ref of r) { const a = Math.abs(ref) - 1; let l = uses.get(a); if (!l) uses.set(a, l = []); l.push(fi); }
      for (const [a, l] of uses) {
        if (T.arcKind[a] === KIND.COAST || l.length !== 1) continue;
        const g = geom(a, LODS - 1); let best = 0, bi = 1; for (let i = 1; i < g.length; i++) { const d = G.chordMetres(arcVec(g[i - 1]), arcVec(g[i])); if (d > best) { best = d; bi = i; } }
        if (best < MIN_SEG_M) { skipped++; continue; }
        const p = g[bi - 1], q = g[bi], mx = p[0] + wx(q[0], p[0]) / 2, my = (p[1] + q[1]) / 2;
        const lat = (my * Q) * Math.PI / 180, dx = wx(q[0], p[0]) * Math.cos(lat), dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, off = OFF_DEG / Q;
        const A = [mx + (nx * off) / Math.cos(lat), my + ny * off], B = [mx - (nx * off) / Math.cos(lat), my - ny * off];
        tested++;
        const own = l[0], fa = inFace(A[0], A[1], own), fb = inFace(B[0], B[1], own);
        let why = null, other = null;
        if (fa && fb) { why = "the face lies on both sides"; other = "self"; }
        else if (fa || fb) { const pt = fa ? B : A; for (const fj of faces) if (fj !== own && inFace(pt[0], pt[1], fj)) { other = H.entities[T.faces[fj].entity].id; why = "the other side lies inside " + other; break; } }
        if (!why) continue;
        const ent = H.entities[T.faces[own].entity].id;
        let rk = `${ent}|${other}|${(Math.round(mx * Q * 10) / 10).toFixed(1)},${(Math.round(my * Q * 10) / 10).toFixed(1)}`;
        const edge = datedEdges[rk];
        if (edge && (Q !== 0.00025 || y < edge.from || years[yi + 1] - 1 > edge.to ||
          !edge.paths.some((path) => g.length === path.length && g.every(([x, y], i) => x === path[i][0] && y === path[i][1])))) rk += "|unexpected";
        if (rk === peipus && (y !== 1600 || years[yi + 1] !== 1602 || lineKey(g) !== peipusLine)) rk += "|unexpected";
        if (rk === horde && (y !== 1399 || years[yi + 1] !== 1402 || found.has(rk) ||
          g.length !== hordeSpur.length || !g.every((pt, i) => pt[0] === hordeSpur[i][0] && pt[1] === hordeSpur[i][1]))) rk += "|unexpected";
        if (rk === norway && (Q !== 0.00025 || y < 1199 || y > 1201 || years[yi + 1] !== y + 1 ||
          g.length !== norwayLine.length || !g.every((pt, i) => pt[0] === norwayLine[i][0] && pt[1] === norwayLine[i][1]))) rk += "|unexpected";
        if (rk === bohemia) {
          const same = (p, q) => p[0] === q[0] && p[1] === q[1];
          const returns = T.faces[own].rings.some((ring) => {
            const j = ring.findIndex((ref) => Math.abs(ref) - 1 === a);
            if (j < 0) return false;
            const prev = ring[(j + (ring[j] > 0 ? -1 : 1) + ring.length) % ring.length];
            const line = geom(Math.abs(prev) - 1, LODS - 1);
            const end = (prev > 0) === (ring[j] > 0) ? line.slice(-3).reverse() : line.slice(0, 3);
            return end.length === 3 && end.every((pt, i) => same(pt, bohemiaLine[i]));
          });
          if (Q !== 0.00025 || y !== 1300 || years[yi + 1] !== 1301 || found.has(rk) || !returns ||
            g.length !== bohemiaLine.length || !g.every((pt, i) => same(pt, bohemiaLine[i]))) rk += "|unexpected";
        }
        let e = found.get(rk); if (!e) found.set(rk, e = { why, arc: a, years: [] }); e.years.push(y);
      }
    }
    const norwegian = found.get(norway);
    if (norwegian && norwegian.years.join(",") !== "1199,1200,1201") bad("Norway's return arc is confined to the three annual sets", norwegian.years.join(","));
    const fresh = [...found].filter(([k]) => !KNOWN_ONE_SIDED[k]), stale = Object.keys(KNOWN_ONE_SIDED).filter((k) => !found.has(k));
    fresh.length ? bad("no border edge lacks a face on both sides unless it is a coast or an outer limit (the other side of every one-sided arc is unmapped)", fresh.slice(0, 6).map(([k, e]) => `${k} (arc ${e.arc}, ${e.why}, ${e.years[0]}..${e.years[e.years.length - 1]})`).join("; ")) : ok("no border edge lacks a face on both sides unless it is a coast or an outer limit: the other side of every one-sided arc is unmapped", `${tested} one-sided arcs over ${epochs} alive sets; ${found.size} known source overlap(s) listed`);
    stale.length ? bad("every KNOWN_ONE_SIDED entry still fires (remove the ones the build no longer shows)", stale.join("; ")) : ok("every KNOWN_ONE_SIDED entry still fires");
    for (const [k, e] of found) note(`one-sided, known: ${k} — ${e.why}, ${e.years.length} alive set(s) from ${e.years[0]}: ${KNOWN_ONE_SIDED[k] || "NOT LISTED"}`);
    void skipped;
  }
  /* the PRESENCE layer (Phase 2c): peoples and cultures are drawn over the states with no border, so they are checked ALONE — the
     state partition above ignores them. Every presence face is class SOFT; its ring is the coast (a core reference walked forward,
     land on its left) and its own SOFT arcs, never a present-day border and never an own BORDER arc; each face is planar by itself at
     every level (a soft edge crossing itself would fill twice); the entity carries its source, its cards and the audit's note. */
  {
    const presIdx = H.entities.map((e, i) => (e.kind === "people" || e.kind === "culture" || e.kind === "extent" || e.kind === "front" ? i : -1)).filter((i) => i >= 0);
    const faceSet = new Set(); for (const st of H.steps) if (isPres(st[0])) faceSet.add(st[3]);
    const faces = [...faceSet].sort((a, b) => a - b);
    let clsBad = 0, kindBad = 0, coastBack = 0, coastTwice = 0, srcBad = 0, entBad = 0, crossFine = 0, crossCoarse = 0, frontFine = 0, frontCoarse = 0, townCoarse = 0; const samples = [];
    /* THE PELOPONNESIAN WAR'S TWO SIDES (2026-10-25, war-poleis.json through build-war-extents.js): each year's side is a union of town circles and whole islands clipped to the
       coast, hundreds of small coastal pieces a year over 25 rows, and the coarser levels' straightened coasts cut their bends as they cut the fronts' (the Bay of Cádiz class
       of residue). Measured on the 2026-10-25 file: 0 at the finest level, 180 at the coarser; the budget is the measurement plus a quarter, the finest level stays exact. */
    const TOWN_EXTENTS = new Set(["pol:ext_athens_and_its_empire", "pol:ext_sparta_and_its_allies"]), TOWN_COARSE_BUDGET = Math.ceil(180 * 1.25);
    const cls = H.faceClass || [], sources = H.sources || [];
    let group;
    for (let i = 0; i < faces.length; i++) {
      if (i % groupSize === 0) group = candidates(faces.slice(i, i + groupSize).map((fi) => [fi]));
      const fi = faces[i];
      const f = T.faces[fi]; const isFrontFace = H.entities[f.entity].kind === "front"; if (cls[fi] !== (isFrontFace ? 1 : 2)) clsBad++;   // a front is APPROXIMATE (a redrawn map), every other presence SOFT
      if (!sources[f.source]) srcBad++;
      const seen = new Set();
      for (const r of f.rings) for (const ref of r) {
        const a = Math.abs(ref) - 1, k = T.arcKind[a];
        if (k !== KIND.COAST && k !== KIND.SOFT) { kindBad++; if (samples.length < 4) samples.push(`face ${fi} (${H.entities[f.entity].id}) uses a kind-${k} arc ${a}`); }
        if (k === KIND.COAST && ref < 0) coastBack++;
        if (seen.has(a)) coastTwice++; seen.add(a);
      }
      for (const [L, s, t] of group) {
        if (!seen.has(s[0]) || !seen.has(t[0])) continue;
        if (isFrontFace) { if (L === LODS - 1) frontFine++; else frontCoarse++; }
        else if (L === LODS - 1) crossFine++;
        else if (TOWN_EXTENTS.has(H.entities[f.entity].id)) townCoarse++;
        else crossCoarse++;
      }
    }
    for (const i of presIdx) { const e = H.entities[i]; if (!e.span || !Array.isArray(e.cards) || !e.src || !sources.some((x) => x.id === e.src) || !e.note) entBad++; }
    clsBad ? bad("presence: every face is class SOFT (a front: APPROXIMATE)", `${clsBad}`) : ok("presence: every face is class SOFT (a front: APPROXIMATE)", `${faces.length} faces of ${presIdx.length} presences`);
    kindBad ? bad("presence: a face's arcs are the coast and its own soft edge, never a border", `${kindBad}; ${samples.join("; ")}`) : ok("presence: a face's arcs are the coast and its own soft edge, never a border");
    coastBack ? bad("presence: every coast reference walks forward (land on its left)", `${coastBack}`) : ok("presence: every coast reference walks forward");
    coastTwice ? bad("presence: no arc is used twice by one face", `${coastTwice}`) : ok("presence: no arc is used twice by one face");
    srcBad ? bad("presence: every face names a header source", `${srcBad}`) : ok("presence: every face names a header source");
    const PRES_COARSE_BUDGET = 40;
    /* THE FRONTS' RESIDUE (2d): a front face is a union of plate rings snapped to the coast (up to 15 km), and where a plate edge runs along a fjord coast the snapped edge and the coast cross — Norway's
       (Boknafjord, the Sognefjord, the Ofotfjord) and some Danish and Baltic shores. Measured on the 2d file over 216 front faces: 29 crossings at the finest level and 1,194 at the coarser (the same bends the
       states' budget above calls the Bay of Cádiz class), each of fjord scale, a sliver of a few hundred metres to a plate drawn at 3 km/px. The budgets are the measurement plus a quarter; a
       regression shows. Peoples, cultures and extents keep the exact finest level and the 40. */
    const FRONT_FINE_BUDGET = Math.ceil(29 * 1.25), FRONT_COARSE_BUDGET = Math.ceil(1194 * 1.25);
    (frontFine > FRONT_FINE_BUDGET || frontCoarse > FRONT_COARSE_BUDGET) ? bad("fronts: each front face crosses itself under " + FRONT_FINE_BUDGET + " times at the finest level and " + FRONT_COARSE_BUDGET + " at the coarser", `fine ${frontFine}, coarse ${frontCoarse}`) : ok("fronts: the fjord residue stays inside its budget", `fine ${frontFine} of ${FRONT_FINE_BUDGET}, coarse ${frontCoarse} of ${FRONT_COARSE_BUDGET}`);
    townCoarse > TOWN_COARSE_BUDGET ? bad("presence: the Peloponnesian War's town-table sides cross themselves under " + TOWN_COARSE_BUDGET + " times at the coarser levels", `${townCoarse}`) : ok("presence: the Peloponnesian War's town-table sides stay inside their coarse budget", `${townCoarse} of ${TOWN_COARSE_BUDGET}`);
    (crossFine || crossCoarse > PRES_COARSE_BUDGET) ? bad("presence: each face is planar by itself at the finest level, and under " + PRES_COARSE_BUDGET + " crossings at the coarser", `fine ${crossFine}, coarse ${crossCoarse}`) : ok("presence: each face is planar by itself at the finest level", `coarse residue ${crossCoarse} (budget ${PRES_COARSE_BUDGET})`);
    entBad ? bad("presence: every entity has a span, its cards, a source of the header and the audit's note", `${entBad}`) : ok("presence: every entity has a span, its cards, a source of the header and the audit's note", presIdx.map((i) => H.entities[i].id.slice(4)).join(", "));
    // the Yangshao and Longshan outlines are built from the pinned Hosner file: site-hulls.json records the hash it was built from
    try {
      const SH = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "site-hulls.json"), "utf8")), hs = sources.find((x) => x.id === "hosner-2016");
      (hs && SH.source && SH.source.sha256 === hs.sha256 && SH.source.id === "hosner-2016") ? ok("presence: site-hulls.json was built from the pinned Hosner et al. (2016) file", hs.sha256.slice(0, 12) + "…") : bad("presence: site-hulls.json was built from the pinned Hosner et al. (2016) file", `${SH.source && SH.source.sha256} vs ${hs && hs.sha256}`);
    } catch (e) { bad("presence: site-hulls.json reads", e.message); }
  }
  /* THE FRONTS (Phase 2d, task 3): dated event faces. Four entities of kind `front`, each a series of dated steps (YYYYMMDD) that never overlap, every step inside
     a window a plate STANDS for (its date to the next plate of its theatre, at most `stand` days), every plate's source in the header, no step in January–June 1943
     except what a December 1942 plate still stands for (no source covers the months between), and the plates' pinned hashes the ones sources.json holds. */
  {
    const fi = H.entities.map((e, i) => (e.kind === "front" ? i : -1)).filter((i) => i >= 0);
    const FR = H.fronts;
    if (!fi.length) { bad("fronts: the file carries the four front entities", "none"); }
    else {
      const toDate = (n) => { const s = String(n); return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8); };
      const validDate = (n) => Number.isInteger(n) && n > 19000101 && n < 20000101 && !isNaN(Date.parse(toDate(n) + "T00:00:00Z")) && toDate(n) === new Date(Date.parse(toDate(n) + "T00:00:00Z")).toISOString().slice(0, 10);
      let badUnit = 0, badOrder = 0, badDate = 0, outside = 0, jan = 0, badEnt = 0;
      const wins = (FR && FR.plates || []).map((p) => [p.date, p.end, p.theatre]);
      const stands = (d) => wins.some((w) => w[0] <= d && d <= w[1]);
      for (const i of fi) {
        const e = H.entities[i]; if (e.unit !== "date" || !e.front || !e.cards || !e.note || !(H.sources || []).some((x) => x.id === e.src)) badEnt++;
        const st = H.steps.filter((s) => s[0] === i).sort((a, b) => a[1] - b[1]);
        for (let k = 0; k < st.length; k++) {
          if (!validDate(st[k][1]) || !validDate(st[k][2]) || st[k][1] > st[k][2]) badDate++;
          if (k && st[k][1] <= st[k - 1][2]) badOrder++;
          if (!stands(toDate(st[k][1])) || !stands(toDate(st[k][2]))) outside++;
          if (st[k][1] >= 19430131 && st[k][1] <= 19430630) jan++;
        }
      }
      badEnt ? bad("fronts: every front entity is dated (unit date), says which set it is, its cards, its source and its note", `${badEnt}`) : ok("fronts: every front entity is dated, says which set it is, its cards, its source and its note", fi.map((i) => H.entities[i].id.slice(4)).join(", "));
      badDate ? bad("fronts: every step has two valid dates, in order", `${badDate}`) : ok("fronts: every step has two valid dates, in order");
      badOrder ? bad("fronts: an entity's steps never overlap", `${badOrder}`) : ok("fronts: an entity's steps never overlap");
      outside ? bad("fronts: every step lies inside a window a plate stands for", `${outside}`) : ok("fronts: every step lies inside a window a plate stands for", `${wins.length} plates`);
      jan ? bad("fronts: January–June 1943 has no source, so no step starts in it (a December 1942 plate stands only for its own 31 days)", `${jan}`) : ok("fronts: no step starts between 31 January and 30 June 1943 (no source: a gap that draws nothing)");
      const spans = (FR && FR.plates || []).filter((p) => !(H.sources || []).some((x) => x.id === p.src)).length;
      spans ? bad("fronts: every plate names a source of the header", `${spans}`) : ok("fronts: every plate names a source of the header");
      const mon = (FR.plates || []).filter((p) => p.src === "ww2-atlas-control").length, fort = (FR.plates || []).filter((p) => p.src === "us-army-battlefront-atlas").length;
      ok(`fronts: ${mon} monthly plates (1939–42) and ${fort} fortnightly plates (1943–45) stand as ${H.steps.filter((s) => isDate(s[0])).length} dated steps over four sets`, `${(FR.skipped || []).length} plate(s) skipped as unreliable: ${(FR.skipped || []).map((x) => "p" + x.page + " " + x.date + " (" + x.why + ")").join("; ") || "none"}`);
      try {
        const FP = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "atlas-build", "fronts-plates.json"), "utf8")), pins = require("./fetch-sources.js").loadManifest();
        const wrong = Object.entries(FP.sources).filter(([id, sha]) => !(pins.find((x) => x.id === id) || {}).sha256 || pins.find((x) => x.id === id).sha256 !== sha);
        wrong.length ? bad("fronts: fronts-plates.json was built from the pinned sources", wrong.map((w) => w[0]).join(", ")) : ok("fronts: fronts-plates.json was built from the pinned sources", Object.entries(FP.sources).map(([id, sha]) => id + " " + sha.slice(0, 12) + "…").join(", "));
      } catch (e) { bad("fronts: fronts-plates.json reads", e.message); }
    }
  }
  /* points */
  const unwrap = (pts) => { const n = pts.length, X = new Float64Array(n), Y = new Float64Array(n); let cum = pts[0][0]; X[0] = cum; Y[0] = pts[0][1]; for (let i = 1; i < n; i++) { let dx = pts[i][0] - pts[i - 1][0]; if (dx > X180) dx -= 2 * X180; else if (dx < -X180) dx += 2 * X180; cum += dx; X[i] = cum; Y[i] = pts[i][1]; } return { X, Y, n }; };
  const faceRings = new Map();
  const ringsOf = (fi) => { let r = faceRings.get(fi); if (r) return r; r = T.faces[fi].rings.map((ring) => { const pts = []; for (const ref of ring) { const g = geom(Math.abs(ref) - 1, LODS - 1); if (ref > 0) for (let i = 0; i < g.length - 1; i++) pts.push(g[i]); else for (let i = g.length - 1; i > 0; i--) pts.push(g[i]); } return unwrap(pts); }); faceRings.set(fi, r); return r; };
  const inFace = (fi, px, py) => { let inside = false; for (const { X, Y, n } of ringsOf(fi)) { for (const qx of [px, px + 2 * X180, px - 2 * X180]) { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) if ((Y[i] > py) !== (Y[j] > py) && qx < (X[j] - X[i]) * (py - Y[i]) / (Y[j] - Y[i]) + X[i]) c = !c; if (c) { inside = !inside; break; } } } return inside; };
  const entityAt = (lon, lat, y) => { const px = Math.round(lon / Q), py = Math.round(lat / Q); const out = []; for (const fi of aliveAt(y)) if (inFace(fi, px, py)) out.push(H.entities[T.faces[fi].entity]); return out; };
  const holds = (entId, found) => found.some((e) => e.id === entId || ((e.kind === "contested" || e.kind === "nested") && e.partners.includes(entId)));   // a nested face is the member's land and the overlord's (2b)
  {
    let okN = 0, known = 0; const failed = [];
    for (const [place, lon, lat, y, want, ent] of ASSERT) {
      const found = entityAt(lon, lat, y); const inside = holds(ent, found);
      const good = want === "in" ? inside : !inside;
      if (good) { okN++; continue; }
      const k = `${place} ${y} ${want} ${ent}`;
      if (KNOWN_FAULTS[k]) { known++; note(`known source fault: ${k} — ${KNOWN_FAULTS[k]} (found: ${found.map((e) => e.id).join(", ") || "nobody"})`); }
      else failed.push(`${k} (found: ${found.map((e) => e.id).join(", ") || "nobody"})`);
    }
    failed.length ? bad(`independent point assertions (${ASSERT.length})`, `${failed.length} failing and not listed as a known fault: ${failed.join("; ")}`) : ok(`independent point assertions (${ASSERT.length})`, `${okN} hold, ${known} known source faults listed`);
  }
  /* THE NAMED INDEPENDENT SOURCE (Phase 2b): Wikidata's own capital statements (P36, with their date qualifiers; CC0) for the
     linked polities, as state-capitals.js carries them and the file's header lists them (`cities`). The claim: a state's
     capital of a year lies inside that state's face in that year — read at the capital's first year, its last and its middle
     (clipped to the polity's span), each a fact of its own. Counted per millennium; a failure names a fault of Cliopatria's
     polygon or of the capital's statement (listed in KNOWN_CAPITAL_FAULTS with its reason) and is never forced. */
  {
    const cities = H.cities || []; const byM = new Map(); let okN = 0, known = 0; const failed = [];
    const mil = (y) => (y <= 0 ? -Math.ceil((1 - y) / 1000) : Math.ceil(y / 1000));   // −1: 1000–1 BCE, 1: 1–1000 CE
    for (const c of cities) {
      const years = [...new Set([c.from, Math.round((c.from + c.to) / 2), c.to])];
      // Atlas 1600 C4. The restored 1600–08 home face now passes its own 1601 test. Retain the former
      // 1502–1799 midpoint (1651) and the 1502–1699 endpoint checks, alongside both new intervals.
      const lisbon = c.entity === "pol:portuguese_empire" && c.name === "Lisbon" && c.lon === -9.139 && c.lat === 38.708;
      if (lisbon && c.from === 1609 && c.to === 1699) years.push(1651);
      for (const y of years) {
        const found = entityAt(c.lon, c.lat, y); const inside = holds(c.entity, found);
        const m = mil(y); const t = byM.get(m) || { n: 0, ok: 0, known: 0 }; t.n++; byM.set(m, t);
        if (inside) { okN++; t.ok++; continue; }
        const k = `${c.name} ${y} in ${c.entity}`;
        // Original and installed binaries both return Spain alone on these two newly sampled edges.
        // Iberian Union 8496 / 8573 is inseparable in the unsplit parent rows before and after the fix.
        const parent = c.from === 1502 && c.to === 1599 && y === 1599 ? 8474 :
          c.from === 1609 && c.to === 1699 && y === 1609 ? 8592 : null;
        if (lisbon && parent && found.length === 1 && found[0].id === "pol:spanish_empire") {
          known++; t.known++; note(`known source fault (capital, ${c.card}): ${k} — Spanish aggregate ${parent} includes Lisbon`);
          continue;
        }
        if (KNOWN_CAPITAL_FAULTS[k]) { known++; t.known++; note(`known source fault (capital, ${c.card}): ${k} — ${KNOWN_CAPITAL_FAULTS[k]} (found: ${found.map((e) => e.id).join(", ") || "nobody"})`); }
        else failed.push(`${k} (card ${c.card}; found: ${found.map((e) => e.id).join(", ") || "nobody"})`);
      }
    }
    const perM = [...byM.entries()].sort((a, b) => a[0] - b[0]).map(([m, t]) => `${m < 0 ? (-m) * 1000 + "–" + ((-m - 1) * 1000 + 1) + " BCE" : ((m - 1) * 1000 + 1) + "–" + m * 1000 + " CE"}: ${t.n} (${t.ok} hold, ${t.known} known)`).join("; ");
    const thin = [...byM.entries()].filter(([, t]) => t.n < 25).map(([m]) => m);
    failed.length ? bad(`the capitals of Wikidata lie inside their states (${cities.length} capitals, ${okN + known + failed.length} facts)`, `${failed.length} failing and not listed: ${(verbose ? failed : failed.slice(0, 15)).join("; ")}`) : ok(`the capitals of Wikidata lie inside their states (${cities.length} capitals, ${okN + known + failed.length} facts)`, `${okN} hold, ${known} known source faults listed; per millennium ${perM}`);
    if (thin.length) note(`millennia with under 25 capital facts (the source has no more capitals there; stated, not padded): ${thin.join(", ")}`);
  }
  /* SEATS (border audit of 2026-10-16, docs/atlas-v2-border-audit.md): a card-linked polity's SEAT — its capital in the registry (Wikidata P36,
     dated), else the card's own place — lies inside the polity's face, or within 2 km of its edge, at EVERY step. The first and last year of
     a capital's range are not enough: the Roman Kingdom's Rome was out for 270 years while the three years the capitals check reads held.
     A failure is listed in seats-known.json with its cause (source: Cliopatria's own row; clip; snap; other) — the same list
     audit-seats.js --write-known writes — and any other failure fails; an entry that no longer fails must be removed. The rule needs no
     raw source: the cause is read at audit time, the check only holds the line. */
  try {
    const S = require("./lib/seats.js"), Hq = require("./lib/historyq.js").open({ file });
    const facts = S.seatFacts(Hq.header, S.loadContext(ROOT));
    const rows = S.audit(Hq, facts), failing = S.intervals(rows);
    const KN = JSON.parse(fs.readFileSync(path.join(__dirname, "seats-known.json"), "utf8")), known = KN.entries || {};
    const merge = (l) => { const o = []; for (const iv of l.slice().sort((a, b) => a[0] - b[0])) { const last = o[o.length - 1]; if (last && iv[0] <= last[1] + 1) last[1] = Math.max(last[1], iv[1]); else o.push([iv[0], iv[1]]); } return o; };   // a seat listed under two causes over adjacent years is one run
    const within = (iv, list) => list.some((l) => l[0] <= iv[0] && iv[1] <= l[1]);
    const unlisted = [], fixed = [], badCause = [];
    for (const [key, ivs] of failing) { const parts = known[key] || []; const listed = merge(parts.flatMap((p) => p.years)); for (const iv of ivs) if (!within(iv, listed)) unlisted.push(`${key} ${iv[0]}..${iv[1]}`); }
    for (const [key, parts] of Object.entries(known)) { for (const p of parts) if (!S.CAUSES.includes(p.cause) || !p.why) badCause.push(key); if (!failing.has(key)) fixed.push(key); }
    const byCause = {}; for (const parts of Object.values(known)) for (const p of parts) byCause[p.cause] = (byCause[p.cause] || 0) + 1;
    const nCap = facts.filter((f) => f.src === "capital").length, nCard = facts.filter((f) => f.src === "card").length;
    if (unlisted.length) bad(`seats: every polity's seat lies in its faces (or within ${S.SEAT_TOL_M / 1000} km) at every step`, `${unlisted.length} not listed in seats-known.json: ${(verbose ? unlisted : unlisted.slice(0, 8)).join("; ")}`);
    else if (fixed.length) bad("seats: seats-known.json lists only seats that still fail", `now holding, remove: ${fixed.join("; ")} (node .claude/atlas-build/audit-seats.js --write-known)`);
    else if (badCause.length) bad("seats: every listed seat carries a cause class and a reason", [...new Set(badCause)].join("; "));
    else ok(`seats: every polity's seat lies in its faces (or within ${S.SEAT_TOL_M / 1000} km) at every step (${facts.length} seat facts: ${nCap} capital statements, ${nCard} card-place years)`, `${failing.size} (polity, seat) pairs fail in some years and every one is listed with its cause: ${JSON.stringify(byCause)}`);
  } catch (e) { bad("seats could be audited", e.message); }
  /* the repo's own extent assertions, through the cards' links */
  try {
    const src = fs.readFileSync(path.join(ROOT, ".claude", "test-war-cards.js"), "utf8");
    const m = /const EXTENT_PLACES = (\{[\s\S]*?\n\});/.exec(src);
    const EXT = m ? new Function("return " + m[1])() : {};   // eslint-disable-line no-new-func
    const spec = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "polity-spec.json"), "utf8"));
    const { loadCards } = require(path.join(ROOT, ".claude", "card-io.js"));
    const cards = new Map(loadCards().cards.map((c) => [c.id, c]));
    const APP = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
    const cardYears = require(path.join(ROOT, ".claude", "card-links.js")).loadCardYears(APP);
    const ids = new Set(H.entities.map((e) => e.id));
    let n = 0, okN = 0, known = 0; const failed = [];
    for (const [card, places] of Object.entries(EXT)) {
      const link = spec.links && spec.links[card]; if (!link) continue;
      const c = cards.get(card); if (!c) continue; let yl = (c.war && c.war.years) || null; if (!yl) { const ys = cardYears(c) || []; if (ys.length) yl = [Math.min(...ys), Math.max(...ys)]; } const yrs = yl; if (!yrs || !isFinite(yrs[0])) continue;
      // a war card draws each side's extent AS IT STOOD AT THE OUTBREAK (docs/war-cards.md), so the assertions hold at the
      // war's first year only; a side of several polities holds a place when ANY of them does, and is out of it when none is
      for (const [side, slugs] of [["victors", link.v], ["losers", link.l]]) {
        if (!slugs || !places[side]) continue;
        const ents = slugs.map((s) => "pol:" + s).filter((e) => ids.has(e)); if (!ents.length) continue;
        const y = yrs[0];
        for (const [want, list] of [["in", places[side].in], ["out", places[side].out]]) for (const [name, lon, lat] of list) {
          n++;
          const found = entityAt(lon, lat, y); const inside = ents.some((ent) => holds(ent, found));
          if (want === "in" ? inside : !inside) { okN++; continue; }
          const k = `${name} ${y} ${want} ${ents.join("|")}`;
          if (KNOWN_FAULTS[k]) { known++; note(`known source fault (${card}): ${k} — ${KNOWN_FAULTS[k]}`); } else failed.push(`${card}: ${k} (found: ${found.map((e) => e.id).join(", ") || "nobody"})`);
        }
      }
    }
    failed.length ? bad(`the cards' extent assertions on the pilot polities (${n})`, `${failed.length} failing and not listed: ${(verbose ? failed : failed.slice(0, 12)).join("; ")}`) : ok(`the cards' extent assertions on the pilot polities (${n})`, `${okN} hold, ${known} known source faults listed`);
  } catch (e) { bad("the cards' extent assertions could be read", e.message); }
  /* size */
  note(`bytes ${bytes.length} (${(bytes.length / 1e6).toFixed(3)} MB decimal), sha256 ${crypto.createHash("sha256").update(bytes).digest("hex")}`);
}
run();
// the time budget (Phase 2b): CI runs this once per push on the whole file; the 2b file took about 150 s on a four-core runner. 2d: the 216 front faces (2,000–3,600 rings each, three levels) add about 210 s to the presence layer's planarity pass, so the file takes 630 s on the slower cloud session machine and the budget is 900
{ const sec = (Date.now() - T_START) / 1000, CHECK_BUDGET_S = 900; sec <= CHECK_BUDGET_S ? ok(`the check ran within its budget`, `${sec.toFixed(0)} s of ${CHECK_BUDGET_S}`) : bad(`the check ran within its budget`, `${sec.toFixed(0)} s of ${CHECK_BUDGET_S}`); }
console.log(`\n${pass} ok, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
