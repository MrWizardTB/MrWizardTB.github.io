# Daedalus website

The official site for Daedalus, served by GitHub Pages at https://mrwizardtb.github.io.

Plain HTML, CSS and JavaScript with no build step. To bump the version for a new release, change `VERSION` in `main.js`.

`labyrinth.js` draws the hero: the Daedalus mark as a 3D stone labyrinth (three.js 0.160 from jsDelivr), with `assets/art/athena.webp` as the fallback when WebGL is missing. `assets/art/<edition>.webp` are the edition images from each repo's `brand/source.jpg` (720 px wide).
