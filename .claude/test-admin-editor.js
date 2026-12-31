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
const p=await b.newPage();p.setDefaultNavigationTimeout(120000);const errs=[];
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
check("a fresh Admin visit opens the dashboard", await p.isVisible(".dsh-wrap"));
// the editor opens on the Dashboard tab now — ask for Cards, as a reader would
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();});
await p.waitForTimeout(600);
check("admin page renders", await p.evaluate(()=>!!document.querySelector("#adminEditor, .admin-wrap, .admin-cols")));
const opened=await p.evaluate(()=>{const r=document.querySelector(".admin-card-row .acr-open");if(r){r.click();return true;}return false;});
/* 2026-12-22: the card's heavy half is fetched before the form is drawn ("Loading this card…"), so wait for the FORM: a fixed
   700 ms read the placeholder as "no live fields" on a busy machine. */
await p.waitForSelector(".ces-field",{timeout:60000}).catch(()=>{}); await p.waitForTimeout(300);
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
const ageField = p.locator('.ces-field[data-field="answerDate"]');
await ageField.dblclick();
await ageField.evaluate(el => {
  el.querySelector(".dt-v").textContent = "625–500 kya";
  el.dispatchEvent(new Event("input", { bubbles:true }));
});
await ageField.blur();
await p.waitForFunction(()=>localStorage.getItem("folio_admin_v1").includes("625.000–500.000 years ago"));
check("the card and its saved edit expand both ends of a range",
  await ageField.locator(".dt-v").first().textContent() === "625.000–500.000 years ago");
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

// The same alternate names are bold on the card and in its editable background.
const bg = p.locator('.ces-field[data-field="abstract"]');
await p.fill("#adminSearch","eg-093");
await p.click('[data-open="eg-093"]');
await bg.filter({hasText:"Netjerikhet"}).waitFor();
const names = () => bg.locator("b, strong").allTextContents();
check("alternate names show up in the editor", (await names()).join() === "Djoser,Netjerikhet,Tosorthros");
await p.click("#cesSrcToggle");
const source = p.locator("#cesSrcTa");
check("generated formatting stays out of the source", !/ans-term|data-auto|<b>Netjerikhet/.test(await source.inputValue()));
await source.fill((await source.inputValue()).replace("<b>Djoser</b> was", "<b>Djoser</b> was also"));
check("source changes reapply the same formatting", (await bg.textContent()).includes("was also") && (await names()).includes("Netjerikhet"));
await bg.evaluate(el => {
  el.dispatchEvent(new MouseEvent("dblclick", {bubbles:true}));
  const text = [...el.querySelectorAll("b")].find(b => b.textContent === "Netjerikhet").firstChild;
  getSelection().setBaseAndExtent(text, 0, text, text.length);
  document.execCommand("bold");
});
check("turning off a generated bold name records a plain name", (await source.inputValue()).includes('<span class="ans-term">Netjerikhet</span>'));
await p.goto("http://127.0.0.1:5603/#card/eg-093");
await p.waitForSelector("#cpgBack .abstract");
check("the card respects the edit and keeps the remaining name bold",
  (await p.locator("#cpgBack .abstract b").allTextContents()).join() === "Djoser,Tosorthros");
await p.goto("http://127.0.0.1:5603/#card/wh-208");
await p.waitForSelector("#cpgBack .abstract");
check("papyri is a plural, not an alternate name", (await p.locator("#cpgBack .abstract b").allTextContents()).join() === "Papyrus");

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

// 3) Open an actual term and wait for the lazy fields.
await p.goto("http://127.0.0.1:5603/#admin",{waitUntil:"load"});await p.waitForTimeout(1000);
check("returning to Admin leaves the previous Cards section", await p.isVisible(".dsh-wrap"));
await p.click('[data-atab="glossary"]');
await p.locator(".gloss-row[data-gkey]").first().click();
await p.waitForSelector("#adminGlossTitle",{timeout:60000});
check("glossary tab opens a term editor", await p.isVisible("#adminGlossTitle"));
const glossAge = await p.evaluate(()=>{
  const date = document.querySelector("#adminGlossDates"), desc = document.querySelector("#adminGlossField");
  date.focus(); date.value = "4.5 Bya"; date.dispatchEvent(new Event("input", { bubbles:true }));
  desc.focus(); desc.textContent = "Fossils date to 2.6 Mya and 625 kya.";
  desc.dispatchEvent(new Event("input", { bubbles:true })); desc.blur();
  return [date.value, desc.textContent, document.querySelector("#adminGlossPreview").textContent];
});
check("glossary headings and descriptions expand on edit", glossAge[0] === "4.5 billion years ago"
  && glossAge[1] === "Fossils date to 2.6 million years ago and 625.000 years ago."
  && glossAge[2].includes("625.000 years ago"));
