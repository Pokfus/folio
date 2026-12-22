/* ============================================================================
   listen/listen.js — THE LIBRARY'S READ-ALOUD PLAYER, device voice (Dec 2026, phase 1 of
   docs/library-audiobook-plan.md; the dock of mockup design 1 with the options of design 4).

   Lazy (bundle `listen`, beside listen/segment.js and listen/pron/index.js). app.js keeps only the
   Listen button, the selection menu's two rows and the hooks named in `ctx` (see PAGES.book's
   `listenCtx`); everything else is here, behind window.FolioListen:

     open(ctx, opts)  start (or move) the player; opts.range = "Read from here"
     stop()           silence it and take the dock away (render() calls it on every navigation)
     isOpen()         the dock is up
     owns()           the voice owns the reading place (playing) — PAGES.book's markPos stands down
     key(e)           the player's keys; true when it took the key

   The rules that matter, each explained where it is kept:
     · the SENTENCE is the one unit, built from the PAINTED chapter (`build`), so it reads what the
       reader sees after the units, spelling and era passes; a DOM Range per sentence carries the
       highlight and the tap without touching the prose;
     · PAUSE IS CANCEL-AND-REMEMBER and resume restarts the sentence (`pause`);
     · while it plays the voice owns the reading place (`placeNow`);
     · nothing pulls the page back after the reader scrolled away, without a tap (`userScrolled`).
   ============================================================================ */
