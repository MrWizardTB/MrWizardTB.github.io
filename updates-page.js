// Updates page: draws updates.js as a revision block, newest first, with a
// filter for one IDE (changes for "all" IDEs always show).
const U = window.DAEDALUS_UPDATES;
const S = window.DAEDALUS;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const KIND = { new: "New", better: "Better", fixed: "Fixed", security: "Security" };
const PLACES = { all: "Every IDE", hub: "HUB", agora: "Agora", plugins: "Plugins", data: "Data" };
const placeName = (w) => PLACES[w] || S.ides.find((i) => i[0] === w)?.[3] || w;

let only = "";
try { only = new URLSearchParams(location.search).get("ide") || ""; } catch {}

function drawFilter() {
  const used = [...new Set(U.flatMap((u) => u.notes.map((n) => n[1])))].filter((w) => w !== "all");
  const options = [["", "Everything"]].concat(
    S.ides.map((i) => [i[0], i[3]]),
    used.filter((w) => !S.ides.some((i) => i[0] === w)).map((w) => [w, placeName(w)]));
  const box = document.getElementById("rev-filter");
  box.innerHTML = options.map(([id, name]) =>
    `<button type="button" role="radio" class="pack" data-id="${id}" aria-checked="${id === only}">${esc(name)}</button>`).join("");
  box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    only = b.dataset.id;
    box.querySelectorAll("button").forEach((o) => o.setAttribute("aria-checked", String(o === b)));
    draw();
  }));
}

function draw() {
  const html = U.map((u) => {
    const notes = u.notes.filter(([, w]) => !only || w === only || w === "all");
    if (!notes.length) return "";
    const rev = u.version === "next" ? "Next" : u.version;
    const when = u.version === "next" ? "Not released yet" : (u.date || "");
    return `<article class="rev" id="v${esc(u.version)}">
      <header class="rev-head">
        <span class="rev-no">${esc(rev)}</span>
        <div><h2>${esc(u.title)}</h2><p>${esc(u.summary)}</p></div>
        <time class="rev-date"${u.date ? ` datetime="${esc(u.date)}"` : ""}>${esc(when)}</time>
      </header>
      <ul class="rev-notes">${notes.map(([k, w, t]) =>
        `<li><span class="tag tag-${esc(k)}">${KIND[k] || esc(k)}</span><span class="where">${esc(placeName(w))}</span><span>${esc(t)}</span></li>`).join("")}</ul>
    </article>`;
  }).join("");
  document.getElementById("revs").innerHTML = html ||
    `<p class="empty">No changes for this IDE yet. <a href="updates.html">Show everything</a>.</p>`;
}

drawFilter();
draw();
document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = S.version));
