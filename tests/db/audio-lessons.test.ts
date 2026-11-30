// Listening activities against a real Postgres: an answer is saved as
// dictation (DI, skill Au) only when it was answered from reviewed audio that
// the server really serves; replaying or slowing the audio is help; reading
// instead, or audio that isn't there, is saved as the written version.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { clipRef, type AudioManifest, type ManifestClip } from "~/lib/audio/manifest";
import { newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

const lessons = await import("~/server/lessons.server");
const { setAudioManifestForTests } = await import("~/server/audio.server");

let tdb: TestDatabase;
beforeAll(async () => {
  tdb = await startTestDatabase();
});
afterAll(async () => {
  await tdb.stop();
});
beforeEach(async () => {
  await tdb.clear();
  newBrowser();
});
afterEach(() => setAudioManifestForTests(null));

const DAY = "2026-12-01";
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);

let n = 0;
function reviewed(text: string, speed: ManifestClip["speed"] = "natural"): ManifestClip {
  n++;
  return {
    ref: clipRef(text),
    text,
    voice: "azure:es-MX-DaliaNeural",
    speed,
    file: `a/${n.toString(16).padStart(20, "0")}.mp3`,
    durationMs: 800,
    status: "revisado",
    review: { by: "Addie", on: "2026-11-30" },
  };
}
const withAudio = (...clips: ManifestClip[]) =>
  setAudioManifestForTests({ key: "sobremesa-audio-manifest", version: 1, clips } satisfies AudioManifest);

async function answer(activityId: string, text: string, opts: { mode?: "listen" | "read"; audioHelp?: boolean; lessonSlug?: string } = {}) {
  return lessons.submitAnswerData({
    lessonSlug: opts.lessonSlug ?? "u01-l02",
    activityId,
    response: { kind: "type", text },
    helpUsed: false,
    mode: opts.mode,
    audioHelp: opts.audioHelp,
    localDate: DAY,
  });
}

const lastEvent = async () =>
  (await q(`SELECT activity_type, skill, help_used, result, direction FROM evidence_events ORDER BY created_at DESC LIMIT 1`))[0];

describe("listening activities", () => {
  test("with reviewed audio the page gets the clip and no transcript", async () => {
    withAudio(reviewed("jota"), reviewed("jota", "lenta"));
    const session = await lessons.getLessonSessionData("u01-l02");
    const a06 = session!.activities.find((a) => a.id === "U01.L02.a06") as { listen?: { natural: string; slow?: string }; cue?: string };
    expect(a06.listen?.natural).toMatch(/^\/audio\/a\/[0-9a-f]{20}\.mp3$/);
    expect(a06.listen?.slow).toBeTruthy();
    expect(a06.cue).toBeUndefined();
    // The letter grid offers the name too.
    const grid = JSON.stringify(session!.activities[0]);
    expect(grid).toContain('"clips"');
  });

  test("an answer from the audio is saved as dictation, and the transcript comes back", async () => {
    withAudio(reviewed("jota"));
    const r = await answer("U01.L02.a06", "j", { mode: "listen" });
    expect(r).toMatchObject({ correct: true, countsTowardMastery: true, recordedAs: "listening", transcript: "jota" });
    expect(await lastEvent()).toMatchObject({ activity_type: "DI", skill: "Au", help_used: false, result: "correcto", direction: "receptiva" });
  });

  test("listening again or slowly is help: saved, but not toward mastery", async () => {
    withAudio(reviewed("jota"));
    const r = await answer("U01.L02.a06", "j", { mode: "listen", audioHelp: true });
    expect(r).toMatchObject({ correct: true, countsTowardMastery: false, recordedAs: "listening" });
    expect(await lastEvent()).toMatchObject({ activity_type: "DI", help_used: true });
  });

  test("reading instead is saved as the written version", async () => {
    withAudio(reviewed("jota"));
    const r = await answer("U01.L02.a06", "j", { mode: "read" });
    expect(r.recordedAs).toBe("reading");
    expect(r.transcript).toBeUndefined();
    expect(await lastEvent()).toMatchObject({ activity_type: "TM", skill: "Le" });
  });

  test("claiming to listen when no reviewed audio is served is saved as reading", async () => {
    withAudio({ ...reviewed("jota"), status: "borrador" });
    const r = await answer("U01.L02.a06", "j", { mode: "listen" });
    expect(r.recordedAs).toBe("reading");
    expect(await lastEvent()).toMatchObject({ activity_type: "TM" });
  });

  test("a missing-letters word heard aloud is productive dictation", async () => {
    withAudio(reviewed("perro"));
    const wrong = await answer("U01.L05.a07", "r", { mode: "listen", lessonSlug: "u01-l05" });
    expect(wrong).toMatchObject({ correct: false, transcript: "perro" });
    expect(await lastEvent()).toMatchObject({ activity_type: "DI", direction: "productiva", result: "incorrecto" });
  });

  test("the written version can be fetched for a listening activity only", async () => {
    withAudio(reviewed("jota"));
    expect(lessons.getReadingVersionData({ lessonSlug: "u01-l02", activityId: "U01.L02.a06" })).toEqual({
      prompt: "*Escribe* the letter with this name.",
      cue: "jota",
      counts: true,
    });
    expect(() => lessons.getReadingVersionData({ lessonSlug: "u01-l02", activityId: "U01.L02.a01" })).toThrow();
  });
});
