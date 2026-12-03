#!/usr/bin/env node
/* build.js — generates the five audiobook mockups (a-1 … a-5) from one sample passage.
   Edit this file, not the pages. Run: node docs/mockups/library-audiobook/build.js
   The passage is the opening of chapter 4 of The Romance of the Three Kingdoms as the Library ships it
   (books/three-kingdoms.js, C. H. Brewitt-Taylor 1925; books/three-kingdoms.zh.js, the Mao recension). */
const fs = require("fs"), path = require("path");
const OUT = __dirname;

const S = [
  "It is recorded that Dong Zhuo was on the point of slaying Yuan Shao, but his adviser checked him, saying, “You must not kill rashly while the business hangs in the balance.”",
  "Yuan Shao, his sword still unsheathed, left the assembly.",
  "He hung up the symbols of his office at the east gate and went to Yizhou.",
  "Dong Zhuo said to the <i>Taifu</i> Yuan Wei, “Your nephew behaved improperly but I pardon him for your sake; what think you of my scheme?”",
  "“What you think is right,” was the reply.",
  "“If any one opposes the great scheme he will be dealt with by military law,” said Dong Zhuo.",
  "The ministers, thoroughly cowed, promised obedience and the feast came to an end.",
  "Dong asked Zhou Bi and Wu Chiung what they thought of the flight of Yuan Shao.",
  "“He left in a state of great anger.",
  "In such a state of excitement much harm may ensue to the present state of affairs, especially as the Yuan family have been noted for their kindness to the people for four generations, and their protégés and dependents are everywhere.",
  "If they assemble bold spirits and call up their clients, all the valiant warriors will be in arms and Shandong will be lost.",
  "You had better pardon him and give him a post.",
  "He will be glad at being forgiven and will do no harm.”",
  "Wu said, “Shao is fond of scheming, but he fails in decision and so is not to be feared.",
  "But it would be well to give him rank and thus win popular favour.”",
  "Dong Zhuo followed this advice and thereupon sent a messenger to offer Yuan Shao the command of Bohai.",
];
const PARAS = [[0], [1, 2], [3], [4], [5], [6, 7], [8, 9, 10, 11, 12], [13, 14], [15]];
const NAMES = ["Dong Zhuo", "Yuan Shao", "Yuan Wei", "Zhou Bi", "Wu Chiung", "Yizhou", "Shandong", "Bohai", "Taifu"];
const GLOSS = ["Dong Zhuo", "Yuan Shao"];   // linked to the glossary in the sample

function names(html, o) {
  let h = html;
  if (o.gloss) GLOSS.forEach((n) => { h = h.split(n).join('<a class="gl">' + n + "</a>"); });
  if (o.pron) NAMES.forEach((n) => { h = h.replace(new RegExp("(?<![>\\w])" + n + "(?![\\w<])", "g"), '<span class="pr">' + n + "</span>"); });
  return h;
}
function sentence(i, o) {
  let h = names(S[i], o);
  const cls = [];
  if (o.now === i) {
    cls.push("s-now");
    if (o.word) h = h.replace(o.word, '<span class="w-now">' + o.word + "</span>");
  } else if (o.now != null && i < o.now && o.dim !== false) cls.push("s-done");
  if (o.hover === i) cls.push("s-hover");
  return '<span class="' + cls.join(" ") + '" data-s="' + i + '">' + h + "</span>";
}
function text(o) {
  o = o || {};
  const ps = PARAS.filter((p) => !o.from || p[0] >= o.from).map((p) => "<p>" + p.map((i) => sentence(i, o)).join(" ") + "</p>");
  return '<div class="text">' + (o.head === false ? "" : '<div class="chh">Chapter 4 · The Deposition of the Emperor</div>') + ps.join("") + "</div>";
}
const ZH = [
  "且說董卓欲殺袁紹，李儒止之曰：「事未可定，不可妄殺。」",
  "袁紹手提寶劍，辭別百官而出，懸節東門，奔冀州去了。",
];

