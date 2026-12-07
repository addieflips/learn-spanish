// Unit 86 — Las variedades del español (Course C2.2, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §3, Unidad 86 (U86.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// A C2 speaker understands any Spanish speaker: Spain, the Caribbean, the
// Río de la Plata, the Andes, Central America and the United States. Every
// feature is for recognition (F35 sounds, G104 grammar, regional words): the
// learner keeps speaking Mexican Spanish and a form of another variety is
// never marked wrong (variedad-error). Only the tasks that ask for Mexican
// Spanish («dilo en español mexicano») require Mexican forms (CB2-11). The
// listening part waits for reviewed audio from speakers of each variety; no
// Mexican voice imitates another (CC2-9). Every feature and word is marked
// for dialectological review [V]. The vulgar Mexican sense of *coger* is
// named as a warning, never exemplified (CU5). Nuria's episode, the party,
// Martina and Wilmer, the hosts' messages, Quique's interview and the
// conference chat are originals.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup } from "./a1";
import { LONG_TEXT, avoids, keeps } from "./c1";
import { inMexican, meaning, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_86_CONTENT_KEY = "sobremesa-lesson-content-u86";

const F35 = "F35";
const G104 = "G104";

/** Catalogue senses practised in this unit. */
const CARD = {
  variedad: "extra-ideas-y-conceptos-3-variedad",
  seseo: "v-el-seseo",
  voseo: "v-el-voseo",
  leismo: "v-el-leismo",
  // Spain
  ordenador: "v-el-ordenador",
  movil: "v-el-movil",
  zumo: "v-el-zumo",
  gafas: "v-las-gafas",
  vale: "v-vale-espana",
  guay: "v-guay",
  coger: "v-coger-el-autobus",
  // Caribbean
  guagua: "v-la-guagua",
  chevere: "v-chevere",
  china: "v-la-china-naranja",
  jevo: "v-el-jevo",
  // Río de la Plata and Andes
  che: "v-che",
  laburo: "v-el-laburo",
  colectivo: "v-el-colectivo",
  pileta: "v-la-pileta",
  birome: "v-la-birome",
  palta: "v-la-palta",
  choclo: "v-el-choclo",
  guaguaBebe: "v-la-guagua-bebe",
  // Central America
  chunche: "v-el-chunche",
  puraVida: "v-pura-vida",
  mae: "v-mae",
  chapin: "v-chapin",
  catracho: "v-catracho",
  guanaco: "v-guanaco",
  nica: "v-nica",
  tico: "v-tico",
  // United States
  parquear: "v-parquear",
  marketa: "v-la-marketa",
  bil: "v-el-bil",
  llamarAtras: "v-llamar-para-atras",
  troca: "v-troca",
  alternancia: "v-la-alternancia-de-lenguas",
  calco: "v-el-calco",
  bilingue: "trabajo-adjetivos-profesionales-bilingue",
  prestamo: "v-el-prestamo-linguistico",
  // The Mexican words said instead
  computadora: "basico-la-casa-computadora",
  celular: "basico-la-casa-celular",
  chido: "mexico-chido",
  tomar: "basico-verbos-comunes-1-tomar",
  ahorita: "mexico-ahorita",
  mande: "saludos-mande",
  novio: "sentimientos-novio",
  naranja: "mercado-naranja",
  chamba: "mexico-chamba",
  alberca: "extra-naturaleza-ciencia-y-lugares-1-alberca",
  aguacate: "comida-aguacate",
  pluma: "basico-escuela-pluma",
  cosa: "palabras-cosa",
};

/** The forms of vos a Mexican reply leaves out (exact, accents included). */
const VOS_FORMS = "(vos|querés|tenés|podés|sabés|venís|mirá|andá|vení|preocupés)";
const VOSOTROS_FORMS = "(vosotros|vosotras|os|vuestr[oa]s?|venís|tenéis|queréis|podéis)";

/** Never «correcting» another variety (variedad-error). */
const varietyError = (feedback: string) => ({ feedback, tag: "variedad-error" });

// ---------------------------------------------------------------------------
// U86.L01 — España

const NURIA: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Nuria, profesora de Valladolid (España) · 1", es: "Hola, soy Nuria. Llegué a la Ciudad de México en septiembre, y esta mañana he desayunado chilaquiles por primera vez. ¡Qué cosa tan rica! Pero os cuento mi primera semana, porque fue de risa." },
    { who: "Nuria · 2", es: "El primer día le pregunté a un señor en la parada: «Perdone, ¿dónde cojo el autobús para Coyoacán?». El señor se puso rojo y una chica me dijo bajito: «Aquí se dice tomar el camión». Luego me explicó por qué, con mucho tacto. Desde entonces digo tomar, ¡vale!" },
    { who: "Nuria · 3", es: "Después, en la oficina, pedí que me arreglaran el ordenador. Mi compañero me dijo: «Ahorita lo veo». Yo le esperé de pie diez minutos, porque en España «ahora» es ya. Volvió dos horas después, tan tranquilo." },
    { who: "Nuria · 4", es: "Lo del «¿mande?» también me desconcertó. Llamaba a alguien por su nombre y me contestaba «¿mande?», y yo pensaba que me pedía que le mandara algo. Ahora me parece la palabra más amable del mundo." },
    { who: "Nuria · 5", es: "Y el taxista, cuando le dije que soy de Valladolid, me preguntó si echaba de menos la cochinita pibil. ¡Pensaba que era de Valladolid de Yucatán! Hay dos. Yo soy de la de España, la del frío y el lechazo." },
    { who: "Nuria · 6", es: "Mis alumnos se ríen de mis «vale» y de mi «guay», y yo de su «padre» y su «chido». Vosotros, si venís a Madrid, avisadme: os invito a un zumo en mi piso. Y traed gafas de sol, que allí también hace sol." },
  ],
};

const NURIA_REPLY =
  "Nuria, no te preocupes: en España «coger» es un verbo normal, pero en México tiene un sentido vulgar, por eso el señor se puso rojo. Aquí decimos «tomar el camión» o «agarrar el camión». A todos los que llegamos de otro país nos pasa algo así.";

