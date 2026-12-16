// Unit 20 — Mi gente (Course A2.1, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §2, Unidad 20 (U20.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The people in a learner's life: relationships and the compadrazgo, the
// long possessives (G34), saber or conocer and the personal a (G48), ser for
// where and when an event takes place (G126), then a quinceañera invitation
// and answering it (P19, P09). L08 is the A2.1 course check, reported skill
// by skill (level-check.ts), never as one score.
//
// A2.1 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Families in the examples are diverse, without
// comment; the quinceañera and the compadrazgo are common customs, not
// universal ones, and the text says so.
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, agree, build, notCopy, own, read, serEstar, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_20_CONTENT_KEY = "sobremesa-lesson-content-u20";

const CARD = {
  novio: "sentimientos-novio",
  pareja: "gente-pareja",
  amigo: "gente-amigo",
  vecino: "gente-vecino",
  jefe: "gente-jefe",
  companero: "basico-familia-y-personas-companero",
  conocido: "extra-adjetivos-1-conocido",
  padrino: "basico-familia-y-personas-padrino",
  madrina: "basico-familia-y-personas-madrina",
  compadre: "basico-familia-y-personas-compadre",
  comadre: "basico-familia-y-personas-comadre",
  suegro: "basico-familia-y-personas-suegro",
  suegra: "basico-familia-y-personas-suegra",
  cunado: "basico-familia-y-personas-cunado",
  cunada: "basico-familia-y-personas-cunada",
  embarazada: "basico-salud-embarazada",
  meDaPena: "medio-sentimientos-me-da-pena",
  roomie: "extra-personas-y-sociedad-companero-de-cuarto",
  mio: "basico-pronombres-mio",
  tuyo: "basico-pronombres-tuyo",
  suyo: "basico-pronombres-suyo",
  nuestro: "preguntas-nuestro",
  saber: "verbos-saber",
  conocer: "verbos-conocer",
  noSe: "basico-si-no-y-respuestas-no-se",
  visitar: "basico-verbos-comunes-1-visitar",
  buscar: "basico-verbos-comunes-1-buscar",
  esperar: "basico-verbos-comunes-1-esperar",
  llamar: "basico-verbos-comunes-2-llamar",
  ayudar: "basico-verbos-comunes-3-ayudar",
  extranar: "sentimientos-extranar",
  fiesta: "basico-celebraciones-fiesta",
  boda: "basico-celebraciones-boda",
  bautizo: "basico-celebraciones-bautizo",
  quinceanera: "basico-celebraciones-quinceanera",
  reunion: "basico-trabajo-y-dinero-reunion",
  laFiestaEs: "frases-medio-ser-y-estar-la-fiesta-es-en-mi-casa",
  felicidades: "basico-palabras-de-cortesia-felicidades",
  cumpleanos: "basico-tiempo-y-calendario-cumpleanos",
  claroQueSi: "basico-si-no-y-respuestas-claro-que-si",
  quePena: "medio-para-conversar-que-pena",
  felicitar: "extra-verbos-3-felicitar",
  celebrar: "basico-verbos-comunes-3-celebrar",
  regalo: "basico-celebraciones-regalo",
  pastel: "basico-comida-pastel",
} as const;

export const UNIT_20_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** People in a learner's life. */
const REL =
  "(novi[oa]s?|parejas?|espos[oa]s?|amig[oa]s?|compañer[oa]s?|companer[oa]s?|vecin[oa]s?|conocid[oa]s?|jef[ea]s?|padrinos?|madrinas?|compadres?|comadres?|suegr[oa]s?|cuñad[oa]s?|cunad[oa]s?|sobrin[oa]s?|niet[oa]s?|prim[oa]s?|herman[oa]s?|t[ií][oa]s?|hij[oa]s?|mam[aá]s?|pap[aá]s?|abuel[oa]s?|cuates?|roomies?|ahijad[oa]s?|padres|familia)";
/** The long possessives. */
const POSS = "(m[ií][oa]s?|tuy[oa]s?|suy[oa]s?|nuestr[oa]s?)";
/** With an article, replacing the noun: *el mío, la tuya*. */
const ART_POSS = `(el|la|los|las) ${POSS}`;
const SABER = "(s[eé]|sabes|sabe|sabemos|saben)";
const CONOCER = "(conozco|conoces|conoce|conocemos|conocen)";
/** Verbs that take a person with the personal a. */
const VERB_A =
  "(visito|visitas|visita|visitamos|visitan|conozco|conoces|conoce|conocemos|conocen|extraño|extrano|extrañas|extraña|extrañamos|llamo|llamas|llama|busco|buscas|busca|ayudo|ayudas|ayuda|ayudamos|espero|esperas|espera|veo|ves|cuido|cuidas|cuida|quiero|invito|invitas|invita)";
/** A person after the personal a: *a mi mamá, al vecino, a Ana*. */
const A_PERSON = `(a (mis?|tus?|sus?|la|las|los|nuestr[oa]s?) ${REL}|al ${REL}|a (la señora|el señor|la doctora|el doctor) ${W}|a (ana|toño|paty|lupita|luis|sofi|memo|clara|rocío|rocio|carmen|beto))`;
/** The tagged slips. */
const NO_A_SLIPS = `(?!.*${at(`${VERB_A} (mis?|tus?|sus?|nuestr[oa]s?) ${REL}`)})(?!.*${at("a el")})(?!.*${at("(veo|ves|ve|vemos|ven) a la (tele|televisi[oó]n)")})(?!.*${at("(tengo|tienes|tiene|tenemos|tienen) a (un|una|dos|tres|cuatro|\\d+)")})`;
const NO_SABER_SLIPS = `(?!.*${at(`(conozco|conoces|conoce|conocemos|conocen) ${W}(ar|er|ir)`)})(?!.*${at("(s[eé]|sabes|sabe|sabemos|saben) (a|al) (mis?|tus?|sus?|la|el|los|las)")})`;
/** Events take place with ser: never *la fiesta está en…* */
const EVENT = "(la fiesta|la boda|la reuni[oó]n|la posada|el bautizo|la quincea[ñn]era|la misa|la clase|la comida|la recepci[oó]n|el cumpleaños|el cumpleanos|la cena|el concierto)";
const NO_EVENT_ESTAR = `(?!.*${at(`${EVENT} (est[aá]|va a estar) (en|a las|el)`)})(?!.*${at(`(d[oó]nde|cu[aá]ndo) est[aá] ${EVENT}`)})`;

const falseFriend = (feedback: string) => ({ feedback, tag: "falso-amigo" });
const possAgree = (feedback: string) => ({ feedback, tag: "posesivo-concordancia" });
const possArticle = (feedback: string) => ({ feedback, tag: "posesivo-articulo" });
const saberConocer = (feedback: string) => ({ feedback, tag: "saber-conocer" });
const aMissing = (feedback: string) => ({ feedback, tag: "a-personal-omitida" });
const aThing = (feedback: string) => ({ feedback, tag: "a-personal-con-cosa" });
const eventEstar = (feedback: string) => ({ feedback, tag: "ser-estar-evento" });

/** Fill one gap (TS). */
const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U20.L01

const LUPITA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Lupita", es: "Les presento a mi gente. Toño es mi compadre: es el padrino de mi hija Sofi. Su esposa, Paty, es mi comadre." },
    { who: "Lupita", es: "Ana es mi compañera de trabajo y también es mi vecina: vive en el depa de enfrente." },
    { who: "Lupita", es: "Memo es mi cuñado, el esposo de mi hermana. Y doña Carmen es mi suegra, la mamá de mi esposo." },
    { who: "Lupita", es: "¿Y el señor del bigote? Es un conocido de la oficina. No sé cómo se llama, ¡qué pena!" },
  ],
};

