-- Links a Firebase sign-in to a learner. The learner id stays a random value
-- kept in an httpOnly cookie; the Firebase uid never acts as a credential.
CREATE TABLE "accounts" (
	"firebase_uid" text PRIMARY KEY,
	"learner_id" text NOT NULL UNIQUE,
	"email" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_learner_id_learners_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "learners"("id") ON DELETE CASCADE;
