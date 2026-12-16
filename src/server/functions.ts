// Server functions called by the pages. TanStack Start turns each into an
// HTTP endpoint; the handler bodies (and the database code they import) stay
// on the server. Every handler goes through withFriendlyErrors, so a failure
// reaches the page as a plain message and the details stay in the server log.
import { createServerFn } from "@tanstack/react-start";
import type { Rating, StudyMode } from "~/lib/scheduling";
import type { ActivityResponse } from "~/lib/curriculum/grade";
import { withFriendlyErrors } from "./errors.server";
import {
  continueLessonData,
  getLessonSessionData,
  getNextLessonData,
  getPathData,
  getReadingVersionData,
  getUnitOverviewData,
  restartLessonData,
  submitAnswerData,
} from "./lessons.server";
import {
  JournalError,
  deleteEntryData,
  discardDraftData,
  exportJournalData,
  getEntryData,
  getJournalData,
  getPromptData,
  saveDraftData,
  saveEntryData,
} from "./journal.server";
import { MAX_ENTRY_CHARS } from "./journal-store.server";
import { MY_WORLD_ID, getMyWorldData, getThemeData, getThemesData, sortRound, submitSortData } from "./themes.server";
import { LIFE_AREAS, isLifeArea } from "~/lib/vocabulary/my-world";
import { SAVE_SOURCES, listSavedWordsData, saveWordData, unsaveWordData, wordsInEntryData, type SaveSource } from "./saved-words.server";
import { loadLifeAreas, loadSessionLength, loadUiPrefs, saveLifeAreas, saveSessionLength, saveUiPrefs } from "./preferences.server";
import { isAddress, isInterfaceLanguage, type Address, type InterfaceLanguage } from "~/lib/ui-prefs";
import { isSessionLength } from "~/lib/session-length";
import { loadPlacement } from "./placement-result.server";
import { getTodayFactsData } from "./today.server";
import { loadLevelCheck } from "./level-check.server";
import { deleteAllData, exportAllData, isConsentKind, loadConsents, setConsent as saveConsent, type ConsentKind } from "./my-data.server";
import { getPlacementSessionData, restartPlacementData, submitPlacementAnswerData } from "./placement.server";
import {
  getPracticeReadingVersionData,
  getPracticeSessionData,
  getHelpData,
  getRefreshData,
  getWarmupData,
  hasPracticeData,
  submitPracticeAnswerData,
} from "./practice.server";
import { getTallerOverviewData, getTallerReadingVersionData, getTallerSessionData, submitTallerAnswerData } from "./taller.server";
import {
  ensureLearnerId,
  getDeckSessionData,
  getHomeData,
  getProgressData,
  readLearnerId,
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

// Progreso shows deck practice and lessons together: review strength from the
// decks, and which lessons are finished, unit by unit.
export const getProgress = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("progress", async () => {
    const learnerId = readLearnerId();
    const [progress, path, levelCheck] = await Promise.all([getProgressData(), getPathData(learnerId), loadLevelCheck(learnerId)]);
    return { ...progress, lessons: path, levelCheck };
  }),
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

// ---------------------------------------------------------------------------
// Lessons

const SLUG = /^[a-z0-9-]{1,40}$/;
const ACTIVITY_ID = /^[A-Za-z0-9.]{1,40}$/;
/** A review item: a lesson activity id, or a saved word's `palabra:<sense id>`. */
const PRACTICE_REF = /^(?:[A-Za-z0-9.]{1,40}|palabra:[a-z0-9-]{1,120})$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function checkSlug(value: unknown): string {
  if (typeof value !== "string" || !SLUG.test(value)) throw new Error("Unknown lesson");
  return value;
}

function checkResponse(value: unknown): ActivityResponse {
  if (!value || typeof value !== "object") throw new Error("Missing answer");
  const r = value as Record<string, unknown>;
  const text = (v: unknown, max = 200) => typeof v === "string" && v.length <= max;
  switch (r.kind) {
    case "choice":
      if (typeof r.choice !== "number" || !Number.isInteger(r.choice)) break;
      return { kind: "choice", choice: r.choice };
    case "type":
      // Up to 8,000 for the longest texts (CC1-7, CC2-7); the grader holds each activity to its own limit.
      if (!text(r.text, 8000)) break;
      return { kind: "type", text: r.text as string };
    case "order":
      if (!Array.isArray(r.items) || r.items.length > 12 || !r.items.every((i) => text(i, 80))) break;
      return { kind: "order", items: r.items as string[] };
    case "spell":
      if (!text(r.spelling) || (r.word !== undefined && !text(r.word, 60))) break;
      return { kind: "spell", spelling: r.spelling as string, ...(r.word !== undefined ? { word: r.word as string } : {}) };
    case "form": {
      const values = r.values as Record<string, unknown> | undefined;
      if (!values || typeof values !== "object" || Object.keys(values).length > 6) break;
      if (!Object.values(values).every((v) => text(v, 80))) break;
      return { kind: "form", values: values as Record<string, string> };
    }
    case "syllables":
      if (!Array.isArray(r.parts) || r.parts.length > 12 || !r.parts.every((p) => text(p, 40))) break;
      if (r.stress !== undefined && (typeof r.stress !== "number" || !Number.isInteger(r.stress))) break;
      return { kind: "syllables", parts: r.parts as string[], ...(r.stress !== undefined ? { stress: r.stress as number } : {}) };
    case "discriminate":
      if (typeof r.same !== "boolean") break;
      return { kind: "discriminate", same: r.same };
    case "speak":
      if (!Array.isArray(r.met) || r.met.length > 6 || !r.met.every((m) => text(m, 20)) || typeof r.recorded !== "boolean") break;
      return { kind: "speak", met: r.met as string[], recorded: r.recorded };
  }
  throw new Error("Bad answer");
}

export const getUnitOverview = createServerFn({ method: "GET" })
  .validator((data: { unitSlug: string }) => ({ unitSlug: checkSlug(data?.unitSlug) }))
  .handler(({ data }) => withFriendlyErrors("unit", () => getUnitOverviewData(data.unitSlug)));

export const getNextLesson = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("inicio", () => getNextLessonData(readLearnerId())),
);

