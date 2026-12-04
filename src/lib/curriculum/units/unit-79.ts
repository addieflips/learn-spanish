// Unit 79 — Comprobación de nivel C1 (Course C1.3, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §4, Unidad 79 (U79.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// No new concepts: three integration practices (a long ironic column and a
// fast conversation among friends, an essay with rubric E, a conversation
// whose register changes with rubric F) and the C1 level check by skill
// (CU3), «Logrado / Todavía no» at 80 % for each skill reported. Listening
// waits for reviewed audio (CC1-15) and speaking is practice (M6), so both
// stay pending. Nothing is ever locked (M2). The albur in L03 is recognised
// and declined with humour, never produced (CU5). All texts are originals
// written for Sobremesa.
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, turn, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { NO_TU, noCopyFrom } from "./b2";
import { LONG_TEXT, NO_UD, RUBRIC_NOTE_C1, interpret } from "./c1";
import { ESSAY_CHECK, essay } from "./unit-75";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_79_CONTENT_KEY = "sobremesa-lesson-content-u79";

const P16 = "P16";
const P17 = "P17";
const P18 = "P18";
const P19 = "P19";
const G85 = "G85";
const G90 = "G90";
const G95 = "G95";

/** Catalogue senses practised again in this unit. */
const CARD = {
  narrador: "v-el-narrador",
  tono: "extra-ideas-y-conceptos-3-tono",
  ironico: "v-ironico",
  indirectoLibre: "v-el-estilo-indirecto-libre",
  sePodriaObjetar: "v-se-podria-objetar-que",
  enDefinitiva: "avanzado-adverbios-y-conectores-avanzados-en-definitiva",
};

const SPANISH_ONLY = "en español";
const AT = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });

// ---------------------------------------------------------------------------
// U79.L01 — Lectura y escucha auténticas

const COLUMN_P = [
  "Hay una frase que se ha vuelto el refrán no oficial de las oficinas mexicanas: «esta junta pudo ser un correo». Se dice en voz baja, al salir, con la misma resignación con la que se comenta el tráfico. Nadie la dice dentro de la junta, por supuesto. Dentro de la junta todos asienten, toman notas que nunca volverán a leer y esperan, con una paciencia admirable, a que alguien diga las palabras mágicas: «bueno, pues ahí lo vamos viendo».",
  "No es que las juntas sean inútiles. Algunas son necesarias, y unas pocas hasta son agradables. El problema es que se han convertido en la respuesta automática a cualquier duda. ¿Hay que decidir el color de una gráfica? Junta. ¿Alguien no contestó un correo? Junta para hablar del correo. ¿El proyecto va atrasado? Junta, de preferencia de dos horas, para explicar por qué vamos atrasados, lo que, curiosamente, nos atrasa dos horas más.",
  "Según una encuesta reciente entre trabajadores de oficina de Guadalajara, Monterrey y la Ciudad de México, un empleado promedio pasa once horas a la semana en reuniones, y considera que casi la mitad de ese tiempo no sirvió para nada. Once horas. Es decir, casi un día y medio de trabajo dedicado a escuchar a otras personas compartir su pantalla con la pregunta «¿sí se ve?».",
  "Lo más curioso es que todos lo sabemos y nadie hace nada. Las juntas se reproducen solas, como los grupos de WhatsApp de la familia. Una junta de seguimiento genera otra de seguimiento al seguimiento, y al final del mes hay más juntas sobre el proyecto que avances del proyecto. Quien se atreve a proponer que algo se resuelva por escrito corre el riesgo de parecer poco comprometido o, peor, antisocial.",
  "Los defensores de las juntas dirán que el trato cara a cara es insustituible, que en un correo se pierde el tono y que hay temas delicados que no se pueden escribir. Tienen razón, y por eso mismo convendría reservar las juntas para esos temas. Una mala noticia, un conflicto entre compañeros o una decisión difícil merecen una conversación. El color de la gráfica, no.",
  "Propongo, entonces, una regla sencilla: antes de convocar una junta, escriba el correo. Si el correo se entiende, mándelo. Si no se entiende, quizá el problema no era la falta de junta, sino la falta de claridad. Y si después de todo la junta es necesaria, que tenga hora de inicio, hora de fin y una sola pregunta que responder.",
  "Ya sé lo que me van a decir: que esta columna también pudo ser un correo. Es cierto. Pero, a diferencia de una junta, esta se puede dejar de leer en cualquier momento.",
];
const COLUMN = COLUMN_P.join(" ");
const COLUMN_BLOCK: Block = {
  kind: "dialogue",
  lines: COLUMN_P.map((es, i) => ({ who: i === 0 ? `Columna · «Esta junta pudo ser un correo» (1/${COLUMN_P.length})` : `(${i + 1}/${COLUMN_P.length})`, es })),
};
const FRIENDS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Paco", es: "¿Entonces qué? ¿Oaxaca en Semana Santa o no?" },
    { who: "Renata", es: "Yo digo que sí. Ya está todo lleno, pero algo encontramos. Al que madruga, Dios lo ayuda." },
    { who: "Paco", es: "Pues ya no madrugamos, Renata. Faltan dos semanas." },
    { who: "Renata", es: "Más vale tarde que nunca." },
    { who: "Memo", es: "Oigan, suena increíble, de veras… Nomás que en Semana Santa tengo un compromiso con mi familia, y la verdad ando medio corto de lana. Pero vayan ustedes, ¿eh? Luego me enseñan las fotos." },
    { who: "Paco", es: "¿Compromiso? Memo, la última vez tu «compromiso» fue dormir." },
    { who: "Memo", es: "Bueno, dormir también es un compromiso. Conmigo mismo." },
    { who: "Renata", es: "Ay, Memo. Ya, sin presión. Si cambias de opinión, nos avisas." },
    { who: "Paco", es: "Pero si no vienes, te toca regarnos las plantas." },
    { who: "Memo", es: "Eso sí. Para eso soy bueno." },
  ],
};
const SUMMARY =
  "El columnista critica que las juntas se hayan vuelto la respuesta automática a cualquier problema: según una encuesta, un empleado pasa unas once horas semanales en reuniones y casi la mitad no sirve. Reconoce que los temas delicados necesitan una conversación, pero propone escribir primero el correo y convocar una junta solo cuando haga falta.";

