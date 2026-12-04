// Unit 72 — Refranes y expresiones (Course C1.2, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §3, Unidad 72 (U72.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// No new grammar code: the sayings and idioms are catalogue senses, so each
// activity's concept is the saying itself. The ten sayings are general in
// the Spanish-speaking world; me cayó el veinte, dar atole con el dedo,
// estar como agua para chocolate, estar hasta el gorro, la mera mera and
// jitomate are Mexican [V]. Close variants of a saying (más vale tarde que
// jamás, ciento volando, el que mucho abarca) are accepted with a note.
// The family, the magazine and the messages are invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { RUBRIC_NOTE_C1, interpret } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_72_CONTENT_KEY = "sobremesa-lesson-content-u72";

/** Catalogue senses practised in this unit. */
const CARD = {
  refran: "v-refran",
  fraseHecha: "v-frase-hecha",
  tarde: "avanzado-refranes-mexicanos-mas-vale-tarde-que-nunca",
  camaron: "avanzado-refranes-mexicanos-camaron-que-se-duerme-se-lo-lleva-la-corri",
  noHayMal: "avanzado-refranes-mexicanos-no-hay-mal-que-por-bien-no-venga",
  malTiempo: "avanzado-refranes-mexicanos-al-mal-tiempo-buena-cara",
  dime: "avanzado-refranes-mexicanos-dime-con-quien-andas-y-te-dire-quien-eres",
  abarca: "avanzado-refranes-mexicanos-quien-mucho-abarca-poco-aprieta",
  caballo: "avanzado-refranes-mexicanos-a-caballo-regalado-no-se-le-ve-el-colmillo",
  pajaro: "avanzado-refranes-mexicanos-mas-vale-pajaro-en-mano-que-cien-volando",
  dicho: "avanzado-refranes-mexicanos-del-dicho-al-hecho-hay-mucho-trecho",
  fama: "avanzado-refranes-mexicanos-cria-fama-y-echate-a-dormir",
  pelos: "avanzado-modismos-no-tener-pelos-en-la-lengua",
  mano: "avanzado-modismos-echar-la-mano",
  ojo: "avanzado-modismos-costar-un-ojo-de-la-cara",
  pelo: "avanzado-modismos-tomar-el-pelo",
  codos: "v-hablar-hasta-por-los-codos",
  gorro: "avanzado-modismos-estar-hasta-el-gorro",
  pata: "avanzado-modismos-meter-la-pata",
  veinte: "avanzado-expresiones-naturales-ya-me-cayo-el-veinte",
  chocolate: "v-como-agua-para-chocolate",
  pan: "avanzado-modismos-ser-pan-comido",
  comino: "v-importar-un-comino",
  atole: "v-dar-atole-con-el-dedo",
  jitomate: "v-rojo-como-un-jitomate",
  mera: "v-la-mera-mera",
  pilas: "avanzado-modismos-ponerse-las-pilas",
};

// ---------------------------------------------------------------------------
// Shared patterns and feedback

/** The ten sayings of L01, as patterns (first half or recognisable core). */
const SAYINGS = [
  "m[aá]s vale tarde que (nunca|jam[aá]s)",
  "camar[oó]n que se duerme",
  "no hay mal que por bien no venga",
  "al mal tiempo,? buena cara",
  "dime con qui[eé]n andas",
  "(el|quien) que mucho abarca|quien mucho abarca",
  "a caballo regalado",
  "m[aá]s vale p[aá]jaro en mano",
  "del dicho al hecho",
  "cr[ií]a fama",
];
const SAYING = `(${SAYINGS.join("|")})`;
/** The idioms of L02, as patterns allowing person and tense. */
const IDIOMS = [
  "pelos en la lengua",
  "(ech|ech[aá]|echa|eche|echen|echar)[a-z]* (una|la) mano",
  "(un|los) ojos? de la cara",
  "tom[a-z]+ el pelo|tomando el pelo",
  "hasta por los codos",
  "hasta el gorro",
  "met[a-z]+ la pata|metiendo la pata",
  "(me|te|le|nos|les) (cay[oó]|cae|est[aá] cayendo) el veinte",
  "(como|igual que) agua para chocolate",
  "pan comido",
  "un comino",
  "atole con el dedo",
  "rojo como (un )?(jitomate|tomate)|roja como (un )?(jitomate|tomate)",
  "la mera mera|el mero mero",
  "(pon|puse|pusiste|puso|pusimos|pusieron|ponte|p[oó]nganse|ponerse|ponerte|ponerme|pongas)[a-z]* las pilas",
];
const IDIOM = `(${IDIOMS.join("|")})`;
const literal = (answer: string, feedback: string) => ({ answer, feedback, tag: "refran-literal" });
const altered = (answer: string, feedback: string) => ({ answer, feedback, tag: "refran-alterado" });
const exprAltered = (answer: string, feedback: string) => ({ answer, feedback, tag: "expresion-alterada" });

// ---------------------------------------------------------------------------
// U72.L01 — Refranes

