-- Undoes 20261207120000_journal_longer_entries: the limits go back to 5,000
-- characters. It fails (and changes nothing) while any entry, draft or version
-- is longer than 5,000; shorten or export those first. No row is deleted.
ALTER TABLE "journal_entries" DROP CONSTRAINT "journal_entries_body_length";
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_body_length" CHECK (char_length("body") <= 5000);
ALTER TABLE "journal_entries" DROP CONSTRAINT "journal_entries_draft_length";
ALTER TABLE "journal_entries" ADD CONSTRAINT "journal_entries_draft_length" CHECK ("draft_body" IS NULL OR char_length("draft_body") <= 5000);
ALTER TABLE "journal_versions" DROP CONSTRAINT "journal_versions_body_length";
ALTER TABLE "journal_versions" ADD CONSTRAINT "journal_versions_body_length" CHECK (char_length("body") <= 5000);