export const getPath = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("path", () => getPathData(readLearnerId())),
);

// The lesson, with its warm-up (2–3 due review items) when it starts fresh.
export const getLessonSession = createServerFn({ method: "GET" })
  .validator((data: { lessonSlug: string }) => ({ lessonSlug: checkSlug(data?.lessonSlug) }))
  .handler(({ data }) =>
    withFriendlyErrors("lesson", async () => {
      const session = await getLessonSessionData(data.lessonSlug);
      if (!session) return null;
      const [warmup, sessionLength] = await Promise.all([
        session.position === 0 ? getWarmupData(data.lessonSlug) : Promise.resolve([]),
        loadSessionLength(readLearnerId()),
      ]);
      return { ...session, warmup, sessionLength };
    }),
  );

export const submitLessonAnswer = createServerFn({ method: "POST" })
  .validator(
    (data: {
      lessonSlug: string;
      activityId: string;
      response: ActivityResponse;
      helpUsed: boolean;
      mode?: "listen" | "read";
      audioHelp?: boolean;
      responseMs?: number;
      localDate: string;
    }) => {
      if (!data) throw new Error("Missing answer");
      if (typeof data.activityId !== "string" || !ACTIVITY_ID.test(data.activityId)) throw new Error("Unknown activity");
      if (typeof data.localDate !== "string" || !DATE.test(data.localDate)) throw new Error("Bad date");
      const responseMs =
        typeof data.responseMs === "number" && Number.isFinite(data.responseMs) && data.responseMs >= 0
          ? Math.min(Math.round(data.responseMs), 3_600_000)
          : undefined;
      return {
        lessonSlug: checkSlug(data.lessonSlug),
        activityId: data.activityId,
        response: checkResponse(data.response),
        helpUsed: data.helpUsed === true,
        mode: data.mode === "listen" ? ("listen" as const) : ("read" as const),
        audioHelp: data.audioHelp === true,
        responseMs,
        localDate: data.localDate,
      };
    },
  )
  .handler(({ data }) => withFriendlyErrors("lessonAnswer", () => submitAnswerData(data)));

