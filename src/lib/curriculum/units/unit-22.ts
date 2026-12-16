// Unit 22 — Fui, hice, tuve (Course A2.2, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §3, Unidad 22 (U22.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The most frequent verbs are irregular in the preterite (G36): ser and ir
// share fui, fue; stems in -u- and -i- (tuve, hice) with endings that carry
// no accent mark; dije, traje (-eron); di, vi. Then an interleaved round,
// a wedding in Morelia, telling a special day to a curious friend, and the
// Journal «El mejor día del año».
//
// A2.2 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Texts avoid the spelling-change preterites of
// Unit 23 (llegué, pidió) except with a gloss.
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IRR_PRET, PARA, PRET, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_22_CONTENT_KEY = "sobremesa-lesson-content-u22";

const CARD = {
  comoTeFue: "frases-ayer-como-te-fue",
  meFueBien: "frases-ayer-me-fue-muy-bien",
  ayerFui: "frases-ayer-ayer-fui-al-doctor",
  queHiciste: "frases-ayer-que-hiciste-ayer",
  noDormi: "frases-ayer-anoche-no-dormi-bien",
  quePaso: "basico-preguntas-utiles-que-paso",
  boda: "basico-celebraciones-boda",
  bautizo: "basico-celebraciones-bautizo",
  regalo: "basico-celebraciones-regalo",
  leDiElRegalo: "frases-medio-el-preterito-le-di-el-regalo-a-mi-mama",
  vinieron: "frases-medio-el-preterito-vinieron-mis-primos-a-visitarnos",
  porQueNoViniste: "frases-medio-el-preterito-por-que-no-viniste-a-la-fiesta",
  queTeDijo: "frases-trabajo-de-tu-1-cuentame-que-paso",
} as const;

export const UNIT_22_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const regularised = (feedback: string) => ({ feedback, tag: "irregular-regularizado" });
const accentIrr = (feedback: string) => ({ feedback, tag: "tilde-irregular" });
const jieron = (feedback: string) => ({ feedback, tag: "jieron" });
const serIr = (feedback: string) => ({ feedback, tag: "ser-ir-pret" });
const diVi = (answer: string, form: string) => ({ answer, feedback: `Right, but *${form}* has one syllable: no accent mark.`, tag: "di-vi-tilde" });
const presentForPast = (feedback: string) => ({ feedback, tag: "presente-por-pasado" });

