-- Undoes 20261216120000_address_and_interface. Drops only the two columns
-- that migration added (and their checks); session length, life areas and
-- every row stay. Learners' tú/usted and interface choices are lost.
ALTER TABLE "learner_preferences" DROP CONSTRAINT IF EXISTS "learner_preferences_interface_language";
ALTER TABLE "learner_preferences" DROP CONSTRAINT IF EXISTS "learner_preferences_address";
ALTER TABLE "learner_preferences" DROP COLUMN IF EXISTS "interface_language";
ALTER TABLE "learner_preferences" DROP COLUMN IF EXISTS "address";
