// Unit 42 — Ojalá (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 42 (U42.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The present subjunctive, presented as a form the learner already knows:
// the usted commands of A2 (*¡Pase! ¡Siga derecho!*). Forms from the yo of
// the present (G58 part 1) and the six that don't (DISHES, an optional
// English mnemonic; G58 part 2). Uses: wishes with *ojalá (que)* (very
// common in Mexico [V]), *espero que*, farewell wishes with *que*, and the
// change of subject with *querer, necesitar, preferir* (G59): infinitive for
// the same person, *que* + subjunctive for another, never the English
// *quiero tú venir*. Religious formulas (*que Dios te dé…*) are recognised,
// never asked for. B1 language (CB1-3); open writing checked by target
// elements, rubric pending (CB1-9).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents } from "./a2";
import { NO_IND_AFTER, NO_WANT_CALQUE, TRIGGER, WISH, wishes } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_42_CONTENT_KEY = "sobremesa-lesson-content-u42";

const CARD = {
  ojala: "basico-conectores-y-palabras-utiles-ojala",
  ojalaNoLlueva: "frases-avanzado-ojala-ojala-que-no-llueva-el-sabado",
  queTeVayaBien: "basico-saludos-que-te-vaya-bien",
  queDescanses: "frases-en-casa-buenas-noches-que-descanses",
  queTeMejores: "medio-en-el-medico-que-te-mejores",
  recuperarse: "medio-salud-y-bienestar-recuperarse",
  desear: "medio-mas-verbos-2-desear",
  abrazo: "medio-personalidad-y-relaciones-abrazo",
  exito: "medio-ideas-abstractas-exito",
  jubilacion: "medio-trabajo-y-oficina-jubilacion",
  boda: "basico-celebraciones-boda",
  quieroQueVengas: "frases-avanzado-quiero-que-quiero-que-vengas-a-mi-cumpleanos",
  esperoQueTeGuste: "frases-avanzado-quiero-que-espero-que-te-guste-el-regalo",
  necesitoQue: "frases-avanzado-quiero-que-necesito-que-me-ayudes-con-la-mudanza",
  mamaQuiere: "frases-avanzado-quiero-que-mi-mama-quiere-que-estudie-medicina",
  prefieroQue: "frases-avanzado-quiero-que-prefiero-que-hablemos-en-persona",
};

// ---------------------------------------------------------------------------
// Feedback

const fromInfinitive = (answer: string, form: string, yo: string) => ({
  answer,
  feedback: `Start from the *yo* form of the present: *${yo}* → *${form}*.`,
  tag: "subjuntivo-desde-infinitivo",
});
const indicative = (answer: string, form: string) => ({
  answer,
  feedback: `*${answer}* is the ordinary present. After a wish, the subjunctive: *${form}*.`,
  tag: "subjuntivo-indicativo",
});
const spelling = (answer: string, form: string) => ({ answer, feedback: `The spelling changes to keep the sound: *${form}*.`, tag: "subjuntivo-ortografia" });
const ojalaInd = (answer: string, form: string) => ({ answer, feedback: `*Ojalá* always takes the subjunctive: *${form}*.`, tag: "ojala-indicativo" });
const calque = (answer: string, model: string) => ({ answer, feedback: `«I want you to…» is never *quiero tú…* in Spanish: *${model}*.`, tag: "quiero-tu-infinitivo" });
const sameSubject = (answer: string, model: string) => ({ answer, feedback: `Same person wants and does it: the infinitive, *${model}*.`, tag: "mismo-sujeto-subjuntivo" });
const accent = "*Dé* and *esté* (and *estés, estén*) carry an accent mark.";

// ---------------------------------------------------------------------------
// U42.L01

