// Unit 47 — Comprobación de nivel B1 (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 47 (U47.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// No new content. L01–L03 integrate all of B1 (a month in Guadalajara, a long
// email, an unscripted conversation); L04 is the B1 level check
// (level-check.ts, B1_LEVEL_CHECK), skill by skill at 80 % (CB1-10), like
// U31.L04: reading, writing and written interaction count; listening and
// speaking stay pending until reviewed audio and a validated voice check exist
// (M6). The radio interview of the doc waits for audio. The people, the
// village and the newspaper note are made up; Guadalajara, Monterrey and
// Mexico City are references. Long answers go up to 2000 characters (CB1-12).
// Open writing checked by target elements, rubric pending (CB1-9).
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, words, wrapup } from "./a1";
import { IMPF, PARA, PRET, at } from "./a2";
import { INFLUENCE, NO_IND_AFTER, NO_IND_EMO, TRIGGER, VALUE, withSubj, wishes } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_47_CONTENT_KEY = "sobremesa-lesson-content-u47";

// ---------------------------------------------------------------------------
// Pattern snippets

/** An opinion. */
const OPINION = "(creo que|pienso que|me parece que|me parece (muy )?(bien|mal|buena idea|mala idea|una buena idea|una mala idea|justo|caro|mucho)|en mi opini[oó]n|para m[ií]|estoy de acuerdo|no estoy de acuerdo|yo dir[ií]a que|considero que)";
/** A reason. */
const REASON = "(porque|ya que|pues|como|por eso|as[ií] que)";
/** A contrast. */
const CONTRAST = "(pero|sin embargo|aunque|en cambio|por otro lado)";
/** Advice: a subjunctive of influence or value, or the conditional (*yo que tú…*). */
const ADVICE = `(${withSubj(1, `(${INFLUENCE}|${VALUE})`)}|(?=.*${at("(yo que t[uú]|yo en tu lugar|deber[ií]as|podr[ií]as)")}))`;
/** The present perfect for an experience. */
const PERFECT = at("(he|has|ha|hemos|han) [a-záéíóúñü]+(ado|ido|to|cho|sto)");
/** A polite request with the conditional. */
const POLITE = "(habr[ií]a|podr[ií]a|ser[ií]a posible|le molestar[ií]a|me podr[ií]a|ser[ií]a tan amable)";
/** *Usted* only. */
const NO_TU = `(?!.*${at("(te|t[uú]|ti|tus?|puedes|tienes|quieres|podr[ií]as|tr[aá]eme|f[ií]jate|(?<!(se|no|lo|la|le|me|nos|ya|[eé]l|ella|usted|nadie|quien|que) )oye)")})`;
/** A reaction. */
const REACT = "(qu[eé] (bueno|padre|gusto|calor|horror|bien|barbaridad|emoci[oó]n|envidia)|no manches|me alegra|me da (mucho )?gusto|en serio|neta|felicidades|incre[ií]ble|wow|guau)";

// ---------------------------------------------------------------------------
// U47.L01

