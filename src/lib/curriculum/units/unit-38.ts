// Unit 38 — Yo que tú (Course B1.2, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §3, Unidad 38 (U38.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The conditional (G56): its forms (the accent mark counts in L01, M5; the
// imperfect *podía* for *podría* changes the meaning), then the conditional
// as the main tool of Mexican politeness: softening advice (P12, part 1:
// *tienes que → deberías → yo que tú… → ¿y si…?*) and favours by person
// (*¿me pasas…?, ¿podrías…?, ¿me haría el favor de…?*). *Debería de* is
// heard a lot in Mexico and accepted [V] (CA2-14); *debería* is the model.
// Real conditions with *si* + present (G57): never the future after *si*.
// *Quisiera* is explained as a polite form without its name (B2).
// B1 language (CB1-3); comprehension answers in Spanish or English (CB1-4);
// open writing checked by target elements, rubric pending (CB1-9). The
// magazine, the columnist and the forum are made up.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_38_CONTENT_KEY = "sobremesa-lesson-content-u38";

const CARD = {
  consejo: "medio-personalidad-y-relaciones-consejo",
  favor: "medio-personalidad-y-relaciones-favor",
  hacerUnFavor: "medio-expresiones-con-tener-hacer-y-dar-hacer-un-favor",
  meHaceElFavor: "local-cortesia-y-rituales-me-hace-el-favor-de",
  prestar: "basico-verbos-comunes-2-prestar",
  deber: "basico-verbos-comunes-3-deber",
  meGustaria: "frases-me-gusta-me-gustaria-ir-contigo",
  quisiera: "basico-frases-sencillas-quisiera",
  ahorrar: "dinero-ahorrar",
  renta: "medio-casa-y-vida-diaria-renta",
  madrina: "basico-familia-y-personas-madrina",
  amistad: "gente-amistad",
  aceptar: "basico-verbos-comunes-3-aceptar",
  tienesRazon: "medio-opiniones-tienes-razon",
  noCreo: "medio-opiniones-no-creo",
  pasoPorTi: "medio-hacer-planes-paso-por-ti",
  aTiempo: "medio-tiempo-y-frecuencia-a-tiempo",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

const IRR_STEM = "(podr|sabr|querr|habr|tendr|pondr|saldr|vendr|har|dir|cabr|valdr|propondr|mantendr|obtendr)";
const COND_END = "(ía|ías|íamos|ían)";
/** Imperfects that look like a conditional (*quería, prefería*). */
const NOT_IMPF = "(?!(quer|prefer|suger|adquir|her|refer|requer|difer|transfer)(ía|ías|íamos|ían)(?=[ ,.;:!?]|$))";
/** A conditional: the whole infinitive (or the future's irregular stem) + -ía. */
const COND = `(${NOT_IMPF}(${W})?(ar|er|ir)${COND_END}|${IRR_STEM}${COND_END})`;
/** The same, without insisting on the accent mark (outside the form lessons). */
const COND_LOOSE = `(${NOT_IMPF}(${W})?(ar|er|ir)(ia|ía|ias|ías|iamos|íamos|ian|ían)|${IRR_STEM}(ia|ía|ias|ías|iamos|íamos|ian|ían))`;
/** No regularised stems (*tenería, hacería, salirían*). */
const NO_COND_SLIPS = `(?!.*${at(`(tener|poner|salir|venir|hacer|decir|poder|saber|querer|haber)(ia|ía|ias|ías|iamos|íamos|ian|ían)`)})`;
/** *Yo que tú* goes with the conditional, never the present (*yo que tú, hablo*). */
const NO_YQT_PRESENT = `(?!.*yo (que t[uú]|en tu lugar),? (no )?(hablo|voy|hago|digo|busco|pido|llamo|compro|acepto|renuncio|duermo|tomo|veo|espero|trato|dejo|salgo|vengo|pongo|tengo)(?=[ ,.;:!?]|$))`;
/** Soft advice (P12): the conditional, *yo que tú*, *¿y si…?* */
const SOFT = "(yo que t[uú]|yo en tu lugar|deber[ií]as( de)?|podr[ií]as|ser[ií]a (bueno|mejor|buena idea)|y si|qu[eé] tal si|te recomendar[ií]a|te aconsejar[ií]a|te sugerir[ií]a|yo (hablar|buscar|intentar|tratar|ir|dejar|llamar|probar|pedir|esperar|tomar|aceptar|apagar|dormir)[ií]a)";
/** Any advice, strong or soft. */
const ADVICE = `(${SOFT}|tienes que|debes|hay que|necesitas|te recomiendo|te aconsejo|mejor)`;
/** A request to a friend. */
const FAVOR_TU = "(podr[ií]as|me har[ií]as|me haces|me pasas|me prestas|me ayudas|me echas (la|una) mano|puedes|me cuidas|me riegas|me das|porfa|por favor)";
/** A request with *usted*: polite to an older neighbour or a boss. */
const FAVOR_USTED = "(podr[ií]a|me har[ií]a (el|un) favor|me hace (el|un) favor|ser[ií]a tan amable|ser[ií]a posible|quisiera|me gustar[ií]a|le pido|le encargo|puede)";
const NO_TU_TO_USTED = "(?!.*(^|[ ¿¡,])(podr[ií]as|me har[ií]as|me haces|me pasas|me prestas|me ayudas|puedes|oye|porfa)(?=[ ,.;:!?]|$))";
/** *Si* + a present: the word after *si* is not a future or a conditional. */
const SI = `si (no |me |te |le |nos |les |lo |la |los |las |se )?(?!${W}(é|ás|á|án|emos|ía|ías|ían|íamos|ia|ias|ian|iamos)(?=[ ,.;:!?]|$))${W}`;
/** Never the future (or the conditional) after *si* (and its subject, if any). */
const SUBJ = `((tu|su|mi|el|la|los|las|mis|tus|sus|un|una|nuestr[oa]s?) ${W} |(yo|t[uú]|[eé]l|ella|ellos|ellas|usted|ustedes|nosotros|nosotras|alguien|nadie|ma[nñ]ana) )?`;
const NO_SI_FUT = `(?!.*${at(`si ${SUBJ}(no |me |te |le |nos |les |lo |la |se )?(${W}(ar|er|ir)(é|ás|á|emos|án)|${IRR_STEM}(é|ás|á|emos|án)|${COND_LOOSE})`)})`;

const accent = (feedback = "In the conditional, the *í* always has an accent mark: *-ía, -ías, -íamos, -ían*.") => feedback;
const regularised = (feedback: string) => ({ feedback, tag: "condicional-regularizado" });
const imperfect = (form: string, cond: string) => ({
  answer: form,
  feedback: `*${form}* is the imperfect (could, used to). «Would» is the conditional: *${cond}*.`,
  tag: "condicional-imperfecto",
});
const siFuture = (answer: string, present: string) => ({ answer, feedback: `After *si*, the present: *si ${present}*. Never the future after *si*.`, tag: "si-futuro" });

// ---------------------------------------------------------------------------
// U38.L01

const FREE_DAY = "Con un día libre dormiría hasta tarde, desayunaría chilaquiles, caminaría por el centro, vería una película y llamaría a mi abuela.";
const SABBATICAL = "Con un año sabático viajaría por Sudamérica, aprendería a tocar la guitarra y tendría tiempo para leer. Al final, escribiría un libro sobre mi viaje.";

const L01: Lesson = {
  id: "U38.L01",
  slug: "u38-l01",
  title: "Sería, tendría, haría",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the conditional of regular and irregular verbs.",
  version: "1",
  after: ["U37.L07"],
  activities: [
    {
      id: "U38.L01.a01",
      kind: "explain",
      step: 2,
      title: "El condicional",
      concepts: ["G56"],
      blocks: [
        { kind: "text", text: "El condicional se forma como el futuro: el **infinitivo** (o la **raíz irregular** del futuro: *tendr-, har-, podr-…*) + **-ía, -ías, -ía, -íamos, -ían**. *Hablaría, comerías, tendría, haría, podríamos.* Todas llevan tilde en la *í*. Ya conoces una: *me gustaría*." },
        {
          kind: "examples",
          items: [
            { es: "Me gustaría vivir cerca del mar.", en: "I'd like to" },
            { es: "¿Podrías ayudarme?", en: "could you…?" },
            { es: "Con más tiempo, haría más ejercicio.", en: "I would do" },
            { es: "podría / podía", en: "could (would be able) / could (used to be able): not the same" },
          ],
        },
        { kind: "text", text: "*Quisiera* (A1: *quisiera una mesa para cuatro*) es otra forma, que conocerás en B2. Funciona igual de cortés que *me gustaría*." },
        { kind: "note", text: "**In English:** the conditional is «would»: the future's stem + the imperfect's *-ía* endings. The accent mark counts in this lesson: *podría* (would be able), not *podria*; and not *podía* (used to be able)." },
      ],
    },
    write("U38.L01.a02", "G56", "Del futuro al condicional: *tendré →* ___", ["tendría"], "*Tendr- + ía = tendría.*", { activityType: "GU", placeholder: "la forma" }),
    strictAccents(dictation("U38.L01.a03", CARD.meGustaria, "I would like to live near the sea.", ["Me gustaría vivir cerca del mar."], "*Me gustaría vivir cerca del mar.*"), accent(), "condicional-tilde"),
    strictAccents(dictation("U38.L01.a04", "G56", "Could you help me?", ["¿Podrías ayudarme?", "¿Me podrías ayudar?"], "*¿Podrías ayudarme?*"), accent(), "condicional-tilde"),
    strictAccents(write("U38.L01.a05", "G56", "*Hacer*, con *yo*, en condicional:", ["haría"], "*Hacer → har-: haría.*", { placeholder: "la forma", wrong: [{ answer: "hacería", ...regularised("*Hacer* usa la raíz del futuro: *haría*.") }] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L01.a06", "G56", "*Poder*, con *nosotros*:", ["podríamos"], "*Podríamos* = we would be able / we could.", { placeholder: "la forma", wrong: [imperfect("podíamos", "podríamos"), { answer: "poderíamos", ...regularised("*Poder → podr-: podríamos*.") }] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L01.a07", "G56", "*Comer*, con *tú*:", ["comerías"], "Regular: *comerías*.", { placeholder: "la forma", wrong: [imperfect("comías", "comerías")] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L01.a08", "G56", "*Salir*, con *ellos*:", ["saldrían"], "*Salir → saldr-: saldrían.*", { placeholder: "la forma", wrong: [{ answer: "salirían", ...regularised("*Salir* usa la raíz del futuro: *saldrían*.") }] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L01.a09", "G56", "*Tener*, con *usted*:", ["tendría"], "*Tener → tendr-: tendría.*", { placeholder: "la forma", wrong: [imperfect("tenía", "tendría"), { answer: "tenería", ...regularised("*Tener → tendr-: tendría*.") }] }), accent(), "condicional-tilde"),
    own(
      "U38.L01.a10",
      "G56",
      "*Escribe* cinco cosas que harías con un día libre.",
      FREE_DAY,
      `^${times(5, COND)}${NO_COND_SLIPS}${notCopy(FREE_DAY)}${PARA}$`,
      "What counts: five conditional forms, with their accent marks (*dormiría, saldría, haría…*).",
      { long: true },
    ),
    own(
      "U38.L01.a11",
      "G56",
      "*Contesta*: ¿Qué harías con un año sabático?",
      SABBATICAL,
      `^${words(15)}${times(3, COND)}${NO_COND_SLIPS}${notCopy(SABBATICAL)}${PARA}$`,
      "What counts: at least 15 words with three conditional forms (*viajaría, tendría, aprendería…*).",
      { long: true },
    ),
    wrapup(
      "U38.L01.a12",
      ["The future's stem + *-ía, -ías, -ía, -íamos, -ían*: *hablaría, tendría, haría*.", "*Podría* (would be able) is not *podía* (used to be able)."],
      ["Next: advice and favours, the Mexican way: *yo que tú…, ¿podrías…?*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U38.L02

const LATE_ADVICE = "Tienes que poner dos alarmas. Y yo que tú, me dormiría más temprano.";
const SALARY_ADVICE = "Deberías hacer una lista de tus gastos. ¿Y si ahorras un poco cada quincena?";
const ROOMMATE_ADVICE = "Yo en tu lugar hablaría con ella. Debes decirle que no te gusta el ruido.";
const CAT_FAVOR = "Oye, Toño, ¿me harías el favor de darle de comer a mi gato el fin? Te traigo algo de Oaxaca.";
const CHAYO_FAVOR = "Doña Chayo, ¿me haría el favor de recibir un paquete mañana? Voy a estar en el trabajo.";
const BOSS_FAVOR = "Buenos días, licenciada. ¿Sería posible salir a las cuatro el viernes? Tengo una cita con el doctor.";
const SLEEP_ADVICE = "¡Uy, qué mal! Yo que tú, no tomaría café en la tarde. Deberías dejar el celular lejos de la cama. ¿Y si lees un libro antes de dormir?";

const L02: Lesson = {
  id: "U38.L02",
  slug: "u38-l02",
  title: "Yo que tú…",
  profile: "GR",
  minutes: "9–11",
  objective: "Give advice and ask for favours politely, softening them the way people do in Mexico.",
  version: "1",
  after: ["U38.L01"],
  activities: [
    {
      id: "U38.L02.a01",
      kind: "explain",
      step: 2,
      title: "Del consejo fuerte al suave",
      concepts: ["G56", "P12"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Tienes que ir al doctor.", en: "strong" },
            { es: "Debes ir al doctor.", en: "" },
            { es: "Deberías ir al doctor.", en: "softer" },
            { es: "Yo que tú, iría al doctor. · Yo en tu lugar, iría.", en: "soft: if I were you" },
            { es: "¿Y si vas al doctor?", en: "very soft: what if you…?" },
          ],
        },
        { kind: "text", text: "En México, un consejo directo puede sonar **mandón**: suavízalo, sobre todo si no conoces bien a la persona. *Deberías de ir* se oye mucho en México; también es correcto decir *deberías ir*." },
        {
          kind: "examples",
          items: [
            { es: "¿Me pasas la sal?", en: "a friend or family" },
            { es: "¿Podrías…? · ¿Me harías el favor de…?", en: "polite, with *tú*" },
            { es: "¿Me podría…? · ¿Me haría el favor de…?", en: "polite, with *usted*: an older neighbour, a boss" },
            { es: "¿Sería tan amable de…?", en: "very formal: you'll read and hear it" },
          ],
        },
        { kind: "note", text: "**In English:** advice goes from *tienes que* (you have to) to *¿y si…?* (what if…?); Mexican Spanish prefers the soft end. For favours, the conditional (*¿podrías…?*) does what «could you…?» does." },
      ],
    },
    build(
      "U38.L02.a02",
      CARD.consejo,
      "*Ordena* los consejos del más fuerte al más suave.",
      ["Tienes que ir al doctor.", "Debes ir al doctor.", "Deberías ir al doctor.", "Yo que tú, iría al doctor.", "¿Y si vas al doctor?"],
      "*Tienes que → debes → deberías → yo que tú → ¿y si…?*",
    ),
    pick(
      "U38.L02.a03",
      CARD.meHaceElFavor,
      "Le pides un favor a doña Chayo, tu vecina mayor. ¿Qué dices?",
      ["¿Me haría el favor de regar mis plantas?", "Riegue mis plantas."],
      0,
      "With an older neighbour: *usted* and the conditional.",
      { wrong: { 1: { feedback: "A bare command sounds bossy to a neighbour: *¿Me haría el favor de…?*", tag: "consejo-seco" } } },
    ),
    write("U38.L02.a04", "G56", "*Completa*: «Yo que tú, ___ (hablar) con tu jefa.»", ["hablaría"], "*Yo que tú* + condicional: *hablaría*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [{ answer: "hablo", feedback: "*Yo que tú* goes with the conditional: *yo que tú, hablaría*.", tag: "yo-que-tu-presente" }],
    }),
    write("U38.L02.a05", CARD.deber, "*Suaviza*: «Tienes que descansar.» → «___ descansar.»", ["Deberías"], "*Deberías descansar.*", {
      activityType: "GU",
      placeholder: "el verbo",
      accepted: [{ answer: "Deberías de", feedback: "Correct: *deberías de* is very common in Mexico. The model is *deberías descansar*.", tag: "deberia-de" }],
    }),
    own(
      "U38.L02.a06",
      CARD.consejo,
      "Tu amigo siempre llega tarde al trabajo. *Dale* dos consejos: uno fuerte y uno suave.",
      LATE_ADVICE,
      `^${times(2, ADVICE)}(?=.*${at(SOFT)})${NO_YQT_PRESENT}${notCopy(LATE_ADVICE)}${PARA}$`,
      "What counts: two pieces of advice, at least one soft (*deberías, yo que tú…, ¿y si…?*).",
      { long: true },
    ),
    own(
      "U38.L02.a07",
      CARD.ahorrar,
      "Tu hermana gasta todo su sueldo y no ahorra. *Dale* dos consejos de distinta fuerza.",
      SALARY_ADVICE,
      `^${times(2, ADVICE)}(?=.*${at(SOFT)})${NO_YQT_PRESENT}${notCopy(SALARY_ADVICE)}${PARA}$`,
      "What counts: two pieces of advice, at least one soft.",
      { long: true },
    ),
    own(
      "U38.L02.a08",
      CARD.consejo,
      "Tu amiga no puede estudiar porque su roomie pone música muy alta. *Dale* dos consejos.",
      ROOMMATE_ADVICE,
      `^${times(2, ADVICE)}(?=.*${at(SOFT)})${NO_YQT_PRESENT}${notCopy(ROOMMATE_ADVICE)}${PARA}$`,
      "What counts: two pieces of advice, at least one soft.",
      { long: true },
    ),
    turn(
      "U38.L02.a09",
      CARD.favor,
      "Te vas el fin a Oaxaca. *Pídele* a Toño que le dé de comer a tu gato.",
      CAT_FAVOR,
      `^(?=.*${at(FAVOR_TU)})${notCopy(CAT_FAVOR)}${PARA}$`,
      "What counts: a request with *tú* (*¿me harías el favor de…?, ¿podrías…?, ¿me echas la mano…?*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Chat · Toño", es: "¿Qué onda? ¿Ya listo para tu viaje?" }] } },
    ),
    turn(
      "U38.L02.a10",
      CARD.meHaceElFavor,
      "Mañana llega un paquete y no vas a estar. *Pídele* a doña Chayo, tu vecina mayor, que lo reciba.",
      CHAYO_FAVOR,
      `^(?=.*${at(FAVOR_USTED)})${NO_TU_TO_USTED}${notCopy(CHAYO_FAVOR)}${PARA}$`,
      "What counts: a polite request with *usted* (*¿me haría el favor de…?, ¿me podría…?*), no *tú* forms.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "En el pasillo · doña Chayo", es: "Buenas tardes, mijo. ¿Cómo le va?" }] } },
    ),
    turn(
      "U38.L02.a11",
      "P12",
      "*Escríbele* a tu jefa: quieres salir temprano el viernes.",
      BOSS_FAVOR,
      `^(?=.*${at(FAVOR_USTED)})${NO_TU_TO_USTED}${notCopy(BOSS_FAVOR)}${PARA}$`,
      "What counts: a polite request with *usted* (*¿sería posible…?, ¿podría…?, me gustaría…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Correo · Para: Lic. Gabriela Ríos", es: "Asunto: Permiso para el viernes" }] } },
    ),
    turn(
      "U38.L02.a12",
      "P12",
      "*Contesta* a Lucía con tres consejos suaves.",
      SLEEP_ADVICE,
      `^${times(3, SOFT)}${NO_YQT_PRESENT}${notCopy(SLEEP_ADVICE)}${PARA}$`,
      "What counts: three soft pieces of advice (*deberías, yo que tú…, ¿y si…?, podrías…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Lucía", es: "Llevo una semana sin dormir bien. Me acuesto y no me puedo dormir hasta las tres. ¿Qué hago?" }] } },
    ),
    wrapup(
      "U38.L02.a13",
      ["Advice from strong to soft: *tienes que → deberías → yo que tú… → ¿y si…?*", "Favours: *¿me pasas…?* with friends, *¿me haría el favor de…?* with *usted*."],
      ["Next: real conditions with *si*: *si llueve, no vamos*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U38.L03

const RULES = "Reglas del viaje: si alguien llega tarde, paga los tacos. Si llueve, vamos al museo. Si te sientes mal, avísale al grupo. Y si se acaba el dinero, regresamos.";
const PLAN_B = "Si llueve, vamos al museo de antropología y después comemos en Polanco.";

const L03: Lesson = {
  id: "U38.L03",
  slug: "u38-l03",
  title: "Si llueve, no vamos",
  profile: "GR",
  minutes: "9–11",
  objective: "Talk about real conditions: si + present, then the present, ir a, the future or a command.",
  version: "1",
  after: ["U38.L02"],
  activities: [
    {
      id: "U38.L03.a01",
      kind: "explain",
      step: 2,
      title: "Si + presente",
      concepts: ["G57"],
      blocks: [
        { kind: "text", text: "Para condiciones **posibles**: *si* + **presente**, y después presente, *ir a*, futuro o mandato. *Si llueve, no vamos / no vamos a ir / no iremos. Si tienes tiempo, llámame.* **Nunca futuro después de *si*:** ~~*si lloverá*~~." },
        { kind: "text", text: "El orden puede cambiar: *Llámame si tienes tiempo*. Con *si* primero, se pone coma. Y ojo: *si* (if) no lleva tilde; *sí* (yes) sí." },
        {
          kind: "examples",
          items: [
            { es: "Si sales temprano, pasa por pan.", en: "*pasar por* = to pick up on the way" },
            { es: "Si no estudio, no voy a pasar el examen.", en: "*pasar el examen* = to pass the exam" },
            { es: "Te presto el coche si me lo devuelves el lunes.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** like English, *if* + present: «if it rains, we won't go». Never «if it will rain». Unreal conditions (*if I were…*) come in B2." },
      ],
    },
    pick("U38.L03.a02", "G57", "«Si llueve el sábado…»", ["…vamos al museo.", "…fuimos al museo."], 0, "A possible condition: the result in the present, *ir a*, future or a command."),
    write("U38.L03.a03", "G57", "*Completa*: «Si ___ (salir, tú) temprano, pasa por pan.»", ["sales"], "*Si sales temprano…*", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [siFuture("saldrás", "sales")],
    }),
    write("U38.L03.a04", "G57", "*Completa*: «Si ___ (llover) mañana, no vamos.»", ["llueve"], "*Si llueve, no vamos.*", {
      placeholder: "el verbo",
      wrong: [
        siFuture("lloverá", "llueve"),
        { answer: "llovería", feedback: "*Si* + conditional isn't used; unreal conditions use another form (B2). A possible condition: *si llueve*.", tag: "si-futuro" },
      ],
    }),
    write("U38.L03.a05", "G57", "*Completa*: «Si me das tu dirección, te ___ (mandar, yo) la invitación.»", ["mando", "voy a mandar", "mandaré"], "*Te mando / te voy a mandar / te mandaré*: the three work.", { placeholder: "el verbo" }),
    pick("U38.L03.a06", "G57", "«___ tienes tiempo, llámame.»", ["Si", "Sí"], 0, "*Si* (if) has no accent mark; *sí* (yes) does.", { wrong: { 1: { feedback: "*Sí* with an accent mark means yes. «If» is *si*.", tag: "si-tilde" } } }),
    write("U38.L03.a07", "G57", "*Completa*: «Si ___ (venir, ustedes) a la fiesta, traigan algo de tomar.»", ["vienen"], "*Si vienen…, traigan…*: a command after the condition.", {
      placeholder: "el verbo",
      wrong: [siFuture("vendrán", "vienen")],
    }),
    own(
      "U38.L03.a08",
      "G57",
      "*Termina* la idea: «Si llueve el sábado, …»",
      "Si llueve el sábado, nos quedamos en casa y vemos una película.",
      `^(?=.*${at(SI)})${words(7)}${NO_SI_FUT}${PARA}$`,
      "What counts: the condition with *si* and what happens: present, *ir a*, future or a command.",
      { long: true },
    ),
    own(
      "U38.L03.a09",
      "G57",
      "*Escribe* una condición posible para esta situación: mañana hay paro en el metro.",
      "Si mañana no hay metro, voy a pedir un taxi con mi vecino.",
      `^(?=.*${at(SI)})${words(7)}${NO_SI_FUT}${PARA}$`,
      "What counts: *si* + present, and a result.",
      { long: true },
    ),
    own(
      "U38.L03.a10",
      "G57",
      "*Escribe* las reglas de un viaje en grupo: tres condiciones con *si*.",
      RULES,
      `^${times(3, SI)}${NO_SI_FUT}${notCopy(RULES)}${PARA}$`,
      "What counts: three conditions with *si* + present (*si alguien llega tarde, …*).",
      { long: true },
    ),
    turn(
      "U38.L03.a11",
      "G57",
      "*Contesta* a Hana con un plan B.",
      PLAN_B,
      `^(?=.*${at(SI)})${words(6)}${NO_SI_FUT}${notCopy(PLAN_B)}${PARA}$`,
      "What counts: a plan B with *si* + present (*si llueve, vamos a…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Chat «Paseo del domingo» · Hana", es: "¡Ya quiero ir a Xochimilco! Pero dicen que va a llover… ¿Y si llueve?" }] } },
    ),
    wrapup(
      "U38.L03.a12",
      ["*Si* + present, then present, *ir a*, future or a command.", "Never the future after *si*; *si* (if) has no accent mark."],
      ["Next: a letter asking for advice, and the columnist's answer."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U38.L04

const LETTER: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Revista «Entre Nos» · Consultorio de Mariana · La carta",
      es: "Querida Mariana: mi mejor amiga, Paty, se va a casar en marzo y me pidió ser su madrina de vestido. Me dio muchísimo gusto, pero tengo un problema: el vestido cuesta casi ocho mil pesos y además tengo que ayudar con los gastos de la fiesta. Este año me quedé sin trabajo dos meses y apenas estoy pagando mis deudas. Ya intenté ahorrar, dejé de salir los fines de semana y vendí mi bicicleta, pero no me alcanza. Me da mucha pena decírselo, porque no quiero que piense que no la quiero. ¿Qué hago? — Madrina sin dinero, Toluca",
    },
  ],
};
const ANSWER: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Revista «Entre Nos» · Consultorio de Mariana · La respuesta",
      es: "Querida madrina: se nota que quieres mucho a Paty, y eso es lo más importante. Yo que tú, hablaría con ella pronto y con sinceridad. Si le explicas tu situación, seguro lo entenderá: una buena amistad no se mide en pesos. También podrías ofrecerle ayuda de otra forma: organizar la despedida, hacer el pastel o acompañarla a las pruebas del vestido. ¿Y si le preguntas si el vestido puede ser más sencillo? Muchas novias hoy prefieren algo cómodo. Lo que no te recomendaría es pedir un préstamo: empezarías el año con más deudas y más estrés. Ánimo. — Mariana",
    },
  ],
};
const MY_ADVICE = "Yo que tú, le propondría a Paty rentar el vestido en lugar de comprarlo.";

