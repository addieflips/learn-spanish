// Unit 51 — Busco a alguien que (Course B2.1, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 51 (U51.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The subjunctive in relative clauses (G73): an antecedent the speaker
// doesn't know (*busco un depa que tenga terraza*), denies (*no hay nadie
// que sepa*) or asks about (*¿hay alguien que pueda…?*), against a known one
// in the indicative (*vivo en un depa que tiene terraza*). Then rental and
// job ads: reading them, writing one and answering one with *usted*.
// Mexican usage [V]: *el depa* (colloquial *departamento*), *el roomie*
// (frequent anglicism; *el compañero de cuarto*), *rentar, la renta*, *el
// camión* (bus), the Narvarte neighbourhood. Every business is invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CLITICS, SUBJ } from "./b1";
import { IND, RUBRIC_NOTE, noIndAfter, subjAfter, subjAfterN } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_51_CONTENT_KEY = "sobremesa-lesson-content-u51";

const CARD = {
  depa: "frases-avanzado-busco-a-alguien-que-busco-un-departamento-que-tenga-do",
  nadie: "frases-avanzado-busco-a-alguien-que-no-hay-nadie-que-sepa-la-respuesta",
  ingles: "frases-avanzado-busco-a-alguien-que-conoces-a-alguien-que-hable-ingles",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** A relative clause in the subjunctive: *que tenga, donde vendan*. */
const REL = "(que|donde)";
/** A denied antecedent: *nadie que, nada que, ningún camión que, no hay quien*. */
const DENIED = "(nadie que|nada que|ning[uú]n [a-záéíóúñü]+ que|ninguna [a-záéíóúñü]+ que|quien)";
/** What you're looking for, with an indefinite: *busco un depa…, ¿conoces a alguien…?* */
const SEEK = "(busco|buscamos|buscan|busca|necesito|necesitamos|quiero|queremos|se busca|se solicita|conoces|conocen|conoce|alguien conoce|alguien sabe de|saben de|hay alguien|hay alg[uú]n|hay alguna)";
/** No indicative after an unknown or denied antecedent (*busco a alguien que sabe, no hay nadie que cocina*). */
const NO_IND_UNKNOWN =
  `(?!.*${at(`(alguien|algo|nadie|nada|quien) que ${CLITICS}${IND}`)})` +
  `(?!.*${at(`${SEEK} (a )?(un|una|alg[uú]n|alguna|unos|unas)( [a-záéíóúñü]+){1,3} (que|donde) ${CLITICS}${IND}`)})`;
/** *Usted* throughout: none of the frequent *tú* forms. */
const NO_TU = "(?!.*(^|[ ¿¡,])(t[uú]|tienes|puedes|podr[ií]as|sabes|quieres|buscas|necesitas|te|ti|tus)(?=[ ,.;:!?]|$))";
/** A relative in the indicative or the past about one's own experience: *un café donde trabajé, que tiene…* */
const REL_KNOWN = `${REL} ${CLITICS}(${IND}|[a-záéíóúñü]+(é|í|ió|aste|iste|aron|ieron|aba|aban|ía|ían))`;
/** Offers in the indicative (what the ad gives). */
const OFFER = "(ofrecemos|ofrezco|ofrece|incluye|incluyen|incluimos|pagamos|pago|damos|doy|tenemos|tengo|hay|est[aá]|cuesta|son)";

const unknownInd = (answer: string, form: string) => ({
  answer,
  feedback: `You don't know it yet (or whether it exists): the subjunctive, *${form}*. Ask yourself: does it already exist, and do you know it?`,
  tag: "relativo-desconocido-indicativo",
});
const knownSubj = (answer: string, form: string) => ({
  answer,
  feedback: `This one exists and you know it: the indicative, *${form}*.`,
  tag: "relativo-conocido-subjuntivo",
});
const deniedInd = (answer: string, form: string) => ({
  answer,
  feedback: `You say it doesn't exist (*nadie, nada, ningún*): the subjunctive, *${form}*.`,
  tag: "negado-indicativo",
});

// ---------------------------------------------------------------------------
// U51.L01

const IDEAL = "Busco un depa que tenga mucha luz y que esté cerca del metro. Quiero un trabajo que me deje tiempo para estudiar. Necesito un roomie que sea ordenado y que no fume.";
const GROUP = "¿Alguien conoce un depa que se rente por la Narvarte, que acepte gatos y que no cueste más de ocho mil? ¡Gracias!";

const L01: Lesson = {
  id: "U51.L01",
  slug: "u51-l01",
  title: "Busco un depa que tenga",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the subjunctive in a relative clause when you don't know the thing or person yet.",
  version: "1",
  after: ["U50.L04"],
  activities: [
    {
      id: "U51.L01.a01",
      kind: "explain",
      step: 2,
      title: "¿Ya existe y lo conoces?",
      concepts: ["G73"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Tengo un vecino que habla japonés.", en: "he exists, I know him → indicative" },
            { es: "Busco a alguien que hable japonés.", en: "I don't know who (or if there is one) → subjunctive" },
            { es: "Necesito un depa que esté cerca del metro.", en: "a flat I haven't found → subjunctive" },
            { es: "Busco el libro que me prestaste.", en: "one specific book → indicative" },
            { es: "¿Conoces un lugar donde vendan tamales de verdad?", en: "*donde* works the same way" },
          ],
        },
        { kind: "text", text: "Pistas del subjuntivo: *busco, necesito, quiero, ¿conoces…?* con *un, una, alguien, algo*. Con *el, la* (algo concreto que ya conoces), indicativo. La *a* personal va con *alguien* (*busco a alguien que…*), pero no con una cosa (*busco un depa*)." },
        { kind: "text", text: "Vocabulario: *el depa* (departamento, coloquial), *amueblado*, *rentar, la renta*, *incluir los servicios*, *el compañero de cuarto* (en México también *el roomie*, del inglés)." },
        { kind: "note", text: "**In English:** a description of something you haven't found yet goes in the subjunctive: *que tenga* = that has (if there is one)." },
      ],
    },
    pick("U51.L01.a02", CARD.depa, "Ya vives ahí: «Vivo en un depa que ___ terraza.»", ["tiene", "tenga"], 0, "It exists and you know it: indicative.", {
      wrong: { 1: { feedback: "You live there, so it exists: *que tiene*.", tag: "relativo-conocido-subjuntivo" } },
    }),
    pick("U51.L01.a03", CARD.depa, "Todavía no lo encuentras: «Busco un depa que ___ terraza.»", ["tenga", "tiene"], 0, "You haven't found it: subjunctive.", {
      wrong: { 1: { feedback: "You don't know it yet: *que tenga*.", tag: "relativo-desconocido-indicativo" } },
    }),
    write("U51.L01.a04", "G73", "*Completa*: «Necesito un depa que ___ (estar) cerca del metro.»", ["esté"], "A flat you haven't found: *que esté*.", { activityType: "GU", placeholder: "el verbo", wrong: [unknownInd("está", "esté")] }),
    write("U51.L01.a05", "G73", "*Completa*: «Tengo un vecino que ___ (hablar) japonés.»", ["habla"], "He exists and you know him: *que habla*.", { placeholder: "el verbo", wrong: [knownSubj("hable", "habla")] }),
    write("U51.L01.a06", "G73", "*Completa*: «¿Conoces a alguien que ___ (arreglar) bicis?»", ["arregle"], "You don't know who: *que arregle*.", { placeholder: "el verbo", wrong: [unknownInd("arregla", "arregle")] }),
    write("U51.L01.a07", "G73", "*Completa*: «Busco el libro que me ___ (prestar, tú) la semana pasada.»", ["prestaste"], "One specific book, already lent: *que me prestaste*.", { placeholder: "el verbo", wrong: [knownSubj("prestes", "prestaste")] }),
    write("U51.L01.a08", "G73", "*Completa*: «Quiero un trabajo que me ___ (dejar) tiempo para estudiar.»", ["deje"], "A job you don't have yet: *que me deje*.", { placeholder: "el verbo", wrong: [unknownInd("deja", "deje")] }),
    write("U51.L01.a09", "G73", "*Completa*: «Mi roomie, que ___ (trabajar) de noche, casi nunca está.»", ["trabaja"], "Your roommate exists: *que trabaja*.", { placeholder: "el verbo", wrong: [knownSubj("trabaje", "trabaja")] }),
    write("U51.L01.a10", "G73", "*Completa*: «¿Conoces un lugar donde ___ (vender) tamales de verdad?»", ["vendan"], "A place you're looking for: *donde vendan*.", { placeholder: "el verbo", wrong: [unknownInd("venden", "vendan")] }),
    write("U51.L01.a11", "G73", "*Escribe* en español: «I need a roommate who doesn't smoke.»", ["Necesito un compañero de cuarto que no fume", "Necesito una compañera de cuarto que no fume", "Necesito un roomie que no fume"], "Someone you haven't found: *que no fume*.", {
      long: true,
      wrong: [unknownInd("Necesito un compañero de cuarto que no fuma", "que no fume"), unknownInd("Necesito un roomie que no fuma", "que no fume")],
    }),
    own(
      "U51.L01.a12",
      "G73",
      "*Describe* el depa, el trabajo y el compañero de cuarto ideales (*Busco…, Quiero…, Necesito…*).",
      IDEAL,
      `^${subjAfterN(3, REL)}${NO_IND_UNKNOWN}${notCopy(IDEAL)}${PARA}$`,
      "What counts: three descriptions of what you're looking for, each with *que* (or *donde*) + subjunctive.",
      { long: true },
    ),
    turn(
      "U51.L01.a13",
      "G73",
      "*Escribe* al grupo de tus amigos: «¿Alguien conoce…?» con tres requisitos.",
      GROUP,
      `^(?=.*${at("(alguien conoce|alguien sabe de|conocen|saben de|conoces|hay alguien)")})${subjAfterN(3, REL)}${NO_IND_UNKNOWN}${notCopy(GROUP)}${PARA}$`,
      "What counts: *¿Alguien conoce…?* (or *¿Conocen…?*) and three requirements with *que* + subjunctive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Los de la prepa", es: "Oigan, ¿qué onda? ¿Alguien necesita algo? Ya casi es quincena 😅" }] } },
    ),
    wrapup(
      "U51.L01.a14",
      ["Unknown or not yet found: *que* + subjunctive (*busco un depa que tenga…*).", "Known and specific: indicative (*vivo en un depa que tiene…*)."],
      ["Next: *no hay nadie que…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U51.L02

const FAMILY = "No hay nadie que cocine como mi abuela. No conozco a nadie que cuente chistes como mi tío. No hay ninguna ciudad que tenga tacos como los de Puebla. No hay nada que me guste más que una sobremesa larga.";
const COMPLAINT = "No hay nada que te pueda arreglar el día como un pan dulce. ¿Vamos por uno?";

const L02: Lesson = {
  id: "U51.L02",
  slug: "u51-l02",
  title: "No hay nadie que",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the subjunctive after something you deny exists (nadie, nada, ningún).",
  version: "1",
  after: ["U51.L01"],
  activities: [
    {
      id: "U51.L02.a01",
      kind: "explain",
      step: 2,
      title: "Si dices que no existe…",
      concepts: ["G73"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "No hay nadie que cocine como mi abuela.", en: "you deny it exists → subjunctive" },
            { es: "No conozco a nadie que viva allá.", en: "*nadie, nada, ningún* + *que* → subjunctive" },
            { es: "No hay ningún camión que llegue a esa hora.", en: "*el camión* = the bus (Mexico)" },
            { es: "¿Hay alguien que sepa inglés?", en: "a question: usually subjunctive" },
            { es: "Aquí no hay quien te entienda.", en: "a fixed phrase: nobody can understand you here" },
          ],
        },
        { kind: "text", text: "Si niegas que algo exista, la relativa va en **subjuntivo**. En una pregunta (*¿hay alguien que…?*) también, porque no sabes si existe. Con *pocos* también lo vas a ver: *hay pocos lugares que abran tan tarde*." },
        { kind: "note", text: "**In English:** *no hay nadie que sepa* = there's no one who knows. Affectionate exaggeration loves it: *no hay nadie que cocine como mi abuela*." },
      ],
    },
    pick("U51.L02.a02", CARD.nadie, "«No hay nadie que ___ la respuesta.»", ["sepa", "sabe"], 0, "Denied: subjunctive.", {
      wrong: { 1: { feedback: "*Nadie que* + subjunctive: *sepa*.", tag: "negado-indicativo" } },
    }),
    write("U51.L02.a03", "G73", "*Completa*: «No hay nadie que ___ (cocinar) como mi abuela.»", ["cocine"], "Denied: *que cocine*.", { activityType: "GU", placeholder: "el verbo", wrong: [deniedInd("cocina", "cocine")] }),
    write("U51.L02.a04", "G73", "*Completa*: «No conozco a nadie que ___ (vivir) en Mérida.»", ["viva"], "Denied: *que viva*.", { activityType: "GU", placeholder: "el verbo", wrong: [deniedInd("vive", "viva")] }),
    write("U51.L02.a05", "G73", "*Completa*: «No hay ningún camión que ___ (llegar) a esa hora.»", ["llegue"], "*Ningún camión que* + subjunctive: *llegue*.", { placeholder: "el verbo", wrong: [deniedInd("llega", "llegue")] }),
    write("U51.L02.a06", "G73", "*Completa*: «No hay nada que me ___ (gustar) más que una buena sobremesa.»", ["guste"], "*Nada que* + subjunctive: *guste*.", { placeholder: "el verbo", wrong: [deniedInd("gusta", "guste")] }),
    write("U51.L02.a07", "G73", "*Completa*: «Hay una tienda en la esquina que ___ (abrir) las 24 horas.»", ["abre"], "It exists, it's on your corner: *que abre*.", { placeholder: "el verbo", wrong: [knownSubj("abra", "abre")] }),
    write("U51.L02.a08", "G73", "*Completa*: «¿Hay alguien que ___ (poder) cuidar a mi perro el fin de semana?»", ["pueda"], "You don't know if there is anyone: *que pueda*.", { placeholder: "el verbo", wrong: [unknownInd("puede", "pueda")] }),
    write("U51.L02.a09", "G73", "*Completa*: «Busco a alguien que me ___ (ayudar) con la mudanza.»", ["ayude"], "Someone you haven't found: *que me ayude*.", { placeholder: "el verbo", wrong: [unknownInd("ayuda", "ayude")] }),
    write("U51.L02.a10", "G73", "*Completa*: «Mi hermano, que ___ (tener) camioneta, nos va a ayudar.»", ["tiene"], "Your brother exists: *que tiene*.", { placeholder: "el verbo", wrong: [knownSubj("tenga", "tiene")] }),
    own(
      "U51.L02.a11",
      "G73",
      "*Escribe* cuatro o cinco exageraciones cariñosas sobre tu familia o tu ciudad (*No hay nadie que…, No hay nada que…*).",
      FAMILY,
      `^${subjAfterN(4, DENIED)}${noIndAfter(DENIED)}${notCopy(FAMILY)}${PARA}$`,
      "What counts: at least four *nadie que, nada que, ningún… que* (or *no hay quien*) with the subjunctive.",
      { long: true },
    ),
    turn(
      "U51.L02.a12",
      "G73",
      "Tu amiga se queja. *Contéstale* con *No hay nada que…* (o *No hay nadie que…*).",
      COMPLAINT,
      `^(?=.*(${subjAfter(DENIED)}|${at(`${DENIED} ([a-záéíóúñü]+ ){1,3}(no )?${SUBJ}`)}))${noIndAfter(DENIED)}${notCopy(COMPLAINT)}${PARA}$`,
      "What counts: *nada que* or *nadie que* + subjunctive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Mariana", es: "Qué día tan pesado. Todo me salió mal y nadie me entiende. 😩" }] } },
    ),
    wrapup(
      "U51.L02.a13",
      ["Denied or asked about (*nadie que, nada que, ningún… que, ¿hay alguien que…?*): subjunctive.", "Known and real: indicative."],
      ["Next: reading rental and job ads."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U51.L03

const ADS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Anuncio 1 · Se renta cuarto", es: "Se renta cuarto amueblado en la colonia Narvarte, a dos cuadras del metro. Renta: 6,500 pesos al mes, servicios incluidos (luz, agua e internet). Depósito de un mes. Se busca roomie que no fume, que trabaje o estudie y que no tenga mascotas. Informes con Paola, por mensaje." },
    { who: "Anuncio 2 · Café Los Portales busca barista", es: "Indispensable: que tenga al menos un año de experiencia y disponibilidad los fines de semana. Deseable: que hable inglés. Ofrecemos sueldo base más propinas, prestaciones de ley y horario rotativo. Entrega tu solicitud en caja, de lunes a viernes." },
    { who: "Anuncio 3 · Se buscan voluntarios", es: "La asociación Manos al Barrio busca voluntarios que puedan dar clases de lectura a niños los sábados de 10 a 12. No se necesita experiencia: te capacitamos. Buscamos personas que sean pacientes y puntuales. Ofrecemos una constancia de horas de servicio." },
  ],
};
const RAMIRO = "Ramiro no sirve para el cuarto porque buscan a alguien que no fume y que no tenga mascotas, y él fuma y tiene un perro.";