function page(file, title, lede, body) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Folio — Library audiobook ${title}</title>
<link rel="stylesheet" href="../../../fonts.css" />
<link rel="stylesheet" href="../home-redesigns/_tokens.css" />
<link rel="stylesheet" href="_audio.css" />
</head>
<body>
<div class="page">
<div class="eyebrow">Library · listen · ${file.replace(/\.html$/, "")}</div>
<h1>${title}</h1>
<p class="lede">${lede}</p>
${body}
</div>
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, file), html);
}
const top = (extra) => `<div class="bk-top"><span class="t">Romance of the Three Kingdoms</span><span class="s">Luo Guanzhong · tr. Brewitt-Taylor</span><span class="sp"></span>${extra || ""}</div>`;
const notes = (items) => '<div class="notes">' + items.map(([h, li]) => "<div><h3>" + h + "</h3><ul>" + li.map((x) => "<li>" + x + "</li>").join("") + "</ul></div>").join("") + "</div>";
const ticks = (pos) => { // paragraph-segmented chapter bar
  const w = [9, 6, 7, 3, 5, 9, 26, 9, 6, 20];
  let acc = 0;
  return '<div style="display:flex;gap:2px;height:6px;align-items:stretch">' + w.map((x) => { const s = acc; acc += x; const fill = Math.max(0, Math.min(1, (pos - s) / x)); return `<div style="flex:${x};background:var(--rule);border-radius:2px;position:relative;overflow:hidden"><i style="position:absolute;inset:0;width:${fill * 100}%;background:var(--indigo)"></i></div>`; }).join("") + "</div>";
};

/* ---------- a-1 the dock ---------- */
page("a-1-dock.html", "1 · The dock (recommended base)",
  "One player, docked to the foot of the reader, the same on every width. The text itself is the scrubber: the sentence being read is lit, what has been read goes quiet, and the page follows the voice until the reader scrolls away.",
  `<div class="row">
<div class="frame desk"><div class="cap">Desktop · 1440 · playing</div>
${top('<span class="pill on">🎧 Listening</span><span class="pill">中文</span><span class="pill">Aa</span>')}
${text({ now: 9, gloss: true, word: "excitement" })}
<div class="callout" style="left:610px;top:300px"><b>The sentence</b> is lit (CSS Custom Highlight, no DOM change); the <b>word</b> only on Studio audio, which has timings</div>
<div style="position:absolute;left:0;right:0;bottom:0;background:var(--card);border-top:1px solid var(--rule);padding:10px 22px 12px">
 ${ticks(37)}
 <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
  <div style="min-width:230px"><div style="font-weight:800;font-size:13px">Chapter 4 · ¶7, sentence 2 of 5</div><div class="mono">Studio · British male · 6:12 of 41 min</div></div>
  <span class="sp" style="flex:1"></span>
  <button class="btn" title="Previous chapter">⏮</button>
  <button class="btn" title="Back a sentence (hold: paragraph)">↺<small>sent.</small></button>
  <button class="btn big">❚❚</button>
  <button class="btn" title="Forward a sentence (hold: paragraph)">↻<small>sent.</small></button>
  <button class="btn" title="Next chapter">⏭</button>
  <span class="sp" style="flex:1"></span>
  <span class="pill">1.0×</span><span class="pill">☾ End of ch.</span><span class="pill on">⇣ Follow</span><button class="btn" title="Close">✕</button>
 </div>
</div>
<div class="callout" style="left:22px;bottom:84px"><b>Paragraph segments</b>: click one to jump to its first sentence; drag for a sentence-by-sentence preview</div>
</div>
<div class="frame phone"><div class="cap">Phone · 390 · reader scrolled away</div>
${top('<span class="pill on">🎧</span>')}
${text({ now: 3, gloss: true, head: false, from: 6 })}
<div class="chip" style="bottom:118px">↑ Back to the voice</div>
<div style="position:absolute;left:10px;right:10px;bottom:14px;background:var(--card);border:1px solid var(--rule);border-radius:16px;box-shadow:var(--shadow-lg);padding:8px 10px 10px">
 <div class="bar" style="margin:0 4px 8px"><i style="width:21%"></i></div>
 <div style="display:flex;align-items:center;gap:4px">
  <div style="flex:1;min-width:0;padding-left:4px"><div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">“Your nephew behaved improperly…”</div><div class="mono">Ch. 4 · 32 min left</div></div>
  <button class="btn">↺</button><button class="btn big" style="width:46px;height:46px">❚❚</button><button class="btn">↻</button>
 </div>
</div>
<div class="callout" style="right:14px;top:70px">Tap the strip: the full player (design 4)</div>
</div>
${notes([
  ["What it is", ["A <b>🎧 Listen</b> pill in the reader's top bar (beside 中文 and Aa) opens the dock and starts at the sentence at the eye line — a third of the way down, where <code>S.reading</code> already samples the place.", "The dock is the only new chrome. Close it and the page is the reader again, exactly as now."]],
  ["Jumping", ["↺ / ↻ step one <b>sentence</b>; held, one <b>paragraph</b>. ↺ within the first 2 s of a sentence goes to the one before, otherwise restarts this one (the podcast rule).", "⏮ / ⏭ change chapter. The paragraph bar is the scrubber.", "<b>Tap any sentence</b> while the dock is open: reading starts there (design 2)."]],
  ["Follow", ["The page scrolls to keep the voice at the eye line. A manual scroll suspends it and raises <b>↑ Back to the voice</b>; nothing ever yanks the page back without a tap."]],
])}
</div>`);

