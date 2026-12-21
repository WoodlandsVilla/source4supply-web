# Source4Supply website (static, GitHub Pages)

Static replacement for https://www.source4supply.co.uk built with React + Vite + TypeScript. No backend, no paid services.

## Base path

- npm run build builds production for the root of https://www.source4supply.co.uk (default VITE_BASE_PATH=/) and writes dist/CNAME containing www.source4supply.co.uk.
- npm run build:preview builds for the github.io project preview at /source4supply-web/.

## Output

`dist/` contains `index.html`, `404.html` (SPA fallback), `.nojekyll`, and a pre-rendered `privacy/index.html` so `/privacy` returns 200.

## Publishing

Source lives on `main`. The built static site is published on `gh-pages`, which GitHub Pages serves.

## Card photos

The three Our Apps card photos live in src/assets/cards/*.jpg.b64 (base64 text) and are decoded into public/images/*.jpg automatically before every build (prebuild). They are served from <base>images/.
