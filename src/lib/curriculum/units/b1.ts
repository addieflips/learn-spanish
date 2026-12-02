// Builders shared by the B1 units (Unit 32 on): story markers, the past
// progressive, the accidental se, dialogue with the dash, and a check that a
// summary isn't copied. Server-only, like the units that use them.
import { ac, esc } from "./a1";
import { IMPF, at } from "./a2";

/** A gerund, alone or with a pronoun attached (*bañándome*). */
export const GER = "[a-záéíóúñü]+ndo(me|te|se|nos|lo|la|los|las)?";
/** The past progressive (G128): *estaba cenando, estábamos viendo*. */
export const ESTABA_GER = `(estaba|estabas|est[aá]bamos|estaban) ${GER}`;
/** Story markers (G127, U32.L05). */
export const MARKER =
  "(resulta que|de repente|de pronto|en eso|mientras|al mismo tiempo|por fin|al fin|al final|finalmente|total que|entonces|despu[eé]s|luego|primero|una vez|cuando)";
/** No *de repente* + imperfect at the start of a clause. */
export const NO_SUDDEN_IMPF = `(?!.*(de repente|de pronto),? ${IMPF}( |,|\\.|$))`;
export const ACC_VERB =
  "(olvid[oó]|olvidaron|cay[oó]|cayeron|perdi[oó]|perdieron|rompi[oó]|rompieron|descompuso|descompusieron|acab[oó]|acabaron|quem[oó]|quemaron|fue|fueron|hizo|pas[oó]|ocurri[oó]|ponch[oó]|manch[oó]|olvida|olvidan|cae|caen|pierde|pierden|rompe|descompone|acaba|quema|va|hace)";
/** The accidental se: *se me olvidó, se le cayeron, se nos acabó*. */
export const SE_ACC = `se (me|te|le|nos|les) ${ACC_VERB}`;
export const SINGULAR = "(olvid[oó]|cay[oó]|perdi[oó]|rompi[oó]|descompuso|acab[oó]|quem[oó]|manch[oó]|ponch[oó])";
/** No verb agreeing with the person (*se me olvidé*), no *me olvidó las llaves*, no singular verb before a plural thing. */
export const NO_SE_SLIPS = `(?!.*${at("se (me|te|le|nos|les) (olvid[eé]|olvidamos|ca[ií]|caímos|perd[ií]|romp[ií]|quem[eé])")})(?!.*${at("(?<!se )me olvid[oó] (las|los|la|el|mi|mis|tu|tus)")})(?!.*${at(`se (me|te|le|nos|les) ${SINGULAR} (los|las|mis|tus|sus|nuestros|nuestras|unos|unas|dos|tres)`)})(?!.*${at("(me|te|le|nos|les) se")})`;
/** A line of dialogue: a dash at the start of a line or after a space. */
export const LINE = "[—–-] ?[¡¿]?\\p{L}+";
/** A verb of saying in the preterite, after the narrator's dash. */
export const SAY = "(dijo|dije|dijimos|dijeron|pregunt[oó]|pregunt[eé]|contest[oó]|contest[eé]|grit[oó]|grit[eé]|explic[oó]|explic[eé]|se ri[oó]|me re[ií]|se quej[oó]|me quej[eé]|respondi[oó]|respond[ií])";
/** The narrator's part after a dash: *—le preguntó, —dijo*. */
export const NARRATOR = `[—–-] ?((le|me|te|les|nos|se) )?${SAY}`;

/**
 * A summary in the learner's own words: no run of `n` words copied from the
 * source (U36.L03: «sin copiar más de cinco palabras seguidas»). Punctuation
 * is ignored in the source; accents are optional.
 */
export function noLongCopy(source: string, n = 6): string {
  const words = source
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const runs = new Set<string>();
  for (let i = 0; i + n <= words.length; i++) runs.add(ac(esc(words.slice(i, i + n).join(" "))));
  return `(?!.*(${[...runs].join("|")}))`;
}
