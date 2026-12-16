// Unit 17 — Lo que puedo y quiero (Course A2.1, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §2, Unidad 17 (U17.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Makes the irregular present a system: verbs irregular only with yo (G123:
// hago, pongo, salgo, traigo, doy, veo), then the three stem changes with
// the «boot» (G30: e → ie, o → ue and jugar, e → i, plus decir and venir).
// An interleaved lesson checks the patterns together (M7). Then a group
// making plans, to understand (indirect refusals: *es que…, ¿y si mejor…?*),
// a written negotiation, and the unit check.
//
// A2.1 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, check, meaning, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, form, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { DAY, LINE, PARA, TIME, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_17_CONTENT_KEY = "sobremesa-lesson-content-u17";

const CARD = {
  poner: "verbos-poner",
  salir: "verbos-salir",
  traer: "verbos-traer",
  dar: "verbos-dar",
  ver: "verbos-ver",
  pensar: "verbos-pensar",
  empezar: "basico-verbos-comunes-1-empezar",
  entender: "basico-verbos-comunes-2-entender",
  cerrar: "basico-verbos-comunes-3-cerrar",
  perder: "verbos-perder",
  comenzar: "verbos-comenzar",
  volver: "basico-verbos-comunes-1-volver",
  dormir: "verbos-dormir",
  costar: "basico-verbos-comunes-2-costar",
  encontrar: "verbos-encontrar",
  recordar: "basico-verbos-comunes-2-recordar",
  jugar: "basico-verbos-comunes-1-jugar",
  almorzar: "verbos-almorzar",
  llaves: "frases-puedo-puedes-no-puedo-encontrar-mis-llaves",
  pedir: "basico-verbos-comunes-2-pedir",
  servir: "verbos-servir",
  repetir: "basico-frases-salvavidas-puede-repetir",
  seguir: "basico-verbos-comunes-1-seguir",
  decir: "verbos-decir",
  venir: "verbos-venir",
  preguntar: "verbos-accion-preguntar",
  sacarLaBasura: "medio-casa-y-vida-diaria-sacar-la-basura",
  serie: "avanzado-arte-y-entretenimiento-serie",
  esQue: "local-muletillas-y-diminutivos-es-que",
  aLoMejor: "basico-si-no-y-respuestas-a-lo-mejor",
  quedar: "basico-verbos-comunes-1-quedar",
  deAcuerdo: "medio-opiniones-estoy-de-acuerdo",
  teLate: "medio-hacer-planes-te-late-ir",
  sale: "mexico-sale",
  funcion: "extra-ideas-y-conceptos-2-funcion",
  posada: "basico-celebraciones-posada",
} as const;

export const UNIT_17_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** Present forms with an irregular yo (G123). */
const YO_IRR = "(hago|pongo|salgo|traigo|doy|veo|tengo|digo|vengo)";
/** The same verbs regularised (*poneo, salo, trao*). */
const YO_REGULARISED = "(haco|poneo|pono|salo|saleo|trao|traeo|do|vo|teno|tieno|deco|dico|veno|vieno)";
/** e → ie forms, inside the boot. */
const IE = "(quiero|quieres|quiere|quieren|prefiero|prefieres|prefiere|prefieren|pienso|piensas|piensa|piensan|empiezo|empiezas|empieza|empiezan|entiendo|entiendes|entiende|entienden|cierro|cierras|cierra|cierran|tienes|tiene|tienen|vienes|viene|vienen|pierdo|pierdes|pierde|pierden)";
/** o → ue and u → ue forms, inside the boot. */
const UE = "(puedo|puedes|puede|pueden|vuelvo|vuelves|vuelve|vuelven|duermo|duermes|duerme|duermen|cuesta|cuestan|encuentro|encuentras|encuentra|encuentran|recuerdo|recuerdas|recuerda|recuerdan|juego|juegas|juega|juegan|almuerzo|almuerzas|almuerza|almuerzan)";
/** e → i forms, and decir. */
const EI = "(pido|pides|pide|piden|sirvo|sirves|sirve|sirven|repito|repites|repite|repiten|sigo|sigues|sigue|siguen|digo|dices|dice|dicen)";
/** Forms with the stem change where it doesn't belong, or missing where it does. */
const NO_STEM_SLIPS = `(?!.*${at("(prefero|preferes|prefere|preferen|penso|pensas|pensa|pensan|empezo|empeza|entendo|entende|entenden|cerro|cerra|podo|podes|pode|poden|volvo|volve|dormo|dorme|dormen|costa|costan|encontro|recordo|jugo|juga|jugan|pedo|pede|peden|servo|serve|dico|deco|dece|venes|vene|venen)")})(?!.*${at("(quieremos|prefierimos|piensamos|empiezamos|entiendemos|cierramos|puedemos|vuelvemos|duermimos|juegamos|recuerdamos|encuentramos|pidimos|sirvimos|dicimos|dicemos|vienemos|vienimos)")})`;
const NO_YO_SLIPS = `(?!.*${at(YO_REGULARISED)})`;

const regularised = (feedback: string) => ({ feedback, tag: "yo-irregular-regularizado" });
const goElsewhere = (feedback: string) => ({ feedback, tag: "go-en-otras-personas" });
const bootNosotros = (feedback: string) => ({ feedback, tag: "bota-nosotros" });
const noChange = (feedback: string) => ({ feedback, tag: "sin-cambio-de-raiz" });
const pedirPreguntar = (feedback: string) => ({ feedback, tag: "pedir-preguntar" });
const bareNo = (feedback: string) => ({ feedback, tag: "rechazo-sin-razon" });

