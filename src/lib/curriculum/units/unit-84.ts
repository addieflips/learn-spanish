// Unit 84 — Mediar (Course C2.1, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §2, Unidad 84 (U84.L01–L03).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Mediation (CEFR 2020): explaining a specialised text to a particular
// person, in Spanish or in English, translating sense rather than words
// (rubric I), and interpreting a conversation turn by turn in the first
// person. English here is material and a target language for mediation,
// never the language of explanations (CC2-3). The medicine is invented and
// gives no real doses [V: salud]; the insurance letter, the subsidence
// article (no invented figures), the talavera negotiation, the condominium
// rules, the fragment and the speech are originals. U84.L03 is also the
// C2.1 course check (level-check.ts, C2_1_COURSE_CHECK).
import { pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { at } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, avoids, keeps } from "./c1";
import { NO_LEGAL, RUBRIC_NOTE_C2, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_84_CONTENT_KEY = "sobremesa-lesson-content-u84";

const G100 = "G100";
const G101 = "G101";
const G102 = "G102";
const G103 = "G103";

/** Catalogue senses practised in this unit. */
const CARD = {
  mediar: "avanzado-verbos-avanzados-2-mediar",
  destinatario: "trabajo-logistica-destinatario",
  instructivo: "v-el-instructivo",
  dosis: "avanzado-ciencia-y-salud-dosis",
  poliza: "avanzado-finanzas-personales-poliza",
  cobertura: "v-la-cobertura",
  deducible: "avanzado-finanzas-personales-deducible",
  contraindicacion: "v-la-contraindicacion",
  efecto: "v-el-efecto-secundario",
  hundimiento: "v-el-hundimiento",
  interpretar: "extra-verbos-3-interpretar",
  interprete: "avanzado-profesiones-interprete",
  trasladar: "avanzado-mas-verbos-avanzados-2-trasladar",
  ahorita: "mexico-ahorita",
  talavera: "v-la-talavera",
  pedido: "medio-trabajo-y-oficina-pedido",
  reglamento: "avanzado-leyes-y-gobierno-reglamento",
  claro: "v-el-lenguaje-claro",
};

/** A sense-for-sense translation (TS, productive): every key, none of the calques. */
const translate = (id: string, concept: string, prompt: string, model: string, keys: string[], calques: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity =>
  write(id, concept, prompt, [model], explanation, {
    activityType: "TS",
    step: 5,
    long: true,
    placeholder: "tu traducción",
    pattern: `^${keeps(...keys)}${calques ? avoids(calques) : ""}[^<>{}]{1,400}$`,
    ...extra,
  });

/** Interpreting a turn in the first person: no «dice que…» / «he says that…» at the start. */
const FIRST_ES = "(?!(el señor |mr\\.? |don )?(dice|daniels dice|ferm[ií]n dice|que dice) que)";
const FIRST_EN = "(?!(mr\\.? |señor |don )?(daniels |ferm[ií]n )?(he |she )?says (that )?)";
const interpret = (id: string, concept: string, prompt: string, model: string, keys: string[], first: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity =>
  write(id, concept, prompt, [model], explanation, {
    activityType: "TS",
    step: 5,
    long: true,
    placeholder: "tu interpretación",
    pattern: `^${first}${keeps(...keys)}[^<>{}]{1,400}$`,
    ...extra,
  });

/** No tú in a message to an older person (b2.NO_TU reads *estas* as *estás*). */
const NO_TU = `(?!.*${at("(puedes|podr[ií]as|tienes|quieres|te|ti|t[uú]|tus|contigo|eres|estás|sabes|necesitas|llama|renueva)")})`;
/** The calques of mediation (doc U84.L01). */
const CALQUES = "(eventualmente|sea aconsejad[oa]|en orden a|aplicar para|aplique para|aplic[oó] para|realizamos que|asistencia m[eé]dica de)";

// ---------------------------------------------------------------------------
// U84.L01 — Mediación de un texto especializado

const LEAFLET: Block = {
  kind: "sign",
  style: "clinic",
  caption: "Instructivo de un medicamento inventado para esta lección: no es un medicamento real ni da dosis reales.",
  lines: [
    "CALMADOL® · tabletas",
    "Indicaciones: alivio del dolor de cabeza y muscular.",
    "Dosis: adultos, 1 tableta cada 8 horas. No exceder de 3 tabletas en 24 horas.",
    "Contraindicaciones: no se administre a menores de 12 años, durante el embarazo ni a personas con gastritis o úlcera.",
    "Efectos secundarios: puede causar somnolencia. No maneje ni opere maquinaria después de tomarlo.",
    "Si los síntomas persisten más de 3 días, consulte a su médico.",
  ],
};
const LETTER_LINES = [
  "Dear Ms. Ortega,",
  "Please be advised that your health insurance policy will expire on March 31.",
  "To renew your coverage, you must apply online before that date.",
  "Your deductible is $500 per claim.",
  "Eventually, the premium may increase.",
  "We realize this may be inconvenient.",
  "If you need assistance, please call us at 1-800-555-0199.",
  "Sincerely, Customer Service",
];
const LETTER: Block = { kind: "dialogue", lines: LETTER_LINES.map((es, i) => ({ who: i === 0 ? `Carta de la aseguradora, en inglés (1/${LETTER_LINES.length})` : `(${i + 1}/${LETTER_LINES.length})`, es })) };
const ARTICLE =
  "El hundimiento del suelo en la Ciudad de México. Buena parte de la ciudad está construida sobre el fondo de un antiguo lago, sobre arcillas blandas y llenas de agua. Desde hace más de un siglo, la ciudad extrae agua del acuífero que está debajo, y al perder agua, las arcillas se compactan y el suelo baja. El hundimiento no es igual en todas partes: hay zonas que bajan mucho más que otras, y esa diferencia es la que más daña. Las tuberías se rompen, los edificios se inclinan y algunas líneas del metro han tenido que repararse. Reducir la extracción y recargar el acuífero con agua de lluvia son dos de las medidas que proponen los especialistas.";
const ARTICLE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Artículo técnico (resumen)", es: ARTICLE }] };
const ENGLISH_MODEL =
  "Mexico City is sinking because much of it sits on soft clay from an old lake bed, and the city pumps water out of the aquifer below. As the clay loses water it compacts, so the ground goes down. The problem is that it sinks unevenly, which is what cracks pipes, tilts buildings and has damaged some metro lines.";
const MEDIATION_MODEL =
  "Buenas tardes, señora Ortega. Le escribo para explicarle la carta de su seguro médico, que llegó en inglés. Lo más importante: su póliza vence el 31 de marzo. Si quiere seguir con la misma cobertura, tiene que renovarla por internet antes de esa fecha; no se hace por teléfono ni en persona. La carta también le recuerda que su deducible es de 500 dólares cada vez que haga una reclamación, es decir, los primeros 500 dólares de cada gasto los paga usted y el resto lo cubre el seguro. Además, le avisan que con el tiempo el costo del seguro podría subir, aunque no dicen cuánto ni cuándo. Si necesita ayuda con el trámite, puede llamar al 1-800-555-0199; es un número gratuito de Estados Unidos. Le sugiero no dejarlo para el último día, porque a veces la página tarda en confirmar el pago. Si quiere, el fin de semana lo renovamos juntas desde mi computadora, con calma y con un cafecito. Un abrazo, Hana.";
const MEDIATION_FACTS = keeps("31 de marzo", "(renov)", "(internet|en l[ií]nea|p[aá]gina|portal|sitio web|computadora)", "deducible", "500", "555");

const L01: Lesson = {
  id: "U84.L01",
  slug: "u84-l01",
  title: "Mediación de un texto especializado",
  profile: "ES",
  minutes: "20–24",
  objective: "Explicar un texto especializado a una persona concreta, en español o en inglés, sin perder datos y sin calcos.",
  version: "1",
  after: ["U83.L04"],
  activities: [
    {
      id: "U84.L01.a01",
      kind: "explain",
      step: 2,
      title: "Hacer de puente",
      concepts: [CARD.mediar, CARD.destinatario, CARD.trasladar],
      blocks: [
        { kind: "text", text: "**Mediar** es explicarle a alguien un texto que no puede leer, porque es técnico o porque está en otra lengua. Antes de empezar: ¿quién es el **destinatario**?, ¿para qué lo necesita?, ¿qué sabe ya? Después elige: **resumir** (lo esencial), **simplificar** (palabras comunes), **ampliar** (un ejemplo) o **traducir** (en la lengua de quien lo necesita)." },
        {
          kind: "examples",
          items: [
            { es: "Please be advised that… → Le informamos que…", en: "no «por favor sea aconsejado que»" },
            { es: "to apply for… → solicitar, tramitar", en: "*aplicar para* se oye mucho en México; en un texto formal, *solicitar*" },
            { es: "eventually → con el tiempo, a la larga", en: "no «eventualmente», que en español es «a veces, por casualidad»" },
            { es: "we realize → sabemos, entendemos", en: "no «realizamos»: *realizar* es «hacer»" },
            { es: "assistance → ayuda, apoyo", en: "*asistir* es «estar presente» o «atender»" },
          ],
        },
        { kind: "note", text: "Al traducir se busca el **sentido**, no las palabras. Un calco en una conversación informal se entiende; en un mensaje cuidado o formal, se señala (*calco-traduccion*)." },
      ],
    },
    {
      id: "U84.L01.a02",
      kind: "explain",
      step: 2,
      title: "El instructivo para doña Chayo",
      concepts: [CARD.instructivo, CARD.dosis, CARD.contraindicacion, CARD.efecto],
      blocks: [
        { kind: "text", text: "Doña Chayo compró un analgésico para el dolor de espalda y no entiende la letra chiquita. En México el papel que viene en la caja es el **instructivo** (en España, *el prospecto*)." },
        LEAFLET,
      ],
    },
    pick("U84.L01.a03", CARD.instructivo, "¿Qué datos necesita doña Chayo del instructivo?", ["Cada cuántas horas, cuántas al día como máximo, quién no debe tomarlo, el sueño que da y cuándo ir al médico.", "La fórmula química, cómo se conserva y el nombre del laboratorio."], 0, "Para mediar, se elige lo que el destinatario necesita para actuar.", { wrong: { 1: { feedback: "Eso no le ayuda a tomarlo bien: dosis, máximo, contraindicaciones, efectos y cuándo consultar.", tag: "mediacion-omite-dato" } } }),
    understand("U84.L01.a04", CARD.contraindicacion, "Doña Chayo tiene gastritis. ¿Puede tomar Calmadol? ¿Por qué?", LEAFLET, ["(^|[ ,¿¡])no([ ,.;:!?]|$)", "(gastritis|contraindic|est[oó]mago)"], "No: el instructivo dice que no lo deben tomar personas con gastritis o úlcera.", "Contraindicaciones: *no se administre a… personas con gastritis*."),
    understand("U84.L01.a05", CARD.efecto, "Si se lo toma en la mañana, ¿qué tiene que evitar después, y por qué?", LEAFLET, ["(manej|conduc|maquinaria|coche|carro)", "(sueño|somnol|dorm)"], "No debe manejar, porque le puede dar sueño (somnolencia).", "Efectos secundarios: *puede causar somnolencia. No maneje*."),
    {
      id: "U84.L01.a06",
      kind: "explain",
      step: 4,
      title: "Una carta en inglés",
      concepts: [CARD.poliza, CARD.cobertura, CARD.deducible],
      blocks: [
        { kind: "text", text: "La mamá de Mariana, la señora Ortega, tiene un seguro médico de Estados Unidos porque trabajó allá. Le llegó esta carta y no lee inglés. Primero, tradúcela frase por frase, por el sentido." },
        LETTER,
      ],
    },
    translate("U84.L01.a07", CARD.poliza, "*Traduce* por el sentido: «Please be advised that your health insurance policy will expire on March 31.»", "Le informamos que su póliza de seguro médico vence el 31 de marzo.", ["(le|les) (informamos|comunicamos|avisamos|recordamos)|(nos permitimos|queremos) (informarle|avisarle|recordarle)", "p[oó]liza|seguro", "(vence|vencer[aá]|expira|termina|terminar[aá])", "31 de marzo"], "(sea aconsejad|aconsej|por favor sea)", "*Please be advised* = *le informamos*; *expire* = *vencer*."),
    translate("U84.L01.a08", CARD.cobertura, "*Traduce* por el sentido, en registro formal: «To renew your coverage, you must apply online before that date.»", "Para renovar su cobertura, debe solicitarla en línea antes de esa fecha.", ["renov", "cobertura|seguro|p[oó]liza", "(solicit|tramit|hacer el tr[aá]mite|en l[ií]nea|por internet)", "antes"], "(aplic[a-záéíóú]*|en orden a)", "*Apply* = *solicitar*, *tramitar*. *Aplicar para* se oye en México, pero en una carta formal es un calco."),
    translate("U84.L01.a09", CARD.deducible, "*Traduce* por el sentido: «Your deductible is $500 per claim.»", "Su deducible es de 500 dólares por reclamación.", ["deducible", "500", "(reclam|siniestro|solicitud|cada vez|cada gasto|cada caso)"], "", "*Claim* en seguros = *reclamación* o *siniestro*."),
    translate("U84.L01.a10", CARD.poliza, "*Traduce* por el sentido: «Eventually, the premium may increase.»", "Con el tiempo, la prima podría aumentar.", ["(con el tiempo|m[aá]s adelante|a la larga|tarde o temprano|en el futuro|al final)", "(prima|pago|costo|cuota|precio|mensualidad)", "(aument|sub|incrementar|ser m[aá]s cara)"], "eventualmente", "*Eventually* = *con el tiempo*. *Eventualmente* en español es «a veces, ocasionalmente».", { wrong: [{ answer: "Eventualmente, la prima podría aumentar.", feedback: "Falso amigo: *eventualmente* = a veces. *Eventually* = *con el tiempo*.", tag: "calco-traduccion" }] }),
    translate("U84.L01.a11", CARD.mediar, "*Traduce* por el sentido: «We realize this may be inconvenient.»", "Sabemos que esto puede causarle molestias.", ["(sabemos|entendemos|somos conscientes|nos damos cuenta|comprendemos|reconocemos)", "(molest|inconvenien|incomod|dif[ií]cil|complicad|lata|problema)"], "realiza", "*Realize* = *darse cuenta, saber*; *realizar* = *hacer*.", { wrong: [{ answer: "Realizamos que esto puede ser inconveniente.", feedback: "Falso amigo: *realizar* es «hacer». *We realize* = *sabemos, entendemos*.", tag: "calco-traduccion" }] }),
    translate("U84.L01.a12", CARD.mediar, "*Traduce* por el sentido: «If you need assistance, please call us at 1-800-555-0199.»", "Si necesita ayuda, llámenos al 1-800-555-0199.", ["(ayuda|apoyo|orientaci|asesor|asistencia)", "(ll[aá]m|comun[ií]quese|marque|telefon)", "555"], "(necesita asistir|necesitas asistir|si (usted )?asiste)", "*Assistance* = *ayuda*; *please call us* = *llámenos*, *comuníquese con nosotros*."),
    own(
      "U84.L01.a13",
      CARD.hundimiento,
      "Un colega de Hana en Texas le preguntó por qué se hunde la Ciudad de México. *Explica* en **inglés** (40–120 palabras) tres ideas del artículo: por qué se hunde, cómo pasa y qué daña.",
      ENGLISH_MODEL,
      `^${words(40)}(?!(\\S+\\s+){130})(?=.*(sink|subsid|go(es)? down|settl))(?=.*(water|aquifer|pump))(?=.*(lake|clay|soil|ground))(?=.*(pipe|building|metro|subway|damage|crack|tilt|lean))(?=.*(the|is|and))${noCopyFrom(ARTICLE)}${notCopy(ENGLISH_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: en inglés, las tres ideas (se hunde porque se extrae agua del suelo de arcilla de un antiguo lago; se hunde de forma desigual; daña tuberías, edificios y el metro) y sin copiar el artículo.",
      { long: true, placeholder: "in English", scene: ARTICLE_BLOCK },
    ),
    own(
      "U84.L01.a14",
      CARD.mediar,
      "*Escribe* un mensaje para la señora Ortega (150–250 palabras, de *usted*) que le explique la carta: los datos clave (cuándo vence, cómo renovar, el deducible, el teléfono), en español natural y sin calcos.",
      MEDIATION_MODEL,
      `^${words(150)}(?!(\\S+\\s+){260})${MEDIATION_FACTS}${NO_TU}${avoids(CALQUES)}${notCopy(MEDIATION_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: 150–250 palabras, los cuatro datos (31 de marzo, renovar por internet antes, deducible de 500 dólares, el teléfono), el trato de *usted* de principio a fin y ningún calco de la lista (*eventualmente, aplicar para, sea aconsejado…*).",
      { long: true, maxChars: 3000, placeholder: "el mensaje para la señora Ortega", scene: LETTER },
    ),
    {
      id: "U84.L01.a15",
      kind: "explain",
      step: 7,
      title: "La rúbrica I",
      concepts: [],
      blocks: [
        { kind: "text", text: "Mediación: **1)** todos los datos que el destinatario necesita, sin cambiar ninguno; **2)** el trato y el registro que le corresponden; **3)** el sentido, no las palabras: sin calcos; **4)** nada copiado del original." },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    wrapup(
      "U84.L01.a16",
      ["Mediar: quién lo necesita, para qué, qué sabe ya. Resumir, simplificar, ampliar o traducir.", "Traducir es trasladar el sentido: *le informamos, con el tiempo, sabemos, solicitar*."],
      ["Después: interpretar una conversación entre dos personas que no se entienden."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U84.L02 — Interpretar una conversación

const TURNS: [string, string][] = [
  ["Señor Fermín", "Buenas tardes, señor Daniels. Bienvenido a Puebla. ¿Qué le pareció el taller?"],
  ["Mr. Daniels", "Thank you. The workshop is beautiful. I'd like to order three hundred plates for my store in San Antonio."],
  ["Señor Fermín", "Con mucho gusto. Cada plato lleva unas tres semanas, porque todo se pinta a mano."],
  ["Mr. Daniels", "Three weeks per plate? That's too slow. I need them by May 1."],
  ["Señor Fermín", "No, no: tres semanas todo el pedido. Pintamos muchos platos a la vez. Para el 1 de mayo sí llegamos."],
  ["Mr. Daniels", "Great. What about the price? Can you do eighteen dollars a plate?"],
  ["Señor Fermín", "Le puedo dejar cada plato en trescientos cincuenta pesos si me paga la mitad por adelantado."],
  ["Mr. Daniels", "That works. Half now, half when they ship. When can you send me the contract?"],
  ["Señor Fermín", "Ahorita se lo mando."],
  ["Mr. Daniels", "(una hora después) It's been an hour. Is there a problem with the contract?"],
  ["Hana", "(le explica a Mr. Daniels qué quiso decir el señor Fermín con «ahorita»)"],
  ["Señor Fermín", "Ya casi: el contador lo está revisando. Hoy en la noche lo tiene en su correo, palabra."],
];
const TALK: Block = { kind: "dialogue", lines: TURNS.map(([who, es], i) => ({ who: `${i + 1}. ${who}`, es })) };
const AHORITA_MODEL =
  "He hasn't forgotten. In Mexico, «ahorita» doesn't always mean «right now»: it can mean «in a little while», so he meant he would send it soon, not immediately. The accountant is checking the contract and it will be in your inbox tonight.";

const L02: Lesson = {
  id: "U84.L02",
  slug: "u84-l02",
  title: "Interpretar una conversación",
  profile: "ES",
  minutes: "16–20",
  objective: "Trasladar por escrito, turno a turno y en primera persona, una conversación entre una persona que solo habla español y otra que solo habla inglés.",
  version: "1",
  after: ["U84.L01"],
  activities: [
    {
      id: "U84.L02.a01",
      kind: "explain",
      step: 2,
      title: "El intérprete habla en primera persona",
      concepts: [CARD.interpretar, CARD.interprete, CARD.ahorita, CARD.talavera, CARD.pedido],
      blocks: [
        { kind: "text", text: "Quien **interpreta** no traduce palabras: traslada intención y tono, **en primera persona** (*Los necesito para el 1 de mayo*, no *Dice que los necesita…*; el *dice que* solo cuando hace falta aclarar). Si algo no se entiende, se pregunta; si hay un malentendido cultural, se explica en una frase." },
        {
          kind: "examples",
          items: [
            { es: "¿Me lo puede repetir, por favor?", en: "pedir que repitan" },
            { es: "Lo que quiere decir es…", en: "aclarar un malentendido" },
            { es: "Aquí en México se acostumbra…", en: "explicar una costumbre" },
          ],
        },
        { kind: "note", text: "*Ahorita* en México puede ser «ahora mismo», «dentro de un rato» o, a veces, «quién sabe cuándo». Traducirlo siempre como *right now* es un error clásico (*ahorita-literal*)." },
        TALK,
      ],
    },
    pick("U84.L02.a02", CARD.interpretar, "Turno 4 al español. ¿Qué interpretación es mejor?", ["«¿Tres semanas por plato? Es demasiado lento. Los necesito para el 1 de mayo.»", "«Dice que dice que tres semanas es mucho y que los quiere para mayo.»"], 0, "Primera persona, todos los datos y el tono de sorpresa.", { wrong: { 1: { feedback: "En tercera persona y sin el día exacto: el intérprete habla como yo y no pierde datos.", tag: "interpretacion-tercera-persona" } } }),
    pick("U84.L02.a03", CARD.ahorita, "Turno 9, «Ahorita se lo mando», al inglés. ¿Qué interpretación es más fiel?", ["«I'll send it to you shortly.»", "«I'm sending it right now.»"], 0, "Aquí *ahorita* es «en un rato»: el contrato llega en la noche.", { wrong: { 1: { feedback: "*Ahorita* no siempre es *right now*: aquí es «en un rato».", tag: "ahorita-literal" } } }),
    pick("U84.L02.a04", CARD.pedido, "Turno 2 al español. ¿Qué interpretación es mejor?", ["«Gracias. El taller es precioso. Quisiera encargar trescientos platos para mi tienda en San Antonio.»", "«Gracias. El taller es bonito. Quiero platos para mi tienda.»"], 0, "No se pierde ni la cantidad ni la ciudad.", { wrong: { 1: { feedback: "Se perdieron la cantidad (trescientos) y la ciudad.", tag: "interpretacion-omite" } } }),
    interpret("U84.L02.a05", CARD.interpretar, "*Interpreta* al español el turno 2: «Thank you. The workshop is beautiful. I'd like to order three hundred plates for my store in San Antonio.»", "Gracias. El taller es precioso. Quisiera encargar trescientos platos para mi tienda en San Antonio.", ["gracias", "taller", "(300|trescientos)", "plato", "san antonio", "(encarg|pedir|orden|comprar|pedido|quisiera|me gustar[ií]a)"], FIRST_ES, "Primera persona: *quisiera encargar*, con la cantidad y la ciudad."),
    interpret("U84.L02.a06", CARD.interpretar, "*Interpreta* al inglés el turno 3: «Con mucho gusto. Cada plato lleva unas tres semanas, porque todo se pinta a mano.»", "Gladly. Each plate takes about three weeks, because everything is painted by hand.", ["(three|3) weeks", "(hand)", "(plate|each|piece)"], FIRST_EN, "*Lleva tres semanas* = *takes three weeks*; *a mano* = *by hand*."),
    interpret("U84.L02.a07", CARD.interpretar, "*Interpreta* al español el turno 4: «Three weeks per plate? That's too slow. I need them by May 1.»", "¿Tres semanas por plato? Es demasiado lento. Los necesito para el 1 de mayo.", ["(tres|3) semanas", "(plato|cada uno|pieza)", "(lent|tard|mucho tiempo|demasiado)", "(1|primero) de mayo"], FIRST_ES, "El día exacto no se pierde: *para el 1 de mayo*.", { wrong: [{ answer: "Dice que tres semanas por plato es demasiado lento y que los necesita para el 1 de mayo.", feedback: "Todo está, pero en tercera persona: el intérprete dice *los necesito*.", tag: "interpretacion-tercera-persona" }] }),
    interpret("U84.L02.a08", CARD.pedido, "*Interpreta* al inglés el turno 5: «No, no: tres semanas todo el pedido. Pintamos muchos platos a la vez. Para el 1 de mayo sí llegamos.»", "No, no: three weeks for the whole order. We paint many plates at the same time. We can make it by May 1.", ["(three|3) weeks", "(whole|entire|all|order|batch|lot)", "(may|1st|first)"], FIRST_EN, "*Todo el pedido* = *the whole order*; *sí llegamos* = *we can make it*."),
    interpret("U84.L02.a09", CARD.interpretar, "*Interpreta* al español el turno 6: «Great. What about the price? Can you do eighteen dollars a plate?»", "Muy bien. ¿Y el precio? ¿Me lo puede dejar en dieciocho dólares por plato?", ["precio", "(18|dieciocho)", "d[oó]lar", "(plato|cada uno|pieza)"], FIRST_ES, "*Can you do…?* en un regateo: *¿me lo puede dejar en…?*"),
    interpret("U84.L02.a10", CARD.interpretar, "*Interpreta* al inglés el turno 7: «Le puedo dejar cada plato en trescientos cincuenta pesos si me paga la mitad por adelantado.»", "I can let you have each plate for three hundred and fifty pesos if you pay half in advance.", ["(350|three hundred (and )?fifty)", "pesos", "(half|50 ?%)", "(advance|upfront|up front|ahead|now|deposit)"], FIRST_EN, "*Dejar en* = *let you have for*; *por adelantado* = *in advance, upfront*."),
    interpret("U84.L02.a11", CARD.interpretar, "*Interpreta* al español el turno 8: «That works. Half now, half when they ship. When can you send me the contract?»", "Me parece bien. La mitad ahora y la otra mitad cuando se envíen. ¿Cuándo me puede mandar el contrato?", ["(mitad|50 ?%)", "(env[ií]|mand|salgan|embarqu|despach)", "contrato"], FIRST_ES, "*When they ship* = *cuando se envíen*; *that works* = *me parece bien*."),
    interpret("U84.L02.a12", CARD.interpretar, "*Interpreta* al inglés el turno 12: «Ya casi: el contador lo está revisando. Hoy en la noche lo tiene en su correo, palabra.»", "Almost there: the accountant is checking it. You'll have it in your email tonight, I promise.", ["(almost|nearly)", "accountant", "(review|check|look)", "(tonight|this evening|today)", "(e-?mail|inbox)"], FIRST_EN, "*Palabra* = *I promise, you have my word*."),
    own(
      "U84.L02.a13",
      CARD.ahorita,
      "Turnos 10 y 11: Mr. Daniels cree que hay un problema. *Escribe* en **inglés** lo que le dice Hana (25–80 palabras): qué quiso decir el señor Fermín con «ahorita», en una frase de explicación cultural, y cuándo llega el contrato.",
      AHORITA_MODEL,
      `^${words(25)}(?!(\\S+\\s+){90})(?=.*ahorita)(?=.*(mexic))(?=.*(soon|later|in a (while|bit)|shortly|little while|not (always|necessarily) (mean )?(right now|immediately)|doesn'?t (always )?mean))(?=.*(tonight|this evening|today|email|inbox))${notCopy(AHORITA_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: en inglés, la explicación de *ahorita* en México (no siempre es «ahora mismo») y cuándo llega el contrato. El tono queda «pendiente de revisión».",
      { long: true, placeholder: "in English", scene: TALK },
    ),
    wrapup(
      "U84.L02.a14",
      ["Interpretar: en primera persona, con todos los datos y el tono.", "Un malentendido cultural se aclara en una frase: *in Mexico, ahorita can mean…*"],
      ["Oral (práctica): interpreta en voz alta los mismos turnos.", "Después: la comprobación de la Unidad 84 y del curso C2.1."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U84.L03 — Comprobación de la Unidad 84 y del curso C2.1

const RULES =
  "REGLAMENTO INTERNO DEL CONDOMINIO JACARANDAS. Artículo 7. Las mascotas deberán transitar por las áreas comunes sujetas con correa, y sus propietarios quedan obligados a recoger sus desechos. Artículo 9. Queda prohibido generar ruido que perturbe la tranquilidad de los condóminos entre las 22:00 y las 7:00 horas. Artículo 12. Cada unidad privativa tiene derecho a un solo cajón de estacionamiento; los vehículos de visitantes y los vehículos adicionales deberán estacionarse en la vía pública. Artículo 15. Los residuos se entregarán separados en orgánicos e inorgánicos al camión recolector los martes y viernes.";
const NEIGHBOR =
  "Hi! I'm Tom from 4B, I just moved in from Ohio. I got the building rules but I can't read Spanish yet. I have a big dog, my wife and I have two cars, and we're planning a housewarming party on Saturday night. Is there anything I should know? Thanks!";
const FRAGMENT =
  "La casa donde viviera mi abuela ya no existe. Apenas hubo salido el sol, la vi por última vez, con las ventanas abiertas y el patio vacío. «Sea quien fuere el que la compre», dijo mi madre, «que la cuide como si fuese suya».";
const SPEECH =
  "¿Quién no ha esperado el agua con una cubeta en la mano? Queremos un condominio que se cuide, un condominio que se escuche, un condominio que se ayude. Este edificio no necesita más discursos; necesita más manos. El sábado lavamos la cisterna: los espero a las nueve.";
const CHECK_TEXTS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Texto 1 · reglamento", es: RULES },
    { who: "Texto 2 · correo del vecino nuevo", es: NEIGHBOR },
    { who: "Texto 3 · fragmento de una novela", es: FRAGMENT },
    { who: "Texto 4 · discurso de la presidenta del comité vecinal", es: SPEECH },
  ],
};
const TOM_MODEL =
  "Welcome, Tom! Three rules affect you. First, your dog has to be on a leash in all the shared areas, and you need to pick up after it. Second, there is no loud noise between 10 pm and 7 am, so keep the music down after ten on Saturday. Third, each apartment has only one parking spot; your second car and your guests' cars have to park on the street.";
const POSTER_MODEL =
  "Reglas del condominio. Si tienes mascota, llévala con correa en el jardín, los pasillos y el estacionamiento, y recoge lo que deje. No hagas ruido fuerte de 10 de la noche a 7 de la mañana. Cada departamento tiene un solo lugar de estacionamiento: el segundo coche y los coches de las visitas se quedan en la calle. Saca la basura separada, orgánica e inorgánica, los martes y los viernes, cuando pasa el camión.";
const RULES_FACTS = keeps("(correa)", "(recog|levant)", "(22|10 de la noche|diez de la noche)", "(7|siete)", "(un solo|uno por|un lugar|un caj[oó]n|solo un)", "(calle|afuera|v[ií]a p[uú]blica)", "(separ)", "martes", "viernes");
const TWO_NOTICES_MODEL =
  "A) Vecinas y vecinos: el sábado 12 de abril, de 9 a 14 horas, vamos a lavar la cisterna. Durante ese tiempo no habrá agua en los departamentos, así que les pedimos guardar agua desde el viernes. Si pueden ayudar, los esperamos a las 9 en el patio con una cubeta. Gracias, el comité. B) ¡Hola, Rodrigo! El sábado 12 de abril lavamos la cisterna, de 9 a 14, y no va a haber agua. ¿Te animas a echarnos la mano? Nos vemos a las 9 en el patio; trae una cubeta y yo llevo los tamales.";

const L03: Lesson = {
  id: "U84.L03",
  slug: "u84-l03",
  title: "Comprobación de la Unidad 84 y del curso C2.1",
  profile: "CP",
  minutes: "32–40",
  objective: "Demostrar sin ayuda lo que pide el curso C2.1: leer registros extremos y textos literarios, reconocer figuras, mediar en inglés y en español, y adaptar un texto a dos públicos.",
  version: "1",
  after: ["U84.L02"],
  spacedDays: 1,
  activities: [
    {
      id: "U84.L03.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso C2.1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas, en dos partes; puedes hacer una pausa entre las dos. **Parte 1 (lectura y lengua):** el reglamento de un condominio, un fragmento de novela y un discurso. **Parte 2 (escritura y mediación):** explicarle el reglamento a un vecino nuevo que no habla español, un cartel en lenguaje claro y un aviso para dos públicos. Cada parte dice «Logrado» o «Todavía no» con el 80 %; nada se bloquea." },
        CHECK_TEXTS,
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    understand("U84.L03.a02", CARD.reglamento, "Reglamento: Tom tiene un perro grande. ¿Qué tiene que hacer cuando lo saca al jardín común?", CHECK_TEXTS, ["(correa|amarrad|sujet)", "(recog|levant|limpi)"], "Llevarlo con correa y recoger lo que deje.", "Artículo 7: *sujetas con correa… recoger sus desechos*."),
    understand("U84.L03.a03", CARD.reglamento, "Reglamento: Tom y su esposa tienen dos coches. ¿Dónde se estaciona el segundo?", CHECK_TEXTS, ["(calle|v[ií]a p[uú]blica|afuera|fuera)"], "En la calle: cada departamento tiene un solo cajón.", "Artículo 12: *los vehículos adicionales deberán estacionarse en la vía pública*."),
    write("U84.L03.a04", G100, "Fragmento: *escribe* en español actual «Sea quien **fuere** el que la compre».", ["Sea quien sea el que la compre"], "Futuro de subjuntivo: hoy, *sea quien sea*.", { activityType: "TM", direction: "receptiva", step: 5, placeholder: "en español actual", pattern: "^sea quien sea( el que la compre)?$" }),
    write("U84.L03.a05", G101, "Fragmento: «La casa donde **viviera** mi abuela». *Escribe* el verbo marcado en español actual, con el mismo sentido.", ["había vivido"], "Aquí *viviera* es literario: *donde había vivido*.", { activityType: "TM", direction: "receptiva", step: 5, placeholder: "el verbo", accepted: [{ answer: "vivió", feedback: "Se entiende; el sentido exacto es anterior: *había vivido*." }], wrong: [{ answer: "viva", feedback: "No es subjuntivo de deseo: es un pasado literario, *había vivido*.", tag: "ra-pluscuamperfecto-lectura" }] }),
    write("U84.L03.a06", G102, "Fragmento: «que la cuide como si **fuese** suya». *Escribe* la otra forma del imperfecto de subjuntivo, la más usada en México.", ["fuera"], "*Fuese* y *fuera* valen lo mismo; en México se usa más *fuera*.", { activityType: "TS", step: 5, placeholder: "la forma en -ra" }),
    understand("U84.L03.a07", G103, "Discurso: ¿qué recurso usa al repetir «un condominio que…», y para qué?", CHECK_TEXTS, ["(an[aá]fora|repet|repite|repetici)", "(ritmo|[eé]nfasis|insist|recuerd|memori|fuerza|subray|destac|unir|uni[oó]n|comunidad)"], "Una anáfora: repite el principio para dar ritmo e insistir en lo que quiere (cuidarse, escucharse, ayudarse).", "Anáfora: la repetición al principio da ritmo y suma."),
    understand("U84.L03.a08", G103, "Discurso: «Este edificio no necesita más discursos; necesita más manos». ¿Qué contrapone y qué pide?", CHECK_TEXTS, ["(discurs|palabras|hablar)", "(manos|trabaj|ayud|acci[oó]n|hacer|participa)"], "Contrapone hablar y hacer: pide que la gente ayude, que vaya el sábado a lavar la cisterna.", "Antítesis con paralelismo: *no necesita… discursos; necesita… manos*."),
    own(
      "U84.L03.a09",
      CARD.mediar,
      "Parte 2. *Responde* a Tom en **inglés** (50–120 palabras): las tres normas que le afectan (el perro, la fiesta, los coches), con sus datos.",
      TOM_MODEL,
      `^${words(50)}(?!(\\S+\\s+){130})(?=.*(dog|pet))(?=.*(leash|lead))(?=.*(10|ten|22))(?=.*(noise|quiet|loud|music))(?=.*(park|spot|space))(?=.*(street|outside|road))(?=.*(the|your|you))${noCopyFrom(RULES)}${notCopy(TOM_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: en inglés, el perro con correa, el silencio de 10 de la noche a 7 de la mañana y el segundo coche en la calle.",
      { long: true, placeholder: "in English", scene: CHECK_TEXTS },
    ),
    own(
      "U84.L03.a10",
      CARD.claro,
      "*Escribe* el reglamento en lenguaje claro para un cartel en la entrada (60–130 palabras): las cuatro normas con sus datos, en voz activa y sin fórmulas legales.",
      POSTER_MODEL,
      `^${words(60)}(?!(\\S+\\s+){140})${RULES_FACTS}${NO_LEGAL}${avoids("(unidad privativa|cond[oó]minos|transitar|perturbe|deber[aá]n|quedan prohibid|queda prohibido)")}${noCopyFrom(RULES)}${notCopy(POSTER_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: 60–130 palabras, las cuatro normas con sus datos (correa y recoger, silencio de 22 a 7, un solo lugar y las visitas en la calle, basura separada martes y viernes), sin fórmulas del reglamento y sin copiar seis palabras seguidas.",
      { long: true, placeholder: "el cartel en lenguaje claro", scene: CHECK_TEXTS },
    ),
    own(
      "U84.L03.a11",
      CARD.mediar,
      "El comité lavará la cisterna el sábado 12 de abril, de 9 a 14 horas, sin agua en ese tiempo, y pide ayuda. *Escribe* dos versiones (30–90 palabras cada una), empezando con «A)» y «B)»: **A)** el aviso para los vecinos (de *ustedes*); **B)** un mensaje a un vecino amigo (de *tú*) para que vaya a ayudar.",
      TWO_NOTICES_MODEL,
      `^${words(60)}(?!(\\S+\\s+){190})(?=[\\s\\S]*A\\)[\\s\\S]*B\\))(?=(.*?12 de abril){2})(?=(.*?(9|nueve)[^0-9]){2})(?=(.*?(14|2 de la tarde|dos de la tarde)){2})(?=[\\s\\S]*A\\)[\\s\\S]*?(ustedes|les |los esperamos|vecin)[\\s\\S]*?B\\))(?=[\\s\\S]*B\\)[\\s\\S]*(te |t[uú]|trae|ven|vente|anim|puedes))${notCopy(TWO_NOTICES_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, lo que se comprueba ya: las dos versiones, la fecha y el horario en cada una, *ustedes* en la A y *tú* en la B. Que no se repitan frases entre las dos queda «pendiente de revisión».",
      { long: true, placeholder: "A) … B) …" },
    ),
    wrapup(
      "U84.L03.a12",
      ["Curso C2.1 terminado: registros extremos, tiempos literarios, figuras, estilo propio y mediación.", "Cada parte de la comprobación dice «Logrado» o «Todavía no»; lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: el curso C2.2, variación y cultura profunda (Unidad 85, Los Méxicos)."],
    ),
  ],
};

export const UNIT_84: Unit = {
  id: "U84",
  slug: "u84",
  number: 84,
  level: "c2",
  course: "C2.1",
  title: "Mediar",
  english: "Mediating",
  purpose:
    "Hacer de puente: explicar a alguien un texto que no puede leer, porque es técnico o porque está en otra lengua, e interpretar entre dos personas que no se entienden. Cierra el curso C2.1 con su comprobación.",
  note: "El medicamento es inventado y no da dosis reales. La carta, el artículo, la negociación, el reglamento, el fragmento y el discurso son originales. El inglés aparece como material y como lengua de destino de la mediación; las explicaciones están en español.",
  lessons: [L01, L02, L03],
};
