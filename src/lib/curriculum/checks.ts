// Shared rules for the checks that report part by part: the skip check (D3)
// and the A1 level check (U15.L12). Client-safe: no lesson content here.
//
// A part is «Logrado» at 80 % or more of its items (curriculum §11.5; for
// 2–4 items that means every one). The threshold is initial [P]: real data
// and an assessment specialist will calibrate it (Tarjeta 04 §13.3).

export const PASS_SHARE = 0.8;

/**
 * Whether a part's result can no longer change: either it can't reach the
 * threshold any more, or it has reached it whatever the rest.
 */
export function partSettled(total: number, answered: number, correct: number): boolean {
  if (answered >= total) return true;
  const remaining = total - answered;
  return correct + remaining < PASS_SHARE * total || correct >= PASS_SHARE * total;
}

export function partAchieved(total: number, correct: number): boolean {
  return correct >= PASS_SHARE * total;
}

export interface CheckEvent {
  activity_id: string;
  correct: boolean;
}

export interface PartTally {
  total: number;
  answered: number;
  correct: number;
  /** null: no settled attempt yet. */
  achieved: boolean | null;
}

/**
 * Pure: a part's latest attempt whose result is settled. Events in time order.
 * Every attempt at a part starts with its first item (later items can be
 * skipped, never the first); within an attempt the first answer counts.
 */
export function latestSettledAttempt(itemIds: readonly string[], events: readonly CheckEvent[]): PartTally {
  const total = itemIds.length;
  const attempts: Map<string, boolean>[] = [];
  for (const e of events) {
    const at = itemIds.indexOf(e.activity_id);
    if (at < 0) continue;
    if (at === 0) attempts.push(new Map());
    const current = attempts.at(-1);
    if (current && !current.has(e.activity_id)) current.set(e.activity_id, e.correct);
  }
  for (let i = attempts.length - 1; i >= 0; i--) {
    const answered = attempts[i].size;
    const correct = [...attempts[i].values()].filter(Boolean).length;
    if (partSettled(total, answered, correct)) return { total, answered, correct, achieved: partAchieved(total, correct) };
  }
  return { total, answered: 0, correct: 0, achieved: null };
}