/* ---------- a-2 start anywhere ---------- */
page("a-2-anywhere.html", "2 · Start from any sentence",
  "Three ways in, each one gesture: tap a sentence while listening, hover-and-click the margin play mark on a desktop, or the long-press menu's “Read from here”. The menu works even before the player is open.",
  `<div class="row">
<div class="frame desk"><div class="cap">Desktop · hover over a sentence while listening</div>
${top('<span class="pill on">🎧 Listening</span><span class="pill">中文</span><span class="pill">Aa</span>')}
${text({ now: 3, hover: 7, gloss: true, dim: false })}
<div style="position:absolute;left:24px;top:452px;width:28px;height:28px;border-radius:50%;background:var(--indigo);color:var(--on-indigo);display:grid;place-items:center;font-size:12px;box-shadow:var(--shadow-md)">▶</div>
<div class="callout" style="left:600px;top:250px">Hover: dotted underline + <b>▶ in the margin</b> at the sentence's first line. Click either to read from here</div>
<div style="position:absolute;left:24px;top:226px;display:flex;flex-direction:column;gap:4px;background:var(--card);border:1px solid var(--rule);border-radius:999px;padding:4px;box-shadow:var(--shadow-md)">
 <button class="btn" style="width:28px;height:28px;font-size:11px">▲</button><button class="btn" style="width:28px;height:28px;font-size:12px;background:var(--indigo);color:var(--on-indigo)">❚❚</button><button class="btn" style="width:28px;height:28px;font-size:11px">▼</button>
</div>
<div class="callout" style="left:600px;top:320px">The <b>margin conductor</b>: a slim pause/step cluster that rides beside the voice — an alternative to the dock for wide screens (setting)</div>
<div style="position:absolute;right:20px;bottom:18px;background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:8px 12px;font-size:12px;color:var(--ink-soft)"><span class="k">Space</span> play/pause · <span class="k">[</span> <span class="k">]</span> sentence · <span class="k">⇧[</span> <span class="k">⇧]</span> paragraph · <span class="k">←</span> <span class="k">→</span> chapter (unchanged) · <span class="k">F</span> follow</div>
</div>
<div class="frame phone"><div class="cap">Phone · long press, player closed</div>
${top('<span class="pill">🎧</span>')}
<div class="text" style="padding-bottom:40px"><div class="chh">Chapter 4</div><p>${sentence(1, {})} ${sentence(2, {})}</p><p>Dong Zhuo said to the <i>Taifu</i> Yuan Wei, <span style="background:color-mix(in srgb,var(--indigo) 28%,transparent)">“Your nephew behaved improperly</span> but I pardon him for your sake; what think you of my scheme?”</p><p>${sentence(4, {})}</p><p>${sentence(5, {})}</p></div>
<div style="position:absolute;left:28px;top:250px;background:var(--ink);color:var(--paper);border-radius:12px;box-shadow:var(--shadow-lg);font-size:14px;font-weight:700;overflow:hidden;width:250px">
 <div style="padding:11px 14px;border-bottom:1px solid #444;display:flex;gap:10px;align-items:center;background:var(--indigo);color:var(--on-indigo)">▶ Read from here</div>
 <div style="padding:11px 14px;border-bottom:1px solid #444">Read just this</div>
 <div style="padding:11px 14px;border-bottom:1px solid #444">Copy</div>
 <div style="padding:9px 14px;border-bottom:1px solid #444;display:flex;gap:10px">Highlight <span style="display:inline-flex;gap:6px;margin-left:auto"><i style="width:16px;height:16px;border-radius:50%;background:#F5D76E"></i><i style="width:16px;height:16px;border-radius:50%;background:#9FD8B5"></i><i style="width:16px;height:16px;border-radius:50%;background:#A9C4F5"></i></span></div>
 <div style="padding:11px 14px">Web search</div>
</div>
<div class="callout" style="left:40px;top:520px">“Read from here” is <b>first</b> and starts at the <b>start of the sentence</b> holding the selection, not mid-word</div>
</div>
${notes([
  ["Tap to jump (listening only)", ["While the player is open a single tap on prose — not on a link, a footnote marker or a highlight — moves the voice to the start of that sentence. A ripple on the sentence confirms it.", "On a phone in the bilingual view, where a <b>double</b> tap turns the page, the jump waits out the double-tap window (≈ 250 ms) so the two never collide.", "With the player closed, a tap does what it does today: nothing new to learn, nothing to trip on."]],
  ["The menu", ["The existing selection menu (Copy · Highlight · Web search) gains two rows: <b>Read from here</b> (opens the player) and <b>Read just this</b> (the selection, then stop) — the latter is what the menu's dormant “Read aloud” did."]],
  ["Keys", ["<b>←/→ keep changing chapter</b> as they do now. Sentence steps use [ and ], which nothing on the page uses."]],
])}
</div>`);

