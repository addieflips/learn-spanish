// Unit 35 — ¡No me digas! (Course B1.1, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §2, Unidad 35 (U35.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Telling anecdotes and reacting, as at a Mexican sobremesa: the accidental
// se (G69: se me olvidó, se le cayeron), reactions by feeling and register
// (P10, labelled [V]), fast-speech reductions for recognition only (F32:
// pa', 'tá, 'ora, 'tons, pos; one voice from Monterrey, F34), and dialogue
// with the dash (F39 at B1). The dash may be typed as a hyphen (CB1 note in
// the doc: phone keyboards). Colloquial reactions are colloquial, not
// vulgar, and are never the expected answer with a stranger or a boss.
// B1 language (CB1-3); comprehension answers in Spanish or English (CB1-4);
// open writing checked by target elements, rubric pending (CB1-9).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, PRET, at, times } from "./a2";
import { LINE, NARRATOR, NO_SE_SLIPS, SE_ACC } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_35_CONTENT_KEY = "sobremesa-lesson-content-u35";

const CARD = {
  seMeOlvido: "medio-hacer-planes-se-me-olvido",
  seMeCayo: "frases-avanzado-donde-estara-se-me-cayo-el-celular-en-el-agua",
  seMeOlvidaron: "frases-avanzado-donde-estara-se-me-olvidaron-las-llaves",
  seMeDescompuso: "frases-avanzado-donde-estara-se-me-descompuso-la-lavadora-otra-vez",
  seMePerdio: "frases-medio-diligencias-y-servicios-se-me-perdio-la-tarjeta-del-banco",
  noManches: "mexico-no-manches",
  hijole: "mexico-hijole",
  neta: "mexico-la-neta",
  noMeDigas: "medio-para-conversar-no-me-digas",
  quePena: "medio-para-conversar-que-pena",
  queOso: "avanzado-expresiones-naturales-que-oso",
  deVeras: "basico-si-no-y-respuestas-de-veras",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Any reaction. */
const REACTION =
  "(no me digas|no me diga|de veras|en serio|qu[eé] (pena|susto|bueno|gusto|padre|padr[ií]simo|oso|mala onda|mala suerte|barbaridad|horror|triste|risa|verg[uü]enza|lata|emoci[oó]n|alegr[ií]a|bien|suerte|incre[ií]ble|maravilla)|lo siento|h[ií]jole|no manches|no inventes|neta|felicidades|ay|uy|pobre|bravo|genial|incre[ií]ble|a poco|jaja|jajaja|no puede ser|ya era hora)";
const GOOD_NEWS = "(qu[eé] (padre|padr[ií]simo|bueno|gusto|bien|alegr[ií]a|emoci[oó]n|suerte|maravilla)|felicidades|bravo|genial|incre[ií]ble|no manches|no inventes|ya era hora|me da mucho gusto|enhorabuena)";
const BAD_NEWS = "(qu[eé] (pena|mala onda|mala suerte|lata|triste|horror|feo)|lo siento|h[ií]jole|ay no|pobre|no puede ser|cu[aá]nto lo siento)";
const NOT_GOOD = "(?!.*(qu[eé] padre|qu[eé] padr[ií]simo|felicidades|qu[eé] bueno|qu[eé] gusto|genial|bravo))";
const NOT_BAD = "(?!.*(qu[eé] pena|lo siento|qu[eé] mala onda|qu[eé] triste|qu[eé] lata|pobre))";
/** Colloquial reactions and forms that don't fit with a boss or an older stranger. */
const NOT_COLLOQUIAL = "(?!.*(no manches|no inventes|neta|qu[eé] oso|g[uü]ey|wey|qu[eé] onda|qu[eé] padre|qu[eé] mala onda))";
const ANNOUNCE = "(te va a dar risa|te cont[eé]|te acuerdas|no sabes|f[ií]jate|resulta que|te cuento|adivina|no me lo vas a creer)";

const agreeThing = (feedback: string) => ({ feedback, tag: "se-accidental-concordancia" });
const sePronoun = (feedback: string) => ({ feedback, tag: "se-accidental-pronombre" });
const register = (feedback: string) => ({ feedback, tag: "reaccion-registro" });
const dash = (feedback: string) => ({ feedback, tag: "raya-dialogo" });

// ---------------------------------------------------------------------------
// U35.L01

const CHAOS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Un lunes caótico en la oficina", es: "Iván: su café, al piso. · Hana: sus llaves, no las encuentra. · Nosotros: la impresora, ya no funciona. · Toño y Lucía: la junta de las diez, no se acordaron. · Doña Chayo, en su casa: el arroz, negro." },
  ],
};
const THREE = "Ayer se me olvidó la contraseña del banco. La semana pasada se me cayó el celular en la calle. Y siempre se me pierden los lentes.";
const LATE_MSG: Block = { kind: "dialogue", lines: [{ who: "Platícame · Hana", es: "¿Dónde estás? Ya llevo media hora esperándote en el café." }] };
const SORRY = "¡Perdón! Se me fue el camión y el siguiente tardó mucho. Llego en diez minutos.";

