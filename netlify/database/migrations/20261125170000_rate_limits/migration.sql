-- Request counters for rate limits (decision R21; Blueprint §14 item 4,
-- audit P0-4). Additive only. One row per bucket (e.g. "answers:learner:<id>")
-- and fixed time window; rows older than a day are pruned by the server.
-- Kept in the database, not in memory, because Netlify runs several server
-- instances and an in-memory counter would let traffic through each one.
CREATE TABLE "rate_limits" (
	"bucket" text NOT NULL,
	"window_start" timestamptz NOT NULL,
	"count" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "rate_limits_pkey" PRIMARY KEY ("bucket", "window_start")
);
--> statement-breakpoint
CREATE INDEX "rate_limits_window" ON "rate_limits" ("window_start");
