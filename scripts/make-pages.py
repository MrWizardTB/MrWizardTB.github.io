#!/usr/bin/env python3
"""Write one page per Daedalus edition (editions/<slug>/index.html), the
Daedalus HUB page (hub/index.html) and sitemap.xml.

The pages are plain static HTML (GitHub Pages serves them as is); run this
again after changing the data below:  python3 scripts/make-pages.py

Each edition page takes its colours from its own artwork in assets/art:
`deep` is the image's darkest tone, `mid` its main colour and `light` its
highlight (sampled from the duotone images).
"""

import html
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://mrwizardtb.github.io"
OWNER = "MrWizardTB"
VERSION = "3.1.0"

# Formatters, linters and test runners (DaedalusRust services/dev_tools.rs),
# per language.
FMT = {
    "Rust": ["rustfmt"], "Go": ["gofmt"], "Python": ["Ruff", "Black"],
    "JavaScript": ["Prettier", "Biome"], "TypeScript": ["Prettier", "Biome"],
    "HTML": ["Prettier"], "CSS": ["Prettier", "Biome"], "SCSS": ["Prettier"], "Less": ["Prettier"],
    "JSON": ["Prettier", "Biome"], "Vue": ["Prettier"], "Svelte": ["Prettier"],
    "C": ["clang-format"], "C++": ["clang-format"], "Shell Script": ["shfmt"], "TOML": ["Taplo"],
    "Lua": ["StyLua"], "Luau": ["StyLua"], "Java": ["google-java-format"], "Kotlin": ["ktlint"],
    "C#": ["dotnet format"], "F#": ["dotnet format"], "PHP": ["PHP CS Fixer"],
    "Swift": ["swift-format"], "Dart": ["dart format"], "Terraform": ["terraform fmt"], "SQL": ["SQLFluff"],
}
LINT = {
    "Rust": ["Clippy"], "Go": ["golangci-lint"], "Python": ["mypy", "Ruff"],
    "JavaScript": ["ESLint"], "TypeScript": ["ESLint"], "Vue": ["ESLint"], "Svelte": ["ESLint"],
    "Shell Script": ["ShellCheck"], "C": ["Cppcheck"], "C++": ["Cppcheck"], "Ruby": ["RuboCop"],
    "Lua": ["luacheck"], "YAML": ["yamllint"], "Dockerfile": ["Hadolint"], "Terraform": ["TFLint"],
    "PHP": ["PHPStan"], "Swift": ["SwiftLint"],
}
TEST = {
    "Rust": ["cargo test", "cargo-nextest"], "Go": ["go test"], "Python": ["pytest"],
    "JavaScript": ["npm test"], "TypeScript": ["npm test"], "C": ["CTest"], "C++": ["CTest"],
    "Shell Script": ["Bats"], "PHP": ["PHPUnit"], "Ruby": ["RSpec"], "Lua": ["busted"],
    "Luau": ["busted"], "Dart": ["flutter test"],
}
TOOLCHAINS = {
    "rust": ["Rust (rustup, cargo, rust-analyzer)"],
    "go": ["Go"],
    "python": ["Python (via uv)"],
    "java": ["Java JDK 25 (Eclipse Temurin)", "Gradle"],
    "web": ["Node.js LTS (node, npm, npx)"],
    "mobile": ["Java JDK 25 (Eclipse Temurin)", "Gradle", "Node.js LTS"],
    "scripting": ["Python (via uv)", "Node.js LTS"],
    "devops": ["Go", "Python (via uv)"],
}
TOOL_WINDOWS = {
    "gradle": ("Gradle", "Tasks of your build, grouped, one click to run."),
    "maven": ("Maven", "Lifecycle phases and plugins of your pom.xml."),
    "cargo": ("Cargo", "Build, test, run and check every crate of a workspace."),
    "database": ("Database", "Browse SQLite and MySQL tables and run SQL in the IDE."),
}

E = []  # filled below


def ed(slug, repo, art, name, accent, deep, mid, light, langs, editor_langs, windows, alt, tagline, hello, hello_file, needs):
    E.append(dict(slug=slug, repo=repo, art=art, name=name, accent=accent, deep=deep, mid=mid,
                  light=light, langs=langs, editor_langs=editor_langs, windows=windows, alt=alt,
                  tagline=tagline, hello=hello, hello_file=hello_file, needs=needs))


