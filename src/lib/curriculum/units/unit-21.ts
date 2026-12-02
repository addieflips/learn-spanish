// Unit 21 — ¿Ya comiste? (Course A2.2, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §3, Unidad 21 (U21.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The past opens: time words (G39), the regular preterite of -ar and -er/-ir
// verbs (G35), the accent mark that separates hablo from habló (F23 applied:
// in L04 and in the L08 dictation the accent mark counts, M5), and ya /
// todavía no with the preterite, the Mexican way to ask about the recent past
// (*¿Ya comiste?*). Then Ana's Saturday and a Monday chat at the office.
//
// A2.2 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Every preterite in the texts is regular except
// *fue, hizo, hiciste, hice*, glossed or learned as chunks.
import { pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_21_CONTENT_KEY = "sobremesa-lesson-content-u21";

const CARD = {
  ayer: "tiempo-ayer",
  anoche: "basico-tiempo-y-calendario-anoche",
  antier: "basico-tiempo-y-calendario-antier",
  anteayer: "basico-tiempo-y-calendario-anteayer",
  semanaPasada: "medio-tiempo-y-frecuencia-la-semana-pasada",
  mesPasado: "medio-tiempo-y-frecuencia-el-mes-pasado",
  anoPasado: "medio-tiempo-y-frecuencia-el-ano-pasado",
  haceRato: "medio-tiempo-y-frecuencia-hace-rato",
  ya: "basico-si-no-y-respuestas-ya",
  todaviaNo: "extra-conectores-y-adverbios-todavia-no",
  todavia: "tiempo-todavia",
  yaComi: "frases-ayer-ya-comi-gracias",
  yaTermine: "frases-ayer-ya-termine",
  pasar: "basico-verbos-comunes-1-pasar",
  quePaso: "basico-preguntas-utiles-que-paso",
  terminar: "basico-verbos-comunes-1-terminar",
  recibir: "basico-verbos-comunes-1-recibir",
  limpiar: "basico-verbos-comunes-1-limpiar",
  regresar: "basico-verbos-comunes-1-regresar",
  buscar: "basico-verbos-comunes-1-buscar",
  perder: "verbos-perder",
  encontrar: "verbos-encontrar",
  conocer: "verbos-conocer",
  museo: "basico-lugares-museo",
  queHiciste: "frases-ayer-que-hiciste-ayer",
  comoTeFue: "frases-ayer-como-te-fue",
  quePadre: "mexico-que-padre",
  malaOnda: "avanzado-modismos-ser-mala-onda",
  mijo: "gente-mijo",
  perdiCartera: "frases-ayer-perdi-mi-cartera",
  llegueTarde: "frases-ayer-llegue-tarde-al-trabajo",
} as const;

export const UNIT_21_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** Past time words. */
const MARKER = `(ayer|anoche|antier|anteayer|la semana pasada|el mes pasado|el a[ñn]o pasado|hace (un rato|rato|${W} ${W})|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)( pasado)?|el fin( de semana)?|(hoy )?en la (mañana|manana|tarde|noche)|en \\d{4})`;
/** -ar stems learners may write without the accent mark (*trabaje*): still counted, the accent is noted elsewhere. */
const AR = "(trabaj|cen|desayun|llam|bail|camin|regres|cocin|estudi|compr|levant|bañ|ban|limpi|visit|pase|platic|termin|tom|escuch|mir|nad|habl|pas|cant|lav|prepar|ayud|manej|viaj|descans|us|me levant|me bañ|me ban)";
const ERIR = "(com|viv|sal|escrib|abr|aprend|vend|conoc|perd|recib|beb|corr|sub|decid|le|dorm|ped|vend|volv)";
/** A preterite form (regular, or one of the chunks *fue, hice, vi…*). */
const PRET = `(${W}(é|ó|aste|iste|astes|istes|aron|ieron|í|ió)|${AR}e|${ERIR}(i|io)|fue|fui|fuimos|fueron|hice|hizo|hiciste|hicimos|hicieron|vi|vio)`;

const presentForPast = (feedback: string) => ({ feedback, tag: "presente-por-pasado" });
const arInEr = (feedback: string) => ({ feedback, tag: "preterito-ar-en-er" });
const yaTodavia = (feedback: string) => ({ feedback, tag: "ya-todavia" });
const pretAccent = (feedback: string) => ({ feedback, tag: "preterito-tilde" });
const hablastes = (answer: string, standard: string) => ({ answer, feedback: `Heard a lot, but informal: the standard form is *${standard}*, without *-s*.`, tag: "hablastes" });

const bare = (s: string) => s.normalize("NFD").replace(/́/g, "").normalize("NFC");

/**
 * The accent mark counts here (M5): the form without it is another word
 * (*hablo / habló*), so it is wrong, tagged, never accepted with a note.
 */
function strict(activity: TypeActivity, feedback: string): TypeActivity {
  const all = [...activity.answers, ...(activity.accepted ?? []).map((a) => a.answer)];
  const own = new Set(activity.answers);
  const wrong = [...(activity.wrong ?? [])];
  for (const a of all) {
    const b = bare(a);
    if (b !== a && !own.has(b) && !wrong.some((w) => w.answer === b)) wrong.push({ answer: b, ...pretAccent(feedback) });
  }
  return { ...activity, accepted: (activity.accepted ?? []).filter((a) => !wrong.some((w) => w.answer === a.answer)), wrong };
}

/** One preterite form (TS). */
const past = (id: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G35", `*${verb}* (${english}) in the past, with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });

/** Fill one gap (TS). */
const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U21.L01

const CALENDAR: Block = {
  kind: "sign",
  style: "street",
  lines: ["HOY: jueves 14 de mayo", "lun 11 · dentista", "mar 12 · cumpleaños de Ana", "mié 13 · cena con Beto", "jue 14, 9:00 · junta (hace un rato)"],
  caption: "Your calendar",
};

const L01: Lesson = {
  id: "U21.L01",
  slug: "u21-l01",
  title: "Ayer, anoche, la semana pasada",
  profile: "PE",
  minutes: "7–9",
  objective: "Use the words that place something in the past, and order them on a time line.",
  version: "1",
  after: ["U20.L08"],
  activities: [
    {
      id: "U21.L01.a01",
      kind: "explain",
      step: 1,
      title: "A time line",
      concepts: ["G39", CARD.ayer, CARD.anoche, CARD.antier, CARD.anteayer, CARD.semanaPasada, CARD.mesPasado, CARD.anoPasado, CARD.haceRato],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hace un rato · hoy en la mañana", en: "a little while ago · this morning" },
            { es: "ayer · anoche · antier", en: "yesterday · last night · the day before yesterday (*antier* in Mexico; *anteayer* elsewhere)" },
            { es: "el lunes (pasado) · la semana pasada · el mes pasado · el año pasado", en: "last Monday · last week · last month · last year" },
            { es: "hace dos días · hace un año · en 2019", en: "two days ago · a year ago · in 2019" },
          ],
        },
        { kind: "note", text: "*Pasado* agrees: *el mes pasado, la semana pasada*. *Anoche* is one word (*ayer en la noche* works too; *ayer noche* is used in other countries). *Hace dos días* already means «ago»: no *atrás* needed. The verb forms come in the next lesson; for now, *fue* = was." },
      ],
    },
    build("U21.L01.a02", "G39", "*Ordena*, from the oldest to now.", ["el año pasado", "el mes pasado", "la semana pasada", "antier", "ayer", "anoche", "hace un rato"], "From *el año pasado* to *hace un rato*."),
    pick("U21.L01.a03", "G39", "Today is Wednesday. Monday was…", ["antier", "ayer", "anoche"], 0, "Two days ago: *antier* (*anteayer* outside Mexico)."),
    gap("U21.L01.a04", "G39", "la semana ___", ["pasada"], "*La semana*: *pasada*.", { wrong: [{ answer: "pasado", feedback: "*Pasado* agrees with *la semana*: *pasada*.", tag: "pasado-concordancia" }] }),
    write("U21.L01.a05", "G39", "*Escribe* in Spanish: «last night»", ["anoche", "ayer en la noche"], "*Anoche*, or *ayer en la noche*.", {
      accepted: [{ answer: "ayer noche", feedback: "Correct in some countries. In Mexico: *anoche*.", tag: "variante-regional" }],
    }),
    write("U21.L01.a06", "G39", "*Escribe* in Spanish: «two days ago»", ["hace dos días"], "*Hace dos días.*", {
      accepted: [{ answer: "hace dos días atrás", feedback: "Understood, but *hace* already means «ago»: *hace dos días*.", tag: "hace-atras" }],
    }),
    dictation("U21.L01.a07", "G39", "Last week was my birthday.", ["La semana pasada fue mi cumpleaños", "Mi cumpleaños fue la semana pasada"], "*La semana pasada fue mi cumpleaños.*"),
    read("U21.L01.a08", "G39", "*Lee y contesta* with a time word: when was Ana's birthday?", CALENDAR, ["(antier|anteayer|day before yesterday|tuesday|martes)"], "Antier (Tuesday).", "Today is Thursday: Tuesday was *antier*.", { not: "(^ayer|^yesterday)" }),
    read("U21.L01.a09", "G39", "*Lee y contesta* with a time word: when was the dinner with Beto?", CALENDAR, ["(ayer|yesterday|anoche|last night|wednesday|miercoles)"], "Ayer (Wednesday), or anoche.", "Wednesday was *ayer*; a dinner is in the evening: *anoche*."),
    own(
      "U21.L01.a10",
      "G39",
      "Three things in your own past: *escribe* when they were (*fue* = was).",
      "Mi cita con el dentista fue antier. La boda de mi prima fue el mes pasado. Mi examen fue hace dos semanas.",
      `^${times(2, MARKER)}(?!.*${at("la semana pasado")})${notCopy("Mi cita con el dentista fue antier. La boda de mi prima fue el mes pasado. Mi examen fue hace dos semanas.")}${PARA}$`,
      "What counts: two or three past time words, *pasado / pasada* agreeing.",
      { long: true, wrong: [{ answer: "Mi examen fue la semana pasado.", feedback: "*La semana pasada*.", tag: "pasado-concordancia" }] },
    ),
    wrapup("U21.L01.a11", ["*Hace un rato, ayer, anoche, antier, la semana pasada, el mes pasado, el año pasado, hace dos días*.", "*Pasado* agrees; *hace* already means «ago»."], ["Next: the past of *-ar* verbs: *hablé, habló*."]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L02

const ANA_MESSAGE: Block = {
  kind: "dialogue",
  lines: [{ who: "Ana", es: "¡Qué día! Me levanté a las seis, trabajé hasta las siete y luego caminé a casa. Mi hermano me llamó y platicamos una hora. ¿Y tú? ¿Cenaste?" }],
};

const L02: Lesson = {
  id: "U21.L02",
  slug: "u21-l02",
  title: "Hablé, hablaste, habló",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the preterite of regular *-ar* verbs for finished actions.",
  version: "1",
  after: ["U21.L01"],
  activities: [
    {
      id: "U21.L02.a01",
      kind: "explain",
      step: 1,
      title: "The preterite of -ar verbs",
      concepts: ["G35", CARD.pasar, CARD.quePaso, CARD.terminar],
      blocks: [
        ANA_MESSAGE,
        { kind: "text", text: "For finished actions in the past, Spanish uses the *preterite* (*pretérito*). For *-ar* verbs: take off *-ar* and add *-é, -aste, -ó, -amos, -aron*." },
        {
          kind: "examples",
          items: [
            { es: "yo hablé · tú hablaste · él / ella / usted habló", en: "the accent marks on *hablé, habló* are part of the word" },
            { es: "nosotros hablamos · ellos / ustedes hablaron", en: "*hablamos* is the same in present and past: the time word tells you" },
            { es: "me levanté · se levantó", en: "reflexives keep their pronoun" },
            { es: "¿Qué pasó? · Ya terminé.", en: "What happened? · I've finished." },
          ],
        },
        { kind: "note", text: "*Hablastes* (with *-s*) is heard a lot, but it isn't standard: *hablaste*. In *yo*, *buscar, llegar, empezar* change their spelling (*busqué, llegué, empecé*): just notice it, Unit 23 explains." },
      ],
    },
    pick("U21.L02.a02", "G35", "*Completa*: *Ayer yo ___ hasta las siete.*", ["trabajé", "trabajo", "trabajó"], 0, "*Ayer* + *yo*: *trabajé*.", { wrong: { 1: presentForPast("*Ayer*: the past. *Trabajo* is the present."), 2: { feedback: "*Trabajó* is *él / ella*. With *yo*: *trabajé*.", tag: "persona-preterito" } } }),
    pick("U21.L02.a03", "G35", "*Completa*: *Mis papás ___ el domingo.*", ["regresaron", "regresamos", "regresó"], 0, "*Ellos*: *regresaron*.", { wrong: { 1: { feedback: "*Regresamos* is *nosotros*.", tag: "persona-preterito" }, 2: { feedback: "*Regresó* is one person; *mis papás* are two: *regresaron*.", tag: "persona-preterito" } } }),
    past("U21.L02.a04", "cenar", "to have dinner", "tú", "cenaste", "*Cenaste*.", { accepted: [hablastes("cenastes", "cenaste")] }),
    past("U21.L02.a05", "llamar", "to call", "él", "llamó", "*Llamó*: the accent mark is on the last syllable."),
    past("U21.L02.a06", "bailar", "to dance", "nosotros", "bailamos", "*Bailamos*: the same as the present."),
    past("U21.L02.a07", "levantarse", "to get up", "yo", "me levanté", "*Me levanté*.", { wrong: [{ answer: "levanté", feedback: "Keep the pronoun: *me levanté*.", tag: "reflexivo-sin-pronombre" }] }),
    past("U21.L02.a08", "estudiar", "to study", "ellos", "estudiaron", "*Estudiaron*.", { wrong: [{ answer: "estudiaban", feedback: "That's another past (Unit 24): for a finished action, *estudiaron*.", tag: "imperfecto-por-preterito" }] }),
    write("U21.L02.a09", "G35", "*Escribe* in Spanish: «Yesterday I worked until seven.»", ["Ayer trabajé hasta las siete", "Trabajé hasta las siete ayer"], "*Ayer trabajé hasta las siete.*", { wrong: [{ answer: "Ayer trabajo hasta las siete", ...presentForPast("*Ayer*: the past. *Trabajé*.") }] }),
    write("U21.L02.a10", "G35", "*Escribe* in Spanish: «My brother called me last night.»", ["Mi hermano me llamó anoche", "Anoche mi hermano me llamó"], "*Me llamó anoche.*", { wrong: [{ answer: "Mi hermano me llama anoche", ...presentForPast("*Anoche*: the past. *Me llamó*.") }] }),
    own(
      "U21.L02.a11",
      "G35",
      "Yesterday: *escribe* four or five things you did, with *-ar* verbs.",
      "Ayer me levanté temprano y desayuné en casa. Trabajé toda la mañana, en la tarde caminé al parque y en la noche cociné con mi novio.",
      `^${times(3, PRET)}${notCopy("Ayer me levanté temprano y desayuné en casa. Trabajé toda la mañana, en la tarde caminé al parque y en la noche cociné con mi novio.")}${PARA}$`,
      "What counts: at least three past forms (*trabajé, cené, me levanté…*).",
      { long: true, wrong: [{ answer: "Ayer me levanto temprano y trabajo mucho.", ...presentForPast("*Ayer*: the past. *Me levanté, trabajé*.") }] },
    ),
    turn(
      "U21.L02.a12",
      "G35",
      "*Contesta* Ana with three things you did yesterday.",
      "¡Hola! Pues trabajé mucho, en la tarde caminé un rato y ya cené. ¿Y tú?",
      `^${times(3, PRET)}${PARA}$`,
      "What counts: three past forms.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Ana", es: "¿Qué tal tu día ayer? ¿Qué hiciste?" }] } },
    ),
    wrapup("U21.L02.a13", ["*-ar* in the past: *-é, -aste, -ó, -amos, -aron*.", "*Hablé, habló*: the accent mark is part of the word; *hablamos* is both present and past."], ["Next: *comí, viví, salí*."]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L03

const L03: Lesson = {
  id: "U21.L03",
  slug: "u21-l03",
  title: "Comí, viví, salí",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the preterite of regular *-er* and *-ir* verbs.",
  version: "1",
  after: ["U21.L02"],
  activities: [
    {
      id: "U21.L03.a01",
      kind: "explain",
      step: 1,
      title: "-er and -ir share their endings",
      concepts: ["G35", CARD.recibir, CARD.conocer, CARD.perder],
      blocks: [
        { kind: "text", text: "*-er* and *-ir* verbs share the same preterite endings: *-í, -iste, -ió, -imos, -ieron*." },
        {
          kind: "examples",
          items: [
            { es: "comí · comiste · comió · comimos · comieron", en: "*comimos* is only past (present: *comemos*)" },
            { es: "viví · viviste · vivió · vivimos · vivieron", en: "*vivimos* is both present and past" },
            { es: "salí · vi, vio · conocí", en: "*salir, ver, conocer*: regular in the past. *Vi, vio* have one syllable: no accent mark" },
            { es: "Conocí a mi novia en la universidad.", en: "*conocer* in the past = to meet for the first time" },
          ],
        },
        { kind: "note", text: "✗ *comé, comó* (those are *-ar* endings) · ✗ *salgué* (the *g* of *salgo* stays in the present)." },
      ],
    },
    pick("U21.L03.a02", "G35", "*Completa*: *Anoche ___ tacos.* (yo)", ["comí", "comé", "como"], 0, "*-er*, *yo*: *comí*.", { wrong: { 1: arInEr("*-é* is for *-ar* verbs. *Comer*: *comí*."), 2: presentForPast("*Anoche*: the past. *Comí*.") } }),
    pick("U21.L03.a03", "G35", "*Completa*: *¿A qué hora ___ ayer?* (tú)", ["saliste", "sales", "salgaste"], 0, "*Saliste*.", { wrong: { 1: presentForPast("*Ayer*: *saliste*."), 2: { feedback: "No *g* in the past: *saliste*.", tag: "salgue" } } }),
    past("U21.L03.a04", "comer", "to eat", "ella", "comió", "*Comió*.", { wrong: [{ answer: "comó", ...arInEr("*-ó* alone is for *-ar*. *Comer*: *comió*.") }] }),
    past("U21.L03.a05", "vivir", "to live", "ellos", "vivieron", "*Vivieron*.", { wrong: [{ answer: "viveron", feedback: "*-ieron*: *vivieron*.", tag: "preterito-ar-en-er" }] }),
    past("U21.L03.a06", "salir", "to go out", "yo", "salí", "*Salí*.", { wrong: [{ answer: "salgué", feedback: "No *g* in the past: *salí*.", tag: "salgue" }, { answer: "salgí", feedback: "No *g* in the past: *salí*.", tag: "salgue" }] }),
    past("U21.L03.a07", "ver", "to see", "él", "vio", "*Vio*: one syllable, no accent mark.", { accepted: [{ answer: "vió", feedback: "Right, but *vio* has one syllable: no accent mark.", tag: "tilde" }] }),
    past("U21.L03.a08", "escribir", "to write", "nosotros", "escribimos", "*Escribimos*: the same as the present."),
    write("U21.L03.a09", "G35", "*Escribe* in Spanish: «I met my girlfriend at university.» (or boyfriend)", ["Conocí a mi novia en la universidad", "Conocí a mi novio en la universidad"], "*Conocí a mi novia*: *conocer* in the past = to meet; a person takes *a*.", {
      wrong: [{ answer: "Conocí mi novia en la universidad", feedback: "A person takes *a*: *conocí a mi novia*.", tag: "a-personal-omitida" }],
    }),
    write("U21.L03.a10", "G35", "*Escribe* in Spanish: «Yesterday I saw my grandmother.»", ["Ayer vi a mi abuela", "Vi a mi abuela ayer"], "*Ayer vi a mi abuela.*", { wrong: [{ answer: "Ayer vi mi abuela", feedback: "A person takes *a*: *vi a mi abuela*.", tag: "a-personal-omitida" }, { answer: "Ayer veo a mi abuela", ...presentForPast("*Ayer*: *vi*.") }] }),
    own(
      "U21.L03.a11",
      "G35",
      "Last weekend: what did you eat, who did you see, and what time did you go out?",
      "El sábado comí pozole con mi familia y vi a mis primos. El domingo salí a las once y comí en un mercado.",
      `^${times(3, PRET)}${notCopy("El sábado comí pozole con mi familia y vi a mis primos. El domingo salí a las once y comí en un mercado.")}${PARA}$`,
      "What counts: three past forms (*comí, vi, salí…*).",
      { long: true },
    ),
    turn(
      "U21.L03.a12",
      "G35",
      "A friend asks about a party. *Contesta*: who did you meet there?",
      "¡Conocí a la hermana de Toño! Platicamos toda la noche y bailamos un rato.",
      `^(?=.*${at("conoc[ií] (a|al)")})${PARA}$`,
      "What counts: *conocí a* + a person.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Majo", es: "¿Qué tal la fiesta de anoche? ¿Conociste a alguien interesante?" }] } },
    ),
    wrapup("U21.L03.a13", ["*-er / -ir* in the past: *-í, -iste, -ió, -imos, -ieron*.", "*Salí, vi, conocí*: regular in the past; *conocer* = to meet."], ["Next: *hablo* or *habló*: the accent mark."]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L04 — the accent mark counts here (M5)

const ACCENT = "Without the accent mark it's another word: *hablo* = I speak, *habló* = he spoke.";

const L04: Lesson = {
  id: "U21.L04",
  slug: "u21-l04",
  title: "Hablo o habló",
  profile: "SL",
  minutes: "7–9",
  objective: "Hear and write the difference between *hablo* (I speak) and *habló* (he spoke).",
  version: "1",
  after: ["U21.L03"],
  activities: [
    {
      id: "U21.L04.a01",
      kind: "explain",
      step: 1,
      title: "HA-blo, ha-BLÓ",
      concepts: ["F23", "G35"],
      blocks: [
        { kind: "text", text: "Listen to where the strong syllable is: *HA-blo* (I speak), *ha-BLÓ* (he spoke). The stress moves, so the meaning changes, and the accent mark shows it." },
        {
          kind: "examples",
          items: [
            { es: "trabajo · trabajó", en: "I work · she worked" },
            { es: "compro · compró", en: "I buy · he bought" },
            { es: "llego · llegó", en: "I arrive · he arrived" },
            { es: "estudio · estudió", en: "I study · she studied" },
          ],
        },
        { kind: "note", text: "In this lesson the accent mark counts: writing *llego* for *llegó* changes the meaning. Say the pairs aloud, stressing the capital syllable: *CANto / canTÓ, TOmo / toMÓ*." },
      ],
    },
    pick("U21.L04.a02", "F23", "*Completa*: *Ella ___ aquí el año pasado.*", ["trabajó", "trabajo"], 0, "*Ella*, past: *trabajó*.", { wrong: { 1: pretAccent("*Trabajo* = I work. *Ella trabajó*: the stress (and the accent mark) on *-jó*.") } }),
    pick("U21.L04.a03", "F23", "*Completa*: *Yo ___ aquí desde 2020.*", ["trabajo", "trabajó"], 0, "*Yo*, present: *trabajo*.", { wrong: { 1: pretAccent("*Trabajó* = she worked. *Yo trabajo*: no accent mark.") } }),
    pick("U21.L04.a04", "F23", "Which one is in the past?", ["compró", "compro"], 0, "*Compró*: the stress at the end, with an accent mark.", { wrong: { 1: pretAccent("*Compro* = I buy (stress on *COM-*).") } }),
    strict(dictation("U21.L04.a05", "F23", "Juan bought the bread yesterday.", ["Ayer Juan compró el pan", "Juan compró el pan ayer"], "*Compró*, with the accent mark."), ACCENT),
    strict(dictation("U21.L04.a06", "F23", "My brother arrived yesterday.", ["Mi hermano llegó ayer", "Ayer llegó mi hermano"], "*Llegó*, with the accent mark."), ACCENT),
    strict(dictation("U21.L04.a07", "F23", "I took the metro.", ["Tomé el metro", "Yo tomé el metro"], "*Tomé*: without the accent mark, *tome* is an instruction («take»)."), "Without the accent mark, *tome* means «take!»: *tomé* = I took."),
    strict(dictation("U21.L04.a08", "F23", "She sang at the party.", ["Cantó en la fiesta", "Ella cantó en la fiesta"], "*Cantó*."), ACCENT),
    strict(dictation("U21.L04.a09", "F23", "He spoke with the teacher.", ["Habló con la maestra", "Habló con el maestro", "Él habló con la maestra", "Él habló con el maestro"], "*Habló*."), ACCENT),
    strict(write("U21.L04.a10", "F23", "*Escribe* the form: *estudiar*, *yo*, every day (present).", ["estudio"], "*Yo estudio*: present, stress on *-tu-*.", { wrong: [{ answer: "estudió", ...pretAccent("*Estudió* = she studied. *Yo estudio*: no accent mark.") }] }), ACCENT),
    strict(past("U21.L04.a11", "trabajar", "to work", "ella", "trabajó", "*Trabajó*."), ACCENT),
    own(
      "U21.L04.a12",
      "F23",
      "Your friend forgot the accent marks: *«Mi hermano llego ayer y hablo con mi papá.»* *Escribe* it correctly, and say in a few words why it matters.",
      "Mi hermano llegó ayer y habló con mi papá. Sin tilde, «llego» y «hablo» son «yo» en presente.",
      `^${words(10)}(?=.*${at("llegó")})(?=.*${at("habló")})${notCopy("Mi hermano llegó ayer y habló con mi papá. Sin tilde, «llego» y «hablo» son «yo» en presente.")}${PARA}$`,
      "What counts: *llegó* and *habló* with accent marks, and a reason (in Spanish or English).",
      { long: true, wrong: [{ answer: "Mi hermano llego ayer y hablo con mi papá. Está bien así.", ...pretAccent("*Llegó, habló*: without the accent marks they mean «I arrive, I speak».") }] },
    ),
    wrapup("U21.L04.a13", ["*hablo / habló, trabajo / trabajó*: the stress moves and the meaning changes.", "In dictations and checks, the accent mark counts."], ["Next: *¿Ya comiste?*"]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L05

const AUNT = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Tía Lupe", es: line }] });

const L05: Lesson = {
  id: "U21.L05",
  slug: "u21-l05",
  title: "¿Ya comiste? Ya, todavía no",
  profile: "GR",
  minutes: "7–9",
  objective: "Ask and answer about the recent past with *ya* and *todavía no*, and understand *¿Ya comiste?* as care.",
  version: "1",
  after: ["U21.L04"],
  activities: [
    {
      id: "U21.L05.a01",
      kind: "explain",
      step: 1,
      title: "Already, not yet",
      concepts: ["G39", CARD.ya, CARD.todaviaNo, CARD.todavia, CARD.yaComi, CARD.yaTermine, CARD.mijo],
      blocks: [
        { kind: "text", text: "In Mexico, for things that just happened, or that you're still expecting, people use the preterite with *ya* (already) or *todavía no* (not yet)." },
        {
          kind: "examples",
          items: [
            { es: "—¿Ya comiste? —Sí, ya comí, gracias. ¿Y tú?", en: "Have you eaten? It's also a way of caring: are you OK?" },
            { es: "—¿Ya terminaste el reporte? —Todavía no.", en: "not yet" },
            { es: "Todavía no; voy a comer al rato.", en: "*todavía no* + what you're going to do" },
            { es: "Todavía vivo aquí. · Ya no vivo aquí.", en: "still · no longer" },
          ],
        },
        { kind: "note", text: "In Spain people often say *¿Has comido?* (a past form for B1). Both are correct; in Mexico, use the preterite. *Todavía no comí* is heard in Mexico too. *Ya no* means «no longer», not «not yet». *Mijo, mija* (from *mi hijo*) is an affectionate way to call someone younger." },
      ],
    },
    pick("U21.L05.a02", "G39", "*—¿Ya comiste? —No, ___.*", ["todavía no", "ya no"], 0, "Not yet: *todavía no*.", { wrong: { 1: yaTodavia("*Ya no* = no longer. Not yet: *todavía no*.") } }),
    pick("U21.L05.a03", "G39", "*—¿Ya cenaste? —Sí, ya ___.*", ["cené", "ceno"], 0, "*Ya* + the past: *ya cené*.", { wrong: { 1: presentForPast("For something that just happened: *ya cené*.") } }),
    write("U21.L05.a04", "G39", "*Escribe* in Spanish, the Mexican way: «Have you eaten yet?» (*tú*)", ["¿Ya comiste?"], "*¿Ya comiste?*", {
      accepted: [{ answer: "¿Has comido?", feedback: "Correct, and common in Spain. In Mexico: *¿Ya comiste?*", tag: "variante-regional" }],
      wrong: [{ answer: "¿Ya comes?", ...presentForPast("About the recent past: *¿Ya comiste?*") }],
    }),
    write("U21.L05.a05", "G39", "*Escribe* in Spanish: «Not yet; I'm going to eat later.»", ["Todavía no, voy a comer al rato"], "*Todavía no, voy a comer al rato.*", {
      pattern: `^todav[ií]a no[,.;]? (voy a comer|como) (al rato|m[aá]s tarde|luego|ahorita|despu[eé]s)$`,
      wrong: [{ answer: "Ya no, voy a comer al rato", ...yaTodavia("*Ya no* = no longer. Not yet: *todavía no*.") }],
    }),
    write("U21.L05.a06", "G39", "*Escribe* in Spanish: «I still live here.»", ["Todavía vivo aquí", "Vivo aquí todavía"], "*Todavía* + the present = still.", { wrong: [{ answer: "Ya vivo aquí", ...yaTodavia("Still: *todavía vivo aquí*.") }] }),
    write("U21.L05.a07", "G39", "*Escribe* in Spanish: «Yes, I've already finished.»", ["Sí, ya terminé"], "*Ya terminé*: the preterite, the Mexican way.", { accepted: [{ answer: "Sí, ya he terminado", feedback: "Correct, more usual in Spain. In Mexico: *ya terminé*.", tag: "variante-regional" }] }),
    own(
      "U21.L05.a08",
      "G39",
      "You're moving house. *Escribe* your list: what you've already done, and what not yet.",
      "Ya empaqué la ropa y ya llamé a la mudanza. Todavía no limpié la cocina y todavía no pagué la renta.",
      `^(?=.*${at("ya")})(?=.*${at("todav[ií]a no")})${times(2, PRET)}(?!.*${at("ya no (limpi|pagu|llam|empaqu|termin|compr)")})${notCopy("Ya empaqué la ropa y ya llamé a la mudanza. Todavía no limpié la cocina y todavía no pagué la renta.")}${PARA}$`,
      "What counts: *ya* + the past, and *todavía no*.",
      { long: true },
    ),
    turn("U21.L05.a09", "G39", "*Tu tía te llama.* *Contesta*.", "Sí, tía, ya comí, gracias.", `^(?=.*(${at("ya")}|${at("todav[ií]a no")}))${PARA}$`, "What counts: *ya comí* or *todavía no*.", {
      long: true,
      scene: AUNT("¡Hola, corazón! ¿Ya comiste?"),
      wrong: [{ answer: "Sí, como.", ...presentForPast("*Sí, ya comí.*") }],
    }),
    turn("U21.L05.a10", "G39", "*Contesta* both questions.", "Sí, ya llegué hace un rato. Todavía no hablé con mi papá; le marco al rato.", `^${times(2, "(ya|todav[ií]a no)")}${PARA}$`, "What counts: *ya* or *todavía no* for each question.", {
      long: true,
      scene: AUNT("¿Y ya llegaste a tu casa? ¿Ya hablaste con tu papá?"),
    }),
    turn("U21.L05.a11", "G39", "Ask her something back, with care.", "¿Y tú, tía? ¿Ya comiste?", "^(?=.*¿)" + PARA + "$", "What counts: a question back (*¿Y tú? ¿Ya comiste?*).", { long: true, scene: AUNT("Ay, qué bueno. Ya me quedo tranquila.") }),
    wrapup("U21.L05.a12", ["*¿Ya comiste? — Sí, ya comí / Todavía no*.", "*Todavía* + present = still; *ya no* = no longer.", `In Spain, *¿Has comido?*; in Mexico, the preterite. ${SPEAKING_NOTE}`], ["Next: Ana's Saturday, a story in the past."]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L06

const ANA_SATURDAY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Ana", es: "El sábado me levanté tarde, como a las diez. Desayuné chilaquiles con Lalo, mi roomie, y luego tomamos el metro al centro." },
    { who: "Ana", es: "Primero visitamos el Museo de Arte Popular: ¡nos encantó! Después comimos en una cantina familiar, muy tranquila, con botanas riquísimas." },
    { who: "Ana", es: "Cuando pagué la cuenta, ¡no encontré mi celular! Lo buscamos en la cantina, en la calle, en el metro… nada. Regresamos a la cantina y un señor me lo regresó: lo encontró debajo de la mesa." },
    { who: "Ana", es: "¡Qué suerte! En la noche cené en casa de mis papás y les conté todo. Fue un sábado muy largo." },
  ],
};

const L06: Lesson = {
  id: "U21.L06",
  slug: "u21-l06",
  title: "El fin de semana de Ana",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand a short story in the past: what happened, in what order, and why.",
  version: "1",
  after: ["U21.L05"],
  activities: [
    {
      id: "U21.L06.a01",
      kind: "explain",
      step: 1,
      title: "Follow the time line",
      concepts: [CARD.museo, CARD.perder, CARD.buscar, CARD.encontrar, CARD.regresar, CARD.perdiCartera],
      blocks: [
        { kind: "text", text: "Stories in the past follow time: look for *primero, después, luego, en la noche*, and put each action on a time line." },
        {
          kind: "examples",
          items: [
            { es: "perder · buscar · encontrar", en: "to lose · to look for · to find" },
            { es: "Me lo regresó.", en: "He gave it back to me (*regresar algo* = to give back, in Mexico)" },
            { es: "una cantina familiar", en: "in Mexico, also a relaxed place to eat with snacks (*botanas*)" },
            { es: "fue", en: "it was (irregular: Unit 22)" },
          ],
        },
      ],
    },
    { ...build("U21.L06.a02", "G35", "*Lee* and put Ana's Saturday in order.", ["Se levantó tarde.", "Desayunó con su roomie.", "Visitaron un museo.", "No encontró su celular.", "Cenó en casa de sus papás."], "*Primero… después… en la noche…*"), scene: ANA_SATURDAY },
    read("U21.L06.a03", "G35", "*Lee y contesta*: what did Ana do in the morning?", ANA_SATURDAY, ["(late|tarde|breakfast|desayun|chilaquiles|metro)"], "She got up late and had chilaquiles with her roomie.", "*Me levanté tarde… desayuné chilaquiles.*"),
    read("U21.L06.a04", "G35", "*Lee y contesta*: what problem did she have?", ANA_SATURDAY, ["(phone|cel|mobile)", "(lost|lose|perd|find|encontr|couldn)"], "She couldn't find her phone.", "*No encontré mi celular.*"),
    read("U21.L06.a05", "G35", "*Lee y contesta*: how did it end?", ANA_SATURDAY, ["(man|señor|senor|someone|somebody|guy|person)"], "A man found it under the table and gave it back.", "*Un señor me lo regresó: lo encontró debajo de la mesa.*"),
    read("U21.L06.a06", "G35", "*Lee y contesta*: why do you think Ana says *¡Qué suerte!*?", ANA_SATURDAY, ["(phone|cel|back|return|regres|found|encontr|luck|honest)"], "Because she got her phone back: someone found it and returned it.", "Losing a phone usually ends badly; a stranger returned hers."),
    read("U21.L06.a07", CARD.regresar, "*Lee*: what does *me lo regresó* mean here?", ANA_SATURDAY, ["(gave|give|return|back|devolv)"], "He gave it back to me.", "*Regresar algo* = to give something back (Mexico); *regresar* alone = to go back.", { activityType: "TM" }),
    dictation("U21.L06.a08", "G35", "We visited a museum.", ["Visitamos un museo"], "*Visitamos un museo.*"),
    dictation("U21.L06.a09", "G35", "She had dinner at her parents' house.", ["Cenó en casa de sus papás", "Ella cenó en casa de sus papás"], "*Cenó en casa de sus papás.*"),
    own(
      "U21.L06.a10",
      "G35",
      "Tell someone Ana's Saturday in three sentences (*Ana se levantó…*).",
      "Ana se levantó tarde y desayunó con Lalo. Después perdió su celular en una cantina. Al final un señor se lo regresó y en la noche cenó con sus papás.",
      `^(?=.*ana)${times(3, PRET)}${notCopy("Ana se levantó tarde y desayunó con Lalo. Después perdió su celular en una cantina. Al final un señor se lo regresó y en la noche cenó con sus papás.")}${PARA}$`,
      "What counts: three past forms about Ana (*se levantó, comió, perdió…*).",
      { long: true },
    ),
    wrapup("U21.L06.a11", ["You followed a story on a time line and inferred why Ana felt lucky.", "*Regresar algo* = to give back (Mexico)."], ["Next: Monday at the office: *¿Qué hiciste el fin?*"]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L07

const WEEKEND: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Sábado · limpiar la casa · comer con mi hermana", "Domingo · caminar en el parque · ver una película"],
  caption: "Your weekend",
};
const LUCIA = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Lucía", es: line }] });

const L07: Lesson = {
  id: "U21.L07",
  slug: "u21-l07",
  title: "¿Qué hiciste el sábado?",
  profile: "ES",
  minutes: "10–12",
  objective: "Tell someone about your weekend and ask about theirs, with reactions.",
  version: "1",
  after: ["U21.L06"],
  activities: [
    {
      id: "U21.L07.a01",
      kind: "explain",
      step: 1,
      title: "Monday at the office",
      concepts: ["G35", "G39", CARD.queHiciste, CARD.comoTeFue, CARD.quePadre, CARD.malaOnda, CARD.limpiar],
      blocks: [
        { kind: "text", text: "Learn *¿Qué hiciste?* (what did you do?) and *hice* (I did) as they are: the next unit explains why they're irregular." },
        { kind: "dialogue", lines: [{ who: "Lucía", es: "¿Qué hiciste el fin?" }, { who: "Beto", es: "Nada especial. El sábado limpié la casa y en la noche salí con unos amigos. ¿Y tú?" }, { who: "Lucía", es: "Yo visité a mi abuela en Toluca." }, { who: "Beto", es: "¡Qué padre! ¿Y qué comieron?" }] },
        { kind: "examples", items: [{ es: "¡Qué padre! · ¡Qué bien! · ¡Qué mala onda!", en: "How cool! · Great! · That's too bad! (*padre, mala onda*: Mexico, informal)" }, { es: "¿Y luego? · ¿Y qué pasó?", en: "And then? · And what happened?" }, { es: "el fin", en: "the weekend (short for *el fin de semana*, Mexico)" }] },
        { kind: "note", text: SPEAKING_NOTE },
      ],
    },
    build("U21.L07.a02", "G35", "*Ordena* the conversation.", ["¿Qué hiciste el fin?", "Nada especial. El sábado limpié la casa. ¿Y tú?", "Yo visité a mi abuela.", "¡Qué padre! ¿Y qué comieron?"], "Ask, answer and ask back, react."),
    write("U21.L07.a03", CARD.queHiciste, "*Escribe* in Spanish: «What did you do on the weekend?» (*tú*)", ["¿Qué hiciste el fin de semana?", "¿Qué hiciste el fin?"], "*¿Qué hiciste el fin (de semana)?*", { accepted: [hablastes("¿Qué hicistes el fin de semana?", "hiciste")] }),
    turn(
      "U21.L07.a04",
      "G35",
      "*El lunes en la oficina.* Lucía asks about your weekend. Use your diary: two or three things, with time words.",
      "Nada especial. El sábado limpié la casa y comí con mi hermana. El domingo caminé en el parque.",
      `^${times(2, PRET)}(?=.*${at(MARKER)})${PARA}$`,
      "What counts: two past forms and a time word (*el sábado, el domingo*).",
      { long: true, scene: WEEKEND, wrong: [{ answer: "El sábado limpio la casa y como con mi hermana.", ...presentForPast("It's over: *limpié, comí*.") }] },
    ),
    turn("U21.L07.a05", "G35", "Now ask her.", "¿Y tú? ¿Qué hiciste?", `^(?=.*¿)${PARA}$`, "What counts: a question back (*¿Y tú? ¿Qué hiciste?*).", { long: true, scene: LUCIA("¡Ah, qué bien! Yo sí hice algo muy especial…") }),
    turn(
      "U21.L07.a06",
      "G35",
      "React, and ask for more.",
      "¡Qué padre! ¿Y qué comieron?",
      `^(?=.*(qu[eé] padre|qu[eé] bien|qu[eé] bonito|qu[eé] padr[ií]simo|qu[eé] bueno|qu[eé] emoci[oó]n|qu[eé] suerte|qu[eé] envidia|wow|no manches))(?=.*¿)${PARA}$`,
      "What counts: a reaction (*¡Qué padre!*) and a question (*¿Y luego?*).",
      { long: true, scene: LUCIA("Fui a Toluca a ver a mi abuela: cumplió noventa años y le hicimos una fiesta."), wrong: [{ answer: "Ok.", feedback: "React and ask: *¡Qué padre! ¿Y qué comieron?*", tag: "respuesta-incompleta" }] },
    ),
    turn(
      "U21.L07.a07",
      "G35",
      "She asks about your Sunday. *Contesta* with two things.",
      "El domingo caminé en el parque y en la noche vi una película.",
      `^${times(2, PRET)}${PARA}$`,
      "What counts: two past forms.",
      { long: true, scene: LUCIA("Comimos mole y bailamos hasta las doce. ¿Y tú, el domingo?"), wrong: [{ answer: "El domingo camino en el parque.", ...presentForPast("It's over: *caminé*.") }] },
    ),
    own(
      "U21.L07.a08",
      "G35",
      "A message to a friend about your real weekend: four things, with time words.",
      "¡Hola! El sábado en la mañana limpié mi depa y luego comí con mi hermana. En la noche salí con unos amigos. El domingo descansé y vi una película.",
      `^${words(12)}${times(4, PRET)}(?=.*${at(MARKER)})${notCopy("¡Hola! El sábado en la mañana limpié mi depa y luego comí con mi hermana. En la noche salí con unos amigos. El domingo descansé y vi una película.")}${PARA}$`,
      "What counts: four past forms and time words.",
      { long: true },
    ),
    wrapup("U21.L07.a09", ["*¿Qué hiciste el fin? — Nada especial. El sábado limpié…*", "React and ask back: *¡Qué padre! ¿Y luego?*"], ["Next: the Unit 21 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U21.L08

const LATE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Don Ramiro", es: "¡Ayer fue un día terrible! Mi despertador no sonó y me levanté a las ocho y media. Me bañé en cinco minutos y no desayuné." },
    { who: "Don Ramiro", es: "Salí corriendo, pero el camión no pasó. Esperé veinte minutos y al final tomé un taxi." },
    { who: "Don Ramiro", es: "Llegué a la oficina a las diez. Mi jefa no me dijo nada… ¡porque ella también llegó tarde!" },
  ],
};
const EMAIL: Block = {
  kind: "dialogue",
  lines: [{ who: "Correo de Emma", es: "¡Hola, profe! Ya llegué a Guadalajara. Viajé el lunes y mi familia mexicana me recibió en el aeropuerto. Ayer comí birria por primera vez: ¡me encantó! Todavía no conocí la universidad; voy el viernes. Saludos, Emma." }],
};

const L08: Lesson = {
  id: "U21.L08",
  slug: "u21-l08",
  title: "Comprobación de la Unidad 21",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 21: the regular preterite, time words, *ya / todavía no*, and the accent mark that changes the meaning.",
  version: "1",
  after: ["U21.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U21.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "In the dictations, the accent mark counts." },
      ],
    },
    read("U21.L08.a02", "G35", "*Lee y contesta*: why was don Ramiro late? (two reasons)", LATE, ["(alarm|despertador|clock)", "(bus|cami)"], "His alarm didn't go off, and the bus didn't come.", "*Mi despertador no sonó… el camión no pasó.*"),
    read("U21.L08.a03", "G35", "*Lee y contesta*: how did he get to the office in the end, and when?", LATE, ["(taxi)", "(10|diez|ten)"], "By taxi, at ten.", "*Tomé un taxi. Llegué a la oficina a las diez.*"),
    read("U21.L08.a04", "G35", "*Lee y contesta*: why didn't his boss say anything?", LATE, ["(late|tarde|she too|also)"], "Because she was late too.", "*¡Porque ella también llegó tarde!*"),
    read("U21.L08.a05", "G35", "*Lee y contesta*: who met Emma at the airport?", EMAIL, ["(family|familia|host)"], "Her Mexican (host) family.", "*Mi familia mexicana me recibió en el aeropuerto.*"),
    read("U21.L08.a06", "G39", "*Lee y contesta*: what hasn't Emma done yet?", EMAIL, ["(university|universidad|campus)"], "She hasn't seen the university yet (she's going on Friday).", "*Todavía no conocí la universidad.*"),
    strict(dictation("U21.L08.a07", "F23", "She worked on Saturday.", ["Trabajó el sábado", "Ella trabajó el sábado", "El sábado trabajó"], "*Trabajó*."), ACCENT),
    strict(dictation("U21.L08.a08", "F23", "I bought tortillas.", ["Compré tortillas", "Yo compré tortillas"], "*Compré*."), "Without the accent mark, *compre* is another form: *compré* = I bought."),
    strict(dictation("U21.L08.a09", "F23", "Did you eat yet?", ["¿Ya comiste?"], "*¿Ya comiste?*"), ACCENT),
    strict(dictation("U21.L08.a10", "F23", "My son arrived last night.", ["Mi hijo llegó anoche", "Anoche llegó mi hijo"], "*Llegó*."), ACCENT),
    own(
      "U21.L08.a11",
      "G39",
      "Your to-do list for this week: *escribe* two things you've already done and two you haven't yet.",
      "Ya pagué la luz y ya llamé al doctor. Todavía no lavé el carro y todavía no compré el regalo de Ana.",
      `^(?=.*${at("ya")})(?=.*${at("todav[ií]a no")})${times(2, PRET)}${notCopy("Ya pagué la luz y ya llamé al doctor. Todavía no lavé el carro y todavía no compré el regalo de Ana.")}${PARA}$`,
      "What counts: *ya* + the past, and *todavía no*.",
      { long: true },
    ),
    own(
      "U21.L08.a12",
      "G35",
      "*Mi domingo* (50–80 words): what you did last Sunday, in order.",
      "El domingo pasado me levanté tarde y desayuné con mi familia. Después caminamos al mercado y compramos fruta. En la tarde comí en casa de mi abuela y platicamos mucho. En la noche vi una película y me acosté temprano. Fue un domingo muy tranquilo.",
      `^${words(35)}${times(5, PRET)}${notCopy("El domingo pasado me levanté tarde y desayuné con mi familia. Después caminamos al mercado y compramos fruta. En la tarde comí en casa de mi abuela y platicamos mucho. En la noche vi una película y me acosté temprano. Fue un domingo muy tranquilo.")}${PARA}$`,
      "What counts: about 50 words, at least five past forms.",
      { long: true },
    ),
    wrapup("U21.L08.a13", ["You used Unit 21 in new situations: the regular preterite, time words, *ya / todavía no*, and accent marks that change the meaning.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 22, *Fui, hice, tuve*: the irregular past."]),
  ],
};

export const UNIT_21: Unit = {
  id: "U21",
  slug: "u21",
  number: 21,
  level: "a2",
  course: "A2.2",
  title: "¿Ya comiste?",
  english: "Have you eaten?",
  purpose:
    "The past opens: ayer, anoche, la semana pasada; the regular preterite of -ar, -er and -ir verbs; the accent mark that separates hablo from habló; and ya / todavía no, the Mexican way to ask about the recent past. Then Ana's Saturday and a Monday chat at the office.",
  note: "In Lesson 4 and the unit check's dictations, the accent mark counts. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