const L01: Lesson = {
  id: "U86.L01",
  slug: "u86-l01",
  title: "España",
  profile: "SL",
  minutes: "14–16",
  objective: "Reconocer los rasgos de pronunciación, gramática y léxico del español de la mayor parte de España.",
  version: "1",
  after: ["U85.L04"],
  activities: [
    {
      id: "U86.L01.a01",
      kind: "explain",
      step: 1,
      title: "El español de España, para entenderlo",
      concepts: [F35, G104, CARD.seseo, CARD.leismo, CARD.ordenador, CARD.movil, CARD.zumo, CARD.gafas, CARD.vale, CARD.guay, CARD.coger],
      blocks: [
        { kind: "text", text: "**Pronunciación (F35):** en la mayor parte de España se distingue la *s* de la *z* y de *ce, ci*: *casa* y *caza* suenan distinto (la *z* se parece a la *th* del inglés *think*). La *j* suena más fuerte. En el sur (Andalucía) y en Canarias hay *seseo* y *s* aspirada, como en el Caribe [V]." },
        { kind: "text", text: "**Gramática (G104):** *vosotros* para «ustedes» entre amigos (*¿venís?, os espero, vuestro*); el **perfecto para lo de hoy** (*esta mañana he desayunado tarde*, donde en México decimos *desayuné*); el **leísmo de persona** (*le vi ayer* = lo vi), aceptado por la RAE para un hombre; más *-se* en el subjuntivo (*si tuviese*)." },
        { kind: "text", text: "**Léxico:** *el ordenador* (la computadora), *el móvil* (el celular), *el zumo* (el jugo), *las gafas* (los lentes), *¡vale!* (va, sale), *guay* (padre, chido), *el piso* (el departamento), *el coche* (el carro; en México también se dice *coche*), *coger* (tomar, agarrar)." },
        { kind: "note", text: "En España *coger* es un verbo de todos los días (*coger el autobús, coger un libro*). En México tiene un sentido vulgar: aquí se dice *tomar* o *agarrar*. Nada de esto es un error de nadie: tú sigues hablando tu español mexicano y entiendes el de España (*variedad-error*)." },
      ],
    },
    pick("U86.L01.a02", G104, "Una colega de Madrid escribe: «Esta mañana he desayunado tarde». ¿Qué piensas?", ["Que es normal en España: el perfecto para lo de hoy. En México diríamos «desayuné».", "Que es un error: debería decir «desayuné»."], 0, "En España, lo de hoy va en perfecto [V].", { wrong: { 1: varietyError("No es un error: en España el perfecto se usa para lo que pasó hoy.") } }),
    pick("U86.L01.a03", G104, "«¿Venís a la cena? Os espero a las nueve.» ¿A quién le habla?", ["A varias personas, con *vosotros* (en México: ustedes).", "A una sola persona, con *vos*."], 0, "*Venís, os*: vosotros, el plural de confianza de España."),
    pick("U86.L01.a04", F35, "En Madrid, ¿suenan igual *casa* y *caza*?", ["No: la *z* suena distinto, parecida a la *th* inglesa.", "Sí, igual que en México."], 0, "La distinción *s / z* de la mayor parte de España [V]."),
    pick("U86.L01.a05", CARD.movil, "En España, *el móvil* es…", ["El celular.", "El coche."], 0, "*Móvil* = celular."),
    {
      id: "U86.L01.a06",
      kind: "explain",
      step: 2,
      title: "Nuria en la Ciudad de México",
      concepts: [],
      blocks: [{ kind: "text", text: "Un episodio de *Mil voces*: Nuria, profesora de Valladolid (España), cuenta su primera semana en la Ciudad de México. Con el audio revisado, se podrá oír su voz; por ahora, lee la transcripción y responde en español." }, NURIA],
    },
    understand("U86.L01.a07", CARD.coger, "¿Qué pasó cuando Nuria preguntó por el autobús y qué aprendió?", NURIA, ["(coger|cojo|cog[ií])", "(tomar|cami[oó]n)"], "Preguntó dónde «cogía» el autobús; en México eso tiene otro sentido, así que una chica le explicó que aquí se dice «tomar el camión».", "Lo dice en la parte 2."),
    understand("U86.L01.a08", CARD.ahorita, "¿Qué entendió Nuria con «ahorita» y qué pasó en realidad?", NURIA, ["(ya|ahora mismo|en ese momento|inmediat|en seguida|enseguida|al momento)", "(dos horas|despu[eé]s|m[aá]s tarde|tard[oó]|un rato)"], "Entendió que su compañero lo vería ya; volvió dos horas después.", "En México *ahorita* puede ser «en un rato»."),
    understand("U86.L01.a09", CARD.mande, "¿Por qué la desconcertaba «¿mande?» y qué piensa ahora?", NURIA, ["(mandar|mandara|orden|ped[ií]a|ped[ií]an)", "(amable|cort[eé]s|educad|bonit)"], "Pensaba que le pedían que mandara algo; ahora le parece la palabra más amable del mundo.", "*¿Mande?* contesta cuando alguien te llama."),
    understand("U86.L01.a10", CARD.variedad, "¿Qué Valladolid creyó el taxista y por qué?", NURIA, ["(yucat[aá]n)", "(cochinita|pibil|hay dos|dos valladolid)"], "El de Yucatán: por eso le preguntó por la cochinita pibil. Hay dos Valladolid.", "Valladolid de Yucatán (U85) y Valladolid de España."),
    pick("U86.L01.a11", CARD.leismo, "Nuria dice de su compañero: «Yo le esperé de pie diez minutos». ¿Qué es ese *le*?", ["*Lo* (lo esperé): el leísmo de España, aceptado allí para un hombre.", "Un error de Nuria."], 0, "Leísmo de persona: *le esperé* = lo esperé [V].", { wrong: { 1: varietyError("No es un error: en el centro de España *le* para un hombre es normal y la RAE lo acepta.") } }),
    inMexican("U86.L01.a12", CARD.celular, "*Dilo* en español mexicano: «Se me ha olvidado el móvil en el coche.»", "Se me olvidó el celular en el carro.", ["(celular|cel)"], "(m[oó]vil)", "*Móvil* → *celular*. *Coche* también se entiende en México; *carro* es lo más común."),
    inMexican("U86.L01.a13", CARD.computadora, "*Dilo* en español mexicano: «¿Me pasas las gafas? Están al lado del ordenador.»", "¿Me pasas los lentes? Están junto a la computadora.", ["lentes", "computadora"], "(gafas|ordenador)", "*Gafas* → *lentes*; *ordenador* → *computadora*."),
    inMexican("U86.L01.a14", CARD.chido, "*Dilo* en español mexicano: «¡Vale! Nos vemos en mi piso y tomamos un zumo. ¡Qué guay!»", "¡Sale! Nos vemos en mi departamento y tomamos un jugo. ¡Qué padre!", ["(departamento|depa|casa)", "jugo", "(padre|chido|genial|qu[eé] bien|buen[ií]simo|qu[eé] gusto)"], "(vale|piso|zumo|guay)", "*Vale* → *va, sale*; *piso* → *departamento*; *zumo* → *jugo*; *guay* → *padre, chido*."),
    own(
      "U86.L01.a15",
      CARD.tomar,
      "Nuria te escribe: «¿Por qué se rieron cuando pregunté dónde cogía el autobús?». *Contéstale* (25–90 palabras), con tacto y sin vulgaridades: qué pasa con *coger* en México y qué se dice aquí.",
      NURIA_REPLY,
      `^${words(25)}(?!(\\S+\\s+){100})${keeps("coger", "(tomar|agarrar)", "(vulgar|grosera|groser|otro sentido|doble sentido|malsonante|mal sonante|sexual|feo)", "(espa[nñ]a|all[aá]|tu pa[ií]s)")}${avoids("(chingar|follar|verga|pinche|culero)")}${avoids("(incorrect[oa]|est[aá] mal dicho|hablas mal)")}${avoids("usted")}${notCopy(NURIA_REPLY)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: *coger*, qué se dice en México (*tomar, agarrar*), que allá es normal y aquí tiene otro sentido, con tú y sin vulgaridades. El tacto queda «pendiente de revisión».",
      { long: true, placeholder: "tu mensaje a Nuria" },
    ),
    wrapup(
      "U86.L01.a16",
      ["España: *s / z* distintas; *vosotros*; perfecto para hoy; *le vi* = lo vi.", "*Ordenador, móvil, zumo, gafas, vale, guay, piso*; *coger* es normal allá, *tomar* aquí."],
      ["Con el audio revisado, la voz de Nuria se podrá oír.", "Después: el Caribe."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U86.L02 — Caribe

const PARTY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Toño", es: "¿Y ustedes qué quieren tomar? Hay agua de jamaica y jugo." },
    { who: "Yadira (San Juan, Puerto Rico)", es: "¿Qué tú tienes de jugo? Si hay de china, yo quiero uno. [la *s* final casi no se oye: «lo' do'»]" },
    { who: "Toño", es: "¿De china? ¿Qué es eso?" },
    { who: "Yadira", es: "¡Naranja, mi amor! En Puerto Rico la naranja es china. Ay, esta fiesta está chévere." },
    { who: "Ramón (Santo Domingo, República Dominicana)", es: "Yo llegué tarde porque la guagua se tardó una hora. En Santo Domingo la guagua es el autobús, ¿eh?, no te asustes." },
    { who: "Toño", es: "Aquí le decimos camión. ¿Y tu novia, Ramón? ¿No venía?" },
    { who: "Ramón", es: "Mi jeva me escribió que salió ahorita, o sea, hace un ratito. Ya debe estar al llegar." },
    { who: "Yadira", es: "Ojo, Toño: en el Caribe *ahorita* puede ser «hace un momento» o «más tarde». No es como el de ustedes [V]." },
  ],
};

const AHORITA_MODEL =
  "Yadira le dice a Toño: «Te llamé ahorita», y quiere decir que lo llamó hace un momento. Toño entiende que lo va a llamar más tarde y se queda esperando. Al final se ríen, porque los dos usaron la misma palabra con sentidos distintos.";

const L02: Lesson = {
  id: "U86.L02",
  slug: "u86-l02",
  title: "Caribe",
  profile: "SL",
  minutes: "12–14",
  objective: "Reconocer los rasgos del español del Caribe: Cuba, Puerto Rico, República Dominicana y las costas de Venezuela y Colombia.",
  version: "1",
  after: ["U86.L01"],
  activities: [
    {
      id: "U86.L02.a01",
      kind: "explain",
      step: 1,
      title: "El español del Caribe",
      concepts: [F35, G104, CARD.guagua, CARD.chevere, CARD.china, CARD.jevo],
      blocks: [
        { kind: "text", text: "**Pronunciación (F35):** la *s* final se aspira o se pierde (*[lo' do' hermano']*), como en las costas de México. En Puerto Rico y en partes de Cuba y la República Dominicana, la *r* y la *l* al final de sílaba se confunden (*[puelta]* por *puerta*); en Puerto Rico la *rr* puede sonar al fondo de la boca [V]." },
        { kind: "text", text: "**Gramática (G104):** preguntas sin inversión (*¿Qué tú quieres?*, donde en México decimos *¿Qué quieres?*) y el pronombre sujeto muy frecuente (*yo creo que tú…*). **Léxico:** *la guagua* (el camión), *chévere* (padre, chido), *la china* (la naranja, en Puerto Rico), *el jevo, la jeva* (el novio, la novia, coloquial)." },
        { kind: "note", text: "*Ahorita* en el Caribe puede ser «hace un momento» o «más tarde», distinto del mexicano [V]. Y *¿Qué tú quieres?* no es un error: es la gramática del Caribe (*variedad-error*)." },
      ],
    },
    pick("U86.L02.a02", G104, "Un amigo dominicano pregunta: «¿Qué tú quieres comer?». ¿Qué piensas?", ["Que es una pregunta normal en el Caribe, sin inversión.", "Que es un error: debe ser «¿Qué quieres tú?»."], 0, "Pregunta sin inversión del Caribe [V].", { wrong: { 1: varietyError("No es un error: en el Caribe la pregunta sin inversión es normal.") } }),
    pick("U86.L02.a03", F35, "En San Juan oyes: «Cierra la puelta, que entra el aire». ¿Qué pasa?", ["Es *puerta*: la *r* final de sílaba suena como *l* en Puerto Rico.", "Es otra palabra que no conoces."], 0, "*R* y *l* se confunden al final de sílaba [V]."),
    pick("U86.L02.a04", CARD.guagua, "En La Habana: «Voy a coger la guagua». ¿En qué va?", ["En autobús (en México, el camión).", "Con un bebé."], 0, "En el Caribe, *la guagua* es el autobús. En los Andes es otra cosa (lo verás después)."),
    {
      id: "U86.L02.a05",
      kind: "explain",
      step: 2,
      title: "Una fiesta en casa de Toño",
      concepts: [],
      blocks: [{ kind: "text", text: "Yadira, de San Juan, y Ramón, de Santo Domingo, comparan palabras con Toño en una fiesta. Lee y responde en español." }, PARTY],
    },
    understand("U86.L02.a06", CARD.china, "¿Qué jugo quiere Yadira?", PARTY, ["naranja"], "De naranja: en Puerto Rico la naranja es *china*.", "*China* = naranja (Puerto Rico) [V]."),
    understand("U86.L02.a07", CARD.guagua, "¿Por qué llegó tarde Ramón?", PARTY, ["(autob[uú]s|cami[oó]n|transporte)", "(tard|hora|retras)"], "Porque el autobús (la guagua) se tardó una hora.", "*Guagua* = autobús."),
    understand("U86.L02.a08", CARD.jevo, "¿Qué quiso decir Ramón con que su novia «salió ahorita»?", PARTY, ["(hace un rat|hace un momento|hace poco|acaba de salir|reci[eé]n|ya sali)"], "Que salió hace un momento y ya casi llega.", "En el Caribe *ahorita* puede mirar al pasado reciente [V]."),
    inMexican("U86.L02.a09", CARD.chido, "*Dilo* en español mexicano: «Esa fiesta estuvo chévere.»", "Esa fiesta estuvo bien padre.", ["(padre|chido|buen[ií]sim|genial|incre[ií]ble|a todo dar|padr[ií]sim)"], "(ch[eé]vere)", "*Chévere* → *padre, chido*."),
    inMexican("U86.L02.a10", CARD.novio, "*Dilo* en español mexicano: «Vino con su jeva en la guagua.»", "Vino con su novia en el camión.", ["novia", "(cami[oó]n|autob[uú]s)"], "(jeva|guagua)", "*Jeva* → *novia*; *guagua* → *camión*."),
    inMexican("U86.L02.a11", CARD.naranja, "*Dilo* en español mexicano: «Me das un jugo de china, por favor.»", "Me das un jugo de naranja, por favor.", ["naranja"], "(china)", "*China* (Puerto Rico) → *naranja*."),
    own(
      "U86.L02.a12",
      CARD.ahorita,
      "*Cuenta* en tres oraciones (20–80 palabras) un malentendido posible con *ahorita* entre Toño y Yadira.",
      AHORITA_MODEL,
      `^${words(20)}(?!(\\S+\\s+){90})${keeps("ahorita", "to[nñ]o", "yadira", "(entiende|entendi[oó]|piensa|pens[oó]|cree|crey[oó]|interpreta)", "(m[aá]s tarde|un rato|despu[eé]s|hace un momento|hace poco|ahora mismo|enseguida|en seguida|luego|ya)")}${notCopy(AHORITA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: *ahorita*, los dos personajes, qué entiende cada uno y los dos sentidos. Que la historia se entienda queda «pendiente de revisión».",
      { long: true, placeholder: "el malentendido" },
    ),
    wrapup(
      "U86.L02.a13",
      ["Caribe: *s* aspirada, *r / l* confundidas al final de sílaba, *¿qué tú quieres?*.", "*Guagua* = camión; *chévere* = padre; *china* = naranja (PR); *jevo, jeva* = novio, novia; *ahorita* puede ser «hace un momento»."],
      ["Después: el Río de la Plata y los Andes."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U86.L03 — Río de la Plata y Andes

const BREAKFAST: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Martina (Buenos Aires)", es: "Che, ¿sabés qué pido yo a la mañana? Un café con leche y dos medialunas, siempre en el mismo bar, antes de ir al laburo. Trabajo en una editorial en Palermo y me tomo el colectivo en la esquina. [*ll* y *y* como *sh*: «sho me shamo Martina»]" },
    { who: "Martina", es: "Los domingos, en verano, nos vamos a la pileta de un club. Y si querés anotar algo, pedime una birome, que siempre tengo tres en la cartera." },
    { who: "Wilmer (Cusco, Perú)", es: "En Cusco el desayuno es otra cosa. Mi mamá me prepara choclo con queso, y a veces un pan con palta. Mi hermana acaba de tener una guagua, así que en la casa ahora nadie duerme." },
    { who: "Wilmer", es: "Aquí pronunciamos todas las eses. Y en mi familia, que también habla quechua, mi abuela dice «su casa de mi tía» [V]." },
    { who: "Martina", es: "¡Guagua! En Buenos Aires no se usa, y a un cubano le sonaría a autobús. Mirá vos." },
  ],
};

const MARTINA_MESSAGE = "Che, ¿venís el domingo a la pileta? Tomate el colectivo en la avenida y bajate en la esquina del club. Traé tu birome, que vamos a anotar los nombres para el torneo. Avisame si podés.";
const MARTINA_MODEL = "Oye, ¿vienes el domingo a la alberca? Toma el camión en la avenida y bájate en la esquina del club. Trae tu pluma, que vamos a anotar los nombres para el torneo. Avísame si puedes.";

const L03: Lesson = {
  id: "U86.L03",
  slug: "u86-l03",
  title: "Río de la Plata y Andes",
  profile: "SL",
  minutes: "14–16",
  objective: "Reconocer los rasgos del español rioplatense (Argentina, Uruguay) y andino (Perú, Bolivia, Ecuador, sur de Colombia).",
  version: "1",
  after: ["U86.L02"],
  activities: [
    {
      id: "U86.L03.a01",
      kind: "explain",
      step: 1,
      title: "Del Río de la Plata a los Andes",
      concepts: [F35, G104, CARD.voseo, CARD.che, CARD.laburo, CARD.colectivo, CARD.pileta, CARD.birome, CARD.palta, CARD.choclo, CARD.guaguaBebe],
      blocks: [
        { kind: "text", text: "**Río de la Plata:** *voseo* general (*vos tenés, vos sos, vení, mirá*), que ya conoces de la Unidad 63; la *ll* y la *y* suenan como *sh* o *zh* (*[sho me shamo]*); una entonación con ecos del italiano [V]. Léxico: *che* (oye), *el laburo* (la chamba), *el colectivo* (el camión), *la pileta* (la alberca), *la birome* (la pluma) [V]." },
        { kind: "text", text: "**Andes:** la *s* se conserva bien; en partes, la *rr* suena parecida a *zh* y se distinguen *ll* e *y* [V]; en zonas en contacto con el quechua y el aimara, el doble posesivo (*su casa de Juan*) [V]. Léxico: *la palta* (el aguacate), *el choclo* (el elote), los dos del quechua, como *aguacate* y *elote* vienen del náhuatl; *la guagua* (el bebé), y *el carro*, como en México." },
        { kind: "note", text: "Dos *guaguas*: en el Caribe, el autobús; en los Andes, el bebé (del quechua *wawa*). Ninguna es un error (*variedad-error*)." },
      ],
    },
    pick("U86.L03.a02", G104, "«Vos tenés razón, che.» ¿De dónde es más probable?", ["Del Río de la Plata.", "De los Andes."], 0, "*Vos tenés* y *che*: rioplatense."),
    pick("U86.L03.a03", F35, "Una argentina dice «sho me shamo Martina». ¿Qué piensas?", ["Que es la *ll / y* rioplatense, que suena como *sh*.", "Que pronuncia mal."], 0, "*Yo me llamo* con la *y* y la *ll* rioplatenses [V].", { wrong: { 1: varietyError("No pronuncia mal: así suenan la *ll* y la *y* en el Río de la Plata.") } }),
    pick("U86.L03.a04", G104, "«Fuimos a su casa de mi tía.» ¿De dónde es más probable?", ["De los Andes, por el contacto con el quechua y el aimara.", "Del Caribe."], 0, "El doble posesivo andino [V]."),
    pick("U86.L03.a05", CARD.guaguaBebe, "En Quito: «La guagua no ha dormido nada». ¿Quién no ha dormido?", ["El bebé.", "El autobús."], 0, "En los Andes, *guagua* = bebé."),
    {
      id: "U86.L03.a06",
      kind: "explain",
      step: 2,
      title: "Dos desayunos",
      concepts: [],
      blocks: [{ kind: "text", text: "En el mismo episodio de *Mil voces*, Martina, porteña, y Wilmer, de Cusco, cuentan cómo desayunan. Lee y responde en español." }, BREAKFAST],
    },
    understand("U86.L03.a07", CARD.laburo, "¿Qué desayuna Martina y dónde trabaja?", BREAKFAST, ["(caf[eé]|medialuna)", "(editorial|palermo)"], "Café con leche y dos medialunas; trabaja en una editorial en Palermo.", "*El laburo* = el trabajo."),
    understand("U86.L03.a08", CARD.choclo, "¿Qué desayuna Wilmer?", BREAKFAST, ["(elote|choclo|ma[ií]z)", "(queso|aguacate|palta)"], "Elote (choclo) con queso y, a veces, pan con aguacate (palta).", "*Choclo* = elote; *palta* = aguacate."),
    understand("U86.L03.a09", CARD.guaguaBebe, "¿Qué noticia da Wilmer de su hermana?", BREAKFAST, ["(beb[eé]|hij[oa]|naci[oó]|tuvo|guagua)"], "Que acaba de tener un bebé, y nadie duerme en la casa.", "*Guagua* = bebé, en los Andes."),
    inMexican("U86.L03.a10", G104, "*Pásalo* a *tú*: «Vení, mirá: vos sabés que tenés que venir.»", "Ven, mira: tú sabes que tienes que venir.", ["mira", "sabes", "tienes"], VOS_FORMS, "*Vení → ven, mirá → mira, sabés → sabes, tenés → tienes*."),
    inMexican("U86.L03.a11", CARD.chamba, "*Dilo* en español mexicano: «Che, conseguí laburo y me compré una birome nueva.»", "Oye, conseguí chamba y me compré una pluma nueva.", ["(oye|oigan|qu[eé] crees|f[ií]jate)", "(chamba|trabajo|empleo|chamba)", "pluma"], "(che|laburo|birome)", "*Che → oye; laburo → chamba; birome → pluma*."),
    inMexican("U86.L03.a12", CARD.aguacate, "*Dilo* en español mexicano: «Un pan con palta y un choclo, por favor.»", "Un pan con aguacate y un elote, por favor.", ["aguacate", "elote"], "(palta|choclo)", "*Palta → aguacate; choclo → elote*: quechua y náhuatl, cada uno en su tierra."),
    own(
      "U86.L03.a13",
      CARD.alberca,
      `*Reescribe* en español mexicano, con *tú*, el mensaje de Martina: «${MARTINA_MESSAGE}»`,
      MARTINA_MODEL,
      `^${words(25)}(?!(\\S+\\s+){80})${keeps("alberca", "(cami[oó]n|micro|pesero|autob[uú]s)", "pluma", "(vienes|puedes)")}${avoids("(che|venís|pileta|colectivo|traé|birome|podés)")}${notCopy(MARTINA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: *alberca, camión, pluma*, los verbos con *tú* (*vienes, puedes*) y ninguna palabra rioplatense (*che, pileta, colectivo, birome, venís, podés*).",
      { long: true, placeholder: "el mensaje en español mexicano" },
    ),
    wrapup(
      "U86.L03.a14",
      ["Río de la Plata: *vos tenés, mirá*; *ll / y* como *sh*; *che, laburo, colectivo, pileta, birome*.", "Andes: *s* conservada; *su casa de mi tía*; *palta, choclo*; *guagua* = bebé."],
      ["Después: Centroamérica."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U86.L04 — Centroamérica

const HOSTS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mensaje de voz 1 · doña Brenda (Antigua Guatemala), transcrito", es: "«Rafa, vos ya sabés que aquí tenés tu casa. Te dejé las llaves colgadas en el chunche ese de madera, junto a la puerta. Vaya, pues, que te vaya bien.»" },
    { who: "Mensaje de voz 2 · Héctor (San Salvador), transcrito", es: "«Rafa, ¿cómo estás? Mirá, a las do' te paso a traer para ir a comer pupusa'. Vos no te preocupés por nada.» [la *s* final aspirada]" },
    { who: "Mensaje de voz 3 · Yasmín (Tegucigalpa), transcrito", es: "«Ey, Rafa, aquí los catrachos te esperamos el sábado para ver el partido. ¿Venís? Vaya, avisame.»" },
    { who: "Mensaje de voz 4 · Andrés (San José de Costa Rica), transcrito", es: "«Mae, ¡pura vida! ¿Usted ya llegó? Le tengo listo el cuarto. Aquí entre amigos nos tratamos de usted, no se asuste.»" },
  ],
};

const HECTOR_REPLY = "¡Gracias, Héctor! A las dos te espero en la puerta del hotel. ¿Tú también quieres pupusas de queso? Yo invito las bebidas. Nos vemos.";

const L04: Lesson = {
  id: "U86.L04",
  slug: "u86-l04",
  title: "Centroamérica",
  profile: "SL",
  minutes: "12–14",
  objective: "Reconocer los rasgos del español centroamericano y sus gentilicios coloquiales.",
  version: "1",
  after: ["U86.L03"],
  activities: [
    {
      id: "U86.L04.a01",
      kind: "explain",
      step: 1,
      title: "El español de Centroamérica",
      concepts: [F35, G104, CARD.voseo, CARD.chunche, CARD.puraVida, CARD.mae, CARD.chapin, CARD.catracho, CARD.guanaco, CARD.nica, CARD.tico],
      blocks: [
        { kind: "text", text: "**Voseo** en Guatemala, Honduras, El Salvador, Nicaragua y Costa Rica (*vos sabés, mirá*), y en partes de Chiapas, como viste en la Unidad 63; en Costa Rica, *usted* se usa mucho incluso entre amigos [V]. **Pronunciación:** *s* aspirada en Honduras, El Salvador y Nicaragua [V]. *Vaya* como muletilla (*vaya, pues*)." },
        { kind: "text", text: "**Léxico:** *el chunche* (la cosa), *¡pura vida!* (Costa Rica: hola, gracias, todo bien), *mae* (Costa Rica: güey, cuate). **Gentilicios coloquiales:** *chapín* (guatemalteco), *catracho* (hondureño), *guanaco* (salvadoreño), *nica* (nicaragüense), *tico* (costarricense)." },
        { kind: "note", text: "Los gentilicios coloquiales los usa con orgullo la gente de cada país, pero en boca de alguien de fuera pueden sonar cariñosos o no, según quién, cómo y con qué tono [V]. Antes de usarlos, escucha cómo se nombra la gente misma." },
      ],
    },
    pick("U86.L04.a02", CARD.chapin, "Un *chapín* es de…", ["Guatemala.", "Honduras.", "Costa Rica."], 0, "*Chapín* = guatemalteco."),
    pick("U86.L04.a03", CARD.catracho, "Una *catracha* es de…", ["Honduras.", "Nicaragua.", "El Salvador."], 0, "*Catracho, catracha* = hondureño, hondureña."),
    pick("U86.L04.a04", CARD.guanaco, "Un *guanaco* es de…", ["El Salvador.", "Guatemala.", "Costa Rica."], 0, "*Guanaco* = salvadoreño."),
    pick("U86.L04.a05", CARD.tico, "Los *ticos* son de…", ["Costa Rica.", "Nicaragua.", "Honduras."], 0, "*Tico* = costarricense. *Nica* = nicaragüense."),
    pick("U86.L04.a06", CARD.guanaco, "Acabas de conocer a un salvadoreño en un congreso. ¿Le dices «guanaco»?", ["Mejor no al principio: según quién y cómo, puede sonar mal. Primero escucha cómo se nombra él.", "Sí: siempre es cariñoso."], 0, "Los gentilicios coloquiales dependen de quién los dice y cómo [V].", { wrong: { 1: { feedback: "No siempre: dicho por alguien de fuera puede sonar despectivo. Espera a oír cómo se nombra él.", tag: "registro" } } }),
    {
      id: "U86.L04.a07",
      kind: "explain",
      step: 2,
      title: "El viaje de Rafa",
      concepts: [],
      blocks: [{ kind: "text", text: "Rafa viaja por Centroamérica. Sus anfitriones le mandan cuatro mensajes de voz; aquí están transcritos. Con el audio revisado, se podrán oír. Responde en español." }, HOSTS],
    },
    understand("U86.L04.a08", CARD.chunche, "Mensaje 1: ¿dónde dejó doña Brenda las llaves?", HOSTS, ["(cosa|objeto|chunche|madera|gancho|perchero)", "(puerta)"], "Colgadas en una cosa de madera (el chunche) junto a la puerta.", "*Chunche* = cosa."),
    understand("U86.L04.a09", G104, "Mensaje 2: ¿qué plan tiene Héctor y a qué hora?", HOSTS, ["(dos|2)", "(comer|pupusa)"], "Pasar por Rafa a las dos para ir a comer pupusas.", "*A las do'*: la *s* aspirada."),
    understand("U86.L04.a10", CARD.catracho, "Mensaje 3: ¿quiénes esperan a Rafa y para qué?", HOSTS, ["(hondure|catrach|amigos|yasm[ií]n)", "(partido|f[uú]tbol)"], "Yasmín y sus amigos hondureños (los catrachos), para ver el partido el sábado.", "*Catrachos* = hondureños."),
    understand("U86.L04.a11", CARD.mae, "Mensaje 4: ¿cómo trata Andrés a Rafa y qué le explica?", HOSTS, ["(usted)", "(amig|costumbre|costa rica|normal|confianza|as[ií] se tratan|no se asuste)"], "Le habla de usted y le explica que en Costa Rica los amigos se tratan de usted.", "En Costa Rica, *usted* entre amigos no es frialdad [V]."),
    inMexican("U86.L04.a12", CARD.cosa, "*Dilo* en español mexicano: «Mae, pasame ese chunche, porfa.»", "Güey, pásame esa cosa, porfa.", ["(g[uü]ey|cuate|amig|carnal|compa|oye|mano)", "(cosa|eso|esa madre)"], "(mae|chunche)", "*Mae → güey, cuate*; *chunche → cosa*."),
    own(
      "U86.L04.a13",
      G104,
      "*Contesta* a Héctor (15–70 palabras) en español mexicano, con *tú*: acepta su plan y dile algo de la comida.",
      HECTOR_REPLY,
      `^${words(15)}(?!(\\S+\\s+){80})${keeps("(dos|2)", "(pupusa|comer|comida)", "(gracias|qu[eé] padre|perfecto|va|sale|listo|claro|me encanta)")}${avoids(VOS_FORMS)}${avoids("usted")}${notCopy(HECTOR_REPLY)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la hora, el plan y tu respuesta, con *tú* y sin formas de *vos* (*sabés, querés, podés…*).",
      { long: true, placeholder: "tu respuesta a Héctor" },
    ),
    wrapup(
      "U86.L04.a14",
      ["Centroamérica: voseo; *usted* entre amigos en Costa Rica; *s* aspirada; *vaya, pues*.", "*Chunche, pura vida, mae*; *chapín, catracho, guanaco, nica, tico*, con cuidado."],
      ["Después: el español de Estados Unidos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U86.L05 — Español en Estados Unidos

const QUIQUE: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Entrevista con Quique Garza (San Antonio, Texas), primo de Mariana · Pregunta 1", es: "—Quique, ¿dónde creciste? —En San Antonio, Texas. Mi abuela llegó de Monterrey en los sesenta y nunca aprendió mucho inglés; mis papás ya nacieron aquí. En mi casa se hablaba español en la cocina e inglés en la sala, más o menos." },
    { who: "Pregunta 2", es: "—¿Cómo era el español de tu abuela? —Muy norteño: troca, lonche, ¡ándale pues! Ella me enseñó a rezar, a contar y a hacer tortillas de harina en español. Cuando me regañaba también era en español, y eso sí lo entendía perfecto." },
    { who: "Pregunta 3", es: "—¿Y en la escuela? —En la primaria era puro inglés. A mi papá, en los setenta, lo castigaban si hablaba español en el recreo; a mí ya no, pero la maestra decía que el español me iba a «confundir». Llegué a tener vergüenza de mi abuela en las juntas de padres." },
    { who: "Pregunta 4", es: "—¿Qué palabras usan que en México no se usan? —Parquear la troca, ir a la marketa, pagar el bil de la luz, llamar para atrás. Mi primo de Monterrey se ríe, pero él también dice troca. Son palabras del inglés que se adaptaron, o frases que traducimos tal cual: «llamar para atrás» viene de *call back*." },
    { who: "Pregunta 5", es: "—Mucha gente dice que eso es «español mal hablado». —No es mal hablado: es el español de gente bilingüe. Cuando cambio de idioma a la mitad de una frase, «vamos al mall, but first tengo que pasar por mi abuela», no es que no sepa; uso las dos lenguas que tengo. Los lingüistas le llaman alternancia de lenguas, y la hacen los bilingües de todo el mundo." },
    { who: "Pregunta 6", es: "—¿Y cuando vas a México? —Ahí me dicen pocho, a veces con cariño y a veces no. En Texas soy el mexicano; en México, el gringo. Tardé años en entender que no tengo que escoger." },
    { who: "Pregunta 7", es: "—¿Qué hiciste con eso? —Estudié para maestro bilingüe. Ahora enseño en una escuela donde los niños aprenden a leer en inglés y en español, como yo no pude. Cuando un niño me dice «mi abuela habla raro», le digo que su abuela habla como la mía, y que eso vale oro." },
    { who: "Pregunta 8", es: "—¿Qué te gustaría que se supiera? —Que el suroeste de Estados Unidos fue México hasta 1848, y que el español aquí no está de visita: llegó antes que el inglés a muchas de estas tierras. Y que mi abuela, que casi no fue a la escuela, me dejó la mejor herencia: una lengua." },
  ],
};

const QUIQUE_SUMMARY =
  "Quique creció en San Antonio, Texas. Su abuela llegó de Monterrey y casi no hablaba inglés, así que con ella aprendió a rezar, a contar y a hacer tortillas en español. En la escuela, en cambio, todo era en inglés: a su papá lo castigaban por hablar español, y a él la maestra le decía que el español lo iba a confundir. Por eso llegó a sentir vergüenza de su abuela. Con los años entendió que su forma de hablar es la de una persona bilingüe y que no tiene que escoger entre sus dos lenguas. Hoy es maestro bilingüe y les dice a sus alumnos que el español de sus abuelas vale oro.";

const KINDS = ["Un préstamo adaptado del inglés.", "Un calco: una frase traducida palabra por palabra.", "Español general."];

const L05: Lesson = {
  id: "U86.L05",
  slug: "u86-l05",
  title: "Español en Estados Unidos",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender el español de Estados Unidos, sus préstamos y calcos, y su relación con el español mexicano.",
  version: "1",
  after: ["U86.L04"],
  activities: [
    {
      id: "U86.L05.a01",
      kind: "explain",
      step: 1,
      title: "Un español con historia propia",
      concepts: [CARD.alternancia, CARD.calco, CARD.bilingue, CARD.prestamo, CARD.parquear, CARD.marketa, CARD.bil, CARD.llamarAtras, CARD.troca],
      blocks: [
        { kind: "text", text: "Estados Unidos es uno de los países con más hablantes de español del mundo (lo documenta cada año el Instituto Cervantes; la cifra se citará cuando se verifique la edición vigente). Y es una variedad con historia propia: el suroeste fue México hasta 1848." },
        { kind: "text", text: "**Préstamos adaptados:** *parquear* (estacionar), *la troca* (la camioneta), *la marketa* (el súper), *el bil* (el recibo). **Calcos**, frases traducidas palabra por palabra: *llamar para atrás* (*call back*: regresar la llamada), *aplicar para un trabajo* (*apply for*: solicitar). **Alternancia de lenguas:** pasar del inglés al español en la misma conversación, o en la misma frase." },
        { kind: "note", text: "No es «español mal hablado»: es el español de personas bilingües que usan sus dos lenguas (*variedad-jerarquia*). Tú lo entiendes y sigues hablando tu español mexicano." },
      ],
    },
    pick("U86.L05.a02", CARD.parquear, "*Parquear* es…", KINDS, 0, "Del inglés *park*, adaptado al español (también en el Caribe)."),
    pick("U86.L05.a03", CARD.llamarAtras, "*Llamar para atrás* es…", KINDS, 1, "Calco de *call back*: en México, *regresar la llamada*."),
    pick("U86.L05.a04", CARD.calco, "*Aplicar para un trabajo* es…", KINDS, 1, "Calco de *apply for*: en México, *solicitar un trabajo*."),
    pick("U86.L05.a05", CARD.marketa, "*La marketa* es…", KINDS, 0, "Del inglés *market*: en México, *el súper*."),
    pick("U86.L05.a06", CARD.calco, "*Estacionar* es…", KINDS, 2, "Español general: lo que se dice en México."),
    {
      id: "U86.L05.a07",
      kind: "explain",
      step: 2,
      title: "Quique, entre dos lenguas",
      concepts: [],
      blocks: [{ kind: "text", text: "Una entrevista de *Mil voces* con Quique Garza, primo de Mariana, que creció en San Antonio, Texas. Lee y responde en español." }, QUIQUE],
    },
    understand("U86.L05.a08", CARD.bilingue, "¿Cómo se repartían las lenguas en la casa de Quique?", QUIQUE, ["(espa[nñ]ol)", "(ingl[eé]s)", "(cocina|sala|abuela)"], "Español en la cocina, con la abuela, e inglés en la sala, más o menos.", "Pregunta 1."),
    understand("U86.L05.a09", CARD.bilingue, "¿Qué pasaba con el español en la escuela?", QUIQUE, ["(ingl[eé]s|castig|confundir|verg[uü]enza|recreo)"], "Todo era en inglés; a su papá lo castigaban por hablar español y a él le decían que lo iba a confundir.", "Pregunta 3."),
    understand("U86.L05.a10", CARD.alternancia, "¿Qué responde Quique a quien dice que es «español mal hablado»?", QUIQUE, ["(biling[uü]e|dos lenguas|las dos|alternancia)"], "Que es el español de gente bilingüe: cambiar de lengua es usar las dos que tiene.", "Pregunta 5."),
    understand("U86.L05.a11", CARD.bilingue, "¿Qué le pasa en México y qué entendió con los años?", QUIQUE, ["(pocho|gringo)", "(escoger|elegir|no tiene que|las dos|ambas)"], "Le dicen pocho o gringo; entendió que no tiene que escoger.", "Pregunta 6."),
    understand("U86.L05.a12", CARD.variedad, "¿Qué dato histórico da Quique y qué quiere decir con él?", QUIQUE, ["(1848)", "(antes|de visita|lleg[oó] antes|era m[eé]xico|fue m[eé]xico)"], "Que el suroeste fue México hasta 1848: el español llegó antes que el inglés y no está de visita.", "Pregunta 8."),
    meaning("U86.L05.a13", CARD.llamarAtras, "«Llámame para atrás cuando llegue el bil.» *Dilo* en español general.", "Regrésame la llamada cuando llegue el recibo.", "(?=.*(regres|devuelv|devol|marca|ll[aá]ma|h[aá]blame))(?=.*(recibo|cuenta|factura))(?!.*(para atr[aá]s))(?!.*(^| )bil( |[.,!?]|$))", "*Llamar para atrás → regresar la llamada*; *el bil → el recibo*."),
    meaning("U86.L05.a14", CARD.parquear, "«Parqueé la troca enfrente de la marketa.» *Dilo* en español general.", "Estacioné la camioneta enfrente del súper.", "(?=.*(estacion|dej[eé] la))(?=.*(camioneta|carro|coche|auto))(?=.*(s[uú]per|mercado|tienda))(?!.*(parque[eé]|marketa|troca))", "*Parquear → estacionar; troca → camioneta; marketa → súper*."),
    own(
      "U86.L05.a15",
      CARD.bilingue,
      "*Resume* (100–150 palabras) qué cuenta Quique de su abuela, de la escuela y de lo que entendió después.",
      QUIQUE_SUMMARY,
      `^${words(100)}(?!(\\S+\\s+){170})${keeps("abuela", "escuela", "(ingl[eé]s)", "(espa[nñ]ol)", "(biling[uü]e|dos lenguas|las dos lenguas|ambas lenguas)")}${avoids("(incorrect[oa]s?|feo|fea)")}${notCopy(QUIQUE_SUMMARY)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la abuela, la escuela, las dos lenguas y lo que entendió (ser bilingüe), sin juicios. Que el resumen sea fiel queda «pendiente de revisión».",
      { long: true, placeholder: "tu resumen" },
    ),
    wrapup(
      "U86.L05.a16",
      ["Español de Estados Unidos: préstamos (*parquear, troca, marketa, bil*), calcos (*llamar para atrás*) y alternancia de lenguas.", "Es el español de gente bilingüe, con historia propia: no es «mal hablado»."],
      ["Vuelve en la Unidad 87 (prestigio, *spanglish*).", "Siguiente: la comprobación de la Unidad 86."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U86.L06 — Comprobación de la Unidad 86

const CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Chat del congreso · Lucía", es: "¡Hola a todos! ¿Venís mañana a la sesión de las diez? Os guardo sitio. Esta mañana he cogido el metro y he llegado en diez minutos, ¡qué guay!" },
    { who: "Yoandry", es: "Asere, ¿qué tú vas a hacer después? Yo cogí la guagua temprano y ya estoy aquí. El café de la sala está chévere." },
    { who: "Florencia", es: "Che, ¿alguien tiene una birome? Me la olvidé en el hotel. Y vos, Hana, ¿querés venir a cenar con nosotros?" },
    { who: "Diego", es: "Buenos días. Mi esposa se quedó con la guagua en el hotel, que está con fiebrecita. Les dejo mi número por si acaso." },
    { who: "Andrés", es: "¡Pura vida, compañeros! Mae, ¿ustedes ya fueron al taller de movilidad? Si quiere, le guardo campo." },
    { who: "Marisol", es: "Hey, ¿alguien me puede llamar para atrás? Parqueé la troca en el lote de enfrente y no sé si cobran. Sorry, my Spanish is a little rusty, pero ahí la llevo." },
  ],
};

const FLORENCIA_REPLY = "¡Hola, Florencia! Yo te presto una pluma, tengo dos. Y sí, me encantaría cenar con ustedes. ¿A qué hora quieren salir?";
const LUCIA_REPLY = "¡Hola, Lucía! Sí, mañana voy a la sesión de las diez. Gracias por guardarnos lugar. ¿Quieres ir a comer después del taller?";

const L06: Lesson = {
  id: "U86.L06",
  slug: "u86-l06",
  title: "Comprobación de la Unidad 86",
  profile: "CP",
  minutes: "16–18",
  objective: "Demostrar sin ayuda que reconoces las grandes variedades del español y respondes en español mexicano.",
  version: "1",
  after: ["U86.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U86.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 86",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Hana va a un congreso internacional de urbanismo, y el chat del congreso tiene mensajes de seis personas de seis lugares distintos. Di de dónde es cada una y por qué, di en español mexicano lo que haga falta y contesta a dos mensajes. Nada se bloquea." },
        CHAT,
      ],
    },
    understand("U86.L06.a02", F35, "Lucía: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(espa[nñ]a|madrid|espa[nñ]ol)", "(ven[ií]s|os|vosotros|he cogido|cogido|guay|perfecto|sitio)"], "De España: usa *vosotros* (*venís, os*), el perfecto para hoy (*he cogido*) y *guay*.", "Rasgos de España."),
    understand("U86.L06.a03", G104, "Yoandry: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(cuba|caribe|puerto rico|dominican|habana|antillas)", "(qu[eé] t[uú]|guagua|ch[eé]vere|asere|inversi)"], "Del Caribe (probablemente Cuba, por *asere*): *¿qué tú vas a hacer?*, *guagua*, *chévere*.", "Rasgos del Caribe."),
    understand("U86.L06.a04", G104, "Florencia: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(r[ií]o de la plata|rioplat|argentin|uruguay|buenos aires|montevideo)", "(che|birome|vos|quer[eé]s|voseo)"], "Del Río de la Plata (Argentina o Uruguay): *che, birome* y el voseo (*vos, querés*).", "Rasgos rioplatenses."),
    understand("U86.L06.a05", CARD.guaguaBebe, "Diego: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(andes|andin|ecuador|per[uú]|bolivia|quito)", "(guagua|beb[eé]|hij)"], "De los Andes (Ecuador, Perú o Bolivia): la *guagua* es su bebé, que tiene fiebre.", "*Guagua* = bebé en los Andes."),
    understand("U86.L06.a06", CARD.puraVida, "Andrés: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(costa rica|tico|costarricense|san jos[eé])", "(pura vida|mae|usted)"], "De Costa Rica: *pura vida*, *mae* y el *usted* entre compañeros.", "Rasgos de Costa Rica."),
    understand("U86.L06.a07", CARD.llamarAtras, "Marisol: ¿de dónde es probablemente y qué te lo dice?", CHAT, ["(estados unidos|eeuu|ee\\. ?uu|usa|california|texas|los [aá]ngeles|norteam[eé]rica)", "(llamar para atr[aá]s|parque|troca|ingl[eé]s|alternancia|sorry|calco|pr[eé]stamo)"], "De Estados Unidos: *llamar para atrás*, *parqueé la troca* y la alternancia con el inglés.", "Rasgos del español de Estados Unidos."),
    inMexican("U86.L06.a08", G104, "*Dilo* en español mexicano: «Os guardo sitio.»", "Les guardo lugar.", ["(les|ustedes)", "lugar"], "(os|sitio)", "*Os → les*; *sitio → lugar*."),
    inMexican("U86.L06.a09", CARD.pluma, "*Dilo* en español mexicano: «¿Alguien tiene una birome?»", "¿Alguien tiene una pluma?", ["pluma"], "(birome)", "*Birome → pluma*."),
    inMexican("U86.L06.a10", CARD.calco, "*Dilo* en español mexicano: «¿Alguien me puede llamar para atrás?»", "¿Alguien me puede regresar la llamada?", ["(regres|devuelv|devol|marcar|llamar|hablar)"], "(para atr[aá]s)", "*Llamar para atrás* (calco) → *regresar la llamada*."),
    own(
      "U86.L06.a11",
      G104,
      "*Contesta* a Florencia (12–70 palabras) en español mexicano, con *tú*: lo de la pluma y lo de la cena.",
      FLORENCIA_REPLY,
      `^${words(12)}(?!(\\S+\\s+){80})${keeps("pluma", "(cenar|cena)")}${avoids(VOS_FORMS)}${avoids("(birome|che)")}${notCopy(FLORENCIA_REPLY)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la pluma, la cena, y *tú* sin formas de *vos*.",
      { long: true, placeholder: "tu respuesta a Florencia" },
    ),
    own(
      "U86.L06.a12",
      G104,
      "*Contesta* a Lucía (12–70 palabras) en español mexicano: la sesión de las diez y el lugar que guarda.",
      LUCIA_REPLY,
      `^${words(12)}(?!(\\S+\\s+){80})${keeps("(diez|10)", "(lugar|gracias)")}${avoids(VOSOTROS_FORMS)}${avoids("(sitio|guay|vale)")}${notCopy(LUCIA_REPLY)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la sesión, el lugar, y ninguna forma de *vosotros* ni palabra de España (*sitio, vale, guay*).",
      { long: true, placeholder: "tu respuesta a Lucía" },
    ),
    wrapup(
      "U86.L06.a13",
      ["Comprobación de la Unidad 86 terminada: España, Caribe, Río de la Plata, Andes, Centroamérica y Estados Unidos.", "Las entiendes todas y sigues hablando tu español mexicano."],
      ["Siguiente: lengua y sociedad (Unidad 87)."],
    ),
  ],
};

export const UNIT_86: Unit = {
  id: "U86",
  slug: "u86",
  number: 86,
  level: "c2",
  course: "C2.2",
  title: "Las variedades del español",
  english: "The varieties of Spanish",
  purpose:
    "Entender a cualquier hispanohablante: los rasgos de pronunciación, gramática y léxico de España, el Caribe, el Río de la Plata, los Andes, Centroamérica y Estados Unidos, siempre para reconocer. Tú sigues hablando tu español mexicano.",
  note: "Cada rasgo y palabra está pendiente de validación dialectológica. La escucha espera audio revisado de hablantes de cada variedad; ninguna voz mexicana imita otra. Ninguna forma de otra variedad se marca como error.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
