// Unit 56 — Ya había salido (Course B2.2, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §3, Unidad 56 (U56.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The past perfect, now productive (G78, CU2): *había* + participle for what
// came before another past (*cuando llegué, ya se habían ido*), experience
// up to a past moment (*nunca había visto el mar*) and an earlier cause
// (*estaba cansada porque no había dormido*). Then a mystery in a Coyoacán
// *vecindad* in early November (the bread for Day of the Dead disappears; no
// drama about the crime), and the learner's own story with the four pasts.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, wrapup, write } from "./a1";
import { IMPF, PARA, PRET, at, dictation, times } from "./a2";
import { MARKER } from "./b1";
import { RUBRIC_NOTE } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_56_CONTENT_KEY = "sobremesa-lesson-content-u56";

const CARD = {
  idos: "frases-avanzado-he-hecho-habia-hecho-cuando-llegue-ya-se-habian-ido",
  nunca: "frases-avanzado-he-hecho-habia-hecho-nunca-habia-visto-algo-asi",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** *había* + participle (regular or irregular). */
const PLUSC = "(hab[ií]a|hab[ií]as|hab[ií]amos|hab[ií]an) [a-záéíóúñü]+(ado|ada|ido|ída|ído|cho|to)";
/** No regularised participles (*había ponido, había hacido*). */
const NO_REGULARISED = `(?!.*${at("(hab[ií]a|hab[ií]as|hab[ií]amos|hab[ií]an|he|has|ha|hemos|han) (ponido|hacido|decido|escribido|abrido|rompido|volvido|morido|vido|cubrido|resolvido|devolvido)")})`;

const plusc = (answer: string, form: string) => ({
  answer,
  feedback: `It happened before the other past: *${form}*.`,
  tag: "pluscuam-por-preterito",
});
const regular = (answer: string, form: string) => ({
  answer,
  feedback: `An irregular participle: *${form}*.`,
  tag: "participio-regularizado",
});

// ---------------------------------------------------------------------------
// U56.L01

const FIRSTS = "Nunca había visto el mar hasta que fui a Veracruz a los doce años. Nunca había comido chapulines hasta que viajé a Oaxaca. Nunca había manejado en carretera hasta el año pasado.";
const LATE = "Perdón, llegué tarde porque no había cargado el celular y no me sonó la alarma.";

const L01: Lesson = {
  id: "U56.L01",
  slug: "u56-l01",
  title: "Había, habías",
  profile: "GR",
  minutes: "9–11",
  objective: "Form and use the past perfect: what had happened before another past.",
  version: "1",
  after: ["U55.L04"],
  activities: [
    {
      id: "U56.L01.a01",
      kind: "explain",
      step: 2,
      title: "Antes de otro pasado",
      concepts: ["G78"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "había, habías, había, habíamos, habían + participio", en: "hablado, comido, vivido; hecho, visto, dicho, puesto, vuelto, escrito, roto, abierto, muerto" },
            { es: "Cuando llegué, ya se habían ido.", en: "before another past" },
            { es: "Nunca había visto el mar hasta los veinte.", en: "experience up to a past moment" },
            { es: "Estaba cansada porque no había dormido.", en: "an earlier cause" },
          ],
        },
        { kind: "text", text: "Usa *ya* y *todavía no* con él: *Cuando llamé, ya habían cerrado. Todavía no había terminado.* El pronombre va antes de *había*: *se había ido, me lo había dicho*." },
        { kind: "note", text: "**In English:** *había* + participle = had done. *Cuando llegué, ya se fue* is understood, but the order of events gets lost." },
      ],
    },
    pick("U56.L01.a02", CARD.idos, "Primero se fueron, después llegaste. «Cuando llegué, ya se ___.»", ["habían ido", "fueron"], 0, "What came first: *ya se habían ido*.", {
      wrong: { 1: { feedback: "They left before you arrived: *ya se habían ido*.", tag: "pluscuam-por-preterito" } },
    }),
    pick("U56.L01.a03", CARD.nunca, "«Fue increíble. Nunca ___ algo así.»", ["había visto", "vi"], 0, "Experience up to that moment: *nunca había visto*."),
    write("U56.L01.a04", "G78", "*Completa*: «Cuando llamé, ya ___ (cerrar, ellos).»", ["habían cerrado"], "*Ya habían cerrado*.", { activityType: "GU", placeholder: "los verbos", wrong: [plusc("cerraron", "habían cerrado")] }),
    write("U56.L01.a05", "G78", "*Completa*: «No pude entrar porque ___ (olvidar, yo) las llaves.»", ["había olvidado"], "An earlier cause: *había olvidado*.", { activityType: "GU", placeholder: "los verbos", wrong: [plusc("olvidé", "había olvidado")] }),
    write("U56.L01.a06", "G78", "*Completa*: «Nunca ___ (comer, yo) chapulines antes de ir a Oaxaca.»", ["había comido"], "*Nunca había comido*.", { placeholder: "los verbos" }),
    write("U56.L01.a07", "G78", "*Completa*: «Mi hermana ya ___ (poner) la mesa cuando llegamos.»", ["había puesto"], "*Puesto*: irregular.", { placeholder: "los verbos", wrong: [regular("había ponido", "había puesto"), plusc("puso", "había puesto")] }),
    write("U56.L01.a08", "G78", "*Completa*: «¿Ya ___ (ver, tú) esa película antes?»", ["habías visto"], "*Visto*: irregular.", { placeholder: "los verbos", wrong: [regular("habías vido", "habías visto")] }),
    write("U56.L01.a09", "G78", "*Completa*: «Estábamos felices porque ___ (hacer, nosotros) todo a tiempo.»", ["habíamos hecho"], "*Hecho*: irregular.", { placeholder: "los verbos", wrong: [regular("habíamos hacido", "habíamos hecho")] }),
    write("U56.L01.a10", "G78", "*Completa*: «Cuando era niña, ___ (vivir, yo) en Toluca.» (una situación del pasado)", ["vivía"], "Background in the past: the imperfect.", { placeholder: "el verbo" }),
    write("U56.L01.a11", "G78", "*Completa*: «Ayer ___ (llegar, yo) a las ocho y cené.»", ["llegué"], "One completed action: the preterite.", { placeholder: "el verbo" }),
    write("U56.L01.a12", "G78", "*Completa*: «Me dijo que ya me lo ___ (decir, ella) antes.»", ["había dicho"], "*Dicho*: irregular.", { placeholder: "los verbos", wrong: [regular("había decido", "había dicho")] }),
    own(
      "U56.L01.a13",
      "G78",
      "*Escribe* tres «primeras veces» (*Nunca había… hasta que…*).",
      FIRSTS,
      `^${times(3, PLUSC)}${NO_REGULARISED}${notCopy(FIRSTS)}${PARA}$`,
      "What counts: three past perfects (*nunca había visto…*), with the moment it changed.",
      { long: true },
    ),
    turn(
      "U56.L01.a14",
      "G78",
      "Llegaste tarde a la comida. *Explica* por qué, con una causa anterior.",
      LATE,
      `^(?=.*${at(PLUSC)})${NO_REGULARISED}${notCopy(LATE)}${PARA}$`,
      "What counts: an earlier cause with the past perfect (*porque no había…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Tía Lupe", es: "¡Hasta que llegas! Ya nos habíamos comido la sopa. ¿Qué pasó?" }] } },
    ),
    wrapup(
      "U56.L01.a15",
      ["*Había* + participle: before another past, experience up to then, an earlier cause.", "Irregular participles: *hecho, visto, dicho, puesto, vuelto, escrito, roto, abierto*."],
      ["Next: a mystery in a Coyoacán *vecindad*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U56.L02

const MYSTERY: Block = {
  kind: "dialogue",
  lines: [
    { who: "«El pan que se esfumó»", es: "El 1 de noviembre, a las siete de la mañana, el señor Fermín abrió su panadería en una vecindad de Coyoacán y se quedó helado: las charolas estaban vacías. La noche anterior había horneado doscientas piezas de pan de muerto, y ahora no quedaba ni una." },
    { who: "(sigue)", es: "La inspectora Márquez llegó a las ocho. Primero habló con Beto, el ayudante, que dijo que había llegado a las seis y media y que ya no había pan. «Yo me fui a dormir a las once y dejé todo cerrado», explicó Fermín. La puerta no estaba rota y nadie había visto entrar a nadie." },
    { who: "(sigue)", es: "La inspectora encontró una pista en el patio: un recibo de una cafetería de la colonia, con fecha de ese día y hora de las 5:40. En el recibo decía «200 panes de muerto». Beto tenía la única otra llave del local." },
    { who: "(sigue)", es: "Cuando la inspectora le mostró el recibo, Beto confesó. Había llegado a las cinco, había cargado el pan en la camioneta de un primo y se lo había vendido a la cafetería antes de que abrieran. Después había regresado a la panadería para «descubrir» que el pan había desaparecido. Su coartada no servía: la dueña de la cafetería lo había visto a las 5:40." },
    { who: "(sigue)", es: "Beto devolvió el dinero, y Fermín, que lo conocía desde niño, decidió no denunciarlo. «Pero ahora hornea él», dijo la inspectora. Esa tarde la vecindad entera ayudó a hacer pan nuevo." },
  ],
};
const BETO = "Beto había llegado a las cinco y había vendido el pan a una cafetería antes de que abrieran.";

const L02: Lesson = {
  id: "U56.L02",
  slug: "u56-l02",
  title: "Un cuento policiaco",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a story that jumps back in time, and rebuild the real order of events.",
  version: "1",
  after: ["U56.L01"],
  activities: [
    {
      id: "U56.L02.a01",
      kind: "explain",
      step: 1,
      title: "El orden real",
      concepts: ["G78", "G51"],
      blocks: [
        { kind: "text", text: "La inspectora cuenta lo que encontró; los hechos pasaron **antes**. Mientras lees, haz una línea de tiempo: el pluscuamperfecto te avisa que algo pasó antes." },
        {
          kind: "examples",
          items: [
            { es: "la inspectora · la pista · el sospechoso", en: "inspector · clue · suspect" },
            { es: "la coartada · confesar", en: "alibi · to confess" },
            { es: "desaparecer · descubrir · la vecindad", en: "to disappear · to discover · tenement with a shared courtyard" },
            { es: "el pan de muerto · la charola", en: "Day of the Dead bread · tray (Mexico)" },
          ],
        },
        { kind: "note", text: "**In English:** answer in Spanish or English: what counts is understanding." },
      ],
    },
    build("U56.L02.a02", "G78", "*Ordena* los hechos en el orden real (no el del texto).", ["Fermín horneó el pan.", "Fermín se fue a dormir.", "Beto llegó a las cinco.", "Beto vendió el pan a la cafetería.", "Fermín abrió la panadería.", "La inspectora encontró el recibo."], "The real order: the past perfect tells you what came first."),
    read("U56.L02.a03", "G78", "*Lee el cuento y contesta*: ¿qué había pasado antes de que Fermín abriera?", MYSTERY, ["(beto|ayudante|assistant)", "(vend|sold|sell|llev|took|carg|loaded|rob|stole)"], "Beto había llegado a las cinco y había vendido el pan a una cafetería.", "*Había llegado a las cinco… se lo había vendido a la cafetería.*"),
    read("U56.L02.a04", "G78", "*Contesta*: ¿qué pista encontró la inspectora?", MYSTERY, ["(recibo|receipt)"], "Un recibo de una cafetería, de las 5:40, por 200 panes de muerto.", "*Un recibo de una cafetería… con hora de las 5:40.*"),
    read("U56.L02.a05", "G78", "*Contesta*: ¿por qué la coartada de Beto no servía?", MYSTERY, ["(5:40|cinco|five|dueña|owner|visto|saw|seen|cafeter|cafe)"], "Dijo que llegó a las seis y media, pero la dueña de la cafetería lo había visto a las 5:40.", "*La dueña de la cafetería lo había visto a las 5:40.*"),
    read("U56.L02.a06", "G78", "*¿Por qué crees que* la inspectora sospechó de Beto?", MYSTERY, ["(llave|key|puerta|door|rota|broken|forc)"], "Porque la puerta no estaba rota y solo Beto tenía la otra llave.", "*La puerta no estaba rota… Beto tenía la única otra llave.*"),
    read("U56.L02.a07", "G78", "*Contesta*: ¿qué decidió Fermín al final?", MYSTERY, ["(no denunc|not report|didn't report|perdon|forgave|devol|returned|money|dinero|hornea|bake)"], "No denunciarlo: Beto devolvió el dinero y ahora hornea él.", "*Decidió no denunciarlo. «Pero ahora hornea él».*"),
    own(
      "U56.L02.a08",
      "G78",
      "*Cuenta* en dos oraciones qué había hecho Beto.",
      BETO,
      `^${times(2, PLUSC)}${NO_REGULARISED}${notCopy(BETO)}${PARA}$`,
      "What counts: two past perfects (*había llegado, había vendido…*).",
      { long: true },
    ),
    wrapup(
      "U56.L02.a09",
      ["You rebuilt the real order: the past perfect points to what came first.", "*La pista, la coartada, confesar* are mystery words."],
      ["Next: your own story with all the pasts."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U56.L03

const MY_STORY =
  "El domingo pasado regresamos de Guanajuato a las once de la noche. Cuando abrimos la puerta, nos quedamos sin palabras: la sala estaba llena de plumas y los cojines estaban en el piso. Mi esposo pensó que alguien había entrado a robar. Sin embargo, la televisión seguía ahí y nadie había tocado la computadora. Entonces escuchamos un ruido en la cocina. Era Canela, la perrita de la vecina, que se había metido por la ventana del patio. Al parecer, mi hijo la había dejado abierta antes de salir. Canela había destrozado tres cojines y se había comido el pan que habíamos dejado en la mesa. Al final nos reímos mucho, le devolvimos la perrita a la vecina y cerramos todas las ventanas. Desde entonces revisamos todo dos veces antes de salir de viaje.";

const L03: Lesson = {
  id: "U56.L03",
  slug: "u56-l03",
  title: "¿Qué había pasado?",
  profile: "ES",
  minutes: "12–14",
  objective: "Rebuild and write a story with all four pasts.",
  version: "1",
  after: ["U56.L02"],
  activities: [
    {
      id: "U56.L03.a01",
      kind: "explain",
      step: 4,
      title: "Empieza por el final",
      concepts: ["G78", "G51"],
      blocks: [
        { kind: "text", text: "Guía: empieza por lo que encontraste (pretérito e imperfecto), vuelve atrás a lo que **había pasado** (pluscuamperfecto) y termina con lo que pasó después." },
        {
          kind: "examples",
          items: [
            { es: "Llegamos a las once. (pretérito)", en: "what happened" },
            { es: "La sala estaba llena de plumas. (imperfecto)", en: "what it was like" },
            { es: "Alguien había entrado. (pluscuamperfecto)", en: "what had happened before" },
            { es: "Desde entonces he cerrado todo. (perfecto)", en: "up to now" },
          ],
        },
        { kind: "note", text: `**In English:** choose a situation: the house in a mess when you got back from a trip, or a surprise party that went wrong. Your story is saved in your Journal. ${RUBRIC_NOTE}` },
      ],
    },
    write("U56.L03.a02", "G78", "*Completa* el esqueleto: «Cuando llegamos, la puerta ___ (estar) abierta y alguien ___ (entrar).»", ["estaba abierta y alguien había entrado", "estaba, había entrado"], "*Estaba* (what it was like) and *había entrado* (before).", { activityType: "GU", long: true, placeholder: "los dos verbos" }),
    journal(
      "U56.L03.a03",
      "G78",
      "*Escribe* tu relato (150–220 palabras): al menos tres pluscuamperfectos, tres pretéritos, dos imperfectos y dos marcadores (*cuando, entonces, al final…*).",
      MY_STORY,
      `^(?=(\\S+\\s+){149})(?!(\\S+\\s+){240})${times(3, PLUSC)}${times(3, PRET)}${times(2, IMPF)}${times(2, MARKER)}${NO_REGULARISED}${notCopy(MY_STORY)}${PARA}$`,
      "What counts: 150–220 words, three past perfects, three preterites, two imperfects and two markers.",
      { placeholder: "Cuando llegamos…" },
    ),
    wrapup(
      "U56.L03.a04",
      ["Your story is in your Journal, with the four pasts.", "Try telling a «first time» out loud (*nunca había…*): speaking is practice for now."],
      ["Next: the Unit 56 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U56.L04 — check

const NEWS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Noticia · «Aparecen las bicis de la escuela»", es: "Las doce bicicletas que habían desaparecido de una secundaria de Xalapa aparecieron ayer en un terreno cercano. Según la directora, alguien había roto el candado del patio durante las vacaciones. Un vecino había visto a dos jóvenes con las bicis y avisó a la policía. Los jóvenes, que ya habían vendido dos, devolvieron todas las demás." },
  ],
};
const CAUSE_TEXT = "El viernes no pude entrar a la oficina porque había dejado mi credencial en casa. Además, el elevador estaba descompuesto, así que subí por las escaleras.";

const L04: Lesson = {
  id: "U56.L04",
  slug: "u56-l04",
  title: "Comprobación de la Unidad 56",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can use the past perfect and narrate with the four pasts.",
  version: "1",
  after: ["U56.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U56.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Una noticia con hechos desordenados, frases con los cuatro pasados, un dictado y un párrafo con una causa anterior." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U56.L04.a02", "G78", "*Lee la noticia y contesta*: ¿qué había pasado durante las vacaciones?", NEWS, ["(candado|lock|rob|stole|desapar|disappear)"], "Alguien había roto el candado y se habían llevado las bicis.", "*Alguien había roto el candado del patio durante las vacaciones.*"),
    read("U56.L04.a03", "G78", "*Contesta*: ¿cómo se supo quiénes eran?", NEWS, ["(vecino|neighbo)"], "Un vecino los había visto con las bicis y avisó a la policía.", "*Un vecino había visto a dos jóvenes con las bicis.*"),
    read("U56.L04.a04", "G78", "*Contesta*: ¿por qué no devolvieron las doce bicis?", NEWS, ["(vend|sold|sell|dos|two|2)"], "Porque ya habían vendido dos.", "*Ya habían vendido dos.*"),
    write("U56.L04.a05", "G78", "*Completa*: «Cuando llegó la policía, los ladrones ya ___ (escapar).»", ["habían escapado"], "Before the police arrived: *habían escapado*.", { placeholder: "los verbos", wrong: [plusc("escaparon", "habían escapado")] }),
    write("U56.L04.a06", "G78", "*Completa*: «Alguien ___ (romper) la ventana antes de entrar.»", ["había roto"], "*Roto*: irregular.", { placeholder: "los verbos", wrong: [regular("había rompido", "había roto")] }),
    write("U56.L04.a07", "G78", "*Completa*: «Mientras ___ (cenar, nosotros), sonó el teléfono.»", ["cenábamos"], "Background: the imperfect.", { placeholder: "el verbo", wrong: [{ answer: "cenamos", feedback: "The ongoing action that gets interrupted: the imperfect, *cenábamos*.", tag: "preterito-por-imperfecto" }] }),
    write("U56.L04.a08", "G78", "*Completa*: «Nunca ___ (estar, yo) en un lugar tan bonito hasta ese viaje.»", ["había estado"], "*Nunca había estado*.", { placeholder: "los verbos" }),
    write("U56.L04.a09", "G78", "*Completa*: «Ya ___ (volver, ellos) de la playa cuando empezó el huracán.»", ["habían vuelto"], "*Vuelto*: irregular.", { placeholder: "los verbos", wrong: [regular("habían volvido", "habían vuelto")] }),
    write("U56.L04.a10", "G78", "*Completa*: «El año pasado ___ (viajar, yo) a Chiapas por primera vez.»", ["viajé"], "A completed action: the preterite.", { placeholder: "el verbo" }),
    write("U56.L04.a11", "G78", "*Completa*: «Le ___ (escribir, yo) tres correos, pero nunca contestó.»", ["había escrito"], "*Escrito*: irregular.", { placeholder: "los verbos", wrong: [regular("había escribido", "había escrito")], accepted: [{ answer: "escribí", feedback: "Correct as a simple sequence. *Había escrito* stresses that the emails came before his silence." }] }),
    dictation("U56.L04.a12", "G78", "When I arrived, they had already left.", ["Cuando llegué, ya se habían ido"], "*Cuando llegué, ya se habían ido.*", { long: true }),
    own(
      "U56.L04.a13",
      "G78",
      "*Escribe* un párrafo sobre un viaje o un día con contratiempos, con una causa anterior (*porque ya había…, porque no había…*).",
      CAUSE_TEXT,
      `^(?=.*${at(PLUSC)})(?=.*${at(PRET)})${NO_REGULARISED}${notCopy(CAUSE_TEXT)}${PARA}$`,
      "What counts: what happened (preterite) and an earlier cause with the past perfect.",
      { long: true },
    ),
    wrapup(
      "U56.L04.a14",
      ["Unit 56 check done: a news story, the four pasts, a dictation and an earlier cause.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 57, *Si hubiera sabido*."],
    ),
  ],
};

export const UNIT_56: Unit = {
  id: "U56",
  slug: "u56",
  number: 56,
  level: "b2",
  course: "B2.2",
  title: "Ya había salido",
  english: "Had already left",
  purpose:
    "Order the past with había + participle: what had happened before (cuando llegué, ya se habían ido), first times (nunca había visto el mar) and earlier causes. Then a mystery in a Coyoacán vecindad and your own story with the four pasts.",
  note: "The mystery is invented, set in early November around pan de muerto. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
