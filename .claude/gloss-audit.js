#!/usr/bin/env node
/* Offline, never shipped. See docs/glossary-audit.md for the schema and review workflow. */
"use strict";
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { words, lengthIssue } = require("./gloss-length");
const { inspect } = require("./gloss-prose");
const { locationClass, PLACE_TAGS } = require("./atlas-build/build-glossary-places");
const file = path.join(__dirname, "gloss-audit.jsonl");
const reviews = require("./gloss-reviews.json");
const wiki = require("./gloss-wiki.json");
const w = require("./gloss-io").loadGlossary();
const tables = Object.keys(w).sort();
global.window = w;
require("../atlas/data/glossary-places.js");
require("../glossary-wiki.js");
const { ids, windows } = w.ATLAS_GLOSSARY_PLACES;
const noWiki = new Set(w.GLOSSARY_WIKI.no.split("|"));
const G = w.GLOSSARY, A = w.GLOSSARY_ALIASES, T = w.GLOSSARY_TAGS;
const keys = Object.keys(G), cards = require("./card-io").loadCards().cards;
const args = process.argv.slice(2);
const option = key => args.find(a => a.startsWith("--" + key + "="))?.split("=")[1];
const hash = data => crypto.createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 20);
const group = (map, key, value) => (map[key] ||= []).push(value);
const dict = () => Object.create(null);
const pilot = new Set(["Albert_Einstein", "Light-year", "Moon", "Solar_eclipse", "Stonehenge", "René_Descartes", "Discourse_on_the_Method", "Totality_(eclipse)", "Shang_Yang"]);

// Use the site's three passes, case rules and answer map. Capture losing surfaces too.
// Do not execute its enormous regex in Node (see docs/reference.md on check-gloss-links).
const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
function extract(name) {
  const start = app.indexOf("  function " + name + "(");
  const end = app.indexOf("\n  }", start);
  if (start < 0 || end < 0) throw Error("Missing " + name);
  return app.slice(start, app.indexOf("\n", start) < app.indexOf("}", start) ? end + 4 : app.indexOf("\n", start));
}
const claims = dict();
const indexCode = extract("buildGlossIndex").replace("const any = s.toLowerCase();",
  "const any = s.toLowerCase(); claim(any, k);");
const { idx, glossKeyTitle, resolveGlossKey } = new Function("glossSourcesFor", "uGlossParse", "claim",
  ["glossKeyTitle", "isProperCS", "pluralForms", "resolveGlossKey"].map(extract).join("\n") +
  "\n" + indexCode + "\nreturn {idx:buildGlossIndex(), glossKeyTitle, resolveGlossKey};")(
  () => ({ G, A, CS: w.GLOSSARY_CASESENSITIVE }), () => null, (s,k) => (claims[s] ||= new Set()).add(k));
if (!Object.keys(claims).length) throw Error("Glossary registration changed");
const collisions = dict(), destinations = dict(), titles = dict(), answers = dict(), inbound = dict();
const title = k => w.GLOSSARY_TITLES?.[k] || glossKeyTitle(k);
const target = k => noWiki.has(k) ? null : w.GLOSSARY_WIKI.alt[k] || k.replaceAll("_", " ");
const surfaces = new Set([...Object.values(idx.byName), ...Object.values(idx.byNameCS)]);
for (const [s, set] of Object.entries(claims)) if (set.size > 1)
  for (const k of set) group(collisions, k, [s, ...set]);
for (const k of keys) {
  group(titles, title(k).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), k);
  if (target(k)) group(destinations, target(k).toLowerCase(), k);
}
const twins = dict();
for (const map of [titles, destinations]) for (const list of Object.values(map))
  if (list.length > 1) for (const k of list) twins[k] = [...new Set([...(twins[k] || []), ...list])];

