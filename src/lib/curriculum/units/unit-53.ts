// Unit 53 — El debate (Course B2.1, B2). Closes course B2.1.
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 53 (U53.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Markers that organise an argument (G85: introduce, order, give examples,
// concede, conclude), a debate on an invented programme («Mesa de café»;
// transcript until reviewed audio exists, with natural reductions *pa',
// 'tons* [V]), the formulas to take, give and take back the floor (P14), a
// debate scenario checked by the B2 argument rubric's rule-checkable points
// (CB2-5), and L05, the B2.1 course check (level-check.ts,
// B2_1_COURSE_CHECK): comprehension and writing, each «Logrado / Todavía no»
// at 80 % (CB2-10). Its argumentative text is 200–300 words, so long answers
// now go up to 3,000 characters (CB2-7). Debate topics are everyday ones with
// two reasonable positions; nothing partisan or religious.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CAUSE, PARA_QUE, RUBRIC_NOTE, noIndAfter, subjAfter } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_53_CONTENT_KEY = "sobremesa-lesson-content-u53";

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Markers that organise an argument (G85). */
const MARK =
  "(hoy en d[ií]a|se habla mucho de|en primer lugar|en segundo lugar|en tercer lugar|primero|por un lado|por otro lado|adem[aá]s|por [uú]ltimo|por ejemplo|es decir|por lo tanto|en conclusi[oó]n|en resumen|en definitiva|as[ií] que|sin embargo|en cambio|no obstante|aun as[ií]|de todos modos)";
/** A concession (U50). */
const CONCEDE = "(aunque|es cierto que|es verdad que|si bien|a pesar de|tiene raz[oó]n|tienes raz[oó]n|reconozco que|entiendo que)";
/** A clear position. */
const STANCE = "(estoy a favor|estoy en contra|creo que|pienso que|considero que|me parece que|mi postura|en mi opini[oó]n|desde mi punto de vista|yo s[ií] (creo|pienso)|no creo que)";
/** A closing marker. */
const CLOSE = "(en resumen|en conclusi[oó]n|en definitiva|para terminar|para cerrar|en pocas palabras|por lo tanto)";
/** Taking the floor politely. */
const TAKE = "(perd[oó]n que (lo|la|te|los|las) interrump[a-záéíóúñü]*|si me permite|si me permites|una cosa|disculpe|disculpa|perdone|perdona|un momento|con todo respeto)";
/** Taking it back. */
const RETAKE = "(como (le|te|les) dec[ií]a|volviendo a|regresando a|d[eé]jeme terminar|d[eé]jame terminar|perm[ií]tame terminar|perm[ií]teme terminar|lo que (le|te|les) quer[ií]a decir)";
/** Giving it. */
const CEDE = "((usted|t[uú]|ustedes) qu[eé] (opina|opinas|opinan|piensa|piensas|piensan)|adelante|lo escucho|la escucho|te escucho|los escucho|su turno|tu turno|qu[eé] opina usted|qu[eé] opinas t[uú])";
/** *Usted* forms only (the guest and the moderator). */
const NO_TU = "(?!.*(^|[ ¿¡,])(t[uú]|tienes|puedes|sabes|quieres|crees|dices|d[eé]jame|perm[ií]teme|te|ti|tus|oye|como te dec[ií]a)(?=[ ,.;:!?]|$))";

/** The B2.1 clauses with their subjunctive: purpose, time, concession, doubt. */
const B21 = [
  PARA_QUE,
  "(cuando|en cuanto|hasta que|antes de que|sin que|despu[eé]s de que)",
  "(aunque|a pesar de que)",
  "(no creo que|no pienso que|dudo que|es posible que|puede que|no es cierto que|no estoy segur[oa] de que)",
  "((alguien|algo|nadie|nada|alg[uú]n [a-záéíóúñü]+|alguna [a-záéíóúñü]+|ning[uú]n [a-záéíóúñü]+|ninguna [a-záéíóúñü]+) que)",
];
/** At least one B2.1 clause with its subjunctive. */
const ANY_B21 = `(?=.*(${B21.map(subjAfter).join("|")}))`;
/** No frequent indicative after any of them. */
const NO_IND_B21 = B21.map(noIndAfter).join("");
/** At least three different B2.1 clauses with their subjunctive. */
const THREE_B21 = (() => {
  const combos: string[] = [];
  for (let i = 0; i < B21.length; i++)
    for (let j = i + 1; j < B21.length; j++)
      for (let k = j + 1; k < B21.length; k++) combos.push([i, j, k].map((n) => `(?=.*${subjAfter(B21[n])})`).join(""));
  return `(${combos.join("|")})`;
})();

const markerFunction = (answer: string, fix: string) => ({
  answer,
  feedback: `That marker does another job here: *${fix}*.`,
  tag: "marcador-funcion",
});

// ---------------------------------------------------------------------------
// U53.L01

const PHONE = "Hoy en día casi todos los alumnos tienen celular. Por un lado, es útil: por ejemplo, sirve para buscar una palabra o avisar en una emergencia. Por otro lado, distrae mucho en clase. Por lo tanto, creo que la escuela debería permitirlo solo en el recreo.";

const L01: Lesson = {
  id: "U53.L01",
  slug: "u53-l01",
  title: "En primer lugar, por lo tanto",
  profile: "PE",
  minutes: "9–11",
  objective: "Organise a written argument with markers: introduce, order, give examples, concede and conclude.",
  version: "1",
  after: ["U52.L05"],
  activities: [
    {
      id: "U53.L01.a01",
      kind: "explain",
      step: 2,
      title: "Cinco funciones",
      concepts: ["G85"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Hoy en día… · Se habla mucho de…", en: "introduce the topic" },
            { es: "En primer lugar… · Además… · Por un lado… por otro lado… · Por último…", en: "order your reasons" },
            { es: "Por ejemplo… · Es decir…", en: "give an example, rephrase" },
            { es: "Aunque… · Es cierto que…, pero…", en: "concede (Unit 50)" },
            { es: "Por lo tanto… · En conclusión… · En resumen…", en: "a consequence · close the text" },
          ],
        },
        { kind: "text", text: "*Por lo tanto* introduce una **consecuencia**; *en conclusión* **cierra** el texto (no va a la mitad). No repitas *además* en cada oración: alterna con *por otro lado, también*." },
        { kind: "text", text: "Vocabulario: *la ventaja, la desventaja, el modelo mixto, hoy en día*." },
        { kind: "note", text: "**In English:** *por lo tanto* = therefore; *por un lado… por otro* = on the one hand… on the other." },
      ],
    },
    build("U53.L01.a02", "G85", "*Ordena* el texto.", ["Hoy en día, muchas personas trabajan desde casa.", "En primer lugar, ahorran tiempo de traslado.", "Además, hay menos tráfico en la ciudad.", "Por otro lado, algunas personas se sienten solas.", "Por lo tanto, la mejor opción es un modelo mixto."], "Introduce, order the reasons, the other side, then the consequence."),
    pick("U53.L01.a03", "G85", "¿Para qué sirve *por lo tanto*?", ["para presentar una consecuencia", "para añadir otra idea", "para dar un ejemplo"], 0, "*Por lo tanto* = therefore."),
    pick("U53.L01.a04", "G85", "¿Dónde va *en conclusión*?", ["al final del texto", "en el segundo párrafo"], 0, "It closes the text."),
    write("U53.L01.a05", "G85", "*Completa* sin banco: «___, el celular ayuda en una emergencia.» (la primera razón)", ["En primer lugar", "Primero"], "To order: *en primer lugar*.", {
      placeholder: "el marcador",
      accepted: [{ answer: "Por un lado", feedback: "Correct if another side follows (*por otro lado*).", tag: "marcador-registro" }],
    }),
    write("U53.L01.a06", "G85", "*Completa*: «Muchos alumnos se distraen. ___, algunos lo usan para copiar en los exámenes.» (añadir)", ["Además"], "To add: *además*.", {
      placeholder: "el marcador",
      accepted: [{ answer: "También", feedback: "Correct: *también* adds too.", tag: "marcador-registro" }],
      wrong: [markerFunction("Por lo tanto", "además (to add); por lo tanto introduces a consequence")],
    }),
    write("U53.L01.a07", "G85", "*Completa*: «Hay aplicaciones útiles, ___, los diccionarios y las calculadoras.» (ejemplo)", ["por ejemplo", "como"], "To give an example: *por ejemplo*.", {
      placeholder: "el marcador",
      wrong: [markerFunction("por lo tanto", "por ejemplo")],
    }),
    write("U53.L01.a08", "G85", "*Completa*: «Los alumnos se distraen mucho. ___, la escuela decidió guardar los celulares en clase.» (consecuencia)", ["Por lo tanto", "Por eso", "Así que", "En consecuencia"], "A consequence: *por lo tanto*.", {
      placeholder: "el marcador",
      wrong: [markerFunction("Además", "por lo tanto (a consequence); además only adds")],
    }),
    write("U53.L01.a09", "G85", "*Completa*: «___, el celular tiene ventajas y desventajas, y lo importante es usarlo bien.» (cerrar el texto)", ["En conclusión", "En resumen"], "To close the text: *en conclusión*.", {
      placeholder: "el marcador",
      accepted: [{ answer: "En definitiva", feedback: "Correct, a little more formal.", tag: "marcador-registro" }],
      wrong: [markerFunction("Por lo tanto", "en conclusión (to close); por lo tanto introduces a consequence")],
    }),
    own(
      "U53.L01.a10",
      "G85",
      "*Escribe* un párrafo sobre el celular en la escuela: una ventaja y una desventaja, con al menos cuatro marcadores.",
      PHONE,
      `^${words(35)}${times(4, MARK)}(?!(en conclusi[oó]n|en resumen))${notCopy(PHONE)}${PARA}$`,
      "What counts: 35 words or more and four markers (*hoy en día, por un lado, por ejemplo, por otro lado, por lo tanto…*), with *en conclusión* only at the end.",
      { long: true },
    ),
    wrapup(
      "U53.L01.a11",
      ["Markers: introduce, order, give examples, concede, conclude.", "*Por lo tanto* = a consequence; *en conclusión* closes the text."],
      ["Next: a debate on «Mesa de café»."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U53.L02

const DEBATE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Moderadora · «Mesa de café»", es: "Buenas noches. Hoy hablamos de un tema que divide a muchas familias: ¿deben las escuelas prohibir el celular? Me acompañan la maestra Rebeca Salas y el señor Jorge Méndez, papá de dos alumnos de secundaria. Maestra, adelante." },
    { who: "Maestra Rebeca Salas", es: "Gracias. Yo estoy a favor de prohibirlo durante el horario escolar. En primer lugar, los alumnos no ponen atención: miran el celular cada dos minutos. Además, las redes sociales traen problemas de acoso que empiezan en el salón." },
    { who: "Señor Jorge Méndez", es: "Mire, yo entiendo eso, pero prohibirlo del todo no es la solución. Mi hija necesita el celular por si hay una emergencia; ella toma dos camiones pa' llegar a la escuela. Y 'tons, ¿cómo me avisa si pasa algo? Además, el celular también sirve pa' aprender, si se usa bien…" },
    { who: "Maestra Rebeca Salas", es: "Perdón que lo interrumpa, pero para emergencias está el teléfono de la dirección. Los papás siempre pueden llamar ahí." },
    { who: "Señor Jorge Méndez", es: "Como le decía: no digo que lo usen en clase. Estoy de acuerdo en que en clase no debe haber celulares. Lo que propongo es que lo guarden en la mochila y lo puedan usar en el recreo y a la salida. Así aprenden a ser responsables." },
    { who: "Moderadora · «Mesa de café»", es: "Entonces los dos coinciden en algo: en clase, nada de celulares. La diferencia es qué hacer el resto del día. Maestra, ¿cómo responde a lo de la responsabilidad?" },
  ],
};
const CONVINCED = "Me convenció más el argumento del papá, porque una prohibición total no les enseña a los alumnos a usar el celular con responsabilidad.";

const L02: Lesson = {
  id: "U53.L02",
  slug: "u53-l02",
  title: "Un debate televisado",
  profile: "CO",
  minutes: "10–12",
  objective: "Follow a debate: each person's position, their arguments, where they agree, and how they take the floor.",
  version: "1",
  after: ["U53.L01"],
  activities: [
    {
      id: "U53.L02.a01",
      kind: "explain",
      step: 1,
      title: "Dos columnas",
      concepts: ["G85", "P14"],
      blocks: [
        { kind: "text", text: "Lee el debate (el audio llega cuando esté revisado) y toma notas en dos columnas: una para la maestra y otra para el papá. Cuando alguien interrumpe, fíjate qué dice para tomar la palabra." },
        {
          kind: "examples",
          items: [
            { es: "la moderadora · el invitado · la postura", en: "host · guest · position" },
            { es: "prohibir · regular · la distracción", en: "to ban · to regulate · distraction" },
            { es: "pa' · 'tons", en: "*para*, *entonces* in fast everyday speech (Mexico)" },
          ],
        },
        { kind: "note", text: "**In English:** answer in Spanish or English: what counts is understanding." },
      ],
    },
    pick("U53.L02.a02", "P14", "«Mi hija necesita el celular por si hay una emergencia.» ¿Quién lo dice?", ["el papá", "la maestra"], 0, "Jorge Méndez, the father."),
    pick("U53.L02.a03", "P14", "«Los alumnos no ponen atención.» ¿Quién lo dice?", ["la maestra", "el papá"], 0, "Rebeca Salas, the teacher."),
    read("U53.L02.a04", "P14", "*Lee el debate y contesta*: ¿cuál es la postura de cada uno?", DEBATE, ["(prohib|ban|forbid)", "(guard|mochila|backpack|recreo|break|regul|no del todo|not complet|not total|responsab)"], "La maestra quiere prohibirlo en la escuela; el papá no quiere prohibirlo del todo: que lo guarden y lo usen en el recreo.", "*Estoy a favor de prohibirlo… / prohibirlo del todo no es la solución.*"),
    read("U53.L02.a05", "P14", "*Contesta*: da dos argumentos de la maestra.", DEBATE, ["(atenci|attention|distra|mira|look)", "(acoso|bull|redes|social)"], "Los alumnos no ponen atención y las redes sociales traen acoso.", "*No ponen atención… las redes sociales traen problemas de acoso.*"),
    read("U53.L02.a06", "P14", "*Contesta*: da dos argumentos del papá.", DEBATE, ["(emergenc)", "(aprend|learn|responsab)"], "Emergencias (su hija toma dos camiones) y que sirve para aprender y ser responsables.", "*Por si hay una emergencia… también sirve pa' aprender… así aprenden a ser responsables.*"),
    read("U53.L02.a07", "P14", "*Contesta*: ¿en qué están de acuerdo?", DEBATE, ["(clase|class)"], "En que en clase no debe haber celulares.", "*Los dos coinciden en algo: en clase, nada de celulares.*"),
    read("U53.L02.a08", "P14", "*Contesta*: ¿qué dice la maestra para interrumpir, y qué dice el papá para retomar?", DEBATE, ["(perdon|sorry|interrump|interrupt)", "(como le decia|as i was saying)"], "«Perdón que lo interrumpa, pero…» y «Como le decía…».", "*Perdón que lo interrumpa, pero… / Como le decía…*"),
    own(
      "U53.L02.a09",
      "P14",
      "*Escribe* en dos oraciones qué argumento te convenció más y por qué.",
      CONVINCED,
      `^${words(12)}(?=.*${at(CAUSE)})${notCopy(CONVINCED)}${PARA}$`,
      "What counts: which argument and a reason (*porque, ya que…*).",
      { long: true },
    ),
    wrapup(
      "U53.L02.a10",
      ["You followed both positions, their arguments and where they agree.", "*Perdón que lo interrumpa* takes the floor; *como le decía* takes it back."],
      ["Next: interrupting and taking the floor back yourself."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U53.L03

const MOD = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const TAKE_MODEL = "Perdón que lo interrumpa, pero ese dato es de hace diez años. Hoy la situación es muy distinta.";
const RETAKE_MODEL = "Permítame terminar, por favor. Como le decía, las calles peatonales ayudan a los negocios porque la gente camina más despacio.";
const CEDE_MODEL = "Bueno, ya di mi opinión. Ana, ¿tú qué opinas?";
const CLOSE_MODEL = "En resumen, creo que las calles peatonales los domingos son una buena idea para que las familias disfruten la colonia.";

const L03: Lesson = {
  id: "U53.L03",
  slug: "u53-l03",
  title: "Interrumpir y retomar",
  profile: "PE",
  minutes: "8–10",
  objective: "Take, give and take back the floor politely, in the right register.",
  version: "1",
  after: ["U53.L02"],
  activities: [
    {
      id: "U53.L03.a01",
      kind: "explain",
      step: 2,
      title: "Los turnos",
      concepts: ["P14"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Perdón que lo/te interrumpa, pero… · Si me permite… · Una cosa…", en: "take the floor" },
            { es: "¿Tú qué opinas? · ¿Usted qué piensa? · Adelante.", en: "give it" },
            { es: "Como le/te decía… · Volviendo a lo de… · Permítame terminar.", en: "take it back" },
            { es: "Bueno, en resumen…", en: "close" },
          ],
        },
        { kind: "text", text: "Registro: con *usted* (un invitado, una moderadora): *perdón que lo interrumpa, si me permite, permítame terminar, como le decía*. *Déjame terminar* es de *tú*: a un moderador de *usted*, mejor *permítame terminar* (o *déjeme terminar*)." },
        { kind: "note", text: "**In English:** *perdón que lo interrumpa* = sorry to interrupt (you); *como le decía* = as I was saying." },
      ],
    },
    pick("U53.L03.a02", "P14", "Quieres interrumpir con respeto a un invitado al que le hablas de *usted*:", ["Perdón que lo interrumpa, pero…", "Oye, espérate tantito."], 0, "*Perdón que lo interrumpa* (usted)."),
    pick("U53.L03.a03", "P14", "Te interrumpieron y quieres seguir con tu idea:", ["Como le decía…", "Bueno, adiós."], 0, "*Como le decía* takes your turn back."),
    write("U53.L03.a04", "P14", "*Completa* (a la moderadora, de *usted*): «___ terminar, por favor.»", ["Permítame", "Déjeme"], "With *usted*: *permítame terminar*.", {
      placeholder: "…",
      wrong: [{ answer: "Déjame", feedback: "*Déjame* is *tú*. With *usted*: *permítame* (or *déjeme*) *terminar*.", tag: "turno-registro" }],
    }),
    write("U53.L03.a05", "P14", "*Completa* (a tu compañera, de *tú*): «Ya di mi opinión. ¿Tú qué ___?»", ["opinas", "piensas", "dices"], "Giving the floor: *¿tú qué opinas?*", { placeholder: "el verbo" }),
    turn(
      "U53.L03.a06",
      "P14",
      "El invitado (*usted*) da un dato viejo y sigue hablando. *Toma la palabra* con cortesía y di algo.",
      TAKE_MODEL,
      `^${words(8)}(?=.*${at(TAKE)})${NO_TU}${notCopy(TAKE_MODEL)}${PARA}$`,
      "What counts: a formula to take the floor with *usted* (*perdón que lo interrumpa, si me permite, disculpe…*) and what you want to say.",
      { long: true, scene: MOD("Invitado · ingeniero Ramos", "…y como dicen los estudios de 2010, cuando se cierran calles, los negocios pierden clientes, eso está comprobadísimo, y además…") },
    ),
    turn(
      "U53.L03.a07",
      "P14",
      "El ingeniero Ramos te interrumpió. *Retoma* tu idea (con *usted*).",
      RETAKE_MODEL,
      `^${words(8)}(?=.*${at(RETAKE)})${NO_TU}${notCopy(RETAKE_MODEL)}${PARA}$`,
      "What counts: a formula to take your turn back (*permítame terminar, como le decía, volviendo a…*), with *usted*.",
      { long: true, scene: MOD("Invitado · ingeniero Ramos", "No, no, no, eso no es así, perdone, pero…") },
    ),
    turn(
      "U53.L03.a08",
      "P14",
      "Terminaste. *Cede* la palabra a tu compañera Ana (*tú*).",
      CEDE_MODEL,
      `^(?=.*${at(CEDE)})${notCopy(CEDE_MODEL)}${PARA}$`,
      "What counts: a formula to give the floor (*¿tú qué opinas?, adelante…*).",
      { long: true, scene: MOD("Moderadora · «Mesa de café»", "Muy bien. ¿Alguien más quiere opinar?") },
    ),
    turn(
      "U53.L03.a09",
      "P14",
      "La moderadora pide una última palabra. *Cierra* tu intervención.",
      CLOSE_MODEL,
      `^${words(10)}(?=.*${at(CLOSE)})${notCopy(CLOSE_MODEL)}${PARA}$`,
      "What counts: a closing formula (*en resumen, en conclusión, para terminar…*) and your position in one sentence.",
      { long: true, scene: MOD("Moderadora · «Mesa de café»", "Nos queda un minuto. Una última palabra, por favor.") },
    ),
    wrapup(
      "U53.L03.a10",
      ["Take, give, take back and close the floor, with *usted* or *tú* as fits.", "Try it out loud with a friend: speaking is practice for now."],
      ["Next: your own debate."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U53.L04

const SCENE = (es: string, who = "Moderadora · «Mesa de café»"): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const OPEN = "Gracias. Yo estoy a favor de cerrar las calles a los coches los domingos. En primer lugar, las familias pueden caminar sin peligro. Además, por ejemplo, los negocios venden más porque la gente se queda más tiempo.";
const ANSWER = "Es cierto que algunos negocios pierden clientes al principio. Aun así, no creo que eso dure mucho: cuando la gente se acostumbre, va a regresar a pie.";
const BACK = "Si me permite terminar: como le decía, la idea es probar un mes para que los vecinos decidan con datos.";
const END = "En resumen, creo que cerrar la calle los domingos vale la pena, aunque hay que escuchar a los comerciantes.";

const L04: Lesson = {
  id: "U53.L04",
  slug: "u53-l04",
  title: "El debate",
  profile: "ES",
  minutes: "14–16",
  objective: "Debate a topic with a guest who defends the opposite position.",
  version: "1",
  after: ["U53.L03"],
  activities: [
    {
      id: "U53.L04.a01",
      kind: "explain",
      step: 4,
      title: "«Mesa de café»",
      concepts: ["G85", "P14"],
      blocks: [
        { kind: "text", text: "Elige un tema: **el celular en la escuela**, **el trabajo desde casa** o **las calles peatonales los domingos**. El invitado, el ingeniero Ramos (*usted*), defiende la postura contraria. Prepara tu postura, dos argumentos con ejemplo, una concesión y una respuesta a lo que te va a decir." },
        { kind: "text", text: "Usa algo de B2.1: *para que, cuando* + subjuntivo, *aunque, no creo que, dudo que…*" },
        { kind: "note", text: `**In English:** four turns: open, answer his data, take your turn back, close. ${RUBRIC_NOTE}` },
      ],
    },
    build("U53.L04.a02", "G85", "*Ordena* tu ficha de preparación.", ["Mi postura", "Primer argumento, con un ejemplo", "Segundo argumento, con un ejemplo", "Una concesión (aunque…, es cierto que…)", "Mi respuesta a lo que va a decir el otro", "El cierre"], "Position, arguments, concession, answer, close."),
    turn(
      "U53.L04.a03",
      "G85",
      "La moderadora te da la palabra. *Di* tu postura con dos argumentos ordenados.",
      OPEN,
      `^${words(25)}(?=.*${at(STANCE)})${times(2, MARK)}${NO_IND_B21}${notCopy(OPEN)}${PARA}$`,
      "What counts: a clear position (*estoy a favor/en contra, creo que…*) and two arguments with markers (*en primer lugar, además, por ejemplo…*).",
      { long: true, scene: SCENE("Bienvenidos. Usted eligió el tema de hoy. ¿Cuál es su postura? Adelante.") },
    ),
    turn(
      "U53.L04.a04",
      "G85",
      "El ingeniero Ramos da un dato contra tu postura. *Concede* algo y *responde*, con un subjuntivo de B2.1 y de *usted*.",
      ANSWER,
      `^(?=.*${at(CONCEDE)})${ANY_B21}${NO_IND_B21}${NO_TU}${notCopy(ANSWER)}${PARA}$`,
      "What counts: a concession (*es cierto que, aunque…*), a B2.1 clause with the subjunctive (*no creo que, cuando, para que…*), and *usted*.",
      { long: true, scene: SCENE("Con todo respeto, los datos dicen otra cosa: en una encuesta, siete de cada diez personas piensan lo contrario.", "Invitado · ingeniero Ramos") },
    ),
    turn(
      "U53.L04.a05",
      "P14",
      "El ingeniero te interrumpe. *Retoma* la palabra y termina tu idea.",
      BACK,
      `^${words(8)}(?=.*${at(`(${RETAKE}|si me permite)`)})${NO_IND_B21}${NO_TU}${notCopy(BACK)}${PARA}$`,
      "What counts: a formula to take your turn back (*permítame terminar, como le decía…*) and the end of your idea.",
      { long: true, scene: SCENE("No, no, perdone, pero eso es pura teoría…", "Invitado · ingeniero Ramos") },
    ),
    turn(
      "U53.L04.a06",
      "G85",
      "*Cierra* el debate con tu postura.",
      END,
      `^${words(10)}(?=.*${at(CLOSE)})${NO_IND_B21}${notCopy(END)}${PARA}$`,
      "What counts: a closing marker (*en resumen, en conclusión…*) and your position.",
      { long: true, scene: SCENE("Se nos acaba el tiempo. Su conclusión, por favor.") },
    ),
    wrapup(
      "U53.L04.a07",
      ["You opened with a position and two arguments, conceded, took your turn back and closed.", "Try the whole debate out loud in two minutes: speaking is practice for now."],
      ["Next: the B2.1 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U53.L05 — B2.1 course check

const ARTICLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Opinión · «¿Cuatro días de trabajo?» · por Marta Ibarra", es: "Hoy en día se habla mucho de la semana laboral de cuatro días. La idea es sencilla: trabajar de lunes a jueves, con el mismo sueldo, y descansar tres días. Algunas empresas en otros países ya la prueban, y en México empieza la conversación." },
    { who: "(sigue)", es: "En primer lugar, creo que la propuesta merece atención porque muchas personas viven cansadas. Pasan dos o tres horas al día en el transporte y llegan a casa sin energía para su familia. Con un día más de descanso, es posible que la gente trabaje con más concentración y que falte menos por enfermedad. Además, varias empresas que la probaron dicen que sus empleados hacen lo mismo en menos tiempo." },
    { who: "(sigue)", es: "Por otro lado, es cierto que no funciona igual en todos los sectores. Un hospital, una tienda o una escuela no pueden cerrar un día sin afectar a la gente. Tampoco es igual para una empresa grande que para un pequeño negocio familiar, donde cada persona hace de todo. Dudo que una fonda de tres empleados pueda cerrar los viernes sin perder clientes." },
    { who: "(sigue)", es: "Por lo tanto, no propongo cambiar todo de un día para otro. Propongo que las empresas que puedan hagan una prueba de seis meses, con reglas claras y midiendo los resultados, para que la decisión se tome con datos y no con miedo. Cuando terminen la prueba, sabremos si vale la pena." },
    { who: "(sigue)", es: "En conclusión, la semana de cuatro días no es una solución mágica, pero sí una pregunta seria: ¿trabajamos para vivir o vivimos para trabajar?" },
  ],
};
const MY_TEXT =
  "Hoy en día muchas escuelas discuten si deben prohibir el celular. En mi opinión, no es necesario prohibirlo del todo, pero sí hay que regularlo. En primer lugar, el celular es útil para que los alumnos busquen información y para que sus papás los localicen en una emergencia. Por ejemplo, muchos jóvenes toman dos o tres camiones para llegar a la escuela, y sus familias se quedan más tranquilas cuando pueden escribirles. Además, la escuela debe enseñar a usar la tecnología con responsabilidad, y eso no se aprende con una prohibición. Por otro lado, es cierto que el celular distrae mucho en clase. Aunque los maestros pidan atención, muchos alumnos revisan sus redes cada cinco minutos. Por eso propongo una regla clara: los celulares se guardan en la mochila durante las clases y se pueden usar en el recreo. No creo que esta regla sea perfecta, pero es más realista que una prohibición total. Cuando los alumnos entiendan por qué existe la regla, la van a respetar más. En conclusión, la mejor opción es enseñar a usar el celular, no esconderlo.";

const L05: Lesson = {
  id: "U53.L05",
  slug: "u53-l05",
  title: "Comprobación del curso B2.1",
  profile: "CP",
  minutes: "25–30",
  objective: "Show what you can do at the end of course B2.1: understand an opinion article and write an argument with the B2.1 subjunctive.",
  version: "1",
  after: ["U53.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U53.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B2.1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (un artículo de opinión sobre la semana de cuatro días) y **expresión** (frases con todas las cláusulas del curso y un texto argumentativo de 200 a 300 palabras). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: `**In English:** two parts, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening and speaking join the check later. ${RUBRIC_NOTE}` },
      ],
    },
    read("U53.L05.a02", "G85", "*Parte 1.* Lee el artículo y contesta: ¿cuál es la postura de la autora?", ARTICLE, ["(prueba|probar|try|trial|test|pilot|seis meses|six months|a favor|in favor|merece|deserv|seria|serious)"], "Está a favor de probarla: propone una prueba de seis meses en las empresas que puedan.", "*Propongo que las empresas que puedan hagan una prueba de seis meses.*"),
    read("U53.L05.a03", "G85", "*Contesta*: da dos argumentos a favor que menciona.", ARTICLE, ["(cansad|tired|transporte|commut|descans|rest|concentr|enferm|sick|falte|absen|mismo|same|menos tiempo|less time|familia|family)"], "La gente vive cansada; con más descanso trabajaría con más concentración, faltaría menos, y algunas empresas dicen que se hace lo mismo en menos tiempo.", "*Muchas personas viven cansadas… es posible que la gente trabaje con más concentración y que falte menos.*"),
    read("U53.L05.a04", "G85", "*Contesta*: ¿qué concesión hace la autora?", ARTICLE, ["(no funciona|doesn't work|does not work|not work|sector|hospital|tienda|store|shop|escuela|school|negocio|business|fonda)"], "Que no funciona igual en todos los sectores: hospitales, tiendas, escuelas o negocios pequeños.", "*Es cierto que no funciona igual en todos los sectores.*"),
    read("U53.L05.a05", "G85", "*¿Por qué crees que* propone una prueba y no un cambio inmediato?", ARTICLE, ["(dato|data|result|medir|measure|miedo|fear|riesgo|risk|segur|safe|comprob|check|saber|know|evidenc)"], "Para decidir con datos: si no funciona, no se pierde tanto.", "*Para que la decisión se tome con datos y no con miedo.*"),
    write("U53.L05.a06", "G70", "*Parte 2.* *Completa*: «Te lo explico para que lo ___ (entender).»", ["entiendas"], "Purpose, another person: *para que lo entiendas*.", { placeholder: "el verbo", wrong: [{ answer: "entiendes", feedback: "*Para que* always takes the subjunctive: *entiendas*.", tag: "para-que-indicativo" }] }),
    write("U53.L05.a07", "G71", "*Completa*: «Cuando ___ (llegar, tú), avísame.»", ["llegues"], "Not yet happened: *cuando llegues*.", {
      placeholder: "el verbo",
      wrong: [
        { answer: "llegas", feedback: "It hasn't happened yet: *cuando llegues*.", tag: "cuando-presente-futuro" },
        { answer: "llegarás", feedback: "Never the future after *cuando*: *llegues*.", tag: "cuando-futuro" },
      ],
    }),
    write("U53.L05.a08", "G72", "*Completa* (no sabes si va a llover): «Aunque ___ (llover) mañana, el debate sigue.»", ["llueva"], "Possible: *aunque llueva*.", { placeholder: "el verbo", wrong: [{ answer: "llueve", feedback: "Here it's only possible: *aunque llueva*.", tag: "aunque-indicativo-posible" }] }),
    write("U53.L05.a09", "G73", "*Completa*: «Buscamos a alguien que ___ (saber) moderar debates.»", ["sepa"], "Unknown: *que sepa*.", { placeholder: "el verbo", wrong: [{ answer: "sabe", feedback: "You don't know who yet: *que sepa*.", tag: "relativo-desconocido-indicativo" }] }),
    write("U53.L05.a10", "G74", "*Completa*: «No creo que la propuesta ___ (ser) mala.»", ["sea"], "Denied opinion: *no creo que sea*.", { placeholder: "el verbo", wrong: [{ answer: "es", feedback: "*No creo que* + subjunctive: *sea*.", tag: "no-creo-indicativo" }] }),
    write("U53.L05.a11", "G74", "*Completa*: «A lo mejor ___ (tener, ellos) razón.»", ["tienen"], "*A lo mejor* + indicative.", { placeholder: "el verbo", wrong: [{ answer: "tengan", feedback: "*A lo mejor* always takes the indicative: *tienen*.", tag: "a-lo-mejor-subjuntivo" }] }),
    write("U53.L05.a12", "G71", "*Completa*: «Salgo temprano antes de que ___ (empezar) el tráfico.»", ["empiece"], "*Antes de que* always + subjunctive.", { placeholder: "el verbo", wrong: [{ answer: "empieza", feedback: "*Antes de que* always takes the subjunctive: *empiece*.", tag: "antes-de-que-indicativo" }] }),
    write("U53.L05.a13", "G74", "*Completa*: «Creo que el nuevo horario ___ (ser) justo.»", ["es"], "Affirmed: *creo que es*.", { placeholder: "el verbo", wrong: [{ answer: "sea", feedback: "*Creo que* affirms: the indicative, *es*.", tag: "creo-subjuntivo" }] }),
    write("U53.L05.a14", "G85", "*Completa*: «Los alumnos se distraen mucho; ___, la escuela guardó los celulares.» (consecuencia)", ["por lo tanto", "por eso", "así que", "en consecuencia"], "A consequence: *por lo tanto*.", { placeholder: "el marcador", wrong: [markerFunction("además", "por lo tanto (a consequence)")] }),
    own(
      "U53.L05.a15",
      "G85",
      "*Escribe* un texto argumentativo (200–300 palabras) sobre uno de los temas del curso: el celular en la escuela, el trabajo desde casa, las calles peatonales o la semana de cuatro días. Incluye tu postura, dos argumentos con marcadores, una concesión, tres cláusulas distintas con subjuntivo (*para que, cuando, aunque, no creo que, alguien que…*) y una conclusión.",
      MY_TEXT,
      `^${words(200)}(?!(\\S+\\s+){330})(?=.*${at(STANCE)})${times(2, MARK)}(?=.*${at(CONCEDE)})${THREE_B21}${NO_IND_B21}(?=.*${at(CLOSE)})${notCopy(MY_TEXT)}${PARA}$`,
      "What counts: 200–300 words, a position, two markers, a concession, three different B2.1 clauses with the subjunctive, and a conclusion. The overall judgement is «pendiente de revisión».",
      { long: true, placeholder: "tu texto" },
    ),
    wrapup(
      "U53.L05.a16",
      ["Course B2.1 check done: an opinion article and your own argument.", "Each part shows «Logrado» or «Todavía no»; anything to reinforce comes back in your reviews."],
      ["Next: course B2.2, *Lo que habría pasado*: Unit 54, *Si tuviera*."],
    ),
  ],
};

export const UNIT_53: Unit = {
  id: "U53",
  slug: "u53",
  number: 53,
  level: "b2",
  course: "B2.1",
  title: "El debate",
  english: "The debate",
  purpose:
    "Defend a point of view: organise an argument with markers (en primer lugar, por lo tanto, en conclusión), follow a debate, take and give the floor politely, debate a guest on «Mesa de café», and the B2.1 course check.",
  note: "The programme, its guests and the article are invented. Pa' and 'tons are fast everyday Mexican speech. The debate's audio comes once reviewed. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
