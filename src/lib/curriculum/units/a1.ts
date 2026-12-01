// Builders shared by the A1 units (Unit 10 on): written answers that count,
// one's own sentences checked by a pattern, scene turns, and the error tags
// the curriculum lists. Server-only, like the units that use them.
import { say } from "../build";
import type { Block, OrderActivity, TypeActivity } from "../types";

// Builders

/** Letters for a learner's own words in a pattern (names, places, things). */
export const W = "[a-záéíóúñü'-]+";
export const WORDS = `${W}( ${W})*`;
export const STATE = "(muy |un poco )?(bien|mal|cansad[oa]|content[oa]|ocupad[oa]|enferm[oa]|triste|feliz)";

/** The same questions without their opening ¿ (or closing ?), accepted with a note. */
export function signs(answers: string[]): NonNullable<TypeActivity["accepted"]> {
  const out: NonNullable<TypeActivity["accepted"]> = [];
  for (const a of answers) {
    if (!a.includes("¿")) continue;
    const feedback = `Right. Spanish questions open with *¿* and close with *?*: *${a}*`;
    for (const v of [a.replace(/¿/g, ""), a.replace(/\?/g, ""), a.replace(/[¿?]/g, "")]) {
      if (!answers.includes(v) && !out.some((o) => o.answer === v)) out.push({ answer: v, feedback, tag: "signos" });
    }
  }
  return out;
}

/** Write a form or a sentence without options (TS: counts for its concept). */
export function write(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { ...extra, accepted: [...signs(answers), ...(extra.accepted ?? [])] });
}

