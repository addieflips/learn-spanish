// Server-only database logic. Imported only from server function handlers,
// so none of this ships to the browser.
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import { verifyFirebaseToken } from "./auth.server";
import {
  CARDS_BY_ID,
  DECKS,
  DECKS_BY_SLUG,
  TOTAL_CARDS,
  buildChoices,
  deckInfo,
  searchDecks,
  studyCard,
  studyDeck,
  type Choice,
  type DeckInfo,
  type StudyCard,
  type StudyDeck,
} from "./catalog.server";
import { db as getDatabase } from "./db.server";
import { clearEvidence, mergeEvidence } from "./evidence.server";
import { mergeJournal } from "./journal-store.server";
import { clearLessonProgress, mergeLessonProgress } from "./lesson-progress.server";
import { mergeConsents } from "./my-data.server";
import { mergePreferences } from "./preferences.server";
import { mergeSavedWords } from "./saved-words-store.server";
import { mergeTutor } from "./tutor/store.server";
import { LIMITS, clientIp, hit } from "./rate-limit.server";
import {
  MAX_BOX,
  SESSION_SIZE,
  isStrong,
  scheduleReview,
  stageFor,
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

/**
 * Rate limits (R21) for one answer, from decks or lessons: answers per learner
 * and per network, and how many new anonymous learners one network can create
 * (each first answer makes a row). Throws RateLimitError.
 */
export async function limitAnswer() {
  const ip = clientIp();
  const existing = readLearnerId();
  if (existing) await hit(`answers:learner:${existing}`, LIMITS.answersPerLearner);
  else if (ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
  if (ip !== "unknown") await hit(`answers:ip:${ip}`, LIMITS.answersPerIp);
}

type Client = Awaited<ReturnType<ReturnType<typeof getDatabase>["pool"]["connect"]>>;

/**
 * Creates the learner on their first answer and counts the day for the racha.
 * last_studied_on and streak_days count study days; a gap never resets them
 * (the racha pauses instead). Inside the caller's transaction.
 */
export async function markStudyDay(client: Client, learnerId: string, localDate: string) {
  await client.query(`INSERT INTO learners (id) VALUES ($1) ON CONFLICT (id) DO NOTHING`, [learnerId]);
  await client.query(
    `UPDATE learners
        SET streak_days = CASE WHEN last_studied_on IS NULL OR last_studied_on < $2::date
                               THEN streak_days + 1 ELSE streak_days END,
            longest_streak_days = GREATEST(longest_streak_days,
              CASE WHEN last_studied_on IS NULL OR last_studied_on < $2::date
                   THEN streak_days + 1 ELSE streak_days END),
            last_studied_on = GREATEST(last_studied_on, $2::date)
      WHERE id = $1`,
    [learnerId, localDate],
  );
}

// ---------------------------------------------------------------------------
// Shapes returned to the pages

export interface DeckSummary {
  slug: string;
  total: number;
  seen: number;
  strong: number;
  due: number;
  fresh: number;
}

/**
 * The racha (streak) counts every day the learner has studied. It never
 * resets: after a break it simply pauses and carries on from the same number.
 * Dates are the learner's own local dates, as sent with each answer.
 */
export interface StreakInfo {
  studyDays: number;
  lastStudiedOn: string | null;
  /** Up to the 40 most recent study days, newest first, with answer counts. */
  recent: { day: string; reviews: number }[];
}

export interface HomeData {
  decks: DeckInfo[];
  summaries: DeckSummary[];
  cardsTotal: number;
  cardsSeen: number;
  cardsStrong: number;
  streak: StreakInfo;
  /** The server's date, used until the page knows the learner's own date. */
  serverToday: string;
}

export interface QueueItem {
  card: StudyCard;
  choices: Choice[];
  box: number;
  /** Stage to show (see stageFor): differs from box only for old, unproven cards. */
  stage: number;
  isFresh: boolean;
}

export interface DeckSession {
  deck: StudyDeck;
  queue: QueueItem[];
  counts: DeckSummary;
  isExtraPass: boolean;
}

export interface ReviewResult {
  correct: boolean;
  box: number;
  stage: number;
  /** False when the answer was practice and left the schedule unchanged. */
  counted: boolean;
  strong: boolean;
}

export interface ProgressDeck {
  slug: string;
  title: string;
  english: string;
  level: DeckInfo["level"];
  accent: DeckInfo["accent"];
}

export interface ProgressData {
  cardsTotal: number;
  cardsSeen: number;
  cardsStrong: number;
  streak: StreakInfo;
  serverToday: string;
  reviews: number;
  correct: number;
  /** Cards per review-strength stage, Nuevo … Arraigado. */
  stageSpread: number[];
  decks: ProgressDeck[];
  summaries: DeckSummary[];
  /** First decks of the ladder, for the empty state. */
  starterDecks: DeckInfo[];
  trickiest: { cardId: string; es: string; en: string; accent: DeckInfo["accent"]; accuracy: number; timesSeen: number }[];
}

// ---------------------------------------------------------------------------
// Queries

interface ProgressRow {
  card_id: string;
  deck_slug: string;
  box: number;
  recall_days: number;
  is_due: boolean;
}

async function loadProgressRows(learnerId: string): Promise<ProgressRow[]> {
  const rows = await getDatabase().sql<ProgressRow>`
    SELECT card_id, deck_slug, box, recall_days, (due_at <= now()) AS is_due
    FROM card_progress
    WHERE learner_id = ${learnerId}
  `;
  // Ignore rows for cards that no longer exist in the decks.
  return rows.filter((row) => CARDS_BY_ID.has(row.card_id));
}

async function loadStreak(learnerId: string | null): Promise<StreakInfo> {
  if (!learnerId) return { studyDays: 0, lastStudiedOn: null, recent: [] };
  // A study day is any day with deck practice, lesson work (answers or explanations
  // read) or typed review (answers with an activity id and no lesson id). The count
  // per day is answers given: deck reviews plus lesson and review answers.
  const rows = await getDatabase().sql<{ day: string; reviews: number; total: number }>`
    WITH activity AS (
      SELECT reviewed_on AS day, 1 AS answers FROM review_events WHERE learner_id = ${learnerId}
      UNION ALL
      SELECT local_day AS day, CASE WHEN result = 'visto' THEN 0 ELSE 1 END AS answers
      FROM evidence_events WHERE learner_id = ${learnerId} AND (lesson_id IS NOT NULL OR activity_id IS NOT NULL)
    )
    SELECT to_char(day, 'YYYY-MM-DD') AS day, sum(answers)::int AS reviews, count(*) OVER ()::int AS total
    FROM activity
    GROUP BY day
    ORDER BY day DESC
    LIMIT 40
  `;
  const recent = rows.map((row) => ({ day: row.day, reviews: Number(row.reviews) }));
  return {
    studyDays: Number(rows[0]?.total ?? 0),
    lastStudiedOn: recent[0]?.day ?? null,
    recent,
  };
}

function serverToday() {
  return new Date().toISOString().slice(0, 10);
}

function summarizeDecks(rows: ProgressRow[]): DeckSummary[] {
  const rowsByDeck = new Map<string, ProgressRow[]>();
  for (const row of rows) {
    const list = rowsByDeck.get(row.deck_slug);
    if (list) list.push(row);
    else rowsByDeck.set(row.deck_slug, [row]);
  }
  return DECKS.map((deck) => summarizeDeck(deck.slug, deck.cards.length, rowsByDeck.get(deck.slug) ?? []));
}

function summarizeDeck(slug: string, total: number, deckRows: ProgressRow[]): DeckSummary {
  const seen = deckRows.length;
  return {
    slug,
    total,
    seen,
    strong: deckRows.filter((row) => isStrong(row.box, row.recall_days)).length,
    due: deckRows.filter((row) => row.is_due).length,
    fresh: total - seen,
  };
}

export async function getHomeData(): Promise<HomeData> {
  const learnerId = readLearnerId();
  const [rows, streak] = await Promise.all([
    learnerId ? loadProgressRows(learnerId) : Promise.resolve([]),
    loadStreak(learnerId),
  ]);
  return {
    decks: DECKS.map(deckInfo),
    summaries: summarizeDecks(rows),
    cardsTotal: TOTAL_CARDS,
    cardsSeen: rows.length,
    cardsStrong: rows.filter((row) => isStrong(row.box, row.recall_days)).length,
    streak,
    serverToday: serverToday(),
  };
}

/** Slugs of decks matching a search, in ladder order. */
export function searchDeckData(query: string): string[] {
  return searchDecks(query);
}

/** A study session for one deck, or null if there is no such deck. */
export async function getDeckSessionData(deckSlug: string): Promise<DeckSession | null> {
  const deck = DECKS_BY_SLUG.get(deckSlug);
  if (!deck) return null;
  const cardsById = new Map(deck.cards.map((card) => [card.id, card]));

  const learnerId = readLearnerId();
  // Only this deck's rows, most overdue first.
  const seen = learnerId
    ? (
        await getDatabase().sql<ProgressRow>`
          SELECT card_id, deck_slug, box, recall_days, (due_at <= now()) AS is_due
          FROM card_progress
          WHERE learner_id = ${learnerId} AND deck_slug = ${deckSlug}
          ORDER BY due_at ASC
        `
      ).filter((row) => cardsById.has(row.card_id))
    : [];
  const counts = summarizeDeck(deck.slug, deck.cards.length, seen);
  const seenIds = new Set(seen.map((row) => row.card_id));

  const toItem = (cardId: string, box: number, recallDays: number, isFresh: boolean): QueueItem => {
    const card = cardsById.get(cardId)!;
    return {
      card: studyCard(card),
      choices: buildChoices(card, deck),
      box,
      stage: stageFor(box, recallDays),
      isFresh,
    };
  };

  // Overdue cards lead, then the session is topped up with unseen cards.
  const due = seen.filter((row) => row.is_due).map((row) => ({ row, isFresh: false }));
  const fresh = deck.cards.filter((card) => !seenIds.has(card.id));
  let queue: QueueItem[] = [
    ...due.map(({ row }) => toItem(row.card_id, row.box, row.recall_days, false)),
    ...fresh.slice(0, SESSION_SIZE).map((card) => toItem(card.id, 0, 0, true)),
  ].slice(0, SESSION_SIZE);
  let isExtraPass = false;

  // Nothing due and nothing new: offer an extra pass over the cards that
  // come back soonest, so the deck is never a dead end. These answers are
  // practice: the server will not promote cards that are not due yet.
  if (queue.length === 0 && seen.length > 0) {
    queue = seen.slice(0, SESSION_SIZE).map((row) => toItem(row.card_id, row.box, row.recall_days, false));
    isExtraPass = true;
  }

  return { deck: studyDeck(deck), queue, counts, isExtraPass };
}

export async function recordReviewData(input: {
  cardId: string;
  rating: Rating;
  mode: StudyMode;
  localDate: string;
}): Promise<ReviewResult> {
  const card = CARDS_BY_ID.get(input.cardId);
  if (!card) throw new Error(`Unknown card: ${input.cardId}`);

  await limitAnswer();
  const learnerId = ensureLearnerId();
  const correct = input.rating !== "again";
  const client = await getDatabase().pool.connect();

  try {
    await client.query("BEGIN");

    // Create the learner on first answer. last_studied_on and streak_days
    // count study days; a gap never resets them (the racha pauses instead).
    await markStudyDay(client, learnerId, input.localDate);

    const current = await client.query<{
      box: number;
      is_due: boolean;
      recall_days: number;
      last_recall_on: string | null;
    }>(
      `SELECT box, (due_at <= now()) AS is_due, recall_days, to_char(last_recall_on, 'YYYY-MM-DD') AS last_recall_on
         FROM card_progress WHERE learner_id = $1 AND card_id = $2 FOR UPDATE`,
      [learnerId, card.id],
    );
    const row = current.rows[0];
    const outcome = scheduleReview({
      box: row ? row.box : null,
      isDue: row ? row.is_due : true,
      recallDays: row?.recall_days ?? 0,
      isNewRecallDay: !row?.last_recall_on || input.localDate > row.last_recall_on,
      rating: input.rating,
      mode: input.mode,
    });
    const recalledToday = outcome.recallDays > (row?.recall_days ?? 0);

    await client.query(
      `INSERT INTO card_progress
         (learner_id, card_id, deck_slug, box, due_at, times_seen, times_correct, recall_days, last_recall_on, updated_at)
       VALUES ($1, $2, $3, $4, now() + make_interval(mins => $5), 1, $6, $7, $8::date, now())
       ON CONFLICT (learner_id, card_id) DO UPDATE SET
         box = EXCLUDED.box,
         due_at = CASE WHEN $9::boolean THEN EXCLUDED.due_at ELSE card_progress.due_at END,
         times_seen = card_progress.times_seen + 1,
         times_correct = card_progress.times_correct + EXCLUDED.times_correct,
         recall_days = EXCLUDED.recall_days,
         last_recall_on = CASE WHEN $10::boolean THEN EXCLUDED.last_recall_on ELSE card_progress.last_recall_on END,
         updated_at = now()`,
      [
        learnerId,
        card.id,
        card.deckSlug,
        outcome.box,
        outcome.restMinutes ?? 0,
        correct ? 1 : 0,
        outcome.recallDays,
        recalledToday ? input.localDate : null,
        outcome.restMinutes !== null,
        recalledToday,
      ],
    );

    await client.query(
      `INSERT INTO review_events (learner_id, card_id, deck_slug, correct, mode, reviewed_on, counted)
       VALUES ($1, $2, $3, $4, $5, $6::date, $7)`,
      [learnerId, card.id, card.deckSlug, correct, input.mode, input.localDate, outcome.counted],
    );

    await client.query("COMMIT");
    return {
      correct,
      box: outcome.box,
      stage: stageFor(outcome.box, outcome.recallDays),
      counted: outcome.counted,
      strong: isStrong(outcome.box, outcome.recallDays),
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const TRICKIEST_LIMIT = 6;
const STARTER_DECKS = 3;

export async function getProgressData(): Promise<ProgressData> {
  const learnerId = readLearnerId();
  const db = getDatabase();

  const [rows, streak, totals, misses] = await Promise.all([
    learnerId ? loadProgressRows(learnerId) : Promise.resolve([]),
    loadStreak(learnerId),
    learnerId
      ? db.sql<{ reviews: number; correct: number }>`
          SELECT count(*)::int AS reviews, count(*) FILTER (WHERE correct)::int AS correct
          FROM review_events WHERE learner_id = ${learnerId}
        `
      : Promise.resolve([]),
    // Cards answered wrong at least once, worst accuracy first.
    learnerId
      ? db.sql<{ card_id: string; times_seen: number; times_correct: number }>`
          SELECT card_id, times_seen, times_correct
          FROM card_progress
          WHERE learner_id = ${learnerId} AND times_correct < times_seen
          ORDER BY (times_correct::float / times_seen) ASC, times_seen DESC
          LIMIT ${TRICKIEST_LIMIT * 2}
        `
      : Promise.resolve([]),
  ]);

  const stageSpread = Array.from({ length: MAX_BOX + 1 }, () => 0);
  for (const row of rows) stageSpread[stageFor(row.box, row.recall_days)] += 1;

  const trickiest = misses
    .map((row) => ({ row, card: CARDS_BY_ID.get(row.card_id) }))
    .filter((entry) => entry.card !== undefined)
    .slice(0, TRICKIEST_LIMIT)
    .map(({ row, card }) => ({
      cardId: row.card_id,
      es: card!.es,
      en: card!.en,
      accent: DECKS_BY_SLUG.get(card!.deckSlug)!.accent,
      accuracy: Number(row.times_correct) / Number(row.times_seen),
      timesSeen: Number(row.times_seen),
    }));

  const total = totals[0] ?? { reviews: 0, correct: 0 };
  return {
    cardsTotal: TOTAL_CARDS,
    cardsSeen: rows.length,
    cardsStrong: rows.filter((row) => isStrong(row.box, row.recall_days)).length,
    streak,
    serverToday: serverToday(),
    reviews: Number(total.reviews),
    correct: Number(total.correct),
    stageSpread,
    decks: DECKS.map((deck) => ({
      slug: deck.slug,
      title: deck.title,
      english: deck.english,
      level: deck.level,
      accent: deck.accent,
    })),
    summaries: summarizeDecks(rows),
    starterDecks: DECKS.slice(0, STARTER_DECKS).map(deckInfo),
    trickiest,
  };
}

export async function resetProgressData(): Promise<{ ok: true }> {
  const learnerId = readLearnerId();
  if (learnerId) {
    await hit(`reset:learner:${learnerId}`, LIMITS.resetsPerLearner);
    const client = await getDatabase().pool.connect();
    try {
      // Clear the learning history but keep the learner row, so a signed-in
      // account stays linked to it. One transaction: all or nothing. Journal
      // entries are the learner's writing, not progress, so they stay; so do
      // saved words, the learner's own choices (they come back as new).
      await client.query("BEGIN");
      await client.query(`DELETE FROM card_progress WHERE learner_id = $1`, [learnerId]);
      await client.query(`DELETE FROM review_events WHERE learner_id = $1`, [learnerId]);
      await clearEvidence(client, learnerId);
      await clearLessonProgress(client, learnerId);
      await client.query(
        `UPDATE learners SET streak_days = 0, longest_streak_days = 0, last_studied_on = NULL WHERE id = $1`,
        [learnerId],
      );
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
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
         recall_days = GREATEST(t.recall_days, s.recall_days),
         last_recall_on = GREATEST(t.last_recall_on, s.last_recall_on),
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
    // Lesson evidence and concept state: every event moves; mastery is recomputed.
    await mergeEvidence(client, sourceId, targetId);
    // Lesson positions: the most recent save wins (R3); finishing is never lost.
    await mergeLessonProgress(client, sourceId, targetId);
    // Journal entries are the learner's own writing: every one moves, nothing is combined.
    await mergeJournal(client, sourceId, targetId);
    // Preferences: the more recent choice wins.
    await mergePreferences(client, sourceId, targetId);
    // Saved words: the learner's own choices, all kept (a word saved on both keeps the account's).
    await mergeSavedWords(client, sourceId, targetId);
    // Permissions: the more recent choice wins, so a "no" is never overridden by an older "yes".
    await mergeConsents(client, sourceId, targetId);
    // Tutor conversations move; the more recent memory summary wins.
    await mergeTutor(client, sourceId, targetId);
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
  const ip = clientIp();
  if (ip !== "unknown") await hit(`sign-in:ip:${ip}`, LIMITS.signInsPerIp);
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
