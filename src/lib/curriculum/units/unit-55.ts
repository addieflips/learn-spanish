// Unit 55 — Quería que (Course B2.2, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §3, Unidad 55 (U55.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Sequence of tenses (G77): a verb of influence, emotion or purpose in the
// past (or the conditional) takes the imperfect subjunctive: *quería que
// vinieras, me pidió que la ayudara, me molestó que no me avisaran*. The
// present (*quería que vengas*) is heard for something still pending [V]: it
// is accepted with a note where that reading fits, and the model is always
// the imperfect. Then Hana's text about her family's expectations, treated
// with respect and no cultural stereotypes (she speaks for herself).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, turn, wrapup, write } from "./a1";
import { IMPF, PARA, PRET, at, times } from "./a2";
import { CLITICS } from "./b1";
import { IMP_SUBJ, IND, PRON, RUBRIC_NOTE } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_55_CONTENT_KEY = "sobremesa-lesson-content-u55";

const CARD = {
  medicina: "frases-avanzado-quiero-que-mi-mama-quiere-que-estudie-medicina",
  doctor: "frases-avanzado-quiero-que-el-doctor-me-dijo-que-descanse",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Influence, wishes and value in the past or the conditional. */
const PAST_INF =
  "(quer[ií]a|quer[ií]as|quer[ií]amos|quer[ií]an|quiso|quisieron|quisiera|ped[ií]a|ped[ií]an|pidi[oó]|pidieron|ped[ií]|pedimos|recomend[oó]|recomendaron|recomend[eé]|recomendaba|aconsej[oó]|aconsejaron|aconsejaba|prohibi[oó]|prohibieron|prohib[ií]a|prohib[ií]an|permiti[oó]|permitieron|permit[ií]a|dejaba|dejaban|dej[oó]|dejaron|exig[ií]a|exigi[oó]|exig[ií]an|esperaba|esperaban|necesitaba|necesitaban|prefer[ií]a|prefer[ií]an|ser[ií]a mejor|ser[ií]a bueno|era importante|era necesario|gustar[ií]a)";
/** Emotion in the past. */
const PAST_EMO =
  "(alegr[oó]|alegraba|molest[oó]|molestaba|sorprendi[oó]|sorprend[ií]a|preocup[oó]|preocupaba|doli[oó]|encant[oó]|encantaba|gust[oó]|gustaba|enoj[oó]|enojaba|dio (mucho )?(gusto|pena|miedo|coraje|risa)|daba (mucho )?(gusto|pena|miedo|coraje|risa))";
const TRIG = `(${PAST_INF}|${PAST_EMO})`;
/** A past trigger (or *dijo que* asking) + imperfect subjunctive. */
const PAST_SUBJ = `(${TRIG}|dijo|dijeron|dec[ií]a|dec[ií]an) que ${PRON}${CLITICS}${IMP_SUBJ}`;
/** No indicative and no present subjunctive after a past trigger (*me pidió que llegaba, quería que sea*). */
const NO_PAST_WRONG = `(?!.*${at(`${TRIG} que ${PRON}${CLITICS}(${IND}|era|eran|[a-záéíóúñü]+(aba|abas|ábamos|aban)|tenga|tengas|tengan|sea|seas|sean|venga|vengas|vengan|pueda|puedas|haga|hagas|vaya|vayas|est[eé]|est[eé]s|llegue|llegues|lleguen|ayude|ayudes|estudie|estudies|trabaje|trabajes)`)})`;

const present = (answer: string, form: string) => ({
  answer,
  feedback: `The main verb is in the past, so the subjunctive goes to the past too: *${form}*.`,
  tag: "correlacion-presente",
});
const pendingOk = (answer: string, form: string) => ({
  answer,
  feedback: `Heard in Mexico when it's still pending. The model, in the past: *${form}*.`,
  tag: "correlacion-presente",
});
const pastInd = (answer: string, form: string) => ({
  answer,
  feedback: `Asking or influencing takes the subjunctive, here in the past: *${form}*.`,
  tag: "influencia-pasado-indicativo",
});

// ---------------------------------------------------------------------------
// U55.L01

const CHILD = "Mi mamá quería que tocara el piano. Mi abuelo esperaba que fuera ingeniero como él. Mis maestros querían que hablara menos en clase.";
const SURPRISE = "Me sorprendió que mis amigos organizaran una fiesta para mí. Me alegró mucho que vinieran mis primos de Toluca.";

const L01: Lesson = {
  id: "U55.L01",
  slug: "u55-l01",
  title: "Quería que fuera",
  profile: "GR",
  minutes: "9–11",
  objective: "Move wishes, feelings and purposes into the past: quería que vinieras.",
  version: "1",
  after: ["U54.L05"],
  activities: [
    {
      id: "U55.L01.a01",
      kind: "explain",
      step: 2,
      title: "Ahora y antes",
      concepts: ["G77"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Quiero que vengas. → Quería que vinieras.", en: "influence" },
            { es: "Me alegra que estés aquí. → Me alegró que estuvieras aquí.", en: "emotion" },
            { es: "Te lo explico para que entiendas. → Te lo expliqué para que entendieras.", en: "purpose" },
            { es: "Me gustaría que me llamaras.", en: "the conditional works the same way" },
          ],
        },
        { kind: "text", text: "Si el verbo principal está en **pasado** (pretérito o imperfecto) o en **condicional**, el subjuntivo pasa a **imperfecto de subjuntivo**. En México se oye *quería que vengas* cuando todavía está pendiente; aquí practicamos *vinieras*." },
        { kind: "note", text: "**In English:** *I wanted you to come* = *quería que vinieras*." },
      ],
    },
    write("U55.L01.a02", "G77", "*Pasa al pasado*: «Quiero que vengas.» → «Quería que…»", ["Quería que vinieras"], "*Quería que vinieras*.", { activityType: "GU", long: true, accepted: [pendingOk("Quería que vengas", "quería que vinieras")] }),
    write("U55.L01.a03", "G77", "*Pasa al pasado*: «Me alegra que estés aquí.» → «Me alegró que…»", ["Me alegró que estuvieras aquí"], "*Me alegró que estuvieras*.", { activityType: "GU", long: true, wrong: [present("Me alegró que estés aquí", "estuvieras")] }),
    write("U55.L01.a04", "G77", "*Pasa al pasado*: «Te lo explico para que entiendas.» → «Te lo expliqué…»", ["Te lo expliqué para que entendieras"], "*Para que entendieras*.", { activityType: "GU", long: true, wrong: [present("Te lo expliqué para que entiendas", "entendieras")] }),
    write("U55.L01.a05", "G77", "*Completa*: «Mis papás querían que ___ (ser, yo) doctora.»", ["fuera"], "*Querían que fuera*.", { placeholder: "el verbo", wrong: [present("sea", "fuera"), pastInd("era", "fuera")] }),
    write("U55.L01.a06", "G77", "*Completa*: «Quiero que me ___ (llamar, tú) mañana.»", ["llames"], "Present: *quiero que me llames*.", { placeholder: "el verbo" }),
    write("U55.L01.a07", "G77", "*Completa*: «Nos sorprendió que no ___ (haber) nadie.»", ["hubiera"], "*Nos sorprendió que no hubiera*.", { placeholder: "el verbo", wrong: [present("haya", "hubiera"), { answer: "había", feedback: "Emotion takes the subjunctive, in the past: *hubiera*.", tag: "emocion-indicativo" }] }),
    write("U55.L01.a08", "G77", "*Completa*: «Salimos temprano para que los niños ___ (dormir) en el coche.»", ["durmieran"], "*Para que durmieran*.", { placeholder: "el verbo", wrong: [present("duerman", "durmieran"), { answer: "dormieran", feedback: "From the preterite *durmieron*: *durmieran*.", tag: "imp-subj-raiz" }] }),
    write("U55.L01.a09", "G77", "*Completa*: «Me gustaría que me ___ (llamar, tú) más seguido.»", ["llamaras"], "Conditional → imperfect subjunctive: *llamaras*.", { placeholder: "el verbo", accepted: [pendingOk("llames", "llamaras")] }),
    write("U55.L01.a10", "G77", "*Completa*: «Me molesta que siempre ___ (llegar, tú) tarde.»", ["llegues"], "Present: *me molesta que llegues*.", { placeholder: "el verbo" }),
    write("U55.L01.a11", "G77", "*Completa*: «Me molestó que no me ___ (avisar, ellos).»", ["avisaran"], "*Me molestó que no me avisaran*.", { placeholder: "el verbo", wrong: [present("avisen", "avisaran"), { answer: "avisaban", feedback: "Emotion takes the subjunctive, in the past: *avisaran*.", tag: "emocion-indicativo" }] }),
    own(
      "U55.L01.a12",
      "G77",
      "*Escribe* tres cosas que alguien esperaba de ti de niño o de niña (*Mi mamá quería que…, Mi abuelo esperaba que…*).",
      CHILD,
      `^${times(3, PAST_SUBJ)}${NO_PAST_WRONG}${notCopy(CHILD)}${PARA}$`,
      "What counts: three past wishes or expectations, each with the imperfect subjunctive (*quería que tocara…*).",
      { long: true },
    ),
    turn(
      "U55.L01.a13",
      "G77",
      "Tu amiga pregunta por tu cumpleaños. *Cuéntale* una sorpresa con *me sorprendió que* y *me alegró que*.",
      SURPRISE,
      `^(?=.*${at(`sorprendi[oó] (mucho )?que ${PRON}${CLITICS}${IMP_SUBJ}`)})(?=.*${at(`alegr[oó] (mucho )?que ${PRON}${CLITICS}${IMP_SUBJ}`)})${NO_PAST_WRONG}${notCopy(SURPRISE)}${PARA}$`,
      "What counts: *me sorprendió que* and *me alegró que*, each with the imperfect subjunctive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Mariana", es: "¿Y qué tal tu cumple? ¡Cuéntame todo! 🎂" }] } },
    ),
    wrapup(
      "U55.L01.a14",
      ["Main verb in the past or the conditional → imperfect subjunctive: *quería que vinieras*.", "Present main verb → present subjunctive: *quiero que vengas*."],
      ["Next: *me pidió que…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U55.L02

const RULES = "Mi abuela no nos dejaba que comiéramos en la sala. Mi papá nos pedía que apagáramos la tele a las nueve. Mi mamá no permitía que saliéramos sin avisar.";
const MEETING = "Oye, en la junta la jefa nos pidió que mandáramos el reporte el viernes. También quería que revisáramos los precios antes de la reunión con el cliente.";

const L02: Lesson = {
  id: "U55.L02",
  slug: "u55-l02",
  title: "Me pidió que",
  profile: "GR",
  minutes: "8–10",
  objective: "Report past requests, advice and orders: me pidió que llegara temprano.",
  version: "1",
  after: ["U55.L01"],
  activities: [
    {
      id: "U55.L02.a01",
      kind: "explain",
      step: 2,
      title: "Lo que me pidieron",
      concepts: ["G77"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El jefe nos pidió que llegáramos temprano.", en: "" },
            { es: "La doctora me recomendó que descansara.", en: "" },
            { es: "Mi abuela no nos dejaba que comiéramos en la sala.", en: "*dejar que* = to let" },
            { es: "Le prohibieron que manejara.", en: "*prohibir, permitir, exigir*" },
            { es: "Me dijo que la esperara. ≠ Me dijo que estaba cansada.", en: "asking → subjunctive; informing → indicative" },
          ],
        },
        { kind: "text", text: "*Pedir, decir* (= pedir), *recomendar, aconsejar, prohibir, permitir, exigir, dejar* en pasado + **imperfecto de subjuntivo**. Si *dijo que* **informa**, va en indicativo (Unidad 59)." },
        { kind: "note", text: "**In English:** *she asked me to wait* = *me pidió que esperara*." },
      ],
    },
    pick("U55.L02.a02", "G77", "«Me dijo que la esperara.» ¿Informa o pide?", ["pide", "informa"], 0, "Subjunctive: it's a request."),
    pick("U55.L02.a03", CARD.doctor, "«Me dijo que estaba cansada.» ¿Informa o pide?", ["informa", "pide"], 0, "Indicative: it's information."),
    write("U55.L02.a04", "G77", "Tu jefa dijo: «Llega temprano.» *Cuéntalo*: «Mi jefa me pidió que ___ temprano.»", ["llegara"], "*Me pidió que llegara*.", { placeholder: "el verbo", wrong: [pastInd("llegaba", "llegara"), present("llegue", "llegara")] }),
    write("U55.L02.a05", "G77", "La doctora dijo: «Descanse.» *Cuéntalo*: «La doctora me recomendó que ___.»", ["descansara"], "*Me recomendó que descansara*.", { placeholder: "el verbo", wrong: [pastInd("descansaba", "descansara"), present("descanse", "descansara")] }),
    write("U55.L02.a06", "G77", "Le dijeron: «No manejes.» *Cuéntalo*: «Le prohibieron que ___.»", ["manejara"], "*Le prohibieron que manejara*.", { placeholder: "el verbo", wrong: [pastInd("manejaba", "manejara"), present("maneje", "manejara")] }),
    write("U55.L02.a07", "G77", "El licenciado dijo: «Tráiganme los papeles.» *Cuéntalo*: «Nos pidió que le ___ los papeles.»", ["trajéramos"], "*Trajéramos*, from *trajeron*.", { placeholder: "el verbo", wrong: [pastInd("traíamos", "trajéramos"), present("traigamos", "trajéramos")] }),
    write("U55.L02.a08", "G77", "Tu prima dijo: «Espérame.» *Cuéntalo*: «Me dijo que la ___.»", ["esperara"], "A request: *me dijo que la esperara*.", { placeholder: "el verbo", wrong: [{ answer: "esperaba", feedback: "She was asking, not informing: *me dijo que la esperara*.", tag: "decir-informa-pide" }] }),
    own(
      "U55.L02.a09",
      "G77",
      "*Cuenta* tres normas de tu infancia (*no nos dejaba que…, nos pedía que…, no permitía que…*).",
      RULES,
      `^${times(3, PAST_SUBJ)}${NO_PAST_WRONG}${notCopy(RULES)}${PARA}$`,
      "What counts: three rules with a past verb of influence and the imperfect subjunctive.",
      { long: true },
    ),
    turn(
      "U55.L02.a10",
      "G77",
      "Tu compañero no fue a la junta. *Escríbele* qué pidió la jefa (al menos dos cosas).",
      MEETING,
      `^${times(2, PAST_SUBJ)}${NO_PAST_WRONG}${notCopy(MEETING)}${PARA}$`,
      "What counts: two requests told in the past (*nos pidió que…, quería que…*) with the imperfect subjunctive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Iván", es: "No pude llegar a la junta 😬 ¿Qué dijo la jefa?" }] } },
    ),
    wrapup(
      "U55.L02.a11",
      ["*Me pidió que llegara, me recomendó que descansara, no nos dejaba que…*", "*Dijo que* + subjunctive asks; + indicative informs."],
      ["Next: what your family expected of you."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U55.L03

const HANA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Hana · «Lo que esperaban de mí»", es: "Cuando era niña, mis papás querían que estudiara medicina, como mi tía. Mi papá siempre me pedía que sacara buenas calificaciones, y mi abuela esperaba que me quedara a vivir cerca de ella en Osaka." },
    { who: "(sigue)", es: "A veces me molestaba que todos decidieran por mí. Me gustaban los idiomas, no los hospitales. A los veinte años tomé una decisión: estudié español y me vine a Puebla. Al principio mis papás estaban preocupados y no querían que viviera tan lejos." },
    { who: "(sigue)", es: "Hoy hablamos cada domingo. Mi mamá dice que está orgullosa de mí, y mi abuela ya me pidió que le enseñara a hacer mole. Cada familia tiene sus expectativas; las mías me ayudaron a saber qué quería yo." },
  ],
};
const MY_STORY =
  "Cuando era adolescente, mis papás querían que estudiara contabilidad, porque mi papá era contador y tenía una oficina pequeña. Mi mamá me pedía que lo ayudara los sábados y que aprendiera a llevar las cuentas. Yo no estaba muy contento: me molestaba que nadie me preguntara qué me gustaba a mí. Me encantaba cocinar y pasaba horas en la cocina con mi abuela. A los dieciocho años hablé con ellos y les expliqué que quería ser cocinero. Al principio mi papá se enojó y me pidió que lo pensara bien. Mi mamá esperaba que cambiara de opinión. Pero entré a una escuela de gastronomía y trabajé en una fonda para pagar mis estudios. Hoy tengo mi propio restaurante y mi papá me lleva las cuentas. Ahora él está orgulloso de mí y yo también de él.";
