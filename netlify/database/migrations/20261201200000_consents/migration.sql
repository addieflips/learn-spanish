-- Consents (decision R6; Requisitos §12.2, R23; Blueprint §11). Additive only:
-- no existing table, column or row changes.
--
-- Separate, revocable permissions a learner gives before any of their text
-- leaves Sobremesa. One row per learner and kind; nothing is ever sent while
-- granted_at is NULL or revoked_at is set.
--   kind: 'tutor' (send the tutor conversation and a short learning summary
--     to the AI provider) or 'journal_feedback' (send one Journal entry the
--     learner chooses, when they ask for feedback).
--   granted_at: when they last said yes. revoked_at: when they last said no
--     after that (NULL while the permission stands).
-- Deleting a learner deletes their consents; resetting progress keeps them.
CREATE TABLE "consents" (
	"learner_id" text NOT NULL,
	"kind" text NOT NULL,
	"granted_at" timestamptz,
	"revoked_at" timestamptz,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "consents_pkey" PRIMARY KEY ("learner_id", "kind"),
	CONSTRAINT "consents_kind" CHECK ("kind" IN ('tutor', 'journal_feedback'))
);
--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
