// Journal prompts (Blueprint §10.3; Tarjeta 02 §15): one per unit, using only
// what that unit and the ones before it teach. Pre-A1 prompts stay at word
// and phrase level (C05-M1: productive grammar starts in A1); A1 prompts ask
// for sentences and short texts. No word counts and no daily requirement:
// a prompt is an idea, and a free entry is always fine.
//
// Server-only like the rest of the curriculum: pages get prompts from the
// journal server functions.

export interface JournalPrompt {
  /** Stable id stored with an entry, e.g. J.U06. */
  id: string;
  /** Unit id it belongs to, e.g. U06. */
  unit: string;
  /** A short Spanish title. */
  title: string;
  /** The idea, in English with the Spanish in *italics*. */
  prompt: string;
  /** Things to try using (shown as a short list, never required). */
  tryToUse: string[];
  /** How the text box starts out (placeholder only). */
  placeholder: string;
}

export const JOURNAL_PROMPTS: JournalPrompt[] = [
  {
    id: "J.U01",
    unit: "U01",
    title: "Nombres",
    prompt: "Write your name and the names of a few people close to you, each with a capital letter. If you like, spell one the Spanish way: *Ana: a, ene, a*.",
    tryToUse: ["A capital letter at the start of each name", "*ñ* if a name has one"],
    placeholder: "Ana, Luis…",
  },
  {
    id: "J.U02",
    unit: "U02",
    title: "Palabras que ya puedo leer",
    prompt: "Write some Spanish words you can read now. Words from Mexico are welcome: *taco, mole, Xochimilco*. Say each one quietly as you write it.",
    tryToUse: ["A word with *rr*, *ll* or *ñ*", "A Mexican word with *x* or *tl*"],
    placeholder: "taco, perro…",
  },
  {
    id: "J.U03",
    unit: "U03",
    title: "Saludos",
    prompt: "Write the greeting that fits right now, and the one you'd use later today: *Buenos días… Buenas noches.* Add how you'd ask someone to say it again.",
    tryToUse: ["*buenos días, buenas tardes, buenas noches*", "*¿Mande?* or *Más despacio, por favor*"],
    placeholder: "Buenas tardes…",
  },
  {
    id: "J.U04",
    unit: "U04",
    title: "Palabras con tilde",
    prompt: "Write a few words you know with an accent mark (*café, papá, México*) and a few without. Say each one and listen for the strong syllable.",
    tryToUse: ["*á, é, í, ó, ú*", "A word whose strong syllable is the last one"],
    placeholder: "café, mesa…",
  },
  {
    id: "J.U05",
    unit: "U05",
    title: "Mi lista",
    prompt: "Write a short shopping list in Spanish for this week at the market: *pan, leche, queso, tomates…*",
    tryToUse: ["Words you've read in the lessons", "Accent marks where they go"],
    placeholder: "pan, leche…",
  },
  {
    id: "J.U06",
    unit: "U06",
    title: "Lo que hay a mi alrededor",
    prompt: "Name things around you right now, each with its *el* or *la*: *la mesa, el café, la ventana…* Add a colour or a number if you know it.",
    tryToUse: ["*el* or *la* with each word", "A colour or a number up to ten"],
    placeholder: "la mesa…",
  },
  {
    id: "J.U07",
    unit: "U07",
    title: "Cosas y acciones",
    prompt: "Write some words from your day in two short lists: things (*el café, la casa*) and actions (*comer, trabajar*). Join two of them with *y*.",
    tryToUse: ["Words that name and words of action", "*y* to join two words"],
    placeholder: "el café y el pan…",
  },
  {
    id: "J.U08",
    unit: "U08",
    title: "Una y muchas",
    prompt: "Look around and write what you see, one and more than one: *una silla, dos sillas; un libro, tres libros*.",
    tryToUse: ["*un / una*, *el / la*", "Plurals with *-s* or *-es*"],
    placeholder: "una silla, dos sillas…",
  },
  {
    id: "J.U09",
    unit: "U09",
    title: "¿Cómo es?",
    prompt: "Describe a few things or places you know with a word that describes them: *la casa pequeña, el café caliente, las calles bonitas*.",
    tryToUse: ["The describing word after the noun", "Endings that match: *-o / -a*, and *-s* for more than one"],
    placeholder: "la casa pequeña…",
  },
  {
    id: "J.U10",
    unit: "U10",
    title: "Yo",
    prompt: "Write a few sentences about yourself: *Me llamo… Soy de… Vivo en… Trabajo en… Hablo…*",
    tryToUse: ["Verbs with *yo*: *soy, vivo, trabajo, hablo, como*", "*no* before the verb for something you don't do"],
    placeholder: "Me llamo…",
  },
  {
    id: "J.U11",
    unit: "U11",
    title: "Mi colonia",
    prompt: "Describe your neighbourhood (*tu colonia*) or your kitchen: what there is and where things are. *En mi colonia hay una farmacia. La tienda está cerca.*",
    tryToUse: ["*hay* for what there is", "*está* for where something is", "*mi / mis*"],
    placeholder: "En mi colonia hay…",
  },
  {
    id: "J.U12",
    unit: "U12",
    title: "Te presento",
    prompt: "Introduce yourself to someone new: who you are, where you live, what you do, something you like, and a plan. Open with *¡Hola!* and close with *¡Saludos!*",
    tryToUse: ["*y, pero, porque* to join ideas", "*me gusta* + something you like", "*voy a* + a verb for a plan"],
    placeholder: "¡Hola! …",
  },
  {
    id: "J.U13",
    unit: "U13",
    title: "Un lugar que me gusta",
    prompt: "Write to a friend about a place you like to eat or shop: where it is, what there is, and when you go. Ask them a question.",
    tryToUse: ["*hay* and *está*", "A question with *¿ ?*: *¿Quieres ir?*"],
    placeholder: "Me gusta…",
  },
  {
    id: "J.U14",
    unit: "U14",
    title: "Mi fin de semana",
    prompt: "What do you usually do at the weekend, and what do you like about it? Put things in order: *primero…, después…, luego…*",
    tryToUse: ["Verbs with *yo*: *me levanto, como, salgo…*", "*primero, después, luego*", "*me gusta(n)*"],
    placeholder: "Los sábados…",
  },
  {
    id: "J.U15",
    unit: "U15",
    title: "Un plan",
    prompt: "Write to a friend about a plan for this weekend: where you're going to go, what you're going to eat, and whether they want to come.",
    tryToUse: ["*voy a / vamos a* + a verb", "*¿Quieres…?* with *tú*", "A greeting and a goodbye for a friend"],
    placeholder: "¡Hola! Este sábado…",
  },
  {
    id: "J.U16",
    unit: "U16",
    title: "Un día normal",
    prompt: "Describe a normal weekday: when you get up, what you do in order, and what you like most about your day.",
    tryToUse: ["Verbs with *me*: *me levanto, me baño, me voy, me acuesto*", "How often: *siempre, a veces, casi nunca*", "A time: *a las siete y media*"],
    placeholder: "Entre semana me levanto…",
  },
  {
    id: "J.U17",
    unit: "U17",
    title: "Lo que puedo y quiero",
    prompt: "This weekend: what you want to do, what you prefer, what you can't do and why. If a friend proposes a plan, how do you answer?",
    tryToUse: ["*quiero, prefiero, puedo, vuelvo* (the boot)", "*es que…* and *¿y si mejor…?*", "*salgo, traigo, hago*"],
    placeholder: "Este fin de semana quiero…",
  },
  {
    id: "J.U18",
    unit: "U18",
    title: "Ahora mismo",
    prompt: "Right now, as you write: where are you, what are you doing, and what are the people around you doing? Then say what you usually do at this time.",
    tryToUse: ["*estoy / está / están* + *-ando, -iendo*", "*leyendo, durmiendo, diciendo*", "The simple present for what you usually do"],
    placeholder: "Ahora mismo estoy…",
  },
  {
    id: "J.U19",
    unit: "U19",
    title: "Dos lugares",
    prompt: "Compare two places you know well: two cities, two neighborhoods or two cafés. Which is bigger, cheaper, calmer? Which one do you like best, and why?",
    tryToUse: ["*más … que, menos … que, tan … como*", "*mejor, peor, mayor, menor*", "*el más …* and one *-ísimo*"],
    placeholder: "Mi barrio es más tranquilo que…",
  },
  {
    id: "J.U20",
    unit: "U20",
    title: "Mi gente",
    prompt: "Introduce three people in your life: who they are to you, how you know them, and what you do together. Is there a celebration coming up?",
    tryToUse: ["*mi compadre, mi vecina, mi cuñado…*", "*conozco a… / sé que…*", "*visito a…*, and *la fiesta es en…*"],
    placeholder: "Mi vecina Ana es…",
  },
  {
    id: "J.U21",
    unit: "U21",
    title: "Ayer",
    prompt: "What did you do yesterday, from morning to night? Then: what have you already done this week, and what not yet?",
    tryToUse: ["*-é, -aste, -ó* and *-í, -iste, -ió*", "*ayer, anoche, en la tarde*", "*ya… / todavía no…*"],
    placeholder: "Ayer me levanté…",
  },
  {
    id: "J.U22",
    unit: "U22",
    title: "El mejor día del año",
    prompt: "The best day of your year so far: what happened, who was there, and why it was so good.",
    tryToUse: ["*fui, fue, tuve, hice, vinieron, trajeron*", "*Primero… Después… Al final…*", "*Fue un día…*"],
    placeholder: "El mejor día del año fue…",
  },
  {
    id: "J.U23",
    unit: "U23",
    title: "Un viaje que recuerdo",
    prompt: "A trip you remember: how long ago it was, how you got there, where you stayed, what the weather was like, and one thing that went wrong.",
    tryToUse: ["*hace… fui a…*", "*llegué, busqué, pagué; pidió, durmió*", "*hizo calor, llovió, estuvo nublado*"],
    placeholder: "Hace dos años fui a…",
  },
  {
    id: "J.U24",
    unit: "U24",
    title: "Cuando era niño/a",
    prompt: "When you were a child: where you lived, what your house and street were like, what you did after school, and one thing that is different now.",
    tryToUse: ["*vivía, jugaba, íbamos, había*", "*Mi casa era… Tenía…*", "*Antes… pero ahora…*"],
    placeholder: "Cuando era niño/a, vivía en…",
  },
  {
    id: "J.U25",
    unit: "U25",
    title: "Una persona importante",
    prompt: "The life of someone important to you: when and where they were born, what they were like as a child, two events with their years, one change, and what they do today.",
    tryToUse: ["*nació en…, se casó, se fue a…*", "*empezó a…, dejó de…*", "*Primero… Después… Unos años más tarde… Al final…*"],
    placeholder: "Mi abuela nació en…",
  },
  {
    id: "J.U26",
    unit: "U26",
    title: "Una compra que salió mal",
    prompt: "Something you bought that went wrong: what it was, where you bought it, what the problem was, and whether you returned or exchanged it.",
    tryToUse: ["*lo compré, la devolví, los cambié*", "*me quedaba chico, no servía*", "*el ticket, la garantía*"],
    placeholder: "Una vez compré…",
  },
  {
    id: "J.U27",
    unit: "U27",
    title: "Un regalo especial",
    prompt: "The best present you ever gave or received: who gave it to whom, why it was special, and what you said.",
    tryToUse: ["*le regalé, me regalaron, nos dieron*", "*le encantó, me quedaba perfecto*", "*para mí, conmigo*"],
    placeholder: "El mejor regalo que me dieron fue…",
  },
  {
    id: "J.U28",
    unit: "U28",
    title: "Mi receta favorita",
    prompt: "A recipe you love: the dish, for how many, the ingredients, the steps, and one tip.",
    tryToUse: ["*corta, mezcla, hierve, ponle, sírvelo*", "*Primero… Luego… Al final…*", "*una pizca, al gusto*"],
    placeholder: "… para cuatro. Necesitas…",
  },
  {
    id: "J.U29",
    unit: "U29",
    title: "Un trámite que hice",
    prompt: "An errand or paperwork you had to do: what it was for, where you went, what you had to bring, and how it went.",
    tryToUse: ["*hay que, tuve que, debes*", "*para sacar…, por la mañana*", "*no me pidieron nada, nadie, tampoco*"],
    placeholder: "Una vez tuve que…",
  },
  {
    id: "J.U30",
    unit: "U30",
    title: "Un correo a alguien que extrañas",
    prompt: "An email to a friend you haven't seen for a while: what you did lately, what it was like, your plans, and two questions for them.",
    tryToUse: ["*Querida…: / Hola, …:*", "*fui, conocí, hacía, voy a*", "*Te extraño. Un abrazo,*"],
    placeholder: "Querida…:",
  },
  {
    id: "J.U31",
    unit: "U31",
    title: "Mi vida en México",
    prompt: "A friend abroad asks how your life is going: what you did last month, what it was like, how things compare with before, and your plans.",
    tryToUse: ["*me cambié, fui, hice, hacía*", "*más … que, mejor que*", "*voy a…, ¿Cuándo vienes?*"],
    placeholder: "¡Hola! El mes pasado…",
  },
  {
    id: "J.U32",
    unit: "U32",
    title: "Un viaje que no olvido",
    prompt: "A trip you'll never forget, in two paragraphs: first the scene (when, where, who with, what it was like), then what happened, with a twist and an ending.",
    tryToUse: ["*era, hacía, había, estaba + -ndo*", "*fuimos, vimos, de repente, resulta que*", "*al final, por fin*"],
    placeholder: "Hace dos años fui a…",
  },
  {
    id: "J.U33",
    unit: "U33",
    title: "Mi vida antes y ahora",
    prompt: "Your life, or your city, before and now: what it used to be like, what you don't do anymore, what's still the same, and what you think of the change.",
    tryToUse: ["*solía…, suelo…*", "*ya no, todavía, sigo + -ndo*", "*más … que, creo que*"],
    placeholder: "Cuando era estudiante, solía…",
  },
  {
    id: "J.U34",
    unit: "U34",
    title: "Algo que nunca he hecho",
    prompt: "Something you've never done and want to do: what it is, why you haven't done it yet, and when or how you'd like to.",
    tryToUse: ["*nunca he…, todavía no he…*", "*he visto, he hecho, he estado*", "*quiero…, me gustaría…, voy a…*"],
    placeholder: "Nunca he…",
  },
  {
    id: "J.U35",
    unit: "U35",
    title: "Una anécdota",
    prompt: "Something funny or unlucky that happened to you: announce it, set the scene, tell the problem and the ending, with two or three lines of dialogue.",
    tryToUse: ["*¿Te conté…? Te va a dar risa*", "*se me olvidó, se me cayó*", "*—¿Qué pasó? —me preguntó.*"],
    placeholder: "¿Te conté lo que me pasó…?",
  },
  {
    id: "J.U36",
    unit: "U36",
    title: "Una noticia de mi barrio",
    prompt: "Something that happened recently where you live, told to a friend: what, where, when, who says so, and what happens next.",
    tryToUse: ["*¿Supiste que…? Fíjate que…*", "*según…, dicen que…*", "*pasó, fue, había, estaba…*"],
    placeholder: "¿Supiste que…?",
  },
  {
    id: "J.U37",
    unit: "U37",
    title: "Dentro de diez años",
    prompt: "Your sure plans for next year, then how you imagine your life in ten years, and a promise to yourself.",
    tryToUse: ["*voy a…, vamos a…*", "*viviré, tendré, haré, seré…*", "*a lo mejor…, seguramente…*"],
    placeholder: "El próximo año voy a…",
  },
  {
    id: "J.U38",
    unit: "U38",
    title: "Un consejo",
    prompt: "A friend's problem, real or made up, and your answer: ask what happened, then give soft advice with a condition.",
    tryToUse: ["*yo que tú…, deberías…, ¿y si…?*", "*si + presente: si le explicas…*", "*podrías, sería mejor…*"],
    placeholder: "Yo que tú…",
  },
  {
    id: "J.U39",
    unit: "U39",
    title: "Mi opinión",
    prompt: "An everyday topic you care about: your opinion, two reasons, something you grant to the other side, and a conclusion.",
    tryToUse: ["*en mi opinión…, creo que…*", "*primero, porque…; además…*", "*es cierto que…; sin embargo…; por eso…*"],
    placeholder: "En mi opinión…",
  },
  {
    id: "J.U40",
    unit: "U40",
    title: "Mi lugar favorito",
    prompt: "A place you love: what it is and where it is, what makes it special, who it suits, and a practical tip.",
    tryToUse: ["*un lugar que…, donde…, lo que más me gusta…*", "*queda a…, llevo… años yendo*", "*te recomiendo…, yo que tú…*"],
    placeholder: "Te recomiendo…",
  },
  {
    id: "J.U41",
    unit: "U41",
    title: "El trabajo de mis sueños",
    prompt: "Your dream job: where it would be, what you would do, who you would work with, and why it would make you happy.",
    tryToUse: ["*sería, trabajaría, me encargaría de…*", "*un lugar donde…, lo que más me gustaría…*", "*porque…, además…*"],
    placeholder: "El trabajo de mis sueños sería…",
  },
  {
    id: "J.U42",
    unit: "U42",
    title: "Mis deseos para este año",
    prompt: "What you hope for this year: for yourself, for the people you love, and for the world.",
    tryToUse: ["*ojalá que…, espero que…*", "*quiero que mi familia…*", "*que sea, que haya, que esté…*"],
    placeholder: "Este año, ojalá que…",
  },
  {
    id: "J.U43",
    unit: "U43",
    title: "Consejos para alguien que llega",
    prompt: "Welcome someone who is moving to your city: what you recommend they do, what is important that they know, and what you ask them not to miss.",
    tryToUse: ["*te recomiendo que…, te sugiero que…*", "*es importante que…, es mejor que…*", "*no dejes de…, ojalá que…*"],
    placeholder: "Bienvenido a mi ciudad. Te recomiendo que…",
  },
  {
    id: "J.U44",
    unit: "U44",
    title: "Esta semana me sentí…",
    prompt: "How you felt this week and why: what made you happy, what worried you or bothered you.",
    tryToUse: ["*me sentí…, estaba…*", "*me da coraje que…, me alegra que…*", "*un poco, bastante, súper*"],
    placeholder: "Esta semana me sentí…",
  },
  {
    id: "J.U45",
    unit: "U45",
    title: "Bienvenidos a mi depa",
    prompt: "House rules for two guests staying at your place: how to get in, what not to do, what matters, and what to do if there's a problem.",
    tryToUse: ["*pídanselas a…, dénselas a…*", "*no dejen…, no hagan…, no se preocupen*", "*es importante que…, si…*"],
    placeholder: "¡Bienvenidos a mi depa!",
  },
  {
    id: "J.U46",
    unit: "U46",
    title: "Un trámite que resolví",
    prompt: "A time an appointment or some paperwork went wrong: what happened, what you said, and how you solved it.",
    tryToUse: ["*fíjese que…, se me olvidó…*", "*¿habría alguna forma de…?, me dijo que…*", "*cuando llegué…, estaba…*"],
    placeholder: "Una vez fui a…",
  },
  {
    id: "J.U47",
    unit: "U47",
    title: "Te escribo para contarte…",
    prompt: "A long email to a friend: something that happened to you, what you think about it, the problem, and a request for advice.",
    tryToUse: ["*estaba…, cuando…; nunca he…*", "*creo que… porque…; sin embargo…*", "*¿qué harías tú?, espero que…*"],
    placeholder: "Querido/a…: Te escribo para contarte…",
  },
  {
    id: "J.U48",
    unit: "U48",
    title: "Lo que cambiaría en mi colonia",
    prompt: "One thing you would change where you live, study or work: the problem, your proposal, what it's for, and what others might say.",
    tryToUse: ["*propongo que…, podríamos…*", "*para que…, para + infinitivo*", "*sé que algunos van a decir que…; sin embargo…*"],
    placeholder: "En mi colonia…",
  },
  {
    id: "J.U49",
    unit: "U49",
    title: "Cuando todo esto pase…",
    prompt: "Something coming up in your life (a move, a trip, the end of a project): what you'll do as soon as it happens, what you won't do until then, and what you do every time something similar happens.",
    tryToUse: ["*cuando…, en cuanto…, hasta que…* + subjuntivo", "*antes de que…, sin que…*", "*cuando llego…* (un hábito)"],
    placeholder: "Cuando termine…",
  },
  {
    id: "J.U50",
    unit: "U50",
    title: "Sí, pero…",
    prompt: "A decision people around you disagree with (or a change in your city): recognise what the other side says, concede what is true, and explain why you keep your position.",
    tryToUse: ["*es cierto que…, tienes razón en que…*", "*aunque* + indicativo o subjuntivo", "*a pesar de…, aun así, de todos modos*"],
    placeholder: "Es cierto que…",
  },
  {
    id: "J.U51",
    unit: "U51",
    title: "Lo que estoy buscando",
    prompt: "Something or someone you're looking for (a place to live, a job, a friend for a hobby): describe it as you imagine it, then something that doesn't exist (no hay nadie que…), and something you already have that you like.",
    tryToUse: ["*busco un… que* + subjuntivo", "*no hay nadie que…, no hay nada que…*", "*tengo un… que* + indicativo"],
    placeholder: "Busco…",
  },
  {
    id: "J.U52",
    unit: "U52",
    title: "¿Será cierto?",
    prompt: "Something you heard or read recently that you're not sure about (a rumour at work, a news story, a family legend): what you believe, what you doubt and what might be true.",
    tryToUse: ["*creo que…* / *no creo que…, dudo que…*", "*a lo mejor* + indicativo", "*quizás, tal vez, es posible que…*"],
    placeholder: "Me contaron que…",
  },
];

export const JOURNAL_PROMPTS_BY_ID = new Map(JOURNAL_PROMPTS.map((p) => [p.id, p]));

/**
 * The prompts a learner can be offered: their current unit's first, then the
 * earlier ones, newest first. Never prompts from later units (Blueprint §4.3).
 */
export function promptsUpTo(unitId: string | null): JournalPrompt[] {
  const index = unitId ? JOURNAL_PROMPTS.findIndex((p) => p.unit === unitId) : -1;
  const last = index < 0 ? (unitId ? JOURNAL_PROMPTS.length - 1 : 0) : index;
  return JOURNAL_PROMPTS.slice(0, last + 1).reverse();
}