(function () {
  "use strict";
  // asked for when used, never kept from load time: a bundle's files run in whatever order they land, and this one may land before segment.js
  const segLib = () => window.FolioSegment;
  const KEY = "folio.listen.v1";
  const RATES = [0.8, 1, 1.25, 1.5, 2];
  const SLEEPS = [["off", "Off"], ["15", "15 m"], ["30", "30 m"], ["ch", "End of ch."]];
  const HOLD_MS = 450;        // ↺ / ↻ held this long step a paragraph
  const BACK_MS = 2000;       // ↺ inside the first 2 s of a sentence goes to the one before (the podcast rule)
  const TAP_WAIT = 280;       // a phone's double tap turns the language over: a jump waits it out
  const SKIP = "sup.fn,.bk-n,.bk-notes,[hidden],[aria-hidden='true'],script,style,.ls-skip";
  const BLOCK = "p,li,h1,h2,h3,h4,h5,h6,blockquote,div,dd,dt,td,th,figcaption,pre";
  const TAP_SKIP = "a,button,input,select,textarea,label,.ttip,.fn,.src-note,.bk-n,.bk-hl,[role='button'],[contenteditable='true']";

  const hasHL = !!(window.CSS && CSS.highlights && typeof window.Highlight === "function");
  const synth = window.speechSynthesis;

  function loadSet() {
    let o = {};
    try { o = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    return {
      rate: RATES.indexOf(+o.rate) >= 0 ? +o.rate : 1,
      voice: typeof o.voice === "string" ? o.voice : "",
      follow: o.follow !== false,
      mode: o.mode === "or" || o.mode === "alt" ? o.mode : "en",
    };
  }
  function saveSet() { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) {} }

  let set = loadSet();
  let ctx = null, dock = null, open = false, playing = false, gen = 0;
  let sents = [], blocks = [], cur = 0, chN = null;
  let startedAt = 0, lastAct = 0, busyUntil = 0, watch = 0;
  let follow = true, suspended = false, autoUntil = 0;
  let sleep = "off", sleepAt = 0;
  let resumeOnPaint = false, lex = null, tapT = 0, lastWord = null;
  const off = [];   // listeners to take away on stop

  /* ---------------- the sentence model ---------------- */

  function modeNow() {
    if (set.mode === "en" || !ctx.pageEl.querySelector(".bk-bi") || !origVoice()) return "en";
    return set.mode;
  }
  function origVoice() { return ctx.b.origLang ? ctx.speechVoiceFor(ctx.b.origLang) : null; }
  function canOrig() { const c = ctx.getCur(); return !!(ctx.b.origLang && origVoice() && c && !c.intro); }

  /* The roots to read, in the order they are read. With paired rows, "en" reads the English column of
     every row, "or" the original's, and "alt" each row's original and then its English — the shelf's
     section pairing, made audible. */
  function roots(mode) {
    const pg = ctx.pageEl;
    if (!pg.querySelector(".bk-bi")) return Array.from(pg.querySelectorAll(".bk-prose")).map((el) => ({ el, lang: "en" }));
    const out = [];
    pg.querySelectorAll(".bk-row").forEach((row) => {
      const en = row.querySelector(".bk-col-en"), or = row.querySelector(".bk-col-or");
      const orL = (or && or.getAttribute("lang")) || ctx.b.origLang;
      if (mode === "or" || mode === "alt") { if (or) out.push({ el: or, lang: orL }); }
      if (mode === "en" || mode === "alt") { if (en) out.push({ el: en, lang: "en" }); }
    });
    return out;
  }

  /* Text nodes are grouped by their nearest block ancestor (a <br> counts as a line break), each block
     is split by FolioSegment.sentences, and every sentence keeps a Range mapped back through the text
     nodes' offsets. Footnote markers and section numbers are skipped, so they are neither said nor lit. */
  function build() {
    sents = []; blocks = [];
    const pg = ctx.pageEl, mode = modeNow();
    const head = pg.querySelector(".bk-ch-head");
    if (head && head.textContent.trim()) {
      const text = Array.from(head.children).map((e) => e.textContent.trim()).filter(Boolean).join(". ");
      const r = document.createRange(); r.selectNodeContents(head);
      blocks.push({ el: head, segs: null, first: 0, last: 0, chars: text.length, head: true });
      sents.push({ b: 0, s: 0, e: text.length, text: text, lang: "en", range: r });
    }
    roots(mode).forEach((ro) => {
      let blk = null, raw = "", segs = [];
      const flush = () => {
        if (blk && raw.trim()) addBlock(blk, raw, segs, ro.lang);
        blk = null; raw = ""; segs = [];
      };
      const w = document.createTreeWalker(ro.el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.nodeType === 1 && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      let n;
      while ((n = w.nextNode())) {
        if (n.nodeType === 1) { if (n.tagName === "BR" && blk) { segs.push({ node: null, at: raw.length, len: 1 }); raw += "\n"; } continue; }
        if (!n.nodeValue) continue;
        let el = n.parentElement.closest(BLOCK);
        if (!el || !ro.el.contains(el)) el = ro.el;
        if (el !== blk) { flush(); blk = el; }
        segs.push({ node: n, at: raw.length, len: n.nodeValue.length });
        raw += n.nodeValue;
      }
      flush();
    });
  }
  function addBlock(el, raw, segs, lang) {
    const pairs = segLib().sentences(raw, lang);
    if (!pairs.length) return;
    const bi = blocks.length, first = sents.length;
    const blk = { el, segs, first, last: first + pairs.length - 1, chars: 0, lang };
    blocks.push(blk);
    pairs.forEach(([s, e]) => {
      const r = rangeOf(blk, s, e);
      if (!r) return;
      sents.push({ b: bi, s, e, text: raw.slice(s, e), lang, range: r });
      blk.chars += e - s;
    });
    blk.last = sents.length - 1;
    if (blk.last < first) blocks.pop();
  }
  // a block's character offset → (text node, offset); `end` takes the earlier node at a seam
  function locate(segs, off, end) {
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i];
      if (!g.node) continue;
      if (end ? (off > g.at && off <= g.at + g.len) : (off >= g.at && off < g.at + g.len)) return [g.node, off - g.at];
    }
    if (!end) { for (let i = 0; i < segs.length; i++) if (segs[i].node && segs[i].at >= off) return [segs[i].node, 0]; }
    else { for (let i = segs.length - 1; i >= 0; i--) if (segs[i].node && segs[i].at + segs[i].len <= off) return [segs[i].node, segs[i].len]; }
    return null;
  }
  function rangeOf(blk, s, e) {
    const a = locate(blk.segs, s, false), z = locate(blk.segs, e, true);
    if (!a || !z) return null;
    try { const r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(z[0], z[1]); return r; } catch (x) { return null; }
  }
  // which sentence holds a DOM point (a caret, a selection's start); linear, since "alt" is not document order
  function sentenceAt(node, offset) {
    for (let i = 0; i < sents.length; i++) {
      try { if (sents[i].range.comparePoint(node, offset) === 0) return i; } catch (e) {}
    }
    // between two sentences (a space, a skipped marker): the next one after the point
    for (let i = 0; i < sents.length; i++) {
      try { if (sents[i].range.comparePoint(node, offset) < 0) return i; } catch (e) {}
    }
    return -1;
  }

  /* ---------------- the words as said ---------------- */

  /* Whitespace collapsed (with an index map back to the printed text) and the book's lexicon applied —
     to ENGLISH only: a respelling is English spelling-for-sound, and handed to a Chinese voice it is
     noise. "&c." rides in the same lexicon so its offsets map like any respelt name. */
  function earOf(s) {
    let out = "", sp = false;
    const idx = [];
    for (let i = 0; i < s.text.length; i++) {
      const ch = s.text[i];
      if (ch === "­" || ch === "​") continue;
      if (/\s/.test(ch)) { if (out && !sp) { out += " "; idx.push(i); sp = true; } continue; }
      sp = false; out += ch; idx.push(i);
    }
    if (sp) { out = out.slice(0, -1); idx.pop(); }
    const r = s.lang === "en" && lex ? segLib().respell(out, lex) : { text: out, map: [] };
    let at = 0;
    const parts = segLib().chunks(r.text).map((p) => {
      const k = r.text.indexOf(p, at), o = k < 0 ? at : k;
      at = o + p.length;
      return { text: p, off: o };
    });
    return { parts, map: r.map, idx };
  }

  /* ---------------- the engine ---------------- */

  function voiceEn() {
    const vs = ctx.ttsEnVoices();
    return (set.voice && vs.find((v) => v.voiceURI === set.voice)) || ctx.ttsVoiceEn() || vs[0] || null;
  }
  function cancel() { try { synth.cancel(); } catch (e) {} }

  // start sentence i from its first word; `soft` = it follows a natural end, so there is nothing to cancel
  function speakAt(i, soft) {
    const g = ++gen;
    if (!soft) cancel();
    cur = i; playing = true; startedAt = Date.now();
    busyUntil = Date.now() + 1500;
    showSentence();
    // ≥60 ms after cancel(): Chrome swallows a speak() issued straight after one
    setTimeout(() => { if (g === gen && open) speakSentence(g); }, soft ? 0 : 70);
  }
  function speakSentence(g) {
    const s = sents[cur];
    if (!s) return;
    const ear = earOf(s);
    const v = s.lang === "en" ? voiceEn() : origVoice();
    let k = 0;
    const next = () => {
      if (g !== gen) return;
      if (k >= ear.parts.length) { sentenceDone(g); return; }
      const part = ear.parts[k++];
      const u = new SpeechSynthesisUtterance(part.text);
      if (v) {
        u.voice = v;
        /* THE UTTERANCE'S LANGUAGE MUST BE THE VOICE'S OWN (see speakTTSPart in app.js): some engines pick
           the voice from `lang` and ignore `voice` when the two disagree; Android says en_GB for en-GB. */
        u.lang = String(v.lang || "").replace(/_/g, "-") || (s.lang === "en" ? "en-GB" : s.lang);
      } else u.lang = s.lang === "en" ? "en-GB" : s.lang;
      u.rate = set.rate;
      u.onstart = () => { lastAct = Date.now(); };
      u.onboundary = (e) => { lastAct = Date.now(); if (g === gen && e.name !== "sentence") word(s, ear, part, e); };
      u.onend = () => { lastAct = Date.now(); next(); };
      u.onerror = (e) => { if (e && (e.error === "interrupted" || e.error === "canceled")) return; lastAct = Date.now(); next(); };
      lastAct = Date.now();
      try { synth.speak(u); } catch (e) { next(); }
    };
    next();
  }
  function sentenceDone(g) {
    if (g !== gen || !open) return;
    const last = cur >= sents.length - 1;
    if (sleepAt && Date.now() >= sleepAt) { sleep = "off"; sleepAt = 0; pause(); sync(); return; }
    if (last && sleep === "ch") { sleep = "off"; pause(); sync(); return; }
    if (!last) { speakAt(cur + 1, true); return; }
    // the chapter is done: on to the next, which continues at its heading once it has painted (onPaint)
    const chs = ctx.chapters, ci = chs.indexOf(ctx.getCur());
    if (ci < 0 || ci >= chs.length - 1) { pause(); ctx.toast("The end of the book."); return; }
    gen++; playing = false; resumeOnPaint = true; busyUntil = Date.now() + 4000;
    ctx.go(chs[ci + 1]);
  }
  function pause() {
    gen++; cancel(); playing = false; resumeOnPaint = false;
    if (hasHL) CSS.highlights.delete("ls-word");
    sync();
  }
  function play() { if (!sents.length) return; speakAt(Math.min(cur, sents.length - 1)); }
  function toggle() { if (playing) pause(); else play(); }

  // move to sentence i; playing or not, the voice stays as it was (a paused player stays paused)
  function jump(i) {
    i = Math.max(0, Math.min(sents.length - 1, i));
    if (playing) speakAt(i);
    else { cur = i; startedAt = Date.now(); showSentence(); }
  }
  function stepBack() { jump(playing && Date.now() - startedAt >= BACK_MS ? cur : cur - 1); }
  function stepFwd() { if (cur < sents.length - 1) jump(cur + 1); else if (playing) sentenceDone(gen); }
  function paraBack() {
    const b = sents[cur] ? sents[cur].b : 0;
    const atStart = blocks[b] && blocks[b].first === cur && !(playing && Date.now() - startedAt >= BACK_MS);
    const tb = atStart ? Math.max(0, b - 1) : b;
    if (blocks[tb]) jump(blocks[tb].first);
  }
  function paraFwd() { const b = sents[cur] ? sents[cur].b : 0; if (blocks[b + 1]) jump(blocks[b + 1].first); }
  function chapter(d) {
    const chs = ctx.chapters, ci = chs.indexOf(ctx.getCur()) + d;
    if (ci < 0 || ci >= chs.length) return;
    const was = playing;
    gen++; cancel(); playing = false;
    resumeOnPaint = was; busyUntil = Date.now() + 4000;
    ctx.go(chs[ci]);
  }

  /* The watchdog: an engine that goes quiet without an end event (Chrome's cut-out, a network voice that
     drops) would stop the book dead, so a silence of 1.5 s with nothing pending moves on. It is also how the
     player notices its page has gone (render() replaces #view without telling anyone). */
  function tick() {
    if (!ctx || !ctx.pageEl.isConnected) { stop(); return; }
    if (sleepAt) sync();
    if (!playing || Date.now() < busyUntil) return;
    let speaking = true;
    try { speaking = synth.speaking || synth.pending; } catch (e) {}
    if (!speaking && Date.now() - lastAct > 1500) sentenceDone(gen);
  }

  /* ---------------- what the reader sees ---------------- */

  function showSentence() {
    const s = sents[cur];
    if (!s) return;
    if (hasHL) {
      CSS.highlights.set("ls-now", new Highlight(s.range));
      CSS.highlights.delete("ls-word");
    } else {
      ctx.pageEl.querySelectorAll(".ls-para").forEach((el) => el.classList.remove("ls-para"));
      if (blocks[s.b]) blocks[s.b].el.classList.add("ls-para");
    }
    if (playing) placeNow();
    followNow();
    sync();
  }
  // a voice's word event, carried back through the chunk, the respelling and the whitespace map
  function word(s, ear, part, e) {
    if (!hasHL || typeof e.charIndex !== "number") return;
    const src = segLib().toSource(ear.map, part.off + e.charIndex);
    const ri = ear.idx[Math.min(src, ear.idx.length - 1)];
    if (ri == null) return;
    let z = ri;
    while (z < s.text.length && /[\p{L}\p{M}\p{N}'’\-]/u.test(s.text[z])) z++;
    if (z === ri) z = Math.min(s.text.length, ri + Math.max(1, e.charLength || 1));
    const blk = blocks[s.b];
    const r = blk && blk.segs ? rangeOf(blk, s.s + ri, s.s + z) : null;
    if (r) { CSS.highlights.set("ls-word", new Highlight(r)); lastWord = r; }
  }
  function rectOf(i) {
    const s = sents[i];
    if (!s) return null;
    const rs = s.range.getClientRects();
    for (let k = 0; k < rs.length; k++) if (rs[k].width || rs[k].height) return rs[k];
    const r = s.range.getBoundingClientRect();
    return r.width || r.height ? r : null;
  }
  function barBottom() {
    const bw = document.querySelector(".bk-barwrap");
    return bw ? Math.max(0, bw.getBoundingClientRect().bottom) : 0;
  }
  function dockTop() {
    const el = dock && (window.matchMedia("(max-width:640px)").matches ? dock.querySelector(".ls-strip") : dock.querySelector(".ls-desk"));
    const r = el ? el.getBoundingClientRect() : null;
    return r && r.height ? r.top : window.innerHeight;
  }
  function inBand(r) { return r && r.top >= barBottom() + 8 && r.bottom <= dockTop() - 16; }

  // keep the voice in view: the sentence goes ~35% down the window, and only when it has left a comfortable band
  function followNow(force) {
    if (!follow || (suspended && !force)) { chip(); return; }
    const r = rectOf(cur);
    if (!r || (!force && inBand(r))) { chip(); return; }
    const want = Math.max(barBottom() + 16, window.innerHeight * 0.35);
    autoUntil = Date.now() + 900;
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - want), behavior: ctx.prefersReducedMotion() ? "auto" : "smooth" });
    suspended = false; chip();
  }
  function userScrolled() {
    if (!open || !follow || Date.now() < autoUntil) return;
    suspended = true;
    requestAnimationFrame(chip);
  }
  // "↑ Back to the voice": shown only while following is suspended and the sentence is out of the band
  function chip() {
    if (!dock) return;
    const el = dock.querySelector(".ls-chip");
    if (!follow || !suspended) { el.hidden = true; return; }
    const r = rectOf(cur);
    if (r && inBand(r)) { suspended = false; el.hidden = true; return; }
    el.hidden = false;
    el.textContent = (r && r.top < barBottom() ? "↑" : "↓") + " Back to the voice";
  }

  /* THE VOICE OWNS THE READING PLACE (owner's decision, Dec 2026): while it plays, the place is the
     sentence being read, not the scroll — so a reader who listens on a phone opens the laptop at the line
     they heard. setReadingPos throttles small moves itself. */
  function placeNow() {
    const r = rectOf(cur), pg = ctx.pageEl;
    if (!r || !pg.offsetHeight) return;
    const top = pg.getBoundingClientRect().top;
    ctx.setReadingPos(ctx.b.id, ctx.getCur().n, Math.max(0, Math.min(1, (r.top - top) / pg.offsetHeight)));
  }

  /* ---------------- the dock ---------------- */

  const I = {
    prev: '<path d="M6 5v14"/><path d="M19 6l-9 6 9 6z" fill="currentColor"/>',
    next: '<path d="M18 5v14"/><path d="M5 6l9 6-9 6z" fill="currentColor"/>',
    back: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><polyline points="4 3 4 8 9 8"/>',
    fwd: '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><polyline points="20 3 20 8 15 8"/>',
    play: '<path d="M8 5l12 7-12 7z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
    close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
    follow: '<path d="M12 5v14"/><polyline points="6 13 12 19 18 13"/>',
  };
  const svg = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + "</svg>";
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const btn = (act, k, label, cls) => `<button type="button" class="ls-b ${cls || ""}" data-act="${act}" aria-label="${label}" title="${label}">${svg(k)}</button>`;
  const controls = (big) =>
    btn("prevch", "prev", "Previous " + ctx.b.chapterWord.toLowerCase(), "ls-ch") +
    btn("back", "back", "Back a sentence (hold: a paragraph)", "ls-step") +
    `<button type="button" class="ls-play${big ? " ls-play-big" : ""}" data-act="toggle" aria-label="Play">${svg("play")}</button>` +
    btn("fwd", "fwd", "Forward a sentence (hold: a paragraph)", "ls-step") +
    btn("nextch", "next", "Next " + ctx.b.chapterWord.toLowerCase(), "ls-ch");

  function seg(name, opts, label, cls) {
    return `<div class="ls-opt${cls ? " " + cls : ""}"><div class="ls-opt-h">${label}</div><div class="ls-seg" role="group" aria-label="${label}">` +
      opts.map(([v, t]) => `<button type="button" data-set="${name}" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join("") + "</div></div>";
  }
  function optionsHTML() {
    const vs = ctx.ttsEnVoices();
    return seg("rate", RATES.map((r) => [r, r === 2 ? "2×" : r === 1 ? "1.0" : String(r)]), "Speed") +
      seg("sleep", SLEEPS, "Sleep timer") +
      seg("mode", [["en", "English"], ["or", ctx.b.origName || "Original"], ["alt", "Alternate"]], "Read", "ls-read-opt") +
      `<div class="ls-opt"><label class="ls-opt-h" for="lsVoice${optN}">Voice</label>` +
      `<select class="ls-voice" id="lsVoice${optN++}" data-set="voice"><option value="">Automatic (best available)</option>` +
      vs.map((v) => `<option value="${esc(v.voiceURI)}">${esc(v.name)}${v.lang ? " · " + esc(v.lang) : ""}</option>`).join("") +
      `</select><p class="ls-note">The device's voice may stop when the screen turns off.</p></div>`;
  }
  let optN = 0;

  function makeDock() {
    dock = document.createElement("div");
    dock.className = "ls-dock";
    dock.setAttribute("role", "region");
    dock.setAttribute("aria-label", "Read aloud");
    dock.innerHTML =
      `<button type="button" class="ls-chip" data-act="refollow" hidden></button>` +
      `<div class="ls-bubble" hidden></div>` +
      `<div class="ls-desk">
         <div class="ls-bar" data-bar></div>
         <div class="ls-row">
           <div class="ls-where"><div class="ls-where-t"></div><div class="ls-where-s"></div></div>
           <div class="ls-ctl">${controls(false)}</div>
           <div class="ls-right">
             <button type="button" class="ls-pill ls-rate" data-act="opts" aria-haspopup="true" aria-expanded="false" title="Speed and options"></button>
             <button type="button" class="ls-pill ls-follow" data-act="follow" aria-pressed="true" title="Keep the page on the voice (F)">${svg("follow")}<span>Follow</span></button>
             <button type="button" class="ls-b ls-more" data-act="opts" aria-haspopup="true" aria-expanded="false" aria-label="Options" title="Options">${svg("more")}</button>
             ${btn("close", "close", "Close the player", "ls-close")}
           </div>
         </div>
         <div class="ls-pop" role="dialog" aria-label="Read-aloud options" hidden>${optionsHTML()}</div>
       </div>
       <div class="ls-strip">
         <div class="ls-strip-bar"><i></i></div>
         <div class="ls-strip-row">
           <div class="ls-strip-txt"><div class="ls-snip"></div><div class="ls-strip-s"></div></div>
           ${btn("back", "back", "Back a sentence", "ls-step")}
           <button type="button" class="ls-play" data-act="toggle" aria-label="Play">${svg("play")}</button>
           ${btn("fwd", "fwd", "Forward a sentence", "ls-step")}
         </div>
       </div>
       <div class="ls-scrim" data-act="sheetclose" hidden></div>
       <div class="ls-sheet" role="dialog" aria-label="Read-aloud player" hidden>
         <button type="button" class="ls-grab" data-act="sheetclose" aria-label="Close the sheet"><i></i></button>
         <div class="ls-sh-t"></div><div class="ls-sh-s"></div>
         <div class="ls-bar" data-bar></div>
         <div class="ls-times"><span class="ls-el"></span><span class="ls-pn"></span><span class="ls-rem"></span></div>
         <div class="ls-ctl ls-ctl-big">${controls(true)}</div>
         ${optionsHTML()}
         <div class="ls-sh-foot">
           <button type="button" class="ls-pill ls-follow" data-act="follow" aria-pressed="true">${svg("follow")}<span>Follow the voice</span></button>
           <button type="button" class="ls-pill" data-act="close">Close the player</button>
         </div>
       </div>`;
    document.body.appendChild(dock);
    wireDock();
  }

  function wireDock() {
    let held = false, holdT = 0;
    dock.addEventListener("pointerdown", (e) => {
      const b = e.target.closest('[data-act="back"],[data-act="fwd"]');
      if (!b) return;
      held = false; clearTimeout(holdT);
      holdT = setTimeout(() => { held = true; b.dataset.act === "back" ? paraBack() : paraFwd(); }, HOLD_MS);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((t) => dock.addEventListener(t, () => clearTimeout(holdT), true));
    dock.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act],[data-set]");
      if (!t) {
        // a tap on the strip itself (not one of its buttons) opens the sheet
        if (e.target.closest(".ls-strip")) sheet(true);
        return;
      }
      if (t.dataset.set && t.tagName === "BUTTON") { setOpt(t.dataset.set, t.dataset.v); return; }
      switch (t.dataset.act) {
        case "toggle": toggle(); break;
        case "back": if (held) held = false; else stepBack(); break;
        case "fwd": if (held) held = false; else stepFwd(); break;
        case "prevch": chapter(-1); break;
        case "nextch": chapter(1); break;
        case "opts": pop(); break;
        case "follow": setFollow(!follow); break;
        case "refollow": suspended = false; followNow(true); break;
        case "close": stop(); break;
        case "sheetclose": sheet(false); break;
      }
    });
    dock.addEventListener("change", (e) => {
      if (e.target.matches("select[data-set='voice']")) setOpt("voice", e.target.value);
    });
    // the sheet closes on a downward swipe from its top
    const sh = dock.querySelector(".ls-sheet");
    let sy = null;
    sh.addEventListener("touchstart", (e) => { sy = sh.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
    sh.addEventListener("touchend", (e) => {
      if (sy != null && e.changedTouches[0].clientY - sy > 70) sheet(false);
      sy = null;
    }, { passive: true });
    dock.querySelectorAll("[data-bar]").forEach(wireBar);
  }

  /* The paragraph-segmented bar is the scrubber. A click on a segment goes to its first sentence; a drag
     previews the sentence under the pointer and jumps there on release. */
  function wireBar(bar) {
    let drag = null;
    const at = (x) => {
      const segs = bar.children;
      for (let k = 0; k < segs.length; k++) {
        const r = segs[k].getBoundingClientRect();
        if (x <= r.right || k === segs.length - 1) {
          const blk = blocks[k];
          if (!blk) return null;
          const f = Math.max(0, Math.min(1, (x - r.left) / (r.width || 1)));
          let acc = 0, want = f * blk.chars;
          for (let i = blk.first; i <= blk.last; i++) { acc += sents[i].e - sents[i].s; if (acc >= want) return { k, i }; }
          return { k, i: blk.last };
        }
      }
      return null;
    };
    bar.addEventListener("pointerdown", (e) => {
      if (!blocks.length) return;
      drag = { x: e.clientX, moved: false, hit: at(e.clientX) };
      try { bar.setPointerCapture(e.pointerId); } catch (x) {}
      e.preventDefault();
    });
    bar.addEventListener("pointermove", (e) => {
      if (!drag) return;
      if (Math.abs(e.clientX - drag.x) > 4) drag.moved = true;
      if (!drag.moved) return;
      drag.hit = at(e.clientX);
      if (drag.hit) bubble(drag.hit, e.clientX, bar);
    });
    const end = () => {
      if (!drag) return;
      const d = drag; drag = null;
      dock.querySelector(".ls-bubble").hidden = true;
      if (!d.hit) return;
      jump(d.moved ? d.hit.i : blocks[d.hit.k].first);
    };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", () => { drag = null; dock.querySelector(".ls-bubble").hidden = true; });
  }
  function bubble(hit, x, bar) {
    const el = dock.querySelector(".ls-bubble"), s = sents[hit.i];
    const min = Math.round(segLib().secondsFor(charsBefore(hit.i), set.rate) / 60);
    const label = blocks[hit.k].head ? "Title" : "¶" + paraNo(hit.k);
    el.innerHTML = `<div class="ls-bubble-h">${label} · ~${min} min · release to jump</div><div class="ls-bubble-t">${esc(s.text.replace(/\s+/g, " ").slice(0, 90))}${s.text.length > 90 ? "…" : ""}</div>`;
    el.hidden = false;
    const br = bar.getBoundingClientRect(), w = el.offsetWidth;
    el.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, x - w / 2)) + "px";
    el.style.bottom = (window.innerHeight - br.top + 10) + "px";
  }

  function pop(force) {
    const p = dock.querySelector(".ls-pop");
    if (window.matchMedia("(max-width:640px)").matches) { sheet(true); return; }
    const show = force != null ? force : p.hidden;
    p.hidden = !show;
    dock.querySelectorAll('.ls-desk [data-act="opts"]').forEach((b) => b.setAttribute("aria-expanded", show ? "true" : "false"));
  }
  function sheet(show) {
    dock.querySelector(".ls-sheet").hidden = !show;
    dock.querySelector(".ls-scrim").hidden = !show;
    dock.classList.toggle("ls-sheet-on", !!show);
    if (show) sync();
  }
  function setFollow(v) {
    follow = set.follow = !!v; saveSet();
    suspended = false;
    if (follow) followNow(true);
    sync();
  }

  function setOpt(name, v) {
    if (name === "rate") { set.rate = +v; saveSet(); }
    else if (name === "voice") { set.voice = v; saveSet(); if (playing) speakAt(cur); }
    else if (name === "sleep") {
      sleep = v; sleepAt = v === "15" || v === "30" ? Date.now() + v * 60000 : 0;
    } else if (name === "mode") setMode(v);
    sync();
  }
  function setMode(v) {
    if (v === set.mode) return;
    const row = sents[cur] && blocks[sents[cur].b] ? blocks[sents[cur].b].el.closest(".bk-row") : null;
    set.mode = v; saveSet();
    const go = () => {
      const was = playing;
      gen++; cancel(); playing = false;
      build();
      let i = 0;
      if (row) { const k = sents.findIndex((s) => row.contains(blocks[s.b].el)); if (k >= 0) i = k; }
      cur = i;
      if (was) speakAt(i); else showSentence();
      bars();
    };
    if (v !== "en" && !ctx.pageEl.querySelector(".bk-bi")) {
      ctx.ensureOriginal().then((ok) => { if (!open) return; if (!ok) ctx.toast("The " + (ctx.b.origName || "original") + " could not be loaded."); go(); });
    } else go();
  }

  function charsBefore(i) { let n = 0; for (let k = 0; k < i && k < sents.length; k++) n += sents[k].e - sents[k].s; return n; }
  function paraNo(k) { return blocks[0] && blocks[0].head ? k : k + 1; }
  function paraCount() { return blocks.length - (blocks[0] && blocks[0].head ? 1 : 0); }
  const mmss = (sec) => Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
  function shortVoice(v) { return v ? String(v.name).replace(/^(Microsoft|Google)\s+/, "").replace(/\s+Online.*$/, "").replace(/\s+-\s+.*$/, "") : "Device voice"; }

  // the segments: one per block, as wide as its characters
  function bars() {
    if (!dock) return;
    // a long chapter has a hundred paragraphs and more: the gaps shrink before the segments vanish into them
    const gap = blocks.length > 90 ? 1 : blocks.length > 45 ? 2 : 3;
    dock.querySelectorAll("[data-bar]").forEach((bar) => {
      bar.style.gap = gap + "px";
      bar.innerHTML = blocks.map((blk, k) =>
        `<span class="ls-seg-b" style="flex-grow:${Math.max(1, blk.chars)}" title="${blk.head ? "Title" : "¶" + paraNo(k)}"><i></i></span>`).join("");
    });
  }
  function sync() {
    if (!dock) return;
    const s = sents[cur], c = ctx.getCur();
    const total = sents.reduce((n, x) => n + x.e - x.s, 0) || 1;
    const before = charsBefore(cur);
    const left = segLib().secondsFor(total - before, set.rate), done = segLib().secondsFor(before, set.rate);
    const chName = c ? (c.intro ? "Front matter" : ctx.b.chapterWord + " " + c.n) : "";
    const blk = s ? blocks[s.b] : null;
    const where = !s ? "" : blk.head ? chName : chName + " · ¶" + paraNo(s.b) + ", sentence " + (cur - blk.first + 1) + " of " + (blk.last - blk.first + 1);
    const v = (s && s.lang !== "en") ? origVoice() : voiceEn();
    let small = shortVoice(v) + " · ~" + Math.max(1, Math.round(left / 60)) + " min left";
    if (sleep === "ch") small += " · stops at the chapter's end";
    else if (sleepAt) small += " · sleep in " + Math.max(1, Math.ceil((sleepAt - Date.now()) / 60000)) + " m";
    const q = (sel) => dock.querySelectorAll(sel);
    q(".ls-where-t").forEach((e) => { e.textContent = where; });
    q(".ls-where-s, .ls-sh-s").forEach((e) => { e.textContent = small; });
    q(".ls-sh-t").forEach((e) => { e.textContent = chName + (c && c.t ? " · " + c.t : ""); });
    q(".ls-snip").forEach((e) => { e.textContent = s ? s.text.replace(/\s+/g, " ") : ""; });
    q(".ls-strip-s").forEach((e) => { e.textContent = (c ? (c.intro ? "Front matter" : "Ch. " + c.n) : "") + " · " + Math.max(1, Math.round(left / 60)) + " min left"; });
    q(".ls-el").forEach((e) => { e.textContent = mmss(done); });
    q(".ls-rem").forEach((e) => { e.textContent = "−" + mmss(left); });
    q(".ls-pn").forEach((e) => { e.textContent = s && !blk.head ? "¶" + paraNo(s.b) + " of " + paraCount() : "Title"; });
    q(".ls-strip-bar i").forEach((e) => { e.style.width = (100 * before / total).toFixed(1) + "%"; });
    q(".ls-play").forEach((b) => {
      b.innerHTML = svg(playing ? "pause" : "play");
      b.setAttribute("aria-label", playing ? "Pause" : "Play");
      b.title = (playing ? "Pause" : "Play") + " (Space)";
    });
    q(".ls-rate").forEach((b) => { b.textContent = (set.rate === 1 ? "1.0" : set.rate) + "×"; });
    q(".ls-follow").forEach((b) => b.setAttribute("aria-pressed", follow ? "true" : "false"));
    const vals = { rate: String(set.rate), sleep: sleep, mode: canOrig() ? set.mode : "en" };
    q("button[data-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === vals[b.dataset.set])));
    q("select[data-set='voice']").forEach((e) => { if (e.value !== set.voice) e.value = set.voice; });
    q(".ls-read-opt").forEach((e) => { e.hidden = !canOrig(); });
    const prevD = !c || ctx.chapters.indexOf(c) <= 0, nextD = !c || ctx.chapters.indexOf(c) >= ctx.chapters.length - 1;
    q('[data-act="prevch"]').forEach((b) => { b.disabled = prevD; });
    q('[data-act="nextch"]').forEach((b) => { b.disabled = nextD; });
    // fill each paragraph segment to the current sentence
    dock.querySelectorAll("[data-bar]").forEach((bar) => {
      const kids = bar.children;
      for (let k = 0; k < kids.length && k < blocks.length; k++) {
        const bk = blocks[k];
        let f = 0;
        if (s && k < s.b) f = 1;
        else if (s && k === s.b) f = bk.chars ? (charsBefore(cur) - charsBefore(bk.first)) / bk.chars : 0;
        kids[k].firstChild.style.width = (100 * Math.max(0, Math.min(1, f))).toFixed(1) + "%";
        kids[k].classList.toggle("on", !!s && k === s.b);
      }
    });
    document.body.style.setProperty("--ls-h", Math.round(window.innerHeight - dockTop()) + "px");
  }

  /* ---------------- the page: taps, scrolls, keys, paints ---------------- */

  function onTap(e) {
    if (!open || e.button !== 0) return;
    if (e.target.closest(TAP_SKIP) || e.target.closest(".bk-notes")) return;
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && String(sel).trim()) return;
    if (e.detail >= 2) { clearTimeout(tapT); tapT = 0; return; }
    let node = null, offset = 0;
    if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(e.clientX, e.clientY);
      if (p) { node = p.offsetNode; offset = p.offset; }
    } else if (document.caretRangeFromPoint) {
      const r = document.caretRangeFromPoint(e.clientX, e.clientY);
      if (r) { node = r.startContainer; offset = r.startOffset; }
    }
    if (!node || !ctx.pageEl.contains(node)) return;
    const i = sentenceAt(node, offset);
    if (i < 0) return;
    const go = () => { tapT = 0; suspended = false; if (playing) speakAt(i); else { cur = i; play(); } };
    // a phone's double tap turns a book with an original over: wait it out, and a second finger cancels
    clearTimeout(tapT);
    if (ctx.bookPhone() && ctx.b.origLang) tapT = setTimeout(go, TAP_WAIT);
    else go();
  }
  function onDown() { if (tapT) { clearTimeout(tapT); tapT = 0; } }
  function onKeyScroll(e) {
    if (e.defaultPrevented) return;
    if (/^(PageUp|PageDown|Home|End|ArrowUp|ArrowDown)$/.test(e.key) || e.key === " ") userScrolled();
  }
  let chipRAF = 0;
  function onScroll() {
    if (chipRAF || !suspended) return;
    chipRAF = requestAnimationFrame(() => { chipRAF = 0; chip(); });
  }
  function onOutside(e) {
    if (!dock) return;
    const p = dock.querySelector(".ls-pop");
    if (!p.hidden && !e.target.closest(".ls-pop") && !e.target.closest('[data-act="opts"]')) pop(false);
  }
  function listen(t, ev, fn, o) { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); }

  // a chapter painted while the player is up: rebuild; a new chapter starts at its heading
  function onPaint(c) {
    if (!open) return;
    const same = c && c.n === chN;
    const keep = cur;
    chN = c ? c.n : null;
    build(); bars();
    if (!sents.length) { pause(); return; }
    cur = same ? Math.min(keep, sents.length - 1) : 0;
    suspended = false;
    if (resumeOnPaint || (playing && !same)) { resumeOnPaint = false; speakAt(cur); }
    else if (playing) speakAt(cur);
    else showSentence();
  }

  // where to begin: the selection, else the remembered place if it is on screen, else the first line below the bar
  function startIndex(opts) {
    if (opts && opts.range) {
      const i = sentenceAt(opts.range.startContainer, opts.range.startOffset);
      if (i >= 0) return i;
    }
    if (window.scrollY < 40) return 0;   // at the top of the chapter: from its heading
    const pg = ctx.pageEl, pos = ctx.getPos(), c = ctx.getCur();
    const top = pg.getBoundingClientRect().top;
    if (pos && c && pos.ch === c.n && pos.y > 0) {
      const y = top + pos.y * pg.offsetHeight;
      if (y >= 0 && y <= window.innerHeight) {
        for (let i = 0; i < sents.length; i++) { const r = rectOf(i); if (r && r.bottom >= y) return i; }
      }
    }
    const bb = barBottom();
    for (let i = 0; i < sents.length; i++) { const r = rectOf(i); if (r && r.top >= bb) return i; }
    return 0;
  }

  /* ---------------- the public face ---------------- */

  function openPlayer(c, opts) {
    if (open && ctx && ctx.pageEl !== c.pageEl) stop();
    ctx = c;
    const pr = (window.FOLIO_PRON_IN || []).find((x) => x && x.id === ctx.b.id);
    lex = segLib().compile(Object.assign({ "&c.": "et cetera" }, pr ? pr.words : null));
    const fresh = !open;
    if (fresh) {
      open = true; set = loadSet(); follow = set.follow; suspended = false;
      makeDock(); document.body.classList.add("ls-on");
      chN = ctx.getCur() ? ctx.getCur().n : null;
      ctx.onPaint(onPaint);
      listen(ctx.pageEl, "click", onTap);
      listen(ctx.pageEl, "pointerdown", onDown, { passive: true });
      listen(window, "wheel", userScrolled, { passive: true });
      listen(window, "touchmove", (e) => { if (!dock || !dock.contains(e.target)) userScrolled(); }, { passive: true });
      listen(window, "keydown", onKeyScroll);
      listen(window, "scroll", onScroll, { passive: true });
      listen(document, "pointerdown", onOutside, true);
      listen(window, "resize", () => sync());
      watch = setInterval(tick, 1000);
      if (ctx.onState) ctx.onState(true);
    }
    build(); bars();
    if (!sents.length) { ctx.toast("There is nothing to read on this page."); stop(); return; }
    speakAt(startIndex(opts));
  }
  function stop() {
    gen++;
    if (open) cancel();
    open = false; playing = false; resumeOnPaint = false;
    clearInterval(watch); clearTimeout(tapT);
    off.splice(0).forEach((f) => f());
    if (hasHL) { CSS.highlights.delete("ls-now"); CSS.highlights.delete("ls-word"); }
    document.querySelectorAll(".ls-para").forEach((el) => el.classList.remove("ls-para"));
    if (dock) { dock.remove(); dock = null; }
    document.body.classList.remove("ls-on");
    document.body.style.removeProperty("--ls-h");
    if (ctx) { ctx.onPaint(null); if (ctx.onState) ctx.onState(false); }
    sents = []; blocks = [];
  }
  /* Space play/pause, [ ] a sentence, { } (Shift+[ ]) a paragraph, F follow. ← / → stay the book's
     chapter keys. Space on a focused button is that button's, so it is left alone there. */
  function key(e) {
    if (!open || e.metaKey || e.ctrlKey || e.altKey) return false;
    const ae = document.activeElement;
    if (e.key === " " && ae && (ae.tagName === "BUTTON" || ae.tagName === "SELECT") && dock && dock.contains(ae)) return false;
    let done = true;
    if (e.key === " ") toggle();
    else if (e.key === "[") stepBack();
    else if (e.key === "]") stepFwd();
    else if (e.key === "{") paraBack();
    else if (e.key === "}") paraFwd();
    else if (e.key === "f" || e.key === "F") setFollow(!follow);
    else if (e.key === "Escape" && dock && !dock.querySelector(".ls-pop").hidden) pop(false);
    else done = false;
    if (done) e.preventDefault();
    return done;
  }

  window.FolioListen = {
    open: openPlayer,
    stop: stop,
    isOpen: () => open,
    owns: () => open && (playing || resumeOnPaint),
    key: key,
    // for the test: where the voice is
    _state: () => ({ cur, n: sents.length, playing, mode: modeNow(), follow, suspended, sleep, block: sents[cur] ? sents[cur].b : -1,
      mix: { en: sents.filter((s) => s.lang === "en").length, or: sents.filter((s) => s.lang !== "en").length } }),
    _rect: (i) => { const r = rectOf(i); return r ? { x: r.left, y: r.top, w: r.width, h: r.height } : null; },
    _text: (i) => (sents[i] ? sents[i].text : ""),
  };
})();
