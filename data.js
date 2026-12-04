// The whole site is drawn from this file. Add an IDE or a role here and the
// labyrinth, the role results, the IDE list and the icon grid follow.
window.DAEDALUS = {
  version: "4.0.0",
  owner: "MrWizardTB",
  discord: "https://discord.gg/rPkZaF9rjg",

  // Who builds what. `ides` are slugs below, best fit first.
  roles: [
    { id: "web", name: "Web developers", side: 0, at: -0.55, ides: ["web", "php"],
      why: "Sites, front ends and APIs: HTML, CSS, JavaScript, TypeScript, Vue, Svelte and PHP." },
    { id: "game", name: "Game developers", side: 0, at: 0.55, ides: ["cs", "cpp", "scripting"],
      why: "C# for engines like Unity and Godot, C++ for performance, Lua and Luau for mods and Roblox." },
    { id: "mobile", name: "Mobile developers", side: 1, at: -0.4, ides: ["mobile", "java"],
      why: "Swift for Apple devices, Dart and Flutter for both phones, Kotlin for Android." },
    { id: "systems", name: "Systems programmers", side: 1, at: 0.4, ides: ["rust", "cpp", "go"],
      why: "Fast, low-level code: Rust, C, C++ and Assembly, and Go for tools and services." },
    { id: "ai", name: "Data and AI builders", side: 2, at: 0.6, ides: ["python", "devops"],
      why: "Python for data, machine learning and AI projects, SQL for the data behind them." },
    { id: "backend", name: "Backend and cloud", side: 2, at: -0.6, ides: ["go", "java", "cs", "devops"],
      why: "Services and infrastructure: Go, Java, C#, Docker, YAML and Terraform." },
    { id: "learn", name: "Students", side: 3, at: 0, ides: ["python", "web", "cpp"],
      why: "Start with Python or the web, then learn how computers work with C and Assembly." },
  ],

  // slug, repo, art, name, artwork tones [deep, light], language icons, summary
  ides: [
    ["web", "DaedalusWeb", "web", "Web", ["#0C1A91", "#E8DDBF"], ["html", "css", "javascript", "typescript"], "HTML, CSS, SCSS, JavaScript, TypeScript, Vue and Svelte."],
    ["java", "DaedalusJava", "java", "Java", ["#81371C", "#F7E5CD"], ["java", "kotlin", "groovy"], "Java, Kotlin and Groovy, with Gradle and Maven windows."],
    ["cs", "DaedalusCSharp", "csharp", "C#", ["#280C50", "#D9C6F0"], ["csharp", "fsharp"], "C# and F# on .NET, ready for game engines and apps."],
    ["cpp", "DaedalusCpp", "cpp", "C/C++ and Assembly", ["#3F4655", "#E4E7EC"], ["c", "cpp", "assembly"], "C, modern C++, CMake, and Assembly you can run with one key."],
    ["rust", "DaedalusRust", "rust", "Rust", ["#0B080D", "#E8DCCB"], ["rust", "toml"], "Rust with a Cargo window, Clippy and rustfmt."],
    ["python", "DaedalusPython", "python", "Python", ["#253AB6", "#F9DF8F"], ["python"], "Python with uv, Ruff, mypy and pytest."],
    ["scripting", "DaedalusScripting", "scripting", "Scripting", ["#490C11", "#F1DFCE"], ["ruby", "lua", "luau"], "Ruby, Lua and Luau, from game mods to command-line tools."],
    ["go", "DaedalusGo", "go", "Go", ["#183D46", "#E1D6A4"], ["go"], "Go modules with gofmt, go vet and go test."],
    ["mobile", "DaedalusMobile", "mobile", "Mobile and Apple", ["#0E173C", "#FAD5C2"], ["swift", "dart"], "Swift, Dart and Flutter for phones and Apple devices."],
    ["devops", "DaedalusDevOps", "devops", "DevOps and Data", ["#2E0F5B", "#F8E1DF"], ["shell", "docker", "yaml", "terraform", "sql"], "Shell, Docker, YAML, Terraform and SQL, with a database browser."],
    ["php", "DaedalusPHP", "php", "PHP", ["#212952", "#FAD6C3"], ["php", "sql", "html"], "PHP 8 sites and APIs, with MySQL and SQLite in the same window."],
  ],

  // Icon pack (assets/icons/<file>.svg): file, name
  icons: [
    ["rust", "Rust"], ["python", "Python"], ["go", "Go"], ["javascript", "JavaScript"],
    ["typescript", "TypeScript"], ["html", "HTML"], ["css", "CSS"], ["c", "C"],
    ["cpp", "C++"], ["csharp", "C#"], ["fsharp", "F#"], ["java", "Java"],
    ["kotlin", "Kotlin"], ["groovy", "Groovy"], ["php", "PHP"], ["ruby", "Ruby"],
    ["lua", "Lua"], ["luau", "Luau"], ["swift", "Swift"], ["dart", "Dart"],
    ["sql", "SQL"], ["shell", "Shell"], ["docker", "Dockerfile"], ["yaml", "YAML"],
    ["terraform", "Terraform"], ["assembly", "Assembly"], ["markdown", "Markdown"],
    ["json", "JSON"], ["toml", "TOML"], ["elixir", "Elixir"],
  ],
};
