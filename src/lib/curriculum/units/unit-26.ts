// Unit 26 — Lo quiero, lo compro (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 26 (U26.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Direct object pronouns (G41): lo, la, los, las before the conjugated verb,
// or attached to an infinitive or gerund; me, te, nos and lo/la for usted.
// Then returning or exchanging something in a shop (the second return of
// clothes, C05-15). A2.3 language (CA2-3): instructions and explanations in
// simple Spanish; until «translation on tap» exists, each explanation ends
// with its English version. Feedback is in simple Spanish with the English
// key word where it helps.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Shops and brands are made up.
import { bank, pick, tiles } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, agree, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_26_CONTENT_KEY = "sobremesa-lesson-content-u26";

const CARD = {
  noLoVi: "frases-medio-pronombres-de-objeto-viste-mi-celular-no-no-lo-vi",
  aquiLasTengo: "frases-medio-pronombres-de-objeto-tienes-las-llaves-si-aqui-las-tengo",
  probar: "basico-verbos-comunes-3-probar",
  meLoLlevo: "basico-pedir-y-comprar-me-lo-llevo",
  devolver: "basico-verbos-comunes-2-devolver",
  regresar: "basico-verbos-comunes-1-regresar",
  cambiar: "basico-verbos-comunes-3-cambiar",
  recibo: "basico-trabajo-y-dinero-recibo",
  ticket: "frases-medio-diligencias-y-servicios-me-puede-dar-el-ticket-por-favor",
  caja: "basico-cocina-y-utensilios-caja",
  licuadora: "basico-cocina-y-utensilios-licuadora",
  defecto: "extra-ideas-y-conceptos-1-defecto",
  chico: "basico-adjetivos-1-chico",
  otroColor: "frases-de-compras-lo-tiene-en-otro-color",
  masGrande: "frases-de-compras-lo-tiene-mas-grande",
  meLoPuedoProbar: "frases-de-compras-me-lo-puedo-probar",
  quedaChico: "frases-medio-me-duele-me-falta-me-queda-me-queda-chico-el-pantalon",
  quedaBien: "frases-medio-me-duele-me-falta-me-queda-te-queda-muy-bien-ese-color",
  tianguis: "basico-lugares-tianguis",
} as const;

export const UNIT_26_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** Verbs that often follow lo / la / los / las in this unit (present and preterite). */
const OD_VERB =
  "(compro|compras|compra|compramos|compran|compré|compre|compraste|compró|compraron|consigo|consigue|conseguí|encuentro|encontré|encontre|encontró|encontro|tengo|tiene|tienes|traigo|trae|traes|traje|trajo|busco|buscas|busca|pido|pide|pedí|vendo|vende|venden|uso|usa|hago|hace|hice|preparo|prepara|llevo|lleva|llevé|llevó|lavo|lava|lavé|veo|ve|vi|vio|pruebo|prueba|probé|probe|probó|necesito|necesita|quiero|quiere|guardo|guardé|pago|paga|pagué|cambio|cambia|cambié|cambió|cambiaron|devuelvo|devuelve|devolví|devolvió|regreso|regresa|regresé|regresó|aceptó|acepto|aceptaron|dejo|dejé|dio|dieron|recibió|conozco|llamo|espero|olvidé|perdí|abrí|abrió|revisó|revisaron)";
/** A pronoun before a conjugated verb: *lo compré, no las encontré*. */
const OD = `(lo|la|los|las) ${OD_VERB}`;
/** A pronoun with two verbs: *lo voy a comprar, voy a comprarlo, estoy buscándola*. */
const OD_TWO = `((lo|la|los|las) (voy|vas|va|vamos|van|tengo|tienes|tiene|tenemos|quiero|quiere|queremos|puedo|puede|podemos|estoy|está|esta|estamos|están|estan)|${W}(ar|er|ir)(lo|la|los|las)|${W}(ando|iendo|ándo|iéndo)(lo|la|los|las))`;
/** No pronoun between the two verbs (*voy lo a comprar, estoy la buscando*). */
const NO_OD_MIDDLE = `(?!.*${at("(voy|vas|va|vamos|van|estoy|est[aá]s?|estamos|est[aá]n|quiero|tengo) (lo|la|los|las) (a |que )?[a-záéíóúñü]+(ar|er|ir|ando|iendo)")})`;
/** Usted, not tú, with the shop assistant. */
const NO_TU = `(?!.*${at("(t[uú]|tienes|puedes|quieres|sabes|eres|oye|traes|te)")})`;

const after = (feedback: string) => ({ feedback, tag: "od-despues-del-verbo" });
const odGender = (feedback: string) => ({ feedback, tag: "od-genero" });
const odNumber = (feedback: string) => ({ feedback, tag: "od-numero" });
const middle = (feedback: string) => ({ feedback, tag: "od-en-medio" });
const twice = (feedback: string) => ({ feedback, tag: "od-redundante" });

/** Answer a question with a pronoun (TS). */
const answerWith = (id: string, question: string, cue: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G41", `*Contesta* con *lo, la, los* o *las*: «${question}» (${cue})`, answers, explanation, { placeholder: "tu respuesta", ...extra });
/** Say it the other way (TS). */
const otherWay = (id: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G41", `*Escríbelo* de la otra forma: *${sentence}*`, answers, explanation, { placeholder: "la otra forma", ...extra });

const SPEAKING_NOTE = "Di tus respuestas en voz alta también: hablar es práctica por ahora. *Lo-com-PRÉ*: el pronombre se pega al verbo, sin pausa.";

// ---------------------------------------------------------------------------
// U26.L01

const ROOMIE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Ana", es: "¡Qué bonita tu chamarra! ¿Dónde la compraste?" },
    { who: "Lalo", es: "La compré en el tianguis del domingo. ¿Y tus tenis nuevos?" },
    { who: "Ana", es: "Los compré en el centro. Oye, ¿tienes las llaves del depa? No las encuentro." },
    { who: "Lalo", es: "Sí, aquí las tengo." },
  ],
};
const DANI = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Dani, tu roomie (por chat)", es: line }] });

