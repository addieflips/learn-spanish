// Unit 64 — Comprobación de nivel B2 (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 64 (U64.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// No new concepts. L01–L03 integrate all of B2 (a debate about short-term
// rentals in the centre, the argumentative text with rubric A as a checklist,
// an unscripted negotiation); L04 is the B2 level check (level-check.ts,
// B2_LEVEL_CHECK), skill by skill at 80 % (CU3, CB2-10), like U47.L04:
// reading, writing and written interaction count; listening (the radio
// debate) waits for reviewed audio (CB2-15) and speaking stays practice (M6).
// Rubrics A–C (§10.3): the ✔ points are checked by these patterns; the ◐
// points, and paragraphing (the grader joins lines), are «pendiente de
// revisión» (RUBRIC_NOTE). The negotiation has two branches (CB2-16): until a
// scenario partner can react to what the learner writes, both are played in
// turn. The barrio de San Juan, the hostel, the salon, the park, the airline,
// the newspaper and everyone in them are invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import {
  ARG_CLOSE,
  ARG_MARK,
  CALM,
  CONCEDE,
  DEADLINE,
  FORMAL_EMAIL,
  NO_SI_COND,
  NO_TU,
  PARA_QUE,
  POLITE,
  RUBRIC_NOTE,
  SI_IRREAL,
  STANCE,
  distinctN,
  noCopyFrom,
  noIndAfter,
  subjAfter,
} from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_64_CONTENT_KEY = "sobremesa-lesson-content-u64";

// ---------------------------------------------------------------------------
// Pattern snippets

/** B2 structures for rubric A, criterion 3: purpose, time, doubt, an unknown antecedent, an unreal condition. */
const B2_STRUCTURES = [
  subjAfter(PARA_QUE),
  subjAfter("(cuando|en cuanto|hasta que|antes de que|sin que|despu[eé]s de que)"),
  subjAfter("(no creo que|no pienso que|dudo que|es posible que|puede que|no es cierto que)"),
  subjAfter("((alguien|algo|nadie|nada|alg[uú]n [a-záéíóúñü]+|alguna [a-záéíóúñü]+|ning[uú]n [a-záéíóúñü]+|ninguna [a-záéíóúñü]+) que)"),
  at(SI_IRREAL),
];
/** No mood slips after the conjunctions that always take the subjunctive (aunque and cuando can take either). */
const NO_MOOD_SLIP = `${noIndAfter(PARA_QUE)}${noIndAfter("(antes de que|sin que)")}${noIndAfter("(no creo que|dudo que|no pienso que|es posible que|puede que)")}${NO_SI_COND}`;
/** Rubric A: length, a position, four markers, a concession, a conclusion, three different B2 structures, no mood slips. */
const ARGUMENT = (model: string, source = "") =>
  `^${words(250)}(?!(\\S+\\s+){380})(?=.*${at(STANCE)})${times(4, ARG_MARK)}(?=.*${at(CONCEDE)})(?=.*${at(ARG_CLOSE)})${distinctN(3, B2_STRUCTURES)}${NO_MOOD_SLIP}${source ? noCopyFrom(source) : ""}${notCopy(model)}${PARA}$`;

/** Turning down an offer politely (rubric C). */
const REJECT =
  "(le agradezco|les agradezco|se lo agradezco|me temo que|lamentablemente|desafortunadamente|no me es posible|no nos es posible|no podemos|no puedo|no me sirve|no nos sirve|se sale de|es m[aá]s de lo que|no nos alcanza|no me alcanza|no me resuelve|no es suficiente)";
/** A proposal with a condition. */
const CONDITION = "(siempre y cuando|siempre que|con la condici[oó]n de que|a cambio de|si|qu[eé] le parece si)";
/** Giving something up. */
const CONCESSION = "(est[aá] bien|de acuerdo|acepto|aceptamos|puedo|podemos|me parece bien|no hay problema|con gusto|podr[ií]amos)";
/** Closing the agreement explicitly. */
const SETTLE = "(quedamos en que|entonces quedamos|entonces,? (el|la|los|las|me|nos|le|usted|viajo|vamos)|de acuerdo,? entonces|perfecto,? entonces|trato hecho)";
/** No mood slips in a negotiation turn. */
const NO_SLIP_TURN = `${noIndAfter(`(${PARA_QUE}|siempre y cuando|con la condici[oó]n de que)`)}${NO_SI_COND}`;

// ---------------------------------------------------------------------------
// U64.L01 — Un tema de debate

