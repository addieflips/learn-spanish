// Dates as the learner sees them. Answers are stamped with the browser's own
// local date, so streaks and the activity grid follow the learner's day, not
// the server's (UTC) one.
import { useEffect, useState } from "react";

/** Today's date in the browser's own time zone, as YYYY-MM-DD. */
export function localDate(now = new Date()) {
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** The date `days` before `day` (YYYY-MM-DD). */
export function shiftDay(day: string, days: number) {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * The learner's local date. Starts as the server's date so the first render
 * matches the server-rendered page, then switches to the browser's date.
 */
export function useLocalToday(serverToday: string) {
  const [today, setToday] = useState(serverToday);
  useEffect(() => setToday(localDate()), []);
  return today;
}

export type RachaState = "new" | "today" | "paused";

export interface RachaStatus {
  state: RachaState;
  /** Days studied in the 7 days ending today. */
  daysThisWeek: number;
}

/**
 * Where the racha stands. It counts every study day and never resets: a day
 * off simply pauses it, and the next study day carries on from the same number.
 */
export function rachaStatus(
  streak: { studyDays: number; lastStudiedOn: string | null; recent: { day: string }[] },
  today: string,
): RachaStatus {
  const weekStart = shiftDay(today, -6);
  const daysThisWeek = streak.recent.filter((d) => d.day >= weekStart && d.day <= today).length;
  if (streak.studyDays === 0 || !streak.lastStudiedOn) return { state: "new", daysThisWeek };
  return { state: streak.lastStudiedOn >= today ? "today" : "paused", daysThisWeek };
}

/** One gentle line about the racha. No pressure, no countdowns. */
export function rachaHint(status: RachaStatus) {
  if (status.state === "new") return "Answer one card to begin";
  if (status.state === "today") return "Today counts";
  return "Paused. It picks up whenever you're back";
}

/** rachaHint in the learner's interface language (t from ui-language's useT). */
export function rachaHintIn(status: RachaStatus, t: (en: string, es: string | readonly [string, string]) => string) {
  if (status.state === "new") return t(rachaHint(status), ["Responde una tarjeta para empezar", "Responda una tarjeta para empezar"]);
  if (status.state === "today") return t(rachaHint(status), "Hoy cuenta");
  return t(rachaHint(status), ["En pausa. Sigue cuando vuelvas", "En pausa. Sigue cuando vuelva"]);
}