const L01: Lesson = {
  id: "U26.L01",
  slug: "u26-l01",
  title: "Lo, la, los, las",
  profile: "GR",
  minutes: "9–11",
  objective: "Replace something already named with *lo, la, los* or *las*, before the conjugated verb.",
  version: "1",
  after: ["U25.L06"],
  activities: [
    {
      id: "U26.L01.a01",
      kind: "explain",
      step: 1,
      title: "No lo repitas",
      concepts: ["G41", CARD.noLoVi, CARD.aquiLasTengo, CARD.probar, CARD.meLoLlevo, CARD.tianguis],
      blocks: [
        { kind: "text", text: "Cuando ya dijiste qué cosa es, no la repitas: usa *lo, la, los, las*. El pronombre es como la cosa: masculino o femenino, singular o plural. Va **antes** del verbo." },
        {
          kind: "examples",
          items: [
            { es: "el libro → lo · ¿Tienes el libro? — Sí, lo tengo.", en: "I have it" },
            { es: "la chamarra → la · La compré en el tianguis.", en: "I bought it" },
            { es: "los tenis → los · Los compré en el centro.", en: "" },
            { es: "las llaves → las · No las encuentro.", en: "with *no*: *no* + pronoun + verb" },
            { es: "¿Conoces a Ana? — Sí, la conozco. · ¿Me llamas? — Sí, te llamo.", en: "people too: *lo, la, me, te, nos*" },
          ],
        },
        { kind: "note", text: "**In English:** once you've named a thing, replace it with *lo, la, los, las* (direct object / *objeto directo*), matching it in gender and number, and put it **before** the conjugated verb: *lo tengo* = I have it. ✗ *Tengo lo.* ✗ *Lo compré el libro.* *Probar* = to taste or to try." },
        { kind: "note", text: SPEAKING_NOTE },
      ],
    },
    pick("U26.L01.a02", "G41", "*Lee* the chat: in «La compré en el tianguis», *la* es…", ["la chamarra", "Ana", "la tienda"], 0, "*La* = *la chamarra*: Ana asked about it.", { scene: ROOMIE }),
    pick("U26.L01.a03", "G41", "*Completa*: *—¿Tienes las llaves? —Sí, aquí ___ tengo.*", ["las", "los", "la"], 0, "*Las llaves → las.*", { wrong: { 1: odGender("*Llaves* es femenino: *las*."), 2: odNumber("*Llaves* es plural: *las*.") } }),
    bank("U26.L01.a15", "G41", "In the chat: *—¿Y los boletos? —Ya los compré.* Here *los* is…", ["los boletos", "the people", "el cine"], 0, "*los* replaces a masculine plural thing already mentioned: *los boletos*."),
    answerWith("U26.L01.a04", "¿Compraste el pan?", "sí", ["Sí, lo compré", "Lo compré", "Sí, ya lo compré", "Ya lo compré"], "*El pan → lo: sí, lo compré.*", {
      wrong: [
        { answer: "Sí, compré lo", ...after("El pronombre va antes: *lo compré*.") },
        { answer: "Sí, la compré", ...odGender("*El pan* es masculino: *lo*.") },
        { answer: "Sí, lo compré el pan", ...twice("Sin repetir: *lo compré*.") },
      ],
    }),
    answerWith("U26.L01.a05", "¿Tienes la receta?", "no", ["No, no la tengo", "No la tengo"], "*La receta → la: no, no la tengo.*", {
      wrong: [{ answer: "No, no lo tengo", ...odGender("*La receta* es femenino: *la*.") }, { answer: "No, no tengo la", ...after("*No* + pronombre + verbo: *no la tengo*.") }],
    }),
    answerWith("U26.L01.a06", "¿Dónde compras los jitomates?", "en el mercado", ["Los compro en el mercado", "En el mercado los compro"], "*Los jitomates → los.*", {
      wrong: [{ answer: "Lo compro en el mercado", ...odNumber("*Los jitomates* es plural: *los*.") }, { answer: "Compro los en el mercado", ...after("El pronombre va antes: *los compro*.") }],
    }),
    answerWith("U26.L01.a07", "¿Ya probaste las enchiladas de doña Mari?", "sí, ayer", ["Sí, las probé ayer", "Sí, ayer las probé", "Las probé ayer", "Ayer las probé", "Sí, ya las probé ayer"], "*Las enchiladas → las.*", {
      wrong: [{ answer: "Sí, los probé ayer", ...odGender("*Enchiladas* es femenino: *las*.") }],
    }),
    answerWith("U26.L01.a08", "¿Conoces a Ana?", "sí", ["Sí, la conozco", "La conozco"], "A person: *la conozco*.", {
      wrong: [{ answer: "Sí, le conozco", feedback: "Ana es el objeto directo: *la conozco*.", tag: "le-por-lo" }, { answer: "Sí, lo conozco", ...odGender("Ana: *la*.") }],
    }),
    answerWith("U26.L01.a09", "¿Ves seguido a tu hermano?", "sí, los domingos", ["Sí, lo veo los domingos", "Lo veo los domingos", "Sí, los domingos lo veo", "Los domingos lo veo"], "*A tu hermano → lo.*", {
      accepted: [{ answer: "Sí, le veo los domingos", feedback: "In Spain you'll hear *le* for a man (*leísmo*); in Mexico, *lo veo*.", tag: "leismo" }],
    }),
    answerWith("U26.L01.a10", "¿Me llamas mañana?", "sí", ["Sí, te llamo mañana", "Sí, mañana te llamo", "Te llamo mañana", "Mañana te llamo"], "*¿Me llamas? — Sí, te llamo.*", {
      wrong: [{ answer: "Sí, me llamo mañana", feedback: "You call *her*: *te llamo*. *Me llamo* = my name is.", tag: "od-persona" }],
    }),
    own(
      "U26.L01.a11",
      "G41",
      "*Escribe* where you buy four things, without repeating the thing: *Las tortillas… las compro en la tortillería.*",
      "El pan lo compro en la panadería de la esquina. Las tortillas las compro en la tortillería. La fruta la compro en el tianguis. Los tenis los compro en línea.",
      `^${times(4, OD)}${notCopy("El pan lo compro en la panadería de la esquina. Las tortillas las compro en la tortillería. La fruta la compro en el tianguis. Los tenis los compro en línea.")}${PARA}$`,
      "What counts: four times *lo / la / los / las* + verb.",
      { long: true },
    ),
    turn(
      "U26.L01.a12",
      "G41",
      "*Contesta* a Dani: you bought the tortillas, but you didn't find the avocado.",
      "Las tortillas sí las compré, pero el aguacate no lo encontré.",
      `^(?=.*${at(`las ${OD_VERB}`)})(?=.*${at(`lo ${OD_VERB}`)})${PARA}$`,
      "What counts: *las compré* and *no lo encontré*.",
      { long: true, scene: DANI("¿Compraste las tortillas? ¿Y el aguacate?"), wrong: [{ answer: "Sí, compré las tortillas, pero no encontré el aguacate.", feedback: "Dani ya los nombró: *las compré, no lo encontré*.", tag: "od-repeticion" }] },
    ),
    turn("U26.L01.a13", "G41", "*Contesta*: you'll bring the milk.", "Sí, yo la traigo.", `^(?=.*${at(`la ${OD_VERB}`)})${PARA}$`, "What counts: *la traigo / la compro*.", { long: true, scene: DANI("¿Y la leche? ¿La traes tú?") }),
    wrapup("U26.L01.a14", ["*Lo, la, los, las* replace something already named, **before** the verb: *lo tengo, no las encuentro*.", "People too: *la conozco, te llamo*."], ["Next: *lo voy a comprar / voy a comprarlo*."]),
  ],
};

