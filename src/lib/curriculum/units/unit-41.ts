// Unit 41 — Trabajo y estudios (Course B1.2, B1), with the B1.2 course check.
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §3, Unidad 41 (U41.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Work and studies vocabulary with Mexican institutions and register [V]
// (*el aguinaldo, las prestaciones, titularse, el servicio social; la chamba,
// echarle ganas*), the frequent false friends (*actualmente, realizar,
// aplicar, carrera, éxito, librería, molestar, asistir*; *aplicar a un
// trabajo* is heard a lot in Mexico and accepted with a note), a job offer
// and a CV, and an interview with *usted* (P18). The interview avoids
// illegal or discriminatory questions. L05 is the B1.2 course check
// (B1_2_COURSE_CHECK in level-check.ts), reported part by part.
// Listening in L01 is a transcript (LG) until reviewed audio is ready.
// The café, the company, the cooking workshop and the forum are made up.
import { pick, tiles } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_41_CONTENT_KEY = "sobremesa-lesson-content-u41";

const CARD = {
  sueldo: "herramientas-sueldo",
  horario: "herramientas-horario",
  empresa: "herramientas-empresa",
  chamba: "mexico-chamba",
  echarleGanas: "medio-expresiones-con-tener-hacer-y-dar-echarle-ganas",
  prestaciones: "medio-trabajo-y-oficina-prestaciones",
  puesto: "medio-trabajo-y-oficina-puesto",
  sucursal: "medio-trabajo-y-oficina-sucursal",
  entrevista: "medio-trabajo-y-oficina-entrevista",
  curriculum: "medio-trabajo-y-oficina-curriculum",
  requisito: "medio-mas-sustantivos-requisito",
  meta: "medio-ideas-abstractas-meta",
  exito: "medio-ideas-abstractas-exito",
  actualmente: "medio-adverbios-actualmente",
  enRealidad: "medio-adverbios-en-realidad",
  darseCuenta: "medio-mas-verbos-1-darse-cuenta",
  realizar: "medio-mas-verbos-3-realizar",
  molestar: "medio-mas-verbos-2-molestar",
  libreria: "medio-falsos-amigos-libreria",
  asistir: "medio-falsos-amigos-asistir",
  biblioteca: "basico-lugares-biblioteca",
  salida: "frases-donde-esta-donde-esta-la-salida",
  propina: "basico-comida-propina",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Talking about one's work or studies. */
const WORK = `(trabajo (como|de|en|para)|trabaj[eé] (como|de|en|para)|estudi[oéa]|estoy estudiando|estoy a cargo|me encargo|soy ${W}|me titul[eé]|la carrera|la licenciatura|la maestr[ií]a|el turno|mi horario|mi sueldo|tengo experiencia|he trabajado|llevo ${W} (a[nñ]os|meses))`;
const REASON = "(porque|ya que|como|as[ií] que|por eso|entonces|adem[aá]s)";
/** A present perfect of experience (U34). */
const PERFECT = `(he|ha|hemos|han) (${W}(ado|ido)|hecho|visto|dicho|escrito|puesto|vuelto|abierto|resuelto)`;
/** A future (U37). */
const FUTURE = `(${W}(ar|er|ir)(é|á|emos|án)|(podr|sabr|querr|habr|tendr|pondr|saldr|vendr|har|dir)(é|á|emos|án)|me veo|voy a ${W}(ar|er|ir))`;
/** A conditional (U38). */
const COND = `((${W})?(ar|er|ir)(ía|ías|íamos|ían)|(podr|sabr|querr|habr|tendr|pondr|saldr|vendr|har|dir)(ía|ías|íamos|ían))`;
/** No *tú* in a *usted* conversation. */
const NO_TU = "(?!.*(^|[ ¿¡,])(t[uú]|tienes|puedes|podr[ií]as|sabes|quieres|oye|te|ti|tu|tus|has)(?=[ ,.;:!?]|$))";
/** A polite question of one's own. */
const POLITE_Q = "(me gustar[ií]a saber|quisiera saber|podr[ií]a decirme|me podr[ií]a decir|podr[ií]a explicarme|me podr[ií]a explicar|¿?cu[aá]l (es|ser[ií]a)|¿?c[oó]mo (es|ser[ií]a)|¿?cu[aá]ndo|¿?hay|¿?qu[eé])";
const NO_REALIZE = `(?!.*${at("realic[eé] que")})`;

const falseFriend = (answer: string, feedback: string) => ({ answer, feedback, tag: "falso-amigo" });

// ---------------------------------------------------------------------------
// U41.L01

const THREE_PEOPLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Podcast «Así chambeamos» · Pau, 29", es: "Trabajo como enfermera en un hospital público. Tengo turno de noche, de nueve a siete. El sueldo no es enorme, pero tengo buenas prestaciones y en diciembre me dan aguinaldo." },
    { who: "Iván, 34", es: "Soy ingeniero civil y estoy a cargo de una obra en Monterrey: un edificio de doce pisos. Tengo un equipo de cuarenta personas. Me encanta, aunque trabajo hasta los sábados." },
    { who: "Daniela, 23", es: "Estoy terminando la licenciatura en Psicología. Ahora estoy haciendo mi servicio social en una escuela primaria, y el próximo año me quiero titular. Le estoy echando muchas ganas." },
  ],
};
const PROFILE = "Trabajo como diseñadora en una empresa de muebles. Estoy a cargo de las redes sociales y tengo un horario de oficina, de nueve a seis. Estudié la carrera de Diseño Gráfico y me titulé en 2019.";
const INTRO = "¡Hola a todos! Soy Laura, la nueva contadora. Trabajé cinco años en un despacho y ahora voy a estar a cargo de las facturas. ¡Mucho gusto!";

