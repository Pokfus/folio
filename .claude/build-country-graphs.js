#!/usr/bin/env node
/*
  build-country-graphs.js — the figures behind a country card's Graphs section (2026-12-10, on request:
  "for every geography collection card that is about a country, add a Graphs section right above the
  Sources section, with as many as possible of the following graphs (depending on which ones you can find
  data for): a climate chart, population pyramid, pie chart of religious demographics, pie chart of ethnic
  demographics").

    node .claude/build-country-graphs.js --fetch      download the inputs into the cache (needs the network,
                                                       NODE_USE_ENV_PROXY=1 in a cloud session)
    node .claude/build-country-graphs.js              build country-graphs.js from the cache, offline
    node .claude/build-country-graphs.js --check      exit 1 when country-graphs.js is not what the cache builds
                                                       (offline; skipped with a note when the cache is absent)

  WHICH CARDS. A World Geography map card whose map is the country itself (layer `world`, no `dot`) and
  whose heavy `places` names one present-day country `adm0:<iso3>`. Keyed by CARD ID, so the app needs
  nothing but the card it is drawing.

  THE FOUR SOURCES, each a published table read as it stands, never smoothed or filled:
   · CLIMATE — World Bank Climate Change Knowledge Portal, ERA5 0.25° reanalysis, monthly climatology
     1991–2020, mean near-surface air temperature (tas, °C) and precipitation (pr, mm) averaged over the
     country. CC BY 4.0. One request per country (cckpapi.worldbank.org).
   · POPULATION PYRAMID — UN World Population Prospects 2024, population by 5-year age group and sex,
     Medium variant, the year 2024 (an estimate, not a projection, in the 2024 revision). CC BY 3.0 IGO.
   · RELIGION and ETHNIC GROUPS — The World Factbook (CIA), public domain, the fields "Religions" and
     "Ethnic groups", read from the factbook.json mirror (one JSON per country, keyed by the Factbook's own
     code, which is FIPS 10-4: the ISO → FIPS table comes from Wikidata, P298 → P901). A field is used ONLY
     when it states percentages for at least two groups that sum to between 80 and 105%; a field that lists
     groups without figures ("Celtic and Latin with Teutonic … minorities") draws no chart. Groups after the
     seventh fold into "Other" (a pie of twenty slivers teaches nothing), and "other" / "unspecified" / "none"
     keep their own slices, labelled as the Factbook labels them.
  A country missing from a source simply has no chart of that kind; nothing is estimated.

  Cache: $FOLIO_CG_CACHE or <os tmp>/folio-country-graphs (outside the repo; never committed).
  Output: country-graphs.js (lazy bundle `countryGraphs`, app.js `cardGraphsHTML`). Not part of the site.
*/
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), zlib = require("zlib");
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "country-graphs.js");
const CACHE = process.env.FOLIO_CG_CACHE || path.join(os.tmpdir(), "folio-country-graphs");
const ARGS = process.argv.slice(2);
const WPP_URL = "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_PopulationByAge5GroupSex_Medium.csv.gz";
const CCKP = (iso) => "https://cckpapi.worldbank.org/cckp/v1/era5-x0.25_climatology_tas,pr_climatology_monthly_1991-2020_mean_historical_era5_x0.25_mean/" + iso + "?_format=json";
const FB_REGIONS = ["europe", "africa", "east-n-southeast-asia", "south-asia", "central-asia", "middle-east", "north-america", "central-america-n-caribbean", "south-america", "australia-oceania", "antarctica"];
const FB = (region, gec) => "https://raw.githubusercontent.com/factbook/factbook.json/master/" + region + "/" + gec.toLowerCase() + ".json";
const WD_SPARQL = "https://query.wikidata.org/sparql";
const PYR_YEAR = 2024;

