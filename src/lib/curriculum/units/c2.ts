// Builders shared by the C2 units (Unit 80 on): comprehension answered in
// Spanish only (CC2-4), the C2 rubric note (CC2-6), and the checks for plain
// language and mediation (rubric I). Server-only, like the units that use them.
import type { Block, TypeActivity } from "../types";
import { write } from "./a1";
import { at } from "./a2";
import { avoids, interpret, keeps } from "./c1";

/**
 * The note for open texts checked with a C2 rubric (CC2-5, CC2-6, curriculum
 * §10.3): the rule-checked points count now; Tarjeta 04 §8.N asks for a
 * validated rubric before anything in C2 shows as mastered, so the overall
 * judgement stays «pendiente de revisión».
 */
export const RUBRIC_NOTE_C2 =
  "Rúbrica de C2: los puntos de la lista se comprueban ya. El juicio global (estilo, naturalidad, profundidad) queda «pendiente de revisión» hasta que el tutor pueda corregirlo; mientras tanto, lo que escribes cuenta como «Logrado por reglas».";

/**
 * An open question on a text, answered in Spanish (CC2-4): like c1.interpret,
 * with Spanish keys only and a Spanish placeholder.
 */
export function understand(
  id: string,
  concept: string,
  prompt: string,
  scene: Block,
  keys: string[],
  model: string,
  explanation: string,
  extra: Partial<TypeActivity> & { not?: string } = {},
): TypeActivity {
  return interpret(id, concept, prompt, scene, keys, model, explanation, { placeholder: "en español", ...extra });
}

/**
 * The formulas of legal and administrative Spanish (U80): a plain-language
 * rewrite leaves them out (claro-sigue-nominal).
 */
export const LEGAL_FORMULAS =
  "(por medio del presente|en lo sucesivo|de conformidad con|sin perjuicio|quedan? obligad[oa]s?|se obligan? a|el inmueble|dar[aá] lugar|dicho plazo|hace del conocimiento|con motivo de|se llevar[aá] a cabo|el suministro|horario comprendido|con cargo al|cuota extraordinaria|sin responsabilidad para|efectuar el pago|monto adeudado|consentimiento previo|previo al ingreso|las disposiciones|el presente reglamento|los usuarios)";
/** None of them. */
export const NO_LEGAL = `(?!.*${at(LEGAL_FORMULAS)})`;

// ---------------------------------------------------------------------------
// Rhetorical devices (G103, rubric J, U82 on). The rules can see some figures
// (a question, a repeated opening, a repeated word, a pair of opposites); the
// others the learner declares in parentheses after using them, «(metáfora)»,
// as rubric J asks. A declared figure the rules can see must really be there.

const LETTER = "a-záéíóúñü";
const WORD = `[${LETTER}]`;
const EDGE_L = `(?<!${WORD})`;
const EDGE_R = `(?!${WORD})`;

/** The names a learner writes in parentheses after a figure. */
export const FIGURE_NAMES = {
  metafora: "met[aá]fora",
  metonimia: "metonimia",
  hiperbole: "hip[eé]rbole",
  litote: "l[ií]totes?",
  paralelismo: "paralelismo",
  anafora: "an[aá]fora",
  antitesis: "ant[ií]tesis",
  quiasmo: "quiasmo",
  pregunta: "pregunta ret[oó]rica",
  enumeracion: "enumeraci[oó]n",
} as const;
/** «(metáfora)», also inside a longer note: «(metáfora y anáfora)». */
export const declared = (name: string) => `\\([^()]*${name}[^()]*\\)`;

/** A rhetorical question: a question of some length, in ¿…?. */
export const QUESTION = "¿[^?]{6,}\\?";
/** Anaphora: two clauses that open with the same two words (the group name must be unique in a pattern). */
export const anaphora = (name = "an") =>
  `(?:[\\s\\S]*?[,.;:!?)] )?[¡¿]?(?<${name}>${WORD}+ ${WORD}+)${EDGE_R}[\\s\\S]*?[,.;:!?)] [¡¿]?\\k<${name}>${EDGE_R}`;
/** Parallelism or chiasmus: a word of five letters or more used twice. */
export const repeatedWord = (name = "rw") => `[\\s\\S]*?${EDGE_L}(?<${name}>${WORD}{5,})${EDGE_R}[\\s\\S]*${EDGE_L}\\k<${name}>${EDGE_R}`;

