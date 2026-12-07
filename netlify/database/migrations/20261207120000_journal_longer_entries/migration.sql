-- Longer Journal entries (C2 curriculum CC2-7, Unit 83.L02): a 600–900-word
-- chronicle is saved as a Journal version, so entries, drafts and versions may
-- now hold up to 8,000 characters instead of 5,000. Only the limits change;
-- no column or row changes.
-- Undo: netlify/database/rollback/20261207120000_journal_longer_entries.down.sql
ALTER TABLE "journal_entries" DROP CONSTRAINT "journal_entries_body_length";
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_body_length" CHECK (char_length("body") <= 8000);
ALTER TABLE "journal_entries" DROP CONSTRAINT "journal_entries_draft_length";
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_draft_length" CHECK ("draft_body" IS NULL OR char_length("draft_body") <= 8000);
ALTER TABLE "journal_versions" DROP CONSTRAINT "journal_versions_body_length";
ALTER TABLE "journal_versions" ADD CONSTRAINT "journal_versions_body_length" CHECK (char_length("body") <= 8000);
