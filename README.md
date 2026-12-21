# Source4Supply website (static, GitHub Pages)

Static replacement for https://www.source4supply.co.uk built with React + Vite + TypeScript. No backend, no paid services.

## Base path

- `npm run build` builds for the GitHub Pages project preview at `/source4supply-web/` (default `VITE_BASE_PATH=/source4supply-web/`).
- `npm run build:custom-domain` builds for the root of a custom domain (`VITE_BASE_PATH=/`), for when `www.source4supply.co.uk` is attached. Add a `CNAME` file containing `www.source4supply.co.uk` to the published output at that point (not included for the preview).

## Output

`dist/` contains `index.html`, `404.html` (SPA fallback), `.nojekyll`, and a pre-rendered `privacy/index.html` so `/privacy` returns 200.

## Publishing

Source lives on `main`. The built static site is published on `gh-pages`, which GitHub Pages serves.

## Card photos

The three Our Apps card photos live in src/assets/cards/*.jpg.b64 (base64 text) and are decoded into public/images/*.jpg automatically before every build (prebuild). They are served from <base>images/.
