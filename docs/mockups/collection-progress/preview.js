"use strict";

const designs = [
  ["current", "Current", "Flat fills with straight edges."],
  ["glass", "Soft glass", "Rounded ends catch a thin line of light."],
  ["stripe", "Pinstripes", "Fine diagonal lines mark the learned cards."],
  ["silk", "Silk", "A soft sheen passes over the fill once."],
  ["tide", "Tide", "A small wave settles along each edge."],
  ["stars", "Starlight", "Two stars glint as the bar settles."],
];

// Home's COLL_THEME colours and subject marks. All counts are sample data.
const rows = [
  ["World History", "#8A6D3F", 26, 8, [5, 0, 2], '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c3 3 3 14 0 17"/><path d="M12 3.5c-3 3-3 14 0 17"/>'],
  ["Ancient Egypt", "#1F6F5C", 91, 67, [5, 1, 5], '<path d="M12 3.5 21.5 19.5h-19z"/><path d="M12 3.5 16 19.5"/><path d="M2 19.5h20"/>'],
  ["Ancient Greece", "#2E6E8E", 63, 50, [5, 0, 3], '<path d="M5.5 5.5h13"/><path d="M7 8h10"/><path d="M9.5 8v9"/><path d="M12 8v9"/><path d="M14.5 8v9"/><path d="M7 17h10"/><path d="M5.5 20h13"/>'],
  ["Ancient Rome", "#664C9A", 47, 21, [5, 2, 4], '<path d="M11.2 19.8A7.2 7.2 0 0 1 8.8 6.1"/><path d="M12.8 19.8A7.2 7.2 0 0 0 15.2 6.1"/><path d="M6.8 18.4Q5.2 17.4 3.8 18.6Q5.4 19.5 6.8 18.4Z"/><path d="M17.2 18.4Q18.6 19.5 20.2 18.6Q18.8 17.4 17.2 18.4Z"/><path d="M4.3 13.7Q3.7 11.9 1.9 11.9Q2.5 13.6 4.3 13.7Z"/><path d="M19.7 13.7Q21.5 13.6 22.1 11.9Q20.3 11.9 19.7 13.7Z"/><path d="M5.4 8.5Q6.1 6.8 4.7 5.6Q4 7.3 5.4 8.5Z"/><path d="M18.6 8.5Q20 7.3 19.3 5.6Q17.9 6.8 18.6 8.5Z"/>'],
  ["China", "#C8453C", 55, 37, [5, 0, 6], '<path d="M3 9h18"/><path d="M4.5 9 12 4l7.5 5"/><path d="M5.5 14h13"/><path d="M6.5 14 12 10.5 17.5 14"/><path d="M9 14v6h6v-6"/><path d="M7 20h10"/>'],
  ["Japan", "#8A2E5C", 0, 0, [5, 0, 0], '<path d="M2.5 6h19"/><path d="M4.5 9h15"/><path d="M7.5 6v14"/><path d="M16.5 6v14"/><path d="M6 20h3"/><path d="M15 20h3"/>'],
  ["India", "#C2701E", 100, 100, [0, 0, 8], '<path d="M12 19.5c-3.9 0-7-2.4-7-5.3 1.6-.7 3.1-.4 4.2.5-.3-3.2 1-6 2.8-7.7 1.8 1.7 3.1 4.5 2.8 7.7 1.1-.9 2.6-1.2 4.2-.5 0 2.9-3.1 5.3-7 5.3z"/><path d="M3 19.5h18"/>'],
];

function row([title, hue, studied, learned, counts, icon]) {
  const piles = ["new", "learn", "rev"];
  return `<div class="active-deck" data-depth="0" ${title === "Ancient Greece" ? "data-example" : ""} style="--coll-bg:${hue}">
    <div class="coll-ic dk-ic" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
    </div>
    <div class="dk-body">
      <div class="dk-line"><span class="dk-title">${title}</span></div>
      <div class="prog dk-prog${learned === 100 ? " prog-done" : ""}" data-learned="${learned}" data-studied="${studied}"
           role="img" aria-label="${studied}% studied, ${learned}% learned">
        <div class="track"><div class="fill" style="width:${studied}%"></div><div class="fill-l" style="width:${learned}%"></div></div>
      </div>
    </div>
    <div class="dk-counts" aria-hidden="true">${counts.map((n, i) =>
      `<span class="dkc dkc-${piles[i]}${n ? "" : " dkc-zero"}">${n}</span>`).join("")}</div>
    <span class="dk-chev-gap" aria-hidden="true"></span>
  </div>`;
}

function list(design, full) {
  return `<div class="page sheet" data-look="${design}"><div class="review-group has-active">
    ${full ? `<div class="rv-sec-h"><span class="rv-sec-l">Your collections</span>
      <span class="rv-legend"><span class="n"><i></i>New</span><span class="l"><i></i>Learning</span><span class="r"><i></i>Review</span></span></div>` : ""}
    <div class="active-decks">${(full ? rows : rows.slice(2, 5)).map(row).join("")}</div>
  </div></div>`;
}

const grid = document.getElementById("grid");
grid.innerHTML = designs.map(([design, title, caption]) =>
  `<section class="sample">
    <div class="topline">
      <h2>${title}</h2>
      <button class="expand" aria-label="View ${title} in the full list" aria-haspopup="dialog">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg>
      </button>
    </div>
    <p>${caption}</p>
    ${list(design, false)}
  </section>`).join("");

const dialog = document.querySelector("dialog");
const detail = document.getElementById("detail");
const actions = document.querySelector(".tools").cloneNode(true);
actions.querySelector(".replay span").textContent = "Replay";
dialog.querySelector(".tools").replaceWith(actions);

const quiet = matchMedia("(prefers-reduced-motion: reduce)");
function checkMotion() {
  document.body.classList.toggle("no-anim", quiet.matches);
}
quiet.addEventListener("change", checkMotion);
checkMotion();

// Simulate a gain for just one collection, leaving all the other rows still.
function replay(root) {
  if (quiet.matches) return;
  const changed = root.querySelectorAll('[data-example] .dk-prog');
  changed.forEach(p => p.classList.remove("gain"));
  void root.offsetWidth;
  changed.forEach(p => p.classList.add("gain"));
}

document.querySelectorAll(".theme").forEach(button => button.onclick = () => {
  const night = document.body.classList.toggle("night");
  document.querySelectorAll(".theme").forEach(b => b.setAttribute("aria-pressed", night));
});
document.querySelectorAll(".replay").forEach(button => button.onclick = () => replay(dialog.open ? detail : grid));

let selected;
function show(index) {
  selected = (index + designs.length) % designs.length;
  const [design, title, caption] = designs[selected];
  document.getElementById("name").textContent = title;
  document.getElementById("description").textContent = caption;
  detail.innerHTML = list(design, true);
  if (!dialog.open) dialog.showModal();
  replay(detail);
}
grid.querySelectorAll(".expand").forEach((button, i) => button.onclick = () => show(i));
document.getElementById("close").onclick = () => dialog.close();
document.getElementById("prev").onclick = () => show(selected - 1);
document.getElementById("next").onclick = () => show(selected + 1);
dialog.onkeydown = e => {
  if (e.key === "ArrowLeft") show(selected - 1);
  if (e.key === "ArrowRight") show(selected + 1);
};
dialog.onclick = e => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
};
