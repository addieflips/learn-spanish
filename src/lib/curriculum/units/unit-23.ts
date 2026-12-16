// Unit 23 — De viaje (Course A2.2, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §3, Unidad 23 (U23.L01–L09).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Travelling in Mexico (the central, the boleto redondo, the caseta), the
// rest of the preterite (G37): spelling changes in yo (llegué, busqué,
// empecé), -y- (leyó) and the -ir stem change (pidió, durmió); the weather in
// the past (hizo calor, llovió; C05-15), and hace / desde hace (G40). Then a
// travel blog from Oaxaca and telling your last trip at the sobremesa.
//
// A2.2 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Bus lines, hostels and hotels are made up
// («Autobuses del Sur», «Hostal La Ceiba»); prices are illustrative.
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, PRET, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_23_CONTENT_KEY = "sobremesa-lesson-content-u23";

const CARD = {
  autobus: "basico-transporte-y-direcciones-autobus",
  boleto: "basico-transporte-y-direcciones-boleto",
  carretera: "basico-transporte-y-direcciones-carretera",
  caseta: "medio-viajes-caseta",
  redondo: "medio-adjetivos-utiles-2-redondo",
  anden: "extra-tecnologia-viajes-y-emergencias-anden",
  autopista: "extra-tecnologia-viajes-y-emergencias-autopista",
  aeropuerto: "viaje-aeropuerto",
  vuelo: "viaje-vuelo",
  hotel: "basico-lugares-hotel",
  reservacion: "viaje-reservacion",
  habitacion: "medio-viajes-habitacion",
  cuarto: "ciudad-cuarto",
  maleta: "viaje-maleta",
  mochila: "basico-escuela-mochila",
  equipaje: "viaje-equipaje",
  viajar: "verbos-accion-viajar",
  quedarse: "basico-verbos-comunes-1-quedarse",
  pagarConTarjeta: "frases-puedo-puedes-puedo-pagar-con-tarjeta",
  cruzar: "extra-verbos-2-cruzar",
  creer: "basico-verbos-comunes-2-creer",
  sentirse: "basico-verbos-comunes-2-sentirse",
  pedir: "basico-verbos-comunes-2-pedir",
  servir: "verbos-servir",
  dormir: "verbos-dormir",
  morir: "basico-verbos-comunes-1-morir",
  lluvia: "tiempo-lluvia",
  calor: "basico-naturaleza-y-clima-calor",
  haceCalor: "basico-naturaleza-y-clima-hace-calor",
  haceFrio: "basico-naturaleza-y-clima-hace-frio",
  nublado: "frases-el-tiempo-y-el-clima-esta-nublado",
  humedo: "medio-adjetivos-utiles-2-humedo",
  seco: "basico-adjetivos-2-seco",
  llegueHace: "frases-medio-hace-llegue-hace-dos-semanas",
  haceTresAnos: "frases-medio-hace-hace-tres-anos-que-vivo-aqui",
  cuantoTiempo: "frases-medio-hace-cuanto-tiempo-hace-que-estudias-espanol",
  loConoci: "frases-medio-hace-lo-conoci-hace-mucho",
  recomendar: "medio-mas-verbos-3-recomendar",
  reservar: "extra-verbos-4-reservar",
  maletaPerdida: "frases-medio-de-viaje-se-perdio-mi-maleta-en-el-aeropuerto",
} as const;

export const UNIT_23_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const ortho = (feedback: string) => ({ feedback, tag: "ortografico-yo" });
const yVowels = (feedback: string) => ({ feedback, tag: "y-entre-vocales" });
const stemIr = (feedback: string) => ({ feedback, tag: "raiz-ir-preterito" });
const tooMuch = (feedback: string) => ({ feedback, tag: "cambio-de-mas" });
const weatherFue = (feedback: string) => ({ feedback, tag: "clima-fue" });
const haceFor = (feedback: string) => ({ feedback, tag: "hace-for" });

const ORTHO_YO = "(llegu[eé]|busqu[eé]|pagu[eé]|saqu[eé]|empec[eé]|almorc[eé]|cruc[eé]|toqu[eé]|jugu[eé]|expliqu[eé])";
const NO_ORTHO_SLIPS = `(?!.*${at("(lleg[eé]|busc[eé]|pag[eé]|sac[eé]|empez[eé]|almorz[eé]|cruz[eé]|toc[eé]|jug[eé]|explic[eé])")})`;
const STEM_IR = "(pidi[oó]|pidieron|durmi[oó]|durmieron|se sinti[oó]|se sintieron|sirvi[oó]|sirvieron|prefiri[oó]|prefirieron|sigui[oó]|siguieron|repiti[oó]|repitieron|se divirti[oó]|se divirtieron|muri[oó])";
const NO_STEM_SLIPS = `(?!.*${at("(pedi[oó]|pedieron|dormi[oó]|dormieron|senti[oó]|sentieron|servi[oó]|servieron|repeti[oó]|divirti[oó]|mori[oó]|pid[ií]|durm[ií]|piens[oó]|vuelvi[oó])")})`;
const WEATHER = "(hizo|llovi[oó]|estuvo|hubo|nev[oó]|granizó|granizo)";
const NO_WEATHER_SLIPS = `(?!.*${at("(fue|estuvo) (mucho |muy )?(calor|fr[ií]o|viento|sol)")})(?!.*${at("lluvi[oó]")})`;
const AMOUNT = "(un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|\\d+|unos|unas|muchos|muchas|mucho|poco)";
const NO_HACE_SLIPS = `(?!.*${at(`por ${AMOUNT} (años|anos|meses|semanas|días|dias)`)})(?!.*${at(`${AMOUNT} (años|anos|meses|semanas|días|dias) hace`)})`;

