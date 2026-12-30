# Resume the 1000 audit

**Status** · Evidence phase, 30 December 2026 UTC. No answer or installation. All original capture and pricing jobs have finished. The local branch is work. Use git log to identify the newest evidence-only commit. The first checkpoints are 80e8bf353 and 00a1c48aa. Do not treat this checkpoint as permission to edit historical inputs. Read decisions.md and the user's request before proceeding.

Start at /workspace/folio. The saved investigation is /workspace/a1000. Use the exact clean main tree 2a6cc6b519966a04804d6f78b75b844c0f85f8da from commit 6d3ac89d70017bcf485d3fd41f91ad001a66949f for the original. The last fetch kept origin/work 69749e01a7408253b19d276679522c20f0184daa. It has no separate tree change. At 15:10 UTC no open PR targeted that work head as a source branch.

## Checkpoint use

The following commands describe the runs and entry points. Run from a new scratch directory to reproduce results. Keep this evidence intact. Most scripts expect the working directory to be the evidence workspace, with ROOT set to the repo and PYTHONPATH to the saved Python libraries. The env file sets these and points at the installed Playwright browser. Node 24.22.3, Python 3.12, NumPy 2.3.5, Shapely 2.2.0, pyproj 3.8.0, BeautifulSoup and Pillow 13.0.0. Do not run playwright install or set FOLIO_CHROMIUM.

~~~sh
cd /workspace/folio
git status --porcelain --branch
git rev-parse HEAD origin/main origin/work
sha256sum --quiet -c ../a1000/original/files.sha256
node --check app.js
node --max-old-space-size=12000 .claude/atlas-build/check-history.js
node .claude/check-docs.js
node .claude/test-card-plans.js
source ../a1000/env
~~~

Both trial and fast are independent scratch copies of the baseline build inputs, including .claude, atlas data and the top-level JS sources. Use the pinned npm dependencies in .claude/atlas-build. The Cliopatria member belongs under trial/.claude/atlas-build/src/cliopatria and the analogous fast path. For a fresh copy include only original configuration, not the last experimental scratch registry or extended cache. Verify the input digest first. The numbered source paragraphs are derived by pins.py. extra.py and confirm.py extend the ledger. An article currently served under the same title might have changed. Check its archived revision and digest.

~~~sh
node scripts/parse.js
node scripts/tables.js
node scripts/decode.js original/history.bin before
node scripts/tiles.js
python scripts/history.py
python scripts/census.py
python scripts/days.py
python scripts/geo.py
python scripts/checklist.py
python scripts/locate.py
python scripts/extend.py
python scripts/controls.py
python scripts/owners.py
python scripts/cards.py
python scripts/ledger.py
~~~

remote.sh documents the GitHub metadata requests. The merged main run 52744572789 was added separately with the same jobs query. Saved extracts are raw/git/linesJOB.json, filtered for checkout, failure and timing lines. Use the GitHub job log connector if CLI log downloads fail. The private unfiltered failure log must never be published. ci.py followed by ci-review.py produces the comparison. legacy.py recounts earlier controls. Use the Git history and current files for the linked prior evidence.

## Scratch trials

Only the unmodified baseline used the shorter band, with node --max-old-space-size=12000 .claude/atlas-build/build-history.js --years 965,1028 --no-cache in trial. Its saved output is raw/base3.bin. No install option. The instrumented trials use the same memory setting and 950,1067 in fast. Run serially. Files are overwritten in fast and saved per label under experiments. The code only changes the scratch build. For a fresh replication, do not mix the original QID cache and the scratch extension.

~~~sh
python scripts/trials.py
bash scripts/protect.sh
bash scripts/option.sh
node scripts/price.js
bash scripts/names.sh
python scripts/qcheck.py
python scripts/compare.py zero base3 reduced package stress protect west counties leon
python scripts/probes.py
python scripts/supplement.py
python scripts/recover.py
python scripts/islands.py
python scripts/coasts.py
node scripts/packing.js
~~~

Use the downloaded CC0 qid and classes folders before running qcheck.py. Keep raw/price.json and the original metadata for comparisons. The projected-check overlays metadata for name testing, never a deliverable binary. Only the original limited binary inside experiments/leon is used in the León UI comparison.

## Browser runs

Run from /workspace/a1000 with env loaded. Local HTTP and headless Chromium require access to loopback and browser processes. No personal session is used. Each of the original UI tests starts its own server. Preserve the expected.json produced by plan.py before capture. The capture and pointer scripts skip completed IDs. For any future installed run write into a separate directory and use the same manifest, avoiding that skip. The two supplemental León scripts route requests only in their local processes. Run replay.js with raw/replay.json, which contains both prior pixel sets in saved order.

~~~sh
python scripts/plan.py
node scripts/capture.js
node scripts/pointer.js d
node scripts/pointer.js p
node scripts/open.js
node scripts/years.js
node scripts/focus.js
node scripts/replay.js
node scripts/leo.js
node scripts/retry.js
python scripts/frames.py
python scripts/results.py
python scripts/quality.py
python scripts/reader.py
~~~

The main archives are in delivery. Each contains SHA256SUMS and has matching external member and zip manifests. scripts/archives.py opens each finished zip and rehashes each member. Browser images in the main screenshot archive map to captures JSON in the runtime archive. The latter also contains the trial UI, study links, earlier taps, full raw-point and residual tables and maps. All public text used for citations is linked in sources.csv. The original source documents and failed HTTP responses remain in the local raw tree.

**Reserved runs** · The two local test-atlas-perf executions are untouched. Do not use either for exploration. A full history build and those two controlled tests require the user's explicit decisions. No push, no PR and no integration action yet.

## Completion checks

The original history checker returned 61 ok, zero failed. The evidence checks returned 8 passed for check-docs and 580 passed for test-card-plans. node --check app.js, the 11,594-file comparison and staged whitespace check were clean. See suites.csv. The preserved workspace includes intermediate failures, including restricted launches, the partial-band checks, the initial metadata serialization attempt and missing sample. Commands that failed were superseded only where a subsequent log or result exists. No performance execution, installed data change or external publication.
