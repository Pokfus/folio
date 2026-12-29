# Atlas coverage cache

These are intermediate tiles for the offline Atlas build. This branch is a data source. Keep its contents out of the web root.

[Build 52430695388](https://github.com/Pokfus/folio/actions/runs/52430695388) used [this generator](https://github.com/Pokfus/folio/blob/b555d1cfc8edfbf80afe8d397cf2c826c2140d85/.claude/atlas-build/build-atlas-coverage.py). See dem-NOTICE.txt and esa-NOTICE.txt for licences, attribution and redistribution terms.

- All 26,475 Copernicus GLO-90 inputs were processed. The 5,017 parent cells yielded 4873 non-flat 1200 px greyscale JPEGs. A level patch retains its 15 arc-second parent.
- ESA WorldCover v200 (2021) supplied 2,651 3-degree cells, 184 15-degree cells and a 2880 × 1440 colour overview. Grey identifies land outside the survey, including Antarctica.
- The three key lists and their image directories are inputs to the Atlas installer. Each range manifest lists a southwest corner, object size, prefix length, prefix SHA-256 and build-input SHA-256.
- Verify both manifests and all outputs from this directory with `sha256sum --check --quiet dem-SHA256SUMS esa-SHA256SUMS`.

Use the generated source pins with the associated imagery. Retain all notices when distributing derivatives.
