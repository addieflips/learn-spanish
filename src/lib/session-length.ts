// Session length (Blueprint §4.4, §8.5, §12.2; Tarjeta 02 S3): how much time
// the learner has, chosen once and changeable any time. It is never a daily
// requirement and nothing counts against a learner who stops early. It sizes
// review rounds and warm-ups, and tells the lesson player when a good place
// to stop has been reached.
//
// The minutes are the blueprint's starting values, to be tuned with data.
// Shared by the server and the pages: no content and no secrets here.

export type SessionLength = "corta" | "estandar" | "larga";

export interface SessionLengthInfo {
  id: SessionLength;
  minutes: number;
  /** English label. */
  label: string;
  /** The label in the Spanish interface. */
  labelEs: string;
  /** What a session of this length usually holds. */
  holds: string;
  holdsEs: string;
  /** Items in a Repaso round. */
  reviewItems: number;
  /** Most items in a lesson warm-up. */
  warmupItems: number;
  /**
   * New words a day before the lesson suggests letting them settle (Tarjeta 06
   * §11; Addie, 3 Dec 2026: about 5–8 for short sessions, 10–15 for long ones).
   * A suggestion, never a lock.
   */
  newWords: number;
}

export const SESSION_LENGTHS: readonly SessionLengthInfo[] = [
  { id: "corta", minutes: 5, label: "Short", labelEs: "Corta", holds: "Part of a lesson or a short review", holdsEs: "Parte de una lección o un repaso corto", reviewItems: 5, warmupItems: 2, newWords: 6 },
  { id: "estandar", minutes: 15, label: "Standard", labelEs: "Estándar", holds: "A lesson or two, with a warm-up", holdsEs: "Una lección o dos, con calentamiento", reviewItems: 8, warmupItems: 3, newWords: 10 },
  { id: "larga", minutes: 30, label: "Long", labelEs: "Larga", holds: "Several lessons and a longer review", holdsEs: "Varias lecciones y un repaso más largo", reviewItems: 12, warmupItems: 4, newWords: 15 },
];

export const DEFAULT_SESSION_LENGTH: SessionLength = "estandar";

export function isSessionLength(value: unknown): value is SessionLength {
  return value === "corta" || value === "estandar" || value === "larga";
}

/** Items in the welcome-back refresh after a long break (today-plan.ts): about 2–3 minutes, 40 seconds an item. */
export function refreshSize(length: SessionLength): number {
  return length === "corta" ? 3 : 4;
}

export function sessionLengthInfo(id: SessionLength): SessionLengthInfo {
  return SESSION_LENGTHS.find((s) => s.id === id) ?? SESSION_LENGTHS[1];
}

// ---------------------------------------------------------------------------
// The current sitting, kept in this browser only (a per-device convenience:
// losing it just means no "good place to stop" suggestion). A sitting starts
// with the first lesson or review step and ends after a quiet half hour.

const SITTING_KEY = "sobremesa.sitting";
/** A gap this long starts a new sitting. */
export const SITTING_IDLE_MS = 30 * 60_000;

export interface Sitting {
  startedAt: number;
  lastActiveAt: number;
  /** The "good place to stop" was already offered in this sitting. */
  stopOffered: boolean;
}

let memorySitting: Sitting | null = null;

function readSitting(): Sitting | null {
  try {
    const raw = window.localStorage.getItem(SITTING_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Sitting>;
      if (typeof parsed.startedAt === "number" && typeof parsed.lastActiveAt === "number") {
        return { startedAt: parsed.startedAt, lastActiveAt: parsed.lastActiveAt, stopOffered: parsed.stopOffered === true };
      }
    }
  } catch {
    // Storage blocked or unreadable: fall back to memory for this page.
  }
  return memorySitting;
}

function writeSitting(sitting: Sitting) {
  memorySitting = sitting;
  try {
    window.localStorage.setItem(SITTING_KEY, JSON.stringify(sitting));
  } catch {
    // Storage blocked: memory keeps it for this page.
  }
}

/** The sitting after activity at `now`: continues the current one, or starts a new one after a quiet gap. */
export function nextSitting(previous: Sitting | null, now: number): Sitting {
  if (!previous || now - previous.lastActiveAt > SITTING_IDLE_MS || now < previous.startedAt) {
    return { startedAt: now, lastActiveAt: now, stopOffered: false };
  }
  return { ...previous, lastActiveAt: now };
}

/** Records activity now and returns the sitting (browser only). */
export function touchSitting(now: number = Date.now()): Sitting {
  const sitting = nextSitting(readSitting(), now);
  writeSitting(sitting);
  return sitting;
}

/** The current sitting without recording activity, or null if it has gone quiet (browser only). */
export function peekSitting(now: number = Date.now()): Sitting | null {
  const sitting = readSitting();
  return sitting && now - sitting.lastActiveAt <= SITTING_IDLE_MS ? sitting : null;
}

export function markStopOffered() {
  const sitting = readSitting();
  if (sitting) writeSitting({ ...sitting, stopOffered: true });
}

/** Whether the learner's chosen time has been used in this sitting. */
export function timeUsed(sitting: Sitting | null, length: SessionLength, now: number = Date.now()): boolean {
  return !!sitting && now - sitting.startedAt >= sessionLengthInfo(length).minutes * 60_000;
}

/** Whether to offer a good place to stop before the next step. */
export function shouldOfferStop(sitting: Sitting, length: SessionLength, now: number = Date.now()): boolean {
  return !sitting.stopOffered && timeUsed(sitting, length, now);
}

/**
 * Whether the next step would add new words past the day's suggested amount.
 * `seenToday` counts words first met today (saved ones plus this visit's).
 */
export function newWordsReached(seenToday: number, nextNew: number, length: SessionLength): boolean {
  return nextNew > 0 && seenToday >= sessionLengthInfo(length).newWords;
}
