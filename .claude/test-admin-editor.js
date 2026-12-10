// Regression guard for the admin card editor and glossary popups. The card surface is shared with the
// Studio (liveCardEditorHTML / wireLiveCardEditor), so this is what proves the extraction did not
// change how the curated-content editor behaves.
//   NODE_PATH=<scratch>/node_modules node .claude/test-admin-editor.js
const http=require("http"),fs=require("fs"),path=require("path");const {chromium}=require("playwright");const {isNoise}=require("./test-noise.js");
const ROOT=require("path").resolve(__dirname,"..");const root=ROOT;const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"};
const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p==="/")p="/index.html";const f=path.join(root,p);
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream"});r.end(d);});});
(async()=>{await new Promise(r=>s.listen(5603,r));
const b=await chromium.launch({...(process.env.FOLIO_CHROMIUM?{executablePath:process.env.FOLIO_CHROMIUM}:{})});
const p=await b.newPage();const errs=[];
/* THE ACCOUNT DATABASE IS HELD OPEN, AND THAT IS WHAT MAKES SECTION 4's LAST CHECK MEAN ANYTHING
   (Sep 2026, after this suite went red on CI and green here).  "…and inventing no figures before the
   database has answered" asserted that the People panel draws NO tiles, on the reasoning that a
   signed-out editor may read nothing — and that reasoning is wrong: `user_decks`, `deck_installs`,
   `deck_ratings`, `feedback` and `deck_reports` are all PUBLICLY readable, so a machine that can
   reach Supabase gets real counts and seven tiles, which is the panel working exactly as designed.
   It passed in the sandbox only because egress to supabase.co fails there — a test whose verdict is
   a property of the network it happens to run on.  Holding `/rest/v1/**` open makes "before the
   database has answered" a state the fixture actually CREATES, so the check now tests what its own
   comment says, everywhere.  `dashLoadRemote`'s own DASH_WAIT is 12s and section 4 reads the panel
   after 1.6s, so the request is genuinely still in flight.
   It also takes the LIVE CONTENT OVERLAY out of the run, which rides the same path: a row in
   `content_overrides` can add, edit or retire cards, so "counted from the real data" was comparing
   two numbers that both moved whenever somebody edited the live site from a phone. */
await p.route("**/rest/v1/**",()=>{/* never fulfilled, never aborted: the request is left in flight */});
p.on("pageerror",e=>errs.push("pageerror: "+String(e).slice(0,200)));
p.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push("console: " + t.slice(0, 300)); });
let fail=0;
const check=(name,ok,extra)=>{console.log((ok?"ok    ":"FAIL  ")+name+(extra?"  "+extra:""));if(!ok)fail++;};

// 1) admin editor: open a card, confirm the live fields + auto-linked abstract render
await p.goto("http://127.0.0.1:5603/#admin",{waitUntil:"load"});await p.waitForTimeout(1200);
// the editor opens on the Dashboard tab now — ask for Cards, as a reader would
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();});
await p.waitForTimeout(600);
check("admin page renders", await p.evaluate(()=>!!document.querySelector("#adminEditor, .admin-wrap, .admin-cols")));
const opened=await p.evaluate(()=>{const r=document.querySelector(".admin-card-row .acr-open");if(r){r.click();return true;}return false;});
await p.waitForTimeout(700);
check("card opens in editor", opened);
const ed=await p.evaluate(()=>({fields:document.querySelectorAll(".ces-field").length,
  linked:document.querySelectorAll('.ces-field[data-field="abstract"] .ttip[data-k]').length}));
check("live fields present", ed.fields===4, "fields="+ed.fields);
check("abstract auto-links in editor", ed.linked>0, "terms="+ed.linked);

