# Learn Spanish

A Spanish flashcard app with spaced-repetition review. Cards move through
the levels *Nuevo → Frágil → Asentado → Familiar → Sólido → Dominado*, with
review gaps growing from 10 minutes up to 40 days. It has a deck study view
(`/estudiar/$deckSlug`) and a progress page (`/progreso`).

Built with React, TanStack Start/Router, Vite and Tailwind, and deployed on Netlify.

## What's in this repo

```
dist/client/            Compiled browser files from a production build
  favicon.ico
  assets/               JavaScript and CSS bundles (generated: don't edit)
docs/
  netlify-build-config.toml   Netlify's build settings, kept for reference
```

> **Note:** This repo holds only the **compiled output** of the app, not its
> source code. The app is server-rendered: the server bundle (`dist/server`),
> `package.json` and the `src/` files aren't here, so it can't be built or
> run from this repo alone. To make changes, add the original project source
> (the folder with `package.json` and `src/`).

## Running it (once the source is added)

```bash
npm install
npm run dev     # local dev server
npm run build   # production build into dist/
```
