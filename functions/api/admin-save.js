/* ============================================================================
   POST /api/admin-save — the admin editor's "save to the card files" (Dec 2026).

   A Cloudflare Pages Function. It commits ONE card edit straight into data.js and
   data-extra/<collection>.js on main, so the card an admin sees is the card in the repo: no
   override layer for card fields any more (docs/admin-editor.md "Save to the card files").

     request   POST { id, fields, base }   Authorization: Bearer <the admin's Supabase access token>
     200       { ok, commit, card, base, changed, notes }   committed (or { ok, unchanged } — nothing to do)
     409       { error: "conflict", card, base }             the card on main is not the one the editor opened
     400/401/403/404/405/413/502  { error }

   The steps, in order:
     1. the caller is a Folio admin: Supabase /auth/v1/user answers for the token, and that user's
        profiles.role is "admin" (read with the caller's own token, under the same RLS the site uses);
     2. main's data.js and data-extra/<prefix>.js are read through the git DATA API (ref → commit → trees
        → blobs), because the files are megabytes and the contents API stops at 1 MB;
     3. admin/card-lines.js prepareSave: the card's two lines must hash to `base` (else 409, with the newer
        card), the fields are checked and sanitized (unknown field → 400), and the two lines are spliced in
        exactly card-io.js writeCards' format;
     4. both files go into ONE commit on main, "Admin edit: <id>", and the ref moves only by fast-forward —
        if main moved meanwhile the whole thing is redone against the new main (three tries).

   Secrets: GITHUB_TOKEN — a fine-grained token for this one repository, Contents read/write — set as an
   ENCRYPTED variable in the Pages project; it never leaves this function. Optional plain variables:
   GITHUB_REPO (default pokfus/folio), GITHUB_BRANCH (default main).

   Plain JS, no npm package: the only import is the repo's own admin/card-lines.js, bundled by Pages at
   deploy. This folder is never published as static files (.cloudflare/build.sh leaves `functions/` out of
   dist/; docs/deploy.md).
   ============================================================================ */
import CardLines from "../../admin/card-lines.js";

/* The Supabase project and its PUBLIC (publishable) key — the same two constants as app.js's SUPA_URL /
   SUPA_KEY (test-card-lines.js compares them). Neither is a secret: every page load sends both. */
const SUPA_URL = "https://qnrnjjcjeggzndgxtyqx.supabase.co";
const SUPA_KEY = "sb_publishable_ew3iNcUTazB89PqZG32GWw_ayFyAc4q";
const MAX_BODY = 512 * 1024;

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }

/* ---- who is asking ---------------------------------------------------------------------------- */
async function requireAdmin(token) {
  const h = { apikey: SUPA_KEY, Authorization: "Bearer " + token };
  const u = await fetch(SUPA_URL + "/auth/v1/user", { headers: h });
  if (u.status === 401 || u.status === 403) throw new HttpError(401, "Your sign-in has expired — sign in again.");
  if (!u.ok) throw new HttpError(502, "Could not check your sign-in (Supabase answered " + u.status + ").");
  const user = await u.json();
  if (!user || !user.id) throw new HttpError(401, "Not signed in.");
  const p = await fetch(SUPA_URL + "/rest/v1/profiles?id=eq." + encodeURIComponent(user.id) + "&select=role,username", { headers: h });
  if (!p.ok) throw new HttpError(502, "Could not read your profile (Supabase answered " + p.status + ").");
  const rows = await p.json();
  const prof = Array.isArray(rows) ? rows[0] : null;
  if (!prof || prof.role !== "admin") throw new HttpError(403, "Only a Folio admin can save cards.");
  return { id: user.id, username: prof.username || "" };
}

/* ---- GitHub, through the git data API ---------------------------------------------------------- */
function gh(env) {
  const repo = env.GITHUB_REPO || "pokfus/folio";
  const base = "https://api.github.com/repos/" + repo;
  const headers = {
    Authorization: "Bearer " + env.GITHUB_TOKEN,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "folio-admin-save",
  };
  async function call(method, path, body, accept) {
    const r = await fetch(base + path, {
      method,
      headers: Object.assign({ Accept: accept || "application/vnd.github+json" }, headers, body ? { "Content-Type": "application/json" } : {}),
      body: body ? JSON.stringify(body) : undefined,
    });
    return r;
  }
  async function ok(method, path, body, accept) {
    const r = await call(method, path, body, accept);
    if (!r.ok) {
      let msg = ""; try { msg = (await r.json()).message || ""; } catch (e) {}
      const err = new HttpError(502, "GitHub refused " + method + " " + path.replace(/\/[0-9a-f]{40}/, "/…") + " (" + r.status + (msg ? ": " + msg : "") + ").");
      err.gh = r.status;
      throw err;
    }
    return r;
  }
  return {
    async head(branch) { return (await (await ok("GET", "/git/ref/heads/" + branch)).json()).object.sha; },
    async commit(sha) { return (await ok("GET", "/git/commits/" + sha)).json(); },
    async tree(sha) { return (await ok("GET", "/git/trees/" + sha)).json(); },
    async blobText(sha) { return (await ok("GET", "/git/blobs/" + sha, null, "application/vnd.github.raw")).text(); },
    async newBlob(text) { return (await (await ok("POST", "/git/blobs", { content: text, encoding: "utf-8" })).json()).sha; },
    async newTree(baseTree, entries) { return (await (await ok("POST", "/git/trees", { base_tree: baseTree, tree: entries })).json()).sha; },
    async newCommit(message, tree, parent) { return (await (await ok("POST", "/git/commits", { message, tree, parents: [parent] })).json()).sha; },
    /* Fast-forward only. false when main moved since we read it (GitHub answers 422), so the caller redoes the save. */
    async moveRef(branch, sha) {
      const r = await call("PATCH", "/git/refs/heads/" + branch, { sha, force: false });
      if (r.ok) return true;
      if (r.status === 422 || r.status === 409) return false;
      let msg = ""; try { msg = (await r.json()).message || ""; } catch (e) {}
      throw new HttpError(502, "GitHub refused to move " + branch + " (" + r.status + (msg ? ": " + msg : "") + ").");
    },
  };
}

