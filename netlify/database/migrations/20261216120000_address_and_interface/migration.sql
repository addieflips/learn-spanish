-- Tú or usted, and the interface language (template review fix 5; Blueprint
-- §12.3 decision D2; product requirements §16). Additive only: two new
-- columns with defaults; no existing column or row changes.
--
-- address: how Sobremesa speaks to the learner in Spanish: 'tu' (the
--   default, the usual choice for an app in Mexico) or 'usted'. It changes the
--   app's own Spanish (the Spanish interface, greetings, later the tutor),
--   never the lessons, which teach both.
-- interface_language: 'en' (the default: English with fixed Spanish words for
--   core ideas) or 'es' (Spanish interface, offered from A2).
-- Undo: netlify/database/rollback/20261216120000_address_and_interface.down.sql
ALTER TABLE "learner_preferences" ADD COLUMN "address" text DEFAULT 'tu' NOT NULL;
--> statement-breakpoint
ALTER TABLE "learner_preferences" ADD COLUMN "interface_language" text DEFAULT 'en' NOT NULL;
--> statement-breakpoint
ALTER TABLE "learner_preferences" ADD CONSTRAINT "learner_preferences_address" CHECK ("address" IN ('tu', 'usted'));
--> statement-breakpoint
ALTER TABLE "learner_preferences" ADD CONSTRAINT "learner_preferences_interface_language" CHECK ("interface_language" IN ('en', 'es'));