const L01: Lesson = {
  id: "U35.L01",
  slug: "u35-l01",
  title: "Se me olvidó",
  profile: "GR",
  minutes: "9–11",
  objective: "Tell accidents and things you forgot with the accidental se: se me olvidó, se le cayeron.",
  version: "1",
  after: ["U34.L06"],
  activities: [
    {
      id: "U35.L01.a01",
      kind: "explain",
      step: 2,
      title: "Se me cayó",
      concepts: ["G69"],
      blocks: [
        { kind: "text", text: "Compara: *Olvidé las llaves* (lo digo como responsable) / *Se me olvidaron las llaves* (pasó sin querer). La estructura es: **se** + a quién le pasó (**me, te, le, nos, les**) + verbo + **la cosa**." },
        { kind: "text", text: "El verbo concuerda con **la cosa**, no con la persona: *se me cayó el vaso / se me cayeron los vasos*. Para decir a quién: *A Juan se le perdió la cartera*." },
        {
          kind: "examples",
          items: [
            { es: "Se me olvidó tu cumpleaños, ¡perdón!", en: "I forgot your birthday (it slipped my mind)" },
            { es: "A mi hijo se le cayó el celular en el agua.", en: "my son dropped his phone in the water" },
            { es: "Se nos acabó el gas.", en: "we ran out of gas" },
            { es: "¿Se te perdieron otra vez los lentes?", en: "did you lose your glasses again?" },
            { es: "Se me fue el camión y llegué tarde.", en: "I missed the bus" },
            { es: "Se me descompuso la lavadora.", en: "my washing machine broke down (*descomponerse*, very Mexican)" },
          ],
        },
        { kind: "note", text: "**In English:** in Spanish the thing «falls itself to me»: the object is the subject, so the verb agrees with the thing. It takes the blame off the speaker." },
      ],
    },
    write("U35.L01.a02", "G69", "*Cambia* al *se* accidental: «Perdí las llaves.»", ["Se me perdieron las llaves"], "*Las llaves* son plural: *se me perdieron*.", {
      activityType: "GU",
      long: true,
      placeholder: "Se me…",
      wrong: [{ answer: "Se me perdió las llaves", ...agreeThing("El verbo va con *las llaves*: *se me perdieron*.") }],
    }),
    pick(
      "U35.L01.a03",
      "G69",
      "«A Juan ___ perdió la cartera.»",
      ["se le", "se me", "le se"],
      0,
      "A Juan (él): *se le perdió*.",
      { wrong: { 1: sePronoun("Le pasó a Juan: *se le*."), 2: sePronoun("Primero *se*: *se le perdió*.") } },
    ),
    pick(
      "U35.L01.a04",
      CARD.seMeCayo,
      "«Se me ___ los platos.»",
      ["cayeron", "cayó"],
      0,
      "*Los platos* son plural: *se me cayeron*.",
      { wrong: { 1: agreeThing("El verbo va con *los platos*: *cayeron*.") } },
    ),
    write("U35.L01.a05", CARD.seMeCayo, "*Mira* el lunes caótico. ¿Qué le pasó a Iván con su café?", ["A Iván se le cayó el café", "Se le cayó el café"], "*Se le cayó el café.*", {
      long: true,
      scene: CHAOS,
      pattern: "^(a iv[aá]n,? )?se le cay[oó] (el|su) caf[eé]( al piso| al suelo)?$",
      wrong: [{ answer: "Iván se cayó el café", ...sePronoun("Le pasó a Iván: *a Iván se le cayó el café*.") }],
    }),
    write("U35.L01.a06", CARD.seMePerdio, "¿Y a Hana?", ["A Hana se le perdieron las llaves", "Se le perdieron las llaves"], "*Se le perdieron las llaves.*", {
      long: true,
      scene: CHAOS,
      pattern: "^(a hana,? )?se le perdieron (las|sus) llaves$",
      wrong: [{ answer: "Se le perdió las llaves", ...agreeThing("*Las llaves* son plural: *se le perdieron*.") }],
    }),
    write("U35.L01.a07", CARD.seMeDescompuso, "¿Y a nosotros, con la impresora?", ["Se nos descompuso la impresora"], "*Se nos descompuso la impresora.*", {
      long: true,
      scene: CHAOS,
      pattern: "^(a nosotros,? )?se nos (descompuso|rompi[oó]) la impresora$",
      wrong: [{ answer: "Nos descompuso la impresora", ...sePronoun("Primero *se*: *se nos descompuso*.") }],
    }),
    write("U35.L01.a08", CARD.seMeOlvido, "¿Y a Toño y Lucía, con la junta?", ["A Toño y a Lucía se les olvidó la junta", "Se les olvidó la junta"], "Son dos: *se les olvidó la junta*.", {
      long: true,
      scene: CHAOS,
      pattern: "^(a to[ñn]o y (a )?luc[ií]a,? )?se les olvid[oó] la junta( de las diez)?$",
      wrong: [
        { answer: "Se le olvidó la junta", ...sePronoun("Son dos personas: *se les olvidó*.") },
        { answer: "Se les olvidaron la junta", ...agreeThing("*La junta* es una: *se les olvidó*.") },
      ],
    }),
    write("U35.L01.a09", "G69", "¿Y a doña Chayo, con el arroz?", ["A doña Chayo se le quemó el arroz", "Se le quemó el arroz"], "*Se le quemó el arroz.*", {
      long: true,
      scene: CHAOS,
      pattern: "^(a do[ñn]a chayo,? )?se le quem[oó] el arroz$",
    }),
    own(
      "U35.L01.a10",
      "G69",
      "*Cuenta* tres olvidos o accidentes tuyos, con el *se* accidental.",
      THREE,
      `^${times(3, SE_ACC)}${NO_SE_SLIPS}${notCopy(THREE)}${PARA}$`,
      "What counts: three *se me…* forms, with the verb agreeing with the thing.",
      { long: true },
    ),
    turn(
      "U35.L01.a11",
      "G69",
      "*Contesta* a Hana: discúlpate y explica qué pasó.",
      SORRY,
      `^(?=.*${at(SE_ACC)})${NO_SE_SLIPS}${notCopy(SORRY)}${PARA}$`,
      "What counts: what happened, with *se me…* (*se me fue el camión, se me olvidó…*).",
      { long: true, scene: LATE_MSG },
    ),
    wrapup(
      "U35.L01.a12",
      ["*Se* + *me, te, le, nos, les* + verb + the thing: *se me cayeron los platos*.", "The verb agrees with the thing; *a Juan se le…* says who."],
      ["Next: reacting to news, and choosing the right register."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U35.L02

const MSG = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const VISA = "¡No manches, qué padre! ¡Felicidades!";
const AUNT = "Lo siento mucho. No se preocupe por la oficina.";
const GRANDMA = "¡Qué bien, abuela! Ahora te mando audios todos los días.";
const FELL = "¡Qué oso! Pero, ¿estás bien?";
const FAMILY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Chat «Familia» · Tía Rosa", es: "¡Mi hija se casa en mayo!" },
    { who: "Tío Beto", es: "Se me descompuso la camioneta y no voy a poder ir a la comida del domingo." },
    { who: "Primo Leo", es: "¡Me gané un viaje a Cancún en la rifa de la escuela!" },
  ],
};
const FAMILY_REPLY = "¡Qué gusto, tía! Felicidades a mi prima. ¡Híjole, tío, qué mala suerte! ¿Te pasamos a buscar? Y Leo, ¡no manches, qué suerte!";

const L02: Lesson = {
  id: "U35.L02",
  slug: "u35-l02",
  title: "¡No manches!",
  profile: "PE",
  minutes: "8–10",
  objective: "Choose a reaction that fits the news (surprise, sympathy, doubt, laughter) and the person (a friend, a boss, an older stranger).",
  version: "1",
  after: ["U35.L01"],
  activities: [
    {
      id: "U35.L02.a01",
      kind: "explain",
      step: 2,
      title: "Reaccionar bien",
      concepts: ["P10"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Neutro: ¡No me digas! · ¿De veras? · ¡Qué pena! · ¡Qué bueno! · ¡Qué susto!", en: "with anyone" },
            { es: "Coloquial, con amigos: ¡No manches! · ¡No inventes! · ¿Neta? · ¡Qué oso! · ¡Qué mala onda! · ¡Híjole!", en: "colloquial, not rude; not for formal situations [V]" },
            { es: "Formal: ¡Qué barbaridad! · Lo siento mucho. · ¡Qué gusto!", en: "with a boss, or an older person you don't know" },
          ],
        },
        { kind: "text", text: "*¡Qué oso!* es para la vergüenza (*embarrassing!*). *¡Híjole!* sirve para problemas y sorpresas: coloquial, pero no grosero. Y cuidado con el contenido: ante una mala noticia, *¡Qué pena!*, nunca *¡Qué padre!*" },
        { kind: "text", text: "—*Me ascendieron en el trabajo.* —*¡No manches, qué padre!* (amigo) / *¡Qué gusto, felicidades!* (jefa)" },
        { kind: "note", text: "**In English:** match the reaction to the news (good, bad, surprising, embarrassing) and to the person. With your boss or an older stranger, stay neutral or formal." },
      ],
    },
    pick("U35.L02.a02", CARD.noManches, "Tu amigo: «¡Me ascendieron en el trabajo!»", ["¡No manches, qué padre!", "¡Qué pena!", "¡Qué barbaridad!"], 0, "Buena noticia, con un amigo: *¡No manches, qué padre!*", {
      wrong: { 1: { feedback: "Es una buena noticia: *¡qué padre!, ¡qué bueno!*", tag: "reaccion-contenido" } },
    }),
    pick("U35.L02.a03", "P10", "Tu jefa: «Mi papá está en el hospital.»", ["Lo siento mucho.", "¡No manches!", "¡Qué padre!"], 0, "Mala noticia, con tu jefa: *Lo siento mucho*.", {
      wrong: { 1: register("Con tu jefa, y una mala noticia: *Lo siento mucho*."), 2: { feedback: "Es una mala noticia: *Lo siento mucho, ¡qué pena!*", tag: "reaccion-contenido" } },
    }),
    pick("U35.L02.a04", CARD.queOso, "*¡Qué oso!* es…", ["coloquial, para la vergüenza", "formal, para la sorpresa", "neutro, para un susto"], 0, "*¡Qué oso!* = how embarrassing! (coloquial)."),
    pick(
      "U35.L02.a05",
      "P10",
      "Una señora mayor que no conoces: «Se me descompuso el coche en la carretera.»",
      ["¡Qué barbaridad! ¿Y qué hizo?", "¡No manches! ¿Y qué hiciste?", "¡Qué padre!"],
      0,
      "Formal y con *usted*: *¡Qué barbaridad! ¿Y qué hizo?*",
      { wrong: { 1: register("Con una señora que no conoces: neutro o formal, y *usted*.") } },
    ),
    turn("U35.L02.a06", "P10", "*Reacciona* al mensaje de tu amigo.", VISA, `^(?=.*${at(GOOD_NEWS)})${NOT_BAD}${notCopy(VISA)}.+$`, "What counts: a reaction to good news (*¡Qué padre!, ¡Felicidades!*).", {
      long: true,
      scene: MSG("Platícame · Toño", "¡¡Ya me salió la visa para Canadá!!"),
    }),
    turn("U35.L02.a07", "P10", "*Reacciona* al mensaje de tu jefa (con *usted*).", AUNT, `^(?=.*${at("(lo siento|mi m[aá]s sentido p[eé]same|qu[eé] pena|cu[aá]nto lo siento|qu[eé] triste|mis condolencias)")})${NOT_COLLOQUIAL}${NOT_GOOD}${notCopy(AUNT)}.+$`, "What counts: sympathy in a formal register (*Lo siento mucho*), nothing colloquial.", {
      long: true,
      scene: MSG("Correo · Licenciada Ortega, tu jefa", "Hoy no voy a ir a la oficina: falleció mi tía."),
      wrong: [{ answer: "¡No manches! Lo siento", ...register("Con tu jefa, sin *no manches*: *Lo siento mucho*.") }],
    }),
    turn("U35.L02.a08", "P10", "*Reacciona* al mensaje de tu abuela.", GRANDMA, `^(?=.*${at(GOOD_NEWS)})${NOT_BAD}${notCopy(GRANDMA)}.+$`, "What counts: a happy reaction (*¡Qué bien, abuela!, ¡Qué bueno!*).", {
      long: true,
      scene: MSG("Platícame · Tu abuela", "Ya aprendí a mandar audios por el celular."),
    }),
    turn("U35.L02.a09", CARD.queOso, "*Reacciona* al mensaje de tu amiga.", FELL, `^(?=.*${at("(qu[eé] oso|no manches|no inventes|qu[eé] pena|pobre|ay|uy|h[ií]jole|jaja|jajaja|qu[eé] verg[uü]enza|est[aá]s bien)")})${NOT_GOOD}${notCopy(FELL)}.+$`, "What counts: a reaction to something embarrassing (*¡Qué oso!*) or worry (*¿Estás bien?*).", {
      long: true,
      scene: MSG("Platícame · Hana", "Me tropecé y me caí en la calle… ¡enfrente de mi ex!"),
    }),
    turn(
      "U35.L02.a10",
      "P10",
      "*Contesta* en el chat familiar: reacciona a las tres noticias.",
      FAMILY_REPLY,
      `^${times(3, REACTION)}(?=.*${at(GOOD_NEWS)})(?=.*${at(BAD_NEWS)})${notCopy(FAMILY_REPLY)}.+$`,
      "What counts: three reactions, at least one for good news and one for bad news.",
      { long: true, scene: FAMILY },
    ),
    wrapup(
      "U35.L02.a11",
      ["Neutral (*¡No me digas!, ¡Qué pena!*), colloquial with friends (*¡No manches!, ¡Qué oso!*), formal (*Lo siento mucho, ¡Qué barbaridad!*).", "Match the news and the person."],
      ["Next: three anecdotes in fast, natural speech."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U35.L03

const IVAN: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · Anécdota 1 · Iván",
      es: "Oye, ¿te conté lo de la boda de mi compa? 'Tons, el sábado me levanté tarde, ¿no?, y pos se me olvidó por completo que era la boda. Me habló mi hermana: «¿Dónde estás?». Me puse el traje así, rapidísimo, pero los zapatos no los encontré… ¡y llegué en tenis! Todos me veían. Qué oso, en serio.",
    },
  ],
};
const FERMIN: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · Anécdota 2 · Señor Fermín",
      es: "El primero de noviembre teníamos muchísimo trabajo. Yo estaba atendiendo a una señora cuando se me quemó todo el pan de muerto. ¡Cuarenta panes! Pero 'ora verán: los vecinos se enteraron y vinieron a ayudar. Doña Chayo trajo harina, Hana amasó conmigo y a las ocho ya teníamos pan otra vez.",
    },
  ],
};
const NORTE: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · Anécdota 3 · Rodrigo, de Monterrey (acento del norte)",
      es: "Yo vivo en Monterrey. Una vez salí de una fiesta a las doce y se me fue el último camión. No tenía pila en el celular, 'tons me fui caminando, ¿verdad? Fueron como dos horas. Llegué a mi casa amaneciendo, y mi jefa, mi mamá pues, ya estaba bien preocupada.",
    },
  ],
};
const TO_IVAN = "¡Qué oso! Pero no pasa nada, porque lo importante es que llegaste.";

