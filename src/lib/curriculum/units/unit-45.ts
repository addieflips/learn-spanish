// Unit 45 — No lo hagas (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 45 (U45.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Negative commands as *no* + subjunctive for *tú, usted, ustedes* (G62),
// two object pronouns together with *le/les → se* (G63), and where pronouns
// go in commands, with the accent mark (F23; accents count in L03, in the
// dictations and in the check, M5). Mexican usage [V]: *se los dije* for
// *se lo dije a ustedes* is understood and accepted, never a serious error
// (§11.2, CA2-14); *el portero, el tinaco, la alberca*. Infinitives on
// impersonal signs (*no tirar basura*) are accepted with a note. B1 language
// (CB1-3); open writing checked by target elements, rubric pending (CB1-9).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents } from "./a2";
import { DOUBLE, NO_ATTACHED_NEG, NO_LE_LO, NO_TILDE_MISSING, VALUE, doubles, negCmds, negCmdsUds, withSubj } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_45_CONTENT_KEY = "sobremesa-lesson-content-u45";

const CARD = {
  noTePreocupes: "basico-palabras-de-cortesia-no-te-preocupes",
  noToques: "frases-medio-mandatos-no-toques-la-estufa-esta-caliente",
  noLeDigas: "frases-medio-mandatos-no-le-digas-a-nadie",
  noLlegues: "frases-medio-mandatos-no-llegues-tarde",
  tocar: "basico-verbos-comunes-1-tocar",
  tirar: "verbos-accion-tirar",
  estacionar: "basico-verbos-comunes-3-estacionar",
  prestar: "basico-verbos-comunes-2-prestar",
  devolver: "basico-verbos-comunes-2-devolver",
  regalar: "basico-verbos-comunes-3-regalar",
  seLoDi: "frases-medio-pronombres-de-objeto-se-lo-di-a-mi-jefe",
  meLoPrestas: "frases-medio-pronombres-de-objeto-me-lo-prestas",
  teLoExplico: "frases-medio-pronombres-de-objeto-te-lo-explico-otra-vez",
  compraselo: "frases-medio-pronombres-de-objeto-compraselo-le-va-a-encantar",
  prender: "verbos-accion-prender",
  apagar: "verbos-accion-apagar",
  tinaco: "basico-la-casa-tinaco",
  alberca: "extra-naturaleza-ciencia-y-lugares-1-alberca",
};

// ---------------------------------------------------------------------------
// Feedback

const negAff = (answer: string, form: string) => ({
  answer,
  feedback: `That's the affirmative. Negative commands are *no* + subjunctive: *${form}*.`,
  tag: "negativo-con-afirmativo",
});
const negInd = (answer: string, form: string) => ({
  answer,
  feedback: `That's the indicative (a statement). Negative command: *no* + subjunctive, *${form}*.`,
  tag: "negativo-indicativo",
});
const leLo = (answer: string, fix: string) => ({
  answer,
  feedback: `Before *lo, la, los, las*, *le* and *les* become *se*: *${fix}*.`,
  tag: "le-lo",
});
const order = (answer: string, fix: string) => ({ answer, feedback: `First **to whom**, then **what**: *${fix}*.`, tag: "orden-pronombres" });
const attachedNeg = (answer: string, fix: string) => ({
  answer,
  feedback: `In a negative command the pronouns go **before** the verb: *${fix}*.`,
  tag: "pronombre-pegado-negativo",
});
const beforeAff = (answer: string, fix: string) => ({
  answer,
  feedback: `That's a statement. An affirmative command takes the pronouns **at the end**: *${fix}*.`,
  tag: "pronombre-antes-afirmativo",
});
const TILDE = "With the pronouns attached, the stress stays where it was, so it needs an accent mark.";

// ---------------------------------------------------------------------------
// U45.L01

const CDMX_TIPS = "No saques el celular en el metro lleno. No te subas a un taxi de la calle en la noche. No comas mariscos en un puesto al sol. No cambies dinero en el aeropuerto. Y no olvides la chamarra: en la noche hace frío.";
const NO_NEG_AFF = `(?!.*${at("no ((te|le|lo|la|se|me) )*(haz|pon|sal|di|habla|come|toca|saca|olvida|cambia)")})`;