function checkAnswerExtras(data: { localDate: string; responseMs?: number; helpUsed: boolean; mode?: string; audioHelp?: boolean }) {
  if (typeof data.localDate !== "string" || !DATE.test(data.localDate)) throw new Error("Bad date");
  const responseMs =
    typeof data.responseMs === "number" && Number.isFinite(data.responseMs) && data.responseMs >= 0
      ? Math.min(Math.round(data.responseMs), 3_600_000)
      : undefined;
  return {
    helpUsed: data.helpUsed === true,
    mode: data.mode === "listen" ? ("listen" as const) : ("read" as const),
    audioHelp: data.audioHelp === true,
    responseMs,
    localDate: data.localDate,
  };
}

export const getReadingVersion = createServerFn({ method: "GET" })
  .validator((data: { lessonSlug: string; activityId: string }) => {
    if (!data || typeof data.activityId !== "string" || !ACTIVITY_ID.test(data.activityId)) throw new Error("Unknown activity");
    return { lessonSlug: checkSlug(data.lessonSlug), activityId: data.activityId };
  })
  .handler(({ data }) => withFriendlyErrors("lesson", async () => getReadingVersionData(data)));

export const continueLesson = createServerFn({ method: "POST" })
  .validator((data: { lessonSlug: string; activityId: string; localDate: string }) => {
    if (!data || typeof data.activityId !== "string" || !ACTIVITY_ID.test(data.activityId)) throw new Error("Unknown activity");
    if (typeof data.localDate !== "string" || !DATE.test(data.localDate)) throw new Error("Bad date");
    return { lessonSlug: checkSlug(data.lessonSlug), activityId: data.activityId, localDate: data.localDate };
  })
  .handler(({ data }) => withFriendlyErrors("lessonAnswer", () => continueLessonData(data)));

export const restartLesson = createServerFn({ method: "POST" })
  .validator((data: { lessonSlug: string }) => ({ lessonSlug: checkSlug(data?.lessonSlug) }))
  .handler(({ data }) => withFriendlyErrors("lesson", () => restartLessonData(data)));

// ---------------------------------------------------------------------------
// Typed review (warm-up and practice rounds)

export const getPracticeSession = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("practice", () => getPracticeSessionData()),
);

// The gentle refresh after a long break (Blueprint §4.7), opened from the Today plan.
export const getRefreshSession = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("practice", () => getRefreshData()));

// Struggle help (Blueprint §4.6): a short refresher when a concept keeps slipping, opened from the Today plan.
export const getHelpSession = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("practice", () => getHelpData()));

// Session length (Blueprint §4.4; Tarjeta 02 S3): chosen on Inicio or in Ajustes, any time.
export const getSessionLength = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("inicio", () => loadSessionLength(readLearnerId())),
);

export const setSessionLength = createServerFn({ method: "POST" })
  .validator((data: { length: string }) => {
    if (!data || !isSessionLength(data.length)) throw new Error("Unknown session length");
    return { length: data.length };
  })
  .handler(({ data }) =>
    withFriendlyErrors("preferences", () => {
      const isNew = readLearnerId() === null;
      return saveSessionLength(ensureLearnerId(), isNew, data.length);
    }),
  );

// Interface language and tú/usted (D2; template review fix 5). Read on every
// page by the root route; saved from Ajustes.
export const getUiPrefs = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("preferences", () => loadUiPrefs(readLearnerId())));

export const setUiPrefs = createServerFn({ method: "POST" })
  .validator((data: { address?: string; language?: string }) => {
    if (!data || (data.address === undefined && data.language === undefined)) throw new Error("Nothing to change");
    if (data.address !== undefined && !isAddress(data.address)) throw new Error("Unknown choice");
    if (data.language !== undefined && !isInterfaceLanguage(data.language)) throw new Error("Unknown language");
    return { address: data.address as Address | undefined, language: data.language as InterfaceLanguage | undefined };
  })
  .handler(({ data }) =>
    withFriendlyErrors("preferences", () => {
      const isNew = readLearnerId() === null;
      return saveUiPrefs(ensureLearnerId(), isNew, data);
    }),
  );

// The "Today" plan on Inicio: the facts it is worked out from (today-plan.ts).
export const getTodayFacts = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("inicio", () => getTodayFactsData()));

export const hasPractice = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("inicio", () => hasPracticeData()));