const entry = (tree, name, type) => (tree.tree || []).find((e) => e.path === name && e.type === type);

async function saveOnce(G, branch, req, who) {
  const head = await G.head(branch);
  const commit = await G.commit(head);
  const root = await G.tree(commit.tree.sha);
  const prefix = CardLines.prefixOf(req.id);
  const dataE = entry(root, "data.js", "blob"), dirE = entry(root, "data-extra", "tree");
  if (!dataE || !dirE) throw new HttpError(502, "data.js or data-extra/ is missing on " + branch + ".");
  const extraE = entry(await G.tree(dirE.sha), prefix + ".js", "blob");
  const [dataText, extraText] = await Promise.all([G.blobText(dataE.sha), extraE ? G.blobText(extraE.sha) : Promise.resolve("")]);

  const r = await CardLines.prepareSave(dataText, extraText, req);
  if (r.status !== 200) return r;
  if (r.unchanged) return { status: 200, body: { ok: true, unchanged: true, card: r.card, base: r.base } };

  const entries = [];
  if (r.dataText !== dataText) entries.push({ path: "data.js", mode: "100644", type: "blob", sha: await G.newBlob(r.dataText) });
  if (r.extraText !== extraText) entries.push({ path: "data-extra/" + prefix + ".js", mode: "100644", type: "blob", sha: await G.newBlob(r.extraText) });
  const tree = await G.newTree(commit.tree.sha, entries);
  const message = "Admin edit: " + req.id + "\n\nSaved from the admin editor" + (who.username ? " by " + who.username : "") +
    ". Fields: " + r.changed.join(", ") + ".";
  const sha = await G.newCommit(message, tree, head);
  if (!(await G.moveRef(branch, sha))) return { retry: true };
  return { status: 200, body: { ok: true, commit: sha, card: r.card, base: r.base, changed: r.changed, notes: r.notes } };
}

/* One handler for every method (a POST-only handler beside a catch-all would leave their order to the router). */
export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") return json(405, { error: "POST only." });
  try {
    /* Same-origin only: the editor is the one caller. A cross-site page cannot read the token anyway; this
       just refuses the request before any work. */
    const origin = request.headers.get("Origin");
    if (origin && origin !== new URL(request.url).origin) throw new HttpError(403, "Cross-origin saves are refused.");
    if (!env.GITHUB_TOKEN) throw new HttpError(500, "Saving is not set up: the GITHUB_TOKEN secret is missing (docs/admin-editor.md, owner setup).");
    const auth = request.headers.get("Authorization") || "";
    const token = /^Bearer\s+(.+)$/i.exec(auth);
    if (!token) throw new HttpError(401, "Sign in as an admin to save.");

    const len = +(request.headers.get("Content-Length") || 0);
    if (len > MAX_BODY) throw new HttpError(413, "That edit is too large to save in one go.");
    const raw = await request.text();
    if (raw.length > MAX_BODY) throw new HttpError(413, "That edit is too large to save in one go.");
    let req;
    try { req = JSON.parse(raw); } catch (e) { throw new HttpError(400, "The request is not JSON."); }
    if (!req || typeof req !== "object" || typeof req.id !== "string" || typeof req.base !== "string" || !req.fields || typeof req.fields !== "object")
      throw new HttpError(400, "Expected { id, fields, base }.");

    const who = await requireAdmin(token[1]);
    const G = gh(env), branch = env.GITHUB_BRANCH || "main";
    for (let attempt = 0; attempt < 3; attempt++) {
      const r = await saveOnce(G, branch, { id: req.id, fields: req.fields, base: req.base }, who);
      if (r.retry) continue;
      if (r.status === 409) return json(409, { error: "conflict", card: r.card, base: r.base });
      if (r.status !== 200) return json(r.status, { error: r.error });
      return json(200, r.body);
    }
    return json(503, { error: "main kept moving while saving — try again in a moment." });
  } catch (e) {
    return json(e instanceof HttpError ? e.status : 500, { error: e instanceof HttpError ? e.message : "Save failed: " + String((e && e.message) || e) });
  }
}
