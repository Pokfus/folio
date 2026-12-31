"use strict";
// Use the site's date citation resolver, including administrator overrides and
// sources identified only by dates in their title.
const fs = require("fs"), path = require("path");
const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const start = app.indexOf("const DATE_CITE_STOP = "), stop = app.indexOf("/* ---------- END DATE LINE CITATIONS ---------- */", start);
if (start < 0 || stop < 0) throw Error("Missing date citation resolver");
const resolve = new Function("cardSources", app.slice(start, stop) + "\nreturn dateLineRowCites;")(c => c.sources || []);

// Visit the same fields when reading and renumbering. A family graph's own
// bibliography and generated border credits are appended by the renderer.
function visit(c, number, edit) {
  function field(obj, key) {
    if (!obj || typeof obj[key] !== "string") return;
    const value = obj[key].replace(/data-fn="(\d+)"/g, (_, n) => 'data-fn="' + number(+n) + '"');
    if (edit) obj[key] = value;
  }
  function numbers(arr) {
    if (Array.isArray(arr)) arr.forEach((v, i) => {
      if (!Number.isInteger(v)) return;
      const n = number(v);
      if (edit) arr[i] = n;
    });
  }
  field(c, "abstract");
  field(c.image, "desc");
  field(c.locator, "note");
  for (const w of c.why || []) field(w, "a");
  const e = c.example;
  if (e) {
    field(e, "intro"); field(e, "note");
    if (e.table) for (const r of [e.table.head, ...(e.table.rows || [])]) {
      if (Array.isArray(r)) r.forEach((_, i) => field(r, i));
    }
  }
  if (c.overview) for (const o of [c.overview, ...(c.overview.sides || [])]) {
    Object.values(o.cite || {}).forEach(numbers);
  }
  numbers(c.family?.cite);
  (c.dateCites || []).forEach(numbers);
}
function references(c) {
  const used = new Set();
  visit(c, n => { used.add(n); return n; }, false);
  if (c.answerDate && used.size < (c.sources || []).length) {
    for (const row of resolve(c, c.answerDate)) row.nums.forEach(n => used.add(n));
  }
  return used;
}
function prune(c) {
  if (!Array.isArray(c.sources)) return 0;
  const used = references(c), index = new Map();
  for (const n of used) if (n < 1 || n > c.sources.length) throw Error(c.id + ": invalid citation " + n);
  const kept = c.sources.filter((s, i) => {
    if (!used.has(i + 1)) return false;
    index.set(i + 1, index.size + 1);
    return true;
  });
  const removed = c.sources.length - kept.length;
  if (removed) {
    visit(c, n => index.get(n), true);
    c.sources = kept;
  }
  return removed;
}
module.exports = { references, prune };
