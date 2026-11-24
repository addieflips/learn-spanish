# Sobremesa — learn Mexican Spanish

A Mexican Spanish learning platform built around **structured lessons, guided
practice, educational games and real communication**, from first sounds (Pre-A1)
to C1 and a workplace track. Each lesson teaches one thing, then moves from
practice to games to using it in a new situation, and ends with a final check
that separates recognising an answer from producing it. Review rounds mix
earlier lessons; flashcards (6,700 cards in 294 decks) are an optional extra.

**Start with `CLAUDE.md`**: the project map with every decision, the
architecture and all routes. The teaching method is in `docs/METODOLOGIA.md`.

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

- **Where decks live:** the seven original decks are in `src/lib/decks.ts`.
  Every other deck is in a `src/lib/decks-upcoming*.ts` file, and
  `decks-upcoming.ts` joins them. `decks.ts` merges everything into `DECKS`,
  sorted by level, and that list drives the home page, the study screen and
  the progress page.

  | File | What it holds |
  |---|---|
  | `decks-upcoming.ts` | First batch of theme decks |
  | `decks-upcoming-gramatica.ts` | Beginner grammar: rule lessons with drill cards |
  | `decks-upcoming-frases.ts` | Beginner sentence patterns |
  | `decks-upcoming-frases-mas.ts` | Intermediate, advanced and workplace sentences |
  | `decks-upcoming-frases-registro.ts` | Casual (tú) and formal (usted) twins of those sentences |
  | `decks-upcoming-basico.ts` | Beginner word list |
  | `decks-upcoming-medio.ts` | Intermediate words and phrases |
  | `decks-upcoming-local.ts` | Casual Mexican usage, Spain vs. Mexico |
  | `decks-upcoming-extra.ts` | Everyday words the other lists missed |
  | `decks-upcoming-avanzado.ts` | Advanced: idioms, formal language, abstract vocabulary |
  | `decks-upcoming-trabajo.ts` | Professional and workplace Spanish |

- **Levels:** each deck's `level` must be one of the five in `LEVELS` in
  `decks.ts` (Primer paso, Segundo paso, Tercer paso, Cuarto paso,
  Profesional). The home page groups decks by these.
- **Grammar decks:** a deck with a `lesson` (intro, numbered rules, optional
  chart) shows it as a "La regla" panel on the study screen. Its cards are
  drills: `es` holds the prompt ("el libro → plural") and `en` holds the
  answer and its meaning ("los libros — the books").
- **Add or change cards:** edit the deck's file. Never rename an existing
  card `id` or deck `slug`: saved progress is stored by them.
- **Pronunciation guides (`say`):** an English-reader respelling of Mexican
  Spanish. Syllables are joined with hyphens and the stressed syllable is in
  capitals (`pohr fah-BOHR`). Write vowels as `ah eh ee oh oo`, glides as
  `y w`, and `ay` (seis), `eye` (hay, aire), `oy`, `ow` (auto), `ehw`
  (euforia). Spanish b and v are both `b`; j, ge, gi are `h`; ll and y are `y`;
  z, ce, ci are `s`; ñ is `ny`; strong r is `rr`. -ción is one syllable,
  `SYOHN`. Spell numbers out. Run `node scripts/check-pronunciation.mjs`
  after editing content: it fails on English v, th, j, digits, bare vowels
  and the other rules listed at the top of that file.
- **Change the database:** add a *new* migration folder under
  `netlify/database/migrations/`. Never edit or delete an existing one;
  Netlify refuses to deploy if an applied migration changes.

## Accounts (Firebase sign-in)

Sign-in uses Firebase Authentication (Google, and email + password). It stays
hidden until `src/lib/firebase-config.ts` holds the web app's config from the
Firebase console (Project settings → Your apps). Those values are public.

- The browser signs in with Firebase, then sends its ID token to the `signIn`
  server function. The server checks it against Google's public keys
  (`src/server/auth.server.ts`); no service-account key is needed.
- The `accounts` table links a Firebase user to a learner. The cookie still
  holds the random learner id, never the Firebase uid.
- First sign-in adopts this browser's progress. Signing in on another device
  merges that device's signed-out progress into the account.
- Signing out clears the cookie; the account's progress waits for next time.
- Each site address must be listed in Firebase under Authentication →
  Settings → Authorized domains.

## Deploying

Netlify builds with `vite build` and publishes `dist/client` (see
`netlify.toml`). Pushing to `main` deploys automatically, unless auto
publishing is locked in Netlify.