const BLOG: Block = {
  kind: "dialogue",
  lines: [{ who: "Blog de Hana · «Mi primer día en Guadalajara»", es: "Eran las siete de la mañana cuando el camión llegó a la central. Hacía fresco y el cielo se veía morado: eran las jacarandas, que en marzo están en flor por toda la ciudad. Mientras buscaba un taxi, un señor me ofreció ayuda con las maletas. Primero desconfié, porque no lo conocía, pero luego vi que trabajaba ahí. Me llevó hasta los taxis autorizados y no quiso propina. ¡Qué bienvenida!" }],
};
const LANDLADY: Block = {
  kind: "dialogue",
  lines: [{ who: "Mensaje de voz · doña Rosa, la casera (transcripción)", es: "Hana, bienvenida. Nada más te pido tres cosas: no dejes abierta la puerta del zaguán, porque se salen los perros. Es importante que cierres la llave del tinaco en la noche; si no, se tira el agua. Y si vas a llegar tarde, avísame, para no preocuparme. Ah, y te recomiendo que vayas el domingo al tianguis de la colonia: ahí venden la mejor birria." }],
};
const FORUM: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro «Vivir en Guadalajara» · ¿Cómo mejorar el tráfico? · Mario_GDL", es: "Yo creo que el problema son los coches: somos demasiados. Con más líneas de tren ligero, mucha gente dejaría el coche en su casa." },
    { who: "Sandra.T", es: "Estoy de acuerdo en parte, pero el transporte público no llega a todas las colonias. Yo vivo en las afueras y sin coche tardaría dos horas en llegar al trabajo." },
    { who: "Profe_Rubén", es: "Más que obras, necesitamos horarios flexibles. Si las empresas dejan trabajar desde casa dos días a la semana, va a haber menos tráfico sin gastar un peso." },
  ],
};
const LUCIA_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Lucía", es: "¡Hana! ¿Cómo te va en Guadalajara? Te tengo noticias: me ofrecieron el puesto de coordinadora, pero tendría que mudarme a Querétaro." },
    { who: "Hana", es: "¡Qué emoción que te lo ofrecieran! ¿Y qué vas a hacer?" },
    { who: "Lucía", es: "No sé… Me encanta la idea, pero me da miedo que Andrés no quiera irse. Su familia vive aquí." },
    { who: "Hana", es: "Ojalá que lo puedan platicar con calma. Si quieres, te llamo en la noche." },
  ],
};
const NEWS: Block = {
  kind: "dialogue",
  lines: [{ who: "Noticias de la ciudad · Cultura", es: "Cerca de novecientas mil personas visitaron este año la feria del libro de la ciudad, que terminó el domingo. Los organizadores dijeron que hubo más jóvenes que nunca, sobre todo en las presentaciones de novela gráfica. La próxima feria será a finales de noviembre." }],
};
const SECOND_MONTH = "Hana, te recomiendo que vayas al tianguis el domingo, como dice doña Rosa. Es mejor que uses el tren ligero para ir al centro. Y ojalá que vayas a la feria del libro en noviembre.";