// 1b) admin editing still writes through the extracted card surface
const beforeOverlay = await p.evaluate(()=>localStorage.getItem("folio_admin_v1")||"");
await p.dblclick('.card-edit-single [data-field="question"]');
await p.click('.card-edit-single [data-field="question"]');
await p.keyboard.type(" ZZTESTZZ",{delay:5});
await p.waitForTimeout(500);
const edited = await p.evaluate(()=>{
  const raw = localStorage.getItem("folio_admin_v1")||"";
  return { saved: raw.indexOf("ZZTESTZZ")>=0, flash: !!document.querySelector("#adminSaved.show"),
           rowEdited: !!document.querySelector(".admin-card-row.edited"), revertShown: !!document.querySelector("#adminRevert:not([hidden])") };
});
check("typing saves to the admin overlay", edited.saved, JSON.stringify(edited));
check("edit marks the card as edited", edited.rowEdited && edited.revertShown, JSON.stringify(edited));
// undo it so the overlay is left clean
await p.evaluate(()=>{const b=document.querySelector("#adminRevert"); if(b) b.click();});
await p.waitForTimeout(400);
check("revert clears the edit", await p.evaluate(()=>((localStorage.getItem("folio_admin_v1")||"").indexOf("ZZTESTZZ")<0)));
// the HTML source box round-trips
await p.evaluate(()=>{const t=document.querySelector("#cesSrcToggle"); if(t) t.click();});
await p.waitForTimeout(300);
check("HTML source box opens and fills", await p.evaluate(()=>{
  const ta=document.querySelector("#cesSrcTa"); return !!ta && !ta.hidden && /<!-- QUESTION -->/.test(ta.value) && /<!-- ABSTRACT -->/.test(ta.value);
}));

// 2) glossary popup from a study card: click a .ttip and confirm the window opens with nested links
await p.goto("http://127.0.0.1:5603/#decks",{waitUntil:"load"});await p.waitForTimeout(700);
await p.evaluate(()=>{const c=document.querySelector("#collection-list-all .collection .collection-row");if(c)c.click();});
await p.waitForTimeout(800);
/* THE FIRST SESSION ON A DECK ASKS HOW IT SHOULD BE DEALT (PAGES.order, Sep 2026), and it is
   intercepted in `route()` — so a click that used to land on a card now lands on the picker, and
   everything below it looked for a `#reveal-btn` that was not there yet. Pressed through as a reader
   would rather than seeded, because the picker is part of the path this section is walking and
   skipping it in one press is exactly what a reader does. Guarded: if the page ever stops asking, this
   is a no-op rather than a failure. */
await p.evaluate(()=>{const sk=document.querySelector("#opSkip");if(sk)sk.click();});
await p.waitForTimeout(900);
await p.evaluate(()=>{const r=document.querySelector("#reveal-btn");if(r)r.click();});
await p.waitForTimeout(400);
const clicked=await p.evaluate(()=>{const t=document.querySelector(".abstract .ttip[data-k]");if(t){t.click();return t.getAttribute("data-k");}return null;});
await p.waitForTimeout(500);
check("gloss popup opens", !!clicked && await p.evaluate(()=>!!document.querySelector(".gloss-win")), "term="+clicked);
const g=await p.evaluate(()=>{const w=document.querySelector(".gloss-win");return w?{title:(w.querySelector(".gloss-title")||{}).textContent,
  desc:((w.querySelector(".gloss-desc")||{}).textContent||"").length, nested:w.querySelectorAll(".gloss-desc .ttip[data-k]").length}:null;});
check("popup has title + description", !!g && g.title && g.desc>20, g?JSON.stringify(g):"");
check("popup nests further gloss links", !!g && g.nested>0, g?"nested="+g.nested:"");

// 3) admin glossary tab: edit an alias, which must invalidate the scoped index without throwing
await p.goto("http://127.0.0.1:5603/#admin",{waitUntil:"load"});await p.waitForTimeout(1000);
const gt=await p.evaluate(()=>{const t=[...document.querySelectorAll(".admin-tab,[data-tab]")].find(x=>/gloss/i.test(x.textContent||x.dataset.tab||""));if(gt=t){t.click();return true;}return false;});
await p.waitForTimeout(700);
const term=await p.evaluate(()=>{const r=document.querySelector(".admin-card-row .acr-open,[data-gloss]");if(r){r.click();return true;}return false;});
await p.waitForTimeout(600);
check("glossary tab reachable", gt||term);

/* 4) the DASHBOARD is the tab the editor opens on (Aug 2026, on request), and its content figures are
      derived from the shipped files — exact, instant, no network. The People panel needs the account
      database and is covered where a session can be mocked; what is asserted here is that the panel exists
      and says plainly what row-level security will not let it count. */
