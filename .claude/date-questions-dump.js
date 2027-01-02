#!/usr/bin/env node
/* Every date question as a reader sees it, one JSON row per line. s = reviewed | clue (written by hand),
   gen | passage (made up by the generator in app.js, and still to be written by hand).
     NODE_PATH=<playwright> node .claude/date-questions-dump.js <out.jsonl>                    */
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");const root=path.join(__dirname,".."),host="http://localhost:1";
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.setDefaultTimeout(240000);p.on("pageerror",e=>console.error(e.message));
await p.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin!==host)return r.abort();const f=path.join(root,u.pathname==="/"?"index.html":decodeURIComponent(u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404});
if(u.pathname==="/app.js"){let a=fs.readFileSync(f,"utf8");
a=a.replace("if (reviewed && fits(reviewed)) return reviewed;","if (reviewed && fits(reviewed)) { window.SRC='reviewed'; return reviewed; }").replace("if (clue && fits(clue)) return clue;","if (clue && fits(clue)) { window.SRC='clue'; return clue; }").replace('if (passage && !passage.startsWith("For ")) return passage;','if (passage && !passage.startsWith("For ")) { window.SRC="passage"; return passage; }').replace("    // Only attach a modifier with a known","    window.SRC='gen';\n    // Only attach a modifier with a known");
return r.fulfill({contentType:"text/javascript",body:a.replace(/\}\)\(\);\s*$/,"window.T={CARDS,worldDateRows,worldDateQuestion,ensureData};})();")})}return r.fulfill({path:f})});
await p.goto(host+"/#home");await p.waitForFunction(()=>!!window.T);
const o=await p.evaluate(async()=>{await T.ensureData("derivativeClues");const o=[];for(const c of T.CARDS)for(const r of T.worldDateRows(c)){if(r.kind)continue;window.SRC="other";let q=T.worldDateQuestion(c,r);o.push({id:c.id,a:c.answer,l:r.label,d:r.answer,t:r.text,c:r.continuation,s:window.SRC,q:q.replace(/<[^>]+>/g,"")})}return o});
fs.writeFileSync(process.argv[2],o.map(x=>JSON.stringify(x)).join("\n")+"\n");console.log(o.length);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