const L01: Lesson = {
  id: "U20.L01",
  slug: "u20-l01",
  title: "Amigos, novios, compadres",
  profile: "PE",
  minutes: "8–10",
  objective: "Name and explain the people in your life, including *compadres*.",
  version: "1",
  after: ["U19.L08"],
  activities: [
    {
      id: "U20.L01.a01",
      kind: "explain",
      step: 1,
      title: "Lupita's people",
      concepts: [CARD.novio, CARD.pareja, CARD.amigo, CARD.vecino, CARD.jefe, CARD.companero, CARD.conocido, CARD.padrino, CARD.madrina, CARD.compadre, CARD.comadre, CARD.suegro, CARD.suegra, CARD.cunado, CARD.cunada, CARD.embarazada],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el novio / la novia · la pareja · el esposo / la esposa", en: "boyfriend / girlfriend (also the groom / bride) · partner · husband / wife" },
            { es: "el amigo · el mejor amigo · el compañero de trabajo · el vecino · el conocido · el jefe", en: "friend · best friend · coworker · neighbour · acquaintance · boss" },
            { es: "el suegro · el cuñado · el sobrino · el nieto · el primo", en: "father-in-law · brother-in-law · nephew · grandson · cousin" },
            { es: "el padrino / la madrina · el compadre / la comadre", en: "godfather / godmother · see below" },
          ],
        },
        { kind: "text", text: "**Compadres.** In Mexico, when you are godparent (*padrino, madrina*) to someone's child, you and the child's parents become *compadres*. It's a strong, lifelong bond, and very common. Among friends, *compadre* can also just mean a close buddy." },
        { kind: "note", text: "*Amigo* and *novio* aren't the same: a *novio* is a romantic partner. ✗ *Estoy embarazada* = I'm pregnant! «I'm embarrassed» in Mexico is *me da pena*. A flatmate: *compañero de depa*, and very often *roomie*. *Cuate* = buddy (informal, Mexico)." },
      ],
    },
    pick("U20.L01.a02", CARD.compadre, "*Mi compadre Toño* is…", ["the godfather of my child (or a very close friend)", "my cousin", "my boss"], 0, "Toño is the *padrino* of Lupita's daughter, so they are *compadres*."),
    pick("U20.L01.a03", CARD.embarazada, "*Mi cuñada está embarazada* means…", ["My sister-in-law is pregnant.", "My sister-in-law is embarrassed."], 0, "*Embarazada* = pregnant.", { wrong: { 1: falseFriend("A false friend: *embarazada* = pregnant. Embarrassed: *le da pena*.") } }),
    bank("U20.L01.a15", "basico-familia-y-personas-suegra", "Lupita's map: *La mamá de mi esposo es mi ___.*", ["cuñada", "suegra", "comadre"], 1, "Your spouse's mother is your *suegra*; your spouse's sister is your *cuñada*."),
    read("U20.L01.a04", CARD.compadre, "*Lee y contesta*: who is Toño to Lupita?", LUPITA, ["(compadre|compa|godfather|godparent|padrino)"], "Her compadre: the godfather of her daughter.", "*Toño es mi compadre: es el padrino de mi hija.*"),
    read("U20.L01.a05", CARD.companero, "*Lee y contesta*: who is Ana to Lupita? (two things)", LUPITA, ["(work|trabajo|colleague|coworker|co-worker|companera)", "(neighbo|vecina)"], "Her coworker and her neighbour.", "*Mi compañera de trabajo y también mi vecina.*"),
    read("U20.L01.a06", CARD.suegra, "*Lee y contesta*: who is doña Carmen?", LUPITA, ["(mother-in-law|mother in law|suegra|husband's mo|husbands mo)"], "Her mother-in-law.", "*Mi suegra, la mamá de mi esposo.*"),
    gap("U20.L01.a07", CARD.cunado, "El esposo de mi hermana es mi ___.", ["cuñado"], "*Mi cuñado*.", { accepted: [{ answer: "cunado", feedback: "Correct; write the *ñ*: *cuñado*.", tag: "letra-enie" }] }),
    gap("U20.L01.a08", CARD.suegra, "La mamá de mi esposa es mi ___.", ["suegra"], "*Mi suegra*."),
    gap("U20.L01.a09", CARD.compadre, "Soy el padrino de la hija de Luis. Luis es mi ___.", ["compadre"], "Godparent and parents: *compadres*."),
    write("U20.L01.a10", CARD.companero, "*Escribe* in Spanish: «Ana is my coworker and also my neighbour.»", ["Ana es mi compañera de trabajo y también mi vecina", "Ana es mi compañera de trabajo y también es mi vecina"], "*Compañera, vecina*: Ana is a woman.", {
      wrong: [{ answer: "Ana es mi compañero de trabajo y también mi vecino", ...agree("Ana is a woman: *compañera, vecina*.") }],
    }),
    write("U20.L01.a11", CARD.meDaPena, "*Escribe* in Spanish, the Mexican way: «I'm embarrassed.»", ["Me da pena"], "*Me da pena.*", {
      accepted: [
        { answer: "Me da vergüenza", feedback: "Correct everywhere. In Mexico *me da pena* is the everyday way.", tag: "variante-regional" },
        { answer: "Tengo vergüenza", feedback: "Understood. *Me da pena* (or *me da vergüenza*) is more natural.", tag: "variante-regional" },
      ],
      wrong: [
        { answer: "Estoy embarazada", ...falseFriend("That means «I'm pregnant»! Embarrassed: *me da pena*.") },
        { answer: "Estoy embarazado", ...falseFriend("*Embarazada* means pregnant. Embarrassed: *me da pena*.") },
      ],
    }),
    own(
      "U20.L01.a12",
      CARD.amigo,
      "Five important people in your life: *escribe* who they are to you.",
      "Mariana es mi mejor amiga. Jorge es mi esposo. Rosa es mi suegra. Beto es mi compañero de trabajo y Lucy es mi vecina.",
      `^${times(4, REL)}(?=.*${at("(es|son)")})${notCopy("Mariana es mi mejor amiga. Jorge es mi esposo. Rosa es mi suegra. Beto es mi compañero de trabajo y Lucy es mi vecina.")}${PARA}$`,
      "What counts: at least four relationships (*es mi vecina, es mi cuñado…*).",
      { long: true },
    ),
    turn(
      "U20.L01.a13",
      CARD.compadre,
      "Your friend Majo is coming to your party. *Escríbele* who three of your guests are.",
      "Toño es mi compadre, Ana es mi vecina y Memo es mi cuñado. ¡Son muy buena onda!",
      `^${times(3, REL)}(?=.*${at("(es|son)")})${PARA}$`,
      "What counts: three guests and who they are to you.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Majo", es: "¡Ya voy para tu fiesta! Oye, ¿quién va a estar? No conozco a nadie." }] } },
    ),
    wrapup("U20.L01.a14", ["The people in your life: *novio, pareja, compañero de trabajo, vecino, conocido, suegro, cuñado*.", "*Compadres*: you and the parents of your godchild.", "*Embarazada* = pregnant; embarrassed = *me da pena*."], ["Next: *es mío, es tuya*."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L02

const L02: Lesson = {
  id: "U20.L02",
  slug: "u20-l02",
  title: "Es mío, es tuya",
  profile: "GR",
  minutes: "7–9",
  objective: "Use the long possessives after *ser* and after a noun, and with an article so you don't repeat the noun.",
  version: "1",
  after: ["U20.L01"],
  activities: [
    {
      id: "U20.L02.a01",
      kind: "explain",
      step: 1,
      title: "Mine, yours, ours",
      concepts: ["G34", CARD.mio, CARD.tuyo, CARD.suyo, CARD.nuestro],
      blocks: [
        { kind: "text", text: "*Mi, tu, su* go before a noun. After *ser* or after the noun, use the long forms: *mío, tuyo, suyo, nuestro*. They agree with the thing owned, not with the owner." },
        {
          kind: "examples",
          items: [
            { es: "—¿De quién es este celular? —Es mío.", en: "Whose is…? It's mine." },
            { es: "La chamarra es mía. Los libros son tuyos.", en: "*mía* agrees with *la chamarra*, even if a man says it" },
            { es: "Mi casa es grande; la tuya es más bonita.", en: "*la tuya* = your house: the article replaces the noun" },
            { es: "Un primo mío vive en Tijuana.", en: "a cousin of mine" },
          ],
        },
        { kind: "note", text: "*Suyo* can mean his, hers, yours (*usted*) or theirs, so in Mexico people usually say *es de él, es de ella, es de usted*. Answering *¿De quién es?*, no article: *Es mío*, not *es el mío*. ✗ *un amigo de mí*." },
      ],
    },
    pick("U20.L02.a02", "G34", "Luis answers: *—¿De quién es esta chamarra? —Es ___.*", ["mía", "mío"], 0, "It agrees with *la chamarra*: *mía*.", { wrong: { 1: possAgree("It agrees with the thing (*la chamarra*), not with Luis: *es mía*.") } }),
    pick("U20.L02.a03", "G34", "*—¿De quién es este celular? —Es ___.*", ["mío", "el mío"], 0, "Answering *¿De quién es?*: *es mío*.", { wrong: { 1: possArticle("Answering *¿De quién es?*, no article: *es mío*.") } }),
    build("U20.L02.a04", "G34", "*Ordena*.", ["Tu depa", "es más grande", "que", "el mío."], "*Tu depa es más grande que el mío.*"),
    gap("U20.L02.a05", "G34", "Los libros son ___. (yours, *tú*)", ["tuyos"], "*Los libros*: *tuyos*.", { wrong: [{ answer: "tuyo", ...possAgree("*Los libros* is plural: *tuyos*.") }] }),
    gap("U20.L02.a06", "G34", "Mi casa es grande; ___ es más bonita. (yours, *tú*)", ["la tuya"], "Replacing *casa*: *la tuya*.", {
      wrong: [
        { answer: "tuya", ...possArticle("Replacing the noun, add the article: *la tuya*.") },
        { answer: "el tuyo", ...possAgree("*Casa* is feminine: *la tuya*.") },
      ],
    }),
    gap("U20.L02.a07", "G34", "Un primo ___ vive en Tijuana. (of mine)", ["mío"], "*Un primo mío*.", { wrong: [{ answer: "de mí", feedback: "After the noun, the long form: *un primo mío*.", tag: "posesivo-de-mi" }] }),
    write("U20.L02.a08", "G34", "*Escribe* in Spanish: «Is the blue cap yours?» (*tú*)", ["¿La gorra azul es tuya?", "¿Es tuya la gorra azul?"], "*La gorra*: *tuya*.", {
      accepted: [{ answer: "¿La cachucha azul es tuya?", feedback: "Correct: *cachucha* is very Mexican too.", tag: "variante-regional" }],
      wrong: [{ answer: "¿La gorra azul es tuyo?", ...possAgree("*La gorra*: *tuya*.") }],
    }),
    write("U20.L02.a09", "G34", "*Escribe* in Spanish, the usual Mexican way: «It's hers.»", ["Es de ella"], "*Es de ella*: clear, and what people say.", {
      accepted: [{ answer: "Es suya", feedback: "Correct. *Suya* could also mean his, yours or theirs, so in Mexico *es de ella* is more usual.", tag: "suyo-ambiguo" }],
    }),
    own(
      "U20.L02.a10",
      "G34",
      "Compare three of your things with a friend's, without repeating the noun (*el mío, la suya…*).",
      "Mi carro es viejo; el de Beto es nuevo. Mi casa es pequeña, pero la mía tiene jardín y la suya no. Mis perros son más tranquilos que los suyos.",
      `^${times(2, ART_POSS)}${notCopy("Mi carro es viejo; el de Beto es nuevo. Mi casa es pequeña, pero la mía tiene jardín y la suya no. Mis perros son más tranquilos que los suyos.")}${PARA}$`,
      "What counts: two *el mío, la tuya, los suyos…* (or *el de Beto*), agreeing with the thing.",
      { long: true },
    ),
    turn(
      "U20.L02.a11",
      "G34",
      "After your party, a friend left things at your house. *Contesta*: ask if one thing is hers, and say whose another one is.",
      "¿La gorra azul es tuya? La chamarra negra es de Memo, y los lentes son míos.",
      `^(?=.*¿)${times(2, `(${POSS}|de (él|el|ella|${W}))`)}(?=.*${at(POSS)})${PARA}$`,
      "What counts: a question with *tuyo / tuya* and whose something is.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Paty", es: "¡Qué buena fiesta! Oye, creo que dejé algo en tu casa. ¿Qué cosas se quedaron?" }, { who: "Tú (en la mesa)", es: "una gorra azul · una chamarra negra · unos lentes" }] } },
    ),
    wrapup("U20.L02.a12", ["*Mío, tuyo, suyo, nuestro* after *ser* or a noun; they agree with the thing.", "*El mío, la tuya* replace the noun; *¿De quién es? — Es mío*.", "In Mexico, *es de él / de ella* is clearer than *suyo*."], ["Next: *saber* or *conocer*."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L03

const OFFICE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Lalo", es: "¿Ya conoces a la nueva jefa?" },
    { who: "Ceci", es: "No, todavía no la conozco. Pero sé que es de Monterrey y que sabe hablar tres idiomas." },
    { who: "Lalo", es: "¿Y sabes si es buena onda?" },
    { who: "Ceci", es: "No sé. ¡Ahorita la conocemos, viene a la junta!" },
  ],
};

