// Unit 32 — Te cuento lo que pasó (Course B1.1, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §2, Unidad 32 (U32.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The preterite and the imperfect together to tell a story (G51): the scene
// in the imperfect, the actions in the preterite; then estaba + gerund for
// the action that another one interrupts (G128, new), and story markers.
// The model unit of Tarjeta 03 §6.2: notice (L01–L02), process (L03),
// practise in mixed rounds (L03–L05), use it in a story and a conversation
// (L06), check (L07, without the timeline).
// B1 language (CB1-3): instructions and explanations in simple Spanish, each
// new rule closed by one short «In English:» note. Comprehension answers in
// Spanish or English (CB1-4). Open writing is checked by rule-based target
// elements; the narrative rubric is pending (CB1-9).
// Listening parts are transcripts until reviewed audio is ready; speaking is
// practice (M6). The earthquake is told with respect, without drama or jokes.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, NO_IMPF_SLIPS, PARA, PRET, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_32_CONTENT_KEY = "sobremesa-lesson-content-u32";

const CARD = {
  deRepente: "basico-conectores-y-palabras-utiles-de-repente",
  mientras: "basico-conectores-y-palabras-utiles-mientras",
  porFin: "extra-conectores-y-adverbios-por-fin",
  alFinal: "medio-tiempo-y-frecuencia-al-final",
  queSusto: "medio-para-conversar-que-susto",
  seFueLaLuz: "frases-problemas-y-emergencias-se-fue-la-luz",
  cocinaba: "frases-medio-preterito-o-imperfecto-mientras-cocinaba-se-fue-la-luz",
  dormia: "frases-medio-preterito-o-imperfecto-dormia-cuando-sono-el-telefono",
  eraTarde: "frases-medio-preterito-o-imperfecto-era-tarde-asi-que-tomamos-un-taxi",
  totalQue: "frases-medio-contar-lo-que-paso-total-que-llegamos-tardisimo",
  sePusoALlover: "frases-medio-contar-lo-que-paso-de-repente-se-puso-a-llover-muy-fuerte",
  teCuento: "frases-medio-contar-lo-que-paso-te-cuento-lo-que-me-paso-hoy",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** A gerund, alone or with a pronoun attached (*bañándome*). */
const GER = "[a-záéíóúñü]+ndo(me|te|se|nos|lo|la|los|las)?";
/** The past progressive (G128): *estaba cenando, me estaba bañando, estábamos viendo*. */
const ESTABA_GER = `(estaba|estabas|est[aá]bamos|estaban) ${GER}`;
/** Made-up gerunds (U18.L02): *dormiendo, leiendo…* */
const NO_BAD_GER = "(?!.*(dormiendo|leiendo|creiendo|traiendo|oiendo|cayiendo|mentiendo|deciendo|pediendo|sentiendo|vestiendo|seguiendo|veniendo|poniendo lo))";
/** Story markers (U25.L03 and L05 here). */
const MARKER =
  "(resulta que|de repente|de pronto|en eso|mientras|al mismo tiempo|por fin|al fin|al final|finalmente|total que|entonces|despu[eé]s|luego|primero|una vez|cuando)";
/** *De repente* + imperfect, at the start of a clause. */
const NO_SUDDEN_IMPF = `(?!.*(de repente|de pronto),? ${IMPF}( |,|\\.|$))`;

const preForImpf = (feedback: string) => ({ feedback, tag: "preterito-por-imperfecto" });
const impfForPre = (feedback: string) => ({ feedback, tag: "imperfecto-por-preterito" });
const interrupt = (feedback: string) => ({ feedback, tag: "interrupcion-imperfecto" });
const estuve = (feedback: string) => ({ feedback, tag: "estuve-gerundio" });
const badGerund = (feedback: string) => ({ feedback, tag: "gerundio-irregular" });

// ---------------------------------------------------------------------------
// Toño's story (L01, L02, L06)

const TONO_STORY =
  "Era diciembre y hacía un frío tremendo en la sierra. Estábamos en un pueblito cerca de Oaxaca y no había nadie en la calle. Íbamos a cenar cuando de repente se fue la luz en todo el pueblo. Nos quedamos a oscuras, pero una señora nos invitó a su casa, nos dio chocolate caliente y nos contó historias del pueblo. Al final fue la mejor noche del viaje.";
const TONO: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · Toño le cuenta a Lucía su viaje", es: TONO_STORY },
    { who: "Lucía", es: "¡No me digas! ¿Y qué hicieron después?" },
  ],
};

// ---------------------------------------------------------------------------
// U32.L01

