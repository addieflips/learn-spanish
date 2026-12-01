-- AI tutor tables (decisions R5, R26; Requisitos §12.2; Blueprint §11).
-- Additive only: no existing table, column or row changes.
--
-- tutor_sessions: one conversation, opened from a Journal entry or a lesson
--   scenario (the tutor is never a destination of its own). kind says which;
--   source_id is the entry or lesson it belongs to.
-- tutor_messages: what the learner and the tutor wrote in a session. Each
--   message expires 90 days after it was written (R26, approved by Addie on
--   1 Dec 2026) and is then deleted by the daily clean-up; queries never
--   read an expired message. meta holds the tutor's structured output
--   (corrections and their error tags), never anything about the learner.
-- tutor_memory: a short summary of learning facts ("mixes up ser and estar
--   for places"), never personal details. The learner can read and delete it.
-- tutor_usage: tokens per call, for cost tracking. No text at all.
-- Deleting a learner deletes all of it; resetting progress keeps it.
CREATE TABLE "tutor_sessions" (
	"id" text PRIMARY KEY,
	"learner_id" text NOT NULL,
	"kind" text NOT NULL,
	"source_id" text,
	"started_at" timestamptz DEFAULT now() NOT NULL,
	"last_message_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "tutor_sessions_kind" CHECK ("kind" IN ('journal_feedback', 'scenario', 'explain'))
);
--> statement-breakpoint
CREATE TABLE "tutor_messages" (
	"id" bigserial PRIMARY KEY,
	"session_id" text NOT NULL,
	"learner_id" text NOT NULL,
	"role" text NOT NULL,
	"body" text NOT NULL,
	"meta" jsonb,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	"expires_at" timestamptz DEFAULT (now() + interval '90 days') NOT NULL,
	CONSTRAINT "tutor_messages_role" CHECK ("role" IN ('learner', 'tutor')),
	CONSTRAINT "tutor_messages_body_length" CHECK (char_length("body") <= 6000)
);
--> statement-breakpoint
CREATE TABLE "tutor_memory" (
	"learner_id" text PRIMARY KEY,
	"summary" text DEFAULT '' NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "tutor_memory_summary_length" CHECK (char_length("summary") <= 1200)
);
--> statement-breakpoint
CREATE TABLE "tutor_usage" (
	"id" bigserial PRIMARY KEY,
	"learner_id" text NOT NULL,
	"kind" text NOT NULL,
	"model" text NOT NULL,
	"input_tokens" integer DEFAULT 0 NOT NULL,
	"cache_read_tokens" integer DEFAULT 0 NOT NULL,
	"cache_write_tokens" integer DEFAULT 0 NOT NULL,
	"output_tokens" integer DEFAULT 0 NOT NULL,
	"created_at" timestamptz DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "tutor_sessions" ADD CONSTRAINT "tutor_sessions_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE "tutor_messages" ADD CONSTRAINT "tutor_messages_session_id_tutor_sessions_id_fkey" FOREIGN KEY ("session_id") REFERENCES "tutor_sessions"("id") ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE "tutor_messages" ADD CONSTRAINT "tutor_messages_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE "tutor_memory" ADD CONSTRAINT "tutor_memory_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE "tutor_usage" ADD CONSTRAINT "tutor_usage_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
CREATE INDEX "tutor_sessions_learner" ON "tutor_sessions" ("learner_id", "last_message_at");
--> statement-breakpoint
CREATE INDEX "tutor_messages_session" ON "tutor_messages" ("session_id", "created_at");
--> statement-breakpoint
CREATE INDEX "tutor_messages_expires" ON "tutor_messages" ("expires_at");
--> statement-breakpoint
CREATE INDEX "tutor_usage_learner_day" ON "tutor_usage" ("learner_id", "created_at");
