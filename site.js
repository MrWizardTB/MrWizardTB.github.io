// Draws the site from data.js: the labyrinth (walls with a door wherever a
// role's thread passes), the thread for the chosen role, its IDEs, the IDE
// list and the icon grid.
const D = window.DAEDALUS;
const NS = "http://www.w3.org/2000/svg";
const WALLS = [320, 256, 192, 128, 64];      // wall half-sizes, outside in
const LANES = [288, 224, 160, 96];           // corridor midlines between them
const DOOR = 13;                              // half a door's width
const ide = (slug) => D.ides.find((i) => i[0] === slug);

// A point on a square of half-size m: side 0 top, 1 right, 2 bottom, 3 left;
// c runs along the side from -m to m (clockwise).
const pt = (m, side, c) => [[c, -m], [m, c], [-c, m], [-m, -c]][side];
const corner = (m, side) => pt(m, side, m); // clockwise end of a side

// The thread for a role: in through its door, then one lane inward each turn,
// walking clockwise or back along the lane to the next door.
function route(role, k) {
  let side = role.side;
  let c = role.at * LANES[0];
  const pts = [pt(352, side, c), pt(LANES[0], side, c)];
  const doors = [[0, side, c]];
  const dir = k % 2 ? 1 : -1;
  for (let lane = 0; lane < LANES.length; lane++) {
    const m = LANES[lane];
    // Next door: a quarter or half turn along this lane.
    const turns = 1 + ((k + lane) % 2);
    let s = side;
    for (let t = 0; t < turns; t++) {
      if (dir > 0) { pts.push(corner(m, s)); s = (s + 1) % 4; }
      else { pts.push(pt(m, s, -m)); s = (s + 3) % 4; }
    }
    const inner = lane + 1 < LANES.length ? LANES[lane + 1] : 0;
    const nc = inner ? (((k * 37 + lane * 53) % 100) / 100 - 0.5) * inner : 0;
    pts.push(pt(m, s, nc));
    pts.push(inner ? pt(inner, s, nc) : [0, 0]);
    doors.push([lane + 1, s, nc]);
    side = s;
    c = nc;
  }
  return { d: "M" + pts.map((p) => p.join(" ")).join("L"), doors };
}

const routes = D.roles.map(route);

function drawMaze() {
  const grid = document.getElementById("grid");
  let g = "";
  for (let v = -544; v <= 544; v += 32) g += `M${v} -368V368`;
  for (let v = -352; v <= 352; v += 32) g += `M-544 ${v}H544`;
  grid.innerHTML = `<path d="${g}"/>`;
  // Walls: each side split around its doors.
  let w = "";
  WALLS.forEach((m, wi) => {
    for (let side = 0; side < 4; side++) {
      const cuts = routes.flatMap((r) => r.doors).filter(([i, s]) => i === wi && s === side).map(([, , c]) => c).sort((a, b) => a - b);
      let from = -m;
      for (const c of cuts) {
        if (c - DOOR > from) w += `M${pt(m, side, from).join(" ")}L${pt(m, side, c - DOOR).join(" ")}`;
        from = Math.max(from, c + DOOR);
      }
      if (from < m) w += `M${pt(m, side, from).join(" ")}L${pt(m, side, m).join(" ")}`;
    }
  });
  document.getElementById("walls").innerHTML = `<path d="${w}"/>`;
}

function os() {
  const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (p.includes("win")) return ["Windows", (s) => `daedalus-${s}-${D.version}-windows-x64-setup.exe`];
  if (p.includes("mac")) return ["macOS", (s) => `daedalus-${s}-${D.version}-macos-universal.dmg`];
  if (p.includes("linux")) return ["Linux", (s) => `daedalus-${s}-${D.version}-linux-x86_64.tar.gz`];
  return null;
}
const OS = os();
const download = (slug, repo) => OS
  ? [`https://github.com/${D.owner}/${repo}/releases/download/v${D.version}/${OS[1](slug)}`, `Download for ${OS[0]}`]
  : [`https://github.com/${D.owner}/${repo}/releases/latest`, "Download"];
