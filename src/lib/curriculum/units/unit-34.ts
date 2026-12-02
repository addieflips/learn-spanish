// Unit 34 — Lo que he vivido (Course B1.1, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §2, Unidad 34 (U34.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The present perfect (G53): form with regular participles (part 1), the
// frequent irregular participles (part 2), and above all its use in Mexico
// (part 3): life experience and periods still open; the preterite for
// anything with a time, and usually for today (*¿Ya comiste?*) [V]. Spain's
// *hoy he comido* and *vosotros habéis* are taught for recognition (L04).
// Where Mexican speech also uses the preterite for an experience (*¿Alguna
// vez fuiste…?*), it is accepted with a note, never marked wrong. A present
// perfect with a finished time (*he ido en 2019*) is wrong
// (`perfecto-con-fecha`).
// B1 language (CB1-3); comprehension answers in Spanish or English (CB1-4);
// open writing checked by target elements, rubric pending (CB1-9). The NGO
// is made up; Teotihuacán, Holbox and Chiapas are real places.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, PARA, PRET, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_34_CONTENT_KEY = "sobremesa-lesson-content-u34";

const CARD = {
  probar: "basico-verbos-comunes-3-probar",
  nunca: "basico-tiempo-y-calendario-nunca",
  ultimamente: "medio-tiempo-y-frecuencia-ultimamente",
  romper: "basico-verbos-comunes-2-romper",
  descubrir: "medio-mas-verbos-2-descubrir",
  aPoco: "medio-para-conversar-a-poco",
  chapulin: "local-palabras-del-nahuatl-chapulin",
  chapulines: "frases-avanzado-he-hecho-habia-hecho-alguna-vez-has-probado-los-chapul",
  nuncaOaxaca: "frases-avanzado-he-hecho-habia-hecho-nunca-he-estado-en-oaxaca",
  todaviaNo: "frases-avanzado-he-hecho-habia-hecho-todavia-no-he-terminado",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

const IRREGULAR_PART = "(visto|puesto|vuelto|devuelto|roto|muerto|escrito|abierto|descubierto|hecho|dicho|resuelto)";
/** A past participle, regular or irregular. */
const PART = `(${W}(ado|ido|ído)|${IRREGULAR_PART})`;
const HABER = "(he|has|ha|hemos|han|hab[eé]is)";
/** A present perfect form: *he comido, ha visto, hemos vuelto*. */
const PERF = `${HABER} ${PART}`;
/** A present perfect with a regular participle. */
const PERF_REG = `${HABER} ${W}(ado|ido|ído)`;
/** A finished time: with it, the preterite. */
const DATE = `(ayer|anoche|antier|anteayer|en (19|20)\\d\\d|el a[ñn]o pasado|el mes pasado|la semana pasada|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo) pasado|hace (un|una|dos|tres|cuatro|cinco|seis|diez|muchos|muchas|unos|unas) (a[ñn]os?|mes(es)?|semanas?|d[ií]as?))`;
/** No present perfect and finished time in the same sentence. */
const NO_PERF_DATE = `(?!.*${at(PERF)}[^.;!?]*${at(DATE)})(?!.*${at(DATE)}[^.;!?]*${at(PERF)})`;
/** No regularised participles, no *tener* for *haber*, nothing between haber and the participle. */
const NO_PART_SLIPS = `(?!.*${at("(ponido|rompido|escribido|hacido|abrido|volvido|morido|resolvido|devolvido|descubrido|vido|veído|veido)")})(?!.*${at(`(tengo|tienes|tiene|tenemos|tienen) (comido|probado|visto|hecho|estado|ido|viajado|trabajado|vivido|terminado|le[ií]do|subido)`)})(?!.*${at(`${HABER} (lo|la|los|las|le|les|me|te|nos|se)`)})(?!.*${at("(he|ha|hemos|han) echo")})`;

const regularised = (feedback: string) => ({ feedback, tag: "participio-regularizado" });
const tenerHaber = (feedback: string) => ({ feedback, tag: "tener-por-haber" });
const withDate = (feedback: string) => ({ feedback, tag: "perfecto-con-fecha" });
const middle = (feedback: string) => ({ feedback, tag: "pronombre-entre-haber" });
const echoHecho = (feedback: string) => ({ feedback, tag: "echo-hecho" });
/** The preterite for an experience: common in Mexico, accepted with a note [V]. */
const mxExperience = (answer: string, perfect: string) => ({
  answer,
  feedback: `Correct, and very common in Mexico. For a life experience you'll also hear *${perfect}*: practise both.`,
  tag: "preterito-experiencia",
});
/** The present perfect for today: correct, but Mexico prefers the preterite [V]. */
const spainToday = (answer: string, mexican: string) => ({
  answer,
  feedback: `Correct, and normal in Spain. In Mexico *${mexican}* sounds more natural.`,
  tag: "perfecto-hoy",
});

// ---------------------------------------------------------------------------
// U34.L01

const WEEK = "Esta semana he trabajado mucho, he cocinado tres veces, he limpiado la casa y he estudiado español.";
const PARTY = "Ya hemos comprado el pastel y he invitado a todos. Todavía no hemos limpiado la sala.";

const L01: Lesson = {
  id: "U34.L01",
  slug: "u34-l01",
  title: "He comido, he vivido",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the present perfect with regular participles: he comido, has trabajado, han vivido.",
  version: "1",
  after: ["U33.L05"],
  activities: [
    {
      id: "U34.L01.a01",
      kind: "explain",
      step: 2,
      title: "Haber + participio",
      concepts: ["G53"],
      blocks: [
        { kind: "text", text: "El pretérito perfecto (*present perfect*) se forma con *haber* en presente + participio. *Haber*: **he, has, ha, hemos, han**. Participio: *-ar → -ado* (*hablado*), *-er / -ir → -ido* (*comido, vivido*)." },
        { kind: "text", text: "El participio no cambia: *ella ha comido, ellos han comido*. Y nada va entre *haber* y el participio: *Ya lo he visto*, no *He lo visto*." },
        {
          kind: "examples",
          items: [
            { es: "He trabajado mucho esta semana.", en: "I have worked a lot this week" },
            { es: "¿Has probado el mole?", en: "have you tried mole? (*probar* = to try food)" },
            { es: "Mis papás nunca han viajado en avión.", en: "my parents have never flown" },
            { es: "Todavía no hemos terminado.", en: "we haven't finished yet" },
          ],
        },
        { kind: "note", text: "Se escribe *ha* (de *haber*), con *h*: *ha comido*. *A* sin *h* es otra palabra (*voy a*)." },
        { kind: "note", text: "**In English:** *he comido* = I have eaten. The helper verb is *haber*, never *tener*." },
      ],
    },
    write("U34.L01.a02", "G53", "*Haber*, con *nosotros*:", ["hemos"], "*He, has, ha, hemos, han.*", { activityType: "GU", placeholder: "la forma" }),
    write("U34.L01.a03", "G53", "El participio de *vivir*:", ["vivido"], "*-ir → -ido*: *vivido*.", { activityType: "GU", placeholder: "el participio" }),
    write("U34.L01.a04", "G53", "*Trabajar*, con *yo*, en pretérito perfecto:", ["he trabajado"], "*He trabajado.*", {
      placeholder: "haber + participio",
      wrong: [{ answer: "tengo trabajado", ...tenerHaber("En español, *haber*: *he trabajado*.") }],
    }),
    write("U34.L01.a05", "G53", "*Comer*, con *ella*:", ["ha comido"], "*Ha comido*: el participio no cambia.", {
      placeholder: "haber + participio",
      accepted: [{ answer: "a comido", feedback: "*Ha*, de *haber*, lleva *h*: *ha comido*.", tag: "ha-a" }],
      wrong: [{ answer: "ha comida", feedback: "El participio no cambia con *ella*: *ha comido*.", tag: "participio-concordancia" }],
    }),
    write("U34.L01.a06", "G53", "*Vivir*, con *ellos*:", ["han vivido"], "*Han vivido.*", { placeholder: "haber + participio", wrong: [{ answer: "tienen vivido", ...tenerHaber("*Haber*: *han vivido*.") }] }),
    write("U34.L01.a07", CARD.probar, "*Completa*: «¿___ (probar, tú) el mole?»", ["Has probado"], "*¿Has probado…?*", { placeholder: "haber + participio" }),
    write("U34.L01.a08", CARD.todaviaNo, "*Completa*: «Todavía no ___ (terminar, nosotros).»", ["hemos terminado"], "*Todavía no hemos terminado.*", { placeholder: "haber + participio" }),
    pick(
      "U34.L01.a09",
      "G53",
      "*Elige* la frase correcta.",
      ["Ya lo he comido.", "Ya he lo comido."],
      0,
      "El pronombre va antes de *haber*: *lo he comido*.",
      { wrong: { 1: middle("Nada entre *haber* y el participio: *ya lo he comido*.") } },
    ),
    own(
      "U34.L01.a10",
      "G53",
      "*Contesta*: ¿Qué has hecho esta semana? Usa cuatro verbos regulares (*he trabajado, he comido…*).",
      WEEK,
      `^${times(4, PERF_REG)}${NO_PART_SLIPS}${notCopy(WEEK)}${PARA}$`,
      "What counts: four present perfect forms (*he* + *-ado / -ido*).",
      { long: true },
    ),
    own(
      "U34.L01.a11",
      "G53",
      "Mañana es tu fiesta. *Escribe* lo que ya has hecho y lo que todavía no has hecho.",
      PARTY,
      `^(?=.*${at(`ya (lo |la |los |las )?${PERF}`)})(?=.*${at(`todav[ií]a no (lo |la |los |las )?${PERF}`)})${NO_PART_SLIPS}${notCopy(PARTY)}${PARA}$`,
      "What counts: *ya he…* and *todavía no he…*",
      { long: true },
    ),
    wrapup(
      "U34.L01.a12",
      ["*He, has, ha, hemos, han* + *-ado / -ido*.", "The participle never changes, and nothing goes between *haber* and it."],
      ["Next: the irregular participles: *visto, hecho, dicho…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U34.L02

const ROOMIE: Block = { kind: "dialogue", lines: [{ who: "Platícame · Pau, tu roomie", es: "Acabo de llegar y la cocina es un desastre. ¿Qué pasó aquí??" }] };
const MESS = "¡Perdón! Toño ha roto un vaso y no he limpiado todavía. ¿Quién ha puesto la leche en la mesa?";

const L02: Lesson = {
  id: "U34.L02",
  slug: "u34-l02",
  title: "He visto, he hecho",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the frequent irregular participles: visto, puesto, vuelto, roto, escrito, abierto, hecho, dicho, resuelto.",
  version: "1",
  after: ["U34.L01"],
  activities: [
    {
      id: "U34.L02.a01",
      kind: "explain",
      step: 2,
      title: "Participios irregulares",
      concepts: ["G53"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "-to · ver → visto · poner → puesto · volver → vuelto · romper → roto · morir → muerto · escribir → escrito · abrir → abierto", en: "" },
            { es: "-cho · hacer → hecho · decir → dicho", en: "" },
            { es: "resolver → resuelto · devolver → devuelto · descubrir → descubierto", en: "verbs with a prefix do the same" },
          ],
        },
        {
          kind: "examples",
          items: [
            { es: "¿Has visto mis llaves?", en: "" },
            { es: "Ya he hecho la tarea.", en: "" },
            { es: "Se ha roto el vaso.", en: "" },
            { es: "¿Qué te ha dicho el doctor?", en: "" },
            { es: "Hemos vuelto a casa.", en: "" },
          ],
        },
        { kind: "note", text: "*Hecho* (de *hacer*) lleva *h*. *Echo* (de *echar*) es otro verbo." },
        { kind: "note", text: "**In English:** these participles are irregular, like *seen, done, said* in English: never *ponido, rompido, escribido, hacido*." },
      ],
    },
    pick("U34.L02.a02", "G53", "*Poner* →", ["puesto", "ponido"], 0, "*Poner → puesto.*", { wrong: { 1: regularised("Es irregular: *puesto*.") } }),
    pick("U34.L02.a03", CARD.romper, "*Romper* →", ["roto", "rompido"], 0, "*Romper → roto.*", { wrong: { 1: regularised("Es irregular: *roto*.") } }),
    dictation("U34.L02.a04", "G53", "Have you seen my keys?", ["¿Has visto mis llaves?"], "*¿Has visto mis llaves?*", { wrong: [{ answer: "¿Has vido mis llaves?", ...regularised("*Ver → visto*.") }] }),
    dictation("U34.L02.a05", "G53", "I've already done my homework.", ["Ya hice la tarea.", "Ya he hecho la tarea.", "Ya hice mi tarea.", "Ya he hecho mi tarea."], "*Ya he hecho la tarea* (or, very Mexican, *ya hice la tarea*).", {
      wrong: [{ answer: "Ya he echo la tarea", ...echoHecho("*Hecho*, de *hacer*, con *h*.") }],
    }),
    write("U34.L02.a06", "G53", "*Completa*: «¿Quién ___ (abrir) la ventana?»", ["ha abierto"], "*Abrir → abierto.*", { placeholder: "haber + participio", wrong: [{ answer: "ha abrido", ...regularised("Es irregular: *abierto*.") }] }),
    write("U34.L02.a07", "G53", "*Completa*: «Mis papás ya ___ (volver) de su viaje.»", ["han vuelto"], "*Volver → vuelto.*", { placeholder: "haber + participio", wrong: [{ answer: "han volvido", ...regularised("Es irregular: *vuelto*.") }] }),
    write("U34.L02.a08", "G53", "*Completa*: «¿Qué te ___ (decir) el doctor?»", ["ha dicho"], "*Decir → dicho.*", { placeholder: "haber + participio", wrong: [{ answer: "ha decido", ...regularised("Es irregular: *dicho*.") }] }),
    write("U34.L02.a09", "G53", "*Completa*: «Este mes ___ (escribir, yo) tres cartas.»", ["he escrito"], "*Escribir → escrito.*", { placeholder: "haber + participio", wrong: [{ answer: "he escribido", ...regularised("Es irregular: *escrito*.") }] }),
    write("U34.L02.a10", "G53", "*Completa*: «Ya ___ (hacer, nosotros) la cena.»", ["hemos hecho"], "*Hacer → hecho*, con *h*.", {
      placeholder: "haber + participio",
      wrong: [
        { answer: "hemos echo", ...echoHecho("*Hecho*, de *hacer*, con *h*.") },
        { answer: "hemos hacido", ...regularised("Es irregular: *hecho*.") },
      ],
    }),
    write("U34.L02.a11", "G53", "*Completa*: «¿Ya ___ (resolver, tú) el problema?»", ["has resuelto", "resolviste"], "*Resolver → resuelto.*", { placeholder: "haber + participio", wrong: [{ answer: "has resolvido", ...regularised("Es irregular: *resuelto*.") }] }),
    write("U34.L02.a12", "G53", "*Completa*: «Se ___ (romper) el vaso.»", ["ha roto", "rompió"], "*Romper → roto.*", { placeholder: "haber + participio", wrong: [{ answer: "ha rompido", ...regularised("Es irregular: *roto*.") }] }),
    turn(
      "U34.L02.a13",
      "G53",
      "*Contesta* a Pau: explica cómo está la cocina.",
      MESS,
      `^${words(8)}${times(2, PERF)}(?=.*${at(`${HABER} ${IRREGULAR_PART}`)})${NO_PART_SLIPS}${notCopy(MESS)}${PARA}$`,
      "What counts: two present perfect forms, one irregular (*ha roto, ha puesto, he hecho…*).",
      { long: true, scene: ROOMIE },
    ),
    wrapup(
      "U34.L02.a14",
      ["*Visto, puesto, vuelto, roto, escrito, abierto, hecho, dicho, resuelto.*", "*Hecho* with *h*."],
      ["Next: when Mexico uses *he hecho*, and when *hice*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U34.L03

const FIVE = "He estado en Puebla, nunca he probado los chapulines y he visto el mar muchas veces. Fui a Cancún en 2022 y conocí a mi novia hace tres años.";
const PROFILE = "He vivido en Toronto y en Guadalajara y he estado en Oaxaca varias veces. Nunca he subido a una pirámide y nunca he dormido en una hamaca. Me gusta cocinar y nunca he roto nada en una casa.";

const L03: Lesson = {
  id: "U34.L03",
  slug: "u34-l03",
  title: "¿Alguna vez has…?",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the present perfect for life experience and periods still open, and the preterite for anything with a time, as people do in Mexico.",
  version: "1",
  after: ["U34.L02"],
  activities: [
    {
      id: "U34.L03.a01",
      kind: "explain",
      step: 2,
      title: "¿He ido o fui?",
      concepts: ["G53"],
      blocks: [
        { kind: "text", text: "En México el perfecto se usa sobre todo para: **1) experiencias de la vida**, sin decir cuándo: *¿Alguna vez has ido a Chiapas? Nunca he probado los chapulines*; **2) un periodo que sigue abierto**: *Este año he trabajado mucho. Últimamente he dormido mal*." },
        { kind: "text", text: "Cuando dices **cuándo** pasó, se usa el pretérito: *Fui a Chiapas en 2019. Ayer probé los chapulines.* Y para lo de **hoy**, en México lo normal es el pretérito: *¿Ya comiste? Hoy me levanté tarde.*" },
        {
          kind: "examples",
          items: [
            { es: "—¿Alguna vez has estado en Guanajuato? —Sí, fui el año pasado.", en: "the question has no time; the answer does" },
            { es: "He leído tres libros este mes.", en: "a period still open" },
            { es: "Nunca he visto una ballena.", en: "life experience" },
            { es: "¿Ya viste la película? (México) · ¿Ya has visto la película? (también se oye)", en: "" },
            { es: "¿A poco nunca has comido tacos al pastor?", en: "colloquial, Mexico: really? you've never…?" },
          ],
        },
        { kind: "note", text: "En México también se oye *¿Alguna vez fuiste…?* para experiencias: es correcto. Lo que no se dice es *He ido en 2019*: con fecha, pretérito." },
        { kind: "note", text: "**In English:** in Mexico, the present perfect is for life experience and ongoing periods; anything with a time takes the preterite, and so does today, usually. *Alguna vez* = ever; *últimamente* = lately." },
      ],
    },
    pick(
      "U34.L03.a02",
      "G53",
      "—¿Alguna vez has estado en Guanajuato? —Sí, ___ el año pasado.",
      ["fui", "he ido"],
      0,
      "Con fecha (*el año pasado*), pretérito: *fui*.",
      { wrong: { 1: withDate("Dices cuándo: *fui el año pasado*.") } },
    ),
    write("U34.L03.a03", "G53", "*Añade* la fecha (en 2019): «He ido a Chiapas.»", ["Fui a Chiapas en 2019", "En 2019 fui a Chiapas"], "Con fecha, pretérito: *fui en 2019*.", {
      activityType: "GU",
      long: true,
      placeholder: "con la fecha",
      wrong: [{ answer: "He ido a Chiapas en 2019", ...withDate("Con fecha, pretérito: *fui a Chiapas en 2019*.") }],
    }),
    write("U34.L03.a04", CARD.chapulines, "*Completa*: «¿Alguna vez ___ (probar, tú) los chapulines?»", ["has probado"], "Experiencia: *¿has probado…?*", {
      placeholder: "el verbo",
      accepted: [mxExperience("probaste", "has probado")],
    }),
    write("U34.L03.a05", CARD.chapulin, "*Completa*: «Sí, los ___ (probar, yo) en Oaxaca hace dos años.»", ["probé"], "Con fecha: *probé*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "he probado", ...withDate("*Hace dos años* dice cuándo: *probé*.") }],
    }),
    write("U34.L03.a06", CARD.nunca, "*Completa*: «Nunca ___ (subir, yo) a una pirámide.»", ["he subido"], "Experiencia: *nunca he subido*.", {
      placeholder: "el verbo",
      accepted: [mxExperience("subí", "nunca he subido")],
    }),
    write("U34.L03.a07", "G53", "*Completa*: «Ayer ___ (ver, nosotros) una película muy buena.»", ["vimos"], "*Ayer*: pretérito, *vimos*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "hemos visto", ...withDate("*Ayer* dice cuándo: *vimos*.") }],
    }),
    write("U34.L03.a08", CARD.ultimamente, "*Completa*: «Últimamente ___ (dormir, yo) muy mal.»", ["he dormido"], "Un periodo abierto: *he dormido*.", { placeholder: "el verbo" }),
    write("U34.L03.a09", "G53", "*Completa*: «En 2019 ___ (ir, ellos) a Chiapas.»", ["fueron"], "Con fecha: *fueron*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "han ido", ...withDate("*En 2019* dice cuándo: *fueron*.") }],
    }),
    write("U34.L03.a10", "G53", "*Completa*: «Este año ___ (trabajar, yo) muchísimo.»", ["he trabajado"], "Un periodo que sigue: *he trabajado*.", {
      placeholder: "el verbo",
      accepted: [{ answer: "trabajé", feedback: "Correct, and common in Mexico. For a year that isn't over, you'll also hear *he trabajado*.", tag: "preterito-periodo" }],
    }),
    write("U34.L03.a11", "G53", "*Completa*, como en México: «¿Ya ___ (comer, tú)?»", ["comiste"], "Para hoy, en México: *¿Ya comiste?*", {
      placeholder: "el verbo",
      accepted: [spainToday("has comido", "¿Ya comiste?")],
    }),
    own(
      "U34.L03.a12",
      "G53",
      "*Escribe* cinco cosas sobre tu vida: tres experiencias (*he…, nunca he…*) y dos con fecha (*en 2020…, hace dos años…*).",
      FIVE,
      `^${times(3, PERF)}${times(2, DATE)}${NO_PERF_DATE}${NO_PART_SLIPS}${notCopy(FIVE)}${PARA}$`,
      "What counts: three present perfect forms for experiences, and two times with the preterite (never *he ido en 2020*).",
      { long: true },
    ),
    own(
      "U34.L03.a13",
      "G53",
      "Tu perfil para una app de intercambio de casas: lugares donde has estado o vivido y cosas que nunca has hecho (40–60 palabras).",
      PROFILE,
      `^${words(30)}(?=.*${at(`${HABER} (estado|ido|vivido|viajado|visitado|conocido)`)})(?=.*${at(`nunca ${PERF}`)})${NO_PERF_DATE}${NO_PART_SLIPS}${notCopy(PROFILE)}${PARA}$`,
      "What counts: where you've been (*he estado, he vivido*) and something you've never done (*nunca he…*).",
      { long: true },
    ),
    wrapup(
      "U34.L03.a14",
      ["Experience or an open period: *he ido, nunca he probado, este año he trabajado*.", "With a time, the preterite: *fui en 2019*; and for today, in Mexico, *¿ya comiste?*"],
      ["Next: the same day told from Mexico City and from Madrid."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U34.L04

const CALL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · Videollamada · Lucía (Ciudad de México)", es: "¡Hola, prima! ¿Qué tal tu día?" },
    { who: "Marta (Madrid)", es: "Pues yo hoy me he levantado tardísimo y no he hecho nada. Bueno, he ido al súper y he comido con mi madre. ¿Y tú?" },
    { who: "Lucía", es: "Yo hoy me levanté temprano y fui al gimnasio. Luego trabajé toda la mañana y en la tarde comí con mi jefa. Ahorita acabo de llegar a la casa." },
    { who: "Marta", es: "¡Qué día! Oye, ¿y habéis decidido ya lo del viaje, tú y Toño?" },
    { who: "Lucía", es: "Todavía no. Toño nunca ha ido a España y quiere ir en marzo, pero yo no tengo vacaciones hasta junio." },
  ],
};
const MY_DAY = "Hoy me levanté a las siete, desayuné con mi hermana y fui a trabajar. En la tarde estudié español.";

const L04: Lesson = {
  id: "U34.L04",
  slug: "u34-l04",
  title: "México y España",
  profile: "CO",
  minutes: "8–10",
  objective: "Notice that the same day is told with the preterite in Mexico and the present perfect in Spain, and understand both.",
  version: "1",
  after: ["U34.L03"],
  activities: [
    {
      id: "U34.L04.a01",
      kind: "explain",
      step: 1,
      title: "La misma tarde, dos costumbres",
      concepts: ["G53"],
      blocks: [
        { kind: "text", text: "Las dos formas son correctas. Cambia la costumbre: en México, *Hoy comí con mi jefa*; en España, *Hoy he comido con mi jefa*. **Tú usa la mexicana; entiende las dos.**" },
        { kind: "text", text: "En España también se usa *vosotros* (*habéis, tenéis*): en México se dice *ustedes* (*han, tienen*). Aquí solo lo reconoces." },
        { kind: "note", text: "**In English:** Lucía (Mexico City) and her cousin Marta (Madrid) tell their day. Both are correct; use the Mexican way and understand both. *Vosotros* forms are for recognition only. Transcript until reviewed audio is ready." },
      ],
    },
    pick("U34.L04.a02", "G53", "*Lee* la videollamada. ¿Quién dijo «me he levantado tardísimo»?", ["Marta, en Madrid", "Lucía, en la Ciudad de México"], 0, "Marta: en España, el perfecto para hoy.", { scene: CALL }),
    pick("U34.L04.a03", "G53", "«Hoy he comido con mi jefa.» Suena…", ["más de España", "más mexicana"], 0, "*He comido* para hoy: más de España. En México: *hoy comí*."),
    pick("U34.L04.a04", "G53", "«¿Ya comiste?» Suena…", ["más mexicana", "más de España"], 0, "*¿Ya comiste?*: lo normal en México."),
    read("U34.L04.a05", "G53", "*Contesta*: ¿qué hizo Marta hoy?", CALL, ["(super|supermarket|store|shop|tienda|madre|mother|mom|mum|mama|comi|lunch|ate|nada|nothing)"], "Se levantó tarde, fue al súper y comió con su madre.", "*He ido al súper y he comido con mi madre.*"),
    read("U34.L04.a06", "G35", "*Contesta*: ¿qué hizo Lucía en la mañana?", CALL, ["(gym|gimnasio|trabaj|work|temprano|early)"], "Fue al gimnasio y trabajó.", "*Me levanté temprano y fui al gimnasio. Luego trabajé toda la mañana.*"),
    read("U34.L04.a07", "G53", "*Contesta*: ¿por qué todavía no deciden el viaje?", CALL, ["(junio|june|vacacion|vacation|holiday|marzo|march)"], "Toño quiere ir en marzo, pero Lucía no tiene vacaciones hasta junio.", "*Quiere ir en marzo, pero yo no tengo vacaciones hasta junio.*"),
    pick(
      "U34.L04.a08",
      "G53",
      "«¿Habéis decidido ya…?»",
      ["Es *vosotros*, de España: en México, *¿ya decidieron?*", "Es un error de Marta."],
      0,
      "No es un error: es *vosotros*. En México: *¿ya decidieron?* o *¿ya han decidido?*",
    ),
    write("U34.L04.a09", "G53", "*Reescribe* como lo diría Lucía: «Hoy me he levantado tardísimo y no he hecho nada.»", ["Hoy me levanté tardísimo y no hice nada"], "En México, para hoy: *me levanté, no hice*.", {
      long: true,
      placeholder: "como en México",
      wrong: [{ answer: "Hoy me he levantado tardísimo y no he hecho nada", feedback: "Así lo dice Marta. Como Lucía: *me levanté… no hice nada*.", tag: "perfecto-hoy" }],
    }),
    write("U34.L04.a10", "G53", "*Reescribe* como lo diría Lucía: «He ido al súper y he comido con mi madre.»", ["Fui al súper y comí con mi mamá", "Fui al súper y comí con mi madre"], "*Fui, comí* (y en México, más a menudo, *mi mamá*).", {
      long: true,
      placeholder: "como en México",
      wrong: [{ answer: "He ido al súper y he comido con mi madre", feedback: "Así lo dice Marta. Como Lucía: *fui… comí*.", tag: "perfecto-hoy" }],
    }),
    own(
      "U34.L04.a11",
      "G35",
      "*Escríbele* a Lucía qué hiciste hoy (dos o tres oraciones, como en México).",
      MY_DAY,
      `^${times(2, PRET)}${notCopy(MY_DAY)}${PARA}$`,
      "What counts: two verbs in the preterite. (*He comido* for today is correct, but in Mexico *comí* sounds more natural.)",
      { long: true },
    ),
    wrapup(
      "U34.L04.a12",
      ["Mexico: *hoy comí*; Spain: *hoy he comido*. Both are correct; use the Mexican one.", "*Vosotros habéis* is Spain's *ustedes han*: recognise it."],
      ["Next: the game «Yo nunca he…» with Hana and Toño."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U34.L05

const TABLE = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who: `En la sobremesa · ${who}`, es }] });
const NEVER = "Yo nunca he nadado en el mar.";
const CHAPS = "No, nunca los he probado. ¿Saben bien?";
const ASK = "¿Alguna vez has bailado salsa?";
const PYRAMID = "¡Yo sí! Subí a la del Sol hace tres años. Hacía muchísimo calor y había mucha gente.";
const DOUBT = "¿A poco? ¡No te creo!";
const WISH = "Nunca he visto la nieve. Me gustaría ir a Canadá en invierno con mi familia, porque mis hijos nunca han visto la nieve tampoco. Quiero aprender a esquiar y hacer un muñeco de nieve. Creo que voy a ir el próximo año, si tengo vacaciones.";

const L05: Lesson = {
  id: "U34.L05",
  slug: "u34-l05",
  title: "Nunca he…",
  profile: "ES",
  minutes: "10–12",
  objective: "Talk about life experiences in a game: say what you've never done, ask, tell the story in the past, and doubt an exaggeration.",
  version: "1",
  after: ["U34.L04"],
  activities: [
    {
      id: "U34.L05.a01",
      kind: "explain",
      step: 5,
      title: "«Yo nunca he…»",
      concepts: ["G53", "G51"],
      blocks: [
        { kind: "text", text: "Las reglas: una persona dice algo que nunca ha hecho. Quien sí lo ha hecho lo cuenta, en pretérito e imperfecto: *Yo sí. Fui a…, y hacía…*. Para seguir: *¿En serio? ¿Cuándo fue? ¿Y qué tal?* Para dudar: *¿A poco?* [coloquial, México]." },
        { kind: "text", text: "—*Yo nunca he subido a una pirámide.* —*¡Yo sí! Subí a la del Sol en Teotihuacán. Hacía muchísimo calor…*" },
        { kind: "note", text: "**In English:** the experience goes in the present perfect (*nunca he…, ¿has…?*); the story of when you did it goes in the preterite and the imperfect, like in Unit 32. *¿A poco?* = really? (doubt, colloquial)." },
      ],
    },
    write("U34.L05.a02", "G51", "*Completa*: «—Yo nunca he subido a una pirámide. —¡Yo sí! ___ (subir, yo) a la del Sol en Teotihuacán.»", ["Subí"], "Cuentas cuándo lo hiciste: *subí*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [{ answer: "He subido", feedback: "Para contar lo que pasó, pretérito: *subí*.", tag: "perfecto-relato" }],
    }),
    turn(
      "U34.L05.a03",
      CARD.nunca,
      "Te toca. *Di* algo que nunca has hecho.",
      NEVER,
      `^(?=.*${at(`nunca ${PERF}`)})${NO_PART_SLIPS}${notCopy(NEVER)}${PARA}$`,
      "What counts: *nunca he* + participle.",
      { long: true, scene: TABLE("Hana", "¡Juguemos «Yo nunca he…»! Empiezas tú.") },
    ),
    turn(
      "U34.L05.a04",
      CARD.chapulines,
      "*Contesta* a Toño.",
      CHAPS,
      `^(?=.*(${at(PRET)}|${at("nunca")}|${at(PERF)}))${NO_PERF_DATE}${NO_PART_SLIPS}${notCopy(CHAPS)}${PARA}$`,
      "What counts: *nunca los he probado*, or when you tried them, in the preterite.",
      { long: true, scene: TABLE("Toño", "Yo nunca he comido chapulines. ¿Y tú? ¿Alguna vez los has probado?") },
    ),
    turn(
      "U34.L05.a05",
      "G53",
      "*Pregúntale* a Hana sobre una experiencia.",
      ASK,
      `^(?=.*\\?)(?=.*${at(`(has|ha|han) ${PART}`)})${NO_PART_SLIPS}${notCopy(ASK)}${PARA}$`,
      "What counts: a question with *¿Alguna vez has…?* or *¿Has…?*",
      { long: true, scene: TABLE("Hana", "Ahora pregúntame tú algo.") },
    ),
    turn(
      "U34.L05.a06",
      "G51",
      "*Cuéntale* (aunque lo inventes) cuándo fue y cómo era.",
      PYRAMID,
      `^${words(8)}(?=.*${at(PRET)})(?=.*${at(IMPF)})${NO_PERF_DATE}${notCopy(PYRAMID)}${PARA}$`,
      "What counts: what happened in the preterite and what it was like in the imperfect.",
      { long: true, scene: TABLE("Hana", "Sí, una vez nadé con tiburones ballena en Holbox. ¿Y tú? Yo nunca he subido a una pirámide.") },
    ),
    turn(
      "U34.L05.a07",
      CARD.aPoco,
      "Toño exagera. *Duda* de lo que dice.",
      DOUBT,
      `^(?=.*${at("(a poco|en serio|no te creo|no creo|de veras|neta|s[ií] c[oó]mo no|no inventes|no manches|qu[eé] exagerado|exagerado|todas)")})${notCopy(DOUBT)}${PARA}$`,
      "What counts: a reaction of doubt (*¿A poco?, ¿En serio?, No te creo*).",
      { long: true, scene: TABLE("Toño", "Pues yo he subido a todas las pirámides de México. ¡A todas!") },
    ),
    journal(
      "U34.L05.a08",
      "G53",
      "*Opcional, para tu Diario*: «Algo que nunca he hecho y quiero hacer» (60–100 palabras).",
      WISH,
      `^${words(50)}(?=.*${at(`nunca ${PERF}`)})(?=.*${at("(quiero|me gustar[ií]a|voy a|me encantar[ií]a|espero)")})${NO_PERF_DATE}${NO_PART_SLIPS}${notCopy(WISH)}${PARA}$`,
      "What counts: what you've never done (*nunca he…*) and what you want (*quiero, me gustaría, voy a*).",
    ),
    wrapup(
      "U34.L05.a09",
      ["The experience in the present perfect; the story of it in the preterite and the imperfect.", "You asked, answered and doubted an exaggeration (*¿A poco?*).", "Play it out loud with someone too: speaking is practice for now."],
      ["Next: the Unit 34 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U34.L06 — check

const VOLUNTEER: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Perfil · Voluntarios de «Manos que Ayudan»",
      es: "Me llamo Renata y tengo 34 años. He trabajado como enfermera en tres hospitales y he vivido en Monterrey, Mérida y Tijuana. En 2021 empecé como voluntaria en «Manos que Ayudan» y desde entonces he dado clases de primeros auxilios en muchas comunidades. Nunca he salido de México, pero el año pasado aprendí lengua de señas y este año he ayudado a dos escuelas para niños sordos. Lo más difícil que he hecho fue trabajar después de un huracán en la costa: no había luz ni agua y dormíamos en una escuela.",
    },
  ],
};
const OWN_PROFILE =
  "Me llamo Sam y tengo 29 años. He vivido en Canadá y en México, y he trabajado en dos escuelas. En 2020 llegué a Querétaro y empecé a estudiar español. He viajado por muchos estados, pero nunca he estado en Chiapas. El año pasado corrí mi primer maratón.";

const L06: Lesson = {
  id: "U34.L06",
  slug: "u34-l06",
  title: "Comprobación de la Unidad 34",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can form the present perfect, choose it or the preterite as in Mexico, and talk about your experiences.",
  version: "1",
  after: ["U34.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U34.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: formas del perfecto, perfecto o pretérito, el perfil de una voluntaria, tu propio perfil y un dictado. Contesta las preguntas en español o en inglés." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U34.L06.a02", "G53", "*Ver*, con *nosotros*, en pretérito perfecto:", ["hemos visto"], "*Ver → visto.*", { placeholder: "haber + participio", wrong: [{ answer: "hemos vido", ...regularised("*Ver → visto*.") }] }),
    write("U34.L06.a03", "G53", "*Poner*, con *ella*:", ["ha puesto"], "*Poner → puesto.*", { placeholder: "haber + participio", wrong: [{ answer: "ha ponido", ...regularised("*Poner → puesto*.") }] }),
    write("U34.L06.a04", "G53", "*Escribir*, con *yo*:", ["he escrito"], "*Escribir → escrito.*", { placeholder: "haber + participio", wrong: [{ answer: "he escribido", ...regularised("*Escribir → escrito*.") }] }),
    write("U34.L06.a05", "G53", "*Viajar*, con *ustedes*:", ["han viajado"], "*Han viajado.*", { placeholder: "haber + participio", wrong: [{ answer: "tienen viajado", ...tenerHaber("*Haber*: *han viajado*.") }] }),
    write("U34.L06.a06", "G53", "*Decir*, con *tú*:", ["has dicho"], "*Decir → dicho.*", { placeholder: "haber + participio", wrong: [{ answer: "has decido", ...regularised("*Decir → dicho*.") }] }),
    write("U34.L06.a07", "G53", "*Completa*: «¿El libro? Ya ___ (leer, yo).»", ["lo he leído", "lo leí"], "*Lo he leído* (o *lo leí*).", {
      placeholder: "con lo",
      wrong: [{ answer: "he lo leído", ...middle("Nada entre *haber* y el participio: *lo he leído*.") }],
    }),
    write("U34.L06.a08", "G53", "*Completa*: «¿Alguna vez ___ (estar, tú) en Mérida?»", ["has estado"], "Experiencia: *¿has estado?*", { placeholder: "el verbo", accepted: [mxExperience("estuviste", "has estado")] }),
    write("U34.L06.a09", "G53", "*Completa*: «Sí, ___ (estar, yo) ahí en 2022.»", ["estuve"], "Con fecha: *estuve*.", { placeholder: "el verbo", wrong: [{ answer: "he estado", ...withDate("*En 2022* dice cuándo: *estuve*.") }] }),
    write("U34.L06.a10", "G53", "*Completa*: «La semana pasada ___ (ir, nosotros) al cine.»", ["fuimos"], "Con fecha: *fuimos*.", { placeholder: "el verbo", wrong: [{ answer: "hemos ido", ...withDate("*La semana pasada* dice cuándo: *fuimos*.") }] }),
    read("U34.L06.a11", "G53", "*Lee el perfil y contesta*: ¿en qué ciudades ha vivido Renata?", VOLUNTEER, ["(monterrey|merida|tijuana)"], "En Monterrey, Mérida y Tijuana.", "*He vivido en Monterrey, Mérida y Tijuana.*"),
    read("U34.L06.a12", "G53", "*Contesta*: ¿qué aprendió el año pasado, y para qué lo ha usado este año?", VOLUNTEER, ["(sena|sign)", "(escuela|school|sord|deaf|nin|child|kid)"], "Lengua de señas; ha ayudado a dos escuelas para niños sordos.", "*El año pasado aprendí lengua de señas y este año he ayudado a dos escuelas para niños sordos.*"),
    read("U34.L06.a13", "G53", "*Contesta*: ¿qué ha sido lo más difícil, y por qué?", VOLUNTEER, ["(huracan|hurricane|storm|tormenta)"], "Trabajar después de un huracán: no había luz ni agua.", "*Lo más difícil… fue trabajar después de un huracán: no había luz ni agua.*"),
    own(
      "U34.L06.a14",
      "G53",
      "*Escribe* tu perfil (80–100 palabras) para la misma página: experiencias (*he…, nunca he…*) y fechas (*en 2020…, el año pasado…*).",
      OWN_PROFILE,
      `^${words(45)}${times(3, PERF)}(?=.*${at(DATE)})(?=.*${at(PRET)})${NO_PERF_DATE}${NO_PART_SLIPS}${notCopy(OWN_PROFILE)}${PARA}$`,
      "What counts: three present perfect forms for experiences, and a date with the preterite. (Rubric pending.)",
      { long: true },
    ),
    dictation("U34.L06.a15", "G53", "I've never seen the sea. Have you ever tried mole? We've come back home.", ["Nunca he visto el mar. ¿Alguna vez has probado el mole? Hemos vuelto a casa."], "*Nunca he visto el mar. ¿Alguna vez has probado el mole? Hemos vuelto a casa.*", { long: true }),
    wrapup(
      "U34.L06.a16",
      ["Unit 34 check done: the present perfect and its participles, Mexico's choice between *he ido* and *fui*, and your own experiences.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 35, *¡No me digas!*: telling anecdotes and reacting."],
    ),
  ],
};

export const UNIT_34: Unit = {
  id: "U34",
  slug: "u34",
  number: 34,
  level: "b1",
  course: "B1.1",
  title: "Lo que he vivido",
  english: "What I've done",
  purpose:
    "The present perfect for life experiences (¿Alguna vez has…?) and periods still open, its irregular participles, and when not to use it in Mexico: anything with a time, and usually today, takes the preterite. Then Spain's way for recognition and a game of «Yo nunca he…».",
  note: "Mexican usage is the model: ¿Ya comiste? for today, fui en 2019 with a date. Spain's hoy he comido and vosotros are taught for recognition. The preterite for an experience (¿Alguna vez fuiste…?) is common in Mexico and accepted with a note. The NGO is made up. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