/** A verb shown with its pattern mark, conjugated for one person (TS). */
const marked = (id: string, concept: string, verb: string, mark: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*${verb}* ${mark} (${english}), with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U17.L01

const L01: Lesson = {
  id: "U17.L01",
  slug: "u17-l01",
  title: "Hago, pongo, salgo, traigo, doy",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the frequent verbs whose *yo* form is irregular, and conjugate the rest of each verb as a regular verb.",
  version: "1",
  after: ["U16.L09"],
  activities: [
    {
      id: "U17.L01.a01",
      kind: "explain",
      step: 1,
      title: "Irregular only with yo",
      concepts: ["G123", CARD.poner, CARD.salir, CARD.traer, CARD.dar, CARD.ver, CARD.sacarLaBasura, CARD.serie],
      blocks: [
        { kind: "text", text: "Some verbs are irregular only in the *yo* form. The rest of the verb is regular. They come in three groups." },
        {
          kind: "examples",
          items: [
            { es: "hacer → hago · poner → pongo · salir → salgo · traer → traigo", en: "with *-go* (like *tengo*, which you know)" },
            { es: "dar → doy", en: "with *-oy*, like *soy, estoy, voy*" },
            { es: "ver → veo", en: "with *-eo*" },
            { es: "salgo, sales, sale, salimos, salen", en: "only *yo* is different" },
          ],
        },
        {
          kind: "examples",
          items: [
            { es: "Los viernes salgo con mis amigos.", en: "On Fridays I go out with my friends." },
            { es: "Salgo de la oficina a las seis.", en: "I leave the office at six (*salir de* a place)." },
            { es: "Siempre traigo mi comida al trabajo.", en: "I always bring my lunch to work." },
            { es: "—¿Qué haces los domingos? —Veo series y pongo música.", en: "What do you do on Sundays? — I watch series and put on music." },
          ],
        },
        { kind: "note", text: "Now the A1 chunks make sense: *¿Me da un kilo?* is *dar* with *usted*; *¿Me trae la cuenta?* is *traer*. The *-g-* stays in *yo*: *pones, sales* (forms like *pongas* belong to a later tense)." },
      ],
    },
    pick("U17.L01.a02", "G123", "*poner* with *yo*?", ["pongo", "poneo", "pono"], 0, "*Pongo*: the *-go* group.", {
      wrong: { 1: regularised("With *yo*: *pongo*."), 2: regularised("With *yo*: *pongo*.") },
    }),
    check("U17.L01.a03", "G123", "*¿Me da un kilo de jitomate?* Which verb is *da*?", ["dar", "decir", "deber"], 0, "*Da* is *dar* with *usted*: «Will you give me…?»"),
    bank("U17.L01.a15", "G123", "*poner* → *pongo*. So *salir* with *yo* is…", ["salo", "salgo", "sallo"], 1, "Like *pongo*, *salir* takes a *g* only in the *yo* form: *salgo*.", { wrong: { 0: { feedback: "*salir* is one of the *-go* verbs: *salgo*.", tag: "yo-irregular-regularizado" } } }),
    form("U17.L01.a04", "G123", "salir", "to go out, to leave", "yo", "salgo", "*Salgo*.", { wrong: [{ answer: "salo", ...regularised("With *yo*: *salgo*.") }] }),
    form("U17.L01.a05", "G123", "traer", "to bring", "yo", "traigo", "*Traigo*: with an *i* before the *-go*.", { wrong: [{ answer: "trao", ...regularised("With *yo*: *traigo*.") }, { answer: "trago", feedback: "Close: *traigo*, with an *i*. (*Trago* is «I swallow».)", tag: "yo-irregular-regularizado" }] }),
    form("U17.L01.a06", "G123", "dar", "to give", "yo", "doy", "*Doy*, like *soy, estoy, voy*.", { wrong: [{ answer: "do", ...regularised("With *yo*: *doy*.") }] }),
    form("U17.L01.a07", "G123", "ver", "to see, to watch", "yo", "veo", "*Veo*.", { wrong: [{ answer: "vo", ...regularised("With *yo*: *veo*.") }] }),
    form("U17.L01.a08", "G123", "salir", "to go out", "mi hermana", "sale", "*Sale*: only *yo* has the *-g-*.", { wrong: [{ answer: "salge", ...goElsewhere("Only *yo* has the *-g-*: *sale*.") }] }),
    form("U17.L01.a09", "G123", "poner", "to put", "tú", "pones", "*Pones*: regular outside *yo*.", { wrong: [{ answer: "pongues", ...goElsewhere("Only *yo* has the *-g-*: *pones*.") }, { answer: "pongas", ...goElsewhere("That form belongs to a later tense. Now: *pones*.") }] }),
    own(
      "U17.L01.a10",
      "G123",
      "*¿Qué traes en tu mochila o en tu bolsa?* *Contesta* with *traigo*.",
      "Traigo mi cartera, mis llaves y un libro.",
      `^(?=.*${at("traigo")})${NO_YO_SLIPS}${notCopy("Traigo mi cartera, mis llaves y un libro.")}${LINE}$`,
      "What counts: *traigo* + what you carry.",
      { wrong: [{ answer: "Trao mi cartera.", ...regularised("With *yo*: *traigo*.") }] },
    ),
    own(
      "U17.L01.a11",
      "G123",
      "*¿A qué hora sales de casa?* *Contesta* with *salgo de*.",
      "Salgo de casa a las siete y media.",
      `^(?=.*${at("salgo")})(?!.*${at("salgo (la|el|mi|mis|los|las)")})${NO_YO_SLIPS}${notCopy("Salgo de casa a las siete y media.")}${LINE}$`,
      "*Salgo de* + the place: *salgo de casa, salgo de la oficina*.",
      { wrong: [{ answer: "Salgo la casa a las ocho.", feedback: "Leaving a place takes *de*: *salgo de la casa*.", tag: "salir-de" }] },
    ),
    dictation("U17.L01.a12", "G123", "On Fridays I go out with my friends.", ["Los viernes salgo con mis amigos.", "Salgo con mis amigos los viernes"], "*Los viernes salgo con mis amigos.*", {
      wrong: [{ answer: "Los viernes salo con mis amigos", ...regularised("With *yo*: *salgo*.") }],
    }),
    turn(
      "U17.L01.a13",
      "G123",
      "A new coworker writes. *Contesta*: tell him about a normal day at the office, with at least two of *traigo, salgo, hago, pongo, veo, doy*.",
      "Normalmente traigo mi comida, pero los viernes salgo a comer con el equipo. Salgo de la oficina a las seis.",
      `^${times(2, YO_IRR)}${NO_YO_SLIPS}${PARA}$`,
      "What counts: two verbs with an irregular *yo*.",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Iván", es: "¡Hola! Soy nuevo en la oficina. ¿Traes comida o compras algo? ¿A qué hora sales?" }] },
        wrong: [{ answer: "Trao mi comida y salo a las seis.", ...regularised("With *yo*: *traigo*, *salgo*.") }],
      },
    ),
    wrapup("U17.L01.a14", ["Irregular only with *yo*: *hago, pongo, salgo, traigo, doy, veo* (and *tengo*).", "*Salir de* a place; *salir con* friends."], ["Next: *quiero, prefiero, empiezo*: the *e → ie* boot."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L02

const BOOT_NOTE = "The «boot»: draw a boot around *yo, tú, él/ella/usted* and *ellos/ustedes*. Those forms are stressed on the stem, and the stem changes. *Nosotros* is outside the boot (stressed on the ending) and keeps the original vowel.";

const L02: Lesson = {
  id: "U17.L02",
  slug: "u17-l02",
  title: "Quiero, prefiero, empiezo: e → ie",
  profile: "GR",
  minutes: "9–11",
  objective: "Conjugate *e → ie* verbs in the present, knowing that *nosotros* doesn't change.",
  version: "1",
  after: ["U17.L01"],
  activities: [
    {
      id: "U17.L02.a01",
      kind: "explain",
      step: 1,
      title: "The e → ie boot",
      concepts: ["G30", CARD.pensar, CARD.empezar, CARD.entender, CARD.cerrar, CARD.perder, CARD.comenzar],
      blocks: [
        { kind: "text", text: "You already know *quiero, quieres, quiere*. That *e → ie* change is a pattern." },
        {
          kind: "examples",
          items: [
            { es: "quiero · quieres · quiere · quieren", en: "inside the boot: *ie*" },
            { es: "queremos", en: "outside the boot: *e*" },
            { es: "prefiero, pienso, empiezo, entiendo, cierro", en: "*preferir, pensar, empezar, entender, cerrar*" },
          ],
        },
        { kind: "note", text: `${BOOT_NOTE} The dictionary doesn't warn you, so Sobremesa marks these verbs: *pensar (ie)*. *Pensar* + infinitive is «to plan to» (*Pienso viajar en mayo*); *pensar en* is «to think about». *Tener* is in this boot too (*tienes, tiene*), with *tengo* for *yo*.` },
        { kind: "examples", items: [{ es: "Prefiero el té.", en: "I prefer tea." }, { es: "¿A qué hora empieza la película?", en: "What time does the film start?" }, { es: "Pensamos ir a Oaxaca.", en: "We're planning to go to Oaxaca." }, { es: "La tienda cierra a las nueve.", en: "The shop closes at nine." }] },
      ],
    },
    pick("U17.L02.a02", "G30", "*Completa*: *Nosotros ___ ir a Oaxaca.* (pensar)", ["pensamos", "piensamos"], 0, "*Pensamos*: the stress falls on the ending (*pen-SA-mos*), so the stem keeps its *e*.", { wrong: { 1: bootNosotros("*Nosotros* is outside the boot: *pensamos*.") } }),
    pick("U17.L02.a03", "G30", "*Completa*: *Yo ___ el té.* (preferir)", ["prefiero", "prefero"], 0, "*Prefiero*: the stress falls on the stem (*pre-FIE-ro*), so *e* becomes *ie*.", { wrong: { 1: noChange("*Yo* is inside the boot: *prefiero*.") } }),
    bank("U17.L02.a14", "G30", "The boot: *e → ie* in every form except *nosotros*. *pensar* with *ellos*:", ["pensan", "piensan", "piensamos"], 1, "*ellos* is inside the boot: *piensan*.", { wrong: { 0: { feedback: "*ellos* is inside the boot, so the *e* becomes *ie*.", tag: "sin-cambio-de-raiz" } } }),
    form("U17.L02.a04", "G30", "empezar (ie)", "to start", "yo", "empiezo", "*Empiezo*.", { wrong: [{ answer: "empezo", ...noChange("Inside the boot: *empiezo*.") }] }),
    form("U17.L02.a05", "G30", "entender (ie)", "to understand", "ellos", "entienden", "*Entienden*.", { wrong: [{ answer: "entenden", ...noChange("Inside the boot: *entienden*.") }] }),
    form("U17.L02.a06", "G30", "cerrar (ie)", "to close", "la tienda", "cierra", "*La tienda cierra*.", { wrong: [{ answer: "cerra", ...noChange("Inside the boot: *cierra*.") }] }),
    form("U17.L02.a07", "G30", "querer (ie)", "to want", "nosotros", "queremos", "*Queremos*: outside the boot.", { wrong: [{ answer: "quieremos", ...bootNosotros("*Nosotros* keeps the *e*: *queremos*.") }] }),
    form("U17.L02.a08", "G30", "preferir (ie)", "to prefer", "tú", "prefieres", "*Prefieres*.", { wrong: [{ answer: "preferes", ...noChange("Inside the boot: *prefieres*.") }] }),
    marked("U17.L02.a09", "G30", "perder", "(ie)", "to lose", "yo", "pierdo", "A new verb, same boot: *pierdo*.", { wrong: [{ answer: "perdo", ...noChange("*(ie)*: *pierdo*.") }] }),
    own(
      "U17.L02.a10",
      "G30",
      "Two things you prefer: *escribe* two sentences with *prefiero* (a thing or a verb).",
      "Prefiero el café de olla. Los domingos prefiero descansar en casa.",
      `^${times(2, "prefiero")}${NO_STEM_SLIPS}${notCopy("Prefiero el café de olla. Los domingos prefiero descansar en casa.")}${PARA}$`,
      "What counts: *prefiero* twice, in sentences of your own.",
      { long: true, wrong: [{ answer: "Prefero el café. Prefero descansar.", ...noChange("*Yo* is inside the boot: *prefiero*.") }] },
    ),
    own(
      "U17.L02.a11",
      "G30",
      "Something you and your family or friends want, prefer or plan: *escribe una oración* with *nosotros* (*queremos, preferimos, pensamos, empezamos*).",
      "Mi esposa y yo pensamos viajar a Mérida en abril.",
      `^(?=.*${at("(queremos|preferimos|pensamos|empezamos|entendemos|cerramos|tenemos)")})${NO_STEM_SLIPS}${notCopy("Mi esposa y yo pensamos viajar a Mérida en abril.", "Pensamos ir a Oaxaca.")}${LINE}$`,
      "*Nosotros* keeps the *e*: *queremos, preferimos, pensamos*.",
      { wrong: [{ answer: "Mis amigos y yo piensamos ir al cine.", ...bootNosotros("*Nosotros* is outside the boot: *pensamos*.") }] },
    ),
    turn(
      "U17.L02.a12",
      "G30",
      "Your friend proposes two plans. *Contesta*: which you prefer, and when it starts.",
      "Prefiero el cine. La película empieza a las seis.",
      `^(?=.*${at("(prefiero|mejor)")})(?=.*${at("(empieza|empiezan|empieza a las|comienza|comienzan)")})${NO_STEM_SLIPS}${PARA}$`,
      "What counts: *prefiero* (or *mejor*) and *empieza* with a time.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Toño", es: "¿Prefieres cine o fútbol el sábado?" }] },
        wrong: [{ answer: "Prefero el cine. La película empeza a las seis.", ...noChange("Inside the boot: *prefiero*, *empieza*.") }],
      },
    ),
    wrapup("U17.L02.a13", ["*e → ie* inside the boot: *quiero, prefiero, pienso, empiezo, entiendo, cierro*.", "*Nosotros* keeps the *e*: *queremos, pensamos*."], ["Next: *puedo, vuelvo, juego*: the *o → ue* boot."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L03

const L03: Lesson = {
  id: "U17.L03",
  slug: "u17-l03",
  title: "Puedo, vuelvo, juego: o → ue",
  profile: "GR",
  minutes: "8–10",
  objective: "Conjugate *o → ue* verbs in the present, and *jugar* (*u → ue*).",
  version: "1",
  after: ["U17.L02"],
  activities: [
    {
      id: "U17.L03.a01",
      kind: "explain",
      step: 1,
      title: "Same boot, o → ue",
      concepts: ["G30", CARD.volver, CARD.dormir, CARD.costar, CARD.encontrar, CARD.recordar, CARD.jugar, CARD.almorzar, CARD.llaves],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "puedo · puedes · puede · pueden", en: "inside the boot: *ue*" },
            { es: "podemos", en: "outside: *o*" },
            { es: "vuelvo, duermo, cuesta, encuentro, recuerdo", en: "*volver, dormir, costar, encontrar, recordar*" },
            { es: "juego, juegas, juega, juegan · jugamos", en: "*jugar*: the only *u → ue*" },
          ],
        },
        { kind: "examples", items: [{ es: "¿Puedes venir el sábado?", en: "Can you come on Saturday?" }, { es: "Duermo siete horas.", en: "I sleep seven hours." }, { es: "Los tacos cuestan veinte pesos.", en: "The tacos cost twenty pesos." }, { es: "No encuentro mis llaves.", en: "I can't find my keys." }] },
        { kind: "note", text: "*¿Cuánto cuesta?* was a chunk; now you see the pattern: *cuesta* (one thing), *cuestan* (several). *Volver* = *regresar*; in Mexico *regresar* is more frequent, both are correct. *Jugar fútbol* and *jugar al fútbol* are both heard in Mexico. *Almorzar* in Mexico can be a mid-morning meal." },
      ],
    },
    pick("U17.L03.a02", "G30", "*Completa*: *Nosotros ___ fútbol los domingos.* (jugar)", ["jugamos", "juegamos"], 0, "*Jugamos*: stressed on the ending (*ju-GA-mos*), so no change.", { wrong: { 1: bootNosotros("*Nosotros* is outside the boot: *jugamos*.") } }),
    pick("U17.L03.a03", "G30", "*Completa*: *Yo ___ siete horas.* (dormir)", ["duermo", "dormo"], 0, "*Duermo*: stressed on the stem (*DUER-mo*), so *o* becomes *ue*.", { wrong: { 1: noChange("Inside the boot: *duermo*.") } }),
    bank("U17.L03.a14", "G30", "The boot with *o → ue*: *volver* with *nosotros*:", ["vuelvemos", "volvemos", "vuelven"], 1, "*nosotros* is outside the boot, so no change: *volvemos*.", { wrong: { 0: { feedback: "*nosotros* stays outside the boot: *volvemos*.", tag: "bota-nosotros" } } }),
    form("U17.L03.a04", "G30", "poder (ue)", "can", "tú", "puedes", "*Puedes*.", { wrong: [{ answer: "podes", ...noChange("Inside the boot: *puedes*. (*Podés* is used in Argentina, with *vos*.)") }] }),
    form("U17.L03.a05", "G30", "volver (ue)", "to come back", "yo", "vuelvo", "*Vuelvo*.", { wrong: [{ answer: "volvo", ...noChange("Inside the boot: *vuelvo*.") }] }),
    form("U17.L03.a06", "G30", "costar (ue)", "to cost", "los tacos", "cuestan", "*Los tacos cuestan*: several things.", { wrong: [{ answer: "cuesta", feedback: "*Los tacos* are several: *cuestan*.", tag: "sujeto-verbo" }, { answer: "costan", ...noChange("Inside the boot: *cuestan*.") }] }),
    form("U17.L03.a07", "G30", "encontrar (ue)", "to find", "yo", "encuentro", "*Encuentro*.", { wrong: [{ answer: "encontro", ...noChange("Inside the boot: *encuentro*.") }] }),
    form("U17.L03.a08", "G30", "recordar (ue)", "to remember", "nosotros", "recordamos", "*Recordamos*: outside the boot.", { wrong: [{ answer: "recuerdamos", ...bootNosotros("*Nosotros* keeps the *o*: *recordamos*.") }] }),
    form("U17.L03.a09", "G30", "jugar (ue)", "to play", "mi hijo", "juega", "*Juega*.", { wrong: [{ answer: "juga", ...noChange("*Jugar* changes inside the boot: *juega*.") }] }),
    write("U17.L03.a10", CARD.llaves, "*Escribe* in Spanish: «I can't find my keys.»", ["No encuentro mis llaves", "No puedo encontrar mis llaves", "No encuentro las llaves", "No puedo encontrar las llaves"], "*No encuentro mis llaves* (in Spanish, «I can't find» is often just *no encuentro*).", {
      wrong: [{ answer: "No encontro mis llaves", ...noChange("Inside the boot: *encuentro*.") }, { answer: "No podo encontrar mis llaves", ...noChange("Inside the boot: *puedo*.") }],
    }),
    own(
      "U17.L03.a11",
      "G30",
      "This week: *escribe* something you can do and something you can't (*puedo… / no puedo…*).",
      "El jueves puedo salir temprano, pero el viernes no puedo ir al gimnasio.",
      `^(?=.*${at("puedo")})(?=.*${at("no puedo")})${NO_STEM_SLIPS}${notCopy("El jueves puedo salir temprano, pero el viernes no puedo ir al gimnasio.")}${PARA}$`,
      "What counts: *puedo* and *no puedo*.",
      { long: true, wrong: [{ answer: "Podo salir pero no podo cocinar.", ...noChange("Inside the boot: *puedo*.") }] },
    ),
    turn(
      "U17.L03.a12",
      "G30",
      "Beto is organising a *cascarita* (a casual football game). *Contesta*: can you play, and when do you come back?",
      "Yo sí puedo jugar, pero vuelvo a casa a las dos. ¿Cuánto cuesta por persona?",
      `^(?=.*${at(UE)})${NO_STEM_SLIPS}${PARA}$`,
      "What counts: *o → ue* verbs inside the boot (*puedo, juego, vuelvo, cuesta*).",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Beto", es: "¿Quién puede jugar el domingo? Jugamos a las diez. La cancha cuesta trescientos pesos." }] },
        wrong: [{ answer: "Yo podo jugar y volvo a las dos.", ...noChange("Inside the boot: *puedo*, *vuelvo*.") }],
      },
    ),
    wrapup("U17.L03.a13", ["*o → ue*: *puedo, vuelvo, duermo, cuesta(n), encuentro, recuerdo*; *jugar → juego*.", "*Nosotros* keeps the vowel: *podemos, jugamos*."], ["Next: *pido, sigo, digo, vengo*."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L04

const L04: Lesson = {
  id: "U17.L04",
  slug: "u17-l04",
  title: "Pido, sigo, digo, vengo: e → i",
  profile: "GR",
  minutes: "9–11",
  objective: "Conjugate *e → i* verbs and the two frequent verbs with two irregularities (*decir, venir*); choose *pedir* or *preguntar*.",
  version: "1",
  after: ["U17.L03"],
  activities: [
    {
      id: "U17.L04.a01",
      kind: "explain",
      step: 1,
      title: "A third boot, and two verbs with two changes",
      concepts: ["G30", "G123", CARD.pedir, CARD.servir, CARD.repetir, CARD.seguir, CARD.decir, CARD.venir, CARD.preguntar],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "pido · pides · pide · piden · pedimos", en: "*pedir* (to ask for, to order): *e → i*, only *-ir* verbs" },
            { es: "sirvo, repito, sigo", en: "*servir, repetir, seguir* (*sigo*: the *u* drops before *o*)" },
            { es: "digo, dices, dice, decimos, dicen", en: "*decir*: *-go* with *yo* and *e → i*" },
            { es: "vengo, vienes, viene, venimos, vienen", en: "*venir*: *-go* with *yo* and *e → ie*" },
          ],
        },
        { kind: "text", text: "*Pedir* is asking for something; *preguntar* is asking a question: *Pido la cuenta* / *Pregunto la hora*. And now *me visto* (Unit 16) makes sense: *vestirse* is an *e → i* verb." },
        { kind: "examples", items: [{ es: "En la fonda siempre pido la comida corrida.", en: "At the fonda I always order the set lunch." }, { es: "¿Me repites tu número?", en: "Can you repeat your number?" }, { es: "—¿Vienes a la fiesta? —Sí, vengo con mi novia.", en: "Are you coming to the party? — Yes, I'm coming with my girlfriend." }] },
        { kind: "note", text: "Always *pido* with *yo*: a regularised form of *pedir* is a vulgar word in Mexico, so this one is worth getting right." },
      ],
    },
    pick("U17.L04.a02", CARD.pedir, "*Completa*: *En la fonda, ___ la cuenta.*", ["pido", "pregunto"], 0, "Asking for something: *pido la cuenta*.", { wrong: { 1: pedirPreguntar("Asking *for* something is *pedir*: *pido la cuenta*.") } }),
    pick("U17.L04.a03", CARD.preguntar, "*Completa*: *___ la hora a un señor en la calle.*", ["Pregunto", "Pido"], 0, "A question: *pregunto la hora*.", { wrong: { 1: pedirPreguntar("A question is *preguntar*: *pregunto la hora*.") } }),
    bank("U17.L04.a15", "verbos-servir", "At the fonda: *El mesero nos ___ el café.* (*servir*)", ["serve", "sirve", "sierve"], 1, "*servir* changes *e → i*: *sirve*.", { wrong: { 0: { feedback: "*servir* is an *e → i* verb: *sirve*.", tag: "sin-cambio-de-raiz" }, 2: { feedback: "This one changes to *i*, not *ie*: *sirve*.", tag: "cambio-de-mas" } } }),
    form("U17.L04.a04", "G30", "pedir (i)", "to ask for, to order", "ellos", "piden", "*Piden*.", { wrong: [{ answer: "peden", ...noChange("Inside the boot: *piden*.") }] }),
    form("U17.L04.a05", "G30", "pedir (i)", "to ask for, to order", "nosotros", "pedimos", "*Pedimos*: outside the boot.", { wrong: [{ answer: "pidimos", ...bootNosotros("*Nosotros* keeps the *e*: *pedimos*.") }] }),
    form("U17.L04.a06", "G30", "servir (i)", "to serve", "el mesero", "sirve", "*Sirve*.", { wrong: [{ answer: "serve", ...noChange("Inside the boot: *sirve*.") }] }),
    form("U17.L04.a07", "G30", "seguir (i)", "to follow, to keep going", "yo", "sigo", "*Sigo*: no *u* before *o*.", { wrong: [{ answer: "siguo", feedback: "Before *o*, no *u*: *sigo*.", tag: "ortografia-gu" }, { answer: "sego", ...noChange("Inside the boot: *sigo*.") }] }),
    form("U17.L04.a08", "G123", "decir", "to say", "yo", "digo", "*Digo*.", { wrong: [{ answer: "dico", ...regularised("With *yo*: *digo*.") }] }),
    form("U17.L04.a09", "G30", "decir", "to say", "nosotros", "decimos", "*Decimos*: outside the boot.", { wrong: [{ answer: "dicimos", ...bootNosotros("*Nosotros* keeps the *e*: *decimos*.") }, { answer: "dicemos", ...bootNosotros("*Nosotros* keeps the *e*: *decimos*.") }] }),
    form("U17.L04.a10", "G30", "venir", "to come", "tú", "vienes", "*Vienes*.", { wrong: [{ answer: "venes", ...noChange("Inside the boot: *vienes*.") }] }),
    own(
      "U17.L04.a11",
      CARD.pedir,
      "*¿Qué pides normalmente en una cafetería o en una taquería?*",
      "En la taquería siempre pido tacos al pastor y un agua de horchata.",
      `^(?=.*${at("pido")})${NO_STEM_SLIPS}${notCopy("En la taquería siempre pido tacos al pastor y un agua de horchata.")}${LINE}$`,
      "What counts: *pido* + what you order.",
      { wrong: [{ answer: "Pregunto un café.", ...pedirPreguntar("Ordering is *pedir*: *pido un café*.") }] },
    ),
    turn(
      "U17.L04.a12",
      "G30",
      "At the fonda, the waiter asks what the three of you are having. Order for you and for your friends.",
      "Yo pido la comida corrida y ellos piden enchiladas. ¿Nos repite las aguas, por favor?",
      `^(?=.*${at("(pido|voy a pedir|quiero)")})(?=.*${at("(piden|pide|van a pedir|quieren)")})${NO_STEM_SLIPS}${PARA}$`,
      "What counts: your order (*yo pido*) and theirs (*ellos piden*).",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Mesero", es: "Buenas tardes, jóvenes. ¿Qué van a pedir? Hoy hay sopa de fideo, enchiladas y comida corrida." }] },
        wrong: [{ answer: "Yo pregunto la comida corrida.", ...pedirPreguntar("Ordering is *pedir*: *yo pido la comida corrida*.") }],
      },
    ),
    dictation("U17.L04.a13", CARD.decir, "My grandma says it's cold.", ["Mi abuela dice que hace frío.", "Mi abuela dice que hace frio"], "*Dice*: *decir* with *ella*.", {
      wrong: [{ answer: "Mi abuela dece que hace frío", ...noChange("Inside the boot: *dice*.") }],
    }),
    wrapup("U17.L04.a14", ["*e → i*: *pido, sirvo, repito, sigo*; *decir → digo, dice*; *venir → vengo, viene*.", "*Pedir* a thing, *preguntar* a question."], ["Next: all the patterns mixed, with regular verbs."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L05

const L05: Lesson = {
  id: "U17.L05",
  slug: "u17-l05",
  title: "Mezcla: ¿regular o irregular?",
  profile: "RI",
  minutes: "9–11",
  objective: "Decide a verb's pattern and conjugate it, in practice mixed with regular verbs.",
  version: "1",
  after: ["U17.L04"],
  activities: [
    {
      id: "U17.L05.a01",
      kind: "explain",
      step: 1,
      title: "One table, every pattern",
      concepts: ["G30", "G123", "G11", "G12"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "trabajo, como, vivo", en: "regular" },
            { es: "hago, pongo, salgo, traigo, doy, veo", en: "irregular *yo* only" },
            { es: "quiero, prefiero · queremos", en: "*e → ie* (boot)" },
            { es: "puedo, vuelvo, juego · podemos", en: "*o → ue*, *u → ue* (boot)" },
            { es: "pido, sigo · pedimos", en: "*e → i* (boot, *-ir* only)" },
            { es: "digo, vengo, tengo", en: "two changes" },
          ],
        },
        { kind: "text", text: "Today the verbs come mixed, as in real life. When you don't know a verb's pattern, Sobremesa shows it next to the verb: *mostrar (ue)*, *conseguir (i; yo: consigo)*. Most verbs are regular: don't add a change that isn't there (*como*, not *cuemo*)." },
      ],
    },
    form("U17.L05.a02", "G11", "trabajar", "to work", "yo", "trabajo", "Regular: *trabajo*."),
    form("U17.L05.a03", "G30", "volver (ue)", "to come back", "yo", "vuelvo", "*Vuelvo*.", { wrong: [{ answer: "volvo", ...noChange("*(ue)*: *vuelvo*.") }] }),
    form("U17.L05.a04", "G12", "comer", "to eat", "ella", "come", "Regular: *come*.", { wrong: [{ answer: "cueme", feedback: "*Comer* is regular: *come*.", tag: "cambio-de-mas" }] }),
    form("U17.L05.a05", "G123", "salir", "to go out", "yo", "salgo", "*Salgo*.", { wrong: [{ answer: "salo", ...regularised("With *yo*: *salgo*.") }] }),
    form("U17.L05.a06", "G30", "dormir (ue)", "to sleep", "nosotros", "dormimos", "*Dormimos*: outside the boot.", { wrong: [{ answer: "duermimos", ...bootNosotros("*Nosotros* keeps the *o*: *dormimos*.") }] }),
    form("U17.L05.a07", "G12", "vivir", "to live", "ellos", "viven", "Regular: *viven*.", { wrong: [{ answer: "vieven", feedback: "*Vivir* is regular: *viven*.", tag: "cambio-de-mas" }] }),
    marked("U17.L05.a08", "G30", "mostrar", "(ue)", "to show", "yo", "muestro", "*(ue)*: *muestro*.", { wrong: [{ answer: "mostro", ...noChange("*(ue)*: *muestro*.") }] }),
    marked("U17.L05.a09", "G30", "conseguir", "(i; yo: consigo)", "to get, to obtain", "tú", "consigues", "*(i)*: *consigues*.", { wrong: [{ answer: "conseguis", ...noChange("*(i)*: *consigues*.") }] }),
    marked("U17.L05.a10", "G30", "cerrar", "(ie)", "to close", "ustedes", "cierran", "*Cierran*.", { wrong: [{ answer: "cerran", ...noChange("*(ie)*: *cierran*.") }] }),
    marked("U17.L05.a11", "G30", "mentir", "(ie)", "to lie", "él", "miente", "*Miente*.", { wrong: [{ answer: "mente", ...noChange("*(ie)*: *miente*.") }] }),
    write("U17.L05.a12", "G30", "*Escribe* it with *nosotros*: *Duermo poco, pero empiezo a trabajar tarde.*", ["Dormimos poco, pero empezamos a trabajar tarde", "Dormimos poco pero empezamos a trabajar tarde", "Nosotros dormimos poco, pero empezamos a trabajar tarde"], "*Dormimos, empezamos*: both outside the boot.", {
      wrong: [
        { answer: "Duermimos poco, pero empezamos a trabajar tarde", ...bootNosotros("*Nosotros* keeps the *o*: *dormimos*.") },
        { answer: "Dormimos poco, pero empiezamos a trabajar tarde", ...bootNosotros("*Nosotros* keeps the *e*: *empezamos*.") },
      ],
    }),
    own(
      "U17.L05.a13",
      "G30",
      "*Escribe* about your week, with three patterns: an irregular *yo* (*salgo, hago…*), an *ie* verb (*quiero, prefiero…*) and a *ue* verb (*puedo, vuelvo…*).",
      "Los lunes salgo temprano porque empiezo a las ocho. Vuelvo a casa a las seis y prefiero cenar ligero.",
      `^(?=.*${at(YO_IRR)})(?=.*${at(IE)}|.*${at("empiezo")})(?=.*${at(UE)})${NO_STEM_SLIPS}${NO_YO_SLIPS}${notCopy("Los lunes salgo temprano porque empiezo a las ocho. Vuelvo a casa a las seis y prefiero cenar ligero.")}${PARA}$`,
      "What counts: one verb from each of the three patterns, inside the boot where they belong.",
      { long: true },
    ),
    own(
      "U17.L05.a14",
      "G30",
      "Write to your dance teacher (*usted*): can you come to class this week? Give a reason. (*Maestra, esta semana no puedo… porque…*)",
      "Maestra, buenas tardes. Esta semana no puedo ir a la clase del jueves porque salgo tarde del trabajo. Pero el sábado sí puedo. Gracias.",
      `^${words(10)}(?=.*${at("(no puedo|puedo)")})(?=.*${at("(porque|es que)")})${NO_STEM_SLIPS}${NO_YO_SLIPS}${notCopy("Maestra, buenas tardes. Esta semana no puedo ir a la clase del jueves porque salgo tarde del trabajo. Pero el sábado sí puedo. Gracias.")}${PARA}$`,
      "What counts: *puedo / no puedo* and a reason (*porque, es que*).",
      { long: true, placeholder: "Maestra, …" },
    ),
    wrapup("U17.L05.a15", ["You chose the pattern before conjugating: regular, *yo* only, or a boot.", "*Nosotros* is always outside the boot."], ["Next: a group of friends making plans for Saturday."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L06

const PLAN_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mariana", es: "¿Qué hacemos el sábado? ¿Les late ir a Xochimilco? Podemos rentar una trajinera." },
    { who: "Tomás", es: "Es que el sábado trabajo hasta las tres. ¿Y si mejor el domingo?" },
    { who: "Lalo", es: "A lo mejor prefiero el cine… Es que no puedo volver tarde: el lunes empiezo a las siete." },
    { who: "Mariana", es: "Va. Entonces el domingo temprano, a las nueve, y volvemos a las dos. Después comemos en mi casa." },
    { who: "Lalo", es: "Sale, así sí puedo." },
    { who: "Tomás", es: "¡De acuerdo! Yo traigo los refrescos." },
  ],
};

const L06: Lesson = {
  id: "U17.L06",
  slug: "u17-l06",
  title: "¿Qué hacemos el sábado?",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand, in a group conversation, which plan is proposed, who can and who can't and why, and what they decide.",
  version: "1",
  after: ["U17.L05"],
  activities: [
    {
      id: "U17.L06.a01",
      kind: "explain",
      step: 1,
      title: "A no that doesn't say no",
      concepts: ["P09", CARD.esQue, CARD.aLoMejor, CARD.quedar, CARD.deAcuerdo, CARD.teLate, CARD.sale],
      blocks: [
        { kind: "text", text: "In Mexico people rarely say a flat *no* to a plan. Listen for *es que…* (the thing is…), *no sé…*, *a lo mejor* (maybe) and *¿y si mejor…?* (what if instead…?). They usually mean *no*, or *let's change the plan*." },
        {
          kind: "examples",
          items: [
            { es: "Es que el sábado trabajo.", en: "The thing is, I work on Saturday." },
            { es: "¿Y si mejor el domingo?", en: "What if we do Sunday instead?" },
            { es: "a lo mejor", en: "maybe (not «the best»)" },
            { es: "quedar · de acuerdo", en: "to agree on a plan (Mexico) · agreed" },
            { es: "una trajinera", en: "a colourful flat boat in Xochimilco, Mexico City" },
          ],
        },
        { kind: "note", text: "This will be a voice chat. Until the reviewed audio is ready, you read it." },
      ],
    },
    pick("U17.L06.a02", "P09", "*Lee*: who proposes the plan?", ["Mariana", "Tomás", "Lalo"], 0, "Mariana: *¿Les late ir a Xochimilco?*", { scene: PLAN_CHAT }),
    read("U17.L06.a03", "P09", "*Lee y contesta*: what plan does Mariana propose?", PLAN_CHAT, ["(xochimilco|trajinera|boat)"], "Going to Xochimilco and renting a trajinera.", "*¿Les late ir a Xochimilco? Podemos rentar una trajinera.*"),
    read("U17.L06.a04", "P09", "*Lee y contesta*: why can't Tomás go on Saturday?", PLAN_CHAT, ["(work|trabaj)"], "He works until three.", "*Es que el sábado trabajo hasta las tres.*"),
    read("U17.L06.a05", "G30", "*Lee y contesta*: what would Lalo prefer, and why?", PLAN_CHAT, ["(cine|movie|film|cinema)", "(late|tarde|volver|back|return|regres|monday|lunes|seven|siete|early|temprano)"], "The cinema, because he can't get back late: he starts at seven on Monday.", "*A lo mejor prefiero el cine… no puedo volver tarde.*"),
    read("U17.L06.a06", "P09", "*Lee y contesta*: what do they decide in the end?", PLAN_CHAT, ["(sunday|domingo)"], "Sunday early, at nine; back at two; then lunch at Mariana's.", "*El domingo temprano, a las nueve… Después comemos en mi casa.*", { not: "saturday|sabado" }),
    read(
      "U17.L06.a07",
      CARD.esQue,
      "*Lee y contesta*: does Tomás say *no* directly? How does he say it?",
      PLAN_CHAT,
      ["(no|not|indirect|es que|y si mejor|sunday|domingo|instead|other|change|suggest|reason)"],
      "No: he gives a reason (*es que…*) and suggests another day (*¿y si mejor el domingo?*).",
      "*Es que* + a reason, then *¿y si mejor…?*: a polite no.",
    ),
    meaning("U17.L06.a08", "a lo mejor", CARD.aLoMejor, ["maybe", "perhaps", "probably", "possibly"], "*A lo mejor* = maybe, perhaps.", {
      wrong: [{ answer: "the best", feedback: "It looks like «the best», but *a lo mejor* means «maybe».", tag: "falso-amigo" }],
    }),
    own(
      "U17.L06.a09",
      "P09",
      "A friend wasn't in the chat. *Escribe* in one or two lines what the group decided.",
      "Vamos a Xochimilco el domingo a las nueve y después comemos en casa de Mariana.",
      `^(?=.*${at("domingo")})(?!.*${at("el s[aá]bado vamos")})${notCopy("Vamos a Xochimilco el domingo a las nueve y después comemos en casa de Mariana.")}${PARA}$`,
      "What counts: the day they decided (*el domingo*) in a sentence of yours.",
      { long: true, wrong: [{ answer: "El sábado vamos a Xochimilco.", feedback: "They changed the day: *el domingo*.", tag: "detalle-equivocado" }] },
    ),
    wrapup("U17.L06.a10", ["*Es que…*, *a lo mejor*, *¿y si mejor…?*: a polite no and a new plan.", "*Sale, va, de acuerdo*: agreed."], ["Next: you negotiate a weekend plan yourself."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L07

const AGENDA: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Tu agenda", "Sábado · 4:00 a 7:00 p. m. · clase de inglés", "Domingo · 10:00 a. m. a 2:00 p. m. · comida con la familia", "Sábado en la mañana: libre"],
  caption: "Your weekend",
};
const LALO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Lalo", es: line }] });

const L07: Lesson = {
  id: "U17.L07",
  slug: "u17-l07",
  title: "¿Prefieres cine o fútbol?",
  profile: "ES",
  minutes: "10–12",
  objective: "Negotiate a plan in writing: propose, prefer, turn one down with a reason and agree on a day and time.",
  version: "1",
  after: ["U17.L06"],
  activities: [
    {
      id: "U17.L07.a01",
      kind: "explain",
      step: 1,
      title: "A reason makes a no polite",
      concepts: ["P09", "G30", "G123", CARD.esQue, CARD.funcion],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Vamos a…? · ¿Quieres…? · ¿Te late…?", en: "propose" },
            { es: "Prefiero… · Mejor…", en: "prefer" },
            { es: "Es que… · No puedo porque…", en: "turn down, with a reason" },
            { es: "¿Y si mejor…?", en: "propose something else" },
            { es: "Sale. · Va. · Perfecto. · De acuerdo.", en: "agree" },
          ],
        },
        { kind: "dialogue", lines: [{ who: "Ana", es: "¿Te late ir al cine el viernes?" }, { who: "Beto", es: "Es que el viernes salgo tarde del trabajo. ¿Y si mejor el sábado?" }, { who: "Ana", es: "Sale, pero prefiero la función de las seis." }] },
        { kind: "note", text: `*La función* is a showing at the cinema. Look at your agenda before you answer. ${SPEAKING_NOTE}` },
      ],
    },
    build("U17.L07.a02", "P09", "*Ordena* the negotiation.", ["¿Te late ir al cine el viernes?", "Es que el viernes salgo tarde. ¿Y si mejor el sábado?", "Sale, el sábado a las seis."], "Proposal, polite no with a new plan, agreement."),
    turn(
      "U17.L07.a03",
      "P09",
      "*Plan del fin de semana.* Lalo proposes a plan. Check your agenda and turn it down politely, with a reason.",
      "Es que el sábado en la tarde tengo clase de inglés.",
      `^(?=.*${at("(es que|porque|no puedo)")})(?=.*${at(`(${YO_IRR}|${IE}|${UE}|clase|tengo|trabajo|estudio)`)})${NO_STEM_SLIPS}${NO_YO_SLIPS}${PARA}$`,
      "What counts: a reason (*es que…, no puedo porque…*).",
      { long: true, scene: LALO("¿Vamos al partido el sábado a las cinco? Juegan los Pumas."), wrong: [{ answer: "No.", ...bareNo("A flat *no* sounds rude. Add a reason: *Es que el sábado tengo clase.*") }, { answer: "No quiero.", ...bareNo("Give a reason: *Es que el sábado tengo clase de inglés.*") }] },
    ),
    turn(
      "U17.L07.a04",
      "P09",
      "Propose something else, with a day or a time that works for you.",
      "¿Y si mejor el sábado en la mañana, a las diez?",
      `^(?=.*${at("(y si mejor|mejor|qu[eé] tal si|podemos)")})(?=.*${at(`(${DAY}|${TIME}|en la mañana)`)})${NO_STEM_SLIPS}${PARA}$`,
      "What counts: *¿y si mejor…?* (or *mejor…*) with a day or a time.",
      { scene: LALO("Uy, qué mal. ¿Entonces cuándo puedes?") },
    ),
    turn(
      "U17.L07.a05",
      "G30",
      "Paty joins the chat. *Contesta* her question.",
      "Sí, yo prefiero en la mañana. El sábado a las diez puedo.",
      `^(?=.*${at("(prefiero|prefieres|preferimos|puedo|podemos|mejor)")})(?=.*${at(`(mañana|${TIME})`)})${NO_STEM_SLIPS}${PARA}$`,
      "What counts: *prefiero / puedo* and the morning (*en la mañana, a las diez*).",
      { scene: { kind: "dialogue", lines: [{ who: "Paty", es: "Yo no puedo en la tarde, ¿eh? ¿Prefieren en la mañana?" }] }, wrong: [{ answer: "Sí, prefero en la mañana.", ...noChange("Inside the boot: *prefiero*.") }] },
    ),
    turn(
      "U17.L07.a06",
      "G123",
      "Lalo asks who's bringing the ball. Offer.",
      "Yo traigo el balón.",
      `^(?=.*${at("(traigo|llevo|pongo)")})${NO_YO_SLIPS}${PARA}$`,
      "*Yo traigo…*",
      { scene: LALO("Sale. ¿Quién trae el balón?"), wrong: [{ answer: "Yo trao el balón.", ...regularised("With *yo*: *traigo*.") }] },
    ),
    turn(
      "U17.L07.a07",
      "P09",
      "Close the plan for the group: day, time and place.",
      "Entonces nos vemos el sábado a las diez en el parque. ¡Sale!",
      `^(?=.*${at(DAY)})(?=.*${at(TIME)})${PARA}$`,
      "What counts: the day and the time (*el sábado a las diez*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Paty", es: "¡Perfecto! ¿Entonces qué quedamos?" }] }, wrong: [{ answer: "Sale, nos vemos.", feedback: "Say when: *el sábado a las diez*.", tag: "respuesta-incompleta" }] },
    ),
    wrapup("U17.L07.a08", ["You turned a plan down with a reason, proposed another and closed day and time.", "*Es que…, ¿y si mejor…?, prefiero, puedo, traigo*."], ["Next: the Unit 17 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U17.L08

const POSADA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Doña Lupe", es: "Vecino, el veinte de diciembre hacemos la posada en el patio. ¿Puede venir?" },
    { who: "Don Arturo", es: "¡Claro que sí! Yo traigo el ponche." },
    { who: "Doña Lupe", es: "Perfecto. Yo pongo las piñatas y la señora Ríos trae los tamales." },
    { who: "Don Arturo", es: "¿Y Julián?" },
    { who: "Doña Lupe", es: "Es que Julián trabaja de noche esa semana. No puede venir, pero da dinero para las luces." },
  ],
};
const GYM: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Gimnasio Colibrí · Reglamento", "Abrimos a las 6:00 y cerramos a las 22:00.", "Los domingos el gimnasio cierra a las 14:00.", "Cada socio trae su toalla."],
  caption: "On the gym door",
};

