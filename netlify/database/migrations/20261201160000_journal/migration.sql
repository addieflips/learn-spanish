-- Journal (decision R4; Blueprint §10.3; Tarjeta 02 §15, S16). Additive only:
-- no existing table, column or row changes.
--
-- journal_entries: one row per entry, private to its learner. Every read and
-- write is filtered by learner_id on the server; nobody else can open it.
--   body: the last saved text ('' until the entry is saved the first time).
--   draft_body: text autosaved while writing and not yet saved; NULL when
--     there is nothing unsaved. Leaving the page keeps it, so writing can be
--     paused and resumed on any device signed in to the same account.
--   saved_at: when the entry was last saved; NULL for an entry that is still
--     only a draft.
--   prompt_id / prompt_text: the prompt it answers (a Journal prompt for the
--     learner's unit, or a lesson's Journal task), NULL for a free entry.
--   source: 'diario' (written in the Journal) or 'leccion' (a lesson's
--     Journal task, saved when the learner submitted it), with lesson_id and
--     activity_id for the latter.
-- journal_versions: each save keeps the text as it was, so earlier versions
-- stay readable ("see how your Spanish has grown").
--
-- Deleting an entry deletes its versions; deleting a learner deletes both.
-- Entries are never sent to any outside service (AI feedback needs its own
-- consent, R24, and is not built).
CREATE TABLE "journal_entries" (
	"id" text PRIMARY KEY,
	"learner_id" text NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"draft_body" text,
	"prompt_id" text,
	"prompt_text" text,
	"source" text DEFAULT 'diario' NOT NULL,
	"lesson_id" text,
	"activity_id" text,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL,
	"saved_at" timestamptz,
	CONSTRAINT "journal_entries_source" CHECK ("source" IN ('diario', 'leccion')),
	CONSTRAINT "journal_entries_body_length" CHECK (char_length("body") <= 5000),
	CONSTRAINT "journal_entries_draft_length" CHECK ("draft_body" IS NULL OR char_length("draft_body") <= 5000)
);
--> statement-breakpoint
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
--> statement-breakpoint
CREATE INDEX "journal_entries_learner_updated" ON "journal_entries" ("learner_id", "updated_at");
--> statement-breakpoint
CREATE TABLE "journal_versions" (
	"id" bigserial PRIMARY KEY,
	"entry_id" text NOT NULL,
	"learner_id" text NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	CONSTRAINT "journal_versions_body_length" CHECK (char_length("body") <= 5000)
);
--> statement-breakpoint
ALTER TABLE "journal_versions" ADD CONSTRAINT "journal_versions_entry_id_journal_entries_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "journal_entries"("id") ON DELETE CASCADE;
--> statement-breakpoint
CREATE INDEX "journal_versions_entry" ON "journal_versions" ("entry_id", "created_at");
