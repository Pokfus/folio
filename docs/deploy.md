# Deploying: what Cloudflare Pages publishes (2026-12-05)

Merging to `main` deploys https://folio.study through Cloudflare Pages' Git integration. Until 2026-12-05 Pages published the
**whole repository root**, so `folio.study/CLAUDE.md`, `/docs/…` and `/.claude/…` (the tooling, the tests, the Supabase schema)
were public, and they counted against Pages' **20,000-file limit** (10,646 tracked files then; 8,692 are the site).

**`.cloudflare/build.sh`** copies the repo root into `dist/` without every dot-entry at the root (`.claude/`, `.github/`,
`.cloudflare/`, `.git*`), `docs/` and the root Markdown files. It is an **exclude list**, so a new site folder ships with no edit.
It fails when `index.html` or `_headers` (the CSP) is missing, or when the copy is over 20,000 files. It is a deploy-time copy:
nothing is compiled, bundled or rewritten, and the site still runs from `index.html` in the repo (CLAUDE.md "no build step").
The site fetches nothing from the excluded places (checked 2026-12-05: their names in `app.js` are comments).

**The owner's one-time setting** (Cloudflare dashboard → the Pages project → Settings → Builds & deployments):
Build command `sh .cloudflare/build.sh`, Build output directory `dist`. Until it is set, the script does nothing and Pages keeps
publishing the root. After it is set, check that `https://folio.study/CLAUDE.md` answers 404 and the site loads.

**`functions/` (2026-12-17)**: Pages reads Pages Functions from `functions/` at the **repository root**, whatever the build
output directory is, bundles them and writes `_routes.json` itself, so only `/api/admin-save` runs a Worker and every other
path stays a static file. `build.sh` leaves `functions/` out of `dist/` (and fails if it appears there), so the function's
source is never served. The function imports `admin/card-lines.js`, which DOES ship (the admin editor loads it). Its one
secret, `GITHUB_TOKEN`, lives only in the Pages settings (docs/admin-editor.md "Save to the card files").

`dist/` is git-ignored. To try it locally: `sh .cloudflare/build.sh`, then serve `dist/`.
