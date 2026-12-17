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
//   4. a stale `base` is a 409 carrying the newer card, an unknown field a 400, an unknown card a 404.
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
  const { cards } = io.loadCards();
  const unknown = new Set(); cards.forEach((c) => Object.keys(c).forEach((k) => { if (L.KEY_ORDER.indexOf(k) < 0) unknown.add(k); }));
  check("every key a card carries is in KEY_ORDER", !unknown.size, [...unknown].join(", "));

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
    const rImg = await L.prepareSave(dt, ex, { id: A.id, fields: { image: { src: "https://x.org/a.jpg", title: "t" } }, base: cur });
    check("uncredited picture → 400", rImg.status === 400 && /uncredited/.test(rImg.error));
    const r404 = await L.prepareSave(dt, ex, { id: "zz-999", fields: {}, base: "" });
    check("unknown card → 404", r404.status === 404);
    const rSame = await L.prepareSave(dt, ex, { id: A.id, fields: { answer: L.readCard(dt, ex, A.id).card.answer }, base: cur });
    check("no change → 200 unchanged (nothing to commit)", rSame.status === 200 && rSame.unchanged === true);
    const rXss = await L.prepareSave(dt, ex, { id: A.id, fields: { abstract: 'Hi<img src=x onerror="alert(1)">' }, base: cur });
    check("a handler in a field is stripped, and said so", rXss.status === 200 && rXss.card.abstract === 'Hi<img src="x">' && rXss.notes.length > 0, rXss.card && rXss.card.abstract);
  }

  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(fail ? "\n" + fail + " FAILED" : "\nall passed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