export const submitPracticeAnswer = createServerFn({ method: "POST" })
  .validator(
    (data: {
      ref: string;
      response: ActivityResponse;
      helpUsed: boolean;
      mode?: "listen" | "read";
      audioHelp?: boolean;
      responseMs?: number;
      localDate: string;
    }) => {
      if (!data) throw new Error("Missing answer");
      if (typeof data.ref !== "string" || !PRACTICE_REF.test(data.ref)) throw new Error("Unknown activity");
      return { ref: data.ref, response: checkResponse(data.response), ...checkAnswerExtras(data) };
    },
  )
  .handler(({ data }) => withFriendlyErrors("practiceAnswer", () => submitPracticeAnswerData(data)));

export const getPracticeReadingVersion = createServerFn({ method: "GET" })
  .validator((data: { ref: string }) => {
    if (!data || typeof data.ref !== "string" || !PRACTICE_REF.test(data.ref)) throw new Error("Unknown activity");
    return { ref: data.ref };
  })
  .handler(({ data }) => withFriendlyErrors("practice", async () => getPracticeReadingVersionData(data)));

// ---------------------------------------------------------------------------
// The check to skip Pre-A1 (D3)

/** Whether the check was taken: Inicio and Tu camino offer it gently while it hasn't been. */
export const getPlacementStatus = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("inicio", () => loadPlacement(readLearnerId())),
);

export const getPlacementSession = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("placement", () => getPlacementSessionData()),
);

export const submitPlacementAnswer = createServerFn({ method: "POST" })
  .validator((data: { activityId: string; response: ActivityResponse; helpUsed: boolean; responseMs?: number; localDate: string }) => {
    if (!data) throw new Error("Missing answer");
    if (typeof data.activityId !== "string" || !ACTIVITY_ID.test(data.activityId)) throw new Error("Unknown activity");
    const { helpUsed, responseMs, localDate } = checkAnswerExtras(data);
    return { activityId: data.activityId, response: checkResponse(data.response), helpUsed, responseMs, localDate };
  })
  .handler(({ data }) => withFriendlyErrors("placementAnswer", () => submitPlacementAnswerData(data)));

export const restartPlacement = createServerFn({ method: "POST" }).handler(() =>
  withFriendlyErrors("placement", () => restartPlacementData()),
);

// ---------------------------------------------------------------------------
// Journal (R4). Private: every handler reads and writes only the learner's own
// entries (journal.server.ts filters by the cookie's learner id).

const ENTRY_ID = /^[0-9a-f-]{36}$/;
const PROMPT_ID = /^J\.U\d{2}$/;

function checkEntryId(value: unknown): string {
  if (typeof value !== "string" || !ENTRY_ID.test(value)) throw new JournalError("This entry isn't here.");
  return value;
}

function checkJournalText(data: { id?: unknown; text?: unknown; promptId?: unknown } | undefined) {
  if (!data || typeof data.text !== "string") throw new JournalError("Missing text");
  // A little room over the limit so the server can say why, not just refuse.
  if (data.text.length > MAX_ENTRY_CHARS + 200) throw new JournalError(`An entry can be up to ${MAX_ENTRY_CHARS} characters.`);
  return {
    id: data.id == null ? null : checkEntryId(data.id),
    text: data.text,
    promptId: typeof data.promptId === "string" && PROMPT_ID.test(data.promptId) ? data.promptId : null,
  };
}

/** Errors the learner can act on ("Write something first") pass through; others become friendly. */
async function journalAction<T>(key: "journal" | "journalSave", action: () => Promise<T>): Promise<T> {
  try {
    return await action();
  } catch (error) {
    if (error instanceof JournalError) {
      const plain = new Error(error.message);
      plain.stack = undefined;
      throw plain;
    }
    return withFriendlyErrors(key, () => {
      throw error;
    });
  }
}

export const getJournal = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("journal", getJournalData));

export const getJournalEntry = createServerFn({ method: "GET" })
  .validator((data: { id: string }) => {
    // A malformed id is just an entry that isn't here.
    return { id: typeof data?.id === "string" && ENTRY_ID.test(data.id) ? data.id : null };
  })
  .handler(({ data }) => withFriendlyErrors("journal", async () => (data.id ? getEntryData(data.id) : null)));

export const getJournalPrompt = createServerFn({ method: "GET" })
  .validator((data: { promptId: string }) => ({ promptId: typeof data?.promptId === "string" && PROMPT_ID.test(data.promptId) ? data.promptId : null }))
  .handler(({ data }) => withFriendlyErrors("journal", async () => (data.promptId ? getPromptData(data.promptId) : null)));

