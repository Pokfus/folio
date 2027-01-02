#!/usr/bin/env node
/* build-area-outlines.js — atlas/data/area-outlines.js, the OUTLINE of every area a card window or a glossary window is about (2026-12-04, on request)

     node .claude/atlas-build/build-area-outlines.js [--fetch] [--install]

   WHY. The owner: "in atlas windows anywhere on the site, regions larger than a single location or settlement (i.e. islands, straits, lakes, oceans,
   deserts, mountain ranges, continents, etc.) should always appear by having their area highlighted, and should never be marked only by a dot." A window
   knew only a point for such a place (Tanegashima was a gold dot; Moravia a name). This file gives each such place its own rings; atlas-windows.js
   (`ownOutline`) shades them — land in the selection's gold, cut to the land; water in the same gold, cut to the water — and draws no dot.

   WHICH PLACES. The registry rows (.claude/places-registry.js) of an AREA kind — sea, ocean, strait, gulf, lake, island, island-group, range, region —
   that a window is about: a glossary window's place (glossary-places.js `ids`, for a term whose window has that kind and no face) and a card's own place
   (its `places` id whose name or alias is the locator's name, else its first — build-card-faces.js's pick). A river is a line and is drawn as one.

   WHERE EACH OUTLINE COMES FROM, first match wins:
     · an island (and Natural Earth's island points): the ring of the Atlas's OWN coast (topology.bin, OpenStreetMap land polygons) that contains the
       row's point, or the nearest within ISLAND_SNAP_KM — so the shading meets the coast the window draws. An island several countries (or the United
       Kingdom's nations) share is one ring for each in topology.bin: `wholeIsland` joins them along their borders (2027-01-02, on a report: Great Britain
       was England alone, Ireland the Republic, New Guinea its eastern half, Borneo Kalimantan, Hispaniola the Dominican Republic, Cyprus the south). A point the coast has no islet for
       (Tiber Island, Pharos) then finds a continent, which is refused below, where it used to shade all of Italy or Egypt;
     · a lake of the gazetteer (`geom` l<n>): its faces in water.bin (HydroLAKES); a lake of places.js: the water.bin lake face containing its point;
     · `reg:<NE id>` (islands groups, ranges, deserts, plains…): Natural Earth's region polygon of that id; `sea:<NE id>`: its marine polygon;
     · a places.js row: Natural Earth's region or marine polygon with the row's Wikidata id; else OpenStreetMap's polygon whose `wikidata` tag is the
       row's item, found through Nominatim (`--fetch` asks and caches the answers in area-outlines-osm.json; the build reads only the cache).
     · OWN_LAND below (2027-01-02): two islands by their point, and the plains, uplands and basins build-plains.js derives (its PLAINS);
     · ECO below (2027-01-01): a desert no source above outlines, as the union of RESOLVE's ecoregions of that desert.
   A geography question's locator (`ask`) whose card names no area place is joined to the registry BY NAME (2027-01-01: World Geography's and Russia's
   deserts, plains, islands and lakes were dots, and Find it scored a desert within 150 km of its dot).
   A place none of these answers keeps the window's old drawing; the build lists them.

   Rings are simplified (Douglas–Peucker, a hundredth of the ring's own size, never under 0.002° or over 0.05°) and rounded to 0.001°. Nothing is
   hand-edited. OpenStreetMap is ODbL: this file is a data file of its own carrying the licence (sources.json's share-alike rule). */
"use strict";
const fs = require("fs"), path = require("path");
const HERE = __dirname, ROOT = path.join(HERE, "..", "..");
const F = require("./lib/format.js");
const { readShp, readDbf } = require("./lib/shp.js");
const { ensureSource, headerSources } = require("./fetch-sources.js");
const R = require(path.join(ROOT, ".claude", "places-registry.js"));
const { loadCards } = require(path.join(ROOT, ".claude", "card-io.js"));
const DATA = path.join(ROOT, "atlas", "data");
const OUT = path.join(DATA, "area-outlines.js");
const OSM_CACHE = path.join(HERE, "area-outlines-osm.json");
const argv = process.argv.slice(2), install = argv.includes("--install"), fetchOsm = argv.includes("--fetch") || argv.includes("--retry"), retry = argv.includes("--retry");   // --retry: ask again for the places cached as null, with more of their labels
const AREA = new Set(["sea", "ocean", "strait", "gulf", "lake", "island", "island-group", "range", "region"]);
const WATER = new Set(["sea", "ocean", "strait", "gulf", "lake"]);
const ISLAND_SNAP_KM = 6;
const BUDGET = 900000;
const ASK_KINDS = new Set(["lake", "island", "island-group", "region"]), ASK_KM = 500;   // the kinds an unplaced question is joined to by name, and how far the row's label point may lie from the card's (Cuba's is 402 km, a homonym's is not near)
/* card → the RESOLVE 2017 ecoregions whose union is its outline. The Arabian Desert: the ecoregions RESOLVE itself names a desert on the peninsula — 809 Arabian desert, 810 Arabian sand desert, 811 Arabian-Persian Gulf
   coastal plain desert, 831 North Arabian desert, 840 South Arabian plains and plateau desert. The Red Sea coast, the western highlands and the fog coast are ecoregions of their own and stay out. */