/* ---------- a-3 stage + outline ---------- */
page("a-3-stage.html", "3 · Listening stage and outline",
  "For listening more than reading. On a phone, a full-screen stage shows the sentence being read in large type with its neighbours; on a desktop the reader gains an outline panel — the chapter's paragraphs as a list you can click — instead of a page you have to scroll.",
  `<div class="row">
<div class="frame desk"><div class="cap">Desktop · reader + outline panel</div>
${top('<span class="pill on">🎧 Listening</span><span class="pill">☰ Outline</span><span class="pill">Aa</span>')}
<div style="display:flex;height:100%">
 <div style="flex:1;overflow:hidden">${text({ now: 7, gloss: true }).replace('class="text"', 'class="text" style="padding:22px 40px 140px"')}</div>
 <div style="width:300px;border-left:1px solid var(--rule);background:var(--card);padding:14px 14px 120px;font-size:13px;overflow:hidden">
  <div class="eyebrow" style="margin-bottom:8px">Chapter 4 · 41 min</div>
  ${PARAS.map((p, k) => { const on = p.includes(7); const done = p[p.length - 1] < 7; return `<div style="display:flex;gap:8px;padding:7px 8px;border-radius:8px;${on ? "background:var(--indigo-wash);" : ""}${done ? "color:var(--ink-faint);" : ""}"><span class="mono" style="width:24px">¶${k + 1}</span><span style="flex:1">${S[p[0]].replace(/<[^>]+>/g, "").slice(0, 52)}…</span><span class="mono">${["0:00", "0:14", "0:24", "0:38", "0:43", "0:50", "1:08", "1:52", "2:09"][k]}</span></div>`; }).join("")}
  <div style="margin-top:10px" class="mono">¶10 – ¶41 …</div>
 </div>
</div>
<div style="position:absolute;left:0;right:300px;bottom:0;background:var(--card);border-top:1px solid var(--rule);padding:10px 18px;display:flex;align-items:center;gap:8px">${ticks(52).replace("display:flex", "display:flex;flex:1")}<button class="btn">↺</button><button class="btn big">❚❚</button><button class="btn">↻</button><span class="pill">1.25×</span></div>
<div class="callout" style="right:20px;top:560px">Click a paragraph: the voice jumps to it <b>and</b> the page scrolls there. Times are from Studio timings, or an estimate (≈ 15 chars/s) on a device voice</div>
</div>
<div class="frame phone"><div class="cap">Phone · the stage</div>
<div style="padding:14px 18px 0;display:flex;align-items:center;gap:8px"><span style="font-size:20px">⌄</span><div style="flex:1;text-align:center"><div style="font-weight:800;font-size:13px">Three Kingdoms</div><div class="mono">Chapter 4 · ¶7</div></div><span class="pill">Aa</span></div>
<div style="padding:40px 26px 0;font-family:var(--serif)">
 <p style="color:var(--ink-faint);font-size:15px;line-height:1.6;margin:0 0 18px">“He left in a state of great anger.</p>
 <p style="font-size:22px;line-height:1.55;margin:0 0 18px">In such a state of <span class="w-now">excitement</span> much harm may ensue to the present state of affairs, especially as the Yuan family have been noted for their kindness…</p>
 <p style="color:var(--ink-faint);font-size:15px;line-height:1.6;margin:0">If they assemble bold spirits and call up their clients…</p>
</div>
<div style="position:absolute;left:0;right:0;bottom:0;padding:0 22px 26px">
 ${ticks(37)}
 <div style="display:flex;justify-content:space-between" class="mono"><span>6:12</span><span>−34:48</span></div>
 <div style="display:flex;justify-content:space-around;align-items:center;margin:14px 0 16px"><button class="btn">⏮</button><button class="btn" style="width:52px;height:52px;font-size:22px">↺</button><button class="btn huge">❚❚</button><button class="btn" style="width:52px;height:52px;font-size:22px">↻</button><button class="btn">⏭</button></div>
 <div style="display:flex;justify-content:space-between"><span class="pill">1.0×</span><span class="pill">☾ Sleep</span><span class="pill">🗣 Voice</span><span class="pill">≡ Page</span></div>
</div>
<div class="callout" style="left:16px;top:540px">Swipe the sentence <b>right</b> = back one, <b>left</b> = forward one; tap it = pause</div>
</div>
${notes([
  ["When", ["The stage is reached from the dock's strip (phone) or the ⤢ button; it is the phone's lock-screen-and-pocket mode. ⌄ or a swipe down returns to the page, which has followed along underneath.", "The outline is a desktop toggle (☰), useful for long chapters (Livy, the Summa) where a scroll bar says nothing about where the paragraphs are."]],
  ["Why both", ["They answer “where am I and how do I get over there” for the two postures: the stage when the eyes are mostly off the screen, the outline when they are on it."]],
])}
</div>`);

