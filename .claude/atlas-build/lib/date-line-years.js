/* date-line-years.js — the years a card's date line states, read MECHANICALLY (2026-12-06; docs/atlas-v2-design.md §7 "Places by
   year: the second sources"). PURE. Used by build-place-dates.js only: (a) a founding row of the place's own card is a start year
   for the place, (b) every dated row of every card that links a place is the guard against hiding it in a year a card is about.

     rowsOf(answerDate)  → [{ k, v }]   the labelled rows of the date line's HTML (a continuation line has no label and is skipped)
     yearOf(v)           → { year, tradition } | null   the FIRST year a value states, or null when the value is not a plain date
     startLabel(k, kind) → "founded" | "built" | "tradition" | null   is this row's label a beginning of the place itself?

   A value is read only when it is one of these shapes — nothing is picked out of a sentence:
     [c. |after |from ] [day] [Month] YEAR [BCE|CE]     100 CE · c. 1482 · 13 April 1919 · 753 BCE
     … – …   (a range: the first end; an era on the second end covers a first end that has none)   c. 2613 – 2589 BCE
     [c. ] [early|mid|late ] Nth century [BCE|CE]        the century's FIRST year (the generous end, as lib/place-years.js reads one)
     [c. ] Nth millennium [BCE|CE]                       the same
   followed by nothing, by a bracket ("(traditional)", "(age 34)"), or by a comma and a qualifier ("1147, first mentioned",
   "620 BCE, by tradition" — flagged a tradition — and "371 BCE, or 368 BCE": the EARLIER of the two). "before 3000 BCE" is no
   year (the true one is earlier), nor is a date in years before present. A year is the Atlas's: no year zero, -753 is 753 BCE.
   A year after the present, a bare number above 2100 (a count, not a year) and anything else is null. */
"use strict";
const MONTH = "(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\\.?";
const plain = (h) => String(h == null ? "" : h).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&ndash;|&mdash;/g, "–").replace(/\s+/g, " ").trim();

/* a date line is ONE <div class="dt"> of label / value span pairs (.claude/date-line.js buildDateLine); a continuation line
   (<span class="dt-v dt-sub">) has no label and is not a row */
function rowsOf(html) {
  const out = [], re = /<span class="dt-k">([^<]*)<\/span>\s*<span class="dt-v">([^<]*)<\/span>/g;
  let m; while ((m = re.exec(String(html || "")))) { const k = plain(m[1]), v = plain(m[2]); if (k && v) out.push({ k, v }); }
  return out;
}

const ONE = new RegExp("^(?:\\d{1,2}\\s+)?(?:" + MONTH + "\\s+)?(\\d{1,2},\\d{3}|\\d{1,5})(?:\\s*(BCE|CE))?$");
const CENT = /^(?:(?:early|mid|late|the)[- ]+)?(\d{1,2})(?:st|nd|rd|th)[- ](century|millennium)(?:\s*(BCE|CE))?$/i;
function side(s, eraDefault) {
  s = s.trim().replace(/^(?:c\.|ca\.|circa|about|around|after|from)\s*/i, "").replace(/^(?:c\.|ca\.|circa)\s*/i, "").trim();
  let m = ONE.exec(s);
  if (m) {
    const n = Number(m[1].replace(",", "")), era = m[2] || eraDefault || "CE";
    if (!n) return null;
    if (era === "CE" && n > 2100) return null;
    return { year: era === "BCE" ? -n : n, era: m[2] || null };
  }
  m = CENT.exec(s);
  if (m) {
    const n = Number(m[1]), span = /cent/i.test(m[2]) ? 100 : 1000, era = (m[3] || eraDefault || "CE").toUpperCase();
    if (!n) return null;
    return { year: era === "BCE" ? -(n * span) : (n - 1) * span + 1, era: m[3] ? era : null };
  }
  return null;
}
/* one date or one range, whole → its first year, or null. A bare number under 100 with no era is never a year: before a dated
   second end it is a DAY ("2 – 6 September 1812" is 1812), alone it is nothing. */
function span(s) {
  const parts = s.split(/\s*[–—]\s*|\s+-\s+|\s+to\s+/);
  if (parts.length > 2 || !parts[0]) return null;
  const bare = (p) => /^(?:c\.\s*)?\d{1,2}$/.test(p.trim()), now = new Date().getUTCFullYear();
  let b = null;
  if (parts.length === 2) { b = side(parts[1], null); if (!b && !/^(?:present|today|now)$/i.test(parts[1].trim()) && !bare(parts[1])) return null; }
  if (bare(parts[0])) { if (b && !b.era) return b.year > now ? null : b.year; if (!(b && b.era)) return null; }
  const a = side(parts[0], b ? b.era : null);
  return !a || a.year > now ? null : a.year;
}
function yearOf(v) {
  let s = plain(v); if (!s) return null;
  let tradition = false, alt = null;
  const b = /\s*\(([^()]*)\)\s*$/.exec(s);
  if (b) { if (/\btrad|\blegend/i.test(b[1])) tradition = true; s = s.slice(0, b.index).trim(); }
  const c = /^(.*?\d(?:\s*(?:BCE|CE))?|.*?(?:century|millennium)(?:\s*(?:BCE|CE))?),\s+(.+)$/i.exec(s);   // "DATE, qualifier" — never a thousands comma
  if (c) {
    if (/\btradition|\blegend/i.test(c[2])) tradition = true;
    const o = /^or\s+(.*)$/i.exec(c[2]); if (o) { alt = span(o[1]); if (alt == null) return null; }
    s = c[1].trim();
  }
  const y = span(s); if (y == null) return null;
  return { year: alt != null ? Math.min(y, alt) : y, tradition };
}

/* the row labels that state the BEGINNING of the place the card is about (the card's answer is the place: the caller checks that).
   Listed whole, never matched loosely: "Fort founded" on a town's card is not the town's founding. */
const FOUNDED = new Set(["founded", "founding", "first founded", "foundation", "first foundation", "established", "settled", "first settled", "first settlement", "settlement founded", "town settled", "town founded", "city founded", "refounded as city"]);
const TRADITION = new Set(["traditional founding", "founded (trad.)", "founding (trad.)", "legendary founding"]);
const BUILT = new Set(["built", "first built", "begun", "construction", "construction begun", "work begun", "erected", "completed", "first completed", "opened", "first opened", "dedicated", "consecrated", "laid out"]);
function startLabel(k, kind) {
  const l = String(k || "").trim().toLowerCase();
  if (TRADITION.has(l)) return "tradition";
  if (FOUNDED.has(l)) return "founded";
  if (kind === "site" && BUILT.has(l)) return "built";
  return null;
}
/* rows whose number is a count, never a year: skipped by the guard */
const COUNT_LABEL = /population|casualt|troops|strength|area|height|length|distance|size|depth|elevation|deaths|dead|killed|cost|speed|temperature|circumference|capacity|seats|forces|ships|men\b|span|width|weight|mass|volume|price|value/i;
/* every year a card's date line states (the guard): each dated row's first year AND, for a range, nothing more — the earliest is what matters */
function yearsOfLine(html) { const out = []; for (const r of rowsOf(html)) { if (COUNT_LABEL.test(r.k)) continue; const y = yearOf(r.v); if (y) out.push(y.year); } return out; }

module.exports = { rowsOf, yearOf, startLabel, yearsOfLine, plain, FOUNDED, TRADITION, BUILT };
