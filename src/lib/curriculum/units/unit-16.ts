// Unit 16 — Mi rutina (Course A2.1, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §2, Unidad 16 (U16.L01–L09).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Opens the blocks A1 used without analysis (*me levanto, me baño, ¿Qué me
// pongo?*): the routine as words, what the *me* does (reflexive verbs, G31),
// where it goes with an infinitive, *ponerse / quitarse* with the article,
// how often (frequency, G46) and how (adverbs in -mente, G46). Then a
// nurse's routine to understand, a flatmate scenario with a Journal text,
// and the unit check.
//
// A2.1 language (CA2-3): activity instructions are short Spanish blocks the
// learner has seen since A1 (*Escribe, Completa, Lee y contesta*);
// explanations and feedback stay in plain English with the Spanish forms.
// Listening parts are transcripts read on the page until reviewed audio is
// ready (CA2-11), and speaking is practice (M6).
import { check, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, YO_ANY, build, form, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_16_CONTENT_KEY = "sobremesa-lesson-content-u16";

const CARD = {
  despertar: "basico-verbos-comunes-3-despertar",
  levantarse: "basico-verbos-comunes-1-levantarse",
  banarse: "basico-verbos-comunes-1-banarse",
  lavar: "basico-verbos-comunes-1-lavar",
  secarse: "medio-verbos-de-la-vida-diaria-secarse",
  peinarse: "basico-verbos-comunes-1-peinarse",
  vestirse: "basico-verbos-comunes-1-vestirse",
  rasurarse: "medio-verbos-de-la-vida-diaria-rasurarse",
  afeitarse: "medio-verbos-de-la-vida-diaria-afeitarse",
  ducharse: "medio-verbos-de-la-vida-diaria-ducharse",
  maquillarse: "medio-verbos-de-la-vida-diaria-maquillarse",
  irse: "medio-verbos-de-la-vida-diaria-irse",
  acostarse: "basico-verbos-comunes-1-acostarse",
  dormirse: "medio-verbos-de-la-vida-diaria-dormirse",
  toalla: "basico-la-casa-toalla",
  cepillo: "basico-la-casa-cepillo",
  ponerse: "medio-verbos-de-la-vida-diaria-ponerse",
  quitarse: "medio-verbos-de-la-vida-diaria-quitarse",
  uniforme: "extra-objetos-y-materiales-uniforme",
  tenis: "local-ojo-espana-y-doble-sentido-tenis",
  gorra: "ropa-gorra",
  lentes: "basico-ropa-lentes",
  sudadera: "basico-ropa-sudadera",
  chamarra: "ropa-chamarra",
  sueter: "ropa-sueter",
  zapatos: "ropa-zapatos",
  bufanda: "basico-ropa-bufanda",
  mano: "cuerpo-mano",
  siempre: "tiempo-siempre",
  casiSiempre: "medio-tiempo-y-frecuencia-casi-siempre",
  aVeces: "tiempo-a-veces",
  casiNunca: "medio-tiempo-y-frecuencia-casi-nunca",
  nunca: "basico-tiempo-y-calendario-nunca",
  unaVez: "medio-tiempo-y-frecuencia-una-vez",
  dosVeces: "medio-tiempo-y-frecuencia-dos-veces",
  aTiempo: "medio-tiempo-y-frecuencia-a-tiempo",
  temprano: "tiempo-temprano",
  tarde: "tiempo-tarde",
  normalmente: "medio-adverbios-normalmente",
  rapidamente: "medio-adverbios-rapidamente",
  lentamente: "medio-adverbios-lentamente",
  facilmente: "medio-adverbios-facilmente",
  generalmente: "medio-adverbios-generalmente",
  realmente: "medio-adverbios-realmente",
  claramente: "medio-adverbios-claramente",
  despacio: "medio-adverbios-despacio",
  solamente: "basico-conectores-y-palabras-utiles-solamente",
  tranquilo: "basico-adjetivos-1-tranquilo",
  turno: "medio-trabajo-y-oficina-turno",
  descansar: "basico-verbos-comunes-3-descansar",
  hospital: "ciudad-hospital",
  cansado: "sentimientos-cansado",
  enfermera: "basico-salud-enfermera",
  enSerio: "basico-si-no-y-respuestas-en-serio",
  tanTemprano: "local-cortesia-y-rituales-tan-temprano",
  entreSemana: "frases-mi-dia-me-levanto-temprano-entre-semana",
  panaderia: "basico-lugares-panaderia",
  abuela: "basico-familia-y-personas-abuela",
} as const;

export const UNIT_16_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** A whole word or phrase in a learner's text, without consuming what follows (so it can be counted). */
const at = (x: string) => `(^|[ ¿¡,])${x}(?=[ ,.!?]|$)`;
/** At least n separate occurrences. */
const times = (n: number, x: string) => `(?=(.*?${at(x)}){${n}})`;

/** Regular reflexive verbs of the routine, by stem. */
const REG = "(levant|bañ|lav|sec|pein|rasur|afeit|duch|maquill|arregl|quit)";
/** Present forms of the routine's reflexive verbs, every person (vosotros left out: CA2, «used in Spain»). */
const RV = `(${REG}(o|as|a|amos|an)|despiert(o|as|a|an)|despertamos|vist(o|es|e|en)|vestimos|voy|vas|va|vamos|van|acuest(o|as|a|an)|acostamos|duerm(o|es|e|en)|dormimos|pongo|pon(es|e|emos|en))`;
/** A reflexive verb with its pronoun before it. */
const REFL = `(me|te|se|nos) ${RV}`;
/** The same verbs with yo. */
const REFL_YO = `me (${REG}o|despierto|visto|voy|acuesto|duermo|pongo)`;
/** A pronoun that can't go with that ending (*se levantamos*, *nos levantan*, *me levantamos*). */
const NO_MISMATCH = `(?!.*${at(`se ${W}(amos|emos|imos)`)})(?!.*${at(`nos ${W}(an|en)`)})(?!.*${at(`me ${W}(amos|emos|imos)`)})`;
/** A routine verb with yo but no *me* (*levanto a las seis*). */
const NO_BARE = "(?!.*(^|[ ¿¡,])(?<!me )(levanto|acuesto|baño|peino)(?=[ ,.!?]|$))";
/** A time: *a las siete, a la una, a las 6:30*. */
const TIME = "a las? (\\d{1,2}([:.]\\d\\d)?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)";
/** How often. */
const FREQ = `(siempre|casi siempre|casi nunca|nunca|a veces|muchas veces|normalmente|generalmente|todos los d[ií]as|todas las (mañanas|tardes|noches)|cada ${W}|(una|dos|tres|cuatro|cinco|seis|\\d+) (vez|veces))`;
/** *Nunca* with a second *no* before the verb (*nunca no desayuno*, *no nunca*). */
const NUNCA_OK = `(?!.*${at("nunca no")})(?!.*${at("no nunca")})`;
/** Reflexive with an infinitive: before the first verb or glued to the infinitive. */
const LINKED = "(voy|vas|va|vamos|van|tengo|tienes|tiene|tenemos|tienen|quiero|quieres|quiere|queremos|quieren|puedo|puedes|puede|podemos|pueden)";
const PRONOUN_FIRST = `(me|te|se|nos) ${LINKED} (a |que )?${W}(ar|er|ir)`;
const PRONOUN_GLUED = `${LINKED} (a |que )?${W}(ar|er|ir)(me|te|se|nos)`;
/** The two mistakes: the pronoun in the middle, or twice. */
const PRONOUN_OK = `(?!.*${at(`${LINKED} (me|te|se|nos) (a |que )?${W}`)})(?!.*${at(`(me|te|se|nos) ${LINKED} (a |que )?${W}(ar|er|ir)(me|te|se|nos)`)})`;
/** A sentence in a learner's text, long enough to be a sentence. */
const LINE = "[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]* [¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*";
/** A few sentences (a paragraph): the same, with line breaks allowed between sentences. */
const PARA = "[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]*\\s+[¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*";

const noPronoun = (feedback: string) => ({ feedback, tag: "reflexivo-sin-pronombre" });
const mismatch = (feedback: string) => ({ feedback, tag: "reflexivo-concordancia" });
const middle = (feedback: string) => ({ feedback, tag: "pronombre-en-medio" });
const twice = (feedback: string) => ({ feedback, tag: "pronombre-duplicado" });
const possessive = (feedback: string) => ({ feedback, tag: "posesivo-con-ropa" });
const nuncaNo = (feedback: string) => ({ feedback, tag: "nunca-no-antepuesto" });
const fromMasculine = (feedback: string) => ({ feedback, tag: "mente-desde-masculino" });
const stem = (feedback: string) => ({ feedback, tag: "irregular-forma" });
const enie = (feedback: string) => ({ feedback, tag: "letra-enie" });

/**
 * A dictation: written from an English sentence until a reviewed clip of the
 * Spanish exists; then it is played and recorded as dictation (DI).
 */
function dictation(id: string, concept: string, english: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, `*Escribe* in Spanish: «${english}»`, answers, explanation, {
    listen: { text: answers[0], prompt: "*Escucha* and *escribe* the sentence.", note: `«${answers[0]}», at a normal pace, as one would say it at home.` },
    placeholder: "en español",
    ...extra,
  });
}

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U16.L01

