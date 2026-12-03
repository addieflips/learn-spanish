// Unit 60 — Se dice (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 60 (U60.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The impersonal *se* and the passive *se* (G82): the verb agrees with the
// thing (*se vende una casa, se venden casas*). *Se vende casas* appears on
// real signs in Mexico: the lesson says so without mocking it [V], models
// *se venden*, and counts it as an error in production. The passive with
// *ser* (G83) is for recognising only (news, history, legal texts) and is
// rewritten in the active or with *se*. The condo rules, the library, the
// building and its plaque are invented. *Roof garden* is a frequent
// anglicism in Mexican property ads [V].
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, read, turn, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CLITICS, SUBJ } from "./b1";
import { noIndAfter } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_60_CONTENT_KEY = "sobremesa-lesson-content-u60";

const CARD = {
  rentan: "frases-avanzado-se-dice-se-vende-se-rentan-departamentos",
  mole: "frases-avanzado-se-dice-se-vende-como-se-prepara-el-mole",
  fumar: "frases-avanzado-se-dice-se-vende-no-se-puede-fumar-aqui",
  busca: "frases-avanzado-se-dice-se-vende-se-busca-ayudante-de-cocina",
  dice: "frases-avanzado-se-dice-se-vende-se-dice-que-va-a-subir-la-gasolina",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** A *se* + third-person present (*se vende, se venden, no se puede, se le agrega*). */
const SE = "(no )?se (le |les )?[a-záéíóúñü]+(a|an|e|en)";
/** A singular *se* verb followed by a plural noun (*se vende casas, se lava los chiles*); times and amounts don't count (*se cocina dos horas*). */
const SE_DISAGREE = `se [a-záéíóúñü]+(a|e) (los |las |unos |unas |dos |tres |cuatro |muchos |muchas |[0-9]+ )?(?!(horas|minutos|d[ií]as|semanas|veces|segundos|a[ñn]os|meses|antes|despu[eé]s|m[aá]s|menos|adem[aá]s|apenas|entonces|lunes|martes|mi[eé]rcoles|jueves|viernes|tres|dos)(?=[ ,.;:!?]|$))[a-záéíóúñü]+(os|as|es)`;
const NO_SE_DISAGREE = `(?!.*${at(SE_DISAGREE)})`;
/** Never a plural impersonal *se* before *que* (*se dicen que*). */
const NO_SE_PLURAL = `(?!.*${at("se (dicen|creen|saben|esperan|piensan|comentan|rumoran) que")})`;
/** *Se espera que* + subjunctive, never indicative. */
const NO_SE_ESPERA_IND = noIndAfter("se espera que");
const SE_ESPERA = `se espera que ${CLITICS}${SUBJ}`;

const agree = (answer: string, form: string) => ({
  answer,
  feedback: `The verb agrees with the thing: *${form}*. You'll see the singular on real signs, but write it like this.`,
  tag: "se-concordancia",
});
const esperaInd = (answer: string, form: string) => ({
  answer,
  feedback: `*Se espera que*, like *espero que*, takes the subjunctive: *${form}*.`,
  tag: "se-espera-indicativo",
});
const plural = (answer: string, form: string) => ({
  answer,
  feedback: `With *que* there's no thing to agree with: always singular, *${form}*.`,
  tag: "se-impersonal-plural",
});

// ---------------------------------------------------------------------------
// U60.L01

const RECIPE = "Primero se lavan los chiles y se tuestan en el comal. Luego se pelan, se les quitan las semillas y se rellenan de queso. Al final se capean y se fríen.";
const NOTICE = "Papelería La Golondrina: Se sacan copias a color. Se venden útiles escolares. Se aceptan tarjetas. Se busca ayudante de medio tiempo.";

const L01: Lesson = {
  id: "U60.L01",
  slug: "u60-l01",
  title: "Se vende, se venden",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the passive se with agreement: se vende una casa, se venden casas.",
  version: "1",
  after: ["U59.L05"],
  activities: [
    {
      id: "U60.L01.a01",
      kind: "explain",
      step: 2,
      title: "El verbo concuerda con la cosa",
      concepts: ["G82"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Se vende una casa. · Se venden casas.", en: "the verb agrees with the thing" },
            { es: "Se necesitan meseros.", en: "waiters needed" },
            { es: "En esta tienda se aceptan tarjetas.", en: "cards accepted" },
            { es: "Primero se lavan los chiles.", en: "in recipes and instructions" },
            { es: "Aquí se habla inglés.", en: "English spoken here" },
          ],
        },
        { kind: "text", text: "Ya conoces *se renta* (Unidad 30). Con *se* no importa quién lo hace: lo importante es la cosa, y el verbo concuerda con ella. Se usa en anuncios, recetas, instrucciones y para describir procesos." },
        { kind: "text", text: "En letreros de verdad vas a ver *se vende casas* o *se renta cuartos*: se entiende, pero escribe *se venden casas, se rentan cuartos*. Con personas indeterminadas, *se buscan meseros*; con una persona concreta, *se busca a la señora Ruiz*." },
        { kind: "note", text: "**In English:** *se venden casas* = houses for sale / houses are sold. *El trámite* is a formal process (a permit, an ID); *el comprobante de domicilio* is proof of address." },
      ],
    },
    write("U60.L01.a02", "G82", "*Corrige* el letrero: «Se vende casas.»", ["Se venden casas"], "*Se venden casas*: plural, like *casas*.", { activityType: "GU", long: true }),
    write("U60.L01.a03", "G82", "*Corrige* el letrero: «Se renta cuartos para estudiantes.»", ["Se rentan cuartos para estudiantes"], "*Se rentan cuartos*.", { activityType: "GU", long: true }),
    write("U60.L01.a04", CARD.busca, "*Completa* el letrero: «Se ___ (necesitar) meseros.»", ["necesitan"], "*Meseros* is plural: *se necesitan*.", { placeholder: "el verbo", wrong: [agree("necesita", "se necesitan meseros")] }),
    write("U60.L01.a05", "G82", "*Completa*: «En esta tienda se ___ (aceptar) tarjetas.»", ["aceptan"], "*Se aceptan tarjetas*.", { placeholder: "el verbo", wrong: [agree("acepta", "se aceptan tarjetas")] }),
    write("U60.L01.a06", "G82", "*Completa* la receta: «Se ___ (cocinar) los frijoles con epazote.»", ["cocinan"], "*Se cocinan los frijoles*.", { placeholder: "el verbo", wrong: [agree("cocina", "se cocinan los frijoles")] }),
    write("U60.L01.a07", "G82", "*Completa*: «Aquí se ___ (hablar) inglés.»", ["habla"], "One language: *se habla*.", { placeholder: "el verbo" }),
    write("U60.L01.a08", CARD.rentan, "*Completa*: «Se ___ (rentar) departamento amueblado.»", ["renta"], "One apartment: *se renta*.", { placeholder: "el verbo" }),
    write("U60.L01.a09", "G82", "*Completa* la receta: «Primero se ___ (lavar) los chiles.»", ["lavan"], "*Se lavan los chiles*.", { placeholder: "el verbo", wrong: [agree("lava", "se lavan los chiles")] }),
    write("U60.L01.a10", "G82", "*Completa*: «Para el trámite se ___ (solicitar) comprobante de domicilio.»", ["solicita", "pide"], "One proof of address: *se solicita*.", { placeholder: "el verbo" }),
    write("U60.L01.a11", "G82", "*Completa*: «Se ___ (requerir) dos identificaciones.»", ["requieren", "piden"], "Two IDs: *se requieren*.", { placeholder: "el verbo", wrong: [agree("requiere", "se requieren dos identificaciones")] }),
    pick("U60.L01.a12", CARD.busca, "Un restaurante busca personal. ¿Qué anuncio es el más natural?", ["Se buscan meseros con experiencia.", "Se busca a meseros con experiencia."], 0, "Undetermined people: *se buscan meseros*. *Se busca a* is for a specific person (*se busca a la señora Ruiz*).", {
      wrong: { 1: { feedback: "With people you don't know yet, *se buscan meseros*; *se busca a* is for a specific person.", tag: "se-con-persona" } },
    }),
    own(
      "U60.L01.a13",
      CARD.mole,
      "*Explica* cómo se prepara un platillo que conoces, con al menos cuatro *se*.",
      RECIPE,
      `^${times(4, SE)}${NO_SE_DISAGREE}${notCopy(RECIPE)}${PARA}$`,
      "What counts: four steps with *se*, the verb agreeing with the thing (*se lavan los chiles, se pica la cebolla*).",
      { long: true },
    ),
    own(
      "U60.L01.a14",
      "G82",
      "*Escribe* el aviso de una tienda de tu colonia: qué se vende, qué se acepta, qué se busca…",
      NOTICE,
      `^${times(3, SE)}${NO_SE_DISAGREE}${notCopy(NOTICE)}${PARA}$`,
      "What counts: three lines with *se* that agree (*se venden…, se aceptan…*).",
      { long: true },
    ),
    wrapup(
      "U60.L01.a15",
      ["*Se* + verb that agrees with the thing: *se vende una casa, se venden casas*.", "Recipes and instructions: *primero se lavan, luego se pica…*"],
      ["Next: *se dice que, se cree que, no se puede*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U60.L02

const MY_CITY = "En mi ciudad se come muy temprano. Se dice que el mejor pan está en el centro. Se puede caminar de noche. No se puede estacionar en la avenida. Se espera que abran un parque nuevo.";
const METRO = "En el metro se puede llevar mochila, pero no se puede comer. Se recomienda no ir en hora pico, y se tiene que comprar una tarjeta.";

const L02: Lesson = {
  id: "U60.L02",
  slug: "u60-l02",
  title: "Se dice que, se cree que",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the impersonal se to generalise and to pass on information without a source.",
  version: "1",
  after: ["U60.L01"],
  activities: [
    {
      id: "U60.L02.a01",
      kind: "explain",
      step: 2,
      title: "Sin decir quién",
      concepts: ["G82"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Se dice que va a subir el pasaje.", en: "they say the fare is going up" },
            { es: "Se cree que… · Se sabe que…", en: "it's believed… · it's known…" },
            { es: "Se espera que llueva toda la semana.", en: "+ subjunctive, like espero que" },
            { es: "Se recomienda llevar suéter. · No se puede estacionar aquí.", en: "+ infinitive" },
            { es: "En México se come tarde.", en: "a generalisation" },
          ],
        },
        { kind: "text", text: "Cuando no hay cosa, el verbo va **siempre en singular**: *se dice que, se vive bien aquí*. En México también es muy frecuente *dicen que* (sin sujeto) y *uno*: *Uno nunca sabe.*" },
        { kind: "note", text: "**In English:** *se dice que* = people say / it's said that. *El pasaje* is the bus or metro fare." },
      ],
    },
    write("U60.L02.a02", CARD.dice, "*Transforma* con *se*: «Dicen que va a subir el pasaje.»", ["Se dice que va a subir el pasaje"], "*Se dice que…*", { activityType: "GU", long: true, wrong: [plural("Se dicen que va a subir el pasaje", "se dice que")] }),
    write("U60.L02.a03", "G82", "*Transforma* con *se*: «La gente cree que va a llover.»", ["Se cree que va a llover"], "*Se cree que…*", { activityType: "GU", long: true }),
    write("U60.L02.a04", "G82", "*Completa*: «Se espera que ___ (llover) toda la semana.»", ["llueva"], "*Se espera que* + subjunctive: *llueva*.", { placeholder: "el verbo", wrong: [esperaInd("llueve", "llueva")] }),
    write("U60.L02.a05", "G82", "*Completa*: «Se ___ (decir) que el nuevo mercado abre en mayo.»", ["dice"], "Always singular: *se dice que*.", { placeholder: "el verbo", wrong: [plural("dicen", "se dice que")] }),
    write("U60.L02.a06", CARD.fumar, "*Completa* el letrero: «No se ___ (poder) estacionar.»", ["puede"], "*No se puede* + infinitive.", { placeholder: "el verbo", wrong: [plural("pueden", "no se puede")] }),
    write("U60.L02.a07", "G82", "*Completa*: «En México se ___ (comer) tarde.»", ["come"], "A generalisation: *se come*.", { placeholder: "el verbo" }),
    write("U60.L02.a08", "G82", "*Completa*: «Se ___ (recomendar) llevar suéter en la noche.»", ["recomienda"], "*Se recomienda* + infinitive.", { placeholder: "el verbo" }),
    write("U60.L02.a09", "G82", "*Completa*: «Se espera que los precios ___ (bajar) en enero.»", ["bajen"], "*Se espera que* + subjunctive: *bajen*.", { placeholder: "el verbo", wrong: [esperaInd("bajan", "bajen")] }),
    own(
      "U60.L02.a10",
      "G82",
      "*Escribe* cinco generalizaciones sobre tu ciudad o tu país: *En mi ciudad se…*",
      MY_CITY,
      `^${times(5, SE)}${NO_SE_PLURAL}${NO_SE_ESPERA_IND}${NO_SE_DISAGREE}${notCopy(MY_CITY)}${PARA}$`,
      "What counts: five sentences with *se* (*se come, se dice que, no se puede…*), singular before *que*, and the subjunctive after *se espera que*.",
      { long: true },
    ),
    turn(
      "U60.L02.a11",
      CARD.fumar,
      "Un turista te pregunta por el metro. *Explícale* qué se puede y qué no se puede hacer.",
      METRO,
      `^(?=.*${at("se puede")})(?=.*${at("no se puede")})${NO_SE_PLURAL}${NO_SE_DISAGREE}${notCopy(METRO)}${PARA}$`,
      "What counts: *se puede* and *no se puede* + infinitive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Un turista en la estación", es: "Disculpe, es mi primera vez en el metro. ¿Qué se puede hacer y qué no?" }] } },
    ),
    wrapup(
      "U60.L02.a12",
      ["*Se dice que, se cree que*: always singular. *Se espera que* + subjunctive.", "*Se puede / no se puede / se recomienda* + infinitive."],
      ["Next: the passive with *ser* in the news (*fue construido*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U60.L03

const PLAQUE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Placa · Edificio Las Golondrinas", es: "Este edificio fue construido en 1924 por el ingeniero Tomás Arreola como hotel para los viajeros del ferrocarril. En 1968 fue convertido en escuela de música. Fue restaurado en 2015 por el ayuntamiento y declarado patrimonio de la ciudad." },
  ],
};
/** A rewrite of a passive headline: no *fue/fueron/será* + participle left, and the active or *se* verb present. */
const rewrite = (verb: string, passive: string, noun: string) => `^(?!.*${at(passive)})(?=.*${at(verb)})(?=.*${noun})${PARA}$`;

