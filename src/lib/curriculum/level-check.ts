// The A1 level check (U15.L12) reports skill by skill: «Logrado» or «Todavía
// no», never an overall score (curriculum §11.3, CU3, M2). Client-safe: only
// activity ids and labels, no lesson content.
//
// Each counted part uses the shared 80 % pass mark (checks.ts), the same as
// the skip check: reading 6 of 7, writing 2 of 2, interaction 4 of 4. Listening
// joins once the reviewed audio exists; speaking stays practice until the
// voice check is validated (M6), so neither is reported as achieved or not.
import { latestSettledAttempt, partAchieved, type CheckEvent, type PartTally } from "./checks";

export interface LevelCheckPart {
  id: string;
  /** Spanish skill name shown to the learner. */
  skill: string;
  english: string;
  /** Graded activities of the lesson that count for this skill, in order. */
  items: readonly string[];
  /** What to reinforce on «Todavía no»: a unit the learner can go back to. */
  reinforce: { text: string; unitSlug: string; unitNumber: number };
}

export interface LevelCheckPending {
  skill: string;
  english: string;
  note: string;
}

export interface LevelCheck {
  lessonId: string;
  level: string;
  parts: readonly LevelCheckPart[];
  /** Skills in the curriculum's check that don't count yet, and why. */
  pending: readonly LevelCheckPending[];
}

