"use strict";
// One cache for all image discovery tools. Failures are never search results.
// A server cooldown also applies to the next card and the next invocation.
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { setTimeout: sleep } = require("node:timers/promises");
const headers = { "User-Agent": "FolioImagePass/1.0 (https://github.com/Pokfus/folio; study site content pass)", Accept: "application/json" };
const dir = path.join(__dirname, "image-cache", "responses");
function read(file) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
}
function write(file, value) {
  const tmp = file + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(value));
  fs.renameSync(tmp, file);
}
function retryDelay(value, now) {
  if (!value) return 0;
  if (/^\d+$/.test(value)) return Number(value) * 1000;
  return Math.max(0, (Date.parse(value) || 0) - now);
}
async function requestJSON(url, cache = dir) {
  fs.mkdirSync(cache, { recursive: true });
  const host = new URL(url).hostname;
  const file = path.join(cache, crypto.createHash("sha256").update(url).digest("hex") + ".json");
  const cooldown = path.join(cache, host + ".json");
  const old = read(file);
  if (old && old.expires > Date.now()) return old.data;
  for (let attempt = 0; ; attempt++) {
    const until = read(cooldown);
    if (until > Date.now()) throw Error(host + " paused until " + new Date(until).toISOString());
    let delay = 1000 * (2 ** attempt), failure, temporary = true;
    try {
      const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (r.ok) {
        const data = await r.json();
        if (!data.error) {
          write(file, { expires: Date.now() + 7 * 86400000, data });
          return data;
        }
        temporary = ["maxlag", "ratelimited", "cirrussearch-too-busy-error"].includes(data.error.code);
        failure = Error(host + " " + data.error.code);
      } else {
        temporary = r.status === 429 || r.status >= 500;
        failure = Error(host + " HTTP " + r.status);
        await r.body?.cancel();
      }
      delay = Math.max(delay, retryDelay(r.headers.get("Retry-After"), Date.now()));
    } catch (e) { failure = e; }
    if (!temporary || delay > 5000 || attempt === 2) {
      if (temporary || /HTTP 403$/.test(failure.message)) write(cooldown, Date.now() + Math.max(delay, 60000));
      throw failure;
    }
    write(cooldown, Date.now() + delay);
    await sleep(delay + 25);
  }
}
function api(host, params) {
  const qs = new URLSearchParams({ format: "json", formatversion: "2", ...params });
  return requestJSON(`https://${host}/w/api.php?${qs}`);
}
module.exports = { api, requestJSON, retryDelay };
