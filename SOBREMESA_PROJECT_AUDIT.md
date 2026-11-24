# Sobremesa — Project Audit (Card 01)

**Date:** 24 November 2026
**Commit audited:** `69d6a51` (current `main`, after PR #3)
**Scope:** Read-only. No code, content, database or design was changed. This document is the only file added.
**Updated 24 November:** roadmap and decisions revised to Addie's product direction (section 12): Sobremesa is lesson-centred, not a flashcard app, and mastery needs evidence across activity types.
**Builds on:** the Card 00 audit of 23 November 2026 (commit `33bffbb`). Since then `main` grew from 84 cards in 7 decks to 6,697 cards in 294 decks and gained Firebase sign-in, so every finding below was re-checked against the current code.

## How this audit was done

- Read every source file outside the content files (routes, components, server, scheduling, migrations, config).
- Ran a script over all deck content to count decks, cards, levels, lessons, duplicates and pronunciation patterns.
- Ran `npm run typecheck` (passes, no errors) and `npm run build` (passes, with a chunk-size warning).
- Ran the app locally and loaded `/`, `/estudiar/saludos`, `/estudiar/gramatica-plurales` and `/progreso` in a headless browser at 375 px (phone) and 1280 px (desktop).
- Not done: the local database was not migrated (that step was blocked as a database change), so saving answers and the progress page could not be exercised end to end locally. The production site cannot be reached from the audit environment. Findings about those paths come from reading the code.

## Status key

| Label | Meaning |
|---|---|
| **Working** | Fully implemented and functional |
| **Partial** | Works, but incomplete against the project rules |
| **Visual-only** | Looks like a feature but does nothing behind it |
| **Placeholder** | Stub or hand-typed stand-in |
| **Missing** | Not present at all |
| **Unreliable** | Present but gives wrong or misleading results |

---

## 1. Existing architecture

| Layer | What exists |
|---|---|
| Framework | TanStack Start (React 19, file-based routing, server functions), Vite 8, TypeScript (strict typecheck passes) |
| Styling | Tailwind CSS 4 with a custom theme in `src/styles.css` |
| Hosting | Netlify (`comfy-taffy-91a5b3`), builds `vite build`, deploys on push to `main` |
| Database | Netlify Database (Postgres). Tables: `learners`, `card_progress`, `review_events`, `accounts`. Two append-only migrations |
| Identity | Random learner id in an httpOnly cookie, optionally linked to a Firebase account (Google or email + password) |
| Content | All curriculum is TypeScript data: `src/lib/decks.ts` (7 original decks) plus 11 `decks-upcoming-*.ts` files, about 3.5 MB of source |
| Scheduling | Six-box Leitner system in `src/lib/scheduling.ts` (10 min → 1 day → 3 days → 1 week → 16 days → 40 days) |

**Routes (3):** `/` home and deck library, `/estudiar/$deckSlug` study session, `/progreso` progress page.

**Components (8):** `SiteHeader`, `SiteFooter`, `AccountMenu` (sign-in dialog), `StudyShell`, `LessonPanel` (grammar rule panel), `ProgressBar`, `Pips` (unused leftover), `Azulejo` (tile pattern).

**Server:** `functions.ts` validates input and exposes 7 server functions; `progress.server.ts` holds all SQL; `auth.server.ts` verifies Firebase tokens with Google's public keys.

The architecture is clean and small. Content is already separated from interface code, which the project rules ask for. The main structural limit is that the whole curriculum is one flat list of decks with no model of objectives, prerequisites or skills (see section 4).

---

## 2. Feature-by-feature status (the 21 areas)

| # | Area | Status | What is there today |
|---|---|---|---|
| 1 | Project structure | **Working** | Tidy `src/routes`, `src/components`, `src/lib`, `src/server`. README is partly out of date (says "the seven decks"). A stray `dist/client/favicon.ico` is committed although `dist/` is ignored. |
| 2 | Frontend framework | **Working** | TanStack Start + React 19. Typecheck clean. |
| 3 | Backend and database | **Working** | Postgres with transactions for each answer and for account merges. No ORM; hand-written SQL, all parameterised. |
| 4 | Authentication and accounts | **Partial** | Firebase sign-in (Google, email/password, password reset) links to the learner id. Progress is adopted or merged on first sign-in. Missing: delete account, export data, a visible message if linking fails (the failure is silent). Footer still says "Progress saved to this browser". |
| 5 | Navigation | **Working** | Two links (Mazos, Progreso) plus account button. Simple, matches the rules. No route-level error pages (see Broken). |
| 6 | Design system | **Partial** | Consistent tokens (paper, ink, terracotta, azulejo, marigold, olive, plum, sea, clay), three fonts, tile-pattern motif, flip animation that respects reduced motion. No illustrations at all (0 images in the app), so the "cozy miniature-world storybook" direction is not yet present. Study screens use a near-black theme that is moodier than the warm palette described in Card 00. |
| 7 | Curriculum | **Partial** | Five levels (Primer paso → Profesional) and 294 decks. There is no CEFR mapping, no learning objectives, no prerequisites and no ordered path; any deck can be opened in any order. |
| 8 | Vocabulary | **Working (content) / Partial (quality)** | 6,697 cards: 2,600 nouns, 960 verbs, 468 adjectives, 1,253 full sentences, 721 phrases, plus idioms and sayings. Every card has a respelling, example sentence and translation. Card ids are unique. Only 28 near-duplicate cards, nearly all intentional (homographs, or the Spain-vs-Mexico contrast deck). |
| 9 | Grammar lessons | **Partial** | 9 grammar decks with a written rule panel and 144 drill cards, all in Primer paso (el/la, plurals, agreement, present -ar/-er/-ir, ser/estar, tener/ir, negation and questions, possessives and demonstratives). Tercer paso, Cuarto paso and Profesional have sentence decks that use the subjunctive, past tenses and conditionals, but no lesson explains them. |
| 10 | Lesson components | **Partial** | One study screen with two modes (self-graded flashcards, multiple choice) and the `LessonPanel`. No lesson flow (explain → guided practice → independent practice → check). |
| 11 | Exercises and assessment | **Partial** | Only two exercise types, both Spanish → English recognition. No English → Spanish production, no typing, no listening, no speaking, no sentence building, no placement test, no level checks. |
| 12 | AI tutor | **Missing** | No AI code or dependency. |
| 13 | Audio and pronunciation | **Missing (audio) / Unreliable (respellings)** | No audio anywhere. Each card has an English-style respelling, but 981 respellings write Spanish *v* as English *v* (e.g. *vivir → VEE-voh*, *por favor → por fah-VOR*). In Mexican Spanish *v* sounds like *b*. No alphabet, letter-sound, syllable or stress lessons exist. |
| 14 | Progress tracking | **Partial / Unreliable** | Per-card box, times seen and correct; per-day review log; 4-week activity grid; box spread; "trickiest" list. Problems: mastery is inflated (see section 5) and the activity grid ends on the server's UTC date, not the learner's. |
| 15 | Spaced repetition | **Partial / Unreliable** | Leitner boxes work and due cards lead each session. But "Run the same cards again" and the "extra pass" both promote cards again, so a card can reach *Dominado* in one sitting. |
| 16 | Journal | **Missing** | No journal, writing area or free-text storage. |
| 17 | Preferences and settings | **Missing** | No settings page. Session size is fixed at 12 cards; no way to pick session length, daily goal, formality (tú/usted), or audio speed. Only "Reset progress" exists. |
| 18 | Mobile responsiveness | **Working** | No horizontal scroll at 375 px on home or study screens; layouts collapse sensibly; long sentences resize to fit. |
| 19 | Accessibility | **Partial** | Good: visible focus ring, labelled buttons, keyboard shortcuts, `aria-pressed` filters, accessible progress bars, reduced-motion support, native `<dialog>` for sign-in. Gaps: page is `lang="en"` and Spanish text is never marked `lang="es"` (screen readers read Spanish with an English voice); the back of each flashcard is readable by screen readers before it is turned over; study pages have no `<h1>`; the activity grid has no text alternative; answer feedback is not announced. |
| 20 | Security and privacy | **Partial** | Good: httpOnly, SameSite cookies; tokens verified server-side; all SQL parameterised; inputs validated; no secrets in the repo (the Firebase web key is public by design). Gaps: unhandled errors show the raw failed SQL query to the visitor; no rate limiting on writes (anyone can create unlimited learner rows); no privacy notice; no account deletion or data export; email stored without a stated purpose. |
| 21 | Tests and deployment | **Partial** | Deployment works (push to `main` → Netlify). There are **no tests** of any kind, no CI checks, no lint step. Build passes. |

---

## 3. What works well today

1. **Studying a deck end to end.** Open any of 294 decks, study 12 cards as flashcards or multiple choice, keyboard or touch, see a summary.
2. **Spaced scheduling per card.** Overdue cards lead; new cards top the session up.
3. **Saved progress** in Postgres, per learner, with transactions.
4. **Cross-device accounts** via Firebase, including merging progress made while signed out.
5. **Deck library**: grouped by five levels, level filters, accent-insensitive search across titles and card text, one featured "up next" deck.
6. **A large, mostly Mexican content base** with notes on register, regional variation and false friends, including a Spain-vs-Mexico contrast deck and tú/usted twin decks.
7. **Beginner grammar rules** shown as a fold-away panel above drills.
8. **Responsive, consistent visual style** with reduced-motion support.

---

## 4. Incomplete features

| Feature | What is missing |
|---|---|
| Curriculum | CEFR tags, objectives, prerequisites, a guided path. "Up next" only picks the deck with most due cards or the next untouched deck. |
| Grammar | Lessons beyond Primer paso: past tenses (pretérito, imperfecto), future, conditional, subjunctive, commands, object pronouns, reflexives, por/para. |
| Exercises | Production (English → Spanish), typed answers, listening, speaking, sentence building, cloze. |
| Assessment | Placement, end-of-unit checks, any distinction between exposure, recognition, guided and independent production. |
| Accounts | Delete account, export data, visible link-failure message, accurate footer text. |
| Progress | Honest mastery, local-date activity grid, per-level progress that reflects skill rather than box count. |
| Sessions | Short and long session options; pause and resume mid-session (leaving a session loses its place; graded answers are kept). |
| Design | Illustrations; a warmer study screen closer to the Card 00 palette. |

## 5. Broken or unreliable

| Issue | Effect | Where |
|---|---|---|
| **Mastery inflation** | "Run the same cards again" and the extra pass call the same grading as a real review, so a card climbs boxes several times in one sitting and can show as *Dominado* within minutes. Undercuts the rule "do not assume completing an exercise means mastery". | `estudiar.$deckSlug.tsx` restart button; `progress.server.ts` extra pass + `recordReviewData` |
| **Recognition counts as mastery** | Multiple choice "correct" = "Got it" (+1 box). Picking from four English options is treated the same as recalling the word. Distractors are random cards from the deck, so many are easy to rule out. | `estudiar.$deckSlug.tsx` |
| **Streak resets to 0 after one missed day** | Shows "Study today to keep it". Conflicts with "never punish missed days" and "no guilt-based streak pressure". | `liveStreak()` in `progress.server.ts`; home and progress pages |
| **Raw database errors shown to visitors** | No error component on any route; a failed query shows "Something went wrong!" with the full SQL text (seen locally on `/progreso`). | all routes, `__root.tsx` |
| **Pronunciation respellings teach English v** | 981 cards. | content files |
| **Activity grid uses UTC "today"** | Evening learners in Mexico see today's reviews on tomorrow's square, or missing. | `getProgressData()` |
| **Silent account-link failure** | If linking the Firebase account to the learner fails, the person sees themselves as signed in but progress keeps saving to an anonymous browser learner. | `AccountMenu.tsx` |
| **Stale copy** | Footer still says "Progress saved to this browser" although accounts now exist; README layout still lists "the seven decks". | `SiteFooter.tsx`, `index.tsx`, `README.md` |

## 6. Missing features

AI tutor · audio (any) · alphabet, sounds, syllables and stress lessons · listening exercises · speaking practice · writing practice · journal · settings and preferences · placement test · reading passages · dialogues as a format (some sentences exist, no dialogue reader) · culture lessons · illustrations · tests and CI · privacy notice · account deletion.

---

## 7. Technical risks

1. **The whole curriculum ships to every visitor's browser.** All 6,697 cards are bundled into one 2.5 MB JavaScript file (767 KB gzipped), loaded on every page, including the home page on a phone. The build warns about it. This will grow with every content batch and slows first load on mobile data. Fix: load deck content per deck on the server and send only what the page needs.
2. **No tests.** Scheduling, streak, account merge and session queue logic have no automated checks, so changes to them cannot be verified safely.
3. **Card ids are the only link between content and progress.** Renaming an id silently orphans progress (rows for unknown ids are ignored, not migrated). This is documented in the README but not enforced. A test that freezes existing ids would protect it.
4. **Content in code.** 3.5 MB of TypeScript is hard to review in PRs and couples content edits to deploys. Acceptable for now; becomes a problem when curriculum metadata (objectives, prerequisites, audio) is added.
5. **No rate limiting.** Each anonymous answer can create a learner row; nothing stops scripted abuse filling the database.
6. **Error leakage** of SQL text (see section 5).
7. **Local development needs a manual migration step**; `/progreso` returns 500 until it is done. Easy to mistake for a real bug.
8. **Unused code:** `Pips.tsx`, `decksForLevel()`; harmless but adds noise.

## 8. Educational gaps (against Card 00)

| Card 00 requirement | Current state |
|---|---|
| Teach letters, sounds, syllables, stress first | **Missing.** Learners start on greetings with only English-style respellings. |
| Vocabulary foundation before sentence construction | **Inverted at the start.** Primer paso has 312 full-sentence cards but only 84 noun cards; most core nouns sit in Segundo paso. |
| Distinguish exposure, recognition, guided construction, independent production | **Missing.** Everything is one recognition step. |
| Native or high-quality audio | **Missing.** |
| Retrieval practice, spaced repetition | **Partial.** Self-graded recall exists; spacing exists but is inflated by re-runs. |
| Interleaving | **Missing.** Sessions are always one deck. |
| Comprehensible input, reading, listening | **Missing.** No passages or audio. |
| Corrective feedback that explains why | **Partial.** Grammar notes explain traps; multiple-choice feedback only shows right/wrong plus the example. |
| Demonstrated mastery | **Unreliable.** Box count only, inflatable, and based on a single activity type. |
| Full CEFR Pre-A1 → C2 | **Partial.** Five named levels, not mapped to CEFR; grammar only covers early A1. |
| Mexican Spanish default, label regional variation | **Mostly met.** Large Mexican content with regional notes. A few original cards still default to Spain: *billete* (Mexico: *boleto*), *almuerzo* glossed as "lunch" (contradicted by another card's correct note), *ascensor* (Mexico mostly *elevador*), a *bocadillo de queso manchego* example, a Cádiz example. |
| Speaking, writing, conversation | **Missing.** |
| Mexican culture | **Partial.** Notes and the "Speak like a local" decks; no culture lessons. |

## 9. Design inconsistencies (against the permanent rules)

- **No illustrations.** The rules call for fully coloured, detailed storybook scenes (cafés, streets, markets). The app uses type and a tile pattern only.
- **Study screens are near-black.** Warm and cozy is the stated direction; the study shell (`#17130f`) is the darkest surface in the app and the place learners spend most time.
- **Home page is long.** Hero, stat band, featured deck, filters, search, five level sections and a how-it-works block. With 294 decks it leans toward the "too many cards on one screen" warning, although the six-per-level preview helps.
- **Mixed language in the UI.** Labels switch between Spanish (*Racha*, *Dominadas*, *Sin ver*) and English without a pattern. Fine for immersion, but it should be a deliberate rule.
- Otherwise spacing, type and colour are consistent across all three screens.

## 10. Duplicate systems

- No duplicated code systems. One scheduler, one study screen, one progress store.
- **Content overlap is small:** 28 cards whose Spanish text repeats another card's, almost all intentional (*café* the drink vs. the colour, the Spain-vs-Mexico contrast deck). The tú/usted twin decks repeat sentences by design.
- **Two places describe a card's meaning for grammar:** grammar drill cards put the answer in `en` ("los libros — the books"), so in multiple choice the "translations" are answers. Works, but it is a second meaning of the same field.
- **Box count is used both for scheduling and as "mastery"**, which is the root of the honest-mastery problem.

---

## 11. Comparison with the permanent Sobremesa rules

| Rule | Verdict |
|---|---|
| 1. Protect the product vision (comprehensive platform) | **Not yet.** Today Sobremesa is a strong flashcard app, which is exactly what the product direction says it must not become (section 12). |
| 2. Follow the existing project | Met by recent work: ids kept, migrations append-only. |
| 3. One area at a time | Mostly met. PR #3 bundled content, five-level redesign and accounts together. |
| 4. Completeness (loading, empty, error states) | Loading and empty states exist on the study screen. **Error states are missing** on every route. |
| 5. Design (cozy, illustrated, uncluttered) | Partial: warm palette, no illustrations, long home page. |
| 6. Learning experience (one next step, pause/resume, no punishment) | Partial: one featured next step exists; streak punishes missed days; no session length choice. |
| 7. Educational quality (structured curriculum, assessed, reviewed) | **Largest gap.** No objectives, prerequisites or assessment. |
| 8. AI rules | Not applicable yet (no AI). Needs the curriculum model first. |
| 9. Technical rules | Mostly met. Fake-progress risk from mastery inflation; bundle size. |
| 10. Testing rules | **Not met.** No tests. |
| 11–12. Communication and feature discipline | Met in recent threads. |

---

## 12. Product direction (Addie, 24 November 2026)

After the first version of this audit, Addie set the direction that the roadmap below follows:

> Sobremesa must not become a flashcard-based learning app. Lessons, explanations, interactive activities, real-world language use and communication stay at the center. The goal is for someone to understand Spanish, recognise patterns, form their own thoughts and communicate independently, not to memorise a collection of words.

What this means for the existing app:

- **Today the whole product is decks.** The home page is a deck library, the only activity is a card session, and "mastery" is a card's box number. That is the opposite of the stated direction, so the main work ahead is not polishing decks but building the lesson experience around them.
- **The 6,697 cards are a valuable asset, not the product.** They become the vocabulary and sentence bank that lessons draw from and that spaced review brings back. Card ids are kept, so no saved progress is lost.
- **Vocabulary is taught inside lessons**, with illustrations, context, real examples, listening, pronunciation, reading, speaking and use, then reinforced by spaced review and independent recall.
- **Activity mix to build:** visual vocabulary lessons; step-by-step pronunciation and literacy; grammar that builds on earlier concepts; listening with natural Mexican Spanish; speaking and pronunciation practice; graded reading; writing the learner's own sentences; interactive conversations and realistic scenarios; short quizzes and knowledge checks; spaced review and independent recall; a personal journal.

### How mastery should work (evidence model)

Mastery is judged from **evidence gathered across activity types**, not from one flashcard box.

| Evidence type | Example activity | Counts toward mastery? |
|---|---|---|
| Introduced / exposed | Seen in a lesson, picture, dialogue | No (tracked as "met") |
| Recognised with options | Multiple choice, matching | No. Useful to introduce, check and practise, **never sufficient on its own** |
| Recalled without options | Type or say the meaning or the Spanish | Yes |
| Understood by ear | Listening activity | Yes |
| Recognised in reading | Graded reading passage | Yes |
| Used in a sentence | Sentence building, writing, journal | Yes |
| Applied in conversation | Scenario or tutor conversation | Yes |

Proposed rule (to tune once real activities exist): an item counts as mastered when it has **repeated successes spread over spaced reviews (not one sitting), from at least two of the "Yes" types, at least one of which is production** (recall, sentence use or conversation). Not every word needs every format. Grammar points and sounds use the same model with their own activity types. Spaced review keeps scheduling items, but its box number becomes "review strength", not mastery.

---

## 13. Recommended improvements, dependencies and order

The order follows the rule "do not move forward with an incomplete dependency". Each numbered step is one area, delivered as its own PR.

```
Phase 1  Honest progress · error states · gentle streak · a11y · copy fixes      (independent, small)
            │
Phase 2  Tests + CI ──► server-side content loading          Mexican content + respellings (any time)
            │
Phase 3  Curriculum model ──► Evidence-based mastery ──► Lesson player + guided path
            │                                                │
Phase 4     └──► Pronunciation & literacy + audio ──► Listening · Speaking
                 Production & writing ──► Grammar A2→B2 ──► Reading ──► Scenarios ──► Checks & placement
            │
Phase 5  Journal · Settings & privacy ──► AI tutor (needs curriculum + evidence + scenarios)
Design   Illustration style starts with the lesson player; full rollout continues alongside Phase 4
```

### Prioritised development roadmap

**Phase 1 — Stop the current app overstating learning, and make it safe** (small, no new features)
1. **Honest progress.** Re-runs and extra passes become practice that does not move cards up; multiple-choice answers never count toward mastery; until the evidence model exists, show "review strength" instead of "Dominado / mastered". *Depends on:* nothing.
2. **Error states.** Friendly error page on every route; never show SQL to visitors. *Depends on:* nothing.
3. **Pausing streak and session length.** Decided: the streak pauses instead of resetting (flexible, guilt-free); offer short, standard and long sessions. *Depends on:* nothing.
4. **Accessibility fixes.** `lang="es"` on Spanish text, hide the unturned card back from screen readers, `<h1>` on study pages, announce feedback, text for the activity grid. *Depends on:* nothing.
5. **Small accuracy fixes.** Footer copy, local-date activity grid, visible account-link error, README. *Depends on:* nothing.

**Phase 2 — Foundations**
6. **Tests and CI.** Scheduling, streak, queue, account merge; a test that freezes existing card ids; typecheck and build on every PR. *Depends on:* Phase 1.
7. **Server-side content loading.** Stop shipping all 6,697 cards to every browser; lessons will need to fetch only the items they use. *Depends on:* 6.
8. **Mexican content pass and respellings.** Fix the Spain-default cards (keep ids) and the 981 *v* respellings. *Depends on:* nothing; can run alongside.

**Phase 3 — The learning model (the core change)**
9. **Curriculum model.** Units → lessons → activities, each with CEFR level, objective, prerequisites and the vocabulary, grammar points and sounds it teaches. Existing decks are mapped in as the vocabulary and sentence bank. Data only, no new screens. *Depends on:* 6, 7.
10. **Evidence-based mastery.** Record evidence per item and activity type (section 12); new append-only tables; existing box data kept as review strength. *Depends on:* 9.
11. **Lesson player and guided path.** One lesson = short explanation → visual vocabulary in context → guided practice → quick knowledge check → apply it. The home page's one recommended next step becomes the next lesson, with due review folded in. Decks move out of the centre of the home page into a secondary review / vocabulary area where learners can still open any word deck. First generated storybook illustration style set here. *Depends on:* 9, 10.

**Phase 4 — Activity types** (each its own PR, in this order, each adding evidence types)
12. **Pronunciation and literacy unit, plus audio.** Letters, sounds, syllables, stress; high-quality Mexican Spanish audio on lesson items. Prerequisite for listening and speaking. *Depends on:* 11.
13. **Production and writing.** Typed recall with accent-tolerant checking, sentence building, writing short sentences of one's own. *Depends on:* 11.
14. **Listening activities.** *Depends on:* 12.
15. **Grammar lessons A2 → B2**, each building on earlier concepts, for the structures the existing sentence decks already use. *Depends on:* 11, 13.
16. **Graded reading.** Short passages that grow in difficulty and reuse known vocabulary. *Depends on:* 11.
17. **Speaking practice.** Listen, record and compare first; speech recognition later. *Depends on:* 12.
18. **Interactive conversations and scenarios.** Scripted, branching Mexican everyday situations (café, market, doctor, work call). *Depends on:* 13, 14.
19. **Knowledge checks and placement.** End-of-unit checks and an optional placement test. *Depends on:* 13–16.

**Phase 5 — Personal practice and AI**
20. **Journal.** Private writing practice with prompts tied to current lessons. *Depends on:* 13.
21. **Settings and privacy.** tú/usted preference, session length, audio speed, delete account, export data, privacy notice. *Depends on:* 3, 12.
22. **AI tutor.** Conversation partner and journal feedback, grounded in the curriculum model and the learner's evidence and repeated mistakes; never replaces the structured lessons. *Depends on:* 10, 18, 20.

**Visual identity** runs alongside: the illustration style starts with the lesson player (step 11), because visual vocabulary lessons need it, and extends to every new activity type.

## 14. Decisions for Addie

**Decided by Addie (24 November):**
1. **Streak pauses instead of resetting.** A flexible, guilt-free streak: missed days do not erase progress or read as failure. It encourages consistency without punishment. (Roadmap step 3.)
2. **Multiple choice never counts toward mastery.** It contributes to practice and familiarity only. Mastery needs stronger evidence (recall without options, correct use, understanding in context) **and repeated success over time with spaced review**, never a single correct answer. Learners must not be able to master an item within minutes. (Steps 1 and 10, section 12.)
3. **The study screen moves to the warm paper palette** (cream, beige, terracotta, brown, muted accents) so the whole app feels consistent. The dark study theme is retired. (Joins step 11 for lesson screens; can be done earlier as its own small step.)

4. **Word decks stay openable.** Once lessons exist, learners can still open word decks directly from a secondary review / vocabulary area, alongside lessons and spaced review. (Step 11.)
5. **Storybook illustrations will be generated.** A consistent generated style for the cozy storybook scenes, starting with the lesson player and visual vocabulary lessons. (Step 11 and Visual identity.)

Addie also asked that every issue in this audit be addressed, starting with critical bugs and performance, then the missing learning features (audio, journal, AI tutor) in a sensible dependency order without placeholders, with real automated tests and a `SOBREMESA_PROJECT_STATUS.md` kept up to date. That work runs separately from this document.

No decisions are open right now.

Nothing in the roadmap has been started.