const L04: Lesson = {
  id: "U38.L04",
  slug: "u38-l04",
  title: "El consultorio sentimental",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a letter asking for advice and the columnist's answer: the problem, what was tried, each piece of advice and its reason.",
  version: "1",
  after: ["U38.L03"],
  activities: [
    {
      id: "U38.L04.a01",
      kind: "explain",
      step: 1,
      title: "Una carta y su respuesta",
      concepts: [],
      blocks: [
        { kind: "text", text: "En la **carta**, busca el problema y lo que la persona **ya intentó**. En la **respuesta**, cada consejo y su razón." },
        { kind: "note", text: "Palabras: *la madrina* (en una boda mexicana, una amiga que ayuda con algo: el vestido, el pastel, los anillos), *casarse*, *los gastos*, *ahorrar*, *la deuda*, *la sinceridad*, *la amistad*. *Me da pena* = me da vergüenza (en México [V]; en otros países, *pena* es tristeza). «Entre Nos» y Mariana son inventadas." },
        { kind: "note", text: "**In English:** don't mix up what the writer already did with what the columnist advises. Answer in Spanish or English." },
      ],
    },
    read("U38.L04.a02", CARD.madrina, "*Lee la carta y contesta*: ¿cuál es el problema?", LETTER, ["(dinero|money|pagar|pay|afford|cuesta|caro|expensive|vestido|dress|alcanza)"], "No tiene dinero para el vestido ni para los gastos de la fiesta.", "*El vestido cuesta casi ocho mil pesos… no me alcanza.*"),
    read("U38.L04.a03", CARD.ahorrar, "*Contesta*: ¿qué ya intentó?", LETTER, ["(ahorr|sav|salir|going out|go out|bici|bike|vend|sold|sell)"], "Ahorrar: dejó de salir y vendió su bicicleta.", "*Ya intenté ahorrar, dejé de salir… y vendí mi bicicleta.*", { not: "(prestamo|loan|hablar con|talk to)" }),
    read("U38.L04.a04", "G56", "*Lee la respuesta*: ¿cuál es el primer consejo de Mariana?", ANSWER, ["(habl|talk|speak|tell|decir|dec|explic|sincer|honest)"], "Hablar con Paty pronto y con sinceridad.", "*Yo que tú, hablaría con ella pronto y con sinceridad.*"),
    read("U38.L04.a05", "G56", "*Contesta*: ¿de qué otra forma podría ayudar a Paty?", ANSWER, ["(despedida|party|shower|pastel|cake|prueba|fitting|organiz|acompa)"], "Organizar la despedida, hacer el pastel o acompañarla a las pruebas.", "*Podrías ofrecerle ayuda de otra forma: organizar la despedida, hacer el pastel…*"),
    read("U38.L04.a06", "G56", "*Contesta*: ¿qué NO le recomienda, y por qué?", ANSWER, ["(prestamo|loan|borrow|pedir dinero)", "(deuda|debt|estres|stress)"], "Pedir un préstamo, porque tendría más deudas y más estrés.", "*Lo que no te recomendaría es pedir un préstamo: empezarías el año con más deudas y más estrés.*"),
    read("U38.L04.a07", CARD.amistad, "*¿Por qué crees que* le da pena decírselo a Paty?", LETTER, ["(pens|think|quier|love|care|amiga|friend|falla|let down|disappoint|importa)"], "Porque no quiere que Paty piense que no la quiere.", "*No quiero que piense que no la quiero.* *Me da pena* = I'm embarrassed (Mexico)."),
    read(
      "U38.L04.a08",
      "P12",
      "*¿La columnista es dura o amable?* ¿Cómo lo sabes?",
      ANSWER,
      ["(amable|kind|nice|suave|soft|gentle|carin|warm|comprens|understand|anim)"],
      "Amable: empieza con algo positivo y da consejos suaves (*yo que tú, podrías, ¿y si…?*).",
      "Kind: *se nota que quieres mucho a Paty*, soft advice, and *ánimo* at the end.",
      { not: "(es dura|is harsh|harsh|strict|mean|severa)" },
    ),
    bank("U38.L04.a11", "P12", "Para dar un consejo amable, como Mariana: *Yo que tú, le ___ a Paty rentar el vestido.*", ["propongo", "propondría", "propuse"], 1, "*Yo que tú* va con condicional: *propondría*. Suena suave, no es una orden."),
    own(
      "U38.L04.a09",
      "P12",
      "*Añade* un consejo tuyo a la respuesta de Mariana.",
      MY_ADVICE,
      `^(?=.*${at(SOFT)})${words(6)}${NO_YQT_PRESENT}${notCopy(MY_ADVICE)}${PARA}$`,
      "What counts: one soft piece of advice of your own (*yo que tú…, podrías…, ¿y si…?*).",
      { long: true },
    ),
    wrapup(
      "U38.L04.a10",
      ["You told the problem and what was tried apart from the advice.", "*Me da pena* = I'm embarrassed, in Mexico."],
      ["Next: you help Toño decide about a job in Monterrey."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U38.L05

const TONO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Chat · Toño", es }] });
const QUESTIONS = "¿En serio? ¿Y cuánto te pagarían? ¿Ya hablaste con tu novia?";
const FIRST_ADVICE = "Pues yo que tú, lo aceptaría. Si te pagan el doble, puedes ahorrar y visitar a tu mamá cada mes.";
const SECOND_ADVICE = "Tienes razón. ¿Y si le preguntas a la empresa si puedes trabajar desde aquí unos días?";
const WOULD = "Yo hablaría con tu novia primero, y después aceptaría el trabajo por un año.";
const COLUMN =
  "Querida madrina: entiendo muy bien tu problema, y se nota que eres una buena amiga. Yo que tú, no esperaría más: hablaría con Paty esta semana. Si le dices la verdad, seguro te va a entender, porque te conoce desde hace años. Deberías explicarle que quieres estar con ella, pero que este año no puedes gastar tanto. ¿Y si le propones rentar el vestido? Hay lugares en Toluca donde rentan vestidos muy bonitos por mucho menos. También podrías ayudar con cosas que no cuestan: las invitaciones, la música o el pastel. Lo importante es que estés con ella ese día. ¡Mucha suerte!";

const L05: Lesson = {
  id: "U38.L05",
  slug: "u38-l05",
  title: "¿Qué hago?",
  profile: "ES",
  minutes: "12–14",
  objective: "Help a friend decide: ask about the problem first, then advise with soft forms and a condition, and try again if the advice is turned down.",
  version: "1",
  after: ["U38.L04"],
  activities: [
    {
      id: "U38.L05.a01",
      kind: "explain",
      step: 5,
      title: "Escuchar antes de aconsejar",
      concepts: ["G56", "G57", "P12"],
      blocks: [
        { kind: "text", text: "Primero **pregunta** (*¿Y qué pasó? ¿Ya hablaste con él? ¿Cuánto…?*). Después **aconseja** con formas suaves (*yo que tú, deberías, ¿y si…?*) y una condición con *si*. Si tu amigo dice *No sé, no creo que funcione*, no insistas: ofrece otra idea. Para aceptar un consejo: *Tienes razón*." },
        { kind: "text", text: "*—No sé qué hacer, mi casero quiere subir la renta. —¿Cuánto? Yo que tú, hablaría con él. Si le explicas que siempre pagas a tiempo, a lo mejor no la sube tanto.*" },
        { kind: "note", text: "**In English:** ask before you advise, give advice in different soft forms, add a condition with *si*, and offer a new idea if the first one is turned down. *No creo que funcione* (I don't think it'll work) is a fixed phrase for now." },
      ],
    },
    write("U38.L05.a02", CARD.renta, "*Completa*: «—Mi casero quiere subir la renta. —¿Cuánto? Yo que tú, ___ (hablar) con él.»", ["hablaría"], "*Yo que tú, hablaría con él.*", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [{ answer: "hablo", feedback: "*Yo que tú* + conditional: *hablaría*.", tag: "yo-que-tu-presente" }],
    }),
    turn(
      "U38.L05.a03",
      "P12",
      "Toño tiene un problema. *Hazle* dos preguntas antes de aconsejarlo.",
      QUESTIONS,
      `^(?=(.*?\\?){2})${notCopy(QUESTIONS)}${PARA}$`,
      "What counts: two questions about his problem (*¿Cuánto te pagarían? ¿Ya hablaste con…?*).",
      { long: true, scene: TONO("Oye, me ofrecieron un trabajo en Monterrey… y no sé qué hacer.") },
    ),
    turn(
      "U38.L05.a04",
      "G57",
      "Ahora ya sabes más. *Dale* un consejo suave con una condición (*si…*).",
      FIRST_ADVICE,
      `^(?=.*${at(SOFT)})(?=.*${at(SI)})${NO_YQT_PRESENT}${NO_SI_FUT}${notCopy(FIRST_ADVICE)}${PARA}$`,
      "What counts: soft advice (*yo que tú, deberías, ¿y si…?*) and a condition with *si* + present.",
      { long: true, scene: TONO("Me pagarían el doble. Pero mi novia vive aquí y mi mamá está sola desde que se jubiló.") },
    ),
    turn(
      "U38.L05.a05",
      CARD.noCreo,
      "Toño no acepta tu consejo. *Dale* otra idea, de otra forma.",
      SECOND_ADVICE,
      `^(?=.*${at(SOFT)})${NO_YQT_PRESENT}${NO_SI_FUT}${notCopy(SECOND_ADVICE)}${PARA}$`,
      "What counts: a new idea, softly (*¿y si…?, podrías…, yo en tu lugar…*).",
      { long: true, scene: TONO("No sé, no creo que funcione. Mi novia no se quiere ir de aquí.") },
    ),
    turn(
      "U38.L05.a06",
      "G56",
      "*Contesta* a Toño: ¿tú qué harías?",
      WOULD,
      `^(?=.*${at(COND_LOOSE)})${NO_COND_SLIPS}${notCopy(WOULD)}${PARA}$`,
      "What counts: what you would do, in the conditional (*yo hablaría…, aceptaría…*).",
      { long: true, scene: TONO("Tienes razón, tengo que pensarlo. ¿Pero tú qué harías en mi lugar?") },
    ),
    journal(
      "U38.L05.a07",
      CARD.consejo,
      "*Escribe* la respuesta a «Madrina sin dinero» como columnista (100–140 palabras): tres consejos suaves de forma distinta y una condición con *si*.",
      COLUMN,
      `^${words(100)}${times(3, SOFT)}(?=.*${at(SI)})${NO_YQT_PRESENT}${NO_SI_FUT}${NO_COND_SLIPS}${notCopy(COLUMN)}${PARA}$`,
      "What counts: at least 100 words, three soft pieces of advice (*yo que tú, deberías, podrías, ¿y si…?*) and a condition with *si* + present. (Rubric pending.)",
    ),
    wrapup(
      "U38.L05.a08",
      ["You asked before advising, gave soft advice with a condition, and offered a new idea when Toño said no.", "You answered the letter as a columnist.", "Say the chat with Toño out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the Unit 38 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U38.L06 — check

const FORUM: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro «Papás de primaria» · Papá de Mateo", es: "Mi hijo tiene once años y juega videojuegos cinco horas al día. Ya le quité el control dos veces, pero se enoja y no me habla. ¿Qué harían ustedes?" },
    { who: "Mamá de Regina", es: "Yo que usted, no le quitaría el control de golpe. Podrían hacer un horario juntos: si termina la tarea, juega una hora. A nosotros nos funcionó." },
    { who: "Papá de Iker", es: "¿Y si lo inscribe en un deporte? Mi hijo empezó natación y ahora casi no pide la consola. Eso sí: las reglas tienen que ser claras." },
  ],
};
const NEIGHBOR: Block = { kind: "dialogue", lines: [{ who: "En la entrada del edificio · señor Fermín", es: "Buenos días. ¿Todo bien?" }] };
const FORUM_REPLY =
  "Hola, papá de Mateo. Entiendo su preocupación. Yo en su lugar, hablaría con Mateo con calma y le preguntaría qué le gusta de los juegos. Podría jugar una vez con él, así lo conoce mejor. Si hacen un horario juntos, seguro lo va a respetar más. ¿Y si buscan una actividad al aire libre los fines de semana? Ánimo.";
const FERMIN_FAVOR = "Buenos días, señor Fermín. ¿Me haría el favor de prestarme su escalera? Tengo que cambiar un foco.";

const L06: Lesson = {
  id: "U38.L06",
  slug: "u38-l06",
  title: "Comprobación de la Unidad 38",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can form the conditional, give soft advice, use si + present and ask for a favour politely.",
  version: "1",
  after: ["U38.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U38.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: formas del condicional (las tildes cuentan), un foro de papás, condiciones con *si*, tu respuesta al foro y un favor a un vecino." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    strictAccents(write("U38.L06.a02", "G56", "*Poder*, con *usted*, en condicional:", ["podría"], "*Podría.*", { placeholder: "la forma", wrong: [imperfect("podía", "podría")] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L06.a03", "G56", "*Decir*, con *tú*:", ["dirías"], "*Decir → dir-: dirías.*", { placeholder: "la forma", wrong: [{ answer: "decirías", ...regularised("*Decir → dir-: dirías*.") }] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L06.a04", "G56", "*Vivir*, con *nosotros*:", ["viviríamos"], "*Viviríamos.*", { placeholder: "la forma", wrong: [imperfect("vivíamos", "viviríamos")] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L06.a05", "G56", "*Hacer*, con *ellas*:", ["harían"], "*Hacer → har-: harían.*", { placeholder: "la forma", wrong: [{ answer: "hacerían", ...regularised("*Hacer → har-: harían*.") }] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L06.a06", "G56", "*Ser*, con *yo*:", ["sería"], "*Sería.*", { placeholder: "la forma", wrong: [imperfect("era", "sería")] }), accent(), "condicional-tilde"),
    strictAccents(write("U38.L06.a07", "G56", "*Querer*, con *tú*:", ["querrías"], "*Querer → querr-: querrías.*", { placeholder: "la forma", wrong: [imperfect("querías", "querrías"), { answer: "quererías", ...regularised("*Querer → querr-: querrías*.") }] }), accent(), "condicional-tilde"),
    read("U38.L06.a08", "G56", "*Lee el foro y contesta*: ¿cuál es el problema del papá de Mateo?", FORUM, ["(videojuego|video game|videogame|juega|plays|gaming|consola|horas|hours)"], "Su hijo juega videojuegos cinco horas al día.", "*Juega videojuegos cinco horas al día.*"),
    read("U38.L06.a09", "G57", "*Contesta*: ¿qué propone la mamá de Regina?", FORUM, ["(horario|schedule|timetable|tarea|homework|una hora|one hour|an hour)"], "Hacer un horario juntos: si termina la tarea, juega una hora.", "*Podrían hacer un horario juntos: si termina la tarea, juega una hora.*"),
    read("U38.L06.a10", "P12", "*Contesta*: ¿qué propone el papá de Iker, y cómo lo dice?", FORUM, ["(deporte|sport|natacion|swim)"], "Inscribirlo en un deporte, con *¿Y si…?*: un consejo suave.", "*¿Y si lo inscribe en un deporte?* Soft advice with *usted*."),
    write("U38.L06.a11", "G57", "*Completa*: «Si Mateo ___ (terminar) la tarea, juega una hora.»", ["termina"], "*Si termina…*: si + presente.", { placeholder: "el verbo", wrong: [siFuture("terminará", "termina")] }),
    write("U38.L06.a12", "G57", "*Completa*: «Si ___ (tener, tú) tiempo mañana, ¿me ayudas con la mudanza?»", ["tienes"], "*Si tienes tiempo…*", { placeholder: "el verbo", wrong: [siFuture("tendrás", "tienes"), { answer: "tendrías", feedback: "*Si* + conditional isn't used. A possible condition: *si tienes*.", tag: "si-futuro" }] }),
    own(
      "U38.L06.a13",
      CARD.consejo,
      "*Contesta* en el foro al papá de Mateo (60–100 palabras): tres consejos suaves y una condición con *si*.",
      FORUM_REPLY,
      `^${words(45)}${times(3, `(${SOFT}|yo en su lugar|yo que usted|podr[ií]a)`)}(?=.*${at(SI)})${NO_YQT_PRESENT}${NO_SI_FUT}${NO_COND_SLIPS}${notCopy(FORUM_REPLY)}${PARA}$`,
      "What counts: three soft pieces of advice (*yo en su lugar, podría, ¿y si…?*) and a condition with *si* + present.",
      { long: true },
    ),
    turn(
      "U38.L06.a14",
      CARD.prestar,
      "Necesitas una escalera. *Pídesela* al señor Fermín, tu vecino mayor.",
      FERMIN_FAVOR,
      `^(?=.*${at(FAVOR_USTED)})${NO_TU_TO_USTED}${notCopy(FERMIN_FAVOR)}${PARA}$`,
      "What counts: a polite request with *usted* (*¿me haría el favor de…?, ¿me podría prestar…?*).",
      { long: true, scene: NEIGHBOR },
    ),
    wrapup(
      "U38.L06.a15",
      ["Unit 38 check done: the conditional, soft advice, *si* + present and polite favours.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 39, *Creo que…*: giving and defending an opinion."],
    ),
  ],
};

export const UNIT_38: Unit = {
  id: "U38",
  slug: "u38",
  number: 38,
  level: "b1",
  course: "B1.2",
  title: "Yo que tú",
  english: "If I were you",
  purpose:
    "The conditional, the main tool of Mexican politeness: soft advice (yo que tú, deberías, ¿y si…?), favours by person (¿me pasas…?, ¿podrías…?, ¿me haría el favor de…?), and real conditions with si + present. Then an advice column and helping Toño decide.",
  note: "Accent marks count on conditional forms in the form lessons. Deberías de is very common in Mexico and accepted; deberías is the model. Me da pena means I'm embarrassed in Mexico. The magazine, the columnist and the forum are made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