const ECO = { "gw-915": { id: "eco:arabian-desert", ids: [809, 810, 811, 831, 840] } };
const ECO_MIN_KM2 = 3000;   // an islet, an oasis hole or a detached patch smaller than this is left out of the union

/* card → its own water, for a locator whose water is in no registry row (2027-01-01, on request: "the atlas locators for oceans and lakes are currently dots. They should instead be gold
   highlighted areas like states"). [kind, Wikidata item]: the outline is found as a row's is — water.bin for a lake, Natural Earth's marine polygons by the item, else OpenStreetMap by the item. */
const OWN_WATER = {
  "gw-836": ["lake", "Q35883"], "gw-839": ["strait", "Q11769"], "gru-807": ["strait", "Q11769"], "gru-828": ["lake", "Q19253"], "gru-840": ["gulf", "Q1137163"], "geo-820": ["gulf", "Q604141"], "ru-769": ["lake", "Q5513"],
  "gjp-801": ["sea", "Q27092"], "gjp-802": ["sea", "Q231312"], "gjp-804": ["gulf", "Q141017"], "gjp-808": ["strait", "Q271521"], "gjp-809": ["strait", "Q52052"], "gjp-812": ["sea", "Q159183"], "gjp-813": ["gulf", "Q999162"],
  "gjp-816": ["lake", "Q187053"], "gjp-819": ["strait", "Q494894", "関門海峡"], "gjp-820": ["lake", "Q1196132"], "gjp-821": ["lake", "Q1194619"], "gjp-824": ["gulf", "Q1368308"], "gjp-825": ["gulf", "Q1201023"], "gjp-830": ["lake", "Q1196295"],
  "gjp-831": ["lake", "Q1323974"], "gjp-832": ["lake", "Q1140672"], "gjp-834": ["lake", "Q1151248"], "gjp-835": ["lake", "Q1150952"], "gjp-836": ["strait", "Q208054"], "gjp-838": ["lake", "Q1329031"], "gjp-839": ["lake", "Q1329458"], "gjp-840": ["sea", "Q49557"],
  "wh-092": ["strait", "Q179188"], "wh-094": ["lake", "Q452812"], "rm-043": ["gulf", "Q192738", "Golfo di Taranto"], "us-034": ["lake", "Q761535"], "gr-099": ["lake", "Q1234240"], "ww2-502": ["strait", "Q494894", "関門海峡"], "eg-185": ["lake", "Q1330952"],
  "gw-801": ["ocean", "Q98"], "gw-803": ["ocean", "Q97"], "ww2-541": ["ocean", "Q97"], "gw-806": ["ocean", "Q1239"], "gw-810": ["ocean", "Q788"], "gw-821": ["ocean", "Q7354"],
  "gjp-810": ["sea", "Q41602"], "gru-815": ["sea", "Q41602"], "gjp-811": ["sea", "Q45341"], "gru-804": ["sea", "Q166"], "gw-816": ["sea", "Q166"], "gru-805": ["sea", "Q545"], "gw-828": ["sea", "Q545"], "gru-811": ["sea", "Q44133"],
  "gru-814": ["sea", "Q45823"], "gru-818": ["sea", "Q33629"], "gru-819": ["gulf", "Q14686"], "gru-831": ["sea", "Q7988"], "gru-832": ["sea", "Q159252"], "gru-835": ["strait", "Q110802"], "gru-839": ["gulf", "Q745945"],
  "gin-805": ["sea", "Q38684"], "gin-806": ["sea", "Q58705"], "gin-835": ["sea", "Q47632"], "gin-820": ["gulf", "Q622811"], "gin-833": ["gulf", "Q654010"], "gin-834": ["gulf", "Q844917"],
  "gin-816": ["lake", "Q325391"], "gin-817": ["lake", "Q2047322"], "gin-831": ["lake", "Q2995601"], "gin-832": ["lake", "Q2641899"], "gin-836": ["lake", "Q744741"], "gin-837": ["lake", "Q708366"], "gin-838": ["lake", "Q1141317"], "gin-839": ["lake", "Q5575508"],
  "gw-805": ["sea", "Q4918"], "gw-814": ["sea", "Q23406"], "gw-817": ["strait", "Q36124"], "gw-819": ["sea", "Q1247"], "gw-824": ["sea", "Q1693"], "gw-826": ["gulf", "Q34675"], "me-147": ["gulf", "Q34675"], "gw-831": ["strait", "Q48359"],
  "gw-825": ["strait", "Q35958"], "gw-844": ["gulf", "Q12630"], "gw-848": ["sea", "Q37660"],
};   // a third item is the name OpenStreetMap knows it by
/* card → its own land, for a locator no registry row answers (2027-01-02, on request): an island by its point (the coast's ring), or a plain no source outlines, derived by build-plains.js
   (area-outlines-plains.json). `plain` may sit on a registry row's id, so that the glossary window of the same plain is shaded too. */