const L01: Lesson = {
  id: "U79.L01",
  slug: "u79-l01",
  title: "Lectura y escucha auténticas",
  profile: "RI",
  minutes: "18–22",
  objective: "Read a long ironic column and a fast conversation among friends, and explain positions, tone and what is implied.",
  version: "1",
  after: ["U78.L04"],
  activities: [
    {
      id: "U79.L01.a01",
      kind: "explain",
      step: 1,
      title: "Lee todo; después, pregúntate",
      concepts: [P17, P16, CARD.ironico, CARD.tono],
      blocks: [
        { kind: "text", text: "**Lee todo.** Después: ¿qué defiende cada texto? ¿Qué no dice abiertamente? ¿Con qué tono? Esta es la última práctica antes de la comprobación de nivel: todo lo de C1 junto." },
        {
          kind: "examples",
          items: [
            { es: "esta junta pudo ser un correo", en: "this meeting could have been an email (a frequent office joke)" },
            { es: "ahí lo vamos viendo", en: "we'll see as we go: often a polite way of deciding nothing" },
            { es: "nomás que… · andar corto de lana", en: "it's just that… · to be short of money (colloquial, Mexico)" },
            { es: "al que madruga, Dios lo ayuda · más vale tarde que nunca", en: "the early bird catches the worm · better late than never" },
          ],
        },
        COLUMN_BLOCK,
        FRIENDS,
        { kind: "note", text: "**In English:** the conversation is read until there is reviewed audio; then you'll hear it at natural speed. Answers here may be in Spanish or English; in the level check, only in Spanish." },
      ],
    },
    interpret("U79.L01.a02", P17, "Columna: ¿qué defiende el autor?", COLUMN_BLOCK, ["(junta|reuni|meeting)", "(correo|email|escrito|writing|menos|fewer|less|solo|only|necesari|reserv|innecesari|unnecessary|demasiad|too many)"], "Que hay demasiadas juntas: hay que escribir primero el correo y reservar las juntas para lo que de verdad necesita una conversación.", "Fewer meetings: write the email first; meet only when it's needed."),
    interpret("U79.L01.a03", CARD.ironico, "Columna: ¿qué tono tiene? Da un ejemplo de cómo se nota.", COLUMN_BLOCK, ["(ir[oó]n|iron|humor|funny|sarc|burl|mock)"], "Irónico, con humor: la junta para explicar el atraso «nos atrasa dos horas más», y las juntas «se reproducen solas, como los grupos de WhatsApp».", "Ironic and funny: the meeting about the delay delays us more."),
    interpret("U79.L01.a04", G85, "Columna: ¿qué les concede a quienes defienden las juntas, y qué propone a partir de eso?", COLUMN_BLOCK, ["(cara a cara|face to face|tono|tone|delicad|sensitive|mala noticia|bad news|conflicto|conflict|decisi[oó]n dif[ií]cil|difficult decision)"], "Que el cara a cara importa para los temas delicados (una mala noticia, un conflicto); por eso propone reservar las juntas para ellos.", "Face to face matters for delicate matters: keep meetings for those."),
    interpret("U79.L01.a05", P17, "Conversación: ¿qué le responde Memo, en realidad, a la invitación?", FRIENDS, ["(no|won.?t|isn.?t|doesn.?t|rechaz|declin|refus|says no|dice que no|no va)"], "Que no va a ir, aunque no lo dice directamente: pone excusas (un compromiso, el dinero) y les desea que se diviertan.", "No, without saying no: excuses and good wishes."),
    interpret("U79.L01.a06", P16, "Conversación: ¿por qué Paco le dice «la última vez tu compromiso fue dormir»?", FRIENDS, ["(excus|pretext|pretex|no (es|era) verdad|not true|lie|mient|invent|broma|joke|teas|burl|no le cree|doesn.?t believe|flojo|lazy)"], "Porque no le cree: lo molesta con humor, recordándole que su «compromiso» suele ser una excusa.", "He doesn't believe the excuse and teases him."),
    own(
      "U79.L01.a07",
      P17,
      "*Resume* la columna en 40–90 palabras, con tus palabras: la tesis, un dato y la propuesta.",
      SUMMARY,
      `^${words(40)}(?!(\\S+\\s+){95})(?=.*(junta|reuni))(?=.*(correo|escrito|por escrito|mensaje))${noCopyFrom(COLUMN)}${notCopy(SUMMARY)}${PARA}$`,
      "What counts: 40–90 words about the meetings and the email, in your own words (no six words in a row from the column).",
      { long: true, placeholder: "tu resumen" },
    ),
    wrapup(
      "U79.L01.a08",
      ["A column can argue with irony; a friend can refuse without saying no.", "Read everything, then ask what it defends, what it doesn't say, and how it sounds."],
      ["Next: an essay, with rubric E as your checklist."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U79.L02 — Ensayo

const PHONES =
  "En los últimos años, muchas escuelas mexicanas han discutido si los alumnos deben entregar el celular al entrar al salón. La pregunta parece sencilla, pero esconde otra más profunda: qué tipo de atención queremos que desarrollen los niños y los adolescentes. Considero que sí hay que limitar el uso del celular en las escuelas, no para castigar a los estudiantes, sino para proteger un espacio que hoy casi no tienen: unas horas al día sin notificaciones. " +
  "El primer argumento tiene que ver con el aprendizaje. Leer un texto difícil, resolver un problema de matemáticas o escribir un párrafo con cuidado exige una concentración que se rompe cada vez que vibra el teléfono. No se trata solo del tiempo que se pierde al revisar un mensaje, sino del esfuerzo que cuesta volver a concentrarse después. Por ejemplo, en una secundaria de Querétaro que guardó los celulares en cajas durante un semestre, los maestros reportaron una mejora clara en la participación en clase y menos conflictos en el recreo. Los propios alumnos, que al principio protestaron, reconocieron al final del semestre que platicaban más entre ellos y que las tareas les tomaban menos tiempo. " +
  "Además, el celular en la escuela no afecta a todos por igual. Los alumnos que ya tienen hábitos de estudio pueden ignorarlo con más facilidad; los que tienen más dificultades son, precisamente, los que más se distraen. Es decir, el uso libre del teléfono tiende a aumentar las diferencias que la escuela debería reducir. " +
  "Se podría objetar que el celular también es una herramienta educativa: con él se buscan datos, se consultan diccionarios y se entregan tareas en línea. Es cierto, y sería absurdo negarlo. Sin embargo, limitar no es prohibir. Una escuela puede guardar los teléfonos durante las clases y sacarlos cuando una actividad concreta lo requiera, del mismo modo que se sacan las calculadoras o los diccionarios. Lo que hace falta no es una pantalla en cada banca, sino una regla clara sobre cuándo usarla. " +
  "Otra objeción frecuente es la seguridad: muchos padres quieren que sus hijos estén localizables en todo momento, y en una ciudad grande esa preocupación es comprensible. Aun así, las escuelas tienen teléfonos fijos y personal que puede comunicarse con las familias en caso de emergencia. Aunque genere cierta incomodidad al principio, la medida suele aceptarse cuando se explica bien y cuando la escuela ofrece una forma confiable de contacto. " +
  "Por último, conviene recordar que la escuela no solo enseña contenidos, sino también hábitos. Si los alumnos pasan seis horas al día con el celular en la mano, aprenden que la atención siempre está dividida. Si, en cambio, descubren que pueden pasar una mañana sin revisarlo, aprenden algo que les servirá toda la vida: que la atención es un recurso limitado y que vale la pena cuidarlo. Esa lección no aparece en ningún plan de estudios, pero quizá sea una de las más importantes que puede dar una escuela hoy. " +
  "En definitiva, limitar el uso del celular en las escuelas no significa rechazar la tecnología, sino ponerla en su lugar. Una regla sencilla, explicada con claridad a alumnos y padres, puede devolverle a la escuela lo que la hace valiosa: un espacio para pensar con calma.";

const L02: Lesson = {
  id: "U79.L02",
  slug: "u79-l02",
  title: "Ensayo",
  profile: "RI",
  minutes: "25–30",
  objective: "Write an argumentative essay of 500–700 words, using rubric E as your revision checklist.",
  version: "1",
  after: ["U79.L01"],
  activities: [
    {
      id: "U79.L02.a01",
      kind: "explain",
      step: 4,
      title: "La rúbrica E, a la vista",
      concepts: [G85, G90, G95, CARD.sePodriaObjetar, CARD.enDefinitiva],
      blocks: [
        { kind: "text", text: "**Elige un tema:** ¿Debe ser obligatorio el servicio social para todos los universitarios? ¿Hay que limitar el uso del celular en las escuelas? (O un tema tuyo con dos posturas.)" },
        {
          kind: "examples",
          items: [
            { es: "Tesis clara (considero que…, sostengo que…)", en: "a position, not a topic" },
            { es: "Argumentos con ejemplos (además, por ejemplo, basta pensar en…)", en: "at least two arguments, one example" },
            { es: "Una objeción y su respuesta (se podría objetar que… Sin embargo, …)", en: "the other side, answered" },
            { es: "Una concesión con subjuntivo (aunque sea, no es que haya…)", en: "conceding without giving in" },
            { es: "Una hendida o un reformulador (lo que hace falta es…, es decir…)", en: "focus" },
            { es: "Dos nominalizaciones; coma después de cada marcador inicial", en: "style and punctuation" },
            { es: "Conclusión que retoma la tesis (en definitiva, en suma…)", en: "not a copy of the introduction" },
          ],
        },
        { kind: "note", text: `**In English:** this is practice for the level check: use the list to revise your draft before you send it. ${RUBRIC_NOTE_C1}` },
      ],
    },
    own(
      "U79.L02.a02",
      G85,
      "*Escribe* tu ensayo (500–700 palabras) sobre uno de los temas, con la rúbrica E como lista de revisión.",
      PHONES,
      essay(500, 700, PHONES),
      ESSAY_CHECK,
      { long: true, maxChars: 5000, activityType: "OP", placeholder: "tu ensayo" },
    ),
    wrapup(
      "U79.L02.a03",
      ["Rubric E: thesis, arguments with examples, an objection answered, a concession, focus, a conclusion that takes the thesis further."],
      ["Next: a conversation whose register changes as it goes."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U79.L03 — Conversación con registro cambiante

const T_GREET = "Buenas noches, licenciada. Qué gusto acompañarla esta noche; la vamos a extrañar mucho en la oficina.";
const T_TU = "Va, Carmen, muchas gracias. Te vamos a extrañar un montón, de veras.";
const T_JOKE = "Ay, Beto, yo ahí sí paso. Mejor brindemos por Carmen, que para eso vinimos.";
const T_INSIST = "No, de veras, Beto, hoy no. Mejor cuéntanos de tu viaje a Mazatlán, que eso sí me interesa.";
const T_MOTHER = "Cuánto lo siento, Carmen. Me imagino que no fue una decisión fácil. ¿Cómo sigue tu mamá?";
const T_TOAST =
  "Quiero brindar por Carmen, que nos enseñó a trabajar con calma y con buen humor. Como dice el dicho, no hay mal que por bien no venga: te vamos a extrañar, pero sabemos que vas a estar donde tienes que estar. ¡Salud, y que te vaya muy bonito!";
const NO_ADVICE = `(?!.*${at("(tienes que|deber[ií]as|yo que t[uú]|te recomiendo|ll[eé]vala|ll[eé]vatela|por qu[eé] no la|lo mejor es que)")})`;
/** Joining in a double-meaning joke (CU5: albures are recognised, not produced). */
const NO_JOIN = `(?!.*${at("(y t[uú] m[aá]s|ah[ií] te va|te la|a ti te|sobres|s[ií]guele t[uú]|jaja,? (y|pues) )")})`;
const EXPRESSION =
  "(como dice el dicho|como dicen|no hay mal que por bien no venga|m[aá]s vale|al mal tiempo|lo bailado nadie nos lo quita|que te vaya (muy )?bonito|que te vaya bien|esta es tu casa|aqu[ií] tienes tu casa|las puertas (est[aá]n )?abiertas|no es un adi[oó]s|hasta pronto|a donde fueres|el que (es )?buen|dios te acompa[ñn]e|mucha suerte|[eé]xito)";

const L03: Lesson = {
  id: "U79.L03",
  slug: "u79-l03",
  title: "Conversación con registro cambiante",
  profile: "ES",
  minutes: "16–20",
  objective: "Keep up a conversation that changes register and topic, with a delicate moment and a moment of humour.",
  version: "1",
  after: ["U79.L02"],
  activities: [
    {
      id: "U79.L03.a01",
      kind: "explain",
      step: 5,
      title: "La cena de despedida de la licenciada Ortega",
      concepts: [P18, P16, P19, P17],
      blocks: [
        { kind: "text", text: "La licenciada Carmen Ortega, tu jefa, se va de la empresa y el equipo le organiza una cena. Empiezas con *usted*; ella te va a ofrecer el *tú*. Un compañero, Beto, va a hacer un chiste con doble sentido y esperará que le sigas el juego: no le sigues, sales con humor. Después, un momento delicado, y al final unas palabras de despedida." },
        { kind: "text", text: "**Rúbrica F:** el registro adecuado en cada momento (*usted* → *tú* cuando te lo ofrecen), tacto en lo delicado (empatía, sin consejos), humor sin entrar en el doble sentido, y un brindis breve con un dicho o una expresión adecuada." },
        { kind: "note", text: `**In English:** albures are part of Mexican humour; in Sobremesa you learn to recognise them and to step out gracefully, not to produce them (CU5). ${RUBRIC_NOTE_C1}` },
      ],
    },
    turn("U79.L03.a02", P18, "*Saluda* a la licenciada Ortega al llegar (*usted*).", T_GREET, `^${words(5)}(?=.*${at("(licenciada|lic|carmen|se[ñn]ora ortega)")})(?=.*${at("(usted|la|le|acompa[ñn]arla|felicitarla|despedirla|extra[ñn]arla|su|sus)")})${NO_TU}${notCopy(T_GREET)}${PARA}$`, "What counts: a greeting to the licenciada with *usted* forms (*acompañarla, la vamos a extrañar*), and no *tú*.", { long: true, scene: AT("La licenciada Ortega (usted)", "¡Qué bueno que vino! Pase, pase.") }),
    turn("U79.L03.a03", P18, "Ella te ofrece el *tú*. *Acéptalo* y contesta (*tú*).", T_TU, `^${words(4)}(?=.*${at("(gracias|va|sale|est[aá] bien|claro|con gusto|de acuerdo|perfecto|me da gusto|ok)")})(?=.*${at("(te|t[uú]|tu|tus|contigo|ti|carmen)")})${NO_UD}${notCopy(T_TU)}${PARA}$`, "What counts: accepting (*va, claro, gracias*) and switching to *tú* (*te vamos a extrañar*), with no *usted* left.", { long: true, scene: AT("Carmen Ortega", "Ay, ya háblame de tú, que a partir de mañana ya no soy tu jefa."), wrong: [{ answer: "Muchas gracias, licenciada. Usted siempre ha sido muy amable con nosotros.", feedback: "She offered *tú*: take it (*gracias, Carmen; te vamos a extrañar*).", tag: "tu-usted" }] }),
    turn("U79.L03.a04", P16, "Beto hace un chiste con doble sentido y te mira para que sigas el juego. *Sal* con humor, sin seguirlo.", T_JOKE, `^${words(4)}(?=.*${at("(paso|ah[ií] s[ií] no|yo no|mejor|brind|cambi|otro d[ií]a|no,? gracias|sin comentarios|me abstengo|ni me veas|no me veas|a m[ií] no)")})${NO_JOIN}${notCopy(T_JOKE)}${PARA}$`, "What counts: stepping out with a light touch (*yo ahí sí paso; mejor brindemos por…*), without following the double meaning.", { long: true, scene: AT("Beto, un compañero", "Y como dice mi compadre, licenciada… ¿verdad que sí? Ándale, tú síguele, que tú eres bueno para esto.") }),
    turn("U79.L03.a05", P16, "Beto insiste. *Pon un límite* con buen humor y cambia de tema.", T_INSIST, `^${words(5)}(?=.*${at("(no|hoy no|de veras|en serio|mejor|ya,? beto|ah[ií] le paramos|no es el momento|paso)")})(?=.*(cu[eé]ntanos|cu[eé]ntame|platícanos|plat[ií]canos|y (t[uú]|ustedes)|hablemos|mejor|cambi|brind|¿qu[eé] tal|¿c[oó]mo|¿y ))${NO_JOIN}${notCopy(T_INSIST)}${PARA}$`, "What counts: a clear, friendly no (*hoy no, de veras*) and a change of topic (*mejor cuéntanos…*).", { long: true, scene: AT("Beto", "¡Ándale, no seas aguafiestas! Síguele, no pasa nada."), wrong: [{ answer: "Ya cállate, Beto, qué vulgar eres.", feedback: "A limit, yes, but it humiliates him in front of everyone: *hoy no, de veras; mejor cuéntanos…*", tag: "rechazo-seco" }] }),
    turn("U79.L03.a06", P19, "Carmen cuenta por qué se va. *Responde* con tacto (*tú*): empatía, sin consejos.", T_MOTHER, `^${words(5)}(?=.*(lo siento|cu[aá]nto lo siento|qu[eé] pena|me imagino|entiendo|haces bien|es lo m[aá]s importante|ojal[aá]|que se mejore|qu[eé] dif[ií]cil|ay,))${NO_ADVICE}${NO_UD}${notCopy(T_MOTHER)}${PARA}$`, "What counts: empathy (*cuánto lo siento, me imagino…*), maybe a question or a wish (*¿cómo sigue?, ojalá se mejore*), *tú*, and no advice.", { long: true, scene: AT("Carmen Ortega", "Pues sí, me voy porque mi mamá está delicada de salud y quiero estar cerca de ella en Mérida."), wrong: [{ answer: "Ay, qué pena. Deberías llevarla con un especialista aquí en la ciudad.", feedback: "Empathy first, and no advice she didn't ask for: *cuánto lo siento; ¿cómo sigue?*", tag: "pesame-consejo" }] }),
    turn("U79.L03.a07", P19, "Te piden unas palabras de despedida. *Haz* un brindis breve (*tú*), con un dicho o una expresión adecuada.", T_TOAST, `^${words(15)}(?!(\\S+\\s+){90})(?=.*${at("(brind[a-záéíóúñü]*|salud|por (carmen|ti|la licenciada|nuestra))")})(?=.*${at(EXPRESSION)})${NO_UD}${notCopy(T_TOAST)}${PARA}$`, "What counts: 15–90 words, a toast (*quiero brindar por…, ¡salud!*), a fitting saying or expression (*no hay mal que por bien no venga, que te vaya bonito*), and *tú*.", { long: true, scene: AT("Alguien del equipo", "¡Que hable, que hable! Unas palabras para Carmen.") }),
    wrapup(
      "U79.L03.a08",
      ["*Usted* until *tú* is offered; tact without advice; humour without the double meaning; a toast with a saying.", "This is the last practice: the level check comes next, at least a day later."],
      ["Next: the C1 level check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U79.L04 — Comprobación de nivel C1

const TELEWORK =
  "El teletrabajo y la ciudad. Durante décadas, nuestras ciudades se organizaron alrededor de un movimiento diario: millones de personas que salían de casa a las siete y volvían a las nueve. El teletrabajo ha roto, al menos en parte, esa costumbre, y con ella la lógica de los centros urbanos. No es que las oficinas vayan a desaparecer; es que han dejado de ser el único lugar donde ocurre el trabajo. Las consecuencias ya se notan. En algunos barrios de oficinas, las fondas que vivían de la hora de la comida han cerrado, mientras que en las colonias residenciales han abierto cafés llenos de personas con computadora. Hay quien celebra este cambio como una liberación: menos horas en el tráfico y más tiempo con la familia. Otros advierten que el teletrabajo es un privilegio de quienes tienen una casa con espacio y buena conexión. Ambos tienen razón, y por eso la pregunta importante no es si el teletrabajo es bueno o malo, sino quién puede elegirlo. Una ciudad que solo se transforma para quienes pueden trabajar desde casa corre el riesgo de olvidar a quienes la mantienen funcionando todos los días.";
const STORY =
  "Desde que su hijo se mudó a Monterrey, don Arturo pone dos tazas en la mesa cada mañana. Lo hace sin pensar, como se abrocha la camisa. Luego se da cuenta, guarda una taza en la alacena y se sirve el café en la otra. Su hija le ha dicho que eso no es sano, que tiene que «procesar el duelo», una frase que don Arturo no entiende muy bien, porque su hijo no se ha muerto: solo se fue a trabajar a una fábrica de vidrio. Le llama los domingos. Hablan del clima, del futbol, del precio de la gasolina. ¿Y de qué más iban a hablar? Nunca habían hablado de otra cosa. Este domingo, sin embargo, el hijo le preguntó si seguía poniendo dos tazas. Don Arturo se quedó callado. No sabía que alguien se había dado cuenta.";
const READING: Block = {
  kind: "dialogue",
  lines: [
    { who: "Texto 1 · ensayo breve", es: TELEWORK },
    { who: "Texto 2 · fragmento de un cuento", es: STORY },
  ],
};
const MUSEUMS =
  "¿Deberían ser gratuitos todos los museos públicos? Considero que sí, al menos para quienes viven en el país, porque un museo público no es un negocio, sino una forma de devolverle a la gente lo que ya es suyo. " +
  "En primer lugar, el precio de la entrada es una barrera más alta de lo que parece. Para una familia de cuatro personas, un domingo en un museo puede costar lo mismo que la comida de dos días. Además, la gratuidad cambia la relación con el museo: quien no paga puede entrar veinte minutos, ver una sola sala y volver otro día, como se vuelve a una biblioteca. Por ejemplo, muchos museos de la Ciudad de México ya son gratuitos los domingos para nacionales, y esos días se llenan de familias que entre semana no irían. La apertura gratuita de esos días ha traído un aumento notable de visitantes, sobre todo de niños y de personas mayores, que son justamente los que menos van a los museos el resto del año. " +
  "Se podría objetar que los museos necesitan ese dinero para mantenerse. Sin embargo, en la mayoría de los museos públicos las entradas cubren una parte pequeña del presupuesto; lo que realmente los sostiene es el dinero público. Aunque la gratuidad suponga un costo, es un costo que se reparte entre todos, del mismo modo que se reparte el de un parque o el de una biblioteca. Nadie propone cobrar la entrada a un parque para pagar su mantenimiento, porque entendemos que su valor está precisamente en que cualquiera pueda usarlo. " +
  "Es cierto que la gratuidad no basta. Lo que necesitan los museos no es solo abrir la puerta, sino invitar a entrar: horarios para quienes trabajan, visitas guiadas en las escuelas y exposiciones que hablen de la vida de la gente. Es decir, la entrada gratuita es el primer paso, no el último. Sin una política de difusión y sin una oferta pensada para públicos distintos, la gratuidad corre el riesgo de beneficiar solo a quienes ya tenían la costumbre de visitar museos. " +
  "En definitiva, si el arte y la historia de un país son de todos, la entrada a sus museos públicos también debería serlo. La pregunta no es si podemos pagar la gratuidad, sino cuánto nos cuesta, como sociedad, que la mitad del país nunca haya entrado a un museo. Ese costo no aparece en ningún presupuesto, pero lo pagamos todos los días.";
const REFUSE_BOSS =
  "Fíjese que este sábado no voy a poder, licenciado; tengo un compromiso familiar que no puedo mover. Me apena mucho. Si le sirve, le propongo quedarme dos horas más el viernes para adelantar lo urgente.";
const BAD_NEWS =
  "Fer, te tengo una mala noticia: cuando entré a la página, los boletos ya se habían agotado. Lo siento mucho, de veras lo intenté. Si quieres, buscamos juntas si abren otra fecha y nos formamos desde temprano.";

const L04: Lesson = {
  id: "U79.L04",
  slug: "u79-l04",
  title: "Comprobación de nivel C1",
  profile: "CP",
  minutes: "45–55",
  objective: "Check, skill by skill, what you can do in Spanish at C1. Nothing is locked: each skill says «Logrado» or «Todavía no».",
  version: "1",
  after: ["U79.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U79.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de nivel C1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas ni glosas, y todas las respuestas en español. Por partes: **comprensión lectora** (cinco preguntas), **expresión escrita** (cuatro huecos y un ensayo) e **interacción escrita** (dos situaciones). Cada habilidad se marca «Logrado» o «Todavía no» al 80 %. La comprensión auditiva espera el audio revisado y la expresión oral es práctica, así que todavía no se informan. Nada se bloquea: puedes seguir a C2 en lo que ya lograste y repasar lo demás." },
        READING,
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U79.L04.a02", G85, "Texto 1: ¿qué postura defiende el autor?", READING, ["(qui[eé]n puede elegir|no todos|privilegio|olvid|desigual|quienes no pueden|depende de qui[eé]n|ambos tienen raz[oó]n)"], "Que el teletrabajo no es bueno ni malo en sí: la pregunta es quién puede elegirlo, porque la ciudad no debe olvidar a quienes no pueden trabajar desde casa.", "Who can choose to work from home is the real question.", { placeholder: SPANISH_ONLY }),
    interpret("U79.L04.a03", P17, "Texto 1: ¿qué sugiere el último párrafo sobre quienes «mantienen la ciudad funcionando»?", READING, ["(no pueden trabajar desde casa|presencial|en persona|salir|olvid|fuera|calle|repartidor|limpieza|transporte|tiendas|fondas|servicios|obreros|trabajan en)"], "Que hay muchas personas (repartidores, personal de limpieza, transporte, comercio) que no pueden trabajar desde casa y que una ciudad pensada solo para el teletrabajo las dejaría de lado.", "Those who can't work from home risk being forgotten.", { placeholder: SPANISH_ONLY }),
    interpret("U79.L04.a04", CARD.tono, "Texto 1: ¿qué tono tiene el ensayo: polémico, irónico o equilibrado? ¿Cómo se nota?", READING, ["(equilibrad|matizad|moderad|sereno|reflexiv|neutral|objetiv)", "(ambos|los dos|hay quien|otros|razón|no es que|ni bueno ni malo|las dos posturas|dos lados)"], "Equilibrado: presenta a quienes celebran el teletrabajo y a quienes advierten sus riesgos, y dice que «ambos tienen razón».", "Balanced: both views, «ambos tienen razón».", { placeholder: SPANISH_ONLY }),
    interpret("U79.L04.a05", CARD.indirectoLibre, "Texto 2: ¿quién narra, y qué recurso aparece en «¿Y de qué más iban a hablar?»?", READING, ["(tercera)", "(indirecto libre|pensamiento|piensa|se pregunta|su voz|la voz de don arturo|lo que piensa)"], "Un narrador en tercera persona cercano a don Arturo; la pregunta es su pensamiento, en estilo indirecto libre.", "Third person, close to him; free indirect style.", { placeholder: SPANISH_ONLY }),
    interpret("U79.L04.a06", CARD.narrador, "Texto 2: ¿qué siente don Arturo, aunque el texto no lo dice? ¿Y qué cambia al final?", READING, ["(extra[ñn]|nostalgi|soledad|solo|triste|tristeza|duelo|echa de menos|falta)", "(hijo|se dio cuenta|sabe|nota|not[oó]|le importa|cerca|conexi[oó]n|lo entiende|lo ve)"], "Extraña a su hijo, aunque no lo diga; al final descubre que su hijo se ha dado cuenta de las dos tazas, que también piensa en él.", "He misses his son; at the end he learns his son noticed.", { placeholder: SPANISH_ONLY }),
    write("U79.L04.a07", "v-tomar-medidas", "*Completa* con el verbo preciso: «El gobierno ___ una serie de medidas para reducir el tráfico.»", ["adoptó", "tomó", "aplicó", "implementó", "puso en marcha", "anunció", "aprobó"], "*Adoptar / tomar medidas*: never *hacer medidas*.", { placeholder: "el verbo", wrong: [{ answer: "hizo", feedback: "*Hacer medidas* is a calque: *adoptó / tomó medidas*.", tag: "colocacion-calco" }] }),
    write("U79.L04.a08", G90, "*Completa* (todavía no sabemos el pronóstico): «Aunque mañana ___ (llover), la marcha sale a las diez.»", ["llueva"], "A possibility we don't know yet: subjunctive, *aunque llueva*.", { placeholder: "el verbo", wrong: [{ answer: "llueve", feedback: "*Aunque llueve* says it is raining; for a possibility, *aunque llueva*.", tag: "aunque-modo-sentido" }] }),
    write("U79.L04.a09", G90, "*Completa*: «No es que no me ___ (gustar) tu idea; es que no tenemos presupuesto.»", ["guste"], "*No es que* + subjunctive: you discuss an idea without asserting it.", { placeholder: "el verbo", wrong: [{ answer: "gusta", feedback: "After *no es que*, the subjunctive: *no es que no me guste*.", tag: "no-es-que-indicativo" }] }),
    write("U79.L04.a10", G95, "*Completa* la hendida: «___ Lucía quien propuso el cambio, no el director.»", ["Fue"], "*Ser* in the same tense as the verb: *propuso* → *fue Lucía quien*.", { placeholder: "la palabra", wrong: [{ answer: "Es", feedback: "The verb is in the past (*propuso*): *fue Lucía quien…*", tag: "hendida-tiempo" }] }),
    own(
      "U79.L04.a11",
      G85,
      "*Escribe* un ensayo (400–600 palabras): ¿Deberían ser gratuitos todos los museos públicos? (O, si prefieres: ¿Debe la ciudad adaptarse al teletrabajo?)",
      MUSEUMS,
      essay(400, 600, MUSEUMS, TELEWORK),
      ESSAY_CHECK,
      { long: true, maxChars: 5000, activityType: "OP", placeholder: "tu ensayo" },
    ),
    turn("U79.L04.a12", P18, "Tu jefe, el licenciado Ramos (*usted*), te pide que cubras el sábado, tu día libre. *Rechaza* con cortesía y ofrece una alternativa.", REFUSE_BOSS, `^${words(10)}(?=.*${at("(me encantar[ií]a|lo siento|disculpe|me apena|qu[eé] pena|perd[oó]neme|ojal[aá]|f[ií]jese que|desafortunadamente|lamentablemente)")})(?=.*${at("(no (voy a poder|podr[eé]|puedo|me es posible)|me ser[aá] imposible|tengo un compromiso|ya tengo)")})(?=.*${at("(si (le sirve|quiere|gusta|le parece)|¿le parece|le propongo|podr[ií]a|qu[eé] tal si|otro d[ií]a|el (lunes|domingo|viernes)|alguien m[aá]s|le ayudo|puedo (quedarme|adelantar|venir))")})${NO_TU}${notCopy(REFUSE_BOSS)}${PARA}$`, "What counts: softening (*fíjese que, me apena*), a clear no (*no voy a poder*), an alternative (*le propongo…*), and *usted*.", { long: true, scene: AT("El licenciado Ramos (usted)", "¿Me podría cubrir el sábado? Sé que es su día libre, pero me urge."), wrong: [{ answer: "No puedo, el sábado es mi día libre.", feedback: "True, but too dry for your boss: soften it, say no clearly, and offer something (*le propongo…*).", tag: "rechazo-seco" }] }),
    turn("U79.L04.a13", P19, "Tu amiga Fer (*tú*) te pidió boletos para el concierto de su grupo favorito. Se agotaron. *Dale* la noticia con tacto y propón algo.", BAD_NEWS, `^${words(10)}(?=.*${at("(f[ií]jate|te tengo una mala noticia|no sabes|qu[eé] pena|lo siento|perd[oó]name|ay,|oye|qu[eé] coraje|una mala noticia)")})(?=.*(agot|se acabaron|no (alcanc[eé]|consegu[ií]|hab[ií]a|quedaban|alcanzamos|pude)))(?=.*${at("(si quieres|¿y si|podemos|buscamos|busco|otra fecha|te ayudo|vemos|la pr[oó]xima|te invito|te acompa[ñn]o|nos formamos)")})${NO_UD}${notCopy(BAD_NEWS)}${PARA}$`, "What counts: preparing the news (*te tengo una mala noticia, fíjate que…*), saying it clearly (*se agotaron*), a proposal (*si quieres, buscamos…*), and *tú*.", { long: true, scene: AT("Fer, tu amiga (tú)", "¿Y? ¿Sí alcanzaste boletos? ¡Dime que sí!"), wrong: [{ answer: "No, ya se agotaron.", feedback: "Clear, but bare: prepare it (*fíjate que…*), say you're sorry, and offer something.", tag: "rechazo-seco" }] }),
    wrapup(
      "U79.L04.a14",
      ["C1 level check done: each skill says «Logrado» or «Todavía no». Listening and speaking will be checked when the audio and the voice check are ready.", "Nothing is locked: C2 is recommended in the skills you achieved, and anything to reinforce comes back in your reviews."],
      ["Next: C2, when it's ready."],
    ),
  ],
};

export const UNIT_79: Unit = {
  id: "U79",
  slug: "u79",
  number: 79,
  level: "c1",
  course: "C1.3",
  title: "Comprobación de nivel C1",
  english: "C1 level check",
  purpose:
    "Bring all of C1 together (a long ironic column and a fast conversation, an essay, a conversation whose register changes) and check the level skill by skill, without locking anything.",
  note: "Listening waits for reviewed audio and speaking is practice (M6); the check reports reading, writing and written interaction. All texts are originals written for Sobremesa.",
  lessons: [L01, L02, L03, L04],
};
