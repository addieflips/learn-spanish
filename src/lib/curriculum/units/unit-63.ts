// Unit 63 — El español en el mundo (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 63 (U63.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Recognition only (blueprint §3.4): *vosotros* (most of Spain), *vos*
// (Argentina, Uruguay, much of Central America, and parts of Chiapas [V]),
// the best-known pronunciation features, and vocabulary that changes by
// country. The learner always answers in Mexican Spanish; other varieties
// are never asked for and never marked wrong, and none is «neutral» or
// «more correct». The listening part of L03 waits for reviewed audio
// (CB2-15). Then the B2.3 course check, in two parts, each «Logrado /
// Todavía no» at 80 % (CB2-10). Rafa, the colleague from Rosario, the metro
// line and the transport company are invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { CALM, DEADLINE, FORMAL_EMAIL, POLITE, RUBRIC_NOTE } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_63_CONTENT_KEY = "sobremesa-lesson-content-u63";

const CARD = {
  ustedes: "local-ojo-espana-y-doble-sentido-ustedes",
  celular: "local-ojo-espana-y-doble-sentido-celular",
  computadora: "local-ojo-espana-y-doble-sentido-computadora",
  departamento: "local-ojo-espana-y-doble-sentido-departamento",
  jugo: "local-ojo-espana-y-doble-sentido-jugo",
  padre: "local-ojo-espana-y-doble-sentido-padre-chido",
  estacionar: "local-ojo-espana-y-doble-sentido-estacionar",
};

// ---------------------------------------------------------------------------
// Pattern snippets

/** No *vosotros* forms in the learner's own Mexican Spanish. */
const NO_VOSOTROS = `(?!.*${at("(?!(diecis|veintis)éis)(vosotr[oa]s|os|vuestr[oa]s?|[a-záéíóúñü]+(áis|éis|asteis|isteis)|habéis|sois|id|venid|comed)")})`;
/** No *vos* forms in the learner's own Mexican Spanish (only the accented ones, so *mira, ven* are fine). */
const NO_VOS = `(?!.*${at("(vos|sos|tenés|querés|podés|sabés|sentís|vivís|decís|mirá|vení|decime|avisame|llegués|hacé|andá)")})`;
/** Recognition (TM): what a form means, written in Mexican Spanish. */
const TM = { activityType: "TM", direction: "receptiva" } as const;

// ---------------------------------------------------------------------------
// U63.L01 — vosotros

const RAFA: Block = {
  kind: "dialogue",
  lines: [{ who: "Rafa (Madrid) · grupo «Primos»", es: "¡Hola, primos! ¿Qué tal estáis? ¿Ya habéis comprado los billetes? Os espero en el aeropuerto el viernes. Traed ropa de abrigo, que aquí hace frío. ¡Tengo muchas ganas de veros!" }],
};
const RAFA_MX = "¡Hola, primos! ¿Cómo están? ¿Ya compraron los boletos? Los espero en el aeropuerto el viernes. Traigan ropa abrigadora, que aquí hace frío. ¡Tengo muchas ganas de verlos!";
const TO_RAFA = "¡Hola, Rafa! Ya compramos los boletos: llegamos el viernes a las diez. ¿Ustedes van a ir por nosotros al aeropuerto?";