/** Conjugate one verb for one person (TS). */
export function form(id: string, concept: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, `*${verb}* (${english}), with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });
}

/** One's own sentence (OP), checked by a pattern; answers[0] is a model. */
export function own(id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, [model], explanation, { step: 6, activityType: "OP", pattern, placeholder: "tu frase", ...extra });
}

/** A written turn in a scene (EC), checked by a pattern; answers[0] is a model. */
export function turn(id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, [model], explanation, { step: 6, activityType: "EC", skill: "In", pattern, placeholder: "lo que escribes", ...extra });
}

export function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

export const wrapup = (id: string, learned: string[], comesBack: string[]) => ({ id, kind: "wrapup" as const, step: 7 as const, learned, comesBack });

export const tuUsted = (feedback: string) => ({ feedback, tag: "tu-usted" });
export const subjectVerb = (feedback: string) => ({ feedback, tag: "sujeto-verbo" });
export const serEstar = (feedback: string) => ({ feedback, tag: "ser-estar" });
export const irregular = (feedback: string) => ({ feedback, tag: "irregular-forma" });
export const group = (feedback: string) => ({ feedback, tag: "terminacion-grupo" });
export const agree = (feedback: string) => ({ feedback, tag: "concordancia-adj" });

const VERB_FORMS = {
  yo: "trabajo|estudio|camino|como|leo|escribo|voy|hablo|tomo|escucho|cocino|compro|vendo|aprendo|hago|tengo|estoy|soy|vivo|bebo|quiero|puedo|abro|desayuno|llego|regreso|ceno|manejo|duermo|necesito|prefiero|descanso|bailo",
  el: "habla|toma|trabaja|estudia|camina|escucha|cocina|compra|come|bebe|lee|escribe|vive|aprende|vende|abre|desayuna|llega|regresa|cena|maneja|necesita|prefiere|descansa|baila|es|está|esta|tiene|va|quiere|puede|hace|se llama",
  ellos: "hablan|toman|trabajan|estudian|caminan|escuchan|cocinan|compran|comen|beben|leen|escriben|viven|aprenden|venden|abren|desayunan|llegan|regresan|cenan|manejan|necesitan|prefieren|descansan|bailan|son|están|estan|tienen|van|quieren|pueden|hacen|se llaman",
};
/** Present forms of the verbs taught in Unit 10, for patterns: (trabajo|estudio|…). */
export const YO = `(${VERB_FORMS.yo})`;
export const EL = `(${VERB_FORMS.el})`;
export const ELLOS = `(${VERB_FORMS.ellos})`;
/** A dictionary form (infinitive), for patterns after voy a, tengo que, quiero… */
export const INF = `(ir|${W}(ar|er|ir))`;
/** A word in a learner's text: letters, digits (ages, times) or an apostrophe. */
export const T = "[a-záéíóúñü0-9:'-]+";
/** A short text: words, with commas, full stops, ¿? and ¡! between them. */
export const TEXT = `[¡¿]?${T}([,.:;!?]* [¡¿]?${T})*[?!.]*`;
/** At least n words. */
export const words = (n: number) => `(?=(\\S+ ){${n - 1}})`;
/** Accent marks optional in a literal: *también* also matches *tambien*. */
export const ac = (s: string) => s.replace(/á/g, "[aá]").replace(/é/g, "[eé]").replace(/í/g, "[ií]").replace(/ó/g, "[oó]").replace(/ú/g, "[uú]");
export const NUMBER = "(un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\\d+)";

const bare = (text: string) => text.normalize("NFD").replace(/([aeiouAEIOU])\u0301/g, "$1").normalize("NFC");

/**
 * Questions where the accent mark on the question word is the objective
 * (F40, M5): the unmarked forms are wrong, with their own feedback, instead
 * of being accepted with a note.
 */
export function marked(answers: string[]): { answer: string; feedback: string; tag: string }[] {
  const all = [...answers, ...signs(answers).map((a) => a.answer)];
  const out: { answer: string; feedback: string; tag: string }[] = [];
  for (const a of all) {
    const b = bare(a);
    if (b !== a && !all.includes(b) && !out.some((o) => o.answer === b)) {
      out.push({ answer: b, feedback: `When they ask, question words take an accent mark: *${answers[0]}*`, tag: "tilde-interrogativo" });
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Comprehension (Unit 13 on)

/** Accent marks and ñ optional in a plain key: «mexico» also matches «México». Keys use only letters, spaces, |, ( ) and \d. */
export const loose = (key: string) =>
  key.replace(/a/g, "[aá]").replace(/e/g, "[eé]").replace(/i/g, "[ií]").replace(/o/g, "[oó]").replace(/u/g, "[uúü]").replace(/n/g, "[nñ]");

export type ReadExtra = Partial<TypeActivity> & { not?: string };

/**
 * An open question on a text or a transcript (LG, receptive). Learners may
 * answer in English or Spanish, in a word or a short phrase: every key must
 * appear, and `not` (an answer that picks the wrong detail) must not.
 */
export function read(id: string, concept: string, prompt: string, scene: Block, keys: string[], model: string, explanation: string, extra: ReadExtra = {}): TypeActivity {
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
    pattern: `^${keys.map((k) => `(?=.*(${loose(k)}))`).join("")}${not ? `(?!.*(${loose(not)}))` : ""}.{1,160}$`,
    placeholder: "in English or Spanish",
    explanation,
    ...rest,
  };
}

// ---------------------------------------------------------------------------
// Own texts and registers (Unit 14 on)

/** A whole word (or phrase) inside a learner's text. */
export const sp = (x: string) => `(^|[ ¿¡,])${x}([ ,.!?]|$)`;
/** A word at the start of a phrase: the rest of the pattern follows after a space. */
export const pre = (x: string) => `(^|[ ¿¡,])${x}`;
export const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Rejects a text the learner has seen (Tarjeta 05 §11.8: copying a model is not evidence). */
export const notCopy = (...seen: string[]) => `(?!(${seen.map((s) => ac(esc(s.replace(/[.!]+$/, "")))).join("|")})$)`;
export const copied = (answer: string, feedback = "That's the example. *Escribe* yours, about you.") => ({ answer, feedback, tag: "copia-modelo" });

/** Verb forms for tú and for usted in a question. */
export const TU = "(vives|trabajas|eres|estudias|haces|te llamas|tienes|hablas|comes|vas|te dedicas|te gusta|te gustan|quieres|puedes|llegas|desayunas|cenas|sales|regresas|duermes|tomas|lees|caminas|descansas|cocinas|te levantas|terminas|empiezas|juegas|escuchas)";
export const UD = "(vive|trabaja|es|estudia|hace|se llama|tiene|habla|come|va|se dedica|le gusta|le gustan|quiere|puede|usted)";
/** Present forms with yo, wider than Unit 10's list, for learners' own texts. */
export const YO_ANY = `(${YO.slice(1, -1)}|veo|juego|salgo|corro|nado|pinto|viajo|enseño|enseno|uso|visito|limpio|termino|empiezo|me levanto|me acuesto|me baño|platico|ayudo|preparo|toco|canto|miro|paseo|practico|cuido|llevo|sé|conozco|doy|digo|pongo|traigo|vengo|me dedico)`;
/** A short text for the Journal (JO), checked by its target elements. */
export function journal(id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return { ...own(id, concept, prompt, model, pattern, explanation, { placeholder: "…", long: true, ...extra }), activityType: "JO" };
}

/** A question to someone, where tú or usted is the target (P02). */
export const tuQuestion = `^(?=¿)(?=.*${sp(TU)})(?!.*${sp(UD)})${TEXT}$`;
export const udQuestion = `^(?=¿)(?=.*${sp(UD)})(?!.*${sp(TU)})(?!.*${sp("(tú|tu|eres)")})${TEXT}$`;