ed("web", "DaedalusWeb", "web", "Web", "#5B7BFF", "#0C1A91", "#2845D5", "#E8DDBF",
   "HTML, CSS, SCSS, Less, JavaScript, TypeScript, React, Vue, Svelte",
   ["HTML", "CSS", "SCSS", "Less", "JavaScript", "TypeScript", "Vue", "Svelte", "JSON", "Markdown"], [],
   "A bust of Augustus in blue and gold",
   "Sites and front ends, from a single HTML page to a Vue or Svelte app.",
   'const rooms = ["entrance", "hall", "centre"];\nfor (const room of rooms) {\n  console.log(`Walking through the ${room}`);\n}', "main.js",
   ["Node.js to run JavaScript and TypeScript files"])
ed("java", "DaedalusJava", "java", "Java", "#E08A55", "#81371C", "#BE6C43", "#F7E5CD",
   "Java, Kotlin, Groovy, Gradle, Maven",
   ["Java", "Kotlin", "Groovy", "XML", "Markdown"], ["gradle", "maven"],
   "Fallen Ionic columns on a coast at dusk",
   "Java and Kotlin with Gradle and Maven tool windows built in.",
   'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Daedalus Java");\n    }\n}', "Main.java",
   ["A JDK (Java 17 or newer)", "Gradle or Maven for larger projects"])
ed("cs", "DaedalusCSharp", "csharp", "C#", "#A67BD8", "#280C50", "#572492", "#D9C6F0",
   "C#, F#, Razor, .NET",
   ["C#", "F#", "XML", "JSON", "Markdown"], [],
   "An Ionic column at night",
   "C# and F# on .NET, with dotnet format one shortcut away.",
   'string[] rooms = { "entrance", "hall", "centre" };\nforeach (var room in rooms)\n{\n    Console.WriteLine($"Walking through the {room}");\n}', "Program.cs",
   [".NET SDK 8 or newer (dotnet)"])
ed("cpp", "DaedalusCpp", "cpp", "C/C++ & Assembly", "#9FB0C4", "#3F4655", "#7F8595", "#E4E7EC",
   "C, C++20/23, CMake, Assembly",
   ["C++", "C", "Shell Script", "Markdown"], [],
   "A triumphal arch in the mist",
   "C, modern C++ and Assembly: write a .asm file and run it with one key.",
   '#include <iostream>\n\nint main() {\n    std::cout << "Hello from Daedalus C++\\n";\n    return 0;\n}', "main.cpp",
   ["A C and C++ compiler (gcc or clang)", "NASM for .asm files", "CMake for larger projects"])
ed("rust", "DaedalusRust", "rust", "Rust", "#D4B483", "#0B080D", "#575454", "#E8DCCB",
   "Rust, Cargo",
   ["Rust", "TOML", "Markdown"], ["cargo"],
   "Athena in profile",
   "Rust with a Cargo tool window, Clippy and rustfmt, and rust-analyzer when you have it.",
   'fn main() {\n    let rooms = ["entrance", "hall", "centre"];\n    for room in rooms {\n        println!("Walking through the {room}");\n    }\n}', "main.rs",
   ["Rust (rustc and cargo)"])
ed("python", "DaedalusPython", "python", "Python", "#F5D76E", "#253AB6", "#5C70C3", "#F9DF8F",
   "Python, uv, pip",
   ["Python", "TOML", "Markdown"], [],
   "The Parthenon",
   "Python scripts and projects, with uv, Ruff, mypy and pytest.",
   'rooms = ["entrance", "hall", "centre"]\nfor room in rooms:\n    print(f"Walking through the {room}")', "main.py",
   ["Python 3"])