const L01: Lesson = {
  id: "U45.L01",
  slug: "u45-l01",
  title: "No hables, no comas",
  profile: "GR",
  minutes: "9–11",
  objective: "Form negative commands for tú, usted and ustedes: no + subjunctive.",
  version: "1",
  after: ["U44.L05"],
  activities: [
    {
      id: "U45.L01.a01",
      kind: "explain",
      step: 2,
      title: "No + subjuntivo",
      concepts: ["G62"],
      blocks: [
        { kind: "text", text: "El mandato negativo es *no* + subjuntivo, para todas las personas: *no **hables*** (tú), *no **hable*** (usted), *no **hablen*** (ustedes). Cuidado con *tú*: en afirmativo es *habla*, en negativo *no hables*." },
        {
          kind: "examples",
          items: [
            { es: "habla → no hables · come → no comas", en: "tú" },
            { es: "ve → no vayas · haz → no hagas · di → no digas · pon → no pongas", en: "the short tú commands" },
            { es: "Señora, no se levante, yo se lo traigo.", en: "usted" },
            { es: "No hagan ruido, el bebé está dormido.", en: "ustedes" },
          ],
        },
        { kind: "note", text: "**In English:** negative commands = *no* + subjunctive, for everyone. Signs often use the infinitive (*No tirar basura*): that's fine on a sign, but to a person you say *no tires*." },
      ],
    },
    write("U45.L01.a02", "G62", "*Transforma* (tú): «Habla.» → «No ___.»", ["hables"], "*Habla → no hables.*", { activityType: "GU", placeholder: "el verbo", wrong: [negAff("habla", "no hables")] }),
    pick("U45.L01.a03", "G62", "«Ve sola en la noche.» En negativo:", ["No vayas sola en la noche.", "No ve sola en la noche."], 0, "*Ve → no vayas*: the subjunctive of *ir*.", {
      wrong: { 1: { feedback: "*Ve* is the affirmative. Negative: *no vayas*.", tag: "negativo-con-afirmativo" } },
    }),
    write("U45.L01.a04", "G62", "*Transforma* (tú): «Haz ruido.» → «No ___ ruido.»", ["hagas"], "*Haz → no hagas.*", { placeholder: "el verbo", wrong: [negAff("haz", "no hagas"), negInd("haces", "no hagas")] }),
    write("U45.L01.a05", CARD.noLeDigas, "*Transforma* (tú): «Dile.» → «No le ___.»", ["digas"], "*Di → no digas.*", { placeholder: "el verbo", wrong: [negAff("di", "no le digas"), negInd("dices", "no le digas")] }),
    write("U45.L01.a06", "G62", "*Completa* (usted): «Señora, no se ___ (levantar), yo se lo traigo.»", ["levante"], "*Usted*: *no se levante*.", { placeholder: "el verbo", wrong: [negInd("levanta", "no se levante")] }),
    write("U45.L01.a07", CARD.tocar, "*Completa* (ustedes): «No ___ (tocar) eso, está caliente.»", ["toquen"], "*Toquen*: *c → qu* before *e*.", {
      placeholder: "el verbo",
      wrong: [negInd("tocan", "no toquen"), { answer: "tocen", feedback: "Keep the *k* sound: *toquen*.", tag: "subjuntivo-ortografia" }],
    }),
    write("U45.L01.a08", CARD.noTePreocupes, "*Completa* (tú): «No te ___ (preocupar).»", ["preocupes"], "*No te preocupes.*", { placeholder: "el verbo", wrong: [negInd("preocupas", "no te preocupes")] }),
    write("U45.L01.a09", CARD.tirar, "*Letrero* en un parque, para la gente (ustedes): «___ basura.» (don't throw)", ["No tiren"], "*No tiren basura.*", {
      placeholder: "dos palabras",
      accepted: [{ answer: "No tirar", feedback: "Right for a sign: the infinitive is impersonal. Speaking to people: *no tiren basura*." }],
      wrong: [negInd("No tiran", "no tiren")],
    }),
    write("U45.L01.a10", CARD.estacionar, "*Letrero* en una cochera (usted): «No se ___ (estacionar) aquí.»", ["estacione"], "*No se estacione.*", { placeholder: "el verbo", wrong: [negInd("estaciona", "no se estacione")] }),
    write("U45.L01.a11", "G62", "*Completa* (tú): «No ___ (poner) los pies en el sillón.»", ["pongas"], "*Pon → no pongas.*", { placeholder: "el verbo", wrong: [negAff("pon", "no pongas"), negInd("pones", "no pongas")] }),
    strictAccents(dictation("U45.L01.a12", CARD.noTePreocupes, "Don't worry, everything is fine. (to a friend)", ["No te preocupes, todo está bien", "No te preocupes. Todo está bien"], "*No te preocupes, todo está bien.*"), "Accents count in dictations: *está*.", "tilde"),
    strictAccents(dictation("U45.L01.a13", CARD.noToques, "Don't touch the stove, it's hot. (to a child)", ["No toques la estufa, está caliente", "No toques la estufa. Está caliente"], "*No toques la estufa, está caliente.*"), "Accents count in dictations: *está*.", "tilde"),
    own(
      "U45.L01.a14",
      "G62",
      "Un amigo viaja por primera vez a la Ciudad de México. *Escribe* cinco consejos en negativo (tú).",
      CDMX_TIPS,
      `^${negCmds(5)}${NO_NEG_AFF}${notCopy(CDMX_TIPS)}${PARA}$`,
      "What counts: five negative commands with *tú* (*no saques…, no te subas…*).",
      { long: true },
    ),
    wrapup(
      "U45.L01.a15",
      ["Negative commands: *no* + subjunctive (*no hables, no hable, no hablen*).", "*Ve → no vayas, haz → no hagas, di → no digas, pon → no pongas.*"],
      ["Next: two pronouns together, *se lo doy*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U45.L02

const PARTY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Fiesta de la abuela · Fer", es: "¿Quién consigue las tortillas? ¿Y quién le lleva el pastel a la abuela? Ah, y necesitamos pedirle las sillas a don Beto." },
  ],
};
const PARTY_REPLY = "¡Yo! Las tortillas se las pido a doña Chayo, que tiene tortillería. El pastel yo se lo llevo a la abuela el sábado temprano. Y las sillas se las pide Mau a don Beto, ¿no?";

const L02: Lesson = {
  id: "U45.L02",
  slug: "u45-l02",
  title: "Se lo doy",
  profile: "GR",
  minutes: "10–12",
  objective: "Use two object pronouns together: to whom first, then what, and le/les → se.",
  version: "1",
  after: ["U45.L01"],
  activities: [
    {
      id: "U45.L02.a01",
      kind: "explain",
      step: 2,
      title: "Primero a quién, después qué",
      concepts: ["G63"],
      blocks: [
        { kind: "text", text: "Orden: primero **a quién** (*me, te, se, nos*), después **qué** (*lo, la, los, las*): *¿Me das el libro? —Sí, te **lo** doy.* Cuando *le* o *les* va antes de *lo, la, los, las*, cambia a ***se***: ~~*le lo doy*~~ → ***se lo** doy*." },
        {
          kind: "examples",
          items: [
            { es: "¿Me prestas tu pluma? —Sí, te la presto.", en: "" },
            { es: "El mesero nos trajo la cuenta → Nos la trajo.", en: "" },
            { es: "¿Le mandaste las fotos a Hana? —Sí, se las mandé ayer.", en: "*las* = the photos" },
            { es: "Se lo dije a ustedes. · Ya se los había dicho.", en: "*se los* for «to you all» is very common in Mexico [V]" },
          ],
        },
        { kind: "note", text: "**In English:** *se* can mean to him, her, you or them: add *a él, a ella, a usted, a ustedes* if it isn't clear. *Lo / la / los / las* agree with the **thing**, not the person." },
      ],
    },
    pick("U45.L02.a02", CARD.seLoDi, "«Le doy el libro a Ana.» Con dos pronombres:", ["Se lo doy.", "Le lo doy."], 0, "*Le + lo → se lo.*", { wrong: { 1: { feedback: "*Le lo* never happens: *se lo doy*.", tag: "le-lo" } } }),
    write("U45.L02.a03", CARD.meLoPrestas, "*Sustituye*: «¿Me prestas tu pluma? —Sí, te ___ presto.»", ["la"], "*La pluma → la.*", { activityType: "GU", placeholder: "el pronombre" }),
    write("U45.L02.a04", "G63", "*Sustituye*: «El mesero nos trajo la cuenta.» → «Nos ___ trajo.»", ["la"], "*La cuenta → la.*", { activityType: "GU", placeholder: "el pronombre" }),
    write("U45.L02.a05", "G63", "*Completa*: «¿Le mandaste las fotos a Hana? —Sí, ___ mandé ayer.»", ["se las"], "*Le + las → se las.*", {
      placeholder: "dos pronombres",
      wrong: [leLo("le las", "se las"), { answer: "se lo", feedback: "*Las fotos*: the pronoun agrees with the thing, *se las*.", tag: "doble-concordancia" }],
    }),
    write("U45.L02.a06", CARD.devolver, "*Contesta*: «¿Le devolviste el dinero a tu hermano? —Sí, ___.»", ["se lo devolví"], "*Se lo devolví.*", {
      placeholder: "con dos pronombres",
      wrong: [leLo("le lo devolví", "se lo devolví"), order("lo le devolví", "se lo devolví"), order("lo se devolví", "se lo devolví")],
    }),
    write("U45.L02.a07", CARD.prestar, "*Contesta*: «¿Me prestas tu coche? —Sí, ___.»", ["te lo presto"], "*Te lo presto.*", { placeholder: "con dos pronombres", wrong: [order("lo te presto", "te lo presto")] }),
    write("U45.L02.a08", CARD.teLoExplico, "*Contesta*: «¿Les explicaste la tarea a los niños? —Sí, ___.»", ["se la expliqué"], "*Les + la → se la.*", {
      placeholder: "con dos pronombres",
      accepted: [{ answer: "se las expliqué", feedback: "Very common in Mexico [V] (the plural shows *to them*). The standard form is *se la expliqué*: *la* = the homework." }],
      wrong: [leLo("les la expliqué", "se la expliqué")],
    }),
    write("U45.L02.a09", "G63", "*Completa*: «¿Nos trajeron los menús? —Sí, ya ___ trajeron.»", ["nos los"], "*Nos los trajeron.*", { placeholder: "dos pronombres", wrong: [order("los nos", "nos los")] }),
    pick("U45.L02.a10", "G63", "La maestra a sus alumnos, sobre el examen: «Ya se los dije ayer.» Quiere decir…", ["I already told you all about it yesterday.", "I already told you about the exams yesterday."], 0, "Mexican *se los* [V]: *los* marks «you all», the thing is *it* (the exam).", {
      wrong: { 1: { feedback: "It's one exam: in Mexico *se los dije* often means *se lo dije a ustedes* [V]." } },
    }),
    write("U45.L02.a11", "G41", "*Repaso*: «¿Compraste el pan? —Sí, ya ___ compré.»", ["lo"], "One pronoun: *lo compré*.", { placeholder: "el pronombre" }),
    turn(
      "U45.L02.a12",
      CARD.seLoDi,
      "*Contesta* en el chat: ¿quién consigue qué? Usa dos pronombres juntos al menos dos veces.",
      PARTY_REPLY,
      `^${doubles(2)}${NO_LE_LO}${notCopy(PARTY_REPLY)}${PARA}$`,
      "What counts: two double pronouns (*se las pido a…, se lo llevo…*) and *se*, never *le lo*.",
      { long: true, scene: PARTY },
    ),
    wrapup(
      "U45.L02.a13",
      ["To whom, then what: *te lo, me la, nos los*.", "*Le / les + lo, la, los, las → se lo, se la…* (*se los* [V] for you all)."],
      ["Next: pronouns in commands, *dáselo, no se lo des*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U45.L03

const FRIEND = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Iván", es }] });
const LEND_ADVICE = "No se lo prestes a tu primo: siempre lo regresa sin gasolina. A tu tía pregúntale cuánto necesita y, si puedes, préstaselo.";

const L03: Lesson = {
  id: "U45.L03",
  slug: "u45-l03",
  title: "Dáselo, no se lo des",
  profile: "GR",
  minutes: "9–11",
  objective: "Place one or two pronouns in affirmative and negative commands, with the right accent mark.",
  version: "1",
  after: ["U45.L02"],
  activities: [
    {
      id: "U45.L03.a01",
      kind: "explain",
      step: 2,
      title: "Al final o antes",
      concepts: ["G62", "G63", "F23"],
      blocks: [
        { kind: "text", text: "**Afirmativo:** los pronombres se pegan **al final**, y casi siempre hace falta tilde: *da → **dá**selo, explica → expl**í**camelo, si**é**ntense*. **Negativo:** van **antes** del verbo, separados, sin tilde nueva: *no se lo des, no me lo expliques, no se sienten*." },
        {
          kind: "examples",
          items: [
            { es: "¿El pastel? Dáselo a tu abuela, pero no se lo des antes de la comida.", en: "" },
            { es: "Dígaselo usted, por favor. · No me lo digas: ¡ya sé!", en: "" },
            { es: "Pruébatelo. · Ponla. · Te lo voy a dar = Voy a dártelo.", en: "*ponla* stays as it is; with an infinitive, both places work" },
          ],
        },
        { kind: "note", text: "**In English:** say the command out loud and keep the stress where it was: *DA → DÁ-se-lo*. If the word ends up stressed three or more syllables from the end, write the accent mark (F23). Accents count in this lesson." },
      ],
    },
    write("U45.L03.a02", "G63", "*Transforma* al negativo (tú): «Dáselo.» → «___»", ["No se lo des"], "Negative: pronouns before, *no se lo des*.", {
      activityType: "GU",
      placeholder: "el mandato",
      wrong: [attachedNeg("No dáselo", "no se lo des"), attachedNeg("No daselo", "no se lo des"), negAff("No se lo da", "no se lo des")],
    }),
    strictAccents(
      write("U45.L03.a03", "G63", "*Transforma* al afirmativo (tú): «No me lo expliques.» → «___»", ["Explícamelo"], "*Explica + me + lo → explícamelo.*", {
        placeholder: "el mandato",
        wrong: [beforeAff("Me lo explicas", "explícamelo"), beforeAff("Me lo explica", "explícamelo")],
      }),
      TILDE,
      "tilde-mandato",
    ),
    write("U45.L03.a04", "G62", "*Transforma* al negativo (usted): «Dígaselo.» → «___»", ["No se lo diga"], "*No se lo diga.*", { placeholder: "el mandato", wrong: [attachedNeg("No dígaselo", "no se lo diga"), attachedNeg("No digaselo", "no se lo diga")] }),
    strictAccents(
      write("U45.L03.a05", "G63", "*Transforma* al afirmativo (tú): «No te lo pruebes.» → «___»", ["Pruébatelo"], "*Prueba + te + lo → pruébatelo.*", { placeholder: "el mandato", wrong: [beforeAff("Te lo pruebas", "pruébatelo")] }),
      TILDE,
      "tilde-mandato",
    ),
    write("U45.L03.a06", "G62", "*Transforma* al negativo (ustedes): «Siéntense.» → «___»", ["No se sienten"], "*No se sienten.*", { placeholder: "el mandato", wrong: [attachedNeg("No siéntense", "no se sienten"), attachedNeg("No sientense", "no se sienten")] }),
    strictAccents(
      write("U45.L03.a07", CARD.compraselo, "*Contesta* (tú): «¿Le doy las llaves al vecino? —Sí, ___.»", ["dáselas"], "*Da + se + las → dáselas.*", {
        placeholder: "el mandato",
        wrong: [beforeAff("se las da", "dáselas"), beforeAff("se las das", "dáselas"), { answer: "dálelas", feedback: "*Le* becomes *se* before *las*: *dáselas*.", tag: "le-lo" }],
      }),
      TILDE,
      "tilde-mandato",
    ),
    write("U45.L03.a08", "G62", "*Completa* (tú): «¿Te cuento el final de la película? —¡No, no ___!»", ["me lo cuentes"], "*No me lo cuentes.*", {
      placeholder: "el mandato",
      wrong: [negInd("me lo cuentas", "no me lo cuentes"), attachedNeg("cuéntamelo", "no me lo cuentes")],
    }),
    strictAccents(
      write("U45.L03.a09", "G63", "*Contesta* (usted): «¿Le traigo la cuenta? —Sí, ___, por favor.»", ["tráigamela"], "*Traiga + me + la → tráigamela.*", { placeholder: "el mandato", wrong: [beforeAff("me la trae", "tráigamela")] }),
      TILDE,
      "tilde-mandato",
    ),
    write("U45.L03.a10", "F23", "*Transforma* con un pronombre (tú): «Pon la mesa.» → «___»", ["Ponla"], "*Pon + la → ponla*: it stays stressed on the second-to-last syllable, so no accent mark.", {
      placeholder: "el mandato",
      wrong: [{ answer: "Pónla", feedback: "*Ponla* is stressed on the second-to-last syllable and ends in a vowel: no accent mark.", tag: "tilde-mandato" }],
    }),
    strictAccents(dictation("U45.L03.a11", "G62", "Don't tell me! (it: the ending)", ["¡No me lo digas!", "No me lo digas"], "*¡No me lo digas!*"), TILDE, "tilde-mandato"),
    strictAccents(dictation("U45.L03.a12", "G63", "Try it on (the shirt), it's going to look good on you.", ["Pruébatela, te va a quedar bien", "Pruébatela. Te va a quedar bien"], "*Pruébatela, te va a quedar bien.*"), TILDE, "tilde-mandato"),
    turn(
      "U45.L03.a13",
      CARD.prestar,
      "Iván te pide consejo. *Contéstale* con mandatos y pronombres: uno afirmativo y uno negativo.",
      LEND_ADVICE,
      `^(?=.*${at(DOUBLE)})${negCmds(1)}(?=.*${at("[a-záéíóúñü]*[áéíóú][a-záéíóúñü]*(me|te|se|nos|le|les)?(lo|la|los|las)")})${NO_LE_LO}${NO_TILDE_MISSING}${NO_ATTACHED_NEG}${notCopy(LEND_ADVICE)}${PARA}$`,
      "What counts: a negative command with pronouns before (*no se lo prestes*), an affirmative one with pronouns attached and its accent (*préstaselo*), and a double pronoun.",
      { long: true, scene: FRIEND("Mi primo me pide mi coche para el fin de semana, y mi tía quiere que le preste dinero para la renta. ¿Qué hago?") },
    ),
    wrapup(
      "U45.L03.a14",
      ["Affirmative: pronouns at the end, with an accent mark (*dáselo, explícamelo*).", "Negative: pronouns before, no new accent (*no se lo des*)."],
      ["Next: house rules for guests."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U45.L04

const HOUSE_RULES =
  "¡Bienvenidos a mi depa! Espero que estén muy a gusto. Las llaves están con el portero: pídanselas a don Beto, que está en la entrada hasta las diez. La red de internet se llama Casa Azul y la contraseña está en el refri; si no funciona, desconecten el módem un minuto. Por favor, no dejen la puerta del edificio abierta y no hagan ruido después de las diez, porque los vecinos se levantan temprano. No tiren papel en el baño. Es importante que apaguen el boiler cuando salgan, porque el gas es caro. Si se va la luz, no se preocupen: revisen el interruptor que está junto a la cocina. Cuando se vayan, dejen las llaves en la mesa o dénselas a don Beto. ¡Que disfruten Oaxaca!";
const GUEST = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Sr. Kowalski (huésped)", es }] });
const KEYS_REPLY = "¡Buenas noches, señor! Las tiene el portero, don Beto: pídaselas en la entrada. Ya le avisé que usted llega hoy.";
const GAS_REPLY = "No se preocupe, señor, pero no prenda ninguna luz ni la estufa. Cierre la llave del gas, abra las ventanas y salga un momento. Yo le hablo al técnico ahorita.";
const NO_TU_HERE = `(?!.*${at("(te|t[uú]|ti|tus?|preocupes|prendas|cierra|abre|sal|p[ií]deselas|d[aá]selas)")})`;
/** No *tú* in a text for *ustedes*: no *te / tu*, and no *no* + a *tú* form (*no fumes*). */
const NO_TU_UDS = `(?!.*${at("(te|t[uú]|ti|tus?)")})(?!.*${at("no ((te|se|me|le|les|lo|la|los|las|nos) )*(?!(las|les|los|nos|m[aá]s)(?=[ ,.;:!?]|$))[a-záéíóúñü]+(es|as)")})`;

const L04: Lesson = {
  id: "U45.L04",
  slug: "u45-l04",
  title: "Reglas de la casa",
  profile: "ES",
  minutes: "12–14",
  objective: "Explain house rules to guests with affirmative and negative commands, pronouns and value judgements.",
  version: "1",
  after: ["U45.L03"],
  activities: [
    {
      id: "U45.L04.a01",
      kind: "explain",
      step: 5,
      title: "Bienvenidos a mi depa",
      concepts: ["G62", "G63"],
      blocks: [
        { kind: "text", text: "**1)** Bienvenida. **2)** Cómo entrar (afirmativos: *pídanselas a don Beto*). **3)** Lo que no deben hacer (*no dejen…, no hagan…*). **4)** Lo importante (*Es importante que…*). **5)** Si hay un problema (*si* + presente). **6)** Despedida con un deseo." },
        {
          kind: "examples",
          items: [
            { es: "el portero · el interruptor · el tinaco", en: "doorman · switch · rooftop water tank [V]" },
            { es: "prender / apagar · dejar abierto", en: "turn on / off (Mexico: *prender*) · leave open" },
          ],
        },
        { kind: "note", text: "**In English:** pick one form for your guests and keep it: *ustedes* for a couple, *usted* for one guest you don't know. Don't mix in *tú*." },
      ],
    },
    build(
      "U45.L04.a02",
      "G62",
      "*Ordena* el mensaje.",
      ["¡Bienvenidos a mi depa!", "Las llaves están con el portero: pídanselas a don Beto.", "Por favor, no hagan ruido después de las diez.", "Es importante que apaguen el boiler cuando salgan.", "Si se va la luz, no se preocupen: revisen el interruptor.", "¡Que disfruten la ciudad!"],
      "Welcome, how to get in, what not to do, what matters, problems, a wish.",
    ),
    journal(
      "U45.L04.a03",
      "G62",
      "*Escribe* «Bienvenidos a mi depa» (140–180 palabras) para dos huéspedes (*ustedes*): qué hacer, qué no hacer, lo importante y qué hacer si hay un problema.",
      HOUSE_RULES,
      `^${words(120)}${negCmdsUds(3)}${doubles(2)}${withSubj(1, VALUE)}(?=.*${at("si")})${NO_TU_UDS}${NO_LE_LO}${NO_TILDE_MISSING}${NO_ATTACHED_NEG}${notCopy(HOUSE_RULES)}${PARA}$`,
      "What counts: at least 120 words with *ustedes*; three negative commands (*no dejen…*), two double pronouns (*pídanselas*), *es importante que…* and *si…*. (Rubric pending.)",
    ),
    turn(
      "U45.L04.a04",
      "G63",
      "Tu huésped no encuentra las llaves. *Contéstale* (usted) con dos pronombres juntos.",
      KEYS_REPLY,
      `^${doubles(1)}${NO_TU_HERE}${NO_LE_LO}${NO_TILDE_MISSING}${notCopy(KEYS_REPLY)}${PARA}$`,
      "What counts: *usted* and a double pronoun (*pídaselas al portero*).",
      { long: true, scene: GUEST("Buenas noches. Ya llegué al edificio, pero no tengo las llaves. ¿Quién me las da?") },
    ),
    turn(
      "U45.L04.a05",
      "G62",
      "El huésped dejó el gas abierto. *Dile* qué hacer sin regañarlo (usted).",
      GAS_REPLY,
      `^${negCmds(1)}(?=.*(no se preocupe|tranquil|con calma|no pasa nada|no hay problema))${NO_TU_HERE}${NO_ATTACHED_NEG}${notCopy(GAS_REPLY)}${PARA}$`,
      "What counts: *usted* commands, at least one negative (*no prenda…*), and a kind tone (*no se preocupe*).",
      { long: true, scene: GUEST("Oiga, huele mucho a gas en la cocina. Creo que dejé la estufa abierta. ¿Qué hago?") },
    ),
    wrapup(
      "U45.L04.a06",
      ["You wrote house rules with commands, pronouns and *es importante que*.", "You helped a guest calmly, with *usted*.", "Try the chat out loud too: speaking is practice for now."],
      ["Next: the Unit 45 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U45.L05 — check

const POOL: Block = {
  kind: "dialogue",
  lines: [{ who: "Alberca municipal · Reglamento", es: "No corran cerca de la alberca. No se metan al agua sin bañarse antes. No traigan vasos de vidrio. Si no saben nadar, quédense en la parte baja." }],
};
const BABYSITTER =
  "Hola, Lupita. Los niños ya cenaron, así que no les des más dulces, aunque te los pidan. Pueden ver una película, pero no se la pongas después de las ocho. Si Sofi llora, dale su conejo: está en su cama. No abras la puerta a nadie. A las nueve báñalos y acuéstalos. Si pasa algo, llámame al celular o a mi hermana, que vive en el edificio de enfrente. Regreso como a las once. ¡Gracias!";

const L05: Lesson = {
  id: "U45.L05",
  slug: "u45-l05",
  title: "Comprobación de la Unidad 45",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can give negative commands, use two pronouns and place them in commands.",
  version: "1",
  after: ["U45.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U45.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: el reglamento de una alberca, preguntas con dos pronombres, mandatos con pronombres (las tildes cuentan), las instrucciones para una niñera y un dictado." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U45.L05.a02", CARD.alberca, "*Completa* el reglamento (ustedes): «No ___ (correr) cerca de la alberca.»", ["corran"], "*No corran.*", { placeholder: "el verbo", wrong: [negInd("corren", "no corran")], scene: POOL }),
    write("U45.L05.a03", CARD.alberca, "*Completa* (tú, a tu hijo): «No te ___ (meter) al agua todavía.»", ["metas"], "*No te metas.*", { placeholder: "el verbo", wrong: [negInd("metes", "no te metas"), negAff("mete", "no te metas")] }),
    write("U45.L05.a04", "G62", "*Completa* (usted): «Señor, no ___ (fumar) aquí, por favor.»", ["fume"], "*No fume.*", { placeholder: "el verbo", wrong: [negInd("fuma", "no fume")] }),
    write("U45.L05.a05", "G62", "*Completa* (tú): «No ___ (salir) sin paraguas.»", ["salgas"], "*Sal → no salgas.*", { placeholder: "el verbo", wrong: [negAff("sal", "no salgas"), negInd("sales", "no salgas")] }),
    write("U45.L05.a06", CARD.seLoDi, "*Contesta*: «¿Le diste la receta a tu suegra? —Sí, ___.»", ["se la di"], "*Se la di.*", { placeholder: "con dos pronombres", wrong: [leLo("le la di", "se la di")] }),
    write("U45.L05.a07", "G63", "*Completa*: «¿Me mandas el documento? —Sí, ahorita ___ mando.»", ["te lo"], "*Te lo mando.*", { placeholder: "dos pronombres", wrong: [order("lo te", "te lo")] }),
    write("U45.L05.a08", CARD.regalar, "*Completa*: «¿Les regalaron los boletos a sus papás? —Sí, ___ regalamos.»", ["se los"], "*Les + los → se los.*", { placeholder: "dos pronombres", wrong: [leLo("les los", "se los")] }),
    strictAccents(
      write("U45.L05.a09", CARD.compraselo, "Tu amigo no sabe si comprarle una bici a su hijo. *Contesta* (tú): «Sí, ___, le va a encantar.»", ["cómprasela"], "*Compra + se + la → cómprasela.*", {
        placeholder: "el mandato",
        wrong: [beforeAff("se la compras", "cómprasela"), { answer: "cómprale la", feedback: "Two pronouns attached, and *le* becomes *se*: *cómprasela*.", tag: "le-lo" }],
      }),
      TILDE,
      "tilde-mandato",
    ),
    strictAccents(
      write("U45.L05.a10", "G63", "*Contesta* (usted): «¿Le explico el problema? —Sí, ___, por favor.»", ["explíquemelo"], "*Explique + me + lo → explíquemelo.*", { placeholder: "el mandato", wrong: [beforeAff("me lo explica", "explíquemelo")] }),
      TILDE,
      "tilde-mandato",
    ),
    write("U45.L05.a11", "G62", "*Completa* (tú): «¿Me pongo la chamarra roja? —No, no ___ pongas.»", ["te la"], "*No te la pongas.*", { placeholder: "dos pronombres", wrong: [order("la te", "te la")] }),
    own(
      "U45.L05.a12",
      "G62",
      "Vas a salir y dejas instrucciones a la niñera (tú), 80–100 palabras: qué hacer, qué no hacer y qué hacer si pasa algo.",
      BABYSITTER,
      `^${words(65)}${negCmds(2)}${doubles(1)}(?=.*${at("si")})${NO_LE_LO}${NO_TILDE_MISSING}${NO_ATTACHED_NEG}${notCopy(BABYSITTER)}${PARA}$`,
      "What counts: at least 65 words, two negative commands, a double pronoun (*no se la pongas, te los pidan*) and *si…*, with accents on attached pronouns.",
      { long: true },
    ),
    strictAccents(dictation("U45.L05.a13", CARD.noLeDigas, "Don't tell anyone (it). (to a friend)", ["No se lo cuentes a nadie", "No se lo digas a nadie"], "*No se lo cuentes a nadie.*"), TILDE, "tilde-mandato"),
    wrapup(
      "U45.L05.a14",
      ["Unit 45 check done: negative commands, two pronouns, and where they go.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 46, *Trámites y consultas*: offices, the doctor and the B1.3 course check."],
    ),
  ],
};

export const UNIT_45: Unit = {
  id: "U45",
  slug: "u45",
  number: 45,
  level: "b1",
  course: "B1.3",
  title: "No lo hagas",
  english: "Don't do it",
  purpose:
    "Negative commands as no + subjunctive (no hables, no se preocupe, no hagan ruido), two pronouns together with le → se (se lo doy, te la presto), and where they go in commands with the accent mark (dáselo, no se lo des). Then house rules for guests.",
  note: "Se los dije for «I told you all» is very common in Mexico and accepted. El portero, el tinaco, la alberca and prender (to turn on) are Mexican and taught. Accent marks count in Lesson 3, the dictations and the check. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
