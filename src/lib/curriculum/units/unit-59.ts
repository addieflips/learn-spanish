// Unit 59 — Me dijo que (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 59 (U59.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Reported speech in the past (G81): tenses, persons and references change
// (*«Vendré mañana» → dijo que vendría al día siguiente*); if what was said
// is still true the tense can stay (*dijo que el museo abre a las diez*),
// accepted with a note. Questions (*si, dónde…* with the accent mark) and
// requests (*que* + imperfect subjunctive); *me preguntó que si…* is accepted
// with a note [V]. Frequent idioms, labelled when they are Mexican or
// colloquial, never asked for in formal writing. *Irse de boca* in Mexico
// usually means falling flat on your face, so the lesson teaches *se me fue
// la lengua* for letting something slip. Gossip with humour, never about
// real people.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, turn, words, wrapup, write } from "./a1";
import { IMPF, PARA, PRET, at, times } from "./a2";
import { COND, PAST_SUBJ, PLUSC } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_59_CONTENT_KEY = "sobremesa-lesson-content-u59";

const CARD = {
  vendria: "frases-avanzado-decir-lo-que-otro-dijo-dijo-que-vendria-manana",
  pregunto: "frases-avanzado-decir-lo-que-otro-dijo-me-pregunto-si-queria-ir",
  pilas: "avanzado-modismos-ponerse-las-pilas",
  pata: "avanzado-modismos-meter-la-pata",
  pelos: "avanzado-modismos-no-tener-pelos-en-la-lengua",
  culpa: "avanzado-modismos-echarle-la-culpa",
  quicio: "avanzado-modismos-sacar-de-quicio",
  lengua: "avanzado-modismos-irsele-la-lengua",
  boca: "avanzado-modismos-quedarse-con-la-boca-abierta",
  brazo: "avanzado-modismos-dar-su-brazo-a-torcer",
  espada: "avanzado-modismos-estar-entre-la-espada-y-la-pared",
  avion: "avanzado-modismos-dar-el-avion",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Verbs that report what someone said (in the past). */
const SAY =
  "((me|te|le|nos|les|se) )?(dijo|dijeron|cont[oó]|contaron|coment[oó]|comentaron|explic[oó]|explicaron|asegur[oó]|aseguraron|avis[oó]|avisaron|admiti[oó]|admitieron|quej[oó] de|quejaron de|respondi[oó]|respondieron|contest[oó]|contestaron|platic[oó]|platicaron)";
/** A past form after a reporting verb: imperfect, past perfect, conditional, *iba a*, preterite. */
const PAST_FORM = `(${IMPF}|${PLUSC}|${COND}|iba a|iban a|${PRET})`;
/** Up to five words between *que* and the verb (a subject like *el hijo del señor Fermín*). */
const GAP = "([a-záéíóúñü'-]+ ){0,5}?";
/** A reported statement with a past tense after *que*: *dijo que estaba, contó que se habían mudado, aseguró que vendría*. */
const REPORTED = `${SAY}( a [a-záéíóúñü]+( [a-záéíóúñü]+)?)? que ${GAP}${PAST_FORM}`;
/** For counting: a reported statement, or another one chained with *y que* (*me dijo que no podía y que tenía…*). */
const REPORTED_N = `(${REPORTED}|y que ${GAP}${PAST_FORM})`;
/** A reporting verb other than *dijo*. */
const NOT_DIJO = "(cont[oó]|contaron|coment[oó]|comentaron|explic[oó]|explicaron|asegur[oó]|aseguraron|avis[oó]|avisaron|admiti[oó]|admitieron|quej[oó]|quejaron|pregunt[oó]|preguntaron|pidi[oó]|pidieron|respondi[oó]|respondieron|contest[oó]|contestaron)";
/** An indirect question: *preguntó si…, preguntó dónde…* (*que si* accepted). */
const ASKED = "((me|te|le|nos|les|se) )?(pregunt[oó]|preguntaron|quer[ií]a saber|quiso saber|quer[ií]an saber)";
const IND_Q = `${ASKED}( a [a-záéíóúñü]+( [a-záéíóúñü]+)?)?( que)? (si|d[oó]nde|cu[aá]ndo|qu[eé]|c[oó]mo|cu[aá]nto|cu[aá]nta|cu[aá]ntos|cu[aá]ntas|qui[eé]n|por qu[eé]|cu[aá]l|a qu[eé] hora)`;
/** For counting: an indirect question, or another one chained with *y* (*le preguntó dónde… y si…*). */
const IND_Q_N = `(${IND_Q}|y (si|d[oó]nde|cu[aá]ndo|c[oó]mo|cu[aá]nto|cu[aá]nta|cu[aá]ntos|cu[aá]ntas|qui[eé]n|por qu[eé]|cu[aá]l|a qu[eé] hora))`;
/** No question word without its accent mark after *preguntó* (*me preguntó donde vivía*). */
const NO_TILDE_SLIP = `(?!.*${at(`${ASKED}( a [a-záéíóúñü]+( [a-záéíóúñü]+)?)?( que)? (donde|cuando|como|cuanto|cuanta|cuantos|cuantas|quien|cual|a que hora|por que)`)})`;
/** Frequent idioms from L03, in any person or tense. */
const IDIOM =
  "(las pilas|(meti[oó]|met[ií]|metiste|metieron|metimos|meter|mete|metes|meto|metas) la pata|pelos en la lengua|ech[a-záéíóú]* la culpa|de quicio|fue la lengua|fueron la lengua|la boca abierta|enter[a-záéíóú]+|brazo a torcer|la espada y la pared|(dio|dieron|da|dan|das|dar|daba|di|doy|dando) el avi[oó]n|occis[oa]|ech[a-záéíóú]* ganas)";

const noChange = (answer: string, form: string) => ({
  answer,
  feedback: `When you tell it later, the tense moves back: *${form}*.`,
  tag: "indirecto-sin-cambio",
});
const stillTrue = (answer: string) => ({
  answer,
  feedback: "Correct if it's still true. Telling it later, the most common is the past.",
  tag: "indirecto-sin-cambio",
});
const person = (answer: string, form: string) => ({
  answer,
  feedback: `The person changes too: *${form}*.`,
  tag: "indirecto-persona",
});
const reference = (answer: string, form: string) => ({
  answer,
  feedback: `It's no longer that day or that place: *${form}*.`,
  tag: "indirecto-referencia",
});
const requestInd = (answer: string, form: string) => ({
  answer,
  feedback: `It was a request: *que* + imperfect subjunctive, *${form}*.`,
  tag: "peticion-indicativo",
});
const queSi = (answer: string) => ({
  answer,
  feedback: "Very frequent in Mexico when speaking. Written, without *que*.",
  tag: "pregunta-indirecta-que",
});
const tildeSlip = (answer: string, form: string) => ({
  answer,
  feedback: `The question word keeps its accent mark: *${form}*.`,
  tag: "pregunta-indirecta-tilde",
});
const literal = (feedback: string) => ({ feedback, tag: "modismo-literal" });

// ---------------------------------------------------------------------------
// U59.L01

const THREE = "Mi hermana me contó que había encontrado trabajo en Querétaro. Mi jefe me aseguró que me iba a dar el viernes libre. Mi vecino me dijo que estaba enfermo.";
const IVAN_CALL: Block = {
  kind: "dialogue",
  lines: [{ who: "Iván, ayer por teléfono", es: "Oye, no voy a poder ir a la comida del domingo. Tengo que llevar a mi hermana al aeropuerto. Ya le avisé a Toño. ¡Guárdenme pastel!" }],
};
const TO_LUCIA = "Lucía, ayer me habló Iván. Me dijo que no iba a poder ir a la comida porque tenía que llevar a su hermana al aeropuerto. Me contó que ya le había avisado a Toño, y me pidió que le guardáramos pastel.";

const L01: Lesson = {
  id: "U59.L01",
  slug: "u59-l01",
  title: "Dijo que vendría",
  profile: "GR",
  minutes: "10–12",
  objective: "Report what someone said, later: tenses, persons and references change.",
  version: "1",
  after: ["U58.L04"],
  activities: [
    {
      id: "U59.L01.a01",
      kind: "explain",
      step: 2,
      title: "Contarlo después",
      concepts: ["G81"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "«Estoy cansada.» → Dijo que estaba cansada.", en: "present → imperfect" },
            { es: "«Llegué tarde.» → Dijo que había llegado (que llegó) tarde.", en: "preterite → past perfect (or preterite: both are used)" },
            { es: "«Vendré.» → Dijo que vendría.", en: "future → conditional" },
            { es: "«Voy a llamar.» → Dijo que iba a llamar.", en: "ir a → iba a" },
            { es: "mañana → al día siguiente · ayer → el día anterior · aquí → allá · este → ese", en: "references" },
          ],
        },
        { kind: "text", text: "En B1 contabas en presente (*dice que está cansado*). Cuando lo cuentas después, cambian **los tiempos, las personas y las referencias**: *«Mi coche está en el taller» → Toño dijo que **su** coche **estaba** en el taller.* Si lo que dijo sigue siendo verdad, el tiempo puede quedarse: *Dijo que el museo abre a las diez.*" },
        { kind: "text", text: "Para no repetir *dijo*: *contar que, comentar que, explicar que, asegurar que, avisar que*." },
        { kind: "note", text: "**In English:** *she said she would come* = *dijo que vendría*. Like English, the tense moves one step back." },
      ],
    },
    pick("U59.L01.a02", CARD.vendria, "La semana pasada Lucía dijo: «Iré el sábado.» Hoy lo cuentas:", ["Dijo que iría el sábado.", "Dijo que fuera el sábado.", "Dice que iré el sábado."], 0, "Future → conditional: *iría*.", {
      wrong: { 2: { feedback: "That's the present and her words unchanged: *dijo que iría*.", tag: "indirecto-sin-cambio" } },
    }),
    write("U59.L01.a03", "G81", "*Transforma* con el verbo: Iván (ayer): «Tengo una junta.» → «Iván me dijo que ___ (tener) una junta.»", ["tenía"], "Present → imperfect: *tenía*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [noChange("tiene", "tenía")],
    }),
    write("U59.L01.a04", "G81", "*Cuéntalo hoy*. Ana (ayer): «Estoy cansada.» → Ana dijo que…", ["estaba cansada"], "*Estaba cansada*.", { placeholder: "el resto", wrong: [noChange("está cansada", "estaba cansada")] }),
    write("U59.L01.a05", "G81", "*Cuéntalo hoy*. Iván (el lunes): «Llegué tarde.» → Iván dijo que…", ["había llegado tarde", "llegó tarde"], "*Había llegado tarde* (or *llegó tarde*: both are used).", { placeholder: "el resto" }),
    write("U59.L01.a06", "G81", "*Cuéntalo hoy*. Lucía (la semana pasada): «Vendré mañana.» → Lucía dijo que…", ["vendría al día siguiente", "vendría el día siguiente"], "*Vendría al día siguiente*: *mañana* is no longer tomorrow.", {
      placeholder: "el resto",
      wrong: [reference("vendría mañana", "vendría al día siguiente"), noChange("vendrá al día siguiente", "vendría al día siguiente")],
    }),
    write("U59.L01.a07", "G81", "*Cuéntalo hoy*. La jefa (el viernes): «Les voy a dar el lunes libre.» → La jefa dijo que nos…", ["iba a dar el lunes libre"], "*Iba a dar*.", {
      placeholder: "el resto",
      accepted: [stillTrue("va a dar el lunes libre")],
    }),
    write("U59.L01.a08", "G81", "*Cuéntalo hoy*. Toño (ayer): «Mi coche está en el taller.» → Toño dijo que…", ["su coche estaba en el taller"], "*Su coche estaba*: the person and the tense change.", {
      placeholder: "el resto",
      wrong: [person("mi coche estaba en el taller", "su coche estaba"), noChange("su coche está en el taller", "estaba")],
    }),
    write("U59.L01.a09", "G81", "*Cuéntalo hoy*. Tus vecinos (hace un mes): «Nos mudamos a Mérida.» → Me contaron que…", ["se habían mudado a Mérida", "se mudaron a Mérida"], "*Se habían mudado* (or *se mudaron*).", {
      placeholder: "el resto",
      wrong: [person("nos habíamos mudado a Mérida", "se habían mudado")],
    }),
    write("U59.L01.a10", "G81", "*Cuéntalo hoy* (todavía es verdad). La guía: «El museo abre a las diez.» → La guía dijo que el museo…", ["abre a las diez", "abría a las diez"], "Still true: *abre* or *abría*, both work.", { placeholder: "el resto" }),
    write("U59.L01.a11", "G81", "*Cuéntalo hoy* (tú estás en la Ciudad de México). Hana, ayer desde Mérida: «Aquí hace mucho calor.» → Hana dijo que…", ["allá hacía mucho calor", "allí hacía mucho calor", "ahí hacía mucho calor"], "*Allá hacía*: the place changes too.", {
      placeholder: "el resto",
      wrong: [reference("aquí hacía mucho calor", "allá hacía mucho calor")],
    }),
    own(
      "U59.L01.a12",
      "G81",
      "*Cuenta* tres cosas que te dijeron esta semana: quién y qué.",
      THREE,
      `^${times(3, REPORTED_N)}${notCopy(THREE)}${PARA}$`,
      "What counts: three reported statements with the tense moved back (*me dijo que estaba, me contó que había…, me aseguró que iba a…*).",
      { long: true },
    ),
    turn(
      "U59.L01.a13",
      "G81",
      "Ayer te llamó Iván. *Escríbele* a Lucía lo que te dijo.",
      TO_LUCIA,
      `^${words(15)}${times(2, REPORTED_N)}${notCopy(TO_LUCIA)}${PARA}$`,
      "What counts: at least 15 words and two reported statements with the tense moved back (*me dijo que no iba a poder…*).",
      { long: true, scene: IVAN_CALL },
    ),
    wrapup(
      "U59.L01.a14",
      ["Telling it later: present → imperfect, preterite → past perfect, future → conditional, *va a* → *iba a*.", "Persons and references change too: *mañana → al día siguiente, aquí → allá*."],
      ["Next: questions and requests (*me preguntó si…, me pidió que…*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U59.L02

const DOCTOR = "Ayer fui al doctor. Me preguntó cuándo habían empezado los dolores y si dormía bien. Me explicó que tenía una contractura y me pidió que hiciera estiramientos todos los días.";
const BETO_SCENE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Beto te cuenta su entrevista (lo que le dijeron)", es: "Entrevistadora: ¿Dónde estudió? · ¿Habla inglés? · ¿Cuándo puede empezar? · Mándeme sus referencias mañana." },
  ],
};
const BETO = "Le fue bien a Beto. La entrevistadora le preguntó dónde había estudiado, si hablaba inglés y cuándo podía empezar. Al final le pidió que le mandara sus referencias al día siguiente.";

