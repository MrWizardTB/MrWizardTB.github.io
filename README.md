# Daedalus website

The site at https://mrwizardtb.github.io, served by GitHub Pages. Plain HTML, CSS and JavaScript, no build step.

It is a template: everything is drawn from `data.js`. Add a role, an IDE or an icon there and the labyrinth, the role results, the IDE list and the icon grid follow.

- `index.html`, `site.css`, `site.js`: the page. Picking a role draws Ariadne's thread through the labyrinth to its IDEs.
- `tools/make-assets.py`: writes the brand kit (`assets/brand/`) and the language icon pack (`assets/icons/`, with a zip). Run it after changing either.
- `plugins.html`, `plugins-page.js`: the plugin catalogue. `plugins/` (`plugins.js` and `icons/`) is generated: run `daedalus-plugins export ../website/plugins` in DaedalusPlugins after changing a pack.
- `updates.html`, `updates-page.js`, `updates.js`: release notes. To publish a release, add an entry at the top of `updates.js` (`version`, `date`, `title`, `summary`, `notes` as `[kind, where, text]`; kind is new, better, fixed or security; where is an IDE slug, `all`, `hub`, `agora` or `plugins`). Version `next` shows as not released yet.
- `assets/art/`: the edition artwork; each IDE row takes its colours from it.

Brand: blueprint `#1D4E89`, deep `#0F2A4D`, chalk `#EAF0F7`, thread `#E8A33D`. Type: Schibsted Grotesk, with IBM Plex Mono for code.