const OWN_LAND = {
  "gw-329": { id: "area:tierra-del-fuego", kind: "island" }, "gw-330": { id: "area:severny-island", kind: "island" },
  "gru-908": { id: "area:east-european-plain", plain: "east-european" }, "gin-907": { id: "area:indo-gangetic-plain", plain: "indo-gangetic" },
  "gjp-915": { id: "pl:q1124865", plain: "kanto" }, "gjp-937": { id: "area:nobi-plain", plain: "nobi" }, "gjp-938": { id: "area:ishikari-plain", plain: "ishikari" },
  "geo-819": { id: "pl:q597281", plain: "everglades" }, "gc-920": { id: "pl:q284780", plain: "turpan" }, "gru-922": { id: "area:valdai-hills", plain: "valdai" },
  "gin-915": { id: "area:shillong-plateau", plain: "shillong" }, "gin-920": { id: "area:malwa-plateau", plain: "malwa" },
  "gin-913": { id: "area:rann-of-kutch", qid: "Q4026866" }, "gc-939": { id: "area:badain-jaran", qid: "Q939033" },   // OpenStreetMap's own polygon
};
/* A bay OpenStreetMap has only as a point: its LIMITS, a coarse ring that runs over the land round it and crosses the water only at its mouths — the window cuts it to the water, so the shore is the Atlas's
   own. Osaka Bay lies between the Akashi Strait (Awaji's north tip) and the Kitan Strait (Awaji – Tomogashima – Kada). */
const LIMITS = { "Q999162": [[134.99, 34.68], [135.0, 34.6], [134.93, 34.5], [134.9, 34.4], [134.94, 34.29], [135.07, 34.27], [135.3, 34.3], [135.5, 34.45], [135.56, 34.76], [135.2, 34.76]] };
/* Natural Earth cuts a water's named parts OUT of it, so the Atlantic had a hole where the Sargasso Sea is: the parts go back in. The seas, as build-findit-waters.js PARTS; an ocean takes the seas and bays that
   lie open to it, never one nearly shut in by land (the Mediterranean, the Caribbean, the North Sea, Hudson Bay), which an atlas names beside it. */
const SEA_PARTS = {
  Q4918: ["Tyrrhenian Sea", "Gulf of Lion", "Adriatic Sea", "Ionian Sea", "Balearic Sea", "Aegean Sea", "Gulf of Gabès", "Gulf of Sidra", "Sea of Crete", "Ligurian Sea", "Alboran Sea"],
  Q34575: ["Sea of Crete"],
  Q545: ["Gulf of Finland", "Gulf of Bothnia", "Gulf of Riga"],
  Q97: ["Sargasso Sea", "Labrador Sea", "Gulf of Guinea", "Bight of Benin", "Bight of Biafra", "Bay of Biscay", "Gulf of Maine", "Bay of Fundy", "Massachusetts Bay", "Río de la Plata", "Bahía Blanca", "San Matías Gulf", "San Jorge Gulf", "Bahía Grande", "St. Helena Bay", "Scotia Sea"],
  Q98: ["Philippine Sea", "Bering Sea", "Gulf of Alaska", "Coral Sea", "Great Barrier Reef", "Tasman Sea", "Solomon Sea", "Bismarck Sea", "Gulf of Papua", "Gulf of Panama", "Gulf of Tehuantepec", "Gulf of Guayaquil", "Gulf of Penas", "Gulf of Corcovado", "Bay of Plenty", "Gulf of Anadyr", "Bristol Bay", "Norton Sound", "Kamchatka Gulf", "Karaginsky Gulf", "Kronotsky Gulf", "Monterey Bay"],
  Q1239: ["Arabian Sea", "Bay of Bengal", "Laccadive Sea", "Andaman Sea", "Gulf of Martaban", "Mozambique Channel", "Antongil Bay", "Great Australian Bight", "Gulf of Aden", "Gulf of Oman", "Gulf of Masirah", "Gulf of Kutch", "Gulf of Khambhat", "Gulf of Mannar", "Palk Strait", "Geographe Bay", "Maputo Bay"],
  Q788: ["Barents Sea", "Kara Sea", "Laptev Sea", "East Siberian Sea", "Chukchi Sea", "Beaufort Sea", "Greenland Sea", "Lincoln Sea", "White Sea", "Kara Strait", "Vilkitsky Strait", "Dmitry Laptev Strait", "Khatanga Gulf", "Olenyok Gulf", "Yana Bay", "Chaunskaya Bay", "Kotzebue Sound", "Mackenzie Bay"],
  Q7354: ["Weddell Sea", "Ross Sea", "Bellingshausen Sea", "Amundsen Sea", "Davis Sea", "Prydz Bay", "Bransfield Strait", "Lützow-Holm Bay", "McMurdo Sound", "Marguerite Bay", "Ronne Entrance", "Sulzberger Bay", "Vincennes Bay", "Porpoise Bay", "Wrigley Gulf", "Peacock Sound", "George VI Sound"],
};
/* Two straits Natural Earth draws only as slips along both shores (its narrows belong to no polygon): the convex hull of the slips is the strait, and the window cuts it to the water. */
const HULL = new Set(["Q36124", "Q208054"]);
const hull = (pts) => { const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (l) => { const h = []; for (const q of l) { while (h.length > 1 && x(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; }, h = half(p).concat(half(p.slice().reverse())); h.push(h[0]); return h; };
const OCEAN_EPS = 0.12;   // an ocean's coast, drawn a globe at a time, is cut coarser; the window's slack for it is wider to match
const STRAIT_HALF = 0.02;   // degrees either side of a strait OpenStreetMap draws as one line: past both shores of the Kanmon Straits, and cut to the water by the window

/* ---------- geometry ---------- */
function dp(pts, eps) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let best = -1, bi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = pts[i];
      let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
      if (d > best) { best = d; bi = i; }
    }
    if (best > eps) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const bbox = (ring) => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const [x, y] of ring) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; } return [a, b, c, d]; };
