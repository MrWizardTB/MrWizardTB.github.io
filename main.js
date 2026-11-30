// Daedalus site: edition list, per-OS download links and the scroll thread.
const VERSION = "2.0.1";
const OWNER = "MrWizardTB";

// repo, file slug, icon, name, accent (brand/make-brand.py), languages
const EDITIONS = [
  ["DaedalusWeb", "web", "web", "Web", "#5B7BFF", "HTML, CSS, SCSS, Less, JavaScript, TypeScript, React, Vue, Svelte"],
  ["DaedalusJava", "java", "java", "Java", "#E08A55", "Java, Kotlin, Groovy, Gradle, Maven"],
  ["DaedalusCSharp", "cs", "csharp", "C#", "#A67BD8", "C#, F#, Razor, .NET"],
  ["DaedalusCpp", "cpp", "cpp", "C/C++ & Assembly", "#9FB0C4", "C, C++20/23, CMake, Assembly"],
  ["DaedalusRust", "rust", "rust", "Rust", "#D4B483", "Rust, Cargo"],
  ["DaedalusPython", "python", "python", "Python", "#F5D76E", "Python, uv, pip"],
  ["DaedalusScripting", "scripting", "scripting", "Scripting", "#E05A55", "Ruby, ERB, Lua, Luau, Fennel"],
  ["DaedalusGo", "go", "go", "Go", "#6FB3A0", "Go, Go modules"],
  ["DaedalusMobile", "mobile", "mobile", "Mobile & Apple", "#F6B999", "Swift, Dart, Flutter"],
  ["DaedalusDevOps", "devops", "devops", "DevOps & Data", "#9B6BDB", "SQL, Shell, Dockerfile, YAML, Terraform"],
  ["DaedalusPHP", "php", "php", "PHP", "#B994C8", "PHP 8, Laravel, Slim, Symfony, HTML, CSS, JS, MySQL"],
];

const FILES = {
  windows: [["Windows installer", (s) => `daedalus-${s}-${VERSION}-windows-x64-setup.exe`], ["Portable zip", (s) => `daedalus-${s}-${VERSION}-windows-x64.zip`]],
  mac: [["macOS (.dmg)", (s) => `daedalus-${s}-${VERSION}-macos-universal.dmg`]],
  linux: [["Linux (.tar.gz)", (s) => `daedalus-${s}-${VERSION}-linux-x86_64.tar.gz`], [".deb", (s) => `daedalus-${s}_${VERSION}_amd64.deb`]],
};
const OS_LABEL = { windows: "Windows", mac: "macOS", linux: "Linux" };

function detectOS() {
  const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "mac";
  if (p.includes("linux") || p.includes("x11")) return "linux";
  return null;
}

const asset = (repo, file) => `https://github.com/${OWNER}/${repo}/releases/download/v${VERSION}/${file}`;

function renderEditions() {
  const os = detectOS();
  const list = document.getElementById("edition-list");
  const note = document.getElementById("os-note");
  note.textContent = os ? `Download buttons are for ${OS_LABEL[os]}. Other systems are listed under each edition.` : "";
  const order = os ? [os, ...Object.keys(FILES).filter((k) => k !== os)] : Object.keys(FILES);

  list.innerHTML = "";
  for (const [repo, slug, icon, name, accent, langs] of EDITIONS) {
    const li = document.createElement("li");
    li.className = "edition";
    li.style.setProperty("--accent", accent);
    li.dataset.search = `${name} ${langs}`.toLowerCase();

    const primary = os ? FILES[os][0] : null;
    const others = order.flatMap((k) => FILES[k]).filter((f) => f !== primary);
    li.innerHTML = `
      <div class="edition-top">
        <img src="assets/editions/${icon}.png" width="44" height="44" alt="" loading="lazy">
        <h3>${name}</h3>
      </div>
      <p class="langs">${langs}</p>
      ${primary
        ? `<a class="dl" href="${asset(repo, primary[1](slug))}">Download <small>${primary[0]}</small></a>`
        : `<a class="dl" href="https://github.com/${OWNER}/${repo}/releases/latest">Download <small>All systems</small></a>`}
      <div class="more">
        ${others.map(([label, f]) => `<a href="${asset(repo, f(slug))}">${label}</a>`).join("")}
        <a href="https://github.com/${OWNER}/${repo}">Source</a>
      </div>`;
    list.appendChild(li);
  }
}

