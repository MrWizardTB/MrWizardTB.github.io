// Daedalus site: edition gallery, per-OS download links, theme preview, docs list.
const VERSION = "3.1.0";
const OWNER = "MrWizardTB";

// repo, file slug, art/icon, name, accent (brand/make-brand.py), languages, image description,
// deep and light tones of the artwork (also in scripts/make-pages.py)
const EDITIONS = [
  ["DaedalusWeb", "web", "web", "Web", "#5B7BFF", "HTML, CSS, SCSS, Less, JavaScript, TypeScript, React, Vue, Svelte", "A bust of Augustus in blue and gold", "#0C1A91", "#E8DDBF"],
  ["DaedalusJava", "java", "java", "Java", "#E08A55", "Java, Kotlin, Groovy, Gradle, Maven", "Fallen Ionic columns on a coast at dusk", "#81371C", "#F7E5CD"],
  ["DaedalusCSharp", "cs", "csharp", "C#", "#A67BD8", "C#, F#, Razor, .NET", "An Ionic column at night", "#280C50", "#D9C6F0"],
  ["DaedalusCpp", "cpp", "cpp", "C/C++ & Assembly", "#9FB0C4", "C, C++20/23, CMake, Assembly", "A triumphal arch in the mist", "#3F4655", "#E4E7EC"],
  ["DaedalusRust", "rust", "rust", "Rust", "#D4B483", "Rust, Cargo", "Athena in profile", "#0B080D", "#E8DCCB"],
  ["DaedalusPython", "python", "python", "Python", "#F5D76E", "Python, uv, pip", "The Parthenon", "#253AB6", "#F9DF8F"],
  ["DaedalusScripting", "scripting", "scripting", "Scripting", "#E05A55", "Ruby, ERB, Lua, Luau, Fennel", "The Colosseum", "#490C11", "#F1DFCE"],
  ["DaedalusGo", "go", "go", "Go", "#6FB3A0", "Go, Go modules", "The Caryatids of the Erechtheion", "#183D46", "#E1D6A4"],
  ["DaedalusMobile", "mobile", "mobile", "Mobile & Apple", "#F6B999", "Swift, Dart, Flutter", "The temple at Sounion at sunset", "#0E173C", "#FAD5C2"],
  ["DaedalusDevOps", "devops", "devops", "DevOps & Data", "#9B6BDB", "SQL, Shell, Dockerfile, YAML, Terraform", "A Roman aqueduct", "#2E0F5B", "#F8E1DF"],
  ["DaedalusPHP", "php", "php", "PHP", "#B994C8", "PHP 8, Laravel, Slim, Symfony, HTML, CSS, JS, MySQL", "A temple above the coast", "#212952", "#FAD6C3"],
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
  for (const [repo, slug, art, name, accent, langs, alt, deep, light] of EDITIONS) {
    const li = document.createElement("li");
    li.className = "edition";
    li.style.setProperty("--accent", accent);
    li.style.setProperty("--deep", deep);
    li.style.setProperty("--light", light);
    li.dataset.search = `${name} ${langs}`.toLowerCase();

    const primary = os ? FILES[os][0] : null;
    const others = order.flatMap((k) => FILES[k]).filter((f) => f !== primary);
    li.innerHTML = `
      <div class="edition-art">
        <a href="editions/${slug}/" tabindex="-1"><img src="assets/art/${art}.webp" width="720" height="405" alt="${alt}" loading="lazy"></a>
      </div>
      <div class="edition-body">
        <div class="edition-top">
          <img src="assets/editions/${art}.png" width="36" height="36" alt="" loading="lazy">
          <h3><a href="editions/${slug}/">${name.replace("#", '<span class="sharp">#</span>')}</a></h3>
        </div>
        <p class="langs">${langs}</p>
        <a class="details" href="editions/${slug}/">Languages, tools and first program →</a>
        ${primary
          ? `<a class="dl" href="${asset(repo, primary[1](slug))}">Download <small>${primary[0]}</small></a>`
          : `<a class="dl" href="https://github.com/${OWNER}/${repo}/releases/latest">Download <small>All systems</small></a>`}
        <div class="more">
          ${others.map(([label, f]) => `<a href="${asset(repo, f(slug))}">${label}</a>`).join("")}
          <a href="https://github.com/${OWNER}/${repo}">Source</a>
        </div>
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
  });
}

// The five built-in themes, with the exact colours from
// crates/daedalus-ui/src/theme.rs.
const THEMES = [
  ["Daedalus Dark", { bg: "#1E1F22", bar: "#2B2D30", border: "#1B1C1F", text: "#BCBEC4", dim: "#6F737A", gutter: "#4B4F57", line: "#26282E", sel: "#2E436E", kw: "#CF8E6D", str: "#6AAB73", com: "#7A7E85", fn: "#56A8F5", num: "#2AACB8", ty: "#C77DBB", ann: "#BBB529" }],
  ["Daedalus Light", { bg: "#FFFFFF", bar: "#F7F8FA", border: "#DFE1E5", text: "#2B2F36", dim: "#818594", gutter: "#A0A4AE", line: "#F5F8FE", sel: "#D4E2FF", kw: "#0033B3", str: "#067D17", com: "#8C8C8C", fn: "#00627A", num: "#1750EB", ty: "#871094", ann: "#9E880D" }],
  ["High Contrast", { bg: "#000000", bar: "#0A0A0A", border: "#6F6F6F", text: "#FFFFFF", dim: "#C8C8C8", gutter: "#9A9A9A", line: "#161616", sel: "#1F4FA8", kw: "#FFB86C", str: "#7CFC8A", com: "#BDBDBD", fn: "#6FC3FF", num: "#5FFFF0", ty: "#FF9CF0", ann: "#FFD75F" }],
  ["Midnight", { bg: "#0F1424", bar: "#161C30", border: "#0A0E1A", text: "#C5CCE0", dim: "#66708F", gutter: "#444D6B", line: "#151B2E", sel: "#2A3F75", kw: "#BB9AF7", str: "#A9DC8C", com: "#5F6B8A", fn: "#7AB8FF", num: "#F29A72", ty: "#7FDBE6", ann: "#F2CC6C" }],
  ["Parchment", { bg: "#FBF6EC", bar: "#F2EADB", border: "#DCCFB6", text: "#3B3226", dim: "#8E806B", gutter: "#B3A68C", line: "#F5EEDD", sel: "#E6D3A8", kw: "#9A4D12", str: "#4F7A28", com: "#9A8D78", fn: "#2E6A9E", num: "#8B3FA0", ty: "#7A4E9E", ann: "#8A6D00" }],
];

// A small Rust file, pre-tokenised: [class, text] pairs per line.
const CODE = [
  [["com", "// Find the way out of the labyrinth."]],
  [["ann", "#[derive(Debug)]"]],
  [["kw", "struct "], ["ty", "Thread"], ["", " { len: "], ["ty", "usize"], ["", " }"]],
  [],
  [["kw", "fn "], ["fn", "unwind"], ["", "(rooms: &["], ["ty", "Room"], ["", "]) -> "], ["ty", "Thread"], ["", " {"]],
  [["", "    "], ["kw", "let "], ["", "len = rooms.iter().filter(|r| r.open).count();"]],
  [["", "    println!("], ["str", "\"{len} rooms to the centre\""], ["", ");"]],
  [["", "    "], ["ty", "Thread"], ["", " { len: len + "], ["num", "1"], ["", " }"]],
  [["", "}"]],
];
const CURRENT_LINE = 5;

function setupThemer() {
  const picks = document.getElementById("theme-picks");
  const win = document.getElementById("code-win");
  const label = document.getElementById("code-theme");
  const code = document.getElementById("code");
  code.innerHTML = CODE.map((line, i) =>
    `<span class="ln${i === CURRENT_LINE ? " cur" : ""}"><span class="gut">${i + 1}</span>${line.map(([c, t]) => `<span class="${c}">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join("")}</span>`
  ).join("");

  const buttons = THEMES.map(([name, p], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "radio");
    b.innerHTML = `<span class="sw" style="--a:${p.bg};--b:${p.kw};--c:${p.str};--d:${p.fn}"></span>${name}`;
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (i + d + THEMES.length) % THEMES.length;
      select(n);
      buttons[n].focus();
    });
    picks.appendChild(b);
    return b;
  });

  function select(i) {
    const [name, p] = THEMES[i];
    for (const [k, v] of Object.entries(p)) win.style.setProperty(`--t-${k}`, v);
    label.textContent = name;
    buttons.forEach((b, j) => {
      b.setAttribute("aria-checked", String(i === j));
      b.tabIndex = i === j ? 0 : -1;
    });
  }
  select(0);
}