const L01: Lesson = {
  id: "U41.L01",
  slug: "u41-l01",
  title: "Mi trabajo",
  profile: "PE",
  minutes: "9–11",
  objective: "Talk about jobs, tasks, schedules and studies.",
  version: "1",
  after: ["U40.L07"],
  activities: [
    {
      id: "U41.L01.a01",
      kind: "explain",
      step: 2,
      title: "El trabajo y los estudios",
      concepts: [],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Trabajo como contadora en una empresa de alimentos.", en: "*trabajar como / de*, *en / para* a company" },
            { es: "Estoy a cargo de un equipo de cinco personas.", en: "in charge of" },
            { es: "Tengo turno de noche. · Mi horario es de nueve a seis.", en: "shift · hours" },
            { es: "Estudié la carrera de Diseño y me titulé en 2020.", en: "*la carrera* = a university degree; *titularse* = to graduate (Mexico) [V]" },
            { es: "Le estoy echando ganas a la maestría.", en: "I'm really putting in the effort: very Mexican, neutral-informal [V]" },
          ],
        },
        { kind: "text", text: "En México [V]: *el aguinaldo* (un pago de fin de año que la ley obliga a dar), *las prestaciones* (seguro médico, vacaciones y otros beneficios), *el servicio social* (horas de trabajo que los estudiantes hacen antes de titularse). Coloquial: *la chamba, chambear* (el trabajo, trabajar)." },
        { kind: "note", text: "**In English:** *Soy contador* (no article: ~~*soy un contador*~~); *trabajo en / para una empresa* (not ~~*por*~~). *La carrera* here means a university degree, and that's correct Spanish. The three people are a transcript until reviewed audio is ready." },
      ],
    },
    read("U41.L01.a02", CARD.prestaciones, "*Lee* (pronto: escucha) *y contesta*: ¿qué turno tiene Pau, y qué recibe en diciembre?", THREE_PEOPLE, ["(noche|night)", "(aguinaldo|bonus|extra|pago|payment)"], "Turno de noche; en diciembre le dan aguinaldo.", "*Tengo turno de noche… en diciembre me dan aguinaldo.*"),
    read("U41.L01.a03", "G129", "*Contesta*: ¿de qué está a cargo Iván?", THREE_PEOPLE, ["(obra|edificio|building|construc|site|equipo|team)"], "De una obra: un edificio de doce pisos, con un equipo de cuarenta personas.", "*Estoy a cargo de una obra en Monterrey.*"),
    read("U41.L01.a04", CARD.echarleGanas, "*Contesta*: ¿qué hace Daniela ahora, y qué quiere hacer el próximo año?", THREE_PEOPLE, ["(servicio social|social service|escuela|school|primaria)", "(titul|gradua|degree|terminar|finish)"], "Hace su servicio social en una primaria; quiere titularse.", "*Estoy haciendo mi servicio social… el próximo año me quiero titular.*"),
    write("U41.L01.a05", CARD.empresa, "*Completa*: «Trabajo ___ una empresa de alimentos.»", ["en", "para"], "*Trabajar en / para una empresa.*", {
      activityType: "GU",
      placeholder: "una palabra",
      wrong: [{ answer: "por", feedback: "*Trabajar **en** / **para** una empresa*: *por* is a calque from English «for».", tag: "trabajar-por" }],
    }),
    write("U41.L01.a06", "P18", "*Escribe* en español: «I'm an accountant.» (a woman)", ["Soy contadora"], "*Soy contadora*: no article.", {
      placeholder: "en español",
      accepted: [{ answer: "Soy una contadora", feedback: "Understood, but Spanish leaves out the article with a job: *soy contadora*.", tag: "articulo-profesion" }],
    }),
    pick("U41.L01.a07", CARD.echarleGanas, "«Le estoy echando ganas a la maestría.» Quiere decir…", ["I'm putting a lot of effort into my master's.", "I feel like quitting my master's."], 0, "*Echarle ganas* = to put in effort (very Mexican)."),
    own(
      "U41.L01.a08",
      CARD.horario,
      "*Escribe* tu ficha: tu trabajo o tus estudios, tus tareas, tu horario y tu formación.",
      PROFILE,
      `^${words(20)}${times(3, WORK)}${notCopy(PROFILE)}${PARA}$`,
      "What counts: at least 20 words about your work or studies (*trabajo como…, estoy a cargo de…, estudié…*).",
      { long: true },
    ),
    turn(
      "U41.L01.a09",
      CARD.chamba,
      "*Preséntate* en el chat de tu equipo nuevo.",
      INTRO,
      `^${words(15)}${times(2, WORK)}${notCopy(INTRO)}${PARA}$`,
      "What counts: who you are, what you do or did (*soy…, trabajé en…, voy a estar a cargo de…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Chat «Equipo Administración» · Gerardo (jefe)", es: "Les presento a nuestra nueva compañera. ¡Bienvenida! ¿Nos cuentas un poco de ti?" }] } },
    ),
    wrapup(
      "U41.L01.a10",
      ["*Trabajo como…, estoy a cargo de…, estudié la carrera de…, me titulé…*", "Mexican work words: *el aguinaldo, las prestaciones, el servicio social, la chamba, echarle ganas*."],
      ["Next: false friends: *actualmente, realizar, librería…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U41.L02

const MY_LIFE = "Actualmente vivo en Puebla. En realidad, no me gusta mucho el frío. Hace un año me di cuenta de que quería aprender español.";

const L02: Lesson = {
  id: "U41.L02",
  slug: "u41-l02",
  title: "Actual, realizar: falsos amigos",
  profile: "PE",
  minutes: "8–10",
  objective: "Use the frequent false friends of work and daily life correctly.",
  version: "1",
  after: ["U41.L01"],
  activities: [
    {
      id: "U41.L02.a01",
      kind: "explain",
      step: 2,
      title: "Parece, pero no es",
      concepts: [],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "actual · actualmente", en: "current · currently («actually» = *en realidad*, *la verdad*)" },
            { es: "realizar", en: "to carry out («to realise» = *darse cuenta*)" },
            { es: "la carrera", en: "a degree, a career path (also *trayectoria profesional*)" },
            { es: "el éxito", en: "success («exit» = *la salida*)" },
            { es: "la librería", en: "a bookshop («library» = *la biblioteca*)" },
            { es: "molestar", en: "to bother, to annoy: never the English sense" },
            { es: "asistir a", en: "to attend («to assist» = *ayudar*)" },
            { es: "aplicar a un trabajo", en: "very common in Mexico [V]; also *postularse* or *solicitar*: both accepted" },
          ],
        },
        { kind: "text", text: "*Actualmente trabajo en una librería.* *En realidad, no me gusta mi trabajo.* *Me di cuenta de que necesitaba un cambio.* *La empresa realizó una encuesta.* *¿Te molesta si abro la ventana?*" },
        { kind: "note", text: "**In English:** these look like English words and mean something else. The ones that trip people up most: *actualmente* (currently), *realizar* (to carry out), *librería* (bookshop), *éxito* (success)." },
      ],
    },
    pick("U41.L02.a02", CARD.actualmente, "«Actualmente trabajo en una librería.» Quiere decir…", ["Currently I work in a bookshop.", "Actually I work in a library."], 0, "*Actualmente* = currently; *librería* = bookshop.", {
      wrong: { 1: { feedback: "Two false friends: *actualmente* = currently, *librería* = bookshop.", tag: "falso-amigo" } },
    }),
    write("U41.L02.a03", CARD.enRealidad, "*Escribe* en español: «Actually, I don't like my job.»", ["En realidad, no me gusta mi trabajo", "La verdad, no me gusta mi trabajo", "En realidad no me gusta mi trabajo", "La verdad no me gusta mi trabajo"], "«Actually» = *en realidad*, *la verdad*.", {
      long: true,
      placeholder: "en español",
      wrong: [falseFriend("Actualmente, no me gusta mi trabajo", "*Actualmente* = currently. «Actually» is *en realidad* or *la verdad*."), falseFriend("Actualmente no me gusta mi trabajo", "*Actualmente* = currently. «Actually» is *en realidad* or *la verdad*.")],
    }),
    write("U41.L02.a04", CARD.darseCuenta, "*Escribe* en español: «I realised I needed a change.»", ["Me di cuenta de que necesitaba un cambio", "Me di cuenta que necesitaba un cambio"], "«To realise» = *darse cuenta (de que)*.", {
      long: true,
      placeholder: "en español",
      wrong: [falseFriend("Realicé que necesitaba un cambio", "*Realizar* = to carry out. «To realise» is *darse cuenta de que*.")],
    }),
    write("U41.L02.a05", CARD.biblioteca, "*Escribe* en español: «I'm going to the library.»", ["Voy a la biblioteca"], "«Library» = *la biblioteca*.", {
      long: true,
      placeholder: "en español",
      wrong: [falseFriend("Voy a la librería", "*La librería* sells books: a bookshop. «Library» is *la biblioteca*.")],
    }),
    write("U41.L02.a06", CARD.salida, "*Escribe* en español: «Where is the exit?»", ["¿Dónde está la salida?"], "«Exit» = *la salida*.", {
      placeholder: "en español",
      wrong: [falseFriend("¿Dónde está el éxito?", "*El éxito* = success. «Exit» is *la salida*.")],
    }),
    write("U41.L02.a07", CARD.asistir, "*Escribe* en español: «Can you help me with this?» (no uses *asistir*)", ["¿Me puedes ayudar con esto?", "¿Me ayudas con esto?", "¿Puedes ayudarme con esto?", "¿Me podrías ayudar con esto?", "¿Podrías ayudarme con esto?"], "«To assist» = *ayudar*; *asistir a* = to attend.", {
      long: true,
      placeholder: "en español",
      wrong: [falseFriend("¿Me puedes asistir con esto?", "*Asistir a* = to attend. «Help» is *ayudar*.")],
    }),
    write("U41.L02.a08", CARD.asistir, "*Escribe* en español: «I attended the meeting.»", ["Asistí a la junta", "Asistí a la reunión", "Fui a la junta", "Fui a la reunión"], "*Asistir a* = to attend.", { long: true, placeholder: "en español" }),
    write(
      "U41.L02.a09",
      CARD.puesto,
      "*Escribe* en español: «I applied for a job at a bank.»",
      ["Me postulé a un trabajo en un banco", "Me postulé para un trabajo en un banco", "Solicité un trabajo en un banco", "Solicité trabajo en un banco"],
      "*Postularse* or *solicitar*; *aplicar a* is very common in Mexico too.",
      {
        long: true,
        placeholder: "en español",
        accepted: [
          { answer: "Apliqué a un trabajo en un banco", feedback: "Correct and very common in Mexico [V]; elsewhere, *me postulé* or *solicité*.", tag: "aplicar-a" },
          { answer: "Apliqué para un trabajo en un banco", feedback: "Correct and very common in Mexico [V]; elsewhere, *me postulé* or *solicité*.", tag: "aplicar-a" },
        ],
      },
    ),
    write("U41.L02.a10", CARD.molestar, "*Escribe* en español: «Does it bother you if I open the window?»", ["¿Te molesta si abro la ventana?", "¿Le molesta si abro la ventana?"], "*Molestar* = to bother.", { long: true, placeholder: "en español" }),
    own(
      "U41.L02.a11",
      CARD.darseCuenta,
      "*Escribe* tres oraciones sobre tu vida con *actualmente*, *en realidad* y *darse cuenta*.",
      MY_LIFE,
      `^(?=.*${at("actualmente")})(?=.*${at("(en realidad|la verdad)")})(?=.*${at("(me|te|se|nos) (di|diste|dio|dimos|dieron|doy|das|da|damos|dan|daba) cuenta")})${NO_REALIZE}${notCopy(MY_LIFE)}${PARA}$`,
      "What counts: *actualmente* (currently), *en realidad* (actually) and *darse cuenta* (to realise).",
      { long: true },
    ),
    wrapup(
      "U41.L02.a12",
      ["*Actualmente* = currently; *en realidad* = actually; *darse cuenta* = to realise.", "*Librería / biblioteca, éxito / salida, asistir / ayudar, molestar*."],
      ["Next: a job offer and a CV."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U41.L03

const OFFER: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Oferta de empleo · Cafetería «Grano de Oro», Querétaro",
      es: "Vacante: encargada o encargado de turno (vespertino). Requisitos: experiencia mínima de un año en cafeterías o restaurantes; manejo de caja; disponibilidad de horario, incluidos fines de semana; preparatoria terminada. Deseable: conocimientos de barismo. Ofrecemos: sueldo base más propinas, prestaciones de ley, comida en el turno y capacitación. Envía tu currículum a la gerente, la licenciada Ortiz.",
    },
  ],
};
const CV: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Currículum · Mariana López",
      es: "Perfil: soy una persona responsable y amable, que disfruta trabajar en equipo y atender a clientes. Experiencia: mesera en «La Cazuela», Querétaro (2022–2024); encargada de barra en «El Portal» (2024 a la fecha), donde capacito a los meseros nuevos y hago el inventario. Formación: preparatoria terminada; curso de barismo (40 horas, 2023). Habilidades: inglés intermedio, trabajo bajo presión, disponibilidad para fines de semana.",
    },
  ],
};
const MY_PROFILE = "Soy una persona organizada que aprende rápido. He trabajado tres años en atención a clientes. Me gusta resolver problemas y trabajar en equipo.";