// A FRESH session: the remembered position has to be cleared in an init script, not by evaluate — the
// editor flushes its live position over that key on pagehide, so a clear before the reload is undone by
// the reload itself. And a reload, not a goto: a goto differing only in the #fragment is a same-document
// navigation and the editor would keep whatever tab it is already on in memory (CLAUDE.md, Testing).
await p.addInitScript(()=>{try{localStorage.removeItem("folio_admin_ui_v1");}catch(e){}});
await p.reload({waitUntil:"load"});await p.waitForTimeout(1600);
const dash=await p.evaluate(()=>({
  first:(document.querySelector(".admin-tab")||{}).dataset.atab,
  active:(document.querySelector(".admin-tab.active")||{}).dataset.atab,
  wrap:!!document.querySelector(".dsh-wrap"),
  cards:[...document.querySelectorAll(".dsh-card h3")].map(h=>h.textContent),
  cardCount:(document.querySelector(".dsh-tile b")||{}).textContent,
  real:String((window.CARD_DATA||[]).length),
  /* Signed out there is nothing in the account database this may read, and the panel must never
     invent one: no figures at all until the request has actually answered. (What it shows when it
     DOES answer is covered by test-account-page.js, which mocks a session.) */
  peopleFigures:[...document.querySelectorAll(".dsh-card")]
    .filter(c=>/People/.test(c.querySelector("h3").textContent))
    .map(c=>c.querySelectorAll(".dsh-tile").length)[0],
}));
check("Dashboard is the first tab", dash.first==="dashboard", dash.first);
check("...and a fresh session opens on it", dash.active==="dashboard"&&dash.wrap, JSON.stringify(dash.active));
check("...carrying the content panels", dash.cards.includes("Content")&&dash.cards.includes("Glossary")&&dash.cards.includes("Citations"), JSON.stringify(dash.cards));
check("...counted from the real data", dash.cardCount===dash.real, dash.cardCount+" vs "+dash.real);
check("...and inventing no figures before the database has answered", dash.peopleFigures===0, String(dash.peopleFigures));

/* 5) ONE DECK PER CARD. The picker was checkboxes and a card could be cross-listed into any number of
      decks; it is radios now, and choosing one MOVES the card rather than adding it. A checkbox creeping
      back would be silent — nothing throws when a card quietly joins a second deck. */
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();});
await p.waitForTimeout(700);
await p.evaluate(()=>{const r=document.querySelector("#adminListItems [data-open]"); if(r) r.click();});
await p.waitForTimeout(900);
const dp=await p.evaluate(()=>({
  radios:document.querySelectorAll('.deck-pick-item input[type="radio"]').length,
  boxes:document.querySelectorAll('.deck-pick-item input[type="checkbox"]').length,
  checked:document.querySelectorAll(".deck-pick-item input:checked").length,
  head:(document.querySelector("#cesDecksHead")||{}).textContent,
}));
check("the deck picker is radios, never checkboxes", dp.radios>0&&dp.boxes===0, JSON.stringify(dp));
check("...with exactly one deck marked", dp.checked===1, JSON.stringify(dp));
check("...and the header naming that deck", /Deck:/.test(dp.head||""), dp.head);
const moved=await p.evaluate(async()=>{
  const other=[...document.querySelectorAll('.deck-pick-item input[type="radio"]')].find(r=>!r.checked);
  other.checked=true; other.dispatchEvent(new Event("change",{bubbles:true}));
  await new Promise(r=>setTimeout(r,400));
  return {checked:document.querySelectorAll(".deck-pick-item input:checked").length,
          head:(document.querySelector("#cesDecksHead")||{}).textContent};
});
check("choosing another deck MOVES the card rather than adding it", moved.checked===1&&moved.head!==dp.head, JSON.stringify(moved));

