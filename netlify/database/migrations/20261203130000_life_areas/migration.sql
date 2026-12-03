-- «Mi mundo» (Tarjeta 06, extra approved by Addie on 3 Dec 2026). Additive
-- only: one new column with a default; no existing column or row changes.
--
-- life_areas: the parts of life the learner chose for their personal word set
-- (ids from LIFE_AREAS in src/lib/vocabulary/my-world.ts: trabajo, familia,
-- casa…). Empty until they choose. Choosing «trabajo» is also the work goal
-- that opens professional words from B1 (decision CU4).
-- Undo: netlify/database/rollback/20261203130000_life_areas.down.sql
ALTER TABLE "learner_preferences" ADD COLUMN "life_areas" text[] DEFAULT '{}' NOT NULL;
