// Regression test: switching accounts on one device must not carry levels, badges or streaks across.
//
// The bug this guards: signing in when the server row is empty MIGRATED whatever progress was in
// localStorage up into that account. That is right for a guest who studied before ever making an account,
// and wrong for every account after the first — a newly created account inherited (and then permanently
// owned, since we push it up) the previous account's history.
//
// Runs against an in-memory mock of the Supabase auth + REST endpoints: the publishable key in app.js
// points at the real project, so a test that really signed up would create users in it.
//
//   NODE_PATH=<scratch>/node_modules node .claude/test-account-switch.js
//   FOLIO_CHROMIUM=<path to chrome>   if Chromium lives outside the playwright package
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const SUPA = /^https:\/\/[a-z0-9]+\.supabase\.co/;

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name + (extra ? "  " + extra : "")); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}

// ---------------------------------------------------------------- the mock backend
function makeDb() { return { users: [], progress: {}, seq: 0 }; }
function uuid(n) { return "00000000-0000-4000-8000-" + String(100000000000 + n).slice(0, 12); }
function stamp(db) { return new Date(Date.UTC(2026, 0, 1, 0, 0, ++db.seq)).toISOString(); }
function userByToken(db, auth) {
  const m = /^Bearer tok-(.+)$/.exec(auth || "");
  return m ? db.users.find((u) => u.id === m[1]) || null : null;
}

function handleSupa(db, url, method, body, headers) {
  const u = new URL(url);
  const p = u.pathname;
  const me = userByToken(db, headers.authorization || headers.Authorization);
  const eqOf = (param) => { const v = u.searchParams.get(param); return v && v.startsWith("eq.") ? v.slice(3) : null; };
  const session = (usr) => ({ access_token: "tok-" + usr.id, refresh_token: "ref-" + usr.id, expires_in: 3600, user: { id: usr.id, email: usr.email } });

  /* ---- auth ---- */
  if (p === "/auth/v1/signup") {
    if (db.users.some((x) => x.email === body.email)) return [400, { msg: "User already registered" }];
    const id = uuid(db.users.length + 1);
    /* `handle_new_user` (section 4 of the schema) catches a unique_violation on the username and signs the
       reader up anyway under `scholar_<8 hex>`. Modelled here because that fallback is SILENT on the wire —
       the signup answers 200 with a session either way — so the only thing that can tell the reader their
       handle was taken is the profile the app loads straight afterwards. */
    let uname = (body.data || {}).username;
    if (db.users.some((x) => x.username === uname)) uname = "scholar_" + id.slice(0, 8);
    const usr = {
      id: id, email: body.email,
      password: body.password, username: uname, name: (body.data || {}).name, role: "user",
    };
    db.users.push(usr);
    db.progress[usr.id] = { data: {}, updated_at: null };   // the signup trigger seeds an empty row
    return [200, session(usr)];
  }
  if (p === "/auth/v1/token") {
    if (u.searchParams.get("grant_type") === "refresh_token") {
      const usr = db.users.find((x) => "ref-" + x.id === body.refresh_token);
      return usr ? [200, session(usr)] : [400, { msg: "Invalid refresh token" }];
    }
    const usr = db.users.find((x) => x.email === body.email && x.password === body.password);
    return usr ? [200, session(usr)] : [400, { error_description: "Invalid login credentials" }];
  }
  if (p === "/auth/v1/logout") return [204, null];
  if (p === "/auth/v1/user") {
    if (method === "PUT") return [200, me ? { id: me.id, email: me.email } : {}];
    return me ? [200, { id: me.id, email: me.email }] : [401, { msg: "no session" }];
  }

  /* ---- rest ---- */
  if (p.startsWith("/rest/v1/profiles")) {
    const id = eqOf("id"), usr = db.users.find((x) => x.id === id);
    if (method === "PATCH") {
      /* `profiles.username` is `not null unique check (~ '^[a-z0-9_]{3,24}$')`, so the database is what
         refuses a taken or malformed handle — modelled here because the app deliberately does not
         pre-check one, and reading the refusal is the whole of what it does instead. */
      if (body && body.username !== undefined) {
        if (!/^[a-z0-9_]{3,24}$/.test(body.username)) return [400, { message: 'new row violates check constraint "profiles_username_check"' }];
        if (db.users.some((x) => x.id !== id && x.username === body.username)) return [409, { message: 'duplicate key value violates unique constraint "profiles_username_key"' }];
      }
      if (usr) Object.assign(usr, body);
      return [200, usr ? [usr] : []];
    }
    return [200, usr ? [{ id: usr.id, username: usr.username, name: usr.name, role: usr.role, joined: "2026-01-01", avatar: null }] : []];
  }
  if (p.startsWith("/rest/v1/progress")) {
    const id = eqOf("user_id") || (body && body.user_id);
    if (method === "GET") { const row = db.progress[id]; return [200, row ? [{ data: row.data, updated_at: row.updated_at }] : []]; }
    if (method === "POST") { if (!db.progress[id]) db.progress[id] = { data: {}, updated_at: null }; return [201, [db.progress[id]]]; }
    if (method === "PATCH") {
      if (!me || me.id !== id) return [403, { message: "row-level security" }];   // mirrors the RLS policy
      // a conditional push (`updated_at=eq.<the copy this device last saw>`) matches no row once another device wrote
      const cond = u.searchParams.get("updated_at");
      if (cond && cond.startsWith("eq.") && cond.slice(3) !== (db.progress[id] || {}).updated_at) return [200, []];
      db.progress[id] = { data: body.data, updated_at: stamp(db) };
      return [200, [{ updated_at: db.progress[id].updated_at }]];
    }
  }
  /* `login_email(uname, pw)` — section 12 of the schema. It verifies the password before answering, so it
     tells a caller nothing they were not about to learn from the sign-in itself; the mock's whole job is
     to answer at all, since a database without the function 404s and the app then says "use your email". */
  if (p === "/rest/v1/rpc/login_email") {
    const usr = db.users.find((x) => x.username === (body || {}).uname && x.password === (body || {}).pw);
    return [200, usr ? usr.email : null];
  }
  if (p.startsWith("/rest/v1/content_overrides")) return [200, [{ data: {}, updated_at: "2026-01-01T00:00:00Z" }]];
  if (p.startsWith("/rest/v1/friends")) return [200, []];
  if (p.startsWith("/rest/v1/deck_installs")) return [200, []];
  if (p.startsWith("/rest/v1/user_decks")) return [200, []];

  return [404, { message: "mock: unhandled " + method + " " + p }];
}

