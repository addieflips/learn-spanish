// Builders shared by the A2 units (Unit 16 on): whole words that can be
// counted in a learner's paragraph, paragraphs, and dictations that wait for
// reviewed audio. Server-only, like the units that use them.
import type { TypeActivity } from "../types";
import { write } from "./a1";

/** A whole word or phrase in a learner's text, without consuming what follows (so it can be counted). */
export const at = (x: string) => `(^|[ ¿¡,])${x}(?=[ ,.!?]|$)`;
/** At least n separate occurrences. */
export const times = (n: number, x: string) => `(?=(.*?${at(x)}){${n}})`;
/** One sentence in a learner's text. */
export const LINE = "[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]* [¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*";
/** A few sentences (a paragraph). */
export const PARA = "[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]*\\s+[¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*";
/** A time: *a las siete, a la una, a las 6:30*. */
export const TIME = "a las? (\\d{1,2}([:.]\\d\\d)?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)";
/** A day of the week (or tomorrow, the weekend). */
export const DAY = "(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo|mañana|fin de semana)";

/**
 * A dictation: written from an English sentence until a reviewed clip of the
 * Spanish exists; then it is played and recorded as dictation (DI).
 */
export function dictation(id: string, concept: string, english: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, `*Escribe* in Spanish: «${english}»`, answers, explanation, {
    listen: { text: answers[0], prompt: "*Escucha* and *escribe* the sentence.", note: `«${answers[0]}», at a normal pace, as one would say it at home.` },
    placeholder: "en español",
    ...extra,
  });
}
