// Rate limits for the write endpoints (decision R21; audit P0-4: "nothing
// stops scripted abuse filling the database"). Fixed windows counted in the
// database, so the limit holds across Netlify's server instances.
//
// The limits are generous for a person and low for a script. A learner who
// hits one sees a friendly message and can carry on a minute later; nothing is
// lost. Starting values, to be tuned with real traffic.
import { getRequestHeader, setResponseStatus } from "@tanstack/react-start/server";
import { db as getDatabase } from "./db.server";

export interface Limit {
  /** How many requests the window allows. */
  max: number;
  /** Window length in seconds. */
  windowSeconds: number;
}

export const LIMITS = {
  /** Answers from one learner: about one a second, sustained. */
  answersPerLearner: { max: 60, windowSeconds: 60 },
  /** Answers from one network (a school or office may share it). */
  answersPerIp: { max: 600, windowSeconds: 60 },
  /** New anonymous learners from one network: each first answer creates a row. */
  newLearnersPerIp: { max: 30, windowSeconds: 3600 },
  /** Sign-in attempts from one network. */
  signInsPerIp: { max: 20, windowSeconds: 600 },
  /** Journal saves by one learner: autosave sends one every few seconds while typing. */
  journalWritesPerLearner: { max: 60, windowSeconds: 60 },
  /** Preference changes by one learner (session length). */
  preferenceWritesPerLearner: { max: 30, windowSeconds: 60 },
  /** AI tutor turns by one learner per day (approved with the tutor plan, 1 Dec 2026). */
  tutorTurnsPerLearner: { max: 40, windowSeconds: 86400 },
  /** AI feedback on Journal entries by one learner per day. */
  journalFeedbackPerLearner: { max: 10, windowSeconds: 86400 },
  /** Saving and removing saved words by one learner. */
  savedWordWritesPerLearner: { max: 60, windowSeconds: 60 },
  /** Consent changes by one learner. */
  consentWritesPerLearner: { max: 30, windowSeconds: 60 },
  /** Full data downloads by one learner (each reads every table). */
  exportsPerLearner: { max: 10, windowSeconds: 3600 },
  /** Progress resets by one learner. */
  resetsPerLearner: { max: 10, windowSeconds: 3600 },
} as const satisfies Record<string, Limit>;

/** Thrown when a limit is exceeded; the server function answers 429. */
export class RateLimitError extends Error {
  readonly retryAfterSeconds: number;
  constructor(retryAfterSeconds: number) {
    super("Too many requests");
    this.name = "RateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

/**
 * Counts one request in `bucket` and throws RateLimitError once the window's
 * limit is passed. Returns the count so far.
 */
export async function hit(bucket: string, limit: Limit, now: Date = new Date()): Promise<number> {
  const windowMs = limit.windowSeconds * 1000;
  const windowStart = new Date(Math.floor(now.getTime() / windowMs) * windowMs);
  const [row] = await getDatabase().sql<{ count: number }>`
    INSERT INTO rate_limits (bucket, window_start, count) VALUES (${bucket}, ${windowStart}, 1)
    ON CONFLICT (bucket, window_start) DO UPDATE SET count = rate_limits.count + 1
    RETURNING count`;
  // Now and then, drop windows older than a day so the table stays small.
  // Measured from `now`, the same clock as the window, never the database's.
  if (Math.random() < 0.01) {
    const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    await getDatabase().sql`DELETE FROM rate_limits WHERE window_start < ${dayAgo}`;
  }
  if (row.count > limit.max) {
    throw new RateLimitError(Math.ceil((windowStart.getTime() + windowMs - now.getTime()) / 1000));
  }
  return row.count;
}

/**
 * The client's address. Netlify sets x-nf-client-connection-ip; elsewhere the
 * first x-forwarded-for entry. Unknown in tests and local development.
 */
export function clientIp(): string {
  const netlify = safeHeader("x-nf-client-connection-ip");
  if (netlify) return netlify.trim();
  const forwarded = safeHeader("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function safeHeader(name: string): string | undefined {
  try {
    return getRequestHeader(name) ?? undefined;
  } catch {
    return undefined; // outside a request (tests, scripts)
  }
}

/** Sets status 429 and Retry-After on the current response, when there is one. */
export function markTooManyRequests(error: RateLimitError) {
  try {
    setResponseStatus(429);
  } catch {
    // outside a request
  }
  return error;
}
