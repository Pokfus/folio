/* place-years.js — the years a place of the registry exists, from Wikidata's date statements (2026-12-05, the owner's decision
   "Generate, tradition counts"; docs/atlas-v2-design.md §7 "Places by year, battles in their year").

   PURE: `yearsOf(kind, sub, dates)` → [from, to] | null and `resolve(kind, sub, dates, override)` → { years, tradition, how } | null.
   `dates` is the cache's entry for the item (places-wikidata.json `dates[QID]`): { P571: [[time, precision], …], P576, P585, P580,
   P582, P1619 } as query.wikidata.org gave them (timeValue, timePrecision). Used by build-places.js (the only writer of the years),
   check-places.js and test-places.js.

   THE RULES
     · a YEAR here is the Atlas's: no year zero, -753 is 753 BCE. Wikidata's RDF time values are astronomical (-0752 is 753 BCE),
       so a value at or below 0 is moved one year back.
     · PRECISION: a statement coarser than a century (Wikidata precision < 7) is ignored. A century (7) or a decade (8) is read at
       its generous end — the first year of the span for a beginning, the last for an end — so a place is never hidden in a year
       the statement allows.
     · WHICH KINDS: only where a date means existence — a city, a town, a site (a building too; not a cave). A river, a mountain,
       a lake, an island, a sea, a range has none; a REGION only when the item states BOTH an inception and an end (the Polish
       Corridor's kind of thing).
     · from = the earliest inception (P571); a building with none takes its opening (P1619). to = the latest end (P576) — dropped
       when an inception is LATER than it (a place refounded after its end is alive today: Corinth).
     · a BATTLE (sub `battle`): its point in time (P585) both ends, else its start and end (P580, P582). A battle with no date has
       no years here (the page then never marks the row itself — a battle is marked in its own year only).
     · a side with no statement is open: null. A place with no usable statement has no years at all and is always shown.
     · from > to is not written: null, and the caller lists it.
   AN OVERRIDE (place-years.json, per QID): { from?, to?, drop?, tradition?, source, note }. `from` / `to` replace the generated
   side (`to: null` opens it), `drop: true` removes the years (always shown), `tradition: true` flags a traditional founding date.
   Every override but a bare `drop` must carry a `source` URL: the caller refuses one without. */
"use strict";
const SETTLE = { city: 1, town: 1, capital: 1 };

/* one statement → the Atlas year at the generous end (`end` false: the span's first year; true: its last); null when unusable */
function yearOf(st, end) {
  if (!Array.isArray(st) || typeof st[0] !== "string") return null;
  const prec = Number(st[1]); if (!(prec >= 7)) return null;
  const m = /^([+-]?\d+)-/.exec(st[0]); if (!m) return null;
  const astro = parseInt(m[1], 10); if (!isFinite(astro)) return null;
  let y = astro <= 0 ? astro - 1 : astro;   // astronomical → no year zero
  const span = prec === 7 ? 100 : prec === 8 ? 10 : 0;
  if (span) {
    if (y > 0) { const a = Math.floor((y - 1) / span) * span + 1; y = end ? a + span - 1 : a; }
    else { const h = -y, hi = Math.ceil(h / span) * span; y = end ? -(hi - span + 1) : -hi; }
  }
  return y;
}
const all = (dates, p, end) => ((dates && dates[p]) || []).map((s) => yearOf(s, end)).filter((y) => y != null);
const min = (l) => (l.length ? Math.min(...l) : null), max = (l) => (l.length ? Math.max(...l) : null);

function yearsOf(kind, sub, dates) {
  if (!dates) return null;
  if (kind === "site" && sub === "battle") {
    const at = all(dates, "P585", false), atE = all(dates, "P585", true);
    if (at.length) return [min(at), max(atE)];
    const a = min(all(dates, "P580", false)), b = max(all(dates, "P582", true));
    return a != null && b != null && a <= b ? [a, b] : a != null && b == null ? [a, a] : null;
  }
  const region = kind === "region";
  if (!(SETTLE[kind] || region || (kind === "site" && sub !== "cave"))) return null;
  const inc = all(dates, "P571", false);
  let from = min(inc), to = max(all(dates, "P576", true));
  if (from == null && kind === "site" && sub === "building") from = min(all(dates, "P1619", false));
  if (region && (from == null || to == null)) return null;
  if (to != null && inc.some((y) => y > to)) to = null;   // refounded after its end
  if (from == null && to == null) return null;
  if (from != null && to != null && from > to) return null;
  return [from, to];
}

/* the generated years with the override applied. Returns null (no years: always shown) or { years: [from, to], tradition, how } —
   `how` "generated" | "override". Throws on a malformed override (no source, from > to). */
function resolve(kind, sub, dates, ov) {
  const gen = yearsOf(kind, sub, dates);
  if (!ov) return gen ? { years: gen, tradition: false, how: "generated" } : null;
  if (ov.drop) return null;
  if (!/^https?:\/\/\S+$/.test(String(ov.source || ""))) throw new Error("an override needs a source URL");
  let from = gen ? gen[0] : null, to = gen ? gen[1] : null;
  if ("from" in ov) from = ov.from; if ("to" in ov) to = ov.to;
  for (const v of [from, to]) if (v != null && (!Number.isInteger(v) || v === 0)) throw new Error("a year is a non-zero integer or null");
  if (from != null && to != null && from > to) throw new Error("from is after to");
  if (from == null && to == null) return null;
  return { years: [from, to], tradition: !!ov.tradition, how: "override" };
}

/* is a place with these years alive in `year`? (a null side is open; no years: always) */
const alive = (years, year) => !years || ((years[0] == null || year >= years[0]) && (years[1] == null || year <= years[1]));

module.exports = { yearOf, yearsOf, resolve, alive };
