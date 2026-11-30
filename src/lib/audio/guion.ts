// The recording script (guion) for lesson audio: every distinct text a
// listening activity says, with a note for the voice and the activities that
// use it. scripts/generate-audio.mjs reads the saved copy (data/guion.json);
// a unit test keeps that copy in step with the curriculum.
//
// Server-only (it reads the lessons, which hold the answers).
import { LESSONS } from "~/lib/curriculum";
import { isGraded } from "~/lib/curriculum/types";
import { clipRef } from "./manifest";

export interface GuionLine {
  ref: string;
  /** Exactly what the voice says. */
  text: string;
  note?: string;
  /** Activity ids that play it (graded listening steps and explanations). */
  activities: string[];
}

export interface Guion {
  key: "sobremesa-audio-guion";
  /** Both speeds are produced for every line (Blueprint §9.2). */
  speeds: ["natural", "lenta"];
  lines: GuionLine[];
}

export function buildGuion(): Guion {
  const byText = new Map<string, GuionLine>();
  for (const { lesson } of LESSONS) {
    for (const a of lesson.activities) {
      // Letter names in explanations: heard on request (exposure, not graded).
      if (a.kind === "explain") {
        for (const block of a.blocks) {
          if (block.kind !== "letters") continue;
          for (const l of block.letters) {
            for (const name of l.names ?? []) add(name, `The Spanish name of the letter ${l.lower}, said on its own.`, a.id);
          }
        }
        continue;
      }
      if (!isGraded(a) || !a.listen) continue;
      add(a.listen.text, a.listen.note, a.id);
    }
  }
  function add(text: string, note: string | undefined, activityId: string) {
    const line = byText.get(text);
    if (line) {
      if (!line.activities.includes(activityId)) line.activities.push(activityId);
      if (!line.note && note) line.note = note;
    } else {
      byText.set(text, { ref: clipRef(text), text, ...(note ? { note } : {}), activities: [activityId] });
    }
  }
  return { key: "sobremesa-audio-guion", speeds: ["natural", "lenta"], lines: [...byText.values()] };
}
