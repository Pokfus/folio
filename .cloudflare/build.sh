#!/bin/sh
# .cloudflare/build.sh — the Cloudflare Pages deploy copy (2026-12-05). NOT a build step of the site: nothing is compiled,
# bundled or rewritten, and the site still runs from index.html as it is in the repo. It copies the repo root into dist/
# WITHOUT the files that are not the site, which Pages otherwise publishes (folio.study/CLAUDE.md, /docs/…, /.claude/…
# were all public) and which counted against Pages' 20,000-file limit:
#   every dot-entry at the root (.claude/ — tooling and tests, .github/, .git/, .cloudflare/, .gitignore …),
#   docs/, the Markdown files at the root (CLAUDE.md, CHANGELOG.md),
#   and functions/ (Dec 2026): the Pages Functions' source. Pages reads functions/ from the REPO ROOT, never
#   from the output directory, and bundles it into the worker; a copy in dist/ would only publish the source
#   as static files (folio.study/functions/api/admin-save.js). The admin/ module it imports DOES ship: the
#   editor loads it too.
# Everything else is copied, so a NEW site folder ships without editing this file (an exclude list, never an include list).
#
# Pages settings (dashboard → the project → Settings → Builds & deployments):
#   Build command:           sh .cloudflare/build.sh
#   Build output directory:  dist
# Run it locally the same way; it fails if index.html is missing or the copy is over the file limit.
set -eu
cd "$(dirname "$0")/.."
OUT=dist
LIMIT=20000
rm -rf "$OUT"
mkdir "$OUT"
find . -mindepth 1 -maxdepth 1 ! -name '.*' ! -name "$OUT" ! -name docs ! -name functions ! -name '*.md' -exec cp -R {} "$OUT"/ \;
[ -f "$OUT/index.html" ] || { echo "build.sh: index.html missing from $OUT" >&2; exit 1; }
[ ! -e "$OUT/functions" ] || { echo "build.sh: functions/ must not be published" >&2; exit 1; }
[ -f "$OUT/_headers" ] || { echo "build.sh: _headers missing from $OUT (the CSP)" >&2; exit 1; }
n=$(find "$OUT" -type f | wc -l | tr -d ' ')
echo "build.sh: $n files in $OUT (limit $LIMIT)"
[ "$n" -le "$LIMIT" ] || { echo "build.sh: over Cloudflare Pages' file limit" >&2; exit 1; }
# Pages also refuses any ONE file over 25 MiB, and the whole deploy fails (2026-12-18: glossary-extra.js reached 25.1 MiB and
# nothing deployed for 16 hours). Name the file, so the build log says why; CI runs the same test before a merge.
big=$(find "$OUT" -type f -size +25M)
[ -z "$big" ] || { echo "build.sh: over Cloudflare Pages' 25 MiB limit for one file: $big" >&2; exit 1; }
