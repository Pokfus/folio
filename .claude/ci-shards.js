/* ci-shards.js — splits CI's Playwright suites into SHARDS (seven, Dec 2026) shards of about the same measured duration, and runs one shard.

     node .claude/ci-shards.js --plan            the shards, their suites and their predicted minutes
     node .claude/ci-shards.js --check           the gate (fast job): every Playwright suite is in exactly one shard, the plan fits the cap
     node .claude/ci-shards.js --list N          shard N's units, one per line (N = 1..SHARDS)
     node .claude/ci-shards.js --run N           run shard N, name every failure, exit 1 if any failed

   WHY (Oct 2026). The one shared Playwright job took 75-85 of its 90 minutes and the card-window phone-fix suite had to be split off just to stay under the cap. It became a matrix of three shards, and then the Atlas threads
   kept adding suites (undiscovered, mark-outline, capital-stack, neutral, halos, overlaps, rivers, relief, land-changes at six minutes): by 2026-10-18 the plan, re-measured piecemeal, predicted 35.5 minutes for its heaviest shard
   against a 35-minute cap, shard 3 of run 3785 ran to the job's 40-minute limit, and shard 2 of run 3775 had been cancelled there before it. The plan is now FOUR shards (.github/workflows/checks.yml, `browser`), re-measured in one piece
   from the PASS lines of the last full runs (3784, 3785 and, once the plan existed, 3787: the mean for each suite), each predicted at no more than SHARD_CAP_MIN = 28 minutes with its setup, so a new suite or a slow runner has twelve minutes of room
   before the job's 40-minute ceiling instead of five and a red shard is a smaller thing to read. The cost is one more runner per push (see docs/reference.md "Testing").

   WHAT RUNS. Exactly what the single loop ran: every .claude/test-*.js that mentions playwright, except test-atlas-perf.js (the frame gate's job), test-card-windows-fixes.js (its own job) and, in that same job, test-war-timeline.js, test-atlas-no-wars.js, test-ww2-slice.js, test-atlas-capital-names.js and test-quotes-verbatim.js (2026-10-19: the four shards were within 0.1 minute of their 28-minute cap, so new suites could not go in them). (Until Phase 5 the three
   suites written against V1's windows also ran a second time with FOLIO_ENGINE=v1; v1's windows are deleted and so is that pass.) Each is a UNIT; a suite is found by scanning the directory, so a NEW suite
   is in a shard the day it is written without anyone editing this file. The plan is deterministic (longest first onto the lightest shard), so the four jobs agree on it without talking to one another.

   WEIGHTS. MEASURED is the seconds each unit took in a real CI run (see MEASURED_FROM). A unit not in it (a new suite) weighs DEFAULT_SEC until someone adds its row; --check says so but does not fail, because the
   plan is still sound -- only less well balanced. Re-measure from the per-shard summary a run writes (the "Shard N" table in the run's job summary, and the PASS lines in each shard's log).

   A FAILURE FAILS THE JOB AND NAMES THE SUITE. --run does not stop at the first red suite (a later one may be red for its own reason), prints `FAIL <suite>` as the old loop did, an `::error title=Playwright suite failed::`
   annotation per failed unit, the list in the job summary, and exits 1. */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const DIR = __dirname;
/* SIX SHARDS (Dec 2026): the suites had grown to ~131 predicted minutes, so four shards were 34.0 min each with setup, over the cap (the
   fast job did not run between 2026-12-03 and 12-05 and nobody saw it). Five would fit by 0.6 min; six leave ~6 min of room. Nothing dropped.
   SEVEN SHARDS (2026-12-22): re-measured, the suites take ~160 minutes, not the ~145 the October figures gave; shard 3 of six ran into the job's 40-minute ceiling. Nothing dropped. */
