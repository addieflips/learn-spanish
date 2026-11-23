# Learn Spanish

My Spanish flashcard app with spaced-repetition review. Cards move through
the levels *Nuevo → Frágil → Asentado → Familiar → Sólido → Dominado*, with
review gaps growing from 10 minutes up to 40 days. It has a deck study view
(`/estudiar/$deckSlug`) and a progress page (`/progreso`), and it tracks a
daily study streak.

## Where the app lives

The app was built with **Netlify's AI agent builder** and runs on Netlify
(project `comfy-taffy-91a5b3`). Netlify keeps the real project and the
database. **To change the app, use the Netlify agent, not this repo.**

This repo is a **backup** of the published site (the September 8
"Spanish app development" deploy). It only has the built output, not the
source code or the server code, so it can't be built or deployed on its own.

> ⚠️ Keep Netlify's auto publishing locked, or keep this repo unlinked from
> the Netlify project. Otherwise a commit here would replace the working site.

## What's in here

```
dist/client/                 Built files sent to the browser
  favicon.ico
  assets/                    JavaScript and CSS bundles (generated: don't edit)
db/migrations/               Database tables: learners, card_progress, review_events
docs/netlify-build-config.toml   Netlify's build settings, for reference
```

Built with React, TanStack Start/Router, Vite, Tailwind and Netlify Database (Postgres).