const ids = (lesson: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${lesson}.a${String(from + i).padStart(2, "0")}`);

export const A1_LEVEL_CHECK: LevelCheck = {
  lessonId: "U15.L12",
  level: "A1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U15.L12", 2, 8),
      reinforce: { text: "Notes, posters and chats", unitSlug: "u13", unitNumber: 13 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U15.L12", 9, 10),
      reinforce: { text: "Forms and short texts about yourself", unitSlug: "u14", unitNumber: 14 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U15.L12", 11, 14),
      reinforce: { text: "Tú or usted, and polite turns", unitSlug: "u15", unitNumber: 15 },
    },
  ],
  pending: [
    { skill: "Comprensión auditiva", english: "Listening", note: "Joins this check once the reviewed audio is ready." },
    { skill: "Expresión oral", english: "Speaking", note: "Practice for now: it counts once the voice check is ready." },
  ],
};

/**
 * The A2.1 course check (U20.L08, CU1): same rules, reported in the lesson.
 * Reading 4 of 4 (its podcast is a transcript until audio), writing 7 of 8,
 * interaction 2 of 2.
 */
export const A2_1_COURSE_CHECK: LevelCheck = {
  lessonId: "U20.L08",
  level: "A2.1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U20.L08", 2, 5),
      reinforce: { text: "Invitations and conversations about celebrations", unitSlug: "u20", unitNumber: 20 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U20.L08", 6, 13),
      reinforce: { text: "The present: routines, stem changes and yo forms", unitSlug: "u17", unitNumber: 17 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U20.L08", 14, 15),
      reinforce: { text: "Answering an invitation", unitSlug: "u20", unitNumber: 20 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

export const A2_2_COURSE_CHECK: LevelCheck = {
  lessonId: "U25.L06",
  level: "A2.2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U25.L06", 2, 5),
      reinforce: { text: "Life stories and biographies", unitSlug: "u25", unitNumber: 25 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U25.L06", 6, 13),
      reinforce: { text: "The preterite: irregular forms, spelling and stem changes", unitSlug: "u23", unitNumber: 23 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U25.L06", 14, 15),
      reinforce: { text: "Talking about your childhood and your trips", unitSlug: "u24", unitNumber: 24 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

export const A2_3_COURSE_CHECK: LevelCheck = {
  lessonId: "U30.L06",
  level: "A2.3",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U30.L06", 2, 6),
      reinforce: { text: "Notices, ads and chat messages", unitSlug: "u30", unitNumber: 30 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U30.L06", 7, 13),
      reinforce: { text: "Commands with pronouns, and lo / le", unitSlug: "u28", unitNumber: 28 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U30.L06", 14, 15),
      reinforce: { text: "Appointments, errands and por / para", unitSlug: "u29", unitNumber: 29 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B1.1 course check (U36.L04): two parts, as in the B1 curriculum.
 * Comprehension 7 (a neighbour's flood story, a transcript until audio, and a
 * news item; 6 of 7 to pass) and writing 7 (five interleaved past forms, a
 * story from four panels, a summary; 6 of 7). Listening and speaking pending.
 */
export const B1_1_COURSE_CHECK: LevelCheck = {
  lessonId: "U36.L04",
  level: "B1.1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U36.L04", 2, 8),
      reinforce: { text: "News and what had happened before", unitSlug: "u36", unitNumber: 36 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U36.L04", 9, 15),
      reinforce: { text: "Scene and action: telling a story", unitSlug: "u32", unitNumber: 32 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B1.2 course check (U41.L05): comprehension 8 (a forum about the
 * four-day week, with inference and intention, and a workshop ad) and writing
 * 6 (four interleaved forms: future, conditional, si + present, a relative;
 * advice to a friend; a structured opinion), each «Logrado / Todavía no» at
 * 80 %. Listening and speaking stay pending, as in the earlier checks.
 */
export const B1_2_COURSE_CHECK: LevelCheck = {
  lessonId: "U41.L05",
  level: "B1.2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U41.L05", 2, 9),
      reinforce: { text: "Opinions in a forum", unitSlug: "u39", unitNumber: 39 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U41.L05", 10, 15),
      reinforce: { text: "Advice, conditions and the conditional", unitSlug: "u38", unitNumber: 38 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B1.3 course check (U46.L05), same rules as B1.1 and B1.2: comprehension
 * 7 (a consultation at the pharmacy as a transcript until audio is reviewed,
 * and a hostel's rules) and writing 7 (four interleaved forms, reactions in a
 * chat, passing on an office notice, and a welcome message), each Logrado at
 * 80 %.
 */
export const B1_3_COURSE_CHECK: LevelCheck = {
  lessonId: "U46.L05",
  level: "B1.3",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U46.L05", 2, 8),
      reinforce: { text: "A consultation and an official page", unitSlug: "u46", unitNumber: 46 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U46.L05", 9, 15),
      reinforce: { text: "Wishes, advice and feelings with the subjunctive", unitSlug: "u43", unitNumber: 43 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B1 level check (U47.L04): same rules as A1 and A2, skill by skill at
 * 80 %. Reading 6 (an article, with one inference and one tone question),
 * writing 1 (a 180–220-word reply checked by elements, rubric pending, CB1-9),
 * written interaction 5 (a landlord, a pharmacy, a neighbours' meeting).
 * Listening and speaking stay pending, as at A1 and A2.
 */
export const B1_LEVEL_CHECK: LevelCheck = {
  lessonId: "U47.L04",
  level: "B1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U47.L04", 2, 7),
      reinforce: { text: "Opinions in a forum", unitSlug: "u39", unitNumber: 39 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U47.L04", 8, 8),
      reinforce: { text: "A long email that tells, gives an opinion and asks for advice", unitSlug: "u47", unitNumber: 47 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U47.L04", 9, 13),
      reinforce: { text: "Appointments and explaining a problem", unitSlug: "u46", unitNumber: 46 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The A2 level check (U31.L04): same rules as A1, skill by skill. Reading 5
 * (4 of 5 to pass), writing 7 (6 of 7: an email, three dictations where accent
 * marks count, three interleaved forms), written interaction 2 (2 of 2).
 * Listening and speaking stay pending, as at A1.
 */
export const A2_LEVEL_CHECK: LevelCheck = {
  lessonId: "U31.L04",
  level: "A2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U31.L04", 2, 6),
      reinforce: { text: "Notices, ads and messages", unitSlug: "u30", unitNumber: 30 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U31.L04", 7, 13),
      reinforce: { text: "Telling what happened: the preterite and the imperfect", unitSlug: "u24", unitNumber: 24 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U31.L04", 14, 15),
      reinforce: { text: "Appointments, errands and changing plans", unitSlug: "u29", unitNumber: 29 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B2.1 course check (U53.L05): two parts, as in the B2 curriculum.
 * Comprehension 4 (an opinion article: position, arguments, the concession,
 * an inference; all 4 needed) and writing 10 (nine interleaved clauses and
 * markers, and a 200–300-word argument checked by its rule-checkable points,
 * overall judgement «pendiente de revisión», CB2-5; 8 of 10). Listening and
 * speaking pending, as in the B1 checks.
 */
export const B2_1_COURSE_CHECK: LevelCheck = {
  lessonId: "U53.L05",
  level: "B2.1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U53.L05", 2, 5),
      reinforce: { text: "Following a debate and its arguments", unitSlug: "u53", unitNumber: 53 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U53.L05", 6, 15),
      reinforce: { text: "Purpose, time and concession with the subjunctive", unitSlug: "u48", unitNumber: 48 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B2.2 course check (U58.L04): two parts, as in the B2 curriculum.
 * Comprehension 4 (a life story: what had happened before, what others
 * wanted, a hypothesis, the author's position; all 4 needed) and writing 10
 * (nine interleaved gaps with every tense of the course, nine rather than
 * twelve to keep the lesson within 16 activities, and a 180–250-word text
 * checked by its rule-checkable points, overall «pendiente de revisión»,
 * CB2-5; 8 of 10). Listening and speaking pending, as in the B1 checks.
 */
export const B2_2_COURSE_CHECK: LevelCheck = {
  lessonId: "U58.L04",
  level: "B2.2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U58.L04", 2, 5),
      reinforce: { text: "Following a story told with complex pasts", unitSlug: "u56", unitNumber: 56 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U58.L04", 6, 15),
      reinforce: { text: "Hypotheses and the imperfect subjunctive", unitSlug: "u54", unitNumber: 54 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B2.3 course check (U63.L05): reading 4 (a press release and a reader
 * from Spain, 4 of 4 to pass) and writing 10 (nine interleaved forms of the
 * course and a formal email, 8 of 10).
 */
export const B2_3_COURSE_CHECK: LevelCheck = {
  lessonId: "U63.L05",
  level: "B2.3",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U63.L05", 2, 5),
      reinforce: { text: "Following the news and opinion pieces", unitSlug: "u62", unitNumber: 62 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U63.L05", 6, 15),
      reinforce: { text: "The formal email and reported speech", unitSlug: "u61", unitNumber: 61 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The B2 level check (U64.L04): reading 5 (a column and a park's rules, 4 of
 * 5), writing 5 (four interleaved forms of the level and an argumentative
 * text, 4 of 5), written interaction 4 (a complaint email and three chat
 * turns, 4 of 4). Listening and speaking stay pending, as at B1.
 */
export const B2_LEVEL_CHECK: LevelCheck = {
  lessonId: "U64.L04",
  level: "B2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U64.L04", 2, 6),
      reinforce: { text: "Opinion columns and the news", unitSlug: "u62", unitNumber: 62 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U64.L04", 7, 11),
      reinforce: { text: "The argumentative text", unitSlug: "u53", unitNumber: 53 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U64.L04", 12, 15),
      reinforce: { text: "Complaining and negotiating politely", unitSlug: "u61", unitNumber: 61 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C1.1 course check (U69.L04): reading 5 (a column on returning to the
 * office, 4 of 5 to pass) and writing 9 (three precision and collocation
 * items, three mood items, two focus items and a response essay of 250–350
 * words, 8 of 9).
 */
export const C1_1_COURSE_CHECK: LevelCheck = {
  lessonId: "U69.L04",
  level: "C1.1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U69.L04", 2, 6),
      reinforce: { text: "Reading between the lines", unitSlug: "u66", unitNumber: 66 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U69.L04", 7, 15),
      reinforce: { text: "Precise words and the subjunctive that changes the meaning", unitSlug: "u65", unitNumber: 65 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

export const C1_2_COURSE_CHECK: LevelCheck = {
  lessonId: "U74.L04",
  level: "C1.2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U74.L04", 2, 6),
      reinforce: { text: "What is meant without being said: irony and indirect requests", unitSlug: "u70", unitNumber: 70 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U74.L04", 7, 15),
      reinforce: { text: "Register and tact", unitSlug: "u73", unitNumber: 73 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C1.3 course check (U78.L04): reading 5 (a study on teenage reading and
 * a literary fragment: thesis, data, implicit meaning, narrator) and writing
 * 6 (punctuation, four rewrites into academic register and a brief report of
 * 300–400 words, 5 of 6).
 */
export const C1_3_COURSE_CHECK: LevelCheck = {
  lessonId: "U78.L04",
  level: "C1.3",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U78.L04", 2, 6),
      reinforce: { text: "Reading literature: narrator, tone and what is not said", unitSlug: "u77", unitNumber: 77 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U78.L04", 7, 12),
      reinforce: { text: "Academic register and the report", unitSlug: "u78", unitNumber: 78 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C1 level check (U79.L04), skill by skill (CU3): reading 5 (a short
 * essay on telework and a story fragment: position, implicit meaning, tone,
 * narrator; answers in Spanish only), writing 5 (four precision, mood and
 * focus gaps and a 400–600 word essay, 4 of 5), written interaction 2
 * (declining the boss's request and giving a friend bad news, 2 of 2).
 * Listening waits for reviewed audio and speaking is practice (M6).
 */
export const C1_LEVEL_CHECK: LevelCheck = {
  lessonId: "U79.L04",
  level: "C1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U79.L04", 2, 6),
      reinforce: { text: "Reading literature and what is not said", unitSlug: "u77", unitNumber: 77 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U79.L04", 7, 11),
      reinforce: { text: "The essay", unitSlug: "u75", unitNumber: 75 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U79.L04", 12, 13),
      reinforce: { text: "Register and tact", unitSlug: "u73", unitNumber: 73 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C2.1 course check (U84.L03), in two parts: reading and language 7
 * (condominium rules, a literary fragment rewritten in current Spanish, -ra
 * and -se, and the figures of a speech; 6 of 7), and mediation and writing 3
 * (explaining the rules to a new neighbour in English, the rules in plain
 * language and a notice for two readers; 3 of 3). Open texts count by rule
 * (rubrics I and J, CC2-6).
 */
export const C2_1_COURSE_CHECK: LevelCheck = {
  lessonId: "U84.L03",
  level: "C2.1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora y lengua",
      english: "Reading and language",
      items: ids("U84.L03", 2, 8),
      reinforce: { text: "Extreme registers and the tenses of other texts", unitSlug: "u81", unitNumber: 81 },
    },
    {
      id: "mediacion",
      skill: "Mediación y escritura",
      english: "Mediation and writing",
      items: ids("U84.L03", 9, 11),
      reinforce: { text: "Mediating a specialised text", unitSlug: "u84", unitNumber: 84 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C2.2 course check (U88.L05, curriculum C2 §3 Unidad 88): part 1,
 * comprehension and variation (the after-dinner talk, a satirical column, an
 * article on an expression); part 2, writing (a reflection paragraph, rubric
 * E, and a short commentary, rubric H). The listening of part 1 waits for
 * reviewed audio.
 */
export const C2_2_COURSE_CHECK: LevelCheck = {
  lessonId: "U88.L05",
  level: "C2.2",
  parts: [
    {
      id: "comprension",
      skill: "Comprensión y variación",
      english: "Comprehension and variation",
      items: ids("U88.L05", 2, 9),
      reinforce: { text: "Historical and cultural referents", unitSlug: "u88", unitNumber: 88 },
    },
    {
      id: "escritura",
      skill: "Escritura (reflexión y comentario)",
      english: "Writing (reflection and commentary)",
      items: ids("U88.L05", 10, 11),
      reinforce: { text: "The reflective essay", unitSlug: "u87", unitNumber: 87 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/**
 * The C2 level check (U89.L04, curriculum C2 §3 Unidad 89), skill by skill
 * (CU3): reading 7 (municipal market rules, a story with the future
 * subjunctive and -ra as pluperfect, a satirical column), writing 1 (a
 * 400–600 word reflective essay, rubrics E and J), mediation 2 (the rules in
 * English for a new vendor and two articles in plain language, rubric I) and
 * written interaction 3 (answering three vendors from Madrid, Rosario and San
 * Juan in Mexican Spanish and clearing up a misunderstanding). Open texts
 * count by rule (CC2-6). Listening waits for reviewed audio (CC2-9) and
 * speaking is practice (M6).
 */
export const C2_LEVEL_CHECK: LevelCheck = {
  lessonId: "U89.L04",
  level: "C2",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U89.L04", 2, 8),
      reinforce: { text: "Extreme registers and the tenses of other texts", unitSlug: "u81", unitNumber: 81 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U89.L04", 9, 9),
      reinforce: { text: "The reflective essay", unitSlug: "u87", unitNumber: 87 },
    },
    {
      id: "mediacion",
      skill: "Mediación",
      english: "Mediation",
      items: ids("U89.L04", 10, 11),
      reinforce: { text: "Mediating a specialised text", unitSlug: "u84", unitNumber: 84 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U89.L04", 12, 14),
      reinforce: { text: "The varieties of Spanish", unitSlug: "u86", unitNumber: 86 },
    },
  ],
  pending: A1_LEVEL_CHECK.pending,
};

/** The level checks shown on Progreso, highest level first. */
export const LEVEL_CHECKS_BY_LEVEL: readonly LevelCheck[] = [C2_LEVEL_CHECK, C1_LEVEL_CHECK, B2_LEVEL_CHECK, B1_LEVEL_CHECK, A2_LEVEL_CHECK, A1_LEVEL_CHECK];

const LEVEL_CHECKS = new Map<string, LevelCheck>([
  [A1_LEVEL_CHECK.lessonId, A1_LEVEL_CHECK],
  [A2_1_COURSE_CHECK.lessonId, A2_1_COURSE_CHECK],
  [A2_2_COURSE_CHECK.lessonId, A2_2_COURSE_CHECK],
  [A2_3_COURSE_CHECK.lessonId, A2_3_COURSE_CHECK],
  [A2_LEVEL_CHECK.lessonId, A2_LEVEL_CHECK],
  [B1_1_COURSE_CHECK.lessonId, B1_1_COURSE_CHECK],
  [B1_2_COURSE_CHECK.lessonId, B1_2_COURSE_CHECK],
  [B1_3_COURSE_CHECK.lessonId, B1_3_COURSE_CHECK],
  [B1_LEVEL_CHECK.lessonId, B1_LEVEL_CHECK],
  [B2_1_COURSE_CHECK.lessonId, B2_1_COURSE_CHECK],
  [B2_2_COURSE_CHECK.lessonId, B2_2_COURSE_CHECK],
  [B2_3_COURSE_CHECK.lessonId, B2_3_COURSE_CHECK],
  [B2_LEVEL_CHECK.lessonId, B2_LEVEL_CHECK],
  [C1_1_COURSE_CHECK.lessonId, C1_1_COURSE_CHECK],
  [C1_2_COURSE_CHECK.lessonId, C1_2_COURSE_CHECK],
  [C1_3_COURSE_CHECK.lessonId, C1_3_COURSE_CHECK],
  [C1_LEVEL_CHECK.lessonId, C1_LEVEL_CHECK],
  [C2_1_COURSE_CHECK.lessonId, C2_1_COURSE_CHECK],
  [C2_2_COURSE_CHECK.lessonId, C2_2_COURSE_CHECK],
  [C2_LEVEL_CHECK.lessonId, C2_LEVEL_CHECK],
]);

export function levelCheckFor(lessonId: string): LevelCheck | undefined {
  return LEVEL_CHECKS.get(lessonId);
}

export type LevelCheckPartResult = Omit<LevelCheckPart, "items"> & PartTally;

/**
 * Pure: the result of one finished run, from its answers (first answer per
 * activity). A part with an unanswered item has no result.
 */
export function levelCheckFromRun(check: LevelCheck, results: readonly { activityId: string; correct: boolean }[]): LevelCheckPartResult[] {
  const byId = new Map(results.map((r) => [r.activityId, r.correct]));
  return check.parts.map(({ items, ...part }) => {
    const answered = items.filter((id) => byId.has(id)).length;
    const correct = items.filter((id) => byId.get(id) === true).length;
    const total = items.length;
    return { ...part, total, answered, correct, achieved: answered === total ? partAchieved(total, correct) : null };
  });
}

/** Pure: per skill, the latest settled attempt across every run. Events in time order. */
export function levelCheckFromEvents(check: LevelCheck, events: readonly CheckEvent[]): LevelCheckPartResult[] {
  return check.parts.map(({ items, ...part }) => ({ ...part, ...latestSettledAttempt(items, events) }));
}
