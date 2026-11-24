// Server-only database logic. Imported only from server function handlers,
// so none of this ships to the browser.
import { getDatabase } from "@netlify/database";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import { CARDS_BY_ID, DECKS, DECKS_BY_SLUG, TOTAL_CARDS } from "~/lib/decks";
import { verifyFirebaseToken } from "./auth.server";
import {
  MASTERED_BOX,
  SESSION_SIZE,
  intervalMinutes,
  nextBox,
  type Rating,
  type StudyMode,
} from "~/lib/scheduling";

const LEARNER_COOKIE = "sobremesa_learner";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

// ---------------------------------------------------------------------------
// Learner identity: an anonymous id kept in a cookie, one per browser.

export function readLearnerId(): string | null {
  const id = getCookie(LEARNER_COOKIE);
  return id && /^[a-zA-Z0-9-]{8,64}$/.test(id) ? id : null;
}

function writeLearnerCookie(id: string) {
  setCookie(LEARNER_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_YEAR_SECONDS,
  });
}

export function ensureLearnerId(): string {
  const existing = readLearnerId();
  const id = existing ?? crypto.randomUUID();
  // Refresh on every write so the cookie never quietly expires on a regular.
  writeLearnerCookie(id);
  return id;
}

// ---------------------------------------------------------------------------
// Shapes returned to the pages

export interface DeckSummary {
  slug: string;
  total: number;
  seen: number;
  mastered: number;
  due: number;
  fresh: number;
}

export interface HomeData {
  decks: DeckSummary[];
  cardsTotal: number;
  cardsSeen: number;
  cardsMastered: number;
  streakDays: number;
  studiedToday: boolean;
}

export interface QueueItem {
  cardId: string;
  box: number;
  isFresh: boolean;
}

export interface DeckSession {
  queue: QueueItem[];
  counts: DeckSummary;
  isExtraPass: boolean;
}

export interface ReviewResult {
  correct: boolean;
  box: number;
}

export interface ProgressData extends HomeData {
  reviews: number;
  correct: number;
  activeDays: number;
  longestStreakDays: number;
  boxSpread: number[];
  activity: { day: string; reviews: number }[];
  trickiest: { cardId: string; deckSlug: string; accuracy: number; timesSeen: number }[];
}

// ---------------------------------------------------------------------------
// Queries

interface ProgressRow {
  card_id: string;
  deck_slug: string;
  box: number;
  is_due: boolean;
  times_seen: number;
  times_correct: number;
}

interface LearnerRow {
  streak_days: number;
  longest_streak_days: number;
  /** Days since last study, by the database clock: 0 = today, 1 = yesterday. */
  days_since: number | null;
}

export async function loadProgressRows(learnerId: string): Promise<ProgressRow[]> {
  const db = getDatabase();
  const rows = await db.sql<ProgressRow>`
    SELECT card_id, deck_slug, box, (due_at <= now()) AS is_due, times_seen, times_correct
    FROM card_progress
    WHERE learner_id = ${learnerId}
  `;
  // Ignore rows for cards that no longer exist in the decks.
  return rows.filter((row) => CARDS_BY_ID.has(row.card_id));
}

export async function loadLearner(learnerId: string): Promise<LearnerRow | null> {
  const db = getDatabase();
  const rows = await db.sql<LearnerRow>`
    SELECT streak_days, longest_streak_days,
           (current_date - last_studied_on) AS days_since
    FROM learners
    WHERE id = ${learnerId}
  `;
  return rows[0] ?? null;
}

function summarizeDecks(rows: ProgressRow[]): DeckSummary[] {
  const rowsByDeck = new Map<string, ProgressRow[]>();
  for (const row of rows) {
    const list = rowsByDeck.get(row.deck_slug);
    if (list) list.push(row);
    else rowsByDeck.set(row.deck_slug, [row]);
  }
  return DECKS.map((deck) => {
    const deckRows = rowsByDeck.get(deck.slug) ?? [];
    const total = deck.cards.length;
    const seen = deckRows.length;
    return {
      slug: deck.slug,
      total,
      seen,
      mastered: deckRows.filter((row) => row.box >= MASTERED_BOX).length,
      due: deckRows.filter((row) => row.is_due).length,
      fresh: total - seen,
    };
  });
}

/**
 * The stored streak is only "live" if the learner studied today or yesterday.
 * Dates are compared on the database clock, so near midnight this can be a
 * few hours generous; the streak itself is updated with the browser's date.
 */
