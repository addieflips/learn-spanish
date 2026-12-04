// Unit 71 — Humor y doble sentido (Course C1.2, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §3, Unidad 71 (U71.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// P16 (humour and double meanings) and P20 (swearing and taboo, awareness).
// CU5 and CC1-10: the albur is described respectfully as a cultural practice,
// for recognition only. No albur is written anywhere, nothing explicit, no
// swear word is taught, and no activity asks the learner to produce one:
// the written answers are checked to be free of them. The jokes are white
// jokes commonly told in Mexico; the series, the posts and the people are
// invented. Needs review by a specialist in Mexican humour before release [V].
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup } from "./a1";
import { PARA, at } from "./a2";
import { RUBRIC_NOTE_C1, interpret } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_71_CONTENT_KEY = "sobremesa-lesson-content-u71";

const P16 = "P16";
const P20 = "P20";

/** Catalogue senses practised in this unit. */
const CARD = {
  chiste: "medio-personalidad-y-relaciones-chiste",
  broma: "medio-personalidad-y-relaciones-broma",
  gracioso: "extra-adjetivos-1-gracioso",
  juegoDePalabras: "v-juego-de-palabras",
  dobleSentido: "v-doble-sentido",
  contarUnChiste: "v-contar-un-chiste",
  queMalo: "v-que-malo",
  alPie: "avanzado-modismos-al-pie-de-la-letra",
  esquina: "basico-lugares-esquina",
  albur: "v-albur",
  alburear: "v-alburear",
  groseria: "v-groseria",
  blanquillos: "local-ojo-espana-y-doble-sentido-blanquillos",
  noManches: "mexico-no-manches",
  hijole: "mexico-hijole",
  chin: "v-chin",
  noMeMeto: "v-yo-ahi-no-me-meto",
  serie: "avanzado-arte-y-entretenimiento-serie",
  meme: "v-meme",
  publicacion: "avanzado-medios-y-noticias-publicacion",
  basura: "local-en-la-calle-el-camion-de-la-basura",
  yaMerito: "v-ya-merito",
};

// ---------------------------------------------------------------------------
// Clean answers (CU5): nothing rude, nothing with a common double meaning.

/** Swear words and slurs, only to keep them out of answers (never shown). */
const NO_RUDE = `(?!.*${at("(pendej[oa]s?|ching[a-z]*|cabr[oó]n(es|a|as)?|verga|put[oa]s?|culo|mierda|joder|jodid[oa]s?|mam[oó]n|mamada|pinche|carajo|cul[eé]ro|fuck|shit|damn)")})`;
/** Words that often trigger a double meaning in Mexico; kept out of the learner's own jokes and exits. */
const NO_DOUBLE = `(?!.*${at("(huevos?|chiles?|p[aá]jaros?|leche|albur(es)?|alburear)")})`;
const CLEAN = `${NO_RUDE}${NO_DOUBLE}`;

// ---------------------------------------------------------------------------
// U71.L01 — Juegos de palabras

const JOKES = (lines: string[]): Block => ({ kind: "dialogue", lines: lines.map((es) => ({ who: "Chiste", es })) });
const OWN_JOKE_MODEL =
  "En inglés hay un chiste: I used to be a banker, but I lost interest. Es gracioso porque interest significa interés en el banco y también ganas de hacer algo. En español no funciona, porque perder el interés no tiene nada que ver con el dinero.";