const L03: Lesson = {
  id: "U60.L03",
  slug: "u60-l03",
  title: "Fue construido",
  profile: "GR",
  minutes: "8–10",
  objective: "Recognise the passive with ser and rewrite it in more natural forms.",
  version: "1",
  after: ["U60.L02"],
  activities: [
    {
      id: "U60.L03.a01",
      kind: "explain",
      step: 2,
      title: "La pasiva con ser",
      concepts: ["G83"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El edificio fue construido en 1920 por un arquitecto.", en: "ser + participle (+ por, who did it)" },
            { es: "Un arquitecto construyó el edificio en 1920.", en: "the active: what you'd say" },
            { es: "El edificio se construyó en 1920.", en: "with se, when who doesn't matter" },
            { es: "Dos personas fueron detenidas.", en: "the participle agrees: detenidas" },
          ],
        },
        { kind: "text", text: "Es frecuente en noticias, historia y textos legales. Al hablar se prefiere la activa o el *se*. Solo necesitas **reconocerla**: *fue construido* no es un pretérito activo; el edificio no construyó nada. Quien lo hizo va con *por*." },
        { kind: "note", text: "**In English:** *was built by* = *fue construido por*. Words: *inaugurar* (to open officially), *detener* (to arrest), *aprobar* (to pass a law), *el congreso, la obra* (construction work)." },
      ],
    },
    pick("U60.L03.a02", "G83", "«La ley fue aprobada por el congreso.» ¿Quién aprobó la ley?", ["el congreso", "la ley", "no se dice"], 0, "*Por el congreso*: the agent."),
    pick("U60.L03.a03", "G83", "«Dos personas fueron detenidas en el centro.» ¿Quién las detuvo?", ["no se dice", "dos personas", "el centro"], 0, "There's no *por*: the headline doesn't say (probably the police)."),
    pick("U60.L03.a04", "G83", "«El puente fue inaugurado por el gobierno estatal.» ¿Qué pasó?", ["El gobierno inauguró el puente.", "El puente inauguró algo."], 0, "The bridge received the action: *el gobierno lo inauguró*."),
    own("U60.L03.a05", "G83", "*Reescribe* en activa o con *se*: «Dos personas fueron detenidas por la policía.»", "La policía detuvo a dos personas", rewrite("(detuvo|detuvieron|se detuvo|se detuvieron)", "fueron detenid[ao]s", "personas"), "*La policía detuvo a dos personas.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own("U60.L03.a06", "G83", "*Reescribe* en activa o con *se*: «El puente fue inaugurado en 2019 por el gobierno estatal.»", "El gobierno estatal inauguró el puente en 2019", rewrite("(inaugur[oó]|inauguraron|se inaugur[oó])", "fue inaugurad[oa]", "puente"), "*El gobierno estatal inauguró el puente en 2019.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own("U60.L03.a07", "G83", "*Reescribe* en activa o con *se*: «La ley fue aprobada por el congreso.»", "El congreso aprobó la ley", rewrite("(aprob[oó]|aprobaron|se aprob[oó])", "fue aprobad[ao]", "ley"), "*El congreso aprobó la ley.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own("U60.L03.a08", "G83", "*Reescribe* en activa o con *se*: «El mural fue pintado por estudiantes de arte.»", "Unos estudiantes de arte pintaron el mural", rewrite("(pintaron|pint[oó]|se pint[oó])", "fue pintad[oa]", "mural"), "*Unos estudiantes de arte pintaron el mural.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own("U60.L03.a09", "G83", "*Reescribe* con *se*: «Los resultados serán publicados el lunes.»", "Los resultados se publicarán el lunes", rewrite("(se publicar[aá]n|se van a publicar|van a publicar|publicar[aá]n)", "ser[aá]n publicad[oa]s", "resultados"), "*Los resultados se publicarán el lunes.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    read("U60.L03.a10", "G83", "*Lee la placa*: ¿quién construyó el edificio y para qué?", PLAQUE, ["(arreola|ingeniero|engineer)", "(hotel|viajer|travel|ferrocarril|train|railway)"], "El ingeniero Tomás Arreola, como hotel para los viajeros del tren.", "*Fue construido… por el ingeniero Tomás Arreola como hotel para los viajeros del ferrocarril.*"),
    read("U60.L03.a11", "G83", "*Contesta*: ¿qué pasó en 1968?", PLAQUE, ["(musica|music|escuela|school)"], "Lo convirtieron en escuela de música.", "*En 1968 fue convertido en escuela de música.*"),
    read("U60.L03.a12", "G83", "*Contesta*: ¿quién lo restauró, y cuándo?", PLAQUE, ["(ayuntamiento|city|town|council|municipio|gobierno)", "2015"], "El ayuntamiento, en 2015.", "*Fue restaurado en 2015 por el ayuntamiento.*"),
    wrapup(
      "U60.L03.a13",
      ["*Fue construido por…*: the passive with *ser*, in news and history. Recognise it; say it in the active or with *se*.", "The participle agrees: *fue inaugurada, fueron detenidos*."],
      ["Next: reading the rules of a condo."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U60.L04

const RULES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Reglamento del Condominio Jacarandas · 1. Horario de silencio", es: "El horario de silencio es de las 22:00 a las 8:00 de domingo a jueves, y de las 24:00 a las 9:00 los viernes y sábados. En ese horario no se permite música a volumen alto ni trabajos de remodelación. Las remodelaciones solo se pueden hacer de lunes a sábado, de 9:00 a 18:00." },
    { who: "2. Mascotas", es: "Se permiten mascotas pequeñas y medianas. En las áreas comunes los perros deben ir siempre con correa, y el dueño debe recoger sus desechos. Queda prohibido dejar a las mascotas solas en los balcones." },
    { who: "3. Basura", es: "La basura se separa en orgánica e inorgánica y se baja al contenedor del estacionamiento. El camión pasa martes y viernes; se recomienda bajarla la noche anterior. No se permite dejar bolsas en los pasillos." },
    { who: "4. Roof garden", es: "El roof garden está abierto de 8:00 a 22:00. Se recomienda no subir vasos de vidrio. Está prohibido fumar en el elevador y en las escaleras; en el roof garden solo se puede fumar en la zona marcada." },
    { who: "5. Salón de usos múltiples", es: "Para reservar el salón se debe llenar la solicitud en la administración con al menos una semana de anticipación y estar al corriente en la cuota de mantenimiento. El depósito de $500 se devuelve si el salón se entrega limpio. Las fiestas en el salón deben terminar a las 23:00." },
    { who: "6. Sanciones", es: "El condómino que no cumpla con este reglamento recibirá primero un aviso por escrito. Si la falta se repite, será sancionado con una multa equivalente a una cuota de mantenimiento." },
  ],
};
const MY_RULES = "En mi casa se quitan los zapatos en la entrada. No se permite usar el celular en la mesa. Se recomienda avisar si vas a llegar tarde.";

const L04: Lesson = {
  id: "U60.L04",
  slug: "u60-l04",
  title: "Instrucciones y normas",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a set of rules: what's allowed, what's forbidden, what's recommended and what happens if you don't comply.",
  version: "1",
  after: ["U60.L03"],
  activities: [
    {
      id: "U60.L04.a01",
      kind: "explain",
      step: 5,
      title: "El reglamento del condominio",
      concepts: ["G82"],
      blocks: [
        { kind: "text", text: "Hana se acaba de mudar al Condominio Jacarandas, donde vive doña Chayo. Lee el reglamento y busca tres cosas: **obligaciones** (*se debe, deben, es obligatorio*), **prohibiciones** (*se prohíbe, no se permite, queda prohibido*) y **consecuencias** (*será sancionado*). Lo que *se recomienda* no es obligatorio." },
        { kind: "note", text: "**In English:** *el condómino* is an owner in a condo; *la cuota de mantenimiento* is the monthly maintenance fee; *el salón de usos múltiples* is the party room; *roof garden* is used as is in Mexican property ads." },
      ],
    },
    pick("U60.L04.a02", "G82", "«Se recomienda bajar la basura la noche anterior.» ¿Qué es?", ["una recomendación", "una obligación", "una prohibición"], 0, "*Se recomienda*: a good idea, not a rule.", { scene: RULES }),
    pick("U60.L04.a03", "G82", "«Los perros deben ir siempre con correa.» ¿Qué es?", ["una obligación", "una recomendación", "una prohibición"], 0, "*Deben*: an obligation.", { scene: RULES }),
    pick("U60.L04.a04", "G82", "«Queda prohibido dejar a las mascotas solas en los balcones.» ¿Qué es?", ["una prohibición", "una recomendación", "una obligación"], 0, "*Queda prohibido*: forbidden.", { scene: RULES }),
    read("U60.L04.a05", "G82", "¿Puede Hana poner música alta el viernes a las once de la noche? ¿Por qué?", RULES, ["(si|yes|puede|can|ok)", "(viernes|friday|24|doce|midnight|medianoche|12)"], "Sí: los viernes el horario de silencio empieza a las 24:00.", "*…de las 24:00 a las 9:00 los viernes y sábados.*", { not: "^no\\b" }),
    read("U60.L04.a06", "G82", "Hana quiere pintar su departamento el domingo. ¿Puede? ¿Por qué?", RULES, ["(no|can't|cannot|not)", "(lunes a sabado|monday|domingo|sunday|remodel)"], "No: las remodelaciones solo se pueden hacer de lunes a sábado.", "*Las remodelaciones solo se pueden hacer de lunes a sábado, de 9:00 a 18:00.*"),
    read("U60.L04.a07", "G82", "Hana quiere reservar el salón para el sábado y hoy es jueves. ¿Qué problema tiene?", RULES, ["(semana|week|anticipaci|advance|tarde|late)"], "Se debe reservar con al menos una semana de anticipación.", "*…con al menos una semana de anticipación.*"),
    read("U60.L04.a08", "G82", "Si Hana entrega el salón limpio, ¿qué pasa con su depósito?", RULES, ["(devuelv|regres|back|return|refund)"], "Se lo devuelven.", "*El depósito de $500 se devuelve si el salón se entrega limpio.*"),
    read("U60.L04.a09", "G82", "Un vecino deja bolsas de basura en el pasillo dos veces. ¿Qué le pasa?", RULES, ["(aviso|warning|notice)", "(multa|fine|cuota|sancion|sanction|penal)"], "Primero recibe un aviso por escrito; si se repite, una multa de una cuota de mantenimiento.", "*…recibirá primero un aviso por escrito. Si la falta se repite, será sancionado con una multa…*"),
    own(
      "U60.L04.a10",
      "G82",
      "*Escribe* tres normas para tu casa o tu oficina con *se* (una obligación, una prohibición y una recomendación).",
      MY_RULES,
      `^${times(3, SE)}(?=.*${at("(no se permite|no se puede|se proh[ií]be|queda prohibido|est[aá] prohibido)")})${NO_SE_DISAGREE}${notCopy(MY_RULES)}${PARA}$`,
      "What counts: three norms with *se*, one of them a prohibition (*no se permite, se prohíbe…*), with agreement.",
      { long: true },
    ),
    wrapup(
      "U60.L04.a11",
      ["Rules: obligations (*se debe*), prohibitions (*se prohíbe, queda prohibido*), recommendations (*se recomienda*) and consequences (*será sancionado*).", "Explain your house rules to a guest out loud: speaking is practice for now."],
      ["Next: the Unit 60 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U60.L05 — check

const LIBRARY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Biblioteca de la colonia · Normas", es: "Se prestan hasta tres libros por dos semanas. Para sacar la credencial se requiere una identificación y un comprobante de domicilio. No se permite comer en las salas; se puede tomar agua. Se recomienda apartar las computadoras con un día de anticipación. Los libros que se entregan tarde pagan $5 por día." },
  ],
};
const STEPS = "Para tramitar la credencial primero se llena la solicitud en línea. Luego se imprime el comprobante y se lleva a la oficina con una identificación. Ahí se toma la foto y se paga la cuota.";

const L05: Lesson = {
  id: "U60.L05",
  slug: "u60-l05",
  title: "Comprobación de la Unidad 60",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can use se with agreement, read rules and rewrite passive headlines.",
  version: "1",
  after: ["U60.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U60.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Las normas de una biblioteca, frases con *se*, dos titulares y las instrucciones de un trámite." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U60.L05.a02", "G82", "*Lee las normas*: Hana quiere sacar cuatro libros. ¿Puede?", LIBRARY, ["(no|can't|cannot|tres|three|3)"], "No: se prestan hasta tres.", "*Se prestan hasta tres libros por dos semanas.*"),
    read("U60.L05.a03", "G82", "*Contesta*: Toño devuelve un libro cuatro días tarde. ¿Cuánto paga?", LIBRARY, ["(20|veinte|twenty)"], "$20: $5 por día.", "*…pagan $5 por día.*"),
    write("U60.L05.a04", "G82", "*Completa*: «Se ___ (vender) tamales los domingos.»", ["venden"], "*Se venden tamales*.", { placeholder: "el verbo", wrong: [agree("vende", "se venden tamales")] }),
    write("U60.L05.a05", "G82", "*Completa*: «Se ___ (decir) que van a cerrar la calle.»", ["dice"], "Always singular: *se dice que*.", { placeholder: "el verbo", wrong: [plural("dicen", "se dice que")] }),
    write("U60.L05.a06", "G82", "*Completa*: «Se espera que el tráfico ___ (mejorar) con la nueva línea.»", ["mejore"], "*Se espera que* + subjunctive: *mejore*.", { placeholder: "el verbo", wrong: [esperaInd("mejora", "mejore")] }),
    write("U60.L05.a07", "G82", "*Completa*: «Se ___ (buscar) cocineros con experiencia.»", ["buscan", "solicitan"], "*Se buscan cocineros*.", { placeholder: "el verbo", wrong: [agree("busca", "se buscan cocineros")] }),
    write("U60.L05.a08", "G82", "*Completa*: «No se ___ (permitir) mascotas en la alberca.»", ["permiten"], "*No se permiten mascotas*.", { placeholder: "el verbo", wrong: [agree("permite", "no se permiten mascotas")] }),
    write("U60.L05.a09", "G82", "*Completa* la receta: «Se ___ (picar) la cebolla muy finita.»", ["pica"], "One onion: *se pica*.", { placeholder: "el verbo" }),
    write("U60.L05.a10", "G82", "*Completa*: «En mi pueblo se ___ (vivir) muy tranquilo.»", ["vive"], "No thing: singular, *se vive*.", { placeholder: "el verbo" }),
    write("U60.L05.a11", "G82", "*Completa*: «Se ___ (aceptar) pagos con tarjeta y transferencia.»", ["aceptan"], "*Se aceptan pagos*.", { placeholder: "el verbo", wrong: [agree("acepta", "se aceptan pagos")] }),
    own("U60.L05.a12", "G83", "*Reescribe* en activa o con *se*: «El nuevo hospital fue inaugurado por la gobernadora.»", "La gobernadora inauguró el nuevo hospital", rewrite("(inaugur[oó]|inauguraron|se inaugur[oó])", "fue inaugurad[oa]", "hospital"), "*La gobernadora inauguró el nuevo hospital.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own("U60.L05.a13", "G83", "*Reescribe* en activa o con *se*: «Tres puentes fueron reparados después del huracán.»", "Se repararon tres puentes después del huracán", rewrite("(repararon|repar[oó]|se repararon|se repar[oó])", "fueron reparad[oa]s", "puentes"), "*Se repararon tres puentes después del huracán.*", { activityType: "TS", long: true, placeholder: "la frase" }),
    own(
      "U60.L05.a14",
      "G82",
      "*Escribe* las instrucciones de un trámite que conoces (sacar una credencial, pagar un servicio, abrir una cuenta…) con al menos cuatro *se*.",
      STEPS,
      `^${times(4, SE)}${NO_SE_DISAGREE}${NO_SE_PLURAL}${notCopy(STEPS)}${PARA}$`,
      "What counts: four steps with *se* that agree (*se llena la solicitud, se llevan los documentos…*).",
      { long: true, activityType: "OP" },
    ),
    wrapup(
      "U60.L05.a15",
      ["Unit 60 check done: rules, *se* with agreement, passive headlines and the steps of a process.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 61, *Estimado señor*: formal emails and complaints."],
    ),
  ],
};

export const UNIT_60: Unit = {
  id: "U60",
  slug: "u60",
  number: 60,
  level: "b2",
  course: "B2.3",
  title: "Se dice",
  english: "People say",
  purpose:
    "Signs, rules, recipes and news are full of se: se venden casas, se dice que, no se puede fumar. The passive se with agreement, the impersonal se, the passive with ser to recognise in the news, and reading a condo's rules.",
  note: "On real signs you'll see se vende casas: it's understood, but write se venden. Roof garden is a frequent anglicism in Mexican property ads. The condo, the library and the building are invented. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