const COLUMN: Block = {
  kind: "dialogue",
  lines: [
    { who: "«El centro no es un hotel» · columna de Inés Garza, La Voz de Santa María", es: "Hace diez años, en el barrio de San Juan vivían familias que llevaban generaciones ahí. Hoy, en la misma cuadra donde crecí, siete de cada diez casas se rentan por noche a turistas. No tengo nada contra los visitantes: el turismo trae empleo y ha llenado de vida calles que antes estaban abandonadas. Sin embargo, cuando una casa se renta por noche, deja de ser un hogar." },
    { who: "(sigue)", es: "El problema es que las rentas por noche pagan mucho más que las rentas por mes. Por eso los dueños prefieren a los turistas, y las familias que rentan tienen que irse a colonias lejanas, donde pasan dos horas diarias en el camión. Con ellas se van también la tienda de la esquina, la tortillería y la papelería, que ya no tienen clientes todo el año." },
    { who: "(sigue)", es: "Aunque reconozco que muchos dueños dependen de ese ingreso, creo que el ayuntamiento debe regular las rentas por noche. Propongo tres medidas: un registro obligatorio, un límite de noventa noches al año por casa y un impuesto cuyo dinero se use para vivienda accesible en el centro. Otras ciudades lo han hecho, y los turistas siguen llegando." },
    { who: "(sigue)", es: "Si no hacemos nada, en unos años el centro será un decorado bonito y vacío. Es necesario que actuemos antes de que se vaya la última familia." },
  ],
};
const INTERVIEW: Block = {
  kind: "dialogue",
  lines: [
    { who: "Entrevista · La Voz de Santa María", es: "Doña Carmen, ¿qué piensa de la propuesta de limitar las rentas por noche?" },
    { who: "Carmen Ríos, dueña del Hostal La Golondrina", es: "Mire, yo entiendo la preocupación. Nací en este barrio y también extraño a los vecinos que se fueron. Pero hace doce años mi casa se estaba cayendo y nadie quería rentarla. Con el hostal la arreglé, contraté a cuatro personas del barrio y les compro el pan y las tortillas a los negocios de aquí." },
    { who: "Entrevista · La Voz de Santa María", es: "¿Entonces está en contra de cualquier regulación?" },
    { who: "Carmen Ríos, dueña del Hostal La Golondrina", es: "No, no es eso. Estoy de acuerdo con un registro, para que todos paguemos impuestos y cumplamos las reglas de seguridad. Lo que me parece injusto es el límite de noventa noches: con eso, un hostal pequeño como el mío no sobrevive. El problema no son los negocios formales, sino los edificios completos que compran empresas de fuera para rentarlos por noche." },
    { who: "Entrevista · La Voz de Santa María", es: "¿Y qué propone usted?" },
    { who: "Carmen Ríos, dueña del Hostal La Golondrina", es: "Que se distinga entre quien renta un cuarto o una casa y quien tiene veinte departamentos. Y que el dinero de los impuestos se use para arreglar las casas viejas del centro, siempre y cuando se renten a familias." },
  ],
};
const BOTH: Block = { kind: "dialogue", lines: [...COLUMN.lines, ...INTERVIEW.lines] };
const SYNTHESIS =
  "Inés Garza quiere que el ayuntamiento limite las rentas por noche para que las familias no se vayan del centro. En cambio, doña Carmen acepta un registro, pero cree que el límite de noventa noches acabaría con los negocios pequeños como su hostal.";

