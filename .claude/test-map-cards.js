/* MAP CARDS — the geography format's regression test.
 *
 *   node .claude/test-map-cards.js
 *
 * Playwright, one browser. Everything here fails SILENTLY on the page, which is why it is a file rather
 * than a few lines appended to test-layout.js:
 *
 *   · A map that does not FRAME its state still draws a globe. The reader gets an ocean, or a continent
 *     with a speck in it, and no error anywhere. That is why section 3 sweeps all 51 states and asserts
 *     the fit ARITHMETIC rather than looking at one card.
 *   · A map that becomes CLICKABLE still looks right. The whole point of the format is that the shape is
 *     the question, so a reader who can tap the shaded state and be told its name is not studying — and
 *     nothing on screen distinguishes the two.
 *   · A map card that reaches the MINIGAMES is dealt cold, with no map beside it, and asks "the state
 *     shaded on the map is ____" of somebody looking at four options. Excluded by construction rather
 *     than by editorial judgement, so it can regress the moment gameCardIdSet is touched.
 *   · A serializer that drops `map` or `facts` strips them from every card in data.js on the next admin
 *     keystroke — the documented whitelist trap, and the reason those two are asserted in the file rather
 *     than on the page.
 *
 * ASSERT THE VIEW, NOT PIXELS. An earlier version of the drag check compared two sampled pixels and
 * reported "the drag did nothing" on a map that had turned four degrees — both samples happened to sit on
 * the same flat fill. `_folioMap.view()` exists for this, and reads the numbers the renderer is using.
 */
const path = require("path"), fs = require("fs"), http = require("http");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");
const ROOT = path.join(__dirname, "..");
const PORT = 8123;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

let pass = 0, fail = 0;
const ok = (cond, what, extra) => { if (cond) { pass++; } else { fail++; console.log("  FAIL: " + what + (extra === undefined ? "" : "  [" + extra + "]")); } };
const sect = (s) => console.log("\n== " + s);

function serve() {
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split("?")[0]);
    const f = path.join(ROOT, p === "/" ? "index.html" : p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("nope"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => server.listen(PORT, () => r(server)));
}

