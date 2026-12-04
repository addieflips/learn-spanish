// Builders shared by the C1 units (Unit 65 on): open interpretation questions
// with longer answers, rewrites that must keep the facts and change what is
// asked, and the C1 rubric note. Server-only, like the units that use them.
import type { Block, TypeActivity } from "../types";
import { loose } from "./a1";
import { at } from "./a2";
import { COND, HPART, IMP_SUBJ, IND, PAST_INF, PRON, distinctN } from "./b2";
import { CLITICS, SUBJ } from "./b1";

/** The note for open texts checked with a C1 rubric (CC1-5, curriculum §10.3). */
export const RUBRIC_NOTE_C1 =
  "C1 rubric: the points listed are checked now; overall judgement (relevance, depth, naturalness) is «pendiente de revisión» until the tutor can mark it.";

/** Like a1's loose (accent marks optional), but leaves [character classes] as written. */
export const looseKey = (key: string) => key.split(/(\[[^\]]*\])/).map((part, i) => (i % 2 ? part : loose(part))).join("");

/** A word that starts with this stem, in any form: *observ* → observo, observaron… */
export const stem = (s: string) => `${s}[a-záéíóúñü]*`;

/** Every key must appear (accent marks optional): the facts a rewrite or a summary keeps (CC1-6). */
export const keeps = (...keys: string[]) => keys.map((k) => `(?=.*(${looseKey(k)}))`).join("");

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
    pattern: `^${keys.map((k) => `(?=.*(${looseKey(k)}))`).join("")}${not ? `(?!.*(${looseKey(not)}))` : ""}[\\s\\S]{1,600}$`,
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

// ---------------------------------------------------------------------------
// Unit 67 on: tense agreement in a long text (G91) and reporting verbs

/** Past perfect: *había salido, se habían ido, había sido*. */
export const PLUPERF = `(hab[ií]a|hab[ií]as|hab[ií]amos|hab[ií]an) (${HPART}|ido)`;
/** The future of the past: a conditional or *iba a* + infinitive (*vendría, iba a llegar*). */
export const FUT_PAST = `(${COND}|(iba|ibas|[ií]bamos|iban) a [a-záéíóúñü]+(ar|er|ir)(me|te|se|lo|la|le|nos|los|las|les)?)`;
const SAY_PAST =
  "(dijo|dijeron|dije|pens[eé]|pens[oó]|pensaron|cre[ií]|crey[oó]|creyeron|supuse|supuso|prometi[oó]|promet[ií]|prometieron|asegur[oó]|asegur[eé]|advirti[oó]|advert[ií]|coment[oó]|coment[eé]|contest[oó]|contest[eé]|avis[oó]|avis[eé]|explic[oó]|reconoci[oó]|admiti[oó]|respondi[oó])";
/** Never the future after a reporting verb in the past (*dijo que vendrá*). */
export const NO_SAY_FUTURE = `(?!.*${at(`${SAY_PAST} que ${PRON}${CLITICS}([a-záéíóúñü]*(ar|er|ir|dr|br|rr)(á|án|ás|emos|é)|har[aáeé]n?|dir[aáeé]n?)`)})`;
/** Reporting verbs (U67.L02), each its own pattern for distinctN. */
export const CITE = [
  "coment[oó]|coment[eé]|comentaron",
  "asegur[oó]|asegur[eé]|aseguraron",
  "advirti[oó]|advert[ií]|advirtieron",
  "pregunt[oó]|pregunt[eé]|preguntaron",
  "rog[oó]|rogu[eé]|rogaron",
  "quej[oó]|quej[eé]|quejaron",
  "reconoci[oó]|reconoc[ií]|reconocieron",
  "admiti[oó]|admit[ií]|admitieron",
  "contest[oó]|contest[eé]|contestaron|respondi[oó]|respond[ií]|respondieron",
  "explic[oó]|expliqu[eé]|explicaron",
  "pidi[oó]|ped[ií]|pidieron",
  "prometi[oó]|promet[ií]|prometieron|record[oó]|record[eé]|recordaron|insisti[oó]|insist[ií]|insistieron|avis[oó]|avis[eé]|avisaron",
].map((v) => at(`(${v})`));
// (*Dijo* is not in the list: it doesn't add variety. The last group is one
// choice, so distinctN stays small: C(12, 5) combinations.)