export function liveStreak(learner: LearnerRow | null) {
  if (!learner || learner.days_since === null) return { streakDays: 0, studiedToday: false };
  const daysSince = Number(learner.days_since);
  return {
    streakDays: daysSince <= 1 ? learner.streak_days : 0,
    studiedToday: daysSince <= 0,
  };
}

function emptyHome(): HomeData {
  return {
    decks: summarizeDecks([]),
    cardsTotal: TOTAL_CARDS,
    cardsSeen: 0,
    cardsMastered: 0,
    streakDays: 0,
    studiedToday: false,
  };
}

export async function getHomeData(): Promise<HomeData> {
  const learnerId = readLearnerId();
  if (!learnerId) return emptyHome();

  const [rows, learner] = await Promise.all([loadProgressRows(learnerId), loadLearner(learnerId)]);
  return {
    decks: summarizeDecks(rows),
    cardsTotal: TOTAL_CARDS,
    cardsSeen: rows.length,
    cardsMastered: rows.filter((row) => row.box >= MASTERED_BOX).length,
    ...liveStreak(learner),
  };
}

export async function getDeckSessionData(deckSlug: string): Promise<DeckSession> {
  const deck = DECKS_BY_SLUG.get(deckSlug);
  if (!deck) throw new Error(`Unknown deck: ${deckSlug}`);

  const learnerId = readLearnerId();
  const rows = learnerId ? (await loadProgressRows(learnerId)).filter((r) => r.deck_slug === deckSlug) : [];
  const counts = summarizeDecks(rows).find((summary) => summary.slug === deckSlug)!;

  const db = getDatabase();
  // Seen cards, most overdue first.
  const ordered = learnerId
    ? await db.sql<{ card_id: string; box: number; is_due: boolean }>`
        SELECT card_id, box, (due_at <= now()) AS is_due
        FROM card_progress
        WHERE learner_id = ${learnerId} AND deck_slug = ${deckSlug}
        ORDER BY due_at ASC
      `
    : [];
  const seen = ordered.filter((row) => CARDS_BY_ID.has(row.card_id));
  const seenIds = new Set(seen.map((row) => row.card_id));

  // Overdue cards lead, then the session is topped up with unseen cards.
  const due: QueueItem[] = seen
    .filter((row) => row.is_due)
    .map((row) => ({ cardId: row.card_id, box: row.box, isFresh: false }));
  const fresh: QueueItem[] = deck.cards
    .filter((card) => !seenIds.has(card.id))
    .map((card) => ({ cardId: card.id, box: 0, isFresh: true }));

  let queue = [...due, ...fresh].slice(0, SESSION_SIZE);
  let isExtraPass = false;

  // Nothing due and nothing new: offer an extra pass over the cards that
  // come back soonest, so the deck is never a dead end.
  if (queue.length === 0 && seen.length > 0) {
    queue = seen.slice(0, SESSION_SIZE).map((row) => ({ cardId: row.card_id, box: row.box, isFresh: false }));
    isExtraPass = true;
  }

  return { queue, counts, isExtraPass };
}

/** Anything that can run a query: a pooled client inside a transaction. */
export interface Queryable {
  query: (text: string, params?: unknown[]) => Promise<unknown>;
}

/**
 * Create the learner on first activity, then roll the streak forward using
 * the browser's local date: same day keeps it, the next day extends it,
 * anything later restarts it at 1. Used by lessons and card reviews alike.
 */
export async function touchLearner(client: Queryable, learnerId: string, localDate: string) {
  await client.query(`INSERT INTO learners (id) VALUES ($1) ON CONFLICT (id) DO NOTHING`, [learnerId]);
  await client.query(
    `UPDATE learners
       SET streak_days = s.next_streak,
           longest_streak_days = GREATEST(longest_streak_days, s.next_streak),
           last_studied_on = GREATEST(last_studied_on, $2::date)
      FROM (
        SELECT CASE
                 WHEN last_studied_on >= $2::date THEN streak_days
                 WHEN last_studied_on = $2::date - 1 THEN streak_days + 1
                 ELSE 1
               END AS next_streak
          FROM learners WHERE id = $1
      ) AS s
     WHERE learners.id = $1`,
    [learnerId, localDate],
  );
}

