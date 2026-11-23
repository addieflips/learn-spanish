# Sobremesa — learn Spanish

A Spanish flashcard app with spaced repetition. 84 everyday words and phrases
across seven decks, studied as flashcards or multiple choice. Each answer
moves a card between six boxes (*Nuevo → Frágil → Asentado → Familiar →
Sólido → Dominado*) that rest from 10 minutes up to 40 days, so the words you
keep forgetting come back first. It also tracks a daily streak, accuracy and
a four-week activity grid.

Live at https://comfy-taffy-91a5b3.netlify.app (Netlify project `comfy-taffy-91a5b3`).

Built with React, TanStack Start, Vite, Tailwind CSS and Netlify Database (Postgres).

## Project layout

```
src/
  routes/
    __root.tsx               Page shell: fonts, header, footer
    index.tsx                Home: stats and the seven decks
    estudiar.$deckSlug.tsx   Study session (flashcards / multiple choice)
    progreso.tsx             Progress page
  components/                Header, footer, tile pattern, progress pips
  lib/
    decks.ts                 All deck and card content
    scheduling.ts            Box rules and rest intervals
  server/
    functions.ts             Server functions the pages call
    progress.server.ts       Database queries (server only)
  styles.css                 Theme colours, type and animations
netlify/database/migrations/ Database tables (applied by Netlify on deploy)
```

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Netlify Vite plugin runs a local database,
but migrations aren't applied to it automatically. Apply them once with the
Netlify CLI while `npm run dev` is running:

```bash
npx netlify-cli database migrations apply
```

## Editing content

- **Add or change cards:** edit `src/lib/decks.ts`. Never rename an existing
  card `id`: saved progress is stored by id.
- **Change the database:** add a *new* migration folder under
  `netlify/database/migrations/`. Never edit or delete an existing one;
  Netlify refuses to deploy if an applied migration changes.

## Deploying

Netlify builds with `vite build` and publishes `dist/client` (see
`netlify.toml`). Pushing to `main` deploys automatically, unless auto
publishing is locked in Netlify.
