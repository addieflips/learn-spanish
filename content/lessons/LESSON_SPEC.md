# Writing a Sobremesa lesson

Sobremesa teaches Mexican Spanish through LESSONS, guided practice, educational GAMES and real
communicative use. It is NOT a flashcard app. A lesson must teach something concrete and new, help the
learner understand it, let them practise with decreasing support, reinforce it with games that have a
clear learning goal, ask them to USE it in a new situation, and end with a challenge that produces
evidence of what they can do. Multiple choice may check recognition, but never as the main practice
and never as the final evidence of productive mastery.

The exact TypeScript format is in src/lib/lessons/types.ts and what each activity measures is in
src/lib/lessons/activities.ts. READ BOTH FIRST, and read CLAUDE.md at the repo root.

## Output
Write ONE JSON file per lesson: an object matching the `Lesson` interface exactly (no extra keys).
- slug, unit, title, english, level, kind: copy from your brief.
- minutes: realistic time (10-25).
- objective: one sentence starting "Al terminar podrás…" (A1+ ) or for Pre-A1 an English sentence
  "By the end you'll be able to…". Concrete and observable.
- canDo: 2-4 "I can…" / "Puedo…" statements matching the objective, same language as objective.
- prerequisites: slugs from your brief only.
- newConcepts: 3-8 short labels of what is new.
- connections: 1-2 sentences linking to what came before and what comes next in the curriculum.
- sections: in this order, each with a short Spanish title:
  1. stage "presentacion" — teach: explain / vocab / dialogue steps (2-5 steps). Contextualised examples.
  2. stage "practica" — guided practice with support (4-8 steps): fill, build, transform, fix, listen,
     choose (choose at most 2 here).
  3. stage "juego" — 2-4 game steps with a real learning goal: build, match, order, listen, scenario,
     fix, speak. Make them feel like play (a challenge, a situation, a puzzle) but tied to the objective.
  4. stage "aplicacion" — use it in a NEW context, different from the examples: a scenario and/or a
     write step (A1 and up must have a write step somewhere in aplicacion or evaluacion; Pre-A1 uses
     speak / build instead of write).
  5. stage "evaluacion" — 3-6 steps that check the objective WITHOUT hints: mostly fill, transform,
     build, fix, listen, write or speak. At most one choose. Do not reuse exact sentences from earlier
     steps; test the same skill on new material.
- Vary the structure to fit the objective: a pronunciation lesson leans on listen / speak / build
  (syllables); a grammar lesson needs explicit explanation, comparison and construction; a situation
  lesson leans on dialogue, scenario and write. Not every lesson looks the same.

## Step rules
- Every scored step has `explanation`: one or two sentences saying WHY the answer is right (the rule,
  the cue in the context), not just "correct".
- `audio` (listen) and `text` (speak) are Spanish only, natural, short. Dialogue lines are short turns.
- fill: `sentence` contains exactly one "___". `answers` lists every acceptable form (with and without
  optional words); the checker ignores case, punctuation and accents-for-acceptance but reminds about
  accents, so give the correctly accented form first.
- build: `answer` is one sentence of 3-10 words; tiles are its words split on spaces, so keep
  punctuation attached to words (¿Me da un taco?). 1-3 `distractors` that are plausible mistakes
  (wrong gender, wrong person, wrong article). `alternatives` for other correct word orders.
- transform / fix: `answers` lists every acceptable full sentence, correctly accented first.
- order: 3-7 items, in the correct order; each item is distinct.
- match: 3-6 pairs, each left and right unique.
- choose / listen: 3-4 options, `answer` is the 0-based index; distractors are plausible.
- scenario: 3-6 turns. Each turn: the other person's `line` (Spanish) and `lineEn`, and exactly 3
  options with exactly one "best"; others "ok" (understandable but less natural or wrong register)
  or "wrong" (misunderstanding, rude, wrong meaning). `feedback` explains each in one sentence.
- speak: `text` is what to say, `say` its respelling in the app's style (hyphenated, STRESSED syllable
  in CAPITALS: "keh-REE-ah oon TAH-koh"), `tip` one concrete pronunciation tip.
- write: `situation` is new; 2-4 `requirements` the learner can tick off ("Usa quisiera o me da",
  "Pregunta el precio"); 2 `modelAnswers` at the target level; `minWords` 8-40 by level.
- vocab: 5-12 items, each with `say` respelling; `note` for traps (gender, Mexico vs Spain).
- explain: `body` 2-4 short paragraphs; `examples` 2-6; optional `table` (max 6 rows, 4 columns).

## Language of instruction
- Pre-A1 to A2: explanations, prompts, feedback and objective in clear, friendly English; Spanish in
  all examples and answers.
- B1: English explanations, but prompts and feedback may be in simple Spanish.
- B2, C1 and Profesional: explanations, prompts and feedback in Spanish (clear, level-appropriate),
  English only in translations.

## Quality bar
- Standard Mexican Spanish: ustedes (never vosotros), carro, celular, computadora, platicar, mesero,
  "¿me da…?", "¿bueno?" on the phone, pesos. No vulgarity.
- Every accent, ¿ and ¡ correct. Every translation idiomatic.
- Each lesson 14-24 steps total. No step without a purpose. No two steps testing the same sentence.
- The final evaluation must be answerable by someone who did the lesson, and must NOT be answerable by
  someone who only memorised earlier answers.
- Save as content/lessons/json/<slug>.json, run `python3 -I content/lessons/validate.py content/lessons/json/<slug>.json`
  and fix everything it reports, reread the whole lesson as a strict teacher, then run
  `python3 -I content/lessons/build.py` to regenerate src/lib/lessons/content/.

## Resolved ambiguities (see CLAUDE.md decision log)
- Objectives and canDo from A1 up are in simple Spanish ("Al terminar podrás…", "Puedo…"); Pre-A1 in
  English. Everything else follows the language-of-instruction rules above.
- The checker accepts a missing accent for partial credit, except in a fix step whose error IS the accent,
  so accent errors are best tested with fix steps or by production in transform steps.