export async function recordReviewData(input: {
  cardId: string;
  rating: Rating;
  mode: StudyMode;
  localDate: string;
}): Promise<ReviewResult> {
  const card = CARDS_BY_ID.get(input.cardId);
  if (!card) throw new Error(`Unknown card: ${input.cardId}`);

  const learnerId = ensureLearnerId();
  const correct = input.rating !== "again";
  const db = getDatabase();
  const client = await db.pool.connect();

  try {
    await client.query("BEGIN");

    await touchLearner(client, learnerId, input.localDate);

    const current = await client.query<{ box: number }>(
      `SELECT box FROM card_progress WHERE learner_id = $1 AND card_id = $2 FOR UPDATE`,
      [learnerId, card.id],
    );
    const box = nextBox(current.rows[0]?.box ?? 0, input.rating);
    const restMinutes = intervalMinutes(box);

    await client.query(
      `INSERT INTO card_progress
         (learner_id, card_id, deck_slug, box, due_at, times_seen, times_correct, updated_at)
       VALUES ($1, $2, $3, $4, now() + make_interval(mins => $5), 1, $6, now())
       ON CONFLICT (learner_id, card_id) DO UPDATE SET
         box = EXCLUDED.box,
         due_at = EXCLUDED.due_at,
         times_seen = card_progress.times_seen + 1,
         times_correct = card_progress.times_correct + EXCLUDED.times_correct,
         updated_at = now()`,
      [learnerId, card.id, card.deckSlug, box, restMinutes, correct ? 1 : 0],
    );

    await client.query(
      `INSERT INTO review_events (learner_id, card_id, deck_slug, correct, mode, reviewed_on)
       VALUES ($1, $2, $3, $4, $5, $6::date)`,
      [learnerId, card.id, card.deckSlug, correct, input.mode, input.localDate],
    );

    await client.query("COMMIT");
    return { correct, box };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const ACTIVITY_DAYS = 28;
const TRICKIEST_LIMIT = 6;

export async function getProgressData(): Promise<ProgressData> {
  const learnerId = readLearnerId();
  const home = await getHomeData();
  const db = getDatabase();

  // Always return a full four-week grid, ending today.
  const activityRows = await db.sql<{ day: string; reviews: number }>`
    SELECT to_char(d.day, 'YYYY-MM-DD') AS day, COALESCE(r.reviews, 0)::int AS reviews
    FROM generate_series(current_date - ${ACTIVITY_DAYS - 1}::int, current_date, interval '1 day') AS d(day)
    LEFT JOIN (
      SELECT reviewed_on, count(*) AS reviews
      FROM review_events
      WHERE learner_id = ${learnerId ?? ""}
      GROUP BY reviewed_on
    ) r ON r.reviewed_on = d.day::date
    ORDER BY d.day
  `;
  const activity = activityRows.map((row) => ({ day: row.day, reviews: Number(row.reviews) }));

  if (!learnerId) {
    return {
      ...home,
      reviews: 0,
      correct: 0,
      activeDays: 0,
      longestStreakDays: 0,
      boxSpread: [0, 0, 0, 0, 0, 0],
      activity,
      trickiest: [],
    };
  }

  const [totals, learner, rows] = await Promise.all([
    db.sql<{ reviews: number; correct: number; active_days: number }>`
      SELECT count(*)::int AS reviews,
             count(*) FILTER (WHERE correct)::int AS correct,
             count(DISTINCT reviewed_on)::int AS active_days
      FROM review_events
      WHERE learner_id = ${learnerId}
    `,
    loadLearner(learnerId),
    loadProgressRows(learnerId),
  ]);

  const boxSpread = [0, 0, 0, 0, 0, 0];
  for (const row of rows) boxSpread[Math.min(Math.max(row.box, 0), 5)] += 1;

  // Cards answered wrong at least once, worst accuracy first.
  const trickiest = rows
    .filter((row) => row.times_seen > 0 && row.times_correct < row.times_seen)
    .map((row) => ({
      cardId: row.card_id,
      deckSlug: row.deck_slug,
      accuracy: row.times_correct / row.times_seen,
      timesSeen: row.times_seen,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.timesSeen - a.timesSeen)
    .slice(0, TRICKIEST_LIMIT);

  const total = totals[0] ?? { reviews: 0, correct: 0, active_days: 0 };
  return {
    ...home,
    reviews: Number(total.reviews),
    correct: Number(total.correct),
    activeDays: Number(total.active_days),
    longestStreakDays: learner?.longest_streak_days ?? 0,
    boxSpread,
    activity,
    trickiest,
  };
}

export async function resetProgressData(): Promise<{ ok: true }> {
  const learnerId = readLearnerId();
  if (learnerId) {
    const db = getDatabase();
    // Clear the learning history but keep the learner row, so a signed-in
    // account stays linked to it.
    await db.sql`DELETE FROM card_progress WHERE learner_id = ${learnerId}`;
    await db.sql`DELETE FROM review_events WHERE learner_id = ${learnerId}`;
    await db.sql`
      UPDATE learners SET streak_days = 0, longest_streak_days = 0, last_studied_on = NULL
      WHERE id = ${learnerId}
    `;
  }
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Accounts: Firebase sign-in linked to a learner.
//
// The cookie keeps holding a random learner id; the Firebase uid is only ever
// looked up after its token has been verified. Signing in:
//   - on a known account: switch this browser to the account's learner, and
//     fold in any progress this browser made while signed out;
//   - for a new account: adopt this browser's progress, or start fresh.

export interface AccountResult {
  email: string | null;
  /** True when this browser now points at a different learner than before. */
  switched: boolean;
}

/** Move a signed-out learner's progress into an account's learner, then remove it. */
async function mergeLearner(sourceId: string, targetId: string) {
  const db = getDatabase();
  const client = await db.pool.connect();
  try {
    await client.query("BEGIN");
    // Streak: keep whichever learner studied most recently; keep the best record.
    await client.query(
      `UPDATE learners t SET
         streak_days = CASE WHEN t.last_studied_on IS NULL OR s.last_studied_on > t.last_studied_on
                            THEN s.streak_days ELSE t.streak_days END,
         last_studied_on = GREATEST(t.last_studied_on, s.last_studied_on),
         longest_streak_days = GREATEST(t.longest_streak_days, s.longest_streak_days)
        FROM learners s
       WHERE t.id = $2 AND s.id = $1`,
      [sourceId, targetId],
    );
    // Cards studied on both: keep the most recent box and due date, add up the counts.
    await client.query(
      `UPDATE card_progress t SET
         box = CASE WHEN s.updated_at > t.updated_at THEN s.box ELSE t.box END,
         due_at = CASE WHEN s.updated_at > t.updated_at THEN s.due_at ELSE t.due_at END,
         times_seen = t.times_seen + s.times_seen,
         times_correct = t.times_correct + s.times_correct,
         updated_at = GREATEST(t.updated_at, s.updated_at)
        FROM card_progress s
       WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.card_id = t.card_id`,
      [sourceId, targetId],
    );
    // Cards only studied while signed out: move them over.
    await client.query(
      `UPDATE card_progress SET learner_id = $2
        WHERE learner_id = $1
          AND card_id NOT IN (SELECT card_id FROM card_progress WHERE learner_id = $2)`,
      [sourceId, targetId],
    );
    await client.query(`UPDATE review_events SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
    // Anything left (the merged duplicates) goes with the old learner.
    await client.query(`DELETE FROM learners WHERE id = $1`, [sourceId]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function signInData(idToken: string): Promise<AccountResult> {
  const user = await verifyFirebaseToken(idToken);
  const db = getDatabase();
  const current = readLearnerId();

  const [account] = await db.sql<{ learner_id: string }>`
    SELECT learner_id FROM accounts WHERE firebase_uid = ${user.uid}
  `;
  // This browser's learner can only be adopted or merged if it exists and
  // isn't already another account's learner.
  const [currentInfo] = current
    ? await db.sql<{ owned: boolean }>`
        SELECT EXISTS (SELECT 1 FROM accounts WHERE learner_id = ${current}) AS owned
          FROM learners WHERE id = ${current}
      `
    : [];
  const currentIsFree = Boolean(currentInfo) && !currentInfo.owned;

  let learnerId: string;
  if (account) {
    learnerId = account.learner_id;
    if (current && current !== learnerId && currentIsFree) await mergeLearner(current, learnerId);
    await db.sql`UPDATE accounts SET email = ${user.email} WHERE firebase_uid = ${user.uid}`;
  } else {
    const candidate = currentIsFree && current ? current : crypto.randomUUID();
    await db.sql`INSERT INTO learners (id) VALUES (${candidate}) ON CONFLICT (id) DO NOTHING`;
    await db.sql`
      INSERT INTO accounts (firebase_uid, learner_id, email) VALUES (${user.uid}, ${candidate}, ${user.email})
      ON CONFLICT (firebase_uid) DO NOTHING
    `;
    // If another tab created the account first, use the one that won.
    const [linked] = await db.sql<{ learner_id: string }>`
      SELECT learner_id FROM accounts WHERE firebase_uid = ${user.uid}
    `;
    learnerId = linked.learner_id;
  }

  writeLearnerCookie(learnerId);
  return { email: user.email, switched: learnerId !== current };
}

export function signOutData(): { ok: true } {
  // The next answer starts a fresh signed-out learner; the account's progress
  // stays safe and comes back on the next sign-in.
  deleteCookie(LEARNER_COOKIE, { path: "/" });
  return { ok: true };
}
