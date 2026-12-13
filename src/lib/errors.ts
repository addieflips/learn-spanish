// Plain-language error messages shared by the server and the pages. Technical
// details never reach the learner; they are logged with a short reference.

export const FRIENDLY_ERRORS = {
  home: "We couldn't load your decks just now.",
  inicio: "We couldn't load your next step just now.",
  path: "We couldn't load your path just now.",
  session: "We couldn't open this deck just now.",
  review: "That answer didn't save.",
  progress: "We couldn't load your progress just now.",
  reset: "We couldn't reset your progress.",
  search: "Search isn't working just now.",
  signIn: "We couldn't connect your account.",
  signOut: "We couldn't finish signing you out.",
  unit: "We couldn't open this unit just now.",
  lesson: "We couldn't open this lesson just now.",
  lessonAnswer: "That answer didn't save.",
  practice: "We couldn't open your review just now.",
  practiceAnswer: "That answer didn't save.",
  placement: "We couldn't open the check just now.",
  placementAnswer: "That answer didn't save.",
  journal: "We couldn't open your journal just now.",
  journalSave: "That didn't save.",
  preferences: "That setting didn't save. Try again in a moment.",
  settings: "We couldn't load your settings just now.",
  myData: "We couldn't prepare your data just now. Nothing was changed.",
  deleteData: "We couldn't delete your data just now, so nothing was deleted.",
  consent: "That choice didn't save. Try again in a moment.",
  themes: "We couldn't open this theme just now.",
  themeAnswer: "That didn't save. Try again in a moment.",
  savedWords: "That didn't save. Try again in a moment.",
  taller: "We couldn't open your sound practice just now.",
  tallerAnswer: "That answer didn't save.",
  rateLimit: "You're going a little fast. Wait a minute and try again; nothing was lost.",
} as const;

export type FriendlyErrorKey = keyof typeof FRIENDLY_ERRORS;

/** The "(ref ABC123)" tag added by the server, if the error carries one. */
export function errorRef(error: unknown): string | null {
  const message = error instanceof Error ? error.message : typeof error === "string" ? error : "";
  return /\(ref ([A-Z0-9]{6})\)/.exec(message)?.[1] ?? null;
}

/** True when the browser reports it has no connection. */
export function isOffline() {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}
