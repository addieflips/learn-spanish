# Checking that learners' progress is intact

`npm run check:integrity` reads the live database and confirms that every learner's progress still points to content that exists: deck cards, words, concepts, lessons and saved words. It is part of Tarjeta 06 §16 B and H: "verify that content and progress were preserved; never declare a migration complete without real tests".

## It only reads

- The whole check runs inside a **read-only** transaction. Postgres itself refuses any change, and the transaction is always rolled back.
- The report holds **counts and content ids only** (for example `ciudad-mesa` or `U06.L03`). It never shows a learner id, an account, an email or anything a learner wrote.

## How to run it

1. **Get the connection string** that Netlify shows for the project's database (Netlify dashboard → the project → Database).
   - Treat it like a password: never paste it into chat, a PR or a file in the repository.
2. **Run the check** from the repository folder on your computer:

```bash
NETLIFY_DB_URL="paste-the-connection-string-here" npm run check:integrity
```

3. **Read the report** that it prints:
   - A count of rows in each progress table.
   - Then either **"Sin problemas"**, or a list of problems with up to 20 example content ids each.

## What a problem means

| Check | Meaning | What to do |
|---|---|---|
| `tarjeta-desconocida`, `tarjeta-desconocida-historial` | Deck progress or answers for a card id that is no longer in the decks | A card was removed or renamed. Put the card back. Ids are permanent (R11). |
| `concepto-desconocido`, `concepto-desconocido-estado` | Evidence or mastery state for a concept that no longer exists | Restore the sense, or declare an alias to the sense that replaced it. |
| `palabra-guardada-desconocida` | A saved word that is no longer in the catalogue | Restore the sense, or add an alias. |
| `leccion-desconocida`, `leccion-desconocida-evidencia` | Lesson progress for a lesson id that no longer exists | Lesson ids are permanent. Put the id back. |
| `caja-fuera-de-rango` | A deck review box outside 0–5 | Report it. Something wrote an invalid value. |
| `estado-sin-evidencia` | A mastery state with no evidence behind it, so it can't be recalculated | Report it. Mastery must always come from evidence. |
| `cuenta-sin-estudiante` | An account linked to a learner that doesn't exist | Report it. The database's own rules should prevent this. |

The same check runs in the tests against a local database (`tests/db/integrity.test.ts`). The tests prove three things:
- progress made through the app passes;
- planted problems are found;
- the check changes nothing.
