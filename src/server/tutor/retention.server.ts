// Tutor message retention (R26: 90 days, approved 1 Dec 2026). Kept in its own
// module with no request-only imports, so the daily scheduled function
// (netlify/functions/tutor-cleanup.mts) can run it outside a page request.
import { db as getDatabase } from "../db.server";

/** Deletes every expired tutor message. Returns how many were deleted. */
export async function purgeExpiredMessages(): Promise<number> {
  const rows = await getDatabase().sql<{ n: number }>`
    WITH gone AS (DELETE FROM tutor_messages WHERE expires_at <= now() RETURNING 1) SELECT count(*)::int AS n FROM gone`;
  return rows[0]?.n ?? 0;
}
