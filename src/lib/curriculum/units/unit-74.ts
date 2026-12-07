// Unit 74 — Temas delicados (Course C1.2, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §3, Unidad 74 (U74.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Euphemisms, condolences, bad news and a hard conversation, taught as
// communication, never as a position: no text takes a political or
// religious side, and answers are checked for tact, not for opinions.
// Velorio and novenario are presented as customs, frequent in Catholic
// families in Mexico, without assuming the learner's beliefs [V]. L04 is the
// C1.2 course check (U70–U74). The people are invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, turn, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { CALM, NO_TU, POLITE } from "./b2";
import { NO_COLLOQ, NO_UD, RUBRIC_NOTE_C1, interpret, softN } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_74_CONTENT_KEY = "sobremesa-lesson-content-u74";

const P19 = "P19";
const P17 = "P17";
const P16 = "P16";
const P18 = "P18";
const G94 = "G94";

/** Catalogue senses practised in this unit. */
const CARD = {
  eufemismo: "v-eufemismo",
  fallecer: "v-fallecer",
  delicado: "v-estar-delicado-de-salud",
  corto: "v-andar-corto-de-dinero",
  mayor: "v-una-persona-mayor",
  terceraEdad: "v-la-tercera-edad",
  recorte: "v-recorte-de-personal",
  sinTrabajo: "v-quedarse-sin-trabajo",
  malMomento: "v-pasar-por-un-mal-momento",
  prescindir: "avanzado-verbos-avanzados-2-prescindir",
  enfermedad: "avanzado-ciencia-y-salud-enfermedad",
  pesame: "v-mi-mas-sentido-pesame",
  acompano: "v-te-acompano-en-tu-dolor",
  descanse: "v-que-descanse-en-paz",
  velorio: "v-el-velorio",
  novenario: "v-el-novenario",
  cuentaConmigo: "medio-hacer-planes-cuenta-conmigo",
  loSiento: "frases-sentimientos-y-reacciones-lo-siento-mucho",
  noEsFacil: "v-no-es-facil-decirte-esto",
  lamento: "trabajo-correos-electronicos-lamento-informarle-que",
  temaComplicado: "v-es-un-tema-complicado",
  prefieroNo: "v-prefiero-no-hablar-de-eso",
  luegoLo: "v-luego-lo-platicamos",
  votar: "medio-mas-verbos-3-votar",
  prestamo: "avanzado-negocios-y-finanzas-prestamo",
  camaron: "avanzado-refranes-mexicanos-camaron-que-se-duerme-se-lo-lleva-la-corri",
  ahiVemos: "v-ahi-vemos",
};

/** Some tú form (the learner is speaking to a friend). */
const TU_FORM = `(?=.*${at("(t[uú]|ti|te|tu|tus|contigo|est[aá]s|tienes|quieres|puedes|necesitas|sabes|oye|f[ií]jate|mira|av[ií]same|cu[eé]ntame|dime)")})`;
/** Advice or comfort that lectures the person who is grieving or ill. */
const ADVICE = "(no llores|ya est[aá] en un lugar mejor|est[aá] en un lugar mejor|est[aá] con dios|dios as[ií] lo quiso|era su hora|ya no sufre|tienes que ser fuerte|tiene que ser fuerte|s[eé] fuerte|sea fuerte|todo pasa por algo|ya pas[oó]|hay que seguir adelante|tienes que superarlo|deber[ií]as|deber[ií]a|tienes que|tiene que|yo que t[uú]|seguro no es nada|no es nada grave)";
const NO_ADVICE = `(?!.*${at(ADVICE)})`;
/** Usted forms that NO_UD leaves out because they only show up in condolences (*cuente conmigo, la acompaño*). */
const NO_UD_CARE = `(?!.*${at("(cuente conmigo|necesite|la acompa[ñn]o|lo acompa[ñn]o|le acompa[ñn]o|le mando|su familia|su abuel[oa]|su pap[aá]|su mam[aá])")})`;
/** Comfort and company: what a condolence or bad news should offer. */
const SUPPORT = "(cuenta conmigo|cuente conmigo|aqu[ií] estoy|estoy aqu[ií]|lo que necesites|lo que necesite|si necesitas|si necesita|un abrazo|te mando un abrazo|le mando un abrazo|te acompa[ñn]o|la acompa[ñn]o|lo acompa[ñn]o|los acompa[ñn]o|si quieres (hablar|platicar)|me avisas|me avisa|estoy para (ti|usted|lo que))";
const consejo = (answer: string) => ({ answer, feedback: "Advice to someone who is grieving or ill sounds like a lecture: accompany, don't advise (*lo siento mucho, aquí estoy*).", tag: "pesame-consejo" });
const creencia = (answer: string) => ({ answer, feedback: "You don't know the family's beliefs: *lo siento mucho, te acompaño en tu dolor* works for everyone.", tag: "pesame-creencia" });
const direct = (answer: string, feedback: string) => ({ answer, feedback, tag: "eufemismo-ausente" });

// ---------------------------------------------------------------------------
// U74.L01 — Eufemismos