const L03: Lesson = {
  id: "U35.L03",
  slug: "u35-l03",
  title: "Anécdotas",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand three anecdotes in natural speech, with its shortened words, and who did what.",
  version: "1",
  after: ["U35.L02"],
  activities: [
    {
      id: "U35.L03.a01",
      kind: "explain",
      step: 1,
      title: "Cuando la gente habla rápido",
      concepts: [],
      blocks: [
        { kind: "text", text: "Cuando la gente habla rápido, algunas palabras se acortan. **No las tienes que decir; solo entenderlas.**" },
        {
          kind: "examples",
          items: [
            { es: "pa' = para · 'tá bien = está bien · 'ora = ahora", en: "" },
            { es: "'tons = entonces · pos = pues", en: "" },
            { es: "mi jefa = mi mamá (coloquial)", en: "in some regions and among young people [V]" },
          ],
        },
        { kind: "note", text: "La tercera anécdota es de Rodrigo, de Monterrey: en el norte de México el acento suena distinto. Palabras: *el pan de muerto* (el pan del Día de Muertos), *quemarse*, *amanecer* (empieza el día), *apenado* (con vergüenza)." },
        { kind: "note", text: "**In English:** fast speech shortens words: *pa', 'tá, 'ora, 'tons, pos*. You only need to understand them. Transcripts until the reviewed audio is ready." },
      ],
    },
    write("U35.L03.a02", "F32", "*'Tons* =", ["entonces"], "*'Tons* = *entonces*.", { activityType: "GU", placeholder: "la palabra completa" }),
    write("U35.L03.a03", "F32", "*Pos* =", ["pues"], "*Pos* = *pues*.", { activityType: "GU", placeholder: "la palabra completa" }),
    write("U35.L03.a04", "F32", "*'Ora* =", ["ahora"], "*'Ora* = *ahora*.", { activityType: "GU", placeholder: "la palabra completa" }),
    read("U35.L03.a05", "G69", "*Anécdota 1. Contesta*: ¿qué se le olvidó a Iván, y qué pasó?", IVAN, ["(boda|wedding)", "(tenis|sneaker|trainer|tennis|shoe|zapato)"], "Se le olvidó la boda y llegó en tenis.", "*Se me olvidó… que era la boda… ¡y llegué en tenis!*"),
    read("U35.L03.a06", "G69", "*¿Cómo crees que* se sintió Iván en la boda?", IVAN, ["(verguen|embarrass|oso|apenad|ashamed|awkward|mal|incomod|uncomfortable|nervous|nervios)"], "Muy apenado: todos lo veían.", "*Todos me veían. Qué oso*: he felt embarrassed."),
    read("U35.L03.a07", "G69", "*Anécdota 2. Contesta*: ¿qué le pasó al señor Fermín?", FERMIN, ["(pan|bread)", "(quem|burn)"], "Se le quemó el pan de muerto: cuarenta panes.", "*Se me quemó todo el pan de muerto.*"),
    read("U35.L03.a08", "G69", "*Contesta*: ¿cómo terminó bien la historia?", FERMIN, ["(vecin|neighbo|ayud|help|harina|flour|chayo|hana)"], "Los vecinos vinieron a ayudar y a las ocho ya tenían pan otra vez.", "*Los vecinos se enteraron y vinieron a ayudar.*"),
    read("U35.L03.a09", "G69", "*Anécdota 3. Contesta*: ¿por qué caminó dos horas Rodrigo?", NORTE, ["(camion|bus)"], "Se le fue el último camión y no tenía pila en el celular.", "*Se me fue el último camión.*"),
    read(
      "U35.L03.a10",
      "G69",
      "*¿Por qué crees que* su mamá estaba tan preocupada?",
      NORTE,
      ["(tarde|late|morning|manana|amanec|dawn|phone|celular|bateri|battery|pila|noche|night|hour|hora|call|llam|walk|camin)"],
      "Porque llegó al amanecer y no podía llamarla: no tenía pila.",
      "Any reason from the story counts: he got home at dawn, his phone was dead, he walked for two hours at night.",
    ),
    own(
      "U35.L03.a11",
      "P10",
      "¿Qué le dirías a Iván? *Escribe* tu reacción y por qué.",
      TO_IVAN,
      `^(?=.*${at(REACTION)})(?=.*${at("(porque|ya que|pues|como)")})${notCopy(TO_IVAN)}.+$`,
      "What counts: a reaction (*¡Qué oso!, ¡No manches!*) and a reason with *porque*.",
      { long: true, scene: IVAN },
    ),
    wrapup(
      "U35.L03.a12",
      ["You followed three anecdotes in natural speech, one from the north of Mexico.", "*Pa', 'tá, 'ora, 'tons, pos*: to understand, not to say."],
      ["Next: writing what people said, with the dash (—)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U35.L04

const PANEL: Block = { kind: "dialogue", lines: [{ who: "Viñeta", es: "Toño llega a la casa empapado y sin paraguas. Lucía abre la puerta y lo ve." }] };
const PANEL_MODEL = "—¿Qué te pasó? —le preguntó Lucía.\n—Se me olvidó el paraguas en el metro —contestó Toño.";
const CENTRE =
  "—¿Dónde está el pastel? —me preguntó mi hermana.\n—Se me olvidó en el coche —le contesté.\n—¡No inventes! —gritó—. ¡Los invitados ya llegaron!";

const L04: Lesson = {
  id: "U35.L04",
  slug: "u35-l04",
  title: "—¿Qué te pasó? —le pregunté",
  profile: "PE",
  minutes: "8–10",
  objective: "Write dialogue inside a story with the dash and verbs of saying.",
  version: "1",
  after: ["U35.L03"],
  activities: [
    {
      id: "U35.L04.a01",
      kind: "explain",
      step: 2,
      title: "La raya de diálogo",
      concepts: ["F39"],
      blocks: [
        { kind: "text", text: "En los relatos en español los diálogos van con **raya** (—), no con comillas. Cada persona empieza con raya en una línea nueva. Si añades quién habla, va otra raya, y después de esa raya, **minúscula**: *—¿Qué te pasó? —le pregunté.*" },
        {
          kind: "examples",
          items: [
            { es: "—¡Se me olvidó la boda! —gritó Iván.", en: "" },
            { es: "—¿Y ahora qué hago? —me preguntó.", en: "" },
            { es: "—Pues ve así —le contesté—. Nadie se va a fijar en los tenis.", en: "the narrator in the middle: a dash before and after" },
          ],
        },
        { kind: "text", text: "Verbos de decir en pretérito: *dijo, preguntó, contestó, gritó, explicó, se rio, se quejó*. En el teléfono, mantén pulsado el guion (-) para la raya; si no aparece, el guion también vale." },
        { kind: "note", text: "**In English:** Spanish stories use a dash (—) for dialogue, not quotation marks. After the narrator's dash, a lowercase letter: *—¿Qué te pasó? —le pregunté.* A hyphen is fine if your keyboard has no dash." },
      ],
    },
    pick("U35.L04.a02", "F39", "En un relato en español, el diálogo va con…", ["raya: —¿Qué te pasó? —le pregunté.", "comillas: \"¿Qué te pasó?\", le pregunté."], 0, "En el relato, raya. Las comillas se ven en mensajes y en inglés."),
    write("U35.L04.a03", "F39", "*Escribe* con raya y mayúsculas: «se me olvidó la boda, gritó Iván»", ["—¡Se me olvidó la boda! —gritó Iván"], "*—¡Se me olvidó la boda! —gritó Iván.*", {
      activityType: "GU",
      long: true,
      caseSensitive: true,
      placeholder: "—…",
      pattern: "^[—–-] ?¡?Se me olvid[oó] la boda[!,]? ?[—–-] ?grit[oó] Iv[aá]n$",
      wrong: [{ answer: "—¡Se me olvidó la boda! —Gritó Iván", ...dash("Después de la raya del narrador, minúscula: *—gritó Iván*.") }],
    }),
    write("U35.L04.a04", "F39", "*Convierte* en diálogo con raya: Iván me preguntó: «¿Qué hago?»", ["—¿Qué hago? —me preguntó Iván"], "*—¿Qué hago? —me preguntó Iván.*", {
      long: true,
      caseSensitive: true,
      placeholder: "—…",
      pattern: "^[—–-] ?¿Qu[eé] hago\\? ?[—–-] ?me pregunt[oó] Iv[aá]n$",
      wrong: [{ answer: "—¿Qué hago? —Me preguntó Iván", ...dash("Después de la raya del narrador, minúscula: *—me preguntó*.") }],
    }),
    write("U35.L04.a05", "F39", "*Convierte*: Le contesté: «Ve así.»", ["—Ve así —le contesté"], "*—Ve así —le contesté.*", {
      long: true,
      caseSensitive: true,
      placeholder: "—…",
      pattern: "^[—–-] ?Ve as[ií][.,]? ?[—–-] ?le contest[eé]$",
      wrong: [
        { answer: "—Ve así —Le contesté", ...dash("Después de la raya del narrador, minúscula: *—le contesté*.") },
        { answer: "—Ve así —contesté a él", feedback: "Con *le*: *—le contesté*.", tag: "le-dialogo" },
      ],
    }),
    write("U35.L04.a06", "F39", "*Convierte*: Hana gritó: «¡Cuidado!»", ["—¡Cuidado! —gritó Hana"], "*—¡Cuidado! —gritó Hana.*", {
      long: true,
      caseSensitive: true,
      placeholder: "—…",
      pattern: "^[—–-] ?¡?Cuidado!? ?[—–-] ?grit[oó] Hana$",
      wrong: [{ answer: "—¡Cuidado! —Gritó Hana", ...dash("Después de la raya del narrador, minúscula: *—gritó Hana*.") }],
    }),
    own(
      "U35.L04.a07",
      "F39",
      "*Escribe* el diálogo de la viñeta: dos líneas, con raya y un verbo de decir.",
      PANEL_MODEL,
      `^${times(2, LINE)}(?=.*${NARRATOR})${notCopy(PANEL_MODEL)}.{10,}$`,
      "What counts: two lines that start with a dash, and a verb of saying (*preguntó, contestó, dijo*).",
      { long: true, scene: PANEL },
    ),
    own(
      "U35.L04.a08",
      "F39",
      "*Escribe* el momento central de una anécdota tuya, con tres o cuatro líneas de diálogo.",
      CENTRE,
      `^${words(15)}${times(3, LINE)}(?=.*${NARRATOR})${notCopy(CENTRE)}.+$`,
      "What counts: three lines of dialogue with the dash, and a verb of saying.",
      { long: true },
    ),
    wrapup(
      "U35.L04.a09",
      ["Dialogue with the dash (—), each speaker on a new line.", "After the narrator's dash, lowercase: *—¿Qué hago? —me preguntó.*"],
      ["Next: your own anecdote at the Sunday sobremesa."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U35.L05

const SUNDAY = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who: `La sobremesa del domingo · ${who}`, es }] });
const MY_STORY = "¿Te conté lo que me pasó en la boda de mi prima? Te va a dar risa. Estábamos bailando cuando se me rompió el tacón y me caí enfrente de todos.";
const WHEN = "Fue el sábado pasado, en Puebla.";
const TO_CHAYO = "¡Qué barbaridad! ¿Y qué hicieron?";
const TO_TONO = "¡No manches! ¿Y lo sacaste?";
const ANECDOTE =
  "¿Te conté lo que me pasó en el aeropuerto? Te va a dar risa. Era diciembre y yo iba a Mérida para pasar la Navidad con mi familia. Estaba muy cansada y me senté a esperar el avión. De repente escuché mi nombre por las bocinas.\n—¿Es usted la señora Kim? —me preguntó una empleada.\n—Sí, ¿qué pasó? —le contesté.\n—Se le olvidó su maleta en el control de seguridad —me explicó.\nSe me olvidó por completo, ¡con todos los regalos adentro! Corrí por la maleta y llegué al avión justo a tiempo. Desde entonces siempre reviso todo dos veces.";

const L05: Lesson = {
  id: "U35.L05",
  slug: "u35-l05",
  title: "Te va a dar risa",
  profile: "ES",
  minutes: "12–14",
  objective: "Tell an anecdote of your own and react to others' at a Sunday sobremesa, formal with doña Chayo and colloquial with Toño.",
  version: "1",
  after: ["U35.L04"],
  activities: [
    {
      id: "U35.L05.a01",
      kind: "explain",
      step: 5,
      title: "Cómo se cuenta una anécdota",
      concepts: ["G69", "P10"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "1. El anuncio: Te va a dar risa… · ¿Te acuerdas de…? · ¿Te conté lo que me pasó…?", en: "" },
            { es: "2. La escena: Estábamos bailando…", en: "imperfect" },
            { es: "3. El problema: …cuando se me rompió el tacón.", en: "preterite, often with *se me*" },
            { es: "4. La reacción del que escucha: ¡No me digas!", en: "" },
            { es: "5. El final y un comentario: Desde entonces siempre…", en: "" },
          ],
        },
        { kind: "note", text: "Con doña Chayo, *usted* y reacciones neutras o formales; con Toño, *tú* y reacciones coloquiales." },
        { kind: "note", text: "**In English:** an anecdote has an announcement, a scene, a problem (often *se me…*), the listener's reaction, an ending and a comment. React in the right register: formal with doña Chayo, colloquial with Toño." },
      ],
    },
    build(
      "U35.L05.a02",
      "G69",
      "*Ordena* la anécdota.",
      ["¿Te conté lo que me pasó en la boda de mi prima? Te va a dar risa.", "Estábamos bailando en el jardín.", "De repente se me rompió el tacón y me caí.", "Todos se rieron, y yo también.", "Desde entonces siempre llevo zapatos bajos a las bodas."],
      "Anuncio, escena, problema, final y comentario.",
    ),
    turn(
      "U35.L05.a03",
      "G69",
      "*Cuéntale* a Toño una anécdota: el anuncio, la escena y el problema.",
      MY_STORY,
      `^${words(15)}(?=.*${at(ANNOUNCE)})(?=.*${at(SE_ACC)})${NO_SE_SLIPS}${notCopy(MY_STORY)}${PARA}$`,
      "What counts: an announcement (*¿Te conté…?, Te va a dar risa*) and the problem with *se me…*",
      { long: true, scene: SUNDAY("Toño", "¿Y a ti qué te pasó esta semana? ¡Cuéntanos!") },
    ),
    turn(
      "U35.L05.a04",
      "G51",
      "Doña Chayo interrumpe. *Contéstale*.",
      WHEN,
      `^(?=.*(${at(PRET)}|${at("(ayer|anoche|hace|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)|la semana|el mes|el a[ñn]o|en (19|20)\\d\\d)")}))${notCopy(WHEN)}${PARA}$`,
      "What counts: when it was (*fue el sábado, hace dos semanas…*).",
      { long: true, scene: SUNDAY("Doña Chayo", "Perdón que interrumpa… ¿y eso cuándo fue?") },
    ),
    turn(
      "U35.L05.a05",
      "P10",
      "Doña Chayo cuenta su anécdota. *Reacciona* (con *usted*).",
      TO_CHAYO,
      `^(?=.*${at("(qu[eé] barbaridad|no me diga|de veras|en serio|qu[eé] pena|qu[eé] susto|ay|qu[eé] bueno|qu[eé] risa|qu[eé] (horror|mala suerte)|me imagino|qu[eé] gracioso|qu[eé] historia)")})${NOT_COLLOQUIAL}(?!.*${at("(no me digas|hiciste|tuviste|t[uú])")})${notCopy(TO_CHAYO)}.+$`,
      "What counts: a neutral or formal reaction with *usted* (*¡Qué barbaridad!, ¡No me diga!*), nothing colloquial.",
      {
        long: true,
        scene: SUNDAY("Doña Chayo", "Pues a mí una vez se me quemó la cena de Navidad, el pavo entero, y tuvimos que cenar tamales del puesto de la esquina."),
        wrong: [{ answer: "¡No manches! ¿Y qué hicieron?", ...register("Con doña Chayo, neutro o formal: *¡Qué barbaridad!, ¡No me diga!*") }],
      },
    ),
    turn(
      "U35.L05.a06",
      CARD.noManches,
      "Toño cuenta la suya. *Reacciona* (con *tú*).",
      TO_TONO,
      `^(?=.*${at(REACTION)})${notCopy(TO_TONO)}.+$`,
      "What counts: a reaction (*¡No manches!, ¡Qué asco!, ¡No inventes!, ¿Y luego?*).",
      { long: true, scene: SUNDAY("Toño", "Neta, el viernes se me cayó el celular en el escusado. ¡En el escusado!") },
    ),
    journal(
      "U35.L05.a07",
      "F39",
      "*Escribe* «Una anécdota» (120–180 palabras): anuncio, escena, problema con *se me…*, final y comentario, con al menos dos líneas de diálogo con raya.",
      ANECDOTE,
      `^${words(120)}(?=.*${at(SE_ACC)})${times(2, LINE)}(?=.*${at(PRET)})${NO_SE_SLIPS}${notCopy(ANECDOTE)}.+$`,
      "What counts: at least 120 words, *se me…*, the preterite, and two lines of dialogue with the dash. (Rubric pending.)",
    ),
    wrapup(
      "U35.L05.a08",
      ["You told an anecdote with an announcement, a scene, a problem and an ending.", "You reacted formally to doña Chayo and colloquially to Toño.", "Tell it out loud too, with a pause before the problem: speaking is practice for now."],
      ["Your anecdote is saved in your Journal. Next: the Unit 35 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U35.L06 — check

const TEACHER: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · La maestra Leti cuenta",
      es: "¿Te conté lo que me pasó el viernes? Me quedé hasta tarde en la escuela, calificando exámenes. Cuando salí del salón, todo estaba cerrado: el conserje se fue a las siete y no sabía que yo seguía ahí. Se me acabó la pila del celular, así que no podía llamar a nadie. Pos me senté en la dirección a esperar. A las diez el conserje regresó, porque se le olvidaron sus llaves… ¡y me encontró! Los dos nos asustamos muchísimo. Desde entonces siempre aviso cuando me quedo tarde.",
    },
  ],
};
const WORK = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who: `Chat del trabajo · ${who}`, es }] });
const STRIP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Viñeta 1", es: "Lucía sale corriendo de su casa, con prisa." },
    { who: "Viñeta 2", es: "En el metro se da cuenta: no trae su laptop." },
    { who: "Viñeta 3", es: "Regresa. Doña Chayo la espera en la puerta, con la laptop en la mano." },
    { who: "Viñeta 4", es: "Lucía llega tarde a la junta, pero su jefe se ríe." },
  ],
};
const STRIP_MODEL =
  "Era lunes y Lucía tenía una junta importante. Salió corriendo de su casa, pero en el metro se dio cuenta de que se le olvidó la laptop. Regresó a su casa muy preocupada. Doña Chayo la esperaba en la puerta.\n—¿Buscas esto? —le preguntó.\n—¡Muchas gracias, doña Chayo! —contestó Lucía.\nAl final llegó tarde a la junta, pero su jefe se rio cuando le contó la historia.";