const L03: Lesson = {
  id: "U51.L03",
  slug: "u51-l03",
  title: "Anuncios",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand rental and job ads: what they ask for, what they offer, and who they suit.",
  version: "1",
  after: ["U51.L02"],
  activities: [
    {
      id: "U51.L03.a01",
      kind: "explain",
      step: 1,
      title: "Lo que ofrecen y lo que piden",
      concepts: ["G73"],
      blocks: [
        { kind: "text", text: "Los anuncios ahorran palabras: *se busca, se renta, indispensable, deseable*. Separa lo que **ofrecen** (en indicativo: *ofrecemos, incluye*) de lo que **piden** (*que tenga, que hable*: subjuntivo, porque todavía no conocen a la persona)." },
        {
          kind: "examples",
          items: [
            { es: "indispensable · deseable", en: "required · a plus" },
            { es: "la disponibilidad · el horario rotativo", en: "availability · rotating shifts" },
            { es: "el sueldo base · las prestaciones (de ley)", en: "base pay · (statutory) benefits" },
            { es: "los servicios incluidos · el depósito", en: "utilities included · deposit" },
          ],
        },
        { kind: "note", text: "**In English:** answer the questions in Spanish or English: what counts is understanding." },
      ],
    },
    pick("U51.L03.a02", "G73", "Anuncio 2: «sueldo base más propinas». Esto es algo que el café…", ["ofrece", "pide"], 0, "*Ofrecemos sueldo base…*: it's what they give."),
    pick("U51.L03.a03", "G73", "Anuncio 1: «que no tenga mascotas». Esto es algo que Paola…", ["pide", "ofrece"], 0, "*Que no tenga* is a requirement: what she asks for."),
    read("U51.L03.a04", "G73", "*Lee los anuncios y contesta*: ¿cuánto cuesta el cuarto y qué incluye?", ADS, ["(6,?500|seis mil)", "(luz|agua|internet|servicio|electric|water|utilit|furnish|amueblad)"], "6,500 pesos al mes, con luz, agua e internet incluidos (y amueblado).", "*Renta: 6,500 pesos al mes, servicios incluidos.*"),
    read("U51.L03.a05", "G73", "*Contesta*: ¿quién **no** puede rentar el cuarto? Da dos casos.", ADS, ["(fum|smok|mascota|pet|perro|dog|gato|cat|no trabaj|no estudi|doesn't work|does not work|unemploy)"], "Alguien que fume o que tenga mascotas (o que no trabaje ni estudie).", "*Se busca roomie que no fume, que trabaje o estudie y que no tenga mascotas.*"),
    read("U51.L03.a06", "G73", "*Contesta*: ¿qué es indispensable para el puesto de barista?", ADS, ["(experiencia|experience|ano|year)", "(fin de semana|fines de semana|weekend|sabado|domingo|saturday|sunday|disponib|availab)"], "Un año de experiencia y disponibilidad los fines de semana.", "*Indispensable: que tenga al menos un año de experiencia y disponibilidad los fines de semana.*"),
    read("U51.L03.a07", "G73", "Lupita habla inglés, pero solo puede trabajar entre semana. ¿Le sirve el anuncio del café? ¿Por qué?", ADS, ["(no|not|doesn|isn|can't|cannot)", "(fin de semana|fines de semana|weekend|sabado|domingo|saturday|sunday|disponib|availab|entre semana|weekday)"], "No: piden disponibilidad los fines de semana. El inglés solo es deseable.", "*Indispensable: … disponibilidad los fines de semana. Deseable: que hable inglés.*"),
    read("U51.L03.a08", "G73", "Don Arturo es maestro jubilado, tiene los sábados libres y le encanta leer. ¿Qué anuncio le conviene?", ADS, ["(voluntari|volunteer|lectura|reading|leer|read|manos al barrio|clase|class|tercer|third|3|tres)"], "El de Manos al Barrio: clases de lectura los sábados.", "*Voluntarios que puedan dar clases de lectura a niños los sábados.*"),
    own(
      "U51.L03.a09",
      "G73",
      "Ramiro fuma y tiene un perro. *Explica* en una oración por qué no sirve para el cuarto (*No sirve porque buscan a alguien que…*).",
      RAMIRO,
      `^(?=.*${subjAfter("(alguien que|una persona que|un roomie que|una roomie que|personas que|gente que)")})${noIndAfter("(alguien que|una persona que|un roomie que|una roomie que|personas que|gente que)")}${notCopy(RAMIRO)}${PARA}$`,
      "What counts: what they're looking for, with *alguien que* + subjunctive (*que no fume*).",
      { long: true },
    ),
    wrapup(
      "U51.L03.a10",
      ["You separated what an ad offers (indicative) from what it asks for (*que* + subjunctive).", "Words you'll meet in ads: *indispensable, deseable, disponibilidad, prestaciones*."],
      ["Next: writing an ad and answering one."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U51.L04

const MY_AD = "Se busca maestro o maestra de guitarra para un grupo de vecinos de la colonia Roma. Buscamos a alguien que tenga paciencia con principiantes, que pueda dar clases los martes en la noche y que sepa leer partituras. Ofrecemos un pago de 400 pesos por clase y tenemos un salón con sillas y atriles en el edificio. Las clases son de una hora y el grupo es pequeño, de seis personas. Si le interesa, escriba a Sofía al número del edificio.";
const MY_REPLY = "Buenas tardes. Vi su anuncio en la puerta del Café Los Portales y me interesa el puesto de barista. Tengo dos años de experiencia en una cafetería que abre todos los días, donde preparé café de especialidad y atendí a muchos clientes. También trabajé en un restaurante que tenía turnos los fines de semana, así que tengo disponibilidad los sábados y domingos. Hablo inglés intermedio. Le dejo mi solicitud en caja. Quedo atento a su respuesta. Atentamente, Daniel Ruiz.";

const L04: Lesson = {
  id: "U51.L04",
  slug: "u51-l04",
  title: "Se busca",
  profile: "ES",
  minutes: "12–14",
  objective: "Write an ad looking for someone, and answer an ad introducing yourself with usted.",
  version: "1",
  after: ["U51.L03"],
  activities: [
    {
      id: "U51.L04.a01",
      kind: "explain",
      step: 4,
      title: "Un anuncio y una respuesta",
      concepts: ["G73"],
      blocks: [
        { kind: "text", text: "**El anuncio:** qué se busca (*Se busca…*), los requisitos (*que* + subjuntivo), lo que ofreces (indicativo: *ofrecemos, incluye*) y el contacto." },
        { kind: "text", text: "**La respuesta:** de *usted*, de principio a fin. Preséntate y di que cumples con lo que piden, con relativas en indicativo sobre lo que ya hiciste: *trabajé en una cafetería que abre todos los días*." },
        { kind: "note", text: `**In English:** the requirements are unknown (subjunctive); your experience is real (indicative). Don't switch between *tú* and *usted* in the reply. ${RUBRIC_NOTE}` },
      ],
    },
    build("U51.L04.a02", "G73", "*Ordena* el anuncio.", ["Se busca maestro de guitarra", "que tenga paciencia con principiantes", "y que pueda dar clases los martes.", "Ofrecemos buen pago y un salón para las clases.", "Informes con Sofía."], "What you look for, the requirements, what you offer, the contact."),
    own(
      "U51.L04.a03",
      "G73",
      "*Escribe* tu anuncio (60–100 palabras): un cuarto, un trabajo o alguien que ayude. Al menos tres requisitos con *que* + subjuntivo y dos cosas que ofreces.",
      MY_AD,
      `^${words(60)}(?!(\\S+\\s+){110})${subjAfterN(3, REL)}${times(2, OFFER)}${NO_IND_UNKNOWN}${notCopy(MY_AD)}${PARA}$`,
      "What counts: 60–100 words, three requirements with *que* + subjunctive and two offers in the indicative (*ofrecemos, incluye, tenemos…*).",
      { long: true },
    ),
    own(
      "U51.L04.a04",
      "G73",
      "*Contesta* a un anuncio de la lección anterior (80–120 palabras), de *usted*: preséntate y explica tu experiencia con al menos dos relativas (*una cafetería que…, un lugar donde…*).",
      MY_REPLY,
      `^${words(80)}${times(2, REL_KNOWN)}${NO_TU}${notCopy(MY_REPLY)}${PARA}$`,
      "What counts: 80 words or more, *usted* throughout (no *tú*), and two relative clauses about your real experience.",
      { long: true },
    ),
    wrapup(
      "U51.L04.a05",
      ["Your ad: requirements in the subjunctive, offers in the indicative.", "Your reply: *usted* throughout, your experience with relative clauses in the indicative.", "Try leaving a voice message asking about a room, out loud: speaking is practice for now."],
      ["Next: the Unit 51 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U51.L05 — check

const SCHOOL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Anuncio · Escuela de idiomas Puente", es: "Buscamos maestros de inglés que tengan experiencia con adultos y que puedan trabajar en las tardes, de lunes a jueves. Deseable: que sepan usar plataformas para clases en línea. Ofrecemos contrato por seis meses, capacitación pagada y un ambiente de trabajo muy amable. Interesados, presentarse con la coordinadora, la licenciada Ortega, en la calle Morelos 210." },
  ],
};
const PROFILE = "Buscamos a alguien que sepa trabajar en equipo, que tenga paciencia con los alumnos y que pueda dar clases en las tardes. Queremos una persona que hable con claridad y que no se desespere.";

const L05: Lesson = {
  id: "U51.L05",
  slug: "u51-l05",
  title: "Comprobación de la Unidad 51",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can describe what is unknown, denied or known with the right mood.",
  version: "1",
  after: ["U51.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U51.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: un anuncio de una escuela de idiomas, frases mezcladas (conocido, buscado, negado) y el perfil de la persona que buscan." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U51.L05.a02", "G73", "*Lee el anuncio y contesta*: ¿qué requisitos son indispensables?", SCHOOL, ["(experiencia|experience)", "(tarde|afternoon|evening|lunes|monday|jueves|thursday)"], "Experiencia con adultos y poder trabajar en las tardes, de lunes a jueves.", "*Maestros… que tengan experiencia con adultos y que puedan trabajar en las tardes.*"),
    read("U51.L05.a03", "G73", "*Contesta*: ¿qué ofrece la escuela? Da dos cosas.", SCHOOL, ["(contrato|contract|seis meses|six months|capacitaci|training|ambiente|environment|atmosphere|amable|friendly)"], "Contrato por seis meses, capacitación pagada y un buen ambiente.", "*Ofrecemos contrato por seis meses, capacitación pagada y un ambiente de trabajo muy amable.*"),
    read("U51.L05.a04", "G73", "Rocío es maestra de inglés con experiencia en primarias, no con adultos. ¿Cumple con todo? ¿Por qué?", SCHOOL, ["(no|not|doesn|isn)", "(adult|nino|child|kid|primaria|primary|elementary)"], "No del todo: piden experiencia con adultos y ella tiene experiencia con niños.", "*Que tengan experiencia con adultos.*"),
    write("U51.L05.a05", "G73", "*Completa*: «Buscamos a alguien que ___ (saber) usar la computadora.»", ["sepa"], "Unknown: *que sepa*.", { placeholder: "el verbo", wrong: [unknownInd("sabe", "sepa")] }),
    write("U51.L05.a06", "G73", "*Completa*: «La maestra que nos ___ (dar) clase ahora es de Oaxaca.»", ["da"], "One specific teacher: *que nos da*.", { placeholder: "el verbo", wrong: [knownSubj("dé", "da")] }),
    write("U51.L05.a07", "G73", "*Completa*: «No hay ningún alumno que ___ (llegar) tarde a su clase.»", ["llegue"], "Denied: *que llegue*.", { placeholder: "el verbo", wrong: [deniedInd("llega", "llegue")] }),
    write("U51.L05.a08", "G73", "*Completa*: «¿Conoces una escuela donde ___ (enseñar) japonés?»", ["enseñen"], "A school you're looking for: *donde enseñen*.", { placeholder: "el verbo", wrong: [unknownInd("enseñan", "enseñen")] }),
    write("U51.L05.a09", "G73", "*Completa*: «Trabajo en una escuela que ___ (tener) un patio enorme.»", ["tiene"], "Your school exists: *que tiene*.", { placeholder: "el verbo", wrong: [knownSubj("tenga", "tiene")] }),
    write("U51.L05.a10", "G73", "*Completa*: «No conozco a nadie que ___ (querer) trabajar los domingos.»", ["quiera"], "Denied: *que quiera*.", { placeholder: "el verbo", wrong: [deniedInd("quiere", "quiera")] }),
    write("U51.L05.a11", "G73", "*Completa*: «Necesitamos un salón que ___ (ser) más grande.»", ["sea"], "A room you don't have yet: *que sea*.", { placeholder: "el verbo", wrong: [unknownInd("es", "sea")] }),
    write("U51.L05.a12", "G73", "*Completa*: «Mi compañero, que ___ (vivir) cerca, me trae en coche.»", ["vive"], "Your colleague exists: *que vive*.", { placeholder: "el verbo", wrong: [knownSubj("viva", "vive")] }),
    own(
      "U51.L05.a13",
      "G73",
      "La licenciada Ortega te pide ayuda: *escribe* el perfil de la persona que buscan para coordinar el equipo de maestros (al menos tres requisitos).",
      PROFILE,
      `^${words(20)}${subjAfterN(3, REL)}${NO_IND_UNKNOWN}${notCopy(PROFILE)}${PARA}$`,
      "What counts: 20 words or more and three requirements with *que* + subjunctive.",
      { long: true },
    ),
    wrapup(
      "U51.L05.a14",
      ["Unit 51 check done: unknown, denied and known antecedents, an ad and a profile.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 52, *Dudo que*: doubt and opinion."],
    ),
  ],
};

export const UNIT_51: Unit = {
  id: "U51",
  slug: "u51",
  number: 51,
  level: "b2",
  course: "B2.1",
  title: "Busco a alguien que",
  english: "Looking for someone who…",
  purpose:
    "Describe what you're looking for and haven't found yet (busco un depa que tenga terraza), what doesn't exist (no hay nadie que cocine como mi abuela) and what you know (vivo en un depa que tiene terraza). Then rental and job ads: reading them, writing one and answering one.",
  note: "El depa, el roomie and rentar are frequent in Mexico City; Spain says piso and alquilar (you'll meet them in Unit 63). Every café, school and association is invented. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
