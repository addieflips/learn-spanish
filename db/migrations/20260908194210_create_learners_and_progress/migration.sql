CREATE TABLE "card_progress" (
	"id" serial PRIMARY KEY,
	"learner_id" text NOT NULL,
	"card_id" text NOT NULL,
	"deck_slug" text NOT NULL,
	"box" integer DEFAULT 0 NOT NULL,
	"due_at" timestamp DEFAULT now() NOT NULL,
	"times_seen" integer DEFAULT 0 NOT NULL,
	"times_correct" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "card_progress_learner_card" UNIQUE("learner_id","card_id")
);
--> statement-breakpoint
CREATE TABLE "learners" (
	"id" text PRIMARY KEY,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"last_studied_on" date,
	"streak_days" integer DEFAULT 0 NOT NULL,
	"longest_streak_days" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "review_events" (
	"id" serial PRIMARY KEY,
	"learner_id" text NOT NULL,
	"card_id" text NOT NULL,
	"deck_slug" text NOT NULL,
	"correct" boolean NOT NULL,
	"mode" text NOT NULL,
	"reviewed_on" date NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "card_progress_due" ON "card_progress" ("learner_id","due_at");--> statement-breakpoint
CREATE INDEX "review_events_learner_day" ON "review_events" ("learner_id","reviewed_on");--> statement-breakpoint
ALTER TABLE "card_progress" ADD CONSTRAINT "card_progress_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;