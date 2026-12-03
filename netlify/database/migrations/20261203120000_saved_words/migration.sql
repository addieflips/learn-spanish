-- Saved words (Tarjeta 06, extra approved by Addie on 3 Dec 2026). Additive
-- only: no existing table, column or row changes.
--
-- A word the learner chose to keep, from a theme, their Journal, a lesson or
-- (later) the tutor. It joins spaced review on its own, with no deck: review
-- brings it back as a short written recall in a sentence. Saving is not
-- evidence and never counts toward mastery; only answers do.
--   meaning_id: the catalogue sense (Tarjeta 06), never free text, so review
--     knows its meaning, its examples and how to check an answer.
--   source: where it was saved.
--   context: the learner's own sentence it was saved from, when there is one
--     (up to 300 characters).
-- Resetting progress keeps saved words (they are the learner's choice, like
-- the Journal); deleting a learner deletes them. Undo:
-- netlify/database/rollback/20261203120000_saved_words.down.sql
CREATE TABLE "saved_words" (
	"learner_id" text NOT NULL,
	"meaning_id" text NOT NULL,
	"source" text NOT NULL,
	"context" text,
	"saved_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "saved_words_pkey" PRIMARY KEY ("learner_id", "meaning_id"),
	CONSTRAINT "saved_words_source" CHECK ("source" IN ('tema', 'journal', 'leccion', 'lectura', 'tutor')),
	CONSTRAINT "saved_words_context_length" CHECK ("context" IS NULL OR char_length("context") <= 300)
);
--> statement-breakpoint
ALTER TABLE "saved_words" ADD CONSTRAINT "saved_words_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
