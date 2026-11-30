-- Lesson progress (decision R3; Tarjeta 02 S6; Blueprint §4.7). Additive
-- only: no existing table, column or row changes.
--
-- One row per learner and lesson. Every finished activity moves
-- current_activity forward in the same transaction that stores its evidence,
-- so leaving a lesson at any point and opening it again (on any device signed
-- in to the same account) resumes at the same activity. When two devices
-- disagree, the most recent save wins (R3).
--
-- status: 'en-curso' while a first run is unfinished, 'terminada' once the
-- lesson has been finished at least once (a later replay keeps it terminada).
-- current_activity: the id of the next activity to show; NULL when the run is
-- finished.
-- content_version: the lesson version the position belongs to; if the lesson
-- changes, the position is checked against the new activities.
-- run_started_at: when the current run began (a replay starts a new run).
-- Lessons completed never count as mastery (Blueprint §7): mastery comes only
-- from evidence_events.
CREATE TABLE "lesson_progress" (
	"learner_id" text NOT NULL,
	"lesson_id" text NOT NULL,
	"status" text NOT NULL,
	"current_activity" text,
	"content_version" text NOT NULL,
	"started_at" timestamptz DEFAULT now() NOT NULL,
	"run_started_at" timestamptz DEFAULT now() NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	"completed_at" timestamptz,
	"times_completed" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "lesson_progress_pkey" PRIMARY KEY ("learner_id", "lesson_id"),
	CONSTRAINT "lesson_progress_status" CHECK ("status" IN ('en-curso', 'terminada'))
);
--> statement-breakpoint
ALTER TABLE "lesson_progress" ADD CONSTRAINT "lesson_progress_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
CREATE INDEX "evidence_events_learner_lesson" ON "evidence_events" ("learner_id", "lesson_id", "created_at");
