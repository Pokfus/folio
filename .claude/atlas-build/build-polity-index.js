#!/usr/bin/env node
/* build-polity-index.js — the polities' names and the years each is on the map: atlas/data/polity-index.js
   (Atlas v2 Phase 3c, task 3; docs/atlas-v2-design.md §7 "Phase 3c — as built").

     node .claude/atlas-build/build-polity-index.js [--install] [--dry] [--check]

   WHY. The Atlas's search box finds a place whatever year the rail shows — the Roman Republic, Sumer, Karakorum — and says so, with a
   button to the nearest year it IS on the map, when the rail is somewhere else. The names and the years are in history.bin (4.7 MB, fetched
   on the rail's first touch); a keystroke in the search box must not cost that, so this file carries just what the search needs:

       window.ATLAS_POLITY_INDEX = { format: 1, digest, counts,
         polities: [ [id, name, [other names…], spanFrom, spanTo, [[from, to], …] mapped-year ranges, qid], … ],
         capitals: [ [entityId, name, lon, lat, from, to], … ] }

   A polity's RANGES are its steps (history.bin `steps`) with consecutive and overlapping ones joined — a gap between two ranges is a
   real gap in the map (Cliopatria has none for that polity in those years), so the search may offer the next range's first year and
   never a year between. Nothing is typed: a pure function of history.bin's header, byte-identical on every run. Kinds `polity`, `people` and `culture`
   (the contested and nested entities are not places a reader looks for by name; a people's or a culture's row carries its kind as an eighth element).

   SOURCES. The first line is the `sources` header every generated file under atlas/data/ carries: Cliopatria (the names and years) and
   Wikidata (the capitals), copied from history.bin's own header.

   --check  regenerate in memory and compare with the committed file; exit 1 when it lags history.bin. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const HERE = __dirname, ROOT = path.join(HERE, "..", "..");
const TARGET = path.join(ROOT, "atlas", "data", "polity-index.js");
const HISTORY = path.join(ROOT, "atlas", "data", "history.bin");
const USED = ["cliopatria", "wikidata-capitals"];

/* pure: the index from a history header */
function indexOf(H) {
  const byEnt = new Map();
  for (const st of H.steps || []) { let l = byEnt.get(st[0]); if (!l) byEnt.set(st[0], l = []); l.push([st[1], st[2]]); }
  const rangesOf = (i) => {
    const l = (byEnt.get(i) || []).slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), out = [];
    for (const s of l) { const last = out[out.length - 1]; if (last && s[0] <= last[1] + 1) last[1] = Math.max(last[1], s[1]); else out.push([s[0], s[1]]); }
    return out;
  };
  const polities = [];
  (H.entities || []).forEach((e, i) => {
    if (e.kind !== "polity" && e.kind !== "people" && e.kind !== "culture" && e.kind !== "extent") return;   // 2c: a people or a culture is found by name too (element 7 says which)
    const ranges = rangesOf(i);
    const row = [e.id, e.name, (e.sourceNames || []).filter((n) => n !== e.name), e.span ? e.span[0] : ranges.length ? ranges[0][0] : 0, e.span ? e.span[1] : ranges.length ? ranges[ranges.length - 1][1] : 0, ranges, e.qid || ""];
    if (e.kind !== "polity") row.push(e.kind);
    polities.push(row);
  });
  polities.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const have = new Set(polities.map((p) => p[0]));
  const capitals = (H.cities || []).filter((c) => have.has(c.entity)).map((c) => [c.entity, c.name, c.lon, c.lat, c.from, c.to]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[4] - b[4] || (a[1] < b[1] ? -1 : 1)));
  const digest = crypto.createHash("sha256").update(JSON.stringify([polities, capitals])).digest("hex").slice(0, 16);
  return { format: 1, digest, counts: { polities: polities.length, ranges: polities.reduce((s, p) => s + p[5].length, 0), capitals: capitals.length }, polities, capitals };
}
function render(ix, sources) {
  // Only abbreviate exact round trips. Readers and the digest use the expanded rows.
  const index = new Map(ix.polities.map((p, i) => [p[0], i]));
  const polities = ix.polities.map((r) => {
    const row = r.slice();
    if (!r[0].startsWith("pol:")) throw new Error("Unexpected polity ID " + r[0]);
    row[0] = r[0].slice(4);
    if (row[0] === r[1].toLowerCase().replace(/ /g, "_")) row[0] = 0;
    if (r[5].length === 1 && r[5][0][0] === r[3] && r[5][0][1] === r[4]) row[5] = 0;
    if (/^Q[1-9]\d*$/.test(r[6]) && "Q" + Number(r[6].slice(1)) === r[6]) row[6] = Number(r[6].slice(1));
    // Keep an optional source alias (or alias array) only where it exists.
    const extra = [];
    if (row[0]) extra.push(row[0]);
    if (row[2].length) extra.push(row[2].length === 1 ? row[2][0] : row[2]);
    const bits = (row[0] ? 1 : 0) | (row[2].length ? 2 : 0) | (row[5] ? 4 : 0) | (row.length > 7 ? 8 : 0);
    if (row[5]) extra.push(row[5]);
    if (row.length > 7) extra.push(row[7]);
    return [row[1], row[3], row[4], row[6], bits, ...extra];
  });
  const capitals = ix.capitals.map(([id, ...fields]) => [index.get(id), ...fields]);
  // The study bundle has a strict 60 kB budget. Use a short dictionary on
  // the JSON payload only. No tokens in the original or template escapes.
  const dict = [["!", "],["], ["#", "Kingdom of "], ["$", '",1'], ["%", " of "]];
  // Secondary fragments can contain earlier tokens. Undo them in reverse
  // order before expanding the four independent primary substitutions.
  const extra = [["&", ",1"], ["*", ',"'], ["+", '!"'], ["/", "an"], [";", "00&"], ["=", " Empire"], ["~", "Republic"]];
  let payload = JSON.stringify({ ...ix, polities, capitals });
  for (const [token, fragment] of dict.concat(extra)) {
    if (payload.includes(token)) throw new Error("Polity index dictionary token in source: " + token);
    payload = payload.split(fragment).join(token);
  }
  if (/[\\`]/.test(payload) || payload.includes("${")) throw new Error("Unsafe polity index template literal");
  return "/* sources: " + JSON.stringify(sources) + " */\n" +
    "/* atlas/data/polity-index.js — GENERATED by .claude/atlas-build/build-polity-index.js from history.bin's header (docs/atlas-v2-design.md\n" +
    "   §7 \"Phase 3c — as built\"). Do not edit. The polities' names, the year ranges each is on the map (steps joined; a gap is a real gap) and\n" +
    "   their period capitals: what the search box needs without fetching the full history file. */\n" +
    "window.ATLAS_POLITY_INDEX = JSON.parse(" + JSON.stringify(extra.reverse().concat(dict)) + ".reduce((s,[x,v])=>s.split(x).join(v),`" + payload + "`));\n" +
    "for (const r of window.ATLAS_POLITY_INDEX.polities) { const [n,a,b,q,f,...s]=r, id=f&1?s.shift():n.toLowerCase().replace(/ /g,'_'), t=f&2?s.shift():[]; r.splice(0,r.length,'pol:'+id,n,Array.isArray(t)?t:[t],a,b,f&4?s.shift():[[a,b]],typeof q==='number'?'Q'+q:q,...s); }\n" +
    "for (const row of window.ATLAS_POLITY_INDEX.capitals) row[0] = window.ATLAS_POLITY_INDEX.polities[row[0]][0];\n";
}
function build(opts) {
  opts = opts || {};
  const log = opts.log || console.log;
  const F = require("./lib/format.js");
  const H = F.read(fs.readFileSync(HISTORY), { headerOnly: true }).header;
  // The search table contains names and dates only. Geometry corrections stay
  // in history.bin's source header and on the generated credits page.
  const sources = (H.sources || []).filter((s) => USED.includes(s.id)).map(({ adaptations, ...source }) => source);
  if (sources.length !== USED.length) throw new Error("history.bin's header lacks a source this file claims: " + USED.join(", "));
  const ix = indexOf(H), body = render(ix, sources);
  log(`polity-index: ${ix.counts.polities} polities in ${ix.counts.ranges} year ranges, ${ix.counts.capitals} period capitals, ${Buffer.byteLength(body, "utf8")} bytes`);
  if (opts.check) { const have = fs.existsSync(TARGET) ? fs.readFileSync(TARGET, "utf8") : ""; const ok = have === body; return { ok, why: ok ? "" : have ? "the committed file differs from what history.bin builds" : "atlas/data/polity-index.js does not exist", index: ix, body }; }
  if (opts.dry) return { ok: true, index: ix, body };
  if (opts.install) {
    const existed = fs.existsSync(TARGET), same = existed && fs.readFileSync(TARGET, "utf8") === body;
    if (!same) { fs.writeFileSync(TARGET, body); log("installed atlas/data/polity-index.js"); } else log("atlas/data/polity-index.js unchanged");
    if (!existed) { require("./build-credits.js").build({ install: true, log: () => {} }); log("regenerated atlas/data/credits.js"); }
  }
  return { ok: true, index: ix, body };
}
module.exports = { build, indexOf, render, TARGET };
if (require.main === module) {
  const argv = process.argv.slice(2);
  try {
    const r = build({ install: argv.includes("--install"), dry: argv.includes("--dry"), check: argv.includes("--check") });
    if (argv.includes("--check")) { console.log(r.ok ? "atlas/data/polity-index.js is in step with history.bin" : "STALE: " + r.why + " — run: node .claude/atlas-build/build-polity-index.js --install"); process.exit(r.ok ? 0 : 1); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