function inside(pt, ring) { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
function km(a, b) { const r = Math.PI / 180, s = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(s))); }
function nearKm(pt, ring) { let best = Infinity; for (const p of ring) { const d = km(pt, p); if (d < best) best = d; } return best; }
const r3 = (v) => Math.round(v * 1000) / 1000;
function finish(rings, ocean) {
  const out = [];
  for (const ring of rings) {
    const b = bbox(ring), size = Math.hypot(b[2] - b[0], b[3] - b[1]);
    const eps = Math.max(0.002, Math.min(ocean ? OCEAN_EPS : 0.05, size / 100));
    const rd = ocean ? (v) => Math.round(v * 100) / 100 : r3, s = []; dp(ring, eps).forEach((p, i, a) => { const q = a[i - 1], n = q ? Math.max(1, Math.ceil(Math.abs(p[0] - q[0]) / 20)) : 1; for (let k = 1; k <= n; k++) s.push([rd(q ? q[0] + (p[0] - q[0]) * k / n : p[0]), rd(q ? q[1] + (p[1] - q[1]) * k / n : p[1])]); });   // a long straight side (the Southern Ocean's along 60° S) keeps its way round the globe
    if (s.length >= 4) out.push(s.flat());
  }
  return out;
}

/* ---------- the sources ---------- */
function shapeTable(id, base, upper) {
  const src = ensureSource(id), file = path.join(src.dir, base);
  const rows = readDbf(file + ".dbf", "utf8").rows, recs = []; let i = 0;
  for (const rec of readShp(file + ".shp")) { const r = rows[i++]; recs.push({ r, parts: rec.parts.map((xy) => { const ring = []; for (let k = 0; k < xy.length; k += 2) ring.push([xy[k], xy[k + 1]]); return ring; }) }); }
  const f = (r, k) => r[upper ? k.toUpperCase() : k];
  const byNe = new Map(), byQ = new Map();
  for (const x of recs) { byNe.set(Number(f(x.r, "ne_id")), x); const q = f(x.r, "wikidataid"); if (/^Q\d+$/.test(q || "")) { if (!byQ.has(q)) byQ.set(q, []); byQ.get(q).push(x); } }
  return { byNe, byQ, byName: (n) => recs.filter((x) => f(x.r, "name_en") === n || f(x.r, "name") === n) };
}
function topoRings(T, face, force) {
  const out = [];
  for (const refs of face.rings) {
    const ring = [];
    for (let r = 0; r < refs.length; r++) {
      const ref = refs[r], a = Math.abs(ref) - 1, s = T.arcOffset[a], e = T.arcOffset[a + 1];
      if (ref > 0) { for (let i = s; i < e; i++) { if (ring.length && i === s) continue; ring.push(i); } }
      else { for (let i = e - 1; i >= s; i--) { if (ring.length && i === e - 1) continue; ring.push(i); } }
    }
    if (ring.length >= 3) out.push(ring.map((i) => [T.lon[i] * T.quantum, T.lat[i] * T.quantum]));
  }
  return out;
}

/* The whole landmass a country's ring belongs to: from a start ring, every country ring (adm0 — the states and nations of adm1 lie over the same ground) that shares an arc with it, and so on, then the
   arcs only ONE of them uses, stitched end to end: the coast, with no border in it. Null when no country ring shares an arc with the start or the stitching does not close. */
