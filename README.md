# Sobremesa — learn Spanish

Sobremesa is becoming a lesson-centred Mexican Spanish course (see
`docs/MASTER_PRODUCT_BLUEPRINT.md`). Today it has more than 6,000 words,
phrases, sentences and grammar drills in nearly 300 decks, arranged in five
levels from first greetings to workplace Spanish, studied as flashcards or
multiple choice. Each answer sets a card's **review strength**, one of six
boxes (*Nuevo → Frágil → Asentado → Familiar → Sólido → Arraigado*) that
rest from 10 minutes up to 40 days, so the words you keep forgetting come back
first. Cards move up only when they come back due; multiple choice can lift a
card only to *Asentado*; the top box needs recall on at least three different
days. Review strength is not mastery: mastery will come from lessons.

It also tracks a racha (study days, which pauses on a break and never resets),
accuracy and a four-week activity grid in the learner's own time zone.

Live at https://comfy-taffy-91a5b3.netlify.app (Netlify project `comfy-taffy-91a5b3`).

Built with React, TanStack Start, Vite, Tailwind CSS and Netlify Database (Postgres).

## Project layout

```
src/
  routes/
    __root.tsx               Page shell: fonts, header, footer
    index.tsx                Home: stats, the recommended deck, all decks
    estudiar.$deckSlug.tsx   Study session (flashcards / multiple choice)
    unidad.$unitSlug.tsx     A unit's lessons and the recommended next one
    leccion.$lessonSlug.tsx  The lesson player (full screen, resumes where you left off)
    progreso.tsx             Progress page
  components/                Header, footer, error screens, lesson panel, tile pattern
  lib/
    decks*.ts                All deck and card content (server only, see below)
    curriculum/              Lessons as data (server only): types, Unit 1, letter names, grading
    levels.ts                Level names and accents (safe for the browser)
    scheduling.ts            Review-strength rules and rest intervals
    dates.ts                 Learner-local dates and the racha
    errors.ts                Plain-language error messages
  server/
    functions.ts             Server functions the pages call
    progress.server.ts       Database queries (server only)
    lessons.server.ts        Lesson engine: grading, evidence, saved position
    catalog.server.ts        What each page may see of the curriculum
    errors.server.ts         Friendly errors; details go to the server log
  styles.css                 Theme colours, type and animations
netlify/database/migrations/ Database tables (applied by Netlify on deploy)
tests/                       Unit, database and browser tests (see Testing)
scripts/                     Bundle, pronunciation and local-database helpers
```

**Deck content never goes to the browser.** Only files under `src/server/`
may import `~/lib/decks`. Pages receive the deck details and the session's
cards from server functions. `npm run check:bundle` fails if card content
leaks back into the browser bundle.

## Lessons

Lessons live in `src/lib/curriculum/units/` as data, following
`docs/SOBREMESA_CURRICULO_MAESTRO_A1.md`. Only Unit 1 (10 lessons) is built so far.

- **Answers stay on the server.** Pages get each lesson without its answers;
  `lessons.server.ts` grades every answer. `npm run check:bundle` fails if
  lesson content reaches the browser.
- **One evidence event per answer**, in the same transaction that saves the
  learner's position (`lesson_progress`). Leaving after any activity loses
  nothing, and the lesson reopens at the same activity on any device signed in
  to the same account.
- **What counts toward mastery** is decided only by `src/lib/vocabulary/mastery.ts`:
  multiple choice, word banks, copying a model and anything answered with a
  hint are recorded as practice and never count.
- **Activity ids are permanent.** Add new ids instead of renaming; bump a
  lesson's `version` when its activities change.
- **Audio.** Listening steps carry a `listen` version. It is served only when a
  *reviewed* clip of its exact text is in `src/lib/audio/data/manifest.json`,
  and is then saved as dictation (DI, skill Au); playing again or slowly counts
  as help. Without a reviewed clip, or when the learner chooses "Read it
  instead", the step is the written version and is saved as reading. Browser
  speech is never used. See "Lesson audio" below.

## Lesson audio

Voices are Azure AI Speech, Mexican Spanish (decision AU1, 30 Nov 2026).

1. `src/lib/audio/data/guion.json` lists every line to voice. It is built from
   the lessons: after changing a listening step, run
   `AUDIO_GUION=1 npx vitest run tests/unit/audio.test.ts` (the tests fail
   until it matches).
2. The **Generate lesson audio** GitHub workflow (Actions → Run workflow, or a
   commit message containing `[generate-audio]`) makes natural and slow MP3s
   into `public/audio/a/` and adds them to the manifest as drafts. It needs the
   repository secrets `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`. Locally:
   `node scripts/generate-audio.mjs --dry-run` shows what would be made.
3. Someone listens. `node scripts/review-audio.mjs --list` shows drafts;
   `--by <name> --approve ref,ref` or `--reject ref --note "…"`. Only approved
   (`revisado`) clips are served. Fix a mispronounced line with SSML in
   `src/lib/audio/data/pronunciation-fixes.json`, then generate again.

The player (`src/components/audio/ListenControls.tsx`, and `PlayButton.tsx`
for single words) is reusable by decks and later lessons.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run dev` first applies any new migrations
to the local database in `.netlify/db` (or run `npm run db:migrate` with the
dev server stopped).

## Testing

| Command | What it checks |
|---|---|
| `npm test` | Unit tests (scheduling, racha, errors, content, pronunciation guides) and database tests that run the real server code against an in-memory Postgres with every migration applied |
| `npm run test:e2e` | Browser tests against the real dev server and a throwaway database, on a phone-sized and a desktop-sized screen |
| `npm run check:bundle` | After `npm run build`: no card content and no oversized script in the browser bundle |
| `npm run check:pronunciation` | Pronunciation guides follow the Mexican Spanish respelling rules |
| `npm run check` | All of the above plus the type check and build |

The same checks run on every pull request (`.github/workflows/ci.yml`).
`tests/fixtures/card-ids.json` freezes every card id that has shipped: a test
fails if one disappears, because saved progress is keyed by id. New cards
don't need adding there.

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
