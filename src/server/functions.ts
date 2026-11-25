// Server functions called by the pages. TanStack Start turns each into an
// HTTP endpoint; the handler bodies (and the database code they import) stay
// on the server. Every handler goes through withFriendlyErrors, so a failure
// reaches the page as a plain message and the details stay in the server log.
import { createServerFn } from "@tanstack/react-start";
import type { Rating, StudyMode } from "~/lib/scheduling";
import { withFriendlyErrors } from "./errors.server";
import {
  getDeckSessionData,
  getHomeData,
  getProgressData,
  recordReviewData,
  resetProgressData,
  searchDeckData,
  signInData,
  signOutData,
} from "./progress.server";

const RATINGS: Rating[] = ["again", "good", "easy"];
const MODES: StudyMode[] = ["flip", "choice"];

export const getHome = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("home", getHomeData));

export const searchDecks = createServerFn({ method: "GET" })
  .validator((data: { query: string }) => {
    if (!data || typeof data.query !== "string") throw new Error("Missing search");
    return { query: data.query.slice(0, 80) };
  })
  .handler(({ data }) => withFriendlyErrors("search", () => searchDeckData(data.query)));

export const getDeckSession = createServerFn({ method: "GET" })
  .validator((data: { deckSlug: string }) => {
    if (!data || typeof data.deckSlug !== "string" || !/^[a-z0-9-]{1,80}$/.test(data.deckSlug)) {
      throw new Error("Unknown deck");
    }
    return { deckSlug: data.deckSlug };
  })
  .handler(({ data }) => withFriendlyErrors("session", () => getDeckSessionData(data.deckSlug)));

export const recordReview = createServerFn({ method: "POST" })
  .validator((data: { cardId: string; rating: Rating; mode: StudyMode; localDate: string }) => {
    if (!data || typeof data.cardId !== "string" || data.cardId.length > 120) throw new Error("Missing card");
    if (!RATINGS.includes(data.rating)) throw new Error("Bad rating");
    if (!MODES.includes(data.mode)) throw new Error("Bad mode");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.localDate)) throw new Error("Bad date");
    return data;
  })
  .handler(({ data }) => withFriendlyErrors("review", () => recordReviewData(data)));

export const getProgress = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("progress", getProgressData),
);

export const resetProgress = createServerFn({ method: "POST" }).handler(() =>
  withFriendlyErrors("reset", resetProgressData),
);

export const signIn = createServerFn({ method: "POST" })
  .validator((data: { idToken: string }) => {
    if (!data || typeof data.idToken !== "string" || data.idToken.length > 4096) throw new Error("Bad sign-in");
    return { idToken: data.idToken };
  })
  .handler(({ data }) => withFriendlyErrors("signIn", () => signInData(data.idToken)));

export const signOut = createServerFn({ method: "POST" }).handler(() => withFriendlyErrors("signOut", signOutData));
