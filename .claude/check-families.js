#!/usr/bin/env node
/* check-families.js — families.js, the shared family trees (2026-12-12; docs/family-trees.md). Run in CI; no network.

   Proves, for every family: a title, a people table of slug ids each with a name, relations (parents / adopted / grandparents) that
   name people of the SAME family and never the person themself, no one their own ancestor, no unknown key, every glossary key `k`
   present in glossary.js, unions between two people of the family of kind married | partner, notes about people of the family,
   at least one source, and each person's `src` (indices of the family's sources) in range and unique. And for every card: its light `family` pointer is "<family>:<person>" and resolves, and no card still carries
   the old object form of 2026-12-10 (a tree of its own, which is what this file exists to stop).

   Usage: node .claude/check-families.js            # exit 1 on any fault
          node .claude/check-families.js --list     # also print each family's people and the cards that point at them */
const path = require("path"), fs = require("fs");
const ROOT = path.join(__dirname, "..");
const read = (f, name) => { const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, f), "utf8"))(w); return w[name]; };
const FAM = read("families.js", "FAMILIES");
const G = read("glossary.js", "GLOSSARY");
const { cards } = require("./card-io.js").loadCards();
const faults = [];
const bad = (m) => faults.push(m);
const PERSON_KEYS = new Set(["n", "k", "parents", "adopted", "grandparents", "doubt", "full", "note", "src", "life"]);
const FAMILY_KEYS = new Set(["title", "people", "unions", "notes", "sources"]);
if (!FAM || typeof FAM !== "object") { console.error("families.js: window.FAMILIES missing"); process.exit(1); }
for (const fid of Object.keys(FAM)) {
  const F = FAM[fid], at = "families." + fid;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fid)) bad(at + ": the family id is not a lower-case slug");
  for (const k of Object.keys(F)) if (!FAMILY_KEYS.has(k)) bad(at + ": unknown key " + k);
  if (!String(F.title || "").trim()) bad(at + ": no title");
  const P = F.people || {};
  if (!Object.keys(P).length) bad(at + ": no people");
  for (const id of Object.keys(P)) {
    const p = P[id], pa = at + "." + id;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) bad(pa + ": the person id is not a lower-case slug");
    for (const k of Object.keys(p)) if (!PERSON_KEYS.has(k)) bad(pa + ": unknown key " + k);
    if (!String(p.n || "").trim()) bad(pa + ": no name");
    if (p.k != null && !(p.k in G)) bad(pa + ": glossary key " + p.k + " is not in glossary.js");
    for (const rel of ["parents", "adopted", "grandparents"]) {
      if (p[rel] == null) continue;
      if (!Array.isArray(p[rel]) || !p[rel].length) { bad(pa + ": " + rel + " is not a non-empty list"); continue; }
      if (new Set(p[rel]).size !== p[rel].length) bad(pa + ": " + rel + " repeats a name");
      for (const r of p[rel]) { if (r === id) bad(pa + ": is their own " + rel); else if (!P[r]) bad(pa + ": " + rel + " names " + r + ", who is not in the family"); }
    }
    if (Array.isArray(p.parents) && p.parents.length > 2) bad(pa + ": more than two parents");
    for (const f of ["doubt", "full"]) if (p[f] != null && p[f] !== true) bad(pa + ": " + f + " is true or absent");
    if (p.doubt && !p.parents) bad(pa + ": doubt with no parents");
    if (p.note != null && !String(p.note).trim()) bad(pa + ": an empty note");
    if (p.life != null) {   // a real person's years (2026-12-19): whole years, never 0, birth before death, nothing else
      const L = p.life, yr = (v) => v == null || (Number.isInteger(v) && v !== 0);
      if (typeof L !== "object" || Object.keys(L).some((k) => !["b", "d", "c", "ac", "age"].includes(k))) bad(pa + ": life holds an unknown key");
      else if (!yr(L.b) || !yr(L.d) || (L.b == null && L.d == null)) bad(pa + ": life needs a birth or death year, whole and never 0");
      else if (L.b != null && L.d != null && L.d < L.b) bad(pa + ": life dies before it is born");
      else if (L.age != null && (!Number.isInteger(L.age) || L.age < 0 || L.b == null || L.d == null)) bad(pa + ": life's age wants both years");
    }
    // src: the family sources whose cited passage names this person, drawn as markers behind the name (2026-12-15)
    if (p.src != null) {
      const n = Array.isArray(F.sources) ? F.sources.length : 0;
      if (!Array.isArray(p.src) || !p.src.length) bad(pa + ": src is a non-empty list of source indices or absent");
      else p.src.forEach((i, j) => { if (!Number.isInteger(i) || i < 0 || i >= n) bad(pa + ": src[" + j + "] = " + i + " is no index of the family's sources"); else if (p.src.indexOf(i) !== j) bad(pa + ": src names source " + i + " twice"); });
    }
  }
  // no one is their own ancestor
  const up = (id) => [].concat(P[id].parents || [], P[id].adopted || [], P[id].grandparents || []).filter((x) => P[x]);
  for (const id of Object.keys(P)) {
    const seen = new Set(), stack = up(id).slice();
    while (stack.length) { const x = stack.pop(); if (x === id) { bad(at + "." + id + ": is their own ancestor"); break; } if (seen.has(x)) continue; seen.add(x); stack.push(...up(x)); }
  }
  const pairs = new Set();
  (F.unions || []).forEach((u, i) => {
    const ua = at + ".unions[" + i + "]";
    if (!P[u.a] || !P[u.b]) bad(ua + ": names someone not in the family");
    if (u.a === u.b) bad(ua + ": a union with oneself");
    if (u.kind !== "married" && u.kind !== "partner") bad(ua + ": kind is married or partner");
    const key = [u.a, u.b].sort().join("|"); if (pairs.has(key)) bad(ua + ": the same couple twice"); pairs.add(key);
  });
  (F.notes || []).forEach((n, i) => {
    if (!String(n.text || "").trim()) bad(at + ".notes[" + i + "]: no text");
    if (!Array.isArray(n.about) || !n.about.length) bad(at + ".notes[" + i + "]: about names no one");
    else n.about.forEach((x) => { if (!P[x]) bad(at + ".notes[" + i + "]: about names " + x + ", who is not in the family"); });
  });
  if (!Array.isArray(F.sources) || !F.sources.length) bad(at + ": no sources");
}
const by = {};
for (const c of cards) {
  if (c.family == null) continue;
  if (typeof c.family !== "string") { bad(c.id + ": `family` is a tree of its own — move it into families.js and point at it (\"<family>:<person>\")"); continue; }
  const m = c.family.match(/^([^:]+):([^:]+)$/);
  if (!m) { bad(c.id + ": `family` is not \"<family>:<person>\""); continue; }
  if (!FAM[m[1]]) bad(c.id + ": family " + m[1] + " is not in families.js");
  else if (!FAM[m[1]].people[m[2]]) bad(c.id + ": " + m[2] + " is not a person of " + m[1]);
  (by[c.family] = by[c.family] || []).push(c.id);
}
if (process.argv.includes("--list")) {
  for (const fid of Object.keys(FAM)) {
    console.log(fid + " — " + FAM[fid].title + " (" + Object.keys(FAM[fid].people).length + " people)");
    for (const id of Object.keys(FAM[fid].people)) if (by[fid + ":" + id]) console.log("  " + id.padEnd(22) + by[fid + ":" + id].join(" ") + (FAM[fid].people[id].full ? "  (researched)" : ""));
  }
}
if (faults.length) { console.error(faults.length + " fault(s) in the family trees:\n  " + faults.join("\n  ")); process.exit(1); }
console.log("check-families: " + Object.keys(FAM).length + " families, " + Object.values(FAM).reduce((s, f) => s + Object.keys(f.people).length, 0) + " people, " + Object.values(by).reduce((s, l) => s + l.length, 0) + " cards pointing in — OK");