export const saveJournalDraft = createServerFn({ method: "POST" })
  .validator((data: { id: string | null; text: string; promptId: string | null }) => checkJournalText(data))
  .handler(({ data }) => journalAction("journalSave", () => saveDraftData(data)));

export const saveJournalEntry = createServerFn({ method: "POST" })
  .validator((data: { id: string | null; text: string; promptId: string | null }) => checkJournalText(data))
  .handler(({ data }) => journalAction("journalSave", () => saveEntryData(data)));

export const discardJournalDraft = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => ({ id: checkEntryId(data?.id) }))
  .handler(({ data }) => journalAction("journalSave", () => discardDraftData(data)));

export const deleteJournalEntry = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => ({ id: checkEntryId(data?.id) }))
  .handler(({ data }) => journalAction("journalSave", () => deleteEntryData(data)));

export const exportJournal = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("journal", exportJournalData));

// ---------------------------------------------------------------------------
// Your data (Blueprint item 24; R6): permissions, download everything, delete everything.

export const getConsents = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("settings", () => loadConsents(readLearnerId())),
);

export const setConsent = createServerFn({ method: "POST" })
  .validator((data: { kind: ConsentKind; granted: boolean }) => {
    if (!isConsentKind(data?.kind) || typeof data.granted !== "boolean") throw new Error("Bad consent");
    return data;
  })
  .handler(({ data }) => withFriendlyErrors("consent", () => saveConsent(ensureLearnerId(), data.kind, data.granted)));

export const exportMyData = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("myData", async () => ({ json: JSON.stringify(await exportAllData(readLearnerId()), null, 2) })),
);

export const deleteMyData = createServerFn({ method: "POST" })
  .validator((data: { confirm: string }) => {
    if (data?.confirm !== "borrar") throw new Error("Not confirmed");
    return data;
  })
  .handler(() => withFriendlyErrors("deleteData", () => deleteAllData(readLearnerId())));

// ---------------------------------------------------------------------------
// Vocabulary by theme (Tarjeta 06 §15, step D)

const GROUP_ID = /^grupo-[a-z0-9-]{1,40}$/;
const MEANING_ID = /^[a-z0-9-]{1,120}$/;

function checkGroupId(value: unknown): string {
  if (value === "mi-mundo") return value;
  if (typeof value !== "string" || !GROUP_ID.test(value)) throw new Error("Unknown theme");
  return value;
}

export const getThemes = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("themes", () => getThemesData()));

export const getTheme = createServerFn({ method: "GET" })
  .validator((data: { groupId: string; localDate?: string }) => ({
    groupId: checkGroupId(data?.groupId),
    localDate: typeof data?.localDate === "string" && DATE.test(data.localDate) ? data.localDate : new Date().toISOString().slice(0, 10),
  }))
  .handler(({ data }) =>
    withFriendlyErrors("themes", async () => {
      if (data.groupId === MY_WORLD_ID) {
        const theme = await getMyWorldData();
        return theme ? { theme, sort: null } : null;
      }
      const theme = await getThemeData(data.groupId);
      return theme ? { theme, sort: sortRound(data.groupId, data.localDate) } : null;
    }),
  );

export const submitSort = createServerFn({ method: "POST" })
  .validator((data: { groupId: string; answers: { id: string; section: string }[]; localDate: string }) => {
    if (!data || !Array.isArray(data.answers) || data.answers.length > 20) throw new Error("Bad answers");
    if (typeof data.localDate !== "string" || !DATE.test(data.localDate)) throw new Error("Bad date");
    const answers = data.answers.map((a) => {
      if (!a || typeof a.id !== "string" || !MEANING_ID.test(a.id) || typeof a.section !== "string" || a.section.length > 20) {
        throw new Error("Bad answer");
      }
      return { id: a.id, section: a.section };
    });
    return { groupId: checkGroupId(data.groupId), answers, localDate: data.localDate };
  })
  .handler(({ data }) => withFriendlyErrors("themeAnswer", () => submitSortData(data)));

// Saved words (Tarjeta 06, 3 Dec 2026): kept by the learner, reviewed with no deck.
export const getSavedWords = createServerFn({ method: "GET" }).handler(() => withFriendlyErrors("savedWords", listSavedWordsData));