const LIFE_MODEL =
  "El año pasado me quedé sin trabajo y me sentí fatal. Pero por eso empecé a dar clases de inglés en línea, y ahora gano más y trabajo desde casa. No hay mal que por bien no venga.";

const L01: Lesson = {
  id: "U72.L01",
  slug: "u72-l01",
  title: "Refranes",
  profile: "PE",
  minutes: "12–14",
  objective: "Understand and use ten common sayings, including when only the first half is said.",
  version: "1",
  after: ["U71.L04"],
  activities: [
    {
      id: "U72.L01.a01",
      kind: "explain",
      step: 2,
      title: "Diez refranes",
      concepts: [CARD.refran, CARD.tarde, CARD.camaron, CARD.noHayMal, CARD.malTiempo, CARD.dime, CARD.abarca, CARD.caballo, CARD.pajaro, CARD.dicho, CARD.fama],
      blocks: [
        { kind: "text", text: "Un **refrán** resume un consejo o una experiencia. Muchas veces se dice **solo la primera mitad** (*Camarón que se duerme…*) y el otro lo completa." },
        {
          kind: "examples",
          items: [
            { es: "Más vale tarde que nunca.", en: "better late than never" },
            { es: "Camarón que se duerme se lo lleva la corriente.", en: "you snooze, you lose" },
            { es: "No hay mal que por bien no venga.", en: "every cloud has a silver lining" },
            { es: "Al mal tiempo, buena cara.", en: "keep your chin up" },
            { es: "Dime con quién andas y te diré quién eres.", en: "you are the company you keep" },
            { es: "Quien mucho abarca, poco aprieta.", en: "don't bite off more than you can chew" },
            { es: "A caballo regalado no se le ve el colmillo.", en: "don't look a gift horse in the mouth" },
            { es: "Más vale pájaro en mano que cien volando.", en: "a bird in the hand…" },
            { es: "Del dicho al hecho hay mucho trecho.", en: "easier said than done" },
            { es: "Cría fama y échate a dormir.", en: "a reputation sticks" },
          ],
        },
        { kind: "note", text: "**In English:** learn each saying as one block; translated word for word, it means nothing. These ten are used across the Spanish-speaking world. Small variants (*el que mucho abarca, ciento volando*) are common too." },
      ],
    },
    pick("U72.L01.a02", CARD.camaron, "Tu amiga no se inscribió a tiempo al curso gratis y ya no hay lugares. ¿Qué refrán le dices?", ["Camarón que se duerme…", "A caballo regalado…", "Cría fama…"], 0, "She was slow, and lost her place."),
    pick("U72.L01.a03", CARD.noHayMal, "Perdiste el camión, pero en la parada conociste a tu nuevo socio. ¿Qué refrán resume la situación?", ["No hay mal que por bien no venga.", "Del dicho al hecho hay mucho trecho.", "Dime con quién andas…"], 0, "Something bad that brought something good."),
    pick("U72.L01.a04", CARD.abarca, "Tu primo tiene tres trabajos, estudia y entrena para un maratón, y todo le sale a medias. ¿Qué refrán?", ["Quien mucho abarca, poco aprieta.", "Más vale tarde que nunca.", "Al mal tiempo, buena cara."], 0, "Too much at once, nothing done well."),
    write("U72.L01.a05", CARD.dicho, "*Completa* (pista: *mucho t…*): «Del dicho al hecho…»", ["hay mucho trecho"], "*Del dicho al hecho hay mucho trecho*: easier said than done.", { activityType: "GU", step: 4, placeholder: "la segunda mitad" }),
    write("U72.L01.a06", CARD.malTiempo, "*Completa* (pista: *b… c…*): «Al mal tiempo…»", ["buena cara"], "*Al mal tiempo, buena cara.*", { activityType: "GU", step: 4, placeholder: "la segunda mitad" }),
    write("U72.L01.a07", CARD.fama, "*Completa* (pista: *y é… a d…*): «Cría fama…»", ["y échate a dormir", "y echate a dormir"], "*Cría fama y échate a dormir*: once you have a reputation, it sticks.", { activityType: "GU", step: 4, placeholder: "la segunda mitad" }),
    write("U72.L01.a08", CARD.tarde, "*Completa*: «Más vale tarde…»", ["que nunca"], "*Más vale tarde que nunca.*", { placeholder: "la segunda mitad", accepted: [altered("que jamás", "Understood, but the fixed form is *que nunca*.")], wrong: [literal("que temprano", "A saying is a fixed block: *más vale tarde que nunca*.")] }),
    write("U72.L01.a09", CARD.camaron, "*Completa*: «Camarón que se duerme…»", ["se lo lleva la corriente"], "*Camarón que se duerme se lo lleva la corriente.*", { placeholder: "la segunda mitad", accepted: [altered("lo lleva la corriente", "Close: the fixed form is *se lo lleva la corriente*.")] }),
    write("U72.L01.a10", CARD.dime, "*Completa*: «Dime con quién andas…»", ["y te diré quién eres"], "*Dime con quién andas y te diré quién eres.*", { placeholder: "la segunda mitad" }),
    write("U72.L01.a11", CARD.caballo, "*Completa*: «A caballo regalado…»", ["no se le ve el colmillo", "no se le mira el colmillo", "no se le ve colmillo"], "*A caballo regalado no se le ve el colmillo*: don't criticise a gift.", { placeholder: "la segunda mitad", wrong: [literal("no se le mira la boca", "That's the English image: in Spanish, *no se le ve el colmillo*.")] }),
    write("U72.L01.a12", CARD.pajaro, "*Completa*: «Más vale pájaro en mano…»", ["que cien volando"], "*Más vale pájaro en mano que cien volando.*", { placeholder: "la segunda mitad", accepted: [altered("que ciento volando", "Also heard: *ciento volando*. The common form in Mexico is *cien volando*."), altered("que dos volando", "Close: the saying says *cien volando*.")] }),
    write("U72.L01.a13", CARD.abarca, "*Completa*: «Quien mucho abarca…»", ["poco aprieta"], "*Quien mucho abarca, poco aprieta.*", { placeholder: "la segunda mitad" }),
    own(
      "U72.L01.a14",
      CARD.dicho,
      "*Explica* con tus palabras qué quiere decir «Del dicho al hecho hay mucho trecho» y da un ejemplo.",
      "Que es fácil prometer o decir algo, pero hacerlo es mucho más difícil. Por ejemplo, mi vecino dice cada enero que va a correr diario, y nunca sale de su casa.",
      `^${words(12)}(?=.*(decir|dice|promet|hablar|planear|plan|f[aá]cil))(?=.*(hacer|hecho|cumplir|realidad|dif[ií]cil|cuesta))(?=.*(ejemplo|como cuando|una vez|mi |mis |yo ))${PARA}$`,
      "What counts: saying is easy, doing is hard, plus an example of your own.",
      { long: true, wrong: [literal("Que hay mucha distancia entre un dicho y un hecho", "That's the words, not the meaning: it's easy to say, hard to do.")] },
    ),
    own(
      "U72.L01.a15",
      CARD.refran,
      "*Cuenta* una situación de tu vida (3–4 oraciones) que resuma uno de los diez refranes, y termina con el refrán.",
      LIFE_MODEL,
      `^${words(25)}(?=.*${at(SAYING)})${notCopy(LIFE_MODEL)}${PARA}$`,
      "What counts: a situation of your own and one of the ten sayings that fits it.",
      { long: true },
    ),
    wrapup(
      "U72.L01.a16",
      ["Ten sayings as blocks; often only the first half is said.", "Explain the meaning, never the words: *del dicho al hecho* = easier said than done."],
      ["Next: idioms with the body and with food."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U72.L02 — Expresiones con el cuerpo y la comida

const BAD_DAY_MODEL =
  "¡Qué día! En la mañana metí la pata en la junta: le dije a la jefa que su idea era aburrida. Se puso como agua para chocolate. Luego el técnico de la compu me dio atole con el dedo toda la tarde. Y el taxi de regreso me costó un ojo de la cara. Ya estoy hasta el gorro.";

const L02: Lesson = {
  id: "U72.L02",
  slug: "u72-l02",
  title: "Expresiones con el cuerpo y la comida",
  profile: "PE",
  minutes: "12–14",
  objective: "Understand and use common idioms with parts of the body and with food, with their region and register.",
  version: "1",
  after: ["U72.L01"],
  activities: [
    {
      id: "U72.L02.a01",
      kind: "explain",
      step: 2,
      title: "El cuerpo y la cocina",
      concepts: [CARD.fraseHecha, CARD.pelos, CARD.mano, CARD.ojo, CARD.pelo, CARD.codos, CARD.pata, CARD.veinte, CARD.chocolate, CARD.pan, CARD.comino, CARD.atole, CARD.jitomate, CARD.gorro, CARD.mera],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "no tener pelos en la lengua", en: "to say what you think, bluntly" },
            { es: "echar la mano", en: "to lend a hand" },
            { es: "costar un ojo de la cara", en: "to cost an arm and a leg" },
            { es: "tomar el pelo", en: "to pull someone's leg" },
            { es: "hablar hasta por los codos", en: "to talk nonstop" },
            { es: "meter la pata", en: "to put your foot in it" },
            { es: "me cayó el veinte", en: "it finally clicked (MX)" },
            { es: "estar como agua para chocolate", en: "to be boiling mad (MX)" },
            { es: "ser pan comido", en: "to be a piece of cake" },
            { es: "importar un comino", en: "not to care at all (blunt)" },
            { es: "dar atole con el dedo", en: "to string someone along (MX)" },
            { es: "ponerse rojo como un jitomate", en: "to go red as a beetroot (MX: jitomate)" },
          ],
        },
        { kind: "text", text: "Para reconocer: ***estar hasta el gorro*** (harto, MX, coloquial) y ***la mera mera*** (quien manda, MX, coloquial)." },
        { kind: "note", text: "**In English:** the expression is fixed: *me cayó el veinte*, never *el diez*. Mexican ones are marked [V]. Colloquial ones (*hasta el gorro, me importa un comino*) are for friends, not clients." },
      ],
    },
    pick("U72.L02.a02", CARD.veinte, "«Hasta que vi el mapa, me cayó el veinte.» ¿Qué significa?", ["Por fin entendí.", "Se me cayó una moneda.", "Me enojé mucho."], 0, "*Me cayó el veinte*: it finally clicked (from old pay phones)."),
    pick("U72.L02.a03", CARD.atole, "«Le pedí ayuda al técnico y me dio atole con el dedo.» ¿Qué hizo el técnico?", ["Me prometió cosas y no hizo nada.", "Me invitó un atole.", "Me ayudó rapidísimo."], 0, "*Dar atole con el dedo*: to string someone along with promises."),
    pick("U72.L02.a04", CARD.pelos, "«Mi abuela no tiene pelos en la lengua.» ¿Cómo es?", ["Dice lo que piensa, sin suavizarlo.", "No le gusta hablar.", "Habla muy bajito."], 0, "Blunt: she says what she thinks."),
    write("U72.L02.a05", CARD.pan, "*Completa* (fácil): «El examen fue ___.»", ["pan comido"], "*Ser pan comido*: a piece of cake.", { placeholder: "la expresión", wrong: [literal("un pedazo de pastel", "That's the English image: in Spanish, *pan comido*.")] }),
    write("U72.L02.a06", CARD.ojo, "*Completa* (carísimo): «El boleto de avión me costó ___.»", ["un ojo de la cara"], "*Costar un ojo de la cara.*", { placeholder: "la expresión", wrong: [literal("un brazo y una pierna", "That's the English image: in Spanish, *un ojo de la cara*.")] }),
    write("U72.L02.a07", CARD.veinte, "*Completa* (entendí de pronto): «Ah, ¡ya me cayó ___!»", ["el veinte"], "*Ya me cayó el veinte* (MX).", { placeholder: "la expresión", wrong: [exprAltered("el diez", "Fixed: *el veinte*, never *el diez*.")] }),
    write("U72.L02.a08", CARD.pelo, "*Completa* (bromeando): «No es cierto, ¡me estás ___!»", ["tomando el pelo"], "*Tomar el pelo*: to pull someone's leg.", { placeholder: "la expresión", wrong: [literal("jalando la pierna", "That's the English image: *tomando el pelo*.")] }),
    write("U72.L02.a09", CARD.codos, "*Completa* (no para de hablar): «Mi compañero de asiento habló hasta ___.»", ["por los codos"], "*Hablar hasta por los codos.*", { placeholder: "la expresión" }),
    write("U72.L02.a10", CARD.chocolate, "*Completa* (furiosa): «Cuando vio el coche rayado, se puso como ___.»", ["agua para chocolate"], "*Estar / ponerse como agua para chocolate* (MX).", { placeholder: "la expresión" }),
    own("U72.L02.a11", CARD.pata, "*Reescribe* con una expresión: «Cometí un error: le conté a Ana lo de su fiesta sorpresa.»", "Metí la pata: le conté a Ana lo de su fiesta sorpresa.", `^(?=.*met[ií] la pata)(?=.*(ana|fiesta|sorpresa))${PARA}$`, "*Meter la pata.*", { long: true, activityType: "TS", step: 5 }),
    own("U72.L02.a12", CARD.mano, "*Reescribe* con una expresión: «¿Me ayudas con la mudanza el sábado?»", "¿Me echas la mano con la mudanza el sábado?", `^(?=.*(echas|echar[ií]as|echarme|eches|echa) (una|la) mano)(?=.*mudanza)${PARA}$`, "*Echar la mano.*", { long: true, activityType: "TS", step: 5 }),
    own("U72.L02.a13", CARD.comino, "*Reescribe* con una expresión (a un amigo): «No me interesa nada lo que opine.»", "Me importa un comino lo que opine.", `^(?=.*(me|nos) importa un comino)${PARA}$`, "*Importar un comino*: blunt, for friends.", { long: true, activityType: "TS", step: 5 }),
    own("U72.L02.a14", CARD.jitomate, "*Reescribe* con una expresión: «Cuando le cantaron las mañanitas, le dio mucha vergüenza.»", "Cuando le cantaron las mañanitas, se puso rojo como un jitomate.", `^(?=.*(puso|pone) roj[oa] como (un )?(jitomate|tomate))${PARA}$`, "*Ponerse rojo como un jitomate* (MX; *tomate* elsewhere).", { long: true, activityType: "TS", step: 5 }),
    own(
      "U72.L02.a15",
      CARD.fraseHecha,
      "*Cuéntale* a un amigo un mal día, con al menos tres expresiones de la lección.",
      BAD_DAY_MODEL,
      `^${words(30)}${times(3, IDIOM)}${notCopy(BAD_DAY_MODEL)}${PARA}$`,
      "What counts: a bad day told to a friend, with three idioms used correctly (*metí la pata, me costó un ojo de la cara, estoy hasta el gorro…*).",
      { long: true },
    ),
    wrapup(
      "U72.L02.a16",
      ["Body and food idioms are fixed: *me cayó el veinte*, *pan comido*, *un ojo de la cara*.", "Mexican ones are marked; colloquial ones are for friends."],
      ["Next: sayings and idioms in a real conversation."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U72.L03 — En contexto

const SOBREMESA =
  "[Sobremesa del domingo en casa de doña Chayo. Su nieto Diego acaba de contar que dejó su trabajo en el banco para abrir una cafetería.] DOÑA CHAYO: ¿Una cafetería? Ay, mijo… del dicho al hecho… TÍO RAÚL: Yo nomás digo que más vale pájaro en mano. En el banco tenías seguro, aguinaldo, todo. DIEGO: Pero estaba hasta el gorro, tío. Diez horas diarias viendo números. PRIMA ANDREA: Pues a mí me parece padrísimo. Diego siempre ha sido bien trabajador. Cría fama… DOÑA CHAYO: Sí, sí, trabajador sí es. Pero el café en esta colonia… hay tres en la misma cuadra. DIEGO: Por eso el mío va a ser diferente, abuela: con pan de la panadería de don Memo. TÍO RAÚL: ¡Uy! Don Memo habla hasta por los codos. Vas a tener clientes, pero nadie se va a ir nunca. [Todos se ríen.] DOÑA CHAYO: Bueno, mijo. Si ya lo decidiste, al mal tiempo, buena cara. Y ahí me guardas una mesa. TÍO RAÚL: [a Diego, en voz baja] Y si te va mal, en el banco siempre hay vacantes, ¿eh?";
const SOBREMESA_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion: la sobremesa del domingo", es: SOBREMESA }] };
const MAGAZINE =
  "Vida Diaria · Consejos para empezar el año. Todos escribimos propósitos en enero, pero del dicho al hecho hay mucho trecho. Por eso, elige pocos: quien mucho abarca, poco aprieta. Si fallas una semana, al mal tiempo, buena cara: más vale tarde que nunca. Y cuidado con las amistades que te desaniman; ya sabes, dime con quién andas…";
const MAGAZINE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Revista «Vida Diaria» (inventada)", es: MAGAZINE }] };
const FAMILY_SUMMARY = "A la abuela y al tío les preocupa que Diego deje un trabajo seguro por un negocio que puede fallar. Su prima lo apoya porque cree que es muy trabajador, y al final la abuela acepta la decisión.";

const L03: Lesson = {
  id: "U72.L03",
  slug: "u72-l03",
  title: "En contexto",
  profile: "CO",
  minutes: "12–14",
  objective: "Recognise sayings and idioms in a conversation and a short text, including sayings cut in half.",
  version: "1",
  after: ["U72.L02"],
  activities: [
    {
      id: "U72.L03.a01",
      kind: "explain",
      step: 3,
      title: "Refranes cortados",
      concepts: [CARD.refran, CARD.dicho, CARD.pajaro, CARD.fama, CARD.malTiempo, CARD.gorro, CARD.codos],
      blocks: [
        { kind: "text", text: "En la conversación, los refranes **se cortan** (*del dicho al hecho…*), se cambian o se dicen **con ironía** (*Más vale tarde que nunca, ¿verdad?* a alguien que llega tarde). Completa mentalmente la mitad que falta." },
        { kind: "note", text: "**In English:** a half saying carries the whole meaning. The family and the magazine are invented; the scene is read until its audio is reviewed." },
      ],
    },
    pick("U72.L03.a02", CARD.dicho, "La abuela dice «del dicho al hecho…». ¿Qué falta?", ["…hay mucho trecho.", "…no hay mal."], 0, "*Del dicho al hecho hay mucho trecho.*", { scene: SOBREMESA_BLOCK }),
    pick("U72.L03.a03", CARD.fama, "Andrea dice «Cría fama…». ¿Qué quiere decir?", ["Diego tiene fama de trabajador, y esa fama le va a ayudar.", "Diego duerme mucho."], 0, "*Cría fama y échate a dormir*: his good reputation works for him.", { scene: SOBREMESA_BLOCK }),
    pick("U72.L03.a04", CARD.refran, "En la revista, ¿cuántos refranes hay?", ["Cinco", "Dos", "Ocho"], 0, "*Del dicho al hecho, quien mucho abarca, al mal tiempo, más vale tarde, dime con quién andas.*", { scene: MAGAZINE_BLOCK }),
    interpret("U72.L03.a05", CARD.dicho, "*Lee la sobremesa*. ¿Qué opina la abuela del plan de Diego al principio? ¿Qué quiere decir con «del dicho al hecho»?", SOBREMESA_BLOCK, ["(duda|doubt|no (est[aá] )?segur|not sure|preocup|worr|dif[ií]cil|hard|f[aá]cil (decir|de decir)|easy to say|esc[eé]ptic|skeptic)"], "Duda: piensa que es fácil decir que vas a abrir una cafetería, pero difícil hacerlo funcionar.", "She doubts it: easier said than done."),
    interpret("U72.L03.a06", CARD.pajaro, "¿Qué piensa el tío Raúl, y con qué refrán lo dice?", SOBREMESA_BLOCK, ["(p[aá]jaro|bird)", "(seguro|safe|secure|banco|bank|trabajo|job|no (debi|deber)|shouldn.t|arriesg|risk|mejor (lo que|el que) ten)"], "Que Diego no debió dejar un trabajo seguro: «más vale pájaro en mano que cien volando».", "Keep the safe job: *más vale pájaro en mano*."),
    interpret("U72.L03.a07", CARD.fama, "¿Quién defiende a Diego, y con qué refrán?", SOBREMESA_BLOCK, ["(andrea|prima|cousin)", "(fama|reputation|cr[ií]a)"], "Su prima Andrea, con «cría fama y échate a dormir»: tiene fama de trabajador.", "Andrea: *cría fama…*"),
    interpret("U72.L03.a08", CARD.codos, "¿Por qué se ríen todos con lo de don Memo?", SOBREMESA_BLOCK, ["(habla|talk|platica|chat)", "(mucho|tanto|a lot|so much|nonstop|no (para|se calla)|nadie se va|nunca se (va|van)|nobody (will )?(ever )?leave|codos)"], "Porque don Memo habla tanto que los clientes nunca se van a poder ir.", "Don Memo talks so much nobody will ever leave."),
    interpret("U72.L03.a09", CARD.malTiempo, "Al final, ¿qué decide la abuela? ¿Y qué insinúa el tío con «en el banco siempre hay vacantes»?", SOBREMESA_BLOCK, ["(acept|apoy|support|accept|buena cara|mesa|table)", "(fall|fail|mal|wrong|no (le )?va a (ir bien|funcionar)|won.t work|regres|go back|vuelva|duda|doubt|no (le )?cree)"], "La abuela acepta y lo apoya; el tío insinúa que cree que le va a ir mal y tendrá que regresar al banco.", "Grandma accepts it; the uncle hints he expects Diego to fail."),
    own(
      "U72.L03.a10",
      CARD.refran,
      "*Resume* la opinión de la familia en dos oraciones, **sin refranes ni expresiones**.",
      FAMILY_SUMMARY,
      `^${words(18)}(?=.*diego)(?=.*(abuela|t[ií]o|familia))(?=.*(preocup|dud|segur|arriesg|riesgo|no (est[aá]n )?de acuerdo|miedo))(?=.*(apoy|prima|andrea|acept|trabajador))(?!.*${at(SAYING)})(?!.*${at(IDIOM)})${notCopy(FAMILY_SUMMARY)}${PARA}$`,
      "What counts: the doubts, the support and the outcome, in plain words: no sayings, no idioms.",
      { long: true, scene: SOBREMESA_BLOCK },
    ),
    wrapup(
      "U72.L03.a11",
      ["Sayings are cut in half (*del dicho al hecho…*) and still carry their meaning.", "A saying can be advice, a doubt, or a dig, depending on who says it."],
      ["Next: when a saying fits, and when it doesn't."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U72.L04 — Usarlos bien

const FRIEND = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Mensaje de un amigo", es }] });
const ADVICE_MODEL =
  "Ay, Pablo, ya sé que estás muerto de estrés, pero te lo digo con cariño: camarón que se duerme se lo lleva la corriente. Te quedan tres días para entregar la tesis y apenas llevas la mitad. Mi consejo: apaga el celular, haz una lista de lo que falta y avanza un capítulo por día. Si necesitas, yo te echo la mano con la bibliografía el jueves. Ya verás que sí sale, pero tienes que ponerte las pilas desde hoy. Y para la próxima, empieza antes.";

const L04: Lesson = {
  id: "U72.L04",
  slug: "u72-l04",
  title: "Usarlos bien",
  profile: "ES",
  minutes: "12–14",
  objective: "Use sayings and idioms at the right moment and in the right register, without overdoing it.",
  version: "1",
  after: ["U72.L03"],
  activities: [
    {
      id: "U72.L04.a01",
      kind: "explain",
      step: 4,
      title: "Uno es natural; tres, forzado",
      concepts: [CARD.refran, CARD.fraseHecha, CARD.pilas],
      blocks: [
        { kind: "text", text: "**Uno por mensaje** es natural; tres, forzado. **En lo formal, casi ninguno.** Con personas mayores, los refranes caen bien; con un cliente, no." },
        {
          kind: "examples",
          items: [
            { es: "A un amigo: Ánimo, ya merito acabas. Al mal tiempo, buena cara.", en: "a saying fits" },
            { es: "A un cliente: Lamentamos el retraso; su pedido llegará el lunes.", en: "no saying, no idiom" },
          ],
        },
        { kind: "note", text: `**In English:** *estar hasta el gorro* or *me importa un comino* to a client is the classic mistake. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U72.L04.a02", CARD.refran, "Escribes un correo a un cliente para disculparte por un retraso. ¿Conviene un refrán?", ["No: en lo formal, casi ninguno.", "Sí: más vale tarde que nunca."], 0, "To a client, *más vale tarde que nunca* sounds like you don't care.", { wrong: { 1: { feedback: "To a client it sounds flippant: no sayings in a formal apology.", tag: "refran-contexto" } } }),
    pick("U72.L04.a03", CARD.refran, "Tu abuelo te cuenta que perdió el camión pero se encontró a un viejo amigo. ¿Conviene un refrán?", ["Sí: no hay mal que por bien no venga.", "No, nunca."], 0, "With older people, sayings land well."),
    pick("U72.L04.a04", CARD.gorro, "Tu jefe pregunta cómo vas con el proyecto. ¿Qué contestas?", ["Voy bien, aunque con mucho trabajo esta semana.", "Estoy hasta el gorro."], 0, "*Hasta el gorro* is colloquial: not for your boss.", { wrong: { 1: { feedback: "*Estar hasta el gorro* is colloquial: with your boss, *con mucho trabajo*.", tag: "expresion-registro" } } }),
    own("U72.L04.a05", CARD.refran, "*Contesta* con un refrán o una expresión adecuada.", "¡Más vale tarde que nunca! Felicidades, de verdad.", `^(?=.*(${SAYING}|${IDIOM}))${PARA}$`, "What counts: a saying or idiom that fits (*más vale tarde que nunca*).", { long: true, scene: FRIEND("Por fin terminé la prepa a los 35 años 🎓") }),
    own("U72.L04.a06", CARD.refran, "*Contesta* con un refrán o una expresión adecuada.", "Al mal tiempo, buena cara. Ya verás que encuentras otro mejor.", `^(?=.*(${SAYING}|${IDIOM}))${PARA}$`, "What counts: a saying or idiom that fits (*al mal tiempo, buena cara; no hay mal que por bien no venga*).", { long: true, scene: FRIEND("Me corrieron del trabajo hoy 😞") }),
    own("U72.L04.a07", CARD.refran, "*Contesta* con un refrán o una expresión adecuada.", "Quien mucho abarca, poco aprieta. Escoge una y hazla bien.", `^(?=.*(${SAYING}|${IDIOM}))${PARA}$`, "What counts: a saying or idiom that fits (*quien mucho abarca, poco aprieta*).", { long: true, scene: FRIEND("Me inscribí a inglés, a natación, a guitarra y a un diplomado. ¡Este año sí!") }),
    own("U72.L04.a08", CARD.refran, "*Contesta* con un refrán o una expresión adecuada.", "¡Ya te cayó el veinte! Más vale tarde que nunca.", `^(?=.*(${SAYING}|${IDIOM}))${PARA}$`, "What counts: a saying or idiom that fits (*¡ya te cayó el veinte!*).", { long: true, scene: FRIEND("Apenas entendí por qué mi novia se enojó la semana pasada…") }),
    own(
      "U72.L04.a09",
      CARD.pilas,
      "*Escribe* un consejo (80–120 palabras) a un amigo que dejó todo para el último momento: un refrán y una expresión, no más de tres en total.",
      ADVICE_MODEL,
      `^${words(80)}(?!(\\S+\\s+){125})(?=.*${at(SAYING)})(?=.*${at(IDIOM)})(?!(.*?${at(`(${SAYING}|${IDIOM})`)}){4})${notCopy(ADVICE_MODEL)}${PARA}$`,
      "What counts: 80–120 words, one saying and one idiom (three at most), and real advice.",
      { long: true },
    ),
    wrapup(
      "U72.L04.a10",
      ["One saying per message is natural; three is forced.", "Formal writing and clients: none. Older people: they land well."],
      ["Next: the Unit 72 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U72.L05 — Comprobación de la Unidad 72

const COWORKER: Block = { kind: "dialogue", lines: [{ who: "Mensaje de tu compañera Hana", es: "Me ofrecieron un ascenso, pero en otra ciudad. Me da miedo, porque aquí ya estoy bien y allá no conozco a nadie. ¿Tú qué harías?" }] };
const REPLY_MODEL = "Uy, Hana, qué decisión. Yo lo pensaría bien, pero camarón que se duerme se lo lleva la corriente: esas oportunidades no llegan dos veces. Y si no te gusta, siempre puedes regresar.";

const L05: Lesson = {
  id: "U72.L05",
  slug: "u72-l05",
  title: "Comprobación de la Unidad 72",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, on your own, that you can complete, use and explain sayings and idioms, at the right moment.",
  version: "1",
  after: ["U72.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U72.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 72",
      concepts: [],
      blocks: [
        { kind: "text", text: "Cuatro partes, sin ayudas: **1)** completar refranes; **2)** expresiones en contexto; **3)** explicar un refrán; **4)** contestar un mensaje con un refrán. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    write("U72.L05.a02", CARD.noHayMal, "*Completa*: «No hay mal…»", ["que por bien no venga"], "*No hay mal que por bien no venga.*", { placeholder: "la segunda mitad" }),
    write("U72.L05.a03", CARD.dicho, "*Completa*: «Del dicho al hecho…»", ["hay mucho trecho"], "*Del dicho al hecho hay mucho trecho.*", { placeholder: "la segunda mitad" }),
    write("U72.L05.a04", CARD.caballo, "*Completa*: «A caballo regalado…»", ["no se le ve el colmillo", "no se le mira el colmillo", "no se le ve colmillo"], "*A caballo regalado no se le ve el colmillo.*", { placeholder: "la segunda mitad", wrong: [literal("no se le mira la boca", "That's the English image: *no se le ve el colmillo*.")] }),
    write("U72.L05.a05", CARD.fama, "*Completa*: «Cría fama…»", ["y échate a dormir", "y echate a dormir"], "*Cría fama y échate a dormir.*", { placeholder: "la segunda mitad" }),
    write("U72.L05.a06", CARD.veinte, "*Completa*: «Le expliqué tres veces y por fin le cayó ___.»", ["el veinte"], "*Le cayó el veinte.*", { placeholder: "la expresión", wrong: [exprAltered("el diez", "Fixed: *el veinte*.")] }),
    write("U72.L05.a07", CARD.atole, "*Completa*: «El casero promete arreglar la fuga cada semana; nos está dando atole ___.»", ["con el dedo"], "*Dar atole con el dedo* (MX).", { placeholder: "la expresión" }),
    write("U72.L05.a08", CARD.ojo, "*Completa*: «La reparación del coche nos costó un ojo ___.»", ["de la cara"], "*Costar un ojo de la cara.*", { placeholder: "la expresión" }),
    write("U72.L05.a09", CARD.pata, "*Completa*: «Le pregunté a la señora para cuándo era el bebé, y no estaba embarazada. ¡Qué manera de meter ___!»", ["la pata"], "*Meter la pata.*", { placeholder: "la expresión" }),
    own(
      "U72.L05.a10",
      CARD.abarca,
      "*Explica* con tus palabras «Quien mucho abarca, poco aprieta».",
      "Que si intentas hacer demasiadas cosas a la vez, no haces ninguna bien.",
      `^${words(8)}(?=.*(mucho|demasiad|muchas cosas|todo|varias))(?=.*(bien|nada|ninguna|poco|mal|a medias|no (termin|logr)))${PARA}$`,
      "What counts: too many things at once, none done well.",
      { long: true, wrong: [literal("Que quien abraza mucho, aprieta poco", "That's the words, not the meaning.")] },
    ),
    own(
      "U72.L05.a11",
      CARD.malTiempo,
      "*Explica* con tus palabras «Al mal tiempo, buena cara».",
      "Que cuando las cosas van mal, hay que mantener una actitud positiva.",
      `^${words(8)}(?=.*(mal|dif[ií]cil|problema|malas|crisis))(?=.*(positiv|ánimo|animo|sonre[ií]r|buena actitud|optimis|no (te )?desanim|aguantar|buen humor|actitud))${PARA}$`,
      "What counts: when things go badly, keep a good attitude.",
      { long: true, wrong: [literal("Que cuando hace mal tiempo hay que poner buena cara", "That's the words: it's about attitude in hard times, not the weather.")] },
    ),
    own(
      "U72.L05.a12",
      CARD.refran,
      "*Contesta* a Hana con un refrán adecuado y tu consejo (2–4 oraciones).",
      REPLY_MODEL,
      `^${words(15)}(?=.*${at(SAYING)})(?!(.*?${at(`(${SAYING}|${IDIOM})`)}){4})${notCopy(REPLY_MODEL)}${PARA}$`,
      "What counts: a saying that fits (*camarón que se duerme…, más vale pájaro en mano…*), your advice, and not more than three sayings or idioms.",
      { long: true, scene: COWORKER },
    ),
    wrapup(
      "U72.L05.a13",
      ["Unit 72 check done: completing, explaining and using sayings and idioms, at the right moment.", "Anything to reinforce comes back in your reviews."],
      ["Next: changing register, from the chat to the formal letter."],
    ),
  ],
};

export const UNIT_72: Unit = {
  id: "U72",
  slug: "u72",
  number: 72,
  level: "c1",
  course: "C1.2",
  title: "Refranes y expresiones",
  english: "Sayings and idioms",
  purpose:
    "Understand and use ten common sayings and a dozen body and food idioms, explain what they mean, and know when one fits and when it sounds forced.",
  note: "Me cayó el veinte, dar atole con el dedo, estar como agua para chocolate, estar hasta el gorro, la mera mera and jitomate are Mexican; the ten sayings are used across the Spanish-speaking world. The family, the magazine and the messages are invented.",
  lessons: [L01, L02, L03, L04, L05],
};