// ---------------------------------------------------------------------------
// Unit 68 on: reformulating and the nominal style (used again in the course checks)

/** Reformulators taught in U68.L01. */
export const REFORM = "(es decir|o sea|en otras palabras|mejor dicho|m[aá]s bien|dicho de otro modo|en pocas palabras|en resumen|total que)";
/** Nouns of the nominal style taught in U68.L02. */
export const NOMINAL =
  "(aumento|reducci[oó]n|cierre|apertura|llegada|falta|crecimiento|mejora|mejoras|deterioro|construcci[oó]n|propuesta|ca[ií]da|disminuci[oó]n|uso|venta|ventas|transformaci[oó]n|recuperaci[oó]n|p[eé]rdida|desaparici[oó]n|creaci[oó]n|instalaci[oó]n|ampliaci[oó]n|peatonalizaci[oó]n|regreso|salida|subida|alza|baja|inauguraci[oó]n|suspensi[oó]n|renovaci[oó]n|remodelaci[oó]n|llegada|aprobaci[oó]n|rechazo|protesta|decisi[oó]n|revisi[oó]n|producci[oó]n|participaci[oó]n|consulta|afluencia|movilidad|iniciativa)";

// ---------------------------------------------------------------------------
// Unit 69 on: cleft sentences and focus (G95, G96)

/**
 * ser + what is highlighted + a relative: *fue Lucía quien, es aquí donde, fue
 * en 2019 cuando*. A bare *que* counts only after a place, time or reason
 * (*fue en Puebla que, es por eso que*), so *es importante que* and *no es que*
 * are not clefts.
 */
const CLEFT_SER = `(^|[ ¿¡,])(fue|fueron|es|son|era|eran|ser[aá]) (?!decir[ ,])([^.;:!?]{1,50}? (quien|quienes|el que|la que|los que|las que|donde|cuando|por lo que)|(en|por|con|desde|hasta|durante|ah[ií]|aqu[ií]|as[ií]|entonces|hoy|ayer|ahora|eso)( [^.;:!?]{0,40}?)? que)(?=[ ,])`;
/** *Lo que* + verb + *es / fue*: *lo que necesitamos es tiempo, lo que más me preocupa es…* */
const CLEFT_LO_QUE = `(^|[ ¿¡,])lo que [^.;:!?]{1,60}? (es|son|fue|fueron|era|ser[aá])(?=[ ,:])`;
/** A cleft or emphatic sentence. */
export const CLEFT = `(${CLEFT_SER}|${CLEFT_LO_QUE})`;

// ---------------------------------------------------------------------------
// Unit 70 on: softening and register (G94, P18)

/** Diminutives that soften (not every word in -ito: *necesito, bonita*). */
export const DIMINUTIVE = "(favorcito|ratito|tantito|poquito|momentito|problemita|cosita|tiempito|rapidito|detallito)";
/** Softeners, one pattern each, for distinctN. */
export const SOFTENERS = [
  "f[ií]jate que",
  "a lo mejor|tal vez|quiz[aá]s?",
  "como que",
  "medio (caro|cara|dif[ií]cil|complicad[oa]|tarde|lej[oa]s|fuerte|alt[oa]|salad[oa]|larg[oa]|apretad[oa]|pesad[oa]|raro|rara|cansad[oa])",
  DIMINUTIVE,
  "no s[eé] si",
  "habr[ií]a que",
  "quer[ií]a (ver si|pedir|preguntar|saber si|comentar)|ven[ií]a a",
  "c[oó]mo ves si",
  "podr[ií]as?|podr[ií]amos|ser[ií]a|quisiera|me gustar[ií]a",
  "(te|le|les) importar[ií]a|(te|le|les) agradecer[ií]a|(te|le|les) agradezco",
  "¿?no tendr[aá]s|¿?no tendr[aá]",
  "por favor|porfa|disculp[ae]|perd[oó]n|una disculpa",
  "si (puedes|puede|se puede|no es mucha molestia)|cuando (puedas|pueda)|si (te|le) parece",
  "creo que|me parece que|siento que",
];
export const SOFT = `(${SOFTENERS.join("|")})`;
/** At least n different softeners. */
export const softN = (n: number) => distinctN(n, SOFTENERS.map((s) => at(`(${s})`)));
/** Five softeners or more in one answer sounds fake (atenuacion-exceso). */
export const NO_EXCESS = `(?!(.*?${at(SOFT)}){5})`;
/** No usted forms (a message to a friend stays tú). */
export const NO_UD = `(?!.*${at("(usted|ustedes|le agradecer[ií]a|podr[ií]a usted|disculpe|perdone|le (agradezco|informo|propongo|escribo|pido)|quedo atent[oa]|su respuesta)")})`;
/** No marked colloquial Mexican words (a formal message). */
export const NO_COLLOQ = `(?!.*${at("(checar|chec[oó]|cheque|chamba|ahorita|porfa|ah[ií] vemos|qu[eé] onda|padr[ií]simo|padre|chido|g[uü]ey|wey|neta|va que va|sale|oye|bye)")})`;

