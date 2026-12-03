// Builders shared by the A2 units (Unit 16 on): whole words that can be
// counted in a learner's paragraph, paragraphs, and dictations that wait for
// reviewed audio. Server-only, like the units that use them.
import type { TypeActivity } from "../types";
import { W, write } from "./a1";

/** A whole word or phrase in a learner's text, without consuming what follows (so it can be counted). */
export const at = (x: string) => `(^|[ ¿¡,])${x}(?=[ ,.;:!?]|$)`;
/** At least n separate occurrences. */
export const times = (n: number, x: string) => `(?=(.*?${at(x)}){${n}})`;
/** One sentence in a learner's text. */
export const LINE = "[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]* [¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*";
/** A few sentences (a paragraph). */
export const PARA = "[¡¿]?[a-záéíóúñü0-9:'$%-]+([,.:;!?]*\\s+[¡¿]?[a-záéíóúñü0-9:'$%-]+)*[?!.]*";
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

// ---------------------------------------------------------------------------
// The past (Course A2.2, Unit 21 on)

/** Past time words: *ayer, anoche, la semana pasada, hace dos días, el sábado…* */
export const PAST_MARKER = `(ayer|anoche|antier|anteayer|la semana pasada|el mes pasado|el a[ñn]o pasado|hace (un rato|rato|${W} ${W})|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)( pasado)?|el fin( de semana)?|(hoy )?en la (mañana|manana|tarde|noche)|en \\d{4})`;
/** The irregular preterites of Unit 22 (and *hubo*). */
export const IRR_PRET =
  "(fui|fuiste|fue|fuimos|fueron|tuve|tuviste|tuvo|tuvimos|tuvieron|estuve|estuviste|estuvo|estuvimos|estuvieron|pude|pudiste|pudo|pudimos|pudieron|puse|pusiste|puso|pusimos|pusieron|supe|supiste|supo|supimos|supieron|quise|quisiste|quiso|quisimos|quisieron|vine|viniste|vino|vinimos|vinieron|hice|hiciste|hizo|hicimos|hicieron|dije|dijiste|dijo|dijimos|dijeron|traje|trajiste|trajo|trajimos|trajeron|di|diste|dio|dimos|dieron|vi|viste|vio|vimos|vieron|hubo)";
/** -ar stems learners may write without the accent mark (*trabaje*): still counted as a past form; the accent is noted elsewhere. */
const AR_STEM = "(trabaj|cen|desayun|llam|bail|camin|regres|cocin|estudi|compr|levant|bañ|ban|limpi|visit|pase|platic|termin|tom|escuch|mir|nad|habl|pas|cant|lav|prepar|ayud|manej|viaj|descans|us)";
const ERIR_STEM = "(com|viv|sal|escrib|abr|aprend|vend|conoc|perd|recib|beb|corr|sub|decid|le|dorm|ped|volv)";
/** One preterite form, regular or irregular, for counting in a learner's text. */
export const PRET = `(${W}(é|ó|aste|iste|astes|istes|aron|ieron|í|ió|imos)|${AR_STEM}e|${ERIR_STEM}(i|io)|${IRR_PRET})`;

const stripAccents = (s: string) => s.normalize("NFD").replace(/\u0301/g, "").normalize("NFC");

/**
 * Where the accent mark counts (M5: dictations and the accent lessons): the
 * form without it is another word (*hablo / habló*), so it is wrong, tagged
 * `preterito-tilde` (or the tag given), never accepted with a note.
 */
export function strictAccents(activity: TypeActivity, feedback: string, tag = "preterito-tilde"): TypeActivity {
  const all = [...activity.answers, ...(activity.accepted ?? []).map((a) => a.answer)];
  const own = new Set(activity.answers);
  const wrong = [...(activity.wrong ?? [])];
  for (const a of all) {
    const b = stripAccents(a);
    if (b !== a && !own.has(b) && !wrong.some((w) => w.answer === b)) wrong.push({ answer: b, feedback, tag });
  }
  return { ...activity, accepted: (activity.accepted ?? []).filter((a) => !wrong.some((w) => w.answer === a.answer)), wrong };
}

// ---------------------------------------------------------------------------
// The imperfect for habits and descriptions (Unit 24 on)

const IMPF_ER_IR_STEM = "(com|viv|ten|hac|quer|sab|pod|beb|le|sal|dorm|escrib|corr|pon|ped|conoc|parec|abr|aprend|ve|sent|prefer|sub)";
/** One imperfect form, for counting in a learner's text (a missing accent mark on a known verb still counts). */
export const IMPF = `(${W}(aba|abas|ábamos|abamos|aban)|${W}(ía|ías|íamos|iamos|ían)|${IMPF_ER_IR_STEM}(ia|ias|ian)|era|eras|éramos|eramos|eran|iba|ibas|íbamos|ibamos|iban|hab[ií]a)`;
/** No mixed-up endings (*jugía, comaba*) and no made-up *seía / iía*. */
export const NO_IMPF_SLIPS = `(?!.*${at("(jug|habl|camin|cocin|trabaj|estudi|visit|nad|bail|cant|mir|escuch|pase|lleg|tom|compr)(ía|ia|ías|ían|íamos)")})(?!.*${at("(com|viv|beb|le|escrib|sal|ten|hac|corr)(aba|abas|aban|ábamos)")})(?!.*${at("(se[ií]a|i[ií]a|ve[ií]amos)")})`;

// ---------------------------------------------------------------------------
// Commands (Unit 28 on)

/** Common tú commands, regular and irregular (one word, no pronoun). */
export const CMD_TU =
  "(riega|abre|cierra|apaga|prende|saca|cambia|compra|lava|limpia|recoge|deja|toma|usa|llama|escribe|come|cuida|barre|revisa|paga|manda|guarda|tira|cocina|juega|duerme|pide|vuelve|piensa|lee|baja|sube|corta|mezcla|pon|ven|haz|di|sal|ten|ve|s[eé]|espera|camina|busca|lleva|trae|calienta|hierve|agrega|echa|sirve|prueba|pela|lic[uú]a|fr[ií]e|cuela|remoja|deja|ayuda|avisa|regresa|cuelga|tiende|dobla|alimenta|checa|marca|contesta)";
/** Common usted commands. */
export const CMD_UD = "(siga|tome|d[eé]|cruce|camine|baje|suba|vaya|llegue|pase|busque|toque|entre|voltee|gire|salga|espere|use|llame|pregunte|est[eé]|venga|ponga|haga|diga)";
/** Common ustedes commands. */
export const CMD_UDS = "(sigan|tomen|den|crucen|caminen|bajen|suban|vayan|lleguen|pasen|busquen|toquen|entren|volteen|giren|salgan|esperen|usen|llamen|pregunten|est[eé]n|vengan|pongan|hagan|digan)";
/** A command with a pronoun attached: *sácalo, siéntese, dale, ponlo, dime*. */
export const ATTACHED = "([a-zñ]*[áéíóú][a-zñ]*(lo|la|los|las|le|les|me|te|se|nos)|(da|pon|haz|di|ten|ve|sal)(lo|la|los|las|le|les|me|te|nos))";
/** Story connectors (G127). */
export const CONNECTOR = "(primero|despu[eé]s|luego|m[aá]s tarde|entonces|al final|cuando|mientras|por [uú]ltimo)";
