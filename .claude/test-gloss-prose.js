"use strict";
const assert = require("node:assert/strict");
const { inspect, check } = require("./gloss-prose");
const { words, lengthIssue } = require("./gloss-length");
const fn = n => '<sup class="fn" data-fn="' + n + '"></sup>';
const refs = ["one", "two", "three"];
const sample = [
  "<b>Dr. J. R. Smith</b> lived c. 1900 CE.",
  "He measured 3.14 metres (10.3 feet).",
  "Did he name <i>S. fatalis</i>?",
  "He wrote ‘No.’",
  "It was 10<sup>3</sup> times larger.",
  "This is too much."
].map((s, i) => s + fn(i % 3 + 1));
for (const n of [3, 4, 5]) {
  const html = sample.slice(0, n).join("  ");
  assert.deepEqual(inspect(html, refs), { count: n, issues: [] });
  check("valid", html, refs);
}
const two = sample.slice(0, 2).join(" ");
assert.throws(() => check("brief", two + fn(3), refs), /underThree/);
assert.throws(() => check("brief", two, [], true), /underThree/);
assert.throws(() => check("two works", two + " Third." + fn(1), refs.slice(0, 2)), /fewSources/);
assert.throws(() => check("duplicate", sample.slice(0, 3).join(" "), ["one", "two", " one "]), /fewSources/);
assert.throws(() => check("long", sample.join(" "), refs), /overFive/);
check("titles", "<i>Avanti!</i> was founded at 4:31 a.m. on a Friday." + fn(1) +
  " Law no. 24 was passed under Aurelian (r. 270–275)." + fn(2) + " It appears in the index." + fn(3), refs);
assert.throws(() => check("missing", "First. Second." + fn(1) + fn(2), refs), /uncited/);
assert.throws(() => check("bad", "Test." + fn(0) + fn(3), refs), /badRef, unused/);
assert.throws(() => check("bad", 'Test.<sup class="fn" data-fn="x"></sup>', refs), /malformed/);
assert.throws(() => check("short", "Test." + fn(1), ["one"]), /fewSources/);
assert.equal(words("A <i>road</i> of 8 kilometres (5 miles)." + fn(2)), 5);
for (const [n, expected] of [[99, "short"], [100, null], [120, null], [121, "long"]]) {
  const html = "word ".repeat(n - 2) + "<b>8 kilometres</b> (5 miles)." + fn(1);
  assert.equal(lengthIssue(words(html)), expected);
}
console.log("Glossary prose checks passed");
