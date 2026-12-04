// Unit 75 — El ensayo (Course C1.3, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §4, Unidad 75 (U75.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The argumentative essay, built in parts: the anatomy of a model essay, the
// markers for each part (G85, G93), a 600–800 word draft saved in the
// Journal, academic punctuation (F39, which counts here: M5), a guided
// revision into a final version, and the unit check. The model essays use
// an invented city (Santa María) and invented facts, never real figures
// (L-6). Overall quality is «pendiente de revisión» (rubric E); the
// patterns check only what can be checked.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { noCopyFrom } from "./b2";
import {
  ADDITION,
  CLEFT,
  CONCESSIVE,
  CONCLUDE,
  ESSAY_PARTS,
  EXAMPLE,
  LONG_TEXT,
  NOMINAL,
  NO_CALQUE,
  NO_MARKER_WITHOUT_COMMA,
  OBJECTION,
  REFORM,
  REFUTE,
  REVISION_VERB,
  RUBRIC_NOTE_C1,
  THESIS,
  interpret,
  moodSubj,
} from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_75_CONTENT_KEY = "sobremesa-lesson-content-u75";

const G85 = "G85";
const G93 = "G93";
const F39 = "F39";

/** Catalogue senses practised in this unit. */
const CARD = {
  ensayo: "avanzado-educacion-ensayo",
  tesis: "avanzado-educacion-tesis",
  argumento: "avanzado-ideas-y-pensamiento-argumento",
  contraargumento: "v-contraargumento",
  refutacion: "v-refutacion",
  sostener: "extra-verbos-4-sostener",
  objetar: "v-objetar",
  matizar: "avanzado-verbos-avanzados-2-matizar",
  premisa: "avanzado-ideas-y-pensamiento-premisa",
  asimismo: "avanzado-adverbios-y-conectores-avanzados-asimismo",
  noObstante: "avanzado-adverbios-y-conectores-avanzados-no-obstante",
  enDefinitiva: "avanzado-adverbios-y-conectores-avanzados-en-definitiva",
  ahoraBien: "v-ahora-bien",
  enSuma: "v-en-suma",
  sePodriaObjetar: "v-se-podria-objetar-que",
  hayQuien: "v-hay-quien-sostiene-que",
  bastaPensar: "v-basta-pensar-en",
  porTodo: "v-por-todo-lo-anterior",
  porOtraParte: "v-por-otra-parte",
  coma: "v-la-coma",
  puntoYComa: "v-el-punto-y-coma",
  dosPuntos: "v-los-dos-puntos",
  inciso: "v-el-inciso",
  comillas: "v-las-comillas",
  borrador: "trabajo-oficina-y-administracion-borrador",
  revisar: "basico-verbos-comunes-3-revisar",
  parrafo: "extra-tiempo-libre-deportes-y-cultura-parrafo",
  peaton: "extra-personas-y-sociedad-peaton",
  banqueta: "v-la-banqueta",
  redes: "trabajo-ventas-y-mercadotecnia-redes-sociales",
};

/** A concession with the subjunctive (U66): *aunque sea, no es que haya…* */
const CONCESSION = `(?=.*${moodSubj(`${CONCESSIVE}|no es que`)})`;
/** A cleft sentence or a reformulator (U68–U69). */
const FOCUS = `(?=.*(${CLEFT}|${at(REFORM)}))`;
/** Everything rubric E checks in an essay, between min and max words. */
export const essay = (min: number, max: number, ...models: string[]) =>
  `^${words(min)}(?!(\\S+\\s+){${max + 20}})${ESSAY_PARTS}${CONCESSION}${FOCUS}${times(2, NOMINAL)}${NO_MARKER_WITHOUT_COMMA}${NO_CALQUE}${models.map((m) => noCopyFrom(m)).join("")}${notCopy(models[0])}${LONG_TEXT}$`;
export const ESSAY_CHECK =
  "Rubric E, points checked now: the length; a thesis, an added argument, an example, an objection answered after it (*se podría objetar que… Sin embargo…*), and a conclusion (five different markers by construction); a concession with the subjunctive; a cleft sentence or a reformulator; two nominalisations; a comma after each opening marker; no calques and no six words in a row from the models. Depth, coherence and naturalness are «pendiente de revisión».";

// ---------------------------------------------------------------------------
// U75.L01 — Anatomía de un ensayo

const S1 =
  "Durante décadas, las ciudades mexicanas se han construido pensando en el automóvil: avenidas cada vez más anchas, puentes y estacionamientos donde antes había plazas. Mientras tanto, la mayoría de la gente sigue moviéndose a pie, en bicicleta o en transporte público, y lo hace por banquetas angostas, rotas o invadidas. En Santa María, una ciudad media como tantas otras, caminar del mercado a la parada del camión puede ser una pequeña aventura. Este ensayo sostiene que la ciudad debe pertenecer, antes que a nadie, al peatón: que el espacio público debe repartirse empezando por quienes caminan, porque de ellos depende que una ciudad sea habitable.";
const S2 =
  "En primer lugar, priorizar al peatón salva vidas y mejora la salud. Una banqueta ancha, un cruce bien marcado y un semáforo que le da tiempo suficiente a una persona mayor no son lujos: son la diferencia entre llegar o no llegar. Basta pensar en el cruce frente a la primaria del barrio de San Juan, donde, antes de la ampliación de la banqueta, los niños tenían que bajarse a la calle para esquivar los puestos y los coches estacionados. Desde entonces, según los propios vecinos, muchas familias ya no tienen miedo de dejar que sus hijos vayan solos. Asimismo, una ciudad que invita a caminar es una ciudad donde la gente se mueve más y, por lo tanto, se enferma menos.";
const S3 =
  "Por otra parte, la calle peatonal recupera algo que el automóvil nos quitó: el encuentro. En una calle donde se puede caminar sin prisa, la gente se detiene, platica con el vecino, se sienta en una banca o compra un elote en la esquina. Así lo muestra la calle Hidalgo de Santa María, que hace cinco años era un estacionamiento en fila y hoy es el lugar donde las familias pasean los domingos. La transformación de esa calle no solo cambió el paisaje; cambió también la manera en que los vecinos se relacionan con su barrio. Es en esos espacios donde una ciudad deja de ser un lugar de paso y se convierte en un lugar para vivir.";
const S4 =
  "Se podría objetar que cerrar calles a los coches perjudica al comercio, porque los clientes ya no pueden estacionarse frente a la tienda. Es una preocupación comprensible: muchos comerciantes viven al día y cualquier cambio les parece un riesgo. Ahora bien, la experiencia de la calle Hidalgo apunta en la dirección contraria. Los dueños de los negocios, que al principio se opusieron al proyecto, reconocen hoy que tienen más clientes, no menos, porque quien camina se detiene frente a los aparadores, entra, pregunta y vuelve. Un automovilista, en cambio, pasa de largo. No es que el coche deba desaparecer, sino que no puede seguir ocupando el centro de todas las decisiones.";
