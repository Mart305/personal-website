# martin-rivera — Personal Website

Portfolio site for Martin Rivera: CS + Finance at Washington University in St. Louis.

Single-page portfolio (about, experience, projects, education, contact) plus interactive
demos on their own routes: pathfinding visualizer, snake, a browser CLI, an e-commerce
demo, an AVR assembly visualizer, an OS scheduling visualizer, and a reservation analyzer.

## Stack

React 18 + TypeScript + Tailwind CSS, built with Vite.

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

## Deploy

`netlify.toml` builds with `npm run build` and publishes `dist/` with SPA redirects
for the demo routes.
