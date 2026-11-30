// Lesson audio: the manifest rules, the recording script kept in step with the
// curriculum, and the rule that a listening version is served only with
// reviewed audio. Run with AUDIO_GUION=1 to rewrite src/lib/audio/data/guion.json.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, test } from "vitest";
import manifestFile from "~/lib/audio/data/manifest.json";
import { buildGuion } from "~/lib/audio/guion";
import { clipRef, findClip, manifestProblems, type AudioManifest, type ManifestClip } from "~/lib/audio/manifest";
import { LESSONS } from "~/lib/curriculum";
import { isGraded } from "~/lib/curriculum/types";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";
import { setAudioManifestForTests } from "~/server/audio.server";
import { publicActivity } from "~/server/lessons.server";

const root = path.resolve(import.meta.dirname, "../..");
const guionPath = path.join(root, "src/lib/audio/data/guion.json");

function clip(over: Partial<ManifestClip>): ManifestClip {
  const text = over.text ?? "jota";
  return {
    ref: clipRef(text),
    text,
    voice: "azure:es-MX-DaliaNeural",
    speed: "natural",
    file: `a/${"0".repeat(19)}1.mp3`,
    durationMs: 900,
    status: "revisado",
    review: { by: "Addie", on: "2026-11-30" },
    ...over,
  };
}

const manifest = (clips: ManifestClip[]): AudioManifest => ({ key: "sobremesa-audio-manifest", version: 1, clips });

afterEach(() => setAudioManifestForTests(null));

describe("the audio manifest", () => {
  test("the saved manifest is valid and every file it lists exists", () => {
    const m = manifestFile as AudioManifest;
    expect(manifestProblems(m)).toEqual([]);
    for (const c of m.clips) expect(existsSync(path.join(root, "public/audio", c.file)), c.file).toBe(true);
  });

  test("every clip in the manifest belongs to a line of the recording script", () => {
    const texts = new Set(buildGuion().lines.map((l) => l.text));
    for (const c of (manifestFile as AudioManifest).clips) expect(texts.has(c.text), c.text).toBe(true);
  });

  test("catches broken entries", () => {
    expect(manifestProblems(manifest([clip({ ref: "wrong" })]))[0]).toMatch(/ref/);
    expect(manifestProblems(manifest([clip({ file: "jota.mp3" })]))[0]).toMatch(/file/);
    expect(manifestProblems(manifest([clip({ review: undefined })]))[0]).toMatch(/review/);
    expect(manifestProblems(manifest([clip({}), clip({ file: `a/${"0".repeat(19)}2.mp3` })]))[0]).toMatch(/twice/);
  });

  test("only reviewed clips are served, and the slow one only in the same voice", () => {
    const natural = clip({});
    const slow = clip({ speed: "lenta", file: `a/${"0".repeat(19)}2.mp3` });
    expect(findClip(manifest([natural, slow]), "jota", "/audio/")).toEqual({
      natural: `/audio/${natural.file}`,
      slow: `/audio/${slow.file}`,
      durationMs: 900,
    });
    expect(findClip(manifest([{ ...natural, status: "borrador" }]), "jota", "/audio/")).toBeNull();
    expect(findClip(manifest([{ ...natural, status: "rechazado" }]), "jota", "/audio/")).toBeNull();
    expect(findClip(manifest([natural, { ...slow, voice: "azure:es-MX-JorgeNeural" }]), "jota", "https://cdn.example/")?.slow).toBeUndefined();
    // A changed text never reuses the old audio.
    expect(findClip(manifest([natural]), "jota ", "/audio/")).toBeNull();
  });

  test("clip refs are readable and keep ñ apart from n", () => {
    expect(clipRef("be, e, te, o")).toBe("be-e-te-o");
    expect(clipRef("eñe")).not.toBe(clipRef("ene"));
    expect(clipRef("ve chica, e, ere, o")).toBe("ve-chica-e-ere-o");
  });
});

describe("the recording script", () => {
  test("is in step with the curriculum (AUDIO_GUION=1 rewrites it)", () => {
    const built = buildGuion();
    if (process.env.AUDIO_GUION === "1") writeFileSync(guionPath, `${JSON.stringify(built, null, 2)}\n`);
    expect(JSON.parse(readFileSync(guionPath, "utf8"))).toEqual(built);
    expect(built.lines.length).toBeGreaterThan(0);
  });

  test("every Unit 1 listening step is in it, once per text, with distinct refs", () => {
    const lines = buildGuion().lines;
    expect(new Set(lines.map((l) => l.ref)).size).toBe(lines.length);
    const listening = LESSONS.flatMap(({ lesson }) => lesson.activities).filter((a) => isGraded(a) && a.listen);
    for (const a of listening) {
      if (isGraded(a) && a.listen) expect(lines.find((l) => l.text === a.listen!.text)?.activities, a.id).toContain(a.id);
    }
    // Every letter name shown in a letter grid can be heard too.
    for (const name of ["a", "be", "be grande", "jota", "eñe", "uve", "ve chica", "doble u", "i griega", "zeta"]) {
      expect(lines.some((l) => l.text === name), name).toBe(true);
    }
  });
});

describe("listening versions in lessons", () => {
  const activities = LESSONS.flatMap(({ lesson }) => lesson.activities).filter(isGraded);
  const listening = activities.filter((a) => a.listen);

  test("can be recorded as dictation in their direction, and the written version is never dictation", () => {
    for (const a of listening) {
      expect(ACTIVITY_TYPES.DI.directions, a.id).toContain(a.direction);
      expect(a.activityType, a.id).not.toBe("DI");
    }
  });

  test("without reviewed audio the page gets the written version, marked as such", () => {
    setAudioManifestForTests(manifest([clip({ status: "borrador" })]));
    for (const a of listening) {
      const p = publicActivity(a) as { listen?: unknown; readingVersion?: boolean; prompt: string };
      expect(p.listen, a.id).toBeUndefined();
      expect(p.readingVersion, a.id).toBe(true);
      expect(p.prompt).toBe(a.prompt);
    }
  });

  test("with reviewed audio the page gets the clip, the listening prompt, and no transcript", () => {
    const a = listening.find((x) => x.id === "U01.L02.a06")!;
    setAudioManifestForTests(manifest([clip({ text: "jota" })]));
    const p = publicActivity(a) as Record<string, unknown>;
    expect(p.listen).toBeTruthy();
    expect(p.prompt).toBe(a.listen!.prompt);
    expect(p.cue).toBeUndefined();
    expect(JSON.stringify(p)).not.toContain("jota");
  });

  test("a cue that doesn't give the answer away stays while listening", () => {
    const a = listening.find((x) => x.id === "U01.L05.a07")!;
    setAudioManifestForTests(manifest([clip({ text: "perro" })]));
    const p = publicActivity(a) as Record<string, unknown>;
    expect(p.cue).toBe("pe__o");
    expect(JSON.stringify(p)).not.toContain("perro");
  });
});