const S5 =
  "Por último, pensar la ciudad desde el peatón es una cuestión de justicia. No todos tienen coche, pero todos, en algún momento del día, somos peatones: la señora que regresa del mercado con sus bolsas, el estudiante que camina a la parada, el trabajador que sale de su turno de noche. Diseñar las calles para quienes caminan es, en otras palabras, diseñarlas para todos, incluso para quienes manejan, que también se bajan del coche.";
const S6 =
  "En definitiva, una ciudad que prioriza al peatón es más segura, más sana, más viva y más justa. Esto no significa declararle la guerra al automóvil, sino ordenar las prioridades: primero quienes caminan, después el transporte público y la bicicleta, y al final el coche particular. Si Santa María se atreve a dar ese paso en más calles, no solo cambiará su forma de moverse; cambiará también la forma en que sus habitantes se encuentran. Y quizá descubramos que la mejor manera de llegar a un lugar es, muchas veces, ir caminando.";
const SALGADO = [S1, S2, S3, S4, S5, S6].join(" ");
const SALGADO_BLOCK: Block = {
  kind: "dialogue",
  lines: [
    { who: "«¿Debe la ciudad pertenecer al peatón?» · Elena Salgado, urbanista · ¶1", es: S1 },
    { who: "¶2", es: S2 },
    { who: "¶3", es: S3 },
    { who: "¶4", es: S4 },
    { who: "¶5", es: S5 },
    { who: "¶6", es: S6 },
  ],
};
const THESIS_MODEL = "Para Salgado, las calles se deben pensar primero para la gente que camina y después para los coches.";