const L01: Lesson = {
  id: "U32.L01",
  slug: "u32-l01",
  title: "El viaje a Oaxaca",
  profile: "CO",
  minutes: "9–11",
  objective: "Understand a story about a trip: what happened, in what order, what the place was like and how they felt.",
  version: "1",
  after: ["U31.L04"],
  activities: [
    {
      id: "U32.L01.a01",
      kind: "explain",
      step: 1,
      title: "Toño cuenta su viaje",
      concepts: [],
      blocks: [
        { kind: "text", text: "Toño, el hermano de Lucía, regresó de un viaje a Oaxaca. Lee su historia dos veces. Primero, para saber **qué pasó**. Después, otra vez: **¿cómo era el lugar? ¿cómo se sentían?** Todavía no hay regla: solo escucha (por ahora, lee) la historia." },
        TONO,
        { kind: "note", text: "Palabras nuevas: *la sierra* (las montañas), *un pueblito* (un pueblo pequeño), *tremendo* (muy fuerte, muy grande), *irse la luz* (no hay electricidad; lo normal en México), *quedarse a oscuras* (sin luz)." },
        { kind: "note", text: "**In English:** read Toño's story twice: first for what happened, then for what the place was like and how they felt. There's no rule yet. Answer the questions in Spanish or English. Listening pieces are transcripts until the reviewed audio is ready." },
      ],
    },
    build(
      "U32.L01.a02",
      "G51",
      "*Ordena* lo que pasó en la historia de Toño.",
      ["Iban a cenar.", "Se fue la luz en todo el pueblo.", "Una señora los invitó a su casa.", "Les dio chocolate caliente.", "Les contó historias del pueblo."],
      "*Íbamos a cenar cuando de repente se fue la luz… una señora nos invitó a su casa, nos dio chocolate caliente y nos contó historias.*",
    ),
    read("U32.L01.a03", CARD.seFueLaLuz, "*Lee* (pronto: escucha) *y contesta*: ¿qué pasó de repente?", TONO, ["(luz|light|power|electric|dark|oscur)"], "Se fue la luz en todo el pueblo.", "*De repente se fue la luz en todo el pueblo*: the power went out."),
    read("U32.L01.a04", "G51", "*Contesta*: ¿qué hizo la señora?", TONO, ["(casa|house|home|invit|chocolate|histori|stor)"], "Los invitó a su casa, les dio chocolate y les contó historias.", "*Nos invitó a su casa, nos dio chocolate caliente y nos contó historias del pueblo.*"),
    read("U32.L01.a05", "G38", "*Contesta*: ¿cómo era el pueblo esa noche?", TONO, ["(nadie|nobody|no one|empty|vaci|frio|cold|pequen|small|little|tiny|quiet|solo)"], "Era pequeño, hacía mucho frío y no había nadie en la calle.", "*Hacía un frío tremendo… no había nadie en la calle.*"),
    read(
      "U32.L01.a06",
      "G51",
      "*Contesta*: cuando se fue la luz, ¿ya estaban cenando?",
      TONO,
      ["(no|todavia|aun|not yet|didn|did not|wasn|weren|were not|iban a|were going|about to|a punto|antes|before|going to)"],
      "No: iban a cenar, pero todavía no cenaban.",
      "*Íbamos a cenar* = they were about to eat (a plan), not that they ate.",
      { not: "(si cenaron|yes they|they ate|they were eating|estaban cenando)" },
    ),
    read(
      "U32.L01.a07",
      "G51",
      "*¿Por qué crees que* fue la mejor noche del viaje?",
      TONO,
      ["(senora|woman|lady|chocolate|histori|stor|kind|amable|generos|special|especial|gente|people|invit|warm|calid|family|familia|unexpected|inesperad|magic|bonit|beautiful)"],
      "Porque una señora que no conocían los recibió en su casa, con chocolate e historias.",
      "Any reason from the story counts: the woman's kindness, the hot chocolate, the stories, a night they didn't expect.",
    ),
    dictation("U32.L01.a08", CARD.seFueLaLuz, "Suddenly the power went out.", ["De repente se fue la luz.", "De pronto se fue la luz."], "*De repente se fue la luz.* (*Se fue la luz*: the usual way to say it in Mexico.)"),
    dictation("U32.L01.a09", "G38", "It was December and it was terribly cold.", ["Era diciembre y hacía un frío tremendo.", "Era diciembre y hacía mucho frío."], "*Era diciembre y hacía un frío tremendo.*"),
    pick(
      "U32.L01.a10",
      "G51",
      "En la historia, «*hacía* un frío tremendo»: ¿qué hace este verbo?",
      ["Describe cómo estaba todo (la escena).", "Cuenta algo que pasó y hace avanzar la historia."],
      0,
      "*Hacía frío* no hace avanzar la historia: pinta el fondo, la escena.",
    ),
    pick(
      "U32.L01.a11",
      "G51",
      "Y «una señora nos *invitó* a su casa»: ¿qué hace este verbo?",
      ["Describe cómo estaba todo (la escena).", "Cuenta algo que pasó y hace avanzar la historia."],
      1,
      "*Nos invitó*: pasó algo, y la historia avanza. En la siguiente lección le ponemos nombre.",
    ),
    wrapup(
      "U32.L01.a12",
      ["You followed a story told with both past tenses: what happened and what it was like.", "*Íbamos a cenar* was a plan, not a dinner: *se fue la luz* interrupted it."],
      ["Next: the rule behind it, scene or action."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L02

const PARTY = "Imagina una fiesta de cumpleaños en un jardín, en la noche: hay música, luces, mucha gente y un pastel en la mesa.";
const PARTY_SCENE = "Era sábado y había mucha gente en el jardín. La música estaba muy alta.";
const PARTY_ACTION = "De repente empezó a llover y todos corrieron a la casa.";
const OPENING = "Eran las seis de la mañana y todavía estaba oscuro. Hacía frío y yo tenía mucho sueño. Esperaba el camión en la esquina. Entonces vi a mi maestra de primaria.";

const L02: Lesson = {
  id: "U32.L02",
  slug: "u32-l02",
  title: "Escena o acción",
  profile: "GR",
  minutes: "10–12",
  objective: "Explain why a verb in a story goes in the preterite or the imperfect, and choose the tense by its job.",
  version: "1",
  after: ["U32.L01"],
  activities: [
    {
      id: "U32.L02.a01",
      kind: "explain",
      step: 2,
      title: "La escena y las acciones",
      concepts: ["G51"],
      blocks: [
        { kind: "text", text: "Una historia tiene **escena** y **acciones**. La escena es cómo estaba todo: el tiempo, el lugar, la hora, cómo se sentían, lo que pasaba alrededor. Va en **imperfecto**: *era diciembre, hacía frío, no había nadie*." },
        { kind: "text", text: "Las acciones son lo que pasó, una cosa después de otra: hacen avanzar la historia. Van en **pretérito**: *se fue la luz, nos invitó, nos dio chocolate*. Pregunta para decidir: ¿avanza la historia (pretérito) o describe el fondo (imperfecto)?" },
        {
          kind: "examples",
          items: [
            { es: "Eran las once y llovía mucho. Llegamos al hotel, pero la recepción estaba cerrada.", en: "escena: eran, llovía, estaba · acción: llegamos" },
            { es: "Mi abuela vivía en Veracruz. Un día se mudó a la capital.", en: "escena: vivía · acción: se mudó" },
            { es: "Teníamos hambre, así que pedimos unos tacos.", en: "escena: teníamos · acción: pedimos" },
            { es: "Estaba cansada. / Me cansé.", en: "how I was (scene) / I got tired (it happened)" },
            { es: "Había mucha gente. / Hubo un accidente.", en: "there were lots of people (scene) / an accident happened" },
          ],
        },
        { kind: "note", text: "Cuidado: *ayer* no obliga al pretérito. *Ayer estaba cansada* es correcto: describe cómo estabas. Decide por la función, no por la palabra de tiempo." },
        { kind: "note", text: "**In English:** imperfect = the background (what was going on, what it was like); preterite = the events (what happened next)." },
      ],
    },
    pick("U32.L02.a02", "G51", "«Eran las once y *llovía* mucho.» *Llovía* es…", ["escena", "acción"], 0, "*Llovía* describe el fondo: escena, imperfecto."),
    pick("U32.L02.a03", "G51", "«Teníamos hambre, así que pedimos unos tacos.» ¿Qué verbo hace avanzar la historia?", ["pedimos", "teníamos"], 0, "*Pedimos* es lo que pasó; *teníamos hambre* es cómo estábamos."),
    pick(
      "U32.L02.a04",
      "G51",
      "*Elige* el principio de una historia.",
      ["Era diciembre y hacía frío.", "Fue diciembre e hizo frío."],
      0,
      "El principio describe la escena: *era, hacía*.",
      { wrong: { 1: preForImpf("Es la escena, el fondo: *era diciembre, hacía frío*.") } },
    ),
    write("U32.L02.a05", "G51", "*Completa*: «Eran las once y ___ (llover) mucho.»", ["llovía", "estaba lloviendo"], "Escena: *llovía* (o *estaba lloviendo*).", {
      placeholder: "el verbo",
      wrong: [{ answer: "llovió", ...preForImpf("Es el fondo de la historia: *llovía*.") }],
    }),
    strictAccents(
      write("U32.L02.a06", "G51", "*Completa*: «Llegó mi tío y ___ (tocar, él) la puerta.»", ["tocó"], "Acción, una después de otra: *llegó y tocó*.", {
        placeholder: "el verbo",
        wrong: [{ answer: "tocaba", ...impfForPre("Pasó una vez y la historia avanza: *tocó*.") }],
      }),
      "Sin tilde, *toco* es «I touch», en presente: *tocó*.",
    ),
    write("U32.L02.a07", "G51", "*Completa*: «Cuando llegamos, ___ (haber) mucha gente en la calle.»", ["había"], "Lo que encontramos al llegar es la escena: *había*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "hubo", ...preForImpf("Describe cómo estaba la calle: *había*. *Hubo* es para algo que pasó: *hubo un accidente*.") }],
    }),
    write("U32.L02.a08", "G51", "*Completa*: «Teníamos hambre, así que ___ (pedir, nosotros) unos tacos.»", ["pedimos"], "La acción: *pedimos*.", {
      placeholder: "el verbo",
      wrong: [
        { answer: "pedíamos", ...impfForPre("Pasó una vez y la historia avanza: *pedimos*.") },
        { answer: "pediamos", ...impfForPre("Pasó una vez y la historia avanza: *pedimos*.") },
      ],
    }),
    write("U32.L02.a09", "G51", "*Completa*: «Ayer ___ (ir, yo) al cine y vi una película buenísima.»", ["fui"], "Un hecho: *fui* y *vi*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "iba", ...impfForPre("Es lo que hiciste ayer, un hecho: *fui*.") }],
    }),
    write("U32.L02.a10", "G51", "*Completa*: «___ (hacer) calor y el cielo estaba azul.»", ["Hacía"], "Escena: *hacía calor, estaba azul*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "Hizo", ...preForImpf("Es el fondo, como *estaba azul*: *hacía*.") }],
    }),
    own(
      "U32.L02.a11",
      "G51",
      `${PARTY} *Escribe* dos oraciones de **escena**: cómo estaba todo.`,
      PARTY_SCENE,
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${notCopy(PARTY_SCENE)}${PARA}$`,
      "What counts: two verbs in the imperfect (*era, había, estaba, tocaban…*).",
      { long: true },
    ),
    own(
      "U32.L02.a12",
      "G51",
      "Ahora **una acción**: algo que pasó en la fiesta y cambió todo.",
      PARTY_ACTION,
      `^(?=.*${at(PRET)})${notCopy(PARTY_ACTION)}${PARA}$`,
      "What counts: a verb in the preterite (*llegó, empezó, se cayó…*).",
      { long: true },
    ),
    own(
      "U32.L02.a13",
      "G51",
      "El principio de **tu** historia: tres oraciones de escena y una acción que la cambia.",
      OPENING,
      `^${words(15)}${times(3, IMPF)}(?=.*${at(PRET)})${NO_IMPF_SLIPS}${notCopy(OPENING)}${PARA}$`,
      "What counts: three imperfect verbs for the scene and one preterite for what happened.",
      { long: true },
    ),
    wrapup(
      "U32.L02.a14",
      ["Scene (what it was like, what was going on) → imperfect; action (what happened next) → preterite.", "Decide by the verb's job, not by the time word: *ayer estaba cansada* is right."],
      ["Next: the same choice, quickly and mixed."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L03

const OUTAGE = "Estaba en mi casa y hacía mucho viento. Mientras cenábamos se fue la luz. Mi hermano buscó unas velas y al final jugamos cartas hasta las once.";

const L03: Lesson = {
  id: "U32.L03",
  slug: "u32-l03",
  title: "¿Escena o acción?",
  profile: "GR",
  minutes: "9–11",
  objective: "Understand what the choice of tense changes, then choose quickly in mixed rounds.",
  version: "1",
  after: ["U32.L02"],
  activities: [
    {
      id: "U32.L03.a01",
      kind: "explain",
      step: 3,
      title: "El tiempo cambia lo que pasó",
      concepts: ["G51"],
      blocks: [
        { kind: "text", text: "Recuerda: escena en imperfecto, acción en pretérito. A veces la misma oración cambia de significado según el tiempo. Lee (pronto: escucha) y piensa: ¿qué pasó primero?" },
        {
          kind: "examples",
          items: [
            { es: "Mientras mi papá manejaba, mi mamá cantaba.", en: "escena + escena: both at the same time" },
            { es: "Cuando llegué, todos se fueron.", en: "acción + acción: I arrived, then they left" },
            { es: "Cuando llegué, todos dormían.", en: "acción + escena: they were already asleep" },
          ],
        },
        { kind: "note", text: "*Cuando* no siempre lleva imperfecto. *Cuando llegué* es un hecho, una vez." },
        { kind: "note", text: "**In English:** the tense changes the story: *se fueron* = they left after I arrived; *dormían* = they were already asleep." },
      ],
    },
    pick("U32.L03.a02", "G51", "«Cuando llegué, todos *dormían*.» ¿Qué pasó?", ["Ya estaban dormidos cuando llegué.", "Se durmieron después de que llegué."], 0, "*Dormían*: la escena que encontré al llegar."),
    pick("U32.L03.a03", "G51", "«Cuando llegué, todos *se fueron*.» ¿Qué pasó?", ["Primero llegué; después se fueron.", "Ya no estaban cuando llegué."], 0, "Dos acciones, una después de otra: llegué y se fueron."),
    pick("U32.L03.a04", "G51", "«Mientras mi papá *manejaba*, mi mamá *cantaba*.»", ["Las dos cosas pasaban al mismo tiempo.", "Primero manejó y después cantó."], 0, "Escena + escena: al mismo tiempo."),
    pick(
      "U32.L03.a05",
      "G51",
      "Llegaste a la fiesta a las doce y ya no había nadie. ¿Qué frase lo dice?",
      ["Cuando llegué, ya no había nadie.", "Cuando llegué, todos se fueron."],
      0,
      "*Ya no había nadie*: la escena que encontraste.",
      { wrong: { 1: { feedback: "*Se fueron* dice que se fueron después de que llegaste.", tag: "imperfecto-por-preterito" } } },
    ),
    write("U32.L03.a06", "G51", "*Completa*: «Normalmente ___ (desayunar, yo) a las siete, pero hoy no tuve tiempo.»", ["desayuno"], "*Normalmente*, hoy: es tu costumbre de ahora, en presente.", {
      placeholder: "el verbo",
      wrong: [{ answer: "desayuné", feedback: "*Normalmente* habla de tu costumbre de ahora: *desayuno*.", tag: "tiempo-presente" }],
    }),
    write("U32.L03.a07", "G51", "*Completa*: «Anoche ___ (ver, yo) la tele cuando me llamó Toño.»", ["veía", "estaba viendo"], "La acción en curso: *veía* (o *estaba viendo*); la llamada la interrumpe.", {
      placeholder: "el verbo",
      wrong: [{ answer: "vi", ...preForImpf("Lo que pasaba cuando llamó Toño es la escena: *veía*.") }],
    }),
    write("U32.L03.a08", "G51", "*Completa*: «El sábado ___ (ver, yo) a doña Chayo en el mercado.»", ["vi"], "Un hecho, una vez: *vi*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "veía", ...impfForPre("Pasó una vez, el sábado: *vi*.") }],
    }),
    write("U32.L03.a09", "G38", "*Completa*: «De niña, ___ (ir, yo) a la playa cada verano.»", ["iba"], "Una costumbre del pasado: *iba*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "fui", ...preForImpf("*Cada verano, de niña*: una costumbre, *iba*.") }],
    }),
    write("U32.L03.a10", "G51", "*Completa*: «El verano pasado ___ (ir, nosotros) a Veracruz una semana.»", ["fuimos"], "Un viaje, con principio y fin: *fuimos*.", {
      placeholder: "el verbo",
      wrong: [
        { answer: "íbamos", ...impfForPre("Un viaje que pasó una vez: *fuimos*.") },
        { answer: "ibamos", ...impfForPre("Un viaje que pasó una vez: *fuimos*.") },
      ],
    }),
    write("U32.L03.a11", "G51", "*Completa*: «Ayer ___ (perder, yo) mis llaves y no pude entrar a mi casa.»", ["perdí"], "Un hecho: *perdí*, *no pude*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "perdía", ...impfForPre("Pasó una vez y cambió tu día: *perdí*.") }],
    }),
    write(
      "U32.L03.a12",
      "G51",
      "*Reescribe en pasado*: «Es domingo y hace sol, así que vamos al parque.»",
      ["Era domingo y hacía sol, así que fuimos al parque."],
      "*Era, hacía* (escena) y *fuimos* (acción).",
      {
        long: true,
        placeholder: "en pasado",
        pattern: "^era domingo,? y hac[ií]a sol[.,;]? (y |as[ií] que |entonces |por eso )?fuimos al parque$",
        wrong: [
          { answer: "Fue domingo e hizo sol, así que fuimos al parque", ...preForImpf("El día y el tiempo son la escena: *era domingo y hacía sol*.") },
          { answer: "Fue domingo y hizo sol, así que fuimos al parque", ...preForImpf("El día y el tiempo son la escena: *era domingo y hacía sol*.") },
          { answer: "Era domingo y hacía sol, así que íbamos al parque", ...impfForPre("Ir al parque es lo que pasó: *fuimos*.") },
        ],
      },
    ),
    own(
      "U32.L03.a13",
      "G51",
      "*Cuenta* en 4 o 5 oraciones la última vez que se fue la luz, llovió muy fuerte o perdiste algo. Primero la escena, después lo que pasó.",
      OUTAGE,
      `^${words(20)}(?=.*${at(IMPF)})${times(2, PRET)}${NO_IMPF_SLIPS}${notCopy(OUTAGE)}${PARA}$`,
      "What counts: the scene in the imperfect and at least two actions in the preterite.",
      { long: true },
    ),
    wrapup(
      "U32.L03.a14",
      ["*Cuando llegué, todos dormían / se fueron*: the tense changes what happened.", "You chose between present, preterite and imperfect in a mixed round."],
      ["Next: *estaba* + gerund, the action that gets interrupted."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L04

const HANA_CALL: Block = { kind: "dialogue", lines: [{ who: "Platícame · Hana", es: "Te llamé tres veces ayer en la tarde. ¿Todo bien?" }] };
const THREE = "Mi mamá estaba cocinando, mi papá estaba viendo la tele y yo me estaba bañando.";
const SORRY = "¡Perdón! Estaba manejando y no vi el teléfono. Ya llegué a mi casa.";
const EIGHT = "Estaba cenando con mi familia.";

const L04: Lesson = {
  id: "U32.L04",
  slug: "u32-l04",
  title: "Estaba lloviendo cuando…",
  profile: "GR",
  minutes: "8–10",
  objective: "Use estaba + gerund for an action in progress that another action interrupts.",
  version: "1",
  after: ["U32.L03"],
  activities: [
    {
      id: "U32.L04.a01",
      kind: "explain",
      step: 2,
      title: "Estaba + gerundio",
      concepts: ["G128"],
      blocks: [
        { kind: "text", text: "Ya conoces *estoy comiendo* (ahora). En pasado: *estaba comiendo*. Sirve para la acción que estaba en curso cuando pasó otra cosa: *Estaba bañándome cuando sonó el teléfono*. La acción larga va con *estaba* + gerundio (o en imperfecto: *me bañaba*); la que interrumpe, en **pretérito**." },
        {
          kind: "examples",
          items: [
            { es: "Estábamos cenando cuando llegó mi tío.", en: "we were having dinner when my uncle arrived" },
            { es: "¿Qué estabas haciendo cuando tembló?", en: "what were you doing when the earthquake hit?" },
            { es: "Estaba durmiendo y no oí la alarma.", en: "durmiendo, leyendo, diciendo: the gerunds from Unit 18" },
            { es: "Me estaba bañando. / Estaba bañándome.", en: "the pronoun goes before estaba, or attached with an accent mark" },
            { es: "Mientras estaba esperando el camión, empezó a llover.", en: "*en eso* (= at that moment) is very common in Mexico" },
          ],
        },
        { kind: "note", text: "*Estuve cenando* existe, pero dice otra cosa (cuánto tiempo cenaste). Para la acción interrumpida usa *estaba*." },
        { kind: "note", text: "**In English:** *estaba* + -ndo = was doing; the event that interrupts it is in the preterite." },
      ],
    },
    pick(
      "U32.L04.a02",
      "G128",
      "«Estábamos cenando cuando…»",
      ["llegó mi tío.", "llegaba mi tío."],
      0,
      "Lo que interrumpe va en pretérito: *llegó*.",
      { wrong: { 1: interrupt("Lo que interrumpe es un hecho: *llegó*.") } },
    ),
    write("U32.L04.a03", "G128", "*Cambia* a *estaba* + gerundio: «Me bañaba cuando sonó el teléfono.»", ["Me estaba bañando cuando sonó el teléfono", "Estaba bañándome cuando sonó el teléfono"], "*Me estaba bañando* o *estaba bañándome*.", {
      activityType: "GU",
      long: true,
      placeholder: "con estaba",
      accepted: [{ answer: "Estaba bañandome cuando sonó el teléfono", feedback: "Con el pronombre pegado lleva tilde: *bañándome*.", tag: "gerundio-tilde" }],
    }),
    write("U32.L04.a04", "G128", "*Completa*: «Yo ___ (bañarse) cuando sonó el teléfono.»", ["me estaba bañando", "estaba bañándome", "me bañaba"], "*Me estaba bañando* (o *me bañaba*).", {
      placeholder: "estaba + gerundio",
      accepted: [{ answer: "estaba bañandome", feedback: "Con el pronombre pegado lleva tilde: *bañándome*.", tag: "gerundio-tilde" }],
      wrong: [{ answer: "me estuve bañando", ...estuve("Para la acción interrumpida: *me estaba bañando*.") }],
    }),
    write("U32.L04.a05", "G128", "*Completa*: «Nosotros ___ (cenar) cuando llegó mi tío.»", ["estábamos cenando", "cenábamos"], "*Estábamos cenando* (o *cenábamos*).", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estuvimos cenando", ...estuve("Para la acción interrumpida: *estábamos cenando*.") }],
    }),
    write("U32.L04.a06", "G128", "*Completa*: «El bebé ___ (dormir) y no oyó la alarma.»", ["estaba durmiendo", "dormía"], "*Estaba durmiendo*: *dormir → durmiendo*.", {
      placeholder: "estaba + gerundio",
      wrong: [
        { answer: "estaba dormiendo", ...badGerund("*Dormir* cambia: *durmiendo*.") },
        { answer: "estuvo durmiendo", ...estuve("Para la acción en curso: *estaba durmiendo*.") },
      ],
    }),
    write("U32.L04.a07", "G128", "*Completa*: «¿Qué ___ (hacer, tú) cuando tembló?»", ["estabas haciendo", "hacías"], "*¿Qué estabas haciendo…?*", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estuviste haciendo", ...estuve("Pregunta por la acción en curso: *estabas haciendo*.") }],
    }),
    write("U32.L04.a08", "G128", "*Completa*: «Mi abuela ___ (leer) cuando se fue la luz.»", ["estaba leyendo", "leía"], "*Estaba leyendo*: *leer → leyendo*.", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estaba leiendo", ...badGerund("*Leer* lleva *y*: *leyendo*.") }],
    }),
    write("U32.L04.a09", "G51", "*Completa*: «Mientras estaba esperando el camión, ___ (empezar) a llover.»", ["empezó"], "Lo que interrumpe: *empezó*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "empezaba", ...interrupt("La lluvia interrumpe la espera: *empezó*.") }],
    }),
    own(
      "U32.L04.a10",
      "G128",
      "Anoche se fue la luz en tu edificio. *Escribe* qué estaban haciendo tres personas (de tu casa o tus vecinos).",
      THREE,
      `^${times(2, ESTABA_GER)}${NO_BAD_GER}${notCopy(THREE)}${PARA}$`,
      "What counts: *estaba* + gerund at least twice (*estaba cocinando, estaban viendo…*).",
      { long: true },
    ),
    turn(
      "U32.L04.a11",
      "G128",
      "*Contesta* a Hana: ¿qué estabas haciendo ayer a las ocho de la noche?",
      EIGHT,
      `^(?=.*${at(ESTABA_GER)})${NO_BAD_GER}${notCopy(EIGHT)}${PARA}$`,
      "What counts: *estaba* + gerund.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Hana", es: "Oye, ¿qué estabas haciendo ayer a las ocho de la noche? Te vi en línea." }] } },
    ),
    turn(
      "U32.L04.a12",
      "G128",
      "*Contesta* a Hana: explica por qué no contestaste.",
      SORRY,
      `^(?=.*${at(ESTABA_GER)})${NO_BAD_GER}${notCopy(SORRY)}${PARA}$`,
      "What counts: what you were doing, with *estaba* + gerund (*estaba manejando, estaba en una junta…*).",
      { long: true, scene: HANA_CALL },
    ),
    wrapup(
      "U32.L04.a13",
      ["*Estaba* + gerund for the action in progress; the interruption in the preterite.", "*Estaba durmiendo, estaba leyendo*: the gerunds from Unit 18."],
      ["Next: words that give a story rhythm: *de repente, mientras, al final*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L05

const FLAT = "Fui al mercado. Compré fruta. Empezó a llover. Me fui a casa.";
const FLAT_MODEL = "Primero fui al mercado. Mientras compraba fruta, de repente empezó a llover. Al final me fui a casa toda mojada.";
const TWIST = "Resulta que el novio no llegó a la boda.";
const BAD_DAY = "Resulta que el lunes tenía una entrevista de trabajo. Mientras desayunaba, me manché la camisa de café. Entonces me cambié rápido y salí corriendo. De repente el metro se paró entre dos estaciones. Por fin llegué, quince minutos tarde. Al final me dieron el trabajo.";

const L05: Lesson = {
  id: "U32.L05",
  slug: "u32-l05",
  title: "De repente, mientras",
  profile: "PE",
  minutes: "8–10",
  objective: "Use story markers to order a story and build suspense.",
  version: "1",
  after: ["U32.L04"],
  activities: [
    {
      id: "U32.L05.a01",
      kind: "explain",
      step: 2,
      title: "Palabras para contar",
      concepts: [CARD.deRepente, CARD.mientras],
      blocks: [
        { kind: "text", text: "Cada marcador tiene un trabajo en la historia:" },
        {
          kind: "examples",
          items: [
            { es: "Para empezar: Resulta que…, Una vez…, Hace unos años…", en: "to start a story (or the problem in it)" },
            { es: "Para el cambio: de repente, de pronto, en eso, entonces", en: "suddenly, at that moment: usually + preterite" },
            { es: "Para lo simultáneo: mientras, al mismo tiempo", en: "while: + imperfect or estaba + gerund" },
            { es: "Para cerrar: al final, por fin, total que", en: "*total que* is colloquial, very Mexican" },
          ],
        },
        { kind: "text", text: "*Resulta que el sábado fuimos a Xochimilco. Mientras comíamos en la trajinera, empezó a llover. De repente, el señor sacó unos plásticos y nos tapó a todos. Al final nos reímos mucho.*" },
        { kind: "note", text: "*De repente* va con pretérito: *de repente empezó a llover*, no *de repente llovía*. Y no hace falta *y luego* en cada oración." },
        { kind: "note", text: "**In English:** markers give a story its shape: *resulta que* opens it, *de repente* brings the twist (preterite), *mientras* sets two things side by side (imperfect), *al final / por fin* close it." },
      ],
    },
    pick("U32.L05.a02", CARD.deRepente, "*De repente* sirve para…", ["un cambio que nadie esperaba", "dos cosas al mismo tiempo", "cerrar la historia"], 0, "*De repente* = suddenly: el giro."),
    pick("U32.L05.a03", CARD.mientras, "*Mientras* sirve para…", ["dos cosas al mismo tiempo", "un cambio que nadie esperaba", "cerrar la historia"], 0, "*Mientras* = while: lo simultáneo."),
    pick(
      "U32.L05.a04",
      CARD.sePusoALlover,
      "*Elige* la frase correcta.",
      ["De repente empezó a llover.", "De repente llovía."],
      0,
      "*De repente* + pretérito: *empezó, se puso a llover*.",
      { wrong: { 1: { feedback: "Algo que pasa de repente es un hecho: *de repente empezó a llover*.", tag: "de-repente-imperfecto" } } },
    ),
    build(
      "U32.L05.a05",
      "G127",
      "*Ordena* la historia.",
      ["Resulta que el sábado fuimos a Xochimilco.", "Mientras comíamos en la trajinera, empezó a llover.", "De repente, el señor sacó unos plásticos y nos tapó a todos.", "Al final nos reímos mucho."],
      "*Resulta que* abre, *mientras* pone la escena, *de repente* trae el cambio, *al final* cierra.",
    ),
    write("U32.L05.a06", CARD.mientras, "*Completa* con un marcador: «___ yo cocinaba, mi hermano ponía la mesa.»", ["Mientras"], "Al mismo tiempo: *mientras*.", { placeholder: "el marcador" }),
    write("U32.L05.a07", CARD.porFin, "*Completa*: «Esperamos el camión una hora y ___ llegó.»", ["por fin", "al fin", "finalmente", "al final"], "Después de mucho tiempo: *por fin*.", { placeholder: "el marcador" }),
    write("U32.L05.a08", CARD.deRepente, "*Completa*: «Estábamos viendo la tele y, ___, se fue la luz.»", ["de repente", "de pronto", "en eso"], "El cambio: *de repente, de pronto, en eso*.", { placeholder: "el marcador" }),
    write("U32.L05.a09", "G127", "*Completa* (para contar el problema): «___ el hotel no tenía nuestra reservación.»", ["Resulta que"], "*Resulta que* abre el problema de la historia.", { placeholder: "el marcador" }),
    own(
      "U32.L05.a10",
      "G127",
      `*Reescribe* esta historia con al menos tres marcadores: «${FLAT}»`,
      FLAT_MODEL,
      `^${times(3, MARKER)}(?=.*${at(PRET)})${NO_SUDDEN_IMPF}${notCopy(FLAT, FLAT_MODEL)}${PARA}$`,
      "What counts: three markers (*primero, mientras, de repente, al final…*); *de repente* with the preterite.",
      { long: true },
    ),
    own(
      "U32.L05.a11",
      "G127",
      "Estabas en una boda muy elegante. *Escribe* el giro de la historia, empezando con *Resulta que* o *De repente*.",
      TWIST,
      `^(?=(resulta que|de repente|de pronto|en eso)[, ])${words(5)}${NO_SUDDEN_IMPF}${notCopy(TWIST)}${PARA}$`,
      "What counts: it starts with *Resulta que* or *De repente* (*de repente* + preterite).",
      { long: true },
    ),
    own(
      "U32.L05.a12",
      "G51",
      "*Cuenta* en 5 o 6 oraciones un día en que algo salió mal. Usa al menos tres marcadores.",
      BAD_DAY,
      `^${words(30)}${times(3, MARKER)}(?=.*${at(IMPF)})${times(2, PRET)}${NO_SUDDEN_IMPF}${NO_IMPF_SLIPS}${notCopy(BAD_DAY)}${PARA}$`,
      "What counts: three markers, the scene in the imperfect and the actions in the preterite.",
      { long: true },
    ),
    wrapup(
      "U32.L05.a13",
      ["*Resulta que* opens, *de repente* turns, *mientras* runs alongside, *al final / por fin* close.", "*De repente* goes with the preterite."],
      ["Next: your own trip, in two paragraphs, and Hana's questions."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L06

const TRIP =
  "Hace dos años fui a Guanajuato con mi hermana. Era octubre y hacía un poco de frío en la noche. La ciudad era muy bonita: las casas eran de colores y había músicos en todas las calles. Nos quedábamos en un hotel pequeño en el centro.\n\nResulta que la segunda noche estábamos caminando por un callejón cuando de repente empezó a llover muy fuerte. Entramos a una cafetería para no mojarnos. Ahí conocimos a una pareja de Monterrey y platicamos con ellos toda la noche. Al final la lluvia se paró y regresamos al hotel muy tarde. Por eso nunca olvido ese viaje.";
const HANA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Hana", es }] });
const PLACE = "Era un pueblo muy tranquilo y hacía calor.";
const NEXT = "Después fuimos a la playa y comimos pescado.";
const WITH = "Fui con mi hermana y dos amigas.";
const REACT = "¡No me digas! ¿Y luego qué hiciste?";
const REACTION = "(no me digas|y luego|qu[eé] susto|qu[eé] (horror|mala suerte|oso|padre|pena|feo|miedo|bárbaro|barbaro)|en serio|no manches|no inventes|ay|h[ií]jole|uy|pobre|de veras|neta)";

const L06: Lesson = {
  id: "U32.L06",
  slug: "u32-l06",
  title: "Mi viaje",
  profile: "ES",
  minutes: "12–15",
  objective: "Write a two-paragraph story about a trip of your own and tell it in a conversation where the other person reacts and asks.",
  version: "1",
  after: ["U32.L05"],
  activities: [
    {
      id: "U32.L06.a01",
      kind: "explain",
      step: 5,
      title: "Un viaje que no olvido",
      concepts: ["G51", "G128"],
      blocks: [
        { kind: "text", text: "Vas a escribir tu historia en dos párrafos. **Párrafo 1: la escena**: cuándo, dónde, con quién, cómo estaba todo (imperfecto). **Párrafo 2: lo que pasó**, con un giro (*de repente, resulta que*) y el final (pretérito)." },
        { kind: "text", text: "Cuando alguien te cuenta algo, reacciona antes de seguir:" },
        {
          kind: "examples",
          items: [
            { es: "¡No me digas!", en: "no way! (surprise)" },
            { es: "¿Y luego?", en: "and then what?" },
            { es: "¡Qué susto!", en: "how scary!" },
            { es: "¡Qué padre!", en: "how cool! (colloquial, Mexico)" },
          ],
        },
        { kind: "note", text: "**In English:** paragraph 1 sets the scene (imperfect), paragraph 2 tells what happened (preterite), with a twist and an ending. When someone tells you a story, react before you move on." },
      ],
    },
    build(
      "U32.L06.a02",
      "G51",
      "*Ordena* la historia de Toño: primero la escena, después lo que pasó.",
      ["Era diciembre y hacía un frío tremendo en la sierra.", "Estábamos en un pueblito cerca de Oaxaca y no había nadie en la calle.", "Íbamos a cenar cuando de repente se fue la luz.", "Una señora nos invitó a su casa y nos dio chocolate caliente.", "Al final fue la mejor noche del viaje."],
      "Escena (*era, hacía, estábamos, había*), el giro (*de repente se fue la luz*), las acciones y el final.",
    ),
    journal(
      "U32.L06.a03",
      "G51",
      "*Escribe* «Un viaje que no olvido» (120–180 palabras, dos párrafos): la escena, y lo que pasó con un giro y un final. Usa *estaba* + gerundio una vez y al menos tres marcadores.",
      TRIP,
      `^${words(120)}${times(3, IMPF)}${times(4, PRET)}(?=.*${at(ESTABA_GER)})${times(3, MARKER)}${NO_IMPF_SLIPS}${NO_BAD_GER}${NO_SUDDEN_IMPF}${notCopy(TRIP)}${PARA}$`,
      "What counts: at least 120 words, three verbs of scene in the imperfect, four actions in the preterite, *estaba* + gerund once and three markers. (Narrative rubric pending.)",
    ),
    turn(
      "U32.L06.a04",
      "G38",
      "*Contesta* a Hana.",
      PLACE,
      `^(?=.*${at(IMPF)})${NO_IMPF_SLIPS}${notCopy(PLACE)}${PARA}$`,
      "What counts: what it was like, in the imperfect (*era, había, hacía…*).",
      { long: true, scene: HANA("¡Qué bonito! ¿Y cómo era el lugar?") },
    ),
    turn(
      "U32.L06.a05",
      "G51",
      "*Contesta* a Hana.",
      NEXT,
      `^(?=.*${at(PRET)})${notCopy(NEXT)}${PARA}$`,
      "What counts: what happened, in the preterite (*fuimos, vimos, comimos…*).",
      { long: true, scene: HANA("¿Y qué pasó después?") },
    ),
    turn(
      "U32.L06.a06",
      "G35",
      "*Contesta* a Hana.",
      WITH,
      `^(?=.*${at("(fui|fuimos|viaj[eé]|viajamos|con|sol[oa]|nadie)")})${notCopy(WITH)}${PARA}$`,
      "What counts: who you went with (*fui con…, fui solo/sola*).",
      { long: true, scene: HANA("¿Con quién fuiste?") },
    ),
    turn(
      "U32.L06.a07",
      CARD.queSusto,
      "Hana te cuenta algo. *Reacciona* antes de seguir.",
      REACT,
      `^(?=.*${at(REACTION)})${notCopy(REACT)}${PARA}$`,
      "What counts: a reaction (*¡No me digas!, ¿Y luego?, ¡Qué susto!, ¿En serio?*).",
      { long: true, scene: HANA("Pues a mí una vez en Puebla se me cerró la puerta del coche con las llaves adentro… ¡y estaba lloviendo!") },
    ),
    wrapup(
      "U32.L06.a08",
      ["You told a trip in two paragraphs: the scene, then what happened.", "You answered Hana's questions and reacted to her story.", "Say your story out loud too, with a pause before the twist: speaking is practice for now."],
      ["Your story is saved in your Journal. Next: the Unit 32 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U32.L07 — check (new situations, no timeline)

const QUAKE_STORY =
  "Yo tenía nueve años. Era un jueves en la mañana y estaba en la escuela. La maestra nos estaba leyendo un cuento cuando de repente todo empezó a moverse. Las lámparas se movían y las ventanas sonaban. La maestra nos dijo: «Tranquilos, todos abajo de las mesas». Nadie lloró. Cuando por fin terminó, salimos al patio en orden. Al rato mi mamá llegó corriendo por mí. Me abrazó muy fuerte y no dijo nada. Desde ese día, cuando suena la alerta sísmica, me acuerdo de su abrazo.";
const QUAKE: Block = { kind: "dialogue", lines: [{ who: "Transcripción · Doña Chayo cuenta el temblor de su infancia", es: QUAKE_STORY }] };
const STRIP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Viñeta 1", es: "Una mañana de sol. Iván camina al trabajo con una camisa blanca y escucha música." },
    { who: "Viñeta 2", es: "El cielo se pone gris. Iván habla por teléfono y no ve las nubes." },
    { who: "Viñeta 3", es: "Llueve muy fuerte. Un coche pasa por un charco y lo moja todo." },
    { who: "Viñeta 4", es: "Iván llega a la oficina empapado. Sus compañeros se ríen y él también." },
  ],
};
const STRIP_MODEL =
  "Era una mañana de sol y hacía calor. Iván caminaba al trabajo con su camisa blanca nueva y escuchaba música. Mientras hablaba por teléfono con su mamá, el cielo se puso gris, pero él no vio las nubes. De repente empezó a llover muy fuerte. En eso pasó un coche por un charco y lo mojó todo. Al final Iván llegó a la oficina empapado. Sus compañeros se rieron y él también se rió.";

const L07: Lesson = {
  id: "U32.L07",
  slug: "u32-l07",
  title: "Comprobación de la Unidad 32",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, in new situations, that you can follow a story, choose scene or action, use estaba + gerund and tell a story with markers.",
  version: "1",
  after: ["U32.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U32.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas, sin ayudas: una historia de doña Chayo, verbos para completar, una tira cómica para contar y un dictado. Contesta las preguntas en español o en inglés." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U32.L07.a02", "G128", "*Lee* (pronto: escucha) *y contesta*: ¿qué estaba haciendo la maestra cuando empezó el temblor?", QUAKE, ["(cuento|story|stories|leer|leyendo|read)"], "Les estaba leyendo un cuento.", "*La maestra nos estaba leyendo un cuento cuando de repente todo empezó a moverse.*"),
    read("U32.L07.a03", "G51", "*Contesta*: ¿qué hicieron los niños durante el temblor y después?", QUAKE, ["(mesa|table|desk|debajo|abajo|under|patio|yard|outside|fuera|afuera|playground)"], "Se pusieron abajo de las mesas y después salieron al patio.", "*Todos abajo de las mesas… salimos al patio en orden.*"),
    read("U32.L07.a04", "G51", "*Contesta*: ¿quién llegó por ella y qué hizo?", QUAKE, ["(mama|mom|mum|mother|madre)", "(abraz|hug|held)"], "Su mamá; la abrazó muy fuerte.", "*Mi mamá llegó corriendo por mí. Me abrazó muy fuerte.*"),
    read(
      "U32.L07.a05",
      "G51",
      "*¿Cómo crees que* se sentía su mamá? ¿Por qué?",
      QUAKE,
      ["(miedo|scared|afraid|fear|worr|preocup|nervios|relie|alivi|asust|frighten|emoci|feliz|happy|tranquil|anxious|ansios|panic|angust)"],
      "Tenía miedo y estaba preocupada; después sintió alivio: llegó corriendo, la abrazó y no dijo nada.",
      "Any feeling the story supports counts: she ran, hugged her hard and said nothing.",
    ),
    write("U32.L07.a06", "G51", "*Completa*: «Cuando era niña, mi familia ___ (vivir) en Puebla.»", ["vivía"], "La escena de la infancia: *vivía*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "vivió", ...preForImpf("Es cómo era tu vida de niña: *vivía*.") }],
    }),
    write("U32.L07.a07", "G51", "*Completa*: «Un día mi papá ___ (conseguir) trabajo en la capital.»", ["consiguió"], "*Un día*: un hecho, *consiguió*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "conseguía", ...impfForPre("*Un día* pasó algo: *consiguió*.") }],
    }),
    write("U32.L07.a08", "G51", "*Completa*: «La casa nueva ___ (ser) pequeña, pero tenía un jardín.»", ["era"], "Descripción: *era*, como *tenía*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "fue", ...preForImpf("Describe la casa: *era*.") }],
    }),
    write("U32.L07.a09", "G51", "*Completa*: «El primer día de clases ___ (conocer, yo) a Lucía, mi mejor amiga.»", ["conocí"], "Un hecho, una vez: *conocí*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "conocía", ...impfForPre("La conociste ese día, una vez: *conocí*.") }],
    }),
    write("U32.L07.a10", "G51", "*Completa*: «Ahora Lucía y yo ___ (trabajar) en la misma oficina.»", ["trabajamos"], "*Ahora*: presente, *trabajamos*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "trabajábamos", feedback: "*Ahora* habla del presente: *trabajamos*.", tag: "tiempo-presente" }],
    }),
    write("U32.L07.a11", "G128", "*Completa*: «Iván ___ (trabajar) cuando sonó la alarma.»", ["estaba trabajando", "trabajaba"], "*Estaba trabajando* (o *trabajaba*).", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estuvo trabajando", ...estuve("La acción en curso: *estaba trabajando*.") }],
    }),
    write("U32.L07.a12", "G128", "*Completa*: «Las niñas ___ (jugar) en el patio cuando empezó a llover.»", ["estaban jugando", "jugaban"], "*Estaban jugando* (o *jugaban*).", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estuvieron jugando", ...estuve("La acción en curso: *estaban jugando*.") }],
    }),
    write("U32.L07.a13", "G128", "*Completa*: «Yo ___ (dormir) cuando tembló.»", ["estaba durmiendo", "dormía"], "*Estaba durmiendo*: *dormir → durmiendo*.", {
      placeholder: "estaba + gerundio",
      wrong: [{ answer: "estaba dormiendo", ...badGerund("*Dormir* cambia: *durmiendo*.") }],
    }),
    own(
      "U32.L07.a14",
      "G51",
      "*Cuenta* la tira cómica en un párrafo (80–120 palabras): la escena, lo que pasó y al menos dos marcadores.",
      STRIP_MODEL,
      `^${words(60)}${times(2, IMPF)}${times(3, PRET)}${times(2, MARKER)}${NO_IMPF_SLIPS}${NO_SUDDEN_IMPF}${notCopy(STRIP_MODEL)}${PARA}$`,
      "What counts: about 80 words, two scene verbs in the imperfect, three actions in the preterite and two markers. (Narrative rubric pending.)",
      { long: true, scene: STRIP },
    ),
    dictation("U32.L07.a15", "G128", "We were having dinner when the earthquake hit. We all went out into the street.", ["Estábamos cenando cuando tembló. Todos salimos a la calle."], "*Estábamos cenando cuando tembló. Todos salimos a la calle.*", { long: true }),
    wrapup(
      "U32.L07.a16",
      ["Unit 32 check done: a story followed, scene and action chosen, *estaba* + gerund, and a story of your own.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 33, *antes y ahora*: how things have changed."],
    ),
  ],
};

export const UNIT_32: Unit = {
  id: "U32",
  slug: "u32",
  number: 32,
  level: "b1",
  course: "B1.1",
  title: "Te cuento lo que pasó",
  english: "I'll tell you what happened",
  purpose:
    "The preterite and the imperfect together to tell a story: the scene in the imperfect, the actions in the preterite. Then estaba + gerund for an action that gets interrupted, story markers, a trip of your own in two paragraphs, and a check.",
  note: "From B1 on, explanations are in simple Spanish with one short English note per new rule. Answer comprehension questions in Spanish or English. Open writing is checked by its target elements; the narrative rubric is still pending. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
