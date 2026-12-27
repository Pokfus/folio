/* English glossary only. Keep the card splitter and the ten-sentence card rule intact. */
"use strict";
const { pieces } = require("./split-abstract.js");
const MIN = 3, MAX = 5;
const app = require("node:fs").readFileSync(require.resolve("../app.js"), "utf8");
const target = /const GLOSS_SRC_TARGET = (\d+);/.exec(app);
if (!target) throw Error("Missing GLOSS_SRC_TARGET");
const MIN_SOURCES = +target[1];
const marker = /<sup class="fn" data-fn="(\d+)"><\/sup>/g;

function sentences(html) {
  // Retain footnotes. A cited stop after e.g. "Jr." is unambiguous even when
  // the card splitter would normally hold the abbreviation across a space.
  const text = String(html || "")
    // Punctuation in italic titles such as “Avanti! was the daily newspaper”.
    .replace(/([!?])(?=<\/i>(?:<\/b>)?\s+\p{Ll})/gu, p => p === "!" ? "\uE100" : "\uE101")
    .replace(/<(?!\/?sup\b)[^>]+>/gi, "")
    .replace(/&nbsp;|\s+/gi, " ").trim()
    .replace(/\b(?:c|ca|r|no)\.(?= ?\d)|\b(?:e\.g|i\.e)\./gi, s => s.replaceAll(".", "\uE102"))
    .replace(/(?:\b[ap]\.m|\bCo|&c)\.(?= \p{Ll})|\bInc\. v\.(?= \p{Lu})|\b\p{Lu}\.(?= [‘“"]\p{Lu})/gu,
      s => s.replaceAll(".", "\uE102"))
    .replace(/([.!?][’”"')]*)(\s*(?:<sup class="fn" data-fn="\d+"><\/sup>\s*)+)/g,
      (_, stop, notes) => stop + notes.trim() + "\n");
  return text.split("\n").flatMap(t => pieces(t.trim()))
    .map(s => s.trim().replaceAll("\uE102", ".").replaceAll("\uE100", "!").replaceAll("\uE101", "?")).filter(Boolean);
}

function inspect(html, sources) {
  const parts = sentences(html), issues = [], refs = new Set();
  if (!parts.length) issues.push("empty");
  else if (parts.length < MIN) issues.push("underThree");
  if (parts.length > MAX) issues.push("overFive");
  if (parts.some(s => !/<sup class="fn" data-fn="\d+"><\/sup>$/.test(s))) issues.push("uncited");
  if (/<\/?sup\b|data-fn/i.test(String(html).replace(marker, "").replace(/<sup>[^<]*<\/sup>/gi, ""))) issues.push("malformed");
  for (const [, n] of String(html).matchAll(marker)) refs.add(+n);
  if ([...refs].some(n => n < 1 || n > sources.length)) issues.push("badRef");
  if (sources.some((_, i) => !refs.has(i + 1))) issues.push("unused");
  if (new Set(sources.map(s => s.trim()).filter(Boolean)).size < MIN_SOURCES) issues.push("fewSources");
  return { count: parts.length, issues };
}

function check(slug, html, sources, skipSources = false) {
  const { count, issues } = inspect(html, sources);
  const errors = issues.filter(i => !skipSources || ["empty", "underThree", "overFive"].includes(i));
  if (errors.length) throw new Error(slug + " (" + count + " sentences): " + errors.join(", ") +
    ". Use three to five sentences, each ending with a footnote, and cite at least three distinct works.");
}
module.exports = { MIN, MAX, MIN_SOURCES, sentences, inspect, check };
