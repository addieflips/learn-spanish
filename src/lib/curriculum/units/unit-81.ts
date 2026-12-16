// Unit 81 — Tiempos de otros textos (Course C2.1, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §2, Unidad 81 (U81.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Verb forms that live in laws, sayings, literature and the press: the future
// subjunctive (G100) and the pretérito anterior with the -ra form used as a
// pluperfect (G101), for recognition only: the learner rewrites them in
// current Spanish and is never asked to produce them. Then -ra and -se
// (G102): both always correct as subjunctive (CC2-15); only politeness
// (quisiera) and the pluperfect value are -ra only. The club rules, the
// library's founding record, the cinema chronicle and the novel fragment
// are originals written for Sobremesa.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA } from "./a2";
import { understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_81_CONTENT_KEY = "sobremesa-lesson-content-u81";

const G100 = "G100";
const G101 = "G101";
const G102 = "G102";
/** Rewriting an old or literary form in current Spanish: comprehension (TM). */
const TM = { activityType: "TM", direction: "receptiva" } as const;

/** Catalogue senses practised in this unit. */
const CARD = {
  fueres: "v-adonde-fueres-haz-lo-que-vieres",
  seaCual: "v-sea-cual-fuere",
  albergar: "v-albergar",
  antano: "v-antano",
  otrora: "v-otrora",
  infringir: "avanzado-mas-verbos-avanzados-2-infringir",
  socio: "medio-trabajo-y-oficina-socio",
  acta: "trabajo-oficina-y-administracion-acta",
};

// ---------------------------------------------------------------------------
// U81.L01 — Quien fuere, donde fueres

const OLD_RULE =
  "Todo socio que faltare a tres asambleas, o que no cubriere su cuota, será dado de baja, salvo que justificare su ausencia.";
const SAYING_MODEL = "Cuando estás en otro lugar, haz lo que hace la gente de ahí y respeta sus costumbres.";

const L01: Lesson = {
  id: "U81.L01",
  slug: "u81-l01",
  title: "Quien fuere, donde fueres",
  profile: "GR",
  minutes: "12–14",
  objective: "Reconocer el futuro de subjuntivo en leyes, refranes y fórmulas, y decirlo en español actual.",
  version: "1",
  after: ["U80.L04"],
  activities: [
    {
      id: "U81.L01.a01",
      kind: "explain",
      step: 1,
      title: "Un tiempo que solo vive en algunos textos",
      concepts: [G100, CARD.fueres, CARD.seaCual, CARD.infringir],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Adonde fueres, haz lo que vieres.", en: "refrán: adonde vayas, haz lo que veas" },
            { es: "El que infringiere esta disposición será sancionado.", en: "ley antigua: quien infrinja" },
            { es: "Sea cual fuere el resultado, seguiremos.", en: "fórmula: sea cual sea" },
            { es: "Si el arrendatario no pagare a tiempo…", en: "contrato antiguo: si no paga" },
          ],
        },
        { kind: "text", text: "Es el **futuro de subjuntivo**. Se forma como el imperfecto de subjuntivo, con *-re* en lugar de *-ra*: *fuera → fuere, tuviera → tuviere, hablara → hablare, hiciera → hiciere*. Hoy solo vive en refranes, fórmulas fijas y textos jurídicos antiguos. Al hablar y al escribir se usa el **presente de subjuntivo** (*quien infrinja, sea cual sea*), o el **indicativo después de *si*** (*si no paga*)." },
        { kind: "note", text: "Es una forma **para leer**. Si la usas en un texto actual, no es un error de gramática, pero suena a ley de hace un siglo. Otra fórmula que sigue viva en México es la protesta de los cargos públicos: *…y si así no lo hiciere, que la Nación me lo demande* (= si no lo hago)." },
      ],
    },
    pick("U81.L01.a02", CARD.fueres, "«Adonde fueres, haz lo que vieres» quiere decir…", ["Adonde vayas, haz lo que veas.", "Adonde fuiste, hiciste lo que viste."], 0, "*Fueres* y *vieres* son futuro de subjuntivo: hoy, *vayas* y *veas*."),
    pick("U81.L01.a03", G100, "«Los que no **estuvieren** de acuerdo podrán presentar una queja.» ¿Qué forma es *estuvieren*?", ["Futuro de subjuntivo de *estar* (hoy: *estén*)", "Pretérito de *estar* (hoy: *estuvieron*)"], 0, "*Estuvie-**re**-n*: el futuro de subjuntivo. Hoy: *los que no estén de acuerdo*."),
    bank("U81.L01.a13", "G100", "*-ra* → *-re*: si *tuviera* da *tuviere*, ¿qué da *hiciera*?", ["haciere", "hiciere", "hiciré"], 1, "Se cambia solo la terminación: *hicie-ra* → *hicie-re*."),
    write("U81.L01.a04", CARD.infringir, "*Escribe* en español actual el verbo marcado: «El que **infringiere** esta disposición será sancionado.»", ["infrinja"], "Hoy: *el que infrinja* (presente de subjuntivo).", { ...TM, placeholder: "el verbo", accepted: [{ answer: "infringe", feedback: "Se entiende; para algo que puede pasar en el futuro, lo más natural es *el que infrinja*." }] }),
    write("U81.L01.a05", G100, "*Escribe* en español actual el verbo marcado: «Si el arrendatario no **pagare** a tiempo, se aplicará una penalización.»", ["paga"], "Después de *si*, indicativo: *si no paga a tiempo*.", { ...TM, placeholder: "el verbo", wrong: [{ answer: "pague", feedback: "Después de *si* (condición real), indicativo: *si no paga*.", tag: "si-subjuntivo" }] }),
    write("U81.L01.a06", CARD.seaCual, "*Escribe* en español actual el verbo marcado: «Sea cual **fuere** el resultado, seguiremos adelante.»", ["sea"], "Hoy: *sea cual sea el resultado*.", { ...TM, placeholder: "el verbo", wrong: [{ answer: "fuera", feedback: "*Fuere* no es *fuera*: aquí habla del futuro. Hoy: *sea cual sea*.", tag: "futuro-subj-produccion" }] }),
    write("U81.L01.a07", G100, "*Escribe* en español actual el verbo marcado: «Lo que **hubiere** que pagar se pagará al final.»", ["haya"], "Hoy: *lo que haya que pagar*.", { ...TM, placeholder: "el verbo", wrong: [{ answer: "hubiera", feedback: "*Hubiere* no es *hubiera*: hoy, *lo que haya que pagar*.", tag: "futuro-subj-produccion" }] }),
    write("U81.L01.a08", G100, "*Escribe* en español actual el verbo marcado: «Cuando el alumno **cumpliere** dieciocho años, podrá votar en la asamblea.»", ["cumpla"], "Después de *cuando* con sentido futuro, presente de subjuntivo: *cuando cumpla*.", { ...TM, placeholder: "el verbo" }),
    write("U81.L01.a09", G100, "*Escribe* en español actual el verbo marcado: «Venga lo que **viniere**, no me rindo.»", ["venga"], "Hoy: *venga lo que venga*.", { ...TM, placeholder: "el verbo" }),
    write("U81.L01.a10", G100, "*Reescribe* en español actual este artículo de un reglamento de 1950: «Todo socio que faltare a tres asambleas, o que no cubriere su cuota, será dado de baja, salvo que justificare su ausencia.»", ["Todo socio que falte a tres asambleas, o que no cubra su cuota, será dado de baja, salvo que justifique su ausencia."], "*Que falte…, que no cubra (o pague)…, salvo que justifique…*: presente de subjuntivo.", {
      ...TM,
      long: true,
      placeholder: "el artículo en español actual",
      pattern: "^(?=.*falte)(?=.*(cubra|pague))(?=.*justifique)(?!.*(faltare|cubriere|justificare))[^<>{}]+$",
      wrong: [{ answer: "Todo socio que faltara a tres asambleas, o que no cubriera su cuota, será dado de baja, salvo que justificara su ausencia.", feedback: "*-re* no se cambia por *-ra*: habla del futuro. Hoy, presente de subjuntivo: *que falte, que no cubra, salvo que justifique*.", tag: "futuro-subj-produccion" }],
    }),
    own(
      "U81.L01.a11",
      CARD.fueres,
      "*Explica* con tus palabras el refrán «Adonde fueres, haz lo que vieres» (una o dos oraciones).",
      SAYING_MODEL,
      `^${words(6)}(?!(\\S+\\s+){60})(?=.*(costumbre|como (lo )?hace|lo que hace|lo que hacen|como hacen|adapt|respet|integr|igual que))(?=.*(lugar|pa[ií]s|donde|sitio|vayas|est[eé]s|visit|ciudad|otra parte|otro lado))${notCopy(SAYING_MODEL)}${PARA}$`,
      "Lo que cuenta: que en otro lugar hay que adaptarse a sus costumbres, dicho con tus palabras.",
      { long: true, placeholder: "tu explicación" },
    ),
    wrapup(
      "U81.L01.a12",
      ["Futuro de subjuntivo: *fuere, tuviere, hiciere*. Solo en refranes, fórmulas y leyes antiguas.", "Hoy: presente de subjuntivo (*quien infrinja, sea cual sea*) o indicativo después de *si* (*si no paga*)."],
      ["Después: otro tiempo de los libros, *apenas hubo terminado*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U81.L02 — Apenas hubo terminado

const CINEMA_P = [
  "El cine Olimpia, que durante cuarenta años albergara las funciones de los domingos de toda la colonia, cerró sus puertas en 1998.",
  "Su último dueño, don Ramiro Sáenz, quien fuera también proyeccionista y taquillero, recuerda la noche final: «Apenas hubo terminado la película, la gente se quedó sentada, sin aplaudir. Nadie quería salir».",
  "Hoy, donde antaño se formaban filas de una cuadra, hay un estacionamiento. Solo queda, en la esquina, la marquesina oxidada que otrora anunciara a las estrellas del cine de oro.",
];
const CINEMA: Block = {
  kind: "dialogue",
  lines: CINEMA_P.map((es, i) => ({ who: i === 0 ? `Crónica · «La Voz de Santa María» (1/${CINEMA_P.length})` : `(${i + 1}/${CINEMA_P.length})`, es })),
};
const WHY_MODEL = "Porque *que fuera* suena más literario y solemne, propio de la prensa; *que había sido* es más neutro.";

const L02: Lesson = {
  id: "U81.L02",
  slug: "u81-l02",
  title: "Apenas hubo terminado",
  profile: "GR",
  minutes: "12–14",
  objective: "Reconocer el pretérito anterior y el -ra con valor de «había + participio» en literatura y prensa.",
  version: "1",
  after: ["U81.L01"],
  activities: [
    {
      id: "U81.L02.a01",
      kind: "explain",
      step: 1,
      title: "Lo que pasó justo antes",
      concepts: [G101, CARD.albergar, CARD.antano, CARD.otrora],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Apenas hubo terminado la cena, se levantó.", en: "= apenas terminó (o había terminado)" },
            { es: "En cuanto hubo firmado, se arrepintió.", en: "= en cuanto firmó" },
            { es: "la casa donde naciera el poeta", en: "= donde había nacido (o nació)" },
            { es: "el que fuera presidente del club", en: "= el que había sido (o fue)" },
          ],
        },
        { kind: "text", text: "El **pretérito anterior** (*hube, hubiste, hubo, hubimos, hubieron* + participio) dice que algo pasó **inmediatamente antes**, casi siempre después de *apenas, en cuanto, tan pronto como, cuando, una vez que*. Hoy se usa el pretérito o el pluscuamperfecto. El **-ra con valor de «había + participio»** (*donde naciera*) es frecuente en la prensa y en textos literarios o solemnes; viene del latín, donde *-ra* era un pluscuamperfecto." },
        { kind: "note", text: "Al escribir tú, prefiere *había nacido* o *nació*: no es un error, pero fuera de esos textos suena rebuscado. Palabras que suelen acompañarlo: *antaño* (hace mucho tiempo), *otrora* (en otro tiempo), *albergar* (dar lugar, contener)." },
        CINEMA,
      ],
    },
    pick("U81.L02.a02", G101, "«Apenas hubo terminado la película, la gente se quedó sentada.» ¿Cuándo se quedó sentada la gente?", ["Justo después de que terminó la película", "Antes de que terminara la película"], 0, "El pretérito anterior marca lo inmediatamente anterior: primero terminó, enseguida se quedaron sentados.", { scene: CINEMA }),
    pick("U81.L02.a03", G101, "«el cine que durante cuarenta años **albergara** las funciones»: ¿qué es aquí *albergara*?", ["«había albergado»: un -ra con valor de pasado", "Un subjuntivo de deseo o de hipótesis"], 0, "No hay deseo ni hipótesis: cuenta un hecho pasado. *Albergara* = *había albergado*.", { scene: CINEMA, wrong: { 1: { feedback: "Aquí no hay *si*, *ojalá* ni *que* de deseo: es un hecho. *Albergara* = *había albergado*.", tag: "ra-pluscuamperfecto-lectura" } } }),
    pick("U81.L02.a04", G101, "«Ojalá **viniera** más gente al cine.» ¿Qué es aquí *viniera*?", ["Un imperfecto de subjuntivo (un deseo)", "«había venido»"], 0, "Después de *ojalá*, es el subjuntivo de siempre: un deseo."),
    pick("U81.L02.a05", G101, "«La marquesina que otrora **anunciara** a las estrellas»: ¿qué es aquí *anunciara*?", ["«había anunciado»: un -ra con valor de pasado", "Un subjuntivo de deseo"], 0, "*Otrora* (en otro tiempo) lo deja claro: *que había anunciado*.", { scene: CINEMA, wrong: { 1: { feedback: "Cuenta un hecho pasado: *anunciara* = *había anunciado*.", tag: "ra-pluscuamperfecto-lectura" } } }),
    write("U81.L02.a06", G101, "*Reescribe* en español actual: «En cuanto hubo firmado, se arrepintió.»", ["En cuanto firmó, se arrepintió."], "*En cuanto firmó* (o *había firmado*), *se arrepintió*.", { ...TM, long: true, placeholder: "en español actual", pattern: "^en cuanto (firm[oó]|hab[ií]a firmado),? se arrepinti[oó]$" }),
    write("U81.L02.a07", G101, "*Reescribe* en español actual: «Apenas se hubieron ido los invitados, empezó a llover.»", ["Apenas se fueron los invitados, empezó a llover."], "*Apenas se fueron* (o *se habían ido*) *los invitados…*", { ...TM, long: true, placeholder: "en español actual", pattern: "^apenas se (fueron|hab[ií]an ido) los invitados,? empez[oó] a llover$" }),
    write("U81.L02.a08", CARD.albergar, "*Reescribe* en español actual (sin *-ra*): «El edificio, que albergara el cine de la colonia, hoy es un estacionamiento.»", ["El edificio, que había albergado el cine de la colonia, hoy es un estacionamiento."], "*Que había albergado* (o *que albergó*).", {
      ...TM,
      long: true,
      placeholder: "en español actual",
      pattern: "^el edificio,? (que|donde) (hab[ií]a albergado|albergó|alberg[oó]|tuvo|hab[ií]a tenido|estuvo|hab[ií]a estado) (el cine|antes el cine)[^<>{}]*,? hoy es un estacionamiento$",
      wrong: [{ answer: "El edificio, que albergue el cine de la colonia, hoy es un estacionamiento.", feedback: "No es un subjuntivo: cuenta el pasado. *Que había albergado*.", tag: "ra-pluscuamperfecto-lectura" }],
    }),
    write("U81.L02.a09", G101, "*Reescribe* en español actual (sin *-ra*): «La casa donde naciera el poeta es hoy un museo.»", ["La casa donde nació el poeta es hoy un museo."], "*Donde nació* (o *había nacido*).", { ...TM, long: true, placeholder: "en español actual", pattern: "^la casa (donde|en (la )?que) (naci[oó]|hab[ií]a nacido) el poeta es hoy un museo$" }),
    write("U81.L02.a10", G101, "*Reescribe* en español actual (sin *-ra*): «El que fuera presidente del club murió ayer.»", ["El que fue presidente del club murió ayer."], "*El que fue* (o *había sido*) *presidente…*", { ...TM, long: true, placeholder: "en español actual", pattern: "^(el que|quien) (fue|hab[ií]a sido) presidente del club muri[oó] ayer$" }),
    understand("U81.L02.a11", CARD.antano, "Crónica: ¿qué era el cine Olimpia para la colonia, y qué hay hoy en su lugar?", CINEMA, ["(domingo|funci[oó]n|funciones|pel[ií]culas|todos|la colonia|cine)", "estacionamiento"], "El lugar de las funciones de los domingos para toda la colonia; hoy es un estacionamiento.", "*Antaño* = hace mucho tiempo; *otrora* = en otro tiempo."),
    understand("U81.L02.a12", G101, "Crónica: ¿qué hizo la gente justo cuando terminó la última película?", CINEMA, ["(sentad|se qued[oó]|no (se )?(quer[ií]an?|quisieron) (salir|irse)|no sali)"], "Se quedó sentada, sin aplaudir: nadie quería salir.", "*Apenas hubo terminado* = justo después de terminar."),
    own(
      "U81.L02.a13",
      G101,
      "¿Por qué crees que el periodista escribió «quien **fuera** también proyeccionista» y no «quien **había sido** también proyeccionista»? (una o dos oraciones)",
      WHY_MODEL,
      `^${words(6)}(?!(\\S+\\s+){60})(?=.*(literari|solemne|formal|elegante|period[ií]stic|prensa|estilo|bonito|culto|escrito|po[eé]tic|antigu|cl[aá]sic|registro))${notCopy(WHY_MODEL)}[^<>{}]+$`,
      "Lo que cuenta: que es una elección de estilo (literario, solemne, propio de la prensa), dicha con tus palabras.",
      { long: true, placeholder: "tu explicación" },
    ),
    wrapup(
      "U81.L02.a14",
      ["*Apenas hubo terminado* = apenas terminó: lo inmediatamente anterior.", "*Donde naciera, quien fuera*: -ra con valor de «había + participio», en prensa y literatura."],
      ["Después: *-ra* y *-se*, las dos formas del imperfecto de subjuntivo."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U81.L03 — -ra y -se

const GRANDMA = "Mi abuela quería que yo estudiara medicina. Me pedía que leyera todas las noches y que no saliera con mis amigos. Si hubiera sabido lo que iba a pasar, no habría insistido tanto.";
const QUISIERA_MODEL = "Porque *quisiera* aquí no es un subjuntivo de verdad: funciona como un condicional de cortesía (*querría*), y ese uso solo lo tiene la forma en *-ra*.";

const L03: Lesson = {
  id: "U81.L03",
  slug: "u81-l03",
  title: "-ra y -se",
  profile: "GR",
  minutes: "12–14",
  objective: "Saber que las dos formas del imperfecto de subjuntivo son correctas y elegir según el registro.",
  version: "1",
  after: ["U81.L02"],
  activities: [
    {
      id: "U81.L03.a01",
      kind: "explain",
      step: 1,
      title: "Dos formas, el mismo subjuntivo",
      concepts: [G102],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Si tuviera tiempo · si tuviese tiempo", en: "las dos correctas, el mismo significado" },
            { es: "Le pedí que me esperara · que me esperase", en: "las dos correctas" },
            { es: "Quisiera un café, por favor.", en: "cortesía: solo -ra (también debiera, pudiera)" },
            { es: "la casa donde naciera el poeta", en: "«había nacido»: solo -ra" },
          ],
        },
        { kind: "text", text: "En México se dice casi siempre **-ra**; **-se** aparece más en textos escritos, formales o literarios, y en España es más frecuente también al hablar. Como subjuntivo, las dos son correctas siempre: nadie te va a corregir *tuviese*. Hay **dos límites**: solo *-ra* sirve como cortesía en lugar del condicional (*quisiera, debiera, pudiera*), y solo *-ra* tiene el valor de «había + participio» de la lección anterior." },
      ],
    },
    pick("U81.L03.a02", G102, "«Si tuviese tiempo, iría contigo.» ¿Es correcto?", ["Sí: *tuviese* = *tuviera*", "No: en México solo se dice *tuviera*"], 0, "Las dos son correctas; en México *tuviera* es más frecuente al hablar.", { wrong: { 1: { feedback: "*-se* es tan correcto como *-ra*; en México solo es menos frecuente al hablar." } } }),
    pick("U81.L03.a03", G102, "Para pedir un café con cortesía:", ["Quisiera un café, por favor.", "Quisiese un café, por favor."], 0, "Como cortesía (en lugar de *querría*), solo *quisiera*.", { wrong: { 1: { feedback: "Como cortesía, solo *-ra*: *quisiera*.", tag: "se-cortesia" } } }),
    bank("U81.L03.a15", "G102", "*-ra* → *-se*: *tuviera* → *tuviese*. ¿Y *pudiera*?", ["pudiese", "pudese", "podiese"], 0, "Se cambia solo *-ra* por *-se*: *pudie-se*."),
    write("U81.L03.a04", G102, "*Escribe* la forma en *-se*: «Le pedí que me **esperara**.»", ["esperase"], "*Esperara → esperase*.", { placeholder: "la forma en -se" }),
    write("U81.L03.a05", G102, "*Escribe* la forma en *-se*: «Ojalá **lloviera** esta noche.»", ["lloviese"], "*Lloviera → lloviese*.", { placeholder: "la forma en -se" }),
    write("U81.L03.a06", G102, "*Escribe* la forma en *-se*: «Nos dijo que **fuéramos** temprano.»", ["fuésemos"], "*Fuéramos → fuésemos* (con tilde, como *fuéramos*).", { placeholder: "la forma en -se", accepted: [{ answer: "fuesemos", feedback: "Lleva tilde, como *fuéramos*: *fuésemos*.", tag: "tilde" }] }),
    write("U81.L03.a07", G102, "*Escribe* la forma en *-se*: «No creí que lo **dijeran** en serio.»", ["dijesen"], "*Dijeran → dijesen*.", { placeholder: "la forma en -se" }),
    write("U81.L03.a08", G102, "*Escribe* la forma en *-se*: «Si **hiciera** buen tiempo, saldríamos.»", ["hiciese"], "*Hiciera → hiciese*.", { placeholder: "la forma en -se" }),
    write("U81.L03.a09", G102, "*Escribe* la forma en *-ra*: «Esperaba que me **llamases**.»", ["llamaras"], "*Llamases → llamaras*.", { placeholder: "la forma en -ra" }),
    pick("U81.L03.a10", G102, "¿En cuál de estas oraciones **no** se puede cambiar *-ra* por *-se*?", ["Quisiera hacer una pregunta.", "Ojalá viniera pronto."], 0, "*Quisiera* de cortesía funciona como un condicional: solo *-ra*. *Ojalá viniera / viniese*: las dos.", { wrong: { 1: { feedback: "*Ojalá viniese* es correcto. La que no cambia es la de cortesía: *quisiera*.", tag: "se-cortesia" } } }),
    pick("U81.L03.a11", G102, "«La casa donde naciera el poeta.» ¿Se puede decir «donde naciese»?", ["No: aquí *-ra* significa «había nacido», y *-se* no tiene ese valor", "Sí: *-ra* y *-se* son siempre iguales"], 0, "*-se* es solo subjuntivo; el valor de «había + participio» es solo de *-ra*.", { wrong: { 1: { feedback: "Como subjuntivo sí, pero aquí *naciera* = *había nacido*, y ese valor solo lo tiene *-ra*.", tag: "se-pluscuamperfecto" } } }),
    own(
      "U81.L03.a12",
      G102,
      "*Explica* por qué en «Quisiera hacer una pregunta» no se dice *quisiese* (una o dos oraciones).",
      QUISIERA_MODEL,
      `^${words(6)}(?!(\\S+\\s+){60})(?=.*(cortes|amable|educad|suave|pedir|condicional|querr[ií]a|formal|petici[oó]n|amabilidad))${notCopy(QUISIERA_MODEL)}[^<>{}]+$`,
      "Lo que cuenta: que es una fórmula de cortesía (como un condicional, *querría*), y ese uso es solo de *-ra*.",
      { long: true, placeholder: "tu explicación" },
    ),
    write("U81.L03.a13", G102, `*Reescribe* en registro literario, con al menos dos verbos en *-se*: «${GRANDMA}»`, ["Mi abuela quería que yo estudiase medicina. Me pedía que leyese todas las noches y que no saliese con mis amigos. Si hubiese sabido lo que iba a pasar, no habría insistido tanto."], "*Estudiase, leyese, saliese, hubiese sabido*. (*No habría insistido* es condicional: no cambia.)", {
      long: true,
      placeholder: "el párrafo con -se",
      pattern: `^(?=(.*?(estudiase|leyese|saliese|hubiese)){2})(?=.*abuela)(?!.*(habr[ií]ase|insistiese tanto))${notCopy(GRANDMA)}[^<>{}]+$`,
    }),
    wrapup(
      "U81.L03.a14",
      ["*-ra* y *-se*: las dos correctas como subjuntivo; en México, *-ra* al hablar.", "Solo *-ra*: la cortesía (*quisiera*) y el valor de «había + participio» (*donde naciera*)."],
      ["Después: la comprobación de la unidad, en un día o dos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U81.L04 — Comprobación de la Unidad 81

const ACT =
  "En la Ciudad de México, a los quince días del mes de mayo de mil novecientos treinta y dos, reunidos los vecinos de la colonia Santa María, acordaron fundar la Biblioteca Popular «Sor Juana». Todo vecino que lo deseare podrá solicitar libros en préstamo. El que no devolviere un libro en el plazo de quince días pagará una multa de diez centavos. Si alguno de los socios faltare a tres reuniones, perderá su derecho a voto. Sea cual fuere su condición, ningún vecino será excluido de la lectura.";
const AMALIA =
  "Apenas hubo cerrado la puerta, Amalia comprendió que no volvería. La casa, que fuera de sus abuelos y antes de sus bisabuelos, quedaba a oscuras detrás de ella. Durante años había creído que algún día regresaría, que bastaría con que alguien la llamase para dejarlo todo. Pero nadie había llamado. Caminó hasta la esquina sin voltear, como si la calle entera la estuviese mirando.";
const CHECK_TEXTS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Texto 1 · acta de fundación de una biblioteca (1932)", es: ACT },
    { who: "Texto 2 · fragmento de una novela", es: AMALIA },
  ],
};

const L04: Lesson = {
  id: "U81.L04",
  slug: "u81-l04",
  title: "Comprobación de la Unidad 81",
  profile: "CP",
  minutes: "14–16",
  objective: "Demostrar sin ayuda que lees formas antiguas y literarias, y que eliges bien entre -ra y -se.",
  version: "1",
  after: ["U81.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U81.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 81",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas ni glosas. Un acta de 1932 y el fragmento de una novela: formas en español actual, preguntas de comprensión y *-ra / -se*. Nada se bloquea: puedes seguir y repasar." },
        CHECK_TEXTS,
      ],
    },
    write("U81.L04.a02", CARD.acta, "Acta: *escribe* en español actual el verbo de «Todo vecino que lo **deseare**».", ["desee"], "Hoy: *todo vecino que lo desee*.", { ...TM, placeholder: "el verbo", scene: CHECK_TEXTS, wrong: [{ answer: "deseara", feedback: "Habla del futuro: *que lo desee*.", tag: "futuro-subj-produccion" }] }),
    write("U81.L04.a03", G100, "Acta: *escribe* en español actual el verbo de «El que no **devolviere** un libro».", ["devuelva"], "Hoy: *el que no devuelva un libro*.", { ...TM, placeholder: "el verbo", scene: CHECK_TEXTS }),
    write("U81.L04.a04", CARD.socio, "Acta: *escribe* en español actual el verbo de «Si alguno de los socios **faltare** a tres reuniones».", ["falta"], "Después de *si*, indicativo: *si alguno falta*.", { ...TM, placeholder: "el verbo", scene: CHECK_TEXTS, wrong: [{ answer: "falte", feedback: "Después de *si*, indicativo: *si alguno falta*.", tag: "si-subjuntivo" }] }),
    write("U81.L04.a05", CARD.seaCual, "Acta: *escribe* en español actual «Sea cual **fuere** su condición».", ["Sea cual sea su condición"], "*Sea cual sea su condición*.", { ...TM, long: true, placeholder: "en español actual", scene: CHECK_TEXTS, pattern: "^sea cual sea su condici[oó]n$" }),
    understand("U81.L04.a06", G101, "Novela: ¿qué comprendió Amalia, y en qué momento?", CHECK_TEXTS, ["(no (iba a |va a )?(volver|regresar)|nunca|para siempre|no volver[ií]a|no regresar[ií]a)", "(cerr|puerta|sali)"], "Que no iba a volver; lo comprendió justo después de cerrar la puerta.", "*Apenas hubo cerrado* = justo después de cerrar."),
    understand("U81.L04.a07", G101, "Novela: ¿qué quiere decir «la casa, que **fuera** de sus abuelos»?", CHECK_TEXTS, ["(hab[ií]a sido|fue|era|pertenec|perteneci)", "abuel"], "Que la casa había sido de sus abuelos (antes, de sus bisabuelos).", "*Que fuera* = *que había sido*: -ra con valor de pasado."),
    understand("U81.L04.a08", G102, "Novela: durante años, ¿qué esperaba Amalia?", CHECK_TEXTS, ["llam"], "Que alguien la llamara (*llamase*) para dejarlo todo y regresar; pero nadie llamó.", "*Que alguien la llamase* = *la llamara*."),
    write("U81.L04.a09", G102, "*Escribe* la forma en *-ra* de «como si la calle entera la **estuviese** mirando».", ["estuviera"], "*Estuviese → estuviera*.", { placeholder: "la forma en -ra" }),
    write("U81.L04.a10", G102, "*Escribe* la forma en *-se*: «Le pedimos que **trajera** el acta.»", ["trajese"], "*Trajera → trajese*.", { placeholder: "la forma en -se" }),
    pick("U81.L04.a11", G102, "En una carta formal: «___ pedirle un favor.»", ["Quisiera", "Quisiese"], 0, "La cortesía va con *-ra*: *quisiera*.", { wrong: { 1: { feedback: "Como cortesía, solo *quisiera*.", tag: "se-cortesia" } } }),
    wrapup(
      "U81.L04.a12",
      ["Comprobación de la Unidad 81 terminada: formas de leyes y refranes, tiempos literarios, *-ra / -se*.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: los recursos retóricos (Unidad 82)."],
    ),
  ],
};

export const UNIT_81: Unit = {
  id: "U81",
  slug: "u81",
  number: 81,
  level: "c2",
  course: "C2.1",
  title: "Tiempos de otros textos",
  english: "Tenses of other texts",
  purpose:
    "Leer sin detenerte las formas de las leyes, los refranes y la literatura (el futuro de subjuntivo, el pretérito anterior, el -ra de «había + participio») y elegir entre -ra y -se.",
  note: "Formas para leer: ninguna actividad pide el futuro de subjuntivo ni el pretérito anterior en un texto propio. -ra y -se son siempre correctas como subjuntivo (CC2-15). Textos originales.",
  lessons: [L01, L02, L03, L04],
};
