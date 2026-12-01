// Unit 10 — Verbos, infinitivos y pronombres básicos (Course A1.1, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §4, Unidad 10 (U10.L01–L14).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// From this unit on, grammar evidence counts toward mastery (C05-M1), with
// the A1 standard (C7): correct use within the taught repertoire, in new but
// predictable situations. Regular verbs come before irregular ones; the
// irregulars are learned as forms with concrete uses (stem changes are A2).
// Listening steps that need a voice («oír…») are written as reading until
// reviewed clips exist; a few sentences carry a dictation version.
import { check, pick, say } from "../build";
import type { Lesson, OrderActivity, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_10_CONTENT_KEY = "sobremesa-lesson-content-u10";

const CARD = {
  yo: "preguntas-yo",
  tu: "preguntas-tu",
  usted: "preguntas-usted",
  elElla: "preguntas-el-ella",
  nosotros: "preguntas-nosotros",
  ustedes: "preguntas-ustedes",
  ellos: "preguntas-ellos",
  meLlamo: "basico-nombres-y-presentaciones-me-llamo",
  comoTeLlamas: "saludos-como-te-llamas",
  comoSeLlama: "basico-nombres-y-presentaciones-como-se-llama",
  comoEstas: "saludos-como-estas",
  comoEsta: "basico-como-estas-como-esta",
  deDondeEres: "saludos-de-donde-eres",
  adonde: "basico-palabras-para-preguntar-adonde",
  queHaces: "basico-preguntas-utiles-que-haces",
  puedoPasar: "frases-puedo-puedes-puedo-pasar",
  conPermiso: "basico-palabras-de-cortesia-con-permiso",
  claro: "basico-si-no-y-respuestas-claro",
  hablar: "verbos-accion-hablar",
  tomar: "basico-verbos-comunes-1-tomar",
  trabajar: "basico-verbos-comunes-2-trabajar",
  estudiar: "basico-verbos-comunes-2-estudiar",
  caminar: "verbos-accion-caminar",
  escuchar: "verbos-accion-escuchar",
  comer: "verbos-accion-comer",
  leer: "basico-verbos-comunes-2-leer",
  escribir: "basico-verbos-comunes-2-escribir",
  vivir: "basico-verbos-comunes-1-vivir",
  aprender: "basico-verbos-comunes-2-aprender",
  vender: "basico-verbos-comunes-2-vender",
  abrir: "basico-verbos-comunes-3-abrir",
  cocinar: "basico-verbos-comunes-3-cocinar",
  comprar: "basico-verbos-comunes-2-comprar",
  cantar: "basico-verbos-comunes-1-cantar",
  correr: "verbos-accion-correr",
  subir: "basico-verbos-comunes-1-subir",
  ser: "verbos-ser",
  estar: "verbos-estar",
  tener: "verbos-tener",
  ir: "verbos-ir",
  querer: "verbos-querer",
  poder: "verbos-poder",
  hacer: "verbos-hacer",
  maestro: "gente-maestro",
  doctor: "basico-salud-doctor",
  enfermera: "basico-salud-enfermera",
  estudiante: "gente-estudiante",
  mexicano: "v-mexicano",
  estadounidense: "v-estadounidense",
  canadiense: "v-canadiense",
  cansado: "sentimientos-cansado",
  contento: "basico-adjetivos-1-contento",
  ocupado: "basico-adjetivos-1-ocupado",
  enfermo: "basico-salud-enfermo",
  triste: "sentimientos-triste",
  espanol: "v-espanol",
  ingles: "v-ingles",
  tarea: "basico-escuela-tarea",
  jugo: "mercado-jugo",
  hermano: "gente-hermano",
  llave: "ciudad-llave",
} as const;

export const UNIT_10_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

/** Letters for a learner's own words in a pattern (names, places, things). */
const W = "[a-záéíóúñü'-]+";
const WORDS = `${W}( ${W})*`;
const STATE = "(muy |un poco )?(bien|mal|cansad[oa]|content[oa]|ocupad[oa]|enferm[oa]|triste|feliz)";

/** The same questions without their opening ¿ (or closing ?), accepted with a note. */
function signs(answers: string[]): NonNullable<TypeActivity["accepted"]> {
  const out: NonNullable<TypeActivity["accepted"]> = [];
  for (const a of answers) {
    if (!a.includes("¿")) continue;
    const feedback = `Right. Spanish questions open with *¿* and close with *?*: *${a}*`;
    for (const v of [a.replace(/¿/g, ""), a.replace(/\?/g, ""), a.replace(/[¿?]/g, "")]) {
      if (!answers.includes(v) && !out.some((o) => o.answer === v)) out.push({ answer: v, feedback, tag: "signos" });
    }
  }
  return out;
}

/** Write a form or a sentence without options (TS: counts for its concept). */
function write(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { ...extra, accepted: [...signs(answers), ...(extra.accepted ?? [])] });
}