const L08: Lesson = {
  id: "U17.L08",
  slug: "u17-l08",
  title: "Comprobación de la Unidad 17",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 17: irregular *yo* forms, the three boots, and turning a plan down politely.",
  version: "1",
  after: ["U17.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U17.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "*Lee y contesta · Escribe la forma · Contesta*. Missing accent marks are pointed out; in the dictation they count." },
      ],
    },
    read("U17.L08.a02", CARD.posada, "*Lee y contesta*: what are the neighbours organising?", POSADA, ["(posada|christmas|party|fiesta|celebration)"], "A posada (a Christmas party) in the courtyard.", "*Hacemos la posada en el patio.*"),
    read("U17.L08.a03", "P09", "*Lee y contesta*: who can't come, and why?", POSADA, ["julian", "(work|trabaj|night|noche)"], "Julián, because he works nights that week.", "*Julián trabaja de noche esa semana.*"),
    read("U17.L08.a04", "G123", "*Lee y contesta*: what does Don Arturo bring?", POSADA, ["(ponche|punch)"], "The ponche (hot fruit punch).", "*Yo traigo el ponche.*", { not: "tamal|piñata|pinata" }),
    read("U17.L08.a05", "G30", "*Lee y contesta*: what time does the gym close on Sundays?", GYM, ["(14|2|two|dos)"], "At 14:00 (2 p.m.).", "*Los domingos el gimnasio cierra a las 14:00.*", { not: "22|10 pm|ten" }),
    read("U17.L08.a06", "G123", "*Lee y contesta*: what does every member have to bring?", GYM, ["(towel|toalla)"], "Their own towel.", "*Cada socio trae su toalla.*"),
    form("U17.L08.a07", "G123", "hacer", "to do, to make", "yo", "hago", "*Hago*.", { wrong: [{ answer: "haco", ...regularised("With *yo*: *hago*.") }] }),
    form("U17.L08.a08", "G30", "pensar (ie)", "to think, to plan", "nosotros", "pensamos", "*Pensamos*.", { wrong: [{ answer: "piensamos", ...bootNosotros("*Nosotros* is outside the boot: *pensamos*.") }] }),
    form("U17.L08.a09", "G30", "dormir (ue)", "to sleep", "ellas", "duermen", "*Duermen*.", { wrong: [{ answer: "dormen", ...noChange("Inside the boot: *duermen*.") }] }),
    form("U17.L08.a10", "G30", "pedir (i)", "to ask for", "yo", "pido", "*Pido*: always with *i*.", { wrong: [{ answer: "pregunto", ...pedirPreguntar("*Pedir* is the verb here: *pido*.") }] }),
    form("U17.L08.a11", "G30", "venir", "to come", "ella", "viene", "*Viene*.", { wrong: [{ answer: "vene", ...noChange("Inside the boot: *viene*.") }] }),
    form("U17.L08.a12", "G30", "jugar (ue)", "to play", "nosotros", "jugamos", "*Jugamos*.", { wrong: [{ answer: "juegamos", ...bootNosotros("*Nosotros* is outside the boot: *jugamos*.") }] }),
    own(
      "U17.L08.a13",
      "P09",
      "Your cousin invites you to a *carne asada* on Saturday at two, but you can't. *Contesta*: turn it down with a reason and propose something else.",
      "¡Gracias, primo! Es que el sábado trabajo hasta las cuatro. ¿Y si mejor nos vemos el domingo en la tarde? Yo llevo las tortillas.",
      `^${words(8)}(?=.*${at("(es que|porque|no puedo)")})(?=.*${at("(y si mejor|mejor|qu[eé] tal si|podemos)")})${NO_STEM_SLIPS}${NO_YO_SLIPS}${notCopy("¡Gracias, primo! Es que el sábado trabajo hasta las cuatro. ¿Y si mejor nos vemos el domingo en la tarde? Yo llevo las tortillas.")}${PARA}$`,
      "What counts: a reason (*es que, porque*) and another plan (*¿y si mejor…?*).",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Tu primo", es: "¡Quiubo! El sábado a las dos hacemos carne asada en mi casa. ¿Vienes?" }] },
        wrong: [{ answer: "No puedo.", ...bareNo("Give a reason and another plan: *Es que… ¿Y si mejor…?*") }],
      },
    ),
    dictation("U17.L08.a14", "G123", "I leave the office at six and come back home at seven.", ["Salgo de la oficina a las seis y vuelvo a casa a las siete.", "Salgo de la oficina a las seis y regreso a casa a las siete"], "*Salgo de…* and *vuelvo* (or *regreso*).", {
      wrong: [{ answer: "Salo de la oficina a las seis y volvo a casa a las siete", ...regularised("*Salgo* and *vuelvo*.") }],
    }),
    dictation("U17.L08.a15", "G30", "My children prefer to play in the park.", ["Mis hijos prefieren jugar en el parque.", "Mis niños prefieren jugar en el parque"], "*Prefieren*: inside the boot.", {
      wrong: [{ answer: "Mis hijos preferen jugar en el parque", ...noChange("Inside the boot: *prefieren*.") }],
    }),
    wrapup("U17.L08.a16", ["You used Unit 17 in new situations: irregular *yo*, the three boots, and a polite no.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 18, *¿Qué estás haciendo?*: what's happening right now."]),
  ],
};

export const UNIT_17: Unit = {
  id: "U17",
  slug: "u17",
  number: 17,
  level: "a2",
  course: "A2.1",
  title: "Lo que puedo y quiero",
  english: "What I can and want to do",
  purpose:
    "Make the irregular present a system: verbs irregular only with yo (hago, pongo, salgo, traigo), and the three stem-change «boots» (quiero, puedo, pido), with nosotros outside the boot. Then understand friends making plans, and negotiate one yourself: turn a plan down with a reason and propose another.",
  note: "Verbs with a pattern are marked: (ie), (ue), (i), (yo: -go). Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