function cards() {
  const L = require("./card-io.js").loadCards(); const cs = L.cards || L;
  const out = [];
  for (const c of cs) {
    if (!/^gw-\d+$/.test(c.id) || !c.map || c.map.layer !== "world" || c.map.dot) continue;
    const adm = (c.places || []).filter((p) => /^adm0:[a-z]{3}$/.test(p));
    if (adm.length !== 1) continue;
    out.push({ id: c.id, name: c.answer, iso: adm[0].slice(5).toUpperCase() });
  }
  return out;
}
const cpath = (n) => path.join(CACHE, n);
async function get(url, opts) {
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(url, Object.assign({ headers: { "User-Agent": "folio-build/1.0 (offline data generator)" } }, opts || {}));
      if (r.status === 404) return null;
      if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 3000 * (i + 1))); continue; }
      if (!r.ok) throw new Error(url + " → " + r.status);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) { if (i === 4) throw e; await new Promise((s) => setTimeout(s, 2000 * (i + 1))); }
  }
  return null;
}

async function fetchAll() {
  fs.mkdirSync(CACHE, { recursive: true });
  const list = cards();
  if (!fs.existsSync(cpath("wpp.csv.gz"))) { console.log("WPP 2024 …"); fs.writeFileSync(cpath("wpp.csv.gz"), await get(WPP_URL)); }
  if (!fs.existsSync(cpath("iso2fips.json"))) {
    const q = "SELECT ?iso ?fips WHERE { ?c wdt:P298 ?iso . ?c wdt:P901 ?fips . }";
    const b = await get(WD_SPARQL + "?query=" + encodeURIComponent(q), { headers: { Accept: "application/sparql-results+json", "User-Agent": "folio-build/1.0" } });
    const m = {}; for (const r of JSON.parse(b).results.bindings) if (!m[r.iso.value]) m[r.iso.value] = r.fips.value;
    fs.writeFileSync(cpath("iso2fips.json"), JSON.stringify(m));
  }
  const fips = JSON.parse(fs.readFileSync(cpath("iso2fips.json"), "utf8"));
  fs.mkdirSync(cpath("cckp"), { recursive: true }); fs.mkdirSync(cpath("fb"), { recursive: true });
  let n = 0;
  for (const c of list) {
    const cf = cpath("cckp/" + c.iso + ".json");
    if (!fs.existsSync(cf)) { const b = await get(CCKP(c.iso)); fs.writeFileSync(cf, b ? b : "null"); n++; }
    const g = fips[c.iso]; const ff = cpath("fb/" + c.iso + ".json");
    if (g && !fs.existsSync(ff)) {
      let got = null;
      for (const r of FB_REGIONS) { const b = await get(FB(r, g)); if (b) { got = b; break; } }
      fs.writeFileSync(ff, got ? got : "null"); n++;
    }
  }
  console.log("fetched " + n + " file(s) into " + CACHE);
}