ed("scripting", "DaedalusScripting", "scripting", "Scripting", "#E05A55", "#490C11", "#8D2A2E", "#F1DFCE",
   "Ruby, ERB, Lua, Luau, Fennel",
   ["Ruby", "Lua", "Luau", "Fennel", "YAML", "Markdown"], [],
   "The Colosseum",
   "Ruby and Lua scripting, from game mods to command-line tools.",
   'rooms = %w[entrance hall centre]\nrooms.each do |room|\n  puts "Walking through the #{room}"\nend', "main.rb",
   ["Ruby", "Lua for .lua files"])
ed("go", "DaedalusGo", "go", "Go", "#6FB3A0", "#183D46", "#386366", "#E1D6A4",
   "Go, Go modules",
   ["Go", "Markdown"], [],
   "The Caryatids of the Erechtheion",
   "Go modules with gofmt, go vet and go test built in.",
   'package main\n\nimport "fmt"\n\nfunc main() {\n\tfor _, room := range []string{"entrance", "hall", "centre"} {\n\t\tfmt.Println("Walking through the", room)\n\t}\n}', "main.go",
   ["Go"])
ed("mobile", "DaedalusMobile", "mobile", "Mobile & Apple", "#F6B999", "#0E173C", "#474B76", "#FAD5C2",
   "Swift, Dart, Flutter",
   ["Swift", "Dart", "Markdown"], [],
   "The temple at Sounion at sunset",
   "Swift and Dart for apps on phones and Apple devices.",
   'let rooms = ["entrance", "hall", "centre"]\nfor room in rooms {\n    print("Walking through the \\(room)")\n}', "main.swift",
   ["Swift (macOS or Linux)", "Dart or Flutter SDK"])
ed("devops", "DaedalusDevOps", "devops", "DevOps & Data", "#9B6BDB", "#2E0F5B", "#7A45B2", "#F8E1DF",
   "SQL, Shell, Dockerfile, YAML, Terraform",
   ["Shell Script", "Dockerfile", "YAML", "Terraform", "JSON", "TOML", "SQL", "Markdown"], ["database"],
   "A Roman aqueduct",
   "Shell, containers, infrastructure and SQL, with a database browser built in.",
   '#!/usr/bin/env bash\nfor room in entrance hall centre; do\n  echo "Walking through the $room"\ndone', "main.sh",
   ["Bash", "Docker, Terraform or SQLite as your work needs"])
ed("php", "DaedalusPHP", "php", "PHP", "#B994C8", "#212952", "#8D778B", "#FAD6C3",
   "PHP 8, Laravel, Slim, Symfony, HTML, CSS, JS, MySQL",
   ["PHP", "SQL", "HTML", "CSS", "SCSS", "Less", "JavaScript", "TypeScript", "JSON", "Markdown"], ["database"],
   "A temple above the coast",
   "PHP 8 sites and APIs, with MySQL and SQLite in the same window.",
   '<?php\n$rooms = ["entrance", "hall", "centre"];\nforeach ($rooms as $room) {\n    echo "Walking through the $room\\n";\n}', "index.php",
   ["PHP 8", "MySQL or SQLite for databases"])


def esc(s):
    return html.escape(s, quote=True)


def unique(seq):
    out = []
    for x in seq:
        if x not in out:
            out.append(x)
    return out


MARK = """<svg viewBox="0 0 1024 1024" class="brand-mark" aria-hidden="true">
      <path d="M320 836 L320 320 L512 320 A192 192 0 0 1 512 704 L424 704 L424 512 L512 512" fill="none" stroke="var(--gold)" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M258.5 765.5 L258.5 258.5 L512 258.5 A253.5 253.5 0 0 1 512 765.5 L381.6 765.5 L381.6 381.6 L512 381.6 A130.4 130.4 0 0 1 512 642.4 L466.7 642.4" fill="none" stroke="var(--cream)" stroke-width="70"/>
      <circle cx="512" cy="512" r="44" fill="var(--gold)"/>
    </svg>"""


