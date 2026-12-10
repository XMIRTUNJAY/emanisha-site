# Daily Common Cents — embedded app

The Money Store: 32 pocket calculators in a Play-Store-style hub. React + Vite +
Tailwind v4, embedded in the Astro site at `/daily-common-cents/` (same pattern
as `apps/dhyaana`).

## Local development

Fast standalone dev server (HMR, port 5174):

```
npm run dev          # from this folder
```

…then open http://localhost:5174/. Note the app runs at its base path
`/daily-common-cents/`.

Through the main site (slower start, tests the real URL):

```
npm run dev          # from the repo root
```

…then open http://localhost:4321/daily-common-cents/index.html — in dev,
`public/` files are served by exact path, so the directory URL needs the
explicit `index.html` (on GitHub Pages, `/daily-common-cents/` resolves to
`index.html` in production, same as `/dhyaana/`).

Note: `astro dev` on this machine can print "Dev server failed to start
within 30s" while its detached server process is still warming up — the
server usually comes up a few seconds later; check `astro dev status`.

## Build

```
npm run build                      # from this folder
# or from the repo root:
npm run build:daily-common-cents
```

Output goes to `public/daily-common-cents/`, which the Astro build copies into
`dist/`. The GitHub Pages workflow (`.github/workflows/deploy-hostinger.yml`)
runs this build automatically on push to `main`.

## Data & the records API

The app persists saved audits, favorites, goals and inputs through a small
records API (`callApi` in `src/App.tsx`). Static hosting (GitHub Pages) has no
backend, so on the first failed request the app switches to a localStorage
store (`dcc-records` key) with the same semantics — data lives in the browser.
If a backend at `actions` is ever deployed, the app uses it automatically.

## Source

Ported from the `daily-common-cents-play-store-export.zip` export:
`src/App.tsx` + `src/index.css` are the export's sources, with the records-API
fallback and Tailwind v4 import as the only changes.