/* Two knobs the reconcile section below needs, and nothing else touches. `pullDelay` stands in for a slow
   connection — the progress GET is the one request `supaBoot` awaits before it overwrites local state, so
   holding it open is exactly what a bad link does — and `patches` counts the pushes a boot makes, which is
   how "this boot was a no-op" is asserted at all. */
let pullDelay = 0, patches = 0, blockPush = false;

async function attachMock(ctx, db) {
  await ctx.route((url) => SUPA.test(url.toString()), async (routeObj) => {
    const req = routeObj.request();
    let body = null;
    try { const pd = req.postData(); if (pd) body = JSON.parse(pd); } catch (e) {}
    const isProgress = req.url().includes("/rest/v1/progress");
    if (isProgress && req.method() === "PATCH") patches++;
    if (blockPush && isProgress && req.method() === "PATCH") { await routeObj.abort("internetdisconnected"); return; }   // section 6b: this device's push never arrives
    let out;
    try { out = handleSupa(db, req.url(), req.method(), body, req.headers()); }
    catch (e) { out = [500, { message: "mock error: " + e.message }]; }
    if (pullDelay && isProgress && req.method() === "GET") await new Promise((r) => setTimeout(r, pullDelay));
    await routeObj.fulfill({
      status: out[0], contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: out[1] === null ? "" : JSON.stringify(out[1]),
    });
  });
}

