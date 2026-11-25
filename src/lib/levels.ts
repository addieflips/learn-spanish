// Level names and deck accents. Small and free of card content, so pages can
// import it without pulling the whole curriculum into the browser bundle.

export type Accent =
  | "terracotta"
  | "azulejo"
  | "marigold"
  | "olive"
  | "plum"
  | "sea"
  | "clay";

/** The learning ladder, in order. Every deck carries one of these labels. */
export const LEVELS = [
  {
    id: "Primer paso",
    english: "First steps",
    blurb: "Greetings, numbers, food and the short phrases that carry a whole first conversation.",
  },
  {
    id: "Segundo paso",
    english: "Building blocks",
    blurb: "Core vocabulary by topic: the home, the body, clothes, weather, work, money and getting around.",
  },
  {
    id: "Tercer paso",
    english: "Everyday fluency",
    blurb: "Intermediate verbs, opinions, feelings and plans, plus the common words most lists leave out.",
  },
  {
    id: "Cuarto paso",
    english: "Advanced",
    blurb: "Sayings, idioms and formal language, with vocabulary for news, law, science, money and culture.",
  },
  {
    id: "Profesional",
    english: "At work",
    blurb: "Calls, emails, accounts, orders and meetings in polished Mexican business Spanish.",
  },
] as const;

export type Level = (typeof LEVELS)[number]["id"];