const L01: Lesson = {
  id: "U47.L01",
  slug: "u47-l01",
  title: "Un mes en Guadalajara",
  profile: "RI",
  minutes: "15–18",
  objective: "Bring together everything you can understand at B1, in five pieces of one story.",
  version: "1",
  after: ["U46.L05"],
  activities: [
    {
      id: "U47.L01.a01",
      kind: "explain",
      step: 1,
      title: "Un mes en Guadalajara",
      concepts: [],
      blocks: [
        { kind: "text", text: "Hana pasa un mes en Guadalajara. Vas a leer cinco piezas: su blog del primer día, un mensaje de su casera, un foro sobre el tráfico, un chat con Lucía y una noticia de la feria del libro. Dos preguntas por pieza." },
        { kind: "note", text: "**In English:** this lesson isn't a test: it's practice with everything you know. The landlady's voice message is a transcript until the audio is reviewed." },
      ],
    },
    read("U47.L01.a02", "G51", "*El blog*: ¿por qué el cielo se veía morado?", BLOG, ["(jacaranda|flor|flower|arbol|tree)"], "Por las jacarandas en flor.", "*Eran las jacarandas, que en marzo están en flor.*"),
    read("U47.L01.a03", "G51", "*El blog*: ¿por qué Hana desconfió primero, y por qué cambió de idea?", BLOG, ["(conoc|stranger|know|trabaj|work|propina|tip|autoriz)"], "Porque no lo conocía; luego vio que trabajaba en la central.", "*Primero desconfié, porque no lo conocía, pero luego vi que trabajaba ahí.*"),
    read("U47.L01.a04", "G62", "*El mensaje de la casera*: ¿por qué no hay que dejar abierta la puerta?", LANDLADY, ["(perro|dog)"], "Porque se salen los perros.", "*No dejes abierta la puerta… porque se salen los perros.*"),
    read("U47.L01.a05", "G60", "*El mensaje*: ¿qué le recomienda la casera para el domingo?", LANDLADY, ["(tianguis|market|mercado|birria)"], "Ir al tianguis de la colonia a comer birria.", "*Te recomiendo que vayas el domingo al tianguis.*"),
    read("U47.L01.a06", "G67", "*El foro*: ¿en qué no está de acuerdo Sandra con Mario?", FORUM, ["(transport|camion|bus|tren|train|colonia|neighbo|llega|reach|afuera|outskirts|lejos|far|dos horas|two hours)"], "En que el transporte público no llega a todas las colonias.", "*Estoy de acuerdo en parte, pero el transporte público no llega a todas las colonias.*"),
    read("U47.L01.a07", "G67", "*El foro*: ¿qué propone Rubén, y por qué le parece mejor?", FORUM, ["(casa|home|horario|schedule|flexib|remot)"], "Horarios flexibles y trabajar desde casa: hay menos tráfico sin gastar.", "*Más que obras, necesitamos horarios flexibles.*"),
    read("U47.L01.a08", "G61", "*El chat*: ¿qué noticia le da Lucía a Hana?", LUCIA_CHAT, ["(puesto|job|position|coordinad|trabajo|promot|ascen)"], "Le ofrecieron un puesto de coordinadora en Querétaro.", "*Me ofrecieron el puesto de coordinadora.*"),
    read("U47.L01.a09", "G61", "*El chat*: ¿por qué Lucía no sabe qué hacer?", LUCIA_CHAT, ["(andres|novio|partner|boyfriend|husband|esposo|famil|miedo|afraid)"], "Porque le da miedo que Andrés no quiera irse.", "*Me da miedo que Andrés no quiera irse.*"),
    read("U47.L01.a10", "G51", "*La noticia*: ¿qué fue diferente este año?", NEWS, ["(joven|young|novela grafica|graphic|comic)"], "Hubo más jóvenes que nunca, sobre todo en la novela gráfica.", "*Hubo más jóvenes que nunca.*"),
    read("U47.L01.a11", "G51", "*¿Por qué crees que* Hana guarda esta noticia?", NEWS, ["(noviembre|november|ir|go|libro|book|leer|read|gusta|like|interes)"], "Porque le gustan los libros y quiere ir a la próxima feria, en noviembre.", "*La próxima feria será a finales de noviembre.*"),
    own(
      "U47.L01.a12",
      "G60",
      "*Escribe* 3–4 oraciones: ¿qué le recomiendas a Hana para su segundo mes?",
      SECOND_MONTH,
      `^${withSubj(2, `(${INFLUENCE}|${VALUE}|${TRIGGER})`)}${NO_IND_AFTER}${notCopy(SECOND_MONTH)}${PARA}$`,
      "What counts: two recommendations or wishes with the subjunctive (*te recomiendo que…, es mejor que…, ojalá que…*).",
      { long: true },
    ),
    wrapup(
      "U47.L01.a13",
      ["You followed a story, a message, a forum, a chat and the news, all at B1.", "Questions of detail, inference and intention."],
      ["Next: a long email that tells, gives an opinion and asks for advice."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U47.L02

const LUCIA_EMAIL =
  "Querida Hana: ¿Cómo estás? Te escribo para contarte algo que me tiene muy nerviosa. El lunes pasado, mientras estaba en una junta, me llamó la directora. Yo pensaba que era por un error en un informe, pero me ofreció el puesto de coordinadora en Querétaro. Me quedé sin palabras. Mi jefa actual dice que me va a extrañar, y yo también voy a extrañar a mi equipo, sobre todo a Mónica, que me enseñó todo cuando llegué. Nunca he vivido fuera de la Ciudad de México y, la verdad, me da miedo empezar de cero. Creo que es una gran oportunidad, porque ganaría más y aprendería muchísimo. Sin embargo, Andrés trabaja aquí y su familia también vive aquí, y no quiero que se sienta obligado a mudarse. Ayer lo platicamos durante horas y no llegamos a ninguna conclusión. Me encanta que él me apoye, pero sé que para él también sería difícil. Tú has vivido en varios países: ¿cómo lo hiciste al principio? ¿Qué harías tú en mi lugar? Cualquier consejo me ayuda. Espero que estés disfrutando Guadalajara y que ya hayas probado la birria. Un abrazo enorme, Lucía";

const L02: Lesson = {
  id: "U47.L02",
  slug: "u47-l02",
  title: "Un correo largo",
  profile: "RI",
  minutes: "15–18",
  objective: "Write a 200–250-word email that tells what happened, gives an opinion and asks for advice.",
  version: "1",
  after: ["U47.L01"],
  activities: [
    {
      id: "U47.L02.a01",
      kind: "explain",
      step: 5,
      title: "Te escribo para contarte…",
      concepts: [],
      blocks: [
        { kind: "text", text: "**1)** Saludo. **2)** Qué ha pasado: la escena en imperfecto (*estaba en una junta*), las acciones en pretérito (*me llamó*), una experiencia con el perfecto (*nunca he vivido…*). **3)** Tu opinión con razones y un contraste (*creo que… porque…; sin embargo…*). **4)** El problema (*no sé si…*). **5)** Pide consejo (*¿Qué harías tú?*). **6)** Un deseo y la despedida (*espero que…*)." },
        { kind: "text", text: "*Querida Hana: … El lunes pasado, mientras **estaba** en una junta, me **llamó** la directora… Nunca **he vivido** fuera de la Ciudad de México… **Creo que** es una gran oportunidad, **porque** ganaría más… **Sin embargo**, Andrés trabaja aquí… **¿Qué harías tú en mi lugar?** … **Espero que estés** disfrutando Guadalajara…*" },
        { kind: "note", text: "**In English:** the email is your evidence for writing at B1. It's checked by these elements for now; a full rubric is pending." },
      ],
    },
    build(
      "U47.L02.a02",
      "G56",
      "*Ordena* las partes del correo de Lucía.",
      ["Querida Hana: Te escribo para contarte algo.", "El lunes, mientras estaba en una junta, me llamó la directora.", "Creo que es una gran oportunidad, porque ganaría más.", "Sin embargo, Andrés trabaja aquí.", "¿Qué harías tú en mi lugar?", "Espero que estés disfrutando Guadalajara. Un abrazo."],
      "Greeting, what happened, opinion, the problem, the request for advice, a wish.",
    ),
    journal(
      "U47.L02.a03",
      "G56",
      "*Escribe* «Te escribo para contarte…» (200–250 palabras) a un amigo: algo que te pasó, tu opinión, el problema, y pídele consejo.",
      LUCIA_EMAIL,
      `^${words(170)}(?=(.*?${at(IMPF)}){2})(?=(.*?${at(PRET)}){3})(?=.*${PERFECT})(?=.*${at(OPINION)})(?=.*${at(REASON)})(?=.*${at(CONTRAST)})(?=.*${at("(qu[eé] har[ií]as|t[uú] qu[eé] har[ií]as|qu[eé] me (recomiendas|recomendar[ií]as|aconsejas|aconsejar[ií]as)|qu[eé] hago|podr[ií]as)")})${wishes(2)}${NO_IND_AFTER}${NO_IND_EMO}${notCopy(LUCIA_EMAIL)}${PARA}$`,
      "What counts: at least 170 words; two imperfects and three preterites, a present perfect (*he vivido*), an opinion with a reason and a contrast, a request for advice (*¿qué harías tú?*), and two subjunctives (*espero que…, me encanta que…*). (Rubric pending.)",
    ),
    wrapup(
      "U47.L02.a04",
      ["You told, gave your opinion, explained a problem and asked for advice in one long email.", "It's saved in your Journal."],
      ["Next: an unscripted conversation."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U47.L03

const TONO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "En la fonda · Toño", es }] });
const WAITER = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "En la fonda · el mesero", es }] });
const T1 = "¡No manches, cuarenta y cinco grados! ¿Y cómo aguantabas? ¿Te gustó la ciudad?";
const T2 = "Yo creo que sí deberías regresar, porque aquí está tu familia. Pero piensa bien en el trabajo.";
const T3 = "Ay, Toño, siento mucho que operen a tu mamá. Te recomiendo que pidas unos días en el trabajo para estar con ella.";
const T4 = "Disculpe, joven, yo pedí el pozole verde, no el rojo. ¿Me lo podría cambiar, por favor?";
const T5 = "¡Igualmente! Ojalá que la operación de tu mamá salga muy bien. ¡Cuídate mucho!";

