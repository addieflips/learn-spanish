-- Recall evidence for review strength. Additive only: no existing column or
-- row is removed or rewritten.
--
-- recall_days: how many different days the learner answered this card
-- correctly from memory (flashcard mode, self-graded) on a scheduled review.
-- A card now needs several such days to reach the top review-strength box;
-- multiple choice never adds to it. Self-graded recall is not mastery
-- evidence (blueprint section 7); mastery comes later from the evidence model.
-- last_recall_on: the most recent of those days (learner's local date), so a
-- second correct answer on the same day is not counted twice.
ALTER TABLE "card_progress" ADD COLUMN "recall_days" integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
ALTER TABLE "card_progress" ADD COLUMN "last_recall_on" date;
--> statement-breakpoint
-- counted: false when an answer was practice (the card was not due yet, e.g.
-- re-running a session) and so did not change the schedule. Unknown (NULL)
-- for answers saved before this migration.
ALTER TABLE "review_events" ADD COLUMN "counted" boolean;
--> statement-breakpoint
-- Fill recall_days for existing progress from the answers already saved:
-- one per distinct day with a correct flashcard answer for that card.
UPDATE "card_progress" AS cp
   SET "recall_days" = e.days,
       "last_recall_on" = e.last_day
  FROM (
    SELECT learner_id, card_id,
           count(DISTINCT reviewed_on)::int AS days,
           max(reviewed_on) AS last_day
      FROM "review_events"
     WHERE correct AND mode = 'flip'
     GROUP BY learner_id, card_id
  ) AS e
 WHERE cp.learner_id = e.learner_id AND cp.card_id = e.card_id;
--> statement-breakpoint
CREATE INDEX "card_progress_learner_deck" ON "card_progress" ("learner_id", "deck_slug");