/** One preterite form (TS). */
const past = (id: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G36", `*${verb}* (${english}) in the past, with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });

const ACCENT = "Without the accent mark it's another word: *trabajo* = I work, *trabajó* = he worked.";
const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U22.L01

const INTERVIEW: Block = {
  kind: "sign",
  style: "street",
  lines: ["Entrevista de trabajo · martes, 10:00", "Oficina en el piso 12 · dos entrevistadoras · 40 minutos", "Resultado: «Le llamamos el viernes»"],
  caption: "Your interview yesterday",
};

const L01: Lesson = {
  id: "U22.L01",
  slug: "u22-l01",
  title: "Fui y fue: ser e ir",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the preterite of *ser* and *ir* (they're the same) and tell which one it is from the context.",
  version: "1",
  after: ["U21.L08"],
  activities: [
    {
      id: "U22.L01.a01",
      kind: "explain",
      step: 1,
      title: "One form, two verbs",
      concepts: ["G36", CARD.comoTeFue, CARD.meFueBien, CARD.ayerFui],
      blocks: [
        { kind: "text", text: "*Ser* and *ir* share the same preterite: *fui, fuiste, fue, fuimos, fueron*. No accent marks. The context tells you which one it is." },
        {
          kind: "examples",
          items: [
            { es: "El sábado fuimos a Teotihuacán.", en: "with *a* + a place: *ir* (we went)" },
            { es: "Fue un día muy bonito. · La fiesta fue increíble.", en: "describing a finished event: *ser* (it was)" },
            { es: "¿Cómo te fue en el examen? — Me fue bien.", en: "How did it go? — It went well." },
            { es: "—¿Quién fue? —Fue mi hermano.", en: "Who was it?" },
          ],
        },
        { kind: "note", text: "✗ *fuí, fué*: no accent marks (in a dictation it counts). ✗ *Fui en el mercado*: going somewhere is *a*. In Mexico *estuvo* is also used to rate an event: *¡Estuvo padrísimo!*" },
      ],
    },
    pick("U22.L01.a02", "G36", "*Fui al mercado.* Which verb is it?", ["ir", "ser"], 0, "*A* + a place: *ir*: I went.", { wrong: { 1: serIr("*Al mercado*: a place you go to. *Ir*.") } }),
    pick("U22.L01.a03", "G36", "*La fiesta fue increíble.* Which verb is it?", ["ser", "ir"], 0, "Describing the party: *ser*: it was.", { wrong: { 1: serIr("Nobody went anywhere: it describes the party. *Ser*.") } }),
    pick("U22.L01.a04", "G36", "*—¿Quién rompió el vaso? —___ mi hermano.*", ["Fue", "Fui"], 0, "*Fue*: it was.", { wrong: { 1: { feedback: "*Fui* = I was / I went. It was your brother: *fue*.", tag: "persona-preterito" } } }),
    past("U22.L01.a05", "ir", "to go", "nosotros", "fuimos", "*Fuimos*.", { accepted: [{ answer: "fuímos", feedback: "Right, but no accent mark: *fuimos*.", tag: "tilde-irregular" }] }),
    past("U22.L01.a06", "ir", "to go", "yo", "fui", "*Fui*: no accent mark.", { accepted: [{ answer: "fuí", feedback: "Right, but *fui* has no accent mark.", tag: "tilde-irregular" }] }),
    write("U22.L01.a07", "G36", "*Escribe* in Spanish: «Last Saturday we went to Teotihuacán.»", ["El sábado pasado fuimos a Teotihuacán", "El sábado fuimos a Teotihuacán"], "*Fuimos a Teotihuacán.*", {
      wrong: [{ answer: "El sábado pasado fuimos en Teotihuacán", feedback: "Going somewhere: *a*: *fuimos a Teotihuacán*.", tag: "ir-a" }, { answer: "El sábado pasado vamos a Teotihuacán", ...presentForPast("It's over: *fuimos*.") }],
    }),
    write("U22.L01.a08", "G36", "*Escribe* in Spanish: «How did the exam go?» (*tú*)", ["¿Cómo te fue en el examen?"], "*¿Cómo te fue en el examen?*"),
    write("U22.L01.a09", "G36", "*Escribe* in Spanish: «It was a very nice day.»", ["Fue un día muy bonito", "Fue un día muy lindo"], "*Fue un día muy bonito.*", { accepted: [{ answer: "Fué un día muy bonito", feedback: "Right, but *fue* has no accent mark.", tag: "tilde-irregular" }] }),
    own(
      "U22.L01.a10",
      "G36",
      "Three moments of your recent life: where you went, and how it was.",
      "El mes pasado fui a Oaxaca con mi pareja: fue un viaje increíble. Ayer fui al dentista y no fue tan malo.",
      `^(?=.*${at("(fui|fuimos|fue|fueron) (a|al)")})${times(2, "(fui|fuiste|fue|fuimos|fueron)")}${notCopy("El mes pasado fui a Oaxaca con mi pareja: fue un viaje increíble. Ayer fui al dentista y no fue tan malo.")}${PARA}$`,
      "What counts: *fui a…* (ir) and *fue…* (ser).",
      { long: true, wrong: [{ answer: "El mes pasado fui en Oaxaca y fue bonito.", feedback: "Going somewhere: *fui a Oaxaca*.", tag: "ir-a" }] },
    ),
    turn(
      "U22.L01.a11",
      "G36",
      "A friend asks about your interview. *Contesta*: how did it go, and what was it like?",
      "¡Me fue muy bien! La entrevista fue corta y las entrevistadoras fueron muy amables. Me llaman el viernes.",
      `^(?=.*${at("(me fue|fue|fueron|estuvo)")})${PARA}$`,
      "What counts: *me fue bien / mal* or *fue…*",
      { long: true, scene: INTERVIEW, wrong: [{ answer: "Me va bien.", ...presentForPast("It's over: *me fue bien*.") }] },
    ),
    wrapup("U22.L01.a12", ["*Fui, fuiste, fue, fuimos, fueron*: both *ir* and *ser*, no accent marks.", "*¿Cómo te fue? — Me fue bien.*"], ["Next: *hice, tuve, estuve, pude*."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L02

const L02: Lesson = {
  id: "U22.L02",
  slug: "u22-l02",
  title: "Hice, tuve, estuve, pude, puse, supe, quise, vine",
  profile: "GR",
  minutes: "10–12",
  objective: "Use the preterites with an irregular stem in *-u-* and *-i-* and their own endings.",
  version: "1",
  after: ["U22.L01"],
  activities: [
    {
      id: "U22.L02.a01",
      kind: "explain",
      step: 1,
      title: "A new stem, endings without accent marks",
      concepts: ["G36", CARD.queHiciste, CARD.vinieron],
      blocks: [
        { kind: "text", text: "These verbs take a new stem and a special set of endings with **no accent marks**: *-e, -iste, -o, -imos, -ieron*." },
        {
          kind: "examples",
          items: [
            { es: "tener → tuv-: tuve, tuviste, tuvo, tuvimos, tuvieron", en: "the *-u-* group" },
            { es: "estar → estuv- · poder → pud- · poner → pus- · saber → sup-", en: "" },
            { es: "hacer → hic- (él hizo) · querer → quis- · venir → vin-", en: "the *-i-* group (*hizo* with *z*)" },
            { es: "Ayer tuve que trabajar. · No pude ir. · ¿Dónde pusiste las llaves?", en: "*tuve que* = I had to" },
          ],
        },
        { kind: "note", text: "Notice: *supe* = I found out; *quise* = I tried; *no quise* = I refused; *no pude* = I couldn't (and didn't). ✗ *tuvé, hizó* (no accent marks) · ✗ *tení, podí* · ✗ *hició*." },
      ],
    },
    pick("U22.L02.a02", "G36", "*Completa*: *Ayer ___ una reunión larga.* (*tener*, yo)", ["tuve", "tení", "tuvé"], 0, "*Tuve*.", { wrong: { 1: regularised("*Tener* has a new stem in the past: *tuv-*: *tuve*."), 2: accentIrr("These endings have no accent mark: *tuve*.") } }),
    pick("U22.L02.a03", "G36", "*Completa*: *Mi mamá ___ a verme.* (*venir*)", ["vino", "venió", "vinó"], 0, "*Vino*.", { wrong: { 1: regularised("*Venir* → *vin-*: *vino*."), 2: accentIrr("No accent mark: *vino*.") } }),
    bank("U22.L02.a15", "G36", "Sort by the stem vowel: *poder* → *pud-*. Which group?", ["-u-: pude, pudo", "-i-: pide, pido"], 0, "*poder*, *poner*, *saber*, *estar* and *tener* take *u* in the stem: *pude*."),
    past("U22.L02.a04", "estar", "to be", "tú", "estuviste", "*Estuviste*.", { wrong: [{ answer: "estaste", ...regularised("*Estar* → *estuv-*: *estuviste*.") }] }),
    past("U22.L02.a05", "poder", "to be able", "yo", "pude", "*Pude*.", { wrong: [{ answer: "podí", ...regularised("*Poder* → *pud-*: *pude*.") }, { answer: "pudé", ...accentIrr("No accent mark: *pude*.") }] }),
    past("U22.L02.a06", "poner", "to put", "tú", "pusiste", "*Pusiste*.", { wrong: [{ answer: "poniste", ...regularised("*Poner* → *pus-*: *pusiste*.") }] }),
    past("U22.L02.a07", "hacer", "to do, to make", "él", "hizo", "*Hizo*, with *z* (*hico* would sound like *k*).", {
      wrong: [{ answer: "hició", ...regularised("*Hacer* → *hic-*, and *él* is *hizo*.") }, { answer: "hizó", ...accentIrr("No accent mark: *hizo*.") }, { answer: "hico", feedback: "Before *o*, *c* sounds like *k*: write *hizo*.", tag: "ortografia-hizo" }],
    }),
    past("U22.L02.a08", "querer", "to want", "ellos", "quisieron", "*Quisieron*.", { wrong: [{ answer: "quereron", ...regularised("*Querer* → *quis-*: *quisieron*.") }] }),
    past("U22.L02.a09", "saber", "to know", "yo", "supe", "*Supe* (= I found out).", { wrong: [{ answer: "sabí", ...regularised("*Saber* → *sup-*: *supe*.") }] }),
    write("U22.L02.a10", "G36", "*Escribe* in Spanish: «I had to work.»", ["Tuve que trabajar"], "*Tuve que* + infinitive.", { wrong: [{ answer: "Tengo que trabajar", ...presentForPast("It's over: *tuve que trabajar*.") }] }),
    write("U22.L02.a11", "G36", "*Escribe* in Spanish: «Where did you put the keys?» (*tú*)", ["¿Dónde pusiste las llaves?"], "*¿Dónde pusiste las llaves?*", { wrong: [{ answer: "¿Dónde poniste las llaves?", ...regularised("*Poner* → *pus-*: *pusiste*.") }] }),
    own(
      "U22.L02.a12",
      "G36",
      "Last week: something you had to do, somewhere you were, and something you couldn't do.",
      "El lunes tuve que ir al banco. El miércoles estuve en casa de mi suegra todo el día y no pude ir al gimnasio.",
      `^(?=.*${at("tuv(e|imos) que")})${times(2, IRR_PRET)}${notCopy("El lunes tuve que ir al banco. El miércoles estuve en casa de mi suegra todo el día y no pude ir al gimnasio.")}${PARA}$`,
      "What counts: *tuve que…* and two more irregular forms (*estuve, no pude…*).",
      { long: true },
    ),
    own(
      "U22.L02.a13",
      "G36",
      "*Escribe* a message to a friend: you couldn't go to their party. Say sorry and why.",
      "¡Perdón, Caro! No pude ir a tu fiesta porque tuve que trabajar hasta tarde. ¿Cómo estuvo?",
      `^(?=.*${at("no (pude|pudimos)")})(?=.*${at("(porque|es que)")})${notCopy("¡Perdón, Caro! No pude ir a tu fiesta porque tuve que trabajar hasta tarde. ¿Cómo estuvo?")}${PARA}$`,
      "What counts: *no pude…* and a reason.",
      { long: true },
    ),
    wrapup("U22.L02.a14", ["*-u-*: *tuve, estuve, pude, puse, supe*. *-i-*: *hice (hizo), quise, vine*.", "Endings *-e, -iste, -o, -imos, -ieron*: no accent marks."], ["Next: *dije, traje, di, vi*."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L03

const PARTY: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Traje: pan dulce · Toño trajo: refrescos", "Mi suegra dijo: «¡Qué bonita familia!»", "Vimos: fotos de la boda de mis suegros · Le di a Ana: un libro"],
  caption: "Your notes from the party",
};

const L03: Lesson = {
  id: "U22.L03",
  slug: "u22-l03",
  title: "Dije, traje; di, vi",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the preterite of *decir, traer* (stem in *-j-*), *dar* and *ver*.",
  version: "1",
  after: ["U22.L02"],
  activities: [
    {
      id: "U22.L03.a01",
      kind: "explain",
      step: 1,
      title: "J stems, and the smallest forms",
      concepts: ["G36", CARD.leDiElRegalo, CARD.regalo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "decir → dij-: dije, dijiste, dijo, dijimos, dijeron", en: "after *j*: *-eron*, not *-ieron*" },
            { es: "traer → traj-: traje, trajiste, trajo, trajimos, trajeron", en: "" },
            { es: "dar: di, diste, dio, dimos, dieron", en: "*-er* endings" },
            { es: "ver: vi, viste, vio, vimos, vieron", en: "" },
          ],
        },
        { kind: "text", text: "*¿Qué te dijo el doctor?* · *Traje pan dulce.* · *Le di un regalo a mi mamá* (*le*: a chunk for now; Unit 27). · *¿Viste el partido?*" },
        { kind: "note", text: "*Di, dio, vi, vio* have one syllable: no accent mark. ✗ *dijieron, trajieron*. *Manejar* is regular: *manejé*." },
      ],
    },
    pick("U22.L03.a02", "G36", "*Completa*: *Mis papás ___ pan dulce.*", ["trajeron", "trajieron", "traeron"], 0, "*Trajeron*.", { wrong: { 1: jieron("After *j*, *-eron*: *trajeron*."), 2: regularised("*Traer* → *traj-*: *trajeron*.") } }),
    pick("U22.L03.a03", "G36", "*Completa*: *¿Qué te ___ el doctor?*", ["dijo", "dició", "dijó"], 0, "*Dijo*.", { wrong: { 1: regularised("*Decir* → *dij-*: *dijo*."), 2: accentIrr("No accent mark: *dijo*.") } }),
    bank("U22.L03.a14", "G36", "*Ayer mi hermana me ___ un regalo.* (*dar*)", ["dio", "dió", "dao"], 0, "*dar* in the past: *di, diste, dio*. One syllable, so no accent mark.", { wrong: { 1: { feedback: "*dio* has one syllable: no accent mark.", tag: "tilde-monosilabo" } } }),
    past("U22.L03.a04", "decir", "to say", "ellos", "dijeron", "*Dijeron*.", { wrong: [{ answer: "dijieron", ...jieron("After *j*, *-eron*: *dijeron*.") }] }),
    past("U22.L03.a05", "traer", "to bring", "yo", "traje", "*Traje*.", { wrong: [{ answer: "traí", ...regularised("*Traer* → *traj-*: *traje*.") }] }),
    past("U22.L03.a06", "dar", "to give", "yo", "di", "*Di*: no accent mark.", { accepted: [diVi("dí", "di")] }),
    past("U22.L03.a07", "dar", "to give", "ella", "dio", "*Dio*: no accent mark.", { accepted: [diVi("dió", "dio")]}),
    past("U22.L03.a08", "ver", "to see", "nosotros", "vimos", "*Vimos*.", { accepted: [{ answer: "vímos", feedback: "Right, but no accent mark: *vimos*.", tag: "di-vi-tilde" }] }),
    write("U22.L03.a09", "G36", "*Escribe* in Spanish: «Did you see the game?» (*tú*)", ["¿Viste el partido?"], "*¿Viste el partido?*", { accepted: [{ answer: "¿Viste el juego?", feedback: "Understood. For football in Mexico: *el partido*.", tag: "variante-regional" }] }),
    write("U22.L03.a10", "G36", "*Escribe* in Spanish: «I gave my mom a present.» (start with *Le di…*)", ["Le di un regalo a mi mamá"], "*Le di un regalo a mi mamá.*", { accepted: [diVi("Le dí un regalo a mi mamá", "di")] }),
    own(
      "U22.L03.a11",
      "G36",
      "*Lee* your notes from the party and *escribe* three sentences: what people brought, said and saw.",
      "Yo traje pan dulce y Toño trajo refrescos. Mi suegra dijo que somos una familia bonita. Vimos fotos de la boda de mis suegros.",
      `^${times(3, IRR_PRET)}(?!.*${at("(dijieron|trajieron)")})${notCopy("Yo traje pan dulce y Toño trajo refrescos. Mi suegra dijo que somos una familia bonita. Vimos fotos de la boda de mis suegros.")}${PARA}$`,
      "What counts: three forms like *traje, trajo, dijo, vimos, di*.",
      { long: true, scene: PARTY, wrong: [{ answer: "Mis suegros trajieron refrescos y dijieron hola.", ...jieron("After *j*, *-eron*: *trajeron, dijeron*.") }] },
    ),
    own(
      "U22.L03.a12",
      "G36",
      "You got an important phone call. *Cuéntale* a friend what they told you and what you said.",
      "¡Me llamaron de la escuela! Me dijeron que mi hijo ganó el concurso de dibujo. Yo les dije: «¡Qué maravilla!»",
      `^(?=.*${at("(me|le|les|nos) (dijo|dijeron)|(le|les) dije")})${notCopy("¡Me llamaron de la escuela! Me dijeron que mi hijo ganó el concurso de dibujo. Yo les dije: «¡Qué maravilla!»")}${PARA}$`,
      "What counts: *me dijo / me dijeron* or *le dije*.",
      { long: true },
    ),
    wrapup("U22.L03.a13", ["*Dije, dijeron; traje, trajeron*: after *j*, *-eron*.", "*Di, dio, vi, vio*: no accent marks."], ["Next: regular and irregular, mixed."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L04 — interleaved

const L04: Lesson = {
  id: "U22.L04",
  slug: "u22-l04",
  title: "Mezcla: regulares e irregulares",
  profile: "RI",
  minutes: "9–11",
  objective: "Use regular and irregular preterites mixed together, with the right forms.",
  version: "1",
  after: ["U22.L03"],
  activities: [
    {
      id: "U22.L04.a01",
      kind: "explain",
      step: 1,
      title: "One screen to remember",
      concepts: ["G35", "G36"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hablé, habló · comí, comió", en: "regular: accent mark on *-é, -ó, -í, -ió*" },
            { es: "tuve, tuvo · hice, hizo · dije, dijeron", en: "irregular stems: no accent marks" },
            { es: "fui, fue", en: "*ser* and *ir*: the same" },
            { es: "di, dio · vi, vio", en: "one syllable: no accent mark" },
          ],
        },
        { kind: "note", text: "Mixed forms, one after another, with feedback straight away. In the dictations the accent mark counts." },
      ],
    },
    past("U22.L04.a02", "cerrar", "to close", "yo", "cerré", "*Cerré*: regular in the past."),
    past("U22.L04.a03", "comer", "to eat", "él", "comió", "*Comió*.", { wrong: [{ answer: "comó", feedback: "*-er*: *comió*.", tag: "preterito-ar-en-er" }] }),
    past("U22.L04.a04", "ir", "to go", "nosotros", "fuimos", "*Fuimos*.", { wrong: [{ answer: "íbamos", feedback: "That's another past (Unit 24). Finished: *fuimos*.", tag: "imperfecto-por-preterito" }] }),
    past("U22.L04.a05", "tener", "to have", "yo", "tuve", "*Tuve*.", { wrong: [{ answer: "tuvé", ...accentIrr("No accent mark: *tuve*.") }, { answer: "tení", ...regularised("*Tuve*.") }] }),
    past("U22.L04.a06", "decir", "to say", "ellos", "dijeron", "*Dijeron*.", { wrong: [{ answer: "dijieron", ...jieron("*Dijeron*.") }] }),
    past("U22.L04.a07", "ver", "to see", "tú", "viste", "*Viste*.", { wrong: [{ answer: "veíste", ...regularised("*Ver*: *viste*.") }] }),
    past("U22.L04.a08", "hacer", "to do", "ella", "hizo", "*Hizo*.", { wrong: [{ answer: "hizó", ...accentIrr("No accent mark: *hizo*.") }, { answer: "hació", ...regularised("*Hizo*.") }] }),
    past("U22.L04.a09", "estar", "to be", "ustedes", "estuvieron", "*Estuvieron*.", { wrong: [{ answer: "estaron", ...regularised("*Estar* → *estuv-*: *estuvieron*.") }] }),
    write("U22.L04.a10", "G36", "*Reescribe* with *nosotros*: *Fui al mercado, compré fruta e hice la comida.*", ["Fuimos al mercado, compramos fruta e hicimos la comida", "Fuimos al mercado, compramos fruta y hicimos la comida"], "*Fuimos, compramos, hicimos.*", {
      long: true,
      wrong: [{ answer: "Fuimos al mercado, compramos fruta e hacimos la comida", ...regularised("*Hacer* → *hic-*: *hicimos*.") }],
    }),
    strictAccents(dictation("U22.L04.a11", "G36", "He worked and then he had to go out.", ["Trabajó y luego tuvo que salir", "Trabajó y después tuvo que salir"], "*Trabajó* (regular, accent mark) and *tuvo* (irregular, none)."), ACCENT),
    strictAccents(dictation("U22.L04.a12", "G36", "I spoke with her and told her everything.", ["Hablé con ella y le dije todo"], "*Hablé, dije*."), "Without the accent mark, *hable* is another form: *hablé* = I spoke."),
    strictAccents(dictation("U22.L04.a13", "G36", "She came and brought tamales.", ["Vino y trajo tamales", "Ella vino y trajo tamales"], "*Vino, trajo*: no accent marks.", { wrong: [{ answer: "Vinó y trajó tamales", ...accentIrr("Irregular stems: no accent marks: *vino, trajo*.") }] }), ACCENT),
    own(
      "U22.L04.a14",
      "G36",
      "The last holiday: *escribe* five things you did, at least three irregular.",
      "El 16 de septiembre fuimos al Zócalo. Vimos el desfile y comimos pozole. En la noche vinieron mis primos y trajeron tequila. Hicimos una fiesta y bailamos mucho.",
      `^${times(5, PRET)}${times(3, IRR_PRET)}${notCopy("El 16 de septiembre fuimos al Zócalo. Vimos el desfile y comimos pozole. En la noche vinieron mis primos y trajeron tequila. Hicimos una fiesta y bailamos mucho.")}${PARA}$`,
      "What counts: five past forms, three of them irregular.",
      { long: true },
    ),
    wrapup("U22.L04.a15", ["Regular forms carry an accent mark at the end; irregular stems don't.", "Mixed practice, like this, makes the forms stick."], ["Next: a wedding in Morelia."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L05

const WEDDING: Block = {
  kind: "dialogue",
  lines: [
    { who: "Javi, primo de Sofía", es: "El sábado fue la boda de mi prima Sofía y Daniel en Morelia. Llegamos tarde porque hubo mucho tráfico en la carretera (*hubo* = there was)." },
    { who: "Javi", es: "La ceremonia fue en un jardín precioso. Sofía estuvo muy nerviosa, pero Daniel no: ¡dijo «sí» antes de la pregunta!" },
    { who: "Javi", es: "Después hubo una comida enorme. Mi tío Ramón dio un discurso muy largo; todos aplaudimos cuando terminó." },
    { who: "Javi", es: "Los novios bailaron el vals y luego hicimos la víbora de la mar: todos corrimos en fila y casi tiramos a los novios." },
    { who: "Javi", es: "A medianoche vinieron los mariachis y tocaron dos horas. La fiesta terminó a las cuatro de la mañana." },
    { who: "Javi", es: "Volví a casa cansadísimo, pero feliz. Toda mi familia estuvo junta otra vez. Fue el mejor día del año." },
  ],
};

const L05: Lesson = {
  id: "U22.L05",
  slug: "u22-l05",
  title: "Un día especial: la boda de Daniel y Sofía",
  profile: "CO",
  minutes: "9–11",
  objective: "Understand the story of a special day: what happened, in what order, who did what, and how the narrator felt.",
  version: "1",
  after: ["U22.L04"],
  activities: [
    {
      id: "U22.L05.a01",
      kind: "explain",
      step: 1,
      title: "Guess first",
      concepts: [CARD.boda],
      blocks: [
        { kind: "text", text: "Before reading, guess three things that happen at a Mexican wedding. Then read and check." },
        {
          kind: "examples",
          items: [
            { es: "la ceremonia · el discurso · los mariachis", en: "the ceremony · the speech · a mariachi band" },
            { es: "tocar", en: "to play (music); also to touch" },
            { es: "la víbora de la mar", en: "a wedding game: guests run in a line under the couple's raised arms" },
            { es: "hubo", en: "there was (from *hay*)" },
          ],
        },
      ],
    },
    { ...build("U22.L05.a02", "G36", "*Lee* and put the wedding in order.", ["Llegaron tarde.", "La ceremonia fue en un jardín.", "El tío dio un discurso.", "Hicieron la víbora de la mar.", "Vinieron los mariachis."], "The story follows time."), scene: WEDDING },
    read("U22.L05.a03", "G36", "*Lee y contesta*: why did Javi's family arrive late?", WEDDING, ["(traffic|trafico)"], "There was a lot of traffic.", "*Hubo mucho tráfico.*"),
    read("U22.L05.a04", "G36", "*Lee y contesta*: who gave a speech, and what was it like?", WEDDING, ["(uncle|tio|ramon)", "(long|largo)"], "His uncle Ramón: a very long one.", "*Mi tío Ramón dio un discurso muy largo.*"),
    read("U22.L05.a05", "G36", "*Lee y contesta*: what happened at midnight?", WEDDING, ["(mariachi|music|band|play|tocar)"], "The mariachis came and played for two hours.", "*A medianoche vinieron los mariachis y tocaron dos horas.*"),
    read("U22.L05.a06", "G36", "*Lee y contesta*: what was funny about Daniel?", WEDDING, ["(yes|si|before|antes|early)"], "He said «yes» before the question.", "*¡Dijo «sí» antes de la pregunta!*"),
    read("U22.L05.a07", "G36", "*Lee y contesta*: why do you think it was «the best day of the year» for Javi?", WEDDING, ["(family|familia|together|junt)"], "Because his whole family was together again.", "*Toda mi familia estuvo junta otra vez.*"),
    read("U22.L05.a08", "G36", "*Lee*: what does *tocaron* mean here?", WEDDING, ["(play|played)"], "They played (music).", "*Tocar* + music = to play; elsewhere, to touch.", { activityType: "TM" }),
    own(
      "U22.L05.a09",
      "G36",
      "*Escribe* three questions you'd ask Javi to know more.",
      "¿Qué comieron? ¿Quién bailó más? ¿A qué hora llegaron los novios?",
      `^(?=(.*?¿){3})${notCopy("¿Qué comieron? ¿Quién bailó más? ¿A qué hora llegaron los novios?")}${PARA}$`,
      "What counts: three questions, in the past if you can.",
      { long: true, scene: WEDDING },
    ),
    wrapup("U22.L05.a10", ["You followed a story full of irregular preterites: *fue, hubo, dio, hicimos, vinieron*.", "*Tocar* + music = to play."], ["Next: telling your own special day."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L06

const MARIANA = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Mariana", es: line }] });

const L06: Lesson = {
  id: "U22.L06",
  slug: "u22-l06",
  title: "Cuéntame",
  profile: "ES",
  minutes: "12–15",
  objective: "Tell a special day and answer a curious friend's questions; write the Journal «El mejor día del año».",
  version: "1",
  after: ["U22.L05"],
  activities: [
    {
      id: "U22.L06.a01",
      kind: "explain",
      step: 1,
      title: "Telling a story",
      concepts: ["G35", "G36", CARD.porQueNoViniste],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Te cuento… · Fue en… · Primero… · Después… · Al final…", en: "I'll tell you… · It was in… · First… · Then… · In the end…" },
            { es: "¿En serio? · ¿Y luego? · ¿Quién fue? · ¿Qué hicieron?", en: "what a curious friend asks" },
            { es: "¡No manches!", en: "No way! (Mexico, very informal: recognise it, no need to say it)" },
          ],
        },
        { kind: "dialogue", lines: [{ who: "Beto", es: "Te cuento: el año pasado fui a la boda de mi prima en Morelia." }, { who: "Mariana", es: "¿En serio? ¿Y qué hicieron?" }, { who: "Beto", es: "Primero fuimos a la ceremonia, después hubo una comida enorme y al final bailamos hasta las cuatro." }] },
        { kind: "note", text: `Telling a story in the present (*llegamos y la novia está…*) happens in speech, but here the goal is the preterite. ${SPEAKING_NOTE}` },
      ],
    },
    build("U22.L06.a02", "G36", "*Ordena* Beto's story and Mariana's questions.", ["Te cuento: el año pasado fui a la boda de mi prima.", "¿En serio? ¿Y qué hicieron?", "Primero fuimos a la ceremonia.", "¿Y luego?", "Al final bailamos hasta las cuatro."], "Story, question, story, question, ending."),
    turn("U22.L06.a03", "G36", "*Cuéntame.* Mariana asks about a special day in your life. Start: what was it, when and where?", "Te cuento: el año pasado fue el cumpleaños cincuenta de mi mamá. Fue en un restaurante en Puebla.", `^${times(1, PRET)}(?=.*${at("(fue|fui|fuimos)")})${PARA}$`, "What counts: *fue…* (what, when, where).", {
      long: true,
      scene: MARIANA("¿Cuál fue un día especial para ti? ¡Cuéntame!"),
    }),
    turn("U22.L06.a04", "G36", "*Contesta* Mariana.", "Fueron mis hermanos, mis tíos y unos amigos de mi mamá. Vinieron como treinta personas.", `^${times(1, PRET)}${PARA}$`, "What counts: a past form (*fueron, vinieron, estuvo…*).", { long: true, scene: MARIANA("¡Qué bonito! ¿Y quién fue?") }),
    turn(
      "U22.L06.a05",
      "G36",
      "Tell her what you did: two or three things, one irregular.",
      "Primero comimos mole, después mi hermano dio un discurso y al final hicimos una fiesta sorpresa.",
      `^${times(2, PRET)}(?=.*${at(IRR_PRET)})${PARA}$`,
      "What counts: two past forms, one irregular.",
      { long: true, scene: MARIANA("¿Y qué hicieron?"), wrong: [{ answer: "Comemos mole y bailamos.", feedback: "It's over: *comimos*.", tag: "presente-por-pasado" }] },
    ),
    turn("U22.L06.a06", "G36", "She asks if something went wrong. *Contesta*.", "Sí: el pastel no llegó a tiempo y tuvimos que ir por otro. ¡Pero al final todo salió bien!", `^${times(1, PRET)}${PARA}$`, "What counts: what went wrong, in the past.", { long: true, scene: MARIANA("¿Y no pasó nada malo? En todas las fiestas pasa algo…") }),
    turn("U22.L06.a07", "G36", "How did it end? And how was it?", "Al final nos tomamos una foto todos juntos. Fue un día increíble.", `^(?=.*${at("(fue|estuvo)")})${PARA}$`, "What counts: *fue / estuvo…* to rate the day.", { long: true, scene: MARIANA("¡No manches! ¿Y al final?") }),
    journal(
      "U22.L06.a08",
      "G36",
      "*Journal: El mejor día del año* (about 60–90 words). What happened, who was there, and why it was the best day. Use at least five past forms, three irregular.",
      "El mejor día del año fue el 15 de marzo. Mis amigos vinieron a mi casa y me trajeron un pastel enorme. Primero comimos tacos en el jardín. Después hicimos una fogata y mi amigo Luis tocó la guitarra. Al final vimos las estrellas. Fue un día muy especial porque estuve con mi gente.",
      `^${words(40)}${times(5, PRET)}${times(3, IRR_PRET)}${notCopy("El mejor día del año fue el 15 de marzo. Mis amigos vinieron a mi casa y me trajeron un pastel enorme. Primero comimos tacos en el jardín. Después hicimos una fogata y mi amigo Luis tocó la guitarra. Al final vimos las estrellas. Fue un día muy especial porque estuve con mi gente.")}${PARA}$`,
      "What counts: about 60 words, five past forms, three irregular.",
    ),
    wrapup("U22.L06.a09", ["*Te cuento… Primero… Después… Al final… Fue un día…*", "You answered a curious friend's questions in the past."], ["Next: the Unit 22 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U22.L07

const BAPTISM: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mensaje de Lety", es: "¡Ayer fue el bautizo de mi sobrino Mateo! Yo fui la madrina. La misa fue a las doce y Mateo no lloró nada." },
    { who: "Lety", es: "Después fuimos a casa de mi hermana. Mi mamá hizo mole y mi cuñado trajo un pastel de tres leches." },
    { who: "Lety", es: "En la tarde vinieron los vecinos y mis tíos dijeron que Mateo es igualito a su papá. ¡Fue un día precioso!" },
  ],
};
const VOICE: Block = {
  kind: "dialogue",
  lines: [{ who: "Mensaje de voz de Rubén", es: "Hola, Lety, perdón. No pude llegar al bautizo: tuve que llevar a mi papá al hospital, pero ya está mejor. ¿Qué te parece si el domingo voy a conocer a Mateo y les llevo un regalo?" }],
};

const L07: Lesson = {
  id: "U22.L07",
  slug: "u22-l07",
  title: "Comprobación de la Unidad 22",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 22: the irregular preterite, mixed with the regular one, to tell what happened.",
  version: "1",
  after: ["U22.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U22.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "In the dictations, the accent mark counts." },
      ],
    },
    read("U22.L07.a02", "G36", "*Lee y contesta*: who is Lety to Mateo, and what was she at the baptism?", BAPTISM, ["(aunt|tia)", "(godmother|madrina)"], "His aunt, and his godmother.", "*Mi sobrino Mateo… Yo fui la madrina.*"),
    read("U22.L07.a03", "G36", "*Lee y contesta*: what did her mother and her brother-in-law bring or make?", BAPTISM, ["mole", "(cake|pastel|tres leches)"], "Her mother made mole; her brother-in-law brought a tres leches cake.", "*Mi mamá hizo mole y mi cuñado trajo un pastel.*"),
    read("U22.L07.a04", "G36", "*Lee y contesta*: what did the uncles say?", BAPTISM, ["(father|dad|papa)"], "That Mateo looks just like his dad.", "*Igualito a su papá.*"),
    read("U22.L07.a05", "G36", "*Lee el mensaje de voz y contesta*: why didn't Rubén come, and what does he suggest?", VOICE, ["(father|dad|papa|hospital)", "(sunday|domingo|visit|gift|regalo|meet)"], "He had to take his dad to hospital; he suggests visiting on Sunday with a present.", "*Tuve que llevar a mi papá al hospital… ¿el domingo voy?*"),
    write("U22.L07.a06", "G36", "*Completa*: *Ayer yo ___ que trabajar.* (*tener*)", ["tuve"], "*Tuve*.", { placeholder: "…", wrong: [{ answer: "tuvé", ...accentIrr("No accent mark: *tuve*.") }, { answer: "tení", ...regularised("*Tuve*.") }] }),
    write("U22.L07.a07", "G36", "*Completa*: *Mis primos ___ tamales.* (*traer*)", ["trajeron"], "*Trajeron*.", { placeholder: "…", wrong: [{ answer: "trajieron", ...jieron("After *j*: *trajeron*.") }] }),
    write("U22.L07.a08", "G36", "*Completa*: *El sábado nosotros ___ al cine.* (*ir*)", ["fuimos"], "*Fuimos*.", { placeholder: "…", wrong: [{ answer: "fuímos", ...accentIrr("No accent mark: *fuimos*.") }] }),
    write("U22.L07.a09", "G36", "*Completa*: *¿Qué ___ tú el domingo?* (*hacer*)", ["hiciste"], "*Hiciste*.", { placeholder: "…", wrong: [{ answer: "haciste", ...regularised("*Hacer* → *hic-*: *hiciste*.") }] }),
    write("U22.L07.a10", "G36", "*Completa*: *Mi hermana me ___ un libro.* (*dar*)", ["dio"], "*Dio*.", { placeholder: "…", accepted: [diVi("dió", "dio")] }),
    strictAccents(dictation("U22.L07.a11", "G36", "We arrived late and she cooked.", ["Llegamos tarde y ella cocinó", "Llegamos tarde y cocinó"], "*Cocinó*, with the accent mark."), ACCENT),
    strictAccents(dictation("U22.L07.a12", "G36", "Yesterday I couldn't go out.", ["Ayer no pude salir", "No pude salir ayer"], "*No pude salir.*", { wrong: [{ answer: "Ayer no pudé salir", ...accentIrr("No accent mark: *pude*.") }] }), ACCENT),
    own(
      "U22.L07.a13",
      "G36",
      "*Un día que no voy a olvidar* (50–80 words): what happened, who was there, how it was.",
      "Un día que no voy a olvidar fue mi primer día en México. Llegué al aeropuerto muy nerviosa. Mi amiga Paola vino por mí y me dio un abrazo enorme. Fuimos a su casa y su mamá hizo enchiladas. En la noche caminamos por el centro y vimos los fuegos artificiales. Fue mágico.",
      `^${words(35)}${times(5, PRET)}${times(3, IRR_PRET)}${notCopy("Un día que no voy a olvidar fue mi primer día en México. Llegué al aeropuerto muy nerviosa. Mi amiga Paola vino por mí y me dio un abrazo enorme. Fuimos a su casa y su mamá hizo enchiladas. En la noche caminamos por el centro y vimos los fuegos artificiales. Fue mágico.")}${PARA}$`,
      "What counts: about 50 words, five past forms, three irregular.",
      { long: true },
    ),
    wrapup("U22.L07.a14", ["You used Unit 22 in new situations: *fui, tuve, hice, dije, trajeron, dio*, mixed with regular forms.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 23, *De viaje*: *llegué, pidió, durmió*."]),
  ],
};

export const UNIT_22: Unit = {
  id: "U22",
  slug: "u22",
  number: 22,
  level: "a2",
  course: "A2.2",
  title: "Fui, hice, tuve",
  english: "I went, I did, I had",
  purpose:
    "The most frequent verbs are irregular in the past: fui and fue for ser and ir, stems in -u- and -i- (tuve, hice), dije and traje, di and vi. Mixed with the regular forms, then a wedding in Morelia, telling your own special day, and the Journal «El mejor día del año».",
  note: "In the dictations the accent mark counts. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