const L01: Lesson = {
  id: "U64.L01",
  slug: "u64-l01",
  title: "Un tema de debate",
  profile: "RI",
  minutes: "12–14",
  objective: "Read two texts on the same social issue and tell their positions apart.",
  version: "1",
  after: ["U63.L05"],
  activities: [
    {
      id: "U64.L01.a01",
      kind: "explain",
      step: 1,
      title: "Prepárate para la comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Antes de la comprobación de nivel, un tema con dos posturas: **las rentas por noche en el centro**. Lee una columna a favor de regularlas y una entrevista a la dueña de un hostal. Mientras lees, fíjate en **quién dice qué**, **qué propone cada una** y **en qué están de acuerdo**." },
        { kind: "note", text: "**In English:** no new grammar: this unit puts all of B2 together. *Rentar por noche* = short-term letting; *el ayuntamiento* = the city council; *un hogar* = a home; *el impuesto* = tax; *sobrevivir* = to survive." },
      ],
    },
    read("U64.L01.a02", "G85", "*Lee la columna*: ¿qué ha cambiado en la cuadra de Inés Garza?", COLUMN, ["(turist|tourist|noche|night|siete|seven|70)"], "Siete de cada diez casas se rentan por noche a turistas.", "*Hoy, en la misma cuadra donde crecí, siete de cada diez casas se rentan por noche a turistas.*"),
    read("U64.L01.a03", "G85", "*Contesta*: ¿qué tres medidas propone?", COLUMN, ["(registro|regist)", "(limite|limit|noventa|90)", "(impuesto|tax)"], "Un registro obligatorio, un límite de noventa noches al año y un impuesto para vivienda.", "*Propongo tres medidas: un registro obligatorio, un límite de noventa noches al año por casa y un impuesto…*"),
    read("U64.L01.a04", "G85", "*Lee la entrevista*: ¿por qué le parece injusto a doña Carmen el límite de noventa noches?", INTERVIEW, ["(hostal|hostel|pequeno|small|sobreviv|surviv|cerrar|close|negocio|business)"], "Porque con ese límite un hostal pequeño como el suyo no sobrevive.", "*…con eso, un hostal pequeño como el mío no sobrevive.*"),
    read("U64.L01.a05", "G85", "*Contesta*: ¿en qué medida están de acuerdo las dos?", BOTH, ["(registro|regist)"], "Las dos aceptan un registro obligatorio.", "Inés: *un registro obligatorio*. Carmen: *Estoy de acuerdo con un registro…*"),
    write("U64.L01.a06", "G85", "*¿Quién lo dice, Inés o Carmen?* «El problema no son los negocios formales.»", ["Carmen", "doña Carmen", "Carmen Ríos", "la dueña del hostal"], "Doña Carmen: she blames the companies that buy whole buildings.", { activityType: "GU", placeholder: "el nombre" }),
    write("U64.L01.a07", "G85", "*¿Quién lo dice?* «Cuando una casa se renta por noche, deja de ser un hogar.»", ["Inés", "Inés Garza", "la columnista"], "Inés Garza, in her column.", { activityType: "GU", placeholder: "el nombre" }),
    read("U64.L01.a08", "G85", "*¿Qué quiere decir* Inés con «un decorado bonito y vacío»?", COLUMN, ["(sin gente|without people|vacio|empty|nadie|no one|nobody|sin vecinos|sin familias|no (vive|viviria) nadie|turist|tourist|bonito pero|pretty but|solo para)"], "Que el centro se vería bonito, pero sin vecinos: solo para turistas.", "*…el centro será un decorado bonito y vacío.*"),
    own(
      "U64.L01.a09",
      "G85",
      "*Resume* las dos posturas en dos oraciones, con un marcador de contraste.",
      SYNTHESIS,
      `^${words(20)}(?=.*${at("(in[eé]s|garza|la columnista|la columna)")})(?=.*${at("(carmen|r[ií]os|la due[ñn]a|el hostal|su hostal)")})(?=.*${at("(mientras que|en cambio|por su parte|sin embargo|aunque|por otro lado|pero|a diferencia de)")})${notCopy(SYNTHESIS)}${PARA}$`,
      "What counts: both people (Inés, Carmen), what each wants, and a contrast marker (*en cambio, mientras que…*).",
      { long: true, scene: BOTH },
    ),
    wrapup(
      "U64.L01.a10",
      ["Two positions on the same issue: what each proposes, and where they agree (the register).", "Keep your notes: the next lesson is your own argumentative text on this topic."],
      ["Next: the argumentative text, with the rubric as a checklist."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U64.L02 — Texto argumentativo

const MODEL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Texto modelo · «Un domingo sin coches»", es: "Hoy en día se habla mucho de cerrar el centro a los coches los domingos. En mi opinión, es una buena idea, siempre y cuando haya transporte público suficiente. En primer lugar, las calles sin coches se llenan de familias, bicicletas y puestos, lo cual beneficia a los negocios pequeños. Además, el aire está más limpio, y es importante que los niños crezcan con espacios seguros para jugar." },
    { who: "(sigue)", es: "Es cierto que algunos comerciantes temen perder a los clientes que llegan en coche. Sin embargo, en las ciudades que lo han probado, las ventas de los domingos subieron. Por otro lado, no creo que sea justo para las personas mayores si no hay camiones que las acerquen. Por eso, propongo un servicio gratuito los domingos para que nadie se quede fuera. En conclusión, si cerráramos el centro a los coches un día a la semana, ganaríamos una ciudad más tranquila y más nuestra." },
  ],
};
const MY_TEXT =
  "Hoy en día se habla mucho de las rentas por noche en el centro. En mi opinión, el ayuntamiento debe regularlas, pero no creo que sea buena idea prohibirlas. En primer lugar, cuando una casa se renta solo a turistas, el barrio pierde vecinos, y con ellos cierran los negocios de siempre, como la tortillería o la papelería de la esquina. Muchas familias tienen que mudarse lejos, donde pasan horas en el camión para llegar al trabajo. Además, las rentas suben para todos, porque los dueños comparan cualquier precio con lo que ganarían con los turistas. Es cierto que el turismo trae empleo y que muchas casas viejas se han arreglado gracias a él. Doña Carmen, por ejemplo, contrató a gente del barrio y compra en los negocios de aquí. Por eso, me parece importante distinguir entre una familia que renta un cuarto y una empresa que compra edificios completos. Por otro lado, propongo un registro obligatorio para que paguen impuestos todos los que rentan y para que cumplan las reglas de seguridad. El dinero de esos impuestos debería usarse para arreglar vivienda en el centro, siempre y cuando se rente a familias a un precio justo. Si se aplicaran estas medidas, los turistas seguirían llegando y los vecinos podrían quedarse. Sin embargo, nada de esto va a funcionar hasta que participen los vecinos en las decisiones, porque son ellos quienes conocen el barrio. Además, cualquier regla debería revisarse cada año, ya que el turismo cambia muy rápido y lo que hoy funciona mañana puede quedarse corto. En conclusión, el centro necesita visitantes, pero sobre todo necesita gente que viva en él todo el año.";