def head(title, desc, url, image, up, theme="#0B0F1A", style=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="{theme}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{up}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{up}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{up}styles.css">
</head>
<body class="page"{style}>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="{up}" aria-label="Daedalus home">
    {MARK}
    <span>Daedalus</span>
  </a>
  <nav aria-label="Main">
    <a href="{up}#editions">Editions</a>
    <a href="{up}hub/">HUB</a>
    <a href="{up}#new">What's new</a>
    <a href="{up}#docs">Docs</a>
    <a class="nav-out" href="https://discord.gg/rPkZaF9rjg">Discord</a>
  </nav>
</header>
"""


def foot(up, script=""):
    return f"""<footer class="foot">
  <p>Daedalus <span data-version>{VERSION}</span>. MIT / Apache-2.0.</p>
  <nav aria-label="Footer">
    <a href="{up}">Home</a>
    <a href="{up}hub/">Daedalus HUB</a>
    <a href="https://github.com/{OWNER}">GitHub</a>
    <a href="https://discord.gg/rPkZaF9rjg">Discord</a>
  </nav>
</footer>
{script}</body>
</html>
"""


def chips(items, cls="chip"):
    return "".join(f'<li class="{cls}">{esc(x)}</li>' for x in items)


def edition_page(e, i):
    up = "../../"
    langs = e["editor_langs"]
    fmt = unique(t for l in langs for t in FMT.get(l, []))
    lint = unique(t for l in langs for t in LINT.get(l, []))
    test = unique(t for l in langs for t in TEST.get(l, []))
    chains = TOOLCHAINS.get(e["slug"], [])
    title = f"Daedalus {e['name']}: a native IDE for {e['langs'].split(',')[0].strip()}"
    desc = f"Daedalus {e['name']} is a free, native IDE written in Rust for {e['langs']}. {e['tagline']}"
    url = f"{SITE}/editions/{e['slug']}/"
    style = (f' style="--deep:{e["deep"]};--mid:{e["mid"]};--light:{e["light"]};'
             f'--accent:{e["accent"]}"')
    windows = "".join(
        f'<div><dt>{esc(TOOL_WINDOWS[w][0])} tool window</dt><dd>{esc(TOOL_WINDOWS[w][1])}</dd></div>'
        for w in e["windows"])
    chain_html = (
        f'<p>Missing one? <em>Settings › Build › Toolchains</em> installs the official '
        f'{" and ".join(esc(c) for c in chains)} into this edition\'s own folder, checked '
        f'against its SHA-256. Only when you click Install.</p>'
        if chains else
        '<p>Daedalus uses the toolchain already on your computer for this edition. '
        'Daedalus HUB\'s <a href="../../hub/">Doctor</a> shows what is installed.</p>')
    prev_e, next_e = E[(i - 1) % len(E)], E[(i + 1) % len(E)]
    others = "".join(
        f'<li style="--deep:{o["deep"]};--light:{o["light"]}"><a href="../{o["slug"]}/">'
        f'<img src="{up}assets/art/{o["art"]}.webp" width="720" height="405" alt="" loading="lazy">'
        f'<span>{esc(o["name"])}</span></a></li>'
        for o in E if o is not e)
    body = f"""<main id="main" class="ed-page">
  <section class="ed-hero">
    <img class="ed-hero-art" src="{up}assets/art/{e['art']}.webp" width="720" height="405" alt="{esc(e['alt'])}">
    <div class="ed-hero-copy">
      <p class="crumbs"><a href="{up}#editions">Editions</a> <span aria-hidden="true">/</span> {esc(e['name'])}</p>
      <div class="ed-title">
        <img src="{up}assets/editions/{e['art']}.png" width="56" height="56" alt="">
        <h1>Daedalus {esc(e['name']).replace('#', '<span class="sharp">#</span>')}</h1>
      </div>
      <p class="lede">{esc(e['tagline'])}</p>
      <div class="actions" data-downloads data-repo="{e['repo']}" data-slug="{e['slug']}">
        <a class="btn btn-ed" href="https://github.com/{OWNER}/{e['repo']}/releases/latest">Download</a>
        <a class="btn btn-line" href="https://github.com/{OWNER}/{e['repo']}">Source on GitHub</a>
      </div>
      <p class="facts" data-dl-note>Free and open source. Windows, macOS and Linux. Version {VERSION}.</p>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Languages it speaks</h2>
      <p>Highlighting, outline, folding, completion, go to definition, hover, find usages and rename come from the built-in language server, offline from the first launch.</p>
    </div>
    <ul class="chips big">{chips(langs)}</ul>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>What's inside</h2>
    </div>
    <dl class="features">
      <div><dt>Run with one key</dt><dd>Run configurations come from your build files. For a single file, <em>Run › Run Current File</em> picks the right compiler or interpreter.</dd></div>
      <div><dt>Language server included</dt><dd><code>daedalus-ls</code> ships next to the IDE. If you installed a stronger server, choose it in <em>Settings › Language Servers</em>.</dd></div>
      {windows}
      <div><dt>Git built in</dt><dd>Changes, Log, Stash and Remotes in one window, with your own <code>git</code>. <kbd>Ctrl</kbd><kbd>D</kbd> compares a file with HEAD.</dd></div>
      <div><dt>Themes, fonts and keymap</dt><dd>Five built-in themes, your own fonts, and every shortcut editable in <em>Settings › Keymap</em>.</dd></div>
    </dl>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Formatters, linters and tests</h2>
      <p>Each one is found on your computer and listed in <em>Plugins</em>. <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>L</kbd> reformats the file; one <kbd>Ctrl</kbd><kbd>Z</kbd> undoes it.</p>
    </div>
    <div class="toolsets">
      <div><h3>Format</h3><ul class="chips">{chips(fmt) or '<li class="chip dim">None yet</li>'}</ul></div>
      <div><h3>Lint</h3><ul class="chips">{chips(lint) or '<li class="chip dim">None yet</li>'}</ul></div>
      <div><h3>Test</h3><ul class="chips">{chips(test) or '<li class="chip dim">None yet</li>'}</ul></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Your first program</h2>
      <p>Save this as <code>{esc(e['hello_file'])}</code> and press <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>F10</kbd> to run it. Output and the exit code appear in the Run window.</p>
    </div>
    <figure class="code-win ed-code">
      <div class="code-bar"><span class="code-file">{esc(e['hello_file'])}</span><span>Daedalus {esc(e['name'])}</span></div>
      <pre class="code"><code>{esc(e['hello'])}</code></pre>
    </figure>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>What to install</h2>
      <p>Editing and navigation need nothing else. To run code you need:</p>
    </div>
    <ul class="needs">{''.join(f'<li>{esc(n)}</li>' for n in e['needs'])}</ul>
    {chain_html}
  </section>

  <section class="section">
    <div class="section-head"><h2>The other wings</h2></div>
    <ul class="ed-strip">{others}</ul>
    <nav class="ed-prevnext" aria-label="Editions">
      <a href="../{prev_e['slug']}/">← Daedalus {esc(prev_e['name'])}</a>
      <a href="../{next_e['slug']}/">Daedalus {esc(next_e['name'])} →</a>
    </nav>
  </section>
</main>
"""
    page = head(title, desc, url, f"{SITE}/assets/art/{e['art']}.webp", up, e["deep"], style) + body + \
        foot(up, f'<script src="{up}page.js" defer></script>\n')
    out = os.path.join(ROOT, "editions", e["slug"])
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "index.html"), "w") as f:
        f.write(page)


def hub_page():
    up = "../"
    title = "Daedalus HUB: install, update and launch every Daedalus IDE"
    desc = ("Daedalus HUB is the launcher for the Daedalus IDEs, like JetBrains Toolbox: "
            "install and update editions, open each project in the right one, check your "
            "toolchains and map a project's architecture. Offline, no AI.")
    feats = [
        ("Every IDE in one place", "Daedalus IDEA and all eleven editions, with Launch, Update and Uninstall. HUB builds them from source with your own Rust toolchain and shows the build log as it runs."),
        ("Projects from every IDE", "The recent projects of all your Daedalus IDEs in one list. HUB recognises the project type (Cargo.toml, package.json, go.mod, .asm, …) and opens it in the IDE that fits."),
        ("Doctor", "Which compilers and tools your computer has, their versions, and how ready each IDE is to run code. Nothing is downloaded."),
        ("Architecture maps", "Map any project with graphify, code only. The most connected files, the god nodes, are ringed: click one to see what calls it and what it uses, double-click to open it."),
        ("Project stats", "Files and lines per language, with build output and dependencies skipped, so you can see what a project is made of."),
        ("Pins, Open with and the app menu", "Pin favourite projects, open one in any installed IDE, show it in the file manager, and add IDEs to your desktop's app menu."),
    ]
    feat_html = "".join(f"<div><dt>{esc(t)}</dt><dd>{esc(d)}</dd></div>" for t, d in feats)
    body = f"""<main id="main" class="hub-page">
  <section class="hub-hero">
    <p class="crumbs"><a href="{up}">Daedalus</a> <span aria-hidden="true">/</span> HUB</p>
    <span class="tag">Preview</span>
    <h1>Daedalus HUB</h1>
    <p class="lede">One small app to install, update and launch every Daedalus IDE, open each project in the one that fits, and see how a project is built. Offline, with no AI.</p>
    <div class="actions">
      <a class="btn btn-gold" href="#build">Build it from source</a>
      <a class="btn btn-line" href="#features">See what it does</a>
    </div>
  </section>

  <figure class="shot hub-shot">
    <img src="{up}assets/hub/tools.webp" width="1920" height="1052" alt="Daedalus HUB, Tools tab: every edition with a Build and install button, and the live build log of Daedalus Web below.">
  </figure>

  <section id="features" class="section">
    <div class="section-head">
      <h2>Like a toolbox, for the labyrinth</h2>
      <p>If you have used JetBrains Toolbox, you know the idea. HUB does it without an account, a download server or a background service.</p>
    </div>
    <dl class="features">{feat_html}</dl>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Is your computer ready?</h2>
      <p>The Doctor tab checks about twenty compilers and tools and shows, for every edition, how many of the tools it uses you already have.</p>
    </div>
    <figure class="shot">
      <img src="{up}assets/hub/doctor.webp" width="1920" height="1052" alt="Daedalus HUB, Doctor tab: readiness per edition and a list of toolchains with their versions." loading="lazy">
    </figure>
  </section>

  <section id="build" class="section">
    <div class="section-head">
      <h2>Build it from source</h2>
      <p>HUB is in preview and has no installer yet. It needs Rust and the DaedalusRust source next to it.</p>
    </div>
    <ol class="steps">
      <li><h3>Get the sources</h3><p>Put <code>DaedalusRust</code> and <code>DaedalusHUB</code> in the same folder.</p></li>
      <li><h3>Build</h3><pre><code>cd DaedalusHUB
cargo build --release</code></pre></li>
      <li><h3>Start it</h3><pre><code>./target/release/daedalus-hub</code></pre><p>Then press <em>Build &amp; install</em> on the IDEs you want.</p></li>
    </ol>
  </section>

  <section class="section">
    <div class="section-head"><h2>Keys</h2></div>
    <dl class="features">
      <div><dt><kbd>Ctrl</kbd><kbd>1</kbd> … <kbd>Ctrl</kbd><kbd>4</kbd></dt><dd>Tools, Projects, Architecture, Doctor.</dd></div>
      <div><dt><kbd>Ctrl</kbd><kbd>F</kbd></dt><dd>Search your projects.</dd></div>
      <div><dt><kbd>F5</kbd></dt><dd>Refresh, or check the toolchains again on the Doctor tab.</dd></div>
    </dl>
  </section>
</main>
"""
    page = head(title, desc, f"{SITE}/hub/", f"{SITE}/assets/hub/tools.webp", up) + body + foot(up)
    os.makedirs(os.path.join(ROOT, "hub"), exist_ok=True)
    with open(os.path.join(ROOT, "hub", "index.html"), "w") as f:
        f.write(page)


def sitemap():
    urls = [f"{SITE}/", f"{SITE}/hub/"] + [f"{SITE}/editions/{e['slug']}/" for e in E]
    body = "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls)
    with open(os.path.join(ROOT, "sitemap.xml"), "w") as f:
        f.write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}</urlset>\n')
    with open(os.path.join(ROOT, "robots.txt"), "w") as f:
        f.write(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")


if __name__ == "__main__":
    for i, e in enumerate(E):
        edition_page(e, i)
    hub_page()
    sitemap()
    print(f"wrote {len(E)} edition pages, hub/, sitemap.xml, robots.txt")