/* ---- 1. the data and the wiring, with no browser ---- */
function staticChecks() {
  sect("1. the layers' frozen tables (.claude/atlas-build/frozen/layers.json), data.js and the serializer");
  /* PHASE 5: the shape files (us-states.js, world.js, china-provinces.js, russia-subjects.js, world-capitals.js, us-cities.js) are DELETED; the shapes are drawn from topology.bin by the engine. What a card's
     key and dot are checked against is the table the join was built from: every shape's name, short code, label point and near-ring box, and every dot — layers.json (freeze-v1.js). The rows that read a
     ring (every ring closed, at least four points, Rhode Island traced finely, 25,000 vertices in all) are DELETED, not ported: the rings no longer exist in any file this suite can read, and the fineness of
     what is drawn is guarded where it is drawn — test-atlas-windows.js section 6 (the fit and the drawn outline of all 51 states) and section 7, and the topology checkers in CI. */
  const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "atlas-build", "frozen", "layers.json"), "utf8")).layers;
  const names = (l) => FZ[l].keys.map((k) => k.n);
  const ST = FZ["us-states"].keys;
  ok(ST.length === 51, "the us-states layer carries 51 states (50 + DC)", ST.length);
  ok(new Set(ST.map((s) => s.n)).size === 51, "state names are unique");
  ok(new Set(ST.map((s) => s.a)).size === 51, "postal abbreviations are unique");
  ok(ST.every((s) => Array.isArray(s.c) && s.c.length === 2 && isFinite(s.c[0]) && isFinite(s.c[1])), "every state has a finite label point");
  ok(ST.every((s) => Array.isArray(s.box) && s.box.length === 4 && s.box.every(isFinite) && s.box[0] < s.box[2] && s.box[1] < s.box[3]), "every state has a real bounding box");
  ok(ST.every((s) => s.c[0] >= s.box[0] && s.c[0] <= s.box[2] && s.c[1] >= s.box[1] && s.c[1] <= s.box[3]), "…and its label point is inside it");

  /* THE DOTS ARE GENERATED, NEVER TYPED (the capitals and, for the US, the largest other cities, merged into one table in layers.json: name → [lon, lat, the shape it is in]). Fifty hand-entered
     coordinates are fifty chances to put a city in the wrong state, and a dot a degree out still draws — inside the shaded state, on a card that looks entirely correct. */
  const dots = (l) => FZ[l].dots;
  const US = dots("us-states"), usNames = Object.keys(US), stByName = new Map(ST.map((s) => [s.n, s]));
  ok(usNames.length >= 80, "the us-states layer carries the 50 state capitals and the largest other cities", usNames.length);
  ok(usNames.every((n) => Array.isArray(US[n]) && (US[n].length === 3 || US[n].length === 4) && isFinite(US[n][0]) && isFinite(US[n][1])), "every dot has a finite coordinate and the shape it is in");
  /* a row keyed "<city>, <state>" carries the bare name its label prints as a fourth element (and only such a row does) */
  ok(usNames.every((n) => (US[n].length === 4) === (n.indexOf(",") >= 0) && (US[n].length < 4 || n.indexOf(US[n][3] + ", ") === 0)), "…a disambiguated key carries the name to print, and a plain one carries none");
  ok(usNames.every((n) => stByName.has(US[n][2])), "every dot names a state the layer actually has");
  ok(ST.filter((s) => s.n !== "District of Columbia").every((s) => usNames.some((n) => US[n][2] === s.n)), "every state has at least one dot (its capital)");
  /* AND EACH ONE FALLS INSIDE ITS OWN STATE'S BOX. A capital keyed to the wrong state paints its dot somewhere else entirely on the globe. A bounding box rather than a point-in-polygon: enough to separate fifty states. */
  const outside = usNames.filter((n) => { const b = stByName.get(US[n][2]).box, c = US[n]; return c[0] < b[0] - 0.3 || c[0] > b[2] + 0.3 || c[1] < b[1] - 0.3 || c[1] > b[3] + 0.3; });
  ok(outside.length === 0, "every dot sits inside its own state", outside.join(", "));

  /* THE WORLD LAYER, which the second geography collection shades. */
  const WG = FZ.world.keys, WCAP = dots("world"), wgNames = new Set(WG.map((c) => c.n));
  ok(WG.length > 200, "the world layer carries the world's countries and territories", WG.length);
  ok(Object.keys(WCAP).length > 200, "…and a capital for most of them", Object.keys(WCAP).length);
  ok(Object.keys(WCAP).every((n) => Array.isArray(WCAP[n]) && WCAP[n].length === 3 && isFinite(WCAP[n][0]) && isFinite(WCAP[n][1])), "every world capital has a finite coordinate");
  const wOrphan = Object.keys(WCAP).filter((n) => !wgNames.has(WCAP[n][2]));
  ok(!wOrphan.length, "every world capital names a country the layer actually has", wOrphan.slice(0, 5).join(", "));

  /* THE LAYERS, KEYED AS app.js KEYS THEM. Each card is checked against ITS OWN layer's shapes and points. */
  /* the third layer: China's provincial-level divisions. Its point table is DELIBERATELY short of four divisions (Beijing, Shanghai, Tianjin and Chongqing are cities that are themselves divisions), which is
     asserted below rather than left to read as a gap. */
  const CP = FZ["china-provinces"].keys, CPCAP = dots("china-provinces"), cpNames = new Set(CP.map((p) => p.n));
  ok(CP.length === 31, "the china-provinces layer carries the census's 31 provincial-level divisions", CP.length);
  ok(Object.keys(CPCAP).length === 27, "…and 27 provincial capitals, not 31", Object.keys(CPCAP).length);
  ok(["Beijing", "Shanghai", "Tianjin", "Chongqing"].every((m) => cpNames.has(m) && !Object.values(CPCAP).some((v) => v[2] === m)),
     "...the four missing are the municipalities, whose shape would be their own answer");
  const cpOrphan = Object.keys(CPCAP).filter((n) => !cpNames.has(CPCAP[n][2]));
  ok(!cpOrphan.length, "every China capital names a division the layer actually has", cpOrphan.slice(0, 5).join(", "));

  /* the fourth layer: Russia's federal subjects. Its point table is DELIBERATELY short of three subjects — Moscow and Saint Petersburg are cities that are themselves subjects, and Abakan is refused because
     Natural Earth draws it outside its own republic — which is asserted below rather than left to read as a gap. */
  const RS = FZ["russia-subjects"].keys, RCEN = dots("russia-subjects"), rsNames = new Set(RS.map((s) => s.n));
  ok(RS.length === 83, "the russia-subjects layer carries the 83 subjects with an ISO 3166-2:RU code", RS.length);
  ok(Object.keys(RCEN).length === 80, "…and 80 administrative centres, not 83", Object.keys(RCEN).length);
  ok(["Moscow", "Saint Petersburg"].every((m) => rsNames.has(m) && !Object.values(RCEN).some((v) => v[2] === m)),
     "...two of the three missing are the cities of federal significance, whose shape would be their own answer");
  ok(rsNames.has("Khakassia") && !Object.values(RCEN).some((v) => v[2] === "Khakassia"),
     "...and the third is Khakassia, whose published capital falls outside the source's own polygon");
  const rOrphan = Object.keys(RCEN).filter((n) => !rsNames.has(RCEN[n][2]));
  ok(!rOrphan.length, "every Russian centre names a subject the layer actually has", rOrphan.slice(0, 5).join(", "));

  /* the card words the engine's window prints come from the same table: a state is a "state", a country a "country" */
  ok(FZ["us-states"].what === "state" && FZ.world.what === "country" && FZ["china-provinces"].what === "province" && FZ["russia-subjects"].what === "federal subject", "each layer carries the singular its card prints");

  /* the fifth layer (2026-11-14): India's 28 states and 8 union territories — NOT in layers.json (v1's snapshot) but in the lazy atlas/data/admin1.bin (docs/atlas-v2-admin1-layer.md), so its keys and dots are
     read from the generated atlas/data/card-faces.js. Its seats are FETCHED (admin1-capitals.json, Wikidata); two units have no card of their own capital (Delhi and Chandigarh, gin-519 and gin-531), and one seat stands
     OUTSIDE the units it serves by fact — Chandigarh, the capital of Punjab and of Haryana, is a union territory of its own — which is asserted here, never left to read as a misfiled dot. */
  const cfWin = {}; new Function("window", fs.readFileSync(path.join(ROOT, "atlas", "data", "card-faces.js"), "utf8"))(cfWin);
  const CFI = cfWin.ATLAS_CARD_FACES.layers["india-states"] || {}, INCAP = cfWin.ATLAS_CARD_FACES.dots["india-states"] || {}, inNames = new Set(Object.keys(CFI));
  ok(inNames.size === 36, "the india-states layer carries the 36 units with an ISO 3166-2:IN code (28 states, 8 union territories)", inNames.size);
  ok(Object.values(CFI).every((r) => /^adm1:ind:in-[a-z]{2}$/.test(r[0])), "…each joined to an admin1.bin entity (adm1:ind:in-xx), never a core one");
  ok(Object.values(CFI).every((r) => r[1] >= r[3] && r[1] <= r[5] && r[2] >= r[4] && r[2] <= r[6]), "…and each label point lies inside its unit's box");
  ok(Object.keys(INCAP).length === 34, "…and 34 seats (35 units with a capital, Chandigarh serving three)", Object.keys(INCAP).length);
  const inOrphan = Object.keys(INCAP).filter((n) => !inNames.has(INCAP[n][2]));
  ok(!inOrphan.length, "every Indian seat names a unit the layer actually has", inOrphan.join(", "));
  const capsIN = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "atlas-build", "admin1-capitals.json"), "utf8")).countries.IND;
  const specIN = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude", "atlas-build", "admin1-spec.json"), "utf8")).countries.find((c) => c.a3 === "IND");
  const seatsOut = specIN.units.filter((u) => capsIN[u.iso] && capsIN[u.iso].inUnit).map((u) => u.name + " → " + capsIN[u.iso].name);
  ok(seatsOut.join(", ") === "Punjab → Chandigarh, Haryana → Chandigarh" && INCAP.Chandigarh[2] === "Chandigarh", "the one seat outside its units is Chandigarh, filed under the union territory it stands in", seatsOut.join(", "));
  const inOut = Object.keys(INCAP).filter((n) => { const b = CFI[INCAP[n][2]], c = INCAP[n]; return c[0] < b[3] - 0.05 || c[0] > b[5] + 0.05 || c[1] < b[4] - 0.05 || c[1] > b[6] + 0.05; });
  ok(inOut.length === 0, "every Indian seat sits inside its own unit's box (check-admin1.js proves it inside the face)", inOut.join(", "));
  const seatOfIN = new Map(); for (const u of specIN.units) if (capsIN[u.iso] && capsIN[u.iso].inUnit) { const l = seatOfIN.get(capsIN[u.iso].name) || []; l.push(u.name); seatOfIN.set(capsIN[u.iso].name, l); }

  const LAYERS = {
    "us-states": { shapes: new Set(names("us-states")), points: US, what: "state" },
    world: { shapes: wgNames, points: WCAP, what: "country" },
    "china-provinces": { shapes: cpNames, points: CPCAP, what: "province" },
    "russia-subjects": { shapes: rsNames, points: RCEN, what: "federal subject" },
    "india-states": { shapes: inNames, points: INCAP, what: "state or union territory", seatOf: seatOfIN },
    /* Japan's 47 prefectures (2026-12-10): the lazy admin-1 file's second country, the same shape as India's (docs/japan-geography-card-plan.md) */
    "japan-prefectures": { shapes: new Set(Object.keys(cfWin.ATLAS_CARD_FACES.layers["japan-prefectures"] || {})), points: cfWin.ATLAS_CARD_FACES.dots["japan-prefectures"] || {}, what: "prefecture" },
    /* the sixth layer (2026-11-19): the states of the past, read off history.bin into card-faces.js — no dot table; its own suite is test-past-states.js (docs/map-cards.md, last section) */
    "past-states": { shapes: new Set(Object.keys(cfWin.ATLAS_CARD_FACES.layers["past-states"] || {})), points: {}, what: "state" },
  };

  const dwin = {};
  new Function("window", fs.readFileSync(path.join(ROOT, "data.js"), "utf8"))(dwin);
  const cards = dwin.CARD_DATA || [];
  const maps = cards.filter((c) => c.map);
  const MPL = require("./map-places.js"), MPJ = MPL.loadJoin(), PLACES_OF = {};
  for (const c of require("./card-io.js").loadCards().cards) if (c.places) PLACES_OF[c.id] = c.places;
  ok(maps.length > 0, "data.js carries map cards", maps.length);
  maps.forEach((c) => {
    const L = LAYERS[c.map.layer];
    ok(!!L, c.id + ": names a known layer", c.map.layer);
    if (!L) return;
    /* `key` may be a LIST where the layer files one place as several polygons (Cyprus is three). Every
       name has to resolve: a card shading two of three draws perfectly and asks about a shape that is not
       the country. */
    // the keys the card shades: its authored `map.key`, else its places through card-faces.js (map-places.js, 2026-11-15; the places are heavy, so through card-io)
    const mkeys = MPL.mapKeys(Object.assign({}, c, { places: PLACES_OF[c.id] }), MPJ);
    ok(mkeys.length > 0 && mkeys.every((k) => L.shapes.has(k)), c.id + ": every key is a " + L.what + " the layer actually has", mkeys.join(", "));
    ok(mkeys.every((k) => String(k).indexOf("|") < 0), c.id + ": no key contains the pipe the renderer joins them with");
    /* A map card carries NO extra phrasings. The other two would have to describe the same shape in two
       more ways, which is either the same sentence or a different question about a different thing. */
    ok(!c.questions || !c.questions.length, c.id + ": carries no extra phrasings");
    /* A CAPITAL CARD NAMES ITS DOT, and the dot must be in the state the same card shades — otherwise the
       card shades one state and points at a city in another, which is a wrong answer rather than a broken
       one. The third assertion is the one nothing else can make: the ANSWER has to be the dot, or the card
       lights up a city and asks about the state around it. */
    if (c.map.dot) {
      const P = L.points[c.map.dot];
      ok(!!P, c.id + ": its dot is a capital the layer actually has", c.map.dot);
      ok(P && (mkeys.indexOf(P[2]) >= 0 || (L.seatOf && (L.seatOf.get(c.map.dot) || []).some((u) => mkeys.indexOf(u) >= 0))), c.id + ": …in the " + L.what + " the card shades (or its seat by fact, outside it)", P && P[2]);
      /* THE DOT'S LABEL MAY CARRY A DISAMBIGUATOR THE ANSWER DOES NOT, and three cards on the shelf are
         exactly that: a city-state whose capital shares the country's name. Natural Earth files them as
         "Djibouti City", "Luxembourg City" and "City of San Marino" — the label a MAP needs, so that the
         dot and the country are told apart — where the card asks for the city's own name. So the test is
         equality OR the dot being the answer with the word "City" added at one end, which admits those
         three and cannot admit a card pointing at a different city: no two capitals in the table differ
         only by that word. */
      const dotBare = String(c.map.dot).replace(/^City of /, "").replace(/ City$/, "");
      /* AND THE ANSWER WRITES "Saint" IN FULL WHERE THE DOT'S KEY ABBREVIATES IT (docs/card-authoring.md, 2026-11-13, on request: "Saint is written in full in a
         name … never St or St."). The dot's key is Natural Earth's spelling, generated (`St. Paul`); the card's answer is prose and follows the later rule
         (`Saint Paul`, geo-517) — which this assertion, written when the deck was aligned on the data's spelling (docs/geography-card-plan.md "`Ohio` AND
         `St._Paul`"), refused. So: equality, OR the answer with every whole word "Saint" abbreviated to "St." being the dot — and then the answer may NOT
         itself carry "St." or "St", which is the rule's own half. It cannot admit a different city: no two capitals differ only by that word's spelling. */
      const ansSt = (c.answerText || "").trim(), saintOK = /\bSaint\b/.test(ansSt) && !/\bSt\.?(\s|$)/.test(ansSt) && ansSt.replace(/\bSaint\b/g, "St.") === c.map.dot;
      ok(saintOK || (c.answerText || "").trim() === c.map.dot || (c.answerText || "").trim() === dotBare || (P && P[3] && (c.answerText || "").trim() === P[3]),
        c.id + ": …and the answer is that city", c.answerText + " / " + c.map.dot);
    }
  });
  const dotted = maps.filter((c) => c.map.dot);
  ok(dotted.length > 0, "the deck carries at least one capital card", dotted.length);
  // a state card must NOT carry one: the shape is the whole question there, and a dot would answer it
  ok(maps.filter((c) => !c.map.dot).length > 0, "…and at least one card whose question is the shape alone");
  const withFacts = cards.filter((c) => c.facts && c.facts.length);
  ok(withFacts.length > 0, "map cards carry a facts box", withFacts.length);
  withFacts.forEach((c) => {
    ok(c.facts.every((f) => Array.isArray(f) && f.length === 2 && typeof f[0] === "string" && typeof f[1] === "string"), c.id + ": facts are [label, value] string pairs");
    ok(c.facts.every((f) => !/[<>]/.test(f[0] + f[1])), c.id + ": facts are plain text");
  });

  /* THE SERIALIZER'S WHITELIST. data.js is rewritten in full by an admin edit, so a field the serializer
     does not name is stripped from every card at once — which is how `difficulty` and `undatable` were
     lost for a run. Read out of app.js by text, so it cannot drift from what ships. */
  sect("2. serializeCardData and the game filter");
  const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const ser = app.slice(app.indexOf("function serializeCardData"), app.indexOf("function serializeCardData") + 3000);
  ok(/o\.map\s*=\s*c\.map/.test(ser), "serializeCardData carries `map` through");
  ok(/o\.facts\s*=\s*c\.facts/.test(ser), "serializeCardData carries `facts` through");
  const rev = app.slice(app.indexOf("function revertCard"), app.indexOf("function revertCard") + 2200);
  ok(/\.map\s*=\s*p\.map/.test(rev), "revertCard restores `map`");
  ok(/\.facts\s*=\s*p\.facts/.test(rev), "revertCard restores `facts`");
  /* THE PREDICATE, NOT A FIXED WINDOW OF BYTES. This read a 900-character slice from the function's
     name, which is a window the function's own COMMENT can grow past — and did, in Sep 2026, when the
     flag card was added to that comment and the assertion started reporting a rule that was still
     there. A slice keyed on the line that does the work cannot drift that way. */
  const gline = (app.match(/^\s*availableCardIdSet\(\)\.forEach\(\(id\) => \{ const c = cardById\(id\);.*$/m) || [""])[0];
  ok(/!cardMapSpec\(/.test(gline), "gameCardIdSet excludes map cards", gline.slice(0, 120));
  /* Phase 5: the map layers' shape bundles (usstates with lakes.js riding on it, world, chinaprov, russubj) are retired with their files; the Great Lakes are water the engine draws from water.bin (checked in a window,
     test-atlas-windows.js sections 5 and 7). What stays pinned here is the other half of "lazy": nothing of a window is in the eager path, and the engine's bundle is the lazy one that carries it. */
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  ok(!/<script[^>]+(us-states|world|china-provinces|russia-subjects|world-capitals|us-cities|lakes)\.js/.test(indexHtml), "none of the retired shape files is in index.html");
  ok(!/<script[^>]+atlas\/atlas-(embed|windows)\.js/.test(indexHtml), "the engine's window code is NOT in index.html's eager path");
  const eb = /atlas2embed:\s*\{\s*files:\s*\[([^\]]*)\]/.exec(app);
  ok(eb && /"atlas\/atlas-embed\.js"/.test(eb[1]) && /"atlas\/atlas-windows\.js"/.test(eb[1]), "atlas-embed.js and atlas-windows.js are registered as the lazy atlas2embed bundle");
  ok(!/\busstates:\s*\{/.test(app) && !/\bchinaprov:\s*\{/.test(app), "…and the retired shape bundles are no longer registered");

  /* THE LOCATOR'S DATA (Aug 2026, on request). A globe at the FOOT of a card whose answer is a place. It
     rides in the same whitelist and is lost the same way — a field the serializer does not name is
     stripped from every card on the next admin keystroke. The coordinate is FETCHED by
     .claude/add-locators.js and never typed, so what is checked here is that what shipped is a coordinate
     at all: a `[0, 0]` is what a failed fetch leaves behind, and it draws a perfectly good globe with a
     dot in the Gulf of Guinea. */
  const withLoc = cards.filter((c) => c.locator);
  ok(withLoc.length > 20, "cards carry a locator", withLoc.length + " of " + cards.length);
  withLoc.forEach((c) => {
    const l = c.locator;
    ok(Array.isArray(l.at) && l.at.length === 2 && isFinite(l.at[0]) && isFinite(l.at[1]) &&
      Math.abs(l.at[0]) <= 180 && Math.abs(l.at[1]) <= 90 && (l.at[0] !== 0 || l.at[1] !== 0),
      c.id + ": the locator is a real coordinate", JSON.stringify(l.at));
    /* CHANGED 2026-12-22: a locator that marks SEVERAL places, an area or routes and singles none out carries an empty `name` on purpose (docs/map-cards.md, Lomekwi:
       "the locator's own `name` is empty, so all four regions are the same italic `also` labels"; wh-035's range, wh-042's routes, wh-051's ice sheets): the window then
       names nothing at its centre (atlas-windows.js) and the place is named by the legend's `note`. So: a name, or a note over something that is really drawn, every
       `also` place of it named. */
    const said = String(l.note || "").replace(/<[^>]*>/g, "").trim(), drawn = [].concat(l.also || [], l.area || [], l.routes || []);
    ok(String(l.name || "").trim().length > 0 || (said.length > 20 && drawn.length > 0 && (l.also || []).every((a) => String(a.name || "").trim())),
      c.id + ": …and names the place it marks (or, with no one place, its several places and a legend note)", JSON.stringify({ name: l.name, note: said.slice(0, 60), drawn: drawn.length }));
    if (!l.ask && l.also && l.also.length) {
      ok(said || l.also.every((a) => /^(birth|death|capital|site)$/.test(a.role)),
        c.id + ": additional places have roles or an explanatory map note");
    }
  });
  ok(/o\.locator\s*=\s*c\.locator/.test(ser), "serializeCardData carries `locator` through");
  ok(/\.locator\s*=\s*p\.locator/.test(rev), "revertCard restores `locator`");

  /* AN ORGANISATION'S MEMBERS (`card.members`, Oct 2026): the window's targets are names in the `world`
     layer, and ONE name the layer does not carry turns the whole window into the plain sentence. */
  const world = new Set(names("world"));
  const withMem = cards.filter((c) => c.members);
  ok(withMem.length >= 1, "a card carries members (the League of Nations)", withMem.length);
  withMem.forEach((c) => {
    const m = c.members, keys = Array.isArray(m.keys) ? m.keys : [];
    /* `members.areas` (2026-11-20, us-084): a generated set of areas in shades instead of member countries — the set's file exists, carries its parts
       (build-area-sets.js --check holds the file itself), and the card names a shade for the parts it DRAWS: the set's first n parts, n = the shades it names
       (atlas-windows.js `data-map-areas-n`). Since 2026-11-26 (on request: "Remove the former Oklahoma territories from the atlas") us-084 names ONE shade and
       the window draws today's reservations alone; "a shade for each part" (two) was the rule of 2026-11-20 and went red. Asserted now: one to parts.length
       shades, every one named — and us-084 exactly one, whose part is the set's first, "current". */
    const ar = m.areas;
    if (ar) {
      const file = path.join(ROOT, "atlas", "data", String(ar.set || "") + ".js"), W = {};
      ok(/^[a-z0-9-]+$/.test(String(ar.set || "")) && fs.existsSync(file), c.id + ": its `areas.set` is a generated file under atlas/data/", ar.set);
      if (fs.existsSync(file)) new Function("window", fs.readFileSync(file, "utf8"))(W);
      const A = W.ATLAS_AREA_SETS && W.ATLAS_AREA_SETS[ar.set];
      /* CHANGED 2026-12-22: the parts are the set's own (build-area-sets.js SETS), not always two: us-048's `lakota-reservations` (4d10f9e6) has one, "current";
         us-084's still has two, today's and the former Oklahoma ones. */
      ok(!!A && A.parts.length === (ar.set === "us-reservations" ? 2 : 1) && A.parts[0].id === "current" && A.parts.every((p) => p.rings.length > 0), c.id + ": …which defines its parts, today's first", A ? A.parts.map((p) => p.id + " " + p.rings.length).join(", ") : "none");
      ok(Array.isArray(ar.shades) && ar.shades.length >= 1 && !!A && ar.shades.length <= A.parts.length && ar.shades.every((s) => String((s && s.name) || "").trim()), c.id + ": …and the card names a shade for each part it draws (the set's first n parts)", JSON.stringify(ar.shades));
      if (c.id === "us-084") ok(Array.isArray(ar.shades) && ar.shades.length === 1 && !!A && A.parts[0].id === "current" && /today/i.test(ar.shades[0].name), "us-084: …one shade, today's reservations — Oklahoma's former ones are not drawn (2026-11-26)", JSON.stringify(ar.shades));
      ok(fs.readFileSync(path.join(ROOT, "app.js"), "utf8").indexOf('"area:' + ar.set + '": { files: ["atlas/data/' + ar.set + '.js"] }') >= 0, c.id + ": …and app.js has its lazy bundle `area:" + ar.set + "`");
    }
    ok(String(m.name || "").trim().length > 0 && (keys.length > 0 || !!ar), c.id + ": the members block names its group and lists countries (or a set of areas)");
    const lay = m.layer && FZ[m.layer] ? new Set(names(m.layer)) : world;   // `members.layer` (2026-10-30): another map-card layer's names
    ok(!m.layer || !!FZ[m.layer], c.id + ": its `layer` is a map-card layer", m.layer);
    const missing = keys.filter((k) => !lay.has(k));
    ok(!missing.length, c.id + ": every member is a name of its layer", missing.join(", "));
    ok(new Set(keys).size === keys.length, c.id + ": …and none is listed twice");
  });
  ok(/o\.members\s*=\s*c\.members/.test(ser), "serializeCardData carries `members` through");
  ok(/\.members\s*=\s*p\.members/.test(rev), "revertCard restores `members`");
}

/* ---- the browser half ---- */
async function browserChecks(page) {
  const errs = [];
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });
  page.on("pageerror", (e) => errs.push("PAGEERROR " + e.message));

  /* Land on one card, by seeding the study session record the way a reload restores one. `n` is a cache
     buster in the QUERY and it is load-bearing: a goto differing only in the #fragment is a same-document
     navigation, so boot never runs, the seeded record is never read and the second call in this file
     silently studies the first call's card. The app ignores unknown query parameters. */
  /* WAIT FOR THE PAGE GHOST TO GO before reading anything off the card. Boot renders home and then
     routes to study, which is a same-document render, so `makePageGhost` lays a CLONE of the outgoing
     page over the stage for PAGE_GHOST_MS + 60 and every `.mc-canvas` query below can see two of them.
     Both ways it fails are silent-looking and neither is a fault in the site: a strict-mode locator
     throws "resolved to 2 elements", and a `querySelector` may pick the ghost's canvas — which is a
     clone, so it carries NO PIXELS and `toDataURL()` reads back an empty map. A plain 250ms sleep was
     racing the 260ms fade and started losing the moment `usstates` gained a second file to fetch. */
  const settle = async () => {
    await page.waitForFunction(() => !document.querySelector(".page-ghost"), null, { timeout: 5000 });
    await page.waitForTimeout(250);
  };
  let visit = 0;
  const study = async (id) => {
    await page.addInitScript((cid) => {
      localStorage.setItem("folio_tour_v1", "1");
      localStorage.setItem("folio_atlas_tour_v1", "1");
      localStorage.setItem("folio_library_tour_v1", "1");
      sessionStorage.setItem("folio_study_v1", JSON.stringify({ scope: { type: "card", id: cid }, queue: [cid], id: cid, qi: 0, rev: false, studied: 0 }));
    }, id);
    await page.goto("http://localhost:" + PORT + "/?c=" + (++visit) + "#study");
    await page.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h._folioMap && h._folioMap.ready(); }, null, { timeout: 20000 });
    await settle();
  };
  /* A LOCATOR CARD HAS NO WINDOW ON ITS FRONT, so `study` above — which waits for a mounted `.map-card` —
     times out on one. This lands on the card, reveals it, and waits for the window the ANSWER carries. */
  const studyReveal = async (id) => {
    await page.addInitScript((cid) => {
      localStorage.setItem("folio_tour_v1", "1");
      localStorage.setItem("folio_atlas_tour_v1", "1");
      localStorage.setItem("folio_library_tour_v1", "1");
      sessionStorage.setItem("folio_study_v1", JSON.stringify({ scope: { type: "card", id: cid }, queue: [cid], id: cid, qi: 0, rev: false, studied: 0 }));
    }, id);
    await page.goto("http://localhost:" + PORT + "/?c=" + (++visit) + "#study");
    await page.waitForSelector("#reveal-btn", { timeout: 20000 });
    await page.evaluate(() => document.querySelector("#reveal-btn").click());
    await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap && h._folioMap.ready(); }, null, { timeout: 20000 });
    await settle();
  };

  /* PHASE 5: the former section 3 (a sweep that copied the earlier window's fit formula over window.US_STATES and pinned five expressions of its code in app.js) is DELETED: the formula, the rings and the code
     are gone. The fit of all 51 states is swept through the real windows by test-atlas-windows.js section 6 (the engine's actual zoom and card-faces box, the drawn outline measured). */
  sect("4. the map is a map: it turns, it zooms, and it selects nothing");
  await study("geo-004");   // Rhode Island — the deepest ordinary zoom in the deck
  const clue = await page.locator(".map-card").first().evaluate((h) => h.previousElementSibling.innerText);
  ok(/shad.*state/i.test(clue) && !/Rhode Island/i.test(clue), "the caption above the question explains the shading without naming the state", clue);
  const v0 = await page.evaluate(() => document.querySelector(".map-card")._folioMap.view());
  ok(v0.zoom > 20, "Rhode Island opens zoomed in on itself", Math.round(v0.zoom));
  ok(Math.abs(v0.lon + 71.5) < 1 && Math.abs(v0.lat - 41.6) < 1, "…and centred on it", v0.lon + " " + v0.lat);

  const box = await page.locator(".mc-canvas").boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 70, box.y + box.height / 2 + 30, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(200);
  const v1 = await page.evaluate(() => document.querySelector(".map-card")._folioMap.view());
  ok(v1.lon !== v0.lon || v1.lat !== v0.lat, "dragging turns the globe", JSON.stringify(v1));
  ok(Math.abs(v1.zoom - v0.zoom) < 1e-6, "…and does not zoom it");

  ok(await page.locator('.map-card [data-mc="in"]').isVisible() && await page.locator('.map-card [data-mc="out"]').isVisible(), "both zoom buttons are visible");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, -240);
  await page.waitForTimeout(150);
  const v2 = await page.evaluate(() => document.querySelector(".map-card")._folioMap.view());
  ok(v2.zoom > v1.zoom, "the wheel zooms in", Math.round(v2.zoom));
  await page.mouse.wheel(0, 480);
  await page.waitForTimeout(150);
  const v3 = await page.evaluate(() => document.querySelector(".map-card")._folioMap.view());
  ok(v3.zoom < v2.zoom, "…and out", Math.round(v3.zoom));
  await page.click('.mc-btn[data-mc="home"]');
  await page.waitForTimeout(150);
  const v4 = await page.evaluate(() => document.querySelector(".map-card")._folioMap.view());
  ok(Math.abs(v4.lon - v0.lon) < 1e-6 && Math.abs(v4.lat - v0.lat) < 1e-6 && Math.abs(v4.zoom - v0.zoom) < 1e-6, "recentre puts it back exactly where it opened", JSON.stringify(v4));

  /* NOTHING IS SELECTABLE. A plain click on the map must open no country panel and shade nothing extra —
     the Atlas's own behaviour is precisely what this window must not have. */
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(200);
  ok(!(await page.$(".country-pop:not([hidden])")), "clicking the map opens no place panel");
  ok(!(await page.$(".gloss-win")), "clicking the map opens no popup of any kind");

  // touch-action:none is what lets a finger drag the globe instead of scrolling the card away
  ok((await page.evaluate(() => getComputedStyle(document.querySelector(".mc-canvas")).touchAction)) === "none", "the canvas claims its own touches");

  /* THE SHADED PLACE IS THE ATLAS'S OWN GOLD, and this is the assertion that keeps it so. `TINT_SEL` was
     inside the Atlas's closure and the card had a gold of its own; hoisting it to module scope is what
     makes them one colour, and nothing on screen would report the two drifting apart again — a card and
     the Atlas are never on screen together, so a second copy would simply be a slightly different gold
     nobody could see was wrong. The expected value is read out of app.js rather than written down here,
     for the reason test-tour.js reads a button's label out of app.js: a literal in a test pins today's
     value instead of the rule. Both halves are needed — one TINT_SEL (a re-copied local inside the
     Atlas closure would shadow the module one silently) and the canvas actually painting it. */
  const APP = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const tints = APP.match(/const TINT_SEL = \{[^}]*\}/g) || [];
  ok(tints.length === 1, "app.js defines the selection gold exactly once", tints.length);
  const tintM = /const TINT_SEL = \{\s*rgb:\s*"([\d,]+)",\s*fillA:\s*([\d.]+),\s*line:\s*"rgba\((\d+),(\d+),(\d+)/.exec(APP);
  ok(!!tintM, "…as a triple, a fill alpha and an outline colour");
  if (tintM) {
    const RGB = tintM[1].split(",").map(Number), FILL_A = Number(tintM[2]), LINE = [+tintM[3], +tintM[4], +tintM[5]];
    /* Every colour covering a real area, commonest first — plus the pixel at the CENTRE of the window,
       which on a fitted map card is inside the shaded shape by construction: `fitTarget` centres the view
       on the target's own label point, and Natural Earth's label point is inside its polygon. That is
       what makes the fill readable exactly, with no guessing at which histogram entry it is. */
    /* THE WINDOW'S RELIEF AND BIOMES ARE SWITCHED OFF FOR THIS READING (2026-12-06). A new reader's window has the relief on (2026-11-22, atlas-embed.js
       `reliefSetting`) and the biome tint on (2026-12-05), and over a hillshade the shaded place is a multiply (Spotlight (7), 2026-12-04) — so the land under the
       centre pixel is no one colour and "TINT_SEL at fillA over the map's own land colour" has nothing to be solved for (it read 230,156,63 ⇒ under 172,105,103).
       The rule is the flat map's; the two buttons' own calls give it that map, and every assertion below is as it was. */
    {
      const d0 = await page.evaluate(() => window.AtlasEmbed.stats().draws);
      await page.evaluate(() => { window.AtlasEmbed.setWindowRelief(false); window.AtlasEmbed.setWindowBiome(false); });
      await page.waitForFunction((n) => window.AtlasEmbed.stats().draws > n && document.querySelector(".map-card")._folioMap.settled(), d0, { timeout: 60000 }).catch(() => {});
      await page.waitForTimeout(400);
      const sw = await page.evaluate(() => { const P = document.querySelector(".map-card")._folioMap.probe(); return P ? [!!P.spec.layers.relief, !!P.spec.layers.biome] : null; });
      ok(!!sw && sw[0] === false && sw[1] === false, "the window's Relief and Biomes switches turn both off for the tint reading", JSON.stringify(sw));
    }
    const shot = await page.evaluate(() => {
      const cv = document.querySelector(".mc-canvas"), g = cv.getContext("2d");
      const d = g.getImageData(0, 0, cv.width, cv.height).data, seen = new Map();
      for (let i = 0; i < d.length; i += 4) { const k = d[i] + "," + d[i + 1] + "," + d[i + 2]; seen.set(k, (seen.get(k) || 0) + 1); }
      const mid = g.getImageData((cv.width / 2) | 0, (cv.height / 2) | 0, 1, 1).data;
      return {
        bulk: [...seen].filter(([, n]) => n > 300).map(([k, n]) => ({ c: k.split(",").map(Number), n: n })).sort((a, b) => b.n - a.n),
        mid: [mid[0], mid[1], mid[2]],
      };
    });
    const bulk = shot.bulk;

    /* THE OUTLINE IS THE EXACT COLOUR `TINT_SEL.line` NAMES. It is painted at full opacity over the tint,
       so it is the one part of the treatment comparable against app.js as a literal triple — and it is
       what goes if somebody replaces the Atlas's brighter stroke with a darkened edge of the card's own,
       which is precisely what this card did for a day. */
    const line = bulk.find((e) => e.c[0] === LINE[0] && e.c[1] === LINE[1] && e.c[2] === LINE[2]);
    ok(!!line, "the shaded place is outlined in the Atlas's own stroke colour", bulk.slice(0, 6).map((e) => e.c.join(",")).join(" / "));
    ok(line && line.n > 300, "…over a real edge rather than a few stray pixels", line && line.n);

    /* AND THE FILL IS A TINT RATHER THAN A SOLID, which is the half a colour check alone cannot see: a
       solid fill is the right HUE and the wrong treatment, and that is exactly the difference the reader
       reported. It cannot be asserted as a literal, since the tint is composited over the land under it
       and that IS a theme token — so the land is SOLVED for out of the blend and then required to be a
       real bulk colour on this canvas.
       TWO EARLIER VERSIONS OF THIS PASSED ON A SOLID FILL and both are worth not repeating. Picking the
       fill out by how WARM it is skips it entirely — a 24% tint is nothing like as saturated as the solid
       gold it replaced (`r - b` falls from 209 to 54) — so the check measured an antialiased fringe.
       SEARCHING the histogram for any pair satisfying the blend is worse: the outline's `shadowBlur` glow
       lays the same gold over the land at every alpha there is, so some pair always satisfies it. The
       centre pixel is the shaded shape itself and admits neither. */
    const fill = shot.mid;
    ok(!fill.every((v, i) => v === RGB[i]), "the shaded place is a translucent tint, not a solid fill", fill.join(","));
    /* THE LAND IS NO LONGER SOLVED FOR OUT OF THE BLEND (2026-12-06), for two reasons that both date from Spotlight and Monochrome (docs/atlas.md §2, 2026-12-04/05).
       (1) fillA is 0.7 where it was 0.24: dividing by 1 − fillA turns one level of rounding in the fill into 3.3 levels of "land" (246,191,101 solved to
       225,221,229 against a land of 225,224,230, outside the ±2 this allowed). (2) the bare land is no bulk colour of the canvas any more: every country round
       the shaded one is the ONE grey over it. So the same rule is asserted FORWARD, and tighter: the centre pixel is TINT_SEL.rgb at TINT_SEL.fillA over the
       engine's own land colour (`hub.landRGB()`), ±1 a channel — and that land is tied to THIS canvas by its commonest ground: a bulk colour that is the one
       grey (atlas.js `greyOf`: the mean luminance of SLOT_DAY, a quarter toward the land) at SLOT_ALPHA over the same land, ±1. */
    const ATLAS_SRC = fs.readFileSync(path.join(ROOT, "atlas", "atlas.js"), "utf8"), mSlots = /const SLOT_DAY = (\[[^\]]+\]);/.exec(ATLAS_SRC), mSlotA = /const SLOT_ALPHA = ([\d.]+),/.exec(ATLAS_SRC);
    ok(!!mSlots && !!mSlotA, "atlas.js names the day slots and the slot alpha the grey is made of");
    const hubLand = await page.evaluate(() => window.AtlasEmbed.hub().landRGB().map((v) => v * 255));
    const want = hubLand.map((v, i) => v + (RGB[i] - v) * FILL_A);
    const land = fill.every((v, i) => Math.abs(v - want[i]) <= 1) ? { c: hubLand.map(Math.round) } : null;
    ok(!!land, "…of exactly TINT_SEL.rgb at TINT_SEL.fillA over the map's own land colour",
      fill.join(",") + " against " + want.map((v) => Math.round(v)).join(",") + " = the tint over land " + hubLand.map((v) => Math.round(v)).join(","));
    if (mSlots && mSlotA) {
      const S = JSON.parse(mSlots[1]).map((h) => [1, 3, 5].map((j) => parseInt(h.substr(j, 2), 16))); let lum = 0; for (const c of S) lum += 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; lum /= S.length;
      const grey = hubLand.map((v) => { const g = lum + (v - lum) * 0.25; return v + (g - v) * Number(mSlotA[1]); });
      const ground = bulk.find((e) => e.c.every((v, i) => Math.abs(v - grey[i]) <= 1));
      ok(!!ground && ground.n > 500, "…and that land is this canvas's own: the countries round the shaded one are the one grey over it, a real area", grey.map((v) => Math.round(v)).join(",") + (ground ? " × " + ground.n : " — no such colour on the canvas: " + bulk.slice(0, 5).map((e) => e.c.join(",")).join(" / ")));
    }
    const area = bulk.find((e) => e.c.every((v, i) => v === fill[i]));
    ok(area && area.n > 500, "…over a real area of the window rather than a hairline", area && area.n);
  }

  sect("5. the answer: the name, the facts box and the citations");
  const before = await page.evaluate(() => document.querySelector(".map-card canvas").toDataURL().length);
  await page.evaluate(() => { const b = document.querySelector("#reveal-btn"); if (b) b.click(); });
  await page.waitForTimeout(500);
  const back = await page.evaluate(() => ({
    answer: (document.querySelector(".answer .val") || {}).textContent,
    mapKept: !!document.querySelector(".map-card"),
    facts: [...document.querySelectorAll(".cf-tile")].map((t) => t.querySelector(".cf-k").textContent),
    factVals: [...document.querySelectorAll(".cf-tile")].map((t) => t.querySelector(".cf-v").textContent),
    sources: document.querySelectorAll(".src-item").length,
    markers: [...document.querySelectorAll("sup.fn")].map((s) => s.textContent),
    canvas: document.querySelector(".map-card canvas").toDataURL().length,
  }));
  ok(/Rhode Island/i.test(back.answer || ""), "the answer names the state", back.answer);
  ok(back.mapKept, "the map stays on the back of the card");
  ok(back.canvas !== before, "revealing repaints the map (it names what it was shading)");
  ok(back.facts.length >= 3, "the facts box has tiles", back.facts.join(" / "));
  ok(back.factVals.every((v) => v && v.trim()), "every fact tile has a value");
  ok(back.sources >= 5, "the card meets the five-source bar", back.sources);
  ok(back.markers.length >= 5, "the abstract carries footnote markers", back.markers.length);
  ok(back.markers.every((m) => /^\d+$/.test(m)), "every marker was numbered by wireFootnotes", back.markers.join(","));
  ok(Math.max(...back.markers.map(Number)) <= back.sources, "no marker points past the end of the source list");

  sect("6. the collection");
  await page.goto("http://localhost:" + PORT + "/#decks");
  await page.waitForTimeout(900);
  /* GEOGRAPHY IS A SECTION, NOT A COLLECTION — and this looked for a collection called "Geography" until
     Aug 2026, when the wrapper node of that name was PROMOTED on request: the heading is Geography and the
     collection under it is "United States" (`geo-us`), with its two decks directly inside. So the row is
     found through the section's own slot, `#collection-list-geo`, which is where `COLLECTION_SECTIONS`
     puts it and which cannot drift the way a text match on a title can. */
  const coll = await page.evaluate(() => {
    const slot = document.querySelector("#collection-list-geo");
    const g = slot && slot.querySelector(".collection");
    if (!g) return { found: false, slot: !!slot };
    return {
      found: true,
      title: (g.querySelector(".collection-title, .coll-title, h3") || {}).textContent || g.textContent.slice(0, 40),
      hue: getComputedStyle(g).getPropertyValue("--coll-bg").trim(),
      icon: !!g.querySelector(".coll-ic svg"),
      decks: [...g.querySelectorAll(".node-title, .deck-title")].map((n) => n.textContent.trim()).filter(Boolean),
    };
  });
  ok(coll.found, "the Geography SECTION holds a collection", JSON.stringify({ slot: coll.slot, title: coll.title }));
  ok(coll.icon, "…with an icon of its own");
  ok(/^#/.test(coll.hue || ""), "…and a hue of its own", coll.hue);

  /* 7. A CAPITAL IS A DOT. Shading Rhode Island and asking for Providence says only which state, which is
     what was reported — and the failure is silent twice over: a dot that never resolves leaves a card that
     is a perfectly good STATE card under a city's question, and a dot drawn but never named on the reveal
     leaves the reader looking at a gold speck nobody accounted for. So both ends are asserted, and the
     resolution is asserted as `mc-failed` NOT being set, since a missing capital table is exactly what
     would take the dot away without a word. */
  sect("7. a capital card puts a dot on its city");
  await study("geo-504");
  const dotState = await page.evaluate(() => ({
    failed: document.querySelector(".map-card").classList.contains("mc-failed"),
    attr: document.querySelector(".map-card").getAttribute("data-map-dot"),
    said: document.querySelector(".mc-canvas").getAttribute("aria-label") || "",
  }));
  ok(!dotState.failed, "the capital resolved against the layer's own table");
  ok(dotState.attr === "Providence", "the card carries its city", dotState.attr);
  ok(/providence/i.test(dotState.said) === false && /city|capital/i.test(dotState.said), "the canvas asks about a city without naming it", dotState.said);

  /* The dot is the Atlas's focus mark: the gold at FULL strength, where the shape around it is a tint. So
     the pure triple appearing in a small, round quantity is the dot and nothing else on the card — the
     outline is `TINT_SEL.line`, a different colour, and the fill is a blend of this one. */
  const dotPx = await page.evaluate((rgb) => {
    const cv = document.querySelector(".mc-canvas"), g = cv.getContext("2d");
    const d = g.getImageData(0, 0, cv.width, cv.height).data;
    const want = rgb.split(",").map(Number);
    let n = 0, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] === want[0] && d[i + 1] === want[1] && d[i + 2] === want[2]) {
        const p = i / 4, x = p % cv.width, y = (p / cv.width) | 0;
        n++; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
      }
    }
    return { n: n, w: maxx - minx, h: maxy - miny, dpr: cv.width / cv.getBoundingClientRect().width };
  }, /const TINT_SEL = \{\s*rgb:\s*"([\d,]+)"/.exec(APP)[1]);
  ok(dotPx.n > 30, "the city is painted on the globe at full strength", dotPx.n);
  ok(dotPx.w > 0 && dotPx.w <= Math.ceil(14 * dotPx.dpr) && dotPx.h <= Math.ceil(14 * dotPx.dpr), "…as a dot rather than a region", dotPx.w + "×" + dotPx.h);

  const dotBefore = await page.evaluate(() => document.querySelector(".mc-canvas").toDataURL().length);
  await page.evaluate(() => document.querySelector("#reveal-btn").click());
  await page.waitForTimeout(500);
  const dotBack = await page.evaluate(() => ({
    answer: (document.querySelector(".answer .val") || {}).textContent || "",
    png: document.querySelector(".mc-canvas").toDataURL().length,
  }));
  ok(/Providence/i.test(dotBack.answer), "the answer names the city, not the state", dotBack.answer);
  /* THE LABEL NAMES THE DOT AND NOT THE SHAPE. Reading a word back off a canvas means re-drawing it and
     comparing pixels, which is more machinery than the claim is worth; what is asserted instead is that
     the reveal repainted at all, plus the rule that decides WHICH name it writes — read out of app.js, so
     it cannot quietly go back to labelling the state on a card whose answer is the city.
     The name is wrapped in `gameCapFirst` since Aug 2026 (every place on a card's globe is capitalised,
     on request), which changes nothing on a map card — a state and a capital are already capitalised —
     but does change this line, so the pattern names it rather than being loosened to match anything. */
  ok(dotBack.png !== dotBefore, "the reveal repainted the map");
  const WIN = fs.readFileSync(path.join(ROOT, "atlas", "atlas-windows.js"), "utf8");   // the engine's window (Phase 5: the earlier window's expression `const nm = gameCapFirst(dot ? dot.n : target ? target.n : "")` is gone with it)
  ok(/const nm0 = gameCapFirst\(dot \? dot\.n : isMembers && host\.getAttribute\("data-map-name"\) \? host\.getAttribute\("data-map-name"\) : targets\.length \? targets\[0\]\.n : ""\)/.test(WIN), "the revealed label names the dot where there is one");

  /* 8. THE LOCATOR (Aug 2026, on request). A globe at the FOOT of a card whose answer is a place, saying
     where it is. It is not a map card — it has no shape to shade and no question to hold back — and the
     ways it can fail are all silent. A card whose `locator` the serializer forgot renders as a card that
     never had one. A canvas nobody mounted is a card that never had one. A window that resolved no place
     is a card that never had one. And the fault this section was written after is worse than any of them:
     `answerFlag` called `sanitizeUrl` with one argument, which throws the moment a URL has a scheme, so
     `buildBack` died and the whole BACK of every geography card came back blank — the front perfect, the
     Reveal button doing nothing at all, and no count anywhere able to see it. Hence the assertions run on
     a real REVEALED card and read what is painted. */
  sect("8. the locator: a place card says where it is");
  await studyReveal("gr-008");   // Knossos — the card the request names
  const loc = await page.evaluate(() => {
    const l = document.querySelector(".card-loc");
    if (!l) return { found: false, revealed: !!document.querySelector(".answer .val") };
    const map = l.querySelector(".map-card"), cv = l.querySelector("canvas");
    const bg = document.querySelector(".bg-collapse"), src = document.querySelector(".src-note");
    let shades = 0;
    try {
      const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data, seen = new Set();
      for (let i = 0; i < d.length; i += 4 * 97) seen.add(d[i] + "," + d[i + 1] + "," + d[i + 2]);
      shades = seen.size;
    } catch (e) { shades = -1; }
    return {
      found: true, revealed: !!document.querySelector(".answer .val"),
      failed: map.classList.contains("mc-failed"),
      ready: !!(map._folioMap && map._folioMap.ready()),
      shades: shades, btns: l.querySelectorAll(".mc-btn").length,
      mcKinds: [...l.querySelectorAll(".mc-btn")].map((b) => b.getAttribute("data-mc")).sort().join(","),
      said: cv.getAttribute("aria-label") || "",
      afterBg: !!(bg && (l.compareDocumentPosition(bg) & Node.DOCUMENT_POSITION_PRECEDING)),
      beforeSrc: !!(src && (l.compareDocumentPosition(src) & Node.DOCUMENT_POSITION_FOLLOWING)),
    };
  });
  ok(loc.revealed, "revealing a card with a locator still builds the back at all");
  ok(loc.found, "…and the back carries the locator window");
  if (loc.found) {
    ok(!loc.failed, "the locator resolved its coordinate");
    /* `ready()` is `!!(target || dot)`: a locator has a dot and NO target, so a rule testing `target`
       alone reports every one of them as a window that never loaded. */
    ok(loc.ready, "…and the globe reports itself mounted");
    ok(loc.shades > 40, "…and really painted a globe rather than a blank rectangle", loc.shades);
    /* A LOCATOR CARRIES ONE CONTROL A MAP CARD DOES NOT (Sep 2026): the way through to the reader's own
       atlas. Pinned by NAME rather than by count, because the count was what this asserted and a count
       cannot tell a button that was added from one that was renamed — and the window's own handler
       dispatches on exactly these names, so a rename here is a control that silently does nothing. */
    /* Two more since: the window's own Relief button (Oct 2026, on request; `folio_window_relief_v1`) and its Biomes leaf button (2026-12-05, docs/atlas.md §2
       "Biomes": "a leaf button in every window's top-right column"). Still pinned by name, all six. */
    // The full-screen button and its X (no data-mc) replaced the atlas button.
    ok(loc.mcKinds === "biome,full,home,in,,out,relief" || loc.mcKinds === "biome,home,in,out,relief", "it carries the zoom, recentre, relief and biome buttons (and full screen) — no atlas button", loc.mcKinds);
    /* A locator is an ANNOTATION on a card whose answer is already showing, so unlike a map card's window
       it NAMES the place from the start — holding it back would be asking a question nobody was asked. */
    ok(/knossos/i.test(loc.said), "the canvas names the place, this being the back of the card", loc.said);
    /* Below the prose and above the citations: it is not prose, so it does not belong inside the Background
       fold, and a reader who shut that fold to see only the answer has not asked to lose it. */
    ok(loc.afterBg, "it sits after the background fold rather than inside it");
    ok(loc.beforeSrc, "…and before the citations, which stay last");
  }

  /* 9. DESCRIBE GEOGRAPHY MAPS (Settings → Study, `S.settings.mapAlt`, off by default). Until Phase 5 only the earlier window could print the neighbours sentence (it computed them from its shape files) and the
     engine's window handed such a reader to it; the sentence now comes from atlas/data/card-neighbours.js (window.ATLAS_CARD_NEIGHBOURS) and is printed by the engine's own window into `.mc-alt`. Asserted: off by default
     the slot stays hidden; on, the window is still the engine's (not a fallback), and the sentence is exactly the table's neighbours of the card's own shape, in the layer's own words. */
  sect("9. describe geography maps: the engine's window prints the neighbours");
  await study("geo-004");
  const altOff = await page.evaluate(() => { const a = document.querySelector(".map-card .mc-alt"); return { present: !!a, hidden: a ? a.hidden : null, text: a ? a.textContent : "" }; });
  ok(altOff.present && altOff.hidden && altOff.text === "", "off by default: the slot is there and stays hidden and empty", JSON.stringify(altOff));
  const ctx2 = await page.context().browser().newContext({ viewport: { width: 420, height: 900 } });
  const p2 = await ctx2.newPage();
  p2.on("pageerror", (e) => errs.push("PAGEERROR " + e.message));
  await p2.addInitScript(() => {
    localStorage.setItem("folio_tour_v1", "1"); localStorage.setItem("folio_atlas_tour_v1", "1"); localStorage.setItem("folio_library_tour_v1", "1");
    localStorage.setItem("folio_v1", JSON.stringify({ active: [], cards: {}, settings: { mapAlt: true } }));
  });
  for (const [cid, layer, key, one, many] of [["geo-004", "us-states", "Rhode Island", "state", "states"], ["geo-001", "us-states", null, "state", "states"], ["gw-503", "world", null, "country", "countries"]]) {
    await p2.addInitScript((c) => sessionStorage.setItem("folio_study_v1", JSON.stringify({ scope: { type: "card", id: c }, queue: [c], id: c, qi: 0, rev: false, studied: 0 })), cid);
    await p2.goto("http://localhost:" + PORT + "/?alt=" + cid + "#study");
    await p2.waitForFunction(() => { const h = document.querySelector(".map-card"); return h && h._folioMap && h._folioMap.ready(); }, null, { timeout: 60000 });
    await p2.waitForFunction(() => { const a = document.querySelector(".map-card .mc-alt"); return a && !a.hidden && a.textContent; }, null, { timeout: 30000 }).catch(() => {});
    const r = await p2.evaluate(() => { const h = document.querySelector(".map-card"), a = h.querySelector(".mc-alt"); return { eng: h.getAttribute("data-map-engine"), layer: h.getAttribute("data-map-layer"), key: h.getAttribute("data-map-key"), hidden: a.hidden, text: a.textContent, table: window.ATLAS_CARD_NEIGHBOURS && window.ATLAS_CARD_NEIGHBOURS.layers }; });
    const want = r.table && r.table[r.layer] && r.table[r.layer][r.key];
    const andList = (a) => (a.length === 1 ? a[0] : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
    ok(r.eng === "v2", cid + ": with the setting on the window is still the engine's (not handed to anything else)", r.eng);
    ok(!r.hidden && Array.isArray(want) && r.text === (want.length ? "The shaded " + one + " borders, among the " + many + " on this map: " + andList(want) + "." : "The shaded " + one + " borders no other " + one + " on this map."), cid + ": the sentence is the table's neighbours of " + r.key, r.text.slice(0, 120));
    if (key === "Rhode Island") ok(/Connecticut/.test(r.text) && /Massachusetts/.test(r.text), "…and Rhode Island's neighbours are the ones on a real map", r.text);
    if (cid === "gw-503") ok(want && want.length > 0 && !r.text.includes(r.key), "…a country's sentence never names the country itself", r.text.slice(0, 120));
  }
  await ctx2.close();

  ok(!errs.length, "no console errors", errs.join(" | "));
}

(async () => {
  staticChecks();
  const server = await serve();
  const browser = await require("./test-window-env.js").launch(chromium, { executablePath: process.env.FOLIO_CHROMIUM || undefined });
  const page = await browser.newPage({ viewport: { width: 420, height: 900 } });
  try { await browserChecks(page); } finally {
    await browser.close();
    server.close();
  }
  console.log("\n" + pass + " passed, " + fail + " failed.");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("ERR", e.stack || e.message); process.exit(1); });
