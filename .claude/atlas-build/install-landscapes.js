/* Assemble the offline Python outputs. node .claude/atlas-build/install-landscapes.js WORK [--install]
   Small content-addressed WebP packs keep the deployed file count and offline reads bounded. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { headerSources, loadManifest, coverageDir, verifyCoverage } = require("./fetch-sources.js");
const work = path.resolve(process.argv[2]), install = process.argv.includes("--install");
const out = path.join(__dirname, "out");
const veg = path.join(out, "vegetation"), fine = path.join(out, "relief-fine");
const dem = coverageDir(work, "dem"), esa = coverageDir(work, "esa");
for (const s of loadManifest()) {
  if (s.rangeManifest) verifyCoverage(s, s.rangeManifest === "dem-ranges.txt" ? dem : esa);
}
const read = (file, dir = work) => JSON.parse(fs.readFileSync(path.join(dir, file + "-keys.json"), "utf8"));
const meta = { format: 1, generated: new Date().toISOString(), generator: "folio atlas-build: install-landscapes.js" };
function pack(name, keys, dir = work) {
  const tiles = {}, parts = [], entries = [];
  let length = 0;
  function flush() {
    if (!length) return;
    const blob = Buffer.concat(parts);
    const id = crypto.createHash("sha256").update(blob).digest("hex").slice(0, 16);
    fs.writeFileSync(path.join(veg, id + ".pack"), blob);
    for (const [key, start, end] of entries) tiles[key] = [id, start, end];
    parts.length = entries.length = length = 0;
  }
  for (const key of keys) {
    const bytes = fs.readFileSync(path.join(dir, "vegetation", name, key + ".webp"));
    if (length + bytes.length > 384 * 1024) flush();
    parts.push(bytes); entries.push([key, length, length + bytes.length]); length += bytes.length;
  }
  flush();
  return tiles;
}
for (const dir of [veg, fine]) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}
const tiles = read("fine", dem);
let bytes = 0;
for (const key of tiles) {
  const file = path.join(dem, "relief-fine", key + ".jpg");
  fs.copyFileSync(file, path.join(fine, key + ".jpg")); bytes += fs.statSync(file).size;
}
const index = { ...meta, sources: headerSources(["copernicus-dem-glo90"]), grid: { cols: 144, rows: 72, degrees: 2.5, size: 1200, rowsFrom: "south" },
  light: { azimuth: 315, altitude: 45 }, encoding: "Greyscale JPEG, Horn hillshade, level ground 180", bytes, count: tiles.length, tiles };
fs.writeFileSync(path.join(fine, "fine.json"), JSON.stringify(index) + "\n");
const { regional, local } = read("vegetation");
const colors = { ...meta, sources: headerSources(["resolve-ecoregions-2017", "ne-10m-glaciated-areas", "chelsa-bio01", "chelsa-bio12", "etopo-2022-60s", "esa-worldcover-2021"]),
  encoding: "960px RGB WebP tiles, south-up keys, [pack, start, endExclusive]. Potential vegetation at 10 and 5 degrees, observed 2021 cover at 15 and 3 degrees. Grey marks missing observations.",
  regional: pack("regional", regional), local: pack("local", local), survey: pack("survey", read("survey", esa), esa), cover: pack("cover", read("cover", esa), esa) };
for (const [sheet, dir] of [["world.webp", work], ["observed.webp", esa]]) fs.copyFileSync(path.join(dir, "vegetation", sheet), path.join(veg, sheet));
fs.writeFileSync(path.join(veg, "vegetation.json"), JSON.stringify(colors) + "\n");
if (install) {
  for (const dir of [veg, fine]) {
    const target = path.join(__dirname, "../../atlas/data", path.basename(dir));
    fs.rmSync(target, { recursive: true, force: true });
    fs.cpSync(dir, target, { recursive: true });
  }
  require("child_process").execFileSync(process.execPath, [path.join(__dirname, "build-credits.js"), "--install"], { stdio: "inherit" });
}
