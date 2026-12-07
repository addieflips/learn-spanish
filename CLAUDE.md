# Sobremesa — project map

> **Status, 25 Nov 2026: this branch is a closed reference, not the product.**
> The owner approved Tarjeta 04.5 decision **FQ1** ("close PR #12 and keep the
> branch as reference for item 12"). This map describes the Tarjeta 03
> prototype, kept on branch `claude/pr12-lesson-prototype-reference` (moved
> there on 25 Nov so `claude/jolly-hypatia-6ze9v8` could carry Tarjeta 05). It is frozen at the
> 24 Nov state of `main` and does **not** include later `main` work (PR #11,
> #13, #14, #15). For the product's current direction, read `main`:
> `docs/README.md`, `docs/SOBREMESA_PRODUCT_FOUNDATION_BLUEPRINT.md` (Tarjeta
> 04.5) and `SOBREMESA_PROJECT_STATUS.md`. Its lessons, player and validator
> are draft material to evaluate when the lesson player (roadmap item 12) starts.

**Read this before every decision.** It records what has been decided, why,
how the app is built, and every route a learner can take. When a question
comes up:

1. Look here first (decision log, rules, open questions).
2. Then look in the code.
3. If neither answers it, **ask the owner**. Don't guess, and don't reopen a
   decision listed here unless the owner asks.

**After every decision, update this file** (decision log, and any section it
changes). The owner keeps a downloadable copy, so keep it readable for a
person too.

**This map does not override the project documents.** The governing hierarchy
is set by `docs/TARJETA_00.md` §13 (see `docs/README.md`):

1. Tarjeta 00, the permanent rules.
2. The Master Product Blueprint, plus Tarjeta 02 (requirements and architecture).
3. Specialised blueprints.
4. Implementation.

When this map or any brief disagrees with them, name the conflict and
recommend a solution **before** making the change (Tarjeta 00, "Do not resolve
major contradictions through silent assumptions").

---

## 1. What Sobremesa is (current direction)

A **Mexican Spanish learning platform built around lessons, guided practice,
educational games and real communication.** Direction set by the owner's
brief "Tarjeta 03" (2026-11-24). The full methodology is in
`docs/METODOLOGIA.md`.

**Hierarchy of the learning experience** (most important first):

1. **Lessons**: the core. They introduce and teach new content.
2. **Guided practice**: practice with decreasing support.
3. **Educational games**: reinforcement and application, each with a real
   learning goal.
4. **Communicative application**: use it in a new situation.
5. **Evaluation**: evidence of what the learner can do.
6. **Review**: consolidation that complements lessons.

**Permanent restrictions (never break these):**

- Sobremesa is **not** a flashcard app. Flashcards are an optional extra
  (`/tarjetas`), never the core, never the default review.
- Lessons are not sequences of cards.
- Spaced repetition does not drive the daily experience.
- Multiple choice is never the main practice and never counts as productive
  mastery.
- Every game has a stated learning objective (see `src/lib/lessons/activities.ts`).
- A high game score is not the same as mastery. Passing a lesson means
  passing its **final evaluation**.

## 2. Language and content rules

- **Mexican Spanish standard.** Use ustedes (never vosotros), carro,
  celular, computadora, departamento, platicar, mesero, refri, "¿Bueno?" on
  the phone, pesos.
- **No vulgar words.** For double meanings, say only that a word has one and
  give the safe alternative (agarrar/tomar instead of coger; blanquillos).
  Never explain the vulgar meaning.
- **Language of instruction:**
  - Pre-A1 to A2: explanations in English.
  - B1: English explanations; prompts and feedback may be simple Spanish.
  - B2, C1 and Profesional: all in Spanish, with English only in translations.
- **Objectives and can-do statements:** Spanish from A1 up ("Al terminar
  podrás…", "Puedo…"); English at Pre-A1.
- **Pronunciation respelling style:** hyphenated syllables with the stressed
  syllable in CAPITALS ("keh-REE-ah"). Spanish v is respelled as b
  ("fah-BOHR").
- **Accuracy:** every accent, ¿ and ¡ must be correct, and translations must
  be idiomatic.
- **Duplicates:** no duplicate cards across decks. The only exception is the
  deliberate Spain-vs-Mexico contrast deck (`local-ojo-espana-y-doble-sentido`).
- **No real organisations** in role-play content. The workplace lesson uses
  the made-up "Club Horizonte".

## 3. Decision log (questions asked and answers given)

Newest last. Keep adding to this.

| Date | Question / request | Decision |
|---|---|---|
| 2026-11-23 | Add every word from the uploaded PDFs | Done. Every entry not already a card became one (pronunciation, kind, article, note, example). Deck files are now the source of truth; edit them directly. |
| 2026-11-24 | Show all decks in the app; "make it as professional as possible" | All decks live, grouped into 5 levels (Primer, Segundo, Tercer, Cuarto paso, Profesional), with search, filters and progress bars. |
| 2026-11-24 | Sentence PDFs (Beginner, Intermediate, Advanced, Professional) | Added as pattern decks. Each note names the pattern; the example is a one-word variation. Sections under 8 sentences are paired with a neighbour. |
| 2026-11-24 | "_1" PDFs: "these are casual decks" | The register twins (casual tú / formal usted) became **separate decks** (`frases-*-de-tu`, `frases-*-de-usted`). Each card's example shows its counterpart. |
| 2026-11-24 | Speak Like a Local PDF (uploaded twice; identical files) | Added once, as 7 decks. Register labels: C means informal; R means "recognise, use with care". |
| 2026-11-24 | Beginner level has no grammar; 40 missing everyday words | 9 grammar decks with a "La regla" lesson panel; missing words added to their topic decks, not a catch-all deck. |
| 2026-11-24 | "Set up Firebase" | **Firebase Authentication only** (Google + email/password). Progress stays in the Netlify database. No Firestore, no Storage, so **no Security Rules are needed**. Project `sobremesa-61c71`. |
| 2026-11-24 | "Do we need rules?" | No (see above). |
| 2026-11-24 | Netlify deploy failed after adding Firebase | Netlify's secret scanner flags "AIza…" keys. The Firebase web key is public by design, so it is safe-listed in `netlify.toml` (`SECRETS_SCAN_SMART_DETECTION_OMIT_VALUES`). Scanning stays on for everything else. |
| 2026-11-24 | Open, watch and merge PR #3; close PR #2 | Done. PR #2 duplicated 94% of #3's cards. |
| 2026-11-24 | **Tarjeta 03: make Sobremesa lesson- and game-centred** | Implemented: 20 lessons, a lesson player with 14 step types, the learning path as home, `/repaso` mixed review, flashcards moved to `/tarjetas` as optional, evidence split by kind. |
| 2026-11-24 | Lesson spec contradiction on objective language | Objectives and canDo in simple Spanish from A1 (see section 2). |
| 2026-11-24 | Accent checking | A missing accent earns 75% credit; in a fix step whose error **is** the accent, it earns 0. |
| 2026-11-24 | "Build a map for Claude … make it downloadable" | This file. It is sent to the owner as a download, and must be kept updated. |
| 2026-11-24 | **Tarjeta 04** (full CEFR curriculum map, Pre-A1 to C2) | **On hold: don't start it.** The owner is still working on it. When it arrives, it is documentation only (two files: `SOBREMESA_MAPA_CURRICULAR.md` and `SOBREMESA_DEPENDENCIAS_CURRICULARES.md`), with no code, database or screen changes. |
| 2026-11-24 | "Merge once done" (Tarjeta 03 work) | PR #12 opened. **Held before merging:** merging `main` brought in Tarjeta 00, the Blueprint and Tarjeta 02, which conflict with parts of the work (see Open questions). Waiting for the owner's decision. |
| 2026-11-24 | Lesson pronunciation guides | Must follow `scripts/check-pronunciation.mjs` (b for v, no bare vowels, seseo, h for j). The check now also covers lesson vocabulary and speaking steps. |
| 2026-11-24 | Header on small phones | With three menu items, the wordmark is hidden below 460px. The logo icon stays and is labelled "Sobremesa, inicio". |
| 2026-11-25 | Tarjeta 03 methodology, Tarjeta 04 curriculum, Tarjeta 04.5 foundation blueprint (written in other sessions, merged to `main` as PRs #13, #14, #15) | Approved by the owner: Tarjeta 03 with M1, M2, M3, M6; Tarjeta 04 with CU1–CU5; Tarjeta 04.5 with FQ0–FQ11 and design direction FD1 (practice-first, not flashcards; the current look may change freely). PR #11 was also merged. |
| 2026-11-25 | What happens to PR #12 (supersedes "merge once done") | **FQ1 (a): close PR #12 without merging; keep this branch as reference for roadmap item 12** (lesson player + Pre-A1). It conflicted with 10 approved decisions. PR #12 closed; branch kept, not deleted. |
| 2026-11-25 | Tarjeta 05 (Pre-A1 and A1 master curriculum): "Unit 1 and 2 should be done but can you work on this and check" | Units 1–2 checked (5 fixes). Units 3–15, sections 6–16 and the 29-point quality check written: 169 lessons in 4 courses. Documentation only. PR #18, waiting for the owner's approval; Tarjeta 04 §2–3 stay in force until then. |
| 2026-11-25 | Where to put the Tarjeta 05 work | Owner chose: copy the prototype to `claude/pr12-lesson-prototype-reference`, reset `claude/jolly-hypatia-6ze9v8` to `main`, add the curriculum, open a PR. |
| 2026-11-25 | PR #18 deploy preview fails: `migration "20261124160000_mastery_evidence" has been modified after being applied` | Cause: the reused branch's preview database still records PR #12's `20261124160000_create_lesson_attempts`. Production is unaffected. **Owner chose option 1: leave the preview red and merge when approved.** Never "revert" `mastery_evidence` to fix a preview: it is applied in production. Lesson: never reuse a branch name whose previews ran migrations. |
| 2026-11-25 | Merge PR #18, then Tarjeta 06 (vocabulary system) | PR #18 merge attempted 7 times; GitHub's merge API kept failing (500/502/504), so the owner was asked to press Merge. Owner decisions: merging means **Tarjeta 05 approved with C05-1 to C05-17**; Tarjeta 06 scope **foundations now** (model, standard, mastery and review logic, checks; screens later with items 12/13/14/16); **R1, R7 (read) and R11 approved**; Tarjeta 06 on the new branch `claude/tarjeta-06-vocabulario` (fresh preview database). |
| 2026-11-25 | "Open the PR and start with the gaps, then start with 1 and work down" (items: 1 curriculum gaps, 2 Pre-A1/A1 definitions and examples, 3 Mexican Spanish pass, 4 rate limits and security headers, 5 audio groundwork) | Owner chose **one branch and PR per item** for 3–5; items 1–2 go into PR #19. Done so far: **item 1** in PR #19 (395 gaps resolved: 115 links, 75 skips, 119 new entries written by one agent and reviewed by another, all "revisado", none "aprobado"); **item 4** = PR #20 (`claude/item-4-seguridad`; DB rate limits in new table `rate_limits`, security headers, CSP enforced in production; R21 recorded as decided); **item 3** = PR #21 (`claude/item-8-espanol-mexicano`; 44 cards corrected, ids unchanged, new test `tests/unit/mexican-spanish.test.ts`; decisions MX1–MX7 and N5 wait for the owner); **item 5** = PR #22 (`claude/audio-plan`; `docs/SOBREMESA_BLUEPRINT_DE_AUDIO.md`, decisions AU1–AU6, recommendation Azure es-MX neural after a 50-sentence listening test, Bunny.net storage). **Item 2** in progress on PR #19 (`data/level-enrichment.ts`: drafts never reach the catalogue). Merging each PR = owner approval of its decisions. |
| 2026-11-25 | "Can you merge" (PRs #19–#22) | Merged in order #22 → #20 → #21 → #19, merging `main` into each head first. This approves: **R21** (rate limits), **MX1–MX7** and keeping the **N5** pronunciations, **AU1–AU6** (audio), Tarjeta 06 items 1 and the evidence-merge recommendation (§12.7). On #19, PR #21's 8 headword fixes would have renamed entry ids, so `ENTRY_ID_OVERRIDES` pins the old ids (entry ids are permanent, R11). Found a test flake: rate-limit windows are fixed clock windows, so tests crossing a boundary failed; tests now freeze `Date`. That exposed a second issue (pruning used the database clock): fixed in **PR #23**, waiting for the owner. Item 2 continues on the new branch `claude/item-2-definiciones` (never reuse #19's branch: its preview ran migrations). |
| 2026-11-25 | "Yes merge them" (PRs #23 and #24) | Merged both: **#23** (rate-limit pruning uses the request clock; fixes a random CI failure) and **#24** (item 2: 668 Pre-A1/A1 senses get a Spanish definition, two new examples and collocations; written by four agents, checked by two independent reviewers, all "revisado", none "aprobado"; word-in-example check now understands gender, plural, stem changes and irregular verbs). All five items of the 25 Nov list are now on `main`. **Open:** the Netlify deploy previews of #23 and #24 failed ~20 s in, before building (GitHub CI was green); likely the Netlify account's usage limit or preview-database setup. The owner should check the deploy log and that the production deploy of `main` succeeded. |
| 2026-12-04 | Tarjeta 06 §16 "Integración con el sistema existente" (new section) and **standing rule for templates** | §16 was already implemented on `main` by another session (3 Dec: compatibility report `docs/SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md`, steps A–F, final report in the standard §17). Checked 4 Dec: 683 tests pass; §16 G holds (no vocabulary code imports screens); the generated report is stale (C1 lessons now level 178 senses). **Standing rule from the owner:** for every template (tarjeta) the owner sends, first say what changes, adjustments or additions you would make to it; if the owner is not at the computer (no reply), implement them automatically. Also found: GitHub Actions jobs are not starting ("recent account payments have failed or your spending limit needs to be increased"); the owner must fix billing. |
| 2026-12-04 → 12-07 | §16 add-ons (the owner: "do your add-ons"); GitHub billing | Owner made the repository **public** (Actions free; billing block gone; secret scan of files and history found only the public Firebase key). Four add-ons, each its own PR, all merged by 7 Dec: **#114** figures refreshed (C1 178 senses); **#115** test that vocabulary code never reaches a screen (§16 G); **#116** `npm run check:integrity`, read-only check of the real database (`scripts/integrity.md`); **#117** Spanish definitions and two examples for the 663 A2–C1 senses (four writers, two independent reviewers, all "revisado", none "aprobado"; change-log entries; word-in-example check understands conjugated idioms and past stems). **Open:** add the "afirmar" sense of *sostener* (U65.L01); 21 common-error drafts await human review; the owner may run the integrity check on production. |

## 4. Open questions (ask; don't guess)

- **The "17 methods"** (Tarjeta 03 section 3). The list has not been shared.
  `docs/METODOLOGIA.md` has a placeholder table. Fill it when the owner sends
  the list.
- **Tarjeta 03 section 8 is cut off** after "Las actividades deben estar
  conectadas con una…". Ask for the rest.
- **Google sign-in** is untested on the live site; the build sandbox blocks
  Google's script. The owner should test it after deploy.
- **Deploy previews** (`deploy-preview-N--comfy-taffy-91a5b3.netlify.app`)
  aren't in Firebase's authorized domains, so Google sign-in fails there
  unless the owner adds them.
- **Audio** uses the browser's built-in Spanish voice. There are no recorded
  native audio files yet.
- **Open-writing feedback** is self-assessment against a checklist and model
  answers. There is no AI tutor yet.
- **Production database:** the `lesson_attempts` migration runs on the next
  deploy, and lesson saving is untested against it. Locally there's no
  database, so lesson saves show "No se pudo guardar" and `/progreso` errors
  (its activity query always hits the database; same on `main`).
- **Resolved 25 Nov by FQ1:** the 10 conflicts between this prototype and
  approved decisions (navigation Explore · Journal · Me, no `/repaso` screen,
  `/camino` and `/vocabulario` routes, no numeric grade, mastery by repeated
  spaced success, unapproved `lesson_attempts` table, browser speech instead of
  D1 audio, build order, D2 English interface, R13 ask before merging
  progress). The branch is closed as a reference instead of being changed.
- Tarjeta 04 is no longer on hold: it was approved and is on `main`. PR #11
  was merged, so the merge-order question is gone.

## 5. How the app is built

**Stack:** React 19, TanStack Start + Router (file-based routes, server
functions, SSR), Vite 8, Tailwind CSS 4, TypeScript strict. Hosted on Netlify
(project `comfy-taffy-91a5b3`; `main` deploys to production). Netlify Database
(Postgres) stores progress. Firebase Authentication handles sign-in.

```
CLAUDE.md                         This map
docs/METODOLOGIA.md               The learning methodology (Tarjeta 03), as implemented
content/lessons/                  Lesson sources and tooling
  LESSON_SPEC.md                    How to write a lesson (rules for writers/agents)
  curriculum.json                   Lesson briefs: slug, unit, level, kind, prerequisites
  json/<slug>.json                  Lesson source (edit these)
  validate.py                       Checks a lesson against the format and methodology
  build.py                          Regenerates src/lib/lessons/content/ from valid JSON
src/
  routes/                         Pages (see section 6)
  components/
    lesson/                         Lesson player and activities
      LessonPlayer.tsx                Intro, stage tracker, step flow, evidence summary
      Activities.tsx                  11 scored activities (games, practice, writing, speaking)
      Present.tsx                     Explain / vocab / dialogue views
      AudioButton.tsx                 Speaks Spanish (es-MX voice)
    AccountMenu.tsx                 Sign in / account menu (Firebase)
    SiteHeader.tsx, SiteFooter.tsx, ProgressBar.tsx, LessonPanel.tsx, Pips.tsx, Azulejo.tsx
  lib/
    lessons/
      types.ts                        Lesson format (source of truth for structure)
      activities.ts                   What each activity measures (game-design contract)
      curriculum.ts                   Units, path order, lookups
      check.ts                        Answer checking (case/punctuation/accent rules)
      content/                        GENERATED lesson files; don't edit, run build.py
    decks.ts                        Card types, the 7 original decks, LEVELS, merged DECKS
    decks-upcoming*.ts              All other card decks (source of truth; edit directly)
    scheduling.ts                   Spaced-repetition boxes for cards
    speech.ts                       Text-to-speech and speech recognition helpers
    firebase-config.ts              Public Firebase web config
    firebase-client.ts              Lazy Firebase Auth loader and error messages
  server/
    functions.ts                    All server functions (HTTP endpoints)
    progress.server.ts              Learner cookie, card progress, streak, accounts and merge
    lessons.server.ts               Lesson attempts, statuses, review-practice streak
    auth.server.ts                  Verifies Firebase ID tokens (jose, Google public keys)
netlify/database/migrations/      SQL migrations (never edit an applied one; add new)
netlify.toml                      Build, dev, secret-scan safe-list
```

**Database tables** (one migration per change; never edit applied ones):

| Table | Purpose |
|---|---|
| `learners` | One row per learner: id, streak, longest streak, last studied |
| `card_progress` | Flashcard box and due date per learner and card |
| `review_events` | Each flashcard answer (activity grid, accuracy) |
| `accounts` | Firebase uid → learner id |
| `lesson_attempts` | Each finished lesson: recognition, comprehension, production, communication and evaluation tallies |

**Identity:** an httpOnly cookie `sobremesa_learner` holds a random learner
id. Signing in links it to an account. Signing out clears the cookie, and the
account's progress returns on the next sign-in.

**Server functions** (`src/server/functions.ts`):

- Lessons: `getLearnHome`, `getLessonStatuses`, `recordLessonAttempt`, `recordPractice`.
- Cards: `getHome`, `getDeckSession`, `recordReview`, `getProgress`, `resetProgress`.
- Accounts: `signIn`, `signOut`.

**Lesson structure** (`types.ts`): a lesson has five sections in a fixed
order:

| Stage | Shown to the learner as | Allowed steps |
|---|---|---|
| `presentacion` | Aprende | explain, vocab, dialogue |
| `practica` | Practica | guided practice |
| `juego` | Juega | game steps only |
| `aplicacion` | Úsalo | a scenario and/or write |
| `evaluacion` | Demuéstralo | mostly production; at most one choose |

**Scoring:** every activity reports a score from 0 to 1 and a capacity.
- Capacities: reconocimiento, comprension, recuperacion, construccion,
  aplicacion, comunicacion.
- Grouping: recognition; comprehension; production (recuperación +
  construcción + aplicación); communication.
- A lesson **passes** when its evaluation stage averages 70% or more
  (`PASS_MARK` in `lessons.server.ts`; it must match `LessonPlayer.tsx`).

## 6. Routes (every page and where it leads)

| Route | Page | Leads to |
|---|---|---|
| `/` | **Learning path** (home). Hero with "Continuar/Empezar: next lesson", stats (lessons passed, streak, review), units by level with lesson status, "Cómo aprendes aquí" | `/lecciones/$slug`, `/repaso`, `/tarjetas` |
| `/lecciones/$lessonSlug` | **Lesson**: intro (objective, can-do, new concepts, connections, stages, prerequisite warning) → steps with stage tracker and Continuar bar → evidence summary (saves attempt) | next lesson, repeat, `/` |
| `/repaso` | **Review hub**: "Práctica mixta" (up to 10 production, listening and game steps from lessons already attempted, weakest first, interleaved) and "Tarjetas (opcional)" | a review round (in-page), `/tarjetas`, weak lessons |
| `/tarjetas` | **Optional flashcards**: 294 decks by level, search, filters | `/estudiar/$deckSlug`, `/repaso`, `/` |
| `/estudiar/$deckSlug` | Flashcard / multiple-choice study session (dark screen) | `/tarjetas` |
| `/progreso` | **Progress**: lessons passed, evidence by kind, lesson by lesson; then card statistics and reset | `/lecciones/$slug`, `/tarjetas` |
| Header | Aprender (`/`, also active on lessons), Repaso (also active on `/tarjetas` and `/estudiar`), Progreso, Sign in / account menu | |
| Footer | Hidden on `/lecciones` and `/estudiar` | |

**Learner journeys:**

- **First visit, signed out.** The home shows "Empezar: Las cinco vocales"
  (the first lesson). Nothing is saved until the first answer or lesson
  finish creates a learner cookie.
- **Next lesson.** The next lesson is the first one not passed whose
  prerequisites are passed; otherwise the first one not passed. Lessons are
  never locked. Missing prerequisites only show a warning on the intro.
- **Lesson outcomes.**
  - Evaluation ≥ 70%: "¡Lección superada!", with all can-do items ticked.
  - Below 70%: "Lección completada", with the score and a suggestion to
    repeat. Repeating reshuffles the activities.
  - If saving fails, a retry link appears. The lesson still counts locally.
- **Review.** Before any lesson is attempted, `/repaso` points back to the
  lessons. Afterwards, each round is seeded by the date and round number,
  and ends with a score and links to the weak lessons.
- **Sign-in.**
  - The first time, the account adopts this browser's progress.
  - On another device, that device's signed-out progress merges into the
    account: the newest card box wins, counts add up, the best streak is
    kept.
  - Signing in as user B while the browser holds user A's learner never
    merges A into B.
- **Reset** (on `/progreso`) clears progress but keeps the learner, so the
  account stays linked.

## 7. Before you make a decision: checklist

- [ ] Does it keep lessons as the core and flashcards optional? (Section 1)
- [ ] Is it already decided in the decision log? Follow it.
- [ ] Is it an open question? Ask the owner instead of guessing.
- [ ] Does new learning content follow `content/lessons/LESSON_SPEC.md` and pass `validate.py`?
- [ ] Does every new game state its objective, capacity and evidence in `activities.ts`?
- [ ] Is recognition still kept separate from production?
- [ ] Is it Mexican Spanish, non-vulgar and correctly accented?
- [ ] Any database change: a **new** migration, never an edit.
- [ ] Card ids, deck slugs and lesson slugs are stored in the database: never rename them.
- [ ] Works at 360px phone width with no horizontal scroll?
- [ ] `npx tsc --noEmit` and `npm run build` pass?
- [ ] Updated this map?

## 8. Working on it

```bash
npm install
npm run dev            # http://localhost:3000 (signed-out pages work without a database)
npx tsc --noEmit       # type check
npm run build          # production build
python3 -I content/lessons/validate.py content/lessons/json/<slug>.json
python3 -I content/lessons/build.py    # regenerate lesson content files
```

**Deploying:**

- `main` deploys to production on Netlify.
- Work on a branch and open a pull request. Netlify builds a deploy preview
  for it.
- Merge only when the owner asks.
- Migrations run automatically on deploy.
