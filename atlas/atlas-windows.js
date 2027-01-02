/* atlas-windows.js — the card windows and Find-it on the Atlas v2 engine (Atlas v2 Phase 4; docs/atlas-v2-card-windows.md). A LAZY file, loaded with atlas-embed.js (the `atlas2embed` bundle) the first time a window or the
   Find-it board is wanted, so none of it is on the eager path. It reaches app.js's own helpers only through `X`, the context object app.js hands over (`atlas2Ctx`): the card data, the
   locator and war attributes' readers, the sibling dots, the colours — nothing here is a second copy of a rule, except Find it's pool and rounds (`finditRegister`, `fi2Pools`, `fi2Rounds`), which moved here from v1's
   page closure when Phase 5 deleted it (docs/atlas-v2-phase5-plan.md §4.1: the day's five rounds are the same ones v1's data dealt, `.claude/compare-findit-deal.js`). */
  /* ---------- (1) CARD WINDOWS ON THE ATLAS v2 ENGINE (Oct 2026, Atlas v2 Phase 4; docs/atlas-v2-card-windows.md) ----------
     The same windows — a map card, a locator, a war — drawn by `atlas/atlas-embed.js` (ONE headless engine and one WebGL context for every window on the page) instead of by
     the earlier version's own 2D canvas (deleted in Phase 5). The host contract is that window's, attribute for attribute and method for method (`_folioMap`), so the nine surfaces that
     mount a window and the suites that read one do not know how it was drawn; `data-map-engine` on the host says: "v2" (the engine, WebGL2), "v2-2d" (the same engine on the still Canvas 2D renderer — a browser without WebGL2: the tint
     and the marks, no outline glow, no war tint, the zoom held at 5 km/px) or "none" (the engine could not start: a plain sentence and the card's own key).
     WHAT THE ENGINE DRAWS: the coast, the borders, the admin-1 lines of the three layers, the rivers and lakes (a locator, and the two layers with a hi-res row in v1), and the shaded place — its
     FACE, from the entity table of topology.bin (`atlas/data/card-faces.js` is the join from a layer's key to an entity id), with the Atlas's selection gold as a translucent tint and a gold
     outline and glow from the engine's own mask pass. WHAT THE WINDOW DRAWS ON TOP, as it always did: the location mark (square, circle, swords), the card's authored area and range spine, the
     siblings and the collection's home square with their names, and the place's name after the reveal. Nothing about the card's content moved. */