const SHARDS = 7, SHARD_CAP_MIN = 28, SETUP_MIN = 1.2, DEFAULT_SEC = 120;   // SETUP_MIN: checkout + the Playwright and Chromium install, 55-67 s (1.1 min at most) in the twenty shard jobs of runs 3774, 3784, 3785 and 3787; 1.2 min is the longest seen, rounded up
const EXCLUDE = new Set(["test-atlas-perf.js", "test-card-windows-fixes.js", "test-war-timeline.js", "test-atlas-no-wars.js", "test-ww2-slice.js", "test-atlas-capital-names.js", "test-quotes-verbatim.js", "test-atlas-relief-detail.js"]);   // each has a job of its own (the last six ride in the card-window job, 2026-10-19: the shards had 0.1 minute of room each, and two more suites put the heaviest one over its 28-minute cap)
const MEASURED_FROM = "CI runs 51018974094 and 51034214637 (2026-12-22), the mean of each suite's PASS and FAIL lines on a GitHub runner (one suite varies by 30-70 % from runner to runner)";
const MEASURED = {   // seconds
  "test-a11y": 47, "test-account-page": 17, "test-account-switch": 140, "test-admin-editor": 100, "test-artefacts": 50, "test-artwork-cards": 15,
  "test-atlas-a11y": 14, "test-atlas-admin1-page": 46, "test-atlas-biomes": 32, "test-atlas-capital-stack": 56, "test-atlas-card": 36, "test-atlas-credits": 8,
  "test-atlas-dark-labels": 21, "test-atlas-embed": 148, "test-atlas-fallbacks": 106, "test-atlas-first-globe": 44, "test-atlas-halos": 44, "test-atlas-labels": 261,
  "test-atlas-mark-outline": 41, "test-atlas-neutral": 228, "test-atlas-overlaps": 68, "test-atlas-personal": 73, "test-atlas-phone": 354, "test-atlas-popups": 137,
  "test-atlas-redirects": 103, "test-atlas-relief": 34, "test-atlas-render": 128, "test-atlas-review": 89, "test-atlas-rivers": 356, "test-atlas-scope": 81,
  "test-atlas-search": 31, "test-atlas-session": 308, "test-atlas-stages": 55, "test-atlas-study": 202, "test-atlas-time": 32, "test-atlas-undiscovered": 183,
  "test-atlas-windows": 520, "test-atlas-years": 64, "test-atlas-zoom-layers": 381, "test-avatar": 5, "test-book-figures": 24, "test-book-gloss-rules": 7,
  "test-card-example": 9, "test-card-graphs": 12, "test-card-locator": 70, "test-card-overview": 9, "test-card-page-extras": 55, "test-card-quote": 12,
  "test-card-timeline": 49, "test-card-types": 72, "test-cards": 34, "test-char-network": 29, "test-community": 20, "test-csp": 36,
  "test-daily-quote-gloss": 3, "test-deck-authoring": 22, "test-deck-glossary": 40, "test-deck-lazy": 43, "test-deck-trust": 8, "test-deck-update": 54,
  "test-deck-ux": 24, "test-draw-cards": 16, "test-era": 12, "test-family-explorer": 38, "test-feedback": 16, "test-findit-areas": 25, "test-findit-pick": 314,
  "test-flag-cards": 16, "test-gloss-atlas-window": 68, "test-gloss-image": 51, "test-glossary-page": 10, "test-greece-card-extras": 516, "test-howfar": 19,
  "test-i18n-lang": 13, "test-land-changes": 357, "test-lang-decks": 47, "test-layout": 327, "test-learning": 222, "test-library": 140,
  "test-library-room": 50, "test-library-sort": 24, "test-listen": 24, "test-map-cards": 19, "test-media-source": 54, "test-minigames": 115,
  "test-past-states": 14, "test-pie": 9, "test-polity-names": 26, "test-progress-registers": 22, "test-publish": 190, "test-reset": 9,
  "test-review-decks": 204, "test-revlog": 28, "test-rome-card-extras": 511, "test-sanitize": 0, "test-settings-page": 9, "test-sources": 43,
  "test-speak": 68, "test-spelling": 17, "test-subdecks": 44, "test-tour": 102, "test-truefalse": 18, "test-units": 18,
  "test-video": 100, "test-war-cards": 23, "test-whatlang": 5, "test-whiteboard": 30, "test-whoisthis": 12, "test-why-markers": 0,
  "test-window-fallbacks": 351,
};

function units() {
  const out = [];
  for (const f of fs.readdirSync(DIR).filter((n) => /^test-.*\.js$/.test(n) && !EXCLUDE.has(n)).sort()) {
    if (!/playwright/.test(fs.readFileSync(path.join(DIR, f), "utf8"))) continue;   // the old loop's `grep -l playwright`
    const id = f.replace(/\.js$/, "");
    out.push({ id, file: f, env: {} });
  }
  for (const u of out) { u.sec = MEASURED[u.id]; u.measured = u.sec != null; if (u.sec == null) u.sec = DEFAULT_SEC; }
  return out;
}
// longest first onto the lightest shard (ties: by name), then each shard in name order -- the same on every runner
function plan(us) {
  const shards = Array.from({ length: SHARDS }, () => ({ units: [], sec: 0 }));
  for (const u of us.slice().sort((a, b) => b.sec - a.sec || (a.id < b.id ? -1 : 1))) { const s = shards.reduce((m, x) => (x.sec < m.sec ? x : m), shards[0]); s.units.push(u); s.sec += u.sec; }
  for (const s of shards) s.units.sort((a, b) => (a.id < b.id ? -1 : 1));
  return shards;
}
const min = (s) => (s / 60).toFixed(1);
const args = process.argv.slice(2), mode = args[0], N = Number(args[1]);