const HANA_ASK = "Querían que estudiara derecho, como mi tío. Pero yo estudié diseño y al final me apoyaron.";
const HANA_REACT = "Sí, un poco. Me molestaba que no me escucharan. Pero con el tiempo hablamos y entendieron.";

const L03: Lesson = {
  id: "U55.L03",
  slug: "u55-l03",
  title: "Mis papás querían que…",
  profile: "ES",
  minutes: "12–14",
  objective: "Tell what your family or people around you expected of you, and what you did with it.",
  version: "1",
  after: ["U55.L02"],
  activities: [
    {
      id: "U55.L03.a01",
      kind: "explain",
      step: 4,
      title: "Lo que esperaban de mí",
      concepts: ["G77"],
      blocks: [
        { kind: "text", text: "Esqueleto: qué esperaban otros (*querían que, me pedían que*), cómo te sentías (*me molestaba que, me preocupaba que*), qué decidiste (pretérito) y cómo es ahora. Lee el texto de Hana: habla de su familia, no de «los japoneses»." },
        { kind: "examples", items: [{ es: "las expectativas · la presión", en: "expectations · pressure" }, { es: "decepcionar · estar orgulloso/a de", en: "to disappoint · to be proud of" }, { es: "tomar una decisión", en: "to make a decision" }] },
        { kind: "note", text: `**In English:** your text is saved in your Journal. ${RUBRIC_NOTE}` },
      ],
    },
    write("U55.L03.a02", "G77", "*Lee el texto de Hana* y copia un verbo en imperfecto de subjuntivo.", ["estudiara", "sacara", "quedara", "decidieran", "viviera", "enseñara"], "*Estudiara, sacara, se quedara, decidieran, viviera, enseñara*: all after a past verb.", { placeholder: "un verbo", scene: HANA }),
    journal(
      "U55.L03.a03",
      "G77",
      "*Escribe* tu texto (150–220 palabras): qué esperaban de ti, cómo te sentías, qué decidiste y cómo es ahora. Al menos cuatro subjuntivos en pasado, dos pretéritos y dos imperfectos.",
      MY_STORY,
      `^(?=(\\S+\\s+){149})(?!(\\S+\\s+){240})${times(4, PAST_SUBJ)}${times(2, PRET)}${times(2, IMPF)}${NO_PAST_WRONG}${notCopy(MY_STORY)}${PARA}$`,
      "What counts: 150–220 words, four imperfect subjunctives after a past verb of influence or emotion, two preterites and two imperfects.",
      { placeholder: "Cuando era niño/niña…" },
    ),
    turn(
      "U55.L03.a04",
      "G77",
      "Hana (*tú*) te pregunta. *Contesta*.",
      HANA_ASK,
      `^(?=.*${at(PAST_SUBJ)})${NO_PAST_WRONG}${notCopy(HANA_ASK)}${PARA}$`,
      "What counts: what they wanted, with the imperfect subjunctive (*querían que estudiara…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Hana", es: "Oye, y a ti, ¿qué querían tus papás que estudiaras?" }] } },
    ),
    turn(
      "U55.L03.a05",
      "G77",
      "Hana reacciona. *Contesta* cómo te sentías.",
      HANA_REACT,
      `^(?=.*${at(PAST_SUBJ)})${NO_PAST_WRONG}${notCopy(HANA_REACT)}${PARA}$`,
      "What counts: a past feeling with the imperfect subjunctive (*me molestaba que…, me preocupaba que…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Hana", es: "¡Igual que yo! ¿Y no te molestaba que decidieran por ti?" }] } },
    ),
    wrapup(
      "U55.L03.a06",
      ["Your text is in your Journal: expectations, feelings and your decision.", "Try telling it out loud in a minute: speaking is practice for now."],
      ["Next: the Unit 55 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U55.L04 — check

const FIRST_DAY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Primer día en el trabajo · la licenciada Ortega", es: "«Llegue a las nueve. Firme el contrato hoy. No use el celular en las juntas. Pregúntele a Rocío si tiene dudas.»" },
  ],
};
const GRANDMA = "Mi abuela quería que yo aprendiera a coser, y siempre me pedía que la acompañara al mercado. Le preocupaba que comiera mal. Hoy le agradezco que me enseñara tantas cosas.";

