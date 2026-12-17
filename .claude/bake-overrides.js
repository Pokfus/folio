#!/usr/bin/env node
/* ============================================================================
   bake-overrides.js — bake the LIVE overlay's card field edits into the card files (Dec 2026).

     node .claude/bake-overrides.js            fetch content_overrides id=1 (public read), bake, write
     node .claude/bake-overrides.js --dry      print what would be baked, write nothing
     node .claude/bake-overrides.js --file row.json   use a saved row ({ data } or the bare overlay) instead
     node .claude/bake-overrides.js --overlay-wins     bake every delta, even over a later change in git

   WHY. Until Dec 2026 an admin's card edit was a delta in ADMIN_EDITS published to every reader through the
   Supabase row content_overrides (id=1) and applied over data.js at boot; the files never changed. The
   editor's Save button now commits card edits into the files (functions/api/admin-save.js), and card
   deltas are no longer published or adopted (app.js CARD_FILE_KINDS). This script is the one-off catch-up:
   it writes every card delta the row still holds into data.js / data-extra/ through card-io.js, with the
   SAME field rules and sanitizer the Save button's function uses (admin/card-lines.js applyFields).

   WHAT IT BAKES: `cards` (field edits on shipped cards) and `cardTimeline` (→ card.timeline) — THREE-WAY, which
   is the whole point of the change. What readers saw live IS the delta, but the overlay also HID every later
   change git made to the same field (the drift this replaces). So for each field that differs, the script reads
   the card as git held it when the admin last edited it (`meta[id].modified`, the commit before that moment):
     · git has not touched that field since → the delta is the newest word: BAKED;
     · git changed that field after the edit as well → the two are merged WORD BY WORD against the version the
       admin edited (merge3, `git merge-file`): a later sweep elsewhere in the text and the admin's correction
       both survive;
     · they changed the same words → a later, deliberate change the overlay was hiding: the FILES ARE
       KEPT and the field is listed, with the commit, for a human to compare (the admin's text is still in the
       editing device's overlay, where it shows as an unsaved edit to Save or Revert). --overlay-wins bakes it anyway.
   WHAT IT DOES NOT: created / deleted cards, deck moves (tree, membership), the glossary, quotes, game pools,
   artefacts, glossOff, chrono, colours, meta — phase 2's kinds, still applied from the row. It lists any of
   them the row carries.

   After deploying: remove `cards` and `cardTimeline` from the row (docs/admin-editor.md "Save to the card
   files" gives the SQL). Network: the Supabase host only; NODE_USE_ENV_PROXY=1 behind the proxy.
   ============================================================================ */
"use strict";
const fs = require("fs");
const path = require("path");
const io = require("./card-io.js");
const L = require("../admin/card-lines.js");

