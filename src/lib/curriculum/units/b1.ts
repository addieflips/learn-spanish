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

// ---------------------------------------------------------------------------
// The present subjunctive (B1.3, Unit 42 on)

/** A short subject, an adverb (*ya, por fin, mañana…*) and the pronouns that can sit between a trigger and its verb (*ojalá que mi familia no se enferme, me alegra que por fin te cases*). */
export const CLITICS = "(((mi|tu|su|el|la|los|las|mis|tus|sus|nuestr[oa]s?|un|una|este|esta|estos|estas|ese|esa|esos|esas) [a-záéíóúñü]+|todo|todos|todas|nadie|alguien|t[uú]|usted|ustedes|[eé]l|ella|ellos|ellas) )?((ya|por fin|tambi[eé]n|siempre|nunca|todav[ií]a|pronto|ma[ñn]ana|hoy|otra vez) )?((no|te|le|les|me|nos|se|lo|la|los|las) )*";
/** The six irregular subjunctives (DISHES) and frequent ones from the yo form. */
export const SUBJ_IRR =
  "(d[eé]|des|demos|den|vaya|vayas|vayamos|vayan|sea|seas|seamos|sean|haya|hayas|hayamos|hayan|est[eé]|est[eé]s|estemos|est[eé]n|sepa|sepas|sepamos|sepan|tenga|tengas|tengamos|tengan|venga|vengas|vengamos|vengan|haga|hagas|hagamos|hagan|salga|salgas|salgamos|salgan|ponga|pongas|pongan|diga|digas|digan|pueda|puedas|podamos|puedan|quiera|quieras|quieran|vuelva|vuelvas|vuelvan|duerma|duermas|durmamos|duerman|pase|pases|pasen|guste|gusten|mejore|mejores|mejoren|divierta|diviertas|diviertan|veamos|vea|veas|vean)";
/** A word that can be a present subjunctive (regular endings or a known irregular). */
export const SUBJ = `(${SUBJ_IRR}|[a-záéíóúñü]+(e|es|emos|en|a|as|amos|an))`;
/** Frequent indicative (and future) forms that must not follow a wish or influence. */
export const IND_SLIP =
  "(voy|estoy|soy|tengo|vengo|hago|salgo|puedo|doy|llego|llamo|pongo|digo|veo|vivo|estudio|trabajo|es|eres|somos|son|est[aá]|est[aá]s|estamos|est[aá]n|va|vas|vamos|van|hay|tiene|tienes|tenemos|tienen|viene|vienes|vienen|llueve|puede|puedes|podemos|pueden|sale|sales|salen|hace|haces|hacen|sabe|sabes|saben|da|das|dan|pasa|pasas|pasan|gusta|gustan|llega|llegas|llegan|llama|llamas|ayuda|ayudas|ayudan|mejora|mejoras|descansa|descansas|trabaja|trabajas|estudia|estudias|duerme|duermes|vuelve|vuelves|dice|dices|pone|pones|quiere|quieres|vemos|ves|ve|[a-záéíóúñü]+(ar|er|ir)(á|ás|án|emos|é))";
/** Influence (G60, part 1): *te recomiendo que, les pido que, me dice que…* (asking). */
export const INFLUENCE =
  "((te|le|les|nos|me) (recomiendo|recomendamos|recomienda|sugiero|sugerimos|aconsejo|aconsejamos|pido|pedimos|pide|piden|ruego) que|(quiero|quiere|queremos|quieren|necesito|necesita|necesitamos|prefiero|prefieres|prefiere) que)";
/** Valuing (G60, part 2): *es importante que, más vale que…* */
export const VALUE = "(es (muy )?(importante|necesario|mejor|buena idea|normal|urgente|preferible) que|m[aá]s vale que|ser[ií]a (bueno|mejor|buena idea) que)";
/** Wish and influence triggers that take the subjunctive when the subject changes. */
export const TRIGGER = `(ojal[aá]( que)?|espero que|esperamos que|deseo que|te deseo que|le deseo que|les deseo que|les deseamos que|${INFLUENCE}|${VALUE}|me alegra que|me da gusto que|me encanta que|me molesta que|me preocupa que)`;
/**
 * A wish or influence with its subjunctive, already bounded (don't wrap it in
 * at()): *ojalá que llueva, espero que estés bien, ¡que te vaya bien!*
 */
