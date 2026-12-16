// Unit 27 — Le escribo, le doy (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 27 (U27.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Indirect object pronouns (G42): me, te, le, nos, les for «to / for whom»;
// the doubled le with a + person, usual in Mexico; verbs that work like
// gustar (quedar, faltar, interesar, importar); and pronouns after a
// preposition, with conmigo and contigo (G50). Gifts and favours are the
// theme. No exercise asks for two pronouns together (te lo, se lo): those
// are recognised only, until B1.3.4.
// A2.3 language (CA2-3): explanations in simple Spanish, each followed by
// its English version until «translation on tap» exists.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_27_CONTENT_KEY = "sobremesa-lesson-content-u27";

const CARD = {
  prestar: "basico-verbos-comunes-2-prestar",
  mandar: "basico-verbos-comunes-2-mandar",
  ensenar: "basico-verbos-comunes-2-ensenar",
  contar: "basico-verbos-comunes-2-contar",
  regalar: "basico-verbos-comunes-3-regalar",
  regalo: "basico-celebraciones-regalo",
  descuento: "basico-trabajo-y-dinero-descuento",
  pluma: "basico-escuela-pluma",
  avisar: "trabajo-comunicacion-profesional-avisar",
  preguntar: "verbos-accion-preguntar",
  leDije: "frases-medio-pronombres-de-objeto-le-dije-la-verdad",
  lesMande: "frases-medio-pronombres-de-objeto-les-mande-un-mensaje-a-todos",
  meLoPrestas: "frases-medio-pronombres-de-objeto-me-lo-prestas",
  quedar: "basico-verbos-comunes-1-quedar",
  faltar: "medio-mas-verbos-2-faltar",
  interesar: "medio-mas-verbos-1-interesar",
  importar: "medio-mas-verbos-3-importar",
  meFalta: "frases-medio-me-duele-me-falta-me-queda-me-falta-un-ingrediente",
  meInteresa: "frases-medio-me-duele-me-falta-me-queda-me-interesa-mucho-la-historia",
  noMeImporta: "frases-medio-me-duele-me-falta-me-queda-no-me-importa-lo-que-digan",
  teQuedaBien: "frases-medio-me-duele-me-falta-me-queda-te-queda-muy-bien-ese-color",
  vienesConmigo: "frases-voy-vengo-vienes-conmigo",
  cuentaConmigo: "medio-hacer-planes-cuenta-conmigo",
  contigo: "frases-quiero-quiero-hablar-contigo",
  sin: "palabras-sin",
  segun: "basico-preposiciones-segun",
  diaMadres: "basico-celebraciones-dia-de-las-madres",
  planta: "basico-naturaleza-y-clima-planta",
  convencer: "medio-mas-verbos-1-convencer",
  repartir: "extra-verbos-4-repartir",
  sorpresa: "medio-personalidad-y-relaciones-sorpresa",
  felicidades: "basico-palabras-de-cortesia-felicidades",
  teQuieroMucho: "medio-con-los-ninos-te-quiero-mucho",
} as const;

export const UNIT_27_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** *le / les* + a verb: *le compré, les mandé, le voy a regalar*. */
const LE = `les? ${W}`;
/** *lo / la* used for «to whom» before a giving verb + a thing (*lo regalé un libro*). */
const NO_LO_FOR_LE = `(?!.*${at("(lo|la|los|las) (regal|prest|mand|compr|escrib|d|di|dij|cont|ense[ñn]|ped|traj)[a-záéíóúñ]* (un|una|unos|unas|el|la|los|las|flores|fotos|dinero)")})`;
/** A verb like gustar (not gustar): *me falta, le interesa, nos queda, les importa*. */
const LIKE_GUSTAR = "(me|te|le|nos|les) (encanta|encantan|interesa|interesan|importa|importan|falta|faltan|queda|quedan|molesta|molestan|duele|duelen)";
/** Comparisons, as in Unit 19. */
const COMPARE = `((m[aá]s|menos)( ${W}){0,2} que|tan ${W} como|(mejor|peor|mayor|menor)( que)?)`;

const loForLe = (feedback: string) => ({ feedback, tag: "oi-lo-por-le" });
const laForLe = (feedback: string) => ({ feedback, tag: "oi-la-por-le" });
const leOmitted = (feedback: string) => ({ feedback, tag: "le-redundante-omitido" });
const lePlural = (feedback: string) => ({ feedback, tag: "le-plural" });
const likeAgree = (feedback: string) => ({ feedback, tag: "como-gustar-concordancia" });
const likeSubject = (feedback: string) => ({ feedback, tag: "como-gustar-sujeto" });
const withMe = (feedback: string) => ({ feedback, tag: "conmigo" });

const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });

const SPEAKING_NOTE = "Di las frases en voz alta: *le-di-jis-te, les-man-dé*, el pronombre pegado al verbo. Hablar es práctica por ahora.";

// ---------------------------------------------------------------------------
// U27.L01

const OFFICE = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Rocío, tu compañera de trabajo (por chat)", es: line }] });