function landmasses(T) {
  const rings = [], users = new Map();
  T.faces.forEach((f) => { const e = T.header.entities[f.entity]; if (!e || !/^adm0:/.test(e.id)) return; for (const refs of f.rings) { const i = rings.push(refs) - 1; for (const a of refs) { const k = Math.abs(a); if (!users.has(k)) users.set(k, new Set()); users.get(k).add(i); } } });
  const end = (ref, last) => { const a = Math.abs(ref) - 1, i = (ref > 0) === last ? T.arcOffset[a + 1] - 1 : T.arcOffset[a]; return T.lon[i] + "," + T.lat[i]; };
  return (startArcs) => {
    const got = new Set(), stack = []; for (const a of startArcs) for (const i of users.get(Math.abs(a)) || []) if (!got.has(i)) { got.add(i); stack.push(i); }
    while (stack.length) for (const a of rings[stack.pop()]) for (const i of users.get(Math.abs(a))) if (!got.has(i)) { got.add(i); stack.push(i); }
    if (!got.size) return null;   // one ring is an answer too: Great Britain's, where the point fell in England's
    const n = new Map(); for (const i of got) for (const a of rings[i]) n.set(Math.abs(a), (n.get(Math.abs(a)) || 0) + 1);
    const from = new Map(); let left = 0; for (const i of got) for (const a of rings[i]) if (n.get(Math.abs(a)) === 1) { const k = end(a, false); if (!from.has(k)) from.set(k, []); from.get(k).push(a); left++; }
    const out = [];
    for (const k0 of from.keys()) while (from.get(k0).length) {
      const refs = []; let k = k0;
      do { const l = from.get(k); if (!l || !l.length) return null; const a = l.pop(); left--; refs.push(a); k = end(a, true); } while (k !== k0);
      out.push(refs);
    }
    return left ? null : topoRings(T, { rings: out });
  };
}

/* ---------- the places wanted ---------- */
function wanted(reg) {
  const g = { window: {} };
  new Function("window", fs.readFileSync(path.join(DATA, "glossary-places.js"), "utf8"))(g.window);
  const GP = g.window.ATLAS_GLOSSARY_PLACES, gloss = {}, cards = {}, ids = new Set(), own = new Map();
  for (const [slug, w] of Object.entries(GP.windows)) { if (w[3] || !AREA.has(w[2])) continue; const id = GP.ids[slug]; const row = id && reg.rows.get(id); if (row && AREA.has(row.kind)) { gloss[slug] = id; ids.add(id); } }
  const byName = new Map(); for (const q of reg.rows.values()) if (ASK_KINDS.has(q.kind) && q.at) for (const n of [q.name].concat(q.aliases || [])) { const k = R.fold(n || ""); if (!k) continue; if (!byName.has(k)) byName.set(k, []); byName.get(k).push(q); }
  const rowOfQ = new Map(); for (const id of ids) { const q = reg.rows.get(id); if (q.qid && WATER.has(q.kind) && !rowOfQ.has(q.qid)) rowOfQ.set(q.qid, id); }   // a water a glossary window already carries is not written twice
  const askRow = (L) => {   // the nearest row of the locator's name; the gazetteer calls a lake by its bare name too ("Baikal")
    const k = R.fold(L.name || ""), lake = /^lake /i.test(L.name || "");
    const l = (byName.get(k) || []).concat(lake ? (byName.get(R.fold(L.name.replace(/^lake /i, ""))) || []).filter((q) => q.kind === "lake") : []);
    return l.map((q) => ({ q, d: nearKm(L.at, [q.at, q.at]) })).filter((x) => x.d <= ASK_KM).sort((a, b) => a.d - b.d).map((x) => x.q)[0] || null;
  };
  for (const c of loadCards().cards) {
    if (!c.locator) continue;
    if (ECO[c.id]) { cards[c.id] = ECO[c.id].id; continue; }
    if (OWN_LAND[c.id]) { const o = OWN_LAND[c.id]; cards[c.id] = o.id; ids.add(o.id); own.set(o.id, { id: o.id, kind: o.kind || "region", plain: o.plain, qid: o.qid, name: c.locator.name, at: c.locator.at }); continue; }
    if (OWN_WATER[c.id]) { const [kind, qid, osmName] = OWN_WATER[c.id], id = rowOfQ.get(qid) || "water:" + qid; cards[c.id] = id; ids.add(id); if (!reg.rows.has(id) && !own.has(id)) own.set(id, { id, kind, qid, name: c.locator.name, aliases: osmName ? [osmName] : [], at: c.locator.at }); continue; }
    const rows = (c.places || []).map((id) => reg.rows.get(id)).filter(Boolean); if (!rows.some((q) => AREA.has(q.kind)) && c.locator.ask && !c.locator.kind && c.locator.at) { const hit = askRow(c.locator); if (hit) { cards[c.id] = hit.id; ids.add(hit.id); continue; } }
    if (!rows.length) continue;
    const f = R.fold(c.locator.name || ""), named = rows.find((q) => R.fold(q.name || "") === f || (q.aliases || []).some((a) => R.fold(a) === f)), pick = named || rows[0];
    if (AREA.has(pick.kind) && pick.kind !== "river") { cards[c.id] = pick.id; ids.add(pick.id); }
  }
  return { gloss, cards, ids, own };
}