// ---------------------------------------------------------------------------
// U26.L02

const MOVE = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Toño, te ayuda con la mudanza", es: line }] });

const L02: Lesson = {
  id: "U26.L02",
  slug: "u26-l02",
  title: "Lo voy a comprar / voy a comprarlo",
  profile: "GR",
  minutes: "8–10",
  objective: "Place *lo, la, los, las* with an infinitive and with a gerund.",
  version: "1",
  after: ["U26.L01"],
  activities: [
    {
      id: "U26.L02.a01",
      kind: "explain",
      step: 1,
      title: "Antes o pegado",
      concepts: ["G41", "G14", "G32", CARD.meLoPuedoProbar],
      blocks: [
        { kind: "text", text: "Es la misma regla que ya conoces con *me, te, se*: con dos verbos, el pronombre va **antes del primero** o **pegado** al infinitivo o al gerundio. Nunca en medio." },
        {
          kind: "examples",
          items: [
            { es: "Lo voy a comprar. = Voy a comprarlo.", en: "I'm going to buy it" },
            { es: "¿El vestido? Lo quiero probar. = Quiero probarlo.", en: "*el vestido → lo*" },
            { es: "Las fotos… las tengo que imprimir. = Tengo que imprimirlas.", en: "" },
            { es: "La estoy buscando. = Estoy buscándola.", en: "with the gerund, an accent mark keeps the stress: *buscándola*" },
          ],
        },
        { kind: "note", text: "**In English:** with two verbs, the pronoun goes before the first one or is attached to the infinitive or gerund, never between them. ✗ *Voy lo a comprar.* ✗ *Lo voy a comprarlo.* Attached to a gerund it needs an accent mark: *buscándola*." },
      ],
    },
    pick("U26.L02.a02", "G41", "*Elige* the correct sentence.", ["Voy a comprarlo.", "Voy lo a comprar.", "Lo voy a comprarlo."], 0, "*Voy a comprarlo* (or *lo voy a comprar*).", { wrong: { 1: middle("Nunca en medio: *lo voy a comprar / voy a comprarlo*."), 2: twice("Una vez: *lo voy a comprar* o *voy a comprarlo*.") } }),
    pick("U26.L02.a03", "G41", "*Completa*: *Las fotos… ___ tengo que imprimir.*", ["las", "los", "la"], 0, "*Las fotos → las.*", { wrong: { 1: odGender("*Fotos* es femenino: *las*."), 2: odNumber("*Fotos* es plural: *las*.") } }),
    tiles("U26.L02.a14", "G41", "Move the pronoun to the end: *Lo tengo que llamar.* → build it.", ["Tengo", "que", "llamarlo."], "With two verbs, the pronoun goes before both or joined to the infinitive: *Tengo que llamarlo.*"),
    otherWay("U26.L02.a04", "Lo voy a comprar.", ["Voy a comprarlo"], "*Voy a comprarlo.*", { wrong: [{ answer: "Voy a comprar lo", feedback: "Pegado: *comprarlo*, una palabra.", tag: "od-separado" }, { answer: "Voy lo a comprar", ...middle("Nunca en medio: *voy a comprarlo*.") }] }),
    otherWay("U26.L02.a05", "Quiero probarla.", ["La quiero probar"], "*La quiero probar.*", { wrong: [{ answer: "Quiero la probar", ...middle("Antes del primero: *la quiero probar*.") }] }),
    otherWay("U26.L02.a06", "La estoy buscando.", ["Estoy buscándola"], "*Estoy buscándola*, with an accent mark.", { wrong: [{ answer: "Estoy la buscando", ...middle("Pegado: *estoy buscándola*.") }] }),
    otherWay("U26.L02.a07", "Estoy esperándolos.", ["Los estoy esperando"], "*Los estoy esperando.*", { wrong: [{ answer: "Estoy los esperando", ...middle("Antes del primero: *los estoy esperando*.") }] }),
    answerWith("U26.L02.a08", "¿Cuándo vas a pagar la renta?", "el lunes", ["La voy a pagar el lunes", "Voy a pagarla el lunes", "El lunes la voy a pagar", "El lunes voy a pagarla"], "*La voy a pagar / voy a pagarla.*", {
      wrong: [{ answer: "Lo voy a pagar el lunes", ...odGender("*La renta*: *la*.") }, { answer: "La voy a pagarla el lunes", ...twice("Una vez: *la voy a pagar* o *voy a pagarla*.") }],
    }),
    answerWith("U26.L02.a09", "¿Ya lavaste los platos?", "you're washing them right now", ["Los estoy lavando", "Estoy lavándolos", "Ahorita los estoy lavando", "Ahorita estoy lavándolos", "Los estoy lavando ahorita", "Estoy lavándolos ahorita"], "*Los estoy lavando / estoy lavándolos.*", {
      wrong: [{ answer: "Estoy los lavando", ...middle("*Los estoy lavando* o *estoy lavándolos*.") }],
    }),
    own(
      "U26.L02.a10",
      "G41",
      "*Contesta* three questions with a pronoun and two verbs: *¿Cuándo vas a ver a tus papás? ¿Dónde vas a comprar los regalos? ¿Quién va a hacer el pastel?*",
      "Los voy a ver el sábado. Voy a comprarlos en el centro. Mi hermana lo va a hacer.",
      `^${times(3, OD_TWO)}${NO_OD_MIDDLE}${notCopy("Los voy a ver el sábado. Voy a comprarlos en el centro. Mi hermana lo va a hacer.")}${PARA}$`,
      "What counts: three pronouns with two verbs (*los voy a ver, voy a comprarlos*).",
      { long: true },
    ),
    turn("U26.L02.a11", "G41", "*Contesta* a Toño: you're looking for the boxes right now.", "Las estoy buscando.", `^(?=.*${at(OD_TWO)})${NO_OD_MIDDLE}${PARA}$`, "What counts: *las estoy buscando / estoy buscándolas*.", { long: true, scene: MOVE("¿Y las cajas? ¿Dónde están?") }),
    turn("U26.L02.a12", "G41", "*Contesta*: your brother is going to take it tomorrow.", "Mi hermano lo va a llevar mañana.", `^(?=.*${at(OD_TWO)})${NO_OD_MIDDLE}${PARA}$`, "What counts: *lo va a llevar / va a llevarlo*.", { long: true, scene: MOVE("¿Y el refri? ¿Quién lo va a llevar?") }),
    wrapup("U26.L02.a13", ["Con dos verbos: *lo voy a comprar = voy a comprarlo; la estoy buscando = estoy buscándola*.", "Nunca en medio."], ["Next: *el ticket, la talla, la garantía*."]),
  ],
};