/* ---------- a-4 the full player ---------- */
page("a-4-player.html", "4 · The full player sheet",
  "Everything else in one place, one level deep: the scrubber with a sentence preview, speed, sleep timer, voice, and what is read. On a desktop the same controls drop from the dock's ⋯.",
  `<div class="row">
<div class="frame desk"><div class="cap">Desktop · dragging the scrubber</div>
${top('<span class="pill on">🎧 Listening</span><span class="pill">中文</span><span class="pill">Aa</span>')}
${text({ now: 9, gloss: true })}
<div style="position:absolute;left:0;right:0;bottom:0;background:var(--card);border-top:1px solid var(--rule);padding:10px 22px 12px">
 <div style="position:relative">${ticks(64)}<div style="position:absolute;left:61%;top:-6px;width:18px;height:18px;border-radius:50%;background:var(--indigo);border:3px solid var(--card);box-shadow:var(--shadow-md)"></div>
 <div style="position:absolute;left:calc(61% - 150px);bottom:22px;width:300px;background:var(--ink);color:var(--paper);border-radius:10px;padding:9px 12px;font-size:12.5px;box-shadow:var(--shadow-lg)"><div class="mono" style="color:#aaa">¶8 · 26:10 · release to jump</div><div style="font-family:var(--serif)">“Wu said, ‘Shao is fond of scheming, but he fails in decision…’”</div></div></div>
 <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><div style="min-width:230px;font-weight:800;font-size:13px">Chapter 4</div><span style="flex:1"></span><button class="btn">⏮</button><button class="btn">↺</button><button class="btn big">❚❚</button><button class="btn">↻</button><button class="btn">⏭</button><span style="flex:1"></span><span class="pill">1.0×</span><span class="pill on">⋯</span></div>
</div>
<div style="position:absolute;right:18px;bottom:96px;width:300px;background:var(--card);border:1px solid var(--rule);border-radius:12px;box-shadow:var(--shadow-lg);padding:12px 14px;font-size:13px">
 <div class="eyebrow" style="margin-bottom:6px">Speed</div><div class="seg"><span>0.8</span><span class="on">1.0</span><span>1.25</span><span>1.5</span><span>2×</span></div>
 <div class="eyebrow" style="margin:12px 0 6px">Sleep</div><div class="seg"><span class="on">Off</span><span>15 m</span><span>30 m</span><span>End of ch.</span></div>
 <div class="eyebrow" style="margin:12px 0 6px">Voice</div><div>Studio · British male <span class="mono">(this book is narrated)</span></div>
 <div class="eyebrow" style="margin:12px 0 6px">Read</div><div class="seg"><span class="on">English</span><span class="zh">中文</span><span>Alternate</span></div>
</div>
</div>
<div class="frame phone"><div class="cap">Phone · the sheet (tap the strip)</div>
${top('<span class="pill on">🎧</span>')}
${text({ now: 9, head: false, from: 6 })}
<div class="sheet" style="top:150px;padding:0 18px 20px">
 <div class="grab"></div>
 <div style="text-align:center;margin:6px 0 14px"><div style="font-weight:800">Chapter 4 · The Deposition of the Emperor</div><div class="mono">Studio · British male</div></div>
 ${ticks(37)}
 <div style="display:flex;justify-content:space-between;margin-top:4px" class="mono"><span>6:12</span><span>¶7 of 41</span><span>−34:48</span></div>
 <div style="display:flex;justify-content:space-around;align-items:center;margin:14px 0"><button class="btn">⏮</button><button class="btn" style="width:50px;height:50px;font-size:20px">↺</button><button class="btn huge">❚❚</button><button class="btn" style="width:50px;height:50px;font-size:20px">↻</button><button class="btn">⏭</button></div>
 <div class="eyebrow" style="margin:6px 0">Speed</div><div class="seg"><span>0.8</span><span class="on">1.0</span><span>1.25</span><span>1.5</span><span>2×</span></div>
 <div class="eyebrow" style="margin:14px 0 6px">Sleep timer</div><div class="seg"><span class="on">Off</span><span>15 m</span><span>30 m</span><span>End of ch.</span></div>
 <div class="eyebrow" style="margin:14px 0 6px">Read</div><div class="seg"><span class="on">English</span><span class="zh">中文</span><span>Alternate</span></div>
 <div style="display:flex;justify-content:space-between;margin-top:16px;font-size:13.5px;font-weight:700;color:var(--indigo)"><span>🗣 Voice &amp; pronunciation ›</span><span>⤢ Stage</span></div>
</div>
</div>
${notes([
  ["Rules", ["Nothing here is needed to listen: Play, ↺ and ↻ live on the strip. The sheet is for settings that persist (speed, voice, read) and one that does not (sleep).", "Speed changes take effect at once (Studio audio: <code>playbackRate</code> with pitch preserved; device voice: from the next sentence).", "<b>Alternate</b> (books with an original whose language has a voice): each numbered section in the original, then in English — the shelf's section pairing, made audible."]],
  ["Sleep timer", ["“End of chapter” stops at the chapter's last sentence; the minute timers fade the last 10 s and stop at the end of a sentence, never mid-word."]],
])}
</div>`);