/* ---------- Nominatim, for a places.js row no other source answers (--fetch) ---------- */
function sleep(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }
function nominatim(q) {
  const { execFileSync } = require("child_process");
  const url = "https://nominatim.openstreetmap.org/search?format=json&limit=10&extratags=1&polygon_geojson=1&polygon_threshold=0.002&q=" + encodeURIComponent(q);
  sleep(1100);   // the usage policy: at most one request a second
  try { return JSON.parse(execFileSync("curl", ["-s", "-m", "60", "-A", "folio-atlas-build/1.0 (offline generator; one request a second)", url], { encoding: "utf8", maxBuffer: 1 << 28 })); } catch (e) { return null; }
}
function wikidataLabels(qid) {
  const { execFileSync } = require("child_process");
  // the labels in the languages of the places the windows show first (a region is often found only under its own name: Moravia as "Morava"), then the rest
  const PREF = ["cs", "de", "pl", "fr", "it", "es", "el", "tr", "ru", "uk", "bg", "sr", "hu", "ro", "nl", "sv", "fi", "et", "lv", "lt", "zh", "ja", "ko", "vi", "ar", "fa", "he", "hi", "pt", "la"];
  try { const j = JSON.parse(execFileSync("curl", ["-s", "-m", "30", "https://www.wikidata.org/w/api.php?action=wbgetentities&props=labels&format=json&ids=" + qid], { encoding: "utf8" })); const L = j.entities[qid].labels || {}; const langs = Object.keys(L).sort((a, b) => (PREF.indexOf(a) < 0 ? 99 : PREF.indexOf(a)) - (PREF.indexOf(b) < 0 ? 99 : PREF.indexOf(b))); return [...new Set(langs.map((k) => L[k].value))]; } catch (e) { return []; }
}
function geoRings(g) {
  if (!g) return null;
  if (g.type === "Polygon") return g.coordinates.slice(0, 1);
  if (g.type === "MultiPolygon") return g.coordinates.map((p) => p[0]);
  if (g.type === "LineString") {   // a strait's line: a band round it
    const L = g.coordinates, side = (k) => L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], c = Math.cos(p[1] * Math.PI / 180), dx = (b[0] - a[0]) * c, dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return [p[0] - k * STRAIT_HALF * dy / n / c, p[1] + k * STRAIT_HALF * dx / n]; });
    const ring = side(1).concat(side(-1).reverse()); ring.push(ring[0]); return [ring];
  }
  return null;
}
function fetchOne(row) {
  const tried = new Set(), names = [row.name, row.wiki].concat(row.aliases || []).filter(Boolean).map((s) => String(s).replace(/_/g, " "));
  const look = (q) => { if (tried.has(q)) return null; tried.add(q); const res = nominatim(q) || []; for (const r of res) { if ((r.extratags || {}).wikidata !== row.qid) continue; const rings = r.geojson && r.geojson.type === "LineString" && row.kind !== "strait" ? null : geoRings(r.geojson); if (rings) return { osm: r.osm_type + "/" + r.osm_id, rings }; } return null; };
  for (const n of names) { const hit = look(n); if (hit) return hit; }
  const labels = wikidataLabels(row.qid).filter((l) => !tried.has(l)).slice(0, retry ? 10 : 4);
  for (const n of labels) { const hit = look(n); if (hit) return hit; }
  return null;
}

