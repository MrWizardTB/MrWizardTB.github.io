# Daedalus website

The official site for Daedalus, served by GitHub Pages at https://mrwizardtb.github.io.

Plain HTML, CSS and JavaScript with no build step. To bump the version for a new release, change `VERSION` in `main.js`.

Edition pages (`editions/<slug>/`), the HUB page (`hub/`), `sitemap.xml` and `robots.txt` are written by `python3 scripts/make-pages.py`; edit its data and run it again. Each edition page takes its colours from its artwork.

`labyrinth.js` draws the hero: the Daedalus mark as a 3D stone labyrinth (three.js 0.160 from jsDelivr), with `assets/art/athena.webp` as the fallback when WebGL is missing. `assets/art/<edition>.webp` are the edition images from each repo's `brand/source.jpg` (720 px wide).