const L01: Lesson = {
  id: "U42.L01",
  slug: "u42-l01",
  title: "Hable, coma, viva",
  profile: "GR",
  minutes: "9–11",
  objective: "Form the present subjunctive of regular, stem-changing and irregular-yo verbs, from the yo form you know.",
  version: "1",
  after: ["U41.L05"],
  activities: [
    {
      id: "U42.L01.a01",
      kind: "explain",
      step: 2,
      title: "Una forma que ya conoces",
      concepts: ["G58"],
      blocks: [
        { kind: "text", text: "Ya conoces esta forma: *¡Pase! ¡Siga derecho! ¡Venga!* Son mandatos de *usted*, y son **subjuntivo**. Se usa después de deseos, consejos y sentimientos sobre otros: *Que **pases** un buen día.*" },
        {
          kind: "examples",
          items: [
            { es: "1) La forma *yo* del presente: hablo, como, vivo, tengo, pido, vuelvo", en: "" },
            { es: "2) Quita la *-o*: habl-, com-, viv-, teng-, pid-, vuelv-", en: "" },
            { es: "3) Cambia la vocal: -ar → -e · -er/-ir → -a", en: "hable, coma, viva, tenga, pida, vuelva" },
          ],
        },
        { kind: "text", text: "*Hable, hables, hable, hablemos, hablen · coma, comas, coma, comamos, coman · tenga, tengas…* El cambio de raíz es como en el presente: *vuelva, vuelvas, volvamos*. Y la ortografía cambia para mantener el sonido: *busque, llegue, empiece*." },
        { kind: "note", text: "**In English:** the subjunctive is a second set of present endings, used after wishes, advice and feelings about others. Start from *yo* (*tengo → tenga*), never from the infinitive (~~*tena*~~)." },
      ],
    },
    write("U42.L01.a02", "G58", "*Tener*: yo *tengo* → que yo ___", ["tenga"], "*Tengo → teng- → tenga.*", { activityType: "GU", placeholder: "la forma", wrong: [fromInfinitive("tena", "tenga", "tengo")] }),
    pick("U42.L01.a03", "G58", "Un mandato de *usted*: «¡Siga derecho!» Con *tú*: «Que ___ bien.» (seguir)", ["sigas", "sigues"], 0, "*Siga → sigas*: the same form, with *tú*.", { wrong: { 1: { feedback: "*Sigues* is the ordinary present; the subjunctive is *sigas*, like *¡siga!*", tag: "subjuntivo-indicativo" } } }),
    write("U42.L01.a04", "G58", "*Hablar*, que *tú*:", ["hables"], "*Hablo → habl- → hables.*", { placeholder: "la forma", wrong: [indicative("hablas", "hables")] }),
    write("U42.L01.a05", "G58", "*Salir*, que *ella*:", ["salga"], "*Salgo → salg- → salga.*", { placeholder: "la forma", wrong: [fromInfinitive("sala", "salga", "salgo"), indicative("sale", "salga")] }),
    write("U42.L01.a06", "G58", "*Pedir*, que *ellos*:", ["pidan"], "*Pido → pid- → pidan.*", { placeholder: "la forma", wrong: [fromInfinitive("pedan", "pidan", "pido")] }),
    write("U42.L01.a07", "G58", "*Volver*, que *tú*:", ["vuelvas"], "*Vuelvo → vuelv- → vuelvas.*", { placeholder: "la forma", wrong: [fromInfinitive("volvas", "vuelvas", "vuelvo"), indicative("vuelves", "vuelvas")] }),
    write("U42.L01.a08", "G58", "*Buscar*, que *yo*:", ["busque"], "*Busco → busqu- → busque*: *c → qu* keeps the sound.", { placeholder: "la forma", wrong: [spelling("busce", "busque")] }),
    write("U42.L01.a09", "G58", "*Llegar*, que *nosotros*:", ["lleguemos"], "*g → gu* keeps the sound: *lleguemos*.", { placeholder: "la forma", wrong: [spelling("llegemos", "lleguemos"), indicative("llegamos", "lleguemos")] }),
    dictation("U42.L01.a10", CARD.queDescanses, "Sleep well! (to a friend: «that you sleep well»)", ["¡Que duermas bien!", "Que duermas bien"], "*¡Que duermas bien!*"),
    dictation("U42.L01.a11", "G58", "Have a good trip! (to a friend: «that you have a good trip»)", ["¡Que tengas buen viaje!", "¡Que tengas un buen viaje!", "Que tengas buen viaje"], "*¡Que tengas buen viaje!*"),
    write("U42.L01.a12", CARD.queDescanses, "*Completa*: «¡Que ___ (descansar, tú)!»", ["descanses"], "*¡Que descanses!*", { placeholder: "la forma", wrong: [indicative("descansas", "descanses")] }),
    write("U42.L01.a13", "G58", "*Completa*: «¡Que ___ (tener, tú) un buen día!»", ["tengas"], "*¡Que tengas un buen día!*", { placeholder: "la forma", wrong: [indicative("tienes", "tengas"), fromInfinitive("tenas", "tengas", "tengo")] }),
    wrapup(
      "U42.L01.a14",
      ["*Yo* of the present, drop the *-o*, swap the vowel: *tengo → tenga, hablo → hable*.", "Stem changes and spelling changes stay: *vuelva, busque, lleguemos*."],
      ["Next: the six that don't come from *yo*: *dé, vaya, sea, haya, esté, sepa*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U42.L02

const TRIP = "Que te vaya muy bien en Oaxaca. Ojalá que el hotel sea bonito y que haya mucho mole. Espero que estés muy contento allá.";

const L02: Lesson = {
  id: "U42.L02",
  slug: "u42-l02",
  title: "Tenga, vaya, sea",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the six subjunctives that don't come from the yo form.",
  version: "1",
  after: ["U42.L01"],
  activities: [
    {
      id: "U42.L02.a01",
      kind: "explain",
      step: 2,
      title: "Los seis que no salen de yo",
      concepts: ["G58"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "dar → dé, des, dé, demos, den", en: "*dé* has an accent mark (not *de*, «of»)" },
            { es: "ir → vaya, vayas…", en: "¡Que te vaya bien!" },
            { es: "ser → sea, seas…", en: "Ojalá que sea verdad." },
            { es: "haber → haya", en: "Ojalá que haya tacos." },
            { es: "estar → esté, estés, esté, estemos, estén", en: "Espero que estés mejor." },
            { es: "saber → sepa, sepas…", en: "Quiero que sepas algo." },
          ],
        },
        { kind: "text", text: "Un truco en inglés (opcional): **DISHES** = *Dar, Ir, Ser, Haber, Estar, Saber*. *Que Dios te dé paciencia* es una frase muy frecuente en México: basta con entenderla." },
        { kind: "note", text: "**In English:** six verbs have their own subjunctive. *Dé* and *esté* carry an accent mark; it counts in the dictation." },
      ],
    },
    write("U42.L02.a02", "G58", "*Ir*, que *tú*:", ["vayas"], "*Ir → vaya: vayas.*", { activityType: "GU", placeholder: "la forma", wrong: [indicative("vas", "vayas")] }),
    strictAccents(write("U42.L02.a03", "G58", "*Estar*, que *tú*:", ["estés"], "*Estés*, with an accent mark.", { placeholder: "la forma", wrong: [indicative("estás", "estés")] }), accent, "subjuntivo-tilde"),
    write("U42.L02.a04", "G58", "*Ser*, que *ellos*:", ["sean"], "*Ser → sea: sean.*", { placeholder: "la forma", wrong: [indicative("son", "sean")] }),
    write("U42.L02.a05", "G58", "*Completa*: «Ojalá que ___ (haber) tacos en la fiesta.»", ["haya"], "*Haber → haya.*", { placeholder: "el verbo", wrong: [ojalaInd("hay", "haya")] }),
    write("U42.L02.a06", "G58", "*Saber*, que *tú*:", ["sepas"], "*Saber → sepa: sepas.*", { placeholder: "la forma", wrong: [indicative("sabes", "sepas"), fromInfinitive("sabas", "sepas", "sé")] }),
    strictAccents(write("U42.L02.a07", "G58", "*Completa*: «Que Dios te ___ (dar) paciencia.»", ["dé"], "*Dé*, with an accent mark.", { placeholder: "el verbo", wrong: [indicative("da", "dé")] }), accent, "subjuntivo-tilde"),
    write("U42.L02.a08", "G58", "*Completa*: «¡Que ___ (dormir, tú) bien!»", ["duermas"], "*Duermo → duermas.*", { placeholder: "el verbo", wrong: [indicative("duermes", "duermas")] }),
    write("U42.L02.a09", "G58", "*Completa*: «Ojalá que ___ (poder, nosotros) ir a la playa.»", ["podamos"], "*Podamos*: with *nosotros*, no stem change, like *podemos*.", { placeholder: "el verbo", wrong: [ojalaInd("podemos", "podamos"), fromInfinitive("puedamos", "podamos", "puedo")] }),
    strictAccents(dictation("U42.L02.a10", "G58", "I hope you're better.", ["Espero que estés mejor."], "*Espero que estés mejor.*"), accent, "subjuntivo-tilde"),
    own(
      "U42.L02.a11",
      CARD.queTeVayaBien,
      "Tu amigo se va de viaje. *Escribe* cuatro deseos con *ir, ser, haber, estar*.",
      TRIP,
      `^(?=.*${at("(vaya|vayas|vayan)")})(?=.*${at("(sea|seas|sean)")})(?=.*${at("(haya)")})(?=.*${at("(est[eé]|est[eé]s|est[eé]n)")})${NO_IND_AFTER}${notCopy(TRIP)}${PARA}$`,
      "What counts: wishes with *vaya, sea, haya* and *esté(s)*.",
      { long: true },
    ),
    wrapup(
      "U42.L02.a12",
      ["*Dé, vaya, sea, haya, esté, sepa*: six with their own form.", "*Dé* and *esté* carry an accent mark."],
      ["Next: *ojalá que…, espero que…, ¡que te mejores!*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U42.L03

const CHAT = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const SICK = "¡Ay, no! Que te mejores pronto. Ojalá que no sea nada grave.";
const EXAM = "¡Mucha suerte! Ojalá que te vaya increíble y que te pregunten lo que estudiaste.";
const INTERVIEW = "¡Qué emoción! Espero que te den el trabajo. ¡Que te vaya muy bien!";
const GROUP_REPLY = "¡Que te mejores, Toño! Hana, ojalá que encuentres un departamento bonito. Y Lucía, ¡que tengas buen viaje!";

const L03: Lesson = {
  id: "U42.L03",
  slug: "u42-l03",
  title: "Ojalá que…",
  profile: "GR",
  minutes: "8–10",
  objective: "Express wishes with ojalá (que), espero que and que + subjunctive when saying goodbye.",
  version: "1",
  after: ["U42.L02"],
  activities: [
    {
      id: "U42.L03.a01",
      kind: "explain",
      step: 2,
      title: "Desear",
      concepts: ["G59"],
      blocks: [
        { kind: "text", text: "*Ojalá* expresa un deseo y **siempre** va con subjuntivo: *Ojalá (que) no llueva.* En México se dice mucho *ojalá que* [V]. Viene del árabe y significaba «si Dios quiere»." },
        { kind: "text", text: "Para desear algo al despedirse: *¡Que te vaya bien! ¡Que descanses! ¡Que te mejores! ¡Que tengas buen viaje! ¡Que te la pases bien! ¡Que te diviertas!* Con *espero que* y otra persona: *Espero que te guste.*" },
        {
          kind: "examples",
          items: [
            { es: "Ojalá que mañana haga sol.", en: "I hope it's sunny tomorrow" },
            { es: "Espero que tu mamá se recupere pronto.", en: "*recuperarse* = to recover" },
            { es: "Ojalá que nos veamos pronto.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** *ojalá* = I hope / if only: always the subjunctive, never ~~*ojalá que llueve*~~ or a future. *¡Que…!* + subjunctive is how you wish someone well." },
      ],
    },
    pick("U42.L03.a02", CARD.queTeMejores, "Tu compañera está enferma. Le dices…", ["¡Que te mejores!", "¡Que te diviertas!"], 0, "*¡Que te mejores!* = get well soon."),
    write("U42.L03.a03", "G59", "*Transforma*: «Quiero buen clima mañana.» → «Ojalá que ___ buen clima mañana.» (hacer)", ["haga"], "*Hacer → hago → haga.*", { placeholder: "el verbo", wrong: [ojalaInd("hace", "haga"), ojalaInd("hará", "haga")] }),
    write("U42.L03.a04", CARD.recuperarse, "*Completa*: «Espero que tu mamá ___ (recuperarse) pronto.»", ["se recupere"], "*Se recupere.*", { placeholder: "el verbo", wrong: [indicative("se recupera", "se recupere")] }),
    write("U42.L03.a05", CARD.ojala, "*Completa*: «Ojalá que ___ (verse, nosotros) pronto.»", ["nos veamos"], "*Veo → ve- → veamos.*", { placeholder: "el verbo", wrong: [ojalaInd("nos vemos", "nos veamos"), ojalaInd("nos veremos", "nos veamos")] }),
    turn(
      "U42.L03.a06",
      CARD.queTeMejores,
      "*Contesta* a Toño con un deseo.",
      SICK,
      `^${wishes(1)}${NO_IND_AFTER}${notCopy(SICK)}${PARA}$`,
      "What counts: a wish with the subjunctive (*¡que te mejores!, ojalá que…*).",
      { long: true, scene: CHAT("Platícame · Toño", "Tengo gripa y fiebre desde ayer. Hoy no voy a ir a trabajar.") },
    ),
    turn(
      "U42.L03.a07",
      CARD.ojala,
      "*Contesta* a Hana con un deseo.",
      EXAM,
      `^${wishes(1)}${NO_IND_AFTER}${notCopy(EXAM)}${PARA}$`,
      "What counts: a wish with the subjunctive (*ojalá que te vaya bien…*).",
      { long: true, scene: CHAT("Platícame · Hana", "Mañana tengo el examen de manejo. ¡Estoy nerviosísima!") },
    ),
    turn(
      "U42.L03.a08",
      CARD.queTeVayaBien,
      "*Contesta* a Iván con un deseo.",
      INTERVIEW,
      `^${wishes(1)}${NO_IND_AFTER}${notCopy(INTERVIEW)}${PARA}$`,
      "What counts: a wish with the subjunctive (*espero que te den…, ¡que te vaya bien!*).",
      { long: true, scene: CHAT("Platícame · Iván", "¡Me llamaron para una entrevista en la constructora que te conté! Es el lunes.") },
    ),
    turn(
      "U42.L03.a09",
      "G59",
      "*Contesta* a los tres mensajes del grupo, con un deseo para cada uno.",
      GROUP_REPLY,
      `^${wishes(3)}${NO_IND_AFTER}${notCopy(GROUP_REPLY)}${PARA}$`,
      "What counts: three wishes with the subjunctive, one for each person.",
      {
        long: true,
        scene: {
          kind: "dialogue",
          lines: [
            { who: "Grupo «Los de la oficina» · Toño", es: "Sigo enfermo, no voy mañana tampoco." },
            { who: "Hana", es: "¡Hoy busco departamento! Deséenme suerte." },
            { who: "Lucía", es: "Y yo me voy a Mérida el viernes." },
          ],
        },
      },
    ),
    wrapup(
      "U42.L03.a10",
      ["*Ojalá (que)* + subjunctive, always.", "*¡Que te vaya bien! ¡Que te mejores! ¡Que descanses!* *Espero que* + another person."],
      ["Next: *quiero ir* or *quiero que vayas*?"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U42.L04

const WANTS = "Quiero que mi hermano me visite más. Mi jefa quiere que llegue temprano. Yo quiero aprender a nadar.";
const ROOMIE = "Oye, mañana llegan mis papás. Necesito que limpies el baño, que saques la basura y que no dejes platos en la cocina. ¡Gracias!";

const L04: Lesson = {
  id: "U42.L04",
  slug: "u42-l04",
  title: "Quiero que vengas",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the infinitive when the subject is the same, and que + subjunctive when it changes.",
  version: "1",
  after: ["U42.L03"],
  activities: [
    {
      id: "U42.L04.a01",
      kind: "explain",
      step: 2,
      title: "¿La misma persona u otra?",
      concepts: ["G59"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Quiero ir. · Quiero que vayas.", en: "I want to go (me, me) · I want you to go (me, you)" },
            { es: "Prefiero cocinar. · Prefiero que cocines tú.", en: "" },
            { es: "Necesito que me ayudes con la mudanza.", en: "I need you to help me" },
            { es: "Mis papás quieren que estudie medicina, pero yo quiero estudiar música.", en: "" },
          ],
        },
        { kind: "text", text: "Si es **la misma persona**: infinitivo. Si es **otra persona**: *que* + subjuntivo. En inglés se dice «I want you to come»; en español, nunca ~~*quiero tú venir*~~: *quiero que vengas*." },
        { kind: "note", text: "**In English:** different subject → *que* + subjunctive (*quiero que vengas*); same subject → infinitive (*quiero venir*), never *quiero que yo vaya*." },
      ],
    },
    pick("U42.L04.a02", "G59", "Tú quieres ir al cine (y vas tú). «Quiero ___ al cine.»", ["ir", "que vaya"], 0, "The same person: the infinitive.", { wrong: { 1: { feedback: "You want, you go: the infinitive, *quiero ir*.", tag: "mismo-sujeto-subjuntivo" } } }),
    pick("U42.L04.a03", CARD.quieroQueVengas, "Quieres que tu amiga vaya contigo. «Quiero ___ conmigo.»", ["que vengas", "venir tú"], 0, "Another person: *que* + subjunctive.", { wrong: { 1: { feedback: "«I want you to come» = *quiero que vengas*.", tag: "quiero-tu-infinitivo" } } }),
    write("U42.L04.a04", CARD.prefieroQue, "*Completa*: «Prefiero que ___ (cocinar, tú).»", ["cocines"], "Another person: *que cocines*.", { activityType: "GU", placeholder: "el verbo", wrong: [indicative("cocinas", "cocines")] }),
    write("U42.L04.a05", "G59", "*Escribe* en español: «I want you to come.»", ["Quiero que vengas", "Quiero que vengas tú"], "*Quiero que vengas.*", {
      long: true,
      placeholder: "en español",
      wrong: [calque("Quiero tú venir", "quiero que vengas"), calque("Quiero que tú venir", "quiero que vengas"), indicative("Quiero que vienes", "vengas")],
    }),
    write("U42.L04.a06", CARD.necesitoQue, "*Escribe* en español: «I need you to help me with the move.»", ["Necesito que me ayudes con la mudanza"], "*Necesito que me ayudes…*", {
      long: true,
      placeholder: "en español",
      wrong: [calque("Necesito tú ayudarme con la mudanza", "necesito que me ayudes")],
    }),
    write("U42.L04.a07", CARD.mamaQuiere, "*Completa*: «Mis papás quieren que yo ___ (estudiar) medicina.»", ["estudie"], "They want, I study: *que estudie*.", { placeholder: "el verbo", wrong: [indicative("estudio", "estudie")] }),
    write("U42.L04.a08", "G59", "*Completa*: «…pero yo quiero ___ (estudiar) música.»", ["estudiar"], "I want, I study: the infinitive.", { placeholder: "el verbo", wrong: [sameSubject("que estudie", "quiero estudiar")] }),
    write("U42.L04.a09", CARD.prefieroQue, "*Completa*: «¿Prefieres que ___ (verse, nosotros) en el centro?»", ["nos veamos"], "*Que nos veamos.*", { placeholder: "el verbo", wrong: [indicative("nos vemos", "nos veamos")] }),
    write("U42.L04.a10", "G59", "*Completa*: «Necesito ___ (dormir, yo) más.»", ["dormir"], "I need, I sleep: the infinitive.", { placeholder: "el verbo", wrong: [sameSubject("que duerma", "necesito dormir")] }),
    own(
      "U42.L04.a11",
      "G59",
      "*Escribe* qué quieres de dos personas, qué quiere alguien de ti, y algo que tú quieres hacer.",
      WANTS,
      `^(?=(.*?(^|[ ¿¡,])(quiero|quiere|quieren|necesito|necesita|prefiero|prefiere|espero) que ){2})(?=.*${at("(quiero|necesito|prefiero) [a-záéíóúñü]+(ar|er|ir)(me|te|se|lo|la)?")})${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(WANTS)}${PARA}$`,
      "What counts: two sentences with *quiero que / quiere que* + subjunctive and one with *quiero* + infinitive.",
      { long: true },
    ),
    turn(
      "U42.L04.a12",
      CARD.necesitoQue,
      "Mañana te visitan tus papás. *Escríbele* a tu roomie tres cosas que necesitas que haga.",
      ROOMIE,
      `^(?=.*${at(TRIGGER)})${words(12)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(ROOMIE)}${PARA}$`,
      "What counts: *necesito que / te pido que* + subjunctive for what your roomie should do.",
      { long: true, scene: CHAT("Chat · Leo (roomie)", "¿Qué onda? ¿Todo listo para la visita de tus papás?") },
    ),
    wrapup(
      "U42.L04.a13",
      ["Same person: *quiero ir*. Another person: *quiero que vayas*.", "Never *quiero tú venir*."],
      ["Next: cards and messages with good wishes."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U42.L05

const FOUR_MESSAGES =
  "¡Feliz cumpleaños, Lucía! Que la pases muy bonito. Les deseo que sean muy felices en su boda. Que te mejores pronto, Toño. ¡Mucho éxito en tu trabajo nuevo! Ojalá que te vaya increíble.";
const MY_WISHES =
  "Este año quiero muchas cosas. Primero, ojalá que mi familia esté bien y que mis abuelos tengan buena salud. Espero que mi hermana encuentre un trabajo que le guste, porque lleva meses buscando. También quiero que mis amigos y yo hagamos un viaje juntos, aunque sea a un pueblo cerca. Para mí, ojalá que pueda hablar español con más confianza y que por fin aprenda a cocinar mole. Y algo para el mundo: ojalá que haya menos violencia, más tiempo para descansar y más gente que se ayude sin esperar nada a cambio.";
const BOSS = "Licenciada: le deseo que disfrute mucho su jubilación. Gracias por todo lo que me enseñó. ¡Que tenga muchos viajes bonitos!";

const L05: Lesson = {
  id: "U42.L05",
  slug: "u42-l05",
  title: "Buenos deseos",
  profile: "ES",
  minutes: "10–12",
  objective: "Write cards and messages with good wishes for different occasions.",
  version: "1",
  after: ["U42.L04"],
  activities: [
    {
      id: "U42.L05.a01",
      kind: "explain",
      step: 5,
      title: "Para cada ocasión",
      concepts: ["G59", "P19"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¡Feliz cumpleaños! Que la pases muy bonito.", en: "a birthday (*que la pases bonito* [V])" },
            { es: "Les deseo que sean muy felices.", en: "a wedding" },
            { es: "Que te mejores pronto.", en: "illness" },
            { es: "¡Mucho éxito! Ojalá que te vaya increíble.", en: "a new job" },
            { es: "Lo siento mucho. Te mando un abrazo fuerte.", en: "condolences: keep it simple" },
          ],
        },
        { kind: "text", text: "*Querida Hana: ¡feliz cumpleaños! Espero que este año esté lleno de cosas bonitas y que pronto vengas a visitarnos a Toluca. Un abrazo.*" },
        { kind: "note", text: "**In English:** *desear que, esperar que, ojalá que* + subjunctive. For condolences, simple words are best; no subjunctive needed." },
      ],
    },
    strictAccents(write("U42.L05.a02", CARD.desear, "*Completa la tarjeta*: «Espero que este año ___ (estar) lleno de cosas bonitas.»", ["esté"], "*Esté*, with an accent mark.", { activityType: "GU", placeholder: "el verbo", wrong: [indicative("está", "esté")] }), accent, "subjuntivo-tilde"),
    own(
      "U42.L05.a03",
      "P19",
      "*Escribe* cuatro mensajes cortos: un cumpleaños, una boda, alguien enfermo y un trabajo nuevo.",
      FOUR_MESSAGES,
      `^${wishes(4)}${NO_IND_AFTER}${notCopy(FOUR_MESSAGES)}${PARA}$`,
      "What counts: four wishes with the subjunctive (*que la pases…, les deseo que…, que te mejores…, ojalá que…*).",
      { long: true },
    ),
    journal(
      "U42.L05.a04",
      CARD.desear,
      "*Escribe* «Mis deseos para este año» (100–140 palabras): cuatro deseos con subjuntivo y uno con otra persona (*quiero que…*).",
      MY_WISHES,
      `^${words(90)}${wishes(4)}(?=.*${at("(quiero|necesito|prefiero|deseo|espero) que")})${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(MY_WISHES)}${PARA}$`,
      "What counts: at least 90 words, four wishes with the subjunctive and one with *quiero / espero / deseo que* + another person. (Rubric pending.)",
    ),
    turn(
      "U42.L05.a05",
      CARD.jubilacion,
      "Tu jefa se jubila. *Escríbele* un mensaje con *usted* y un buen deseo.",
      BOSS,
      `^${wishes(1)}(?!.*(^|[ ¿¡,])(t[uú]|te|ti|tus?|tengas|disfrutes|pases|vayas)(?=[ ,.;:!?]|$))${NO_IND_AFTER}${notCopy(BOSS)}${PARA}$`,
      "What counts: a wish with the subjunctive and *usted* (*le deseo que disfrute…, que tenga…*), no *tú*.",
      { long: true, scene: CHAT("Tarjeta de la oficina · Para la Lic. Gabriela Ríos", "¡Feliz jubilación! Escriba aquí su mensaje.") },
    ),
    wrapup(
      "U42.L05.a06",
      ["Wishes for each occasion, with *que, ojalá que, espero que, les deseo que*.", "With *usted*: *le deseo que disfrute…, que tenga…*"],
      ["Your text is saved in your Journal. Next: the Unit 42 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U42.L06 — check

const WEDDING = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Grupo «Boda de Pau y Memo»", es }] });
const GRANDMA =
  "Queridos nietos: ojalá que sean muy felices y que nunca dejen de visitar a su abuela. Espero que estudien lo que les guste y que tengan buenos amigos. Quiero que se cuiden mucho y que coman bien. Los quiero mucho.";

const L06: Lesson = {
  id: "U42.L06",
  slug: "u42-l06",
  title: "Comprobación de la Unidad 42",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can form the subjunctive, choose it or the infinitive, and wish people well.",
  version: "1",
  after: ["U42.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U42.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: formas del subjuntivo, infinitivo o subjuntivo, el chat de una boda, la carta de una abuela y un dictado." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U42.L06.a02", "G58", "*Poner*, que *tú*:", ["pongas"], "*Pongo → pongas.*", { placeholder: "la forma", wrong: [fromInfinitive("ponas", "pongas", "pongo"), indicative("pones", "pongas")] }),
    write("U42.L06.a03", "G58", "*Ir*, que *nosotros*:", ["vayamos"], "*Vayamos.*", { placeholder: "la forma", wrong: [indicative("vamos", "vayamos")] }),
    write("U42.L06.a04", "G58", "*Ser*, que *tú*:", ["seas"], "*Seas.*", { placeholder: "la forma", wrong: [indicative("eres", "seas")] }),
    write("U42.L06.a05", "G58", "*Saber*, que *ellos*:", ["sepan"], "*Sepan.*", { placeholder: "la forma", wrong: [indicative("saben", "sepan")] }),
    write("U42.L06.a06", "G58", "*Empezar*, que *yo*:", ["empiece"], "*Empiezo → empiece*: *z → c* before *e*.", { placeholder: "la forma", wrong: [spelling("empieze", "empiece")] }),
    write("U42.L06.a07", "G58", "*Pedir*, que *tú*:", ["pidas"], "*Pido → pidas.*", { placeholder: "la forma", wrong: [fromInfinitive("pedas", "pidas", "pido")] }),
    write("U42.L06.a08", "G59", "*Completa*: «Quiero ___ (descansar, yo) este fin.»", ["descansar"], "Same person: the infinitive.", { placeholder: "el verbo", wrong: [sameSubject("que descanse", "quiero descansar")] }),
    write("U42.L06.a09", "G59", "*Completa*: «Mi mamá quiere que ___ (llamar, yo) más seguido.»", ["la llame", "llame"], "Another person: *que (la) llame*.", { placeholder: "el verbo", wrong: [indicative("llamo", "llame")] }),
    write("U42.L06.a10", "G59", "*Escribe* en español: «I want you to know the truth.»", ["Quiero que sepas la verdad"], "*Quiero que sepas la verdad.*", { long: true, placeholder: "en español", wrong: [calque("Quiero tú saber la verdad", "quiero que sepas")] }),
    turn(
      "U42.L06.a11",
      CARD.boda,
      "*Contesta* a los novios con un buen deseo.",
      "¡Felicidades! Les deseo que sean muy felices y que tengan una boda preciosa.",
      `^${wishes(1)}${NO_IND_AFTER}${PARA}$`,
      "What counts: a wish with the subjunctive (*les deseo que…, que sean…*).",
      { long: true, scene: WEDDING("Pau: ¡Gracias a todos por venir mañana! Estamos muy emocionados.") },
    ),
    turn(
      "U42.L06.a12",
      CARD.queTeMejores,
      "*Contesta* a Memo, que está enfermo, con un deseo.",
      "¡No manches, Memo! Que te mejores pronto. Ojalá que estés bien para mañana.",
      `^${wishes(1)}${NO_IND_AFTER}${PARA}$`,
      "What counts: a wish with the subjunctive.",
      { long: true, scene: WEDDING("Memo: Me dio gripa justo hoy. ¡Qué mala suerte!") },
    ),
    own(
      "U42.L06.a13",
      CARD.desear,
      "*Escribe* la carta de una abuela para sus nietos (50–80 palabras): tres deseos.",
      GRANDMA,
      `^${words(30)}${wishes(3)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(GRANDMA)}${PARA}$`,
      "What counts: three wishes with the subjunctive (*ojalá que…, espero que…, quiero que…*).",
      { long: true },
    ),
    strictAccents(dictation("U42.L06.a14", CARD.ojalaNoLlueva, "I hope it doesn't rain on Saturday.", ["Ojalá que no llueva el sábado.", "Ojalá no llueva el sábado."], "*Ojalá que no llueva el sábado.*"), "*Ojalá* and *sábado* carry an accent mark.", "subjuntivo-tilde"),
    wrapup(
      "U42.L06.a15",
      ["Unit 42 check done: the subjunctive's forms, infinitive or *que*, and good wishes.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 43, *Te recomiendo que…*: advice and requests with the subjunctive."],
    ),
  ],
};

export const UNIT_42: Unit = {
  id: "U42",
  slug: "u42",
  number: 42,
  level: "b1",
  course: "B1.3",
  title: "Ojalá",
  english: "I hope so",
  purpose:
    "The present subjunctive, from forms you already know (¡Pase! ¡Siga derecho!): its regular and irregular forms, wishes with ojalá que, espero que and ¡que te vaya bien!, and quiero ir or quiero que vayas. Then cards and messages for every occasion.",
  note: "The subjunctive is presented as the usted command forms you know, never as «a hard tense». Ojalá que is very common in Mexico. Religious formulas (que Dios te dé…) are for recognising, never asked for. DISHES is an optional English mnemonic. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