const SUPA_URL = "https://qnrnjjcjeggzndgxtyqx.supabase.co";
const SUPA_KEY = "sb_publishable_ew3iNcUTazB89PqZG32GWw_ayFyAc4q";
const args = process.argv.slice(2);
const DRY = args.includes("--dry");
const fileArg = args.includes("--file") ? args[args.indexOf("--file") + 1] : null;
const OVERLAY_WINS = args.includes("--overlay-wins");
const { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const git = (a, big) => execFileSync("git", a, { cwd: ROOT, maxBuffer: big ? 1 << 30 : 1 << 24 }).toString();

/* The card as git held it just before `ms`: { card, commit, subject } — the two lines read out of that commit. */
const _blob = new Map();
function cardAt(id, ms) {
  const p = L.prefixOf(id);
  const commit = git(["rev-list", "-1", "--first-parent", "--before=" + new Date(ms).toISOString(), "HEAD", "--", "data.js", "data-extra/" + p + ".js"]).trim();
  if (!commit) return null;   // never `git show :file` — with no commit that reads the INDEX, i.e. today's file
  const read = (f) => { const k = commit + ":" + f; if (!_blob.has(k)) { try { _blob.set(k, git(["show", k], true)); } catch (e) { _blob.set(k, ""); } } return _blob.get(k); };
  const r = L.readCard(read("data.js"), read("data-extra/" + p + ".js"), id);
  return r ? { card: r.card, commit } : null;
}
/* A THREE-WAY MERGE OF ONE TEXT FIELD, word by word: `git merge-file` over the three versions written one
   token per line (a word, a run of spaces, or a whole tag), so the admin's edit and a later git change to other
   words of the same field both survive. Returns the merged text, or null when they touched the same words. */
const os = require("os");
function merge3(base, ours, theirs) {
  const tok = (s) => String(s).match(/<[^>]*>|\s+|[^\s<]+|</g) || [];
  const enc = (s) => tok(s).map((t) => JSON.stringify(t)).join("\n") + "\n";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bake-merge-"));
  const f = (n, s) => { const q = path.join(dir, n); fs.writeFileSync(q, enc(s)); return q; };
  const a = f("ours", ours), b = f("base", base), c = f("theirs", theirs);
  let out = null;
  try { out = execFileSync("git", ["merge-file", "-p", a, b, c], { maxBuffer: 1 << 26 }).toString(); }
  catch (e) { out = null; }   // exit status > 0: conflicts
  fs.rmSync(dir, { recursive: true, force: true });
  return out === null ? null : out.split("\n").filter(Boolean).map((l) => JSON.parse(l)).join("");
}
/* The newest commit after `ms` that changed field f of card id (for the report). */
function laterCommit(id, ms) {
  const p = L.prefixOf(id);
  return git(["log", "-1", "--first-parent", "--since=" + new Date(ms).toISOString(), "--format=%h %cs %s", "--", "data.js", "data-extra/" + p + ".js"]).trim();
}

const short = (v) => { const s = v === undefined ? "(none)" : typeof v === "string" ? v : JSON.stringify(v); return s.length > 90 ? s.slice(0, 87) + "…" : s; };

async function readRow() {
  if (fileArg) {
    const j = JSON.parse(fs.readFileSync(fileArg, "utf8"));
    const r = Array.isArray(j) ? j[0] : j;
    return r && r.data ? r : { data: r, updated_at: "(file)" };
  }
  const res = await fetch(SUPA_URL + "/rest/v1/content_overrides?id=eq.1&select=data,updated_at", { headers: { apikey: SUPA_KEY } });
  if (!res.ok) throw new Error("content_overrides answered " + res.status);
  const rows = await res.json();
  if (!rows.length) throw new Error("content_overrides has no row id=1");
  return rows[0];
}

(async () => {
  const row = await readRow();
  const o = row.data || {};
  console.log("content_overrides id=1, updated " + row.updated_at);
  const { cards, tree } = io.loadCards();
  const byId = new Map(cards.map((c, i) => [c.id, i]));

  const deltas = {};
  for (const [id, d] of Object.entries(o.cards || {})) deltas[id] = Object.assign({}, d);
  for (const [id, t] of Object.entries(o.cardTimeline || {})) (deltas[id] = deltas[id] || {}).timeline = t;

  let baked = 0, fieldsBaked = 0, same = 0, differed = 0;
  const skipped = [], kept = [], merged = [];
  const meta = o.meta || {};
  for (const id of Object.keys(deltas).sort()) {
    if (!byId.has(id)) { skipped.push(id + ": not in data.js (a created or retired card — not baked)"); continue; }
    const d = deltas[id], fields = {}, local = [];
    for (const k of Object.keys(d)) (L.SAVE_FIELDS.includes(k) ? (fields[k] = d[k]) : local.push(k));
    if (local.length) skipped.push(id + ": field(s) " + local.join(", ") + " are not card-file fields — not baked");
    const cur = cards[byId.get(id)];
    /* three-way: a field git changed after the admin's edit keeps the files (see the header) */
    const when = (meta[id] && meta[id].modified) || 0;
    if (!OVERLAY_WINS) {
      const probe = L.applyFields(cur, fields);
      const differs = Object.keys(fields).filter((f) => JSON.stringify(cur[f]) !== JSON.stringify(probe.card[f]));
      if (differs.length) {
        const then = when ? cardAt(id, when) : null;
        for (const f of differs) {
          if (!then) { kept.push(id + " " + f + ": " + (when ? "git history does not reach the edit time (a shallow clone? git fetch --shallow-since=" + new Date(when - 864e5).toISOString().slice(0, 10) + " origin main)" : "no edit time in the row's meta") + " — kept the files (--overlay-wins bakes it)"); delete fields[f]; continue; }
          if (JSON.stringify(then.card[f]) === JSON.stringify(cur[f])) continue;   // git left it alone: the delta is the newest word
          /* git changed the field too: merge the two changes word by word against the version the admin edited */
          const m = typeof fields[f] === "string" && typeof cur[f] === "string" && typeof then.card[f] === "string" ? merge3(then.card[f], fields[f], cur[f]) : null;
          if (m !== null) { fields[f] = m; merged.push(id + " " + f); continue; }
          kept.push(id + " " + f + ": changed in git after the overlay edit of " + new Date(when).toISOString().slice(0, 16) + "Z, in the same words — kept the files (" + laterCommit(id, when).slice(0, 90) + ")");
          delete fields[f];
        }
      }
    }
    const r = L.applyFields(cur, fields);
    if (r.errors.length) { skipped.push(id + ": refused — " + r.errors.join("; ")); continue; }
    const lines = [];
    for (const f of Object.keys(fields)) {
      const before = cur[f], after = r.card[f];
      if (JSON.stringify(before) === JSON.stringify(after)) { same++; lines.push("    " + f + ": already in the files"); continue; }
      differed++; fieldsBaked++;
      lines.push("    " + f + ": " + short(before) + "\n      → " + short(after));
    }
    if (r.notes.length) lines.push("    sanitizer removed: " + r.notes.join(", "));
    if (r.changed.length) { cards[byId.get(id)] = r.card; baked++; }
    console.log((r.changed.length ? "baked " : "same  ") + id + "\n" + lines.join("\n"));
  }

  const phase2 = ["created", "deleted", "membership", "glossary", "glossaryDates", "glossaryTitles", "glossaryAliases", "glossaryTags", "glossaryImages",
    "glossaryVideos", "glossarySources", "glossaryDeleted", "glossaryI18n", "quotes", "whosaid", "whosaidOff", "truefalse", "games", "artefacts", "bookIntros",
    "glossOff", "chrono", "cardColor", "glossColor"]
    .filter((k) => o[k] && typeof o[k] === "object" && Object.keys(o[k]).length).map((k) => k + " (" + Object.keys(o[k]).length + ")");
  const T = o.tree || {};
  const treeKinds = Object.keys(T).filter((k) => T[k] && Object.keys(T[k]).length).map((k) => "tree." + k + " (" + Object.keys(T[k]).length + ")");
  if (o.mission) phase2.push("mission");

  console.log("\n" + baked + " card(s) changed in the files: " + fieldsBaked + " field(s) written, " + same + " already there.");
  if (merged.length) console.log("Merged word by word with a later git change to the same field (" + merged.length + "): " + merged.join(", "));
  if (kept.length) console.log("Kept the files — git changed these after the admin's edit (compare by hand; --overlay-wins bakes them):\n  " + kept.join("\n  "));
  if (skipped.length) console.log("Not baked:\n  " + skipped.join("\n  "));
  console.log("Left in the row for the old overlay path (phase 2): " + (phase2.concat(treeKinds).join(", ") || "nothing"));
  if (DRY) { console.log("--dry: nothing written."); return; }
  if (baked) { io.writeCards(cards, tree); console.log("Wrote data.js and data-extra/ through card-io.js."); }
})().catch((e) => { console.error("bake-overrides: " + (e.message || e)); process.exit(1); });
