#!/usr/bin/env node
"use strict";
// node .claude/review-card-images.js gr-001:gr-100 [rm-050 ...] [--replace]
// Output is a review queue. Never publish an unverified name match.
const { api } = require("./image-api");
const { suggest, meta } = require("./suggest-image");
const { usable } = require("./fetch-images");
const { setTimeout: sleep } = require("node:timers/promises");

function selected(args, c) {
  if (c.video?.src || c.map || c.flagCard || c.drawCard || (c.image?.src && !args.includes("--replace"))) return false;
  return args.some(arg => {
    const [first, last] = arg.split(":");
    if (!last) return first === c.id;
    const [prefix, n] = c.id.split("-");
    return [first, last].every(v => v.startsWith(prefix + "-")) &&
      +first.split("-")[1] <= +n && +n <= +last.split("-")[1];
  });
}
async function pageImages(cards) {
  const keys = cards.map(c => c.wiki).filter(Boolean);
  if (!keys.length) return new Map();
  const { query } = await api("en.wikipedia.org", {
    action: "query", prop: "pageimages", piprop: "name", pilicense: "free",
    pilimit: "25", redirects: "1", titles: keys.join("|")
  });
  const redirects = new Map((query.redirects || []).map(x => [x.from, x.to]));
  const normal = new Map((query.normalized || []).map(x => [x.from, x.to]));
  const files = new Map(query.pages.filter(p => p.pageimage).map(p => [p.title, "File:" + p.pageimage]));
  const info = await meta([...new Set(files.values())]);
  const out = new Map();
  for (const key of keys) {
    const name = normal.get(key) || key;
    const f = info[files.get(redirects.get(name) || name)];
    if (f && usable(f) === "ok") out.set(key, f);
  }
  return out;
}
async function review(args) {
  const { cards } = require("./card-io").loadCards();
  const todo = cards.filter(c => selected(args, c));
  const used = new Set(cards.map(c => c.image?.src).filter(Boolean));
  for (let i = 0; i < todo.length; i += 25) {
    const batch = todo.slice(i, i + 25);
    let leads = new Map();
    try { leads = await pageImages(batch); } catch (e) { console.warn("Page images deferred:", e.message); }
    for (const c of batch) {
      const subject = c.answerText || c.answer;
      let candidates = [leads.get(c.wiki)].filter(f => f && !used.has(f.url) && !used.has(f.thumb));
      let error;
      if (!candidates.length) {
        try { candidates = (await suggest(subject)).filter(f => !used.has(f.url) && !used.has(f.thumb)); }
        catch (e) { error = e.message; }
      }
      console.log(JSON.stringify({ id: c.id, subject, current: c.image?.src, candidates, error }));
      await sleep(350);
    }
  }
}
module.exports = { review, selected };
if (require.main === module) review(process.argv.slice(2)).catch(e => { console.error(e); process.exitCode = 1; });