/* ---- parsing ---- */
function readWpp() {
  const txt = zlib.gunzipSync(fs.readFileSync(cpath("wpp.csv.gz"))).toString("utf8");
  const lines = txt.split(/\r?\n/); const head = lines[0].replace(/^﻿/, "").split(",");
  const I = (k) => head.indexOf(k);
  const iIso = I("ISO3_code"), iT = I("Time"), iA = I("AgeGrp"), iS = I("AgeGrpStart"), iM = I("PopMale"), iF = I("PopFemale");
  const by = {};
  for (let i = 1; i < lines.length; i++) {
    const L = lines[i]; if (!L) continue;
    const f = L.split(","); // Location names with commas are quoted; the fields read here precede and follow them consistently only when unquoted — guard below
    if (f.length !== head.length) continue;
    if (+f[iT] !== PYR_YEAR || !f[iIso]) continue;
    (by[f[iIso]] = by[f[iIso]] || []).push([+f[iS], f[iA], +f[iM], +f[iF]]);
  }
  // a quoted Location splits into extra fields: re-read those lines with a proper split
  for (let i = 1; i < lines.length; i++) {
    const L = lines[i]; if (!L || L.indexOf('"') < 0) continue;
    const f = []; let cur = "", q = false;
    for (const ch of L) { if (ch === '"') q = !q; else if (ch === "," && !q) { f.push(cur); cur = ""; } else cur += ch; }
    f.push(cur);
    if (+f[iT] !== PYR_YEAR || !f[iIso]) continue;
    (by[f[iIso]] = by[f[iIso]] || []).push([+f[iS], f[iA], +f[iM], +f[iF]]);
  }
  for (const k in by) by[k].sort((a, b) => a[0] - b[0]);
  return by;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function parseShares(text) {
  if (!text) return null;
  const t = String(text).replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ");
  const yr = (t.match(/\((\d{4})(?:\s*est\.?)?\)/) || [])[1] || null;
  // split at commas and semicolons outside parentheses
  const items = []; let cur = "", d = 0;
  for (const ch of t) { if (ch === "(") d++; if (ch === ")") d = Math.max(0, d - 1); if ((ch === "," || ch === ";") && !d) { items.push(cur); cur = ""; } else cur += ch; }
  items.push(cur);
  const parts = [];
  for (let it of items) {
    // the qualifiers in brackets ("Muslim (official; predominantly Sunni) 99%") are dropped from the label
    it = it.replace(/\([^()]*\)/g, " ").replace(/\s+/g, " ").trim().replace(/^(and|or)\s+/i, "");
    const m = it.match(/^(.*?)\s+(<\s*|less than\s+)?(\d+(?:\.\d+)?)%$/i);
    if (!m) continue;   // a range ("95-98%") or a figure-less group is not read
    const label = m[1].replace(/[:\-–]+$/, "").trim();
    if (!label || label.length > 60 || /[\d%]|^including\b/i.test(label)) continue;
    // "<1%" is drawn as half of its bound and labelled as the Factbook states it
    parts.push(m[2] ? [cap(label), +m[3] / 2, "<" + m[3]] : [cap(label), +m[3]]);
  }
  if (parts.length < 2) return null;
  const sum = parts.reduce((a, p) => a + p[1], 0);
  if (sum < 80 || sum > 105) return null;
  // largest first, the residual categories last; fold past seven named groups into Other
  const resid = (l) => /^(other(\b(?! [a-z])| and | or )|other\/|unspecified|none|no religion|unknown|not stated|no ethnic)/i.test(l);
  const named = parts.filter((p) => !resid(p[0])).sort((a, b) => b[1] - a[1]);
  if (!named.length) return null;
  const rest = parts.filter((p) => resid(p[0]));
  // at most eight slices in all (the chart palette's eight hues): the smallest named groups fold into "Other"
  const other = rest.find((p) => /^other$/i.test(p[0]));
  let nKeep = Math.min(named.length, 8 - rest.length);
  if (nKeep < named.length && !other) nKeep--;
  nKeep = Math.max(1, nKeep);
  let keep = named.slice(0, nKeep), extra = named.slice(nKeep).reduce((a, p) => a + p[1], 0);
  if (extra) { if (other) other[1] = +(other[1] + extra).toFixed(1); else rest.unshift(["Other", +extra.toFixed(1)]); }
  return { year: yr ? +yr : null, parts: keep.concat(rest).map((p) => p[2] ? [p[0], +(+p[1]).toFixed(2), p[2]] : [p[0], +(+p[1]).toFixed(1)]) };
}

function build() {
  if (!fs.existsSync(cpath("wpp.csv.gz"))) return null;
  const list = cards(); const wpp = readWpp();
  const out = {};
  const tally = { climate: 0, pyramid: 0, religion: 0, ethnic: 0 };
  for (const c of list) {
    const g = {};
    const cf = cpath("cckp/" + c.iso + ".json");
    if (fs.existsSync(cf)) {
      const j = JSON.parse(fs.readFileSync(cf, "utf8"));
      const d = j && j.data; const t = d && d.tas && d.tas[c.iso], p = d && d.pr && d.pr[c.iso];
      if (t && p) {
        const tm = Object.keys(t).sort().map((k) => t[k]), pm = Object.keys(p).sort().map((k) => p[k]);
        if (tm.length === 12 && pm.length === 12 && tm.every((v) => typeof v === "number") && pm.every((v) => typeof v === "number")) {
          g.c = { t: tm.map((v) => Math.round(v * 10) / 10), p: pm.map((v) => Math.round(v)) }; tally.climate++;
        }
      }
    }
    const rows = wpp[c.iso];
    if (rows && rows.length >= 20) {
      // thousands, to one decimal (a microstate's groups are tens of people)
      g.p = { y: PYR_YEAR, a: rows.map((r) => r[1]), m: rows.map((r) => Math.round(r[2] * 10) / 10), f: rows.map((r) => Math.round(r[3] * 10) / 10) }; tally.pyramid++;
    }
    const ff = cpath("fb/" + c.iso + ".json");
    if (fs.existsSync(ff)) {
      const j = JSON.parse(fs.readFileSync(ff, "utf8"));
      const ps = j && j["People and Society"];
      if (ps) {
        const rel = parseShares(ps.Religions && ps.Religions.text);
        if (rel) { g.r = rel; tally.religion++; }
        const eth = parseShares(ps["Ethnic groups"] && ps["Ethnic groups"].text);
        if (eth) { g.e = eth; tally.ethnic++; }
      }
    }
    if (Object.keys(g).length) out[c.id] = g;
  }
  return { out, tally, n: list.length };
}

function serialise(res) {
  const sources = [
    { id: "cckp-era5", name: "World Bank Climate Change Knowledge Portal — ERA5 0.25° monthly climatology, 1991–2020 (temperature and precipitation by country)", url: "https://climateknowledgeportal.worldbank.org/", licence: "CC BY 4.0" },
    { id: "un-wpp-2024", name: "United Nations, Department of Economic and Social Affairs, Population Division, World Population Prospects 2024 — population by 5-year age group and sex", url: "https://population.un.org/wpp/", licence: "CC BY 3.0 IGO" },
    { id: "cia-factbook", name: "Central Intelligence Agency, The World Factbook — Religions and Ethnic groups (via the factbook.json mirror)", url: "https://github.com/factbook/factbook.json", licence: "PD" }
  ];
  const body = Object.keys(res.out).sort((a, b) => { const x = +a.slice(3), y = +b.slice(3); return x - y; })
    .map((k) => JSON.stringify(k) + ":" + JSON.stringify(res.out[k])).join(",\n");
  return "/* sources: " + JSON.stringify(sources) + " */\n" +
    "/* country-graphs.js — GENERATED by .claude/build-country-graphs.js (" + res.n + " country cards: climate " + res.tally.climate + ", pyramid " + res.tally.pyramid +
    ", religion " + res.tally.religion + ", ethnic groups " + res.tally.ethnic + "). Do not edit. Lazy bundle `countryGraphs`, read by cardGraphsHTML in app.js.\n" +
    "   Per card: c = climate {t: 12 monthly mean temperatures °C, p: 12 monthly precipitation totals mm}; p = pyramid {y: year, a: age groups, m / f: thousands};\n" +
    "   r / e = religion / ethnic groups {year, parts: [[label, %], …]}. */\n" +
    "window.COUNTRY_GRAPHS = {\n" + body + "\n};\n";
}

(async () => {
  if (ARGS.includes("--fetch")) { await fetchAll(); }
  const res = build();
  if (!res) { console.log("build-country-graphs: no cache at " + CACHE + " — run with --fetch first" + (ARGS.includes("--check") ? " (check skipped)" : "")); process.exit(0); }
  const txt = serialise(res);
  if (ARGS.includes("--check")) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
    if (cur !== txt) { console.error("build-country-graphs --check: country-graphs.js is not what the cache builds — rerun the build"); process.exit(1); }
    console.log("build-country-graphs --check ok"); return;
  }
  fs.writeFileSync(OUT, txt);
  console.log("wrote country-graphs.js: " + Object.keys(res.out).length + " of " + res.n + " country cards; " + JSON.stringify(res.tally) + "; " + (txt.length / 1024).toFixed(1) + " KB");
})();