const icons = (list) => list.map((f) => `<img src="assets/icons/${f}.svg" width="28" height="28" alt="${D.icons.find((i) => i[0] === f)?.[1] || f}">`).join("");
const rolesOf = (slug) => D.roles.filter((r) => r.ides.includes(slug)).map((r) => r.name);

function ideRow([slug, repo, art, name, [deep, light], langs, summary]) {
  const [href, label] = download(slug, repo);
  return `<li class="ide" style="--deep:${deep};--light:${light}">
    <img class="ide-art" src="assets/art/${art}.webp" width="720" height="405" alt="" loading="lazy">
    <div class="ide-text">
      <h3>Daedalus ${name}</h3>
      <p>${summary}</p>
      <p class="ide-for">For ${rolesOf(slug).join(", ").toLowerCase() || "everyone"}</p>
    </div>
    <div class="ide-icons">${icons(langs)}</div>
    <div class="ide-actions">
      <a class="btn btn-ide" href="${href}">${label}</a>
      <a class="src" href="https://github.com/${D.owner}/${repo}">Source</a>
    </div>
  </li>`;
}

function choose(i) {
  const role = D.roles[i];
  const thread = document.getElementById("thread");
  thread.setAttribute("d", routes[i].d);
  const len = thread.getTotalLength();
  thread.style.strokeDasharray = len;
  thread.style.strokeDashoffset = len;
  thread.getBoundingClientRect();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
  thread.style.transition = still ? "none" : "stroke-dashoffset 1.1s ease-in-out";
  thread.style.strokeDashoffset = 0;
  document.querySelectorAll(".role").forEach((b, j) => {
    b.setAttribute("aria-checked", String(i === j));
    b.tabIndex = i === j ? 0 : -1;
  });
  document.getElementById("result").innerHTML = `
    <div class="result-head"><h2>${role.name}</h2><p>${role.why}</p></div>
    <ol class="ide-list">${role.ides.map((s) => ideRow(ide(s))).join("")}</ol>`;
  try { localStorage.setItem("daedalus-role", role.id); } catch {}
}

function drawRoles() {
  const box = document.getElementById("roles");
  box.innerHTML = D.roles.map((r, i) => {
    const [x, y] = pt(340, r.side, r.at * LANES[0]);
    return `<button class="role" type="button" role="radio" aria-checked="false" data-side="${r.side}"
      style="--x:${(x + 560) / 11.2}%;--y:${(y + 380) / 7.6}%">${r.name}</button>`;
  }).join("");
  const buttons = [...box.querySelectorAll(".role")];
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => {
      choose(i);
      if (innerWidth < 860) document.getElementById("result").scrollIntoView({ behavior: "smooth" });
    });
    b.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (i + d + buttons.length) % buttons.length;
      choose(n);
      buttons[n].focus();
    });
  });
  let saved = 0;
  try { saved = Math.max(0, D.roles.findIndex((r) => r.id === localStorage.getItem("daedalus-role"))); } catch {}
  choose(saved);
}

drawMaze();
drawRoles();
document.getElementById("ide-list").innerHTML = D.ides.map(ideRow).join("");
document.getElementById("icon-grid").innerHTML = D.icons.map(([f, n]) =>
  `<li><a href="assets/icons/${f}.svg" download><img src="assets/icons/${f}.svg" width="56" height="56" alt=""><span>${n}</span></a></li>`).join("");
document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = D.version));

// Plugins teaser: one line per pack with a few of its plugins as tiles.
const PL = window.DAEDALUS_PLUGINS;
const row = document.getElementById("pack-row");
if (PL && row) {
  row.innerHTML = PL.packs.map((k) => {
    const all = PL.plugins.filter((p) => p.pack === k.id);
    const some = all.slice(0, 6).map((p) =>
      `<span class="ptile" style="--tc:${p.color}" title="${p.name}" aria-hidden="true">${p.mark}</span>`).join("");
    return `<li><a href="plugins.html?pack=${k.id}" style="--pc:${k.color}">
      <b>${k.name}</b><span class="n">${all.length} plugins</span><span class="tiles">${some}</span></a></li>`;
  }).join("");
}
