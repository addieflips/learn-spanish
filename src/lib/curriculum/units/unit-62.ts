// Unit 62 — Noticias y televisión (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 62 (U62.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Complex relatives (G84: *, lo cual; cuyo; en el que, con quien*), verbs
// with a preposition (G86: *depender de, pensar en, soñar con*) and aspect
// periphrases (G87: *llevo dos años estudiando, sigue subiendo, va
// mejorando, anda buscando* [V]). Spoken Mexican usage is labelled and not
// marked wrong where it is everyday speech (*la señora que su hijo…*, *me
// di cuenta que*). The news programme («Hoy en la ciudad»), the newspaper
// («La Voz de Santa María») and everyone in them are invented; the
// tortilla price note gives no figures. Listening stays transcript-only
// until the reviewed audio exists.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { esc, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { RUBRIC_NOTE } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_62_CONTENT_KEY = "sobremesa-lesson-content-u62";

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** *, lo cual / , lo que* commenting on the whole idea before. */
const LO_CUAL = ", (lo cual|lo que)(?= )";
/** A complex relative: *lo cual, cuyo, en el que, con quien, por la cual…* */
const REL_PREP = "((en|con|de|por|para|a|sin|sobre|desde|hacia|entre|durante) (el|la|los|las) (que|cual|cuales)|(al|del) (que|cual)|(en|con|de|para|a|sin|por) quien(es)?|cuy[oa]s?)";
const REL_C = `(${REL_PREP}|lo cual)`;
/** A verb with its preposition, in any form. */
const V = "[a-záéíóúñü]*";
const PREP_EN = `(pens${V}|piens${V}|consist${V}|confi${V}|conf[ií]${V}|insist${V}|fij${V}|qued${V}) en`;
const PREP_DE = `(depend${V}|trat${V}|cuenta|acord${V}|acuerd${V}|quej${V}|despid${V}|desped${V}|enamor${V}) (de|del)`;
const PREP_CON = `(soñ${V}|sueñ${V}|son${V}|suen${V}|(me|te|se|nos) cas${V}|cont${V}|cuent${V}|choc${V}) con`;
const PREP_A = `(acostumbr${V}|atrev${V}|neg${V}|nieg${V}|opon${V}|opong${V}|opus${V}) (a|al)`;
const PREPV = `(${PREP_EN}|${PREP_DE}|${PREP_CON}|${PREP_A})`;
/** No English prepositions (*depender en, soñar de, casarse a*). */
const NO_PREP_ENGLISH = `(?!.*${at(`(depend${V} en|soñ${V} de|sueñ${V} de|(me|te|se|nos) cas${V} a|consist${V} de)`)})`;
/** A gerund. */
const GER = "[a-záéíóúñü]+(ando|iendo|yendo)";
/** Aspect periphrases: *llevar + time + gerund, seguir + gerund (or sin + infinitive), ir + gerund, andar + gerund*. */
const PERIF = `((llev${V}) ([a-záéíóúñü0-9]+ ){1,3}${GER}|(sig|seg)${V} (${GER}|sin [a-záéíóúñü]+(ar|er|ir))|(voy|vas|va|vamos|van|iba|iban|fue|han ido|ha ido) (poco a poco )?${GER}|(and${V}) ${GER})`;
/** Never *seguir* + infinitive (*sigue llover*). */
const NO_SEGUIR_INF = `(?!.*${at("(sigo|sigues|sigue|seguimos|siguen|segu[ií]a|segu[ií]an) [a-záéíóúñü]+(ar|er|ir)")})`;
/** Verbs that cite a source. */
const CITE =
  "(inform[oó]|informaron|señal[oó]|señalaron|asegur[oó]|aseguraron|explic[oó]|explicaron|afirm[oó]|afirmaron|declar[oó]|declararon|coment[oó]|comentaron|dijo|dijeron|anunci[oó]|anunciaron|advirti[oó]|advirtieron|seg[uú]n)";
/** Argument markers (B2.1). */
const MARK =
  "(en primer lugar|en segundo lugar|adem[aá]s|por otro lado|por un lado|sin embargo|no obstante|por lo tanto|por eso|en conclusi[oó]n|en resumen|para terminar|por ejemplo|en cambio|aun as[ií]|es cierto que|aunque|as[ií] que)";

