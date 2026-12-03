#!/usr/bin/env node
/* test-listen-segment.js — the Library read-aloud's sentence splitter and respeller (listen/segment.js), in Node.
   No browser. Re-run after touching listen/segment.js.

     node .claude/test-listen-segment.js

   Two halves: worked cases (abbreviations, initials, quotations, Chinese stops, verse, the respeller's
   offset map), then every chapter of every book on the shelf, English and original, split block by block:
   no empty sentence, and no sentence so long the player would sit on one highlight for minutes. */
"use strict";
const fs = require("fs"), path = require("path");
const SEG = require("../listen/segment.js");
const ROOT = path.resolve(__dirname, "..");
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}
const split = (t) => SEG.sentences(t).map(([a, b]) => t.slice(a, b));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- worked cases ----
const T = [
  ["two plain sentences", "Yuan Shao left. He went to Yizhou.", ["Yuan Shao left.", "He went to Yizhou."]],
  ["a quotation closes its sentence", "He said, “You must not kill rashly.” Yuan Shao left.", ["He said, “You must not kill rashly.”", "Yuan Shao left."]],
  ["a question inside a quotation followed by a lowercase verb stays one", "“Who are you?” asked he. Then he went.", ["“Who are you?” asked he.", "Then he went."]],
  ["quotation to quotation", "“What think you of my scheme?” “What you think is right,” was the reply.", ["“What think you of my scheme?”", "“What you think is right,” was the reply."]],
  ["initials are not stops", "C. H. Brewitt-Taylor translated it. It was 1925.", ["C. H. Brewitt-Taylor translated it.", "It was 1925."]],
  ["titles are not stops", "Mr. Smith and St. Paul met Dr. Johnson. They spoke.", ["Mr. Smith and St. Paul met Dr. Johnson.", "They spoke."]],
  ["B.C. inside a sentence", "In 44 B.C. Caesar died. Rome mourned.", ["In 44 B.C. Caesar died.", "Rome mourned."]],
  ["decimals", "It weighed 3.5 kg. That is heavy.", ["It weighed 3.5 kg.", "That is heavy."]],
  ["ellipsis", "He paused… Then he spoke.", ["He paused…", "Then he spoke."]],
  ["Chinese stops", "且說董卓欲殺袁紹。袁紹手提寶劍，辭別百官而出！卓謂太傅袁隗曰：「汝姪無禮。」隗曰：「是也。」", ["且說董卓欲殺袁紹。", "袁紹手提寶劍，辭別百官而出！", "卓謂太傅袁隗曰：「汝姪無禮。」", "隗曰：「是也。」"]],
  ["French guillemets", "Il dit : « Allons. » Puis il partit.", ["Il dit : « Allons. »", "Puis il partit."]],
  ["no terminal stop", "She gathers the large duckweed,\nBy the banks of the stream", ["She gathers the large duckweed,\nBy the banks of the stream"]],
  ["empty and markless", "  ", []],
];
T.forEach(([name, input, want]) => { const got = split(input); check(name, eq(got, want), JSON.stringify(got)); });

const longVerse = Array.from({ length: 30 }, (_, i) => "line number " + i + " of a stanza with no stops at all").join("\n");
check("a long stanza with no stops is cut at its line breaks", split(longVerse).length > 1 && split(longVerse).every((s) => s.length <= 600));

{
  const lex = SEG.compile({ "Dong": "Doong", "Zhuo": "Jwaw", "Ran You": "Rahn Yoh" });
  const r = SEG.respell("Dong Zhuo said to Ran You, “You go.”", lex);
  check("respell: whole words, longest key first", r.text === "Doong Jwaw said to Rahn Yoh, “You go.”", r.text);
  check("respell: offsets map back", SEG.toSource(r.map, r.text.indexOf("said")) === "Dong Zhuo said".indexOf("said") && SEG.toSource(r.map, r.text.indexOf("Jwaw")) === 5);
  const r2 = SEG.respell("Zhuo's sword and Zhuomeng", lex);
  check("respell: a possessive matches, a longer word does not", r2.text === "Jwaw's sword and Zhuomeng", r2.text);
}
check("forEar: &c. and whitespace", SEG.forEar(" kings,  queens, &c.\n and ") === "kings, queens, et cetera and");
{
  const long = "a".repeat(10) + (", word word word word word word" ).repeat(20) + ".";
  const c = SEG.chunks(long);
  check("chunks: a long sentence is cut under the engine's limit", c.length > 1 && c.every((x) => x.length <= SEG.CHUNK) && c.join(" ").replace(/\s+/g, "") === long.replace(/\s+/g, ""));
}

// ---- the whole shelf ----
global.window = {};
const blocks = (html) => String(html || "")
  .replace(/<sup class="fn"[^>]*><\/sup>/g, "")
  .replace(/<span class="bk-n"[^>]*>.*?<\/span>/g, "")
  .replace(/<br\s*\/?>/g, "\n")
  .split(/<\/(?:p|li|h\d|blockquote|div)>/)
  .map((s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"))
  .filter((s) => s.trim());
const LONG = {};
let nBooks = 0, nSent = 0, empty = 0, over = 0, maxLen = 0, maxAt = "";
for (const f of fs.readdirSync(path.join(ROOT, "books")).sort()) {
  if (!/\.js$/.test(f)) continue;
  window.FOLIO_BOOKS_IN = []; window.FOLIO_BOOK_ORIG_IN = [];
  require(path.join(ROOT, "books", f));
  const bk = window.FOLIO_BOOKS_IN[0] || window.FOLIO_BOOK_ORIG_IN[0];
  const lang = (window.FOLIO_BOOK_ORIG_IN[0] && window.FOLIO_BOOK_ORIG_IN[0].lang) || "en";
  if (!bk) continue;
  nBooks++;
  (bk.chapters || []).forEach((c) => blocks(c.html).forEach((t) => {
    SEG.sentences(t, lang).forEach(([a, b]) => {
      nSent++;
      const s = t.slice(a, b);
      if (!s.trim()) empty++;
      if (s.length > 1000) { over++; LONG[f] = (LONG[f] || 0) + 1; }
      if (s.length > maxLen) { maxLen = s.length; maxAt = f + " ch " + c.n; }
    });
  }));
}
check("every file on the shelf splits (" + nBooks + " files, " + nSent + " sentences)", nBooks >= 120 && nSent > 500000);
check("no empty sentence", empty === 0, empty + " empty");
Object.keys(LONG).sort((a, b) => LONG[b] - LONG[a]).slice(0, 8).forEach((k) => console.log("      long: " + k + " " + LONG[k]));
check("no sentence over 1,000 characters (longest " + maxLen + ", " + maxAt + ")", over === 0, over + " over");

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
