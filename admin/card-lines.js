/* ============================================================================
   admin/card-lines.js — ONE CARD'S TWO LINES, read, checked, rewritten (Dec 2026).

   Shared, unchanged, by three callers:
     · functions/api/admin-save.js — the Cloudflare Pages Function behind the admin editor's Save button,
       which commits a card edit straight into data.js and data-extra/<collection>.js on main;
     · .claude/card-io.js — every helper's writer, so a whole-file rewrite and a one-line splice write
       the SAME bytes (stringifyCard below is the only serialiser of a card line);
     · app.js — the editor loads it as the lazy bundle `cardLines` to compute the `base` hash of the
       card it opened (the two lines of the DEPLOYED files) before it sends a save.

   Pure: no DOM, no fetch, no fs. Plain ES5-ish so a browser, Node and the Workers runtime all load it
   (the UMD head below: `module.exports` under Node and esbuild, `window.FolioCardLines` in a page).

   THE FORMAT IT REPRODUCES (card-io.js writeCards):
     data.js                 one card per line, `{"id":"gr-001",…}`, lines joined by ",\n";
     data-extra/<prefix>.js  one row per card that has a heavy field, `    "gr-001": {…}`, joined by ",\n",
                             rows in data.js card order.
   A card's light line is written in KEY_ORDER, then any key the list does not know in alphabetical order
   (a data-extra row keeps its own key order — see spliceCard). The
   list was frozen on 2026-12-17 from the corpus's own first-appearance order (what writeCards used to
   derive on every run), so freezing it changed no byte; a splice can now reproduce it without reading the
   whole corpus. Add a new field's name to KEY_ORDER where it belongs when you introduce it.
   ============================================================================ */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  else root.FolioCardLines = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* Keep in step with card-io.js EXTRA_FIELDS and app.js CARD_EXTRA_FIELDS (test-card-lines.js compares them). */
  var EXTRA_FIELDS = ["abstract", "sources", "why", "quote", "image", "wiki", "questions", "places", "example", "overview"];

  var KEY_ORDER = ["id", "num", "category", "question", "answer", "answerDate", "traditional", "hanzi", "pinyin",
    "translations", "citation", "answerText", "tags", "difficulty", "timeline", "locator", "abstract", "sources",
    "image", "video", "why", "wiki", "quote", "dateCites", "example", "places", "undatable", "leadsTo", "members",
    "war", "overview", "family", "map", "facts", "answerFlag", "langPromo", "artwork", "flagCard", "drawCard",
    "notes", "q", "a1", "a2", "planTitle", "ruName", "deck", "questions", "sourcesBlocked", "i18n"];
  var KEY_RANK = {};
  KEY_ORDER.forEach(function (k, i) { KEY_RANK[k] = i; });

  function stringifyCard(card) {
    var keys = Object.keys(card).sort(function (a, b) {
      var ia = a in KEY_RANK ? KEY_RANK[a] : 1e9, ib = b in KEY_RANK ? KEY_RANK[b] : 1e9;
      return ia !== ib ? ia - ib : (a < b ? -1 : a > b ? 1 : 0);
    });
    var o = {};
    keys.forEach(function (k) { o[k] = card[k]; });
    return JSON.stringify(o);
  }

  var prefixOf = function (id) { return String(id).replace(/-\d+$/, ""); };
  /* An artwork card's picture is its question, so it stays in the light half (card-io.js keepsImage). */
  function isHeavy(k, card) { return EXTRA_FIELDS.indexOf(k) >= 0 && !(k === "image" && card && card.artwork); }

  function splitCard(card) {
    var light = {}, heavy = {}, nh = 0;
    Object.keys(card).forEach(function (k) {
      if (card[k] === undefined) return;
      if (isHeavy(k, card)) { heavy[k] = card[k]; nh++; } else light[k] = card[k];
    });
    return { light: light, heavy: nh ? heavy : null };
  }

  /* ---- finding a card's lines ------------------------------------------------ */

  function findOnce(text, marker, from) {
    var at = text.indexOf(marker, from || 0);
    if (at < 0) return -1;
    if (text.indexOf(marker, at + marker.length) >= 0) throw new Error("card-lines: " + marker.trim() + " occurs twice");
    return at;
  }
  /* data.js: the line that begins `{"id":"<id>",`. Returns { start, end, line } — `line` without its comma. */
  function lightLineAt(text, id) {
    var at = findOnce(text, "\n{\"id\":" + JSON.stringify(id) + ",");
    if (at < 0) return null;
    var start = at + 1, end = text.indexOf("\n", start);
    if (end < 0) end = text.length;
    var line = text.slice(start, end);
    if (line.charAt(line.length - 1) === ",") line = line.slice(0, -1);
    return { start: start, end: end, line: line };
  }
  var EXTRA_OPEN = "  var CARD_EXTRA = {\n", EXTRA_CLOSE = "\n  };\n";
  function extraRowMarker(id) { return "\n    " + JSON.stringify(id) + ": {"; }
  function extraLineAt(text, id) {
    if (!text) return null;
    var at = findOnce(text, extraRowMarker(id));
    if (at < 0) return null;
    var start = at + 1, end = text.indexOf("\n", start);
    var line = text.slice(start, end);
    if (line.charAt(line.length - 1) === ",") line = line.slice(0, -1);
    return { start: start, end: end, line: line };
  }
  function parseLight(line) { return JSON.parse(line); }
  function parseExtra(line) { return JSON.parse(line.slice(line.indexOf(": ") + 2)); }

  /* The whole card as the files hold it: the light line, with the heavy row's fields filled in where the
     light line does not carry them (card-io.js loadCards' rule: data.js wins). */
  function cardFromLines(lightLine, extraLine) {
    var c = parseLight(lightLine);
    if (extraLine) {
      var h = parseExtra(extraLine);
      Object.keys(h).forEach(function (k) { if (c[k] === undefined) c[k] = h[k]; });
    }
    return c;
  }
  /* What `base` is a hash of: the card's two lines exactly as the files hold them. */
  function baseString(lightLine, extraLine) { return String(lightLine || "") + "\n" + String(extraLine || ""); }
  function sha256Hex(str) {
    var c = (typeof crypto !== "undefined" && crypto.subtle) ? crypto : null;
    if (!c) return Promise.reject(new Error("card-lines: no crypto.subtle here"));
    return c.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
      var b = new Uint8Array(buf), s = "";
      for (var i = 0; i < b.length; i++) s += (b[i] < 16 ? "0" : "") + b[i].toString(16);
      return s;
    });
  }
  /* The two lines a whole card (light keys, then its heavy keys in their data-extra row's order — what both
     card-io.js loadCards and app.js's PRISTINE_CARDS hold) occupies in the files. This is how the editor
     computes `base` for the card it opened without fetching the files again; test-card-lines.js checks it
     reproduces every shipped card's real lines. */
  function linesOf(card) {
    var light = {}, heavy = {}, nh = 0;
    Object.keys(card).forEach(function (k) {
      if (card[k] === undefined) return;
      if (isHeavy(k, card)) { heavy[k] = card[k]; nh++; } else light[k] = card[k];
    });
    return { lightLine: stringifyCard(light), extraLine: nh ? "    " + JSON.stringify(card.id) + ": " + JSON.stringify(heavy) : "" };
  }
  function baseOf(card) { var l = linesOf(card); return sha256Hex(baseString(l.lightLine, l.extraLine)); }

  /* Read one card out of the two file texts: { card, lightLine, extraLine, baseText } or null. */
  function readCard(dataText, extraText, id) {
    var L = lightLineAt(dataText, id);
    if (!L) return null;
    var X = extraLineAt(extraText, id);
    return { card: cardFromLines(L.line, X && X.line), lightLine: L.line, extraLine: X ? X.line : "", baseText: baseString(L.line, X && X.line) };
  }

  /* ---- writing a card's lines back ----------------------------------------------- */

  /* Replace the card's line in data.js and its row in data-extra/<prefix>.js with `card`'s two halves.
     Returns { dataText, extraText }. Only those bytes change: the same thing writeCards would write for
     the whole corpus, which test-card-lines.js proves by running writeCards after a splice. */
  function spliceCard(dataText, extraText, card) {
    var id = card.id;
    var L = lightLineAt(dataText, id);
    if (!L) throw new Error("card-lines: " + id + " is not in data.js");
    var parts = splitCard(card);
    var newLight = stringifyCard(parts.light);
    var lightTail = dataText.slice(L.start, L.end).slice(L.line.length);   // "," or ""
    dataText = dataText.slice(0, L.start) + newLight + lightTail + dataText.slice(L.end);

    var X = extraLineAt(extraText, id);
    /* A data-extra row keeps the key order it already has (writeCards preserves each row's own order, so
       reordering here would be a diff the next whole-file write undoes); a key it did not have goes after
       the others, in KEY_ORDER. */
    var newRow = null;
    if (parts.heavy) {
      var prev = X ? Object.keys(parseExtra(X.line)) : [], ordered = {};
      prev.forEach(function (k) { if (k in parts.heavy) ordered[k] = parts.heavy[k]; });
      var added = {};
      Object.keys(parts.heavy).forEach(function (k) { if (!(k in ordered)) added[k] = parts.heavy[k]; });
      Object.keys(JSON.parse(stringifyCard(added))).forEach(function (k) { ordered[k] = parts.heavy[k]; });
      newRow = "    " + JSON.stringify(id) + ": " + JSON.stringify(ordered);
    }
    if (X || newRow) {
      if (!extraText) throw new Error("card-lines: data-extra/" + prefixOf(id) + ".js is missing");
      var open = extraText.indexOf(EXTRA_OPEN), close = extraText.indexOf(EXTRA_CLOSE, open);
      if (open < 0 || close < 0) throw new Error("card-lines: data-extra/" + prefixOf(id) + ".js is not in writeCards' format");
      var bodyStart = open + EXTRA_OPEN.length;
      var rows = extraText.slice(bodyStart, close).split("\n").map(function (r) { return r.charAt(r.length - 1) === "," ? r.slice(0, -1) : r; });
      if (rows.length === 1 && rows[0] === "") rows = [];
      var mark = "    " + JSON.stringify(id) + ": ";
      var at = -1;
      for (var i = 0; i < rows.length; i++) if (rows[i].indexOf(mark) === 0) { at = i; break; }
      if (at >= 0) {
        if (newRow) rows[at] = newRow; else rows.splice(at, 1);
      } else {
        /* A card that had no heavy row gains one: it goes after the nearest card BEFORE it in data.js order
           that has a row, which is where writeCards would put it. */
        var order = [], re = /\n\{"id":("[^"]+")/g, m;
        while ((m = re.exec(dataText))) order.push(JSON.parse(m[1]));
        var have = {};
        rows.forEach(function (r, j) { have[JSON.parse(r.slice(4, r.indexOf(": ")))] = j; });
        var pos = 0;
        for (var k = order.indexOf(id) - 1; k >= 0; k--) if (order[k] in have) { pos = have[order[k]] + 1; break; }
        rows.splice(pos, 0, newRow);
      }
      if (!rows.length) throw new Error("card-lines: refusing to empty data-extra/" + prefixOf(id) + ".js");
      extraText = extraText.slice(0, bodyStart) + rows.join(",\n") + extraText.slice(close);
    }
    return { dataText: dataText, extraText: extraText };
  }

  /* ---- the sanitizer: app.js sanitizeHTML's allowlists, without a DOM ----------------------------
     app.js parses in an inert document; a Worker has no DOM, so this walks the markup as tokens and applies
     the SAME tables (SANITIZE_DROP / TAGS / ATTRS / COLOR / URL schemes). Allowlist, never blocklist: an
     unknown tag is unwrapped (its text stays), a dangerous one dropped with its contents, every attribute not
     named is removed, an `on…` attribute always, and a `<` that opens no tag is written as `&lt;`. The
     output holds only allowed tags with double-quoted values that contain no `"`, so re-parsing it yields
     what was checked. Unlike the DOM version it does not re-serialise text (a `>` or an `&nbsp;` is kept as
     written), which is why a curated card's untouched markup comes back byte for byte.
     CURATED_CLASSES adds the class names the shipped cards use (test-card-lines.js runs every shipped HTML
     field through this and requires it unchanged). */
  var SANITIZE_DROP = ["script", "style", "iframe", "frame", "frameset", "object", "embed", "applet",
    "link", "meta", "base", "form", "input", "button", "select", "option", "textarea", "svg", "math",
    "template", "noscript", "audio", "video", "source", "track", "canvas", "portal", "dialog"];
  var VOID_DROP = ["link", "meta", "base", "input", "embed", "source", "track", "frame"];
  var RAW_TEXT = ["script", "style", "textarea", "noscript", "template", "iframe"];
  var SANITIZE_TAGS = ["p", "div", "span", "br", "hr", "b", "strong", "i", "em", "u", "s", "sub", "sup",
    "small", "mark", "abbr", "code", "pre", "kbd", "blockquote", "q", "cite", "ul", "ol", "li", "dl", "dt", "dd",
    "h3", "h4", "h5", "h6", "a", "img", "figure", "figcaption", "details", "summary", "ruby", "rt", "rp"];
  var SANITIZE_ATTRS = {
    "*": ["class", "dir", "lang", "title", "style"],
    a: ["href", "rel", "target"],
    img: ["src", "alt", "width", "height", "loading"],
    span: ["data-k", "data-say"],
    details: ["open"],
    sup: ["data-fn"],
  };
  var SANITIZE_COLOR = /^(?:#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|[a-z]{3,20})$/i;
  var SANITIZE_CLASSES = ["blank", "dt", "dt-k", "dt-v", "tr-pinline", "tr-pin", "ttip", "ans-term",
    "card-img", "note", "quote", "small", "center", "fn", "keep-name"];
  var CURATED_CLASSES = ["dt-sub"];   // the data section's sub-line (a place under a date): 2,362 uses in the shipped cards
  /* A glossary key on a curated card is a Wikipedia slug, so it carries what the community rule refuses:
     brackets, commas, apostrophes, accents ("Social_War_(91–87_BCE)", "The_Farmer's_Instructions"). It is
     only ever an attribute value and a lookup key, so the curated rule refuses just what could leave the
     quotes or the tag: a double quote, angle brackets, whitespace, and an ampersand that could start an entity
     ("William_Cramp_&_Sons" keeps its bare one). */
  var CURATED_DATA_K = /^(?=.{1,200}$)(?:[^"<>&\s]|&(?![#a-zA-Z]))+$/;
  var SANITIZE_URL_SCHEMES = ["http", "https", "mailto"];
  var has = function (arr, v) { return arr.indexOf(v) >= 0; };

  function decodeEntities(s) {
    return String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);?/gi, function (all, e) {
      if (e[0] === "#") {
        var n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        try { return String.fromCodePoint(n); } catch (x) { return ""; }
      }
      var named = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", colon: ":", tab: "\t", newline: "\n", sol: "/", nbsp: "\u00a0" };
      return Object.prototype.hasOwnProperty.call(named, e.toLowerCase()) ? named[e.toLowerCase()] : all;
    });
  }
  // The live editor stores the expansion as the author types. Preserve markup, URLs
  // and decimal precision. A shared "kya" scales BOTH ends of a range.
  var SHORT_AGE = /<[^>]*>|https?:\/\/[^\s<>]+|\b(?:(\d+(?:,\d{3})*(?:\.\d+)?)(\s*(?:[–—−-]|to|and|or)\s*))?(\d+(?:,\d{3})*(?:\.\d+)?)((?:\s|&nbsp;|<\/?(?:i|b|em|strong|span)\b[^>]*>)*)([bgmk]ya)\b/gi;
  function expandDeepTime(value) {
    if (typeof value !== "string" || !/[bgmk]ya\b/i.test(value)) return value;
    return value.replace(SHORT_AGE, function (match, start, join, end, gap, unit) {
      if (!unit) return match;
      var u = unit[0].toLowerCase();
      function number(n) {
        return u === "k" ? Math.round(Number(n.replace(/,/g, "")) * 1000).toLocaleString("de-DE") : n;
      }
      var words = u === "k" ? "years ago" : (u === "m" ? "million" : "billion") + " years ago";
      if (!gap.replace(/<[^>]*>/g, "")) gap += " ";
      return (start ? number(start) + join : "") + number(end) + gap + words;
    });
  }
  // The file writers and CI refuse abbreviations, including those split by markup.
  // Citation titles keep their original spelling on disk and linkifySrcItem expands them.
  function deepTimeError(value, field) {
    if (typeof value === "string") {
      if (!/\d/.test(value) || !/ya\b|y<|&#/i.test(value)) return "";
      // Separate a row label from its value even when their spans touch.
      var text = decodeEntities(value.replace(/<\/span><span\b/gi, "</span> <span").replace(/<[^>]*>/g, ""))
        .replace(/https?:\/\/\S+/gi, " ").replace(/[<>\s]+/g, " ");
      var match = text.match(SHORT_AGE);
      if (!match) return "";
      return field + ': write "' + expandDeepTime(match[0]) + '" in place of "' + match[0] + '".';
    }
    if (value && typeof value === "object") {
      var keys = Object.keys(value);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (/^(sources|src|url|wiki|id|slug|tags|i18n)$/.test(k)) continue;
        var error = deepTimeError(value[k], field + "." + k);
        if (error) return error;
      }
    }
    return "";
  }
  function sanitizeUrl(raw, schemes) {
    var s = decodeEntities(String(raw == null ? "" : raw)).trim();
    if (!s) return false;
    var probe = "";
    for (var i = 0; i < s.length; i++) if (s.charCodeAt(i) > 32) probe += s.charAt(i);
    if (/^(?:javascript|data|vbscript|blob|file|about):/i.test(probe)) return false;
    if (/^(?:#|\/(?!\/)|\.{1,2}\/)/.test(probe)) return true;
    var m = /^([a-z][a-z0-9+.\-]*):/i.exec(probe);
    if (!m) return !/^\/\//.test(probe) || schemes.indexOf("https") >= 0;
    return schemes.indexOf(m[1].toLowerCase()) >= 0;
  }

  var ATTR_RE = /([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  var TAG_RE = /^<([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/;
  var END_RE = /^<\/([a-zA-Z][a-zA-Z0-9-]*)\s*>/;

  function cleanAttrs(tag, src, removed) {
    var out = "", own = SANITIZE_ATTRS[tag] || [], m, isAbs = false, href = null;
    ATTR_RE.lastIndex = 0;
    while ((m = ATTR_RE.exec(src))) {
      var name = m[1].toLowerCase();
      var bare = m[2] === undefined && m[3] === undefined && m[4] === undefined;
      var v = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : "";
      if (/^on/.test(name) || !(has(SANITIZE_ATTRS["*"], name) || has(own, name))) { removed.push(tag + "[" + name + "]"); continue; }
      if (name === "class") {
        var keep = v.split(/\s+/).filter(function (c) { return c && (has(SANITIZE_CLASSES, c) || has(CURATED_CLASSES, c) || /^uc-[\w-]+$/.test(c)); });
        if (keep.length !== v.split(/\s+/).filter(Boolean).length) removed.push(tag + ".class=" + v);
        if (!keep.length) continue;
        v = keep.join(" ");
      } else if (name === "href" || name === "src") {
        if (!sanitizeUrl(v, name === "src" ? ["http", "https"] : SANITIZE_URL_SCHEMES)) { removed.push(tag + "[" + name + "]=" + v.slice(0, 60)); continue; }
        if (name === "href") { href = v; isAbs = /^[a-z][a-z0-9+.\-]*:/i.test(decodeEntities(v).trim()); }
      } else if (name === "data-k") {
        if (!/^[\w:.\-]{1,120}$/.test(v) && !CURATED_DATA_K.test(v)) { removed.push(tag + "[data-k]"); continue; }
      } else if (name === "style") {
        var col = "";
        decodeEntities(v).split(";").forEach(function (decl) {
          var i = decl.indexOf(":");
          if (i < 0 || decl.slice(0, i).trim().toLowerCase() !== "color") return;
          var val = decl.slice(i + 1).trim();
          if (SANITIZE_COLOR.test(val)) col = val;
        });
        if (!col) { removed.push(tag + "[style]"); continue; }
        if (decodeEntities(v).replace(/\s+/g, "").replace(/;$/, "").toLowerCase() !== ("color:" + col).replace(/\s+/g, "").toLowerCase()) { removed.push(tag + "[style]=" + v); v = "color:" + col; }
      } else if (name === "target" || name === "rel") {
        continue;   // re-added below for an absolute link, so a crafted target cannot leak an opener
      }
      out += bare ? " " + name : " " + name + "=\"" + v.replace(/"/g, "&quot;") + "\"";
    }
    if (tag === "a" && href !== null && isAbs) {
      var tgt = /\starget="[^"]*"/.exec(src) || /\starget='[^']*'/.exec(src);
      out += " target=\"_blank\" rel=\"noopener noreferrer nofollow\"";
      if (!tgt) removed.push("a[target] added");
    }
    return out;
  }

  /* Returns the clean markup. `removed`, when passed, collects a note per thing taken out. */
  function sanitizeHTML(html, removed) {
    removed = removed || [];
    var src = String(html == null ? "" : html);
    if (src.indexOf("<") < 0) return src;
    var out = "", i = 0, n = src.length;
    while (i < n) {
      var lt = src.indexOf("<", i);
      if (lt < 0) { out += src.slice(i); break; }
      out += src.slice(i, lt);
      var rest = src.slice(lt, lt + 4000);
      if (rest.indexOf("<!--") === 0) {
        var ce = src.indexOf("-->", lt + 4);
        removed.push("comment");
        i = ce < 0 ? n : ce + 3; continue;
      }
      var m = TAG_RE.exec(rest);
      if (m) {
        var tag = m[1].toLowerCase();
        i = lt + m[0].length;
        if (has(SANITIZE_DROP, tag)) {
          removed.push("<" + tag + ">");
          if (m[3] === "/" || has(VOID_DROP, tag)) continue;
          if (has(RAW_TEXT, tag)) {
            var re = src.toLowerCase().indexOf("</" + tag, i);
            if (re < 0) { i = n; continue; }
            var gt = src.indexOf(">", re); i = gt < 0 ? n : gt + 1; continue;
          }
          var depth = 1, scan = new RegExp("<(/?)" + tag + "(?=[\\s/>])[^>]*>", "gi"), sm;
          scan.lastIndex = i;
          while ((sm = scan.exec(src))) { depth += sm[1] ? -1 : 1; if (!depth) break; }
          i = sm ? scan.lastIndex : n; continue;
        }
        if (!has(SANITIZE_TAGS, tag)) { removed.push("<" + tag + "> unwrapped"); continue; }
        out += "<" + tag + cleanAttrs(tag, m[2] || "", removed) + (m[3] ? " /" : "") + ">";
        continue;
      }
      var e = END_RE.exec(rest);
      if (e) {
        var et = e[1].toLowerCase();
        i = lt + e[0].length;
        if (has(SANITIZE_TAGS, et)) out += "</" + et + ">"; else removed.push("</" + et + ">");
        continue;
      }
      /* A "<" a browser reads as text ("P < .001": not followed by a letter, "/", "!" or "?") stays as
         written; one that only looks like a broken tag is escaped. */
      if (!/^<[a-zA-Z\/!?]/.test(rest)) { out += "<"; i = lt + 1; continue; }
      out += "&lt;"; removed.push("stray <"); i = lt + 1;
    }
    return out;
  }

  /* ---- the fields phase 1 may write, and their rules ------------------------------------------- */

  var HTML_FIELDS = ["question", "answer", "answerDate", "abstract"];
  var TL_DATE = /^-?\d{1,7}(?:-\d\d){0,2}$/;
  var isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  function mediaOf(v, kind, errs, notes) {
    if (!isObj(v)) { errs.push(kind + " must be an object or null"); return undefined; }
    var o = {};
    Object.keys(v).forEach(function (k) {
      if (["src", "title", "desc", "credit", "alt"].indexOf(k) < 0) { errs.push(kind + "." + k + " is not a known key"); return; }
      if (typeof v[k] !== "string") { errs.push(kind + "." + k + " must be text"); return; }
      if (v[k] !== "") o[k] = k === "desc" ? sanitizeHTML(v[k], notes) : v[k];
    });
    if (!o.src) return null;   // no picture: the field goes
    if (!sanitizeUrl(o.src, ["http", "https"])) errs.push(kind + ".src is not an http(s) or relative URL");
    if (!o.credit) errs.push(kind + " has no source (a picture is never saved uncredited)");
    return o;
  }
  /* FIELD → function(value, errs, notes) returning the value to store, or null to remove the key. */
  var FIELD_RULES = {
    answerText: function (v, errs) {
      if (v === null) return null;
      if (typeof v !== "string") { errs.push("answerText must be text"); return undefined; }
      if (/[<>]/.test(v)) { errs.push("answerText is plain text: no markup"); return undefined; }
      v = v.replace(/\s+/g, " ").trim();
      return v === "" ? null : v;
    },
    difficulty: function (v, errs) {
      if (v === null) return null;
      if (!(v === 1 || v === 2 || v === 3 || v === 4 || v === 5)) { errs.push("difficulty must be 1 to 5"); return undefined; }
      return v;
    },
    undatable: function (v, errs) {
      if (v === null || v === false) return null;
      if (v !== true) { errs.push("undatable must be true or false"); return undefined; }
      return true;
    },
    timeline: function (v, errs) {
      if (v === null || v === "none") return null;
      if (!isObj(v)) { errs.push("timeline must be { at } or { from, to }"); return undefined; }
      var ks = Object.keys(v).sort().join(",");
      var ok = (ks === "at" && TL_DATE.test(String(v.at))) || (ks === "from,to" && TL_DATE.test(String(v.from)) && TL_DATE.test(String(v.to)));
      if (!ok) { errs.push("timeline must be { at } or { from, to } with YYYY, YYYY-MM or YYYY-MM-DD dates"); return undefined; }
      return ks === "at" ? { at: String(v.at) } : { from: String(v.from), to: String(v.to) };
    },
    sources: function (v, errs, notes) {
      if (v === null) return null;
      if (!Array.isArray(v) || v.some(function (s) { return typeof s !== "string"; })) { errs.push("sources must be a list of citations"); return undefined; }
      var out = v.map(function (s) { return sanitizeHTML(s.trim(), notes); }).filter(Boolean);
      return out.length ? out : null;
    },
    dateCites: function (v, errs) {
      if (v === null) return null;
      var ok = Array.isArray(v) && v.every(function (r) { return r === null || (Array.isArray(r) && r.every(function (x) { return Number.isInteger(x) && x > 0; })); });
      if (!ok) { errs.push("dateCites must be a list of null or lists of citation numbers"); return undefined; }
      return v.some(Array.isArray) ? v : null;
    },
    image: function (v, errs, notes) { return v === null ? null : mediaOf(v, "image", errs, notes); },
    video: function (v, errs, notes) { return v === null ? null : mediaOf(v, "video", errs, notes); },
    questions: function (v, errs) {   // one question per card (CLAUDE.md): the extras can only be removed
      if (v === null || (Array.isArray(v) && !v.length)) return null;
      errs.push("questions: a card asks one question; extra phrasings cannot be saved");
      return undefined;
    },
  };
  HTML_FIELDS.forEach(function (f) {
    FIELD_RULES[f] = function (v, errs, notes) {
      if (v === null) v = "";
      if (typeof v !== "string") { errs.push(f + " must be text"); return undefined; }
      var clean = sanitizeHTML(v, notes);
      if (clean.replace(/<[^>]*>/g, "").trim() === "") {
        if (f === "question" || f === "answer") { errs.push(f + " cannot be empty"); return undefined; }
        return null;
      }
      return clean;
    };
  });
  var SAVE_FIELDS = Object.keys(FIELD_RULES);

  /* Apply `fields` to `card`: { card, errors, notes, changed }. `errors` refuses the save; `notes` lists
     what the sanitizer took out (the save goes ahead with the clean value, and the editor is told). */
  function applyFields(card, fields) {
    var errs = [], notes = [], next = JSON.parse(JSON.stringify(card)), changed = [];
    if (!isObj(fields)) return { card: card, errors: ["fields must be an object"], notes: notes, changed: changed };
    Object.keys(fields).forEach(function (f) {
      if (!Object.prototype.hasOwnProperty.call(FIELD_RULES, f)) { errs.push("unknown field: " + f); return; }
      var v = FIELD_RULES[f](fields[f], errs, notes);
      if (v === undefined) return;
      var dateError = f !== "sources" && deepTimeError(v, card.id + "." + f);
      if (dateError) { errs.push(dateError); return; }
      var before = JSON.stringify(next[f]);
      if (v === null) delete next[f]; else next[f] = v;
      if (JSON.stringify(next[f]) !== before) changed.push(f);
    });
    if (next.image && next.video) {
      if (Object.prototype.hasOwnProperty.call(fields, "video") && fields.video) delete next.image; else delete next.video;   // one frame per card
    }
    return { card: next, errors: errs, notes: notes, changed: changed };
  }

  /* THE WHOLE SAVE, minus the I/O: what functions/api/admin-save.js does between reading the two files from
     main and committing them. Resolves to one of
       { status: 200, dataText, extraText, card, base, changed, notes }   — the new texts and the new base
       { status: 200, unchanged: true, card, base }                         — nothing to commit
       { status: 409, card, base }       — the card's lines on main are not the ones the editor opened
       { status: 404 | 400, error }       — no such card / a field refused
     `base` is sha256Hex(baseString(light line, extra row)). */
  function prepareSave(dataText, extraText, req) {
    var id = req && req.id;
    if (typeof id !== "string" || !/^[a-z0-9]+-\d{1,4}$/.test(id)) return Promise.resolve({ status: 400, error: "bad card id" });
    var cur;
    try { cur = readCard(dataText, extraText, id); } catch (e) { return Promise.resolve({ status: 400, error: String(e.message || e) }); }
    if (!cur) return Promise.resolve({ status: 404, error: id + " is not in data.js (phase 1 saves existing cards only)" });
    return sha256Hex(cur.baseText).then(function (base) {
      if (req.base !== base) return { status: 409, card: cur.card, base: base };
      var r = applyFields(cur.card, req.fields);
      if (r.errors.length) return { status: 400, error: r.errors.join("; ") };
      if (!r.changed.length) return { status: 200, unchanged: true, card: cur.card, base: base, notes: r.notes };
      var out = spliceCard(dataText, extraText, r.card);
      var after = readCard(out.dataText, out.extraText, id);
      return sha256Hex(after.baseText).then(function (nb) {
        return { status: 200, dataText: out.dataText, extraText: out.extraText, card: after.card, base: nb, changed: r.changed, notes: r.notes };
      });
    });
  }

  return {
    prepareSave: prepareSave,
    EXTRA_FIELDS: EXTRA_FIELDS, KEY_ORDER: KEY_ORDER, SAVE_FIELDS: SAVE_FIELDS, CURATED_CLASSES: CURATED_CLASSES,
    stringifyCard: stringifyCard, splitCard: splitCard, prefixOf: prefixOf, isHeavy: isHeavy,
    lightLineAt: lightLineAt, extraLineAt: extraLineAt, cardFromLines: cardFromLines, readCard: readCard,
    baseString: baseString, sha256Hex: sha256Hex, linesOf: linesOf, baseOf: baseOf, spliceCard: spliceCard,
    sanitizeHTML: sanitizeHTML, applyFields: applyFields,
    deepTimeError: deepTimeError, expandDeepTime: expandDeepTime,
  };
});
