# Atlas: the fine relief level — implementation plan (written 2026-12-05)

**2026-12-29 update.** All 26,475 DEM inputs have been processed. The renderer uses 4,873 fine hillshades (385.65 MiB in total). The other 144 cells on the detail grid were uniformly flat. Step 7d of `atlas-v2-build.md` covers the production build and verification. The plan below records the original estimates.

A third hillshade level below the 15″ detail tiles (`relief-detail/`), from **Copernicus DEM GLO-90 resampled to 7.5″**
(about 230 m a texel, 1.5× magnified at the 0.15 km/px cap). The owner asked for the plan after the one-region trial; the
build waits for their go-ahead. **Everything the trial produced is in `.claude/atlas-build/trial-relief-fine/`** (README with the
measured numbers, `trial-fine.js` the builder, `fine-relief-trial.patch` the renderer, `trial-measure.js` the measurement).

## Decisions already taken (do not reopen)

- **7.5″, not 3″.** 3″ is about 1.6 GB and cannot live in git; 7.5″ is about 265 MB (measured ×4.0 the 15″ tiles on the Alps).
- **Same grid as `relief-detail/`**: 144 × 72 tiles of 2.5°, rows from the south, key `<x>-<y>`, one grey JPEG (q80, mozjpeg)
  per tile that holds land, **1200² texels**. A fine tile and its 15″ tile share a key and a UV, which the shader relies on.
- **Hillshade only**; the tint stays L0/L1's height ramp (as the detail level does).
- **Licence**: "Licence for COP-DEM-GLO-90-F Global 90m Full, Free & Open" (read 2026-12-05 in full; quoted in the trial README).
  It allows reproduction, distribution, public display and adaptation, free and worldwide. Folio owes the notice for modified data and the no-liability sentence (step 6).

## Budgets (check before building)

- Cloudflare Pages: 20,000 files, 25 MiB a file. The repo tracked 10,646 files on 2026-12-05; this level adds about 5,000 → about 15,700.
  Anything else tiled at this grid (see `atlas-land-cover-options.md`) would not fit beside it as separate files.
- `check-relief-fine.js` budget: start at 300 MB; set it to the measured build × 1.15.
- GPU: a 1200² R8 texture with mipmaps is about 1.9 MB; cache 16 → about 31 MB at most.

## The file limit (owner, 2026-12-05: "consider what we can do about the file limit")

- **Packs with byte ranges (recommended).** `https://folio.study` answers `Range: bytes=0-99` with `206 Partial Content` (checked
  2026-12-05 on `relief-detail/0-0.jpg`), so many tiles can live in one file: e.g. one pack per 15° block (≈100 land packs instead
  of ≈5,000 tiles), `fine.json` giving each tile's `[pack, offset, length]`, the loader doing `fetch(pack, { headers: { Range } })` and
  `createImageBitmap` on the slice. Keep each pack well under 25 MiB. The same treatment can later take `relief-detail/` (5,017 files)
  and `audio/cards/` (2,086) down to a few hundred. Check that the service worker (`sw.js`) passes a Range request through untouched.
- **Ship only the site** (done 2026-12-05 on the branch: `.cloudflare/build.sh`, `docs/deploy.md`; live once the owner sets the Pages build command). `.claude/` (1,281 files) and `docs/` (679) are deployed today for nothing, because Pages publishes the repo
  root. A Pages build command that copies the site into an output folder would drop them; it is a deploy-time copy, not a build step of
  the site, but it is the owner's call under the "no build step" rule.
- **Elsewhere**: R2 behind the same domain (no file limit; a CSP and hosting change), or Workers static assets on a paid plan (said to
  allow more files: verify the current limit first).

## Steps