if (mode === "--plan" || mode === "--check") {
  const us = units(), sh = plan(us);
  sh.forEach((s, i) => console.log(`shard ${i + 1}: ${s.units.length} units, predicted ${min(s.sec)} min of suites (+ up to ${SETUP_MIN} min setup)\n   ${s.units.map((u) => u.id.replace(/^test-/, "") + (u.measured ? "" : "?")).join(" ")}`));
  const names = new Set(), dup = [], missing = Object.keys(MEASURED).filter((k) => !us.some((u) => u.id === k)), unweighed = us.filter((u) => !u.measured).map((u) => u.id);
  for (const s of sh) for (const u of s.units) { if (names.has(u.id)) dup.push(u.id); names.add(u.id); }
  const all = us.filter((u) => !names.has(u.id)).map((u) => u.id);
  const worst = Math.max.apply(null, sh.map((s) => s.sec)) / 60 + SETUP_MIN;
  const bad = [];
  if (all.length) bad.push("not in any shard: " + all.join(", "));
  if (dup.length) bad.push("in two shards: " + dup.join(", "));
  if (worst > SHARD_CAP_MIN) bad.push(`the heaviest shard is predicted at ${worst.toFixed(1)} min with setup, over the ${SHARD_CAP_MIN}-minute cap`);
  if (unweighed.length) console.log("note: no measured duration yet for " + unweighed.join(", ") + ` (counted as ${DEFAULT_SEC} s; add a row to MEASURED after a CI run)`);
  if (missing.length) console.log("note: MEASURED has rows for suites that no longer exist: " + missing.join(", ") + " (harmless; remove them)");
  console.log(`${us.length} units over ${SHARDS} shards; measured from ${MEASURED_FROM}`);
  if (mode === "--check" && bad.length) { console.error("FAIL " + bad.join(" | ")); process.exit(1); }
  if (mode === "--check") console.log("ok: every Playwright suite is in exactly one shard and the heaviest is predicted at " + worst.toFixed(1) + " min");
} else if (mode === "--list" && N >= 1 && N <= SHARDS) {
  for (const u of plan(units())[N - 1].units) console.log(u.id);
} else if (mode === "--run" && N >= 1 && N <= SHARDS) {
  const us = process.env.FOLIO_SHARD_UNITS ? JSON.parse(process.env.FOLIO_SHARD_UNITS) : plan(units())[N - 1].units;   // FOLIO_SHARD_UNITS: a test hook ([{id,file,env}]; a file is relative to .claude/ or absolute)
  const rows = [], t0 = Date.now();
  for (const u of us) {
    console.log(`::group::${u.id}`);
    const t = Date.now(), r = cp.spawnSync(process.execPath, [path.resolve(DIR, u.file)], { stdio: "inherit", env: Object.assign({}, process.env, u.env) });
    const sec = Math.round((Date.now() - t) / 1000), ok = r.status === 0;
    console.log(`${ok ? "PASS" : "FAIL"} ${u.id} (${sec}s${r.status === null ? ", killed by " + (r.signal || "a signal") : ok ? "" : ", exit " + r.status})`);
    console.log("::endgroup::");
    if (!ok) console.log(`::error title=Playwright suite failed::${u.id} failed (exit ${r.status === null ? r.signal : r.status}), shard ${N} of ${SHARDS}`);
    rows.push({ id: u.id, ok, sec });
  }
  const failed = rows.filter((r) => !r.ok), total = Math.round((Date.now() - t0) / 1000);
  console.log("----\nshard " + N + " of " + SHARDS + ": " + rows.length + " units in " + min(total) + " min (predicted " + min(us.reduce((a, u) => a + (u.sec || 0), 0)) + ")");
  if (process.env.GITHUB_STEP_SUMMARY) {
    const md = [`### Shard ${N} of ${SHARDS}: ${rows.length} units in ${min(total)} min${failed.length ? ", **" + failed.length + " failed**" : ""}`, "", "| unit | result | seconds |", "|---|---|---|"].concat(rows.map((r) => `| ${r.id} | ${r.ok ? "pass" : "**FAIL**"} | ${r.sec} |`));
    try { fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join("\n") + "\n\n"); } catch (e) {}
  }
  if (failed.length) { console.log(`${failed.length} browser suite(s) failed in shard ${N}: ${failed.map((r) => r.id).join(", ")}`); process.exit(1); }
  console.log("all browser suites in shard " + N + " passed");
} else { console.error("usage: ci-shards.js --plan | --check | --list N | --run N   (N = 1.." + SHARDS + ")"); process.exit(2); }