/* ---------- a-5 voice & pronunciation ---------- */
page("a-5-pronunciation.html", "5 · Voice and pronunciation",
  "How a reader sees — and can check — what the voice will say. A name the narration has a pronunciation for can show it; the settings say which voice is in use and what is read.",
  `<div class="row">
<div class="frame desk"><div class="cap">Desktop · “Show pronunciations” on, a name tapped</div>
${top('<span class="pill on">🎧 Listening</span><span class="pill">中文</span><span class="pill">Aa</span>')}
${text({ now: 7, pron: true, dim: false })}
<div style="position:absolute;left:250px;top:470px;width:330px;background:var(--card);border:1px solid var(--rule);border-radius:12px;box-shadow:var(--shadow-lg);padding:14px 16px;font-size:13.5px">
 <div style="display:flex;align-items:baseline;gap:10px"><span style="font-family:var(--serif);font-size:20px;font-weight:600">Wu Chiung</span><span class="zh" style="font-size:18px;color:var(--zh)">伍瓊</span></div>
 <div class="mono" style="margin:2px 0 8px">Wade–Giles · pinyin Wu Qiong</div>
 <div style="font-size:15px"><b>woo chyoong</b> <span class="mono">/wu tɕʰjʊŋ/</span></div>
 <div style="color:var(--ink-soft);font-size:12.5px;margin:6px 0 10px">The English voice gives the sounds; Chinese tones (wǔ qióng) need the Chinese voice.</div>
 <div style="display:flex;gap:8px"><span class="pill on">▶ English voice</span><span class="pill">▶ Chinese voice</span></div>
 <div style="margin-top:10px;font-size:12.5px;color:var(--indigo);font-weight:700">Sounds wrong? Tell us ›</div>
</div>
<div class="callout" style="left:600px;top:470px">Dashed ochre underline = <b>the narration has a pronunciation for this</b>. Off by default; on in “Show pronunciations”</div>
</div>
<div class="frame phone"><div class="cap">Phone · Voice &amp; pronunciation</div>
<div style="padding:14px 18px;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--rule);background:var(--card)"><span>‹</span><b style="flex:1;text-align:center">Voice &amp; pronunciation</b><span style="width:10px"></span></div>
<div style="padding:12px 16px;font-size:14px">
 <div class="eyebrow" style="margin:6px 0 8px">Narrator</div>
 <div style="background:var(--card);border:1px solid var(--rule);border-radius:12px;overflow:hidden">
  <div style="padding:11px 12px;display:flex;gap:10px;border-bottom:1px solid var(--rule)"><span>◉</span><div style="flex:1"><b>Studio · British male</b><div class="mono">Recorded for this book · works offline once saved</div></div><span>▶</span></div>
  <div style="padding:11px 12px;display:flex;gap:10px;border-bottom:1px solid var(--rule)"><span>○</span><div style="flex:1">Studio · American female</div><span>▶</span></div>
  <div style="padding:11px 12px;display:flex;gap:10px"><span>○</span><div style="flex:1">This device · Microsoft Sonia (Natural)<div class="mono">Every book · quality depends on the device</div></div><span>▶</span></div>
 </div>
 <div class="eyebrow" style="margin:16px 0 8px">Original language</div>
 <div style="background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:11px 12px"><span class="zh">中文</span> · Tingting (zh-CN) <span class="mono">· device</span></div>
 <div class="eyebrow" style="margin:16px 0 8px">What is read</div>
 <div style="background:var(--card);border:1px solid var(--rule);border-radius:12px;overflow:hidden;font-size:13.5px">
  <div style="padding:10px 12px;display:flex;border-bottom:1px solid var(--rule)"><span style="flex:1">Chapter titles</span><b style="color:var(--good)">On</b></div>
  <div style="padding:10px 12px;display:flex;border-bottom:1px solid var(--rule)"><span style="flex:1">Section numbers</span><b style="color:var(--ink-faint)">Off</b></div>
  <div style="padding:10px 12px;display:flex;border-bottom:1px solid var(--rule)"><span style="flex:1">Footnotes</span><b>At chapter end</b></div>
  <div style="padding:10px 12px;display:flex;border-bottom:1px solid var(--rule)"><span style="flex:1">Highlight</span><b>Sentence + word</b></div>
  <div style="padding:10px 12px;display:flex"><span style="flex:1">Show pronunciations</span><b style="color:var(--ink-faint)">Off</b></div>
 </div>
 <div class="eyebrow" style="margin:16px 0 8px">Your desk</div>
 <div style="background:var(--indigo);color:var(--on-indigo);border-radius:12px;padding:12px 14px;display:flex;align-items:center;gap:10px"><span style="font-size:20px">▶</span><div><b>Resume listening</b><div style="font-size:12px;opacity:.85">Three Kingdoms · Ch. 4 · 35 min left</div></div></div>
</div>
</div>
${notes([
  ["The pronunciation card", ["Opens from a tap on an underlined name with “Show pronunciations” on, from the glossary popup of a term that has one, and from the admin's review list. It shows the spelling as printed, the system it is in (Legge, Wade–Giles, pinyin, IAST), the respelling the device voice is given, the IPA the Studio voice is given, and both voices.", "“Sounds wrong?” files a report against the lexicon row, to be read and applied by hand — the pronunciation equivalent of <code>book-emend.json</code>."]],
  ["Entry points", ["<b>Resume listening</b> sits under the Desk's “On your desk” book and in the book's held/right-click menu (<code>openBookMenu</code>).", "The narrator list shows Studio voices only for books that have been narrated; the device voice is always last and always available."]],
])}
</div>`);

console.log("wrote a-1 … a-5");