/* ---------- the build ---------- */
function build() {
  const reg = R.loadRegistry(), W = wanted(reg);
  const regions = shapeTable("ne-10m-regions-polys", "ne_10m_geography_regions_polys", true);
  const marine = shapeTable("ne-10m-marine-polys", "ne_10m_geography_marine_polys", false);
  const core = F.readFile(path.join(DATA, "topology.bin"));
  const water = F.readFile(path.join(DATA, "water.bin"));
  // every land ring of the Atlas's own coast, with its box (the islands' source)
  const land = []; core.faces.forEach((f) => { for (const refs of f.rings) for (const ring of topoRings(core, { rings: [refs] })) land.push({ ring, refs, b: bbox(ring) }); });
  const wholeIsland = landmasses(core);
  const lakeFaces = new Map(); water.faces.forEach((f, i) => { if (!lakeFaces.has(f.entity)) lakeFaces.set(f.entity, []); lakeFaces.get(f.entity).push(i); });
  const lakeRings = []; water.faces.forEach((f) => { const e = water.header.entities[f.entity]; if (e && e.kind === "lake") for (const ring of topoRings(water, f)) lakeRings.push({ ring, b: bbox(ring), e: e.name ? f.entity : f }); });   // the nameless lakes share ONE entity: each is its own face
  const osm = fs.existsSync(OSM_CACHE) ? JSON.parse(fs.readFileSync(OSM_CACHE, "utf8")) : { note: "", rows: {} };
  const plains = JSON.parse(fs.readFileSync(path.join(HERE, "area-outlines-plains.json"), "utf8")).rows;
  const places = {}, from = {}, missing = [];
  const whole = (L) => {   // the largest ring of the landmass is its coast; the others are holes (a lake between two countries)
    const rs = wholeIsland(L.refs); if (!rs || !rs.length) return [L.ring];
    const size = (g) => { const b = bbox(g); return (b[2] - b[0]) * (b[3] - b[1]); };
    return [rs.sort((a, b) => size(b) - size(a))[0]];
  };
  const islandRing = (pt) => {
    let hit = null;
    for (const L of land) if (pt[0] >= L.b[0] && pt[0] <= L.b[2] && pt[1] >= L.b[1] && pt[1] <= L.b[3] && inside(pt, L.ring)) { const a = (L.b[2] - L.b[0]) * (L.b[3] - L.b[1]); if (!hit || a < hit.a) hit = { L, a }; }
    if (hit) return whole(hit.L);
    let best = null; const pad = ISLAND_SNAP_KM / 80;
    for (const L of land) { if (pt[0] < L.b[0] - pad || pt[0] > L.b[2] + pad || pt[1] < L.b[1] - pad || pt[1] > L.b[3] + pad) continue; const d = nearKm(pt, L.ring); if (d <= ISLAND_SNAP_KM && (!best || d < best.d)) best = { L, d }; }
    return best ? whole(best.L) : null;
  };
  const lakeAt = (pt) => { for (const L of lakeRings) if (pt[0] >= L.b[0] && pt[0] <= L.b[2] && pt[1] >= L.b[1] && pt[1] <= L.b[3] && inside(pt, L.ring)) return lakeRings.filter((x) => x.e === L.e).map((x) => x.ring); return null; };
  const toFetch = [];
  for (const id of [...W.ids].sort()) {
    const row = W.own.get(id) || reg.rows.get(id), pt = row.at, kind = row.kind, src = id.split(":")[0];
    let rings = null, how = "";
    // a CONTINENT-sized island or a mainland ring is not an island's outline: islandRing is asked only for an island
    if (kind === "island" && pt) { rings = islandRing(pt); how = "coast"; }
    if (rings && kind === "island") { const b = bbox(rings[0]); if ((b[2] - b[0]) * (b[3] - b[1]) > 400) rings = null; }   // the ring containing it is a continent: the point is not an island of its own
    if (!rings && kind === "lake" && /^l\d+$/.test(String(row.geom || ""))) { const ei = Number(String(row.geom).slice(1)); rings = (lakeFaces.get(ei) || []).flatMap((fi) => topoRings(water, water.faces[fi])); how = "water.bin"; if (!rings.length) rings = null; }
    if (!rings && kind === "lake" && pt) { rings = lakeAt(pt); how = "water.bin"; }
    if (!rings && src === "reg") { const x = regions.byNe.get(Number(id.slice(4))); if (x) { rings = x.parts; how = "ne-regions"; } }
    if (!rings && src === "sea") { const x = marine.byNe.get(Number(id.slice(4))); if (x) { rings = x.parts; how = "ne-marine"; } }
    if (!rings && row.qid) { const xs = (WATER.has(kind) ? marine : regions).byQ.get(row.qid) || []; if (xs.length) { rings = xs.flatMap((x) => x.parts); how = WATER.has(kind) ? "ne-marine" : "ne-regions"; } }
    if (!rings && row.plain) { rings = (plains[row.plain] || {}).rings; how = "plains"; if (!rings) throw new Error(row.plain + ": not in area-outlines-plains.json (build-plains.js --write)"); }
    if (!rings && LIMITS[row.qid]) { rings = [LIMITS[row.qid].concat([LIMITS[row.qid][0]])]; how = "limits"; }
    if (!rings && row.qid && osm.rows[row.qid]) { rings = osm.rows[row.qid].rings; how = "osm " + osm.rows[row.qid].osm; }
    if (!rings && row.qid && (!(row.qid in osm.rows) || (retry && osm.rows[row.qid] === null && !(osm.retried || []).includes(row.qid)))) toFetch.push(row);
    if (!rings) { missing.push(id + " " + row.name + " (" + kind + ")"); continue; }
    if (SEA_PARTS[row.qid] && how === "ne-marine") rings = rings.concat(...SEA_PARTS[row.qid].map((n) => { const x = marine.byName(n); if (!x.length) throw new Error(row.name + ": no marine polygon " + n); return x.flatMap((q) => q.parts); }));
    if (HULL.has(row.qid) && how === "ne-marine") rings = [hull(rings.flat())];
    const out = finish(rings, kind === "ocean"); if (!out.length) { missing.push(id + " " + row.name + " (no ring survives)"); continue; }
    places[id] = [kind === "lake" ? "k" : WATER.has(kind) ? "w" : "l", out]; from[id] = how;   // a lake is "k": the windows paint it unmasked (a lake is not in the sea mask)
  }
  const ecoRows = Object.values(ECO); if (ecoRows.length) {
    const PC = require("polygon-clipping"), file = path.join(ensureSource("resolve-ecoregions-2017").dir, "Ecoregions2017"), t = readDbf(file + ".dbf", "utf8").rows, got = new Map(); let i = 0;
    for (const rec of readShp(file + ".shp")) { const id = Number(t[i++].ECO_ID); if (ecoRows.some((e) => e.ids.includes(id))) got.set(id, rec.parts.map((xy) => { const g = []; for (let k = 0; k < xy.length; k += 2) g.push([xy[k], xy[k + 1]]); return g; })); }
    const km2 = (g) => { const c = Math.cos(g[0][1] * Math.PI / 180); let a = 0; for (let j = 0, m = g.length - 1; j < g.length; m = j++) a += g[m][0] * g[j][1] - g[j][0] * g[m][1]; return Math.abs(a) / 2 * c * 111.195 * 111.195; };
    for (const e of ecoRows) {
      const miss = e.ids.filter((q) => !got.has(q)); if (miss.length) throw new Error(e.id + ": no ecoregion " + miss.join(", "));
      // one ecoregion's rings are its even-odd region; the ecoregions share their borders, so the union has no inner line
      const multi = e.ids.map((q) => PC.xor(...got.get(q).filter((g) => km2(g) >= 50).map((g) => [[g]])));
      const rings = PC.union(...multi).sort((a, b) => km2(b[0]) - km2(a[0]))[0].filter((g) => km2(g) >= ECO_MIN_KM2);   // the largest polygon and its holes: a detached piece (Sinai and the Negev) is another desert
      places[e.id] = ["l", finish(rings)]; from[e.id] = "resolve-ecoregions"; console.log(e.id + ": " + rings.length + " rings, " + Math.round(rings.reduce((n, g) => n + km2(g), 0)) + " km² (holes counted)");
    }
  }
  return { W, places, from, missing, toFetch, osm };
}