// ---------------------------------------------------------------------------
// U26.L03

const CUSTOMERS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Cliente 1", es: "Buenas tardes. Quiero cambiar estos pantalones: me quedan chicos. ¿Los tiene en talla mediana?" },
    { who: "Cliente 2", es: "Disculpe, compré esta licuadora el lunes y no sirve. Aquí está el ticket." },
    { who: "Cliente 3", es: "Me regalaron estos zapatos, pero son del número 26 y yo uso del 25. ¿Los puedo cambiar?" },
  ],
};

const L03: Lesson = {
  id: "U26.L03",
  slug: "u26-l03",
  title: "El ticket, la talla y la garantía",
  profile: "PE",
  minutes: "8–10",
  objective: "Use the words for returns, exchanges and sizes.",
  version: "1",
  after: ["U26.L02"],
  activities: [
    {
      id: "U26.L03.a01",
      kind: "explain",
      step: 1,
      title: "Cambiar o devolver",
      concepts: [CARD.ticket, CARD.recibo, CARD.cambiar, CARD.devolver, CARD.regresar, CARD.caja, CARD.licuadora, CARD.defecto, CARD.chico, CARD.otroColor, CARD.masGrande, CARD.quedaChico, CARD.quedaBien],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el ticket · el recibo · la garantía", en: "the receipt (in Mexico, *ticket*) · the receipt · the guarantee" },
            { es: "cambiar · devolver (devuelvo) · regresar", en: "to exchange · to return (both common in Mexico)" },
            { es: "el reembolso · el defecto", en: "the refund · the fault" },
            { es: "la talla: chica, mediana, grande · el número (de zapatos)", en: "size (clothes) · size (shoes)" },
            { es: "probarse · el probador · la caja", en: "to try on · the fitting room · the till" },
            { es: "está roto/a · no sirve · no funciona", en: "it's broken · it doesn't work" },
            { es: "me queda grande / chico / bien · ¿Lo tiene en otro color?", en: "it's too big / too small / it fits me · Do you have it in another colour?" },
          ],
        },
        { kind: "note", text: "**In English:** clothes have *talla*; shoes have *número*. In Mexico *el ticket* is the receipt, and *regresar* something to a shop is as common as *devolver*. *No sirve* (Mexico) and *no funciona* both mean «it doesn't work»." },
      ],
    },
    read("U26.L03.a02", CARD.quedaChico, "*Lee* (soon: listen) *y contesta*: what does customer 1 want, and why?", CUSTOMERS, ["(change|exchange|cambi|medium|mediana|bigger)", "(small|chico|tight)"], "To exchange the trousers for a medium: they're too small.", "*Quiero cambiar estos pantalones: me quedan chicos.*"),
    read("U26.L03.a03", CARD.licuadora, "*Lee y contesta*: what's the problem with the blender, and what does customer 2 have?", CUSTOMERS, ["(work|sirve|broken|funciona)", "(ticket|receipt|recibo)"], "It doesn't work; she has the receipt.", "*No sirve. Aquí está el ticket.*"),
    pick("U26.L03.a04", CARD.chico, "*Completa*: *Estos zapatos son del ___ 26.*", ["número", "talla"], 0, "Shoes: *el número*.", { wrong: { 1: { feedback: "Para zapatos, *el número*; *la talla* es para ropa.", tag: "talla-numero" } } }),
    write("U26.L03.a05", CARD.ticket, "*Escribe* in Spanish: «the receipt» (in a shop in Mexico)", ["el ticket", "el recibo", "el comprobante"], "*El ticket* (also *el recibo*)."),
    write("U26.L03.a06", CARD.licuadora, "*Escribe* in Spanish: «The blender doesn't work.»", ["La licuadora no sirve", "La licuadora no funciona"], "*No sirve / no funciona.*"),
    write("U26.L03.a07", CARD.quedaChico, "*Escribe* in Spanish: «These trousers are too small for me.»", ["Estos pantalones me quedan chicos", "Me quedan chicos estos pantalones", "Estos pantalones me quedan pequeños"], "*Me quedan chicos.*", {
      wrong: [
        { answer: "Estos pantalones me quedan chico", ...agree("*Pantalones* es plural: *chicos*.") },
        { answer: "Estos pantalones son chicos", feedback: "*Son chicos* = they're small. Para cómo te quedan: *me quedan chicos*.", tag: "quedar-ser" },
      ],
    }),
    write("U26.L03.a08", CARD.otroColor, "*Escribe* in Spanish, to the assistant (*usted*), about a shirt: «Do you have it in another colour?»", ["¿La tiene en otro color?"], "*La camisa → ¿la tiene…?*", {
      wrong: [{ answer: "¿Lo tiene en otro color?", ...odGender("*La camisa*: *¿la tiene…?*") }, { answer: "¿La tienes en otro color?", feedback: "Con *usted*: *¿la tiene…?*", tag: "tu-usted" }],
    }),
    write("U26.L03.a09", CARD.devolver, "*Escribe* in Spanish: «I want to return them.» (the shoes)", ["Quiero devolverlos", "Los quiero devolver", "Quiero regresarlos", "Los quiero regresar"], "*Quiero devolverlos / regresarlos.*", {
      wrong: [{ answer: "Quiero devolverlas", ...odGender("*Los zapatos*: *devolverlos*.") }],
    }),
    write("U26.L03.a10", CARD.meLoPuedoProbar, "*Escribe* in Spanish: «Where is the fitting room?»", ["¿Dónde está el probador?", "¿Dónde están los probadores?"], "*¿Dónde está el probador?*"),
    dictation("U26.L03.a11", CARD.cambiar, "I want to exchange this jacket: it's too big for me.", ["Quiero cambiar esta chamarra: me queda grande", "Quiero cambiar esta chamarra, me queda grande", "Quiero cambiar esta chamarra. Me queda grande", "Quiero cambiar esta chamarra porque me queda grande"], "*Me queda grande.*"),
    own(
      "U26.L03.a12",
      CARD.devolver,
      "*Tienda en línea «Casa Lince». Motivo de la devolución:* say what you're returning or exchanging, and what's wrong.",
      "Quiero cambiar la sudadera gris porque me queda grande. ¿La tienen en talla chica?",
      `^${words(8)}(?=.*(cambi|devol|devuelv|regres|reembolso))(?=.*${at("(no sirve|no funciona|est[aá] rot[oa]|est[aá]n rot[oa]s|me queda|me quedan|defecto|otro color|otra talla|otro n[uú]mero|lleg[oó] mal|no es)")})${notCopy("Quiero cambiar la sudadera gris porque me queda grande. ¿La tienen en talla chica?")}${PARA}$`,
      "What counts: what you want to do (*cambiar, devolver*) and the problem.",
      { long: true },
    ),
    wrapup("U26.L03.a13", ["*El ticket, la talla / el número, cambiar, devolver o regresar, no sirve, me queda chico*.", "*¿Lo tiene en otro color?*"], ["Next: a return in a shop."]),
  ],
};

