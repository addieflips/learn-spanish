// Unit 11 — Patrones gramaticales fundamentales (Course A1.1, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §4, Unidad 11 (U11.L01–L13).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// How a sentence is built and changed: subject and predicate, word order,
// no, questions, numbers to 100, hay and está, place words, whose, my/your,
// and joining ideas. Rule first for hay/está and for question word order
// (L05, L09); example first elsewhere. In L05 and the check, the accent mark
// on question words is the objective (F40, M5), so unmarked forms are wrong.
// Listening steps are written as reading until reviewed clips exist; number
// and question items carry a dictation version.
import { bank, check, pick, say, sayIt, tiles } from "../build";
import type { Lesson, TypeActivity, Unit } from "../types";
import { EL, ELLOS, NUMBER, W, WORDS, YO, agree, build, marked, own, serEstar, subjectVerb, tuUsted, turn, wrapup, write } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_11_CONTENT_KEY = "sobremesa-lesson-content-u11";

const CARD = {
  no: "basico-si-no-y-respuestas-no",
  nunca: "basico-tiempo-y-calendario-nunca",
  nada: "basico-pronombres-nada",
  porque: "palabras-porque",
  tambien: "palabras-tambien",
  hay: "verbos-hay",
  sobre: "basico-preposiciones-sobre",
  debajoDe: "viaje-debajo-de",
  mi: "basico-pronombres-mi-2",
  tu: "basico-pronombres-tu",
  su: "preguntas-su",
  nuestro: "preguntas-nuestro",
  colonia: "basico-lugares-colonia",
  centro: "basico-lugares-centro",
  esquina: "basico-lugares-esquina",
  numero: "basico-numeros-numero",
  peso: "dinero-peso",
  catorce: "basico-numeros-catorce",
  quince: "tiempo-quince",
  dieciseis: "basico-numeros-dieciseis",
  dieciocho: "basico-numeros-dieciocho",
  veinte: "tiempo-veinte",
  veintiuno: "basico-numeros-veintiuno",
  treinta: "tiempo-treinta",
  cuarenta: "basico-numeros-cuarenta",
  cincuenta: "tiempo-cincuenta",
  sesenta: "basico-numeros-sesenta",
  setenta: "basico-numeros-setenta",
  ochenta: "basico-numeros-ochenta",
  noventa: "basico-numeros-noventa",
  cien: "tiempo-cien",
  verdad: "medio-para-conversar-verdad",
  cuantosAnos: "saludos-cuantos-anos",
  tiendita: "local-palabras-casuales-la-tiendita",
  cajero: "dinero-cajero",
  iglesia: "basico-lugares-iglesia",
  camion: "viaje-camion",
  esposo: "basico-familia-y-personas-esposo",
  prima: "basico-familia-y-personas-prima",
  tia: "basico-familia-y-personas-tia",
} as const;

export const UNIT_11_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Local builders

/** A question where the question word's accent mark counts (F40). */
function ask(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, answers, explanation, { placeholder: "¿…?", ...extra, wrong: [...marked(answers), ...(extra.wrong ?? [])] });
}

/** A number in words, from the figure (TS); listening version: dictation. */
function inWords(id: string, figure: string, words: string[], card: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, "*Escribe* this number in words.", words, card, explanation, {
    cue: figure,
    placeholder: "en palabras",
    listen: { text: words[0], prompt: "*Escucha* the number. *Escribe* it in words.", note: `The number «${words[0]}» on its own.` },
    ...extra,
  });
}

const noPlace = (feedback: string) => ({ feedback, tag: "no-posicion" });
const hayEsta = (feedback: string) => ({ feedback, tag: "hay-esta" });
const deEl = (feedback: string) => ({ feedback, tag: "de-el" });
const whyBecause = (feedback: string) => ({ feedback, tag: "por-que-porque" });
const questionOrder = (feedback: string) => ({ feedback, tag: "orden-pregunta" });
const possessive = (feedback: string) => ({ feedback, tag: "posesivo-concordancia" });

// ---------------------------------------------------------------------------
// U11.L01

const PARK_MESSAGE = ["Estamos en el parque.", "Mi hermano come un helado.", "Los niños caminan con el perro.", "¿Vas?"];