// Estimate exposure from distinct card backgrounds and glossary descriptions, before
// collection overrides. Index by first token and prefer the longest matching surface.
const byFirst = dict(), token = /[\p{L}\p{N}_]+/gu;
for (const s of Object.keys(claims)) {
  const first = s.match(/^[\p{L}\p{N}_]+/u);
  if (first) group(byFirst, first[0], s);
}
for (const list of Object.values(byFirst)) list.sort((a,b) => b.length - a.length);
function scan(html, host, skip) {
  const hits = new Set(), plain = (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g," ");
  const lower = plain.toLowerCase();
  for (const m of lower.matchAll(token)) {
    const list = byFirst[m[0]];
    if (!list) continue;
    const s = list.find(s => lower.startsWith(s,m.index) && !/[\p{L}\p{N}_]/u.test(lower[m.index+s.length] || ""));
    if (!s) continue;
    const k = resolveGlossKey(idx,plain.slice(m.index,m.index+s.length));
    if (k && k !== skip) hits.add(k);
  }
  for (const k of hits) group(inbound,k,host);
}
const unmatched = [], ambiguous = [];
for (const c of cards) {
  const answer = String(c.answerText || "").trim().toLowerCase();
  const k = idx.byAnySurface[answer];
  if (!k || !Object.hasOwn(G,k)) unmatched.push([c.id,c.answerText]);
  else {
    group(answers,k,c);
    if (claims[answer]?.size > 1) ambiguous.push([c.id,c.answerText,k,...claims[answer]]);
  }
  scan(c.abstract, c.id, k);
}
for (const k of keys) scan(G[k], k, k);