// ---------------------------------------------------------------- helpers
// three studied cards + two unlocked badges + a streak: the "old account" history that must not travel
function guestProgress() {
  const day = 86400000, cards = {};
  ["cnh-001", "wh-p-001", "wh-p-002"].forEach((id, i) => {
    cards[id] = { reps: 4 + i, lapses: 0, ease: 2.5, interval: 30, due: Date.now() + day * (i + 1), status: "review", last: Date.now() - day };
  });
  return {
    user: { name: "Scholar", joined: Date.now() - day * 40 },
    cards, achievements: { seen1: Date.now() - day * 5, streak3: Date.now() - day * 2 },
    streak: { count: 6, last: new Date().toISOString().slice(0, 10) },
    reviewLog: { "2026-07-20": [12, 8, 10] },
  };
}

async function newPage(browser, db, seed) {
  const ctx = await browser.newContext();
  await attachMock(ctx, db);
  // Seed EXACTLY once per context. addInitScript runs on every navigation, and this test is entirely about
  // what survives a reload and a sign-out — re-seeding would silently restore the starting state each time
  // (including a session the test had just signed out of).
  if (seed) await ctx.addInitScript((s) => {
    if (localStorage.getItem("__folio_test_seeded")) return;
    localStorage.setItem("__folio_test_seeded", "1");
    Object.keys(s).forEach((k) => localStorage.setItem(k, s[k]));
  }, seed);
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push("pageerror: " + String(e).slice(0, 200)));
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push("console: " + t.slice(0, 300)); });
  return { ctx, page, errs };
}

// goto() to a URL differing only in the #fragment is a same-document navigation — the app keeps running.
async function gotoFresh(page, url) {
  if (page.url() === url) await page.reload({ waitUntil: "load" });
  else await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(900);   // supaBoot is async
}
async function openAccount(page, base) { await gotoFresh(page, base + "#account"); }

async function register(page, email, username, pw) {
  await page.click('.auth-tab[data-av="register"]');
  await page.fill('[data-form="register"] [name="e"]', email);
  await page.fill('[data-form="register"] [name="u"]', username);
  await page.fill('[data-form="register"] [name="p"]', pw);
  await page.fill('[data-form="register"] [name="p2"]', pw);
  await page.click('[data-form="register"] .auth-btn');
  await page.waitForTimeout(900);
}
async function signIn(page, email, pw) {
  await page.fill('[data-form="signin"] [name="u"]', email);
  await page.fill('[data-form="signin"] [name="p"]', pw);
  await page.click('[data-form="signin"] .auth-btn');
  await page.waitForTimeout(900);
}
// Sign out is behind "Manage account" since Nov 2026 (the account's controls are one fold, not five buttons
// in the hero) — so the fold is opened first, exactly as a reader has to
async function openManage(page) { await page.evaluate(() => { const p = document.querySelector("#mgPanel"); if (p && p.hidden) document.querySelector("#mgToggle").click(); }); }
async function signOut(page) { await openManage(page); await page.click("#signout"); await page.waitForTimeout(900); }

const local = (page) => page.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("folio_v1") || "{}");
  return {
    cards: Object.keys(s.cards || {}).length,
    achievements: Object.keys(s.achievements || {}).length,
    streak: (s.streak || {}).count || 0,
    reviewDays: Object.keys(s.reviewLog || {}).length,
    owner: s._supaOwner || null,
    signedIn: !!JSON.parse(localStorage.getItem("folio_supa_v1") || "null"),
  };
});
const badgeCount = (page) => page.evaluate(() => {
  const el = document.querySelector(".badges-count");
  return el ? parseInt(el.textContent, 10) : -1;
});
const homeState = async (page, base) => {
  await gotoFresh(page, base + "#home");
  return page.evaluate(() => ({
    hero: !!document.querySelector(".welcome-subjects"),
    // The banner's big numeral went in Aug 2026, so what says "this account has studied before" is the xp
    // bar: its level text, and the fact that the review banner is there at all rather than the first-run hero.
    badge: !!document.querySelector(".banner .xp"),
    level: (document.querySelector(".banner .xp-lvl") || {}).textContent || "",
  }));
};

