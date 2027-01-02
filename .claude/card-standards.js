"use strict";
// Shared by the creation gate, collection audits and the backfill. Locations
// are continuations of a logical row, so manual dateCites keep their indexes.
const MONTH = "(?:January|February|March|April|May|June|July|August|September|October|November|December)";
const DATE = "(?:(?:\\d{1,2} )?" + MONTH + " )?\\d{1,4}(?: (?:BCE|CE))?";
const QUESTION_DATE = new RegExp("\\b(?:\\d{3,4}s?|B\\.?C\\.?E?|C\\.?E|A\\.?D|centur(?:y|ies)|millenni(?:um|a)|decades?|\\d0s|(?:\\d[\\d,.]* )?(?:million |billion |thousand )?years ago|Mya|kya|BP|\\d{1,2}(?:st|nd|rd|th)? (?:of )?" + MONTH + "|" + MONTH + " \\d{1,2}(?:st|nd|rd|th)?)\\b", "i");
const ROW = /<span class="dt-k">([^<]+)<\/span><span class="dt-v">([^<]+)<\/span>((?:<span class="dt-v dt-sub">[^<]+<\/span>)*)/g;
const rows = html => Array.from(String(html || "").matchAll(ROW), ([, label, value, sub]) => ({label, value, sub}));
const office = /^(?:reigned|reign|ruled(?: Samos)?|king(?: of [\w ]+)?|queen|emperor|empress|sole emperor|khan|tsar|pharaoh|president|chancellor|prime minister|in power|in office|career|hegemon-king|heavenly king|regent|church president|sachem)$/i;
const range = new RegExp("^((?:c\\. )?(?:" + DATE + "|\\d{1,2} " + MONTH + "))\\s*[–-]\\s*(" + DATE + ")(, .*)?$");
const endpoint = new RegExp("^(?:c\\. )?(" + DATE + ")(?=,| \\(|$)");
function startOnly(label, value, death, confirmed = false) {
  const match = range.exec(value), end = endpoint.exec(death || "");
  if (!match || !end || (!confirmed && !office.test(label))) return null;
  let [, start, finish, suffix] = match;
  const era = finish.match(/ (?:BCE|CE)$/)?.[0] || "";
  const parts = s => s.replace(/ (?:BCE|CE)$/, "").split(" ").reverse();
  const a = parts(finish), b = parts(end[1]);
  // One year can contain both an abdication and a death. A partial match
  // needs explicit confirmation of service until death by the researcher.
  if (a[0] !== b[0] || /BCE/.test(finish) !== /BCE/.test(end[1]) ||
      a.some((x,i) => b[i] && b[i] !== x) || (!confirmed && (a.length !== 3 || b.length !== 3))) return null;
  if (new RegExp(MONTH + "$").test(start)) start += " " + a[0];
  if (era && !/ (?:BCE|CE)$/.test(start)) start += era;
  const key = /^(reigned|reign|ruled)$/i.test(label) ? "Accession" :
    /^(career|in office|in power)$/i.test(label) ? "Began" : label;
  if (key === label) start = "from " + start;
  return [key, start + (suffix || "")];
}
const dated = new RegExp("^((?:(?:Early|Late|early|late|After|Before|About|about|By|From|Until|Probably before|c\\.) )*(?:\\d{1,4} or )?" + DATE + ")(?:, (.*))?$");
const place = /^(?:(?:in|near|at|outside|from) )?[A-ZÀ-Þ][\p{L}.’' -]*(?:, (?:(?:near|north of|south of|east of|west of) )?[A-ZÀ-Þ][\p{L}.’' -]*)*$/u;
const atPlace = /^(?:at|near|outside) [A-ZÀ-Þ]|^in [A-ZÀ-Þ][\p{L}.-]*(?: (?:[A-ZÀ-Þ][\p{L}.-]*|and|of|the|provinces))*(?:, [A-ZÀ-Þ][\p{L} .-]*)?$/u;
function eventRow(k, v, sub) {
  // Don't detach a cause of death, qualification, or attribution as a place.
  let age = "";
  const val = v.replace(/(?:, | )\(?aged? ((?:(?:about|over|c\.) )?\d+(?:(?:–| or )\d+)?(?: by tradition)?)\)?(?=,|$)/, (_, a) => {
    age = " (age " + a + ")";
    return "";
  });
  // Ranges and calendar alternatives can also have a place as their final clause.
  const tail = /^(.+\d(?: (?:BCE|CE))?), ((?:at|in|outside|near) .*)$/.exec(val);
  if (!sub && tail && place.test(tail[2]) && atPlace.test(tail[2]) &&
      !/^(?:First recorded|First named|Source|Mentioned|Described|Attested|Fleets|Key glossary)/i.test(k) &&
      !/^(?:in Article|in Year)|[’']s (?:death|account|war|story|revolt)|\bv\. /.test(tail[2]) &&
      /^(?:c\. |By |About |From |Until |Probably before |early |late |[0-9])/.test(tail[1])) {
    return [tail[1] + age, '<span class="dt-v dt-sub">' + tail[2] + '</span>'];
  }
  const d = dated.exec(val);
  if (!d) return [v, sub];
  const rest = d[2];
  const biographical = /^(birth|born|death|died|killed|baptised|(?:.* )?found)$/i.test(k);
  const qualification = /^(?:Old|New) Style$|['’]s (?:death|war|story|revolt)|^in Article |\bv\. /.test(rest);
  if (!sub && rest && place.test(rest) && !qualification && (age || biographical)) {
    return [d[1] + age, '<span class="dt-v dt-sub">' + rest + '</span>'];
  }
  return [d[1] + age + (rest ? ", " + rest : ""), sub];
}
function normalizeEvents(c, confirmed = false) {
  if (!c.answerDate) return c.answerDate;
  const death = rows(c.answerDate).find(r => /^(death|died|killed|assassinated)$/i.test(r.label));
  return c.answerDate.replace(ROW, (all, label, value, sub) => {
    const start = death && office.test(label) && startOnly(label, value, death.value, confirmed);
    if (start) [label, value] = start;
    [value, sub] = eventRow(label, value, sub);
    return '<span class="dt-k">' + label + '</span><span class="dt-v">' + value + '</span>' + sub;
  });
}

// Compare the same event, never every year mentioned on two cards. Dedicated
// article titles disambiguate homonyms. A range or tradition needs human review.
function events(c) {
  const out = new Map();
  for (const {label, value} of rows(c.answerDate)) {
    const key = /^(birth|born)$/i.test(label) ? "birth" : /^(died|death)$/i.test(label) ? "death" :
      /^(date|fought)$/i.test(label) ? "date" : /^(accession|reigned|reign)$/i.test(label) ? "accession" : "";
    if (!key || /tradition|legend|disputed|probably|unknown| or |^c\. /i.test(value)) continue;
    const tenure = key === "accession" && range.exec(value);
    const match = tenure ? endpoint.exec(tenure[1] + (/ (?:BCE|CE)$/.test(tenure[1]) ? "" :
      tenure[2].match(/ (?:BCE|CE)$/)?.[0] || "")) : endpoint.exec(value);
    if (match && (/\b(?:BCE|CE)\b/.test(match[1]) || /\d{4}$/.test(match[1]))) out.set(key, match[1]);
  }
  return out;
}
// Only compare a timeline of the same type. The same article may describe
// multiple reigns, regional chronologies or different calendar conventions.
// Flag those for review independently of exact matching biographical events.
function timelineDifference(c, other) {
  const fmt = s => String(s).replace(/^(-?)0+(?=\d)/, "$1");
  if (!(c.timeline && other.timeline)) return false;
  return ["at", "from", "to"].some(k => c.timeline[k] && other.timeline[k] &&
    fmt(c.timeline[k]) !== fmt(other.timeline[k]));
}
// A day an earlier version printed that no source which opens supports. Only that exact old value may be
// shortened, and only with the reason recorded here and in the card's audit report.
const UNSUPPORTED_DAYS = {
  "cnh-805": { birth: "23 April 1521" },  // Dec 2026: the Dictionary of Ming Biography prints only 1521 (and corrects the death date)
  "cnh-887": { birth: "16 February 538 CE", death: "3 August 597 CE" },  // Dec 2026: only wikis print the days; his biography puts the death in the 11th lunar month
  "in-309": { death: "13 January 1287" },  // Dec 2026: only wikis print the day; Jackson, The Delhi Sultanate, p. 53 gives 685 AH / 1287
  "in-378": { death: "14 May 1626" },  // Dec 2026: sources give both 11 and 14 May 1626; the History and Culture of the Indian People 7, p. 443 has May
  "in-449": { birth: "27 April 1593" },  // Dec 2026: only wikis and unsourced lists print the day; the official Taj Mahal site gives April 1593
  "jp-065": { birth: "7 February 574 CE" },  // Dec 2026: only wikis print a day, and they disagree on it; the opened sources give 574 at most
  "jp-202": { birth: "9 May 1147" },  // Dec 2026: only lists print the day; the opened sources give 1147
  "jp-225": { birth: "27 May 1141" },  // Dec 2026: only wikis print the day; the opened sources give 1141
  "jp-252": { birth: "26 November 1288" },  // Dec 2026: the day (Shōō 1/11/2) is printed only by lists and wikis; the opened sources give 1288
  "jp-253": { birth: "18 August 1305" },  // Dec 2026: likewise (Kagen 3/7/27); the opened sources give 1305
  "jp-285": { birth: "19 November 1464" },  // Dec 2026: likewise (Kanshō 5/10/20); the opened sources give 1464
  "jp-330": { birth: "10 March 1522" },  // Dec 2026: likewise (Daiei 2/2/13); the opened sources give 1522
  "jp-343": { death: "1 April 1599" },  // Dec 2026: a wrong conversion of Keichō 4/i3/6 that skipped the leap month; the opened sources give 1599
  "jp-355": { birth: "31 January 1530" },  // Dec 2026: only wikis print the day; the opened sources give 1530
  "jp-089": { birth: "22 September 701 CE" },  // Dec 2026: the Shoku Nihongi says only "this year"; no opened source prints a day
  "ru-260": { birth: "7 May 1605" },  // Dec 2026: only wikis print the 7th, church lives give 24 May or 3 June; the opened biography says May 1605
  "ru-265": { "timeline from": "1668-06-22" },  // Dec 2026: no opened source prints the day, and they differ (autumn 1668; troops on the island only in July 1669)
  "ru-284": { "timeline from": "1698-06-06" }  // Dec 2026: no opened source prints the day the four regiments mutinied; a sermon of the time puts the march between 5 and 11 June
};
function lostPrecision(before, after) {
  const findings = [];
  const previous = events(before), current = events(after);
  for (const [k, d] of previous) {
    const next = current.get(k);
    if (UNSUPPORTED_DAYS[after.id]?.[k] === d) continue;
    if (next && d.replace(/ CE$/, "").endsWith(" " + next.replace(/ CE$/, ""))) {
      findings.push(["D.precision", k + " was " + d + ", now " + next + ". Preserve the supported month and day."]);
    }
  }
  for (const k of ["at", "from", "to"]) {
    if (!before.timeline?.[k] || !after.timeline?.[k]) continue;
    if (UNSUPPORTED_DAYS[after.id]?.["timeline " + k] === before.timeline[k]) continue;
    if (String(before.timeline[k]).startsWith(after.timeline[k] + "-")) {
      findings.push(["D.precision", "timeline " + k + " was " + before.timeline[k] + ", now " + after.timeline[k]]);
    }
  }
  return findings;
}
function chronology(cards) {
  const index = new Map();
  const names = c => new Set([c.wiki, c.answerText || c.answer].filter(Boolean).map(s =>
    s.replace(/<[^>]*>/g, "").replace(/_/g, " ").trim().toLowerCase()));
  for (const c of cards) for (const name of names(c)) {
    if (!name) continue;
    if (!index.has(name)) index.set(name, []);
    index.get(name).push(c);
  }
  return (c, timelines = true) => {
    const findings = [], current = events(c);
    const matches = new Set([...names(c)].flatMap(name => index.get(name) || []));
    for (const other of matches) {
      if (c.wiki && other.wiki && c.wiki !== other.wiki) continue;
      if (c.id.split("-")[0] === other.id.split("-")[0]) continue;
      if (timelines && timelineDifference(c, other)) {
        findings.push(["D.timeline?", "compare scope and dates with " + other.id + " " + JSON.stringify(other.timeline)]);
      }
      for (const [k,v] of events(other)) {
        const d = current.get(k);
        if (!d || d === v) continue;
        const parts = x => x.replace(/ CE$/, "").split(" ").reverse();
        const a = parts(d), b = parts(v);
        const conflict = a.some((x,i) => b[i] && x !== b[i]);
        if (conflict || a.length < b.length) findings.push([conflict ? "D.conflict" : "D.precision", k + " " + d + " here, " + v + " on " + other.id]);
      }
    }
    return findings;
  };
}
module.exports = { QUESTION_DATE, rows, startOnly, normalizeEvents, events, chronology, lostPrecision };