const L01: Lesson = {
  id: "U11.L01",
  slug: "u11-l01",
  title: "Quién y qué: sujeto y predicado",
  profile: "GR",
  minutes: "7–9",
  objective: "Find the subject (who or what the sentence is about) and the predicate in new sentences, even when the subject isn't written.",
  version: "1",
  after: ["U10.L14"],
  activities: [
    {
      id: "U11.L01.a01",
      kind: "explain",
      step: 1,
      title: "Two parts",
      concepts: ["G114"],
      blocks: [
        {
          kind: "text",
          text: "A sentence has two parts. The *sujeto* (subject) is who or what the sentence is about. The *predicado* (predicate) is what we say about it, and it always contains a verb. To find the subject, find the verb first and ask *¿quién?* or *¿qué?*: *Mi hermana vive en Puebla* → who lives? *mi hermana*.",
        },
        {
          kind: "examples",
          items: [
            { es: "Los niños | comen tacos.", en: "who eats? los niños" },
            { es: "El café | está frío.", en: "the subject can be a thing" },
            { es: "(Nosotros) | Vivimos en Toluca.", en: "not written: the ending says it" },
            { es: "Mi hermana vive · Mis hermanas viven", en: "subject and verb match" },
          ],
        },
        { kind: "text", text: "A subject that isn't written is normal in Spanish, not a mistake. For a thing, you usually don't say *él* or *ella*: *Es un libro*, not *Él es un libro*." },
        { kind: "note", text: "Two new terms, *sujeto* and *predicado*. You can use the idea even if you forget the names." },
      ],
    },
    pick("U11.L01.a02", "G114", "*Los niños comen tacos.* The subject is…", ["los niños", "tacos", "comen"], 0, "Who eats? *los niños*. *Tacos* is what they eat.", {
      wrong: { 1: { feedback: "*Tacos* is what they eat. Who eats? *los niños*.", tag: "sujeto-complemento" } },
    }),
    check("U11.L01.a03", "G114", "*El café está frío.* The subject is…", ["el café", "frío", "está"], 0, "What is cold? *el café*: a subject can be a thing."),
    check("U11.L01.a04", "G114", "*Mis hermanas ___ en Puebla.*", ["viven", "vive"], 0, "*Mis hermanas* is plural: *viven*.", { wrong: { 1: subjectVerb("*Mis hermanas* is plural: *viven*.") } }),
    build("U11.L01.a05", "G114", "Build the sentence: subject first, then the predicate.", ["Mi papá", "trabaja", "en un banco."], "*Mi papá | trabaja en un banco.*"),
    write("U11.L01.a06", "G114", "*Trabajamos aquí.* The subject isn't written: *escribe* it as a pronoun.", ["nosotros", "nosotras"], "*-amos* → *nosotros*.", { placeholder: "who" }),
    write("U11.L01.a07", "G114", "*¿Usted vive aquí?* *Escribe* the subject.", ["usted"], "Who lives? *usted*.", { placeholder: "who" }),
    write("U11.L01.a08", "G114", "*La farmacia está en la calle Juárez.* *Escribe* the subject.", ["la farmacia", "farmacia"], "What is on Juárez Street? *la farmacia*.", { placeholder: "who or what" }),
    write("U11.L01.a09", "G114", "*Tengo dos gatos.* The subject isn't written: *escribe* it as a pronoun.", ["yo"], "*tengo* → *yo*.", { placeholder: "who" }),
    write("U11.L01.a10", "G114", "*Mi hermano y yo comemos en casa.* *Escribe* the subject.", ["mi hermano y yo", "nosotros"], "Who eats? *mi hermano y yo* (= *nosotros*).", {
      wrong: [{ answer: "en casa", feedback: "That's where. Who eats? *mi hermano y yo*.", tag: "sujeto-complemento" }],
      placeholder: "who",
    }),
    own("U11.L01.a11", "G114", "Finish the sentence with your own predicate: *Mi mejor amigo…* (or *Mi mejor amiga…*)", "Mi mejor amigo vive en Chicago.", `^mi mejor amig[oa] (no )?${EL}( ${W})*$`, "One friend: a verb in the *él/ella* form (*vive, trabaja, es, tiene…*).", {
      wrong: [{ answer: "Mi mejor amigo vivo en Chicago.", ...subjectVerb("*Mi mejor amigo* → *vive*.") }, { answer: "Mi mejor amigo viven en Chicago.", ...subjectVerb("One friend → *vive*.") }],
      placeholder: "Mi mejor amigo…",
    }),
    own("U11.L01.a12", "G114", "Now: *Las tiendas…*", "Las tiendas abren a las nueve.", `^las tiendas (no )?${ELLOS}( ${W})*$`, "Several shops: a verb in the *ellos* form (*abren, venden, son, están…*).", {
      wrong: [{ answer: "Las tiendas abre temprano.", ...subjectVerb("*Las tiendas* is plural: *abren*.") }],
      placeholder: "Las tiendas…",
    }),
    {
      id: "U11.L01.a13",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G114",
      direction: "receptiva",
      skill: "Le",
      prompt: "A message from your friend Paco. Who is eating ice cream? *Escribe* it in Spanish.",
      scene: { kind: "sign", style: "cafe", lines: PARK_MESSAGE, caption: "Paco, 5:10 p.m." },
      answers: ["su hermano", "el hermano de Paco", "mi hermano", "el hermano", "su hermano de Paco"],
      placeholder: "who",
      explanation: "*Mi hermano come un helado*: Paco's brother (*su hermano*).",
    },
    {
      id: "U11.L01.a14",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G114",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same message. *Estamos en el parque*: who is *estamos*? *Escribe* the pronoun.",
      scene: { kind: "sign", style: "cafe", lines: PARK_MESSAGE, caption: "Paco, 5:10 p.m." },
      answers: ["nosotros", "nosotras"],
      placeholder: "who",
      explanation: "*-amos* → *nosotros*: Paco and the people with him.",
    },
    {
      id: "U11.L01.a15",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G114",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same message. Who is walking with the dog? *Escribe* it in Spanish.",
      scene: { kind: "sign", style: "cafe", lines: PARK_MESSAGE, caption: "Paco, 5:10 p.m." },
      answers: ["los niños", "ellos"],
      placeholder: "who",
      explanation: "*Los niños caminan con el perro.*",
    },
    wrapup("U11.L01.a16", ["Subject: who or what the sentence is about. Predicate: what we say about it, with the verb.", "Find the verb, then ask *¿quién?* or *¿qué?*. The subject can be unwritten."], ["Next: word order."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L02

const L02: Lesson = {
  id: "U11.L02",
  slug: "u11-l02",
  title: "El orden de las palabras",
  profile: "GR",
  minutes: "7–9",
  objective: "Write statements with subject – verb – the rest, and recognize Spanish's normal variations.",
  version: "1",
  after: ["U11.L01"],
  activities: [
    {
      id: "U11.L02.a01",
      kind: "explain",
      step: 1,
      title: "What moves and what doesn't",
      concepts: ["G116"],
      blocks: [
        { kind: "text", text: "The usual order is like English: subject – verb – the rest. *Ana toma café.* Spanish is more flexible in three ways:" },
        {
          kind: "examples",
          items: [
            { es: "Tomo café.", en: "the subject can disappear" },
            { es: "Llega el camión.", en: "it can come after the verb (the bus is coming)" },
            { es: "Hoy trabajo en casa. = Trabajo en casa hoy.", en: "a time or place can start the sentence" },
          ],
        },
        { kind: "text", text: "Some things don't move: the article stays before its noun, and the adjective stays next to its noun, usually after it: *Mi hermano tiene un perro negro* (not *un negro perro*). After *ser* or *estar*, the adjective goes in the predicate: *El carro es rojo*. And *no* goes right before the verb (next lesson)." },
        { kind: "note", text: "*El camión* is the city bus in Mexico." },
      ],
    },
    build("U11.L02.a02", "G116", "Build the sentence.", ["Ana", "toma", "café."], "*Ana toma café*: subject – verb – the rest."),
    build("U11.L02.a03", "G116", "Build the sentence.", ["Mi hermano", "tiene", "un perro", "negro."], "*un perro negro*: the adjective after its noun."),
    check("U11.L02.a04", "G116", "*Hoy trabajo en casa* and *Trabajo en casa hoy*…", ["say the same thing", "mean different things"], 0, "A time word can start or end the sentence."),
    check("U11.L02.a05", "G116", "Which is right?", ["Mi hermano tiene un perro negro.", "Mi hermano tiene un negro perro.", "Mi hermano un perro negro tiene."], 0, "Verb after the subject; adjective after its noun.", {
      wrong: { 1: { feedback: "The colour goes after its noun: *un perro negro*.", tag: "posicion-adj" }, 2: { feedback: "The verb doesn't go last: *Mi hermano tiene un perro negro*.", tag: "orden-verbo" } },
    }),
    pick("U11.L02.a06", "G116", "*Llega el camión* means…", ["The bus is coming.", "I'm coming by bus."], 0, "The subject (*el camión*) after the verb: normal in Spanish."),
    write("U11.L02.a07", "G116", "A picture: your mom buys fruit at the market. *Escribe* the sentence (start with *Mi mamá*).", ["Mi mamá compra fruta en el mercado."], "*Mi mamá | compra fruta en el mercado.*", {
      wrong: [{ answer: "Mi mamá fruta compra en el mercado.", feedback: "The verb comes after the subject: *Mi mamá compra fruta…*", tag: "orden-verbo" }],
      placeholder: "Mi mamá…",
    }),
    write("U11.L02.a08", "G116", "A picture: a girl is eating an ice cream. *Escribe* the sentence.", ["Una niña come un helado.", "La niña come un helado."], "*Una niña come un helado.*", {
      wrong: [{ answer: "Una niña un helado come.", feedback: "The verb doesn't go last: *Una niña come un helado*.", tag: "orden-verbo" }],
      placeholder: "Una niña…",
    }),
    write("U11.L02.a09", "G116", "Start with the time word: *Trabajo en casa hoy.*", ["Hoy trabajo en casa."], "*Hoy trabajo en casa.*", { placeholder: "Hoy…" }),
    write("U11.L02.a10", "G116", "Start with the time: *Como con mi familia los sábados.*", ["Los sábados como con mi familia."], "*Los sábados como con mi familia.*", { placeholder: "Los sábados…" }),
    write("U11.L02.a11", "G116", "A picture of the park: two men are walking. *Escribe* the sentence.", ["Dos señores caminan.", "Dos hombres caminan."], "*Dos señores caminan.*", {
      wrong: [{ answer: "Dos señores camina.", ...subjectVerb("Two men: *caminan*.") }],
      placeholder: "Dos señores…",
    }),
    own("U11.L02.a12", "G116", "Same park: a young man is reading. *Escribe* the sentence.", "Un muchacho lee.", `^(un|el) (muchacho|joven|chavo|señor|hombre) lee( un libro)?( en el parque)?$`, "*Un muchacho lee.*", { placeholder: "Un muchacho…" }),
    own("U11.L02.a13", "G116", "About you: something you do on Saturdays, starting with *Los sábados…*", "Los sábados camino en el parque.", `^los s[aá]bados (yo )?(no )?${YO}( ${W})*$`, "*Los sábados* + a verb in the *yo* form.", {
      wrong: [{ answer: "Los sábados yo café tomo.", feedback: "The verb before the rest: *Los sábados tomo café*.", tag: "orden-verbo" }],
      placeholder: "Los sábados…",
    }),
    wrapup("U11.L02.a14", ["Subject – verb – the rest; the subject can disappear or come after the verb; time words can start the sentence.", "Articles and adjectives stay with their noun."], ["Next: *no*."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L03

const L03: Lesson = {
  id: "U11.L03",
  slug: "u11-l03",
  title: "No: oraciones negativas",
  profile: "GR",
  minutes: "6–8",
  objective: "Make a sentence negative with no before the verb, answer No, no…, and use nunca before the verb.",
  version: "1",
  after: ["U11.L02"],
  activities: [
    {
      id: "U11.L03.a01",
      kind: "explain",
      step: 1,
      title: "No goes right before the verb",
      concepts: ["G17", CARD.no, CARD.nunca],
      blocks: [
        { kind: "text", text: "To make a sentence negative, put *no* right before the verb. Spanish has no word like *don't* or *doesn't*: *No trabajo los lunes. Ana no come carne.*" },
        {
          kind: "dialogue",
          lines: [
            { who: "Vecino", es: "¿Hablas inglés?", en: "Do you speak English?" },
            { who: "Tú", es: "No, no hablo inglés.", en: "No, I don't speak English." },
          ],
        },
        { kind: "text", text: "The first *no* answers the question; the second makes the sentence negative. *Nunca* (never) goes before the verb, instead of *no*: *Nunca tomo café.*" },
        { kind: "note", text: "Spanish often uses two negative words together: *No tomo café nunca. No quiero nada.* That's correct Spanish, not a mistake; you'll learn how it works later. *Nada* alone is an answer: *—¿Qué quieres? —Nada, gracias.* *La carne* is meat." },
      ],
    },
    check("U11.L03.a02", "G17", "Which is right?", ["No trabajo los lunes.", "Trabajo no los lunes.", "Yo trabajo no los lunes."], 0, "*no* right before the verb.", {
      wrong: { 1: noPlace("*no* goes before the verb: *No trabajo*."), 2: noPlace("*no* goes before the verb: *Yo no trabajo*.") },
    }),
    check("U11.L03.a03", "G17", "*—¿Tienes carro?* “No, I don't.”", ["No, no tengo carro.", "No, tengo carro."], 0, "Two *no*'s: the answer, then the negative sentence.", {
      wrong: { 1: { feedback: "That says “No, I have a car”. Add the second *no*: *No, no tengo carro*.", tag: "no-respuesta" } },
    }),
    pick("U11.L03.a04", "G17", "*No quiero nada* is…", ["correct Spanish: I don't want anything", "a mistake: two negatives"], 0, "Two negative words together are normal in Spanish."),
    build("U11.L03.a05", "G17", "Build: “I don't have a dog.”", ["Yo", "no", "tengo", "perro."], "*Yo no tengo perro*: *no* after the subject, right before the verb."),
    write("U11.L03.a06", "G17", "Make it negative: *Vivo en Monterrey.*", ["No vivo en Monterrey.", "Yo no vivo en Monterrey."], "*No vivo en Monterrey.*", {
      wrong: [{ answer: "Vivo no en Monterrey.", ...noPlace("*no* before the verb: *No vivo…*") }],
      placeholder: "No…",
    }),
    write("U11.L03.a07", "G17", "Make it negative: *Mi hermano tiene carro.*", ["Mi hermano no tiene carro."], "*Mi hermano no tiene carro.*", {
      wrong: [{ answer: "No mi hermano tiene carro.", ...noPlace("*no* right before the verb: *Mi hermano no tiene carro*.") }, { answer: "Mi hermano tiene no carro.", ...noPlace("*no* before the verb: *no tiene*.") }],
      placeholder: "Mi hermano…",
    }),
    write("U11.L03.a08", "G17", "Make it negative: *Somos de aquí.*", ["No somos de aquí.", "Nosotros no somos de aquí."], "*No somos de aquí.*", { placeholder: "No…" }),
    write("U11.L03.a09", "G17", "*¿Hablas francés?* Answer no, with a full sentence.", ["No, no hablo francés."], "*No, no hablo francés.*", {
      wrong: [{ answer: "No, hablo francés.", feedback: "That says you *do* speak it. *No, no hablo francés.*", tag: "no-respuesta" }],
      placeholder: "No, …",
    }),
    write("U11.L03.a10", "G17", "*¿Usted trabaja aquí?* Answer no, with a full sentence.", ["No, no trabajo aquí."], "*No, no trabajo aquí.*", {
      wrong: [{ answer: "No, trabajo aquí.", feedback: "That says you *do* work here. *No, no trabajo aquí.*", tag: "no-respuesta" }, { answer: "No, no trabaja aquí.", ...subjectVerb("About yourself: *trabajo*.") }],
      placeholder: "No, …",
    }),
    write("U11.L03.a11", "G17", "“I never drink coffee.” *Escribe* it with *nunca*.", ["Nunca tomo café.", "Yo nunca tomo café.", "No tomo café nunca."], "*Nunca tomo café* (or *No tomo café nunca*).", {
      wrong: [{ answer: "Nunca no tomo café.", feedback: "*Nunca* replaces *no* before the verb: *Nunca tomo café*.", tag: "nunca-no" }],
      placeholder: "Nunca…",
    }),
    own("U11.L03.a12", "G17", "True for you: something you don't do. *Escribe* it with *No…*", "No como carne.", `^(yo )?no ${YO}( ${W})*$`, "*No* + a verb in the *yo* form.", {
      wrong: [{ answer: "Como no carne.", ...noPlace("*no* before the verb: *No como carne*.") }],
      placeholder: "No…",
    }),
    own("U11.L03.a13", "G17", "Something you never do, with *nunca*.", "Nunca escucho música en la noche.", `^(yo )?nunca ${YO}( ${W})*$`, "*Nunca* + a verb in the *yo* form.", { placeholder: "Nunca…" }),
    turn(
      "U11.L03.a14",
      "G17",
      "You're looking for a roommate. On your card, write two things you don't do or never do.",
      "No tengo perro. Nunca escucho música en la noche.",
      `^(yo )?(no|nunca) ${YO}( ${W})*[.,!]? (y )?(yo )?(no|nunca) ${YO}( ${W})*$`,
      "*No tengo perro. Nunca…*",
      { skill: "Es", placeholder: "No… Nunca…" },
    ),
    wrapup("U11.L03.a15", ["*no* right before the verb; *No, no…* to answer.", "*Nunca* before the verb. *No quiero nada* is correct Spanish."], ["Next: yes/no questions."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L04

const L04: Lesson = {
  id: "U11.L04",
  slug: "u11-l04",
  title: "¿Sí o no? Preguntas cerradas",
  profile: "GR",
  minutes: "7–9",
  objective: "Ask and answer yes/no questions, written with ¿ ? and with the voice going up.",
  version: "1",
  after: ["U11.L03"],
  activities: [
    {
      id: "U11.L04.a01",
      kind: "explain",
      step: 1,
      title: "Same words, different melody",
      concepts: ["G16", "F28", CARD.verdad],
      blocks: [
        { kind: "text", text: "A yes/no question can use exactly the same words as a statement. What changes is the melody, because your voice goes up at the end, and, in writing, the marks ¿ ?. Spanish has no *do* or *does* for questions: *¿Tienes hermanos?*" },
        {
          kind: "examples",
          items: [
            { es: "¿Ana vive aquí? · ¿Vive Ana aquí? · ¿Vive aquí Ana?", en: "all three are correct" },
            { es: "Sí. · Sí, tengo dos. · No, no tengo.", en: "short answers" },
            { es: "Vives en el centro, ¿verdad? · …, ¿no?", en: "checking something you think is true" },
            { es: "Y tú, ¿tienes hermanos?", en: "¿ opens where the question starts" },
          ],
        },
        { kind: "note", text: "*abierto/cerrado*: open/closed. *¿Hay wifi?* is a yes/no question too." },
      ],
    },
    pick("U11.L04.a02", "G16", "To turn *Tienes hermanos* into a question, you need…", ["¿ ? in writing, and the voice going up", "a word for “do”"], 0, "No “do”: *¿Tienes hermanos?*"),
    check("U11.L04.a03", "G16", "Which is right?", ["¿Ana vive aquí?", "¿Hace Ana vive aquí?"], 0, "No “do” in Spanish.", { wrong: { 1: { feedback: "No “do” in Spanish: *¿Ana vive aquí?*", tag: "calco-do" } } }),
    check("U11.L04.a04", "G16", "Where does ¿ go?", ["Y tú, ¿tienes hermanos?", "¿Y tú, tienes hermanos?"], 0, "¿ opens where the question starts.", { wrong: { 1: { feedback: "¿ opens where the question starts: *Y tú, ¿tienes…?*", tag: "signos" } } }),
    tiles("U11.L04.a15", "G16", "Turn *Usted vive aquí.* into a question with the tiles.", ["¿Vive", "usted", "aquí?"], "*¿Vive usted aquí?* The signs and the rising voice make it a question; the verb often comes first."),
    write("U11.L04.a05", "G16", "Your new neighbour, an older man: ask if he has a car (*usted*).", ["¿Tiene carro?", "¿Usted tiene carro?", "¿Tiene usted carro?", "¿Tiene un carro?", "¿Usted tiene un carro?", "¿Tiene usted un carro?"], "*¿Tiene carro?*", {
      wrong: [{ answer: "¿Tienes carro?", ...tuUsted("An older neighbour: *usted*, *¿Tiene carro?*") }],
      placeholder: "¿…?",
    }),
    write("U11.L04.a06", "G16", "Ask him if he speaks English.", ["¿Habla inglés?", "¿Usted habla inglés?", "¿Habla usted inglés?"], "*¿Habla inglés?*", {
      wrong: [{ answer: "¿Hace usted habla inglés?", feedback: "No “do” in Spanish: *¿Habla usted inglés?*", tag: "calco-do" }, { answer: "¿Hablas inglés?", ...tuUsted("*usted*: *¿Habla inglés?*") }],
      placeholder: "¿…?",
    }),
    write("U11.L04.a07", "G16", "Ask him if he works nearby (*cerca*).", ["¿Trabaja cerca?", "¿Usted trabaja cerca?", "¿Trabaja usted cerca?", "¿Trabaja aquí cerca?"], "*¿Trabaja cerca?*", { placeholder: "¿…?" }),
    write("U11.L04.a08", "G16", "To a friend, checking what you think: “You live downtown, right?”", ["Vives en el centro, ¿verdad?", "Vives en el centro, ¿no?"], "*Vives en el centro, ¿verdad?*", { placeholder: "…, ¿verdad?" }),
    write("U11.L04.a09", "G16", "Ask: “Is the pharmacy open?”", ["¿Está abierta la farmacia?", "¿La farmacia está abierta?"], "*¿Está abierta la farmacia?*", {
      wrong: [{ answer: "¿Es abierta la farmacia?", ...serEstar("Open now: *está abierta*.") }, { answer: "¿Está abierto la farmacia?", ...agree("*La farmacia*: *abierta*.") }],
      placeholder: "¿…?",
    }),
    own("U11.L04.a10", "G16", "*¿Tienes hijos?* Answer with *sí* or *no* and a sentence.", "No, no tengo hijos.", `^(s[ií][.,!]? (yo )?tengo ${NUMBER} ${W}|no[.,!]? (yo )?no tengo ${W})$`, "*Sí, tengo dos.* / *No, no tengo hijos.*", {
      wrong: [{ answer: "No, tengo hijos.", feedback: "That says you *have* children. *No, no tengo hijos.*", tag: "no-respuesta" }],
      placeholder: "Sí, … / No, no…",
    }),
    own("U11.L04.a11", "G16", "*¿Eres de México?* Answer truthfully.", "No, no soy de México. Soy de Canadá.", `^(s[ií][.,!]? ((yo )?soy de ${WORDS}|soy mexican[oa])|no[.,!]? (yo )?no soy de m[eé]xico([.,!]? (yo )?soy de ${WORDS})?)$`, "*Sí, soy de…* / *No, no soy de México.*", { placeholder: "Sí, … / No, no…" }),
    turn("U11.L04.a12", "G16", "Guess who: six people in a picture. Ask whether the mystery person is tall.", "¿Es alto?", `^¿?es (alt[oa]|alto o alta|alta o alto)\\??$`, "*¿Es alto?* / *¿Es alta?*: *ser* for what someone is like.", {
      wrong: [{ answer: "¿Está alto?", ...serEstar("What someone is like: *¿Es alto?*") }],
      placeholder: "¿…?",
    }),
    turn("U11.L04.a13", "G16", "Then ask whether the person has a dog.", "¿Tiene un perro?", `^¿?tiene (un )?perro\\??$`, "*¿Tiene un perro?*", { placeholder: "¿…?" }),
    sayIt("U11.L04.a16", "G16", "Ask a new friend, out loud, whether they have brothers or sisters. Make your voice go up at the end.", "¿Tienes hermanos?", ["melody"], "The same words as *Tienes hermanos.*, with the voice going up at the end."),
    wrapup("U11.L04.a14", ["Yes/no questions: same words, ¿ ?, voice up. No “do”.", "*…, ¿verdad?* / *…, ¿no?* to check."], ["Next: question words: *qué, quién, dónde…*"]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L05

const L05: Lesson = {
  id: "U11.L05",
  slug: "u11-l05",
  title: "Qué, quién, dónde, cuándo, cómo, cuánto, por qué",
  profile: "GR",
  minutes: "9–11",
  objective: "Ask information questions with marked question words and the verb in the right place, and tell por qué from porque.",
  version: "1",
  after: ["U11.L04"],
  activities: [
    {
      id: "U11.L05.a01",
      kind: "explain",
      step: 1,
      title: "Question word, then the verb",
      concepts: ["G16", "F40", CARD.porque],
      blocks: [
        { kind: "text", text: "Question words go first, and the verb usually comes right after: *¿Dónde vive Ana?* (not *¿Dónde Ana vive?*). When they ask, question words always have an accent mark." },
        {
          kind: "examples",
          items: [
            { es: "¿Qué haces?", en: "what" },
            { es: "¿Quién es ella? · ¿Quiénes son?", en: "who" },
            { es: "¿Dónde está el baño?", en: "where" },
            { es: "¿Cuándo trabajas?", en: "when" },
            { es: "¿Cómo estás?", en: "how" },
            { es: "¿Cuánto es? · ¿Cuántos hermanos? · ¿Cuántas hermanas?", en: "how much · how many (it agrees)" },
            { es: "—¿Por qué estudias español? —Porque vivo en México.", en: "why · because" },
          ],
        },
        { kind: "text", text: "*¿Por qué?* (two words, accent) asks why. *Porque* (one word, no accent) means *because* and answers. A preposition goes in front: *¿De dónde eres? ¿Con quién vives?* (English puts it at the end: *Who do you live with?*). Questions with a question word usually go **down** at the end." },
        { kind: "note", text: "*¿Cuál es tu número?* and *¿Cuál es tu nombre?* are useful set phrases. For a name, Spanish says *¿Cómo te llamas?* or *¿Cuál es tu nombre?*, not *¿Cómo es tu nombre?*" },
      ],
    },
    pick("U11.L05.a02", "G16", "*—En Querétaro.* What was the question?", ["¿Dónde vives?", "¿Cuándo trabajas?", "¿Quién es?"], 0, "A place answers *¿dónde?*"),
    check("U11.L05.a03", "F40", "*—¿___ vives? —En Querétaro.*", ["Dónde", "Donde", "Cuándo"], 0, "Asking: *¿Dónde?*, with the mark.", {
      wrong: { 1: { feedback: "When it asks, it takes the mark: *¿Dónde?*", tag: "tilde-interrogativo" } },
    }),
    check("U11.L05.a04", "G16", "Which is right?", ["¿Dónde vive Ana?", "¿Dónde Ana vive?"], 0, "Question word, then the verb.", { wrong: { 1: questionOrder("The verb right after the question word: *¿Dónde vive Ana?*") } }),
    check("U11.L05.a05", "G16", "*—¿___ estudias español? —___ vivo en México.*", ["Por qué · Porque", "Porque · Por qué", "Por qué · Por qué"], 0, "*¿Por qué?* asks; *porque* answers.", {
      wrong: { 1: whyBecause("Asking: *¿Por qué?* (two words). Answering: *Porque*."), 2: whyBecause("The answer uses *porque*, one word.") },
    }),
    check("U11.L05.a06", "G16", "*¿___ hermanas tienes?*", ["Cuántas", "Cuántos"], 0, "*hermanas* is feminine plural: *cuántas*.", { wrong: { 1: agree("*hermanas*: *¿Cuántas?*") } }),
    ask("U11.L05.a07", "G16", "*—¿…? —Me llamo Rosa.* *Escribe* the question (*tú*).", ["¿Cómo te llamas?", "¿Cuál es tu nombre?"], "*¿Cómo te llamas?*", {
      wrong: [{ answer: "¿Cómo es tu nombre?", feedback: "Spanish says *¿Cómo te llamas?* or *¿Cuál es tu nombre?*", tag: "calco-nombre" }],
    }),
    ask("U11.L05.a08", "G16", "*—¿…? —Vivo en la colonia Roma.* *Escribe* the question (*tú*).", ["¿Dónde vives?", "¿En qué colonia vives?", "¿Dónde vives tú?"], "*¿Dónde vives?*", {
      wrong: [{ answer: "¿Dónde tú vives?", ...questionOrder("The verb right after the question word: *¿Dónde vives (tú)?*") }],
    }),
    ask("U11.L05.a09", "G16", "*—¿…? —Trabajo los lunes.* *Escribe* the question (*tú*).", ["¿Cuándo trabajas?", "¿Qué días trabajas?"], "*¿Cuándo trabajas?*"),
    ask("U11.L05.a10", "G16", "Your friend is studying on a Sunday. *—¿…? —Porque tengo un examen.* Ask why.", ["¿Por qué estudias?", "¿Por qué estudias hoy?"], "*¿Por qué estudias?*: two words, with the mark.", {
      wrong: [{ answer: "¿Porque estudias?", ...whyBecause("Asking why: *¿Por qué…?*, two words.") }, { answer: "¿Porque estudias hoy?", ...whyBecause("Asking why: *¿Por qué…?*, two words.") }],
    }),
    ask("U11.L05.a11", "G16", "*—¿…? —Tengo tres hermanos.* *Escribe* the question (*tú*).", ["¿Cuántos hermanos tienes?"], "*¿Cuántos hermanos tienes?*", {
      wrong: [{ answer: "¿Cuántas hermanos tienes?", ...agree("*hermanos*: *¿Cuántos?*") }],
    }),
    ask("U11.L05.a12", "G16", "An older person: ask “Where are you from?”", ["¿De dónde es usted?", "¿De dónde es?"], "*¿De dónde es usted?*: the preposition goes in front.", {
      wrong: [{ answer: "¿Dónde es usted de?", ...questionOrder("The preposition goes in front: *¿De dónde es usted?*") }],
      listen: { text: "¿De dónde es usted?", prompt: "*Escucha* the question and *escríbela*, with its marks.", note: "Natural pace; the voice falls at the end." },
    }),
    own(
      "U11.L05.a13",
      "G16",
      "A question of your own to get to know a classmate (*tú*), with a question word.",
      "¿Dónde trabajas?",
      `^¿?(qué|dónde|cuándo|cómo|cuántos|cuántas|cuánto|quién|por qué|de dónde|con quién)( ${W}){1,5}\\??$`,
      "*¿Dónde trabajas? ¿Cuántos hermanos tienes?*: the question word with its mark, then the verb.",
      { placeholder: "¿…?" },
    ),
    ask("U11.L05.a14", "G16", "You're the receptionist at a language school. Ask the new student which neighbourhood she lives in (*usted*).", ["¿En qué colonia vive?", "¿En qué colonia vive usted?", "¿Dónde vive?", "¿Dónde vive usted?"], "*¿En qué colonia vive?*", {
      activityType: "EC",
      step: 6,
      skill: "In",
      wrong: [{ answer: "¿Dónde vives?", ...tuUsted("At the desk, *usted*: *¿Dónde vive?*") }],
    }),
    ask("U11.L05.a15", "G16", "And ask why she's studying Spanish (*usted*).", ["¿Por qué estudia español?", "¿Por qué estudia usted español?"], "*¿Por qué estudia español?*", {
      activityType: "EC",
      step: 6,
      skill: "In",
      wrong: [{ answer: "¿Porque estudia español?", ...whyBecause("Asking: *¿Por qué…?*, two words.") }, { answer: "¿Por qué estudias español?", ...tuUsted("At the desk, *usted*: *¿Por qué estudia…?*") }],
    }),
    wrapup("U11.L05.a16", ["Question word (with its mark), then the verb: *¿Dónde vive Ana?*", "*¿Por qué?* asks; *porque* answers.", "*¿De dónde…? ¿Con quién…?*: preposition in front."], ["Next: numbers from 11 to 100."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L06

const VOICEMAIL = ["Hola, habla Lupe.", "Mi número es:", "cincuenta y cinco, cuarenta y dos,", "diecisiete, noventa, sesenta y tres.", "Gracias."];

const L06: Lesson = {
  id: "U11.L06",
  slug: "u11-l06",
  title: "Del 11 al 100",
  profile: "PE",
  minutes: "8–10",
  objective: "Understand and write the numbers 11 to 100 in phone numbers, prices and amounts.",
  version: "1",
  after: ["U11.L05"],
  activities: [
    {
      id: "U11.L06.a01",
      kind: "explain",
      step: 1,
      title: "Three groups",
      concepts: ["G21", "F42", CARD.quince, CARD.veinte, CARD.cien],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "once, doce, trece, catorce, quince", en: "11–15: their own words" },
            { es: "dieciséis, diecisiete, dieciocho, diecinueve", en: "16–19: one word" },
            { es: "veinte, veintiuno, veintidós, veintitrés… veintinueve", en: "20–29: one word" },
            { es: "treinta y uno, cuarenta y cinco, noventa y nueve", en: "from 31: three words" },
            { es: "treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien", en: "the tens; cien is exactly 100" },
          ],
        },
        { kind: "text", text: "Accent marks: *dieciséis, veintidós, veintitrés, veintiséis* (stress on the last syllable, ending in *-s*). Before a noun, *uno* becomes *un* or *una*: *veintiún pesos, veintiuna personas, treinta y un días*." },
        { kind: "text", text: "Phone numbers in Mexico have 10 digits and are usually said in pairs: *55 12 34 56 78* → *cincuenta y cinco, doce, treinta y cuatro, cincuenta y seis, setenta y ocho*. A pair that starts with zero is *cero cinco*. You'll also hear other groupings, and digit by digit." },
        { kind: "note", text: "Careful pairs: *sesenta* (60) / *setenta* (70), *quince* (15) / *cincuenta* (50). *Son cuarenta y cinco pesos*: forty-five pesos." },
      ],
    },
    pick("U11.L06.a02", "G21", "*sesenta* is…", ["60", "70", "16"], 0, "*sesenta* 60, *setenta* 70."),
    pick("U11.L06.a03", "G21", "*quince* is…", ["15", "50", "5"], 0, "*quince* 15, *cincuenta* 50."),
    check("U11.L06.a04", "F42", "16 in words:", ["dieciséis", "dieziséis", "diez y seis"], 0, "*dieciséis*: one word, with *c* and the mark.", {
      wrong: { 1: { feedback: "*dieci-*, with *c*: *dieciséis*.", tag: "numero-dieci-veinti" }, 2: { feedback: "One word today: *dieciséis*.", tag: "numero-dieci-veinti" } },
    }),
    check("U11.L06.a05", "F42", "32 in words:", ["treinta y dos", "treintaidós", "treinta dos"], 0, "From 31: three words, *treinta y dos*.", {
      wrong: { 1: { feedback: "From 31, three words: *treinta y dos*.", tag: "numero-dieci-veinti" }, 2: { feedback: "With *y*: *treinta y dos*.", tag: "numero-dieci-veinti" } },
    }),
    bank("U11.L06.a16", "G21", "With support: 47 = *cuarenta ___ siete*", ["más", "y", "e"], 1, "From 31 on, tens and units are joined with *y*: *cuarenta y siete*."),
    inWords("U11.L06.a06", "14", ["catorce"], CARD.catorce, "*catorce*."),
    inWords("U11.L06.a07", "22", ["veintidós"], "G21", "*veintidós*: one word, with the mark.", {
      wrong: [{ answer: "veinte y dos", feedback: "One word today: *veintidós*.", tag: "numero-dieci-veinti" }],
    }),
    inWords("U11.L06.a08", "45", ["cuarenta y cinco"], CARD.cuarenta, "*cuarenta y cinco*."),
    inWords("U11.L06.a09", "67", ["sesenta y siete"], CARD.sesenta, "*sesenta y siete*: 60 is *sesenta*.", {
      wrong: [{ answer: "setenta y siete", feedback: "That's 77. 67 is *sesenta y siete*.", tag: "sesenta-setenta" }],
    }),
    inWords("U11.L06.a10", "100", ["cien"], CARD.cien, "Exactly 100: *cien*.", { wrong: [{ answer: "ciento", feedback: "Exactly 100 is *cien*.", tag: "cien-ciento" }] }),
    write("U11.L06.a11", "G21", "*Escribe* in words: 21 days (*días*).", ["veintiún días"], "*veintiún días*: *uno* → *un* before a masculine noun.", {
      wrong: [{ answer: "veintiuno días", feedback: "Before a noun: *veintiún días*.", tag: "veintiun" }],
      placeholder: "… días",
    }),
    write("U11.L06.a12", "G21", "A receipt: *Tortillas $18*. *Escribe* the price in words.", ["dieciocho pesos", "dieciocho"], "*dieciocho pesos*.", { placeholder: "… pesos" }),
    inWords("U11.L06.a13", "78", ["setenta y ocho"], CARD.setenta, "*setenta y ocho*: a pair from a phone number.", {
      wrong: [{ answer: "sesenta y ocho", feedback: "That's 68. 78 is *setenta y ocho*.", tag: "sesenta-setenta" }],
    }),
    {
      id: "U11.L06.a14",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G21",
      direction: "receptiva",
      skill: "Le",
      prompt: "A message from Lupe, written out. *Escribe* her number in figures.",
      scene: { kind: "sign", style: "cafe", lines: VOICEMAIL, caption: "Recado." },
      answers: ["55 42 17 90 63", "5542179063", "55-42-17-90-63", "55 4217 9063"],
      placeholder: "55 …",
      explanation: "*55 42 17 90 63*: read in pairs.",
    },
    wrapup("U11.L06.a15", ["11–15 own words; 16–29 one word; from 31 three words; *cien* = 100.", "*veintiún pesos*; phone numbers in pairs."], ["Next: *hay*."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L07

const QUANT = `(un|una|unos|unas|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|mucho|mucha|muchos|muchas|\\d+)`;
/** After hay: anything but a definite article or a possessive. */
const AFTER_HAY = `(?!(el|la|los|las|mi|mis|tu|tus|su|sus) )${WORDS}`;

const L07: Lesson = {
  id: "U11.L07",
  slug: "u11-l07",
  title: "Hay: decir qué existe",
  profile: "GR",
  minutes: "7–9",
  objective: "Say and ask what there is in a place with hay + un/una, a number, mucho, or a noun without an article.",
  version: "1",
  after: ["U11.L06"],
  activities: [
    {
      id: "U11.L07.a01",
      kind: "explain",
      step: 1,
      title: "Hay never changes",
      concepts: ["G20", CARD.hay],
      blocks: [
        { kind: "text", text: "*Hay* means *there is* and *there are*. It never changes: *Hay un baño. Hay dos baños.* Use it to say that something exists somewhere, usually when you mention it for the first time." },
        {
          kind: "examples",
          items: [
            { es: "Hay una mesa y cuatro sillas.", en: "un/una, or a number" },
            { es: "Hay mucha gente en el mercado.", en: "mucho, mucha, muchos, muchas" },
            { es: "Hay tortillas. Hay agua.", en: "no article" },
            { es: "¿Hay una farmacia por aquí?", en: "asking" },
            { es: "No hay leche. No hay farmacias cerca.", en: "after no hay, usually no article" },
          ],
        },
        { kind: "text", text: "With *el, la, los, las*, with *mi/tu/su* or with a name, Spanish uses something else (next two lessons)." },
        { kind: "note", text: "*La colonia*: your neighbourhood, the everyday word in Mexico. *Por aquí*: around here." },
      ],
    },
    check("U11.L07.a02", "G20", "Which is right?", ["Hay dos baños.", "Hayn dos baños.", "Están dos baños."], 0, "*Hay* never changes.", {
      wrong: { 1: { feedback: "*Hay* never changes: *Hay dos baños*.", tag: "hay-invariable" }, 2: hayEsta("To say something exists: *Hay dos baños*.") },
    }),
    check("U11.L07.a03", "G20", "Which is right?", ["Hay una farmacia aquí.", "Es una farmacia aquí.", "Tiene una farmacia aquí."], 0, "Exists here: *hay*.", {
      wrong: { 1: { feedback: "To say something exists: *Hay una farmacia aquí*.", tag: "hay-ser" }, 2: { feedback: "To say something exists: *Hay…*", tag: "hay-tener" } },
    }),
    check("U11.L07.a04", "G20", "*No hay ___.*", ["leche", "la leche"], 0, "After *no hay*, usually no article.", { wrong: { 1: { feedback: "After *hay*, no *el/la*: *No hay leche*.", tag: "hay-articulo" } } }),
    build("U11.L07.a05", "G20", "Build the sentence.", ["En la cocina", "hay", "una mesa."], "*En la cocina hay una mesa.*"),
    write("U11.L07.a06", "G20", "“There are four chairs in the kitchen.”", ["Hay cuatro sillas en la cocina.", "En la cocina hay cuatro sillas."], "*Hay cuatro sillas en la cocina.*", {
      wrong: [{ answer: "Están cuatro sillas en la cocina.", ...hayEsta("To say they exist: *Hay cuatro sillas*.") }],
      placeholder: "Hay…",
    }),
    write("U11.L07.a07", "G20", "“There are a lot of people at the market.”", ["Hay mucha gente en el mercado.", "En el mercado hay mucha gente."], "*mucha gente*: *gente* is feminine singular.", {
      wrong: [{ answer: "Hay mucho gente en el mercado.", ...agree("*la gente*: *mucha gente*.") }, { answer: "Hay muchas gentes en el mercado.", ...agree("*gente* is singular: *mucha gente*.") }],
      placeholder: "Hay…",
    }),
    write("U11.L07.a08", "G20", "“There's no milk.”", ["No hay leche."], "*No hay leche.*", {
      wrong: [{ answer: "No hay la leche.", feedback: "After *no hay*, no article: *No hay leche*.", tag: "hay-articulo" }],
      placeholder: "No hay…",
    }),
    write("U11.L07.a09", "G20", "Ask: “Is there a pharmacy around here?”", ["¿Hay una farmacia por aquí?", "¿Hay farmacia por aquí?", "¿Hay una farmacia cerca?"], "*¿Hay una farmacia por aquí?*", { placeholder: "¿Hay…?" }),
    own("U11.L07.a10", "G20", "Your room: what is there? *Escribe* it with *Hay* + a number or *un/una* + the thing.", "En mi cuarto hay una cama y dos sillas.", `^(en mi cuarto )?hay ${QUANT} ${WORDS}( en mi cuarto)?$`, "*Hay una cama. Hay dos sillas.*", {
      wrong: [{ answer: "En mi cuarto hay la cama.", feedback: "After *hay*, no *el/la*: *Hay una cama*.", tag: "hay-articulo" }],
      placeholder: "En mi cuarto hay…",
    }),
    own("U11.L07.a11", "G20", "An apartment for rent: ask the owner a question with *¿Hay…?*", "¿Hay wifi?", `^¿?hay ${AFTER_HAY}\\??$`, "*¿Hay wifi? ¿Hay estacionamiento?*", { placeholder: "¿Hay…?" }),
    turn(
      "U11.L07.a12",
      "G20",
      "A friend is coming to visit your colonia. Tell them what there is nearby, and what there isn't: two sentences with *hay* and *no hay*.",
      "Hay un parque y dos tiendas. No hay metro.",
      `^((en mi colonia|cerca) )?(no )?hay ${AFTER_HAY}[.,!]? (y |pero )?((en mi colonia|cerca) )?(no )?hay ${AFTER_HAY}$`,
      "*Hay un parque y dos tiendas. No hay metro.*",
      { skill: "Es", placeholder: "Hay… No hay…" },
    ),
    wrapup("U11.L07.a13", ["*Hay* = there is / there are; it never changes.", "After *hay*: *un/una*, a number, *mucho*, or no article."], ["Next: where things are: *¿Dónde está?*"]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L08

const ROOM = ["Sobre la mesa: un celular.", "Debajo de la cama: unas llaves.", "Al lado de la puerta: una mochila."];

const L08: Lesson = {
  id: "U11.L08",
  slug: "u11-l08",
  title: "¿Dónde está? Ubicación y preposiciones",
  profile: "GR",
  minutes: "8–10",
  objective: "Ask and say where something or someone is, with estar and place words.",
  version: "1",
  after: ["U11.L07"],
  activities: [
    {
      id: "U11.L08.a01",
      kind: "explain",
      step: 1,
      title: "Estar + a place word",
      concepts: ["G22", "G24", CARD.sobre, CARD.debajoDe],
      blocks: [
        { kind: "text", text: "To say where something is, use *estar* + a place word: *El celular está en la mesa. Las llaves están en la mochila.*" },
        {
          kind: "examples",
          items: [
            { es: "en", en: "in, on, at: one word for all three" },
            { es: "sobre", en: "on, on top of" },
            { es: "debajo de", en: "under" },
            { es: "al lado de", en: "next to" },
            { es: "enfrente de", en: "in front of, across from" },
            { es: "cerca de · lejos de", en: "near · far from" },
          ],
        },
        { kind: "text", text: "Most end in *de*: *de* + *el* becomes *del*: *al lado del banco*. *De la* doesn't change. (The pronoun *él* never joins: *al lado de él*.)" },
        { kind: "text", text: "A map of the small words you know: *en* (where), *a* (where to: *voy al mercado*), *de* (from, and whose: *soy de Puebla*), *con* (with whom), *para* (for: *un café para Ana*)." },
        { kind: "note", text: "In Mexico you'll hear *arriba de* and *abajo de* a lot (*abajo de la cama*), and also *frente a*: all accepted. *La esquina*: the corner. *El centro*: downtown." },
      ],
    },
    pick("U11.L08.a02", "G22", "*debajo de* means…", ["under", "on top of", "next to"], 0, "*debajo de la cama*: under the bed."),
    check("U11.L08.a03", "G24", "*La farmacia está al lado ___ banco.*", ["del", "de el", "de la"], 0, "*de + el = del*.", { wrong: { 1: deEl("*de + el* join: *del banco*."), 2: { feedback: "*Banco* is masculine: *del banco*.", tag: "articulo-concordancia" } } }),
    check("U11.L08.a04", "G24", "*El mercado está cerca ___ escuela.*", ["de la", "del"], 0, "*de la* doesn't change.", { wrong: { 1: { feedback: "*Escuela* is feminine: *de la escuela*.", tag: "articulo-concordancia" } } }),
    check("U11.L08.a05", "G22", "Which is right?", ["El banco está al lado del parque.", "El banco es al lado del parque."], 0, "Where: *estar*.", { wrong: { 1: serEstar("Where something is: *está*.") } }),
    bank("U11.L08.a16", "G24", "*El banco está enfrente ___ parque.*", ["de la", "del", "de el"], 1, "*de + el* always joins: *del parque*.", { wrong: { 0: { feedback: "*parque* is masculine: *el parque*, so *del*.", tag: "del" }, 2: { feedback: "*de el* joins into *del*.", tag: "de-el" } } }),
    write("U11.L08.a06", "G22", "“The cat is under the chair.”", ["El gato está debajo de la silla."], "*El gato está debajo de la silla.*", {
      accepted: [{ answer: "El gato está abajo de la silla.", feedback: "Right: very common in Mexico. Also: *debajo de la silla*.", tag: "variante" }],
      wrong: [{ answer: "El gato está debajo la silla.", feedback: "Keep the *de*: *debajo de la silla*.", tag: "de-omitido" }],
      placeholder: "El gato…",
    }),
    write("U11.L08.a07", "G22", "“The phone is on the table.”", ["El celular está en la mesa.", "El celular está sobre la mesa.", "El celular está encima de la mesa."], "*El celular está en la mesa* (or *sobre la mesa*).", {
      accepted: [{ answer: "El celular está arriba de la mesa.", feedback: "Right: very common in Mexico. Also: *sobre la mesa*.", tag: "variante" }],
      placeholder: "El celular…",
    }),
    write("U11.L08.a08", "G24", "“The pharmacy is next to the bank.”", ["La farmacia está al lado del banco."], "*al lado del banco*.", {
      wrong: [{ answer: "La farmacia está al lado de el banco.", ...deEl("*de + el* join: *del banco*.") }, { answer: "La farmacia es al lado del banco.", ...serEstar("Where: *está*.") }],
      placeholder: "La farmacia…",
    }),
    write("U11.L08.a09", "G22", "“My house is far from downtown.”", ["Mi casa está lejos del centro."], "*lejos del centro*.", {
      wrong: [{ answer: "Mi casa está lejos de el centro.", ...deEl("*de + el* join: *del centro*.") }, { answer: "Mi casa es lejos del centro.", ...serEstar("Where: *está*.") }, { answer: "Mi casa está lejos el centro.", feedback: "Keep the *de*: *lejos del centro*.", tag: "de-omitido" }],
      placeholder: "Mi casa…",
    }),
    write("U11.L08.a10", "G22", "“The park is across from the church.”", ["El parque está enfrente de la iglesia.", "El parque está frente a la iglesia."], "*enfrente de la iglesia*.", { placeholder: "El parque…" }),
    write("U11.L08.a11", "G22", "“I'm at home.”", ["Estoy en casa."], "*Estoy en casa.*", {
      accepted: [{ answer: "Estoy en la casa.", feedback: "Right: common in Mexico. Also: *Estoy en casa*.", tag: "variante" }],
      wrong: [{ answer: "Estoy a casa.", feedback: "Where you are: *en*. *Estoy en casa*.", tag: "en-a" }],
      placeholder: "Estoy…",
    }),
    own("U11.L08.a12", "G22", "Your own home: where is it? *Mi casa está…* (near, far from, next to, across from…)", "Mi casa está cerca del parque.", `^mi (casa|depa|departamento) est[aá] ((cerca|lejos|al lado|enfrente|atr[aá]s|detr[aá]s) (de|del) ${WORDS}|(frente|junto) a ${WORDS}|en ${WORDS})$`, "*Mi casa está cerca del…* / *de la…*", {
      wrong: [{ answer: "Mi casa es cerca del parque.", ...serEstar("Where: *está*.") }],
      placeholder: "Mi casa está…",
    }),
    turn("U11.L08.a13", "G22", "Lost things. A friend writes: *¿Dónde está mi celular?* Look at the room and answer.", "Tu celular está en la mesa.", `^((tu|el) celular )?est[aá] (en|sobre|encima de|arriba de) la mesa$`, "*Está en la mesa* / *sobre la mesa*.", {
      scene: { kind: "sign", style: "cafe", lines: ROOM, caption: "Tu cuarto." },
      placeholder: "Está…",
    }),
    turn("U11.L08.a14", "G22", "*¿Y mis llaves?* Answer.", "Tus llaves están debajo de la cama.", `^((tus|las) llaves )?est[aá]n (debajo de|abajo de) la cama$`, "*Están debajo de la cama*: plural, *están*.", {
      scene: { kind: "sign", style: "cafe", lines: ROOM, caption: "Tu cuarto." },
      wrong: [{ answer: "Está debajo de la cama.", ...subjectVerb("*Las llaves* is plural: *están*.") }, { answer: "Tus llaves están debajo la cama.", feedback: "Keep the *de*: *debajo de la cama*.", tag: "de-omitido" }],
      placeholder: "Están…",
    }),
    wrapup("U11.L08.a15", ["*estar* + *en, sobre, debajo de, al lado de, enfrente de, cerca de, lejos de*.", "*de + el = del*."], ["Next: *hay* or *está*?"]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L09

const PLAN = ["Calle Hidalgo: un mercado y dos cafés.", "El mercado: enfrente del parque.", "La tiendita: al lado de la farmacia."];

const L09: Lesson = {
  id: "U11.L09",
  slug: "u11-l09",
  title: "¿Hay o está?",
  profile: "GR",
  minutes: "8–10",
  objective: "Choose between hay and está(n) by what you want to say and the word that follows.",
  version: "1",
  after: ["U11.L08"],
  activities: [
    {
      id: "U11.L09.a01",
      kind: "explain",
      step: 1,
      title: "Something new, or the thing we know",
      concepts: ["G20", CARD.tiendita],
      blocks: [
        { kind: "text", text: "Use *hay* to say that something exists, often as new information: *Hay un banco en la esquina.* Use *está* or *están* to say where a specific, known thing is: *El banco está en la esquina.*" },
        { kind: "text", text: "Quick test: after *hay* you'll find *un, una, unos, unas*, a number, *mucho*, or no article (*Hay pan*). With *el, la, los, las*, with *mi, tu, su*, or with a name, use *está/están*." },
        {
          kind: "examples",
          items: [
            { es: "¿Hay un banco por aquí?", en: "I don't know if there is one" },
            { es: "¿Dónde está el banco?", en: "I know there is one" },
            { es: "Hay una tiendita en la esquina. La tiendita está al lado de la farmacia." },
            { es: "—¿Hay baños? —Sí, están al fondo.", en: "at the back" },
            { es: "Ana está en la cocina.", en: "a name → está" },
          ],
        },
        { kind: "note", text: "*Hay* never changes; *está/están* agree with what you place. *La tiendita*: the small corner shop of a Mexican neighbourhood. *El cajero*: the ATM." },
      ],
    },
    check("U11.L09.a02", "G20", "*___ un banco en la esquina.*", ["Hay", "Está"], 0, "*un* → *hay*.", { wrong: { 1: hayEsta("After it comes *un*: *Hay un banco*.") } }),
    check("U11.L09.a03", "G20", "*El banco ___ en la esquina.*", ["está", "hay"], 0, "*El banco*, a known thing → *está*.", { wrong: { 1: hayEsta("*El banco* (with *el*) → *está*.") } }),
    check("U11.L09.a04", "G20", "*___ muchas personas en el parque.*", ["Hay", "Están"], 0, "*muchas* → *hay*.", { wrong: { 1: hayEsta("*muchas personas* → *Hay muchas personas*.") } }),
    check("U11.L09.a05", "G20", "*Ana ___ en la cocina.*", ["está", "hay"], 0, "A name → *está*.", { wrong: { 1: hayEsta("A name → *está*: *Ana está en la cocina*.") } }),
    write("U11.L09.a06", "G20", "Fix it: *Hay el baño allá.*", ["El baño está allá."], "*El baño* (with *el*) → *está*.", {
      wrong: [{ answer: "Hay el baño allá.", ...hayEsta("With *el*: *El baño está allá*.") }],
      placeholder: "El baño…",
    }),
    write("U11.L09.a07", "G20", "Fix it: *Está una farmacia cerca.*", ["Hay una farmacia cerca."], "*una* → *hay*.", {
      wrong: [{ answer: "Está una farmacia cerca.", ...hayEsta("With *una*: *Hay una farmacia cerca*.") }],
      placeholder: "Hay…",
    }),
    write("U11.L09.a08", "G20", "*___ tortillas en la mesa.* *Escribe* the missing word (*hay*, *está* or *están*).", ["Hay"], "No article → *hay*.", {
      wrong: [{ answer: "Están", ...hayEsta("No article: *Hay tortillas*.") }],
      placeholder: "hay / está / están",
    }),
    write("U11.L09.a09", "G20", "*Mis llaves ___ en la mochila.* *Escribe* the missing word.", ["están"], "*mis llaves* → *están*.", {
      wrong: [{ answer: "hay", ...hayEsta("*mis* → *están*.") }, { answer: "está", ...subjectVerb("Plural: *están*.") }],
      placeholder: "hay / está / están",
    }),
    write("U11.L09.a10", "G08", "*La tiendita ___ chica.* *Escribe* the missing verb (*es*, *está* or *hay*).", ["es"], "What it's like: *es*.", {
      wrong: [{ answer: "está", ...serEstar("What it's like: *es chica*.") }],
      placeholder: "es / está / hay",
    }),
    write("U11.L09.a11", "G20", "*La tiendita ___ al lado de la farmacia.* *Escribe* the missing verb.", ["está"], "Where a known thing is: *está*.", {
      wrong: [{ answer: "es", ...serEstar("Where: *está*.") }, { answer: "hay", ...hayEsta("*La tiendita* → *está*.") }],
      placeholder: "es / está / hay",
    }),
    own("U11.L09.a12", "G20", "A plan of a new neighbourhood. With *hay*: what is on Calle Hidalgo?", "En la calle Hidalgo hay un mercado y dos cafés.", `^(en la calle hidalgo )?hay (un mercado|dos caf[eé]s|un mercado y dos caf[eé]s|dos caf[eé]s y un mercado)( en la calle hidalgo)?$`, "*Hay un mercado y dos cafés.*", {
      scene: { kind: "sign", style: "street", lines: PLAN, caption: "Colonia Centro." },
      wrong: [{ answer: "En la calle Hidalgo están un mercado y dos cafés.", ...hayEsta("New information, with *un/dos*: *hay*.") }],
      placeholder: "Hay…",
    }),
    own("U11.L09.a13", "G20", "Same plan. With *está*: where is the market?", "El mercado está enfrente del parque.", `^el mercado est[aá] (enfrente del parque|frente al parque|en la calle hidalgo)$`, "*El mercado está enfrente del parque.*", {
      scene: { kind: "sign", style: "street", lines: PLAN, caption: "Colonia Centro." },
      wrong: [{ answer: "Hay el mercado enfrente del parque.", ...hayEsta("*El mercado* → *está*.") }],
      placeholder: "El mercado…",
    }),
    turn("U11.L09.a14", "G20", "A friend who just moved to your colonia asks: *¿Hay un cajero por aquí?* Answer: yes, at the corner.", "Sí, hay uno en la esquina.", `^s[ií][.,!]? hay (un cajero |uno )?en la esquina$`, "*Sí, hay uno en la esquina.*", {
      wrong: [{ answer: "Sí, está en la esquina.", feedback: "Right idea, but they don't know if one exists yet: *Sí, hay uno en la esquina*.", tag: "hay-esta" }],
      placeholder: "Sí, hay…",
    }),
    turn("U11.L09.a15", "G20", "Then: *¿Dónde está el mercado?* Answer: next to the church.", "Está al lado de la iglesia.", `^(el mercado )?est[aá] al lado de la iglesia$`, "*Está al lado de la iglesia.*", {
      wrong: [{ answer: "Hay al lado de la iglesia.", ...hayEsta("*El mercado*, a known thing → *Está al lado de la iglesia*.") }],
      placeholder: "Está…",
    }),
    wrapup("U11.L09.a16", ["*Hay* + *un/una*, number, *mucho*, no article: something exists.", "*El/la*, *mi/tu/su*, a name + *está/están*: where it is."], ["Next: age and whose: *Tengo 25 años; la casa de Ana*."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L10

const TREE = ["Tía Rosa: 42 años.", "Tío Beto: el carro rojo.", "Prima Sofía: la mochila verde."];

const L10: Lesson = {
  id: "U11.L10",
  slug: "u11-l10",
  title: "Tengo 25 años; la casa de Ana",
  profile: "GR",
  minutes: "8–10",
  objective: "Say and ask someone's age with tener, and say whose something is with de.",
  version: "1",
  after: ["U11.L09"],
  activities: [
    {
      id: "U11.L10.a01",
      kind: "explain",
      step: 1,
      title: "Having years, and belonging",
      concepts: ["G09", "G117", CARD.cuantosAnos],
      blocks: [
        { kind: "text", text: "In Spanish you *have* years: *Tengo veinticinco años* (literally, I have twenty-five years). Don't use *ser* or *estar* for age. *Años* needs its *ñ*; without it, it's a different word." },
        {
          kind: "dialogue",
          lines: [
            { who: "Ana", es: "¿Cuántos años tienes?", en: "How old are you?" },
            { who: "Luis", es: "Tengo veintiún años.", en: "I'm twenty-one." },
          ],
        },
        { kind: "text", text: "Spanish has no *'s*. To say *Ana's house*, say *the house of Ana*: *la casa de Ana*. First the thing, then *de*, then the owner. *De* + *el* = *del*: *el carro del maestro*." },
        { kind: "examples", items: [{ es: "—¿De quién es la mochila? —Es de Sofía.", en: "Whose backpack is it? It's Sofía's." }, { es: "—¿De quién son las llaves? —Son de mi mamá." }] },
        { kind: "note", text: "Answering just *Tengo 25* is natural in conversation, not a mistake." },
      ],
    },
    check("U11.L10.a02", "G09", "“I'm 25.”", ["Tengo veinticinco años.", "Soy veinticinco años.", "Estoy veinticinco años."], 0, "Age with *tener*.", {
      wrong: { 1: { feedback: "Age uses *tener*: *Tengo veinticinco años*.", tag: "edad-tener" }, 2: { feedback: "Age uses *tener*: *Tengo veinticinco años*.", tag: "edad-tener" } },
    }),
    check("U11.L10.a03", "G117", "“Ana's house”", ["la casa de Ana", "Ana casa", "la de Ana casa"], 0, "The thing, *de*, the owner.", {
      wrong: { 1: { feedback: "No *'s* in Spanish: *la casa de Ana*.", tag: "posesion-de" }, 2: { feedback: "The thing first: *la casa de Ana*.", tag: "posesion-de" } },
    }),
    check("U11.L10.a04", "G24", "*el carro ___ maestro*", ["del", "de el"], 0, "*de + el = del*.", { wrong: { 1: deEl("*de + el* join: *del maestro*.") } }),
    bank("U11.L10.a16", "G117", "In the office, the laptop belongs to Sofía: *Es la computadora ___ Sofía.*", ["de", "del", "de la"], 0, "Before a name, just *de*: *la computadora de Sofía*."),
    write("U11.L10.a05", "G09", "Ask a friend: “How old are you?”", ["¿Cuántos años tienes?"], "*¿Cuántos años tienes?*", {
      wrong: [{ answer: "¿Cuántos años eres?", feedback: "Age uses *tener*: *¿Cuántos años tienes?*", tag: "edad-tener" }, { answer: "¿Cuántos anos tienes?", feedback: "*años* needs its *ñ*.", tag: "anos" }],
      placeholder: "¿Cuántos…?",
    }),
    write("U11.L10.a06", "G09", "“I'm 21.”", ["Tengo veintiún años.", "Tengo 21 años.", "Tengo veintiuno.", "Tengo 21."], "*Tengo veintiún años* (or just *Tengo veintiuno*).", {
      wrong: [{ answer: "Tengo veintiuno años.", feedback: "Before *años*: *veintiún años*.", tag: "veintiun" }, { answer: "Soy veintiuno.", feedback: "Age uses *tener*: *Tengo veintiuno*.", tag: "edad-tener" }, { answer: "Tengo veintiún anos.", feedback: "*años* needs its *ñ*.", tag: "anos" }],
      placeholder: "Tengo…",
    }),
    write("U11.L10.a07", "G09", "Doña Rosa's son is eight. *Escribe* it with *tener*.", ["El hijo de Doña Rosa tiene ocho años.", "Su hijo tiene ocho años.", "Tiene ocho años.", "El hijo de Doña Rosa tiene 8 años."], "*El hijo de Doña Rosa tiene ocho años.*", {
      wrong: [{ answer: "El hijo de Doña Rosa es ocho años.", feedback: "Age uses *tener*.", tag: "edad-tener" }],
      placeholder: "El hijo de…",
    }),
    write("U11.L10.a08", "G117", "“It's my sister's phone.”", ["Es el celular de mi hermana."], "*el celular de mi hermana*.", {
      wrong: [{ answer: "Es mi hermana celular.", feedback: "The thing, *de*, the owner: *el celular de mi hermana*.", tag: "posesion-de" }],
      placeholder: "Es el celular…",
    }),
    write("U11.L10.a09", "G117", "Ask: “Whose backpack is it?”", ["¿De quién es la mochila?", "¿De quién es esta mochila?"], "*¿De quién es la mochila?*", {
      wrong: [{ answer: "¿Quién es la mochila?", feedback: "Whose: *¿De quién es…?*", tag: "de-quien" }],
      placeholder: "¿De quién…?",
    }),
    write("U11.L10.a10", "G117", "“The keys are my mom's.”", ["Las llaves son de mi mamá.", "Son de mi mamá."], "*Las llaves son de mi mamá.*", {
      wrong: [{ answer: "Las llaves es de mi mamá.", ...subjectVerb("*Las llaves*: *son*.") }],
      placeholder: "Las llaves…",
    }),
    write("U11.L10.a11", "G24", "“The teacher's car” (the teacher is a man).", ["el carro del maestro", "el coche del maestro"], "*el carro del maestro*.", {
      wrong: [{ answer: "el carro de el maestro", ...deEl("*de + el* join: *del maestro*.") }],
      placeholder: "el carro…",
    }),
    own("U11.L10.a12", "G09", "A family card. *Escribe* Aunt Rosa's age.", "Mi tía Rosa tiene cuarenta y dos años.", `^((mi )?t[ií]a rosa |ella )?tiene (cuarenta y dos|42) años$`, "*Mi tía Rosa tiene cuarenta y dos años.*", {
      scene: { kind: "sign", style: "cafe", lines: TREE, caption: "La familia de Ana." },
      wrong: [{ answer: "Mi tía Rosa es cuarenta y dos años.", feedback: "Age uses *tener*.", tag: "edad-tener" }],
      placeholder: "Mi tía Rosa…",
    }),
    own("U11.L10.a13", "G117", "Same card: whose is the red car?", "El carro rojo es de mi tío Beto.", `^(el carro rojo )?es (de (mi )?t[ií]o beto|del t[ií]o beto|de beto)$`, "*El carro rojo es de mi tío Beto* (or *del tío Beto*).", {
      scene: { kind: "sign", style: "cafe", lines: TREE, caption: "La familia de Ana." },
      wrong: [{ answer: "El carro rojo es de el tío Beto.", ...deEl("*de + el* join: *del tío Beto*.") }],
      placeholder: "El carro rojo…",
    }),
    turn("U11.L10.a14", "G117", "Lost and found at the office. A colleague asks: *¿De quién es la mochila verde?* The card says it's Sofía's.", "Es de Sofía.", `^((la mochila verde|la mochila) )?es de (sof[ií]a|tu prima sof[ií]a|la prima sof[ií]a)$`, "*Es de Sofía.*", {
      scene: { kind: "sign", style: "cafe", lines: TREE, caption: "La familia de Ana." },
      wrong: [{ answer: "Es Sofía.", feedback: "Whose: *Es de Sofía*.", tag: "posesion-de" }],
      placeholder: "Es de…",
    }),
    wrapup("U11.L10.a15", ["Age: *tener … años*, *¿Cuántos años tienes?*", "Whose: the thing + *de* + the owner; *del*; *¿De quién es?*"], ["Next: *mi, tu, su, nuestro*."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L11

const L11: Lesson = {
  id: "U11.L11",
  slug: "u11-l11",
  title: "Mi, tu, su, nuestro",
  profile: "GR",
  minutes: "8–10",
  objective: "Use my, your, his/her/their and our with the right agreement, and make su clear when it isn't.",
  version: "1",
  after: ["U11.L10"],
  activities: [
    {
      id: "U11.L11.a01",
      kind: "explain",
      step: 1,
      title: "It matches the thing, not the owner",
      concepts: ["G18", CARD.mi, CARD.tu, CARD.su, CARD.nuestro],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "mi, mis", en: "my" },
            { es: "tu, tus", en: "your (tú)" },
            { es: "su, sus", en: "his, her, its, your (usted), their, your (ustedes)" },
            { es: "nuestro, nuestra, nuestros, nuestras", en: "our" },
          ],
        },
        { kind: "text", text: "The possessive matches the thing, not the owner: *mis hermanas*, *nuestra casa* (even if *we* are all men). *Tu* (your) has no accent mark; *tú* (you) does. The possessive takes the article's place: *mi casa*, not *la mi casa*." },
        { kind: "text", text: "*Su* can mean many things. Usually the context makes it clear. When it doesn't, use *de* + the person: *su casa* → *la casa de él / de ella / de usted / de ellos*." },
        { kind: "note", text: "In Mexico, *su* is strongly linked with *usted*, so for “his” or “her” people often say *de él, de ella*. *El esposo, la esposa*: husband, wife. In Spain, *vuestro* (to recognize only)." },
      ],
    },
    check("U11.L11.a02", "G18", "*___ hermanas viven en Puebla.* (my)", ["Mis", "Mi"], 0, "*hermanas* is plural: *mis*.", { wrong: { 1: possessive("Plural thing: *mis hermanas*.") } }),
    check("U11.L11.a03", "G18", "*___ casa es chica.* (our)", ["Nuestra", "Nuestro"], 0, "*casa* is feminine: *nuestra*.", { wrong: { 1: possessive("It matches *casa*: *nuestra casa*.") } }),
    check("U11.L11.a04", "G18", "To a friend (*tú*): “your phone”", ["tu celular", "tú celular", "su celular"], 0, "*tu* (your), no mark.", {
      wrong: { 1: { feedback: "“Your” has no mark: *tu celular*. *Tú* is “you”.", tag: "tilde-tu" }, 2: tuUsted("A friend: *tu celular*.") },
    }),
    pick("U11.L11.a05", "G18", "*Señora, ¿es su cartera?* Here *su* means…", ["your (usted)", "his", "their"], 0, "Talking to *la señora* with *usted*: *su* = your."),
    bank("U11.L11.a16", "G18", "*___ hijos estudian en Puebla.* (Ana's: her children)", ["Su", "Sus", "Tus"], 1, "*hijos* is plural, so *sus*: it matches the thing, not the owner.", { wrong: { 0: { feedback: "Several children: *sus*.", tag: "posesivo-numero" }, 2: { feedback: "*tus* is *your* (tú).", tag: "posesivo-persona" } } }),
    write("U11.L11.a06", "G18", "“My brother lives in Puebla.”", ["Mi hermano vive en Puebla."], "*Mi hermano vive en Puebla.*", {
      wrong: [{ answer: "El mi hermano vive en Puebla.", feedback: "The possessive replaces the article: *Mi hermano…*", tag: "posesivo-articulo" }],
      placeholder: "Mi hermano…",
    }),
    write("U11.L11.a07", "G18", "Ask a friend: “Do your parents speak English?”", ["¿Tus papás hablan inglés?", "¿Tus padres hablan inglés?"], "*¿Tus papás hablan inglés?*", {
      wrong: [{ answer: "¿Tu papás hablan inglés?", ...possessive("Plural: *tus papás*.") }, { answer: "¿Sus papás hablan inglés?", ...tuUsted("A friend: *tus papás*.") }],
      placeholder: "¿Tus…?",
    }),
    write("U11.L11.a08", "G18", "“Our house is small.”", ["Nuestra casa es chica.", "Nuestra casa es pequeña."], "*Nuestra casa es chica.*", {
      wrong: [{ answer: "Nuestro casa es chica.", ...possessive("It matches *casa*: *nuestra*.") }],
      placeholder: "Nuestra…",
    }),
    write("U11.L11.a09", "G18", "“Their children study here.”", ["Sus hijos estudian aquí."], "*Sus hijos estudian aquí.*", {
      wrong: [{ answer: "Su hijos estudian aquí.", ...possessive("Plural thing: *sus hijos*.") }],
      placeholder: "Sus…",
    }),
    write("U11.L11.a10", "G18", "“Our dog is black.”", ["Nuestro perro es negro."], "*Nuestro perro es negro.*", {
      wrong: [{ answer: "Nuestra perro es negro.", ...possessive("It matches *perro*: *nuestro*.") }],
      placeholder: "Nuestro…",
    }),
    write("U11.L11.a11", "G18", "Make it clear: *Es su carro* (it's Luis's). Rewrite with *de él*.", ["Es el carro de él."], "*Es el carro de él*: *él* never joins with *de*.", {
      wrong: [{ answer: "Es el carro del.", feedback: "The pronoun *él* doesn't join: *de él*.", tag: "de-el" }],
      placeholder: "Es el carro…",
    }),
    write("U11.L11.a12", "G18", "Make it clear: *Es su casa* (it's Ana's). Rewrite with *de ella*.", ["Es la casa de ella."], "*Es la casa de ella.*", { placeholder: "Es la casa…" }),
    turn("U11.L11.a13", "G18", "A caption for a family photo: the woman is your cousin.", "Ella es mi prima.", `^(ella )?es mi prima$`, "*Ella es mi prima.*", {
      skill: "Es",
      wrong: [{ answer: "Ella es la mi prima.", feedback: "The possessive replaces the article: *mi prima*.", tag: "posesivo-articulo" }],
      placeholder: "Ella es…",
    }),
    turn("U11.L11.a14", "G18", "Next line of the caption: her husband is from Veracruz (use *su*).", "Su esposo es de Veracruz.", `^(su esposo|el esposo de ella|el esposo de mi prima) es de veracruz$`, "*Su esposo es de Veracruz.*", {
      skill: "Es",
      wrong: [{ answer: "Sus esposo es de Veracruz.", ...possessive("One husband: *su esposo*.") }],
      placeholder: "Su esposo…",
    }),
    wrapup("U11.L11.a15", ["*mi(s), tu(s), su(s), nuestro/a/os/as*: they match the thing.", "*su* unclear? *de él, de ella, de usted*."], ["Next: joining ideas: *y, o, pero, porque, también*."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L12

const L12: Lesson = {
  id: "U11.L12",
  slug: "u11-l12",
  title: "Y, o, pero, porque, también",
  profile: "GR",
  minutes: "8–10",
  objective: "Join two ideas with y, o, pero and porque, and add information with también.",
  version: "1",
  after: ["U11.L11"],
  activities: [
    {
      id: "U11.L12.a01",
      kind: "explain",
      step: 1,
      title: "Joining whole ideas",
      concepts: ["G112", "G27", CARD.porque, CARD.tambien],
      blocks: [
        { kind: "text", text: "In Unit 7 you joined words: *pan y café*. Now you join whole ideas: *Trabajo en un banco y estudio español.* *Y* adds, *o* gives a choice, *pero* shows a contrast, *porque* gives a reason." },
        {
          kind: "examples",
          items: [
            { es: "Vivo en Mérida, pero no soy de aquí." },
            { es: "¿Quieres agua o jugo?" },
            { es: "Estudio español porque trabajo en México." },
            { es: "Tengo un gato y también tengo un perro." },
            { es: "—Soy de Canadá. —¡Yo también!" },
          ],
        },
        { kind: "text", text: "*Porque* is one word with no accent mark; the question is *¿por qué?* *También* (too, also) goes before the verb or at the end: *Ana también trabaja aquí / Ana trabaja aquí también*. It only agrees with something positive (for negatives, *tampoco*, coming soon)." },
        { kind: "note", text: "*Y* becomes *e* before a word starting with the sound *i*: *español e inglés*. *O* becomes *u* before *o*: *siete u ocho* (to recognize). A comma usually goes before *pero*." },
      ],
    },
    check("U11.L12.a02", "G112", "*Vivo en Mérida, ___ no soy de aquí.*", ["pero", "porque", "o"], 0, "A contrast: *pero*."),
    check("U11.L12.a03", "G112", "*Estudio español ___ trabajo en México.*", ["porque", "por qué", "pero"], 0, "A reason: *porque*, one word.", { wrong: { 1: whyBecause("In an answer: *porque*, one word, no mark.") } }),
    pick("U11.L12.a04", "G112", "Before *inglés*, *y* becomes…", ["e", "u", "o"], 0, "*español e inglés*."),
    check("U11.L12.a05", "G27", "*—Soy de Canadá. —¡Yo ___!*", ["también", "pero"], 0, "Agreeing: *Yo también*."),
    bank("U11.L12.a16", "G112", "*No tomo café ___ no me gusta.*", ["pero", "porque", "y"], 1, "The second part is the reason: *porque*.", { wrong: { 0: { feedback: "*pero* adds a contrast; here you give a reason.", tag: "conector-ausente" } } }),
    write("U11.L12.a06", "G112", "Join with *y*: *Trabajo en un banco. Estudio español.*", ["Trabajo en un banco y estudio español."], "*…y estudio español.*", { placeholder: "Trabajo en un banco…" }),
    write("U11.L12.a07", "G112", "Join with *pero*: *Vivo en Mérida. No soy de aquí.*", ["Vivo en Mérida, pero no soy de aquí.", "Vivo en Mérida pero no soy de aquí."], "*Vivo en Mérida, pero no soy de aquí.*", { placeholder: "Vivo en Mérida…" }),
    write("U11.L12.a08", "G112", "Offer a friend a choice: water or juice?", ["¿Quieres agua o jugo?"], "*¿Quieres agua o jugo?*", { placeholder: "¿Quieres…?" }),
    write("U11.L12.a09", "G112", "“My sister speaks Spanish and English.”", ["Mi hermana habla español e inglés."], "*español e inglés*.", {
      accepted: [{ answer: "Mi hermana habla español y inglés.", feedback: "Right. Before *inglés*, *y* becomes *e*: *español e inglés*.", tag: "y-e" }],
      placeholder: "Mi hermana…",
    }),
    write("U11.L12.a10", "G27", "“I have a cat and I also have a dog.”", ["Tengo un gato y también tengo un perro.", "Tengo un gato y también un perro.", "Tengo un gato y un perro también."], "*…y también tengo un perro.*", { placeholder: "Tengo un gato…" }),
    own("U11.L12.a11", "G112", "Finish with your own reason: *Estudio español porque…*", "Estudio español porque vivo en México.", `^(yo )?estudio espa[ñn]ol porque ${WORDS}$`, "*porque* + your reason.", {
      wrong: [{ answer: "Estudio español por qué vivo en México.", ...whyBecause("In an answer: *porque*, one word.") }],
      placeholder: "Estudio español porque…",
    }),
    own("U11.L12.a12", "G112", "Finish: *Quiero un café, pero…*", "Quiero un café, pero no tengo dinero.", `^(yo )?quiero un caf[eé],? pero ${WORDS}$`, "*pero* + a contrast.", { placeholder: "Quiero un café, pero…" }),
    own("U11.L12.a13", "G112", "Finish: *Trabajo los lunes y…*", "Trabajo los lunes y estudio los martes.", `^(yo )?trabajo los lunes y ${WORDS}$`, "*y* + another idea.", { placeholder: "Trabajo los lunes y…" }),
    turn(
      "U11.L12.a14",
      "G112",
      "A new language-exchange partner writes. Answer both questions.",
      "Estudio español porque vivo en México. Trabajo y estudio.",
      `^((yo )?estudio espa[ñn]ol )?porque ${WORDS}[.,!]? (y )?(yo )?(trabajo|estudio|trabajo y estudio|estudio y trabajo)( ${WORDS})?$`,
      "*Porque…* answers *¿por qué?*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Marco", es: "¿Por qué estudias español? ¿Trabajas o estudias?", en: "Why are you studying Spanish? Do you work or study?" }] },
        wrong: [{ answer: "Por qué vivo en México. Trabajo.", ...whyBecause("In an answer: *porque*, one word.") }],
      },
    ),
    wrapup("U11.L12.a15", ["*y* (and), *o* (or), *pero* (but), *porque* (because), *también* (too).", "*e* before *i-*: *español e inglés*."], ["Next, after at least a day: the Unit 11 check."]),
  ],
};

// ---------------------------------------------------------------------------
// U11.L13 — unit check

const NEW_STREET = ["Calle Allende: una panadería y dos farmacias.", "La panadería: al lado del banco."];
const NEIGHBOURS = [
  { who: "Luisa", es: "Buenos días. ¿Usted es el nuevo vecino?", en: "" },
  { who: "Raúl", es: "Sí, me llamo Raúl. Vivo en el número doce.", en: "" },
  { who: "Luisa", es: "Mucho gusto. Yo vivo enfrente, en el catorce.", en: "" },
  { who: "Raúl", es: "¿Hay una farmacia por aquí?", en: "" },
  { who: "Luisa", es: "Sí, hay dos. Una está en la esquina.", en: "" },
  { who: "Raúl", es: "Gracias. Mis hijos tienen seis y nueve años.", en: "" },
].map(({ who, es }) => ({ who, es }));
const CARD_MARCO = ["Marco · 34 años", "La bicicleta azul: de Marco"];

const L13: Lesson = {
  id: "U11.L13",
  slug: "u11-l13",
  title: "Comprobación de la Unidad 11",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, with a new family moving into a new neighbourhood, what you can do with no, questions, numbers, hay and está, whose, and joining ideas.",
  version: "1",
  after: ["U11.L12"],
  spacedDays: 1,
  activities: [
    {
      id: "U11.L13.a01",
      kind: "explain",
      step: 1,
      title: "The Unit 11 check",
      concepts: [],
      blocks: [
        { kind: "text", text: "A family is moving into an apartment in a new neighbourhood. Numbers, questions, *no*, a street plan, a family card, a conversation between neighbours, and a short exchange with the new neighbour." },
        { kind: "note", text: "Nothing gets locked. The result tells you what to review. Your place is saved if you stop." },
      ],
    },
    inWords("U11.L13.a02", "76", ["setenta y seis"], CARD.setenta, "*setenta y seis*.", { wrong: [{ answer: "sesenta y seis", feedback: "That's 66. 76 is *setenta y seis*.", tag: "sesenta-setenta" }] }),
    inWords("U11.L13.a03", "26", ["veintiséis"], "G21", "*veintiséis*: one word, with the mark.", { wrong: [{ answer: "veinte y seis", feedback: "One word: *veintiséis*.", tag: "numero-dieci-veinti" }] }),
    ask("U11.L13.a04", "G16", "*—¿…? —Vivimos en Toluca.* Ask the family (*ustedes*).", ["¿Dónde viven?", "¿Dónde viven ustedes?"], "*¿Dónde viven?*", {
      wrong: [{ answer: "¿Dónde ustedes viven?", ...questionOrder("The verb right after the question word: *¿Dónde viven ustedes?*") }],
    }),
    ask("U11.L13.a05", "G16", "*—¿…? —Porque mi esposo trabaja aquí.* Ask the mother why she lives here (*usted*).", ["¿Por qué vive aquí?", "¿Por qué vive usted aquí?"], "*¿Por qué vive aquí?*", {
      wrong: [{ answer: "¿Porque vive aquí?", ...whyBecause("Asking: *¿Por qué…?*, two words.") }],
    }),
    write("U11.L13.a06", "G17", "Make it negative: *Los niños tienen perro.*", ["Los niños no tienen perro."], "*Los niños no tienen perro.*", {
      wrong: [{ answer: "No los niños tienen perro.", ...noPlace("*no* right before the verb.") }],
      placeholder: "Los niños…",
    }),
    write("U11.L13.a07", "G16", "Make it a question for the neighbour: *Usted trabaja en el centro.*", ["¿Usted trabaja en el centro?", "¿Trabaja usted en el centro?", "¿Trabaja en el centro?"], "*¿Trabaja usted en el centro?*", { placeholder: "¿…?" }),
    own("U11.L13.a08", "G20", "The new street plan. With *hay*: what is on Calle Allende?", "En la calle Allende hay una panadería y dos farmacias.", `^(en la calle allende )?hay (una panader[ií]a|dos farmacias|una panader[ií]a y dos farmacias|dos farmacias y una panader[ií]a)( en la calle allende)?$`, "*Hay una panadería y dos farmacias.*", {
      scene: { kind: "sign", style: "street", lines: NEW_STREET, caption: "Colonia Del Valle." },
      wrong: [{ answer: "En la calle Allende están una panadería y dos farmacias.", ...hayEsta("New information: *hay*.") }],
      placeholder: "Hay…",
    }),
    own("U11.L13.a09", "G22", "With *está*: where is the bakery (*la panadería*)?", "La panadería está al lado del banco.", `^(la panader[ií]a )?est[aá] al lado del banco$`, "*La panadería está al lado del banco.*", {
      scene: { kind: "sign", style: "street", lines: NEW_STREET, caption: "Colonia Del Valle." },
      wrong: [{ answer: "La panadería está al lado de el banco.", ...deEl("*de + el* join: *del banco*.") }, { answer: "Hay la panadería al lado del banco.", ...hayEsta("*La panadería* → *está*.") }],
      placeholder: "La panadería…",
    }),
    own("U11.L13.a10", "G09", "A card about the neighbour's son. *Escribe* Marco's age.", "Marco tiene treinta y cuatro años.", `^(marco |él |el )?tiene (treinta y cuatro|34) años$`, "*Marco tiene treinta y cuatro años.*", {
      scene: { kind: "sign", style: "cafe", lines: CARD_MARCO, caption: "Ficha." },
      wrong: [{ answer: "Marco es treinta y cuatro años.", feedback: "Age uses *tener*.", tag: "edad-tener" }],
      placeholder: "Marco…",
    }),
    own("U11.L13.a11", "G117", "Same card: whose is the blue bicycle?", "La bicicleta azul es de Marco.", `^(la bicicleta azul )?es de marco$`, "*La bicicleta azul es de Marco.*", {
      scene: { kind: "sign", style: "cafe", lines: CARD_MARCO, caption: "Ficha." },
      placeholder: "La bicicleta azul…",
    }),
    {
      id: "U11.L13.a12",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G20",
      direction: "receptiva",
      skill: "Le",
      prompt: "Read the conversation between neighbours. How many pharmacies are there nearby? *Escribe* the number in words.",
      scene: { kind: "dialogue", lines: NEIGHBOURS },
      answers: ["dos", "hay dos", "2"],
      placeholder: "…",
      explanation: "*Sí, hay dos.*",
    },
    {
      id: "U11.L13.a13",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G09",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same conversation. How old are Raúl's children? *Escribe* both numbers in words.",
      scene: { kind: "dialogue", lines: NEIGHBOURS },
      answers: ["seis y nueve", "seis y nueve años", "tienen seis y nueve años", "6 y 9"],
      placeholder: "… y …",
      explanation: "*Mis hijos tienen seis y nueve años.*",
    },
    turn(
      "U11.L13.a14",
      "G16",
      "The new neighbour asks: *¿Dónde trabaja usted?* Answer, and ask him the same question back.",
      "Trabajo en una escuela. ¿Y usted?",
      `^(yo )?(no )?trabajo( en ${WORDS})?[.,!]? ¿?(y usted[.,]? ¿?)?(dónde trabaja( usted)?|y usted)\\??$`,
      "*Trabajo en… ¿Y usted?* or *¿Dónde trabaja usted?*",
      { wrong: [{ answer: "Trabajo en una escuela. ¿Y tú?", ...tuUsted("The neighbour uses *usted*: *¿Y usted?*") }] },
    ),
    own(
      "U11.L13.a15",
      "G16",
      "Ask the neighbour a question of your own, with a question word (*usted*).",
      "¿Cuántos hijos tiene?",
      `^¿?(qué|dónde|cuándo|cómo|cuántos|cuántas|cuánto|quién|por qué|de dónde|con quién)( ${W}){1,5}\\??$`,
      "*¿Cuántos hijos tiene? ¿De dónde es usted?*: the question word with its mark.",
      { step: 6, activityType: "EC", skill: "In", placeholder: "¿…?" },
    ),
    wrapup("U11.L13.a16", ["*no*, questions (with marks), numbers to 100, *hay/está*, place words, whose, *mi/tu/su/nuestro*, *y/o/pero/porque/también*."], ["Next: Unit 12, your first sentences and your first short text about yourself."]),
  ],
};

export const UNIT_11: Unit = {
  id: "U11",
  slug: "u11",
  number: 11,
  level: "a1",
  course: "A1.1",
  title: "Patrones gramaticales fundamentales",
  english: "Building and changing sentences",
  purpose:
    "How a Spanish sentence is built and changed: say no, ask yes/no and question-word questions, count to 100, say what there is and where it is, whose it is, and join two ideas.",
  note: "Numbers and a few questions can be heard as dictation once their recordings are reviewed; until then they're read.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13],
};