const L01: Lesson = {
  id: "U27.L01",
  slug: "u27-l01",
  title: "Me, te, le, nos, les: ¿a quién?",
  profile: "GR",
  minutes: "9–11",
  objective: "Say to whom or for whom you do something with *me, te, le, nos, les*.",
  version: "1",
  after: ["U26.L06"],
  activities: [
    {
      id: "U27.L01.a01",
      kind: "explain",
      step: 1,
      title: "¿Qué cosa o a quién?",
      concepts: ["G42", CARD.prestar, CARD.mandar, CARD.ensenar, CARD.contar, CARD.regalar, CARD.descuento, CARD.pluma, CARD.leDije, CARD.lesMande, CARD.meLoPrestas],
      blocks: [
        { kind: "text", text: "Ya conoces *me, te, le, nos, les* con *gustar*. Son los mismos para decir **a quién** o **para quién**. Van antes del verbo, igual que *lo, la*. *Lo / la* = qué cosa; *le* = a quién." },
        {
          kind: "examples",
          items: [
            { es: "Te escribo un mensaje.", en: "I'm writing you a message (*te* = to you)" },
            { es: "Le compré flores. · Le voy a comprar un pastel.", en: "*le* = to / for him, her or you (*usted*)" },
            { es: "Nos dieron un descuento. · Les escribo cada domingo.", en: "*nos* = us · *les* = them, *ustedes*" },
            { es: "¿Me prestas tu pluma? — Sí, ahorita te la presto.", en: "*pluma* = pen in Mexico · *te la* (two pronouns): just recognise it for now" },
            { es: "prestar · mandar · enseñar · contar (cuento) · regalar", en: "lend · send · show, teach · tell · give as a present" },
          ],
        },
        { kind: "note", text: "**In English:** *me, te, le, nos, les* (indirect object / *objeto indirecto*) say **to whom** or **for whom**, and go before the conjugated verb. Ask yourself: what thing (*lo, la*) or to whom (*le*)? ✗ *Lo di un regalo a mi mamá* → *le di*. *Le* works for a man, a woman and *usted*." },
        { kind: "note", text: SPEAKING_NOTE },
      ],
    },
    pick("U27.L01.a02", "G42", "*¿Qué cosa o a quién?* *Para mi mamá: ___ compré flores.*", ["Le", "La", "Lo"], 0, "A quién (*a mi mamá*): *le compré flores*.", {
      wrong: { 1: laForLe("*Flores* es la cosa; *a mi mamá* es a quién: *le*."), 2: loForLe("A quién: *le*.") },
    }),
    pick("U27.L01.a03", "G42", "*¿Qué cosa o a quién?* *El regalo… ___ compré en el centro.*", ["lo", "le"], 0, "Qué cosa (*el regalo*): *lo compré*.", { wrong: { 1: { feedback: "*El regalo* es la cosa: *lo compré*.", tag: "od-le-cosa" } } }),
    write("U27.L01.a04", "G42", "*Escribe* in Spanish: «I'm writing you a message.» (*tú*)", ["Te escribo un mensaje", "Te estoy escribiendo un mensaje", "Te mando un mensaje"], "*Te escribo un mensaje.*", {
      wrong: [{ answer: "Escribo te un mensaje", feedback: "Antes del verbo: *te escribo*.", tag: "oi-despues-del-verbo" }],
    }),
    write("U27.L01.a05", "G42", "*Escribe* in Spanish: «I bought her some flowers.»", ["Le compré flores", "Le compré unas flores"], "*Le compré flores.*", {
      wrong: [
        { answer: "La compré flores", ...laForLe("*La* is heard in parts of Spain; the standard and Mexican form is *le compré flores*.") },
        { answer: "Lo compré flores", ...loForLe("A quién: *le compré flores*.") },
      ],
    }),
    write("U27.L01.a06", CARD.descuento, "*Escribe* in Spanish: «They gave us a discount.»", ["Nos dieron un descuento", "Nos hicieron un descuento"], "*Nos dieron un descuento.*"),
    write("U27.L01.a07", CARD.pluma, "*Escribe* in Spanish, the Mexican way: «Can you lend me your pen?» (*tú*)", ["¿Me prestas tu pluma?", "¿Me puedes prestar tu pluma?", "¿Puedes prestarme tu pluma?"], "*¿Me prestas tu pluma?*", {
      accepted: [{ answer: "¿Me prestas tu bolígrafo?", feedback: "Correct, used everywhere. In Mexico: *pluma*.", tag: "variante-regional" }],
    }),
    write("U27.L01.a08", "G42", "*Escribe* in Spanish: «I'm going to buy him a cake.»", ["Le voy a comprar un pastel", "Voy a comprarle un pastel"], "*Le voy a comprar / voy a comprarle.*", {
      wrong: [{ answer: "Lo voy a comprar un pastel", ...loForLe("A quién: *le voy a comprar un pastel*.") }],
    }),
    write("U27.L01.a09", CARD.mandar, "*Escribe* in Spanish: «My boss sent us an email.»", ["Mi jefe nos mandó un correo", "Mi jefa nos mandó un correo", "Mi jefe nos envió un correo", "Mi jefa nos envió un correo"], "*Nos mandó un correo.*"),
    own(
      "U27.L01.a10",
      "G42",
      "*Escribe* what you give or lend to three people: *A mi hermana le presto mi carro…*",
      "A mi hermana le presto mi carro los sábados. A mis papás les regalo plantas. A mi mejor amigo le mando memes todos los días.",
      `^(?=(.*?${at(LE)}){3})${NO_LO_FOR_LE}${notCopy("A mi hermana le presto mi carro los sábados. A mis papás les regalo plantas. A mi mejor amigo le mando memes todos los días.")}${PARA}$`,
      "What counts: three times *le / les* + verb.",
      { long: true },
    ),
    turn("U27.L01.a11", "G42", "*Contesta* a Rocío: yes, you'll send it right now.", "Sí, ahorita te mando el archivo.", `^(?=.*${at(`te ${W}`)})${PARA}$`, "What counts: *te mando / te paso…*", { long: true, scene: OFFICE("¿Me mandas el archivo de las ventas, porfa?") }),
    turn("U27.L01.a12", "G42", "*Contesta*: yes, you'll let Toño know.", "Claro, ahorita le aviso.", `^(?=.*${at(LE)})${NO_LO_FOR_LE}${PARA}$`, "What counts: *le aviso / le digo*.", { long: true, scene: OFFICE("¡Gracias! ¿Y le puedes avisar a Toño de la junta de las cuatro?"), wrong: [{ answer: "Claro, lo aviso.", ...loForLe("A quién (*a Toño*): *le aviso*.") }] }),
    wrapup("U27.L01.a13", ["*Me, te, le, nos, les* = to / for whom, before the verb: *te escribo, le compré flores*.", "*Lo / la* = what; *le* = to whom."], ["Next: *le di el libro a Juan*."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L02

const PARTY: Block = { kind: "dialogue", lines: [{ who: "Lupita (por chat)", es: "¡El viernes es la fiesta sorpresa de Beto! ¿Ya le dijiste a Paty? Ojo: no le cuentes nada a Beto." }] };

const L02: Lesson = {
  id: "U27.L02",
  slug: "u27-l02",
  title: "Le di el libro a Juan",
  profile: "GR",
  minutes: "7–9",
  objective: "Use *le / les* together with *a* + person, as people usually do in Mexico.",
  version: "1",
  after: ["U27.L01"],
  activities: [
    {
      id: "U27.L02.a01",
      kind: "explain",
      step: 1,
      title: "Le… a Juan",
      concepts: ["G42", CARD.avisar, CARD.preguntar],
      blocks: [
        { kind: "text", text: "En español es normal decir el *le* **y también** la persona. No es repetir: es la forma de todos los días." },
        {
          kind: "examples",
          items: [
            { es: "Le di el libro a Juan.", en: "I gave Juan the book" },
            { es: "Les escribí a mis abuelos.", en: "plural: *les*" },
            { es: "Le pregunté a la maestra. · ¿Le dijiste a tu mamá?", en: "" },
            { es: "A mí no me avisaron.", en: "*a mí* + *me*: for emphasis" },
          ],
        },
        { kind: "note", text: "**In English:** Spanish usually says both *le* and the person: *le di el libro a Juan*. Without *le* (*di el libro a Juan*) it's correct but sounds formal or written. In everyday Mexican speech you'll also hear *le* for several people (*le di a mis papás*); in writing, *les*. *No le cuentes* (don't tell him) is a command you'll learn later: just recognise it." },
      ],
    },
    pick("U27.L02.a02", "G42", "*Completa*: *___ di el libro a Juan.*", ["Le", "Lo", "La"], 0, "*Le di el libro a Juan.*", { wrong: { 1: loForLe("*A Juan* = a quién: *le*."), 2: laForLe("*A Juan* = a quién: *le*.") } }),
    pick("U27.L02.a03", "G42", "*Completa*: *¿Ya ___ escribiste a tus abuelos?*", ["les", "los", "le"], 0, "*A tus abuelos*: *les*.", { wrong: { 1: loForLe("A quién: *les escribiste*."), 2: lePlural("Heard a lot in Mexico; in writing, for several people: *les*.") } }),
    bank("U27.L02.a11", "G42", "Add *le* or *les*: *___ mandé un mensaje a mis primos.*", ["Le", "Les", "Los"], 1, "To several people: *les*, even when *a mis primos* comes later.", { wrong: { 0: { feedback: "*mis primos* is plural: *les*.", tag: "le-plural" }, 2: { feedback: "*los* is for the thing; for the people you send it *to*, *les*.", tag: "oi-lo-por-le" } } }),
    write("U27.L02.a04", CARD.preguntar, "*Escribe* in Spanish: «I asked the teacher.» (a woman)", ["Le pregunté a la maestra", "Le pregunté a la profesora", "Le pregunté a la miss"], "*Le pregunté a la maestra.*", {
      accepted: [{ answer: "Pregunté a la maestra", ...leOmitted("Correct, but it sounds formal. Every day: *le pregunté a la maestra*.") }],
      wrong: [{ answer: "La pregunté a la maestra", ...laForLe("A quién: *le pregunté*.") }, { answer: "Lo pregunté a la maestra", ...loForLe("A quién: *le pregunté*.") }],
    }),
    write("U27.L02.a05", CARD.lesMande, "*Escribe* in Spanish: «I sent photos to my cousins.»", ["Les mandé fotos a mis primos", "Les mandé unas fotos a mis primos", "Les envié fotos a mis primos"], "*Les mandé fotos a mis primos.*", {
      accepted: [
        { answer: "Le mandé fotos a mis primos", ...lePlural("Very common in Mexican speech. In writing, for several people: *les mandé*.") },
        { answer: "Mandé fotos a mis primos", ...leOmitted("Correct, but it sounds formal. Every day: *les mandé fotos a mis primos*.") },
      ],
    }),
    write("U27.L02.a06", CARD.leDije, "*Escribe* in Spanish: «Did you tell Paty?» (*ya*)", ["¿Ya le dijiste a Paty?", "¿Le dijiste a Paty?"], "*¿Ya le dijiste a Paty?*", {
      wrong: [{ answer: "¿Ya la dijiste a Paty?", ...laForLe("A quién (*a Paty*): *le dijiste*.") }],
    }),
    write("U27.L02.a07", CARD.avisar, "*Escribe* in Spanish, with emphasis: «Nobody told me!» (*a mí*, *avisar*)", ["¡A mí nadie me avisó!", "¡A mí no me avisó nadie!", "¡A mí nadie me dijo!", "¡Nadie me avisó!", "¡A mí no me avisaron!"], "*¡A mí nadie me avisó!*", {
      wrong: [{ answer: "¡A mí nadie avisó!", feedback: "Con *a mí*, también *me*: *a mí nadie me avisó*.", tag: "a-mi-sin-me" }],
    }),
    own(
      "U27.L02.a08",
      "G42",
      "*Escribe* who you told, asked or let know something this week, with *le / les* + *a*: *Le pregunté a mi jefe si…*",
      "El lunes le pregunté a mi jefe por las vacaciones. Ayer les avisé a mis vecinos de la fiesta. Le conté a mi hermana lo de mi nuevo trabajo.",
      `^(?=(.*?(^|[ ¿¡,])les? ${W}( ${W}){0,6} (a|al) ${W}){2})${NO_LO_FOR_LE}${notCopy("El lunes le pregunté a mi jefe por las vacaciones. Ayer les avisé a mis vecinos de la fiesta. Le conté a mi hermana lo de mi nuevo trabajo.")}${PARA}$`,
      "What counts: two sentences or more with *le / les* … *a* + person.",
      { long: true },
    ),
    turn(
      "U27.L02.a09",
      "G42",
      "*Contesta* a Lupita: yes, you told Paty, and you'll let the others know.",
      "Sí, ya le dije a Paty. Ahorita les aviso a los demás.",
      `^(?=.*(^|[ ¿¡,])les? ${W}( ${W}){0,6} (a|al) ${W})${NO_LO_FOR_LE}${PARA}$`,
      "What counts: *le dije a Paty* / *les aviso a…*",
      { long: true, scene: PARTY },
    ),
    wrapup("U27.L02.a10", ["*Le / les* + *a* + person is the everyday form: *le di el libro a Juan, les escribí a mis abuelos*.", "*A mí me…* for emphasis."], ["Next: *me queda grande, me falta, me interesa*."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L03

const FITTING: Block = {
  kind: "dialogue",
  lines: [
    { who: "Carla, en el probador", es: "A ver… los pantalones me quedan largos y la blusa me queda perfecta." },
    { who: "Su amiga Vero", es: "¿Y la chamarra?" },
    { who: "Carla", es: "Me queda grande. Ni modo. ¡Ah, y me faltan cien pesos para el cinturón!" },
  ],
};
const VERO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Vero (por chat, con una foto)", es: line }] });

const L03: Lesson = {
  id: "U27.L03",
  slug: "u27-l03",
  title: "Me queda grande, me falta, me interesa",
  profile: "GR",
  minutes: "8–10",
  objective: "Use *quedar, faltar, interesar, importar* the way *gustar* works.",
  version: "1",
  after: ["U27.L02"],
  activities: [
    {
      id: "U27.L03.a01",
      kind: "explain",
      step: 1,
      title: "Como gustar",
      concepts: ["G42", "G15", "G26", CARD.quedar, CARD.faltar, CARD.interesar, CARD.importar, CARD.meFalta, CARD.meInteresa, CARD.noMeImporta, CARD.teQuedaBien],
      blocks: [
        { kind: "text", text: "Estos verbos funcionan como *gustar*: la cosa es el sujeto y la persona va con *me, te, le, nos, les*. El verbo va con la cosa: singular o plural." },
        {
          kind: "examples",
          items: [
            { es: "La camisa me queda grande. · Los zapatos me quedan chicos.", en: "the shirt is too big for me · the shoes are too small for me" },
            { es: "Nos falta pan. · Me faltan diez pesos.", en: "we need bread · I'm ten pesos short" },
            { es: "Le interesa la historia. · No me importa.", en: "she's interested in history · I don't care" },
            { es: "A mis papás les encanta bailar. · Me duelen los pies.", en: "my parents love dancing · my feet hurt" },
          ],
        },
        { kind: "note", text: "**In English:** these verbs work like *gustar*: the thing is the subject, the person is *me, te, le…*, and the verb agrees with the thing. ✗ *Yo falto pan* → *me falta pan*. ✗ *Me queda grandes los zapatos* → *me quedan grandes*. *Estoy interesado en…* is also correct. *Quedar* has other meanings (*quedar con alguien*, *¿dónde queda?*): just notice them." },
      ],
    },
    bank("U27.L03.a14", "G42", "*Me ___ grandes los pantalones.*", ["queda", "quedan", "quedo"], 1, "The verb agrees with the thing: *los pantalones* → *quedan*.", { wrong: { 0: { feedback: "It agrees with *los pantalones* (plural).", tag: "gustar-concordancia" } } }),
    read("U27.L03.a02", CARD.quedar, "*Lee* (soon: listen) *y contesta*: how do the trousers and the blouse fit Carla?", FITTING, ["(long|largo)", "(perfect|perfecta|well|bien|fine|fits)"], "The trousers are too long; the blouse fits perfectly.", "*Los pantalones me quedan largos y la blusa me queda perfecta.*"),
    read("U27.L03.a03", CARD.faltar, "*Lee y contesta*: what's the problem with the belt?", FITTING, ["(100|hundred|cien)"], "She's a hundred pesos short.", "*Me faltan cien pesos para el cinturón.*"),
    pick("U27.L03.a04", "G42", "*Completa*: *Me ___ chicos los zapatos.*", ["quedan", "queda"], 0, "*Los zapatos* (plural): *me quedan*.", { wrong: { 1: likeAgree("El verbo va con la cosa: *los zapatos me quedan*.") } }),
    write("U27.L03.a05", CARD.meFalta, "*Escribe* in Spanish: «We need bread.» (*faltar*)", ["Nos falta pan"], "*Nos falta pan.*", {
      wrong: [{ answer: "Faltamos pan", ...likeSubject("Como *gustar*: *nos falta pan*.") }, { answer: "Nosotros faltamos pan", ...likeSubject("Como *gustar*: *nos falta pan*.") }],
    }),
    write("U27.L03.a06", CARD.faltar, "*Escribe* in Spanish: «I'm ten pesos short.» (*faltar*)", ["Me faltan diez pesos", "Me faltan 10 pesos"], "*Me faltan diez pesos.*", {
      wrong: [{ answer: "Me falta diez pesos", ...likeAgree("*Diez pesos* (plural): *me faltan*.") }],
    }),
    write("U27.L03.a07", CARD.meInteresa, "*Escribe* in Spanish: «She's interested in history.» (*interesar*)", ["Le interesa la historia", "A ella le interesa la historia"], "*Le interesa la historia.*", {
      accepted: [{ answer: "Está interesada en la historia", feedback: "Correct. With *interesar*: *le interesa la historia*.", tag: "otra-forma" }],
      wrong: [{ answer: "Ella interesa la historia", ...likeSubject("Como *gustar*: *le interesa la historia*.") }],
    }),
    write("U27.L03.a08", CARD.noMeImporta, "*Escribe* in Spanish: «I don't care.» (*importar*)", ["No me importa"], "*No me importa.*", {
      wrong: [{ answer: "No me importo", feedback: "La cosa es el sujeto: *no me importa*.", tag: "como-gustar-sujeto" }],
    }),
    write("U27.L03.a09", "G42", "*Escribe* in Spanish: «My parents love dancing.» (*encantar*)", ["A mis papás les encanta bailar", "A mis padres les encanta bailar", "Mis papás aman bailar"], "*A mis papás les encanta bailar.*", {
      accepted: [{ answer: "A mis papás le encanta bailar", ...lePlural("Very common in Mexican speech. In writing: *les encanta*.") }],
      wrong: [{ answer: "A mis papás les encantan bailar", ...likeAgree("*Bailar* (one activity): *les encanta*.") }],
    }),
    own(
      "U27.L03.a10",
      "G42",
      "*Escribe*: something your home is missing, something that interests you, and something you don't care about.",
      "A mi casa le faltan cortinas. Me interesa mucho la cocina mexicana. No me importa la moda.",
      `^(?=.*${at("(me|nos|le) faltan?")})(?=.*${at("me interesan?")})(?=.*${at("no me importan?")})(?!.*${at("(falto|faltamos|intereso|importo)")})${notCopy("A mi casa le faltan cortinas. Me interesa mucho la cocina mexicana. No me importa la moda.")}${PARA}$`,
      "What counts: *me / nos falta…*, *me interesa…* and *no me importa…*",
      { long: true },
    ),
    turn(
      "U27.L03.a11",
      "G42",
      "*En el probador.* *Contesta* a Vero: how two things fit you.",
      "Los pantalones me quedan un poco largos, pero la chamarra me queda perfecta.",
      `^(?=(.*?${at("(me|te) quedan?")}){2})(?!.*${at("me queda( muy| un poco)? (grandes|chicos|largos|cortos|apretados|pequeños|flojos|perfectos)")})(?!.*${at("me quedan( muy| un poco)? (grande|chico|largo|corto|apretado|pequeño|flojo|perfecto|perfecta)")})${PARA}$`,
      "What counts: two things with *me queda / me quedan*, agreeing with each thing.",
      { long: true, scene: VERO("¡Qué bonito todo! ¿Cómo te quedan los pantalones y la chamarra?"), wrong: [{ answer: "Los pantalones me queda largos.", ...likeAgree("*Los pantalones* (plural): *me quedan largos*.") }] },
    ),
    turn("U27.L03.a12", "G42", "*Contesta*: say what you still need (*faltar*).", "Sí, me faltan unos zapatos para la boda.", `^(?=.*${at("(me|nos) faltan?")})(?!.*${at("(falto|faltamos)")})${PARA}$`, "What counts: *me falta / me faltan…*", { long: true, scene: VERO("¿Y te falta algo para la boda?") }),
    wrapup("U27.L03.a13", ["Like *gustar*: *me queda grande, me faltan diez pesos, le interesa, no me importa*.", "The verb agrees with the thing."], ["Next: *para mí, conmigo*."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L04

const CONCERT: Block = { kind: "dialogue", lines: [{ who: "Mau (por chat)", es: "¿Vienes conmigo al concierto el sábado? Ya compré un boleto para ti." }] };

const L04: Lesson = {
  id: "U27.L04",
  slug: "u27-l04",
  title: "Para mí, conmigo",
  profile: "GR",
  minutes: "6–8",
  objective: "Use pronouns after a preposition, including *conmigo* and *contigo*.",
  version: "1",
  after: ["U27.L03"],
  activities: [
    {
      id: "U27.L04.a01",
      kind: "explain",
      step: 1,
      title: "Después de para, de, sin, con",
      concepts: ["G50", CARD.vienesConmigo, CARD.cuentaConmigo, CARD.contigo, CARD.sin, CARD.segun],
      blocks: [
        { kind: "text", text: "Después de una preposición (*para, de, sin, con, a, por*) usa: *mí, ti, él, ella, usted, nosotros, ellos, ustedes*. Con *con*: *conmigo, contigo* (una palabra)." },
        {
          kind: "examples",
          items: [
            { es: "Este regalo es para ti. · Es para mí.", en: "*mí* has an accent mark (*mi casa* = my house); *ti* never does" },
            { es: "¿Vienes conmigo? — Sí, voy contigo.", en: "with me · with you" },
            { es: "con él · con ella · con usted", en: "" },
            { es: "No puedo vivir sin ti. · Hablamos de ella.", en: "" },
            { es: "según tú · entre tú y yo", en: "two exceptions: just recognise them" },
          ],
        },
        { kind: "note", text: "**In English:** after a preposition use *mí, ti, él, ella…*; with *con*, *conmigo* and *contigo*. ✗ *con mí*, ✗ *para yo*. *Para mí* (for me) has an accent mark; *mi* (my) doesn't. In the dictation, it counts." },
      ],
    },
    pick("U27.L04.a02", "G50", "*Completa*: *¿Vienes ___ al cine?*", ["conmigo", "con mí", "con yo"], 0, "*Conmigo.*", { wrong: { 1: withMe("Una palabra: *conmigo*."), 2: withMe("Una palabra: *conmigo*.") } }),
    pick("U27.L04.a03", "G50", "*Completa*: *Este pastel es para ___.* (you)", ["ti", "tú", "te"], 0, "*Para ti.*", { wrong: { 1: { feedback: "Después de *para*: *ti*.", tag: "pronombre-preposicion" }, 2: { feedback: "Después de *para*: *ti*.", tag: "pronombre-preposicion" } } }),
    bank("U27.L04.a12", "G50", "*¿Quieres ir al cine ___?* (with me)", ["con mí", "conmigo", "con yo"], 1, "With me is one word: *conmigo*."),
    write("U27.L04.a04", "G50", "*Escribe* in Spanish: «This is for you.» (*tú*)", ["Esto es para ti", "Este es para ti", "Es para ti"], "*Es para ti.*", {
      wrong: [{ answer: "Esto es para tú", feedback: "Después de *para*: *ti*.", tag: "pronombre-preposicion" }, { answer: "Esto es para tí", feedback: "*Ti* never has an accent mark.", tag: "ti-tilde" }],
    }),
    write("U27.L04.a05", CARD.vienesConmigo, "*Escribe* in Spanish: «Do you want to come with me?»", ["¿Quieres venir conmigo?", "¿Vienes conmigo?"], "*¿Quieres venir conmigo?*", { wrong: [{ answer: "¿Quieres venir con mí?", ...withMe("Una palabra: *conmigo*.") }] }),
    write("U27.L04.a06", CARD.contigo, "*Escribe* in Spanish: «I'll go with you.» (*tú*)", ["Voy contigo", "Yo voy contigo"], "*Voy contigo.*", { wrong: [{ answer: "Voy con ti", ...withMe("Una palabra: *contigo*.") }, { answer: "Voy con tú", ...withMe("Una palabra: *contigo*.") }] }),
    write("U27.L04.a07", CARD.sin, "*Escribe* in Spanish: «I can't live without you.»", ["No puedo vivir sin ti"], "*Sin ti.*", { wrong: [{ answer: "No puedo vivir sin tú", feedback: "Después de *sin*: *ti*.", tag: "pronombre-preposicion" }] }),
    strictAccents(
      dictation("U27.L04.a08", "G50", "My sister bought this for me.", ["Mi hermana compró esto para mí"], "*Mi hermana… para mí.*", {
        wrong: [{ answer: "Mi hermana compró esto para mi", feedback: "*Para mí* (me) has an accent mark; *mi* (my) doesn't.", tag: "mi-tilde" }],
      }),
      "Accent marks count here: *compró, para mí*.",
    ),
    own(
      "U27.L04.a09",
      "G50",
      "Two true sentences: one with *conmigo* and one with *contigo* (to a friend).",
      "Mi perro siempre duerme conmigo. Mañana voy contigo al mercado, ¿va?",
      `^(?=.*${at("conmigo")})(?=.*${at("contigo")})(?!.*${at("con (m[ií]|ti|t[uú]|yo)")})${notCopy("Mi perro siempre duerme conmigo. Mañana voy contigo al mercado, ¿va?")}${PARA}$`,
      "What counts: *conmigo* and *contigo*.",
      { long: true },
    ),
    turn(
      "U27.L04.a10",
      "G50",
      "*Contesta* a Mau: say yes (or no, with a reason) using *contigo* or *para mí*.",
      "¡Sí, voy contigo! Gracias por el boleto: es un regalo increíble para mí.",
      `^(?=.*${at("(contigo|(para|en|de|a|sin) m[ií]|conmigo)")})(?!.*${at("con (m[ií]|ti|t[uú]|yo)")})${PARA}$`,
      "What counts: *contigo* or *para mí*.",
      { long: true, scene: CONCERT, wrong: [{ answer: "¡Sí, voy con ti!", ...withMe("Una palabra: *contigo*.") }] },
    ),
    wrapup("U27.L04.a11", ["After a preposition: *para mí, para ti, sin ti, de ella*.", "*Conmigo, contigo*; *mí* with an accent mark, *ti* without."], ["Next: three siblings choose a present."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L05
// Mother's Day in Mexico is 10 May.

const SIBLINGS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · Ale", es: "Oigan, el 10 de mayo es el Día de las Madres. ¿Qué le regalamos a mamá este año? Yo digo que una blusa bonita." },
    { who: "Transcripción · Pepe", es: "¿Una blusa? Pero no sabemos su talla, y luego le queda grande y la tiene que cambiar. Mejor la invitamos a cenar." },
    { who: "Transcripción · Sara", es: "No, a mamá no le gusta salir en la noche: siempre dice que le duelen los pies. ¿Y si le compramos una planta para su jardín? Le encantan las plantas." },
    { who: "Transcripción · Ale", es: "¡Me convence! Y también le escribimos una carta. Ella guarda todas nuestras cartas desde que éramos niños." },
    { who: "Transcripción · Pepe", es: "Va. La planta cuesta seiscientos pesos: repartimos el costo entre los tres, doscientos cada uno." },
  ],
};

const L05: Lesson = {
  id: "U27.L05",
  slug: "u27-l05",
  title: "¿Qué le regalamos?",
  profile: "CO",
  minutes: "8–10",
  objective: "Follow three siblings choosing a present: for whom, the ideas, why they're turned down, and the decision.",
  version: "1",
  after: ["U27.L04"],
  activities: [
    {
      id: "U27.L05.a01",
      kind: "explain",
      step: 1,
      title: "Ideas y objeciones",
      concepts: [CARD.diaMadres, CARD.planta, CARD.convencer, CARD.repartir, CARD.sorpresa, CARD.regalo],
      blocks: [
        { kind: "text", text: "Lee (pronto: escucha) para saber para quién es el regalo, qué le gusta a esa persona, qué ideas hay y por qué no les convencen." },
        { kind: "examples", items: [{ es: "el Día de las Madres (10 de mayo) · convencer · repartir el costo", en: "Mother's Day (10 May in Mexico) · to convince · to split the cost" }] },
        { kind: "note", text: "**In English:** read (soon: listen) for who the present is for, what she likes, the ideas, and why they're turned down. In Mexico, Mother's Day is always 10 May." },
      ],
    },
    bank("U27.L05.a10", "G42", "Ideas and objections: *¿Una blusa? No sabemos su talla y ___ puede quedar grande.*", ["la", "le", "les"], 1, "Something fits *her*: *le queda*."),
    read("U27.L05.a02", CARD.diaMadres, "*Lee y contesta*: who is the present for, and when?", SIBLINGS, ["(mom|mum|mother|mama|madre)", "(10|ten|diez|may|mayo|mother)"], "For their mum, on 10 May (Mother's Day).", "*El 10 de mayo… ¿Qué le regalamos a mamá?*"),
    read("U27.L05.a03", "G42", "*Lee y contesta*: why not a blouse?", SIBLINGS, ["(size|talla|fit|big|grande)"], "They don't know her size; it might be too big.", "*No sabemos su talla, y luego le queda grande.*"),
    read("U27.L05.a04", "G42", "*Lee y contesta*: why not dinner out?", SIBLINGS, ["(night|noche|go out|salir|feet|pies|hurt|duel)"], "She doesn't like going out at night: her feet hurt.", "*A mamá no le gusta salir en la noche… le duelen los pies.*"),
    read("U27.L05.a05", CARD.planta, "*Lee y contesta*: what do they decide in the end?", SIBLINGS, ["(plant|planta)", "(letter|carta)"], "A plant for her garden and a letter.", "*Le compramos una planta… y también le escribimos una carta.*"),
    read("U27.L05.a06", "G42", "*Lee y contesta*: why do you think the letter is important to their mother?", SIBLINGS, ["(keep|guard|kept|all|todas|child|nin|kids|memor|recuer|love|special)"], "She keeps all their letters since they were children: they mean a lot to her.", "*Ella guarda todas nuestras cartas desde que éramos niños.*"),
    read("U27.L05.a07", CARD.repartir, "*Lee y contesta*: how much does each one pay?", SIBLINGS, ["(200|two hundred|doscientos)"], "200 pesos each (600 split three ways).", "*Repartimos el costo entre los tres, doscientos cada uno.*"),
    own(
      "U27.L05.a08",
      "G42",
      "*Escríbeles* a los hermanos another idea for their mum, with a reason.",
      "¿Y si le regalamos un curso de cocina? Le encanta cocinar y es en la mañana.",
      `^(?=.*${at(LE)})(?=.*${at("(porque|como|ya que|y|pues)")})${NO_LO_FOR_LE}${notCopy("¿Y si le regalamos un curso de cocina? Le encanta cocinar y es en la mañana.")}${PARA}$`,
      "What counts: *le regalamos / le compramos…* and a reason.",
      { long: true, scene: SIBLINGS },
    ),
    wrapup("U27.L05.a09", ["You followed *le* (mum) and *les* through a family decision.", "*Le encanta, le duelen los pies, le queda grande.*"], ["Next: choosing a present with your brother, and the card."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L06

const MOM: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Mamá", "Le encanta: cocinar, las plantas, la música de los 80", "No le gusta: los perfumes, salir de noche", "Talla: mediana", "Presupuesto: $800"],
  caption: "Your notes on what your mum likes",
};
const TONO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Toño, tu hermano (por chat)", es: line }] });

const L06: Lesson = {
  id: "U27.L06",
  slug: "u27-l06",
  title: "El regalo de mamá",
  profile: "ES",
  minutes: "12–15",
  objective: "Agree on a present with your brother and write the card.",
  version: "1",
  after: ["U27.L05"],
  activities: [
    {
      id: "U27.L06.a01",
      kind: "explain",
      step: 1,
      title: "Decidir y felicitar",
      concepts: ["G42", "G50", "G33", "P19", CARD.felicidades, CARD.teQuieroMucho],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Qué le regalamos? · ¿Le gusta…? · Mejor le compramos… porque…", en: "deciding" },
            { es: "Querida mamá: · Querido papá:", en: "*querida* for a woman" },
            { es: "¡Muchas felicidades! · Te queremos mucho. · Con cariño, · Un abrazo,", en: "" },
            { es: "¡Que te la pases muy bien!", en: "Have a great time! (Mexico; a set phrase: just recognise it)" },
          ],
        },
        { kind: "note", text: "**In English:** a card: an affectionate greeting (*Querida mamá:*), congratulations, a memory (preterite) and a simple wish (*Te queremos mucho*). With your brother, *tú*. Say it aloud too: speaking is practice for now." },
      ],
    },
    build("U27.L06.a02", "P19", "*Ordena* the card.", ["Querida tía Lupe:", "¡Muchas felicidades!", "Te compramos este libro porque sabemos que te encanta leer.", "Te queremos mucho. Un abrazo, Ana y Toño"], "Greeting, congratulations, the present and why, a wish and a goodbye."),
    turn(
      "U27.L06.a03",
      "G42",
      "*El regalo.* Look at your notes and suggest a present for your mum, with a reason.",
      "¿Qué tal si le compramos un libro de cocina? A mamá le encanta cocinar.",
      `^(?=.*${at(LE)})${NO_LO_FOR_LE}${PARA}$`,
      "What counts: *le compramos / le regalamos…*",
      { long: true, scene: MOM },
    ),
    turn(
      "U27.L06.a04",
      "G42",
      "Toño suggests something she doesn't like. Say no, and why, with a verb like *gustar* (not *gustar*).",
      "No, mejor no: a mamá no le encantan los perfumes, y siempre le duele la cabeza con el olor.",
      `^(?=.*${at(LIKE_GUSTAR)})${NO_LO_FOR_LE}${PARA}$`,
      "What counts: *le encanta, le interesa, le molesta, le duele…*",
      { long: true, scene: TONO("Mmm… ¿y si mejor le compramos un perfume?") },
    ),
    turn(
      "U27.L06.a05",
      "G33",
      "*Contesta*: compare the two ideas and decide.",
      "Las plantas son más baratas que el libro, pero el libro le va a gustar más. ¡Le compramos el libro!",
      `^(?=.*${at(COMPARE)})(?=.*${at(LE)})${NO_LO_FOR_LE}${PARA}$`,
      "What counts: a comparison (*más… que, mejor*) and a decision with *le*.",
      { long: true, scene: TONO("Va. ¿Y qué es mejor: el libro de cocina o unas plantas para su jardín?") },
    ),
    turn("U27.L06.a06", "G42", "*Contesta*: who writes the card and who buys the present?", "Yo le escribo la tarjeta y tú le compras el libro.", `^(?=.*${at(LE)})${NO_LO_FOR_LE}${PARA}$`, "What counts: *le escribo / le compras*.", { long: true, scene: TONO("Sale. ¿Y quién le escribe la tarjeta?") }),
    own(
      "U27.L06.a07",
      "P19",
      "*La tarjeta* (about 40–70 words) for your mum's birthday: greeting, congratulations, the present and why, a memory, a wish.",
      "Querida mamá: ¡Muchas felicidades! Te compramos este libro de cocina porque sabemos que te encanta cocinar. ¿Te acuerdas de los tamales que hicimos juntos en Navidad? Fueron los mejores. Gracias por todo. Te queremos mucho. Con cariño, Toño y Sam",
      `^${words(25)}(?=.*querid[oa])(?!.*querido mam[aá])(?=.*${at(`(te|le) ${W}`)})${notCopy("Querida mamá: ¡Muchas felicidades! Te compramos este libro de cocina porque sabemos que te encanta cocinar. ¿Te acuerdas de los tamales que hicimos juntos en Navidad? Fueron los mejores. Gracias por todo. Te queremos mucho. Con cariño, Toño y Sam")}${PARA}$`,
      "What counts: about 30 words, *Querida / Querido…*, and a pronoun for her (*te compramos, te queremos*).",
      { long: true, wrong: [{ answer: "Querido mamá: ¡Felicidades! Te queremos mucho y te compramos un libro porque te encanta leer. Un abrazo.", feedback: "For a woman: *Querida mamá*.", tag: "querido-concordancia" }] },
    ),
    wrapup("U27.L06.a08", ["*¿Qué le regalamos? Mejor le compramos… porque le encanta…*", "*Querida mamá: … Te queremos mucho.*"], ["Next: the Unit 27 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U27.L07

const COUPLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · Marco", es: "Ya tenemos casi todo para Navidad. A tu papá le compramos la cafetera, ¿verdad?" },
    { who: "Transcripción · Lucía", es: "Sí, porque la suya ya no sirve. Y a mis sobrinos les vamos a regalar un balón, porque les encanta el futbol. Nos falta el regalo de tu hermana." },
    { who: "Transcripción · Marco", es: "A ella le interesa la fotografía. ¿Le damos un álbum para sus fotos?" },
  ],
};
const GRANDMA: Block = {
  kind: "dialogue",
  lines: [{ who: "Carta de la abuela Toña a su nieta", es: "Querida Mariana: Te escribo desde el pueblo. Aquí todos te mandan saludos. Tu tío me trajo tu foto de la graduación y la puse en la sala: ¡qué orgullo! Te mando un rebozo que era de mi mamá: ahora es para ti. Cuídalo mucho. Te quiere, tu abuela Toña." }],
};

const L07: Lesson = {
  id: "U27.L07",
  slug: "u27-l07",
  title: "Comprobación de la Unidad 27",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 27: *me, te, le, nos, les*, verbs like *gustar*, and *para mí, conmigo*.",
  version: "1",
  after: ["U27.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U27.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas, sin pistas. Contesta lo que puedas: nada se bloquea, y lo que necesita más práctica vuelve en tus repasos." },
        { kind: "note", text: "**In English:** new situations, no hints. Nothing is locked; anything that needs more practice comes back in your reviews." },
      ],
    },
    read("U27.L07.a02", "G42", "*Lee* (soon: listen) *y contesta*: what are they giving the nephews, and why?", COUPLE, ["(ball|balon|football|soccer)", "(love|encanta|like|football|futbol|soccer)"], "A football, because they love football.", "*A mis sobrinos les vamos a regalar un balón, porque les encanta el futbol.*"),
    read("U27.L07.a03", "G42", "*Lee y contesta*: what do they want to give Marco's sister, and why?", COUPLE, ["(album|photo|foto)"], "A photo album: she's interested in photography.", "*A ella le interesa la fotografía. ¿Le damos un álbum…?*"),
    read("U27.L07.a04", "G42", "*Lee la carta y contesta*: what did the uncle bring the grandmother?", GRANDMA, ["(photo|foto|picture|graduat)"], "Mariana's graduation photo.", "*Tu tío me trajo tu foto de la graduación.*"),
    read("U27.L07.a05", "G42", "*Lee y contesta*: what is the grandmother sending Mariana, and whose was it?", GRANDMA, ["(rebozo|shawl|scarf)", "(mother|mom|mum|mama|great|bisabuela)"], "A rebozo (shawl) that was her own mother's.", "*Te mando un rebozo que era de mi mamá.*"),
    read("U27.L07.a06", "G42", "*Lee y contesta*: how does the grandmother feel about the photo? How do you know?", GRANDMA, ["(proud|orgull|happy|feliz|living room|sala|put)"], "Very proud: she put it in the living room.", "*La puse en la sala: ¡qué orgullo!*"),
    gap("U27.L07.a07", "G42", "A mi hermano ___ regalé una gorra.", ["le"], "A quién: *le regalé*.", { wrong: [{ answer: "lo", ...loForLe("A quién (*a mi hermano*): *le*.") }] }),
    gap("U27.L07.a08", "G41", "La gorra… ___ compré en el tianguis.", ["la"], "Qué cosa: *la compré*.", { wrong: [{ answer: "le", feedback: "*La gorra* es la cosa: *la compré*.", tag: "od-le-cosa" }, { answer: "lo", feedback: "*La gorra*: *la*.", tag: "od-genero" }] }),
    gap("U27.L07.a09", "G42", "¿Ya ___ escribiste a tus abuelos?", ["les"], "*A tus abuelos*: *les*.", { accepted: [{ answer: "le", ...lePlural("Common in Mexican speech; in writing, *les*.") }], wrong: [{ answer: "los", ...loForLe("A quién: *les escribiste*.") }] }),
    gap("U27.L07.a10", "G42", "A Sofía ___ encantan los chocolates.", ["le"], "*A Sofía le encantan.*", { wrong: [{ answer: "la", ...laForLe("Como *gustar*: *le encantan*.") }] }),
    gap("U27.L07.a11", "G42", "Me ___ dos sillas para la fiesta. (*faltar*)", ["faltan"], "*Dos sillas*: *me faltan*.", { wrong: [{ answer: "falta", ...likeAgree("*Dos sillas* (plural): *me faltan*.") }, { answer: "falto", ...likeSubject("Como *gustar*: *me faltan*.") }] }),
    gap("U27.L07.a12", "G50", "¿Quieres ir ___ al cine? (with me)", ["conmigo"], "*Conmigo.*", { wrong: [{ answer: "con mí", ...withMe("Una palabra: *conmigo*.") }] }),
    gap("U27.L07.a13", "G50", "Esta carta es para ___. (me)", ["mí"], "*Para mí*, with an accent mark.", { wrong: [{ answer: "mi", feedback: "*Para mí* (me) has an accent mark; *mi* = my.", tag: "mi-tilde" }, { answer: "yo", feedback: "Después de *para*: *mí*.", tag: "pronombre-preposicion" }] }),
    own(
      "U27.L07.a14",
      "G42",
      "A friend is moving into your building. *Escribe* a message (about 30–50 words): two things your flat is missing (*me falta…*), and what you're going to give your friend, and why.",
      "¡Hola, Iván! Mi depa todavía no está listo: me faltan cortinas y me falta una mesa para la cocina. Para tu depa nuevo te vamos a regalar una planta, porque a ti te encantan las plantas. ¡Bienvenido al edificio!",
      `^${words(18)}(?=.*${at("(me|nos) faltan?")})(?=.*${at(`((te|le) (vamos|voy|va) a ${W}|(vamos|voy) a ${W}(rte|rle)|(te|le) (regal|compr|llev|d)${W})`)})${NO_LO_FOR_LE}(?!.*${at("(falto|faltamos)")})${notCopy("¡Hola, Iván! Mi depa todavía no está listo: me faltan cortinas y me falta una mesa para la cocina. Para tu depa nuevo te vamos a regalar una planta, porque a ti te encantan las plantas. ¡Bienvenido al edificio!")}${PARA}$`,
      "What counts: *me falta(n)…* and a present for your friend with *te / le* (*te vamos a regalar…*).",
      { long: true },
    ),
    wrapup("U27.L07.a15", ["You used Unit 27 in new situations: *le / les* for whom, verbs like *gustar*, *para mí, conmigo*.", "Anything to reinforce comes back in your reviews."], ["Next: Unit 28, *Hazlo así*: commands."]),
  ],
};

export const UNIT_27: Unit = {
  id: "U27",
  slug: "u27",
  number: 27,
  level: "a2",
  course: "A2.3",
  title: "Le escribo, le doy",
  english: "I write to her, I give him",
  purpose:
    "Me, te, le, nos, les for to whom and for whom; le … a Juan, as people say it in Mexico; me queda, me falta, me interesa; para mí, conmigo, contigo. Gifts and favours, three siblings choosing a Mother's Day present, and your own card.",
  note: "Two pronouns together (te lo, se lo) are only recognised here; you'll practise them in B1. Le for several people (le di a mis papás) is common in Mexican speech and accepted with a note. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
