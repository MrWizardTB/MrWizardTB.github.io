// Release notes, newest first. The Updates page is drawn from this file:
// to publish an update, copy the first entry, change it, and save.
//
//   version   "3.2.0" (or "next" while it is not released)
//   date      "2026-12-01" (empty while not released)
//   title     a few words that name the release
//   summary   one or two sentences
//   notes     [kind, where, text]
//             kind:  "new" | "better" | "fixed" | "security"
//             where: an IDE slug from data.js ("web", "java"…), "all", "hub",
//                    "agora" or "plugins"
window.DAEDALUS_UPDATES = [
  {
    version: "next",
    date: "",
    title: "Agora and the Data edition",
    summary: "Daedalus Agora for teams, and a new IDE for data work.",
    notes: [
      ["new", "agora", "Daedalus Agora: a team board, review notes on lines of code, changelogs from git and shared team rules, kept in the project's .daedalus folder."],
      ["new", "data", "Daedalus Data, an IDE for SQL, SQLite and MySQL, JSON and YAML."],
    ],
  },
  {
    version: "4.0.0",
    date: "2026-12-04",
    title: "Plugins for every IDE",
    summary: "One set of 275 plugins shared by all the Daedalus IDEs, and a Plugins tab in Daedalus HUB.",
    notes: [
      ["new", "plugins", "Daedalus Plugins: Web, Mobile, Java, Databases, DevOps and Languages packs, from Docker and Kubernetes to Flutter, Spring Boot, PostgreSQL, Laravel and COBOL."],
      ["new", "all", "The Plugins window shows the plugins that fit each IDE, checks whether each tool is installed, and offers its install command."],
      ["new", "all", "A This project tab lists the plugins your project uses, found from files such as pom.xml, compose.yaml or angular.json."],
      ["new", "all", "Run menu on a plugin: its common commands (compose up, flutter doctor, terraform plan…) run in a Terminal tab after one click."],
      ["better", "all", "More files are coloured: Jenkinsfile, Vagrantfile, Podfile, .sls, .tfvars, .fxml, .xaml, .ino and others."],
      ["new", "hub", "Plugins tab: see every plugin, which IDEs show it and whether it is installed; turn one off in every IDE at once."],
      ["new", "all", "File › New › Scratch File for quick experiments, and F5 to run the current file."],
      ["new", "all", "Open a file at a line from the command line: daedalus src/main.rs:42."],
      ["fixed", "all", "Stopping a program also stops every process it started, on Linux, macOS and Windows."],
      ["fixed", "all", "Large files open without freezing the window."],
    ],
  },
  {
    version: "3.1.0",
    date: "2026-11-30",
    title: "Find Usages and Rename",
    summary: "Language servers find every use of a symbol and rename it across the project.",
    notes: [
      ["new", "all", "Find Usages (Alt+F7) lists every place a symbol is used."],
      ["new", "all", "Rename Symbol (Shift+F6) renames in open tabs and in files on disk."],
      ["new", "all", "The name under the caret is highlighted wherever it appears."],
      ["better", "all", "Daedalus Basic, the built-in language server, understands scopes, declarations and doc comments."],
      ["better", "all", "Read-only language servers start by themselves when they are installed."],
    ],
  },
  {
    version: "3.0.1",
    date: "2026-11-30",
    title: "Polish",
    summary: "Clearer colours on light themes and a simpler New Project window.",
    notes: [
      ["better", "all", "Light themes darken the IDE's accent colour so text on it stays readable."],
      ["better", "all", "New Project starts with a searchable grid of templates."],
      ["better", "all", "The Welcome screen wraps long names and tips."],
    ],
  },
  {
    version: "3.0.0",
    date: "2026-11-30",
    title: "Themes, keymap and dev tools",
    summary: "Your own themes and fonts, an editable keymap, and formatters, linters and test runners for each language.",
    notes: [
      ["new", "all", "Five built-in themes, plus your own TOML themes and fonts."],
      ["new", "all", "Editable keymap in Settings."],
      ["new", "all", "Code › Reformat File, Code › Lint Project and Run › Test Project use the first tool you have installed."],
      ["new", "all", "Line spacing, show whitespace and save files automatically."],
    ],
  },
];