/* 6) ADMIN → MINIGAMES (2026-11-28): every game in a picker (dormant ones marked), a game with its own pool listed with Edit /
      Remove, an edit stored as the delta ADMIN_EDITS.games[game][shippedKey] — which must SURVIVE a reload, i.e. normalizeAdminEdits
      keeps the section — and a game whose material lives elsewhere answered with a sentence and a door to its tab. */
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="games"]'); if(t) t.click();});
await p.waitForTimeout(500);
await p.evaluate(()=>{const b=document.querySelector('[data-gmpick="crossword"]'); if(b) b.click();});
await p.waitForTimeout(1500);
const gm=await p.evaluate(()=>({
  tab:!!document.querySelector('.admin-tab.active[data-atab="games"]'),
  picks:[...document.querySelectorAll("[data-gmpick]")].map(b=>b.dataset.gmpick),
  dormant:[...document.querySelectorAll("[data-gmpick]")].filter(b=>/dormant/.test(b.textContent)).map(b=>b.dataset.gmpick),
  rows:document.querySelectorAll(".gm-row").length,
}));
check("Minigames tab lists every game, dormant ones marked", gm.tab&&["crossword","whatyear","pie","truefalse","whosaid","chrono","thread"].every(k=>gm.picks.includes(k))&&gm.dormant.includes("crossword")&&gm.dormant.includes("chrono")&&gm.dormant.includes("whatyear")&&!gm.dormant.includes("pie"), JSON.stringify(gm));
check("...and the crossword's pool is listed", gm.rows>20, String(gm.rows));
await p.evaluate(()=>document.querySelector(".gm-row [data-gmedit]").click());
await p.waitForTimeout(300);
const key=await p.evaluate(()=>{const f=document.querySelector(".gm-form");const c=f.querySelector('[data-gmf="c"]');c.value="ZZCLUEZZ";f.querySelector("[data-gmsave]").click();return f.dataset.gmform;});
await p.waitForTimeout(400);
const saved=await p.evaluate((k)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");const e=((o.games||{}).crossword||{})[k];
  return {e:e||null, shown:[...document.querySelectorAll(".gm-row")].some(r=>/ZZCLUEZZ/.test(r.textContent)&&/edited/.test(r.textContent))};},key);
check("an edit is stored as ADMIN_EDITS.games.crossword[shipped answer]", !!saved.e&&saved.e.c==="ZZCLUEZZ"&&saved.e.a===key, JSON.stringify(saved));
check("...and the row shows it, marked edited", saved.shown);
await p.reload({waitUntil:"load"});await p.waitForTimeout(1600);
const kept=await p.evaluate((k)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");return !!(((o.games||{}).crossword||{})[k]);},key);
check("...and survives a reload (normalizeAdminEdits keeps games)", kept);
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="games"]'); if(t) t.click();});
await p.waitForTimeout(400);
await p.evaluate(()=>{const b=document.querySelector('[data-gmpick="crossword"]'); if(b) b.click();});
await p.waitForTimeout(1200);
// Remove the edited item, then Restore it: a shipped item with an edit becomes null, then comes back without the edit
await p.evaluate(()=>{const r=[...document.querySelectorAll(".gm-row")].find(r=>/ZZCLUEZZ/.test(r.textContent));r.querySelector("[data-gmoff]").click();});
await p.waitForTimeout(300);
const off=await p.evaluate((k)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");return ((o.games||{}).crossword||{})[k];},key);
check("Remove stores null", off===null, JSON.stringify(off));
await p.evaluate(()=>{const r=document.querySelector(".gm-row.ws-off");r.querySelector("[data-gmoff]").click();});
await p.waitForTimeout(300);
const clean=await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");return !o.games||!o.games.crossword;});
check("...and Restore clears the delta", clean);
await p.evaluate(()=>{const b=document.querySelector('[data-gmpick="truefalse"]'); if(b) b.click();});
await p.waitForTimeout(300);
const tf=await p.evaluate(()=>({txt:(document.querySelector(".gm-admin .tl-intro")||{}).textContent||"",go:(document.querySelector("[data-gmgo]")||{}).dataset}));
check("a game with its own tab says so and links it", /tab of its own/.test(tf.txt)&&tf.go&&tf.go.gmgo==="truefalse", JSON.stringify(tf));

check("no console/page errors", errs.length===0, errs.join(" | "));
await b.close();s.close();
console.log("\n"+(fail?fail+" failed":"all passed"));process.exit(fail?1:0);})();
