// Unit 85 — Los Méxicos (Course C2.2, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §3, Unidad 85 (U85.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The Spanish of Mexico is many: the main accent zones (F34), described in
// words and approximate transcriptions until reviewed audio from speakers of
// each zone exists (CC2-9: never a central voice imitating another; the
// hearing part is pending), regional words and Mexican grammatical uses
// (G105, recognition), and Spanish in contact with the Indigenous languages.
// Principle of the course: description without hierarchy; no variety is
// «more correct» (variedad-jerarquia). Every regional feature and word is
// marked for dialectological review before publication [V]; the INALI
// figures are cited with their year (2008). The voices of «Mil voces», the
// interview with Yolanda Pech and the voice messages are originals.
import { pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { LONG_TEXT, avoids, keeps } from "./c1";
import { understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_85_CONTENT_KEY = "sobremesa-lesson-content-u85";

const F34 = "F34";
const G105 = "G105";

/** Catalogue senses practised in this unit. */
const CARD = {
  acento: "v-el-acento",
  aspirar: "v-aspirar-la-s",
  variedad: "extra-ideas-y-conceptos-3-variedad",
  originaria: "v-la-lengua-originaria",
  prestamo: "v-el-prestamo-linguistico",
  hablante: "v-el-hablante",
  bilingue: "trabajo-adjetivos-profesionales-bilingue",
  norteno: "gente-norteno",
  regiomontano: "v-regiomontano",
  regio: "v-regio",
  tapatio: "gente-tapatio",
  jarocho: "v-jarocho",
  yucateco: "gente-yucateco",
  chilango: "gente-chilango",
  lonche: "v-lonche",
  troca: "v-troca",
  raite: "v-raite",
  aventon: "v-el-aventon",
  plebe: "v-la-plebe",
  tejuino: "v-el-tejuino",
  birria: "comida-birria",
  chel: "v-chel",
  tuch: "v-el-tuch",
  xix: "v-el-xix",
  pibil: "v-pibil",
  merito: "v-ya-merito",
  luegoLuego: "v-luego-luego",
  queTanto: "v-que-tanto",
  nomas: "local-muletillas-y-diminutivos-nomas",
  apapachar: "extra-verbos-1-apapachar",
  escuincle: "local-palabras-casuales-escuincle",
  itacate: "local-palabras-del-nahuatl-itacate",
  mecate: "local-palabras-del-nahuatl-mecate",
  popote: "local-palabras-del-nahuatl-popote",
  molcajete: "basico-cocina-y-utensilios-molcajete",
  tlapaleria: "local-palabras-del-nahuatl-tlapaleria",
  zacate: "v-el-zacate",
};

/** What a regional word or use means, written in general Spanish (TM, recognition). */
const meaning = (id: string, concept: string, prompt: string, model: string, pattern: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity =>
  write(id, concept, prompt, [model], explanation, { activityType: "TM", direction: "receptiva", step: 5, placeholder: "en español general", long: true, pattern: `^${pattern}[^<>{}]{1,300}$`, ...extra });

/** No hierarchy between varieties (variedad-jerarquia). */
const NO_HIERARCHY = avoids("(incorrect[oa]s?|mal hablad[oa]s?|hablan mal|habla mal|feo|fea|naco|naca|corrupt[oa]|peor|mejor)");

// ---------------------------------------------------------------------------
// U85.L01 — Mapa de acentos

const VOICES: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Voz 1", es: "«Ahorita voy por la leshe y el shocolate pa'l desayuno.» [la ch suena casi como sh; ritmo pausado, entonación marcada]" },
    { who: "Voz 2", es: "«Lo' muchacho' se fueron al malecón con lo' primo' de Boca del Río.» [la s final casi no se oye o suena como una h suave]" },
    { who: "Voz 3", es: "«Comimos pam con cochinita en el centro de Mérida.» [la n final suena como m; cortes en la voz entre vocales: «la | escuela»]" },
    { who: "Voz 4", es: "«¿Mande? ¡No, pos sí está bien bonito, eh!» [entonación «cantada», que sube y baja mucho al final de cada frase]" },
    { who: "Voz 5", es: "«Nos vemos ahorita en el metro Insurgentes, ¿va?» [vocales sin acento muy débiles, «much's gracias»; final que sube y luego baja]" },
    { who: "Voz 6", es: "«Vamo' a Caleta, que lo' pescadore' ya llegaron.» [la s final aspirada, como en otras costas; habla de Acapulco]" },
  ],
};
const VERACRUZ_MODEL =
  "Hana, si oyes a alguien que casi no pronuncia la s al final de las palabras, como «lo' niño'», o que la dice como una h suave, puede ser de la costa de Veracruz. A veces la n final suena más atrás, como en «pan» con la boca abierta. No es que hablen mal: es otra regla.";

const L01: Lesson = {
  id: "U85.L01",
  slug: "u85-l01",
  title: "Mapa de acentos",
  profile: "SL",
  minutes: "14–16",
  objective: "Reconocer por sus rasgos las grandes zonas de pronunciación del español de México.",
  version: "1",
  after: ["U84.L03"],
  activities: [
    {
      id: "U85.L01.a01",
      kind: "explain",
      step: 1,
      title: "Seis maneras de sonar mexicano",
      concepts: [F34, CARD.acento, CARD.aspirar, CARD.variedad, CARD.norteno, CARD.regiomontano, CARD.regio, CARD.tapatio, CARD.jarocho, CARD.yucateco, CARD.chilango],
      blocks: [
        { kind: "text", text: "**Norte** (Chihuahua, Sonora): la *ch* se suaviza hasta sonar casi como *sh* (*[mushasho]*), ritmo pausado, entonación marcada. **Centro**: la referencia de este curso; vocales sin acento débiles, final que sube y baja. **Occidente** (Jalisco): entonación «cantada», *¿mande?*. **Costas del Golfo** (Veracruz, Tabasco): la *s* final se **aspira** o se pierde (*[lo' niño']*), la *n* final suena más atrás. **Costa del Pacífico** (Guerrero, la costa de Oaxaca): también la *s* aspirada. **Yucatán**: cortes en la voz entre vocales y *n* final como *m* (*[pam]*), por el contacto con el maya." },
        { kind: "note", text: "**Ninguna variedad es mejor ni más correcta**: cada una tiene sus reglas (*variedad-jerarquia*). Y no todo el norte suena igual: Monterrey (los *regiomontanos* o *regios*) no suena como Sonora. Gentilicios: *norteño, regiomontano, tapatío* (Guadalajara), *jarocho* (Veracruz), *yucateco*, *chilango* (Ciudad de México; coloquial, y según quién lo diga puede sentirse despectivo). Las voces se describen con palabras y con transcripciones aproximadas entre corchetes; el audio de hablantes de cada zona llegará cuando esté revisado, nunca una voz del centro imitando a otra." },
      ],
    },
    pick("U85.L01.a02", F34, "«Me tomé un vaso de leshe con shocolate.» La *ch* suena casi como *sh*. ¿De qué zona es probablemente?", ["Del norte (Chihuahua, Sonora).", "De Yucatán."], 0, "La *ch* suavizada es un rasgo del noroeste [V]."),
    pick("U85.L01.a03", CARD.aspirar, "«Lo' niño' fueron a la playa.» ¿Qué rasgo es y de dónde?", ["La *s* final aspirada: costas del Golfo o del Pacífico.", "La *n* final como *m*: Yucatán."], 0, "*S* aspirada: costas de México (y gran parte del Caribe)."),
    pick("U85.L01.a04", F34, "«Pásame el pam.» La *n* final suena como *m*, y hay cortes en la voz entre vocales. ¿De dónde?", ["De Yucatán, por el contacto con el maya.", "Del centro."], 0, "*N* final como *m* y cortes glotales: Yucatán [V]."),
    pick("U85.L01.a05", F34, "Una entonación «cantada», que sube y baja mucho, y un *¿mande?* al contestar. ¿De dónde suele ser?", ["Del occidente (Jalisco).", "De la costa del Golfo."], 0, "Entonación cantada: occidente, sobre todo Jalisco [V]."),
    pick("U85.L01.a06", CARD.variedad, "Un amigo dice que en Veracruz «hablan mal» porque «se comen las eses». ¿Qué le contestas?", ["Que es otra variedad, con sus propias reglas; no es incorrecta.", "Que tiene razón: lo correcto es pronunciar todas las eses."], 0, "Aspirar la *s* es una regla de muchas variedades del español, no un error.", { wrong: { 1: { feedback: "No hay variedades «correctas» e «incorrectas»: la *s* aspirada es una regla de muchas zonas.", tag: "variedad-jerarquia" } } }),
    {
      id: "U85.L01.a07",
      kind: "explain",
      step: 2,
      title: "Seis voces de «Mil voces»",
      concepts: [],
      blocks: [{ kind: "text", text: "El pódcast *Mil voces* reunió a seis personas de distintas partes de México. Lee las transcripciones (los rasgos van entre corchetes) y di de qué zona es cada una y por qué. La parte de oído llegará con el audio revisado." }, VOICES],
    },
    understand("U85.L01.a08", F34, "Voz 1: ¿de qué zona es y qué te lo dice?", VOICES, ["(norte|chihuahua|sonora|norteñ)", "(ch|sh|leshe|shocolate|pausad|entonaci)"], "Del norte (Chihuahua o Sonora): la *ch* suena casi como *sh*.", "*Leshe, shocolate*: la *ch* suavizada."),
    understand("U85.L01.a09", F34, "Voz 2: ¿de qué zona es y qué te lo dice?", VOICES, ["(golfo|veracruz|jarocho|costa|boca del r[ií]o)", "(s|ese|aspir|se come|no se oye|h suave)"], "De la costa del Golfo (Veracruz): la *s* final casi no se oye. Boca del Río está junto al puerto de Veracruz.", "*Lo' muchacho'*: la *s* aspirada."),
    understand("U85.L01.a10", F34, "Voz 3: ¿de qué zona es y qué te lo dice?", VOICES, ["(yucat|m[eé]rida|peninsula|península|sureste)", "(n|m|pam|corte|maya|cochinita)"], "De Yucatán: la *n* final suena como *m* (*pam*) y hay cortes entre vocales.", "*Pam* por *pan*: rasgo yucateco."),
    understand("U85.L01.a11", F34, "Voz 4: ¿de qué zona es y qué te lo dice?", VOICES, ["(occidente|jalisco|guadalajara|tapat)", "(cantad|entonaci|sube|mande)"], "Del occidente, probablemente Jalisco: la entonación cantada y el *¿mande?*.", "Entonación cantada: occidente."),
    understand("U85.L01.a12", F34, "Voz 5: ¿de qué zona es y qué te lo dice?", VOICES, ["(centro|ciudad de m[eé]xico|cdmx|chilang|capital|df)", "(vocal|d[eé]bil|metro|insurgentes|sube|baja|final)"], "Del centro, de la Ciudad de México: vocales sin acento débiles, el final que sube y baja, y el metro Insurgentes.", "La variedad de referencia de este curso."),
    understand("U85.L01.a13", F34, "Voz 6: ¿de qué zona es y qué te lo dice?", VOICES, ["(pac[ií]fico|guerrero|acapulco|costa)", "(s|ese|aspir|caleta|pescador)"], "De la costa del Pacífico, Acapulco (Guerrero): la *s* aspirada, y Caleta es una playa de Acapulco.", "La *s* aspirada también está en el Pacífico: el lugar ayuda a distinguirla del Golfo."),
    own(
      "U85.L01.a14",
      CARD.aspirar,
      "*Escribe* un mensaje a Hana (30–90 palabras) que le explique cómo reconocer a alguien de la costa de Veracruz al oírlo, sin juzgar su forma de hablar.",
      VERACRUZ_MODEL,
      `^${words(30)}(?!(\\S+\\s+){100})${keeps("(veracruz|jarocho|golfo|costa)", "(s|ese|eses)", "(aspir|se come|se comen|no se oye|no la pronuncia|casi no|desaparec|se pierde|h suave|como una h|como (una )?jota|se va)")}${NO_HIERARCHY}${notCopy(VERACRUZ_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la zona, el rasgo de la *s* y ningún juicio («hablan mal», «incorrecto», «mejor»…). La claridad queda «pendiente de revisión».",
      { long: true, placeholder: "tu mensaje a Hana" },
    ),
    wrapup(
      "U85.L01.a15",
      ["Norte: *ch* suave, ritmo pausado. Centro: vocales débiles. Occidente: entonación cantada. Costas: *s* aspirada. Yucatán: *n* como *m*, cortes entre vocales.", "Ninguna variedad es mejor: cada una tiene sus reglas."],
      ["Con el audio revisado, estas voces se podrán oír.", "Después: las palabras de cada región."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U85.L02 — Léxico regional

const COUSIN = "Quihubo, primo. Ayer la plebe y yo fuimos al cerro en la troca de mi apá. Llevamos lonche, pero de regreso se nos ponchó una llanta y nos tuvieron que dar raite. Luego luego llegó un señor y nos ayudó.";
const COUSIN_MODEL = "¿Qué onda, primo? Ayer fui al cerro con mis cuates en la camioneta de mi papá. Llevamos tortas, pero de regreso se nos ponchó una llanta y nos tuvieron que dar un aventón. Un señor llegó enseguida y nos ayudó.";
const HASTA_MODEL = "En México, «la junta es hasta las cinco» quiere decir que empieza a las cinco, no antes. En otros países se entendería que termina a las cinco, así que conviene decir «empieza a las cinco».";

const L02: Lesson = {
  id: "U85.L02",
  slug: "u85-l02",
  title: "Léxico regional",
  profile: "PE",
  minutes: "12–14",
  objective: "Reconocer palabras y usos gramaticales regionales de México y deducirlos por el contexto.",
  version: "1",
  after: ["U85.L01"],
  activities: [
    {
      id: "U85.L02.a01",
      kind: "explain",
      step: 1,
      title: "No hace falta usarlas; hace falta entenderlas",
      concepts: [G105, CARD.lonche, CARD.troca, CARD.raite, CARD.aventon, CARD.plebe, CARD.tejuino, CARD.birria, CARD.chel, CARD.tuch, CARD.xix, CARD.pibil, CARD.merito, CARD.luegoLuego, CARD.queTanto, CARD.nomas],
      blocks: [
        { kind: "text", text: "**Norte:** *troca* (camioneta), *raite* (aventón, del inglés *ride*), *lonche* (comida para llevar), *plebe* (en Sinaloa y Sonora, los muchachos). **Occidente:** *lonche* (en Guadalajara, un tipo de torta), *birria*, *tejuino* (bebida de maíz fermentado). **Yucatán**, del maya: *chel* (rubio), *tuch* (ombligo), *xix* (las sobras), *pibil* (cocinado bajo tierra). **Centro:** *chamba, cuate, padre, chido*." },
        { kind: "text", text: "**Usos gramaticales mexicanos (G105):** *hasta* = «no antes de» (*abren hasta las diez* = abren a las diez); *nomás* = solo, y también «en cuanto» (*nomás llegues, avísame*); *mero* (*el mero día, ya merito*); *luego luego* = inmediatamente; *¿qué tanto?* = ¿cuánto?" },
        { kind: "note", text: "*Hasta* confunde a hablantes de otros países: para ellos, *abren hasta las diez* significa que a las diez cierran (*hasta-sentido*). Y una palabra regional fuera de su zona puede no entenderse: en Mérida, *plebe* no es lo mismo que en Culiacán." },
      ],
    },
    pick("U85.L02.a02", CARD.troca, "«Me fui en la troca de mi compadre.» ¿De qué región es más típica *troca*?", ["Del norte.", "De Yucatán."], 0, "*Troca* (del inglés *truck*): norte de México [V]."),
    pick("U85.L02.a03", CARD.chel, "«La niña salió bien chel, como su abuelo.» ¿De dónde es *chel*?", ["De Yucatán, del maya.", "De Jalisco."], 0, "*Chel*: rubio, en Yucatán [V]."),
    meaning("U85.L02.a04", CARD.raite, "«Mi primo me dio raite en su troca.» ¿Qué significa *raite*?", "un aventón", "(?=.*(avent[oó]n|llev|ride|transporte|lo llevaron|me trajo))", "*Raite* = aventón: lo llevó en su camioneta."),
    meaning("U85.L02.a05", CARD.plebe, "En Culiacán: «¡Ya llegó la plebe!» ¿Quiénes llegaron?", "los muchachos, los amigos", "(?=.*(muchach|chavos|j[oó]venes|chicos|la banda|amigos|cuates|gente joven|la bola))", "*Plebe*, en Sinaloa y Sonora: los muchachos, el grupo de amigos."),
    meaning("U85.L02.a06", CARD.chel, "En Mérida: «El bebé es bien chel.» ¿Cómo es el bebé?", "rubio, güero", "(?=.*(rubi|g[uü]er|cabello claro|pelo claro|claro|blanc))", "*Chel* = rubio, güero."),
    meaning("U85.L02.a07", CARD.xix, "En Mérida: «Ya no queda frijol, nomás el xix.» ¿Qué queda?", "las sobras, lo poquito del fondo", "(?=.*(sobra|resto|residuo|lo que qued|fondo|poquit|nada m[aá]s un poco))", "*Xix* = las sobras, lo que queda al fondo."),
    meaning("U85.L02.a08", CARD.luegoLuego, "«Le escribí y me contestó luego luego.» ¿Cuándo contestó?", "inmediatamente", "(?=.*(inmediat|enseguida|en seguida|al instante|r[aá]pid|de volada|ya mismo|en ese momento))", "*Luego luego* = inmediatamente (no «después»)."),
    meaning("U85.L02.a09", G105, "Un letrero en Puebla: «La tienda abre hasta las diez.» ¿A qué hora puedes entrar?", "a las diez, no antes", "(?=.*(10|diez))(?!.*(cierra|cerrad|hasta las (10|diez) (abiert|est[aá] abiert)))", "En México, *abre hasta las diez* = abre a las diez, no antes.", { wrong: [{ answer: "Antes de las diez, porque a las diez cierra.", feedback: "En México, *hasta* aquí es «no antes de»: abre a las diez.", tag: "hasta-sentido" }] }),
    meaning("U85.L02.a10", CARD.queTanto, "«¿Qué tanto le falta a tu tesis?» ¿Qué te preguntan?", "cuánto le falta", "(?=.*(cu[aá]nto))", "*¿Qué tanto?* = ¿cuánto?"),
    meaning("U85.L02.a11", CARD.nomas, "«Nomás llegues, avísame.» ¿Cuándo tienes que avisar?", "en cuanto llegues", "(?=.*(en cuanto|apenas|tan pronto|cuando llegues|al llegar|en el momento|luego luego|inmediat|nada m[aá]s llegues))", "*Nomás llegues* = en cuanto llegues."),
    own(
      "U85.L02.a12",
      G105,
      "Le dices a una colega de Colombia: «La junta es hasta las cinco». *Explica* (20–70 palabras) por qué se puede confundir y cómo decirlo sin ambigüedad.",
      HASTA_MODEL,
      `^${words(20)}(?!(\\S+\\s+){80})${keeps("hasta", "(empieza|comienza|inicia|a partir|no antes|desde las)", "(termina|acaba|cierra|se acaba|hasta esa hora|otros pa[ií]ses|colombia|fuera de m[eé]xico)")}${notCopy(HASTA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: que en México *hasta* marca el comienzo, que fuera de México se entiende como el final, y una forma clara (*empieza a las cinco*).",
      { long: true, placeholder: "tu explicación" },
    ),
    own(
      "U85.L02.a13",
      CARD.aventon,
      `*Reescribe* en español general del centro el mensaje de tu primo de Sonora (sin las palabras del norte): «${COUSIN}»`,
      COUSIN_MODEL,
      `^${words(25)}(?!(\\S+\\s+){90})${keeps("(muchach|chavos|amigos|cuates|banda|primos|compas)", "camioneta", "(comida|torta|s[aá]ndwich|tacos|algo de comer)", "(avent[oó]n|nos llev|nos trajo|nos jal)", "(enseguida|en seguida|inmediat|r[aá]pid|de volada|al ratito|en ese momento)")}${avoids("(plebe|troca|raite|luego luego|lonche|ap[aá])")}${notCopy(COUSIN)}${notCopy(COUSIN_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: el mismo contenido (los amigos, la camioneta, la comida, el aventón, que el señor llegó enseguida) sin *plebe, troca, lonche, raite, luego luego, apá*.",
      { long: true, placeholder: "el mensaje en español del centro" },
    ),
    wrapup(
      "U85.L02.a14",
      ["Norte: *troca, raite, plebe, lonche*. Occidente: *tejuino, birria*. Yucatán: *chel, tuch, xix, pibil*.", "*Hasta las diez* en México = a partir de las diez. *Luego luego* = inmediatamente. *¿Qué tanto?* = ¿cuánto?"],
      ["Después: el español y las lenguas originarias de México."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U85.L03 — Español y lenguas originarias

const INTERVIEW: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Entrevista con Yolanda Pech, maestra bilingüe en Valladolid, Yucatán · Pregunta 1", es: "—Yolanda, ¿en qué lengua creciste? —En maya. En mi casa se hablaba maya; el español lo aprendí en la primaria, a los seis años, y me costó mucho, porque la maestra no hablaba maya." },
    { who: "Pregunta 2", es: "—¿Cómo era tu escuela? —Nos pedían que habláramos solo español. Si un niño hablaba maya en el recreo, lo regañaban. Muchos de mis compañeros dejaron de hablarlo, y algunos ya no se lo enseñaron a sus hijos. Yo tuve suerte: mi abuela no me dejó olvidarlo." },
    { who: "Pregunta 3", es: "—Mucha gente dice que el maya es un dialecto. —Es una lengua. Tiene su gramática, su escritura, su literatura, y millones de palabras que el español no tiene. Además, la ley mexicana la reconoce desde 2003 como lengua nacional, igual que el español. Decir «dialecto» es una forma de decir que vale menos, y no vale menos." },
    { who: "Pregunta 4", es: "—¿Y ahora enseñas en las dos lenguas? —Sí. En mi grupo, los niños aprenden a leer en maya y en español. Al principio algunos papás tenían miedo de que sus hijos no aprendieran bien el español; ahora ven que los niños que leen en las dos lenguas leen mejor en las dos." },
    { who: "Pregunta 5", es: "—¿Qué cambió para tu hija? —Mi hija creció hablando maya sin vergüenza. Yo, a su edad, lo escondía. Ella lo presume: canta en maya, le escribe a su abuela en maya. Eso no pasaba cuando yo era niña." },
    { who: "Pregunta 6", es: "—¿Qué palabras del maya usan todos en Yucatán, aunque no hablen maya? —Muchísimas. Yo misma, cuando estoy en Mérida, le digo a mi hija «tápate el tuch» sin darme cuenta de que estoy hablando maya. Y nadie dice que comimos cochinita «cocinada bajo tierra»: decimos pibil." },
  ],
};
const DIALECT_MODEL =
  "Mira, en México no se dice que el náhuatl o el maya sean «dialectos». Son lenguas: tienen su propia gramática, su vocabulario, su historia y, en muchos casos, su literatura. Desde 2003 la ley las reconoce como lenguas nacionales, con la misma validez que el español. Llamarlas «dialectos» suena a que valen menos o a que son una forma incompleta del español, y no lo son: son lenguas distintas, de familias distintas. En el catálogo del INALI hay 68 agrupaciones lingüísticas.";

const L03: Lesson = {
  id: "U85.L03",
  slug: "u85-l03",
  title: "Español y lenguas originarias",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender un texto sobre las lenguas originarias de México y su huella en el español.",
  version: "1",
  after: ["U85.L02"],
  activities: [
    {
      id: "U85.L03.a01",
      kind: "explain",
      step: 1,
      title: "Sesenta y ocho lenguas, y el español",
      concepts: [CARD.originaria, CARD.prestamo, CARD.hablante, CARD.bilingue, CARD.apapachar, CARD.escuincle, CARD.itacate, CARD.mecate, CARD.popote, CARD.molcajete, CARD.tlapaleria, CARD.zacate],
      blocks: [
        { kind: "text", text: "Según el catálogo del INALI (2008), en México se hablan **68 agrupaciones lingüísticas**, con **364 variantes**, de **11 familias**. La Ley General de Derechos Lingüísticos de los Pueblos Indígenas (2003) las reconoce como **lenguas nacionales**, con la misma validez que el español. Son **lenguas originarias**, no «dialectos» (*lengua-dialecto*)." },
        { kind: "text", text: "Su huella está en el español de todos los días. **Préstamos** del náhuatl: *aguacate, chocolate, jitomate, chile, elote, ejote, cacahuate, guajolote, popote, mecate, molcajete, tianguis, papalote, chapulín, cuate, apapachar, escuincle, itacate, zacate, tlapalería*. Del maya, en Yucatán: *chel, tuch, xix, pibil*. El náhuatl y el maya son lenguas de familias distintas." },
        { kind: "note", text: "Si el INALI publica un catálogo nuevo, estas cifras se actualizan." },
      ],
    },
    pick("U85.L03.a02", CARD.prestamo, "«Papalote», «chapulín» y «apapachar» vienen…", ["Del náhuatl.", "Del maya.", "Del latín."], 0, "Los tres son nahuatlismos."),
    pick("U85.L03.a03", CARD.prestamo, "«Tuch» y «pibil» vienen…", ["Del maya, en Yucatán.", "Del náhuatl.", "Del inglés."], 0, "Mayismos del español de Yucatán [V]."),
    pick("U85.L03.a04", CARD.originaria, "Un turista pregunta si el zapoteco es «un dialecto del español». ¿Qué le dices?", ["Que es una lengua, de otra familia, reconocida como lengua nacional.", "Que sí, porque se habla en México."], 0, "El zapoteco es una lengua originaria, no una forma del español.", { wrong: { 1: { feedback: "Es una lengua distinta, no un dialecto del español.", tag: "lengua-dialecto" } } }),
    {
      id: "U85.L03.a05",
      kind: "explain",
      step: 2,
      title: "Una entrevista de «Mil voces»",
      concepts: [],
      blocks: [{ kind: "text", text: "Yolanda Pech es maestra bilingüe en Valladolid, Yucatán. Lee la entrevista." }, INTERVIEW],
    },
    understand("U85.L03.a06", CARD.originaria, "¿Qué cuenta Yolanda de su escuela primaria?", INTERVIEW, ["(solo (en )?español|prohib|no (los |nos )?dejaban|rega[ñn])", "(maya)"], "Que les pedían hablar solo español y regañaban a quien hablaba maya en el recreo.", "Por eso muchos compañeros dejaron de hablarlo."),
    understand("U85.L03.a07", CARD.originaria, "¿Por qué dice que el maya no es un dialecto?", INTERVIEW, ["(gram[aá]tica|escritura|literatura|ley|nacional|reconoc|valid|lengua)"], "Porque tiene su gramática, su escritura y su literatura, y la ley lo reconoce desde 2003 como lengua nacional.", "«Dialecto» sugiere que vale menos."),
    understand("U85.L03.a08", CARD.bilingue, "¿Qué notaron los papás de sus alumnos?", INTERVIEW, ["(leen mejor|aprenden mejor|mejor en las dos|no (pierden|olvidan)|bien el español|las dos lenguas)"], "Que los niños que leen en maya y en español leen mejor en las dos lenguas.", "Su miedo era que no aprendieran bien el español."),
    understand("U85.L03.a09", CARD.hablante, "¿Qué cambió entre Yolanda y su hija?", INTERVIEW, ["(vergüenza|verg[uü]enza|escond|presum|orgull|sin miedo)"], "Yolanda escondía el maya de niña; su hija lo habla sin vergüenza y lo presume.", "De esconder la lengua a presumirla."),
    understand("U85.L03.a10", CARD.tuch, "¿Qué palabra del maya usa Yolanda sin darse cuenta, y qué significa?", INTERVIEW, ["(tuch|pibil)", "(ombligo|bajo tierra|enterrad|horno)"], "*Tuch*, el ombligo (también *pibil*, cocinado bajo tierra).", "Préstamos del maya en el español de Yucatán."),
    own(
      "U85.L03.a11",
      CARD.originaria,
      "Un amigo extranjero dice que en México «hay muchos dialectos indígenas». *Explícale* (60–120 palabras) por qué «dialecto» es un error.",
      DIALECT_MODEL,
      `^${words(60)}(?!(\\S+\\s+){130})${keeps("lengua", "(gram[aá]tica|reglas|sistema|propi[oa]|vocabulario|literatura)", "(ley|reconoc|nacional|oficial|validez|derechos)")}${NO_HIERARCHY}${notCopy(DIALECT_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: que son lenguas, con su propio sistema, reconocidas por la ley. El tono queda «pendiente de revisión».",
      { long: true, placeholder: "tu explicación" },
    ),
    wrapup(
      "U85.L03.a12",
      ["68 agrupaciones lingüísticas, 364 variantes, 11 familias (INALI, 2008): lenguas nacionales desde 2003, no «dialectos».", "Préstamos del náhuatl (*apapachar, itacate, popote*) y del maya (*chel, tuch, pibil*)."],
      ["Después: la comprobación de la unidad, en un día o dos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U85.L04 — Comprobación de la Unidad 85

const MESSAGES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mensaje de voz 1, transcrito", es: "«Quihubo, Toño. Aquí en Monterrey está haciendo un calorón. Mañana subimos al cerro de la Silla en la troca de mi primo, ¿te late?» [ritmo pausado, entonación marcada]" },
    { who: "Mensaje de voz 2, transcrito", es: "«¡Toño! Aquí en el puerto ta' to' bien, nomá' que hace un calor de lo' mil demonio'. Vente pa'cá en diciembre.» [la s final casi no se oye]" },
    { who: "Mensaje de voz 3, transcrito", es: "«Toño, ¿cómo estás? Aquí en Mérida hace un calor, bo'. Te guardé cochinita pibil y pam de la panadería.» [n final como m; cortes entre vocales]" },
  ],
};
const ARTICLE: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Artículo · «Del molcajete al popote»",
      es: "Muchas palabras de la cocina mexicana vienen del náhuatl, la lengua de los mexicas: jitomate, de xītomatl; aguacate, de āhuacatl; chile, de chīlli; elote, de ēlōtl; molcajete, de mōlcaxitl. También popote, que originalmente era el nombre de una planta cuyos tallos se usaban para hacer escobas, y después para beber. Algunas de estas palabras viajaron por el mundo: chocolate, tomate y aguacate se dicen parecido en muchas lenguas. Otras se quedaron en México: en España se dice pajita, no popote, y tomate, no jitomate. Según el Censo 2020 del INEGI, el náhuatl lo hablan más de un millón y medio de personas.",
    },
  ],
};
const CHECK: Block = { kind: "dialogue", lines: [...MESSAGES.lines, ...ARTICLE.lines] };

const L04: Lesson = {
  id: "U85.L04",
  slug: "u85-l04",
  title: "Comprobación de la Unidad 85",
  profile: "CP",
  minutes: "14–16",
  objective: "Demostrar sin ayuda que reconoces variedades de México, entiendes palabras regionales y lees sobre las lenguas originarias.",
  version: "1",
  after: ["U85.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U85.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 85",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Tres mensajes de voz de amigos de Toño, transcritos, y un artículo sobre los nahuatlismos de la cocina. Con el audio revisado, los mensajes se podrán oír. Nada se bloquea." },
        CHECK,
      ],
    },
    understand("U85.L04.a02", F34, "Mensaje 1: ¿de qué zona es y qué te lo dice?", CHECK, ["(norte|monterrey|regio|nuevo le[oó]n|norteñ)", "(troca|ritmo|entonaci|monterrey|cerro de la silla|calor)"], "Del norte, de Monterrey: lo dice él, y usa *troca*; ritmo pausado y entonación marcada.", "Un regiomontano."),
    understand("U85.L04.a03", F34, "Mensaje 2: ¿de qué zona es y qué te lo dice?", CHECK, ["(golfo|veracruz|jarocho|costa|puerto)", "(s|ese|aspir|se come|no se oye|ap[oó]strofo)"], "De la costa del Golfo, del puerto de Veracruz: la *s* final casi no se oye (*ta' to' bien*).", "Un jarocho."),
    understand("U85.L04.a04", F34, "Mensaje 3: ¿de qué zona es y qué te lo dice?", CHECK, ["(yucat|m[eé]rida|pen[ií]nsula|sureste)", "(pam|n final|como m|pibil|corte|maya|bo)"], "De Yucatán (Mérida): *pam* por *pan*, los cortes entre vocales y *pibil*.", "Una yucateca."),
    meaning("U85.L04.a05", CARD.troca, "Mensaje 1: ¿en qué van a subir al cerro?", "en una camioneta", "(?=.*(camioneta|pick ?-?up))", "*Troca* = camioneta (norte)."),
    meaning("U85.L04.a06", CARD.pibil, "Mensaje 3: ¿cómo se cocina la cochinita *pibil*?", "bajo tierra, en un horno de tierra", "(?=.*(bajo tierra|enterrad|horno de tierra|en un hoyo|en la tierra|pib))", "*Pibil*, del maya *pib*: horno bajo tierra."),
    meaning("U85.L04.a07", G105, "Un amigo de Toño escribe: «El museo abre hasta las once». ¿A qué hora pueden entrar?", "a las once, no antes", "(?=.*(11|once))(?!.*(cierra|cerrad))", "*Hasta las once*, en México: a partir de las once.", { wrong: [{ answer: "Antes de las once, porque a las once cierra.", feedback: "En México, *abre hasta las once* = abre a las once.", tag: "hasta-sentido" }] }),
    understand("U85.L04.a08", CARD.prestamo, "Artículo: ¿qué palabras viajaron a otras lenguas?", CHECK, ["(chocolate|tomate|aguacate)"], "*Chocolate, tomate* y *aguacate*.", "Nahuatlismos que viajaron por el mundo."),
    understand("U85.L04.a09", CARD.popote, "Artículo: ¿qué diferencia hay entre México y España con *popote* y *jitomate*?", CHECK, ["(pajita)", "(tomate)"], "En España se dice *pajita* en lugar de *popote* y *tomate* en lugar de *jitomate*.", "Palabras que se quedaron en México."),
    understand("U85.L04.a10", CARD.popote, "Artículo: ¿qué era originalmente el popote?", CHECK, ["(planta|tallo|hierba|zacate|escoba)"], "Una planta cuyos tallos se usaban para hacer escobas.", "Después se usó para beber."),
    wrapup(
      "U85.L04.a11",
      ["Comprobación de la Unidad 85 terminada: acentos, palabras regionales y lenguas originarias.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: las variedades del español del mundo (Unidad 86)."],
    ),
  ],
};

export const UNIT_85: Unit = {
  id: "U85",
  slug: "u85",
  number: 85,
  level: "c2",
  course: "C2.2",
  title: "Los Méxicos",
  english: "The Mexicos",
  purpose:
    "El español de México son muchos: las grandes zonas de acentos, el léxico y los usos gramaticales de cada región, y el español en contacto con las lenguas originarias.",
  note: "Cada rasgo, palabra y zona está pendiente de validación dialectológica. Las voces se describen con transcripciones aproximadas hasta tener audio revisado de hablantes de cada zona; nunca se imitan. Ninguna variedad es más correcta que otra.",
  lessons: [L01, L02, L03, L04],
};