const L01: Lesson = {
  id: "U74.L01",
  slug: "u74-l01",
  title: "Eufemismos",
  profile: "PE",
  minutes: "11–13",
  objective: "Recognise and use frequent euphemisms for death, illness, money, age, work and the body.",
  version: "1",
  after: ["U73.L04"],
  activities: [
    {
      id: "U74.L01.a01",
      kind: "explain",
      step: 2,
      title: "Palabras que protegen",
      concepts: [CARD.eufemismo, CARD.fallecer, CARD.delicado, CARD.corto, CARD.mayor, CARD.terceraEdad, CARD.recorte, CARD.sinTrabajo, CARD.malMomento, CARD.prescindir, CARD.enfermedad],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Su papá falleció el martes.", en: "death · not *se murió* in a condolence; also *ya no está con nosotros*" },
            { es: "Mi abuela está delicada de salud.", en: "illness · also *una enfermedad larga*" },
            { es: "Ando un poco corto este mes.", en: "money · also *no me alcanza, pasar por un mal momento económico*" },
            { es: "Una persona mayor; la tercera edad.", en: "age · not *viejo* for someone you don't know" },
            { es: "La empresa hizo un recorte de personal.", en: "work · also *me quedé sin trabajo, prescindir de sus servicios*" },
            { es: "Está un poco pasado de peso.", en: "the body · *gordito*, with affection, among family [V]" },
          ],
        },
        { kind: "text", text: "Un **eufemismo** protege al otro: suaviza la muerte, la enfermedad, el dinero, la edad o el trabajo. En exceso, suena a que escondes algo o a broma: *emprendió su último viaje* en un correo de trabajo es demasiado. Basta con *falleció*." },
        { kind: "note", text: "**In English:** euphemisms soften death, illness, money and age, and Mexican Spanish uses them a lot, especially with older people. *Me corrieron* (I got fired) is fine among friends; *me quedé sin trabajo* is the gentler, more common way to say it." },
      ],
    },
    pick("U74.L01.a02", CARD.fallecer, "En el pésame a una compañera de trabajo, ¿qué dices de su papá?", ["Siento mucho que su papá haya fallecido.", "Siento mucho que su papá se haya muerto."], 0, "*Fallecer* is the respectful word; *morirse* sounds blunt in a condolence.", { wrong: { 1: { feedback: "Blunt in a condolence: *falleció*.", tag: "eufemismo-ausente" } } }),
    pick("U74.L01.a03", CARD.mayor, "En el camión, a un señor que no conoces le hace falta el asiento. ¿Qué le dices a tu hijo?", ["Dale el asiento al señor, es una persona mayor.", "Dale el asiento al viejito ese."], 0, "*Una persona mayor*; *viejito* is affectionate inside a family, but not for a stranger.", { wrong: { 1: { feedback: "For someone you don't know: *una persona mayor*.", tag: "eufemismo-ausente" } } }),
    pick("U74.L01.a04", CARD.eufemismo, "Un correo de la empresa: «Nuestro querido colaborador emprendió su último viaje hacia la luz eterna.» ¿Qué pasa?", ["Demasiado eufemismo: suena rebuscado; basta con *falleció*", "Es lo más adecuado para un correo de trabajo"], 0, "Too many layers sound strange: *lamentamos informarles que nuestro compañero falleció*.", { wrong: { 1: { feedback: "Too much: at work, *falleció* is respectful and clear.", tag: "eufemismo-exceso" } } }),
    own("U74.L01.a05", CARD.fallecer, "*Suavízalo* (en el pésame a una vecina): «Su esposo se murió el martes.»", "Siento mucho que su esposo haya fallecido el martes.", `^(?=.*(falleci|ya no est[aá] con nosotros|parti[oó]|nos dej[oó]|se nos fue|perdi[oó] a su))(?!.*${at("(se )?muri[oó]")})(?=.*esposo)${NO_TU}${PARA}$`, "*Falleció*, *ya no está con nosotros*.", { long: true, activityType: "TS", step: 5, wrong: [direct("Su esposo se murió el martes.", "That's the direct word: *falleció*.")] }),
    own("U74.L01.a06", CARD.delicado, "*Suavízalo*: «Mi abuela está muy enferma.»", "Mi abuela está delicada de salud.", `^(?=.*(delicad|no (est[aá]|anda) (muy )?bien de salud|anda mal de salud|una enfermedad larga|no se ha sentido bien|no se siente bien))(?!.*muy enferma)(?=.*abuel)${PARA}$`, "*Está delicada de salud*, *no anda bien de salud*.", { long: true, activityType: "TS", step: 5, wrong: [direct("Mi abuela está muy enferma.", "That's the direct version: *delicada de salud*.")] }),
    own("U74.L01.a07", CARD.corto, "*Suavízalo* (a un amigo que te invita a un viaje): «No tengo dinero este mes.»", "Ando un poco corto de dinero este mes.", `^(?=.*(cort[oa]|no me alcanza|mal momento|apretad[oa]|ajustad[oa]|justo de (dinero|lana)|no ando muy bien de))(?!.*no tengo dinero)${PARA}$`, "*Ando corto*, *no me alcanza*.", { long: true, activityType: "TS", step: 5, wrong: [direct("No tengo dinero este mes.", "That's the direct version: *ando corto este mes*.")] }),
    own("U74.L01.a08", CARD.mayor, "*Suavízalo* (en una junta de vecinos): «Ese señor viejo necesita un lugar para estacionarse.»", "Esa persona mayor necesita un lugar para estacionarse.", `^(?=.*(mayor|tercera edad|de edad))(?!.*viej)(?=.*(lugar|estacion|caj[oó]n))${PARA}$`, "*Una persona mayor*, *un señor mayor*, *de la tercera edad*.", { long: true, activityType: "TS", step: 5, wrong: [direct("Ese señor viejo necesita un lugar para estacionarse.", "*Viejo* sounds rude about someone you don't know: *mayor*.")] }),
    own("U74.L01.a09", CARD.recorte, "*Suavízalo* (en la noticia de una empresa): «La empresa despidió a cincuenta personas.»", "La empresa hizo un recorte de personal de cincuenta personas.", `^(?=.*(recorte|reducci[oó]n de personal|reducir (el |su )?personal|prescindi|reestructura|ajuste de personal))(?!.*despidi)${PARA}$`, "*Un recorte de personal*, *prescindió de sus servicios*.", { long: true, activityType: "TS", step: 5 }),
    own("U74.L01.a10", CARD.sinTrabajo, "*Suavízalo* (a un vecino que pregunta por ti): «Me corrieron del trabajo.»", "Me quedé sin trabajo.", `^(?=.*(me qued[eé] sin (trabajo|chamba|empleo)|ya no trabajo|ahorita estoy buscando|estoy buscando (trabajo|chamba)|termin[oó] mi contrato|ya no estoy en))(?!.*(corrieron|despidieron))${PARA}$`, "*Me quedé sin trabajo*, *estoy buscando trabajo*.", { long: true, activityType: "TS", step: 5, wrong: [direct("Me corrieron del trabajo.", "Fine among close friends; with a neighbour, *me quedé sin trabajo*.")] }),
    own("U74.L01.a11", CARD.eufemismo, "*Suavízalo* (en la consulta, de tu tío): «Mi tío está gordo.»", "Mi tío está un poco pasado de peso.", `^(?=.*(pasad[oa] de peso|subi[oó] (un poco )?de peso|sobrepeso|llenit[oa]|robust[oa]|gordit[oa]|subidit[oa] de peso))(?!.*${at("gord[oa]")})(?=.*t[ií]o)${PARA}$`, "*Pasado de peso*, *subió de peso*; *gordito* only with affection among family [V].", { long: true, activityType: "TS", step: 5 }),
    own("U74.L01.a12", CARD.malMomento, "*Suavízalo*: «Están en crisis porque no tienen dinero.»", "Están pasando por un mal momento económico.", `^(?=.*(mal momento|momento dif[ií]cil|situaci[oó]n dif[ií]cil|mala racha|cort[oa]s de dinero|no les alcanza|apretad[oa]s))(?!.*no tienen dinero)${PARA}$`, "*Pasan por un mal momento (económico)*, *andan cortos*.", { long: true, activityType: "TS", step: 5 }),
    own(
      "U74.L01.a13",
      CARD.sinTrabajo,
      "*Escríbele* a tu amigo Beto (*tú*, 25–80 palabras), que se quedó sin trabajo por un recorte. Sin palabras duras, y ofrece algo concreto.",
      "Beto, me enteré de lo del recorte en tu chamba. Lo siento mucho, de verdad. Sé que estás pasando por un mal momento, pero eres muy bueno en lo que haces. Si quieres, te paso los contactos de mi prima, que trabaja en recursos humanos. Y cuenta conmigo para lo que necesites, ¿eh?",
      `^${words(25)}(?!(\\S+\\s+){85})(?=.*(trabajo|chamba|empleo|recorte))(?=.*(${SUPPORT.slice(1, -1)}|te (paso|ayudo|presento|recomiendo|invito)|si quieres|¿quieres))(?!.*${at("(te corrieron|te despidieron|fracas[aoó]\\w*|qu[eé] mala suerte tienes)")})${NO_UD}${NO_UD_CARE}${notCopy("Beto, me enteré de lo del recorte en tu chamba. Lo siento mucho, de verdad. Sé que estás pasando por un mal momento, pero eres muy bueno en lo que haces. Si quieres, te paso los contactos de mi prima, que trabaja en recursos humanos. Y cuenta conmigo para lo que necesites, ¿eh?")}${PARA}$`,
      "What counts: 25–80 words, *tú*, the job mentioned without *te corrieron* or *te despidieron*, and something concrete (*te paso contactos, cuenta conmigo*).",
      { long: true, wrong: [direct("Beto, supe que te corrieron. Qué mala onda, pero cuenta conmigo para lo que necesites, de verdad. Si quieres te paso unos contactos para que busques algo nuevo pronto.", "*Te corrieron* hurts: *lo del recorte, que te quedaste sin trabajo*.")] },
    ),
    wrapup(
      "U74.L01.a14",
      ["Euphemisms for death (*falleció*), illness (*delicado de salud*), money (*ando corto*), age (*una persona mayor*), work (*recorte de personal, me quedé sin trabajo*) and the body (*pasado de peso*).", "Too many layers sound strange: one is enough."],
      ["Next: condolences and bad news."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U74.L02 — Dar el pésame y malas noticias

const HANA_MODEL = "Hana, me enteré de lo de tu abuela. Lo siento muchísimo; sé lo importante que era para ti. Te acompaño en tu dolor y cuenta conmigo para lo que necesites. Un abrazo fuerte.";
const ORTEGA_MODEL = "Licenciada Ortega: Mi más sentido pésame por el fallecimiento de su papá. La acompaño en su dolor a usted y a toda su familia. Si en estos días necesita que me encargue de algo en la oficina, cuente conmigo.";
const CLIENT_MODEL = "Buenas tardes, señora Ibarra. Lamento informarle que su comedor no va a llegar el viernes: la fábrica tuvo un problema con la madera y la entrega se va a retrasar tres semanas. Sé que es una molestia. Le podemos ofrecer un diez por ciento de descuento o, si lo prefiere, la devolución de su dinero. Quedo a sus órdenes.";
const HANA_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Hana (WhatsApp)", es: "Ayer falleció mi abuela en Osaka. Mañana vuelo a Japón." }] };
const CLIENT_BLOCK: Block = {
  kind: "dialogue",
  lines: [{ who: "Lo que sabes (mueblería)", es: "La señora Ibarra pagó un comedor que debía llegar el viernes. La fábrica tuvo un problema con la madera: llega tres semanas tarde. Puedes ofrecer un 10 % de descuento o devolverle su dinero." }],
};

const L02: Lesson = {
  id: "U74.L02",
  slug: "u74-l02",
  title: "Dar el pésame y malas noticias",
  profile: "PE",
  minutes: "12–14",
  objective: "Offer condolences in person and in writing, and give bad news with tact.",
  version: "1",
  after: ["U74.L01"],
  activities: [
    {
      id: "U74.L02.a01",
      kind: "explain",
      step: 2,
      title: "Acompañar, no aconsejar",
      concepts: [P19, CARD.pesame, CARD.acompano, CARD.cuentaConmigo, CARD.descanse, CARD.loSiento, CARD.velorio, CARD.novenario, CARD.noEsFacil, CARD.lamento],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Lo siento mucho.", en: "always right, spoken or written" },
            { es: "Mi más sentido pésame.", en: "formal, fixed" },
            { es: "Te acompaño en tu dolor. / La acompaño en su dolor.", en: "warm; tú or usted" },
            { es: "Cuenta conmigo para lo que necesites.", en: "an offer; better still, something concrete" },
            { es: "Que descanse en paz.", en: "very common; follow the family's lead" },
          ],
        },
        { kind: "text", text: "En México se acompaña a la familia en el **velorio**, y en muchas familias católicas hay **novenario** o rosario (nueve noches de rezos); se llevan flores o se ofrece ayuda concreta: comida, un aventón, encargarse de algo. No digas *ya está en un lugar mejor* si no conoces las creencias de la familia, y no aconsejes (*no llores, tienes que ser fuerte*): acompaña." },
        { kind: "text", text: "**Una mala noticia:** prepara (*no es fácil decirte esto*, *lamento informarle que…*), dila **clara**, deja espacio y ofrece algo. Tanto rodeo que no se entiende la noticia también lastima." },
        { kind: "note", text: `**In English:** in a condolence, short and warm beats long and wise. Rubric F at C1. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U74.L02.a02", P19, "Hana te escribe que falleció su abuela. ¿Qué le contestas?", ["Hana, lo siento mucho. Te acompaño en tu dolor.", "No llores, Hana, ya está en un lugar mejor."], 0, "Accompany: *lo siento mucho, te acompaño*.", { wrong: { 1: { feedback: "That's advice, and it assumes beliefs: *lo siento mucho, te acompaño en tu dolor*.", tag: "pesame-consejo" } } }),
    pick("U74.L02.a03", CARD.pesame, "Falleció la mamá de la licenciada Ortega, tu jefa. En el velorio le dices…", ["Licenciada, mi más sentido pésame.", "Qué mala onda, licenciada."], 0, "Formal and fixed: *mi más sentido pésame*."),
    pick("U74.L02.a04", P19, "El papá de un compañero está en el hospital. ¿Qué le dices?", ["¿Cómo sigue tu papá? Si necesitas algo, aquí estoy.", "Seguro no es nada grave, no te preocupes."], 0, "Ask and offer; don't decide for him that it's nothing.", { wrong: { 1: { feedback: "You don't know that: ask (*¿cómo sigue?*) and offer.", tag: "pesame-consejo" } } }),
    pick("U74.L02.a05", CARD.noEsFacil, "Tienes que decirle a tu equipo que se canceló el viaje de fin de año. ¿Cómo empiezas?", ["Tengo que decirles algo que no es fácil: se canceló el viaje.", "Bueno, pues, este… a veces las cosas pasan, y hay que ver el lado bueno, y bueno…"], 0, "Prepare in one sentence, then say it clearly.", { wrong: { 1: { feedback: "So much detour that nobody knows what happened: say it clearly.", tag: "mala-noticia-rodeo" } } }),
    write("U74.L02.a06", CARD.pesame, "*Completa*: «Mi más ___ pésame.»", ["sentido"], "*Mi más sentido pésame.*", { placeholder: "la palabra" }),
    write("U74.L02.a07", CARD.acompano, "*Completa* (a una amiga): «Te acompaño en tu ___.»", ["dolor"], "*Te acompaño en tu dolor.*", { placeholder: "la palabra" }),
    write("U74.L02.a08", CARD.descanse, "*Completa*: «Era un gran hombre. Que ___ (descansar) en paz.»", ["descanse"], "*Que descanse en paz*: a wish, with the subjunctive.", { placeholder: "el verbo", wrong: [{ answer: "descansa", feedback: "It's a wish: *que descanse*.", tag: "deseo-indicativo" }] }),
    own(
      "U74.L02.a09",
      P19,
      "*Contesta* a Hana (*tú*, 15–60 palabras): un pésame breve.",
      HANA_MODEL,
      `^${words(12)}(?!(\\S+\\s+){65})(?=.*(lo siento|lo lamento|cu[aá]nto lo siento|te acompa[ñn]o|mi m[aá]s sentido p[eé]same|qu[eé] tristeza|mis condolencias))(?=.*${SUPPORT})${NO_ADVICE}${NO_UD}${NO_UD_CARE}${notCopy(HANA_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 15–60 words, *lo siento* or *te acompaño*, an offer or a hug, *tú*, and no advice or beliefs (*no llores, ya está en un lugar mejor*).",
      { long: true, scene: HANA_BLOCK, wrong: [consejo("Hana, lo siento mucho. No llores, tienes que ser fuerte por tu familia. Cuenta conmigo para lo que necesites."), creencia("Hana, lo siento mucho. Ya está en un lugar mejor, descansando. Un abrazo, aquí estoy para lo que necesites.")] },
    ),
    own(
      "U74.L02.a10",
      CARD.pesame,
      "*Escribe* una tarjeta a la licenciada Ortega (*usted*, 15–60 palabras): falleció su papá.",
      ORTEGA_MODEL,
      `^${words(12)}(?!(\\S+\\s+){65})(?=.*(mi m[aá]s sentido p[eé]same|lamento mucho|lo siento mucho|siento mucho|la acompa[ñn]o|mis condolencias|mi pésame))(?=.*(cuente conmigo|lo que necesite|la acompa[ñn]o|a sus [oó]rdenes|me encargue|un abrazo|si necesita|estoy para lo que))${NO_ADVICE}${NO_TU}${NO_COLLOQ}${notCopy(ORTEGA_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 15–60 words, a formal condolence (*mi más sentido pésame, la acompaño en su dolor*), an offer, *usted* all the way, nothing colloquial and no advice.",
      { long: true, wrong: [{ answer: "Licenciada, lo siento mucho por lo de tu papá. Cuenta conmigo para lo que necesites.", feedback: "With your boss, *usted*: *por lo de su papá, cuente conmigo*.", tag: "registro-mezclado" }] },
    ),
    own(
      "U74.L02.a11",
      CARD.lamento,
      "*Dale* la mala noticia a la clienta (*usted*, 30–90 palabras): prepara, dila clara y ofrece algo.",
      CLIENT_MODEL,
      `^${words(30)}(?!(\\S+\\s+){95})(?=.*(lamento|lamentablemente|desafortunadamente|me temo que|no es f[aá]cil|siento (mucho )?(decirle|informarle|tener que)|tengo que (decirle|informarle|comentarle)|una disculpa|disculpe))(?=.*(tres semanas|3 semanas|retras|no va a llegar|no llega|no podr[aá] llegar|atras))(?=.*(descuento|10 ?%|diez por ciento|devol|reembols|le (ofrecemos|ofrezco|propongo|podemos)|podemos ofrecer))${NO_TU}${CALM}${notCopy(CLIENT_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 30–90 words, a preparation (*lamento informarle que…*), the news said clearly (three weeks late), an offer (the discount or the refund), *usted* and a calm tone.",
      { long: true, scene: CLIENT_BLOCK, wrong: [{ answer: "Buenas tardes, señora Ibarra. Le llamo porque, bueno, a veces en la fábrica pasan cosas que uno no espera, y pues, con la madera y todo eso, ya sabe cómo es, y estamos viendo qué hacer. Le agradezco mucho su paciencia y su comprensión.", feedback: "So much detour that she doesn't learn the news: say it (*llega tres semanas tarde*) and offer something.", tag: "mala-noticia-rodeo" }] },
    ),
    wrapup(
      "U74.L02.a12",
      ["Condolences: *lo siento mucho, mi más sentido pésame, te acompaño en tu dolor, cuenta conmigo*; accompany, don't advise.", "Bad news: prepare, say it clearly, offer something."],
      ["Next: a hard conversation at Toño's birthday."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U74.L03 — Una conversación difícil

const AT = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const T_VOTE = "Uy, don Chema, ese es un tema complicado; cada quien tiene su opinión. Mejor cuénteme, ¿cómo le fue en su viaje a Mazatlán?";
const T_INSIST = "De veras, don Chema, prefiero no hablar de eso, si no le molesta. Hoy venimos a festejar a Toño, ¿no?";
const T_COUSIN = "Ay, Lupita, cuánto lo siento. ¿Y cómo sigue tu mamá? Si necesitas algo, aquí estoy.";
const T_LOAN = "Ahorita no es buen momento para hablar de eso, Toño, pero luego lo platicamos tú y yo, ¿va? Mañana te marco.";
/** A political position: a vote, a party or a candidate (forbidden in the answer; Sobremesa takes no side). */
const NO_POSITION = `(?!.*${at("(voy a votar por|voto por|votar[eé] por|vot[eé] por|mi candidat[oa]|apoyo (a|al) (la |el )?(candidat|partido|presidente|presidenta)|soy de(l)? (partido|izquierda|derecha)|el gobierno (es|est[aá]) (mal|bien)|los pol[ií]ticos son)")})`;
const DEFLECT = "(tema complicado|cada quien|cada uno|prefiero no|mejor (cu[eé]nteme|hablemos|platiquemos)|es secreto|eso es (secreto|personal)|es personal|el voto es (secreto|libre)|todav[ií]a no (s[eé]|decido|lo s[eé])|y usted|oiga|por cierto|cambiando de tema|hoy (no|venimos|es)|si no le molesta|con todo respeto|me lo guardo|ya veremos)";

const L03: Lesson = {
  id: "U74.L03",
  slug: "u74-l03",
  title: "Una conversación difícil",
  profile: "ES",
  minutes: "14–16",
  objective: "Hold a conversation about money, health or politics without hurting anyone, and step out of a nosy question with tact.",
  version: "1",
  after: ["U74.L02"],
  activities: [
    {
      id: "U74.L03.a01",
      kind: "explain",
      step: 4,
      title: "Cuatro salidas",
      concepts: [P19, P17, CARD.temaComplicado, CARD.prefieroNo, CARD.luegoLo, CARD.votar, CARD.prestamo, CARD.malMomento],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Mejor cuéntame de tu viaje.", en: "steer away" },
            { es: "Es un tema complicado; cada quien tiene su opinión.", en: "acknowledge without going in" },
            { es: "Prefiero no hablar de eso, si no te molesta.", en: "a kind limit" },
            { es: "¿Y cómo sigue tu mamá?", en: "ask instead of giving an opinion or advice" },
            { es: "Luego lo platicamos tú y yo.", en: "move it out of the group" },
          ],
        },
        { kind: "text", text: "**Escenario:** la sobremesa del cumpleaños de Toño. Don Chema, el tío de Toño (*usted*), pregunta por quién vas a votar, y luego insiste. Lupita, la prima (*tú*), cuenta que su mamá está enferma. Y Toño, delante de todos, te pide dinero prestado." },
        { kind: "text", text: "**Lo que cuenta:** ninguna postura política (aquí nadie gana la discusión); empatía y una pregunta para Lupita, sin consejos; un límite para Toño sin humillarlo, con una propuesta para hablarlo después; y el mismo trato de principio a fin." },
        { kind: "note", text: `**In English:** this is about tact, not about what you think: Sobremesa never checks your opinions. These turns are written until the scenario partner exists (CC1-9). ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U74.L03.a02", CARD.temaComplicado, "Don Chema: «¿Y tú qué opinas del gobierno?» No quieres entrar al tema. ¿Qué estrategia usas?", ["Reconocer sin entrar: es un tema complicado, cada quien tiene su opinión.", "Darle tu opinión completa para que vea que sabes del tema."], 0, "At a party, *es un tema complicado* closes the door kindly."),
    pick("U74.L03.a03", P19, "Lupita: «Mi mamá está muy delicada.» ¿Qué haces?", ["Preguntar cómo sigue y ofrecer ayuda", "Recomendarle un doctor y un té que te funcionó"], 0, "Ask and offer; advice nobody asked for weighs on her.", { wrong: { 1: { feedback: "Unrequested advice: ask (*¿cómo sigue?*) and offer.", tag: "pesame-consejo" } } }),
    pick("U74.L03.a04", CARD.luegoLo, "Toño te pide dinero delante de todos. ¿Qué estrategia usas?", ["Proponer hablarlo después, a solas", "Decirle que no, ahí mismo, y recordarle lo que ya te debe"], 0, "Move it out of the group: *luego lo platicamos*.", { wrong: { 1: { feedback: "That humiliates him in front of everyone: *luego lo platicamos tú y yo*.", tag: "rechazo-seco" } } }),
    turn("U74.L03.a05", CARD.temaComplicado, "*Contesta* a don Chema (*usted*) sin dar una postura.", T_VOTE, `^${words(5)}(?=.*${at(DEFLECT)})${NO_POSITION}${NO_TU}${CALM}${notCopy(T_VOTE)}${PARA}$`, "What counts: no vote or party, a kind way out (*es un tema complicado, mejor cuénteme…*), and *usted*.", { long: true, scene: AT("Don Chema, el tío de Toño (usted)", "Oye, y tú, ¿por quién vas a votar en junio?"), wrong: [{ answer: "Pues yo voy a votar por la candidata de mi partido, porque los otros son un desastre.", feedback: "That's a position, and the table splits: *es un tema complicado; mejor cuénteme…*", tag: "postura-politica" }] }),
    turn("U74.L03.a06", CARD.prefieroNo, "Don Chema insiste. *Pon un límite* con amabilidad (*usted*).", T_INSIST, `^${words(5)}(?=.*${at("(prefiero no|si no le molesta|de veras|con todo respeto|me lo guardo|es personal|es secreto|mejor (hablemos|platiquemos|cu[eé]nteme)|hoy (venimos|es|no))")})${NO_POSITION}${NO_TU}${CALM}${notCopy(T_INSIST)}${PARA}$`, "What counts: a clear, kind limit (*prefiero no hablar de eso, si no le molesta*), no position, *usted*.", { long: true, scene: AT("Don Chema (usted)", "¡Ándale, no seas así! Aquí entre nos, ¿por quién?") }),
    turn("U74.L03.a07", P19, "*Contesta* a Lupita (*tú*): empatía y una pregunta, sin consejos.", T_COUSIN, `^${words(5)}(?=.*(lo siento|cu[aá]nto lo siento|qu[eé] pena|qu[eé] fuerte|qu[eé] dif[ií]cil|me imagino|ay,|lo lamento|qu[eé] tristeza|[aá]nimo))(?=.*[?])${NO_ADVICE}${NO_UD}${notCopy(T_COUSIN)}${PARA}$`, "What counts: empathy (*cuánto lo siento*), a question (*¿cómo sigue?*), *tú*, and no advice.", { long: true, scene: AT("Lupita, la prima de Toño (tú)", "Yo ando medio triste. Operaron a mi mamá la semana pasada y sigue muy delicada."), wrong: [consejo("Ay, Lupita, lo siento. Tienes que llevarla con otro doctor, ¿no crees?")] }),
    turn("U74.L03.a08", CARD.luegoLo, "Toño (*tú*), delante de todos, te pide cinco mil pesos. *Pon un límite* sin humillarlo y propón hablarlo después.", T_LOAN, `^${words(5)}(?=.*(luego|despu[eé]s|ma[ñn]ana|al rato|m[aá]s tarde|en otro momento|a solas|t[uú] y yo|el lunes|en la semana))(?=.*(platicamos|hablamos|vemos|te (marco|llamo|busco|escribo)|lo vemos|lo platicamos|lo hablamos|nos vemos))(?!.*${at("(est[aá]s loco|ni loco|siempre (me )?pides|nunca (me )?pagas|no me has pagado|aprovechado|gorr[oó]n|qu[eé] poca|me debes)")})${NO_UD}${CALM}${notCopy(T_LOAN)}${PARA}$`, "What counts: no answer in front of everyone, a proposal to talk later (*luego lo platicamos, mañana te marco*), *tú*, and nothing that humiliates him.", { long: true, scene: AT("Toño (tú), delante de todos", "Oye, ¿y no me prestas cinco mil pesos? Ando corto este mes, al rato te los pago."), wrong: [{ answer: "No, Toño, siempre me pides y nunca me pagas.", feedback: "True or not, in front of everyone it humiliates him: *luego lo platicamos tú y yo*.", tag: "rechazo-seco" }] }),
    wrapup(
      "U74.L03.a09",
      ["Four ways out: steer away, acknowledge without going in (*es un tema complicado*), a kind limit (*prefiero no hablar de eso*), and asking instead of advising.", "Money in front of others: *luego lo platicamos tú y yo*."],
      ["Next: the C1.2 course check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U74.L04 — Comprobación del curso C1.2

const OFFICE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Julián", es: "¿Viste el correo de la licenciada? «Les agradecería muchísimo que este viernes nadie se fuera antes de las seis.»" },
    { who: "Rebeca", es: "Sí, ya me cayó el veinte: lo dice por nosotros. El viernes pasado nos fuimos a las cinco." },
    { who: "Julián", es: "Ay, qué bonito lunes. Me encanta empezar la semana con regaños." },
    { who: "Rebeca", es: "Bueno, ya sabes: camarón que se duerme…" },
    { who: "Julián", es: "Sí, sí. Pero yo llevo tres meses bien despierto y nadie me sube el sueldo." },
    { who: "Rebeca", es: "¿Y si le pides una cita para hablarlo? A lo mejor, si le llevas tus números…" },
    { who: "Julián", es: "Ahí vemos." },
    { who: "Rebeca", es: "Ándale, para que te rías: ¿cómo se despiden los químicos? «Ácido un placer.»" },
  ],
};
const SOFT_COLLEAGUE = "Oye, Iván, ¿no me podrías mandar el reporte hoy? Es que lo necesito para la junta de mañana.";
const SOFT_LANDLORD = "Disculpe, señor Ruiz, ¿sería posible que alguien viniera a revisar la regadera? Es que no sale agua caliente.";
const SOFT_FRIEND = "Qué pena, Caro, fíjate que el sábado no voy a poder ir a tu fiesta; tengo un compromiso familiar. ¡Para la próxima sin falta!";
const SOFT_BOSS = "Licenciada, me parece que el plan tiene cosas muy buenas, pero no sé si nos alcance el tiempo para el viernes. ¿Le parece si lo revisamos juntos?";
const EUPH_1 = "Siento mucho que su vecino haya fallecido anoche. Era una persona mayor que vivía sola, ¿verdad?";
const EUPH_2 = "En mi empresa hubo un recorte de personal y este mes ando un poco corto de dinero.";
const IVAN_MODEL = "Iván, me acabo de enterar de lo de tu abuelo. Lo siento muchísimo. Te mando un abrazo muy fuerte a ti y a tu familia, y cuenta conmigo para lo que necesites.";
const COUSIN_MODEL = "Beto, fíjate que esta vez no te voy a poder prestar. Ando corto de dinero este mes y no me alcanza. Lo siento mucho, de verdad. Si quieres, te ayudo a buscar un préstamo con menos intereses o vemos otra manera de echarte la mano.";
const BOSS_MODEL = "Licenciada Ortega: Le agradezco mucho la invitación al viaje de fin de año. Lamentablemente, este mes estoy un poco corto de dinero y no me será posible cooperar con los mil quinientos pesos. Le agradecería que me tomara en cuenta para la comida de diciembre. Saludos cordiales.";

const L04: Lesson = {
  id: "U74.L04",
  slug: "u74-l04",
  title: "Comprobación del curso C1.2",
  profile: "CP",
  minutes: "28–32",
  objective: "Show, on your own and with new situations, what you can do after C1.2: understand what is meant without being said, and say delicate things with tact.",
  version: "1",
  after: ["U74.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U74.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso C1.2",
      concepts: [],
      blocks: [
        { kind: "text", text: "Dos partes, sin ayudas. **Lo implícito:** una conversación de oficina, cinco preguntas sobre intención, ironía, refranes y humor (contesta en español o en inglés). **Producción adecuada:** suavizar cuatro mensajes, eufemismos, un pésame y un mensaje delicado en dos versiones. Cada parte sale «Logrado» con el 80 %. Puedes hacerla en dos sesiones: tu avance se guarda. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U74.L04.a02", P17, "*Lee la conversación*. ¿Qué quiere decir de verdad el correo de la licenciada?", OFFICE, ["(se fueron|se van|irse|left|leave|leaving|salieron|temprano|early|antes|cinco|five|regañ|scold|reproch|indirect|llamada de atenci|warning)"], "Es un regaño indirecto: el viernes pasado se fueron temprano y no quiere que se repita.", "An indirect telling-off: they left early last Friday and she doesn't want it to happen again."),
    interpret("U74.L04.a03", P17, "«Qué bonito lunes. Me encanta empezar la semana con regaños.» ¿Qué quiere decir Julián?", OFFICE, ["(ironi|iron|sarcas|no le (gusta|encanta)|doesn.t (like|love|enjoy)|molest|annoy|harto|fastidi|enojad|upset|lo contrario|the opposite|mal|bad|hates?|odia)"], "Lo contrario: es ironía; le molesta empezar la semana con un regaño.", "The opposite: it's irony; he's annoyed."),
    interpret("U74.L04.a04", CARD.camaron, "Rebeca dice «camarón que se duerme…». ¿Cómo termina el refrán y qué le quiere decir a Julián?", OFFICE, ["(corriente|current)", "(atent|despiert|alert|pilas|esfuerz|effort|work hard|trabaj|aprovech|si no te mueves|perd|lose|miss|cuidado|careful|se lo llevan|act|lento|slow)"], "…se lo lleva la corriente: que se ponga las pilas, que si se descuida, pierde.", "…the current carries it away: stay alert or you lose out."),
    interpret("U74.L04.a05", CARD.ahiVemos, "Julián contesta «Ahí vemos». ¿Va a pedir la cita?", OFFICE, ["(probablemente no|seguramente no|no creo|probably not|likely not|not likely|unlikely|no lo va a|won.t|isn.t going|is not going|no va a|no piensa|un no|a no|no quiere|doesn.t want|evasiv|evade|evita|avoid|dud|doubt)"], "Probablemente no: *ahí vemos* suele ser un «no» amable.", "Probably not: *ahí vemos* is usually a polite no."),
    interpret("U74.L04.a06", P16, "Explica el chiste: «¿Cómo se despiden los químicos? Ácido un placer.»", OFFICE, ["(ha sido|has been|it.s been|it has been|a sido)", "(ácido|acid|suena|sounds|sonido|sound|parec|similar|igual|qu[ií]mic|chemist|juego)"], "*Ácido* suena como *ha sido*: «ha sido un placer», la despedida, y el ácido es cosa de químicos.", "*Ácido* sounds like *ha sido*: it's been a pleasure, and acid is a chemist's thing."),
    own("U74.L04.a07", G94, "*Suaviza* (a un compañero, *tú*): «Mándame el reporte hoy.»", SOFT_COLLEAGUE, `^${words(4)}${softN(1)}(?=.*(reporte|informe))${NO_UD}${notCopy(SOFT_COLLEAGUE)}${PARA}$`, "What counts: a softener (*¿no me podrías…?, es que…*), the report and *tú*.", { long: true, activityType: "TS", step: 5 }),
    own("U74.L04.a08", G94, "*Suaviza* (al dueño del departamento, *usted*): «Arregle la regadera.»", SOFT_LANDLORD, `^${words(4)}${softN(1)}(?=.*regadera)(?!.*${at("(arregle|repare|componga)")})${NO_TU}${CALM}${notCopy(SOFT_LANDLORD)}${PARA}$`, "What counts: a softener (*¿sería posible…?, disculpe*), the shower and *usted*.", { long: true, activityType: "TS", step: 5, wrong: [{ answer: "Arregle la regadera, por favor.", feedback: "Still a bare command: *¿sería posible que…?, ¿podría…?*", tag: "imperativo-desnudo" }] }),
    own("U74.L04.a09", G94, "*Suaviza* (a tu amiga Caro, *tú*): «No voy a tu fiesta.»", SOFT_FRIEND, `^${words(5)}(?=.*(qu[eé] pena|f[ií]jate que|no voy a poder|no (creo que )?pueda|me encantar[ií]a|ojal[aá]|para la pr[oó]xima|tengo un compromiso|una disculpa|perd[oó]n|lo siento))(?=.*(fiesta|ir|sábado|sabado))${NO_UD}${notCopy(SOFT_FRIEND)}${PARA}$`, "What counts: a soft refusal (*qué pena, fíjate que no voy a poder*), a reason or *para la próxima*, and *tú*.", { long: true, activityType: "TS", step: 5 }),
    own("U74.L04.a10", G94, "*Suaviza* (a tu jefa, *usted*): «Su plan no va a funcionar.»", SOFT_BOSS, `^${words(8)}${softN(1)}(?=.*(plan|propuesta|idea))(?!.*no va a funcionar)${NO_TU}${CALM}${notCopy(SOFT_BOSS)}${PARA}$`, "What counts: a softener (*me parece que, no sé si*), the plan, *usted*, and no *no va a funcionar*.", { long: true, activityType: "TS", step: 5 }),
    own("U74.L04.a11", CARD.fallecer, "*Suaviza* las dos frases (a una vecina, *usted*): «Su vecino se murió anoche. Era un viejo que vivía solo.»", EUPH_1, `^(?=.*(falleci|ya no est[aá] con nosotros|parti[oó]|nos dej[oó]|se nos fue))(?!.*${at("(se )?muri[oó]")})(?=.*(mayor|tercera edad|de edad))(?!.*viej)${PARA}$`, "*Falleció*, *una persona mayor*.", { long: true, activityType: "TS", step: 5, wrong: [direct("Su vecino se murió anoche. Era un viejo que vivía solo.", "Both direct: *falleció*, *una persona mayor*.")] }),
    own("U74.L04.a12", CARD.recorte, "*Suaviza* las dos frases (a un conocido): «En mi empresa corrieron a veinte. Ahorita no tengo dinero.»", EUPH_2, `^(?=.*(recorte|reducci[oó]n de personal|prescindi|reestructura|ajuste de personal|se quedaron sin (trabajo|chamba)))(?!.*(corrieron|despidieron))(?=.*(cort[oa]|no me alcanza|mal momento|apretad[oa]|ajustad[oa]|justo de))(?!.*no tengo dinero)${PARA}$`, "*Un recorte de personal*, *ando corto*.", { long: true, activityType: "TS", step: 5 }),
    own(
      "U74.L04.a13",
      P19,
      "*Escríbele* a tu amigo Iván (*tú*, 15–60 palabras): falleció su abuelo.",
      IVAN_MODEL,
      `^${words(12)}(?!(\\S+\\s+){65})(?=.*(lo siento|lo lamento|cu[aá]nto lo siento|te acompa[ñn]o|mi m[aá]s sentido p[eé]same|qu[eé] tristeza|mis condolencias))(?=.*${SUPPORT})${NO_ADVICE}${NO_UD}${NO_UD_CARE}${notCopy(IVAN_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 15–60 words, *lo siento* or *te acompaño*, an offer or a hug, *tú*, and no advice or beliefs.",
      { long: true, wrong: [consejo("Iván, lo siento mucho. No llores, él ya no sufre. Cuenta conmigo para lo que necesites.")] },
    ),
    own(
      "U74.L04.a14",
      P18,
      "**Dos versiones · 1 de 2.** Tu primo Beto (*tú*) te pide ocho mil pesos prestados; este mes no puedes. *Recházalo* con tacto (30–90 palabras), sin humillarlo.",
      COUSIN_MODEL,
      `^${words(30)}(?!(\\S+\\s+){95})(?=.*(no (te )?(voy a poder|puedo|podr[eé])|esta vez no|ahorita no|no me es posible|no tengo c[oó]mo|no me alcanza))${softN(1)}(?!.*${at("(est[aá]s loco|ni loco|siempre (me )?pides|nunca (me )?pagas|no me has pagado|aprovechado|gorr[oó]n|olv[ií]dalo)")})${NO_UD}${CALM}${notCopy(COUSIN_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 30–90 words, a clear no, a softener or a reason (*fíjate que, ando corto*), *tú*, and nothing that humiliates him.",
      { long: true, wrong: [{ answer: "Beto, no te voy a prestar nada. Siempre me pides y nunca me pagas, así que olvídalo. Fíjate que ya me cansé de que me busques nada más para eso, la verdad.", feedback: "A no is fine; the reproach humiliates him: *fíjate que esta vez no puedo; ando corto*.", tag: "rechazo-seco" }] },
    ),
    own(
      "U74.L04.a15",
      P18,
      "**Dos versiones · 2 de 2.** La licenciada Ortega pide a cada quien 1,500 pesos para el viaje de fin de año; este mes no puedes. *Díselo* por escrito (*usted*, 30–90 palabras), con tacto.",
      BOSS_MODEL,
      `^${words(30)}(?!(\\S+\\s+){95})(?=.*(cort[oa] de dinero|no me alcanza|mal momento|ajustad[oa]|apretad[oa]|no me ser[aá] posible|no me es posible|no podr[eé]|no voy a poder))(?=.*(${POLITE.slice(1, -1)}|lamentablemente|le agradezco|una disculpa|me temo que))${NO_TU}(?!.*${at("(f[ií]jate|av[ií]same|mira|lana|bien corto|¿va)")})${NO_COLLOQ}${CALM}${notCopy(BOSS_MODEL)}${PARA}$`,
      "Rubric F, points checked now: 30–90 words, the same news (you can't pay this month), a euphemism or a gentle no (*estoy un poco corto, no me será posible*), courtesy (*le agradezco, lamentablemente*), *usted* and nothing colloquial.",
      { long: true, wrong: [{ answer: "Licenciada, fíjate que este mes ando bien corto de lana y no voy a poder cooperar con los mil quinientos. Una disculpa, de veras, para la próxima sin falta, ¿va? Le agradezco mucho la invitación.", feedback: "*Tú* and *lana, ¿va?* with your boss: *usted* and no colloquial words.", tag: "registro-mezclado" }] },
    ),
    wrapup(
      "U74.L04.a16",
      ["C1.2 course check done: understanding what is meant (irony, indirect requests, sayings, humour), and saying delicate things with tact.", "Each part shows «Logrado» or «Todavía no» on Progreso; anything to reinforce comes back in your reviews."],
      ["Next: course C1.3, *Textos y discursos*: the essay, presentations, literature and academic language."],
    ),
  ],
};

export const UNIT_74: Unit = {
  id: "U74",
  slug: "u74",
  number: 74,
  level: "c1",
  course: "C1.2",
  title: "Temas delicados",
  english: "Delicate topics",
  purpose:
    "Talk about death, illness, money, age and work with tact: euphemisms, condolences, bad news, and a way out of a conversation that divides. Closes course C1.2.",
  note: "Taught as communication, never as a position: no text takes a political or religious side, and your opinions are never checked. Velorio and novenario are customs, not assumptions about you. The people are invented; the scenario turns are written until the scenario partner exists.",
  lessons: [L01, L02, L03, L04],
};
