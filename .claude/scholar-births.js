#!/usr/bin/env node
/* scholar-births.js — the birth years scholar-names.js needs, looked up once and cached.
 *
 *     NODE_USE_ENV_PROXY=1 node .claude/scholar-births.js          fill .claude/scholar-births.json
 *
 * WHY. The rule "never name a modern scholar in a background" means one BORN AFTER 1800 (2026-12-05, on
 * request: Linnaeus, born 1707, may be named). A source citation carries its author's name and the year of
 * the cited printing, not a birth year, so this asks Wikidata's query service for every author name that
 * scholar-names.js reads off a source, and keeps the answer in `.claude/scholar-births.json`
 * ({ "<full name as cited>": <birth year> | null }), which the checker reads offline.
 *
 * A NAME IS AMBIGUOUS (an exact-label search for "Carl Linnaeus" also returns a man born in 1977), so a
 * Wikidata human is accepted only if born 15 to 95 years before the cited printing; of several, the one
 * nearest 45 years before it. No acceptable match is cached as null, and the checker then falls back to the
 * printing's year (a work printed before 1830 is taken to be by someone born before 1800).
 *
 * Only an author whose surname the card's background contains, and not already in the cache, is asked for; delete the file to ask again. Batches of 40 names a
 * query, a pause between. Zero dependencies (global fetch; needs NODE_USE_ENV_PROXY=1 in a cloud session).
 */
"use strict";
const fs = require("fs"), path = require("path");
const CACHE = path.join(__dirname, "scholar-births.json");
const { sourceAuthors, IN_SCOPE } = require("./scholar-names.js");

async function main() {
  const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {};
  const { cards } = require("./card-io.js").loadCards();
  const want = new Map();   // full name -> printing years seen
  for (const c of cards) {
    const p = (/^([a-z0-9]+)-/.exec(c.id) || [])[1];
    if (!IN_SCOPE.has(p)) continue;
    const text = String(c.abstract || "").replace(/<[^>]+>/g, " ");
    for (const src of c.sources || []) for (const a of sourceAuthors(src)) {
      if (a.full in cache || !text.includes(a.surname)) continue;   // only an author the background names
      if (!want.has(a.full)) want.set(a.full, []);
      if (a.year) want.get(a.full).push(a.year);
    }
  }
  const names = [...want.keys()];
  console.log(names.length + " name(s) to look up");
  for (let i = 0; i < names.length; i += 40) {
    const batch = names.slice(i, i + 40);
    const values = batch.map((n) => JSON.stringify(n) + "@en").join(" ");
    const q = `SELECT ?name ?b WHERE { VALUES ?name { ${values} } ?p rdfs:label|skos:altLabel ?name; wdt:P31 wd:Q5; wdt:P569 ?b }`;
    let rows = [];
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const r = await fetch("https://query.wikidata.org/sparql?query=" + encodeURIComponent(q), { headers: { Accept: "application/sparql-results+json", "User-Agent": "folio-content-check/1.0" } });
        if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 5000 * (attempt + 1))); continue; }
        rows = (await r.json()).results.bindings; break;
      } catch (e) { await new Promise((s) => setTimeout(s, 3000)); }
    }
    const births = {};
    for (const row of rows) {
      const y = parseInt(String(row.b.value).replace(/^(-?\d+).*/, "$1"), 10);
      (births[row.name.value] = births[row.name.value] || []).push(y);
    }
    for (const n of batch) {
      const pubs = want.get(n), pub = pubs.length ? Math.min(...pubs) : null;
      const ok = (births[n] || []).filter((y) => pub === null ? false : y <= pub - 15 && y >= pub - 95);
      cache[n] = ok.length ? ok.sort((a, b) => Math.abs(pub - 45 - a) - Math.abs(pub - 45 - b))[0] : null;
    }
    const sorted = {}; for (const k of Object.keys(cache).sort()) sorted[k] = cache[k];
    fs.writeFileSync(CACHE, JSON.stringify(sorted, null, 0).replace(/,"/g, ',\n"') + "\n");
    process.stdout.write(".");
    await new Promise((s) => setTimeout(s, 800));
  }
  const known = Object.values(cache).filter((v) => v !== null).length;
  console.log("\n" + Object.keys(cache).length + " cached, " + known + " with a birth year");
}
main();