const L02: Lesson = {
  id: "U59.L02",
  slug: "u59-l02",
  title: "Me preguntó si",
  profile: "GR",
  minutes: "9–11",
  objective: "Report questions and requests in the past.",
  version: "1",
  after: ["U59.L01"],
  activities: [
    {
      id: "U59.L02.a01",
      kind: "explain",
      step: 2,
      title: "Preguntas y peticiones",
      concepts: ["G81", "G77"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "«¿Vienes?» → Me preguntó si iba.", en: "yes/no question → si" },
            { es: "«¿Dónde vives?» → Me preguntó dónde vivía.", en: "the question word keeps its accent mark" },
            { es: "«Ven.» → Me pidió (me dijo) que fuera.", en: "a request → que + imperfect subjunctive" },
            { es: "«Llámame.» → Me dijo que le hablara.", en: "hablar = to call on the phone, in Mexico" },
          ],
        },
        { kind: "text", text: "**Informa** → *dijo que* + indicativo (*dijo que iba*). **Pide** → *dijo que* + subjuntivo (*dijo que fuera*), como en la Unidad 55. Al hablar, en México se oye mucho *me preguntó que si…*: es normal; por escrito, sin *que*." },
        { kind: "note", text: "**In English:** *she asked me if I wanted coffee* = *me preguntó si quería café*; *she asked me to come* = *me pidió que fuera*." },
      ],
    },
    pick("U59.L02.a02", "G81", "«¿Tienes hambre?» ¿Qué es?", ["una pregunta", "una petición", "información"], 0, "A yes/no question: *me preguntó si tenía hambre*."),
    pick("U59.L02.a03", "G81", "«Cierra la ventana, porfa.» ¿Qué es?", ["una petición", "una pregunta", "información"], 0, "A request: *me pidió que cerrara la ventana*."),
    write("U59.L02.a04", CARD.pregunto, "*Cuéntalo hoy*. Lucía (ayer): «¿Vienes a la fiesta?» → Me preguntó…", ["si iba a la fiesta", "si venía a la fiesta", "si iría a la fiesta"], "*Si iba* (or *si venía*).", {
      placeholder: "el resto",
      accepted: [queSi("que si iba a la fiesta"), queSi("que si venía a la fiesta")],
    }),
    write("U59.L02.a05", "G81", "*Cuéntalo hoy*. Tu nuevo vecino: «¿Dónde vives?» → Me preguntó…", ["dónde vivía"], "*Dónde vivía*, with its accent mark.", {
      placeholder: "el resto",
      wrong: [tildeSlip("donde vivía", "dónde vivía")],
      accepted: [queSi("que dónde vivía")],
    }),
    write("U59.L02.a06", "G77", "*Cuéntalo hoy*. Tu mamá: «Ven temprano.» → Me pidió que…", ["fuera temprano", "viniera temprano", "llegara temprano"], "A request: *que fuera (viniera) temprano*.", {
      placeholder: "el resto",
      wrong: [requestInd("iba temprano", "que fuera temprano"), { answer: "vaya temprano", feedback: "*Pidió* is in the past: *que fuera temprano*.", tag: "correlacion-presente" }],
    }),
    write("U59.L02.a07", "G81", "*Cuéntalo hoy*. Un turista: «¿Cuánto cuesta?» → Le preguntaron…", ["cuánto costaba"], "*Cuánto costaba*.", {
      placeholder: "el resto",
      wrong: [tildeSlip("cuanto costaba", "cuánto costaba"), noChange("cuánto cuesta", "cuánto costaba")],
    }),
    write("U59.L02.a08", "G77", "*Cuéntalo hoy*. La maestra: «No hagan ruido.» → Nos pidió que…", ["no hiciéramos ruido"], "*No hiciéramos ruido*.", {
      placeholder: "el resto",
      wrong: [requestInd("no hacíamos ruido", "no hiciéramos ruido")],
    }),
    write("U59.L02.a09", "G81", "*Cuéntalo hoy*. Tu mamá (ayer): «Estoy en el súper.» → Me dijo que…", ["estaba en el súper"], "Information: *estaba*.", { placeholder: "el resto", wrong: [noChange("está en el súper", "estaba en el súper")] }),
    write("U59.L02.a10", "G77", "*Cuéntalo hoy*. Tu jefa: «Llámame.» → Me dijo que…", ["le hablara", "la llamara", "le llamara"], "A request: *que le hablara* (or *la llamara*).", {
      placeholder: "el resto",
      wrong: [requestInd("le hablaba", "que le hablara"), requestInd("la llamaba", "que la llamara")],
    }),
    write("U59.L02.a11", "G81", "*Cuéntalo hoy*. Tu abuela: «¿Ya comiste?» → Me preguntó…", ["si ya había comido"], "*Si ya había comido*: the person changes too.", {
      placeholder: "el resto",
      wrong: [person("si ya comiste", "si ya había comido")],
      accepted: [queSi("que si ya había comido")],
    }),
    write("U59.L02.a12", "G81", "*Cuéntalo hoy*. El maestro: «¿Por qué llegaste tarde?» → Me preguntó…", ["por qué había llegado tarde", "por qué llegué tarde"], "*Por qué había llegado tarde*.", {
      placeholder: "el resto",
      wrong: [tildeSlip("por que había llegado tarde", "por qué"), person("por qué llegaste tarde", "por qué había llegado tarde")],
    }),
    write("U59.L02.a13", "G81", "*Cuéntalo hoy*. El señor de la tienda: «Voy a cerrar a las ocho.» → Dijo que…", ["iba a cerrar a las ocho"], "Information: *iba a cerrar*.", { placeholder: "el resto", accepted: [stillTrue("va a cerrar a las ocho")] }),
    own(
      "U59.L02.a14",
      "G81",
      "*Cuenta* una conversación reciente con el médico, tu jefe o un cliente: algo que te preguntó, algo que te pidió y algo que te dijo.",
      DOCTOR,
      `^(?=.*${at(IND_Q)})(?=.*${at(PAST_SUBJ)})(?=.*${at(REPORTED)})${NO_TILDE_SLIP}${notCopy(DOCTOR)}${PARA}$`,
      "What counts: an indirect question (*me preguntó si / cuándo…*), a request (*me pidió que* + *-ra*) and a reported statement (*me explicó que tenía…*).",
      { long: true },
    ),
    turn(
      "U59.L02.a15",
      "G81",
      "*Cuéntale* a Lucía qué le preguntaron y qué le pidieron a Beto.",
      BETO,
      `^(?=.*${at(IND_Q)})${times(2, IND_Q_N)}(?=.*${at(PAST_SUBJ)})${NO_TILDE_SLIP}${notCopy(BETO)}${PARA}$`,
      "What counts: two indirect questions (*le preguntó dónde…, si…*) and a request (*le pidió que mandara…*).",
      { long: true, scene: BETO_SCENE },
    ),
    wrapup(
      "U59.L02.a16",
      ["Questions: *preguntó si…* or *preguntó dónde, cuándo, cuánto…* (with the accent mark).", "Requests: *pidió (dijo) que* + imperfect subjunctive."],
      ["Next: idioms to tell it naturally (*meter la pata, ponerse las pilas…*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U59.L03

const MY_WEEK = "Esta semana me puse las pilas con el informe. Pero el jueves metí la pata: le mandé el correo a la persona equivocada.";

const L03: Lesson = {
  id: "U59.L03",
  slug: "u59-l03",
  title: "Ponerse las pilas",
  profile: "PE",
  minutes: "8–10",
  objective: "Understand and use frequent idioms to tell and comment on what happened.",
  version: "1",
  after: ["U59.L01"],
  activities: [
    {
      id: "U59.L03.a01",
      kind: "explain",
      step: 2,
      title: "Doce expresiones",
      concepts: [CARD.pilas, CARD.pata, CARD.pelos, CARD.culpa, CARD.quicio, CARD.lengua, CARD.boca, CARD.brazo, CARD.espada, CARD.avion],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "ponerse las pilas · echarle ganas", en: "attitude: to get your act together · to give it your all (Mexico, informal)" },
            { es: "hacerse el que no sabe · hacerse el occiso", en: "to play dumb · to pretend not to notice (Mexico, humorous, informal)" },
            { es: "meter la pata · echarle la culpa a alguien", en: "conflict: to put your foot in it · to blame someone" },
            { es: "no tener pelos en la lengua · sacar de quicio", en: "to speak your mind bluntly · to drive someone up the wall" },
            { es: "se me fue la lengua · quedarse con la boca abierta · enterarse de", en: "news: I let it slip · to be stunned · to find out about" },
            { es: "dar el avión · no dar su brazo a torcer · estar entre la espada y la pared", en: "decisions: to brush someone off (Mexico, informal) · not to back down · between a rock and a hard place" },
          ],
        },
        { kind: "text", text: "No se traducen palabra por palabra: *meter la pata* no tiene nada que ver con animales. Casi todas se usan en todo el mundo hispano; *echarle ganas, dar el avión* y *hacerse el occiso* son de México e informales: úsalas con amigos y familia, nunca en un correo formal." },
        { kind: "note", text: "**In English:** *Toño metió la pata* = Toño put his foot in it. *Irse de boca*, in Mexico, usually means to fall flat on your face; to let something slip is *se me fue la lengua*." },
      ],
    },
    pick("U59.L03.a02", CARD.pata, "«Toño metió la pata: le contó a su mamá lo de la fiesta sorpresa.» ¿Qué hizo Toño?", ["Se equivocó y causó un problema.", "Pisó a un animal.", "Se fue a caminar."], 0, "*Meter la pata* = to make a blunder.", {
      wrong: { 1: literal("Not word for word: *meter la pata* means to make a blunder.") },
    }),
    pick("U59.L03.a03", CARD.pilas, "Le escribes un correo formal a tu jefa. ¿Qué escribes?", ["Lamento haberme equivocado en el informe.", "Perdón, metí la pata con el informe, jefa."], 0, "In a formal email, without idioms: *lamento haberme equivocado*.", {
      wrong: { 1: { feedback: "*Meter la pata* is fine with friends; in a formal email, *haberme equivocado*.", tag: "registro-modismo" } },
    }),
    write("U59.L03.a04", CARD.pilas, "*Completa*: «Hana no estudiaba nada, pero un mes antes del examen se ___ las pilas y aprobó.»", ["puso"], "*Se puso las pilas*.", { placeholder: "el verbo" }),
    write("U59.L03.a05", CARD.pata, "*Completa*: «Toño ___ la pata: le contó a su mamá lo de la fiesta sorpresa.»", ["metió"], "*Metió la pata*.", { placeholder: "el verbo" }),
    write("U59.L03.a06", CARD.pelos, "*Completa*: «Mi tía no tiene ___ en la lengua: siempre dice lo que piensa.»", ["pelos"], "*No tener pelos en la lengua*.", { placeholder: "la palabra" }),
    write("U59.L03.a07", CARD.culpa, "*Completa*: «Rompió el florero y le ___ la culpa al perro.»", ["echó"], "*Le echó la culpa*.", { placeholder: "el verbo" }),
    write("U59.L03.a08", CARD.quicio, "*Completa*: «El ruido de la obra me ___ de quicio.»", ["saca", "sacó", "sacaba"], "*Me saca de quicio*.", { placeholder: "el verbo" }),
    write("U59.L03.a09", CARD.espada, "*Completa*: «Mi jefa y mi mamá me pidieron el mismo sábado: estoy entre la espada y la ___.»", ["pared"], "*Entre la espada y la pared*.", { placeholder: "la palabra" }),
    own(
      "U59.L03.a10",
      CARD.brazo,
      "*Explica con otras palabras*: «Sabía que no tenía razón, pero **no dio su brazo a torcer**.»",
      "No quiso aceptar que estaba equivocado.",
      `^(?=.*(acept|admit|reconoc|cambi|ced|terc|necio|orgull|rend|equivoc|razon|wrong|admit|back down|give in))${PARA}$`,
      "What counts: the idea that he didn't admit he was wrong, or didn't give in.",
      { placeholder: "con tus palabras" },
    ),
    own(
      "U59.L03.a11",
      CARD.boca,
      "*Explica con otras palabras*: «Cuando vi el precio, **me quedé con la boca abierta**.»",
      "Me sorprendí muchísimo.",
      `^(?=.*(sorpren|impresion|asombr|no pod[ií]a creer|no lo pod[ií]a creer|shock|surpris|stunn|amaz|incre[ií]ble))${PARA}$`,
      "What counts: the idea of being very surprised.",
      { placeholder: "con tus palabras" },
    ),
    own(
      "U59.L03.a12",
      CARD.lengua,
      "*Explica con otras palabras*: «Era sorpresa, pero **se me fue la lengua** y le conté a mi mamá.»",
      "Lo dije sin querer.",
      `^(?=.*(sin querer|sin pensar|por error|por accidente|se me sali[oó]|no deb[ií]a|secreto|slip|accident|blurt|mistake|cont[eé]|dije))${PARA}$`,
      "What counts: the idea of saying it without meaning to.",
      { placeholder: "con tus palabras" },
    ),
    own(
      "U59.L03.a13",
      CARD.pilas,
      "*Escribe* dos oraciones sobre tu semana con dos de las expresiones.",
      MY_WEEK,
      `^${times(2, IDIOM)}${notCopy(MY_WEEK)}${PARA}$`,
      "What counts: two of the idioms, used with their meaning.",
      { long: true },
    ),
    wrapup(
      "U59.L03.a14",
      ["Idioms aren't translated word for word: *meter la pata* = to make a blunder.", "*Echarle ganas, dar el avión, hacerse el occiso* are Mexican and informal: never in a formal email."],
      ["Next: the gossip from the residents' meeting."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U59.L04 — scenario «¿Supiste lo de la junta?»

const MEETING: Block = {
  kind: "dialogue",
  lines: [
    { who: "Junta vecinal · colonia Santa María · doña Chayo", es: "Yo ya no aguanto el ruido. El sábado su hijo puso música hasta las tres de la mañana. ¡Voy a hablar con el administrador!" },
    { who: "Señor Fermín", es: "Con todo respeto, mi hijo cumplió dieciocho años. Fue una sola vez. Ya le pedí que no vuelva a pasar." },
    { who: "Doña Chayo", es: "¿Y por qué no nos avisó antes?" },
    { who: "Señor Fermín", es: "Tiene razón, debí avisar. La próxima vez les mando un mensaje a todos." },
    { who: "Lucía (moderadora)", es: "Les pido a todos que respeten el horario: música baja después de las once." },
  ],
};
const SCENE = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Hana", es }] });
const TELL = "Uy, estuvo buena. Doña Chayo se quejó de que el hijo del señor Fermín había puesto música hasta las tres. Dijo que iba a hablar con el administrador.";
const ANSWER = "Él le contestó que su hijo había cumplido dieciocho y que había sido una sola vez. Admitió que debía haber avisado.";
const FIX = "No, no dijo eso. Dijo que iba a hablar con el administrador, no con la policía.";
const END = "Doña Chayo le preguntó por qué no les había avisado, y al final Lucía nos pidió que respetáramos el horario.";
const OPINION = "Yo creo que el señor Fermín metió la pata al no avisar, pero doña Chayo tampoco da su brazo a torcer. Fue una sola vez.";

const L04: Lesson = {
  id: "U59.L04",
  slug: "u59-l04",
  title: "El chisme",
  profile: "ES",
  minutes: "12–14",
  objective: "Tell who said what in a situation, with reported speech and natural expressions.",
  version: "1",
  after: ["U59.L03"],
  activities: [
    {
      id: "U59.L04.a01",
      kind: "explain",
      step: 4,
      title: "«¿Supiste lo de la junta?»",
      concepts: ["G81"],
      blocks: [
        { kind: "text", text: "Un chisme sin malicia: cuenta quién dijo qué, en qué orden, y qué opinas tú. En la junta vecinal, doña Chayo y el señor Fermín discutieron por el ruido. Hana no fue y quiere saber todo." },
        { kind: "text", text: "Para no repetir *dijo*: *contó, comentó, aseguró, preguntó, pidió, se quejó de que, admitió que, le contestó que*." },
        { kind: "note", text: "**In English:** Hana is a friend (*tú*). Tell it out loud too, in one minute: speaking is practice for now." },
      ],
    },
    pick("U59.L04.a02", "G81", "*Lee la junta*. ¿Quién preguntó por qué no avisaron antes?", ["Doña Chayo", "El señor Fermín", "Lucía"], 0, "Doña Chayo: *¿Y por qué no nos avisó antes?*", { scene: MEETING }),
    pick("U59.L04.a03", "G81", "¿Quién pidió que todos respetaran el horario?", ["Lucía", "Doña Chayo", "El señor Fermín"], 0, "Lucía, the moderator.", { scene: MEETING }),
    turn(
      "U59.L04.a04",
      "G81",
      "Hana no fue a la junta. *Cuéntale* qué dijo doña Chayo, sin repetir *dijo* dos veces.",
      TELL,
      `^${times(2, REPORTED_N)}(?=.*${at(NOT_DIJO)})${notCopy(TELL)}${PARA}$`,
      "What counts: two reported statements with the tense moved back, and a verb other than *dijo* (*se quejó de que, contó que…*).",
      { long: true, scene: SCENE("¿Supiste lo de la junta? Yo no pude ir 😩 ¿Qué pasó?") },
    ),
    turn(
      "U59.L04.a05",
      "G81",
      "*Contesta* a Hana: ¿qué le contestó el señor Fermín?",
      ANSWER,
      `^(?=.*${at(REPORTED)})${notCopy(ANSWER)}${PARA}$`,
      "What counts: a reported statement with the tense moved back (*le contestó que su hijo había cumplido…*).",
      { long: true, scene: SCENE("¿Y qué le contestó el señor Fermín?") },
    ),
    turn(
      "U59.L04.a06",
      "G81",
      "Hana entendió mal. *Corrígela*.",
      FIX,
      `^(?=.*${at(REPORTED)})${notCopy(FIX)}${PARA}$`,
      "What counts: what doña Chayo really said, with the tense moved back (*dijo que iba a hablar con el administrador*).",
      { long: true, scene: SCENE("Ah, ¿entonces doña Chayo dijo que iba a llamar a la policía? 😱") },
    ),
    turn(
      "U59.L04.a07",
      "G81",
      "*Cuéntale* a Hana qué preguntó doña Chayo y qué les pidió Lucía al final.",
      END,
      `^(?=.*${at(IND_Q)})(?=.*${at(PAST_SUBJ)})${NO_TILDE_SLIP}${notCopy(END)}${PARA}$`,
      "What counts: an indirect question (*le preguntó por qué…*) and a request (*nos pidió que* + *-ra*).",
      { long: true, scene: SCENE("¿Y cómo terminó? ¿Alguien dijo algo más?") },
    ),
    turn(
      "U59.L04.a08",
      CARD.pata,
      "*Dale* tu opinión a Hana, con una de las expresiones de la lección anterior.",
      OPINION,
      `^(?=.*${at(IDIOM)})(?=.*${at("(creo que|pienso que|para m[ií]|en mi opini[oó]n|me parece que|yo digo que|a mi parecer)")})${notCopy(OPINION)}${PARA}$`,
      "What counts: your opinion (*creo que, para mí…*) and an idiom (*meter la pata, no dar su brazo a torcer…*).",
      { long: true, scene: SCENE("¿Y tú qué crees? ¿Quién tiene razón?") },
    ),
    wrapup(
      "U59.L04.a09",
      ["You told who said what, corrected Hana, reported a question and a request, and gave your opinion.", "Tell the whole gossip out loud in a minute: speaking is practice for now."],
      ["Next: the Unit 59 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U59.L05 — check

const LANDLORD: Block = {
  kind: "dialogue",
  lines: [
    { who: "Llamada de ayer · el señor Ortega, tu casero", es: "Buenas tardes. Le hablo porque el lunes van a cortar el agua de nueve a dos: van a arreglar la tubería del edificio. ¿Podría dejar lleno su tinaco el domingo? Ah, y le aviso que la renta va a subir en enero, pero solo un poco. ¿Ya me depositó la de este mes? Si ya lo hizo, mándeme el comprobante, por favor." },
  ],
};
const SUMMARY =
  "Ayer me llamó el señor Ortega, mi casero. Me avisó que el lunes iban a cortar el agua de nueve a dos porque iban a arreglar la tubería del edificio. Me preguntó si podía dejar lleno el tinaco el domingo. También me dijo que la renta iba a subir en enero, aunque solo un poco. Luego me preguntó si ya le había depositado la renta de este mes y me pidió que le mandara el comprobante.";

const L05: Lesson = {
  id: "U59.L05",
  slug: "u59-l05",
  title: "Comprobación de la Unidad 59",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can report statements, questions and requests, and use frequent idioms.",
  version: "1",
  after: ["U59.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U59.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Un chat de trabajo para contar después, la llamada de tu casero para resumir y dos expresiones." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U59.L05.a02", "G81", "*Cuéntalo hoy*. Tu compañera, en el chat de ayer: «Estoy en una junta.» → Me escribió que…", ["estaba en una junta"], "*Estaba en una junta*.", { placeholder: "el resto", wrong: [noChange("está en una junta", "estaba en una junta")] }),
    write("U59.L05.a03", "G81", "*Cuéntalo hoy*. El gerente (el lunes): «Mañana mando el reporte.» → Dijo que…", ["mandaría el reporte al día siguiente", "iba a mandar el reporte al día siguiente", "mandaba el reporte al día siguiente"], "*Mandaría el reporte al día siguiente*.", {
      placeholder: "el resto",
      wrong: [reference("mandaría el reporte mañana", "al día siguiente")],
    }),
    write("U59.L05.a04", "G81", "*Cuéntalo hoy*. Carla (ayer): «Ya terminé el diseño.» → Carla nos contó que ya…", ["había terminado el diseño", "terminó el diseño"], "*Había terminado* (or *terminó*).", { placeholder: "el resto" }),
    write("U59.L05.a05", "G81", "*Cuéntalo hoy*. El cliente: «¿Cuándo llega el pedido?» → El cliente preguntó…", ["cuándo llegaba el pedido", "cuándo llegaría el pedido"], "*Cuándo llegaba*.", {
      placeholder: "el resto",
      wrong: [tildeSlip("cuando llegaba el pedido", "cuándo llegaba")],
    }),
    write("U59.L05.a06", "G77", "*Cuéntalo hoy*. La jefa: «Revisen el contrato.» → Nos pidió que…", ["revisáramos el contrato"], "A request: *que revisáramos*.", {
      placeholder: "el resto",
      wrong: [requestInd("revisábamos el contrato", "que revisáramos")],
    }),
    write("U59.L05.a07", "G81", "*Cuéntalo hoy*. Beto: «¿Puedes cubrirme el viernes?» → Me preguntó…", ["si podía cubrirlo el viernes"], "*Si podía cubrirlo*: the persons change.", {
      placeholder: "el resto",
      wrong: [person("si puedes cubrirme el viernes", "si podía cubrirlo")],
      accepted: [queSi("que si podía cubrirlo el viernes")],
    }),
    write("U59.L05.a08", "G81", "*Cuéntalo hoy*. Tu compañero (el mes pasado): «Voy a renunciar.» → Nos aseguró que…", ["iba a renunciar"], "*Iba a renunciar*.", { placeholder: "el resto", wrong: [noChange("va a renunciar", "iba a renunciar")] }),
    write("U59.L05.a09", "G81", "*Cuéntalo hoy*. La recepcionista, desde Monterrey: «Aquí está lloviendo.» → Dijo que…", ["allá estaba lloviendo", "ahí estaba lloviendo", "allí estaba lloviendo"], "*Allá estaba lloviendo*.", {
      placeholder: "el resto",
      wrong: [reference("aquí estaba lloviendo", "allá estaba lloviendo")],
    }),
    write("U59.L05.a10", "G77", "*Cuéntalo hoy*. Tu jefe: «No llegues tarde.» → Me dijo que…", ["no llegara tarde"], "A request: *que no llegara tarde*.", {
      placeholder: "el resto",
      wrong: [requestInd("no llegaba tarde", "que no llegara tarde")],
    }),
    write("U59.L05.a11", "G81", "*Cuéntalo hoy*. Un proveedor: «Les enviaré la factura.» → Dijo que nos…", ["enviaría la factura", "iba a enviar la factura"], "*Enviaría*.", { placeholder: "el resto", wrong: [noChange("enviará la factura", "enviaría la factura")] }),
    own(
      "U59.L05.a12",
      "G81",
      "*Resume* en 80–120 palabras la llamada de tu casero, para tu roomie: qué te avisó, qué te preguntó y qué te pidió.",
      SUMMARY,
      `^${words(80)}(?!(\\S+\\s+){135})${times(2, REPORTED_N)}(?=.*${at(IND_Q)})(?=.*${at(PAST_SUBJ)})${NO_TILDE_SLIP}${notCopy(SUMMARY)}${PARA}$`,
      "What counts: 80–120 words, two reported statements with the tense moved back, an indirect question and a request (*me pidió que* + *-ra*).",
      { long: true, scene: LANDLORD, activityType: "OP" },
    ),
    write("U59.L05.a13", CARD.lengua, "*Completa*: «No le iba a decir a nadie, pero se me ___ la lengua.»", ["fue"], "*Se me fue la lengua*.", { placeholder: "el verbo" }),
    write("U59.L05.a14", CARD.avion, "*Completa* (con amigos): «Le pedí que me ayudara y nomás me dio el ___.»", ["avión"], "*Me dio el avión*: Mexican and informal.", { placeholder: "la palabra" }),
    wrapup(
      "U59.L05.a15",
      ["Unit 59 check done: statements, questions and requests told later, a summary and idioms.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 60, *Se dice*: the impersonal *se* and the passive."],
    ),
  ],
};

export const UNIT_59: Unit = {
  id: "U59",
  slug: "u59",
  number: 59,
  level: "b2",
  course: "B2.3",
  title: "Me dijo que",
  english: "She told me that",
  purpose:
    "Tell later what others said: tenses, persons and references change (dijo que vendría al día siguiente); questions and requests (me preguntó si, me pidió que fuera); frequent idioms (meter la pata, ponerse las pilas), and the gossip from the residents' meeting.",
  note: "Me preguntó que si… is very frequent in Mexico when speaking. Echarle ganas, dar el avión and hacerse el occiso are Mexican and informal. The neighbours are invented. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