1. **Source pin.** Add a fileset `copernicus-dem-glo90` to `.claude/atlas-build/sources.json`, in the style of `etopo-2022-15s`
   (read `fetch-sources.js` `ensureSource` first: one row per file with its sha256). The files come from the public bucket
   `https://copernicus-dem-90m.s3.amazonaws.com/<name>/<name>.tif`, `<name>` = `Copernicus_DSM_COG_30_<N|S><lat 2>_00_<E|W><lon 3>_00_DEM`,
   the name being the tile's **south-west** corner. The bucket's own list (`tileList.txt` at the bucket root; check it exists, else
   list the bucket with `?list-type=2`) is the list of land tiles; a missing tile is sea. About 26,000 files, about 10 GB, into
   `.claude/atlas-build/src/` (git-ignored, as ETOPO's 5.2 GB is). The sources block: id, name, version, url, licence
   "Copernicus WorldDEM-90 licence (free, attribution)", licenceUrl, the modified-data notice as `attribution`, retrieved, sha256 of the list.
2. **Builder** `.claude/atlas-build/build-relief-fine.js`: copy `build-relief-detail.js`'s skeleton (its header style, `--install`,
   `--only`, the index, the credits rebuild) and `trial-fine.js`'s arithmetic. Work per **2.5° output tile**: read the 1° tiles it
   covers plus a 1° ring (for the border texels), make a 1200-per-degree mosaic, area-resample by 0.4 to 480 per degree, run Horn,
   cut 1200². Two things the trial skipped:
   - **Tile widths shrink with latitude** (GLO-90 is 1200 wide below 50°, then narrower toward the poles; read `getWidth()`). The trial
     took the nearest column; use linear interpolation in x before the area resample.
   - **Sea and below-sea land.** GLO-90 is 0 over the sea, ETOPO is negative. The detail level is flat wherever the height is < 0. Keep
     the same look: flat where the 1° tile is missing or the texel is exactly 0 *and* the ETOPO 15″ texel under it is < 0 (land below
     sea level such as the Dead Sea then still gets its shade). Decide and write it in the header.
   Output `out/relief-fine/` + `fine.json` (format, generated, generator, sources, encoding, light, grid `{cols:144, rows:72, size:1200,
   degrees:2.5, rowsFrom:"south"}`, count, bytes, largest, tiles). Expect about an hour or two of CPU and 4 GB of heap; run with
   `NODE_PATH` to an outside `sharp` + `geotiff` (`npm i sharp geotiff` in the scratchpad), as the detail level does.
   **Trial first**: `--only` one 2.5° tile in the Alps and compare it with `trial-fine.js`'s output for the same key (byte sizes within
   a few %); then the whole build.
3. **Checker** `.claude/atlas-build/check-relief-fine.js`: copy `check-relief-detail.js` (the 1200² size, the SOF check, the index
   against the disk, the budget). Add it to the CI job that runs `check-relief-detail.js` (`.github/workflows/checks.yml`).
4. **Renderer**: apply `fine-relief-trial.patch` (`git apply`), then:
   - strip the "TRIAL" comments and write real ones in the files' style; add a `6c.` paragraph under `6b. relief detail` at the top of `atlas.js`;
   - **upload at most one fine tile per frame** (the trial measured 11 ms per 1200² upload on software GL against 4 ms for 600²): queue
     arrivals in `fineTiles`' `toWorker` and drain one per `frame()`;
   - keep the trial's skip (a detail tile covered by a full-mix fine tile is not drawn): it is what brought the desktop drag back near the baseline;
   - constants as trialled: `RELIEF_FINE_KM_PER_PX = 0.6`, `RELIEF_FINE_FULL_KM_PER_PX = 0.35`, `RELIEF_FINE_MAX = 16`, `RELIEF_FINE_CACHE = 16`;
   - card windows: check `atlas-embed.js` passes no URL override that would miss `relief-fine/`, and that a window at a close zoom
     takes the fine tiles (it shares the controller, so it should). Canvas 2D: nothing (it has no relief).
   - `node .claude/atlas-build/check-core-cache.js --install` is NOT needed (the worker is untouched); re-check that with `git diff --stat`.
5. **Install**: `build-relief-fine.js --install` copies into `atlas/data/relief-fine/` and runs `build-credits.js` (the `#credits`
   page reads `fine.json`'s sources). Commit the data in several commits if a single push nears GitHub's limits (about 265 MB is fine in one).
6. **Credits text**: the modified-data notice ("produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014 and © Airbus Defence and
   Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved") and the sentence "The organisations
   in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-90"
   must both show on `#credits`. Check `build-credits.js` renders the `attribution` field whole; if there is no place for the second
   sentence, add a `notice` field to the source row and render it. Then `check-credits.js`.
7. **Tests**: extend `.claude/test-atlas-relief-detail.js` (or add `test-atlas-relief-fine.js`, its own CI job) with the trial's checks:
   fine tiles wanted, arrived and drawn at the Alps / Himalaya / Grand Canyon at 0.3 and the cap; none at 0.6+; none over open sea;
   the neighbour-contrast ratio ≥ 1.3 against the detail level alone (`renderer.debug.fine`); the cost ratio reported. Then run
   `test-atlas-perf.js` locally once and read CI's frame gate on the PR — it must stay green.
8. **Docs**: a row for `relief-fine/` in `docs/atlas.md` §1 (beside `relief-detail/`); an as-built paragraph after "The detail level"
   in `docs/atlas-v2-design.md` §2.7; a step 7c in `docs/atlas-v2-build.md`; mark this plan built.
9. **Changelog + version** (reader-facing): one line in `changelog.js` under the day's entry and a bump of `FOLIO_VERSION`, `released`
   from `date -u "+%Y-%m-%dT%H:%MZ"`.

## Session budget

The download and the build are the long parts (start the download in the background first). The code (steps 2–4, 6–7) is
mostly copying two existing files and applying the patch. Run checks as CLAUDE.md's table says: `node --check` on both atlas
files, the relief suite, one screenshot pair; leave the full browser matrix to CI.