const L04: Lesson = {
  id: "U55.L04",
  slug: "u55-l04",
  title: "Comprobación de la Unidad 55",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can use the subjunctive in the past after influence, emotion and purpose.",
  version: "1",
  after: ["U55.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U55.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Frases mezcladas (presente y pasado), lo que te pidieron el primer día en un trabajo nuevo y un párrafo sobre alguien que esperaba algo de ti." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U55.L04.a02", "G77", "*Completa*: «Mi abuela quería que ___ (aprender, yo) a coser.»", ["aprendiera"], "*Quería que aprendiera*.", { placeholder: "el verbo", wrong: [present("aprenda", "aprendiera"), pastInd("aprendía", "aprendiera")] }),
    write("U55.L04.a03", "G77", "*Completa*: «Espero que ___ (estar, tú) bien.»", ["estés"], "Present: *espero que estés*.", { placeholder: "el verbo" }),
    write("U55.L04.a04", "G77", "*Completa*: «Me sorprendió que ___ (venir, ellos) tan temprano.»", ["vinieran"], "*Vinieran*, from *vinieron*.", { placeholder: "el verbo", wrong: [present("vengan", "vinieran"), { answer: "venieran", feedback: "From the preterite *vinieron*: *vinieran*.", tag: "imp-subj-raiz" }] }),
    write("U55.L04.a05", "G77", "*Completa*: «Le di mi número para que me ___ (llamar).»", ["llamara"], "*Para que me llamara*.", { placeholder: "el verbo", wrong: [present("llame", "llamara")] }),
    write("U55.L04.a06", "G77", "*Completa*: «Necesito que me ___ (ayudar, tú) con la mudanza.»", ["ayudes"], "Present: *necesito que me ayudes*.", { placeholder: "el verbo" }),
    write("U55.L04.a07", "G77", "*Completa*: «Nos pidieron que no ___ (hacer) ruido.»", ["hiciéramos"], "*Hiciéramos*, from *hicieron*.", { placeholder: "el verbo", wrong: [pastInd("hacíamos", "hiciéramos"), present("hagamos", "hiciéramos"), { answer: "hacieramos", feedback: "From the preterite *hicieron*: *hiciéramos*.", tag: "imp-subj-raiz" }] }),
    write("U55.L04.a08", "G77", "*Completa*: «Salió sin que nadie la ___ (ver).»", ["viera"], "*Sin que* in the past: *viera*.", { placeholder: "el verbo", wrong: [present("vea", "viera"), pastInd("veía", "viera")] }),
    write("U55.L04.a09", "G77", "*Lee lo que dijo la licenciada Ortega* y cuéntalo: «Me pidió que ___ a las nueve.»", ["llegara"], "*Me pidió que llegara*.", { placeholder: "el verbo", scene: FIRST_DAY, wrong: [pastInd("llegaba", "llegara"), present("llegue", "llegara")] }),
    write("U55.L04.a10", "G77", "*Cuéntalo*: «También me pidió que ___ el contrato ese mismo día.»", ["firmara"], "*Que firmara*.", { placeholder: "el verbo", scene: FIRST_DAY, wrong: [pastInd("firmaba", "firmara"), present("firme", "firmara")] }),
    write("U55.L04.a11", "G77", "*Cuéntalo*: «No quería que ___ el celular en las juntas.»", ["usara"], "*No quería que usara*.", { placeholder: "el verbo", scene: FIRST_DAY, wrong: [pastInd("usaba", "usara"), present("use", "usara")] }),
    own(
      "U55.L04.a12",
      "G77",
      "*Escribe* un párrafo sobre alguien que esperaba algo de ti (un maestro, una abuela, un jefe): al menos tres subjuntivos en pasado.",
      GRANDMA,
      `^${times(3, PAST_SUBJ)}${NO_PAST_WRONG}${notCopy(GRANDMA)}${PARA}$`,
      "What counts: three past verbs of influence or emotion with the imperfect subjunctive.",
      { long: true },
    ),
    wrapup(
      "U55.L04.a13",
      ["Unit 55 check done: present and past, requests from a first day, and a paragraph of expectations.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 56, *Ya había salido*: the past perfect."],
    ),
  ],
};

export const UNIT_55: Unit = {
  id: "U55",
  slug: "u55",
  number: 55,
  level: "b2",
  course: "B2.2",
  title: "Quería que",
  english: "I wanted you to…",
  purpose:
    "Tell what others wanted, asked for or felt in the past: quería que vinieras, me pidió que la ayudara, me molestó que no me avisaran. Then Hana's story about her family's expectations, and yours.",
  note: "In Mexico you'll hear quería que vengas for something still pending; it's accepted with a note, and the lessons model vinieras. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