const L03: Lesson = {
  id: "U47.L03",
  slug: "u47-l03",
  title: "Conversación sin guion",
  profile: "ES",
  minutes: "15–18",
  objective: "Keep up an open written conversation with complications: react, ask, give your opinion, advise, solve a problem politely.",
  version: "1",
  after: ["U47.L02"],
  activities: [
    {
      id: "U47.L03.a01",
      kind: "explain",
      step: 5,
      title: "La comida con Toño",
      concepts: [],
      blocks: [
        { kind: "text", text: "Toño regresó de Monterrey de visita y comen en una fonda. **Escucha, reacciona, pregunta y resuelve.** No hay respuestas únicas. Con Toño, *tú*; con el mesero, *usted*." },
        { kind: "note", text: "**In English:** each turn has one thing that counts: a fitting reaction, an opinion with a reason, advice with the subjunctive, a polite request with *usted*, a wish. Try it out loud too: speaking is practice for now." },
      ],
    },
    turn("U47.L03.a02", "G61", "Toño te cuenta de Monterrey. *Reacciona* y hazle una pregunta.", T1, `^(?=.*${REACT})(?=.*\\?)${notCopy(T1)}${PARA}$`, "What counts: a reaction (*¡no manches!, ¡qué bueno!…*) and a question.", {
      long: true,
      scene: TONO("¡Qué gusto verte! En Monterrey me fue increíble en el trabajo, pero el calor… ¡En agosto llegamos a cuarenta y cinco grados!"),
    }),
    turn("U47.L03.a03", "G67", "Toño te pide tu opinión. *Dásela* con una razón.", T2, `^(?=.*${at(OPINION)})(?=.*${at(REASON)})${notCopy(T2)}${PARA}$`, "What counts: an opinion (*creo que…, me parece que…*) with a reason (*porque…*).", {
      long: true,
      scene: TONO("Estoy pensando en regresar a la Ciudad de México. ¿Tú qué opinas?"),
    }),
    turn(
      "U47.L03.a04",
      "G60",
      "Toño tiene una mala noticia. *Muestra* empatía y dale un consejo con subjuntivo.",
      T3,
      `^(?=.*(siento mucho|lo siento|qu[eé] (pena|mal)|me preocupa|ojal[aá]|me da (mucha )?tristeza))${withSubj(1, `(${INFLUENCE}|${VALUE})`)}${NO_IND_AFTER}${NO_IND_EMO}${notCopy(T3)}${PARA}$`,
      "What counts: empathy (*siento mucho que…*) and advice with the subjunctive (*te recomiendo que…, es mejor que…*).",
      { long: true, scene: TONO("Lo malo es que a mi mamá la operan el mes que entra, y estoy muy preocupado.") },
    ),
    turn(
      "U47.L03.a05",
      "G56",
      "El mesero se equivocó. *Explícale* con cortesía (*usted*).",
      T4,
      `^(?=.*(disculpe|perdone|oiga|joven|se[ñn]or|una pregunta))(?=.*(ped[ií]|orden[eé]|verde|equivoc|no es (lo|el)))${NO_TU}${notCopy(T4)}${PARA}$`,
      "What counts: a polite opening (*disculpe, joven…*), what you ordered, and *usted* (*¿me lo podría cambiar?*).",
      { long: true, scene: WAITER("Aquí está su pozole rojo, ¡buen provecho!") },
    ),
    turn(
      "U47.L03.a06",
      "G59",
      "Toño se despide. *Despídete* con un buen deseo.",
      T5,
      `^(?=.*(ojal[aá]|espero que|que te (vaya|salga|la pases)|que (todo|la operaci[oó]n) (salga|vaya)|que le vaya|que (se|tu mam[aá] se) (mejore|recupere)))${NO_IND_AFTER}${notCopy(T5)}${PARA}$`,
      "What counts: a wish (*ojalá que…, que te vaya bien…*).",
      { long: true, scene: TONO("Bueno, ya me voy, que mañana trabajo temprano. ¡Qué gusto verte!") },
    ),
    wrapup(
      "U47.L03.a07",
      ["You reacted, gave your opinion, advised, solved a problem politely and said goodbye with a wish.", "Try the same conversation out loud: speaking is practice for now."],
      ["Next: the B1 level check, skill by skill."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U47.L04 — the B1 level check

const ARTICLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Artículo · «Volver al pueblo»", es: "Durante décadas, la historia fue la misma: los jóvenes se iban del campo a la ciudad para estudiar o buscar trabajo, y en los pueblos se quedaban los abuelos. Pero en los últimos años algo empezó a cambiar. En San Miguel de los Pinos, un pueblo de la sierra (el nombre es inventado), hoy viven cuarenta familias más que hace cinco años." },
    { who: "«Volver al pueblo» (sigue)", es: "Muchos de los que regresaron trabajan desde casa. «En la ciudad pagaba la mitad de mi sueldo en renta y pasaba tres horas al día en el tráfico», cuenta Daniela Ortiz, diseñadora de 34 años. «Aquí tengo internet, aire limpio y a mis papás cerca. No lo cambiaría.» Otros volvieron para emprender: Joaquín y su hermana abrieron una cafetería con el café que cultivaba su abuelo, y ahora le compran a doce productores del pueblo." },
    { who: "«Volver al pueblo» (sigue)", es: "No todo es fácil. El internet todavía falla cuando llueve, el centro de salud solo abre tres días a la semana y la secundaria más cercana está a cuarenta minutos. «Me alegra que la gente regrese, pero es necesario que el gobierno invierta en servicios», dice la presidenta municipal. «Si no, en unos años se van a ir otra vez.»" },
    { who: "«Volver al pueblo» (sigue)", es: "Algunos vecinos que nunca se fueron también tienen dudas: las rentas subieron, y hay casas que ahora se rentan solo a turistas. «Está bien que vengan», dice don Efraín, de 70 años, «pero ojalá que no se olviden de que esto es un pueblo, no un hotel.» Los especialistas creen que la tendencia va a seguir mientras exista el trabajo a distancia. La pregunta es si los pueblos podrán crecer sin perder lo que los hace especiales." },
  ],
};
const VERO_EMAIL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Correo · Vero", es: "¡Hola! ¿Cómo estás? Te escribo porque necesito un consejo. Me ofrecieron trabajo en una empresa de Monterrey, con mejor sueldo, pero tendría que dejar a mi familia y a mis amigos. Tú has vivido lejos de tu familia, ¿verdad? ¿Cómo te fue? ¿Qué harías tú? Cuéntame también de ti. Un abrazo, Vero" },
  ],
};
const REPLY_VERO =
  "¡Hola, Vero! Qué gusto recibir tu correo. Sí, hace tres años me mudé a otra ciudad por trabajo. Al principio fue muy difícil: no conocía a nadie, extrañaba la comida de mi mamá y los domingos me sentía muy sola. Pero poco a poco hice amigos en el trabajo y empecé a disfrutar la ciudad. Nunca me he arrepentido. Creo que es una gran oportunidad, porque vas a aprender mucho y Monterrey no está tan lejos. Sin embargo, entiendo que te dé miedo dejar a tu familia. Yo que tú, aceptaría, pero te recomiendo que hables con tu jefe nuevo sobre los días de vacaciones, para que puedas visitar a tu familia seguido. También es importante que busques un departamento cerca del trabajo, porque el tráfico allá es pesado. Yo estoy bien: el mes pasado empecé un curso de cocina y me encanta. Ojalá que tomes la mejor decisión y que me cuentes pronto. Un abrazo fuerte.";
