# Tarjeta 00 — Reconciliation with the earlier rules and the audit

**Date:** 24 November 2026
**Compares:** [Tarjeta 00](TARJETA_00.md) (Level 1, Spanish original; [English translation](TARJETA_00.en.md)) with
1. the earlier English rules in the project instructions ("Sobremesa — Permanent Project Rules", 12 rules, and the English "Card 00"), and
2. the merged audit [`SOBREMESA_PROJECT_AUDIT.md`](../SOBREMESA_PROJECT_AUDIT.md) (Card 01, PR #4), including Addie's decisions of 24 November.

**Scope:** documentation only. No code, content or data was changed. Tarjeta 00 section 13 asks that conflicts between documents be named with a recommendation instead of being resolved by silent assumption; that is what this document does.

**Status of each recommendation:** *Proposed*. None of them is applied to the roadmap yet. The Master Product Blueprint (Level 2) is where accepted recommendations will land.

---

## 1. Summary

- **Tarjeta 00 does not contradict the earlier English rules.** It is a longer, more precise version of the English Card 00. Everything in the English rules is still true; Tarjeta 00 adds a priority order, a documentation hierarchy, the three-system split, a seven-stage learning progression, and separate receptive and productive mastery.
- **It does not contradict any decision Addie made on 24 November.** One wording difference on multiple choice is noted below (C1); the existing, stricter decision still holds.
- **It does change the audit's roadmap in seven places** (section 4). The biggest are: Pre-A1 must come before the guided path opens, the curriculum model must be split into three systems, and mastery must be tracked separately for receptive and productive skills.
- **One build-order note needs attention:** "audio, then AI tutor, then journal" (recorded after the audit) puts the tutor before the curriculum and evidence model that Tarjeta 00 section 11 requires the tutor to use (C4).

## 2. Which document governs

| Level | Document | Where | Status |
|---|---|---|---|
| 1 | Tarjeta 00 — permanent instructions | `docs/TARJETA_00.md` (Spanish, authoritative) and `docs/TARJETA_00.en.md` | Added in this PR |
| 1 (earlier) | English "Card 00" and the 12 permanent rules | Project instructions (not in the repo) | Still valid; Tarjeta 00 is the fuller version |
| 2 | Master Product Blueprint | Not written yet | Outline proposed, waiting for go-ahead |
| 3 | Specialised blueprints (curriculum, lessons, assessment, audio, tutor, journal, interface…) | Not written yet | Written as each phase starts |
| 4 | Implementation: the audit (`SOBREMESA_PROJECT_AUDIT.md`), the status file (`SOBREMESA_PROJECT_STATUS.md`, kept by the Phase 1 work), PRs | Repo root | The audit is a dated snapshot; its roadmap moves into the Blueprint once that exists |

**Recommendation:** treat the Spanish Tarjeta 00 as the single Level 1 source. The English rules in the project instructions can stay as they are (they agree), or be replaced later by a short pointer to `docs/TARJETA_00.md`. That is Addie's choice and changes nothing in the app.

## 3. Conflicts and differences

| # | Topic | What each document says | Recommendation |
|---|---|---|---|
| C1 | Multiple choice and mastery | Tarjeta 00 §8: multiple choice "can provide evidence of comprehension, but must not on its own grant productive mastery". Addie's decision (audit §14.2): multiple choice **never** counts toward mastery. | Not a real conflict; the decision is stricter and fits inside the Tarjeta's rule. Keep the decision: multiple choice is logged as recognition evidence (useful for review scheduling and for spotting gaps) but counts toward neither receptive nor productive mastery. |
| C2 | Single mastery vs. two | Audit §12 proposes one "mastered" status per item (repeated spaced successes from two "Yes" evidence types, one of them production). Tarjeta 00 §8 and §10 require receptive and productive mastery to be judged **separately**. | Track two statuses per item: **receptive** (listening, reading, recall of meaning, interpreting context) and **productive** (recall of the Spanish, sentence building, speaking, pronunciation, writing, spontaneous use). The audit's rule becomes the productive rule; a matching rule is defined for receptive. Both still require success spread over spaced reviews, never one sitting. |
| C3 | "Colorful" vs. "diseños saturados" | English rules: the visual direction is "colorful" and "fully colored". Tarjeta 00 §12 says to avoid "diseños saturados", which can mean over-saturated colour or overcrowded layouts. | Read it as **overloaded / overcrowded** design. Fully coloured illustrations in the muted palette (cream, beige, terracotta, brown, sage, grey-blue, soft gold) satisfy both. The interface design blueprint should confirm this. |
| C4 | Build order for the AI tutor | Recorded after the audit: build order after Phase 1 is "audio, then AI tutor, then journal". Tarjeta 00 §11: the tutor must know the current unit, completed lessons, concepts introduced, prerequisites, demonstrated mastery, and receptive and productive skills, and the validated curriculum is its source of reference. None of that data exists until the curriculum model and evidence model are built (audit steps 9 and 10). | Keep audio first (Pre-A1 needs it, see R2). Build the curriculum and evidence models before the tutor. A tutor built earlier would have to guess the learner's level and progress, which §11 rules out. The Blueprint's phase plan should make this explicit. |
| C5 | Learning stages | English Card 00 names four stages (exposure, recognition, guided construction, independent production). The audit's evidence table has seven evidence types. Tarjeta 00 §2 sets **seven stages**: introduction, comprehension, recognition, guided practice, independent retrieval, contextual application, demonstrated mastery. | Use the Tarjeta's seven stages as the one vocabulary for where a learner is with an item. The audit's evidence types become the activities that move an item between stages (mapping in R3). |
| C6 | Status labels | Audit uses *Working / Partial / Visual-only / Placeholder / Missing / Unreliable* (the condition of a feature). Tarjeta 00 §15 asks every task report to distinguish *Completed / Partially implemented / Pending / Tested / Not tested / Needs review*. | Keep both, for different jobs: the audit labels describe what a feature is like; the Tarjeta labels describe where a piece of work stands. `SOBREMESA_PROJECT_STATUS.md` and every PR report should use the Tarjeta labels. |

No other conflicts were found. Everything else in Tarjeta 00 either repeats the English rules or adds detail they did not have.

## 4. Gaps Tarjeta 00 opens in the audit's roadmap

### R1. Split the curriculum model into the three systems (§5) — changes audit step 9

The audit's step 9 describes one model: "Units → lessons → activities, each with CEFR level, objective, prerequisites and the vocabulary, grammar points and sounds it teaches." That mixes System 1 (what is taught) with System 2 (how it is taught).

**Proposed:** three linked but separate layers.

| System | Holds | Built in |
|---|---|---|
| 1. Curriculum | Levels Pre-A1 → C2, units, **learning objectives**, the concepts (sounds, letters, words, phrases, grammar points, functions, culture points), **prerequisite links** between concepts, teaching sequence | Step 9 |
| 2. Teaching | Lessons and activities that *point to* the objectives they serve; the same objective can have several activities | Steps 11–18 |
| 3. Assessment | Evidence records per learner, concept, skill and activity type; receptive and productive mastery; retention | Step 10 |

Existing card ids stay the keys for vocabulary concepts, so no saved progress is lost (Tarjeta §14, audit risk 3).

### R2. Pre-A1 is a real stage before A1, and it comes first (§3) — changes audit steps 9, 11 and 12

Today the app has five levels (*Primer paso → Profesional*) with no CEFR mapping and no Pre-A1. New learners start on greetings with only English-style respellings. In the audit roadmap the pronunciation and literacy unit is step 12, *after* the lesson player and guided path (step 11).

Tarjeta 00 says the learner must build a phonetic and literacy base before more complex constructions, and that Pre-A1 is not just another vocabulary set.

**Proposed:**
- Step 9 adds **Pre-A1** as its own level and maps the existing five levels onto CEFR (A1 → B2 today; see R6 for C1–C2).
- The guided path must **start at Pre-A1**. So either the Pre-A1 unit (alphabet, letters, vowels and consonants, sounds, letter–sound links, syllables, stress, reading and writing simple words, first picture–word links, very basic social expressions) is the first content built for the lesson player, or the guided path for new learners stays closed until it is ready. The first is better.
- **Audio becomes a dependency of the guided path**, not a later add-on, because Pre-A1 cannot be taught without sound. This agrees with putting audio first (C4).
- Learners who already know the basics need a way past Pre-A1 (a short check), so it never feels like a wall. That joins step 19 (placement) or is a small check of its own.
- A separate thread is already preparing pronunciation content. It should be shaped as Pre-A1 curriculum objectives (System 1), not as decks.

### R3. Seven stages and hint-aware evidence (§2, §8) — changes audit step 10

**Proposed mapping** from the Tarjeta's stages to the audit's evidence types:

| Stage (§2) | Evidence that moves an item into it | Counts toward mastery? |
|---|---|---|
| 1. Introduction | Seen in a lesson, picture or dialogue | No |
| 2. Comprehension | Explanation understood: short check right after teaching | No |
| 3. Recognition | Multiple choice, matching, picking a picture | No (C1) |
| 4. Guided practice | Answer given with a hint, a word bank, a translation shown, or a model to copy | No |
| 5. Independent retrieval | Recall without options or help: typed or spoken | Yes |
| 6. Contextual application | Understood in listening or reading; used in a sentence, writing, journal or conversation | Yes |
| 7. Demonstrated mastery | Stages 5–6 met repeatedly over spaced reviews, per receptive / productive skill (C2) | Is mastery |

Every evidence record must store **whether help was used** (hint, translation, word bank, replayed slow audio). Tarjeta §8: an answer reached with help is guided practice, not independent retrieval.

**Today's self-graded flashcards** ("Got it" / "Again") are a self-report, not observed recall. They should feed review scheduling only, not mastery. This tightens Phase 1 step 1, which already stops multiple choice from counting.

### R4. Prerequisite-aware help when a learner struggles (§7) — new, not in the audit

Tarjeta §7: when a learner struggles, first look for missing earlier knowledge; never just repeat the same question. The audit roadmap has nothing that does this.

**Proposed:** a new step after the lesson player: when evidence shows repeated errors on a concept, the app looks at that concept's prerequisites (from R1) and offers a short refresher on the weakest one before trying again. This needs the prerequisite links (step 9), error records (step 10) and the lesson player (step 11). It belongs in the adaptive learning engine blueprint.

### R5. Review that is not a flashcard system (§10) — changes audit steps 10 and 11

The current scheduler (six Leitner boxes) uses only right/wrong and the date. Tarjeta §10 asks it to also weigh: need for hints, independent recall, use in different contexts, recurring errors, retention after several days, and receptive vs productive mastery. It also says items must come back through **varied activities**, conversations and reading, not only cards.

**Proposed:** the review engine schedules *concepts*, and picks the activity type each time (listening, a sentence to build, a short reading, a scenario line), favouring the skill that is weaker. Card sessions stay available in the secondary vocabulary area (Addie's decision 4), but the main review is folded into lessons. The box number is kept as "review strength" (already proposed in the audit).

### R6. C1 and C2 are not planned anywhere (§1, §2) — new

The audit roadmap's grammar goes to B2 (step 15) and the content's highest level, *Profesional*, is roughly B2 workplace Spanish. Tarjeta §1 requires Pre-A1 to C2, and §2 sets vocabulary goals for C1 (nuanced, specialised) and C2 (lexical precision, figurative language, stylistic variation).

**Proposed:** the Master Product Blueprint covers C1–C2 in its curriculum outline and phase plan, as later phases. Nothing needs building now, but the curriculum model (R1) must have room for them.

### R7. Smaller additions

| # | Tarjeta rule | What to add | Where |
|---|---|---|---|
| R7a | §6: never mark valid Mexican Spanish wrong; introduce other varieties gradually | Typed and spoken answer checking (step 13, 17) accepts listed regional variants and explains the difference instead of marking it wrong. The Spain-vs-Mexico contrast deck is placed at a later level, not in the beginner path. | Steps 13, 17; curriculum blueprint |
| R7b | §6: formality differences, social usage | tú / usted taught as an objective, not just a setting; the tú/usted twin decks are mapped to it. | Step 9 |
| R7c | §2: vocabulary must be substantial from the start | The audit found *Primer paso* inverted (312 sentence cards, 84 nouns). Pre-A1 and A1 objectives should lead with words, and sentence cards become exposure and reading until the grammar under them is taught. | Steps 9, 11 |
| R7d | §4: no exercises only to add interactions or time | Applies to the current "extra pass" too; Phase 1 step 1 already turns it into practice that does not promote cards. No change needed beyond that. | Phase 1 |
| R7e | §11: the tutor must not change objectives without authorisation | The tutor reads the curriculum and evidence but writes only evidence (through defined activity types), never curriculum. | Tutor blueprint |
| R7f | §15: update documentation on every task | Each PR updates `SOBREMESA_PROJECT_STATUS.md` with the Tarjeta's status labels (C6). | All work |
| R7g | §14: never delete content without authorisation | Restructuring *Primer paso* into Pre-A1 and A1 means **mapping** cards to objectives, never deleting or renaming them. | Step 9 |

## 5. Effect on the audit's roadmap at a glance

| Audit step | Change proposed |
|---|---|
| Phase 1 (1–5) | None, except self-graded flashcards also stop counting toward mastery (R3). Phase 1 can continue as planned. |
| 8. Mexican content and respellings | None. |
| 9. Curriculum model | Split into three systems (R1); add Pre-A1 and CEFR mapping (R2); leave room for C1–C2 (R6); prerequisite links required. |
| 10. Evidence-based mastery | Seven stages, receptive and productive tracked separately, hints recorded (C2, R3). |
| 11. Lesson player | First content is Pre-A1; guided path waits for it (R2). Review folded in through varied activities (R5). |
| 12. Pronunciation, literacy, audio | Moves up to be built with or right after step 11, before the guided path opens (R2). |
| New, after 11 | Prerequisite-aware remediation (R4). |
| 13, 17 | Accept valid regional variants (R7a). |
| 15. Grammar A2 → B2 | Extends to C1–C2 in later phases (R6). |
| 22. AI tutor | Still after the curriculum and evidence models (C4). |

## 6. Decisions

**None needed to continue.** Each item above has a recommendation that follows Tarjeta 00 and Addie's earlier decisions. They will be written into the Master Product Blueprint for Addie's review, where any of them can still be changed.