function setupFinder() {
  const input = document.getElementById("find");
  const empty = document.getElementById("empty");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const li of document.querySelectorAll(".edition")) {
      const match = !q || li.dataset.search.includes(q);
      li.hidden = !match;
      shown += match;
    }
    empty.hidden = shown > 0;
    queueThread();
  });
}

// The thread runs down the left margin, knots at each section, and ends at
// the closing call to action: Ariadne's thread to the centre of the maze.
const svg = document.querySelector(".thread");
const path = document.getElementById("thread-path");
let length = 0;
let knots = [];

function layoutThread() {
  const content = document.querySelector(".hero").getBoundingClientRect();
  const x = content.left - 40;
  if (x < 24 || matchMedia("(max-width: 860px)").matches) { svg.style.display = "none"; return; }
  svg.style.display = "";
  const doc = document.documentElement;
  svg.style.height = "0px"; // measure the page without the old thread
  svg.setAttribute("height", doc.scrollHeight);
  svg.style.height = `${doc.scrollHeight}px`;

  const y = (el) => el.getBoundingClientRect().top + scrollY;
  const sections = [...document.querySelectorAll("[data-knot]")];
  const heads = sections.map((s) => y(s.querySelector("h1, h2")) + 22);
  const cta = document.querySelector(".closing .btn").getBoundingClientRect();
  const end = { x: cta.left + scrollX - 10, y: cta.top + scrollY + cta.height / 2 };

  const pts = heads.slice(0, -1);
  let d = `M${x} ${heads[0] - 60}`;
  for (const h of pts) d += ` L${x} ${h}`;
  d += ` L${x} ${end.y - 24} Q${x} ${end.y} ${x + 24} ${end.y} L${end.x} ${end.y}`;
  path.setAttribute("d", d);

  svg.querySelectorAll("circle").forEach((c) => c.remove());
  knots = pts.map((h) => {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", x); c.setAttribute("cy", h); c.setAttribute("r", 5);
    c.setAttribute("fill", "var(--ink)"); c.setAttribute("stroke", "var(--gold)"); c.setAttribute("stroke-width", 2);
    svg.appendChild(c);
    return { c, y: h };
  });
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  dot.setAttribute("cx", end.x); dot.setAttribute("cy", end.y); dot.setAttribute("r", 6);
  dot.setAttribute("fill", "var(--ink)"); dot.setAttribute("stroke", "var(--gold)"); dot.setAttribute("stroke-width", 2);
  svg.appendChild(dot);
  knots.push({ c: dot, y: end.y, last: true });

  length = path.getTotalLength();
  path.style.strokeDasharray = length;
  drawThread();
}

function drawThread() {
  if (!length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document.documentElement;
  const atBottom = scrollY + innerHeight >= doc.scrollHeight - 4;
  const reach = reduce || atBottom ? Infinity : scrollY + innerHeight * 0.7;
  // Draw the path up to the reading line; past the last knot draw it all.
  let drawn = length;
  if (reach !== Infinity) {
    let lo = 0, hi = length;
    // y never decreases along the path, so a binary search finds the cut.
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      if (path.getPointAtLength(mid).y < reach) lo = mid; else hi = mid;
    }
    drawn = lo;
  }
  path.style.strokeDashoffset = Math.max(0, length - drawn);
  for (const k of knots) k.c.setAttribute("fill", (reach >= k.y && (!k.last || drawn >= length - 1)) ? "var(--gold)" : "var(--ink)");
}

let pending = false;
function queueThread() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; layoutThread(); });
}

renderEditions();
setupFinder();
document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = VERSION));
addEventListener("scroll", () => requestAnimationFrame(drawThread), { passive: true });
addEventListener("resize", queueThread);
addEventListener("load", queueThread);
document.fonts?.ready.then(queueThread);
document.querySelectorAll(".faq details").forEach((d) => d.addEventListener("toggle", queueThread));