/** Conjugate one verb for one person (TS). */
function form(id: string, concept: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, `*${verb}* (${english}), with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });
}

/** One's own sentence (OP), checked by a pattern; answers[0] is a model. */
function own(id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, [model], explanation, { step: 6, activityType: "OP", pattern, placeholder: "tu frase", ...extra });
}

/** A written turn in a scene (EC), checked by a pattern; answers[0] is a model. */
function turn(id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, [model], explanation, { step: 6, activityType: "EC", skill: "In", pattern, placeholder: "lo que escribes", ...extra });
}

function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

const wrapup = (id: string, learned: string[], comesBack: string[]) => ({ id, kind: "wrapup" as const, step: 7 as const, learned, comesBack });

const tuUsted = (feedback: string) => ({ feedback, tag: "tu-usted" });
const subjectVerb = (feedback: string) => ({ feedback, tag: "sujeto-verbo" });
const serEstar = (feedback: string) => ({ feedback, tag: "ser-estar" });
const irregular = (feedback: string) => ({ feedback, tag: "irregular-forma" });
const group = (feedback: string) => ({ feedback, tag: "terminacion-grupo" });
const agree = (feedback: string) => ({ feedback, tag: "concordancia-adj" });

// ---------------------------------------------------------------------------
// U10.L01

const L01: Lesson = {
  id: "U10.L01",
  slug: "u10-l01",
  title: "Yo, tú, usted, él, ella",
  profile: "GR",
  minutes: "7–9",
  objective: "Choose the right word for I, you, he and she, and choose between tú and usted in everyday situations in Mexico.",
  version: "1",
  after: ["U09.L08"],
  activities: [
    {
      id: "U10.L01.a01",
      kind: "explain",
      step: 1,
      title: "Who: yo, tú, usted, él, ella",
      concepts: ["G05", "P02"],
      blocks: [
        {
          kind: "text",
          text: "These words say *who*: *yo* “I”, *tú* “you”, *usted* “you”, *él* “he”, *ella* “she”. Spanish has two words for “you” when you talk to one person. In Mexico, use *usted* with adults you don't know, older people, and people who serve you or whom you serve (a doctor, a receptionist, a customer). Use *tú* with friends, family, children, and people your age in relaxed settings. If you're not sure, start with *usted*: people will tell you if they prefer *tú*.",
        },
        {
          kind: "dialogue",
          lines: [
            { who: "Amiga", es: "Hola, ¿cómo estás?", en: "Hi, how are you?" },
            { who: "Tú", es: "Bien, ¿y tú?", en: "Fine, and you?" },
            { who: "Tú", es: "Buenos días, señora. ¿Cómo está usted?", en: "Good morning. How are you? (to an older neighbour)" },
            { who: "Vecina", es: "Bien, gracias. ¿Y usted?", en: "Fine, thanks. And you?" },
          ],
        },
        { kind: "text", text: "*Usted* means “you”, but it takes the same verb form as *él* and *ella*: *¿Cómo está usted?*, *¿Cómo está ella?*, but *¿Cómo estás (tú)?*. That's the difference you've seen since Unit 6." },
        { kind: "examples", items: [{ es: "Él es Luis.", en: "This is Luis." }, { es: "Ella es Lupe.", en: "This is Lupe." }] },
        {
          kind: "note",
          text: "*Tú* and *él* take an accent mark when they mean “you” and “he” (*tu* and *el* are other words). *Yo* takes a small letter inside a sentence, unlike English “I”. *Usted* is written *Ud.* for short. There's no word for “it”: *Es grande*, “It's big”. In some Mexican families and regions, children say *usted* to their parents: good to know, not the usual pattern.",
        },
      ],
    },
    pick("U10.L01.a02", "P02", "A girl of about eight in the park drops her ball. Talking to her: *tú* or *usted*?", ["tú", "usted"], 0, "Children: *tú*.", { wrong: { 1: tuUsted("With children, *tú*.") } }),
    pick("U10.L01.a03", "P02", "A man you don't know asks you for directions. *Tú* or *usted*?", ["usted", "tú"], 0, "An adult you don't know: *usted*.", { wrong: { 1: tuUsted("An adult you don't know: start with *usted*.") } }),
    check("U10.L01.a04", "P02", "The waiter at a restaurant:", ["usted", "tú"], 0, "People who serve you: *usted*.", { wrong: { 1: tuUsted("People who serve you, and whom you serve: *usted*.") } }),
    check("U10.L01.a05", "P02", "Your brother:", ["usted", "tú"], 1, "Family: *tú*.", { wrong: { 0: tuUsted("With family, *tú* (a few families use *usted* with parents, not with brothers).") } }),
    pick(
      "U10.L01.a06",
      "P02",
      "You say *usted* to the doctor at the clinic. Why?",
      ["She's an adult you don't know well, and she's serving you", "She's a woman", "She's younger than you"],
      0,
      "*Usted* depends on the relationship, not on whether the person is a man or a woman.",
    ),
    pick("U10.L01.a07", "G05", "*Luis* → which word?", ["él", "ella", "usted"], 0, "One man: *él*."),
    write("U10.L01.a08", "G05", "Talking about Lupe: *escribe* the word for “she”.", ["ella"], "*ella*: *Ella es Lupe.*", { placeholder: "she" }),
    write("U10.L01.a09", "G05", "Talking about Mr. Ramírez: *escribe* the word for “he”.", ["él"], "*él*, with the accent mark: *el* without it is “the”.", {
      wrong: [{ answer: "el", feedback: "“He” takes the accent mark: *él*. *el* is “the”.", tag: "tilde-el" }],
      placeholder: "he",
    }),
    write("U10.L01.a10", "G05", "Talking to your friend Diego: *escribe* the word for “you”.", ["tú"], "*tú*, with the mark: *tu* without it is “your”.", {
      wrong: [
        { answer: "tu", feedback: "“You” takes the accent mark: *tú*. *tu* is “your”.", tag: "tilde-tu" },
        { answer: "usted", ...tuUsted("A friend: *tú*.") },
      ],
      placeholder: "you",
    }),
    write("U10.L01.a11", "P02", "Ask your son's new teacher (an adult you don't know well) how she is.", ["¿Cómo está usted?", "¿Cómo está?"], "*¿Cómo está usted?*: *usted* takes the *está* form.", {
      wrong: [
        { answer: "¿Cómo estás?", ...tuUsted("With a teacher you don't know well, *usted*: *¿Cómo está usted?*") },
        { answer: "¿Cómo estás, usted?", ...tuUsted("*Usted* goes with *está*: *¿Cómo está usted?*") },
        { answer: "¿Cómo estás usted?", ...tuUsted("*Usted* goes with *está*: *¿Cómo está usted?*") },
      ],
      placeholder: "¿Cómo…?",
    }),
    write("U10.L01.a12", "P02", "Ask Pablo, a classmate your age in a relaxed class, how he is.", ["¿Cómo estás?", "¿Cómo estás tú?"], "*¿Cómo estás?*: *tú* with someone your age, relaxed.", {
      wrong: [{ answer: "¿Cómo está usted?", ...tuUsted("Not wrong Spanish, but with a classmate your age it sounds distant: *¿Cómo estás?*") }],
      placeholder: "¿Cómo…?",
    }),
    turn(
      "U10.L01.a13",
      "P02",
      "10 a.m., at a doctor's office. Greet the receptionist and ask how she is.",
      "Buenos días, señora. ¿Cómo está usted?",
      `^(hola[.,!]? )?buenos d[ií]as(,? (señora|señorita))?[.,!]? ¿?c[oó]mo est[aá]( usted)?\\??$`,
      "*Buenos días. ¿Cómo está usted?*: *usted* at a reception desk.",
      {
        wrong: [
          { answer: "Buenos días, ¿cómo estás?", ...tuUsted("At a reception desk, *usted*: *¿Cómo está usted?*") },
          { answer: "Hola, ¿cómo estás?", ...tuUsted("At a reception desk, *usted*: *Buenos días. ¿Cómo está usted?*") },
        ],
      },
    ),
    turn(
      "U10.L01.a14",
      "P02",
      "That evening, at the cooking class. Greet Pablo (your age) and ask how he is.",
      "Hola, Pablo. ¿Cómo estás?",
      `^(hola|buenas tardes|buenas noches|buenas)(,? pablo)?[.,!]? ¿?c[oó]mo est[aá]s( t[uú])?\\??$`,
      "*Hola, Pablo. ¿Cómo estás?*: *tú* between classmates your age.",
      { wrong: [{ answer: "Hola, Pablo. ¿Cómo está usted?", ...tuUsted("With a classmate your age, *tú*: *¿Cómo estás?*") }] },
    ),
    wrapup("U10.L01.a15", ["*yo, tú, usted, él, ella*.", "*Usted* for adults you don't know, older people, and service; *tú* for friends, family, children.", "*Usted* takes the *él/ella* form: *¿Cómo está usted?*"], ["Next: *nosotros, ustedes, ellos, ellas*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L02

const L02: Lesson = {
  id: "U10.L02",
  slug: "u10-l02",
  title: "Nosotros, ustedes, ellos, ellas",
  profile: "GR",
  minutes: "7–9",
  objective: "Use we, you (plural) and they, with ustedes as the plural you for everyone in Mexico, and recognize vosotros.",
  version: "1",
  after: ["U10.L01"],
  activities: [
    {
      id: "U10.L02.a01",
      kind: "explain",
      step: 1,
      title: "More than one person",
      concepts: ["G05", "P02"],
      blocks: [
        {
          kind: "text",
          text: "*Nosotros* “we” (*nosotras* if everyone in the group is female), *ustedes* “you” (more than one person), *ellos* “they” (*ellas* if everyone is female). A group of men and women uses the masculine form: *nosotros, ellos*.",
        },
        {
          kind: "examples",
          items: [
            { es: "Luis y yo → nosotros", en: "Luis and I" },
            { es: "Ana y yo → nosotras", en: "Ana and I (said by a woman; said by a man: nosotros)" },
            { es: "Ana y Luis → ellos", en: "Ana and Luis" },
            { es: "la mamá y la hija → ellas", en: "the mom and the daughter" },
          ],
        },
        { kind: "text", text: "In Mexico, *ustedes* is the plural for everyone: your friends, your children, your customers. There's no separate friendly plural. Like *usted*, it takes the *ellos/ellas* form: *¿Cómo están ustedes?*" },
        { kind: "note", text: "In Spain, people also say *vosotros/vosotras* to friends (*¿Y vosotros?*). You may see it in films or books from Spain. Recognize it; you don't need to use it. *Ustedes* is written *Uds.* for short." },
      ],
    },
    pick("U10.L02.a02", "G05", "*Ana y Luis* →", ["ellos", "ellas", "nosotros"], 0, "A mixed group: *ellos*.", {
      wrong: { 1: { feedback: "A group of men and women: *ellos*.", tag: "grupo-mixto" }, 2: { feedback: "*Nosotros* is “we”. Ana and Luis are “they”.", tag: "persona" } },
    }),
    check("U10.L02.a03", "G05", "*Dos niñas* →", ["ellas", "ellos"], 0, "All female: *ellas*."),
    check("U10.L02.a04", "G05", "*Luis y yo* →", ["nosotros", "ustedes", "ellos"], 0, "You're in the group: *nosotros*.", {
      wrong: { 1: { feedback: "*Ustedes* is “you”. With *yo* in the group: *nosotros*.", tag: "persona" } },
    }),
    pick("U10.L02.a05", "P02", "In Mexico, talking to a group of your friends, “you” is…", ["ustedes", "vosotros"], 0, "*Ustedes*: for every group in Mexico.", {
      wrong: { 1: { feedback: "*Vosotros* is Spain. In Mexico, *ustedes* for everyone.", tag: "vosotros" } },
    }),
    pick("U10.L02.a06", "G05", "In a film from Spain: *¿Y vosotros?* means…", ["And you (all)?", "And we?", "And they?"], 0, "*Vosotros*: Spain's friendly plural “you”."),
    build("U10.L02.a07", "P02", "Build the question for a group: “How are you?”", ["¿Cómo", "están", "ustedes?"], "*¿Cómo están ustedes?*: *ustedes* takes the *están* form."),
    write("U10.L02.a08", "G05", "Your grandfather and your grandmother: *escribe* the word for “they”.", ["ellos"], "A man and a woman together: *ellos*.", {
      wrong: [{ answer: "ellas", feedback: "A mixed group uses the masculine: *ellos*.", tag: "grupo-mixto" }],
      placeholder: "they",
    }),
    write("U10.L02.a09", "G05", "Your mom and your sister: *escribe* the word for “they”.", ["ellas"], "All female: *ellas*.", {
      wrong: [{ answer: "ellos", feedback: "Everyone in the group is female: *ellas*.", tag: "grupo-mixto" }],
      placeholder: "they",
    }),
    write("U10.L02.a10", "G05", "Lupe talks about herself and her daughter: “my daughter and I”. *Escribe* Lupe's word for “we”.", ["nosotras"], "Two women: *nosotras*.", {
      wrong: [{ answer: "nosotros", feedback: "Lupe and her daughter are both female: *nosotras*.", tag: "grupo-mixto" }],
      placeholder: "we",
    }),
    write("U10.L02.a11", "G05", "You and your brother, talking about yourselves: *escribe* the word for “we”.", ["nosotros"], "*nosotros*: “we”.", {
      wrong: [{ answer: "ustedes", feedback: "*Ustedes* is “you”. “We” is *nosotros*.", tag: "ustedes-plural" }],
      placeholder: "we",
    }),
    write("U10.L02.a12", "P02", "Ask two older neighbours how they are.", ["¿Cómo están ustedes?", "¿Cómo están?"], "*¿Cómo están ustedes?*: the same plural for everyone.", {
      pattern: `^((buenos d[ií]as|buenas tardes|buenas noches|hola)[.,!]? )?¿?c[oó]mo est[aá]n( ustedes)?\\??$`,
      wrong: [
        { answer: "¿Cómo está usted?", feedback: "Two people: *ustedes*, *¿Cómo están ustedes?*", tag: "ustedes-plural" },
        { answer: "¿Cómo estáis?", feedback: "That's Spain. In Mexico: *¿Cómo están ustedes?*", tag: "vosotros" },
      ],
      placeholder: "¿Cómo…?",
    }),
    turn(
      "U10.L02.a13",
      "P02",
      "Write to your family's group chat: say hi and ask how everyone is.",
      "Hola, familia. ¿Cómo están?",
      `^(hola|buenos d[ií]as|buenas tardes|buenas noches)(,? (familia|a todos))?[.,!]? ¿?c[oó]mo est[aá]n( ustedes)?\\??$`,
      "*Hola, ¿cómo están?*: family, but more than one, so *ustedes*.",
      { wrong: [{ answer: "Hola, ¿cómo estáis?", feedback: "That's Spain. In Mexico: *¿Cómo están?*", tag: "vosotros" }, { answer: "Hola, ¿cómo estás?", feedback: "More than one person: *¿Cómo están?*", tag: "ustedes-plural" }] },
    ),
    turn(
      "U10.L02.a14",
      "P02",
      "4 p.m. Two customers walk into the shop where you work. Greet them and ask how they are.",
      "Buenas tardes. ¿Cómo están ustedes?",
      `^buenas tardes[.,!]? ¿?c[oó]mo est[aá]n( ustedes)?\\??$`,
      "*Buenas tardes. ¿Cómo están ustedes?*: the same *ustedes* as with your family; the greeting changes.",
      { wrong: [{ answer: "Buenas tardes. ¿Cómo está usted?", feedback: "Two customers: *¿Cómo están ustedes?*", tag: "ustedes-plural" }] },
    ),
    wrapup("U10.L02.a15", ["*nosotros/nosotras, ustedes, ellos/ellas*; a mixed group uses the masculine.", "In Mexico, *ustedes* for every group; *vosotros* is Spain."], ["Next: *me llamo, te llamas, se llama*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L03

const L03: Lesson = {
  id: "U10.L03",
  slug: "u10-l03",
  title: "Me llamo, te llamas, se llama",
  profile: "GR",
  minutes: "7–9",
  objective: "Ask and say your name and other people's, with tú, with usted and about someone else, knowing what each part does.",
  version: "1",
  after: ["U10.L02"],
  activities: [
    {
      id: "U10.L03.a01",
      kind: "explain",
      step: 1,
      title: "Opening up *Me llamo*",
      concepts: ["G119", CARD.meLlamo],
      blocks: [
        {
          kind: "text",
          text: "You've used *Me llamo…* since Unit 1. Let's open it. *Llamar* means “to call”. *Me llamo Ana* is literally “I call myself Ana”. The small word changes with the person: *me* (*yo*), *te* (*tú*), *se* (*usted, él, ella*). And the verb ending changes too: *llamo, llamas, llama*.",
        },
        {
          kind: "examples",
          items: [
            { es: "(yo) me llamo", en: "my name is" },
            { es: "(tú) te llamas", en: "your name is (tú)" },
            { es: "(usted, él, ella) se llama", en: "your name is (usted) / his, her name is" },
            { es: "nos llamamos · se llaman", en: "to recognize: our names are · their names are" },
          ],
        },
        { kind: "text", text: "That's why the question is *¿Cómo te llamas?*, literally “How do you call yourself?”, with *cómo*, not *qué*. With *usted*, *se llama* also works for *él* and *ella*, so people often add *usted*: *¿Cómo se llama usted?*" },
        {
          kind: "dialogue",
          lines: [
            { who: "Sofía", es: "¿Cómo te llamas?", en: "What's your name?" },
            { who: "Diego", es: "Me llamo Diego. ¿Y tú?", en: "I'm Diego. And you?" },
            { who: "Sofía", es: "Me llamo Sofía.", en: "I'm Sofía." },
          ],
        },
        { kind: "note", text: "Also correct: *Mi nombre es…* (more formal) and *Soy Ana* (relaxed introductions). *El perro se llama Chato*: pets have names too." },
      ],
    },
    pick("U10.L03.a02", "G119", "*¿Cómo te llamas?* You're talking to…", ["someone you call tú", "someone you call usted"], 0, "*te*: the *tú* form."),
    check("U10.L03.a03", "G119", "To an older woman: *¿Cómo ___ llama usted?*", ["se", "te", "me"], 0, "*usted* → *se llama*.", { wrong: { 1: tuUsted("*te* goes with *tú*. With *usted*: *se llama*.") } }),
    check("U10.L03.a04", "G119", "*Yo ___ llamo Ana.*", ["me", "mi", "se"], 0, "*yo* → *me llamo*.", { wrong: { 1: { feedback: "*mi* is “my”. With *yo*: *me llamo*.", tag: "me-mi" } } }),
    build("U10.L03.a05", "G119", "Build the question for a child: “What's your name?”", ["¿Cómo", "te", "llamas?"], "*¿Cómo te llamas?*"),
    pick("U10.L03.a06", "G119", "*—¿Cómo se llama usted?* The best answer:", ["Me llamo Rosa Martínez.", "Te llamas Rosa.", "Se llama usted Rosa."], 0, "About yourself: *me llamo*."),
    write("U10.L03.a07", "G119", "At a neighbourhood workshop, ask a child his name.", ["¿Cómo te llamas?", "¿Cómo te llamas tú?"], "*¿Cómo te llamas?*: *tú* with a child.", {
      wrong: [
        { answer: "¿Qué te llamas?", feedback: "Spanish asks *how* you call yourself: *¿Cómo te llamas?*", tag: "como-que" },
        { answer: "¿Cómo se llama usted?", ...tuUsted("With a child, *tú*: *¿Cómo te llamas?*") },
      ],
      placeholder: "¿Cómo…?",
    }),
    write("U10.L03.a08", "G119", "Ask an older gentleman his name.", ["¿Cómo se llama usted?", "¿Cómo se llama?"], "*¿Cómo se llama usted?*", {
      wrong: [
        { answer: "¿Cómo te llamas?", ...tuUsted("An older man you don't know: *usted*, *¿Cómo se llama usted?*") },
        { answer: "¿Cómo te llama usted?", ...tuUsted("*usted* goes with *se llama*: *¿Cómo se llama usted?*") },
      ],
      placeholder: "¿Cómo…?",
    }),
    write("U10.L03.a09", "G119", "Ask the new receptionist at the bank her name.", ["¿Cómo se llama usted?", "¿Cómo se llama?"], "*¿Cómo se llama usted?*: *usted* at a desk.", {
      wrong: [{ answer: "¿Cómo te llamas?", ...tuUsted("At a bank desk, *usted*: *¿Cómo se llama usted?*") }],
      placeholder: "¿Cómo…?",
    }),
    own("U10.L03.a10", "G119", "A photo of a woman: her name is Lupe. Say what she's called, with *se llama*.", "Ella se llama Lupe.", `^(ella )?se llama lupe$`, "*Ella se llama Lupe.*", {
      wrong: [{ answer: "Ella llama Lupe.", feedback: "Keep the *se*: *Ella se llama Lupe.*", tag: "llamarse-se" }, { answer: "Ella se llamas Lupe.", ...subjectVerb("*ella* → *se llama*.") }],
      placeholder: "Ella…",
    }),
    own("U10.L03.a11", "G119", "Next to her, a man: his name is Diego.", "Él se llama Diego.", `^(él |el )?se llama diego$`, "*Él se llama Diego.*", {
      wrong: [{ answer: "Él llama Diego.", feedback: "Keep the *se*: *Él se llama Diego.*", tag: "llamarse-se" }],
      placeholder: "Él…",
    }),
    write("U10.L03.a12", "G119", "Fix it: *Me llamo es Ana.*", ["Me llamo Ana.", "Mi nombre es Ana."], "Either *Me llamo Ana* or *Mi nombre es Ana*: not both at once.", {
      wrong: [{ answer: "Me llamo es Ana.", feedback: "Two ways mixed: *Me llamo Ana* or *Mi nombre es Ana*.", tag: "me-llamo-es" }],
      placeholder: "Me llamo…",
    }),
    turn(
      "U10.L03.a13",
      "G119",
      "First day at a community workshop. The coordinator asks your name. Answer with your name and ask hers.",
      "Me llamo Sam. ¿Y usted?",
      `^((buenos d[ií]as|buenas tardes|hola)[.,!]? )?(me llamo|soy|mi nombre es) ${WORDS}[.,!]? (mucho gusto[.,!]? )?(¿?y usted\\??|¿?c[oó]mo se llama( usted)?\\??)$`,
      "*Me llamo… ¿Y usted?* or *¿Cómo se llama usted?*: *usted* with the coordinator.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Coordinadora", es: "Buenas tardes. ¿Cómo se llama usted?", en: "Good afternoon. What's your name?" }] },
        wrong: [{ answer: "Me llamo Sam. ¿Y tú?", ...tuUsted("The coordinator used *usted*; answer with *¿Y usted?*") }],
      },
    ),
    turn(
      "U10.L03.a14",
      "G119",
      "Then a classmate your age asks your name. Answer and ask his, with *tú*.",
      "Me llamo Sam. ¿Y tú?",
      `^(hola[.,!]? )?(me llamo|soy|mi nombre es) ${WORDS}[.,!]? (¿?y t[uú]\\??|¿?c[oó]mo te llamas( t[uú])?\\??)$`,
      "*Me llamo… ¿Y tú?* or *¿Cómo te llamas?*",
      { scene: { kind: "dialogue", lines: [{ who: "Toño", es: "Hola, ¿cómo te llamas?", en: "Hi, what's your name?" }] } },
    ),
    {
      id: "U10.L03.a15",
      kind: "spell",
      step: 6,
      activityType: "EC",
      concept: "F02",
      direction: "productiva",
      skill: "In",
      prompt: "The coordinator writes the list: *¿Cómo se escribe?* Write your first name, then spell it with Spanish letter names, separated by commas.",
      explanation: "Spanish letter names, letter by letter, as in Unit 1.",
    },
    wrapup("U10.L03.a16", ["*me llamo, te llamas, se llama*: the small word and the ending both change.", "*¿Cómo te llamas?* (tú), *¿Cómo se llama usted?* (usted)."], ["Next: what a verb is made of: stem and ending."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L04

const L04: Lesson = {
  id: "U10.L04",
  slug: "u10-l04",
  title: "Infinitivo, raíz y terminación",
  profile: "GR",
  minutes: "6–8",
  objective: "Split a verb into stem and ending, say its group (-ar, -er, -ir), and recognize the infinitive as the dictionary form.",
  version: "1",
  after: ["U10.L03"],
  activities: [
    {
      id: "U10.L04.a01",
      kind: "explain",
      step: 1,
      title: "Stem + ending",
      concepts: ["G115"],
      blocks: [
        {
          kind: "text",
          text: "In Unit 7 you saw that the dictionary lists verbs in a form ending in *-ar, -er* or *-ir*. That form is called the *infinitivo* (infinitive): *hablar*, “to speak”. Every infinitive has two parts: the *raíz* (stem), *habl-*, which carries the meaning, and the *terminación* (ending), *-ar*, which you'll change to show who does the action.",
        },
        {
          kind: "examples",
          items: [
            { es: "tom-ar · trabaj-ar · estudi-ar · camin-ar · habl-ar · escuch-ar", en: "-ar: the biggest group" },
            { es: "com-er · beb-er · le-er", en: "-er" },
            { es: "escrib-ir · viv-ir · dorm-ir", en: "-ir" },
          ],
        },
        { kind: "text", text: "The stem is everything before the last two letters: *estudi-ar*, *le-er*. The group matters because each group has its own endings. English puts “to” outside (*to speak*); Spanish puts it inside the ending." },
        { kind: "note", text: "Most verbs keep their stem. A few very common ones change it (*dormir* → *duermo*); you'll learn those as you meet them. New verbs to try: *cocinar* (to cook), *comprar* (to buy), *vender* (to sell), *abrir* (to open)." },
      ],
    },
    check("U10.L04.a02", "G115", "*cocinar* (to cook) splits as…", ["cocin- + -ar", "coci- + -nar", "co- + -cinar"], 0, "The last two letters are the ending: *cocin-ar*.", {
      wrong: { 1: { feedback: "The ending is the last two letters: *cocin- + -ar*.", tag: "raiz-corte" }, 2: { feedback: "The ending is the last two letters: *cocin- + -ar*.", tag: "raiz-corte" } },
    }),
    check("U10.L04.a03", "G115", "*estudiar* splits as…", ["estudi- + -ar", "estud- + -iar"], 0, "*estudi-ar*: the *i* belongs to the stem.", { wrong: { 1: { feedback: "Only the last two letters: *estudi- + -ar*.", tag: "raiz-corte" } } }),
    check("U10.L04.a04", "G115", "*leer* splits as…", ["le- + -er", "l- + -eer"], 0, "*le-er*: a two-letter stem.", { wrong: { 1: { feedback: "Only the last two letters: *le- + -er*.", tag: "raiz-corte" } } }),
    pick("U10.L04.a05", "G115", "Which group is *vivir*?", ["-ir", "-er", "-ar"], 0, "*viv-ir*."),
    pick("U10.L04.a06", "G115", "Which group is *vender* (to sell)?", ["-er", "-ir", "-ar"], 0, "*vend-er*."),
    pick("U10.L04.a07", "G115", "Is *hablar* how you say “I speak”?", ["No: it's the infinitive, the dictionary form", "Yes"], 0, "The infinitive names the action; the next lessons change the ending for each person."),
    write("U10.L04.a08", "G115", "*comprar* (to buy): *escribe* the stem.", ["compr-", "compr"], "*compr-ar*: the stem is *compr-*.", {
      wrong: [{ answer: "com-", feedback: "Everything before the last two letters: *compr-*.", tag: "raiz-corte" }, { answer: "comp-", feedback: "Everything before the last two letters: *compr-*.", tag: "raiz-corte" }],
      placeholder: "the stem",
    }),
    write("U10.L04.a09", "G115", "*abrir* (to open): *escribe* the ending.", ["-ir", "ir"], "*abr-ir*: the ending is *-ir*.", { placeholder: "the ending" }),
    write("U10.L04.a10", "G115", "*vender* (to sell): *escribe* the stem.", ["vend-", "vend"], "*vend-er*.", { placeholder: "the stem" }),
    write("U10.L04.a11", "G115", "*escuchar*: *escribe* the stem.", ["escuch-", "escuch"], "*escuch-ar*.", { placeholder: "the stem" }),
    write("U10.L04.a12", "G115", "To sell: the stem is *vend-*, the group is *-er*. *Escribe* the infinitive.", ["vender"], "*vend- + -er = vender*.", { placeholder: "the infinitive" }),
    write("U10.L04.a13", "G115", "To open: the stem is *abr-*, the group is *-ir*. *Escribe* the infinitive.", ["abrir"], "*abr- + -ir = abrir*.", { placeholder: "the infinitive" }),
    write("U10.L04.a14", "G115", "To buy: the stem is *compr-*, the group is *-ar*. *Escribe* the infinitive.", ["comprar"], "*compr- + -ar = comprar*.", { placeholder: "the infinitive" }),
    wrapup("U10.L04.a15", ["Infinitive = stem + ending: *habl-ar, com-er, viv-ir*.", "Three groups: *-ar, -er, -ir*."], ["Next: the stem gets endings that say who: *hablo, hablas, habla*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L05

const L05: Lesson = {
  id: "U10.L05",
  slug: "u10-l05",
  title: "Hablo, hablas, habla",
  profile: "GR",
  minutes: "8–10",
  objective: "Conjugate regular -ar verbs in the present for yo, tú and usted/él/ella, and say what you do.",
  version: "1",
  after: ["U10.L04"],
  activities: [
    {
      id: "U10.L05.a01",
      kind: "explain",
      step: 1,
      title: "An ending that says who",
      concepts: ["G11", CARD.hablar],
      blocks: [
        {
          kind: "dialogue",
          lines: [
            { who: "Marco", es: "¿Hablas inglés?", en: "Do you speak English?" },
            { who: "Tú", es: "Sí, hablo inglés. ¿Y usted?", en: "Yes, I speak English. And you?" },
            { who: "Marco", es: "Hablo español.", en: "I speak Spanish." },
          ],
        },
        { kind: "text", text: "Take the stem (*habl-*) and add an ending that shows who: *-o* for *yo*, *-as* for *tú*, *-a* for *usted, él* and *ella*. Changing the ending like this is called *conjugar* (conjugating)." },
        {
          kind: "examples",
          items: [
            { es: "(yo) hablo", en: "I speak" },
            { es: "(tú) hablas", en: "you speak" },
            { es: "(usted, él, ella) habla", en: "you speak / he, she speaks" },
          ],
        },
        { kind: "text", text: "The Spanish present covers “I speak”, “I'm speaking” and “I do speak”: *Hablo español*. Questions don't need “do”: *¿Hablas español?* It also works for what's happening soon: *Mañana trabajo*." },
        {
          kind: "note",
          text: "Languages take a small letter: *español, inglés*. *hablo* (stress on HA) is “I speak”; *habló*, with the mark, is a past form you'll meet later. In Mexico, for drinks people usually say *tomar*: *Tomo café*. *Beber* is understood and less common in conversation.",
        },
      ],
    },
    pick("U10.L05.a02", "G11", "*hablas*: who?", ["tú", "yo", "usted"], 0, "*-as* → *tú*."),
    pick("U10.L05.a03", "G11", "*trabaja*: who?", ["usted, él or ella", "yo", "tú"], 0, "*-a* → *usted, él, ella*."),
    check("U10.L05.a04", "G11", "*Yo ___ español.*", ["hablo", "habla", "hablar"], 0, "*yo* → *-o*: *hablo*.", {
      wrong: { 1: subjectVerb("*habla* is *usted/él/ella*. *yo* → *hablo*."), 2: { feedback: "*hablar* is the dictionary form. *yo* → *hablo*.", tag: "infinitivo" } },
    }),
    form("U10.L05.a05", "G11", "tomar", "to take, to drink", "yo", "tomo", "*tom- + -o = tomo*.", {
      wrong: [{ answer: "tomar", feedback: "That's the infinitive. *yo* → *tomo*.", tag: "infinitivo" }, { answer: "toma", ...subjectVerb("*toma* is *usted/él/ella*. *yo* → *tomo*.") }],
    }),
    form("U10.L05.a06", "G11", "estudiar", "to study", "tú", "estudias", "*estudi- + -as = estudias*.", { wrong: [{ answer: "estudia", ...subjectVerb("*tú* → *-as*: *estudias*.") }] }),
    form("U10.L05.a07", "G11", "caminar", "to walk", "ella", "camina", "*camin- + -a = camina*."),
    form("U10.L05.a08", "G11", "cocinar", "to cook, a new verb", "yo", "cocino", "Same pattern with a new verb: *cocino*."),
    form("U10.L05.a09", "G11", "comprar", "to buy, a new verb", "usted", "compra", "*usted* → *-a*: *compra*.", { wrong: [{ answer: "compras", ...tuUsted("*usted* takes the *él/ella* form: *compra*.") }] }),
    write("U10.L05.a10", "G11", "“I speak English.” *Escribe* it in Spanish.", ["Hablo inglés.", "Yo hablo inglés."], "*Hablo inglés*: the ending already says “I”.", {
      wrong: [
        { answer: "Yo hablar inglés.", feedback: "Change the ending: *Hablo inglés.*", tag: "infinitivo" },
        { answer: "Soy hablo inglés.", feedback: "One verb is enough: *Hablo inglés* covers “I'm speaking”.", tag: "calco-progresivo" },
        { answer: "Estoy hablo inglés.", feedback: "One verb is enough: *Hablo inglés*.", tag: "calco-progresivo" },
      ],
      placeholder: "Hablo…",
    }),
    write("U10.L05.a11", "G11", "Ask your friend: “Do you speak Spanish?”", ["¿Hablas español?", "¿Tú hablas español?", "¿Hablas tú español?", "¿Hablas español tú?"], "*¿Hablas español?*: no “do” in Spanish.", {
      wrong: [{ answer: "¿Habla español?", ...tuUsted("A friend: *tú*, *¿Hablas español?*") }],
      placeholder: "¿…?",
    }),
    own("U10.L05.a12", "G11", "Where do you work or study? *Escribe* one sentence with *Trabajo en…* or *Estudio en…*", "Trabajo en un banco.", `^(yo )?(trabajo|estudio) en ${WORDS}$`, "*Trabajo en…* / *Estudio en…*: the *-o* says “I”.", {
      wrong: [{ answer: "Yo trabajar en un banco.", feedback: "*yo* → *trabajo*.", tag: "infinitivo" }],
      placeholder: "Trabajo en…",
    }),
    own("U10.L05.a13", "G11", "What do you drink in the morning? *Escribe* it with *Tomo…*", "Tomo café con leche.", `^((en la mañana|por la mañana|en las mañanas) )?(yo )?tomo ${WORDS}$`, "*Tomo…*: in Mexico, *tomar* for drinks.", { placeholder: "Tomo…" }),
    turn(
      "U10.L05.a14",
      "G11",
      "At a language exchange, a new partner writes to you. Answer both questions.",
      "Sí, hablo español. Trabajo y estudio.",
      `^((s[ií]|un poco)[.,!]? )?(yo )?hablo (un poco de )?(espa[ñn]ol|ingl[eé]s)( y (espa[ñn]ol|ingl[eé]s))?( un poco)?[.,!]? (y )?(yo )?(trabajo|estudio|trabajo y estudio|estudio y trabajo)( en ${WORDS})?$`,
      "*Sí, hablo español. Trabajo…* / *Estudio…*",
      { scene: { kind: "dialogue", lines: [{ who: "Marco", es: "¡Hola! ¿Hablas español? ¿Trabajas o estudias?", en: "Hi! Do you speak Spanish? Do you work or study?" }] } },
    ),
    turn(
      "U10.L05.a15",
      "G11",
      "Now ask Marco the same two questions, with *tú*.",
      "¿Hablas inglés? ¿Trabajas o estudias?",
      `^(y t[uú][.,]? )?¿?(y t[uú][.,]? )?hablas (espa[ñn]ol|ingl[eé]s)( t[uú])?\\??[.,]? ¿?(trabajas o estudias|estudias o trabajas)( t[uú])?\\??$`,
      "*¿Hablas inglés? ¿Trabajas o estudias?*: *-as* for *tú*.",
      { wrong: [{ answer: "¿Habla inglés? ¿Trabaja o estudia?", ...tuUsted("Marco is a partner your age who used *tú*: *¿Hablas…? ¿Trabajas…?*") }] },
    ),
    wrapup("U10.L05.a16", ["Stem + *-o, -as, -a*: *hablo, hablas, habla*.", "One present for “I speak” and “I'm speaking”; no “do” in questions."], ["Next: *hablamos, hablan*, and sentences without *yo* or *tú*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L06

const GROUP_CHAT = ["Hola a todos:", "Trabajamos el sábado en la escuela.", "¿Ustedes caminan al parque el domingo?", "Lupe cocina tacos para todos."];

const L06: Lesson = {
  id: "U10.L06",
  slug: "u10-l06",
  title: "Hablamos, hablan: la terminación dice quién",
  profile: "GR",
  minutes: "8–10",
  objective: "Conjugate -ar verbs in the plural, make the verb match its subject, and tell who does the action when the subject isn't said.",
  version: "1",
  after: ["U10.L05"],
  activities: [
    {
      id: "U10.L06.a01",
      kind: "explain",
      step: 1,
      title: "The whole table, and who's missing",
      concepts: ["G11", "G05"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "(yo) hablo", en: "I" },
            { es: "(tú) hablas", en: "you" },
            { es: "(usted, él, ella) habla", en: "you / he / she" },
            { es: "(nosotros, nosotras) hablamos", en: "we" },
            { es: "(ustedes, ellos, ellas) hablan", en: "you all / they" },
          ],
        },
        {
          kind: "text",
          text: "The person who does the action is the *sujeto* (subject), and the verb matches it. The ending already tells you who, so Spanish often leaves out *yo, tú, nosotros*: *Hablo español* is a complete sentence. People say the pronoun to contrast or to be clear: *Yo trabajo y ella estudia.* With *usted, él* and *ella*, which share an ending, a name or pronoun helps: *¿Usted habla inglés?*",
        },
        { kind: "text", text: "Saying the pronoun every time isn't wrong; it just sounds insistent. Two people → plural: *Ana y Luis trabajan*. *La familia* and *la gente* are one word, singular: *La familia trabaja. La gente camina.*" },
        { kind: "note", text: "In Spain, *vosotros habláis* (to recognize only). *Hablamos* takes no accent mark." },
      ],
    },
    pick("U10.L06.a02", "G05", "*Hablamos inglés.* Who?", ["nosotros", "ellos", "ustedes"], 0, "*-amos* → *nosotros*."),
    check("U10.L06.a03", "G11", "*Ana y yo ___ café.*", ["tomamos", "toman", "tomo"], 0, "*Ana y yo* = *nosotras/nosotros* → *tomamos*.", {
      wrong: { 1: subjectVerb("With *yo* in the group: *nosotros* → *tomamos*."), 2: subjectVerb("Two people: *tomamos*.") },
    }),
    check("U10.L06.a04", "G11", "*La familia ___ en el mercado.*", ["trabaja", "trabajan"], 0, "*La familia* is one word, singular: *trabaja*.", {
      wrong: { 1: subjectVerb("*La familia* is singular: *trabaja*.") },
    }),
    write("U10.L06.a05", "G05", "*Estudiamos español.* Who? *Escribe* the pronoun.", ["nosotros", "nosotras"], "*-amos* → *nosotros/nosotras*.", { placeholder: "who" }),
    write("U10.L06.a06", "G05", "*¿Caminas en el parque?* Who? *Escribe* the pronoun.", ["tú"], "*-as* → *tú*.", {
      wrong: [{ answer: "tu", feedback: "The pronoun takes the mark: *tú*.", tag: "tilde-tu" }],
      placeholder: "who",
    }),
    form("U10.L06.a07", "G11", "escuchar", "to listen", "ellos", "escuchan", "*escuch- + -an*."),
    form("U10.L06.a08", "G11", "trabajar", "to work", "nosotros", "trabajamos", "*trabaj- + -amos*.", { wrong: [{ answer: "trabajan", ...subjectVerb("*nosotros* → *-amos*: *trabajamos*.") }] }),
    form("U10.L06.a09", "G11", "comprar", "to buy", "ustedes", "compran", "*ustedes* → *-an*: *compran*.", { wrong: [{ answer: "compramos", ...subjectVerb("*ustedes* is “you all”: *compran*.") }] }),
    write("U10.L06.a10", "G11", "*Luis y Ana ___ (estudiar).* *Escribe* the form.", ["estudian", "Luis y Ana estudian"], "Two people → *estudian*.", {
      wrong: [{ answer: "estudia", ...subjectVerb("Luis and Ana are two people: *estudian*.") }],
      placeholder: "la forma",
    }),
    write("U10.L06.a11", "G11", "*La gente ___ en el parque (caminar).* *Escribe* the form.", ["camina", "La gente camina"], "*La gente* is singular: *camina*.", {
      wrong: [{ answer: "caminan", ...subjectVerb("*La gente* is one word, singular: *camina*.") }],
      placeholder: "la forma",
    }),
    write("U10.L06.a12", "G05", "Leave out the pronoun you don't need: *Yo estudio español.*", ["Estudio español."], "*Estudio español*: *-o* already says *yo*.", { placeholder: "Estudio…" }),
    {
      id: "U10.L06.a13",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G05",
      direction: "receptiva",
      skill: "Le",
      prompt: "Read the message from your class group. Who works on Saturday? *Escribe* the pronoun.",
      scene: { kind: "sign", style: "cafe", lines: GROUP_CHAT, caption: "Grupo de la clase." },
      answers: ["nosotros", "nosotras"],
      placeholder: "who",
      explanation: "*Trabajamos* → *nosotros*: the writer and the group.",
    },
    {
      id: "U10.L06.a14",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G05",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same message. Who is asked about the park on Sunday? *Escribe* the pronoun.",
      scene: { kind: "sign", style: "cafe", lines: GROUP_CHAT, caption: "Grupo de la clase." },
      answers: ["ustedes"],
      placeholder: "who",
      explanation: "*¿Ustedes caminan…?*: the people reading, *ustedes*.",
    },
    turn(
      "U10.L06.a15",
      "G11",
      "Lupe writes to you: *¿Trabajas el sábado?* Answer: yes, you work at the school.",
      "Sí, trabajo en la escuela.",
      `^s[ií][.,!]? (yo )?trabajo( el s[aá]bado)? en la escuela( el s[aá]bado)?$`,
      "*Sí, trabajo en la escuela*: no *yo* needed.",
      { wrong: [{ answer: "Sí, trabajas en la escuela.", ...subjectVerb("About yourself: *trabajo*.") }, { answer: "Sí, trabaja en la escuela.", ...subjectVerb("About yourself: *trabajo*.") }] },
    ),
    wrapup("U10.L06.a16", ["*hablo, hablas, habla, hablamos, hablan*.", "The ending says who; *yo, tú, nosotros* are often left out.", "*la familia, la gente*: singular."], ["Next: *-er* and *-ir* verbs: *como, vivo*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L07

const L07: Lesson = {
  id: "U10.L07",
  slug: "u10-l07",
  title: "Como, vivo: verbos en -er y en -ir",
  profile: "GR",
  minutes: "8–10",
  objective: "Conjugate regular -er and -ir verbs in the present, by analogy with -ar verbs.",
  version: "1",
  after: ["U10.L06"],
  activities: [
    {
      id: "U10.L07.a01",
      kind: "explain",
      step: 1,
      title: "Same idea, new vowel",
      concepts: ["G12", CARD.comer, CARD.vivir],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hablo · como · vivo", en: "yo" },
            { es: "hablas · comes · vives", en: "tú" },
            { es: "habla · come · vive", en: "usted, él, ella" },
            { es: "hablamos · comemos · vivimos", en: "nosotros" },
            { es: "hablan · comen · viven", en: "ustedes, ellos, ellas" },
          ],
        },
        {
          kind: "text",
          text: "Same idea: stem + ending. The *yo* form ends in *-o* in all three groups: *hablo, como, vivo*. For *-er* and *-ir*, the *a* of the *-ar* endings becomes *e*: *comes, come, comen*; *vives, vive, viven*. In the present, *-er* and *-ir* differ only in the *nosotros* form: *comemos*, *vivimos* (and in Spain's *vosotros* form).",
        },
        { kind: "text", text: "*Leer* is regular: *leo, lees, lee, leemos, leen*. New verbs: *aprender* (to learn), *vender* (to sell), *abrir* (to open)." },
        { kind: "note", text: "*Dormir* is an *-ir* verb, but it changes its stem (*duermo*): it's left out of this practice and comes back later as a form." },
      ],
    },
    pick("U10.L07.a02", "G12", "*comes*: who?", ["tú", "yo", "usted"], 0, "*-es* → *tú*."),
    check("U10.L07.a03", "G12", "*Nosotros ___ en México.*", ["vivimos", "vivemos", "viven"], 0, "*-ir*, *nosotros*: *vivimos*.", {
      wrong: { 1: group("*-ir* keeps its *i* in *nosotros*: *vivimos*."), 2: subjectVerb("*nosotros* → *vivimos*.") },
    }),
    check("U10.L07.a04", "G12", "*Nosotros ___ tortillas.*", ["comemos", "comimos", "comen"], 0, "*-er*, *nosotros*: *comemos*.", {
      wrong: { 1: group("*-er* → *comemos* (*comimos* is a past form)."), 2: subjectVerb("*nosotros* → *comemos*.") },
    }),
    form("U10.L07.a05", "G12", "comer", "to eat", "yo", "como", "*yo* → *-o* in every group: *como*.", { wrong: [{ answer: "come", ...subjectVerb("*yo* → *como*.") }] }),
    form("U10.L07.a06", "G12", "vivir", "to live", "ustedes", "viven", "*viv- + -en*.", { wrong: [{ answer: "vivan", ...group("*-ir* takes *e*: *viven*.") }] }),
    form("U10.L07.a07", "G12", "leer", "to read", "nosotros", "leemos", "*le- + -emos = leemos*: two *e*'s.", { wrong: [{ answer: "lemos", feedback: "Stem *le-* + *-emos*: *leemos*.", tag: "terminacion-grupo" }] }),
    form("U10.L07.a08", "G12", "vender", "to sell, a new verb", "ellos", "venden", "*vend- + -en*."),
    write("U10.L07.a09", "G12", "*La farmacia ___ el domingo (abrir).* *Escribe* the form.", ["abre", "La farmacia abre el domingo"], "*La farmacia* → *abre*.", {
      wrong: [{ answer: "abra", ...group("*-ir* takes *e*: *abre*.") }, { answer: "abren", ...subjectVerb("One pharmacy: *abre*.") }],
      placeholder: "la forma",
    }),
    form("U10.L07.a10", "G12", "aprender", "to learn, a new verb", "yo", "aprendo", "*aprend- + -o*."),
    write("U10.L07.a11", "G12", "“We live in Mexico.” *Escribe* it in Spanish.", ["Vivimos en México.", "Nosotros vivimos en México.", "Nosotras vivimos en México."], "*Vivimos en México.*", {
      wrong: [{ answer: "Vivemos en México.", ...group("*-ir*: *vivimos*.") }],
      listen: { text: "Vivimos en México.", prompt: "*Escucha* the sentence and *escríbela*.", note: "Natural pace, clear *-imos*." },
      placeholder: "Vivimos…",
    }),
    write("U10.L07.a12", "G12", "“They sell fruit at the market.” *Escribe* it in Spanish.", ["Venden fruta en el mercado.", "Ellos venden fruta en el mercado.", "Ellas venden fruta en el mercado."], "*Venden fruta en el mercado.*", {
      wrong: [{ answer: "Vendan fruta en el mercado.", ...group("*-er* takes *e*: *venden*.") }],
      listen: { text: "Venden fruta en el mercado.", prompt: "*Escucha* the sentence and *escríbela*.", note: "Natural pace." },
      placeholder: "Venden…",
    }),
    own("U10.L07.a13", "G12", "For your language-exchange profile: where do you live? *Escribe* it with *Vivo en…*", "Vivo en Chicago.", `^(yo )?vivo en ${WORDS}$`, "*Vivo en…*", {
      wrong: [{ answer: "Yo vivir en Chicago.", feedback: "*yo* → *vivo*.", tag: "infinitivo" }],
      placeholder: "Vivo en…",
    }),
    own("U10.L07.a14", "G12", "And what do you read, eat or learn? *Escribe* one sentence with *Leo…*, *Como…* or *Aprendo…*", "Aprendo español.", `^(yo )?(leo|como|aprendo|escribo|bebo) ${WORDS}$`, "*Leo…, Como…, Aprendo…*: *-o* for *yo* in every group.", { placeholder: "Aprendo…" }),
    turn(
      "U10.L07.a15",
      "G12",
      "End your profile with a question for the other person: where do they live? (*tú*)",
      "¿Y tú? ¿Dónde vives?",
      `^(¿?y t[uú]\\??[.,]? )?¿?d[oó]nde vives( t[uú])?\\??$`,
      "*¿Dónde vives?*: *-es* for *tú*.",
      { wrong: [{ answer: "¿Dónde vive?", ...tuUsted("A profile for a language partner: *tú*, *¿Dónde vives?*") }] },
    ),
    wrapup("U10.L07.a16", ["*como, comes, come, comemos, comen*; *vivo, vives, vive, vivimos, viven*.", "*-er* and *-ir* differ in *nosotros*: *comemos, vivimos*."], ["Next: *ser*: *soy, eres, es, somos, son*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L08

/** Sentence-start capital or not: both accepted when case matters elsewhere. */
const eitherStart = (list: string[]) => list.flatMap((s) => [s, s.charAt(0).toLocaleLowerCase("es") + s.slice(1)]);

const L08: Lesson = {
  id: "U10.L08",
  slug: "u10-l08",
  title: "Ser: soy, eres, es, somos, son",
  profile: "GR",
  minutes: "9–11",
  objective: "Use ser to say who someone is, where they're from, their nationality, their job and what they're like.",
  version: "1",
  after: ["U10.L07"],
  activities: [
    {
      id: "U10.L08.a01",
      kind: "explain",
      step: 1,
      title: "Soy Carmen. Soy de Puebla.",
      concepts: ["G06", CARD.ser],
      blocks: [
        { kind: "sign", style: "cafe", lines: ["Soy Carmen.", "Soy de Puebla.", "Soy mexicana.", "Soy maestra."], caption: "Carmen introduces herself." },
        { kind: "text", text: "*Ser* means “to be”. It's irregular: its forms don't follow the *habl-* pattern, so learn them as they are: *soy, eres, es, somos, son*. You already know *es* and *son* from Unit 9." },
        {
          kind: "examples",
          items: [
            { es: "Soy Carmen.", en: "who: identity" },
            { es: "Soy de Monterrey. ¿De dónde eres? ¿De dónde es usted?", en: "where from: ser de" },
            { es: "Soy mexicana. Es canadiense.", en: "nationality: small letter, and it agrees" },
            { es: "Soy maestra. Él es doctor.", en: "job: no un/una" },
            { es: "Luis es alto. La casa es grande.", en: "what it's like" },
          ],
        },
        { kind: "text", text: "English says “I'm *a* teacher”; Spanish says *Soy maestra*, with no *una*. If you add a description, the article comes back: *Es una maestra muy buena*. Age doesn't go with *ser*: it uses *tener* (coming soon)." },
        { kind: "note", text: "*estadounidense* and *canadiense* have one form for both genders. In conversation, many people in Mexico say *americano* for someone from the United States; *estadounidense* is the precise word." },
      ],
    },
    check("U10.L08.a02", "G06", "Carmen: “I'm a teacher.”", ["Soy maestra.", "Soy una maestra.", "Estoy maestra."], 0, "Job after *ser*: no article.", {
      wrong: { 1: { feedback: "No *una* with a job: *Soy maestra*.", tag: "articulo-profesion" }, 2: serEstar("Who you are, your job: *ser*.") },
    }),
    check("U10.L08.a03", "G06", "*Ella es ___* (Mexican).", ["mexicana", "mexicano", "Mexicana"], 0, "Small letter, and it agrees: *mexicana*.", {
      wrong: { 1: agree("*ella* → *mexicana*."), 2: { feedback: "Nationalities take a small letter: *mexicana*.", tag: "nacionalidad-mayuscula" } },
    }),
    form("U10.L08.a04", "G06", "ser", "to be", "yo", "soy", "*soy*."),
    form("U10.L08.a05", "G06", "ser", "to be", "tú", "eres", "*eres*.", { wrong: [{ answer: "es", ...subjectVerb("*tú* → *eres*.") }] }),
    form("U10.L08.a06", "G06", "ser", "to be", "nosotros", "somos", "*somos*."),
    write("U10.L08.a07", "G06", "A card: *Pedro · Monterrey*. Say where he's from.", ["Es de Monterrey.", "Él es de Monterrey.", "Pedro es de Monterrey."], "Origin: *ser de*.", {
      wrong: [{ answer: "Está de Monterrey.", ...serEstar("Where someone is *from*: *Es de Monterrey*.") }, { answer: "Pedro está de Monterrey.", ...serEstar("Where someone is *from*: *ser de*.") }],
      placeholder: "Es de…",
    }),
    write("U10.L08.a08", "G06", "A card: *Rosa · doctora*. Say what she does.", ["Es doctora.", "Ella es doctora.", "Rosa es doctora."], "*Rosa es doctora*: no *una*.", {
      wrong: [
        { answer: "Rosa es una doctora.", feedback: "No *una* with a job: *Rosa es doctora*.", tag: "articulo-profesion" },
        { answer: "Es una doctora.", feedback: "No *una* with a job: *Es doctora*.", tag: "articulo-profesion" },
        { answer: "Rosa es doctor.", ...agree("Rosa: *doctora*.") },
      ],
      placeholder: "Rosa…",
    }),
    write("U10.L08.a09", "G06", "“We're students.” *Escribe* it in Spanish.", ["Somos estudiantes.", "Nosotros somos estudiantes.", "Nosotras somos estudiantes."], "*Somos estudiantes.*", {
      wrong: [{ answer: "Somos unos estudiantes.", feedback: "No article with what you do: *Somos estudiantes*.", tag: "articulo-profesion" }, { answer: "Somos estudiante.", ...agree("Plural: *estudiantes*.") }],
      placeholder: "Somos…",
    }),
    write("U10.L08.a10", "G06", "A card: *Carmen · México*. Say her nationality (*Es…*).", eitherStart(["Es mexicana.", "Ella es mexicana.", "Carmen es mexicana."]), "*Es mexicana*: small letter, feminine.", {
      caseSensitive: true,
      wrong: [
        ...eitherStart(["Es Mexicana.", "Ella es Mexicana.", "Carmen es Mexicana."]).map((answer) => ({ answer, feedback: "Nationalities take a small letter: *mexicana*.", tag: "nacionalidad-mayuscula" })),
        ...eitherStart(["Es mexicano.", "Ella es mexicano.", "Carmen es mexicano."]).map((answer) => ({ answer, ...agree("Carmen: *mexicana*.") })),
      ],
      placeholder: "Es…",
    }),
    write("U10.L08.a11", "G06", "At a neighbours' meeting, ask an older neighbour where he's from (*usted*).", ["¿De dónde es usted?", "¿De dónde es?"], "*¿De dónde es usted?*", {
      wrong: [{ answer: "¿De dónde eres?", ...tuUsted("An older neighbour: *usted*, *¿De dónde es usted?*") }],
      placeholder: "¿De dónde…?",
    }),
    own("U10.L08.a12", "G06", "About you: where are you from? *Escribe* it with *Soy de…*", "Soy de Denver.", `^(yo )?soy de ${WORDS}$`, "*Soy de…*", {
      wrong: [{ answer: "Estoy de Denver.", ...serEstar("Where you're from: *Soy de…*") }],
      placeholder: "Soy de…",
    }),
    own("U10.L08.a13", "G06", "And what you do: *Soy…* (your job, or *estudiante*).", "Soy enfermera.", `^(yo )?soy (?!(un|una) )${W}( ${W})?$`, "*Soy enfermera. Soy estudiante.*: no *un/una* with the job.", {
      wrong: [{ answer: "Soy una maestra.", feedback: "No *una* with a job: *Soy maestra*.", tag: "articulo-profesion" }, { answer: "Soy un maestro.", feedback: "No *un* with a job: *Soy maestro*.", tag: "articulo-profesion" }],
      placeholder: "Soy…",
    }),
    turn(
      "U10.L08.a14",
      "G06",
      "At the neighbours' meeting, introduce yourself to Doña Elena (your name and where you're from), and ask where she's from.",
      "Buenas tardes. Soy Sam. Soy de Denver. ¿De dónde es usted?",
      `^((buenas tardes|buenos d[ií]as|buenas noches|hola)[.,!]? )?(soy|me llamo) ${WORDS}([.,!]? | y )soy de ${WORDS}[.,!]? ¿?(y usted[.,]? ¿?)?de d[oó]nde es( usted)?\\??$`,
      "*Soy… Soy de… ¿De dónde es usted?*",
      { wrong: [{ answer: "Soy Sam. Soy de Denver. ¿De dónde eres?", ...tuUsted("Doña Elena: *usted*, *¿De dónde es usted?*") }] },
    ),
    wrapup("U10.L08.a15", ["*soy, eres, es, somos, son*.", "Who, where from (*ser de*), nationality, job (no *un/una*), what it's like."], ["Next: *estar*: where and how."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L09

const L09: Lesson = {
  id: "U10.L09",
  slug: "u10-l09",
  title: "Estar: estoy, estás, está",
  profile: "GR",
  minutes: "8–10",
  objective: "Use estar to say where someone or something is and how someone feels.",
  version: "1",
  after: ["U10.L08"],
  activities: [
    {
      id: "U10.L09.a01",
      kind: "explain",
      step: 1,
      title: "Where, and how",
      concepts: ["G07", CARD.estar],
      blocks: [
        { kind: "text", text: "*Estar* also means “to be”. Its forms: *estoy, estás, está, estamos, están*. Watch the accent marks on *estás, está, están*: *esta*, without the mark, is a different word (“this”)." },
        {
          kind: "examples",
          items: [
            { es: "Estoy en casa.", en: "I'm at home (no article)." },
            { es: "El baño está allá. Las llaves están en la mesa.", en: "where" },
            { es: "Estoy cansada. ¿Cómo estás? —Bien.", en: "how someone is" },
          ],
        },
        { kind: "text", text: "You've been using *estar* since Unit 6: *¿Cómo estás?* asks how you are. Words for how someone is agree with the person: *cansado/cansada*, *contentos*. *Bien* and *mal* don't change. *Triste* has one form for both, like *grande*." },
        { kind: "note", text: "New words: *cansado* (tired), *contento* (happy, pleased), *ocupado* (busy), *enfermo* (sick), *triste* (sad). For “I'm fine”, say *Estoy bien*: *Estoy bueno* means something else." },
      ],
    },
    pick("U10.L09.a02", "G07", "*Estoy en casa* means…", ["I'm at home", "I'm a house", "I'm going home"], 0, "*estar en*: where you are."),
    check("U10.L09.a03", "G07", "*Los niños ___ contentos.*", ["están", "está", "estamos"], 0, "*los niños* → *están*.", { wrong: { 1: subjectVerb("More than one child: *están*.") } }),
    check("U10.L09.a04", "G07", "*El gato ___ en la cama.*", ["está", "esta"], 0, "*está*, with the mark: “is”. *esta* is “this”.", {
      wrong: { 1: { feedback: "Without the mark, *esta* is “this”. “Is”: *está*.", tag: "tilde-esta" } },
    }),
    form("U10.L09.a05", "G07", "estar", "to be: where, how", "yo", "estoy", "*estoy*."),
    form("U10.L09.a06", "G07", "estar", "to be: where, how", "nosotros", "estamos", "*estamos*."),
    form("U10.L09.a07", "G07", "estar", "to be: where, how", "ella", "está", "*está*, with the accent mark.", {
      wrong: [{ answer: "esta", feedback: "*esta* without the mark is “this”. *Ella está*.", tag: "tilde-esta" }],
    }),
    write("U10.L09.a08", "G07", "“Luis is at school.” *Escribe* it in Spanish.", ["Luis está en la escuela.", "Está en la escuela.", "Él está en la escuela."], "Where: *estar en*.", {
      wrong: [{ answer: "Luis es en la escuela.", ...serEstar("Where someone is: *está*.") }],
      placeholder: "Luis…",
    }),
    write("U10.L09.a09", "G07", "“The keys are on the table.” *Escribe* it in Spanish.", ["Las llaves están en la mesa."], "*Las llaves están en la mesa.*", {
      wrong: [{ answer: "Las llaves son en la mesa.", ...serEstar("Where something is: *están*.") }, { answer: "Las llaves está en la mesa.", ...subjectVerb("Plural: *están*.") }],
      placeholder: "Las llaves…",
    }),
    write("U10.L09.a10", "G07", "“Ana is sick.” *Escribe* it in Spanish.", ["Ana está enferma.", "Está enferma.", "Ella está enferma."], "*enferma*: it agrees with Ana.", {
      wrong: [{ answer: "Ana está enfermo.", ...agree("Ana: *enferma*.") }, { answer: "Ana es enferma.", ...serEstar("How someone is now: *está enferma*.") }],
      placeholder: "Ana…",
    }),
    write("U10.L09.a11", "G07", "A group of men and women: “We're busy.” *Escribe* it in Spanish.", ["Estamos ocupados.", "Nosotros estamos ocupados."], "Mixed group: *ocupados*.", {
      wrong: [{ answer: "Estamos ocupadas.", ...agree("A mixed group uses the masculine: *ocupados*.") }, { answer: "Estamos ocupado.", ...agree("Plural: *ocupados*.") }],
      placeholder: "Estamos…",
    }),
    own("U10.L09.a12", "G07", "How are you today? *Escribe* it with *Estoy…*", "Estoy cansada.", `^(hoy )?(yo )?estoy ${STATE}( hoy)?$`, "*Estoy bien / cansado / cansada / ocupado…*", {
      wrong: [
        { answer: "Estoy bueno.", feedback: "For “I'm fine”: *Estoy bien*.", tag: "estoy-bueno" },
        { answer: "Estoy buena.", feedback: "For “I'm fine”: *Estoy bien*.", tag: "estoy-bueno" },
        { answer: "Soy cansado.", ...serEstar("How you are now: *Estoy cansado*.") },
        { answer: "Soy cansada.", ...serEstar("How you are now: *Estoy cansada*.") },
      ],
      placeholder: "Estoy…",
    }),
    own("U10.L09.a13", "G07", "Where are you right now? *Escribe* it with *Estoy en…*", "Estoy en casa.", `^(ahora )?(yo )?estoy en ${WORDS}( ahora)?$`, "*Estoy en casa / en el trabajo / en el parque.*", {
      wrong: [{ answer: "Soy en casa.", ...serEstar("Where you are: *Estoy en casa*.") }],
      placeholder: "Estoy en…",
    }),
    turn(
      "U10.L09.a14",
      "G07",
      "A friend texts you. Answer with where you are and how you are, and ask back.",
      "Estoy en casa. Estoy bien. ¿Y tú?",
      `^(hola[.,!]? )?(yo )?estoy en ${WORDS}?[.,!]? (y )?(estoy )?${STATE}[.,!]? ¿?(y t[uú]|c[oó]mo est[aá]s|d[oó]nde est[aá]s)( t[uú])?\\??$`,
      "*Estoy en… Estoy bien. ¿Y tú?*",
      { scene: { kind: "dialogue", lines: [{ who: "Toño", es: "¿Dónde estás? ¿Cómo estás?", en: "Where are you? How are you?" }] } },
    ),
    wrapup("U10.L09.a15", ["*estoy, estás, está, estamos, están*: mind the marks.", "Where (*Estoy en casa*) and how (*Estoy cansada*)."], ["Next: *ser* or *estar*?"]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L10

const L10: Lesson = {
  id: "U10.L10",
  slug: "u10-l10",
  title: "¿Ser o estar?",
  profile: "GR",
  minutes: "9–11",
  objective: "Choose between ser and estar in the basic A1 uses, in new sentences.",
  version: "1",
  after: ["U10.L09"],
  activities: [
    {
      id: "U10.L10.a01",
      kind: "explain",
      step: 1,
      title: "Two verbs for “to be”",
      concepts: ["G08"],
      blocks: [
        {
          kind: "text",
          text: "At this level, this guide works for what you've learned. Use *ser* for **who or what** something is and **what it's like**: name, origin, nationality, job, description (*Es maestra. Es de Puebla. Es alta.*). Use *estar* for **where** something is and **how** someone is now: location, state, feelings (*Está en la escuela. Está cansada.*).",
        },
        {
          kind: "examples",
          items: [
            { es: "¿Qué es? ¿Cómo es? → ser", en: "What is it? What's it like?" },
            { es: "¿Dónde está? ¿Cómo está? → estar", en: "Where is it? How is he/she?" },
            { es: "Ana es de Guadalajara, pero está en Monterrey.", en: "from Guadalajara, in Monterrey now" },
            { es: "Luis es alto. Luis está cansado.", en: "what he's like · how he is" },
          ],
        },
        { kind: "text", text: "You may hear “*ser* is permanent, *estar* is temporary”. It's a useful first idea, but it isn't the rule: *Es estudiante* (maybe only for a few years) uses *ser*, and *México está en América* (it isn't going anywhere) uses *estar*. Use the guide questions instead." },
        { kind: "note", text: "*¡Está rico!*: about food you're tasting now, very common in Mexico." },
      ],
    },
    pick("U10.L10.a02", "G08", "*¿Dónde…?* (where) goes with…", ["estar", "ser"], 0, "Where → *estar*."),
    pick("U10.L10.a03", "G08", "*¿Cómo es?* (what's it like) goes with…", ["ser", "estar"], 0, "What it's like → *ser*."),
    check("U10.L10.a04", "G08", "*Ana ___ de Guadalajara.*", ["es", "está"], 0, "Origin: *ser de*.", { wrong: { 1: serEstar("Where she's *from*: *es de*.") } }),
    check("U10.L10.a05", "G08", "*Ana ___ en Monterrey ahora.*", ["está", "es"], 0, "Where she is now: *está*.", { wrong: { 1: serEstar("Where someone is: *está*.") } }),
    check("U10.L10.a06", "G08", "*Ella ___ estudiante.*", ["es", "está"], 0, "Who she is: *es*, even if it's only for a few years.", {
      wrong: { 1: serEstar("“Temporary” isn't the rule: what she is → *es estudiante*.") },
    }),
    write("U10.L10.a07", "G08", "*Marta ___ alta.* (what she's like) *Escribe* the verb.", ["es"], "What she's like: *es*.", { wrong: [{ answer: "está", ...serEstar("What she's like: *es alta*.") }], placeholder: "es / está" }),
    write("U10.L10.a08", "G08", "*La farmacia ___ en la calle Morelos.* *Escribe* the verb.", ["está"], "Where: *está*.", { wrong: [{ answer: "es", ...serEstar("Where something is: *está*.") }], placeholder: "es / está" }),
    write("U10.L10.a09", "G08", "*Hoy yo ___ cansada.* *Escribe* the verb.", ["estoy"], "How you are now: *estoy*.", { wrong: [{ answer: "soy", ...serEstar("How you feel now: *estoy cansada*.") }], placeholder: "soy / estoy" }),
    write("U10.L10.a10", "G08", "*Luis ___ maestro.* *Escribe* the verb.", ["es"], "Job: *es*.", { wrong: [{ answer: "está", ...serEstar("A job: *es maestro*.") }], placeholder: "es / está" }),
    write("U10.L10.a11", "G08", "*México ___ en América.* *Escribe* the verb.", ["está"], "Where: *está*, even though it isn't going anywhere.", {
      wrong: [{ answer: "es", ...serEstar("Where something is: *está*, permanent or not.") }],
      placeholder: "es / está",
    }),
    write("U10.L10.a12", "G08", "*Nosotros ___ de Puebla.* *Escribe* the verb.", ["somos"], "Origin: *somos de*.", { wrong: [{ answer: "estamos", ...serEstar("Where you're *from*: *somos de*.") }], placeholder: "somos / estamos" }),
    own("U10.L10.a13", "G08", "A new photo: Don Jorge, from Veracruz, at the market right now. One sentence with *ser*: where he's from.", "Don Jorge es de Veracruz.", `^((don jorge|[eé]l|el señor) )?es de veracruz$`, "*Don Jorge es de Veracruz.*", {
      wrong: [{ answer: "Don Jorge está de Veracruz.", ...serEstar("Where he's *from*: *es de*.") }],
      placeholder: "Don Jorge…",
    }),
    own("U10.L10.a14", "G08", "Same photo. One sentence with *estar*: where he is now.", "Don Jorge está en el mercado.", `^(ahora )?((don jorge|[eé]l|el señor) )?est[aá] en el mercado( ahora)?$`, "*Don Jorge está en el mercado.*", {
      wrong: [{ answer: "Don Jorge es en el mercado.", ...serEstar("Where he is: *está en*.") }],
      placeholder: "Don Jorge…",
    }),
    turn(
      "U10.L10.a15",
      "G08",
      "Your friend is about to meet Marta. Write a message: who she is, where she's from (Puebla), what she's like (tall), and where she is now (the park).",
      "Es Marta. Es de Puebla. Es alta. Ahora está en el parque.",
      `^(ella )?(es|se llama) marta[.,!]? (y )?(ella )?es de puebla[.,!]? (y )?(ella )?es (muy )?alta[.,!]? (y )?(ahora )?(ella )?est[aá] en el parque( ahora)?$`,
      "*Es Marta. Es de Puebla. Es alta. Ahora está en el parque.*: *ser* for who, from and like; *estar* for where.",
      {
        wrong: [{ answer: "Es Marta. Está de Puebla. Es alta. Ahora está en el parque.", ...serEstar("Where she's *from*: *es de Puebla*.") }, { answer: "Es Marta. Es de Puebla. Está alta. Ahora está en el parque.", ...serEstar("What she's like: *es alta*.") }],
        placeholder: "Es Marta…",
      },
    ),
    wrapup("U10.L10.a16", ["*Ser*: who, what, where from, what it's like.", "*Estar*: where, and how someone is now.", "Ask the guide questions, not “permanent or temporary”."], ["Next: *tener*: *tengo, tienes, tiene*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L11

const NUMBER = "(un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\\d+)";

const L11: Lesson = {
  id: "U10.L11",
  slug: "u10-l11",
  title: "Tener: tengo, tienes, tiene",
  profile: "GR",
  minutes: "8–10",
  objective: "Use tener in the present to talk about what someone has and about family.",
  version: "1",
  after: ["U10.L10"],
  activities: [
    {
      id: "U10.L11.a01",
      kind: "explain",
      step: 1,
      title: "To have",
      concepts: ["G09", CARD.tener],
      blocks: [
        { kind: "text", text: "*Tener* means “to have”. It's irregular, with a pattern you'll meet again: a *g* appears in the *yo* form (*tengo*); the stem *ten-* becomes *tien-* in *tienes, tiene, tienen*; *tenemos* doesn't change." },
        {
          kind: "examples",
          items: [
            { es: "tengo · tienes · tiene · tenemos · tienen" },
            { es: "Tengo un celular nuevo.", en: "things" },
            { es: "Tengo dos hermanos.", en: "family" },
            { es: "Tenemos un gato negro.", en: "animals" },
            { es: "La niña tiene siete años.", en: "The girl is seven (with tener, not ser)." },
          ],
        },
        { kind: "note", text: "*Hermanos* can be “brothers” or “brothers and sisters”, because a mixed group uses the masculine. Same with *hijos*: “sons” or “children”." },
      ],
    },
    pick("U10.L11.a02", "G09", "*Tengo dos hermanos* can mean…", ["two brothers, or a brother and a sister", "only two brothers"], 0, "A mixed group uses the masculine: *hermanos*."),
    check("U10.L11.a03", "G09", "*Nosotros ___ un perro.*", ["tenemos", "tienemos", "tienen"], 0, "*tenemos*: the stem doesn't change for *nosotros*.", {
      wrong: { 1: irregular("*nosotros* keeps *ten-*: *tenemos*."), 2: subjectVerb("*nosotros* → *tenemos*.") },
    }),
    check("U10.L11.a04", "G09", "*Yo ___ un carro rojo.*", ["tengo", "teno", "tieno"], 0, "*yo* → *tengo*, with a *g*.", { wrong: { 1: irregular("A *g* in the *yo* form: *tengo*."), 2: irregular("*yo* → *tengo*.") } }),
    form("U10.L11.a05", "G09", "tener", "to have", "tú", "tienes", "*tienes*.", { wrong: [{ answer: "tenes", ...irregular("*ten-* → *tien-*: *tienes*.") }] }),
    form("U10.L11.a06", "G09", "tener", "to have", "ellos", "tienen", "*tienen*."),
    form("U10.L11.a07", "G09", "tener", "to have", "yo", "tengo", "*tengo*.", { wrong: [{ answer: "teno", ...irregular("A *g*: *tengo*.") }, { answer: "tieno", ...irregular("*yo* → *tengo*.") }] }),
    write("U10.L11.a08", "G09", "Ask your friend: “Do you have the keys?”", ["¿Tienes las llaves?", "¿Tú tienes las llaves?"], "*¿Tienes las llaves?*", {
      wrong: [{ answer: "¿Tiene las llaves?", ...tuUsted("A friend: *tú*, *¿Tienes…?*") }],
      placeholder: "¿Tienes…?",
    }),
    write("U10.L11.a09", "G09", "“She has a blue backpack.” *Escribe* it in Spanish.", ["Tiene una mochila azul.", "Ella tiene una mochila azul."], "*Ella tiene una mochila azul.*", {
      wrong: [{ answer: "Ella tiene una azul mochila.", feedback: "Colour after the noun: *una mochila azul*.", tag: "posicion-adj" }],
      placeholder: "Ella…",
    }),
    write("U10.L11.a10", "G09", "“The grandparents have a big house.” *Escribe* it in Spanish.", ["Los abuelos tienen una casa grande."], "*Los abuelos tienen…*", {
      wrong: [{ answer: "Los abuelos tiene una casa grande.", ...subjectVerb("Two people: *tienen*.") }],
      placeholder: "Los abuelos…",
    }),
    write("U10.L11.a11", "G09", "“The girl is seven.” *Escribe* it in Spanish.", ["La niña tiene siete años.", "Tiene siete años."], "Age with *tener*: *tiene siete años*.", {
      wrong: [
        { answer: "La niña es siete años.", feedback: "Age uses *tener*: *La niña tiene siete años*.", tag: "edad-tener" },
        { answer: "La niña es siete.", feedback: "Age uses *tener*: *La niña tiene siete años*.", tag: "edad-tener" },
        { answer: "La niña tiene siete.", feedback: "Add *años*: *tiene siete años*.", tag: "edad-tener" },
      ],
      placeholder: "La niña…",
    }),
    own(
      "U10.L11.a12",
      "G09",
      "Your family: *escribe* one sentence with *Tengo…* (brothers, sisters, children, a dog…).",
      "Tengo dos hermanos y una hija.",
      `^(yo )?(no tengo ${W}|tengo ${NUMBER} ${W}( y ${NUMBER} ${W})?)$`,
      "*Tengo dos hermanos. Tengo una hija.*",
      { placeholder: "Tengo…" },
    ),
    own("U10.L11.a13", "G09", "Something you have: *Tengo un/una…*", "Tengo un carro rojo.", `^(yo )?tengo (un|una|unos|unas|dos|tres) ${W}( ${W})?$`, "*Tengo un carro rojo. Tengo una bicicleta.*", { placeholder: "Tengo…" }),
    turn(
      "U10.L11.a14",
      "G09",
      "Your new language-exchange friend asks two questions. Answer both and ask her back.",
      "Sí, tengo un hermano. Tengo un perro. ¿Y tú?",
      `^((s[ií]|no)[.,!]? )?(yo )?(no )?tengo( ${W}){1,3}[.,!]? ((s[ií]|no)[.,!]? )?(y )?(no )?tengo( ${W}){1,3}[.,!]? ¿?(y t[uú]|tienes( ${W}){1,4})\\??$`,
      "*Sí, tengo… Tengo… ¿Y tú?*",
      { scene: { kind: "dialogue", lines: [{ who: "Valeria", es: "¿Tienes hermanos? ¿Tienes perro o gato?", en: "Do you have brothers or sisters? Do you have a dog or a cat?" }] } },
    ),
    wrapup("U10.L11.a15", ["*tengo, tienes, tiene, tenemos, tienen*.", "Things, family, animals; age: *tiene siete años*."], ["Next: *ir*: *voy, vas, va*, and *al*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L12

const L12: Lesson = {
  id: "U10.L12",
  slug: "u10-l12",
  title: "Ir: voy, vas, va",
  profile: "GR",
  minutes: "8–10",
  objective: "Say where someone is going with ir a + place, using al when it's needed.",
  version: "1",
  after: ["U10.L11"],
  activities: [
    {
      id: "U10.L12.a01",
      kind: "explain",
      step: 1,
      title: "Voy al mercado",
      concepts: ["G10", "G24", CARD.ir],
      blocks: [
        { kind: "text", text: "*Ir* means “to go”. Its forms are short and irregular: *voy, vas, va, vamos, van*. To say where to, use *a*: *Voy a la escuela.* When *a* meets *el*, they join: *a + el = al*. *Voy al mercado.* *A la* never joins. For “home”, no article: *Voy a casa.*" },
        {
          kind: "examples",
          items: [
            { es: "Voy al mercado. ¿Vas a la tienda?" },
            { es: "Luis va al banco. Vamos al parque." },
            { es: "—¿Adónde van ustedes? —Vamos a casa." },
            { es: "El lunes voy a la farmacia.", en: "On Monday… (no word for “on”)" },
          ],
        },
        { kind: "note", text: "*¿Adónde vas?* is also written *¿A dónde vas?*: both are correct. *¡Vamos!* also means “let's go”. In Mexico, *Voy a la casa* is very common for “I'm going home”; the model here is *Voy a casa*, and both count." },
      ],
    },
    pick("U10.L12.a02", "G24", "*a + el* =", ["al", "a el", "el"], 0, "*a + el = al*."),
    check("U10.L12.a03", "G24", "*Voy ___ mercado.*", ["al", "a el", "a la"], 0, "*el mercado* → *al mercado*.", {
      wrong: { 1: { feedback: "*a + el* join: *al mercado*.", tag: "al-contraccion" }, 2: { feedback: "*Mercado* is masculine: *al mercado*.", tag: "articulo-concordancia" } },
    }),
    check("U10.L12.a04", "G24", "*Vamos ___ escuela.*", ["a la", "al"], 0, "*la escuela* → *a la* (never joins).", { wrong: { 1: { feedback: "*Escuela* is feminine: *a la escuela*.", tag: "al-contraccion" } } }),
    form("U10.L12.a05", "G10", "ir", "to go", "yo", "voy", "*voy*.", { wrong: [{ answer: "vo", ...irregular("*yo* → *voy*.") }, { answer: "va", ...subjectVerb("*yo* → *voy*.") }] }),
    form("U10.L12.a06", "G10", "ir", "to go", "nosotros", "vamos", "*vamos*."),
    form("U10.L12.a07", "G10", "ir", "to go", "ellos", "van", "*van*."),
    write("U10.L12.a08", "G10", "“Luis goes to the bank.” *Escribe* it in Spanish.", ["Luis va al banco.", "Va al banco.", "Él va al banco."], "*Luis va al banco.*", {
      wrong: [{ answer: "Luis va a el banco.", feedback: "*a + el* join: *al banco*.", tag: "al-contraccion" }, { answer: "Luis va en el banco.", feedback: "Where to: *a*. *Luis va al banco*.", tag: "en-a" }],
      placeholder: "Luis…",
    }),
    write("U10.L12.a09", "G10", "Ask your friend: “Are you going to the shop?”", ["¿Vas a la tienda?", "¿Tú vas a la tienda?"], "*¿Vas a la tienda?*", { placeholder: "¿Vas…?" }),
    write("U10.L12.a10", "G10", "“We're going home.” *Escribe* it in Spanish.", ["Vamos a casa.", "Nosotros vamos a casa."], "*Vamos a casa.*", {
      accepted: [
        { answer: "Vamos a la casa.", feedback: "Right: very common in Mexico for “home”. The model is *Vamos a casa*.", tag: "variante" },
        { answer: "Nosotros vamos a la casa.", feedback: "Right: very common in Mexico for “home”. The model is *Vamos a casa*.", tag: "variante" },
      ],
      placeholder: "Vamos…",
    }),
    write("U10.L12.a11", "G24", "“On Monday I go to the pharmacy.” *Escribe* it in Spanish.", ["El lunes voy a la farmacia.", "Voy a la farmacia el lunes."], "*El lunes voy a la farmacia*: no word for “on”.", {
      wrong: [{ answer: "En el lunes voy a la farmacia.", feedback: "No *en* with days: *El lunes voy…*", tag: "dia-en" }],
      placeholder: "El lunes…",
    }),
    write("U10.L12.a12", "G10", "Ask two friends: “Where are you going?”", ["¿Adónde van?", "¿Adónde van ustedes?", "¿A dónde van?", "¿A dónde van ustedes?"], "*¿Adónde van?*", {
      wrong: [{ answer: "¿Adónde vas?", feedback: "Two friends: *ustedes*, *¿Adónde van?*", tag: "ustedes-plural" }],
      placeholder: "¿Adónde…?",
    }),
    own("U10.L12.a13", "G10", "Saturday: where do you go? *Escribe* it with *El sábado voy…*", "El sábado voy al parque.", `^(el s[aá]bado )?(yo )?voy (al|a la|a(?! el )) ${WORDS}?( el s[aá]bado)?$`, "*El sábado voy al…* / *a la…*", {
      wrong: [{ answer: "El sábado voy a el parque.", feedback: "*a + el* join: *al parque*.", tag: "al-contraccion" }],
      placeholder: "El sábado voy…",
    }),
    own("U10.L12.a14", "G10", "Another day of your week, and where you go.", "El lunes voy al trabajo.", `^(el|los) (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|domingos?) (yo )?voy (al|a la|a(?! el )) ${WORDS}$`, "*El lunes voy al…*", {
      wrong: [{ answer: "En el lunes voy al trabajo.", feedback: "No *en* with days: *El lunes voy…*", tag: "dia-en" }],
      placeholder: "El…",
    }),
    turn(
      "U10.L12.a15",
      "G10",
      "A friend asks about your weekend. Answer and ask back.",
      "Voy al mercado. ¿Y tú?",
      `^(el s[aá]bado )?(yo )?voy (al|a la|a(?! el )) ${WORDS}?( el s[aá]bado)?[.,!]? ¿?(y t[uú]\\??|(y t[uú][.,]? ¿?)?(ad[oó]nde|a d[oó]nde) vas( t[uú])?( el s[aá]bado)?\\??)$`,
      "*Voy al… ¿Y tú?*",
      { scene: { kind: "dialogue", lines: [{ who: "Lupe", es: "¿Adónde vas el sábado?", en: "Where are you going on Saturday?" }] } },
    ),
    wrapup("U10.L12.a16", ["*voy, vas, va, vamos, van*.", "*a + el = al*; *a la* never joins; *a casa* for home."], ["Next: *quiero, puedo, hago*."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L13

const L13: Lesson = {
  id: "U10.L13",
  slug: "u10-l13",
  title: "Quiero, puedo, hago",
  profile: "GR",
  minutes: "9–11",
  objective: "Use quiero to ask for something, ¿Puedo…? to ask permission, and hacer to ask what someone does.",
  version: "1",
  after: ["U10.L12"],
  activities: [
    {
      id: "U10.L13.a01",
      kind: "explain",
      step: 1,
      title: "Three useful verbs, learned as forms",
      concepts: ["G13", CARD.querer, CARD.poder, CARD.hacer],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "quiero · quieres · quiere · queremos · quieren", en: "querer: e → ie, like tienes" },
            { es: "puedo · puedes · puede · podemos · pueden", en: "poder: o → ue" },
            { es: "hago · haces · hace · hacemos · hacen", en: "hacer: a g in yo, like tengo" },
          ],
        },
        { kind: "text", text: "Notice that *nosotros* keeps the stem of the infinitive: *queremos, podemos*. You'll study the whole pattern in A2; for now, learn these forms." },
        {
          kind: "dialogue",
          lines: [
            { who: "Tú", es: "Quiero un café, por favor.", en: "I'd like a coffee, please." },
            { who: "Tú", es: "Con permiso, ¿puedo pasar?", en: "Excuse me, may I come in?" },
            { who: "Señora", es: "Sí, claro. Pase.", en: "Yes, of course. Come in." },
            { who: "Amigo", es: "¿Qué haces hoy?", en: "What are you doing today?" },
            { who: "Tú", es: "Trabajo.", en: "I'm working." },
          ],
        },
        {
          kind: "note",
          text: "*Hacer* asks the question, but the answer usually uses another verb: *—¿Qué haces? —Estudio* (not *Hago estudio*). With some things: *Hago la tarea*. *Quiero…, por favor* is correct; at a market stall *¿Me da…?* sounds more polite (later). *Te quiero* means “I love you” (family, partner, friends).",
        },
      ],
    },
    pick("U10.L13.a02", "G13", "*—¿Qué haces?* A natural answer:", ["Estudio.", "Hago estudio."], 0, "Answer with the verb for the activity: *Estudio*.", {
      wrong: { 1: { feedback: "Answer with the activity's own verb: *Estudio*.", tag: "hacer-calco" } },
    }),
    check("U10.L13.a03", "G13", "*Nosotros ___ tres tacos.*", ["queremos", "quieremos"], 0, "*nosotros* keeps *quer-*: *queremos*.", { wrong: { 1: irregular("*nosotros* keeps the infinitive's stem: *queremos*.") } }),
    check("U10.L13.a04", "G13", "*Yo ___ la tarea.*", ["hago", "haco", "hace"], 0, "*yo* → *hago*.", { wrong: { 1: irregular("A *g*: *hago*."), 2: subjectVerb("*yo* → *hago*.") } }),
    pick("U10.L13.a05", "G13", "*Te quiero* means…", ["I love you", "I know you", "I call you"], 0, "*querer* with people: to love."),
    form("U10.L13.a06", "G13", "querer", "to want", "yo", "quiero", "*quiero*.", { wrong: [{ answer: "quero", ...irregular("*e → ie*: *quiero*.") }] }),
    form("U10.L13.a07", "G13", "querer", "to want", "tú", "quieres", "*quieres*."),
    form("U10.L13.a08", "G13", "hacer", "to do, to make", "yo", "hago", "*hago*.", { wrong: [{ answer: "haco", ...irregular("A *g*: *hago*.") }, { answer: "hace", ...subjectVerb("*yo* → *hago*.") }] }),
    form("U10.L13.a09", "G13", "hacer", "to do, to make", "ellos", "hacen", "*hacen*."),
    form("U10.L13.a10", "G13", "querer", "to want", "nosotros", "queremos", "*queremos*: *nosotros* keeps *quer-*.", { wrong: [{ answer: "quieremos", ...irregular("*nosotros* keeps *quer-*: *queremos*.") }] }),
    write("U10.L13.a11", "G13", "At a neighbourhood café: ask for a juice, politely, with *quiero*.", ["Quiero un jugo, por favor."], "*Quiero un jugo, por favor.*", {
      pattern: `^((buenos d[ií]as|buenas tardes|hola)[.,!]? )?((yo )?quiero un jugo,? por favor|por favor,? (yo )?quiero un jugo)$`,
      wrong: [{ answer: "Quiero un jugo.", feedback: "Add *por favor*: without it, it sounds abrupt in a café.", tag: "por-favor" }],
      placeholder: "Quiero…",
    }),
    write("U10.L13.a12", "G13", "You want a free chair from the next table. Ask the people sitting there, with *¿Puedo…?*", ["¿Puedo?", "Con permiso, ¿puedo?"], "*Con permiso, ¿puedo?*: point to the chair.", {
      pattern: `^((con permiso|disculpe|perd[oó]n|disculpen)[.,!]? )?¿?puedo( tomar (la|esta) silla)?\\??$`,
      placeholder: "¿Puedo…?",
    }),
    write("U10.L13.a13", "G13", "At the open door of an office: “May I come in?”", ["¿Puedo pasar?", "Con permiso, ¿puedo pasar?"], "*Con permiso, ¿puedo pasar?* —*Sí, claro. Pase.*", {
      wrong: [{ answer: "¿Podo pasar?", ...irregular("*o → ue*: *¿Puedo pasar?*") }],
      placeholder: "¿Puedo…?",
    }),
    own(
      "U10.L13.a14",
      "G13",
      "*¿Qué haces el lunes?* Answer with a verb you know.",
      "El lunes trabajo.",
      `^((el|los) lunes )?(yo )?(trabajo|estudio|camino|como|leo|escribo|voy|hablo|tomo|escucho|cocino|compro|vendo|aprendo|hago la tarea)( ${WORDS})?( el lunes)?$`,
      "*Trabajo. Estudio. Voy al…*: the activity's own verb.",
      { wrong: [{ answer: "Hago trabajo.", feedback: "Answer with the activity's own verb: *Trabajo*.", tag: "hacer-calco" }, { answer: "El lunes hago trabajo.", feedback: "Answer with the activity's own verb: *El lunes trabajo*.", tag: "hacer-calco" }], placeholder: "El lunes…" },
    ),
    turn(
      "U10.L13.a15",
      "G13",
      "At the counter of the café. Order two things with *quiero* and *por favor*.",
      "Quiero un café y un pan, por favor.",
      `^((buenos d[ií]as|buenas tardes|hola)[.,!]? )?(yo )?quiero ${NUMBER} ${WORDS} y ${NUMBER} ${WORDS},? por favor$`,
      "*Quiero un café y un pan, por favor.*",
      { wrong: [{ answer: "Quiero un café y un pan.", feedback: "Add *por favor*.", tag: "por-favor" }] },
    ),
    wrapup("U10.L13.a16", ["*quiero…, por favor*; *¿Puedo…?* / *¿Puedo pasar?*; *¿Qué haces?* → answer with another verb.", "*queremos, podemos*: *nosotros* keeps the stem."], ["Next, after at least a day: the Unit 10 check."]),
  ],
};

// ---------------------------------------------------------------------------
// U10.L14 — unit check

const L14: Lesson = {
  id: "U10.L14",
  slug: "u10-l14",
  title: "Comprobación de la Unidad 10",
  profile: "CP",
  minutes: "12–15",
  objective: "Show, without help and with new people, verbs and situations, what you can do with pronouns, regular verbs, ser, estar, tener, ir, querer and hacer.",
  version: "1",
  after: ["U10.L13"],
  spacedDays: 1,
  activities: [
    {
      id: "U10.L14.a01",
      kind: "explain",
      step: 1,
      title: "The Unit 10 check",
      concepts: [],
      blocks: [
        { kind: "text", text: "Five short parts, all new: choosing *tú, usted* or *ustedes*; new verbs; who does the action; a text to complete; and writing about yourself and someone else. Then a short scene at a neighbourhood course." },
        { kind: "note", text: "Nothing gets locked. The result tells you what to review. Your place is saved if you stop." },
      ],
    },
    write("U10.L14.a02", "P02", "Your older neighbour, Doña Elena: ask how she is.", ["¿Cómo está usted?", "¿Cómo está?"], "*¿Cómo está usted?*", {
      wrong: [{ answer: "¿Cómo estás?", ...tuUsted("An older neighbour: *usted*.") }],
      placeholder: "¿Cómo…?",
    }),
    write("U10.L14.a03", "G119", "Your friend's son, about eight: ask his name.", ["¿Cómo te llamas?", "¿Cómo te llamas tú?"], "*¿Cómo te llamas?*", {
      wrong: [{ answer: "¿Cómo se llama usted?", ...tuUsted("A child: *tú*.") }, { answer: "¿Qué te llamas?", feedback: "*¿Cómo te llamas?*", tag: "como-que" }],
      placeholder: "¿Cómo…?",
    }),
    write("U10.L14.a04", "P02", "A group of co-workers: ask how they are.", ["¿Cómo están?", "¿Cómo están ustedes?"], "*¿Cómo están?*: *ustedes* for every group.", {
      wrong: [{ answer: "¿Cómo estáis?", feedback: "That's Spain: *¿Cómo están?*", tag: "vosotros" }, { answer: "¿Cómo está usted?", feedback: "A group: *¿Cómo están ustedes?*", tag: "ustedes-plural" }],
      placeholder: "¿Cómo…?",
    }),
    form("U10.L14.a05", "G11", "cantar", "to sing, a new verb", "nosotros", "cantamos", "*cant- + -amos*."),
    form("U10.L14.a06", "G12", "correr", "to run, a new verb", "tú", "corres", "*corr- + -es*.", { wrong: [{ answer: "corras", ...group("*-er* takes *e*: *corres*.") }] }),
    form("U10.L14.a07", "G12", "subir", "to go up, a new verb", "nosotros", "subimos", "*-ir*, *nosotros*: *subimos*.", { wrong: [{ answer: "subemos", ...group("*-ir* keeps its *i*: *subimos*.") }] }),
    write("U10.L14.a08", "G05", "*Vives en Puebla, ¿no?* Who lives in Puebla? *Escribe* the pronoun.", ["tú"], "*-es* → *tú*.", {
      wrong: [{ answer: "tu", feedback: "The pronoun takes the mark: *tú*.", tag: "tilde-tu" }],
      placeholder: "who",
    }),
    write("U10.L14.a09", "G05", "*Cocinamos los domingos.* Who cooks? *Escribe* the pronoun.", ["nosotros", "nosotras"], "*-amos* → *nosotros*.", { placeholder: "who" }),
    write("U10.L14.a10", "G08", "Complete with *ser* or *estar*: *Rosa ___ enfermera. Hoy ___ en la clínica.* *Escribe* both verbs, with a comma.", ["es, está", "es está", "es y está"], "*Rosa es enfermera* (job). *Hoy está en la clínica* (where).", {
      wrong: [{ answer: "está, es", ...serEstar("Job → *es*; where → *está*.") }, { answer: "está, está", ...serEstar("A job: *es enfermera*.") }, { answer: "es, es", ...serEstar("Where: *está en la clínica*.") }],
      placeholder: "es, …",
    }),
    write("U10.L14.a11", "G09", "Complete with *tener* and *ir*: *Nosotros ___ dos hijos. El sábado ___ al parque.* *Escribe* both verbs, with a comma.", ["tenemos, vamos", "tenemos vamos", "tenemos y vamos"], "*tenemos* (we have), *vamos* (we go).", {
      wrong: [{ answer: "tienemos, vamos", ...irregular("*nosotros* keeps *ten-*: *tenemos*.") }],
      placeholder: "…, …",
    }),
    own(
      "U10.L14.a12",
      "G08",
      "About you: where you're from and how you are today. *Soy de… Estoy…*",
      "Soy de Denver. Estoy bien.",
      `^(yo )?soy de ${WORDS}?([.,!]? | y )(hoy )?(yo )?estoy ${STATE}( hoy)?$`,
      "*Soy de…* (where from: *ser*). *Estoy…* (how: *estar*).",
      { wrong: [{ answer: "Estoy de Denver. Soy bien.", ...serEstar("From → *soy de*; how → *estoy*.") }], placeholder: "Soy de…" },
    ),
    own(
      "U10.L14.a13",
      "G09",
      "About someone you know: their name, and something they have.",
      "Ella se llama Ana. Tiene un perro.",
      `^((él|el|ella) )?se llama ${W}( ${W})?[.,!]? (y )?((él|el|ella) )?tiene (un|una|unos|unas|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\\d+) ${WORDS}$`,
      "*Se llama… Tiene…*",
      { wrong: [{ answer: "Ella se llama Ana. Tengo un perro.", ...subjectVerb("About her: *tiene*.") }], placeholder: "Se llama…" },
    ),
    turn(
      "U10.L14.a14",
      "G06",
      "First day at a neighbourhood course. The coordinator asks. Answer: your name and where you're from.",
      "Me llamo Sam. Soy de Denver.",
      `^((buenas tardes|buenos d[ií]as|hola)[.,!]? )?(me llamo|soy|mi nombre es) ${WORDS}([.,!]? | y )soy de ${WORDS}$`,
      "*Me llamo… Soy de…*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Coordinador", es: "Buenas tardes. ¿Cómo se llama usted? ¿De dónde es?", en: "Good afternoon. What's your name? Where are you from?" }] },
        wrong: [{ answer: "Me llamo Sam. Estoy de Denver.", ...serEstar("From → *soy de*.") }],
      },
    ),
    turn(
      "U10.L14.a15",
      "G10",
      "A classmate (*tú*) asks two questions. Answer both.",
      "Vivo en la colonia Roma. Voy a casa.",
      `^(yo )?vivo en ${WORDS}?([.,!]? | y )(despu[eé]s( de la clase)? )?(yo )?voy (al|a la|a(?! el )) ${WORDS}( despu[eé]s( de la clase)?)?$`,
      "*Vivo en… Voy al… / a la… / a casa.*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Compañera", es: "¿Dónde vives? ¿Adónde vas después de la clase?", en: "Where do you live? Where are you going after class?" }] },
        wrong: [{ answer: "Vivo en la colonia Roma. Voy a el mercado.", feedback: "*a + el* join: *al mercado*.", tag: "al-contraccion" }],
      },
    ),
    wrapup("U10.L14.a16", ["Pronouns and *tú/usted/ustedes*, regular verbs (even new ones), *ser, estar, tener, ir, querer, hacer*."], ["Next: Unit 11, saying no and asking questions with these verbs."]),
  ],
};

export const UNIT_10: Unit = {
  id: "U10",
  slug: "u10",
  number: 10,
  level: "a1",
  course: "A1.1",
  title: "Verbos, infinitivos y pronombres básicos",
  english: "Verbs and who does them",
  purpose:
    "How a Spanish verb works: the ending says who. Choose tú, usted or ustedes as people do in Mexico, conjugate regular verbs (even new ones), and use ser, estar, tener, ir, querer, poder and hacer to talk about yourself and others.",
  note: "From this unit on, grammar counts toward mastery. A few sentences can be heard as dictation once their recordings are reviewed; until then they're read.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14],
};