const L02: Lesson = {
  id: "U64.L02",
  slug: "u64-l02",
  title: "Texto argumentativo",
  profile: "RI",
  minutes: "15–18",
  objective: "Write a 250–350-word argumentative text with the B2 rubric as a checklist.",
  version: "1",
  after: ["U64.L01"],
  activities: [
    {
      id: "U64.L02.a01",
      kind: "explain",
      step: 5,
      title: "La rúbrica como lista de revisión",
      concepts: [],
      blocks: [
        { kind: "text", text: "Antes de entregar, revisa tu texto con esta lista. **1) Tarea:** 250–350 palabras; una postura clara (*en mi opinión, estoy a favor*); al menos dos argumentos con marcador; una conclusión (*en conclusión, en resumen*). **2) Organización:** varios marcadores distintos (*en primer lugar, además, por otro lado, sin embargo*) y al menos una concesión (*es cierto que, si bien, aunque*). **3) Gramática:** al menos tres estructuras distintas de B2 con su modo (*para que + subjuntivo, cuando + subjuntivo para el futuro, no creo que + subjuntivo, si + imperfecto de subjuntivo*), sin copiar los textos que leíste. **4) Registro:** neutro y cuidado, sin palabras muy coloquiales." },
        { kind: "note", text: `**In English:** this is rubric A of B2 as a checklist. The checklist points are checked now; whether your arguments are relevant and flow well is shown as pending. ${RUBRIC_NOTE}` },
      ],
    },
    pick("U64.L02.a02", "G85", "*Revisa el texto modelo* (punto 1): ¿cuál es su postura?", ["A favor, con una condición: que haya transporte público suficiente.", "En contra: los comerciantes perderían clientes.", "No tiene postura: solo da datos."], 0, "*Es una buena idea, siempre y cuando haya transporte público suficiente.*", { scene: MODEL, wrong: { 1: { feedback: "That's the concession, not the position: *Es cierto que algunos comerciantes temen…*", tag: "marcador-funcion" } } }),
    pick("U64.L02.a03", "G85", "*Punto 2*: ¿qué oración es la concesión?", ["Es cierto que algunos comerciantes temen perder a los clientes que llegan en coche.", "En primer lugar, las calles sin coches se llenan de familias.", "En conclusión, ganaríamos una ciudad más tranquila."], 0, "*Es cierto que…* recognises the other side before answering it (*Sin embargo…*).", { scene: MODEL }),
    pick("U64.L02.a04", "G76", "*Punto 3*: ¿qué forma tiene la hipótesis de la conclusión?", ["si cerráramos…, ganaríamos", "si cerramos…, ganamos", "si cerraríamos…, ganaríamos"], 0, "*Si* + imperfect subjunctive, then the conditional.", { scene: MODEL, wrong: { 2: { feedback: "Never the conditional after *si*: *si cerráramos*.", tag: "si-condicional" } } }),
    pick("U64.L02.a05", "G85", "Según la lista, ¿qué **no** se puede comprobar todavía en el modelo?", ["Si los argumentos son pertinentes y la progresión es lógica.", "Si tiene una postura clara.", "Si tiene una concesión."], 0, "Relevance and flow need an overall judgement: «pendiente de revisión».", { scene: MODEL }),
    own(
      "U64.L02.a06",
      "G85",
      "*Escribe* tu texto argumentativo (250–350 palabras): ¿debe el ayuntamiento regular las rentas por noche en el centro? Usa tus notas de la lección anterior, sin copiar los textos.",
      MY_TEXT,
      ARGUMENT(MY_TEXT, [...COLUMN.lines, ...INTERVIEW.lines].map((l) => l.es).join(" ")),
      `What counts: 250–350 words; a position, four markers, a concession, a conclusion, and three different B2 structures with the right mood (*para que, cuando, no creo que, si + imperfect subjunctive…*); no six words in a row copied from the texts. ${RUBRIC_NOTE}`,
      { long: true, placeholder: "Hoy en día…" },
    ),
    wrapup(
      "U64.L02.a07",
      ["Your argumentative text, checked against rubric A: the checklist points now, the overall judgement later.", "Same checklist in the level check."],
      ["Next: a negotiation without a script."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U64.L03 — Negociación sin guion

const ARTURO = (es: string, who = "Llamada · don Arturo, Salón Los Arcos"): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const CARD_NOTES = "Objetivo: el salón el sábado 14 por nueve mil pesos. Mínimo: diez mil con sillas incluidas. Concesiones: cambiar al viernes o terminar a las nueve.";
const N1 = "Buenas tardes, don Arturo. Le llamo de la fundación Raíces del Barrio. Quisiera rentar el salón el sábado 14, de cuatro a diez de la noche, para unas ochenta personas. ¿Cuánto costaría?";
const N2 = "Le agradezco, pero doce mil es más de lo que tenemos. ¿Qué le parece si lo dejamos en nueve mil quinientos, siempre y cuando terminemos a las nueve?";
const N3 = "Está bien, aceptamos los diez mil. Pero el depósito completo hoy no nos es posible. ¿Podríamos darle la mitad hoy y el resto una semana antes?";
const N4 = "Entiendo, don Arturo. Si le confirmo hoy mismo y le dejo un depósito, ¿me podría respetar el precio de diez mil? Nosotros podríamos cambiar al viernes, si eso le ayuda.";
const N5 = "Me parece muy bien. Entonces quedamos en que el salón es nuestro el sábado 14, de cuatro a diez, por diez mil pesos con sillas incluidas. ¿Me lo podría mandar por escrito?";

const L03: Lesson = {
  id: "U64.L03",
  slug: "u64-l03",
  title: "Negociación sin guion",
  profile: "ES",
  minutes: "12–15",
  objective: "Negotiate with a goal and obstacles: turn down, counter-propose with a condition, concede and close.",
  version: "1",
  after: ["U64.L02"],
  activities: [
    {
      id: "U64.L03.a01",
      kind: "explain",
      step: 1,
      title: "Tu ficha antes de negociar",
      concepts: [],
      blocks: [
        { kind: "text", text: "Lucía organiza la cena anual de su fundación y llama a **don Arturo**, dueño del **Salón Los Arcos**, con *usted*. Antes de llamar, una ficha: **objetivo** (lo que quieres), **mínimo aceptable** (hasta dónde llegas) y **dos concesiones** que puedes hacer. En la llamada: rechaza con cortesía (*le agradezco, pero…*), contrapropón con una condición (*siempre y cuando, si…*), concede algo, pide aclaraciones (*¿eso incluye…?*) y cierra (*entonces quedamos en que…*)." },
        { kind: "note", text: "**In English:** don Arturo can react in two ways, and you practise both: first he raises the price for a Saturday, then (another call) he says someone else wants the date. A scenario partner that answers exactly what you write comes later. This is rubric C (negotiation); its overall judgement is pending." },
      ],
    },
    own("U64.L03.a02", "P13", "*Escribe tu ficha*: objetivo, mínimo aceptable y dos concesiones.", CARD_NOTES, `^${words(10)}(?=.*([0-9]|mil))${PARA}$`, "Your notes: what you want, how far you'll go, and two things you can give up.", { activityType: "GU", long: true, placeholder: "Objetivo: …" }),
    turn(
      "U64.L03.a03",
      "P13",
      "*Contesta* a don Arturo: qué necesitas (fecha, horario, personas) y pregunta el precio.",
      N1,
      `^${words(12)}(?=.*${at("(s[aá]bado|viernes|d[ií]a [0-9]+|[0-9]+ de)")})(?=.*${at("(personas|invitados|gente)")})(?=.*¿)${NO_TU}${PARA}$`,
      "What counts: the date, how many people, and a question about the price, with *usted*.",
      { long: true, scene: ARTURO("Salón Los Arcos, buenas tardes. ¿En qué le puedo servir?") },
    ),
    turn(
      "U64.L03.a04",
      "P13",
      "Don Arturo sube el precio por ser sábado. *Rechaza* con cortesía y *contrapropón* con una condición.",
      N2,
      `^(?=.*${at(REJECT)})(?=.*${at(CONDITION)})${NO_SLIP_TURN}${NO_TU}${PARA}$`,
      "What counts: a polite no (*le agradezco, pero…*) and a counter-offer with a condition (*siempre y cuando…, si…*), with *usted*.",
      { long: true, scene: ARTURO("Mire, para un sábado le sale en doce mil pesos. Entre semana son nueve mil, pero el sábado es otra cosa.") },
    ),
    turn(
      "U64.L03.a05",
      "P13",
      "Ahora exige el depósito completo hoy. *Concede* algo y *pide* una aclaración o propón otra forma de pago.",
      N3,
      `^(?=.*${at(CONCESSION)})(?=.*¿)${NO_SLIP_TURN}${NO_TU}${PARA}$`,
      "What counts: something you accept (*está bien, aceptamos…*) and a question (*¿podríamos…?, ¿eso incluye…?*).",
      { long: true, scene: ARTURO("Bueno, se lo dejo en diez mil. Pero necesito el depósito completo hoy mismo.") },
    ),
    turn(
      "U64.L03.a06",
      "P13",
      "*Otra llamada*: esta vez don Arturo empieza diciendo que alguien más quiere la fecha. *Mantén* tu objetivo con una propuesta con condición.",
      N4,
      `^(?=.*${at(CONDITION)})(?=.*${at(`(${POLITE}|podr[ií]amos|le parece)`)})${NO_SLIP_TURN}${NO_TU}${PARA}$`,
      "What counts: a proposal with a condition (*si le confirmo hoy…*) and a polite conditional (*¿me podría…?*).",
      { long: true, scene: ARTURO("Le soy sincero: hay otra persona interesada en el sábado 14 y me ofrece más.", "Otra llamada · don Arturo, Salón Los Arcos") },
    ),
    turn(
      "U64.L03.a07",
      "P13",
      "Don Arturo acepta. *Cierra* el acuerdo y pide que te lo confirme.",
      N5,
      `^(?=.*${at(SETTLE)})(?=.*(¿|confirm|por escrito|por correo))${NO_TU}${PARA}$`,
      "What counts: the agreement in your words (*entonces quedamos en que…*) and asking for confirmation.",
      { long: true, scene: ARTURO("Bueno, ándele. Diez mil, la mitad hoy y la otra mitad una semana antes. ¿Le parece?", "Otra llamada · don Arturo, Salón Los Arcos") },
    ),
    wrapup(
      "U64.L03.a08",
      ["A negotiation with obstacles: a polite no, a counter-offer with a condition, a concession, a question and a clear close.", "Both ways the call could go."],
      ["Next: the B2 level check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U64.L04 — Comprobación de nivel B2

const HOME_COLUMN: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Trabajar desde casa, ¿y la ciudad?» · columna de Ramón Treviño, La Voz de Santa María", es: "Hace unos años, muchas empresas descubrieron que sus empleados podían trabajar desde casa sin que bajara la productividad. Hoy, en nuestra ciudad, casi uno de cada cuatro empleados de oficina trabaja desde casa al menos tres días a la semana. Para ellos, el cambio ha sido enorme: ya no pasan dos horas diarias en el tráfico, comen con su familia y pueden vivir lejos del centro, donde las rentas son más baratas." },
    { who: "(sigue)", es: "Sin embargo, pocas veces nos preguntamos qué le pasa a la ciudad. La zona de oficinas de la avenida Hidalgo, que antes estaba llena a la hora de la comida, hoy está medio vacía de lunes a viernes. Las fondas, los puestos de jugos y las papelerías que vivían de esos clientes han cerrado o sobreviven a duras penas. Doña Mari, que lleva treinta años vendiendo comida corrida en la zona, me contó que ahora vende la mitad que antes." },
    { who: "(sigue)", es: "Es cierto que el trabajo desde casa tiene ventajas indiscutibles: menos coches, menos contaminación y más tiempo libre. No pretendo que volvamos al pasado. Pero si seguimos sin planear, tendremos colonias dormitorio llenas de gente que trabaja frente a una pantalla y zonas de oficinas convertidas en desiertos." },
    { who: "(sigue)", es: "Creo que la solución no es obligar a nadie a volver a la oficina, sino adaptar la ciudad. Los edificios de oficinas vacíos podrían convertirse en vivienda, lo cual devolvería vida a la zona. Los negocios de comida podrían instalarse en las colonias, donde ahora está la gente durante el día. Y el ayuntamiento debería apoyar espacios de trabajo compartido en cada barrio, para que quien trabaja desde casa no se sienta aislado." },
    { who: "(sigue)", es: "Trabajar desde casa llegó para quedarse. La pregunta no es si nos gusta, sino qué ciudad queremos construir alrededor de este cambio." },
  ],
};
const RULES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Reglamento del Parque Los Fresnos", es: "1. El parque abre de 6:00 a 21:00 horas. 2. Se permite usar asadores solo en el área de pícnic, con reservación previa en la administración. 3. Las mascotas deben ir con correa, y sus dueños recogerán sus desechos. 4. Se prohíbe usar bicicletas y patines en los andadores; se pueden usar en la ciclovía. 5. Los eventos de más de treinta personas requieren permiso de la administración con cinco días hábiles de anticipación. 6. No se permite vender productos sin autorización." },
  ],
};
const MY_TEXT_HOME =
  "Hoy en día muchas empresas se preguntan si deben pedir que sus empleados vuelvan a la oficina todos los días. En mi opinión, no es necesario, si bien el equipo debe verse en persona con frecuencia. Lo digo por experiencia, porque desde hace dos años trabajo en casa tres días a la semana y el resto en la oficina. En primer lugar, trabajar desde casa ahorra tiempo y dinero. Una persona que vive lejos puede perder dos horas al día en el tráfico, y ese tiempo lo podría usar para descansar o para estar con su familia. Además, muchas tareas se hacen mejor en silencio, sin interrupciones. Es cierto que en la oficina se aprende mucho de los compañeros, sobre todo al principio, y también es verdad que algunas personas se sienten solas en casa. Por eso, propongo un modelo mixto: dos o tres días en la oficina y el resto en casa, para que se conozcan los equipos sin que se pierdan las ventajas del trabajo a distancia. Por otro lado, la empresa debería ayudar a quien trabaja desde casa con una buena silla o con el internet, ya que no todos tienen un espacio cómodo. También es importante que haya reglas claras sobre los horarios, para que nadie tenga que contestar mensajes a medianoche. No creo que mejore nada obligar a todos a volver cada día; al contrario, es posible que los mejores empleados busquen otro trabajo. Si me pidieran ir todos los días, yo lo pensaría dos veces antes de quedarme. En conclusión, la oficina no debería ser una obligación diaria, sino un lugar de encuentro que tenga sentido para el trabajo de cada equipo.";
const AIRLINE: Block = {
  kind: "dialogue",
  lines: [{ who: "Correo · Aerolínea Sierra Azul, Atención a Clientes", es: "Estimado pasajero: Le informamos que su vuelo 512 de Guadalajara a Tijuana del viernes 20 fue cancelado por motivos operativos. Como compensación, le ofrecemos un vale por $1,500 para un vuelo futuro. Atentamente, Atención a Clientes." }],
};
const COMPLAINT =
  "Asunto: Vuelo 512 cancelado, reservación SAZ-2087. Estimados señores: Les escribo en relación con la cancelación de mi vuelo 512 de Guadalajara a Tijuana del viernes 20. Recibí su correo con la oferta de un vale por $1,500, pero me temo que no me resuelve el problema. Viajo a la boda de mi hermana el sábado 21 y ya pagué dos noches de hotel en Tijuana que no puedo cancelar. Entiendo que las cancelaciones por motivos operativos a veces son inevitables. Sin embargo, les propongo lo siguiente: que me cambien sin costo a otro vuelo que llegue antes del sábado al mediodía, siempre y cuando sea con su aerolínea o con una aerolínea asociada, y que me reembolsen la primera noche de hotel. Si no fuera posible, les agradecería que me devolvieran el importe completo del boleto. Les pido una respuesta en un plazo de dos días hábiles, ya que la boda es muy pronto. Quedo atento a su respuesta. Atentamente, Daniel Ortiz.";
const AGENT = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Chat · Aerolínea Sierra Azul · agente Salinas", es }] });
const C1 = "Le agradezco la opción, pero el domingo ya no me sirve: la boda es el sábado. ¿Podría cambiarme a un vuelo del sábado temprano, siempre y cuando llegue antes del mediodía?";
const C2 = "Está bien, acepto el vuelo de las siete. ¿Me podría decir a quién le pido el reembolso del hotel y en cuánto tiempo me contestan?";
const C3 = "Perfecto. Entonces quedamos en que viajo el sábado a las siete y en que me contestan lo del hotel en cinco días hábiles. ¿Me lo podría confirmar por correo, por favor?";

const L04: Lesson = {
  id: "U64.L04",
  slug: "u64-l04",
  title: "Comprobación de nivel B2",
  profile: "CP",
  minutes: "40–50",
  objective: "Show, skill by skill, what you can do at B2: read, write an argument, and negotiate in writing.",
  version: "1",
  after: ["U64.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U64.L04.a01",
      kind: "explain",
      step: 1,
      title: "What you can do at B2, skill by skill",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene tres partes que cuentan: **lectura** (una columna sobre el trabajo desde casa y el reglamento de un parque), **escritura** (formas de todo el nivel y un texto argumentativo de 250 a 350 palabras) e **interacción escrita** (un correo de queja a una aerolínea y el chat que sigue). Sin glosas. Puedes hacer cada parte en un día distinto: tu avance se guarda." },
        { kind: "note", text: `**In English:** each skill gets its own result, «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening (a radio debate) joins once reviewed audio exists, and speaking stays practice until the voice check is ready. ${RUBRIC_NOTE}` },
      ],
    },
    read("U64.L04.a02", "G85", "*Lectura.* Lee la columna: ¿está el autor en contra del trabajo desde casa? ¿Qué propone?", HOME_COLUMN, ["(adapt|ciudad|city|vivienda|housing|planear|plan|no (esta )?en contra|not against|no obligar|not force)"], "No está en contra: propone adaptar la ciudad, no obligar a nadie a volver.", "*Creo que la solución no es obligar a nadie a volver a la oficina, sino adaptar la ciudad.*", { not: "(si,? esta en contra|yes,? he is against)" }),
    read("U64.L04.a03", "G85", "*Contesta*: ¿qué le ha pasado a la zona de oficinas de la avenida Hidalgo?", HOME_COLUMN, ["(vacia|empty|sin gente|nadie|fonda|negocio|business|cerr|clos|vende|sell|clientes|customers|jugos|papeler)"], "Está medio vacía, y las fondas y los puestos que vivían de esos clientes han cerrado o venden menos.", "*…hoy está medio vacía… Las fondas, los puestos de jugos y las papelerías… han cerrado o sobreviven a duras penas.*"),
    read("U64.L04.a04", "G85", "*¿Por qué menciona* el autor a doña Mari?", HOME_COLUMN, ["(ejemplo|example|caso|case|mitad|half|vende menos|sells less|afect|affect|negocio|business|fonda|clientes|customers)"], "Como ejemplo de los negocios afectados: ahora vende la mitad.", "*…me contó que ahora vende la mitad que antes.*"),
    read("U64.L04.a05", "G82", "*Lee el reglamento*: la familia de Toño quiere hacer una carne asada el domingo en el pasto junto al lago, sin avisar. ¿Puede? ¿Qué tiene que hacer?", RULES, ["(no|not|cannot|can't)", "(picnic|reserv|administra)"], "No: solo en el área de pícnic y con reservación previa en la administración.", "*Se permite usar asadores solo en el área de pícnic, con reservación previa…*"),
    read("U64.L04.a06", "G82", "*Contesta*: hoy es jueves, y Kim quiere celebrar su cumpleaños en el parque con cuarenta personas este sábado. ¿Qué problema tiene?", RULES, ["(permiso|permit|administra|cinco|5|five|anticip|advance|tarde|late|tiempo|time|no (le )?da tiempo)"], "Necesita permiso con cinco días hábiles de anticipación, y ya no le da tiempo.", "*Los eventos de más de treinta personas requieren permiso… con cinco días hábiles de anticipación.*"),
    write("U64.L04.a07", "G70", "*Escritura.* *Completa*: «Te mando el enlace para que ___ (conectarse) a la junta.»", ["te conectes"], "Another subject after *para que*: subjunctive, *te conectes*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "te conectas", feedback: "*Para que* + another subject takes the subjunctive: *te conectes*.", tag: "para-que-indicativo" }],
    }),
    write("U64.L04.a08", "G76", "*Completa*: «Si ___ (vivir) más cerca de la oficina, iría caminando.»", ["viviera", "viviese"], "*Si* + imperfect subjunctive: *viviera*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "viviría", feedback: "Never the conditional after *si*: *si viviera*.", tag: "si-condicional" }],
    }),
    write("U64.L04.a09", "G71", "*Completa*: «En cuanto ___ (llegar) el técnico, le aviso.»", ["llegue"], "Something that hasn't happened yet: *en cuanto llegue*.", {
      placeholder: "el verbo",
      wrong: [
        { answer: "llega", feedback: "It hasn't happened yet: *en cuanto llegue*.", tag: "cuando-presente-futuro" },
        { answer: "llegará", feedback: "Never the future after *en cuanto*: *llegue*.", tag: "cuando-futuro" },
      ],
    }),
    write("U64.L04.a10", "G78", "*Completa*: «Cuando llegué a la estación, el último tren ya ___ (salir).»", ["había salido"], "Before another past: *ya había salido*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "salió", feedback: "It happened before you arrived: *ya había salido*.", tag: "pluscuam-por-preterito" }],
    }),
    own(
      "U64.L04.a11",
      "G85",
      "*Escribe* un texto argumentativo (250–350 palabras): ¿deberían las empresas pedir que se vuelva a la oficina todos los días?",
      MY_TEXT_HOME,
      ARGUMENT(MY_TEXT_HOME, HOME_COLUMN.lines.map((l) => l.es).join(" ")),
      `What counts: 250–350 words; a position, four markers, a concession, a conclusion, and three different B2 structures with the right mood; no six words in a row copied from the column. ${RUBRIC_NOTE}`,
      { long: true, placeholder: "Hoy en día…" },
    ),
    turn(
      "U64.L04.a12",
      "P15",
      "*Interacción.* *Contesta* el correo de la aerolínea (150–230 palabras): rechaza el vale con cortesía, explica tu situación con datos, haz una contrapropuesta con una condición y pide respuesta en un plazo.",
      COMPLAINT,
      `^${words(150)}(?!(\\S+\\s+){260})${FORMAL_EMAIL}(?=.*${at(POLITE)})(?=.*${at(REJECT)})(?=.*${at(CONDITION)})(?=.*${at(DEADLINE)})(?=.*[0-9])${CALM}${NO_SLIP_TURN}${notCopy(COMPLAINT)}${PARA}$`,
      "What counts: 150–230 words; a formal greeting with a colon, the reason, a polite no, a counter-offer with a condition, a figure or date, a polite request with a deadline, a formal closing, *usted* throughout, and no shouting.",
      { long: true, scene: AIRLINE, placeholder: "Asunto: …" },
    ),
    turn(
      "U64.L04.a13",
      "P13",
      "La aerolínea te escribe por chat. *Rechaza* con cortesía y *contrapropón* con una condición.",
      C1,
      `^(?=.*${at(REJECT)})(?=.*${at(CONDITION)})${NO_SLIP_TURN}${NO_TU}${PARA}$`,
      "What counts: a polite no and a counter-offer with a condition, with *usted*.",
      { long: true, scene: AGENT("Entiendo su molestia. Lo único que puedo ofrecerle es cambiar su vuelo al domingo 22 sin costo.") },
    ),
    turn(
      "U64.L04.a14",
      "P13",
      "*Concede* algo y *pide* una aclaración.",
      C2,
      `^(?=.*${at(CONCESSION)})(?=.*¿)${NO_SLIP_TURN}${NO_TU}${PARA}$`,
      "What counts: something you accept and a question to clarify (*¿a quién le pido…?, ¿eso incluye…?*).",
      { long: true, scene: AGENT("Puedo ponerlo en el vuelo del sábado a las siete de la mañana. Pero el reembolso del hotel no depende de mí.") },
    ),
    turn(
      "U64.L04.a15",
      "P13",
      "*Cierra* el acuerdo y pide que te lo confirmen.",
      C3,
      `^(?=.*${at(SETTLE)})(?=.*(¿|confirm|por escrito|por correo))${NO_TU}${PARA}$`,
      "What counts: the agreement in your words (*entonces quedamos en que…*) and asking for written confirmation.",
      { long: true, scene: AGENT("Con gusto. Le confirmo el vuelo del sábado a las siete y envío su solicitud de reembolso al área de reclamaciones; le contestarán en cinco días hábiles.") },
    ),
    wrapup(
      "U64.L04.a16",
      ["B2 level check done: you see a result for reading, writing and written interaction.", "Listening and speaking join once audio and the voice check are ready. Anything to reinforce comes back in your reviews."],
      ["Your level for each skill shows on Progreso."],
    ),
  ],
};

export const UNIT_64: Unit = {
  id: "U64",
  slug: "u64",
  number: 64,
  level: "b2",
  course: "B2.3",
  title: "Comprobación de nivel B2",
  english: "B2 level check",
  purpose:
    "Put all of B2 together: two positions on a social issue, your own argumentative text with the rubric as a checklist, a negotiation without a script, and the B2 level check, skill by skill.",
  note: "No new grammar. The level check reports reading, writing and written interaction separately («Logrado / Todavía no» at 80 %); listening and speaking join later. Nothing is locked. Every place, business and person here is invented.",
  lessons: [L01, L02, L03, L04],
};