const L01: Lesson = {
  id: "U71.L01",
  slug: "u71-l01",
  title: "Juegos de palabras",
  profile: "CO",
  minutes: "12–14",
  objective: "Understand puns built on a word with two meanings, a similar sound, or a set phrase taken literally.",
  version: "1",
  after: ["U70.L07"],
  activities: [
    {
      id: "U71.L01.a01",
      kind: "explain",
      step: 2,
      title: "Busca la palabra que trabaja doble",
      concepts: [P16, CARD.chiste, CARD.juegoDePalabras, CARD.dobleSentido, CARD.alPie, CARD.contarUnChiste, CARD.queMalo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "—¿Qué le dijo una pared a otra? —Nos vemos en la esquina.", en: "a word with two meanings: walls meet at the corner; friends meet at the corner" },
            { es: "—¿Cuál es el café más peligroso? —El ex-preso.", en: "a similar sound: espresso / ex-preso (ex-convict)" },
            { es: "—Estoy hecho polvo. —Pues bárrete.", en: "a set phrase taken literally: «I'm worn out» / «I'm dust», so sweep yourself up" },
          ],
        },
        { kind: "text", text: "Para entender el chiste, **busca la palabra que funciona de dos maneras**. A un chiste malo se le contesta, riendo: ***¡Ay, qué malo!***" },
        { kind: "note", text: "**In English:** these are *chistes blancos*, clean jokes that children, offices and family meals share. Explaining a joke is a C1 skill: say which word does double duty." },
      ],
    },
    pick("U71.L01.a02", P16, "«—¿Qué le dijo una pared a otra? —Nos vemos en la esquina.» ¿Cómo funciona?", ["Una palabra con dos sentidos", "Un sonido parecido", "Una frase hecha tomada al pie de la letra"], 0, "*Nos vemos en la esquina*: where walls meet, and where friends meet."),
    pick("U71.L01.a03", P16, "«—¿Cuál es el café más peligroso? —El ex-preso.» ¿Cómo funciona?", ["Un sonido parecido", "Una palabra con dos sentidos", "Una frase hecha tomada al pie de la letra"], 0, "*Espresso* sounds like *ex-preso*, a former prisoner."),
    pick("U71.L01.a04", P16, "«—Estoy hecho polvo. —Pues bárrete.» ¿Cómo funciona?", ["Una frase hecha tomada al pie de la letra", "Un sonido parecido", "Una palabra con dos sentidos"], 0, "*Estar hecho polvo* (worn out) taken literally: dust, so sweep up."),
    interpret("U71.L01.a05", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Por qué está triste el libro de matemáticas? —Porque tiene muchos problemas."]), ["(problema|problem)", "(ejercicio|exercise|dificultad|preocupa|worr|trouble|dos (sentidos|significados)|two meanings|double|tambi[eé]n|both)"], "*Problemas* son los ejercicios de matemáticas y también las preocupaciones.", "*Problemas*: maths exercises, and troubles."),
    interpret("U71.L01.a06", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Qué hace una abeja en el gimnasio? —¡Zumba!"]), ["(zumba|zumbar|buzz)", "(clase|class|baile|danc|ejercicio|exercise|gimnasio|gym|ruido|sound|sonido|dos (sentidos|significados)|two meanings|tambi[eé]n|both)"], "*Zumbar* es el ruido de la abeja, y *zumba* es una clase de baile en el gimnasio.", "*Zumba*: the bee's buzz, and the dance class."),
    interpret("U71.L01.a07", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Qué le dijo el cero al ocho? —¡Qué bonito cinturón!"]), ["(cinturón|belt|l[ií]nea|line|raya|en medio|middle|cintura|waist|parece|looks like|forma|shape)"], "El ocho parece un cero con una línea en medio, como un cinturón.", "An 8 looks like a 0 wearing a belt."),
    interpret("U71.L01.a08", P16, "*Explica* por qué es gracioso.", JOKES(["—Mamá, mamá, en la escuela me dicen distraído. —Niño, tú vives en la casa de enfrente."]), ["(distra[ií]d|absent|despistad|no se da cuenta|doesn.t (notice|realise|realize)|equivoc|wrong (house|home)|otra casa|another (house|home)|no es su (casa|mam[aá])|not his (house|home|mom|mother))"], "Es tan distraído que entró a la casa equivocada y le habla a una señora que no es su mamá: eso prueba que sí es distraído.", "He's so absent-minded he's in the wrong house, talking to someone else's mum."),
    own(
      "U71.L01.a09",
      CARD.contarUnChiste,
      "*Cuenta* un chiste de tu idioma (puede ir en tu idioma) y *explica* en español por qué no funcionaría traducido.",
      OWN_JOKE_MODEL,
      `^${words(20)}(?=.*(porque|ya que|pues))(?=.*(traduc|en espa[ñn]ol|no (funciona|tiene sentido|se entiende|da risa)|significa|suena|dos (sentidos|significados)|doble sentido|palabra))${CLEAN}${notCopy(OWN_JOKE_MODEL)}${PARA}$`,
      "What counts: the joke, and in Spanish why it gets lost in translation (*porque en español…, la palabra significa…*). Clean jokes only.",
      { long: true },
    ),
    wrapup(
      "U71.L01.a10",
      ["Three mechanisms: a word with two meanings, a similar sound, a set phrase taken literally.", "To explain a joke, name the word that does double duty; to a corny one, *¡ay, qué malo!*"],
      ["Next: the albur, what it is and how to stay out of it."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U71.L02 — El albur: qué es y cómo evitarlo [V]

const ALBUR_TEXT =
  "El albur es un juego verbal de doble sentido, casi siempre sexual, en el que dos personas compiten: gana quien deja al otro sin respuesta. Es parte del humor popular de la Ciudad de México y de otras zonas, y tiene tradición en la literatura, el teatro de carpa y el cine. Se juega entre personas de confianza, casi siempre hombres, y fuera de ese contexto es grosero. Cómo reconocerlo: el grupo se ríe ante una frase normal; ciertas palabras se repiten con intención; alguien contesta con otra frase normal y todos se ríen más. Algunas palabras comunes provocan doble sentido con facilidad, por ejemplo huevos (en algunas casas se dice blanquillos), chile, pájaro o leche: no son groseras, pero conviene usarlas con cuidado en ciertos grupos. Cómo salir: reírte sin contestar, cambiar de tema o decir con buen humor «No, yo ahí no me meto». Las groserías existen, son frecuentes entre amigos y varían mucho en fuerza; muchas expresiones comunes son formas suavizadas (¡no manches!, ¡híjole!, ¡chin!) que se pueden usar en casi cualquier conversación informal.";
const ALBUR_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Lectura: el albur y las groserías", es: ALBUR_TEXT }] };
const WORK_SCENE: Block = {
  kind: "dialogue",
  lines: [{ who: "La situación", es: "En la comida de la oficina, pides que te pasen algo de la mesa. Dos compañeros se miran, uno contesta con una frase que suena normal y todos se ríen mucho. Tú no entendiste el chiste, y ahora te miran a ti." }],
};
const EXIT_MODEL = "Jaja, no, no, yo ahí no me meto. Oigan, ¿y siempre sí vamos el viernes al cine?";

const L02: Lesson = {
  id: "U71.L02",
  slug: "u71-l02",
  title: "El albur: qué es y cómo evitarlo",
  profile: "CO",
  minutes: "10–12",
  objective: "Know what the albur is, notice when it's happening, and get out of it with good humour.",
  version: "1",
  after: ["U71.L01"],
  activities: [
    {
      id: "U71.L02.a01",
      kind: "explain",
      step: 2,
      title: "Reconocer, no jugar",
      concepts: [P16, P20, CARD.albur, CARD.alburear, CARD.groseria, CARD.blanquillos, CARD.noManches, CARD.hijole, CARD.chin, CARD.noMeMeto],
      blocks: [
        { kind: "text", text: "El **albur** es un duelo verbal de doble sentido, casi siempre sexual: gana quien deja al otro sin respuesta. Es humor popular de la Ciudad de México y de otras zonas, con tradición en el cine y la literatura. Se juega **entre personas de confianza**; fuera de ahí es grosero." },
        { kind: "text", text: "**Cómo notarlo:** risas ante una frase normal, palabras que se repiten con intención, una «respuesta» normal que da más risa. **Cómo salir:** ríete sin contestar, cambia de tema o di con buen humor ***No, yo ahí no me meto***." },
        { kind: "note", text: "**In English:** learn to recognise it and stay out of it; never use it with people you don't know well, and don't try it to «sound local». Sobremesa writes no albur and teaches no swear words for use. The softened forms *¡no manches!, ¡híjole!, ¡chin!* are informal and fine with friends." },
      ],
    },
    pick("U71.L02.a02", P16, "En una cantina, dos amigos se contestan frases normales y el grupo se ríe cada vez más. ¿Es probable que sea un albur?", ["Sí, es probable.", "No, es poco probable."], 0, "Friends, a contest of normal-sounding lines, growing laughter: likely an albur."),
    pick("U71.L02.a03", P16, "En el mercado, la señora te pregunta: «¿Cuántos blanquillos le doy?» ¿Es probable que sea un albur?", ["No: es una pregunta normal.", "Sí, seguro."], 0, "*Blanquillos* is the polite word some people use precisely to avoid the double meaning."),
    pick("U71.L02.a04", P16, "En una junta, dices una frase normal sobre un chile, dos compañeros se miran y se ríen. ¿Qué pasó, probablemente?", ["Escucharon un doble sentido sin que tú quisieras.", "Les gustó mucho tu idea."], 0, "A common trigger word and sudden laughter: they heard a double meaning."),
    pick("U71.L02.a05", P20, "«¡Híjole, se me olvidó!» ¿Qué tipo de expresión es?", ["Una forma suavizada, informal pero aceptable.", "Una grosería fuerte."], 0, "*¡Híjole!*, like *¡no manches!* and *¡chin!*, is a softened form, fine in informal talk."),
    interpret("U71.L02.a06", P16, "*Lee el texto*. ¿Qué es el albur? *Explícalo* con tus palabras.", ALBUR_BLOCK, ["(juego|game|duelo|duel|compet)", "(doble sentido|double meaning|sexual|innuendo)"], "Un juego verbal de doble sentido, casi siempre sexual, en el que gana quien deja al otro sin respuesta.", "A wordplay duel of (usually sexual) double meanings."),
    interpret("U71.L02.a07", P16, "¿Dónde o con quién no conviene?", ALBUR_BLOCK, ["(trabajo|work|oficina|office|desconocid|stranger|no (conoces|hay confianza)|don.t know|formal|jefe|boss|cliente|client|familia|family|mujeres|women|fuera)"], "Con gente que no conoces bien, en el trabajo o en situaciones formales: fuera de la confianza es grosero.", "With people you don't know well, at work, or anywhere formal."),
    interpret("U71.L02.a08", P16, "¿Qué haces si alguien te alburea en el trabajo?", ALBUR_BLOCK, ["(re[ií]r|laugh|cambi|change|tema|subject|no (me )?meto|stay out|no contest|don.t (answer|reply)|ignor|sigo|move on)"], "Me río sin contestar, cambio de tema o digo con buen humor «yo ahí no me meto».", "Laugh, don't answer, change the subject.", { not: "(le contesto con otro albur|albureo|answer with (another )?albur)" }),
    own(
      "U71.L02.a09",
      CARD.noMeMeto,
      "*Escribe* qué dirías para salir con buen humor (sin albur y sin groserías).",
      EXIT_MODEL,
      `^${words(5)}(?=.*(no me meto|cambi|otro tema|ja ?ja|me r[ií]o|oigan|oye|bueno|ya,? ya|mejor|y (siempre|qu[eé]|c[oó]mo)|por cierto|nada|paso))${CLEAN}${notCopy(EXIT_MODEL)}${PARA}$`,
      "What counts: a light way out (*jaja, yo ahí no me meto; oigan, ¿y…?*), with no double-meaning words and no swearing.",
      { long: true, scene: WORK_SCENE },
    ),
    wrapup(
      "U71.L02.a10",
      ["The albur: a double-meaning duel among people who know each other well, rude outside that circle.", "Recognise it, laugh, change the subject: *yo ahí no me meto*. *¡No manches!, ¡híjole!, ¡chin!* are the softened, informal forms."],
      ["Next: humour in a TV scene and in the neighbourhood group chat."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U71.L03 — Humor en series y redes

const SCENE =
  "Vecindad, capítulo 12: «El color del edificio». [Patio del edificio. Diez vecinos en sillas de plástico. Don Chucho, el administrador, con un pizarrón.] DON CHUCHO: Bueno, vecinos, empezamos a las siete en punto… [son las ocho y cuarto] …como siempre. Hoy decidimos el color del edificio. Opciones: beige, beige claro y beige oscuro. DOÑA LUPE: ¿Y el rosa mexicano? DON CHUCHO: Doña Lupe, eso se votó en 2019. Ganó el beige. DOÑA LUPE: Porque los del cuatro votaron dos veces. VECINO DEL CUATRO: ¡Votamos una vez cada quien! Somos ocho en el departamento. [Risas.] DON CHUCHO: Orden, orden. ¿Quién trae la cooperación para la pintura? [Silencio total. Alguien tose. Un perro ladra.] DON CHUCHO: Perfecto. Entonces, por unanimidad, el edificio se queda como está. DOÑA LUPE: ¿Y cuándo es la próxima junta? DON CHUCHO: Ahorita les aviso.";
const SCENE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion de la serie «Vecindad» (inventada)", es: SCENE }] };
const POSTS =
  "Grupo «Colonia Las Flores»: 1) «Se busca: el agua. Se le vio por última vez el martes. Responde al nombre de ‘ya llegó’. Si la ven, díganle que la extrañamos.» 2) «El gas llegó tocando la campanita a las 7:02. Yo salí a las 7:03. Ya se había ido. Mi récord personal sigue en pie.» 3) «Ahorita: unidad de tiempo mexicana que va de cinco minutos a nunca.» 4) «Hoy el camión de la basura pasó temprano. Los vecinos de la esquina siguen corriendo detrás de él con sus bolsas. Ánimo, campeones.» 5) «¿Alguien sabe si el bache de Fresno ya cumplió años? Para llevarle pastel.»";
const POSTS_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Publicaciones en el grupo de la colonia (inventadas)", es: POSTS }] };
const POST_MODEL =
  "Aviso importante: el internet de la colonia se fue de vacaciones desde el lunes. Si alguien lo ve en la playa, díganle que aquí lo esperamos con los brazos abiertos y el módem prendido.";

const L03: Lesson = {
  id: "U71.L03",
  slug: "u71-l03",
  title: "Humor en series y redes",
  profile: "CO",
  minutes: "12–14",
  objective: "Understand the humour of a comedy scene and of neighbourhood posts, with their cultural references.",
  version: "1",
  after: ["U71.L02"],
  activities: [
    {
      id: "U71.L03.a01",
      kind: "explain",
      step: 3,
      title: "Nos reímos de lo que conocemos",
      concepts: [P16, CARD.serie, CARD.meme, CARD.publicacion, CARD.basura, CARD.yaMerito, CARD.gracioso],
      blocks: [
        { kind: "text", text: "El humor de situación en México juega con **la familia, la burocracia, el tráfico, el *ahorita*, la impuntualidad y la comida**. Los memes y las publicaciones usan **exageración** y frases conocidas (*¿Y ahora quién podrá defendernos?*, que todo el mundo reconoce)." },
        {
          kind: "examples",
          items: [
            { es: "la serie, el meme, la publicación", en: "the series, the meme, the post" },
            { es: "el gas, el camión de la basura", en: "the gas truck, the rubbish truck (both announce themselves in the street)" },
            { es: "¡ya merito!, ahorita", en: "almost there!; in a bit / right now / maybe never (MX)" },
          ],
        },
        { kind: "note", text: "**In English:** don't take the exaggeration as a fact; look for the custom it's laughing at. The series *Vecindad* and the posts are invented; the scene is read until its audio is reviewed." },
      ],
    },
    pick("U71.L03.a02", P16, "Publicación 1 («Se busca: el agua»). ¿De qué se ríe?", ["De que en la colonia falta el agua muy seguido.", "De una persona que se llama Agua."], 0, "A «missing» poster for the water: it's often cut off.", { scene: POSTS_BLOCK }),
    pick("U71.L03.a03", P16, "Publicación 2 (el gas a las 7:02). ¿De qué se ríe?", ["De que el camión del gas pasa y se va muy rápido.", "De que el autor se levanta temprano por gusto."], 0, "You have to run out the moment you hear the bell.", { scene: POSTS_BLOCK }),
    pick("U71.L03.a04", P16, "Publicación 4 («Ánimo, campeones»). ¿De qué se ríe?", ["De los vecinos que corren detrás del camión de la basura.", "De una carrera deportiva en la colonia."], 0, "*Campeones*: they're «racing» the rubbish truck.", { scene: POSTS_BLOCK }),
    interpret("U71.L03.a05", P16, "*Lee la escena*. ¿Qué es lo gracioso de la junta de vecinos?", SCENE_BLOCK, ["(beige|color|colour|pintura|paint|cooperaci[oó]n|dinero|money|pagar|pay|nadie|nobody|silencio|silence|tarde|late|siete|ocho|votar|vot)"], "Que las tres opciones son el mismo color, que empiezan tarde «como siempre» y que nadie quiere poner dinero, así que no cambian nada.", "Three shades of beige, starting late «as always», and silence when money comes up."),
    interpret("U71.L03.a06", P16, "¿Qué costumbres exagera la escena? Menciona una.", SCENE_BLOCK, ["(impuntual|tarde|late|hora|time|junta|meeting|cooperaci[oó]n|money|dinero|pagar|pay|burocr|vot|ahorita|discut|argu|administrador)"], "La impuntualidad (empiezan una hora tarde), las juntas de vecinos que no deciden nada, y que nadie quiere cooperar.", "Lateness, endless residents' meetings, nobody chipping in."),
    interpret("U71.L03.a07", P16, "Al final, don Chucho dice «Ahorita les aviso». ¿Qué quiere decir, según la publicación 3?", POSTS_BLOCK, ["(nunca|never|no sab|don.t know|quién sabe|who knows|mucho tiempo|long time|no (va a|les) avis|won.t|cualquier momento|any time|incierto|indefin|vago|vague)"], "Que no se sabe cuándo: puede ser en cinco minutos o nunca.", "Who knows: five minutes, or never."),
    interpret("U71.L03.a08", P16, "Publicación 5: «¿El bache de Fresno ya cumplió años? Para llevarle pastel.» ¿Qué critica, en realidad?", POSTS_BLOCK, ["(bache|pothole|hoyo|hole)", "(arregl|fix|tiempo|long|a[ñn]os|years|nadie|nobody|gobierno|government|obra)"], "Que el bache lleva tanto tiempo sin arreglarse que ya «cumple años».", "The pothole has gone unfixed so long it has birthdays."),
    own(
      "U71.L03.a09",
      CARD.publicacion,
      "*Escribe* una publicación con humor blanco para el grupo de tu colonia: exagera un problema de todos los días (el agua, el internet, el tráfico, el ruido…). Sin groserías y sin doble sentido.",
      POST_MODEL,
      `^${words(15)}(?=.*(agua|gas|luz|internet|wifi|basura|cami[oó]n|tr[aá]fico|ruido|perro|vecin|bache|estacionamiento|elevador|calor|lluvia|junta|ahorita))${CLEAN}${notCopy(POST_MODEL)}${PARA}$`,
      "What counts: an everyday problem, told with exaggeration or a joke, clean. Whether it's funny is up to your neighbours.",
      { long: true },
    ),
    wrapup(
      "U71.L03.a10",
      ["Situational humour laughs at shared customs: lateness, *ahorita*, meetings, water and gas trucks.", "Exaggeration is not a fact: look for the custom behind it."],
      ["Next: the Unit 71 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U71.L04 — Comprobación de la Unidad 71

const FAMILY =
  "[Comida del domingo en casa de la abuela. Son las tres.] ABUELA: ¿Y tu tío Beto? MAMÁ: Dijo que ya merito llegaba. PRIMA: Eso dijo a las doce. [Suena el teléfono.] MAMÁ: Es Beto: que ahorita llega, que está a cinco minutos. ABUELA: Ay, sí, los cinco minutos de Beto. Esos duran como la telenovela: hasta el final de la temporada. [Todos se ríen.] PRIMA: Abuela, ¿le guardamos comida? ABUELA: Guárdale el postre. Para cuando llegue, ya va a ser hora de merendar.";
const FAMILY_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion: comida familiar", es: FAMILY }] };
const OFFICE_SCENE: Block = {
  kind: "dialogue",
  lines: [{ who: "La situación", es: "Es tu primera semana en una empresa nueva. En la cocina, un compañero que apenas conoces te dice una frase que suena normal; otros dos se ríen y te miran, esperando tu respuesta." }],
};
const CHECK_EXIT = "Jaja, no, yo ahí no me meto, todavía soy nuevo. Oigan, ¿dónde dejo mi taza?";

const L04: Lesson = {
  id: "U71.L04",
  slug: "u71-l04",
  title: "Comprobación de la Unidad 71",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, on your own and with new jokes and situations, that you get the joke and know when not to play along.",
  version: "1",
  after: ["U71.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U71.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 71",
      concepts: [],
      blocks: [
        { kind: "text", text: "Tres partes, sin ayudas: **1)** explicar tres chistes; **2)** preguntas sobre una comida familiar; **3)** qué haces ante un posible albur. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U71.L04.a02", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Qué le dijo un semáforo a otro? —No me mires, que me estoy cambiando."]), ["(cambi|chang)", "(color|colour|luz|light|ropa|cloth|vestir|dress|desnud|naked|dos (sentidos|significados)|two meanings|tambi[eé]n|both)"], "*Cambiarse* es cambiar de color (el semáforo) y también cambiarse de ropa.", "*Cambiarse*: changing colour, and changing clothes."),
    interpret("U71.L04.a03", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Cuál es el colmo de un electricista? —Que su esposa se llame Luz y sus hijos le sigan la corriente."]), ["(luz|light|corriente|current|electric)", "(nombre|name|seguir la corriente|go along|humor|dos (sentidos|significados)|two meanings|tambi[eé]n|both|le dan la raz[oó]n|agree)"], "*Luz* es un nombre y la electricidad; *seguirle la corriente* es darle la razón a alguien y también la corriente eléctrica.", "*Luz* (a name, light) and *seguir la corriente* (humour someone, electric current)."),
    interpret("U71.L04.a04", P16, "*Explica* por qué es gracioso.", JOKES(["—¿Qué le dijo una uva verde a una uva morada? —¡Respira, respira!"]), ["(morad|purple|color|colour)", "(respir|breath|aire|air|ahog|chok|asfixi)"], "Una persona se pone morada cuando no respira; la uva morada parece que se está ahogando.", "People go purple when they can't breathe."),
    interpret("U71.L04.a05", P16, "*Lee la escena*. ¿De qué se ríe la familia?", FAMILY_BLOCK, ["(beto|t[ií]o|uncle)", "(tarde|late|impuntual|nunca llega|never|ahorita|ya merito|cinco minutos|five minutes|siempre|always)"], "Del tío Beto, que siempre llega tarde: sus «cinco minutos» nunca son cinco.", "Uncle Beto is always late; his «five minutes» never are."),
    interpret("U71.L04.a06", P16, "¿Qué quiere decir la abuela con «esos duran como la telenovela»?", FAMILY_BLOCK, ["(mucho|long|horas|hours|much[ií]simo|forever|no (son|duran) cinco|not five|tarde|late|nunca|never)"], "Que los cinco minutos de Beto duran muchísimo: va a llegar tardísimo.", "His five minutes last forever."),
    interpret("U71.L04.a07", P16, "«Guárdale el postre.» ¿Por qué solo el postre?", FAMILY_BLOCK, ["(tarde|late|merendar|merienda|snack|evening|noche|cuando llegue|by the time|ya (no|termin|pas)|over|no (va a )?alcanz)"], "Porque va a llegar tan tarde que la comida ya habrá terminado; solo le tocará el postre, a la hora de merendar.", "He'll arrive so late that only dessert, at snack time, will be left."),
    own(
      "U71.L04.a08",
      CARD.noMeMeto,
      "*Escribe* qué dices o haces (sin albur y sin groserías).",
      CHECK_EXIT,
      `^${words(5)}(?=.*(no me meto|cambi|otro tema|ja ?ja|me r[ií]o|oigan|oye|bueno|ya,? ya|mejor|y (siempre|qu[eé]|c[oó]mo|d[oó]nde)|por cierto|nada|paso|nuevo|nueva))${CLEAN}${notCopy(CHECK_EXIT)}${PARA}$`,
      "What counts: a light way out (laugh, *yo ahí no me meto*, change the subject), with no double-meaning words and no swearing.",
      { long: true, scene: OFFICE_SCENE },
    ),
    wrapup(
      "U71.L04.a09",
      ["Unit 71 check done: explaining jokes, reading family humour, and staying out of an albur.", "Anything to reinforce comes back in your reviews."],
      ["Next: sayings and set expressions."],
    ),
  ],
};

export const UNIT_71: Unit = {
  id: "U71",
  slug: "u71",
  number: 71,
  level: "c1",
  course: "C1.2",
  title: "Humor y doble sentido",
  english: "Humour and double meanings",
  purpose:
    "Get puns, jokes and situational humour, recognise the albur and stay out of it, and know when not to joke.",
  note: "The albur and swearing are for recognition only: nothing explicit is written and nothing is produced (CU5). The jokes are clean ones commonly told in Mexico; the series, the posts and the people are invented. Needs specialist review before release.",
  lessons: [L01, L02, L03, L04],
};