export const saveWord = createServerFn({ method: "POST" })
  .validator((data: { meaningId: string; source: SaveSource; context?: string | null }) => {
    if (!data || typeof data.meaningId !== "string" || !MEANING_ID.test(data.meaningId)) throw new Error("Bad word");
    if (!SAVE_SOURCES.includes(data.source)) throw new Error("Bad source");
    if (data.context != null && (typeof data.context !== "string" || data.context.length > 1000)) throw new Error("Bad context");
    return { meaningId: data.meaningId, source: data.source, context: data.context ?? null };
  })
  .handler(({ data }) => withFriendlyErrors("savedWords", () => saveWordData(data)));

export const unsaveWord = createServerFn({ method: "POST" })
  .validator((data: { meaningId: string }) => {
    if (!data || typeof data.meaningId !== "string" || !MEANING_ID.test(data.meaningId)) throw new Error("Bad word");
    return { meaningId: data.meaningId };
  })
  .handler(({ data }) => withFriendlyErrors("savedWords", () => unsaveWordData(data)));

export const getEntryWords = createServerFn({ method: "GET" })
  .validator((data: { id: string }) => ({ id: typeof data?.id === "string" && /^[0-9a-f-]{36}$/.test(data.id) ? data.id : null }))
  .handler(({ data }) => withFriendlyErrors("savedWords", async () => (data.id ? wordsInEntryData(data.id) : [])));

// «Mi mundo»: the parts of life the learner chose (Tarjeta 06, 3 Dec 2026).
export const getLifeAreas = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("inicio", async () => ({
    chosen: await loadLifeAreas(readLearnerId()),
    options: LIFE_AREAS.map((a) => ({ id: a.id, es: a.es, en: a.en })),
  })),
);

export const setLifeAreas = createServerFn({ method: "POST" })
  .validator((data: { areas: string[] }) => {
    if (!data || !Array.isArray(data.areas) || data.areas.length > LIFE_AREAS.length || !data.areas.every(isLifeArea)) {
      throw new Error("Unknown life area");
    }
    return { areas: data.areas };
  })
  .handler(({ data }) =>
    withFriendlyErrors("preferences", () => {
      const isNew = readLearnerId() === null;
      return saveLifeAreas(ensureLearnerId(), isNew, data.areas);
    }),
  );

// ---------------------------------------------------------------------------
// Taller de sonidos (Tarjeta 07)

const TALLER_REF = /^taller\.[a-z-]{1,30}\.\d{2}$/;
const PATTERN_ID = /^[a-z-]{1,30}$/;

export const getTallerOverview = createServerFn({ method: "GET" }).handler(() =>
  withFriendlyErrors("taller", () => getTallerOverviewData()),
);

export const getTallerSession = createServerFn({ method: "GET" })
  .validator((data: { patternId: string }) => {
    if (!data || typeof data.patternId !== "string" || !PATTERN_ID.test(data.patternId)) throw new Error("Unknown pattern");
    return { patternId: data.patternId };
  })
  .handler(({ data }) => withFriendlyErrors("taller", () => getTallerSessionData(data.patternId)));

export const submitTallerAnswer = createServerFn({ method: "POST" })
  .validator(
    (data: {
      ref: string;
      response: ActivityResponse;
      helpUsed: boolean;
      mode?: "listen" | "read";
      audioHelp?: boolean;
      responseMs?: number;
      localDate: string;
    }) => {
      if (!data) throw new Error("Missing answer");
      if (typeof data.ref !== "string" || !TALLER_REF.test(data.ref)) throw new Error("Unknown activity");
      return { ref: data.ref, response: checkResponse(data.response), ...checkAnswerExtras(data) };
    },
  )
  .handler(({ data }) => withFriendlyErrors("tallerAnswer", () => submitTallerAnswerData(data)));

export const getTallerReadingVersion = createServerFn({ method: "GET" })
  .validator((data: { ref: string }) => {
    if (!data || typeof data.ref !== "string" || !TALLER_REF.test(data.ref)) throw new Error("Unknown activity");
    return { ref: data.ref };
  })
  .handler(({ data }) => withFriendlyErrors("taller", async () => getTallerReadingVersionData(data)));
