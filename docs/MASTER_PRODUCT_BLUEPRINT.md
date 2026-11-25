# Sobremesa — Master Product Blueprint

**Level 2 document.** It defines the whole product and must respect [Tarjeta 00](TARJETA_00.md) (Level 1). Specialised blueprints (Level 3) expand single sections of it and must not contradict it.

**Status:** Approved by Addie, 24 November 2026 (sections 1–8 and 9–14, including decisions D1–D3).
**Date:** 24 November 2026
**Sources:** Tarjeta 00; the earlier English permanent rules; the audit [`SOBREMESA_PROJECT_AUDIT.md`](../SOBREMESA_PROJECT_AUDIT.md) and Addie's decisions in it; the [reconciliation](TARJETA_00_RECONCILIATION.md), whose recommendations this blueprint adopts.

**What this document is not.** It is not a build request and does not change the app. It is the plan the build is checked against. Technical requirements and architecture are detailed in Tarjeta 02, which builds on this blueprint; where the two touch, this blueprint sets *what* and *why*, Tarjeta 02 sets *how*.

## Contents

1. [Vision and who Sobremesa is for](#1-vision-and-who-sobremesa-is-for)
2. [How the product fits together: the three systems](#2-how-the-product-fits-together-the-three-systems)
3. [Curriculum, Pre-A1 to C2](#3-curriculum-pre-a1-to-c2)
4. [The learning path](#4-the-learning-path)
5. [Lessons and activity types](#5-lessons-and-activity-types)
6. [Vocabulary and grammar](#6-vocabulary-and-grammar)
7. [Measuring progress and mastery](#7-measuring-progress-and-mastery)
8. [Review and retention](#8-review-and-retention)
9. [Audio, pronunciation, listening and speaking](#9-audio-pronunciation-listening-and-speaking)
10. [Reading, writing and the journal](#10-reading-writing-and-the-journal)
11. [The AI tutor and its limits](#11-the-ai-tutor-and-its-limits)
12. [The app experience and visual identity](#12-the-app-experience-and-visual-identity)
13. [Technical setup and data](#13-technical-setup-and-data)
14. [Build phases](#14-build-phases)

---

## 1. Vision and who Sobremesa is for

### 1.1 Mission

Sobremesa takes an adult from no Spanish at all to understanding, thinking and communicating independently in **Mexican Spanish**, across the full CEFR range **Pre-A1 to C2**.

The name is the goal: *la sobremesa* is the unhurried conversation that stays at the table after a meal. Success means a learner can take part in that conversation, not that they finished a set of cards.

### 1.2 Who it is for

Adults who:
- work long hours and have short, irregular windows to study;
- may find it hard to concentrate, or get overwhelmed by too much at once;
- miss days, sometimes weeks, and need to come back without guilt;
- want real Mexican Spanish for family, partners, friends, travel, work or living in Mexico.

### 1.3 What "success" means

A learner at each level can do what that level promises (section 3), shown by evidence across listening, reading, speaking and writing (section 7), and still can weeks later (section 8).

Not success: points, streak length, lessons ticked off, cards flipped, or time spent in the app.

### 1.4 Product principles

These turn Tarjeta 00 into product choices. When a design question comes up, these decide it.

| # | Principle | In practice |
|---|---|---|
| P1 | **Lessons are the centre, not cards** | The main path is lessons. The 6,697 existing cards become the vocabulary and sentence bank lessons draw from. Word decks stay openable in a secondary area (Addie, 24 Nov). |
| P2 | **The app manages the learning** | One recommended next step. The learner never has to choose from hundreds of decks or manage a review queue. |
| P3 | **Foundations first** | Sounds, letters and reading come before sentence building (Pre-A1). Nothing is required before it has been taught. |
| P4 | **Evidence, not completion** | Mastery is earned by independent use over time, judged separately for understanding and producing. Multiple choice never counts toward mastery (Addie, 24 Nov). |
| P5 | **Mexican by default, variation labelled** | Mexican vocabulary, pronunciation and usage; other varieties named and introduced later; valid regional Spanish never marked wrong. |
| P6 | **Calm, never punishing** | Streaks pause, never reset (Addie, 24 Nov). No guilt messages, no punitive notifications, no growing backlog. |
| P7 | **Simple outside, complete inside** | The interface stays quiet; the curriculum, evidence and scheduling behind it are thorough. |
| P8 | **Every feature solves a learning problem** | Nothing is added because other language apps have it. |

### 1.5 Where we start from

Sobremesa today is a working flashcard app (audit, 24 Nov): 6,697 cards in 294 decks across five levels, a six-box Leitner scheduler, saved progress in Postgres, Firebase accounts, and nine beginner grammar rule panels. There are no lessons, no audio, no curriculum model, no production exercises and no reliable mastery. The blueprint keeps everything that works, including every card id and every learner's saved progress, and builds the lesson-centred product around it.

---

## 2. How the product fits together: the three systems

Tarjeta 00 §5 requires three systems that work together but are never confused. Every feature belongs to one of them.

```
 SYSTEM 1  What is taught          SYSTEM 2  How it is taught          SYSTEM 3  How learning is measured
 ───────────────────────          ─────────────────────────          ──────────────────────────────────
 Levels → Units → Objectives       Lessons → Activities                Evidence → Stage → Mastery
 Concepts + prerequisite links     (each activity points at the        (per learner, per concept,
 Teaching sequence                  objectives and concepts it serves)   receptive and productive)
          │                                   │                                     │
          └──────── sets the goals ───────────┴──── produces evidence ──────────────┘
                                                                                    │
                    Review engine and next-step chooser read all three ◄────────────┘
```

### 2.1 System 1: Curriculum (what is taught)

| Part | What it is | Example |
|---|---|---|
| **Level** | Pre-A1, A1, A2, B1, B2, C1, C2 | A1 |
| **Unit** | A themed block of lessons with a can-do goal | "En el café: order food and drink politely" |
| **Objective** | One thing the learner will be able to do, written as a can-do statement, with the skill(s) it targets | "Ask for something politely with *¿Me da…?* (speaking, listening)" |
| **Concept** | The smallest teachable piece. Kinds: *sound*, *letter / spelling pattern*, *word sense*, *phrase or chunk*, *grammar point*, *communicative function*, *culture point* | the sound /r/ in *pero*; *mesero* "waiter"; *¿Me da…?*; gender of nouns |
| **Prerequisite link** | Concept B needs concept A first | *estar + gerundio* needs *estar* present and the gerund ending |

Rules:
- Every concept has one home level and unit where it is first taught, and can return in later units.
- Every existing card maps to a **word-sense** or **phrase** concept and keeps its card id as that concept's id, so saved progress carries over. Grammar drill cards map to their grammar point.
- The curriculum is data, kept apart from interface code (Tarjeta 00 §14; existing practice).
- Only validated curriculum content is a source of truth, including for the AI tutor.

### 2.2 System 2: Teaching (how it is taught)

| Part | What it is |
|---|---|
| **Lesson** | A short, resumable sequence of activities serving one to three objectives (section 5). |
| **Activity** | One interaction of a defined type (section 5.3) that targets specific concepts. |
| **Teaching assets** | Explanations, examples, illustrations, audio, dialogues, reading passages. |

One objective can be taught by several activities and lessons without changing the objective. Teaching may vary (pace, examples, tutor conversation); the objective may not.

### 2.3 System 3: Assessment (how learning is measured)

| Part | What it is |
|---|---|
| **Evidence record** | One observed attempt: learner, concept, skill, activity type, result, whether help was used, time. Append-only. |
| **Stage** | Where the learner is with a concept, on the seven-stage scale (section 4.2). |
| **Mastery** | Two separate states per concept: receptive and productive (section 7). |
| **Retention** | Whether mastery still holds after spaced gaps (section 8). |

Completing a lesson creates evidence; it is never mastery by itself.

### 2.4 What reads all three

- **Next-step chooser** (section 4.4): picks the one recommended next thing.
- **Review engine** (section 8): decides what comes back and in what form.
- **AI tutor** (section 11, part 2): personalises within the curriculum. Built only after Systems 1 and 3 exist (Addie, 24 Nov).

---

## 3. Curriculum, Pre-A1 to C2

### 3.1 Level promises

Each level ends with what the learner can do, across all four skills. The can-do statements follow the CEFR and are written for Mexican everyday life. The Pre-A1 → C2 curriculum blueprint (Level 3) lists every unit and objective.

| Level | By the end, the learner can… | Vocabulary focus (Tarjeta §2) |
|---|---|---|
| **Pre-A1 — Foundations** | read aloud and write any simple Spanish word correctly; hear and say every Spanish sound; recognise familiar words with pictures; greet, thank, and say goodbye | letters, sounds, familiar words, first vocabulary |
| **A1 — Survival** | introduce themselves; ask and answer simple questions about people, places, food, time and numbers; order, buy and ask the way with set phrases; understand slow, clear speech on familiar topics | everyday vocabulary and fundamental expressions |
| **A2 — Everyday life** | talk about routines, family, past weekends and plans; handle shops, transport, appointments and simple phone calls; read short messages and notices | familiar situations and personal experiences |
| **B1 — Independent** | hold a conversation on familiar topics without preparation; tell a story in the past; explain plans, opinions and reasons; deal with most travel and daily situations in Mexico | independent conversations and varied topics |
| **B2 — Confident** | follow natural-speed speech and TV; argue a point; handle work conversations, complaints and negotiations; read articles; write clear emails | abstract, professional, idiomatic |
| **C1 — Fluent** | use Spanish flexibly for social, academic and professional purposes; understand implicit meaning, humour and register; write well-structured long texts | sophisticated, nuanced, specialised |
| **C2 — Mastery** | understand virtually everything heard or read; express themselves precisely, with stylistic control and figurative language; recognise regional and stylistic variation | lexical precision, figurative language, stylistic variation |

### 3.2 Pre-A1 in detail

Pre-A1 is its own stage, not a beginner vocabulary set (Tarjeta §3). It assumes nothing, including that knowing the English alphabet helps with Spanish sounds. Proposed units:

| Unit | Content | Mexican-Spanish notes |
|---|---|---|
| 1. The five vowels | *a e i o u*: short, pure, never "glided" like English | |
| 2. The alphabet | letter names, upper and lower case, *ñ* | *ch* and *ll* are taught as letter pairs, not separate letters |
| 3. Familiar consonants | *f, l, m, n, p, s, t, k* and others close to English | |
| 4. Different consonants | *b = v*, soft *d*, tapped *r* vs trilled *rr*, *j / g* before e and i, silent *h*, *ll = y*, *ñ*, *qu*, *gu / gü* | *c* before e/i and *z* sound like *s* (*seseo*); *ll* and *y* sound the same; *x* in *México, Oaxaca* sounds like *j* |
| 5. Syllables and stress | splitting words into syllables; where the stress falls; what the written accent does | |
| 6. Reading words | decoding unfamiliar words aloud from spelling alone | |
| 7. Writing words | spelling from sound; accents; *¿ ¡* | |
| 8. First words with pictures | familiar nouns met through illustrated scenes (café, market, home) | Mexican words first (*jugo*, *carro*, *celular*) |
| 9. Very basic social expressions | *hola, buenos días, gracias, por favor, de nada, adiós, con permiso* | *mande* and *¿qué onda?* labelled for register |

Pre-A1 needs audio from the first lesson. A short check lets learners who already read Spanish skip ahead (section 4.5).

### 3.3 The four skills and culture run through every level

Every unit has objectives in listening, reading, speaking and writing, not only vocabulary and grammar. Culture is taught inside units (how to greet a neighbour, how to order at a *fonda*, *usted* with an elder, *ahorita*'s many meanings), not as a separate track.

### 3.4 Mexican Spanish and other varieties

- **Default:** Mexican vocabulary, pronunciation (central Mexican as the base model), usage and formality: *ustedes* for "you all"; *usted* for respect; *vosotros* and *vos* not taught for production.
- **Labelled:** every regional word or expression carries its region (e.g. *chamba* "Mexico, informal"; *coche* "Mexico uses *carro*; *coche* is common in Spain and parts of Mexico").
- **Introduced later:** other varieties for recognition from B1 (*vosotros* in reading and listening from B2; Spain, Caribbean, Rioplatense contrasts at B2–C1). The existing Spain-vs-Mexico contrast deck maps here, not into the beginner path.
- **Never marked wrong:** a valid form in any major variety is accepted, with a note if it is not Mexican.

### 3.5 Mapping today's five levels

Today's levels are labels on decks, not CEFR levels. Proposed approximate mapping, confirmed item by item in the curriculum blueprint:

| Today | Approximate CEFR | Notes |
|---|---|---|
| — | **Pre-A1** | New; does not exist yet |
| Primer paso | A1 | Its 312 full-sentence cards are used as reading and listening exposure until their grammar is taught |
| Segundo paso | A1–A2 | Core vocabulary by topic |
| Tercer paso | A2–B1 | |
| Cuarto paso | B1–B2 | Idioms, sayings and formal vocabulary; some items are C1 |
| Profesional | B1–B2, workplace | A **domain track** that runs alongside the main path from B1, not a level after Cuarto paso |
| — | **C1, C2** | Need new content; planned in later phases |

No card is deleted or renamed. Cards are mapped to concepts and objectives.

---

## 4. The learning path

### 4.1 One guided path

The learner follows one path: level → unit → lesson. The app decides the order using prerequisites, so nothing is required before it has been taught (Tarjeta §7). Free exploration stays possible (word decks, earlier lessons), but is never needed.

### 4.2 The seven stages

Every concept moves through the seven stages of Tarjeta §2. The stage is per learner and per concept, and for stages 5–7 it is tracked separately for receptive and productive skills.

| Stage | What it means | What moves a concept here | Counts toward mastery? |
|---|---|---|---|
| 1. Introduction | The learner has met it | Seen in an explanation, picture, dialogue or reading | No |
| 2. Comprehension | Understands what it is and how it works | Quick check right after the explanation | No |
| 3. Recognition | Can pick it out when shown | Multiple choice, matching, picking a picture or sound | No |
| 4. Guided practice | Can use it with support | Any answer given with a hint, word bank, model, translation or slowed audio | No |
| 5. Independent retrieval | Can recall it without support | Typed or spoken recall with no options and no help | Yes |
| 6. Contextual application | Can use or understand it in real language | Understood in listening or reading; used in a sentence, writing, journal or conversation | Yes |
| 7. Demonstrated mastery | Holds up over time | Stages 5–6 met repeatedly across spaced reviews (section 7) | Is mastery |

Learners see a calm, plain-language version (section 7.5), not this table.

### 4.3 Prerequisites and what a lesson may ask for

- A lesson may **expose** the learner to anything level-appropriate (e.g. a dialogue containing a past tense), with support.
- A lesson may **require recognition** only of concepts already introduced.
- A lesson may **require production** only of concepts that have reached stage 4 or above, with all their prerequisites at stage 3 or above.
- AI-generated or tutor activities follow the same rule (Tarjeta §7, §11).

### 4.4 The one recommended next step

The home screen shows one thing to do next. The chooser picks, in order:
1. An unfinished lesson (resume where it stopped).
2. A short review, if items are due and the learner has not reviewed recently. Review is folded into the start of lessons where possible, so it rarely appears alone.
3. A remediation step, if recent evidence shows a struggle (section 4.6).
4. The next lesson on the path.

It fits the session length the learner chose (short ≈ 5 minutes, standard ≈ 15, long ≈ 30; exact values set with the settings work). Other options are reachable but secondary.

### 4.5 Placement and skipping ahead

- A short optional check at the start lets a learner who already reads Spanish skip Pre-A1, and later a placement test can place them at a higher unit.
- Skipped concepts are marked "assumed known", not mastered. If later evidence shows a gap, the app offers the missing lesson; nothing is locked.
- Existing learners' card progress is carried over as review strength and recognition evidence, not as mastery.

### 4.6 When a learner struggles

Tarjeta §7: look for the missing earlier knowledge; never just repeat the question.

1. Repeated errors on a concept (for example three misses across two sessions) mark it as a struggle.
2. The app checks that concept's prerequisites, starting with the weakest by evidence.
3. It offers a short refresher (a two- to three-minute mini-lesson) on that prerequisite, then returns to the original concept with a fresh activity, not the same question.
4. If no prerequisite is weak, it re-teaches the concept with a different explanation and examples (System 2 varies, the objective does not).
5. Error patterns are recorded (e.g. gender agreement, *ser/estar*) so review and, later, the tutor can target them.

### 4.7 Pausing, resuming and coming back

- Every activity saves on completion. Leaving mid-lesson resumes at the same activity, on any device.
- After a long break, the next step starts with a short, gentle refresh of what was last learned, never a pile of overdue reviews (section 8.5).
- Streaks pause and never reset (Addie, 24 Nov). No reminders that shame.

---

## 5. Lessons and activity types

### 5.1 What a lesson is

A lesson is short (3–10 minutes), serves one to three objectives, and can be paused after any activity. A standard session is one or two lessons; a long session chains more.

### 5.2 Lesson shape

The default shape follows the seven stages. Not every lesson uses every step; Pre-A1 sound lessons and grammar lessons have their own variants (defined in the lesson architecture blueprint).

| Step | Purpose | Typical activities |
|---|---|---|
| 0. Warm-up | Bring back due items related to today's topic | 2–4 mixed review activities |
| 1. Introduce | Meet the new language in context | Illustrated scene, short dialogue with audio, explanation |
| 2. Understand | Check the explanation landed | One or two quick comprehension questions |
| 3. Recognise | Notice and pick out the new items | Matching, picture choice, listen-and-choose |
| 4. Guided practice | Use it with support | Fill a gap from a word bank, build a sentence from tiles, repeat after audio |
| 5. Independent | Use it without support | Type or say the word, translate a short sentence, answer a question |
| 6. Apply | Use it in real language | Short reading or listening, a scenario line, write your own sentence |
| 7. Wrap-up | Say what was learned; what comes back and when | One-screen summary, no score pressure |

### 5.3 Activity catalogue

Every activity type has a stated purpose and produces a defined kind of evidence. The table is the contract between System 2 and System 3.

| Activity | Skill | Stage evidence | Receptive / productive | Counts toward mastery |
|---|---|---|---|---|
| Explanation with examples | — | 1 | — | No |
| Comprehension check | Reading | 2 | Receptive | No |
| Multiple choice / matching / picture choice | Reading or listening | 3 | Receptive | **No** (Addie, 24 Nov) |
| Listen and choose | Listening | 3 | Receptive | No |
| Word bank gap-fill, sentence tiles | Writing | 4 | Productive | No |
| Repeat after audio | Speaking | 4 | Productive | No |
| Type the meaning (Spanish → English, no options) | Reading | 5 | Receptive | Yes |
| Type the Spanish (English or picture → Spanish) | Writing | 5 | Productive | Yes |
| Dictation (hear → type) | Listening + spelling | 5 | Receptive and productive | Yes |
| Say the word or sentence (speech checked) | Speaking | 5 | Productive | Yes, once speech checking is reliable |
| Graded reading with questions | Reading | 6 | Receptive | Yes |
| Listening passage with questions | Listening | 6 | Receptive | Yes |
| Write your own sentence (with target item) | Writing | 6 | Productive | Yes |
| Scenario / conversation turn | Speaking or writing, plus listening | 6 | Both | Yes |
| Journal entry using target items | Writing | 6 | Productive | Yes |
| Self-graded flashcard ("Got it / Again") | — | Review only | — | **No**: a self-report, not observed recall |

Any activity answered with help (hint, translation, word bank, slowed or repeated audio, a model to copy) records stage 4 evidence, whatever its type (Tarjeta §8).

### 5.4 Feedback

- Every wrong answer gets a short reason at the learner's level, not just the right answer ("*la* mesa: *mesa* is feminine; most nouns ending in *-a* are").
- Accent-only and small spelling slips are accepted with a gentle note, except in Pre-A1 spelling activities, where spelling is the objective.
- Valid regional forms are accepted with a note (section 3.4).

### 5.5 Where today's features go

| Today | In the blueprint |
|---|---|
| Deck library on the home page | Moves to a secondary "Vocabulary" area; decks stay openable (Addie, 24 Nov) |
| Flashcard and multiple-choice study screen | Becomes two activity types in the catalogue and the deck-study mode in the Vocabulary area; moves to the warm palette (Addie, 24 Nov) |
| Grammar rule panels (`LessonPanel`) | Become explanation steps in grammar lessons |
| Six-box scheduler | Kept as the starting point of the review engine; box number shown as review strength (section 8) |

---

## 6. Vocabulary and grammar

### 6.1 Vocabulary

**Unit of learning:** a word *sense*, not a spelling. *café* "coffee" and *café* "brown" are separate concepts (as the cards already are).

Each vocabulary concept carries:
- the Spanish form(s), gender and plural for nouns, and the masculine/feminine pair where it exists (*el/la doctor/a*);
- meaning, part of speech, CEFR level and unit;
- register and region labels (section 3.4);
- natural combinations (*tomar un café*, *hacer la tarea*), at least one example in context, and its word family where useful (*trabajar, trabajo, trabajador*);
- an illustration for concrete, picturable words; audio (section 9).

**How words are taught:** inside lessons, in illustrated scenes and dialogues, then practised across activity types (section 5.3). Not through endless drills. Word decks remain a self-study option, not the path.

**How much:** vocabulary is a large part of every level, not only A1–A2 (Tarjeta §2). Early levels lead with words: Pre-A1 and A1 objectives teach a strong base of concrete, high-frequency words before asking the learner to build sentences from them. The audit found *Primer paso* inverted (312 sentence cards, 84 nouns); in the path, those sentences become listening and reading exposure until their grammar is taught.

**Selection:** frequency in Mexican Spanish and usefulness in the unit's situations decide what is taught when. The vocabulary blueprint sets per-level targets.

**Existing content:** all 6,697 cards are kept and mapped to concepts by id. Known Spain-default items (*billete*, *ascensor*, *almuerzo* as "lunch", Spain-flavoured examples) are corrected in the Mexican content pass without changing ids.

### 6.2 Grammar

**Unit of learning:** a grammar point (e.g. "present tense of regular *-ar* verbs", "*ser* vs *estar* for location"). Each has prerequisites, an explanation written for the learner's level, examples, common errors, and the activity types that practise it.

**How grammar is taught:** introduced through examples in context first, then explained, then practised from recognition to free use. Learners are never asked to produce a structure that has not been taught (Tarjeta §2, §7).

**Proposed sequence** (the grammar blueprint orders it exactly and links prerequisites):

| Level | Grammar points |
|---|---|
| Pre-A1 | None taught formally. Noticing *el / la* with nouns, *es* and *hay* as fixed chunks |
| A1 | Gender and number; articles; adjective agreement; subject pronouns (*tú, usted, ustedes*); *ser*, *estar*, *tener*, *ir*; present tense regular verbs and common irregulars; *ir a* + infinitive; *gustar*; questions and negation; possessives and demonstratives; *hay* |
| A2 | Stem-changing verbs; reflexive verbs; direct and indirect object pronouns; preterite; imperfect (introduction); *estar* + gerund; comparatives; *por / para* basics; affirmative commands (*tú, usted*) |
| B1 | Preterite vs imperfect; present perfect; future and conditional; present subjunctive (wishes, advice, emotions); negative commands; relative clauses; double object pronouns |
| B2 | Imperfect subjunctive; *si* clauses; perfect tenses; passive and impersonal *se*; subjunctive in adverbial clauses; reported speech |
| C1 | Full subjunctive range and sequence of tenses; register shifts; discourse markers; nominalisation |
| C2 | Stylistic and regional grammatical variation; literary tenses for recognition; figurative and rhetorical structures |

**Mexican usage notes** built into the grammar: the preterite is preferred for recent completed actions where Spain often uses the present perfect (*¿Ya comiste?*); *ustedes* is the only plural "you"; diminutives (*ahorita, cafecito*) are taught with their social meaning; *le* as an intensifier (*ándale, órale*) is taught as Mexican usage.

**Existing content:** the nine Primer paso grammar decks (144 drill cards, rule panels) map to A1 grammar points and become the first grammar lessons.

---

## 7. Measuring progress and mastery

### 7.1 Evidence

Every attempt in an activity that targets a concept writes one evidence record (section 2.3). Records are append-only and are never rewritten, so mastery can always be recalculated if the rules change. Extra passes and immediate re-runs of the same items are recorded as practice and do not count as spaced successes.

### 7.2 Receptive and productive mastery

Each concept has two mastery states (Tarjeta §8):

| | Receptive mastery | Productive mastery |
|---|---|---|
| Means | Understands it when heard or read | Can produce it unaided, correctly |
| Evidence types that count | Type the meaning, dictation, graded reading, listening passage, scenario (understanding the other side) | Type the Spanish, dictation (spelling), say it, write your own sentence, scenario (own turn), journal |
| Never counts | Multiple choice, matching, picture choice, anything answered with help, self-graded flashcards | Same |

### 7.3 Proposed mastery rule

Starting values, to be tuned with real data in the assessment blueprint:

A concept is **mastered** (receptive or productive, judged separately) when the learner has:
1. at least **three independent successes** of that kind;
2. spread over **at least three different days, spanning at least seven days** (never one sitting; Addie, 24 Nov);
3. from **at least two different activity types** of that kind;
4. and the most recent attempt of that kind was a success.

Different concept kinds apply the rule to suitable activities: a *sound* is mastered productively through pronunciation activities and receptively through listening discrimination; a *grammar point* through sentences that use it, across several different words.

**Not every concept needs productive mastery.** Many B2–C2 words are learned for understanding only. Each objective states whether it requires receptive, productive or both, and level completion is judged against those requirements.

### 7.4 Losing mastery

If a mastered concept is failed independently in a later review, it returns to stage 6 (application) and must be shown again across a spaced review. Nothing is reset to zero; earlier evidence stays.

### 7.5 What the learner sees

Simple, encouraging, honest. No raw numbers by default.

| Internal | Shown to the learner |
|---|---|
| Stages 1–2 | *Nuevo* (new) |
| Stages 3–4 | *Practicando* (practising) |
| Receptive mastery | *Lo entiendo* (I understand it) |
| Productive mastery | *Lo uso* (I can use it) |

Level progress is shown as "can-do" statements ticked off by evidence, plus how much of the level's vocabulary is understood and usable. Mastery that came from carried-over card progress is never shown as earned.

### 7.6 Checks

End-of-unit checks and level checks are short sets of independent activities across all four skills. They add evidence and confirm level promises; they never lock content or punish.

---

## 8. Review and retention

### 8.1 What review is for

Review keeps learned concepts alive until they are mastered and stay mastered. It supports the curriculum and never replaces it (Tarjeta §10). It is not a flashcard queue.

### 8.2 What is scheduled

The review engine schedules **concepts**, separately for receptive and productive strength. For each, it weighs (Tarjeta §10):
- the date of last practice and the gap since;
- correct and incorrect answers;
- whether help was needed;
- whether recall was independent;
- whether the concept was used in different contexts and activity types;
- recurring error patterns;
- retention after several days;
- receptive vs productive strength.

### 8.3 How intervals adapt

- Start from today's six rest intervals (10 minutes, 1, 3, 7, 16, 40 days) so existing progress keeps its meaning.
- An independent success lengthens the interval; a success with help keeps it about the same; a miss shortens it.
- Intervals lengthen faster for receptive than for productive strength.
- The existing box number becomes **review strength**, shown only in the Vocabulary area.
- A specialised blueprint may later replace the six steps with a finer model; it must keep reading existing data.

### 8.4 How items come back

Due concepts return through **varied activities**, not as cards: a word due for productive review might return as "type the Spanish" one time and "write your own sentence" the next; a receptive item might come back inside a listening or reading passage. The engine prefers the weaker skill and an activity type not used last time.

Most review is folded into lesson warm-ups (section 5.2) and into readings and scenarios that reuse known items. A stand-alone review appears as the next step only when needed (section 4.4). Deck study in the Vocabulary area also feeds review strength, but self-graded answers never count toward mastery.

### 8.5 Never overwhelming

- Each session holds a small, capped number of review items, matched to session length.
- After a break, overdue items are reprioritised (most important and most at risk first), not stacked into a backlog. The learner never sees "312 reviews due".
- No guilt: the app never says items were "lost" or "forgotten" because a day was missed.

### 8.6 Retention as evidence

A mastered concept answered correctly and independently after a long gap (two weeks or more) is recorded as retention evidence. Level checks look at retention, not only first mastery.

---


## 9. Audio, pronunciation, listening and speaking

### 9.1 Why audio comes first

Pre-A1 cannot be taught without sound, and the guided path starts at Pre-A1 (section 3.2). Written respellings help (all 6,697 were corrected to Mexican rules in PR #5) but cannot teach vowel quality, the soft *b* and *d* between vowels, or the tapped *r*. Audio is therefore the first new capability after Phase 0 (Addie, 24 November), and the guided path does not open without it.

### 9.2 Audio standard

| Requirement | Standard |
|---|---|
| Variety | Mexican Spanish, central Mexican pronunciation as the base; other accents only where a lesson teaches them (B2+), labelled |
| Quality | Native recordings or high-quality natural synthetic speech (Tarjeta §4). No robotic or Spain-accented voices |
| Coverage | Every lesson item, every vocabulary concept, every example sentence used in a lesson, every dialogue and listening passage |
| Speeds | Natural speed, plus a slower version that keeps natural sounds (not stretched robot speech); natural speed only from B1 listening checks |
| Controls | Play, replay, slow; replaying or slowing marks the answer as "with help" (section 5.3) |
| Voices | Several consistent voices (male, female, different ages) so learners hear variety; the same character keeps the same voice |
| Text match | Audio is generated or recorded from the exact text shown; a change to the text marks its audio for regeneration |
| Review | A sample of every batch is checked by ear for accent, stress and naturalness before it ships |

**Sources** (decided by Addie, 24 November; section 14.4 D1): native recordings for the Pre-A1 sound lessons and minimal pairs (where every detail matters), and high-quality Mexican Spanish synthetic voices for the large vocabulary and sentence bank, with sample review. Audio is produced ahead of time and stored as files, never generated while the learner waits.

### 9.3 Pronunciation teaching

Pre-A1 units 1–7 (section 3.2) teach the sound system step by step: hear it, see how it is spelled, compare it with English, say it, check it. Each later lesson includes a short pronunciation point when new words bring a new pattern. The written respelling stays as a support, shown on request after Pre-A1, so learners read Spanish spelling rather than depend on the respelling.

### 9.4 Listening

| Level | Listening activities |
|---|---|
| Pre-A1 | Tell sounds apart (*pero / perro*), hear a word and pick the spelling, dictation of single words |
| A1–A2 | Short slow dialogues in everyday places, listen-and-answer, dictation of short sentences |
| B1 | Natural-speed conversations, voice messages, announcements, stories |
| B2+ | Radio-style, interviews, TV-style scenes, overlapping speech, labelled regional accents |

Listening passages use known vocabulary (as with reading, section 10.1) and record receptive evidence for each target concept.

### 9.5 Speaking

Built in two steps, so no speaking activity counts as evidence before it can be checked reliably:

1. **Listen, record, compare.** The learner records themselves and plays it back next to the model. Practice only; no mastery evidence. Recordings stay on the device unless the learner chooses otherwise.
2. **Checked speech.** Speech recognition checks words and sentences. It counts as productive evidence only after it has been tested on Mexican Spanish speech and on learner accents with acceptable accuracy, and it never marks a valid regional pronunciation wrong. Pronunciation feedback names one fixable thing at a time.

Scenario turns (section 5.3) can be spoken or typed; spoken turns count once step 2 is in place.

---

## 10. Reading, writing and the journal

### 10.1 Graded reading

- **Pre-A1:** reading single words and short labels aloud (decoding).
- **A1–A2:** short texts (messages, menus, signs, short stories) built from known vocabulary.
- **B1+:** longer stories, articles and real-world texts, with a growing share of new words learned from context.
- Target: readers know about 95% of the words in a passage before reading it; the rest are glossed on tap. Tapping a gloss is recorded as help.
- Reading questions check meaning, not word-spotting. Correct answers record receptive evidence for the concepts in the passage.
- Texts show Mexican life: neighbourhoods, markets, family, work, food, festivals, with regional notes.
- Today's 1,253 full-sentence cards become a source of example sentences and short reading items once their grammar is taught.

### 10.2 Writing

Writing grows in steps:

| Step | Activity | Level |
|---|---|---|
| 1 | Copy and spell single words, with accents and *ñ* | Pre-A1 |
| 2 | Type a word or short phrase from a picture or English prompt | A1 |
| 3 | Build a sentence from tiles, then without tiles | A1–A2 |
| 4 | Write a sentence of your own using a target word or structure | A2 |
| 5 | Short messages and emails for a situation | A2–B1 |
| 6 | Paragraphs, opinions, stories; formal and informal registers | B1+ |

Checking: accent and capitalisation slips are accepted with a note (except in Pre-A1 spelling); valid regional forms are accepted (section 3.4). Free writing is checked first for the target items only (did the learner use *fui* correctly?), not for everything; full feedback on free writing comes with the AI tutor.

### 10.3 Journal

**Problem it solves:** learners need a low-pressure place to write about their own life with the Spanish they know; this is where words become *their* words.

- **Private by default.** Only the learner sees entries. Entries are never shared, never used to train models, and can be exported or deleted.
- **Prompts tied to the path:** each prompt uses the current unit's words and grammar ("Describe your kitchen using *hay* and three new words").
- **Free entries** are always allowed, with no word count or daily requirement.
- **Evidence:** target items used correctly in a prompted entry record productive evidence (section 7.2).
- **Feedback** is optional and gentle: first a check of the prompt's target items, later full AI feedback (section 11) that corrects what matters for the learner's level and never rewrites their voice.
- **History:** past entries stay readable, so learners can see how their Spanish has grown.

---

## 11. The AI tutor and its limits

### 11.1 Role

The tutor is a patient Mexican Spanish teacher who knows the curriculum, the learner's level and evidence, and their recurring mistakes (Tarjeta §11). It is a conversation partner, an explainer and a feedback giver. It never replaces the structured lessons and never sets the path.

It is built only after the curriculum model, the evidence model and scenarios exist (Addie, 24 November; section 14).

### 11.2 What the tutor knows

At the start of every exchange the tutor receives, from Systems 1 and 3 (never guessed): level and current unit; completed lessons; concepts introduced, with stage and receptive/productive mastery; vocabulary known; prerequisites of what is being practised; recurring error patterns; interface and formality preferences (tú/usted).

### 11.3 What it may and may not do

| May personalise | Must not |
|---|---|
| Explanations, examples, pace | Invent grammar rules |
| Practice activities and conversations | Introduce concepts whose prerequisites are not met |
| Feedback and reinforcement | Skip fundamentals or teach random content instead of the curriculum |
| Which known words a conversation uses | Treat a concept as mastered because a lesson was completed |
| | Mark valid regional Spanish wrong |
| | Change learning objectives |
| | Grant mastery without evidence |

### 11.4 How the limits are enforced

- **Grounding:** grammar explanations come from the validated curriculum entries for that grammar point; the tutor adapts their wording, not their content.
- **Level control:** conversations are limited to known vocabulary and taught structures, plus a small number of new words, which are glossed and introduced as new.
- **Write access:** the tutor can only *record evidence* through defined activity types (conversation turn, journal feedback). It cannot change the curriculum, stages or mastery directly.
- **Correction policy:** correct what matters for the current objective and level, recast the rest naturally, and never correct a valid regional form. One or two corrections per turn at most, with a short reason.
- **Mistake memory:** errors are tagged by pattern (gender agreement, *ser/estar*, preterite endings) and feed the struggle logic (section 4.6) and review (section 8).
- **Checking quality:** before launch and after each change, the tutor is run against an evaluation set of typical learner errors, regional forms and off-level requests. It ships only if it passes.
- **Cost and safety:** usage limits per learner, server-side keys only, and a calm fallback if the service is unavailable (the lesson path never depends on the tutor).

---

## 12. The app experience and visual identity

### 12.1 Screens

The app stays small. Each screen has one purpose and one obvious main action.

| Screen | Purpose | Main action |
|---|---|---|
| **Home** | Show the one recommended next step and a calm summary | Continue |
| **Lesson** | Do the lesson, one activity at a time | Next |
| **Vocabulary** | Browse and study word decks (secondary; Addie, 24 Nov) | Study a deck |
| **Progress** | Can-do statements and what is understood / usable (section 7.5) | — |
| **Journal** | Write | New entry |
| **Settings** | Session length, tú/usted, audio speed, interface language, account, privacy | — |

Navigation (updated 25 Nov 2026 to Addie's decision PD4, Tarjeta 02 §5): three tabs, **Explore** (Home as *Inicio*, the path as *Tu camino*, Vocabulary as *Vocabulario*) · **Journal** · **Me** (Progress and Settings, including the account). The screens in the table are unchanged; only their grouping is. Review has no screen of its own; it lives inside lessons and the next step. The tutor opens from scenarios and the journal, not as a separate destination.

### 12.2 Experience rules

- **One next step** on Home; everything else is secondary.
- **Short activities** with a clear instruction line in plain language.
- **Pause anywhere**; resume where you stopped, on any device.
- **Session length** chosen once (short, standard, long), changeable any time.
- **No guilt:** streaks pause, never reset; no "you lost" wording; no red failure screens.
- **Notifications:** none by default. An optional, gentle reminder the learner sets up themselves.
- **Progress** is honest and understandable (section 7.5): no inflated mastery, no carried-over mastery shown as earned.

### 12.3 Interface language

Today the interface mixes English and Spanish without a rule (audit). Rule (decided by Addie, 24 November; D2): the interface is in English for beginners, with a fixed set of Spanish words for core ideas (*Nuevo, Practicando, Lo entiendo, Lo uso, Vocabulario, Sobremesa*); from A2 the learner can switch the interface to Spanish. Instructions inside lessons move gradually into Spanish as levels rise.

### 12.4 Visual identity

- **Palette:** warm cream, beige, terracotta, brown, sage green, grey-blue and soft gold (Tarjeta §12). Today's tokens (*paper, card, ink, terracotta, azulejo, marigold, olive, clay*) already fit; *plum* and *sea* are reviewed against the palette in the interface design blueprint. The dark study theme (*night*) is retired in favour of the warm paper palette (Addie, 24 Nov).
- **Illustrations:** generated (Addie, 24 Nov), in one consistent style: fully coloured miniature storybook worlds (cafés, bookshops, markets, streets, kitchens, homes) with soft hand-drawn outlines. Every illustration has a teaching job (showing a word in context, setting a scene for a dialogue); none is decoration only. Every illustration has alt text. The style guide is set with the first lesson player work.
- **Avoid:** childish or corporate design, neon, overloaded screens, too many cards on one screen, heavy animation (Tarjeta §12; English rules).
- **Motion:** subtle transitions only, and none when the device asks for reduced motion.

### 12.5 Accessibility

WCAG 2.2 AA as the target: contrast, focus, keyboard use, screen-reader labels, `lang="es"` on all Spanish text (so screen readers use a Spanish voice), captions or transcripts for all audio, no information by colour alone, text that resizes. Every new screen is checked at phone and desktop widths.

---

## 13. Technical setup and data

This section sets what the technology must achieve. **Tarjeta 02** (requirements and architecture) defines how, and must stay consistent with it.

### 13.1 Keep the current stack

TanStack Start with React and TypeScript, Tailwind CSS, Netlify hosting, Netlify Database (Postgres) and Firebase sign-in all stay (Tarjeta §14: no unnecessary rebuilds). New dependencies are added only when they solve a stated problem.

### 13.2 Content as validated data

- Curriculum (System 1) and teaching content (System 2) are data, kept apart from interface code and checked against a schema on every change: no missing prerequisites, no concept used before it is introduced, every item has the fields its activities need (audio, illustration, example).
- **Card ids are permanent.** They become the ids of vocabulary concepts. A test freezes them so none is ever renamed or deleted by accident.
- Content is sent to the browser per lesson or per deck, not all at once (today the whole bank ships in one 2.5 MB file).
- Audio and illustrations are stored as files on a CDN, linked from the content by id.

### 13.3 Learner data

| Data | Rule |
|---|---|
| Existing progress (`card_progress`, `review_events`) | Kept. Becomes review strength and recognition evidence (section 4.5) |
| Evidence (new) | Append-only; never rewritten; mastery can be recalculated from it |
| Mastery, stage, review schedule (new) | Derived from evidence; can be rebuilt |
| Lesson position | Saved after each activity, for pause and resume |
| Journal and recordings | Private to the learner; exportable and deletable |
| Database changes | Additive migrations only. Any change that removes or rewrites data is explained to Addie first (Tarjeta §14) |

### 13.4 Quality and safety

- Automated tests for scheduling, streaks, mastery rules, content validation and the main learner journeys, run on every pull request with type checks, the build and the pronunciation check.
- Friendly error screens; technical details only in server logs.
- Rate limits on writes; server-side keys for audio and AI services.
- Privacy notice, account deletion and data export before journal and tutor launch.

---

## 14. Build phases

This replaces the roadmap in the English audit (section 13) and lines up with the priorities in the Spanish audit (`SOBREMESA_AUDITORIA_DEL_PROYECTO.md`, P0–P4). Each numbered item is one area and one pull request, following "one area at a time" and "no incomplete dependency". Labels in brackets are the Spanish audit's.

### Phase 0 — Make today's app honest and safe *(in progress in another thread)*

1. Honest progress: re-runs do not promote; multiple choice and self-graded cards never count as mastery; show review strength. [P0-1]
2. Friendly error screens. [P0-2]
3. Pausing streak; local-date activity grid. [P0-3]
4. Rate limits and security headers. [P0-4]
5. Visible account-link error; footer and README copy. [P0-5, P4-4]

**Done when:** no screen overstates learning, no SQL reaches a visitor, a missed day never resets anything.

### Phase 1 — Foundations

6. Tests and CI, including the card-id freeze and the pronunciation check. [P1-1]
7. Load content per page from the server. [P1-2]
8. Mexican content pass on the remaining Spain-default cards, ids kept. [P1-3]
9. **Audio pipeline:** source decision, production and storage of audio, a player with slow and replay; first coverage for Pre-A1 and the A1 core. Can run alongside 10–11. *(Audio first, Addie 24 Nov)* [P2-2, moved earlier]
10. **Curriculum model** with the three systems, Pre-A1, CEFR mapping and prerequisite links; existing decks mapped in. Data only. [P1-4]
11. **Evidence model:** append-only evidence, seven stages, receptive and productive mastery, help recorded. [P1-5]

**Done when:** the curriculum and evidence models pass their validation tests, and Pre-A1 audio exists and has been reviewed by ear.

### Phase 2 — The learning experience

12. **Lesson player plus the Pre-A1 unit**, warm palette and the first generated illustrations. The guided path opens for new learners only when Pre-A1 is complete. Existing learners can take a short check to skip it. [P2-1, P2-2, P4-1, P4-3]
13. **Home becomes one next step**; decks move to the Vocabulary area. [P2-1]
14. Production and writing activities with accent- and variant-tolerant checking. [P2-3]
15. A1 units in the lesson player, using the existing bank; Primer paso sentences become exposure until their grammar is taught.
16. Review engine v2: concepts, varied activity types, capped review, gentle return after breaks (section 8).
17. Help when a learner struggles (section 4.6).
18. Listening activities. [P2-4]
19. Graded reading. [P2-6]
20. Speaking, step 1: listen, record, compare. [P2-7]
21. A2 units and grammar, then B1. [P2-5]
22. Conversations and scenarios. [P2-8]
23. Unit checks and placement. [P2-9]

**Done when:** a new learner can go from Pre-A1 to the end of A2 entirely through lessons, with honest receptive and productive progress, without opening a deck.

### Phase 3 — Personal practice and the tutor

24. Settings and privacy: session length, tú/usted, audio speed, interface language, notifications opt-in, delete account, export data, privacy notice. [P3-3]
25. Journal with prompts and target-item checking. [P3-2]
26. **AI tutor** for scenarios and journal feedback, grounded in the curriculum and evidence, passing its evaluation set. [P3-1]
27. Speaking, step 2: checked speech, once accuracy is proven.
28. B2 units and grammar.

**Done when:** the tutor passes its evaluation set and never shows off-level content in testing, and the journal is private, exportable and deletable.

### Phase 4 — Advanced levels and refinement

29. C1 and C2 curriculum and content. [P3-4]
30. Regional varieties for recognition (Spain, Caribbean, Rioplatense) at B2–C1.
31. Finer review model, accessibility refinements, performance.

### 14.1 Specialised blueprints and when they are written

Each Level 3 blueprint is written just before its phase needs it, and must follow this document:

| Blueprint | Needed before item |
|---|---|
| Audio system | 9 |
| Pre-A1 → C2 curriculum (starting with Pre-A1 and A1 in full) | 10 |
| Assessment and mastery | 11 |
| Lesson architecture and interface design (incl. illustration style guide) | 12 |
| Vocabulary system, grammar system | 15 |
| Adaptive learning engine (review and struggle help) | 16 |
| Listening, speaking | 18, 20 |
| Journal | 25 |
| AI tutor | 26 |

### 14.2 What changes from the earlier roadmaps

- Audio moves from after the lesson player to Phase 1, because Pre-A1 needs it and Addie put audio first.
- The lesson player launches together with Pre-A1, so the guided path never starts at greetings.
- Review v2 and struggle help are new items (Tarjeta §7, §10).
- The tutor stays after the curriculum, evidence and scenarios (Addie, 24 Nov); the journal is just before it, so the tutor can give journal feedback at launch.
- C1–C2 are planned (Phase 4).

### 14.3 How progress is reported

Every pull request and `SOBREMESA_PROJECT_STATUS.md` use Tarjeta 00's labels: *Completed, Partially implemented, Pending, Tested, Not tested, Needs review*. A feature is never called complete if only its screen exists.

### 14.4 Decisions for Addie

All three recommendations were approved by Addie on 24 November 2026.

| # | Decision | Decided | Applies from |
|---|---|---|---|
| D1 | Where audio comes from | Native recordings for Pre-A1 sounds and minimal pairs; high-quality Mexican synthetic voices for the rest, with sample checks by ear | Item 9 |
| D2 | Interface language rule | English interface with fixed Spanish words for core ideas; optional Spanish interface from A2 (section 12.3) | Item 12 |
| D3 | Existing learners and Pre-A1 | Offer a short check to skip Pre-A1; never force them back through it | Item 12 |

---

## Decisions used in this document

All from Addie, 24 November 2026: lessons, not flashcards, are the centre; multiple choice never counts toward mastery; mastery needs repeated success over spaced reviews; streaks pause, never reset; word decks stay openable; the study screen moves to the warm palette; illustrations are generated; the AI tutor is built after the curriculum and progress-tracking systems; audio comes first after Phase 1. Sections 1–14 approved 24 November, with D1 audio sources, D2 interface language and D3 skipping Pre-A1 by a short check.

## Starting values to tune

Session lengths (4.4), struggle threshold (4.6), mastery rule (7.3), review cap (8.5) and the reading coverage target (10.1) are starting proposals, to be tuned with real learner data. Changing them needs no change to the rest of this blueprint.
