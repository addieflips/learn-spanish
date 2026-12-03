-- Undoes 20261203120000_saved_words. Only drops the table that migration
-- created: no earlier table, column or row is touched. Saved words are lost
-- (export them first from Me → Ajustes → Download my data if they matter).
DROP TABLE IF EXISTS "saved_words";