/** No run of six words copied from the source (punctuation between them ignored; runs with names are allowed). */
function noCopyFrom(source: string): string {
  const tokens = source
    .replace(/[«»"“”¿¡()]/g, "")
    .split(/\s+/)
    .map((w) => w.replace(/[.,;:!?]+$/, ""))
    .filter(Boolean);
  const grams = new Set<string>();
  for (let i = 0; i + 6 <= tokens.length; i++) {
    const run = tokens.slice(i, i + 6);
    // Runs with a capitalised word (names such as *Museo del Ferrocarril de Santa María*) may be repeated.
    if (run.some((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))) continue;
    grams.add(run.map((w) => esc(w.toLowerCase())).join("[.,;:]? "));
  }
  return `(?!.*(${[...grams].join("|")}))`;
}

const loCualQue = (answer: string) => ({ answer, feedback: "To comment on the whole idea, *lo cual* or *lo que*: *que* alone would refer to the last noun.", tag: "lo-cual-que" });
const cualSinLo = (answer: string) => ({ answer, feedback: "*El cual* needs a masculine noun before it; for the whole idea, *lo cual*.", tag: "cual-sin-lo" });
const noPrep = (answer: string, form: string) => ({ answer, feedback: `The preposition goes before the relative: *${form}*. Without it is heard in speech, but not in writing.`, tag: "relativo-sin-preposicion" });
const cuyoAgree = (answer: string, form: string) => ({ answer, feedback: `*Cuyo* agrees with what is owned: *${form}*.`, tag: "cuyo-concordancia" });
const english = (answer: string, form: string) => ({ answer, feedback: `In Spanish it's *${form}*.`, tag: "preposicion-ingles" });
const seguirInf = (answer: string, form: string) => ({ answer, feedback: `*Seguir* + gerund: *${form}*.`, tag: "seguir-infinitivo" });

/** Join two sentences with *, lo cual* (*, lo que* also correct). */
function join(id: string, first: string, rest: string) {
  return write(id, "G84", `*Une* con *lo cual*: «${first}. Eso ${rest}.»`, [`${first}, lo cual ${rest}`, `${first}, lo que ${rest}`], `*${first}, lo cual ${rest}.*`, {
    long: true,
    placeholder: "una sola oración",
    wrong: [loCualQue(`${first}, que ${rest}`), cualSinLo(`${first}, el cual ${rest}`)],
  });
}

// ---------------------------------------------------------------------------
// U62.L01

const WEEK = "El lunes cerraron la calle, lo cual me obligó a caminar más. El miércoles llovió mucho, lo que provocó tráfico. El viernes me pagaron, lo cual siempre me pone de buen humor.";
const HEADLINE: Block = { kind: "dialogue", lines: [{ who: "Titular · La Voz de Santa María", es: "Suben las tarifas del transporte público a partir de enero." }] };
const COMMENT = "Suben las tarifas del transporte, lo cual afecta sobre todo a los estudiantes. Me parece injusto, porque el servicio no ha mejorado.";

const L01: Lesson = {
  id: "U62.L01",
  slug: "u62-l01",
  title: "Lo que, lo cual",
  profile: "GR",
  minutes: "8–10",
  objective: "Use lo que and lo cual to comment on a whole idea.",
  version: "1",
  after: ["U61.L06"],
  activities: [
    {
      id: "U62.L01.a01",
      kind: "explain",
      step: 2,
      title: "Comentar toda la idea",
      concepts: ["G84"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Lo que me molesta es el ruido.", en: "lo que = the thing that (B1)" },
            { es: "Subió el pasaje, lo cual afecta a muchas familias.", en: ", lo cual = which (the whole idea), more formal" },
            { es: "Llovió toda la noche, lo que provocó inundaciones.", en: ", lo que = the same, more everyday" },
          ],
        },
        { kind: "text", text: "Para comentar **toda la oración anterior**: *, lo cual…* o *, lo que…*. Con *que* solo cambia el sentido: *Subió el pasaje, que afecta…* parece que el pasaje afecta. *El cual* necesita un sustantivo masculino antes (*el libro, el cual…*)." },
        { kind: "note", text: "**In English:** *, lo cual* = which (referring to the whole idea). *Provocar* = to cause; *afectar a* = to affect; *la inundación* = flood." },
      ],
    },
    write("U62.L01.a02", "G84", "*Une* (con ayuda): «Subió el pasaje. Eso afecta a muchas familias.» → «Subió el pasaje, ___ afecta a muchas familias.»", ["lo cual", "lo que"], "*Lo cual* (or *lo que*).", { activityType: "GU", placeholder: "el relativo", wrong: [loCualQue("que"), cualSinLo("el cual")] }),
    join("U62.L01.a03", "Llovió toda la noche", "provocó inundaciones"),
    join("U62.L01.a04", "Cerraron el mercado", "afecta a los vecinos"),
    join("U62.L01.a05", "Bajó el precio del gas", "me sorprendió"),
    join("U62.L01.a06", "Mi vecino toca la batería a medianoche", "me saca de quicio"),
    join("U62.L01.a07", "El metro funcionó toda la noche", "ayudó a muchas personas"),
    join("U62.L01.a08", "Ganó el equipo local", "provocó una fiesta en el centro"),
    join("U62.L01.a09", "Hana aprobó el examen", "alegró a toda la familia"),
    join("U62.L01.a10", "Abrieron una biblioteca en la colonia", "beneficia a los niños"),
    own(
      "U62.L01.a11",
      "G84",
      "*Comenta* tres cosas que pasaron esta semana con *, lo cual…* o *, lo que…*",
      WEEK,
      `^(?=(.*?${LO_CUAL}){3})${notCopy(WEEK)}${PARA}$`,
      "What counts: three comments on a whole idea with *, lo cual* or *, lo que*.",
      { long: true },
    ),
    own(
      "U62.L01.a12",
      "G84",
      "*Escribe* dos oraciones de comentario sobre este titular.",
      COMMENT,
      `^(?=.*${LO_CUAL})${notCopy(COMMENT)}${PARA}$`,
      "What counts: a comment with *, lo cual* or *, lo que*.",
      { long: true, scene: HEADLINE },
    ),
    wrapup(
      "U62.L01.a13",
      ["*, lo cual / , lo que*: a comment on the whole idea before.", "Not *, que* (it would refer to the last noun) and not *, el cual* without a masculine noun."],
      ["Next: *cuyo, en el que, con quien*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L02

const DEFINE = "Un mercado es un lugar en el que se venden frutas y verduras. Una amiga es una persona con quien puedes hablar de todo. Un sacapuntas es una cosa con la que afilas lápices. Una escritora es una persona cuyos libros lee mucha gente. El tianguis es el lugar al que voy los domingos.";
const PLACE = "La casa en la que crecí estaba en Puebla, en una calle cuyas banquetas siempre estaban llenas de niños. Era el lugar al que regresaba todos los veranos y con el que todavía sueño. Mi abuela, con quien viví diez años, tenía un patio lleno de plantas y de gatos.";

const L02: Lesson = {
  id: "U62.L02",
  slug: "u62-l02",
  title: "Cuyo, en el que, con quien",
  profile: "GR",
  minutes: "9–11",
  objective: "Use cuyo and relatives with a preposition.",
  version: "1",
  after: ["U62.L01"],
  activities: [
    {
      id: "U62.L02.a01",
      kind: "explain",
      step: 2,
      title: "La preposición va antes",
      concepts: ["G84"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El barrio en el que crecí cambió mucho.", en: "the neighbourhood I grew up in" },
            { es: "El amigo con quien (con el que) viajé.", en: "the friend I travelled with" },
            { es: "La razón por la cual renunció.", en: "the reason why she quit" },
            { es: "La escritora cuyos libros leí.", en: "whose: agrees with libros" },
          ],
        },
        { kind: "text", text: "La preposición va **antes** del relativo, nunca al final (~~*la persona que hablé con*~~). **Cuyo, cuya, cuyos, cuyas** concuerda con lo que se posee, y es formal y escrito. Al hablar se oye mucho *la casa que nací* o *la señora que su hijo…*: se entiende, pero por escrito usa *en la que* y *cuyo*." },
        { kind: "note", text: "**In English:** never end with the preposition, as English does (*the friend I travelled with*): *el amigo con quien viajé*." },
      ],
    },
    write("U62.L02.a02", "G84", "*Completa* (con ayuda: *en el que*): «El barrio ___ crecí cambió mucho.»", ["en el que", "en que", "donde", "en el cual"], "*En el que* (or *donde*).", { activityType: "GU", placeholder: "el relativo", wrong: [noPrep("que", "en el que")] }),
    write("U62.L02.a03", "G84", "*Completa*: «Es una empresa ___ empleados trabajan desde casa.»", ["cuyos"], "*Cuyos empleados*.", { placeholder: "el relativo", wrong: [cuyoAgree("cuyo", "cuyos empleados"), { answer: "que sus", feedback: "Heard in speech; in writing, *cuyos*.", tag: "cuyo-que-su" }] }),
    write("U62.L02.a04", "G84", "*Completa*: «La casa ___ nací ya no existe.»", ["en la que", "en que", "donde", "en la cual"], "*En la que* (or *donde*).", { placeholder: "el relativo", wrong: [noPrep("que", "en la que")] }),
    write("U62.L02.a05", "G84", "*Completa*: «El amigo ___ viajé a Oaxaca se llama Beto.»", ["con quien", "con el que", "con el cual"], "*Con quien* (or *con el que*).", { placeholder: "el relativo", wrong: [noPrep("que", "con quien")] }),
    write("U62.L02.a06", "G84", "*Completa*: «___ más me gusta de mi colonia es el mercado.»", ["Lo que"], "*Lo que* = the thing that.", { placeholder: "el relativo" }),
    write("U62.L02.a07", "G84", "*Completa*: «Subieron las rentas, ___ preocupa a los estudiantes.»", ["lo cual", "lo que"], "The whole idea: *lo cual*.", { placeholder: "el relativo", wrong: [loCualQue("que")] }),
    write("U62.L02.a08", "G84", "*Completa*: «La razón ___ renunció nunca quedó clara.»", ["por la que", "por la cual"], "*Por la que* (or *por la cual*).", { placeholder: "el relativo", wrong: [noPrep("que", "por la que")] }),
    write("U62.L02.a09", "G84", "*Completa*: «El libro ___ me prestaste es buenísimo.»", ["que"], "No preposition: *que*.", { placeholder: "el relativo" }),
    write("U62.L02.a10", "G84", "*Completa*: «Es una ciudad ___ calles son muy estrechas.»", ["cuyas"], "*Cuyas calles*.", { placeholder: "el relativo", wrong: [cuyoAgree("cuyos", "cuyas calles"), cuyoAgree("cuya", "cuyas calles")] }),
    write("U62.L02.a11", "G84", "*Completa*: «La persona ___ te hablé es la nueva vecina.»", ["de la que", "de quien", "de la cual"], "*De la que* (or *de quien*).", { placeholder: "el relativo", wrong: [noPrep("que", "de la que")] }),
    write("U62.L02.a12", "G84", "*Completa*: «Se fue la luz, ___ nadie esperaba.»", ["lo cual", "lo que"], "The whole idea: *lo cual*.", { placeholder: "el relativo", wrong: [cualSinLo("el cual")] }),
    own(
      "U62.L02.a13",
      "G84",
      "*Define* cinco cosas o personas con un relativo con preposición o *cuyo*: *un mercado es un lugar en el que…*",
      DEFINE,
      `^${times(5, REL_PREP)}${notCopy(DEFINE)}${PARA}$`,
      "What counts: five definitions with *en el que, con quien, al que, cuyo…*",
      { long: true },
    ),
    own(
      "U62.L02.a14",
      "G84",
      "*Presenta* en un párrafo (50 palabras o más) un lugar importante para ti, con al menos dos relativos de esta lección.",
      PLACE,
      `^${words(50)}${times(2, REL_C)}${notCopy(PLACE)}${PARA}$`,
      "What counts: at least 50 words and two complex relatives (*en la que, con quien, cuyo, lo cual…*).",
      { long: true, activityType: "OP" },
    ),
    wrapup(
      "U62.L02.a15",
      ["The preposition before the relative: *la casa en la que nací, el amigo con quien viajé*.", "*Cuyo* agrees with what is owned: *una ciudad cuyas calles…*"],
      ["Next: verbs with their preposition (*pensar en, depender de*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L03

const FIVE = "Pienso mucho en mi familia. Todo depende de cómo me vaya en el trabajo. Sueño con vivir en la playa. Puedo contar con mis amigos. Nunca me acostumbré a la comida picante.";
const JOB = "Depende de muchas cosas: del sueldo, del horario y de si puedo contar con un buen equipo. También pienso en la distancia.";

const L03: Lesson = {
  id: "U62.L03",
  slug: "u62-l03",
  title: "Pensar en, depender de",
  profile: "GR",
  minutes: "9–11",
  objective: "Use frequent verbs with their preposition.",
  version: "1",
  after: ["U62.L02"],
  activities: [
    {
      id: "U62.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cada verbo con su preposición",
      concepts: ["G86"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "en: pensar en, consistir en, confiar en, fijarse en, insistir en, quedar en", en: "think about, consist of, trust, notice, insist on, agree to" },
            { es: "de: depender de, tratarse de, darse cuenta de, acordarse de, quejarse de", en: "depend on, be about, realise, remember, complain about" },
            { es: "con: soñar con, casarse con, contar con, chocar con", en: "dream about, marry, count on, crash into" },
            { es: "a: acostumbrarse a, atreverse a, negarse a, oponerse a", en: "get used to, dare to, refuse to, oppose" },
          ],
        },
        { kind: "text", text: "La preposición no es la del inglés: *depender **de*** (no *en*), *soñar **con*** (no *de*), *casarse **con***. Con *que* se mantiene: *me di cuenta **de** que…, insistió **en** que…* Al hablar, en México se oye mucho *me di cuenta que*: se entiende; por escrito, *de que*." },
        { kind: "note", text: "**In English:** *think about* = *pensar en*; *depend on* = *depender de*; *dream about* = *soñar con*; *count on* = *contar con*." },
      ],
    },
    pick("U62.L03.a02", "G86", "«Todo depende ___ el clima.»", ["del", "en el", "sobre el"], 0, "*Depender de*: *depende del clima*.", { wrong: { 1: { feedback: "Not like English *depend on*: *depende del clima*.", tag: "preposicion-ingles" } } }),
    write("U62.L03.a03", "G86", "*Completa*: «Todo depende ___ lo que diga el médico.»", ["de"], "*Depender de*.", { placeholder: "la preposición", wrong: [english("en", "depender de")] }),
    write("U62.L03.a04", "G86", "*Completa*: «¿___ qué consiste el trabajo?»", ["En"], "*Consistir en*.", { placeholder: "la preposición", wrong: [english("De", "consistir en")] }),
    write("U62.L03.a05", "G86", "*Completa*: «Pienso mucho ___ mi abuela.»", ["en"], "*Pensar en* (someone or something on your mind).", { placeholder: "la preposición", wrong: [{ answer: "de", feedback: "*Pensar de* is for an opinion (*¿qué piensas de…?*). On your mind: *pensar en*.", tag: "preposicion-ingles" }] }),
    write("U62.L03.a06", "G86", "*Completa*: «Anoche soñé ___ el mar.»", ["con"], "*Soñar con*.", { placeholder: "la preposición", wrong: [english("de", "soñar con"), english("sobre", "soñar con")] }),
    write("U62.L03.a07", "G86", "*Completa*: «Mi prima se casó ___ un chef.»", ["con"], "*Casarse con*.", { placeholder: "la preposición", wrong: [english("a", "casarse con")] }),
    write("U62.L03.a08", "G86", "*Completa*: «Nunca me acostumbré ___ levantarme temprano.»", ["a"], "*Acostumbrarse a*.", { placeholder: "la preposición" }),
    write("U62.L03.a09", "G86", "*Completa*: «Se negó ___ firmar el contrato.»", ["a"], "*Negarse a*.", { placeholder: "la preposición" }),
    write("U62.L03.a10", "G86", "*Completa*: «Puedes contar ___ nosotros.»", ["con"], "*Contar con*.", { placeholder: "la preposición", wrong: [english("en", "contar con")] }),
    write("U62.L03.a11", "G86", "*Completa*: «Confío ___ ti.»", ["en"], "*Confiar en*.", { placeholder: "la preposición" }),
    write("U62.L03.a12", "G86", "*Completa*: «Se trata ___ una película sobre migración.»", ["de"], "*Tratarse de*.", { placeholder: "la preposición", wrong: [english("sobre", "se trata de")] }),
    write("U62.L03.a13", "G86", "*Completa*: «Me di cuenta ___ que era tarde.»", ["de"], "*Darse cuenta de que*.", { placeholder: "la preposición" }),
    own(
      "U62.L03.a14",
      "G86",
      "*Escribe* cinco oraciones verdaderas con verbos de los cuatro grupos (*en, de, con, a*).",
      FIVE,
      `^${times(5, PREPV)}(?=.*${at(PREP_EN)})(?=.*${at(PREP_DE)})(?=.*${at(PREP_CON)})(?=.*${at(PREP_A)})${NO_PREP_ENGLISH}${notCopy(FIVE)}${PARA}$`,
      "What counts: five verbs with their preposition, at least one from each group (*en, de, con, a*).",
      { long: true },
    ),
    turn(
      "U62.L03.a15",
      "G86",
      "*Contesta* a Fer.",
      JOB,
      `^(?=.*${at(`depend${V} (de|del)`)})${times(2, PREPV)}${NO_PREP_ENGLISH}${notCopy(JOB)}${PARA}$`,
      "What counts: *depende de…* and another verb with its preposition (*contar con, pensar en…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Fer", es: "Oye, ¿de qué depende que aceptes un trabajo nuevo?" }] } },
    ),
    wrapup(
      "U62.L03.a16",
      ["*Pensar en, depender de, soñar con, acostumbrarse a*: the preposition isn't the English one.", "With *que* it stays: *me di cuenta de que*."],
      ["Next: *llevo dos años estudiando, sigue lloviendo, va mejorando*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L04

const CITY = "En mi ciudad los precios siguen subiendo. El tráfico va empeorando cada año. Van abriendo más cafés en el centro. El metro sigue sin llegar a mi colonia. Cada vez más gente va usando la bici.";
const SPANISH = "Pues llevo dos años estudiando y voy mejorando poco a poco. Sigo practicando todos los días, aunque todavía ando buscando con quién platicar.";

const L04: Lesson = {
  id: "U62.L04",
  slug: "u62-l04",
  title: "Llevo dos años estudiando",
  profile: "GR",
  minutes: "8–10",
  objective: "Use aspect periphrases to talk about processes in progress.",
  version: "1",
  after: ["U62.L03"],
  activities: [
    {
      id: "U62.L04.a01",
      kind: "explain",
      step: 2,
      title: "Procesos en marcha",
      concepts: ["G87"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Llevo dos años estudiando español.", en: "llevar + time + gerund: how long, up to now" },
            { es: "Sigue lloviendo. · Sigue sin llover.", en: "seguir + gerund: still; sin + infinitive: still not" },
            { es: "La situación va mejorando.", en: "ir + gerund: little by little" },
            { es: "Anda buscando trabajo.", en: "andar + gerund: going around doing it (everyday, informal)" },
            { es: "Acabo de llegar.", en: "acabar de + infinitive: just (review)" },
          ],
        },
        { kind: "text", text: "Las noticias están llenas de ellas: *Los precios siguen subiendo. El número de ciclistas va aumentando.* Después de *seguir, ir, andar, llevar*, siempre el gerundio (*-ando, -iendo*)." },
        { kind: "note", text: "**In English:** *I've been studying for two years* = *llevo dos años estudiando*; *it's still raining* = *sigue lloviendo*. *Aumentar, disminuir, mejorar, empeorar* = increase, decrease, improve, get worse." },
      ],
    },
    pick("U62.L04.a02", "G87", "Ya llovía en la mañana y todavía llueve. «___ lloviendo.»", ["Sigue", "Va", "Acaba de"], 0, "Still: *sigue lloviendo*."),
    write("U62.L04.a03", "G87", "*Completa*: «Llevo dos años ___ (estudiar) español.»", ["estudiando"], "*Llevar* + time + gerund.", { placeholder: "el verbo", wrong: [{ answer: "estudio", feedback: "After *llevo dos años*, the gerund: *estudiando*.", tag: "llevar-sin-gerundio" }] }),
    write("U62.L04.a04", "G87", "*Completa*: «Sigue ___ (llover).»", ["lloviendo"], "*Seguir* + gerund.", { placeholder: "el verbo", wrong: [seguirInf("llover", "sigue lloviendo")] }),
    write("U62.L04.a05", "G87", "*Completa*: «La situación va ___ (mejorar) poco a poco.»", ["mejorando"], "*Ir* + gerund.", { placeholder: "el verbo" }),
    write("U62.L04.a06", "G87", "*Completa*: «Los precios siguen ___ (subir).»", ["subiendo"], "*Siguen subiendo*.", { placeholder: "el verbo", wrong: [seguirInf("subir", "siguen subiendo")] }),
    write("U62.L04.a07", "G87", "*Completa*: «Mi hermano anda ___ (buscar) trabajo.»", ["buscando"], "*Andar* + gerund.", { placeholder: "el verbo" }),
    write("U62.L04.a08", "G87", "*Completa*: «¿Cuánto tiempo llevas ___ (vivir) aquí?»", ["viviendo"], "*Llevas viviendo*.", { placeholder: "el verbo" }),
    write("U62.L04.a09", "G87", "*Completa*: «Ya son las diez y Toño sigue sin ___ (contestar).»", ["contestar"], "After *sin*, the infinitive: *sigue sin contestar*.", { placeholder: "el verbo", wrong: [{ answer: "contestando", feedback: "After *sin*, always the infinitive: *sigue sin contestar*.", tag: "seguir-infinitivo" }] }),
    write("U62.L04.a10", "G87", "*Completa*: «El número de ciclistas va ___ (aumentar) cada año.»", ["aumentando"], "*Va aumentando*.", { placeholder: "el verbo" }),
    own(
      "U62.L04.a11",
      "G87",
      "*Describe* cinco cambios en tu ciudad con *ir* y *seguir* + gerundio.",
      CITY,
      `^${times(5, PERIF)}(?=.*${at(`(sig|seg)${V} (${GER}|sin)`)})(?=.*${at(`(va|van|iba|iban|vamos) (poco a poco )?${GER}`)})${NO_SEGUIR_INF}${notCopy(CITY)}${PARA}$`,
      "What counts: five periphrases, with at least one *ir* + gerund and one *seguir* + gerund.",
      { long: true },
    ),
    turn(
      "U62.L04.a12",
      "G87",
      "*Contesta* a Hana con tres perífrasis.",
      SPANISH,
      `^${times(3, PERIF)}${NO_SEGUIR_INF}${notCopy(SPANISH)}${PARA}$`,
      "What counts: three periphrases (*llevo… estudiando, voy mejorando, sigo practicando…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Hana", es: "¿Y cómo va tu español? 😊" }] } },
    ),
    wrapup(
      "U62.L04.a13",
      ["*Llevo dos años estudiando, sigue lloviendo, va mejorando, anda buscando*: always the gerund.", "*Sigue sin* + infinitive: *sigue sin contestar*."],
      ["Next: a news programme."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L05 — the news programme

const NEWS: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Hoy en la ciudad» · Rubén Salas, conductor", es: "Buenas noches. Comenzamos con la nueva ciclovía de la avenida Juárez, en la colonia Santa María. La alcaldía informó que las obras empiezan el próximo mes y van a durar ocho semanas, lo cual divide a vecinos y comerciantes. Nuestra reportera Daniela Ríos está en el lugar." },
    { who: "Daniela Ríos, reportera", es: "Gracias, Rubén. Los comerciantes se quejan de que van a perder estacionamiento. Don Arturo, dueño de una ferretería, aseguró que sus ventas dependen de los clientes que llegan en coche. En cambio, un grupo de ciclistas señaló que la avenida es peligrosa y que el número de personas que usan la bici sigue aumentando." },
    { who: "Paty Cordero, conductora", es: "En otras noticias, el precio de la tortilla sigue subiendo. Según los comerciantes del mercado, el maíz y el gas cuestan más, y por eso subieron otra vez el precio este mes. Las familias dicen que cada semana gastan más en lo básico." },
    { who: "Rubén Salas", es: "Buenas noticias para los amantes de la historia: después de dos años de obras, el Museo del Ferrocarril de Santa María reabre este sábado. Su directora, la arqueóloga Inés Varela, explicó que el edificio, cuyas paredes estaban dañadas, fue restaurado por completo. La entrada será gratis el primer fin de semana." },
    { who: "Paty Cordero", es: "Y el pronóstico: se esperan lluvias fuertes el miércoles y el jueves. Protección Civil recomienda no tirar basura en la calle, lo que ayuda a evitar inundaciones. Esto fue «Hoy en la ciudad». Buenas noches." },
  ],
};
const SOURCE = "La directora del museo explicó que el edificio estaba muy dañado y aseguró que la entrada será gratis el primer fin de semana.";