const L01: Lesson = {
  id: "U16.L01",
  slug: "u16-l01",
  title: "Me levanto, me baño",
  profile: "PE",
  minutes: "8–10",
  objective: "Recognise and write twelve actions of the daily routine as whole units with their *me* (*me levanto, me baño, me visto*).",
  version: "1",
  after: ["U15.L12"],
  activities: [
    {
      id: "U16.L01.a01",
      kind: "explain",
      step: 1,
      title: "A morning, action by action",
      concepts: [CARD.despertar, CARD.levantarse, CARD.banarse, CARD.lavar, CARD.secarse, CARD.peinarse, CARD.vestirse, CARD.rasurarse, CARD.maquillarse, CARD.irse, CARD.acostarse, CARD.dormirse, CARD.toalla, CARD.cepillo],
      blocks: [
        { kind: "text", text: "Some daily actions in Spanish come with a small word before the verb: *me levanto* (I get up), *me baño* (I shower). You already know two of them. Today you learn them as words, in the order of a morning. Next lesson you'll see what the *me* does." },
        {
          kind: "examples",
          items: [
            { es: "me despierto", en: "I wake up (I open my eyes)" },
            { es: "me levanto", en: "I get up (out of bed)" },
            { es: "me baño", en: "I shower (in Mexico; *me ducho* is understood and correct too)" },
            { es: "me lavo los dientes", en: "I brush my teeth" },
            { es: "me seco", en: "I dry myself (with *la toalla*)" },
            { es: "me peino", en: "I comb / do my hair" },
            { es: "me rasuro · me maquillo", en: "I shave (in Mexico; *me afeito* elsewhere, also correct) · I put on make-up" },
            { es: "me visto", en: "I get dressed" },
            { es: "me voy", en: "I leave" },
            { es: "me acuesto", en: "I go to bed" },
            { es: "me duermo", en: "I fall asleep" },
          ],
        },
        { kind: "examples", items: [{ es: "Me despierto a las seis, pero me levanto a las seis y diez.", en: "I wake up at six, but I get up at ten past six." }, { es: "Me lavo los dientes después de desayunar.", en: "I brush my teeth after breakfast." }] },
        { kind: "note", text: "*Despierto, visto, acuesto, duermo* change a vowel inside: learn them as they are for now; Unit 17 explains the pattern. *Me lavo los dientes* says *los*, not *mis*: the *me* already says whose teeth." },
      ],
    },
    pick("U16.L01.a02", CARD.despertar, "You open your eyes, but you stay in bed five more minutes. Which one?", ["Me despierto.", "Me levanto."], 0, "*Despertarse* is opening your eyes; *levantarse* is getting out of bed."),
    build("U16.L01.a03", CARD.levantarse, "*Ordena* Lupita's morning.", ["Me despierto", "me levanto", "me baño", "me visto", "me voy"], "Wake up, get up, shower, get dressed, leave."),
    pick("U16.L01.a04", CARD.toalla, "*Me seco.* What do you need?", ["la toalla", "el peine", "el cepillo de dientes"], 0, "You dry yourself with *la toalla*."),
    write("U16.L01.a05", CARD.levantarse, "You get out of bed. *Escribe* it with *yo*.", ["me levanto"], "*Me levanto*: the *me* is part of it.", {
      wrong: [{ answer: "levanto", ...noPronoun("Without *me*, *levanto* means «I lift (something)». Getting up: *me levanto*.") }],
    }),
    write("U16.L01.a06", CARD.banarse, "You're in the shower. *Escribe* it with *yo*, the way most people say it in Mexico.", ["me baño"], "*Me baño*: in Mexico it's the everyday word for showering.", {
      accepted: [{ answer: "me ducho", feedback: "Correct, and understood everywhere. In Mexico people usually say *me baño*.", tag: "variante-regional" }],
      wrong: [
        { answer: "me bano", ...enie("Mind the *ñ*: *me baño*. Without it, it isn't the same word.") },
        { answer: "baño", ...noPronoun("Showering yourself takes *me*: *me baño*. (*Baño* alone is also «bathroom».)") },
      ],
    }),
    write("U16.L01.a07", CARD.lavar, "You brush your teeth. *Escribe* it with *yo*.", ["me lavo los dientes"], "*Me lavo los dientes*: with *los*, because the *me* already says whose.", {
      accepted: [{ answer: "me lavo mis dientes", ...possessive("Understood. Natural Spanish says *los*: *me lavo los dientes*. The *me* already says they're yours.") }],
      wrong: [{ answer: "lavo los dientes", ...noPronoun("Your own teeth: *me lavo los dientes*.") }],
    }),
    write("U16.L01.a08", CARD.peinarse, "You comb your hair. *Escribe* it with *yo*.", ["me peino"], "*Me peino*."),
    write("U16.L01.a09", CARD.vestirse, "You get dressed. *Escribe* it with *yo*.", ["me visto"], "*Me visto*: *vestirse* changes *e* to *i* with *yo*.", {
      wrong: [{ answer: "me vesto", ...stem("*Vestirse* changes inside: *me visto*. Unit 17 shows the pattern.") }],
    }),
    write("U16.L01.a10", CARD.irse, "It's eight o'clock: you leave home. *Escribe* it with *yo*.", ["me voy", "me voy a las ocho", "ya me voy"], "*Me voy* (I'm leaving). Just *voy* needs a place: *voy al trabajo*."),
    write("U16.L01.a11", CARD.acostarse, "It's eleven at night: you go to bed. *Escribe* it with *yo*.", ["me acuesto", "me acuesto a las once"], "*Me acuesto*: *acostarse* changes *o* to *ue* with *yo*.", {
      wrong: [{ answer: "me acosto", ...stem("*Acostarse* changes inside: *me acuesto*.") }],
    }),
    write("U16.L01.a12", CARD.dormirse, "You close your eyes and fall asleep quickly. *Escribe* it with *yo*.", ["me duermo"], "*Me duermo*: falling asleep. *Duermo* alone is «I sleep».", {
      wrong: [{ answer: "me dormo", ...stem("*Dormir* changes inside: *me duermo*.") }],
    }),
    dictation("U16.L01.a13", CARD.banarse, "I shower in the morning.", ["Me baño en la mañana.", "En la mañana me baño"], "*Me baño en la mañana.* In Mexico, *en la mañana* is the usual way to say «in the morning».", {
      accepted: [
        { answer: "Me baño por la mañana", feedback: "Correct, and common in other countries. In Mexico you'll mostly hear *en la mañana*.", tag: "variante-regional" },
        { answer: "Me ducho en la mañana", feedback: "Correct. In Mexico people usually say *me baño*.", tag: "variante-regional" },
      ],
      wrong: [{ answer: "Me bano en la mañana", ...enie("Mind the *ñ*: *me baño*.") }],
    }),
    own(
      "U16.L01.a14",
      CARD.levantarse,
      "Your own morning: *escribe* at least four actions in order, with a time. (*Me despierto a las…*)",
      "Me despierto a las seis y media. Me levanto a las siete, me baño y me visto. Me voy a las ocho.",
      `^${times(4, REFL_YO)}(?=.*${at(TIME)})${NO_BARE}${notCopy("Me despierto a las seis y media. Me levanto a las siete, me baño y me visto. Me voy a las ocho.")}${PARA}$`,
      `What counts: four actions with *me*, and a time (*a las siete*). ${SPEAKING_NOTE}`,
      { long: true, placeholder: "Me despierto a las…", wrong: [{ answer: "Levanto a las siete. Baño. Visto. Voy.", ...noPronoun("These actions take *me*: *me levanto, me baño, me visto, me voy*.") }] },
    ),
    wrapup("U16.L01.a15", ["Twelve routine actions with *me*: *me despierto, me levanto, me baño, me visto, me voy, me acuesto, me duermo*…", "*Me lavo los dientes*: *los*, not *mis*."], ["Next: what the *me* does, and how it changes for *tú, ella, nosotros*."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L02

const HOUSE: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Casa de los Ramírez · las mañanas", "La abuela · se levanta · 5:00", "Papá · se baña · 6:00", "Los niños · se visten · 7:00", "Mamá y yo · nos vamos · 7:30"],
  caption: "The Ramírez family's morning, on the fridge",
};

const L02: Lesson = {
  id: "U16.L02",
  slug: "u16-l02",
  title: "Me, te, se: los verbos reflexivos",
  profile: "GR",
  minutes: "9–11",
  objective: "Conjugate reflexive verbs in the present with the right word for each person: *me levanto, te levantas, se levanta, nos levantamos, se levantan*.",
  version: "1",
  after: ["U16.L01"],
  activities: [
    {
      id: "U16.L02.a01",
      kind: "explain",
      step: 1,
      title: "When you do it to yourself",
      concepts: ["G31", "G119", CARD.temprano, CARD.tarde],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Lavo el carro. · Me lavo.", en: "I wash the car. · I wash (myself)." },
            { es: "Baño al perro. · Me baño.", en: "I bathe the dog. · I shower (myself)." },
            { es: "Despierto a mi hijo. · Me despierto.", en: "I wake my son. · I wake up (myself)." },
          ],
        },
        { kind: "text", text: "When you do the action to yourself, Spanish adds a word that points back to you: *me* (myself), *te* (yourself), *se* (himself, herself, yourself with *usted*), *nos* (ourselves), *se* (themselves, yourselves with *ustedes*). The verb ends like any other verb. You already use one: *me llamo* = «I call myself». These are *reflexive verbs / verbos reflexivos*." },
        {
          kind: "examples",
          items: [
            { es: "yo me levanto", en: "I get up" },
            { es: "tú te levantas", en: "you get up" },
            { es: "él, ella, usted se levanta", en: "he, she gets up / you get up" },
            { es: "nosotros nos levantamos", en: "we get up" },
            { es: "ellos, ellas, ustedes se levantan", en: "they get up / you all get up" },
          ],
        },
        { kind: "note", text: "The little word goes before the verb, as a separate word: *me levanto*, never *levántome*. In the dictionary the verb ends in *-se* (*levantarse*): that *-se* tells you it uses these words. Two verbs change their meaning a little: *ir / irse* (to go / to leave), *dormir / dormirse* (to sleep / to fall asleep). (In Spain, *vosotros os levantáis*; in Mexico, *ustedes se levantan*.)" },
      ],
    },
    check("U16.L02.a02", "G31", "In which one do you wash yourself?", ["Me lavo.", "Lavo el carro."], 0, "*Me lavo*: the *me* says the action comes back to you."),
    pick("U16.L02.a03", "G31", "*Completa*: *Mi hermano ___ levanta a las cinco.*", ["se", "me", "te"], 0, "For him: *se levanta*.", {
      wrong: { 1: mismatch("*Me* is for you. For your brother: *se levanta*."), 2: mismatch("*Te* is for «you». For your brother: *se levanta*.") },
    }),
    pick("U16.L02.a04", "G31", "*Completa*: *Nosotros ___ vamos a las ocho.*", ["nos", "se", "me"], 0, "With *nosotros*: *nos vamos*.", {
      wrong: { 1: mismatch("A very common slip: with *nosotros* it's *nos*: *nos vamos*.") },
    }),
    build("U16.L02.a05", "G31", "*Ordena* the question for a friend.", ["¿A", "qué", "hora", "te", "levantas?"], "*¿A qué hora te levantas?*: *te* before the verb."),
    form("U16.L02.a06", "G31", "bañarse", "to shower", "tú", "te bañas", "*Tú te bañas*: *te* and the *-as* ending.", {
      wrong: [
        { answer: "bañas", ...noPronoun("It needs its word: *te bañas*.") },
        { answer: "se bañas", ...mismatch("With *tú*, *te*: *te bañas*.") },
      ],
    }),
    form("U16.L02.a07", "G31", "levantarse", "to get up", "nosotros", "nos levantamos", "*Nos levantamos*.", {
      wrong: [
        { answer: "se levantamos", ...mismatch("With *nosotros*, *nos*: *nos levantamos*.") },
        { answer: "levantamos", ...noPronoun("It needs its word: *nos levantamos*.") },
      ],
    }),
    form("U16.L02.a08", "G31", "bañarse", "to shower", "mis papás", "se bañan", "*Mis papás se bañan*: *se* and *-an*.", {
      wrong: [{ answer: "se baña", feedback: "Two people: *se bañan*.", tag: "sujeto-verbo" }],
    }),
    form("U16.L02.a09", "G31", "peinarse", "to comb your hair", "usted", "se peina", "With *usted*, the same as *él* or *ella*: *se peina*.", {
      wrong: [{ answer: "te peinas", feedback: "That's *tú*. With *usted*: *se peina*.", tag: "tu-usted" }],
    }),
    write("U16.L02.a10", "G31", "*Escribe una oración*: when does the grandmother get up?", ["La abuela se levanta a las cinco.", "La abuela se levanta a las 5", "Se levanta a las cinco", "Se levanta a las 5"], "*La abuela se levanta a las cinco.*", {
      scene: HOUSE,
      pattern: `^(la abuela )?se levanta a las (5|cinco)( de la mañana)?$`,
      wrong: [
        { answer: "La abuela levanta a las cinco", ...noPronoun("Without *se*, she lifts something. *La abuela se levanta…*") },
        { answer: "La abuela me levanta a las cinco", ...mismatch("*Me levanta* is «she gets me up». For her: *se levanta*.") },
      ],
    }),
    write("U16.L02.a11", "G31", "*Escribe una oración*: when do the children get dressed?", ["Los niños se visten a las siete.", "Los niños se visten a las 7", "Se visten a las siete", "Se visten a las 7"], "*Los niños se visten a las siete.*", {
      scene: HOUSE,
      pattern: `^(los ni[nñ]os )?se visten a las (7|siete)( de la mañana)?$`,
      wrong: [
        { answer: "Los niños se viste a las siete", feedback: "More than one: *se visten*.", tag: "sujeto-verbo" },
        { answer: "Los niños visten a las siete", ...noPronoun("Dressing themselves: *se visten*.") },
      ],
    }),
    own(
      "U16.L02.a12",
      "G31",
      "*¿A qué hora te levantas? ¿Y tu familia?* Answer with your own sentences: one about you, one about someone you live with (or a friend).",
      "Me levanto a las siete, pero mi esposo se levanta a las cinco.",
      `^(?=.*${at(REFL_YO)})(?=.*${at(`(se|nos) ${RV}`)})${NO_MISMATCH}${NO_BARE}${notCopy("Me levanto a las siete, pero mi esposo se levanta a las cinco.")}${PARA}$`,
      "What counts: one verb with *me* for you and one with *se* or *nos* for the others.",
      { long: true, placeholder: "Me levanto a las…", wrong: [{ answer: "Me levanto a las siete y mi hermana me levanta a las seis.", ...mismatch("For your sister: *se levanta*. (*Me levanta* means she gets you up.)") }] },
    ),
    turn(
      "U16.L02.a13",
      "G31",
      "Your friend Vale is coming to stay. *Contesta*: explain the mornings at your place, with at least two people.",
      "Yo me levanto a las seis y me baño primero. Mi hermano se levanta a las siete.",
      `^${times(2, REFL)}${NO_MISMATCH}${NO_BARE}${PARA}$`,
      "What counts: two reflexive verbs with the right *me / se / nos*.",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Vale", es: "Oye, ¿a qué hora se levantan ustedes? ¿Quién se baña primero?", en: "Hey, what time do you all get up? Who showers first?" }] },
        wrong: [{ answer: "Nosotros se levantamos a las seis.", ...mismatch("With *nosotros*: *nos levantamos*.") }],
      },
    ),
    wrapup("U16.L02.a14", ["*Me, te, se, nos, se* + the verb: *me levanto, te levantas, se levanta, nos levantamos, se levantan*.", "The dictionary form ends in *-se*: *levantarse*."], ["Next: *me voy a bañar* or *voy a bañarme*: where the word goes with two verbs."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L03

const L03: Lesson = {
  id: "U16.L03",
  slug: "u16-l03",
  title: "Me voy a bañar / voy a bañarme",
  profile: "GR",
  minutes: "7–9",
  objective: "Use reflexive verbs after *ir a, tener que, querer, poder*, with the pronoun before the first verb or glued to the end of the infinitive.",
  version: "1",
  after: ["U16.L02"],
  activities: [
    {
      id: "U16.L03.a01",
      kind: "explain",
      step: 1,
      title: "Two places, both correct",
      concepts: ["G31", "G14", "G23"],
      blocks: [
        { kind: "text", text: "With two verbs, the *me / te / se* word has two possible places, and both are correct: before the first verb, or glued to the end of the infinitive. It can't go in the middle, and it can't go in both places. It still matches the person." },
        {
          kind: "examples",
          items: [
            { es: "Me voy a bañar. = Voy a bañarme.", en: "I'm going to take a shower." },
            { es: "Mañana me tengo que levantar a las cinco. = Mañana tengo que levantarme a las cinco.", en: "Tomorrow I have to get up at five." },
            { es: "Mis hijos no quieren acostarse.", en: "My kids don't want to go to bed." },
            { es: "¿Te vas a bañar ahorita?", en: "Are you going to shower now?" },
          ],
        },
        { kind: "note", text: "✗ *Voy me a bañar* (in the middle) · ✗ *Me voy a bañarme* (twice). In everyday Mexican speech *me voy a bañar* is perhaps the more common, but both are fine. Glued to the infinitive, no accent mark: *bañarme*." },
      ],
    },
    check("U16.L03.a02", "G31", "Which one is NOT correct?", ["Voy me a bañar.", "Me voy a bañar.", "Voy a bañarme."], 0, "The pronoun can't go in the middle: *me voy a bañar* or *voy a bañarme*."),
    pick("U16.L03.a03", "G31", "*Completa*: *Tienes que ___ temprano.*", ["levantarte", "levantarme", "levantar"], 0, "For *tú*: *levantarte*.", {
      wrong: { 1: mismatch("The pronoun matches the person: *tienes* → *levantarte*."), 2: noPronoun("Getting up still needs its word: *levantarte*.") },
    }),
    build("U16.L03.a04", "G31", "*Ordena*, with the pronoun first.", ["Mañana", "me", "tengo", "que", "levantar", "a las cinco."], "*Mañana me tengo que levantar a las cinco.*"),
    write("U16.L03.a05", "G31", "*Escribe* it the other way: *Me voy a bañar.*", ["Voy a bañarme"], "*Voy a bañarme*: glued to the infinitive.", {
      wrong: [
        { answer: "Voy me a bañar", ...middle("Not in the middle: *voy a bañarme*.") },
        { answer: "Me voy a bañarme", ...twice("Only once: *voy a bañarme*.") },
      ],
    }),
    write("U16.L03.a06", "G31", "*Escribe* it the other way: *Mis hijos no quieren acostarse.*", ["Mis hijos no se quieren acostar"], "*Mis hijos no se quieren acostar*: before the first verb.", {
      wrong: [
        { answer: "Mis hijos no quieren se acostar", ...middle("Not in the middle: *no se quieren acostar*.") },
        { answer: "Mis hijos no se quieren acostarse", ...twice("Only once: *no se quieren acostar*.") },
      ],
    }),
    write("U16.L03.a07", "G31", "*Escribe* it the other way: *¿Te vas a bañar ahorita?*", ["¿Vas a bañarte ahorita?"], "*¿Vas a bañarte ahorita?*", {
      wrong: [{ answer: "¿Vas te a bañar ahorita?", ...middle("Not in the middle: *¿vas a bañarte?*") }],
    }),
    write(
      "U16.L03.a08",
      "G31",
      "Tell your roommate you have to get up early tomorrow.",
      ["Mañana tengo que levantarme temprano.", "Mañana me tengo que levantar temprano", "Tengo que levantarme temprano mañana", "Me tengo que levantar temprano mañana"],
      "*Tengo que levantarme temprano* or *me tengo que levantar temprano*.",
      {
        pattern: `^(mañana )?(tengo que levantarme|me tengo que levantar) temprano( mañana)?$`,
        wrong: [
          { answer: "Mañana tengo que levantar temprano", ...noPronoun("Getting up needs its word: *tengo que levantarme*.") },
          { answer: "Mañana tengo que levantarte temprano", ...mismatch("About you: *levantarme*. (*Levantarte* is «get you up».)") },
        ],
      },
    ),
    write("U16.L03.a09", "G31", "Ask a friend (*tú*) if they're going to shower now.", ["¿Te vas a bañar ahorita?", "¿Vas a bañarte ahorita?", "¿Te vas a bañar ahora?", "¿Vas a bañarte ahora?", "¿Te vas a bañar?", "¿Vas a bañarte?"], "*¿Te vas a bañar ahorita?* / *¿Vas a bañarte ahorita?*", {
      wrong: [
        { answer: "¿Vas a bañar ahorita?", ...noPronoun("Showering yourself: *¿vas a bañarte?*") },
        { answer: "¿Vas a bañarme ahorita?", ...mismatch("For *tú*: *bañarte*. (*Bañarme* would be «shower me».)") },
      ],
    }),
    own(
      "U16.L03.a10",
      "G31",
      "Your plan for tomorrow morning: two or three sentences with *voy a, tengo que, quiero* or *puedo* and a reflexive verb.",
      "Mañana me tengo que levantar a las seis. Voy a bañarme rápido y me voy a ir a las siete.",
      `^${times(2, `(${PRONOUN_FIRST}|${PRONOUN_GLUED})`)}${PRONOUN_OK}${notCopy("Mañana me tengo que levantar a las seis. Voy a bañarme rápido y me voy a ir a las siete.")}${PARA}$`,
      "What counts: two verb pairs with the pronoun in one of its two places.",
      { long: true, placeholder: "Mañana…", wrong: [{ answer: "Mañana voy me a levantar a las seis y tengo que bañar.", ...middle("*Me voy a levantar* or *voy a levantarme*; and *tengo que bañarme*.") }] },
    ),
    turn(
      "U16.L03.a11",
      "G31",
      "Your group leaves for Oaxaca at 6 tomorrow. *Contesta* Diego's message.",
      "Nos tenemos que levantar a las cinco. Yo me voy a bañar primero y tú puedes bañarte después.",
      `^(?=.*${at(`(${PRONOUN_FIRST}|${PRONOUN_GLUED})`)})${PRONOUN_OK}${PARA}$`,
      "What counts: a reflexive verb after *tener que, ir a, poder*… with the pronoun in a correct place.",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Diego", es: "Mañana salimos a Oaxaca a las seis. ¿A qué hora nos tenemos que levantar? ¿Quién se baña primero?" }] },
        wrong: [{ answer: "Tenemos que levantar a las cinco.", ...noPronoun("Getting up yourselves: *tenemos que levantarnos* or *nos tenemos que levantar*.") }],
      },
    ),
    wrapup("U16.L03.a12", ["*Me voy a bañar = voy a bañarme*: before the first verb or glued to the infinitive.", "Never in the middle, never twice; it matches the person (*tienes que levantarte*)."], ["Next: *me pongo la chamarra*: clothes and the weather."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L04

const MORNING_KIDS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mamá", es: "Hoy hace mucho frío. Sofi ya se pone el suéter rojo." },
    { who: "Mamá", es: "Toño se pone la chamarra, pero no quiere ponerse la gorra." },
    { who: "Mamá", es: "Y yo me pongo los tenis, porque vamos caminando a la escuela." },
  ],
};

const L04: Lesson = {
  id: "U16.L04",
  slug: "u16-l04",
  title: "Me pongo la chamarra",
  profile: "PE",
  minutes: "8–10",
  objective: "Say what you put on and take off for the weather or the occasion with *ponerse* and *quitarse*, and use *la*, not *mi*, with clothes and the body.",
  version: "1",
  after: ["U16.L03"],
  activities: [
    {
      id: "U16.L04.a01",
      kind: "explain",
      step: 1,
      title: "Ponerse, quitarse",
      concepts: ["G31", CARD.ponerse, CARD.quitarse, CARD.chamarra, CARD.sueter, CARD.uniforme, CARD.tenis, CARD.gorra, CARD.lentes, CARD.sudadera, CARD.zapatos, CARD.bufanda],
      blocks: [
        { kind: "text", text: "*Ponerse* is to put on (clothes), *quitarse* to take off. With clothes and body parts, Spanish uses *the*, not *my*: the *me* already says whose it is." },
        {
          kind: "examples",
          items: [
            { es: "Hace frío: me pongo un suéter.", en: "It's cold: I put on a sweater." },
            { es: "Cuando llego a casa, me quito los zapatos.", en: "When I get home, I take off my shoes." },
            { es: "¿Te pones corbata para el trabajo?", en: "Do you wear a tie for work?" },
            { es: "Mi hija se pone el uniforme a las siete.", en: "My daughter puts on her uniform at seven." },
            { es: "Me lavo las manos.", en: "I wash my hands." },
          ],
        },
        { kind: "note", text: "*Me pongo* is irregular with *yo* (Unit 17 shows more like it); the rest are regular: *te pones, se pone, nos ponemos, se ponen*. In Mexico: *la chamarra* (jacket), *los tenis* (sneakers), *la sudadera* (hoodie), *los lentes* (glasses). *Vestirse* takes no garment: *me visto*, but *me pongo la camisa*." },
      ],
    },
    pick("U16.L04.a02", "G31", "*Hace frío.* What do you do?", ["Me pongo la chamarra.", "Me quito la chamarra.", "Me visto la chamarra."], 0, "Cold: *me pongo la chamarra*.", {
      wrong: { 2: { feedback: "*Vestirse* takes no garment: *me visto*. With a garment: *me pongo…*", tag: "vestirse-prenda" } },
    }),
    pick("U16.L04.a03", CARD.quitarse, "*Completa*: *Llego a casa y ___ los zapatos.*", ["me quito", "me pongo", "quito"], 0, "Arriving home: *me quito los zapatos*.", {
      wrong: { 2: noPronoun("Your own shoes: *me quito*.") },
    }),
    read("U16.L04.a04", CARD.ponerse, "*Lee y contesta*: what does Toño put on?", MORNING_KIDS, ["(jacket|chamarra|chaqueta|coat)"], "His jacket.", "*Toño se pone la chamarra.*", { not: "gorra|cap|hat" }),
    read("U16.L04.a05", CARD.ponerse, "*Lee y contesta*: what doesn't Toño want to put on?", MORNING_KIDS, ["(cap|hat|gorra)"], "The cap.", "*No quiere ponerse la gorra.*"),
    read("U16.L04.a06", CARD.tenis, "*Lee y contesta*: why does Mom put on sneakers?", MORNING_KIDS, ["(walk|caminando|camina|foot|pie)"], "They're walking to school.", "*Porque vamos caminando a la escuela.*"),
    write("U16.L04.a07", "G31", "*Completa*: *Hace calor. Mi papá ___ el suéter.*", ["se quita"], "Hot: *se quita el suéter*.", {
      wrong: [
        { answer: "quita", ...noPronoun("His own sweater: *se quita*.") },
        { answer: "se pone", feedback: "It's hot: he takes it off, *se quita*." },
      ],
    }),
    form("U16.L04.a08", "G31", "ponerse", "to put on", "yo", "me pongo", "*Me pongo*: with *yo*, *ponerse* adds a *g*.", {
      wrong: [{ answer: "me pono", ...stem("With *yo*: *me pongo*.") }],
    }),
    write("U16.L04.a09", "G31", "*Escribe* in Spanish: «I put on my jacket.»", ["Me pongo la chamarra"], "*Me pongo la chamarra*: *la*, because *me* already says whose.", {
      accepted: [
        { answer: "Me pongo mi chamarra", ...possessive("Understood. Natural Spanish says *la*: *me pongo la chamarra*.") },
        { answer: "Me pongo la chaqueta", feedback: "Correct. In Mexico a jacket is usually *la chamarra*.", tag: "variante-regional" },
      ],
      wrong: [{ answer: "Me pongo en la chamarra", feedback: "No *en*: *me pongo la chamarra*.", tag: "preposicion-sobra" }],
    }),
    write("U16.L04.a10", "G31", "*Escribe* in Spanish: «I wash my hands.»", ["Me lavo las manos"], "*Me lavo las manos*.", {
      accepted: [{ answer: "Me lavo mis manos", ...possessive("Understood. Natural Spanish says *las*: *me lavo las manos*.") }],
      wrong: [{ answer: "Lavo mis manos", ...noPronoun("Your own hands: *me lavo las manos*.") }],
    }),
    own(
      "U16.L04.a11",
      "G31",
      "A wedding, a rainy day or the gym: *escribe una oración* about what you put on for one of them.",
      "Para el gimnasio me pongo unos tenis y una playera.",
      `^(?=.*${at(`(me pongo|me voy a poner|voy a ponerme|me quito) (un|una|unos|unas|el|la|los|las|mi|mis) ${W}`)})${notCopy("Para el gimnasio me pongo unos tenis y una playera.")}${LINE}$`,
      "What counts: *me pongo* + a garment. (*La / el* sounds most natural with your own clothes.)",
      { wrong: [{ answer: "Para la boda pono un vestido.", ...stem("With *yo*: *me pongo un vestido*.") }] },
    ),
    dictation("U16.L04.a12", CARD.quitarse, "When I get home, I take off my shoes.", ["Cuando llego a casa, me quito los zapatos.", "Cuando llego a casa me quito los zapatos", "Me quito los zapatos cuando llego a casa"], "*Cuando llego a casa, me quito los zapatos.*", {
      accepted: [{ answer: "Cuando llego a casa, me quito mis zapatos", ...possessive("Understood. Natural Spanish says *los*: *me quito los zapatos*.") }],
    }),
    turn(
      "U16.L04.a13",
      CARD.ponerse,
      "Mariana asks what to wear in Toluca in December. *Contesta* with the weather and two things to wear.",
      "Hace mucho frío en la mañana. Ponte una chamarra y una bufanda.",
      `^(?=.*(fr[ií]o|llueve|calor))(?=.*${at("(ponte|te pones|ponerte|te tienes que poner|tienes que ponerte|te puedes poner|puedes ponerte|lleva|llevar|me pongo)")})${PARA}$`,
      "What counts: the weather (*hace frío*) and *ponerse* with a garment. (*Ponte* is a command: Unit 28 teaches it; *tienes que ponerte* works now.)",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Mariana", es: "Voy a Toluca en diciembre. ¿Qué me pongo?" }] },
        wrong: [{ answer: "Hace frío.", feedback: "And what should she wear? *Tienes que ponerte una chamarra…*", tag: "respuesta-incompleta" }],
      },
    ),
    wrapup("U16.L04.a14", ["*Ponerse / quitarse*: *me pongo, te pones, se pone*.", "*Me pongo la chamarra, me lavo las manos*: *la / las*, not *mi / mis*."], ["Next: *siempre, a veces, nunca*: how often."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L05

const SURVEY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Encuestadora", es: "¿Con qué frecuencia hace ejercicio?" },
    { who: "Don Rafa", es: "Casi nunca. Bueno, camino al mercado todos los días." },
    { who: "Karla", es: "Voy al gimnasio tres veces a la semana, en la mañana." },
    { who: "Memo", es: "Juego futbol una vez a la semana, los domingos." },
  ],
};

const L05: Lesson = {
  id: "U16.L05",
  slug: "u16-l05",
  title: "Siempre, a veces, nunca",
  profile: "GR",
  minutes: "7–9",
  objective: "Say how often you do something, with the frequency word in its place and *nunca* built correctly.",
  version: "1",
  after: ["U16.L04"],
  activities: [
    {
      id: "U16.L05.a01",
      kind: "explain",
      step: 1,
      title: "From 100 % to 0 %",
      concepts: ["G46", "G17", CARD.siempre, CARD.casiSiempre, CARD.normalmente, CARD.aVeces, CARD.casiNunca, CARD.nunca, CARD.unaVez, CARD.dosVeces],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "siempre", en: "always (100 %)" },
            { es: "casi siempre · normalmente", en: "almost always · usually" },
            { es: "muchas veces", en: "often" },
            { es: "a veces", en: "sometimes" },
            { es: "casi nunca", en: "hardly ever" },
            { es: "nunca", en: "never (0 %)" },
            { es: "una vez a la semana · dos veces al mes · cada domingo", en: "once a week · twice a month · every Sunday" },
          ],
        },
        { kind: "text", text: "Most of these can go at the start or after the verb: *A veces cocino / Cocino a veces.* *Nunca* has two patterns: before the verb alone (*Nunca desayuno*), or after the verb with *no* in front (*No desayuno nunca*). Both are correct. That second one is a «double negative», and in Spanish it's normal." },
        { kind: "note", text: "✗ *Nunca no desayuno* (two negatives before the verb). «Two times» is *dos veces*, never *dos tiempos*. *Dos veces por semana* is also correct. In Mexico *en la semana* often means «on weekdays»." },
      ],
    },
    build("U16.L05.a02", "G46", "*Ordena*, from always to never.", ["siempre", "casi siempre", "a veces", "casi nunca", "nunca"], "*Siempre → casi siempre → a veces → casi nunca → nunca*."),
    pick("U16.L05.a03", "G46", "Which one is correct?", ["Nunca desayuno.", "Nunca no desayuno.", "No nunca desayuno."], 0, "*Nunca desayuno* or *No desayuno nunca*.", {
      wrong: { 1: nuncaNo("Two negatives before the verb don't work: *Nunca desayuno* or *No desayuno nunca*."), 2: nuncaNo("*No desayuno nunca* or *Nunca desayuno*.") },
    }),
    read("U16.L05.a04", "G46", "*Lee y contesta*: how often does Karla go to the gym?", SURVEY, ["(3|three|tres)"], "Three times a week.", "*Tres veces a la semana.*"),
    read("U16.L05.a05", "G46", "*Lee y contesta*: how often does Memo play football?", SURVEY, ["(once|one time|1|una vez|sunday|domingo)"], "Once a week, on Sundays.", "*Una vez a la semana, los domingos.*"),
    read("U16.L05.a06", "G46", "*Lee y contesta*: Don Rafa says *casi nunca*. Does he get any exercise at all? How?", SURVEY, ["(walk|camina|market|mercado)"], "Yes: he walks to the market every day.", "*Camino al mercado todos los días*: he moves more than he thinks."),
    write("U16.L05.a07", "G46", "*Escribe* in Spanish: «I never have breakfast.»", ["Nunca desayuno", "No desayuno nunca"], "*Nunca desayuno* or *No desayuno nunca*: both are correct.", {
      wrong: [
        { answer: "Nunca no desayuno", ...nuncaNo("One negative before the verb: *Nunca desayuno*, or *No desayuno nunca*.") },
        { answer: "No nunca desayuno", ...nuncaNo("*No desayuno nunca* or *Nunca desayuno*.") },
      ],
    }),
    write("U16.L05.a08", CARD.dosVeces, "*Escribe* in Spanish: «I go to the gym twice a week.»", ["Voy al gimnasio dos veces a la semana", "Voy al gimnasio dos veces por semana", "Dos veces a la semana voy al gimnasio"], "*Dos veces a la semana* (or *por semana*).", {
      wrong: [{ answer: "Voy al gimnasio dos tiempos a la semana", feedback: "«Times» (how often) is *veces*: *dos veces a la semana*.", tag: "calco-veces" }],
    }),
    write("U16.L05.a09", CARD.aVeces, "*Escribe* in Spanish: «Sometimes I cook on Sundays.»", ["A veces cocino los domingos", "Cocino a veces los domingos", "Los domingos a veces cocino", "A veces los domingos cocino"], "*A veces cocino los domingos*: *a veces* can go first or after the verb."),
    own(
      "U16.L05.a10",
      "G46",
      "Something you never do: *escribe una oración* with *nunca*, in either pattern.",
      "Nunca veo la tele en la mañana.",
      `^(?=.*${at("nunca")})${NUNCA_OK}${notCopy("Nunca veo la tele en la mañana.", "Nunca desayuno.")}${LINE}$`,
      "*Nunca* + verb, or *no* + verb + *nunca*.",
      { wrong: [{ answer: "Nunca no tomo café.", ...nuncaNo("One negative before the verb: *Nunca tomo café* or *No tomo café nunca*.") }] },
    ),
    own(
      "U16.L05.a11",
      "G46",
      "Two true sentences about your habits, with two different expressions (*siempre, a veces, casi nunca, dos veces a la semana*…).",
      "Siempre me levanto temprano. Voy al mercado una vez a la semana.",
      `^${times(2, FREQ)}${NUNCA_OK}${notCopy("Siempre me levanto temprano. Voy al mercado una vez a la semana.")}${PARA}$`,
      "What counts: two frequency expressions in sentences of your own.",
      { long: true, placeholder: "Siempre…" },
    ),
    turn(
      "U16.L05.a12",
      "G46",
      "Your company sends a wellbeing survey. *Contesta* with full sentences.",
      "Hago ejercicio dos veces a la semana. Casi nunca duermo ocho horas.",
      `^(?=.*${at(FREQ)})(?=.*${at(`(${YO_ANY.slice(1, -1)}|hago|duermo|camino|${REFL_YO})`)})${NUNCA_OK}${PARA}$`,
      "What counts: how often, in a sentence with your verb (*hago, duermo, camino…*).",
      {
        long: true,
        scene: { kind: "sign", style: "clinic", lines: ["Encuesta de bienestar", "¿Con qué frecuencia hace ejercicio?", "¿Con qué frecuencia duerme ocho horas?"], caption: "A wellbeing survey from your company" },
        wrong: [{ answer: "A veces.", feedback: "A full sentence, please: *A veces hago ejercicio…*", tag: "respuesta-incompleta" }],
      },
    ),
    wrapup("U16.L05.a13", ["*Siempre, casi siempre, a veces, casi nunca, nunca; una vez / dos veces a la semana*.", "*Nunca desayuno = No desayuno nunca*; never *nunca no*."], ["Next: *rápidamente, tranquilamente*: how you do things."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L06

const adverb = (id: string, adjective: string, english: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G46", `*${adjective}* (${english}) → *escribe* the adverb in *-mente*.`, [answer], explanation, { placeholder: "…mente", ...extra });

const L06: Lesson = {
  id: "U16.L06",
  slug: "u16-l06",
  title: "Rápidamente, tranquilamente",
  profile: "GR",
  minutes: "6–8",
  objective: "Form adverbs in *-mente* from the feminine of the adjective and use them to say how you do something.",
  version: "1",
  after: ["U16.L05"],
  activities: [
    {
      id: "U16.L06.a01",
      kind: "explain",
      step: 1,
      title: "Feminine + -mente",
      concepts: ["G46", CARD.rapidamente, CARD.lentamente, CARD.facilmente, CARD.generalmente, CARD.realmente, CARD.solamente, CARD.despacio, CARD.aTiempo, CARD.tranquilo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "rápida → rápidamente", en: "quickly" },
            { es: "tranquila → tranquilamente", en: "calmly" },
            { es: "fácil → fácilmente", en: "easily" },
            { es: "general → generalmente", en: "generally" },
          ],
        },
        { kind: "text", text: "To say *how* you do something, take the feminine form of the adjective and add *-mente* (like English *-ly*). Adjectives that don't change keep their form: *fácil → fácilmente*. If the adjective has an accent mark, the adverb keeps it: *rápido → rápidamente*." },
        { kind: "examples", items: [{ es: "Desayuno tranquilamente los domingos.", en: "I have breakfast calmly on Sundays." }, { es: "Normalmente llego a tiempo.", en: "I usually arrive on time." }, { es: "Mi papá maneja muy despacio.", en: "My dad drives very slowly." }] },
        { kind: "note", text: "Many frequent adverbs have no *-mente*: *bien, mal, despacio*, and *rápido* (in Mexico *habla muy rápido* is what you'll hear). *Bueno* → *bien*, never *buenamente* for «well»." },
      ],
    },
    pick("U16.L06.a02", "G46", "*rápido* → ?", ["rápidamente", "rápidomente", "rapidomente"], 0, "From the feminine: *rápida → rápidamente*.", {
      wrong: { 1: fromMasculine("Start from the feminine: *rápida → rápidamente*."), 2: fromMasculine("Start from the feminine, and keep the accent: *rápidamente*.") },
    }),
    adverb("U16.L06.a03", "tranquilo", "calm", "tranquilamente", "*Tranquila → tranquilamente*.", { wrong: [{ answer: "tranquilomente", ...fromMasculine("Start from the feminine: *tranquilamente*.") }] }),
    adverb("U16.L06.a04", "fácil", "easy", "fácilmente", "*Fácil* doesn't change: *fácilmente*, with its accent."),
    adverb("U16.L06.a05", "lento", "slow", "lentamente", "*Lenta → lentamente*.", { wrong: [{ answer: "lentomente", ...fromMasculine("Start from the feminine: *lentamente*.") }] }),
    adverb("U16.L06.a06", "claro", "clear", "claramente", "*Clara → claramente*.", { wrong: [{ answer: "claromente", ...fromMasculine("Start from the feminine: *claramente*.") }] }),
    adverb("U16.L06.a07", "real", "real", "realmente", "*Real* doesn't change: *realmente* (really)."),
    pick("U16.L06.a08", "G46", "*Habla ___ inglés.* (She speaks English well.)", ["bien", "buenamente", "buenomente"], 0, "«Well» is *bien*.", {
      wrong: { 1: { feedback: "«Well» is *bien*. (*Buenamente* exists, but doesn't mean «well».)", tag: "bien-bueno" }, 2: fromMasculine("«Well» is *bien*.") },
    }),
    own(
      "U16.L06.a09",
      "G46",
      "Someone in your office or family: *escribe una oración* about how they do something.",
      "Mi jefa habla tranquilamente.",
      `^${words(3)}(?=.*${at(`(${W}mente|despacio|r[aá]pido|bien|mal)`)})(?!.*${at(`${W}omente`)})${notCopy("Mi jefa habla tranquilamente.")}${LINE}$`,
      "What counts: an adverb (*-mente*, *despacio, rápido, bien*) with a verb.",
      { wrong: [{ answer: "Mi hermano maneja rápidomente.", ...fromMasculine("From the feminine: *rápidamente* (or just *rápido*).") }] },
    ),
    own(
      "U16.L06.a10",
      "G46",
      "The calmest and the most rushed person you know: *escribe* three sentences about how they do things.",
      "Mi abuela hace todo tranquilamente. Come despacio y camina lentamente. Mi hermano siempre come rápido y llega tarde.",
      `^${words(12)}${times(2, `(${W}mente|despacio|r[aá]pido)`)}(?!.*${at(`${W}omente`)})${notCopy("Mi abuela hace todo tranquilamente. Come despacio y camina lentamente. Mi hermano siempre come rápido y llega tarde.")}${PARA}$`,
      "What counts: two adverbs of how (*-mente, despacio, rápido*) in three sentences.",
      { long: true, placeholder: "Mi… hace todo…" },
    ),
    wrapup("U16.L06.a11", ["Feminine + *-mente*: *rápidamente, tranquilamente, fácilmente*.", "*Bien, mal, despacio, rápido* have no *-mente*."], ["Next: a nurse's routine, to understand from start to end."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L07

const ROCIO: Block = {
  kind: "dialogue",
  lines: [
    { who: "Rocío", es: "Soy enfermera y trabajo de noche en un hospital de Puebla. Me levanto a las cuatro de la tarde, me baño y como con mis hijos." },
    { who: "Rocío", es: "Me voy a las seis y media, tomo el camión y entro a trabajar a las siete." },
    { who: "Rocío", es: "En la mañana regreso a casa, desayuno con mi esposo y me duermo a las nueve." },
    { who: "Rocío", es: "Los fines de semana descanso: casi siempre voy al mercado y a veces visito a mi mamá." },
    { who: "Compañero", es: "Oye, Rocío, ¿y cuándo duermes?" },
  ],
};

const L07: Lesson = {
  id: "U16.L07",
  slug: "u16-l07",
  title: "La rutina de una enfermera",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand the main idea and the details of someone else's routine at a natural pace, and answer one simple inference question.",
  version: "1",
  after: ["U16.L06"],
  activities: [
    {
      id: "U16.L07.a01",
      kind: "explain",
      step: 1,
      title: "Before you read: a night shift",
      concepts: [CARD.enfermera, CARD.turno, CARD.hospital, CARD.descansar, CARD.cansado],
      blocks: [
        { kind: "text", text: "Rocío is a nurse. Before you read, think about what a nurse's day looks like. Read once for the big picture: when does she work? Then again for times and details." },
        {
          kind: "examples",
          items: [
            { es: "el turno · de noche", en: "the shift · at night" },
            { es: "entrar a trabajar", en: "to start work (Mexico: *entro a trabajar a las siete*)" },
            { es: "descansar · cansado, cansada", en: "to rest · tired" },
            { es: "el camión", en: "the bus (Mexico)" },
          ],
        },
        { kind: "note", text: "This will be a recording of Rocío's voice. Until the reviewed audio is ready, you read what she says." },
      ],
    },
    { ...build("U16.L07.a02", "G31", "*Lee* and *ordena* Rocío's day.", ["Se levanta a las cuatro", "Come con sus hijos", "Entra a trabajar a las siete", "Desayuna con su esposo", "Se duerme a las nueve"], "Afternoon, evening, night shift, morning, sleep."), scene: ROCIO },
    read("U16.L07.a03", CARD.turno, "*Lee y contesta*: which shift does Rocío work?", ROCIO, ["(night|noche|nocturn)"], "The night shift.", "*Trabajo de noche.*", { not: "day shift|de día|morning shift" }),
    read("U16.L07.a04", "G31", "*Lee y contesta*: what time does she get up: in the morning or in the afternoon?", ROCIO, ["(4|four|cuatro)", "(afternoon|tarde|pm|p m)"], "At four in the afternoon.", "*Me levanto a las cuatro de la tarde.*", { not: "in the morning|de la mañana|4 am|4am" }),
    read("U16.L07.a05", "G31", "*Lee y contesta*: name one thing she does before she goes to work.", ROCIO, ["(shower|bath|bañ|ban|eat|eats|come|lunch|meal|food|kids|hijos|children|bus|camion|camión)"], "She showers and eats with her kids.", "*Me baño y como con mis hijos.*"),
    read("U16.L07.a06", "G46", "*Lee y contesta*: what does she almost always do at weekends?", ROCIO, ["(market|mercado)"], "She goes to the market.", "*Casi siempre voy al mercado.*", { not: "mom|mamá|mama|mother" }),
    read(
      "U16.L07.a07",
      "G31",
      "*Lee y contesta*: why do you think her colleague asks *¿Y cuándo duermes?*",
      ROCIO,
      ["(night|noche|work|trabaj|tired|cansad|sleep|duerm|day|dia|morning|mañana|little|poco|busy|never|nunca|9|nine|nueve)"],
      "Because she works all night and only goes to sleep at nine in the morning.",
      "She works at night and sleeps from nine in the morning: it sounds like she hardly sleeps.",
    ),
    dictation("U16.L07.a08", "G31", "She gets up at four in the afternoon.", ["Se levanta a las cuatro de la tarde.", "Se levanta a las 4 de la tarde", "Ella se levanta a las cuatro de la tarde"], "*Se levanta a las cuatro de la tarde.*", {
      wrong: [{ answer: "Levanta a las cuatro de la tarde", ...noPronoun("Getting up: *se levanta*.") }],
    }),
    own(
      "U16.L07.a09",
      "G31",
      "Two differences between Rocío's routine and yours: *escribe* two sentences (*Rocío se levanta a las cuatro, pero yo me levanto…*).",
      "Rocío se levanta a las cuatro de la tarde, pero yo me levanto a las siete de la mañana. Ella trabaja de noche y yo trabajo de día.",
      `^(?=.*${at(REFL_YO)}|.*${at(YO_ANY)})(?=.*(roc[ií]o|${at("ella")}))${NO_BARE}${notCopy("Rocío se levanta a las cuatro de la tarde, pero yo me levanto a las siete de la mañana. Ella trabaja de noche y yo trabajo de día.")}${PARA}$`,
      "What counts: Rocío (*ella, se levanta*) and you (*yo, me levanto*) in your own sentences.",
      { long: true, placeholder: "Rocío…, pero yo…" },
    ),
    wrapup("U16.L07.a10", ["You followed a whole routine: times, order, frequency.", "*De noche, el turno, entrar a trabajar, descansar*."], ["Next: compare your week with a new flatmate's, and write about a normal day."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L08

const DIEGO = (line: string, en?: string): Block => ({ kind: "dialogue", lines: [{ who: "Diego", es: line, en }] });
/** A question to Diego (tú) about his routine. */
const ASK_TU = `^(?=.*¿)(?=.*${at("(te (levantas|bañas|banas|vas|despiertas|acuestas|duermes|vistes|arreglas|pones|rasuras)|entras|sales|trabajas|desayunas|regresas|llegas|haces)")})${PARA}$`;

const L08: Lesson = {
  id: "U16.L08",
  slug: "u16-l08",
  title: "Mi semana",
  profile: "ES",
  minutes: "10–12",
  objective: "Compare your routine with a new flatmate's in a written exchange, and write a Journal paragraph about a normal day.",
  version: "1",
  after: ["U16.L07"],
  activities: [
    {
      id: "U16.L08.a01",
      kind: "explain",
      step: 1,
      title: "Ask, answer, react",
      concepts: ["G31", "G46", CARD.enSerio, CARD.tanTemprano, CARD.entreSemana],
      blocks: [
        { kind: "text", text: "A conversation about routines needs more than answers: ask back, and react to what you hear." },
        {
          kind: "examples",
          items: [
            { es: "¿En serio? · ¿Tan temprano? · ¡Qué bien!", en: "Really? · That early? · Great!" },
            { es: "Yo también. · Yo no.", en: "Me too. · Not me." },
            { es: "entre semana · el fin de semana", en: "on weekdays · at the weekend" },
          ],
        },
        { kind: "dialogue", lines: [{ who: "Ana", es: "¿A qué hora te levantas entre semana?" }, { who: "Beto", es: "Me levanto a las seis. ¿Y tú?" }, { who: "Ana", es: "¡Tan temprano! Yo me levanto a las siete y media, pero me acuesto tarde." }] },
        { kind: "note", text: `For your paragraph: start with when you get up, add three or four actions in order with times, how often you do one thing, and end with what you like most about your day. ${SPEAKING_NOTE}` },
      ],
    },
    build("U16.L08.a02", "G31", "*Ordena* the exchange.", ["¿A qué hora te levantas entre semana?", "Me levanto a las seis. ¿Y tú?", "¡Tan temprano! Yo me levanto a las siete."], "Question, answer and question back, reaction and your own answer."),
    turn(
      "U16.L08.a03",
      "G31",
      "*Compañeros de depa.* Diego, your new flatmate, wants to sort out the bathroom in the mornings. Ask him about his routine.",
      "¿A qué hora te levantas entre semana?",
      ASK_TU,
      "A question with *tú*: *¿A qué hora te levantas / te bañas / te vas?*",
      {
        scene: DIEGO("¡Hola! Oye, ¿cómo le hacemos con el baño en la mañana?", "Hi! So, how do we work out the bathroom in the morning?"),
        wrong: [
          { answer: "¿A qué hora se levanta?", feedback: "Diego is your age and your flatmate: *tú*. *¿A qué hora te levantas?*", tag: "tu-usted" },
          { answer: "¿A qué hora se baña?", feedback: "Diego is your age and your flatmate: *tú*. *¿A qué hora te bañas?*", tag: "tu-usted" },
        ],
      },
    ),
    turn(
      "U16.L08.a04",
      CARD.tanTemprano,
      "React, and ask another question.",
      "¡Tan temprano! ¿Y a qué hora te bañas?",
      `^(?=.*${at("(tan temprano|en serio|qu[eé] (bien|temprano)|yo tambi[eé]n|yo no|ah|ok|uy|[oó]rale|sale|va)")})${ASK_TU.slice(1)}`,
      "A reaction (*¿En serio? ¿Tan temprano?*) and a question with *tú*.",
      { scene: DIEGO("Me levanto a las seis y cuarto. Entro a trabajar a las siete y media.") },
    ),
    turn(
      "U16.L08.a05",
      "G31",
      "Explain your own mornings.",
      "Yo también me baño a las seis y media. Me levanto a las seis y me voy a las ocho.",
      `^${times(2, REFL_YO)}(?=.*${at(TIME)})${NO_BARE}${NO_MISMATCH}${PARA}$`,
      "What counts: two verbs with *me* and a time.",
      { long: true, scene: DIEGO("Me baño a las seis y media, en veinte minutos. ¿Y tú?"), wrong: [{ answer: "Yo levanto a las seis.", ...noPronoun("*Me levanto*.") }] },
    ),
    turn(
      "U16.L08.a06",
      "G31",
      "You both want the shower at 6:30. Propose an order.",
      "Tú te bañas primero, a las seis y cuarto, y yo me baño después, a las seis y media.",
      `^(?=.*${at("(primero|despu[eé]s|antes|luego)")})(?=.*${at(REFL)})${NO_MISMATCH}${NO_BARE}${PARA}$`,
      "What counts: *primero / después* and who showers when (*tú te bañas, yo me baño*).",
      { long: true, scene: DIEGO("¡Uy! Los dos a las seis y media. ¿Qué hacemos?"), wrong: [{ answer: "Tú bañas primero.", ...noPronoun("*Tú te bañas primero.*") }] },
    ),
    turn(
      "U16.L08.a07",
      "G46",
      "Diego asks one more thing. *Contesta* with how often.",
      "A veces. Casi siempre me baño en la mañana.",
      `^(?=.*${at(FREQ)})${NUNCA_OK}${PARA}$`,
      "What counts: a frequency expression (*siempre, a veces, casi nunca*…).",
      { scene: DIEGO("Y en la noche, ¿te bañas también?"), wrong: [{ answer: "Nunca no me baño en la noche.", ...nuncaNo("*Nunca me baño en la noche* or *No me baño nunca en la noche*.") }] },
    ),
    journal(
      "U16.L08.a08",
      "G31",
      "*Un día normal*: a paragraph (60–100 words) about a normal weekday. Use at least four verbs with *me / se*, two expressions of how often, and a time.",
      "Entre semana me despierto a las seis, pero me levanto a las seis y cuarto. Siempre me baño rápido, me visto y desayuno con mi pareja. Me voy a las siete y media. Casi nunca llego tarde al trabajo. En la tarde regreso a casa, cocino y a veces camino un rato en el parque. Me acuesto a las once. Lo que más me gusta de mi día es el café de la mañana.",
      `^${words(45)}${times(4, REFL)}${times(2, FREQ)}(?=.*${at(TIME)})${NO_MISMATCH}${NO_BARE}${NUNCA_OK}${PARA}$`,
      "What counts: 60–100 words, four reflexive verbs, two frequency expressions and a time. It's kept in your Journal.",
      { wrong: [{ answer: "Me levanto a las seis. Me baño. Me voy.", feedback: "Too short: 60–100 words, with how often you do things.", tag: "texto-corto" }] },
    ),
    wrapup("U16.L08.a09", ["You asked, reacted (*¿Tan temprano?*), explained and agreed on an order.", "Your paragraph *Un día normal* is in your Journal."], ["Next: the Unit 16 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U16.L09

const BAKER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Don Chuy", es: "Soy panadero. Me levanto a las tres de la mañana, todos los días menos el lunes." },
    { who: "Don Chuy", es: "Me baño rápidamente, me pongo el uniforme y me voy a la panadería a las tres y media." },
    { who: "Don Chuy", es: "A las seis abrimos. Siempre hay gente esperando el pan." },
    { who: "Don Chuy", es: "En la tarde descanso. Casi nunca veo la tele: me acuesto a las ocho." },
  ],
};
const AGENDA: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["La semana de la abuela Carmen", "6:00 · despertarse (todos los días)", "lun a vie · llevar a los nietos a la escuela", "mar y jue · ir al mercado", "dom · no cocinar: comer con la familia", "21:00 · acostarse"],
  caption: "Grandma Carmen looks after her grandchildren",
};

const L09: Lesson = {
  id: "U16.L09",
  slug: "u16-l09",
  title: "Comprobación de la Unidad 16",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 16: routines with reflexive verbs, how often, how, and someone else's routine.",
  version: "1",
  after: ["U16.L08"],
  spacedDays: 1,
  activities: [
    {
      id: "U16.L09.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "*Lee y contesta · Escribe · Escribe* the other way. Missing accent marks are pointed out; in the last part (the dictation) they count." },
      ],
    },
    read("U16.L09.a02", "G31", "*Lee y contesta*: what time does Don Chuy get up?", BAKER, ["(3|three|tres)"], "At three in the morning.", "*Me levanto a las tres de la mañana.*", { not: "3:30|tres y media|half past" }),
    read("U16.L09.a03", "G46", "*Lee y contesta*: which day doesn't he get up at three?", BAKER, ["(monday|lunes)"], "Monday.", "*Todos los días menos el lunes.*"),
    read("U16.L09.a04", "G31", "*Lee y contesta*: what does he do before he goes to the bakery? (two things)", BAKER, ["(shower|bath|bañ|ban)", "(uniform|uniforme|dress|clothes)"], "He showers and puts on his uniform.", "*Me baño rápidamente, me pongo el uniforme…*"),
    read("U16.L09.a05", "G46", "*Lee y contesta*: why do you think he goes to bed at eight?", BAKER, ["(3|three|tres|early|temprano|morning|mañana|tired|cansad|sleep|dorm|work|trabaj)"], "Because he gets up at three in the morning.", "To sleep enough before getting up at three."),
    form("U16.L09.a06", "G31", "despertarse", "to wake up", "yo", "me despierto", "*Me despierto*.", {
      wrong: [
        { answer: "me desperto", ...stem("*Me despierto*.") },
        { answer: "despierto", ...noPronoun("Waking up yourself: *me despierto*.") },
      ],
    }),
    form("U16.L09.a07", "G31", "irse", "to leave", "nosotros", "nos vamos", "*Nos vamos*.", { wrong: [{ answer: "se vamos", ...mismatch("With *nosotros*: *nos vamos*.") }] }),
    form("U16.L09.a08", "G31", "acostarse", "to go to bed", "mis hijos", "se acuestan", "*Mis hijos se acuestan*.", {
      wrong: [
        { answer: "se acostan", ...stem("*Acostarse* changes inside: *se acuestan*.") },
        { answer: "acuestan", ...noPronoun("Going to bed: *se acuestan*.") },
      ],
    }),
    form("U16.L09.a09", "G31", "ponerse", "to put on", "tú", "te pones", "*Te pones*.", { wrong: [{ answer: "se pones", ...mismatch("With *tú*: *te pones*.") }] }),
    write("U16.L09.a10", "G31", "*Escribe* it the other way: *Tengo que levantarme temprano.*", ["Me tengo que levantar temprano"], "*Me tengo que levantar temprano.*", {
      wrong: [
        { answer: "Tengo me que levantar temprano", ...middle("Not in the middle: *me tengo que levantar*.") },
        { answer: "Me tengo que levantarme temprano", ...twice("Only once: *me tengo que levantar*.") },
      ],
    }),
    write("U16.L09.a11", "G31", "*Escribe* it the other way: *Los niños se van a dormir.*", ["Los niños van a dormirse"], "*Los niños van a dormirse.*", {
      wrong: [{ answer: "Los niños van se a dormir", ...middle("Not in the middle: *van a dormirse*.") }],
    }),
    own(
      "U16.L09.a12",
      "G31",
      "Grandma Carmen's week: *escribe* a paragraph (four to six sentences) from her agenda, with how often she does things.",
      "La abuela Carmen se despierta a las seis todos los días. De lunes a viernes lleva a sus nietos a la escuela. Va al mercado dos veces a la semana, los martes y los jueves. Los domingos nunca cocina: come con la familia. Se acuesta a las nueve.",
      `^${words(25)}${times(2, `se ${RV}`)}${times(2, FREQ)}${NO_MISMATCH}${NUNCA_OK}${PARA}$`,
      "What counts: two reflexive verbs for her (*se despierta, se acuesta*) and two expressions of how often.",
      { long: true, scene: AGENDA, placeholder: "La abuela Carmen…", wrong: [{ answer: "La abuela despierta a las seis y acuesta a las nueve.", ...noPronoun("For her own routine: *se despierta, se acuesta*.") }] },
    ),
    dictation("U16.L09.a13", "G31", "We get up early and leave at seven.", ["Nos levantamos temprano y nos vamos a las siete.", "Nos levantamos temprano y nos vamos a las 7"], "*Nos levantamos temprano y nos vamos a las siete.*", {
      wrong: [{ answer: "Se levantamos temprano y se vamos a las siete", ...mismatch("With *nosotros*: *nos levantamos, nos vamos*.") }],
    }),
    dictation("U16.L09.a14", "G46", "My son eats calmly, but he always arrives on time.", ["Mi hijo come tranquilamente, pero siempre llega a tiempo.", "Mi hijo come tranquilamente pero siempre llega a tiempo"], "*Tranquilamente* (from *tranquila*) and *siempre llega a tiempo*.", {
      wrong: [{ answer: "Mi hijo come tranquilomente, pero siempre llega a tiempo", ...fromMasculine("From the feminine: *tranquilamente*.") }],
    }),
    wrapup("U16.L09.a15", ["You used Unit 16 in new situations: reflexive verbs, the pronoun with two verbs, frequency and *-mente*.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 17, *Lo que puedo y quiero*: verbs that change inside (*quiero, puedo, duermo*)."]),
  ],
};

export const UNIT_16: Unit = {
  id: "U16",
  slug: "u16",
  number: 16,
  level: "a2",
  course: "A2.1",
  title: "Mi rutina",
  english: "My routine",
  purpose:
    "Open the blocks you used in A1 (*me levanto, me baño, ¿qué me pongo?*): the routine as words, what the *me* does for every person, where it goes with a second verb, clothes with *ponerse*, how often and how. Then follow a nurse's day, agree on the bathroom with a new flatmate and write about a normal day.",
  note: "From A2, short instructions are in Spanish (*Escribe, Completa, Lee y contesta*); explanations stay in English. Listening parts are transcripts until reviewed audio is ready, and speaking is practice. Your Journal texts are kept in your Journal.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09],
};