const L01: Lesson = {
  id: "U75.L01",
  slug: "u75-l01",
  title: "Anatomía de un ensayo",
  profile: "CO",
  minutes: "14–16",
  objective: "Recognise the thesis, the arguments, the counterargument, the rebuttal and the conclusion of an essay.",
  version: "1",
  after: ["U74.L04"],
  activities: [
    {
      id: "U75.L01.a01",
      kind: "explain",
      step: 1,
      title: "Cuatro partes",
      concepts: [CARD.ensayo, CARD.tesis, CARD.argumento, CARD.contraargumento, CARD.refutacion, CARD.sostener, CARD.objetar, CARD.matizar, CARD.premisa, CARD.peaton, CARD.banqueta],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Introducción", en: "context + the thesis (*Este ensayo sostiene que…*)" },
            { es: "Desarrollo", en: "2–3 arguments, each with an example or a fact" },
            { es: "Contraargumento y refutación", en: "*Se podría objetar que… Ahora bien, …*" },
            { es: "Conclusión", en: "the thesis again, in other words, and a consequence" },
          ],
        },
        { kind: "text", text: "Lee el ensayo de la urbanista Elena Salgado sobre las calles de Santa María (una ciudad inventada; los datos también). Fíjate en lo que **sostiene** la autora y en lo que solo **presenta para responderlo**: el contraargumento no es su postura." },
        { kind: "note", text: "**In English:** *la tesis* is the claim the whole essay defends; *sostener* = to argue, maintain; *objetar* = to object; *matizar* = to qualify, nuance; *la premisa* = premise. *Banqueta* is the Mexican word for sidewalk (*acera* elsewhere) [V]." },
      ],
    },
    pick("U75.L01.a02", CARD.tesis, "¿Qué parte del ensayo es el ¶1?", ["La introducción: el contexto y la tesis", "El contraargumento"], 0, "Context (cities built for cars) and the thesis (*Este ensayo sostiene que…*).", { scene: SALGADO_BLOCK }),
    pick("U75.L01.a03", CARD.contraargumento, "¿Y el ¶4?", ["El contraargumento y su refutación", "La conclusión"], 0, "*Se podría objetar que…* and then *Ahora bien, …*", { scene: SALGADO_BLOCK }),
    pick("U75.L01.a04", CARD.enDefinitiva, "¿Y el ¶6?", ["La conclusión", "Un argumento nuevo"], 0, "*En definitiva*: the thesis in other words, and a consequence.", { scene: SALGADO_BLOCK }),
    interpret("U75.L01.a05", CARD.tesis, "¿Cuál es la tesis del ensayo?", SALGADO_BLOCK, ["(peat[oó]n|peatones|pedestrian|caminan|walk|a pie|on foot)", "(primero|antes|prioridad|priori|first|pertenec|belong|centro|repart)"], "Que la ciudad debe pensarse primero para el peatón: el espacio se reparte empezando por quienes caminan.", "That the city should belong first to pedestrians."),
    interpret("U75.L01.a06", CARD.argumento, "¿Qué argumentos da? Nombra al menos dos.", SALGADO_BLOCK, ["(segur|safe|vidas|lives|salud|health|accident)", "(encuentro|meet|platica|social|convivencia|comunidad|community|justicia|justice|fair|todos|everyone|comercio|negocio|business)"], "Salva vidas y mejora la salud; recupera el encuentro entre vecinos; y es una cuestión de justicia, porque todos somos peatones.", "Safety and health, meeting people, and fairness."),
    interpret("U75.L01.a07", CARD.refutacion, "¿Qué objeción anticipa y cómo la responde?", SALGADO_BLOCK, ["(comercio|negocio|tienda|business|shop|store|clientes|customers|ventas|sales)", "(m[aá]s clientes|more customers|al contrario|the opposite|contrari|aumenta|increase|Hidalgo|camina.* se detiene|stop)"], "Que cerrar calles perjudica al comercio; responde con la calle Hidalgo, donde los negocios tienen más clientes porque quien camina se detiene.", "That shops would lose; on Hidalgo street they gained customers."),
    interpret("U75.L01.a08", CARD.enDefinitiva, "¿Qué consecuencia abre la conclusión?", SALGADO_BLOCK, ["(m[aá]s calles|more streets|cambiar[aá]|change|encuentr|meet|relacion|prioridades|priorities|ir caminando|walking)"], "Que si la ciudad se atreve en más calles, cambiará también la forma en que la gente se encuentra.", "If it dares on more streets, the way people meet will change too."),
    interpret("U75.L01.a09", CARD.contraargumento, "Según la autora, ¿cerrar calles perjudica al comercio?", SALGADO_BLOCK, ["(no|al contrario|the opposite|lo contrario|ayuda|helps|m[aá]s clientes|more customers|beneficia)"], "No: es la objeción que presenta para responderla; según ella, los negocios ganan clientes.", "No: that's the objection she answers, not her view.", { not: "^(s[ií]|yes)[ ,.]" }),
    own(
      "U75.L01.a10",
      CARD.tesis,
      "*Escribe* la tesis del ensayo con tus palabras (una oración, sin copiar del texto).",
      THESIS_MODEL,
      `^${words(8)}(?!(\\S+\\s+){45})(?=.*(peat[oó]n|peatones|camin|a pie|banquetas))(?=.*(primero|antes|prioridad|priori|m[aá]s espacio|preferencia|centro|pertenec|para la gente))${noCopyFrom(SALGADO)}${notCopy(THESIS_MODEL)}${PARA}$`,
      "What counts: one sentence, the pedestrian and the priority, in your own words (no six words in a row from the essay).",
      { long: true, scene: SALGADO_BLOCK },
    ),
    wrapup(
      "U75.L01.a11",
      ["An essay: introduction with a thesis, arguments with examples, a counterargument with its rebuttal, a conclusion that opens a consequence.", "The counterargument is not the author's view: it's there to be answered."],
      ["Next: the markers for each part."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U75.L02 — Tesis, argumentos, contraargumentos

const OBJ_1 = "Se podría objetar que la tarea en casa ayuda a crear hábitos. Sin embargo, esos hábitos se pueden formar en clase, con tiempo y con un maestro al lado.";
const OBJ_2 = "Hay quien sostiene que el transporte público gratuito es imposible de pagar. Ahora bien, muchas ciudades ya gastan mucho más en mantener avenidas para coches.";
const OUTLINE =
  "Tesis: considero que el trabajo desde casa debería ser un derecho para quien pueda hacerlo. Argumento 1: ahorra horas de traslado. Además, mejora la salud de los trabajadores. Por ejemplo, mi hermana ya no pasa tres horas en el camión. Objeción: se podría objetar que el equipo pierde contacto. Respuesta: sin embargo, bastan dos días en la oficina para mantenerlo.";
const funcion = (answer: string, feedback: string) => ({ answer, feedback, tag: "marcador-funcion" });

const L02: Lesson = {
  id: "U75.L02",
  slug: "u75-l02",
  title: "Tesis, argumentos, contraargumentos",
  profile: "GR",
  minutes: "12–14",
  objective: "Use the markers and structures for a thesis, an addition, an example, a counterargument, a rebuttal and a conclusion.",
  version: "1",
  after: ["U75.L01"],
  activities: [
    {
      id: "U75.L02.a01",
      kind: "explain",
      step: 2,
      title: "Un marcador para cada parte",
      concepts: [G85, G93, CARD.asimismo, CARD.ahoraBien, CARD.enSuma, CARD.sePodriaObjetar, CARD.hayQuien, CARD.bastaPensar, CARD.porTodo, CARD.porOtraParte, CARD.noObstante],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Este ensayo sostiene que… · Considero que…", en: "thesis" },
            { es: "Además, · Asimismo, · Por otra parte,", en: "adding (asimismo is formal)" },
            { es: "Por ejemplo, · Así, · Basta pensar en…", en: "example" },
            { es: "Se podría objetar que… · Es cierto que… · Hay quien sostiene que…", en: "counterargument" },
            { es: "Sin embargo, · No obstante, · Aun así, · Ahora bien,", en: "rebuttal (ahora bien is formal)" },
            { es: "En definitiva, · En suma, · Por todo lo anterior,", en: "conclusion" },
          ],
        },
        { kind: "text", text: "*Se podría objetar que las calles peatonales perjudican al comercio. **Ahora bien**, los datos de varias ciudades muestran lo contrario.* Una objeción sin respuesta le da la razón al otro: después de presentarla, **respóndela**." },
        { kind: "note", text: "**In English:** *asimismo* adds (likewise), it never contrasts; *por otra parte* adds too, more often than English *on the other hand* would suggest. Markers at the start of a sentence take a comma." },
      ],
    },
    pick("U75.L02.a02", CARD.asimismo, "¿Qué función tiene *asimismo*?", ["Añadir un argumento", "Contrastar"], 0, "*Asimismo* = likewise, also: it adds.", { wrong: { 1: { feedback: "*Asimismo* adds; to contrast, *sin embargo, no obstante*.", tag: "marcador-funcion" } } }),
    pick("U75.L02.a03", CARD.ahoraBien, "¿Y *ahora bien*?", ["Introducir una respuesta a la objeción", "Dar un ejemplo"], 0, "*Ahora bien* turns the argument: often the rebuttal."),
    pick("U75.L02.a04", CARD.bastaPensar, "¿Y *basta pensar en*?", ["Dar un ejemplo", "Concluir"], 0, "*Basta pensar en…* brings in the example that proves it."),
    pick("U75.L02.a05", CARD.porTodo, "¿Y *por todo lo anterior*?", ["Concluir", "Presentar una objeción"], 0, "It opens the conclusion."),
    write("U75.L02.a06", CARD.sePodriaObjetar, "*Completa* (presenta una objeción): «___ objetar que la medida es cara.»", ["Se podría", "se podría"], "*Se podría objetar que…*", { placeholder: "dos palabras" }),
    write("U75.L02.a07", CARD.ahoraBien, "*Completa* (responde a la objeción; registro formal): «Es una idea costosa. ___, a la larga ahorra dinero.»", ["Ahora bien", "No obstante", "Sin embargo", "Aun así"], "*Ahora bien, no obstante, sin embargo, aun así*.", { placeholder: "el marcador", wrong: [funcion("Asimismo", "*Asimismo* adds; here you answer the objection: *ahora bien, no obstante*."), funcion("Además", "*Además* adds; here you answer the objection: *ahora bien, sin embargo*.")] }),
    write("U75.L02.a08", CARD.asimismo, "*Completa* (añade otro argumento; registro formal): «La medida reduce el tráfico. ___, mejora la calidad del aire.»", ["Asimismo", "Además", "Por otra parte"], "*Asimismo, además, por otra parte*.", { placeholder: "el marcador", wrong: [funcion("Sin embargo", "*Sin embargo* contrasts, but here you add: *asimismo, además*."), funcion("No obstante", "*No obstante* contrasts, but here you add: *asimismo*.")] }),
    write("U75.L02.a09", CARD.bastaPensar, "*Completa* (da un ejemplo): «Las plazas reúnen a la gente. ___ pensar en cualquier kiosco un domingo.»", ["Basta"], "*Basta pensar en…*", { placeholder: "una palabra" }),
    write("U75.L02.a10", CARD.enSuma, "*Completa* (concluye; registro formal): «___, la propuesta beneficia a casi todos.»", ["En suma", "En definitiva", "Por todo lo anterior", "En conclusión"], "*En suma, en definitiva, por todo lo anterior*.", { placeholder: "el marcador", wrong: [funcion("Por ejemplo", "That brings in an example; to conclude, *en suma, en definitiva*.")] }),
    own(
      "U75.L02.a11",
      G85,
      "Tesis: «Las escuelas deberían eliminar la tarea en casa.» *Escribe* un contraargumento y su refutación.",
      OBJ_1,
      `^${words(12)}(?=.*${at(OBJECTION)}.*${at(REFUTE)})(?=.*(tarea|deber|casa|escuela|alumn|estudiant|niñ))${NO_MARKER_WITHOUT_COMMA}${notCopy(OBJ_1)}${PARA}$`,
      "What counts: an objection (*se podría objetar que, hay quien sostiene que*) and, after it, the answer (*sin embargo, ahora bien*), about homework.",
      { wrong: [{ answer: "Se podría objetar que la tarea en casa ayuda a crear hábitos de estudio y responsabilidad en los alumnos.", feedback: "The objection is there, but nobody answers it: add *Sin embargo, …*", tag: "refutacion-ausente" }] },
    ),
    own(
      "U75.L02.a12",
      G85,
      "Tesis: «El transporte público debería ser gratuito.» *Escribe* un contraargumento y su refutación.",
      OBJ_2,
      `^${words(12)}(?=.*${at(OBJECTION)}.*${at(REFUTE)})(?=.*(transporte|cami[oó]n|metro|pasaje|gratis|gratuit|pagar|costo|cuesta|dinero))${NO_MARKER_WITHOUT_COMMA}${notCopy(OBJ_2)}${PARA}$`,
      "What counts: an objection and, after it, the answer, about public transport.",
      { wrong: [{ answer: "Hay quien sostiene que el transporte público gratuito es imposible de pagar para una ciudad.", feedback: "The objection is there, but nobody answers it: add *Ahora bien, …*", tag: "refutacion-ausente" }] },
    ),
    own(
      "U75.L02.a13",
      G85,
      "*Escribe* el esquema de tu ensayo (40–150 palabras): la tesis, dos o tres argumentos con sus marcadores, una objeción y su respuesta. Temas: el trabajo desde casa, la ciudad y el peatón, las redes sociales y la conversación, el turismo en los barrios.",
      OUTLINE,
      `^${words(40)}(?!(\\S+\\s+){160})(?=.*${at(THESIS)})(?=.*${at(ADDITION)}|.*${at(EXAMPLE)})(?=.*${at(OBJECTION)}.*${at(REFUTE)})${NO_MARKER_WITHOUT_COMMA}${notCopy(OUTLINE)}${LONG_TEXT}$`,
      "What counts: 40–150 words, a thesis, an argument with a marker (*además, por ejemplo*), and an objection with its answer after it. You'll use this outline in the next lesson.",
      { long: true, placeholder: "tu esquema" },
    ),
    wrapup(
      "U75.L02.a14",
      ["Thesis (*considero que*), addition (*asimismo*), example (*basta pensar en*), objection (*se podría objetar que*), rebuttal (*ahora bien*), conclusion (*en suma*).", "An objection always gets an answer."],
      ["Next: the first draft of your essay."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U75.L03 — Borrador

const DRAFT =
  "Hace apenas quince años, una sobremesa en México podía durar horas: la familia se quedaba alrededor de la mesa, con el café y el pan dulce, platicando de todo y de nada. Hoy, en muchas casas, basta con que alguien saque el celular para que los demás hagan lo mismo, y la conversación se apaga poco a poco. Por eso se habla tanto del daño que las redes sociales le hacen a nuestra manera de relacionarnos. Considero que las redes no destruyen la conversación por sí mismas; lo que la debilita es el uso que hacemos de ellas, y ese uso se puede cambiar. " +
  "En primer lugar, conviene recordar que las redes también han abierto conversaciones que antes eran imposibles. Por ejemplo, una abuela de Oaxaca puede ver crecer a sus nietos que viven en Chicago, mandarles audios y recibir fotos todos los días. Para muchas familias separadas por la migración, el celular no es una distracción, sino el único puente que tienen. Lo mismo pasa con los amigos que se fueron a vivir a otras ciudades después de la universidad y que, gracias a un chat, siguen al tanto de la vida de los demás: quién se casó, quién cambió de trabajo, quién necesita una mano. " +
  "Además, las redes les han dado voz a personas que antes no la tenían. Un vecino que denuncia un bache, una maestra que comparte sus clases, un grupo de jóvenes que organiza una colecta para una familia que perdió su casa: todos ellos usan las redes para conversar con su comunidad. Es decir, las redes no solo sirven para mirar la vida de los demás; también sirven para participar en ella. En muchos barrios, el grupo de WhatsApp de los vecinos se ha vuelto la nueva plaza, el lugar donde se discuten los problemas comunes y se organizan las soluciones. " +
  "Es cierto que el uso excesivo del celular tiene costos reales. Hay quien sostiene que los jóvenes ya no saben mantener una conversación cara a cara, que se aburren si no reciben un estímulo cada pocos segundos y que confunden tener muchos seguidores con tener amigos. Aunque esta preocupación sea exagerada en algunos casos, no se puede negar que todos hemos estado en una comida donde nadie se mira a los ojos. Sin embargo, el problema no está en la herramienta, sino en la falta de acuerdos para usarla. Fue en mi propia casa donde lo comprobé: cuando decidimos dejar los celulares en una canasta durante la comida, la sobremesa volvió a durar más de una hora, y nadie se quejó. " +
  "Por otra parte, culpar a las redes de todo nos impide ver otras causas del deterioro de la conversación: jornadas de trabajo larguísimas, trayectos de dos horas en transporte público y casas pequeñas donde cada quien busca un rincón para descansar. La reducción del tiempo libre explica, al menos en parte, por qué platicamos menos. Si llegamos a casa agotados, es natural que busquemos en el celular una distracción que no nos exija nada. Pedirle a la gente que platique más sin darle tiempo para hacerlo es como pedirle que cocine sin darle ingredientes. " +
  "En definitiva, las redes sociales no son enemigas de la conversación, pero tampoco la garantizan. Lo que está en nuestras manos es decidir cuándo las usamos y cuándo las apagamos. Si las familias, las escuelas y los lugares de trabajo se ponen de acuerdo para proteger algunos momentos sin pantallas, como la comida o la sobremesa, las redes pueden seguir siendo lo que deberían ser: una herramienta para acercarnos, y no un muro entre quienes comparten la misma mesa.";

const L03: Lesson = {
  id: "U75.L03",
  slug: "u75-l03",
  title: "Borrador",
  profile: "ES",
  minutes: "25–30",
  objective: "Write the first draft of a 600–800 word argumentative essay.",
  version: "1",
  after: ["U75.L02"],
  activities: [
    {
      id: "U75.L03.a01",
      kind: "explain",
      step: 5,
      title: "Tu primer borrador",
      concepts: [CARD.borrador, CARD.ensayo, CARD.redes],
      blocks: [
        { kind: "text", text: "Usa tu esquema de la lección anterior. Temas: **el trabajo desde casa**, **la ciudad y el peatón**, **las redes sociales y la conversación**, **el turismo en los barrios**." },
        { kind: "text", text: "**Rúbrica E (ensayo):** 600–800 palabras; una tesis clara en la introducción; al menos tres argumentos con sus marcadores; un contraargumento **con** su refutación; una conclusión. Además: una concesión con subjuntivo (*aunque sea, no es que haya…*), una hendida o un reformulador (*fue ahí donde…, es decir*), dos nominalizaciones (*la reducción, el aumento*), y coma después de cada marcador al inicio. Sin copiar el modelo." },
        { kind: "text", text: "Tu borrador se guarda en tu **Diario**, para revisarlo en la lección 5. Puede tener hasta 5,000 caracteres. Es un borrador: escríbelo completo, sin detenerte a corregir cada frase." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    {
      ...journal(
        "U75.L03.a02",
        G85,
        "*Escribe* tu ensayo (600–800 palabras) sobre uno de los cuatro temas.",
        DRAFT,
        essay(600, 800, DRAFT, SALGADO),
        ESSAY_CHECK,
        { maxChars: 5000, placeholder: "tu borrador" },
      ),
      skill: "Es",
    },
    wrapup(
      "U75.L03.a03",
      ["A complete first draft: thesis, arguments, an objection with its answer, a conclusion.", "It's in your Journal for the revision."],
      ["Next: punctuating a long text, then the revision."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U75.L04 — Puntuar un texto largo

const PUNCT_A = "La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa; no obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.";
const PUNCT_B = "Los vecinos de la colonia piden más banquetas; sin embargo, el presupuesto es limitado. La alcaldía dice que el proyecto, llamado «Calles para todos», empezará en marzo.";
const MY_PARAGRAPH = "Hoy, en muchas casas, basta con que alguien saque el celular para que los demás hagan lo mismo; poco a poco, la conversación se apaga. Por eso se habla tanto del daño que las redes le hacen a nuestra manera de relacionarnos. Sin embargo, considero que no destruyen la conversación por sí mismas: lo que la debilita es el uso que hacemos de ellas.";
const punct = (answer: string, feedback: string, tag: string) => ({ answer, feedback, tag });

const L04: Lesson = {
  id: "U75.L04",
  slug: "u75-l04",
  title: "Puntuar un texto largo",
  profile: "GR",
  minutes: "12–14",
  objective: "Use the semicolon, the colon, commas for asides and markers, and quotation marks in an academic text.",
  version: "1",
  after: ["U75.L03"],
  activities: [
    {
      id: "U75.L04.a01",
      kind: "explain",
      step: 2,
      title: "Comas, punto y coma, dos puntos, comillas",
      concepts: [F39, CARD.coma, CARD.puntoYComa, CARD.dosPuntos, CARD.inciso, CARD.comillas],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Sin embargo, el presupuesto es limitado.", en: "comma after a marker at the start" },
            { es: "Esta medida, sin embargo, es necesaria.", en: "between commas in the middle" },
            { es: "La doctora Salgado, que dirige el proyecto, presentó los datos.", en: "an aside (inciso) between two commas" },
            { es: "Los vecinos de la colonia piden más banquetas.", en: "never a comma between subject and verb" },
            { es: "La propuesta es ambiciosa; no obstante, es viable.", en: "semicolon before no obstante / sin embargo joining two sentences" },
            { es: "Tres factores lo explican: el precio, la distancia y la seguridad.", en: "colon before a list or an explanation" },
          ],
        },
        { kind: "text", text: "**Comillas** para citas literales y para marcar distancia (*el «nuevo» parque*); se modelan « », y “ ” también valen. Las **tildes** cuentan: *qué, cómo, cuándo* en preguntas indirectas (*nadie sabe cuándo empieza*), y *solo* sin tilde." },
        { kind: "note", text: "**In English:** Spanish never puts a comma between the subject and its verb, however long the subject is; use a semicolon (or a full stop) before *sin embargo* joining two sentences. In this lesson punctuation is the point, so it counts (capital letters and the kind of quotation marks are not checked)." },
      ],
    },
    pick("U75.L04.a02", CARD.coma, "«Los vecinos de la colonia, piden más banquetas.» ¿Está bien la coma?", ["No: nunca va coma entre el sujeto y el verbo", "Sí: el sujeto es largo"], 0, "No comma between subject and verb, however long the subject.", { wrong: { 1: { feedback: "Never between subject and verb: *Los vecinos de la colonia piden…*", tag: "coma-sujeto-verbo" } } }),
    pick("U75.L04.a03", CARD.coma, "«Sin embargo, el presupuesto es limitado.» ¿Está bien la coma?", ["Sí: va coma después del marcador al inicio", "No: sobra"], 0, "A marker at the start takes a comma.", { wrong: { 1: { feedback: "It's needed: *Sin embargo, …*", tag: "marcador-sin-coma" } } }),
    pick("U75.L04.a04", CARD.inciso, "«La doctora Salgado, que dirige el proyecto, presentó los datos.» ¿Están bien las comas?", ["Sí: el inciso va entre dos comas", "No: sobran las dos"], 0, "Extra information about someone already identified goes between two commas."),
    write("U75.L04.a05", F39, "*Puntúa*: «La propuesta de la doctora Salgado que dirige el proyecto desde 2019 es ambiciosa no obstante es viable Tres factores lo explican el precio la distancia y la seguridad»", [PUNCT_A], "An aside between commas, a semicolon (or a full stop) before *no obstante* and a comma after it, and a colon before the list.", {
      long: true,
      keepPunctuation: true,
      placeholder: "el texto puntuado",
      activityType: "TS",
      pattern: "^la propuesta de la doctora salgado, que dirige el proyecto desde 2019, es ambiciosa(; | ?\\. )no obstante, es viable\\. tres factores lo explican: el precio, la distancia y la seguridad\\.?$",
      wrong: [
        punct("La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa, no obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.", "Two sentences joined by *no obstante*: a semicolon before it (*ambiciosa; no obstante,*).", "punto-y-coma-ausente"),
        punct("La propuesta de la doctora Salgado que dirige el proyecto desde 2019, es ambiciosa; no obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.", "With one comma, it falls between subject and verb: the aside needs two (*Salgado, que dirige… 2019, es…*).", "coma-sujeto-verbo"),
      ],
    }),
    write("U75.L04.a06", F39, "*Puntúa*: «Los vecinos de la colonia piden más banquetas sin embargo el presupuesto es limitado La alcaldía dice que el proyecto llamado Calles para todos empezará en marzo»", [PUNCT_B], "A semicolon (or a full stop) before *sin embargo* and a comma after it; no comma between *colonia* and *piden*; the project's name in quotation marks, with or without commas around *llamado…*.", {
      long: true,
      keepPunctuation: true,
      placeholder: "el texto puntuado",
      activityType: "TS",
      pattern: "^los vecinos de la colonia piden m[aá]s banquetas(; | ?\\. )sin embargo, el presupuesto es limitado\\. la alcald[ií]a dice que el proyecto(, llamado calles para todos,| llamado calles para todos) empezar[aá] en marzo\\.?$",
      wrong: [
        punct("Los vecinos de la colonia, piden más banquetas; sin embargo, el presupuesto es limitado. La alcaldía dice que el proyecto, llamado «Calles para todos», empezará en marzo.", "No comma between subject and verb: *Los vecinos de la colonia piden…*", "coma-sujeto-verbo"),
        punct("Los vecinos de la colonia piden más banquetas; sin embargo el presupuesto es limitado. La alcaldía dice que el proyecto, llamado «Calles para todos», empezará en marzo.", "A comma after the marker: *sin embargo, el presupuesto…*", "marcador-sin-coma"),
      ],
    }),
    write("U75.L04.a07", F39, "*Corrige*: «Los estudiantes de la preparatoria, organizaron una colecta.»", ["Los estudiantes de la preparatoria organizaron una colecta."], "No comma between subject and verb.", { long: true, keepPunctuation: true, placeholder: "la oración corregida", wrong: [punct("Los estudiantes de la preparatoria, organizaron una colecta.", "The comma is still between subject and verb.", "coma-sujeto-verbo")] }),
    write("U75.L04.a08", F39, "*Corrige*: «Sin embargo el proyecto sigue adelante.»", ["Sin embargo, el proyecto sigue adelante."], "A comma after the marker at the start.", { long: true, keepPunctuation: true, placeholder: "la oración corregida", wrong: [punct("Sin embargo el proyecto sigue adelante.", "Still no comma after *sin embargo*.", "marcador-sin-coma")] }),
    write("U75.L04.a09", F39, "*Corrige*: «La medida es cara, no obstante, es necesaria.»", ["La medida es cara; no obstante, es necesaria.", "La medida es cara. No obstante, es necesaria."], "Two sentences: a semicolon or a full stop before *no obstante*.", { long: true, keepPunctuation: true, placeholder: "la oración corregida", wrong: [punct("La medida es cara, no obstante, es necesaria.", "A comma can't join two sentences here: *cara; no obstante, …*", "punto-y-coma-ausente")] }),
    write("U75.L04.a10", F39, "*Corrige*: «El problema es claro no hay agua.»", ["El problema es claro: no hay agua."], "A colon before the explanation.", { long: true, keepPunctuation: true, placeholder: "la oración corregida" }),
    write("U75.L04.a11", F39, "*Corrige* (solo tienes una vecina): «Mi vecina que es arquitecta diseñó la plaza.»", ["Mi vecina, que es arquitecta, diseñó la plaza."], "An aside about someone already identified: between two commas.", { long: true, keepPunctuation: true, placeholder: "la oración corregida" }),
    write("U75.L04.a12", F39, "*Corrige*: «Nadie sabe cuando empieza la obra.»", ["Nadie sabe cuándo empieza la obra."], "An indirect question: *cuándo*, with an accent.", { long: true, keepPunctuation: true, placeholder: "la oración corregida", wrong: [punct("Nadie sabe cuando empieza la obra.", "It's an indirect question: *cuándo*.", "tilde-interrogativo")] }),
    own(
      "U75.L04.a13",
      F39,
      "*Puntúa de nuevo* el primer párrafo de tu borrador (búscalo en tu Diario) y escríbelo aquí, con al menos un punto y coma o dos puntos, y coma después de cada marcador.",
      MY_PARAGRAPH,
      `^${words(30)}(?=.*[;:])(?=.*${at("(sin embargo|no obstante|ahora bien|adem[aá]s|asimismo|por otra parte|por ejemplo|es decir|por eso|hoy|en primer lugar)")})${NO_MARKER_WITHOUT_COMMA}${notCopy(MY_PARAGRAPH)}${LONG_TEXT}$`,
      "What counts: at least 30 words, a semicolon or a colon, and a comma after each marker that opens a sentence. Whether every sign is right is «pendiente de revisión».",
      { long: true, keepPunctuation: true, placeholder: "tu párrafo" },
    ),
    wrapup(
      "U75.L04.a14",
      ["Commas after an opening marker and around asides, never between subject and verb.", "A semicolon before *sin embargo, no obstante* joining two sentences; a colon before a list or an explanation."],
      ["Next: revising your draft into the final version."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U75.L05 — Revisión guiada

const HANA_DRAFT: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Borrador de Hana (fragmento)",
      es: "El turismo en los barrios es un tema muy importante hoy en día. Los turistas que llegan a la colonia Americana, gastan mucho dinero en los cafés. Asimismo, los vecinos ya no pueden pagar la renta. Hay quien sostiene que el turismo trae empleo. En conclusión, el turismo es un tema muy importante hoy en día.",
    },
  ],
};
const FINAL =
  DRAFT.replace(
    "Considero que las redes no destruyen la conversación por sí mismas; lo que la debilita es el uso que hacemos de ellas, y ese uso se puede cambiar.",
    "Este ensayo sostiene que las redes no destruyen la conversación por sí mismas: lo que la debilita es el uso que hacemos de ellas, y ese uso, a diferencia de la tecnología, sí está en nuestras manos.",
  )
    .replace("Lo mismo pasa con los amigos", "Asimismo, pensemos en los amigos")
    .replace(" Pedirle a la gente que platique más sin darle tiempo para hacerlo es como pedirle que cocine sin darle ingredientes.", "") +
  " Nota de revisión: Cambié la tesis para que fuera más clara y la puse con «Este ensayo sostiene que». Cambié «Lo mismo pasa» por «Asimismo», que es más formal. Quité una comparación del quinto párrafo que se alejaba del tema.";

const L05: Lesson = {
  id: "U75.L05",
  slug: "u75-l05",
  title: "Revisión guiada",
  profile: "RI",
  minutes: "20–25",
  objective: "Revise your own draft with rubric E as a checklist and write the final version.",
  version: "1",
  after: ["U75.L04"],
  activities: [
    {
      id: "U75.L05.a01",
      kind: "explain",
      step: 2,
      title: "Cuatro pasadas",
      concepts: [CARD.revisar, CARD.borrador, CARD.parrafo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "1 · Estructura", en: "Is the thesis in the introduction, and again in the conclusion, in other words?" },
            { es: "2 · Argumentos", en: "Three arguments with examples; an objection, and its answer?" },
            { es: "3 · Cohesión y puntuación", en: "A marker for each step; commas, semicolons, colons?" },
            { es: "4 · Precisión y registro", en: "Precise words and collocations (U65); no colloquial words in a formal essay?" },
          ],
        },
        { kind: "text", text: "Abre tu borrador en el **Diario**. Revisar no es solo corregir la ortografía: a veces hay que mover un párrafo, cambiar la tesis o quitar algo que sobra. Al final, escribe una **nota breve** con al menos tres cambios (*Cambié…, Añadí…, Quité…*). La versión final se guarda en tu Diario como un texto nuevo." },
        { kind: "note", text: `**In English:** first find the problems in Hana's draft; then revise yours. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U75.L05.a02", CARD.tesis, "Borrador de Hana: ¿cuál es su tesis?", ["No tiene: «es un tema muy importante» no es una postura", "Que el turismo trae empleo"], 0, "A topic is not a thesis: *Considero que el turismo…*", { scene: HANA_DRAFT }),
    pick("U75.L05.a03", CARD.asimismo, "«Asimismo, los vecinos ya no pueden pagar la renta.» ¿Qué pasa?", ["*Asimismo* suma, pero aquí hay un contraste: *sin embargo*", "Está bien"], 0, "The cafés earn money; the neighbours suffer: a contrast.", { scene: HANA_DRAFT, wrong: { 1: { feedback: "*Asimismo* adds; this is a contrast: *sin embargo*.", tag: "marcador-funcion" } } }),
    pick("U75.L05.a04", CARD.refutacion, "«Hay quien sostiene que el turismo trae empleo.» ¿Qué falta?", ["La respuesta a esa objeción", "Nada: así se presenta una objeción"], 0, "An objection with no answer agrees with the other side.", { scene: HANA_DRAFT, wrong: { 1: { feedback: "Presented, but not answered: *Sin embargo, …*", tag: "refutacion-ausente" } } }),
    write("U75.L05.a05", F39, "*Corrige* la puntuación de Hana: «Los turistas que llegan a la colonia Americana, gastan mucho dinero en los cafés.»", ["Los turistas que llegan a la colonia Americana gastan mucho dinero en los cafés."], "No comma between subject and verb.", { long: true, keepPunctuation: true, placeholder: "la oración corregida", scene: HANA_DRAFT, wrong: [punct("Los turistas que llegan a la colonia Americana, gastan mucho dinero en los cafés.", "Still a comma between subject and verb.", "coma-sujeto-verbo")] }),
    own(
      "U75.L05.a06",
      G85,
      "*Reescribe* la conclusión de Hana para que retome la tesis con otras palabras y abra una consecuencia (no la repitas).",
      "En definitiva, el turismo puede darle vida a un barrio, pero solo si sus vecinos pueden seguir viviendo en él; de lo contrario, la colonia se quedará con los cafés y sin la gente que la hizo atractiva.",
      `^${words(15)}(?=.*${at(CONCLUDE)})(?=.*(turis|visitant))(?=.*(vecin|barrio|colonia|renta|habitantes))(?!.*es un tema muy importante)${NO_MARKER_WITHOUT_COMMA}${notCopy("En definitiva, el turismo puede darle vida a un barrio, pero solo si sus vecinos pueden seguir viviendo en él; de lo contrario, la colonia se quedará con los cafés y sin la gente que la hizo atractiva.")}${LONG_TEXT}$`,
      "What counts: a concluding marker, tourism and the neighbours, and no copy of the introduction (*es un tema muy importante*).",
      { long: true, scene: HANA_DRAFT },
    ),
    {
      ...journal(
        "U75.L05.a07",
        G85,
        "*Escribe* la versión final de tu ensayo (600–800 palabras) y, al final, una nota breve con al menos tres cambios (*Cambié…, Añadí…, Quité…*).",
        FINAL,
        `${essay(600, 860, FINAL, SALGADO).slice(0, -(LONG_TEXT.length + 1))}(?=(.*?${at(REVISION_VERB)}){3})${LONG_TEXT}$`,
        `${ESSAY_CHECK} Also: a short note with at least three changes (*cambié, añadí, quité…*).`,
        { maxChars: 5000, placeholder: "tu versión final y tu nota" },
      ),
      skill: "Es",
    },
    wrapup(
      "U75.L05.a08",
      ["Four passes: structure, arguments, cohesion and punctuation, precision and register.", "Your final version and your note are in your Journal."],
      ["Next: the Unit 75 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U75.L06 — Comprobación de la Unidad 75

const SCHOOL =
  "¿Clases a las siete de la mañana? Muchas escuelas secundarias empiezan a las siete, cuando todavía está oscuro. Este texto sostiene que la entrada debería ser a las ocho. Los adolescentes duermen más tarde por razones biológicas, no por flojera; además, muchos viven lejos y salen de casa a las seis. Por ejemplo, en una secundaria de Santa María que cambió su horario, los maestros notaron alumnos más despiertos en la primera clase. Se podría objetar que una entrada más tarde complica la vida de los papás que trabajan. Sin embargo, la escuela puede abrir a las siete para quien lo necesite, con un espacio para desayunar y leer. En definitiva, una hora más de sueño cuesta poco y puede cambiar mucho el aprendizaje.";
const SCHOOL_BLOCK: Block = { kind: "dialogue", lines: [{ who: "«Una hora más de sueño» · columna", es: SCHOOL }] };
const PUNCT_C = "El director, que llegó en enero, propuso un cambio; sin embargo, los padres pidieron más información. Su pregunta era sencilla: ¿quién cuidará a los niños de siete a ocho?";
const CHECK_ESSAY =
  "En muchas escuelas de México, la hora del recreo empieza con una fila frente a la tiendita: papitas, refrescos, pan empaquetado y dulces. Para muchos niños, esa es la comida más importante de la mañana, y a veces la única: hay familias que salen muy temprano de su casa y no tienen tiempo de preparar un desayuno. Por eso lo que se vende en la escuela importa tanto. Considero que la comida rápida no debería venderse dentro de las escuelas, porque la escuela tiene la obligación de enseñar también a comer bien, y no puede hacerlo mientras vende lo contrario de lo que enseña. " +
  "En primer lugar, la salud de los niños está en juego. Un niño que desayuna papitas y refresco tiene hambre otra vez a la hora de matemáticas, se distrae y se cansa. Basta pensar en lo que cuentan los maestros de cualquier primaria: después del recreo, la mitad del grupo está acelerada y la otra mitad, dormida. Asimismo, los hábitos que se forman en la infancia duran toda la vida; quien crece tomando refresco todos los días difícilmente lo dejará de adulto. " +
  "Por otra parte, la escuela educa con el ejemplo. Es contradictorio que en la clase de ciencias se hable del plato del bien comer y que, diez minutos después, la misma escuela venda productos llenos de azúcar. Es decir, lo que se vende en el patio enseña tanto como lo que se dice en el salón. Los niños no aprenden de los carteles pegados en la pared, sino de lo que ven hacer a los adultos todos los días. Si la escuela quiere que sus alumnos tomen agua, tiene que ofrecer agua; si quiere que coman fruta, tiene que vender fruta a un precio que puedan pagar. " +
  "Se podría objetar que la tiendita es un ingreso importante para la escuela y para las familias que la atienden, y que prohibir la comida rápida sería quitarles su sustento. Es una preocupación legítima. Ahora bien, el cambio no tiene por qué dejar a nadie sin trabajo. Las mismas personas pueden vender fruta con chile y limón, tortas, quesadillas o agua de sabor con poca azúcar, que los niños también compran con gusto. Aunque al principio las ventas bajen un poco, la experiencia de varias escuelas muestra que los niños se acostumbran pronto, sobre todo cuando los productos nuevos son ricos y baratos. En una primaria de Santa María, por ejemplo, la señora que atiende la tiendita empezó a vender pepinos y jícamas con chile, y en un mes ya se le acababan antes que las papitas. No es que los dulces deban desaparecer de la vida de los niños, sino que la escuela no es el lugar para venderlos. " +
  "En definitiva, sacar la comida rápida de las escuelas es una forma de cuidar la salud de los niños, de ser coherentes con lo que se enseña y de apoyar una economía escolar distinta. La desaparición de las papitas del recreo no resolverá todos los problemas de alimentación del país; sin embargo, sería un primer paso para que la escuela enseñe con el ejemplo. Y quizá, dentro de unos años, la fila del recreo sea frente a un puesto de fruta, y a nadie le parezca extraño.";

const L06: Lesson = {
  id: "U75.L06",
  slug: "u75-l06",
  title: "Comprobación de la Unidad 75",
  profile: "CP",
  minutes: "30–35",
  objective: "Show, on your own, that you can read the structure of an essay, punctuate a long text and write a structured essay.",
  version: "1",
  after: ["U75.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U75.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 75",
      concepts: [],
      blocks: [
        { kind: "text", text: "Dos partes, sin ayudas. **Parte 1:** puntuar un párrafo y explicar la estructura de una columna breve. **Parte 2:** un ensayo de 500–700 palabras sobre la comida rápida en las escuelas. Puedes hacerla en dos sesiones: tu avance se guarda. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    write("U75.L06.a02", F39, "*Puntúa*: «El director que llegó en enero propuso un cambio sin embargo los padres pidieron más información Su pregunta era sencilla quién cuidará a los niños de siete a ocho»", [PUNCT_C], "An aside between commas, a semicolon or a full stop before *sin embargo* and a comma after it, a colon before the explanation, and the question in ¿?", {
      long: true,
      keepPunctuation: true,
      placeholder: "el texto puntuado",
      activityType: "TS",
      pattern: "^el director, que lleg[oó] en enero, propuso un cambio(; | ?\\. )sin embargo, los padres pidieron m[aá]s informaci[oó]n\\. su pregunta era sencilla: ¿qui[eé]n cuidar[aá] a los ni[ñn]os de (siete|7) a (ocho|8)\\?$",
      wrong: [
        punct("El director, que llegó en enero, propuso un cambio, sin embargo, los padres pidieron más información. Su pregunta era sencilla: ¿quién cuidará a los niños de siete a ocho?", "Two sentences joined by *sin embargo*: *cambio; sin embargo, …*", "punto-y-coma-ausente"),
        punct("El director que llegó en enero, propuso un cambio; sin embargo, los padres pidieron más información. Su pregunta era sencilla: ¿quién cuidará a los niños de siete a ocho?", "With one comma it falls between subject and verb: *El director, que llegó en enero, propuso…*", "coma-sujeto-verbo"),
      ],
    }),
    interpret("U75.L06.a03", CARD.tesis, "*Lee la columna*. ¿Cuál es la tesis y con qué argumentos la apoya?", SCHOOL_BLOCK, ["(ocho|8|eight|m[aá]s tarde|later)", "(dorm|sleep|sue[ñn]o|biol[oó]g|lejos|far|despiert|awake)"], "Que las secundarias entren a las ocho: los adolescentes duermen más tarde por biología, muchos viven lejos, y en una escuela que cambió, los alumnos estaban más despiertos.", "Start at eight: teenagers' sleep, long journeys, a school that tried it."),
    interpret("U75.L06.a04", CARD.contraargumento, "¿Qué objeción presenta y cómo la responde?", SCHOOL_BLOCK, ["(pap[aá]s|padres|parents|trabaj|work)", "(abrir|open|siete|7|seven|desayun|breakfast|le[eé]r|read|espacio|space)"], "Que complica la vida de los papás que trabajan; responde que la escuela puede abrir a las siete con un espacio para desayunar y leer.", "Working parents; the school can open at seven for those who need it."),
    interpret("U75.L06.a05", CARD.enDefinitiva, "¿Cómo cierra la columna y qué marcador usa?", SCHOOL_BLOCK, ["(en definitiva)", "(sue[ñn]o|sleep|aprendizaje|learn|cuesta poco|costs little|cambiar|change)"], "Con *en definitiva*: una hora más de sueño cuesta poco y puede cambiar mucho el aprendizaje.", "*En definitiva*: an hour's sleep costs little and changes a lot."),
    own(
      "U75.L06.a06",
      G85,
      "*Escribe* un ensayo (500–700 palabras): ¿se debería dejar de vender comida rápida en las escuelas? Tú eliges la postura.",
      CHECK_ESSAY,
      essay(500, 700, CHECK_ESSAY, SALGADO, SCHOOL),
      ESSAY_CHECK,
      { long: true, maxChars: 5000, placeholder: "tu ensayo" },
    ),
    wrapup(
      "U75.L06.a07",
      ["Unit 75 check done: the structure of an essay, punctuating a long text, and an essay of your own.", "Anything to reinforce comes back in your reviews."],
      ["Next: presenting a topic (Unit 76)."],
    ),
  ],
};

export const UNIT_75: Unit = {
  id: "U75",
  slug: "u75",
  number: 75,
  level: "c1",
  course: "C1.3",
  title: "El ensayo",
  english: "The essay",
  purpose:
    "Read the anatomy of an argumentative essay, use the markers for each part, write a 600–800 word draft, punctuate it, and revise it into a final version.",
  note: "The draft and the final version are saved in your Journal. Punctuation counts in this unit (M5). The city of Santa María and its facts are invented; overall quality is «pendiente de revisión».",
  lessons: [L01, L02, L03, L04, L05, L06],
};
