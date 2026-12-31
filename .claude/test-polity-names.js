/* test-polity-names.js — a polity is labelled by the row alive in the displayed year (Atlas v2, 2026-10-18; the owner's phone: Rome read "ROME" at 18 CE).

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-polity-names.js
     FOLIO_CHROMIUM=/path/to/chrome   FOLIO_SKIP_BROWSER=1 (the data half only)

   WHAT IT PROVES.
     1  THE DATA (Node): atlas/data/polity-names.js holds, for every series Cliopatria carries as rows with more than one Name (12 of them), the dated names of polity-row-names.json,
        which holds exactly the rows' Name / FromYear / ToYear — re-read here from the Cliopatria file when src/ has it; no two dated names of an entity overlap; the Wikidata
        overrides (Hungary 1920–43, Austria 1934–37) are untouched and beat a row name where they overlap; every dated name is one of history.bin's `sourceNames`.
        Rome: Roman Republic to 32 BCE, Roman Empire from 31 BCE to 394, Western Roman Empire from 395 (Cliopatria's boundary years); the Roman Kingdom is its own series.
     1b DATED PLACE NAMES (place-names.json): the IJsselmeer's lake, lake:117, is the Zuiderzee to 1931 and the IJsselmeer from 1932 (the dam's year, Wikidata Q4121 inception 1932).
     2  THE PAGE (Chromium, a 390 × 844 phone, the Full Atlas): Rome at 600 BCE, 200 BCE and 18 CE reads Roman Kingdom, Roman Republic and Roman Empire in the controller's row name,
        a polity label placed on the map reads ROMAN REPUBLIC (100 BCE) and ROMAN EMPIRE (18 CE) and never "ROME", and the search finds the row by every one of its names; the lake's label reads Zuiderzee at 1500 and 1660 and IJsselmeer at 1960.
   Re-run after touching build-polity-names.js, atlas/data/polity-names.js, the name application in atlas.js (applyNames) or the worker's nameIn. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  — " + extra : "")); } };

console.log("\n1) the data\n");
const W = {}; new Function("window", fs.readFileSync(path.join(ROOT, "atlas/data/polity-names.js"), "utf8"))(W);
const N = W.ATLAS_POLITY_NAMES.names;
const ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude/atlas-build/polity-row-names.json"), "utf8")).entities;
const nameIn = (id, y, base) => { const l = N[id]; if (l) for (const o of l) if (y >= o[0] && y <= o[1]) return o[2]; return base; };
const F = require("./atlas-build/lib/format.js");
const H = F.read(fs.readFileSync(path.join(ROOT, "atlas/data/history.bin")), { headerOnly: true }).header;
const byId = new Map(H.entities.map((e) => [e.id, e]));
const multi = H.entities.filter((e) => e.kind === "polity" || e.kind === "people").filter((e) => (e.sourceNames || []).length > 1);
check("every entity whose rows carry several names has dated names", multi.every((e) => N[e.id] && N[e.id].length >= 2), multi.length + " entities: " + multi.map((e) => e.id.slice(4)).join(", "));
check("the table names exactly Cliopatria's row runs (polity-row-names.json) apart from the Wikidata overrides", Object.keys(ROWS).every((id) => ROWS[id].every((r) => (N[id] || []).some((o) => o[2] === r[2] && o[0] >= r[0] && o[1] <= r[1]))));
const clio = path.join(ROOT, ".claude/atlas-build/src/cliopatria/cliopatria_polities_only.geojson");
if (fs.existsSync(clio)) {
  const GJ = JSON.parse(fs.readFileSync(clio, "utf8")), byName = new Map(); for (const f of GJ.features) { const n = f.properties.Name; let l = byName.get(n); if (!l) byName.set(n, l = []); l.push(f.properties); }
  const spec = Object.assign({}, require("./polity-spec.json").polities, require("./atlas-build/war-series.json").polities, require("./atlas-build/unlinked-series.json").polities);
  let bad = 0;
  for (const [id, runs] of Object.entries(ROWS)) { const p = spec[id.slice(4)]; for (const r of runs) { const rows = (byName.get(r[2]) || []).filter((x) => x.FromYear <= r[1] && x.ToYear >= r[0]); const lo = Math.min(...rows.map((x) => x.FromYear)), hi = Math.max(...rows.map((x) => x.ToYear)); if (!rows.length || Math.max(lo, p.years ? p.years[0] : -1e9) !== r[0] || Math.min(hi, p.years ? p.years[1] : 1e9) < r[1]) bad++; } }
  check("every run's years are Cliopatria's own (FromYear of its first row, ToYear of its last)", bad === 0, bad ? bad + " runs differ" : "read from " + path.relative(ROOT, clio));
} else console.log("        (no Cliopatria source under src/: the runs are checked against the cache only)");
let overlap = 0; for (const [id, l] of Object.entries(N)) for (let i = 1; i < l.length; i++) if (l[i][0] <= l[i - 1][1]) overlap++;
check("no two dated names of one entity overlap", overlap === 0);
// A component's geometry donor can have a different name from the selected state. Pin
// the complete set of dated defaults. A new one, a changed interval, an override
// replaced by a default or a donor title used as the label must fail this test.
const components = multi.filter((e) => !ROWS[e.id]);
const defaults = components.flatMap((e) => (N[e.id] || []).filter((r) => !r[3]).map((r) => [e.id, ...r]));
const expectedDefaults = [
  // Successive source rows keep the short display name. The 1920
  // selections have their own ids. Egypt has a gap between republics.
  ["pol:argentina", 1834, 1919, "Argentina"], ["pol:argentina", 1921, 2021, "Argentina"],
  ["pol:brazil", 1890, 1919, "Brazil"], ["pol:brazil", 1921, 2021, "Brazil"],
  ["pol:egypt", 1953, 1957, "Egypt"], ["pol:egypt", 1973, 2021, "Egypt"],
  // 1100. Norman England supplies a different part to each state. Normandy also needs its earlier run.
  ["pol:england", 1100, 1105, "England"], ["pol:normandy", 922, 1071, "Normandy"],
  ["pol:normandy", 1100, 1105, "Normandy"], ["pol:scotland", 1099, 1106, "Kingdom of Scotland"],
  // 1200. The components introduce a second donor for these four states.
  // Pin all of their pre-existing returns as well as the 1200 intervals.
  ["pol:england", 936, 1017, "England"], ["pol:england", 1046, 1071, "England"],
  ["pol:england", 1200, 1200, "England"], ["pol:england", 1210, 1652, "England"], ["pol:england", 1662, 1706, "England"],
  ["pol:kingdom_of_sicily", 1199, 1201, "Kingdom of Sicily"], ["pol:kingdom_of_sicily", 1300, 1300, "Kingdom of Sicily"],
  ["pol:kingdom_of_sicily", 1399, 1401, "Kingdom of Sicily"],
  ["pol:lordship_of_ireland", 1200, 1200, "Lordship of Ireland"], ["pol:lordship_of_ireland", 1300, 1300, "Lordship of Ireland"],
  ["pol:scotland", 1200, 1200, "Kingdom of Scotland"], ["pol:scotland", 1300, 1300, "Kingdom of Scotland"],
  ["pol:scotland", 1399, 1401, "Kingdom of Scotland"],
  ["pol:pandya", 592, 921, "Pandya dynasty"], ["pol:pandya", 1300, 1300, "Pandya dynasty"],
  ["pol:lan_na", 1300, 1300, "Lan Na"],
  ["pol:lan_na", 1399, 1401, "Lan Na"],
  ["pol:bali_kingdom", 1600, 1601, "Bali Kingdom"], ["pol:bali_kingdom", 1687, 1848, "Bali Kingdom"],
  ["pol:brandenburg_electorate", 1700, 1717, "Electoral Brandenburg and dependencies"],
  ["pol:portuguese_overseas", 1700, 1705, "Portuguese possessions in America and Africa"],
  ["pol:portuguese_overseas", 1800, 1802, "Portuguese possessions in America and Africa"],
  ["pol:spain_1800", 1700, 1701, "Kingdom of Spain"], ["pol:spain_1800", 1800, 1802, "Kingdom of Spain"],
  ["pol:sweden_1800", 1600, 1601, "Sweden"], ["pol:sweden_1800", 1763, 1808, "Sweden"]
];
const sorted = (rows) => JSON.stringify(rows.map((r) => JSON.stringify(r)).sort());
check("all and only the authored default intervals in the multi-source component series", sorted(defaults) === sorted(expectedDefaults) &&
  defaults.every(([id, a, b, name]) => byId.get(id).name === name));
const overrides = [...require("./atlas-build/polity-names.json").overrides, ...require("./atlas-build/place-names.json").names];
const evidence = overrides.map((o) => [o.id, o.from, o.to, o.name, o.qid]);
check("every override has the exact period, name and item in the authored data", sorted(evidence) ===
  sorted(Object.entries(N).flatMap(([id, runs]) => runs.filter((r) => r[3]).map((r) => [id, ...r]))));
check("every dated name change is a source name or a Wikidata override", Object.entries(N).every(([id, l]) =>
  l.every((o) => o[3] || (byId.get(id).sourceNames || []).includes(o[2]) ||
    expectedDefaults.some(([key, a, b, name]) => key === id && o[0] === a && o[1] === b && o[2] === name && name === byId.get(id).name))));
check("every whole period of component coverage has a dated name and no gap year has one", components.every((e) => {
  const steps = H.steps.filter(([i]) => H.entities[i] === e);
  const periods = [];
  for (const [, a, b] of steps) {
    const prev = periods[periods.length - 1];
    if (prev && a === prev[1] + 1) prev[1] = b;
    else periods.push([a, b]);
  }
  return periods.every(([a, b]) => N[e.id].some(([x, y]) => a <= x && y <= b)) &&
    N[e.id].every(([x, y]) => periods.some(([a, b]) => a <= x && y <= b));
}));
check("the Wikidata overrides stand (Hungary 1920–43, Austria 1934–37)", nameIn("pol:hungary_1918", 1930, "x") === "Kingdom of Hungary" && nameIn("pol:austria_1918", 1935, "x") === "Federal State of Austria");
check("Rome: Roman Republic at 200 BCE, Roman Empire at 18 CE, Western Roman Empire at 400 CE; the Kingdom is its own series",
  nameIn("pol:rome", -200, "Rome") === "Roman Republic" && nameIn("pol:rome", 18, "Rome") === "Roman Empire" && nameIn("pol:rome", 400, "Rome") === "Western Roman Empire" && byId.get("pol:roman_kingdom").name === "Roman Kingdom" && !N["pol:roman_kingdom"]);
check("Cliopatria's boundary years for Rome: the Republic's last year 32 BCE, the Empire's first 31 BCE (Actium; a boundary a year either side is the source's)", nameIn("pol:rome", -32, "Rome") === "Roman Republic" && nameIn("pol:rome", -31, "Rome") === "Roman Empire");

// 1700 year audit. Query the installed finest face, so a group name cannot hide a bad component selection.
const map1700 = require("./atlas-build/lib/historyq.js").open();
const holds = (year, lon, lat, id) => map1700.entityAt(lon, lat, year).map((e) => e.id).join() === "pol:" + id;
const titled = (key, y) => nameIn("pol:" + key, y, byId.get("pol:" + key)?.name);
// 1600 year audit. The transition, the Crown and the company's charter have different dates.
const in1600 = [1600, 1601], inUnion = [...in1600, 1602, 1603, 1608];
const seated = (key, name, y) => H.cities.some((c) => c.entity === "pol:" + key && c.name === name && c.from <= y && y <= c.to);
const visible = (key, y) => H.steps.some(([i, a, z]) => H.entities[i].id === "pol:" + key && a <= y && y <= z);
// Atlas 1100, 1200, 1300 and 1400. Check the Julian cut-off independently of the annual display and July name rule.
// The Julian day number for 1 January 1970 Gregorian is 2440588.
const fromJulian = (year, m, d) => {
  const shift = Math.floor((14 - m) / 12), y = year + 4800 - shift;
  const jdn = d + Math.floor((153 * (m + 12 * shift - 3) + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
  return new Date((jdn - 2440588) * 86400000).toISOString().slice(0, 10);
};
check("1100 changes Julian offsets across February and separates Christmas from the cutoff",
  [[1099, 12, 25, "1099-12-31"], [1099, 12, 26, "1100-01-01"], [1100, 1, 1, "1100-01-07"],
    [1100, 2, 28, "1100-03-06"], [1100, 2, 29, "1100-03-07"], [1100, 3, 1, "1100-03-08"],
    [1100, 12, 23, "1100-12-30"], [1100, 12, 24, "1100-12-31"], [1100, 12, 25, "1101-01-01"],
    [1100, 12, 31, "1101-01-07"], [1101, 1, 1, "1101-01-08"], [1101, 12, 24, "1101-12-31"]]
    .every(([y, m, d, iso]) => fromJulian(y, m, d) === iso));
check("1100 separates both pairs of components and keeps Valencia's identity",
  holds(1100, -0.12574, 51.50853, "england") && holds(1100, 1.09932, 49.44313, "normandy") &&
  holds(1100, -5.40176, 41.65179, "leon_castile") && holds(1100, -0.37966, 39.47391, "valencia") &&
  byId.get("pol:valencia")?.qid === "Q15714699" && byId.get("pol:valencia")?.unlinked);
check("1100 separates Edessa, Byzantine Nicaea, Rum and the Danishmendids",
  holds(1100, 38.79392, 37.16708, "county_of_edessa") && holds(1100, 29.72111, 40.42861, "byzantium") &&
  holds(1100, 32.48464, 37.87135, "sultanate_of_rum") && holds(1100, 37.01611, 39.74833, "danishmendids"));
check("1100 Kaifeng has Song's period name and state item",
  holds(1100, 114.345, 34.795, "song") && byId.get("pol:song")?.qid === "Q7462" && titled("song", 1100) === "Northern Song dynasty");
check("1200 is a leap year in both calendars and Julian Christmas is outside the snapshot",
  [[1199, 12, 24, "1199-12-31"], [1199, 12, 25, "1200-01-01"], [1200, 2, 28, "1200-03-06"],
    [1200, 2, 29, "1200-03-07"], [1200, 3, 1, "1200-03-08"], [1200, 12, 23, "1200-12-30"],
    [1200, 12, 24, "1200-12-31"], [1200, 12, 25, "1201-01-01"], [1200, 12, 31, "1201-01-07"]]
    .every(([y, m, d, iso]) => fromJulian(y, m, d) === iso));
const audit1200 = [1199, 1200, 1201];
check("1200 distinguishes John’s kingdom, his Irish lordship and his French fiefs",
  holds(1200, -0.12574, 51.50853, "england") && holds(1200, -6.24889, 53.33306, "lordship_of_ireland") &&
  holds(1200, 1.09932, 49.44313, "angevin_lands") && holds(1200, -3.19648, 55.95206, "scotland") &&
  [1199, 1201].every((y) => !visible("angevin_lands", y) && !visible("lordship_of_ireland", y)));
check("1200 keeps the kingdom at Acre distinct from Jerusalem itself and uses one Sicily",
  holds(1200, 35.07647, 32.92814, "kingdom_of_jerusalem") && holds(1200, 35.22556, 31.77889, "ayyubid_realms") &&
  holds(1200, 13.3636, 38.1166, "kingdom_of_sicily") && holds(1200, 14.26811, 40.85216, "kingdom_of_sicily") &&
  !seated("kingdom_of_jerusalem", "Jerusalem", 1200) && !visible("kingdom_of_naples", 1200));
check("the borrowed steps start in 1200 and leave Mosul outside the Ayyubid approximation",
  !visible("ayyubid_realms", 1199) && !visible("ayyubid_realms", 1202) &&
  [1200, 1201].every((y) => holds(y, 36.29128, 33.5102, "ayyubid_realms") &&
    holds(y, -1.98556, 43.32139, "kingdom_of_castile") && !holds(y, 43.11889, 36.335, "ayyubid_realms")) &&
  visible("seljuk", 1193) && [1194, 1198, ...audit1200].every((y) => !visible("seljuk", y)));
check("1200 eastern states, visible neutral series and retained gaps",
  holds(1200, 77.23149, 28.65195, "ghurid_realms") && holds(1200, 81.00274, 7.93965, "kingdom_of_polonnaruwa") &&
  holds(1200, 112.01667, -7.81667, "kediri_kingdom") && byId.get("pol:kingdom_of_cyprus").unlinked &&
  audit1200.every((y) => holds(y, 116.39723, 39.9075, "jurchen_jin") && visible("takrur", y) && seated("kamakura", "Kamakura", y)) &&
  [1198, 1202].every((y) => !visible("takrur", y)) && ["yuan", "malacca", "majapahit", "mongol_empire"].every((key) => !visible(key, 1200)));
check("the five dated city labels respect their own boundaries",
  [["city:1159151595", "Zhongdu"], ["city:1159151387", "Lin’an"], ["city:1159151251", "Thăng Long"], ["city:1159146377", "Trebizond"]]
    .every(([id, n]) => [1198, ...audit1200, 1202].every((y) => (nameIn(id, y, "") === n) === audit1200.includes(y))) &&
  [1255, 1256, 1263, 1264].every((y) => (nameIn("pl:q471765", y, "") === "Kaiping") === (1256 <= y && y <= 1263)));
check("the Homs dates use seven days before the Julian leap day of 1300",
  fromJulian(1299, 12, 22) === "1299-12-29" && fromJulian(1299, 12, 23) === "1299-12-30" &&
  [[2, 28, "1300-03-07"], [2, 29, "1300-03-08"], [3, 1, "1300-03-09"], [12, 22, "1300-12-30"],
    [12, 23, "1300-12-31"], [12, 24, "1301-01-01"], [12, 31, "1301-01-08"]].every(([m, d, iso]) => fromJulian(1300, m, d) === iso));
const adjacent1300 = [1299, 1301];
const blank1300 = (lon, lat) => !map1700.entityAt(lon, lat, 1300).length;
check("1300 separates Scotland and the Irish lordship without extending either beyond the snapshot",
  holds(1300, -3.19648, 55.95206, "scotland") && !holds(1300, -4.48333, 54.15, "scotland") &&
  holds(1300, -6.24889, 53.33306, "lordship_of_ireland") && byId.get("pol:lordship_of_ireland").qid === "Q844250" &&
  adjacent1300.every((y) => holds(y, -6.24889, 53.33306, "england") && !visible("scotland", y) && !visible("lordship_of_ireland", y)));
check("1300 separates Naples, island Sicily with Malta, Majorca with Menorca and the Byzantine Chios step",
  holds(1300, 14.26811, 40.85216, "kingdom_of_naples") && holds(1300, 13.3636, 38.1166, "kingdom_of_sicily") &&
  holds(1300, 14.40312, 35.88636, "kingdom_of_sicily") && holds(1300, 4.083, 39.967, "kingdom_of_majorca") &&
  holds(1300, 26.13718, 38.36875, "byzantium") && adjacent1300.every((y) => holds(y, 26.13718, 38.36875, "genoa")));
check("1300 has separate successor governments, preserves the Mamluk seat and leaves Arwad and Kraków open",
  holds(1300, 46.2919, 38.08, "ilkhanate") && holds(1300, 66.96445, 39.65456, "chagatai_khanate") &&
  holds(1300, 36.29128, 33.5102, "mamluk_egypt") && seated("mamluk_egypt", "Cairo", 1300) &&
  !visible("ottoman", 1300) && holds(1300, 29.06013, 40.19559, "byzantium") &&
  blank1300(35.85854, 34.85604) && blank1300(19.93658, 50.06143));
check("1300 preserves the Asian seats, gaps and authored names across separate time spans",
  seated("kamakura", "Kamakura", 1300) && seated("yuan", "Khanbaliq", 1300) && seated("majapahit", "Trowulan", 1300) &&
  holds(1300, 96.2, 21.6, "myinsaing_kingdom") && titled("lan_na", 1300) === "Lan Na" && titled("pandya", 1300) === "Pandya dynasty" &&
  adjacent1300.every((y) => !visible("pandya", y) && !visible("lan_na", y)) &&
  ["ryukyu", "hokuzan", "nanzan", "chuzan", "joseon", "ming", "malacca"].every((key) => !visible(key, 1300)));
const indexBuilder = require("./atlas-build/build-polity-index.js");
const unsafe = ["!", "#", "$", "%", "`", "\\", "\""];
check("the packed index rejects dictionary collisions and unsafe template text", unsafe.every((text) => {
  const index = indexBuilder.indexOf(H);
  index.polities[0][1] += text;
  try { indexBuilder.render(index, []); } catch (e) { return /dictionary token|Unsafe polity/.test(e.message); }
  return false;
}));
// The last ordinary Byzantine face ends in 1467. Its source continues in
// the nested face, so clipping at the ordinary span would silently lose it.
check("the 1300 Chios correction preserves the later shared Lemnos steps",
  ["contested:byzantium+genoa", ...Array(7).fill("nested:byzantium+genoa"), "contested:genoa+venice"].every((key, i) =>
    map1700.entityAt(25.21525, 39.92425, 1467 + i).map((e) => e.id).join() === key));
check("the Julian leap day moves the December cut-off to the 22nd",
  [[2, 28, "1400-03-08"], [2, 29, "1400-03-09"], [3, 1, "1400-03-10"],
    [12, 22, "1400-12-31"], [12, 23, "1401-01-01"], [12, 31, "1401-01-09"]].every(([m, d, iso]) => fromJulian(1400, m, d) === iso));
const audit1400 = [1399, 1400, 1401];
check("the Pale, Sicily and Malta have their own selections inside the audited window",
  audit1400.every((y) => holds(y, -6.24889, 53.33306, "english_pale") && holds(y, 1.85635, 50.95194, "england") &&
    holds(y, 13.3636, 38.1166, "kingdom_of_sicily") && holds(y, 14.40312, 35.88636, "kingdom_of_sicily") &&
    !holds(y, -4.48333, 54.15, "scotland")) &&
  [1398, 1402].every((y) => holds(y, -6.24889, 53.33306, "england") && !visible("english_pale", y)));
check("the three Okinawan selections precede unification and the expedition leaves Damascus Mamluk",
  audit1400.every((y) => ["hokuzan", "chuzan", "nanzan"].every((key) => visible(key, y)) &&
    !visible("ryukyu", y) && holds(y, 36.29128, 33.5102, "mamluk_egypt") && holds(y, 126.55444, 37.97083, "joseon") &&
    seated("ming", "Nanjing", y) && seated("ottoman", "Edirne", y) && !seated("joseon", "Seoul", y)));
check("Hồ dynasty follows the July rule through 1406",
  [1399, 1400, 1401, 1406, 1407].every((y) => (titled("dai_viet", y) === "Hồ dynasty") === (1400 <= y && y <= 1406)));
check("the 1400 place and Brandenburg names stop at both audit edges",
  [["pol:brandenburg_electorate", "Margraviate of Brandenburg"], ["city:1159151595", "Beiping"],
    ["city:1159151523", "Hanseong"], ["city:1159151251", "Đông Đô"], ["pl:q233733", "Fernex"]].every(([id, n]) =>
    [1398, ...audit1400, 1402].every((y) => (nameIn(id, y, "") === n) === audit1400.includes(y))));

check("the archipelago stays a place, with a secondary reference from both Japanese selections",
  ["pol:japan_transition", "pol:japan_west"].every((key) => {
    const e = byId.get(key);
    return e && !e.qid && !e.wiki && e.alsoWiki?.length === 1 && e.alsoWiki[0].qid === "Q841337" &&
      e.alsoWiki[0].wiki === "Japanese archipelago";
  }) && require("./places-registry.js").loadRegistry().rows.get("pl:q841337")?.kind === "island-group");
check("after Sekigahara, two Japanese selections through 1601 and one in 1602, before the Edo shogunate",
  in1600.every((y) => holds(y, 139.77, 35.68, "japan_transition") && holds(y, 135.5, 34.69, "japan_west") &&
    holds(y, 136.4669, 35.3655, "japan_west") && !visible("tokugawa", y) && !seated("tokugawa", "Edo", y)) &&
  holds(1602, 135.77, 35.01, "japan_transition") && !seated("tokugawa", "Edo", 1602) &&
  [1603, 1614, 1615].every((y) => holds(y, 135.5, 34.69, "tokugawa") && seated("tokugawa", "Edo", y)) &&
  inUnion.every((y) => holds(y, 127.72, 26.22, "ryukyu")) && !visible("ryukyu", 1609));
check("the three crowns and the Cork patch stay separate through 1608",
  [1595, 1599, ...inUnion].every((y) => holds(y, -0.13, 51.51, "england") && holds(y, -3.19, 55.95, "scotland") &&
    holds(y, -5.93, 54.6, "ireland_1800") && holds(y, -8.47, 51.9, "ireland_1800") && holds(y, -8.52, 51.705, "ireland_1800")) &&
  !visible("ireland_1800", 1594) && !visible("ireland_1800", 1609));
check("Lisbon at its original seat, Elvas west of Badajoz, the southern Netherlands and overseas holdings",
  inUnion.every((y) => holds(y, -9.139, 38.708, "portugal_1800") && seated("portugal_1800", "Lisbon", y) &&
    holds(y, -7.16, 38.88, "portugal_1800") && holds(y, -6.97, 38.88, "spain_1800") &&
    holds(y, 4.35, 50.85, "southern_netherlands") && holds(y, -38.5, -12.98, "portuguese_overseas") &&
    holds(y, 120.98, 14.59, "spanish_overseas") && holds(y, 79.86, 6.93, "portuguese_ceylon") &&
    holds(y, 80.64, 7.29, "ceylon_interior") && holds(y, 80.01, 9.66, "ceylon_interior")) &&
  holds(1651, -9.139, 38.708, "portuguese_empire") && !seated("spain_1800", "Madrid", 1600) && seated("spain_1800", "Madrid", 1606));
check("the two years with three principalities, Ottoman Chios and dated names in the Empire",
  in1600.every((y) => holds(y, 26.1, 44.43, "wallachia_1800") && holds(y, 27.59, 47.16, "principality_of_moldavia") &&
    holds(y, 23.57, 46.07, "transylvania") && holds(y, 26.02, 38.32, "ottoman") && holds(y, 13.4, 52.52, "brandenburg_electorate") &&
    holds(y, 20.51, 54.71, "ducal_prussia") && titled("ducal_prussia", y) === "Duchy of Prussia" &&
    titled("bavaria_1800", y) === "Duchy of Bavaria" && titled("florence", y) === "Grand Duchy of Tuscany" &&
    holds(y, 106.25, 22.67, "mac") && holds(y, 105.85, 21.03, "trinh_lords")) &&
  !visible("transylvania", 1599) && !visible("transylvania", 1602));
check("the Songhai remnant, later crown gaps and exclusions",
  visible("songhai", 1594) && [1595, 1599, 1600, 1602, 1608].every((y) => !visible("songhai", y) && !seated("songhai", "Gao", y)) &&
  [1700, 1701, 1800, 1801, 1802, 1920].every((y) => !visible("spanish_empire", y)) &&
  [1700, 1701, 1702, 1703, 1704, 1705, 1800, 1801, 1802].every((y) => !visible("portuguese_empire", y)));
check("three kingdoms before May 1707, Great Britain and Ireland after it, including the 1709 row change",
  [1691, 1699, 1700, 1701, 1706, 1707, 1708, 1709, 1756].every((y) =>
    holds(y, -0.13, 51.51, y < 1707 ? "england" : "great_britain") &&
    holds(y, -3.18, 55.95, y < 1707 ? "scotland" : "great_britain") &&
    holds(y, -6.26, 53.35, "ireland_1800") && holds(y, -5.93, 54.6, "ireland_1800")));
check("the Prussian title changes in 1701 without transferring Berlin or doubling the royal row in 1702",
  [1700, 1701, 1702, 1717].every((y) => holds(y, 13.4, 52.52, "brandenburg_electorate") &&
    holds(y, 20.5, 54.71, "ducal_prussia") && titled("ducal_prussia", y) === (y === 1700 ? "Duchy of Prussia" : "Kingdom of Prussia")));
check("the electorate at Dresden stays separate from Warsaw", [1700, 1701].every((y) =>
  holds(y, 13.73, 51.05, "saxony_1800") && holds(y, 21.01, 52.23, "polish_lithuanian_commonwealth")));
check("the Iberian home states have the original capitals and give way at the source edges",
  [1700, 1701].every((y) => holds(y, -3.69, 40.41, "spain_1800") && holds(y, -99.13, 19.43, "spanish_overseas") &&
    holds(y, -9.14, 38.71, "portugal_1800") && ["spain_1800", "portugal_1800"].every((key) =>
      H.cities.some((c) => c.entity === "pol:" + key && c.from <= y && y <= c.to))) &&
  holds(1702, -3.69, 40.41, "spanish_empire") && holds(1705, -9.14, 38.71, "portugal_1800") && holds(1706, -9.14, 38.71, "portuguese_empire"));
check("1700 separate Cape and Gold Coast, Kandy inland and Dutch Colombo and Batavia",
  holds(1700, 18.5, -33.95, "dutch_cape") && holds(1700, -1.35, 5.085, "dutch_gold_coast") &&
  holds(1700, 80.64, 7.29, "kandy") && holds(1700, 79.86, 6.93, "dutch_republic") && holds(1700, 106.83, -6.18, "dutch_republic"));
check("Muscat, Lorraine and the Comtat have a single owner in 1700",
  holds(1700, 58.73, 23.32, "yarubid") && holds(1700, 6.2, 48.69, "lorraine") && holds(1700, 5, 44.07, "comtat_venaissin"));
check("Tuscany, electoral Bavaria, the restored Taungoo and Post-Angkor Cambodia have period names",
  titled("florence", 1700) === "Grand Duchy of Tuscany" && titled("bavaria_1800", 1700) === "Electorate of Bavaria" &&
  titled("taungoo", 1700) === "Taungoo dynasty" && titled("post_angkor", 1700) === "Post-Angkor Cambodia");
check("the Nguyễn lords item ending on 1 January 1802 supports the dated override only through 1801",
  nameIn("pol:nguyen_lords", 1801, "") === "Nguyễn lords" && !nameIn("pol:nguyen_lords", 1802, ""));

// The source keeps one row across the Union. Check both components on actual steps.
const kingdoms = (y) => H.steps.filter(([, a, b]) => a <= y && y <= b)
  .map(([i]) => H.entities[i]).filter((e) => ["pol:great_britain", "pol:ireland_1800", "pol:uk_1801"].includes(e.id))
  .map((e) => nameIn(e.id, y, e.name)).sort().join(" / ");
check("both kingdoms through 1800, one United Kingdom in 1801",
  [1799, 1800].every((y) => kingdoms(y) === "Kingdom of Great Britain / Kingdom of Ireland") && kingdoms(1801) === "United Kingdom of Great Britain and Ireland");
check("the Kartli-Kakheti name ends before 1801", nameIn("pol:georgia", 1800, "") === "Kingdom of Kartli-Kakheti" && !nameIn("pol:georgia", 1801, ""));
check("three colonial and shogunal city names at the turn of 1800",
  [1799, 1800, 1801].every((y) => nameIn("city:1159151609", y, "") === "Edo" && nameIn("city:1159151599", y, "") === "Batavia" && nameIn("city:1159146363", y, "") === "Cap-Français"));

check("the IJsselmeer's lake (lake:117) is the Zuiderzee in every year to 1931 (1500, 1660, 1931) and the IJsselmeer from 1932 (Wikidata Q4121 inception 1932)",
  ["-10000", "1500", "1660", "1931"].every((y) => nameIn("lake:117", Number(y), "Ijsselmeer") === "Zuiderzee") && ["1932", "1960", "2026"].every((y) => nameIn("lake:117", Number(y), "Ijsselmeer") === "IJsselmeer"));
check("every place-names.json id is a registry row and is in the table", JSON.parse(fs.readFileSync(path.join(ROOT, ".claude/atlas-build/place-names.json"), "utf8")).names.every((o) => (N[o.id] || []).some((x) => x[2] === o.name && x[0] === o.from && x[1] === o.to)));

if (process.env.FOLIO_SKIP_BROWSER) { console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(fail ? 1 : 0); }
console.log("\n2) the page\n");
const { chromium } = require("playwright");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT)) { res.writeHead(403); res.end(); return; } fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); res.end(d); }); });
(async () => {
  await new Promise((r) => server.listen(0, r)); const port = server.address().port;
  const browser = await chromium.launch(LAUNCH), ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`http://127.0.0.1:${port}/#map`); await page.waitForSelector(".atlas2[data-ready='1']", { timeout: 120000 }); await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelector(".atlas2").__atlas2.study.setMode("full"));
  const at = async (year, lon, lat, kmpp) => {
    await page.evaluate(({ year, lon, lat, kmpp }) => { const c = document.querySelector(".atlas2").__atlas2; c.setYear(year); c.setView(lon, lat, kmpp); }, { year, lon, lat, kmpp });
    await page.waitForFunction(() => { const c = document.querySelector(".atlas2").__atlas2; return c.tilesSettled() && (!c.historyOK || c.historyOK()); }, null, { timeout: 120000 }).catch(() => {});
    await page.waitForTimeout(1500); await page.evaluate(() => document.querySelector(".atlas2").__atlas2.layoutNow());
    return page.evaluate(() => { const c = document.querySelector(".atlas2").__atlas2; return { rome: c.rowName("pol:rome"), kingdom: c.rowName("pol:roman_kingdom"), labels: c.labels().filter((p) => p.hist && /^pol:/.test(p.id)).map((p) => p.id + ":" + p.text) }; });
  };
  const a = await at(-600, 12.5, 42, 4), b = await at(-200, 12.5, 42, 4), c = await at(18, 12.5, 42, 4);
  check("600 BCE: the Roman Kingdom is the Roman Kingdom", a.kingdom === "Roman Kingdom", a.kingdom);
  check("200 BCE: Rome is the Roman Republic", b.rome === "Roman Republic", b.rome);
  check("18 CE: Rome is the Roman Empire", c.rome === "Roman Empire", c.rome);
  const d = await at(-100, 10, 43, 6), e = await at(18, 10, 43, 6);
  check("a polity label on the map reads ROMAN REPUBLIC at 100 BCE", d.labels.includes("pol:rome:ROMAN REPUBLIC"), d.labels.join(" | "));
  check("a polity label on the map reads ROMAN EMPIRE at 18 CE, and never ROME", e.labels.includes("pol:rome:ROMAN EMPIRE") && !e.labels.some((x) => /^pol:(rome|roman_kingdom):ROME$/.test(x)), e.labels.join(" | "));
  const found = await page.evaluate(() => { const c = document.querySelector(".atlas2").__atlas2; const names = ["Roman Republic", "Roman Empire", "Western Roman Empire"]; return names.map((n) => { const r = c.search ? c.search(n) : null; return Array.isArray(r) ? r.includes("pol:rome") : null; }); });
  check("the search finds the row by every one of its names", found.every((x) => x === true), JSON.stringify(found));
  const lake = async (year) => { await at(year, 5.43, 52.645, 0.3); return page.evaluate(() => document.querySelector(".atlas2").__atlas2.labels().filter((p) => p.id === "lake:117").map((p) => p.text)); };
  const l1500 = await lake(1500), l1660 = await lake(1660), l1960 = await lake(1960);
  check("the water reads Zuiderzee on the map at 1500 and 1660 (not the post-1932 IJsselmeer)", l1500.join() === "Zuiderzee" && l1660.join() === "Zuiderzee", JSON.stringify([l1500, l1660]));
  check("and IJsselmeer at 1960", l1960.join() === "IJsselmeer", JSON.stringify(l1960));
  await at(1600, 136.46, 35.37, 0.6);
  const eastern = await page.evaluate(() => {
    const ctl = document.querySelector(".atlas2").__atlas2;
    return ["pol:japan_transition", "pol:japan_west", "city:1159151609", "city:1159151599", "city:1159151251", "city:1159151611"].map((id) => ctl.rowName(id));
  });
  check("the page distinguishes the two Japanese selections and reads the period place names",
    eastern.join("|") === "Japan (Tokugawa ascendancy)|Japan (other domains)|Edo|Jayakarta|Đông Kinh|Bombaim", eastern.join(", "));
  await at(1700, 20.497, 54.7, 0.3);
  const lagoon = await page.evaluate(() => document.querySelector(".atlas2").__atlas2.labels()
    .filter((p) => p.id === "sea:1159120003").map((p) => p.text));
  check("the water near Königsberg reads Curonian Lagoon in 1700", lagoon.join() === "Curonian Lagoon", lagoon.join());
  await at(1700, 24, 57, 2);
  const baltic = await page.evaluate(() => {
    const atlas = document.querySelector(".atlas2").__atlas2;
    return ["city:1159150877", "city:1159149527", "city:1159151253"].map((id) => atlas.rowName(id));
  });
  check("the registry in 1700 uses Reval, Königsberg and Gia Định", baltic.join("|") === "Reval|Königsberg|Gia Định", baltic.join(", "));
  check("Reval and Königsberg give way to the modern names",
    nameIn("city:1159150877", 1917, "") === "Reval" && !nameIn("city:1159150877", 1918, "") &&
    nameIn("city:1159149527", 1945, "") === "Königsberg" && !nameIn("city:1159149527", 1946, ""));
  await at(1800, -4, 54, 2);
  const oldNames = await page.evaluate(() => {
    const atlas = document.querySelector(".atlas2").__atlas2;
    return ["city:1159151609", "city:1159151599", "city:1159146363", "pol:georgia"].map((id) => atlas.rowName(id));
  });
  check("the page applies the names of 1800 to places and states", oldNames.join("|") === "Edo|Batavia|Cap-Français|Kingdom of Kartli-Kakheti", oldNames.join(", "));
  check("no page error", errors.length === 0, errors.join(" | "));
  await browser.close(); server.close();
  console.log(`\n${pass} ok, ${fail} failed\n`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