function subject(tags, win) {
  const kind = tags[0];
  // Most modern countries have only place/geography/history tags.
  if (win?.[2] === "country") return "country";
  if (win?.[2] === "capital") return "capital";
  if (["state","dynasty","empire","kingdom","polity"].includes(kind)) return "state";
  if (["animal","plant","fossil","hominin","era","deity","law","treaty"].includes(kind))
    return ["fossil","hominin"].includes(kind) ? "palaeontology" : kind;
  if (locationClass(tags) === "place") {
    for (const t of ["country","city","capital","archaeology","building","river","island","mountain"])
      if (tags.includes(t)) return t;
    return "geography";
  }
  if (["person","ruler","battle","war","event","institution","text","object","people","culture","practice"].includes(kind)) return kind;
  for (const t of ["prehistory","religion","mythology","biology","astronomy","science","philosophy","technology","art","literature","language","politics","economics","history"])
    if (tags.includes(t)) return t;
  return "general";
}
function screen(k) {
  const tags = T[k] || [], src = w.GLOSSARY_SOURCES[k] || [], aliases = A[k] || [];
  const date = w.GLOSSARY_DATES[k], im = w.GLOSSARY_IMAGES[k], win = windows[k], cls = locationClass(tags);
  const { count, issues } = inspect(G[k], src), n = words(G[k]);
  const flag = (test, name) => { if (test) issues.push(name); };
  const length = lengthIssue(n);
  if (length) issues.push(length);
  const urls = src.map(s => s.match(/https?:\/\/[^\s<>"]+/)?.[0].replace(/\.$/,""));
  flag(urls.some(u => !u || !URL.canParse(u) || !u.startsWith("https://") || /(?:wikipedia\.org|cia\.gov\/the-world-factbook|hal\.science)|^https:\/\/[^/]+\/?$/.test(u)), "checkURL");
  flag(new Set(urls.filter(Boolean)).size < urls.filter(Boolean).length, "duplicateURL");
  flag(src.some(s => !/\[(Open access|Paywalled)\]$/.test(s)), "accessLabel");
  flag(src.filter(s => s.includes("[Paywalled]")).length > src.length/2, "paywall");
  flag(tags.length < 3, "fewTags");
  flag(tags.some(t => !t || t !== t.trim().toLowerCase()) || new Set(tags).size !== tags.length,"tagForm");
  flag(!date && /^(person|ruler|battle|war|event|dynasty|empire)$/.test(tags[0]),"checkDate");
  flag(date && (!/\d/.test(date) || /\b(?:BC|AD)\b/.test(date)), "dateForm");
  flag(!surfaces.has(k), "noSurface");
  flag(aliases.some(a => a.length < 3 || a.trim() !== a) || new Set(aliases).size < aliases.length,"aliasForm");
  flag(collisions[k],"collision"); flag(twins[k],"overlap");
  flag(!target(k),"noWiki"); flag(!wiki[k] || ["broader","section","list","disambig"].includes(wiki[k].s),"checkWiki");
  flag(im && ["title","alt","desc","credit"].some(f => !im[f]?.trim()),"mediaFields");
  flag(im && !im.alt?.trim(),"noAlt");
  flag(im && (!im.src?.startsWith("https://") || !URL.canParse(im.src)),"imageURL");
  flag(im && (im.alt === im.title || /(?:\.jpg|\.png|_|[a-z]\d{3})/i.test(im.alt)),"checkAlt");
  flag(!im && /^(person|ruler|object|animal|plant|building|fossil|technology|city|artefact)$/.test(tags[0]),"visual");
  flag(!win && cls,cls === "place" ? "placeGap" : "groupGap");
  flag(win && !cls,"windowClass");
  flag(win && (!Number.isFinite(win[0]+win[1]) || Math.abs(win[0])>180 || Math.abs(win[1])>90),"coordinates");
  flag(!cls && tags.some(t => PLACE_TAGS.includes(t)),"mixedClass");
  const paired = answers[k] || [];
  flag(paired.some(c => c.tags?.length && c.tags[0] !== tags[0]),"cardKind");
  flag(paired.some(c => date && c.answerDate && /\d{4}/.test(c.answerDate) &&
    (date.match(/\d{4}/g)||[]).some(y => !c.answerDate.includes(y))),"cardDate");
  const bits = [im,ids[k],win,date,aliases.length].map((v,i) => v ? "IPWDA"[i] : "-").join("");
  const digest = hash([...tables.map(t => w[t][k]), ids[k],win,target(k),paired.map(c => c.id)]);
  return { slug:k, title:title(k), category:subject(tags, win), digest, words:n, sentences:count, sources:src.length,
    bits, cards:paired.map(c => c.id), cardDigest:paired.length ? hash(paired) : null,
    flags:issues, mentions:inbound[k]?.length || 0 };
}
const rows = keys.sort().map(screen);
const prior = new Map(), batches = dict();
if (fs.existsSync(file)) for (const line of fs.readFileSync(file,"utf8").trim().split("\n")) {
  const old = JSON.parse(line);
  if (prior.has(old[0]) || !old[2]) throw Error("Duplicate or unbatched: " + old[0]);
  prior.set(old[0],old);
  group(batches,old[2],old[0]);
}
function priority(r) {
  if (r.flags.some(f => ["fewSources","badRef","unused","underThree","overFive","malformed"].includes(f))) return 0;
  if (r.flags.some(f => ["uncited","checkURL","windowClass","coordinates","imageURL"].includes(f))) return 1;
  if (r.flags.some(f => ["placeGap","visual","short","long"].includes(f))) return 2;
  return 3;
}
const groups = dict();
for (const r of rows) {
  r.batch = pilot.has(r.slug) ? "pilot" : prior.get(r.slug)?.[2];
  if (!r.batch) group(groups,r.category,r);
}
for (const [category,list] of Object.entries(groups)) {
  list.sort((a,b) => priority(a)-priority(b));
  // Balance a new subject once. Later additions fill its existing batches first.
  let i = 1;
  const fresh = !batches[category + "-001"];
  const n = Math.ceil(list.length/40);
  const size = () => fresh ? Math.floor(list.length/n) + Number(i <= list.length % n) : 40;
  for (const r of list) {
    const batch = () => category + "-" + String(i).padStart(3,"0");
    while ((batches[batch()]?.length || 0) >= size()) i++;
    const name = batch();
    r.batch = name;
    group(batches,name,r.slug);
  }
}
const fields = ["description","facts","citations","links","wiki","image","imageCheck","atlas","window","date","tags","aliases","cards","related"];
const totals = dict(), distribution = dict(), changes = [], lines = [];
let complete = 0, pending = 0;
for (const r of rows) {
  const k = r.slug, rev = reviews[k], old = prior.get(k);
  const line = [k,r.category,r.batch,r.digest,r.words,r.sentences,r.sources,r.bits,r.cards,r.flags];
  lines.push(JSON.stringify(line));
  if (!old || JSON.stringify(old) !== JSON.stringify(line)) changes.push([old ? "changed" : "new", k, ...r.flags.filter(f => !old?.[9]?.includes(f))]);
  const stale = rev && (rev.digest !== r.digest || (rev.cardDigest ?? null) !== r.cardDigest);
  if (rev) {
    if (stale) changes.push(["stale review",k]);
    else if (rev.status === "complete") {
      if (w.GLOSSARY_SOURCES[k].filter(s => s.includes("[Open access]")).length <= r.sources / 2 ||
          rev.reassessment || !rev.reviewedOn || !rev.notes || !rev.action || rev.issues?.length ||
          fields.some(f => !["ok","improved","na"].includes(rev[f])) ||
          ["description","facts","citations","links","image","atlas","tags","aliases"].some(f => rev[f] === "na") ||
          (r.bits.includes("I") && rev.imageCheck === "na") || (r.bits.includes("W") && rev.window === "na") ||
          (r.bits.includes("D") && rev.date === "na") || (r.cards.length && rev.cards === "na") ||
          r.flags.some(f => ["empty","underThree","overFive","uncited","badRef","unused","fewSources","short","long","malformed","fewTags"].includes(f)))
        throw Error("Incomplete review marked complete: " + k);
      complete++;
    } else pending++;
  }
  if (rev?.reassessment) r.reassessment = rev.reassessment;
  if (rev) {
    r.date = w.GLOSSARY_DATES[k] || null;
    r.cardDates = (answers[k] || []).map(c => [c.id, c.answerDate || null]);
  }
  r.status = stale ? "stale" : rev?.status || "screened";
  for (const f of r.flags) totals[f] = (totals[f]||0)+1;
  distribution[r.sentences] = (distribution[r.sentences]||0)+1;
}
for (const k of new Set([...prior.keys(),...Object.keys(reviews)])) if (!Object.hasOwn(G,k)) changes.push(["removed",k]);
if (args.includes("--write")) fs.writeFileSync(file,lines.join("\n")+"\n");
if (option("out")) fs.writeFileSync(option("out"),JSON.stringify({rows,changes,unmatched,ambiguous,collisions,twins,inbound}));
if (args.includes("--check") && changes.length) { console.error(changes.slice(0,30)); process.exitCode = 1; }
const count = f => rows.filter(f).length;
console.log({terms:rows.length,batches:new Set(rows.map(r=>r.batch)).size,complete,pending,changes:changes.length,
  cards:cards.length,unmatched:unmatched.length,ambiguous:ambiguous.length,pairedTerms:count(r=>r.cards.length),
  images:count(r=>r.bits.includes("I")),windows:count(r=>r.bits.includes("W")),pins:count(r=>r.bits.includes("P")),
  pinOnly:count(r=>r.bits.includes("P-")),windowOnly:count(r=>r.bits.includes("-W")),
  noDate:count(r=>!r.bits.includes("D")),noAliases:count(r=>!r.bits.includes("A")),
  zeroMentions:count(r=>!r.mentions),oneMention:count(r=>r.mentions===1), distribution,totals});
if (option("batch")) for (const r of rows.filter(r=>r.batch===option("batch"))) console.log(r.slug,r.digest,r.status,r.words,r.sentences,r.flags.join(","));
