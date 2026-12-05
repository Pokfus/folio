# Trial: a biome land tint for the Atlas (2026-12-05)

A one-region static mock-up, **not built into the site**: nothing here ships, no site file is changed, no changelog line.
The question was how a biome layer (docs/atlas-land-cover-options.md, "First choice") looks in the real Atlas next to the
monochrome grey states (docs/atlas.md §2, "Monochrome (2026-12-05)") before anything is built.

## Sources and licences

- **RESOLVE Ecoregions 2017** — https://ecoregions.appspot.com/ → `https://storage.googleapis.com/teow2016/Ecoregions2017.zip`
  (149 MB shapefile, 846 ecoregions, field `BIOME_NUM` 1–14). The download page says "Shapefile (150mb zip) Licensed under
  CC-BY 4.0" and links https://creativecommons.org/licenses/by/4.0/; every record's own `LICENSE` field reads `CC-BY 4.0`.
  Attribution: *Dinerstein, E. et al. (2017). An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm. BioScience
  67(6): 534–545 (doi:10.1093/biosci/bix014). Data: RESOLVE Ecoregions 2017, CC BY 4.0.* A built layer would carry that line on
  `#credits` and say that Folio coloured and rasterised the data (a CC BY adaptation notice, as history.bin's geometry fix does).
- **Natural Earth 1:10m "Glaciated areas"**, v4.1.0 — `https://naciscdn.org/naturalearth/10m/physical/ne_10m_glaciated_areas.zip`.
  Terms of use (naturalearthdata.com/about/terms-of-use): "All versions of Natural Earth raster + vector map data … are in the
  public domain." Credit is optional ("Made with Natural Earth").

Both were downloaded into the session's scratchpad only. The Node libraries (`shapefile`, `pngjs`) were installed there and
reached through `NODE_PATH`; Playwright is the session's global one.

## What was made

- **Raster** (`rasterise-biomes.js`): 20°W–50°E, 25°N–50°N at 0.01° (7000 × 2500; ~1.1 km N–S, ~0.89 km E–W at 37°N), an even-odd
  scanline fill of every ecoregion polygon with its `BIOME_NUM`, then Natural Earth's ice on top as class 15, then a 12-pixel ring
  dilation into no-data so the Atlas's OSM coast, which decides land and sea at draw time, never meets an empty pixel.
  `classes.png` is an 8-bit grey PNG of **148 KB** (2 min 14 s). Biomes in the region: 4, 5, 8, 9, 10, 12, 13, 14 and ice
  (`classes.json` has the counts; 40 glacier polygons).
- **Renderer** (`biome-trial.patch`, against atlas.js and atlas-gl.js): with `localStorage["folio.atlas.biomeTrial"] = <palette>`
  (or `window.__biomeTrial.load(name)`), atlas.js colours the class map with the palette for the theme (light or dark, by
  `themeTokens().dark`, recoloured on a theme change) into a premultiplied RGBA texture with mipmaps; `GLSL_BIOME`'s `bioTint`
  replaces the height ramp's tint in **FS_RELIEF**'s land branch and **FS_DETAIL** inside the box (lon/lat from the fragment's world
  vector), so the hillshade, the grey states (their multiply), the borders and the names are untouched. Outside the box the height
  tint stays. `R.debug.biome` turns it off.
- **Screenshots** (`trial-shots.js`): the repo served on 127.0.0.1 with `atlas/data/biome-trial/*` served from the scratchpad (nothing
  written into the repo); Map view; relief on at strength 1 (the reader's default is 0.7, relief off); 1600 × 1000 with the page
  column's 880 px cap lifted so the frame is 1520 × 850; the folio theme by day and by night. Views: the Mediterranean at 3 km/px in
  117 CE and today, the Nile and the Levant at 1 km/px, the Alps at 0.5 km/px, the Roman Empire selected in 117 CE (a tap on central
  Anatolia; `shots-log.json` confirms `pol:rome` in every run) and today's Atlas for the first and the selection views.
  `compose.py` makes the side-by-side sheets. No page errors.

## Palettes (`palettes.json`, hex, index = class)

- **A sage** — muted greens and sand, light enough for black names; dark versions in olive and umber at L≈25–35 %.
- **B atlas** — a school-atlas look, more chroma between biomes.
- **C paper** — near-monochrome warm and cool tints.

Class 9 (flooded grasslands) was a blue-green in all three and read as water (the Nile valley, the Qattara Depression); it is now
a yellow-green.

## Findings

- **Recommendation: A sage.** Desert, Mediterranean scrub and temperate forest separate at 3 km/px, black names stay readable, and
  the dark theme keeps light names readable. B is lively but heavier, and it pushes the selection's red-orange toward brown. C is so
  faint that the biomes nearly vanish at 3 km/px (it keeps the selection's colour best).
- **The selection**: the slot colour multiplies over the biome tint, so the selected Roman Empire is browner over green land than it is
  over today's grey-brown ramp. The biome edges do not show through it. A built layer may want the selection laid over the plain land
  colour instead of the tint.
- **Grey states**: they mute the tints evenly. Nothing fights, but every palette reads a little drabber inside a state than outside one.
- **Edges**: RESOLVE's Nile "flooded savanna" is a smooth band much wider than the cultivated valley, and the Qattara Depression and
  the Tunisian chotts (Saharan halophytics, biome 9) show as green patches in the desert. At 0.5 km/px Natural Earth's 1:10m glacier
  outlines are generalised blobs, and the dark palettes' ice (#c9d2d8, #d5dde2, #bfc7cc) glares; it wants about #9aa4ab. The box's own
  edge (50°N, 50°E, 25°N) is a hard switch back to the height tint, so it shows as a seam where it is on screen.
- **117 CE**: biomes are potential natural vegetation, so nothing is anachronistic in principle. The glaciers are present-day outlines,
  and the water (modern reservoirs in Anatolia, for one) is the Atlas's as before.

## If it is built (rough sizes)

- **Raster**: 148 KB for this region's ~11.6 M land pixels. The world's land is ~13× that, and the tropics are more fragmented, so it
  comes to roughly **2–4 MB at 0.01°** (3–6 MB at 30″) as 8-bit PNG, either as the L1-scale 24 patches or as ~2,000 small 2.5° tiles.
  The 2.5° tiles would count against the 20,000-file limit; the 24 patches would not.
- **Vector faces**: the region has ~90,000 px (≈ km) of internal biome boundary. At ~1 km tolerance that is ~35k vertices, so the world
  is roughly **0.5–1 M vertices**: ~3–8 MB as quantised arcs plus triangles before gzip (2–5 MB gzip). The faces must also be conflated
  onto the Atlas's coast, as the peoples' presence layer is. The raster is smaller, simpler and reuses the relief path.
- A built layer would also need a legend switch "Land: height / biomes", a sources entry on `#credits`, a palette per theme from the
  tokens, a test, and docs/atlas.md §1/§2.
