#!/usr/bin/env node
/* check-biomes.js — the gate for the biome land tint (2026-12-05; build-biomes.js).

     node .claude/atlas-build/check-biomes.js [dir] [--max-bytes N]      zero-dependency, what CI runs

   biomes.json parses and names complete sources (§2.10a), the very entries sources.json pins; its 17 class names; B0 is an 8-bit greyscale PNG of
   the size it says (read from its IHDR); every listed tile is on disk as an 8-bit greyscale PNG of 1000 × 1000 with a key inside the 36 × 18 grid;
   nothing is on disk that the index omits; the byte counts match; the layer stays within its budget (6 MB by default: the measured 3.1 MB build with
   room for a re-encode). */
"use strict";
const fs = require("fs"), path = require("path");
const { headerSources } = require("./fetch-sources.js");

const argv = process.argv.slice(2);
const flag = (f, d) => { const i = argv.indexOf(f); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const DIR = argv.find((a, i) => !a.startsWith("--") && argv[i - 1] !== "--max-bytes") || path.join(__dirname, "..", "..", "atlas", "data", "biomes");
const maxBytes = Number(flag("--max-bytes", 6 * 1024 * 1024));
let pass = 0, fail = 0;
const ok = (m, d) => { pass++; console.log(`  \x1b[32mok\x1b[0m    ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };
const bad = (m, d) => { fail++; console.log(`  \x1b[31mFAIL\x1b[0m  ${m}${d ? "  \x1b[2m" + d + "\x1b[0m" : ""}`); };
const check = (c, m, d) => (c ? ok(m, d) : bad(m, d));
/* a PNG's IHDR: width, height, bit depth, colour type */
function pngInfo(b) {
  if (b.length < 33 || b.readUInt32BE(0) !== 0x89504e47 || b.toString("latin1", 12, 16) !== "IHDR") return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), depth: b[24], type: b[25] };
}

console.log(`\ncheck-biomes: ${path.relative(process.cwd(), DIR)}\n`);
const index = JSON.parse(fs.readFileSync(path.join(DIR, "biomes.json"), "utf8"));
{
  const REQ = ["id", "name", "version", "url", "licence", "licenceUrl", "attribution", "retrieved", "sha256"];
  const missing = []; (index.sources || []).forEach((s) => REQ.forEach((k) => { if (!s[k]) missing.push(`${s.id || "?"}.${k}`); }));
  check(index.sources && index.sources.length === 2 && !missing.length, "the sources block is complete (§2.10a)", missing.join(", ") || (index.sources || []).map((s) => s.id + " " + s.licence).join(", "));
  let pinned = null; try { pinned = JSON.stringify(headerSources(["resolve-ecoregions-2017", "ne-10m-glaciated-areas"])); } catch (e) { pinned = String(e); }
  check(JSON.stringify(index.sources) === pinned, "…and it is exactly what sources.json pins");
  check(Array.isArray(index.classes) && index.classes.length === 17, "17 classes (0 no data, 1–14 biomes, 15 ice, 16 rock and ice)", (index.classes || []).length);
}
let total = 0;
{
  const b = fs.readFileSync(path.join(DIR, index.b0.file)), i = pngInfo(b); total += b.length;
  check(i && i.width === index.b0.width && i.height === index.b0.height && i.width === 2 * i.height && i.depth === 8 && i.type === 0, "B0 is an 8-bit greyscale PNG of " + index.b0.width + " × " + index.b0.height, JSON.stringify(i));
  check(b.length === index.b0.bytes, "B0's byte count matches the index", b.length);
}
{
  const T = index.tiles, keys = new Set(), wrong = [], missing = [];
  check(T.cols === 36 && T.rows === 18 && T.deg === 10 && T.size === 1000 && T.rowsFrom === "south", "the grid is 36 × 18 tiles of 10° at 1000² texels, rows from the south");
  let bytes = 0;
  for (const t of T.list) {
    const m = /^(\d+)-(\d+)$/.exec(t.key); keys.add(t.key);
    if (!m || +m[1] >= T.cols || +m[2] >= T.rows) { wrong.push(t.key + " outside the grid"); continue; }
    const f = path.join(DIR, T.dir, t.key + ".png");
    if (!fs.existsSync(f)) { missing.push(t.key); continue; }
    const b = fs.readFileSync(f), i = pngInfo(b); bytes += b.length;
    if (!i || i.width !== T.size || i.height !== T.size || i.depth !== 8 || i.type !== 0) wrong.push(t.key + " " + JSON.stringify(i));
    else if (b.length !== t.bytes) wrong.push(t.key + " bytes " + b.length + " ≠ " + t.bytes);
  }
  total += bytes;
  check(!missing.length, "every listed tile is on disk", missing.length + " missing" + (missing.length ? ": " + missing.slice(0, 5).join(", ") : ""));
  check(!wrong.length, "every tile is an 8-bit greyscale PNG of 1000 × 1000 with its byte count", wrong.slice(0, 5).join("; "));
  check(T.count === T.list.length && bytes === T.bytes, "the count and the bytes match the index", T.list.length + " tiles, " + bytes + " B");
  const extra = fs.readdirSync(path.join(DIR, T.dir)).filter((f) => !keys.has(f.replace(/\.png$/, "")));
  const extraTop = fs.readdirSync(DIR).filter((f) => ![index.b0.file, "biomes.json", T.dir].includes(f));
  check(!extra.length && !extraTop.length, "nothing on disk that the index omits", extra.concat(extraTop).slice(0, 5).join(", "));
}
check(total <= maxBytes && total === index.totalBytes, "the layer is within its budget and matches its total", (total / 1048576).toFixed(2) + " MB of " + (maxBytes / 1048576).toFixed(0));
console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
