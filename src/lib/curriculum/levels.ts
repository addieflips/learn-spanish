// The CEFR levels of the learning path, in order, with their public promises
// (Master Product Blueprint §3.1). No lesson content: safe to import from pages.

export type PathLevelId = "pre-a1" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

export interface PathLevel {
  id: PathLevelId;
  /** Short code shown as an eyebrow. */
  code: string;
  name: string;
  /** "By the end, you can…" (Blueprint §3.1). */
  promise: string;
}

export const PATH_LEVELS: readonly PathLevel[] = [
  {
    id: "pre-a1",
    code: "Before A1",
    name: "Foundations",
    promise:
      "Read aloud and write any simple Spanish word correctly, hear and say every Spanish sound, recognise familiar words, and greet, thank and say goodbye.",
  },
  {
    id: "a1",
    code: "A1",
    name: "Survival",
    promise:
      "Introduce yourself; ask and answer simple questions about people, places, food, time and numbers; order, buy and ask the way; understand slow, clear speech on familiar topics.",
  },
  {
    id: "a2",
    code: "A2",
    name: "Everyday life",
    promise:
      "Talk about routines, family, past weekends and plans; handle shops, transport, appointments and simple phone calls; read short messages and notices.",
  },
  {
    id: "b1",
    code: "B1",
    name: "Independent",
    promise:
      "Hold a conversation on familiar topics without preparation; tell a story in the past; explain plans, opinions and reasons; deal with most travel and daily situations in Mexico.",
  },
  {
    id: "b2",
    code: "B2",
    name: "Confident",
    promise:
      "Follow natural-speed speech and TV; argue a point; handle work conversations, complaints and negotiations; read articles; write clear emails.",
  },
  {
    id: "c1",
    code: "C1",
    name: "Fluent",
    promise:
      "Use Spanish flexibly for social, academic and professional purposes; understand implicit meaning, humour and register; write well-structured long texts.",
  },
  {
    id: "c2",
    code: "C2",
    name: "Mastery",
    promise:
      "Understand virtually everything heard or read; express yourself precisely, with stylistic control; recognise regional and stylistic variation.",
  },
];
