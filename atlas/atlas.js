/* atlas.js — Atlas v2's page: the scene, the input, the worker bridge, the tiles, the water and the relief (docs/atlas-v2-design.md §2.1, §2.7).

   Phase 1a scope (§7): the present-day earth from atlas/data/topology.bin at three resident levels
   and from atlas/data/tiles/<z>/<x>-<y>.bin at two finer ones, drawn by atlas-gl.js, with drag,
   wheel, pinch and keyboard, and a tap that names the country under it through the ID pass.
   Phase 1b adds the WATER (atlas/data/water.bin and atlas/data/water/<x>-<y>.bin: rivers and lakes,
   fetched the first time either layer is on) and the RELIEF (atlas/data/relief/: the L0 sheet once
   relief is on, L1 tiles for the view), and the minimal LAYERS control: relief with its strength,
   rivers, lakes, graticule — remembered per reader. Phase 1c adds the NAMES (atlas/data/gazetteer.js, the
   label layer on a 2D canvas over the globe, markers, the legend's density stops), PICKING (a tap reads two
   ID passes and stacks what is under the finger: lake, river, province, country, or the nearest sea on open
   water; a second tap cycles), the PLACE CARD (a side column, a bottom sheet on a phone; a country's prose,
   figures and footnotes through the host's own helpers), the LEGEND, SEARCH, DEEP LINKS
   (#map/<lon>/<lat>/<zoom>/<place>) and a hidden list of buttons that mirrors the visible labels for the
   keyboard. The page is reached at #map (Phase 5 swapped it in for the v1 page; #map2 redirects).

     window.AtlasV2.mount(root, { dataUrl, tileUrl, waterUrl, waterTileUrl, reliefUrl, gazetteerUrl, host })  → controller

   `host` is what app.js lends the mount (Phase 1c): { ensureData, dataReady, wireFootnotes, sanitizeHTML,
   sourceListHTML, esc, reducedMotion } — v1's helpers live inside app.js's closure, and the place card
   renders prose Folio authored for v1 (countries.js and its three siblings, a lazy bundle of their own that
   does not carry timeline.js) through the same sanitiser and footnote apparatus as every other surface.

   THE LABEL LAYER (§2.6, as built in 1c). Glyph advances are measured HERE, per label style, on the label
   canvas once the fonts are ready (and again on a theme change), and posted to the worker, which shapes
   every label glyph by glyph with the style's own tracking and lays the visible ones out — rank, then a
   greedy grid, never overlapping, capped by the density stop. A layout is asked for on settle (150 ms after
   the last input), on a zoom-level change and on a legend change; in between, every placed label is a
   SPRITE (rendered once, glyph by glyph, halo then ink, curved ones along their path) that the frame blits
   at its anchor's current screen position — so nothing is added or dropped while the globe moves, a label
   behind the horizon is simply not drawn, and one near the limb fades. The redraw of 250 labels is a few
   hundred drawImage calls, measured under LABEL_DRAW_BUDGET_MS at p95 in `stats()`.

   WHAT HAPPENS ON MOUNT
     1. the DOM: a canvas, a zoom stack, the layers button and its sheet, a status line (the fetch's
        determinate progress, then the worker's), a caption for the picked name, and — on `#map?perf`
        or after pressing P — the perf overlay — all inside `root`, which app.js's router replaces
        wholesale on navigation; a MutationObserver on the view notices that and disposes everything
        (the worker, the GL context, the window listeners), since PAGES functions have no unmount.
     2. the data: fetch() with a byte-progress bar; on file:// (where fetch of a local binary is
        refused) a sentence pointing at a local server — the `.js` twin of §Q-R4 is Phase 1d work.
     3. the worker: new Worker("atlas/atlas-worker.js"); where workers are refused the same file is
        loaded as a plain script with earcut beside it and driven through the identical message shape.
     4. levels arrive coarsest first and are uploaded as they land; the globe paints on LOD 0.
     5. tiles: past 1 km per pixel the view is covered by z=3 tiles, past 0.5 km by z=4 (§2.3). Each
        frame lists the tiles the viewport touches (the corners and edge midpoints unprojected to
        lon/lat); the ones the core header says exist are fetched, at most six at a time, parsed and
        triangulated in the worker, uploaded, and kept in an LRU of TILE_CACHE entries. Until a tile
        lands the renderer shows the finest resident level (or the parent tile) in its place. Water
        tiles (one level, on the z=4 grid) go through the same loader when lakes are on past 1 km/px.
     6. relief: relief.json names the pyramid; L0's three greyscale planes are fetched and decoded with
        createImageBitmap (colorSpaceConversion "none", premultiplyAlpha "none"), composed into one
        RGB array by the worker (an OffscreenCanvas) and uploaded; L1 tiles for the view likewise, in
        the same LRU. A phone (coarse pointer, short side under 768 px) never fetches level 2 (Q-M1 a)
        — a level the shipped pyramid does not carry anyway (§7 "Phase 1b — as built"). The relief is
        drawn at EVERY zoom down to the cap (the owner's decision of 2026-10-17, a): past the finest
        level's texel the finest level is drawn, bilinear, as a regional-scale wash — it is never faded
        out (RELIEF_FADE, which took it to nothing below 1 km/px, is gone).
     6b. relief detail (2026-10-25): below RELIEF_DETAIL_KM_PER_PX the view's 2.5° tiles of the 15 arc-second
        HILLSHADE (atlas/data/relief-detail/, one grey JPEG each, only where there is land; detail.json lists
        them) are fetched, decoded by createImageBitmap and uploaded straight to an R8 texture — no worker,
        no compose. The renderer shades the land with them over the L1 tint, the shade fading from L1's to
        the detail's between RELIEF_DETAIL_KM_PER_PX and RELIEF_DETAIL_FULL_KM_PER_PX. A view that would need
        more than RELIEF_DETAIL_MAX tiles takes none (a wide screen at the far end of the fade).

   THE VIEW is a centre (lon, lat), a zoom and the layer flags. The rotation matrix R maps a unit
   vector on the earth to view space (x right, y up, z toward the viewer): R's rows are the right,
   up and forward vectors at the centre. Pixels per radian at the centre is the disc radius, so a
   drag of dx pixels turns the globe by dx / radius radians — the same feel at every zoom. Zooming
   keeps the point under the pointer still (unproject before, re-centre after). The level of detail
   follows kilometres per pixel: a level is used while its simplification tolerance is at most half
   a pixel — LOD 0 above 16 km/px, 1 above 5, 2 above 1, 3 above 0.5, 4 to the cap of 0.15 km/px
   (Q-A6 a), where the finest tolerance (75 m) is half a pixel and the quantum a fifth. Rivers are
   drawn at every zoom down to the cap (2026-10-17, decision a) and smoothed past LOD 2 (§7 "Phase 1b — as built" says where
   their chords would show and why).

   FRAME ACCOUNTING for .claude/test-atlas-perf.js: the controller keeps the last 600 frame times
   (rAF to rAF, and the renderer's own draw time) under `stats`, and `statsNow()` returns the
   renderer's primitive counts of the last frame (land, rivers, lakes, relief) with the tile state;
   the suite reads them off `document.querySelector(".atlas2").__atlas2`. `setLayers({…})` is how the
   suites switch relief on without the sheet.
*/
(function (root) {
  "use strict";
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const R_KM = 6371.0088;
  const LOD_KM_PER_PX = [16, 5, 1, 0.5];     // LOD 0 while km/px ≥ 16, 1 while ≥ 5, 2 while ≥ 1, 3 while ≥ 0.5, else 4
  const LOD_M_RESIDENT = [10000, 2500, 500];  // the resident levels' tolerances (§2.3), for the fill-against-stroke stroke at the tile zooms
  const ZMIN = 0.8;
  const KM_PER_PX_FLOOR = 0.15;              // the zoom cap (Q-A6 a): 150 m per pixel, where the LOD 4 tolerance is half a pixel
  const ADMIN1_KM_PER_PX = 4;                // admin-1 borders are drawn below this
  // the countries atlas/data/admin1.bin carries (its header's `admin1.countries`), each with a lon/lat box holding all of it — the page fetches the file the first time the
  // Provinces lines are on over one of them (docs/atlas-v2-admin1-layer.md §8, step 3). check-admin1.js fails when a country of the file has no box here or reaches outside it
  const ADMIN1_FILE_BOXES = { IND: [68, 6.5, 97.5, 35.5], JPN: [122.5, 20, 154.5, 46] };
  const TILE_CACHE = 96, TILE_PARALLEL = 6;
  const WATER_TILE_CACHE = 64;
  const RELIEF_L1_KM_PER_PX = 6;             // L1 patches are wanted below this (L0's texel is 9.8 km: under two pixels here)
  const RELIEF_CACHE = 10;                   // L0 + up to nine L1 tiles resident (2048² RGB is 12 MB each on the GPU)
  const RELIEF_DETAIL_KM_PER_PX = 2.5;       // the 15″ hillshade tiles are wanted below this (L1's 4.9 km texel is two pixels here)…
  const RELIEF_DETAIL_FULL_KM_PER_PX = 1.5;  // …and their shade has replaced L1's at this zoom (a linear fade between: no pop)
  const RELIEF_DETAIL_MAX = 40;              // a view needing more 2.5° tiles than this takes none (each is 0.5 MB on the GPU)
  const RELIEF_DETAIL_CACHE = 56;            // resident detail tiles (about 27 MB of GPU memory at most)
  const FINE_START = 0.6, FINE_FULL = 0.35, FINE_CACHE = 16;  // 1200² R8 with mipmaps, 31 MB
  const BIOME_CACHE = 12;  // one shared array in atlas-gl.js, 12 × 960² RGBA8
  const TINT_GRIDS = { regional: { deg: 10, offset: 0 }, local: { deg: 5, offset: 18 }, cover: { deg: 3, offset: 54 }, survey: { deg: 15, offset: 114 } };
  const LAYERS_KEY = "folio_atlas2_layers_v2";   // v2 (Phase 1c): the legend's fields replace the layers control's
  const PERF_KEY = "folio_atlas2_perf";           // Phase 2a: the About sheet's "Show frame statistics" switch
  /* TIME (Phase 2a; docs/atlas-v2-design.md §2.4, §7 "Phase 2a — as built"). The rail runs from 10,000 BCE to today, piecewise
     linear with a knee so the last 2,500 years take 70 % of its width (Q-T1 a, Q-T2 a); the year the reader last used is the
     default (YEAR_KEY, localStorage behind try/catch), else today (the owner's instruction for 2a). The present-day faces of the
     core are alive from PRESENT_YEAR (their step is [2022, null]): before it they are not entities — the land draws plain, the
     present-day borders, provinces, countries' names and cities are not shown (the owner's decision: hide the anachronistic
     ones; the physical names stay) — and the historical polities of atlas/data/history.bin are what the year shows. A year change
     is a table: the alive set by binary search over each entity's steps, then a style texel per face and per arc; the meshes
     come lazily from the worker, the year the reader is on first and the next change year in the scrub's direction after it. */
  const YEAR_KEY = "folio_atlas2_year";
  const PRESENT_YEAR = 2022;
  const TODAY = new Date().getUTCFullYear();
  const RAIL_FROM = -10000, RAIL_KNEE_YEAR = TODAY - 2500, RAIL_KNEE_X = 0.30;
  const FADE_MS = 250;                            // the crossfade at a step when the reader steps or plays (none while dragging, none under reduced motion)
  const MESH_BYTES = 48 * 1024 * 1024;            // (face, level) meshes kept on the GPU, by their bytes (2b: a count let forty empires cost what forty islets did)
  const HIST_FILL_ALPHA = 0.42, HIST_FILL_ALPHA_DARK = 0.5;   // a state with a reason to be tinted (a war's side, a game's pick, a suite's debugFill): a plain state has no fill since 2026-10-18 c
  const BARE_ALPHA = 1 / 255;   // the style texel of a state with NO fill: the fill shader draws nothing for it (atlas-gl.js FS_FACE) but the fragment still writes the stencil
  /* THE WHOLE-STATE SELECTION (2026-10-18; the owner: "like in Atlas v1"): the card windows' own gold (atlas-windows.js TINT_SEL) — the fill is the land blended with
     the gold at 0.24 (the history fill's own alpha does the blend), the outline 2.6 px and the glow 9 px are stroked on the label canvas from the face's rings */
  const SEL_GOLD = { rgb: [1, 178 / 255, 46 / 255], a: 0.24, line: "rgba(255,192,74,1)", glow: "rgba(255,184,60,0.75)", width: 2.6, blur: 9 };
  /* THE SPOTLIGHT FILLS (2026-12-04, on request: "non-highlighted states … look indistinguishable from each other and regions around them"; the owner chose the Spotlight
     design). On the Atlas page every past state is a flat colour from five, no two neighbours alike (`assignSlots`); a people keeps its stipple; the card windows and Find it keep
     their plain states, since there a colour means a side, a group or a pick. A selected state keeps its colour, lifted on a shadow with a dark outline (`drawSelection`), and
     every other state turns grey (`entColour`). SLOT_DEEP / SLOT_TINT_NIGHT are each slot's deep shade and pale tint, for the selected name's Poster. */
  const SLOT_DAY = ["#eaa743", "#de6f62", "#86b471", "#b48ed0", "#e6cd56"];
  const SLOT_NIGHT = ["#94692a", "#8e4141", "#4f7a43", "#715490", "#8e7f30"];
  const SLOT_DEEP = ["#7f500c", "#8a2a22", "#37612a", "#573a7e", "#6e5a0c"];
  const SLOT_TINT_NIGHT = ["#ffd08a", "#ffb3a8", "#c2e4ac", "#e2cbf6", "#f4e49a"];
  const SLOT_ALPHA = 0.78, SLOT_ALPHA_DARK = 0.85;   // a state's fill over the land: enough for a flat colour, a little relief still showing through
  const SLOT_DIM_ALPHA = 0.55;   // every other state while one is selected: grey, at this share of its alpha
  /* THE EDGE INK (2026-12-05, the owner: "I dislike the strong black outline that all states and coastlines have, make the borders more subtle for non-highlighted areas"):
     Spotlight's near-black border and coast ink (2026-12-04) moved EDGE_SOFT of the way toward the theme's land, every border, coast and past year's border alike; the
     highlighted outlines (a selection's, a window's shaded place, a war side's) draw their own line and are unchanged */
  /* by day toward the land; at night toward the theme's light ink, because a dark theme's fills (its slot colours and greys) are LIGHT over a dark land, and a line moved toward that land stayed black on them */
  const EDGE_SOFT = { light: 0.45, dark: 0.3 };
  const edgeInk = (dark, land, ink) => { const k = dark ? EDGE_SOFT.dark : EDGE_SOFT.light, c = dark ? [0.02, 0.016, 0.04] : [59 / 255, 48 / 255, 42 / 255], t = dark ? ink : land; return [0, 1, 2].map((j) => c[j] + (t[j] - c[j]) * k); };
  const HIST_BORDER_W = 1.0;   // CSS px: a past year's borders, dark — the coast's width, so a state's outline is ONE line, land and sea (2026-12-04, the owner: "land borders on historical maps are extra thick while coastal borders are non-existent"; 1.4 that morning, 1.1 from 2026-11-29)
  // The grey state fill already scales daylight terrain to about 0.84, but lightens it at night.
  // Keep the land outside states and peoples visibly darker than the filled side in both themes.
  const HIST_DIM_MAP = { light: 0.65, dark: 0.88 };
  const HIST_DIM = 0.5;   // 2026-10-18: the land no state or people covers in a past year is drawn at half its luminance (the owner's 50 %; v1's Full Atlas measured 0.78, outside the 10 points that would have kept its number), on the Atlas page only — a card window and Find it never darken; since 2026-10-25 the Personal Atlas only (its undiscovered ground), never Map or Full
  const WAR_FILL_BOOST = 1.3;   // a side's tint is read against a state's own colour: 30 % stronger than a state's fill (2d)
  const SPEEDS = [1, 5, 25, 100];                 // years per second (Q-T4 b: every year is played)
  const PHONE = (() => { try { return matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 768; } catch (e) { return false; } })();
  const TOUCH = (() => { try { return matchMedia("(pointer: coarse)").matches; } catch (e) { return false; } })();
  const NARROW_PX = 760;   // below this width the controls need the space under the place card too
  const RELIEF_MAX_LEVEL = PHONE ? 1 : 2;    // Q-M1 a: a phone never fetches L2
  const SETTLE_MS = 150;                     // a layout is asked for this long after the last input
  const HIT_MIN = TOUCH ? 44 : 0;            // a label's or marker's hit target is at least this wide on touch (§2.6)
  const LABEL_DRAW_BUDGET_MS = 3;            // the label canvas redraw at p95 (reported; test-atlas-labels.js asserts it)
  const LABEL_LAYOUT_BUDGET_MS = 50;         // the worker's layout at p95
  const KEY_LIST_MAX = 60;                   // the hidden button list mirrors at most this many labels
  const KIND_LABEL = { country: "Country", admin1: "Province or state", capital: "Capital", city: "City", town: "Town", sea: "Sea", ocean: "Ocean", strait: "Strait", gulf: "Gulf or bay", lake: "Lake", river: "River", island: "Island", "island-group": "Island group", range: "Mountain range", region: "Region", site: "Site", mountain: "Mountain", hill: "Hill", cape: "Cape", polity: "Polity", people: "People", culture: "Culture", extent: "Authored extent" };
  /* THE LABEL STYLES (Q-L2 a): small capitals for territories and regions, italic for water, upright for
     cities, in the site's own font tokens — the display face for names of places, the serif for water.
     AN AREA'S NAME IS IN THE SERIF (2026-11-19, on request): every territory, region, range, island, people and water style is face "area" — study.js areaSerif (the
     theme's serif, else its display face when that is a serif, else Lora; no webfont added) — and a point's (capital, city, town) keeps the sans.
     `size` is CSS px; `track` the letter spacing in px (ours, drawn glyph by glyph — never the canvas's
     letterSpacing); `caps` draws lower-case letters as capitals at `smallScale` of the size. */
  /* THE SPOTLIGHT NAMES (2026-12-04, on request: the owner chose the "Spotlight" design of six, with its "Poster" highlight). Every area's name — a state, a
     region, a range, an island, a people, a water — is set in Archivo Narrow (face "atlas", self-hosted in fonts/, OFL), a state's in bold FULL capitals (`small: 1`:
     the lower-case letters drawn as capitals of the same size, not small capitals), a water's in a medium italic, a region's and a range's in widely spaced grey
     capitals (`soft`), a people's in spaced italic. A point's name (capital, city, town — the red marks') keeps the sans and its look. The selected state's or people's
     name is the POSTER (`poster`): half again as large, cream letters outlined and stepped back on a solid shadow in the state's own deep colour (renderSprite;
     the worker picks `poster-*` for the row that is `q.selected`). docs/atlas.md §2 "The Spotlight design". */
  const STYLES = [
    { id: "country-l", face: "atlas", size: 17, weight: 700, caps: true, small: 1, track: 1 },
    { id: "country-m", face: "atlas", size: 13.6, weight: 700, caps: true, small: 1, track: 0.8 },
    { id: "country-s", face: "atlas", size: 11.2, weight: 700, caps: true, small: 1, track: 0.66 },
    { id: "admin1", face: "atlas", size: 8.6, weight: 600, caps: true, small: 1, track: 0.6 },   // a province's or state's name is clearly smaller than the smallest country's (2026-12-05, on request: was 10.5 against 11.2)
    { id: "capital", face: "sans", size: 12.5, weight: 700, caps: false, track: 0 },
    { id: "city", face: "sans", size: 11.5, weight: 600, caps: false, track: 0 },
    { id: "town", face: "sans", size: 10, weight: 500, caps: false, track: 0 },
    { id: "battle", face: "sans", size: 11.5, weight: 700, caps: false, track: 0 },   // a battle's name in its own year (2026-12-05): bold, beside the large saltire
    { id: "water-l", face: "atlas", size: 17, weight: 500, italic: true, caps: false, track: 1.2 },
    { id: "water-m", face: "atlas", size: 13.5, weight: 500, italic: true, caps: false, track: 1 },
    { id: "water-s", face: "atlas", size: 12, weight: 500, italic: true, caps: false, track: 0.6 },
    { id: "river", face: "atlas", size: 12, weight: 500, italic: true, caps: false, track: 0.4 },
    { id: "region-l", face: "atlas", size: 15, weight: 600, caps: true, small: 1, track: 8, soft: true },
    { id: "region", face: "atlas", size: 11.5, weight: 600, caps: true, small: 1, track: 4, soft: true },
    { id: "range", face: "atlas", size: 11.5, weight: 600, caps: true, small: 1, track: 3, soft: true },
    { id: "island", face: "atlas", size: 11, weight: 600, caps: false, track: 0.4 },
    // a people's or a culture's name (2c, design §2.5): SPACED ITALIC, mixed case — a state's capitals' opposite, told from a water's by its spacing and its ink
    { id: "people-l", face: "atlas", size: 15, weight: 500, italic: true, caps: false, track: 3.6 },
    { id: "people-m", face: "atlas", size: 13.5, weight: 500, italic: true, caps: false, track: 3 },
    { id: "people-s", face: "atlas", size: 12, weight: 500, italic: true, caps: false, track: 2.2 },
    // the selected state's or people's name: the Poster (1.5 × the country size it would have had)
    { id: "poster-l", face: "atlas", size: 25.5, weight: 700, caps: true, small: 1, track: 1.4, poster: true },
    { id: "poster-m", face: "atlas", size: 20.4, weight: 700, caps: true, small: 1, track: 1.2, poster: true },
    { id: "poster-s", face: "atlas", size: 16.8, weight: 700, caps: true, small: 1, track: 1, poster: true },
  ];
  const SMALL_SCALE = 0.78;
  const ATLAS_FACE = '"Archivo Narrow", "Arial Narrow", "Roboto Condensed", system-ui, sans-serif';   // the Spotlight names' face (fonts.css; 2026-12-04)
  /* TEXT SIZE REACHES THE NAMES (Oct 2026, owner decision; v1's canvas labels followed it, v2's did not until now). Settings → Text size sets `--fs` on <body> (styles.css `body[data-fs]`: .8 … 1.32, one stop lower on a
     phone). The labels are painted, so the stylesheet cannot reach them; this reads the same variable and divides by what MEDIUM is on this device (1, or .9 under 641 px), so the default looks exactly as it always
     has and every other stop grows or shrinks the names by the ratio the chrome does. The factor multiplies the style sizes, the tracking, the glyph advances the worker shapes with, the halo widths, and — sent with each
     layout — the collision padding, the dot beside a city, the frame margin and the study marks, so a name that grows takes its box with it (a bigger name in the old box is a map that overlaps itself). */
  const FS_PHONE_QUERY = "(max-width:640px)";
  /* the reader's place names (app.js SPELL_NAMES, Oct 2026): an American reader sees "Gulf of America" and "Mount McKinley" on the canvas as
     the text pass shows them everywhere else — a whole-label table, or null for the authored (British) names */
  function placeRenames() { try { return (typeof window !== "undefined" && typeof window.FolioPlaceNames === "function" && window.FolioPlaceNames()) || null; } catch (e) { return null; } }
  function labelScaleNow() {
    try {
      const v = parseFloat(getComputedStyle(document.body).getPropertyValue("--fs"));
      if (!(v > 0)) return 1;
      const medium = matchMedia(FS_PHONE_QUERY).matches ? 0.9 : 1;
      return Math.max(0.6, Math.min(1.6, Math.round(v / medium * 100) / 100));
    } catch (e) { return 1; }
  }
  // the characters measured per style: the Latin alphabet with its diacritics, digits and the punctuation the
  // sources use; anything else is measured on demand when the worker reports it missing
  const ALPHABET = (() => { let s = " .,'’-–()/&"; for (let c = 0x30; c <= 0x39; c++) s += String.fromCharCode(c); for (let c = 0x41; c <= 0x5a; c++) s += String.fromCharCode(c); for (let c = 0x61; c <= 0x7a; c++) s += String.fromCharCode(c); for (let c = 0xc0; c <= 0x17f; c++) s += String.fromCharCode(c); return [...new Set([...s])]; })();

  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function themeTokens() {
    const cs = getComputedStyle(document.body);
    const cv = (n, d) => { const v = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v : d; };
    const H = root.AtlasGL.hex2rgb;
    const ink = H(cv("--ink", "#1d1b29")), paper = H(cv("--paper", "#f7f6fb")), paper2 = H(cv("--paper-2", "#ebe9f5")), indigo = H(cv("--indigo", "#45549c")), ochre = H(cv("--ochre", "#9a7c55"));
    const dark = (paper[0] * 0.299 + paper[1] * 0.587 + paper[2] * 0.114) < 0.5;
    return { ink, paper, paper2, indigo, ochre, dark };
  }
  // the one MONOCHROME grey of a state or a country (2026-12-05), before its alpha over the land
  function countryGrey(dark, land) { const S = (dark ? SLOT_NIGHT : SLOT_DAY).map((h) => root.AtlasGL.hex2rgb(h)); let l = 0; for (const c of S) l += 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; l /= S.length; return mix([l, l, l], land, 0.25); }
  function readPalette() {
    const { ink, paper, paper2, indigo, ochre, dark } = themeTokens();
    const ocean = dark ? mix(paper2, indigo, 0.30) : [0.70, 0.92, 1.0];
    // the same derivation v1 uses (readColors in app.js), so the two globes sit in one theme; the river takes
    // v1's rule in a light theme — a deeper blue of the sea's family, where the pale cyan sea was 1.03:1 against the
    // land (v1's bug report, Sep 2026) — and in a DARK theme THE RIVER IS THE COLOUR OF ITS OWN NAME (2026-10-18, the owner, in three
    // steps: "make rivers in dark mode a somewhat lighter colour", "ensure the rivers are still light blue, not indistinguishable from
    // country borders", "make rivers the same light blue as their text labels"): `waterInk` is the water names' ink, the one definition
    // (labelColours reads it too) — a pale blue in a dark theme (#7eb6e4 on folio's night: 6.7:1 against the land, 4.8:1 against the sea,
    // 115 RGB units from the border grey; v1's rule, the ocean mixed a quarter toward the paper, read 1.17:1 and 1.18:1), a deep blue-ink
    // in a light one, where the line keeps v1's blue. The width is the renderer's 0.8 px, as it was: the owner asked for the colour alone;
    // .claude/test-atlas-rivers.js measures the contrast off the pixels.
    const waterInk = dark ? mix([0.55, 0.8, 1], paper, 0.12) : mix(ink, [31 / 255, 122 / 255, 170 / 255], 0.5);
    /* 2026-10-19 (the owner: "in dark mode, reduce the brightness of the rivers somewhat; they are a little too light blue now"): the dark river is the names' pale blue at 80 % of its
       relative luminance, hue kept (every linear-light channel times one factor) — #71a4cf on folio's night, 5.5:1 against the land and 4.0:1 against the sea. The factor rises toward 1 in
       steps of 0.02 on a dark theme where 80 % would read under 3:1 against the land or the sea; the NAMES keep `waterInk` unchanged. test-atlas-rivers.js section 3 reads the figures. */
    const lin = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)), gam = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
    const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]), ratio = (a, b) => { const x = lum(a) + 0.05, y = lum(b) + 0.05; return x > y ? x / y : y / x; };
    const land = mix(paper, ink, 0.10);
    const dim = (f) => waterInk.map((v) => gam(lin(v) * f));
    /* 2026-10-29 (the owner: "make rivers on atlases less bright in night mode, but still clearly distinguishable from the relief map"): 60 % of the names' luminance where it was 80 %,
       the hue kept, so the line stays a BLUE on the grey hillshade rather than a lighter grey; the same 3:1 floor against the land and the sea still raises it where a theme needs. */
    const RIVER_DARK_F = 0.6;
    /* 2026-12-22: the ground is the countries' GREY FILL since the monochrome map (2026-12-05), not the bare land, and the floor is held against that too: on folio's night 60 % read
       2.5:1 over it, on the light map #1f7aaa read 2.6:1. The light river deepens in the same steps, its hue kept, until it reads 3.1:1; the night floor over the fill is 3.3: a 0.8 px line's own pixels fall about 5 % short of its colour, and the drawn line is to read 3:1. */
    const filled = mix(land, countryGrey(dark, land), dark ? SLOT_ALPHA_DARK : SLOT_ALPHA);
    let riverDark = dim(RIVER_DARK_F); for (let f = RIVER_DARK_F; f < 1 && (ratio(riverDark, land) < 3 || ratio(riverDark, ocean) < 3 || ratio(riverDark, filled) < 3.3); f += 0.02) riverDark = dim(Math.min(1, f + 0.02));
    const RIVER_LIGHT = [31 / 255, 122 / 255, 170 / 255];
    let riverLight = RIVER_LIGHT; for (let f = 0.98; !dark && f > 0.5 && ratio(riverLight, filled) < 3.1; f -= 0.02) riverLight = RIVER_LIGHT.map((v) => gam(lin(v) * f));
    return {
      ocean, lake: ocean,
      land, coast: edgeInk(dark, land, ink) /* the border's ink (2026-12-04): the coast was a pale grey that vanished beside the dark borders */, border: edgeInk(dark, land, ink) /* Spotlight (2026-12-04, third pass): the dark border of the slot colours, on every map */, admin1: mix(paper, ink, 0.26), rim: mix(paper, ink, 0.32),
      river: dark ? riverDark : riverLight, waterInk, lakeShore: dark ? mix(ocean, paper, 0.3) : mix(ocean, ink, 0.35),
      halo: dark ? mix(paper2, indigo, 0.6) : mix(paper, indigo, 0.35), grat: ink, selected: mix(paper, ochre, 0.55),
    };
  }
  /* the hypsometric ramp (§2.7): 256 RGB texels over 0–6000 m on a square-root scale (the renderer maps
     sqrt(h / 6000) to the ramp, so the lowlands, where most land is, take most of the texels). Every stop
     is a mix of the theme's own tokens — the land colour at sea level, warmed toward the ochre through
     the uplands, greyed toward the ink on the high plateaux and lightened toward the paper (a light
     theme) or a plain white mixed in (a dark one, whose paper is darker than its land) at the peaks — so
     the same ramp reads in all fifteen themes without a hex of its own. */
  function buildRamp(gameLand) {
    const { ink, paper, ochre, dark } = themeTokens();
    const land = mix(paper, ink, 0.10);
    const stops = gameLand ? [[0, gameLand], [6000, [0.95, 0.96, 0.97]]] : [   // [metres, colour]; the high plateaux (Tibet at 4,500 m) stay a greyed brown — only the peaks whiten
      [0, land],
      [300, mix(land, ochre, 0.22)],
      [900, mix(land, ochre, 0.45)],
      [1800, mix(mix(land, ochre, 0.5), ink, 0.12)],
      [3000, mix(mix(land, ochre, 0.35), ink, 0.26)],
      [4500, mix(mix(land, ochre, 0.2), ink, 0.34)],
      [5400, dark ? mix(mix(land, ink, 0.25), [1, 1, 1], 0.2) : mix(mix(land, ink, 0.25), paper, 0.5)],
      [6000, dark ? mix(land, [1, 1, 1], 0.5) : mix(land, [1, 1, 1], 0.8)],
    ];
    const out = new Uint8Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const t = i / 255, h = t * t * 6000;
      let k = 0; while (k + 1 < stops.length - 1 && stops[k + 1][0] <= h) k++;
      const [h0, c0] = stops[k], [h1, c1] = stops[k + 1];
      const c = mix(c0, c1, Math.max(0, Math.min(1, (h - h0) / (h1 - h0))));
      out[3 * i] = Math.round(c[0] * 255); out[3 * i + 1] = Math.round(c[1] * 255); out[3 * i + 2] = Math.round(c[2] * 255);
    }
    return out;
  }

  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = () => res(); s.onerror = () => rej(new Error("failed " + src)); document.head.appendChild(s); });
  }
  // the legend (Phase 1c): borders, provinces, the three name groups, cities, rivers, lakes, relief with its
  // strength, graticule, label density — remembered per reader, behind try/catch like every localStorage read
  const DEFAULT_LAYERS = { borders: true, provinces: true, countries: true, places: true, physical: true, cities: true, rivers: true, lakes: true, relief: false, strength: 0.7, graticule: false, density: "normal", peoples: "linked", biomes: true, cover: false, undiscovered: false };   // undiscovered (2026-12-13): on, the Personal view shows the places not yet discovered in grey at half opacity; off (the default since the owner's second look) it hides them
  function loadLayers() {
    try { const v = JSON.parse(localStorage.getItem(LAYERS_KEY) || "null"); if (v && typeof v === "object") { const o = Object.assign({}, DEFAULT_LAYERS, v); if (!/^(sparse|normal|dense)$/.test(o.density)) o.density = "normal"; if (!/^(off|linked|all)$/.test(o.peoples)) o.peoples = "linked"; delete o.wars; delete o.fronts; return o; } } catch (e) {}   /* 2026-10-19: wars left the Atlas page: a saved Wars or front-line choice is dropped */
    return Object.assign({}, DEFAULT_LAYERS);
  }
  function saveLayers(l) { try { localStorage.setItem(LAYERS_KEY, JSON.stringify(l)); } catch (e) {} }
  // diacritic-folded, lower-cased, for the search box (Phase 1c): "Zürich" and "zurich" are one key
  function fold(s) { try { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); } catch (e) { return String(s || "").toLowerCase(); } }
  function escText(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m])); }

  /* PHASE 4b — THE FIRST FRAME OF A CARD WINDOW, FROM A CACHE. A hub (opts.embed) parses topology.bin and builds the three resident levels in its worker before the first window can draw;
     the coarsest level (LOD 0: 10 km tolerance, 55k triangles) and the file's header are the whole of a first frame, and they are the same bytes every visit. They are kept, after the worker
     has made them once, in IndexedDB — the worker's own output (typed arrays, structured-cloned), keyed by CORE_CACHE_REV — and the next hub reads them back while the file is still on its way to the
     worker, so a warm first window is a read and a draw. The revision is a hash of everything that shapes that output (atlas-worker.js, atlas-format.js, vendor/earcut.js and topology.bin's build id);
     `.claude/atlas-build/check-core-cache.js` fails CI when it lags and `--install` rewrites it. A stale or unreadable cache is ignored, never an error; the worker's own `meta` replaces the cached header
     if its build id differs. Since Oct 2026 the Atlas page uses it as well, for its FIRST FRAME ONLY: it is still `ready` when every level has arrived from the worker, but the coarse globe no longer waits for the file. */
  const CORE_CACHE_REV = "6b8ca638ac:9bde0dc16ffce93f";
  const idbOpen = () => new Promise((res, rej) => { try { const r = indexedDB.open("folio-atlas2", 1); r.onupgradeneeded = () => r.result.createObjectStore("core"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error("blocked")); } catch (e) { rej(e); } });
  const idbGet = (key) => idbOpen().then((db) => new Promise((res, rej) => { const q = db.transaction("core").objectStore("core").get(key); q.onsuccess = () => { db.close(); res(q.result || null); }; q.onerror = () => { db.close(); rej(q.error); }; }));
  const idbPut = (key, val) => idbOpen().then((db) => new Promise((res, rej) => { const t = db.transaction("core", "readwrite"); t.objectStore("core").put(val, key); t.oncomplete = () => { db.close(); res(true); }; t.onerror = () => { db.close(); rej(t.error); }; t.onabort = () => { db.close(); rej(t.error); }; }));

  // PHONE also covers a handset rotated into landscape.
  const narrowWindow = root.matchMedia && root.matchMedia("(max-width:640px)");
  function compactWindows() { return PHONE || !!(narrowWindow && narrowWindow.matches); }
  function mount(host, opts) {
    opts = opts || {};
    const dataUrl = opts.dataUrl || "atlas/data/topology.bin";
    const tileUrl = opts.tileUrl || "atlas/data/tiles/";
    const waterUrl = opts.waterUrl || "atlas/data/water.bin";
    const waterTileUrl = opts.waterTileUrl || "atlas/data/water/";
    const reliefUrl = opts.reliefUrl || "atlas/data/relief/";
    const reliefDetailUrl = opts.reliefDetailUrl || "atlas/data/relief-detail/";
    const biomeUrl = opts.biomeUrl || "atlas/data/vegetation/";
    const fineUrl = opts.reliefFineUrl || "atlas/data/relief-fine/";
    const gazetteerUrl = opts.gazetteerUrl || "atlas/data/gazetteer.js";
    const H = opts.host || {};
    const studyPanel = H.study && root.AtlasStudy ? `
        <div class="atlas2-study" role="group" aria-label="What the map shows from your cards" data-mode="map" data-ready="0">
          <div class="atlas2-study-top">
            <div class="atlas2-study-modes" role="radiogroup" aria-label="Atlas view">
              <button type="button" role="radio" aria-checked="true" data-mode="map" title="The standard map" disabled>Standard</button>
              <button type="button" role="radio" aria-checked="false" data-mode="personal" title="Your Atlas: the places of the cards you have studied (the Legend's Undiscovered places adds the rest, in faint grey)" disabled>Personal</button>
            </div>
            <button type="button" class="atlas2-study-play" hidden aria-label="Play your cards in order" title="Play your cards in order: the cards you have studied, oldest first, a few seconds each"><i aria-hidden="true">▶</i><span class="atlas2-study-play-t">Play your cards in order</span></button>
            <button type="button" class="atlas2-study-toggle" aria-expanded="false" aria-controls="atlas2-study-details" aria-label="Show the collections" title="Show the collections" hidden><i aria-hidden="true"></i></button>
          </div>
          <p class="atlas2-study-sum" aria-live="polite"></p>
          <p class="atlas2-study-empty" role="status" hidden></p>
          <div class="atlas2-study-details" id="atlas2-study-details" hidden>
            <p class="atlas2-study-note" hidden></p>
            <div class="atlas2-study-colls" role="group" aria-label="Collections" hidden></div>
            <ul class="atlas2-study-meter" aria-label="Places discovered, by collection" hidden></ul>
          </div>
        </div>` : "";
    host.innerHTML = `
      <div class="atlas2${PHONE ? " atlas2-phone" : ""}${H.back && !opts.embed ? " atlas2-has-back" : ""}" role="region" aria-label="Atlas (preview)">
        <canvas class="atlas2-canvas" tabindex="0" role="application" aria-label="Interactive globe — drag to turn, scroll or pinch to zoom, arrow keys turn, plus and minus zoom, Home resets; Tab walks the names on the map"></canvas>
        <canvas class="atlas2-labels" aria-hidden="true"></canvas>
        <div class="atlas2-search">
          <button type="button" class="atlas2-search-btn" aria-label="Find a place" aria-expanded="false" aria-controls="atlas2-search-field" title="Find a place"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          <input type="search" class="atlas2-search-in" id="atlas2-search-field" placeholder="Find a place" aria-label="Find a place" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="atlas2-results" aria-autocomplete="list">
          <ul class="atlas2-results" id="atlas2-results" role="listbox" aria-label="Places found" hidden></ul>
          <div class="atlas2-search-note" role="status" hidden><span class="atlas2-sn-t"></span><span class="atlas2-sn-b"><button type="button" class="atlas2-link atlas2-sn-go"></button><button type="button" class="atlas2-sn-x" aria-label="Dismiss" title="Dismiss">×</button></span></div>
        </div>${H.back && !opts.embed ? '<button type="button" class="atlas2-back" aria-label="Back to studying" title="Back to studying">&#8617; Back</button>' : ""}${studyPanel}
        <div class="atlas2-zoom" role="group" aria-label="Zoom">
          <button type="button" class="atlas2-btn" data-zoom="in" title="Zoom in" aria-label="Zoom in">+</button>
          <button type="button" class="atlas2-btn" data-zoom="out" title="Zoom out" aria-label="Zoom out">−</button>
        </div>
        <button type="button" class="atlas2-btn atlas2-menu-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="atlas2-menu" aria-label="Map menu" title="Map menu"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
        <div class="atlas2-menu" id="atlas2-menu" role="dialog" aria-label="Map menu" hidden>
          <div class="atlas2-menu-head"><strong>Map</strong><button type="button" class="atlas2-menu-close" aria-label="Close the menu">×</button></div>
          <div class="atlas2-menu-body">
            <div class="atlas2-menu-study"></div>
            <div class="atlas2-menu-progress"></div>
            <section class="atlas2-menu-sec" data-sec="layers"><button type="button" class="atlas2-menu-row" aria-expanded="false" aria-controls="atlas2-sheet"><span>Layers and legend</span><i aria-hidden="true"></i></button><div class="atlas2-menu-sec-body"></div></section>
            <section class="atlas2-menu-sec" data-sec="help"><button type="button" class="atlas2-menu-row" aria-expanded="false" aria-controls="atlas2-about"><span>Help</span><i aria-hidden="true"></i></button><div class="atlas2-menu-sec-body"></div></section>
          </div>
        </div>
        <div class="atlas2-layers">
          <button type="button" class="atlas2-btn atlas2-layers-btn" aria-expanded="false" aria-controls="atlas2-sheet" title="Legend">${PHONE ? "Legend" : "≡"}</button>
          <div class="atlas2-sheet" id="atlas2-sheet" hidden>
            <div class="atlas2-sheet-head"><strong>Legend</strong><button type="button" class="atlas2-sheet-close" aria-label="Close the legend">×</button></div>${studyPanel ? '<label class="atlas2-undisc" title="On the Personal view: the places you have not yet discovered, in grey"><input type="checkbox" data-layer="undiscovered"> Undiscovered places</label>' : ""}
            <label><input type="checkbox" data-layer="borders"> Borders</label>
            <label><input type="checkbox" data-layer="provinces"> States and provinces</label>
            <fieldset class="atlas2-group"><legend>Names</legend>
              <label><input type="checkbox" data-layer="countries"> Countries</label>
              <label><input type="checkbox" data-layer="places"> Places</label>
              <label><input type="checkbox" data-layer="physical"> Physical</label>
            </fieldset>
            <label><input type="checkbox" data-layer="cities"> Cities</label>
            <label><input type="checkbox" data-layer="rivers"> Rivers</label>
            <label><input type="checkbox" data-layer="lakes"> Lakes</label>
            <label title="Potential vegetation from ecoregions, climate and elevation"><input type="checkbox" data-layer="biomes"> Biomes</label>
            <label title="ESA WorldCover satellite observations, present day only"><input type="checkbox" data-layer="cover"> 2021 land cover <small class="atlas2-cover-note"></small></label>
            <label><input type="checkbox" data-layer="relief"> Relief <small class="atlas2-fine-note"></small></label>
            <label class="atlas2-strength"><span>Strength</span><input type="range" data-layer="strength" min="0.2" max="1" step="0.05" aria-label="Relief strength"></label>
            <label><input type="checkbox" data-layer="graticule"> Graticule</label>
            <fieldset class="atlas2-group atlas2-density"><legend>Label density</legend>
              <label><input type="radio" name="atlas2-density" data-layer="density" value="sparse"> Sparse</label>
              <label><input type="radio" name="atlas2-density" data-layer="density" value="normal"> Normal</label>
              <label><input type="radio" name="atlas2-density" data-layer="density" value="dense"> Dense</label>
            </fieldset>
            <fieldset class="atlas2-group atlas2-marks"><legend>Marks</legend>
              <dl class="atlas2-marks-key" aria-label="What the marks mean"></dl>
              <p class="atlas2-peoples-hint">Red: a place of your own cards; on the Personal view, grey: a place you have still to discover. Rivers, lakes, seas, regions, countries, states, peoples and cultures are names only.</p>
              <p class="atlas2-peoples-hint atlas2-layer-map">Which switch hides which mark: <b>Cities</b> hides the city and town discs, the capital squares and the rings of several places; <b>Places</b> hides sites, battles and buildings; <b>Physical</b> hides peaks (mountains, hills and capes). A ring keeps only the places whose switch is on, and goes when none is. A hidden mark is not drawn, not tappable and its name is gone. Countries, Provinces and Peoples are names and borders, not marks.</p>
            </fieldset>
            <fieldset class="atlas2-group atlas2-peoples"><legend>Peoples</legend>
              <label><input type="radio" name="atlas2-peoples" data-layer="peoples" value="off"> Off</label>
              <label><input type="radio" name="atlas2-peoples" data-layer="peoples" value="linked"> Peoples a card links</label>
              <label><input type="radio" name="atlas2-peoples" data-layer="peoples" value="all"> All with a dated source <span class="atlas2-peoples-hint">Adds nothing until more peoples are built: every one built so far is linked by a card.</span></label>
              <p class="atlas2-peoples-note" aria-live="polite"></p>
              <p class="atlas2-peoples-hint atlas2-ground-key">On historical maps, borders mark states and dotted shading marks peoples. Land is darker where neither is shown.</p>
            </fieldset>
            <p class="atlas2-layers-note" hidden></p>
          </div>
        </div>
        <div class="atlas2-sheet atlas2-intro" role="dialog" aria-labelledby="atlas2-intro-title" hidden>
          <div class="atlas2-sheet-head"><strong id="atlas2-intro-title">Your Personal Atlas</strong><button type="button" class="atlas2-sheet-close atlas2-intro-close" aria-label="Close">×</button></div>
          <p class="atlas2-about-p">The Atlas opens on your <b>Personal Atlas</b>, which fills in as you study: every place a geography or history card teaches is marked in colour once you have reviewed that card, and the Legend's <b>Undiscovered places</b> adds, in faint grey, the places you have still to discover. <b>Standard</b> is the plain globe.</p>
          <button type="button" class="atlas2-btn atlas2-intro-ok">Got it</button>
        </div>
        <div class="atlas2-help">
          <button type="button" class="atlas2-btn atlas2-about-btn" aria-expanded="false" aria-controls="atlas2-about" aria-label="About this map" title="About this map">?</button>
          <div class="atlas2-sheet atlas2-about" id="atlas2-about" role="dialog" aria-labelledby="atlas2-about-title" hidden>
            <div class="atlas2-sheet-head"><strong id="atlas2-about-title">About this map</strong><button type="button" class="atlas2-sheet-close atlas2-about-close" aria-label="Close">×</button></div>
            <p class="atlas2-about-p atlas2-about-use"><b>Folio’s Atlas.</b> Drag the globe, scroll or pinch to zoom, and tap any place for its card — a country’s story, a battle, a city, a people. The <b>year rail</b> along the bottom takes you back through the states the cards teach, as they stood. The switch at the top left — on a phone, under the menu button at the top right — chooses between the plain <b>Standard</b> map and <b>Personal</b>, your atlas: the places on the cards you have studied, and, with the Legend's <b>Undiscovered places</b> on, every other place any card is about in faint grey until you discover it; a place card lists its cards. Search (the magnifier on a phone) finds places, rivers, battles and states of any age. The same globe draws the maps on the cards and plays Find it.</p>
            <p class="atlas2-about-p">The present-day earth from open data: coastlines from OpenStreetMap, borders and places from Natural Earth, lakes from HydroLAKES, relief from ETOPO 2022 and Copernicus DEM, names checked against Wikidata. <a class="atlas2-about-credits" href="#credits">Sources and credits</a> lists every source with its licence.</p>
            <p class="atlas2-about-p"><b>Biomes</b> shows potential vegetation based on ecoregions, climate and elevation. The colours stay the same as you move through history. Choose <b>2021 land cover</b> in the present to see ESA satellite observations. Grey land outside the survey, including Antarctica, has no observations.</p>
            <p class="atlas2-about-p atlas2-about-history">The years before today draw <b>the states Folio’s cards teach</b> and some others of their time that no card covers yet — their borders from Cliopatria (Seshat), conflated onto today’s coast — not every state of the period: plain land in a past year is a state not drawn yet, or one the source does not draw. A year shows the borders as they stood on <b>31 December</b> of that year.</p>
            <p class="atlas2-about-p atlas2-about-caution">Every border and coastline here is a reconstruction from those sources, drawn at the resolution each allows and as it stood on the day it was retrieved; a border is a guide to where a boundary runs, not a judgement on where it lies.</p>
            <dl class="atlas2-keys-help" aria-label="Keyboard">
              <div><dt>Drag, arrow keys</dt><dd>turn the globe (Shift: faster)</dd></div>
              <div><dt>Scroll, pinch, + −</dt><dd>zoom; double-tap zooms in</dd></div>
              <div><dt>Home</dt><dd>the whole earth</dd></div>
              <div><dt>Tab</dt><dd>walk the names on the map; Enter opens one</dd></div>
              <div><dt>Esc</dt><dd>close the place, the legend or this</dd></div>
              <div><dt>R</dt><dd>relief on or off</dd></div>
              <div><dt>/</dt><dd>find a place</dd></div>
              <div><dt>[ ]</dt><dd>the previous or next change year of what is on screen</dd></div>
            </dl>
            <p class="atlas2-about-p atlas2-about-keys"><button type="button" class="atlas2-link" data-keysheet>Every keyboard shortcut</button></p>
            <label class="atlas2-about-perf"><input type="checkbox" class="atlas2-perf-switch"> Show frame statistics</label>
          </div>
        </div>
        <button type="button" class="atlas2-stack" hidden aria-live="polite"></button>
        <div class="atlas2-status" role="status" aria-live="polite"><span class="atlas2-bar"><i></i></span><span class="atlas2-note">Fetching the earth…</span></div>
        <div class="atlas2-caption" aria-live="polite"></div>
        <div class="atlas2-tour" role="group" aria-label="Playing your cards in order" hidden>
          <p class="atlas2-tour-text" aria-live="polite"><span class="atlas2-tour-year"></span><span class="atlas2-tour-title"></span><span class="atlas2-tour-n"></span></p>
          <div class="atlas2-tour-btns">
            <button type="button" class="atlas2-btn atlas2-tour-prev" aria-label="Previous card" title="Previous card">‹</button>
            <button type="button" class="atlas2-btn atlas2-tour-pause" aria-label="Pause" title="Pause">❚❚</button>
            <button type="button" class="atlas2-btn atlas2-tour-next" aria-label="Next card" title="Next card">›</button>
            <button type="button" class="atlas2-btn atlas2-tour-stop" aria-label="Stop playing" title="Stop">■</button>
          </div>
        </div>
        <div class="atlas2-announce vh" aria-live="polite" aria-atomic="true"></div>
        <p class="atlas2-mode" hidden></p>
        <aside class="atlas2-card" hidden aria-label="Place">
          <button type="button" class="atlas2-grip" aria-label="Expand or collapse the place card"><i></i></button>
          <div class="atlas2-card-head"><div class="atlas2-card-titles"><h2 class="atlas2-card-title" tabindex="-1"></h2><div class="atlas2-card-here" hidden role="group" aria-label="Also here"></div><div class="atlas2-pager" hidden role="group" aria-label="The places of this city"><ul class="atlas2-pager-list" hidden aria-label="Jump to a place"></ul><div class="atlas2-pager-row"><button type="button" class="atlas2-pager-prev" aria-label="Previous place">‹</button><span class="atlas2-pager-mid"><span class="atlas2-pager-name"></span><span class="atlas2-pager-n"></span></span><button type="button" class="atlas2-pager-next" aria-label="Next place">›</button></div></div></div><button type="button" class="atlas2-card-close" aria-label="Close">×</button></div>
          <div class="atlas2-card-body"></div>
        </aside>
        <div class="atlas2-keys vh" aria-label="Places named on the map"><ul></ul></div>
        <div class="atlas2-rail" role="group" aria-label="Year">
          <p class="atlas2-rail-note" hidden>No state taught by Folio’s cards is mapped for this year yet.</p>
          <div class="atlas2-rail-row">
            <div class="atlas2-rail-track"><div class="atlas2-rail-pin" role="slider" tabindex="0" aria-label="Year" aria-valuemin="${RAIL_FROM}" aria-valuemax="${TODAY}" aria-valuenow="${TODAY}" aria-valuetext="${TODAY}" aria-orientation="horizontal"></div><div class="atlas2-rail-mag" hidden aria-hidden="true"></div></div>
            <input class="atlas2-rail-year" type="text" inputmode="text" aria-label="Year — for example 500 BCE, 1066 or -44" autocomplete="off" spellcheck="false">
            <button type="button" class="atlas2-rail-btn atlas2-rail-play" aria-label="Play" aria-pressed="false" title="Play every year">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>
            </button>
            <button type="button" class="atlas2-rail-btn atlas2-rail-prev" aria-label="Jump back by the selected number of years" title="Jump back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
            <select class="atlas2-rail-speed" aria-label="Years per jump and per second of playback" title="Years per jump and per second of playback">${SPEEDS.map((v) => '<option value="' + v + '"' + (v === 25 ? ' selected' : '') + '>' + v + '/s</option>').join("")}</select>
            <button type="button" class="atlas2-rail-btn atlas2-rail-next" aria-label="Jump forward by the selected number of years" title="Jump forward"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
          </div>
        </div>
        <pre class="atlas2-perf" hidden aria-hidden="true"></pre>
      </div>`;
    const el = host.querySelector(".atlas2"), canvas = el.querySelector(".atlas2-canvas"), status = el.querySelector(".atlas2-status"), note = el.querySelector(".atlas2-note"), bar = el.querySelector(".atlas2-bar i"), caption = el.querySelector(".atlas2-caption"), perfEl = el.querySelector(".atlas2-perf");
    const sheet = el.querySelector(".atlas2-sheet"), layersBtn = el.querySelector(".atlas2-layers-btn"), layersNote = el.querySelector(".atlas2-layers-note");
    const labelCanvas = el.querySelector(".atlas2-labels"), lctx = labelCanvas.getContext("2d");
    const stackBtn = el.querySelector(".atlas2-stack"), cardEl = el.querySelector(".atlas2-card"), cardTitle = el.querySelector(".atlas2-card-title"), cardBody = el.querySelector(".atlas2-card-body"), keysUl = el.querySelector(".atlas2-keys ul");
    { const bk = el.querySelector(".atlas2-back"); if (bk && H.back) bk.addEventListener("click", () => H.back()); }   // Phase 4b: the way back to the card a window's tap or go button left
    const searchIn = el.querySelector(".atlas2-search-in"), resultsUl = el.querySelector(".atlas2-results");
    const railEl = el.querySelector(".atlas2-rail"), railTrack = el.querySelector(".atlas2-rail-track"), railPin = el.querySelector(".atlas2-rail-pin"), railMag = el.querySelector(".atlas2-rail-mag"), railYear = el.querySelector(".atlas2-rail-year"), railPlay = el.querySelector(".atlas2-rail-play"), railSpeed = el.querySelector(".atlas2-rail-speed"), railNote = el.querySelector(".atlas2-rail-note");
    const say = (t, frac) => { note.textContent = t; if (frac != null) { bar.style.width = Math.round(frac * 100) + "%"; bar.parentNode.hidden = false; } };
    const fail = (t) => { status.classList.add("atlas2-fail"); bar.parentNode.hidden = true; note.textContent = t; };

    /* THE RENDERER (Phase 1d): WebGL2 where the browser has it; else the still Canvas 2D view of atlas-canvas.js (LOD 0,
       redrawn on release, labels and picking working) with a sentence saying what is missing. FILE marks a page opened
       from a file (no fetch of a binary, no Worker, no tiles, no relief): the data comes from the `.js` twins and the
       worker's code runs on the main thread behind the same messages. */
    const narrow = compactWindows(), compact = !!opts.embed && narrow;
    // The full colour array is allocated on first use. A phone needs fewer
    // visible cells and should not reserve a desktop-sized array up front.
    const biomeLimit = compact ? 4 : narrow ? 6 : BIOME_CACHE;
    const fineLimit = compact ? 4 : narrow ? 8 : FINE_CACHE;
    const FILE = location.protocol === "file:";
    let STATIC2D = false;
    const R = (() => {
      const gl = root.AtlasGL ? root.AtlasGL.create(canvas, { biomeLimit, antialias: opts.antialias, onRestore: () => restoreAfterLoss() }) : null;
      if (gl) return gl;
      const c2 = root.AtlasCanvas ? root.AtlasCanvas.create(canvas, {}) : null;
      if (c2) STATIC2D = true;
      return c2;
    })();
    if (!R) { fail("This browser can draw neither WebGL2 nor a 2D canvas, which the Atlas needs."); return { dispose() {} }; }
    const modeEl = el.querySelector(".atlas2-mode");
    const modeSentences = [];
    if (STATIC2D) modeSentences.push("This browser has no WebGL2, so the Atlas shows a still globe at low detail: drag to turn it and it redraws when you let go; scroll or pinch to zoom. Relief, the coast at street zoom and the finer names need WebGL2.");
    if (FILE) modeSentences.push("Folio was opened from a file rather than a web server, so the coast at street zoom and the relief — which a browser will not fetch from a file — are left out; the globe, the rivers, the lakes and the names are all here.");
    if (modeSentences.length) { modeEl.hidden = false; modeEl.textContent = modeSentences.join(" "); }
    let palette, nightGame = false;
    function refreshPalette() {
      palette = readPalette();
      // The boards use the same grey for bare land and countries, including Find it's past years.
      if (nightGame) palette.land = [0.67, 0.69, 0.71];
      R.setPalette(palette);
      R.setRamp(buildRamp(nightGame ? palette.land : null));
    }
    refreshPalette();

    /* ---------- view and layers ---------- */
    /* PHASE 4 — THE EMBEDDED MODE (docs/atlas-v2-design.md §7 "Phase 4 — as built"; atlas/atlas-embed.js drives it). `opts.embed` mounts the very same controller as a HEADLESS HUB for the card windows
       and Find-it: it keeps the renderer, the worker, the tiles, the water and the history, and drops every thing a page owns — the reader's saved layers and year, the address bar, the gazetteer and
       the names, the label layout, the animation loop. The hub is never drawn to the screen; atlas-embed.js sets its size and view per window, asks for one frame (`plan` then the renderer) and copies
       the canvas into the window's own 2D canvas, so any number of windows share one WebGL context. */
    const EMBED = !!opts.embed;
    // Keep fewer off-screen tiles and old borders in the shared phone renderer.
    // The full Atlas and all currently visible tiles retain their original detail.
    const meshBudget = compact ? MESH_BYTES / 3 : MESH_BYTES;
    let embedHook = null;   // atlas-embed.js: told when a tile, a water level or the history has arrived (the hub has no frame loop of its own)
    const layers = EMBED ? Object.assign({}, DEFAULT_LAYERS, { countries: false, places: false, physical: false, cities: false, relief: false, graticule: false, rivers: false, lakes: false, peoples: "off", biomes: false }, opts.layers || {}) : loadLayers();
    const view = { history: null, lon: H.home && isFinite(H.home.lon) ? H.home.lon : 10, lat: H.home && isFinite(H.home.lat) ? H.home.lat : 20, zoom: 1, graticule: layers.graticule, level: 0, admin1: false, borders: layers.borders, kmpp: 24, tiles: [], parents: [], waterTiles: [], rivers: layers.rivers, lakes: layers.lakes, smoothRivers: false, landChanges: [], relief: { on: layers.relief, strength: layers.strength, fade: 1, tiles: [], detail: [], detailMix: 0, fine: [], fineMix: 0 }, biome: { on: false, tiles: [], dark: themeTokens().dark }, radius: 100, cx: 0, cy: 0, rot: new Float32Array(9) };
    let cssW = 0, cssH = 0, base = 100, dprNow = 1;
    /* ADAPTIVE DEGRADATION DURING A GESTURE (Phase 1d). The owner's gate holds every frame of a gesture to 100 ms, and on
       a slow GPU a full-screen frame does not fit it: on software GL the globe costs 100–130 ms at full resolution (fill
       bound: half the resolution halves it, measured p90 100 → 50 ms), and LOD 1 between 8 and 16 km/px — which a pinch
       out of the globe crosses twice — draws 130–180 k triangles over the whole earth and costs 130–280 ms whatever the
       resolution (geometry bound). So the view learns the GPU it is on, in two sticky stages for the session, each entered
       by SLOW_FRAMES frames of a live gesture (fingers down, a wheel in the last 200 ms, a coast, a fly) that took more than
       RES_DROP_MS — measured from the frame timestamps of the gesture itself, never from the pause before it:
         stage 1: while a gesture is live the GL canvas draws at half resolution (a quarter of the fill) and the first frame
                  after the gesture redraws at full — the "release frame" the gate measures apart; the label canvas keeps its
                  resolution, so the names stay sharp and what blurs for the length of the gesture is the coast;
         stage 2: a gesture also draws one level coarser than the view wants (never finer than the one it started at), as a
                  map app shows the coarser tiles under a pinch; the wanted level comes with the release frame.
       A GPU that draws the frame in 16.7 ms (the owner's phone) never reaches the threshold and never sees either. */
    /* PHASE 2a (task 0b of the brief): the stages RECOVER, IGNORE MAIN-THREAD STALLS, and read the GPU where it can be read.
         · a frame counts toward escalation only if no main-thread task over LONG_TASK_MS ran inside its interval: this thread
           brackets its own heavy work (a tile's or a level's upload, the relief compose, the label sprites — `bracket`) and
           the browser's long-task entries are observed too, so a collector's pause or a stall from outside the Atlas never
           teaches the view a slower GPU than it has. The decision is taken one frame late (a candidate waits in `pendingSlow`
           until the next frame), because a long-task entry is delivered after the task, possibly after the next frame began;
         · where EXT_disjoint_timer_query_webgl2 exists the GPU's own time per frame (atlas-gl.js `gpuMs`) is what is read
           against RES_DROP_MS; elsewhere the frame delta, as before;
         · recovery: the learnt stage is the ceiling, not the floor — a gesture starts one stage lower than the learnt stage
           when the last FAST_FRAMES gesture frames at the learnt stage ran under FAST_MS, and if that trial gesture itself runs
           FAST_FRAMES fast frames the learnt stage comes down to it; a slow frame in a trial sends the gesture back up.
         The overlay's first line prints the stage, the learnt stage, the escalations, the recoveries and the stalls ignored. */
    const RES_DROP_MS = 70, SLOW_FRAMES = 2, FAST_MS = 25, FAST_FRAMES = 20, LONG_TASK_MS = 20;
    let resScale = 1, lastWheelT = 0, wheelTimer = 0, stage = 0, learnt = 0, slowFrames = 0, gestureT = 0, lastFrameT = 0, wasLive = false, fastRun = 0, trialFast = 0, stageLocked = false;
    const longTasks = [];     // [start, end] of main-thread tasks over LONG_TASK_MS: this thread's own brackets and the browser's long-task entries
    const pendingSlow = [];   // gesture frames awaiting the long-task entries of their interval before they count
    const stageTrace = [];    // the last settled gesture frames: [interval ms, slow, fast, stalled, stage] — for the suites and the owner's console
    const frameSpans = [];    // the last frames' own CPU spans: a browser long-task entry that STARTS inside one is the frame's task (on software GL
                              // the draw blocks on the GPU process inside the rAF task, and every slow frame reads as a long task), not a stall
    function noteTask(t0, t1, observed) {
      if (t1 - t0 <= LONG_TASK_MS) return;
      if (observed && frameSpans.some((f) => t0 >= f[0] - 1 && t0 <= f[1] + 1)) { stats.frameTasks = (stats.frameTasks || 0) + 1; return; }
      longTasks.push([t0, t1]); if (longTasks.length > 64) longTasks.shift(); stats.longTasks++;
    }
    // run `fn` and record it as a long task if it was one (the brackets the brief asks for)
    function bracket(fn, name) { const t0 = performance.now(); try { return fn(); } finally { const t1 = performance.now(); noteTask(t0, t1); if (name) { const b = stats.taskMs || (stats.taskMs = {}); b[name] = (b[name] || 0) + (t1 - t0); } } }
    const timed = bracket;   // the same, named: the buckets show in statsNow().taskMs (what a slow frame spent its time on)
    let longObs = null;
    try { if (typeof PerformanceObserver === "function" && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("longtask")) { longObs = new PerformanceObserver((list) => { for (const e of list.getEntries()) noteTask(e.startTime, e.startTime + e.duration, true); }); longObs.observe({ entryTypes: ["longtask"] }); } } catch (e) { longObs = null; }
    const stalled = (t0, t1) => longTasks.some(([a, b]) => b > t0 && a < t1);
    const gestureLive = () => ptrs.size > 0 || coasting || !!flying || (performance.now() - lastWheelT < 200) || !!(time && time.dragging);   // a rail scrub is a gesture too: its frames re-rasterise every fill, and a slow GPU drops to half resolution for it as for a pan
    const lodBias = () => (stage >= 2 && !STATIC2D && gestureLive() ? 1 : 0);
    function setRes(sc) { if (sc === resScale) return; resScale = sc; R.resize(cssW, cssH, (window.devicePixelRatio || 1) * resScale); sizeLabelCanvas(); stats.resDrops = (stats.resDrops || 0) + (sc < 1 ? 1 : 0); invalidate(); }
    /* THE NAMES' CANVAS FOLLOWS THE GESTURE'S RESOLUTION (2026-10-17, the frame gate). At stage 1 a gesture draws the globe at half resolution; the
       names and marks were still rastered at full — a Full Atlas frame of 640 blits and a hundred names on a software rasteriser, which is what the
       compositor's commit paid for (the pinch's last 100–150 ms frames carried 1–2 ms of script). The label canvas now takes the same scale while
       the gesture is live (`resScale`), and its full size back with the release frame, as the globe does. The CSS size never changes. */
    function sizeLabelCanvas() { const k = labelRes(); const w = Math.round(cssW * k), h = Math.round(cssH * k); if (labelCanvas.width !== w || labelCanvas.height !== h) { labelCanvas.width = w; labelCanvas.height = h; } }
    const labelRes = () => dprNow * (resScale < 1 ? Math.max(0.5, resScale) : 1);
    function gestureEnded() { wasLive = false; if (resScale < 1 && !gestureLive()) setRes(1); if (stage >= 2 && !gestureLive()) invalidate(); }
    function applyStage(s) { stage = s; stats.stage = stage; stats.learnt = learnt; if (gestureLive()) setRes(stage >= 1 ? 0.5 : 1); invalidate(); }
    function escalate() { if (stageLocked || stage >= 2) return; slowFrames = 0; fastRun = 0; trialFast = 0; stats.escalations++; if (stage + 1 > learnt) learnt = stage + 1; applyStage(stage + 1); }
    // the frame loop's bookkeeping: `t` is the frame's timestamp. A frame is a candidate only when the previous frame belonged
    // to the same gesture (so the pause before a gesture is never a slow frame) and was less than a second ago
    function gestureFrame(t) {
      if (STATIC2D) return;
      const live = gestureLive();
      if (live && !wasLive) {
        gestureT = t; pendingSlow.length = 0; slowFrames = 0;
        if (!stageLocked) { if (learnt > 0 && fastRun >= FAST_FRAMES && stage === learnt) { trialFast = 0; fastRun = 0; applyStage(learnt - 1); } else if (stage !== learnt && trialFast < FAST_FRAMES) applyStage(learnt); }
        if (stage >= 1) setRes(0.5);
      } else if (live && lastFrameT >= gestureT && t - lastFrameT < 1000) {
        const g = R.gpuMs ? R.gpuMs() : null;   // the GPU's own time where the timer extension answers, else the frame delta
        const dt = g != null ? g : t - lastFrameT;
        pendingSlow.push({ a: lastFrameT, b: t, slow: dt > RES_DROP_MS, fast: dt < FAST_MS, gpu: g != null });
      }
      settleFrames(false);
      wasLive = live; lastFrameT = t;
    }
    // settle the candidates older than one frame (all of them when `all`)
    function settleFrames(all) {
      while (pendingSlow.length > (all ? 0 : 1)) {
        const c = pendingSlow.shift();
        // the frame's own cost for the recovery test: the GPU time where the timer answers, else the frame's main-thread span (a 60 Hz
        // loop or a throttled tab stretches the interval between frames to 33 ms however light the frame is); escalation keeps the interval
        if (!c.gpu) { const span = frameSpans.find((f) => f[0] >= c.b - 4 && f[0] <= c.b + 40); if (span) c.fast = span[1] - span[0] < FAST_MS; }
        const wasStalled = !c.injected && stalled(c.a, c.b); stageTrace.push([Math.round(c.b - c.a), c.slow ? 1 : 0, c.fast ? 1 : 0, wasStalled ? 1 : 0, stage]); if (stageTrace.length > 48) stageTrace.shift();
        if (wasStalled) { stats.stallsIgnored++; continue; }
        if (c.slow) { if (++slowFrames >= SLOW_FRAMES) escalate(); }
        else slowFrames = 0;
        if (c.fast) {
          if (stage === learnt) fastRun++;
          else if (++trialFast >= FAST_FRAMES && !stageLocked) { learnt = stage; stats.learnt = learnt; stats.recoveries++; fastRun = 0; trialFast = 0; }
        } else { fastRun = 0; if (stage !== learnt) trialFast = 0; }
      }
    }
    // the suites: a gesture made of injected frame costs (ms), run through the same bookkeeping as real frames — the start-of-gesture
    // stage choice, then every frame settled as if the GPU timer had answered with that cost — so the stage logic is tested the
    // same on a one-core runner and a workstation (the 2a review: "twenty fast frames" depended on the runner's real frames)
    function feedGesture(costs) {
      if (STATIC2D) return;
      const t0 = performance.now(); gestureT = t0; pendingSlow.length = 0; slowFrames = 0;
      if (!stageLocked) { if (learnt > 0 && fastRun >= FAST_FRAMES && stage === learnt) { trialFast = 0; fastRun = 0; applyStage(learnt - 1); } else if (stage !== learnt && trialFast < FAST_FRAMES) applyStage(learnt); }
      let t = t0; for (const dt of costs) { pendingSlow.push({ a: t, b: t + dt, slow: dt > RES_DROP_MS, fast: dt < FAST_MS, gpu: true, injected: true }); t += dt; }
      settleFrames(true); wasLive = false; lastFrameT = 0;
    }
    // the suites: pin the stage (and stop it learning) or let it learn again
    function forceStage(n, lock) { if (n == null) { stageLocked = false; return; } stageLocked = !!lock; learnt = Math.max(learnt, n); slowFrames = 0; fastRun = 0; trialFast = 0; applyStage(n); if (!lock) learnt = n; stats.learnt = learnt; }
    function layout() {
      const r = el.getBoundingClientRect();
      cssW = Math.max(1, Math.round(r.width)); cssH = Math.max(1, Math.round(r.height));
      el.style.setProperty("--atlas2-h", cssH + "px");   // the sheets' height bound (styles.css, Phase 1d)
      el.classList.toggle("atlas2-narrow", cssW < NARROW_PX);
      dprNow = Math.min(2, window.devicePixelRatio || 1);
      R.resize(cssW, cssH, (window.devicePixelRatio || 1) * resScale);
      sizeLabelCanvas();
      if (G.ready && Math.abs(labelScaleNow() - LS) > 0.001) { spriteGen++; spriteCache.clear(); measureMetrics(); }   // the viewport crossed the phone breakpoint: Medium is a different --fs there (labelScaleNow)
      base = Math.min(cssW, cssH) * 0.46;
      view.cx = cssW / 2; view.cy = cssH / 2;
      needs = true; needsGlobe = true;
      requestLayout("resize");
    }
    const zmax = () => Math.max(1, R_KM / (kmFloor() * base));
    // the cap is 150 m/px where tiles exist; without a tile index (an old core file) the finest resident level's 0.5 km
    const kmFloor = () => (STATIC2D ? 5 : tileIndex ? KM_PER_PX_FLOOR : 0.5);   // the still view stays at LOD 0 (5 km/px: the 10 km tolerance is two pixels)
    function kmPerPx() { return R_KM / (base * view.zoom); }
    function rotation() {
      const lo = view.lon * D2R, la = view.lat * D2R, cl = Math.cos(la), sl = Math.sin(la), co = Math.cos(lo), so = Math.sin(lo);
      const f = [cl * co, cl * so, sl];                  // forward: the centre, toward the viewer
      const u = [-sl * co, -sl * so, cl];                // up: north at the centre
      const r = [u[1] * f[2] - u[2] * f[1], u[2] * f[0] - u[0] * f[2], u[0] * f[1] - u[1] * f[0]];   // right = up × forward
      const m = view.rot;
      m[0] = r[0]; m[1] = r[1]; m[2] = r[2]; m[3] = u[0]; m[4] = u[1]; m[5] = u[2]; m[6] = f[0]; m[7] = f[1]; m[8] = f[2];
    }
    function unproject(px, py) {
      const dx = (px - view.cx) / view.radius, dy = -(py - view.cy) / view.radius, r2 = dx * dx + dy * dy;
      if (r2 > 1) return null;
      const z = Math.sqrt(1 - r2), m = view.rot;
      // world = Rᵀ · (dx, dy, z)
      const x = m[0] * dx + m[3] * dy + m[6] * z, y = m[1] * dx + m[4] * dy + m[7] * z, w = m[2] * dx + m[5] * dy + m[8] * z;
      return { lon: Math.atan2(y, x) * R2D, lat: Math.asin(Math.max(-1, Math.min(1, w))) * R2D };
    }
    function clampView() {
      view.zoom = Math.max(ZMIN, Math.min(zmax(), view.zoom));
      view.lat = Math.max(-88, Math.min(88, view.lat));
      view.lon = ((view.lon + 180) % 360 + 360) % 360 - 180;
    }
    function zoomAt(factor, px, py) {
      const before = (px != null) ? unproject(px, py) : null;
      view.zoom *= factor; clampView();
      view.radius = base * view.zoom; rotation();
      if (before) {
        const after = unproject(px, py);
        if (after) { view.lon += before.lon - after.lon; view.lat += before.lat - after.lat; clampView(); rotation(); }   // rotation(): the next unprojection before a frame has run must see this view (Phase 1d, the pinch audit)
      }
      invalidate();   // not a bare needs = true: a pinch reaches here with no frame scheduled, and set the zoom without a redraw until something else asked for one (Phase 1c)
    }
    function levelFor(k) { if (STATIC2D) return 0; let L = 0; while (L < LOD_KM_PER_PX.length && k < LOD_KM_PER_PX[L]) L++; return tileIndex ? L : Math.min(L, 2); }   // without a tile index (file://) the finest level is the finest resident one

    /* ---------- the viewport's lon/lat box, for every tile grid ---------- */
    function viewBox() {
      const pts = [[0, 0], [cssW / 2, 0], [cssW, 0], [cssW, cssH / 2], [cssW, cssH], [cssW / 2, cssH], [0, cssH], [0, cssH / 2], [cssW / 2, cssH / 2]].map(([x, y]) => unproject(x, y));
      if (pts.some((p) => !p)) return null;
      const c = pts[8];
      let lon0 = Infinity, lon1 = -Infinity, lat0 = Infinity, lat1 = -Infinity;
      for (const p of pts) { let d = p.lon - c.lon; if (d > 180) d -= 360; else if (d < -180) d += 360; lon0 = Math.min(lon0, d); lon1 = Math.max(lon1, d); lat0 = Math.min(lat0, p.lat); lat1 = Math.max(lat1, p.lat); }
      if (lat1 > 85 || lat0 < -85) { lon0 = -180; lon1 = 180; }   // near a pole every longitude shows
      return { c, lon0, lon1, lat0, lat1 };
    }
    // keys "x-y" of the cells of a cols×rows grid (south-up rows, 0 at −90°) the viewport touches, filtered by `present`
    function cellsFor(cols, rows, present, box) {
      if (!box) return [];
      const W = 360 / cols, Hh = 180 / rows;
      const keys = [];
      const x0 = Math.floor((box.c.lon + box.lon0 + 180) / W), x1 = Math.floor((box.c.lon + box.lon1 + 180) / W);
      const y0 = Math.max(0, Math.floor((box.lat0 + 90) / Hh)), y1 = Math.min(rows - 1, Math.floor((box.lat1 + 90) / Hh));
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) { const k = (((x % cols) + cols) % cols) + "-" + y; if (!present || present.has(k)) keys.push(k); }
      return keys;
    }

    /* ---------- a tile loader: fetch → worker → renderer, an LRU, a few fetches in flight ---------- */
    function TileLoader(spec) {   // spec = { url(key) → string, msgType, wanted() → Set of keys, cacheSize, onData(m) }
      const cache = new Map(), pending = new Map(), queue = [];
      let bytes = 0, fetched = 0, evicted = 0, errors = 0;
      const touch = (key) => { const t = cache.get(key); if (t) { cache.delete(key); cache.set(key, t); } };
      // A pinned tile (especially the world relief sheet) can be the oldest.
      // Evict the oldest *unused* tile instead. A view larger than the budget
      // may keep what it needs until the next pan.
      function trim(arriving) {
        if (cache.size <= spec.cacheSize) return;
        const visible = spec.wanted();
        for (const k of cache.keys()) {
          if (k === arriving || visible.has(k)) continue;
          cache.delete(k); spec.drop(k); evicted++;
          if (cache.size <= spec.cacheSize) break;
        }
      }
      function want(keys) {
        trim();
        for (const k of keys) { if (cache.has(k)) { touch(k); continue; } if (pending.has(k) || queue.includes(k)) continue; queue.push(k); }
        pump();
      }
      function pump() {
        while (!disposed && queue.length && pending.size < TILE_PARALLEL) {
          const key = queue.shift();
          if (!spec.wanted().has(key)) continue;   // the view moved on
          const ac = typeof AbortController === "function" ? new AbortController() : null;
          pending.set(key, ac);
          const tf = performance.now();
          spec.fetch(key, ac).then((payload) => { if (disposed) return; bytes += payload.bytes || 0; fetched++; if (spec.cost) spec.cost(key, { fetchMs: performance.now() - tf, bytes: payload.bytes || 0, at: performance.now() }); spec.toWorker(key, payload); })
            .catch((e) => { pending.delete(key); if (!disposed && !(e && e.name === "AbortError")) errors++; pump(); });
        }
      }
      function arrived(key, entry) {
        pending.delete(key);
        cache.set(key, entry);
        trim(key);   // some uploads follow arrived(), so never drop the incoming key here
        pump(); invalidate();
      }
      function failed(key) { pending.delete(key); errors++; pump(); }
      return { want, arrived, failed, cache, pending, get stats() { return { bytes, fetched, evicted, errors, pending: pending.size, resident: cache.size }; }, abortAll() { for (const ac of pending.values()) { try { if (ac) ac.abort(); } catch (e) {} } }, reset() { cache.clear(); } };
    }
    const fetchBin = (url, ac) => fetch(url, ac ? { signal: ac.signal } : undefined).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.arrayBuffer(); }).then((buffer) => ({ buffer, bytes: buffer.byteLength }));

    let tileIndex = null;             // from the core header: { "3": { cols, rows, present: Set }, "4": … }
    const landTiles = TileLoader({
      fetch: (key, ac) => { const [z, xy] = key.split(":"); return fetchBin(tileUrl + z + "/" + xy + ".bin", ac); },
      toWorker: (key, p) => postToWorker({ type: "tile", key, buffer: p.buffer }, [p.buffer]),
      wanted: () => new Set([...view.tiles, ...view.parents]), cacheSize: compact ? 24 : TILE_CACHE, drop: (k) => R.dropTile(k),
    });
    let waterIndex = null;            // from the water header: { cols, rows, present: Set }
    const waterTiles = TileLoader({
      fetch: (key, ac) => fetchBin(waterTileUrl + key.slice(2) + ".bin", ac),
      toWorker: (key, p) => postToWorker({ type: "water-tile", key, buffer: p.buffer }, [p.buffer]),
      wanted: () => new Set(view.waterTiles), cacheSize: compact ? 16 : WATER_TILE_CACHE, drop: (k) => R.dropWaterTile(k),
    });
    let reliefIndex = null;           // relief.json
    const reliefTiles = TileLoader({
      fetch: (key, ac) => fetchRelief(key, ac),
      toWorker: (key, p) => postToWorker({ type: "relief", key, w: p.w, h: p.h, hi: p.hi, lo: p.lo, sh: p.sh }, [p.hi, p.lo, p.sh]),
      wanted: () => new Set(["0", ...view.relief.tiles]), cacheSize: compact ? 3 : RELIEF_CACHE, drop: (k) => R.dropRelief(k),
      // the first-use cost of a relief patch (Phase 1d, the frame gate reports it ungated): fetch + decode, the
      // worker's compose, the main thread's upload — per key, in `stats.reliefCost`
      cost: (key, c) => { stats.reliefCost.push(Object.assign({ key }, c)); if (stats.reliefCost.length > 60) stats.reliefCost.shift(); },
    });
    // the three greyscale planes of one relief tile, decoded exactly (no colour management, no premultiplication)
    function fetchRelief(key, ac) {
      const lv = key === "0" ? reliefIndex.levels.find((l) => l.level === 0) : reliefIndex.levels.find((l) => l.level === Number(key.split(":")[0]));
      const t = key === "0" ? lv.tiles[0] : lv.tiles.find((x) => x.x + "-" + x.y === key.split(":")[1]);
      const one = (plane) => fetch(reliefUrl + t.base + "." + plane + ".png", ac ? { signal: ac.signal } : undefined).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.blob(); }).then((blob) => createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" }));
      return Promise.all([one("hi"), one("lo"), one("sh")]).then(([hi, lo, sh]) => ({ hi, lo, sh, w: hi.width, h: hi.height, bytes: t.total || 0 }));
    }
    // the relief's detail tiles (2026-10-25): one grey JPEG each, decoded off the main thread by createImageBitmap and uploaded as it is
    let detailIndex = null;           // { cols, rows, deg, present: Set } from detail.json
    const detailTiles = TileLoader({
      fetch: (key, ac) => fetch(reliefDetailUrl + key.slice(2) + ".jpg", ac ? { signal: ac.signal } : undefined).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.blob(); })
        .then((blob) => createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" }).then((bitmap) => ({ bitmap, bytes: blob.size }))),
      toWorker: (key, p) => {   // no worker: the bitmap goes to the GPU as it is
        const [x, y] = key.slice(2).split("-").map(Number), d = detailIndex.deg;
        const tile = { lon0: -180 + x * d, lon1: -180 + (x + 1) * d, lat0: -90 + y * d, lat1: -90 + (y + 1) * d };
        bracket(() => R.setReliefDetail(key, { w: p.bitmap.width, h: p.bitmap.height, bitmap: p.bitmap, tile }), "reliefDetail");
        detailTiles.arrived(key, { tile });
      },
      wanted: () => new Set(view.relief.detail), cacheSize: compact ? 12 : RELIEF_DETAIL_CACHE, drop: (k) => R.dropReliefDetail(k),
    });
    // A single upload per animation frame across the two large image layers. Wait
    // for a free slot before uploading, including during a rapid pan or a restore.
    const uploads = [];
    function uploadNext() {
      const job = uploads.shift();
      if (job) job();
      if (uploads.length) requestAnimationFrame(uploadNext);
    }
    async function readImage(url, signal) {
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const blob = await res.blob();
      return createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    }
    function imageTiles(limit, size, load, put, drop) {
      const cache = new Map(), pending = new Map(), failed = new Set();
      let wanted = [];
      function want(keys) {
        for (const k of failed) if (!keys.includes(k)) failed.delete(k);
        wanted = keys;
        for (const [k, ac] of pending) if (!keys.includes(k)) ac.abort();
        for (const k of keys) {
          if (cache.has(k)) { cache.delete(k); cache.set(k, true); continue; }
          if (pending.size >= 2 || pending.has(k) || failed.has(k)) continue;
          const ac = new AbortController();
          pending.set(k, ac);
          load(k, ac.signal).then((bitmap) => {
            if (disposed || ac.signal.aborted) { bitmap.close(); return; }
            return new Promise((resolve, reject) => {
              if (!uploads.length) requestAnimationFrame(uploadNext);
              uploads.push(() => {
                try {
                  if (!disposed && !ac.signal.aborted && wanted.includes(k)) {
                    if (bitmap.width !== size || bitmap.height !== size) throw new Error("Unexpected atlas tile dimensions");
                    if (cache.size >= limit) {
                      const victim = Array.from(cache.keys()).find((v) => !wanted.includes(v));
                      drop(victim); cache.delete(victim);
                    }
                    put(k, bitmap); cache.set(k, true);
                  }
                  resolve();
                } catch (e) { reject(e); }
                finally { bitmap.close(); }
              });
            });
          }).catch(() => { if (!ac.signal.aborted) failed.add(k); }).finally(() => {
            if (pending.get(k) === ac) { pending.delete(k); invalidate(); }
          });
        }
      }
      function reset() {
        for (const ac of pending.values()) ac.abort();
        pending.clear(); cache.clear(); failed.clear(); wanted = [];
      }
      return { want, reset, ready: (k) => cache.has(k), settled: () => wanted.every((k) => cache.has(k) || failed.has(k)) };
    }
    let fineIndex = null;
    const fineTiles = imageTiles(fineLimit, 1200, (key, signal) => readImage(fineUrl + key.slice(2) + ".jpg", signal),
      (key, bitmap) => bracket(() => R.setReliefFine(key, bitmap), "reliefFine"), (key) => R.dropReliefFine(key));

    const canTint = !STATIC2D && !FILE && !!R.setBiomeB0 && typeof createImageBitmap === "function";
    let biomeIndex = null, biomeStarted = false, indexFailed = false, sheetFailed = false, sheetRequest = null;
    // Nearby cells share a small immutable pack. Keep four compressed packs and
    // decode only the visible cells. Cancelling one cell must not abort its neighbours.
    const tintPacks = new Map();
    async function readTint(key, signal) {
      const [grid, xy] = key.split("/"), [pack, start, end] = biomeIndex[grid].get(xy);
      if (!tintPacks.has(pack)) {
        if (tintPacks.size >= 4) tintPacks.delete(tintPacks.keys().next().value);
        tintPacks.set(pack, fetch(biomeUrl + pack + ".pack").then((res) => {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.blob();
        }).catch((e) => { tintPacks.delete(pack); throw e; }));
      }
      const blob = await tintPacks.get(pack);
      if (signal.aborted) throw new DOMException("View changed", "AbortError");
      return createImageBitmap(blob.slice(start, end, "image/webp"), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    }
    const biomeTiles = imageTiles(biomeLimit, 960, readTint, (key, bitmap) => {
      const [grid, xy] = key.split("/"), [x, y] = xy.split("-").map(Number);
      bracket(() => R.setBiomeTile(key, { bitmap, x, y: y + TINT_GRIDS[grid].offset }), "biomeTile");
    }, (key) => R.dropBiomeTile(key));
    function loadBiomeB0(observed) {
      // Share a single GPU sheet. A late observation must never appear in a past year.
      if (sheetRequest) sheetRequest.abort();
      const request = sheetRequest = new AbortController();
      view.biome.observed = observed;
      sheetFailed = false;
      readImage(biomeUrl + (observed ? "observed.webp" : "world.webp"), request.signal).then((bitmap) => {
        try {
          if (!disposed && !request.signal.aborted) {
            bracket(() => R.setBiomeB0({ bitmap, observed, w: bitmap.width, h: bitmap.height }), "biomeB0");
          }
        } finally { bitmap.close(); }
        invalidate();
      }).catch(() => { if (!request.signal.aborted) { sheetFailed = true; invalidate(); } });
    }
    function startBiome() {
      biomeStarted = true;
      // Changing era replaces the overview. A missing tile index must still
      // allow either overview to finish loading and the map to settle.
      fetch(biomeUrl + "vegetation.json").then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); }).then((idx) => {
        if (disposed) return;
        biomeIndex = Object.fromEntries(Object.keys(TINT_GRIDS).map((name) => [name, new Map(Object.entries(idx[name]))]));
        invalidate();
      }).catch(() => { indexFailed = true; invalidate(); });
    }
    function planTint(k, box, bias) {
      const b = view.biome, modern = !!(layers.cover && time.present);
      b.on = !!(layers.biomes || modern) && !bias && canTint;
      if (b.on && !biomeStarted && topologyIn) startBiome();
      if (b.on && biomeStarted && b.observed !== modern) loadBiomeB0(modern);
      b.tiles = []; b.grid = b.offset = 0;
      let note = time.present ? "" : "(present only)";
      if (modern && (view.lat < -60 || view.lat >= 84)) note = "(no data here)";
      if (modern && indexFailed && k < 4 && !note) note = "(overview only)";
      if (modern && (!canTint || sheetFailed)) note = "(unavailable)";
      if (b.on && biomeIndex && k < 4) {
        const bounds = box || viewBox();
        for (const name of modern ? ["cover", "survey"] : ["local", "regional"]) {
          const close = name === "cover" || name === "local";
          if (close && k >= 1) continue;
          const { deg, offset } = TINT_GRIDS[name];
          const keys = cellsFor(360 / deg, 180 / deg, biomeIndex[name], bounds);
          if (!keys.length) continue;
          if (keys.length > biomeLimit) {
            if (close) continue;
            // Keep the most visible cells at wide aspect ratios and high latitudes.
            // Distance is measured on the local tangent plane, across the date line.
            const scale = Math.cos(bounds.c.lat * Math.PI / 180);
            const distance = (key) => {
              const [x, y] = key.split("-").map(Number);
              const lon = (x + .5) * deg - 180, lat = (y + .5) * deg - 90;
              const dx = ((lon - bounds.c.lon + 540) % 360 - 180) * scale;
              return dx * dx + (lat - bounds.c.lat) ** 2;
            };
            keys.sort((a, b) => distance(a) - distance(b));
            keys.length = biomeLimit;
          }
          b.tiles = keys.map((key) => name + "/" + key);
          b.grid = deg; b.offset = offset; break;
        }
      }
      biomeTiles.want(b.tiles);
      if (!EMBED && !bias) {
        const text = !time.present || layers.cover ? note : "";
        const coverage = !layers.relief || k >= FINE_START || !fineIndex ? "" :
          view.relief.fine.length && view.relief.fine.every(fineTiles.ready) ?
            (view.relief.fine.length === view.relief.detail.length ? "(7.5″)" : "(7.5″ in parts)") : "(15″ or coarser)";
        if (fineNote.textContent !== coverage) fineNote.textContent = coverage;
        if (coverNote.textContent !== text) coverNote.textContent = text;
      }
    }
    function reliefTileOf(key) { const lv = reliefIndex.levels.find((l) => l.level === Number(key.split(":")[0])); const [x, y] = key.split(":")[1].split("-").map(Number); const cols = lv.cols, rows = lv.rows; return { lon0: -180 + 360 * x / cols, lon1: -180 + 360 * (x + 1) / cols, lat0: 90 - 180 * (y + 1) / rows, lat1: 90 - 180 * y / rows }; }
    // relief tiles are indexed north-down (row 0 at 90° N) in relief.json; the grid helper counts rows from the south
    function reliefKeysFor(level) {
      const lv = reliefIndex && reliefIndex.levels.find((l) => l.level === level); if (!lv || !lv.tile) return [];
      return cellsFor(lv.cols, lv.rows, null, viewBox()).map((k) => { const [x, y] = k.split("-").map(Number); return level + ":" + x + "-" + (lv.rows - 1 - y); });
    }

    /* ---------- frame loop ---------- */
    const stats = { frames: [], draw: [], uploads: {}, worker: null, escalations: 0, recoveries: 0, stallsIgnored: 0, longTasks: 0, stage: 0, learnt: 0, fetchMs: 0, firstPaintMs: 0, ready: false, level: 0, tiles: [], tileErrors: 0, water: null, waterFetchMs: 0, relief: null, reliefCost: [], labelLayout: [], labelSprite: [], labelDraw: [], markDraw: [], gazetteer: null };
    const perfInHash = /[?&#/]perf\b/.test(location.hash || "");
    let needs = true, needsGlobe = true, globeDrawn = false, raf = 0, lastT = 0, disposed = false, perfOn = perfInHash || (() => { try { return localStorage.getItem(PERF_KEY) === "1"; } catch (e) { return false; } })(), stillAt = null, stillOwed = false;
    const t0 = performance.now();
    let lastPerfText = 0, lastTraceT = 0;
    function frame(t) {
      raf = 0;
      if (disposed) return;
      if (EMBED) { if (embedHook) embedHook(); return; }   // the hub draws on request (atlas-embed.js), never on its own
      if (!el.isConnected) { dispose(); return; }
      if (lastT) { const dt = t - lastT; stats.frames.push(dt); if (stats.frames.length > 600) stats.frames.shift(); }
      if (perfOn && lastTraceT && t - lastTraceT < 1000) { (stats.frameTrace || (stats.frameTrace = [])).push([Math.round(t - lastTraceT), Object.assign({ histTri: R.rawStats.historyTriangles, meshes: R.rawStats.historyMeshes, resident: time.resident ? time.resident.size : 0 }, stats.taskMs ? Object.fromEntries(Object.entries(stats.taskMs).map(([k, v]) => [k, Math.round(v * 10) / 10])) : {})]); if (stats.frameTrace.length > 400) stats.frameTrace.shift(); }   // the suites and the console: what each frame spent its time on
      lastT = t; lastTraceT = t;
      const fs0 = performance.now();
      gestureFrame(t);
      if (time.fade && !STATIC2D) { timed(() => fadeStep(t), "fade"); needs = true; needsGlobe = true; }
      if (time.playing) { timed(() => playStep(t), "play"); }
      if (needs) {
        needs = false;
        timed(plan, "plan");
        const globe = needsGlobe; needsGlobe = false;
        if (STATIC2D && !globe && stillAt) {
          // names only: the globe on screen is already the true one
        } else if (!STATIC2D && !globe && globeDrawn) {
          /* names only on WebGL too (2026-10-16, the frame gate's release frames): a layout landing after a drag asks for a repaint of the NAMES
             (invalidateLabels), and the frame used to redraw the whole globe with them. A canvas drawn into again is presented again, and on a
             software compositor that is a synchronous read-back of the whole canvas inside the commit (measured: GLES2::ReadPixels, 82-93 ms of a
             93 ms frame) — the second of the two 100 ms frames after every drag. The WebGL canvas keeps showing its last frame while nothing
             draws into it; everything that changes the globe (a view, a year, a level, a resize, a lost context) calls invalidate(), which sets needsGlobe. */
        } else if (STATIC2D && (dragging || coasting) && stillAt) {
          // the still view during a drag, or a press that has not travelled yet (2026-12-22: a study change under the finger cost the drag a full frame of
          // seconds): the last frame blitted by the pointer's travel; the true frame comes on release (`stillOwed`)
          stillOwed = true;
          const k = R2D / view.radius; let dl = view.lon - stillAt.lon; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
          R.shift(-dl / k, (view.lat - stillAt.lat) / k);
        } else { timed(() => R.render(view), "render"); globeDrawn = true; if (STATIC2D) { stillAt = { lon: view.lon, lat: view.lat }; stillOwed = false; } }
        if (globe) { stats.draw.push(R.rawStats.lastMs); if (stats.draw.length > 600) stats.draw.shift(); }
        timed(drawLabels, "labelsDraw");
        if (!stats.firstPaintMs && R.levelLoaded(0)) { stats.firstPaintMs = Math.round(performance.now() - t0); if (!EMBED && H.firstDraw) { try { H.firstDraw(); } catch (e) { /* the host may not care */ } } }   // the coarse globe is on screen: the host may start its idle warm-ups now (app.js whenIdleAfterGlobe)
        if (perfOn && t - lastPerfText > 200) { lastPerfText = t; timed(perfText, "perfText"); }   // five times a second: the overlay is a DOM text block, and its relayout every frame cost more than the frame on a software rasteriser
      }
      frameSpans.push([fs0, performance.now()]); if (frameSpans.length > 8) frameSpans.shift();
      if (coasting) { coast(); }
      if (flying) { fly(t); }
      if (needs || coasting || flying || time.fade || time.playing) raf = requestAnimationFrame(frame); else lastT = 0;
    }
    // the view's derived state: level, admin-1 visibility, the tiles it wants (requested at once), the water and
    // relief it wants. Run by every frame and by setView, so `tilesSettled()` right after a setView already asks
    // about the NEW tiles
    let onScreenKey = "";
    /* THE MESHES OF A VIEW AT REST (2026-12-17; the owner: "the load bar still appears incomplete towards the end … until the globe is moved or zoomed"). `historySettled` waits for
       every on-screen face at the RESTING level, but the faces were asked for only when the view's key, the on-screen set or the level changed (`reqLevel`). Seen: hs-001 then
       gr-235 in one study session — the same five faces on screen, resident at level 1, the view at level 2 and nothing asking for level 2 — so `historyOK()` stayed false and the
       window's loading bar sat at 90 % until a pan. Now every plan at rest asks for any on-screen face neither resident nor on its way at that level; `restAsked` lets this net ask
       each key once until it lands or is evicted (a face the worker answers with no mesh is not asked again every frame). */
    function restMeshes() {
      if (!time.hist || !time.hist.ready || gestureLive()) return;
      const lv = Math.min(2, view.level); if (histLevelNow() !== lv) return;
      const ra = time.restAsked || (time.restAsked = new Set());
      const need = (time.onScreenAlive || []).concat(time.pOnScreen || []).map((a) => a.face).filter((fi) => { const key = fi + ":" + lv; return !time.resident.has(key) && !time.wanted.has(key) && !ra.has(key); });
      if (!need.length) return;
      for (const fi of need) ra.add(fi + ":" + lv);
      wantMeshes(need, true);
    }
    function refreshOnScreen() {   // the change years ([ and ]) and the "no states" note follow the VIEW as well as the year
      if (!time.hist || !time.hist.ready || !time.faceCap) return;
      // keyed by the view and the ALIVE SET, not the year: the change years are a scan of every step on screen, and redoing it on every
      // year of a scrub cost a third of the frame when they were drawn as DOM ticks (measured: 100 ms pointer frames against 67 ms)
      const k = view.lon.toFixed(2) + "," + view.lat.toFixed(2) + "," + view.zoom.toFixed(3) + "," + (time.aliveKey || "") + "," + (time.present ? 1 : 0) + "," + cssW + "x" + cssH;
      if (k === onScreenKey) { restMeshes(); return; } onScreenKey = k;
      time.changeYears = changeYearsOnScreen();   // read by [ and ] (stepChange) and the tests; no longer drawn (decision c, 2026-10-18)
      // the alive faces now on screen (a pan since the last year change): their meshes, their arcs, the draw list
      if ((time.alive.length || time.palive.length) && time.onScreenKey !== (time.aliveKey || "") + "@" + k) {
        const va = viewAngleNow(); const now = time.alive.filter((a) => faceOnScreen(a.face, va)); const nowP = time.palive.filter((a) => faceOnScreen(a.face, va)); const nowKey = now.map((a) => a.face).join(",") + "|" + nowP.map((a) => a.face).join(",");
        if (nowKey !== (time.onScreenAlive || []).map((a) => a.face).join(",") + "|" + (time.pOnScreen || []).map((a) => a.face).join(",")) {
          time.onScreenAlive = now; time.pOnScreen = nowP;
          time.aliveArcs = arcFlags(now);
          time.prevArcs = time.aliveArcs;
          wantMeshes(now.map((a) => a.face).concat(nowP.map((a) => a.face)), true);
          if (time.view) { time.view.faces = now.map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: hatchOf(a.ent), tint: warRoleOf(a.ent), bare: isBare(a.ent) })).concat(time.fade ? time.view.faces.filter((f) => !time.aliveSet.has(f.face)) : []); time.view.pfaces = presenceDraw(time.fade ? time.fade.fromP : null, time.fade ? Math.min(1, (performance.now() - time.fade.t0) / FADE_MS) : 1); }
          uploadStyle(); invalidate();
        }
        time.onScreenKey = (time.aliveKey || "") + "@" + k;
      }
      /* the view's level changed with the same faces on screen (a zoom between two resident levels, or a year set at one zoom and a view set at another):
         the meshes of the new level were never asked for and `historySettled` waited for them for ever — found by the 2c perf views, where the year
         is set first and the view second. Asked for here, at the resting level only (never mid-gesture: a gesture draws one level coarser by design) */
      restMeshes();
      railNote.hidden = time.present || time.onScreen.length > 0;
      if (!railNote.hidden) railNote.textContent = (time.hist.header.history && time.hist.header.history.slice ? "This copy carries the pilot slice of the past only (the Mediterranean and Near East, 550 BCE to 650 CE); open the Atlas over http for every state. " : "") + "No state taught by Folio’s cards is mapped for this year yet.";   // the layer shows the states the cards teach, not every state of the period (2b)
    }
    function plan() {
      clampView();
      view.radius = base * view.zoom; rotation();
      const k = kmPerPx();
      view.kmpp = k;
      // a finer level is not taken up while two fingers are down: a pinch from the globe crosses into LOD 1 at 16 km/px
      // and every frame of it would draw four times the primitives at full-screen fill — the finer level comes on release,
      // as a map app's tiles do (a coarser level is taken at once: it is the cheaper one); at stage 2 of the adaptive
      // degradation above, a live gesture draws one level coarser than the view wants
      const bias = lodBias(), wanted = Math.max(0, levelFor(k) - bias), level = (ptrs.size >= 2 && wanted > view.level) ? view.level : wanted;
      // a level the bias chose is the gesture's, not the labels': nothing is added or dropped while the globe moves (§2.9),
      // and the wanted level's layout comes with the release frame, when the bias lifts
      if (level !== view.level) { view.level = level; if (!bias) requestLayout("level"); }
      view.admin1Box = EMBED && layers.admin1Box ? layers.admin1Box : null;   // a window's admin-1 box (atlas-embed.js): its lines only, in any year
      view.admin1 = layers.provinces && k < (EMBED && layers.admin1Max ? layers.admin1Max : ADMIN1_KM_PER_PX) && (time.present || !!view.admin1Box);   // a card window shows a state's neighbours at its opening zoom (atlas-embed.js sets admin1Max)
      if (!EMBED && view.admin1 && !adm1.started && overAdmin1File()) ensureAdmin1();   // step 3: the page's Provinces lines over a country of admin1.bin fetch it (once)
      view.admin1Layer = view.admin1Box ? null : adm1Draw(k);   // the lazy admin-1 slot (none under a window's admin-1 box: its lines are the box's alone) (docs/atlas-v2-admin1-layer.md §3.2): null until a window, the Provinces lines or the Personal Atlas ask for it
      view.history = time.view; view.historyLevel = histLevelNow();
      if (view.history) {
        view.history.strokePx = view.level >= 3 ? (LOD_M_RESIDENT[2] / 1000) / k * 2 : 0;
        // Historical card and glossary windows follow the map. Games leave the ground undimmed.
        const dim = !STATIC2D && !time.present && time.hist && time.hist.ready && (!EMBED || time.spot.dim);
        const mapDim = histDark ? HIST_DIM_MAP.dark : HIST_DIM_MAP.light;
        view.history.dim = !dim ? 0 : (!EMBED && personalOnly() ? HIST_DIM : mapDim);
      }
      view.landDim = !EMBED && time.present && ppKey ? HIST_DIM : 0;   // the Personal Atlas's present day: the countries the reader has not met, darker (refreshPersonalPresent)   // the coast stroke at the tile zooms: the resident level's tolerance, both sides; the empty-land darkening in a past year, the Atlas page only (atlas-gl.js drawHistoryDim)
      view.borders = layers.borders;
      const box = view.level >= 3 || (view.relief.on && k < RELIEF_L1_KM_PER_PX) ? viewBox() : null;
      if (view.level >= 3 && tileIndex) {
        const idx = tileIndex[view.level];
        view.tiles = idx ? cellsFor(idx.cols, idx.rows, idx.present, box).map((x) => view.level + ":" + x) : [];
        view.parents = view.level === 4 && tileIndex[3] ? cellsFor(tileIndex[3].cols, tileIndex[3].rows, tileIndex[3].present, box).map((x) => "3:" + x) : [];
        landTiles.want(view.tiles);
        if (view.level === 4) landTiles.want(view.parents);
      } else { view.tiles = []; view.parents = []; }
      // water: fetched the first time rivers or lakes are on; tiles for the lakes past 1 km/px
      if ((view.rivers || view.lakes) && !waterStarted && topologyIn) startWater();   // after the land has arrived (topologyIn): the water file (4.3 MB) must not share a slow link with the 3 MB the first globe is waiting for
      view.rivers = layers.rivers;   // at every zoom down to the cap (2026-10-17, decision a; the smoothed level-2 list is the finest the data has — it was switched off below 0.35 km/px)
      view.lakes = layers.lakes;
      // the dated land-change layer (2026-10-18): fetched with the land, the rows alive in the year drawn whatever the lakes switch says
      if (!lcStarted && topologyIn) startLandChanges();
      view.landChanges = landChangesAlive(time.year);
      view.smoothRivers = view.level >= 3;
      if (view.lakes && view.level >= 3 && waterIndex) { view.waterTiles = cellsFor(waterIndex.cols, waterIndex.rows, waterIndex.present, box).map((x) => "w:" + x); waterTiles.want(view.waterTiles); }
      else view.waterTiles = [];
      // relief: L0 once on; L1 patches for the view; never faded out — the finest level is drawn down to the cap (2026-10-17, decision a)
      // at stage 2 of the adaptive degradation a live gesture draws no relief either (the hillshade is two full-disc passes on a
      // software GPU); it returns with the release frame, as the finer level does
      view.relief.on = layers.relief && !bias; view.relief.strength = layers.strength;
      if (layers.relief && !reliefStarted) startRelief();
      view.relief.fade = 1;
      if (layers.relief && reliefIndex && k < RELIEF_L1_KM_PER_PX && RELIEF_MAX_LEVEL >= 1) { view.relief.tiles = reliefKeysFor(1); reliefTiles.want(view.relief.tiles); }
      else view.relief.tiles = [];
      // the 15″ hillshade below RELIEF_DETAIL_KM_PER_PX, for the land tiles the view touches, while they are few enough
      view.relief.detail = []; view.relief.detailMix = 0;
      if (layers.relief && detailIndex && k < RELIEF_DETAIL_KM_PER_PX) {
        const keys = cellsFor(detailIndex.cols, detailIndex.rows, detailIndex.present, box || viewBox());
        if (keys.length <= RELIEF_DETAIL_MAX) {
          view.relief.detail = keys.map((x) => "d:" + x); detailTiles.want(view.relief.detail);
          view.relief.detailMix = Math.max(0, Math.min(1, (RELIEF_DETAIL_KM_PER_PX - k) / (RELIEF_DETAIL_KM_PER_PX - RELIEF_DETAIL_FULL_KM_PER_PX)));
        }
      }
      // Finer hillshade only after the underlying detail has arrived. A missing
      // fine tile leaves the 15″ pass intact, including while offline.
      view.relief.fine = []; view.relief.fineMix = 0;
      if (!bias && fineIndex && k < FINE_START && view.relief.detail.length <= fineLimit) {
        view.relief.fine = view.relief.detail.filter((key) => fineIndex.has(key.slice(2)) && R.reliefDetailLoaded(key));
        view.relief.fineMix = Math.min(1, (FINE_START - k) / (FINE_START - FINE_FULL));
      }
      fineTiles.want(view.relief.fine);
      planTint(k, box, bias);
      stats.level = view.level;
      refreshOnScreen();   // with the rotation and the level of THIS view (the change years, [ ] and the "no states" note follow the view)
    }
    function invalidate() { needs = true; needsGlobe = true; if (!raf && !disposed) raf = requestAnimationFrame(frame); }
    /* a redraw of the NAMES alone (a layout arrived, the study layer changed what is marked): the labels have their own canvas, so the
       still view (Canvas 2D, a full frame of seconds on a software renderer) keeps the globe it has and repaints only them — Phase 3c: the
       study layer's last slice landed during the frame gate's drag and its layout cost the drag a full frame */
    function invalidateLabels() { needs = true; if (!raf && !disposed) raf = requestAnimationFrame(frame); }
    function perfText() {
      const f = stats.frames.slice(-120).sort((a, b) => a - b), n = f.length;
      const mean = n ? f.reduce((a, b) => a + b, 0) / n : 0, p95 = n ? f[Math.min(n - 1, Math.floor(0.95 * n))] : 0, max = n ? f[n - 1] : 0;
      const s = R.stats(), lt = landTiles.stats, wt = waterTiles.stats, rt = reliefTiles.stats;
      perfEl.textContent = `gesture stage ${stage} (learnt ${learnt}${stageLocked ? ", locked" : ""})  escalations ${stats.escalations}  recoveries ${stats.recoveries}  stalls ignored ${stats.stallsIgnored}  heap ${heapMB() == null ? "n/a" : heapMB() + " MB"}${R.gpuMs && R.gpuMs() != null ? "  gpu " + R.gpuMs().toFixed(1) + " ms" : ""}\n` +
        `frame ms (last ${n}): mean ${mean.toFixed(1)}  p95 ${p95.toFixed(1)}  max ${max.toFixed(1)}\n` +
        `draw ${s.lastMs.toFixed(2)} ms  ${s.triangles} tri  ${s.segments} seg  ${s.draws} calls\n` +
        `water: ${s.riverSegments} river seg${view.smoothRivers ? " (smoothed)" : ""}  ${s.lakeSegments} lake seg  ${s.lakeTriangles} lake tri  level ${s.waterLevel}  tiles ${s.waterTilesDrawn}/${view.waterTiles.length} (${wt.resident} resident)\n` +
        `relief: ${view.relief.on ? "on" : "off"} strength ${view.relief.strength.toFixed(2)} fade ${view.relief.fade.toFixed(2)}  patches ${s.reliefPatches}/${view.relief.tiles.length} (${s.reliefResident} resident, ${(rt.bytes / 1048576).toFixed(1)} MB fetched)  detail ${s.reliefDetail}/${view.relief.detail.length} mix ${view.relief.detailMix.toFixed(2)} (${s.reliefDetailResident} resident, ${(detailTiles.stats.bytes / 1048576).toFixed(1)} MB fetched)\n` +
        `LOD ${s.level} (core ${s.coreLevel})  ${kmPerPx().toFixed(3)} km/px  zoom ${view.zoom.toFixed(2)}  gesture stage ${stage}${resScale < 1 ? " half-res" : ""}${lodBias() ? " coarser" : ""}\n` +
        `tiles: ${s.tilesDrawn} drawn, ${s.parentsDrawn} parents, ${view.tiles.length} wanted, ${lt.pending} pending, ${lt.resident} resident, ${lt.fetched} fetched (${(lt.bytes / 1024).toFixed(0)} KB), ${lt.evicted} evicted\n` +
        `lakes culled: ${s.lakeCulled} tri  ${s.lakeSegCulled} seg (under ${2} px²)\n` +
        `labels: ${L.placed.length} placed of ${L.candidates} (${layers.density}${PHONE ? ", phone" : ""})  layout ${L.lastLayoutMs.toFixed(1)} ms (p95 ${pct95(stats.labelLayout).toFixed(1)})  sprites ${(L.lastSpriteMs || 0).toFixed(1)} ms (p95 ${pct95(stats.labelSprite).toFixed(1)})  draw ${L.lastDrawMs.toFixed(2)} ms (p95 ${pct95(stats.labelDraw).toFixed(2)})\n` +
        `year ${fmtYear(time.year)}${time.present ? " (present)" : ""}  alive ${time.alive.length}  history ${s.historyFaces} faces ${s.historyTriangles} tri ${s.historySegments} seg  meshes ${s.historyMeshes}  year change p95 ${pct95(time.yearChange).toFixed(2)} ms${time.fade ? "  fading" : ""}${time.playing ? "  playing " + time.speed + "/s" : ""}\n` +
        `heap ${heapMB() == null ? "n/a" : heapMB() + " MB"}  dpr ${Math.min(2, window.devicePixelRatio || 1)}  ${cssW}×${cssH}${PHONE ? "  phone" : ""}`;
    }
    const pct95 = (arr) => { if (!arr.length) return 0; const a = arr.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(0.95 * a.length))]; };
    const pct50 = (arr) => { if (!arr.length) return 0; const a = arr.slice().sort((x, y) => x - y); return a[Math.floor(0.5 * a.length)]; };
    const heapMB = () => (performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null);
    /* the overlay: on from `#map?perf`, from the P key, or from the About sheet's "Show frame statistics" switch, which is
       remembered per reader (PERF_KEY, localStorage behind try/catch) so the owner can turn it on from a phone with no special
       address; the address keeps its ?perf whatever the switch says */
    const perfSwitch = el.querySelector(".atlas2-perf-switch");
    function setPerf(on, remember) { perfOn = on; perfEl.hidden = !on; if (perfSwitch) perfSwitch.checked = !!on; if (remember) { try { localStorage.setItem(PERF_KEY, on ? "1" : "0"); } catch (e) {} } if (on) perfText(); }
    if (perfSwitch) perfSwitch.addEventListener("change", () => setPerf(perfSwitch.checked, true));

    var timeReady = false;   // 2c: set when the time block exists (the legend is reflected before it)
    /* ---------- the legend (Phase 1c; the layers control until then) ---------- */
    const inputs = {}; sheet.querySelectorAll("[data-layer]").forEach((i) => { const k = i.getAttribute("data-layer"); if (k === "density" || k === "peoples") (inputs[k] = inputs[k] || []).push(i); else inputs[k] = i; });
    const coverNote = sheet.querySelector(".atlas2-cover-note"), fineNote = sheet.querySelector(".atlas2-fine-note");
    function reflectLayers() {
      inputs.cover.disabled = STATIC2D || FILE || (timeReady && !time.present);
      inputs.cover.checked = !!layers.cover && !inputs.cover.disabled;
      for (const k of ["borders", "provinces", "countries", "places", "physical", "cities", "rivers", "lakes", "relief", "graticule", "biomes"]) inputs[k].checked = !!layers[k];
      inputs.biomes.disabled = STATIC2D || FILE;   // the still view and a file:// page draw no biomes
      inputs.strength.value = String(layers.strength); inputs.strength.disabled = !layers.relief || STATIC2D || FILE;
      inputs.relief.disabled = STATIC2D || FILE;   // the still view and a file:// page have no relief (the note in the sheet says why)
      for (const r of inputs.density) r.checked = r.value === layers.density;
      for (const r of inputs.peoples) r.checked = r.value === layers.peoples;
      if (inputs.undiscovered) inputs.undiscovered.checked = layers.undiscovered !== false;
      reflectPeoplesNote();
    }
    function setLayers(patch) {
      const before = JSON.stringify(layers);
      Object.assign(layers, patch);
      layers.strength = Math.max(0.2, Math.min(1, Number(layers.strength) || DEFAULT_LAYERS.strength));
      if (!/^(sparse|normal|dense)$/.test(layers.density)) layers.density = "normal";
      if (!/^(off|linked|all)$/.test(layers.peoples)) layers.peoples = "linked";
      view.graticule = layers.graticule;
      if (!EMBED) { saveLayers(layers); try { window.dispatchEvent(new CustomEvent("atlas2:layers", { detail: { relief: layers.relief, strength: layers.strength } })); } catch (e) {} }   // 2026-10-18: the card windows follow the relief switch and its strength (atlas-embed.js reliefSetting)
      reflectLayers(); invalidate();
      if (JSON.stringify(layers) !== before) { if (before.indexOf('"peoples":"' + layers.peoples + '"') < 0) refreshPresence(true); if (timeReady && typeof studyLayersMoved === "function") studyLayersMoved(); requestLayout("legend", true); }
    }
    reflectLayers();
    const sheetOpenClass = () => el.classList.toggle("atlas2-sheet-open", !sheet.hidden || !el.querySelector(".atlas2-about").hidden);
    const openSheet = (open) => { sheet.hidden = !open; layersBtn.setAttribute("aria-expanded", String(open)); if (menuRows) menuRows.layers.setAttribute("aria-expanded", String(open)); if (open) { const ab = el.querySelector(".atlas2-about"); if (ab && !ab.hidden) { ab.hidden = true; el.querySelector(".atlas2-about-btn").setAttribute("aria-expanded", "false"); if (menuRows) menuRows.help.setAttribute("aria-expanded", "false"); } } if (open && PHONE) { closeCard(); showMenu(true, true); } sheetOpenClass(); };
    layersBtn.addEventListener("click", () => { openSheet(sheet.hidden); requestLayout("chrome"); });
    el.querySelector(".atlas2-sheet .atlas2-sheet-close").addEventListener("click", () => { openSheet(false); requestLayout("chrome"); });
    /* About this map (Phase 1d): the `?` control, keyboard help, the caution sentence, the credits link. Opening it shuts
       the legend (one sheet at a time, on a phone they share the bottom); focus goes to its title and comes back to the
       button on close */
    const aboutBtn = el.querySelector(".atlas2-about-btn"), aboutEl = el.querySelector(".atlas2-about");
    const openAbout = (open) => { aboutEl.hidden = !open; aboutBtn.setAttribute("aria-expanded", String(open)); if (menuRows) menuRows.help.setAttribute("aria-expanded", String(open)); if (open) { openSheet(false); if (PHONE) { closeCard(); showMenu(true, true); menuRows.help.focus({ preventScroll: true }); aboutEl.scrollIntoView({ block: "nearest" }); } else aboutEl.querySelector(".atlas2-about-close").focus({ preventScroll: true }); } else if (aboutEl.contains(document.activeElement)) (PHONE && menuRows ? menuRows.help : aboutBtn).focus({ preventScroll: true }); sheetOpenClass(); };
    aboutBtn.addEventListener("click", () => { openAbout(aboutEl.hidden); requestLayout("chrome"); });
    el.querySelector(".atlas2-about-close").addEventListener("click", () => { openAbout(false); requestLayout("chrome"); });
    /* ---------- THE PHONE'S CHROME, DECLUTTERED (Oct 2026; the owner's phone, 2026-10-16: "the overlays take too much of the screen") ----------
       On a phone (PHONE) the controls are: top left ONE search button that opens into the input; top right ONE menu button that opens a sheet holding the
       Map / Personal / Full switch and its count line, the layers and legend, and the help (the study panel, the legend's sheet and the About sheet are MOVED
       into it — the same elements, so every handler, id and test hook stays); the zoom stack is one vertical pill on the right edge; while the map is dragged or pinched everything fades
       to 35 % and comes back 1.5 s after the last finger lifts. Nothing here exists on a desktop: its buttons are `display:none` there and the Atlas's own
       frame is the same one (styles.css "the phone, decluttered"). */
    const menuBtn = el.querySelector(".atlas2-menu-btn"), menuEl = el.querySelector(".atlas2-menu"), searchBox = el.querySelector(".atlas2-search"), searchBtn = el.querySelector(".atlas2-search-btn");
    const menuRows = { layers: menuEl.querySelector('[data-sec="layers"] .atlas2-menu-row'), help: menuEl.querySelector('[data-sec="help"] .atlas2-menu-row') };
    let menuOpen = false, searchOpen = false, fadeTimer = 0;
    if (PHONE) {
      const sp = el.querySelector(".atlas2-study"); if (sp) menuEl.querySelector(".atlas2-menu-study").appendChild(sp);
      // the playback's button and the progress meter (2026-11) stand in the menu under the study panel, not inside it: the panel stays the size it was (a landscape phone's sheet is 180 px)
      if (sp) { const mp = menuEl.querySelector(".atlas2-menu-progress"); for (const s of [".atlas2-study-play", ".atlas2-study-meter"]) { const n = sp.querySelector(s); if (n) mp.appendChild(n); } }
      menuEl.querySelector('[data-sec="layers"] .atlas2-menu-sec-body').appendChild(sheet);
      menuEl.querySelector('[data-sec="help"] .atlas2-menu-sec-body').appendChild(aboutEl);
    }
    // the menu: opened by its button, shut by its own ×, Escape, a tap on the map, or the search opening; `quiet` opens it for a caller that asks for a layout itself
    function showMenu(open, quiet) {
      if (!PHONE || open === menuOpen) return;
      menuOpen = open; menuEl.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); el.classList.toggle("atlas2-menu-open", open);
      if (open) { closeCard(); collapseSearch(); if (!quiet) menuEl.querySelector(".atlas2-menu-close").focus({ preventScroll: true }); }
      else { if (!sheet.hidden) openSheet(false); if (!aboutEl.hidden) openAbout(false); if (menuEl.contains(document.activeElement)) menuBtn.focus({ preventScroll: true }); }
      requestLayout("chrome", true);
    }
    menuBtn.addEventListener("click", () => showMenu(!menuOpen));
    menuEl.querySelector(".atlas2-menu-close").addEventListener("click", () => showMenu(false));
    menuRows.layers.addEventListener("click", () => { openSheet(sheet.hidden); if (!sheet.hidden) sheet.scrollIntoView({ block: "nearest" }); requestLayout("chrome"); });
    menuRows.help.addEventListener("click", () => { openAbout(aboutEl.hidden); requestLayout("chrome"); });
    // the search: a button that opens into the input (and shuts again with Escape, its button, a tap on the map or a chosen place)
    function openSearchBox() { if (!PHONE) return; if (menuOpen) showMenu(false); searchOpen = true; searchBox.classList.add("atlas2-search-open"); searchBtn.setAttribute("aria-expanded", "true"); requestLayout("chrome", true); }
    function collapseSearch() { if (!PHONE || !searchOpen) return; searchOpen = false; searchBox.classList.remove("atlas2-search-open"); searchBtn.setAttribute("aria-expanded", "false"); closeResults(); searchIn.value = ""; searchIn.blur(); requestLayout("chrome", true); }
    searchBtn.addEventListener("click", () => { if (searchOpen) collapseSearch(); else { openSearchBox(); searchIn.focus({ preventScroll: true }); } });
    if (PHONE) railYear.addEventListener("focus", () => { try { railYear.select(); } catch (e) { /* a year typed over the old one */ } });   // tap to type: the year is selected, so typing replaces it
    // the fade: to 35 % while a finger is down on the map (a drag or a pinch), back 1.5 s after the last one lifts
    function overlaysFade(down) { if (fadeTimer) { clearTimeout(fadeTimer); fadeTimer = 0; } if (down) el.classList.add("atlas2-gesturing"); else fadeTimer = setTimeout(() => { fadeTimer = 0; if (!ptrs.size) el.classList.remove("atlas2-gesturing"); }, 1500); }
    sheet.addEventListener("change", (e) => { const k = e.target.getAttribute("data-layer"); if (!k) return; setLayers({ [k]: e.target.type === "checkbox" ? e.target.checked : e.target.type === "radio" ? e.target.value : Number(e.target.value) }); });
    sheet.addEventListener("input", (e) => { if (e.target.getAttribute("data-layer") === "strength") { layers.strength = Number(e.target.value); invalidate(); } });

    /* ---------- input ---------- */
    const ptrs = new Map();
    let dragging = false, last = null, downAt = null, moved = false, pinch = 0, pinchMid = null, velLon = 0, velLat = 0, lastMoveT = 0, coasting = false;
    const degPerPx = () => R2D / view.radius;
    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (PHONE) { overlaysFade(true); if (menuOpen) showMenu(false); }
      coasting = false; velLon = 0; velLat = 0;
      if (ptrs.size === 1) { dragging = true; last = { x: e.clientX, y: e.clientY }; downAt = { x: e.clientX, y: e.clientY }; moved = false; lastMoveT = e.timeStamp; }
      else if (ptrs.size === 2) { dragging = false; moved = true; const p = [...ptrs.values()]; pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); pinchMid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }; }
      canvas.focus({ preventScroll: true });
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!ptrs.has(e.pointerId)) { if (e.pointerType === "mouse") { const rect = canvas.getBoundingClientRect(); hoverAt(e.clientX - rect.left, e.clientY - rect.top); } return; }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const rect = canvas.getBoundingClientRect();
      touched();
      if (ptrs.size >= 2) {
        const p = [...ptrs.values()];
        const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), mid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        if (pinch > 0 && d > 0) {
          // the place under the fingers' old midpoint lands under their new one: zoom, then move by the difference of the two
          // unprojections (a pixel pan at the centre's scale drifted 4–6° over a 40-step pinch off centre — the Phase 1d audit)
          const before = unproject(pinchMid.x - rect.left, pinchMid.y - rect.top);
          view.zoom *= d / pinch; clampView(); view.radius = base * view.zoom; rotation();
          const after = unproject(mid.x - rect.left, mid.y - rect.top);
          if (before && after) { let dl = before.lon - after.lon; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360; view.lon += dl; view.lat += before.lat - after.lat; clampView(); }
          else { const k = degPerPx(); view.lon -= (mid.x - pinchMid.x) * k; view.lat += (mid.y - pinchMid.y) * k; clampView(); }
          rotation();   // two pointer events arrive per touch move, faster than frames: the second must unproject against this view, not the last frame's
          invalidate();
        }
        pinch = d; pinchMid = mid;
        return;
      }
      if (dragging && last) {
        const dx = e.clientX - last.x, dy = e.clientY - last.y;
        if (!moved && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 5) moved = true;
        const k = degPerPx();
        const dLon = -dx * k, dLat = dy * k;
        view.lon += dLon; view.lat += dLat;
        const now = e.timeStamp || performance.now(), dt = Math.max(8, now - lastMoveT);
        velLon = velLon * 0.5 + (dLon / dt) * 0.5; velLat = velLat * 0.5 + (dLat / dt) * 0.5;
        lastMoveT = now; last = { x: e.clientX, y: e.clientY };
        invalidate();
      }
    });
    let lastTap = null, tapTimer = 0;   // the last touch tap and the timer that turns it into a pick unless a second tap makes it a zoom (§2.9, Phase 1d)
    const TAP_MS = 260;
    function ptrUp(e) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (!ptrs.size && PHONE) overlaysFade(false);
      if (ptrs.size === 1) { const p = [...ptrs.values()][0]; dragging = true; last = { x: p.x, y: p.y }; pinch = 0; return; }
      if (ptrs.size > 1) return;
      const wasDrag = dragging; dragging = false;
      if (stillOwed && !moved) invalidate();   // a redraw asked under a press that never travelled: its true frame now
      if (wasDrag && !moved && e.type === "pointerup") {
        const rect = canvas.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top;
        if (e.pointerType !== "touch") { pickAt(x, y, false); return; }
        // touch: a second tap within TAP_MS and 30 px of the first zooms in about the spot instead of picking; a single tap picks
        // after the window closes (a pick costs two ID passes, which on a slow GPU would push the second tap past the window)
        if (tapTimer && lastTap && Math.hypot(lastTap.x - x, lastTap.y - y) < 30) { clearTimeout(tapTimer); tapTimer = 0; lastTap = null; zoomAt(2, x, y); touched(); gestureEnded(); return; }
        if (tapTimer) { clearTimeout(tapTimer); tapTimer = 0; }
        lastTap = { x, y };
        tapTimer = setTimeout(() => { tapTimer = 0; lastTap = null; if (!disposed) pickAt(x, y, true); }, TAP_MS);
        return;
      }
      if (wasDrag && moved && (performance.now() - lastMoveT) < 60 && Math.hypot(velLon, velLat) > 0.02 && !reduced()) { coasting = true; invalidate(); }   // no fling under reduced motion (§2.9)
      touched();
      gestureEnded();
      if (STATIC2D) invalidate();   // the static view redraws on release (Phase 1d)
    }
    canvas.addEventListener("pointerup", ptrUp); canvas.addEventListener("pointercancel", ptrUp);
    function coast() {
      view.lon += velLon * 16; view.lat += velLat * 16; velLon *= 0.92; velLat *= 0.92;
      if (Math.hypot(velLon, velLat) < 0.002) { coasting = false; touched(); gestureEnded(); }
      needs = true; needsGlobe = true;   // the globe moves with it: the still view blits it, and the frame after the last step draws the true one
    }
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const f = Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * 0.0025);
      lastWheelT = performance.now();
      if (wheelTimer) clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => { wheelTimer = 0; gestureEnded(); touched(); }, 220);   // the burst is over (past WHEEL_BURST_MS): the held layout goes now
      zoomAt(f, e.clientX - rect.left, e.clientY - rect.top);
      invalidate(); touched();
    }, { passive: false });
    canvas.addEventListener("keydown", (e) => {
      const step = 6 / view.zoom;
      let used = true;
      if (e.key === "ArrowLeft") view.lon -= step; else if (e.key === "ArrowRight") view.lon += step;
      else if (e.key === "ArrowUp") view.lat += step; else if (e.key === "ArrowDown") view.lat -= step;
      else if (e.key === "+" || e.key === "=") zoomAt(1.25); else if (e.key === "-" || e.key === "_") zoomAt(1 / 1.25);
      else if (e.key === "Home" || e.key === "0") { view.lon = 10; view.lat = 20; view.zoom = 1; }
      else if (e.key === "Escape") { if (fan) closeFan(); else if (introEl && !introEl.hidden) closeIntro(true); else if (!aboutEl.hidden) openAbout(false); else if (!sheet.hidden) openSheet(false); else if (menuOpen) showMenu(false); else if (searchOpen) collapseSearch(); else clearSelection(); }
      else if (e.key === "?") openAbout(aboutEl.hidden);
      else if (e.key === "/") { openSearchBox(); searchIn.focus(); searchIn.select(); }
      else if (e.key === "p" || e.key === "P") setPerf(!perfOn, true);
      else if (e.key === "r" || e.key === "R") setLayers({ relief: !layers.relief });
      else if (e.key === "[") stepChange(-1); else if (e.key === "]") stepChange(1);
      else used = false;
      if (used) { e.preventDefault(); clampView(); invalidate(); touched(); }
    });
    // Escape anywhere in the Atlas (the card, the search box, the key list) clears the selection and shuts the card
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.target === canvas) return;
      if (fan) { closeFan(); return; }                                                    // the fan first (stacks removed): it is the newest thing on the map
      if (introEl && !introEl.hidden) { closeIntro(true); return; }                          // then the first-visit note
      if (e.target === searchIn && !resultsUl.hidden) { closeResults(); return; }
      if (searchOpen && searchBox.contains(e.target)) { collapseSearch(); canvas.focus({ preventScroll: true }); return; }   // a phone's search box shuts like the sheets
      if (!aboutEl.hidden) { openAbout(false); return; }                                   // the About sheet first (Phase 1d)
      if (!sheet.hidden && sheet.contains(e.target)) { openSheet(false); (PHONE ? menuRows.layers : layersBtn).focus({ preventScroll: true }); return; }   // then the legend, focus back on its button
      if (menuOpen) { showMenu(false); return; }                                            // then the phone's menu
      const inCard = cardEl.contains(e.target);
      if (inCard && cardOpen) { closeCard(); invalidate(); return; }   // Escape in the card shuts the card only; the selection stays (2026-12-05)
      clearSelection();                                   // closeCard sends focus back to the card's opener
      if (!inCard) canvas.focus({ preventScroll: true });
    });
    el.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
      zoomAt(b.dataset.zoom === "in" ? 1.5 : 1 / 1.5);
      invalidate(); touched();
    }));

    let header = null, faceEntity = null, waterHeader = null, waterFaceEntity = null, arcRiver = null;
    // the v1-era pick, kept for the perf suite's smoke test: the country under (x, y) by the faces pass
    function pick(x, y) { pickAt(x, y); }

    /* ---------- data + worker ---------- */
    let worker = null, shim = null;
    /* A message sent before the worker exists is KEPT and sent right after the `load` message that starts it (it used to be dropped silently: only a hub could reach that state, from its cached first frame, and its
       first requests came later than its worker). The Atlas page now draws from the cache too (below), so a stored past year's history request, a gazetteer or a layout can be asked for first. */
    const preWorker = [];
    function postToWorker(m, transfer) { if (worker) worker.postMessage(m, transfer || []); else if (shim) setTimeout(() => shim.handle(m, onMessage), 0); else if (m.type !== "load" && m.type !== "rebuild") preWorker.push([m, transfer]); }
    function flushPreWorker() { while (preWorker.length) { const [m, tr] = preWorker.shift(); postToWorker(m, tr); } }
    function onMessage(m) {
      if (disposed) return;
      if (m.type === "error") {
        if (/^tile /.test(m.message)) { stats.tileErrors++; landTiles.failed(m.message.split(" ")[1].replace(/:$/, "")); return; }
        if (/^water-tile /.test(m.message)) { waterTiles.failed(m.message.split(" ")[1].replace(/:$/, "")); return; }
        if (/^water/.test(m.message)) { layersNote.hidden = false; layersNote.textContent = "The rivers and lakes could not be read: " + m.message; return; }
        if (/^admin1/.test(m.message)) { adm1.failed = true; adm1.why = m.message; adm1Changed(); return; }
        if (/^pack:/.test(m.message)) { const P = packs.get(m.message.slice(5).split(":")[0]); if (P) { P.failed = true; P.why = m.message; invalidate(); } return; }   // a border pack is a window's extra, never the Atlas's   // the admin-1 slot is an extra: its failure is a window's plain sentence, never the Atlas's
        fail("The Atlas data could not be read: " + m.message); return;
      }
      if (m.type === "meta") {
        if (coreCached && !m.fromCache && header && header.buildId === m.header.buildId) { coreStore = null; return; }   // the cached header already applied is this build's: nothing to redo
        if (coreCached && header && header.buildId !== m.header.buildId) { coreCached = null; header = null; }   // a stale cache: the worker's own header (and level 0) replace it
        if (!coreCached && !FILE && typeof indexedDB !== "undefined") coreStore = { rev: CORE_CACHE_REV, meta: { header: m.header, faceEntity: m.faceEntity }, lod0: null };
        header = m.header; faceEntity = m.faceEntity; R.setFaceCount(faceEntity.length);
        if (header.tiles && !FILE && !STATIC2D) { tileIndex = {}; for (const z of Object.keys(header.tiles)) { const t = header.tiles[z]; tileIndex[z] = { cols: t.cols, rows: t.rows, present: new Set(t.present) }; } }   // no tile is fetched from a file or drawn by the still view
        faceOfEntity = new Map(); for (let i = 0; i < faceEntity.length; i++) if (!faceOfEntity.has(faceEntity[i])) faceOfEntity.set(faceEntity[i], i);
        entityIndexById = new Map(header.entities.map((e, i) => [e.id, i]));
        if (pendingZoom) { view.zoom = pendingZoom; pendingZoom = 0; clampView(); plan(); invalidate(); }   // a deep link's zoom past the old floor, now that the tile index says the cap is 150 m/px
        if (!gazStarted && !EMBED) startGazetteer();
        coreIn = true; if (!histStarted && (histWanted || time.year < PRESENT_YEAR)) startHistory();   // 2b: the borders of the past load the first time the rail leaves today, not at boot
        say("Shaping the land…", 0.35); return;
      }
      if (m.type === "arc-faces") { arcFaceCSR = { off: m.off, faces: m.faces }; refreshPersonalPresent(); return; }
      if (m.type === "gazetteer") { gazInWorker = true; requestLayout("gazetteer", true); return; }
      if (m.type === "progress") { if (!stats.ready) say(m.text, m.frac); return; }
      if (m.type === "layout") { applyLayout(m); return; }
      if (m.type === "lod") {
        if (m.level === 0 && coreCached && !m.fromCache && stats.fromCache && R.levelLoaded(0)) return;   // level 0 is already on the GPU from the cache (the same build, the same worker output)
        const tu = performance.now();
        bracket(() => R.setLevel(m.level, { segs: m.segs, segRange: m.segRange, segCap: m.segCap, segRangeA1: m.segRangeA1, segCapA1: m.segCapA1, facePos: m.facePos, faceIdx: m.faceIdx, faceRange: m.faceRange, faceCap: m.faceCap, faceRangeA1: m.faceRangeA1, faceCapA1: m.faceCapA1 }));
        stats.uploads[m.level] = Math.round(performance.now() - tu);
        say(m.level === 0 ? "Drawing…" : "Adding detail…", 0.5 + 0.17 * (m.level + 1));
        if (m.level === 0 && coreStore && !coreStore.lod0) {   // a hub's first level, kept for the next visit (at idle: a structured clone of 2.6 MB is not the frame's business)
          const st = coreStore; coreStore = null;
          st.lod0 = { level: 0, segs: m.segs, segRange: m.segRange, segCap: m.segCap, segRangeA1: m.segRangeA1, segCapA1: m.segCapA1, facePos: m.facePos, faceIdx: m.faceIdx, faceRange: m.faceRange, faceCap: m.faceCap, faceRangeA1: m.faceRangeA1 || null, faceCapA1: m.faceCapA1 || null };
          const keep = () => { if (!disposed) idbPut("core0", st).catch(() => {}); };
          if (typeof requestIdleCallback === "function") requestIdleCallback(keep, { timeout: 4000 }); else setTimeout(keep, 1500);
        }
        invalidate();
        return;
      }
      if (m.type === "tile") { landTiles.arrived(m.key, { tile: m.tile, stats: m.stats }); bracket(() => R.setTile(m.key, { segs: m.segs, segRange: m.segRange, segCap: m.segCap, segRangeA1: m.segRangeA1, segCapA1: m.segCapA1, facePos: m.facePos, faceIdx: m.faceIdx, faceRange: m.faceRange, faceCap: m.faceCap, faceRangeA1: m.faceRangeA1, faceCapA1: m.faceCapA1 }, m.tile)); stats.tiles.push(m.stats); if (stats.tiles.length > 200) stats.tiles.shift(); invalidate(); return; }
      if (m.type === "water-meta") {
        waterKeep = null;
        waterHeader = m.header; waterFaceEntity = m.faceEntity || null; arcRiver = m.arcRiver || null;
        const t = waterHeader.tiles && waterHeader.tiles[Object.keys(waterHeader.tiles)[0]];
        if (t && !FILE && !STATIC2D) waterIndex = { cols: t.cols, rows: t.rows, present: new Set(t.present) };
        stats.water = { parseMs: m.parseMs, levels: [], entities: waterHeader.entities.length, rivers: (waterHeader.rivers || []).length };
        requestLayout("water", true);
        return;
      }
      if (m.type === "water-lod") {
        const d = { lakeSegs: m.lakeSegs, lakeRange: m.lakeRange, lakeCap: m.lakeCap, riverSegs: m.riverSegs, riverRange: m.riverRange, riverCap: m.riverCap, facePos: m.facePos, faceIdx: m.faceIdx, faceRange: m.faceRange, faceCap: m.faceCap, lakeBins: m.lakeBins || null };
        if (m.smoothSegs) { d.smoothSegs = m.smoothSegs; d.smoothRange = m.smoothRange; d.smoothCap = m.smoothCap; }
        bracket(() => R.setWaterLevel(m.level, d), "waterLevel");
        if (stats.water) stats.water.levels.push(m.stats);
        invalidate(); return;
      }
      if (m.type === "land-changes") { for (const r of m.rows || []) { bracket(() => R.setLandChange(r.id, { facePos: r.facePos, faceIdx: r.faceIdx, faceRange: r.faceRange, faceCap: r.faceCap, all: r.all, land: r.land, byRow: r.byRow }), "landChange"); lcReady.add(r.id); lcStats.set(r.id, { triangles: r.triangles, segments: r.segments, landSegments: r.landSegments, neighbours: Object.keys(r.byRow || {}).length }); } invalidate(); return; }
      if (m.type === "water-tile") { waterTiles.arrived(m.key, { tile: m.tile, stats: m.stats }); bracket(() => R.setWaterTile(m.key, { lakeSegs: m.lakeSegs, lakeRange: m.lakeRange, lakeCap: m.lakeCap, facePos: m.facePos, faceIdx: m.faceIdx, faceRange: m.faceRange, faceCap: m.faceCap }, m.tile), "waterTile"); invalidate(); return; }
      if (m.type === "relief") {
        let rgb = m.rgb;
        if (!rgb && m.planes) rgb = composeOnMain(m.planes, m.w, m.h);   // no OffscreenCanvas in the worker: compose here
        reliefTiles.arrived(m.key, { w: m.w, h: m.h });
        const tu = performance.now();
        bracket(() => R.setRelief(m.key, { w: m.w, h: m.h, rgb, tile: m.key === "0" ? null : reliefTileOf(m.key) }), "relief");
        { const c = stats.reliefCost.find((x) => x.key === m.key && x.uploadMs == null); if (c) { c.composeMs = Math.round(tu - c.at); c.uploadMs = Math.round((performance.now() - tu) * 10) / 10; delete c.at; } }
        stats.relief = stats.relief || { tiles: 0 }; stats.relief.tiles++;
        invalidate(); return;
      }
      if (m.type === "face-anchors") { const r = faceAnchorWait.get(m.seq); faceAnchorWait.delete(m.seq); if (r) r.cb(m.rows, r.q); return; }
      if (m.type === "face-rings") { const er = entRingWait.get(m.seq); if (er) { entRingWait.delete(m.seq); er({ faces: m.faces, rings: m.rings }); return; } if (selRingsPending === m.seq) { selRingsPending = null; selRings = { key: m.seq, faces: m.faces, rings: m.rings, level: Number(String(m.seq).split("@")[1]) }; invalidateLabels(); } return; }
      if (m.slot === "adm1") { onAdmin1Message(m); return; }
      if (m.type === "pack-meta") { onPackMeta(m); return; }
      if (m.type === "history-meta") { onHistoryMeta(m); return; }
      if (m.type === "history-segs") { bracket(() => R.setHistorySegs(m.level, { segs: m.segs, segRange: m.segRange, segCap: m.segCap }), "histSegs"); if (time.hist) time.hist.segLevels++; invalidate(); return; }
      if (m.type === "history-faces") { onHistoryFaces(m); return; }
      if (m.type === "history-done") { if (time.hist) { time.hist.ready = true; time.hist.stats = { ms: m.ms, arcs: m.arcs, faces: m.faces }; } applyYear(time.year, { why: "ready" }); return; }
      if (m.type === "done") { loadBuffer = null; stats.worker = m.stats; stats.ready = true; maybeFrame(); status.hidden = true; el.setAttribute("data-ready", "1"); if (pendingPlace && G.ready && selectById(pendingPlace, { open: true, fly: pendingFly, push: false })) pendingPlace = null; invalidate(); requestLayout("ready", true); }
    }
    /* a restored GL context (Phase 1c): the renderer dropped everything; the worker sends the resident levels
       again from the files it kept, the loaders fetch their tiles again, relief is asked for again */
    function restoreAfterLoss() {
      landTiles.reset(); waterTiles.reset(); reliefTiles.reset(); detailTiles.reset(); fineTiles.reset(); biomeTiles.reset();
      if (biomeStarted && R.setBiomeB0) loadBiomeB0(!!(layers.cover && time.present));
      time.resident.clear(); time.lru.length = 0; time.wanted.clear(); time.meshBytes.clear(); time.meshTotal = 0; if (time.restAsked) time.restAsked.clear();
      /* the history starts again from the worker's `history-meta`, as on its first load: until then nothing is asked of a worker that is rebuilding it, and a
         forgotten `aliveKey` makes the year upload its tables and ask for its meshes again although the year has not changed (2027-01-02) */
      time.hist = null; time.aliveKey = null; time.fade = null; adm1.resident.clear(); adm1.ready = false;
      postToWorker({ type: "rebuild" });
      if (layers.relief && reliefIndex) reliefTiles.want(["0"]);
      invalidate();
    }
    function composeOnMain(planes, w, h) {
      const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true });
      const rgb = new Uint8Array(w * h * 3);
      [["sh", 0], ["hi", 1], ["lo", 2]].forEach(([k, ch]) => { x.drawImage(planes[k], 0, 0); const d = x.getImageData(0, 0, w, h).data; for (let i = 0, o = ch; i < w * h; i++, o += 3) rgb[o] = d[4 * i]; try { planes[k].close(); } catch (e) {} });
      c.width = 0; c.height = 0;
      return rgb;
    }
    // the main-thread shim (Phase 1d): the worker's file as a plain script, earcut beside it, the same messages, yielding
    // every 40 ms so no task holds the page past about 100 ms; its progress drives the status line
    let loadBuffer = null;   // the topology, kept on this thread until the worker says `done`, so a worker that dies can be replaced by the shim
    function startShim(buffer, why) {
      stats.shim = why;
      Promise.all([root.earcut ? null : loadScript("atlas/vendor/earcut.js"), root.AtlasWorkerMain ? null : loadScript("atlas/atlas-worker.js")]).then(() => {
        if (disposed) return;
        shim = root.AtlasWorkerMain;
        shim.handle({ type: "load", buffer }, onMessage, (text, frac) => { if (!stats.ready) say(text, frac); });
        flushPreWorker();
        if (waterBuffer) { const wb = waterBuffer; waterBuffer = null; postToWorker({ type: "water", buffer: wb }); }
        else if (waterKeep && !waterHeader) postToWorker({ type: "water", buffer: waterKeep });   // the worker had it and died with it
      }, () => fail("The Atlas worker could not be loaded."));
    }
    function startWorker(buffer) {
      const t = performance.now();
      loadBuffer = buffer;
      try {
        if (FILE) throw new Error("file:");
        worker = new Worker("atlas/atlas-worker.js");
        worker.onmessage = (e) => onMessage(e.data);
        // a worker that fails before the land is in (its script refused, a syntax error, an exception) is replaced by the shim
        worker.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); if (stats.ready || shim) return; try { worker.terminate(); } catch (x) {} worker = null; stats.workerError = String(e && e.message || "error"); say("Shaping the land here instead…", 0.32); startShim(loadBuffer, "worker failed: " + stats.workerError); };
        worker.postMessage({ type: "load", buffer });   // a copy, not a transfer: the original stays here for the fallback above
        flushPreWorker();
      } catch (e) {
        startShim(buffer, FILE ? "file://" : "no Worker: " + (e && e.message || e));
      }
      stats.workerStartMs = Math.round(performance.now() - t);
    }
    // a `.js` twin (lib/twin.js): window.ATLAS_TWIN[name] = { bytes, sha256, b64 }; decoded by fetch() of a data: URL, which a
    // file:// page may do and which runs off the main thread
    async function loadTwin(name, label) {
      say("Reading " + label + "…", 0.1);
      await loadScript("atlas/data/" + name + ".js");
      const tw = root.ATLAS_TWIN && root.ATLAS_TWIN[name];
      if (!tw || !tw.b64) throw new Error("no twin for " + name);
      let buffer;
      try { buffer = await (await fetch("data:application/octet-stream;base64," + tw.b64)).arrayBuffer(); }
      catch (e) { const bin = atob(tw.b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); buffer = u8.buffer; }
      if (tw.enc === "gzip") {   // Phase 5: a twin may hold the gzip of its bytes (the war slice's: 1.76 MB → 0.63 MB), `bytes` and `sha256` being the raw file's; every browser that runs the engine has DecompressionStream
        if (typeof DecompressionStream !== "function") throw new Error(label + " twin is compressed and this browser cannot decompress it");
        buffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      }
      if (buffer.byteLength !== tw.bytes) throw new Error(label + " twin decoded to " + buffer.byteLength + " bytes, not " + tw.bytes);
      try { if (crypto && crypto.subtle) { const d = await crypto.subtle.digest("SHA-256", buffer); const hex = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join(""); if (hex !== tw.sha256) throw new Error(label + " twin's bytes do not match its sha256"); stats.twinVerified = (stats.twinVerified || 0) + 1; } } catch (e) { if (/sha256/.test(String(e))) throw e; }
      tw.b64 = null;   // 4–6 MB of text the page no longer needs
      return buffer;
    }
    /* the cached first frame (a hub only): read it while the file travels; applied unless the worker has already delivered */
    let coreCached = null, coreStore = null;
    if (!FILE && typeof indexedDB !== "undefined") {   // the Atlas page too (Oct 2026, owner decision 2b): a return visit draws the coarse globe from this read, while the file is still on its way and before the worker has parsed a byte
      idbGet("core0").then((hit) => {
        if (disposed || !hit || hit.rev !== CORE_CACHE_REV || header || !hit.meta || !hit.lod0) return;
        coreCached = hit; stats.fromCache = true;
        onMessage(Object.assign({ type: "meta" }, hit.meta));
        onMessage(Object.assign({ type: "lod" }, hit.lod0));
      }).catch(() => {});
    }
    (async () => {
      const t = performance.now();
      try {
        if (FILE) {
          const buffer = await loadTwin("topology.bin", "the earth");
          stats.fetchMs = Math.round(performance.now() - t); stats.bytes = buffer.byteLength;
          if (disposed) return;
          say("Shaping the land…", 0.32);
          startWorker(buffer);
          topologyIn = true; if ((layers.rivers || layers.lakes) && !waterStarted) startWater();
          return;
        }
        const res = await fetch(dataUrl);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const total = Number(res.headers.get("Content-Length")) || 0;
        let buffer;
        if (res.body && total) {
          const reader = res.body.getReader(); const chunks = []; let got = 0;
          for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; say("Fetching the earth…", 0.3 * got / total); }
          const u8 = new Uint8Array(got); let o = 0; for (const c of chunks) { u8.set(c, o); o += c.length; }
          buffer = u8.buffer;
        } else buffer = await res.arrayBuffer();
        stats.fetchMs = Math.round(performance.now() - t);
        stats.bytes = buffer.byteLength;
        if (disposed) return;
        say("Shaping the land…", 0.32);
        startWorker(buffer);
        topologyIn = true; if ((layers.rivers || layers.lakes) && !waterStarted) startWater();   // the water file now (see plan(): it queued behind nothing on a fast link and in front of the land on a slow one)
      } catch (e) { fail("The Atlas data didn’t arrive (" + (e && e.message ? e.message : e) + "). Check your connection and try again."); }
    })();
    // the water file, once: parsed by the same worker (after the land, which it queues behind)
    let topologyIn = FILE, waterStarted = false, waterFailed = false, waterBuffer = null, waterKeep = null;   // waterKeep: the file until `water-meta`, so a worker that dies can be replaced
    function startWater() {
      waterStarted = true;
      const t = performance.now();
      (FILE ? loadTwin("water.bin", "the rivers and lakes") : fetch(waterUrl).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.arrayBuffer(); })).then((buffer) => {
        if (disposed) return;
        stats.waterFetchMs = Math.round(performance.now() - t); stats.waterBytes = buffer.byteLength;
        waterKeep = buffer;
        if (worker || shim) postToWorker({ type: "water", buffer }); else waterBuffer = buffer;   // a copy to a worker, in place to the shim
      }).catch((e) => { waterFailed = true; layersNote.hidden = false; layersNote.textContent = "The rivers and lakes didn’t arrive (" + (e && e.message ? e.message : e) + ")."; });
    }
    /* THE DATED LAND-CHANGE LAYER (2026-10-18; atlas/data/land-changes.js, built by .claude/atlas-build/build-land-changes.js;
       docs/atlas-v2-historical-coastlines.md §1). The Atlas draws one present-day coast at every year; each row of the file is an
       area that was WATER until a sourced year (the Zuiderzee polders: the Wieringermeer to 1929, the Noordoostpolder to 1941,
       Oostelijk Flevoland to 1956, Zuidelijk Flevoland to 1967, the Marker Wadden to 2015), as rings the worker turns into a
       lake's mesh and shore. `landChangesAlive(year)` is what the frame draws: the rows whose [from, to] holds the year (from null =
       always) and whose mesh has arrived. A small .js (23 KB), loaded like the gazetteer once the land has arrived, on file:// too;
       a file that does not arrive costs nothing but the patches (`lcFailed`). The worker keeps the rows for a context-loss rebuild. */
    let lcStarted = false, lcFailed = false, lcTable = null; const lcReady = new Set(), lcStats = new Map();
    function startLandChanges() {
      lcStarted = true;
      loadScript(opts.landChangesUrl || "atlas/data/land-changes.js").then(() => {
        if (disposed) return;
        const T = root.ATLAS_LAND_CHANGES; if (!T || !Array.isArray(T.rows)) throw new Error("no rows");
        lcTable = T;
        view.landChangeIds = T.rows.map((r) => r.id);   // row index → id: an edge's neighbouring row (`edges` 2 + k) is stroked only when that row is not alive
        postToWorker({ type: "land-changes", quantum: T.quantum, rows: T.rows.map((r) => ({ id: r.id, rings: r.rings, edges: r.edges })) });
      }).catch((e) => { lcFailed = true; if (stats) stats.landChangesError = String(e && e.message || e); });
    }
    const landChangesAlive = (year) => { if (!lcTable) return []; const out = []; for (const r of lcTable.rows) if ((r.from == null || r.from <= year) && (r.to == null || year <= r.to) && lcReady.has(r.id)) out.push(r.id); return out; };
    const landChangesSettled = () => !lcStarted || lcFailed || (!!lcTable && lcTable.rows.every((r) => lcReady.has(r.id) && R.landChangeLoaded(r.id)));
    // the relief index, then L0; the frame loop asks for L1 tiles as the view needs them
    let reliefStarted = false, reliefFailed = false;
    function startRelief() {
      reliefStarted = true;
      if (STATIC2D) { reliefFailed = true; layersNote.hidden = false; layersNote.textContent = "Relief needs WebGL2, which this browser does not have."; return; }
      if (FILE) { reliefFailed = true; layersNote.hidden = false; layersNote.textContent = "Relief needs a web server: a browser will not fetch its images from a file."; return; }
      if (typeof createImageBitmap !== "function") { reliefFailed = true; layersNote.hidden = false; layersNote.textContent = "This browser cannot decode the relief images."; return; }
      fetch(reliefUrl + "relief.json").then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); }).then((idx) => {
        if (disposed) return;
        reliefIndex = idx;
        reliefTiles.want(["0"]);
        invalidate();
      }).catch((e) => { reliefFailed = true; layersNote.hidden = false; layersNote.textContent = "The relief didn’t arrive (" + (e && e.message ? e.message : e) + ")."; });
      // the detail level's index (2026-10-25); without it the relief stops at L1, as it did before, and says nothing
      if (R.setReliefFine) fetch(fineUrl + "fine.json").then((res) => res.json()).then((idx) => {
        if (!disposed) { fineIndex = new Set(idx.tiles); invalidate(); }
      }).catch(() => { fineIndex = new Set(); invalidate(); });
      fetch(reliefDetailUrl + "detail.json").then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); }).then((idx) => {
        if (disposed) return;
        detailIndex = { cols: idx.grid.cols, rows: idx.grid.rows, deg: idx.grid.degrees, present: new Set(idx.tiles) };
        invalidate();
      }).catch(() => {});
    }

    /* ================= Phase 2a: time — the step topology, the year, the rail, playback =================
       (docs/atlas-v2-design.md §1.4, §2.4, §2.9 and §7 "Phase 2a — as built"; the worker's half is in atlas-worker.js) */
    const time = { year: TODAY, present: true, hist: null, faceEntity: null, faceCap: null, faceArcOff: null, faceArcs: null, stepsOf: new Map(), ents: [], alive: [], aliveSet: new Set(), aliveArcs: new Set(), view: null, fade: null, prev: null,
      resident: new Set(), lru: [], meshBytes: new Map(), meshTotal: 0, wanted: new Set(), pending: 0, selected: -1, playing: false, speed: 25, playY: 0, playT: 0, dir: 1, lastYear: TODAY, dragging: false, seq: 0, changeYears: [], onScreen: [], capitals: [], style: null, arcTab: null, yearChange: [], yearQuery: [], loadMs: 0, histStarted: false, failed: false,
      /* Phase 2c: the PRESENCE layer — the peoples and cultures alive in the year that the Peoples switch lets through (`palive`), the ones on
         screen (`pOnScreen`), the entity indexes of every presence (`presEnts`, `isPres`), the entities a card links (`linkedIds`) */
      presEnts: [], isPres: [], linkedIds: new Set(), palive: [], pSet: new Set(), pOnScreen: [], pKey: "",
      /* Phase 2d: the WARS — the table (atlas/data/wars.js), the wars drawn (`warShown`: only the war a card window chose, `warFocus` — the Atlas page draws none since 2026-10-19), the entities tinted in the year with their role
         (`warRoles`: entity id → { role: 1 victor | 2 loser | 3 both, wars }), the signature of that map (`warKey`, so a war that starts changes the style), the war chosen from a card (`warFocus`),
         the extents (an authored extent is a presence-class soft face drawn as a wash in its side's tint; `isExt`) */
      wars: null, warShown: new Set(), warRoles: new Map(), warKey: "", warFocus: null, isExt: [], extWars: new Map(), warLoading: false, warFailed: false,
      /* Phase 2d: the FRONT line — event faces, dated to the day. `isFront` marks the four entities; `frontDate` is the date a war window's timeline stepped to (YYYYMMDD) or null for "the end of the year"; `fronts` the header's plates; `frontOn` is set by a war window whose card owns the front (the page never draws it) */
      isFront: [], frontEnts: [], fronts: null, frontDate: null, frontOn: false, frontPlates: [], frontAlive: [] };
    timeReady = true;
    const PI = { mode: "map", flags: new Map() };   // the study layer's answer to "does a card of the reader's link it?" (applyStudy keeps it); "map" until the cards are read
    let histStarted = false, histWanted = false, coreIn = false;
    // the first touch of the rail, a year before today, a deep link's year or a suite: fetch the history file now (once)
    /* Phase 4c: a card window's war needs only the war-window slice (atlas/data/history-wars.bin, build-war-slice.js: the states of each war's display year and the war's own sides, 1.8 MB of the 9.1);
       `kind` is "wars" for that and "full" (the default) for everything else — the Atlas page, Find it's area round. The kind of the FIRST request is the file's; a hub that began on the slice is
       recreated by atlas-embed.js when something needs the whole history. */
    let histKind = "full";
    /* 2026-10-19: a third file, "ww2" (atlas/data/history-ww2.bin, build-ww2-slice.js): the front line's plates, the states alive in the years of the plates and the war's sides — what the window of the card that owns the front draws
       (4.7 MB of the 9.1; it was the whole file). Like "wars" it is a SLICE: a hub that began on one cannot answer a window of the other, nor an area round (any year). */
    function ensureHistory(kind) { if (!histWanted && !histStarted) histKind = kind === "wars" || kind === "ww2" ? kind : "full"; histWanted = true; if (!histStarted && coreIn) startHistory(); }
    const reducedNow = () => reduced();
    const fmtYear = (y) => { const ad = typeof window !== "undefined" && window.FolioEra && window.FolioEra() === "ad"; return y <= 0 ? (y < 0 ? -y : 1) + (ad ? " BC" : " BCE") : ad ? "AD " + y : y + " CE"; };   // the reader's era labels (Settings → Dates, 2026-11-18)   // every year with its era ("1 CE", "300 BCE", "2026 CE"): a bare "1" in the year box read as nothing (the 2a phone review)
    // "500 BCE", "500 BC", "-44", "44", "44 CE", "AD 70", "1066": null when it is none of these
    function parseYear(text) {
      const t = String(text || "").trim().replace(/[,\.]/g, "").toUpperCase();
      let m = /^(-?\d{1,5})$/.exec(t); if (m) return Number(m[1]);
      m = /^(\d{1,5})\s*(BCE|BC)$/.exec(t); if (m) return -Number(m[1]);
      m = /^(\d{1,5})\s*(CE|AD)$/.exec(t); if (m) return Number(m[1]);
      m = /^(AD|CE)\s*(\d{1,5})$/.exec(t); if (m) return Number(m[2]);
      return null;
    }
    const clampYear = (y) => Math.max(RAIL_FROM, Math.min(TODAY, Math.round(y)));
    /* the rail's scale: piecewise linear with the knee (Q-T2 a) */
    const railX = (y) => (y <= RAIL_KNEE_YEAR ? (y - RAIL_FROM) / (RAIL_KNEE_YEAR - RAIL_FROM) * RAIL_KNEE_X : RAIL_KNEE_X + (y - RAIL_KNEE_YEAR) / (TODAY - RAIL_KNEE_YEAR) * (1 - RAIL_KNEE_X));
    const railYearAt = (x) => (x <= RAIL_KNEE_X ? RAIL_FROM + x / RAIL_KNEE_X * (RAIL_KNEE_YEAR - RAIL_FROM) : RAIL_KNEE_YEAR + (x - RAIL_KNEE_X) / (1 - RAIL_KNEE_X) * (TODAY - RAIL_KNEE_YEAR));
    /* the history's bytes as they arrive (2026-12-05, on request: a card window waiting for its borders said nothing): `time.histGot` / `time.histTotal`, read by a window's loading bar through
       the hub's `historyProgress()`. A response with no Content-Length (or no stream) is read whole and the bar stays indeterminate. */
    async function readCounted(res) {
      const total = Number(res.headers.get("Content-Length")) || 0;
      if (!res.body || !total) return res.arrayBuffer();
      time.histTotal = total; time.histGot = 0;
      const reader = res.body.getReader(), chunks = []; let got = 0;
      for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; time.histGot = got; }
      const u8 = new Uint8Array(got); let o = 0; for (const c of chunks) { u8.set(c, o); o += c.length; }
      return u8.buffer;
    }
    function startHistory() {
      histStarted = true; time.histStarted = true;
      railNote.hidden = false; railNote.textContent = "Loading the years…";   // the quiet loading state: never a blank rail while the file is on its way
      const t = performance.now();
      const SLICE = histKind !== "full", file = histKind === "wars" ? "history-wars.bin" : histKind === "ww2" ? "history-ww2.bin" : "history.bin", url = opts.historyUrl || "atlas/data/" + file;
      (FILE ? loadTwin(file, histKind === "wars" ? "the states of the wars" : histKind === "ww2" ? "the Second World War" : "the borders of the past") : fetch(url).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return readCounted(res); })).then((buffer) => {
        if (disposed) return;
        time.loadMs = Math.round(performance.now() - t); time.bytes = buffer.byteLength;
        postToWorker({ type: "history", buffer });
      }).catch((e) => { time.failed = true; time.failWhy = String(e && e.message || e); railNote.hidden = false; railNote.textContent = FILE && !SLICE ? "The borders of the past are not in the file copy of the site; open Folio from its web address to see them." : "The borders of the past didn’t arrive (" + time.failWhy + ")."; });
    }
    /* THE ADMIN-1 SLOT (2026-11-14; docs/atlas-v2-admin1-layer.md §3.2, step 2). atlas/data/admin1.bin — the present-day states and provinces of the countries the core does not carry
       (India first), in history.bin's format — is held BESIDE the history (`time.hist`, which may be the page's file or a war slice), never instead of it: the worker keeps it in its
       own slot (ADM1) and every message about it carries `slot: "adm1"`. Never at boot: `ensureAdmin1()` is called by a card window whose highlight names an `adm1:` id the core does
       not carry (atlas-embed.js), and — step 3, 2026-11-15 — by the Atlas page itself: the first time the Provinces lines are on (`view.admin1`: the switch, the present, under
       ADMIN1_KM_PER_PX) over a country of the file (`overAdmin1File`, ADMIN1_FILE_BOXES), or the Personal Atlas holds a studied `adm1:` id of one of its countries
       (`refreshPersonalPresent`). Its 36 faces are small (54 KB in all), so every face is asked for at all three levels
       as soon as the header is in, and the GL renderer keeps them in its own table (`setAdmin1Mesh`). DRAWN: every face's fill at the alpha its tint gives (none: bare, the land shows
       through) and, while the Provinces layer draws the core's admin-1 lines (`view.admin1`), the inner lines of the file in the core's admin-1 line style; a face's coast and its
       international border are the core's own lines, never drawn twice.
       ON THE PAGE (step 3): Map and Full draw every inner line of the file while `view.admin1` holds, and no fill; the Personal Atlas draws a DISCOVERED unit only (flag 2,
       or its country's — the core's own rule for an admin-1 face): its face marks the HIST stencil bit with no colour (BARE_ALPHA), before the empty-land darkening, so it is
       plain land while the rest of an undiscovered India is the darker empty land; its inner lines (while `view.admin1`) are only those with a discovered unit on a side; its
       share of India's international border is the slot's OWN reference segments, drawn in the border ink by a second pass over the kept faces (`refTable`,
       `R.setAdmin1RefTable`; the core's arc mask is by whole arc, and the India–Nepal arc runs far past Uttar Pradesh); its name is the worker's ordinary admin-1 row (`adm1Rows` in atlas-worker.js).
       Nothing of the slot is drawn on the page until one of those holds, so the frame gate's views pay nothing for it. */
    const adm1 = { started: false, failed: false, why: "", header: null, ready: false, faceEntity: null, facesOf: new Map(), resident: new Set(), tints: null, mask: null, key: "", keep: null, refTable: null };
    // is the view over a country admin1.bin carries? (its box meets the view's lon/lat box; the box is the whole country, so a zoomed-in view anywhere in it qualifies)
    function overAdmin1File() {
      const b = viewBox(); if (!b) return false;
      for (const box of Object.values(ADMIN1_FILE_BOXES)) {
        let d0 = box[0] - b.c.lon, d1 = box[2] - b.c.lon; while (d0 > 180) { d0 -= 360; d1 -= 360; } while (d1 < -180) { d0 += 360; d1 += 360; }
        if (d0 <= b.lon1 && d1 >= b.lon0 && box[1] <= b.lat1 && box[3] >= b.lat0) return true;
      }
      return false;
    }
    // the file's units as rows of G — what a placed name, a tap, the popup and the search look up — added when the header is in (and again if the gazetteer lands later)
    function adm1GRows() {
      const H = adm1.header; if (!H || !G.ready) return;
      for (let f = 0; f < adm1.faceEntity.length; f++) {
        const e = H.entities[adm1.faceEntity[f]], at = (H.faceAnchor || [])[f]; if (!e || !at || G.byId.has(e.id)) continue;
        const o = { i: G.rows.length, id: e.id, name: e.name, kind: "admin1", rank: 9, len: 0, at: [at[0], at[1]], within: e.parent || 0, qid: e.qid || "", wiki: e.wiki || "", aliases: [], src: "admin1", key: fold(e.name), akeys: [] };
        G.rows.push(o); G.byId.set(o.id, o);
      }
    }
    function ensureAdmin1() {
      if (adm1.started || STATIC2D) return;
      adm1.started = true;
      const file = "admin1.bin", url = "atlas/data/" + file;
      (FILE ? loadTwin(file, "the states and provinces") : fetch(url).then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.arrayBuffer(); })).then((buffer) => {
        if (disposed) return;
        adm1.bytes = buffer.byteLength;
        postToWorker({ type: "history", slot: "adm1", buffer });
      }).catch((e) => { adm1.failed = true; adm1.why = String(e && e.message || e); adm1Changed(); });
    }
    /* BORDER PACKS (2026-11-20; docs/atlas-v2-border-packs.md): atlas/data/borders/<name>.bin, a state a card window names (`members.groups[].ids`) that history.bin does
       not carry, in history.bin's format, conflated onto the same core. A card window starts one (`startPack`) when its group names an id of atlas/data/border-packs.js;
       the worker keeps it in a slot of its own (`pack:<name>`) and the window asks for the rings of its faces in the window's year (`packRings`) and paints them itself,
       as it paints a war extent — nothing of a pack reaches the renderer, the alive set, the page, the Personal Atlas, the search or the names. Over http only: the
       file copy of the site and the still renderer (no WebGL2) mark it failed at once, and the window says so in a sentence. */
    const packs = new Map();
    function ensurePack(name) {
      let P = packs.get(name); if (P) return P;
      packs.set(name, P = { started: true, ready: false, failed: false, why: "", header: null, ids: new Map(), stepsOf: new Map() });
      if (STATIC2D || FILE || !/^[a-z0-9][a-z0-9-]*$/.test(String(name))) { P.failed = true; P.why = STATIC2D ? "no WebGL2" : FILE ? "not on the file copy" : "bad name"; return P; }
      fetch("atlas/data/borders/" + name + ".bin").then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.arrayBuffer(); }).then((buffer) => {
        if (disposed) return;
        postToWorker({ type: "history", slot: "pack:" + name, buffer });
      }).catch((e) => { P.failed = true; P.why = String(e && e.message || e); invalidate(); });
      return P;
    }
    function onPackMeta(m) {
      const P = packs.get(String(m.slot).slice(5)); if (!P) return;
      P.header = m.header; P.ids = new Map(m.header.entities.map((e, i) => [e.id, i])); P.stepsOf = new Map();
      for (const st of m.header.steps) { let l = P.stepsOf.get(st[0]); if (!l) P.stepsOf.set(st[0], l = []); l.push([st[1], st[2], st[3]]); }
      P.ready = true; invalidate();
    }
    // the rings of a pack's states alive in `y`, at `level`: { faces, rings } as `entityRings` answers; null while a pack they need is not in
    function packRings(name, ids, y, level, cb) {
      const P = packs.get(name);
      if (!P || !P.ready || disposed) { cb(null); return; }
      const faces = [];
      for (const id of ids || []) { const i = P.ids.get(id); const l = i == null ? null : P.stepsOf.get(i); if (l) for (const st of l) if (st[0] <= y && st[1] >= y && faces.indexOf(st[2]) < 0) faces.push(st[2]); }
      if (!faces.length) { cb({ faces: [], rings: [] }); return; }
      const seq = "ent-rings:" + (++entRingSeq); entRingWait.set(seq, cb);
      postToWorker({ type: "face-rings", seq, slot: "pack:" + name, faces, level: Math.max(0, Math.min(2, level | 0)) });
    }
    function onAdmin1Message(m) {
      if (m.type === "history-meta") {
        adm1.header = m.header; adm1.faceEntity = m.faceEntity; adm1.facesOf = new Map();
        { const nA = m.header.counts.arcs, t = new Uint8Array(Math.max(1, Math.ceil(nA / 256)) * 256); for (let a = 0; a < nA; a++) if (m.arcKind && m.arcKind[a] === 5) t[a] = 255; adm1.arcTable = t; const r = new Uint8Array(t.length); for (let a = 0; a < nA; a++) if (m.arcKind && m.arcKind[a] === 1) r[a] = 255; adm1.refTable = r; }   // 1: the references to the core's international border (the page's Personal Atlas, step 3)   // 5: KIND.ADMIN1, the file's own inner lines
        for (let f = 0; f < m.faceEntity.length; f++) { const id = m.header.entities[m.faceEntity[f]].id; let l = adm1.facesOf.get(id); if (!l) adm1.facesOf.set(id, l = []); l.push(f); }
        const all = []; for (let f = 0; f < m.faceEntity.length; f++) all.push(f);
        for (let L = 0; L <= 2; L++) postToWorker({ type: "history-faces", slot: "adm1", level: L, faces: all, seq: 0 });
        if (!EMBED) { adm1GRows(); refreshPersonalPresent(); requestLayout("admin1", true); }   // step 3: the page's rows, the Personal Atlas's keep set, the names
        adm1Style(); return;
      }
      if (m.type === "history-faces") { for (const mesh of m.meshes) { const key = mesh.face + ":" + mesh.level; R.setAdmin1Mesh(key, mesh); adm1.resident.add(key); } adm1Changed(); return; }
      if (m.type === "history-done") { adm1.ready = true; adm1Changed(); return; }
    }
    function adm1Changed() { invalidate(); }   // in a hub, invalidate() tells the windows (embedHook)
    // the style tables: a face's tint (RGBA; alpha 0 = bare) and, per arc, 255 for the file's own inner lines (kind admin1) and 0 for its references to the core's coast and border
    function adm1Style() {
      if (!adm1.header || !adm1.faceEntity || !R.setAdmin1Style) return;
      const nF = adm1.faceEntity.length, nA = adm1.header.counts.arcs;
      const style = new Uint8Array(Math.max(1, Math.ceil(nF / 256)) * 256 * 4), arcs = new Uint8Array(Math.max(1, Math.ceil(nA / 256)) * 256);
      for (let f = 0; f < nF; f++) {
        if (!EMBED) { if (adm1.keep && adm1.keep[f]) style[4 * f + 3] = Math.round(BARE_ALPHA * 255); continue; }   // the page: a discovered unit marks the stencil, no colour (step 3)
        const t = adm1.mask ? (adm1.mask.has(f) ? [1, 1, 1, 1] : null) : adm1.tints && adm1.tints.get(f);
        if (!t) continue;
        style[4 * f] = Math.round(t[0] * 255); style[4 * f + 1] = Math.round(t[1] * 255); style[4 * f + 2] = Math.round(t[2] * 255); style[4 * f + 3] = Math.round((t.length > 3 ? t[3] : 1) * 255);
      }
      R.setAdmin1Style(nF, style);
      R.setAdmin1ArcTable(nA, adm1.arcTable || arcs);
      if (!EMBED && R.setAdmin1RefTable && adm1.refTable) R.setAdmin1RefTable(nA, adm1.refTable);
    }
    // the draw list: every face with a mesh, once the file is in; the inner lines only in the mask pass's absence
    function adm1Draw(k) {
      if (!adm1.header || !adm1.faceEntity || adm1.failed) return null;
      if (!EMBED) {   // the page (step 3): nothing at all unless the Provinces lines are on or the Personal Atlas has a discovered unit
        if (!time.present) return null;   // the file is the present day's: a past year draws none of it
        const keep = ppKey ? adm1.keep : null, faces = [];
        if (keep) { for (let f = 0; f < keep.length; f++) if (keep[f]) faces.push({ face: f, rgb: null, bare: true }); return faces.length ? { faces, strokePx: view.level >= 3 ? (LOD_M_RESIDENT[2] / 1000) / k * 2 : 0, lines: true, refs: true, dim: HIST_DIM, beforeDim: true } : null; }
        if (ppKey || !view.admin1) return null;   // a Personal Atlas with no discovered unit draws none of the file
        for (let f = 0; f < adm1.faceEntity.length; f++) faces.push({ face: f, rgb: null });
        return { faces, fillFaces: [], strokePx: 0, lines: true, beforeDim: true };
      }
      // rgb: the colour of the face's coast stroke at the tile zooms (the fill never stops short of the finer coast — a small island would otherwise vanish), the tint's or the mask pass's white
      const faces = []; for (let f = 0; f < adm1.faceEntity.length; f++) { const t = adm1.mask ? (adm1.mask.has(f) ? [1, 1, 1] : null) : adm1.tints && adm1.tints.get(f); faces.push({ face: f, rgb: t ? [t[0], t[1], t[2]] : null }); }
      return { faces, strokePx: view.level >= 3 ? (LOD_M_RESIDENT[2] / 1000) / k * 2 : 0, lines: !adm1.mask };
    }
    // a window's tints (face index → [r, g, b, a] in 0–1) or the mask pass's white set (face indices), and what the windows ask of the slot
    // both are set by a hub's draw (atlas-embed.js) just before it renders, so neither asks for a frame: a tint that has not changed uploads nothing
    function setAdmin1Tints(map) { const t = map && map.size ? map : null, key = t ? [...t].map(([f, c]) => f + ":" + c.join(",")).join(";") : ""; if (key === adm1.key) return; adm1.key = key; adm1.tints = t; adm1Style(); }
    function setAdmin1Mask(set) { if (!set && !adm1.mask) return; adm1.mask = set || null; adm1Style(); }
    const admin1FacesOf = (id) => (adm1.facesOf.get(id) || []).slice();
    function admin1Settled(level) {
      if (adm1.failed) return true;
      if (!adm1.ready || !adm1.faceEntity) return false;
      const L = Math.min(2, level == null ? view.level : level);
      for (let f = 0; f < adm1.faceEntity.length; f++) if (!adm1.resident.has(f + ":" + L)) return false;
      return true;
    }
    function onHistoryMeta(m) {
      const H = m.header;
      time.hist = { header: H, ready: false, segLevels: 0 };
      time.faceEntity = m.faceEntity; time.faceCap = m.faceCap; time.faceArcOff = m.faceArcOff; time.faceArcs = m.faceArcs;
      time.ents = H.entities; time.entIndex = null;
      // steps per entity, sorted by year, as [from, to, face]
      time.stepsOf = new Map();
      for (const st of H.steps) { let l = time.stepsOf.get(st[0]); if (!l) time.stepsOf.set(st[0], l = []); l.push([st[1], st[2], st[3]]); }
      for (const [, l] of time.stepsOf) l.sort((a, b) => a[0] - b[0]);
      time.isFront = H.entities.map((e) => e.kind === "front"); time.frontEnts = []; time.isFront.forEach((b, i) => { if (b) time.frontEnts.push(i); }); time.fronts = H.fronts || null; time.frontPlates = (H.fronts && H.fronts.plates) || []; time.isExt = H.entities.map((e) => e.kind === "extent"); time.isPres = H.entities.map((e) => e.kind === "people" || e.kind === "culture" || e.kind === "extent"); time.presEnts = []; time.isPres.forEach((b, i) => { if (b) time.presEnts.push(i); });
      time.linkedIds = new Set(H.entities.filter((e) => (e.kind === "people" || e.kind === "culture") && (e.cards || []).length).map((e) => e.id));
      // the states no card links (2026-12-05; history.bin `unlinked`): drawn and selectable on Map and Full — study.js `tappableSet` — never on the Personal Atlas (`aliveShown`: no card, no flag)
      time.unlinkedIds = H.entities.filter((e) => e.unlinked).map((e) => e.id); if (SU && AS && ST.ready) ST.tappable = AS.tappableSet(ST.idx, ST.mode, ST.flags, time.unlinkedIds);
      // synthetic rows so the labels, the stack and the card know these places
      H.entities.forEach((e, i) => {
        const steps = time.stepsOf.get(i) || [];
        const faceOfFirst = steps.length ? steps[0][2] : -1; let at = null;
        if (faceOfFirst >= 0) { const c = [time.faceCap[4 * faceOfFirst], time.faceCap[4 * faceOfFirst + 1], time.faceCap[4 * faceOfFirst + 2]]; at = [Math.atan2(c[1], c[0]) * R2D, Math.asin(Math.max(-1, Math.min(1, c[2]))) * R2D]; }
        const row = { id: e.id, name: e.name, kind: e.kind, hist: true, ent: i, at, span: e.span, wiki: e.wiki || null, qid: e.qid || null, key: fold(e.name), akeys: (e.sourceNames || []).map(fold), rank: 0, len: 0, aliases: [] };
        G.byId.set(e.id, row);
      });
      for (const c of H.cities || []) { const id = "cap:" + c.entity + ":" + c.name; if (!G.byId.has(id)) G.byId.set(id, { id, name: c.name, kind: "capital", hist: true, city: c, at: [c.lon, c.lat], within: c.entity, key: fold(c.name), akeys: [], rank: 0, len: 0, aliases: [] }); }
      if (pendingPlace && G.ready && stats.ready && G.byId.has(pendingPlace) && selectById(pendingPlace, { open: true, fly: pendingFly, push: false })) pendingPlace = null;   // the deep link's history place, now that its row exists
      histColours();   // the war tints and the neutral ink (2026-10-18: every state is one fill, so there is no palette to assign)
      if (EMBED) loadWars();   // 2026-10-19: only a card window reads the wars table; the Atlas page draws no war and never fetches it
      loadPolityNames();
      applyYear(time.year, { why: "meta" });
    }
    /* ONE NEUTRAL FILL FOR EVERY STATE (2026-10-18; the owner: "historical polities and peoples are still displayed in varying colours instead of one
       shared neutral colour"). Phase 2b gave each polity a slot of a sixteen-hue golden-angle palette, assigned once over every epoch so that no two
       neighbours shared one (`assignSlots`, `slotAt`, `histRGB`, `entColourAt`, the `colourAudit`). All of it is gone: in Map, Personal and Full every
       state is drawn in the land colour — its fill at HIST_FILL_ALPHA over the land IS the land — and told from its neighbours by its border; a
       people or a culture is the same land under its stipple, which is set in the states' border ink (`presInk`), so a state and a people stay
       distinguishable by texture, not hue. What still colours a face: a war's role (victor green, loser red), Find it's tints, and the selected
       state, which takes the card windows' gold (SEL_GOLD, 2026-10-18: the land blended with the gold at 0.24, with the outline and glow of
       `drawSelection`) — with one fill for all, a stronger alpha alone would show nothing. The land no state or people covers is darker instead
       (`view.history.dim`, atlas-gl.js). */
    let histBorderCss = "", histDark = themeTokens().dark /* 2026-12-22: the theme from the start — today's countries are filled before (or without) history.bin, and in a dark theme they took the day's grey */, flatBorderOn = false, presInk = [0.5, 0.5, 0.5];   // histDark: the theme's darkness, read by histColours() when the theme changes (a year change reads it, never the computed style: 0d)
    function histColours() {
      const { ink, paper, dark } = themeTokens(); const themeFlip = histDark !== dark; histDark = dark; if (themeFlip) setTimeout(refreshModernBase, 0);
      const hsl = (h, sat, lum) => { const c = (1 - Math.abs(2 * lum - 1)) * sat, x = c * (1 - Math.abs((h / 60) % 2 - 1)), mm = lum - c / 2; const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [r + mm, g + mm, b + mm]; };
      // the war tints (2d): a green and a red (hue 138° and 4°), each blended with the theme's ink (light) or paper (dark)
      warRGB = { victor: dark ? mix(hsl(138, 0.6, 0.55), paper, 0.08) : mix(hsl(138, 0.62, 0.34), ink, 0.1), loser: dark ? mix(hsl(4, 0.75, 0.6), paper, 0.08) : mix(hsl(4, 0.72, 0.44), ink, 0.1) };
      // the borders of a past year: 2026-10-25 (the owner's phone: "I do not see the borders between states") from 0.58 / 0.35 of the ink and 1.1 px to 0.8 / 0.6 and 1.6 px, so they
      // hold against the relief; the peoples' stipple keeps the old, lighter ink
      histBorderCss = edgeInk(dark, mix(paper, ink, 0.10), ink);   /* Spotlight's dark border (2026-12-04), on every map, the windows included since the third pass the same day (a window kept 0.58 of the ink until then) */  presInk = dark ? mix(paper, ink, 0.35) : mix(paper, ink, 0.58); histBorderStyle();   // 2c: the presences' stipple follows the theme too (screen on a dark one, multiply on a light one)
      void paper;
    }
    /* Phase 2d: a side's ground is tinted by its ROLE in the year (victor green, loser red; the legend says so). The tint replaces the entity's own slot colour, so a
       contested face between a victor and a loser is hatched in the two role tints, and a nested face takes its member's role. An entity on both sides in one year
       (the data has none: the builder refuses it) keeps its own colour. */
    let warRGB = { victor: [0.2, 0.62, 0.3], loser: [0.78, 0.2, 0.18] };
    const warRoleOf = (i) => { if (!time.warRoles.size) return 0; const e = time.ents[i]; if (!e) return 0; const id = e.kind === "polity" || e.kind === "extent" ? e.id : e.partners && e.partners[0]; const r = id ? time.warRoles.get(id) : null; return r ? r.role : 0; };
    const warColourOf = (i) => { const r = warRoleOf(i); return r === 1 ? warRGB.victor : r === 2 ? warRGB.loser : null; };
    /* Phase 4 (Find-it): a guess, a miss, a find and the answer are tinted entities of the year — `time.gameTints`: entity id → [r, g, b] (0–1), set by atlas-embed.js; stronger than a state's own hue and a war's tint */
    time.gameTints = null; time.gameMask = false; time.gameStash = null;   /* an entry may carry a 4th number, its OWN fill alpha (Find-it's pick: the card windows' translucent tint, exactly as a modern country's); `gameMask` is the outline's mask pass (atlas-embed.js): the tinted states white at full alpha, every other state black */
    const gameIdOf = (i) => { const e = time.ents[i]; if (!e) return null; return e.kind === "polity" || e.kind === "extent" ? e.id : e.partners && e.partners[0]; };
    const gameColourOf = (i) => { if (!time.gameTints) return null; const id = gameIdOf(i); return id ? time.gameTints.get(id) || null : null; };
    /* THE FIVE SLOTS (Spotlight, 2026-12-04): each past state alive in the year takes one of five colours, no two that share a border alike. Neighbours are read off the
       faces' arcs (`faceArcOff` / `faceArcs`: an arc two entities' faces both walk is a border between them); a state keeps the slot it had in the year before where it can
       (`time.slot` persists), so a scrub does not repaint the map; a new state takes its id's hash, and the greedy pass moves it on where a neighbour holds that slot. A
       contested face takes its first partner's slot (and is hatched in the second's, `hatchOf`). The page only (`pageFill`): a window's states stay plain. */
    time.slot = new Map();
    const ownEnt = (i) => { const e = time.ents[i]; if (e && e.kind === "contested" && e.partners) { const j = entityIndexOfId(e.partners[0]); return j != null && j >= 0 ? j : i; } return i; };
    const idHash = (str) => { let h = 2166136261; for (let k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); } return h >>> 0; };
    function slotOf(i) { if (i == null || i < 0) return -1; const v = time.slot.get(ownEnt(i)); return v == null ? -1 : v; }
    function assignSlots(alive) {
      if (!time.faceArcOff || !time.faceArcs) return;
      const owner = new Map(), nb = new Map();
      for (const a of alive) {
        const ei = ownEnt(a.ent), e = time.ents[ei]; if (!e || (e.kind !== "polity" && e.kind !== "extent")) continue;
        if (!nb.has(ei)) nb.set(ei, new Set());
        for (let k = time.faceArcOff[a.face]; k < time.faceArcOff[a.face + 1]; k++) { const arc = time.faceArcs[k], o = owner.get(arc); if (o == null) owner.set(arc, ei); else if (o !== ei) { nb.get(ei).add(o); nb.get(o).add(ei); } }
      }
      const order = [...nb.keys()].sort((a, b) => (time.slot.has(b) ? 1 : 0) - (time.slot.has(a) ? 1 : 0) || nb.get(b).size - nb.get(a).size || a - b);
      const fresh = new Map();
      for (const i of order) {
        const used = new Set(); for (const j of nb.get(i)) if (fresh.has(j)) used.add(fresh.get(j));
        const pref = time.slot.has(i) ? time.slot.get(i) : idHash(time.ents[i].id) % SLOT_DAY.length; let pick = pref;
        for (let t = 0; t < SLOT_DAY.length; t++) { const c = (pref + t) % SLOT_DAY.length; if (!used.has(c)) { pick = c; break; } }
        fresh.set(i, pick);
      }
      for (const [i, v] of fresh) time.slot.set(i, v);
    }
    let spotOff = false;   // the suites only (`spotlight(false)`): the page's fills off, past and present, for a suite that reads WHERE things are drawn off the land colour (test-atlas-undiscovered.js)
    /* EVERY MAP (2026-12-04, third pass; the owner: "no maps or atlas should be left out — the minigames and all atlas windows"): the hub's windows and games fill too.
       `time.spot` is set per window draw by atlas-embed.js (`setSpot`): `grey` when the window shades something (its other states and countries turn grey, as the page's
       do round a selection; Find it and How far? keep the full colours), `present` when it draws no past year (today's countries take their slots) */
    time.spot = { grey: false, present: true, dim: false };
    const pageFill = () => !time.gameMask && !spotOff;
    const slotRGB = (i) => { const k = slotOf(i); return k < 0 ? null : root.AtlasGL.hex2rgb((histDark ? SLOT_NIGHT : SLOT_DAY)[k]); };
    /* ONE GREY (2026-12-05, the owner: "when states are greyed out, they all have the same shade of grey"): the grey was each slot's own luminance, so the five slots gave five
       greys; it is now the MEAN luminance of the theme's five slots, the same for every state, blended a quarter toward the land as before (`c` is ignored) */
    const greyOf = () => nightGame ? palette.land : countryGrey(histDark, palette.land);
    /* MONOCHROME (2026-12-05, the owner: "change all the colored country maps to the monochrome grey country maps (except when a state is highlighted)"): every state
       and country is the one grey, on the page and in every window and game; only the SELECTED state on the page shows its slot colour (the slots are still assigned, so a
       selection never paints two neighbours alike and its Poster keeps its deep colour). A window's own highlight is its tint (TINT_SEL, the war and members tints), not a slot. */
    const litBySel = (i) => !EMBED && time.selected >= 0 && ownEnt(i) === time.selected;
    const dimmedBySel = () => false;   // monochrome: ONE grey at the slot alpha everywhere — the page's past states, today's countries (setFaceBase) and every window alike (SLOT_DIM_ALPHA is no longer used)
    const slotColour = (i) => { if (!pageFill()) return null; const c = slotRGB(i); return c ? (litBySel(i) ? c : greyOf(c)) : null; };
    let debugFill = null;   // the suites only (test-atlas-review.js): a visible fill in place of the neutral, so a fold or a crack in a mesh can still be read off the pixels
    const entColour = (i) => time.gameMask ? (gameColourOf(i) || [0, 0, 0]) : gameColourOf(i) || warColourOf(i) || debugFill || slotColour(i) || (!EMBED && time.selected === i ? SEL_GOLD.rgb : palette.land);   // a war window: the states that did not fight are plain land, so a green or a red on the map is a side
    /* A STATE HAS NO FILL (2026-10-18 c; the owner's phone: "states, instead of having a grey hue, should have no hue at all"). Until now a state was the land colour at
       0.42 / 0.5 over the land — invisible on flat land, but a wash over the relief inside it, so a state looked greyer than the hills beside it. A state that no war tints,
       no game tints, no selection and no suite colours (`debugFill`) is BARE: uploadStyle gives it the mark-only alpha (BARE_ALPHA — the fill shader draws nothing,
       but the HIST stencil bit is still written, so the empty-land darkening still leaves it alone), and its coast stroke is a stencil write with the colour masked
       (atlas-gl.js). The land and the relief show through at full opacity; the border line stays. */
    const isBare = (i) => !time.gameMask && !gameColourOf(i) && !warColourOf(i) && (EMBED || time.selected !== i) && !debugFill && !(pageFill() && slotOf(i) >= 0);
    /* THE PERSONAL ATLAS SHOWS ONLY THE READER'S OWN POLITIES (2026-10-17; the owner's phone): a state no studied card links — flag 2 of the study layer, the one
       definition of "studied" (atlas/study.js) — is not named (the worker's study pass), not marked and not tappable (`tappable`, below). Until 2026-10-18 its face was
       still drawn, plain land with its border; since decision a of the owner's sixth look it is not alive at all in Personal (`aliveShown`, above): no face, no border,
       its ground the darker empty land. The Full Atlas and the plain Map name, mark and draw every state. */
    /* Find-it (atlas-embed.js): `layers.flat` draws every state of a year in the land colour with the modern borders' colour and width, and the outline's mask pass blacks the borders and the peoples out */
    function histBorderStyle() { if (!R.setHistoryBorderColor) return; R.setHistoryBorderColor(time.gameMask ? [0, 0, 0] : flatBorderOn ? palette.border : histBorderCss); if (R.setHistoryBorderWidth) R.setHistoryBorderWidth(flatBorderOn ? 0.9 : HIST_BORDER_W); if (R.setPresenceTheme) R.setPresenceTheme(time.gameMask ? false : histDark); }
    function restyleHist() { if (!time.hist || !time.view) return; time.view.faces = (time.onScreenAlive || []).map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: hatchOf(a.ent), tint: warRoleOf(a.ent), bare: isBare(a.ent) })); time.view.pfaces = presenceDraw(null, 1); uploadStyle(); }
    const hatchOf = (i) => (time.ents[i].kind === "contested" ? entColour(entityIndexOfId(time.ents[i].partners[1])) : null);
    const entityIndexOfId = (id) => { if (!time.entIndex) { time.entIndex = new Map(time.ents.map((e, i) => [e.id, i])); } const i = time.entIndex.get(id); return i == null ? -1 : i; };
    // the arcs of a set of faces as flags, one byte an arc (2b: a Set of tens of thousands of entries was a millisecond a year change)
    const arcFlags = (faces) => { const nA = time.hist ? time.hist.header.counts.arcs : 0; const f = new Uint8Array(nA); for (const a of faces) for (let k = time.faceArcOff[a.face]; k < time.faceArcOff[a.face + 1]; k++) f[time.faceArcs[k]] = 1; return f; };
    /* the alive set of a year: a binary search over each entity's steps */
    function aliveAt(y) {
      const out = [];
      for (const [ent, l] of time.stepsOf) { if (time.isPres[ent] || time.isFront[ent]) continue; let lo = 0, hi = l.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (l[m][1] < y) lo = m + 1; else if (l[m][0] > y) hi = m - 1; else { out.push({ face: l[m][2], ent, from: l[m][0], to: l[m][1] }); break; } } }
      return out;
    }
    /* THE PERSONAL ATLAS DRAWS ONLY THE STATES A STUDIED CARD DISCOVERED (2026-10-18, the owner's sixth look, decision a: "they should not appear at all in
       the Personal Atlas unless discovered through a card"). The alive set of a year is filtered to the entities with flag 2 of the study layer (atlas/study.js,
       the one definition of "studied") — so an undiscovered state has no face, no border, no period capital and no name, and its ground is EMPTY land: the
       darker land `drawHistoryDim` paints where no state is (docs/atlas.md §2 (b)). A nested or contested face is kept when any of its partners is the
       reader's. The Map and the Full Atlas draw every state of the year, as before. The Atlas page only: a card window and Find it have no reader. */
    const personalOnly = () => !EMBED && !!SU && ST.ready && ST.mode === "personal";
    const entMine = (i) => { const e = time.ents[i]; if (!e) return false; if (ST.flags.get(e.id) === 2) return true; return Array.isArray(e.partners) && e.partners.some((id) => ST.flags.get(id) === 2); };
    /* AN UNLINKED STATE (2026-12-05; history.bin `unlinked`, .claude/atlas-build/unlinked-series.json) is the Atlas PAGE's, on the Map and in the Full Atlas only: a hub —
       the card windows, Find it, the glossary's window — never draws or names one (the war slices do not carry them either), and Personal never does (no card, so no flag) */
    function aliveShown(y) { const all = aliveAt(y); if (EMBED) return time.unlinkedIds && time.unlinkedIds.length ? all.filter((a) => !time.ents[a.ent].unlinked) : all; return personalOnly() ? all.filter((a) => entMine(a.ent)) : all; }
    /* THE PERSONAL ATLAS'S PRESENT DAY (2026-10-18; the owner: "modern countries are states like any other"). The present-day country and admin-1 faces follow the same rule as a past year's states: a face
       is drawn plain only if a studied card discovered it (flag 2 of the study layer; an admin-1 face also when its country is the reader's), every other country's ground is the darker EMPTY land, and a
       border or admin-1 line is drawn only where a face of the reader's lies on a side of it — a border shared with a country the reader has not met is the met country's edge. The renderer gets two byte
       tables (`R.setPersonalPresent`: a byte a core face, a byte an arc) and `view.landDim` switches them on in a present year; the names and marks were already the reader's (the worker's gazetteer loop). */
    let arcFaceCSR = null, ppKey = "";
    /* SPOTLIGHT FOR THE PRESENT DAY (2026-12-04, second pass; the owner: "only the fonts updated" — the Atlas opens on today): every country of today takes one of the
       five slots, no two that share a border alike (neighbours off `arcFaceCSR`), an admin-1 face its country's, so a country reads as one; the page only, the present
       only (a past year draws its own states over the land), on the Personal Atlas a discovered country only. A selected country or unit keeps its colour and every other
       turns grey (`greyOf`), and `drawSelection` lifts it from its core rings. The renderer lays the colour at the slot alpha (`R.setFaceBase`). */
    let modernSlot = null, modernCountry = null, modernSelFace = -1;
    function modernSlots() {
      if (modernSlot || !header || !faceEntity || !arcFaceCSR) return modernSlot;
      const ents = header.entities, idx = new Map(); ents.forEach((e, i) => { if (e && e.id) idx.set(e.id, i); });
      const nF = faceEntity.length, country = new Int32Array(nF);
      for (let f = 0; f < nF; f++) { const ei = faceEntity[f], e = ents[ei], pi = e && e.parent ? idx.get(e.parent) : null; country[f] = pi != null ? pi : ei; }
      const nb = new Map(), add = (a, b) => { let q = nb.get(a); if (!q) nb.set(a, q = new Set()); if (b != null) q.add(b); };
      for (let f = 0; f < nF; f++) add(country[f]);
      const nA = arcFaceCSR.off.length - 1;
      for (let a = 0; a < nA; a++) { const s0 = arcFaceCSR.off[a], s1 = arcFaceCSR.off[a + 1]; for (let i = s0; i < s1; i++) for (let j = i + 1; j < s1; j++) { const x = country[arcFaceCSR.faces[i]], y = country[arcFaceCSR.faces[j]]; if (x !== y) { add(x, y); add(y, x); } } }
      const order = [...nb.keys()].sort((a, b) => nb.get(b).size - nb.get(a).size || a - b), slot = new Map();
      for (const i of order) {
        const used = new Set(); for (const j of nb.get(i)) if (slot.has(j)) used.add(slot.get(j));
        const pref = idHash(String((ents[i] && ents[i].id) || i)) % SLOT_DAY.length; let pick = pref;
        for (let t = 0; t < SLOT_DAY.length; t++) { const c = (pref + t) % SLOT_DAY.length; if (!used.has(c)) { pick = c; break; } }
        slot.set(i, pick);
      }
      modernCountry = country; modernSlot = slot; return slot;
    }
    function refreshModernBase() {
      if (!R.setFaceBase) return;
      const slots = (EMBED ? time.spot.present : time.present) && !spotOff ? modernSlots() : null;
      if (!slots) { R.setFaceBase(null); invalidate(); return; }
      const ents = header.entities, rgbs = (histDark ? SLOT_NIGHT : SLOT_DAY).map((h) => hexRGB01(h)), base = new Map(), pers = !EMBED && personalOnly();
      const selE = !EMBED && modernSelFace >= 0 ? faceEntity[modernSelFace] : -1, allGrey = EMBED && time.spot.grey;
      for (let f = 0; f < faceEntity.length; f++) {
        const k = slots.get(modernCountry[f]); if (k == null) continue;
        if (pers) { const e = ents[faceEntity[f]]; if (!(e && (ST.flags.get(e.id) === 2 || (e.parent && ST.flags.get(e.parent) === 2)))) continue; }
        const lit = !allGrey && selE >= 0 && (faceEntity[f] === selE || modernCountry[f] === selE);   // monochrome (2026-12-05): only the selected country keeps its slot
        /* an admin-1 unit (a face whose entity has a parent: the core's US, Chinese, Russian and British units) lies OVER its country's own face, and the renderer's tint pass
           lays both at the slot alpha, so those four countries read a tone apart from every other (2026-12-05, the owner on ps-071: "the modern UK and Russia areas displayed
           with a brighter filled in area than other countries"); the child keeps the colour for the opaque face pass, flagged `a1` so the tint pass lays it once, by the country */
        const c = lit ? rgbs[k] : greyOf(rgbs[k]), e = ents[faceEntity[f]];
        base.set(f, e && e.parent ? Object.assign(c.slice(), { a1: 1 }) : c);
      }
      R.setFaceBase(base, histDark ? SLOT_ALPHA_DARK : SLOT_ALPHA); invalidate();
    }
    const hexRGB01 = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255);
    function modernSelFaces() { if (EMBED || modernSelFace < 0 || !time.present || !faceEntity) return []; const selE = faceEntity[modernSelFace], out = []; for (let f = 0; f < faceEntity.length; f++) if (faceEntity[f] === selE) out.push(f); return out; }
    function refreshPersonalPresent() {
      refreshModernBase();
      if (EMBED || !R.setPersonalPresent) return;
      const on = !!(personalOnly() && header && faceEntity && arcFaceCSR);
      if (!on) { if (adm1.keep) { adm1.keep = null; adm1Style(); } if (ppKey) { ppKey = ""; R.setPersonalPresent(null); invalidate(); } return; }
      const nF = faceEntity.length, keep = new Uint8Array(nF), nA = arcFaceCSR.off.length - 1, arcMask = new Uint8Array(nA);
      for (let f = 0; f < nF; f++) { const e = header.entities[faceEntity[f]]; if (e && (ST.flags.get(e.id) === 2 || (e.parent && ST.flags.get(e.parent) === 2))) keep[f] = 1; }
      for (let a = 0; a < nA; a++) for (let k = arcFaceCSR.off[a]; k < arcFaceCSR.off[a + 1]; k++) if (keep[arcFaceCSR.faces[k]]) { arcMask[a] = 1; break; }
      /* the admin-1 slot (step 3): a studied unit of a country admin1.bin carries starts the file; once it is in, its discovered units (flag 2, or their country's) are its keep
         set (drawn by adm1Draw: the face, its inner lines, its share of the international border), so a discovered Indian state is outlined whole where India itself is undiscovered */
      let any = false; for (const [id, fl] of ST.flags) if (fl === 2 && /^adm1:/.test(id) && ADMIN1_FILE_BOXES[String(id.split(":")[1]).toUpperCase()]) { any = true; break; }
      if (any) ensureAdmin1();
      if (adm1.header && adm1.faceEntity) {
        const n1 = adm1.faceEntity.length, k1 = new Uint8Array(n1); let kept = 0;
        for (let f = 0; f < n1; f++) { const e = adm1.header.entities[adm1.faceEntity[f]]; if (e && (ST.flags.get(e.id) === 2 || (e.parent && ST.flags.get(e.parent) === 2))) { k1[f] = 1; kept++; } }
        adm1.keep = kept ? k1 : null; adm1Style();
      }
      ppKey = "on"; R.setPersonalPresent({ keep, arcMask }); invalidate();
    }
    /* ---- Phase 2c: the PEOPLES AND CULTURES (design §2.5; study.js decides what a presence IS and what the switch lets through) ---- */
    function AS2() { return root.AtlasStudy || null; }
    const presShown = (ent) => { if (time.isExt[ent]) return time.warRoles.has(time.ents[ent].id) || extInAnyShownWar(ent); if (EMBED && layers.peopleOnly) return String(layers.peopleOnly).split("|").indexOf(time.ents[ent].id) >= 0;   /* one id (a glossary window) or several, `|`-joined (a members window's groups, 2026-11-20) */ const a = AS2(); const id = time.ents[ent].id; return a ? a.peoplesShown(layers.peoples, PI.mode, id, PI.flags, time.linkedIds) : layers.peoples === "all" || (layers.peoples === "linked" && time.linkedIds.has(id)); };
    /* the presences alive in a year, in entity order (so the stipple angles never swap as a year changes) */
    function presAliveAt(y) {
      const out = [];
      for (const ent of time.presEnts) { const l = time.stepsOf.get(ent); if (!l) continue; let lo = 0, hi = l.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (l[m][1] < y) lo = m + 1; else if (l[m][0] > y) hi = m - 1; else { out.push({ face: l[m][2], ent, from: l[m][0], to: l[m][1] }); break; } } }
      return out;
    }
    const presAliveShown = (y) => presAliveAt(y).filter((a) => (time.isExt[a.ent] ? time.warRoles.has(time.ents[a.ent].id) : presShown(a.ent)));   // an extent is drawn only in a year it has a role
    /* a presence's stipple ink (2026-10-18: one neutral for all, the states' border ink — dark on a light theme, where the pass multiplies, light on a dark one, where it
       screens; until then each people had a hue of its own on a golden-angle wheel). Its stipple angle and pitch are still its own, so two overlapping peoples interleave their dots */
    const PRES_ANGLES = [45, 15, 75, 30, 60, 0, 22.5, 67.5];
    const PRES_TINT_WASH = 0.4;   // a card window's highlighted people (a members window's group, 2026-11-20: rm-630's Huns): its stipple and a soft wash in the highlight's colour, as a state's tint
    const WAR_WASH = 0.5;   // an authored extent: a flat soft wash in its side's tint (alpha at the solid centre; the mesh fades it to nothing at the edge)
    function presHue(ent) {
      if (EMBED && layers.flat) return palette.border;   // Find-it's area round: peoples and cultures are one neutral stipple in the modern border colour (no state, and no people, is told from another by its colour)
      void ent; return presInk;
    }
    /* 4 / 0b: the monthly maps of 1939–42 have a frame (atlas-gl.js FRAME); a front face of that era fades to nothing at it. The plates are monthly while their date is on or before FRAME_LAST. */
    const FRAME_LAST = 19421231;
    function frontFrameNow() { const A = AS2(), d = curFrontDate(); if (!A || d == null) return false; const ps = A.platesAt(time.frontPlates, d); return ps.length > 0 && ps.every((p) => A.dateInt(p.date) <= FRAME_LAST); }
    function presenceDraw(fadeFrom, tNow) {
      const out = [], frontFrame = frontFrameNow();
      const one = (a, fade) => { if (time.isFront[a.ent]) { const set = (time.ents[a.ent].front && time.ents[a.ent].front.set) || ""; out.push({ face: a.face, rgb: /^axis/.test(set) ? warRGB.loser : warRGB.victor, front: true, frame: frontFrame, wash: /occupied/.test(set) ? FRONT_WASH.occupied : /^allied/.test(set) ? FRONT_WASH.alliedHeld : FRONT_WASH.held, dotA: 0, fade }); return; } if (time.isExt[a.ent]) { const c = warColourOf(a.ent) || warRGB.loser; out.push({ face: a.face, rgb: c, ext: true, wash: WAR_WASH, dotA: 0, fade }); return; } const k = time.presEnts.indexOf(a.ent); const tint = EMBED && !layers.flat && time.gameTints ? time.gameTints.get(time.ents[a.ent].id) : null; out.push({ face: a.face, rgb: tint ? [tint[0], tint[1], tint[2]] : !EMBED && time.selected === a.ent ? SEL_GOLD.rgb : presHue(a.ent), angle: PRES_ANGLES[k % PRES_ANGLES.length], pitch: 1 + 0.07 * (k % 3), phase: [k * 2.7, k * 1.9], dotA: tint || time.selected === a.ent ? 0.9 : null, wash: tint ? PRES_TINT_WASH : undefined, fade }); };   // the selected people: its stipple in the selection's gold (2026-10-18)
      const fromSet = fadeFrom ? new Set(fadeFrom.map((a) => a.face)) : null;
      for (const a of time.pOnScreen || []) one(a, fromSet && !fromSet.has(a.face) ? tNow : 1);
      if (fromSet) for (const a of fadeFrom) if (!time.pSet.has(a.face)) { one(a, 1 - tNow); out[out.length - 1].fading = true; }   // fading: last year's presence — not a cover for the darkening
      return out;
    }
    /* the Peoples switch or the study mode moved: the alive presences of the year change, so the year is applied again (meshes, labels, change years) */
    function refreshPresence() { if (!time.hist || !time.hist.ready) return; applyYear(time.year, { force: true, why: "peoples" }); }
    /* ---- Phase 2d: the FRONT LINE (event faces dated to the day; study.js does the arithmetic) ---- */
    const frontShown = () => time.frontOn;   // a war window whose card owns the front (`setWindowFront`); the Atlas page draws none (2026-10-19)
    let autoFrontYear = null, autoFrontVal = null;   // 0d: autoFrontDate walks every plate; the answer for a year never changes while the plates do not
    const curFrontDate = () => { const A = AS2(); if (!A || !time.frontPlates.length) return null; if (time.frontDate != null && Math.floor(time.frontDate / 10000) === time.year) return time.frontDate; if (autoFrontYear !== time.year) { autoFrontVal = A.autoFrontDate(time.frontPlates, time.year); autoFrontYear = time.year; } return autoFrontVal; };
    function frontAliveAt(d) {
      const out = []; if (d == null) return out;
      for (const ent of time.frontEnts) {
        if (!frontShown(ent)) continue;
        const l = time.stepsOf.get(ent); if (!l) continue;
        let lo = 0, hi = l.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (l[m][1] < d) lo = m + 1; else if (l[m][0] > d) hi = m - 1; else { out.push({ face: l[m][2], ent, from: l[m][0], to: l[m][1] }); break; } }
      }
      return out;
    }
    const FRONT_WASH = { held: 0.42, occupied: 0.26, alliedHeld: 0 };   // a held side's ground is tinted more than the ground it occupies. The Allies' own ground is not washed (2026-10-22): the states of the side already tint it, and the wash only showed where each source map ends (a slanted rectangle across the Soviet Union, a block over Mongolia and China)
    /* ---- Phase 4, 0c: DISPLAY-NAME OVERRIDES (atlas/data/polity-names.js, from polity-names.json) ----
       Cliopatria names a row once for its whole span; where Wikidata dates a different name for the same ground (the Kingdom of Hungary from 1920, the Federal State of Austria from 1934),
       the row shows that name in those years. Only the display string moves — the id, the faces and the steps are untouched — so `row.name` and `row.key` are set as the year is applied,
       and the worker is given the same table for the labels. The Cliopatria name stays an alias of the row, and so does every override name (a search finds the row by either). */
    time.polityNames = null;
    function nameIn(id, y, base) { const l = time.polityNames && time.polityNames[id]; if (l) for (const o of l) if (y >= o[0] && y <= o[1]) return o[2]; return base; }
    function loadPolityNames() {
      if (time.polityNames || time.namesLoading) return; time.namesLoading = true;
      loadScript(opts.namesUrl || "atlas/data/polity-names.js").then(() => {
        const T = root.ATLAS_POLITY_NAMES; time.namesLoading = false; if (!T || !T.names) return;
        time.polityNames = T.names; time.nameEvidence = T.evidence || {};
        for (const [id, l] of Object.entries(T.names)) { const row = G.byId.get(id); if (row) for (const o of l) { const k = fold(o[2]); if (row.akeys.indexOf(k) < 0) row.akeys.push(k); } }
        postToWorker({ type: "polity-names", names: T.names });
        applyNames(time.year); requestLayout("names", true);
      }).catch((e) => { time.namesLoading = false; if (typeof console !== "undefined") console.warn("atlas2 polity names failed: " + (e && e.message || e)); });
    }
    function applyNames(y) {
      if (!time.polityNames) return;
      for (const id of Object.keys(time.polityNames)) {
        const row = G.byId.get(id); if (!row) continue; const e = time.ents[row.ent]; if (!e && row.nameBase == null) row.nameBase = row.name; const nm = nameIn(id, y, e ? e.name : row.nameBase);   // a registry row (the IJsselmeer's lake, 2026-10-18) keeps its own name for the years the table says nothing about
        if (row.name !== nm) { row.name = nm; row.key = fold(nm); if (typeof cardRow !== "undefined" && cardRow === row && cardOpen) cardTitle.textContent = nm; }
      }
    }
    /* ---- Phase 2d: the WARS (atlas/data/wars.js; study.js does the arithmetic) ---- */
    const extInAnyShownWar = (ent) => { const ws = time.extWars.get(time.ents[ent].id); return !!ws && ws.some((w) => time.warShown.has(w)); };
    function loadWars() {
      if (time.wars || time.warLoading || time.warFailed || !FILE_OK_WARS()) return;
      time.warLoading = true;
      loadScript(opts.warsUrl || "atlas/data/wars.js").then(() => {
        if (disposed) return;
        const W = root.ATLAS_WARS; time.warLoading = false;
        if (!W || !W.wars) { time.warFailed = true; return; }
        time.wars = W.wars; time.extWars = new Map();
        for (const [id, w] of Object.entries(W.wars)) for (const k of ["v", "l"]) { const x = w[k] && w[k].x; if (x) { let l = time.extWars.get(x); if (!l) time.extWars.set(x, l = []); l.push(id); } }
        refreshWars();
      }).catch((e) => { time.warLoading = false; time.warFailed = true; if (typeof console !== "undefined") console.warn("atlas2 wars table failed: " + (e && e.message || e)); });
    }
    const FILE_OK_WARS = () => true;
    /* the war drawn: only the one a card window chose (`focusWar`, from atlas-embed.js); then the year is applied again (the tints, the washes). Since 2026-10-19 the Atlas page draws no war: there is no switch, no study mode and no deep link that picks one. */
    function computeWarShown() {
      time.warShown = time.warFocus && time.wars && time.wars[time.warFocus] ? new Set([time.warFocus]) : new Set();
    }
    function refreshWars() {
      computeWarShown();
      if (!time.hist || !time.hist.ready) return;
      applyYear(time.year, { force: true, why: "wars" });
    }
    function computeWarRoles(y) {
      const A = AS2(); if (!A || !time.wars || !time.warShown.size) { if (time.warRoles.size) time.warRoles = new Map(); time.warKey = ""; return; }
      time.warRoles = A.warRoles(time.wars, time.warShown, y);
      let k = ""; for (const [id, r] of time.warRoles) k += id + ":" + r.role + ";";
      time.warKey = k;
    }
    var peoplesNoteText = null;
    function reflectPeoplesNote() {
      if (!timeReady) return;   // the legend is reflected once at mount, before the time block below exists
      const el2 = sheet.querySelector(".atlas2-peoples-note"); if (!el2) return;
      const a = AS2(); const t = a ? a.peoplesNote(layers.peoples, PI.mode, time.hist && time.hist.ready ? (time.palive || []).filter((a) => !time.isExt[a.ent]).length : null) : "";
      if (t !== peoplesNoteText) { peoplesNoteText = t; el2.textContent = t; }
    }
    /* a face is ON SCREEN when its bounding cap meets the view's disc (a superset of the faces with a vertex in view) — the set the
       renderer draws, the meshes it asks for and the arc table it fills since 2b: at full scale a year has tens of faces alive the
       world over, and a Mediterranean view owes nothing to the Han dynasty's mesh or the Inca's borders */
    const viewAngleNow = () => Math.min(Math.PI / 2, (Math.hypot(cssW, cssH) / 2 + 80) / view.radius) + 0.02;
    const faceOnScreen = (fi, viewAngle) => { const rot = view.rot; const d = Math.max(-1, Math.min(1, time.faceCap[4 * fi] * rot[6] + time.faceCap[4 * fi + 1] * rot[7] + time.faceCap[4 * fi + 2] * rot[8])); return Math.acos(d) - time.faceCap[4 * fi + 3] <= (viewAngle != null ? viewAngle : viewAngleNow()); };
    /* the change years of the faces on screen ([ and ]; drawn as the rail's ticks until 2026-10-18, decision c) */
    function changeYearsOnScreen() {
      if (!time.faceCap) return [];
      const rot = view.rot, viewAngle = Math.min(Math.PI / 2, (Math.hypot(cssW, cssH) / 2 + 80) / view.radius) + 0.02;
      const visEnt = new Set(), onScreen = [];
      for (const [ent, l] of time.stepsOf) { if (time.isFront[ent]) continue; const pres = time.isPres[ent]; if (pres && !presShown(ent)) continue; for (const st of l) { const fi = st[2]; const d = Math.max(-1, Math.min(1, time.faceCap[4 * fi] * rot[6] + time.faceCap[4 * fi + 1] * rot[7] + time.faceCap[4 * fi + 2] * rot[8])); if (Math.acos(d) - time.faceCap[4 * fi + 3] <= viewAngle) { visEnt.add(ent); if (!pres && st[0] <= time.year && st[1] >= time.year) onScreen.push(fi); } } }   // a people's steps tick like a state's (2c) once the switch lets it through; only a state counts for the "no state is mapped" note
      const ys = new Set();
      for (const ent of visEnt) for (const st of time.stepsOf.get(ent)) { ys.add(st[0]); if (st[1] + 1 <= TODAY) ys.add(st[1] + 1); }
      ys.add(PRESENT_YEAR);
      time.onScreen = onScreen;
      return [...ys].filter((y) => y >= RAIL_FROM && y <= TODAY).sort((a, b) => a - b);
    }
    /* A STEPPED YEAR'S LAYOUT AND ADDRESS WAIT FOR THE FRAME (Phase 4c, task 0d). A year change that is not a drag — a step, a jump, the pin's release — asked for its
       layout at once, which measures the controls (`chromeRects`) and writes the address. Those reads come straight after `applyYear` has written the rail's pin
       and year, so the browser had to lay the page out again inside the call: 1.4–2.2 ms against 0.2 ms on a clean page, and 0.8 ms for `replaceState`, the whole
       of the 3.1–4.3 ms p95 the gate read (13 of 172 changes in a scrub, every one of them the tail). The same two steps now run once at the start of the next
       frame — where the frame's own layout was due anyway, and several changes in one frame make one request — with a timer behind it for a hidden tab. */
    let yearFlush = 0, yearFlushTimer = 0;
    function yearFlushLater() {
      if (EMBED || yearFlush) return;
      const run = () => { if (!yearFlush) return; yearFlush = 0; clearTimeout(yearFlushTimer); if (disposed) return; requestLayout("year", true); writeHash(false); };
      yearFlush = requestAnimationFrame(run);
      yearFlushTimer = setTimeout(() => { cancelAnimationFrame(yearFlush); run(); }, 120);
    }
    /* THE YEAR: the alive set, the style tables, the meshes wanted (and the look-ahead), the layout */
    function applyYear(y, o) {
      hideSearchNote();   // a note that says a polity is not on the map in the OLD year is stale
      o = o || {};
      const t0 = performance.now();
      y = clampYear(y);
      const wasPresent = time.present;
      time.dir = y >= time.lastYear ? 1 : -1; time.lastYear = time.year; time.year = y;
      time.present = y >= PRESENT_YEAR;
      if (wasPresent !== time.present) { reflectLayers(); refreshModernBase(); }
      applyNames(y);
      if (!time.present && !histStarted) ensureHistory();
      railPin.setAttribute("aria-valuenow", String(y)); railPin.setAttribute("aria-valuetext", fmtYear(y));
      railPin.style.left = (railX(y) * 100) + "%";
      if (document.activeElement !== railYear) railYear.value = fmtYear(y);
      if (time.hist) {
        const tq = performance.now(); computeWarRoles(y); const alive = aliveShown(y); if (time.frontDate != null && Math.floor(time.frontDate / 10000) !== y) time.frontDate = null; const pVis = (time.presEnts.length ? presAliveShown(y) : []).concat(time.frontEnts.length ? frontAliveAt(curFrontDate()) : []); time.yearQuery.push(performance.now() - tq); if (time.yearQuery.length > 600) time.yearQuery.shift();   // the query alone (2b): what the 5 ms rule names — the presences' too (2c)
        const key = alive.map((a) => a.face).join(",") + (pVis.length ? "|" + pVis.map((a) => a.face).join(",") : "") + (time.warKey ? "#" + time.warKey : "");
        const changed = key !== time.aliveKey;
        if (changed) {
          const prevFaces = time.onScreenAlive || [], prevP = time.pOnScreen || [];
          time.palive = pVis; time.pSet = new Set(pVis.map((a) => a.face)); time.pKey = pVis.map((a) => a.face).join(",");
          time.aliveKey = key; time.alive = alive; assignSlots(alive); time.aliveSet = new Set(alive.map((a) => a.face)); time.aliveEnt = new Set(alive.concat(pVis).map((a) => time.ents[a.ent].id));
          const va = viewAngleNow(); time.onScreenAlive = alive.filter((a) => faceOnScreen(a.face, va)); time.onScreenKey = key + "@" + onScreenKey;
          time.aliveArcs = arcFlags(time.onScreenAlive);
          time.pOnScreen = pVis.filter((a) => faceOnScreen(a.face, va));
          // the crossfade: when stepping or playing, never while the pin is dragged, never under reduced motion
          if (!o.drag && !reducedNow() && prevFaces.length + alive.length + prevP.length + time.pOnScreen.length && o.why !== "meta" && o.why !== "ready" && o.why !== "peoples") { time.fade = { from: prevFaces, fromP: prevP, fromArcs: time.prevArcs || null, t0: performance.now() }; } else time.fade = null;
          time.prevArcs = time.aliveArcs;
          wantMeshes(time.onScreenAlive.map((a) => a.face).concat(time.pOnScreen.map((a) => a.face)), true);
          if (!o.drag) lookAhead();
        }
        if (changed || time.fade || wasPresent !== time.present || o.force) uploadStyle(changed ? 1 : 1);
        time.view = { faces: time.onScreenAlive.map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: hatchOf(a.ent), tint: warRoleOf(a.ent), bare: isBare(a.ent) })), pfaces: presenceDraw(time.fade ? time.fade.fromP : null, 0), present: time.present, strokePx: 0 };
        time.capitals = (time.hist.header.cities || []).filter((c) => c.from <= y && c.to >= y && alive.some((a) => time.ents[a.ent].id === c.entity)).map((c) => ({ entity: c.entity, name: c.name, lon: c.lon, lat: c.lat }));
        refreshOnScreen();   // the change years and the note: rebuilt only when the alive set or the view changed (not on every year of a scrub)
        if (changed) reflectPeoplesNote();
      } else { time.view = { faces: [], pfaces: [], present: time.present, strokePx: 0 }; if (!histStarted || time.failed) railNote.hidden = true; }
      if (wasPresent !== time.present) { if (sel.id && !G.byId.get(sel.id)?.hist && !time.present) clearSelection(); }
      if (!o.drag && !o.noStore && !time.touring && !EMBED) { try { localStorage.setItem(YEAR_KEY, String(y)); } catch (e) {} }
      plan(); invalidate();
      if (o.why === "play") { const now = performance.now(); if (now - (time.lastPlayLayout || 0) > 500) { time.lastPlayLayout = now; requestLayout("year", true); } else requestLayout("year"); writeHash(false); }   // playing: a layout twice a second at most (one per frame starved the frame on a software rasteriser)
      else if (!o.drag) { yearFlushLater(); if (o.why !== "peoples") announce(fmtYear(y)); }   // the Peoples switch re-applies the year: it is not a year change to a screen reader
      else requestLayout("year");
      const ms = performance.now() - t0; time.yearChange.push(ms); if (time.yearChange.length > 600) time.yearChange.shift();
    }
    /* the style tables: a texel per face (colour, alpha) and per arc (alpha); the crossfade writes both sets with their alphas */
    function uploadStyle() {
      if (!time.hist || !time.faceEntity) return;
      const nF = time.faceEntity.length, nA = time.hist.header.counts.arcs;
      if (!time.style || time.style.length < Math.ceil(nF / 256) * 256 * 4) time.style = new Uint8Array(Math.max(1, Math.ceil(nF / 256)) * 256 * 4);
      if (!time.arcTab || time.arcTab.length < Math.ceil(nA / 256) * 256) time.arcTab = new Uint8Array(Math.max(1, Math.ceil(nA / 256)) * 256);   // one byte an arc (R8; 2b): a quarter of the upload a year change used to make
      time.style.fill(0); time.arcTab.fill(0);
      const dark = histDark; const base = dark ? HIST_FILL_ALPHA_DARK : HIST_FILL_ALPHA;
      let tNow = 1; if (time.fade) tNow = Math.min(1, (performance.now() - time.fade.t0) / FADE_MS);
      const put = (fi, alphaScale) => { const ent = time.faceEntity[fi]; const c = entColour(ent); const gc = gameColourOf(ent); const slotted = !gc && !debugFill && !warColourOf(ent) && pageFill() && slotOf(ent) >= 0; const a = isBare(ent) ? BARE_ALPHA : slotted ? (dark ? SLOT_ALPHA_DARK : SLOT_ALPHA) * (dimmedBySel(ent) ? SLOT_DIM_ALPHA : 1) * alphaScale : time.gameMask ? alphaScale : gc && gc.length > 3 ? gc[3] * alphaScale : (time.selected === ent ? SEL_GOLD.a : base) * alphaScale * (warRoleOf(ent) === 1 || warRoleOf(ent) === 2 ? WAR_FILL_BOOST : 1) * (gc ? 1.7 : 1); const o = 4 * fi; time.style[o] = Math.round(c[0] * 255); time.style[o + 1] = Math.round(c[1] * 255); time.style[o + 2] = Math.round(c[2] * 255); time.style[o + 3] = Math.max(time.style[o + 3], Math.round(a * 255)); };
      if (time.fade) for (const a of time.fade.from) if (!time.aliveSet.has(a.face)) put(a.face, 1 - tNow);
      for (const a of (time.onScreenAlive || time.alive)) put(a.face, time.fade ? tNow : 1);
      const alive = time.aliveArcs, from = time.fade ? time.fade.fromArcs : null, aOn = Math.round((time.fade ? tNow : 1) * 255), aOff = Math.round((1 - tNow) * 255);
      if (alive) { for (let ai = 0; ai < nA; ai++) { if (alive[ai]) time.arcTab[ai] = aOn; else if (from && from[ai]) time.arcTab[ai] = aOff; } }
      R.setHistoryStyle(nF, time.style); R.setHistoryArcTable(nA, time.arcTab);
    }
    function fadeStep(t) {
      if (!time.fade) return;
      const u = (t - time.fade.t0) / FADE_MS;
      // the fading faces stay in the draw list until the fade ends
      const fromFaces = time.fade.from.filter((a) => !time.aliveSet.has(a.face)).map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: null, fading: true, bare: isBare(a.ent) }));   // fading: last year's face — its land is empty for the darkening pass
      if (time.view) { time.view.faces = (time.onScreenAlive || []).map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: hatchOf(a.ent), tint: warRoleOf(a.ent), bare: isBare(a.ent) })).concat(fromFaces); time.view.pfaces = presenceDraw(time.fade.fromP, Math.min(1, u)); }
      uploadStyle();
      if (u >= 1) { time.fade = null; if (time.view) { time.view.faces = (time.onScreenAlive || []).map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: hatchOf(a.ent), tint: warRoleOf(a.ent), bare: isBare(a.ent) })); time.view.pfaces = presenceDraw(null, 1); } uploadStyle(); }
    }
    /* the meshes: ask the worker for what the year needs at the view's level, keep an LRU on the GPU */
    // the history level: the resident level, one coarser while a gesture (a pan, a scrub) runs at stage ≥ 1 — the fills are masked by the
    // land stencil at full resolution either way, and a software rasteriser pays per triangle and per segment, not per pixel (measured)
    const histLevelNow = () => Math.max(0, Math.min(2, view.level) - (stage >= 1 && !STATIC2D && gestureLive() ? 1 : 0));
    function wantMeshes(faces, urgent) {
      if (!time.hist) return;
      const level = histLevelNow();
      const need = faces.filter((fi) => !time.resident.has(fi + ":" + level) && !time.wanted.has(fi + ":" + level));
      if (!need.length) return;
      for (const fi of need) time.wanted.add(fi + ":" + level);
      time.pending++;
      postToWorker({ type: "history-faces", level, faces: need, seq: ++time.seq, urgent: !!urgent });
    }
    function lookAhead() {
      // the next change year in the direction of the scrub or the playback: its faces are asked for after the year's own
      const ys = time.changeYears.length ? time.changeYears : changeYearsOnScreen();
      const next = time.dir > 0 ? ys.find((y) => y > time.year) : ys.slice().reverse().find((y) => y < time.year);
      if (next == null) return;
      const va = viewAngleNow(); wantMeshes(aliveShown(next).concat(time.presEnts.length ? presAliveShown(next) : []).filter((a) => faceOnScreen(a.face, va)).map((a) => a.face), false);
    }
    function onHistoryFaces(m) {
      time.pending = Math.max(0, time.pending - 1);
      bracket(() => { for (const mesh of m.meshes) { const key = mesh.face + ":" + mesh.level; time.wanted.delete(key); R.setHistoryMesh(key, mesh); time.resident.add(key); if (time.restAsked) time.restAsked.delete(key); time.lru.push(key); const b = mesh.pos.byteLength + mesh.idx.byteLength + (mesh.coast ? mesh.coast.byteLength : 0); time.meshBytes.set(key, b); time.meshTotal += b; } }, "histMesh");
      for (const fi of m.faces || []) time.wanted.delete(fi + ":" + m.level);
      // the LRU, by bytes: drop the oldest meshes the year does not draw until the resident set fits this renderer’s budget
      const evicted = []; let spins = 0;
      while (time.meshTotal > meshBudget && time.lru.length && spins++ < time.lru.length * 2) { const key = time.lru.shift(); const fi = Number(key.split(":")[0]); if (time.aliveSet.has(fi) || time.pSet.has(fi)) { time.lru.push(key); continue; } R.dropHistoryMesh(key); time.resident.delete(key); if (time.restAsked) time.restAsked.delete(key); time.meshTotal -= time.meshBytes.get(key) || 0; time.meshBytes.delete(key); evicted.push(key); }
      if (evicted.length) postToWorker({ type: "history-evict", keys: evicted });
      invalidate();
    }
    const historySettled = () => !histStarted || time.failed || (!!time.hist && time.hist.ready && (time.onScreenAlive || []).concat(time.pOnScreen || []).every((a) => time.resident.has(a.face + ":" + Math.min(2, view.level))));
    /* ---- the rail ---- */
    /* NO TICKS (2026-10-18; the owner's phone, decision c: "on the timeline are a number of vertical lines at seemingly random places along the
       line — there should not be any"). The rail drew, on a canvas under the pin, a tick at every CHANGE YEAR of what is on screen — the years at
       which a state, a people or a war on the screen begins or ends (`changeYearsOnScreen`, bucketed to the width since Phase 3a) — and eleven
       larger marks at the epochs of the rail's knee (10,000 BCE … 2000 CE). To a reader they were lines at random places. The track is now a
       plain line (CSS, `.atlas2-rail-track::before`) with the pin; nothing else is drawn along it. The change years STAY as data: `[` and `]`
       (`stepChange`) still jump to the previous and next one, and the "no state is mapped" note still reads them. */
    function stepChange(dir) {
      if (!time.hist) { ensureHistory(); if (dir < 0 && time.present) setYear(PRESENT_YEAR - 1); return; }   // the file loads on the first step back (2b); the change years follow once it is in
      const ys = time.changeYears.length ? time.changeYears : changeYearsOnScreen();
      const next = dir > 0 ? ys.find((y) => y > time.year) : ys.slice().reverse().find((y) => y < time.year);
      if (next != null) setYear(next);
    }
    function setYear(y, o) { stopPlay(); applyYear(y, o); }
    // dragging the pin, with the magnifier: the pointer's x maps through the knee; a pointer lifted more than 30 px above the
    // rail enters FINE mode — one year per 3 px of travel from the year where it left the rail — for one-year precision on
    // a phone, where the coarse scale is a decade a pixel
    let railDrag = null;
    const railYearFromX = (clientX, rect) => { const r = rect || railTrack.getBoundingClientRect(); return clampYear(railYearAt(Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width))))); };
    railTrack.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault(); stopPlay();
      try { railTrack.setPointerCapture(e.pointerId); } catch (x) {}
      const y = railYearFromX(e.clientX);
      const rect0 = railTrack.getBoundingClientRect();
      railDrag = { id: e.pointerId, fine: false, fineX: 0, fineY: y, railTop: rect0.top, rect: rect0 };   // the track's box, measured once: a measure after a style write forces a layout on every move
      time.dragging = true; railMag.hidden = false; railPin.classList.add("atlas2-rail-live");
      applyYear(y, { drag: true }); showMag(y, false);
      railPin.focus({ preventScroll: true });
    });
    railTrack.addEventListener("pointermove", (e) => {
      if (!railDrag || e.pointerId !== railDrag.id) return;
      const above = railDrag.railTop - e.clientY;
      let y;
      if (above > 30) { if (!railDrag.fine) { railDrag.fine = true; railDrag.fineX = e.clientX; railDrag.fineY = time.year; } y = clampYear(railDrag.fineY + Math.round((e.clientX - railDrag.fineX) / 3)); }
      else { railDrag.fine = false; y = railYearFromX(e.clientX, railDrag.rect); }
      if (y !== time.year) applyYear(y, { drag: true });
      showMag(y, railDrag.fine);
    });
    const endRailDrag = (e) => { if (!railDrag || (e && e.pointerId !== railDrag.id)) return; railDrag = null; time.dragging = false; railMag.hidden = true; railPin.classList.remove("atlas2-rail-live"); applyYear(time.year, { force: true }); touched(); };
    railTrack.addEventListener("pointerup", endRailDrag); railTrack.addEventListener("pointercancel", endRailDrag);
    function showMag(y, fine) {
      railMag.textContent = fmtYear(y) + (fine ? " · fine" : "");
      // Keep the whole date in the box at either end without measuring text on every pointer move.
      const width = railDrag.rect.width, x = railX(y) * width;
      railMag.style.left = x + "px";
      railMag.style.transform = "translateX(clamp(" + (-x) + "px, -50%, calc(" + (width - x) + "px - 100%)))";
    }
    railPin.addEventListener("keydown", (e) => {
      let used = true;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") setYear(time.year - (e.shiftKey ? 10 : 1));
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") setYear(time.year + (e.shiftKey ? 10 : 1));
      else if (e.key === "PageDown") setYear(time.year - 100); else if (e.key === "PageUp") setYear(time.year + 100);
      else if (e.key === "Home") setYear(RAIL_FROM); else if (e.key === "End") setYear(TODAY);
      else if (e.key === "[") stepChange(-1); else if (e.key === "]") stepChange(1);
      else if (e.key === " " || e.key === "Enter") togglePlay();
      else used = false;
      if (used) e.preventDefault();
    });
    /* THE ARROWS STEP BY THE SPEED (2026-12-10, on request: "the go back/forward buttons, when clicked, should jump back however many years the user has
       set the middle button to"): ‹ and › move the year by the years-per-second the speed menu shows (25/s → 25 years); [ and ] still step to the
       previous and next change year. */
    function stepBy(dir) {
      if (!time.hist) ensureHistory();
      const n = Number(time.speed) || 25, y = clampYear(time.year + dir * n);
      if (y !== time.year) setYear(y);
    }
    el.querySelector(".atlas2-rail-prev").addEventListener("click", () => stepBy(-1));
    el.querySelector(".atlas2-rail-next").addEventListener("click", () => stepBy(1));
    const commitYearInput = () => { const y = parseYear(railYear.value); if (y == null) { railYear.classList.add("atlas2-rail-bad"); railYear.setAttribute("aria-invalid", "true"); return false; } railYear.classList.remove("atlas2-rail-bad"); railYear.removeAttribute("aria-invalid"); setYear(y); return true; };
    railYear.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (commitYearInput()) railYear.blur(); } else if (e.key === "Escape") { railYear.value = fmtYear(time.year); railYear.blur(); } });
    railYear.addEventListener("change", commitYearInput);
    railYear.addEventListener("blur", () => { if (!commitYearInput()) railYear.value = fmtYear(time.year); });
    /* playback: every year, at the chosen speed; the counter ticks every year, the map changes only at steps */
    function togglePlay() { if (time.playing) stopPlay(); else startPlay(); }
    function startPlay() { tourStop(); if (time.year >= TODAY) applyYear(RAIL_FROM, { why: "play" }); time.playing = true; time.playY = time.year; time.playT = 0; railPlay.setAttribute("aria-pressed", "true"); railPlay.title = "Pause"; railPlay.setAttribute("aria-label", "Pause"); invalidate(); }
    function stopPlay() { if (!time.playing) return; time.playing = false; railPlay.setAttribute("aria-pressed", "false"); railPlay.title = "Play every year"; railPlay.setAttribute("aria-label", "Play"); applyYear(time.year, { force: true }); }
    function playStep(t) {
      if (!time.playT) { time.playT = t; return; }
      const dt = Math.min(250, t - time.playT); time.playT = t;
      time.playY += time.speed * dt / 1000;
      const y = Math.floor(time.playY);
      if (y !== time.year) { if (y >= TODAY) { applyYear(TODAY, { why: "play" }); stopPlay(); return; } applyYear(y, { why: "play" }); }
    }
    railPlay.addEventListener("click", togglePlay);
    railSpeed.addEventListener("change", () => { time.speed = Number(railSpeed.value) || 25; });
    // the initial year: the deep link's, else the last used, else today
    { let y = null; if (!EMBED) try { const v = localStorage.getItem(YEAR_KEY); if (v != null && v !== "" && isFinite(Number(v))) y = clampYear(Number(v)); } catch (e) {} time.year = y == null ? TODAY : y; time.lastYear = time.year; time.present = time.year >= PRESENT_YEAR; reflectLayers(); railPin.style.left = (railX(time.year) * 100) + "%"; railYear.value = fmtYear(time.year); railPin.setAttribute("aria-valuenow", String(time.year)); railPin.setAttribute("aria-valuetext", fmtYear(time.year)); }

    /* ================= Phase 1c: names, picking, the place card, search, deep links, the keyboard =================
       (docs/atlas-v2-design.md §2.6, §2.8, §2.9 and §7 "Phase 1c — as built"; the worker's half is in atlas-worker.js) */
    const G = { rows: [], byId: new Map(), byRiver: new Map(), ready: false };
    const L = { placed: [], marks: [], live: [], ln: 0, markGroups: [], markIndex: new Map(), mA: null, lastMarkMs: 0, candidates: 0, cap: 0, seq: 0, lastLayoutMs: 0, lastDrawMs: 0, keyIds: "" };
    const STYLE_BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s]));
    let gazStarted = false, gazInWorker = false, faceOfEntity = null, entityIndexById = null, pendingPlace = null, pendingFly = false, pendingZoom = 0, focusId = null, flying = null, lastWrittenHash = null;
    const sel = { id: null, stack: [], index: 0, at: null, t: 0 };
    const layoutWaiters = [];
    const reduced = () => { try { return H.reducedMotion ? !!H.reducedMotion() : matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

    /* ---- the gazetteer: a plain script assigning window.ATLAS_GAZETTEER, read here and posted to the worker ---- */
    /* ROWS THE ATLAS NEVER SHOWS (2026-12-10, on request: "'Mainland Southeast Asia' should not appear on the Atlas. Same for Greater Sunda
       Islands, Malay Archipelago"). Taken out of the table as it is read, before anything indexes it — not drawn, not searchable, not
       tappable — because rebuilding gazetteer.js needs the whole source pipeline. `within` stores a row's container as its index + 1, so it
       is renumbered after the cut (a row inside a dropped one gets 0). Idempotent: a second read finds nothing to cut. */
    const GAZ_DROP = new Set(["reg:1159104331", "reg:1159104287", "reg:1159104599"]);   // Mainland Southeast Asia, Greater Sunda Islands, Malay Archipelago
    function dropGazRows(T) {
      const ic = T.cols.indexOf("id"), wc = T.cols.indexOf("within");
      if (ic < 0 || !T.rows.some((r) => GAZ_DROP.has(r[ic]))) return;
      const newIdx = new Array(T.rows.length); let n = 0;
      T.rows.forEach((r, i) => { newIdx[i] = GAZ_DROP.has(r[ic]) ? -1 : n++; });
      T.rows = T.rows.filter((r) => !GAZ_DROP.has(r[ic]));
      if (wc >= 0) for (const r of T.rows) { const w = r[wc]; if (typeof w === "number" && w > 0) r[wc] = newIdx[w - 1] >= 0 ? newIdx[w - 1] + 1 : 0; }
    }
    function startGazetteer() {
      gazStarted = true;
      const t = performance.now();
      loadScript(gazetteerUrl).then(() => {
        const T = root.ATLAS_GAZETTEER;
        if (!T || !Array.isArray(T.rows) || !Array.isArray(T.cols)) throw new Error("no table");
        dropGazRows(T);
        G.rows =T.rows.map((r, i) => { const o = { i }; T.cols.forEach((c, j) => { o[c] = r[j] == null ? 0 : r[j]; }); o.key = fold(o.name); o.akeys = (o.aliases || []).map(fold); if (o.qid) o.qid = "Q" + o.qid; return o; });
        for (const o of G.rows) if (typeof o.within === "number") o.within = o.within > 0 && G.rows[o.within - 1] ? G.rows[o.within - 1].id : 0;   // the table stores the container's row index + 1
        for (const r of G.rows) { G.byId.set(r.id, r); if (typeof r.geom === "string" && r.geom[0] === "r") { G.byRiver.set(Number(r.geom.slice(1)), r); for (const ei of (Array.isArray(r.alt) ? r.alt : [])) G.byRiver.set(ei, r); } }   // a merged river answers for every stretch (Phase 1d)
        G.ready = true; adm1GRows(); maybeFrame();
        stats.gazetteer = { rows: G.rows.length, ms: Math.round(performance.now() - t) };
        if (pendingPlace && stats.ready && selectById(pendingPlace, { open: true, fly: pendingFly, push: false })) pendingPlace = null;
        postToWorker({ type: "gazetteer", table: T });
        loadStudy();   // the study layer's two lazy files, once the gazetteer's rows are in G (Phase 3b)
        loadPolityNames();   // the dated names (4 KB) carry REGISTRY rows' names too — Serbia's, the IJsselmeer's — which the present day needs without the history file (2026-12-05)
        measureMetrics();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!disposed) measureMetrics(); });
        // the Spotlight face is inert until asked for (an @font-face loads on first use): ask for it, then measure again with its real advances
        if (document.fonts && document.fonts.load) Promise.all(["700 17px", "500 17px", "italic 500 17px"].map((f) => document.fonts.load(f + ' "Archivo Narrow"'))).then(() => { if (!disposed) { spriteGen++; spriteCache.clear(); measureMetrics(); } }, () => {});
      }).catch((e) => { layersNote.hidden = false; layersNote.textContent = "The place names didn’t arrive (" + (e && e.message ? e.message : e) + ")."; });
    }
    const entityOf = (id) => (entityIndexById ? entityIndexById.get(id) : null);
    function faceOfId(id) { const i = entityOf(id); return i == null || !faceOfEntity ? null : (faceOfEntity.has(i) ? faceOfEntity.get(i) : null); }

    /* ---- glyph metrics: every style's advances, measured on the label canvas, posted to the worker ---- */
    let faces = themeFaces(), metricsSent = 0, LS = labelScaleNow();   // LS: the Text-size factor of the names (see labelScaleNow)
    const extraChars = new Set();
    function themeFaces() {
      const cs = getComputedStyle(document.body);
      const g = (n, d) => cs.getPropertyValue(n).trim() || d;
      const serif = g("--serif", "Georgia, serif"), display = g("--display", "system-ui, sans-serif");
      return { display: display, sans: g("--sans", "system-ui, sans-serif"), serif: serif, area: root.AtlasStudy && root.AtlasStudy.areaSerif ? root.AtlasStudy.areaSerif(serif, display) : serif, atlas: ATLAS_FACE };
    }
    const fontOf = (st, px) => `${st.italic ? "italic " : ""}${st.weight} ${px}px ${faces[st.face]}`;   // ctx.font must carry a pixel size
    function measureMetrics() {
      faces = themeFaces(); LS = labelScaleNow();
      const styles = {};
      const chars = [...ALPHABET, ...extraChars];
      for (const st of STYLES) {
        const adv = {}, advSmall = {}, px = st.size * LS;
        lctx.font = fontOf(st, px);
        for (const ch of chars) adv[ch] = lctx.measureText(ch).width;
        const sm = st.small || SMALL_SCALE;
        if (st.caps) { lctx.font = fontOf(st, px * sm); for (const ch of chars) advSmall[ch] = lctx.measureText(ch).width; }
        styles[st.id] = { id: st.id, size: px, caps: !!st.caps, smallScale: sm, track: st.track * LS, adv, advSmall };
      }
      metricsSent++;
      postToWorker({ type: "metrics", styles });
      requestLayout("metrics", true);
    }

    /* ---- asking for a layout: on settle, on a level change, on a legend change, now or after SETTLE_MS ---- */
    let layoutTimer = 0, layoutSeq = 0, lastLevelLayout = 0, layoutHeld = null;
    // "moving" is the pointer's state, not a quiet clock: on a slow machine a drag's moves can be 150 ms apart
    // and a settle timer would lay out between them (measured: one layout per move on the CI-class runner)
    const WHEEL_BURST_MS = 200;   // a wheel step within this of the last is one zoom burst (gestureLive's own window): its layouts wait for the burst's end, like a pinch's
    const moving = () => dragging || ptrs.size > 0 || coasting || !!flying || !!time.dragging || performance.now() - lastWheelT < WHEEL_BURST_MS;   // a rail scrub holds the layout too: the names move when the pin drops; a wheel burst too (2026-10-17, the frame gate: twelve steps asked for a level layout every 100 ms, and the worker's Full Atlas layouts (35–95 ms each) held back the tiles the zoom had asked for until the next gesture's frames)
    function requestLayout(reason, now) {
      if (disposed || EMBED) return;
      if (reason === "level") { const t = performance.now(); if (t - lastLevelLayout < 100) return; lastLevelLayout = t; now = true; }
      /* A LEVEL LAYOUT WAITS FOR THE GESTURE TOO (2026-10-17, the frame gate). It used to be sent at once even mid-gesture (a pinch zooming OUT takes the
         coarser level at once, and asked for its names at once). The worker's layout of the Full Atlas at the widest view costs it 35–95 ms of a core
         (1,300 flagged places, their names, the stacks) against 3–6 ms for the plain Map, and on the gate's four-core sandbox that computation,
         alongside the compositor's own read-back of every gesture frame, is what tipped the Full Atlas's pinch frames from 83 to 100–150 ms — 9–11 of
         ~415 over 100 ms where the plain Map read 0–2 (the marks' raster was the other half: markSprite). Nothing is added or dropped while the globe
         moves (§2.9) in any case: the held layout is sent by `touched()` the moment the fingers lift — the release frame, where a level's names belong. */
      if (moving()) { layoutHeld = reason === "level" ? "level" : (layoutHeld === "level" ? "level" : reason); return; }
      if (layoutTimer) { clearTimeout(layoutTimer); layoutTimer = 0; }
      if (now) { sendLayout(reason); return; }
      layoutTimer = setTimeout(() => { layoutTimer = 0; if (moving()) { layoutHeld = reason; return; } sendLayout(reason); }, SETTLE_MS);
    }
    function touched() { if (moving()) { layoutHeld = "settle"; return; } requestLayout(layoutHeld || "settle"); layoutHeld = null; }
    /* THE CHROME'S RECTANGLES (Phase 2a, task 0d): every visible control, measured against the Atlas's box, sent with each
       layout as occupied ground — the search box and its list, the zoom stack, the Legend and ? chips, an open sheet, the
       card (or its phone strip), the stack chip, the status line, the mode note, the year rail. A sheet opening or closing
       asks for a layout, so the names step out from under it. */
    const CHROME = [".atlas2-search-btn", ".atlas2-search-in", ".atlas2-results", ".atlas2-menu-btn", ".atlas2-menu", ".atlas2-search-note", ".atlas2-study", ".atlas2-intro", ".atlas2-zoom", ".atlas2-layers-btn", ".atlas2-sheet", ".atlas2-about-btn", ".atlas2-card", ".atlas2-stack", ".atlas2-status", ".atlas2-mode", ".atlas2-rail", ".atlas2-tour"];
    function chromeRects() {
      const base = el.getBoundingClientRect(), out = [], seen = new Set();
      for (const sel of CHROME) for (const node of el.querySelectorAll(sel)) {
        if (seen.has(node) || node.hidden || node.closest("[hidden]")) continue; seen.add(node);
        const cs = getComputedStyle(node); if (cs.display === "none" || cs.visibility === "hidden") continue;
        const r = node.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
        const x0 = Math.max(0, r.left - base.left), y0 = Math.max(0, r.top - base.top), x1 = Math.min(cssW, r.right - base.left), y1 = Math.min(cssH, r.bottom - base.top);
        if (x1 > x0 && y1 > y0) out.push([x0, y0, x1, y1]);
      }
      return out;
    }
    function sendLayout(reason) {
      if (!gazInWorker || !metricsSent || disposed) return;
      plan();
      const seq = ++layoutSeq;
      L.sentAt = performance.now();
      L.chrome = chromeRects();   // kept for the painter: between layouts a label that slid under a control or past the frame is not drawn (Phase 4c)
      postToWorker({ type: "layout", seq, reason, chrome: L.chrome, year: time.year, present: time.present, aliveFaces: time.hist ? time.alive.map((a) => a.face).concat(time.palive.map((a) => a.face)) : [], capitals: time.capitals, rot: Float32Array.from(view.rot), radius: view.radius, cx: view.cx, cy: view.cy, W: cssW, H: cssH, kmpp: view.kmpp, kmppFloor: kmFloor(), level: view.level, density: layers.density, phone: PHONE, fs: LS, rename: placeRenames(), show: { countries: layers.countries, places: layers.places, physical: layers.physical, cities: layers.cities, provinces: layers.provinces, rivers: layers.rivers, lakes: layers.lakes }, admin1: view.admin1, riversDrawn: view.rivers, selected: sel.id, debug: !!L.debug });
      if (reason === "settle" || reason === "level") writeHash(false);
    }
    function applyLayout(m) {
      if (m.seq !== layoutSeq) { if (m.seq < layoutSeq) return; }   // a newer request is on its way: this one is stale
      L.lastLayoutMs = m.ms || 0; stats.labelLayout.push(L.lastLayoutMs); if (stats.labelLayout.length > 600) stats.labelLayout.shift();
      L.candidates = m.candidates || 0; L.cap = m.cap || 0; L.seq = m.seq; L.why = m.why || null;
      if (m.error) console.error("atlas2 layout failed: " + m.error);
      const t0 = performance.now();
      // sprites are cached by what they look like (text, style, glyph layout, selection, dpr, theme): a layout re-renders only the
      // labels that are new or moved along a path — a scrub's layouts cost 100 ms of canvas text a second before this (measured)
      bracket(() => { for (const p of m.placed) { p.chars = [...p.text]; p.sprite = spriteFor(p); } }, "sprites");
      L.lastSpriteMs = performance.now() - t0; stats.labelSprite.push(L.lastSpriteMs); if (stats.labelSprite.length > 600) stats.labelSprite.shift();
      L.placed = m.placed; L.marks = m.marks || []; indexMarks();
      if (m.missing && m.missing.length) { let grew = false; for (const [, ch] of m.missing) if (!extraChars.has(ch)) { extraChars.add(ch); grew = true; } if (grew && extraChars.size < 400) measureMetrics(); }
      updateKeys();
      invalidateLabels();
      while (layoutWaiters.length) layoutWaiters.shift()(L.placed);
    }

    /* ---- sprites: a label rendered once, glyph by glyph, halo then ink, at its layout position ---- */
    let haloCss = "", inkCss = "", softCss = "", waterCss = "", selCss = "", accentCss = "", markCss = "", haloDark = false;
    const HALO_W = 2.6, HALO_W_DARK = 3.2;   // CSS px of halo stroke (both sides of a glyph): wider in a dark theme (decision c, 2026-10-17), where the dark halo is what keeps a light name legible over the lighter sea and the relief
    /* NO HALO WIDER THAN THE ORDINARY NAMES' WIDEST (2026-10-18, the owner's fifth look, decision b: "text labels for peoples have an unreasonably thick dark outline").
       HALO_W_MAX (3.2 px at Text size Medium, × LS like every width) is the cap: the ordinary names' own widest (the dark theme's HALO_W_DARK). The people styles
       had PEOPLE_HALO, 5.4 px (2d, task 0b: 2.7 px showing each side, so the stipple's dots never touched a stroke) — they now take the ordinary width of the
       theme, and the selected name, which had 3.4 (4 in a dark theme), the cap. `test-atlas-halos.js` measures the halo each style paints, per theme. */
    const HALO_W_MAX = 3.2;
    const haloWidthFor = (p) => (p.id === sel.id ? HALO_W_MAX : haloDark ? HALO_W_DARK : HALO_W);   // CSS px at Medium: the stroke's width, half of it showing round the glyph
    const markSprites = new Map(), MARK_SPRITE_MAX = 400;
    /* UNDISCOVERED, IN GREY (2026-12-13, on request: "all locations that the user has yet to discover … shall be grayed out"): on the Personal view with the Legend's
       Undiscovered places on (the effective mode "full", set in applyStudy; off by default) every mark and name that is not the reader's own (flag 2) is grey and drawn
       at GREY_ALPHA (50 %) — a mark's fill `greyMarkCss`, the same light grey as its name (the owner's second look), a name `greyInkCss`,
       the ink moved toward the paper as far as it still reads 3:1 against the halo, the land and the sea (visibly grey; a name of the reader's own keeps 7:1). Standard and the Personal view without them are unchanged. */
    let greyNow = false, greyMarkCss = "#7b7b7d", greyInkCss = "#7b7b7d";
    let GREY_ALPHA = 0.5;   // the owner's second look (2026-12-13): an undiscovered mark and name are drawn at 50 % opacity (`greyOpaque(true)`, the suites only, draws them whole so a colour suite reads their pixels)   // the study marks' glyph bitmaps (markSprite, below); cleared with the colours
    function labelColours() {
      const { ink, paper, paper2, indigo, ochre, dark } = themeTokens();
      const hex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");
      haloCss = hex(dark ? paper : paper);
      inkCss = dark ? hex(ink) : "#000000";   // 2026-10-25 (the owner: "the text black, like in V1 of the Atlas"): every name but a water's and the selected one is black by day
      /* THE MARKS ARE RED (2026-10-25, the owner: "the location icons should be red … like in V1 of the Atlas"; v1's register red was rgb(200, 69, 60),
         docs/atlas-v1-archive.md "A MARK IS A RED DOT"). By day a deeper red than v1's, #a6261d: v1's own read 2.5–2.7:1 against the relief's darker hillsides,
         under the 3:1 test-atlas-mark-outline.js holds every mark to; in a dark theme a light red, #f3aca5, which reads against the names' dark halo stroked
         under it and the night's relief alike. Every mark, the reader's own included: whose a place is no longer changes its fill */
      markCss = dark ? "#f3aca5" : "#a6261d";   // 2026-12-22: a shade deeper by day and lighter at night (were #b22a20, #ec9e97), 2.8:1 over the darkest hillsides since the relief shows through the grey countries (2026-12-05)
      // water names: a deep blue-ink in a light theme, a pale blue in a dark one — read against both the sea and the land; the palette's `waterInk`,
      // the one definition, which in a dark theme is the river lines' colour too (2026-10-18, the owner: "the same light blue as their text labels")
      waterCss = hex(palette.waterInk || (dark ? mix([0.55, 0.8, 1], paper, 0.12) : mix(ink, [31 / 255, 122 / 255, 170 / 255], 0.5)));
      /* the reader's own and the selected names (2026-10-17, decision c; the owner's phone: "brown text with a black outline" in dark mode): in a light
         theme the ochre darkened toward the ink; in a DARK theme it was the ochre darkened toward the paper — #6b5b4d on folio's night, 2.8:1 against
         its own halo. Now the ochre is lightened toward white until it reads at least 7:1 against the halo and 4.5:1 against the land and the sea
         (`readPalette`'s fills) — light text on a dark halo, as every other name is; the marks keep the ochre fill and the ink outline */
      if (dark) {
        const pal = readPalette(), lum = (c) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
        const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
        let c = ochre; for (let i = 0; i < 24 && (cr(c, paper) < 7.2 || cr(c, pal.land) < 4.7 || cr(c, pal.ocean) < 4.7); i++) c = mix(c, [1, 1, 1], 0.1);
        selCss = hex(c);
      } else selCss = hex(mix(ink, ochre, 0.55));
      haloDark = dark;
      /* a region's or a range's grey capitals (Spotlight, 2026-12-04): the ink moved toward the paper as far as it still reads 7:1 against the halo and 4.5:1
         against the land and the sea (test-atlas-dark-labels.js) — an opaque grey, softer than a state's name, never a translucent ink */
      {
        const pal = readPalette(), lum = (c) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
        const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
        const base = dark ? ink : [0, 0, 0]; let soft = base;
        for (let t = 0.05; t <= 0.6; t += 0.05) { const c = mix(base, paper, t); if (cr(c, paper) < 7.2 || cr(c, pal.land) < 4.7 || cr(c, pal.ocean) < 4.7) break; soft = c; }
        softCss = hex(soft);
      }
      {
        const pal = readPalette(), lum = (c) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
        const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
        const base = dark ? ink : [0, 0, 0]; let g = base;
        for (let t = 0.05; t <= 0.7; t += 0.05) { const c = mix(base, paper, t); if (cr(c, paper) < 3.1 || cr(c, pal.land) < 3.1 || cr(c, pal.ocean) < 3.1) break; g = c; }
        greyInkCss = hex(g);
      }
      greyMarkCss = greyInkCss;   // the owner's second look (2026-12-13): a mark's grey is its name's light grey
      accentCss = hex(ochre);   // the fill of the reader's own marks (Phase 3b)
      markSprites.clear();   // the glyph sprites carry these colours (the frame gate, 2026-10-17)
      void paper2; void indigo;
    }
    labelColours();
    const WATER_KINDS = { sea: 1, ocean: 1, gulf: 1, strait: 1, lake: 1, river: 1 };
    /* A HIGHLIGHTED AREA'S NAME IS HIGHLIGHTED TOO (2026-11-29, on request: "When an area is highlighted, its text label should also appear highlighted"). By day the
       selected name was the ochre darkened toward the ink (selCss), which read as the black of every other name: it is now black on a halo of the selection's own gold
       (SEL_GOLD.line), a highlighter stroke round the letters; in a dark theme it keeps the lightened ochre on the dark halo, which already stood out. */
    const SEL_HALO_DAY = "#ffc04a";   // = SEL_GOLD.line, rgba(255,192,74)
    const haloFor = (p) => (p.id === sel.id && !haloDark ? SEL_HALO_DAY : haloCss);
    const inkFor = (p) => (p.id === sel.id ? (haloDark ? selCss : "#000000") : greyNow && p.st !== 2 ? greyInkCss : WATER_KINDS[p.kind] ? waterCss : (STYLE_BY_ID[p.style] && STYLE_BY_ID[p.style].soft) ? softCss : inkCss);
    /* the Poster's colours: the selected state's own slot (`slotOf`) — its deep shade for the outline and the shadow by day, cream letters; at night black outline and shadow,
       letters in a pale tint of the slot. A selection that is not a past state (a present-day country) takes the ochre slot (0). */
    function posterSlot(p) { const row = G.byId && G.byId.get(p.id); const s = row && row.hist && row.ent != null ? slotOf(row.ent) : -1; return s >= 0 ? s : 0; }
    function posterColours(p) { const k = posterSlot(p); return haloDark ? { shadow: "#000000", line: "#000000", fill: SLOT_TINT_NIGHT[k] } : { shadow: SLOT_DEEP[k], line: SLOT_DEEP[k], fill: "#fffaf0" }; }   // the reader's own places took the selection's accent (Phase 3b) until 2026-10-25: every name is the ink now (the owner: "the text black")
    const SPRITE_PAD = 4;   // CSS px of margin round a sprite's box (the halo's reach)
    const spriteCache = new Map(); let spriteGen = 0;   // key → sprite; spriteGen bumps on a theme or font change
    function spriteKey(p) { if (!p.glyphs || !p.glyphs.length) return null; const x0 = Math.floor(p.box[0]), y0 = Math.floor(p.box[1]); let g = ""; for (const q of p.glyphs) g += (Math.round((q[0] - x0) * 4) + "," + Math.round((q[1] - y0) * 4) + "," + (q[2] ? Math.round(q[2] * 100) : 0) + "," + (q[3] ? 1 : 0) + ";"); return p.id + "|" + p.style + "|" + p.text + "|" + (p.id === sel.id ? 1 + ":" + posterSlot(p) : 0) + (p.st === 2 ? "m" : greyNow ? "g" : "") + "|" + dprNow + "|" + spriteGen + "|" + g; }
    /* A CACHED SPRITE IS THE PICTURE, NOT THE PLACE (2026-10-16; the Songhai flake, CI runs 3564, 3627, 3628, 3630). The key above holds the glyphs RELATIVE to the box's floor, so the same name laid out again at another
       position with the same quarter-pixel offsets (about one in sixteen, and any label that moves between two layouts can do it) is a hit — and the cached sprite carries the x0/y0 of the layout that first drew it, so the
       name was painted where it used to be and nothing at all where the layout now puts it. CI's log of run 3630 showed it: "drawn from 288,467, expected 117,539". A hit now returns the same canvas with THIS label's own corner. */
    const POSTER_PAD = 10;   // CSS px round a Poster sprite: its outline and the shadow stepped 3.5 px down and right
    const spriteAt = (sp, p) => ({ c: sp.c, w: sp.w, h: sp.h, x0: Math.floor(p.box[0]) - (sp.pad || SPRITE_PAD), y0: Math.floor(p.box[1]) - (sp.pad || SPRITE_PAD), pad: sp.pad });
    function spriteFor(p) { const k = spriteKey(p); if (!k) return null; let sp = spriteCache.get(k); if (sp) { spriteCache.delete(k); spriteCache.set(k, sp); return spriteAt(sp, p); } sp = renderSprite(p); if (sp) { spriteCache.set(k, sp); if (spriteCache.size > 600) spriteCache.delete(spriteCache.keys().next().value); } return sp; }
    function renderSprite(p) {
      if (!p.glyphs || !p.glyphs.length) return null;
      const st = STYLE_BY_ID[p.style]; if (!st) return null;
      const pad = st.poster ? POSTER_PAD : SPRITE_PAD, x0 = Math.floor(p.box[0]) - pad, y0 = Math.floor(p.box[1]) - pad;
      const w = Math.ceil(p.box[2]) - x0 + pad, h = Math.ceil(p.box[3]) - y0 + pad;
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w * dprNow)); c.height = Math.max(1, Math.ceil(h * dprNow));
      const x = c.getContext("2d");
      x.scale(dprNow, dprNow); x.translate(-x0, -y0);
      x.textBaseline = "middle"; x.textAlign = "left"; x.lineJoin = "round"; x.lineCap = "round";
      x.lineWidth = haloWidthFor(p) * LS; x.strokeStyle = haloFor(p); x.fillStyle = inkFor(p);   // one width for every style of the theme, the cap for the selected name (decision b, 2026-10-18)
      const fontBig = fontOf(st, st.size * LS), fontSmall = st.caps ? fontOf(st, st.size * LS * (st.small || SMALL_SCALE)) : fontBig;
      const glyphPass = (fill, dx, dy) => {
        for (let i = 0; i < p.glyphs.length; i++) {
          const g = p.glyphs[i], ch = p.chars[i]; if (ch == null) continue;
          x.font = g[3] ? fontSmall : fontBig;
          if (g[2]) { x.save(); x.translate(g[0] + dx, g[1] + dy); x.rotate(g[2]); if (fill) x.fillText(ch, 0, 0); else x.strokeText(ch, 0, 0); x.restore(); }
          else if (fill) x.fillText(ch, g[0] + dx, g[1] + dy); else x.strokeText(ch, g[0] + dx, g[1] + dy);
        }
      };
      if (st.poster) {   // THE POSTER (2026-12-04): a solid shadow 3.5 px down and right, a 4 px outline, cream letters — the shadow and outline in the state's deep colour by day, black at night
        const pc = posterColours(p), off = 3.5 * LS;
        x.lineWidth = 4 * LS; x.strokeStyle = pc.shadow; x.fillStyle = pc.shadow; glyphPass(false, off, off); glyphPass(true, off, off);
        x.strokeStyle = pc.line; glyphPass(false, 0, 0);
        x.fillStyle = pc.fill; glyphPass(true, 0, 0);
        return { c, x0, y0, w, h, pad };
      }
      glyphPass(false, 0, 0); glyphPass(true, 0, 0);   // every halo first, then every glyph, so a halo never bites a neighbour
      return { c, x0, y0, w, h, pad };
    }
    function drawMarker(ctx, x, y, r, kind, hot, p) {
      ctx.fillStyle = hot ? selCss : greyNow && p && p.st !== 2 ? greyMarkCss : markCss; ctx.strokeStyle = haloCss;
      ctx.beginPath();
      if (kind === "capital") ctx.rect(x - r, y - r, 2 * r, 2 * r); else ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.lineWidth = (haloDark ? HALO_W_DARK : HALO_W) * LS; ctx.stroke(); ctx.fill();   // the names' halo under the dot in every theme, as under a glyph (dark: decision a, 2026-10-18 b; day: 2026-10-18 b of the seventh look)
    }
    /* A MARK IN A DARK THEME IS A LIGHT GLYPH WITH THE NAMES' DARK HALO (2026-10-18, the owner's fifth look, decision a: "in dark mode, circles, squares and the
       other marks should have dark outlines like their text labels, not white"). In a light theme a mark is a paper fill (the reader's own the ochre) with a
       thin ink outline — unchanged. In a DARK theme it was the inverse of its colours only: a dark fill with a light ring. Now it is painted as a glyph is:
       the names' halo (haloCss, HALO_W_DARK wide — 1.6 px of it showing round the shape) is stroked first and the LIGHT fill laid over it — the ink for a
       place, the lightened ochre of the reader's own names (selCss) for a place of theirs — so the mark reads as the names do, light on a dark halo, and the
       light fill against the land is what carries the contrast (the ink 12.5:1 on folio's night, the ochre 6.8:1; `test-atlas-dark-labels.js` §2 reads the
       pixels). A count inside a ring or a square is the halo's colour then (dark on the light fill). The selected mark and the fan's copies follow: the halo,
       the fill, and a thin ring of the selection colour inside the fill's edge. The shape's path is the caller's (built with its own outline width, so the
       light fill is the light theme's silhouette and the halo lies at most a pixel beyond the half-extent — inside the obstacle the worker reserves). */
    function paintMark(x, path, mine, hot) {
      const op = (m) => (path ? x[m](path) : x[m]());
      x.lineWidth = (haloDark ? HALO_W_DARK : HALO_W) * LS; x.strokeStyle = haloCss; op("stroke");   // the names' halo, stroked first, in either theme
      x.fillStyle = !mine && greyNow ? greyMarkCss : markCss; op("fill");   // red, the reader's own and the rest alike (2026-10-25) — but grey for an undiscovered place on the Personal view (greyNow, 2026-12-13)
      if (hot) { x.lineWidth = 1.5; x.strokeStyle = haloDark ? selCss : accentCss; op("stroke"); }   // the selected mark: a ring inside its fill's edge — the lightened ochre on a dark theme's light fill, the ochre on a day's dark one
    }
    const countInk = () => haloCss;   // a ring's or a square's count is the halo's colour: dark on a dark theme's light fill, the paper on a day's dark one
    /* ---- THE STUDY LAYER'S MARKS (Phase 3b; stacks removed 2026-10-14) ----
       Every place and every polity the layer flags is ONE mark at its own position, at any zoom: no cluster, no count (the owner's
       decision, docs/atlas-v2-design.md §7 "Stacks removed"). The worker posts the list at each layout (`L.marks`, unit vectors); the
       page projects every mark EVERY FRAME, so a mark is at its true place and sized for the zoom of the moment (AtlasStudy.markHalf: a
       dot about 4 px across at the widest view, 16 px by city scale; since 2026-10-18, decision a, every glyph but the capital's square is
       DRAWN at half of that — AtlasStudy.markScale — and the city ring at the size its 9 px count needs, AtlasStudy.ringHalf) whatever a gesture is doing. A mark that would lie past the
       frame's edge or under a control (the chrome the last layout measured: the study panel, the rail, the card …) is not drawn in
       that frame and cannot be tapped. The shapes are the glyph classes below; the reader's own filled with the accent,
       the others hollow, a thin ink outline on both so two marks that touch still read as two — in a LIGHT theme; in a dark theme a mark is a light glyph on the names' dark halo (paintMark, decision a of 2026-10-18 b). DRAW ORDER, back to front: places not
       studied, places studied, and the selected mark last (a polity has had no mark since 2026-10-18, decision b). The marks of one kind in one layer are one path (a fill and a
       stroke for all of them), so a Full Atlas of 1,300 places and 190 polities is a handful of canvas calls a frame. */
    /* THE SEVEN GLYPHS (decision e, 2026-10-17, and decision b of the same day; the star removed 2026-10-18, decision b; AtlasStudy.MARK_CLASSES): a square (a capital, present or past), a disc (a city or
       town), a diamond (a site or cave), a saltire (a battle), a triangle (a mountain, hill or cape), a house — a pointed-top pentagon — (a building, monument or
       wall), a ring with a count (a city stack; a capital's stack is the capital's SQUARE with the count inside — decision d, 2026-10-18 — sized by AtlasStudy.squareHalf). A state, a people or a culture has NO mark: its name and its face are what a reader taps. Told apart by SHAPE: the fill says only whose they are (the reader's own in the accent, the rest hollow). One path per class per frame.
       The same geometry draws the Legend's key (`glyphSVG`), so the key cannot drift from the map. */
    const SQ = Math.SQRT1_2, CROSS_T = 0.34;   // the saltire's bar half-width, as a share of the half-extent
    function markInto(path, shape, x, y, h, lw) {
      const q = h - lw / 2;   // the outline is drawn inside the half-extent, so a mark never exceeds its size
      if (shape === "diamond") { path.moveTo(x, y - q); path.lineTo(x + q, y); path.lineTo(x, y + q); path.lineTo(x - q, y); path.lineTo(x, y - q); }
      else if (shape === "triangle") { path.moveTo(x, y - q); path.lineTo(x + q, y + q * 0.85); path.lineTo(x - q, y + q * 0.85); path.lineTo(x, y - q); }
      else if (shape === "square") { const s = q * 0.86; path.moveTo(x - s, y - s); path.lineTo(x + s, y - s); path.lineTo(x + s, y + s); path.lineTo(x - s, y + s); path.lineTo(x - s, y - s); }
      else if (shape === "house") { const s = q * 0.8, t = q * 0.3; path.moveTo(x, y - q); path.lineTo(x + s, y - t); path.lineTo(x + s, y + q * 0.9); path.lineTo(x - s, y + q * 0.9); path.lineTo(x - s, y - t); path.lineTo(x, y - q); }   // a pointed-top pentagon: the building (decision b, 2026-10-17 — the square is the capital's)
      else if (shape === "cross") { const t = q * CROSS_T, s = q * 1.08; let first = true; for (const [px, py] of [[-t, -s], [t, -s], [t, -t], [s, -t], [s, t], [t, t], [t, s], [-t, s], [-t, t], [-s, t], [-s, -t], [-t, -t], [-t, -s]]) { const rx = (px - py) * SQ, ry = (px + py) * SQ; if (first) { path.moveTo(x + rx, y + ry); first = false; } else path.lineTo(x + rx, y + ry); } }
      else { const rr = q * 0.92; path.moveTo(x + rr, y); path.arc(x, y, rr, 0, Math.PI * 2); }   // a disc, and a stack's ring (its count is drawn over it)
    }
    /* the Legend's key: the same glyph as an SVG path at 16 px (hollow, as a place not the reader's is drawn) */
    function glyphSVG(shape) {
      const h = 7.5, lw = 1.5, q = h - lw / 2, x = 9, y = 9, pts = [];
      const P = { moveTo: (a, b) => pts.push("M" + a.toFixed(2) + " " + b.toFixed(2)), lineTo: (a, b) => pts.push("L" + a.toFixed(2) + " " + b.toFixed(2)), arc: () => {} };
      if (shape === "disc" || shape === "stack") { const rr = q * 0.92; pts.push(`M${(x + rr).toFixed(2)} ${y} A${rr.toFixed(2)} ${rr.toFixed(2)} 0 1 0 ${(x - rr).toFixed(2)} ${y} A${rr.toFixed(2)} ${rr.toFixed(2)} 0 1 0 ${(x + rr).toFixed(2)} ${y}`); }
      else markInto(P, shape, x, y, h, lw);
      const count = shape === "stack" ? `<text x="${x}" y="${y + 0.5}" text-anchor="middle" dominant-baseline="middle" font-size="8" font-weight="700" fill="currentColor" font-family="system-ui, sans-serif">3</text>` : "";
      return `<svg class="atlas2-marks-sw" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" focusable="false"><path d="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="${lw}" stroke-linejoin="round"/>${count}</svg>`;
    }
    /* NO closePath: in this Chromium a path built with moveTo / lineTo / closePath per mark cost 5.3 ms per thousand marks against 0.3 ms
       for the same shapes ending in an explicit lineTo to their start (measured, headless, 2026-10-14) — a Full Atlas of a thousand marks
       is the difference between a third of a frame and none of it. The round line cap closes the outline's corner. */
    const markLine = (half) => root.AtlasStudy.markLine(half);   // the outline for a glyph of that DRAWN half-extent: scales with it, never under 1.25 px (study.js, decision a of 2026-10-18)
    const SHAPE_CODE = { diamond: 0, triangle: 1, disc: 2, square: 3, cross: 4, stack: 6, house: 7 };   // seven shapes, a batch each (the star, 5, was the polity's until 2026-10-18, decision b)
    /* the marks of a layout, indexed for the frame loop: one flat array of unit vectors and the groups (layer, reader's own or not, shape,
       hill or not) each drawn as ONE path — so a frame projects each mark once, allocates nothing, and is a fill and a stroke per group */
    function indexMarks() {
      const marks = L.marks, n = marks.length, groups = new Map(), ax = new Float32Array(3 * n), A = root.AtlasStudy;
      L.markIndex = new Map();
      for (let i = 0; i < n; i++) {
        const m = marks[i]; ax[3 * i] = m.a[0]; ax[3 * i + 1] = m.a[1]; ax[3 * i + 2] = m.a[2]; L.markIndex.set(m.id, i);
        const key = m.layer * 128 + (m.members ? 64 : 0) + (m.st === 2 ? 32 : 0) + (SHAPE_CODE[m.shape] || 0) * 4 + (m.kind === "hill" ? 2 : 0);   // the shape decides the class (a square is the capital's), so the scale is one per key; a stack (a ring, or a capital's square with its count: decision d, 2026-10-18) is sized apart
        let g = groups.get(key); if (!g) groups.set(key, g = { key, mine: m.st === 2, shape: m.shape, stack: !!m.members, scale: A.markScale(m.kind, m.cls), layer: m.layer, idx: [] });
        g.idx.push(i);
      }
      L.markGroups = [...groups.values()].sort((p, q) => p.key - q.key);
      L.mA = ax;
      if (!L.lx || L.lx.length < n) { L.lx = new Float32Array(n + 64); L.ly = new Float32Array(n + 64); L.lh = new Float32Array(n + 64); L.li = new Int32Array(n + 64); }
      L.ln = 0;
    }
    /* MARK SPRITES (2026-10-17, the frame gate). A glyph is rasterised ONCE per (shape, size, fill, count) into a small canvas and blitted per
       mark. Measured on the gate's sandbox (SwiftShader, 1280 × 800, the Full Atlas at the widest view): with the marks drawn as paths the pinch
       read 1–4 of ~405 gesture frames over 100 ms (117 ms: a frame two vsyncs longer than the 83 ms the plain Map reads), with the marks pass
       switched off 0 — while the main thread's own share of the marks and the names was 1–3 ms a frame. The cost was the canvas RASTER at the
       compositor's commit: decision e (2026-10-17) made the 340 settlements DISCS drawn through arc() where they had been four-segment diamonds,
       added the stacks' rings with a count written in text every frame, the stars and the saltires — and every arc is tessellated, filled and
       stroked again in every frame of a gesture. A blit of a cached bitmap costs the rasteriser almost nothing, whatever the shape, so a frame
       of 640 marks is 640 drawImage calls of 8–24 px bitmaps. Sizes are quantised to a quarter pixel (a pinch changes the size every frame; the
       cache stays small), positions snap to the device pixel (crisp, no resampling), the cache is cleared when the theme's colours change
       (labelColours) and when it grows past MARK_SPRITE_MAX. The selected mark and the fan keep drawing paths: one each. The geometry is
       markInto's, the same as the Legend's. City stack membership is computed once per layout in the worker (stackGroups), never per frame. */
    function markSprite(shape, h, lw, mine, count) {
      const hq = Math.round(h * 4) / 4, dpr = labelRes(), key = shape + "|" + hq + "|" + lw + "|" + (mine ? 1 : greyNow ? 2 : 0) + "|" + (count || 0) + "|" + dpr;
      let s = markSprites.get(key); if (s) return s;
      if (markSprites.size >= MARK_SPRITE_MAX) markSprites.clear();
      const pad = 2, half = hq + pad, size = Math.max(1, Math.ceil(2 * half * dpr));
      const c = document.createElement("canvas"); c.width = c.height = size;
      const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.lineJoin = "round"; x.lineCap = "round"; x.lineWidth = lw;
      x.beginPath(); markInto(x, shape, half, half, hq, lw); paintMark(x, null, mine, false);   // the light theme's fill and ink line, or the dark theme's halo and light fill (paintMark)
      if (count) {   // a city stack's count, inside its ring (decision d)
        x.textAlign = "center"; x.textBaseline = "middle";
        x.font = `700 ${(root.AtlasStudy.STACK_FONT_PX * LS).toFixed(1)}px ${faces[(STYLE_BY_ID.city || STYLE_BY_ID.town).face]}`;   // a 9 px bold figure (decision a, 2026-10-18): the ring is sized to hold two digits of it
        x.fillStyle = countInk(mine); x.fillText(String(count), half, half + 0.5);
      }
      s = { c, half, w: 2 * half }; markSprites.set(key, s); return s;
    }
    function drawMarks(ctx) {
      const t0 = performance.now(), marks = L.marks, A = root.AtlasStudy;
      L.ln = 0;
      if (!marks.length || !A || !L.mA) { L.lastMarkMs = 0; return; }
      const rot = view.rot, r = view.radius, cx = view.cx, cy = view.cy, ch = L.chrome || [], nch = ch.length;
      const r0 = rot[0], r1 = rot[1], r2 = rot[2], r3 = rot[3], r4 = rot[4], r5 = rot[5], r6 = rot[6], r7 = rot[7], r8 = rot[8];
      const half = A.markHalf(view.kmpp) * LS, ax = L.mA, lx = L.lx, ly = L.ly, lh = L.lh, li = L.li, W = cssW, H = cssH, dpr = labelRes();
      const snap = (v) => Math.round(v * dpr) / dpr;
      const selI = sel.id != null && L.markIndex.has(sel.id) ? L.markIndex.get(sel.id) : cardStack && L.markIndex.has(cardStack.id) ? L.markIndex.get(cardStack.id) : -1;   // the open stack is the selected mark
      let ln = 0, selK = -1;
      const faint = [], hair = [];
      ctx.globalAlpha = 1;
      for (const g of L.markGroups) {
        const shape = g.shape, stack = g.stack, h = stack ? (shape === "square" ? A.squareHalf(half, LS) : A.ringHalf(half, LS)) : shape === "cross" ? A.battleHalf(PHONE, LS) : half * g.scale, lw = markLine(h), e = h + 1, idx = g.idx;   // the saltire is a battle in its own year: the large mark (2026-12-05)   // the drawn size (decision a, 2026-10-18): half for every class but the capital; a stack the ring's size, or the capital square's when its city is a capital (decision d); the outline follows it
        const sp = stack ? null : markSprite(shape, h, lw, g.mine, 0);   // a stack's sprite carries its count: fetched per mark
        ctx.globalAlpha = greyNow && !g.mine ? GREY_ALPHA : 1;   // an undiscovered mark at half opacity (2026-12-13)
        for (let k = 0; k < idx.length; k++) {
          const i = idx[k], j = 3 * i, a0 = ax[j], a1 = ax[j + 1], a2 = ax[j + 2];
          const z = r6 * a0 + r7 * a1 + r8 * a2;
          if (z < 0.005) continue;
          const mk = marks[i], ox = mk.ox || 0, oy = mk.oy || 0;   // a stack nudged off another mark (decision c): a pixel offset, held through a gesture
          const x = cx + (r0 * a0 + r1 * a1 + r2 * a2) * r + ox, y = cy - (r3 * a0 + r4 * a1 + r5 * a2) * r + oy;
          if (x - e < 0 || y - e < 0 || x + e > W || y + e > H) continue;
          let hidden = false;
          for (let c = 0; c < nch; c++) { const cr = ch[c]; if (x - e < cr[2] && x + e > cr[0] && y - e < cr[3] && y + e > cr[1]) { hidden = true; break; } }
          if (hidden) continue;
          lx[ln] = x; ly[ln] = y; lh[ln] = h; li[ln] = i; ln++;
          if (ox || oy) hair.push(ln - 1);
          if (i === selI) { selK = ln - 1; continue; }
          if (z < 0.2) { faint.push(ln - 1); continue; }   // near the limb: faded, drawn singly below
          const s = sp || markSprite(shape, h, lw, g.mine, marks[i].count || (marks[i].members ? marks[i].members.length : 0));
          ctx.drawImage(s.c, snap(x - s.half), snap(y - s.half), s.w, s.w);
        }
      }
      ctx.globalAlpha = 1;
      L.ln = ln;
      if (hair.length) {   // drawn after the rings' blits in frame order, but a hairline is 1 px and ends at the ring's edge, so it never crosses a ring
        ctx.lineCap = "round";
        for (const k of hair) {
          const m = marks[li[k]], ox = m.ox || 0, oy = m.oy || 0, d = Math.hypot(ox, oy), hh = lh[k], lw = markLine(hh);
          const sq = m.shape === "square", ext = sq ? Math.max(Math.abs(ox), Math.abs(oy)) : d;   // a capital's SQUARE is left at its side, not at the circle through its sides: the line starts on the outline, never inside a corner over the count (2026-10-19, a ring moved again for its name)
          if (ext <= hh - 1) continue;   // the true point still lies under the ring
          const r0 = (hh - lw / 2) * d / ext, x1 = lx[k] - ox, y1 = ly[k] - oy, x0 = lx[k] - ox / d * r0, y0 = ly[k] - oy / d * r0;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
          ctx.lineWidth = 3; ctx.strokeStyle = haloCss; ctx.stroke(); ctx.lineWidth = 1; ctx.strokeStyle = inkCss; ctx.stroke();
          ctx.beginPath(); ctx.arc(x1, y1, 1.5, 0, 6.283185307179586); ctx.fillStyle = inkCss; ctx.fill();
        }
      }
      if (faint.length) {
        for (const k of faint) {
          const m = marks[li[k]], s = markSprite(m.shape, lh[k], markLine(lh[k]), m.st === 2, m.count || (m.members ? m.members.length : 0));
          const z = rot[6] * m.a[0] + rot[7] * m.a[1] + rot[8] * m.a[2];
          ctx.globalAlpha = Math.max(0.05, Math.min(1, z / 0.2)) * (greyNow && m.st !== 2 ? GREY_ALPHA : 1); ctx.drawImage(s.c, snap(lx[k] - s.half), snap(ly[k] - s.half), s.w, s.w);
        }
        ctx.globalAlpha = 1;
      }
      if (selK >= 0) {
        const m = marks[li[selK]], path = new Path2D();
        markInto(path, m.shape, lx[selK], ly[selK], lh[selK] + 1, 2);
        ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.lineWidth = 2; paintMark(ctx, path, m.st === 2, true);
        if (m.members) {   // the open stack's count, over its highlighted ring
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.font = `700 ${(A.STACK_FONT_PX * LS).toFixed(1)}px ${faces[(STYLE_BY_ID.city || STYLE_BY_ID.town).face]}`;
          ctx.fillStyle = countInk(m.st === 2); ctx.fillText(String(m.count || m.members.length), lx[selK], ly[selK] + 0.5);
          ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
        }
      }
      if (focusId && L.markIndex.has(focusId)) {
        const fi = L.markIndex.get(focusId);
        for (let k = 0; k < ln; k++) if (li[k] === fi) { ctx.strokeStyle = "#45549c"; ctx.lineWidth = 2; ctx.strokeRect(lx[k] - lh[k] - 3, ly[k] - lh[k] - 3, 2 * lh[k] + 6, 2 * lh[k] + 6); break; }
      }
      L.lastMarkMs = performance.now() - t0; stats.markDraw.push(L.lastMarkMs); if (stats.markDraw.length > 600) stats.markDraw.shift();
    }
    /* the live marks (the last frame's) as entries, for the tap and the tests: only those within `radius` of (x, y) when given */
    function liveEntries(x, y, radius) {
      const out = [], n = L.ln || 0, r2 = radius * radius, all = x == null;
      for (let k = 0; k < n; k++) { if (!all) { const dx = L.lx[k] - x, dy = L.ly[k] - y; if (dx * dx + dy * dy > r2) continue; } out.push({ m: L.marks[L.li[k]], x: L.lx[k], y: L.ly[k], h: L.lh[k] }); }
      return out;
    }
    /* ---- THE FAN (Phase 3b, stacks removed) ----
       A tap picks the NEAREST mark within a finger (22 px on a phone, 12 with a mouse). Where more than one lies within it — or several
       share one exact point — they fan out round the tap point: each at its true position joined to a copy of itself on a circle, with its
       name, and the next tap picks one. A tap on empty ground, or Escape, closes the fan; so does any move of the view (the marks'
       true positions would no longer be under the lines). No count and no cycling chip: the reader chooses from what is drawn. */
    const FAN_MAX = 14;
    let fan = null;
    function markRadius(touch) { return touch || PHONE ? 22 : 16; }   // a hit area of at least 32 px (decision e); a finger reaches 22
    /* THE TAP RULES (2026-10-17; the owner's phone, decision b). A mark, a name or a face opens a popup ONLY IF IT HAS AT LEAST ONE CARD — in the
       Personal Atlas one of the reader's own, in the Full Atlas any card of a collection that is on, on the plain Map any card at all (study.js
       `tappableSet`). Everything else is not tappable: no hit area, no highlight, no popup — its name is still drawn. That holds for places, for
       polities and peoples (a face under the finger answers only when its entity has a card) and for water (the nearest-sea fallback is gone:
       a sea opens from its own name when that has cards, and a tap on open water does nothing). THE ATLAS PAGE ONLY: a hub (`EMBED`) — Find it
       and the card windows — keeps every face tappable, and a host without a study layer (`SU`) keeps v1's answer. Before the study index is
       read nothing is tappable; a deep link, a search result and the glossary's pin open a place as before (they are not taps). */
    function tappable(id) {
      if (EMBED || !SU) return true;
      if (typeof id === "string" && id.charCodeAt(0) === 115 && id.startsWith("stk:")) return true;   // a city stack: made only of places with cards
      if (!ST.ready || !ST.tappable) return false;
      return ST.tappable.has(placeOf(id));   // a battle's mark and name open the place it stands on (2026-12-05)
    }
    const placeOf = (id) => (root.AtlasStudy && root.AtlasStudy.battlePlace ? root.AtlasStudy.battlePlace(id) : id);   // "btl:<place>:<year>" → the place (study.js)
    const stackMark = (id) => (L.markIndex.has(id) ? L.marks[L.markIndex.get(id)] : null);
    function marksNear(x, y, radius) {
      const A = root.AtlasStudy; if (!A || !L.ln) return [];
      const near0 = liveEntries(x, y, radius).filter((e) => tappable(e.m.id));
      const bp = new Set(); for (const e of near0) if (e.m.battle) bp.add(placeOf(e.m.id));   // a battle and the mark of the place it stands on are ONE target — both open the place (2026-12-05): never a fan of the two
      const near = bp.size ? near0.filter((e) => e.m.battle || !bp.has(e.m.id)) : near0;
      return near.length < 2 ? near : A.nearMarks(near, x, y, radius).map((i) => near[i]);
    }
    function fanSig() { return view.lon.toFixed(5) + "," + view.lat.toFixed(5) + "," + view.zoom.toFixed(5) + "," + cssW + "x" + cssH; }
    function closeFan(silent) { if (!fan) return false; fan = null; if (!silent) invalidateLabels(); return true; }
    function openFan(x, y, near) {
      const A = root.AtlasStudy, ctx = lctx, st = STYLE_BY_ID.town || STYLE_BY_ID.city;
      ctx.font = fontOf(st, 12 * LS);
      const mem = near.slice(0, FAN_MAX).map((e) => { const row = G.byId.get(e.m.id), rn = placeRenames(); const name = e.m.members ? e.m.name + " — " + e.m.count + " places" : e.m.battle ? e.m.name : row ? A.labelText((rn && (rn[row.kind + "|" + row.name] || rn[row.name])) || row.name, row.aliases).text : e.m.id; return { e, name, x: e.x, y: e.y, w: ctx.measureText(name).width }; });
      const f = A.fanOut(mem, { x, y }, { W: cssW, H: cssH, chrome: L.chrome || [], max: FAN_MAX, half: 9 * LS });
      fan = { x, y, sig: fanSig(), mem, slots: f.slots.map((sl) => Object.assign({}, sl, { mem: mem[sl.i] })), clear: f.clear };
      sel.stack = []; sel.at = null; stackBtn.hidden = true;
      announce("Choose one: " + mem.map((m) => m.name).join(", "));
      invalidateLabels();
    }
    function drawFan(ctx) {
      if (!fan) return;
      if (fan.sig !== fanSig()) { fan = null; return; }
      const st = STYLE_BY_ID.town || STYLE_BY_ID.city;
      ctx.globalAlpha = 1; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(fan.x, fan.y, 3, 0, Math.PI * 2); ctx.fillStyle = inkCss; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
      for (const sl of fan.slots) {
        const m = sl.mem;
        ctx.strokeStyle = haloCss; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(sl.x, sl.y); ctx.stroke();
        ctx.strokeStyle = inkCss; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(sl.x, sl.y); ctx.stroke();
      }
      for (const sl of fan.slots) {
        const m = sl.mem, mk = m.e.m, path = new Path2D(), hot = mk.id === sel.id;
        markInto(path, mk.shape, sl.x, sl.y, 8 * LS, 2);
        ctx.lineWidth = 2; paintMark(ctx, path, mk.st === 2, hot);
        ctx.font = fontOf(st, 12 * LS); ctx.textBaseline = "middle"; ctx.textAlign = sl.right ? "left" : "right";
        const tx = sl.right ? sl.x + 13 * LS : sl.x - 13 * LS;
        ctx.lineWidth = 3; ctx.strokeStyle = haloCss; ctx.strokeText(m.name, tx, sl.y); ctx.fillStyle = inkCss; ctx.fillText(m.name, tx, sl.y);
      }
      ctx.textAlign = "left";
    }
    function pickMark(m) {
      const row = G.byId.get(placeOf(m.id));
      closeFan(true);
      sel.stack = []; sel.index = 0; sel.at = null; stackBtn.hidden = true;
      if (m.members) { openStack(m); return; }
      if (row) selectRow(row, { open: true, push: true });
    }
    // a tap while the fan is open: one of its copies or names picks that mark; anywhere else closes the fan, and a tap that lands on
    // empty ground does nothing more (a tap on another mark or a name goes on to be picked as usual). Returns true when the tap is spent.
    function pickFan(x, y, touch) {
      const f = fan; closeFan(true);
      let best = null, bd = Infinity;
      for (const sl of f.slots) {
        const r = sl.rect, inRect = x >= r[0] - 3 && x <= r[2] + 3 && y >= r[1] - 3 && y <= r[3] + 3;
        const d = Math.hypot(sl.x - x, sl.y - y);
        if ((inRect || d <= (touch || PHONE ? 22 : 14)) && d < bd) { bd = d; best = sl; }
      }
      if (best) { pickMark(best.mem.e.m); return true; }
      invalidateLabels();
      return !marksNear(x, y, markRadius(touch)).length && !hitAt(x, y).length;
    }

    /* every frame: each placed label at its anchor's CURRENT position (a translation — the layout is only
       recomputed on settle), skipped behind the horizon, faded near the limb; the live hit rects are kept */
    /* A LABEL IS ALWAYS WHOLE AND CLEAR OF THE CONTROLS (Phase 4c; the owner's phone showed "ille" for Lille, "Strasbour", and Essen under the "?"
       button). The layout puts every label inside the frame and off every control — but only when the view settles; during a drag, a
       wheel or a pinch each label is drawn at its layout position plus the pan since, so it slid out under the frame's edge and under
       the chrome until the next layout landed. The rule the layout applies is applied again here, to the label's rectangles at their
       CURRENT place: one that no longer fits wholly inside the frame, or touches a control (the rectangles of the last layout), is not
       drawn this frame and cannot be tapped — dropped, never clipped or covered; the next layout brings the right ones back. */
    function labelFits(p, dx, dy) {
      const rs = p.rects; if (!rs) return true;
      const ch = L.chrome || [];
      for (let i = 0; i < rs.length; i++) {
        const q = rs[i], x0 = q[0] + dx, y0 = q[1] + dy, x1 = q[2] + dx, y1 = q[3] + dy;
        if (x0 < 0 || y0 < 0 || x1 > cssW || y1 > cssH) return false;
        for (let j = 0; j < ch.length; j++) { const c = ch[j]; if (x0 < c[2] && x1 > c[0] && y0 < c[3] && y1 > c[1]) return false; }
      }
      return true;
    }
    /* THE SELECTED STATE'S OUTLINE AND GLOW (2026-10-18, whole-state selection; the card windows' selection brought to the Atlas page). The faces the selected entity has
       in the year (`selectedFaces`: a state's face of the step, a people's presence face) are asked of the worker as rings at the view's resident level (`face-rings`,
       unit vectors), kept until the faces or the level change, and stroked here every frame under the marks and the names — the line in the gold, the glow only on a
       settled frame (a gesture frame draws the line alone, as a card window's rim does; `gestureLive`). A point behind the horizon breaks the path. The fill is the
       history style's (SEL_GOLD in `entColour` / `uploadStyle`). The selection lives in `time.selected` and so survives a drag, a zoom and a year change that keeps
       the entity alive; a year it is not alive in draws nothing and the next year it is draws it again; a tap on stateless ground clears it (`clearSelection`); Close shuts the card and keeps it (2026-12-05). */
    let selRings = null, selRingsPending = null;
    function selectedFaces() { if (EMBED || time.selected < 0 || !time.hist) return []; const out = []; for (const a of time.alive) if (a.ent === time.selected) out.push(a.face); for (const a of time.palive) if (a.ent === time.selected) out.push(a.face); return out; }
    function wantSelRings(faces, core) {
      const key = (core ? "c" : "") + faces.join(",") + "@" + Math.min(2, view.level);
      if ((selRings && selRings.key === key) || selRingsPending === key) return;
      selRingsPending = key; postToWorker({ type: "face-rings", seq: key, faces, core: !!core, level: Math.min(2, view.level) });
    }
    function drawSelection(ctx) {
      let faces = selectedFaces(), core = false; if (!faces.length) { faces = modernSelFaces(); core = faces.length > 0; }   // a country of today (Spotlight's second pass): its core rings
      if (!faces.length) { if (selRings) selRings = null; return; }
      wantSelRings(faces, core);
      if (selRings && (selRings.key.charAt(0) === "c") !== core) return;
      if (!selRings || !selRings.faces.length || !selRings.faces.every((f) => faces.indexOf(f) >= 0)) return;   // the entity's face changed with the year: nothing until the new rings land
      const rot = view.rot, r = view.radius, cx = view.cx, cy = view.cy;
      ctx.save(); ctx.beginPath();
      for (const ring of selRings.rings) {
        const n = ring.length / 3; let up = false;
        for (let i = 0; i <= n; i++) {
          const j = (i % n) * 3, X = ring[j], Y = ring[j + 1], Z = ring[j + 2];
          if (rot[6] * X + rot[7] * Y + rot[8] * Z < 0.002) { up = false; continue; }
          const x = cx + r * (rot[0] * X + rot[1] * Y + rot[2] * Z), y = cy - r * (rot[3] * X + rot[4] * Y + rot[5] * Z);
          if (up) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          up = true;
        }
      }
      /* SPOTLIGHT'S LIFT (2026-12-04): the state casts a soft shadow down onto the map (filled with the shadow on, then the fill itself cut away, so only the shadow
         outside it stays: this canvas is over the map), then a dark outline — no gold. The shadow waits for the gesture's end, as the glow did. */
      if (!gestureLive()) {
        ctx.save(); ctx.shadowColor = histDark ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.38)"; ctx.shadowOffsetY = 5; ctx.shadowBlur = 10; ctx.fillStyle = "#000"; ctx.fill("evenodd"); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fill("evenodd"); ctx.restore();
      }
      ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.lineWidth = 1.2; ctx.strokeStyle = "#ffffff";   // 1.2 px (2026-12-05, the owner: half as thick as the 2.4 it was)
        // white in every theme (2026-12-05, the owner: "highlighted areas should have a white outline, not black")
      ctx.stroke(); ctx.restore();
    }
    function drawLabels() {
      const t = performance.now();
      const ctx = lctx;
      { const k = labelRes(); ctx.setTransform(k, 0, 0, k, 0, 0); }   // the gesture's resolution (sizeLabelCanvas)
      ctx.clearRect(0, 0, cssW, cssH);
      const rot = view.rot, r = view.radius, cx = view.cx, cy = view.cy;
      const live = [];
      drawSelection(ctx);   // the selected state's gold outline, under everything (2026-10-18)
      drawMarks(ctx);   // the study layer's marks, under the names
      for (const p of L.placed) {
        const a = p.a; if (!a) continue;
        if (p.hist && time.aliveEnt && p.id.charCodeAt(0) === 112 && p.id.startsWith("pol:") && !time.aliveEnt.has(p.id)) continue;   // a polity no longer alive (the layout is held while the pin is dragged)
        const z = rot[6] * a[0] + rot[7] * a[1] + rot[8] * a[2];
        if (z < 0.005) continue;
        const sx = cx + (rot[0] * a[0] + rot[1] * a[1] + rot[2] * a[2]) * r, sy = cy - (rot[3] * a[0] + rot[4] * a[1] + rot[5] * a[2]) * r;
        const dx = sx - p.sx, dy = sy - p.sy;
        if ((dx || dy) && !labelFits(p, dx, dy)) continue;
        /* NOTHING IS MUTED (2026-10-29, the owner's phone: Rome "still displayed half-transparently on the personal atlas"). Phase 3b drew whatever was not the
           reader's at 0.4 in Personal; since decision a of 2026-10-18 Personal draws only what a studied card discovered, and the one thing left under the mute was
           a discovered state's period capital (Rome under the Roman Republic, no Rome card studied) — its square and name at 0.4. It is drawn like any other name */
        ctx.globalAlpha = Math.min(1, z / 0.2) * (greyNow && p.st !== 2 && p.id !== sel.id ? GREY_ALPHA : 1);   // an undiscovered name (and its dot) at half opacity (2026-12-13)
        if (p.marker) drawMarker(ctx, p.marker[0] + dx, p.marker[1] + dy, p.marker[2], p.marker[3], p.id === sel.id, p);
        if (p.sprite) ctx.drawImage(p.sprite.c, p.sprite.x0 + dx, p.sprite.y0 + dy, p.sprite.w, p.sprite.h);
        const hit = [p.hit[0] + dx, p.hit[1] + dy, p.hit[2] + dx, p.hit[3] + dy];
        if (p.id === focusId) { ctx.strokeStyle = "#45549c"; ctx.lineWidth = 2; ctx.strokeRect(hit[0] - 3, hit[1] - 3, hit[2] - hit[0] + 6, hit[3] - hit[1] + 6); }
        live.push({ p, dx, dy, hit });
      }
      ctx.globalAlpha = 1;
      drawFan(ctx);
      L.live = live;
      L.lastDrawMs = performance.now() - t; stats.labelDraw.push(L.lastDrawMs); if (stats.labelDraw.length > 600) stats.labelDraw.shift();
    }
    // the labels and markers under (x, y), the smallest first; a hit target is at least HIT_MIN wide on touch
    function hitAt(x, y) {
      const out = [];
      for (const e of L.live) {
        if (!tappable(e.p.id)) continue;   // a name with no card is not a hit target (the tap rules)
        const h = e.hit; const ex = Math.max(0, (HIT_MIN - (h[2] - h[0])) / 2), ey = Math.max(0, (HIT_MIN - (h[3] - h[1])) / 2);
        if (x >= h[0] - ex && x <= h[2] + ex && y >= h[1] - ey && y <= h[3] + ey) out.push(e);
      }
      return out.sort((p, q) => (p.hit[2] - p.hit[0]) * (p.hit[3] - p.hit[1]) - (q.hit[2] - q.hit[0]) * (q.hit[3] - q.hit[1]));
    }

    /* ---- picking: labels and markers under the finger, the water ID pass, the faces pass, the nearest sea ---- */
    function stackAt(x, y) {
      const out = [], seen = new Set();
      const add = (row) => { if (row && !seen.has(row.id) && tappable(row.id)) { seen.add(row.id); out.push(row); } };   // only what has a card (the tap rules)
      for (const h of hitAt(x, y)) add(G.byId.get(placeOf(h.p.id)));
      if (R.levelLoaded(0)) {
        const w = R.pick(view, x, y, "water");
        if (w && w.waterArc != null && arcRiver) { const ri = arcRiver[w.waterArc]; if (ri >= 0) add(G.byRiver.get(ri)); }
        if (w && w.lakeFace != null && waterFaceEntity && waterHeader) { const e = waterHeader.entities[waterFaceEntity[w.lakeFace]]; if (e) add(G.byId.get(e.id)); }
        /* Phase 2c — the PRESENCES under the point, topmost first (the ID pass returns the topmost face; the presence pass is asked again with the
           faces already found skipped, so two peoples that overlap are both named), and then the states: the stack the card's chip lists is
           every entity under the point in the year — "Scythians · people", "Bosporan Kingdom · state" */
        const hasP = !!(time.hist && time.pOnScreen && time.pOnScreen.length);
        if (hasP) {
          const skip = new Set();
          for (let n = 0; n < 6; n++) { const p = R.pick(view, x, y, "land", { layer: "presence", skip }); if (!p || p.histFace == null) break; skip.add(p.histFace); const pe = time.ents[time.faceEntity[p.histFace]]; if (pe) add(G.byId.get(pe.id)); }
        }
        const f = R.pick(view, x, y, "land", hasP ? { layer: "states" } : undefined);
        // Phase 2a: a historical face answers first — the polity, or a contested face's two claimants; the present-day country
        // only in a present year (before it, it is not an entity)
        if (f && f.histFace != null && time.hist) { const e = time.ents[time.faceEntity[f.histFace]]; if (e) { if (e.kind === "contested") { for (const p of e.partners) add(G.byId.get(p)); add(G.byId.get(e.id)); } else add(G.byId.get(e.id)); } }
        else if (f && f.face != null && header && faceEntity && time.present) { const ent = header.entities[faceEntity[f.face]]; if (ent) { add(G.byId.get(ent.id)); if (ent.parent) add(G.byId.get(ent.parent)); } }
      }
      // open water, a stateless land or a desert: NOTHING (2026-10-17). The nearest-sea fallback — the nearest sea or ocean name on screen, else the
      // nearest by angle, for ANY tap that found nothing — opened a sea's card from a tap in the Sahara; a sea now opens from its own name only.
      return out;
    }
    function pickAt(x, y, touch) {
      if (!stats.ready && !R.levelLoaded(0)) return;
      if (fan && pickFan(x, y, touch)) return;
      // the nearest mark within a finger; several within it fan out round the tap (no count, no chip), one picks at once
      const near = marksNear(x, y, markRadius(touch));
      if (near.length === 1) { pickMark(near[0].m); return; }
      // a tap INSIDE a city ring opens the ring (the stack is the one target a reader aims at; a nudged ring stands among its neighbours' dots — decision c — and a fan every time would hide the stack behind a choice)
      if (near.length > 1) { const ring = near.find((e) => e.m.members && Math.hypot(e.x - x, e.y - y) <= e.h); if (ring) { pickMark(ring.m); return; } openFan(x, y, near); return; }
      const hs = hitAt(x, y).find((h) => h.p.id.startsWith("stk:")); if (hs) { const m = stackMark(hs.p.id); if (m) { pickMark(m); return; } }   // the stack's own name
      const again = sel.at && Math.hypot(sel.at[0] - x, sel.at[1] - y) < 10 && performance.now() - sel.t < 5000 && sel.stack.length > 1;
      if (again) { sel.index = (sel.index + 1) % sel.stack.length; sel.t = performance.now(); showStack(); selectRow(sel.stack[sel.index], { open: true, push: true, stack: true }); return; }
      const stack = stackAt(x, y);
      sel.at = [x, y]; sel.t = performance.now(); sel.stack = stack; sel.index = 0;
      if (!stack.length) { clearSelection(); return; }
      showStack();
      selectRow(stack[0], { open: true, push: true, stack: true });
    }
    function showStack() {
      const n = sel.stack.length;
      stackBtn.hidden = true;   // 2026-10-18: the chip is never shown — the popup's selector of names lists the stack (renderHere); the text below is kept for the aria-label
      if (n < 2 || !sel.at) return;
      const word = (row) => { const a = AS2(); const k = row.kind; const w = a ? a.kindWord(k) : k === "polity" ? "state" : k; return (KIND_LABEL[k] ? (a ? w : w) : w).toLowerCase(); };
      const cur = sel.stack[sel.index], anyPres = sel.stack.some((r) => r.kind === "people" || r.kind === "culture" || r.kind === "extent");
      // "Scythians · people": a name and what it is; with a people in the stack the chip lists every entity under the point (2c)
      stackBtn.textContent = `${n} here · ${sel.index + 1}/${n} ${cur.name}` + (anyPres ? " · " + word(cur) : "");
      if (anyPres) { const all = document.createElement("span"); all.className = "atlas2-stack-all"; all.textContent = " " + sel.stack.map((r) => r.name + " · " + word(r)).join(" / "); stackBtn.appendChild(all); }
      stackBtn.setAttribute("aria-label", `${n} places here: ${sel.stack.map((r) => r.name + ", " + word(r)).join("; ")}. Showing ${cur.name}; activate to see the next`);
      stackBtn.style.left = Math.max(8, Math.min(cssW - 180, sel.at[0] + 14)) + "px"; stackBtn.style.top = Math.max(8, Math.min(cssH - 40, sel.at[1] + 14)) + "px";
    }
    stackBtn.addEventListener("click", () => { if (sel.stack.length < 2) return; sel.index = (sel.index + 1) % sel.stack.length; sel.t = performance.now(); showStack(); selectRow(sel.stack[sel.index], { open: true, push: true, stack: true }); });
    /* announcements (§2.9, Phase 1d): one polite live region speaks the selection — "France, country" — and, when the
       stack chip is up, how many places share the spot; the caption's own live region speaks hover names */
    const announceEl = el.querySelector(".atlas2-announce");
    let announceTimer = 0;
    function announce(text) { if (announceTimer) clearTimeout(announceTimer); announceTimer = setTimeout(() => { announceTimer = 0; announceEl.textContent = ""; announceEl.textContent = text; }, 50); }
    function selectRow(row, o) {
      o = o || {};
      closeFan(true);   // a selection from anywhere (a tap, the search, the keys, Back) ends the fan
      if (!o.stack) { sel.stack = []; sel.index = 0; sel.at = null; }   // the "Also here" list is the tap's; a search, the keys or Back start afresh (2026-10-18)
      sel.id = row.id;
      const face = (row.kind === "country" || row.kind === "admin1") && time.present ? faceOfId(row.id) : null;
      R.select(face); modernSelFace = face == null ? -1 : face; refreshModernBase();
      time.selected = row.hist && row.ent != null ? row.ent : -1; if (time.hist) { restyleHist(); if (time.view) time.view.pfaces = presenceDraw(time.fade ? time.fade.fromP : null, time.fade ? Math.min(1, (performance.now() - time.fade.t0) / FADE_MS) : 1); }
      caption.textContent = "";
      announce(row.name + ", " + (KIND_LABEL[row.kind] || row.kind).toLowerCase() + (sel.stack.length > 1 ? "; " + sel.stack.length + " places here" : ""));
      if (o.open) openCard(row);
      if (o.push) writeHash(true); else writeHash(false);
      for (const p of L.placed) if (p.id === row.id || p.sprite && p.id !== row.id && false) p.sprite = renderSprite(p);   // the selected label takes the accent
      requestLayout("select", true);
      invalidate();
    }
    // a selection made by a reader (a tap, a search result, the console) pushes a history entry so Back undoes it; one made
    // by Back or by a deep link at load (push: false) does not
    function selectById(id, o) { const row = G.byId.get(id); if (!row) return false; o = Object.assign({ push: true }, o || {}); if (o.fly) flyToRow(row, o.open); else selectRow(row, o); return true; }
    /* the glossary popup's "show on the Atlas" (Phase 3c): open a place by its registry id and fly there. The row may not be in
       `G` yet (a places.js row joins it when the study layer has loaded), so it waits like a deep link's place does — but flies */
    function showPlace(id) {
      if (!id || typeof id !== "string") return false;
      pendingFly = true;
      if (G.ready && stats.ready && G.byId.has(id) && selectById(id, { open: true, fly: true, push: true })) { pendingPlace = null; return true; }
      pendingPlace = id; return false;
    }
    function clearSelection() {
      const had = sel.id;
      sel.id = null; sel.stack = []; sel.index = 0; sel.at = null;
      R.select(null); caption.textContent = ""; stackBtn.hidden = true; if (modernSelFace >= 0) { modernSelFace = -1; refreshModernBase(); }
      if (time.selected >= 0) { time.selected = -1; if (time.hist) { restyleHist(); if (time.view) time.view.pfaces = presenceDraw(time.fade ? time.fade.fromP : null, time.fade ? Math.min(1, (performance.now() - time.fade.t0) / FADE_MS) : 1); } }
      if (had) announce("Nothing selected");
      closeCard();
      if (had) { for (const p of L.placed) if (p.id === had) p.sprite = renderSprite(p); writeHash(false); requestLayout("select", true); }
      invalidate();
    }
    // desktop hover: the top label under the pointer at once; the country under it when the pointer rests
    let hoverT = 0, hoverTimer = 0;
    function hoverAt(x, y) {
      const t = performance.now(); if (t - hoverT < 50) return; hoverT = t;
      if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = 0; }
      const mk = marksNear(x, y, 8)[0];
      if (mk) { const row = G.byId.get(mk.m.id); caption.textContent = mk.m.members ? mk.m.name + " — " + mk.m.count + " places" : row ? row.name : ""; canvas.style.cursor = "pointer"; return; }
      const h = hitAt(x, y)[0];
      if (h) { const row = G.byId.get(h.p.id); caption.textContent = row ? row.name : h.p.text; canvas.style.cursor = "pointer"; return; }
      canvas.style.cursor = "";
      hoverTimer = setTimeout(() => { hoverTimer = 0; if (disposed || dragging || !R.levelLoaded(0)) return; const f = R.pick(view, x, y, "land"); const ent = f && f.histFace != null && time.hist ? time.ents[time.faceEntity[f.histFace]] : f && f.face != null && header && time.present ? header.entities[faceEntity[f.face]] : null; caption.textContent = ent ? ent.name : ""; }, 180);
    }

    /* ---- the place card: a side column, a bottom sheet on a phone that opens shut ---- */
    let cardRow = null, cardOpen = false, sheetSnap = "tab", cardOpener = null;   // cardOpener: where focus was when the card opened; Escape and Close send it back there (§2.9); sheetSnap: the phone sheet's height, "peek" | "half" | "full" (2026-10-18)
    /* THE POPUP HAS THREE PARTS (2026-10-19, the owner's phone, decision a): the place's NAME, a close button, and the list of the cards set there
       (appendStudyCards). Nothing else — no kind chip, no "New discovery!" chip, no years, key facts, population grid, description, Wikipedia link,
       sources, or "N more cards in the Full Atlas" line. Two things stand beside them because they are navigation, not content: a city stack's pager
       (reflectStack) and, where two or more states or peoples lie under the tap, a small selector of their NAMES under the title (renderHere). */
    const hereEl = el.querySelector(".atlas2-card-here");
    function renderHere(row) {
      const list = sel.stack || [];
      if (list.length < 2 || !list.some((r) => r.id === row.id)) { hereEl.hidden = true; hereEl.innerHTML = ""; return; }
      hereEl.innerHTML = list.map((r) => `<button type="button" class="atlas2-here" data-here="${escText(r.id)}"${r.id === row.id ? ' aria-current="true"' : ""}>${escText(r.name)}</button>`).join("");
      hereEl.hidden = false;
    }
    hereEl.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-here]"); if (!b) return;
      const id = b.getAttribute("data-here"), k = sel.stack.findIndex((r) => r.id === id);
      if (k >= 0) { sel.index = k; sel.t = performance.now(); selectRow(sel.stack[k], { open: true, push: true, stack: true }); }
    });
    function openCard(row) {
      if (PHONE && menuOpen) showMenu(false);   // the card is a bottom sheet too: one at a time
      const wasOpen = cardOpen;
      if (!wasOpen) sheetSnap = "tab";   // a phone's sheet opens at its TAB every time (2026-12-10, on request: "it should open slightly until the horizontal drag bar at the top of the drawer is just above the timeline"; it opened at its peek from 2026-10-18); a second place while it is up keeps its height
      cardRow = row; cardOpen = true;
      cardEl.hidden = false;
      cardTitle.textContent = row.name;
      reflectStack(row);
      renderHere(row);
      cardBody.innerHTML = "";
      cardBody.scrollTop = 0;
      appendStudyCards(row);   // the cards about this place (Phase 3b): the whole of the body
      markDiscovery(row);
      el.classList.add("atlas2-has-card");
      reflectSheet();   // after the content: a phone's peek is measured against the head (a stack's pager makes it taller) and the rows
      // focus moves to the heading when the card OPENS (not when a second place replaces the first); the opener is
      // remembered unless focus was already inside the card
      if (!wasOpen) { const a = document.activeElement; cardOpener = a && el.contains(a) && !cardEl.contains(a) ? a : canvas; cardTitle.focus({ preventScroll: true }); }
    }
    /* DISCOVERY, SILENTLY (Phase 3c; the chip itself went 2026-10-19): a place the reader has studied and has not opened on the Atlas before is written to the
       existing `placesSeen` register the way v1 writes it (`discover` is the host's markSeen): no new field, the blob's shape and the sync untouched. Only a
       place the reader studied is marked; a re-render of the same card does not mark it again, closing and opening it again does not either. */
    let discId = null, discFresh = false;
    function markDiscovery(row) {
      if (row.id === discId) return;
      discId = row.id; discFresh = false;
      try { if (AS && SU && SU.seenPlace && SU.discover && ST.st && AS.isNewDiscovery(ST.st, row.id, row.name, SU.seenPlace)) { discFresh = true; SU.discover(row.name); } } catch (e) { discFresh = false; }
    }
    /* THE STACK'S POPUP (2026-10-17, decision d): opens with the city's name ("Rome — 7 places") and pages through the stack's places — swiping left and
       right, the arrow buttons, the keyboard's arrows while the card has focus, and a "2 of 7" indicator — each page the place's own card with its cards.
       The address follows the page's place (replaced, not pushed). A selection from anywhere else (a search, a tap on another mark) ends the stack. */
    let cardStack = null;
    const pagerEl = cardEl.querySelector(".atlas2-pager"), pagerList = pagerEl.querySelector(".atlas2-pager-list");
    /* THE STACK'S LIST (2026-10-17, decision f; the owner's phone: Rome's 39 central sites cannot separate at the closest zoom, so the only way through them
       was a 39-page swipe). A stack of more than STACK_LIST_MIN places also shows a scrollable list of its places' names above the pager; a tap on a name
       jumps to that place. The swipe, the arrows and the "n of N" indicator stay. The list is built once per stack and its current row marked on each page. */
    const STACK_LIST_MIN = 8;
    let pagerListFor = null;
    function reflectStackList(row) {
      const n = cardStack.ids.length;
      if (n <= STACK_LIST_MIN) { pagerList.hidden = true; pagerList.innerHTML = ""; pagerListFor = null; return; }
      if (pagerListFor !== cardStack.id) {
        pagerListFor = cardStack.id;
        pagerList.innerHTML = cardStack.ids.map((id, k) => { const r = G.byId.get(id); return `<li><button type="button" data-i="${k}">${escText(r ? r.name : id)}</button></li>`; }).join("");
      }
      pagerList.hidden = false;
      for (const b of pagerList.querySelectorAll("button[data-i]")) { const on = b.getAttribute("data-i") === String(cardStack.i); b.setAttribute("aria-current", on ? "true" : "false"); if (on) { const top = b.offsetTop, bottom = top + b.offsetHeight; if (top < pagerList.scrollTop || bottom > pagerList.scrollTop + pagerList.clientHeight) pagerList.scrollTop = Math.max(0, top - pagerList.clientHeight / 2 + b.offsetHeight / 2); } }
    }
    pagerList.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (!b || !cardStack) return; stackTo(Number(b.getAttribute("data-i"))); });
    function openStack(m) {
      if (!m || !m.members || !m.members.length) return;
      cardStack = { id: m.id, name: m.name || "", ids: m.members.slice(), i: 0 };
      const row = G.byId.get(cardStack.ids[0]);
      if (!row) { cardStack = null; return; }
      selectRow(row, { open: true, push: true });
      announce(cardStack.name + ", " + cardStack.ids.length + " places; showing " + row.name);
    }
    function reflectStack(row) {
      const on = !!(cardStack && cardStack.ids.includes(row.id));
      if (!on) cardStack = null;
      pagerEl.hidden = !on;
      if (!on) { pagerList.hidden = true; pagerList.innerHTML = ""; pagerListFor = null; return; }
      const i = cardStack.ids.indexOf(row.id), n = cardStack.ids.length; cardStack.i = i;
      cardTitle.textContent = cardStack.name + " — " + n + " places";
      pagerEl.querySelector(".atlas2-pager-name").textContent = row.name;
      pagerEl.querySelector(".atlas2-pager-n").textContent = (i + 1) + " of " + n;
      reflectStackList(row);
    }
    function stackStep(d) { if (cardStack && cardOpen) stackTo((cardStack.i + d + cardStack.ids.length) % cardStack.ids.length); }
    function stackTo(i) {
      if (!cardStack || !cardOpen) return;
      const n = cardStack.ids.length; i = ((i % n) + n) % n; const row = G.byId.get(cardStack.ids[i]);
      if (!row) return;
      cardStack.i = i;
      const keep = sheetSnap;
      selectRow(row, { open: true, push: false });
      sheetSnap = keep; reflectSheet();
      cardBody.scrollTop = 0;
      announce(row.name + ", " + (i + 1) + " of " + n);
    }
    pagerEl.querySelector(".atlas2-pager-prev").addEventListener("click", () => stackStep(-1));
    pagerEl.querySelector(".atlas2-pager-next").addEventListener("click", () => stackStep(1));
    cardEl.addEventListener("keydown", (e) => { if (!cardStack || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; if (e.key === "ArrowLeft") { e.preventDefault(); stackStep(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); stackStep(1); } });
    // a real swipe: a touch that travels 40 px sideways and more sideways than up or down
    let swipe = null;
    cardEl.addEventListener("touchstart", (e) => { if (!cardStack || e.touches.length !== 1) { swipe = null; return; } swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: performance.now() }; }, { passive: true });
    cardEl.addEventListener("touchend", (e) => { if (!swipe || !cardStack || !e.changedTouches.length) return; const dx = e.changedTouches[0].clientX - swipe.x, dy = e.changedTouches[0].clientY - swipe.y, dt = performance.now() - swipe.t; swipe = null; if (Math.abs(dx) >= 40 && Math.abs(dx) > 2 * Math.abs(dy) && dt < 1500) stackStep(dx < 0 ? 1 : -1); }, { passive: true });
    function closeCard(returnFocus) {
      const had = cardOpen;
      cardStack = null; pagerEl.hidden = true; pagerList.hidden = true; pagerList.innerHTML = ""; pagerListFor = null;
      discId = null; discFresh = false;
      cardOpen = false; cardRow = null; cardEl.hidden = true; el.classList.remove("atlas2-has-card"); el.classList.remove("atlas2-card-up"); el.classList.remove("atlas2-card-full"); cardEl.style.height = ""; cardEl.setAttribute("data-snap", "");
      if (had && returnFocus !== false) {
        const inside = document.activeElement && (cardEl.contains(document.activeElement) || document.activeElement === document.body);
        if (inside) { const back = cardOpener && cardOpener.isConnected && el.contains(cardOpener) ? cardOpener : canvas; back.focus({ preventScroll: true }); }
      }
      cardOpener = null;
    }
    /* closing the card keeps the selection (2026-12-05, the owner): the state stays highlighted until another is tapped or a tap lands on stateless ground */
    el.querySelector(".atlas2-card-close").addEventListener("click", () => { closeCard(); invalidate(); });
    /* THE PHONE'S BOTTOM SHEET (2026-10-18, the popup redesign; docs/atlas-v2-design.md §7 "The popup as a bottom sheet"): the card is docked on the frame's bottom edge
       (above the site's tab bar; the year rail steps aside under it, as it does under the menu) at one of THREE SNAP HEIGHTS — the peek (since 2026-10-19 the height of its
       content: the head and one to three rows, never over the half), the half (50 %) and the full (the frame less the 68 px of the search and menu buttons). A touch on the handle or the head drags it; a
       touch on the body drags it when the body is at its top and pulled down, or the sheet is not full and pulled up — otherwise the body scrolls. On release it snaps
       to the nearest height, a flick carrying it one height further; pulled below the peek it closes. A tap on the handle or the head goes to the next height. The map
       stays usable above it. .atlas2-card-up on the host (half or full) hides the zoom pill under it (styles.css); .atlas2-card-full the same for the full height. */
    /* THE TAB (2026-12-10, on request): a fourth, lowest height under the peek — the sheet risen only until its handle stands just above the year rail, which stays
       shown and in front of it (.atlas2-card-tab, styles.css). A place opens there; the reader drags the handle up for more, or down to close; a tap on the handle or
       the head goes to the peek, as from any height to the next. */
    const SNAPS = ["tab", "peek", "half", "full"], SHEET_TOP_PX = 68, FLICK = 0.35;   // FLICK: px/ms — faster than this carries the sheet one snap further than the nearest
    const sheetHead = el.querySelector(".atlas2-card-head"), sheetGrip = el.querySelector(".atlas2-grip");
    /* THE PEEK FITS ITS CONTENT (2026-10-19, decision b; it was 28 % of the frame whatever the popup held): the handle, the head (name, selector, pager), the body's padding, the sheet's
       border and the first one to three card rows — one card, one row; many, three — and never taller than the half. The half and the full are as before. */
    function sheetHeights() {
      const full = Math.max(120, cssH - SHEET_TOP_PX);
      const tab = Math.round(railEl.offsetHeight + (parseFloat(getComputedStyle(railEl).bottom) || 12) + sheetGrip.offsetHeight + 4);   // the rail is shown at the tab (its class is set before this is read)
      // On short landscape screens even half the frame can leave the grip under the slider.
      const half = Math.min(full, Math.max(tab, Math.round(cssH * 0.5)));
      if (cardEl.hidden) return { tab, peek: Math.min(half, 160), half, full };
      const cs = getComputedStyle(cardBody), lis = cardBody.querySelectorAll(".atlas2-study-list > li");
      let rows = 0; for (let k = 0; k < Math.min(3, lis.length); k++) rows += lis[k].offsetHeight;
      const fit = sheetGrip.offsetHeight + sheetHead.offsetHeight + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) + rows + (cardEl.offsetHeight - cardEl.clientHeight);
      return { tab: Math.min(tab, half), peek: Math.min(half, Math.max(Math.ceil(fit), 96, tab + 24)), half, full };
    }
    function reflectSheet() {
      const on = PHONE && cardOpen;
      el.classList.toggle("atlas2-card-tab", on && sheetSnap === "tab");
      if (!PHONE) { cardEl.style.height = ""; }
      else cardEl.style.height = sheetHeights()[sheetSnap] + "px";
      for (const k of SNAPS) cardEl.classList.toggle("atlas2-card-" + k, on && sheetSnap === k);
      cardEl.setAttribute("data-snap", on ? sheetSnap : "");
      el.classList.toggle("atlas2-card-up", on && sheetSnap !== "peek" && sheetSnap !== "tab");
      el.classList.toggle("atlas2-card-full", on && sheetSnap === "full");
    }
    function setSnap(k, silent) { if (SNAPS.indexOf(k) < 0) return; const was = sheetSnap; sheetSnap = k; reflectSheet(); if (!silent && was !== k && cardOpen) { announce("Place card " + (k === "full" ? "expanded" : k === "half" ? "at half height" : k === "tab" ? "lowered to its handle" : "at its peek")); requestLayout("select", true); } }
    const nextSnap = () => setSnap(SNAPS[(SNAPS.indexOf(sheetSnap) + 1) % SNAPS.length]);
    sheetGrip.addEventListener("click", () => { if (PHONE) nextSnap(); });
    sheetHead.addEventListener("click", (e) => { if (PHONE && !e.target.closest("button")) nextSnap(); });
    let sheetDrag = null;
    cardEl.addEventListener("touchstart", (e) => {
      if (!PHONE || e.touches.length !== 1) { sheetDrag = null; return; }
      const t = e.touches[0], scroller = e.target.closest(".atlas2-pager-list") || (cardBody.contains(e.target) ? cardBody : null);
      sheetDrag = { x0: t.clientX, y0: t.clientY, t0: performance.now(), h0: cardEl.getBoundingClientRect().height, scroller, moved: false, h: 0, from: sheetSnap };
    }, { passive: true });
    cardEl.addEventListener("touchmove", (e) => {
      if (!sheetDrag || e.touches.length !== 1) return;
      const t = e.touches[0], dy = t.clientY - sheetDrag.y0, dx = t.clientX - sheetDrag.x0;
      if (!sheetDrag.moved) {
        if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
        if (Math.abs(dx) > Math.abs(dy)) { sheetDrag = null; return; }   // sideways: the stack's page swipe
        if (sheetDrag.scroller && !((dy > 0 && sheetDrag.scroller.scrollTop <= 0) || (dy < 0 && sheetSnap !== "full"))) { sheetDrag = null; return; }   // the body scrolls itself
        sheetDrag.moved = true; cardEl.classList.add("atlas2-card-dragging");
      }
      if (e.cancelable) e.preventDefault();
      const hs = sheetHeights(); sheetDrag.h = Math.max(Math.round(hs.tab * 0.4), Math.min(hs.full, sheetDrag.h0 - dy)); cardEl.style.height = sheetDrag.h + "px";
    }, { passive: false });
    cardEl.addEventListener("touchend", (e) => {
      const d = sheetDrag; sheetDrag = null; if (!d || !d.moved) return;
      cardEl.classList.remove("atlas2-card-dragging"); if (e.cancelable) e.preventDefault();   // no click after a drag
      const dy = (e.changedTouches[0] ? e.changedTouches[0].clientY : d.y0) - d.y0, v = dy / Math.max(1, performance.now() - d.t0), hs = sheetHeights();
      if (d.h < hs.tab * 0.75 || (d.from === "tab" && v > FLICK && dy > 12)) { closeCard(); invalidate(); return; }   // pulled down past the tab, or flicked down from it: closed
      let k = SNAPS.reduce((best, s) => (Math.abs(hs[s] - d.h) < Math.abs(hs[best] - d.h) ? s : best), "tab");
      if (Math.abs(v) > FLICK) { const i = SNAPS.indexOf(d.from), j = SNAPS.indexOf(k); if (v < 0 && j <= i) k = SNAPS[Math.min(SNAPS.length - 1, i + 1)]; else if (v > 0 && j >= i) k = SNAPS[Math.max(0, i - 1)]; }
      setSnap(k);
    }, { passive: false });
    cardEl.addEventListener("touchcancel", () => { if (sheetDrag && sheetDrag.moved) { cardEl.classList.remove("atlas2-card-dragging"); reflectSheet(); } sheetDrag = null; }, { passive: true });
    /* choose the war a card window draws (the only way a war is drawn: the Atlas page has none since 2026-10-19), or null to let go. The year goes to the war's
       first year when it is outside its years, and the view to where its sides lie (the union of the faces of its members in those years). */
    function focusWar(id) {
      if (id && !(time.wars && time.wars[id])) return false;
      time.warFocus = id || null; computeWarShown();
      if (!id) { time.frontOn = false; time.frontDate = null; }   // letting the war go lets the front go with it (the hub is shared with the next window)
      if (id) {
        const w = time.wars[id];
        if (time.year < w.y[0] || time.year > w.y[1]) setYear(w.y[0]);
        else refreshWars();
        frameWar(id);
      } else refreshWars();
      return true;
    }
    function warFrame(id, short, share) {   // the view that fits both sides of a war: { lon, lat, kmpp }; `short` is the short side of the box it is for (Phase 4: a card window asks for its own)
      const w = time.wars && time.wars[id]; if (!w || !time.faceCap) return null;
      const vecs = [];
      for (const k of ["v", "l"]) { const ids = w[k].m.map((m) => m[0]).concat(w[k].x ? [w[k].x] : []); for (const eid of ids) { const ei = entityIndexOfId(eid); if (ei < 0) continue; const l = time.stepsOf.get(ei) || []; const st = l.find((s) => s[1] >= w.y[0] && s[0] <= w.y[1]); if (!st) continue; const fi = st[2]; vecs.push([time.faceCap[4 * fi], time.faceCap[4 * fi + 1], time.faceCap[4 * fi + 2], time.faceCap[4 * fi + 3]]); } }
      if (!vecs.length) return null;
      let mx = 0, my = 0, mz = 0; for (const v of vecs) { mx += v[0]; my += v[1]; mz += v[2]; } const len = Math.hypot(mx, my, mz) || 1; const c = [mx / len, my / len, mz / len];
      let ang = 0; for (const v of vecs) ang = Math.max(ang, Math.acos(Math.max(-1, Math.min(1, v[0] * c[0] + v[1] * c[1] + v[2] * c[2]))) + v[3] * (share == null ? 1 : share));
      const km = Math.max(3, Math.min(R_KM / base, ang * R_KM * 1.35 / (Math.max(120, short || Math.min(cssW, cssH)) / 2)));
      return { lon: Math.atan2(c[1], c[0]) * R2D, lat: Math.asin(Math.max(-1, Math.min(1, c[2]))) * R2D, kmpp: km };
    }
    /* Phase 4b: the two principal sides of a war for a card window's own labels and legend — { v, l }, each { n (the card's name for the side), lon, lat (the mean direction of its faces in the war's years, weighted by their size), members (the states tinted), extent (no state, only an authored extent: drawn as a wash, not as a border), faces, pface (the face of the side's principal entity in `year`, -1 when none), pcap ([lon, lat] of that entity's capital in `year`, or null) } or null when the side has no face in those years */
    function warSidesOf(id, year) {
      const w = time.wars && time.wars[id]; if (!w || !time.faceCap) return null;
      const out = {};
      for (const k of ["v", "l"]) {
        const sd = w[k]; let mx = 0, my = 0, mz = 0, wt = 0, members = 0; const faces = [];
        // `faces`: the face each of the side's entities HAS IN `year` (a window's display year; with no year, the first step in the war's years) — what the window's labels are placed on (faceAnchors); an entity with no step in that year (a gap in the source: England and Normandy in 1076) has none, drawn or named
        // (the centroid below still counts the first step in the war's years, as the window's frame always has)
        const add = (eid) => { const ei = entityIndexOfId(eid); if (ei < 0) return false; const l = time.stepsOf.get(ei) || []; const atYear = year != null && l.find((q) => q[0] <= year && q[1] >= year), st = atYear || l.find((q) => q[1] >= w.y[0] && q[0] <= w.y[1]); if (!st) return false; const fi = st[2], r = time.faceCap[4 * fi + 3], a = r * r + 1e-6; mx += time.faceCap[4 * fi] * a; my += time.faceCap[4 * fi + 1] * a; mz += time.faceCap[4 * fi + 2] * a; wt += a; if ((atYear || year == null) && faces.indexOf(fi) < 0) faces.push(fi); return true; };
        for (const m of sd.m) if (add(m[0])) members++;
        const extent = !members && !!sd.x && add(sd.x);
        if (!wt) { out[k] = null; continue; }
        const len = Math.hypot(mx, my, mz) || 1;
        /* `pface`: the face the side's PRINCIPAL entity (`sd.p`, the entity its name stands for: wars.js, build-wars.js) HAS IN `year`, or -1 when it has none there (or the side has no principal) — the face the window puts the side's name on */
        let pface = -1;
        if (sd.p) { const ei = entityIndexOfId(sd.p); if (ei >= 0) { const l = time.stepsOf.get(ei) || [], atYear = year != null && l.find((q) => q[0] <= year && q[1] >= year), st = atYear || l.find((q) => q[1] >= w.y[0] && q[0] <= w.y[1]); if (st && (atYear || year == null)) pface = st[2]; } }
        /* `pcap`: the principal's own capital in that year (Wikidata's P36 as the history header carries it: `cities`) — where the principal's HOME is, the piece of its face the name stands on */
        const cyr = year != null ? year : Math.round((w.y[0] + w.y[1]) / 2), cap = sd.p && time.hist && time.hist.header ? (time.hist.header.cities || []).find((c) => c.entity === sd.p && c.from <= cyr && c.to >= cyr) : null;
        out[k] = { n: sd.n, lon: Math.atan2(my, mx) * R2D, lat: Math.asin(Math.max(-1, Math.min(1, mz / len))) * R2D, members, extent, hasExtent: !!sd.x, faces, pface, pcap: cap ? [cap.lon, cap.lat] : null };
      }
      return out;
    }
    /* PHASE 4 PHONE FIXES: a point inside each of the given history faces, on the visible part of the CURRENT view, from the worker (`face-anchors`; the label path's own anchor). The reply is `cb(rows, view)` with the view the
       question was asked in (rot, radius, cx, cy, W, H), because the anchors are screen points of THAT view and the window turns them into points on the sphere to carry them through the next gesture. */
    let faceAnchorSeq = 0; const faceAnchorWait = new Map();
    /* AN EXTENT AS A CARD WINDOW'S AREA (2026-11-19, gr-231's whole Spartan state; docs/atlas-v2-card-windows.md "An extent as a members group"): the rings of the faces the
       given entities have in year `y`, as unit vectors (the worker's `face-rings`, the selection outline's walk), for a window to fill and outline on its own canvas. The
       engine draws an extent only where a war gives it a role (`presShown`); this hands the window the geometry instead and changes nothing the engine draws. cb(null) until
       the history is in; cb({ faces: [], rings: [] }) when none of the entities is alive in `y`. */
    let entRingSeq = 0; const entRingWait = new Map();
    function entityRings(ids, y, level, cb) {
      if (!time.hist || !time.hist.ready || !time.stepsOf || disposed) { cb(null); return; }
      const faces = [];
      for (const id of ids || []) { const i = entityIndexOfId(id); const l = i >= 0 ? time.stepsOf.get(i) : null; if (l) for (const st of l) if (st[0] <= y && st[1] >= y && faces.indexOf(st[2]) < 0) faces.push(st[2]); }
      if (!faces.length) { cb({ faces: [], rings: [] }); return; }
      const seq = "ent-rings:" + (++entRingSeq); entRingWait.set(seq, cb);
      postToWorker({ type: "face-rings", seq, faces, level: Math.max(0, Math.min(2, level | 0)) });
    }
    /* THE STATES OF A YEAR, NAMED (Nov 2026, on request: Find it's area round names "all the other states on the map of that year" once the answer is revealed). Every polity alive in `y` (never a people, a
       culture, an authored extent or the front: `aliveAt` already leaves those out) with the face it has then and the name the Atlas shows for it in that year (`nameIn`: the dated display-name overrides). [] before the history is in. */
    function statesAt(y) {
      if (!time.hist || !time.hist.ready || !time.stepsOf) return [];
      const out = [];
      for (const a of aliveAt(y)) { const e = time.ents[a.ent]; if (!e || e.kind !== "polity" || e.unlinked) continue; out.push({ face: a.face, id: e.id, n: nameIn(e.id, y, e.name) }); }
      return out;
    }
    function faceAnchors(faces, cb, near) {   // `near`: [{ face, lon, lat }] — for a face, the point (its principal's capital) whose nearest piece the anchor is searched in
      if (!faces || !faces.length || disposed) { cb([], null); return; }
      rotation(); const q = { rot: Array.from(view.rot), radius: view.radius, cx: view.cx, cy: view.cy, W: cssW, H: cssH, level: Math.min(2, view.level) }, seq = ++faceAnchorSeq;
      faceAnchorWait.set(seq, { cb, q }); postToWorker(Object.assign({ type: "face-anchors", seq, faces, near: near || [] }, q));
    }
    /* A WAR WINDOW'S TIMELINE STEPS (2026-10-19; atlas-windows.js): the dated steps at which the war's own picture changes, from the loaded history and the wars table. `years`: the years of the war at which the faces
       of its two sides (each member inside its own window, and the authored extent) differ from the year before — the first year a side stands is the first step; a year in which no side has a face is no step.
       `plates`: when the war owns the front line (the Second World War's: the front entities' `cards`) and the loaded file carries it (the whole history, not the war slice), the front's plate dates (YYYYMMDD, never
       interpolated), which then are the steps. `span`: the war's own years. null before the history and the table are in. */
    function warTimeline(id) {
      const w = time.wars && time.wars[id]; if (!w || !time.hist || !time.hist.ready) return null;
      const A = AS2(), ys = new Set(), members = [];
      for (const k of ["v", "l"]) { for (const m of w[k].m) members.push(m); if (w[k].x) members.push([w[k].x, w.y[0], w.y[1]]); }
      const inWar = (y) => y >= w.y[0] && y <= w.y[1];
      ys.add(w.y[0]);
      const stepsOfMember = members.map(([eid]) => { const ei = entityIndexOfId(eid); return ei >= 0 ? time.stepsOf.get(ei) || [] : []; });
      members.forEach(([, a, b], i) => { for (const y of [a, b + 1]) if (inWar(y)) ys.add(y); for (const st of stepsOfMember[i]) for (const y of [st[0], st[1] + 1]) if (inWar(y)) ys.add(y); });
      const sig = (y) => members.map(([, a, b], i) => { if (y < a || y > b) return "-"; const st = stepsOfMember[i].find((t) => t[0] <= y && y <= t[1]); return st ? String(st[2]) : "."; }).join(",");
      const years = []; let prev = null;
      for (const y of [...ys].sort((p, q) => p - q)) { const g = sig(y); if (g === prev) continue; prev = g; if (/\d/.test(g)) years.push(y); }
      const owns = time.frontEnts.length && time.frontPlates.length && time.frontEnts.some((i) => ((time.ents[i] && time.ents[i].cards) || []).indexOf(id) >= 0);
      return { years, front: !!owns, plates: owns && A ? A.plateDates(time.frontPlates) : [], span: w.y.slice() };
    }
    /* A MEMBERS WINDOW'S TIMELINE (2026-10-29, on request: the Three Kingdoms card's "atlas window with a timeline for the whole period"): the years
       inside `span` [y0, y1] at which any of the entities `ids` begins, ends or changes its face — warTimeline's rule over a list of states rather than
       a war's two sides, each entity alive over its own steps. */
    function entsTimeline(ids, span) {
      if (!time.hist || !time.hist.ready || !Array.isArray(ids) || !Array.isArray(span)) return null;
      const y0 = span[0], y1 = span[1], ys = new Set([y0]), inSpan = (y) => y >= y0 && y <= y1;
      const steps = ids.map((eid) => { const ei = entityIndexOfId(eid); return ei >= 0 ? time.stepsOf.get(ei) || [] : []; });
      steps.forEach((l) => { for (const st of l) for (const y of [st[0], st[1] + 1]) if (inSpan(y)) ys.add(y); });
      const sig = (y) => steps.map((l) => { const st = l.find((t) => t[0] <= y && y <= t[1]); return st ? String(st[2]) : "-"; }).join(",");
      const years = []; let prev = null;
      for (const y of [...ys].sort((p, q) => p - q)) { const g = sig(y); if (g === prev) continue; prev = g; if (/\d/.test(g)) years.push(y); }
      return { years, front: false, plates: [], span: [y0, y1] };
    }
    /* A WAR WINDOW'S FRONT LINE (2026-10-19; the window's timeline, atlas-windows.js): `on` draws the front entities of the war's year at `date` (YYYYMMDD; null: the last plate of the year), without a reload —
       the year and the date are applied once, so a pin that moves from one plate to the next is one `applyYear`. The front needs the whole history file (the war slice carries none: build-war-slice.js). */
    function setWindowFront(on, date) {
      on = !!on; const d = date == null ? null : Number(date);
      if (time.frontOn === on && time.frontDate === d) return;
      time.frontOn = on; time.frontDate = on ? d : null;
      if (d != null) { const y = Math.floor(d / 10000); if (y !== time.year) { setYear(y); return; } }
      if (time.hist && time.hist.ready) applyYear(time.year, { force: true, why: "fronts" });
    }
    function frameWar(id) { const f = warFrame(id); if (f) setView(f.lon, f.lat, f.kmpp); }
    /* ---- search: one input, diacritic-folded prefix then substring over names and aliases ---- */
    /* Phase 3c — the search covers the WHOLE registry whatever year the rail shows: the gazetteer and places.js rows (G), the
       polities of every age and their period capitals (atlas/data/polity-index.js, 20 KB, fetched at the first keystroke — the 4.7 MB
       history file is not), and it matches the KIND too ("rivers", "hill", "battle": the places of that kind the reader's cards are
       about first). A polity that is not on the map in the rail's year says so and offers the nearest year it is — from its own
       step data, never a guess (`yearsNote`). */
    let results = [], active = -1;
    const KIND_ORDER = { country: 0, capital: 1, polity: 1, people: 1, culture: 1, ocean: 1, sea: 2, admin1: 2, city: 3, region: 3, range: 3, island: 4, "island-group": 4, lake: 4, gulf: 4, strait: 4, town: 5, river: 5, site: 5, mountain: 5, hill: 6, cape: 6 };
    const PX = { state: 0, rows: [], caps: [], ranges: new Map(), promise: null };   // state 0 not asked, 1 loading, 2 in, 3 failed
    function loadPolityIndex() {   // returns a promise that never rejects (the study layer waits for it: the capitals' squares, decision b of 2026-10-17)
      if (PX.state) return PX.promise || Promise.resolve();
      PX.state = 1;
      return PX.promise = loadScript(opts.polityIndexUrl || "atlas/data/polity-index.js").then(() => {
        if (disposed) return;
        const X = root.ATLAS_POLITY_INDEX; if (!X || !Array.isArray(X.polities)) { PX.state = 3; return; }
        const taken = new Set(G.rows.map((r) => r.key));
        PX.rows = X.polities.map((r) => { PX.ranges.set(r[0], r[5]); return { id: r[0], name: r[1], kind: r[7] || "polity", hist: true, indexed: true, span: [r[3], r[4]], ranges: r[5], qid: r[6] || null, key: fold(r[1]), akeys: (r[2] || []).map(fold), rank: 0, len: 0, aliases: r[2] || [], at: null }; });
        const byEnt = new Map(PX.rows.map((r) => [r.id, r]));
        for (const c of X.capitals || []) {
          const owner = byEnt.get(c[0]); if (!owner) continue;
          if (!owner.at) owner.at = [c[2], c[3]];   // before the borders arrive a polity is found at its first capital
          const key = fold(c[1]); if (taken.has(key)) continue;   // a name the gazetteer already carries (Athens, Rome) is that place, not a second one
          PX.caps.push({ id: "cap:" + c[0] + ":" + c[1], name: c[1], kind: "capital", hist: true, indexed: true, span: [c[4], c[5]], ranges: [[c[4], c[5]]], key, akeys: [], rank: 0, len: 0, aliases: [], at: [c[2], c[3]], within: c[0] });
          taken.add(key);
        }
        PX.state = 2;
        if (searchIn.value.trim().length >= 2 && document.activeElement === searchIn) runSearch(searchIn.value);
      }).catch(() => { PX.state = 3; });
    }
    // the kinds a query may name: the label and its plural, the registry word and its plural, and a finer kind (battle, cave, building)
    const KIND_WORDS = (() => { const m = new Map(); const add = (w, k) => { w = fold(w); if (w && !m.has(w)) m.set(w, k); }; for (const [k, label] of Object.entries(KIND_LABEL)) { const l = label.toLowerCase(); add(l, { kind: k }); add(l + "s", { kind: k }); add(l.replace(/y$/, "ies"), { kind: k }); add(k.replace(/-/g, " "), { kind: k }); add(k.replace(/-/g, " ") + "s", { kind: k }); } for (const sub of ["battle", "cave", "building"]) { add(sub, { sub }); add(sub + "s", { sub }); } add("mountains", { kind: "mountain" }); add("hills", { kind: "hill" }); add("states", { kind: "polity" }); add("empires", { kind: "polity" }); return m; })();
    const kindHit = (r, w) => (w.kind ? r.kind === w.kind : r.sub === w.sub);
    const searchRows = () => (PX.state === 2 ? G.rows.concat(PX.rows, PX.caps) : G.rows);
    function runSearch(q) {
      const k = fold(String(q || "").trim());
      if (k.length < 2 || !G.ready) { closeResults(); return []; }
      loadPolityIndex();
      hideSearchNote();
      const pre = [], sub = [], rows = searchRows();
      for (const r of rows) {
        if (r.key.startsWith(k) || r.akeys.some((a) => a.startsWith(k))) pre.push(r);
        else if (r.key.indexOf(k) >= 0 || r.akeys.some((a) => a.indexOf(k) >= 0)) sub.push(r);
      }
      // the name that IS the query first, then by kind (a country before a town, a sea before a river), then by rank within the kind
      const score = (r) => (r.key === k ? 0 : 100) + (KIND_ORDER[r.kind] == null ? 5 : KIND_ORDER[r.kind]) * 10 + Math.min(9, r.rank);
      const by = (a, b) => score(a) - score(b) || (a.name < b.name ? -1 : 1);
      const names = pre.sort(by).concat(sub.sort(by));
      results = names.slice(0, 10);
      // Keep exact names first. For a kind query, share the list with actual examples:
      // a dozen ranges named "... Hills" used to leave no room for a single hill.
      const w = KIND_WORDS.get(k);
      if (w) {
        const exact = names.filter((r) => r.key === k || r.akeys.includes(k));
        const seen = new Set(exact.map((r) => r.id));
        const nCards = (r) => (ST.idx && ST.idx.cardsOfPlace && (ST.idx.cardsOfPlace.get(r.id) || []).length) || 0;
        const examples = rows.filter((r) => kindHit(r, w) && !seen.has(r.id)).sort((a, b) => nCards(b) - nCards(a) || a.name.localeCompare(b.name));
        const first = examples.slice(0, 5);
        for (const r of first) seen.add(r.id);
        results = exact.concat(first, names.filter((r) => !seen.has(r.id) && !kindHit(r, w)), examples.slice(5)).slice(0, 10);
      }
      active = results.length ? 0 : -1;
      resultsUl.innerHTML = results.map((r, i) => { const w2 = r.within ? G.byId.get(r.within) : null; const span = r.indexed && r.span ? fmtYear(r.span[0]) + " – " + fmtYear(r.span[1]) : ""; return `<li role="option" id="atlas2-opt-${i}" data-i="${i}"${i === active ? ' aria-selected="true" class="active"' : ""}><span class="atlas2-res-name">${escText(r.name)}</span><span class="atlas2-chip">${escText(KIND_LABEL[r.kind] || r.kind)}</span>${w2 ? `<span class="atlas2-res-in">${escText(w2.name)}</span>` : r.indexed && r.within ? `<span class="atlas2-res-in">${escText((PX.rows.find((x) => x.id === r.within) || {}).name || "")}</span>` : ""}${span ? `<span class="atlas2-res-yrs">${escText(span)}</span>` : ""}</li>`; }).join("");
      resultsUl.hidden = !results.length;
      if (results.length) onVisual();   // the list's room under the visual viewport (a soft keyboard may be up)
      searchIn.setAttribute("aria-expanded", String(!!results.length));
      if (active >= 0) searchIn.setAttribute("aria-activedescendant", "atlas2-opt-" + active); else searchIn.removeAttribute("aria-activedescendant");
      return results;
    }
    // a polity or period capital that is not on the map in the rail's year: { ranges, go } (study.js, tested in Node), else null
    const yearsNote = (row, y) => (AS && row && row.indexed ? AS.yearsNote(row.ranges, y) : null);
    const noteEl = el.querySelector(".atlas2-search-note");
    function hideSearchNote() { if (noteEl && !noteEl.hidden) { noteEl.hidden = true; requestLayout("chrome"); } }
    function showSearchNote(row, n) {
      const list = n.ranges.slice(0, 3).map((r) => fmtYear(r[0]) + (r[1] !== r[0] ? " – " + fmtYear(r[1]) : "")).join("; ") + (n.ranges.length > 3 ? "; …" : "");
      noteEl.querySelector(".atlas2-sn-t").textContent = row.name + " is not on the map in " + fmtYear(time.year) + ". It is mapped " + list + ".";
      const b = noteEl.querySelector(".atlas2-sn-go"); b.textContent = "Go to " + fmtYear(n.go); b.setAttribute("data-year", String(n.go)); b.setAttribute("data-id", row.id);
      noteEl.hidden = false; requestLayout("chrome");
    }
    function closeResults() { resultsUl.hidden = true; resultsUl.innerHTML = ""; results = []; active = -1; searchIn.setAttribute("aria-expanded", "false"); searchIn.removeAttribute("aria-activedescendant"); }
    function setActive(i) { active = i; resultsUl.querySelectorAll("li").forEach((li, j) => { li.classList.toggle("active", j === i); if (j === i) li.setAttribute("aria-selected", "true"); else li.removeAttribute("aria-selected"); }); if (i >= 0) searchIn.setAttribute("aria-activedescendant", "atlas2-opt-" + i); }
    function chooseResult(i) {
      let row = results[i]; if (!row) return; closeResults(); searchIn.value = row.name;
      const n = yearsNote(row, time.year), full = G.byId.get(row.id);
      if (row.indexed && full && !full.indexed) row = full;   // the borders have loaded: the real row (its anchor is on its own land)
      if (row.indexed) {   // a polity or period capital known only by the index: fly to its capital; its card opens when the borders do
        if (row.at) flyTo(row.at[0], row.at[1], row.kind === "capital" ? 1.5 : 12, null);
        if (!n) { pendingPlace = row.id; pendingFly = false; ensureHistory(); }
      } else flyToRow(row, true);
      if (n) showSearchNote(row, n);
      canvas.focus({ preventScroll: true });
      collapseSearch();
    }
    noteEl.addEventListener("click", (e) => {
      if (e.target.closest(".atlas2-sn-x")) { hideSearchNote(); return; }
      const g = e.target.closest(".atlas2-sn-go"); if (!g) return;
      const y = Number(g.getAttribute("data-year")), id = g.getAttribute("data-id");
      hideSearchNote(); setYear(y); pendingPlace = id; pendingFly = true; ensureHistory();   // the place opens, flown to, when its row exists (the borders of that year are loading)
      const full = G.byId.get(id); if (full && !full.indexed && G.ready && stats.ready && selectById(id, { open: true, fly: true, push: true })) pendingPlace = null;
    });
    searchIn.addEventListener("input", () => runSearch(searchIn.value));
    searchIn.addEventListener("focus", () => { loadPolityIndex(); if (searchIn.value.trim().length >= 2) runSearch(searchIn.value); });
    searchIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { if (!results.length) runSearch(searchIn.value); if (results.length) { e.preventDefault(); setActive((active + 1) % results.length); } }
      else if (e.key === "ArrowUp") { if (results.length) { e.preventDefault(); setActive((active - 1 + results.length) % results.length); } }
      else if (e.key === "Enter") { if (!results.length) runSearch(searchIn.value); if (results.length) { e.preventDefault(); chooseResult(Math.max(0, active)); } }
    });
    resultsUl.addEventListener("pointerdown", (e) => { const li = e.target.closest("li[data-i]"); if (li) { e.preventDefault(); chooseResult(Number(li.getAttribute("data-i"))); } });
    // named so dispose() takes it off again: left on the document it held this whole controller (both canvases, every closure)
    // alive after the page was left, one more set per visit to the Atlas (the tablet crash, 2026-11-14)
    const onDocDown = (e) => { if (e.target.closest && !e.target.closest(".atlas2-search")) { if (!resultsUl.hidden) closeResults(); if (searchOpen && !searchIn.value.trim()) collapseSearch(); } };
    document.addEventListener("pointerdown", onDocDown, true);

    /* ---- flying to a place: an eased move, instant under reduced motion ---- */
    const PLACES_KMPP = { region: 8, range: 6, island: 3, "island-group": 8, sea: 10, gulf: 4, strait: 3, lake: 3, river: 6, ocean: 24, city: 1.5, town: 0.8, site: 0.8, mountain: 3, hill: 1.5, cape: 2 };   // a places.js row has a point and no extent: its zoom is by kind (Phase 3b)
    const kmppFor = (row) => {
      if (row.src === "places") return PLACES_KMPP[row.kind] || 2;
      const short = Math.min(cssW, cssH) * (PHONE ? 0.9 : 0.5);
      const fit = (km, floor) => Math.max(floor, Math.min(24, (km || 0) / short));
      switch (row.kind) {
        case "country": return fit(row.len * 1.6, 0.3);
        case "admin1": return fit(row.len * 1.6, 0.3);
        case "ocean": return 24; case "sea": return fit(row.len * 1.6, 2); case "gulf": case "strait": return fit(row.len * 1.8, 0.5);
        case "lake": case "island": case "island-group": case "range": case "region": return fit(row.len * 1.8, 0.4);
        case "river": return 6;
        case "capital": case "city": return 1.5; case "town": return 0.8;
        default: return 3;
      }
    };
    function flyToRow(row, open) { if (!row.at) return; flyTo(row.at[0], row.at[1], kmppFor(row), () => selectRow(row, { open: !!open, push: true })); }
    function flyTo(lon, lat, kmpp, done) {
      const z = Math.max(ZMIN, Math.min(zmax(), R_KM / (kmpp * base)));
      let dlon = lon - view.lon; while (dlon > 180) dlon -= 360; while (dlon < -180) dlon += 360;
      if (reduced()) { view.lon = lon; view.lat = lat; view.zoom = z; clampView(); flying = null; invalidate(); touched(); if (done) done(); return; }
      flying = { t0: 0, dur: 700, from: { lon: view.lon, lat: view.lat, lz: Math.log(view.zoom) }, to: { lon: view.lon + dlon, lat, lz: Math.log(z) }, done };
      coasting = false; invalidate();
    }
    function fly(t) {
      const f = flying; if (!f) return;
      if (!f.t0) f.t0 = t;
      const u = Math.min(1, (t - f.t0) / f.dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      view.lon = f.from.lon + (f.to.lon - f.from.lon) * e; view.lat = f.from.lat + (f.to.lat - f.from.lat) * e; view.zoom = Math.exp(f.from.lz + (f.to.lz - f.from.lz) * e);
      clampView(); needs = true; needsGlobe = true;
      if (u >= 1) { flying = null; touched(); gestureEnded(); if (f.done) f.done(); }
    }

    /* ---- deep links: #map/<lon>/<lat>/<zoom>/<place>, written on settle, pushed on a selection ---- */
    const HASH_RE = /^#map\/(-?[\d.]+)\/(-?[\d.]+)\/(-?[\d.]+)(?:\/([^?]*))?(\?.*)?$/;
    const zoomLevel = () => Math.log2(156.543 / kmPerPx());
    function readHash() { const m = HASH_RE.exec(location.hash || ""); if (!m) return null; let place = m[4] || null; if (place) { try { place = decodeURIComponent(place); } catch (e) {} } let year = null; const q = /[?&]y=(-?\d{1,5})\b/.exec(m[5] || ""); if (q) year = clampYear(Number(q[1])); return { lon: Number(m[1]), lat: Number(m[2]), z: Number(m[3]), place, year }; }   // an old `&war=<card id>` on the address is ignored: the Atlas draws no war (2026-10-19)
    // the query: ?y=<year> (Phase 2a) and perf; the existing form #map/<lon>/<lat>/<zoom>/<place> is unchanged
    function hashNow() { const q = []; if (time.hist || time.year !== TODAY) q.push("y=" + time.year); if (perfInHash) q.push("perf"); return "#map/" + view.lon.toFixed(2) + "/" + view.lat.toFixed(2) + "/" + zoomLevel().toFixed(2) + (sel.id ? "/" + encodeURIComponent(sel.id) : "") + (q.length ? "?" + q.join("&") : ""); }
    function writeHash(push) {
      if (EMBED) return;
      if (!/^#map(\/|\?|$)/.test(location.hash || "")) return;   // the reader has left the Atlas
      const h = hashNow(); if (h === location.hash) return;
      lastWrittenHash = h;
      try { if (push) history.pushState(null, "", location.pathname + location.search + h); else history.replaceState(null, "", location.pathname + location.search + h); } catch (e) {}
    }
    function applyHash(d) {
      if (!d || !isFinite(d.lon) || !isFinite(d.lat) || !isFinite(d.z)) return;
      const z = R_KM / ((156.543 / Math.pow(2, d.z)) * base);
      view.lon = d.lon; view.lat = d.lat; view.zoom = z; clampView(); flying = null; coasting = false;
      if (d.year != null && d.year !== time.year) applyYear(d.year, { why: "hash" });
      if (!tileIndex) pendingZoom = z;   // the cap is not known until the header arrives: the asked-for zoom is clamped again then
      if (d.place) { const histId = /^(pol|cap|contested):/.test(d.place); if (G.ready && stats.ready && (!histId || time.ents) && selectById(d.place, { open: true, push: false })) pendingPlace = null; else { pendingPlace = d.place; pendingFly = false; } } else if (sel.id) clearSelection();   // a history place (pol:, cap:) waits for the history header
      plan(); invalidate(); requestLayout("hash", true);
    }
    // pushState and replaceState fire no event, so every hashchange or popstate is the reader's: Back, Forward, a typed link.
    // One that already describes the view and the selection (a settle's own rewrite read back) changes nothing.
    const onHash = () => { if (disposed) return; const h = location.hash || ""; if (!/^#map(\/|\?|$)/.test(h)) return; if (h === hashNow()) return; const d = readHash(); if (d) applyHash(d); else if (sel.id) clearSelection(); };
    if (!EMBED) { window.addEventListener("hashchange", onHash); window.addEventListener("popstate", onHash); }

    /* ---- the keyboard: a hidden list of buttons mirroring the visible labels in rank order ---- */
    function updateKeys() {
      /* one button per DRAWN mark and per placed name, best first, capped (stacks removed: the old zoom-in-on-a-stack
         button is gone). A mark whose name is placed is one button, not two. */
      const seen = new Set(), items = [];
      for (const p of L.placed) if (p.text && tappable(p.id)) { seen.add(p.id); items.push({ id: p.id, kind: p.kind, score: p.score, name: p.text }); }   // one per placed label, as it always was (a river's name may stand on several stretches); only what a tap may open (the tap rules)
      for (const m of L.marks) if (m.clear && !seen.has(m.id) && tappable(m.id)) { seen.add(m.id); items.push({ id: m.id, kind: m.kind, score: m.score, name: "" }); }
      const list = items.sort((a, b) => a.score - b.score).slice(0, KEY_LIST_MAX);
      const ids = list.map((p) => p.id).join("\n");
      if (ids === L.keyIds) return;
      L.keyIds = ids;
      const had = document.activeElement && keysUl.contains(document.activeElement) ? document.activeElement.getAttribute("data-id") : null;
      keysUl.innerHTML = list.map((p) => { const row = G.byId.get(p.id), sm = row ? null : stackMark(p.id); const bt = sm && sm.battle; return `<li><button type="button" data-id="${escText(p.id)}">${escText(bt ? sm.name : sm ? sm.name + ", " + sm.count + " places" : row ? row.name : p.name)}, ${escText(bt ? "Battle" : sm ? "several places of one city" : KIND_LABEL[p.kind] || p.kind)}</button></li>`; }).join("");
      if (had) { const b = keysUl.querySelector(`button[data-id="${had.replace(/"/g, '\\"')}"]`); if (b) b.focus({ preventScroll: true }); }
    }
    keysUl.addEventListener("click", (e) => { const b = e.target.closest("button[data-id]"); if (!b) return; closeFan(); const id = b.getAttribute("data-id"), row = G.byId.get(placeOf(id)); if (row) selectRow(row, { open: true, push: true }); else { const m = stackMark(id); if (m) openStack(m); } });
    keysUl.addEventListener("focusin", (e) => { const b = e.target.closest("button[data-id]"); focusId = b ? b.getAttribute("data-id") : null; if (focusId) { const row = G.byId.get(focusId); caption.textContent = row ? row.name : ""; } invalidate(); });
    keysUl.addEventListener("focusout", () => { focusId = null; invalidate(); });

    /* the soft keyboard (Phase 1d, §2.9): the layout viewport (and 100vh) does not change when a keyboard comes up, so the
       map stays where it is; what must follow the VISUAL viewport is the search's result list, whose height is capped by
       --atlas2-vvh, and the focused search box, which is scrolled into the visible part if the keyboard has covered it */
    const vv = window.visualViewport || null;
    const onVisual = () => {
      if (disposed) return;
      const vh = vv ? vv.height : window.innerHeight, vt = vv ? vv.offsetTop : 0;
      const lr = resultsUl.getBoundingClientRect(), top = lr.height ? lr.top : searchIn.getBoundingClientRect().bottom + 4;
      el.style.setProperty("--atlas2-list-max", Math.max(96, Math.round(vt + vh - top - 12)) + "px");   // the list's room above a soft keyboard
      if (document.activeElement === searchIn) { const r = searchIn.getBoundingClientRect(); if (r.bottom > vh + vt || r.top < vt) searchIn.scrollIntoView({ block: "nearest" }); }
    };
    if (vv) { vv.addEventListener("resize", onVisual); vv.addEventListener("scroll", onVisual); }
    window.addEventListener("resize", onVisual);
    onVisual();
    /* ---------- lifecycle ---------- */
    const onResize = () => { if (!el.isConnected) { dispose(); return; } layout(); if (PHONE && cardOpen) reflectSheet(); invalidate(); };   // the sheet's snap heights follow the frame (2026-10-18)
    window.addEventListener("resize", onResize);
    // the element changes size without the window doing so (a scrollbar comes or goes as the page loads, the card
    // column opens): both canvases and the label layout follow its box, not the window's
    const sizeObs = typeof ResizeObserver === "function" ? new ResizeObserver(() => { if (disposed) return; const r = el.getBoundingClientRect(); if (Math.round(r.width) !== cssW || Math.round(r.height) !== cssH) onResize(); }) : null;
    if (sizeObs) sizeObs.observe(el);
    /* A CONTROL THAT CHANGES SIZE (the study panel growing its collection chips, a sheet or the card opening, the rail) moves the ground the
       marks must keep clear of: the rectangles the painter checks (`L.chrome`, measured at each layout) are measured again, and the frame
       redrawn, whenever one of them does — so a mark is never left under a control that has grown since the last layout */
    const chromeObs = typeof ResizeObserver === "function" ? new ResizeObserver(() => { if (disposed) return; L.chrome = chromeRects(); invalidateLabels(); }) : null;
    if (chromeObs) for (const q of CHROME) for (const n of el.querySelectorAll(q)) chromeObs.observe(n);
    const viewHost = document.getElementById("view") || document.body;
    const mo = new MutationObserver(() => { if (!el.isConnected) dispose(); });
    mo.observe(viewHost, { childList: true });
    // a theme change (data-theme, or the night class) re-reads the tokens: the palette and the relief ramp follow
    const themeObs = new MutationObserver(() => { if (!el.isConnected) return; spriteGen++; spriteCache.clear(); refreshPalette(); view.biome.dark = themeTokens().dark; labelColours(); if (time.hist) { histColours(); uploadStyle(); if (time.view) time.view.faces = time.alive.map((a) => ({ face: a.face, rgb: entColour(a.ent), hatch: time.ents[a.ent].kind === "contested" ? entColour(entityIndexOfId(time.ents[a.ent].partners[1])) : null, bare: isBare(a.ent) })); } else { histDark = themeTokens().dark; refreshModernBase(); } if (G.ready) measureMetrics(); invalidate(); });
    themeObs.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme", "data-fs"] });   // data-fs: Settings → Text size (the names follow it, labelScaleNow)
    /* ============================================================================================================
       PHASE 3b — THE STUDY LAYER (docs/atlas-v2-design.md §2.8, §7 "Phase 3b — as built")
       The host (app.js) hands over `H.study`: the ids of the cards the reader has a record for (studied: v1's own definition, see
       study.js), what a card is called and which collection owns it, and where it opens. Everything below is COMPUTED from that and
       from two lazy files — atlas/data/card-places.js (card → registry ids) and atlas/data/places.js (the places the gazetteer does
       not carry); nothing is stored but two per-viewer conveniences in localStorage (the view and the collections switched off), and
       nothing is written to the progress blob (docs/accounts-sync.md). Three views: the plain Map (the study layer off), the PERSONAL
       Atlas (the places of the studied cards drawn, everything else muted) and the FULL Atlas (every place any card is about, the
       reader's own filled). A collection's switch hides the cards it owns in either view.
       ============================================================================================================ */
    const AS = root.AtlasStudy;
    const SU = H.study || null;
    const MODE_KEY = "folio.atlas2.study", COLL_KEY = "folio.atlas2.studyOff", OPEN_KEY = "folio.atlas2.studyOpen";
    /* THE TWO VIEWS (2026-12-13, on request: "rename map to standard … combine all and personal"): the switch is Standard | Personal (`ST.view`, stored under MODE_KEY as
       "map" | "personal"; a stored "full" reads as Personal). `ST.mode` stays the EFFECTIVE mode every rule below reads: "map" on Standard; on Personal "full" while the
       Legend's Undiscovered places is on (the default) — every place any card is about, the reader's own as before and the rest GREY (`greyUndisc`, paintMark, inkFor) —
       and "personal" when it is off (only what a studied card discovered, the Personal Atlas of 2026-10-18). */
    const effMode = () => (ST.view === "map" ? "map" : layers.undiscovered === false ? "personal" : "full");
    function studyLayersMoved() { try { if (!ST.ready) return; } catch (e) { return; } const m = effMode(); if (m !== ST.mode) { ST.mode = m; applyStudy(); } }
    const ST = { ready: false, loading: false, failed: false, open: !PHONE, view: "map", mode: "map", hidden: new Set(), idx: null, st: null, flags: new Map(), tappable: null, colls: [], rev: 0 };
    const stRead = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    { const v = stRead(OPEN_KEY); if (v === "1" || v === "0") ST.open = v === "1"; }   // a stored choice wins over the phone default (collapsed)
    const stWrite = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    const studyEl = el.querySelector(".atlas2-study");
    /* THE FIRST OPENING IS THE PERSONAL ATLAS, AND A NOTE SAYS WHY (Oct 2026, on request: "Opening the Atlas for the first time should open on
       the personal atlas by default, and a popup should explain that it's filled in as the user studies geography and history cards"). Until
       then a reader with no studied card opened on the plain Map (refreshStudy below chose Personal only when the studied set was not empty).
       Now a reader who has never chosen a view opens on Personal whatever they have studied — so the first visit meets an almost empty globe
       that explains itself — and the note (.atlas2-intro, a sheet under the study panel; on a phone across the top of the frame) is shown
       ONCE per viewer (INTRO_KEY, localStorage behind try/catch like MODE_KEY) and goes on "Got it", Escape, a press on any view, or the first
       touch of the globe. A reader who has chosen a view (MODE_KEY stored) never sees it; the hub (EMBED) never draws it. */
    const INTRO_KEY = "folio.atlas2.intro";
    const introEl = el.querySelector(".atlas2-intro");
    function showIntro() {
      if (EMBED || !introEl || stRead(INTRO_KEY) === "1") return;
      stWrite(INTRO_KEY, "1");
      introEl.hidden = false; placeIntro(); requestLayout("chrome");
    }
    function placeIntro() {   // under the study panel on a desktop, however tall the panel is; a phone places it by CSS alone
      if (!introEl || introEl.hidden) return;
      introEl.style.top = PHONE || !studyEl ? "" : (studyEl.offsetTop + studyEl.offsetHeight + 8) + "px";
    }
    function closeIntro(focus) {
      if (!introEl || introEl.hidden) return;
      introEl.hidden = true; requestLayout("chrome");
      if (focus || introEl.contains(document.activeElement)) canvas.focus({ preventScroll: true });
    }
    if (introEl) {
      introEl.querySelector(".atlas2-intro-ok").addEventListener("click", () => closeIntro(true));
      introEl.querySelector(".atlas2-intro-close").addEventListener("click", () => closeIntro(true));
      for (const t of ["pointerdown", "touchstart"]) el.addEventListener(t, (e) => { if (!introEl.hidden && !introEl.contains(e.target)) closeIntro(false); }, { capture: true, passive: true });
    }
    const infoCache = new Map();
    const info = (cid) => { let v = infoCache.get(cid); if (v === undefined) { try { v = SU.cardInfo(cid) || null; } catch (e) { v = null; } infoCache.set(cid, v); } return v; };
    // the places.js rows join the gazetteer's in G (selectable, searchable, openable by hash); a gazetteer-shaped row with `src: "places"`
    function registerPlaces(T) {
      if (!T || !Array.isArray(T.rows) || !Array.isArray(T.cols)) return 0;
      let n = 0;
      for (const r of T.rows) {
        const o = { i: G.rows.length }; T.cols.forEach((c, j) => { o[c] = r[j] == null ? 0 : r[j]; });
        if (G.byId.has(o.id)) continue;
        o.aliases = Array.isArray(o.aliases) ? o.aliases.slice() : []; o.at = Array.isArray(o.at) ? o.at : null; o.qid = o.qid ? "Q" + o.qid : ""; if (o.wiki === 1) o.wiki = o.name; if (!o.wiki) o.wiki = "";
        o.rank = 9; o.len = 0; o.src = "places"; o.within = o.within || 0;
        G.rows.push(o); G.byId.set(o.id, o); n++;
      }
      // the alias overlay: the period names folded into a gazetteer row (Epidamnos for Durrës), which the file does not own
      for (const [id, names] of Object.entries(T.alias || {})) { const row = G.byId.get(id); if (!row) continue; if (!Array.isArray(row.aliases)) row.aliases = []; for (const nm of names) if (!row.aliases.includes(nm)) row.aliases.push(nm); }
      // the years overlay (2026-12-05): the generated years of the gazetteer's settlements, which the gazetteer has no column for — read by the study rows (a city's stack follows them)
      for (const [id, ys] of Object.entries(T.years || {})) { const row = G.byId.get(id); if (row && Array.isArray(ys) && ys.length === 2) row.years = ys; }
      for (const o of G.rows) { o.key = fold(o.name); o.akeys = (o.aliases || []).map(fold); }
      return n;
    }
    const POINT_KIND = /^(capital|city|town|site|mountain|hill|cape)$/;
    /* the registry's capitals (decision b, 2026-10-17): the gazetteer's present-day capitals by kind, and every period capital of polity-index.js
       (history.bin's own capital statements) joined to its registry row by name — AtlasStudy.capitalIds. Computed once the index is in (loadStudy
       waits for it); a copy that never arrives (file://, a refused fetch) leaves only the gazetteer's capitals square */
    let capSet = null;
    function registryCapitals() {
      if (capSet) return capSet;
      const X = root.ATLAS_POLITY_INDEX, caps = X && Array.isArray(X.capitals) ? X.capitals : [];
      return capSet = AS.capitalIds(G.rows.filter((r) => r.at && POINT_KIND.test(r.kind)), caps);
    }
    // what the worker needs of a place it has no geometry for: a mark (a point kind, from either file) or a name at a point (an area of places.js)
    function sendStudyRows() {
      const rows = [], caps = registryCapitals();
      const names = {};   // the parents (a city a site is within) that are not study rows themselves: what a stack is called
      for (const id of ST.idx.ids) {
        const row = G.byId.get(id); if (!row || !row.at || id.startsWith("pol:")) continue;
        const own = row.src === "places";
        if (!POINT_KIND.test(row.kind) && !own) continue;   // a gazetteer area is drawn by the ordinary pass, flagged only
        const par = row.within && typeof row.within === "string" ? G.byId.get(row.within) : null;   // a gazetteer row's `within` is a country index, not a parent place
        if (par) names[par.id] = par.name;
        rows.push({ id, name: row.name, aliases: Array.isArray(row.aliases) ? row.aliases.slice(0, 8) : [], kind: row.kind, sub: row.sub || "", cap: caps.has(id), lon: row.at[0], lat: row.at[1], n: (ST.idx.cardsOfPlace.get(id) || []).length, pd: !own && POINT_KIND.test(row.kind), within: par ? par.id : "", pk: par ? par.kind : "", years: Array.isArray(row.years) ? row.years : null });
      }
      postToWorker({ type: "study-rows", rows, names });
    }
    function loadStudy() {
      if (!SU || !AS || ST.ready || ST.loading) return;
      ST.loading = true; renderStudyPanel();
      Promise.all([loadScript(opts.placesUrl || "atlas/data/places.js"), loadScript(opts.cardPlacesUrl || "atlas/data/card-places.js"), loadPolityIndex()]).then(() => {   // the index (20 KB) for the capitals' squares (decision b); its promise never rejects
        if (disposed) return;
        const t0 = performance.now();
        registerPlaces(root.ATLAS_PLACES); const t1 = performance.now();
        ST.idx = AS.parse(root.ATLAS_CARD_PLACES); const t2 = performance.now();
        /* what a card is called and which collection owns it is asked of the host for every card of the index (2,476 asks, ~70 µs each:
           145–200 ms in ONE task landed on the first frames of a pinch in the frame gate, 3 of 3 local runs) — so it is done in slices
           of 8 ms, a task each, and the panel reads "Reading your cards…" until the last slice is in */
        const ids = ST.idx.cardIds; let i = 0;
        const slice = () => {
          if (disposed) return;
          const s0 = performance.now(); while (i < ids.length && performance.now() - s0 < 8) info(ids[i++]);
          if (i < ids.length) { setTimeout(slice, 0); return; }
          const t3 = performance.now();
          ST.ready = true; ST.loading = false;
          sendStudyRows(); const t4 = performance.now();
          refreshStudy(true); const t5 = performance.now(); maybeFrame();
          stats.study = { register: Math.round(t1 - t0), parse: Math.round(t2 - t1), warm: Math.round(t3 - t2), rows: Math.round(t4 - t3), refresh: Math.round(t5 - t4) };   // main-thread ms of each step (the warm-up is many tasks of 8 ms), for the suites
          if (pendingPlace && stats.ready && G.byId.has(pendingPlace) && selectById(pendingPlace, { open: true, fly: pendingFly, push: false })) pendingPlace = null;
        };
        setTimeout(slice, 0);
      }).catch((e) => { ST.failed = true; ST.loading = false; renderStudyPanel(); if (typeof console !== "undefined") console.warn("atlas2 study data failed: " + (e && e.message || e)); });
    }
    // the studied set, the collections, the remembered view — recomputed whenever the host's progress could have moved (a mount; a toggle)
    function refreshStudy(first) {
      let ids = []; try { ids = SU.studiedCards() || []; } catch (e) { ids = []; }
      ST.st = AS.studied(ST.idx, ids);
      ST.colls = AS.collections(ST.idx, ST.st, info);
      if (first) {
        let hidden = []; try { hidden = JSON.parse(stRead(COLL_KEY) || "[]"); } catch (e) { hidden = []; }
        const known = new Set(ST.colls.map((c) => c.id));
        ST.hidden = new Set((Array.isArray(hidden) ? hidden : []).filter((h) => typeof h === "string" && known.has(h)));
        const m = stRead(MODE_KEY);
        ST.view = m === "map" ? "map" : "personal"; ST.mode = effMode();   // a reader who has not chosen opens on Personal (Oct 2026; was Map with nothing studied); a stored "full" is Personal (2026-12-13)
        if (!m) showIntro();
      }
      applyStudy();
    }
    function applyStudy() {
      ST.flags = ST.ready ? AS.flags(ST.idx, ST.st, ST.mode, ST.hidden, info) : new Map();
      ST.tappable = AS.tappableSet(ST.ready ? ST.idx : null, ST.mode, ST.flags, time.unlinkedIds);   // what a tap may open (the tap rules, 2026-10-17; an unlinked state on Map and Full, 2026-12-05)
      greyNow = !EMBED && ST.ready && ST.mode === "full";   // the undiscovered places in grey (2026-12-13)
      PI.mode = ST.ready ? ST.mode : "map"; PI.flags = ST.flags; refreshPresence();   // 2c: the Personal and Full Atlas decide which peoples a reader sees
      ST.rev++; refreshPersonalPresent();
      ST.battles = ST.ready && AS.battleMarks ? AS.battleMarks(ST.idx, ST.st, ST.mode, ST.hidden, info) : [];   // the battles the page may mark in their own year (2026-12-05)
      postToWorker({ type: "study-flags", mode: ST.mode === "map" ? "" : ST.mode, entries: [...ST.flags], rev: ST.rev, battles: ST.battles });
      renderStudyPanel();
      if (cardOpen && cardRow) appendStudyCards(cardRow);
      invalidateLabels(); requestLayout("study", true);
    }
    /* the switch's two buttons: Standard ("map") and Personal ("personal"), the Legend's Undiscovered places deciding the effective mode */
    function setStudyView(v) {
      closeIntro(false);   // a press on any view, the current one included, is the note read
      if (!ST.ready || !/^(map|personal)$/.test(v) || v === ST.view) return;
      ST.view = v; stWrite(MODE_KEY, v); ST.mode = effMode(); applyStudy();
    }
    /* the suites' handle, by EFFECTIVE mode: "map" is Standard, "full" Personal with the undiscovered places, "personal" Personal without them */
    function setStudyMode(m) {
      if (!ST.ready || !/^(map|personal|full)$/.test(m)) { closeIntro(false); return; }
      if (m !== "map" && (layers.undiscovered !== false) !== (m === "full")) setLayers({ undiscovered: m === "full" });
      if (ST.view !== (m === "map" ? "map" : "personal")) setStudyView(m === "map" ? "map" : "personal");
      else { closeIntro(false); if (ST.mode !== effMode()) { ST.mode = effMode(); applyStudy(); } }
    }
    /* THE DEFAULT VIEW (Phase 3c): a reader who opens on the Personal Atlas with studied places is shown THEM — centred on where they lie,
       zoomed to hold nine in ten of them (study.js `framing`, clamped to 3–24 km/px and never wider than the whole earth) — rather than
       the whole globe. Once per mount, and only while the reader has not touched the view, the address names no view, and the mode is
       Personal (a stored Map or Full keeps today's default); with no places, or places spread right round the globe, nothing changes. */
    let framed = false, userMoved = false, deepView = false, lastFrame = null;
    function maybeFrame() {
      if (framed || userMoved || deepView || !AS || !ST.ready || !G.ready || !stats.ready || !ST.st || ST.view !== "personal") return;
      framed = true;
      const pts = []; for (const [id, f] of ST.flags) { if (f !== 2) continue; const r = G.byId.get(id); if (r && r.at && !r.hist) pts.push(r.at); }
      const fr = AS.framing(pts, { shortPx: Math.min(cssW, cssH), minKmpp: Math.max(3, kmFloor()), maxKmpp: R_KM / base });
      if (!fr) return;
      lastFrame = fr; setView(fr.lon, fr.lat, fr.kmpp);
    }
    for (const t of ["pointerdown", "wheel", "keydown", "touchstart"]) el.addEventListener(t, () => { userMoved = true; }, { capture: true, passive: true });
    function setStudyOpen(on) {
      on = !!on; if (on === ST.open) return;
      ST.open = on; stWrite(OPEN_KEY, on ? "1" : "0"); renderStudyPanel();
      const t = studyEl && studyEl.querySelector(".atlas2-study-toggle"); if (t && !t.hidden && studyEl.contains(document.activeElement)) t.focus({ preventScroll: true });
    }
    function toggleColl(id, on) {
      const was = !ST.hidden.has(id), want = on == null ? !was : !!on;
      if (want === was) return;
      if (want) ST.hidden.delete(id); else ST.hidden.add(id);
      stWrite(COLL_KEY, JSON.stringify([...ST.hidden])); applyStudy();
    }
    function renderStudyPanel() {
      if (!studyEl) return;
      const live = SU && AS && !ST.failed;
      studyEl.hidden = !live;
      if (!live) return;
      const moreEl = studyEl.querySelector(".atlas2-study-details"), toggleEl = studyEl.querySelector(".atlas2-study-toggle");
      const sumEl = studyEl.querySelector(".atlas2-study-sum"), noteEl = studyEl.querySelector(".atlas2-study-note"), emptyEl = studyEl.querySelector(".atlas2-study-empty"), collsEl = studyEl.querySelector(".atlas2-study-colls");
      studyEl.setAttribute("data-mode", ST.mode); studyEl.setAttribute("data-ready", ST.ready ? "1" : "0");
      if (inputs.undiscovered) { inputs.undiscovered.disabled = !ST.ready || ST.view === "map"; inputs.undiscovered.closest("label").title = ST.view === "map" ? "On the Personal view only: the Standard map draws no study marks" : "On the Personal view: the places you have not yet discovered, in grey"; }   // the switch belongs to the Personal view (2026-12-13)
      for (const b of studyEl.querySelectorAll("button[data-mode]")) { const on = b.getAttribute("data-mode") === ST.view; b.setAttribute("aria-checked", String(on)); b.classList.toggle("on", on); b.disabled = !ST.ready; }
      const playEl = el.querySelector(".atlas2-study-play"), meterEl = el.querySelector(".atlas2-study-meter");   // on a phone both stand in the menu, beside the panel
      if (!ST.ready) { sumEl.textContent = "Reading your cards…"; noteEl.hidden = true; emptyEl.hidden = true; collsEl.hidden = true; moreEl.hidden = true; toggleEl.hidden = true; playEl.hidden = true; meterEl.hidden = true; return; }
      // the playback (2026-11): offered once a studied card has a place and the host can date a card
      playEl.hidden = !(SU.cardYear && ST.st && ST.st.cards.length);
      const sm = AS.summary(ST.st, ST.mode, ST.flags);
      sumEl.textContent = sm.text; sumEl.hidden = !sm.text;
      noteEl.textContent = sm.note; noteEl.hidden = !sm.note;
      emptyEl.textContent = sm.empty; emptyEl.hidden = !sm.empty;
      // the collections that have places (in the Personal Atlas, those the reader has a place in): a switch each, all on by default
      const list = ST.mode === "map" ? [] : ST.colls.filter((c) => (ST.mode === "personal" ? c.mine : c.places) > 0);
      collsEl.hidden = !list.length;
      collsEl.innerHTML = list.map((c) => `<button type="button" role="checkbox" class="atlas2-study-coll${ST.hidden.has(c.id) ? "" : " on"}" aria-checked="${ST.hidden.has(c.id) ? "false" : "true"}" data-coll="${escText(c.id)}" title="${escText(c.name)}: ${ST.mode === "personal" ? c.mine + " of " + c.places + " places yours" : c.places + " places"}"><span class="atlas2-study-coll-n">${escText(c.name)}</span><i>${ST.mode === "personal" ? c.mine : c.places}</i></button>`).join("");
      /* THE PROGRESS METER (2026-11): in the Personal Atlas, "X of Y places discovered" per collection — Y the places (and polities) any of the collection's
         cards is about in card-places.js, X those the reader has discovered, which is what the Personal Atlas draws: a place of a studied card
         (AtlasStudy.collections' `mine`, the figure the chips' titles already gave). Computed, never stored; a switched-off collection keeps its row. */
      const meter = ST.view === "personal" ? ST.colls.filter((c) => c.mine > 0) : [];
      meterEl.hidden = !meter.length;
      meterEl.innerHTML = meter.map((c) => { const pc = c.places ? Math.round(100 * c.mine / c.places) : 0; return `<li data-coll="${escText(c.id)}"><span class="atlas2-meter-name">${escText(c.name)}</span><span class="atlas2-meter-n">${c.mine.toLocaleString("en-GB")} of ${c.places.toLocaleString("en-GB")} places discovered</span><span class="atlas2-meter-bar" aria-hidden="true"><i style="width:${pc}%"></i></span></li>`; }).join("");
      // the collection chips and the note sit under a disclosure (collapsed by default on a phone, where the panel is 120 px of a 700 px frame):
      // the switch and the count line stay, the empty-state sentence is a count line too
      const hasMore = !!list.length || !noteEl.hidden || (!!meter.length && studyEl.contains(meterEl));
      toggleEl.hidden = !hasMore; moreEl.hidden = !(hasMore && ST.open);
      toggleEl.setAttribute("aria-expanded", String(hasMore && ST.open)); { const t = (hasMore && ST.open ? "Hide" : "Show") + (list.length ? " the collections" : " the details"); toggleEl.setAttribute("aria-label", t); toggleEl.title = t; }
      studyEl.setAttribute("data-open", hasMore && ST.open ? "1" : "0");
      placeIntro();
      requestLayout("chrome");   // the panel's height moved: the names step out from under it
    }
    if (studyEl) {
      studyEl.addEventListener("click", (e) => {
        const m = e.target.closest("button[data-mode]"); if (m) { setStudyView(m.getAttribute("data-mode")); return; }
        if (e.target.closest(".atlas2-study-toggle")) { setStudyOpen(!ST.open); return; }
        const c = e.target.closest("button[data-coll]"); if (c) { toggleColl(c.getAttribute("data-coll")); const again = studyEl.querySelector(`[data-coll="${c.getAttribute("data-coll").replace(/"/g, '\\"')}"]`); if (again) again.focus({ preventScroll: true }); }
      });
      // radio-group arrow keys, the way the legend's density stops behave
      studyEl.querySelector(".atlas2-study-modes").addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const bs = [...studyEl.querySelectorAll("button[data-mode]")].filter((b) => !b.disabled), i = bs.findIndex((b) => b === document.activeElement); if (i < 0) return;
        e.preventDefault(); const n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; n.focus(); setStudyView(n.getAttribute("data-mode"));
      });
    }
    /* PLAYING YOUR CARDS IN ORDER (2026-11, on request): the "Play your cards in order" button under the count line (in the menu on a phone) steps
       through the reader's STUDIED cards that have a place (ST.st.cards — the host's studiedCards() joined with card-places.js), oldest first, one card
       every TOUR_MS: the year is set to the card's year, the view flies to its first place that has a point (an instant jump under reduced motion —
       `flyTo` already asks `reduced()`, which is the host's motionOff), and the bar above the rail shows the year and the card's title with previous,
       pause, next and stop. The year is the host's `cardYear` (the card's timeline {at} or {from}, else the sort year of its date line; null for an
       undatable or timeless card, which is left out). A collection switched off in the study panel leaves its cards out. NOTHING IS WRITTEN: no popup
       opens (so `markDiscovery` never runs and `placesSeen` is untouched), no year is remembered while it runs (`time.touring`, and `noStore` on its own steps: a re-application of the year by the history or the Peoples switch would store it too), and
       the selection is made with push: false. A drag or a pinch on the map pauses it. */
    const TOUR_MS = 3000;
    const tourEl = el.querySelector(".atlas2-tour"), tourYear = tourEl.querySelector(".atlas2-tour-year"), tourTitle = tourEl.querySelector(".atlas2-tour-title"), tourN = tourEl.querySelector(".atlas2-tour-n"), tourPause = tourEl.querySelector(".atlas2-tour-pause");
    const TOUR = { list: null, i: 0, playing: false, timer: 0 };
    function tourList() {
      const out = [];
      if (!ST.ready || !ST.st || !SU || !SU.cardYear) return out;
      for (const cid of ST.st.cards) {
        const i = info(cid); if (i && i.collId && ST.hidden.has(i.collId)) continue;
        let y = null; try { y = SU.cardYear(cid); } catch (e) { y = null; }
        if (y == null || !isFinite(y)) continue;
        let row = null; for (const id of ST.idx.placesOfCard.get(cid) || []) { const r = G.byId.get(id); if (r && r.at) { row = r; break; } }
        out.push({ id: cid, year: y, row, title: (i && i.title) || cid });
      }
      return out.sort((a, b) => a.year - b.year || (a.title < b.title ? -1 : a.title > b.title ? 1 : 0));
    }
    function tourShow(i) {
      const L0 = TOUR.list; if (!L0 || !L0.length) return;
      TOUR.i = Math.max(0, Math.min(L0.length - 1, i));
      const c = L0[TOUR.i];
      tourYear.textContent = c.year < 0 ? (-c.year).toLocaleString("en-GB") + " BCE" : c.year + " CE";   // the page-wide era pass (app.js eraTree) relabels it for a BC / AD reader tourTitle.textContent = c.title; tourN.textContent = (TOUR.i + 1) + " of " + L0.length;
      applyYear(clampYear(c.year), { why: "tour", noStore: true });
      if (c.row) { const row = c.row; flyTo(row.at[0], row.at[1], Math.max(2.5, kmppFor(row)), () => { if (TOUR.list && TOUR.list[TOUR.i] === c) selectRow(row, { push: false }); }); }
      tourArm();
    }
    function tourArm() {
      clearTimeout(TOUR.timer); TOUR.timer = 0;
      if (!TOUR.playing || !TOUR.list) return;
      TOUR.timer = setTimeout(() => { TOUR.timer = 0; if (disposed || !TOUR.list) return; if (TOUR.i >= TOUR.list.length - 1) tourSetPlaying(false); else tourShow(TOUR.i + 1); }, TOUR_MS);
    }
    function tourSetPlaying(on) {
      TOUR.playing = !!on;
      tourPause.textContent = on ? "❚❚" : "▶"; tourPause.setAttribute("aria-label", on ? "Pause" : "Play"); tourPause.title = on ? "Pause" : "Play";
      tourArm();
    }
    function tourStart() {
      const list = tourList();
      if (time.playing) stopPlay();
      if (PHONE) showMenu(false);
      closeCard();
      TOUR.list = list; time.touring = true; tourEl.hidden = false; el.classList.add("atlas2-touring");
      if (!list.length) { tourYear.textContent = ""; tourN.textContent = ""; tourTitle.textContent = "None of the studied cards with a place has a date to play in order."; TOUR.playing = false; tourPause.disabled = true; requestLayout("chrome", true); return; }
      tourPause.disabled = false;
      tourSetPlaying(true); tourShow(0);
      requestLayout("chrome", true);
      tourPause.focus({ preventScroll: true });
    }
    function tourStop() {
      if (!TOUR.list) return;
      clearTimeout(TOUR.timer); TOUR.timer = 0; TOUR.list = null; TOUR.playing = false; time.touring = false;
      const back = tourEl.contains(document.activeElement);
      tourEl.hidden = true; el.classList.remove("atlas2-touring");
      requestLayout("chrome", true);
      if (back) canvas.focus({ preventScroll: true });
    }
    tourEl.querySelector(".atlas2-tour-prev").addEventListener("click", () => { if (TOUR.list && TOUR.list.length) tourShow(TOUR.i - 1); });
    tourEl.querySelector(".atlas2-tour-next").addEventListener("click", () => { if (TOUR.list && TOUR.list.length) tourShow(TOUR.i + 1); });
    tourPause.addEventListener("click", () => { if (!TOUR.list || !TOUR.list.length) return; if (TOUR.playing) tourSetPlaying(false); else if (TOUR.i >= TOUR.list.length - 1) { tourSetPlaying(true); tourShow(0); } else { tourSetPlaying(true); tourShow(TOUR.i + 1); } });
    tourEl.querySelector(".atlas2-tour-stop").addEventListener("click", tourStop);
    { const pb = el.querySelector(".atlas2-study-play"); if (pb) pb.addEventListener("click", tourStart); }   // in the panel on a desktop, in the menu on a phone
    tourEl.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); tourStop(); } });
    canvas.addEventListener("pointerdown", () => { if (TOUR.list && TOUR.playing) tourSetPlaying(false); });
    /* THE CARDS SET HERE — the whole of the popup's body (2026-10-19, the owner's phone: "only its name and the cards set in that location, formatted nicely for a phone").
       One row per card, the row itself the tap target (a link to the card): the card's title on one or two lines, the deck's name beneath it in a small muted line, the DUE badge
       at the right (the host's `cardInfo`: `deck` the leaf it is filed in, `due` isDueNow). The Personal Atlas lists the reader's own cards, the Full Atlas every card of a collection
       that is on (the reader's first), the plain Map every card. No cap and no "and N more": the sheet scrolls inside. Idempotent (one section). */
    function appendStudyCards(row) {
      for (const old of cardBody.querySelectorAll(".atlas2-study-cards")) old.remove();
      if (SU && AS && ST.ready && row) {
        const mode = ST.mode === "personal" ? "personal" : "full";
        const r = AS.cardsFor(ST.idx, row.id, ST.st, mode, ST.hidden, info, Infinity);
        if (r.shown.length) {
          const li = (c) => { const i = info(c.id) || {}, deck = i.deck || i.coll || ""; return `<li><a class="atlas2-study-card${i.due ? " atlas2-study-isdue" : ""}" href="${escText(SU.cardHref ? SU.cardHref(c.id) : "#card/" + c.id)}" data-card="${escText(c.id)}" data-due="${i.due ? "1" : "0"}"><span class="atlas2-study-text"><span class="atlas2-study-title">${escText(i.title || c.id)}</span>${deck ? `<span class="atlas2-study-deck">${escText(deck)}</span>` : ""}</span>${i.due ? '<span class="atlas2-study-due">due</span>' : ""}</a></li>`; };
          const sec = document.createElement("section"); sec.className = "atlas2-study-cards"; sec.setAttribute("aria-label", "Cards set here");
          sec.innerHTML = `<ul class="atlas2-study-list">${r.shown.map(li).join("")}</ul>`;
          cardBody.appendChild(sec);
        }
      }
      if (cardOpen) reflectSheet();   // the rows set the peek's height
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      try { mo.disconnect(); themeObs.disconnect(); if (sizeObs) sizeObs.disconnect(); if (chromeObs) chromeObs.disconnect(); } catch (e) {}
      document.removeEventListener("pointerdown", onDocDown, true);
      window.removeEventListener("resize", onResize);
      if (vv) { vv.removeEventListener("resize", onVisual); vv.removeEventListener("scroll", onVisual); }
      window.removeEventListener("resize", onVisual);
      window.removeEventListener("hashchange", onHash); window.removeEventListener("popstate", onHash);
      if (raf) cancelAnimationFrame(raf);
      if (layoutTimer) clearTimeout(layoutTimer);
      if (tapTimer) clearTimeout(tapTimer);
      clearTimeout(TOUR.timer);
      if (longObs) { try { longObs.disconnect(); } catch (e) {} }
      landTiles.abortAll(); waterTiles.abortAll(); reliefTiles.abortAll(); detailTiles.abortAll(); fineTiles.reset(); biomeTiles.reset();
      if (sheetRequest) sheetRequest.abort();
      if (worker) { try { worker.terminate(); } catch (e) {} worker = null; }
      R.dispose();
    }
    // the Legend's key of the seven glyphs (decision e; the capital's square and the building's house, decision b; no star since 2026-10-18): built from AtlasStudy.MARK_CLASSES with the map's own geometry
    { const key = el.querySelector(".atlas2-marks-key"), A0 = root.AtlasStudy; if (key && A0 && A0.MARK_CLASSES) key.innerHTML = A0.MARK_CLASSES.map((c) => `<div data-cls="${escText(c.cls)}"><dt>${glyphSVG(c.shape)}</dt><dd>${escText(c.word)}</dd></div>`).join(""); }
    setPerf(perfOn);   // after the label state exists: the overlay reads it (Phase 1c)
    layout();
    // a deep link (#map/<lon>/<lat>/<zoom>/<place>) sets the first view; the place opens once the data is in
    if (!EMBED) { const d = readHash(); if (d) { deepView = true; lastWrittenHash = location.hash; applyHash(d); } }
    /* AN OLD LINK (Phase 5): v1's address was #map/<year> or #map/<year>/<name-slug> ("#map/1938/france"). The host passes what app.js decoded of it (`legacy: { year, name }`): the year is set at once, and the name is looked up in the whole
       registry — the gazetteer's rows, then the polities of every age once their index lands — by the same folded spelling the search uses, and opened (flown to) the way a search result is. The address then becomes the new
       canonical form by the ordinary settle. A name that matches nothing leaves the year and the default view: the link still lands on the Atlas. */
    function openLegacy(l) {
      if (l.year != null && isFinite(l.year)) applyYear(clampYear(l.year), { why: "hash" });
      const norm = (s) => fold(s).replace(/[^a-z0-9]+/g, " ").trim(), want = norm(String(l.name || "").replace(/-/g, " "));
      if (!want) return;
      /* THE WAIT IS FOR THE DATA, NOT FOR A COUNT OF TRIES (Oct 2026). It used to give up after 200 tries (about 20 s) and leave the default view: a main-thread shim on a slow device (a file:// copy, or a Worker that
         failed) is `ready` well after that — a CPU slowed 8× opens `#map/1/Rome` from a file after 90 s — and so would a slow network, so the link opened the year and no place. It now waits until the Atlas has failed
         or been left, or ten minutes have passed. */
      const giveUp = performance.now() + 10 * 60 * 1000;
      const attempt = () => {
        if (disposed || status.classList.contains("atlas2-fail")) return;
        if (!(G.ready && stats.ready) || (PX.state === 1) || (PX.state === 0 && (loadPolityIndex(), true))) { if (performance.now() < giveUp) setTimeout(attempt, 100); return; }
        const rows = searchRows();
        const hit = rows.find((r) => norm(r.name) === want) || rows.find((r) => (r.akeys || []).some((a) => norm(a) === want));
        if (!hit) return;
        results = [hit]; chooseResult(0);
      };
      attempt();
    }
    if (!EMBED && H.legacy) { deepView = true; openLegacy(H.legacy); }
    invalidate();
    // the view set from outside (the perf suite's fixed views): centre, zoom, then wait for `tilesSettled()`
    function setView(lon, lat, kmPerPixel) { view.lon = lon; view.lat = lat; view.zoom = R_KM / (kmPerPixel * base); flying = null; coasting = false; plan(); invalidate(); touched(); }
    const tilesSettled = () => view.tiles.every((k) => R.tileLoaded(k)) && (view.level !== 4 || view.parents.every((k) => R.tileLoaded(k))) && landTiles.pending.size === 0
      && (!view.lakes || !waterStarted || waterFailed || (view.waterTiles.every((k) => R.waterTileLoaded(k)) && waterTiles.pending.size === 0))
      && (!view.relief.on || !reliefStarted || reliefFailed || (!!reliefIndex && R.reliefLoaded("0") && view.relief.tiles.every((k) => R.reliefLoaded(k)) && reliefTiles.pending.size === 0
        && view.relief.detail.every((k) => R.reliefDetailLoaded(k)) && detailTiles.pending.size === 0
        && (!R.setReliefFine || (fineIndex && fineTiles.settled()))))
      && (!(view.biome.on || (layers.cover && time.present)) || !biomeStarted || sheetFailed ||
        ((!!biomeIndex || indexFailed) && R.biomeB0Loaded(!!(layers.cover && time.present)) && biomeTiles.settled()));
    const waterSettled = () => (!waterStarted || waterFailed || (!!waterHeader && R.waterLevelLoaded(2))) && landChangesSettled();
    const controller = { embed: EMBED ? { plan: () => plan(), layout: () => layout(), setRes: (sc) => setRes(sc), el, setHook: (f) => { embedHook = f; }, startAdmin1: () => ensureAdmin1(), startPack: (name) => { ensurePack(name); }, packState: (name) => { const P = packs.get(name); return !P ? null : P.failed ? "failed" : P.ready ? "ready" : "loading"; }, packRings: (name, ids, y, level, cb) => packRings(name, ids, y, level, cb), admin1FacesOf: (id) => admin1FacesOf(id), setAdmin1Tints: (map) => setAdmin1Tints(map), setAdmin1Mask: (set) => setAdmin1Mask(set), admin1Settled: (level) => admin1Settled(level), admin1Failed: () => adm1.failed, admin1Ready: () => !!(adm1.ready && adm1.faceEntity), webgl: !STATIC2D, base: () => base, size: () => [cssW, cssH], rotation: () => { rotation(); return view.rot; }, startHistory: (kind) => ensureHistory(kind), historyKind: () => (histStarted ? histKind : null), historyProgress: () => (time.histTotal ? Math.min(1, (time.histGot || 0) / time.histTotal) : null), historyFailed: () => !!time.failed /* the history file did not arrive (a refused fetch; the file copy of the site has no twin of the whole history): a window that cannot be drawn without it says so (atlas-windows.js `pastLayer`, 2026-11-19) */, warFrame: (id, short, share) => warFrame(id, short, share), warSides: (id, year) => warSidesOf(id, year), statesAt: (y) => statesAt(y), entityRings: (ids, y, level, cb) => entityRings(ids, y, level, cb), faceAnchors: (faces, cb, near) => faceAnchors(faces, cb, near), warColours: () => ({ victor: warRGB.victor.slice(), loser: warRGB.loser.slice() }), refreshPresence: () => refreshPresence(), setTints: (map) => { time.gameTints = map && map.size ? map : null; if (time.view && !time.fade && time.presEnts && time.presEnts.length) time.view.pfaces = presenceDraw(null, 1); if (time.hist) { uploadStyle(); invalidate(); } }, kindOfId: (id) => { const i = time.hist ? entityIndexOfId(id) : -1; const e = i >= 0 && time.ents[i]; return e ? e.kind : null; }, setSpot: (grey, present, dim) => { grey = !!grey; present = !!present; dim = !!dim; if (time.spot.grey === grey && time.spot.present === present && !!time.spot.dim === dim) return; time.spot = { grey, present, dim }; refreshModernBase(); if (time.hist) restyleHist(); invalidate(); }, setFlat: (on) => { on = !!on; if (!!layers.flat !== on || flatBorderOn !== on) { layers.flat = on; flatBorderOn = on; histBorderStyle(); if (time.hist) { restyleHist(); invalidate(); } } }, setMask: (map) => { if (map) { if (!time.gameMask) time.gameStash = time.gameTints; time.gameTints = map; time.gameMask = true; } else if (time.gameMask) { time.gameTints = time.gameStash; time.gameStash = null; time.gameMask = false; } histBorderStyle(); restyleHist(); },
        setNightGame(on) {
          if (nightGame === on) return;
          nightGame = on;
          refreshPalette();
          refreshModernBase();
          restyleHist();
        },
        lonLatAt: (x, y) => { const p = unproject(x, y); return p ? [p.lon, p.lat] : null; },
        /* the entity ids under a point in the year the controller is at — Find-it's ID-pass scoring: the states (a contested face's two claimants too) in a past year, the country or admin-1 unit in a present one */
        idsAt: (x, y) => {
          const out = [], add = (id) => { if (id && out.indexOf(id) < 0) out.push(id); };
          if (!R.levelLoaded(0)) return out;
          const hasP = !!(time.hist && time.pOnScreen && time.pOnScreen.length);
          if (hasP) { const skip = new Set(); for (let n = 0; n < 6; n++) { const p = R.pick(view, x, y, "land", { layer: "presence", skip }); if (!p || p.histFace == null) break; skip.add(p.histFace); const pe = time.ents[time.faceEntity[p.histFace]]; if (pe) add(pe.id); } }
          const f = R.pick(view, x, y, "land", hasP ? { layer: "states" } : undefined);
          if (f && f.histFace != null && time.hist) { const e = time.ents[time.faceEntity[f.histFace]]; if (e) { if (e.kind === "contested") { for (const p of e.partners) add(p); add(e.id); } else add(e.id); } }
          else if (f && f.face != null && header && faceEntity && time.present) { const ent = header.entities[faceEntity[f.face]]; if (ent) { add(ent.id); if (ent.parent) add(ent.parent); } }
          return out;
        }, historyOK: () => !!(time.hist && time.hist.ready) && !!time.wars && historySettled(), setYearNow: (y) => { if (time.year !== y) setYear(y); }, focusWarNow: (id) => focusWar(id), setWindowFront: (on, date) => setWindowFront(on, date), warTimeline: (id) => warTimeline(id), entsTimeline: (ids, span) => entsTimeline(ids, span), frontPlateDates: () => (AS2() && time.frontPlates.length ? AS2().plateDates(time.frontPlates) : []), frontDateNow: () => curFrontDate(), year: () => time.year, TODAY, landSettled: () => view.tiles.every((k) => R.tileLoaded(k)) && (view.level !== 4 || view.parents.every((k) => R.tileLoaded(k))) && landTiles.pending.size === 0 && (view.level >= 3 || R.levelLoaded(view.level)), levelReady: () => R.levelLoaded(0), faceOfId: (id) => faceOfId(id), /* withChildren: a country's admin-1 faces too — drawn after it, in land, they cover a fill laid on the country alone (World Geography's China, Russia, United States) */ facesOfId: (id, withChildren) => { const i = entityOf(id); if (i == null || !faceEntity) return []; const out = []; for (let f = 0; f < faceEntity.length; f++) { if (faceEntity[f] === i) out.push(f); else if (withChildren) { const e = header.entities[faceEntity[f]]; if (e && e.parent === id) out.push(f); } } return out; }, ready: () => stats.ready } : null, dispose, stats, view, layers, renderer: R, invalidate, zoomAt, pick, setView, setLayers, kmPerPx, tilesSettled, waterSettled, setPerf,
      stageInfo: () => ({ stage, learnt, locked: stageLocked, trace: stageTrace.slice(), escalations: stats.escalations, recoveries: stats.recoveries, stallsIgnored: stats.stallsIgnored, longTasks: stats.longTasks, frameTasks: stats.frameTasks || 0, gpuTimer: !!(R.gpuMs && R.gpuTimer && R.gpuTimer()), gpuMs: R.gpuMs ? R.gpuMs() : null, fastRun, trialFast, longObs: !!longObs }),
      forceStage, feedGesture, stall: (ms) => bracket(() => { const t0 = performance.now(); while (performance.now() - t0 < ms) { /* a main-thread stall, bracketed as one */ } }),
      perfOn: () => perfOn,
      mode: () => ({ file: FILE, static2d: STATIC2D, shim: !!shim, worker: !!worker, resScale, stage, lodBias: lodBias(), shimWhy: stats.shim || null, workerError: stats.workerError || null, twinVerified: stats.twinVerified || 0 }),
      input: () => ({ pointers: [...ptrs.entries()].map(([id, p]) => [id, Math.round(p.x), Math.round(p.y)]), dragging, moved, pinch: Math.round(pinch), coasting, flying: !!flying }),   // for the suites
      statsNow: () => Object.assign(R.stats(), { landChanges: { started: lcStarted, failed: lcFailed, rows: lcTable ? lcTable.rows.length : 0, ready: lcReady.size, alive: view.landChanges.slice(), year: time.year, meshes: Object.fromEntries(lcStats) }, frameTrace: stats.frameTrace ? stats.frameTrace.slice() : null, taskMs: stats.taskMs ? Object.fromEntries(Object.entries(stats.taskMs).map(([k, v]) => [k, Math.round(v)])) : null, frameMsP95: pct95(stats.frames), frameMsMean: stats.frames.length ? Math.round(stats.frames.reduce((p, q) => p + q, 0) / stats.frames.length) : 0, kmPerPx: kmPerPx(), wanted: view.tiles.length, resScale, stage, lodBias: lodBias(), mode: STATIC2D ? "canvas2d" : "webgl2", pending: landTiles.pending.size, resident: landTiles.stats.resident, fetched: landTiles.stats.fetched, tileBytes: landTiles.stats.bytes, evicted: landTiles.stats.evicted, waterWanted: view.waterTiles.length, waterPending: waterTiles.pending.size, reliefWanted: view.relief.tiles.length, reliefPending: reliefTiles.pending.size, reliefBytes: reliefTiles.stats.bytes, detailWanted: view.relief.detail.length, detailPending: detailTiles.pending.size, detailBytes: detailTiles.stats.bytes, detailMix: view.relief.detailMix, detailIndex: !!detailIndex, fineWanted: view.relief.fine.length, fineMix: view.relief.fineMix, reliefFade: view.relief.fade, riversOn: view.rivers, lakesOn: view.lakes, reliefOn: view.relief.on, phone: PHONE,
        year: time.year, historyFaces: time.alive.length, labelsPlaced: L.placed.length, labelCandidates: L.candidates, labelCap: L.cap, labelLayoutMs: L.lastLayoutMs, labelLayoutP95: pct95(stats.labelLayout), labelSpriteMs: L.lastSpriteMs || 0, labelSpriteP95: pct95(stats.labelSprite), labelDrawMs: L.lastDrawMs, labelDrawP95: pct95(stats.labelDraw), markDrawMs: L.lastMarkMs, markDrawP95: pct95(stats.markDraw), marksDrawn: L.ln,  marksLaid: L.marks.length, labelBudgets: { drawMs: LABEL_DRAW_BUDGET_MS, layoutMs: LABEL_LAYOUT_BUDGET_MS }, heapMB: heapMB(), density: layers.density, zoomLevel: zoomLevel() }),
      // Phase 1c, for the suites and the console
      study: { enabled: () => !!(SU && AS), ready: () => ST.ready, mode: () => ST.mode, setMode: setStudyMode, view: () => ST.view, setView: setStudyView, open: () => ST.open, setOpen: setStudyOpen, summary: () => (ST.ready ? Object.assign(AS.summary(ST.st, ST.mode, ST.flags), { studiedCards: ST.st.cards.length, studiedPlaces: ST.st.all.size, noPlace: ST.st.noPlace, total: ST.st.total }) : null),
        flags: () => [...ST.flags], collections: () => ST.colls.map((c) => Object.assign({ off: ST.hidden.has(c.id) }, c)), hidden: () => [...ST.hidden], toggleColl,
        /* the layout's marks (every flagged place or polity within the view and its margin, with whether its ground was clear at layout), the marks drawn in the last frame, the fan, the hidden list */
        marks: () => { const names = new Map(L.placed.filter((p) => p.st && p.text).map((p) => [p.id, p.text])); return L.marks.map((m) => ({ id: m.id, kind: m.kind, cls: m.cls || "", st: m.st, marker: m.shape, layer: m.layer, h: m.h, n: m.n, score: m.score, clear: !!m.clear, sx: m.sx, sy: m.sy, text: names.get(m.id) || "", members: m.members ? m.members.slice() : null, count: m.count || 0, city: m.city || "", name: m.name || "", ox: m.ox || 0, oy: m.oy || 0, cap: !!m.cap })); },
        liveMarks: () => liveEntries().map((e) => ({ id: e.m.id, kind: e.m.kind, cls: e.m.cls || "", shape: e.m.shape, layer: e.m.layer, st: e.m.st, x: e.x, y: e.y, h: e.h, members: e.m.members ? e.m.members.slice() : null, count: e.m.count || 0, city: e.m.city || "", name: e.m.name || "", ox: e.m.ox || 0, oy: e.m.oy || 0, cap: !!e.m.cap })),
        glyphSVG, markRadius, classOf: (id) => { const r = G.byId.get(id); return r && AS ? AS.markClass(r.kind, r.sub || "", registryCapitals().has(id)) : null; },   // the glyph class a place would be drawn as (the legend switches' suite)
        stack: () => (cardStack ? { id: cardStack.id, name: cardStack.name, ids: cardStack.ids.slice(), i: cardStack.i } : null), stackStep, openStack: (id) => { const m = stackMark(id); if (m) openStack(m); return !!m; },
        layoutChrome: () => (L.chrome || []).map((r) => r.slice()),
        near: (x, y, touch) => marksNear(x, y, markRadius(touch)).map((e) => e.m.id),
        fan: () => (fan ? { x: fan.x, y: fan.y, clear: fan.clear, items: fan.slots.map((sl) => ({ id: sl.mem.e.m.id, name: sl.mem.name, x: sl.mem.x, y: sl.mem.y, fx: sl.x, fy: sl.y, right: sl.right, rect: sl.rect })) } : null), closeFan: () => closeFan(),
        keys: () => [...keysUl.querySelectorAll("button[data-id]")].map((b) => ({ id: b.getAttribute("data-id"), text: b.textContent })),
        index: () => ST.idx, panel: () => studyEl, refresh: () => refreshStudy(false), info, muted: () => ST.mode === "personal" && ST.flags.size > 0,
        tappable: (id) => tappable(id), tappableIds: () => (ST.tappable ? [...ST.tappable] : null) },
      haloWidths: () => ({ scale: LS, max: HALO_W_MAX * LS, selected: HALO_W_MAX * LS, byStyle: Object.fromEntries(STYLES.map((s) => [s.id, haloWidthFor({ id: null, style: s.id }) * LS])) }),   // the halo stroke each style paints, CSS px at the current Text size (test-atlas-halos.js)   // markFill / markLine: a mark's fill and outline in this theme (paintMark); markLineWidth the dark theme's halo width round a mark (null in a light theme: markLine's per-glyph width)
      frame: () => [cssW, cssH],
      drawSamples: () => ({ labels: stats.labelDraw.slice(), marks: (stats.markDraw || []).slice() }),
      labels: () => L.placed, labelScale: () => LS, labelsLive: () => L.live, layoutSeq: () => L.seq, layoutNow: () => new Promise((res) => { layoutWaiters.push(res); requestLayout("test", true); }), labelsReady: () => gazInWorker && metricsSent > 0,
      gazetteer: () => G, styles: STYLES, palette: () => palette, greyOpaque: (on) => { GREY_ALPHA = on ? 1 : 0.5; invalidateLabels(); invalidate(); }, colours: () => ({ halo: haloCss, ink: inkCss, soft: softCss, softStyles: STYLES.filter((t) => t.soft).map((t) => t.id), water: waterCss, selected: selCss, selectedName: { ink: haloDark ? selCss : "#000000", halo: haloDark ? haloCss : SEL_HALO_DAY }, accent: accentCss, dark: haloDark, haloWidth: haloDark ? HALO_W_DARK : HALO_W, mark: markCss, markFill: greyNow ? greyMarkCss : markCss, markOwnFill: markCss, markGrey: greyMarkCss, greyInk: greyInkCss, grey: greyNow, greyAlpha: GREY_ALPHA, markLine: haloCss, markLineWidth: haloDark ? HALO_W_DARK : HALO_W }),
      select: selectById, selectedId: () => sel.id, stack: () => sel.stack.map((r) => r.id), selection: () => ({ id: sel.id, ent: time.selected, faces: selectedFaces(), rings: selRings && selRings.faces.every((f) => selectedFaces().indexOf(f) >= 0) ? selRings.rings.length : 0, points: selRings ? selRings.rings.reduce((n, r) => n + r.length / 3, 0) : 0, level: selRings ? selRings.level : null, gold: SEL_GOLD }), stackAt: (x, y) => stackAt(x, y).map((r) => r.id), pickAt, hitAt: (x, y) => hitAt(x, y).map((h) => h.p.id), clearSelection,
      card: () => ({ open: cardOpen, id: cardRow ? cardRow.id : null, title: cardTitle.textContent, snap: PHONE && cardOpen ? sheetSnap : null }), sheetSnap: (k) => setSnap(k), sheetHeights: () => (PHONE ? sheetHeights() : null),
      search: (q) => runSearch(q).map((r) => r.id), chooseResult, flyTo, flyToRow: (id, open) => { const r = G.byId.get(id); if (r) flyToRow(r, open); return !!r; }, flying: () => !!flying,
      chromeRects, showPlace, framing: () => lastFrame, discovery: () => ({ id: discId, fresh: discFresh }), hash: hashNow, readHash, metricsCount: () => metricsSent,
      /* Phase 2a: time */
      setYear: (y, o) => setYear(y, o), year: () => time.year, landChangesSettled, landChangesAlive: () => view.landChanges.slice(), stepChange, play: () => startPlay(), stop: () => stopPlay(), playing: () => time.playing, setSpeed: (v) => { time.speed = v; railSpeed.value = String(v); },
      alive: () => time.alive.map((a) => ({ face: a.face, entity: time.ents[a.ent].id, from: a.from, to: a.to })),
      // Phase 2c, for the suites: the presences the Peoples switch lets through in the year, the ones on screen, what is handed to the renderer, the switch
      presence: () => ({ alive: time.palive.filter((a) => !time.isExt[a.ent] && !time.isFront[a.ent]).map((a) => ({ face: a.face, entity: time.ents[a.ent].id, from: a.from, to: a.to })), onScreen: (time.pOnScreen || []).filter((a) => !time.isExt[a.ent] && !time.isFront[a.ent]).map((a) => a.face), drawn: ((time.view && time.view.pfaces) || []).filter((f) => !f.ext && !f.front).map((f) => ({ face: f.face, angle: f.angle, fade: f.fade })), position: layers.peoples, mode: PI.mode, all: time.presEnts.filter((i) => !time.isExt[i]).map((i) => time.ents[i].id), shown: time.presEnts.filter((i) => !time.isExt[i] && presShown(i)).map((i) => time.ents[i].id) }),
      // Phase 2d, for the suites: the wars table, the wars drawn, the entities tinted in the year with their roles, the washes handed to the renderer, the key's colours
      wars: () => ({ ready: !!time.wars, count: time.wars ? Object.keys(time.wars).length : 0, focus: time.warFocus, shown: [...time.warShown].sort(), roles: [...time.warRoles].map(([id, r]) => [id, r.role, r.wars.slice()]).sort((a, b) => (a[0] < b[0] ? -1 : 1)), washes: ((time.view && time.view.pfaces) || []).filter((f) => f.ext).map((f) => ({ face: f.face, rgb: f.rgb.map((v) => Math.round(v * 255)), wash: f.wash })), colours: { victor: warRGB.victor.map((v) => Math.round(v * 255)), loser: warRGB.loser.map((v) => Math.round(v * 255)) }, tinted: (time.view && time.view.faces || []).filter((f) => time.warRoles.size && f.tint).length }),
      rowName: (id) => { const r = G.byId.get(id); return r ? r.name : null; },
      // step 3 of the admin-1 layer, for the suites: the slot's state on the page, the discovered units it keeps, what the last plan handed the renderer
      admin1Info: () => { const ids = (set) => { const o = []; if (set && adm1.header) for (let f = 0; f < set.length; f++) if (set[f]) o.push(adm1.header.entities[adm1.faceEntity[f]].id); return o; }; const L1 = view.admin1Layer; return { started: adm1.started, ready: adm1.ready, failed: adm1.failed, why: adm1.why, bytes: adm1.bytes || 0, faces: adm1.faceEntity ? adm1.faceEntity.length : 0, keep: ids(adm1.keep), lines: !!view.admin1, layer: L1 ? { faces: L1.faces.length, fill: (L1.fillFaces || L1.faces).length, beforeDim: !!L1.beforeDim } : null }; },
      // Phase 2d, for the suites: the front line — the chosen date, the plates standing on it, the faces drawn and their tints (a war window's only: the page draws none)
      fronts: () => ({ on: time.frontOn, ents: time.frontEnts.map((i) => time.ents[i].id), plates: time.frontPlates.length, date: curFrontDate(), stepped: time.frontDate, standing: (AS2() && curFrontDate() != null ? AS2().platesAt(time.frontPlates, curFrontDate()).map((p) => p.theatre + ":" + p.date) : []), drawn: ((time.view && time.view.pfaces) || []).filter((f) => f.front).map((f) => ({ face: f.face, rgb: f.rgb.map((v) => Math.round(v * 255)), wash: f.wash })), shown: time.frontEnts.filter(frontShown).map((i) => time.ents[i].id) }), onScreenAlive: () => (time.onScreenAlive || []).map((a) => a.face), residentKeys: () => [...time.resident], meshInfo: (key) => (R.historyMeshInfo ? R.historyMeshInfo(key) : null), changeYears: () => time.changeYears.slice(), historySettled, historyReady: () => !histStarted || !!(time.hist && time.hist.ready), ensureHistory, historyStarted: () => histStarted,
      historyOK: () => !!(time.hist && time.hist.ready) && (!EMBED || !!time.wars) && historySettled(),   // every on-screen face has its mesh at the view's level (the frame gate waits on it before it counts the history's triangles)
      timeInfo: () => ({ changeYears: time.changeYears.slice(), year: time.year, present: time.present, alive: time.alive.length, fading: !!time.fade, playing: time.playing, speed: time.speed, resident: time.resident.size, wanted: time.wanted.size, pending: time.pending, entities: time.ents.length, loadMs: time.loadMs, bytes: time.bytes || 0, failed: time.failed, yearChangeP95: pct95(time.yearChange), yearChangeMedian: pct50(time.yearChange), yearQueryP95: pct95(time.yearQuery), yearChangeN: time.yearChange.length, capitals: time.capitals.length, note: !railNote.hidden, onScreen: time.onScreen.length, lru: time.lru.length }),
      // one device pixel of the GL canvas, read right after a render in the same task (the drawing buffer is not preserved between tasks)
      // one CSS row of the GL canvas as [r,g,b,a,…] per CSS pixel (one render, one readback — a scan by pixelAt would render once per pixel)
      pixelRow: (y) => { const g = R.gl; if (!g) return null; R.render(view); const d = Math.min(2, (window.devicePixelRatio || 1) * resScale); const w = g.drawingBufferWidth; const row = new Uint8Array(w * 4); g.readPixels(0, g.drawingBufferHeight - 1 - Math.round(y * d), w, 1, g.RGBA, g.UNSIGNED_BYTE, row); const n = Math.floor(w / d); const out = new Array(n * 4); for (let i = 0; i < n; i++) { const j = Math.round(i * d) * 4; out[i * 4] = row[j]; out[i * 4 + 1] = row[j + 1]; out[i * 4 + 2] = row[j + 2]; out[i * 4 + 3] = row[j + 3]; } return out; },
      pixelAt: (x, y) => { const g = R.gl; if (!g) return null; R.render(view); const d = Math.min(2, (window.devicePixelRatio || 1) * resScale); const px = new Uint8Array(4); g.readPixels(Math.round(x * d), g.drawingBufferHeight - 1 - Math.round(y * d), 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return [px[0], px[1], px[2], px[3]]; },
      parseYear, fmtYear, railX, railYearAt, histColour: (id) => { const i = entityIndexOfId(id); return i < 0 ? null : entColour(i); }, spotlight: (on) => { spotOff = !on; if (time.hist) restyleHist(); refreshModernBase(); invalidate(); }, histSlot: (id) => { const i = entityIndexOfId(id); return i < 0 ? -1 : slotOf(i); }, histFill: (id) => { const i = entityIndexOfId(id); const c = i < 0 ? null : slotColour(i); return c ? "#" + c.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("") : null; },   // monochrome (2026-12-05): the colour a state is filled with — the one grey, or its slot's when it is the selection
      /* Phase 2b, for the suites: the colouring over every epoch, the label contrast per theme, the largest face on screen */
      /* 2026-10-18: the fills. `fillAudit` — every alive entity's fill in the year against the one neutral (the land colour); `contrastAudit` — the label ink against the
         neutral fill and against the darker land no state covers, in the theme the page is in (test-atlas-time.js runs it over every theme) */
      fillAudit: () => {
        if (!time.hist) return { entities: 0, neutral: null, same: 0, differing: [] };
        const land = palette.land, differing = []; let same = 0, bare = 0; const seen = new Set();
        /* Spotlight (2026-12-04): `same` counts the states whose fill is their OWN slot's colour (the land for one with no slot, a people's or a window's);
           `slots` how many states hold each of the five; `clashes` the pairs of neighbours (a shared arc) that hold one slot — always none */
        const slots = [0, 0, 0, 0, 0];
        for (const a of time.alive) { if (seen.has(a.ent)) continue; seen.add(a.ent); if (warColourOf(a.ent) || time.selected >= 0) continue; const want = slotColour(a.ent) || land, c = entColour(a.ent); if (c.every((v, k) => Math.abs(v - want[k]) < 1 / 255)) same++; else differing.push(time.ents[a.ent].id); if (isBare(a.ent)) bare++; const k = slotOf(a.ent); if (k >= 0) slots[k]++; }
        const owner = new Map(), clashes = new Set();
        if (time.faceArcOff) for (const a of time.alive) { const ei = ownEnt(a.ent); if (slotOf(ei) < 0) continue; for (let k = time.faceArcOff[a.face]; k < time.faceArcOff[a.face + 1]; k++) { const arc = time.faceArcs[k], o = owner.get(arc); if (o == null) owner.set(arc, ei); else if (o !== ei && slotOf(o) === slotOf(ei)) clashes.add([time.ents[o].id, time.ents[ei].id].sort().join("|")); } }
        return { entities: seen.size, neutral: land.slice(), same, bare, differing, slots, clashes: [...clashes], slotColours: (histDark ? SLOT_NIGHT : SLOT_DAY).slice(), grey: "#" + greyOf().map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join(""), slotAlpha: histDark ? SLOT_ALPHA_DARK : SLOT_ALPHA, presInk: presInk.slice() };   // `bare` (2026-10-18 c): the states drawn with NO fill — every one of them but a war side's, the selection and a game's tint
      },
      contrastAudit: () => {
        const pal = readPalette(); const landC = pal.land, dim = landC.map((v) => v * HIST_DIM);
        const lum = (c) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
        const ratio = (p, q) => { const a1 = lum(p) + 0.05, b1 = lum(q) + 0.05; return a1 > b1 ? a1 / b1 : b1 / a1; };
        const { ink, paper, dark } = themeTokens();   // paper: the names' halo in a light theme (labelColours)
        return { fill: ratio(ink, landC), dim: ratio(ink, dim), haloDim: ratio(paper, dim), inkHalo: ratio(ink, paper), dark, min: Math.min(ratio(ink, landC), ratio(ink, dim)) };
      },
      /* the suites: what the ID pass answers at a CSS point — the history face's entity (and a presence's, asked separately), whether the point is land, the fill the controller hands the renderer for it */
      debugFill: (c) => { debugFill = Array.isArray(c) && c.length === 3 ? c.slice() : null; restyleHist(); invalidate(); },
      probeAt: (x, y) => { if (!R.levelLoaded(0) || !time.hist) return null; const f = R.pick(view, x, y, "land", time.pOnScreen && time.pOnScreen.length ? { layer: "states" } : undefined); const p = time.pOnScreen && time.pOnScreen.length ? R.pick(view, x, y, "land", { layer: "presence" }) : null; const e = f && f.histFace != null ? time.ents[time.faceEntity[f.histFace]] : null; const pe = p && p.histFace != null ? time.ents[time.faceEntity[p.histFace]] : null; return { land: !!(f && (f.face != null || f.histFace != null)), state: e ? e.id : null, kind: e ? e.kind : null, fill: e ? entColour(time.faceEntity[f.histFace]).slice() : null, people: pe ? pe.id : null, peopleFill: pe ? presHue(time.faceEntity[p.histFace]).slice() : null }; },
      largestOnScreen: () => {   // the largest alive face whose ANCHOR (a point inside it) is on screen: a cap that meets the view is not a face a reader sees
        if (!time.hist) return null; const anchors = time.hist.header.faceAnchor || []; const rot = view.rot; let best = null;
        for (const a of time.alive) { const p = anchors[a.face]; if (!p) continue; const lo = p[0] * D2R, la = p[1] * D2R, v = [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; const x = v[0] * rot[0] + v[1] * rot[1] + v[2] * rot[2], y = v[0] * rot[3] + v[1] * rot[4] + v[2] * rot[5], z = v[0] * rot[6] + v[1] * rot[7] + v[2] * rot[8]; if (z <= 0 || Math.abs(x) * view.radius > cssW / 2 || Math.abs(y) * view.radius > cssH / 2) continue; const km2 = (time.hist.header.faceKm2 || [])[a.face] || 0; if (!best || km2 > best.km2) best = { face: a.face, km2 }; }
        if (!best) return null; const e = time.ents[time.faceEntity[best.face]]; const id = e.kind === "polity" ? e.id : e.partners[0]; return { id, name: (G.byId.get(id) || e).name, km2: best.km2 }; }, requestLayout: (why) => requestLayout(why || "test", true), labelDebug: (on) => { L.debug = !!on; }, labelWhy: () => L.why };
    el.__atlas2 = controller;
    return controller;
  }

  root.AtlasV2 = { mount, compactWindows, layersStored: loadLayers };   // layersStored (2026-10-18): the Atlas's saved layers as the page would load them — the card windows read the relief switch and its strength from it (atlas-embed.js reliefSetting)
})(typeof window !== "undefined" ? window : globalThis);