// ---------------------------------------------------------------------------
// U26.L04

const RETURN: Block = {
  kind: "dialogue",
  lines: [
    { who: "Don Ernesto", es: "Buenas tardes, señorita. Compré esta licuadora hace una semana y no sirve. Quiero devolverla." },
    { who: "Empleada", es: "Con gusto. ¿Trae el ticket?" },
    { who: "Don Ernesto", es: "Lo tenía en la cartera… pero no lo encuentro. Creo que lo tiré." },
    { who: "Empleada", es: "Sin ticket no puedo hacer un reembolso. Pero si la compra está a su nombre, puedo cambiarla." },
    { who: "Don Ernesto", es: "Mmm… prefiero el dinero. Ya no confío en esa marca." },
    { who: "Empleada", es: "Lo entiendo. Mire, esta licuadora es de otra marca, Turbomix, y tiene dos años de garantía. Se la cambio sin costo." },
    { who: "Don Ernesto", es: "Bueno, está bien. Me la llevo. ¡Mi esposa la necesita para el atole de mañana!" },
  ],
};

const L04: Lesson = {
  id: "U26.L04",
  slug: "u26-l04",
  title: "En la tienda: una devolución",
  profile: "CO",
  minutes: "8–10",
  objective: "Follow a conversation about a return: what is returned, why, what the shop asks for and how it ends.",
  version: "1",
  after: ["U26.L03"],
  activities: [
    {
      id: "U26.L04.a01",
      kind: "explain",
      step: 1,
      title: "¿Qué cosa es?",
      concepts: ["G41", CARD.licuadora, CARD.recibo],
      blocks: [
        { kind: "text", text: "En esta conversación casi nadie repite el nombre de la cosa. Cada vez que leas *lo* o *la*, piensa: ¿qué cosa es?" },
        { kind: "examples", items: [{ es: "la política de la tienda · a nombre de · la marca", en: "the shop's policy · in the name of · the brand" }, { es: "Se la cambio. · Me la llevo.", en: "I'll exchange it for you · I'll take it (two pronouns: just recognise them for now)" }] },
        { kind: "note", text: "**In English:** almost nobody repeats the name of the thing here. Each time you see *lo* or *la*, ask yourself what it refers to." },
      ],
    },
    pick("U26.L04.a02", "G41", "*Lee*: in «no **lo** encuentro», *lo* es…", ["el ticket", "el dinero", "don Ernesto"], 0, "*Lo* = *el ticket*.", { scene: RETURN }),
    pick("U26.L04.a03", "G41", "*Lee*: in «puedo cambiar**la**», *la* es…", ["la licuadora", "la compra", "la empleada"], 0, "*Cambiarla* = cambiar la licuadora.", { scene: RETURN }),
    bank("U26.L04.a11", "G41", "In «¿me **la** puede cambiar?», *la* is…", ["la licuadora", "la tienda", "la señora"], 0, "Don Ernesto wants the blender changed: *la* = *la licuadora*."),
    read("U26.L04.a04", CARD.licuadora, "*Lee* (soon: listen) *y contesta*: what does don Ernesto want to return, and why?", RETURN, ["(blender|licuadora)", "(work|sirve|broken|funciona)"], "The blender: it doesn't work.", "*Compré esta licuadora… y no sirve.*"),
    read("U26.L04.a05", CARD.recibo, "*Lee y contesta*: what's the problem with the receipt?", RETURN, ["(find|encuentr|lost|perd|threw|tir|bin)"], "He can't find it; he thinks he threw it away.", "*No lo encuentro. Creo que lo tiré.*"),
    read("U26.L04.a06", "G41", "*Lee y contesta*: what can the shop do without a receipt?", RETURN, ["(exchange|change|cambi|swap)"], "Only exchange it, not refund it.", "*Sin ticket no puedo hacer un reembolso… puedo cambiarla.*"),
    read("U26.L04.a07", "G41", "*Lee y contesta*: how does it end?", RETURN, ["(exchange|change|cambi|another|otra|different|takes|lleva|new)"], "He takes a blender of another brand, with a two-year guarantee, at no cost.", "*Se la cambio sin costo… Me la llevo.*"),
    read("U26.L04.a08", "G41", "*Lee y contesta*: why do you think he accepts the exchange in the end?", RETURN, ["(need|necesit|wife|esposa|atole|tomorrow|mañana|manana|brand|marca|guarantee|garantia|no choice|no ticket)"], "His wife needs it for tomorrow's atole, and it's a different brand with a guarantee.", "*Mi esposa la necesita para el atole de mañana.*"),
    own(
      "U26.L04.a09",
      "G41",
      "*Cuéntale* a un amigo in three sentences what happened with the blender, using pronouns.",
      "Don Ernesto compró una licuadora, pero no servía. Quería devolverla, pero no encontró el ticket porque lo tiró. Al final la cambió por otra marca.",
      `^${times(2, `(${OD}|${OD_TWO})`)}${notCopy("Don Ernesto compró una licuadora, pero no servía. Quería devolverla, pero no encontró el ticket porque lo tiró. Al final la cambió por otra marca.")}${PARA}$`,
      "What counts: three sentences, with two pronouns (*la cambió, devolverla, lo tiró*).",
      { long: true },
    ),
    wrapup("U26.L04.a10", ["You followed *lo* (the receipt) and *la* (the blender) through a whole conversation.", "*Sin ticket, solo cambio.*"], ["Next: your own return, with *usted*."]),
  ],
};