(function (W) {
  "use strict";
  const US_STATES_BOX = [-125.5, 24, -66.5, 49.5];   // lon0, lat0, lon1, lat1: the contiguous United States (the WWII windows' state lines; no other core admin-1 country reaches it)
  /* THE WAR WINDOW'S TIMELINE (2026-10-19; docs/atlas-v2-card-windows.md "The war window's timeline"). A war whose data has a front line or a picture that changes in two or more dated steps gets a slim rail under its
     window: a pin, play and pause, step buttons, the war's own years at its two ends and, under the pin, the step's month and year ("Mar 1943") where the step's date has a month, else the year. The steps come from the
     engine (`hub.warTimeline`): the years in which the faces of the war's two sides change, or — for the war that owns the front line — the front's plate dates. THE WAR SLICE CARRIES NO FRONT LINE (40 % of history.bin's
     vertices are the front's): `WAR_FRONT_CARDS` are the cards whose window reads the Second World War slice (atlas/data/history-ww2.bin, 4.7 MB, `build-ww2-slice.js`: every plate, the states of the plates' years and the war's sides,
     on file:// through its twin) instead of the war slice (1.8 MB) — and never the whole history (9.1 MB; it did until 2026-10-19). `.claude/test-war-timeline.js` proves the list equals the front entities' `cards` in history.bin. */
  const WAR_FRONT_CARDS = new Set(["ww2-001"]);
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const yearText = (y) => { const ad = W.FolioEra && W.FolioEra() === "ad"; return y <= 0 ? (y < 0 ? -y : 1) + (ad ? " BC" : " BCE") : y < 1000 ? (ad ? "AD " + y : y + " CE") : String(y); };   // the reader's era labels (Settings → Dates, 2026-11-18)   // a CE year is bare from 1000 on; a short one keeps its era so "632" is never a number
  const dateFrac = (d) => { const y = Math.floor(d / 10000), m = Math.floor(d / 100) % 100, dd = d % 100; return y + (Date.UTC(y, m - 1, dd) - Date.UTC(y, 0, 1)) / (365.25 * 86400000); };
  const stepText = (st) => (st.month ? MONTHS[st.month - 1] + " " + yearText(st.year) : yearText(st.year));
  /* the steps of a timeline from the engine's answer: the front's plates (each with a month) when the war owns them, else the change years; fewer than two is no timeline */
  function timelineSteps(tl) {
    if (!tl) return [];
    const out = [];
    if (tl.front && tl.plates && tl.plates.length) for (const d of tl.plates) out.push({ year: Math.floor(d / 10000), month: Math.floor(d / 100) % 100, day: d % 100, date: d, t: dateFrac(d), front: true });
    else for (const y of tl.years || []) out.push({ year: y, month: null, day: null, date: null, t: y, front: false });
    return out.length >= 2 ? out : [];
  }
  /* where the pin opens: ALWAYS at the halfway point of the timeline (Oct 2026, on request — it used to open at the war's last step, or at the step nearest the one year the card's date line names). The pin
     stands on steps, so "halfway" is the step nearest the midpoint of the rail, whose ends are the war's first year and the year after its last (`mountTimeline`'s t0 and t1); a tie takes the earlier step.
     `years` is accepted and ignored, so the callers and the suites that pass it keep working. */
  function startStep(steps, span, years) {
    const mid = (span[0] + span[1] + 1) / 2;
    let best = 0; steps.forEach((st, i) => { if (Math.abs(st.t - mid) < Math.abs(steps[best].t - mid)) best = i; });
    return best;
  }
  const mark = (n) => { try { performance.mark(n); } catch (e) {} };
  /* Spotlight's selection line (2026-12-04): TINT_SEL.line is dark (#1b1712); on a dark theme's paper it is white, as on the Atlas page */
  const pageDark = () => { const pv = (getComputedStyle(document.body).getPropertyValue("--paper").trim() || "#ffffff").replace("#", ""), pn = parseInt(pv.length === 3 ? pv.replace(/./g, "$&$&") : pv.slice(0, 6), 16); return isFinite(pn) && (((pn >> 16) & 255) * 0.299 + ((pn >> 8) & 255) * 0.587 + (pn & 255) * 0.114) < 128; };
  const selLine = (css) => (pageDark() && /^rgba\(27,\s*23,\s*18/.test(css || "") ? "rgba(255,255,255,1)" : css);   // Phase 4b: named marks (a2:*) so a trace shows where a first window's time went
  if (typeof window !== "undefined" && typeof window.addEventListener === "function" && !window.__folioReliefBtnSync) {
    window.__folioReliefBtnSync = true;
    window.addEventListener("atlas2:windowrelief", (e) => {
      const on = !!(e && e.detail && e.detail.on);
      document.querySelectorAll(".mc-relief").forEach((b) => b.setAttribute("aria-pressed", on ? "true" : "false"));
    });
    window.addEventListener("atlas2:windowbiome", (e) => {
      const on = !!(e && e.detail && e.detail.on);
      document.querySelectorAll(".mc-biome").forEach((b) => b.setAttribute("aria-pressed", on ? "true" : "false"));
    });
  }
  function startCardWindow(host, X) {
    mark("a2:window-start");
    if (W.AtlasWindows) W.AtlasWindows.lastCtx = X;
    let tlStop = () => {};   // removes the war timeline and stops its play (a war window only)
    let unhold = () => {};   // the hub is held while this window is pending (see AtlasEmbed.hold); let go at the first of: the window is mounted, it fell back to V1, it failed, it was stopped
    if (W.AtlasEmbed && W.AtlasEmbed.hold) { const let0 = W.AtlasEmbed.hold(); unhold = () => { unhold = () => {}; let0(); }; }   // the context app.js handed over, kept so a suite can mount synthetic windows (the fit sweep of test-atlas-windows.js) through the same code
    const { CARD_BY_ID, CARD_MAP_LAYERS, CMAP_ANCHOR, CMAP_DEG, CMAP_HIRES, CMAP_LAYER_HIRES, CMAP_SEG, CMAP_SUBDIV, CMAP_ZLOC, CMAP_ZMAX, CMAP_ZMIN, DATA_BUNDLES, TINT_SEL, cardCollectionRoot, cardLocator, cardMapKeys, ensureData, gameCapFirst, locatorSiblings, paintSwords, ringsBBox, wrapLon } = X, S = X.S;
    const cv = host.querySelector(".mc-canvas");
    const layerName = host.getAttribute("data-map-layer");
    let key = host.getAttribute("data-map-key") || "";   // a map card with no authored key (2026-11-15) leaves it empty, and the window reads its keys off the card's places below (`keyCard`, app.js cardMapKeys)
    const def = CARD_MAP_LAYERS[layerName];
    /* THE WINDOW THE ENGINE COULD NOT DRAW (Phase 5, decision 3): a plain sentence in the window's place and the card's own text around it. Nothing else the card offers depends on the map. */
    const plain = (why) => {
      stopped = true; unhold(); tlStop(); host.classList.remove("mc-loading"); host.classList.add("mc-plain"); host.setAttribute("data-map-engine", "none");
      host._folioMap = { stop() { host._folioMap = null; }, reveal() {}, ready() { return true; }, settled() { return true; }, names() { return []; }, boxes() { return { names: [], marks: [], dropped: [], controls: null }; }, labels() { return []; }, probe() { return null; }, view() { return { lon: 0, lat: 0, zoom: 1, home: [0, 0, 1] }; }, pan() {}, zoomBy() {} };
      if (cv) cv.hidden = true; host.querySelectorAll(".mc-zoom").forEach((z) => { z.hidden = true; });
      if (!host.querySelector(".mc-plain-note")) { const n = document.createElement("p"); n.className = "mc-plain-note"; n.setAttribute("role", "note"); n.textContent = why; host.insertBefore(n, host.firstChild); }
    };
    const SORRY = "This map could not be drawn here. The rest of the card is all there; try again with the page reloaded.";
    let stopped = false, revealed = host.hasAttribute("data-map-named"), win = null, isReady = false;
    if (!def) { plain(SORRY); return; }
    stopped = false;
    host._folioMap = {
      stop() { stopped = true; leaveFull(); unhold(); tlStop(); if (win) win.stop(); host._folioMap = null; },
      reveal() { revealed = true; if (win) win.schedule(); },
      ready() { return isReady; },
      settled() { return !!(win && win.isSettled()); },
      names() { return lastNames.slice(); },
      stateNames() { return stN.out.map((o) => Object.assign({}, o)); },   // the other states named on a history window (otherStateNames)
      packNames() { return packNames.map((o) => Object.assign({}, o)); },   // a border pack's state named on its ground (packStateNames)
      boxes() { return JSON.parse(JSON.stringify(lastBoxes)); },   // every name drawn and every mark standing in the last frame, as boxes in the window's CSS px, the names dropped for want of room, the controls' box — for the suites
      labels() { return lastLabels.map((l) => Object.assign({}, l)); },   // the war window's two names as drawn: { k: "v" | "l", n, x, y (the LABEL'S POINT, CSS px of the window: inside a face of the side when `ground`), tx, ty (the text's centre: the point itself, or beside it when `beside`), w (its width), ground, beside } — for the suites
      probe() { return win && win.api ? { spec: win.api.spec, dpr: win.api.dpr, cw: win.api.cw, ch: win.api.ch } : null; },   // the frame the window last drew: its engine spec and size — for the suites   // Phase 4b: the war window's two sides as drawn on it ("Rome", "Carthage"), for the suites   // Phase 4b: the engine's levels, tiles and water for THIS view are all in (ready() is the window being mounted)
      view() { return win ? { lon: win.st.lon, lat: win.st.lat, zoom: win.st.zoom, home: [win.st.home.lon, win.st.home.lat, win.st.home.zoom] } : { lon: 0, lat: 0, zoom: 1, home: [0, 0, 1] }; },
      pan(dx, dy) { if (win) win.panBy(dx, dy); },
      zoomBy(f) { if (win) win.zoomBy(f); },   // the whiteboard's stylus mode forwards a two-finger pinch here (app.js mapUnder), as it forwards a drag to pan
    };
    host.classList.add("mc-loading");
    /* THE LOADING BAR (2026-12-05, on request: "when an atlas window is still loading its borders, there is no indication that it is loading"). The home page's bar (`.dl-bar`) inside the window:
       under "Loading the map…" until the window mounts, then at the top of the map while a frame's borders are still on their way (`bordersPending`: the history or its year, India's states)
       or a border pack is loading. Determinate from the history file's bytes (`historyProgress`) where this window waits for the history and the server says its length — the last tenth is
       the worker's parse —, a sweep otherwise. Hidden with the plain sentence or the failure (styles.css). `loadTick` runs on every paint and, only while the bar shows, every 200 ms. */
    const lb = document.createElement("div"); lb.className = "mc-loadbar"; lb.setAttribute("role", "progressbar"); lb.setAttribute("aria-label", "Loading the map"); lb.setAttribute("aria-valuemin", "0"); lb.setAttribute("aria-valuemax", "100");
    lb.innerHTML = "<i></i>"; host.appendChild(lb);
    let lbTimer = 0, lbPacks = [], lbHist = false;
    function loadTick() {
      if (!lb.isConnected) { if (lbTimer) clearInterval(lbTimer); lbTimer = 0; return; }
      const hb = W.AtlasEmbed && W.AtlasEmbed.hub ? W.AtlasEmbed.hub() : null;
      const pre = host.classList.contains("mc-loading");
      const packs = !!(hb && lbPacks.length && lbPacks.some((p) => hb.packState(p) === "loading"));
      const on = !stopped && (pre || packs || !!(win && win.api && win.api.bordersPending));
      lb.hidden = !on;
      if (!on) { if (lbTimer) clearInterval(lbTimer); lbTimer = 0; return; }
      if (!lbTimer) lbTimer = setInterval(loadTick, 200);
      let frac = null;
      try { if ((lbHist || (win && win.api && win.api.spec && win.api.spec.year != null)) && hb && hb.historyKind() && !hb.historyOK() && hb.historyProgress) frac = hb.historyProgress(); } catch (e) { frac = null; }
      const fill = lb.firstChild;
      if (frac == null) { lb.classList.add("mc-lb-sweep"); lb.removeAttribute("aria-valuenow"); fill.style.width = ""; }
      else { const pct = Math.round(frac * 90); lb.classList.remove("mc-lb-sweep"); fill.style.width = pct + "%"; lb.setAttribute("aria-valuenow", String(pct)); }
    }
    const sibCard = host.getAttribute("data-map-card") || "";
    /* THE SECOND WORLD WAR'S WINDOWS DRAW THE US STATES (2026-11-18, on request: "all atlas windows within the World War II collection should also show US state borders"):
       the core's admin-1 lines inside the contiguous states' box only (atlas-embed.js `admin1Box`) — never China's, Russia's or Britain's — in a war window's year too (the 48
       states' borders were settled by 1912). Alaska and Hawaii have no inner admin-1 line to draw. */
    const usStates = /^ww2-/.test(sibCard);
    const warAttr = host.classList.contains("map-war");
    const locKind = host.getAttribute("data-map-kind") || "point";
    const isMembers = host.classList.contains("map-members");   // an organisation's member countries as the targets, its seat as the dot (app.js cardMembers)
    /* A SET OF AREAS IN TWO SHADES (`members.areas`, 2026-11-20, us-084: today's Indian reservations and Oklahoma's former ones). `data-map-areas` names a generated
       set (atlas/data/<set>.js, bundle `area:<set>`, .claude/atlas-build/build-area-sets.js): two parts of delta-coded lon/lat rings, painted by the window on its own
       canvas and cut by the land mask exactly as a locator's authored area is (`paintMasked`) — no engine primitive, so WebGL2 and the Canvas 2D path draw it alike.
       The first part in the card's gold (TINT_AREA1), the second in a lighter gold (TINT_AREA2); the set's own `frame` opens the window. */
    const areaSetName = isMembers ? String(host.getAttribute("data-map-areas") || "") : "";
    let areaSet = null;
    const isWar = warAttr;   // a war window is drawn at a year of the war on the engine's history: its sides tinted in the years they fought, nothing outside them
    /* A GLOSSARY WINDOW (2026-10-23, the owner; docs/glossary-atlas-windows.md): host class `map-gloss`, the card windows' zoom, recentre and relief buttons (the host's markup since 2026-10-24, wired below like any window's; no globe button), a drag, a pinch or the wheel move and zoom it
       (AtlasEmbed.view's own), and the term's place is THE ONLY thing marked: a mark and the name for a point (the square a present-day capital's, the circle any other's, 2026-11-16), the name alone for an area, and for `data-map-face` — a present-day country or province (as a
       map card's), or a history.bin entity at `data-map-year`, THE YEAR OF ITS GREATEST EXTENT — the selection gold over its face; a people or a culture (`data-map-facekind`) is its presence alone (`peopleOnly`), no
       other people's. A year asks the hub for the WHOLE history (as Find it's area round does); until it lands the window is today's map centred on the place, and it is not settled. No siblings, no home square, no
       "Discovered!" chip and no `placesSeen`: a term is no card and the Personal Atlas is the cards' (Q-P3 c). On the still renderer (no WebGL2) a state of the past cannot be drawn, so the window is `plain` and
       the popup removes it (app.js mountGlossAtlas). */
    const isGloss = host.classList.contains("map-gloss"), glossFace = isGloss ? String(host.getAttribute("data-map-face") || "") : "";
    const glossYear = isGloss && glossFace && host.getAttribute("data-map-year") ? Number(host.getAttribute("data-map-year")) : null;
    const glossPeople = glossYear != null && /^(people|culture)$/.test(String(host.getAttribute("data-map-facekind") || ""));
    /* AN ORGANISATION'S MEMBERS ON A PAST YEAR'S BORDERS (2026-10-25, on request: the League of Nations on the borders of 1920, the original members in gold and the later
       joiners in a second tint). `data-map-year` and `data-map-groups` (history entity ids, `|` within a group, `;` between groups) come from app.js cardMembers; the hub
       loads the whole history (as a glossary window's state does) and each group is a highlight of that year's states. On the still renderer (no WebGL2) no past year can be
       drawn, so the window keeps today's countries (`data-map-key`) in gold, as it did before. */
    /* A STATE OF THE PAST AS THE QUESTION (2026-11-19, the Historical States collection; docs/historical-states-card-plan.md): a map card on a layer flagged `past` (app.js CARD_MAP_LAYERS
       `past-states`). Its shape is an entity of history.bin and its row of card-faces.js carries the YEAR OF ITS GREATEST EXTENT, the view's centre and the zoom (build-card-faces.js), so the
       window asks the hub for the whole history, as a glossary window's state does, and draws that year: the state in the selection gold, every other state of the year plain. Unlike a
       glossary window it is the card's QUESTION, so it is never today's map with nothing shaded: the window stays in its loading state until the history has arrived, and where it cannot
       (no WebGL2; the file copy of the site, which has no twin of the whole history; a refused fetch) it prints one plain sentence. Nothing is named before the answer; after it, the
       state by the card's own answer and the other states of that year (otherStateNames). No studied siblings and no scope switch: a place studied in another year is not on this map. */
    const pastLayer = !isGloss && !isMembers && !isWar && !!(def && def.past);
    let pastYear = null, pastView = null, pastOK = false;
    const memYear = isMembers && host.getAttribute("data-map-year") ? Number(host.getAttribute("data-map-year")) : null;
    /* a group's id written "-pol:…" is SUBTRACTED from its shade (`members.groups[].minus`, 2026-11-26, rm-343: "a secondary shade for the
       areas that he added"): memGroups keeps the ids drawn, memMinus beside it the ids cut out (pack states or extents, painted by paintExtents) */
    const memRaw = memYear != null ? String(host.getAttribute("data-map-groups") || "").split(";").map((g) => g.split("|").filter(Boolean)).filter((g) => g.some((x) => x[0] !== "-")) : [];
    /* a group's own poster name (`members.groups[].label`, 2026-12-13, on request, rm-343: "it should just say Roman Republic. And Gaul should say Gaul"):
       `data-map-group-labels`, one per group in the same order, replaces the pack index's name in packStateNames */
    const memLabels = (() => { const raw = String(host.getAttribute("data-map-groups") || "").split(";").map((g) => g.split("|").filter(Boolean)), L = String(host.getAttribute("data-map-group-labels") || "").split(";"); return raw.map((g, i) => (g.some((x) => x[0] !== "-") ? String(L[i] || "").trim() : null)).filter((x) => x !== null); })();
    const memGroups = memRaw.map((g) => g.filter((x) => x[0] !== "-")), memMinus = memRaw.map((g) => g.filter((x) => x[0] === "-").map((x) => x.slice(1)));
    let memHist = false;
    /* AN EXTENT AS A MEMBERS GROUP (2026-11-19, on request: gr-231's window "must show the borders of the whole Spartan state"; docs/atlas-v2-card-windows.md "An extent as a members
       group"). A group may name history.bin EXTENTS (`pol:ext_…`, the authored or derived war extents) — Lacedaemon's two halves, `pol:ext_sparta` and `pol:ext_messenia`. The engine
       draws an extent only where a war gives it a role (atlas.js `presShown`), so such ids are not engine highlights: the window asks the hub for their rings at the window's year
       (`entityRings`, the worker's `face-rings`) and paints them itself — the group's tint over the land, and ONE outline round the union of the group's faces (no line where two of
       its extents meet). Only a window whose group names an extent changes; on the still renderer (no history) its present-day `keys` are NOT tinted, since they would claim far more. */
    const EXT_ID = /^pol:ext_/;
    const memExt = memGroups.map((g) => g.filter((id) => EXT_ID.test(id))), memHasExt = memExt.some((g) => g.length > 0);
    /* A BORDER PACK'S STATE AS A MEMBERS GROUP (2026-11-20; docs/atlas-v2-border-packs.md): an id history.bin does not carry but a pack of atlas/data/border-packs.js does
       (`pol:russian_empire`) is painted exactly as an extent is — the group's tint over the land and one outline round the group — from the pack's rings in the window's year
       (`hub.packRings`), the pack fetched by the hub the first time (`hub.startPack`). The card names it as any state (`members.groups[].ids`). Unlike an extent, on the still
       renderer the present-day `keys` ARE tinted (they are the state's own ground today, as for any history state); a pack that cannot be read is the plain sentence. Read when
       the window mounts (the index is in the atlas2cards bundle). */
    const packOf = (id) => { const X = window.ATLAS_BORDER_PACKS; return X && X.ids && Object.prototype.hasOwnProperty.call(X.ids, id) ? X.ids[id].pack : null; };
    const painted = (id) => EXT_ID.test(id) || !!packOf(id);
    let memPaint = memExt, memHasPaint = memHasExt;
    const extR = { key: "", asked: "", groups: null };
    // a members window may carry a timeline over its states' own years (`members.span`, 2026-10-29): "y0,y1"
    const memSpan = memYear != null && host.getAttribute("data-map-span") ? host.getAttribute("data-map-span").split(",").map(Number).filter((v) => isFinite(v)) : null;
    /* a members window's FRONT timeline (2026-12-10, app.js cardMembers `front`): the Second World War front's plates between two dates (YYYYMMDD), from the whole history */
    /* A MEMBERS WINDOW'S OWN FRAME (2026-12-10, us-239): `members.frame` [w, s, e, n] is the box it opens on, just fitting — for a group whose modern `keys` are far wider than its year's borders (the United States of 1796 against today's, Alaska included) */
    /* a members window's frame, or a locator's (app.js cardLocator `frame`, 2026-12-12) */
    const memFrame = host.getAttribute("data-map-frame") ? host.getAttribute("data-map-frame").split(",").map(Number) : null;
    const memFront = memYear != null && host.getAttribute("data-map-front") ? host.getAttribute("data-map-front").split(",").map(Number).filter((v) => isFinite(v)) : null;
    const readPts = (a) => (a ? a.trim().split(/\s+/).map((q) => q.split(",").map(Number)).filter((q) => q.length === 2 && isFinite(q[0]) && isFinite(q[1])) : null);
    const readRings = (a) => { if (!a) return null; const out = String(a).split(";").map((r) => readPts(r)).filter((r) => r && r.length >= 3); return out.length ? out : null; };
    const locArea = readRings(host.getAttribute("data-map-area")), locSpine = readPts(host.getAttribute("data-map-spine"));
    /* LAND REGIONS (2026-11-26, on request, wh-436: "when you select a broad region on the backend, all islands and land within that region is
       highlighted with its own borders … easier than having to manually align state borders with coastlines every time"). A locator with
       `land: true` draws its rings out into the sea as generously as it likes: the fill is cut by the land mask (as every area's is), so the
       coast and every island inside the rings come from the land itself, and the dashed outline is the UNION's outer edge only — stroked
       twice as wide, then the union's fill cut out of it — so where rings overlap (a sea ring over a coast) no seam is drawn across land.
       What stays authored is only where a border crosses land. */
    const locLand = host.getAttribute("data-map-land") === "1";
    // a ROUTE's lines (2026-11-20, the Silk Road): polylines separated by ";", points by a space (app.js cardLocatorWindowHTML)
    const locRoutes = (() => { const a = host.getAttribute("data-map-routes"); if (!a) return null; const out = a.split(";").map((r) => readPts(r)).filter((r) => r && r.length >= 2); return out.length ? out : null; })();
    /* …its ARROWS and DATE TAGS (2026-12-12, on request, wh-042: the routes by which Homo sapiens settled the world, "with arrows", and "small boxes
       saying the approximate years in which they reached those locations"): `data-map-arrows` ends each route in an arrowhead at its last point,
       `data-map-tags` is [[lon, lat, text], …] (app.js cardLocator), each drawn as a small boxed label over everything else (paintRouteTags). */
    const locArrows = !!locRoutes && host.getAttribute("data-map-arrows") === "1";
    /* A route's style and curve (2026-12-12, wh-042): `data-map-route-styles` is one token per route (w a sea crossing, drawn blue; s a small arrowhead;
       n no arrowhead), `data-map-curve` draws each route as a centripetal Catmull-Rom curve through its stops (in lon/lat, so it never overshoots a short leg). */
    const ROUTE_SEA = { fill: "#2f8cf0", casing: "rgba(6,28,72,.85)" };
    const locStyles = locRoutes ? (host.getAttribute("data-map-route-styles") || "").split(",") : [];
    const locDraw = locRoutes && host.getAttribute("data-map-curve") === "1" ? locRoutes.map(curveThrough) : locRoutes;
    function curveThrough(pts) {
      if (pts.length < 3) return pts;
      const out = [pts[0]], P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
      for (let i = 0; i < pts.length - 1; i++) {
        let p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
        if (i === 0) p0 = [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
        if (i === pts.length - 2) p3 = [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
        const tj = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5) || 1e-6;
        const t1 = tj(p0, p1), t2 = t1 + tj(p1, p2), t3 = t2 + tj(p2, p3);
        for (let k = 1; k <= 12; k++) {
          const t = t1 + (t2 - t1) * k / 12, L = (a, b, ta, tb) => [(a[0] * (tb - t) + b[0] * (t - ta)) / (tb - ta), (a[1] * (tb - t) + b[1] * (t - ta)) / (tb - ta)];
          const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3), B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
          out.push(k === 12 ? p2 : L(B1, B2, t1, t2));
        }
      }
      return out;
    }
    const locTags = (() => { if (!locRoutes) return null; try { const v = JSON.parse(host.getAttribute("data-map-tags") || "null"); return Array.isArray(v) ? v.filter((g) => Array.isArray(g) && g.length >= 3 && isFinite(g[0]) && isFinite(g[1]) && typeof g[2] === "string") : null; } catch (e) { return null; } })();
    const locWithin = String(host.getAttribute("data-map-within") || "").trim().toLowerCase(), locLabelPt = readPts(host.getAttribute("data-map-label"));
    const zoomAttr = Number(host.getAttribute("data-map-zoom")) || 0;
    const root0 = sibCard ? cardCollectionRoot(sibCard) : null;
    const hiRegion = sibCard ? (CMAP_HIRES[(root0 || {}).id] || "") : (CMAP_LAYER_HIRES[layerName] || "");
    /* PHASE 4c, THE OWNER'S DECISION 2 — RIVERS IN WINDOWS. A window draws its rivers at the Atlas's own density for its zoom (about half of V1's length; Phase 4b had asked for one resident level finer everywhere, 107 % of V1's). A
       card whose SUBJECT is water — the registry's kind for the locator's place is a river, lake, sea, strait or bay (`ATLAS_CARD_FACES.water`, build-card-faces.js) — gets the finer level, so the river it is about is drawn in full. Under the reader's data saver or light mode the window asks for no water at all (the
       finer level is in the same 4.3 MB file as the coarse one, so "never fetched" can only mean the file is not fetched): the card's own river from `rivers.js` is still drawn in gold. */
    const lightReader = !!(S.settings && S.settings.saveData) || !!(typeof navigator !== "undefined" && navigator.connection && navigator.connection.saveData === true);
    const isWaterSubject = () => { const w = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.water; return !!sibCard && !!w && w.cards.indexOf(sibCard) >= 0; };   // the registry kind of the locator's place (build-card-faces.js); a name only for a locator with no resolved place, decided there
    const wantWater = (!!sibCard || !!hiRegion || isGloss || pastLayer) && !lightReader;   // a glossary window draws its rivers and lakes as a locator does, and so does a state of the past: the Nile and the Euphrates are how a reader finds an early state
    /* THE OWN PLACE'S MARK BY ITS KIND (2026-11-14, the owner: "'Aegean Sea' should not be a dot, but also a region, with a blue italicised label … apply this to other seas, lakes,
       rivers"; "make the symbol for Mount Olympus … a mountain (triangle) instead of a dot. Apply this to other cards about individual mountains"). Use explicit kinds, the registry and card tags first. For a card, read `ATLAS_CARD_FACES.marks` (build-card-faces.js: `water` and `peak` lists of locator cards); for a glossary window, the registry kind its
       table carries (`data-map-placekind`, app.js glossWindowHTML). A water place draws NO DOT — its name is a water name, blue (`waterInk`) and italic, standing on its point — and where
       its outline is known (the locator's own `area`, or Find it's Natural Earth marine outline of the same name, `findit-waters.js`, listed per card as `marks.rings`) the water is
       shaded as a sea area is. A water card asked as a QUESTION (the name not yet shown) whose outline is not known keeps its dot: without it the window would mark nothing. A mountain
       or a hill draws the Atlas page's peak triangle (study.js markClass "peak") in the own mark's gold. */
    const WATER_KINDS = /^(river|lake|sea|ocean|strait|gulf)$/, placeKind = isGloss ? String(host.getAttribute("data-map-placekind") || "") : "";
    const marksHas = (k, id) => { const m = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.marks; return !!id && !!m && Array.isArray(m[k]) && m[k].indexOf(id) >= 0; };
    const markList = (k) => marksHas(k, sibCard);
    /* A SIBLING'S MARK BY ITS KIND TOO (2026-11-19, on request: "in all Ancient Greece atlas windows Mount Olympus must show the triangular mountain"; "the Aegean Sea must never be a dot"): the rule above
       was the card's OWN place only, so every other card's window drew Mount Olympus and the Aegean Sea as red dots. A studied sibling whose place is water (`marks.water`, its locator kind
       sea or shelf) or a desert (study.js areaOf) is its name alone, a water name blue and italic, an area's italic; one whose place is a mountain or a hill (`marks.peak`) the red peak triangle. */
    const sibAreaOf = (d) => { if (d.kind === "battle") return null; if (d.kind === "sea" || d.kind === "shelf" || marksHas("water", d.id)) return "water"; const A = window.AtlasStudy; const a = A && A.areaOf ? A.areaOf(d.kind === "point" ? "" : d.kind, d.n) : null; return a; };
    const waterName = () => locKind === "sea" || locKind === "river" || (isGloss ? WATER_KINDS.test(placeKind) : markList("water"));
    // Secondary points and locators with no registry entry can still name a summit.
    // Mount Vernon, Mount Laurel and Mount Hope are an estate or settlements on these cards.
    const summit = (kind, name) => /^(mountain|hill|peak)$/.test(kind) ||
      (!/^(battle|city|town|capital|building|range)$/.test(kind) &&
        /^(?:(?:Mount|Mt\.?) (?!Vernon$|Laurel$|Hope$).+|.+ (?:Hills?|Mount|Mountains?|Peak|Volcano)|Seven Hills of Rome|Vesuvius|Aoraki \/ Mount Cook)$/i.test(name || ""));
    const peakMark = () => summit(placeKind || locKind, host.getAttribute("data-map-atname")) || (!isGloss && markList("peak"));
    /* THE CAPITAL'S SQUARE IN EVERY CARD WINDOW (2026-11-20, the owner: "Ensure Rome and Athens always have square icons instead of dots in atlas windows"). A point whose place is a
       present-day national capital in the registry — the glossary windows' rule of 2026-11-16 — is the square, never the dot: the card's own mark (`capitalCard(sibCard)`, from
       `ATLAS_CARD_FACES.marks.capital`, build-card-faces.js), a studied sibling (its card in that list, or its group named as one of those cards' places) and an `also` entry
       named as one (`capitalName`). Rome and Athens are 136 of the 354 cards it covers. */
    const capList = () => { const m = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.marks; return m && Array.isArray(m.capital) ? m.capital : null; };
    const capitalCard = (id) => { const l = capList(); return !!id && !!l && l.indexOf(id) >= 0; };
    let capNames = null;
    const capitalName = (n) => {
      const l = capList(); if (!l) return false;
      if (!capNames) { capNames = new Set(); for (const id of l) { const c = CARD_BY_ID[id], lc = c && cardLocator(c); if (lc && lc.name) capNames.add(String(lc.name).trim().toLowerCase()); } }
      return capNames.has(String(n || "").trim().toLowerCase());
    };
    let wRings = null, wRingsAsked = false;   // the water's own outline out of findit-waters.js: null not yet known, false none
    function waterRings() {
      if (locArea || !dot || !waterName()) return null;
      if (wRings !== null) return wRings || null;
      const look = () => { const T = window.ATLAS_FINDIT_WATERS && window.ATLAS_FINDIT_WATERS.waters, r = T && T[String(dot.n || "").trim().toLowerCase()]; return r && r.length ? r : false; };
      if (window.ATLAS_FINDIT_WATERS) { wRings = look(); return wRings || null; }
      // fetched only where it will answer: a card listed in `marks.rings`, or a glossary sea, ocean, gulf or strait (the table holds no lake but one and no river)
      const worth = isGloss ? /^(sea|ocean|strait|gulf)$/.test(placeKind) : markList("rings");
      if (!worth || !DATA_BUNDLES.atlas2waters) { wRings = false; return null; }
      if (!wRingsAsked) { wRingsAsked = true; ensureData("atlas2waters").then(() => { wRings = look(); if (wRings && win && !stopped) win.schedule(); }, () => { wRings = false; }); }
      return null;
    }
    /* AREAS SHADED, NEVER A DOT (2026-12-04, the owner: "in atlas windows anywhere on the site, regions larger than a single location or settlement (i.e. islands, straits, lakes,
       oceans, deserts, mountain ranges, continents, etc.) should always appear by having their area highlighted, and should never be marked only by a dot"). The place's own
       outline out of atlas/data/area-outlines.js (build-area-outlines.js: the Atlas's own coast for an island, water.bin for a lake, Natural Earth's region and marine polygons,
       OpenStreetMap's for a historical region), keyed by the glossary slug (`data-map-gloss`) or the card. Land is shaded in the selection's gold, cut to the land; water in the
       same gold (2027-01-01; it was the water's blue), cut to the water; the window draws no dot for it and stands its name on its ground. A studied sibling with an outline is its name alone, never shaded (2026-12-04),
       never a dot. A place the file does not answer keeps the drawing it had. The file is asked for before the first frame (`need`), so the dot never flashes. */
    const glossSlug = isGloss ? String(host.getAttribute("data-map-gloss") || "") : "";
    const AREA_PLACE = /^(sea|ocean|strait|gulf|lake|island|island-group|range|region)$/;
    const outlineCard = (id) => !!id && marksHas("outline", id);
    const ownOutlineWorth = () => !locArea && (isGloss ? !!glossSlug && AREA_PLACE.test(placeKind) : outlineCard(sibCard));
    const outlineCache = new Map();
    function outlineOf(placeId) {
      const T = window.ATLAS_AREA_OUTLINES; if (!T || !placeId) return null;
      if (outlineCache.has(placeId)) return outlineCache.get(placeId);
      const e = T.places && T.places[placeId]; let v = null;
      if (Array.isArray(e) && Array.isArray(e[1])) {
        const rings = e[1].map((flat) => { const r = []; for (let i = 0; i + 1 < flat.length; i += 2) r.push([flat[i], flat[i + 1]]); return r; }).filter((r) => r.length >= 3);
        if (rings.length) v = { water: e[0] === "w" || e[0] === "k", lake: e[0] === "k", rings };   // a lake ("k") is not in the sea mask: painted unmasked
      }
      outlineCache.set(placeId, v); return v;
    }
    function ownOutline() {
      if (locArea || !dot) return null;
      const T = window.ATLAS_AREA_OUTLINES; if (!T) return null;
      const id = isGloss ? (T.gloss || {})[glossSlug] : (T.cards || {})[sibCard];
      return outlineOf(id);
    }
    const sibOutline = (cardId) => { const T = window.ATLAS_AREA_OUTLINES; return T && cardId ? outlineOf((T.cards || {})[cardId]) : null; };
    /* RELIEF FOLLOWS THE ATLAS (2026-10-18, the owner's decision c): a map card, a locator and a war window draw relief when the reader has it on in the Atlas's Legend, at the
       strength set there (AtlasEmbed.reliefSetting: the Atlas's saved layers, re-read on change), and never under light mode or on a cellular connection — the idle warm-up's own
       two rules (app.js lightMode / onCellular), since the L0 sheet alone is 9 MB. */
    const onCellular = (() => { try { return !!(typeof navigator !== "undefined" && navigator.connection && navigator.connection.type === "cellular"); } catch (e) { return false; } })();
    /* THE BIOMES (2026-12-05; off by default since 2026-12-06): a card or glossary window draws the biome tint only when the reader turned the windows' own switch on (AtlasEmbed.biomeSetting); not under light mode, never on the still renderer (atlas-embed.js) */
    const biomeNow = () => !lightReader && !!(window.AtlasEmbed && window.AtlasEmbed.biomeSetting && window.AtlasEmbed.biomeSetting());
    const reliefNow = () => { const r = !lightReader && !onCellular && window.AtlasEmbed && window.AtlasEmbed.reliefSetting ? window.AtlasEmbed.reliefSetting() : null; return r && r.on ? { relief: true, strength: r.strength } : { relief: false }; };
    const subdiv = sibCard ? (CMAP_SUBDIV[(root0 || {}).id] || null) : null;
    /* A HISTORY COLLECTION'S LOCATOR DRAWS NO MODERN BORDER (2026-12-05, the owner: "historical atlas windows should not feature modern borders"): a locator of a History
       section collection (app.js sectionOf) with no year and nothing shaded is the plain land, coast, water and relief — no country line and no slot or grey fill of today's
       countries (`noModern`: atlas-embed.js setSpot's `present`), so no state reads brighter than another and the hillshade is the only tone. A war, members or past-state
       window draws its own year as before; Geography, Science and Philosophy keep today's map; the Second World War's US state lines stay (usStates, the owner's request of 2026-11-18). */
    /* …AND NEITHER DOES A DEAD PERSON'S, IN ANY COLLECTION BUT GEOGRAPHY (2026-12-05, the owner on ps-071, Freud: "this particular card shouldn't display modern borders at all since
       Freud died long before today"): a card whose date line has a Death row is a life that ended before today's map, so a Science or Philosophy person's locator is plain too */
    const secNow = !!sibCard && !!root0 && !!X.sectionOf ? X.sectionOf(root0.id) : "";
    const diedCard = (() => { const c = sibCard && X.CARD_BY_ID ? X.CARD_BY_ID[sibCard] : null; return !!c && /class="dt-k">Death</.test(String(c.answerDate || "")); })();
    const locModern = host.hasAttribute("data-map-modern");   // app.js cardLocator `modern` (2026-12-10, us-046): a present-day place in a History collection keeps today's map, its states dotted
    const histPlain = !locModern && !!sibCard && !isWar && !isMembers && !!root0 && (secNow === "History" || (diedCard && secNow !== "Geography"));
    /* a map card's window draws the collection's studied places too (app.js cardMapHTML `data-map-sib`, 2026-11-07); it stays a map card in everything else */
    const sibOf = sibCard || (!isGloss && !isWar && !pastLayer ? host.getAttribute("data-map-sib") || "" : "");
    /* THE SCOPE SWITCH (2026-11-18; Card / Collection since 2026-12-13, on request: "Card should only show the location or locations of that specific card. Collection should also
       show the other locations within the collection … the all option is removed"): "card" draws the card's own place(s) and no sibling (the empty sibling list, the card's own
       river terms kept), "col" this collection's studied places too (locatorSiblings). Remember the reader's last choice on this device. */
    const scopeKey = "folio.atlasWinScope";
    let scope = "card";
    try { if (sibOf && !isWar && !isGloss && localStorage.getItem(scopeKey) === "col") scope = "col"; } catch (e) { /* storage unavailable */ }
    const scopeNow = () => scope;
    const sibFor = () => { if (!sibOf) return { dots: [], termName: new Map(), own: new Set() }; const s = locatorSiblings(sibOf); return scopeNow() === "card" ? { dots: [], termName: s.termName, own: s.own } : s; };
    // Both scopes share all the authored places, even when the prose uses a different name.
    const meLoc = sibOf ? cardLocator(CARD_BY_ID[sibOf]) : null;
    const extras = (meLoc && meLoc.also) || [];
    let sib = sibFor();
    /* A MAP CARD WHOSE KEY IS ITS PLACES (2026-11-15, docs/map-cards.md "The key is the card's places"): no `data-map-key`, so the shaded shape is the card's places read through card-faces.js
       (cardMapKeys) once `atlas2cards` and the light card → places index `atlas2places` are in; a sibling map card drawn on this window is resolved the same way */
    const keyCard = !key && !sibCard && !isGloss && !isWar && !isMembers ? host.getAttribute("data-map-sib") || "" : "";
    const sibKeyless = sib.dots.some((d) => d.map && !d.map.keys.length);
    const anchor = (() => {
      const a = sibCard && root0 ? CMAP_ANCHOR[root0.id] : null;
      if (!a || isWar) return null;   // a war window spends red on the defeated side
      const k = a.n.toLowerCase();
      return locWithin === k || (meLoc && meLoc.name.toLowerCase() === k) ? null : a;
    })();
    // Keep suppressing studied duplicates even when a card's own mark replaces the home square.
    const showHome = anchor && !extras.some((p) => !p.label && (p.name.toLowerCase() === anchor.n.toLowerCase() ||
      (Math.abs(p.at[0] - anchor.c[0]) < 0.03 && Math.abs(p.at[1] - anchor.c[1]) < 0.03)));
    const wantsOwnRiver = !isWar && locKind === "river" && sib.own && sib.own.size > 0;
    const wantsAlt = !!(S.settings && S.settings.mapAlt) && !sibCard && (!!key || !!keyCard);   // "Describe geography maps": the sentence naming the shaded shape's neighbours (docs/atlas-v2-phase5-plan.md §4.3)
    const need = [ensureData("atlas2"), ensureData("atlas2embed"), ensureData("atlas2cards")];
    if (keyCard || sibKeyless) need.push(ensureData("atlas2places"));
    if (wantsAlt) need.push(ensureData("atlas2nbr"));
    if (areaSetName) need.push(ensureData("area:" + areaSetName));
    if (isWar) need.push(ensureData("atlas2wars"));
    // the area's own outline, and a studied sibling's (AREAS SHADED, NEVER A DOT); which cards have one is in card-faces.js (`marks.outline`), so it is asked once that file is in
    if (DATA_BUNDLES.atlas2areas) need.push(ensureData("atlas2cards").then(() => (ownOutlineWorth() || (!isWar && sib.dots.some((d) => outlineCard(d.id))) ? ensureData("atlas2areas").then(() => true, () => true) : true)).catch(() => true));   // never a reason to fail the window: without the file it draws as it did
    if (wantsOwnRiver) { need.push(ensureData("rivers1")); if (hiRegion && DATA_BUNDLES["river_" + hiRegion]) need.push(ensureData("river_" + hiRegion)); }
    let FACES = null, targets = [], dot = null, ownLines = null, ownName = "";
    let ownRiverDone = false;
    const hubOptions = { host: {} };
    const wantsFront = isWar && WAR_FRONT_CARDS.has(sibCard);   // the war that owns the front line reads the Second World War slice (see WAR_FRONT_CARDS), on file:// too
    if (isWar) { hubOptions.needHistory = wantsFront ? "ww2" : "wars"; hubOptions.ownHolds = 1; }
    if (glossYear != null || pastLayer || (memYear != null && memGroups.length)) { hubOptions.needHistory = "full"; hubOptions.ownHolds = 1; }   // a state at its greatest extent: the whole history (a hub on a war slice with no window on it is replaced)   // a hub on the other slice is replaced when no other window or pending window is on it (AtlasEmbed.ensure)
    let tlSteps = [], tlIdx = -1, tlSpan = null;   // the timeline's steps (none: no timeline), the step the pin stands on, the war's own years
    const tlStep = () => (tlIdx >= 0 ? tlSteps[tlIdx] : null);
    function model() {
      FACES = window.ATLAS_CARD_FACES; const L = FACES && FACES.layers[layerName]; if (!L) return false;
      if (!key && keyCard) { key = cardMapKeys(CARD_BY_ID[keyCard]).join("|"); if (!key) return false; host.setAttribute("data-map-key", key); }   // written back: the host contract (`data-map-key`) holds once the window has its model
      if (key) for (const k of key.split("|")) { const t = L[k]; if (!t) return false; targets.push({ n: k, id: t[0], c: [t[1], t[2]], b: [t[3], t[4], t[5], t[6]] }); }
      if (pastLayer) {   // the year, the view and the zoom are the row's own (build-card-faces.js); the name the window writes after the answer is the card's answer, not the layer's key
        const t = targets.length ? L[targets[0].n] : null; if (!t || !isFinite(t[7])) return false;
        pastYear = t[7]; pastView = [t[8], t[9], t[10]]; host.setAttribute("data-map-year", String(pastYear));
        const pc = CARD_BY_ID[host.getAttribute("data-map-sib") || ""], an = pc ? String(pc.answerText || pc.answer || "").replace(/<[^>]+>/g, "").trim() : "";
        if (an) targets[0].n = an;
      }
      if (glossFace) targets.push({ n: host.getAttribute("data-map-atname") || "", id: glossFace, c: null, b: null });   // the glossary window's face: framed by its own `at` and zoom (fit), tinted by id
      const atAttr = host.getAttribute("data-map-at");
      if (atAttr) { const at = atAttr.split(",").map(Number); if (at.length !== 2 || !isFinite(at[0]) || !isFinite(at[1])) return false; dot = { n: host.getAttribute("data-map-atname") || "", c: at }; }
      else { const dn = host.getAttribute("data-map-dot"); if (dn) { const D = FACES.dots[layerName] || {}; const p = D[dn]; if (!p) return false; dot = { n: p[3] || dn, c: [p[0], p[1]] }; } }
      if (areaSetName) {
        const A = window.ATLAS_AREA_SETS && window.ATLAS_AREA_SETS[areaSetName]; if (!A || !Array.isArray(A.parts) || !A.parts.length) return false;
        const dec = (e) => { const out = []; let x = e[0], y = e[1]; out.push([x / A.q, y / A.q]); for (let i = 2; i < e.length; i += 2) { x += e[i]; y += e[i + 1]; out.push([x / A.q, y / A.q]); } return out; };
        /* only the parts the card names a shade for (2026-11-26, on request, us-084: "Remove the former Oklahoma territories
           from the atlas") — a card naming one shade draws the set's first part alone */
        const nParts = Math.max(1, parseInt(host.getAttribute("data-map-areas-n"), 10) || A.parts.length);
        areaSet = { frame: A.frame, parts: A.parts.slice(0, nParts).map((pt) => ({ id: pt.id, rings: pt.rings.map(dec) })) };
      }
      if (!targets.length && !dot && !isWar && !areaSet) return false;
      if (wantsOwnRiver) {   // the card's own river, by its name or a glossary alias, out of rivers.js (and the frame's hi-res set where there is one)
        const LOW = window.RIVERS || [], HR = hiRegion && window.HIRES_RIVER ? window.HIRES_RIVER[hiRegion] : null;
        const RIV = HR ? LOW.filter((r) => !HR.sup.has(String(r.n))).concat(HR.rivers) : LOW;
        /* every stretch the card names, not the first: Natural Earth splits a long river into named lengths (the Yangtze is
           `Yangtze`, `Chang Jiang` and `Jinsha`), and a card naming three draws three (Oct 2026) */
        for (let i = 0; i < RIV.length; i++) { const nm = String(RIV[i].n || "").toLowerCase(); if (sib.own.has(nm)) { ownLines = (ownLines || []).concat(RIV[i].p); if (!ownName) ownName = sib.termName.get(nm) || RIV[i].n; } }
      }
      /* a river of the card's own subject that rivers.js does not carry, traced from a source (`locator.course`, app.js cardLocator; rm-359's Rubicon): drawn as the card's own river */
      const course = isWar ? null : (() => { const a = host.getAttribute("data-map-course"); if (!a) return null; const out = a.split(";").map((r) => readPts(r)).filter((r) => r && r.length >= 2); return out.length ? out : null; })();
      if (course) { ownLines = (ownLines || []).concat(course); if (!ownName) ownName = String(host.getAttribute("data-map-course-name") || "").trim(); }
      return true;
    }
    // the opening view: the V1 fit, off the card-faces bounding boxes (the rings near the label point) or the card's own extent
    let home = { lon: 0, lat: 0, zoom: 1 };
    const DEG = CMAP_DEG;
    const ringsBox = (rings) => ringsBBox(rings);
    /* A WINDOW OPENS JUST FITTING WHAT IT HIGHLIGHTS (2026-12-10, on request: "the level of zoom that the card/gloss should open on is to where it just barely shows the entire area
       within frame"). The shaded state, province, country, past state, outlined area, authored region, range, route or river (and a glossary term's face) is projected as the engine
       projects it (orthographic, radius = 0.46 × the short side × zoom) and the zoom is the largest at which ALL of it lies inside the window's own width AND height, less a margin of
       4 % of each side (at least 10 px: the outline's glow and the zoom buttons). The centre is the middle of the projected shape, not of its lon/lat box. Before this the zoom set
       the shape's lon/lat span to a fixed share of the window's SHORT side (0.5 for an outline, 0.55 for a map card, 0.85 for a region), so a wide window framed it loosely.
       `pts` are [lon, lat]; `c0`, when given, holds the centre (an organisation's seat) and only the zoom is fitted. A shape that reaches behind the globe fits the whole globe. */
    function fitView(pts, c0, zmax) {
      const cr = cv.getBoundingClientRect(), cw = cr.width > 2 ? cr.width : (host.clientWidth || 360), ch = cr.height > 2 ? cr.height : Math.round(cw * 0.6);
      const step = Math.max(1, Math.floor(pts.length / 4000));
      const ext = (lon0, lat0) => {
        const s0 = Math.sin(lat0 * DEG), k0 = Math.cos(lat0 * DEG); let x0 = 0, x1 = 0, y0 = 0, y1 = 0, n = 0;
        for (let i = 0; i < pts.length; i += step) {
          const q = pts[i]; if (!q || !isFinite(q[0]) || !isFinite(q[1])) continue;
          const f = q[1] * DEG, dl = (q[0] - lon0) * DEG, kf = Math.cos(f);
          let x = kf * Math.sin(dl), y = k0 * Math.sin(f) - s0 * kf * Math.cos(dl);
          if (s0 * Math.sin(f) + k0 * kf * Math.cos(dl) < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; }   // behind the globe: on the rim
          if (!n++) { x0 = x1 = x; y0 = y1 = y; } else { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        return n ? [x0, y0, x1, y1] : null;
      };
      let lon = c0 ? c0[0] : pts[0][0], lat = c0 ? c0[1] : pts[0][1];
      if (!c0) {
        const b = ringsBBox([pts]); if (b[2] - b[0] < 360) { lon = (b[0] + b[2]) / 2; lat = (b[1] + b[3]) / 2; }
        for (let it = 0; it < 3; it++) {   // move the centre to the middle of the projected shape (the inverse orthographic of the box's middle)
          const e = ext(lon, lat); if (!e) break;
          const mx = (e[0] + e[2]) / 2, my = (e[1] + e[3]) / 2, rho = Math.hypot(mx, my); if (rho < 1e-6 || rho >= 1) break;
          const c = Math.asin(rho), s0 = Math.sin(lat * DEG), k0 = Math.cos(lat * DEG);
          const nlat = Math.asin(Math.max(-1, Math.min(1, Math.cos(c) * s0 + my * Math.sin(c) * k0 / rho))) / DEG;
          lon = lon + Math.atan2(mx * Math.sin(c), rho * k0 * Math.cos(c) - my * s0 * Math.sin(c)) / DEG; lat = nlat;
        }
      }
      const e = ext(lon, lat); if (!e) return null;
      const hx = Math.max(Math.abs(e[0]), Math.abs(e[2]), 1e-6), hy = Math.max(Math.abs(e[1]), Math.abs(e[3]), 1e-6);
      const aw = cw - 2 * Math.max(10, 0.04 * cw), ah = ch - 2 * Math.max(10, 0.04 * ch);
      const r = Math.min(Math.max(20, aw) / (2 * hx), Math.max(20, ah) / (2 * hy));
      return { lon: wrapLon(lon), lat, zoom: Math.max(CMAP_ZMIN, Math.min(zmax || CMAP_ZMAX, r / (0.46 * Math.min(cw, ch)))) };
    }
    /* A WINDOW ON ONE DOT OPENS AT 100 KM (2026-12-12, the owner: "for card atlas windows that only show one specific location or dot, the default zoom level that the card should open on
       is to where the bottom left measure bar says there is 100 kilometers"). A card's locator whose subject is one point — a town, a site, a battle, a peak: no shaded face, no authored area,
       range, route or river, no outline, no water, no desert, no person's places framed together, no members, no war — opens centred on its dot at the zoom where the scale bar (scaleBar)
       picks 100 km: the bar's room is maxPx, so 150 km of ground in it sits midway in the 100–200 km band that rounds down to 100. This overrides the card's own `zoom` (which framed the dot
       by hand); a glossary window keeps its row's zoom. An imperial reader sees the same view, its bar in miles. */
    function oneDot(ext, lon, lat) {
      if (isGloss || isWar || isMembers || pastLayer || targets.length || !dot || (ext && ext.length) || (areaSet && areaSet.frame) || memFrame) return false;
      if (!/^(point|battle|peak|mountain|hill)$/.test(locKind) || waterName() || ownOutlineWorth()) return false;
      if (lon !== dot.c[0] || lat !== dot.c[1]) return false;   // moved: a person's places framed together
      return !(window.AtlasStudy && window.AtlasStudy.areaOf && window.AtlasStudy.areaOf(locKind === "point" ? "" : locKind, dot.n) === "desert");
    }
    function dotZoom() {
      const cr = cv.getBoundingClientRect(), cw = cr.width > 2 ? cr.width : (host.clientWidth || 360), ch = cr.height > 2 ? cr.height : Math.round(cw * 0.6);
      const maxPx = Math.max(40, Math.min(110, cw * 0.3)), kmPerPx = 150 / maxPx;   // scaleBar's own room
      return 6371.0088 / (kmPerPx * 0.46 * Math.min(cw, ch));   // the globe's radius is 0.46 × the short side × zoom, and a pixel at the centre is R / radius
    }
    const boxPts = (b) => { const out = []; for (let i = 0; i <= 8; i++) { const t = i / 8, x = b[0] + (b[2] - b[0]) * t, y = b[1] + (b[3] - b[1]) * t; out.push([x, b[1]], [x, b[3]], [b[0], y], [b[2], y]); } return out; };   // a lon/lat box as points along its four edges
    const flat = (rings) => [].concat.apply([], rings.filter((r) => r && r.length));
    function fit() {
      /* AN OUTLINED AREA IS FRAMED ON ITS OUTLINE (2026-12-04, with AREAS SHADED, NEVER A DOT): where the window was given no zoom, it opens on the area's outline,
         just fitting it (fitView, 2026-12-10; it was about half the window across) — Tanegashima at a continent's zoom was a shading too small to see, the Sahara at a city's too big to read */
      /* a WATER opens on its own outline whatever its card's `zoom` says (2027-01-01: that zoom framed a dot, and Tokyo Bay, Lake Ashi or the Aral Sea were a few pixels of gold at it); one that
         runs round the globe or over the 180th meridian is framed about its own middle. A card with further places of its own keeps its zoom. */
      const ow = !memFrame && !targets.length && !extras.length ? ownOutline() : null;
      if (ow && ow.water) {
        const b = ringsBox(ow.rings), pts = flat(ow.rings); let c0 = null;
        if (b[2] - b[0] >= 180) {
          let x = 0, y = 0, z = 0; for (const q of pts) { const k = Math.cos(q[1] * DEG); x += k * Math.cos(q[0] * DEG); y += k * Math.sin(q[0] * DEG); z += Math.sin(q[1] * DEG); }
          c0 = [Math.atan2(y, x) / DEG, Math.max(-78, Math.min(78, Math.atan2(z, Math.hypot(x, y)) / DEG))];
        }
        const f = fitView(pts, c0, ow.lake ? CMAP_ZMAX : 200); if (f) { home = f; return; }
      }
      const oo0 = !zoomAttr && !memFrame && !targets.length ? ownOutline() : null;   // a locator's own frame wins (2026-12-15, gr-371: Samos the island against his life from Samos to Metapontum)
      if (oo0) {
        const b = ringsBox(oo0.rings), f = b[2] - b[0] < 180 ? fitView(flat(oo0.rings), null, 60) : null;
        if (f) { home = f; return; }
      }
      if (isGloss) {
        /* a glossary term's face (a country, a province, a state or a people at its greatest extent) is fitted on its frame, the row's box (build-glossary-places.js); a point keeps the row's zoom */
        const gb = (host.getAttribute("data-map-box") || "").split(",").map(Number), gf = glossFace && gb.length === 4 && gb.every(isFinite) && gb[2] - gb[0] < 180 ? fitView(boxPts(gb)) : null;
        if (gf) { home = gf; return; }
        const g = dot ? dot.c : [0, 0]; home = { lon: g[0], lat: g[1], zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, zoomAttr || CMAP_ZLOC)) }; return;
      }
      if (pastLayer && pastView) {   // a state of the past: fitted on its row's frame (build-card-faces.js); one wider than half the globe keeps the row's own view
        const b = targets.length ? targets[0].b : null, f = !zoomAttr && b && b[2] - b[0] < 180 ? fitView(boxPts(b)) : null;
        home = f || { lon: pastView[0], lat: pastView[1], zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, zoomAttr || pastView[2] || 4)) }; return;
      }
      const at = targets.length ? targets[0].c : dot ? dot.c : [0, 0];
      let lon = at[0], lat = at[1], z = targets.length ? 4 : CMAP_ZLOC;
      /* a river that IS the question (app.js cardLocatorFront: the window on the card's front, not yet named) is framed on its own traced line rather than on its
         mouth, so the whole river is in view — only the stretches within 25° of the locator's point, since a rivers.js name may also hold a namesake's (the Colorado's in Argentina) */
      const riverExt = !host.hasAttribute("data-map-named") && locKind === "river" && ownLines && dot ? ownLines.filter((l) => l && l.length > 1 && l.some((q) => Math.abs(q[0] - dot.c[0]) < 25 && Math.abs(q[1] - dot.c[1]) < 25)) : null;
      const ext = locArea || (locSpine ? [locSpine] : null) || locRoutes || (riverExt && riverExt.length ? riverExt : null);
      if (!targets.length && ext && ext.length) {
        const b = ringsBox(ext); lon = wrapLon((b[0] + b[2]) / 2); lat = (b[1] + b[3]) / 2;
        const span = Math.max(b[3] - b[1], (b[2] - b[0]) * Math.cos(lat * DEG), 0.2); z = 0.85 / (0.46 * DEG * span);
        const f = b[2] - b[0] < 180 ? fitView(flat(ext)) : null; if (f) { lon = f.lon; lat = f.lat; z = f.zoom; }   // the region, range, route or river just fits (fitView)
      }
      /* A PERSON'S PLACES ARE FRAMED TOGETHER (2026-11-18): a locator whose `also` entries carry a role (birth, death, capital) opens on all of them, not on its first dot alone */
      if (!targets.length && !(ext && ext.length) && dot && sibOf && !isMembers) {
        const pts = extras.filter((a) => a.role).map((a) => a.at);
        if (pts.length) {
          const all = [dot.c].concat(pts), xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
          const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
          if (x1 - x0 < 180) { lon = (x0 + x1) / 2; lat = (y0 + y1) / 2; const span = Math.max(y1 - y0, (x1 - x0) * Math.cos(lat * DEG), 0.2); z = Math.max(CMAP_ZLOC, Math.min(10, 0.5 / (0.46 * DEG * span))); }
        }
      }
      if (!targets.length && areaSet && areaSet.frame) {   // a set of areas: its own frame (the contiguous United States for the reservations)
        const b = areaSet.frame; lon = (b[0] + b[2]) / 2; lat = (b[1] + b[3]) / 2;
        const span = Math.max(b[3] - b[1], (b[2] - b[0]) * Math.cos(lat * DEG), 0.2); z = 1.25 / (0.46 * DEG * span);   // the country fills the window (a reservation is small: every pixel counts)
        const f = fitView(boxPts(b)); if (f) { lon = f.lon; lat = f.lat; z = f.zoom; }   // …just fitting it (fitView)
      }
      if (targets.length) {
        let x0 = 180, y0 = 90, x1 = -180, y1 = -90; for (const t of targets) { if (t.b[0] < x0) x0 = t.b[0]; if (t.b[1] < y0) y0 = t.b[1]; if (t.b[2] > x1) x1 = t.b[2]; if (t.b[3] > y1) y1 = t.b[3]; }
        if (targets.length > 1) { lon = (x0 + x1) / 2; lat = (y0 + y1) / 2; }
        const span = Math.max(y1 - y0, (x1 - x0) * Math.cos(lat * DEG), 0.2); z = 0.55 / (0.46 * DEG * span);
        if (isMembers && dot) { lon = dot.c[0]; lat = dot.c[1]; }   // an organisation's members (app.js cardMembers): framed on its seat, the members' extent setting only the zoom
        /* the shaded shapes just fit (fitView): each target's own box, so two far shapes (Cyprus's list) are not one box over the sea between them; a members window keeps its seat as the centre */
        const pts = []; for (const t of targets) if (t.b[2] - t.b[0] < 180) pts.push.apply(pts, boxPts(t.b));
        const f = pts.length && !zoomAttr ? fitView(pts, isMembers && dot ? dot.c : null) : null; if (f) { lon = f.lon; lat = f.lat; z = f.zoom; }   // a card's own zoom keeps its own frame (Lakshadweep opens on one island)
      }
      if (memFrame && memFrame.length === 4 && memFrame.every(isFinite) && memFrame[2] - memFrame[0] < 180 && !zoomAttr) { const f = fitView(boxPts(memFrame)); if (f) { lon = f.lon; lat = f.lat; z = f.zoom; } }
      if (oneDot(ext, lon, lat)) { home = { lon: dot.c[0], lat: dot.c[1], zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, dotZoom())) }; return; }
      home = { lon, lat, zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, zoomAttr || z)) };
    }
    // colours of the marks' labels, from the theme as V1 read them
    let winDark = false, faceAsked = false, ink = "#221808", halo = "rgba(255,255,255,0.94)", font = "system-ui, sans-serif", areaFont = "Georgia, serif", water = "rgba(31,122,170,0.72)", waterInk = "#204d6f";
    function cols() {
      const cs = getComputedStyle(document.body), g = (n) => (cs.getPropertyValue(n) || "").trim();
      const rgb = (h) => { h = String(h).replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); const n = parseInt(h, 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
      const p = rgb(g("--paper") || "#fff"), dark = (p[0] * 0.299 + p[1] * 0.587 + p[2] * 0.114) < 128;
      ink = dark ? "#ffffff" : "#221808"; halo = dark ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.94)"; font = g("--sans") || "system-ui, sans-serif";
      /* AN AREA'S NAME IS IN THE SERIF (2026-11-19, on request: "names of states, regions, peoples, bodies of water, deserts, mountain ranges and other areas in a different font from specific
         point locations — a serif"): a state, a war side, a region, a water, a range is set in the theme's serif (study.js areaSerif: --serif, else --display, else Lora, all already loaded);
         a city's, a site's, a battle's, a building's or a peak's name keeps the sans */
      areaFont = (window.AtlasStudy && window.AtlasStudy.areaSerif) ? window.AtlasStudy.areaSerif(g("--serif"), g("--display")) : (g("--serif") || "Georgia, serif");
      /* THE SPOTLIGHT NAMES (2026-12-04, on request: one design for every atlas): an area's name is in the Atlas page's face, Archivo Narrow (fonts.css), and the shaded area's
         own name is the Poster (`poster` in the plan: cream capitals on a dark outline and a solid shadow, black at night) */
      areaFont = '"Archivo Narrow", "Arial Narrow", "Roboto Condensed", system-ui, sans-serif'; winDark = dark;
      if (!faceAsked && document.fonts && document.fonts.load) { faceAsked = true; for (const f of ["700 19px", "500 11px", "italic 500 11px"]) document.fonts.load(f + ' "Archivo Narrow"').catch(() => {}); }   // the face loads on first use: ask for it before the first window needs it
      water = dark ? "rgba(120,170,220,0.8)" : "rgba(31,122,170,0.72)";
      /* a water NAME's ink (2026-11-14, the owner: "a blue italicised label to indicate it's a body of water"): the Atlas page's own `waterInk` (atlas.js readPalette, the one
         definition) — a deep blue-ink by day (the ink mixed half toward rgb(31,122,170)), a pale blue at night (rgb(140,204,255) a little toward the paper) */
      const k = rgb(g("--ink") || "#1d1b29"), mixC = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
      waterInk = "rgb(" + (dark ? mixC([140, 204, 255], p, 0.12) : mixC(k, [31, 122, 170], 0.5)).join(",") + ")";
    }
    const tintFill = "rgba(" + TINT_SEL.rgb + "," + TINT_SEL.fillA + ")";
    const SEG = CMAP_SEG;
    /* a ring or polyline as a path: each segment walked in steps of half a degree (a long straight segment is a lie on a sphere), broken where it passes behind the horizon */
    /* A card's own AREA, filled across the rim (2026-12-12, wh-051: the ice sheets of the Last Glacial Maximum, Antarctica's round the pole): where a ring passes behind the
       globe its fill is closed ALONG THE RIM, not by a chord across the face, and a ring round a pole fills its inside. Each hidden run is replaced by the shorter arc of the
       rim from where the ring left the face to where it comes back; the outline is still stroked with addPath, so the rim itself is never drawn as an edge. */
    function addAreaPath(c, api, ring) {
      const dense = [];
      for (let i = 0; i < ring.length; i++) {
        const q = ring[i], prev = dense.length ? dense[dense.length - 1] : null;
        if (prev) { let lon = q[0]; while (lon - prev[0] > 180) lon -= 360; while (lon - prev[0] < -180) lon += 360;
          const n = Math.min(60, Math.ceil(Math.max(Math.abs(lon - prev[0]), Math.abs(q[1] - prev[1])) / SEG));
          for (let s = 1; s <= n; s++) dense.push([prev[0] + (lon - prev[0]) * s / n, prev[1] + (q[1] - prev[1]) * s / n]);
        } else dense.push([q[0], q[1]]);
      }
      const P = dense.map((q) => api.project(q[0], q[1])), n = P.length; if (!n) return;
      const vis = P.map((p) => p[2] >= 0), cx = api.cx, cy = api.cy, R = api.radius;
      if (vis.every(Boolean) || !isFinite(R) || !R) { P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); return; }
      if (!vis.some(Boolean)) return;
      const start = vis.indexOf(false), runs = []; let cur = null;
      for (let k = 1; k <= n; k++) { const i = (start + k) % n; if (vis[i]) { if (!cur) { cur = []; runs.push(cur); } cur.push(P[i]); } else cur = null; }
      const ang = (p) => Math.atan2(p[1] - cy, p[0] - cx);
      let first = true, lastA = null;
      for (const run of runs) {
        const a0 = ang(run[0]), a1 = ang(run[run.length - 1]);
        if (first) { c.moveTo(cx + R * Math.cos(a0), cy + R * Math.sin(a0)); first = false; }
        else { let d = a0 - lastA; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; c.arc(cx, cy, R, lastA, lastA + d, d < 0); }
        for (const p of run) c.lineTo(p[0], p[1]);
        c.lineTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1)); lastA = a1;
      }
      const a0 = ang(runs[0][0]); let d = a0 - lastA; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; c.arc(cx, cy, R, lastA, lastA + d, d < 0); c.closePath();
    }
    function addPath(c, api, ring, close) {
      let pen = false, prev = null;
      for (let i = 0; i < ring.length + (close ? 1 : 0); i++) {
        const q = ring[i % ring.length]; if (!q) continue;
        if (prev && Math.abs(q[0] - prev[0]) < 180) {
          const n = Math.min(60, Math.ceil(Math.max(Math.abs(q[0] - prev[0]), Math.abs(q[1] - prev[1])) / SEG));
          for (let s = 1; s < n; s++) { const t = s / n, p = api.project(prev[0] + (q[0] - prev[0]) * t, prev[1] + (q[1] - prev[1]) * t); if (p[2] < 0) { pen = false; continue; } if (pen) c.lineTo(p[0], p[1]); else { c.moveTo(p[0], p[1]); pen = true; } }
        }
        const p = api.project(q[0], q[1]);
        if (p[2] < 0) { pen = false; prev = q; continue; }
        if (pen) c.lineTo(p[0], p[1]); else { c.moveTo(p[0], p[1]); pen = true; }
        prev = q;
      }
    }
    const inView = (api, p) => p[2] >= 0 && p[0] > -20 && p[1] > -20 && p[0] < api.cw + 20 && p[1] < api.ch + 20;
    let areaCv = null;
    /* an authored area is painted only where it is land (or, for a sea, only where it is water): painted on its own canvas, cut by the engine's land mask, then laid on the window */
    function paintMasked(ctx, api, paint, water2) {
      if (!areaCv) areaCv = document.createElement("canvas");
      if (areaCv.width !== cv.width || areaCv.height !== cv.height) { areaCv.width = cv.width; areaCv.height = cv.height; }
      const a = areaCv.getContext("2d"); a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, areaCv.width, areaCv.height);
      a.setTransform(api.dpr, 0, 0, api.dpr, 0, 0); paint(a);
      const mask = api.landMask ? api.landMask(water2) : null;
      if (mask) { a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = "destination-in"; a.drawImage(mask, 0, 0, mask.width, mask.height, 0, 0, areaCv.width, areaCv.height); a.globalCompositeOperation = "source-over"; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(areaCv, 0, 0); ctx.restore();
    }
    /* THE OWN WATER IS GOLD, LIKE A STATE (2027-01-01, the owner: "the atlas locators for oceans and lakes are currently dots. They should instead be gold highlighted areas like states").
       A sea, an ocean, a gulf, a strait or a lake is filled in the selection's gold and edged in its white line. The edge is read off the PAINTED shape — the rings cut to the water — so
       it runs along the true coast, and the seams between the polygons a source splits one sea into never show. `slack` (degrees) grows the rings by what their simplification can have
       cut off, so no strip of plain water is left along the shore; a lake is its own shape and takes none. */
    const spanOf = (rings) => { const b = ringsBBox(rings); return Math.hypot(b[2] - b[0], b[3] - b[1]); };
    const slackCache = new WeakMap(), waterSlack = (rings, coarse) => { if (!slackCache.has(rings)) slackCache.set(rings, coarse ? 0.1 : ((n) => n > 60 ? 0.15 : Math.max(0.004, Math.min(0.05, n / 60)))(spanOf(rings))); return slackCache.get(rings); };
    /* the ring as the globe shows it: a stretch behind the globe runs along its rim, so an ocean wider than the view is filled to the edge of the disc (addPath lifts the pen there, and the
       subpath then closed straight across the globe) */
    function rimPath(c, api, ring) {
      const cx = api.cw / 2, cy = api.ch / 2, R = 0.46 * Math.min(api.cw, api.ch) * (rimZoom || 1); let first = true, prev = null;
      const put = (lon, lat) => { const p = api.project(lon, lat); let x = p[0], y = p[1]; if (p[2] < 0) { const dx = x - cx, dy = y - cy, n = Math.hypot(dx, dy) || 1; x = cx + dx / n * R; y = cy + dy / n * R; } if (first) { c.moveTo(x, y); first = false; } else c.lineTo(x, y); };
      for (let i = 0; i <= ring.length; i++) {
        const q = ring[i % ring.length];
        if (prev) { let dl = q[0] - prev[0]; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360; const n = Math.min(120, Math.ceil(Math.max(Math.abs(dl), Math.abs(q[1] - prev[1])) / SEG)); for (let s = 1; s < n; s++) put(prev[0] + dl * s / n, prev[1] + (q[1] - prev[1]) * s / n); }
        put(q[0], q[1]); prev = q;
      }
      c.closePath();
    }
    let rimZoom = 1;
    let solidCv = null, edgeCv = null;
    const sized = (c) => { c = c || document.createElement("canvas"); if (c.width !== cv.width || c.height !== cv.height) { c.width = cv.width; c.height = cv.height; } const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, c.width, c.height); return c; };
    function paintWaterArea(st, ctx, api, rings, lake, slack) {
      solidCv = sized(solidCv); edgeCv = sized(edgeCv);
      const s = solidCv.getContext("2d"), e = edgeCv.getContext("2d"), line = selLine(TINT_SEL.line), solid = "rgb(" + TINT_SEL.rgb + ")";
      rimZoom = st.zoom;
      const shape = (m) => {
        m.beginPath(); for (const ring of rings) rimPath(m, api, ring);
        m.fillStyle = solid; m.fill();
        if (slack) { const px = Math.min(40, 2 * slack * Math.PI / 180 * 0.46 * Math.min(api.cw, api.ch) * st.zoom); m.lineJoin = "round"; m.strokeStyle = solid; m.lineWidth = Math.max(1, px); m.stroke(); }
      };
      if (lake) { s.setTransform(api.dpr, 0, 0, api.dpr, 0, 0); shape(s); } else paintMasked(s, api, shape, true);
      const d = 1.6 * api.dpr;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; e.drawImage(solidCv, Math.cos(a) * d, Math.sin(a) * d); }
      e.globalCompositeOperation = "source-in"; e.fillStyle = line; e.fillRect(0, 0, edgeCv.width, edgeCv.height);
      e.globalCompositeOperation = "destination-out"; e.drawImage(solidCv, 0, 0);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = TINT_SEL.fillA; ctx.drawImage(solidCv, 0, 0); ctx.globalAlpha = 1;
      if (!api.fast) { ctx.shadowColor = TINT_SEL.glow; ctx.shadowBlur = 5 * api.dpr; }
      ctx.drawImage(edgeCv, 0, 0); ctx.restore();
    }
    /* WAR WINDOWS: THE TWO PRINCIPAL SIDES ARE NAMED ON THE MAP and nothing else is written over it. `ATLAS_WARS` carries the card's name for each side ("Rome", "Carthage", "Han, Zhao, Wei, Chu, Yan and Qi"); the names stand where
       each side stands in the war's years (the engine's `warSides`: the mean direction of the side's faces). THE ONE LEGEND is the plain-text one under the window (`cardWarKeyHTML`, app.js: the swatches, "victors" and "defeated", the card's own
       words); Phase 4b drew a second one, a pill over the foot of the map, and the owner (a real phone, Oct 2026, decision 2) asked for it to go — it covered ground. */
    /* WHERE EACH SIDE'S NAME STANDS (Oct 2026, the owner's phone: on the Second Punic War "Rome" sat over a red area of southern Italy and "Carthage" over a green strip, because each name was at the centroid of the UNION of its side's faces,
       and a union of scattered states has a centroid on somebody else's ground). Now: a point INSIDE one of the side's own faces — the engine's label anchor, asked of the worker at rest (`faceAnchors`: the face's visible polygon's centre when
       it is inside, else the nearest inside point along its axes) — on the side's biggest face on screen that has room: the name's box wholly inside the frame, clear of the zoom controls and of the other side's name; the next face when it has
       not; and only when no face of the side has room the best face's point pushed in (and `ground: false` in `labels()`). The point is kept as a point on the sphere, so a pan or a pinch carries it with the map and the next rest asks again.
       Until the first answer (a worker round trip after the first full frame) the window is not settled and draws no names; if the worker never answers the old centroid stands. `labels()` is what the suites read. */
    let winHub = null;   // the hub this window is drawn by (mountWindow)
    /* EVERY STATE ON A HISTORY WINDOW IS NAMED (2026-11-18, on request: "in atlas windows depicting states with timelines and/or a legend … on the atlas, states (both highlighted and
       other states on the map) should have name labels"). A war window and a members window on a past year's borders: the hub's `statesAt(year)` (each polity alive then, with the name
       the Atlas shows for it that year), each name on a point inside its own face (`faceAnchors`, asked at rest, the war sides' and Find it's anchor), the biggest faces on screen first;
       a name whose box would leave the frame, cover the zoom controls or the scale bar, or meet a mark or a name already placed is left out. A war side's principal keeps its own label
       (warMarks) and is not named twice. `host._folioMap.stateNames()` is what a suite reads. */
    const stN = { key: "", asked: "", rows: null, states: null, byFace: null, year: null, out: [] };
    /* THE POSTER (Spotlight): a solid shadow 3 px down and right, a 4 px outline, cream capitals (black shadow and outline, pale gold letters at night). A shaded place's own
       name, and since 2026-12-04 (the owner: "highlighted states don't seem to have highlighted or poster text labels") a war side's and a members group's state's too */
    const posterFont = (W) => "700 " + (W < 420 ? 13 : 15) + "px " + areaFont;
    function paintPoster(ctx, text, x, y) {
      const deep = winDark ? "#000000" : "#5c3d00";
      ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = deep; ctx.fillStyle = deep; ctx.strokeText(text, x + 3, y + 3); ctx.fillText(text, x + 3, y + 3);
      ctx.strokeText(text, x, y); ctx.fillStyle = winDark ? "#ffd27a" : "#fffaf0"; ctx.fillText(text, x, y);
    }
    /* A BORDER PACK'S STATE IS NAMED ON ITS GROUND (2026-12-05, on request, ko-161: "the atlas window is lacking a poster text label for the highlighted
       state"). otherStateNames names the states of history.bin (`statesAt`), and a pack state (`pol:silla`) is not one, so a members window shaded Silla
       and wrote only "Tang dynasty". The name is the pack index's (`ATLAS_BORDER_PACKS.ids[id].name`), drawn as the Poster at a point INSIDE the group's
       biggest piece on screen: the middle of the longest inside run along that piece's horizontal midline (a bounding box's centre can fall in the sea of a
       bay or between islands); left out where its box would leave the frame or meet a mark or name already placed. Its box joins `taken`, and its name is
       skipped by otherStateNames, so it is never written twice. `packNames` is what a suite reads. */
    let packNames = [];
    function packStateNames(api, ctx, taken) {
      packNames = [];
      const X = window.ATLAS_BORDER_PACKS; if (!extR.groups || !X || !X.ids) return;
      const W = api.cw, H = api.ch, hit = (b, o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1];
      ctx.save(); ctx.font = posterFont(W); ctx.textAlign = "center"; ctx.textBaseline = "middle";
      extR.groups.forEach((g, i) => {
        const id = (memPaint[i] || []).find((x) => packOf(x)); if (!id || !g.rings.length) return;
        const text = String(memLabels[i] || (X.ids[id] || {}).name || "").trim(); if (!text) return;
        // each ring on screen: its projected points (front side only) and its area
        const pieces = g.rings.map((ring) => {
          const pts = []; for (let j = 0; j < ring.length; j += 3) { const p = api.projectV(ring[j], ring[j + 1], ring[j + 2]); if (p[2] > 0.002) pts.push(p); }
          let a = 0; for (let k = 0; k < pts.length; k++) { const p = pts[k], q = pts[(k + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
          return { pts, area: Math.abs(a / 2) };
        }).filter((x) => x.pts.length >= 3).sort((a, b) => b.area - a.area);
        const shown = text.toUpperCase(), bw = ctx.measureText(shown).width / 2 + 5, bh = 11;
        for (const pc of pieces.slice(0, 3)) {
          const path = new Path2D(); pc.pts.forEach((p, k) => (k ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1]))); path.closePath();
          let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity; for (const p of pc.pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
          // more rows and three points along each (2026-12-13, rm-350: Gaul's middle row was taken by its five site names)
          const tries = [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8].map((f) => y0 + (y1 - y0) * f);
          let at = null;
          for (const strict of [true, false]) for (const y of tries) {   // first a place where the whole name is on the ground, then (narrow Italy) where its middle is
            if (at) break;
            let best = null, run = null;
            for (let x = Math.max(x0, 0); x <= Math.min(x1, W); x += 2) {
              const inside = ctx.isPointInPath(path, x * api.dpr, y * api.dpr);   // the point in device px; the path under the window's dpr transform
              if (inside) { if (!run) run = [x, x]; run[1] = x; } else if (run) { if (!best || run[1] - run[0] > best[1] - best[0]) best = run; run = null; }
            }
            if (run && (!best || run[1] - run[0] > best[1] - best[0])) best = run;
            if (!best) continue;
            for (const fx of [0.5, 0.3, 0.7]) {
              const x = best[0] + (best[1] - best[0]) * fx, b = [x - bw, y - bh, x + bw, y + bh];
              if (b[0] < 3 || b[2] > W - 3 || b[1] < 3 || b[3] > H - 3 || taken.some((o) => hit(b, o))) continue;
              if (strict && (!ctx.isPointInPath(path, (x - bw) * api.dpr, y * api.dpr) || !ctx.isPointInPath(path, (x + bw) * api.dpr, y * api.dpr))) continue;   // the whole name on the group's ground
              at = [x, y]; break;
            }
            if (at) { taken.push([at[0] - bw, at[1] - bh, at[0] + bw, at[1] + bh]); break; }
          }
          if (at) { paintPoster(ctx, shown, at[0], at[1]); packNames.push({ id, n: text, x: at[0], y: at[1], poster: true }); break; }
        }
      });
      ctx.restore();
    }
    function otherStateNames(st, api, ctx, taken, yearNow) {
      if (!winHub || winHub.canvas2d || !winHub.statesAt || !winHub.faceAnchors || yearNow == null) return;
      const W = api.cw, H = api.ch;
      if (stN.year !== yearNow || !stN.states || !stN.states.length) { stN.year = yearNow; stN.rows = null; stN.asked = ""; stN.states = (winHub.statesAt(yearNow) || []).filter((x) => String(x.n || "").trim()); stN.byFace = new Map(stN.states.map((x) => [x.face, x])); }
      if (!stN.states.length) return;
      const key = [st.lon.toFixed(3), st.lat.toFixed(3), st.zoom.toFixed(3), W, H, api.level, yearNow].join();
      if (!api.fast && stN.asked !== key) {
        stN.asked = key; const y0 = yearNow;
        winHub.faceAnchors(stN.states.map((x) => x.face)).then((rows) => { if (stopped || stN.asked !== key || stN.year !== y0) return; stN.rows = rows; if (win) win.schedule(); }, () => {});
      }
      if (!stN.rows) return;
      const skipFaces = new Set((lastLabels || []).filter((l) => l.principal || l.ground).map((l) => l.face));
      const skipNames = new Set((lastLabels || []).map((l) => String(l.n || "").trim().toLowerCase()).concat(packNames.map((l) => l.n.toLowerCase())));
      /* a state of the past (pastLayer) is named once, by its card's answer at its label point: the Atlas's own name for it that year (the layer's key) is not written a second time */
      if (pastOK) { if (key) skipNames.add(key.split("|")[0].trim().toLowerCase()); if (targets.length) skipNames.add(String(targets[0].n || "").trim().toLowerCase()); }
      ctx.save(); ctx.font = "500 11px " + areaFont; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round"; ctx.lineWidth = 3;
      const hit = (b, o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1], placed = taken.slice(), out = [];
      const lit = memHist ? new Set([].concat(...memGroups)) : null, isLit = (r) => !!(lit && lit.has(stN.byFace.get(r.face).id));   // a members group's own states: named first, as the Poster
      const rows = stN.rows.filter((r) => r.v && stN.byFace.has(r.face) && !skipFaces.has(r.face)).sort((a, b) => (isLit(b) - isLit(a)) || (b.km2 || 1) * Math.max(0.02, b.vis) - (a.km2 || 1) * Math.max(0.02, a.vis));
      const seen = new Set();
      for (const r of rows) {
        const sx = stN.byFace.get(r.face), text = String(sx.n).trim(), lk = text.toLowerCase(); if (seen.has(lk) || skipNames.has(lk)) continue;
        const poster = isLit(r), shown = poster ? text.toUpperCase() : text; ctx.font = poster ? posterFont(W) : "500 11px " + areaFont;
        const bw = ctx.measureText(shown).width / 2 + (poster ? 5 : 3), bh = poster ? 11 : 8; let at = null;
        for (const q of r.pts && r.pts.length ? r.pts : [{ v: r.v }]) {
          const p = api.projectV(q.v[0], q.v[1], q.v[2]); if (p[2] <= 0.02) continue;
          const b = [p[0] - bw, p[1] - bh, p[0] + bw, p[1] + bh];
          if (b[0] < 3 || b[2] > W - 3 || b[1] < 3 || b[3] > H - 3 || placed.some((o) => hit(b, o))) continue;
          at = p; placed.push(b); break;
        }
        if (!at) continue;
        seen.add(lk); if (poster) paintPoster(ctx, shown, at[0], at[1]); else { ctx.lineWidth = 3; ctx.strokeStyle = halo; ctx.strokeText(text, at[0], at[1]); ctx.fillStyle = ink; ctx.fillText(text, at[0], at[1]); } out.push({ id: sx.id, n: text, x: at[0], y: at[1], poster });
      }
      stN.out = out;
      ctx.restore();
    }
    let warSides = null, lastNames = [], lastLabels = [], warHub = null, lastBoxes = { names: [], marks: [], dropped: [], ctl: null };
    const anch = { asked: "", key: "", rows: null, state: "none", timer: 0 };   // state: none | wait | have | failed
    const viewKey = (st, cw, ch, level) => [st.lon.toFixed(4), st.lat.toFixed(4), st.zoom.toFixed(4), cw, ch, level, tlStep() ? tlStep().date || tlStep().year : ""].join();   // the level is in it: the faces are asked for at the level the view draws
    const anchorsCurrent = (st, o) => !isWar || !warSides || !warHub || anch.state === "failed" || (anch.state === "have" && anch.key === viewKey(st, o.cw, o.ch, o.level));
    function askAnchors(st, api) {
      const key = viewKey(st, api.cw, api.ch, api.level); if (anch.asked === key) return; anch.asked = key;
      const faces = [].concat(warSides.v ? warSides.v.faces || [] : [], warSides.l ? warSides.l.faces || [] : []);
      if (!faces.length || !warHub || !warHub.faceAnchors) { anch.state = "failed"; return; }
      if (anch.state !== "have") anch.state = "wait";
      clearTimeout(anch.timer); anch.timer = setTimeout(() => { if (stopped || anch.asked !== key || anch.key === key) return; if (!anch.rows) anch.state = "failed"; anch.key = key; if (win) win.schedule(); }, 6000);   // a worker that never answers must not hold the window unsettled for ever
      // each side's principal entity is asked in the piece of its face that holds its own capital of the year (Rome's Italy, not the strip of North Africa an ally held in the same face)
      const near = [warSides.v, warSides.l].filter((sd) => sd && sd.pface >= 0 && sd.pcap).map((sd) => ({ face: sd.pface, lon: sd.pcap[0], lat: sd.pcap[1] }));
      warHub.faceAnchors(faces, near).then((rows) => { if (stopped || anch.asked !== key) return; anch.rows = rows; anch.key = key; anch.state = "have"; if (win) win.schedule(); }, () => { if (anch.asked === key && !anch.rows) { anch.state = "failed"; anch.key = key; if (win) win.schedule(); } });
    }
    function warMarks(st, ctx, api) {
      if (!warSides) return;
      const W = api.cw, H = api.ch;
      if (!api.fast) askAnchors(st, api);
      if (anch.state === "wait" && !anch.rows) { lastNames = []; lastLabels = []; return; }   // not yet: a name at the centroid would flash on the wrong ground and jump
      const sides = [["v", "victors"], ["l", "defeated"]].filter((q) => warSides[q[0]]);
      // the zoom controls' box in the window's CSS px (refreshed at rest), kept clear
      const cvR = cv.getBoundingClientRect(), zc = host.querySelector(".mc-zoom");
      if (!api.fast || !warMarks.ctl) { const zr = zc ? zc.getBoundingClientRect() : null; warMarks.ctl = zr && zr.width ? [zr.left - cvR.left - 6, zr.top - cvR.top - 6, zr.right - cvR.left + 6, zr.bottom - cvR.top + 6] : null; }
      const ctl = warMarks.ctl;
      ctx.save(); ctx.font = posterFont(W); ctx.textAlign = "center"; ctx.textBaseline = "middle";   // a war side's name is the Poster (2026-12-04)
      const placed2 = [], named = [], labelsNow = [];
      const hit = (b, o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1];
      // per side: its name, the name's width, and the points inside its faces (the biggest face on screen first, each face's best point first) that are on the globe's near side
      const info = sides.map(([k]) => {
        const sd = warSides[k], text = String(sd.n || "").trim(); if (!text) return null;
        const faceSet = new Set(sd.faces || []), w = ctx.measureText(text.toUpperCase()).width + 4;
        let cands = (anch.rows || []).filter((r) => r.v && faceSet.has(r.face)).sort((a, b2) => (b2.km2 || 1) * Math.max(0.02, b2.vis) - (a.km2 || 1) * Math.max(0.02, a.vis));
        /* THE NAME STANDS ON THE PRINCIPAL ENTITY'S OWN FACE (Oct 2026): "Rome" on Rome's face, not on an ally's strip that happens to be bigger on screen. Only when the principal has no face in the display year (or none of it
           is on the visible globe, so no point of it can be asked) does the name fall back to the side's biggest face, as before. */
        const own = sd.pface != null && sd.pface >= 0 ? cands.filter((r) => r.face === sd.pface) : [];
        if (own.length) cands = own;
        const pts = []; for (const r of cands) for (const q of r.pts && r.pts.length ? r.pts : [{ v: r.v }]) { const p = api.projectV(q.v[0], q.v[1], q.v[2]); if (p[2] > 0.02) { p.face = r.face; pts.push(p); } }
        return { k, sd, text, w, bw: w / 2 + 3, bh: 11, pts, principal: !!own.length };
      }).filter(Boolean);
      const boxAt = (o, x, y) => [x - o.bw, y - o.bh, x + o.bw, y + o.bh];
      const sbW = scaleBar(api, st), sbB = sbW ? sbW.box : null;
      const roomy = (o, x, y) => { const b = boxAt(o, x, y); return b[0] >= 3 && b[2] <= W - 3 && b[1] >= 3 && b[3] <= H - 3 && !(ctl && hit(b, ctl)) && !(sbB && hit(b, sbB)); };
      /* where the name's text goes for a point inside a face: centred on it; and, when the faces are small and the names crowd, beside it with the point at the box's edge (right, left, above, below) — the point is still on the
         side's ground, the text is next to it, as a name stands beside a dot. Ranked: every point with the name ON it first (best point first), and only then the names beside a point (a name over somebody else's ground is the thing to avoid). */
      for (const o of info) { o.opts = []; o.pts.forEach((p, n) => { [[0, 0], [o.bw, 0], [-o.bw, 0], [0, -o.bh], [0, o.bh]].forEach((d, v) => { const tx = p[0] + d[0], ty = p[1] + d[1]; if (roomy(o, tx, ty)) o.opts.push({ p, t: [tx, ty], rank: (v ? 1000 : 0) + n, beside: v > 0 }); }); }); }
      // two names: the pair of placements (best-ranked first) whose boxes do not meet
      let chosen = null;
      if (info.length === 2) {
        const [a, b2] = info; let best = null;
        for (const x of a.opts) for (const y of b2.opts) if ((!best || x.rank + y.rank < best[0]) && !hit(boxAt(a, x.t[0], x.t[1]), boxAt(b2, y.t[0], y.t[1]))) best = [x.rank + y.rank, x, y];
        if (best) chosen = [best[1], best[2]];
      }
      info.forEach((o, n) => {
        let pick = chosen ? chosen[n] : o.opts.find((q) => !placed2.some((bx) => hit(boxAt(o, q.t[0], q.t[1]), bx))) || null, at = pick ? pick.t : null, ground = !!pick, beside = !!(pick && pick.beside), pt = pick ? pick.p : null;
        if (!at) {   // no point inside the side's faces has room for its name: the centroid, or the biggest face's best point, pushed in (it may then stand off its own ground — `ground: false`)
          const p = o.pts.length ? o.pts[0] : api.project(o.sd.lon, o.sd.lat); if (!o.pts.length && p[2] < 0) return;
          let x = Math.max(o.bw + 3, Math.min(W - o.bw - 3, p[0])), y = Math.max(o.bh + 3, Math.min(H - o.bh - 3, p[1]));
          const free = (xx, yy) => roomy(o, xx, yy) && !placed2.some((q) => hit(boxAt(o, xx, yy), q));
          for (let tries = 0; tries < 8 && !free(x, y); tries++) { const bb = boxAt(o, x, y); if (ctl && hit(bb, ctl)) x = Math.max(o.bw + 3, ctl[0] - o.bw - 1); else y = y + 17 > H - o.bh - 3 ? Math.max(o.bh + 3, y - 34) : y + 17; }
          at = [x, y]; pt = p; ground = false;
        }
        placed2.push(boxAt(o, at[0], at[1]));
        paintPoster(ctx, o.text.toUpperCase(), at[0], at[1]); named.push(o.text); labelsNow.push({ k: o.k, n: o.text, x: pt[0], y: pt[1], tx: at[0], ty: at[1], w: o.w, ground, beside, face: pt.face == null ? -1 : pt.face, pface: o.sd.pface == null ? -1 : o.sd.pface, principal: o.principal });
      });
      lastNames = named; lastLabels = labelsNow;
      ctx.restore();
    }
    /* THE SCALE BAR (2026-11-14, the owner: "add a thin bar in the bottom left indicating the distances/length of that bar on the map"): a thin line with an end tick at each end
       in the window's bottom-left corner (the zoom column is top-right), its length a round 1, 2 or 5 × 10ⁿ in the reader's units (Settings → Units: km, else mi; m or ft below
       one), measured at the window's centre — the globe is drawn in perspective from straight above that point, so its scale there is the same in every direction, and it is
       measured anew at every frame (a zoom, a pan, a latitude). Not drawn while the globe's rim is in the window: a scale on a whole hemisphere would be true only at its
       centre. The bar is ground no name may cover (`clear`, the war names' `roomy`); `boxes().scale` is what the suites read. */
    function scaleBar(api, st) {
      if (!api || !api.project || !isFinite(st.lat)) return null;
      const W = api.cw, H = api.ch, far = Math.max(Math.hypot(api.cx, api.cy), Math.hypot(W - api.cx, api.cy), Math.hypot(api.cx, H - api.cy), Math.hypot(W - api.cx, H - api.cy));
      if (!(api.radius > far)) return null;   // the rim is in the window
      const d = 0.05, la = st.lat > 89 ? st.lat - d : st.lat, p0 = api.project(st.lon, la), p1 = api.project(st.lon, la + d);
      if (p0[2] < 0 || p1[2] < 0) return null;
      const px = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); if (!(px > 0)) return null;
      const kmPerPx = (d * Math.PI / 180 * 6371.0088) / px;
      const imperial = !!(S.settings && S.settings.units === "imperial");
      const maxPx = Math.max(40, Math.min(110, W * 0.3));
      // the units: km (m below 1 km), or mi (ft below 1 mi)
      let unitKm = imperial ? 1.609344 : 1, big = imperial ? "mi" : "km";
      if (maxPx * kmPerPx < unitKm) { unitKm = imperial ? 0.0003048 : 0.001; big = imperial ? "ft" : "m"; }
      const perPx = kmPerPx / unitKm, maxV = maxPx * perPx;
      const mag = Math.pow(10, Math.floor(Math.log10(maxV)));
      const v = [5, 2, 1].map((m) => m * mag).find((x) => x <= maxV) || mag;
      const len = v / perPx;
      const text = (v >= 1000 ? Math.round(v).toLocaleString("en-GB") : String(+v.toPrecision(3))) + " " + big;
      const x0 = 10, y0 = H - 9, tw = wOfScale(text);
      return { len, text, x0, y0, box: [x0 - 4, y0 - 21, x0 + Math.max(len, tw) + 4, y0 + 5] };
    }
    const SCALE_FONT = () => "500 10.5px " + font;
    const scaleW = new Map();
    function wOfScale(text) { const k = font + "|" + text; let w = scaleW.get(k); if (w == null) { const c = (wOfScale.c || (wOfScale.c = document.createElement("canvas").getContext("2d"))); c.font = SCALE_FONT(); w = c.measureText(text).width; scaleW.set(k, w); } return w; }
    function paintScaleBar(ctx, sb) {
      const x0 = sb.x0, x1 = sb.x0 + sb.len, y = sb.y0;
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      const path = () => { ctx.beginPath(); ctx.moveTo(x0, y - 5); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y - 5); };
      path(); ctx.strokeStyle = halo; ctx.lineWidth = 3.4; ctx.stroke();
      path(); ctx.strokeStyle = ink; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.font = SCALE_FONT(); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.lineWidth = 3; ctx.strokeStyle = halo; ctx.strokeText(sb.text, x0, y - 8); ctx.fillStyle = ink; ctx.fillText(sb.text, x0, y - 8);
      ctx.restore();
    }
    const memTint = (i) => (i === 0 ? TINT_SEL : i === 1 ? (X.TINT_LATE || TINT_SEL) : (X.TINT_THIRD || X.TINT_LATE || TINT_SEL));
    const extYear = () => (tlStep() ? tlStep().year : memYear);
    const extKey = (level) => extYear() + "@" + Math.min(2, level | 0);
    const extCurrent = (o) => !memHist || !memHasPaint || extR.key === extKey(o.level);
    let extCv = null, landCv = null;
    function extPath(c, api, rings) {   // unit-vector rings -> a path in the window's CSS px, broken behind the horizon
      for (const ring of rings) {
        const n = ring.length / 3; let pen = false;
        for (let i = 0; i <= n; i++) {
          const j = (i % n) * 3, p = api.projectV(ring[j], ring[j + 1], ring[j + 2]);
          if (p[2] < 0.002) { pen = false; continue; }
          if (pen) c.lineTo(p[0], p[1]); else { c.moveTo(p[0], p[1]); pen = true; }
        }
      }
    }
    function paintExtents(ctx, api) {
      const key = extKey(api.level);
      if (extR.key !== key && extR.asked !== key && winHub && winHub.entityRings) {
        extR.asked = key; const y = extYear(), lv = Math.min(2, api.level | 0);
        const groupRings = (ids) => {   // an extent's rings from the history, a pack state's from its pack (one request per pack); null while either is not in
          const ext = ids.filter((id) => EXT_ID.test(id)), byPack = new Map();
          for (const id of ids) { const p = packOf(id); if (p) { let l = byPack.get(p); if (!l) byPack.set(p, l = []); l.push(id); } }
          const ps = []; if (ext.length) ps.push(winHub.entityRings(ext, y, lv)); for (const [p, l] of byPack) ps.push(winHub.packRings ? winHub.packRings(p, l, y, lv) : Promise.resolve(null));
          return Promise.all(ps).then((rs) => (rs.some((r) => r == null) ? null : { faces: [], rings: [].concat.apply([], rs.map((r) => r.rings)) }));
        };
        const none = () => Promise.resolve({ faces: [], rings: [] });
        Promise.all(memPaint.map((ids, i) => Promise.all([ids.length ? groupRings(ids) : none(), (memMinus[i] || []).length ? groupRings(memMinus[i]) : none()]))).then((rs) => {
          if (stopped || extR.asked !== key) return;
          if (rs.some((r) => r[0] == null || r[1] == null)) { extR.asked = ""; return; }   // the history (or a pack) is not in yet: asked again at the next frame (the hub's onChange redraws when it lands)
          extR.key = key; extR.groups = rs.map((r, i) => ({ rings: r[0].rings, minus: r[1].rings, tint: memTint(i) })); if (win) win.schedule();
        }, () => { extR.asked = ""; });
      }
      if (!extR.groups) return;
      for (const g of extR.groups) {
        if (!g.rings.length) continue;
        const t = g.tint;
        // the fill: the group's tint over the land (the land mask keeps it off the sea where the window's coast is finer than the rings' level)
        // a group with `minus` rings is clipped to everything OUTSIDE them: a huge rectangle and the minus rings, even-odd
        const cutMinus = (m) => { if (!g.minus || !g.minus.length) return; m.beginPath(); m.rect(-1e5, -1e5, 2e5, 2e5); extPath(m, api, g.minus); m.clip("evenodd"); };
        paintMasked(ctx, api, (m) => { m.save(); cutMinus(m); m.beginPath(); extPath(m, api, g.rings); m.fillStyle = "rgba(" + t.rgb + "," + t.fillA + ")"; m.fill(); m.restore(); });
        // the outline: a band OUTSIDE the union only, stroked at twice the width with the union's own fill then cut out of it, so a line two of the group's extents share is not drawn
        if (!extCv) extCv = document.createElement("canvas");
        if (extCv.width !== cv.width || extCv.height !== cv.height) { extCv.width = cv.width; extCv.height = cv.height; }
        const o = extCv.getContext("2d"); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, extCv.width, extCv.height); o.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
        o.save(); cutMinus(o);
        o.beginPath(); extPath(o, api, g.rings);
        o.lineJoin = "round"; o.lineCap = "round"; o.lineWidth = 2 * 1.1; o.strokeStyle = t.line; o.stroke();   // 1.1 px outside (2026-12-05: half the 2.2 it was)
        o.globalCompositeOperation = "destination-out"; o.fillStyle = "#000"; o.fill(); o.globalCompositeOperation = "source-over";
        o.restore();
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (t.glow) { ctx.shadowColor = t.glow; ctx.shadowBlur = 7 * api.dpr; ctx.drawImage(extCv, 0, 0); ctx.shadowBlur = 0; ctx.shadowColor = "transparent"; }
        ctx.drawImage(extCv, 0, 0); ctx.restore();
      }
    }
    // Card and glossary windows use size to distinguish the featured locations.
    // Keep the fill independent of the selection tint for areas and routes.
    function paintPoint(ctx, p, square, radius, width) {
      ctx.save();
      ctx.beginPath();
      if (square) ctx.rect(p[0] - radius, p[1] - radius, 2 * radius, 2 * radius);
      else ctx.arc(p[0], p[1], radius, 0, Math.PI * 2);
      ctx.fillStyle = "#c8453c";
      ctx.fill();
      ctx.lineWidth = width;
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.stroke();
      ctx.restore();
    }
    function marks(st, api, ctx) {
      cols();
      ctx.save(); ctx.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
      const W = api.cw, H = api.ch, shelf = locKind === "shelf", sea = locKind === "sea";
      if (memHist && memHasPaint) paintExtents(ctx, api);   // a members group's extents (2026-11-19): under every mark and name
      // the authored area (or a water place's known outline, shaded as a sea)
      const oo = ownOutline(), wr = oo ? null : waterRings(), areaRings = locArea || wr || (oo && oo.water ? oo.rings : null), seaLike = sea || (!!(wr || (oo && oo.water)) && !locArea);
      // a studied sibling's area is NOT shaded (2026-12-04, on request: Mesopotamia was tinted in every World History window): only the card's own area is; a sibling keeps its name alone (below)
      const ownEdge = () => paintMasked(ctx, api, (m) => {   // the band just inside a land area's own outline, cut to the land (a water's edge: paintWaterArea)
        if (!landCv) landCv = document.createElement("canvas");
        if (landCv.width !== cv.width || landCv.height !== cv.height) { landCv.width = cv.width; landCv.height = cv.height; }
        const o = landCv.getContext("2d"); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, landCv.width, landCv.height); o.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
        o.beginPath(); for (const ring of oo.rings) addPath(o, api, ring, true);
        o.lineJoin = "round"; o.strokeStyle = selLine(TINT_SEL.line); o.lineWidth = 2.2; o.stroke();
        o.globalCompositeOperation = "destination-in"; o.fillStyle = "#000"; o.fill(); o.globalCompositeOperation = "source-over";   // the half of the stroke INSIDE the area: outside it an island's band would be cut away with the sea
        m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.drawImage(landCv, 0, 0); m.restore();
      }, false);
      if (oo && !oo.water) {   // a land area's own outline: the selection's gold over the land, and the band round it (a water's is filled below, as a sea, then banded)
        paintMasked(ctx, api, (m) => { m.beginPath(); for (const ring of oo.rings) addPath(m, api, ring, true); m.fillStyle = tintFill; m.fill(); }, false);
        ownEdge();
      }
      if (areaRings) {
        const sea = seaLike;
        const paintArea = (m) => {
          m.beginPath(); for (const ring of areaRings) (locArea ? addAreaPath(m, api, ring) : addPath(m, api, ring, true));
          m.fillStyle = tintFill; m.fill();
          if (locArea) { m.beginPath(); for (const ring of areaRings) addPath(m, api, ring, true); }   // the outline is the rings' own edge, never the rim
          if (locArea && locLand) {   // the union's outer edge only (see LAND REGIONS)
            if (!landCv) landCv = document.createElement("canvas");
            if (landCv.width !== cv.width || landCv.height !== cv.height) { landCv.width = cv.width; landCv.height = cv.height; }
            const o = landCv.getContext("2d"); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, landCv.width, landCv.height); o.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
            o.beginPath(); for (const ring of areaRings) addPath(o, api, ring, true);
            o.setLineDash([7, 5]); o.strokeStyle = selLine(TINT_SEL.line); o.lineWidth = 2; o.stroke(); o.setLineDash([]);
            o.globalCompositeOperation = "destination-out"; o.fillStyle = "#000"; o.fill(); o.globalCompositeOperation = "source-over";
            m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.drawImage(landCv, 0, 0); m.restore();
          } else if (locArea) { m.setLineDash([7, 5]); m.strokeStyle = selLine(TINT_SEL.line); m.lineWidth = 2; m.stroke(); m.setLineDash([]); }
        };
        const ownLake = !!(oo && oo.lake && !wr && !locArea);
        if (sea && !locArea) paintWaterArea(st, ctx, api, areaRings, ownLake, ownLake ? 0 : waterSlack(areaRings, !!wr));
        else if (shelf) paintArea(ctx); else paintMasked(ctx, api, paintArea, sea);
      }
      if (areaSet) {   // a set of areas in two shades (members.areas): the lighter second part first, the first part over it; even-odd, so a ring's holes stay open
        const tints = [X.TINT_AREA1 || TINT_SEL, X.TINT_AREA2 || TINT_SEL], thin = api.fast ? 0.6 : 0.9;
        paintMasked(ctx, api, (m) => {
          for (let i = areaSet.parts.length - 1; i >= 0; i--) {
            const t = tints[Math.min(i, 1)];
            m.beginPath(); for (const ring of areaSet.parts[i].rings) addPath(m, api, ring, true);
            m.fillStyle = "rgba(" + t.rgb + "," + t.fillA + ")"; m.fill("evenodd");
            m.strokeStyle = t.line; m.lineWidth = thin; m.stroke();
          }
        }, false);
      }
      /* THE WINDOW'S NAMES, LAID OUT BY THE LABEL ENGINE'S RULES (Oct 2026, the owner's phone: on the Tiber's window "Pyrgi", "Veii" and "Tiber" ran into one another and into the dots). Everything that is not a name is a MARK and
         is ground no name may cover — every sibling's dot (whether or not its name is placed), the home square, the card's own dot, the range's peaks — and the zoom controls are ground too. The names are then placed one at a time
         in PRIORITY order, each at the first of its candidate places that lies wholly inside the frame and meets no mark and no name already placed: the card's own river's name, the card's own place's name (these two are the
         answer or the subject: never dropped, they take their preferred place if no other is clear), the home square's name, then the siblings, nearest to the window's centre first. A name no place of which is clear is DROPPED (the
         label engine's rule: higher priority wins, a name that does not fit is not drawn); its dot stays. */
      const markBoxes = [], nameBoxes = [], plan = [];
      const hit = (b, o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1];
      const cvR = cv.getBoundingClientRect(), zc = host.querySelector(".mc-zoom");
      if (!api.fast || !marks.ctl) { const zr = zc ? zc.getBoundingClientRect() : null; marks.ctl = zr && zr.width ? [zr.left - cvR.left - 4, zr.top - cvR.top - 4, zr.right - cvR.left + 4, zr.bottom - cvR.top + 4] : null; }
      const ctlR = marks.ctl;
      if (!api.fast || !marks.scopeBox) { const se = host.querySelector(".mc-scope"), sr = se ? se.getBoundingClientRect() : null; marks.scopeBox = sr && sr.width ? [sr.left - cvR.left - 4, sr.top - cvR.top - 4, sr.right - cvR.left + 4, sr.bottom - cvR.top + 4] : null; }
      const scopeR = marks.scopeBox;
      const addMark = (kind, x, y, hw, hh) => markBoxes.push({ kind, box: [x - hw, y - hh, x + hw, y + hh] });
      const widths = marks.widths || (marks.widths = new Map());
      const wOf = (font2, text) => { const k = font2 + "|" + text; let w = widths.get(k); if (w == null) { ctx.font = font2; w = ctx.measureText(text).width; widths.set(k, w); } return w; };
      const sb = scaleBar(api, st), sbR = sb ? sb.box : null;   // the scale bar's corner is ground too
      const clear = (b) => b[0] >= 2 && b[1] >= 2 && b[2] <= W - 2 && b[3] <= H - 2 && !(ctlR && hit(b, ctlR)) && !(scopeR && hit(b, scopeR)) && !(sbR && hit(b, sbR)) && !markBoxes.some((m) => hit(b, m.box)) && !nameBoxes.some((q) => hit(b, q.box));
      /* the places a name may take round a point mark of half-size r: right, left, above, below, then the four corners (the text's box is its width plus 2 px each side, `half` high) */
      const around = (x, y, r, w, half) => [0, 9].reduce((all, ring) => all.concat(ring1(x, y, r + ring, w, half)), []);   // the near ring, then one 9 px further out (a name beside a crowd of dots rather than none)
      const ring1 = (x, y, r, w, half) => {
        const g = r + 3, hw = w + 4;
        return [[x + g, y, "left"], [x - g, y, "right"], [x - hw / 2 + 2 + w / 2, y - g - half, "center"], [x, y + g + half, "center"], [x + g, y - g - half + 4, "left"], [x + g, y + g + half - 4, "left"], [x - g, y - g - half + 4, "right"], [x - g, y + g + half - 4, "right"]]
          .map((c) => ({ x: c[0], y: c[1], align: c[2], box: c[2] === "left" ? [c[0] - 2, c[1] - half, c[0] + w + 2, c[1] + half] : c[2] === "right" ? [c[0] - w - 2, c[1] - half, c[0] + 2, c[1] + half] : [c[0] - w / 2 - 2, c[1] - half, c[0] + w / 2 + 2, c[1] + half] }));
      };
      const centred = (x, y, w, half) => ({ x, y, align: "center", box: [x - w / 2 - 2, y - half, x + w / 2 + 2, y + half] });
      // a name: its candidate places in preference order; `must` = never dropped (the first candidate stands when none is clear)
      const placeName = (text, font2, cands, o) => {
        text = String(text).replace(/(^|[\s(])St\.? (?=[A-ZÀ-Þ])/g, "$1Saint ");   // Saint in full (2026-11-13), as the Atlas page's worker writes it
        const shown = o.poster ? text.toUpperCase() : text;   // the Poster is drawn in capitals; the boxes keep the name as written
        const w = wOf(font2, shown); const list = typeof cands === "function" ? cands(w) : cands; if (!list.length) return null;
        const at = list.find((c) => clear(c.box)) || (o.must ? list[0] : null);
        if (!at) { droppedNames.push(text); return null; }
        /* THE CARD'S OWN NAME OUTRANKS A SIBLING'S DOT (2026-11-13; test-card-windows-fixes §3, the Tiber): a name that must stand and found
           no clear place takes its first one, and a sibling dot under it is left off this window — never drawn under the name. */
        if (o.must && o.own && !clear(at.box)) {
          for (let i = markBoxes.length - 1; i >= 0; i--) {
            const mb = markBoxes[i]; if ((mb.kind !== "dot" && mb.kind !== "square") || !hit(at.box, mb.box)) continue;
            const cx = (mb.box[0] + mb.box[2]) / 2, cy = (mb.box[1] + mb.box[3]) / 2;
            const k = sibAt.findIndex((sa) => Math.abs(sa[0] - cx) < 0.5 && Math.abs(sa[1] - cy) < 0.5);
            if (k >= 0) { sibAt.splice(k, 1); markBoxes.splice(i, 1); }
          }
        }
        nameBoxes.push({ text, box: at.box, own: !!o.own }); plan.push({ text: shown, font: font2, x: at.x, y: at.y, align: at.align, color: o.color || ink, lw: o.lw || 3, halo: o.halo || null, poster: !!o.poster });
        return at;
      };
      const droppedNames = [];
      const nm0 = gameCapFirst(dot ? dot.n : isMembers && host.getAttribute("data-map-name") ? host.getAttribute("data-map-name") : targets.length ? targets[0].n : "");   // a seatless members window: its group's name (app.js cardLocatorWindowHTML)
      // ---- the marks ----
      let sibAt = [], anchorAt = null, faceAt = [], alsoAt = [], areaAt = [];
      /* a war window draws the card's OWN further places (`locator.also`, 2026-12-13, on request, rm-350: the battle sites of the Gallic Wars) but still no studied sibling and no home square */
      if (sibOf) {
        const groups = new Map();
        const hideSet = new Set((meLoc && meLoc.hide) || []);   // places this card's window leaves off (`locator.hide`)
        const myKeys = new Set(key ? key.split("|") : []);
        for (let d of isWar ? [] : sib.dots) {
          if (hideSet.size && (hideSet.has(String(d.n || "").trim().toLowerCase()) || hideSet.has(String(d.within || "").trim().toLowerCase()))) continue;
          if (!S.cards || !S.cards[d.id]) continue;
          if (d.map) {   // a geography map card (app.js locatorSiblings): resolved off the card-faces table
            const L = FACES && FACES.layers[d.map.layer]; if (!L) continue;
            // the same shape as this card's own (a country card and its capital's card): naming it here would answer this card's question
            const dk = d.map.keys.length ? d.map.keys : cardMapKeys(CARD_BY_ID[d.id]);   // a sibling with no authored key: its places through the join (the sibling list is cached before the index lands)
            if (dk.some((k2) => myKeys.has(k2))) continue;
            if (d.kind === "face") { const t = L[dk[0]]; if (t) { const p = api.project(t[1], t[2]); if (inView(api, p)) faceAt.push([p[0], p[1], d.n]); } continue; }
            const P = (FACES.dots[d.map.layer] || {})[d.map.dot]; if (!P) continue;
            d = { id: d.id, n: d.n, c: [P[0], P[1]], kind: "point" };
          }
          if (!d.map && d.kind !== "regionname" && d.id !== sibCard) { const so = sibOutline(d.id); if (so) { const nmA = String(d.n || "").trim().toLowerCase(); if (nmA && nmA !== String(nm0 || "").trim().toLowerCase() && !(dot && nmA === String(dot.n || "").trim().toLowerCase())) { const p = api.project(d.c[0], d.c[1]); if (inView(api, p)) areaAt.push([p[0], p[1], d.n, true, so.water ? waterInk : null]); } continue; } }   // an outlined sibling: its name alone, never shaded (2026-12-04)
          if (d.kind !== "regionname" && !d.map) { const ar = sibAreaOf(d); if (ar) { const nmA = String(d.n || "").trim().toLowerCase(); if (nmA && nmA !== String(nm0 || "").trim().toLowerCase() && !(dot && nmA === String(dot.n || "").trim().toLowerCase())) { const p = api.project(d.c[0], d.c[1]); if (inView(api, p)) areaAt.push([p[0], p[1], d.n, true, ar === "water" ? waterInk : null]); } continue; } if (d.kind !== "battle" && (marksHas("peak", d.id) || summit(d.kind, d.n))) d = Object.assign({}, d, { kind: "peak" }); }   // an area is a name, never a dot; a mountain the peak triangle (2026-11-19)
          if (d.kind === "regionname") { if (String(d.n).trim().toLowerCase() !== String(nm0 || "").trim().toLowerCase()) { const p = api.project(d.c[0], d.c[1]); if (inView(api, p)) faceAt.push([p[0], p[1], d.n, true]); } continue; }   // a region of the collection (an area: its name italic): its name alone (app.js locatorSiblings)
          const k = String(d.within || d.n || "").trim().toLowerCase(); if (!k || (locWithin && k === locWithin)) continue; if (anchor && k === anchor.n.toLowerCase()) continue;
          // the card's OWN place, studied on another card (2026-10-29, the owner: "the atlas window seems to display the text label for Alexandria twice, possibly because i already discovered
          // the city in another card"): the sibling is the same city as the card's dot — by name, or within a few kilometres — so it is the dot already drawn, not a second mark and name
          if (dot && (k === String(dot.n || "").trim().toLowerCase() || (d.c && Math.abs(d.c[0] - dot.c[0]) < 0.03 && Math.abs(d.c[1] - dot.c[1]) < 0.03))) continue;
          const isCity = !d.within || String(d.n || "").trim().toLowerCase() === k; let g = groups.get(k);
          if (!g) groups.set(k, g = { n: d.within || d.n, c: d.c, kind: d.kind, city: isCity }); else if (isCity && !g.city) { g.c = d.c; g.n = d.n; g.kind = d.kind; g.city = true; }
          if (isCity && d.kind === "peak") g.kind = "peak";
          if (isCity && capitalCard(d.id)) g.cap = true;
        }
        groups.forEach((g) => { const p = api.project(g.c[0], g.c[1]); if (inView(api, p)) sibAt.push([p[0], p[1], g.n, g.kind !== "peak" && g.kind !== "battle" && (g.cap || capitalName(g.n)) ? "capital" : g.kind]); });
        // a region's name that a studied DOT of the same name already carries (Uruk: the city's card and the Uruk period's region, 2026-11-15) is named once, at the dot
        if (faceAt.length && sibAt.length) { const dotNames = new Set(sibAt.map((sa) => String(sa[2] || "").trim().toLowerCase())); faceAt = faceAt.filter((fa) => !(fa[3] && dotNames.has(String(fa[2] || "").trim().toLowerCase()))); }
        // the card's own further places (`locator.also`): drawn whether or not anything has been studied, as named dots beside its own
        /* …with a larger mark when the entry has a role (a person's birth and death places, a ruler's capital as the square; 2026-11-18), as a region's italic name alone when it is a `label`,
           else the red sibling dot it always was */
        for (const a of extras) { const p = api.project(a.at[0], a.at[1]); if (!inView(api, p)) continue; if (a.label) faceAt.push([p[0], p[1], a.name, true]); else if (a.role) alsoAt.push([p[0], p[1], a.name, a.peak || summit(a.kind, a.name) ? "peak" : capitalName(a.name) ? "capital" : a.role]); else sibAt.push([p[0], p[1], a.name, a.peak || summit(a.kind, a.name) ? "peak" : capitalName(a.name) ? "capital" : "point"]); }   // `peak` (rm-327's Vesuvius, 2026-12-17): the red peak triangle
        if (alsoAt.length) { const an = new Set(alsoAt.map((aa) => String(aa[2] || "").trim().toLowerCase())); sibAt = sibAt.filter((sa) => !an.has(String(sa[2] || "").trim().toLowerCase())); }   // a studied sibling at one of the card's own role'd places (wh-327's Athens) is that mark, not a second one
        for (const aa of alsoAt) addMark(aa[3] === "peak" ? "peak" : aa[3] === "capital" ? "square" : "dot", aa[0], aa[1], 6, 6);
        if (scopeNow() === "col" && showHome) { const p = api.project(anchor.c[0], anchor.c[1]); if (inView(api, p)) anchorAt = [p[0], p[1]]; }
        for (const sa of sibAt) addMark(sa[3] === "battle" ? "swords" : sa[3] === "peak" ? "peak" : sa[3] === "capital" ? "square" : "dot", sa[0], sa[1], sa[3] === "battle" ? 8 : sa[3] === "peak" ? 5.6 : 4.6, sa[3] === "battle" ? 8 : sa[3] === "peak" ? 5.6 : 4.6);
        if (anchorAt) addMark("home", anchorAt[0], anchorAt[1], 5.6, 5.6);
      }
      const isWall = locKind === "wall" || (locKind === "route" && !!locRoutes);   // a route is drawn like a wall: its lines, no dot   // a wall (2026-11-13, on request: Hadrian's Wall drawn as the line it is): a thick line along its spine, no peaks, no dot
      if (locRoutes) { for (const r of locRoutes) for (const q of r) { const p = api.project(q[0], q[1]); if (inView(api, p)) addMark("wall", p[0], p[1], 3, 3); } }
      if (locSpine && isWall) { for (const q of locSpine) { const p = api.project(q[0], q[1]); if (inView(api, p)) addMark("wall", p[0], p[1], 3, 3); } }
      else if (locSpine) { const mh = Math.max(3, Math.min(9, 3.4 * Math.sqrt(st.zoom / CMAP_ZLOC))), mw = mh * 0.85; for (const q of locSpine) { const p = api.project(q[0], q[1]); if (inView(api, p)) addMark("peak", p[0], p[1] - mh * 0.1, mw + 1, mh * 0.65 + 1); } }
      let ownDotAt = null;
      const ownDesert = !isGloss && !!dot && !!window.AtlasStudy && !!window.AtlasStudy.areaOf && window.AtlasStudy.areaOf(locKind === "point" ? "" : locKind, dot.n) === "desert";   // a desert is an area: no dot once named, as a water (2026-11-19)
      const isWater = waterName() || !!(oo && oo.water), waterPx = oo && oo.water ? spanOf(oo.rings) * Math.PI / 180 * 0.46 * Math.min(api.cw, api.ch) * st.zoom : 0, tinyWater = waterPx > 0 && waterPx < 7,   // a cove too small to see at this zoom keeps its dot (Sydney Cove; the West Lake with its poet's birthplace in view)
        noDotWater = !tinyWater && (((isWater || ownDesert) && (revealed || !!locArea || !!wr)) || !!oo), isPeak = !isWater && peakMark();
      /* THE SQUARE IS A CAPITAL'S (2026-11-16, the owner: "in gloss popup atlas windows, locations should only ever use square icons if they are currently the capital city of a country"):
         a glossary window's own point is the red square only when its registry kind is `capital` (a present-day national capital; app.js glossWindowHTML clears the kind where Natural
         Earth's flag is not one), every other point the red circle. A card's window keeps its rule: the square without a sibling, the circle with them. */
      const ownSquare = isGloss ? placeKind === "capital" : (!sibCard || (isMembers && memYear != null && !cardLocator(CARD_BY_ID[sibCard])) || ((cardLocator(CARD_BY_ID[sibCard]) || {}).role === "capital") || capitalCard(sibCard));   // the seat is the square only when it IS the dot: a card with a locator draws the locator's place there (rm-371's Nola, a death place, 2026-11-19), square only by `locator.role`   // a ruler's capital at the card's own dot (`locator.role`, 2026-11-18)   // a state's seat on its own year's borders is its capital: the square (2026-11-18)
      if (dot && !noDotWater && !(locKind === "river" && !!ownLines) && locKind !== "range" && !isWall && locKind !== "region" && locKind !== "sea" && locKind !== "shelf") { const p = api.project(dot.c[0], dot.c[1]); if (p[2] >= 0) { ownDotAt = p; addMark(locKind === "battle" ? "swords" : isPeak ? "peak" : ownSquare ? "square" : "dot", p[0], p[1], locKind === "battle" ? 9 : 7, locKind === "battle" ? 9 : 7); } }
      // ---- the names, in priority order ----
      if (ownLines && revealed) {   // the card's own river: its name on the line, at the first of several stretches that is clear
        const lines = ownLines.filter((l) => l && l.length > 1).sort((p1, p2) => p2.length - p1.length);   // the river's stretches, the longest first
        if (lines.length) {
          const rf = "italic 600 13px " + areaFont, lbl = gameCapFirst(ownName), w = wOf(rf, lbl), pts = [];
          for (const dy of [0, -11, 11]) for (const line of lines) for (const f of [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.3, 0.7, 0.25, 0.75, 0.2, 0.8, 0.15, 0.85, 0.1, 0.9, 0.05, 0.95]) { const q = line[Math.min(line.length - 1, Math.floor(line.length * f))], p = api.project(q[0], q[1]); if (p[2] >= 0 && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) pts.push(centred(p[0], p[1] + dy, w, 8)); }   // on the line at the middle first, then along it, then just above and below it
          for (const line of lines) for (const f of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9]) { const q = line[Math.min(line.length - 1, Math.floor(line.length * f))], p = api.project(q[0], q[1]); if (p[2] >= 0 && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) for (const c of ring1(p[0], p[1], 2, w, 8).slice(0, 4)) pts.push(c); }   // then beside the line, to its right and left, above and below
          placeName(lbl, rf, pts, { must: true, own: true, color: waterInk });   // a river's name is a water name: blue, italic
        }
      }
      const ownLabelAt = locLabelPt && locLabelPt.length ? locLabelPt[0] : isWall && locSpine ? locSpine[Math.floor(locSpine.length / 2)] : locArea && locArea.length ? (() => { const b = ringsBBox(locArea); return [wrapLon((b[0] + b[2]) / 2), (b[1] + b[3]) / 2]; })() : dot ? dot.c : targets.length ? targets[0].c : null;
      // a members window drawn on a past year with no seat names nothing of its own: its present-day keys are only the fallback and the frame (the Three Kingdoms' "China", 2026-10-29)
      if (revealed && ownLabelAt && nm0 && !(locKind === "river" && !!ownLines) && !(memHist && !dot)) {
        const p = api.project(ownLabelAt[0], ownLabelAt[1]), under = waterPx >= 7 && waterPx < 80 && p[2] >= 0;
        if (under) { const b = ringsBBox(oo.rings), m = api.project((b[0] + b[2]) / 2, (b[1] + b[3]) / 2), s = api.project((b[0] + b[2]) / 2, b[1]); p[0] = m[0]; p[1] = s[1] + 13; }   // a water its name would cover: the name stands just under it
        if (p[2] >= 0) {
          const beside = !!dot && !noDotWater && locKind !== "region" && locKind !== "range" && !isWall && locKind !== "sea" && locKind !== "shelf";
          /* AN AREA'S NAME IS ITALIC (2026-11-14, the owner: "region labels (e.g. Faiyum, Cyclades, Eastern Desert etc.) should be italicised"): every own name that stands ON its ground rather than
             beside a mark — a region, a range, a sea, a shelf, a water place, a glossary area or state — as the Atlas page sets its areas; a point's name beside its dot, and a wall's, stay upright */
          const posterOwn = !beside && !isWater && !isWall && locKind !== "range";   // the shaded area's own name: the Poster (it was black on the gold halo, 2026-11-29)
          const ownFont = posterOwn ? "700 " + (W < 420 ? 16 : 19) + "px " + areaFont : (!beside && !isWall ? "italic " : "") + "600 13px " + (beside || isWall ? font : areaFont);
          // beside a dot: to its right as always (10 px from its centre), then the other places round it; on an area or a range: centred on its label point, then above and below it
          placeName(nm0, ownFont, (w) => beside ? around(p[0], p[1], 7, w, 8).map((c, n) => (n === 0 ? Object.assign(c, { x: p[0] + 10, box: [p[0] + 8, c.y - 8, p[0] + 12 + w, c.y + 8] }) : c)) : [centred(p[0], p[1], w, 8), centred(p[0], p[1] - 18, w, 8), centred(p[0], p[1] + 18, w, 8), centred(p[0] - w / 2 - 14, p[1], w, 8), centred(p[0] + w / 2 + 14, p[1], w, 8)], Object.assign({ must: true, own: true, color: isWater ? waterInk : ink }, posterOwn ? { poster: true } : {}));   // the shaded area's own name is highlighted with it: black on the selection's gold (2026-11-29, on request)
        }
      }
      if (anchorAt) placeName(anchor.n, "600 11.5px " + font, (w) => around(anchorAt[0], anchorAt[1], 5.6, w, 8), {});
      for (const aa of alsoAt) { const nm = gameCapFirst(aa[2]); if (nm) placeName(nm, "600 12px " + font, (w) => around(aa[0], aa[1], 6, w, 8), { own: true }); }   // the card's own further places (a person's birth and death, a ruler's capital) outrank the siblings
      /* a studied sea's or desert's name (2026-11-19: it was a dot with its name beside it, laid with the siblings; now a name alone it stands on open ground, so it is laid before the
         siblings' names, which have their eight places round their dots to choose from) — on its point, else a little above, below or to either side */
      for (const fa of areaAt) { const nm = gameCapFirst(fa[2]); if (nm) placeName(nm, "italic 500 11px " + areaFont, (w) => [0, -14, 14, -28, 28].map((dy) => centred(fa[0], fa[1] + dy, w, 7)).concat([centred(fa[0] - w / 2, fa[1], w, 7), centred(fa[0] + w / 2, fa[1], w, 7)]), fa[4] ? { color: fa[4] } : {}); }
      sibAt.sort((a, b) => Math.hypot(a[0] - api.cw / 2, a[1] - api.ch / 2) - Math.hypot(b[0] - api.cw / 2, b[1] - api.ch / 2));   // the nearest to the window's centre first: they are the places the card is about
      for (const sa of sibAt) { const nm = gameCapFirst(sa[2]); if (nm) placeName(nm, "500 11px " + font, (w) => around(sa[0], sa[1], 4.6, w, 7), {}); }
      // a studied state's or country's name (a geography map card): centred on its label point, else just above or below it — never far from its own ground
      faceAt.sort((a, b) => Math.hypot(a[0] - api.cw / 2, a[1] - api.ch / 2) - Math.hypot(b[0] - api.cw / 2, b[1] - api.ch / 2));
      for (const fa of faceAt) { const nm = gameCapFirst(fa[2]); if (nm) placeName(nm, (fa[3] ? "italic " : "") + "500 11px " + areaFont, (w) => [centred(fa[0], fa[1], w, 7), centred(fa[0], fa[1] - 14, w, 7), centred(fa[0], fa[1] + 14, w, 7)], {}); }
      lastBoxes = { names: nameBoxes.map((q) => ({ text: q.text, own: q.own, box: q.box.slice() })), marks: markBoxes.map((m) => ({ kind: m.kind, box: m.box.slice() })), dropped: droppedNames.slice(), ctl: ctlR ? ctlR.slice() : null, scale: sb ? { text: sb.text, px: sb.len, box: sb.box.slice() } : null };
      // ---- drawing: the marks, then the names ----
      /* The routes and a wall's stretches come BEFORE the marks (2026-12-12, on request, rm-175: "ensure that the dots of the cities are displayed on top
         of the roads rather than the other way around"), so a town at a road's end is never covered by the line that reaches it. */
      if (locRoutes && locKind === "wall") {   // a wall of several stretches (cnh-722, the Great Wall): each stretch drawn as a spine is, solid gold on a dark casing
        ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); for (const r of locRoutes) addPath(ctx, api, r, false);
        ctx.strokeStyle = "rgba(60,40,0,.8)"; ctx.lineWidth = 6.5; ctx.stroke();
        ctx.strokeStyle = "rgba(" + TINT_SEL.rgb + ",1)"; ctx.lineWidth = 3.6; ctx.shadowColor = TINT_SEL.glow; ctx.shadowBlur = 6; ctx.stroke(); ctx.restore();
      } else if (locRoutes) {   // a route: each line dashed, gold on a dark casing (the stops joined in order — schematic, which the dashes say)
        for (const sea of [false, true]) {   // land legs gold on a dark casing; sea crossings blue on a navy one
          const rs = locDraw.filter((r, i) => (locStyles[i] || "").includes("w") === sea); if (!rs.length) continue;
          ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); for (const r of rs) addPath(ctx, api, r, false);
          ctx.setLineDash([7, 5]); ctx.strokeStyle = sea ? ROUTE_SEA.casing : "rgba(60,40,0,.75)"; ctx.lineWidth = 4.6; ctx.stroke();
          ctx.strokeStyle = sea ? ROUTE_SEA.fill : "rgba(" + TINT_SEL.rgb + ",1)"; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
        }
        if (locArrows) paintRouteArrows(ctx, api);
      }
      /* a wall of one spine (rm-506, Hadrian's Wall) is drawn here too, before the marks (2026-12-14, on request: "ensure the red dots are on top of the wall line rather than covered by it") */
      if (locSpine && isWall) {   // a wall: one thick line, gold on a dark casing, so it reads over land and relief at any zoom
        ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); addPath(ctx, api, locSpine, false);
        ctx.strokeStyle = "rgba(60,40,0,.8)"; ctx.lineWidth = 6.5; ctx.stroke();
        ctx.strokeStyle = "rgba(" + TINT_SEL.rgb + ",1)"; ctx.lineWidth = 3.6; ctx.shadowColor = TINT_SEL.glow; ctx.shadowBlur = 6; ctx.stroke(); ctx.restore();
      }
      if (sibOf) {   // war windows show only the card's own places with a role
        for (const sa of isWar ? [] : sibAt) {
          if (sa[3] === "battle") paintSwords(ctx, sa[0], sa[1], 6.5);
          else if (sa[3] === "peak") { ctx.beginPath(); ctx.moveTo(sa[0], sa[1] - 5); ctx.lineTo(sa[0] + 5, sa[1] + 3.6); ctx.lineTo(sa[0] - 5, sa[1] + 3.6); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = "rgba(200,69,60,.9)"; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.stroke(); }   // a studied mountain: the Atlas's peak triangle, in the siblings' red
          else paintPoint(ctx, sa, sa[3] === "capital", sa[3] === "capital" ? 3.6 : 3.4, 1);
        }
        for (const aa of alsoAt) {
          if (aa[3] === "peak") {
            ctx.save(); ctx.fillStyle = "rgba(" + TINT_SEL.rgb + ",1)"; ctx.lineWidth = 1.4; ctx.strokeStyle = "rgba(60,40,0,.75)";
            ctx.beginPath(); ctx.moveTo(aa[0], aa[1] - 6); ctx.lineTo(aa[0] + 6, aa[1] + 4); ctx.lineTo(aa[0] - 6, aa[1] + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
          } else paintPoint(ctx, aa, aa[3] === "capital", aa[3] === "capital" ? 4.5 : 4.6, 1.4);
        }
        if (anchorAt) paintPoint(ctx, anchorAt, true, 4.4, 1.2);
      }
      if (ownLines) { ctx.save(); ctx.strokeStyle = "rgba(" + TINT_SEL.rgb + ",1)"; ctx.lineWidth = 2.6; ctx.shadowColor = TINT_SEL.glow; ctx.shadowBlur = 9; ctx.beginPath(); for (const ln of ownLines) addPath(ctx, api, ln, false); ctx.stroke(); ctx.restore(); }
      if (locSpine && !isWall) {   // a range: a row of small peaks along its spine
        const mh = Math.max(3, Math.min(9, 3.4 * Math.sqrt(st.zoom / CMAP_ZLOC))), mw = mh * 0.85;
        ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.62)"; ctx.strokeStyle = halo; ctx.lineWidth = 1;
        for (const q of locSpine) { const p = api.project(q[0], q[1]); if (!inView(api, p)) continue; ctx.beginPath(); ctx.moveTo(p[0] - mw, p[1] + mh * 0.55); ctx.lineTo(p[0], p[1] - mh * 0.75); ctx.lineTo(p[0] + mw, p[1] + mh * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      }
      if (ownDotAt) {
        const p = ownDotAt;
        if (!isPeak && host.hasAttribute("data-map-plain")) paintPoint(ctx, p, false, 3.4, 1);
        else if (locKind === "battle") paintSwords(ctx, p[0], p[1], 7.5);
        else if (isPeak) {   // a mountain: the peak triangle, in the own mark's gold
          ctx.save(); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 7); ctx.lineTo(p[0] + 7, p[1] + 5); ctx.lineTo(p[0] - 7, p[1] + 5); ctx.closePath(); ctx.lineJoin = "round";
          ctx.fillStyle = "rgba(" + TINT_SEL.rgb + ",1)"; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(60,40,0,.75)"; ctx.stroke(); ctx.restore();
        } else paintPoint(ctx, p, ownSquare, ownSquare ? 5 : 5.5, 1.6);
      }
      ctx.beginPath(); ctx.arc(api.cx, api.cy, api.radius, 0, Math.PI * 2); ctx.strokeStyle = "rgba(0,0,0,0.28)"; ctx.lineWidth = 1; ctx.stroke();
      if (sb) paintScaleBar(ctx, sb);
      if (isWar) warMarks(st, ctx, api);
      ctx.textBaseline = "middle"; ctx.lineJoin = "round";
      for (const n of plan) {
        ctx.font = n.font; ctx.textAlign = n.align;
        if (n.poster) { paintPoster(ctx, n.text, n.x, n.y); continue; }   // the Poster (paintPoster)
        ctx.lineWidth = n.lw; ctx.strokeStyle = n.halo || halo; ctx.strokeText(n.text, n.x, n.y); ctx.fillStyle = n.color; ctx.fillText(n.text, n.x, n.y);
      }
      if (isWar || memHist || (pastOK && revealed)) {   // the other states' names, last: they give way to every mark and every name above (otherStateNames); on a state of the past only once the answer is shown
        const taken = markBoxes.map((m) => m.box).concat(nameBoxes.map((q) => q.box), (lastLabels || []).map((l) => [l.tx - l.w / 2 - 3, l.ty - 11, l.tx + l.w / 2 + 3, l.ty + 11]));
        if (ctlR) taken.push(ctlR); if (sbR) taken.push(sbR); if (scopeR) taken.push(scopeR);
        if (memHist && memHasPaint) packStateNames(api, ctx, taken);   // a border pack's state is named as the Poster, before the other states give way to it
        otherStateNames(st, api, ctx, taken, pastOK ? pastYear : memHist ? (tlStep() ? tlStep().year : memYear) : tlStep() ? tlStep().year : Number(host.getAttribute("data-map-year")));
      }
      if (locTags && locTags.length) paintRouteTags(ctx, api);
      ctx.restore();
    }
    /* A route's arrowhead: a gold triangle on the dark casing at the route's last point, pointing along its last stretch (taken a little way back
       along the great-circle-free straight line in degrees, as addPath draws it), so short final legs still point the right way. */
    function paintRouteArrows(ctx, api) {
      locDraw.forEach((r, ri) => {
        const st = locStyles[ri] || ""; if (st.includes("n")) return;
        const q = r[r.length - 1]; if (Math.abs(q[0]) >= 179.5) return;   // a route split at the antimeridian (Beringia) ends there without an arrow: its other half goes on
        const p = api.project(q[0], q[1]); if (p[2] < 0) return;
        let b = null;   // walk back along the drawn line to a point 10 px away: the head points along the line's last stretch, curved or straight
        for (let k = r.length - 2; k >= 0; k--) { const o = api.project(r[k][0], r[k][1]); if (o[2] < 0) break; b = o; if (Math.hypot(p[0] - o[0], p[1] - o[1]) >= 10) break; }
        if (!b) return;
        let dx = p[0] - b[0], dy = p[1] - b[1]; const L = Math.hypot(dx, dy); if (L < 0.5) return; dx /= L; dy /= L;
        const small = st.includes("s"), len = small ? 9 : 13, half = small ? 4.6 : 6.5, bx = p[0] - dx * len, by = p[1] - dy * len, sea = st.includes("w");
        ctx.save(); ctx.setLineDash([]); ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(p[0] + dx * 2, p[1] + dy * 2); ctx.lineTo(bx - dy * half, by + dx * half); ctx.lineTo(bx + dy * half, by - dx * half); ctx.closePath();
        ctx.lineWidth = small ? 1.8 : 2.2; ctx.strokeStyle = sea ? ROUTE_SEA.casing : "rgba(60,40,0,.8)"; ctx.stroke(); ctx.fillStyle = sea ? ROUTE_SEA.fill : "rgba(" + TINT_SEL.rgb + ",1)"; ctx.fill(); ctx.restore();
      });
    }
    /* A route's date tags: a small rounded box, light by day and dark at night, centred on its point or `dx`, `dy` pixels from it with a leader line; drawn last, so a name never covers one. */
    function paintRouteTags(ctx, api) {
      ctx.save(); ctx.setLineDash([]); ctx.font = "600 11px " + areaFont; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const CW = ctx.canvas.clientWidth || 1e4, CH = ctx.canvas.clientHeight || 1e4;
      const placed = [[0, 0, 260, 64], [CW - 72, 0, CW, CH]];   // the window's own controls: the Collection / All switch top left, the buttons down the right
      for (const g of locTags) {
        const W = ctx.canvas.clientWidth || 1e4, H = ctx.canvas.clientHeight || 1e4;
        const p = api.project(g[0], g[1]); if (p[2] < 0.2 || p[0] < 20 || p[1] < 20 || p[0] > W - 20 || p[1] > H - 20) continue;   // on the far side, near the rim or out of the window: a box there would float off its route
        const w = ctx.measureText(g[2]).width + 10, h = 17, gx = Number(g[3]) || 0, gy = Number(g[4]) || 0;
        /* the box stays inside the window and off every box already drawn: its own offset, then mirrored, then pushed out — else it waits for a closer zoom */
        let box = null;
        for (const [ox, oy] of [[gx, gy], [gx, -gy], [-gx, gy], [-gx, -gy], [gx, gy * 2 || 24], [gx, -(gy * 2 || 24)], [gx * 1.6, gy], [-gx * 1.6, gy]]) {
          const cx = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, p[0] + ox)), cy = Math.max(h / 2 + 4, Math.min(H - h / 2 - 4, p[1] + oy));
          const b = [cx - w / 2 - 3, cy - h / 2 - 3, cx + w / 2 + 3, cy + h / 2 + 3];
          if (!placed.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) { box = { cx, cy, b }; break; }
        }
        if (!box) continue;
        placed.push(box.b);
        const cx = box.cx, cy = box.cy, dx = cx - p[0], dy = cy - p[1], x = cx - w / 2, y = cy - h / 2;
        if (dx || dy) {   // the leader: from the route's point to the box's nearest edge, with a small dot on the route
          const ex = Math.max(x, Math.min(x + w, p[0])), ey = Math.max(y, Math.min(y + h, p[1]));
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(ex, ey); ctx.lineWidth = 1.4; ctx.strokeStyle = winDark ? "rgba(255,210,122,.85)" : "rgba(60,40,0,.75)"; ctx.stroke();
          paintPoint(ctx, p, false, 2.6, 1);
        }
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, 4); else ctx.rect(x, y, w, h);
        ctx.fillStyle = winDark ? "rgba(34,28,18,.94)" : "rgba(255,250,240,.96)"; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = winDark ? "rgba(255,210,122,.85)" : "rgba(60,40,0,.7)"; ctx.stroke();
        ctx.fillStyle = winDark ? "#ffd27a" : "#221808"; ctx.fillText(g[2], cx, cy + 0.5);
      }
      ctx.restore();
    }
    /* THE TIMELINE UNDER A WAR WINDOW (2026-10-19): a slim rail spanning only the war's own years, a pin that snaps to the steps, play and pause, step buttons; the label under the pin is the step's month and year, else its year.
       Moving the pin changes the SAME window's year (and, for the front line, its date): the spec is read at every draw, so it is a `schedule()`, not a reload. It is a slider for assistive technology (value = the step's number,
       text = its date, with the day where the plate has one), keyboard-operable (arrows, Home, End, Page Up and Down), follows Text size (`--fs`) and wraps to 360 px. */
    function mountTimeline(hub) {
      const n = tlSteps.length, t0 = tlSpan[0], t1 = tlSpan[1] + 1;
      const frac = (st) => Math.max(0, Math.min(1, (st.t - t0) / Math.max(1e-9, t1 - t0)));
      const el = document.createElement("div"); el.className = "war-tl"; el.setAttribute("role", "group"); el.setAttribute("aria-label", (isMembers ? "Timeline: " : "Timeline of the war: ") + n + " steps, from " + stepText(tlSteps[0]) + " to " + stepText(tlSteps[n - 1]));
      el.innerHTML = '<div class="wtl-bar"><div class="wtl-ctl">' +
        '<button type="button" class="wtl-btn wtl-prev" aria-label="Previous step" title="Previous step"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="wtl-btn wtl-play" aria-label="Play the steps" aria-pressed="false" title="Play"><svg class="wtl-ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg><svg class="wtl-ic-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg></button>' +
        '<button type="button" class="wtl-btn wtl-next" aria-label="Next step" title="Next step"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
        '<div class="wtl-rail"><div class="wtl-track"><div class="wtl-line"></div><div class="wtl-pin" role="slider" tabindex="0" aria-label="' + (isMembers ? "Timeline" : "War timeline") + '" aria-orientation="horizontal"></div></div>' +
        '<div class="wtl-now" aria-hidden="true"></div><div class="wtl-ends"><span class="wtl-start"></span><span class="wtl-end"></span></div></div></div>';
      const q = (c) => el.querySelector(c), track = q(".wtl-track"), pin = q(".wtl-pin"), now = q(".wtl-now"), prev = q(".wtl-prev"), next = q(".wtl-next"), play = q(".wtl-play");
      q(".wtl-start").textContent = yearText(tlSpan[0]); q(".wtl-end").textContent = yearText(tlSpan[1]);
      pin.setAttribute("aria-valuemin", "1"); pin.setAttribute("aria-valuemax", String(n));
      let playing = false, playTimer = 0;
      const stopPlay = () => { playing = false; clearTimeout(playTimer); playTimer = 0; play.setAttribute("aria-pressed", "false"); play.setAttribute("aria-label", "Play the steps"); play.title = "Play"; el.classList.remove("wtl-playing"); };
      function reflect() {
        const st = tlSteps[tlIdx], f = frac(st) * 100, txt = stepText(st);
        pin.style.left = f + "%"; pin.setAttribute("aria-valuenow", String(tlIdx + 1));
        pin.setAttribute("aria-valuetext", (st.day ? st.day + " " : "") + txt + ", step " + (tlIdx + 1) + " of " + n);
        now.textContent = txt;
        el.setAttribute("data-step", String(tlIdx)); el.setAttribute("data-date", String(st.date || st.year)); el.setAttribute("data-label", txt);
        prev.disabled = tlIdx <= 0; next.disabled = tlIdx >= n - 1;
        const tw = track.clientWidth || 200, nw = now.offsetWidth || 50, px = Math.max(nw / 2, Math.min(tw - nw / 2, (f / 100) * tw));
        now.style.left = px + "px";   // under the pin, held inside the rail's two ends
      }
      function go(i) {
        i = Math.max(0, Math.min(n - 1, i)); if (i === tlIdx) return false;
        tlIdx = i; const st = tlSteps[i];
        host.setAttribute("data-map-year", String(st.year));
        try { warSides = hub.warSides(sibCard, st.year); } catch (e) { /* the old sides stand */ }
        reflect(); if (win) win.schedule(); return true;
      }
      const tick = () => {
        playTimer = 0; if (!playing || stopped) return;
        if (win && !win.isSettled() && (tick.waited = (tick.waited || 0) + 150) < 4000) { playTimer = setTimeout(tick, 150); return; }
        tick.waited = 0;
        if (!go(tlIdx + 1) || tlIdx >= n - 1) { if (tlIdx >= n - 1) { stopPlay(); return; } }
        playTimer = setTimeout(tick, n > 60 ? 380 : 800);
      };
      play.addEventListener("click", () => {
        if (playing) { stopPlay(); return; }
        if (tlIdx >= n - 1) go(0);
        playing = true; play.setAttribute("aria-pressed", "true"); play.setAttribute("aria-label", "Pause"); play.title = "Pause"; el.classList.add("wtl-playing");
        playTimer = setTimeout(tick, n > 60 ? 380 : 800);
      });
      prev.addEventListener("click", () => { stopPlay(); go(tlIdx - 1); });
      next.addEventListener("click", () => { stopPlay(); go(tlIdx + 1); });
      pin.addEventListener("keydown", (e) => {
        const big = Math.max(2, Math.round(n / 10)); let to = null;
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = tlIdx - 1; else if (e.key === "ArrowRight" || e.key === "ArrowUp") to = tlIdx + 1;
        else if (e.key === "Home") to = 0; else if (e.key === "End") to = n - 1; else if (e.key === "PageDown") to = tlIdx - big; else if (e.key === "PageUp") to = tlIdx + big;
        if (to == null) return; e.preventDefault(); stopPlay(); go(to);
      });
      // the pointer: a press on the rail or the pin snaps to the nearest step and follows the drag
      const nearest = (clientX) => { const r = track.getBoundingClientRect(), t = t0 + Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width))) * (t1 - t0); let b = 0; tlSteps.forEach((st, i) => { if (Math.abs(st.t - t) < Math.abs(tlSteps[b].t - t)) b = i; }); return b; };
      let dragging = false;
      track.addEventListener("pointerdown", (e) => { if (e.button) return; dragging = true; stopPlay(); try { track.setPointerCapture(e.pointerId); } catch (er) {} go(nearest(e.clientX)); pin.focus({ preventScroll: true }); e.preventDefault(); });
      track.addEventListener("pointermove", (e) => { if (dragging) go(nearest(e.clientX)); });
      const up = () => { dragging = false; };
      track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
      host.insertAdjacentElement("afterend", el);
      reflect();
      if (typeof ResizeObserver !== "undefined") { try { const ro = new ResizeObserver(() => reflect()); ro.observe(track); const old = tlStop; tlStop = () => { ro.disconnect(); old(); }; } catch (e) { /* the label is placed at the next step */ } }
      const base = tlStop; tlStop = () => { stopPlay(); try { el.remove(); } catch (e) {} tlStop = () => {}; base(); };
      host._folioTimeline = { el, steps: tlSteps.slice(), index: () => tlIdx, go, playing: () => playing };   // for the suites
    }
    /* the hub is created as soon as the engine's two bundles are in — in parallel with the card-faces join and the rest, not after them (Phase 4b: it was 45 ms of a warm first window) */
    const hubP = Promise.all([need[0], need[1]]).then((ok) => (ok.every(Boolean) && window.AtlasEmbed ? window.AtlasEmbed.ensure(hubOptions) : null));
    lbHist = !!hubOptions.needHistory; loadTick();
    hubP.then((hub) => { if (hub && stopped && window.AtlasEmbed) window.AtlasEmbed.release(); }).catch(() => {});   // the card was left before its window mounted: the hub it asked for must not outlive the idle time
    Promise.all(need).then((ok) => {
      mark("a2:window-data");
      if (stopped) return;
      if (!ok.every(Boolean) || !window.AtlasEmbed) { plain(SORRY); return; }
      if (!model()) { unhold(); host.classList.remove("mc-loading"); host.classList.add("mc-failed"); return; }
      return hubP.then((hub) => {
        mark("a2:window-hub");
        if (stopped) return;
        if (!hub) { plain(SORRY); return; }
        let warYear = null;
        if (isWar) {
          if (hub.canvas2d) { plain("This browser cannot draw a war’s sides on the map (it needs WebGL2). The key above says who fought whom."); return; }   // the still renderer draws no history
          const WT = window.ATLAS_WARS && window.ATLAS_WARS.wars && window.ATLAS_WARS.wars[sibCard];
          if (!WT) { plain(SORRY); return; }   // a war the table does not carry
          warYear = Math.round((WT.y[0] + WT.y[1]) / 2); host.setAttribute("data-map-year", String(warYear));
          hub.startHistory(wantsFront ? "ww2" : "wars");   // Phase 4c: the war-window slice (1.8 MB), not the whole history (9.1 MB); the card that owns the front line (WAR_FRONT_CARDS) reads its own slice (4.7 MB)
          return new Promise((res) => {
            let done = false; const fin = (ok) => { if (done) return; done = true; off(); clearTimeout(tm); res(ok); };
            const off = hub.onChange(() => { if (hub.historyOK()) fin(true); }), tm = setTimeout(() => fin(false), 150000);
            if (hub.historyOK()) fin(true);
          }).then((ok) => { if (stopped) return; if (!ok) { plain(SORRY); return; } { const sd = hub.warSides(sibCard); if (!sd || (!sd.v && !sd.l)) { plain(SORRY); return; } }
            /* the timeline's steps and where the pin opens (2026-10-19): the step nearest the card's own date when it names one year inside the war, else the war's last step; the window's year is that step's */
            /* ONE MAP (2026-11-20, gr-521): a card whose `war.year` names a year inside the war (app.js cardWar → `data-war-year`) is drawn at that year alone, with no timeline */
            const pinYear = host.hasAttribute("data-war-year") ? Number(host.getAttribute("data-war-year")) : NaN;
            if (Number.isInteger(pinYear) && pinYear >= WT.y[0] && pinYear <= WT.y[1]) { tlSteps = []; warYear = pinYear; host.setAttribute("data-map-year", String(warYear)); }
            else { try { tlSteps = timelineSteps(hub.warTimeline(sibCard)); } catch (e) { tlSteps = []; } }
            if (tlSteps.length) { tlSpan = WT.y.slice(); const c0 = CARD_BY_ID[sibCard]; tlIdx = startStep(tlSteps, tlSpan, X.cardSpanYears && c0 ? X.cardSpanYears(c0) : []); warYear = tlSteps[tlIdx].year; host.setAttribute("data-map-year", String(warYear)); }
            mountWindow(hub, warYear); });   // Phase 4b: a war whose sides the loaded history has no faces for keeps V1's window too — on file:// the history twin is the 2a pilot slice (11 entities), and a window that tints nothing and frames the planet is worse than V1's
        }
        if (glossYear != null && hub.canvas2d) { plain("This browser cannot draw a state of the past (it needs WebGL2)."); return; }   // the still renderer draws no history; the popup drops the block
        if (pastLayer) {
          /* the question is the map of a past year, so nothing is drawn until that year can be: the window keeps its loading state while the history (9 MB) is on its way */
          const PAST_SORRY = "This map needs the Atlas’s borders of the past, which could not be loaded here. The answer and the rest of the card are all there.";
          /* …and with "Describe geography maps" on, the sentence naming the state's neighbours of that year is printed all the same: it is the one clue such a reader has */
          const pastPlain = (why) => { if (wantsAlt) { try { describeMap(); } catch (e) {} } plain(why); };
          if (hub.canvas2d) { pastPlain("This browser cannot draw a state of the past (it needs WebGL2). The answer and the rest of the card are all there."); return; }
          hub.startHistory("full");
          return new Promise((res) => {
            let done = false; const fin = (ok) => { if (done) return; done = true; off(); clearTimeout(tm); clearInterval(iv); res(ok); };
            const off = hub.onChange(() => { if (hub.historyOK()) fin(true); }), tm = setTimeout(() => fin(false), 150000);
            const iv = setInterval(() => { if (stopped || (hub.historyFailed && hub.historyFailed()) || (hub.historyKind && hub.historyKind() !== "full")) fin(false); else if (hub.historyOK()) fin(true); }, 400);   // a failed fetch fires no change; a hub left on a war slice by another window cannot draw this year
            if (hub.historyOK() && hub.historyKind() === "full") fin(true);
          }).then((ok) => { if (stopped) return; if (!ok) { pastPlain(PAST_SORRY); return; } pastOK = true; mountWindow(hub, null); });
        }
        /* A UNIT OF THE LAZY ADMIN-1 FILE (2026-11-14; docs/atlas-v2-admin1-layer.md §3.2): India's states are faces of atlas/data/admin1.bin, which the hub loads into its own slot the first time a highlight
           names one (atlas-embed.js). The still renderer (no WebGL2) has no such slot, and a file that could not be read leaves nothing to shade: either way the window is the plain sentence, never India unshaded. */
        if (targets.some((t) => hub.needsAdmin1 && hub.needsAdmin1(t.id))) {
          if (hub.canvas2d) { plain("This browser cannot draw this state (it needs WebGL2). The rest of the card is all there."); return; }
          const offA1 = hub.onChange(() => { if (hub.admin1Failed && hub.admin1Failed() && !stopped) { offA1(); plain(SORRY); } });
          const stopA1 = tlStop; tlStop = () => { offA1(); stopA1(); };
        }
        memHist = memYear != null && memGroups.length > 0 && !hub.canvas2d;
        memPaint = memGroups.map((g) => g.filter(painted)); memHasPaint = memPaint.some((g) => g.length > 0);
        if (memHist) {   // a border pack's state (2026-11-20): the hub fetches the pack; one that cannot be read leaves the state undrawn, so the window says so instead
          const memPacks = [...new Set([].concat.apply([], memGroups.concat(memMinus)).map(packOf).filter(Boolean))];
          if (memPacks.length) {
            for (const p of memPacks) hub.startPack(p);
            lbPacks = memPacks;
            const packFailed = () => memPacks.some((p) => hub.packState(p) === "failed");
            if (packFailed()) { plain("This map needs a state’s borders that could not be loaded here. The rest of the card is all there."); return; }
            const offPk = hub.onChange(() => { if (!stopped && packFailed()) { offPk(); plain("This map needs a state’s borders that could not be loaded here. The rest of the card is all there."); } });
            const stopPk = tlStop; tlStop = () => { offPk(); stopPk(); };
          }
        }
        if (memHist) host.classList.add("map-members-hist");
        mountWindow(hub, null);
        if (memHist && memFront && memFront.length === 2 && hub.frontPlateDates) {
          /* the front's steps: every plate date inside the card's dates, plus the last plate before the first (the line the campaign started from); the pin opens at the halfway point */
          let off = null, tm = 0;
          const tryFt = () => {
            if (stopped || tlSteps.length) { if (off) off(); clearTimeout(tm); return true; }
            if (!hub.historyOK || !hub.historyOK()) return false;
            let all = []; try { all = hub.frontPlateDates() || []; } catch (e) { all = []; }
            if (!all.length) return false;
            if (off) off(); clearTimeout(tm);
            const dates = [...new Set(all)].sort((p, q) => p - q), before = dates.filter((d) => d < memFront[0]).pop();
            const pick = dates.filter((d) => d >= memFront[0] && d <= memFront[1]); if (before != null) pick.unshift(before);
            const steps = timelineSteps({ front: true, plates: pick }); if (!steps.length) return true;
            tlSteps = steps; tlSpan = [steps[0].year, steps[steps.length - 1].year];
            tlIdx = Math.floor((tlSteps.length - 1) / 2);   // the middle plate: a campaign of months inside one year has no "halfway year" for startStep to find
            host.setAttribute("data-map-year", String(tlSteps[tlIdx].year));
            mountTimeline(hub); if (win) win.schedule();
            return true;
          };
          if (!tryFt()) { off = hub.onChange(() => { tryFt(); }); tm = setTimeout(() => { if (off) off(); }, 150000); }
        }
        else if (memHist && memSpan && memSpan.length === 2 && hub.entsTimeline) {
          /* the members' timeline (2026-10-29): its steps are the years the states change inside the span, asked for once the history has arrived (it loads
             behind the window); the pin opens at the card's own year (`members.year`) where that is a step, else at the halfway point */
          let off = null, tm = 0;
          const tryTl = () => {
            if (stopped || tlSteps.length) { if (off) off(); clearTimeout(tm); return true; }
            let tl = null; try { tl = hub.entsTimeline([].concat.apply([], memGroups), memSpan); } catch (e) { tl = null; }
            if (!tl) return false;
            if (off) off(); clearTimeout(tm);
            const steps = timelineSteps(tl); if (!steps.length) return true;
            tlSteps = steps; tlSpan = memSpan.slice();
            const at = tlSteps.findIndex((t) => t.year === memYear); tlIdx = at >= 0 ? at : startStep(tlSteps, tlSpan, []);
            host.setAttribute("data-map-year", String(tlSteps[tlIdx].year));
            mountTimeline(hub); if (win) win.schedule();
            return true;
          };
          if (!tryTl()) { off = hub.onChange(() => { tryTl(); }); tm = setTimeout(() => { if (off) off(); }, 150000); }
        }
      });
    }).catch(() => { unhold(); if (!stopped) plain(SORRY); });
    /* THE MAP IN WORDS (Settings → Describe geography maps): the shaded shape's neighbours among that layer's own shapes, from atlas/data/card-neighbours.js (build-card-faces.js froze the proximity rule that v1 ran in the
       browser). A key-list the table has no entry for (a card added after Phase 5 that shades several shapes at once) gets the union of the single shapes' lists without the shapes themselves. */
    function describeMap() {
      const slot = host.querySelector(".mc-alt"); const T = window.ATLAS_CARD_NEIGHBOURS && window.ATLAS_CARD_NEIGHBOURS.layers && window.ATLAS_CARD_NEIGHBOURS.layers[layerName]; if (!slot || !T) return;
      let nb = T[key];
      if (!nb) { const own = key.split("|"), set = new Set(); for (const k of own) (T[k] || []).forEach((n) => { if (own.indexOf(n) < 0) set.add(n); }); nb = [...set].sort((a, b) => a.localeCompare(b)); }
      const one = def.what || "shape", many = def.plural || one + "s";
      const andList = (a) => (a.length === 1 ? a[0] : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
      slot.textContent = nb.length ? "The shaded " + one + " borders, among the " + many + " on this map: " + andList(nb) + "." : "The shaded " + one + " borders no other " + one + " on this map.";
      slot.hidden = false;
    }
    function mountScope() {
      if (!sibOf || isWar || isGloss || host.querySelector(".mc-scope")) return;
      const el = document.createElement("div"); el.className = "mc-scope"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Places shown on this map");
      el.innerHTML = '<button type="button" data-scope="card" title="Only this card’s places">Card</button><button type="button" data-scope="col" title="This card’s places and places studied in this collection">Collection</button>';
      const caption = host.previousElementSibling;
      const context = caption && caption.matches(".mc-caption, .war-key") &&
        (caption.querySelector(".mc-context") || caption.appendChild(document.createElement("span")));
      if (context) {
        context.className = "mc-context";
        context.textContent = (showHome ? anchor.n + " marks the collection’s home. " : "") +
          "Collection adds places from cards you’ve studied.";
      }
      const paint = () => {
        el.querySelectorAll("button").forEach((b) => {
          const on = b.dataset.scope === scopeNow();
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (context) context.hidden = scopeNow() !== "col";
      };
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-scope]"); if (!b) return; e.stopPropagation();
        if (b.dataset.scope === scope) return;
        scope = b.dataset.scope === "col" ? "col" : "card";
        try { localStorage.setItem(scopeKey, scope); } catch (e) { /* the switch still works in this window */ }
        paint(); sib = sibFor(); marks.scopeBox = null; if (win) win.schedule();
      });
      ["pointerdown", "mousedown", "touchstart", "wheel"].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));   // a press on the switch is not a drag of the map
      paint(); host.appendChild(el);
    }
    /* FULL SCREEN (2026-12-15, on request: "Every Atlas window should have a button to go full screen. When it goes full screen, there should be an X in the top right to close"):
       the last button of the window's column (`.mc-full-btn`) fills the screen with the window — the Fullscreen API on the host where the browser has it, else (an iPhone) the host
       fixed over the page (`.mc-full` either way; `html:has(.mc-full)` stops the page scrolling under it, and lets go if the host is removed). A war or members window's timeline, which stands after the host, moves
       inside it while full and back after. The X (`.mc-full-x`) stands top right, the column under it; Escape closes too. The canvas's ResizeObserver repaints at the new size. */
    var fullOn = false, fullTl = null;   // `var`: stop() may run before this line has (an early return), and must find it false
    const FULL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    const X_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const nativeFull = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    function onFullKey(e) { if (fullOn && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); leaveFull(); } }
    function onFullChange() { if (fullOn && nativeFull() !== host) leaveFull(); }
    function enterFull() {
      if (fullOn || !host.isConnected) return;
      fullOn = true;
      const tl = host.nextElementSibling; if (tl && tl.classList.contains("war-tl")) { fullTl = tl; host.appendChild(tl); }
      host.classList.add("mc-full");
      const x = host.querySelector(".mc-full-x"); if (x) { x.hidden = false; try { x.focus({ preventScroll: true }); } catch (e) {} }
      document.addEventListener("keydown", onFullKey, true);
      document.addEventListener("fullscreenchange", onFullChange); document.addEventListener("webkitfullscreenchange", onFullChange);
      const rq = host.requestFullscreen || host.webkitRequestFullscreen;
      if (!rq) { pinAnc(); return; }
      try { const p = rq.call(host); if (p && p.catch) p.catch(() => { if (fullOn) pinAnc(); }); } catch (e) { pinAnc(); }
    }
    /* the fixed overlay (no Fullscreen API): an ancestor with a transform, filter, contain or will-change would be its containing block and clip it to the card or the popup,
       so each such ancestor is marked `.mc-full-anc` (styles.css lifts those properties) while the window is full, and its stacking context raised over the page */
    let fullAnc = [];
    function pinAnc() {
      for (let el = host.parentElement; el && el !== document.documentElement; el = el.parentElement) {
        const cs = getComputedStyle(el);
        if (cs.transform !== "none" || cs.filter !== "none" || cs.perspective !== "none" || (cs.contain && cs.contain !== "none") || /transform|filter|perspective/.test(cs.willChange || "") || (cs.backdropFilter && cs.backdropFilter !== "none") || (cs.zIndex !== "auto" && cs.position !== "static")) { el.classList.add("mc-full-anc"); fullAnc.push(el); }
      }
    }
    function unpinAnc() { fullAnc.forEach((el) => el.classList.remove("mc-full-anc")); fullAnc = []; }
    function leaveFull() {
      if (!fullOn) return;
      fullOn = false;
      document.removeEventListener("keydown", onFullKey, true);
      document.removeEventListener("fullscreenchange", onFullChange); document.removeEventListener("webkitfullscreenchange", onFullChange);
      if (nativeFull() === host) { const ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex) { try { const p = ex.call(document); if (p && p.catch) p.catch(() => {}); } catch (e) {} } }
      host.classList.remove("mc-full"); unpinAnc();
      if (fullTl) { host.insertAdjacentElement("afterend", fullTl); fullTl = null; }
      const x = host.querySelector(".mc-full-x"); if (x) x.hidden = true;
      const fb = host.querySelector(".mc-full-btn"); if (fb) { try { fb.focus({ preventScroll: true }); } catch (e) {} }
    }
    function mountFull() {
      const col = host.querySelector(".mc-zoom"); if (!col || host.querySelector(".mc-full-btn")) return;
      const b = document.createElement("button"); b.type = "button"; b.className = "mc-btn mc-full-btn"; b.setAttribute("data-mc", "full"); b.setAttribute("aria-label", "Full screen"); b.title = "Full screen"; b.innerHTML = FULL_SVG;
      const x = document.createElement("button"); x.type = "button"; x.className = "mc-btn mc-full-x"; x.setAttribute("aria-label", "Close full screen"); x.title = "Close full screen"; x.innerHTML = X_SVG; x.hidden = true;
      b.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); enterFull(); });
      x.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); leaveFull(); });
      [b, x].forEach((el) => ["pointerdown", "mousedown", "touchstart", "wheel"].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation(), { passive: true })));
      col.appendChild(b); host.appendChild(x);
    }
    const noModernNow = () => histPlain && !targets.length && !tlStep();   // a locator of a history collection on today's map: no modern line or fill (histPlain)
    function mountWindow(hub, warYear) {
        winHub = hub;
        mountScope(); mountFull();
        host.classList.remove("mc-loading"); host.setAttribute("data-map-engine", hub.canvas2d ? "v2-2d" : "v2"); loadTick();
        if (wantsAlt) describeMap();
        if (isWar) { try { warHub = hub; warSides = hub.warSides(sibCard, warYear); } catch (e) { warSides = null; } }
        fit();
        if (isWar) {
          const cr = cv.getBoundingClientRect(), short = Math.max(1, Math.min(cr.width, cr.height)), f = hub.warView(sibCard, short, 0.45);   // 0.45: half of a face's bounding cap counts, so a polity with far islands does not frame the planet
          if (f) { const base0 = 0.46 * short; home = { lon: f.lon, lat: f.lat, zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, zoomAttr || 6371.0088 / (f.kmpp * base0))) }; }
          // a war card's locator `frame` (2026-12-13, on request, rm-350: the battle sites of the Gallic Wars) wins over the sides' own fit, as on any locator; a war zoom still wins over both
          if (memFrame && memFrame.length === 4 && memFrame.every(isFinite) && memFrame[2] - memFrame[0] < 180 && !zoomAttr) { const g = fitView(boxPts(memFrame)); if (g) home = { lon: g.lon, lat: g.lat, zoom: Math.max(CMAP_ZMIN, Math.min(CMAP_ZMAX, g.zoom)) }; }
        }
        win = window.AtlasEmbed.view(cv, {
          zmin: CMAP_ZMIN, zmax: CMAP_ZMAX,
          spec: () => ({
            layers: Object.assign({ borders: !noModernNow(), provinces: usStates || locModern || (!isWar && !pastLayer && !noModernNow() && (layerName !== "world" || !!subdiv)), admin1Box: usStates ? US_STATES_BOX : undefined, admin1Max: 60, neutral: isWar || glossYear != null || memHist || pastOK, rivers: wantWater && !isWar, lakes: wantWater && !isWar, riverFine: isWaterSubject(), peoples: glossPeople || memHist ? "all" : undefined, peopleOnly: glossPeople ? glossFace : memHist ? [].concat.apply([], memGroups).join("|") : undefined }, reliefNow(), { biome: biomeNow() }),
            noModern: noModernNow(),
            year: glossYear != null ? glossYear : pastOK ? pastYear : memHist ? (tlStep() ? tlStep().year : memYear) : tlStep() ? tlStep().year : warYear != null ? warYear : undefined, war: isWar ? sibCard : undefined, history: wantsFront ? "ww2" : undefined, front: !!(tlStep() && tlStep().front), frontDate: tlStep() && tlStep().front ? tlStep().date : null,
            highlights: memHist ? memGroups.map((ids, i) => { const t = memTint(i); return { ids: ids.filter((id) => !painted(id)), rgb: t.rgb.split(",").map(Number), a: t.fillA, line: t.line, lineWidth: 1.1, glow: t.glow, glowBlur: 7, exact: true }; }).filter((h) => h.ids.length) : targets.length && !memHasExt ? [{ ids: targets.map((t) => t.id), rgb: TINT_SEL.rgb.split(",").map(Number), a: TINT_SEL.fillA, line: TINT_SEL.line, lineWidth: 1.3, glow: TINT_SEL.glow, glowBlur: 9, exact: glossYear != null || pastOK }] : [],
          }),
          draw: (st, api, ctx) => marks(st, api, ctx),
          extraSettled: (st, o) => anchorsCurrent(st, o) && extCurrent(o),
          onPaint: () => loadTick(),
        });
        mark("a2:window-mounted");
        win.setHome(home.lon, home.lat, home.zoom); win.setView(home.lon, home.lat, home.zoom);
        unhold();   // the window is in AtlasEmbed's `windows` now: it holds the hub itself
        if (tlSteps.length) mountTimeline(hub);
        host.querySelectorAll(".mc-btn").forEach((b) => b.addEventListener("click", (e) => {
          e.stopPropagation(); const w = b.getAttribute("data-mc");
          if (w === "home") win.goHome(); else if (w === "in") win.zoomBy(1.45); else if (w === "out") win.zoomBy(1 / 1.45);
          else if (w === "relief" && W.AtlasEmbed && W.AtlasEmbed.setWindowRelief) W.AtlasEmbed.setWindowRelief(!reliefNow().relief);
          else if (w === "biome" && W.AtlasEmbed && W.AtlasEmbed.setWindowBiome) W.AtlasEmbed.setWindowBiome(!biomeNow());
        }));
        /* THE RELIEF BUTTON (Oct 2026, on request) ships hidden in the markup and is shown only where relief CAN draw: the engine's WebGL2 path, and not under light mode or on a cellular connection (reliefNow's own rule). */
        const rb = host.querySelector(".mc-relief");
        if (rb && !lightReader && !onCellular && !(W.AtlasEmbed && W.AtlasEmbed.isCanvas2D && W.AtlasEmbed.isCanvas2D())) {
          rb.hidden = false; rb.setAttribute("aria-pressed", reliefNow().relief ? "true" : "false");
        }
        /* THE BIOME BUTTON (2026-12-05) ships hidden like the relief's and is shown where the tint can draw: the engine's WebGL2 path, not under light mode */
        const bb = host.querySelector(".mc-biome");
        if (bb && !lightReader && !(W.AtlasEmbed && W.AtlasEmbed.isCanvas2D && W.AtlasEmbed.isCanvas2D())) {
          bb.hidden = false; bb.setAttribute("aria-pressed", biomeNow() ? "true" : "false");
        }
        isReady = true;
    }
  }

  // Terrain is decorative on a game board. Keep the borders, history and picking on every device.
  function gameLayers(X, area = false) {
    const terrain = !(W.AtlasV2.compactWindows && W.AtlasV2.compactWindows()) && !(X.lightMode && X.lightMode());
    return { borders: true, provinces: false, relief: terrain, strength: 0.7, biome: terrain, peoples: area ? "all" : "off", flat: area };
  }

  // The router replaces the page. A body observer left connected would retain the board
  // and restart the shared engine's idle timer on every subsequent DOM change.
  function watchBoard(board, stop) {
    const observer = new MutationObserver(() => {
      if (board.isConnected) return;
      observer.disconnect();
      stop();
      board.width = board.height = 0;
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- (2) FIND IT ON THE ATLAS v2 ENGINE (Oct 2026, Atlas v2 Phase 4; docs/atlas-v2-card-windows.md, docs/minigames.md) ----------
     STAGE A, behind the preview switch like the card windows: with `atlas2Preview()` on, `PAGES.findit` plays the day on a board drawn by the engine (atlas-embed.js, one context) instead of
     on the v1 Atlas page in game mode. NOTHING ABOUT THE GAME MOVES: the day's five rounds are dealt by a copy of `finditPools` / `buildGameRounds` (same seeds, same pools, same bars —
     `test-atlas-embed.js` asserts that the two deal the same five questions), a tap only PICKS, Guess commits, two tries, the score is what was FOUND, the door is `gameLockedToday`.
     WHAT MOVED ONTO THE ENGINE'S PRIMITIVES: the BOARD is the engine at the round's year (today's earth for a country or a place, the year's states and peoples for an area round);
     the PICK, the MISS, the FIND and the ANSWER are HIGHLIGHTS of faces (the tint and the outline of a country; the tint of a state of the year); and a country or a state is SCORED BY THE ID
     PASS — the entity ids under the tap, asked of the engine, against the entity the round names — where v1 hit-tested a polygon list and `pointInRings`'d a dated outline. A place is still
     scored by distance, and an authored extent with no entity (no polity behind the card) by the card's own ring, as before. */
  function findIt(rootEl, X) {
    const { CARDS, CARD_BY_ID, GAME_MAX_DIFFICULTY, availableCardIdSet, cardDifficulty, cardDifficultyRank, cardMapSpec, cardSpanYears, cardWar, cardWarYears, checkAchievements, ensureData, esc, hashStr, markGamePlayed, mulberry32, prefersReducedMotion, route, seededShuffle, sfx, todayStr } = X;
  const FI2_AREA_MAX_DIFFICULTY = 3;   // = FINDIT_AREA_MAX_DIFFICULTY inside PAGES.map: "known to the interested"
  const fi2Hav = (lon1, lat1, lon2, lat2) => { const DEG = Math.PI / 180, dLa = (lat2 - lat1) * DEG, dLo = (lon2 - lon1) * DEG; const a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return 2 * 6371 * Math.asin(Math.sqrt(a)); };
  /* ---------- FIND IT'S POOL: the register of every place any card names (moved here from app.js in Phase 5; it was v1's Personal-Atlas register, `atlasRegister`, and Find it's pools were its only reader once v1's page went) ----------
     One pass over the shipped cards' old `map` / `war` / `locator` fields — which the cards still carry (docs/atlas-v2-phase5-plan.md decision 1) — into `names` (a country by its lower-cased name → the cards naming it)
     and `marks` (a place's dot, a capital, a civilisation's extent, a war's side, a river or sea's name). Find it keeps only the dots and the extents. The rules are the ones the register always had, word for word where
     they decide what is in: a locator's name must be the card's answer or stand inside it as whole words; a region or a range that is not a polity is out; a river or a sea is a name, not a dot. */
  const MINE_POLITY = new Set(["culture", "people", "state", "dynasty", "empire", "civilisation"]);
  const nameFold = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^the /, "");
  const nameFits = (name, answer) => { const n = nameFold(name), a = nameFold(answer); if (!n) return true; return n === a || (" " + a + " ").indexOf(" " + n + " ") >= 0; };
  function registerCard(X, cid, c, out) {
    const { cardMapSpec, cardWar, cardWarYears, cardLocator, cardSpanYears } = X;
    const title = String(c.answerText || "").trim() || String(cid);
    const spec = cardMapSpec(c);
    if (spec) {
      if (spec.layer === "world") spec.keys.forEach((k) => { const lk = k.toLowerCase(), e = out.names.get(lk); if (e) e.ids.push(cid); else out.names.set(lk, { id: cid, title: title, key: k, ids: [cid] }); });
      if (spec.dot) out.marks.push({ id: cid, title: title, kind: "dot", dot: spec.dot, layer: spec.layer, modern: true, cap: spec.def.what === "country", subcap: spec.def.what !== "country", y0: null, y1: null });
      return;
    }
    const war = cardWar(c), wy = war && !war.group ? cardWarYears(c) : null;
    if (war && wy) [["v", war.victors], ["l", war.losers]].forEach((pair) => { out.marks.push({ id: cid, title: title, kind: "war", side: pair[0], sideName: pair[1].name, keys: pair[1].keys, area: pair[1].area, y0: wy.y0, y1: wy.y1 }); });
    const loc = cardLocator(c);
    if (!loc) return;
    const ys = cardSpanYears(c), y0 = ys.length ? Math.min.apply(null, ys) : null;
    if (loc.kind !== "region" && loc.kind !== "shelf" && loc.kind !== "range" && !nameFits(loc.name, title)) return;
    if (loc.kind === "region" || loc.kind === "shelf") {
      const pol = String((c.tags || [])[0] || "").toLowerCase();
      if (!loc.area || !MINE_POLITY.has(pol)) return;
      const y1 = ys.length ? Math.max.apply(null, ys) : null;
      out.marks.push({ id: cid, title: loc.name || title, kind: "area", area: loc.area, at: loc.at, y0: y0, y1: y1, open: new Set(ys).size === 1 });
      return;
    }
    if (loc.kind === "river" || loc.kind === "sea") { out.marks.push({ id: cid, title: loc.name || title, kind: "water", at: loc.at, area: loc.area || null, y0: y0 }); return; }
    if (loc.kind === "range" || loc.kind === "wall" || loc.kind === "route") return;   // a route is lines, not a place to tap (2026-11-29, on request: "'Silk Road' should not be in the Find It minigame")
    out.marks.push({ id: cid, title: loc.name || title, kind: "dot", at: loc.at, battle: loc.kind === "battle", y0: y0 });
  }
  let regCache = null;
  function finditRegister(X) {
    const key = X.CARDS.length + (window.ATLAS_CARD_FACES && window.ATLAS_CARD_PLACES ? ":k" : ""); if (regCache && regCache.key === key) return regCache.v;   // a map card's keys are readable only with both tables in (cardMapKeys)
    const out = { names: new Map(), marks: [] };
    X.CARDS.forEach((c0) => { const c = X.CARD_BY_ID[c0.id]; if (c) registerCard(X, c0.id, c, out); });
    regCache = { key, v: out }; return out;
  }
  const stackOrder = (X, ids) => { const yr = (id) => { const ys = X.cardSpanYears(X.CARD_BY_ID[id]); return ys.length ? Math.min.apply(null, ys) : Infinity; }; return ids.slice().sort((a, b) => X.cardDifficultyRank(a) - X.cardDifficultyRank(b) || yr(a) - yr(b) || (a < b ? -1 : a > b ? 1 : 0)); };
  const stackKey = (m) => { const t = String(m.title || "").trim().toLowerCase(); if (m.kind === "dot") return m.modern ? "c|" + String(m.dot || "").toLowerCase() + "|" + (m.cap ? 1 : 0) : "d|" + t; if (m.kind === "war") return "x|" + t + "|" + m.side; return m.kind.charAt(0) + "|" + t; };
  /* a capital's or a city's row in the card-faces dot tables (name → [lon, lat, state, printed name]); the first table of a layer wins, as the old two-table lookup did */
  const dotRow = (layer, name) => { const D = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.dots[layer]; return D && D[name] ? D[name] : null; };
  /* Find it's area rounds were scored on a polity's dated rings: the 90 of 104 area stacks that had a polity behind them are frozen in atlas/data/findit-areas.js (key: title | shown year → { slugs, rings }); an area with no entry is
     its card's own authored extent, as the 14 undated ones always were */
  const datedAreas = (title, yr) => { const T = window.ATLAS_FINDIT_AREAS && window.ATLAS_FINDIT_AREAS.areas; const a = T && T[title + "|" + yr]; return a ? { slugs: a.slugs, rings: a.rings } : null; };
  function fi2PointInRings(rings, lon, lat) { let inside = false; for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const yi = ring[i][1], yj = ring[j][1]; if ((yi > lat) !== (yj > lat)) { const xi = ring[i][0], xj = ring[j][0]; if (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside; } } return inside; }
  /* Find it's sea and ocean outlines (atlas/data/findit-waters.js, generated by .claude/atlas-build/build-findit-waters.js, bundle atlas2findit): the rings of a point round whose name is a marine polygon's, else null */
  const FI2_WATER_SLACK_KM = 50;   // a tap on the shore, or in a bay the 0.1° outline cut off, still counts
  function fi2WaterRings(name) { const W = window.ATLAS_FINDIT_WATERS && window.ATLAS_FINDIT_WATERS.waters; const r = W && W[String(name || "").trim().toLowerCase()]; return r && r.length ? r : null; }
  /* A DESERT, A PLAIN, A LAKE OR AN ISLAND IS SCORED ON ITS OUTLINE TOO (2027-01-01, on a report: a tap in the middle of the Arabian Desert was wrong, 600 km from its one point). The outline is the card windows' own
     (atlas/data/area-outlines.js, bundle atlas2areas), by the round's cards. A place no wider than the 150 km circle round its point keeps the point rule: the circle is the kinder of the two. */
  const fi2LandCache = new Map();
  function fi2LandRings(r) {
    const T = window.ATLAS_AREA_OUTLINES; if (!T || !T.cards || r.cap) return null;
    const id = (r.ids || []).map((c) => T.cards[c]).find((q) => q && T.places[q]); if (!id) return null;
    if (!fi2LandCache.has(id)) {
      const rings = T.places[id][1].map((f) => { const g = []; for (let i = 0; i + 1 < f.length; i += 2) g.push([f[i], f[i + 1]]); return g; });
      const far = rings.some((g) => g.some((q) => fi2Hav(r.lon, r.lat, q[0], q[1]) > r.tol));
      fi2LandCache.set(id, far ? rings : null);
    }
    return fi2LandCache.get(id);
  }
  /* the distance to the nearest EDGE of the rings (not the nearest vertex: an ocean's simplified edges run for hundreds of kilometres), each segment measured in a local equirectangular frame around the tap */
  function fi2EdgeKm(rings, lon, lat) {
    const K = 111.195, cl = Math.cos(lat * Math.PI / 180); let best = Infinity;
    const px = (q) => { let d = q[0] - lon; if (d > 180) d -= 360; else if (d < -180) d += 360; return [d * cl * K, (q[1] - lat) * K]; };
    for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const a = px(ring[j]), b = px(ring[i]), dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
      let t = L ? -(a[0] * dx + a[1] * dy) / L : 0; t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(a[0] + t * dx, a[1] + t * dy); if (d < best) best = d;
    }
    return best;
  }
  function fi2CountryDesc(name) { const k = (name || "").trim().toLowerCase().replace(/\s+/g, " "); return (window.COUNTRY_INFO || {})[k] || ""; }
  function fi2Pools() {
    const reg = finditRegister(X), avail = availableCardIdSet();
    const bbA = (rings) => { let x0 = 180, y0 = 90, x1 = -180, y1 = -90; rings.forEach((ring) => ring.forEach((p) => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; })); return (x1 - x0) * (y1 - y0); };
    const countryNames = new Set();
    reg.names.forEach((v, lk) => { if ((v.ids || [v.id]).some((id) => avail.has(id))) countryNames.add(lk); });
    const stacks = new Map();
    reg.marks.forEach((m) => {
      if (!avail.has(m.id) || !CARD_BY_ID[m.id]) return;
      const placeDot = m.kind === "dot" && (m.modern ? m.cap : Array.isArray(m.at));
      if (m.kind !== "area" && !placeDot) return;
      const k = stackKey(m); if (!stacks.has(k)) stacks.set(k, []); stacks.get(k).push(m);
    });
    const areas = [], places = [];
    stacks.forEach((ms) => {
      const bar = ms[0].kind === "area" ? FI2_AREA_MAX_DIFFICULTY : GAME_MAX_DIFFICULTY;
      if (!ms.some((m) => { const d = cardDifficulty(m.id); return d > 0 && d <= bar; })) return;
      const ids = stackOrder(X, ms.map((m) => m.id)), first = ms.find((m) => m.id === ids[0]) || ms[0];
      if (first.kind === "dot") {
        let at = first.at; if (first.modern) { const row = dotRow(first.layer, first.dot); at = row && [row[0], row[1]]; }
        if (!Array.isArray(at) || !isFinite(at[0]) || !isFinite(at[1])) return;
        places.push({ n: first.title, lon: at[0], lat: at[1], tol: first.cap ? 300 : 150, cap: !!first.cap, ids: ids }); return;
      }
      const y0s = ms.map((m) => m.y0).filter((v) => v != null), y1s = ms.map((m) => m.y1).filter((v) => v != null);
      if (!y0s.length) return;
      const y0 = Math.min.apply(null, y0s), y1 = y1s.length === ms.length ? Math.max.apply(null, y1s) : y0, yr = Math.round((y0 + y1) / 2);
      const dated = datedAreas(first.title, yr), slugs = dated ? dated.slugs : null, rings = dated ? dated.rings : first.area;
      /* NOTHING TO TAP, NO ROUND (Nov 2026, on request: "it asked me to find East Slavs and Clovis Culture … that one has no borders or
         area displayed on the map"): the board draws an area round only as its polity's face in that year, so an area with no polity behind
         it (an authored extent: a people's or a culture's country) was a hunt over blank land. It is not dealt; every dated area resolves. */
      if (!slugs || !slugs.length) return;
      if (!rings || !rings.length || bbA(rings) <= 20) return;
      let x0 = 180, yy0 = 90, x1 = -180, yy1 = -90; rings.forEach((ring) => ring.forEach((q) => { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < yy0) yy0 = q[1]; if (q[1] > yy1) yy1 = q[1]; }));
      const ctr = Array.isArray(first.at) && isFinite(first.at[0]) ? first.at : [(x0 + x1) / 2, (yy0 + yy1) / 2];
      areas.push({ n: first.title, shown: yr, rings: rings, lon: ctr[0], lat: ctr[1], ids: ids, slugs: dated ? slugs : null });
    });
    places.sort((a, b) => cardDifficultyRank(a.ids[0]) - cardDifficultyRank(b.ids[0]) || (a.n < b.n ? -1 : a.n > b.n ? 1 : 0));
    const kept = []; places.forEach((pl) => { if (!kept.some((k) => fi2Hav(pl.lon, pl.lat, k.lon, k.lat) <= Math.max(pl.tol, k.tol))) kept.push(pl); });
    return { countryNames: countryNames, areas: areas, places: kept };
  }
  function fi2Rounds(played) {
    const MAXY2 = new Date().getFullYear();
    const rngC = mulberry32(hashStr("findit-c-" + todayStr())), rngT = mulberry32(hashStr("findit-t-" + todayStr())), rngK = mulberry32(hashStr("findit-k-" + todayStr()));
    const WL = (window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.layers.world) || {}, pools = fi2Pools(), GEO2 = Object.keys(WL).map((n) => ({ n, a: WL[n][7] }));   // the world's shapes in the order v1's file listed them, each with the largest ring's box area (frozen from it)
    const countries = seededShuffle(GEO2.filter((g) => g.n && pools.countryNames.has(g.n.toLowerCase()) && fi2CountryDesc(g.n) && g.a > 30), rngC);
    const areas = seededShuffle(pools.areas, rngT), places = seededShuffle(pools.places, rngK);
    const used = new Set(); const pick = (pool) => { for (let i = 0; i < pool.length; i++) { const k = pool[i].n.toLowerCase(); if (!used.has(k)) { used.add(k); return pool[i]; } } return null; };
    const c1 = pick(countries), a1 = pick(areas), c2 = pick(countries), a2 = pick(areas), p1 = pick(places);
    const area = (a) => a && { kind: "area", n: a.n, year: a.shown, shown: a.shown, rings: a.rings, lon: a.lon, lat: a.lat, ids: a.ids, slugs: a.slugs };
    const out = [c1 && { kind: "entity", n: c1.n, year: MAXY2 }, area(a1), c2 && { kind: "entity", n: c2.n, year: MAXY2 }, area(a2), p1 && { kind: "point", n: p1.n, lon: p1.lon, lat: p1.lat, tol: p1.tol, cap: p1.cap, ids: p1.ids, year: MAXY2 }].filter(Boolean);
    // A verified historical target can differ from the first seeded candidate.
    // Reopen the actual question without blocking a score on the history download.
    out.forEach((r, i) => {
      if (r.kind !== "area" || !played?.[i]) return;
      const a = areas.find((item) => item.n === played[i]);
      if (a) {
        used.add(a.n.toLowerCase());
        out[i] = { ...area(a), sound: true };
      }
    });
    out.spare = () => { const a = pick(areas); return a ? area(a) : null; };   // the next area of the day's seeded order: what replaces an area round whose answer has no ground of its own in its year (fi2AreaSound)
    return out;
  }
  const FI2_NAMES = {   // = FINDIT_NAMES: a map label is not a question (see docs/minigames.md "A MAP LABEL IS NOT A QUESTION")
    "congo": "Republic of the Congo (Congo-Brazzaville)", "dem. rep. congo": "Democratic Republic of the Congo (Congo-Kinshasa)", "s. sudan": "South Sudan", "w. sahara": "Western Sahara", "central african rep.": "Central African Republic",
    "dominican rep.": "Dominican Republic", "bosnia and herz.": "Bosnia and Herzegovina", "eq. guinea": "Equatorial Guinea", "n. cyprus": "Northern Cyprus", "fr. polynesia": "French Polynesia",
    "fr. s. antarctic lands": "French Southern and Antarctic Lands", "br. indian ocean ter.": "British Indian Ocean Territory", "s. geo. and the is.": "South Georgia and the South Sandwich Islands", "n. mariana is.": "Northern Mariana Islands",
    "u.s. virgin is.": "United States Virgin Islands", "british virgin is.": "British Virgin Islands", "st. vin. and gren.": "Saint Vincent and the Grenadines", "antigua and barb.": "Antigua and Barbuda", "st. kitts and nevis": "Saint Kitts and Nevis",
    "st. pierre and miquelon": "Saint Pierre and Miquelon", "turks and caicos is.": "Turks and Caicos Islands", "heard i. and mcdonald is.": "Heard Island and McDonald Islands", "faeroe is.": "Faroe Islands", "wallis and futuna is.": "Wallis and Futuna Islands",
    "ashmore and cartier is.": "Ashmore and Cartier Islands", "clipperton i.": "Clipperton Island", "marshall is.": "Marshall Islands", "solomon is.": "Solomon Islands", "falkland is.": "Falkland Islands", "cayman is.": "Cayman Islands",
    "cook is.": "Cook Islands", "pitcairn is.": "Pitcairn Islands", "coral sea is.": "Coral Sea Islands", "spratly is.": "Spratly Islands",
  };
  /* AN AREA ROUND'S ANSWER MUST HOLD ITS OWN GROUND IN ITS YEAR (2026-12-10, on a report: "Find Han dynasty — as it stood in 7" over a map whose
     every Han face was the Xin dynasty's). A round's year is the midpoint of its cards' span, frozen in findit-areas.js with the rings the retired
     polities.js gave the series then; history.bin can give that year to another polity (Cliopatria dates Xin from 6 CE, when Wang Mang became
     regent, and leaves Han two specks for 6–13 — and the frozen rings are those specks too). So before an area round is shown, once the whole
     history is in, the answer's faces in that year are measured: under FI2_AREA_FLOOR (deg², the longitude scaled by cos lat; about 120 km²) or
     under FI2_AREA_SOUND of the frozen rings' area, the round is replaced by the next area of the day's seeded order (`rounds.spare`), as an area
     with nothing to tap is never dealt. Measured on 2026-12-10 over all 103 frozen rounds: Han|7 and Malacca Sultanate|1460 are 0.003 and fail;
     the smallest real answer, the Roman Kingdom of 630 BCE, is 0.028. The still renderer scores on the frozen rings and is never checked. */
  const FI2_AREA_FLOOR = 0.01, FI2_AREA_SOUND = 0.25;
  const fi2RingArea = (ring) => { let a = 0; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { let dx = ring[i][0] - ring[j][0]; if (dx > 180) dx -= 360; else if (dx < -180) dx += 360; a += dx * Math.cos((ring[i][1] + ring[j][1]) * Math.PI / 360) * (ring[i][1] + ring[j][1]); } return Math.abs(a / 2); };   // deg² of a lon/lat ring, the longitude scaled by cos(lat): enough for a ratio
  const fi2VecRing = (v) => { const out = []; for (let k = 0; k + 2 < v.length; k += 3) out.push([Math.atan2(v[k + 1], v[k]) * 180 / Math.PI, Math.asin(Math.max(-1, Math.min(1, v[k + 2]))) * 180 / Math.PI]); return out; };
  function fi2AreaSound(hub, r, cancelled) {   // Promise of true / false; true whenever it cannot tell (no history, the still renderer, no frozen rings)
    if (!hub || hub.canvas2d || !hub.entityRings || !r.slugs || !r.slugs.length || !r.rings || !r.rings.length) return Promise.resolve(true);
    const want = r.rings.reduce((t, g) => t + fi2RingArea(g), 0); if (!(want > 0)) return Promise.resolve(true);
    const t0 = performance.now();
    const ask = () => cancelled() ? Promise.resolve(true) : hub.entityRings(r.slugs.map((s) => "pol:" + s), r.shown, 0).then((res) => {
      if (!res || (hub.historyKind && hub.historyKind() !== "full")) { if (performance.now() - t0 > 20000 || (hub.historyFailed && hub.historyFailed())) return true; return new Promise((ok) => setTimeout(ok, 250)).then(ask); }   // the history is not in yet
      const got = (res.rings || []).reduce((t, v) => t + fi2RingArea(fi2VecRing(v)), 0);
      return got >= FI2_AREA_FLOOR && got >= want * FI2_AREA_SOUND;
    }, () => true);
    return ask();
  }
  const fi2Name = (n) => FI2_NAMES[String(n || "").trim().toLowerCase()] || n;
  const fi2Year = (y) => (y >= new Date().getFullYear() ? "today" : y < 0 ? -y + (W.FolioEra && W.FolioEra() === "ad" ? " BC" : " BCE") : String(y));
  function run(root) {
    const GREEN = "rgba(46,164,90,1)", RED = "rgba(224,68,56,1)", GOLD = "rgba(255,178,46,1)";
    /* THE PICK is the card windows' own selection: the gold tint (TINT_SEL), its outline and its glow, on a country or a state of the year alike (Oct 2026, the owner's phone: a pick was a blue wash that, on an area round, was one more colour among the states' own) */
    const SEL = X.TINT_SEL || { rgb: "255,178,46", fillA: 0.24, line: "rgba(255,192,74,1)", glow: "rgba(255,184,60,0.75)" };
    const TINT = { pick: { rgb: SEL.rgb.split(",").map(Number), a: SEL.fillA, line: SEL.line, glow: SEL.glow }, miss: { rgb: [224, 68, 56], a: 0.7, line: SEL.line, glow: SEL.glow }, found: { rgb: [46, 164, 90], a: 0.7, line: SEL.line, glow: SEL.glow }, answer: { rgb: [255, 178, 46], a: 0.7, line: SEL.line, glow: SEL.glow } };   // Spotlight (2026-12-04): every shaded answer strong, outlined dark, with a dark shadow
    root.innerHTML = `
      <div class="findit2" id="findit2">
        <canvas class="fi2-board" id="fi2Board" tabindex="0" role="application" aria-label="Interactive globe — drag to turn it, scroll or pinch to zoom, arrow keys turn it, plus and minus zoom. Tap a place to pick it, then press Guess."></canvas>
        <div class="map-cartouche fi2-cartouche" id="mapCartouche" aria-hidden="true"></div>
        <div class="fi2-zoom" role="group" aria-label="Zoom"><button type="button" class="mc-btn" data-fi="in" aria-label="Zoom in" title="Zoom in">+</button><button type="button" class="mc-btn" data-fi="out" aria-label="Zoom out" title="Zoom out">&minus;</button><button type="button" class="mc-btn" data-fi="home" aria-label="Whole earth" title="Whole earth">&#8962;</button></div>
        <div class="map-game" id="mapGame" hidden>
          <div class="mg-card">
            <div class="mg-head"><span class="mg-round" id="mgRound"></span><span class="mg-score" id="mgScore"></span></div>
            <div class="mg-q" id="mgQ"></div>
            <div class="game-cue" id="fiCue"></div>
            <div class="mg-feedback" id="mgFeedback" role="status" hidden></div>
            <div class="mg-acts"><button class="btn mg-confirm" id="mgConfirm" type="button" hidden></button><button class="btn ghost mg-clear" id="mgClear" type="button" hidden>Clear</button><button class="btn mg-next" id="mgNext" type="button" hidden></button></div>
          </div>
        </div>
        <div class="data-loading fi2-loading" id="fi2Loading" role="status" aria-live="polite"><span class="dl-globe" aria-hidden="true"></span><strong>Setting up today’s five places</strong></div>
        <div class="data-loading fi2-loading fi2-veil" id="fi2Veil" role="status" aria-live="polite" hidden><span class="dl-globe" aria-hidden="true"></span><strong id="fi2VeilMsg"></strong></div>
      </div>`;
    const board = root.querySelector("#fi2Board"), cart = root.querySelector("#mapCartouche"), mgEl = root.querySelector("#mapGame"), roundEl = root.querySelector("#mgRound"), scoreEl = root.querySelector("#mgScore"), qEl = root.querySelector("#mgQ"), fbEl = root.querySelector("#mgFeedback"), nextEl = root.querySelector("#mgNext"), confirmEl = root.querySelector("#mgConfirm"), clearEl = root.querySelector("#mgClear"), loadEl = root.querySelector("#fi2Loading"), veilEl = root.querySelector("#fi2Veil"), veilMsg = root.querySelector("#fi2VeilMsg");
    const shareGrid = [];   // one mark a round for the shared result: "1" first try, "2" second, "0" missed
    let dealtDay, pendingMiss = null, missPin = null;
    const cue = root.querySelector("#fiCue"), saved = X.dailyRun("findit");
    const reviewing = !X.gameArchiveOn() && X.gamePlayedToday("findit");
    let mode = "play";   // view and practice never change the daily record
    let rounds = [], ri = 0, tries = 0, found = 0, firstTry = 0, lock = false, over = false, pick = null, win = null, hubRef = null, marks = [], pin = null, pickPin = null, pulse = null, disposed = false, shown = null, named = null, waiting = false, veilT = 0, veilGiveUp = 0;   // waiting: the round's map is not drawn yet (veil); named: an area round's other states, named after the reveal (stateNames); shown: an area round's rings, drawn by the window on the still renderer
    const reduced = () => prefersReducedMotion();
    const need = [ensureData("atlas2"), ensureData("atlas2embed"), ensureData("atlas2cards"), ensureData("atlas2prose"), ensureData("atlas2findit"), ensureData("atlas2countries"), ensureData("atlas2places"), ensureData("atlas2areas")];   // atlas2areas: a desert's, a lake's or an island's outline (fi2LandRings); atlas2places: a world map card's country is its places (cardMapKeys, 2026-11-15)
    const fail = () => { if (!root.isConnected) return; root.innerHTML = '<div class="data-loading dl-fail" role="alert"><strong>Find it could not be set up</strong><span class="dl-note">The map did not load. Check your connection and try again.</span><button class="btn" type="button" id="fi2Retry">Reload</button></div>'; const b = root.querySelector("#fi2Retry"); if (b) b.addEventListener("click", () => location.reload()); };   // the engine could not start at all (a refused bundle): a sentence, never a blank page
    Promise.all(need).then((ok) => {
      if (!root.isConnected) return;
      if (!ok.every(Boolean) || !window.AtlasEmbed) { fail(); return; }
      return window.AtlasEmbed.ensure({ host: {}, needHistory: "full" }).then((hub) => {
        if (disposed || !root.isConnected) { if (hub) window.AtlasEmbed.release(); return; }
        if (!hub) { fail(); return; }
        hubRef = hub; dealtDay = todayStr(); rounds = fi2Rounds(saved?.names);
        root._finditRounds = () => rounds.map((r) => ({ kind: r.kind, n: r.n, year: r.year })); root._finditApi = { waiting: () => waiting, names: () => namedNow.slice(), panel: (r) => revealPanel(r), win: () => win, rounds: () => rounds, round: () => ri };   // read by test-atlas-embed.js
        if (!rounds.length) { route("map"); return; }
        loadEl.hidden = true;
        win = window.AtlasEmbed.view(board, {
          zmin: 0.85, zmax: 400,
          spec: () => specNow(),
          draw: (st, api, ctx) => overlay(st, api, ctx),
          onTap: (e) => tapAt(e),
          onPaint: (st, api) => { if (waiting && api.settled) endWait(); },
          minDrag: 6,
        });
        win.setHome(15, 20, 1); win.setView(15, 20, 1);
        for (const t of ["pointerdown", "wheel", "keydown"]) board.addEventListener(t, () => { flyId++; }, { passive: true });
        root.querySelectorAll("[data-fi]").forEach((b) => b.addEventListener("click", () => { const w = b.getAttribute("data-fi"); if (w === "home") fly(15, 20, 1); else win.zoomBy(w === "in" ? 1.45 : 1 / 1.45); }));
        nextEl.addEventListener("click", () => {
          if (over) return route("home");
          if (mode !== "play") return summary();
          if (++ri >= rounds.length) end(); else showRound();
        });
        confirmEl.addEventListener("click", commit);
        clearEl.addEventListener("click", () => { clearPick(); win.schedule(); });
        board.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (pick && !confirmEl.hidden) commit(); else if (!pick) tapAt({ clientX: board.getBoundingClientRect().left + board.clientWidth / 2, clientY: board.getBoundingClientRect().top + board.clientHeight / 2 }); } });
        // Save only outcomes and the one outstanding miss. Rebuild the score from the
        // marks, including a fifth answer saved before "See your score" was pressed.
        const held = reviewing ? saved.marks : X.gameProgress("findit") || [];
        for (const mark of held.slice(0, rounds.length)) {
          if (mark !== "0" && mark !== "1" && mark !== "2") {
            if (mark && typeof mark.miss === "string") pendingMiss = mark;
            break;
          }
          shareGrid.push(mark);
          if (mark !== "0") found++;
          if (mark === "1") firstTry++;
        }
        ri = shareGrid.length;
        mgEl.hidden = false;
        if (ri === rounds.length) end();
        else { verifyAreas(); showRound(); }
      });
    }).catch(() => { if (!disposed) fail(); });
    watchBoard(board, () => { disposed = true; endWait(); if (win) win.stop(); });
    // ---- the board ----
    const roundNow = () => rounds[ri] || null;
    function specNow() {
      const r = roundNow(), area = r && r.kind === "area";
      const hl = []; for (const m of marks) if (m.ids && m.ids.length) hl.push({ ids: m.ids, rgb: m.tint.rgb, a: m.tint.a, exact: true, line: m.tint.line || "rgba(" + m.tint.rgb.join(",") + ",1)", lineWidth: 2.6, glow: m.tint.glow || "rgba(" + m.tint.rgb.join(",") + ",0.7)", glowBlur: 9 });
      return { layers: gameLayers(X, area), year: area ? r.shown : undefined, highlights: hl, game: true };   // `game`: the board keeps the slot colours until a pick (atlas-embed.js setSpot)
    }
    let flyId = 0;   // a reader who touches the board mid-flight takes it over: the flight stops
    function fly(lon, lat, zoom) {
      if (!win) return; const my = ++flyId; const s = win.st, from = { lon: s.lon, lat: s.lat, zoom: s.zoom }; let dl = lon - from.lon; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
      if (reduced()) { win.setView(lon, lat, zoom); return; }
      const t0 = performance.now(), D = 700; const step = (t) => { if (disposed || my !== flyId) return; const k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; win.setView(from.lon + dl * e, from.lat + (lat - from.lat) * e, from.zoom * Math.pow(zoom / from.zoom, e), { fast: k < 1 }); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
    }
    function overlay(st, api, ctx) {
      ctx.save(); ctx.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
      const ring = (x, y, r, col, w) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
      if (shown && shown.rings) {   // the still renderer's area round: the extent as it stood, filled and outlined (the engine's own tint of a state of the year needs WebGL2 and the history)
        ctx.save(); ctx.beginPath();
        for (const rg of shown.rings) { let pen = false; for (const q of rg) { const p = api.project(q[0], q[1]); if (p[2] < 0) { pen = false; continue; } if (pen) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); pen = true; } } }
        ctx.fillStyle = "rgba(" + shown.tint.rgb.join(",") + "," + shown.tint.a + ")"; ctx.strokeStyle = "rgba(" + shown.tint.rgb.join(",") + ",1)"; ctx.lineWidth = 2; ctx.fill("evenodd"); ctx.stroke(); ctx.restore();
      }
      if (missPin) {
        const p = api.project(missPin[0], missPin[1]);
        if (p[2] >= 0) { ring(p[0], p[1], 6, "#ffffff", 5); ring(p[0], p[1], 6, RED, 3); }
      }
      if (pickPin) { const p = api.project(pickPin[0], pickPin[1]); if (p[2] >= 0) {   // the pick where there is no region to light (a place round, a tap on no state of the year): the selection's gold, its tint, its glow
        ctx.save(); ctx.fillStyle = "rgba(" + SEL.rgb + "," + SEL.fillA + ")"; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(" + SEL.rgb + ",1)"; ctx.lineWidth = 2.6; ctx.shadowColor = SEL.glow; ctx.shadowBlur = 9; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, Math.PI * 2); ctx.moveTo(p[0] - 15, p[1]); ctx.lineTo(p[0] - 5, p[1]); ctx.moveTo(p[0] + 5, p[1]); ctx.lineTo(p[0] + 15, p[1]); ctx.moveTo(p[0], p[1] - 15); ctx.lineTo(p[0], p[1] - 5); ctx.moveTo(p[0], p[1] + 5); ctx.lineTo(p[0], p[1] + 15); ctx.stroke(); ctx.restore(); } }
      if (pin) { const p = api.project(pin.lon, pin.lat); if (p[2] >= 0) { ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, Math.PI * 2); ctx.fillStyle = pin.col; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(60,40,0,.75)"; ctx.stroke(); ctx.font = "600 13px system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,0.94)"; ctx.strokeText(pin.name, p[0] + 11, p[1]); ctx.fillStyle = "#221808"; ctx.fillText(pin.name, p[0] + 11, p[1]); } }
      if (named) stateNames(st, api, ctx);
      if (pulse) { const k = reduced() ? 0.5 : Math.min(1, (performance.now() - pulse.t0) / 900); const p = api.project(pulse.lon, pulse.lat); if (p[2] >= 0) ring(p[0], p[1], 8 + 36 * k, pulse.col.replace(/1\)$/, (1 - k).toFixed(2) + ")"), 3); if (k < 1) { if (!reduced()) win.schedule(); } else pulse = null; }
      ctx.restore();
    }
    /* AFTER THE REVEAL, EVERY OTHER STATE OF THE YEAR IS NAMED (Nov 2026, on request: "once an answer has been revealed for a question, all the other states on the map of that year should show their
       names"). An area round only, and only once it is over, so nothing is given away before the guess. The states are the hub's `statesAt(year)` (each polity alive then, with the name the Atlas shows for it
       that year) less the answer itself, which the question has already named; each name stands on a point inside its own face (`faceAnchors`, the war windows' label anchor, asked at rest and carried as a
       point on the sphere through a pan or a pinch), the biggest faces on screen first, and a name whose box would leave the frame or meet a name already placed is left out. The still renderer has no
       history and names nothing. `root._finditApi.names()` is what a suite reads. */
    let namedNow = [];
    function stateNames(st, api, ctx) {
      if (!hubRef || hubRef.canvas2d || !hubRef.statesAt || !hubRef.faceAnchors) return;
      const W = api.cw, H = api.ch;
      if (!named.states) { named.states = hubRef.statesAt(named.year).filter((s) => !named.skip.has(s.id) && String(s.n || "").trim()); named.byFace = new Map(named.states.map((s) => [s.face, s])); }
      if (!named.states.length) return;
      const key = [st.lon.toFixed(3), st.lat.toFixed(3), st.zoom.toFixed(3), W, H, api.level].join();
      if (!api.fast && named.asked !== key) {
        named.asked = key; const mine = named;
        hubRef.faceAnchors(named.states.map((s) => s.face)).then((rows) => { if (named !== mine || mine.asked !== key) return; mine.rows = rows; if (win) win.schedule(); }, () => {});
      }
      if (!named.rows) return;
      const pv = (getComputedStyle(document.body).getPropertyValue("--paper").trim() || "#ffffff").replace("#", ""), pn = parseInt(pv.length === 3 ? pv.replace(/./g, "$&$&") : pv.slice(0, 6), 16);
      const dark = isFinite(pn) && (((pn >> 16) & 255) * 0.299 + ((pn >> 8) & 255) * 0.587 + (pn & 255) * 0.114) < 128;
      const csF = getComputedStyle(document.body), serifF = window.AtlasStudy && window.AtlasStudy.areaSerif ? window.AtlasStudy.areaSerif(csF.getPropertyValue("--serif").trim(), csF.getPropertyValue("--display").trim()) : "Georgia, serif";   // a state is an area: its name in the serif (2026-11-19)
      ctx.save(); ctx.font = "600 12px " + serifF; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round"; ctx.lineWidth = 3.2;
      ctx.strokeStyle = dark ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.94)"; ctx.fillStyle = dark ? "#ffffff" : "#221808";
      const placed = [], out = [], hit = (b, o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1];
      const rows = named.rows.filter((r) => r.v && named.byFace.has(r.face)).sort((a, b) => (b.km2 || 1) * Math.max(0.02, b.vis) - (a.km2 || 1) * Math.max(0.02, a.vis));
      for (const r of rows) {
        const s = named.byFace.get(r.face), text = String(s.n).trim();
        let at = null; const bw = ctx.measureText(text).width / 2 + 3, bh = 8;
        for (const q of r.pts && r.pts.length ? r.pts : [{ v: r.v }]) {
          const p = api.projectV(q.v[0], q.v[1], q.v[2]); if (p[2] <= 0.02) continue;
          const b = [p[0] - bw, p[1] - bh, p[0] + bw, p[1] + bh];
          if (b[0] < 3 || b[2] > W - 3 || b[1] < 3 || b[3] > H - 3 || placed.some((o) => hit(b, o))) continue;
          at = p; placed.push(b); break;
        }
        if (!at) continue;
        ctx.strokeText(text, at[0], at[1]); ctx.fillText(text, at[0], at[1]); out.push({ id: s.id, n: text, x: at[0], y: at[1] });
      }
      namedNow = out;
      ctx.restore();
    }
    /* every area round of the day is checked once (fi2AreaSound), in order, from the deal on — in the background while round 1 is played — and an unsound one is replaced by
       the next area of the seeded order (checked in turn); a round is shown only once it is `sound`, so a replacement never swaps a question in front of the reader */
    let areaCheck = null;
    function verifyAreas() {
      let chain = Promise.resolve();
      rounds.forEach((r0, i) => {
        if (r0.kind !== "area") return;
        const chk = () => { const r = rounds[i]; if (!r || r.sound || disposed) return; return fi2AreaSound(hubRef, r, () => disposed).then((ok) => {
          if (disposed) return; if (ok) { r.sound = true; return; }
          const alt = rounds.spare && rounds.spare(); if (!alt) { r.sound = true; return; }   // nothing left to deal: keep it rather than lose the round
          rounds[i] = alt; return chk();
        }); };
        chain = chain.then(chk);
      });
      return (areaCheck = chain.catch(() => { rounds.forEach((r) => { if (r.kind === "area") r.sound = true; }); }));
    }
    // ---- the game (rules, scoring and wording as v1's) ----
    function clearPick() { pick = null; pickPin = null; marks = marks.filter((m) => !m.pick); confirmEl.hidden = true; clearEl.hidden = true; }
    function showRound() {
      const r = roundNow();
      fbEl.replaceChildren();
      missPin = null; cue.textContent = ""; cue.hidden = false;
      if (r.kind === "area" && !r.sound) {   // its check (verifyAreas, begun at the deal) has not answered yet: the veil until it does
        tries = 0; lock = true; marks = []; pin = null; shown = null; named = null; namedNow = []; clearPick(); fbEl.hidden = true; nextEl.hidden = true;
        roundEl.textContent = "Round " + (ri + 1) + " / " + rounds.length; scoreEl.textContent = found + " found"; qEl.textContent = "…";
        fly(15, 20, 1); startWait("Drawing the world of " + fi2Year(r.shown) + "…"); win.schedule();
        const my = ri; (areaCheck || Promise.resolve()).then(() => (rounds[my] === r && r.sound ? null : verifyAreas())).then(() => { if (!disposed && ri === my) showRound(); });   // verifyAreas marks every area round sound or replaces it, so this ends
        return;
      }
      tries = 0; lock = false; pulse = null; marks = []; pin = null; shown = null; named = null; namedNow = []; clearPick();
      roundEl.textContent = mode === "play" ? "Round " + (ri + 1) + " / " + rounds.length : mode === "practice" ? "Practice · Unscored" : "Map review";
      scoreEl.textContent = mode === "play" ? found + " found" : "";
      const rule = r.kind === "entity" ? "Tap inside the country" : r.kind === "area" ? "Tap inside the historical borders"
        : fi2WaterRings(r.n) ? "Tap in the water or within " + FI2_WATER_SLACK_KM + " km of its edge" : fi2LandRings(r) ? "Tap inside it or within " + FI2_WATER_SLACK_KM + " km of its edge" : "Tap within " + r.tol + " km";
      cue.textContent = rule + " · Two tries";
      qEl.innerHTML = r.kind === "area" ? "Find <b>" + esc(r.n) + "</b> — as it stood in " + fi2Year(r.shown) : (r.kind === "point" && r.cap ? "Find the city of <b>" + esc(r.n) + "</b>" : "Find <b>" + esc(fi2Name(r.n)) + "</b>") + " on today's map";
      cart.textContent = r.kind === "area" ? "FULL ATLAS · " + fi2Year(r.shown) : "TODAY";
      fbEl.hidden = true; nextEl.hidden = true;
      if (pendingMiss) {
        if (pendingMiss.miss === r.n) {
          const ids = pendingMiss.ids;
          if (Array.isArray(ids) && ids.length && ids.every((id) => typeof id === "string")) marks.push({ ids, tint: TINT.miss });
          showMiss(pendingMiss.km, pendingMiss.ll);
        }
        pendingMiss = null;
      }
      if (mode === "view") {
        reveal(r, shareGrid[ri] !== "0");
        return;
      }
      fly(15, 20, 1);   // every round starts on the whole earth: flying to an area round's state gave the answer away (Nov 2026, on request)
      startWait(r.kind === "area" ? "Drawing the world of " + fi2Year(r.shown) + "…" : "Drawing today’s map…");
      win.schedule();
    }
    /* THE ROUND'S MAP IS VEILED UNTIL IT IS DRAWN (Nov 2026, on request: the borders of a past year took seconds to replace today's, with nothing to say so). Until the window reports `settled` for the round's
       spec (the year's history meshed, the tiles in) a veil with a sentence covers the board and a tap is ignored; it shows only after 150 ms (a quick settle never flashes) and lifts after 20 s whatever happens.
       The still renderer draws no history and is never veiled. */
    function startWait(msg) {
      endWait(); if (!win || (hubRef && hubRef.canvas2d)) return;
      waiting = true; veilMsg.textContent = msg;
      veilT = setTimeout(() => { veilT = 0; if (waiting && !disposed) veilEl.hidden = false; }, 150);
      veilGiveUp = setTimeout(() => { veilGiveUp = 0; endWait(); }, 20000);
    }
    function endWait() { waiting = false; if (veilT) clearTimeout(veilT); if (veilGiveUp) clearTimeout(veilGiveUp); veilT = veilGiveUp = 0; if (veilEl) veilEl.hidden = true; }
    const targetIds = (r) => { if (r.kind === "entity") { const L = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.layers.world; const t = L && L[r.n]; return t ? [t[0]] : []; } if (r.kind === "area" && r.slugs && !(hubRef && hubRef.canvas2d)) return r.slugs.map((s) => "pol:" + s); return []; };   // the still renderer draws no history: an area round is scored on, and drawn from, its rings
    function tapAt(e) {
      const r = roundNow(); if (!r || over || lock || waiting || !hubRef) return;
      const rect = board.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top, spec = Object.assign({ w: rect.width, h: rect.height, lon: win.st.lon, lat: win.st.lat, zoom: win.st.zoom }, specNow());
      const ll = hubRef.lonLatAt(spec, x, y); if (!ll) return;   // the sky
      const ids = hubRef.idsAt(spec, x, y);
      const country = ids.find((id) => /^adm0:/.test(id)) || null;
      if (r.kind === "entity" && !country) return;
      marks = marks.filter((m) => !m.pick);
      pick = { ll, ids, country };
      if (r.kind === "entity" && country) marks.push({ ids: [country], tint: TINT.pick, pick: true });
      else if (r.kind === "area") { const s = ids.filter((id) => /^(pol|ext):/.test(id)); if (s.length) marks.push({ ids: s, tint: TINT.pick, pick: true }); }
      pickPin = marks.some((m) => m.pick) ? null : [ll[0], ll[1]];   // only the picked place is lit: a region where there is one under the tap, else the marker (a place round; a tap on no state of the year; an area round on the still renderer, which has no states to light)
      confirmEl.textContent = "Guess"; confirmEl.hidden = false; clearEl.hidden = false; sfx("click"); win.schedule();   // one full frame: the fill, its outline and its glow arrive together (Nov 2026, on request: a fast fills-only frame first left the outline a beat behind)
    }
    function edgeKm(rings, lon, lat) { let best = Infinity; for (const ring of rings) for (const q of ring) { const d = fi2Hav(lon, lat, q[0], q[1]); if (d < best) best = d; } return best; }
    function checkpoint(miss) {
      if (mode === "play" && todayStr() === dealtDay) {
        X.setGameProgress("findit", miss ? shareGrid.concat(miss) : shareGrid,
          { names: rounds.slice(0, ri + 1).map((r) => r.n) });
      }
    }
    // Use real Atlas label points as orientation aids. A historical territory
    // may span several modern states, so never claim the point is its border.
    function landmark(r, clue = false) {
      const centre = fi2Target(r);
      if (!centre) return "";
      const world = window.ATLAS_CARD_FACES.layers.world;
      let nearest = "", best = Infinity;
      for (const [name, face] of Object.entries(world)) {
        if (name === r.n || (!face[1] && !face[2]) || (clue && face[7] < 30)) continue;
        const d = fi2Hav(centre[0], centre[1], face[1], face[2]);
        // Use a wider reference on the second try than at the reveal.
        if (clue && (d < 600 || d > 1800)) continue;
        if (d < best) { best = d; nearest = name; }
      }
      if (!nearest) return "";
      if (clue) return "Look within about 1,800 km of modern " + fi2Name(nearest) + ".";
      return (best <= 1500 ? "Nearby on today’s map" : "Closest country label") + " · " + fi2Name(nearest);
    }
    function showMiss(km, ll) {
      tries = 1;
      missPin = Array.isArray(ll) && ll.length === 2 && ll.every(Number.isFinite) ? ll : null;
      const r = roundNow(), target = fi2Target(r);
      cue.textContent = "";
      if (missPin && Number.isFinite(km) && km <= 500) {
        const zoom = document.createElement("button");
        zoom.type = "button"; zoom.className = "btn ghost"; zoom.textContent = "Zoom to my guess";
        zoom.addEventListener("click", () => {
          fly(missPin[0], missPin[1], Math.max(win.st.zoom, Math.min(20, 2400 / Math.max(1, km))));
        });
        cue.appendChild(zoom);
      } else if (target) {
        cue.textContent = landmark(r, true) || ("Look " + (target[1] >= 0 ? "north" : "south") + " of the equator, " +
          (target[0] >= 0 ? "east" : "west") + " of the prime meridian.");
      }
      const prefix = r.kind === "entity" ? "Its map label is " : "";
      fbEl.textContent = (Number.isFinite(km) ? prefix + Math.round(km).toLocaleString("en-US") + " km away — " : "Not there — ") + "one more try!";
      fbEl.hidden = false;
    }
    function commit() {
      const r = roundNow(); if (!r || over || lock || !pick) return;
      const ll = pick.ll, ids = pick.ids, country = pick.country; clearPick();
      let correct = false, distKm = null;
      if (r.kind === "point") {
        /* A SEA OR AN OCEAN IS SCORED ON ITS OUTLINE (Oct 2026, on a report: a tap in the middle of the North Atlantic was "4,045 km away" from the Atlantic's
           one locator point). Inside it, or within FI2_WATER_SLACK_KM of its edge, is found; a miss is measured to the nearest edge. A desert, a plain, a large lake or island likewise (fi2LandRings); a town keeps the point rule. */
        const wr = fi2WaterRings(r.n) || fi2LandRings(r);
        if (wr) { correct = fi2PointInRings(wr, ll[0], ll[1]); if (!correct) { distKm = fi2EdgeKm(wr, ll[0], ll[1]); correct = distKm <= FI2_WATER_SLACK_KM || (!fi2WaterRings(r.n) && fi2Hav(ll[0], ll[1], r.lon, r.lat) <= r.tol); } }   // near a land area's point still counts, as it always did
        else { distKm = fi2Hav(ll[0], ll[1], r.lon, r.lat); correct = distKm <= r.tol; }
      }
      else if (r.kind === "area") {
        const t = targetIds(r);
        if (t.length) correct = t.some((id) => ids.indexOf(id) >= 0); else correct = fi2PointInRings(r.rings, ll[0], ll[1]);   // an authored extent with no polity behind it is scored by its own ring, as before
        if (!correct) distKm = edgeKm(r.rings, ll[0], ll[1]);
      } else {
        const t = targetIds(r); correct = !!country && t.indexOf(country) >= 0;
        if (!correct) { const c = fi2Target(r); if (c) distKm = fi2Hav(ll[0], ll[1], c[0], c[1]); }
      }
      if (correct) {
        if (mode === "play") { found++; if (tries === 0) firstTry++; }
        sfx("good"); reveal(r, true); return;
      }
      if (r.kind === "entity" && country && !marks.some((m) => m.ids[0] === country)) marks.push({ ids: [country], tint: TINT.miss });
      if (r.kind === "area") { const s = ids.filter((id) => /^(pol|ext):/.test(id) && targetIds(r).indexOf(id) < 0); if (s.length) marks.push({ ids: s, tint: TINT.miss }); }
      if (tries === 0) {
        checkpoint({ miss: r.n, km: distKm, ll, ids: marks.length ? marks[0].ids : [] });
        showMiss(distKm, ll); sfx("bad"); win.schedule();
      } else { sfx("bad"); reveal(r, false); }
    }
    function fi2Target(r) { if (r.kind !== "entity") return [r.lon, r.lat]; const L = window.ATLAS_CARD_FACES && window.ATLAS_CARD_FACES.layers.world, g = L && L[r.n]; return g ? [g[1], g[2]] : null; }
    function reveal(r, ok) {
      lock = true; clearPick();
      if (mode === "play") {
        shareGrid[ri] = ok ? (tries === 0 ? "1" : "2") : "0";
        checkpoint();
      }
      cue.textContent = landmark(r);
      const tgt = fi2Target(r), tint = ok ? TINT.found : TINT.answer, col = ok ? GREEN : GOLD;
      if (r.kind === "entity") { const t = targetIds(r); if (t.length) marks.push({ ids: t, tint }); }
      else if (r.kind === "area") { const t = targetIds(r); if (t.length) marks.push({ ids: t, tint }); else if (hubRef && hubRef.canvas2d && r.rings) shown = { rings: r.rings, tint }; named = { year: r.shown, skip: new Set(t), states: null, rows: null, asked: "" }; }
      else { pin = { lon: r.lon, lat: r.lat, name: r.n, col }; const lr = fi2WaterRings(r.n) ? null : fi2LandRings(r); if (lr) shown = { rings: lr, tint }; }   // the whole desert is the answer, not its point
      pulse = { lon: tgt ? tgt[0] : r.lon, lat: tgt ? tgt[1] : r.lat, t0: performance.now(), col };
      if (tgt) fly(tgt[0], tgt[1], Math.max(mode === "view" ? 1 : win.st.zoom, r.kind === "point" ? 2.8 : 1.5));
      fbEl.textContent = ok ? (tries === 0 ? "Found it — first try!" : "Found it!") : "It was here."; fbEl.hidden = false;
      if (mode === "play") {
        scoreEl.textContent = found + " found";
        revealPanel(r);
      } else if (mode === "view") {
        fbEl.textContent = ok ? (shareGrid[ri] === "1" ? "Found on the first try." : "Found on the second try.") : "Missed in today’s game.";
      }
      nextEl.textContent = mode !== "play" ? "Back to results" : ri + 1 >= rounds.length ? "See your score" : "Next round";
      nextEl.hidden = false; win.schedule();
    }
    /* THE REVEAL PANEL IS GONE (Oct 2026, on request: "remove this whole window/section for all questions/answers"): a round now ends on the question's own card — "Found it", and the Next button. What stays is the bookkeeping the panel
       did on the way: finding a country for the first time still records it as discovered on the reader's Atlas (`study.discover`, the same `placesSeen` register), silently. */
    const SU = X.study || null;
    function revealPanel(r) {
      if (X.gameArchiveOn && X.gameArchiveOn()) return;   // an archived day records nothing, a discovery included
      if (r.kind === "entity" && SU && SU.discover) { try { SU.discover(r.n); } catch (e) { /* a failed record must not stop the round */ } }
    }
    function end() {
      const record = !reviewing && todayStr() === dealtDay && !X.gameArchiveOn();
      if (record) {
        markGamePlayed("findit", found === rounds.length && found >= 5, found, rounds.length);
        X.setGameProgress("findit", null, { marks: shareGrid.slice(), names: rounds.map((r) => r.n) });
      }
      summary();
      if (record) X.dailyAchievements(mgEl);
    }
    function summary() {
      over = true; lock = true; cue.hidden = true; ri = rounds.length;
      marks = []; pin = missPin = pulse = shown = named = null;
      fly(15, 20, 1);
      const n = rounds.length, perfect = n >= 5 && found >= n;
      roundEl.textContent = "Done!"; scoreEl.textContent = "";
      qEl.innerHTML = "<b>" + found + " / " + n + "</b> found" + (perfect ? " — perfect!" : ".");
      const fiNext = X.gameNextLine ? X.gameNextLine("Come back tomorrow for five new places.") : "Come back tomorrow for five new places.";
      fbEl.innerHTML = esc((firstTry < found ? firstTry + " of them on the first try. " : "") + fiNext) +
        (X.gameShareHTML ? X.gameShareHTML("findit", found, n, rounds.map((_, i) => shareGrid[i] || "0").join("")) : ""); fbEl.hidden = false;
      const recap = rounds.map((r, i) => {
        const name = reviewing ? saved.names[i] : r.n;
        const changed = name !== r.n;
        const what = shareGrid[i] === "0" ? "Missed" : shareGrid[i] === "1" ? "First try" : "Second try";
        return `<li><span><b>${esc(fi2Name(name))}</b><small>${what}${!changed && r.kind === "area" ? " · " + fi2Year(r.shown) : ""}</small></span>
          ${changed ? "Map changed" : `<button class="btn ghost" type="button" data-place="${i}" aria-label="View ${esc(fi2Name(name))}">View</button>` +
            (shareGrid[i] === "0" ? `<button class="btn ghost" type="button" data-place="${i}" data-practice aria-label="Practise ${esc(fi2Name(name))}">Practise</button>` : "")}</li>`;
      }).join("");
      fbEl.insertAdjacentHTML("afterbegin", '<ol class="map-recap">' + recap + '</ol>');
      fbEl.insertAdjacentHTML("beforeend", X.dailyNextHTML());
      fbEl.querySelectorAll("[data-place]").forEach((btn) => btn.addEventListener("click", () => {
        ri = Number(btn.dataset.place);
        over = false; mode = btn.hasAttribute("data-practice") ? "practice" : "view";
        showRound();
      }));
      nextEl.textContent = "Back to Home"; nextEl.hidden = false;
    }
    }
    run(rootEl);
  }
  /* ---------- HOW FAR? (2026-10-30, on request: "the user is shown an atlas window where a line is straightly drawn between 2 random locations … the user must guess how far the distance is … within a 10% margin they win") ----------
     Five rounds a day, the same five for every reader (seeded on `todayStr`, as every daily game is). A round is two places joined by the SHORTEST line over the earth's surface — the great circle,
     which is what "a straight line" between two points on a globe is — and the reader types a distance; a guess within 10 % of the true distance wins the round, one guess a round.
     THE PLACES ARE THE GAZETTEER'S CAPITALS AND LARGEST CITIES, not random coordinates: a random point is open ocean seven times in ten and has no name to ask about. The pool is the
     capitals of Natural Earth rank 3 or better and the cities of rank 1 or better (`HF_CAP_RANK`, `HF_CITY_RANK`), about two hundred names.
     THE FIVE ROUNDS CLIMB THROUGH FIVE DISTANCE BANDS (`HF_BANDS`), so a day is never five intercontinental hops or five neighbours. The distance is the haversine on a sphere of 6,371 km (the mean
     radius), which is within about half a per cent of the ellipsoid's — far inside the 10 % margin. A reader on imperial units guesses in miles; the margin is a ratio, so the unit changes nothing. */
  const HF_ROUNDS = 5, HF_MARGIN = 0.1, HF_KM_PER_MI = 1.609344, HF_CAP_RANK = 3, HF_CITY_RANK = 1;
  const HF_BANDS = [[300, 1500], [1500, 3500], [3500, 6000], [6000, 9000], [9000, 12500]];
  const hfHav = (lon1, lat1, lon2, lat2) => { const DEG = Math.PI / 180, dLa = (lat2 - lat1) * DEG, dLo = (lon2 - lon1) * DEG; const a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(a))); };
  const HF_COUNTRY = { "United States of America": "United States", "United Republic of Tanzania": "Tanzania", "Republic of Serbia": "Serbia" };   // the gazetteer's formal names, as a question says them
  function hfPool() {
    const G = window.ATLAS_GAZETTEER; if (!G || !G.rows || !G.cols) return [];
    const c = (k) => G.cols.indexOf(k), I = { id: c("id"), name: c("name"), kind: c("kind"), rank: c("rank"), within: c("within"), at: c("at") };
    const countryOf = (r) => { let w = r[I.within]; for (let k = 0; w && k < 3; k++) { const p = G.rows[w - 1]; if (!p) return ""; if (p[I.kind] === "country") return p[I.name]; w = p[I.within]; } return ""; };   // `within` is the container's row index + 1 (0 = none): a city's admin-1 unit or its country
    const out = [], names = new Set();
    for (const r of G.rows) {
      const kind = r[I.kind], rank = r[I.rank], at = r[I.at];
      if (!((kind === "capital" && rank <= HF_CAP_RANK) || (kind === "city" && rank <= HF_CITY_RANK))) continue;
      if (!Array.isArray(at) || !isFinite(at[0]) || !isFinite(at[1]) || names.has(r[I.name])) continue;
      names.add(r[I.name]);
      const country = HF_COUNTRY[countryOf(r)] || countryOf(r);
      out.push({ n: r[I.name], country: country && country.indexOf(r[I.name]) !== 0 ? country : "", lon: at[0], lat: at[1] });   // no "(Singapore)" after Singapore, no "(Hong Kong S.A.R.)" after Hong Kong
    }
    return out;
  }
  function hfRounds(X) {
    const pool = hfPool(), rng = X.mulberry32(X.hashStr("howfar-" + X.todayStr())), used = new Set(), rounds = [];
    for (const [lo, hi] of HF_BANDS) {
      for (let t = 0; t < 60; t++) {
        const a = pool[Math.floor(rng() * pool.length)]; if (!a || used.has(a.n)) continue;
        const cands = pool.filter((b) => b !== a && !used.has(b.n) && (() => { const d = hfHav(a.lon, a.lat, b.lon, b.lat); return d >= lo && d <= hi; })());
        if (!cands.length) continue;
        const b = cands[Math.floor(rng() * cands.length)];
        used.add(a.n); used.add(b.n);
        rounds.push({ a, b, km: hfHav(a.lon, a.lat, b.lon, b.lat) });
        break;
      }
    }
    /* …AND THEN DEALT IN A RANDOM ORDER (Nov 2026, on request: "the distances are sorted from small to big"). The bands still guarantee the spread; the order no longer gives the answer's size away.
       Shuffled with the same seeded generator, so every reader still plays the same five in the same order. */
    for (let i = rounds.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = rounds[i]; rounds[i] = rounds[j]; rounds[j] = t; }
    return rounds;
  }
  /* the points of the great circle from a to b, `n` steps (a slerp of the two unit vectors) */
  function hfArc(a, b, n) {
    const D = Math.PI / 180, v = (p) => [Math.cos(p.lat * D) * Math.cos(p.lon * D), Math.cos(p.lat * D) * Math.sin(p.lon * D), Math.sin(p.lat * D)];
    const p = v(a), q = v(b), om = Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))), s = Math.sin(om) || 1, out = [];
    for (let i = 0; i <= n; i++) { const t = i / n, ka = Math.sin((1 - t) * om) / s, kb = Math.sin(t * om) / s, x = ka * p[0] + kb * q[0], y = ka * p[1] + kb * q[1], z = ka * p[2] + kb * q[2]; out.push([Math.atan2(y, x) / D, Math.atan2(z, Math.hypot(x, y)) / D]); }
    return { pts: out, om };
  }
  function howFar(rootEl, X) {
    const { ensureData, esc, markGamePlayed, prefersReducedMotion, route, save, sfx, checkAchievements } = X;
    const imperial = !!(X.unitSystem && X.unitSystem() === "imperial"), unit = imperial ? "mi" : "km", unitWord = imperial ? "miles" : "kilometres";
    const fmt = (km) => Math.round(imperial ? km / HF_KM_PER_MI : km).toLocaleString("en-US") + " " + unit;
    const root = rootEl;
    root.innerHTML = `
      <div class="findit2 howfar" id="howfar">
        <canvas class="fi2-board" id="hfBoard" tabindex="0" role="application" aria-label="Interactive globe — drag to turn it, scroll or pinch to zoom, arrow keys turn it, plus and minus zoom. A line joins the two places of this round."></canvas>
        <div class="fi2-zoom" role="group" aria-label="Zoom"><button type="button" class="mc-btn" data-hf="in" aria-label="Zoom in" title="Zoom in">+</button><button type="button" class="mc-btn" data-hf="out" aria-label="Zoom out" title="Zoom out">&minus;</button><button type="button" class="mc-btn" data-hf="home" aria-label="Back to the line" title="Back to the line">&#8962;</button></div>
        <div class="map-game hf-game" id="hfGame" hidden>
          <div class="mg-card">
            <div class="mg-head"><span class="mg-round" id="hfRound"></span><span class="mg-score" id="hfScore"></span></div>
            <div class="mg-q" id="hfQ"></div>
            <div class="game-cue" id="hfCue"></div>
            <form class="hf-form" id="hfForm" novalidate>
              <label class="hf-field"><input class="hf-input" id="hfIn" type="number" inputmode="numeric" min="1" step="any" autocomplete="off" aria-label="Your guess, in ${unitWord}" placeholder="Your guess"><span class="hf-unit" aria-hidden="true">${unit}</span></label>
              <button class="btn mg-confirm" id="hfGo" type="submit">Guess</button>
            </form>
            <div class="mg-feedback" id="hfFb" role="status" aria-live="polite" hidden></div>
            <div class="mg-acts"><button class="btn block mg-next" id="hfNext" type="button" hidden></button></div>
          </div>
        </div>
        <div class="data-loading fi2-loading" id="hfLoading" role="status" aria-live="polite"><span class="dl-globe" aria-hidden="true"></span><strong>Setting up today’s five distances</strong></div>
      </div>`;
    const $ = (s) => root.querySelector(s);
    const board = $("#hfBoard"), gameEl = $("#hfGame"), roundEl = $("#hfRound"), scoreEl = $("#hfScore"), qEl = $("#hfQ"), formEl = $("#hfForm"), inEl = $("#hfIn"), fbEl = $("#hfFb"), nextEl = $("#hfNext"), loadEl = $("#hfLoading");
    let rounds = [], ri = 0, results = [], answered = false, over = false, win = null, disposed = false, arc = null, flyId = 0;
    const day = X.todayStr(), saved = X.dailyRun("howfar");
    const reviewing = !X.gameArchiveOn() && X.gamePlayedToday("howfar");
    const guesses = saved ? saved.guesses.slice() : [];
    let practice = false, currentHit = false;
    const cue = $("#hfCue");
    const fail = () => { if (!root.isConnected) return; root.innerHTML = '<div class="data-loading dl-fail" role="alert"><strong>How far? could not be set up</strong><span class="dl-note">The map did not load. Check your connection and try again.</span><button class="btn" type="button" id="hfRetry">Reload</button></div>'; const b = root.querySelector("#hfRetry"); if (b) b.addEventListener("click", () => location.reload()); };
    Promise.all([ensureData("atlas2"), ensureData("atlas2embed"), ensureData("atlas2gaz")]).then((ok) => {
      if (!root.isConnected) return;
      if (!ok.every(Boolean) || !window.AtlasEmbed) { fail(); return; }
      rounds = hfRounds(X);
      if (rounds.length < HF_ROUNDS) { fail(); return; }
      root._howfarApi = { rounds: () => rounds.map((r) => ({ a: r.a.n, b: r.b.n, km: r.km })), round: () => ri, win: () => win };   // read by the suite
      return window.AtlasEmbed.ensure({ host: {} }).then((hub) => {
        if (disposed || !root.isConnected) { if (hub) window.AtlasEmbed.release(); return; }
        if (!hub) { fail(); return; }
        loadEl.hidden = true;
        win = window.AtlasEmbed.view(board, { zmin: 0.6, zmax: 400, spec: () => ({ layers: gameLayers(X), highlights: [], game: true }), draw: (st, api, ctx) => overlay(api, ctx), minDrag: 6 });
        for (const t of ["pointerdown", "wheel", "keydown"]) board.addEventListener(t, () => { flyId++; }, { passive: true });
        root.querySelectorAll("[data-hf]").forEach((b) => b.addEventListener("click", () => { const w = b.getAttribute("data-hf"); if (w === "home") frame(true); else win.zoomBy(w === "in" ? 1.45 : 1 / 1.45); }));
        formEl.addEventListener("submit", (e) => { e.preventDefault(); commit(); });
        nextEl.addEventListener("click", () => {
          if (over) return route("home");
          if (practice) return summary();
          if (++ri >= rounds.length) end(); else showRound();
        });
        const held = reviewing ? saved.results : X.gameProgress("howfar") || [];   // A ROUND ANSWERED STAYS ANSWERED: a run left half way resumes where it stopped
        results = held.slice(0, rounds.length); ri = results.length;
        gameEl.hidden = false;
        if (ri >= rounds.length) end(); else showRound();
      });
    }).catch(() => { if (!disposed) fail(); });
    watchBoard(board, () => { disposed = true; if (win) win.stop(); });
    const won = () => results.filter(Boolean).length;
    /* the view that shows the whole line in the board's FREE area, above the card: zoomed so each end sits at 0.36 of that area's short side from the line's midpoint (the globe's radius is
       0.46 × the board's short side × zoom, and an end lies radius × sin(half the arc) from the midpoint), and the centre moved south so the midpoint stands in the middle of the free area */
    function fitOf() {
      const mid = arc.pts[Math.floor(arc.pts.length / 2)], half = Math.max(0.005, Math.sin(arc.om / 2));
      const bw = board.clientWidth || 800, bh = board.clientHeight || 600, card = gameEl.hidden ? 0 : gameEl.getBoundingClientRect().height + 14, freeH = Math.max(120, bh - card - 14);
      const zoom = Math.min(80, Math.max(0.6, 0.36 * Math.min(bw, freeH) / (0.46 * Math.min(bw, bh) * half)));
      const offPx = (bh - freeH) / 2, degPx = 180 / Math.PI / (0.46 * Math.min(bw, bh) * zoom);
      return { lon: mid[0], lat: Math.max(-85, Math.min(85, mid[1] - offPx * degPx)), zoom };
    }
    function frame(animate) {
      const r = rounds[ri]; if (!r || !win || !arc) return; const f = fitOf();
      if (!animate || prefersReducedMotion()) { win.setView(f.lon, f.lat, f.zoom); return; }
      const my = ++flyId, s = win.st, from = { lon: s.lon, lat: s.lat, zoom: s.zoom }; let dl = f.lon - from.lon; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
      const t0 = performance.now(), D = 700; const step = (t) => { if (disposed || my !== flyId) return; const k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; win.setView(from.lon + dl * e, from.lat + (f.lat - from.lat) * e, from.zoom * Math.pow(f.zoom / from.zoom, e), { fast: k < 1 }); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
    }
    function overlay(api, ctx) {
      const r = rounds[ri]; if (!r || !arc) return;
      ctx.save(); ctx.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
      const pv = (getComputedStyle(document.body).getPropertyValue("--paper").trim() || "#ffffff").replace("#", ""), pn = parseInt(pv.length === 3 ? pv.replace(/./g, "$&$&") : pv.slice(0, 6), 16);
      const dark = isFinite(pn) && (((pn >> 16) & 255) * 0.299 + ((pn >> 8) & 255) * 0.587 + (pn & 255) * 0.114) < 128;   // the theme's paper, as the card windows read it
      const ink = answered ? (currentHit ? (dark ? "#7fd39a" : "#2a8a4e") : (dark ? "#f3aca5" : "#a6261d")) : (dark ? "#f3aca5" : "#a6261d"), halo = dark ? "rgba(16,14,10,0.9)" : "rgba(255,255,255,0.92)", text = dark ? "#f4efe4" : "#1d160a";
      const segs = []; let cur = null;
      for (const q of arc.pts) { const p = api.project(q[0], q[1]); if (!p || p[2] < 0) { cur = null; continue; } if (!cur) { cur = []; segs.push(cur); } cur.push(p); }
      const path = () => { ctx.beginPath(); for (const s of segs) s.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      path(); ctx.strokeStyle = halo; ctx.lineWidth = 6; ctx.stroke();
      path(); ctx.strokeStyle = ink; ctx.lineWidth = 2.6; ctx.stroke();
      const label = (txt, x, y, side, bold) => {
        ctx.font = (bold ? "700 " : "600 ") + "13px system-ui, sans-serif"; ctx.textBaseline = "middle";
        const w = ctx.measureText(txt).width;
        const outward = side === "right" ? x + 11 : x - 11 - w;
        const tx = Math.max(8, Math.min(api.cw - 8 - w, outward));
        // When the name will not fit outside its dot, lift it off the line.
        if (tx !== outward) y += y < 30 ? 18 : -18;
        y = Math.max(12, Math.min(api.ch - 12, y));
        ctx.textAlign = "left";
        ctx.lineWidth = 3.2; ctx.strokeStyle = halo; ctx.strokeText(txt, tx, y); ctx.fillStyle = text; ctx.fillText(txt, tx, y);
      };
      const ends = [r.a, r.b].map((e) => ({ e, p: api.project(e.lon, e.lat) }));
      ends.forEach(({ e, p }, i) => {
        if (!p || p[2] < 0) return;
        ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = halo; ctx.stroke();
        const o = ends[1 - i].p, side = o && o[2] >= 0 ? (p[0] >= o[0] ? "right" : "left") : "auto";   // each name on the side away from the other end, so the two never meet over the line
        label(e.n, p[0], p[1], side, false);
      });
      if (answered) { const m = arc.pts[Math.floor(arc.pts.length / 2)], p = api.project(m[0], m[1]); if (p && p[2] >= 0) { ctx.textAlign = "center"; ctx.font = "700 14px system-ui, sans-serif"; ctx.textBaseline = "bottom"; const t = fmt(r.km); ctx.lineWidth = 3.4; ctx.strokeStyle = halo; ctx.strokeText(t, p[0], p[1] - 8); ctx.fillStyle = text; ctx.fillText(t, p[0], p[1] - 8); } }
      ctx.restore();
    }
    // The full track spans the longest normal route. Extend both tracks
    // together for a longer guess, preserving the ratio on the reveal.
    const distanceBar = (label, km, scale = 12500) =>
      `<div class="hf-bar"><span>${label}</span><meter min="0" max="${scale}" value="${km}" aria-label="${label} ${fmt(km)}"></meter><b>${fmt(km)}</b></div>`;
    const placeHTML = (e) => "<b>" + esc(e.n) + "</b>" + (e.country ? ' <span class="hf-country">(' + esc(e.country) + ")</span>" : "");
    function showRound() {
      fbEl.replaceChildren();
      const r = rounds[ri]; answered = false; arc = hfArc(r.a, r.b, Math.max(24, Math.ceil(r.km / 120)));
      roundEl.textContent = practice ? "Practice · Unscored" : "Round " + (ri + 1) + " / " + rounds.length;
      scoreEl.textContent = practice ? "" : won() + " won";
      cue.hidden = false;
      cue.textContent = "One guess · Within 10% to win";
      if (ri > 0) {
        const last = rounds[ri - 1];
        cue.insertAdjacentHTML("beforeend", `<div class="hf-reference">Previous route · ${esc(last.a.n)} to ${esc(last.b.n)}${distanceBar("Actual", last.km)}</div>`);
      }
      qEl.innerHTML = "How far is it from " + placeHTML(r.a) + " to " + placeHTML(r.b) + " in a straight line?";
      formEl.hidden = false; inEl.value = ""; inEl.disabled = false; fbEl.hidden = true; nextEl.hidden = true;
      frame(ri > 0 || results.length > 0); win.schedule();
      if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) inEl.focus({ preventScroll: true });   // never on a touch screen: the keyboard would cover the map
    }
    function commit() {
      const r = rounds[ri]; if (!r || answered || over) return;
      const g = parseFloat(String(inEl.value).replace(/,/g, ""));
      if (!isFinite(g) || g <= 0) { fbEl.textContent = "Type a distance in " + unitWord + " first."; fbEl.hidden = false; inEl.focus(); return; }
      const gKm = imperial ? g * HF_KM_PER_MI : g, off = (gKm - r.km) / r.km;
      const ok = gKm >= r.km * (1 - HF_MARGIN) && gKm <= r.km * (1 + HF_MARGIN);
      answered = true; currentHit = ok; inEl.disabled = true; formEl.hidden = true;
      cue.hidden = true;
      if (!practice) {
        results[ri] = ok;
        guesses[ri] = gKm;
        if (day === X.todayStr()) X.setGameProgress("howfar", results, { results: results.slice(), guesses: guesses.slice() });
      }
      sfx(ok ? "good" : "bad");
      const raw = Math.abs(off) * 100, pct = raw < 20 ? Math.round(raw * 10) / 10 : Math.round(raw);   // a tenth near the edge, so 9.5 % never reads as the "10%" it beat
      const error = !ok && pct === 10 ? "just over 10% " + (off > 0 ? "high" : "low")
        : fmt(gKm) === fmt(r.km) ? "spot on" : (pct || "less than 0.1") + "% " + (off > 0 ? "over" : "under");
      fbEl.innerHTML = "It is <b>" + esc(fmt(r.km)) + "</b>.<br>" +
        "You guessed <b class='hf-guess " + (ok ? "ok" : "no") + "'>" + esc(fmt(gKm)) + "</b> — " + error + ".<br>" +
        (ok ? "Within 10% — round won!" : "Outside the margin. Round lost.");
      const scale = Math.max(12500, gKm);
      fbEl.insertAdjacentHTML("beforeend", distanceBar("Actual", r.km, scale) + distanceBar("Guess", gKm, scale));
      fbEl.hidden = false; scoreEl.textContent = practice ? "" : won() + " won";
      nextEl.textContent = practice ? "Back to results" : ri + 1 >= rounds.length ? "See your score" : "Next round";
      nextEl.hidden = false; nextEl.focus({ preventScroll: true });
      frame(true); win.schedule();
    }
    function end() {
      if (!reviewing && !X.gameArchiveOn() && day === X.todayStr()) {
        markGamePlayed("howfar", won() === HF_ROUNDS, won(), rounds.length);
        X.setGameProgress("howfar", null);
      }
      summary();
      if (!reviewing && !X.gameArchiveOn() && day === X.todayStr()) X.dailyAchievements(gameEl);
    }
    function summary() {
      over = true; arc = null; ++flyId; cue.hidden = true;
      const n = rounds.length, s = won(), perfect = n >= HF_ROUNDS && s >= n;
      roundEl.textContent = "Done!"; scoreEl.textContent = "";
      qEl.innerHTML = "<b>" + s + " / " + n + "</b> within 10%" + (perfect ? " — perfect!" : ".");
      const hfNext = X.gameNextLine ? X.gameNextLine("Come back tomorrow for five new distances.") : "Come back tomorrow for five new distances.";
      const errors = rounds.flatMap((r, i) => Number.isFinite(guesses[i]) ? [{ i, off: (guesses[i] - r.km) / r.km }] : []);
      const wide = errors.filter(({ i }) => fmt(guesses[i]) !== fmt(rounds[i].km));
      const high = wide.filter((e) => e.off > 0).length, low = wide.length - high;
      const trend = [high && high + " high", low && low + " low", errors.length > wide.length && (errors.length - wide.length) + " spot on"].filter(Boolean).join(" · ");
      const best = errors.sort((a, b) => Math.abs(a.off) - Math.abs(b.off))[0];
      const recap = rounds.map((r, i) => `<li><span><b>${results[i] ? '<span class="hf-mark ok">✓</span>' : '<span class="hf-mark no">✗</span>'} ${esc(r.a.n)} – ${esc(r.b.n)}</b>
        <small>${fmt(r.km)}${Number.isFinite(guesses[i]) ? " · You guessed " + fmt(guesses[i]) : ""}${best?.i === i ? " · Closest" : ""}</small></span>
        ${results[i] ? "" : `<button class="btn ghost" type="button" data-hf-retry="${i}" aria-label="Practise ${esc(r.a.n)} to ${esc(r.b.n)}">Practise</button>`}</li>`).join("");
      formEl.hidden = true; fbEl.innerHTML = trend +
        '<ol class="map-recap">' + recap + '</ol>' + esc(hfNext) +
        (X.gameShareHTML ? X.gameShareHTML("howfar", s, n, rounds.map((_, i) => (results[i] ? "1" : "0")).join("")) : ""); fbEl.hidden = false;
      nextEl.textContent = "Back to Home"; nextEl.hidden = false;
      fbEl.insertAdjacentHTML("beforeend", X.dailyNextHTML());
      fbEl.querySelectorAll("[data-hf-retry]").forEach((btn) => btn.addEventListener("click", () => {
        practice = true; over = false; ri = Number(btn.dataset.hfRetry);
        showRound();
      }));
      if (win) { win.setView(15, 20, 1); win.schedule(); }
    }
  }
  W.AtlasWindows = { startCardWindow, findIt, howFar, warFrontCards: () => [...WAR_FRONT_CARDS], timelineSteps, startStep, stepText };
})(window);
