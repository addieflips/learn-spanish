// What may leave Sobremesa for the AI provider (Requisitos §12.2, S15
// acceptance b): learning facts and the text the learner chose to send,
// never who they are. Every request is checked here before it is sent.

export interface Identifiers {
  learnerId?: string | null;
  email?: string | null;
  firebaseUid?: string | null;
  ip?: string | null;
}

export class PrivacyError extends Error {
  constructor(what: string) {
    super(`A tutor request would have sent the learner's ${what}; nothing was sent`);
    this.name = "PrivacyError";
  }
}

/** Email addresses written anywhere in the payload (also those a learner typed). */
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/**
 * Throws PrivacyError if the serialized request contains any identifier of
 * the learner. Email addresses the learner typed into their own text are
 * masked instead (they wrote them; the provider doesn't need them).
 */
export function guardOutgoing<T>(payload: T, ids: Identifiers): T {
  const masked = JSON.parse(JSON.stringify(payload).replace(EMAIL, "[email]")) as T;
  const text = JSON.stringify(masked);
  const checks: [string, string | null | undefined][] = [
    ["learner id", ids.learnerId],
    ["email", ids.email],
    ["sign-in id", ids.firebaseUid],
    ["IP address", ids.ip],
  ];
  for (const [what, value] of checks) {
    if (value && value.length >= 4 && text.includes(value)) throw new PrivacyError(what);
  }
  return masked;
}
