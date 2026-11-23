// Leitner-style boxes. A card's box decides how long it rests before it is
// due again. Box 0 is "just missed"; box 5 is mastered.
export const BOX_INTERVAL_MINUTES = [10, 1440, 4320, 10080, 23040, 57600] as const;
export const BOX_NAMES = ["Nuevo", "Frágil", "Asentado", "Familiar", "Sólido", "Dominado"] as const;
export const MAX_BOX = BOX_INTERVAL_MINUTES.length - 1;
export const MASTERED_BOX = MAX_BOX;
export const SESSION_SIZE = 12;

export type Rating = "again" | "good" | "easy";
export type StudyMode = "flip" | "choice";

/** Box a card moves to after a rating: missed → back to 0, good → up one, easy → up two. */
export function nextBox(box: number, rating: Rating): number {
  if (rating === "again") return 0;
  return Math.min(box + (rating === "easy" ? 2 : 1), MAX_BOX);
}

export function intervalMinutes(box: number): number {
  return BOX_INTERVAL_MINUTES[Math.min(Math.max(box, 0), MAX_BOX)];
}

/** Human-readable rest period for a box, e.g. "10 min", "1 day", "1 week". */
export function restLabel(box: number): string {
  const minutes = intervalMinutes(box);
  if (minutes < 60) return `${minutes} min`;
  const days = Math.round(minutes / 1440);
  return days === 1 ? "1 day" : days === 7 ? "1 week" : `${days} days`;
}

export function boxName(box: number): string {
  return BOX_NAMES[Math.min(Math.max(box, 0), MAX_BOX)];
}