await p.evaluate(()=>document.querySelector("#adminRevert").click());
// Isolate the editor's chronological sort from future revisions to the actual heading dates.
const byDate=await p.evaluate(()=>{
  const dates=window.GLOSSARY_DATES, saved=Object.keys(dates).slice(0,5), original=saved.map(k=>dates[k]);
  const examples=["c. 780,000 – 33,500 years ago","c. 54,000 years ago","500 BCE","1610s, traditionally 1616","1612"];
  const picker=document.querySelector("#adminGlossSort");
  try {
    saved.forEach((k,i)=>{dates[k]=examples[i];});
    picker.value="date";picker.dispatchEvent(new Event("change",{bubbles:true}));
    return [...document.querySelectorAll(".gloss-row[data-gkey]")].map(e=>saved.indexOf(e.dataset.gkey)).filter(i=>i>=0);
  } finally { saved.forEach((k,i)=>{dates[k]=original[i];}); }
});
check("editor sorts ages, ranges and decades by their earliest date", byDate.join()==="0,1,2,3,4", byDate.join());

/* 4) the DASHBOARD is the tab the editor opens on (Aug 2026, on request), and its content figures are
      derived from the shipped files — exact, instant, no network. The People panel needs the account
      database and is covered where a session can be mocked; what is asserted here is that the panel exists
      and says plainly what row-level security will not let it count. */
// Older versions saved the last tab and scroll offset on pagehide. Simulate that record on reload.
await p.addInitScript(()=>localStorage.setItem("folio_admin_ui_v1",JSON.stringify({
  tab:"glossary",pane:"editor",glossKey:"Archaeology",scroll:800
})));
await p.reload({waitUntil:"load"});await p.waitForTimeout(1600);
const dash=await p.evaluate(()=>({
  first:(document.querySelector(".admin-tab")||{}).dataset.atab,
  active:(document.querySelector(".admin-tab.active")||{}).dataset.atab,
  wrap:!!document.querySelector(".dsh-wrap"),
  scroll:document.querySelector("#adminListItems").scrollTop,
  cards:[...document.querySelectorAll(".dsh-card h3")].map(h=>h.textContent),
  cardCount:(document.querySelector(".dsh-tile b")||{}).textContent,
  real:(window.CARD_DATA||[]).length.toLocaleString("en"),
  /* Signed out there is nothing in the account database this may read, and the panel must never
     invent one: no figures at all until the request has actually answered. (What it shows when it
     DOES answer is covered by test-account-page.js, which mocks a session.) */
  peopleFigures:[...document.querySelectorAll(".dsh-card")]
    .filter(c=>/People/.test(c.querySelector("h3").textContent))
    .map(c=>c.querySelectorAll(".dsh-tile").length)[0],
}));
check("Dashboard is the first tab", dash.first==="dashboard", dash.first);
check("...and a reload opens it at the top even with a saved editor", dash.active==="dashboard"&&dash.wrap&&dash.scroll===0, JSON.stringify([dash.active,dash.scroll]));
check("...carrying the content panels", dash.cards.includes("Content")&&dash.cards.includes("Glossary")&&dash.cards.includes("Citations"), JSON.stringify(dash.cards));
check("...counted from the real data", dash.cardCount===dash.real, dash.cardCount+" vs "+dash.real);
check("...and inventing no figures before the database has answered", dash.peopleFigures===0, String(dash.peopleFigures));

