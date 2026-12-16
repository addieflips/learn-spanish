// Unit 33 — Antes y ahora (Course B1.1, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §2, Unidad 33 (U33.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Change and continuity (G52): soler + infinitive in the present and the
// imperfect (part 1); ya no, todavía, seguir + gerund, dejar de (part 2).
// Then a chronicle of a Mexico City neighbourhood, a two-paragraph text
// about one's own life before and now, a reunion with Iván, and the check.
// B1 language (CB1-3): explanations in simple Spanish with one short
// «In English:» note per new rule; comprehension answers in Spanish or
// English (CB1-4); open writing checked by target elements, rubric pending
// (CB1-9). Santa María la Ribera and its Moorish kiosk are real places; the
// bakery and the beach are made up. Doña Chayo's opinion is her own and
// balanced (some changes good, some not).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, NO_IMPF_SLIPS, PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_33_CONTENT_KEY = "sobremesa-lesson-content-u33";

const CARD = {
  costumbre: "medio-vida-y-sociedad-costumbre",
  seguir: "basico-verbos-comunes-1-seguir",
  mudarse: "basico-verbos-comunes-3-mudarse",
  colonia: "basico-lugares-colonia",
  ruidoso: "medio-adjetivos-utiles-2-ruidoso",
  yaNoTengoHambre: "frases-ya-todavia-ya-no-tengo-hambre",
  todaviaEstoy: "frases-ya-todavia-todavia-estoy-en-la-oficina",
  antesTrabajaba: "frases-medio-el-imperfecto-antes-trabajaba-en-un-banco",
  dondeVivias: "frases-medio-el-imperfecto-donde-vivias-antes",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** An infinitive, with a pronoun attached or not (*levantarme*). */
const INF_R = `(ir(me|te|se|nos)?|${W}(ar|er|ir)(me|te|se|nos|lo|la|los|las)?)`;
/** *Soler* in the present + infinitive. */
const SOLER_NOW = `(suelo|sueles|suele|solemos|suelen) ${INF_R}`;
/** *Soler* in the imperfect + infinitive. */
const SOLER_PAST = `(sol[ií]a|sol[ií]as|sol[ií]amos|sol[ií]an) ${INF_R}`;
const SOLER = `(${SOLER_NOW}|${SOLER_PAST})`;
/** No preterite of *soler* (*solí, solió*) and no *soler de*. */
const NO_SOLI = `(?!.*${at("(sol[ií]|soli[oó]|solimos|solieron|soliste)")})(?!.*${at("(suelo|sueles|suele|solemos|suelen|sol[ií]a|sol[ií]as|sol[ií]amos|sol[ií]an) de")})`;
/** A gerund, alone or with a pronoun attached. */
const GER = "[a-záéíóúñü]+ndo(me|te|se|nos|lo|la|los|las)?";
const SEGUIR_GER = `(sigo|sigues|sigue|seguimos|siguen|segu[ií]a|segu[ií]amos|segu[ií]an) ${GER}`;
/** Change or continuity: *ya no, todavía, seguir* + gerund, *dejar de*. */
const CHANGE = `(ya no|todav[ií]a|${SEGUIR_GER}|(dej[eé]|dej[oó]|dejamos|dejaron) de)`;
/** No *no ya* and no *seguir* + infinitive. */
const NO_CHANGE_SLIPS = `(?!.*${at("no ya")})(?!.*${at(`(sigo|sigues|sigue|seguimos|siguen) (a )?${W}(ar|er|ir)`)})`;
/** Any comparison (G33). */
const COMPARE = `((m[aá]s|menos)( ${W}){0,2} que|tan ${W}( ${W})? como|tant[oa]s?( ${W}){0,2} como|(mejor|peor|mayor|menor)(es)?( que)?|m[aá]s ${W}|menos ${W})`;
/** An opinion. */
const OPINION = "(me gusta|me gustan|no me gusta|no me gustan|me encanta|me parece|creo que|pienso que|para m[ií]|est[aá] (bien|mal)|es (mejor|peor|bueno|malo|triste|una l[aá]stima)|extra[ñn]o|prefiero|qu[eé] bueno|qu[eé] l[aá]stima|me da (tristeza|gusto))";

const soliTag = (feedback: string) => ({ feedback, tag: "soler-preterito" });
const yaNoTodavia = (feedback: string) => ({ feedback, tag: "ya-no-todavia" });
const seguirInf = (feedback: string) => ({ feedback, tag: "seguir-infinitivo" });
const habitPret = (feedback: string) => ({ feedback, tag: "habito-preterito" });

// ---------------------------------------------------------------------------
// U33.L01

const CUSTOMS = "Antes solía levantarme tarde y solía comer en la calle. Ahora suelo levantarme a las seis y suelo cocinar en casa.";
const SUNDAYS = "Cuando era niña, los domingos solíamos comer en casa de mi abuela. Después solíamos ir al parque. Ahora mi familia suele comer en un restaurante y en la tarde solemos ver una película.";

const L01: Lesson = {
  id: "U33.L01",
  slug: "u33-l01",
  title: "Solía ir al mercado",
  profile: "GR",
  minutes: "8–10",
  objective: "Say what you usually do and what you used to do with soler + infinitive.",
  version: "1",
  after: ["U32.L07"],
  activities: [
    {
      id: "U33.L01.a01",
      kind: "explain",
      step: 2,
      title: "Soler + infinitivo",
      concepts: ["G52"],
      blocks: [
        { kind: "text", text: "*Soler* + infinitivo dice lo que haces normalmente. En presente: *suelo comer a las tres* (= normalmente como a las tres). En pasado, solo en **imperfecto**: *solía ir al mercado los sábados*. Cambia la raíz, o → ue: *suelo, sueles, suele, solemos, suelen*." },
        {
          kind: "examples",
          items: [
            { es: "Los domingos solíamos comer en casa de mi abuela.", en: "on Sundays we used to eat at my grandmother's" },
            { es: "¿A qué hora sueles salir del trabajo?", en: "what time do you usually leave work?" },
            { es: "Antes solía tomar el metro; ahora voy en bici.", en: "I used to take the metro; now I cycle" },
            { es: "Acostumbro desayunar fuerte.", en: "very common in Mexico: *acostumbrar* + infinitive = soler" },
          ],
        },
        { kind: "note", text: "Sin *de*: *suelo comer*, no *suelo de comer*. Y para costumbres no se usa el pretérito (*solí*)." },
        { kind: "note", text: "**In English:** *soler* = to usually do; *solía* = used to. *Acostumbrar* + infinitive means the same and is very common in Mexico." },
      ],
    },
    write("U33.L01.a02", "G52", "*Cambia* con *soler*: «Normalmente como a las tres.»", ["Suelo comer a las tres"], "*Normalmente como → suelo comer.*", {
      activityType: "GU",
      placeholder: "con soler",
      wrong: [{ answer: "Suelo de comer a las tres", feedback: "Sin *de*: *suelo comer*.", tag: "soler-de" }],
    }),
    write("U33.L01.a03", "G52", "*Soler*, con *nosotros*, en presente:", ["solemos"], "*Nosotros* no cambia la raíz: *solemos*.", { activityType: "GU", placeholder: "la forma" }),
    write("U33.L01.a04", "G52", "*Soler*, con *ella*, en presente:", ["suele"], "o → ue: *suele*.", {
      activityType: "GU",
      placeholder: "la forma",
      wrong: [{ answer: "sole", feedback: "La raíz cambia: *suele*.", tag: "soler-raiz" }],
    }),
    pick(
      "U33.L01.a05",
      "G52",
      "«Antes ___ ir al mercado los sábados.»",
      ["solía", "solí"],
      0,
      "Una costumbre del pasado: *solía*.",
      { wrong: { 1: soliTag("Para costumbres, el imperfecto: *solía*.") } },
    ),
    write("U33.L01.a06", "G52", "Encuesta de hábitos. *Contesta* con *soler*: ¿A qué hora sueles cenar?", ["Suelo cenar a las nueve"], "*Suelo cenar a las…*", {
      long: true,
      placeholder: "Suelo…",
      pattern: `^(?=.*${at(`suelo cenar`)})${NO_SOLI}${PARA}$`,
      wrong: [{ answer: "Solo ceno a las nueve", feedback: "*Solo* = only. Con *soler*: *suelo cenar*.", tag: "soler-raiz" }],
    }),
    write("U33.L01.a07", "G52", "*Contesta*: ¿Qué solías hacer los domingos cuando eras niño o niña?", ["Solía jugar fútbol con mis primos"], "*Solía* + infinitivo.", {
      long: true,
      placeholder: "Solía…",
      pattern: `^(?=.*${at(SOLER_PAST)})${NO_SOLI}${PARA}$`,
      wrong: [{ answer: "Solí jugar fútbol con mis primos", ...soliTag("Para costumbres, el imperfecto: *solía jugar*.") }],
    }),
    write("U33.L01.a08", "G52", "*Contesta*: ¿Qué sueles hacer después del trabajo o de la escuela?", ["Suelo descansar un rato y después cocino"], "*Suelo* + infinitivo.", {
      long: true,
      placeholder: "Suelo…",
      pattern: `^(?=.*${at(SOLER_NOW)})${NO_SOLI}${PARA}$`,
    }),
    own(
      "U33.L01.a09",
      "G52",
      "*Escribe* dos costumbres tuyas de antes y dos de ahora, con *soler*.",
      CUSTOMS,
      `^${times(2, SOLER_PAST)}${times(2, SOLER_NOW)}${NO_SOLI}${notCopy(CUSTOMS)}${PARA}$`,
      "What counts: *solía* + infinitive twice and *suelo* + infinitive twice.",
      { long: true },
    ),
    own(
      "U33.L01.a10",
      "G52",
      "*Describe* en 4 oraciones los domingos de tu familia cuando eras niño o niña, y ahora.",
      SUNDAYS,
      `^${words(20)}(?=.*${at(SOLER_PAST)})(?=.*${at(SOLER_NOW)})${NO_SOLI}${NO_IMPF_SLIPS}${notCopy(SUNDAYS)}${PARA}$`,
      "What counts: *solíamos* for then and *solemos / suele* for now.",
      { long: true },
    ),
    wrapup(
      "U33.L01.a11",
      ["*Suelo* + infinitive for what you usually do; *solía* for what you used to do.", "No *de* after *soler*, and no preterite (*solí*) for habits."],
      ["Next: *ya no, todavía, seguir*: what changed and what didn't."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U33.L02

const HANA_PHOTOS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foto 1 · Hana en 2015", es: "Hana vive en Tokio. Fuma. Juega tenis los sábados. Trabaja en un banco." },
    { who: "Foto 2 · Hana hoy", es: "Hana vive en Puebla. No fuma. Juega tenis los sábados. Trabaja en un banco." },
  ],
};
const SIX = "Ya no vivo con mis papás. Todavía tengo el mismo coche. Sigo estudiando español. Dejé de tomar refresco.";
const FRIEND = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Marco, un amigo de la universidad", es }] });
const STILL_JOB = "Ya no, ahora trabajo en una escuela.";
const STILL_CITY = "Sí, todavía vivo en Querétaro, pero en otra colonia.";

const L02: Lesson = {
  id: "U33.L02",
  slug: "u33-l02",
  title: "Ya no, todavía",
  profile: "GR",
  minutes: "8–10",
  objective: "Mark change (ya no, dejar de) and continuity (todavía, seguir + gerund).",
  version: "1",
  after: ["U33.L01"],
  activities: [
    {
      id: "U33.L02.a01",
      kind: "explain",
      step: 2,
      title: "Cuatro casillas",
      concepts: ["G52"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "ya · Ya trabajo.", en: "algo empezó" },
            { es: "todavía no · Todavía no trabajo.", en: "algo no ha empezado" },
            { es: "ya no · Ya no fumo.", en: "algo terminó" },
            { es: "todavía · Todavía vivo con mis papás. = Sigo viviendo con mis papás.", en: "algo continúa" },
          ],
        },
        { kind: "text", text: "*Seguir* cambia e → i (*sigo, sigues, sigue*) y va con **gerundio**: *sigo trabajando*. *Dejar de* + infinitivo = parar una costumbre: *dejé de fumar*." },
        {
          kind: "examples",
          items: [
            { es: "Ya no vivo en Toluca, pero todavía tengo amigos allá.", en: "" },
            { es: "Mi abuelo sigue trabajando a los 75 años.", en: "" },
            { es: "—¿Todavía juegas fútbol? —Ya no, me lastimé la rodilla.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** *ya no* = not anymore; *todavía* = still; *seguir* + -ndo = to keep doing (not *seguir a* + infinitive); *dejar de* = to stop doing." },
      ],
    },
    pick("U33.L02.a02", CARD.yaNoTengoHambre, "«Ya no fumo.»", ["Algo terminó.", "Algo continúa.", "Algo empezó."], 0, "*Ya no*: antes sí, ahora no."),
    pick("U33.L02.a03", CARD.todaviaEstoy, "«Todavía vivo con mis papás.»", ["Algo continúa.", "Algo terminó.", "Algo no ha empezado."], 0, "*Todavía*: antes sí y ahora también."),
    pick("U33.L02.a04", "G52", "«Todavía no trabajo.»", ["Algo no ha empezado.", "Algo terminó.", "Algo continúa."], 0, "*Todavía no*: no ha empezado (pero va a empezar)."),
    write("U33.L02.a05", CARD.seguir, "*Cambia* con *seguir*: «Todavía vivo con mis papás.»", ["Sigo viviendo con mis papás"], "*Todavía vivo → sigo viviendo.*", {
      activityType: "GU",
      long: true,
      placeholder: "Sigo…",
      wrong: [
        { answer: "Sigo vivir con mis papás", ...seguirInf("*Seguir* + gerundio: *sigo viviendo*.") },
        { answer: "Sigo a vivir con mis papás", ...seguirInf("*Seguir* + gerundio, sin *a*: *sigo viviendo*.") },
      ],
    }),
    write("U33.L02.a06", CARD.seguir, "*Completa*: «Mi abuelo ___ (seguir, trabajar) a los 75 años.»", ["sigue trabajando"], "*Sigue trabajando.*", {
      placeholder: "seguir + gerundio",
      wrong: [
        { answer: "sigue a trabajar", ...seguirInf("*Seguir* + gerundio: *sigue trabajando*.") },
        { answer: "sigue trabajar", ...seguirInf("*Seguir* + gerundio: *sigue trabajando*.") },
        { answer: "sege trabajando", feedback: "e → i: *sigue*.", tag: "seguir-raiz" },
      ],
    }),
    write("U33.L02.a07", "G52", "*Mira* las fotos de Hana. *Escribe* una oración sobre el cigarro.", ["Hana ya no fuma"], "Antes fumaba, ahora no: *ya no fuma*.", {
      long: true,
      scene: HANA_PHOTOS,
      pattern: `^(?=.*(${at("ya no fuma")}|${at("dej[oó] de fumar")}))${PARA}$`,
      wrong: [
        { answer: "Hana todavía fuma", ...yaNoTodavia("En la foto 2 no fuma: *ya no fuma*.") },
        { answer: "Hana no ya fuma", feedback: "El orden es *ya no*: *ya no fuma*.", tag: "no-ya" },
      ],
    }),
    write("U33.L02.a08", "G52", "Ahora sobre el tenis.", ["Hana todavía juega tenis los sábados", "Hana sigue jugando tenis los sábados"], "Antes y ahora: *todavía juega* o *sigue jugando*.", {
      long: true,
      scene: HANA_PHOTOS,
      pattern: `^(?=.*(${at("todav[ií]a juega")}|${at("sigue jugando")}))${PARA}$`,
      wrong: [{ answer: "Hana ya no juega tenis", ...yaNoTodavia("En las dos fotos juega tenis: *todavía juega*.") }],
    }),
    write("U33.L02.a09", "G52", "Y sobre dónde vive.", ["Hana ya no vive en Tokio", "Hana ya no vive en Tokio, ahora vive en Puebla"], "*Ya no vive en Tokio*; ahora vive en Puebla.", {
      long: true,
      scene: HANA_PHOTOS,
      pattern: `^(?=.*(${at("ya no vive en tokio")}|${at("se mud[oó] a puebla")}))${PARA}$`,
      wrong: [{ answer: "Hana todavía vive en Tokio", ...yaNoTodavia("En la foto 2 vive en Puebla: *ya no vive en Tokio*.") }],
    }),
    own(
      "U33.L02.a10",
      "G52",
      "*Escribe* cuatro oraciones verdaderas sobre ti: con *ya no*, con *todavía*, con *seguir* + gerundio y con *dejar de*.",
      SIX,
      `^(?=.*${at("ya no")})(?=.*${at("todav[ií]a")})(?=.*${at(SEGUIR_GER)})(?=.*${at("(dej[eé]|dejamos) de")})${NO_CHANGE_SLIPS}${notCopy(SIX)}${PARA}$`,
      "What counts: *ya no*, *todavía*, *sigo* + gerund and *dejé de*.",
      { long: true },
    ),
    turn(
      "U33.L02.a11",
      "G52",
      "*Contesta* a Marco.",
      STILL_JOB,
      `^(?=.*${at(CHANGE)})${NO_CHANGE_SLIPS}${notCopy(STILL_JOB)}${PARA}$`,
      "What counts: *ya no*, *todavía* or *sigo* + gerund.",
      { long: true, scene: FRIEND("¡Hola! ¡Cuánto tiempo! ¿Sigues en el mismo trabajo?") },
    ),
    turn(
      "U33.L02.a12",
      "G52",
      "*Contesta* a Marco.",
      STILL_CITY,
      `^(?=.*${at(CHANGE)})${NO_CHANGE_SLIPS}${notCopy(STILL_CITY)}${PARA}$`,
      "What counts: *todavía vivo…* or *ya no vivo…*",
      { long: true, scene: FRIEND("¿Y todavía vives en la misma ciudad?") },
    ),
    wrapup(
      "U33.L02.a13",
      ["*Ya no* = not anymore; *todavía* = still; *sigo* + gerund = I keep doing; *dejé de* = I stopped.", "*Ya no*, never *no ya*; *seguir* + gerund, never + infinitive."],
      ["Next: a neighbourhood that changed, in doña Chayo's words."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U33.L03

const CHRONICLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Crónica · «Mi colonia», por doña Chayo", es: "Llegué a Santa María la Ribera en 1975, cuando tenía veinte años. En ese tiempo la colonia era muy tranquila. Había un cine de barrio en la esquina de mi calle y los domingos solíamos ver dos películas por el mismo boleto. Los niños jugaban fútbol en la calle porque casi no pasaban coches. Todos nos conocíamos: el señor del pan, la señora de las flores, el vecino de toda la vida que arreglaba relojes." },
    { who: "Doña Chayo", es: "Ahora la colonia es muy distinta. El cine ya no existe: en su lugar hay un edificio de departamentos nuevos. Hay muchas cafeterías y gente joven que trabaja con su computadora. Hay más tráfico y los precios subieron mucho; algunos vecinos de toda la vida se mudaron porque ya no podían pagar la renta." },
    { who: "Doña Chayo", es: "Pero no todo cambió. El kiosco morisco sigue en el mismo lugar, en la Alameda, y los sábados todavía hay músicos ahí. El mercado todavía abre todos los días, y yo sigo comprando ahí mis verduras. Para mí, el mercado es el corazón de la colonia: ahí te enteras de todo y ahí todos se saludan." },
    { who: "Doña Chayo", es: "¿Que si me gustan los cambios? Unos sí y otros no. Me gusta ver la colonia con vida, con jóvenes y con negocios nuevos. Me da tristeza no ver a mis vecinos de antes. Pero yo de aquí no me voy." },
  ],
};
const MY_CITY = "En mi ciudad ahora hay más ciclovías y eso me parece muy bueno. Pero ya no hay tantos parques como antes y eso no me gusta.";

const L03: Lesson = {
  id: "U33.L03",
  slug: "u33-l03",
  title: "La ciudad que cambió",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a chronicle about how a Mexico City neighbourhood changed: what was there, what is gone, what stayed, and how the writer feels.",
  version: "1",
  after: ["U33.L02"],
  activities: [
    {
      id: "U33.L03.a01",
      kind: "explain",
      step: 1,
      title: "Antes y ahora en la colonia",
      concepts: [],
      blocks: [
        { kind: "text", text: "Doña Chayo, la vecina de Lucía, escribió sobre su colonia, Santa María la Ribera, en la Ciudad de México. Mientras lees, haz dos columnas en tu cabeza (o en un papel): **antes** y **ahora**." },
        { kind: "note", text: "Palabras: *la colonia* (el barrio), *el cine de barrio* (un cine pequeño de la colonia), *el vecino de toda la vida* (que vive ahí desde siempre), *el kiosco* (una construcción en el parque, para música), *enterarse* (saber una noticia)." },
        { kind: "note", text: "**In English:** read doña Chayo's chronicle with two columns in mind, before and now. Answer in Spanish or English. The audio version joins when reviewed audio is ready." },
      ],
    },
    read("U33.L03.a02", "G52", "*Lee y contesta*: ¿qué solían hacer los domingos en 1975?", CHRONICLE, ["(cine|movie|pelicul|film)"], "Solían ver dos películas en el cine de barrio.", "*Los domingos solíamos ver dos películas por el mismo boleto.*"),
    read("U33.L03.a03", "G52", "*Contesta*: ¿qué hay ahora donde estaba el cine?", CHRONICLE, ["(edificio|building|apartment|departamento|flat|condo)"], "Un edificio de departamentos nuevos.", "*El cine ya no existe: en su lugar hay un edificio de departamentos nuevos.*", { not: "(cafeter|cafe)" }),
    read("U33.L03.a04", "G52", "*Contesta*: ¿por qué se mudaron algunos vecinos?", CHRONICLE, ["(renta|rent|precio|price|expensive|caro|pagar|pay|afford|money|dinero)"], "Porque ya no podían pagar la renta.", "*Ya no podían pagar la renta.*"),
    read("U33.L03.a05", CARD.seguir, "*Contesta*: ¿qué sigue igual? (una cosa)", CHRONICLE, ["(kiosco|kiosko|kiosk|mercado|market|music|musico)"], "El kiosco sigue en el mismo lugar y el mercado todavía abre todos los días.", "*El kiosco morisco sigue en el mismo lugar… el mercado todavía abre todos los días.*"),
    read("U33.L03.a06", "G52", "*Contesta en una frase*: ¿de qué habla el texto?", CHRONICLE, ["(cambi|change|antes|before|now|ahora|then|was|era)"], "De cómo cambió su colonia desde 1975: qué ya no hay y qué sigue igual.", "The main idea: how the neighbourhood changed, and what stayed."),
    read(
      "U33.L03.a07",
      "G52",
      "*¿Por qué crees que* doña Chayo dice que el mercado es «el corazón» de la colonia?",
      CHRONICLE,
      ["(gente|people|saluda|greet|hello|know|conoc|entera|news|noticia|center|centro|important|meet|junt|together|todos|everyone|communit|comunidad|vida|life|alive|every day|todos los dias)"],
      "Porque ahí se encuentra la gente: todos se saludan y se enteran de todo.",
      "Any reason from the text counts: people meet and greet there, news goes around there, it's open every day.",
    ),
    read(
      "U33.L03.a08",
      "G52",
      "¿Cómo se siente doña Chayo con los cambios: triste, contenta o las dos cosas?",
      CHRONICLE,
      ["(dos|both|mix|ambas|y triste|y contenta|and sad|and happy|sad and|happy and|triste pero|contenta pero|unos si|some)"],
      "Las dos cosas: le gusta ver la colonia con vida, pero le da tristeza no ver a sus vecinos.",
      "Both: *unos sí y otros no*. She likes the life and the new businesses, and misses her old neighbours.",
    ),
    bank("U33.L03.a11", "G52", "Antes de escribir, ordena una idea en tus dos columnas: *En 1975 ___ un cine; ahora hay departamentos.*", ["hubo", "había", "hay"], 1, "Para describir cómo era antes, imperfecto: *había un cine*.", { wrong: { 0: { feedback: "Es una descripción del pasado, no un hecho puntual: *había*.", tag: "preterito-por-habito" } } }),
    own(
      "U33.L03.a09",
      "G52",
      "*Escribe* dos o tres oraciones sobre tu ciudad: un cambio que te parece bueno y uno que no.",
      MY_CITY,
      `^${words(12)}(?=.*${at(OPINION)})(?=.*${at("(ya no|ahora|antes|todav[ií]a|sigue|siguen|hay m[aá]s|hay menos)")})${NO_CHANGE_SLIPS}${notCopy(MY_CITY)}${PARA}$`,
      "What counts: a change (*ahora hay…, ya no hay…*) and your opinion (*me gusta, me parece…*).",
      { long: true },
    ),
    wrapup(
      "U33.L03.a10",
      ["You followed a chronicle in two columns: before and now.", "You read a mixed opinion: *unos sí y otros no*."],
      ["Next: your own life before and now, and a reunion with Iván."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U33.L04

const MY_LIFE =
  "Cuando era estudiante, vivía en Guadalajara con tres amigos. Solía levantarme tarde y casi nunca cocinaba: solíamos comer tacos en la esquina. Los fines de semana íbamos a bailar y regresábamos muy tarde.\n\nAhora todo es diferente. Vivo sola en Puebla y me levanto a las seis. Ya no como en la calle porque prefiero cocinar, y mi vida es más tranquila que antes. Todavía me gusta bailar, pero ya no salgo todos los sábados. Sigo hablando con mis amigos de la universidad cada semana. Creo que ahora estoy mejor, aunque a veces extraño esa vida tan libre.";
const IVAN = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Iván, un compañero de la prepa", es }] });
const JOB = "Ya no, ahora trabajo en un hospital.";
const PUEBLA = "No, en realidad yo vivía en Toluca. Mi prima vivía en Puebla.";
const FOOTBALL = "Ya no, pero sigo corriendo en el parque.";
const WEEKENDS = "Solíamos ir al cine y comer pizza.";

const L04: Lesson = {
  id: "U33.L04",
  slug: "u33-l04",
  title: "Antes y ahora",
  profile: "ES",
  minutes: "12–14",
  objective: "Compare your life before and now in two paragraphs, and catch up with an old classmate.",
  version: "1",
  after: ["U33.L03"],
  activities: [
    {
      id: "U33.L04.a01",
      kind: "explain",
      step: 5,
      title: "Mi vida antes y ahora",
      concepts: ["G52", "G38"],
      blocks: [
        { kind: "text", text: "**Párrafo 1: cómo era antes** (imperfecto, *solía*). **Párrafo 2: cómo es ahora**: qué ya no haces, qué sigue igual, una comparación y tu opinión." },
        { kind: "text", text: "*Cuando era estudiante, solía levantarme tarde y casi nunca cocinaba. Ahora me levanto a las seis y ya no como en la calle…*" },
        { kind: "note", text: "Cuidado: para un hábito del pasado, imperfecto. *Antes iba al mercado cada sábado*, no *fui*." },
        { kind: "note", text: "**In English:** paragraph 1 is then (imperfect, *solía*); paragraph 2 is now: what you don't do anymore, what's still the same, a comparison and your opinion." },
      ],
    },
    build(
      "U33.L04.a02",
      "G52",
      "*Ordena* el texto: primero antes, después ahora.",
      ["Cuando era estudiante, vivía en Guadalajara con tres amigos.", "Solía levantarme tarde y casi nunca cocinaba.", "Ahora todo es diferente: vivo sola y me levanto a las seis.", "Ya no como en la calle, pero sigo hablando con mis amigos.", "Creo que ahora estoy mejor."],
      "Antes (*era, vivía, solía*), ahora (*vivo, ya no, sigo*) y la opinión al final.",
    ),
    journal(
      "U33.L04.a03",
      "G52",
      "*Escribe* «Mi vida antes y ahora» (120–160 palabras, dos párrafos). Usa *soler* dos veces, *ya no / todavía / seguir* dos veces, una comparación y tu opinión.",
      MY_LIFE,
      `^${words(120)}${times(2, SOLER)}${times(2, CHANGE)}(?=.*${at(COMPARE)})(?=.*${at(OPINION)})${NO_SOLI}${NO_CHANGE_SLIPS}${NO_IMPF_SLIPS}${notCopy(MY_LIFE)}${PARA}$`,
      "What counts: at least 120 words, *soler* twice, *ya no / todavía / seguir* twice, a comparison (*más… que*) and your opinion. (Rubric pending.)",
    ),
    turn(
      "U33.L04.a04",
      "G52",
      "*Contesta* a Iván.",
      JOB,
      `^(?=.*${at(CHANGE)})${NO_CHANGE_SLIPS}${notCopy(JOB)}${PARA}$`,
      "What counts: *ya no*, *todavía* or *sigo* + gerund.",
      { long: true, scene: IVAN("¡No lo puedo creer! ¡Qué gusto verte! ¿Sigues trabajando en lo mismo?") },
    ),
    turn(
      "U33.L04.a05",
      CARD.dondeVivias,
      "Iván se equivoca. *Corrígelo* con amabilidad.",
      PUEBLA,
      `^(?=.*${at("(no|en realidad|m[aá]s bien|bueno|perd[oó]n|f[ií]jate|creo que te confundes|te confundes|me parece que)")})(?=.*${at("(viv[ií]a|vivo|nac[ií]|era|soy)")})${notCopy(PUEBLA)}${PARA}$`,
      "What counts: a gentle *no / en realidad…* and where you really lived (*yo vivía en…*).",
      { long: true, scene: IVAN("Oye, tú vivías en Puebla, ¿no?") },
    ),
    turn(
      "U33.L04.a06",
      "G52",
      "*Contesta* a Iván.",
      FOOTBALL,
      `^(?=.*${at(CHANGE)})${NO_CHANGE_SLIPS}${notCopy(FOOTBALL)}${PARA}$`,
      "What counts: *ya no*, *todavía* or *sigo* + gerund.",
      { long: true, scene: IVAN("¿Y todavía juegas fútbol los sábados?") },
    ),
    turn(
      "U33.L04.a07",
      "G52",
      "*Contesta* a Iván.",
      WEEKENDS,
      `^(?=.*${at(SOLER_PAST)})${NO_SOLI}${notCopy(WEEKENDS)}${PARA}$`,
      "What counts: *solía / solíamos* + infinitive.",
      { long: true, scene: IVAN("¿Te acuerdas? ¿Qué solíamos hacer los viernes en la prepa?") },
    ),
    wrapup(
      "U33.L04.a08",
      ["You compared then and now in two paragraphs, with *soler*, *ya no*, *todavía* and *seguir*.", "You caught up with Iván and corrected him kindly.", "Say three changes in your life out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the Unit 33 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U33.L05 — check

const INTERVIEW: Block = {
  kind: "dialogue",
  lines: [
    { who: "Entrevista · «La Voz de Santa María»", es: "Señor Fermín, ¿desde cuándo tiene la Panadería La Espiga?" },
    { who: "Señor Fermín", es: "Desde 1985. Antes la panadería era de mi papá. Yo empecé a trabajar aquí a los quince años." },
    { who: "La Voz", es: "¿Qué cambió en estos años?" },
    { who: "Señor Fermín", es: "Muchas cosas. Antes solíamos hornear con leña; ahora tenemos un horno eléctrico. Antes la gente compraba pan en la mañana y en la tarde. Ahora muchos compran pan en el súper, pero los domingos todavía hay fila para las conchas." },
    { who: "La Voz", es: "¿Y usted sigue trabajando todos los días?" },
    { who: "Señor Fermín", es: "Sí, sigo levantándome a las cuatro de la mañana. Ya no cargo los costales de harina, eso lo hace mi nieto, pero todavía hago el pan de muerto yo solo, con la receta de mi papá." },
    { who: "La Voz", es: "¿Le gustan los cambios?" },
    { who: "Señor Fermín", es: "Unos sí. El horno nuevo es más limpio. Pero extraño a los clientes de antes, que platicaban un rato conmigo." },
  ],
};
const BEACH: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foto 1 · Playa Las Garzas en 1990", es: "Pocas casas. Palapas de madera. Pescadores con sus lanchas. Niños que juegan en la arena. No hay hoteles." },
    { who: "Foto 2 · Playa Las Garzas hoy", es: "Hoteles altos. Mucha gente y música. Restaurantes caros. En la mañana, todavía hay pescadores con sus lanchas." },
  ],
};
const BEACH_MODEL =
  "En 1990 Playa Las Garzas era muy tranquila. Había pocas casas y las palapas eran de madera. Los pescadores solían salir en sus lanchas y los niños jugaban en la arena. Ahora todo es diferente: hay hoteles altos, restaurantes caros y mucha gente. Ya no es una playa tranquila, porque siempre hay música. Pero en la mañana todavía hay pescadores con sus lanchas. Creo que antes era más bonita.";

const L05: Lesson = {
  id: "U33.L05",
  slug: "u33-l05",
  title: "Comprobación de la Unidad 33",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can describe changes with soler, ya no, todavía and seguir, and understand a text that compares two times.",
  version: "1",
  after: ["U33.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U33.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: una entrevista con el señor Fermín, frases para cambiar, dos fotos de una playa y unos verbos en pasado. Contesta las preguntas en español o en inglés." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U33.L05.a02", "G52", "*Lee y contesta*: ¿cómo horneaban antes y cómo hornean ahora?", INTERVIEW, ["(lena|wood|fire|fuego)", "(electric)"], "Antes con leña; ahora con un horno eléctrico.", "*Antes solíamos hornear con leña; ahora tenemos un horno eléctrico.*"),
    read("U33.L05.a03", "G52", "*Contesta*: ¿qué sigue igual los domingos?", INTERVIEW, ["(fila|line|queue|concha)"], "Todavía hay fila para las conchas.", "*Los domingos todavía hay fila para las conchas.*"),
    read("U33.L05.a04", "G52", "*Contesta*: ¿qué ya no hace el señor Fermín, y quién lo hace ahora?", INTERVIEW, ["(costal|harina|flour|sack|bag|carry|carg|lift)", "(niet|grandson|grandchild|grandkid)"], "Ya no carga los costales de harina; los carga su nieto.", "*Ya no cargo los costales de harina, eso lo hace mi nieto.*"),
    read(
      "U33.L05.a05",
      "G52",
      "*¿Qué extraña* el señor Fermín, y por qué crees que lo extraña?",
      INTERVIEW,
      ["(cliente|customer|platic|chat|talk|convers|people|gente)"],
      "Extraña a los clientes de antes: platicaban con él y ahora la gente compra en el súper.",
      "*Extraño a los clientes de antes, que platicaban un rato conmigo.*",
    ),
    write("U33.L05.a06", "G52", "*Cambia* con *soler*: «Normalmente me levanto a las seis.»", ["Suelo levantarme a las seis", "Me suelo levantar a las seis"], "*Suelo levantarme* (o *me suelo levantar*).", {
      long: true,
      placeholder: "con soler",
      wrong: [{ answer: "Suelo de levantarme a las seis", feedback: "Sin *de*: *suelo levantarme*.", tag: "soler-de" }],
    }),
    write("U33.L05.a07", "G52", "*Cambia* con *soler*, en pasado: «De niño, normalmente comía en casa de mi abuela.»", ["De niño, solía comer en casa de mi abuela", "De niño solía comer en casa de mi abuela"], "*Solía comer*.", {
      long: true,
      placeholder: "con soler",
      wrong: [
        { answer: "De niño, solí comer en casa de mi abuela", ...soliTag("Para costumbres, el imperfecto: *solía comer*.") },
        { answer: "De niño solí comer en casa de mi abuela", ...soliTag("Para costumbres, el imperfecto: *solía comer*.") },
      ],
    }),
    write("U33.L05.a08", "G52", "*Cambia* con *ya no*: «Antes fumaba, pero ahora no.»", ["Ya no fumo"], "*Ya no fumo.*", {
      placeholder: "con ya no",
      wrong: [
        { answer: "Todavía fumo", ...yaNoTodavia("*Todavía* = sigues fumando. Aquí terminó: *ya no fumo*.") },
        { answer: "No ya fumo", feedback: "El orden es *ya no*: *ya no fumo*.", tag: "no-ya" },
      ],
    }),
    write("U33.L05.a09", CARD.seguir, "*Cambia* con *seguir*: «Todavía estudio inglés.»", ["Sigo estudiando inglés"], "*Sigo estudiando.*", {
      long: true,
      placeholder: "con seguir",
      wrong: [
        { answer: "Sigo estudiar inglés", ...seguirInf("*Seguir* + gerundio: *sigo estudiando*.") },
        { answer: "Sigo a estudiar inglés", ...seguirInf("*Seguir* + gerundio, sin *a*: *sigo estudiando*.") },
      ],
    }),
    write("U33.L05.a10", "G52", "*Cambia* con *todavía*: «Sigo viviendo con mis papás.»", ["Todavía vivo con mis papás"], "*Todavía vivo.*", {
      long: true,
      placeholder: "con todavía",
      wrong: [{ answer: "Ya no vivo con mis papás", ...yaNoTodavia("*Sigo viviendo* = continúa: *todavía vivo*.") }],
    }),
    own(
      "U33.L05.a11",
      "G52",
      "*Compara* las dos fotos en un párrafo (80–100 palabras): cómo era la playa, cómo es ahora, qué ya no hay y qué sigue igual.",
      BEACH_MODEL,
      `^${words(60)}${times(2, IMPF)}(?=.*${at("(ahora|hoy)")})${times(2, CHANGE)}${NO_CHANGE_SLIPS}${NO_SOLI}${NO_IMPF_SLIPS}${notCopy(BEACH_MODEL)}${PARA}$`,
      "What counts: about 80 words, the past in the imperfect, *ahora*, and *ya no / todavía* twice. (Rubric pending.)",
      { long: true, scene: BEACH },
    ),
    write("U33.L05.a12", "G51", "*Completa*: «Cuando tenía diez años, ___ (mudarse, nosotros) a Toluca.»", ["nos mudamos"], "Un hecho, una vez: *nos mudamos*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "nos mudábamos", feedback: "Pasó una vez: *nos mudamos*.", tag: "imperfecto-por-preterito" }],
    }),
    write("U33.L05.a13", "G38", "*Completa*: «En Toluca siempre ___ (hacer) frío en las mañanas.»", ["hacía"], "*Siempre*, en las mañanas: descripción, *hacía*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "hizo", ...habitPret("Es cómo era siempre: *hacía*.") }],
    }),
    write("U33.L05.a14", "G38", "*Completa*: «Antes ___ (ir, yo) al mercado cada sábado.»", ["iba"], "Un hábito: *iba*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "fui", ...habitPret("*Cada sábado* es un hábito: *iba*.") }],
    }),
    write("U33.L05.a15", "G51", "*Completa*: «El sábado pasado ___ (ir, yo) al súper con mi hermana.»", ["fui"], "Una vez: *fui*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "iba", feedback: "*El sábado pasado* pasó una vez: *fui*.", tag: "imperfecto-por-preterito" }],
    }),
    wrapup(
      "U33.L05.a16",
      ["Unit 33 check done: a text comparing two times, *soler*, *ya no*, *todavía*, *seguir*, and the past tenses again.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 34, *lo que he vivido*: the present perfect."],
    ),
  ],
};

export const UNIT_33: Unit = {
  id: "U33",
  slug: "u33",
  number: 33,
  level: "b1",
  course: "B1.1",
  title: "Antes y ahora",
  english: "Before and now",
  purpose:
    "How things have changed in your life and your city: soler for what you usually do and used to do, ya no and todavía for change and continuity, seguir + gerund, a chronicle of a Mexico City neighbourhood, and your own life before and now.",
  note: "Acostumbrar + infinitive (very common in Mexico) is taught for recognition. Santa María la Ribera is a real neighbourhood; the bakery and the beach are made up. Comprehension answers in Spanish or English. Open writing is checked by its target elements; the rubric is still pending. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
