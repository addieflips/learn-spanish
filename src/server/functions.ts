// Server functions called by the pages. TanStack Start turns each into an
// HTTP endpoint; the handler bodies (and the database code they import) stay
// on the server.
import { createServerFn } from "@tanstack/react-start";
import { DECKS_BY_SLUG } from "~/lib/decks";
import { LESSONS_BY_SLUG } from "~/lib/lessons/curriculum";
import {
  getLearnHomeData,
  getLessonStatusesData,
  recordLessonAttemptData,
  recordPracticeData,
  type LessonAttemptInput,
} from "./lessons.server";
import type { Rating, StudyMode } from "~/lib/scheduling";
import {
  getDeckSessionData,
  getHomeData,
  getProgressData,
  recordReviewData,
  resetProgressData,
  signInData,
  signOutData,
} from "./progress.server";

const RATINGS: Rating[] = ["again", "good", "easy"];
const MODES: StudyMode[] = ["flip", "choice"];

export const getHome = createServerFn({ method: "GET" }).handler(() => getHomeData());

export const getDeckSession = createServerFn({ method: "GET" })
  .validator((data: { deckSlug: string }) => {
    if (!data || typeof data.deckSlug !== "string" || !DECKS_BY_SLUG.has(data.deckSlug)) {
      throw new Error("Unknown deck");
    }
    return { deckSlug: data.deckSlug };
  })
  .handler(({ data }) => getDeckSessionData(data.deckSlug));

export const recordReview = createServerFn({ method: "POST" })
  .validator((data: { cardId: string; rating: Rating; mode: StudyMode; localDate: string }) => {
    if (!data || typeof data.cardId !== "string") throw new Error("Missing card");
    if (!RATINGS.includes(data.rating)) throw new Error("Bad rating");
    if (!MODES.includes(data.mode)) throw new Error("Bad mode");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.localDate)) throw new Error("Bad date");
    return data;
  })
  .handler(({ data }) => recordReviewData(data));

export const getProgress = createServerFn({ method: "GET" }).handler(() => getProgressData());

export const resetProgress = createServerFn({ method: "POST" }).handler(() => resetProgressData());

export const signIn = createServerFn({ method: "POST" })
  .validator((data: { idToken: string }) => {
    if (!data || typeof data.idToken !== "string" || data.idToken.length > 4096) throw new Error("Bad sign-in");
    return { idToken: data.idToken };
  })
  .handler(({ data }) => signInData(data.idToken));

export const signOut = createServerFn({ method: "POST" }).handler(() => signOutData());

export const getLearnHome = createServerFn({ method: "GET" }).handler(() => getLearnHomeData());

export const getLessonStatuses = createServerFn({ method: "GET" }).handler(() => getLessonStatusesData());

export const recordLessonAttempt = createServerFn({ method: "POST" })
  .validator((data: LessonAttemptInput) => {
    if (!data || typeof data.lessonSlug !== "string" || !LESSONS_BY_SLUG.has(data.lessonSlug)) throw new Error("Unknown lesson");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.localDate)) throw new Error("Bad date");
    return data;
  })
  .handler(({ data }) => recordLessonAttemptData(data));

export const recordPractice = createServerFn({ method: "POST" })
  .validator((data: { localDate: string }) => {
    if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data.localDate)) throw new Error("Bad date");
    return data;
  })
  .handler(({ data }) => recordPracticeData(data.localDate));