// 4b) On phones the same panes open one at a time. Search, edit and go back without losing the list.
const desktop=p.viewportSize();
await p.setViewportSize({width:390,height:844});
await p.fill("#dashSearch","wh-001");
await p.click('[data-result="wh-001"]');
await p.waitForSelector(".ces-field",{timeout:60000});
check("a dashboard result opens just the mobile editor", await p.isHidden(".admin-list") && await p.isHidden(".admin-side"));
await p.click('.ces-field[data-field="question"]');
check("one tap starts editing on a phone", await p.isVisible(".ces-field.editing"));
await p.click(".admin-details summary");
check("card metadata is accessible on a phone", await p.isVisible(".ces-meta"));
await p.click("#adminBack");
check("back preserves the query and selection", await p.inputValue("#adminSearch")==="wh-001" && await p.isVisible('.active [data-open="wh-001"]'));
await p.locator(".acr-check").first().click();
check("a checked card offers bulk actions", await p.isVisible("#adminMoveBtn") && await p.isChecked('[data-check="wh-001"]'));
await p.click("#adminClearSel");
check("clearing selection unchecks the card", !await p.isChecked('[data-check="wh-001"]'));
await p.click("#adminScope");
await p.locator(".node-more").first().click();
check("deck actions work without hover", await p.isVisible(".node-more[aria-expanded=true] + .node-actions"));
await p.click("#adminBack");
await p.click("#adminMenu");
await p.click('[data-atab="quotes"]');
await p.fill(".pool-search input","ZZNOMATCHZZ");
check("the phone menu opens a filterable quote list", await p.isHidden(".q-row") && await p.isVisible(".admin-empty"));
await p.fill(".pool-search input","");
await p.locator("[data-qopen]").first().click();
check("the quote form fits the mobile pane", await p.isVisible("#qForm") && await p.locator("#adminListItems").evaluate(el=>el.scrollWidth<=el.clientWidth));
await p.click("#qCancel");
await p.click('.tabbar [data-route="home"]');
// A fresh profile can land on the welcome screen before the daily dashboard.
await p.waitForSelector("#welcome-dashboard, #admin-edit-fab");
if (await p.isVisible("#welcome-dashboard")) await p.click("#welcome-dashboard");
await p.click("#admin-edit-fab");
check("the phone's Admin button opens the dashboard after visiting Quotes", await p.isVisible(".dsh-wrap"));
await p.setViewportSize(desktop);

/* 5) ONE DECK PER CARD. The picker was checkboxes and a card could be cross-listed into any number of
      decks; it is radios now, and choosing one MOVES the card rather than adding it. A checkbox creeping
      back would be silent — nothing throws when a card quietly joins a second deck. */
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();});
await p.waitForTimeout(700);
await p.evaluate(()=>{const r=document.querySelector("#adminListItems [data-open]"); if(r) r.click();});
await p.waitForSelector(".deck-pick-item",{state:"attached",timeout:60000}).catch(()=>{}); await p.waitForTimeout(300);   // the form, not a guess at it (2026-12-22)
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