const L03: Lesson = {
  id: "U41.L03",
  slug: "u41-l03",
  title: "El currículum",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a job offer and a CV, and decide whether they match.",
  version: "1",
  after: ["U41.L02"],
  activities: [
    {
      id: "U41.L03.a01",
      kind: "explain",
      step: 1,
      title: "La oferta y el CV",
      concepts: [],
      blocks: [
        { kind: "text", text: "En la **oferta**: el puesto, los **requisitos** (lo que piden) y lo que **ofrecen**. En el **CV**: experiencia, formación, habilidades. ¿Encajan?" },
        { kind: "note", text: "Palabras: *el puesto, la vacante, los requisitos, la disponibilidad (de horario), las propinas, la experiencia, las habilidades, las prestaciones de ley* (los beneficios que la ley obliga a dar en México [V]). La cafetería y Mariana son inventadas." },
        { kind: "note", text: "**In English:** don't confuse what they ask for (*requisitos*) with what they offer (*ofrecemos*). Answer in Spanish or English." },
      ],
    },
    read("U41.L03.a02", CARD.puesto, "*Lee la oferta y contesta*: ¿qué puesto ofrecen y en qué turno?", OFFER, ["(encargad|manager|supervisor|shift lead|charge)", "(vespertin|tarde|afternoon|evening)"], "Encargado o encargada de turno, en el turno vespertino.", "*Vacante: encargada o encargado de turno (vespertino).*"),
    read("U41.L03.a03", CARD.requisito, "*Contesta*: di dos requisitos.", OFFER, ["(experiencia|experience|caja|cash|till|register|disponib|availab|fines de semana|weekend|preparatoria|high school)"], "Un año de experiencia, manejo de caja, disponibilidad de horario, preparatoria.", "*Requisitos: experiencia mínima de un año… manejo de caja; disponibilidad de horario…*", { not: "(propina|tip|capacitacion|training)" }),
    read("U41.L03.a04", CARD.propina, "*Contesta*: ¿qué ofrecen, además del sueldo base?", OFFER, ["(propina|tip|prestacion|benefit|comida|meal|food|capacit|training)"], "Propinas, prestaciones de ley, comida en el turno y capacitación.", "*Ofrecemos: sueldo base más propinas, prestaciones de ley, comida…*"),
    read("U41.L03.a05", CARD.curriculum, "*Lee el CV y contesta*: ¿qué hace Mariana en su trabajo actual?", CV, ["(capacit|train|inventario|inventory|stock|barra|bar)"], "Es encargada de barra: capacita a los meseros nuevos y hace el inventario.", "*Encargada de barra… capacito a los meseros nuevos y hago el inventario.*"),
    read("U41.L03.a06", CARD.requisito, "*Contesta*: ¿qué requisito no aparece en el CV de Mariana?", CV, ["(caja|cash|till|register)"], "El manejo de caja.", "Her CV doesn't mention *manejo de caja*."),
    read(
      "U41.L03.a07",
      CARD.puesto,
      "*¿Crees que* Mariana es buena candidata? ¿Por qué?",
      CV,
      ["(experiencia|experience|barismo|barista|fines de semana|weekend|equipo|team|capacit|train|caja|cash|responsab|amable|kind)"],
      "Sí: tiene más de un año de experiencia, curso de barismo y disponibilidad; solo falta el manejo de caja.",
      "Any reasoned answer from the texts counts: experience, barista course, weekends; but no cash handling.",
    ),
    tiles("U41.L03.a10", "medio-trabajo-y-oficina-curriculum", "Arma una frase de perfil para tu CV.", ["He", "trabajado", "dos", "años", "en", "atención", "al", "cliente."], "En el perfil, *he trabajado* + tiempo + área: *He trabajado dos años en atención al cliente.*"),
    own(
      "U41.L03.a08",
      CARD.curriculum,
      "*Escribe* tres oraciones para la sección «Perfil» de tu CV.",
      MY_PROFILE,
      `^${words(15)}(?=.*${at(`(soy (una persona|un|una|muy)|tengo experiencia|he trabajado|${PERFECT}|me gusta|s[eé] (trabajar|hablar|manejar|usar)|hablo)`)})${notCopy(MY_PROFILE)}${PARA}$`,
      "What counts: at least 15 words about who you are and what you can do (*soy una persona que…, he trabajado…*).",
      { long: true },
    ),
    wrapup(
      "U41.L03.a09",
      ["The offer: post, requirements, what they offer. The CV: experience, training, skills.", "You compared them and judged the match."],
      ["Next: the interview at the café, with *usted*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U41.L04

const ORTIZ = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Entrevista · Lic. Ortiz, gerente", es }] });
const ABOUT_ME = "Con gusto. Me llamo Sam y he trabajado dos años en una cafetería del centro. Actualmente estudio administración en las mañanas.";
const WHY = "Me interesa porque me gusta mucho el café y la atención a clientes. Además, el horario es perfecto para mí, ya que estudio en las mañanas.";
const CASH = "No, nunca he manejado caja, pero sé usar computadoras y aprendo rápido. En mi trabajo hacía el corte de las propinas.";
const FIVE_YEARS = "En cinco años me veo a cargo de una sucursal. También terminaré mi carrera.";
const MY_QUESTION = "Sí, gracias. ¿Podría decirme cuándo empieza la capacitación?";
const DREAM_JOB =
  "El trabajo de mis sueños sería en una editorial pequeña, donde publicaría libros para niños. Trabajaría en un equipo de pocas personas, en una oficina con mucha luz y plantas. Me encargaría de buscar autores nuevos y de leer sus historias antes que nadie. No necesitaría un sueldo enorme, pero sí un horario flexible para poder viajar. Lo que más me gustaría es ver a un niño leyendo un libro que yo ayudé a crear. Creo que así sentiría que mi trabajo sirve para algo.";

const L04: Lesson = {
  id: "U41.L04",
  slug: "u41-l04",
  title: "La entrevista",
  profile: "ES",
  minutes: "12–15",
  objective: "Answer a simple job interview with usted: experience, reasons, strengths, goals and a question of your own.",
  version: "1",
  after: ["U41.L03"],
  activities: [
    {
      id: "U41.L04.a01",
      kind: "explain",
      step: 5,
      title: "Responder en una entrevista",
      concepts: ["P18"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Hábleme de usted. → He trabajado tres años en atención a clientes.", en: "present, perfect, preterite" },
            { es: "¿Por qué le interesa el puesto? → Porque me gusta trabajar en equipo; además…", en: "reasons with connectors" },
            { es: "¿Cuáles son sus fortalezas? → Soy una persona que aprende rápido.", en: "a relative clause" },
            { es: "¿Dónde se ve en cinco años? → Me veo a cargo de una sucursal.", en: "the future" },
            { es: "¿Tiene alguna pregunta? → Me gustaría saber… · ¿Podría decirme…?", en: "a polite question" },
          ],
        },
        { kind: "text", text: "En una entrevista en México se usa **usted** hasta que la otra persona proponga lo contrario. Si te preguntan algo que no sabes hacer, di la verdad y algo que sí sabes: *No, pero aprendo rápido.* Y cuidado con los falsos amigos." },
        { kind: "note", text: "**In English:** *usted* all the way through; full answers, not one word; be honest about what you haven't done and add what you can do." },
      ],
    },
    build(
      "U41.L04.a02",
      CARD.entrevista,
      "*Ordena* la entrevista.",
      ["—Buenas tardes, pase y siéntese.", "—Hábleme de usted.", "—¿Por qué le interesa el puesto?", "—¿Dónde se ve en cinco años?", "—¿Tiene alguna pregunta?"],
      "Greeting, about you, why this job, the future, your questions.",
    ),
    turn(
      "U41.L04.a03",
      "P18",
      "*Contesta* a la licenciada Ortiz, con *usted*.",
      ABOUT_ME,
      `^${words(12)}(?=.*${at(PERFECT)})${NO_TU}${NO_REALIZE}${notCopy(ABOUT_ME)}${PARA}$`,
      "What counts: at least 12 words with a present perfect of experience (*he trabajado…*), and no *tú*.",
      { long: true, scene: ORTIZ("Buenas tardes, pase y siéntese. Hábleme de usted.") },
    ),
    turn(
      "U41.L04.a04",
      "P18",
      "*Contesta* con dos razones.",
      WHY,
      `^${times(2, REASON)}${NO_TU}${NO_REALIZE}${notCopy(WHY)}${PARA}$`,
      "What counts: two reasons with connectors (*porque…, además…, ya que…*), and no *tú*.",
      { long: true, scene: ORTIZ("¿Por qué le interesa el puesto?") },
    ),
    turn(
      "U41.L04.a05",
      "P18",
      "No has manejado caja. *Contesta* con honestidad y algo que sí sabes.",
      CASH,
      `^(?=.*${at("(no|nunca|todav[ií]a no)")})(?=.*${at("(pero|sin embargo|aunque)")})${words(8)}${NO_TU}${NO_REALIZE}${notCopy(CASH)}${PARA}$`,
      "What counts: an honest *no* and, with *pero*, something you can do.",
      { long: true, scene: ORTIZ("Muy bien. ¿Ha manejado caja?") },
    ),
    turn(
      "U41.L04.a06",
      CARD.meta,
      "*Contesta* con el futuro.",
      FIVE_YEARS,
      `^(?=.*${at(FUTURE)})${NO_TU}${notCopy(FIVE_YEARS)}${PARA}$`,
      "What counts: a goal in the future (*me veo…, seré…, tendré…*), and no *tú*.",
      { long: true, scene: ORTIZ("¿Y dónde se ve en cinco años?") },
    ),
    turn(
      "U41.L04.a07",
      "P18",
      "*Hazle* una pregunta cortés a la licenciada Ortiz.",
      MY_QUESTION,
      `^(?=.*\\?)(?=.*${at(POLITE_Q)})${NO_TU}${notCopy(MY_QUESTION)}${PARA}$`,
      "What counts: a polite question with *usted* (*¿Podría decirme…? Me gustaría saber…*).",
      { long: true, scene: ORTIZ("Bueno, eso es todo de mi parte. ¿Tiene alguna pregunta?") },
    ),
    journal(
      "U41.L04.a08",
      CARD.meta,
      "*Escribe* «El trabajo de mis sueños» (100–140 palabras).",
      DREAM_JOB,
      `^${words(80)}${times(3, `(${COND}|${FUTURE})`)}${NO_REALIZE}${notCopy(DREAM_JOB)}${PARA}$`,
      "What counts: at least 80 words with three verbs in the conditional or the future (*sería, trabajaría, me encargaría…*). (Rubric pending.)",
    ),
    wrapup(
      "U41.L04.a09",
      ["You answered with *usted*: your experience, your reasons, an honest answer, your goal and a polite question.", "Try the interview out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the B1.2 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U41.L05 — B1.2 course check

const FOUR_DAYS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro «Vida y Trabajo» · Tema: ¿Una semana laboral de cuatro días?", es: "Algunas empresas en el mundo ya prueban trabajar cuatro días y descansar tres, con el mismo sueldo. ¿Funcionaría en México?" },
    { who: "Renata, diseñadora", es: "Yo creo que sí. Mi empresa lo probó seis meses y terminamos los proyectos a tiempo. Como teníamos un día más para descansar, llegábamos con más energía. Además, ahorré en transporte." },
    { who: "Don Ramiro, dueño de una tlapalería", es: "No estoy muy de acuerdo. Si cierro un día más, pierdo clientes, así que tendría que contratar a otra persona. Para una oficina puede ser buena idea; para un negocio pequeño, no tanto." },
    { who: "Ximena, enfermera", es: "En un hospital es imposible: los enfermos no descansan el viernes. Sin embargo, me encantaría tener turnos más cortos. Lo que necesitamos es más personal, no menos días." },
    { who: "Moderadora", es: "Gracias. Parece que la idea funciona mejor en algunos trabajos que en otros. La próxima semana vamos a hablar con una experta en salud laboral." },
  ],
};
const WORKSHOP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Anuncio · Taller «Cocina de mi abuela»", es: "Aprende a preparar mole poblano, tamales y salsas de molcajete. Cuatro sábados de 10 a 2, a partir del 7 de marzo. Cupo: 12 personas. Costo: $1,800 con ingredientes incluidos. Si te inscribes antes del 20 de febrero, te regalamos un delantal. Inscripciones por mensaje." },
  ],
};
const FRIEND: Block = {
  kind: "dialogue",
  lines: [{ who: "Chat · Toño", es: "Oye, no sé qué hacer: me aceptaron en una maestría en Guadalajara, pero también me ofrecieron un trabajo aquí que pagan muy bien. Si estudio, no voy a tener dinero dos años. ¿Tú qué harías?" }],
};
const SOFT = "(yo que t[uú]|yo en tu lugar|deber[ií]as|podr[ií]as|ser[ií]a (bueno|mejor|buena idea)|y si|qu[eé] tal si|te recomendar[ií]a|te aconsejar[ií]a)";
const SI = `si (no |me |te |le |nos |les |lo |la |se )?(?!${W}(é|ás|á|án|emos|ía|ías|ían|íamos)(?=[ ,.;:!?]|$))${W}`;
const OPINION = "(creo que|pienso que|me parece que|para m[ií]|en mi opini[oó]n|opino que|seg[uú]n yo)";
const CONCESSION = "(es cierto que|es verdad que|aunque|sin embargo|en parte|puede ser|s[ií],? pero|reconozco que|entiendo que)";
const CONCLUSION = "(por eso|en conclusi[oó]n|por lo tanto|as[ií] que|por [uú]ltimo|en resumen|entonces)";
const ADVICE_MODEL =
  "¡Qué buena noticia, Toño! Las dos opciones son buenas, así que no te preocupes. Yo que tú, hablaría con la universidad para saber si hay becas. Si te dan una beca, la maestría es la mejor opción, porque vas a ganar más en el futuro. También podrías preguntar en el trabajo si te esperan unos meses. ¿Y si buscas una maestría en línea? Así estudiarías y trabajarías al mismo tiempo. En mi opinión, lo importante es que elijas lo que te hace feliz, no solo el dinero. ¡Avísame qué decides!";
const OPINION_MODEL =
  "En mi opinión, la semana de cuatro días es una buena idea para muchos trabajos, pero no para todos. Primero, porque las personas que descansan más trabajan mejor, cometen menos errores y se enferman menos. Además, la gente pasaría más tiempo con su familia y gastaría menos en transporte, así que también ayudaría al medio ambiente. Es cierto que un negocio pequeño o un hospital no pueden cerrar un día más; sin embargo, podrían organizar turnos para que cada persona descanse tres días. Lo que no me parece justo es bajar los sueldos, porque la gente seguiría haciendo el mismo trabajo en menos tiempo. Por eso creo que el gobierno debería probarlo primero en algunas empresas y después decidir con datos.";

const L05: Lesson = {
  id: "U41.L05",
  slug: "u41-l05",
  title: "Comprobación del curso B1.2",
  profile: "CP",
  minutes: "25–30",
  objective: "Show, in new situations, what you can do after B1.2: follow opinions and an ad, and plan, advise and give your opinion in writing. Reported part by part.",
  version: "1",
  after: ["U41.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U41.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B1.2",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (un foro sobre la semana de cuatro días y un anuncio) y **expresión** (formas mezcladas, un consejo para Toño y tu opinión). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: "**In English:** two parts, comprehension and writing, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening and speaking join the check later." },
      ],
    },
    read("U41.L05.a02", "G67", "*Parte 1. Lee el foro y contesta*: ¿qué pasó en la empresa de Renata?", FOUR_DAYS, ["(prob|tried|test|seis meses|six months|proyecto|project|a tiempo|on time|energ)"], "Lo probaron seis meses y terminaron los proyectos a tiempo.", "*Mi empresa lo probó seis meses y terminamos los proyectos a tiempo.*"),
    read("U41.L05.a03", "G57", "*Contesta*: según don Ramiro, ¿qué pasaría si cierra un día más?", FOUR_DAYS, ["(cliente|customer|client|contrat|hire|otra persona|someone else|another person)"], "Perdería clientes y tendría que contratar a otra persona.", "*Si cierro un día más, pierdo clientes, así que tendría que contratar a otra persona.*"),
    read("U41.L05.a04", "P12", "*Contesta*: ¿don Ramiro está totalmente en contra? ¿Cómo lo sabes?", FOUR_DAYS, ["(no|parte|partly|oficina|office|buena idea|good idea|depende|depends|muy de acuerdo)"], "No totalmente: dice que para una oficina puede ser buena idea.", "*No estoy muy de acuerdo… Para una oficina puede ser buena idea.*", { not: "(si esta totalmente|yes totally|completely against|totalmente en contra)" }),
    read("U41.L05.a05", "G64", "*Contesta*: ¿qué es lo que necesitan en el hospital, según Ximena?", FOUR_DAYS, ["(personal|staff|people|gente|enfermer|nurse|turnos|shift)"], "Más personal (y turnos más cortos), no menos días.", "*Lo que necesitamos es más personal, no menos días.*"),
    read("U41.L05.a06", "G67", "*¿Para qué* escribe la moderadora?", FOUR_DAYS, ["(resum|summar|conclu|anunci|announc|experta|expert|proxima|next)"], "Para resumir (funciona mejor en algunos trabajos) y anunciar el próximo tema.", "*Parece que la idea funciona mejor en algunos trabajos… La próxima semana…*"),
    read("U41.L05.a07", "G55", "*Lee el anuncio y contesta*: ¿cuándo empieza el taller y cuántos sábados son?", WORKSHOP, ["(7|siete|seven|marzo|march)", "(4|cuatro|four)"], "El 7 de marzo; son cuatro sábados.", "*Cuatro sábados… a partir del 7 de marzo.*"),
    read("U41.L05.a08", "G55", "*Contesta*: ¿cuánto cuesta y qué incluye?", WORKSHOP, ["(1800|1 800|mil ochocientos|one thousand eight hundred|eighteen hundred)", "(ingredient|comida|food)"], "$1,800, con los ingredientes incluidos.", "*Costo: $1,800 con ingredientes incluidos.*"),
    read("U41.L05.a09", "G57", "*Contesta*: ¿qué pasa si te inscribes antes del 20 de febrero?", WORKSHOP, ["(delantal|apron|regal|gift|free)"], "Te regalan un delantal.", "*Si te inscribes antes del 20 de febrero, te regalamos un delantal.*"),
    write("U41.L05.a10", "G55", "*Parte 2. Completa*: «El próximo año ___ (hacer, yo) una maestría.» (futuro)", ["haré"], "*Hacer → har-: haré.*", { placeholder: "el verbo", wrong: [{ answer: "haceré", feedback: "*Hacer → har-: haré*.", tag: "futuro-regularizado" }] }),
    write("U41.L05.a11", "G56", "*Completa*: «Yo que tú, ___ (aceptar) el trabajo.»", ["aceptaría"], "*Yo que tú* + condicional.", { placeholder: "el verbo", wrong: [{ answer: "acepto", feedback: "*Yo que tú* goes with the conditional: *aceptaría*.", tag: "yo-que-tu-presente" }] }),
    write("U41.L05.a12", "G57", "*Completa*: «Si ___ (tener, tú) tiempo el sábado, vamos al taller.»", ["tienes"], "*Si* + presente.", { placeholder: "el verbo", wrong: [{ answer: "tendrás", feedback: "After *si*, the present: *si tienes*.", tag: "si-futuro" }] }),
    write("U41.L05.a13", "G64", "*Completa*: «Es la cafetería ___ trabajé dos años.»", ["donde", "en la que", "en que"], "A place: *donde*.", {
      placeholder: "el relativo",
      wrong: [{ answer: "que", feedback: "A place where something happened: *donde* (or *en la que*).", tag: "relativo-lugar" }, { answer: "dónde", feedback: "No accent mark: it's not a question.", tag: "donde-tilde" }],
    }),
    turn(
      "U41.L05.a14",
      "G56",
      "*Contesta* a Toño (100–140 palabras): consejos suaves, una condición con *si* y tu opinión.",
      ADVICE_MODEL,
      `^${words(80)}${times(2, SOFT)}(?=.*${at(SI)})(?=.*${at(OPINION)})${notCopy(ADVICE_MODEL)}${PARA}$`,
      "What counts: at least 80 words, two soft pieces of advice, a condition with *si* + present and your opinion. (Rubric pending.)",
      { long: true, scene: FRIEND },
    ),
    own(
      "U41.L05.a15",
      "G67",
      "*Escribe* tu opinión sobre la semana de cuatro días (140–180 palabras): opinión, dos razones, algo del otro lado y una conclusión.",
      OPINION_MODEL,
      `^${words(120)}(?=.*${at(OPINION)})${times(2, "(porque|ya que|pues|adem[aá]s|primero|tambi[eé]n)")}(?=.*${at(CONCESSION)})(?=.*${at(CONCLUSION)})${notCopy(OPINION_MODEL)}${PARA}$`,
      "What counts: at least 120 words, an opinion, two reasons, a concession and a conclusion. (Rubric pending.)",
      { long: true },
    ),
    wrapup(
      "U41.L05.a16",
      ["B1.2 course check done: each part shows «Logrado» or «Todavía no» on your progress.", "Whatever needs more practice comes back in your reviews."],
      ["Next: course B1.3, *Deseos, consejos y emociones*, starting with Unit 42, *Ojalá*."],
    ),
  ],
};

export const UNIT_41: Unit = {
  id: "U41",
  slug: "u41",
  number: 41,
  level: "b1",
  course: "B1.2",
  title: "Trabajo y estudios",
  english: "Work and studies",
  purpose:
    "Talking about your work, studies and goals with Mexican work words, avoiding the frequent false friends, reading a job offer and a CV, and a job interview with usted. Ends with the B1.2 course check: plan, advise and give your opinion.",
  note: "Mexican usage is taught: el aguinaldo, las prestaciones, titularse, el servicio social, la chamba, echarle ganas; aplicar a un trabajo is accepted with a note. The interview avoids illegal questions. The café, the company, the workshop and the forum are made up. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
