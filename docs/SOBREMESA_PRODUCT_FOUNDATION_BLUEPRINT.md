# Sobremesa — Product Foundation and Learning Experience Blueprint (Tarjeta 04.5)

**Status:** **Approved by Addie, 25 November 2026**, as is, including all recommended answers to FQ0–FQ11 (section 14). Addie added a design direction on approval (FD1, below). The decisions it *quotes* from earlier documents keep their original sources.
**Date:** 25 November 2026
**Code reviewed:** `main` at `4aaaf9c` (after PR #14), plus the open, unmerged PR #12 for comparison.
**Type:** planning and specification only. No code, content, database, design or deploy was changed.

## How to read this document

This is the one place a future task can open to know what Sobremesa is, how learning works in it, how it is organised, what the current site is worth, and what gets built in which order. It does **not** replace the documents it consolidates: where it repeats them, the original wins; where it adds something new, it says so and asks for approval.

Every statement carries one of these labels:

| Label | Meaning |
|---|---|
| **[Approved]** | Decided by Addie, with the source (document section or decision id) |
| **[Verified]** | Checked in the code, the repository, or the live deploy during this task |
| **[Observation]** | Something noticed while reviewing; a fact about the documents or code, not a decision |
| **[Recommendation]** | Proposed here; not approved |
| **[Assumption]** | Taken as true without being able to check it |
| **[Open → FQn]** | Needs Addie's decision; listed in section 14 |

Decision ids used across the project: D1–D3 (Master Blueprint), PD1–PD4 and R1–R28 (Tarjeta 02), M1–M9 (Tarjeta 03), K1–K9 and CU1–CU5 (Tarjeta 04), C1–C6 (Tarjeta 00 reconciliation). This document adds **FQ1…** for its own open questions.

### Design direction added on approval (FD1)

> "don't be scared to change how it looks like right now as I don't want the main design to be flashcards but more of something then can practice with." (Addie, 25 Nov 2026)

**FD1 · Decided (Addie, 25 Nov 2026):** the current site's look and layout carry **no weight** when building the new experience. Future work may change them freely. The main design must be built around **practising** (lessons, activities, scenarios, reading, listening, writing), never around flashcards. Flashcard-first layouts (deck grid as home, card-flip as the main interaction, card-fan hero art, "one card at a time" copy) are **not retained**. Flip cards survive only as optional deck study inside *Vocabulario*. What stays protected is data, not looks: card ids, learners' saved progress and history (Tarjeta 00 §14). Applied in sections 10.2 and 11.3.

## Contents

0. [Project foundation summary (Phase 1)](#0-project-foundation-summary)
1. [Product definition](#1-product-definition)
2. [Target student and learning experience](#2-target-student-and-learning-experience)
3. [Educational philosophy](#3-educational-philosophy)
4. [Educational architecture](#4-educational-architecture)
5. [Proficiency and learning path structure](#5-proficiency-and-learning-path-structure)
6. [Lesson architecture](#6-lesson-architecture)
7. [Practice and activity framework](#7-practice-and-activity-framework)
8. [Review and mastery framework](#8-review-and-mastery-framework)
9. [Platform information architecture](#9-platform-information-architecture)
10. [Visual and interaction principles](#10-visual-and-interaction-principles)
11. [Existing website audit](#11-existing-website-audit)
12. [Technical reuse recommendations](#12-technical-reuse-recommendations)
13. [Development roadmap](#13-development-roadmap)
14. [Unresolved questions and decisions requiring approval](#14-unresolved-questions-and-decisions-requiring-approval)

---

## 0. Project foundation summary

*Phase 1 deliverable: what already exists, which source governs, and the established vision.*

### 0.1 Documents reviewed (Step 1.1)

All were read in full or by section for this task. "Latest version" means the version on `main` at `4aaaf9c`.

| Card | Document | Level (Tarjeta 00 §13) | Status | What it governs |
|---|---|---|---|---|
| Permanent rules | Project instructions: "Sobremesa — Permanent project rules" and the English "Card 00" | 1 (earlier form) | In force; not in the repo [Verified] | Vision, one area at a time, completeness, design rules, learner-experience rules, feature discipline |
| **Tarjeta 00** | `docs/TARJETA_00.md` (Spanish, authoritative) and `docs/TARJETA_00.en.md` | 1 | Merged, PR #6 [Verified] | Pre-A1 to C2, seven-stage progression, three educational systems, Mexican Spanish, prerequisites, receptive vs productive mastery, review, AI limits, visual identity, document hierarchy, priority rule |
| Tarjeta 00 reconciliation | `docs/TARJETA_00_RECONCILIATION.md` | 1 (companion) | Merged, PR #6; C4 decided by Addie [Verified] | How Tarjeta 00 fits the English rules and the first audit (C1–C6) |
| **Tarjeta 01** | `SOBREMESA_PROJECT_AUDIT.md` (English, Card 00 audit) | 4 | Merged, PR #4; all its decisions answered by Addie on 24 Nov [Verified] | State of the app on 24 Nov; Addie's product direction (§12) and decisions (§14) |
| **Tarjeta 01** | `SOBREMESA_AUDITORIA_DEL_PROYECTO.md` (Spanish) | 4 | Merged and approved, PR #7 [Verified] | Full audit with codes E1–E9, T1–T12, P0–P4 roadmap |
| Master Product Blueprint | `docs/MASTER_PRODUCT_BLUEPRINT.md` | 2 | Approved in full 24 Nov, PRs #8 and #9, with D1–D3 [Verified] | Whole product: vision, three systems, curriculum, path, lessons, activities, mastery, review, audio, reading/writing/journal, AI tutor, experience, data, build phases (§14) |
| **Tarjeta 02** | `docs/SOBREMESA_REQUISITOS_DEL_PRODUCTO.md` and `docs/SOBREMESA_DIAGRAMA_ARQUITECTURA.md` | 2 (how the blueprint is built) | Merged, PR #10; PD4 decided; PD3 and R1–R28 open until their build item [Verified] | Journeys, navigation and screens, system sheets S1–S19, data model, decisions needing approval |
| Phase 0 fixes | Code plus `SOBREMESA_PROJECT_STATUS.md` | 4 | Merged, PR #11 (25 Nov) [Verified] | Honest progress, pausing racha, friendly errors, per-page content, warm study screen, 43 unit + 16 browser tests, CI |
| Pronunciation guides | Content plus `scripts/check-pronunciation.mjs` | 4 | Merged, PR #5 [Verified] | 1,698 respellings fixed to Mexican rules |
| **Tarjeta 03** | `docs/SOBREMESA_METODOLOGIA_DE_APRENDIZAJE.md` | 3 | Approved 25 Nov, PR #13, with M1, M2, M3, M6; M4, M5, M7–M9 standing recommendations [Verified] | 12 principles, 11 teaching stages, 7 lesson profiles, 17 methods, progression by level, pitfalls, quality checklist |
| **Tarjeta 04** | `docs/SOBREMESA_MAPA_CURRICULAR.md` and `docs/SOBREMESA_DEPENDENCIAS_CURRICULARES.md` | 3 | Approved 25 Nov, PR #14, with CU1–CU5 [Verified] | Level → course → unit → lesson map Pre-A1 to C2 (17 courses, 100 units) plus professional track; grammar G00–G105, phonology F01–F42, pragmatics P01–P20; evaluation; specialist validation |
| Documentation index | `docs/README.md` | — | Merged [Verified] | Four-level hierarchy |
| *Not approved* | **PR #12** (open, unmerged, 24 Nov): a lesson player with 20 lessons, `/repaso`, `/tarjetas`, browser speech, a `lesson_attempts` migration, `CLAUDE.md` "project map" and `docs/METODOLOGIA.md` | — | On hold; its own `CLAUDE.md` lists 10 conflicts with approved decisions and waits for Addie [Verified] | Nothing until Addie decides (see 0.3, X2) |

Card numbering note [Observation]: Tarjeta 04.5 calls Tarjeta 04 "CEFR alignment and proficiency structure". In the repository Tarjeta 04 is the curriculum map and dependencies, which contains that alignment (map §1.2, §13). Same document, different name.

### 0.2 Source of truth (Step 1.2)

When two sources disagree, the order is Tarjeta 00 → Master Blueprint (with Tarjeta 02 as its "how") → Level 3 blueprints (Tarjetas 03, 04) → implementation. Addie's explicit decisions apply at the level of the document they were recorded in, and a later decision wins over an earlier one at the same level. [Approved: Tarjeta 00 §13, §17]

Tarjeta 04.5 asks for five categories. Each item below is listed once, in its category, with its source.

#### 1. Approved product requirements

| # | Requirement | Source |
|---|---|---|
| A-P1 | A complete Spanish platform from zero to independent communication, Pre-A1 to C2, Mexican Spanish by default | Tarjeta 00 §1; Blueprint §1.1 |
| A-P2 | Lessons are the centre, not cards. The existing cards become the vocabulary and sentence bank lessons draw from | Addie 24 Nov (audit §12); Blueprint P1 |
| A-P3 | Word decks stay openable from a secondary area (*Vocabulario*) | Addie 24 Nov (audit §14.4) |
| A-P4 | The app manages the learning: one recommended next step; the learner never manages a review queue or picks from hundreds of decks | Tarjeta 00 §9; Blueprint P2, §4.4 |
| A-P5 | Navigation is three tabs: **Explore** (Inicio, Tu camino, Vocabulario) · **Journal** · **Me** (Progreso, Ajustes). Review and the tutor are not destinations | PD4 (Addie 24 Nov); Tarjeta 02 §5 |
| A-P6 | Courses are named milestones inside a level with a course check; no new tab | CU1 (Addie 25 Nov) |
| A-P7 | Professional track runs alongside the main path from B1 and is proposed only when the learner states a work goal; its decks stay open in *Vocabulario* | Blueprint §3.5; CU4 |
| A-P8 | Interface in English for beginners with fixed Spanish words for core ideas (*Nuevo, Practicando, Lo entiendo, Lo uso, Vocabulario, Sobremesa*); optional Spanish interface from A2 | D2 |
| A-P9 | A short optional check lets someone who already reads Spanish skip Pre-A1; existing learners are never forced back through it | D3; Blueprint §4.5 |
| A-P10 | Streak pauses, never resets; shown as total study days | Addie 24 Nov (R8); "study days" form merged in PR #11 (see X7) |
| A-P11 | Pause and resume anywhere, on any device; session length short / standard / long | Tarjeta 00 §9; Blueprint §4.4, §4.7 |
| A-P12 | No notifications by default; no guilt wording; no growing backlog | Blueprint §8.5, §12.2 |
| A-P13 | Journal is private by default, exportable and deletable, never used to train models | Blueprint §10.3 |
| A-P14 | The AI tutor is built only after the curriculum, evidence model and scenarios (and the journal) exist; it never sets the path | Addie 24 Nov (C4); Blueprint §11, §14 |
| A-P15 | Build order is Blueprint §14 (Phases 0–4, items 1–31); audio is the first new capability after Phase 0 | Blueprint §14; Addie 24 Nov |
| A-P16 | Keep the current stack (TanStack Start, React, TypeScript, Tailwind, Netlify, Netlify Database, Firebase sign-in); card ids are permanent; database changes are additive only | Blueprint §13; Tarjeta 00 §14 |

#### 2. Approved educational requirements

| # | Requirement | Source |
|---|---|---|
| A-E1 | Pre-A1 is its own foundation stage (sounds, letters, syllables, reading and writing words, first words, social formulas), shown as "Foundations (before A1)", not a CEFR certification | Tarjeta 00 §3; Blueprint §3.2; map §1.2 |
| A-E2 | Three systems kept separate: what is taught (curriculum), how it is taught (lessons, activities), how learning is measured (evidence, mastery) | Tarjeta 00 §5; Blueprint §2 |
| A-E3 | Seven stages per concept: introduction, comprehension, recognition, guided practice, independent retrieval, contextual application, demonstrated mastery | Tarjeta 00 §2; Blueprint §4.2 |
| A-E4 | Requirement rule: expose anything level-appropriate; require recognition only of what was introduced; require production only of concepts at stage 4+ with prerequisites at stage 3+ | Blueprint §4.3 |
| A-E5 | Multiple choice, matching, picture choice, self-graded flashcards and anything answered with help never count toward any mastery | Addie 24 Nov; M9; Blueprint §5.3 |
| A-E6 | Mastery is judged separately for understanding (receptive) and producing (productive); it needs ≥3 independent successes on ≥3 days spanning ≥7 days, from ≥2 activity types, last attempt correct | Tarjeta 00 §8; Blueprint §7.3 |
| A-E7 | Completing a lesson or unit is never mastery; a finished unit shows *Practicando* | Tarjeta 00 §5; map §1.5 |
| A-E8 | When a learner struggles, look for the missing prerequisite first; never just repeat the question | Tarjeta 00 §7; Blueprint §4.6 |
| A-E9 | Review returns concepts through varied activities, readings and scenarios; it supports the curriculum and is never a flashcard queue | Tarjeta 00 §10; Blueprint §8 |
| A-E10 | Pre-A1 grammar is noticing plus one-line notes; grammar lessons start in A1 | M1 |
| A-E11 | The recommended path advances on evidence; nothing is ever locked | M2 |
| A-E12 | Open skill objectives (arguing, irony) are judged by CEFR-based rubrics; until rubrics exist they show "not yet assessed" | M3 |
| A-E13 | Speaking is shown as practice, without mastery, until checked speech is validated (Phase 3, item 27) | M6 |
| A-E14 | Level is shown per skill ("Reading B1 · Writing A2 · Speaking: practice") | CU3 |
| A-E15 | Pluperfect: recognised in B1, produced in B2 | CU2 |
| A-E16 | *Albur* and swearing: recognition only, in C1 | CU5 |
| A-E17 | Mexican Spanish default (central Mexican model); regional items labelled; other varieties for recognition from B1; valid regional Spanish never marked wrong | Tarjeta 00 §6; Blueprint §3.4 |
| A-E18 | Audio: native recordings for Pre-A1 sounds and minimal pairs; high-quality Mexican synthetic voices for the rest, produced ahead of time and checked by ear | D1; Blueprint §9.2 |
| A-E19 | Curriculum structure: Level → Course → Unit (2–4 can-do objectives, normally ending in a scenario and a short check) → Lesson (3–10 min, one profile) → objective → concepts | Blueprint §2.1; map §1.1; CU1 |
| A-E20 | Seven lesson profiles: sound and letter, words in a scene, grammar, comprehension, scenario, integrated review, check | Tarjeta 03 §2.2; map §1.4 |

#### 3. Approved visual and design preferences

| # | Preference | Source |
|---|---|---|
| A-V1 | Cozy, warm, inviting, sophisticated, colourful, detailed, approachable; inspired by miniature storybook worlds | Permanent rules §5; Tarjeta 00 §12 |
| A-V2 | Palette: cream, beige, terracotta, brown, sage, grey-blue (dusty blue), soft (muted) gold; soft hand-drawn outlines | Tarjeta 00 §12; Card 00 |
| A-V3 | Fully coloured, detailed miniature-world illustrations of cafés, bookshops, markets, Mexican streets and homes; every illustration has a teaching or contextual job | Tarjeta 00 §12; Blueprint §12.4 |
| A-V4 | Illustrations are AI-generated, in one consistent style; style guide set with the first lesson-player work | Addie 24 Nov (audit §14.5); Blueprint §12.4 |
| A-V5 | Warm paper palette everywhere; the dark study theme is retired | Addie 24 Nov; done in PR #11 |
| A-V6 | Avoid: childish, corporate, neon, excessive gradients, heavy animation, oversized buttons, cluttered dashboards, too many cards on one screen | Permanent rules §5; Tarjeta 00 §12 |
| A-V7 | "Diseños saturados" read as overloaded layouts, not as forbidding full colour | C3 (reconciliation) |
| A-V8 | Accessibility target WCAG 2.2 AA; `lang="es"` on Spanish; reduced motion respected | Blueprint §12.5 |

#### 4. Proposed recommendations not yet approved

| # | Item | Where | Note |
|---|---|---|---|
| N1 | PD3: mapping of Tarjeta 02's five learning states to the seven stages | Tarjeta 02 §13.1 | Standing recommendation, applied until Addie says otherwise |
| N2 | M4 (95% coverage with glosses, 98% for extensive reading), M5 (accents count when they are the objective), M7 (log interleaving), M8 (keep blueprint stage order) | Tarjeta 03 §11 | Standing recommendations |
| N3 | R1–R28 technical decisions (evidence tables, `lesson_progress`, journal tables, consents, voice provider, ask-before-merge on sign-in, etc.) | Tarjeta 02 §21 | Each is decided when its build item starts; R8 is already approved |
| N4 | Starting values: session lengths, struggle threshold (3 misses in 2 sessions), review cap, mastery rule numbers, reading coverage | Blueprint "Starting values to tune" | Approved as *starting values* only; tuned with data |
| N5 | Pronunciation-guide choices: *pijama*, *mexica*, *gmail*, case number 48217 | `SOBREMESA_PROJECT_STATUS.md` | Still listed as decisions for Addie |
| N6 | Everything in PR #12 (content, routes, scoring, browser speech) | PR #12 | Not approved; on hold |
| N7 | Everything this document marks [Recommendation] | Here | Not approved |

#### 5. Existing prototype functionality (useful or not)

Summarised here; evaluated in section 11. [Verified on `main` at `4aaaf9c`, from the audits, `SOBREMESA_PROJECT_STATUS.md` and the code]

- Deck library home page with search and filters; 6,697 cards in 294 decks across five deck levels (Primer, Segundo, Tercer, Cuarto paso, Profesional); nine grammar rule panels.
- Deck study screen (flip cards and multiple choice), warm palette, keyboard shortcuts.
- Six-box Leitner scheduler with honest rules from PR #11 (no promotion on re-runs, multiple choice capped at *Asentado*, top box *Arraigado* needs recall on 3 days).
- Progress page (`/progreso`) showing review strength, study days, weekly activity.
- Postgres (Netlify Database) progress tables; anonymous learner cookie; optional Firebase sign-in with progress merge.
- Friendly error screens; per-page content loading; 43 unit and 16 browser tests in CI; pronunciation check.
- Not on `main`: PR #12's lesson player and 20 lessons (open, on hold).

### 0.3 Conflicts and items needing clarification (Step 1.2)

None of these is resolved silently here. Each has a recommendation; the ones that need Addie are in section 14.

| # | Conflict | Sources | Recommendation |
|---|---|---|---|
| **X1** | Blueprint §12.1 still lists navigation as Home, Vocabulary, Progress, Journal + account menu | Blueprint §12.1 vs PD4 | Already decided by PD4 (later, same level). Treat §12.1 as superseded; this document uses PD4. Tarjeta 02 §24.1 already asked for the blueprint text to be updated. [Recommendation] Make that one-paragraph edit with this PR's approval → FQ2 |
| **X2** | PR #12 implements a lesson-first app that conflicts with approved decisions in 10 places (its own `CLAUDE.md` lists them: nav, a `/repaso` review screen, routes, numeric grades, single-score lesson pass, unapproved `lesson_attempts` table, browser speech instead of D1 audio, build order, Spanish stage labels, automatic progress merge). It also adds a second methodology doc (`docs/METODOLOGIA.md`) and a `CLAUDE.md` decision log outside the docs hierarchy | PR #12 vs PD4, Blueprint §5–§14, D1, D2, R1, R13 | Do not treat PR #12 as the product. Treat its lesson content and player as **material to evaluate** in section 11 (Investigate). Addie decides whether to close it, keep it as a reference branch, or salvage parts → FQ1 |
| **X3** | Tarjeta 04.5 says not to assume the prototype's structure, flashcards, navigation or design are kept; the Blueprint §1.5 says "keeps everything that works, including every card id and every learner's saved progress" | Tarjeta 04.5 vs Blueprint §1.5, Tarjeta 00 §14 | Not a real conflict. **Data is kept** (card ids, saved progress, history: Tarjeta 00 §14 protects them). **Structure and experience are not assumed**: each is judged in section 11 against the intended product. No change needed |
| **X4** | Tarjeta 04.5 Phase 5 names five states (Exposure, Practice, Developing, Demonstrated mastery, Retained mastery). Approved documents already have seven evidence stages, Tarjeta 02's five states (PD3, not approved) and four learner labels | Tarjeta 04.5 vs Blueprint §4.2, §7.5; PD3 | Map them onto the seven stages rather than create a fourth vocabulary (done in section 8) → FQ4 |
| **X5** | Tarjeta 04.5 Phase 6.3 lists "Achievements" under Me | Card vs Blueprint §1.3 (points are not success), permanent rules (no excessive gamification) | Achievements = can-do milestones earned by evidence (course and level checks), not badges or points (section 9) |
| **X6** | Tarjeta 04.5 Phase 3.1 lists nine terms (learning paths, proficiency levels, courses, units, lessons, activities, practice exercises, assessments, review activities) | Card vs Blueprint §2, map §1.1, Tarjeta 02 §7.2 | Reuse the approved hierarchy and define each card term against it; add no new layer (section 4) |
| **X7** | `SOBREMESA_PROJECT_STATUS.md` still lists PR #11's choices (*Arraigado*, racha = study days, multiple choice stops at *Asentado*) as "Decisions for Addie" and Tarjeta 02 as "Needs review", though both PRs are merged | Status file vs merge history | [Assumption] Merging means Addie accepted them (project memory says so). [Recommendation] Update the status file's labels when this PR is reviewed → FQ2 |
| **X8** | Tarjeta 04.5 Phase 9 proposes a 13-stage order that starts with product foundation and reaches "initial platform development" at stage 10; the approved Blueprint §14 is already under way (PR #11 delivered Phase 0 items 1–3 and 5 and Phase 1 items 6–7; Phase 0 item 4, rate limits and security headers, is still pending) | Card vs Blueprint §14 | Keep Blueprint §14 as the roadmap and map the card's stages onto it rather than restart (section 13) |
| **X9** | Tarjeta 00 §8 lets multiple choice give comprehension evidence; Addie decided it never counts | Tarjeta 00 §8 vs Addie 24 Nov | Already settled (C1, M9): Addie's stricter rule stands |
| **X10** | How many skills each unit must cover. Blueprint §3.3 and Tarjeta 02 §7.3 (validator): objectives in **all four** skills. Tarjeta 04 map §10.4: objectives in **at least three** | Blueprint §3.3, Tarjeta 02 §7.3 vs map §10.4 | The higher level wins (Tarjeta 00 §13): every unit touches all four skills, but a unit may have can-do *objectives* (with evidence) in three and a lighter practice activity in the fourth, usually speaking while M6 applies. That reading satisfies both texts. → FQ3 |

No conflict was found that would change an approved decision.

### 0.4 The established vision (Step 1.3)

*A summary of what the approved documents already say. Nothing here is new.*

**What Sobremesa is.** A complete, structured Spanish course for adults that takes a learner from no Spanish at all (including not knowing how Spanish sounds or is spelled) to understanding, thinking and communicating independently in Mexican Spanish, across Pre-A1 to C2. Its centre is short guided lessons organised by a real curriculum; practice, review, reading, listening, writing, conversation and a journal all serve that curriculum. [Approved: Tarjeta 00 §1; Blueprint §1.1, P1]

**Who it is for.** Adults with long working days and short, irregular study windows; people who find it hard to concentrate or get overwhelmed; people who miss days or weeks and need to come back without guilt; people who want real Mexican Spanish for family, partners, friends, travel, work or living in Mexico. [Approved: Blueprint §1.2; permanent rules §6]

**What problem it solves.** Common apps reward streaks, points and card-flipping, punish missed days, and cannot tell whether someone can actually use what they saw. Structured courses demand rigid schedules. Sobremesa gives a structured path with real evidence of learning, on the learner's own schedule. [Approved: Tarjeta 02 §2]

**What makes its learning different.**
1. A full curriculum with prerequisites, not word lists; nothing is required before it is taught.
2. Foundations first: sounds, letters and reading before sentence building.
3. Mastery from evidence, judged separately for understanding and producing, over spaced time; multiple choice and lesson completion never count.
4. Mexican Spanish by default, with variation labelled and never marked wrong.
5. The app manages the learning: one next step, review folded into lessons, help that looks for the missing prerequisite.
6. A cozy illustrated storybook world that gives language a context.
7. Later, an AI tutor that is grounded in the curriculum and the learner's real evidence.
[Approved: Tarjeta 02 §2; Blueprint §1.4]

**What the student should experience.** Calm, warm and clear. Open the app and see one thing to do. A short lesson that teaches before it tests, with pictures and real Mexican audio, practice that gradually removes support, and a quick honest wrap-up. Leave at any point and pick up where they stopped. Come back after weeks to a gentle refresh, not a pile of overdue reviews. See progress as things they can now do, understand and use. [Approved: Tarjeta 00 §9; Blueprint §4, §12.2]

**What Sobremesa must not become.** [Approved: Addie 24 Nov; Tarjeta 00 §9–§12; permanent rules §5, §12]
- A flashcard or deck app, or an endless vocabulary drill.
- An app driven by points, streak pressure, leaderboards or time-in-app.
- A place that marks lesson completion or multiple choice as mastery.
- A dashboard-heavy, cluttered, neon, childish or corporate interface.
- A tool that makes the learner manage their own curriculum or review queue.
- An AI chatbot that invents its own lessons or grammar.
- A collection of features added because other apps have them.

---

## 1. Product definition

*Phase 2, Step 2.1.*

### 1.1 Identity

**Sobremesa is a complete Spanish-learning platform, not a collection of decks.** It teaches Mexican Spanish from first sounds to independent, nuanced communication (Pre-A1 to C2) through a structured curriculum, short guided lessons, comprehension of real language, practice that moves from supported to independent, and use in realistic situations. [Approved: Tarjeta 00 §1; Blueprint §1.1, P1]

The learner should gradually become able to **understand** Spanish they hear and read, **construct** their own sentences from patterns they understand, and **use** Spanish on their own in real situations. Each of those is measured, separately, by evidence. [Approved: Tarjeta 00 §1, §8]

### 1.2 The product in one picture

```
                         ┌──────────── THE CURRICULUM (what is taught) ────────────┐
                         │ Levels Pre-A1…C2 → Courses → Units → Lessons → Concepts │
                         └───────────────────────────┬─────────────────────────────┘
                                                     │ sets the goals
  ┌──────────────────────── TEACHING (how it is taught) ─────────────────────────────┐
  │ Lessons: explain → examples → recognise → guided → independent → apply → wrap-up │
  │ Reading · Listening · Writing · Speaking practice · Scenarios · Journal          │
  └───────────────────────────────────┬──────────────────────────────────────────────┘
                                      │ every attempt writes evidence
  ┌──────────────────────── MEASUREMENT (how learning is measured) ──────────────────┐
  │ Evidence → 7 stages → receptive and productive mastery → retention → can-do      │
  └───────────────────────────────────┬──────────────────────────────────────────────┘
                                      │ read by
           Next-step chooser · Review engine · Progress (Me) · later the AI tutor
```
[Approved: Tarjeta 00 §5; Blueprint §2]

### 1.3 What each learning tool is for

Flashcards, quizzes and spaced repetition are **tools inside the product**, not its definition. [Approved: Addie 24 Nov; Blueprint P1]

| Tool | Its job in Sobremesa | What it is not |
|---|---|---|
| Lessons | The main way anything new is taught | A deck or a card sequence |
| Curriculum path (*Tu camino*) | The recommended order, based on prerequisites | A locked ladder (M2) |
| Activities (typing, dictation, reading, listening, scenarios…) | Practice and evidence | Variety for its own sake |
| Multiple choice, matching, picture choice | Introduce, check understanding, practise recognition | Evidence of mastery (never counts) |
| Spaced review | Bring learned concepts back, in varied forms, before they fade | A queue the learner manages, or a backlog |
| Word decks (*Vocabulario*) | Optional self-study of the vocabulary bank | The path, or proof of learning |
| Journal | Personal writing with the Spanish the learner knows | A productivity or note-taking app |
| Checks (unit, course, level) | Confirm can-do statements with independent evidence | Gates that lock content |
| AI tutor (later) | Conversation, explanation and feedback inside the curriculum | A source of curriculum or grammar rules |

### 1.4 Product principles

The Blueprint's eight principles (P1–P8) remain the test for every product decision; this document adds none. [Approved: Blueprint §1.4]

| # | Principle |
|---|---|
| P1 | Lessons are the centre, not cards |
| P2 | The app manages the learning |
| P3 | Foundations first |
| P4 | Evidence, not completion |
| P5 | Mexican by default, variation labelled |
| P6 | Calm, never punishing |
| P7 | Simple outside, complete inside |
| P8 | Every feature solves a learning problem |

### 1.5 Scope

| In scope (long term) | Out of scope |
|---|---|
| Pre-A1 to C2 main path; professional track from B1 (CU4) | Other target languages; teaching English |
| Four skills plus vocabulary, grammar, pronunciation, culture and pragmatics | Live human classes or marketplaces |
| Mexican Spanish production; other varieties for recognition from B1 | Production of *vosotros* or *vos* (Blueprint §3.4) |
| Journal; AI tutor; checked speech once validated | Social feeds, leaderboards, public profiles |
| Web app (phone and desktop) | Native mobile apps [Assumption: not requested anywhere; revisit only if Addie asks] |
| Optional gentle reminder set up by the learner | Default or guilt-based notifications |

---

## 2. Target student and learning experience

*Phase 2, Step 2.3.*

### 2.1 The student

[Approved: Blueprint §1.2; permanent rules §6]

- An adult, often English-speaking, studying in short, irregular windows (5–30 minutes).
- May find it hard to concentrate or be overwhelmed by too many choices.
- Misses days or weeks and needs to return without guilt.
- Wants real Mexican Spanish for family, a partner, friends, travel, work or living in Mexico.
- Starts anywhere from "I can't pronounce the alphabet" to "I read Spanish but can't speak it".

[Observation] Tarjeta 03 and Tarjeta 04 describe learner difficulties mainly for English speakers (map §17.2.5). Sobremesa's explanations at Pre-A1–A2 are written in English (D2), so the realistic first audience is English speakers. Other first languages are not excluded but not specifically supported.

### 2.2 The experience, step by step

Each step says what the student sees and does, and which approved source sets it. Screen names follow PD4. Nothing here is a screen design.

| # | Moment | What happens | Source |
|---|---|---|---|
| 1 | **Arriving for the first time** | A short welcome (at most three screens, skippable) says what Sobremesa is: lessons, real Mexican Spanish, no pressure. No account needed to start; signing in is offered, never required | Tarjeta 02 journey A |
| 2 | **Finding a starting point** | One question: "Starting from zero" or "I already read some Spanish". The second offers the short Pre-A1 skip check (D3); later a placement check can place higher (item 23). Skipped concepts are "assumed known", not mastered; if gaps show up later, the missing lesson is offered | D3; Blueprint §4.5 |
| 3 | **Minimal preferences** | Session length (short ≈5, standard ≈15, long ≈30 min) and, optionally, why they are learning (a work goal opens the professional track from B1, CU4). Everything else has sensible defaults and lives in Me → Ajustes | Tarjeta 02 journey A; CU4 |
| 4 | **Starting** | Lands on Explore → Inicio with one recommended first lesson, in under two minutes from arrival | Tarjeta 02 journey A |
| 5 | **Discovering courses** | Explore → *Tu camino* shows levels as "Foundations (before A1)", A1…C2, each with its named courses (e.g. A2.2 "Lo que pasó") and units with can-do goals. Any lesson can be opened; the recommended one is marked. Levels without content say "In preparation", never a fake link | Tarjeta 02 §6; CU1; M2 |
| 6 | **Beginning a lesson** | One tap on *Continue/Start*. The lesson is full screen without tabs: a one-line goal, then one activity at a time with "4 of 9" progress and a *Leave* button that saves | Blueprint §5; Tarjeta 02 §5.2 |
| 7 | **Learning inside the lesson** | Meet the language in an illustrated scene or dialogue with audio; a short explanation when needed; recognise; practise with support; answer without support; use it in a short reading, listening, scenario line or own sentence; a calm wrap-up (section 6) | Blueprint §5.2 |
| 8 | **Practising** | Practice is part of each lesson and of the unit's scenario; support (word bank, slowed audio, hints) is always available on request and recorded honestly as "with help" | Blueprint §5.3; Tarjeta 03 §2.4 |
| 9 | **Reviewing** | Mostly invisible: due concepts return in the next lesson's warm-up and inside readings and scenarios, in a different activity type each time. A short stand-alone review is the next step only when needed. Never "312 reviews due" | Blueprint §4.4, §8 |
| 10 | **Getting feedback** | Every wrong answer gets a short reason at the learner's level; accent slips and valid regional forms are accepted with a note (except where spelling or accents are the objective, M5) | Blueprint §5.4 |
| 11 | **Finishing a lesson** | A one-screen summary: what was learned, what will come back and roughly when. No score or percentage. Offers "Write about this" (journal) and the next step | Tarjeta 02 §6 |
| 12 | **Seeing progress** | Me → *Progreso*: can-do statements reached; words and structures understood (*Lo entiendo*) and usable (*Lo uso*); level per skill; total study days. Speaking shows "practice" until checked speech exists (M6) | Blueprint §7.5; CU3; M6 |
| 13 | **Exploring freely** | *Vocabulario* holds the word decks and search; earlier lessons can be replayed; nothing is locked | A-P3; M2 |
| 14 | **Pausing** | Leave at any activity; the position is saved on the server and resumes on any device | Blueprint §4.7 |
| 15 | **Returning after a break** | Inicio says "Continue: [lesson], activity 4 of 9". After 14+ days, a 2–3 minute gentle refresh of what was last learned comes first. The streak is paused, not lost; nothing says items were "forgotten" | Tarjeta 02 journey C; Blueprint §4.7, §8.5 |
| 16 | **Struggling** | After repeated misses on a concept, a 2–3 minute refresher on its weakest prerequisite, then a fresh activity; or a different explanation of the concept itself | Blueprint §4.6 |

The tone throughout is approachable, organised and encouraging: plain instructions, one main action per screen, nothing that reads as failure. [Approved: Tarjeta 00 §9; Blueprint §12.2]

### 2.3 Gaps in the approved experience

[Recommendation] Two points the approved documents leave thin, filled here without changing anything approved:

1. **"Why am I learning?" is optional and used only for the professional track and for example topics.** It never changes the curriculum order (Tarjeta 03 principle 10).
2. **"Today I have 5 minutes"** (Tarjeta 02 journey C) is offered on Inicio as a small secondary link, so a learner can shorten a single day without changing their setting.

---

## 3. Educational philosophy

*Phase 2, Step 2.2.*

These are the principles every future feature, lesson and screen is checked against. They come from Tarjeta 00 and Tarjeta 03's twelve principles; the right-hand column says what keeps each one from becoming a rigid restriction.

| # | Principle (Tarjeta 04.5 wording) | What it means in Sobremesa | Source | What it does *not* forbid |
|---|---|---|---|---|
| E1 | **Understanding before memorisation** | Concepts are explained and understood (stage 2) before they are drilled; examples show why the form works | Tarjeta 00 §2; Tarjeta 03 P2, P3 | Memorising useful fixed chunks early (*¿Me da…?*, *Me llamo…*) before their grammar is taught (M1, K8) |
| E2 | **Meaningful instruction before testing** | Nothing is checked before it is taught; checks happen days after teaching | Tarjeta 00 §7; map §13.3.5 | A quick comprehension question right after an explanation (that is teaching, not testing) |
| E3 | **Gradual progression to independent communication** | Seven stages; requirement rule (A-E4); support is removed by evidence, not by time | Tarjeta 00 §2; Blueprint §4.2–4.3; Tarjeta 03 §2.4 | Exposure to language above the learner's level, with support |
| E4 | **Repeated exposure in different contexts** | Concepts reappear in at least two later units and come back in a different activity, text or skill each time; topics spiral across levels | Tarjeta 03 P8; map §12.2 | Short, focused repetition inside one lesson |
| E5 | **Practical Spanish learners can use** | Every unit ends in a real Mexican situation; objectives are observable can-do statements | Tarjeta 03 P11; Blueprint §2.1 | Explicit grammar knowledge, which supports use |
| E6 | **Balanced four skills** | Every unit covers listening, reading, speaking and writing (speaking as practice until M6 is lifted) and its scenario integrates them; progress shown per skill; skills may move at different speeds (see X10) | Blueprint §3.3; Tarjeta 03 P12; map §10.4; CU3 | Units weighted toward one skill when the objective needs it |
| E7 | **Grammar taught clearly and usably** | Example-first or rule-first depending on the structure (Tarjeta 03 §2.3); explanations in plain English at early levels; practised with known vocabulary; always followed by practice | Tarjeta 03 §2.3, P3 | Grammatical terms, once explained |
| E8 | **Vocabulary through context and application** | Words are taught in illustrated scenes and dialogues, with sound, spelling, gender and use, then practised across activity types; early levels lead with words | Tarjeta 00 §2; Blueprint §6.1 | Optional deck study in *Vocabulario* |
| E9 | **Review reinforces, never replaces, instruction** | Review is scheduled by evidence, capped per session, folded into lessons | Tarjeta 00 §10; Blueprint §8 | A short stand-alone review when many items are due |
| E10 | **Progress from demonstrated understanding** | Mastery from independent, spaced, varied evidence; completion, time, multiple choice and self-grading never count | Tarjeta 00 §8; Blueprint §7 | Showing lessons completed and study days as plain information |
| E11 | **Consistency without punishment** | Streak pauses, never resets; gentle return after breaks; no guilt wording or default notifications | Addie 24 Nov; Blueprint §12.2 | A calm count of study days, an opt-in reminder |
| E12 | **Foundations first** (from Tarjeta 00, not in the card's list) | Sounds, letters, syllables and reading before sentence building | Tarjeta 00 §3 | The Pre-A1 skip check (D3) |
| E13 | **Errors are information** (Tarjeta 03 P7) | Every error gets a reason and an error tag that feeds review and struggle help | Tarjeta 03 P7 | Accepting minor slips with a note |
| E14 | **Adapt how, never what** (Tarjeta 03 P10) | Pace, examples and practice adapt; curriculum order and objectives do not | Tarjeta 00 §11; Tarjeta 03 P10 | Free exploration of any lesson (M2) |

**How these are used.** When a design question comes up, check it against E1–E14 and P1–P8. A principle is a direction, not a ban: if a useful teaching method seems to break one, name the tension and decide case by case (Tarjeta 00 §17: "use professional judgement to settle minor details"). [Approved: Tarjeta 00 §17] Tarjeta 03 §9.2 holds the detailed quality checklist for lessons and materials.

---

## 4. Educational architecture

*Phase 3, Steps 3.1 and 3.4. Architecture only; the curriculum itself is in Tarjeta 04.*

### 4.1 The hierarchy

The approved structure already exists (Blueprint §2.1, Tarjeta 02 §7.2, map §1.1, CU1). This section defines each term Tarjeta 04.5 asks about against it, and adds **no new layer**. [Approved structure; definitions below are a Recommendation where they go beyond the source]

```
Learning path ── the route a learner follows (main path; professional track)
 └─ Level ─────── Pre-A1 ("Foundations") · A1 · A2 · B1 · B2 · C1 · C2       ← what the learner can do
     └─ Course ─── named milestone inside a level, ends in a course check     ← CU1
         └─ Unit ── real-life theme + language goal, 2–4 can-do objectives,
            │        normally ends in a scenario and a short unit check
            └─ Lesson ── 3–10 minutes, one profile, one main objective
                 └─ Activity ── one interaction of a catalogue type
                      └─ Item ── one question or prompt inside an activity
 Concepts (sound, spelling pattern, word sense, phrase, grammar point, function, culture point)
   are what objectives, lessons and activities point at, and what evidence is recorded against.
```

| Term (Tarjeta 04.5) | Sobremesa term | Definition | System | Learner sees it as | Source |
|---|---|---|---|---|---|
| **Learning path** | Path (*camino*) | An ordered route through levels and courses. There are two: the **main path** and the **professional track** (from B1). The order inside a path comes from prerequisites | 1 Curriculum | *Tu camino* | Blueprint §4.1; CU4 |
| **Proficiency level** | Level | A band of ability with a public promise of what the learner can do in all four skills (Blueprint §3.1). Pre-A1 is Sobremesa's foundations stage, shown as "Foundations (before A1)" | 1 | Level heading; level per skill in Me | Blueprint §3.1; map §1.2; CU3 |
| **Course** | Course (*curso*) | A named stretch of a level with one communicative purpose ("Lo que pasó") and a course check. A grouping, not a tab, purchase or gate | 1 | Milestone in *Tu camino* | CU1; map §1.1 |
| **Unit** | Unit | A real-life theme joined to a language goal, with 2–4 can-do objectives; closes the full cycle exposure → instruction → practice → retrieval → application → communication | 1 | Section of *Tu camino* with its can-do goals | Blueprint §2.1; map §1.1, §1.5 |
| *(not in card)* | Objective | One observable can-do statement, with the skill(s) it targets and whether it needs receptive, productive or both kinds of mastery | 1 | "I can…" lines | Blueprint §2.1, §7.3 |
| *(not in card)* | Concept | The smallest teachable and trackable piece | 1 | Word or structure with its label (*Nuevo… Lo uso*) | Blueprint §2.1 |
| **Lesson** | Lesson | A short, resumable sequence of activities with one profile (section 6) and a main objective serving a unit objective | 2 Teaching | A lesson card in the path; full-screen player | Blueprint §5.1; map K2 |
| **Learning activity** | Activity | One interaction of a defined catalogue type (section 7); declares the concepts it targets and the evidence it produces | 2 → 3 | One screen in the lesson | Blueprint §5.3 |
| **Practice exercise** | Item | One prompt inside an activity (e.g. one gap in a gap-fill). [Recommendation] Use "item" in code and docs; learners never see the word | 2 | — | Tarjeta 02 §7.2 ("ejercicio = un ítem dentro de una actividad") |
| **Assessment** | Check (unit, course, level; Pre-A1 skip check; later placement) | A short set of *independent* activities across skills that adds evidence and confirms can-do objectives. Never locks content (M2) | 3 Measurement | "Check" at the end of a unit or course | Blueprint §7.6; map §13; M2 |
| **Review activity** | Review | Any catalogue activity the review engine schedules for a due concept: in a lesson warm-up, inside a reading or scenario, or (when needed) a short stand-alone review | 2, scheduled by 3 | Part of a lesson; occasionally "A short review" as the next step | Blueprint §8.4 |

**Relationships in one paragraph.** A path orders levels; a level groups courses; a course groups units; a unit declares objectives and owns the lessons that teach them; a lesson is made of activities; each activity points at concepts and writes evidence; evidence moves each concept through the seven stages; concept mastery plus checks decide which objectives are met; met objectives show what a learner can do at each level, per skill. Review and the next-step chooser read this whole chain. [Approved: Blueprint §2; map §14.1]

**Why nothing else is added.** Tarjeta 02 rejected an extra "stage or module" layer; Tarjeta 04 added "course" only because several levels exceed 15 units (CU1). Adding "module", "lesson group" or "skill track" would add navigation without educational benefit. [Approved: Tarjeta 02 §7.2; CU1]

**Words learners see vs words developers use.** Learners see: level, course, unit, lesson, check, *Tu camino*, *Vocabulario*. Developers also use: objective, concept, activity, item, profile, evidence, stage. [Recommendation]

### 4.2 Where each component lives

| Component | Kept as | Source |
|---|---|---|
| Curriculum (levels → concepts, prerequisites, roles per unit) | Versioned data in the repository, separate from interface code, validated in CI | Tarjeta 02 §7.4; Blueprint §13.2 |
| Teaching content (lessons, activities, explanations, examples, audio and illustration links) | Data, loaded per lesson from the server | Blueprint §13.2 |
| Evidence and learner state | Postgres; evidence append-only; state derivable from evidence | Blueprint §13.3; R1 (open) |
| Concept ids | Permanent; existing card ids become word-sense and phrase concept ids | Blueprint §2.1; R11 (open, confirms Blueprint) |

### 4.3 The four skills and what supports them

*Step 3.4.* Skills are developed **inside** every unit, not in separate courses. [Approved: Blueprint §3.3; Tarjeta 03 P4, P12] The detailed per-level progression is in map §10.4; methods in Tarjeta 03 §3.10–3.13.

| Skill | How Sobremesa develops it | Progression (summary) | Evidence | Source |
|---|---|---|---|---|
| **Listening** | Every lesson item has Mexican audio; dialogues and listening passages use known vocabulary; "listen before read" for the same text at A1–A2; support goes slow → normal → natural speed, transcript visible → on request → none | Sounds and minimal pairs (Pre-A1) → slow dialogues (A1) → normal speed (A2) → natural speech, several speakers (B1) → media and other accents (B2+) | Listening passage with open questions; dictation (receptive) | Blueprint §9.4; map §10.4; D1 |
| **Speaking** | Repeat after audio; read aloud; scenario turns; listen–record–compare (step 1). Checked speech only after it is validated on Mexican and learner speech (step 2). Writing supports speaking meanwhile but never replaces it in progress | Sounds and greetings → short answers → telling the weekend → narrating and advising → arguing → nuance | **Practice only** until item 27 (M6) | Blueprint §9.5; M6 |
| **Reading** | Decoding words (Pre-A1); graded texts at ~95% known words with tap-glosses (help is recorded); later an optional extensive-reading library at 98% | Labels and signs → 50–150-word texts → 200–400 → 400–800 → authentic texts → literature | Graded reading with open questions | Blueprint §10.1; M4 |
| **Writing** | Copy and spell (Pre-A1) → type from picture/prompt → sentence tiles, then without → own sentence with a target item → messages → paragraphs and registers; journal throughout | Words → 20–80-word messages → paragraph → several paragraphs → formal and argumentative → essay | Type the Spanish; own sentence; scenario turn (written); journal entry | Blueprint §10.2; map §10.4 |

**What supports the four skills**

| Support | How it is integrated | Source |
|---|---|---|
| **Vocabulary** | Taught by word sense, in scenes, with sound, spelling, gender, collocations, register and region; tracked on an 8-level depth scale; reappears in later units; the 6,697-card bank feeds it | Blueprint §6.1; map §10.1 |
| **Grammar** | Grammar points G00–G105 with prerequisites; example-first or rule-first by structure; practised with known vocabulary; lessons from A1 (Pre-A1 noticing only, M1) | Blueprint §6.2; map §10.2; M1 |
| **Pronunciation and literacy** | Pre-A1 units 1–7 teach the sound system and spelling; later lessons add a short pronunciation point when a new pattern appears; respellings shown on request after Pre-A1 | Blueprint §9.3; map §10.3 (F01–F42) |
| **Culture and pragmatics** | Culture points and pragmatic functions (P01–P20: greetings, *usted*, softening, *ahorita*, humour, irony) are concepts inside units, never a separate track | Blueprint §3.3; map §10.5 |
| **Mexican Spanish and variation** | Every non-neutral item carries region and register; other varieties for recognition from B1 | Blueprint §3.4; map §10.6 |

---

## 5. Proficiency and learning path structure

*Phase 3, Steps 3.2 and 3.3.*

### 5.1 The paths and other learning content

| Content | What it is | Sequential or free? | Where it lives | Source |
|---|---|---|---|---|
| **Main path** | Pre-A1 → C2, 17 courses and 100 units, ordered by prerequisites | **Recommended sequence**: the next-step chooser follows it and advances on evidence (M2). Any lesson can still be opened | Explore → *Tu camino* | Blueprint §4.1; map; M2 |
| **Beginner path** | The start of the main path: Foundations (PA.1, 9 units) then A1.1, A1.2. Opens for new learners only when Pre-A1 content is complete; skippable by check | Sequential recommended; foundations strongly recommended for true beginners | *Tu camino* | Blueprint §14 item 12; D3 |
| **Professional track** | PR.1 "Atención por teléfono y correo" (opens after B1.2), PR.2 "Cuentas, pedidos y reuniones" (after B2.1); 10 units | Proposed by the chooser only if a work goal is set; runs alongside the main path, not after it | *Tu camino* (when goal set); decks always in *Vocabulario* | Blueprint §3.5; CU4; map §9 |
| **Courses for a specific skill** (e.g. "listening only") | [Recommendation] **None.** Skills are developed inside every unit (section 4.3) and shown per skill in Me. A separate skill course would duplicate the path and split evidence. The only subject course is the professional track. Reconsider only if data shows learners need targeted practice in one skill, and then as a filter on existing lessons | — | — | Blueprint §3.3; Tarjeta 03 P4 |
| **Supplemental vocabulary** | The deck bank (294 decks), search, review strength | Free | Explore → *Vocabulario* | A-P3 |
| **Supplemental grammar practice** | [Recommendation] Not a separate area. Grammar points are reachable from the unit that teaches them and come back through review. A "grammar reference" (one page per grammar point, read-only) can live inside *Vocabulario* later if learners need it → FQ5 | Free | — | Tarjeta 00 §10; feature discipline |
| **Real-world and situational learning** | Every unit's scenario (fonda, market, doctor, landlord, phone call); conversations and later the tutor | Inside the path; replayable | Units in *Tu camino* | Blueprint §5.3; map §1.5 |
| **Optional enrichment** | [Recommendation] Later and only when content exists: extensive-reading library at 98% coverage (M4); regional varieties for recognition (item 30); cultural readings tied to units | Free | *Vocabulario* or a reading shelf inside *Tu camino*; no new tab (PD4) | M4; Blueprint §14 item 30 |

**Sequential vs free, as a rule.** The **chooser** is sequential (it follows prerequisites and evidence). The **learner** is free (they can open any lesson, deck or earlier unit). Requirements inside activities still follow the requirement rule, so opening an advanced lesson exposes the learner to language with support but never asks them to produce what they have not been taught. [Approved: M2; Blueprint §4.1, §4.3]

[Observation] "Topics" (Tarjeta 04.5 Step 6.1) already exist as unit themes and spiral topics (food, city, work, health: map §1.5). Browsing by topic is a filter over units and decks, not a new path. [Recommendation]

### 5.2 Proficiency alignment

Labels come from **learning outcomes, language complexity and demonstrated skills**, never from how hard a course title or its vocabulary looks. [Approved: map §0.1 ("los descriptores del MCER no se copian…"), §13; Tarjeta 04.5 Step 3.3]

| Level | Courses (map) | Can-do promise (Blueprint §3.1) | Grammar centre (Blueprint §6.2) | How it is confirmed |
|---|---|---|---|---|
| **Pre-A1 — Foundations** | PA.1 "Primeros sonidos, primeras palabras" (9 units) | Read aloud and write any simple word; hear and say every sound; recognise familiar words with pictures; greet, thank, say goodbye | None formally (M1) | Dictation, spelling, picture-word tasks; skip check PA.1.9.6 |
| **A1 — Survival** | A1.1 "Mucho gusto"; A1.2 "En la ciudad" (17 units) | Introduce yourself; simple questions about people, places, food, time, numbers; order, buy, ask the way | Gender/number, articles, *ser/estar/tener/ir*, present tense, *ir a*, *gustar* | Unit and course checks; level check |
| **A2 — Everyday life** | A2.1 "Mi rutina y mi gente"; A2.2 "Lo que pasó"; A2.3 "Resolver la vida diaria" (16) | Routines, family, past weekends, plans; shops, transport, appointments, calls; short messages | Reflexives, object pronouns, preterite, imperfect intro, commands | Same |
| **B1 — Independent** | B1.1 "Contar historias"; B1.2 "Planes, opiniones y razones"; B1.3 "Deseos, consejos y emociones" (16) | Unprepared conversation on familiar topics; tell a story in the past; explain plans, opinions, reasons | Preterite vs imperfect, perfect, future/conditional, present subjunctive; pluperfect for recognition (CU2) | Checks plus rubrics for open objectives (M3) |
| **B2 — Confident** | B2.1 "Argumentar y convencer"; B2.2 "Lo que habría pasado"; B2.3 "Medios, trabajo y sociedad" (17) | Natural-speed speech and TV; argue; complaints and negotiation; articles; clear emails | Imperfect subjunctive, *si* clauses, perfect tenses, passive *se*, reported speech | Checks plus rubrics |
| **C1 — Fluent** | C1.1 "Matiz y precisión"; C1.2 "Lo implícito"; C1.3 "Textos y discursos" (15) | Flexible use for social, academic, professional purposes; implicit meaning, humour, register; long texts | Full subjunctive, register, discourse markers | Rubrics |
| **C2 — Mastery** | C2.1 "Estilo y registro"; C2.2 "Variación y cultura profunda" (10) | Understand virtually everything; precise, stylistic, figurative expression; recognise variation | Stylistic and regional variation | Rubrics |

[Approved: Blueprint §3.1, §6.2; map §1.1; CU1–CU3; M3] C2 is in the long-term scope (Tarjeta 00 §1) and planned for Phase 4. [Approved: Blueprint §14]

**Alignment rules**

1. **A level is reached per skill, by evidence.** The learner's displayed level in each skill changes only when that level's objectives for that skill have the evidence they declare, or after a level check. "Reading B1 · Writing A2 · Speaking: practice" is a normal profile. [Approved: M2, CU3]
2. **Finishing lessons does not change the level.** [Approved: A-E7]
3. **The professional track has no CEFR level of its own.** Its courses *require* B1.2 or B2.1 outcomes and use B1–B2 language for work tasks; completing it does not raise the learner's level. Its decks' old "Profesional" label is a topic, not a level. [Approved: Blueprint §3.5; map §9, K9]
4. **Old deck labels are not CEFR levels.** Primer paso ≈ A1, Segundo ≈ A1–A2, Tercero ≈ A2–B1, Cuarto ≈ B1–B2 (some C1) are approximate, and every card is assigned to a unit and concept item by item in item 10. [Approved: Blueprint §3.5; map §17.2.2]
5. **Pre-A1 is not certified.** Completing Foundations means "can read, write and say simple Spanish words and greet", not "has CEFR Pre-A1". [Approved: map §1.2]
6. **CEFR descriptors are used for intention, not copied**, and level promises are verified by a specialist before publishing. [Approved: map §0.1, §15.1, §17.2.3]

[Observation] Specialist validation of level assignments (map §15.1: "Asignación de puntos gramaticales a niveles", priority high, before item 10) is approved as a requirement but not yet arranged. It is a dependency in section 13.

---

## 6. Lesson architecture

*Phase 4. Defines what a lesson is and how it is shaped. The lesson-architecture Level 3 blueprint (written before item 12) turns this into exact screens and data.*

### 6.1 What a lesson is

A lesson is **3–10 minutes**, serves **one main objective** (sometimes up to three), belongs to one unit, uses **one profile**, introduces new language through **one route only** (new sound, or new words, or new grammar: never two at once), and can be **paused after any activity**. A standard session is one or two lessons; a long session chains more; a short session may be one lesson or a short review. [Approved: Blueprint §5.1; Tarjeta 03 §5.2, §9.2; map §1.5 rule 1]

### 6.2 Standard lesson structure

Tarjeta 04.5's nine components map onto the Blueprint's approved steps 0–7. One card component, "Learning check", is split because the approved documents separate an in-lesson understanding check (teaching) from mastery assessment (days later).

| Card component | Blueprint step (§5.2) | What happens | Required? | Evidence stage |
|---|---|---|---|---|
| *(warm-up, not in card)* | 0. Warm-up | 2–4 due items related to today's topic, in varied activity types | **Required when items are due**; skipped when nothing is due or in the first lessons of Pre-A1 | 5–6 (spaced) |
| 1. Introduction | 1. Introduce | One line: "Today you'll learn to…" (the can-do goal), then the language in context: illustrated scene, short dialogue with audio | **Required** (the goal line always; the scene can be a sound demo in Pre-A1) | 1 |
| 2. Explanation | 1. Introduce | Short explanation, example-first or rule-first by structure (Tarjeta 03 §2.3), in English at early levels (D2) | **Adapted**: required for grammar and sound lessons; one-line notes only in word lessons; brief reminder only in scenarios | 1 |
| 3. Examples | 1. Introduce | Natural Mexican examples with audio, showing the contrast that matters | **Required** for any new concept | 1 |
| 4. Recognition | 2. Understand + 3. Recognise | A quick comprehension question, then noticing and picking out the new items (matching, picture choice, listen and choose) | **Required** in teaching lessons; skipped in checks and scenarios | 2–3 |
| 5. Guided practice | 4. Guided practice | Use with support: word bank, tiles, model, repeat after audio; support removed as evidence comes in (Tarjeta 03 §2.4) | **Required** before any independent activity on a new concept | 4 |
| 6. Independent practice | 5. Independent | Type or say it, answer without options, short translation when useful | **Required**: at least one stage 5 or 6 activity in every lesson with new content (Pre-A1 exposure lessons excepted, justified) | 5 |
| 7. Real-world application | 6. Apply | Short reading or listening, a scenario line, write your own sentence | **Required at unit level** (every unit has a real situation); in most lessons as one short activity | 6 |
| 8a. Learning check (understanding) | 2. Understand | "Did the explanation land?": a quick question right after it | **Required** after any explanation | 2 |
| 8b. Learning check (mastery) | — (unit, course, level checks) | Independent activities **days later** | Not in the same lesson; unit check closes each unit | 6–7 |
| 9. Review recommendation | 7. Wrap-up | One screen: what was learned; what comes back and roughly when; "Write about this" | **Required** (no score, no percentage) | — |

[Approved: Blueprint §5.2; Tarjeta 03 §2.1, §2.5, §9.1 C7; map §13.3 rule 5] The split of component 8 is a clarification of approved text, not a change. [Recommendation]

**Rules that apply to every lesson** [Approved: Tarjeta 03 §2.3, §9.2; Blueprint §5.4]
- Never an explanation without practice, never practice that needs a rule not yet explained.
- Help is always available on request and recorded as help (stage 4).
- Multiple choice is used to introduce or check, never as the only practice of a concept.
- At least two skills inside the lesson; all four across the unit (X10).
- Feedback with a short reason on every miss; deferred and limited correction in scenarios.

### 6.3 Lesson types

Not every lesson follows the same format. The approved documents define **seven lesson profiles** (Tarjeta 03 §2.2; map §1.4). Tarjeta 04.5 lists ten lesson types; each maps onto a profile or a unit-level pattern, so **no new profile is needed**. [Recommendation, based on approved profiles]

| Card lesson type | Sobremesa profile | Typical shape | Skips | Source |
|---|---|---|---|---|
| **Pronunciation** | **SL** Sound and letter | Hear it → see the spelling → compare with English → say it → tell apart (minimal pairs) → dictation / read aloud | Scenario | Tarjeta 03 §2.2; Blueprint §9.3 |
| **Vocabulary** | **PE** Words in a scene | Illustrated scene with 6–10 words or phrases and audio → understand → recognise → guided → type/say without help → use in a line | Long explanations (one-line gender/usage notes only) | Tarjeta 03 §2.2; Blueprint §6.1 |
| **Grammar** | **GR** Grammar | Example-first or rule-first → examples → noticing → guided practice with known words → independent → apply in a sentence | Scenario in the first lesson of a point | Tarjeta 03 §2.2–2.3 |
| **Listening** | **CO** Comprehension (audio) | Pre-listening goal → listen (with support levels) → gist question → detail questions (open) → notice useful language | Explanation (only if needed) | Tarjeta 03 §2.2; map §10.4 |
| **Reading** | **CO** Comprehension (text) | At A1–A2 listen first, then read the same text; glosses on tap; meaning questions, not word-spotting | Same | Blueprint §10.1; map §10.4 |
| **Speaking** | **SL** (sounds) and **ES** Scenario (spoken turns); repeat and record–compare in any profile | Practice only until M6 is lifted; in scenarios spoken turns are optional, typed turns give evidence | — | M6; Blueprint §9.5 |
| **Writing** | Inside **PE**, **GR** and **ES** (type the Spanish, own sentence, message); **journal** prompt at the end of a unit | Progresses from words to paragraphs by level (section 4.3) | — | Blueprint §10.2 |
| **Conversational practice** | **ES** Scenario | Goal ("order lunch for two") → a scripted conversation with turns the learner writes (later says) → deferred feedback (later, the AI tutor can take the other side within the curriculum, Phase 3) | Explanations | Tarjeta 03 §2.2; map §1.4 |
| **Cultural learning** | Culture and pragmatic points **inside** PE, CO and ES (e.g. *usted* with an elder, *ahorita*) | Never a stand-alone cultural lesson track | — | Blueprint §3.3; map §10.5 |
| **Integrated (multi-skill)** | **ES** Scenario and **RI** Integrated review; the unit check (**CP**) | Read or listen, then respond in writing or speech using the unit's language | New language | Tarjeta 03 §2.2, §5.2 |
| *(not in card)* | **CP** Check | Independent activities across skills, no help, days after teaching | Explanations, guided practice | Map §13 |

**How a unit is usually built** [Approved: map §1.5; Tarjeta 03 §2.6]: words in a scene (PE) and/or a sound point (SL) → grammar (GR) → comprehension (CO) → scenario (ES) → short check (CP), with integrated review (RI) where the unit recycles earlier material. At least half the language in a scenario comes from earlier units.

### 6.4 Instructional expectations

Every explanation and example must meet these. The column on the right is how each is enforced, so it does not depend on memory.

| Expectation (Tarjeta 04.5 Step 4.3) | Rule in Sobremesa | Enforced by | Source |
|---|---|---|---|
| Understandable at the learner's level | Explanations short, in plain English at Pre-A1–A2 (D2), moving gradually into Spanish as levels rise; ≥95% known words in texts and audio | Lesson review checklist; coverage check in the content validator [Recommendation: add coverage to the validator at item 10] | D2; Blueprint §12.3; M4; Tarjeta 03 §9.2 |
| New concepts introduced progressively | One route of novelty per lesson; requirement rule; prerequisites in the graph | Curriculum validator in CI | Map §1.5; Tarjeta 02 §7.4 |
| No unexplained grammatical terms | A term ("noun", "conjugate", "subjunctive") is explained the first time it appears, with an example, or avoided. [Recommendation] Keep a short glossary of terms per level in the curriculum data so the validator can flag a term used before it is introduced → FQ6 | Validator (proposed); checklist | Tarjeta 00 §2; Tarjeta 03 §9.2 |
| Natural examples | Examples are things Mexicans actually say in that situation; reviewed by a native speaker for naturalness before publishing | Specialist validation (map §15.2) | Tarjeta 00 §6; map §15 |
| Explain why language works the way it does | Every explanation gives the reason or pattern, not only the form ("*la mesa*: most nouns ending in *-a* are feminine"); every wrong-answer feedback gives a reason | Checklist; feedback reasons required per activity (Tarjeta 03 C8) | Blueprint §5.4; Tarjeta 03 §9.1 |
| Formal vs informal | *tú / usted / ustedes* taught from A1 with when to use each; every non-neutral word carries a register label; the learner's tú/usted preference adapts examples (later) | Register field required for non-neutral concepts (validator) | Blueprint §3.4; Tarjeta 02 §7.3; map §10.5–10.6 |
| Mexican Spanish first | Central Mexican model for vocabulary, pronunciation, usage; *ustedes* only | Mexican content pass (item 8); review | Blueprint §3.4 |
| Regional variation identified | Region label on every regional item; other varieties for recognition from B1; valid forms accepted with a note | Validator; answer checker accepts listed variants | Blueprint §3.4; map §10.6 |
| No unnatural English-shaped translations | Teach the Mexican way of saying it (*¿Me da…?*, *Tengo 25 años*), name the English-transfer error explicitly (*Soy 25 años*), and use translation only where it helps (section 7) | Checklist; error tags for transfer errors | Tarjeta 03 §2.3; Blueprint §5.4 |

[Approved unless marked: Tarjeta 03 §9.1–9.2 is the full quality checklist every lesson PR must pass.]

---

## 7. Practice and activity framework

*Phase 5, Step 5.1.*

### 7.1 Rule for every activity

An activity type exists only if it has (1) a stated educational purpose, (2) the skill it works, (3) the stage of evidence it produces, (4) whether that evidence is receptive or productive, and (5) whether it can count toward mastery. The Blueprint §5.3 catalogue is the contract between teaching and measurement; this section checks Tarjeta 04.5's list against it. [Approved: Tarjeta 00 §4; Blueprint §5.3]

### 7.2 The formats

Codes are the evidence codes from map §1.4. "Counts" means it can count toward mastery when answered without help.

| Format (Tarjeta 04.5) | Educational purpose | Use it when | Skill | Stage / code | Counts? | Status |
|---|---|---|---|---|---|---|
| **Multiple choice** | Introduce, check understanding, practise recognition cheaply | Right after introducing new items; quick comprehension checks | Reading or listening | 3 · OM | **Never** (Addie; M9) | Approved |
| **Matching** | Link form and meaning; notice a set of new items | Words in a scene; sound–spelling pairs | Reading/listening | 3 · OM | **Never** | Approved |
| **Fill in the blank** | Practise a form in context | *With a word bank:* guided practice. *Typed, no bank:* independent recall in context | Writing | Bank: 4 · GU. Typed: 5 · TS | Bank: no. Typed: **yes**, productive | Approved (Blueprint §5.3 "word bank gap-fill"; "type the Spanish") |
| **Sentence construction** | Build word order and agreement | *Tiles:* guided. *Free (no tiles):* independent | Writing | Tiles: 4 · GU. Free: 6 · OP | Tiles: no. Free: **yes**, productive | Approved |
| **Translation (when useful)** | Check meaning precisely; expose transfer errors | Short sentences at A1–B1 where a contrast with English is the point (*Tengo 25 años*); never long texts; never as the main practice | Reading (ES→EN) or writing (EN→ES) | 5 · TM or TS | **Yes** (receptive or productive) | Approved (Blueprint §5.2 step 5 "translate a short sentence"); limits are a Recommendation |
| **Listening comprehension** | Understand speech in context | CO lessons, scenarios, review | Listening | 6 · AU (open questions); listen-and-choose is 3 · OM | AU **yes**, receptive; choose **no** | Approved |
| **Reading comprehension** | Understand texts in context | CO lessons; graded readings | Reading | 6 · LG (open questions) | **Yes**, receptive | Approved |
| **Dictation** | Connect sound and spelling; careful listening | From Pre-A1 (letters, words) to sentences | Listening + writing | 5 · DI | **Yes**, receptive and productive | Approved |
| **Pronunciation practice** | Perceive and produce sounds | SL lessons; any new sound pattern | Speaking | 4 (repeat after audio) / 5 · LV (read aloud) | **Practice only** until checked speech (M6) | Approved |
| **Spoken responses** | Produce language orally in real time | Scenario turns; "say it" prompts | Speaking | 5 · DV / 6 · EC | **Practice only** until item 27 (M6) | Approved |
| **Written responses** | Produce own language | Own sentence (A2+), messages, paragraphs, journal | Writing | 6 · OP / JO | **Yes**, productive | Approved |
| **Conversational scenarios** | Achieve a goal in a realistic exchange | End of each unit; review in context | Interaction (listening/reading + writing; speaking as practice) | 6 · EC | **Yes** for written turns (receptive for understanding the other side, productive for own turn) | Approved |
| **Error correction** | Notice and fix typical errors, especially transfer errors and agreement | After a concept has been practised (stage 4+); never before the concept is taught | Writing | *Choose the error:* 3 · OM. *Type the corrected sentence:* 5 · TS for the target concept | Choose: no. Typed fix: **yes**, productive, for the target concept only | **Recommendation** (not in the Blueprint catalogue) → FQ7 |
| **Contextual vocabulary exercises** | Use a word in its natural context and collocation | Words in a scene; review | Reading/writing | Choose in context: 3 · OM. Type in context: 5 · TS. Own sentence: 6 · OP | As per the underlying format | Approved (they are the formats above applied to vocabulary) |
| *(Blueprint, not in card)* Type the meaning | Recall meaning without options | Review; vocabulary | Reading | 5 · TM | **Yes**, receptive | Approved |
| *(Blueprint)* Self-graded flashcard | Optional deck study | *Vocabulario* only | — | Review strength only | **Never** (a self-report, not observed) | Approved |
| *(map)* Skill rubric | Judge open objectives (argue, narrate, irony) | Course and level checks, B1+ | Any | 6–7 · RB | **Yes** once rubrics exist; before that "not yet assessed" (M3) | Approved |

**Help changes the evidence.** Any answer given with a hint, translation, word bank, slowed or replayed audio, gloss, or a model to copy is recorded as stage 4, whatever the format. [Approved: Tarjeta 00 §8; Blueprint §5.3]

**Games.** A game is a *format* wrapped around one of the activities above and tied to an objective; its evidence is that of the underlying activity, and games never decide curriculum order. Designed in a later Level 3 blueprint. [Approved: map K3, §14.3]

**Variety is not a goal.** The engine picks the format that fits the objective and the concept's weaker skill, and prefers a different format from last time for review. No format is used just to vary the screen. [Approved: Blueprint §8.4; Tarjeta 00 §4]

### 7.3 Checking answers

[Approved: Blueprint §5.4, §10.2; M5; Tarjeta 03 §3.15]
- Accent and capitalisation slips accepted with a gentle note, **except** when spelling or accents are the objective (Pre-A1 spelling; accent lessons; formal writing B2+, M5).
- Valid forms from any major variety accepted, with a note if not Mexican.
- Free writing checked first for the target items only; full feedback on free writing arrives with the AI tutor.
- Each miss gets a short reason at the learner's level and an error tag.

---

## 8. Review and mastery framework

*Phase 5, Steps 5.2–5.4.*

### 8.1 From exposure to retained mastery

Tarjeta 04.5 names five states. The approved model already has seven stages (internal), four learner labels (visible) and, as a standing recommendation, Tarjeta 02's five states (PD3). This section **maps** the card's five onto the seven stages instead of creating a fourth vocabulary. [Recommendation → FQ4]

| Card state | Means | Internal stages (Blueprint §4.2) | What moves a concept here | Learner sees | PD3 state |
|---|---|---|---|---|---|
| **Exposure** | Has met it | 1 Introduction, 2 Comprehension | Seen in a scene, dialogue, explanation or reading; passed the quick understanding question | *Nuevo* | Introducido |
| **Practice** | Has worked with it, with options or help | 3 Recognition, 4 Guided practice | Multiple choice, matching, word bank, tiles, any answer with help | *Practicando* | En desarrollo |
| **Developing** | Partial independent understanding or use | 5 Independent retrieval, 6 Contextual application, **mastery rule not yet met** | Some independent successes, but not yet ≥3 on ≥3 days spanning ≥7 days from ≥2 activity types | *Practicando* | En práctica |
| **Demonstrated mastery** | Can apply it independently | 7 Demonstrated mastery, judged **separately** receptive / productive | Mastery rule met (A-E6) | *Lo entiendo* (receptive) · *Lo uso* (productive) | Demostrado |
| **Retained mastery** | Still holds after time | 7 **plus** retention evidence | A correct independent answer after a gap of ≥14 days | Same label; counted under "Still strong" in Me → *Progreso* | — (Tarjeta 02 §13.2 "Retención") |
| *(PD3 only)* Needs reinforcement | Mastered, then failed later; or marked as a struggle | Back to 6 (never to zero) | Independent miss after mastery; struggle rule | *Practicando* with "let's review it", no failure tone | Necesita refuerzo |

[Approved: Blueprint §4.2, §7.2–7.5, §8.6; Tarjeta 02 §13.1–13.2] The "Still strong" wording is a Recommendation.

**Hard rules (all approved).**
- Viewing an explanation or completing a lesson = Exposure or Practice, never mastery. [Tarjeta 00 §5]
- Multiple choice alone never moves a concept past stage 3. [Addie; M9]
- Immediate re-runs in the same session are practice; they never count as spaced successes. [Blueprint §7.1]
- Existing card progress carries over as review strength and recognition evidence, never as mastery. [Blueprint §4.5]
- Speaking evidence is practice until checked speech is validated. [M6]
- Not every concept needs productive mastery; each objective says which kind it needs (many B2–C2 words are receptive only). [Blueprint §7.3]

### 8.2 The review system

*Step 5.3.* [Approved: Tarjeta 00 §10; Blueprint §8; Tarjeta 02 §13.4]

| Card consideration | How Sobremesa does it |
|---|---|
| **Spaced repetition** | Concepts (not cards) are scheduled, separately for receptive and productive strength, starting from today's six intervals (10 min, 1, 3, 7, 16, 40 days) so existing progress keeps its meaning |
| **Adaptive schedules** | Independent success lengthens the interval; success with help keeps it about the same; a miss shortens it; receptive intervals grow faster than productive. A finer model may replace the six steps later, reading existing data |
| **Review based on demonstrated difficulty** | Error tags and repeated misses raise priority; three misses across two sessions trigger struggle help (weakest prerequisite first, then a different explanation) |
| **Reintroduction in new contexts** | Due concepts return as a different activity type, in the weaker skill, inside readings, listening passages and scenarios; the curriculum guarantees each concept reappears in later units (map §12.2) |
| **Long-term retention checks** | A mastered concept answered independently after ≥14 days is retention evidence; level checks look at retention, not only first mastery |
| **Revisit without restarting** | Any lesson can be replayed (replays are practice); decks in *Vocabulario*; unit content stays reachable; nothing resets |
| **Never the whole experience** | Most review is folded into lesson warm-ups; a capped number of review items per session matched to session length; a stand-alone review is the next step only when needed; after a break, items are reprioritised, never shown as a backlog |

### 8.3 Progress measurement

*Step 5.4.* Each measure answers a different question. Only the last four are **learning evidence**. [Approved: Blueprint §1.3, §7.5; Tarjeta 02 §14]

| Measure | What it tells the learner | How it is measured | Where shown | Is it learning evidence? |
|---|---|---|---|---|
| **Time spent learning** | How much time they have put in | Active time in lessons and review [Recommendation: shown as a weekly total, not a target] | Me → *Progreso*, small | **No** |
| **Study days** (the paused streak) | Consistency, without pressure | Days with any study, counted by the learner's local date; pauses, never resets; "this week: n of 7 days" | Me; one calm line on Inicio | **No** |
| **Lessons completed** | Where they are in the path | `lesson_progress` | *Tu camino* | **No** |
| **Skills practised** | Which skills they have worked on recently | Activities per skill | Me → *Progreso* | **No** (practice, not evidence) |
| **Concepts understood** | What they understand | Receptive mastery (*Lo entiendo*) | Me → *Progreso*; per unit | **Yes** |
| **Concepts mastered for use** | What they can produce | Productive mastery (*Lo uso*) | Me → *Progreso*; per unit | **Yes** |
| **Long-term retention** | What has stuck | Retention evidence (≥14 days) | Me → *Progreso* ("Still strong") | **Yes** |
| **Overall proficiency** | What they can do, per skill | Can-do objectives met (with evidence and rubrics), level per skill (CU3); speaking "practice" until M6 lifts | Me → *Progreso* headline | **Yes** |

**Rules.** No raw numbers by default; no percentages or grades on lessons; carried-over card progress is never shown as earned mastery; nothing ever says progress was "lost". Streaks pause and never reset. [Approved: Blueprint §7.5, §12.2; Addie 24 Nov]

---

## 9. Platform information architecture

*Phase 6. Starts from the approved three tabs (PD4) and Tarjeta 02's screen list; adds responsibilities and boundaries.*

### 9.1 The three areas at a glance

| Tab | Its one job | Contains | Main action | Source |
|---|---|---|---|---|
| **Explore** | Learn: know what to do next and find anything to learn | *Inicio* (next step), *Tu camino* (path), *Vocabulario* (word bank and decks) | Continue / Start | PD4; Tarjeta 02 §5 |
| **Journal** | Write: use Spanish for your own life | Entries, prompts, saved words and phrases | Write | PD4; Blueprint §10.3 |
| **Me** | Understand yourself as a learner and set things up | *Progreso*, *Ajustes* (preferences, account, privacy) | — (read) | PD4; Tarjeta 02 §5 |

Not destinations (approved): **review** (lives in lessons and the next step) and the **AI tutor** (opens from scenarios and journal entries). [Approved: Blueprint §12.1; PD4]

### 9.2 Explore

*Step 6.1.*

**Inicio** (default screen, `/`)
- One recommended next step, large and obvious, with its length ("about 6 minutes"). Chosen in order: unfinished lesson → short review if due and not done recently → struggle help → next lesson on the path. [Approved: Blueprint §4.4]
- Below it, quietly: current unit and course with its can-do goal (Tarjeta 02 §6); [Recommendation] one calm line of study days (today's home page already shows it, PR #11) and a small "Today I have 5 minutes" link (section 2.3); links to *Tu camino* and *Vocabulario*.
- Nothing else. No grid of decks, no list of reviews, no dashboard. [Approved: Tarjeta 00 §9]

**Tu camino** (`/camino`)
- Levels (with "Foundations (before A1)" first) → courses (named milestones) → units (can-do goals) → lessons, each with a quiet status (not started / in progress / done) and the recommended one marked.
- Any lesson opens; nothing is locked (M2). Content not built yet says "In preparation" with no link. [Approved: Tarjeta 02 §6]
- Professional track shown as a second path only when a work goal is set (CU4).
- [Recommendation] **Topics and real-world situations**: a simple filter on *Tu camino* ("Food", "Getting around", "Health", "Work"…) that lists the units and scenarios on that topic, at or below the learner's level first. This answers "Topics and real-world learning experiences" without a new page.

**Vocabulario** (`/vocabulario`, decks at `/estudiar/$deckSlug`)
- The word bank: search (accent-insensitive), decks by topic and old level label, review strength per deck. Deck study remains as today (flip and multiple choice), never counting toward mastery. [Approved: A-P3; Blueprint §5.5]
- [Recommendation] Later, the place for optional supplemental material that is not on the path: grammar reference pages (FQ5) and the extensive-reading shelf (M4). No new tab.

**Lesson player** (`/leccion/$lessonId`) — full screen, no tabs, *Leave* saves. Scenario → tutor panel (Phase 3).

**Pre-A1 skip check** (`/ubicacion`) — reached from the welcome flow or from *Tu camino*'s Foundations heading. [Approved: D3]

### 9.3 Journal

*Step 6.2.* The approved journal is a private place to write about your own life with the Spanish you know. [Approved: Blueprint §10.3; Tarjeta 02 §15] Tarjeta 04.5's suggestions, judged against "do not make it a productivity tool":

| Card suggestion | Decision | Why | Status |
|---|---|---|---|
| **Writing practice** | Core. Prompted entries tied to the current unit ("Describe your kitchen using *hay* and three new words") and free entries, no word count or daily requirement | The reason the journal exists | Approved |
| **Reflections** | Part of free entries; prompts may ask for one in Spanish at the learner's level | Same entry type, no new feature | Recommendation |
| **Personal learning notes** | Allowed in free entries (any language); only Spanish target-item use produces evidence. No separate notes tool, folders or tags | Avoids building a note app | Recommendation |
| **New words and expressions** | A single **Saved** list inside Journal: words or phrases the learner saves from a lesson, a reading, or a journal correction. The learner decides whether each joins their review. Max one list, no folders | Tarjeta 02 §15 already proposes "new words proposed for the personal bank; the learner decides" | Recommendation (extends approved) |
| **Saved learning moments** | Same **Saved** list can hold an example sentence or a short explanation the learner bookmarks from a lesson | One list covers both; no second feature | Recommendation |
| **Personal progress observations** | A monthly "How your writing has grown" note (average length, new structures used, recurring errors fading), read-only | Tarjeta 02 §15 "Evolución" | Approved (Tarjeta 02) |
| Feedback | Optional and gentle: local checks (accents, ¿ ¡, capitals) first; AI feedback with explicit consent once the tutor exists; never rewrites the learner's voice | Blueprint §10.3 | Approved |
| Privacy | Private by default; exportable and deletable; never shared or used to train models; AI use needs revocable consent | Blueprint §10.3; R6, R24 | Approved / R-decisions open |

Journal screens: list (by date, with search) → entry (write, autosave, versions, ask for feedback) → empty state "Your first entry" with a prompt. Built in Phase 3 (item 25). [Approved: Tarjeta 02 §6, §15]

### 9.4 Me

*Step 6.3.*

**Progreso** (`/yo/progreso`; `/progreso` redirects)

| Card item | What Me shows | Status |
|---|---|---|
| **Current proficiency** | Headline: level per skill ("Reading A2 · Listening A2 · Writing A1 · Speaking: practice") | Approved (CU3, M6) |
| **Learning progress** | Can-do statements met per level and unit; words and structures *Lo entiendo* / *Lo uso*; "Still strong" (retention) | Approved (Blueprint §7.5; Tarjeta 02 §14) |
| **Learning goals** | The learner's reason (optional) and session length; [Recommendation] an optional personal target expressed as a can-do ("Order food in Spanish by March"), never a daily quota | Session length approved; personal target is a Recommendation |
| **Time spent learning** | Weekly time and study days, small and secondary | Recommendation (section 8.3) |
| **Achievements** | **Milestones earned by evidence**: completing Foundations, each course check, each level per skill. Shown as a short, warm timeline ("You can now order food and pay in a fonda"). No badges for streaks, time or taps; no points; no leaderboards | Recommendation (resolves X5) |
| **Review recommendations** | No review list (review has no screen). At most one plain line: "A few words from *En el mercado* will come back in your next lessons." | Recommendation, consistent with Blueprint §8.5, §12.1 |
| Detail | Per unit and per concept on request; review strength only in *Vocabulario* | Approved (Tarjeta 02 §14.1) |

**Ajustes** (`/yo/ajustes`)
- Preferences: session length; tú/usted; audio speed; interface language (Spanish option from A2, D2); optional reminder (off by default); reduced motion. [Approved: Blueprint §12.1; Tarjeta 02 §6]
- Account and privacy: sign in / out; ask before merging anonymous progress (R13, open); export data; delete account; AI, journal and voice consents (R6, open); privacy notice. [Approved scope; R-decisions open]

### 9.5 Navigation hierarchy

*Step 6.4.*

```
Explore ─┬─ Inicio (/) ............................... next step ── opens → Lesson
         ├─ Tu camino (/camino) → level → course → unit → Lesson (/leccion/$id)
         │                                               └─ Scenario → tutor panel (Phase 3)
         ├─ Vocabulario (/vocabulario) → Deck (/estudiar/$deckSlug)
         └─ Pre-A1 check (/ubicacion), optional
Journal ─┬─ List (/journal) → Entry (/journal/$id) → tutor feedback panel (Phase 3, with consent)
         └─ New entry (/journal/nueva)
Me ──────┬─ Progreso (/yo/progreso)
         └─ Ajustes (/yo/ajustes)
Welcome (/bienvenida) .......... first visit only
```
[Approved: Tarjeta 02 §5.2] Route names are a plan, not built.

**Rules** [Approved: Tarjeta 02 §5.2 unless marked]
1. **Three tabs**: bottom bar on phones (touch targets ≥44 px), top header on desktop. No other menus. Account and sign-in live in Me → Ajustes, not in a separate menu (Tarjeta 02 §5.1).
2. **At most three taps** from a tab to any lesson (Tab → unit → lesson); one tap from Inicio. [Recommendation]
3. **Lessons are full screen** with tabs hidden and one *Leave* button that saves. Back from a lesson returns where the learner came from, with list position restored.
4. **One way to each place.** No duplicate links to the same screen from the same view; no separate "Review", "Practice" or "Grammar" destinations. [Recommendation, from feature discipline]
5. **Shortcuts**: "Continue" on Inicio; "Write about this" from a lesson summary into the journal with a prompt; keyboard keys (1–4, space, Enter) in activities.
6. Interface words: tabs stay *Explore · Journal · Me* in English as Addie named them; core Spanish words fixed (D2).

---

## 10. Visual and interaction principles

*Phase 7. Direction only: no page is redesigned here. The interface-design and illustration style guide (Level 3) is written before item 12.*

### 10.1 Visual identity

| Quality (Tarjeta 04.5) | What it means in Sobremesa | Source |
|---|---|---|
| Warm, cozy, welcoming | Paper-and-ink feel; warm cream backgrounds; illustrated scenes of lived-in Mexican places | Tarjeta 00 §12; A-V1 |
| Premium / sophisticated | Restraint: generous but not oversized spacing, one serif display face with a clean sans for reading, few colours per screen, careful detail in illustrations | Permanent rules §5 ("sophisticated") |
| Playful without being childish | Charm lives in the illustrations and small human touches (a cat on a café chair), not in cartoon UI, mascots, confetti or bouncy motion | Tarjeta 00 §12; permanent rules §5 |
| Professional without feeling corporate | No stock icons-in-circles, no blue-grey SaaS dashboards, no KPI tiles | Permanent rules §5 |
| Visually interesting, not overwhelming | One illustration per screen at most; text and the main action always win | Tarjeta 00 §12; C3 |

**Palette** [Approved: Tarjeta 00 §12; Blueprint §12.4]: cream, beige, terracotta, brown, sage green, grey-blue (dusty blue), soft gold; soft hand-drawn outlines.

[Verified] Today's tokens in `src/styles.css`: *paper* `#f4ece0`, *paper-deep*, *card* `#fcf7ef`, *ink* `#241c15` and two softer inks, *rule*, *terracotta* `#bf4f39`, *azulejo* `#2f5d78` (grey-blue), *marigold* `#c98b1c` (gold), *olive* `#64743d` (nearest to sage), *clay* `#a25e3b` (brown), *plum* `#7c3d58`, *sea* `#2b726b`, and three *night* tokens left from the retired dark theme. Fonts: Fraunces (display), Instrument Sans (text), Spline Sans Mono.

[Observation] The palette mostly fits. Gaps against the approved palette: no true **sage** (olive is darker and greener), *marigold* is brighter than "soft gold", and *plum* and *sea* are outside it (the Blueprint already asked for them to be reviewed). [Verified] *plum* and *sea* are still used as deck accent colours in several deck files (e.g. `src/lib/decks-upcoming-avanzado.ts`); the *night* tokens are defined but no longer referenced anywhere in `src/`. [Recommendation] Settle these in the interface-design blueprint: add a sage and a softer gold; move the decks that use *plum* and *sea* to palette accents before retiring those two; remove the *night* tokens. Nothing changes now.

### 10.2 Interface principles

| Prioritise | In practice | Source |
|---|---|---|
| Clear visual hierarchy | One main action per screen, visually obvious; secondary actions as quiet text links | Permanent rules §5.1–2; Blueprint §12.1 |
| Simple navigation | Three tabs; full-screen lessons; at most three taps to a lesson (section 9.5) | PD4 |
| Readable typography | Body text ≥16 px, comfortable line length (~60–75 characters), Spanish text marked `lang="es"`, text resizable to 200% | Blueprint §12.5 |
| Comfortable spacing | One spacing scale used everywhere; content breathes, but no giant buttons | Permanent rules §5 |
| Consistent components | One set of buttons, inputs, activity frames, feedback messages, empty/loading/error states (friendly error component from P0-2 exists) | Permanent rules §5.3; Tarjeta 02 §6 |
| Meaningful illustrations | Section 10.3 | Blueprint §12.4 |
| Clear learning instructions | Every activity starts with one plain instruction line, in English at early levels (D2), with Spanish instructions taught as words (*Escucha, Repite*) from the first lesson | Blueprint §12.2; map PA.1.1.1 |
| Appropriate feedback | Calm colour plus words plus icon for right/wrong (never colour alone); a short reason on misses; no red failure screens, lives or "game over" | Blueprint §5.4, §12.2, §12.5 |
| Accessible interaction | WCAG 2.2 AA; keyboard use throughout (existing 1–4, space, Enter); screen-reader labels; captions or transcripts for all audio; focus visible; reduced motion honoured; touch targets ≥44 px | Blueprint §12.5; Tarjeta 02 §5.2 |

**Practice-first, not card-first (FD1).** Every main screen is designed around doing something with Spanish; the current site's appearance is not a constraint and may be changed freely. [Approved: Addie 25 Nov]

**Avoid** [Approved: permanent rules §5; Tarjeta 00 §12; Addie 24 Nov]: oversized buttons everywhere; card-inside-card layouts and more than a few containers per screen; busy dashboards; neon; generic corporate design; excessive gamification (points, leaderboards, streak flames, confetti); childish elements (mascots, bubbly fonts); unnecessary animation; **flashcard-first layouts** (no deck grid as the home screen; the flip card lives only in *Vocabulario*).

**Motion**: subtle transitions only (fades and short slides, ≤200 ms), none when reduced motion is requested; no animated rewards. [Approved: Blueprint §12.4; ≤200 ms is a Recommendation]

**Responsive**: every screen checked at 320, 375 and 1280 px with no horizontal scrolling (already tested this way in PR #11). [Approved: Tarjeta 02 §23.2]

### 10.3 How illustrations support learning

Illustrations are fully coloured, detailed miniature storybook scenes (cafés, bookshops, markets, streets, kitchens, homes) in one consistent, AI-generated style with soft hand-drawn outlines. Every illustration has a job and alt text. [Approved: Tarjeta 00 §12; Blueprint §12.4; Addie 24 Nov]

| Where | Job | Value | Priority |
|---|---|---|---|
| **Vocabulary scenes** (PE lessons) | Show 6–10 words in a place where they belong (a *fonda* counter, a *tianguis* stall); tapping an object plays its word | **Educational**: meaning without translation, context, collocation | First (with item 12) |
| **Everyday situations** (scenarios, dialogues) | Set who is speaking, where, and how formal it is (an elder at a counter → *usted*) | **Educational**: register and pragmatics | First |
| **Cultural contexts** | Show what a *quinceañera*, a *mercado*, a *combi* look like | **Educational and emotional** | With the units that teach them |
| **Course and unit introductions** | One scene per course that the unit art lives inside, so the path feels like a small world growing | **Emotional and orienting**: makes the path concrete and calm | Second |
| **Learning environments** (Inicio, empty states, welcome) | A quiet scene behind the next step; a warm empty state ("Your first entry") | **Emotional**: welcome, not decoration on every screen | Second |
| **Progress milestones** | A small illustration when Foundations, a course or a level is reached | **Emotional**: marks real achievement, consistent with milestones in section 9.4 | Third |
| **Pre-A1 sounds** | Mouth-position diagrams for vowels and *r/rr* only if a phonetician confirms they help | Educational, to be validated | Investigate → map §15.1 |

**Limits.** An illustration never replaces the explanation, never carries information only visually (alt text and text equivalents), never shows a cultural stereotype (validated with the cultural reviewer, map §15.2), and never competes with the main action. Scenes for picturable concrete words only; abstract words get examples, not pictures. [Approved: Blueprint §6.1, §12.4; map §15]

[Open → FQ8] AI-generated illustrations need a consistent style, licence clarity, and a review step for cultural accuracy and odd details (hands, text in images). The generation tool and the review process are not chosen; the illustration style guide must settle them before item 12.

---

## 11. Existing website audit

*Phase 8, Steps 8.1–8.3. The site is judged against sections 1–10, not the other way round. This audit reuses the two approved audits (PR #4, PR #7) and `SOBREMESA_PROJECT_STATUS.md`, and re-verifies what has changed since.*

### 11.1 What was inspected, and how

| Source | Access | Result |
|---|---|---|
| Live site `comfy-taffy-91a5b3.netlify.app` | **Not reachable from this sandbox** (connection refused by the network proxy) | Checked through Netlify instead: the current production deploy (25 Nov 2026, 13:46 UTC) is built from `main` at `4aaaf9c`, the same commit reviewed here. No pending database migrations [Verified] |
| Same commit run locally | `npm ci`, `npm run dev` with the local database, browser screenshots at 390 px and 1280 px of `/`, `/estudiar/saludos`, `/progreso` | Home, study and progress pages render as described below [Verified] |
| Tests | `npm test`; `npm run check:pronunciation` | **43 of 43 unit and database tests passed**; 6,697 pronunciation guides, 0 problems [Verified, 25 Nov]. Browser (e2e) tests were not re-run here; they passed in CI on PR #11 |
| Source code | All routes, components, server modules, scheduling, migrations | Read [Verified] |
| Content | Deck files (`src/lib/decks*.ts`) | Searched for known Spain-default items; sampled [Verified] |
| Approved audits and status file | Read in full or by section | Reused; findings re-checked where code changed |
| PR #12 (unmerged) | Branch `claude/jolly-hypatia-6ze9v8` read via git | Reviewed for reuse (11.4) [Verified]; **not run** |
| Netlify Database contents (real learners' data) | Not accessed | How many learners and how much progress exists is **unknown** [Open] |

### 11.2 What exists today (Step 8.1)

[Verified at `4aaaf9c` unless marked]

| Area | What exists |
|---|---|
| **Features** | Deck library with search and level filters; deck study (12-card sessions, flip cards or multiple choice, keyboard shortcuts, grammar rule panel on 9 decks); progress page; optional sign-in; friendly error and not-found screens |
| **Content** | 6,697 cards in 294 decks, five deck levels (Primer paso 51 decks / 761 cards … Profesional); each card has `id`, `es`, `en`, `say` (respelling), `kind`, optional `article`, `note`, `example`; 9 grammar decks with rule panels (144 drill cards); Mexican-corrected respellings (PR #5) |
| **Navigation** | Header with *Mazos* and *Progreso* plus account button; 4 routes: `/`, `/estudiar/$deckSlug`, `/progreso`, root |
| **Lessons / decks** | No lessons on `main`. Decks are the only unit of study |
| **Data model** | Postgres tables `learners`, `card_progress` (box, due date, counts, `recall_days`, `last_recall_on`), `review_events` (answer log, `counted`), `accounts`; additive migrations only |
| **Review** | Six-box Leitner scheduler (10 min, 1, 3, 7, 16, 40 days): due cards first, then new; re-runs are practice; multiple choice capped at *Asentado*; top box *Arraigado* needs recall on 3 different days |
| **Progress** | Study days (paused streak), "this week n of 7", review-strength distribution, accuracy, four-week activity grid by local date, hardest words; explicit "not mastery" wording |
| **Visual components** | Warm paper palette and tokens (section 10.1), Fraunces + Instrument Sans, azulejo tile pattern, card fan on the home hero, `ProgressBar`, `ErrorScreen`, `LessonPanel`, unused `Pips` [Verified: not imported anywhere] |
| **Technical** | TanStack Start + React 19 + TypeScript strict, Vite 8, Tailwind 4, Netlify (one server function), Netlify Database, Firebase Auth (client) + `jose` (server token check), Vitest + Playwright, CI workflow; content loaded per page from the server (bundle ~94 KB compressed) |
| **Not present** | Curriculum model, Pre-A1, lessons, audio, production activities, evidence model, reading, listening, speaking, journal, settings, AI tutor, illustrations, session-length choice, rate limits and security headers (Phase 0 item 4) |

**How the current home page reads** [Verified, screenshot]: the headline is "Spanish, one card at a time", followed by "6,697 Mexican Spanish words and phrases in 294 decks… drilled with flashcards and multiple choice". That is accurate for the prototype and is the clearest sign that the site is **flashcard-first**, the opposite of the approved product (P1).

### 11.3 Classification of components (Step 8.2)

Categories as in Tarjeta 04.5: **Keep**, **Adapt**, **Replace**, **Remove**, **Investigate**. All are recommendations; nothing is changed by this document.

| Component | Class | Reason | Becomes / next step | When |
|---|---|---|---|---|
| Card ids and learners' saved progress (`card_progress`, `review_events`, `learners`, `accounts`) | **Keep** | Protected by Tarjeta 00 §14; ids become concept ids (R11) | Review strength and recognition evidence, never mastery | Always |
| Stack (TanStack Start, React, TS, Tailwind, Netlify, Netlify Database, Firebase) | **Keep** | Works, tested, approved (Blueprint §13.1) | — | — |
| Tests, CI, card-id freeze, pronunciation check, bundle check | **Keep** | Foundation for every later item | Extend with curriculum validator | Item 6 onward |
| Server-side, per-page content loading | **Keep** | Required pattern (Blueprint §13.2) | Same pattern for lessons | Done |
| Friendly error screens, error references in logs | **Keep** | Approved (P0-2) | Shared by every new screen | Done |
| Paused streak (study days), local-date activity | **Keep** | Approved decision implemented | Shown in Me | Done |
| Palette tokens and fonts | **Keep**, with tuning | Fit the approved direction (section 10.1) | Add sage and soft gold; review plum, sea; remove night | Interface-design blueprint |
| Respellings (`say`) | **Keep** as support | Accurate to Mexican rules; Tarjeta 00 wants spelling learned, so shown on request after Pre-A1 | Support under audio, not a substitute | Item 9, 12 |
| Keyboard shortcuts, `lang="es"` marking | **Keep** | Accessibility | Carry into the lesson player | Item 12 |
| **Deck library as home page** (`/`) | **Replace** (FD1: approved; look may be changed freely) | Flashcard-first; conflicts with P1, P2 and "one next step" | Home becomes Explore → *Inicio*; the library moves to *Vocabulario* | Item 13 |
| Home hero copy ("one card at a time…") | **Replace** (FD1: approved; look may be changed freely) | Describes a flashcard app | Copy for the lesson product, written with item 13 | Item 13 |
| Deck study screen (flip / multiple choice) | **Adapt**, secondary only (FD1) | Useful optional self-study; already honest about review strength | Deck study inside *Vocabulario*; never counts toward mastery | Item 13 |
| Leitner scheduler (`scheduling.ts`) | **Adapt** | Sound starting point; schedules cards, not concepts | Review engine v2 schedules concepts, receptive and productive, through varied activities | Item 16 |
| `LessonPanel` grammar rule panels | **Adapt** | Real explanations, but attached to drill decks | Explanation steps in A1 grammar lessons | Items 12, 15 |
| Grammar drill decks (144 cards) | **Adapt** | Useful items; drill-only format | Items for GR lessons and review | Item 15 |
| Progress page (`/progreso`) | **Adapt** | Honest, but card-based (boxes, hardest cards) | Me → *Progreso* with can-do statements, *Lo entiendo / Lo uso*, level per skill; box view moves to *Vocabulario* | Item 11 onward |
| Header navigation (*Mazos*, *Progreso*) | **Replace** (FD1: approved; look may be changed freely) | Not the approved three tabs | Explore · Journal · Me | Item 13 |
| Account menu dialog, automatic merge of anonymous progress on sign-in | **Adapt** | Works, but merges without asking (shared-computer risk, audit §17) | Moves into Me → Ajustes; ask before merging (R13, open) | Item 24 |
| Deck levels in `levels.ts` (Primer … Profesional) | **Adapt** | Old labels are not CEFR levels (section 5.2 rule 4) | Kept as deck labels in *Vocabulario*; the path uses CEFR levels and courses | Item 10 |
| Azulejo tile pattern, card-fan hero art | **Adapt** (card fan: **Replace**, FD1) | Pleasant motif, but decorative; the approved direction is illustrated scenes | Tile pattern as a quiet accent at most; card fan retired with the hero | Item 12–13 |
| Search (accent-insensitive) | **Keep** | Useful in *Vocabulario* | — | — |
| `Pips` component | **Remove** | Unused leftover (audit; verified not imported) | — | Any clean-up PR |
| *night* colour tokens | **Remove** | Dark theme retired; tokens unreferenced | — | Interface-design work |
| "Extra pass" in deck sessions | **Keep** as practice | Already recorded as practice only | — | — |
| Rate limits and security headers | **Investigate → build** | Phase 0 item 4 not done; Netlify deploy shows "no header rules processed" [Verified] | Small dedicated PR | Before wider launch |
| Anonymous learner rows (no account) | **Investigate** | Growth and retention policy unknown (R10); real data not inspected | Measure, then decide | With item 24 |
| PR #12 lesson player and 20 lessons | **Investigate** | See 11.4 | Addie's decision (FQ1) | Before item 12 |

### 11.4 PR #12 (unmerged) as source material

[Verified by reading the branch; not run] PR #12 adds a lesson player with 14 step types, 20 lessons (3 Pre-A1, 6 A1, 3 A2, 3 B1, 2 B2, 2 C1, 1 professional), a `/repaso` mixed-review page, flashcards moved to `/tarjetas`, browser speech synthesis and recognition (`src/lib/speech.ts`), a `lesson_attempts` table, a lesson-writing spec, a JSON validator, and a `CLAUDE.md` decision log.

| Part | Fit with the approved foundation | Recommendation |
|---|---|---|
| Lesson player and step components | Same idea as item 12, but built before audio, curriculum and evidence; lessons are 10–25 minutes (approved: 3–10); a lesson "passes" on one 70% score; shows percentages | **Investigate**: may be reused as code reference when item 12 starts; not merged as is |
| 20 lessons' content | Not mapped to the Tarjeta 04 ids, units or profiles; written before the map existed; objectives in Spanish from A1 (approved D2: English for early-level instructions) | **Investigate**: individual explanations, dialogues and exercises can be checked against map units and reused as drafts after linguistic review |
| `fix` step (error correction) | Matches the error-correction format proposed in 7.2 | Supports FQ7 |
| Browser speech (Web Speech API) | Conflicts with D1 (pre-generated Mexican audio; native recordings for Pre-A1); voice quality depends on the device | **Replace** with the item 9 audio pipeline |
| `/repaso`, `/tarjetas`, Aprender · Repaso · Progreso navigation | Conflicts with PD4 and "review has no screen" | **Replace** |
| `lesson_attempts` migration | Needs R1/R3 approval; would duplicate the planned evidence tables | **Do not merge** |
| `CLAUDE.md` and `docs/METODOLOGIA.md` | Second decision log and second methodology outside the docs hierarchy; the approved methodology is Tarjeta 03 | **Remove** from consideration, or fold any unique decisions into `docs/` |

### 11.5 Existing educational content (Step 8.3)

The existing content is evaluated **as a bank**, not as the curriculum. [Approved: Blueprint P1, §6.1; Tarjeta 04.5 "Do not assume that existing decks should become the official course curriculum"]

| Criterion | Finding | Source |
|---|---|---|
| **Accuracy** | Generally accurate; respellings now pass the Mexican-rules check on all 6,697 cards; one typo fixed in PR #5 | Status file; [Verified] check passes |
| **Mexican localisation** | Mostly Mexican, but Spain-default items remain: *almuerzo* glossed "lunch", *billete* "ticket" (Mexico: *boleto*), *ascensor* "lift / elevator" (Mexico: *elevador*) in `src/lib/decks.ts` [Verified]. The Mexican content pass (item 8) has not started | Audits; Blueprint §6.1 |
| **Naturalness** | Example sentences are mostly natural and situated (e.g. "Buenos días, ¿ya está abierta la panadería?"); no systematic review by a native editor yet | Sample [Verified]; map §15.2 |
| **Proficiency level** | Deck levels are topic difficulty labels, not CEFR; Primer paso contains sentence cards that use grammar not yet taught (audit: 17 with preterite) | Audit §12; Blueprint §3.5 |
| **Educational value** | High as a vocabulary and sentence bank (word senses, examples, notes, gender); low as instruction (no explanation except 9 rule panels, no sequence, no production) | Audits |
| **Duplication** | Low: only 28 cards repeat another card's Spanish text, almost all on purpose (homographs like *café*, the Spain–Mexico contrast deck, tú/usted register decks). One accidental overlap: two greetings decks (`saludos`, `basico-saludos`) in Primer paso, to be unified in the curriculum with ids kept | Spanish audit §12, §21 |
| **Missing context** | No audio, no illustrations; many cards have only one example | Audits |
| **Structured instruction** | Usable as items inside lessons after mapping each card to a unit and concept (item 10); the 1,253 full-sentence cards become reading and listening exposure until their grammar is taught | Blueprint §6.1, §10.1 |
| **Supplemental practice** | Directly usable today as optional deck study in *Vocabulario* | A-P3 |
| **Gaps** | Pre-A1 (sounds, letters, syllables) has no content; C1–C2 almost none; no reading passages, dialogues or listening material | Map §17.2.2 |

Approximate deck-to-CEFR mapping stays as in Blueprint §3.5 until item 10 assigns every card; professional decks feed the PR track (map §9).

---

## 12. Technical reuse recommendations

*Phase 8, Step 8.4. No technical change is made here.*

### 12.1 Can the current foundation support the product?

**Yes, by extension rather than rebuild.** [Recommendation, consistent with Blueprint §13.1 and Tarjeta 02 §1] The stack already has server functions, a relational database with additive migrations, sign-in, per-page server loading, tests and CI. Every system the product needs (curriculum data, lesson engine, evidence, review engine, audio, journal, tutor) can be added beside the current code. A rebuild would gain nothing educationally and would risk learners' progress and card ids.

### 12.2 Reuse map

| Need (sections 4–9) | Reuse | Modify | Build new | Source |
|---|---|---|---|---|
| Curriculum data (levels → concepts, prerequisites, roles) | TypeScript content pattern; card ids as concept ids | Add a unit/concept mapping to each card (item 10) | `src/content/` curriculum files and a validator in CI | Tarjeta 02 §7.4; R11 |
| Lesson engine | Study screen patterns (keyboard, progress bar, feedback), `LessonPanel` text | — | Lesson player with profiles and activity types; `lesson_progress` (R3) | Blueprint §5; item 12 |
| Evidence and mastery | `review_events` as history; `recall_days` as a start | Read `card_progress` as initial review strength (R7) | `evidence_events`, `concept_state` (R1) | Tarjeta 02 §13.5 |
| Review engine | Leitner intervals and due logic | Schedule concepts, two directions, varied activities, caps | Struggle detection, error tags | Blueprint §8; item 16 |
| Next-step chooser | Home "up next" deck logic (concept only) | — | Chooser over lessons, review and remediation | Blueprint §4.4; item 13 |
| Audio | `say` respellings as text source | — | Audio pipeline, storage on CDN, player with slow/replay (R15, R16) | D1; item 9 |
| Navigation | Header component, route files | Header → three tabs; `/progreso` → `/yo/progreso` redirect | `/camino`, `/vocabulario`, `/journal`, `/yo/*`, `/bienvenida`, `/ubicacion` | PD4; Tarjeta 02 §5 |
| Accounts | Firebase + `accounts` table | Ask before merge (R13) | Export and delete (R9); consents (R6) | Item 24 |
| Journal, tutor | — | — | Tables (R4, R5), consent, AI provider (R17) | Items 25–26 |

### 12.3 Data structures that must change

All additive. [Approved rule: Blueprint §13.3; R2]
- New: curriculum data files (repository, not database).
- New tables (each needs its R-approval): `evidence_events`, `concept_state` (R1), `lesson_progress` (R3), journal (R4), preferences and tutor (R5), `consents` (R6).
- Existing tables unchanged; `card_progress.box` keeps meaning "review strength".

### 12.4 Technical limitations and migration challenges

| Risk | Why it matters | Mitigation |
|---|---|---|
| Card ids are long, topic-based strings | Become permanent concept ids (R11), including unclear ones | Accept, with `retired` / `replacedBy` aliases (Tarjeta 02 §7.5) |
| The few cards that share a word sense across decks (e.g. the two greetings decks) | Two card ids for one concept would split evidence | Item 10 chooses one canonical id and aliases the others; progress read from both |
| Two sources of review strength during transition (R7) | Bugs if one is forgotten | One read function; tests |
| Existing learners' history has no "help" flag and no activity type | Cannot be upgraded into mastery evidence | Counts only as recognition/review strength (Blueprint §4.5) |
| Real learner data volume unknown | Affects migration timing and anonymous-row policy | Measure before items 11 and 24 [Open] |
| Content size (6,697 cards today; audio and images later) | Bundle and storage | Already server-loaded; media on CDN by id |
| Speech recognition quality for Mexican Spanish and learner accents | Blocks speaking evidence | M6 until validated (item 27) |
| Firebase sign-in tested only partly in this environment | Audit §27 "not verified" items (real saving, sign-in, merge on live) | Manual test on the live site by Addie or a browser session with access [Open] |
| No security headers or rate limits yet | Abuse of write endpoints | Phase 0 item 4 before any wider launch |

### 12.5 Needs further investigation

Audio provider and storage (R15, R16); AI provider and costs (R17); speech-recognition service (R18); illustration generation tool and licence (FQ8); a corpus for Mexican word frequency (map §15.2); privacy requirements by learner country (R27); whether any PR #12 code is worth carrying into item 12 (FQ1).

---

## 13. Development roadmap

*Phase 9. The approved roadmap is Blueprint §14 (Phases 0–4, items 1–31) and it is already under way. This section does not replace it (X8): it checks it against Tarjeta 04.5's stages, records what is done, recommends a first release, and lists what each stage needs.*

### 13.1 Prerequisites (Step 9.1)

| Must exist first | Before | Why | Status |
|---|---|---|---|
| Product definition | Interface implementation | Screens follow the product, not the other way round | **This document** (needs approval) + Blueprint (approved) |
| Educational architecture | Full curriculum | Defines levels, courses, units, objectives, concepts | Approved (Blueprint §2; map §1; CU1) |
| Curriculum map | Lesson production | Lessons are written for a unit, objective and concepts | Approved (Tarjeta 04); per-card mapping is item 10 |
| Methodology and lesson architecture | Lesson player and lessons | Profiles, steps, support removal | Methodology approved (Tarjeta 03); lesson-architecture blueprint before item 12 |
| Mastery requirements | Progress tracking | Progress only reads evidence | Approved rule (Blueprint §7.3); assessment blueprint before item 11 |
| Information architecture | Final navigation | Three tabs and routes | Approved (PD4); detailed here (section 9) |
| Audio | Pre-A1 lessons | Sounds cannot be taught without it | Decided (D1); provider not chosen (R15, R16) |
| Curriculum + evidence + scenarios + journal | AI tutor | The tutor must know what was taught and shown | Approved order (C4) |
| Validated speech recognition | Speaking evidence | M6 | Not started |
| Tests and CI | Everything else | Everything must be verifiable | **Done** (PR #11) |
| Specialist validation of Pre-A1 sounds, register labels, grammar-to-level assignment | Publishing that content | Map §15.1 (high priority) | Not arranged [Open → FQ10] |

### 13.2 Stages (Step 9.2)

Tarjeta 04.5's thirteen stages, mapped to Blueprint §14 items. "Done" means merged to `main` and verified in this task.

| # | Card stage | Blueprint items | Status (25 Nov 2026) |
|---|---|---|---|
| 1 | Product foundation | Tarjeta 00, Blueprint, Tarjeta 02, **this document** | Done except this document (Needs review) |
| 2 | Educational architecture | Blueprint §2–4; Tarjeta 03 | Done (approved) |
| 3 | Curriculum development | Tarjeta 04 (map); item 10 (curriculum as data, every card mapped); item 21, 28, 29 (A2–C2 detail) | Map done; item 10 pending; B1–C2 lesson detail deferred to each phase |
| 4 | Lesson architecture | Lesson-architecture blueprint; item 12 | Pending (blueprint written before item 12) |
| 5 | Learning activities and assessments | Items 14 (production, checking), 18–20, 22, 23 | Pending |
| 6 | Progress and mastery systems | Items 1 (honest progress, **done**), 11 (evidence model), 16 (review v2), 17 (struggle help) | Item 1 done; 11, 16, 17 pending |
| 7 | Platform information architecture | PD4; item 13 (home = one step, decks to *Vocabulario*) | Decided; item 13 pending |
| 8 | Visual design system | Interface-design blueprint and illustration style guide (with item 12); warm palette (**done**, PR #11) | Partly done |
| 9 | Technical architecture | Tarjeta 02 (approved); items 6–7 (**done**); R-decisions | Mostly done; R1–R28 decided item by item |
| 10 | Initial platform development | Items 9, 12, 13, 15 | Pending |
| 11 | Content integration | Items 8 (Mexican pass), 10 (mapping), 15, 21; audio and illustration production | Pending |
| 12 | Testing and refinement | Every item (CI); unit/level checks (23); item 31 | Continuous |
| 13 | Future expansion | Phase 3 (24–28) and Phase 4 (29–31) | Later |

Phase 0 status [Verified]: items 1, 2, 3 and 5 done in PR #11; **item 4 (rate limits and security headers) not done** (Netlify deploy shows no header rules). Phase 1: item 6 done (43 unit + 16 browser tests in CI, card-id freeze, pronunciation check); item 7 done for study pages (the home page still receives all 294 deck summaries); items 8–11 pending.

### 13.3 What belongs in the first release

[Recommendation → FQ9] The Blueprint's Phase 2 "done when" (Pre-A1 to end of A2 entirely through lessons) is a large step. A smaller first release lets real learners use the lesson product sooner, without skipping any dependency or approved rule.

| Release | Contents (Blueprint items) | A learner can… | Why this cut |
|---|---|---|---|
| **Release 1: Foundations and A1** | Finish Phase 0 (4) · Phase 1 (8, 9, 10, 11) · Phase 2 items 12 (lesson player + Pre-A1), 13 (one next step, three tabs), 14 (production and tolerant checking), 15 (A1), 16 (review v2), 17 (struggle help); listening and reading **inside** A1 lessons as activities | start from zero (or skip Foundations by check), learn sounds and spelling with real audio, complete A1 through lessons, see honest *Lo entiendo / Lo uso* progress, study decks optionally | It is the smallest product that matches the approved vision end to end (lesson-first, honest evidence, audio, one next step). Nothing in it depends on later items |
| **Release 2: Everyday life** | Items 18 (listening, full), 19 (graded reading), 20 (speaking step 1), 21 (A2, then B1), 22 (scenarios), 23 (unit checks and placement) | reach the end of A2 (Blueprint Phase 2 "done when"), then B1 | Completes Blueprint Phase 2 |
| **Release 3: Personal practice** | Phase 3: 24 (settings, privacy, export, delete), 25 (journal), 26 (AI tutor), 27 (checked speech), 28 (B2) | write a journal, talk with a grounded tutor, get speaking evidence | Needs privacy, consent and provider decisions first |
| **Later** | Phase 4: 29 (C1–C2), 30 (regional varieties), 31 (finer review model, refinements) | reach C1–C2 | Content-heavy; depends on data from earlier releases |

**Waits on purpose** [Approved: Blueprint §14; C4; M6]: AI tutor, checked speech, journal (before settings and privacy exist), C1–C2, games (blueprint not written), extensive-reading library, grammar reference pages.

**Recommended next three steps after this document is approved** [Recommendation]:
1. Phase 0 item 4 (rate limits and security headers): small, independent, protects the live site.
2. Item 8 (Mexican content pass on remaining Spain-default cards): independent of everything else; ids kept.
3. The audio-system Level 3 blueprint and decisions R15/R16 (voice provider and storage), so item 9 can start; in parallel, decisions R11, R1 and R7 for items 10–11.

### 13.4 Dependencies and risks by stage (Step 9.3)

| Stage | Required decisions | Required documents | Depends on | Possible conflicts | Technical risks | Educational risks | Needs approval |
|---|---|---|---|---|---|---|---|
| **Finish Phase 0** (item 4) | Rate-limit thresholds [L] | — | — | None | Blocking legitimate users if limits too low | — | No (implementation detail) |
| **Mexican content pass** (8) | Which variant to teach where two are common (e.g. *coche/carro*) | Spain-default list (audits) | — | Pronunciation decisions still open (N5) | Changing text without changing ids | Over-correcting valid pan-Hispanic words | Addie confirms the list |
| **Audio** (9) | R15 voice provider, R16 storage; native speakers for Pre-A1 (D1) | Audio-system blueprint | 6 | PR #12 browser speech (X2) | Cost; regeneration when text changes | Robotic or non-Mexican voices; wrong minimal pairs | R15, R16 |
| **Curriculum data** (10) | R11 ids = card ids; specialist check of grammar-to-level | Curriculum blueprint for Pre-A1 and A1 in full (map gives most of it) | 6, 7 | X10 (skills per unit) | Mapping 6,697 cards by hand is long; duplicates | Mis-levelled items; missing Pre-A1 content | R11, FQ10 |
| **Evidence model** (11) | R1 tables, R7 read vs copy | Assessment and mastery blueprint (incl. M3 rubrics plan, FQ4) | 10 | PD3 vs card states (X4) | Event table growth; transaction bugs | Thresholds too strict or too lax | R1, R7, FQ4 |
| **Lesson player + Pre-A1** (12) | R3 `lesson_progress`; D2 and D3 already decided; illustration tool (FQ8) | Lesson-architecture and interface-design blueprints; illustration style guide | 9, 10, 11 | PR #12 player (FQ1) | Resume across devices; offline save failures | Lessons too long; explanation-before-practice gaps | R3, FQ1, FQ8 |
| **One next step, three tabs** (13) | — (PD4 decided) | Section 9 of this document | 12 | Blueprint §12.1 text (X1) | Redirects for `/progreso` and bookmarks | Learners losing the deck library they know | No |
| **Production + checking** (14) | Variant lists; M5 | Vocabulary and grammar blueprints (partly) | 12 | — | False negatives on valid answers | Accepting errors that matter, or punishing slips | No |
| **A1 units** (15) | — | Vocabulary and grammar blueprints | 12, 14 | — | Content volume | Using Primer paso sentences before grammar is taught | No |
| **Review v2 + struggle help** (16, 17) | Struggle threshold, review cap (starting values) | Adaptive-engine blueprint | 11, 14 | — | Reading two strength sources (R7) | Review crowding out new learning | No |
| **Listening, reading, speaking step 1** (18–20) | Recording privacy (stays on device) | Listening and speaking blueprints | 9, 12 | — | Microphone permissions across browsers | Texts above 95% coverage | Recording consent wording |
| **A2–B1, scenarios, checks, placement** (21–23) | M3 rubric design; check thresholds | Assessment blueprint (rubrics); specialist validation | 14–19 | — | — | Mis-calibrated checks show false levels | Rubrics (FQ10) |
| **Settings, privacy, journal** (24–25) | R4, R6, R9, R13, R24, R27 | Journal blueprint; privacy notice | 14, 24 | — | Sensitive personal data | Journal feedback that rewrites the learner's voice | R4, R6, R9, R13 |
| **AI tutor** (26) | R5, R17 provider, costs | AI-tutor blueprint; evaluation set | 10, 11, 22, 25 | — | Cost, latency, outages | Invented rules, off-level language, wrong corrections of regional Spanish | R5, R17 |
| **Checked speech** (27) | R18 | Speaking blueprint | 20 | — | Accuracy on learner accents | Marking valid pronunciations wrong | R18; lifts M6 |
| **B2–C2, varieties** (28–30) | CU5 applied; specialist reviewers | Curriculum blueprints per level | Phases 2–3 | — | Content volume | Stereotyped regional content; offensive material | Each level's curriculum |

---

## 14. Unresolved questions and decisions requiring approval

**All FQ0–FQ11 approved by Addie on 25 November 2026 with the recommended answers** ("approve"). The tables below keep the options for the record.

*Phase 10. Every open item in this document, in one place. Recommended answers are what this document assumes until Addie decides; none of them blocks approving the document itself.*

### 14.1 New decisions from this document

| # | Question | Options | Recommendation | Why | Blocks |
|---|---|---|---|---|---|
| **FQ0** | Approve this blueprint and its place in the hierarchy | (a) Level 2 companion: the single consolidated entry point, subordinate to Tarjeta 00 and the Blueprint, citing them; (b) replace the Blueprint; (c) reference only | **(a)** | Keeps one source of truth per topic; future tasks open this first and follow its links | Next assignment |
| **FQ1** | What happens to open PR #12 | (a) Close it and keep the branch as reference for item 12; (b) salvage parts now; (c) merge as is | **(a)** | It conflicts with 10 approved decisions (X2) and predates audio, curriculum and evidence; its content can still be reviewed as drafts | Item 12 |
| **FQ2** | Small documentation fixes | Update Blueprint §12.1 to the three tabs (X1); update `SOBREMESA_PROJECT_STATUS.md` labels for PR #11 choices and Tarjeta 02 (X7) | **Do both** in a tiny docs PR after approval | Stops future readers following superseded text | Nothing |
| **FQ3** | Skills per unit (X10) | All four as objectives; three as objectives plus the fourth as practice; three | **All four present; objectives with evidence in at least three; the fourth (usually speaking, while M6 applies) as practice** | Satisfies Blueprint §3.3 and map §10.4 together | Item 10 validator |
| **FQ4** | Tarjeta 04.5's five states (X4) | Map onto the seven stages (section 8.1), keep four learner labels, show retention as "Still strong"; or add a fifth visible label | **Map; no new label** | Avoids a fourth vocabulary for the same thing; PD3 stays a standing recommendation | Item 11 |
| **FQ5** | Grammar reference pages (section 5.1) | Read-only page per grammar point in *Vocabulario*, later; or none | **Later, only if learners ask** | Useful for review without a new destination; not needed for release 1 | Nothing now |
| **FQ6** | Glossary of grammatical terms per level in the curriculum data, so the validator flags a term used before it is explained (section 6.4) | Yes / no | **Yes**, at item 10 | Enforces "no unexplained terminology" automatically | Item 10 |
| **FQ7** | Add "error correction" to the activity catalogue (section 7.2) | Add as proposed (choosing the error = recognition; typing the fix = productive evidence for the target concept); or leave out | **Add** | Targets transfer errors explicitly; PR #12 already prototyped it | Item 14 |
| **FQ8** | Illustration generation tool, licence and review step (section 10.3) | Choose during the illustration style guide | **Decide in the style guide before item 12**; every image reviewed for cultural accuracy and artefacts | Approved direction (generated) needs a concrete process | Item 12 |
| **FQ9** | Release cut (section 13.3) | Release 1 = Foundations + A1 through lessons; or wait for the full Blueprint Phase 2 | **Release 1 as proposed** | Smallest release that is fully lesson-first and honest | Planning only |
| **FQ10** | Arrange specialist validation (map §15.1 high priority) | Who reviews Pre-A1 sounds and recordings, register labels, grammar-to-level, checks and rubrics, and when | **Find a Mexican-Spanish phonetician / ELE teacher before items 9–10** | Required before publishing that content | Items 9, 10, 12, 23 |
| **FQ11** | The smaller recommendations in this document | Topic filter on *Tu camino* (9.2); one *Saved* list in Journal (9.3); achievements = evidence milestones, no badges or points (9.4); time spent shown weekly and small (8.3); no single-skill courses (5.1); "Today I have 5 minutes" link (2.3); at most three taps to a lesson (9.5); translation used only for short contrast sentences (7.2); motion ≤200 ms (10.2); palette tuning (10.1) | **Approve as a set**, or name any to change | Each solves a named problem without a new destination or system | Their build items |

### 14.2 Decisions carried from earlier documents (still open)

| Id | Decision | Source | When it is needed |
|---|---|---|---|
| PD3 | Five learning states ↔ seven stages | Tarjeta 02 §13.1 | Item 11 (see FQ4) |
| M4, M5, M7, M8 | Coverage 95/98%; accents when they are the objective; log interleaving; keep stage order | Tarjeta 03 §11 | Standing recommendations; confirm when convenient |
| R1, R3–R7, R9–R28 | Technical decisions (tables, read vs copy, ids, time zone, merge on sign-in, providers, privacy) | Tarjeta 02 §21 | Each at its build item (section 13.4) |
| N5 | Pronunciation guides: *pijama*, *mexica*, *gmail*, case number reading | `SOBREMESA_PROJECT_STATUS.md` | With item 8 |

### 14.3 Unknowns that need checking, not deciding

- How many real learners and how much saved progress exist in the production database (not inspected). Matters for items 11 and 24.
- Firebase sign-in, real saving and progress merge on the live site were never verified from the build environment (audit §27). A manual check by Addie, or a browser session with access, closes this.
- Browser (e2e) tests were not re-run in this task; they passed in CI on PR #11.
- External references (CEFR 2001/2020, PCIC, RAE *Ortografía*) were cited by the map without being consulted in that task (map §17.2.3); still to be verified by a specialist.

### 14.4 Completion check (Tarjeta 04.5 completion criteria)

| Criterion | Where | Status |
|---|---|---|
| Product identity clearly defined | §1, §0.4 | Completed (Approved 25 Nov) |
| Educational structure established | §4, §5 | Completed (Approved 25 Nov) |
| Lesson experience defined | §6 | Completed (Approved 25 Nov) |
| Practice and mastery systems specified | §7, §8 | Completed (Approved 25 Nov) |
| Navigation and platform organisation established | §9 | Completed (Approved 25 Nov) |
| Visual direction documented | §10 | Completed (Approved 25 Nov) |
| Existing website evaluated against the intended product | §11 | Completed; live site checked through Netlify and the same commit run locally (11.1) |
| Reusable and replaceable components identified | §11.3, §11.4, §12 | Completed (Approved 25 Nov) |
| Realistic development roadmap | §13 | Completed (Approved 25 Nov) |
| All unresolved decisions documented | §14 | Completed |
| Nothing implemented | — | Confirmed: only this document, `docs/README.md` and `SOBREMESA_PROJECT_STATUS.md` changed; no code, content, database, design or deploy |

**Next assignment:** not started. It waits for Addie's review of this document (Tarjeta 04.5 final instruction).
