// test-card-lines.js — the admin editor's "save to the card files" splice (admin/card-lines.js), offline.
//
//   node .claude/test-card-lines.js
//
// Runs against a COPY of data.js + data-extra/ in a temp folder, never GitHub and never the repo's own files.
// It proves what functions/api/admin-save.js relies on:
//   1. the module's field list agrees with card-io.js and app.js;
//   2. every shipped HTML field passes the server sanitizer unchanged (so a save never mangles untouched markup),
//      and the sanitizer still strips what it must;
//   3. a splice through prepareSave, followed by card-io.js loadCards → writeCards, gives NO diff
//      (light edit, heavy edit, a field removed, a field added, a card gaining a data-extra row);
//   4. a stale `base` is a 409 carrying the newer card, an unknown field a 400, an unknown card a 404;
//   5. the Pages Function itself (functions/api/admin-save.js), with GitHub and Supabase MOCKED over the same
//      copy: a non-admin is refused, an admin's save lands as ONE commit touching the two files, a stale base
//      is a 409, and main moving mid-save is retried.
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const L = require("../admin/card-lines.js");

let fail = 0;
const check = (name, ok, extra) => { console.log((ok ? "ok    " : "FAIL  ") + name + (extra ? "  " + extra : "")); if (!ok) fail++; };

// ---- a private copy of the corpus ----------------------------------------------------------------
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "folio-card-lines-"));
fs.copyFileSync(path.join(ROOT, "data.js"), path.join(TMP, "data.js"));
fs.mkdirSync(path.join(TMP, "data-extra"));
for (const f of fs.readdirSync(path.join(ROOT, "data-extra"))) fs.copyFileSync(path.join(ROOT, "data-extra", f), path.join(TMP, "data-extra", f));
process.env.FOLIO_CARD_ROOT = TMP;
const io = require("./card-io.js");
const read = (rel) => fs.readFileSync(path.join(TMP, rel), "utf8");
const write = (rel, s) => fs.writeFileSync(path.join(TMP, rel), s);

/* card-io.js caches nothing, but run the round trip in a child so it sees the files exactly as written. */
function roundTripIsClean() {
  const before = {};
  for (const f of ["data.js"].concat(fs.readdirSync(path.join(TMP, "data-extra")).map((f) => "data-extra/" + f))) before[f] = read(f);
  execFileSync(process.execPath, ["-e", "const io=require(" + JSON.stringify(path.join(__dirname, "card-io.js")) + ");const {cards,tree}=io.loadCards();io.writeCards(cards,tree);"], { cwd: TMP, env: Object.assign({}, process.env, { FOLIO_CARD_ROOT: TMP }) });   // cwd: under `node -e` require is global, so data.js's rejoin block runs and reads ./data-extra — it must be the copy
  const changed = Object.keys(before).filter((f) => read(f) !== before[f]);
  return changed;
}

