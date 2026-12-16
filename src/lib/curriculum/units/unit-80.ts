// Unit 80 — Registros extremos (Course C2.1, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §2, Unidad 80 (U80.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The two ends of the register scale: a lease and administrative notices on
// one side (read, explain, rewrite in plain language: rubric I), the chat of
// teenagers and a social-media account on the other (recognition only,
// CC2-10). Everything is invented: the lease (not legal advice, [V: lawyer]),
// the building's notice, the municipal pool's rules, Emi's group chat and the
// taco account. Youth words are clean, widespread forms, dated for yearly
// review; nothing vulgar appears (CU5). Explanations and feedback are in
// Spanish (CC2-3); comprehension answers are in Spanish (CC2-4).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { NO_TU, distinctN, noCopyFrom } from "./b2";
import { LONG_TEXT, NO_UD, keeps } from "./c1";
import { NO_LEGAL, RUBRIC_NOTE_C2, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_80_CONTENT_KEY = "sobremesa-lesson-content-u80";

/** Catalogue senses practised in this unit. */
const CARD = {
  arrendador: "avanzado-vivienda-y-comunidad-arrendador",
  arrendatario: "v-el-arrendatario",
  renta: "medio-casa-y-vida-diaria-renta",
  deposito: "avanzado-vivienda-y-comunidad-deposito-en-garantia",
  clausula: "avanzado-leyes-y-gobierno-clausula",
  rescindir: "v-rescindir",
  incumplimiento: "trabajo-legal-y-cumplimiento-incumplimiento",
  aval: "v-el-aval",
  penalizacion: "v-la-penalizacion",
  plazo: "avanzado-negocios-y-finanzas-plazo",
  monto: "avanzado-negocios-y-finanzas-monto",
  conformidad: "v-de-conformidad-con",
  obligado: "v-quedar-obligado-a",
  claro: "v-el-lenguaje-claro",
  inmueble: "v-el-inmueble",
  vigencia: "avanzado-leyes-y-gobierno-vigencia",
  prorroga: "v-la-prorroga",
  subarrendar: "v-subarrendar",
  fiador: "v-el-fiador",
  sinPerjuicio: "v-sin-perjuicio-de",
  enLoSucesivo: "v-en-lo-sucesivo",
  salvo: "extra-conectores-y-adverbios-salvo",
  reglamento: "avanzado-leyes-y-gobierno-reglamento",
  aviso: "medio-mas-sustantivos-aviso",
  porfa: "v-porfa",
  finde: "v-el-finde",
  depa: "v-depa",
  queOso: "avanzado-expresiones-naturales-que-oso",
  canon: "local-palabras-casuales-esta-canon",
  meLate: "medio-para-conversar-me-late",
  dePelos: "avanzado-expresiones-naturales-esta-de-pelos",
  crush: "v-el-crush",
  stalkear: "v-stalkear",
  cringe: "v-cringe",
  tocada: "v-la-tocada",
  jefa: "v-mi-jefa",
};

// ---------------------------------------------------------------------------
// U80.L01 — Un contrato

const LEASE_P = [
  "CONTRATO DE ARRENDAMIENTO que celebran, por una parte, la señora Elvira Cuéllar Mondragón, en lo sucesivo «la arrendadora», y por la otra, el señor Antonio Ruiz Patiño y la señora Mariana Sosa Leyva, en lo sucesivo «los arrendatarios», respecto del departamento 302 del edificio ubicado en la calle de los Fresnos, colonia Narvarte, Ciudad de México, en lo sucesivo «el inmueble», de conformidad con las siguientes cláusulas.",
  "PRIMERA. Vigencia. El presente contrato tendrá una vigencia de doce meses a partir del 1 de febrero. Al término de dicho plazo, podrá prorrogarse por un periodo igual, siempre que ambas partes lo acuerden por escrito con treinta días de anticipación.",
  "SEGUNDA. Renta. Los arrendatarios se obligan a pagar a la arrendadora una renta mensual de $14,500.00 (catorce mil quinientos pesos 00/100 M.N.) dentro de los primeros cinco días naturales de cada mes, mediante transferencia bancaria. La falta de pago oportuno dará lugar a una penalización equivalente al diez por ciento del monto adeudado.",
  "TERCERA. Depósito. A la firma del presente, los arrendatarios entregan la cantidad de $14,500.00 en calidad de depósito en garantía. Dicho depósito será devuelto dentro de los treinta días siguientes a la entrega del inmueble, una vez descontado, en su caso, el costo de los daños que excedan el desgaste normal por el uso.",
  "CUARTA. Incremento. La renta no podrá incrementarse durante la vigencia del presente contrato. En caso de prórroga, el incremento no excederá la inflación del año anterior.",
  "QUINTA. Mantenimiento. Las reparaciones menores derivadas del uso cotidiano, como focos, llaves de agua y chapas, correrán por cuenta de los arrendatarios. Las reparaciones mayores, incluidas las de la tubería, la instalación eléctrica y la estructura del inmueble, corresponderán a la arrendadora, siempre que los arrendatarios le den aviso por escrito en un plazo no mayor de tres días a partir de que detecten el desperfecto.",
  "SEXTA. Mascotas. Los arrendatarios podrán tener una mascota de talla pequeña o mediana, sin perjuicio de su obligación de responder por los daños que esta cause al inmueble o a terceros y de respetar el reglamento del condominio.",
  "SÉPTIMA. Subarriendo. Queda prohibido subarrendar o ceder total o parcialmente el uso del inmueble sin el consentimiento previo y por escrito de la arrendadora.",
  "OCTAVA. Fiador. Para garantizar el cumplimiento de las obligaciones del presente contrato, el señor Arturo Sosa Medina se constituye como fiador de los arrendatarios.",
  "NOVENA. Rescisión. Serán causas de rescisión del presente contrato la falta de pago de dos o más mensualidades, el subarriendo sin autorización y el uso del inmueble para fines distintos al habitacional. Salvo pacto en contrario, la parte que desee dar por terminado el contrato antes de su vencimiento deberá avisar a la otra con sesenta días de anticipación y pagar una penalización equivalente a un mes de renta.",
  "Leído el presente contrato y enteradas las partes de su contenido, lo firman de conformidad en la Ciudad de México, el 15 de enero.",
  "(Este contrato es un ejemplo inventado para aprender a leer. No es asesoría legal: las leyes de arrendamiento cambian en cada estado.)",
];
const LEASE: Block = {
  kind: "dialogue",
  lines: LEASE_P.map((es, i) => ({ who: i === 0 ? `Contrato de Toño y Mariana (1/${LEASE_P.length})` : `(${i + 1}/${LEASE_P.length})`, es })),
};
/** What a message about the lease can explain: each topic its own pattern. */
const LEASE_TOPICS = [
  "(?=.*renta)(?=.*(cinco|5|primeros d[ií]as|(10|diez) ?(%|por ciento)))",
  "(?=.*dep[oó]sito)(?=.*(treinta|30))",
  "(?=.*(perro|gato|mascota))",
  "(?=.*(tuber[ií]a|reparaci|arregl|descompon))(?=.*(avis|escrito|tres d[ií]as|3 d[ií]as))",
  "(?=.*(subarrend|rentarle|rentar(lo|el departamento)? a otr|meter a (alguien|otra persona)))",
  "(?=.*(sesenta|60))",
  "(?=.*(no (nos )?(puede|pueden|va a|van a) subir|no (sube|subir[aá]) la renta|misma renta))",
];
const MARIANA_MODEL =
  "Ya leí el contrato. Lo más importante: tenemos que pagar la renta en los primeros cinco días del mes, porque si pagamos tarde nos cobran un 10 % más. Y si se rompe la tubería la paga la señora Elvira, pero hay que avisarle por escrito en tres días.";

const L01: Lesson = {
  id: "U80.L01",
  slug: "u80-l01",
  title: "Un contrato",
  profile: "CO",
  minutes: "16–20",
  objective: "Entender un contrato de arrendamiento y explicar qué obliga, prohíbe y permite a cada parte.",
  version: "1",
  after: ["U79.L04"],
  activities: [
    {
      id: "U80.L01.a01",
      kind: "explain",
      step: 1,
      title: "Difícil por la forma, no por las ideas",
      concepts: [CARD.arrendador, CARD.arrendatario, CARD.renta, CARD.deposito, CARD.clausula, CARD.rescindir, CARD.incumplimiento, CARD.aval, CARD.penalizacion, CARD.conformidad, CARD.obligado, CARD.inmueble, CARD.vigencia, CARD.prorroga, CARD.subarrendar, CARD.fiador, CARD.sinPerjuicio, CARD.enLoSucesivo, CARD.salvo],
      blocks: [
        { kind: "text", text: "Un contrato nombra a las personas por su papel (*el arrendador, los arrendatarios*), repite los nombres en vez de usar pronombres para no dejar dudas, encadena condiciones y usa fórmulas fijas. Léelo en tres pasos: **¿quién?**, **¿qué tiene que hacer o qué no puede hacer?**, **¿qué pasa si no lo hace?**" },
        {
          kind: "examples",
          items: [
            { es: "en lo sucesivo «la arrendadora»", en: "a partir de aquí, la llamaremos así" },
            { es: "de conformidad con las siguientes cláusulas", en: "según estas cláusulas" },
            { es: "se obligan a pagar · quedan obligados a avisar", en: "tienen que" },
            { es: "podrá prorrogarse", en: "es posible (no es obligatorio)" },
            { es: "sin perjuicio de su obligación de…", en: "eso no quita que también tengan que…" },
            { es: "salvo pacto en contrario", en: "a menos que las partes acuerden otra cosa" },
            { es: "rescindir el contrato", en: "terminarlo antes de tiempo porque alguien no cumplió" },
            { es: "el aval, el fiador", en: "la persona que paga si los inquilinos no pagan (en México, el arrendador casi siempre pide aval)" },
          ],
        },
        LEASE,
      ],
    },
    pick("U80.L01.a02", CARD.sinPerjuicio, "Cláusula sexta: «podrán tener una mascota… **sin perjuicio de** su obligación de responder por los daños». ¿Qué quiere decir?", ["Pueden tener mascota, y eso no quita que tengan que pagar los daños que haga", "Pueden tener mascota sin pagar ningún daño"], 0, "*Sin perjuicio de* no habla de daño: quiere decir «sin que eso elimine…». La obligación de pagar los daños sigue.", { scene: LEASE, wrong: { 1: { feedback: "*Sin perjuicio de* = «eso no quita que…»: los daños se pagan.", tag: "juridico-poder-deber" } } }),
    pick("U80.L01.a03", CARD.prorroga, "Cláusula primera: «Al término de dicho plazo, **podrá** prorrogarse por un periodo igual». ¿Es obligatorio renovar?", ["No: es una posibilidad, si las dos partes lo acuerdan por escrito", "Sí: el contrato se renueva solo"], 0, "*Podrá* es posibilidad; *deberá, se obliga, queda obligado* son obligación.", { scene: LEASE, wrong: { 1: { feedback: "*Podrá* = es posible. La obligación se dice con *deberá, se obliga a, queda obligado a*.", tag: "juridico-poder-deber" } } }),
    understand("U80.L01.a04", CARD.arrendatario, "¿Pueden Toño y Mariana tener un perro? ¿Con qué condiciones?", LEASE, ["(pueden|podr[aá]n|s[ií] (se )?puede|est[aá] permitido|se permite)", "(peque|median|talla|tama)"], "Sí pueden, si es pequeño o mediano; pero tienen que pagar los daños que cause y respetar el reglamento del condominio.", "Cláusula sexta: una mascota pequeña o mediana; los daños los pagan ellos.", { not: "(no pueden|no se permite|prohibid)" }),
    understand("U80.L01.a05", CARD.penalizacion, "Si pagan la renta el día 10, ¿qué pasa?", LEASE, ["(10|diez) ?(%|por ciento)", "(penaliz|multa|recargo|m[aá]s|extra|adicional|cobr)"], "Pagan tarde: les cobran una penalización del 10 % de lo que deben.", "Cláusula segunda: después del día 5, una penalización del 10 % del monto adeudado."),
    understand("U80.L01.a06", CARD.deposito, "¿Cuándo les devuelven el depósito, y les pueden devolver menos?", LEASE, ["(treinta|30)", "(da[ñn]o|descont|descuent|desgaste|menos)"], "Dentro de los 30 días después de entregar el departamento; pueden descontar los daños que pasen del desgaste normal.", "Cláusula tercera: 30 días; se descuentan los daños, no el desgaste normal."),
    understand("U80.L01.a07", CARD.vigencia, "¿Puede la arrendadora subirles la renta a los seis meses?", LEASE, ["(^|[ ,¿¡])no([ ,.;:!?]|$)", "(vigencia|contrato|doce meses|12 meses|un a[ñn]o|primer a[ñn]o|durante|renov|pr[oó]rroga)"], "No: durante la vigencia del contrato (doce meses) la renta no puede subir; solo en una prórroga, y no más que la inflación.", "Cláusula cuarta: no durante la vigencia; en la prórroga, como máximo la inflación."),
    understand("U80.L01.a08", CARD.obligado, "Se rompe la tubería del baño. ¿Quién paga la reparación, y qué tienen que hacer Toño y Mariana?", LEASE, ["(arrendadora|due[ñn]a|elvira|cu[eé]llar|casera)", "(avis|escrito|tres d[ií]as|3 d[ií]as)"], "La paga la arrendadora (la señora Elvira), pero ellos tienen que avisarle por escrito en tres días como máximo.", "Cláusula quinta: la tubería es reparación mayor; aviso por escrito en tres días."),
    bank("U80.L01.a16", "v-el-arrendatario", "En el contrato, ¿quién es la *arrendadora*?", ["La persona que renta el departamento para vivir ahí", "La dueña que da el departamento en renta", "La persona que firma como testigo"], 1, "La *arrendadora* (la señora Elvira) da en renta; los *arrendatarios* (Toño y Mariana) rentan."),
    write("U80.L01.a09", CARD.arrendatario, "*Completa*: «Los ___ se obligan a pagar la renta.» (las personas que rentan el departamento)", ["arrendatarios"], "*Los arrendatarios* rentan; *el arrendador* (o *la arrendadora*) es la dueña que renta.", { placeholder: "la palabra", wrong: [{ answer: "arrendadores", feedback: "*El arrendador* es quien da en renta (la dueña). Quien renta es *el arrendatario*.", tag: "juridico-partes" }] }),
    write("U80.L01.a10", CARD.rescindir, "*Completa* con un verbo: «La falta de pago de dos mensualidades es causa para ___ el contrato.» (terminarlo antes de tiempo porque alguien no cumplió)", ["rescindir"], "*Rescindir el contrato*; el sustantivo es *la rescisión*.", { placeholder: "el verbo", accepted: [{ answer: "cancelar", feedback: "Se entiende, pero en un contrato se dice *rescindir*.", tag: "claro-sigue-nominal" }] }),
    write("U80.L01.a11", CARD.penalizacion, "*Completa*: «La falta de pago oportuno dará lugar a una ___ del diez por ciento.»", ["penalización"], "*Una penalización*: lo que se paga por no cumplir.", { placeholder: "la palabra", accepted: [{ answer: "multa", feedback: "Se entiende; en el contrato dice *penalización*.", tag: "juridico-partes" }] }),
    write("U80.L01.a12", CARD.conformidad, "*Completa* la fórmula: «___ las siguientes cláusulas.» (según)", ["De conformidad con", "Conforme a", "De acuerdo con"], "*De conformidad con* = según, de acuerdo con.", { placeholder: "las palabras" }),
    write("U80.L01.a13", CARD.obligado, "*Completa* (tienen que): «Los arrendatarios ___ a dar aviso por escrito.»", ["quedan obligados", "se obligan", "están obligados"], "*Quedan obligados a* / *se obligan a* = tienen que.", { placeholder: "las palabras" }),
    own(
      "U80.L01.a14",
      CARD.clausula,
      "*Escríbele* a Mariana un mensaje (de *tú*, 25–80 palabras) con las dos cláusulas que más les afectan, explicadas en palabras claras.",
      MARIANA_MODEL,
      `^${words(25)}(?!(\\S+\\s+){80})${distinctN(2, LEASE_TOPICS)}${NO_LEGAL}${NO_UD}${notCopy(MARIANA_MODEL)}${LONG_TEXT}$`,
      "Lo que cuenta: 25–80 palabras, de *tú*, dos cláusulas distintas explicadas con sus datos (el día de pago y el 10 %, el depósito y los 30 días, la mascota, el aviso en tres días, el subarriendo, los 60 días…), sin las fórmulas del contrato (*de conformidad con, quedan obligados, el inmueble…*).",
      { long: true, placeholder: "tu mensaje" },
    ),
    wrapup(
      "U80.L01.a15",
      ["Un contrato: ¿quién?, ¿qué tiene que hacer o no puede hacer?, ¿qué pasa si no lo hace?", "*Podrá* es posibilidad; *se obliga, queda obligado, deberá* son obligación; *sin perjuicio de* = eso no quita que."],
      ["Después: el otro extremo, el habla de los jóvenes y de las redes."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U80.L02 — Habla juvenil y de redes

const CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Emi", es: "Qué onda, ¿sí va lo de la tocada el finde?" },
    { who: "Sofi", es: "¡Sí! El sábado a las 8 en el foro de la colonia Roma. Porfa no lleguen tarde 🙏" },
    { who: "Beto", es: "Está cañón, mi jefa no me deja salir hasta que entregue el proyecto de Química 😩" },
    { who: "Emi", es: "Ntp, te ayudo el viernes y ya" },
    { who: "Beto", es: "Me late. Tqm" },
    { who: "Sofi", es: "Oigan, ¿quién invitó a Dani? 👀" },
    { who: "Emi", es: "Yo… es mi crush, no digan nada" },
    { who: "Beto", es: "Jajaja si Dani ya te stalkeó todas las redes" },
    { who: "Emi", es: "Qué oso, ya cállate 🙈" },
    { who: "Sofi", es: "Bueno ya. ¿Nos vemos en mi depa a las 7 y nos vamos juntos?" },
    { who: "Beto", es: "De pelos" },
    { who: "Emi", es: "Y tú no vayas a bailar como en la boda de tu prima, que fue bien cringe 💀" },
  ],
};
const TACOS: Block = {
  kind: "dialogue",
  lines: [
    { who: "@TacosConCriterio (1/3)", es: "Los de suadero de don Chucho: de pelos. La salsa verde está cañón de picosa 🔥 10/10" },
    { who: "(2/3)", es: "El lugar nuevo de la esquina: muy bonito, pero los tacos… cringe. 40 pesos cada uno y sin sabor. No me late." },
    { who: "(3/3)", es: "¡Ya somos 10 mil! Gracias por leer mis reseñas, tqm 💛" },
  ],
};
const BOTH: Block = { kind: "dialogue", lines: [...CHAT.lines, ...TACOS.lines] };
const CHAYO_MODEL = "Quiere decir que está difícil, doña Chayo: su mamá no le da permiso de salir hasta que termine un proyecto de la escuela.";

const L02: Lesson = {
  id: "U80.L02",
  slug: "u80-l02",
  title: "Habla juvenil y de redes",
  profile: "CO",
  minutes: "12–14",
  objective: "Entender un chat y unas publicaciones de jóvenes mexicanos (para reconocer, no para imitar).",
  version: "1",
  after: ["U80.L01"],
  activities: [
    {
      id: "U80.L02.a01",
      kind: "explain",
      step: 1,
      title: "Hablar para el grupo",
      concepts: [CARD.porfa, CARD.finde, CARD.depa, CARD.queOso, CARD.canon, CARD.meLate, CARD.dePelos, CARD.crush, CARD.stalkear, CARD.cringe, CARD.tocada, CARD.jefa],
      blocks: [
        { kind: "text", text: "Los jóvenes no hablan «mal»: hablan para su grupo, rápido y con humor. Cuatro mecanismos: **acortar** (*porfa, finde, depa, profe*), **abreviar al escribir** (*ntp* = no te preocupes, *tqm* = te quiero mucho), **tomar del inglés y adaptarlo** (*el crush, stalkear, cringe*) y **dar sentido nuevo a palabras de siempre** (*está cañón* = está difícil o muy intenso; *qué oso* = qué vergüenza; *me late* = me gusta, me parece bien; *de pelos* = excelente; *mi jefa* = mi mamá)." },
        { kind: "note", text: "Estas formas son **para reconocer**: nadie te las pide, y fuera de un grupo de amigos jóvenes suenan raras. Son del habla de México (sobre todo del centro) y cambian rápido: esta lista se revisó en diciembre de 2026 [V]." },
        CHAT,
        TACOS,
      ],
    },
    pick("U80.L02.a02", CARD.porfa, "«tqm» quiere decir…", ["te quiero mucho", "tengo que mandarlo"], 0, "*Tqm* = te quiero mucho; *ntp* = no te preocupes."),
    pick("U80.L02.a03", CARD.canon, "«La salsa verde **está cañón** de picosa» quiere decir…", ["que pica muchísimo", "que no pica nada"], 0, "*Está cañón*: algo muy intenso o muy difícil.", { scene: TACOS, wrong: { 1: { feedback: "*Cañón* intensifica: pica muchísimo.", tag: "juvenil-literal" } } }),
    understand("U80.L02.a04", CARD.tocada, "¿Cuándo y a qué hora es la tocada?", CHAT, ["s[aá]bado", "(8|ocho)"], "El sábado a las 8 (y antes se ven a las 7 en el depa de Sofi).", "*La tocada* es un concierto, casi siempre pequeño, de grupos locales."),
    understand("U80.L02.a05", CARD.jefa, "¿Por qué dice Beto «está cañón»?", CHAT, ["(mam[aá]|madre|jefa)", "(no (lo |le )?(deja|da permiso)|permiso|proyecto|tarea|qu[ií]mica)"], "Porque su mamá no lo deja salir hasta que entregue el proyecto de Química.", "*Mi jefa* = mi mamá (coloquial); *está cañón* = está difícil.", { not: "(su jefa del trabajo|su patr[oó]n)" }),
    understand("U80.L02.a06", CARD.queOso, "¿Por qué dice Emi «qué oso»?", CHAT, ["(verg[uü]enza|pena|apen|incomod|rid[ií]cul)"], "Porque le da vergüenza: Beto dice delante de todos que Dani (que le gusta) ya vio todas sus redes.", "*Qué oso* = qué vergüenza (no es el animal)."),
    understand("U80.L02.a07", CARD.dePelos, "¿Qué opina la cuenta @TacosConCriterio de los tacos de suadero de don Chucho? ¿Y del lugar nuevo?", TACOS, ["(buen|rico|excelente|le gust|delicios|muy bien|encant|perfect|10)", "(caro|40|sin sabor|no (le )?gust|mal)"], "Los de suadero le parecen excelentes; los del lugar nuevo, caros y sin sabor.", "*De pelos* = excelente; *cringe* y *no me late* = no le gustan."),
    write("U80.L02.a08", CARD.porfa, "*Reescribe* en español estándar: «Porfa no lleguen tarde.»", ["Por favor, no lleguen tarde."], "*Porfa* = por favor.", { long: true, placeholder: "en español estándar", pattern: "^por favor,? no lleguen tarde$" }),
    write("U80.L02.a09", CARD.porfa, "*Reescribe* en español estándar: «Ntp, te ayudo el viernes.»", ["No te preocupes, te ayudo el viernes."], "*Ntp* = no te preocupes.", { long: true, placeholder: "en español estándar", pattern: "^no te preocupes,? (yo )?te ayudo el viernes$" }),
    write("U80.L02.a10", CARD.depa, "*Reescribe* en español estándar: «¿Nos vemos en mi depa el finde?»", ["¿Nos vemos en mi departamento el fin de semana?"], "*Depa* = departamento; *finde* = fin de semana.", { long: true, placeholder: "en español estándar", pattern: "^¿?nos vemos en mi departamento el fin de semana\\??$" }),
    write("U80.L02.a11", CARD.dePelos, "*Reescribe* en español estándar (una o dos palabras): «De pelos.»", ["Excelente.", "Perfecto.", "Muy bien.", "Buenísimo.", "Me parece muy bien."], "*De pelos* = excelente, perfecto.", { placeholder: "en español estándar", wrong: [{ answer: "Con pelos", feedback: "No tiene que ver con el pelo: *de pelos* = excelente.", tag: "juvenil-literal" }] }),
    own(
      "U80.L02.a12",
      CARD.jefa,
      "Doña Chayo lee el chat por encima del hombro de Emi y no entiende «Está cañón, mi jefa no me deja salir». *Explícaselo* (de *usted*, una o dos oraciones).",
      CHAYO_MODEL,
      `^${words(8)}(?!(\\S+\\s+){60})(?=.*(mam[aá]|madre))(?=.*(dif[ií]cil|complicad|no (lo |le )?(deja|da permiso)|no tiene permiso|permiso))${NO_TU}${notCopy(CHAYO_MODEL)}${PARA}$`,
      "Lo que cuenta: que *mi jefa* es su mamá y que *está cañón* quiere decir que está difícil (no le da permiso), de *usted*.",
      { long: true, placeholder: "tu explicación" },
    ),
    wrapup(
      "U80.L02.a13",
      ["Acortar (*porfa, finde, depa*), abreviar (*ntp, tqm*), tomar del inglés (*crush, stalkear, cringe*), dar sentido nuevo (*está cañón, qué oso, me late, de pelos, mi jefa*).", "Para reconocer: fuera del grupo, suenan raras."],
      ["Después: traducir un texto legal a lenguaje claro."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U80.L03 — Traducir un texto legal a lenguaje claro

const NOTICE =
  "AVISO A LOS CONDÓMINOS. Por medio del presente, la Administración del Condominio Fresnos 120 hace del conocimiento de los condóminos y residentes que, con motivo de los trabajos de impermeabilización de la azotea y de mantenimiento preventivo de la cisterna, se llevará a cabo la suspensión del suministro de agua el día martes 9 de marzo, en un horario comprendido entre las 8:00 y las 18:00 horas. Asimismo, se informa que durante los días 9, 10 y 11 de marzo quedará restringido el acceso a la azotea, por lo que no será posible hacer uso de los tendederos. Se solicita a los residentes retirar de la azotea cualquier objeto personal a más tardar el lunes 8 de marzo a las 20:00 horas; los objetos que no hayan sido retirados en dicho plazo serán trasladados a la bodega del condominio sin responsabilidad para la Administración. Se recomienda a los residentes almacenar agua con la debida anticipación. El costo de los trabajos será cubierto con cargo al fondo de reserva, por lo que no se generará cuota extraordinaria alguna. Para cualquier aclaración, los interesados podrán acudir a la oficina de la Administración, en días hábiles, de 10:00 a 14:00 horas. Atentamente, la Administración.";
const NOTICE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Aviso en el elevador del edificio de Toño y Mariana", es: NOTICE }] };
const PLAIN_MODEL =
  "Vecinas y vecinos: el martes 9 de marzo van a impermeabilizar la azotea y a limpiar la cisterna. Por eso ese día no habrá agua de 8 de la mañana a 6 de la tarde, así que les recomendamos guardar agua desde antes. Además, del 9 al 11 de marzo la azotea va a estar cerrada y no se podrán usar los tendederos. Si tienen algo allá arriba, por favor quítenlo antes del lunes 8 a las 8 de la noche. Lo que quede ahí después de esa hora se va a llevar a la bodega, y la administración no se hace responsable. Los trabajos se pagan con el fondo de reserva: ustedes no tienen que pagar nada extra. Si tienen dudas, pueden ir a la oficina de la administración de lunes a viernes, de 10 de la mañana a 2 de la tarde. Les pedimos también que no dejen ropa colgada en los tendederos el lunes en la noche. Gracias por su paciencia y por su ayuda para que los trabajos terminen a tiempo.";
/** The facts of the notice that a plain-language version keeps (CC1-6, rubric I criterion 1). */
const NOTICE_FACTS = keeps(
  "(9|nueve)",
  "agua",
  "(8|ocho)",
  "(18|6 de la tarde|seis de la tarde|6 pm|6 p\\. ?m)",
  "azotea",
  "(11|once)",
  "(quit|retir|sac|baj|llev)",
  "bodega",
  "(guard|almacen|junt|reserv)",
  "(no (van a |tienen que |hay que |se va a )?(pag|cobr)|sin costo|gratis|no cuesta|nada extra|ninguna cuota|sin cuota|ning[uú]n pago)",
);
const PLAIN_CHECK =
  "Rúbrica I, puntos que se comprueban ya: 150–250 palabras; todos los datos (el martes 9, sin agua de 8 a 18 h, guardar agua, la azotea cerrada del 9 al 11, quitar las cosas antes del lunes 8 o se van a la bodega, no hay que pagar nada extra); sin las fórmulas del aviso (*por medio del presente, hace del conocimiento, con motivo de, se llevará a cabo, el suministro, dicho plazo, con cargo al…*); sin copiar seis palabras seguidas.";

const L03: Lesson = {
  id: "U80.L03",
  slug: "u80-l03",
  title: "Traducir un texto legal a lenguaje claro",
  profile: "ES",
  minutes: "16–20",
  objective: "Reescribir un texto jurídico o administrativo en lenguaje claro sin perder ninguna obligación, plazo ni consecuencia.",
  version: "1",
  after: ["U80.L02"],
  activities: [
    {
      id: "U80.L03.a01",
      kind: "explain",
      step: 2,
      title: "Seis reglas del lenguaje claro",
      concepts: [CARD.claro, CARD.plazo, CARD.monto, CARD.aviso],
      blocks: [
        { kind: "text", text: "**1)** Di quién hace qué, en voz activa. **2)** Una idea por oración. **3)** Verbos en vez de sustantivos (*el pago deberá realizarse* → *paga*). **4)** Palabras comunes (*el inmueble* → *el departamento*). **5)** Conserva **todas** las obligaciones, plazos y consecuencias. **6)** Ordena: primero lo que más le importa al lector." },
        {
          kind: "examples",
          items: [
            { es: "El arrendatario queda obligado a efectuar el pago de la renta dentro de los primeros cinco días naturales de cada mes.", en: "→ Tienes que pagar la renta en los primeros cinco días de cada mes." },
            { es: "La falta de pago oportuno dará lugar a una penalización equivalente al diez por ciento del monto adeudado.", en: "→ Si pagas tarde, pagas un 10 % más." },
            { es: "Los arrendatarios podrán tener una mascota.", en: "→ Pueden tener una mascota (*podrán* es permiso: no lo conviertas en *deben*)." },
          ],
        },
        { kind: "note", text: "Muchas administraciones públicas de habla hispana promueven hoy el lenguaje claro: textos que la persona entiende a la primera. Lo difícil no es simplificar, sino **no perder nada** al hacerlo." },
      ],
    },
    pick("U80.L03.a02", CARD.claro, "«Se solicita a los residentes retirar sus objetos personales.» En lenguaje claro:", ["Por favor, quiten sus cosas.", "Se les solicita el retiro de objetos."], 0, "Voz activa, palabras comunes, quien lee sabe qué hacer.", { wrong: { 1: { feedback: "Sigue siendo nominal (*el retiro*): *quiten sus cosas*.", tag: "claro-sigue-nominal" } } }),
    pick("U80.L03.a03", CARD.claro, "«Los usuarios podrán solicitar una prórroga.» ¿Qué versión conserva el sentido?", ["Puedes pedir más tiempo.", "Tienes que pedir más tiempo."], 0, "*Podrán* es posibilidad; *tienes que* lo convierte en obligación.", { wrong: { 1: { feedback: "*Podrán* = pueden, no *tienen que*.", tag: "claro-cambia-sentido" } } }),
    bank("U80.L03.a11", "v-el-lenguaje-claro", "Paso 3, verbos en vez de sustantivos: «Se efectuará la entrega de las llaves el lunes.»", ["La entrega de las llaves será efectuada el lunes.", "Te entregamos las llaves el lunes.", "El lunes se realizará la entrega."], 1, "Quién hace qué, con un verbo: *Te entregamos las llaves el lunes.*"),
    write("U80.L03.a04", CARD.claro, "*Reescribe* en lenguaje claro (para el inquilino, de *tú* o de *usted*): «El arrendatario queda obligado a efectuar el pago de la renta dentro de los primeros cinco días naturales de cada mes.»", ["Tienes que pagar la renta en los primeros cinco días de cada mes."], "*Tienes que pagar la renta en los primeros cinco días de cada mes.*", {
      long: true,
      placeholder: "en lenguaje claro",
      pattern: `^${keeps("pag", "renta", "(cinco|5)", "(mes)")}${NO_LEGAL}(?!.*(efectuar|el pago de))${PARA}$`,
      wrong: [{ answer: "Tienes que pagar la renta cada mes.", feedback: "Falta el plazo: los primeros cinco días.", tag: "claro-omite-obligacion" }],
    }),
    write("U80.L03.a05", CARD.penalizacion, "*Reescribe* en lenguaje claro: «La falta de pago oportuno dará lugar a una penalización equivalente al diez por ciento del monto adeudado.»", ["Si pagas tarde, pagas un 10 % más."], "*Si pagas tarde, pagas un 10 % más* (de lo que debes).", {
      long: true,
      placeholder: "en lenguaje claro",
      pattern: `^${keeps("(tarde|a tiempo|retras|despu[eé]s)", "(10|diez)")}${NO_LEGAL}(?!.*(la falta de pago|equivalente))${PARA}$`,
      wrong: [{ answer: "Si pagas tarde, pagas una multa.", feedback: "Falta la consecuencia exacta: un 10 % más.", tag: "claro-omite-obligacion" }],
    }),
    write("U80.L03.a06", CARD.subarrendar, "*Reescribe* en lenguaje claro: «Queda prohibido subarrendar el inmueble sin el consentimiento previo y por escrito de la arrendadora.»", ["No puedes rentarle el departamento a otra persona sin permiso por escrito de la dueña."], "*No puedes rentarle el departamento a otra persona sin permiso por escrito de la dueña.*", {
      long: true,
      placeholder: "en lenguaje claro",
      pattern: `^${keeps("(no (puedes|puede|pueden|se puede)|prohibid|no est[aá] permitido)", "(rent|subarrend|prest)", "(permiso|autoriz|acuerdo|consentimiento)", "escrito")}${NO_LEGAL}${PARA}$`,
      wrong: [{ answer: "No puedes rentarle el departamento a otra persona.", feedback: "Se perdió la condición: sin permiso **por escrito** de la dueña.", tag: "claro-omite-obligacion" }],
    }),
    write("U80.L03.a07", CARD.claro, "*Reescribe* en lenguaje claro: «Los arrendatarios podrán tener una mascota de talla pequeña o mediana.»", ["Pueden tener una mascota pequeña o mediana."], "*Pueden tener una mascota pequeña o mediana.*", {
      long: true,
      placeholder: "en lenguaje claro",
      pattern: `^${keeps("(pued|se permite|est[aá] permitido|s[ií] se vale)", "mascota", "(peque[ñn]|median)")}(?!.*(deben|tienen que|obligad))${NO_LEGAL}${PARA}$`,
      wrong: [{ answer: "Deben tener una mascota pequeña o mediana.", feedback: "*Podrán* es permiso, no obligación: *pueden tener*.", tag: "claro-cambia-sentido" }],
    }),
    own(
      "U80.L03.a08",
      CARD.claro,
      "*Reescribe* el aviso del edificio en lenguaje claro para los vecinos (150–250 palabras): todas las fechas, horarios, obligaciones y consecuencias, en voz activa y sin copiar frases del original.",
      PLAIN_MODEL,
      `^${words(150)}(?!(\\S+\\s+){260})${NOTICE_FACTS}${NO_LEGAL}${noCopyFrom(NOTICE)}${notCopy(PLAIN_MODEL)}${LONG_TEXT}$`,
      PLAIN_CHECK,
      { long: true, maxChars: 3000, placeholder: "el aviso en lenguaje claro", scene: NOTICE_BLOCK },
    ),
    {
      id: "U80.L03.a09",
      kind: "explain",
      step: 7,
      title: "La rúbrica I",
      concepts: [],
      blocks: [{ kind: "note", text: RUBRIC_NOTE_C2 }],
    },
    wrapup(
      "U80.L03.a10",
      ["Lenguaje claro: quién hace qué, una idea por oración, verbos, palabras comunes, nada perdido.", "*Podrán* sigue siendo permiso; los plazos y las consecuencias no se pierden."],
      ["Después: la comprobación de la unidad, en un día o dos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U80.L04 — Comprobación de la Unidad 80

const POOL =
  "REGLAMENTO DE USO DE LA ALBERCA MUNICIPAL DE SANTA MARÍA. Artículo 1. Los usuarios deberán presentar su credencial vigente en el acceso. Artículo 2. Es obligatorio el uso de gorra de natación y de traje de baño de material sintético; no se permitirá el ingreso con ropa de algodón. Artículo 3. Previo al ingreso a la alberca, los usuarios quedan obligados a ducharse. Artículo 4. Los menores de doce años únicamente podrán ingresar acompañados de un adulto responsable, quien deberá permanecer en el área de la alberca durante toda la sesión. Artículo 5. Queda prohibido introducir alimentos, bebidas y envases de vidrio en el área de la alberca. Artículo 6. El usuario que acumule tres faltas injustificadas en un mes perderá su lugar en el horario asignado, sin perjuicio de que pueda inscribirse nuevamente en el siguiente periodo. Artículo 7. En caso de tormenta eléctrica, la sesión se suspenderá de inmediato, sin que ello dé lugar a la reposición de la clase. Artículo 8. El incumplimiento de las disposiciones del presente reglamento dará lugar a la suspensión temporal del acceso.";
const COMMENTS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Comentarios bajo un video de cocina · lupita.cocina", es: "Se ve de pelos 😍 ¿cuánto tiempo lo dejas en el horno?" },
    { who: "beto_02", es: "Qué oso, yo lo intenté el finde y se me quemó todo 💀" },
    { who: "dany.mtz", es: "Porfa haz los chilaquiles de tu abuela 🙏" },
    { who: "regio.foodie", es: "Está cañón conseguir chile pasilla aquí en Monterrey, ¿con qué lo cambio?" },
    { who: "sofi_r", es: "Me late mucho tu canal, tqm 💛" },
  ],
};
const CHECK_TEXTS: Block = { kind: "dialogue", lines: [{ who: "Texto 1 · reglamento", es: POOL }, ...COMMENTS.lines] };
const POSTER_MODEL =
  "Bienvenidos a la alberca. Trae tu credencial. Usa gorra y traje de baño sintético: no se puede entrar con ropa de algodón. Báñate antes de entrar al agua. Los niños de menos de 12 años entran con un adulto, que se queda en la alberca toda la clase. No traigas comida, bebidas ni nada de vidrio. Si faltas 3 veces en un mes sin justificar, pierdes tu horario, pero puedes inscribirte otra vez el siguiente periodo. Si hay tormenta eléctrica, la clase se cancela y no se repone. Si no respetas estas reglas, te pueden suspender un tiempo.";
const POOL_FACTS = keeps("credencial", "gorra", "(algod[oó]n|sint[eé]tic)", "(duch|ba[ñn])", "(12|doce)", "(adult|acompa)", "(comida|alimentos|comer)", "(vidrio)", "(3|tres)", "(tormenta|rayos)");

const L04: Lesson = {
  id: "U80.L04",
  slug: "u80-l04",
  title: "Comprobación de la Unidad 80",
  profile: "CP",
  minutes: "16–18",
  objective: "Demostrar sin ayuda que entiendes un reglamento y un hilo de comentarios juveniles, y que puedes pasar un reglamento a lenguaje claro.",
  version: "1",
  after: ["U80.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U80.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 80",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Un reglamento y un hilo de comentarios; preguntas en español y, al final, el reglamento en lenguaje claro para un cartel. Nada se bloquea: puedes seguir y repasar." },
        CHECK_TEXTS,
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    understand("U80.L04.a02", CARD.reglamento, "Reglamento: ¿puede entrar sola a la alberca una niña de diez años?", CHECK_TEXTS, ["(^|[ ,¿¡])no([ ,.;:!?]|$)", "(adult|acompa|mam[aá]|pap[aá]|alguien mayor)"], "No: los menores de doce años entran con un adulto, que se queda toda la sesión.", "Artículo 4.", { not: "(s[ií] puede|puede entrar sola)" }),
    understand("U80.L04.a03", CARD.sinPerjuicio, "Reglamento: ¿qué pasa si faltas tres veces en un mes sin justificación? ¿Puedes volver?", CHECK_TEXTS, ["(pierd|perder|quit)", "(lugar|horario)", "(siguiente|pr[oó]ximo|otra vez|de nuevo|nuevamente|volver|despu[eé]s)"], "Pierdes tu lugar en el horario, pero puedes inscribirte otra vez en el siguiente periodo.", "Artículo 6: *sin perjuicio de que pueda inscribirse nuevamente* = eso no quita que pueda volver a inscribirse."),
    understand("U80.L04.a04", CARD.reglamento, "Reglamento: si hay tormenta eléctrica a media clase, ¿te dan otra clase?", CHECK_TEXTS, ["(^|[ ,¿¡])no([ ,.;:!?]|$)", "(suspend|cancel|termin|para|acaba|se va)"], "No: la sesión se suspende de inmediato y no se repone.", "Artículo 7: *sin que ello dé lugar a la reposición* = no se repone."),
    understand("U80.L04.a05", CARD.queOso, "Comentarios: ¿qué le pasó a beto_02 con la receta, y cómo se siente?", CHECK_TEXTS, ["quem", "(verg[uü]enza|pena|apen|rid[ií]cul|mal)"], "Se le quemó todo y le da vergüenza (*qué oso*).", "*Qué oso* = qué vergüenza."),
    understand("U80.L04.a06", CARD.canon, "Comentarios: ¿qué problema tiene regio.foodie?", CHECK_TEXTS, ["(dif[ií]cil|complicad|no (hay|encuentra|consigue)|cuesta trabajo|consegu)", "(chile|pasilla)"], "Que en Monterrey es difícil conseguir chile pasilla: pregunta con qué lo puede cambiar.", "*Está cañón* = está difícil."),
    own(
      "U80.L04.a07",
      CARD.claro,
      "*Escribe* el reglamento en lenguaje claro para un cartel en la entrada (60–150 palabras): todas las reglas y consecuencias, en voz activa.",
      POSTER_MODEL,
      `^${words(60)}(?!(\\S+\\s+){160})${POOL_FACTS}${NO_LEGAL}${noCopyFrom(POOL)}${notCopy(POSTER_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, puntos que se comprueban ya: 60–150 palabras; las reglas (credencial, gorra y traje sintético, bañarse antes, menores de 12 con un adulto, sin comida ni vidrio, tres faltas, tormenta); sin las fórmulas del reglamento (*los usuarios, previo al ingreso, quedan obligados, sin perjuicio, dará lugar…*); sin copiar seis palabras seguidas.",
      { long: true, placeholder: "el cartel en lenguaje claro" },
    ),
    wrapup(
      "U80.L04.a08",
      ["Comprobación de la Unidad 80 terminada: leer un reglamento, entender a los jóvenes, pasar un texto a lenguaje claro.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: los tiempos de otros textos (Unidad 81)."],
    ),
  ],
};

export const UNIT_80: Unit = {
  id: "U80",
  slug: "u80",
  number: 80,
  level: "c2",
  course: "C2.1",
  title: "Registros extremos",
  english: "Extreme registers",
  purpose:
    "Leer los dos extremos del registro: un contrato, un aviso y un reglamento (y pasarlos a lenguaje claro sin perder nada), y el habla de los jóvenes y de las redes (para reconocer).",
  note: "El contrato, los avisos, el reglamento, el chat y la cuenta de tacos son inventados; el contrato no es asesoría legal. El habla juvenil es solo para reconocer y se revisa cada año (CC2-10).",
  lessons: [L01, L02, L03, L04],
};