const L03: Lesson = {
  id: "U20.L03",
  slug: "u20-l03",
  title: "Sé y conozco",
  profile: "GR",
  minutes: "8–10",
  objective: "Choose between *saber* and *conocer*, in the present.",
  version: "1",
  after: ["U20.L02"],
  activities: [
    {
      id: "U20.L03.a01",
      kind: "explain",
      step: 1,
      title: "Two verbs for «to know»",
      concepts: ["G48", CARD.saber, CARD.conocer, CARD.noSe],
      blocks: [
        { kind: "text", text: "English has one verb, *to know*; Spanish has two. **Saber**: information, or how to do something. **Conocer**: being familiar with a person, a place or a thing." },
        {
          kind: "examples",
          items: [
            { es: "Sé tu dirección. · ¿Sabes dónde está? · No sé.", en: "information (also *saber que, dónde, cuándo, si*)" },
            { es: "¿Sabes cocinar? · Sé nadar.", en: "*saber* + infinitive = know how to" },
            { es: "Conozco a Ana. · ¿Conoces Guanajuato? · ¿Conoces este restaurante?", en: "a person (with *a*), a place, a thing" },
            { es: "sé, sabes, sabe, sabemos, saben · conozco, conoces, conoce, conocemos, conocen", en: "*sé* and *conozco*: irregular *yo*" },
          ],
        },
        { kind: "note", text: "*Sé* (I know) has an accent; *se* is the pronoun. *Sé nadar* = I know how to swim; *puedo nadar* = I can (today, here). ✗ *Conozco nadar* · ✗ *Sé a Ana* · ✗ *conozo*." },
      ],
    },
    pick("U20.L03.a02", "G48", "*Completa*: *___ nadar.*", ["Sé", "Conozco"], 0, "How to do something: *saber*.", { wrong: { 1: saberConocer("Knowing how to do something: *sé nadar*.") } }),
    pick("U20.L03.a03", "G48", "*Completa*: *¿___ a mi novio?*", ["Conoces", "Sabes"], 0, "A person: *conocer*.", { wrong: { 1: saberConocer("A person: *¿Conoces a mi novio?*") } }),
    pick("U20.L03.a04", "G48", "*Completa*: *¿___ dónde está la farmacia?*", ["Sabes", "Conoces"], 0, "Information (*dónde*): *saber*.", { wrong: { 1: saberConocer("*Dónde, qué, si…* is information: *¿Sabes dónde…?*") } }),
    read("U20.L03.a05", "G48", "*Lee y contesta*: what does Ceci know about the new boss?", OFFICE, ["monterrey", "(three|tres|3)"], "She's from Monterrey and speaks three languages.", "*Sé que es de Monterrey y que sabe hablar tres idiomas.*"),
    read("U20.L03.a06", "G48", "*Lee y contesta*: has Ceci met the new boss?", OFFICE, ["(no|not|todav|yet)"], "Not yet.", "*Todavía no la conozco*: she knows things about her, but hasn't met her.", { not: "^(yes|si)" }),
    gap("U20.L03.a07", "G48", "Yo no ___ a tu novio. (*conocer*)", ["conozco"], "*Yo conozco*.", {
      wrong: [
        { answer: "conozo", feedback: "Write the *c* too: *conozco*.", tag: "yo-irregular-regularizado" },
        { answer: "conoco", feedback: "*Yo conozco*, with *zc*.", tag: "yo-irregular-regularizado" },
      ],
    }),
    gap("U20.L03.a08", "G48", "No ___ dónde vive. (*saber*, yo)", ["sé"], "*Yo sé*.", { wrong: [{ answer: "sabo", feedback: "*Saber* has an irregular *yo*: *sé*.", tag: "yo-irregular-regularizado" }] }),
    write("U20.L03.a09", "G48", "*Escribe* in Spanish: «Do you know how to cook?» (*tú*)", ["¿Sabes cocinar?"], "How to: *¿Sabes cocinar?*", { wrong: [{ answer: "¿Conoces cocinar?", ...saberConocer("Knowing how to do something: *saber*.") }] }),
    write("U20.L03.a10", "G48", "*Escribe* in Spanish: «I don't know your boyfriend.» (*tú*)", ["No conozco a tu novio"], "A person: *conocer*, with *a*.", {
      wrong: [
        { answer: "No sé a tu novio", ...saberConocer("A person: *No conozco a tu novio*.") },
        { answer: "No conozco tu novio", ...aMissing("A person after *conocer* takes *a*: *a tu novio* (next lesson).") },
      ],
    }),
    write("U20.L03.a11", "G48", "*Escribe* in Spanish: «Do you know if the bank is open?» (*tú*)", ["¿Sabes si el banco está abierto?"], "Information (*si*): *saber*.", { wrong: [{ answer: "¿Conoces si el banco está abierto?", ...saberConocer("*Si…* is information: *¿Sabes si…?*") }] }),
    own(
      "U20.L03.a12",
      "G48",
      "*Escribe*: two things you know how to do, a place you know, and a person you know (or don't).",
      "Sé cocinar y sé manejar. Conozco Oaxaca, pero no conozco Chiapas. Conozco a la mamá de mi vecina.",
      `^(?=.*${at(`${SABER} ${W}(ar|er|ir)`)})(?=.*${at(CONOCER)})${NO_SABER_SLIPS}${notCopy("Sé cocinar y sé manejar. Conozco Oaxaca, pero no conozco Chiapas. Conozco a la mamá de mi vecina.")}${PARA}$`,
      "What counts: *sé* + an infinitive, and *conozco* with a place or a person.",
      { long: true },
    ),
    turn(
      "U20.L03.a13",
      "G48",
      "A new coworker asks you two things. *Contesta*.",
      "Sí, conozco a una dentista muy buena. No sé la dirección exacta, pero sé que está en la calle Hidalgo.",
      `^(?=.*${at(CONOCER)})(?=.*${at(SABER)})${NO_SABER_SLIPS}${PARA}$`,
      "What counts: *conozco* for the dentist and *sé / no sé* for where.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Julia", es: "Oye, ¿conoces a un buen dentista por aquí? ¿Y sabes dónde está su consultorio?" }] } },
    ),
    wrapup("U20.L03.a14", ["*Saber*: information and how to (*sé nadar, ¿sabes si…?*).", "*Conocer*: people (with *a*), places, things.", "*Sé, conozco*: irregular *yo*."], ["Next: the *a* in *Conozco a Ana*."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L04

const L04: Lesson = {
  id: "U20.L04",
  slug: "u20-l04",
  title: "Conozco a Ana: la a personal",
  profile: "GR",
  minutes: "7–9",
  objective: "Put *a* before a person who receives the action.",
  version: "1",
  after: ["U20.L03"],
  activities: [
    {
      id: "U20.L04.a01",
      kind: "explain",
      step: 1,
      title: "An a English doesn't have",
      concepts: ["G48", CARD.visitar, CARD.buscar, CARD.esperar, CARD.llamar, CARD.ayudar, CARD.extranar],
      blocks: [
        { kind: "text", text: "When a specific person receives the action, put *a* before them. With things, no *a*. With *tener* and *hay*, usually no *a*. *A* + *el* = *al*." },
        {
          kind: "examples",
          items: [
            { es: "Veo a mi mamá. · Veo la tele.", en: "a person · a thing" },
            { es: "Visito a mis abuelos los domingos.", en: "" },
            { es: "¿Conoces al novio de Paty?", en: "*a* + *el* = *al*" },
            { es: "Busco a la señora López. · Busco un departamento.", en: "" },
            { es: "Tengo un primo en Chicago.", en: "*tener*: no *a*" },
            { es: "Extraño a mi familia.", en: "I miss my family (*extrañar*, Mexico)" },
          ],
        },
        { kind: "note", text: "People often use it with a much-loved pet too: *Saco a pasear al perro*. *Echar de menos* (to miss) is common in Spain; in Mexico, *extrañar*." },
      ],
    },
    pick("U20.L04.a02", "G48", "Which one is right?", ["Visito a mis abuelos los domingos.", "Visito mis abuelos los domingos."], 0, "People: *visito a mis abuelos*.", { wrong: { 1: aMissing("*Mis abuelos* are people: *visito a mis abuelos*.") } }),
    pick("U20.L04.a03", "G48", "Which one is right?", ["Veo la tele en la noche.", "Veo a la tele en la noche."], 0, "A thing: no *a*.", { wrong: { 1: aThing("*La tele* is a thing: no *a*.") } }),
    pick("U20.L04.a04", "G48", "Which one is right?", ["Tengo dos hermanos.", "Tengo a dos hermanos."], 0, "With *tener*: no *a*.", { wrong: { 1: aThing("With *tener*, usually no *a*: *tengo dos hermanos*.") } }),
    bank("U20.L04.a14", "G48", "*a* or nothing? *Visito ___ mi abuela los domingos.*", ["(nothing)", "a"], 1, "A specific person after the verb takes *a*: *Visito a mi abuela*.", { wrong: { 0: { feedback: "Your grandmother is a person, so you need the personal *a*.", tag: "a-personal-omitida" } } }),
    gap("U20.L04.a05", "G48", "¿Conoces ___ novio de Paty?", ["al"], "*A* + *el* = *al*.", {
      wrong: [
        { answer: "a el", feedback: "*A* + *el* join: *al novio*.", tag: "a-el" },
        { answer: "el", ...aMissing("A person: *a* + *el* = *al novio*.") },
      ],
    }),
    gap("U20.L04.a06", "G48", "Busco ___ departamento cerca del metro.", ["un"], "A thing: no *a*: *busco un departamento*.", { wrong: [{ answer: "a un", ...aThing("A flat is a thing: *busco un departamento*.") }] }),
    gap("U20.L04.a07", "G48", "Espero ___ mi hermana en la estación.", ["a"], "A person: *espero a mi hermana*.", { wrong: [{ answer: "por", feedback: "*Esperar* already means «wait for»: *espero a mi hermana*.", tag: "esperar-por" }] }),
    write("U20.L04.a08", "G48", "*Escribe* in Spanish: «I miss my mom.»", ["Extraño a mi mamá"], "*Extrañar a* + a person.", {
      accepted: [
        { answer: "Echo de menos a mi mamá", feedback: "Correct, and common in Spain. In Mexico: *extraño a mi mamá*.", tag: "variante-regional" },
        { answer: "Extraño a mi madre", feedback: "Correct. In everyday Mexican Spanish: *mi mamá*.", tag: "variante-regional" },
      ],
      wrong: [{ answer: "Extraño mi mamá", ...aMissing("A person: *extraño a mi mamá*.") }],
    }),
    write("U20.L04.a09", "G48", "*Escribe* in Spanish: «I'm looking for Mrs. López.»", ["Busco a la señora López"], "A person: *busco a la señora López*.", { wrong: [{ answer: "Busco la señora López", ...aMissing("A person: *busco a la señora López*.") }] }),
    write("U20.L04.a10", "G48", "*Escribe* in Spanish: «I call my boss every morning.»", ["Llamo a mi jefe todas las mañanas", "Llamo a mi jefa todas las mañanas", "Le hablo a mi jefe todas las mañanas", "Le hablo a mi jefa todas las mañanas"], "*Llamo a mi jefe* (in Mexico also *le hablo a mi jefe*).", {
      wrong: [{ answer: "Llamo mi jefe todas las mañanas", ...aMissing("A person: *llamo a mi jefe*.") }],
    }),
    own(
      "U20.L04.a11",
      "G48",
      "Your weekend: *escribe* what you do with three people and with one or two things.",
      "El sábado visito a mis abuelos y ayudo a mi papá en el jardín. El domingo veo una película y llamo a mi hermana.",
      `^${times(2, A_PERSON)}${NO_A_SLIPS}${notCopy("El sábado visito a mis abuelos y ayudo a mi papá en el jardín. El domingo veo una película y llamo a mi hermana.")}${PARA}$`,
      "What counts: *a* with at least two people (*visito a mis abuelos, al vecino*), and none with things.",
      { long: true, wrong: [{ answer: "El sábado visito mis abuelos y veo a la tele.", ...aMissing("*Visito a mis abuelos* (a person), *veo la tele* (a thing).") }] },
    ),
    own(
      "U20.L04.a12",
      "G48",
      "A message to a friend: who do you miss from home, and who do you visit here?",
      "¡Hola, Caro! Extraño mucho a mi familia y a mis amigos de la universidad. Aquí visito a mi prima los fines de semana y a veces ayudo a mi vecina con sus perros.",
      `^(?=.*${at("(extraño|extrano|extrañamos) (mucho )?(a|al)")})${times(2, A_PERSON)}${NO_A_SLIPS}${notCopy("¡Hola, Caro! Extraño mucho a mi familia y a mis amigos de la universidad. Aquí visito a mi prima los fines de semana y a veces ayudo a mi vecina con sus perros.")}${PARA}$`,
      "What counts: *extraño a…* and another person with *a*.",
      { long: true },
    ),
    wrapup("U20.L04.a13", ["A person who receives the action takes *a*: *visito a, conozco a, extraño a*.", "Things don't; nor does *tener*: *tengo dos hermanos*.", "*A* + *el* = *al*."], ["Next: where and when a party *is*."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L05

const AGENDA: Block = {
  kind: "sign",
  style: "street",
  lines: ["Sáb 14 · Boda de Lalo y Memo · 6:00 p. m. · Jardín Las Flores, Cuernavaca", "Dom 15 · Bautizo de Sofi · 12:00 · Parroquia de San José", "Vie 20 · Posada de la oficina · 8:00 p. m. · Salón Los Arcos"],
  caption: "Your diary for December",
};

const L05: Lesson = {
  id: "U20.L05",
  slug: "u20-l05",
  title: "La fiesta es en casa de Ana",
  profile: "GR",
  minutes: "6–8",
  objective: "Use *ser* for where and when an event takes place, and *estar* for where people and things are.",
  version: "1",
  after: ["U20.L04"],
  activities: [
    {
      id: "U20.L05.a01",
      kind: "explain",
      step: 1,
      title: "Ser = takes place",
      concepts: ["G126", CARD.fiesta, CARD.boda, CARD.reunion, CARD.bautizo, CARD.laFiestaEs],
      blocks: [
        { kind: "text", text: "You learned *estar* for location: *La casa está en el centro*. But for events (a party, a class, a meeting, a wedding), use *ser*. Think: *ser* = takes place." },
        {
          kind: "examples",
          items: [
            { es: "La fiesta es en casa de Ana.", en: "the party takes place at Ana's" },
            { es: "La boda es el sábado a las siete.", en: "when: *ser* too" },
            { es: "—¿Dónde es la reunión? —Es en la sala 4.", en: "" },
            { es: "Ana está en la fiesta. · El salón está en la avenida Juárez.", en: "a person, a building: *estar*" },
          ],
        },
        { kind: "note", text: "*Un salón de fiestas* is a party hall, very common in Mexico for weddings and *XV años*. A *posada* is a Christmas party in December." },
      ],
    },
    pick("U20.L05.a02", "G126", "*Completa*: *La fiesta ___ en casa de Ana.*", ["es", "está"], 0, "An event: *es*.", { wrong: { 1: eventEstar("A party is an event: it *is* somewhere: *la fiesta es en…*") } }),
    pick("U20.L05.a03", "G126", "*Completa*: *Ana ___ en la fiesta.*", ["está", "es"], 0, "A person: *está*.", { wrong: { 1: serEstar("Ana is a person: *Ana está en la fiesta*.") } }),
    pick("U20.L05.a04", "G126", "*Completa*: *El salón de fiestas ___ en la avenida Juárez.*", ["está", "es"], 0, "A building: *está*.", { wrong: { 1: serEstar("The hall is a place, not an event: *está*.") } }),
    write("U20.L05.a05", "G126", "*Escribe* in Spanish: «The wedding is on Saturday at seven.»", ["La boda es el sábado a las siete", "La boda es el sábado a las 7"], "An event: *la boda es…*", { wrong: [{ answer: "La boda está el sábado a las siete", ...eventEstar("An event: *la boda es el sábado*.") }] }),
    write("U20.L05.a06", "G126", "*Escribe* in Spanish: «Where is the meeting?»", ["¿Dónde es la reunión?"], "An event: *¿Dónde es la reunión?*", { wrong: [{ answer: "¿Dónde está la reunión?", ...eventEstar("A meeting is an event: *¿Dónde es…?* You'll hear *está* in speech too, but *es* is the rule.") }] }),
    write("U20.L05.a07", "G126", "*Lee la agenda y escribe*: where and when is Sofi's baptism? (a sentence)", ["El bautizo es el domingo a las doce en la Parroquia de San José"], "*El bautizo es el domingo a las doce en la Parroquia de San José.*", {
      scene: AGENDA,
      pattern: `^(?=.*${at("es")})(?=.*(domingo|12|doce))(?=.*(parroquia|san jos[eé]))${NO_EVENT_ESTAR}${PARA}$`,
      wrong: [{ answer: "El bautizo está el domingo en la Parroquia de San José", ...eventEstar("An event: *el bautizo es…*") }],
    }),
    write("U20.L05.a08", "G126", "*Lee la agenda y escribe*: where and when is the office posada?", ["La posada es el viernes a las ocho en el Salón Los Arcos"], "*La posada es el viernes a las ocho en el Salón Los Arcos.*", {
      scene: AGENDA,
      pattern: `^(?=.*${at("es")})(?=.*(viernes|20|ocho|8))(?=.*arcos)${NO_EVENT_ESTAR}${PARA}$`,
      wrong: [{ answer: "La posada está en el Salón Los Arcos", ...eventEstar("An event: *la posada es en…*") }],
    }),
    own(
      "U20.L05.a09",
      "G126",
      "Right now, where are three people you know? *Escribe*.",
      "Mi mamá está en su casa. Mi jefe está en una reunión y mis hijos están en la escuela.",
      `^${times(2, "(est[aá]|est[aá]n)")}(?!.*${at(`(mi|mis|tu|su) ${REL} (es|son) en`)})${notCopy("Mi mamá está en su casa. Mi jefe está en una reunión y mis hijos están en la escuela.")}${PARA}$`,
      "What counts: people with *está / están*.",
      { long: true, wrong: [{ answer: "Mi mamá es en su casa.", ...serEstar("A person: *mi mamá está en su casa*.") }] },
    ),
    turn(
      "U20.L05.a10",
      "G126",
      "A coworker asks about the office posada. *Contesta* both questions.",
      "La posada es en el Salón Los Arcos, el viernes a las ocho. El salón está en la avenida Juárez, cerca del metro.",
      `^(?=.*${at("es (en|el)")})(?=.*${at("est[aá] (en|cerca|a|junto|enfrente|frente|al lado|por)")})${NO_EVENT_ESTAR}${PARA}$`,
      "What counts: *la posada es en…* and *el salón está en…*",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Iván", es: "Oye, ¿dónde es la posada de la oficina? ¿Y dónde está ese salón? No lo conozco." }, { who: "Tú (tu agenda)", es: "Salón Los Arcos · viernes, 8:00 p. m. · avenida Juárez, cerca del metro" }] } },
    ),
    wrapup("U20.L05.a11", ["Events take place with *ser*: *la fiesta es en casa de Ana, la boda es el sábado*.", "People and buildings: *estar*."], ["Next: a quinceañera invitation."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L06

const INVITATION: Block = {
  kind: "dialogue",
  lines: [
    { who: "Invitación", es: "Con la bendición de Dios y el cariño de mis padres, Rocío Herrera y Jorge Salas, y de mis padrinos, Toño y Paty Ruiz, tengo el honor de invitarle a celebrar mis XV años." },
    { who: "Valeria Salas Herrera", es: "Sábado 12 de abril de 2027." },
    { who: "Misa", es: "6:00 p. m., Parroquia de San Juan, Puebla." },
    { who: "Recepción", es: "8:00 p. m., Salón Los Jardines, avenida Reforma 210." },
    { who: "Favor de confirmar", es: "Antes del 30 de marzo, al 222 145 6080." },
  ],
};
const COUSINS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Karla", es: "¿Ya sabes qué te vas a poner para los quince de Vale?" },
    { who: "Jimena", es: "Un vestido azul, largo. ¿Y tú?" },
    { who: "Karla", es: "Uno rosa. Ay, estoy muy nerviosa: voy a bailar el vals con los chambelanes y todavía no me sé bien los pasos." },
    { who: "Jimena", es: "¿Quiénes son los chambelanes?" },
    { who: "Karla", es: "Son seis amigos de Vale de la escuela. Bailan con ella y con las damas." },
    { who: "Jimena", es: "¿Y qué le regalamos?" },
    { who: "Karla", es: "Mi tía dice que Vale quiere un reloj. Entre las dos le podemos comprar uno bonito." },
  ],
};

const L06: Lesson = {
  id: "U20.L06",
  slug: "u20-l06",
  title: "La quinceañera",
  profile: "CO",
  minutes: "9–11",
  objective: "Read an invitation and follow a conversation about a celebration: who, when, where, what to bring and what happens.",
  version: "1",
  after: ["U20.L05"],
  activities: [
    {
      id: "U20.L06.a01",
      kind: "explain",
      step: 1,
      title: "Reading an invitation",
      concepts: ["P19", CARD.quinceanera, CARD.celebrar, CARD.regalo],
      blocks: [
        { kind: "text", text: "A Mexican invitation names the parents and the godparents (*padrinos*). Look for: who celebrates, the date, the time and place of the Mass and of the party, and *Favor de confirmar* (please RSVP)." },
        {
          kind: "examples",
          items: [
            { es: "los XV años (los quince años) · la quinceañera", en: "XV is read *quince*: a girl's 15th birthday, and the girl" },
            { es: "la misa · la recepción · el vals · los chambelanes · las damas", en: "the Mass · the party · the waltz · the young men who dance with her · her friends in the court" },
            { es: "tengo el honor de invitarle · favor de confirmar", en: "formal invitation phrases" },
          ],
        },
        { kind: "note", text: "A *quinceañera* is a common custom in Mexico, not a universal one: many families have a Mass, a waltz and godparents who help pay for parts of the party; others just have a big dinner. The Mass here is about the time and the place." },
      ],
    },
    bank("U20.L06.a11", "P19", "Fill in the invitation card: whose party is it? *Los XV años de ___*", ["Valeria", "la familia", "Reforma"], 0, "The invitation is for Valeria's fifteenth birthday: *los XV años de Valeria*."),
    read("U20.L06.a02", "P19", "*Lee y contesta*: whose party is it, and how old is she turning?", INVITATION, ["valeria", "(15|quince|fifteen|xv)"], "Valeria's; she's turning fifteen.", "*Mis XV años*: XV is *quince*."),
    read("U20.L06.a03", "G126", "*Lee y contesta*: what time is the Mass?", INVITATION, ["(6|18|seis|six)"], "At 6 p.m.", "*Misa: 6:00 p. m.* The party is later, at eight.", { not: "(8|ocho|eight|20)" }),
    read("U20.L06.a04", "G126", "*Lee y contesta*: where is the party?", INVITATION, ["(jardines|reforma|salon|hall)"], "At the Salón Los Jardines, avenida Reforma 210.", "*Recepción: Salón Los Jardines.*", { not: "(parroquia|church)" }),
    read("U20.L06.a05", "P19", "*Lee y contesta*: what do they ask the guests to do, and by when?", INVITATION, ["(confirm|rsvp|reply|let them know|call|llamar|avisar)", "(30|march|marzo)"], "Confirm by March 30.", "*Favor de confirmar antes del 30 de marzo.*"),
    read("U20.L06.a06", "P19", "*Lee la conversación y contesta*: who are the chambelanes?", COUSINS, ["(friend|amig|school|escuela|boys|young men|chavos|six|seis|6)"], "Six school friends of Vale's who dance with her.", "*Son seis amigos de Vale de la escuela.*"),
    read("U20.L06.a07", "P19", "*Lee y contesta*: why do you think Karla is nervous?", COUSINS, ["(dance|bailar|baila|vals|waltz|steps|pasos)"], "She has to dance the waltz and doesn't know the steps well yet.", "She doesn't say «because», but she explains: *voy a bailar el vals… y todavía no me sé bien los pasos.*"),
    read("U20.L06.a08", CARD.regalo, "*Lee y contesta*: what are the cousins going to give Vale?", COUSINS, ["(watch|reloj)"], "A watch, together.", "*Vale quiere un reloj. Entre las dos le podemos comprar uno.*"),
    own(
      "U20.L06.a09",
      "G126",
      "The church is 40 minutes from your house. What time do you need to leave for the Mass? *Escribe* one or two sentences.",
      "Tengo que salir de mi casa a las cinco y cuarto, porque la misa es a las seis y el camino es de cuarenta minutos.",
      `^(?=.*${at("(salgo|salimos|voy a salir|vamos a salir|tengo que salir|tenemos que salir|hay que salir|necesito salir)")})(?=.*(\\d|una|dos|tres|cuatro|cinco|seis))${NO_EVENT_ESTAR}${notCopy("Tengo que salir de mi casa a las cinco y cuarto, porque la misa es a las seis y el camino es de cuarenta minutos.")}${PARA}$`,
      "What counts: when you leave (*salgo a las…*), before 5:20.",
      { long: true, scene: INVITATION },
    ),
    wrapup("U20.L06.a10", ["You found who, when, where and *favor de confirmar* in an invitation.", "You followed a conversation about a quinceañera and inferred why Karla is nervous."], ["Next: answering the invitation."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L07

const TONO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Toño (tu compadre)", es: line }] });

const L07: Lesson = {
  id: "U20.L07",
  slug: "u20-l07",
  title: "¡Felicidades!",
  profile: "ES",
  minutes: "10–12",
  objective: "Congratulate, answer an invitation (accept, or explain why you'll be late) and ask for the missing details.",
  version: "1",
  after: ["U20.L06"],
  activities: [
    {
      id: "U20.L07.a01",
      kind: "explain",
      step: 1,
      title: "Congratulating and answering",
      concepts: ["P19", "P09", CARD.felicidades, CARD.cumpleanos, CARD.claroQueSi, CARD.quePena, CARD.felicitar, CARD.pastel],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¡Felicidades! · ¡Feliz cumpleaños! · ¡Muchas felicidades a la quinceañera!", en: "congratulating" },
            { es: "¡Claro que sí! Ahí estaremos.", en: "accepting (*ahí estaremos*: «we'll be there», a set phrase)" },
            { es: "Qué pena, es que… · Muchas gracias por la invitación.", en: "declining or arriving late, with a reason and thanks" },
            { es: "¿A qué hora es? · ¿Dónde es la recepción? · ¿Llevo algo?", en: "asking for details (events: *ser*)" },
          ],
        },
        { kind: "note", text: `*Felicitaciones* is correct; in Mexico *¡Felicidades!* is what people usually say. On birthdays people sing *Las mañanitas*, the Mexican birthday song. ${SPEAKING_NOTE}` },
      ],
    },
    build("U20.L07.a02", "P19", "*Ordena* the reply.", ["¡Muchas felicidades, Valeria!", "Gracias por la invitación.", "Claro que sí vamos.", "¿La recepción es en el mismo lugar que la misa?"], "Congratulate, thank, accept, ask."),
    write("U20.L07.a03", "P19", "*Escribe* in Spanish: «Happy birthday!»", ["¡Feliz cumpleaños!"], "*¡Feliz cumpleaños!* (also *¡Felicidades!*)", { accepted: [{ answer: "¡Felicidades!", feedback: "Correct, and very Mexican. Word for word: *¡Feliz cumpleaños!*", tag: "variante-regional" }] }),
    write("U20.L07.a04", "P09", "*Escribe* in Spanish: «Thanks for the invitation. Should I bring something?»", ["Gracias por la invitación. ¿Llevo algo?", "Muchas gracias por la invitación. ¿Llevo algo?"], "*¿Llevo algo?*: the present asks «shall I…?»", {
      accepted: [{ answer: "Gracias por la invitación. ¿Traigo algo?", feedback: "Correct: *traigo* if you're talking from the host's point of view; *llevo* is the usual question.", tag: "variante-regional" }],
    }),
    turn(
      "U20.L07.a05",
      "P19",
      "*La invitación.* Your compadre sends the invitation. Congratulate and thank him.",
      "¡Muchas felicidades a Valeria, compadre! Gracias por la invitación.",
      `^(?=.*(felicidades|felicitaciones|feliz|qu[eé] emoci[oó]n))(?=.*gracias)${PARA}$`,
      "What counts: *felicidades* and *gracias por la invitación*.",
      { long: true, scene: TONO("¡Compadre! Te mando la invitación de los XV de Valeria. Es el sábado 12. ¡Ojalá puedan venir!"), wrong: [{ answer: "Gracias.", feedback: "Congratulate first: *¡Muchas felicidades a Valeria!*", tag: "respuesta-incompleta" }] },
    ),
    turn(
      "U20.L07.a06",
      "P09",
      "You have another commitment that afternoon: you can't make the Mass, only the party. Tell him, with *es que*.",
      "Qué pena, compadre, es que ese día tengo un compromiso en la tarde. No llego a la misa, pero sí vamos a la recepción.",
      `^(?=.*${at("(es que|porque)")})(?=.*(recepci[oó]n|fiesta|despu[eé]s|m[aá]s tarde|llego|vamos|voy))${NO_EVENT_ESTAR}${PARA}$`,
      "What counts: a reason with *es que* and that you'll come to the party.",
      { long: true, scene: TONO("¿Entonces sí vienen a la misa?"), wrong: [{ answer: "No.", feedback: "Give a reason and say what you *can* do: *Es que… pero sí vamos a la recepción*.", tag: "rechazo-sin-razon" }] },
    ),
    turn(
      "U20.L07.a07",
      "G126",
      "Ask him two things you need to know (for example where the party is, and whether to bring something).",
      "¿Dónde es la recepción? ¿Y llevamos algo?",
      `^(?=(.*?¿){2})${NO_EVENT_ESTAR}${PARA}$`,
      "What counts: two questions; an event *is* somewhere: *¿Dónde es…?*",
      { long: true, scene: TONO("¡No te preocupes! Lo importante es que vengan."), wrong: [{ answer: "¿Dónde está la fiesta? ¿Llevo algo?", ...eventEstar("An event: *¿Dónde es la fiesta?*") }] },
    ),
    turn(
      "U20.L07.a08",
      CARD.novio,
      "He asks who you're coming with. *Contesta* and say who that person is.",
      "Voy con mi novia, Clara. Es maestra y es muy buena onda. ¡Ya la vas a conocer!",
      `^(?=.*${at("(voy|vamos|vengo|venimos|llego|llegamos) con")})(?=.*${REL})${PARA}$`,
      "What counts: *voy con…* and who they are (*mi novia, un amigo…*).",
      { long: true, scene: TONO("La recepción es en el Salón Los Jardines y no tienen que llevar nada. ¿Y con quién vienes?") },
    ),
    own(
      "U20.L07.a09",
      "P19",
      "*Escribe* a card for Valeria (about 30 words): congratulate her and wish her a lovely day.",
      "Querida Valeria: ¡Muchas felicidades en tus quince años! Eres una muchacha muy inteligente y cariñosa. Te deseamos un día precioso con tu familia y tus amigos. Con cariño, Sam y Clara.",
      `^${words(20)}(?=.*(felicidades|felicitaciones|feliz))${notCopy("Querida Valeria: ¡Muchas felicidades en tus quince años! Eres una muchacha muy inteligente y cariñosa. Te deseamos un día precioso con tu familia y tus amigos. Con cariño, Sam y Clara.")}${PARA}$`,
      "What counts: about 30 words, with *felicidades*.",
      { long: true },
    ),
    wrapup("U20.L07.a10", ["*¡Felicidades! ¡Feliz cumpleaños!*; thanks for the invitation.", "Late or can't come: *qué pena, es que…*, and what you *can* do.", "Details: *¿Dónde es…? ¿Llevo algo?*"], ["Next: the A2.1 course check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U20.L08 — A2.1 course check

const PODCAST: Block = {
  kind: "dialogue",
  lines: [
    { who: "Pódcast «Domingos en familia»", es: "En mi casa los domingos nos levantamos tarde. Mi esposo hace el desayuno: siempre prepara chilaquiles, ¡y son mejores que los de cualquier restaurante!" },
    { who: "Pódcast", es: "Los niños casi nunca se bañan antes de las doce. En la tarde visitamos a mi suegra; vive más lejos que mi mamá, a una hora de aquí." },
    { who: "Pódcast", es: "Mi hija mayor casi nunca quiere ir, porque prefiere salir con sus amigas. Pero mi suegra la extraña mucho, así que al final viene." },
  ],
};
const WEDDING: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Dani y Fer", "tienen el gusto de invitarte a su boda", "Sábado 5 de junio · 5:00 p. m.", "Jardín Las Bugambilias, Tepoztlán", "Favor de confirmar antes del 15 de mayo · Evento solo para adultos"],
  caption: "A wedding invitation",
};
const GYMS: Block = {
  kind: "sign",
  style: "street",
  lines: ["Gimnasio Roble · $650 al mes · abre de 6 a. m. a 10 p. m. · alberca", "Gimnasio Pino · $450 al mes · abre de 7 a. m. a 7 p. m. · sin alberca", "Marta sale del trabajo a las 7:30 p. m. y quiere nadar."],
  caption: "Two gyms near Marta's office",
};
const IVAN = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Iván (tu compañero)", es: line }] });
const REFL = "(me|te|se|nos) (levant|acuest|bañ|ban|duch|vist|despiert|arregl|lav|pein|maquill|rasur|sient|qued|relaj|divier|preocup|enoj|cans|pong)[a-záéíóúñü]*";
const STEM =
  "(quiero|quieres|quiere|queremos|quieren|puedo|puedes|puede|podemos|pueden|prefiero|prefieres|prefiere|prefieren|vuelvo|vuelves|vuelve|vuelven|duermo|duermes|duerme|duermen|empiezo|empiezas|empieza|empiezan|pienso|piensas|piensa|juego|juegas|juega|juegan|pido|pides|pide|piden|cierra|cierran|entiendo|entiende|despierto|despierta|acuesto|acuesta|almuerzo|almuerza|cuesta|cuestan|sigo|sigue|visto|viste|recuerdo|encuentro|sirve|meriendo|merienda|riego|riega)";
const COMPARE = "((m[aá]s|menos)( [a-záéíóúñü'-]+){0,2} que|tan [a-záéíóúñü'-]+ como|tant[oa]s?( [a-záéíóúñü'-]+){0,2} como|(mejor|peor|mejores|peores|mayor|menor|mayores|menores) que)";

const L08: Lesson = {
  id: "U20.L08",
  slug: "u20-l08",
  title: "Comprobación del curso A2.1",
  profile: "CP",
  minutes: "20–25",
  objective: "Show, in new situations, what you can do from the course *Mi rutina y mi gente* (Units 16–20): understand, write and interact in the present.",
  version: "1",
  after: ["U20.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U20.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso A2.1",
      concepts: [],
      blocks: [
        { kind: "text", text: "This check covers the whole course *Mi rutina y mi gente*. Two parts: **reading** (a podcast transcript, an invitation and two gyms), then **writing and interaction**. You can stop after Part 1 and come back another day." },
        { kind: "note", text: "Each skill is reported on its own: *Logrado* or *Todavía no*, never a single score. Nothing is locked: anything that needs more practice comes back in your reviews. Listening joins once the reviewed audio is ready; speaking stays practice." },
      ],
    },
    // Part 1: reading
    read("U20.L08.a02", "G31", "*Parte 1. Lee y contesta*: who makes breakfast on Sundays, and what?", PODCAST, ["(husband|esposo|marido|dad|papa)", "chilaquiles"], "Her husband: chilaquiles.", "*Mi esposo hace el desayuno: siempre prepara chilaquiles.*"),
    read("U20.L08.a03", "G33", "*Lee y contesta*: who lives closer, her mother or her mother-in-law?", PODCAST, ["(mother|mam|madre|mom|mum)"], "Her mother.", "*Mi suegra vive más lejos que mi mamá*, so her mother lives closer.", { not: "(in-law|in law|suegra)" }),
    read("U20.L08.a04", "G126", "*Lee y contesta*: where and when is the wedding, and who can't come?", WEDDING, ["(tepoz|bugambilias|jardin|garden)", "(june|junio|5|saturday|sabado)", "(child|kid|nin|menores|adults only|solo adultos|only adults)"], "In Tepoztlán (Jardín Las Bugambilias), on Saturday 5 June; no children.", "*Evento solo para adultos*: no children."),
    read("U20.L08.a05", "G33", "*Lee y contesta*: which gym is better for Marta, and why?", GYMS, ["roble", "(pool|alberca|swim|nada|late|tarde|10|diez|close|cierra|abre)"], "Gimnasio Roble: it's open until 10 and it has a pool.", "Pino is cheaper, but it closes at 7 and has no pool: Marta leaves work at 7:30 and wants to swim."),
    // Part 2: writing
    gap("U20.L08.a06", "G31", "*Parte 2.* Los domingos mi papá ___ tarde. (*levantarse*)", ["se levanta"], "*Se levanta*.", { wrong: [{ answer: "levanta", feedback: "Reflexive: *se levanta*.", tag: "reflexivo-sin-pronombre" }] }),
    gap("U20.L08.a07", "G30", "Mis hijos ___ mucho los fines de semana. (*dormir*)", ["duermen"], "*O → ue*: *duermen*.", { wrong: [{ answer: "dormen", feedback: "*Dormir* changes *o → ue*: *duermen*.", tag: "sin-cambio-de-raiz" }] }),
    gap("U20.L08.a08", "G123", "Yo ___ de casa a las siete. (*salir*)", ["salgo"], "*Salgo*.", { wrong: [{ answer: "salo", feedback: "Irregular *yo*: *salgo*.", tag: "yo-irregular-regularizado" }] }),
    gap("U20.L08.a09", "G32", "Ahorita estoy ___ un libro buenísimo. (*leer*)", ["leyendo"], "*Leyendo*.", { wrong: [{ answer: "leiendo", feedback: "Between vowels, *i* becomes *y*: *leyendo*.", tag: "gerundio-irregular" }] }),
    gap("U20.L08.a10", "G33", "Mi hermano tiene veinte años y yo, dieciocho. Él es ___ que yo.", ["mayor"], "*Mayor*.", {
      accepted: [{ answer: "más grande", feedback: "Correct and very Mexican. *Mayor* works everywhere.", tag: "variante-regional" }],
      wrong: [{ answer: "más mayor", feedback: "*Mayor* already compares.", tag: "mas-mejor" }],
    }),
    gap("U20.L08.a11", "G48", "¿___ a la novia de Toño? (*conocer*, tú)", ["Conoces"], "A person: *¿Conoces a…?*", { wrong: [{ answer: "Sabes", ...saberConocer("A person: *conocer*.") }] }),
    write("U20.L08.a12", "G48", "*Escribe* in Spanish: «I visit my grandparents on Sundays.»", ["Visito a mis abuelos los domingos", "Los domingos visito a mis abuelos"], "*Visito a mis abuelos.*", { wrong: [{ answer: "Visito mis abuelos los domingos", ...aMissing("People: *visito a mis abuelos*.") }] }),
    own(
      "U20.L08.a13",
      "G31",
      "*Mi gente y mi semana* (about 60–80 words): your routine, the people in it and what you prefer. Use three reflexive verbs, two verbs like *quiero / puedo / duermo*, one comparison and one person with *a*.",
      "Entre semana me levanto a las seis y me baño rápido. Mi esposo se queda en casa con los niños. Los martes visito a mi mamá, que vive cerca. Ella cocina mejor que yo. En la noche quiero leer, pero casi siempre me duermo temprano. Los sábados prefiero salir con mis amigas al mercado.",
      `^${words(45)}${times(3, REFL)}${times(2, STEM)}(?=.*${at(COMPARE)})(?=.*${at(A_PERSON)})${NO_A_SLIPS}${notCopy("Entre semana me levanto a las seis y me baño rápido. Mi esposo se queda en casa con los niños. Los martes visito a mi mamá, que vive cerca. Ella cocina mejor que yo. En la noche quiero leer, pero casi siempre me duermo temprano. Los sábados prefiero salir con mis amigas al mercado.")}${PARA}$`,
      "What counts: about 60 words, three reflexives, two stem-changing verbs, a comparison and *a* with a person.",
      { long: true },
    ),
    // Part 2: interaction
    turn(
      "U20.L08.a14",
      "P09",
      "A coworker invites you. You have another plan that afternoon: thank him and explain.",
      "¡Gracias, Iván! Es que el viernes en la tarde tengo cita con el dentista. ¿A qué hora es la comida?",
      `^(?=.*${at("(es que|porque)")})${PARA}$`,
      "What counts: a reason with *es que* (and thanks).",
      { long: true, scene: IVAN("¡Oye! El viernes hacemos una comida en mi casa para el cumpleaños de Rocío. ¿Vienes?"), wrong: [{ answer: "No puedo.", feedback: "Give a reason: *Es que…*", tag: "rechazo-sin-razon" }] },
    ),
    turn(
      "U20.L08.a15",
      "P09",
      "He suggests coming later. Agree on a time and ask one detail.",
      "¡Sale! Llego como a las seis. ¿Llevo algo de tomar?",
      `^(?=.*¿)(?=.*(\\d|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|tarde|despu[eé]s))${NO_EVENT_ESTAR}${PARA}$`,
      "What counts: when you'll arrive and a question (*¿Llevo algo? ¿Dónde es?*).",
      { long: true, scene: IVAN("¡Qué lástima! ¿Y si llegas más tarde? Empezamos a las tres, pero vamos a estar ahí hasta la noche.") },
    ),
    wrapup("U20.L08.a16", ["You used the whole A2.1 course in new situations.", "Your result is shown skill by skill, and anything to reinforce comes back in your reviews."], ["Next: Course A2.2, *Lo que pasó*: talking about the past."]),
  ],
};

export const UNIT_20: Unit = {
  id: "U20",
  slug: "u20",
  number: 20,
  level: "a2",
  course: "A2.1",
  title: "Mi gente",
  english: "My people",
  purpose:
    "The people in your life, from novios to compadres; mío and tuyo; saber or conocer and the personal a; ser for where a party is. Then a quinceañera invitation, how to answer it, and the A2.1 course check.",
  note: "The quinceañera and the compadrazgo are common customs in Mexico, not universal ones. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