(async () => {
  // 1) field lists
  check("EXTRA_FIELDS agree with card-io.js", JSON.stringify(L.EXTRA_FIELDS) === JSON.stringify(io.EXTRA_FIELDS));
  const appSrc = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const m = /const CARD_EXTRA_FIELDS = (\[[^\]]*\])/.exec(appSrc);
  check("EXTRA_FIELDS agree with app.js", m && JSON.stringify(JSON.parse(m[1])) === JSON.stringify(L.EXTRA_FIELDS));
  const sf = /const CARD_SAVE_FIELDS = (\[[^\]]*\])/.exec(appSrc);
  check("app.js CARD_SAVE_FIELDS agree with the module's SAVE_FIELDS", sf && JSON.stringify(JSON.parse(sf[1]).sort()) === JSON.stringify(L.SAVE_FIELDS.slice().sort()));
  const { cards } = io.loadCards();
  const unknown = new Set(); cards.forEach((c) => Object.keys(c).forEach((k) => { if (L.KEY_ORDER.indexOf(k) < 0) unknown.add(k); }));
  check("every key a card carries is in KEY_ORDER", !unknown.size, [...unknown].join(", "));

  // 1b) linesOf rebuilds every shipped card's two lines from the whole card (the editor's `base`).
  //     Each file is split into lines ONCE (a per-card search of an 11 MB file would take minutes).
  {
    const real = new Map();
    for (const ln of read("data.js").split("\n")) if (ln.startsWith('{"id":')) { const l = ln.replace(/,$/, ""); real.set(JSON.parse(l).id, { light: l, extra: "" }); }
    for (const f of fs.readdirSync(path.join(TMP, "data-extra"))) for (const ln of read("data-extra/" + f).split("\n")) {
      const mm = /^    ("[^"]+"): \{/.exec(ln); if (!mm) continue;
      const r = real.get(JSON.parse(mm[1])); if (r) r.extra = ln.replace(/,$/, "");
    }
    let bad = 0, first = "";
    for (const c of cards) {
      const r = real.get(c.id), mine = L.linesOf(c);
      if (!r || r.light !== mine.lightLine || r.extra !== mine.extraLine) { bad++; if (!first) first = c.id; }
    }
    check("linesOf reproduces all " + cards.length + " cards' real lines", bad === 0, bad ? bad + " differ, first " + first : "");
  }

  // 2) the sanitizer
  let changedVals = 0, firstBad = "";
  for (const c of cards) {
    const vals = ["question", "answer", "answerDate", "abstract"].map((f) => c[f]).concat(c.sources || [], c.image && c.image.desc ? [c.image.desc] : []);
    for (const v of vals) if (typeof v === "string" && L.sanitizeHTML(v) !== v) { changedVals++; if (!firstBad) firstBad = c.id; }
  }
  check("every shipped HTML field passes the sanitizer unchanged", changedVals === 0, changedVals ? changedVals + " changed, first " + firstBad : "");
  const S = L.sanitizeHTML;
  check("script dropped with its body", S('a<script>alert(1)</script>b') === "ab");
  check("event handler removed", S('<b onclick="x()">t</b>') === "<b>t</b>");
  check("javascript: link removed", S('<a href="javascript:alert(1)">t</a>') === "<a>t</a>");
  check("entity-hidden javascript: link removed", S('<a href="jav&#x61;script:alert(1)">t</a>') === "<a>t</a>");
  check("unknown tag unwrapped", S("<table><tr><td>x</td></tr></table>") === "x");
  check("svg dropped whole", S('<svg><a href="x">y</a></svg>z') === "z");
  check("style keeps only a colour", S('<span style="position:fixed;color:red">t</span>') === '<span style="color:red">t</span>');
  check("unknown class dropped, house class kept", S('<span class="ttip admin-x" data-k="Rome">R</span>') === '<span class="ttip" data-k="Rome">R</span>');
  check("comment removed", S("a<!-- x -->b") === "ab");
  check("text '<' kept, broken tag escaped", S("P < .001") === "P < .001" && S('a <b"') === "a &lt;b\"", JSON.stringify([S("P < .001"), S('a <b"')]));
  check("img with data: src loses it", S('<img src="data:image/png;base64,AA">') === "<img>");

  // 3) splices round-trip through card-io.js with no diff
  const pick = (pre) => cards.find((c) => c.id.startsWith(pre) && c.sources && c.sources.length > 1 && !c.artwork);
  const A = pick("gr-"), B = pick("rm-"), C = pick("eg-");
  let data = read("data.js");
  async function save(c, fields, label) {
    const p = L.prefixOf(c.id), ex = read("data-extra/" + p + ".js"), dt = read("data.js");
    const cur = L.readCard(dt, ex, c.id);
    const base = await L.sha256Hex(cur.baseText);
    const r = await L.prepareSave(dt, ex, { id: c.id, fields, base });
    check(label + ": accepted", r.status === 200 && !r.unchanged, r.error || "");
    if (r.status !== 200 || r.unchanged) return null;
    write("data.js", r.dataText); write("data-extra/" + p + ".js", r.extraText);
    const lines = (s) => s.split("\n");
    const dl = lines(dt), nl = lines(r.dataText);
    const diffLines = dl.length === nl.length ? dl.filter((x, i) => x !== nl[i]).length : -1;
    check(label + ": data.js changes at most the card's one line", diffLines <= 1, "lines changed " + diffLines);
    const changed = roundTripIsClean();
    check(label + ": loadCards/writeCards round trip makes no diff", !changed.length, changed.join(", "));
    return r;
  }
  const r1 = await save(A, { question: A.question + " <i>edited</i>", answerText: A.answerText + " x" }, "light fields");
  if (r1) check("light fields: the card now carries them", r1.card.question.endsWith("<i>edited</i>") && r1.card.abstract === A.abstract);
  await save(A, { abstract: A.abstract + " One more sentence.", sources: A.sources.slice(0, -1) }, "heavy fields");
  await save(B, { image: null, undatable: !B.undatable, timeline: { from: "-100", to: "44" } }, "remove image, toggle undatable, set timeline");
  await save(B, { dateCites: [null, [1]], difficulty: B.difficulty === 5 ? 4 : 5 }, "add dateCites (a key the card did not have)");
  await save(C, { image: { src: "https://upload.wikimedia.org/x.jpg", title: "T", desc: "D <b>bold</b>", credit: "Wikimedia Commons", alt: "A" } }, "replace the picture");
  // a card that has no data-extra row gains one
  {
    const p = L.prefixOf(C.id), ex = read("data-extra/" + p + ".js");
    const X = L.extraLineAt(ex, C.id);
    const lightKeysOnly = L.splitCard(L.readCard(read("data.js"), ex, C.id).card).light;
    const stripped = ex.slice(0, X.start) + ex.slice(X.end + 1);   // drop the row and its newline
    let fixed = stripped.replace(/,\n  \};\n/, "\n  };\n");      // in case it was the last row
    write("data-extra/" + p + ".js", fixed);
    // light line must lose the heavy-derived nothing; the card now has no heavy half at all
    const r = await save(Object.assign({}, lightKeysOnly), { abstract: "A <b>new</b> background." }, "card gains a data-extra row");
    if (r) {
      const ex2 = read("data-extra/" + p + ".js");
      const rowsBefore = [...ex.matchAll(/\n    "([^"]+)": \{/g)].map((m) => m[1]);
      const rowsAfter = [...ex2.matchAll(/\n    "([^"]+)": \{/g)].map((m) => m[1]);
      check("card gains a data-extra row: in its data.js place", JSON.stringify(rowsBefore) === JSON.stringify(rowsAfter));
    }
  }

  // 4) refusals
  {
    const p = L.prefixOf(A.id), ex = read("data-extra/" + p + ".js"), dt = read("data.js");
    const stale = await L.sha256Hex(L.baseString(L.lightLineAt(data, A.id).line, ""));   // the lines as they were before any save
    const r409 = await L.prepareSave(dt, ex, { id: A.id, fields: { question: "Overwrite?" }, base: stale });
    check("stale base → 409 with the newer card", r409.status === 409 && r409.card && /edited/.test(r409.card.question) && typeof r409.base === "string");
    const cur = await L.sha256Hex(L.readCard(dt, ex, A.id).baseText);
    const r400 = await L.prepareSave(dt, ex, { id: A.id, fields: { tags: ["x"] }, base: cur });
    check("unknown field → 400", r400.status === 400 && /unknown field: tags/.test(r400.error));
    const rEmpty = await L.prepareSave(dt, ex, { id: A.id, fields: { answer: "<b></b>" }, base: cur });
    check("empty answer → 400", rEmpty.status === 400);
    const rAge = await L.prepareSave(dt, ex, { id: A.id, fields: { abstract: "About 625 kya." }, base: cur });
    check("direct saves refuse abbreviated ages and supply the full date", rAge.status === 400 && rAge.error.includes("625.000 years ago"));
    const rImg = await L.prepareSave(dt, ex, { id: A.id, fields: { image: { src: "https://x.org/a.jpg", title: "t" } }, base: cur });
    check("uncredited picture → 400", rImg.status === 400 && /uncredited/.test(rImg.error));
    const r404 = await L.prepareSave(dt, ex, { id: "zz-999", fields: {}, base: "" });
    check("unknown card → 404", r404.status === 404);
    const rSame = await L.prepareSave(dt, ex, { id: A.id, fields: { answer: L.readCard(dt, ex, A.id).card.answer }, base: cur });
    check("no change → 200 unchanged (nothing to commit)", rSame.status === 200 && rSame.unchanged === true);
    const rXss = await L.prepareSave(dt, ex, { id: A.id, fields: { abstract: 'Hi<img src=x onerror="alert(1)">' }, base: cur });
    check("a handler in a field is stripped, and said so", rXss.status === 200 && rXss.card.abstract === 'Hi<img src="x">' && rXss.notes.length > 0, rXss.card && rXss.card.abstract);
  }

  // 5) the handler, end to end, against mocks
  {
    const m2 = /const SUPA_URL = "([^"]+)";\s*const SUPA_KEY = "([^"]+)";/.exec(appSrc);
    const fnSrc = fs.readFileSync(path.join(ROOT, "functions/api/admin-save.js"), "utf8");
    check("the function's Supabase URL and key match app.js", m2 && fnSrc.includes('"' + m2[1] + '"') && fnSrc.includes('"' + m2[2] + '"'));
    const mod = await import(path.join(ROOT, "functions/api/admin-save.js"));
    // a tiny git: blobs and trees by sha, one ref
    const objs = new Map(); let n = 0;
    const put = (o) => { const sha = (++n).toString(16).padStart(40, "0"); objs.set(sha, o); return sha; };
    const files = { "data.js": read("data.js") };
    for (const f of fs.readdirSync(path.join(TMP, "data-extra"))) files["data-extra/" + f] = read("data-extra/" + f);
    const dirTree = put({ tree: Object.keys(files).filter((f) => f.startsWith("data-extra/")).map((f) => ({ path: f.slice(11), type: "blob", sha: put({ blob: files[f] }) })) });
    const rootTree = put({ tree: [{ path: "data.js", type: "blob", sha: put({ blob: files["data.js"] }) }, { path: "data-extra", type: "tree", sha: dirTree }] });
    let main = put({ commit: { tree: { sha: rootTree } }, parents: [] });
    const commits = []; let moveFailsOnce = false; let role = "admin";
    const flat = (treeSha, pre) => { const out = {}; for (const e of objs.get(treeSha).tree) { if (e.type === "tree") Object.assign(out, flat(e.sha, pre + e.path + "/")); else out[pre + e.path] = e.sha; } return out; };
    const reply = (status, body, raw) => new Response(raw != null ? raw : JSON.stringify(body), { status });
    global.fetch = async (url, opt) => {
      opt = opt || {}; const u = new URL(url); const body = opt.body ? JSON.parse(opt.body) : null; const p = u.pathname;
      if (u.host.endsWith("supabase.co")) {
        if ((opt.headers.Authorization || "") !== "Bearer good") return reply(401, { msg: "bad jwt" });
        if (p === "/auth/v1/user") return reply(200, { id: "u1" });
        if (p === "/rest/v1/profiles") return reply(200, [{ role, username: "root" }]);
      }
      if (u.host === "api.github.com") {
        if (opt.headers.Authorization !== "Bearer gh-test") return reply(401, { message: "Bad credentials" });
        const r = p.replace(/^\/repos\/pokfus\/folio/, "");
        let mm;
        if (r === "/git/ref/heads/main") return reply(200, { object: { sha: main } });
        if ((mm = /^\/git\/commits\/(\w+)$/.exec(r))) return reply(200, objs.get(mm[1]).commit);
        if ((mm = /^\/git\/trees\/(\w+)$/.exec(r)) && !body) return reply(200, objs.get(mm[1]));
        if ((mm = /^\/git\/blobs\/(\w+)$/.exec(r))) return reply(200, null, objs.get(mm[1]).blob);
        if (r === "/git/blobs") return reply(201, { sha: put({ blob: body.content }) });
        if (r === "/git/trees") {
          const all = flat(body.base_tree, "");
          for (const e of body.tree) all[e.path] = e.sha;
          const dir = put({ tree: Object.keys(all).filter((f) => f.startsWith("data-extra/")).map((f) => ({ path: f.slice(11), type: "blob", sha: all[f] })) });
          return reply(201, { sha: put({ tree: [{ path: "data.js", type: "blob", sha: all["data.js"] }, { path: "data-extra", type: "tree", sha: dir }], changed: body.tree.map((e) => e.path) }) });
        }
        if (r === "/git/commits") { const sha = put({ commit: { tree: { sha: body.tree } }, message: body.message, parents: body.parents }); return reply(201, { sha }); }
        if (r === "/git/refs/heads/main") {
          if (moveFailsOnce) { moveFailsOnce = false; return reply(422, { message: "Update is not a fast forward" }); }
          if (body.force || objs.get(body.sha).parents[0] !== main) return reply(422, { message: "not a fast forward" });
          main = body.sha; commits.push(body.sha); return reply(200, {});
        }
      }
      return reply(404, { message: "mock: " + url });
    };
    const env = { GITHUB_TOKEN: "gh-test" };
    const call = async (bodyObj, token) => {
      const req = new Request("https://folio.study/api/admin-save", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + (token || "good"), Origin: "https://folio.study" }, body: JSON.stringify(bodyObj) });
      const res = await mod.onRequest({ request: req, env });
      return { status: res.status, body: await res.json() };
    };
    const D = cards.find((c) => c.id.startsWith("us-") && c.sources && c.sources.length);
    const p = L.prefixOf(D.id);
    const base0 = await L.sha256Hex(L.readCard(files["data.js"], files["data-extra/" + p + ".js"], D.id).baseText);
    check("GET is refused", (await mod.onRequest({ request: new Request("https://folio.study/api/admin-save"), env })).status === 405);
    check("a bad token is refused", (await call({ id: D.id, fields: {}, base: base0 }, "nope")).status === 401);
    role = "user";
    check("a signed-in non-admin is refused", (await call({ id: D.id, fields: { answer: "x" }, base: base0 })).status === 403);
    role = "admin";
    moveFailsOnce = true;   // main "moves" once mid-save: the handler must redo it, not force
    const ok = await call({ id: D.id, fields: { abstract: D.abstract + " Saved by the function.", answerText: D.answerText }, base: base0 });
    check("an admin's save commits", ok.status === 200 && ok.body.ok && commits.length === 1, JSON.stringify(ok.body).slice(0, 200));
    if (commits.length) {
      const c = objs.get(commits[0]);
      check("one commit, message 'Admin edit: <id>', parent = the old main", /^Admin edit: [a-z0-9]+-\d+\n/.test(c.message) && c.message.startsWith("Admin edit: " + D.id));
      const changedPaths = objs.get(c.commit.tree.sha).changed;
      check("the commit touches only the card's data-extra file (abstract is heavy)", JSON.stringify(changedPaths) === JSON.stringify(["data-extra/" + p + ".js"]), JSON.stringify(changedPaths));
      const t = flat(c.commit.tree.sha, "");
      const newExtra = objs.get(t["data-extra/" + p + ".js"]).blob;
      check("the committed file carries the edit", L.readCard(objs.get(t["data.js"]).blob, newExtra, D.id).card.abstract.endsWith("Saved by the function."));
      check("the response's base is the new lines' hash", ok.body.base === await L.sha256Hex(L.readCard(objs.get(t["data.js"]).blob, newExtra, D.id).baseText));
    }
    const stale = await call({ id: D.id, fields: { answer: "Overwrite" }, base: base0 });
    check("a stale base is a 409 with the card on main", stale.status === 409 && stale.body.card && /Saved by the function\.$/.test(stale.body.card.abstract));
    const bad = await call({ id: D.id, fields: { tags: [] }, base: ok.body.base });
    check("an unknown field is a 400", bad.status === 400 && /unknown field/.test(bad.body.error));
    check("no commit was made for the refusals", commits.length === 1);
    const cross = await mod.onRequest({ request: new Request("https://folio.study/api/admin-save", { method: "POST", headers: { Origin: "https://evil.example", Authorization: "Bearer good" }, body: "{}" }), env });
    check("a cross-origin POST is refused", cross.status === 403);
  }

  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(fail ? "\n" + fail + " FAILED" : "\nall passed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