// 7) SAVE TO THE CARD FILES (Dec 2026; adminSaveCard, functions/api/admin-save.js).
// a) on this DEV origin the editor offers no Save and never calls the function
let devCalls=0; await p.route("**/api/admin-save",(r)=>{devCalls++;r.fulfill({status:500,body:"{}"});});
await p.reload({waitUntil:"load"}); await p.waitForTimeout(900);
await p.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();}); await p.waitForTimeout(500);
if(!(await p.evaluate(()=>!!document.querySelector(".card-edit-single")))) await p.evaluate(()=>{const r=document.querySelector(".admin-card-row .acr-open");if(r)r.click();});
await p.waitForSelector(".card-edit-single",{timeout:8000}).catch(()=>{}); await p.waitForTimeout(500);
const devSave=await p.evaluate(()=>({btn:!!document.querySelector("#adminSaveCard"),state:(document.querySelector("#adminSaveState")||{}).textContent||""}));
check("dev origin: no Save button, says it is a local copy", !devSave.btn && /Local copy/.test(devSave.state), JSON.stringify(devSave));
// b) on a live-like origin, signed in as an admin, with GitHub's side mocked at /api/admin-save
{
  const L=require("../admin/card-lines.js");const io=require("./card-io.js");const {cards:allCards}=io.loadCards();
  const byId=Object.fromEntries(allCards.map(c=>[c.id,c]));
  const ORIGIN="https://folio.test";let deployed=null;   // { id, question } once the "deploy" has landed
  /* serviceWorkers "block": on a non-dev origin the SW registers and would serve the cached data.js, hiding the "deploy" */
  const ctx=await b.newContext({serviceWorkers:"block"});const errs2=[];const saves=[];const cloudPatches=[];let reply=null;
  await ctx.route((u)=>/supabase\.co/.test(u.toString()),async(r)=>{
    const u=new URL(r.request().url()),m=r.request().method();
    if(m!=="GET"&&/content_overrides/.test(u.pathname))cloudPatches.push(r.request().postData()||"");
    let body=[];
    if(/\/auth\/v1\/user/.test(u.pathname))body={id:"cccccccc-0000-4000-8000-000000000003",email:"root@test"};
    else if(/\/rest\/v1\/profiles/.test(u.pathname))body=[{id:"cccccccc-0000-4000-8000-000000000003",username:"root",name:"Root",role:"admin"}];
    await r.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify(body)});
  });
  await ctx.route(ORIGIN+"/**",async(r)=>{
    const u=new URL(r.request().url());let pth=decodeURIComponent(u.pathname);if(pth==="/")pth="/index.html";
    if(pth==="/api/admin-save"){const req=JSON.parse(r.request().postData()||"{}");saves.push({req,auth:r.request().headers()["authorization"]});const out=reply(req);await r.fulfill({status:out[0],contentType:"application/json",body:JSON.stringify(out[1])});return;}
    const f=path.join(root,pth);
    if(!fs.existsSync(f)){await r.fulfill({status:404,body:""});return;}
    let data=fs.readFileSync(f);
    if(deployed&&(pth==="/data.js")){const dt=data.toString("utf8");const cur=L.readCard(dt,"",deployed.id);const c=Object.assign(L.splitCard(cur.card).light,{question:deployed.question});data=Buffer.from(L.spliceCard(dt,"",c).dataText);}
    await r.fulfill({status:200,contentType:T[path.extname(f)]||"application/octet-stream",body:data});
  });
  await ctx.addInitScript(()=>{ if(!sessionStorage.getItem("t7")){ sessionStorage.setItem("t7","1"); localStorage.removeItem("folio_admin_v1"); localStorage.removeItem("folio_admin_saved_v1"); localStorage.removeItem("folio_admin_ui_v1"); }
    localStorage.setItem("folio_supa_v1",JSON.stringify({access_token:"mock-token",refresh_token:"mock-refresh",expires_at:Date.now()+3600e3,user:{id:"cccccccc-0000-4000-8000-000000000003",email:"root@test"}})); });
  const q=await ctx.newPage();
  q.on("pageerror",e=>errs2.push("pageerror: "+String(e).slice(0,200)));
  const openFirstCard=async()=>{
    await q.evaluate(()=>{const t=document.querySelector('.admin-tab[data-atab="cards"]'); if(t) t.click();}); await q.waitForTimeout(500);
    if(!(await q.evaluate(()=>!!document.querySelector(".card-edit-single")))){await q.evaluate(()=>{const r=document.querySelector(".admin-card-row .acr-open");if(r)r.click();});}
    await q.waitForSelector(".card-edit-single",{timeout:8000}).catch(()=>{}); await q.waitForTimeout(500);
    return q.evaluate(()=>((document.querySelector(".admin-ed-key")||{}).textContent||"").split(/\s/)[0]);
  };
  await q.goto(ORIGIN+"/#admin",{waitUntil:"load"}); await q.waitForTimeout(1500);
  const id=await openFirstCard();
  const st=async()=>q.evaluate(()=>({btn:!!document.querySelector("#adminSaveCard"),dis:(document.querySelector("#adminSaveCard")||{}).disabled,state:(document.querySelector("#adminSaveState")||{}).textContent||""}));
  const s0=await st();
  check("live origin: a Save button, idle while nothing is edited", !!id && byId[id] && s0.btn && s0.dis===true, id+" "+JSON.stringify(s0));
  const typeQ=async(txt)=>{await q.dblclick('.card-edit-single [data-field="question"]');await q.click('.card-edit-single [data-field="question"]');await q.keyboard.press("End");await q.keyboard.type(txt,{delay:5});await q.waitForTimeout(500);};
  await typeQ(" ZZSAVEZZ");
  const s1=await st();
  check("an edit stays local and arms Save", s1.dis===false && /Unsaved/.test(s1.state) && saves.length===0, JSON.stringify(s1));
  reply=(req)=>[200,{ok:true,commit:"c0ffee",card:Object.assign({},byId[req.id],{question:req.fields.question}),base:"x",changed:["question"],notes:[]}];
  await q.click("#adminSaveCard"); await q.waitForTimeout(1200);
  const s2=await st();
  const sent=saves[0]||{req:{}};
  const wantBase=await L.baseOf(byId[id]);
  check("Save sends { id, fields, base } with the admin's token", sent.req.id===id && /ZZSAVEZZ/.test((sent.req.fields||{}).question||"") && sent.auth==="Bearer mock-token", JSON.stringify(sent.req).slice(0,160));
  check("base is the hash of the card's two lines in the files served", sent.req.base===wantBase, sent.req.base+" vs "+wantBase);
  check("on success: 'Saved, live in about 2 minutes', Save idle", /Saved, live in about 2 minutes/.test(s2.state) && s2.dis===true, JSON.stringify(s2));
  const keep=await q.evaluate((id)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");const m=JSON.parse(localStorage.getItem("folio_admin_saved_v1")||"{}");return {delta:!!((o.cards||{})[id]||{}).question,marker:!!m[id]};},id);
  check("the delta is kept until the deploy carries it, with a saved marker", keep.delta && keep.marker, JSON.stringify(keep));
  check("card edits are never published to content_overrides", !cloudPatches.some(b=>/ZZSAVEZZ|"cards"/.test(b)), cloudPatches.length+" patches");
  // the deploy lands: data.js now carries the edit → the delta and the marker go
  const editedQ=await q.evaluate((id)=>JSON.parse(localStorage.getItem("folio_admin_v1")).cards[id].question,id);
  deployed={id,question:editedQ};
  await q.reload({waitUntil:"load"}); await q.waitForTimeout(1500);
  const gone=await q.evaluate((id)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");const m=JSON.parse(localStorage.getItem("folio_admin_saved_v1")||"{}");return {delta:!!(o.cards||{})[id],marker:!!m[id]};},id);
  check("once the deployed data.js carries it, the delta and marker clear", !gone.delta && !gone.marker, JSON.stringify(gone));
  // 409: main moved on — the newer card is shown, my text kept, and the next Save is based on the newer card
  await openFirstCard();
  await typeQ(" ZZTWOZZ");
  const newer=Object.assign({},byId[id],{question:editedQ,answer:"NEWER ANSWER ZZ"});
  reply=(req)=>[409,{error:"conflict",card:newer,base:"y"}];
  await q.click("#adminSaveCard"); await q.waitForTimeout(1200);
  const c1=await q.evaluate(()=>({panel:!!document.querySelector("#cardSaveConflict"),q:(document.querySelector('.card-edit-single [data-field="question"]')||{}).textContent||"",a:(document.querySelector('.card-edit-single [data-field="answer"]')||{}).textContent||"",dis:(document.querySelector("#adminSaveCard")||{}).disabled}));
  check("409: the comparison is shown, the newer card drawn, my text kept, Save still armed", c1.panel && /ZZTWOZZ/.test(c1.q) && /NEWER ANSWER ZZ/.test(c1.a) && c1.dis===false, JSON.stringify(c1).slice(0,200));
  reply=(req)=>[200,{ok:true,commit:"beef",card:Object.assign({},newer,{question:req.fields.question}),base:"z",changed:["question"],notes:[]}];
  await q.click("#adminSaveCard"); await q.waitForTimeout(1200);
  const last=saves[saves.length-1].req;
  check("…and the second Save is based on the newer card", last.base===await L.baseOf(newer) && /ZZTWOZZ/.test(last.fields.question) && !("answer" in last.fields), JSON.stringify(last).slice(0,160));
  // the fallback: a saved delta half an hour old leaves even if the files never caught up
  await q.evaluate((id)=>{const m=JSON.parse(localStorage.getItem("folio_admin_saved_v1")||"{}");if(m[id])m[id].at=Date.now()-31*60*1000;localStorage.setItem("folio_admin_saved_v1",JSON.stringify(m));},id);
  await q.reload({waitUntil:"load"}); await q.waitForTimeout(1500);
  const fb=await q.evaluate((id)=>{const o=JSON.parse(localStorage.getItem("folio_admin_v1")||"{}");return {delta:!!(o.cards||{})[id],marker:!!JSON.parse(localStorage.getItem("folio_admin_saved_v1")||"{}")[id]};},id);
  check("a saved delta older than half an hour leaves (the files are the authority)", !fb.delta && !fb.marker, JSON.stringify(fb));
  check("live origin: no page errors", errs2.length===0, errs2.join(" | "));
  await ctx.close();
}
check("dev origin never called /api/admin-save", devCalls===0);

check("no console/page errors", errs.length===0, errs.join(" | "));
await b.close();s.close();
console.log("\n"+(fail?fail+" failed":"all passed"));process.exit(fail?1:0);})();