const DOCS = [
  ["01. PRD.md", "Product requirements", "The vision, who it is for, and the goals of 3.0."],
  ["02. DESIGN.md", "Design", "Colours, type, themes and the look of every window."],
  ["03. ARCHITECTURE.md", "Architecture", "The five crates, the command bus and where work runs."],
  ["04. DATABASE.md", "Data and storage", "Where settings, caches and theme files live, and the config schema."],
  ["05. API.md", "Internal API", "Commands, setting ids, the theme file and keymap formats."],
  ["06. AGENTS.md", "Working with agents", "Rules for AI helpers that change this code."],
  ["07. Readme.md", "Readme", "The short tour: install, open, run."],
  ["08. Project Implementation.md", "Implementation", "The phases, decisions and known limits of 3.0."],
  ["09. Setup.md", "Setup", "Build one edition or all of them from source, then package."],
  ["10. Feature Development.md", "Feature development", "Adding a command, a setting or a tool window."],
  ["11. Authentication & Security.md", "Security", "What Daedalus will never run or download on its own."],
  ["12. MCP Connection.md", "MCP connection", "How agents work today, and the planned MCP server and client."],
  ["13. Integrations.md", "Integrations", "Which formatters, linters and test runners each edition shows."],
  ["14. Testing & QA.md", "Testing", "The checks every change must pass."],
  ["15. Debugging.md", "Debugging", "Debugging your program, debugging Daedalus, common problems."],
];

function renderDocs() {
  const list = document.getElementById("doc-list");
  list.innerHTML = DOCS.map(([file, title, desc]) =>
    `<li><a href="https://github.com/${OWNER}/DaedalusRust/blob/v2/docs/v3/${encodeURIComponent(file)}"><span class="doc-title">${title}</span><span class="doc-desc">${desc}</span></a></li>`
  ).join("");
}

renderEditions();
setupFinder();
setupThemer();
renderDocs();
document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = VERSION));