const L01: Lesson = {
  id: "U63.L01",
  slug: "u63-l01",
  title: "Vosotros",
  profile: "GR",
  minutes: "8–10",
  objective: "Recognise vosotros forms and understand who is speaking to whom.",
  version: "1",
  after: ["U62.L08"],
  activities: [
    {
      id: "U63.L01.a01",
      kind: "explain",
      step: 2,
      title: "¿Vosotros venís?",
      concepts: ["G104"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Vosotros venís? → ¿Ustedes vienen?", en: "-áis, -éis, -ís" },
            { es: "Habéis comido. → Ya comieron (han comido).", en: "habéis; -asteis in the preterite" },
            { es: "Os quiero. → Los quiero.", en: "os = los, las, les" },
            { es: "Vuestra casa. → Su casa.", en: "vuestro = su (de ustedes)" },
            { es: "¡Venid! → ¡Vengan!", en: "commands in -ad, -ed, -id" },
          ],
        },
        { kind: "text", text: "En casi toda España, para hablar a varias personas con confianza se usa **vosotros**. En México (y en toda América) se dice **ustedes** para todos. *Vosotros* no es «más correcto»: es la forma de España. No necesitas usarlo; necesitas entenderlo cuando veas una serie o recibas un mensaje." },
        { kind: "note", text: "**In English:** *vosotros* is the plural *you* among friends in Spain. Don't mix up *os* (you) with *nos* (us). *El billete* = *el boleto*." },
      ],
    },
    write("U63.L01.a02", CARD.ustedes, "*¿Cómo se dice en México?* «¿Vosotros venís?»", ["¿Ustedes vienen?", "Ustedes vienen", "¿Vienen?"], "*Ustedes vienen*.", { ...TM, placeholder: "en español de México" }),
    write("U63.L01.a03", CARD.ustedes, "*¿Cómo se dice en México?* «Habéis comido.»", ["Han comido", "Ya comieron", "Comieron", "Ustedes han comido", "Ustedes ya comieron"], "*Han comido* (or *ya comieron*).", { ...TM, placeholder: "en español de México" }),
    write("U63.L01.a04", CARD.ustedes, "*¿Cómo se dice en México?* «Os espero.»", ["Los espero", "Las espero", "Los espero a ustedes"], "*Os* = *los* (or *las*).", { ...TM, placeholder: "en español de México", wrong: [{ answer: "Nos espero", feedback: "*Os* is *you all*, not *us*: *los espero*.", tag: "os-nos" }] }),
    write("U63.L01.a05", CARD.ustedes, "*¿Cómo se dice en México?* «¡Venid!»", ["¡Vengan!", "Vengan"], "*¡Vengan!*", { ...TM, placeholder: "en español de México" }),
    own(
      "U63.L01.a06",
      CARD.ustedes,
      "*«Traduce»* el mensaje de Rafa al español de México.",
      RAFA_MX,
      `^(?=.*${at("(est[aá]n|andan)")})(?=.*${at("(compraron|han comprado)")})(?=.*${at("(los|las) espero")})${NO_VOSOTROS}${PARA}$`,
      "What counts: *están, compraron (han comprado), los espero*, and no *vosotros* forms left.",
      { ...TM, long: true, scene: RAFA, placeholder: "en español de México" },
    ),
    read("U63.L01.a07", "G104", "*Lee*: ¿a quién le escribe Rafa, a una persona o a varias?", RAFA, ["(varias|several|many|grupo|group|primos|cousins|todos|all|plural)"], "A varias: a sus primos.", "*¡Hola, primos! ¿Qué tal estáis?*"),
    read("U63.L01.a08", "G104", "*Contesta*: ¿qué les pide Rafa que traigan, y por qué?", RAFA, ["(ropa|clothes|abrigo|coat|warm)", "(frio|cold)"], "Ropa de abrigo, porque allá hace frío.", "*Traed ropa de abrigo, que aquí hace frío.*"),
    own(
      "U63.L01.a09",
      "G104",
      "*Contesta* a Rafa en español de México (con *ustedes*).",
      TO_RAFA,
      `^(?=.*${at("(ustedes|les|los|su|sus|[a-záéíóúñü]+(an|en))")})${notCopy(TO_RAFA)}${PARA}$`,
      "What counts: your reply with *ustedes* and its forms (a *vosotros* form is never marked wrong, but in Mexico it's *ustedes*).",
      { long: true, scene: RAFA },
    ),
    wrapup(
      "U63.L01.a10",
      ["*Vosotros* (Spain) = *ustedes* (Mexico): *venís → vienen, os → los, vuestro → su, ¡venid! → ¡vengan!*", "Understand it; keep using *ustedes*."],
      ["Next: *vos* (*vos tenés, ¿de dónde sos?*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U63.L02 — vos

const VALE: Block = {
  kind: "dialogue",
  lines: [{ who: "Chat · Vale (Rosario, Argentina)", es: "¿Vos sabés a qué hora es la reunión del jueves? Yo tengo que salir temprano. Avisame cuando llegués a la oficina, así vemos el informe juntas. Dale, ¡gracias!" }],
};
const VALE_TU = "¿Tú sabes a qué hora es la reunión del jueves? Yo tengo que salir temprano. Avísame cuando llegues a la oficina, así vemos el informe juntas. Va, ¡gracias!";
const TO_VALE = "¡Hola, Vale! La reunión es a las once. Te aviso en cuanto llegue y vemos el informe. ¿Tú a qué hora te vas?";

const L02: Lesson = {
  id: "U63.L02",
  slug: "u63-l02",
  title: "Vos",
  profile: "GR",
  minutes: "8–10",
  objective: "Recognise voseo and know where it is used.",
  version: "1",
  after: ["U63.L01"],
  activities: [
    {
      id: "U63.L02.a01",
      kind: "explain",
      step: 2,
      title: "¿De dónde sos?",
      concepts: ["G104"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "vos tenés · vos sos · vos podés → tú tienes · tú eres · tú puedes", en: "the stress goes at the end" },
            { es: "¿De dónde sos? → ¿De dónde eres?", en: "" },
            { es: "Vení. Mirá. → Ven. Mira.", en: "commands" },
            { es: "Vos te llamás… → Tú te llamas…", en: "the object is still te" },
            { es: "Dale. → Va. / Sale. / De acuerdo.", en: "dale = OK (Río de la Plata)" },
          ],
        },
        { kind: "text", text: "En Argentina, Uruguay, gran parte de Centroamérica y también en partes de Chiapas, para hablarle con confianza a **una** persona se usa **vos**: es el *tú* de esas regiones, no un plural. Formas como *avisame* (sin tilde) son correctas en voseo." },
        { kind: "note", text: "**In English:** *vos* is a singular, informal *you*. Understand it; you keep using *tú*." },
      ],
    },
    write("U63.L02.a02", "G104", "*¿Cómo se dice con tú?* «Vos tenés razón.»", ["Tú tienes razón", "Tienes razón"], "*Tú tienes razón*.", { ...TM, placeholder: "con tú" }),
    write("U63.L02.a03", "G104", "*¿Cómo se dice con tú?* «¿De dónde sos?»", ["¿De dónde eres?", "De dónde eres"], "*¿De dónde eres?*", { ...TM, placeholder: "con tú" }),
    write("U63.L02.a04", "G104", "*¿Cómo se dice con tú?* «Mirá esto.»", ["Mira esto", "Mira esto."], "*Mira esto*.", { ...TM, placeholder: "con tú" }),
    write("U63.L02.a05", "G104", "*¿Cómo se dice con tú?* «¿Vos podés venir?»", ["¿Tú puedes venir?", "¿Puedes venir?", "Puedes venir"], "*¿Puedes venir?*", { ...TM, placeholder: "con tú" }),
    own(
      "U63.L02.a06",
      "G104",
      "*Reescribe* el chat de Vale con *tú*.",
      VALE_TU,
      `^(?=.*${at("sabes")})(?=.*${at("(av[ií]same|me avisas)")})(?=.*${at("llegues")})${NO_VOS}${PARA}$`,
      "What counts: *sabes, avísame (me avisas), llegues*, and no *vos* forms left.",
      { ...TM, long: true, scene: VALE, placeholder: "con tú" },
    ),
    read("U63.L02.a07", "G104", "*Lee*: ¿a cuántas personas le habla Vale?", VALE, ["(una|one|1|singular|a ti|you alone)"], "A una: *vos* es singular.", "*¿Vos sabés…?*"),
    read("U63.L02.a08", "G104", "*Contesta*: ¿qué le pide Vale a su compañera?", VALE, ["(avis|let her know|tell her|text|mensaje)", "(lleg|arriv|oficina|office)"], "Que le avise cuando llegue a la oficina.", "*Avisame cuando llegués a la oficina.*"),
    turn(
      "U63.L02.a09",
      "G104",
      "*Contesta* a Vale con *tú*.",
      TO_VALE,
      `^${notCopy(TO_VALE)}${PARA}$`,
      "What counts: your own reply (in Mexico, with *tú*; a *vos* form is never marked wrong).",
      { long: true, scene: VALE },
    ),
    wrapup(
      "U63.L02.a10",
      ["*Vos* = *tú* in Argentina, Uruguay, much of Central America and parts of Chiapas: *tenés, sos, podés, mirá*.", "Singular, and the object is still *te*."],
      ["Next: how Spanish sounds in other places."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U63.L03 — how it sounds

const SOUNDS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Artículo · «Un idioma, muchos acentos»", es: "En el centro y el norte de España, la *z* y la *c* antes de *e, i* suenan como la *th* del inglés: *gracias* suena «grathias», y *casa* y *caza* no suenan igual. Esto se llama distinción. En Andalucía, en Canarias y en toda América, en cambio, se dice «gracias» con *s*: es el seseo." },
    { who: "(sigue)", es: "En el Caribe, en muchas costas y en Andalucía, la *s* al final de sílaba se aspira o se pierde: *¿cómo estás?* suena «¿cómo ehtá?». En México pasa algo parecido en las costas, como en Veracruz: *los amigos* puede sonar «lo' amigo'»." },
    { who: "(sigue)", es: "En Buenos Aires y Montevideo, la *ll* y la *y* suenan parecido a la *sh* del inglés: *me llamo* suena «me shamo» y *yo* suena «sho»." },
    { who: "(sigue)", es: "Dentro de México también hay mucha variedad: la entonación del norte es distinta a la del centro, y en Yucatán el español tiene rasgos que vienen del maya. Ningún acento es mejor que otro: todos son español." },
  ],
};
const ACTOR = "Es que en el centro y el norte de España la z y la c antes de e o i suenan como la th del inglés. No es que hable mal: así es su acento.";

const L03: Lesson = {
  id: "U63.L03",
  slug: "u63-l03",
  title: "Cómo suena",
  profile: "SL",
  minutes: "8–10",
  objective: "Know the best-known pronunciation features of other varieties.",
  version: "1",
  after: ["U63.L02"],
  activities: [
    {
      id: "U63.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cuatro rasgos",
      concepts: ["F35"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "gracias → «grathias»", en: "distinción: centre and north of Spain" },
            { es: "¿cómo estás? → «¿cómo ehtá?»", en: "s aspirated or dropped: Caribbean, coasts, Andalusia" },
            { es: "me llamo → «me shamo»", en: "ll/y like sh: Buenos Aires, Montevideo" },
            { es: "norte, centro, Yucatán, costas", en: "Mexico has many accents too" },
          ],
        },
        { kind: "text", text: "Las transcripciones entre comillas son aproximadas. Ningún acento es «mejor»: todos son español. Y no todos los españoles distinguen: en Andalucía y Canarias se sesea, como en México." },
        { kind: "note", text: "**In English:** the listening part (hearing each feature) comes with the reviewed audio. For now, read and recognise." },
      ],
    },
    pick("U63.L03.a02", "F35", "«Grathias» con *th*: ¿de dónde es probablemente?", ["del centro de España", "de Buenos Aires", "del Caribe"], 0, "Distinción: centre and north of Spain.", { scene: SOUNDS }),
    pick("U63.L03.a03", "F35", "«Me shamo»: ¿de dónde es probablemente?", ["de Buenos Aires", "de Madrid", "de Veracruz"], 0, "*Ll/y* like *sh*: Río de la Plata.", { scene: SOUNDS }),
    pick("U63.L03.a04", "F35", "«¿Cómo ehtá?»: ¿de dónde puede ser?", ["del Caribe o de una costa", "de Buenos Aires", "del centro de España"], 0, "The *s* aspirated: Caribbean, coasts, Andalusia.", { scene: SOUNDS }),
    read("U63.L03.a05", "F35", "*Lee*: ¿qué es la distinción?", SOUNDS, ["(z|c|th)"], "Pronunciar la *z* y la *c* (antes de *e, i*) como la *th* del inglés, distinta de la *s*.", "*…la z y la c antes de e, i suenan como la th del inglés…*"),
    read("U63.L03.a06", "F35", "*Contesta*: ¿en qué parte de México se aspira la *s*, según el artículo?", SOUNDS, ["(costa|coast|veracruz)"], "En las costas, como en Veracruz.", "*En México pasa algo parecido en las costas, como en Veracruz.*"),
    read("U63.L03.a07", "F35", "*Contesta*: ¿de dónde vienen algunos rasgos del español de Yucatán?", SOUNDS, ["(maya)"], "Del maya.", "*…en Yucatán el español tiene rasgos que vienen del maya.*"),
    read("U63.L03.a08", "F35", "*Contesta*: ¿todos los españoles dicen «grathias»?", SOUNDS, ["(no|not)", "(andaluc|canari|centro|norte|center|north)"], "No: en Andalucía y Canarias se dice con *s*.", "*En Andalucía, en Canarias y en toda América… se dice «gracias» con s.*"),
    own(
      "U63.L03.a09",
      "F35",
      "Tu amigo se ríe porque un actor español dice «grathias». *Explícale* por qué.",
      ACTOR,
      `^(?=.*${at("(espa[ñn]a|españoles|madrid|centro|norte)")})(?=.*${at("(z|c|th|zeta|ce|acento|distinci[oó]n)")})${notCopy(ACTOR)}${PARA}$`,
      "What counts: where it's from (Spain, the centre or north) and what happens (the *z* and *c* sound like *th*).",
      { long: true },
    ),
    wrapup(
      "U63.L03.a10",
      ["*Distinción* (Spain), the *s* aspirated (Caribbean, coasts), *ll/y* like *sh* (Río de la Plata), and Mexico's own accents.", "No accent is better than another."],
      ["Next: *coche, carro, auto*: words that change by country."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U63.L04 — vocabulary by country

const SPAIN_TEXT: Block = { kind: "dialogue", lines: [{ who: "Rafa (Madrid)", es: "Cogí el autobús, pero me dejé el móvil en el piso. ¡Qué guay que tengáis piscina!" }] };
const ARG_TEXT: Block = { kind: "dialogue", lines: [{ who: "Vale (Rosario)", es: "Tomé el colectivo y después manejé el auto de mi hermana hasta la pileta. ¡Re copado!" }] };
const SPAIN_MX = "Tomé el camión, pero dejé el celular en el depa. ¡Qué padre que tengan alberca!";
const ARG_MX = "Tomé el camión y después manejé el carro de mi hermana hasta la alberca. ¡Muy padre!";
const THREE_WORDS = "Rafa, aquí el popote es la pajita, el camión es el autobús y cuando algo nos gusta mucho decimos que está muy padre.";

const L04: Lesson = {
  id: "U63.L04",
  slug: "u63-l04",
  title: "Coche, carro, auto",
  profile: "PE",
  minutes: "8–10",
  objective: "Recognise frequent vocabulary differences between countries.",
  version: "1",
  after: ["U63.L03"],
  activities: [
    {
      id: "U63.L04.a01",
      kind: "explain",
      step: 2,
      title: "La misma cosa, otra palabra",
      concepts: [CARD.celular, CARD.computadora, CARD.departamento, CARD.jugo, CARD.padre],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "carro, coche (MX) · coche (ES) · auto (AR, CL)", en: "car: in Mexico both carro and coche are common" },
            { es: "celular (MX) · móvil (ES)", en: "mobile phone" },
            { es: "computadora (MX) · ordenador (ES)", en: "computer" },
            { es: "camión (MX) · autobús (ES) · guagua (Caribe, Canarias) · colectivo (AR)", en: "bus" },
            { es: "departamento, depa (MX) · piso (ES)", en: "flat" },
            { es: "jugo (MX) · zumo (ES)", en: "juice" },
            { es: "boleto (MX) · billete (ES)", en: "ticket" },
            { es: "manejar (MX) · conducir (ES)", en: "to drive" },
            { es: "alberca (MX) · piscina (ES) · pileta (AR)", en: "swimming pool" },
            { es: "popote (MX) · pajita (ES) · pitillo (CO) · bombilla (AR, for mate)", en: "drinking straw" },
            { es: "padre, chido (MX) · guay (ES) · copado (AR) · chévere (Caribe, CO, VE)", en: "cool" },
            { es: "platicar (MX) · charlar (ES)", en: "to chat" },
          ],
        },
        { kind: "text", text: "Ninguna es «incorrecta»: cada país tiene las suyas. Algunas palabras cambian de sentido de un país a otro y pueden sonar mal: cuando dudes, pregunta *¿Cómo se dice aquí…?*" },
        { kind: "note", text: "**In English:** Rafa, from Madrid, is visiting Mexico City and asks for a *zumo* and a metro *billete*; Hana explains. You keep the Mexican word." },
      ],
    },
    write("U63.L04.a02", CARD.celular, "*¿Cómo se dice en México?* «el móvil» (España)", ["el celular", "celular", "el cel"], "*El celular*.", { ...TM, placeholder: "en México" }),
    write("U63.L04.a03", CARD.computadora, "*¿Cómo se dice en México?* «el ordenador» (España)", ["la computadora", "computadora", "la compu"], "*La computadora*.", { ...TM, placeholder: "en México" }),
    write("U63.L04.a04", CARD.departamento, "*¿Cómo se dice en México?* «el piso» (España, donde vives)", ["el departamento", "departamento", "el depa", "depa"], "*El departamento* (or *el depa*).", { ...TM, placeholder: "en México" }),
    write("U63.L04.a05", CARD.jugo, "*¿Cómo se dice en México?* «un zumo de naranja» (España)", ["un jugo de naranja", "jugo de naranja"], "*Un jugo de naranja*.", { ...TM, placeholder: "en México" }),
    write("U63.L04.a06", "G104", "*¿Cómo se dice en México?* «la pileta» (Argentina)", ["la alberca", "alberca"], "*La alberca*.", { ...TM, placeholder: "en México" }),
    write("U63.L04.a07", "G104", "*¿Cómo se dice en México?* «el colectivo» (Argentina)", ["el camión", "camión", "el autobús", "autobús", "el micro", "la pesera", "el pesero"], "*El camión* (in Mexico City also *el pesero, el micro*).", { ...TM, placeholder: "en México" }),
    own(
      "U63.L04.a08",
      CARD.padre,
      "*«Traduce»* el mensaje de Rafa al español de México.",
      SPAIN_MX,
      `^(?=.*${at("(cel|celular)")})(?=.*${at("(depa|departamento|casa)")})(?=.*${at("(alberca)")})(?=.*${at("(padre|chido|genial|bien padre|qu[eé] padre|qu[eé] chido)")})${NO_VOSOTROS}${PARA}$`,
      "What counts: *celular, depa (departamento), alberca, padre (chido)*, and *tengan* instead of *tengáis*.",
      { ...TM, long: true, scene: SPAIN_TEXT, placeholder: "en español de México" },
    ),
    own(
      "U63.L04.a09",
      CARD.padre,
      "*«Traduce»* el mensaje de Vale al español de México.",
      ARG_MX,
      `^(?=.*${at("(cami[oó]n|pesero|micro|autob[uú]s)")})(?=.*${at("(carro|coche)")})(?=.*${at("alberca")})${NO_VOS}${PARA}$`,
      "What counts: *camión, carro (coche), alberca*.",
      { ...TM, long: true, scene: ARG_TEXT, placeholder: "en español de México" },
    ),
    read("U63.L04.a10", "G104", "*Lee el mensaje de Rafa*: ¿qué olvidó, y dónde?", SPAIN_TEXT, ["(movil|celular|phone|cel)", "(piso|depa|casa|home|apartment|flat|departamento)"], "El celular, en su departamento.", "*…me dejé el móvil en el piso.*"),
    read("U63.L04.a11", "G104", "*Lee el mensaje de Vale*: ¿qué le pareció el día?", ARG_TEXT, ["(copado|padre|chido|genial|great|cool|bien|good|super|muy)"], "Muy padre.", "*¡Re copado!*"),
    turn(
      "U63.L04.a12",
      CARD.jugo,
      "Rafa está en la Ciudad de México. *Explícale* tres palabras mexicanas.",
      THREE_WORDS,
      `^(?=(.*?${at("(popote|cami[oó]n|celular|depa|departamento|alberca|jugo|boleto|manejar|padre|chido|platicar|computadora|carro)")}){3})${notCopy(THREE_WORDS)}${PARA}$`,
      "What counts: three Mexican words, explained (*aquí el popote es…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Rafa (de visita en la CDMX)", es: "Tío, pedí un zumo y un billete de metro y me miraron raro. ¿Cómo se dice aquí?" }] } },
    ),
    wrapup(
      "U63.L04.a13",
      ["*Celular / móvil, computadora / ordenador, camión / autobús / colectivo, alberca / piscina / pileta, padre / guay / copado / chévere*.", "No word is wrong: each country has its own. Keep the Mexican one."],
      ["Next: the B2.3 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U63.L05 — B2.3 course check

const PRESS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Nota de prensa · Línea 4 del Tren Ligero", es: "La empresa Transportes Metropolitanos informó que la nueva Línea 4 del Tren Ligero abrirá el 15 de marzo. La línea tendrá doce estaciones y unirá la colonia Santa María con la central de autobuses en veinte minutos, lo cual, según la empresa, reducirá el tráfico de la avenida Juárez." },
    { who: "(sigue)", es: "El director de operaciones, Andrés Vela, explicó que el boleto costará lo mismo que en las otras líneas y que durante la primera semana se podrá viajar gratis. Sin embargo, reconoció que dos estaciones siguen sin elevadores, lo que ha provocado quejas de asociaciones de personas con discapacidad. Según Vela, los elevadores estarán listos «en las próximas semanas»." },
    { who: "Comentario de un lector · Javier (Valencia, España)", es: "Vosotros no sabéis la suerte que tenéis. Aquí llevamos años esperando una línea así. Eso sí, si las estaciones no tienen ascensores desde el primer día, os vais a arrepentir: haced que los terminen antes de abrir." },
  ],
};
const PROPOSAL =
  "Asunto: Elevadores en las estaciones de la Línea 4. Estimado ingeniero Vela: Le escribo como vecina de la colonia Santa María y futura usuaria de la Línea 4. Me alegra mucho que la nueva línea abra en marzo, lo cual va a reducir el tiempo que muchas familias pasan en el tráfico. Sin embargo, me preocupa que dos estaciones sigan sin elevadores. Según la nota de prensa, estarán listos en las próximas semanas, pero no se da una fecha concreta. Mi madre usa silla de ruedas y depende del transporte público para ir al médico, y como ella hay muchas personas que no pueden usar escaleras. Por eso, le propongo que esas dos estaciones no se abran hasta que los elevadores funcionen, o que mientras tanto se ofrezca un servicio de apoyo con personal en los andenes. También le agradecería que la empresa publicara una fecha para terminar las obras a más tardar el 1 de marzo, para que los usuarios puedan organizarse. Agradezco de antemano su atención y quedo atenta a su respuesta. Atentamente, Lucía Hernández.";