// ---------------------------------------------------------------------------
// U26.L05

const CLERK = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Empleado de la tienda «Paso Firme»", es: line }] });

const L05: Lesson = {
  id: "U26.L05",
  slug: "u26-l05",
  title: "Quiero devolverlo",
  profile: "ES",
  minutes: "10–12",
  objective: "Return or exchange something in a shop, politely: explain the problem and agree on a solution.",
  version: "1",
  after: ["U26.L04"],
  activities: [
    {
      id: "U26.L05.a01",
      kind: "explain",
      step: 1,
      title: "Una devolución con cortesía",
      concepts: ["G41", CARD.devolver, CARD.cambiar],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "1. Buenas tardes. 2. Fíjese que compré estos tenis el sábado…", en: "greet; what you bought and when (*fíjese que…*: very Mexican, to bring up a problem)" },
            { es: "3. …y tienen un defecto / me quedan chicos.", en: "the problem" },
            { es: "4. ¿Los puedo cambiar? · ¿Sería posible devolverlos?", en: "what you want" },
            { es: "5. —¿Trae el ticket? —Sí, aquí lo tengo.", en: "answer what the shop asks" },
          ],
        },
        { kind: "note", text: "**In English:** greet, say what you bought and when, explain the problem, say what you want (*cambiarlo, devolverlo*), and answer what the shop asks. With a shop assistant, *usted*. A demand without a greeting sounds rude in Mexico. Say it aloud too: speaking is practice for now." },
      ],
    },
    build("U26.L05.a02", "G41", "*Ordena* the return.", ["Buenas tardes. Fíjese que compré esta chamarra el sábado.", "Me queda grande. ¿La puedo cambiar por una mediana?", "Claro. ¿Trae el ticket?", "Sí, aquí lo tengo."], "Greeting and what you bought, the problem and the request, the receipt."),
    turn(
      "U26.L05.a03",
      "G41",
      "*La devolución.* Your new trainers have a fault (the sole is coming off). Greet him, say when you bought them and what's wrong (*usted*).",
      "Buenas tardes. Fíjese que compré estos tenis hace veinte días y la suela ya se está despegando. ¿Los puedo devolver?",
      `^(?=.*(buen[oa]s|hola))(?=.*${at("(compr[eé]|los compr[eé]|me compr[eé])")})${NO_TU}${PARA}$`,
      "What counts: a greeting, what you bought (*compré…*) and the problem, with *usted*.",
      { long: true, scene: CLERK("Buenas tardes, ¿en qué le puedo ayudar?") },
    ),
    turn("U26.L05.a04", "G41", "*Contesta*: yes, you have it here.", "Sí, aquí lo tengo.", `^(?=.*${at(`lo ${OD_VERB}`)})${NO_TU}${PARA}$`, "What counts: *aquí lo tengo / sí, lo traigo*.", {
      long: true,
      scene: CLERK("Déjeme ver. ¿Trae el ticket?"),
      wrong: [{ answer: "Sí, aquí tengo el ticket.", feedback: "Él ya dijo *el ticket*: *aquí lo tengo*.", tag: "od-repeticion" }],
    }),
    turn(
      "U26.L05.a05",
      "G41",
      "He only offers an exchange. Accept it or ask once more, with a reason.",
      "Entiendo. Es que ya no confío en esta marca. ¿Sería posible cambiarlos por otros de otra marca?",
      `^(?=.*${at("(porque|es que|pero|entiendo|est[aá] bien|de acuerdo|sale|va|bueno|gracias)")})(?=.*${at(`(${OD}|${OD_TWO})`)})${NO_TU}${NO_OD_MIDDLE}${PARA}$`,
      "What counts: a reason or *está bien*, a pronoun (*los cambio, cambiarlos*) and *usted*.",
      { long: true, scene: CLERK("Mire, los compró hace veinte días. El reembolso es solo en los primeros quince días; los cambios, hasta treinta. Se los puedo cambiar por otros.") },
    ),
    turn("U26.L05.a06", "G41", "*Contesta*: your shoe size (use *número*).", "Uso del 25, por favor.", `^(?=.*(\\d|veint|treint|cuarent|cinco|seis|siete|ocho|nueve))(?!.*${at("talla")})${PARA}$`, "What counts: *uso del…* + your size.", {
      long: true,
      scene: CLERK("Muy bien. ¿Qué número usa?"),
      wrong: [{ answer: "Talla mediana.", feedback: "Para zapatos, *el número*: *uso del 25*.", tag: "talla-numero" }],
    }),
    turn("U26.L05.a07", "G41", "*Contesta*: say you'll take them and thank him.", "Me quedan bien. Me los llevo, muchas gracias.", `^(?=.*${at("(gracias|muy amable)")})${NO_TU}${PARA}$`, "What counts: thanks (*muchas gracias, muy amable*).", { long: true, scene: CLERK("Aquí están. ¿Qué tal le quedan?") }),
    wrapup("U26.L05.a08", ["*Fíjese que compré… y… ¿Los puedo cambiar? Aquí lo tengo.*", "With a shop assistant: *usted* and a greeting."], ["Next: the Unit 26 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U26.L06

const POLICY: Block = {
  kind: "sign",
  style: "street",
  lines: ["Zapatería Paso Firme", "Cambios: hasta 30 días, con ticket y en su caja.", "Reembolsos: solo los primeros 15 días.", "Zapatos usados o en oferta: no hay cambios.", "Garantía de 6 meses en defectos de fábrica."],
  caption: "A shoe shop's returns policy",
};
const GIFT: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Una clienta", es: "Mi hermana me regaló esta blusa, pero no me gusta el color y además me queda grande. La quise cambiar por un vestido, pero la tienda no hace cambios de ropa en oferta. Al final me dieron un vale y lo voy a usar en diciembre." }],
};

const L06: Lesson = {
  id: "U26.L06",
  slug: "u26-l06",
  title: "Comprobación de la Unidad 26",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 26: *lo, la, los, las* in both positions, and returning something.",
  version: "1",
  after: ["U26.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U26.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas, sin pistas. Contesta lo que puedas: nada se bloquea, y lo que necesita más práctica vuelve en tus repasos." },
        { kind: "note", text: "**In English:** new situations, no hints. Nothing is locked; anything that needs more practice comes back in your reviews." },
      ],
    },
    read("U26.L06.a02", CARD.cambiar, "*Lee y contesta*: until when can you exchange shoes, and what do you need?", POLICY, ["30", "(ticket|receipt|recibo|box|caja)"], "Up to 30 days, with the receipt and the box.", "*Cambios: hasta 30 días, con ticket y en su caja.*"),
    read("U26.L06.a03", CARD.devolver, "*Lee y contesta*: you bought shoes 20 days ago. Can you get your money back?", POLICY, ["(no|exchange|cambi|only 15|solo 15|15)"], "No: refunds only in the first 15 days. You can exchange them.", "*Reembolsos: solo los primeros 15 días.*"),
    read("U26.L06.a04", CARD.defecto, "*Lee y contesta*: what happens if the sole breaks after four months?", POLICY, ["(guarantee|garantia|warranty|6|six|seis|defect|defecto)"], "It's covered: 6-month guarantee on manufacturing faults.", "*Garantía de 6 meses en defectos de fábrica.*"),
    read("U26.L06.a05", "G41", "*Lee* (soon: listen) *y contesta*: what did the customer want to change, and why?", GIFT, ["(blouse|blusa|top|shirt)", "(colou?r|big|grande|like|gusta)"], "The blouse: she doesn't like the colour and it's too big.", "*No me gusta el color y además me queda grande.*"),
    read("U26.L06.a06", "G41", "*Lee y contesta*: what did she get in the end, and when will she use it?", GIFT, ["(voucher|vale|credit|coupon)", "(december|diciembre)"], "A voucher; she'll use it in December.", "*Me dieron un vale y lo voy a usar en diciembre.*"),
    answerWith("U26.L06.a07", "¿Dónde dejaste mis lentes?", "en la mesa", ["Los dejé en la mesa", "En la mesa los dejé"], "*Los lentes → los dejé.*", {
      wrong: [{ answer: "Dejé los en la mesa", ...after("Antes del verbo: *los dejé*.") }, { answer: "Las dejé en la mesa", ...odGender("*Los lentes*: *los*.") }],
    }),
    answerWith("U26.L06.a08", "¿Conoces a mi jefa?", "no", ["No, no la conozco", "No la conozco"], "*Tu jefa → la.*", { wrong: [{ answer: "No, no lo conozco", ...odGender("*Tu jefa*: *la*.") }] }),
    answerWith("U26.L06.a09", "¿Vas a invitar a tus primas?", "sí, two verbs", ["Sí, las voy a invitar", "Sí, voy a invitarlas", "Las voy a invitar", "Voy a invitarlas"], "*Las voy a invitar / voy a invitarlas.*", {
      wrong: [{ answer: "Sí, voy las a invitar", ...middle("*Las voy a invitar* o *voy a invitarlas*.") }, { answer: "Sí, las voy a invitarlas", ...twice("Una vez: *las voy a invitar*.") }],
    }),
    answerWith("U26.L06.a10", "¿Ya encontraste tu celular?", "no, you're still looking for it", ["No, todavía lo estoy buscando", "No, todavía estoy buscándolo", "No, lo estoy buscando", "No, estoy buscándolo", "Todavía lo estoy buscando", "Todavía estoy buscándolo"], "*Lo estoy buscando / estoy buscándolo.*", {
      wrong: [{ answer: "No, estoy lo buscando", ...middle("*Lo estoy buscando* o *estoy buscándolo*.") }],
    }),
    answerWith("U26.L06.a11", "¿Compraste el regalo de tu mamá?", "sí, in the market", ["Sí, lo compré en el mercado", "Lo compré en el mercado", "Sí, en el mercado lo compré"], "*El regalo → lo compré.*", { wrong: [{ answer: "Sí, lo compré el regalo en el mercado", ...twice("Sin repetir: *lo compré en el mercado*.") }] }),
    answerWith("U26.L06.a12", "¿Quién va a traer las tortillas?", "your brother, two verbs", ["Mi hermano las va a traer", "Mi hermano va a traerlas", "Las va a traer mi hermano"], "*Las va a traer / va a traerlas.*", { wrong: [{ answer: "Mi hermano los va a traer", ...odGender("*Las tortillas*: *las*.") }] }),
    own(
      "U26.L06.a13",
      "G41",
      "*Correo* a la tienda en línea «Casa Lince» (about 40–60 words): what you bought and when, the problem, and what you want (*cambiarlo / devolverlo*). Use *usted* and two pronouns.",
      "Buenos días. El 3 de mayo compré una lámpara en su página, pero llegó rota. Quiero devolverla y recibir mi dinero. La tengo en su caja original. ¿Me pueden decir cómo la envío? Muchas gracias. Saludos, Kim Lee",
      `^${words(25)}(?=.*${at("(buen[oa]s|hola|estimad[oa]s?)")})(?=.*(cambi|devol|devuelv|regres|reembolso))${times(2, `(${OD}|${OD_TWO})`)}${NO_OD_MIDDLE}${notCopy("Buenos días. El 3 de mayo compré una lámpara en su página, pero llegó rota. Quiero devolverla y recibir mi dinero. La tengo en su caja original. ¿Me pueden decir cómo la envío? Muchas gracias. Saludos, Kim Lee")}${PARA}$`,
      "What counts: a greeting, what you want (*devolver, cambiar*) and two pronouns.",
      { long: true },
    ),
    wrapup("U26.L06.a14", ["You used Unit 26 in new situations: *lo, la, los, las* before the verb or attached, and a return.", "Anything to reinforce comes back in your reviews."], ["Next: Unit 27, *me, te, le*: gifts and favours."]),
  ],
};

export const UNIT_26: Unit = {
  id: "U26",
  slug: "u26",
  number: 26,
  level: "a2",
  course: "A2.3",
  title: "Lo quiero, lo compro",
  english: "I want it, I'll buy it",
  purpose:
    "Lo, la, los, las so you don't repeat things: before the verb, or attached to an infinitive or gerund. Then the words for returns and sizes, a return in a shop, and doing your own with usted.",
  note: "From this course on, explanations are in simple Spanish with the English version below. Leísmo (le for a man) is common in Spain and rare in Mexico: it is accepted with a note. Shops and brands are made up. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
