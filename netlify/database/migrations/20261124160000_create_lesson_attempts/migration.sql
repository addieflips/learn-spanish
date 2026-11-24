-- One row per finished lesson attempt. Recognition and production evidence
-- are stored separately: recognising an answer is not the same as producing it.
CREATE TABLE "lesson_attempts" (
	"id" serial PRIMARY KEY,
	"learner_id" text NOT NULL,
	"lesson_slug" text NOT NULL,
	"recognition_correct" integer DEFAULT 0 NOT NULL,
	"recognition_total" integer DEFAULT 0 NOT NULL,
	"comprehension_correct" integer DEFAULT 0 NOT NULL,
	"comprehension_total" integer DEFAULT 0 NOT NULL,
	"production_correct" integer DEFAULT 0 NOT NULL,
	"production_total" integer DEFAULT 0 NOT NULL,
	"communication_done" integer DEFAULT 0 NOT NULL,
	"communication_total" integer DEFAULT 0 NOT NULL,
	"evaluation_correct" integer DEFAULT 0 NOT NULL,
	"evaluation_total" integer DEFAULT 0 NOT NULL,
	"completed_on" date NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "lesson_attempts_learner" ON "lesson_attempts" ("learner_id","lesson_slug");
--> statement-breakpoint
ALTER TABLE "lesson_attempts" ADD CONSTRAINT "lesson_attempts_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
