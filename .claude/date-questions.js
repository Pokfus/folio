#!/usr/bin/env node
/* Writing the date questions by hand. Run date-questions-dump.js first, then:
     node .claude/date-questions.js show <dump.jsonl> gr 31 60    the cards still to write, with their rows and text
     node .claude/date-questions.js put <batch.txt>               store them in derivative-clues.js (REVIEWED_DATES)
   A batch line is  gr-001|Era|The @ lasted through {Era}, ...    @ is the card's name ([name] for another form of it),
   {Label} the blank, {Label#2} the second date under one label. 20 to 34 words, one sentence, the name once, no
   brackets or dashes, never ending on the blank. Say only what the card says. Dump again afterwards: a row
   that is still "gen" was refused, so the reader would not see it. */
if (process.argv[2] === "show") { process.argv.splice(2, 1); show(); } else if (process.argv[2] === "put") { process.argv.splice(2, 1); put(); } else { console.error("show or put"); process.exit(1); }
function show() {
global.window={};const io=require('./card-io.js');const c=io.loadCards();const A=Array.isArray(c)?c:c.cards||window.CARD_DATA;const B=Object.fromEntries(A.map(x=>[x.id,x]));
const f=s=>(s||'').replace(/<sup.*?<\/sup>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ');
const L=require('fs').readFileSync(process.argv[2],'utf8').trim().split('\n').map(JSON.parse);const [lo,hi]=[+process.argv[4],+process.argv[5]];const by={};
for(const x of L){const [p,n]=x.id.split('-');if(p!==process.argv[3]||+n<lo||+n>hi)continue;(by[x.id]=by[x.id]||[]).push(x)}
for(const id in by){if(!by[id].some(x=>x.s!=='reviewed'&&x.s!=='clue'))continue;const k=B[id];console.log('\n## '+id+' '+k.answer+'\nQ '+f(k.question));for(const x of by[id])console.log('- '+x.l+' | '+x.d+' | '+x.t+(x.c?' / '+x.c:'')+(x.s==='reviewed'||x.s==='clue'?' (DONE)':''));
const ss=f(k.abstract).split(/(?<=[.])\s+(?=[A-Z‘“])/);const keys=by[id].flatMap(x=>[...(x.d.match(/\d{2,}/g)||[]),...(x.l+' '+x.t).split(/\W+/).filter(w=>w.length>5)]);console.log('A '+ss.filter((s,i)=>i<1||keys.some(w=>s.includes(w))).slice(0,7).join(' '))}
}
function put() {
const fs=require('fs');const F=require('path').join(__dirname,'..','derivative-clues.js');let d=fs.readFileSync(F,'utf8');const by={};
for(const l of fs.readFileSync(process.argv[2],'utf8').trim().split('\n')){const [id,,...t]=l.split('|');(by[id]=by[id]||[]).push(t.join('|'))}
const a=d.indexOf('const REVIEWED_DATES = {\n')+25,e=d.indexOf('\n  };',a);const lines=d.slice(a,e).split('\n');
for(const id in by){const k='    "'+id+'": ';const i=lines.findIndex(l=>l.startsWith(k));
if(i<0)lines.push(k+JSON.stringify(by[id])+',');else{const old=JSON.parse(lines[i].slice(k.length).replace(/,$/,''));lines[i]=k+JSON.stringify([...old,...by[id].filter(t=>!old.includes(t))])+','}}
for(let i=0;i<lines.length-1;i++)if(!lines[i].endsWith(',')&&/\]$/.test(lines[i]))lines[i]+=',';
fs.writeFileSync(F,d.slice(0,a)+lines.join('\n')+d.slice(e));
}
