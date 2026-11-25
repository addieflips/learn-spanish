// Turns unexpected server failures into plain-language errors for the page,
// while the full technical detail (SQL, stack trace) goes only to the server
// log, tagged with a short reference the learner can quote.
import { randomBytes } from "node:crypto";
import { FRIENDLY_ERRORS, type FriendlyErrorKey } from "~/lib/errors";
import { RateLimitError, markTooManyRequests } from "./rate-limit.server";

/** Errors from the router (not found, redirects) must pass through untouched. */
function isRouterSignal(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const e = error as Record<string, unknown>;
  return e.isNotFound === true || e.isRedirect === true || (e.options !== undefined && "statusCode" in e);
}

export function newErrorRef() {
  return randomBytes(4).toString("hex").slice(0, 6).toUpperCase();
}

/** Run a server action; if it fails, log the details and throw a friendly error instead. */
export async function withFriendlyErrors<T>(key: FriendlyErrorKey, action: () => Promise<T> | T): Promise<T> {
  try {
    return await action();
  } catch (error) {
    if (isRouterSignal(error)) throw error;
    if (error instanceof RateLimitError) {
      // Too many requests: answer 429 with a calm message; nothing was lost.
      markTooManyRequests(error);
      const friendly = new Error(FRIENDLY_ERRORS.rateLimit);
      friendly.stack = undefined;
      throw friendly;
    }
    const ref = newErrorRef();
    console.error(`[sobremesa] ${key} failed (ref ${ref})`, error);
    const friendly = new Error(`${FRIENDLY_ERRORS[key]} (ref ${ref})`);
    friendly.stack = undefined;
    throw friendly;
  }
}