const CHAIN = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const C1 = "Buenas tardes, señor Ramírez. Le hablo del departamento 4: fíjese que el boiler no prende desde ayer. ¿Podría mandar a alguien a revisarlo?";
const C2 = "Entiendo. ¿Habría alguna forma de que viniera otra persona antes? Si no, ¿me podría descontar el gas de este mes?";
const C3 = "Buenas tardes. Tengo tos y me duele la garganta desde hace tres días. ¿Qué me recomienda?";
const C4 = "Yo creo que sí hay que pintar, porque el edificio se ve muy descuidado. Pero quinientos pesos es mucho para algunas familias.";
const C5 = "Propongo que lo paguemos en dos meses, y que cada quien ayude con lo que pueda.";

const L04: Lesson = {
  id: "U47.L04",
  slug: "u47-l04",
  title: "Comprobación de nivel B1",
  profile: "CP",
  minutes: "40–50",
  objective: "Show, skill by skill, what you can do at B1: read, write, and keep up a written conversation.",
  version: "1",
  after: ["U47.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U47.L04.a01",
      kind: "explain",
      step: 1,
      title: "What you can do at B1, skill by skill",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene tres partes que cuentan: **lectura** (un artículo sobre la gente que regresa a los pueblos), **escritura** (contestar el correo de una amiga) e **interacción escrita** (una cadena de situaciones: el casero, la farmacia y una junta de vecinos). Puedes hacerlas en días distintos: tu avance se guarda." },
        { kind: "note", text: "**In English:** each skill gets its own result, «Logrado / Todavía no» at 80 %, never one score. Nothing is locked: B2 is open either way. Listening and speaking join this check once reviewed audio and the voice check are ready. The writing part is checked by elements; its full rubric is pending." },
      ],
    },
    read("U47.L04.a02", "G52", "*Lectura.* Lee el artículo: ¿qué cambió en San Miguel de los Pinos?", ARTICLE, ["(regres|volv|return|came back|familias|families|cuarenta|forty|40|mas gente|more people)"], "Regresó gente: hoy viven cuarenta familias más que hace cinco años.", "*Hoy viven cuarenta familias más que hace cinco años.*"),
    read("U47.L04.a03", "G51", "*Contesta*: ¿por qué regresó Daniela?", ARTICLE, ["(renta|rent|trafico|traffic|internet|aire|air|papas|parents|famil)"], "Porque en la ciudad gastaba mucho en renta y tráfico; aquí tiene internet, aire limpio y a sus papás.", "*Pagaba la mitad de mi sueldo en renta… Aquí tengo… a mis papás cerca.*"),
    read("U47.L04.a04", "G51", "*Contesta*: ¿qué problemas tiene todavía el pueblo?", ARTICLE, ["(internet|salud|health|clinic|escuela|school|secundaria)"], "El internet falla, el centro de salud abre poco y la secundaria está lejos.", "*El internet todavía falla… el centro de salud solo abre tres días…*"),
    read("U47.L04.a05", "G60", "*Contesta*: ¿qué pide la presidenta municipal, y por qué?", ARTICLE, ["(servicio|service|invier|invest|gobierno|government)"], "Que el gobierno invierta en servicios, porque si no, la gente se va a ir otra vez.", "*Es necesario que el gobierno invierta en servicios.*"),
    read("U47.L04.a06", "G59", "*¿Por qué crees que* don Efraín dice «un pueblo, no un hotel»?", ARTICLE, ["(turist|tourist|renta|rent|casas|houses|negocio|business|comunidad|community|vecino|neighbo|cambi|change)"], "Porque hay casas que se rentan solo a turistas y teme que el pueblo pierda su vida de comunidad.", "*Hay casas que ahora se rentan solo a turistas.*"),
    read("U47.L04.a07", "G67", "*¿Cuál es el tono* del artículo: optimista, pesimista o equilibrado? ¿Por qué?", ARTICLE, ["(equilibr|balanc|both|ambos|las dos|dos lados|two sides|neutral|objetiv|ventajas y|pros and cons|bueno y (lo )?malo|good and bad|positive and negative)"], "Equilibrado: cuenta lo bueno del regreso y también los problemas y las dudas.", "*No todo es fácil… La pregunta es si los pueblos podrán crecer…*"),
    own(
      "U47.L04.a08",
      "G56",
      "*Escritura.* Contesta el correo de Vero (180–220 palabras): cuéntale tu experiencia, dale tu opinión y tu consejo, y cuéntale algo de ti.",
      REPLY_VERO,
      `^${words(150)}(?=(.*?${at(IMPF)}){2})(?=(.*?${at(PRET)}){2})(?=.*${at(OPINION)})(?=.*${at(REASON)})(?=.*${at(CONTRAST)})${ADVICE}${wishes(2)}${NO_IND_AFTER}${NO_IND_EMO}${notCopy(REPLY_VERO)}${PARA}$`,
      "What counts: at least 150 words; your experience with two imperfects and two preterites, an opinion with a reason and a contrast, advice (*te recomiendo que…, yo que tú…*), and two subjunctives (*ojalá que…*). (Rubric pending.)",
      { long: true, scene: VERO_EMAIL },
    ),
    turn(
      "U47.L04.a09",
      "G56",
      "*Interacción.* El boiler no funciona. *Llama* al casero (*usted*) y pídele ayuda.",
      C1,
      `^(?=.*(${POLITE}|le pido que|por favor))${NO_TU}${notCopy(C1)}${PARA}$`,
      "What counts: the problem and a polite request with *usted* (*¿podría mandar a alguien?*).",
      { long: true, scene: CHAIN("Llamada · Sr. Ramírez, el casero", "Bueno, ¿sí? Dígame.") },
    ),
    turn(
      "U47.L04.a10",
      "G56",
      "El técnico no puede pronto. *Contesta* con calma y pide otra opción.",
      C2,
      `^(?=.*(entiendo|ya veo|ni modo|est[aá] bien|de acuerdo|ok|bueno))(?=.*${at(POLITE)})${NO_TU}${notCopy(C2)}${PARA}$`,
      "What counts: a calm answer (*entiendo…*) and another polite request with the conditional (*¿habría alguna forma de…?*).",
      { long: true, scene: CHAIN("Llamada · Sr. Ramírez, el casero", "Uy, el técnico no puede ir hasta el lunes, ¿eh?") },
    ),
    turn(
      "U47.L04.a11",
      "G60",
      "Estás enfermo. *Explícale* al farmacéutico qué tienes y desde cuándo.",
      C3,
      `^(?=.*(me duele|me duelen|tengo (tos|fiebre|gripa|dolor|diarrea|n[aá]useas)|me da (fiebre|tos)|me siento mal))(?=.*(desde|hace))${NO_TU}${notCopy(C3)}${PARA}$`,
      "What counts: your symptoms (*tengo tos, me duele…*) and since when (*desde hace…*).",
      { long: true, scene: CHAIN("Farmacia · el farmacéutico", "Buenas tardes, ¿qué se le ofrece?") },
    ),
    turn(
      "U47.L04.a12",
      "G67",
      "En la junta de vecinos te piden tu opinión. *Dala* con una razón.",
      C4,
      `^(?=.*${at(OPINION)})(?=.*${at(REASON)})${notCopy(C4)}${PARA}$`,
      "What counts: an opinion (*yo creo que…*) with a reason (*porque…*).",
      { long: true, scene: CHAIN("Junta de vecinos · doña Lupe", "Propongo que cada familia pague quinientos pesos para pintar el edificio. ¿Usted qué opina?") },
    ),
    turn(
      "U47.L04.a13",
      "G60",
      "Doña Lupe te pregunta qué propones. *Propón* algo con subjuntivo.",
      C5,
      `^${withSubj(1, `(propongo que|sugiero que|${VALUE}|${INFLUENCE}|les pido que)`)}${NO_IND_AFTER}${notCopy(C5)}${PARA}$`,
      "What counts: a proposal with the subjunctive (*propongo que lo paguemos…, es mejor que…*).",
      { long: true, scene: CHAIN("Junta de vecinos · doña Lupe", "Bueno, ¿y usted qué propone?") },
    ),
    wrapup(
      "U47.L04.a14",
      ["B1 level check done: you see a result for reading, writing and written interaction.", "Listening and speaking join once audio and the voice check are ready. Anything to reinforce comes back in your reviews."],
      ["B2 is open whenever you're ready."],
    ),
  ],
};

export const UNIT_47: Unit = {
  id: "U47",
  slug: "u47",
  number: 47,
  level: "b1",
  course: "B1.3",
  title: "Comprobación de nivel B1",
  english: "B1 level check",
  purpose:
    "No new content: a month in Guadalajara in five pieces, a long email that tells, gives an opinion and asks for advice, and an unscripted conversation. Then the B1 level check, skill by skill.",
  note: "Nothing is locked: B2 is open either way. Listening and speaking join the check once reviewed audio and the voice check are ready. The village, the people and the newspaper note are made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
