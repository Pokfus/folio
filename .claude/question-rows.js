/* The offline audits need the same answers as the reader, even on a clean
   checkout. Run the reader's pure row parsers against the checked-in decks.
   The browser dumps are for authoring and can predate today's edits. */
"use strict";
const fs = require("fs"), path = require("path");

function questionRows({ cards, tree }) {
  const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
  function part(start, end = "\n  }") {
    const i = app.indexOf(start), j = app.indexOf(end, i);
    if (i < 0 || j < 0) throw Error("Cannot locate question parser: " + start);
    return app.slice(i, end === "\n  }" ? j + end.length : j);
  }
  const roots = new Map();
  function visit(node, root) {
    for (const id of node.cardIds || []) roots.set(id, root);
    for (const child of node.children || []) visit(child, root);
  }
  for (const root of tree.collections) visit(root, root);
  const parse = new Function("rootOf", [
    part("const COLLECTION_SECTIONS =", "/* WHAT KIND OF CARDS"),
    "const derivativeCollection = id => { const r = rootOf(id); return r && sectionOf(r.id) !== 'Languages' ? r : null; };",
    part("const _DT_ROW_RX =", "function dateLineRows("),
    part("const WORLD_DATE_RX =", "function worldDateFits("),
    part("function reviewKey("),
    part("const DETAIL_FRAGMENTS =", "function reviewedDetail("),
    part("const FLAG_EVENTS =", "function factText("),
    part("function cardFacts("),
    part("function hashStr("),
    "return { worldDateRows, derivativeRows, reviewKey };"
  ].join("\n"))(id => roots.get(id));
  const dates = new Map(), facts = new Map();
  for (const c of cards) {
    const rows = parse.derivativeRows(c);
    // Figures and flags have shared prompts. Only date and detail questions
    // are stored by row. A figure and a detail can have the same label.
    const details = rows.filter(r => r.kind === "detail");
    const dated = parse.worldDateRows(c);
    for (const r of dated) dates.set(c.id + "|" + parse.reviewKey(dated, r), r.answer);
    for (const r of details) facts.set(c.id + "|" + parse.reviewKey(details, r), {
      a: r.answer, b: r.before || "", f: r.after || "", c: r.context || ""
    });
  }
  return { dates, facts };
}
module.exports = { questionRows };
