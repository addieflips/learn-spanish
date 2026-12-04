// Builders shared by the C1 units (Unit 65 on): open interpretation questions
// with longer answers, rewrites that must keep the facts and change what is
// asked, and the C1 rubric note. Server-only, like the units that use them.
import type { Block, TypeActivity } from "../types";
import { loose } from "./a1";
import { at } from "./a2";
import { IMP_SUBJ, IND, PAST_INF, PRON } from "./b2";
import { CLITICS, SUBJ } from "./b1";

/** The note for open texts checked with a C1 rubric (CC1-5, curriculum §10.3). */
export const RUBRIC_NOTE_C1 =
  "C1 rubric: the points listed are checked now; overall judgement (relevance, depth, naturalness) is «pendiente de revisión» until the tutor can mark it.";

/** A word that starts with this stem, in any form: *observ* → observo, observaron… */
export const stem = (s: string) => `${s}[a-záéíóúñü]*`;

/** Every key must appear (accent marks optional): the facts a rewrite or a summary keeps (CC1-6). */
export const keeps = (...keys: string[]) => keys.map((k) => `(?=.*(${loose(k)}))`).join("");

/** None of these whole words (the general words a precise rewrite replaces). */
export const avoids = (word: string) => `(?!.*${at(word)})`;

/**
 * An open question on a text, answered in Spanish or English (CC1-4), up to
 * 600 characters: every key must appear, `not` must not. Like a1.read, with
 * room for an interpretation rather than a word.
 */
export function interpret(
  id: string,
  concept: string,
  prompt: string,
  scene: Block,
  keys: string[],
  model: string,
  explanation: string,
  extra: Partial<TypeActivity> & { not?: string } = {},
): TypeActivity {
  const { not, ...rest } = extra;
  return {
    id,
    kind: "type",
    step: 6,
    activityType: "LG",
    concept,
    direction: "receptiva",
    skill: "Le",
    prompt,
    scene,
    answers: [model],
    pattern: `^${keys.map((k) => `(?=.*(${loose(k)}))`).join("")}${not ? `(?!.*(${loose(not)}))` : ""}[\\s\\S]{1,600}$`,
    placeholder: "en español (o en inglés)",
    long: true,
    explanation,
    ...rest,
  };
}

// ---------------------------------------------------------------------------
// Unit 65: collocations (used again in the C1.1 course check and the essay)

const V = "[a-záéíóúñü]*";
/** Restricted collocations taught in U65.L02, in any verb form. */
export const COLLOCATIONS = [
  `comet${V} (un|el|una|ese|este|varios|muchos|algunos|tantos|dos|tres|otro) ([a-záéíóúñü]+ )?(error|errores|delito|injusticia)`,
  `(tom${V}|tom[eéoó]) (una |la |esa |esta |otra )?(decisi[oó]n|decisiones)`,
  `(tom${V}|tom[eéoó]) (las |algunas |nuevas |varias )?medidas`,
  `plante${V} (un|el|una|la|ese|este|varios|una nueva) ([a-záéíóúñü]+ )?(problema|pregunta|duda|propuesta|reto)`,
  `(d[aiéeoó]${V}|dio|dieron) (un|otro) giro`,
  `(pon${V}|pus${V}|puesto) en (duda|marcha|pr[aá]ctica)`,
  `(llev${V}) a cabo`,
  `(fracaso|[eé]xito|no) rotundo`,
  `(error|problema|falta|crisis) (muy )?grave`,
  `cambio (muy )?profundo`,
];
/** The English calques the lesson names: *hacer un error, hacer una decisión, hacer medidas*. */
export const NO_CALQUE = `(?!.*${at(`(hac${V}|hic${V}|hiz${V}|hech[oa]) (un|una|el|la|las|los|algunas|varias)? ?(error|errores|decisi[oó]n|decisiones|medidas)`)})`;

// ---------------------------------------------------------------------------
// Unit 66 on: mood that changes the meaning (G90)

const END = "(?=[ ,.;:!?]|$)";
/** Words the generic subjunctive endings would take for a verb (*la, una, nada…*). */
const NOT_VERB =
  "(la|las|una|unas|mi|mis|tu|tus|su|sus|nuestra|nuestras|esa|esas|esta|estas|nada|nadie|algo|toda|todas|cada|otra|otras|mucha|muchas|poca|pocas|alguna|algunas|ninguna|aquella|aquellas|ya|nunca|siempre|tambi[eé]n|ahora|ma[ñn]ana|antes|entonces|bastante|mientras|tarde|noche|semana|gente|familia|casa)";
/**
 * A conjunction or verb + que followed by a subjunctive, present or past
 * (*aunque sea, no es que yo no quiera, por más que insistas, aunque fuera*),
 * and not by a frequent indicative. `conj` is grouped, so an alternation is safe.
 */
export const moodSubj = (conj: string) => `(^|[ ¿¡,])(${conj}) ${PRON}${CLITICS}(?!(${IND}|${NOT_VERB})${END})(${SUBJ}|${IMP_SUBJ})${END}`;
/** At least n of them. */
export const moodSubjN = (n: number, conj: string) => `(?=(.*?${moodSubj(conj)}){${n}})`;
/** Never a frequent indicative right after it (*no es que no quiero*). */
export const noMoodInd = (conj: string) => `(?!.*${at(`(${conj}) ${PRON}${CLITICS}${IND}`)})`;
/** Concessive conjunctions taught in U66.L01. */
export const CONCESSIVE = "aunque|por m[aá]s que|por mucho que|aun cuando";
/** Never the future after a concessive (*aunque lloverá*). */
export const NO_CONCESSIVE_FUTURE = `(?!.*${at(`(${CONCESSIVE}) ${PRON}${CLITICS}[a-záéíóúñü]+(ar|er|ir|dr)(á|ás|án|emos)`)})`;
/** A request reported in the past: *dijo / pidió / insistió en que* + past subjunctive. */
/** (A second one can follow with *y que*: *pidió que llegáramos y que actualizáramos*.) */
export const REQUEST_PAST = `((${PAST_INF}|dijo|dijeron|insisti[oó] en|insistieron en|avis[oó]|escribi[oó]) que|y que) ${PRON}${CLITICS}${IMP_SUBJ}`;
/** Never a past indicative for a reported request (*pidió que llegamos, insistió en que traían*). */
export const NO_REQUEST_PAST_IND = `(?!.*${at(`(pidi[oó]|pidieron|insisti[oó] en|insistieron en) que ${PRON}${CLITICS}(?!${IMP_SUBJ}${END})[a-záéíóúñü]+(amos|imos|aron|ieron|aba|abas|[aá]bamos|aban|[ií]a|[ií]as|[ií]amos|[ií]an|[oó]|i[oó])`)})`;