const L05: Lesson = {
  id: "U62.L05",
  slug: "u62-l05",
  title: "El noticiero",
  profile: "CO",
  minutes: "10–12",
  objective: "Follow a news programme with several stories: what happened, where, and who says what.",
  version: "1",
  after: ["U62.L04"],
  activities: [
    {
      id: "U62.L05.a01",
      kind: "explain",
      step: 5,
      title: "«Hoy en la ciudad»",
      concepts: ["G84", "G86", "G87"],
      blocks: [
        { kind: "text", text: "Un noticiero dice lo más importante al principio de cada nota. Anota en cada una: **qué pasó, dónde, y quién lo dice**. Ojo: no es lo mismo lo que dice el noticiero que lo que dice una fuente (*según los comerciantes…, la alcaldía informó que…*)." },
        { kind: "note", text: "**In English:** the programme and everyone in it are invented. Read the transcript for now; the reviewed audio comes later. *La nota* = news story; *señalar* = to point out; *reabrir* = to reopen; *el pronóstico* = forecast." },
      ],
    },
    pick("U62.L05.a02", "G84", "¿Qué titular va con la segunda nota?", ["La tortilla sigue subiendo", "Reabre el museo", "Lluvias el miércoles"], 0, "The second story is the price of tortillas.", { scene: NEWS }),
    read("U62.L05.a03", "G84", "*Nota 1*: ¿qué va a pasar en la avenida Juárez, y cuándo?", NEWS, ["(ciclovia|bike|cycle|carril)", "(mes|month)"], "Van a construir una ciclovía; las obras empiezan el próximo mes.", "*…las obras empiezan el próximo mes y van a durar ocho semanas.*"),
    read("U62.L05.a04", "G84", "*Nota 1*: ¿por qué se quejan los comerciantes?", NEWS, ["(estacionamiento|parking|coche|car|ventas|sales|clientes|customers)"], "Porque van a perder estacionamiento y sus ventas dependen de clientes en coche.", "*…se quejan de que van a perder estacionamiento.*"),
    read("U62.L05.a05", "G84", "*Nota 1*: ¿qué dicen los ciclistas?", NEWS, ["(peligros|danger|aument|increas|mas gente|more people|sigue)"], "Que la avenida es peligrosa y que cada vez más gente usa la bici.", "*…la avenida es peligrosa y que el número de personas que usan la bici sigue aumentando.*"),
    read("U62.L05.a06", "G84", "*Nota 2*: según quién sube la tortilla, y ¿por qué?", NEWS, ["(comerciantes|merchants|vendors|sellers|mercado|market)", "(maiz|corn|gas)"], "Según los comerciantes del mercado: el maíz y el gas cuestan más.", "*Según los comerciantes del mercado, el maíz y el gas cuestan más.*"),
    read("U62.L05.a07", "G84", "*Nota 3*: ¿qué le pasó al museo, y qué tiene de especial el primer fin de semana?", NEWS, ["(restaur|obras|repair|works|reabr|reopen)", "(gratis|free)"], "Lo restauraron después de dos años de obras; la entrada es gratis el primer fin de semana.", "*…fue restaurado por completo. La entrada será gratis el primer fin de semana.*"),
    read("U62.L05.a08", "G84", "*Nota 4*: ¿qué recomienda Protección Civil, y por qué?", NEWS, ["(basura|trash|garbage|rubbish)", "(inundaci|flood)"], "No tirar basura en la calle, para evitar inundaciones.", "*…no tirar basura en la calle, lo que ayuda a evitar inundaciones.*"),
    read("U62.L05.a09", "G84", "*¿Por qué crees que* la ciclovía «divide» a la colonia?", NEWS, ["(comerciantes|merchants|ciclistas|cyclists|unos|some|otros|others|ventas|sales|seguridad|safe|estacionamiento|parking)"], "Porque a los comerciantes les preocupa perder ventas y estacionamiento, mientras que los ciclistas quieren más seguridad.", "*Los comerciantes se quejan… En cambio, un grupo de ciclistas señaló…*"),
    own(
      "U62.L05.a10",
      "G84",
      "*Transmite* en dos oraciones lo que dijo una fuente del noticiero (la alcaldía, don Arturo, los ciclistas, la directora…).",
      SOURCE,
      `^(?=.*${at(CITE)})${notCopy(SOURCE)}${PARA}$`,
      "What counts: who said it and a citing verb (*informó que, aseguró que, señaló que, según…*).",
      { long: true, scene: NEWS },
    ),
    wrapup(
      "U62.L05.a11",
      ["Each story: what, where, who says it. The programme reports; the sources give opinions.", "*Informó, señaló, aseguró, según*: verbs to cite a source."],
      ["Next: an opinion column about the bike lane."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L06 — opinion column

const COLUMN: Block = {
  kind: "dialogue",
  lines: [
    { who: "La Voz de Santa María · Columna «Desde la banqueta» · por Mariana Esquivel", es: "Cada vez que alguien propone una ciclovía en esta ciudad, aparece la misma frase: «aquí eso no funciona». Lo escuché otra vez esta semana, cuando la alcaldía anunció la ciclovía de la avenida Juárez. Y yo me pregunto: ¿cómo sabemos que no funciona, si nunca lo hemos intentado?" },
    { who: "(sigue)", es: "Los datos de la propia alcaldía dicen que el número de personas que van en bici al trabajo lleva cinco años aumentando. Muchas son jóvenes que no pueden pagar un coche, o trabajadores que pasan dos horas al día en el transporte. Hoy circulan entre camiones y coches estacionados en doble fila, lo cual es peligrosísimo. Una ciclovía no es un lujo: es una forma de que lleguen vivos." },
    { who: "(sigue)", es: "Además, en otras ciudades del país, los negocios que están junto a una ciclovía no han perdido clientes; al contrario, la gente que pasa caminando o en bici se detiene más a menudo. Un ciclista no puede comprar un refrigerador, es cierto, pero sí un café, unas flores o un kilo de tortillas." },
    { who: "(sigue)", es: "No quiero minimizar la preocupación de los comerciantes. Don Arturo tiene razón cuando dice que muchos de sus clientes llegan en coche, y la alcaldía debería escucharlo: se podrían habilitar lugares de carga y descarga, o estacionamiento en las calles cercanas. Una buena política pública no es la que gana una discusión, sino la que resuelve los problemas de todos." },
    { who: "(sigue)", es: "Mientras tanto, seguiremos haciendo lo que mejor sabemos hacer en esta ciudad: pasar cuarenta minutos en el tráfico para recorrer tres kilómetros, quejándonos del tráfico. Eso, al parecer, sí funciona perfectamente." },
  ],
};
const AGREE = "Estoy de acuerdo con la autora, porque la avenida es peligrosa para los ciclistas. Pero creo que la alcaldía tiene que resolver el estacionamiento antes de empezar.";

const L06: Lesson = {
  id: "U62.L06",
  slug: "u62-l06",
  title: "Columna de opinión",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand an opinion column: thesis, arguments, concession and tone.",
  version: "1",
  after: ["U62.L05"],
  activities: [
    {
      id: "U62.L06.a01",
      kind: "explain",
      step: 5,
      title: "Una columna opina",
      concepts: ["G84"],
      blocks: [
        { kind: "text", text: "Una nota informa; una columna **opina**. Busca la **tesis** (en qué cree la autora), los **argumentos**, los **datos** que usa, la **concesión** (qué le reconoce al otro lado) y el **tono** (irónico, preocupado, entusiasta)." },
        { kind: "note", text: "**In English:** the newspaper and the columnist are invented. Irony says the opposite of what it means: don't take it literally. *Carga y descarga* = loading zone; *en doble fila* = double-parked." },
      ],
    },
    pick("U62.L06.a02", "G84", "¿Cuál es la tesis de la columna?", ["La ciclovía es necesaria y hay que intentarla.", "La ciclovía va a arruinar a los comerciantes.", "Las bicis causan el tráfico."], 0, "She defends it: *una ciclovía no es un lujo*.", { scene: COLUMN }),
    read("U62.L06.a03", "G85", "*Contesta*: da dos argumentos de la autora a favor de la ciclovía.", COLUMN, ["(aument|increas|peligr|danger|segur|safe|vivos|alive|clientes|customers|negocios|business|cafe|joven|young|transporte|commut)"], "Cada vez más gente va en bici y hoy es peligroso; en otras ciudades los negocios no perdieron clientes.", "*…lleva cinco años aumentando… lo cual es peligrosísimo… los negocios… no han perdido clientes.*"),
    read("U62.L06.a04", "G85", "*Contesta*: ¿qué datos usa?", COLUMN, ["(alcaldia|city|council|cinco anos|five years|aument|increas|otras ciudades|other cities)"], "Los datos de la alcaldía: el número de ciclistas lleva cinco años aumentando; y lo que pasó en otras ciudades.", "*Los datos de la propia alcaldía dicen que…*"),
    read("U62.L06.a05", "G85", "*Contesta*: ¿qué le reconoce a los comerciantes?", COLUMN, ["(coche|car|clientes|customers|razon|right|estacionamiento|parking|carga|loading|escuch|listen)"], "Que muchos de sus clientes llegan en coche; propone lugares de carga y descarga o estacionamiento cerca.", "*Don Arturo tiene razón cuando dice que muchos de sus clientes llegan en coche…*"),
    read("U62.L06.a06", "G85", "*¿Cuál es el tono* del final, y cómo lo sabes?", COLUMN, ["(ironi|sarcas|burla|mock|joke|broma|opuesto|opposite|no funciona|doesn't work|trafico|traffic)"], "Irónico: dice que el tráfico «sí funciona perfectamente», que es lo contrario de lo que piensa.", "*Eso, al parecer, sí funciona perfectamente.*"),
    own(
      "U62.L06.a07",
      "G85",
      "*Escribe* dos oraciones: ¿estás de acuerdo con la autora? ¿Por qué?",
      AGREE,
      `^(?=.*${at("(estoy de acuerdo|no estoy de acuerdo|coincido|creo que|pienso que|me parece que|en mi opini[oó]n|para m[ií])")})(?=.*${at("(porque|ya que|pues|por eso|como)")})${notCopy(AGREE)}${PARA}$`,
      "What counts: your position and a reason (*porque, ya que…*).",
      { long: true, scene: COLUMN },
    ),
    wrapup(
      "U62.L06.a08",
      ["A column: thesis, arguments with data, a concession, and a tone (here, ironic at the end).", "Irony says the opposite: *sí funciona perfectamente*."],
      ["Next: summarising and commenting on a news story."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L07 — commenting on the news

const MY_COMMENT =
  "Según el noticiero «Hoy en la ciudad», el Museo del Ferrocarril de Santa María volvió a abrir sus puertas tras dos largos años de trabajos de restauración. Su directora, Inés Varela, explicó que el edificio estaba muy dañado y que lo restauraron por completo. Además, anunciaron que durante el primer fin de semana no se va a cobrar la entrada. En mi opinión, es una noticia excelente, por varias razones. En primer lugar, el museo es uno de los pocos lugares de la colonia en los que se puede aprender historia gratis o casi gratis, lo cual es muy importante para las familias. En segundo lugar, un edificio cuyas paredes se estaban cayendo era un peligro para los vecinos. Es cierto que dos años de obras fueron muchos, y que los comerciantes de la zona se quejaron del ruido y del polvo. Sin embargo, creo que valió la pena esperar. Ahora todo depende de que la gente vaya y de que el museo organice actividades para los niños. El número de visitantes va a ir aumentando si el museo se vuelve parte de la vida de la colonia. En conclusión, ojalá que esta vez el museo se quede abierto muchos años.";

const L07: Lesson = {
  id: "U62.L07",
  slug: "u62-l07",
  title: "Comentar la noticia",
  profile: "ES",
  minutes: "14–16",
  objective: "Summarise a news story and comment on it in writing.",
  version: "1",
  after: ["U62.L06"],
  activities: [
    {
      id: "U62.L07.a01",
      kind: "explain",
      step: 4,
      title: "Resumen y comentario",
      concepts: ["G84", "G86", "G87"],
      blocks: [
        { kind: "text", text: "Dos párrafos. **Resumen:** qué pasó, quién, dónde, cuándo y según quién; sin opinión y sin copiar más de cinco palabras seguidas. **Comentario:** tu postura, dos argumentos, una concesión y una conclusión." },
        { kind: "text", text: "Usa lo de esta unidad: verbos de cita (*informó, explicó, según*), un relativo complejo (*lo cual, cuyo, en el que*), un verbo con preposición (*depender de, contar con*) y una perífrasis (*sigue subiendo, va aumentando*)." },
        { kind: "note", text: `**In English:** pick one story from the news programme. ${RUBRIC_NOTE}` },
      ],
    },
    pick("U62.L07.a02", "G84", "«La directora explicó que el edificio fue restaurado por completo.» ¿Es resumen o comentario?", ["resumen", "comentario"], 0, "It reports what a source said, with no opinion: summary."),
    pick("U62.L07.a03", "G84", "«Creo que valió la pena esperar dos años.» ¿Es resumen o comentario?", ["comentario", "resumen"], 0, "*Creo que*: an opinion, so comment."),
    own(
      "U62.L07.a04",
      "G84",
      "*Escribe* el resumen y el comentario de una nota del noticiero (200–280 palabras). Incluye dos verbos de cita, un relativo complejo, un verbo con preposición, una perífrasis y dos marcadores. No copies más de cinco palabras seguidas.",
      MY_COMMENT,
      `^${words(200)}(?!(\\S+\\s+){300})${times(2, CITE)}(?=.*${at(REL_C)})(?=.*${at(PREPV)})(?=.*${at(PERIF)})${times(2, MARK)}${NO_PREP_ENGLISH}${NO_SEGUIR_INF}${noCopyFrom(NEWS.lines.map((l) => l.es).join(" "))}${notCopy(MY_COMMENT)}${PARA}$`,
      "What counts: 200–280 words, two citing verbs, a complex relative, a verb with its preposition, a periphrasis, two markers, and no run of six words copied from the programme. The overall judgement is «pendiente de revisión».",
      { long: true, scene: NEWS, placeholder: "Según…" },
    ),
    wrapup(
      "U62.L07.a05",
      ["Summary first (facts and sources, no opinion), then your comment (position, arguments, concession, conclusion).", "In your own words: never six words in a row from the source."],
      ["Next: the Unit 62 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U62.L08 — check

const SCHOOL: Block = {
  kind: "dialogue",
  lines: [
    { who: "La Voz de Santa María · Regreso a clases", es: "Más de dos mil alumnos de la colonia Santa María regresan a clases este lunes. La directora de la Secundaria 14, Laura Méndez, informó que tres escuelas siguen sin terminar las obras de los baños, lo cual preocupa a muchas familias. Según la alcaldía, las obras van avanzando y estarán listas en dos semanas. Mientras tanto, los alumnos de esas escuelas tomarán clases en el salón de usos múltiples del mercado. Los padres de familia, cuyas quejas empezaron en agosto, insisten en que les den una fecha segura." },
  ],
};
const SUMMARY = "Este lunes regresaron a clases los alumnos de Santa María. La directora Laura Méndez explicó que en tres escuelas todavía no se terminan los baños. La alcaldía asegura que faltan dos semanas para terminarlos; mientras, esos estudiantes tendrán clases en el salón del mercado. Las familias, que están molestas desde agosto, piden una fecha clara y temen que el retraso afecte a sus hijos.";

const L08: Lesson = {
  id: "U62.L08",
  slug: "u62-l08",
  title: "Comprobación de la Unidad 62",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, with a new news story, that you can understand it, use the unit's structures and summarise it in your own words.",
  version: "1",
  after: ["U62.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U62.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Una nota sobre el regreso a clases, frases con relativos, preposiciones y perífrasis, y un resumen sin copiar." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U62.L08.a02", "G84", "*Lee la nota*: ¿qué problema tienen tres escuelas?", SCHOOL, ["(bano|bathroom|toilet|restroom|obras|works|construction)"], "No han terminado las obras de los baños.", "*…tres escuelas siguen sin terminar las obras de los baños…*"),
    read("U62.L08.a03", "G84", "*Contesta*: ¿dónde van a tomar clases esos alumnos mientras tanto?", SCHOOL, ["(mercado|market|salon|hall)"], "En el salón de usos múltiples del mercado.", "*…tomarán clases en el salón de usos múltiples del mercado.*"),
    read("U62.L08.a04", "G84", "*Contesta*: ¿qué piden los padres?", SCHOOL, ["(fecha|date)"], "Una fecha segura.", "*…insisten en que les den una fecha segura.*"),
    write("U62.L08.a05", "G84", "*Completa*: «Cerraron la escuela, ___ afectó a muchas familias.»", ["lo cual", "lo que"], "The whole idea: *lo cual*.", { placeholder: "el relativo", wrong: [loCualQue("que")] }),
    write("U62.L08.a06", "G84", "*Completa*: «La escuela ___ estudié tenía un patio enorme.»", ["en la que", "en que", "donde", "en la cual"], "*En la que* (or *donde*).", { placeholder: "el relativo", wrong: [noPrep("que", "en la que")] }),
    write("U62.L08.a07", "G84", "*Completa*: «Es una maestra ___ alumnos la quieren mucho.»", ["cuyos"], "*Cuyos alumnos*.", { placeholder: "el relativo", wrong: [cuyoAgree("cuyo", "cuyos alumnos")] }),
    write("U62.L08.a08", "G86", "*Completa*: «Todo depende ___ la alcaldía.»", ["de"], "*Depender de*.", { placeholder: "la preposición", wrong: [english("en", "depender de")] }),
    write("U62.L08.a09", "G86", "*Completa*: «Los padres insisten ___ que les den una fecha.»", ["en"], "*Insistir en que*.", { placeholder: "la preposición" }),
    write("U62.L08.a10", "G86", "*Completa*: «Mi hijo sueña ___ ser maestro.»", ["con"], "*Soñar con*.", { placeholder: "la preposición", wrong: [english("de", "soñar con")] }),
    write("U62.L08.a11", "G87", "*Completa*: «Las obras siguen ___ (avanzar).»", ["avanzando"], "*Siguen avanzando*.", { placeholder: "el verbo", wrong: [seguirInf("avanzar", "siguen avanzando")] }),
    write("U62.L08.a12", "G87", "*Completa*: «Llevo tres semanas ___ (esperar) una respuesta.»", ["esperando"], "*Llevo tres semanas esperando*.", { placeholder: "el verbo", wrong: [{ answer: "espero", feedback: "After *llevo tres semanas*, the gerund: *esperando*.", tag: "llevar-sin-gerundio" }] }),
    write("U62.L08.a13", "G87", "*Completa*: «Poco a poco la colonia va ___ (cambiar).»", ["cambiando"], "*Va cambiando*.", { placeholder: "el verbo" }),
    write("U62.L08.a14", "G84", "*Completa*: «El vecino ___ te conté se mudó.»", ["del que", "de quien", "del cual"], "*Del que* (or *de quien*): *contar de*.", { placeholder: "el relativo", wrong: [noPrep("que", "del que")] }),
    own(
      "U62.L08.a15",
      "G84",
      "*Resume* la nota en 60–90 palabras, con tus palabras: no copies más de cinco palabras seguidas.",
      SUMMARY,
      `^${words(60)}(?!(\\S+\\s+){100})(?=.*${at(CITE)})${noCopyFrom(SCHOOL.lines[0].es)}${notCopy(SUMMARY)}${PARA}$`,
      "What counts: 60–90 words, at least one citing verb (*explicó, según…*), and no run of six words copied from the story.",
      { long: true, scene: SCHOOL, activityType: "OP" },
    ),
    wrapup(
      "U62.L08.a16",
      ["Unit 62 check done: a news story, relatives, prepositions, periphrases, and a summary in your own words.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 63, *El español en el mundo*."],
    ),
  ],
};

export const UNIT_62: Unit = {
  id: "U62",
  slug: "u62",
  number: 62,
  level: "b2",
  course: "B2.3",
  title: "Noticias y televisión",
  english: "News and TV",
  purpose:
    "Follow a news programme and read an opinion column, and summarise and comment on a story: lo cual, cuyo, en el que; verbs with their preposition (depender de, soñar con); and processes in progress (sigue subiendo, va mejorando).",
  note: "The programme, the newspaper and everyone in them are invented. Anda buscando is everyday Mexican Spanish. Read the transcript for now; the reviewed audio comes later. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
