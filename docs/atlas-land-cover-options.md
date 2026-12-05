# Atlas: a land-cover map (vegetation, snow, deserts) — options (2026-12-05, exploration only)

The owner asked what a "high quality map with vegetation, snow, deserts" would mean for the Atlas and whether it can be done.
Licences marked *verify* were not re-read for this note.

**Built (2026-12-05):** the first choice, as a raster — the trial is `.claude/atlas-build/trial-biomes/`, the layer `docs/atlas.md` §2 "Biomes". RESOLVE's licence was read (CC BY 4.0), and the ice comes from Natural Earth's glaciated areas (public domain) rather than ESA WorldCover. The state fills stay on (the Monochrome grey multiplies over the tint).

## What the Atlas draws today

Land colour is the relief tint: a hypsometric ramp of HEIGHT (L0/L1, 60″) times the hillshade (L0/L1, the 15″ detail level, and
the planned 7.5″ fine level, `atlas-relief-fine-plan.md`). On the Atlas page the Spotlight design lays the five state slot colours over
that (`uMul`), and a window's shaded place is amber. Water is vector (`water.bin`). Themes are hex custom properties, including dark ones.

## The kinds of data

| kind | example sources | resolution | licence | look |
|---|---|---|---|---|
| **Classified land cover** (each texel is a class: forest, shrub, grass, crop, built, bare, snow/ice, wetland…) | ESA WorldCover 2021; Copernicus Global Land Cover 100 m; MODIS MCD12Q1 | 10 m; 100 m; 500 m | CC BY 4.0; CC BY 4.0; NASA, no restriction (*verify*) | Folio picks every colour |
| **Satellite true colour** (a cloud-free mosaic) | NASA Blue Marble Next Generation; EOX Sentinel-2 cloudless | 500 m; 10 m | NASA, credit (*verify*); 2016 edition CC BY 4.0, later editions CC BY-NC-SA (*verify*) | photographic |
| **Painted terrain** (relief + tints blended by climate) | Natural Earth "cross-blended hypsometric tints" | about 1.8 km | public domain | atlas-like, coarse |
| **Biomes / potential natural vegetation** (vector) | RESOLVE Ecoregions 2017 (14 biomes, 846 ecoregions) | vector | CC BY 4.0 (*verify*) | Folio picks every colour |

## What it would mean

1. **History.** Every one of these but the biomes is the land of about 2020: fields, cities, reservoirs, cleared forests, the shrunken
   Aral Sea. Folio is mostly a history atlas, and the year rail goes back to 3400 BCE (cultures earlier). On a map of 500 BCE, Gaul would wear
   modern French farmland and the Sahara its modern extent. The site already holds a line on this for coasts (only sourced, dated
   changes; `atlas-v2-historical-coastlines.md`). The honest choices are:
   - **biomes** (forest, grassland, desert, tundra, ice), which say what the land *is* rather than what people did to it, and so read
     acceptably in any year; or
   - present-day land cover drawn only when the year is the present, or labelled "land cover today" in the legend;
   - **never** a "past vegetation" layer without a sourced reconstruction (there are palaeo-vegetation models, but none to pin per year).
2. **Colour.** The Spotlight states are colour fills over the land. A green and brown land under five slot colours would muddy both,
   and the amber selection would fight with deserts. So land cover would be a legend choice that **replaces the height tint**, with states
   drawn as borders only (or their fills much lighter) while it is on. A classified source can follow the themes (a palette per theme,
   hex, dark versions); a photograph cannot be re-coloured for a dark theme, and its dark forests make black names hard to read.
3. **Detail and size.** A classified raster compresses very well (few values, large patches): about the relief tiles' size or less, as
   8-bit PNG (lossless — JPEG would smear class edges). True colour is 3 channels of photo detail: about 3× the hillshade tiles. At
   500 m (Blue Marble) it is no sharper than the 15″ relief, so at the cap it blurs; anything sharper (Sentinel-2) is gigabytes.
4. **Files.** The 2.5° grid at 600² is about 5,000 files per level. With the fine relief (about 15,700 files in all) a second tiled
   layer would pass Cloudflare's 20,000. Ways round it: (a) land cover at the L1 scale only (24 patches, 30″, about 1 km — enough, since
   class patches are large), or (b) one file per 2.5° tile that carries both the fine hillshade and the class plane (a small container,
   split by `Blob.slice` before `createImageBitmap`), or (c) a class plane in the PNG beside the JPEG of the same tile, merged at build.
5. **Renderer.** Small and local: `FS_RELIEF` / `FS_DETAIL` already compute `tint` from a ramp lookup; land cover replaces that line with a
   class lookup into a 16 × 1 palette texture (one per theme), sampled NEAREST in the class map with a little smoothing at class edges
   (e.g. four taps blended), times the same hillshade. The stencil, tiles, loaders and fades are reused. Biomes as vectors would instead be
   faces in the existing face pipeline (like the peoples' presence layer), drawn under the relief shade.
6. **Snow.** Permanent snow and ice is a class in every classified source (glaciers, Greenland, Antarctica) — the look of snowy peaks.
   Seasonal snow would need a month switch (Blue Marble has one per month); not worth it for a history atlas.

## Recommendation

- **First choice: biomes** from RESOLVE Ecoregions (vector, small, any year, themeable), as a legend switch "Land: height / biomes" that
  replaces the height tint, hillshade unchanged, state fills off or light while it is on. Add the **snow and ice class** from ESA
  WorldCover (glaciers are not a biome) and keep deserts and tundra from the biomes.
- **Second: classified present-day land cover** (ESA WorldCover resampled to about 1 km by majority class), labelled as today's,
  for a "the land today" look with cropland and cities. Same renderer path, raster instead of vector.
- **Not recommended: satellite imagery** — no theme, no dark mode, strongest anachronism, no sharper than the relief at 500 m, and the sharp
  versions are too big or not openly licensed.

## A trial, when there is budget

As with the relief: one region (the Mediterranean, the region most cards are about), biomes as faces plus the snow class, a legend
switch on a branch, screenshots at three zooms in a light and a dark theme, the cost in `test-atlas-perf.js`'s terms. Then the owner decides
the palette before any global build. Read `atlas-v2-design.md` §2.7 and the Spotlight rules in `atlas.md` §2 first.
