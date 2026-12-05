# Trial: a finer relief level at the zoom cap (2026-12-05)

A one-region trial, **not built into the site**. The question was whether a hillshade finer than the
15″ detail level (`relief-detail/`, about 460 m a texel, 3× magnified at the 0.15 km/px cap) is worth adding.

## What was tried

- **Source**: Copernicus DEM GLO-90 (3″), 1° COG tiles from the public AWS bucket `copernicus-dem-90m`
  (Copernicus_DSM_COG_30_N46_00_E007_00_DEM.tif names the tile's SOUTH-WEST corner; a missing file is open sea).
  The licence is the "Licence for COP-DEM-GLO-90-F Global 90m Full, Free & Open": reproduce, distribute, show to
  the public, adapt; free; worldwide. Obligations: the "produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014
  and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights
  reserved" notice, the no-liability sentence, no implied endorsement, and the same terms passed on to anyone who
  redistributes the tiles.
- **Region**: the Alps, lat 42.5–47.5, lon 5–15 (eight 2.5° tiles of the detail level's 144 × 72 grid).
- **Builder** (`trial-fine.js`): a 3″ mosaic, area-resampled to 7.5″; build-relief-detail.js's Horn hillshade
  (315°, 45°, level ground 180); JPEG quality 80 with mozjpeg; 1200² per 2.5° tile (and 2400² at 3″ for the sizes only).
- **Renderer** (`fine-relief-trial.patch`, against atlas.js and atlas-gl.js): a third relief tier `f:<x>-<y>` from
  `atlas/data/relief-fine/` + `fine.json`, wanted below 0.6 km/px and fully faded in at 0.35 km/px, at most 16 tiles,
  16 resident. FS_FINE mixes its shade from the 15″ tile of the same key (same UV). It is drawn before the detail
  tiles, through the same PATCH stencil, and a detail tile that a full-mix fine tile covers is not drawn at all.
- **Measurement** (`trial-measure.js`, Playwright on the session's software GL): detail energy (mean neighbour |Δ|),
  20-render cost, the main-thread upload of one tile, and rAF frame intervals over six mouse drags across the Alps at the cap.

## Results

| | 15″ now | 7.5″ trial | 3″ (sizes only) |
|---|---|---|---|
| the eight Alpine tiles | 0.37 MB | 1.46 MB (×4.0) | 8.9 MB (×24) |
| largest tile | 66 KB | 251 KB | 1.45 MB |
| the whole world, scaled from the 65.9 MB build | 65.9 MB | ~265 MB | ~1.6 GB |

- **Detail**: ×1.7–1.8 the neighbour contrast at the cap (desktop and phone); ×1.3–1.7 at 0.3 km/px.
- **Render cost** (20 renders, Mont Blanc at the cap, before the skip below): desktop 20.7 vs 19.2 ms, phone 51.8 vs 45.6 ms.
- **Upload** of one tile (texImage2D, mipmaps, mesh; software GL): 600² 3.5–4.4 ms, 1200² 10.9–11.3 ms.
- **Drag frames** (three repeats each, `drags-after-skip.jsonl`, after the skip of covered detail tiles), frames over 100 ms:
  desktop 17 of 2,560 with the fine level against 10 of 2,569 without; phone 20 of 2,400 against 30 of 2,413, and over
  200 ms 8 against 13. Before the skip, desktop read about 7 per run against 1.3 (`results-first-pass.json` and the session log):
  the cost was the drawing, not the uploads (the same with every tile already resident).
  The phone profile's baseline already breaks the frame gate's rule on this view and this software renderer, so the
  numbers are a comparison, not a verdict; `test-atlas-perf.js` on CI stays the gate.

## If it is built

Global build from GLO-90 (~26,000 1° tiles, ~10 GB download); `build-relief-fine.js` + `check-relief-fine.js` in CI;
upload at most one fine tile per frame; a sources entry and the two notices on `#credits`; docs/atlas.md §1 and
docs/atlas-v2-design.md §2.7; extend test-atlas-relief-detail.js.