const OPPOSITES: [string, string][] = [
  ["poc[oa]s?", "much[oa]s?"],
  ["nada", "tod[oa]s?"],
  ["nadie", "tod[oa]s"],
  ["sol[oa]s", "junt[oa]s"],
  ["antes", "(ahora|hoy)"],
  ["ayer", "hoy"],
  ["dudas?", "respuestas?"],
  ["cerr[a-záéíóú]*", "(abr|abiert)[a-záéíóú]*"],
  ["vac[ií][oa]s?", "llen[oa]s?"],
  ["ruidos?", "(silencio|m[uú]sica)"],
  ["noches?", "(d[ií]as?|mañanas?|amanecer)"],
  ["termin[a-záéíóú]*", "(empie[zc]|comien[zc]|empez)[a-záéíóú]*"],
  ["perd[a-záéíóú]*", "gan[a-záéíóú]*"],
  ["viej[oa]s?", "nuev[oa]s?"],
  ["principio", "(final|fin)"],
  ["llorar|lloramos|lloran", "re[ií]r|re[ií]mos|r[ií]en"],
  ["tarjetas?", "conversaci[oó]n"],
];
/** Antithesis: two opposites in one sentence. */
export const CONTRAST = `(${OPPOSITES.map(([a, b]) => `${EDGE_L}${a}${EDGE_R}[^.]*${EDGE_L}${b}${EDGE_R}|${EDGE_L}${b}${EDGE_R}[^.]*${EDGE_L}${a}${EDGE_R}`).join("|")})`;

/**
 * Rubric J, criterion 2: at least n different figures declared in
 * parentheses, and every declared figure the rules can see really there.
 * `tag` keeps the group names unique when one pattern calls it twice.
 */
export function figures(n: number, tag = ""): string {
  const names = Object.values(FIGURE_NAMES);
  const combos: string[] = [];
  const walk = (from: number, chosen: number[]) => {
    if (chosen.length === n) return void combos.push(chosen.map((i) => `(?=.*${declared(names[i])})`).join(""));
    for (let i = from; i < names.length; i++) walk(i + 1, [...chosen, i]);
  };
  walk(0, []);
  const real = (name: string, check: string) => `(?:(?!.*${declared(name)})|(?=${check}))`;
  return [
    `(${combos.join("|")})`,
    real(FIGURE_NAMES.pregunta, `.*${QUESTION}`),
    real(FIGURE_NAMES.anafora, anaphora(`fa${tag}`)),
    real(FIGURE_NAMES.paralelismo, repeatedWord(`fp${tag}`)),
    real(FIGURE_NAMES.quiasmo, repeatedWord(`fq${tag}`)),
    real(FIGURE_NAMES.antitesis, `.*${CONTRAST}`),
  ].join("");
}

/** Words too common to tie an opening to a closing. */
const COMMON = "(?:porque|cuando|tod[oa]s|nuestr[oa]s?|estamos|tenemos|siempre|quiero|queremos|ustedes|nosotr[oa]s|gracias|buen[oa]s|noches|tardes|hab[ií]a|desde|hasta|entre|sobre|donde|much[oa]s?|vamos|tambi[eé]n|todav[ií]a|estas?|estos?|aquí|ahora)";
/** Rubric J, criterion 3 (speech): the last sentence repeats a word of five letters or more from the first. */
export const OPEN_CLOSE = `(?=[^.?!]*?${EDGE_L}(?!${COMMON}${EDGE_R})(?<oc>${WORD}{5,})${EDGE_R}[\\s\\S]*[.?!:] [¡¿]?[^.?!]*${EDGE_L}\\k<oc>${EDGE_R}[^.?!]*[.?!]*$)`;

// ---------------------------------------------------------------------------
// Variation (Units 85–86): description without hierarchy.

/** What a regional or foreign word or use means, written in general Spanish (TM, recognition). */
export const meaning = (id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity =>
  write(id, concept, prompt, [model], explanation, { activityType: "TM", direction: "receptiva", step: 5, placeholder: "en español general", long: true, pattern: `^${pattern}[^<>{}]{1,300}$`, ...extra });

/** No hierarchy between varieties (variedad-jerarquia). */
export const NO_HIERARCHY = avoids("(incorrect[oa]s?|mal hablad[oa]s?|hablan mal|habla mal|feo|fea|naco|naca|corrupt[oa]|peor|mejor)");

/**
 * A sentence from another variety said again in Mexican Spanish (TM,
 * productive): every key must appear, and none of the other variety's words
 * (`foreign`, exact whole words, accents included: *mirá* is caught, *mira* is not).
 */
export const inMexican = (id: string, concept: string, prompt: string, model: string, keys: string[], foreign: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity =>
  write(id, concept, prompt, [model], explanation, { activityType: "TS", step: 5, placeholder: "en español mexicano", long: true, pattern: `^${keeps(...keys)}${avoids(foreign)}[^<>{}]{1,300}$`, ...extra });
