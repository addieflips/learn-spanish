-- Learner preferences (decision R5; Blueprint §4.4, §12.2; Tarjeta 02 S3).
-- Additive only: no existing table, column or row changes.
--
-- One row per learner, created the first time they choose something; a
-- learner without a row gets the defaults. For now it holds the session
-- length only; tú/usted, audio speed and the other settings join it as the
-- features they control are built.
--   session_length: 'corta' (about 5 minutes), 'estandar' (about 15, the
--     default) or 'larga' (about 30). It sizes review rounds and warm-ups and
--     tells the lesson player when to offer a good place to stop. Never a
--     daily requirement.
-- Kept in the database (not only in the browser) so the choice follows a
-- signed-in learner to any device. Resetting progress keeps it; deleting a
-- learner deletes it.
CREATE TABLE "learner_preferences" (
	"learner_id" text PRIMARY KEY,
	"session_length" text DEFAULT 'estandar' NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "learner_preferences_session_length" CHECK ("session_length" IN ('corta', 'estandar', 'larga'))
);
--> statement-breakpoint
ALTER TABLE "learner_preferences" ADD CONSTRAINT "learner_preferences_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