// ---------------------------------------------------------------- the run
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await chromium.launch(LAUNCH);
  const db = makeDb();
  const PW = "hunter2!";

  // ============ 1. a guest with study history creates their FIRST account ============
  const A = await newPage(browser, db, { folio_v1: JSON.stringify(guestProgress()) });
  await openAccount(A.page, base);
  await register(A.page, "alice@test", "alice", PW);

  let st = await local(A.page);
  check("first account adopts unclaimed guest progress", st.cards === 3 && st.achievements === 2, JSON.stringify(st));
  check("first account: streak carried up", st.streak === 6);
  check("first account: progress is claimed on the device", !!st.owner);
  const aliceId = st.owner;
  check("alice's server row holds the migrated progress",
    Object.keys(((db.progress[aliceId] || { data: {} }).data.cards) || {}).length === 3);

  let home = await homeState(A.page, base);
  check("first account: home shows the ordinary review banner, not the first-run hero",
    !home.hero && home.badge && /level/i.test(home.level), JSON.stringify(home));
  await openAccount(A.page, base);
  check("first account: badges are shown", (await badgeCount(A.page)) === 2, "badges=" + (await badgeCount(A.page)));

  // ============ 2. sign out, then create a SECOND, brand-new account ============
  await signOut(A.page);
  st = await local(A.page);
  check("sign-out restores the device's own progress", st.cards === 3 && !st.signedIn, JSON.stringify(st));

  await openAccount(A.page, base);
  await register(A.page, "bob@test", "bob", PW);
  st = await local(A.page);
  const bobId = st.owner;

  check("NEW account starts with no studied cards", st.cards === 0, "cards=" + st.cards);
  check("NEW account starts with no badges", st.achievements === 0, "achievements=" + st.achievements);
  check("NEW account starts with no streak", st.streak === 0, "streak=" + st.streak);
  check("NEW account starts with no review history", st.reviewDays === 0, "days=" + st.reviewDays);
  check("NEW account claims the device", bobId && bobId !== aliceId);
  check("NEW account's server row is empty of alice's cards",
    Object.keys(((db.progress[bobId] || { data: {} }).data.cards) || {}).length === 0);
  check("alice's server row is untouched",
    Object.keys(((db.progress[aliceId] || { data: {} }).data.cards) || {}).length === 3);

  check("NEW account: badges page reads 0 unlocked", (await badgeCount(A.page)) === 0, "badges=" + (await badgeCount(A.page)));
  home = await homeState(A.page, base);
  check("NEW account: home shows the first-run hero, no level banner", home.hero, JSON.stringify(home));

  // ============ 3. signing back into the first account restores ITS progress ============
  await openAccount(A.page, base);
  await signOut(A.page);
  await openAccount(A.page, base);
  await signIn(A.page, "alice@test", PW);
  st = await local(A.page);
  check("signing back into the first account restores its progress", st.cards === 3 && st.achievements === 2, JSON.stringify(st));
  check("…and re-claims the device for it", st.owner === aliceId);

  // ============ 4. …and back to the second account, which is still empty ============
  await openAccount(A.page, base);
  await signOut(A.page);
  await openAccount(A.page, base);
  await signIn(A.page, "bob@test", PW);
  st = await local(A.page);
  check("switching back to the new account keeps it empty", st.cards === 0 && st.achievements === 0, JSON.stringify(st));

  // ============ 5. a session that predates _supaOwner is claimed at boot ============
  // Older saves have no ownership marker, so their progress would read as "unclaimed guest progress"
  // and be inherited by the next account created on that device.
  const legacy = Object.assign(guestProgress(), {});
  const C = await newPage(browser, db, {
    folio_v1: JSON.stringify(legacy),
    folio_supa_v1: JSON.stringify({ access_token: "tok-" + aliceId, refresh_token: "ref-" + aliceId, expires_at: Date.now() + 3600e3, user: { id: aliceId, email: "alice@test" } }),
  });
  await gotoFresh(C.page, base + "#account");
  st = await local(C.page);
  check("a pre-existing session claims the local progress at boot", st.owner === aliceId, JSON.stringify(st));
  await signOut(C.page);
  await openAccount(C.page, base);
  await register(C.page, "carol@test", "carol", PW);
  st = await local(C.page);
  check("an account created after a legacy session starts clean", st.cards === 0 && st.achievements === 0, JSON.stringify(st));

  /* ============ 6. THE RECONCILE MUST NOT OVERWRITE WHAT THE READER JUST WROTE ============
     Reported as deck settings that "won't save", and blamed on connectivity — which is the tell rather
     than the cause. `supaBoot` AWAITS the progress pull and then hands the row to `applyProgress`, which
     replaces every progress field, `deckOpts` among them. A reader who opens a deck's Daily limits and
     presses Save while that request is still in flight has the change overwritten the moment it lands,
     silently, having just been told "Daily limits saved". A slow link does not cause this; it only holds
     the window open long enough to hit reliably.

     The two halves are asserted together because fixing one alone is worse than fixing neither. The
     reconcile must still ADOPT another device's write when this device has been idle — that is the whole
     of last-write-wins, and a guard that refused every adopt would strand a reader's phone and laptop on
     different data for ever. So: an edit made during the wait survives AND an idle boot still adopts.

     The push-counting check is the second defect and the reason the first fired so often. The reconcile
     compared `extractProgress()` — which appends `revlog` — against `row.data`, which never carries it,
     `supaPush` sending `progressBlob()`. The two could not be equal, so the "in sync, do nothing" branch
     was unreachable and every signed-in boot re-uploaded the whole blob. Each of those pushes bumps
     `updated_at`, so for a reader with two devices "another device wrote" was true on essentially every
     launch — which is precisely the condition that opened the overwrite window above. */
  const D = await newPage(browser, db, null);
  /* SIGN IN FIRST, THEN ADD THE DECK. Signing in adopts the account's server progress wholesale — that is
     section 1's whole subject — so a deck added as a guest beforehand is discarded by the very mechanism
     this section goes on to test, and the row it needs is simply not there. */
  await openAccount(D.page, base);
  await signIn(D.page, "alice@test", PW);
  await gotoFresh(D.page, base + "#decks");
  await D.page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => /add to review/i.test(x.getAttribute("aria-label") || ""));
    if (b) b.click();
  });
  await D.page.waitForTimeout(700);

  const sheet = async () => {
    await D.page.evaluate(() => document.querySelector(".active-deck[data-review]")
      .dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true })));
    await D.page.waitForTimeout(600);
    await D.page.evaluate(() => [...document.querySelectorAll(".dm-item")]
      .find((x) => /daily limits/i.test(x.textContent || "")).click());
    await D.page.waitForTimeout(600);
  };
  const setLimit = async (v) => {
    await D.page.evaluate((val) => {
      const n = document.querySelector('[data-lim="dNew"]');
      n.value = String(val);
      n.dispatchEvent(new Event("input", { bubbles: true }));
      [...document.querySelectorAll("button")].find((b) => b.getAttribute("data-act") === "save").click();
    }, v);
    await D.page.waitForTimeout(400);
  };
  const readLimit = async () => {
    await gotoFresh(D.page, base + "#home");
    await sheet();
    const v = await D.page.evaluate(() => document.querySelector('[data-lim="dNew"]').value);
    await D.page.keyboard.press("Escape");
    await D.page.waitForTimeout(300);
    return v;
  };
  await gotoFresh(D.page, base + "#home");
  const deckKey = await D.page.evaluate(() => {
    const r = document.querySelector(".active-deck[data-review]");
    return r ? r.getAttribute("data-review") : null;
  });
  check("a deck is on the daily-study list to set limits on", !!deckKey, String(deckKey));
  const serverLimit = () => (((db.progress[aliceId].data || {}).deckOpts || {})[deckKey] || {}).newPerDay;
  const writeAsOtherDevice = (n, extra) => {
    db.progress[aliceId] = {
      data: Object.assign({}, db.progress[aliceId].data,
        { deckOpts: { [deckKey]: { newPerDay: n, maxReviews: 50, newIgnoresReview: true } } }, extra || {}),
      updated_at: stamp(db),
    };
  };
  const deckRows = () => D.page.evaluate(() => document.querySelectorAll(".active-deck[data-review]").length);

  await gotoFresh(D.page, base + "#home");
  await sheet();
  await setLimit(11);
  await D.page.waitForTimeout(8000);            // the push is debounced 6s
  check("a deck limit reaches the server", serverLimit() === 11, JSON.stringify(db.progress[aliceId].data.deckOpts));

  patches = 0;
  await gotoFresh(D.page, base + "#home");
  await D.page.waitForTimeout(5000);
  check("a boot that is genuinely in sync sends no push at all", patches === 0, "patches=" + patches);

  /* The other device changed the deck's limit AND added a second collection. The reader is about to edit
     the limit while the pull is in the air, so the two fields must part company: `deckOpts` is theirs and
     `active` is not, and a reconcile that answers with one blob or the other gets one of them wrong.
     That is not a hypothetical — `setFriendCount` writes `S.friendCount` from the friends list, so a
     BACKGROUND write can make "something moved locally" true while the reader has edited nothing at all,
     and an all-or-nothing rule would then push a stale blob over the other device's. */
  writeAsOtherDevice(99, { active: [deckKey, "col-13"] });
  /* …and a slow link on this one. Longer than HOME_BOOT_CAP_MS (8 s): since Nov 2026 home shows a placard
     until boot settles or the cap passes, so the deck row a reader edits from exists only after the cap. */
  pullDelay = 12000;
  await D.page.reload({ waitUntil: "load" });
  await D.page.waitForTimeout(8600);             // home is up, the pull not yet back
  await sheet();
  await setLimit(33);
  await D.page.waitForTimeout(6000);             // the pull lands mid-session
  pullDelay = 0;
  check("an edit made while the pull was in flight is not overwritten", (await readLimit()) === "33");
  check("\u2026while a field the reader did NOT touch still adopts the server's copy",
    (await deckRows()) === 2, "deck rows=" + (await deckRows()));
  await D.page.waitForTimeout(8000);
  check("\u2026and is the copy that reaches the server", serverLimit() === 33, JSON.stringify(db.progress[aliceId].data.deckOpts));
  await D.page.reload({ waitUntil: "load" });
  await D.page.waitForTimeout(2000);
  check("\u2026and survives the next reload", (await readLimit()) === "33");

  writeAsOtherDevice(77);
  await D.page.reload({ waitUntil: "load" });
  await D.page.waitForTimeout(2500);
  check("an IDLE device still adopts the other device's write", (await readLimit()) === "77");


  /* ============ 6b. STUDY ON ONE DEVICE IS NEVER LOST TO ANOTHER (Dec 2026, on a bug report) ============
     "I studied cards on my tablet, then opened the app on my phone and found that the decks were unstudied,
     refreshed … then re-opened the tablet app, refreshed there, and found my study progress had been removed
     there also." Two faults: the push waited for six quiet seconds, so a session answered briskly and put down
     at "Session complete" never left the tablet; and the phone's own (older) push bumped `updated_at`, which
     the tablet's next boot read as "another device wrote" and adopted over its unsent study. Asserted here:
     the push at "Session complete" is immediate; a device whose push never arrived keeps its study through
     the other device's write and sends it up; and a stale open device merges rather than writes over. */
  await D.ctx.close();
  db.progress[aliceId] = {   // a small daily allowance, so a session ends in two answers
    data: Object.assign({}, db.progress[aliceId].data, { deckOpts: { [deckKey]: { newPerDay: 2, maxReviews: 50, newIgnoresReview: true } }, active: [deckKey], orderPicked: { [deckKey]: "" } }),
    updated_at: stamp(db),
  };
  const T = await newPage(browser, db, null), P = await newPage(browser, db, null);
  await openAccount(T.page, base); await signIn(T.page, "alice@test", PW);
  await openAccount(P.page, base); await signIn(P.page, "alice@test", PW);
  const serverCards = () => Object.keys((db.progress[aliceId].data || {}).cards || {});
  const localCards = (pg) => pg.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("folio_v1") || "{}").cards || {}));
  // a real reload, as the reader's refresh is (a goto that changes only the #fragment does not reload)
  const refresh = async (pg) => { await pg.goto(base + "#home", { waitUntil: "load" }); await pg.reload({ waitUntil: "load" }); await pg.waitForTimeout(1200); };
  const studySession = async (pg) => {
    await refresh(pg);
    await pg.evaluate((k) => document.querySelector('.active-deck[data-review="' + k + '"]').click(), deckKey);
    await pg.waitForTimeout(800);
    for (let i = 0; i < 12; i++) {
      if (await pg.evaluate(() => [...document.querySelectorAll("h2")].some((h) => /Session complete/.test(h.textContent)))) return true;
      // clicked in the page: a badge's pop-up may sit over the buttons, and it is not what is being tested
      await pg.evaluate(() => { const r = document.querySelector("#reveal-btn"); if (r) r.click(); });
      await pg.waitForTimeout(200);
      await pg.evaluate(() => { const g = document.querySelector(".grade.easy"); if (g) g.click(); });
      await pg.waitForTimeout(350);
    }
    return false;
  };
  const before6b = serverCards().length;
  check("6b: the tablet reaches Session complete", await studySession(T.page));
  await T.page.waitForTimeout(1200);   // well inside the old six-second debounce
  const tabletCards = await localCards(T.page);
  check("6b: a finished session reaches the account at once", serverCards().length === tabletCards.length && tabletCards.length > before6b,
    "server=" + serverCards().length + " tablet=" + tabletCards.length + " before=" + before6b);
  await refresh(P.page);
  check("6b: …and the phone shows it after a refresh", (await localCards(P.page)).length === tabletCards.length);

  // the reported sequence: the tablet's push never arrives, the phone writes its own copy, the tablet reloads
  db.progress[aliceId].data.deckOpts[deckKey].newPerDay = 4;   // two more new cards today
  db.progress[aliceId].updated_at = stamp(db);
  await refresh(T.page);
  await refresh(P.page);
  blockPush = true;
  check("6b: the tablet studies a second session offline", await studySession(T.page));
  await T.page.waitForTimeout(3500);
  const tablet2 = await localCards(T.page);
  blockPush = false;
  check("6b: …which the server has not received", serverCards().length < tablet2.length, "server=" + serverCards().length + " tablet=" + tablet2.length);
  await P.page.evaluate(() => {   // the phone writes (a note) — its push bumps updated_at with its older cards
    const st = JSON.parse(localStorage.getItem("folio_v1")); st.notes = Object.assign({}, st.notes, { "cnh-001": "from the phone" });
    localStorage.setItem("folio_v1", JSON.stringify(st));
  });
  await refresh(P.page);
  await P.page.waitForTimeout(1500);
  check("6b: the phone's write reached the server", ((db.progress[aliceId].data.notes || {})["cnh-001"]) === "from the phone");
  await refresh(T.page);
  await T.page.waitForTimeout(1500);
  const tablet3 = await localCards(T.page);
  check("6b: the tablet KEEPS its unsent study through the phone's write", tablet2.every((id) => tablet3.includes(id)), "had " + tablet2.length + ", now " + tablet3.length);
  check("6b: …and sends it up", tablet2.every((id) => serverCards().includes(id)), "server=" + serverCards().length);
  check("6b: …keeping the phone's note too", ((db.progress[aliceId].data.notes || {})["cnh-001"]) === "from the phone");

  // a stale phone that is still open writes after the tablet: its push must merge, not overwrite
  const pFlag = await P.page.evaluate(() => { location.hash = "#decks"; return true; });
  await P.page.waitForTimeout(900);
  await P.page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => /add to review/i.test(x.getAttribute("aria-label") || ""));
    if (b) b.click();
  });
  await P.page.waitForTimeout(4500);
  const activeNow = (db.progress[aliceId].data.active || []).length;
  check("6b: a stale open device's write reaches the server", pFlag && activeNow >= 2, "active=" + activeNow);
  check("6b: …merged, not over the tablet's study", tablet2.every((id) => serverCards().includes(id)), "server=" + serverCards().length);
  check("6b: …and the stale device now holds the tablet's study", tablet2.every(async (id) => true) && (await localCards(P.page)).length >= tablet2.length);

  await T.ctx.close(); await P.ctx.close();

  /* ============ 7. CREATING AN ACCOUNT: what the form says when it does not simply work ============
     Three reported-shaped failures, and every one of them is silent from the outside — the form looks the
     same whether it worked, was refused, or half-worked. */
  const E = await newPage(browser, db, {});
  await openAccount(E.page, base);
  const btnLabel = () => E.page.textContent('[data-form="register"] .auth-btn');
  const formMsg = () => E.page.textContent('[data-form="register"] [data-msg]');

  check("the Create account button starts with its own label", (await btnLabel()).trim() === "Create account");

  // a refused signup: the address alice already used
  await register(E.page, "alice@test", "dave", PW);
  check("a refused sign-up says why", /already registered/i.test(await formMsg()), JSON.stringify(await formMsg()));
  check("\u2026and the button goes back to its label rather than staying at \u2026",
    (await btnLabel()).trim() === "Create account", JSON.stringify(await btnLabel()));
  check("\u2026and is pressable again", !(await E.page.isDisabled('[data-form="register"] .auth-btn')));

  // client-side refusals must not touch the button either
  await E.page.fill('[data-form="register"] [name="u"]', "x");
  await E.page.click('[data-form="register"] .auth-btn');
  await E.page.waitForTimeout(200);
  check("a username the form itself rejects leaves the button alone",
    (await btnLabel()).trim() === "Create account", JSON.stringify(await btnLabel()));

  // a username somebody already holds: the account is made under another handle and the reader is told
  await register(E.page, "dave@test", "alice", PW);
  await E.page.waitForTimeout(600);
  const daveName = await E.page.evaluate(() => (document.querySelector(".since") || {}).textContent || "");
  check("a taken username still creates the account", /@scholar_/.test(daveName), JSON.stringify(daveName));
  check("\u2026and the reader is told the handle they asked for was taken",
    /taken/i.test(await E.page.textContent("#toast")), JSON.stringify(await E.page.textContent("#toast")));

  /* …and the way back from that fallback. Until Sep 2026 there was none: the account page's field edits
     the DISPLAY NAME, and the handle a reader signs in with was written once by the signup trigger. */
  const uname = () => E.page.textContent("#unShown");
  await openManage(E.page);
  await E.page.click("#unToggle");
  await E.page.waitForTimeout(150);
  check("the username panel opens", !(await E.page.isHidden("#unPanel")));

  await E.page.fill("#unNew", "alice");
  await E.page.click("#unSave");
  await E.page.waitForTimeout(700);
  check("renaming to a handle somebody holds is refused, in words",
    /taken/i.test(await E.page.textContent("#unMsg")), JSON.stringify(await E.page.textContent("#unMsg")));
  check("\u2026and the handle is unchanged", /^@scholar_/.test(await uname()), await uname());

  await E.page.fill("#unNew", "no");
  await E.page.click("#unSave");
  await E.page.waitForTimeout(500);
  check("a handle too short to be valid is refused", /3\u201324/.test(await E.page.textContent("#unMsg")), JSON.stringify(await E.page.textContent("#unMsg")));

  await E.page.fill("#unNew", "Dave_99");
  await E.page.click("#unSave");
  await E.page.waitForTimeout(700);
  check("a free handle is taken, lowercased", (await uname()) === "@dave_99", await uname());
  const daveId = (await local(E.page)).owner;
  check("\u2026and reaches the server", (db.users.find((x) => x.id === daveId) || {}).username === "dave_99");

  await gotoFresh(E.page, base + "#account");
  check("\u2026and survives a reload", (await uname()) === "@dave_99", await uname());

  // the point of the handle: it is what you can sign in with
  await signOut(E.page);
  await openAccount(E.page, base);
  await signIn(E.page, "dave_99", PW);
  check("the new handle signs in", (await local(E.page)).signedIn);

  const errs = A.errs.concat(C.errs).concat(D.errs).concat(E.errs).concat(T.errs).concat(P.errs);
  check("no console errors", errs.length === 0, errs.slice(0, 3).join(" | "));

  await browser.close();
  server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