let res = build();
if (fetchOsm && res.toFetch.length) {
  console.log("Nominatim: " + res.toFetch.length + " places to ask…");
  for (const row of res.toFetch) {
    const hit = fetchOne(row);
    if (retry) { res.osm.retried = res.osm.retried || []; if (!res.osm.retried.includes(row.qid)) res.osm.retried.push(row.qid); }
    res.osm.rows[row.qid] = hit ? { name: row.name, osm: hit.osm, rings: hit.rings.map((ring) => dp(ring, 0.002).map((p) => [r3(p[0]), r3(p[1])])) } : null;
    console.log("  " + row.qid + " " + row.name + ": " + (hit ? hit.osm : "none"));
    res.osm.note = "Nominatim answers for build-area-outlines.js --fetch: Wikidata id → the OpenStreetMap polygon whose wikidata tag is that item (simplified to 0.002°), or null. © OpenStreetMap contributors, ODbL 1.0.";
    fs.writeFileSync(OSM_CACHE, JSON.stringify(res.osm, null, 0).replace(/\],"Q/g, '],\n"Q').replace(/null,"Q/g, 'null,\n"Q') + "\n");
  }
  res = build();
}
const keep = (o) => { const out = {}; for (const [k, v] of Object.entries(o)) if (res.places[v]) out[k] = v; return out; };
const payload = { format: 1, places: res.places, cards: keep(res.W.cards), gloss: keep(res.W.gloss) };
const sources = headerSources(["ne-10m-regions-polys", "ne-10m-marine-polys", "osm-land-polygons", "hydrolakes", "resolve-ecoregions-2017", "etopo-2022-15s"]).concat(Object.values(res.from).some((h) => h.startsWith("osm")) ? [{ id: "osm-nominatim-areas", name: "OpenStreetMap — the polygons of the regions, islands and waters whose wikidata tag is the item of a place Folio's windows show, found through Nominatim (area-outlines-osm.json)", version: "as cached in .claude/atlas-build/area-outlines-osm.json", url: "https://nominatim.openstreetmap.org/", licence: "ODbL-1.0", licenceUrl: "https://www.openstreetmap.org/copyright", attribution: "© OpenStreetMap contributors, Open Database License (ODbL) 1.0.", retrieved: "2026-12-04", sha256: null }] : []);
const body = "/* sources: " + JSON.stringify(sources) + " */\n" +
  "/* atlas/data/area-outlines.js — GENERATED by .claude/atlas-build/build-area-outlines.js (docs/atlas-v2-card-windows.md \"Areas shaded, never a dot\"). Do not edit.\n" +
  "   `places`: registry id → [\"l\" land | \"w\" sea | \"k\" lake, rings as flat [lon, lat, lon, lat…] arrays]; `cards`: card id → the registry id of its own place; `gloss`: glossary slug → registry id.\n" +
  "   Contains information from OpenStreetMap (ODbL 1.0, © OpenStreetMap contributors): a data file of its own carrying that licence. */\n" +
  "window.ATLAS_AREA_OUTLINES = " + JSON.stringify(payload) + ";\n";
const by = {}; for (const h of Object.values(res.from)) { const k = h.split(" ")[0]; by[k] = (by[k] || 0) + 1; }
console.log(Object.keys(res.places).length + " outlines " + JSON.stringify(by) + "; " + Object.keys(payload.cards).length + " cards, " + Object.keys(payload.gloss).length + " glossary terms; " + body.length + " bytes");
if (res.missing.length) console.log("no outline (" + res.missing.length + "):\n  " + res.missing.join("\n  "));
if (body.length > BUDGET) { console.error("over the budget of " + BUDGET + " bytes"); process.exit(1); }
if (install) { fs.writeFileSync(OUT, body); console.log("wrote " + path.relative(ROOT, OUT)); }
