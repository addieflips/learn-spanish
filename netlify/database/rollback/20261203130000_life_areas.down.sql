-- Undoes 20261203130000_life_areas. Drops only the column that migration
-- added; session length and every other row stay as they are. The learners'
-- chosen life areas are lost.
ALTER TABLE "learner_preferences" DROP COLUMN IF EXISTS "life_areas";