export const WISH = `(((^|[ ¿¡,])${TRIGGER} ${CLITICS}${SUBJ})|((^|¡|[.!] |[ ,]y |, )que ${CLITICS}${SUBJ}))(?=[ ,.;:!?]|$)`;
/** At least n wishes. */
export const wishes = (n: number) => `(?=(.*?${WISH}){${n}})`;
/** No indicative or future right after a trigger (*ojalá que llueve, espero que vienes*). */
export const NO_IND_AFTER = `(?!.*${at(`${TRIGGER} ${CLITICS}${IND_SLIP}`)})`;
/** No English «I want you to…» calque (*quiero tú venir*) or same-subject subjunctive (*quiero que yo vaya*). */
export const NO_WANT_CALQUE = `(?!.*${at("(quiero|quieres|quiere|necesito|prefiero|espero) (t[uú]|usted|ustedes|[eé]l|ella) [a-záéíóúñü]+(ar|er|ir)")})(?!.*${at("(quiero|necesito|prefiero|espero) que yo")})`;
/** At least n uses of a given trigger followed by a subjunctive (*te recomiendo que vayas…*). */
export const withSubj = (n: number, trigger: string) => `(?=(.*?(^|[ ¿¡,])${trigger} ${CLITICS}${SUBJ}(?=[ ,.;:!?]|$)){${n}})`;
/** What a feeling verb can be (G61): *me alegra, me da miedo, me pone nervioso…* */
const EMO_VERB =
  "(alegra|molesta|preocupa|encanta|gusta|sorprende|enoja|entristece|duele|da (much[ií]simo |mucho |mucha |un poco de )?(gusto|miedo|tristeza|pena|coraje|l[aá]stima|risa|envidia)|pone (muy )?(triste|nervios[oa]|feliz|de malas))";
/** Emotion triggers whose subjunctive is required (G61): *me alegra que, siento mucho que, estoy feliz de que…* */
export const EMOTION_STRICT = `((me|te|le|nos|les) ${EMO_VERB}( (un poco|mucho|much[ií]simo|bastante))? que|me alegro (mucho )?(de )?que|(estoy|est[aá]|estamos|est[aá]n|me siento) (muy |tan |s[uú]per )?(feliz|felices|content[oa]s?|orgullos[oa]s?|preocupad[oa]s?|triste|tristes|emocionad[oa]s?|nervios[oa]s?) (de )?que|siento (mucho|much[ií]simo) que|lamento (mucho )?que|tengo miedo de que)`;
/**
 * Every emotion trigger, including *¡qué bueno / qué pena que…!*. In Mexico
 * *¡qué bueno que llegaste!* takes the indicative for something that already
 * happened [V], so these count with a subjunctive but are never failed for an
 * indicative.
 */
export const EMOTION = `(${EMOTION_STRICT}|qu[eé] (pena|l[aá]stima|triste|emoci[oó]n|gusto|bueno|padre|raro|bien|orgullo) que)`;
/** No indicative right after a strict emotion trigger (*me alegra que vienes*). */
export const NO_IND_EMO = `(?!.*${at(`${EMOTION_STRICT} ${CLITICS}${IND_SLIP}`)})`;
/** No same-subject subjunctive with a feeling (*me alegra que yo venga* → *me alegra venir*). */
export const NO_EMO_SAME = `(?!.*${at("(me (alegra|molesta|preocupa|encanta|gusta|sorprende|da [a-záéíóúñü]+) que|me alegro (de )?que|estoy [a-záéíóúñü]+ (de )?que) yo")})`;
/** Pronouns that can sit between *no* and a negative command. */
const NEG_PRON = "((te|se|me|le|les|lo|la|los|las|nos) )*";
/** A negative command (G62): *no* + subjunctive, not a frequent indicative (*no hables, no se preocupe, no se lo des*). */
export const NEG_CMD = `no ${NEG_PRON}(?!${IND_SLIP}(?=[ ,.;:!?]|$))${SUBJ}`;
/** At least n negative commands. */
export const negCmds = (n: number) => `(?=(.*?${at(NEG_CMD)}){${n}})`;
/** At least n negative commands for *ustedes* (*no hagan, no dejen*). */
export const negCmdsUds = (n: number) => `(?=(.*?${at(`no ${NEG_PRON}(?!${IND_SLIP}(?=[ ,.;:!?]|$))[a-záéíóúñü]+(en|an)`)}){${n}})`;
/** Two object pronouns together (G63): *se lo doy, te la presto, dáselo, pídanselas*. */
export const DOUBLE = `((me|te|se|nos) (lo|la|los|las) [a-záéíóúñü]+|[a-záéíóúñü]+(me|te|se|nos)(lo|la|los|las))`;
/** At least n double pronouns. */
export const doubles = (n: number) => `(?=(.*?${at(DOUBLE)}){${n}})`;
/** No *le lo* / *les las*: before *lo, la, los, las*, *le* and *les* become *se*. */
export const NO_LE_LO = `(?!.*${at("(le|les) (lo|la|los|las)")})`;
/** No attached double pronoun without its accent mark (*damelo, explicamelo*). */
export const NO_TILDE_MISSING = `(?!.*${at("[a-zñü]+(me|te|se|nos)(lo|la|los|las)")})`;
/** No pronoun attached to a negative command (*no dáselo*). */
export const NO_ATTACHED_NEG = `(?!.*${at("no [a-zñü]*[áéíóú][a-zñü]*(me|te|se|nos)(lo|la|los|las)?")})`;
