/* Check the packed tint tiles without a browser or native image dependencies. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto"), assert = require("assert/strict");
const { headerSources } = require("./fetch-sources.js");
const root = path.join(__dirname, "../../atlas/data/vegetation");
const read = (file) => fs.readFileSync(path.join(root, file));
const idx = JSON.parse(read("vegetation.json"));
assert.deepEqual(idx.sources, headerSources(["resolve-ecoregions-2017", "ne-10m-glaciated-areas", "chelsa-bio01", "chelsa-bio12", "etopo-2022-60s", "esa-worldcover-2021"]));
function webp(b, w, h) {
  assert.equal(b.toString("ascii", 0, 4), "RIFF");
  assert.equal(b.readUInt32LE(4) + 8, b.length);
  assert.equal(b.toString("ascii", 8, 16), "WEBPVP8 ");
  assert.equal(b.readUInt16LE(26), w); assert.equal(b.readUInt16LE(28), h);
}
for (const sheet of ["world.webp", "observed.webp"]) webp(read(sheet), 2880, 1440);
const packs = new Map();
for (const [grid, cols] of [["regional", 36], ["local", 72], ["survey", 24], ["cover", 120]]) {
  const tiles = Object.entries(idx[grid]);
  assert.ok(tiles.length, grid);
  for (const [key, [id, start, end]] of tiles) {
    const [x, y] = key.split("-").map(Number);
    assert.ok(/^\d+-\d+$/.test(key) && x < cols && y < cols / 2, key);
    assert.match(id, /^[0-9a-f]{16}$/);
    if (!packs.has(id)) {
      const buf = read(id + ".pack");
      assert.equal(crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16), id);
      assert.ok(buf.length <= 384 * 1024);
      packs.set(id, buf);
    }
    const pack = packs.get(id);
    assert.ok(start >= 0 && end <= pack.length && end > start);
    webp(pack.subarray(start, end), 960, 960);
  }
  console.log(grid, tiles.length);
}
const esa = idx.sources.find(s => s.id === "esa-worldcover-2021");
const manifest = fs.readFileSync(path.join(__dirname, "esa-ranges.txt"));
assert.equal(crypto.createHash("sha256").update(manifest).digest("hex"), esa.sha256);
const cover = new Set(), survey = new Set();
for (const row of manifest.toString().trimEnd().split("\n")) {
  const [, ns, lat, ew, lon] = /^([NS])(\d{2})([EW])(\d{3}) /.exec(row);
  const x = (180 + (ew === "E" ? 1 : -1) * lon) / 3, y = (90 + (ns === "N" ? 1 : -1) * lat) / 3;
  cover.add(x + "-" + y);
  survey.add(Math.floor(x / 5) + "-" + Math.floor(y / 5));
}
assert.equal(cover.size, 2651);
assert.deepEqual(new Set(Object.keys(idx.cover)), cover);
assert.deepEqual(new Set(Object.keys(idx.survey)), survey);
assert.equal(Object.keys(idx.local).length, 1445);
for (const tile of require("../../atlas/data/biomes/biomes.json").tiles.list) assert.ok(idx.regional[tile.key], tile.key);
assert.equal(fs.readdirSync(root).length, packs.size + 3);
console.log("Verified", packs.size, "vegetation packs");
