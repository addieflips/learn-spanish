-- Evidence and concept state (decision R1, approved by Addie on 25 Nov 2026;
-- Tarjeta 02 §13.5 and §20.5; Tarjeta 06 §4). Additive only: no existing
-- table, column or row changes.
--
-- evidence_events: one row per attempt (or exposure) on one concept, in one
-- direction. It is the record that mastery is computed from, so state can
-- always be recalculated if the rule changes.
--
-- concept_state: the current state per learner, concept and direction,
-- updated in the same transaction that stores the evidence: the review
-- schedule (review_strength, due_at) and the mastery summary.
--
-- Concept ids are content ids (for vocabulary, the card id: decision R11).
-- card_progress stays as it is; it is read as the starting receptive review
-- strength when a concept has no state yet (decision R7), never copied.
CREATE TABLE "evidence_events" (
	"id" bigserial PRIMARY KEY,
	"learner_id" text NOT NULL,
	"concept_id" text NOT NULL,
	"concept_kind" text DEFAULT 'lexico' NOT NULL,
	"direction" text NOT NULL,
	"skill" text,
	"activity_type" text NOT NULL,
	"stage" smallint,
	"result" text NOT NULL,
	"help_used" boolean DEFAULT false NOT NULL,
	"error_tag" text,
	"response_ms" integer,
	"confidence" smallint,
	"lesson_id" text,
	"activity_id" text,
	"content_version" text,
	"local_day" date NOT NULL,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "evidence_events_direction" CHECK ("direction" IN ('receptiva', 'productiva')),
	CONSTRAINT "evidence_events_result" CHECK ("result" IN ('correcto', 'incorrecto', 'visto')),
	CONSTRAINT "evidence_events_kind" CHECK ("concept_kind" IN ('lexico', 'gramatica', 'sonido', 'pragmatica')),
	CONSTRAINT "evidence_events_confidence" CHECK ("confidence" IS NULL OR "confidence" BETWEEN 1 AND 3),
	CONSTRAINT "evidence_events_response_ms" CHECK ("response_ms" IS NULL OR "response_ms" >= 0)
);
--> statement-breakpoint
CREATE TABLE "concept_state" (
	"learner_id" text NOT NULL,
	"concept_id" text NOT NULL,
	"direction" text NOT NULL,
	"concept_kind" text DEFAULT 'lexico' NOT NULL,
	"state" text NOT NULL,
	"stage" smallint DEFAULT 0 NOT NULL,
	"review_strength" smallint DEFAULT 0 NOT NULL,
	"due_at" timestamptz,
	"mastered_at" timestamptz,
	"needs_reinforcement" boolean DEFAULT false NOT NULL,
	"retained" boolean DEFAULT false NOT NULL,
	"exposures" integer DEFAULT 0 NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"correct" integer DEFAULT 0 NOT NULL,
	"incorrect" integer DEFAULT 0 NOT NULL,
	"success_days" integer DEFAULT 0 NOT NULL,
	"last_activity_type" text,
	"first_seen_at" timestamptz,
	"last_seen_at" timestamptz,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "concept_state_pkey" PRIMARY KEY ("learner_id", "concept_id", "direction"),
	CONSTRAINT "concept_state_direction" CHECK ("direction" IN ('receptiva', 'productiva')),
	CONSTRAINT "concept_state_strength" CHECK ("review_strength" BETWEEN 0 AND 5),
	CONSTRAINT "concept_state_stage" CHECK ("stage" BETWEEN 0 AND 7)
);
--> statement-breakpoint
CREATE INDEX "evidence_events_learner_concept" ON "evidence_events" ("learner_id", "concept_id", "direction", "created_at");
--> statement-breakpoint
CREATE INDEX "evidence_events_learner_day" ON "evidence_events" ("learner_id", "local_day");
--> statement-breakpoint
CREATE INDEX "concept_state_due" ON "concept_state" ("learner_id", "due_at");
--> statement-breakpoint
ALTER TABLE "evidence_events" ADD CONSTRAINT "evidence_events_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE "concept_state" ADD CONSTRAINT "concept_state_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