/** One preterite form (TS). */
const past = (id: string, concept: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*${verb}* (${english}) in the past, with *${person}*: *escribe* the form.`, [answer], explanation, { placeholder: "la forma", ...extra });

const LETTERS = "In a dictation, the spelling and the accent mark count: *llegué*, with *gu* and *é*.";
const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U23.L01

const TICKET: Block = {
  kind: "dialogue",
  lines: [
    { who: "Taquillera", es: "Buenas tardes. ¿A dónde va?" },
    { who: "Pasajero", es: "A Guanajuato. ¿A qué hora sale el próximo?" },
    { who: "Taquillera", es: "A las cinco y media, del andén 12. ¿Sencillo o redondo?" },
    { who: "Pasajero", es: "Redondo, por favor. Regreso el domingo." },
    { who: "Taquillera", es: "Son mil cuatrocientos pesos. ¿Ventanilla o pasillo?" },
  ],
};

const L01: Lesson = {
  id: "U23.L01",
  slug: "u23-l01",
  title: "Viajar: la central, el boleto, la caseta",
  profile: "PE",
  minutes: "9–11",
  objective: "Use the words for travelling between cities, staying somewhere and luggage in Mexico.",
  version: "1",
  after: ["U22.L07"],
  activities: [
    {
      id: "U23.L01.a01",
      kind: "explain",
      step: 1,
      title: "The bus station, the road, the hotel",
      concepts: [CARD.autobus, CARD.boleto, CARD.carretera, CARD.caseta, CARD.redondo, CARD.anden, CARD.autopista, CARD.aeropuerto, CARD.vuelo, CARD.hotel, CARD.reservacion, CARD.habitacion, CARD.cuarto, CARD.maleta, CARD.mochila, CARD.equipaje, CARD.viajar, CARD.quedarse],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "la central (de autobuses) · la taquilla · el andén · el asiento", en: "the bus station · the ticket office · the platform · the seat" },
            { es: "el boleto sencillo / redondo (de ida y vuelta)", en: "a one-way / return ticket (*redondo*: Mexico)" },
            { es: "la carretera · la autopista · la caseta", en: "the road · the motorway · the toll booth" },
            { es: "el hotel · el hostal · la reservación · la habitación / el cuarto", en: "*reservación* in Mexico; *reserva* elsewhere" },
            { es: "la maleta · la mochila · el equipaje · hacer la maleta", en: "to pack (also *empacar*)" },
            { es: "viajar · salir de · llegar a · quedarse en", en: "to stay in (a hotel, a city)" },
          ],
        },
        { kind: "note", text: "Long-distance buses are *autobuses* (people also say *camión*). In Mexico a *ticket* is a shop receipt, not a bus ticket: that's *el boleto*." },
      ],
    },
    read("U23.L01.a02", CARD.boleto, "*Lee y contesta*: where is he going, what time does the bus leave, and from which platform?", TICKET, ["guanajuato", "(5|cinco|five)", "12"], "Guanajuato, at 5:30, platform 12.", "*A las cinco y media, del andén 12.*"),
    read("U23.L01.a03", CARD.redondo, "*Lee y contesta*: what kind of ticket does he buy?", TICKET, ["(return|round|redondo|ida y vuelta|both ways|two way)"], "A return ticket (*redondo*).", "*Redondo* = return, round trip.", { not: "(one way|sencillo|single)" }),
    pick("U23.L01.a04", CARD.caseta, "On the motorway, *la caseta* is…", ["a toll booth", "a small house", "a bus seat"], 0, "*Pagamos tres casetas*: you pay tolls on Mexican motorways."),
    write("U23.L01.a05", CARD.boleto, "*Escribe* in Spanish: «a return ticket»", ["un boleto redondo", "un boleto de ida y vuelta"], "*Un boleto redondo* (Mexico) or *de ida y vuelta*.", { accepted: [{ answer: "un ticket redondo", feedback: "Understood, but in Mexico a *ticket* is a receipt: *un boleto*.", tag: "falso-amigo" }] }),
    write("U23.L01.a06", CARD.autobus, "*Escribe* in Spanish: «the bus station» (between cities)", ["la central de autobuses", "la central", "la terminal de autobuses"], "*La central (de autobuses).*", { accepted: [{ answer: "la estación de autobuses", feedback: "Understood. In Mexico: *la central (de autobuses)*.", tag: "variante-regional" }] }),
    write("U23.L01.a07", CARD.reservacion, "*Escribe* in Spanish: «a reservation»", ["una reservación"], "*Una reservación* (Mexico).", { accepted: [{ answer: "una reserva", feedback: "Correct, common outside Mexico. In Mexico: *una reservación*.", tag: "variante-regional" }] }),
    write("U23.L01.a08", CARD.maleta, "*Escribe* in Spanish: «to pack (your suitcase)»", ["hacer la maleta", "empacar"], "*Hacer la maleta* or *empacar*."),
    write("U23.L01.a09", CARD.quedarse, "*Escribe* in Spanish: «We're staying in a hostel.»", ["Nos quedamos en un hostal"], "*Quedarse en*.", { wrong: [{ answer: "Quedamos en un hostal", feedback: "*Quedarse* (to stay) keeps its pronoun: *nos quedamos*.", tag: "reflexivo-sin-pronombre" }] }),
    dictation("U23.L01.a10", CARD.boleto, "A return ticket to Guanajuato, please.", ["Un boleto redondo a Guanajuato, por favor", "Un boleto de ida y vuelta a Guanajuato, por favor"], "*Un boleto redondo a Guanajuato, por favor.*"),
    turn(
      "U23.L01.a11",
      CARD.boleto,
      "*En la taquilla.* Ask when the next bus to Puebla leaves, and buy a ticket.",
      "Buenas tardes. ¿A qué hora sale el próximo autobús a Puebla? Un boleto sencillo, por favor.",
      `^(?=.*¿)(?=.*(sale|salida))(?=.*boleto)${PARA}$`,
      "What counts: *¿A qué hora sale…?* and *un boleto (sencillo / redondo)*.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Taquillero", es: "Buenas tardes, Autobuses del Sur. ¿En qué le puedo ayudar?" }] } },
    ),
    wrapup("U23.L01.a12", ["*La central, la taquilla, el boleto redondo, la caseta, la reservación, quedarse en*.", "*Boleto*, not *ticket*, for travel."], ["Next: *llegué, busqué, empecé*."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L02

const L02: Lesson = {
  id: "U23.L02",
  slug: "u23-l02",
  title: "Llegué, busqué, empecé",
  profile: "GR",
  minutes: "8–10",
  objective: "Spell the *yo* preterite of verbs in *-car, -gar, -zar*.",
  version: "1",
  after: ["U23.L01"],
  activities: [
    {
      id: "U23.L02.a01",
      kind: "explain",
      step: 1,
      title: "Same sound, new letters",
      concepts: ["G37", "F38", CARD.pagarConTarjeta, CARD.cruzar],
      blocks: [
        { kind: "text", text: "The sound doesn't change; the spelling does, to keep the same sound before *-é*. Only the *yo* form changes." },
        {
          kind: "examples",
          items: [
            { es: "buscar → busqué (c → qu) · sacar → saqué · tocar → toqué · explicar → expliqué", en: "" },
            { es: "llegar → llegué (g → gu) · pagar → pagué · jugar → jugué", en: "" },
            { es: "empezar → empecé (z → c) · almorzar → almorcé · cruzar → crucé", en: "" },
            { es: "él buscó, llegó, empezó", en: "the other persons: no change" },
          ],
        },
        { kind: "note", text: "*Sacar fotos* = to take photos; *pagar con tarjeta / en efectivo* = by card / in cash. ✗ *llegé, buscé, empezé*. In a dictation, the letters count." },
      ],
    },
    pick("U23.L02.a02", "G37", "*Completa*: *Ayer ___ a Oaxaca a las seis.* (yo)", ["llegué", "llegé"], 0, "*G → gu*: *llegué*.", { wrong: { 1: ortho("*Ge* would sound like *he*: write *llegué* to keep the *g* sound.") } }),
    pick("U23.L02.a03", "G37", "*Completa*: *Mi hermano ___ a las ocho.*", ["llegó", "llegüó", "llegué"], 0, "Only *yo* changes: *llegó*.", { wrong: { 1: ortho("Only *yo* changes: *él llegó*."), 2: { feedback: "*Llegué* is *yo*. *Mi hermano llegó*.", tag: "persona-preterito" } } }),
    bank("U23.L02.a15", "G37", "Complete the table: *tocar* (yo) keeps the k sound before *é*:", ["tocé", "toqué", "toké"], 1, "*c* before *e* would sound like s, so it becomes *qu*: *toqué*.", { wrong: { 0: { feedback: "*cé* sounds like s. To keep the k sound: *qué*.", tag: "ortografia-c-qu" } } }),
    past("U23.L02.a04", "G37", "buscar", "to look for", "yo", "busqué", "*Busqué*.", { wrong: [{ answer: "buscé", ...ortho("*Ce* sounds like *se*: *busqué*.") }] }),
    past("U23.L02.a05", "G37", "pagar", "to pay", "yo", "pagué", "*Pagué*.", { wrong: [{ answer: "pagé", ...ortho("*Ge* sounds like *he*: *pagué*.") }] }),
    past("U23.L02.a06", "G37", "empezar", "to start", "yo", "empecé", "*Empecé*.", { wrong: [{ answer: "empezé", ...ortho("Before *e*, *z* becomes *c*: *empecé*.") }] }),
    past("U23.L02.a07", "G37", "sacar", "to take (photos)", "yo", "saqué", "*Saqué*.", { wrong: [{ answer: "sacé", ...ortho("*Saqué*.") }] }),
    past("U23.L02.a08", "G37", "almorzar", "to have lunch", "yo", "almorcé", "*Almorcé*: regular stem in the past (no *ue*).", { wrong: [{ answer: "almorzé", ...ortho("*Almorcé*.") }, { answer: "almuercé", ...tooMuch("No stem change in the past: *almorcé*.") }] }),
    past("U23.L02.a09", "G37", "jugar", "to play", "ella", "jugó", "*Jugó*: only *yo* changes (*jugué*).", { wrong: [{ answer: "jugüó", ...ortho("Only *yo* changes: *ella jugó*.") }] }),
    strictAccents(dictation("U23.L02.a10", "G37", "I arrived at six.", ["Llegué a las seis"], "*Llegué*.", { wrong: [{ answer: "Llegé a las seis", ...ortho("*Llegué*, with *gu*.") }] }), LETTERS),
    strictAccents(dictation("U23.L02.a11", "G37", "I paid by card.", ["Pagué con tarjeta"], "*Pagué con tarjeta.*", { wrong: [{ answer: "Pagé con tarjeta", ...ortho("*Pagué*, with *gu*.") }] }), LETTERS),
    strictAccents(dictation("U23.L02.a12", "G37", "I took a lot of photos.", ["Saqué muchas fotos", "Tomé muchas fotos"], "*Saqué muchas fotos.*", { wrong: [{ answer: "Sacé muchas fotos", ...ortho("*Saqué*, with *qu*.") }] }), LETTERS),
    own(
      "U23.L02.a13",
      "G37",
      "You've just arrived in a new city. *Escribe* four or five things you did, in *yo*.",
      "Llegué a Querétaro en la mañana. Busqué mi hotel, pagué con tarjeta y almorcé en el centro. En la tarde saqué fotos de los arcos.",
      `^(?=.*${at(ORTHO_YO)})${times(3, PRET)}${NO_ORTHO_SLIPS}${notCopy("Llegué a Querétaro en la mañana. Busqué mi hotel, pagué con tarjeta y almorcé en el centro. En la tarde saqué fotos de los arcos.")}${PARA}$`,
      "What counts: three past forms, with at least one *llegué, busqué, pagué, empecé…*",
      { long: true, wrong: [{ answer: "Llegé a la ciudad, buscé un hotel y pagé.", ...ortho("*Llegué, busqué, pagué*.") }] },
    ),
    wrapup("U23.L02.a14", ["*-car → qué, -gar → gué, -zar → cé*, only in *yo*.", "The sound stays the same; the letters change."], ["Next: *leyó, oyó, creyó*."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L03

const L03: Lesson = {
  id: "U23.L03",
  slug: "u23-l03",
  title: "Leyó, oyó, creyó",
  profile: "GR",
  minutes: "6–8",
  objective: "Write the third-person preterites with *-y-*.",
  version: "1",
  after: ["U23.L02"],
  activities: [
    {
      id: "U23.L03.a01",
      kind: "explain",
      step: 1,
      title: "I between vowels becomes y",
      concepts: ["G37", CARD.creer],
      blocks: [
        { kind: "text", text: "When the stem ends in a vowel, the *i* of *-ió* and *-ieron* becomes *y*, as in *leyendo*. The other forms keep *í* with an accent mark." },
        {
          kind: "examples",
          items: [
            { es: "leer: leí, leíste, leyó, leímos, leyeron", en: "" },
            { es: "oír → oyó, oyeron · creer → creyó · caerse → se cayó", en: "" },
            { es: "Mi hija leyó todo el libro en el autobús.", en: "" },
            { es: "Se me cayó el celular.", en: "I dropped my phone (a chunk: literally «it fell on me»)" },
          ],
        },
        { kind: "note", text: "✗ *leió, oió*." },
      ],
    },
    pick("U23.L03.a02", "G37", "*Completa*: *Mi hija ___ todo el libro en el autobús.*", ["leyó", "leió", "leó"], 0, "*Leyó*.", { wrong: { 1: yVowels("Between vowels, *i* becomes *y*: *leyó*."), 2: { feedback: "*-er* takes *-ió*, and between vowels *y*: *leyó*.", tag: "preterito-ar-en-er" } } }),
    bank("U23.L03.a11", "G37", "*Mis papás no me ___.* (*creer*)", ["creieron", "creyeron", "creeron"], 1, "An *i* between two vowels becomes *y*: *creyeron*."),
    past("U23.L03.a03", "G37", "leer", "to read", "ellos", "leyeron", "*Leyeron*.", { wrong: [{ answer: "leieron", ...yVowels("*Leyeron*.") }] }),
    past("U23.L03.a04", "G37", "oír", "to hear", "ustedes", "oyeron", "*Oyeron*.", { wrong: [{ answer: "oieron", ...yVowels("*Oyeron*.") }] }),
    past("U23.L03.a05", "G37", "creer", "to believe", "él", "creyó", "*Creyó*.", { wrong: [{ answer: "creió", ...yVowels("*Creyó*.") }] }),
    past("U23.L03.a06", "G37", "leer", "to read", "yo", "leí", "*Leí*: the *í* keeps its accent mark."),
    write("U23.L03.a07", "G37", "*Escribe* in Spanish, the Mexican way: «I dropped my phone.»", ["Se me cayó el celular", "Se me cayó mi celular"], "*Se me cayó el celular.*", { accepted: [{ answer: "Se me cayó el teléfono", feedback: "Correct. Everyday Mexican: *el celular*.", tag: "variante-regional" }], wrong: [{ answer: "Se me caió el celular", ...yVowels("*Cayó*.") }] }),
    write("U23.L03.a08", "G37", "*Escribe* in Spanish: «She didn't believe me.»", ["No me creyó", "Ella no me creyó"], "*No me creyó.*", { wrong: [{ answer: "No me creió", ...yVowels("*Creyó*.") }] }),
    own(
      "U23.L03.a09",
      "G37",
      "At the bus station you heard an announcement. *Escribe* what it said and what you did.",
      "Oí un anuncio: el autobús a Morelia salió del andén 3, no del 7. Corrí al andén 3 y llegué justo a tiempo. Otra señora no lo oyó y casi lo pierde.",
      `^(?=.*${at("(o[ií]|oy[oó]|oyeron|o[ií]mos|escuch[eé])")})${times(2, PRET)}(?!.*${at("(oi[oó]|lei[oó]|crei[oó])")})${notCopy("Oí un anuncio: el autobús a Morelia salió del andén 3, no del 7. Corrí al andén 3 y llegué justo a tiempo. Otra señora no lo oyó y casi lo pierde.")}${PARA}$`,
      "What counts: *oí / oyó* and two past forms.",
      { long: true },
    ),
    wrapup("U23.L03.a10", ["*Leyó, oyó, creyó, se cayó*: *y* between vowels.", "*Leí, leíste, leímos*: *í* with an accent mark."], ["Next: *pidió, durmió, se sintió*."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L04

const TRIP_PEOPLE: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Mamá · pidió enchiladas · durmió bien · se sintió feliz", "Papá · pidió cecina · durmió mal (calor) · se sintió cansado", "Los niños · pidieron quesadillas · durmieron en el carro · se divirtieron"],
  caption: "Notes from a family road trip",
};

const L04: Lesson = {
  id: "U23.L04",
  slug: "u23-l04",
  title: "Pidió, durmió, se sintió",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the stem change of *-ir* verbs in the third persons of the preterite.",
  version: "1",
  after: ["U23.L03"],
  activities: [
    {
      id: "U23.L04.a01",
      kind: "explain",
      step: 1,
      title: "The sandal",
      concepts: ["G37", CARD.pedir, CARD.servir, CARD.dormir, CARD.sentirse, CARD.morir],
      blocks: [
        { kind: "text", text: "In the preterite, only *-ir* verbs with a stem change keep a small change, and only in *él / ella / usted* and *ellos / ustedes*: a «sandal» (two forms), not the «boot» of the present." },
        {
          kind: "examples",
          items: [
            { es: "e → i: pedir → pidió, pidieron", en: "also *servir, repetir, seguir, preferir, sentirse, divertirse*" },
            { es: "o → u: dormir → durmió, durmieron", en: "also *morir → murió*" },
            { es: "yo pedí · nosotros nos divertimos", en: "no change" },
            { es: "pensó · volvió · entendió", en: "*-ar* and *-er* verbs: no change in the past" },
          ],
        },
        { kind: "note", text: "*El mesero nos sirvió rápido. Mi hijo durmió todo el viaje. Se sintió mal después de comer.* ✗ *pedió, dormió* · ✗ *pidí* · ✗ *piensó, vuelvió*." },
      ],
    },
    pick("U23.L04.a02", "G37", "*Completa*: *El mesero nos ___ rápido.*", ["sirvió", "servió"], 0, "*Servir*, *él*: *sirvió*.", { wrong: { 1: stemIr("*-ir* stem change in *él*: *sirvió*.") } }),
    pick("U23.L04.a03", "G37", "*Completa*: *Yo ___ tacos al pastor.*", ["pedí", "pidí"], 0, "*Yo pedí*: no change.", { wrong: { 1: stemIr("Only *él / ellos* change: *yo pedí*.") } }),
    pick("U23.L04.a04", "G37", "*Completa*: *Mi papá ___ tarde.* (*volver*)", ["volvió", "vuelvió"], 0, "*-er*: no change in the past: *volvió*.", { wrong: { 1: tooMuch("*-er* verbs don't change in the past: *volvió*.") } }),
    bank("U23.L04.a14", "G37", "Changes or not? *volver* in the past (*él*):", ["changes: vulvió", "doesn't change: volvió"], 1, "Only *-ir* verbs change in the past (*pidió, durmió*). *volver* is *-er*: *volvió*."),
    past("U23.L04.a05", "G37", "pedir", "to order, to ask for", "ellos", "pidieron", "*Pidieron*.", { wrong: [{ answer: "pedieron", ...stemIr("*Pidieron*.") }] }),
    past("U23.L04.a06", "G37", "dormir", "to sleep", "él", "durmió", "*Durmió*.", { wrong: [{ answer: "dormió", ...stemIr("*O → u*: *durmió*.") }, { answer: "duermió", ...tooMuch("Not *ue* in the past: *durmió*.") }] }),
    past("U23.L04.a07", "G37", "sentirse", "to feel", "ella", "se sintió", "*Se sintió*.", { wrong: [{ answer: "se sentió", ...stemIr("*Se sintió*.") }, { answer: "sintió", feedback: "Keep the pronoun: *se sintió*.", tag: "reflexivo-sin-pronombre" }] }),
    past("U23.L04.a08", "G37", "divertirse", "to have fun", "nosotros", "nos divertimos", "*Nos divertimos*: *nosotros* doesn't change.", { wrong: [{ answer: "nos divirtimos", ...tooMuch("*Nosotros* doesn't change: *nos divertimos*.") }] }),
    past("U23.L04.a09", "G37", "pensar", "to think", "él", "pensó", "*Pensó*: *-ar*, no change.", { wrong: [{ answer: "piensó", ...tooMuch("*-ar* verbs don't change in the past: *pensó*.") }] }),
    past("U23.L04.a10", "G37", "repetir", "to repeat", "ustedes", "repitieron", "*Repitieron*.", { wrong: [{ answer: "repetieron", ...stemIr("*Repitieron*.") }] }),
    own(
      "U23.L04.a11",
      "G37",
      "*Lee* the notes and *escribe* about two people: what they ordered, how they slept and felt.",
      "Mi mamá pidió enchiladas, durmió bien y se sintió feliz. Los niños pidieron quesadillas y durmieron en el carro.",
      `^${times(3, STEM_IR)}${NO_STEM_SLIPS}${notCopy("Mi mamá pidió enchiladas, durmió bien y se sintió feliz. Los niños pidieron quesadillas y durmieron en el carro.")}${PARA}$`,
      "What counts: three forms like *pidió, durmieron, se sintió*.",
      { long: true, scene: TRIP_PEOPLE, wrong: [{ answer: "Mi papá pedió cecina y dormió mal.", ...stemIr("*Pidió, durmió*.") }] },
    ),
    own(
      "U23.L04.a12",
      "G37",
      "*Escribe* a short review of a roadside restaurant: what you ordered, how they served you, how you felt.",
      "Pedimos cecina y quesadillas de flor de calabaza. Nos sirvieron muy rápido y el mesero repitió la orden para no equivocarse. Mi hijo se sintió un poco mal por el picante, pero todo estuvo riquísimo.",
      `^(?=.*${at("(ped[ií]|pedimos|pidi[oó]|pidieron)")})(?=.*${at("(nos |me |les |le )?(sirvi[oó]|sirvieron)")})${NO_STEM_SLIPS}${notCopy("Pedimos cecina y quesadillas de flor de calabaza. Nos sirvieron muy rápido y el mesero repitió la orden para no equivocarse. Mi hijo se sintió un poco mal por el picante, pero todo estuvo riquísimo.")}${PARA}$`,
      "What counts: *pedimos / pedí* and *nos sirvieron / nos sirvió*.",
      { long: true },
    ),
    wrapup("U23.L04.a13", ["*-ir* stem change in *él* and *ellos* only: *pidió, sirvieron, durmió, se sintió*.", "*-ar / -er*: no change in the past (*pensó, volvió*)."], ["Next: the weather in the past."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L05

const FORECAST: Block = {
  kind: "dialogue",
  lines: [
    { who: "Noticiero, el clima de ayer", es: "Ayer en Mérida hizo un calor horrible: treinta y ocho grados y muy húmedo. En la Ciudad de México llovió toda la tarde y en Monterrey estuvo nublado, pero no hizo frío. En Chihuahua hizo mucho viento y en el Nevado de Toluca nevó." },
  ],
};
const DIARY: Block = {
  kind: "sign",
  style: "street",
  lines: ["Viernes · Puerto Escondido · ☀ 33°", "Sábado · Oaxaca · lluvia en la tarde", "Domingo · Oaxaca · nublado, 12° en la noche"],
  caption: "Your travel diary",
};

const L05: Lesson = {
  id: "U23.L05",
  slug: "u23-l05",
  title: "¿Qué tiempo hizo?",
  profile: "PE",
  minutes: "7–9",
  objective: "Describe the weather of a past day or trip.",
  version: "1",
  after: ["U23.L04"],
  activities: [
    {
      id: "U23.L05.a01",
      kind: "explain",
      step: 1,
      title: "The same verbs, in the past",
      concepts: [CARD.lluvia, CARD.calor, CARD.haceCalor, CARD.haceFrio, CARD.nublado, CARD.humedo, CARD.seco],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hace calor → hizo calor", en: "" },
            { es: "llueve → llovió", en: "" },
            { es: "está nublado → estuvo nublado", en: "" },
            { es: "hay viento → hubo viento (also *hizo viento*)", en: "" },
            { es: "el pronóstico · húmedo · seco · nevó · granizó", en: "the forecast · humid · dry · it snowed · it hailed" },
          ],
        },
        { kind: "note", text: "For a whole trip: *Hizo mucho calor todos los días.* You'll also hear *hacía calor* (Unit 24, background in a story). ✗ *Fue calor / Estuvo calor* · ✗ *lluvió*." },
      ],
    },
    read("U23.L05.a02", "G35", "*Lee y contesta*: what was the weather like in Mérida yesterday?", FORECAST, ["(hot|calor|38|heat)"], "Horribly hot (38°) and very humid.", "*Hizo un calor horrible: treinta y ocho grados.*"),
    read("U23.L05.a03", "G35", "*Lee y contesta*: where did it rain, and when?", FORECAST, ["(mexico|cdmx|ciudad)", "(afternoon|tarde)"], "In Mexico City, all afternoon.", "*En la Ciudad de México llovió toda la tarde.*"),
    pick("U23.L05.a04", "G36", "*Completa*: *En Mérida ___ mucho calor.*", ["hizo", "fue", "estuvo"], 0, "Weather with *calor*: *hizo*.", { wrong: { 1: weatherFue("*Calor, frío, viento* go with *hacer*: *hizo calor*."), 2: weatherFue("*Estuvo* goes with an adjective (*estuvo nublado*). With *calor*: *hizo*.") } }),
    write("U23.L05.a05", "G35", "*Escribe* in Spanish: «It rained all afternoon.»", ["Llovió toda la tarde"], "*Llovió.*", { wrong: [{ answer: "Lluvió toda la tarde", feedback: "*Llover* → *llovió* (no *ue* in the past).", tag: "lluvio" }] }),
    write("U23.L05.a06", "G36", "*Escribe* in Spanish: «It was cloudy, but it wasn't cold.»", ["Estuvo nublado, pero no hizo frío"], "*Estuvo nublado, pero no hizo frío.*", { wrong: [{ answer: "Fue nublado, pero no fue frío", ...weatherFue("*Estuvo nublado*, *no hizo frío*.") }] }),
    dictation("U23.L05.a07", "G36", "It was very hot every day.", ["Hizo mucho calor todos los días"], "*Hizo mucho calor todos los días.*"),
    own(
      "U23.L05.a08",
      "G36",
      "*Lee* your diary and *escribe* the weather of the three days.",
      "El viernes en Puerto Escondido hizo mucho sol y calor. El sábado en Oaxaca llovió en la tarde. El domingo estuvo nublado y en la noche hizo frío.",
      `^${times(2, WEATHER)}${NO_WEATHER_SLIPS}${notCopy("El viernes en Puerto Escondido hizo mucho sol y calor. El sábado en Oaxaca llovió en la tarde. El domingo estuvo nublado y en la noche hizo frío.")}${PARA}$`,
      "What counts: *hizo, llovió, estuvo…* for at least two days.",
      { long: true, scene: DIARY, wrong: [{ answer: "El viernes fue calor y el sábado lluvió.", ...weatherFue("*Hizo calor, llovió*.") }] },
    ),
    own(
      "U23.L05.a09",
      "G36",
      "A friend travels next week to where you went. *Escribe*: what was the weather like, and what clothes should they take?",
      "En Oaxaca hizo calor en el día, pero en la noche hizo frío y llovió dos tardes. Lleva una chamarra ligera y un paraguas.",
      `^(?=.*${at(WEATHER)})(?=.*(lleva|trae|necesitas|te recomiendo|no olvides|empaca|pon))${NO_WEATHER_SLIPS}${notCopy("En Oaxaca hizo calor en el día, pero en la noche hizo frío y llovió dos tardes. Lleva una chamarra ligera y un paraguas.")}${PARA}$`,
      "What counts: the weather in the past, and what to take (*lleva…, te recomiendo…*).",
      { long: true },
    ),
    wrapup("U23.L05.a10", ["*Hizo calor / frío / viento · llovió · estuvo nublado · hubo viento*.", `Not *fue calor*. ${SPEAKING_NOTE}`], ["Next: *hace dos años*, *desde hace*."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L06

const SURVEY: Block = {
  kind: "sign",
  style: "street",
  lines: ["Escuela de idiomas · Encuesta", "1. ¿Cuándo empezó a estudiar español?", "2. ¿Desde cuándo vive en su ciudad actual?", "3. ¿Hace cuánto tiempo fue a un país hispanohablante?"],
  caption: "A language school survey",
};

const L06: Lesson = {
  id: "U23.L06",
  slug: "u23-l06",
  title: "Hace dos años; desde hace",
  profile: "GR",
  minutes: "8–10",
  objective: "Say how long ago something happened, and how long something has been going on.",
  version: "1",
  after: ["U23.L05"],
  activities: [
    {
      id: "U23.L06.a01",
      kind: "explain",
      step: 1,
      title: "Ago and for",
      concepts: ["G40", CARD.llegueHace, CARD.haceTresAnos, CARD.cuantoTiempo, CARD.loConoci],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Llegué hace dos años. · Fui a Cancún hace tres años.", en: "1) *ago*: preterite + *hace* + time" },
            { es: "Vivo aquí desde hace dos años. · Hace dos años que vivo aquí.", en: "2) *for* (still true): present + *desde hace*, or *hace … que* + present" },
            { es: "¿Cuánto tiempo hace que vives aquí? · ¿Desde cuándo vives aquí?", en: "asking" },
            { es: "Desde 2024.", en: "*desde* + a date" },
          ],
        },
        { kind: "note", text: "✗ *Vivo aquí por dos años* (English *for*) · ✗ *Llegué dos años hace* · ✗ *Viví aquí desde hace dos años* for something still true. *Llevo dos años viviendo aquí* is also common: you'll practise it later (B2)." },
      ],
    },
    pick("U23.L06.a02", "G40", "*Completa*: *Llegué a México ___ dos años.*", ["hace", "desde hace", "por"], 0, "*Ago*: *hace dos años*.", { wrong: { 1: haceFor("*Llegué* is finished: *hace dos años* (ago)."), 2: haceFor("Not *por*: *hace dos años*.") } }),
    pick("U23.L06.a03", "G40", "*Completa*: *Vivo aquí ___ dos años.*", ["desde hace", "hace", "por"], 0, "Still true: *desde hace*.", { wrong: { 1: haceFor("*Hace* alone means «ago». Still true now: *desde hace dos años*."), 2: haceFor("English *for* is *desde hace* here: *vivo aquí desde hace dos años*.") } }),
    write("U23.L06.a04", "G40", "*Escribe* in Spanish: «I went to Cancún three years ago.»", ["Fui a Cancún hace tres años", "Hace tres años fui a Cancún"], "*Hace tres años.*", { wrong: [{ answer: "Fui a Cancún tres años hace", feedback: "*Hace* goes first: *hace tres años*.", tag: "hace-orden" }] }),
    write("U23.L06.a05", "G40", "*Escribe* in Spanish: «I've been studying Spanish for six months.»", ["Estudio español desde hace seis meses", "Hace seis meses que estudio español"], "*Estudio español desde hace seis meses.*", {
      accepted: [{ answer: "Llevo seis meses estudiando español", feedback: "Correct and very natural. You'll practise *llevar* + *-ando* later.", tag: "llevar-gerundio" }],
      wrong: [{ answer: "Estudio español por seis meses", ...haceFor("English *for* + still true: *desde hace seis meses*.") }],
    }),
    write("U23.L06.a06", "G40", "*Escribe* in Spanish: «How long have you lived here?» (*tú*)", ["¿Cuánto tiempo hace que vives aquí?", "¿Desde cuándo vives aquí?", "¿Desde hace cuánto vives aquí?"], "*¿Cuánto tiempo hace que vives aquí?*", {
      accepted: [{ answer: "¿Cuánto tiempo llevas viviendo aquí?", feedback: "Correct and natural (*llevar*, later).", tag: "llevar-gerundio" }],
      wrong: [{ answer: "¿Por cuánto tiempo vives aquí?", ...haceFor("*¿Cuánto tiempo hace que vives aquí?*") }],
    }),
    write("U23.L06.a07", "G40", "*Escribe* in Spanish: «I met him a long time ago.»", ["Lo conocí hace mucho", "Lo conocí hace mucho tiempo", "Hace mucho que lo conocí"], "*Lo conocí hace mucho (tiempo).*"),
    own(
      "U23.L06.a08",
      "G40",
      "Your life: *escribe* two things and how long ago they happened, and two things you've been doing for a while.",
      "Me mudé a Guadalajara hace tres años. Conocí a mi esposa hace diez años. Trabajo en una escuela desde hace dos años y hace seis meses que aprendo a tocar la guitarra.",
      `^${times(2, `hace ${AMOUNT}`)}(?=.*${at(`(desde hace ${AMOUNT}|hace ${AMOUNT}( ${W}){0,2} que)`)})${NO_HACE_SLIPS}${notCopy("Me mudé a Guadalajara hace tres años. Conocí a mi esposa hace diez años. Trabajo en una escuela desde hace dos años y hace seis meses que aprendo a tocar la guitarra.")}${PARA}$`,
      "What counts: *hace* + time with the past, and *desde hace* (or *hace … que*) with the present.",
      { long: true, wrong: [{ answer: "Vivo en Guadalajara por tres años.", ...haceFor("*Desde hace tres años*.") }] },
    ),
    own(
      "U23.L06.a09",
      "G40",
      "*Contesta* the survey in two or three sentences.",
      "Empecé a estudiar español hace un año. Vivo en Toronto desde hace cinco años. Fui a México hace dos años, a Mérida.",
      `^(?=.*${at(`hace ${AMOUNT}`)})(?=.*${at(`(desde hace|desde) ${AMOUNT}|desde \\d{4}|hace ${AMOUNT}( ${W}){0,2} que`)})${NO_HACE_SLIPS}${notCopy("Empecé a estudiar español hace un año. Vivo en Toronto desde hace cinco años. Fui a México hace dos años, a Mérida.")}${PARA}$`,
      "What counts: *hace* + time, and *desde hace* or *desde* + a year.",
      { long: true, scene: SURVEY },
    ),
    wrapup("U23.L06.a10", ["*Llegué hace dos años* (ago).", "*Vivo aquí desde hace dos años / Hace dos años que vivo aquí* (for, still true).", "*¿Cuánto tiempo hace que…? ¿Desde cuándo…?*"], ["Next: a travel blog from Oaxaca."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L07

const BLOG: Block = {
  kind: "dialogue",
  lines: [
    { who: "Blog «Mochila y café» · Oaxaca en cuatro días", es: "En diciembre mi hermano Toño y yo fuimos cuatro días a Oaxaca. Salimos de la Ciudad de México en autobús de noche y llegamos a las seis de la mañana. Dormimos muy mal: el aire acondicionado estuvo fortísimo." },
    { who: "Día 1", es: "Nuestro hostal, el Hostal La Ceiba, estaba en el centro (*estaba* = was), a dos cuadras del zócalo. En la tarde comimos tlayudas en un mercado y nos perdimos entre los puestos: ¡tardamos una hora en encontrar la salida!" },
    { who: "Día 2", es: "Visitamos Monte Albán, la zona arqueológica. Subimos muchas escaleras y sacamos cien fotos. En la noche hizo mucho frío: no llevamos chamarra y compramos un suéter en el mercado." },
    { who: "Día 3", es: "Fuimos a San Bartolo Coyotepec y conocimos a doña Rosa, una artesana de barro negro. Nos explicó cómo trabaja el barro y le compramos un jarrón." },
    { who: "Día 4", es: "Comimos mole negro en casa de una familia que nos recomendó el hostal. ¡El mejor mole de mi vida!" },
    { who: "Nuestros consejos", es: "Lleven chamarra: en diciembre las noches son frías. Reserven el hostal antes, porque en temporada alta se llena. Y no se pierdan el mercado… o mejor, ¡piérdanse un rato!" },
  ],
};

const L07: Lesson = {
  id: "U23.L07",
  slug: "u23-l07",
  title: "Un blog de viaje: Oaxaca",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a travel blog post: the route, experiences, a problem, the opinion and the advice.",
  version: "1",
  after: ["U23.L06"],
  activities: [
    {
      id: "U23.L07.a01",
      kind: "explain",
      step: 1,
      title: "Facts and feelings",
      concepts: [CARD.recomendar, CARD.reservar],
      blocks: [
        { kind: "text", text: "Blogs mix facts and feelings. Look for the route (places and days), one problem, and the advice at the end." },
        {
          kind: "examples",
          items: [
            { es: "la tlayuda · el mole · el barro negro · la artesana", en: "a big crisp tortilla with toppings · a rich sauce · black clay pottery · a craftswoman" },
            { es: "la zona arqueológica", en: "an archaeological site" },
            { es: "perderse · nos perdimos", en: "to get lost (not «to lose something»)" },
            { es: "recomendar · reservar", en: "" },
          ],
        },
      ],
    },
    { ...build("U23.L07.a02", "G35", "*Lee* and put their trip in order.", ["Llegaron en autobús de noche.", "Comieron tlayudas en un mercado.", "Visitaron Monte Albán.", "Conocieron a una artesana de barro negro.", "Comieron mole negro con una familia."], "Day by day."), scene: BLOG },
    read("U23.L07.a03", "G35", "*Lee y contesta*: how did they travel, and how did they sleep?", BLOG, ["(bus|autobus)", "(bad|badly|mal|poor|not well|cold|aire)"], "By overnight bus; they slept badly (the air conditioning was very strong).", "*Salimos en autobús de noche… Dormimos muy mal.*"),
    read("U23.L07.a04", "G35", "*Lee y contesta*: what problem did they have in the market?", BLOG, ["(lost|perd|exit|salida|way out|hour|hora)"], "They got lost and took an hour to find the exit.", "*Nos perdimos entre los puestos: tardamos una hora en encontrar la salida.*"),
    read("U23.L07.a05", "G35", "*Lee y contesta*: who did they meet in San Bartolo Coyotepec?", BLOG, ["(rosa|artisan|craft|artesana|potter|clay|barro)"], "Doña Rosa, a black-clay craftswoman.", "*Conocimos a doña Rosa, una artesana de barro negro.*"),
    read("U23.L07.a06", "G36", "*Lee y contesta*: why do they recommend taking a jacket?", BLOG, ["(cold|frio|night|noche)"], "Because the nights are cold in December (they were cold without one).", "*En la noche hizo mucho frío: no llevamos chamarra.*"),
    read("U23.L07.a07", "G35", "*Lee y contesta*: what was the best food of the trip, for the writer?", BLOG, ["mole"], "The black mole on the last day.", "*¡El mejor mole de mi vida!*"),
    read("U23.L07.a08", "G35", "*Lee*: what does *nos perdimos* mean here?", BLOG, ["(got lost|lost our way|we were lost|get lost)"], "We got lost.", "*Perderse* = to get lost; *perder algo* = to lose something.", { activityType: "TM" }),
    own(
      "U23.L07.a09",
      "G35",
      "*Escribe* a comment on the blog: a question for them and a recommendation of your own.",
      "¡Qué buen viaje! ¿En qué mercado comieron las tlayudas? Yo les recomiendo ir a Hierve el Agua: es precioso.",
      `^(?=.*¿)(?=.*(recomiendo|recomiendan|recomendamos|vayan|visiten|prueben|no se pierdan|tienen que|deben))${notCopy("¡Qué buen viaje! ¿En qué mercado comieron las tlayudas? Yo les recomiendo ir a Hierve el Agua: es precioso.")}${PARA}$`,
      "What counts: a question and a recommendation (*les recomiendo…, vayan a…*).",
      { long: true, scene: BLOG },
    ),
    wrapup("U23.L07.a10", ["You followed a route day by day, found a problem and the advice.", "*Perderse* = to get lost."], ["Next: telling your last trip."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L08

const CARMEN = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Doña Carmen", es: line }] });
const DIEGO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Diego, su hijo", es: line }] });
const NO_TU = `(?!.*${at("(t[uú]|tienes|puedes|quieres|sabes|eres|fuiste|viajaste|te)")})`;

const L08: Lesson = {
  id: "U23.L08",
  slug: "u23-l08",
  title: "Mi último viaje",
  profile: "ES",
  minutes: "12–15",
  objective: "Tell a trip (real or imagined) and answer questions about it, with *usted* and *tú*.",
  version: "1",
  after: ["U23.L07"],
  activities: [
    {
      id: "U23.L08.a01",
      kind: "explain",
      step: 1,
      title: "A trip, step by step",
      concepts: ["G35", "G36", "G37", "G40"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Hace un año fui a Puerto Vallarta con mi pareja.", en: "when (*hace…*), where, who with" },
            { es: "Llegamos en avión y nos quedamos en un hotel pequeño.", en: "how you got there, where you stayed" },
            { es: "Hizo mucho calor. · Un día se me perdió la cartera.", en: "the weather, a problem" },
            { es: "Te recomiendo… / Le recomiendo…", en: "a recommendation (*tú / usted*)" },
          ],
        },
        { kind: "note", text: `*La sobremesa*: the long chat at the table after a meal. Here, your host family asks about your last trip: *usted* with doña Carmen, *tú* with her son Diego. ${SPEAKING_NOTE}` },
      ],
    },
    build("U23.L08.a02", "G35", "*Ordena* the notes of a trip story.", ["Hace un año fui a Puerto Vallarta.", "Llegamos en avión.", "Nos quedamos en un hotel pequeño.", "Hizo mucho calor.", "Les recomiendo el malecón."], "When, how, where, weather, advice."),
    turn("U23.L08.a03", "G40", "*En la sobremesa.* Doña Carmen asks. *Contesta*: when and where was your last trip, and who with?", "Hace dos meses fui a Guanajuato con unos amigos.", `^(?=.*${at(`hace ${AMOUNT}`)})${times(1, PRET)}${NO_HACE_SLIPS}${PARA}$`, "What counts: *hace* + time and a past form.", {
      long: true,
      scene: CARMEN("¿Y usted, cuál fue su último viaje?"),
      wrong: [{ answer: "Fui a Guanajuato por dos meses.", ...haceFor("When: *hace dos meses fui…*") }],
    }),
    turn("U23.L08.a04", "G37", "*Contesta* both questions.", "Llegamos en autobús y nos quedamos en un hostal muy bonito en el centro.", `^${times(2, PRET)}${PARA}$`, "What counts: two past forms (*llegué / llegamos, me quedé / nos quedamos*).", {
      long: true,
      scene: CARMEN("¡Qué bonito! ¿Y cómo llegaron? ¿Dónde se quedaron?"),
      wrong: [{ answer: "Llegé en autobús.", ...ortho("*Llegué*, with *gu*.") }],
    }),
    turn("U23.L08.a05", "G36", "*Contesta*: the weather, and one problem.", "Hizo mucho frío en la noche. Y un día mi amigo se sintió mal por la comida.", `^(?=.*${at(WEATHER)})${times(2, PRET)}${NO_WEATHER_SLIPS}${NO_STEM_SLIPS}${PARA}$`, "What counts: the weather (*hizo, llovió…*) and something that happened.", {
      long: true,
      scene: CARMEN("¿Y qué tal el clima? ¿Todo salió bien?"),
      wrong: [{ answer: "Fue frío y mi amigo se sentió mal.", ...weatherFue("*Hizo frío*; and *se sintió*.") }],
    }),
    turn("U23.L08.a06", "G35", "Ask doña Carmen something back, with *usted*.", "¿Y usted, ya conoce Guanajuato?", `^(?=.*¿)${NO_TU}${PARA}$`, "What counts: a question with *usted* (*¿Usted conoce…? ¿Ha ido…?*).", { long: true, scene: CARMEN("Ay, qué aventura. A mí me encanta viajar.") }),
    turn(
      "U23.L08.a07",
      "G35",
      "Diego wants to go there. Recommend something, with *tú*.",
      "¡Te recomiendo subir al Pípila al atardecer! Y lleva chamarra: en la noche hace frío.",
      `^(?=.*(te recomiendo|ve |visita|lleva|tienes que|no te pierdas|prueba|sube|reserva))${PARA}$`,
      "What counts: a recommendation with *tú* (*te recomiendo…, ve a…, lleva…*).",
      { long: true, scene: DIEGO("¡Yo quiero ir en vacaciones! ¿Qué me recomiendas?"), wrong: [{ answer: "Le recomiendo el Pípila.", feedback: "Diego is young and family: *tú*: *te recomiendo*.", tag: "tu-usted" }] },
    ),
    own(
      "U23.L08.a08",
      "G37",
      "*Escribe* your trip for a blog (about 70–100 words): when, where, how you got there, what you did, the weather, a problem and a tip.",
      "Hace un año fui a Puerto Vallarta con mi pareja. Llegamos en avión y nos quedamos en un hotel pequeño cerca del malecón. Hizo mucho calor todos los días. Nadamos en el mar, comimos pescado zarandeado y sacamos muchas fotos. Un día mi pareja se sintió mal por el sol. Les recomiendo llevar bloqueador y reservar antes.",
      `^${words(45)}${times(5, PRET)}(?=.*${at(WEATHER)})(?=.*${at(`hace ${AMOUNT}`)})${NO_ORTHO_SLIPS}${NO_STEM_SLIPS}${NO_WEATHER_SLIPS}${notCopy("Hace un año fui a Puerto Vallarta con mi pareja. Llegamos en avión y nos quedamos en un hotel pequeño cerca del malecón. Hizo mucho calor todos los días. Nadamos en el mar, comimos pescado zarandeado y sacamos muchas fotos. Un día mi pareja se sintió mal por el sol. Les recomiendo llevar bloqueador y reservar antes.")}${PARA}$`,
      "What counts: about 70 words, five past forms, the weather and *hace* + time.",
      { long: true },
    ),
    wrapup("U23.L08.a09", ["When (*hace…*), how, where, what, the weather, a problem, a tip.", "*Usted* with doña Carmen, *tú* with Diego."], ["Next: the Unit 23 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U23.L09

const COUPLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Paola", es: "¡Ya regresamos de Chiapas! Fuimos a San Cristóbal y al Cañón del Sumidero. En San Cristóbal hizo frío, pero en el cañón hizo un calor terrible." },
    { who: "Iván", es: "El problema fue el último día: se nos cayó una maleta del autobús y la buscamos dos horas. Al final un señor la encontró en la carretera." },
    { who: "Paola", es: "Les recomendamos ir en marzo, sin lluvias. ¡Y lleven poco equipaje!" },
  ],
};
const ANNOUNCEMENT: Block = {
  kind: "dialogue",
  lines: [{ who: "Anuncio en la central", es: "Atención, pasajeros de Autobuses del Sur con destino a Veracruz: la salida de las 14:30 se retrasó cuarenta minutos por una falla mecánica. Favor de esperar en el andén 8." }],
};
const REVIEW: Block = {
  kind: "dialogue",
  lines: [{ who: "Reseña · Hostal La Ceiba", es: "Me quedé tres noches. La habitación fue pequeña, pero limpia, y dormí muy bien. El desayuno me encantó. Lo malo: el wifi no funcionó dos días. Lo recomiendo por el precio y la ubicación." }],
};

const L09: Lesson = {
  id: "U23.L09",
  slug: "u23-l09",
  title: "Comprobación de la Unidad 23",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, in new situations, what you can do from Unit 23: travel words, the whole preterite, the weather in the past and *hace*.",
  version: "1",
  after: ["U23.L08"],
  spacedDays: 1,
  activities: [
    {
      id: "U23.L09.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "In the dictations, the spelling and the accent marks count." },
      ],
    },
    read("U23.L09.a02", "G36", "*Lee y contesta*: what was the weather like in San Cristóbal and in the canyon?", COUPLE, ["(cold|frio)", "(hot|calor|heat)"], "Cold in San Cristóbal, terribly hot in the canyon.", "*En San Cristóbal hizo frío… en el cañón hizo un calor terrible.*"),
    read("U23.L09.a03", "G37", "*Lee y contesta*: what problem did they have, and how did it end?", COUPLE, ["(suitcase|maleta|bag|luggage)", "(found|encontr|man|señor|senor)"], "A suitcase fell off the bus; a man found it on the road.", "*Se nos cayó una maleta… un señor la encontró.*"),
    read("U23.L09.a04", "G37", "*Lee y contesta*: what do they recommend?", COUPLE, ["(march|marzo|little luggage|poco equipaje|light|no rain|sin lluvia)"], "Going in March (no rain) and taking little luggage.", "*Les recomendamos ir en marzo… lleven poco equipaje.*"),
    read("U23.L09.a05", CARD.anden, "*Lee el anuncio y contesta*: what happened to the bus, and what should passengers do?", ANNOUNCEMENT, ["(late|delay|retras|40|forty|cuarenta)", "(wait|esper|8|platform|anden)"], "It's 40 minutes late (a mechanical fault); wait at platform 8.", "*Se retrasó cuarenta minutos… Favor de esperar en el andén 8.*"),
    read("U23.L09.a06", CARD.hotel, "*Lee la reseña y contesta*: what was good and what was bad?", REVIEW, ["(breakfast|desayuno|slept|dorm|clean|limpia|price|precio|location)", "(wifi|internet)"], "Good: clean room, slept well, breakfast, price and location. Bad: the wifi didn't work for two days.", "*Lo malo: el wifi no funcionó dos días.*"),
    strictAccents(dictation("U23.L09.a07", "G37", "I looked for the hotel.", ["Busqué el hotel"], "*Busqué*.", { wrong: [{ answer: "Buscé el hotel", ...ortho("*Busqué*, with *qu*.") }] }), LETTERS),
    strictAccents(dictation("U23.L09.a08", "G37", "I started at nine.", ["Empecé a las nueve"], "*Empecé*.", { wrong: [{ answer: "Empezé a las nueve", ...ortho("*Empecé*, with *c*.") }] }), LETTERS),
    strictAccents(dictation("U23.L09.a09", "G37", "The child slept in the car.", ["El niño durmió en el carro", "El niño se durmió en el carro"], "*Durmió*.", { wrong: [{ answer: "El niño dormió en el carro", ...stemIr("*O → u*: *durmió*.") }] }), "*Durmió* needs its accent mark."),
    strictAccents(dictation("U23.L09.a10", "G37", "She read the whole book.", ["Leyó todo el libro", "Ella leyó todo el libro"], "*Leyó*.", { wrong: [{ answer: "Leió todo el libro", ...yVowels("*Leyó*.") }] }), "*Leyó* needs its accent mark."),
    write("U23.L09.a11", "G40", "*Escribe* in Spanish: «I've lived in Querétaro for four years.»", ["Vivo en Querétaro desde hace cuatro años", "Hace cuatro años que vivo en Querétaro"], "*Desde hace cuatro años.*", {
      accepted: [{ answer: "Llevo cuatro años viviendo en Querétaro", feedback: "Correct and natural.", tag: "llevar-gerundio" }],
      wrong: [{ answer: "Vivo en Querétaro por cuatro años", ...haceFor("*Desde hace cuatro años*.") }],
    }),
    own(
      "U23.L09.a12",
      "G37",
      "*Un viaje que recuerdo* (about 70–100 words): when, where, the weather, what you did, a problem.",
      "Hace cinco años fui a Chihuahua en el tren con mi papá. Llegué muy cansado, pero el paisaje me encantó. Hizo frío todos los días. Visitamos las Barrancas del Cobre, sacamos fotos y comimos burritos. Un día mi papá se sintió mal por la altura y descansamos en el hotel. Fue un viaje muy especial.",
      `^${words(45)}${times(5, PRET)}(?=.*${at(WEATHER)})${NO_ORTHO_SLIPS}${NO_STEM_SLIPS}${NO_WEATHER_SLIPS}${NO_HACE_SLIPS}${notCopy("Hace cinco años fui a Chihuahua en el tren con mi papá. Llegué muy cansado, pero el paisaje me encantó. Hizo frío todos los días. Visitamos las Barrancas del Cobre, sacamos fotos y comimos burritos. Un día mi papá se sintió mal por la altura y descansamos en el hotel. Fue un viaje muy especial.")}${PARA}$`,
      "What counts: about 70 words, five past forms and the weather.",
      { long: true },
    ),
    wrapup("U23.L09.a13", ["You used Unit 23 in new situations: travel words, *llegué, pidió, durmió, leyó*, the weather in the past and *hace*.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 24, *Cuando era niño*: how things used to be."]),
  ],
};

export const UNIT_23: Unit = {
  id: "U23",
  slug: "u23",
  number: 23,
  level: "a2",
  course: "A2.2",
  title: "De viaje",
  english: "Travelling",
  purpose:
    "Travel in Mexico: the central, the boleto redondo, the caseta, the reservación. The rest of the preterite: llegué, busqué, empecé; leyó; pidió, durmió. The weather in the past, hace dos años and desde hace, a travel blog from Oaxaca, and telling your last trip at the sobremesa.",
  note: "Bus lines and hostels are made up; prices are illustrative. In the dictations, spelling and accent marks count. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09],
};