const L06: Lesson = {
  id: "U35.L06",
  slug: "u35-l06",
  title: "Comprobación de la Unidad 35",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can follow an anecdote, use the accidental se, react in the right register and write dialogue with the dash.",
  version: "1",
  after: ["U35.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U35.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: la anécdota de una maestra, frases para cambiar al *se* accidental, un chat del trabajo y una tira cómica para contar. Contesta las preguntas en español o en inglés." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U35.L06.a02", "G51", "*Lee* (pronto: escucha) *y contesta*: ¿por qué se quedó tarde la maestra?", TEACHER, ["(examen|exam|test|calific|grad|mark)"], "Estaba calificando exámenes.", "*Me quedé hasta tarde… calificando exámenes.*"),
    read("U35.L06.a03", "G69", "*Contesta*: ¿por qué no podía llamar a nadie?", TEACHER, ["(pila|bateri|battery|celular|phone|dead)"], "Se le acabó la pila del celular.", "*Se me acabó la pila del celular.*"),
    read("U35.L06.a04", "G69", "*Contesta*: ¿por qué regresó el conserje?", TEACHER, ["(llave|key)"], "Se le olvidaron sus llaves.", "*Regresó porque se le olvidaron sus llaves.*"),
    read("U35.L06.a05", "G51", "*Contesta*: ¿qué hace ahora la maestra, y por qué?", TEACHER, ["(avis|tell|let|inform|warn|dice|text|mensaje)"], "Siempre avisa cuando se queda tarde, para no quedarse encerrada otra vez.", "*Desde entonces siempre aviso cuando me quedo tarde.*"),
    write("U35.L06.a06", "G69", "*Cambia* al *se* accidental: «Olvidé mi cartera.»", ["Se me olvidó mi cartera", "Se me olvidó la cartera"], "*Se me olvidó la cartera.*", {
      long: true,
      placeholder: "Se me…",
      wrong: [{ answer: "Se me olvidé mi cartera", ...agreeThing("El verbo va con la cartera: *se me olvidó*.") }],
    }),
    write("U35.L06.a07", "G69", "*Cambia*: «Rompimos dos vasos.»", ["Se nos rompieron dos vasos"], "*Se nos rompieron dos vasos.*", {
      long: true,
      placeholder: "Se nos…",
      wrong: [{ answer: "Se nos rompió dos vasos", ...agreeThing("*Dos vasos*, plural: *se nos rompieron*.") }],
    }),
    write("U35.L06.a08", "G69", "*Cambia*: «Ana perdió su celular.»", ["A Ana se le perdió el celular", "A Ana se le perdió su celular", "Se le perdió el celular a Ana"], "*A Ana se le perdió el celular.*", {
      long: true,
      placeholder: "A Ana…",
      wrong: [{ answer: "Ana se le perdió el celular", ...sePronoun("Con *a*: *a Ana se le perdió*.") }],
    }),
    write("U35.L06.a09", "G69", "*Cambia*: «Perdiste el camión.»", ["Se te fue el camión"], "*Se te fue el camión.*", {
      long: true,
      placeholder: "Se te…",
      wrong: [{ answer: "Te se fue el camión", ...sePronoun("Primero *se*: *se te fue*.") }],
    }),
    write("U35.L06.a10", "G69", "*Cambia*: «Mis papás olvidaron mi cumpleaños.»", ["A mis papás se les olvidó mi cumpleaños", "Se les olvidó mi cumpleaños"], "*A mis papás se les olvidó mi cumpleaños.*", {
      long: true,
      placeholder: "A mis papás…",
      wrong: [{ answer: "A mis papás se le olvidó mi cumpleaños", ...sePronoun("Son dos: *se les olvidó*.") }],
    }),
    turn("U35.L06.a11", "P10", "*Reacciona* al mensaje de tu jefe (con *usted*).", "¡Qué noticia! Lo vamos a extrañar mucho. Muchas gracias por todo.", `^(?=.*${at("(felicidades|qu[eé] gusto|lo vamos a extra[ñn]ar|le vamos a extra[ñn]ar|muchas gracias|qu[eé] bueno|le deseo|enhorabuena|qu[eé] noticia|qu[eé] pena|qu[eé] l[aá]stima)")})${NOT_COLLOQUIAL}${notCopy("¡Qué noticia! Lo vamos a extrañar mucho. Muchas gracias por todo.")}.+$`, "What counts: a warm, formal reaction (*¡Felicidades!, Lo vamos a extrañar*), nothing colloquial.", {
      long: true,
      scene: WORK("Licenciado Ramos, el director", "Les informo que el próximo mes me jubilo. Gracias por estos años."),
    }),
    turn("U35.L06.a12", "P10", "*Reacciona* al mensaje de Iván.", "¡Qué mala onda! ¿Otra vez?", `^(?=.*${at(BAD_NEWS)})${NOT_GOOD}${notCopy("¡Qué mala onda! ¿Otra vez?")}.+$`, "What counts: a reaction to bad news (*¡Qué mala onda!, ¡Híjole!, ¡Qué pena!*).", {
      long: true,
      scene: WORK("Iván", "Me cancelaron las vacaciones otra vez."),
    }),
    turn("U35.L06.a13", "P10", "*Reacciona* al mensaje de Hana.", "¡No inventes! ¡Qué suerte!", `^(?=.*${at(GOOD_NEWS)})${NOT_BAD}${notCopy("¡No inventes! ¡Qué suerte!")}.+$`, "What counts: a reaction to good, surprising news (*¡No inventes!, ¡Qué suerte!, ¡Felicidades!*).", {
      long: true,
      scene: WORK("Hana", "¡Me gané la rifa de la oficina: una semana en Oaxaca!"),
    }),
    own(
      "U35.L06.a14",
      "F39",
      "*Cuenta* la tira cómica como una anécdota (100–140 palabras), con *se le…* y al menos dos líneas de diálogo con raya.",
      STRIP_MODEL,
      `^${words(60)}(?=.*${at(SE_ACC)})${times(2, LINE)}(?=.*${at(PRET)})${NO_SE_SLIPS}${notCopy(STRIP_MODEL)}.+$`,
      "What counts: *se le olvidó…*, the preterite, and two lines of dialogue with the dash. (Rubric pending.)",
      { long: true, scene: STRIP },
    ),
    wrapup(
      "U35.L06.a15",
      ["Unit 35 check done: an anecdote followed, the accidental *se*, reactions in the right register, and dialogue with the dash.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 36, the news: understanding and summarising what happened."],
    ),
  ],
};

export const UNIT_35: Unit = {
  id: "U35",
  slug: "u35",
  number: 35,
  level: "b1",
  course: "B1.1",
  title: "¡No me digas!",
  english: "No way!",
  purpose:
    "Telling anecdotes and reacting to them, as at a Mexican sobremesa: the accidental se (se me olvidó, se le cayeron), reactions that fit the news and the person, natural speech with its shortened words, and dialogue written with the dash.",
  note: "Colloquial reactions (¡No manches!, ¿Neta?, ¡Qué oso!) are colloquial, not rude, and are labelled; with a boss or an older stranger the neutral or formal ones are expected. Shortened words (pa', 'tons, pos) are for recognition only. A hyphen is accepted for the dialogue dash. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