// ---------------------------------------------------------------------------
// Unit 75 on: the argumentative essay (G85, G93) and academic punctuation (F39)

/** Stating the thesis. */
export const THESIS =
  "(este ensayo sostiene que|sostengo que|considero que|creo que|pienso que|mi tesis|defiendo que|estoy convencid[oa] de que|en mi opini[oó]n|desde mi punto de vista|me parece que|estoy a favor|estoy en contra)";
/** Adding an argument. */
export const ADDITION = "(adem[aá]s|asimismo|por otra parte|por otro lado|a esto se suma|del mismo modo|en segundo lugar|en tercer lugar|por [uú]ltimo)";
/** Giving an example. */
export const EXAMPLE = "(por ejemplo|basta pensar en|un ejemplo|como muestra|pensemos en|tal es el caso|as[ií] lo muestra|es el caso de)";
/** Presenting a counterargument without owning it. */
export const OBJECTION =
  "(se podr[ií]a objetar que|se podr[ií]a pensar que|se podr[ií]a decir que|es cierto que|hay quien sostiene que|hay quien (piensa|dice|cree) que|hay quienes (sostienen|piensan|dicen|creen) que|alguien podr[ií]a (decir|pensar|objetar)|se dir[aá] que|quienes se oponen|algunos (piensan|dicen|sostienen|creen) que|podr[ií]a pensarse que|los cr[ií]ticos)";
/** Answering it. */
export const REFUTE = "(sin embargo|no obstante|aun as[ií]|ahora bien|a pesar de ello|con todo|pero)";
/** Opening the conclusion. */
export const CONCLUDE = "(en definitiva|en suma|por todo lo anterior|por todo ello|en conclusi[oó]n|en resumen|para concluir|en s[ií]ntesis|para terminar)";
/** The parts of an essay, each a different marker: five or six distinct ones by construction. */
export const ESSAY_PARTS = `(?=.*${at(THESIS)})(?=.*${at(ADDITION)})(?=.*${at(EXAMPLE)})(?=.*${at(OBJECTION)}.*${at(REFUTE)})(?=.*${at(CONCLUDE)})`;
/** A marker at the start of a sentence (or after a semicolon) followed by its comma. */
const LEADING = "(sin embargo|no obstante|ahora bien|adem[aá]s|asimismo|por otra parte|por ejemplo|es decir|en suma|en definitiva|por todo lo anterior|por lo tanto|aun as[ií])";
/** A leading marker without its comma (*Sin embargo el presupuesto…*): marcador-sin-coma. */
export const NO_MARKER_WITHOUT_COMMA = `(?!(.*[.;:] |^)${LEADING} (?!(de|del|que) )[a-záéíóúñü])`;
/** A note listing what changed between drafts: *cambié, añadí, quité…* */
export const REVISION_VERB = "(cambi[eé]|a[ñn]ad[ií]|agregu[eé]|quit[eé]|elimin[eé]|reescrib[ií]|correg[ií]|mov[ií]|reorganic[eé]|sustitu[ií]|acort[eé]|ampli[eé]|reemplac[eé])";
/** Any long text: essays may use parentheses, dashes or numbers that PARA leaves out. */
export const LONG_TEXT = "[^<>{}]+";