const L05: Lesson = {
  id: "U63.L05",
  slug: "u63-l05",
  title: "Comprobación del curso B2.3",
  profile: "CP",
  minutes: "25–30",
  objective: "Show what you can do at the end of course B2.3: understand a press release and a reader's comment, and write a formal email.",
  version: "1",
  after: ["U63.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U63.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B2.3",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (una nota de prensa sobre una nueva línea de tren y el comentario de un lector de España) y **expresión** (frases con todo el curso y un correo formal de queja o propuesta, de 180 a 250 palabras). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: `**In English:** two parts, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening and speaking join the check later. ${RUBRIC_NOTE}` },
      ],
    },
    read("U63.L05.a02", "G81", "*Parte 1.* Lee la nota: ¿cuándo abre la línea, y qué tiene de especial la primera semana?", PRESS, ["(15|quince|marzo|march)", "(gratis|free)"], "El 15 de marzo; la primera semana se viaja gratis.", "*…abrirá el 15 de marzo… durante la primera semana se podrá viajar gratis.*"),
    read("U63.L05.a03", "G81", "*Contesta*: según quién se reducirá el tráfico?", PRESS, ["(empresa|company|transportes)"], "Según la empresa (Transportes Metropolitanos).", "*…lo cual, según la empresa, reducirá el tráfico…*"),
    read("U63.L05.a04", "G81", "*Contesta*: ¿qué problema reconoce el director, y quién se ha quejado?", PRESS, ["(elevador|elevator|lift|ascensor)", "(discapacidad|disabilit|asociaci|association)"], "Dos estaciones no tienen elevadores; se quejaron asociaciones de personas con discapacidad.", "*…dos estaciones siguen sin elevadores, lo que ha provocado quejas de asociaciones…*"),
    own(
      "U63.L05.a05",
      "G104",
      "*Lee el comentario de Javier*: ¿qué les pide a los lectores mexicanos? Escríbelo en español de México.",
      "Que hagan que terminen los elevadores antes de abrir.",
      `^(?=.*${at("(hagan|exijan|pidan|terminen|esperen)")})(?=.*(elevador|ascensor|abrir|abran|estaciones))${PARA}$`,
      "What counts: his request in Mexican Spanish (*hagan, terminen…*), about the lifts.",
      { ...TM, long: true, scene: PRESS, placeholder: "en español de México" },
    ),
    write("U63.L05.a06", "G81", "*Parte 2.* *Cuéntalo hoy*. El director (ayer): «Mañana abrimos la estación.» → Dijo que…", ["abrían la estación al día siguiente", "abrirían la estación al día siguiente", "iban a abrir la estación al día siguiente"], "Tense and reference move back: *al día siguiente*.", {
      placeholder: "el resto",
      wrong: [{ answer: "abrirían la estación mañana", feedback: "It's no longer that day: *al día siguiente*.", tag: "indirecto-referencia" }],
    }),
    write("U63.L05.a07", "G81", "*Cuéntalo hoy*. El conductor: «No se recarguen en las puertas.» → Nos pidió que no…", ["nos recargáramos en las puertas"], "A request: *que no nos recargáramos*.", {
      placeholder: "el resto",
      wrong: [{ answer: "nos recargábamos en las puertas", feedback: "It was a request: *que no nos recargáramos*.", tag: "peticion-indicativo" }],
    }),
    write("U63.L05.a08", "G82", "*Completa*: «Se ___ (prohibir) los patines en los andenes.»", ["prohíben"], "*Se prohíben los patines*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "prohíbe", feedback: "The verb agrees with the thing: *se prohíben los patines*.", tag: "se-concordancia" }],
    }),
    write("U63.L05.a09", "G82", "*Completa*: «Se espera que la línea ___ (abrir) en marzo.»", ["abra"], "*Se espera que* + subjunctive: *abra*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "abre", feedback: "*Se espera que* takes the subjunctive: *abra*.", tag: "se-espera-indicativo" }],
    }),
    write("U63.L05.a10", "G84", "*Completa*: «La estación ___ me bajo está cerrada.»", ["en la que", "en que", "donde", "en la cual"], "*En la que* (or *donde*).", {
      placeholder: "el relativo",
      wrong: [{ answer: "que", feedback: "The preposition goes before the relative: *en la que*.", tag: "relativo-sin-preposicion" }],
    }),
    write("U63.L05.a11", "G84", "*Completa*: «Cerraron dos estaciones, ___ provocó caos.»", ["lo cual", "lo que"], "The whole idea: *lo cual*.", {
      placeholder: "el relativo",
      wrong: [{ answer: "que", feedback: "For the whole idea, *lo cual* or *lo que*.", tag: "lo-cual-que" }],
    }),
    write("U63.L05.a12", "G86", "*Completa*: «El horario depende ___ la demanda.»", ["de"], "*Depender de*.", {
      placeholder: "la preposición",
      wrong: [{ answer: "en", feedback: "In Spanish it's *depender de*.", tag: "preposicion-ingles" }],
    }),
    write("U63.L05.a13", "G87", "*Completa*: «El número de pasajeros sigue ___ (crecer).»", ["creciendo"], "*Sigue creciendo*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "crecer", feedback: "*Seguir* + gerund: *sigue creciendo*.", tag: "seguir-infinitivo" }],
    }),
    write("U63.L05.a14", "G81", "*Cuéntalo hoy*. Un usuario: «¿Cuándo abren la línea 4?» → Preguntó…", ["cuándo abrían la línea 4", "cuándo abrirían la línea 4", "cuándo iban a abrir la línea 4"], "*Cuándo abrían*, with its accent mark.", {
      placeholder: "el resto",
      wrong: [{ answer: "cuando abrían la línea 4", feedback: "The question word keeps its accent mark: *cuándo*.", tag: "pregunta-indirecta-tilde" }],
    }),
    own(
      "U63.L05.a15",
      "P15",
      "*Escribe* un correo formal de queja o de propuesta a la empresa (180–250 palabras): asunto, saludo, motivo, el problema (con datos de la nota), tu propuesta o petición con un plazo, y cierre.",
      PROPOSAL,
      `^${words(180)}(?!(\\S+\\s+){280})${FORMAL_EMAIL}(?=.*${at(POLITE)})(?=.*${at(DEADLINE)})${CALM}${notCopy(PROPOSAL)}${PARA}$`,
      "What counts: 180–250 words, a formal greeting with a colon, a reason, a polite request, a deadline, a formal closing, *usted* throughout, and no shouting. The overall judgement is «pendiente de revisión».",
      { long: true, scene: PRESS, placeholder: "Asunto: …" },
    ),
    wrapup(
      "U63.L05.a16",
      ["Course B2.3 check done: a press release, a reader from Spain, and your formal email.", "Each part shows «Logrado» or «Todavía no»; anything to reinforce comes back in your reviews."],
      ["Next: Unit 64, the B2 level check."],
    ),
  ],
};

export const UNIT_63: Unit = {
  id: "U63",
  slug: "u63",
  number: 63,
  level: "b2",
  course: "B2.3",
  title: "El español en el mundo",
  english: "Spanish around the world",
  purpose:
    "Understand Spanish from other places: vosotros (Spain), vos (Argentina, Central America, parts of Chiapas), the best-known accents and the words that change by country, always answering in Mexican Spanish; and the B2.3 course check.",
  note: "Recognition only: you never have to use vosotros or vos, and they are never marked wrong. No variety is better or «neutral». The listening part comes with the reviewed audio. Rafa, Vale and the train line are invented.",
  lessons: [L01, L02, L03, L04, L05],
};
