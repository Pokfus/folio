#!/usr/bin/env node
/* set-family.js — point cards at their person in families.js (2026-12-12; docs/family-trees.md).
   The card's LIGHT field `family` is the only link between a card and its family tree; this is its one writer.
     node .claude/set-family.js rm-908 roman-gods:mars          # one card
     node .claude/set-family.js rm-908 gr-876 roman-gods:mars   # several cards, one person (the same person in two collections)
     node .claude/set-family.js rm-908 --clear                  # take the pointer off
   Refuses a pointer that does not resolve in families.js, and an unknown card. Run check-families.js after. */
const path = require("path"), fs = require("fs");
const io = require("./card-io.js");
const args = process.argv.slice(2);
if (args.length < 2) { console.error("usage: set-family.js <card id>… <family>:<person> | --clear"); process.exit(2); }
const target = args.pop(), ids = args;
if (target !== "--clear") {
  const w = {}; new Function("window", fs.readFileSync(path.join(__dirname, "..", "families.js"), "utf8"))(w);
  const m = target.match(/^([^:]+):([^:]+)$/);
  if (!m || !w.FAMILIES[m[1]] || !w.FAMILIES[m[1]].people[m[2]]) { console.error("set-family: " + target + " is not \"<family>:<person>\" of families.js"); process.exit(1); }
}
const { cards, tree } = io.loadCards();
for (const id of ids) {
  const c = cards.find((x) => x.id === id);
  if (!c) { console.error("set-family: no card " + id); process.exit(1); }
  if (target === "--clear") delete c.family; else c.family = target;
  console.log(id + " → " + (target === "--clear" ? "(no family)" : target));
}
io.writeCards(cards, tree);
