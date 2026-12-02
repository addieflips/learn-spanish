// Unit 44 — Me alegra que (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 44 (U44.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Feelings with nuance (L01: *estar* + adjective, verbs like *gustar*,
// reflexive verbs) and the subjunctive of emotion (G61: *me alegra que
// vengas*; same subject → infinitive, *me alegra verte*). Mexican usage [V]:
// *me da pena* = I'm embarrassed, *me da coraje* = it makes me angry,
// *me corrieron* = I got fired, *bendiciones*, *estar esperando un bebé*,
// *súper* (colloquial); *¡qué bueno que llegaste!* with the indicative for
// something that already happened is accepted, never marked wrong; *estoy
// feliz que* (without *de*) is accepted with a note. Bad news stays everyday
// (work, a minor operation, a flooded flat). B1 language (CB1-3); open
// writing checked by target elements, rubric pending (CB1-9).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { EMOTION, INFLUENCE, NO_EMO_SAME, NO_IND_AFTER, NO_IND_EMO, TRIGGER, VALUE, withSubj } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_44_CONTENT_KEY = "sobremesa-lesson-content-u44";

const CARD = {
  preocupada: "medio-sentimientos-estoy-preocupada",
  orgulloso: "medio-adjetivos-utiles-1-orgulloso",
  meDaPena: "medio-sentimientos-me-da-pena",
  meDaCoraje: "medio-sentimientos-me-da-coraje",
  meDaMiedo: "medio-sentimientos-me-da-miedo",
  harto: "frases-medio-sentimientos-estoy-harto-del-trafico",
  alivio: "medio-emociones-alivio",
  sentirse: "basico-verbos-comunes-2-sentirse",
  meAlegra: "medio-sentimientos-me-alegra",
  meMolesta: "frases-avanzado-me-alegra-que-me-molesta-que-lleguen-tarde",
  mePreocupa: "frases-avanzado-me-alegra-que-me-preocupa-que-no-conteste",
  meEncanta: "frases-avanzado-me-alegra-que-me-encanta-que-los-ninos-jueguen-juntos",
  meSorprende: "frases-avanzado-me-alegra-que-me-sorprende-que-no-lo-sepas",
  sientoMucho: "frases-avanzado-me-alegra-que-siento-mucho-que-no-puedas-venir",
  queBueno: "frases-avanzado-me-alegra-que-que-bueno-que-hayas-llegado-bien",
  quePena: "medio-para-conversar-que-pena",
  cuentaConmigo: "medio-hacer-planes-cuenta-conmigo",
  operacion: "medio-salud-y-bienestar-operacion",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** *Estar* (or *sentirse*) + a feeling. */
const STAR = at("(estoy|estar[ií]a|estuve|me siento|me sentir[ií]a|me sent[ií]) (muy |un poco |bastante |s[uú]per |tan )?[a-záéíóúñü]+");
/** A verb like *gustar*: *me da miedo, me preocupa…* */
const LIKE_GUSTAR = at("me (da|dan|dar[ií]a|dio|pone|pondr[ií]a|puso|preocupa|preocupar[ií]a|molesta|molestar[ií]a|alegra|alegrar[ií]a|encanta|enoja|enojar[ií]a|sorprende|sorprender[ií]a)");
/** A reflexive feeling: *me enojo, me alegro, me preocupo…* */
const REFLEXIVE = at("me (siento|sentir[ií]a|sent[ií]|enojo|enojar[ií]a|enoj[eé]|alegro|alegrar[ií]a|alegr[eé]|preocupo|preocupar[ií]a|preocup[eé]|pongo|pondr[ií]a|puse)");
/** *Ser* with a passing feeling (*soy preocupado*). */
const NO_SER = `(?!.*${at("(soy|eres|es|somos|son) (muy |un poco |bastante )?(preocupad[oa]s?|aliviad[oa]s?|decepcionad[oa]s?|hart[oa]s?|emocionad[oa]s?|enojad[oa]s?|cansad[oa]s?)")})`;
/** A good-news reaction. */
const GOOD = "(?=.*(felicidades|qu[eé] (bueno|padre|gusto|emoci[oó]n|bien|orgullo)|me alegra|me da (mucho )?gusto|me encanta|qu[eé] buena noticia))";
/** A bad- or worrying-news reaction. */
const BAD = "(?=.*(qu[eé] (pena|l[aá]stima|mal)|siento mucho|lo siento|me preocupa|ojal[aá]|me da tristeza))";
/** Offering help. */
const HELP = "(?=.*(cuenta conmigo|aqu[ií] estoy|te puedo ayudar|puedo ayudarte|lo que necesites|si necesitas|te ayudo))";
/** Something that makes you happy, and something that bothers or worries you. */
const HAPPY_SUBJ = withSubj(1, "(me (alegra|encanta|gusta|da (mucho )?gusto)( mucho)? que|me alegro (mucho )?(de )?que|estoy (muy )?(feliz|content[oa]) (de )?que)");
const UPSET_SUBJ = withSubj(1, "(me (molesta|preocupa|enoja|da (miedo|coraje|tristeza|pena))( (un poco|mucho|bastante))? que|tengo miedo de que)");

const emotionInd = (answer: string, form: string) => ({
  answer,
  feedback: `When you feel something about what **another** person does, their verb goes in the subjunctive: *${form}*.`,
  tag: "emocion-indicativo",
});
const sameSubject = (answer: string, infinitive: string) => ({
  answer,
  feedback: `It's you who feels it and you who does it: the infinitive, *${infinitive}*.`,
  tag: "emocion-mismo-sujeto",
});
const serEmotion = (answer: string, fix: string) => ({
  answer,
  feedback: `A feeling right now goes with *estar*: *${fix}*.`,
  tag: "ser-emocion",
});

// ---------------------------------------------------------------------------
// U44.L01

const SITUATIONS: Block = {
  kind: "dialogue",
  lines: [
    { who: "1 · Marisol", es: "Mañana tengo mi examen de manejo y casi no dormí. Me tiemblan las manos." },
    { who: "2 · Don Ernesto", es: "Mi nieto se tituló de ingeniero. ¡Es el primero de la familia que termina una carrera!" },
    { who: "3 · Beto", es: "Otra vez dos horas en el tráfico. Todos los días es lo mismo, ya no aguanto." },
    { who: "4 · Ana", es: "Por fin llegaron los resultados del doctor y todo salió bien. Ya puedo dormir tranquila." },
    { who: "5 · Toño", es: "Me tropecé enfrente de toda la oficina y todos se rieron. Quería desaparecer." },
  ],
};
const THREE_WAYS = "Me alegro muchísimo por ella y estoy súper emocionada. Me siento un poco tonta, pero me enojo conmigo. Me da miedo no saber qué decir.";
const MY_WEEK =
  "Esta semana me sentí un poco cansada, porque tuve mucho trabajo y casi no dormí. El martes estaba muy nerviosa por una presentación, pero salió bien y me sentí aliviada. Me da coraje que el camión siempre llegue tarde, pero el viernes comí con mis amigas y me alegré mucho. Ahora estoy tranquila y un poco orgullosa de mí.";

const L01: Lesson = {
  id: "U44.L01",
  slug: "u44-l01",
  title: "Sentimientos",
  profile: "PE",
  minutes: "8–10",
  objective: "Name feelings with nuance, with estar + adjective, verbs like gustar and reflexive verbs.",
  version: "1",
  after: ["U43.L05"],
  activities: [
    {
      id: "U44.L01.a01",
      kind: "explain",
      step: 2,
      title: "Tres formas de decir cómo te sientes",
      concepts: ["G42"],
      blocks: [
        { kind: "text", text: "**1) *Estar* + adjetivo:** *estoy preocupado, orgullosa, decepcionado, nerviosa, aliviado, harta*. **2) Un verbo como *gustar*:** *me preocupa, me molesta, me alegra, me da miedo, me da pena, me da coraje*. **3) Un verbo reflexivo:** *me enojo, me preocupo, me alegro, me siento…*" },
        {
          kind: "examples",
          items: [
            { es: "Estoy muy orgullosa de mi hija.", en: "orgulloso **de**" },
            { es: "Me da pena hablar en público.", en: "I'm embarrassed to… (Mexico) [V]" },
            { es: "Me da coraje que el camión nunca llegue a tiempo.", en: "it makes me angry (Mexico) [V]" },
            { es: "Me siento aliviado. · Estoy de buenas.", en: "I feel relieved. · I'm in a good mood [V]" },
          ],
        },
        { kind: "note", text: "**In English:** a feeling right now takes *estar*, never *ser* (~~*soy preocupado*~~). *Embarazada* means pregnant: embarrassed is *me da pena* (Mexico) or *me da vergüenza*. Degrees: *un poco, bastante, muy, súper* (colloquial)." },
      ],
    },
    pick("U44.L01.a02", CARD.meDaPena, "«Me da pena hablar en público.» Quiere decir…", ["I'm embarrassed to speak in public.", "I feel sorry for speaking in public."], 0, "In Mexico *me da pena* = I'm embarrassed [V]. In Spain it usually means it makes me sad.", {
      wrong: { 1: { feedback: "In Mexico *me da pena* is embarrassment: *I'm embarrassed to…* [V]." } },
    }),
    write("U44.L01.a03", CARD.orgulloso, "*Completa*: Rosa habla de su hija, que acaba de terminar la carrera: «Estoy muy ___ de ella.»", ["orgullosa"], "Rosa is a woman: *orgullosa*, and *orgullosa **de***.", {
      activityType: "GU",
      placeholder: "el adjetivo",
      wrong: [{ answer: "orgulloso", feedback: "Rosa is speaking about herself: *orgullosa*.", tag: "concordancia-genero" }],
    }),
    write("U44.L01.a04", CARD.preocupada, "*Escribe* en español: «Toño is worried.»", ["Toño está preocupado"], "*Está preocupado*: a feeling now, with *estar*.", {
      placeholder: "en español",
      wrong: [serEmotion("Toño es preocupado", "Toño está preocupado")],
    }),
    write("U44.L01.a05", CARD.meDaPena, "*Escribe* en español (México): «I'm embarrassed.»", ["Me da pena"], "*Me da pena* (Mexico) [V].", {
      placeholder: "en español",
      accepted: [
        { answer: "Me da vergüenza", feedback: "Correct everywhere. In Mexico you'll hear *me da pena* most." },
        { answer: "Tengo vergüenza", feedback: "Understood. In Mexico *me da pena* is the everyday way." },
        { answer: "Estoy avergonzado", feedback: "Correct, a bit formal. In Mexico: *me da pena*." },
        { answer: "Estoy avergonzada", feedback: "Correct, a bit formal. In Mexico: *me da pena*." },
      ],
      wrong: [
        { answer: "Estoy embarazada", feedback: "*Embarazada* = pregnant! Embarrassed: *me da pena*.", tag: "falso-amigo" },
        { answer: "Estoy embarazado", feedback: "*Embarazado* = pregnant! Embarrassed: *me da pena*.", tag: "falso-amigo" },
      ],
    }),
    write("U44.L01.a06", CARD.alivio, "*Escribe* en español: Ana dice «I feel relieved.»", ["Me siento aliviada"], "*Sentirse* + adjective: *me siento aliviada*.", {
      placeholder: "en español",
      accepted: [{ answer: "Estoy aliviada", feedback: "Correct too. *Me siento aliviada* is what she'd say about how she feels." }],
      wrong: [
        { answer: "Me siento aliviado", feedback: "Ana is a woman: *aliviada*.", tag: "concordancia-genero" },
        { answer: "Siento aliviada", feedback: "*Sentirse* is reflexive: *me siento aliviada*.", tag: "sentirse-reflexivo" },
      ],
    }),
    write("U44.L01.a07", CARD.harto, "*Completa*: Beto: «Estoy ___ del tráfico.» (fed up)", ["harto"], "*Estar harto de* = to be fed up with.", { placeholder: "el adjetivo" }),
    read("U44.L01.a08", CARD.preocupada, "*Lee las cinco situaciones* (transcript until the audio is reviewed). ¿Cómo se siente Marisol?", SITUATIONS, ["(nervios|nervous|preocup|worried|ansi|anxious|miedo|scared)"], "Muy nerviosa.", "*Me tiemblan las manos*: she's nervous."),
    read("U44.L01.a09", CARD.orgulloso, "¿Cómo se siente don Ernesto?", SITUATIONS, ["(orgull|proud|feliz|happy|content|emocion|alegr)"], "Muy orgulloso de su nieto.", "*El primero de la familia*: he's proud."),
    read("U44.L01.a10", CARD.harto, "¿Cómo se siente Beto?", SITUATIONS, ["(hart|fed up|enoj|angry|coraje|cansad|tired|frustr|molest|annoy|sick of)"], "Harto del tráfico.", "*Ya no aguanto*: he's fed up."),
    read("U44.L01.a11", CARD.alivio, "¿Cómo se siente Ana?", SITUATIONS, ["(aliviad|relieved|alivio|relief|tranquil|calm|feliz|happy|content)"], "Aliviada y tranquila.", "*Ya puedo dormir tranquila*: she's relieved."),
    read("U44.L01.a12", CARD.meDaPena, "¿Cómo se siente Toño?", SITUATIONS, ["(pena|verguenza|embarrass|ashamed|humill)"], "Le dio mucha pena.", "*Quería desaparecer*: he was embarrassed (*le dio pena*)."),
    own(
      "U44.L01.a13",
      CARD.sentirse,
      "¿Cómo te sientes? *Escribe* una oración para cada situación, con las tres estructuras: (1) tu mejor amiga se casa, (2) pierdes las llaves otra vez, (3) mañana hablas frente a mucha gente.",
      THREE_WAYS,
      `^(?=.*${STAR})(?=.*${LIKE_GUSTAR})(?=.*${REFLEXIVE})${NO_SER}${notCopy(THREE_WAYS)}${PARA}$`,
      "What counts: *estar* + adjective (*estoy emocionada*), a verb like *gustar* (*me da miedo*) and a reflexive verb (*me enojo, me siento…*).",
      { long: true },
    ),
    journal(
      "U44.L01.a14",
      CARD.sentirse,
      "*Escribe* «Esta semana me sentí…» (60–80 palabras): cómo te sentiste y por qué.",
      MY_WEEK,
      `^${words(45)}(?=.*${at("(me sent[ií]|estaba|estuve)")})(?=.*${LIKE_GUSTAR})${NO_SER}${notCopy(MY_WEEK)}${PARA}$`,
      "What counts: at least 45 words, how you felt (*me sentí, estaba…*) and a verb like *gustar* (*me da coraje, me preocupa…*).",
    ),
    wrapup(
      "U44.L01.a15",
      ["*Estar* + adjective, *me da / me preocupa…*, *me siento / me enojo…*", "*Me da pena* = I'm embarrassed (Mexico). *Embarazada* = pregnant."],
      ["Next: *me molesta que…*, feelings about what others do."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U44.L02

const CITY =
  "Me encanta que haya tantos parques en mi colonia. Me alegra que la gente salude en la calle. Me gusta que los mercados abran temprano. Me molesta que los camiones no tengan horario. Me da coraje que tiren basura en las banquetas.";
const ROOMMATE =
  "Oye, Lalo, no es nada grave, pero me molesta un poco que dejes los trastes sucios toda la noche. También me preocupa que la puerta se quede abierta cuando sales. ¿Podrías fijarte, porfa? ¡Gracias!";

const L02: Lesson = {
  id: "U44.L02",
  slug: "u44-l02",
  title: "Me molesta que",
  profile: "GR",
  minutes: "9–11",
  objective: "Say how you feel about what others do, with emotion + que + subjunctive, and the infinitive for yourself.",
  version: "1",
  after: ["U44.L01"],
  activities: [
    {
      id: "U44.L02.a01",
      kind: "explain",
      step: 2,
      title: "Lo que hacen los demás",
      concepts: ["G61"],
      blocks: [
        { kind: "text", text: "Cuando sientes algo por lo que hace o le pasa **otra persona**, va *que* + subjuntivo: *Me alegra que **vengas**. Me preocupa que mi papá **trabaje** tanto.* Si eres tú mismo, infinitivo: *Me alegra **verte**.*" },
        {
          kind: "examples",
          items: [
            { es: "Me molesta que la gente no recoja la basura de su perro.", en: "" },
            { es: "Nos encanta que nos visites.", en: "" },
            { es: "Estoy feliz de que estés aquí.", en: "*estoy feliz que…* is also heard in Mexico [V]" },
            { es: "¡Qué bueno que ya estás mejor! · ¡Qué bueno que vengas mañana!", en: "Mexico: indicative for what already happened, subjunctive for what's coming [V]" },
          ],
        },
        { kind: "note", text: "**In English:** feeling about someone else → *que* + subjunctive. *Me alegro de que* and *me alegra que* are both right. Never ~~*me alegra que vienes*~~ or ~~*me alegra que yo venga*~~." },
      ],
    },
    pick("U44.L02.a02", CARD.meAlegra, "Tú me ves y te alegras: «Me alegra ___.»", ["verte", "que te vea"], 0, "Same person feels and does: the infinitive.", {
      wrong: { 1: { feedback: "You feel it and you see: *me alegra verte*.", tag: "emocion-mismo-sujeto" } },
    }),
    pick("U44.L02.a03", CARD.meAlegra, "«Me alegra que tú ___ a la fiesta.»", ["vengas", "vienes"], 0, "Another person: *que vengas*.", {
      wrong: { 1: { feedback: "After *me alegra que* + another person: subjunctive, *vengas*.", tag: "emocion-indicativo" } },
    }),
    write("U44.L02.a04", CARD.mePreocupa, "*Completa*: «Me preocupa que mi papá ___ (trabajar) tanto.»", ["trabaje"], "*Trabajo → trabaje.*", { activityType: "GU", placeholder: "el verbo", wrong: [emotionInd("trabaja", "trabaje")] }),
    write("U44.L02.a05", CARD.meEncanta, "*Completa*: «Nos encanta que nos ___ (visitar, ustedes).»", ["visiten"], "*Visito → visiten.*", { placeholder: "el verbo", wrong: [emotionInd("visitan", "visiten")] }),
    write("U44.L02.a06", CARD.meDaMiedo, "*Completa*: «Me da miedo que mi hijo se ___ (perder) en el metro.»", ["pierda"], "*Pierdo → pierda.*", { placeholder: "el verbo", wrong: [emotionInd("pierde", "pierda")] }),
    write("U44.L02.a07", CARD.meMolesta, "*Completa*: «Me molesta que la gente no ___ (recoger) la basura de su perro.»", ["recoja"], "*Recojo → recoja*: *g → j* before *a*.", {
      placeholder: "el verbo",
      wrong: [emotionInd("recoge", "recoja"), { answer: "recoga", feedback: "Keep the sound: *recojo → recoja*.", tag: "subjuntivo-ortografia" }],
    }),
    write("U44.L02.a08", CARD.meAlegra, "*Completa*: «Me alegra ___ (estar, yo) aquí con ustedes.»", ["estar"], "You feel it and you're here: the infinitive.", {
      placeholder: "el verbo",
      wrong: [sameSubject("que esté", "estar"), sameSubject("que yo esté", "estar")],
    }),
    write("U44.L02.a09", CARD.meAlegra, "*Completa*: «Estoy feliz ___ estés aquí.»", ["de que"], "*Estar feliz **de** que* + subjunctive.", {
      placeholder: "una o dos palabras",
      accepted: [{ answer: "que", feedback: "*Estoy feliz que…* is heard in Mexico [V]; in writing, prefer *de que*." }],
    }),
    write("U44.L02.a10", "G59", "*Repaso*: «Ojalá que mañana no ___ (llover).»", ["llueva"], "*Ojalá que* + subjunctive.", {
      placeholder: "el verbo",
      wrong: [{ answer: "llueve", feedback: "*Ojalá* always takes the subjunctive: *llueva*.", tag: "ojala-indicativo" }],
    }),
    write("U44.L02.a11", "G60", "*Repaso*: «Te recomiendo que ___ (dormir) más.»", ["duermas"], "*Duermo → duermas.*", {
      placeholder: "el verbo",
      wrong: [{ answer: "duermes", feedback: "Advice to someone else: subjunctive, *duermas*.", tag: "influencia-indicativo" }],
    }),
    own(
      "U44.L02.a12",
      CARD.meEncanta,
      "*Escribe* sobre tu ciudad: tres cosas que te alegran y dos que te molestan, con *que* + subjuntivo.",
      CITY,
      `^${withSubj(4, EMOTION)}${HAPPY_SUBJ}${UPSET_SUBJ}${NO_IND_EMO}${NO_EMO_SAME}${notCopy(CITY)}${PARA}$`,
      "What counts: at least four feelings with *que* + subjunctive, at least one good (*me encanta que haya…*) and one bad (*me molesta que…*).",
      { long: true },
    ),
    turn(
      "U44.L02.a13",
      CARD.meMolesta,
      "Tu compañero de depa te pregunta qué pasa. *Dile* con cortesía dos cosas que te molestan.",
      ROOMMATE,
      `^${withSubj(2, EMOTION)}(?=.*(por favor|porfa|gracias|te pido que|podr[ií]as|oye|perd[oó]n|no es nada grave|no te enojes))${NO_IND_EMO}${notCopy(ROOMMATE)}${PARA}$`,
      "What counts: two feelings with *que* + subjunctive (*me molesta que dejes…*) and something kind (*oye, porfa, gracias…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "En la cocina · Lalo", es: "¿Todo bien? Te noto muy seria… o serio. ¿Hice algo?" }] } },
    ),
    wrapup(
      "U44.L02.a14",
      ["Feeling about someone else: *me alegra que vengas*. About yourself: *me alegra verte*.", "*Estoy feliz de que…* (*feliz que* [V] is heard too)."],
      ["Next: a family chat full of news."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U44.L03

const FAMILY_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Familia Ramírez · Fer", es: "¡Familia! Les tengo una noticia: Rodrigo y yo estamos esperando un bebé. ¡Nace en junio!" },
    { who: "Tía Lupe", es: "¡Qué emoción que vayas a ser mamá, mija! Bendiciones para los tres." },
    { who: "Tío Chucho", es: "¡Felicidades, Fer! Yo también tengo noticias, pero no tan bonitas: el jueves me operan de la rodilla. El doctor dice que es una operación sencilla." },
    { who: "Fer", es: "Ay, tío, me preocupa que te operen tan rápido. ¿Ya pediste otra opinión?" },
    { who: "Tío Chucho", es: "Sí, mija, dos doctores me dijeron lo mismo. Prefiero que sea ya, porque me duele mucho para caminar." },
    { who: "Abuelo Ramón", es: "¿Cómo se manda una foto aquí? Quiero que vean el pastel que hizo su abuela." },
    { who: "Mau", es: "Abuelo, aprieta el clip y luego «Galería». ¡Tú puedes!" },
    { who: "Abuelo Ramón", es: "[Foto] ¿Ya salió?" },
    { who: "Tía Lupe", es: "¡Sí, papá! Qué bueno que ya aprendiste. ¡Se ve riquísimo!" },
    { who: "Mau", es: "La tía Bety no ha dicho nada desde ayer… ¿Estará bien?" },
    { who: "Fer", es: "Le tocó el turno de noche en el hospital. Seguro está dormida, ya nos escribirá." },
  ],
};
const REACTIONS = "¡Felicidades, Fer! Me encanta que la familia vaya a crecer. Tío, siento mucho que te duela tanto la rodilla; ojalá que todo salga muy bien el jueves. Abuelo, ¡qué gusto que ya mandes fotos!";

const L03: Lesson = {
  id: "U44.L03",
  slug: "u44-l03",
  title: "Mensajes de un chat familiar",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand news and reactions in a family chat: what happened, and how each person reacts and why.",
  version: "1",
  after: ["U44.L02"],
  activities: [
    {
      id: "U44.L03.a01",
      kind: "explain",
      step: 1,
      title: "Un chat familiar",
      concepts: ["G61"],
      blocks: [
        { kind: "text", text: "Para cada noticia, pregúntate: **¿qué pasó?** y **¿cómo reacciona cada persona, y por qué?**" },
        {
          kind: "examples",
          items: [
            { es: "estar esperando un bebé", en: "to be expecting a baby [V]" },
            { es: "operar · la operación · la rodilla", en: "to operate · the operation · the knee" },
            { es: "¡Bendiciones!", en: "blessings: a very common warm wish in Mexico [V]" },
            { es: "mandar una foto", en: "to send a photo" },
          ],
        },
        { kind: "note", text: "**In English:** keep track of who reacts to whom: names at the top of each message help." },
      ],
    },
    read("U44.L03.a02", "G61", "*Lee el chat y contesta*: ¿qué noticia da Fer?", FAMILY_CHAT, ["(bebe|baby|embaraz|pregnan|mama|mom|mother|hij|child)"], "Que va a tener un bebé en junio.", "*Estamos esperando un bebé*: she's pregnant."),
    read("U44.L03.a03", CARD.mePreocupa, "*Contesta*: ¿qué le preocupa a Fer de su tío?", FAMILY_CHAT, ["(rapid|fast|soon|pronto|quick|ya)"], "Que lo operen tan rápido.", "*Me preocupa que te operen tan rápido.*"),
    read("U44.L03.a04", CARD.operacion, "*Contesta*: ¿por qué el tío Chucho prefiere operarse ya?", FAMILY_CHAT, ["(duele|pain|hurt|camin|walk)"], "Porque le duele mucho para caminar.", "*Me duele mucho para caminar.*"),
    read("U44.L03.a05", CARD.queBueno, "*Contesta*: ¿por qué la tía Lupe dice «qué bueno que ya aprendiste»?", FAMILY_CHAT, ["(foto|photo|picture|pic|mand|send|sent)"], "Porque el abuelo ya pudo mandar una foto.", "*Qué bueno que ya aprendiste* (indicative: it already happened [V])."),
    read("U44.L03.a06", "G61", "*¿Por qué crees que* la tía Bety no contesta?", FAMILY_CHAT, ["(dorm|sleep|asleep|turno|shift|noche|night|hospital|trabaj|work)"], "Porque trabajó en la noche en el hospital y está dormida.", "*Le tocó el turno de noche*: she's probably asleep."),
    read("U44.L03.a07", "G61", "*¿Cómo es el tono* del chat? Explica con un ejemplo.", FAMILY_CHAT, ["(cariñ|carin|warm|loving|afect|feliz|happy|alegr|kind|cerca|close|support|apoy|amor|love|bendicion|funny|divertid)"], "Cariñoso: se felicitan, se preocupan por el tío y animan al abuelo.", "*¡Bendiciones! ¡Tú puedes! Me preocupa que…*: warm and caring."),
    pick("U44.L03.a08", CARD.operacion, "El tío escribe «el jueves me operan». ¿Qué reacción es adecuada?", ["¡Qué padre que te operen!", "Ojalá que todo salga bien, tío."], 1, "Worrying news: a wish or *me preocupa que…*, not joy.", {
      wrong: { 0: { feedback: "*¡Qué padre!* is for good news. Here: *ojalá que todo salga bien*.", tag: "reaccion-inadecuada" } },
    }),
    own(
      "U44.L03.a09",
      CARD.meEncanta,
      "*Escribe* tu propia reacción a las tres noticias: el bebé, la operación y la foto del abuelo.",
      REACTIONS,
      `^${withSubj(3, `(${EMOTION}|${TRIGGER})`)}${withSubj(2, EMOTION)}${NO_IND_EMO}${NO_IND_AFTER}${notCopy(REACTIONS)}${PARA}$`,
      "What counts: three reactions with a subjunctive, at least two of them feelings (*me encanta que…, siento mucho que…*).",
      { long: true },
    ),
    wrapup(
      "U44.L03.a10",
      ["You followed three pieces of news and who reacted to each.", "*¡Qué emoción que vayas…!* · *Qué bueno que ya aprendiste* [V]."],
      ["Next: reacting with empathy in a conversation."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U44.L04

const TONO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Llamada · Toño", es }] });
const GOOD_NEWS = "¡No manches, Toño, felicidades! Me da muchísimo gusto que te vaya tan bien. ¿Cuándo empiezas?";
const HARD_NEWS = "Uy, qué pena que Vale no quiera mudarse. Y me preocupa que tu mamá esté tan triste. ¿Cómo te sientes tú?";
const ADVICE = "Yo que tú, hablaría con calma con Vale. Te recomiendo que le cuentes lo que de verdad sientes y que visiten Monterrey juntos un fin de semana.";
const FRIEND_MSG =
  "Caro, acabo de leer tu mensaje. Siento mucho que te hayan corrido, y me da mucha tristeza que además se te inundara el depa. Qué semana tan difícil. Pero me alegra que estés bien y que tus papás estén cerca. Ya sabes que cuenta conmigo para lo que necesites: si quieres, el sábado te ayudo a secar las cosas y luego vamos por unos tacos. Y si necesitas un lugar para dormir, aquí hay un sillón para ti. Te mando un abrazo enorme.";

const L04: Lesson = {
  id: "U44.L04",
  slug: "u44-l04",
  title: "¡Qué bueno que…!",
  profile: "ES",
  minutes: "12–14",
  objective: "React with empathy to good and bad news in a conversation, and offer help.",
  version: "1",
  after: ["U44.L03"],
  activities: [
    {
      id: "U44.L04.a01",
      kind: "explain",
      step: 5,
      title: "Reaccionar y cuidar la conversación",
      concepts: ["G61", "P19"],
      blocks: [
        { kind: "text", text: "**Buena noticia:** *¡Qué gusto que…! Me alegra mucho que… ¡Felicidades!* **Mala noticia:** *Qué pena que… Siento mucho que… ¿Cómo te sientes? ¿Te puedo ayudar en algo?* **Preocupante:** *Me preocupa que… Ojalá que…*" },
        {
          kind: "examples",
          items: [
            { es: "—Me corrieron del trabajo. —¡No! Qué pena, de veras. ¿Cómo estás?", en: "*me corrieron* = I got fired (Mexico, colloquial) [V]" },
            { es: "—Ya tengo una entrevista en otra empresa. —¡Qué bueno que tengas otra opción tan rápido!", en: "" },
            { es: "Cuenta conmigo.", en: "Count on me." },
          ],
        },
        { kind: "note", text: "**In English:** after reacting, ask how they are or offer help: that's how you look after the conversation." },
      ],
    },
    write("U44.L04.a02", CARD.sientoMucho, "*Completa*: —Mi mamá está en el hospital. —Siento mucho que tu mamá ___ (estar) enferma.", ["esté"], "*Siento mucho que* + subjunctive: *esté*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [emotionInd("está", "esté"), { answer: "este", feedback: "*Esté* needs its accent mark (*este* = this).", tag: "subjuntivo-tilde" }],
    }),
    write("U44.L04.a03", CARD.queBueno, "*Completa*: —¡Me dieron la beca! —¡Qué bueno que te la ___ (dar, ellos)!", ["dieron"], "In Mexico, for something that already happened: *¡qué bueno que te la dieron!* [V]", {
      activityType: "GU",
      placeholder: "el verbo",
      accepted: [{ answer: "hayan dado", feedback: "Correct too (the perfect subjunctive, coming at B2). In Mexico *qué bueno que te la dieron* is the everyday way." }],
    }),
    pick("U44.L04.a04", CARD.quePena, "«Me corrieron del trabajo.» ¿Qué contestas?", ["¡Qué bueno que tengas tiempo libre!", "Qué pena, de veras. ¿Cómo estás? ¿Te puedo ayudar en algo?"], 1, "Bad news: sympathy, then a question or help.", {
      wrong: { 0: { feedback: "That sounds like you're happy about it. Bad news: *qué pena… ¿te puedo ayudar en algo?*", tag: "reaccion-inadecuada" } },
    }),
    turn(
      "U44.L04.a05",
      CARD.queBueno,
      "Toño te llama con una noticia. *Reacciona.*",
      GOOD_NEWS,
      `^${GOOD}(?!.*(qu[eé] pena|lo siento|siento mucho))${NO_IND_EMO}${notCopy(GOOD_NEWS)}${PARA}$`,
      "What counts: a happy reaction (*¡felicidades!, me da gusto que…, qué bueno que…*).",
      { long: true, scene: TONO("¡Adivina! Me dieron el trabajo en Monterrey. Empiezo en enero.") },
    ),
    turn(
      "U44.L04.a06",
      CARD.mePreocupa,
      "Ahora te cuenta lo difícil. *Reacciona* con un sentimiento y una pregunta de empatía.",
      HARD_NEWS,
      `^${withSubj(1, EMOTION)}${BAD}(?=.*\\?)${NO_IND_EMO}${NO_EMO_SAME}${notCopy(HARD_NEWS)}${PARA}$`,
      "What counts: a feeling with *que* + subjunctive (*me preocupa que tu mamá esté…*) and a question (*¿cómo te sientes?*).",
      { long: true, scene: TONO("Pero hay un problema: Vale no se quiere mudar, y mi mamá está muy triste porque voy a estar lejos.") },
    ),
    turn(
      "U44.L04.a07",
      "G60",
      "Toño te pide un consejo. *Dáselo* con subjuntivo.",
      ADVICE,
      `^${withSubj(1, `(${INFLUENCE}|${VALUE})`)}${NO_IND_AFTER}${notCopy(ADVICE)}${PARA}$`,
      "What counts: advice with *te recomiendo que, te sugiero que, es importante que…* + subjunctive.",
      { long: true, scene: TONO("La verdad no sé qué hacer. ¿Tú qué harías?") },
    ),
    own(
      "U44.L04.a08",
      CARD.cuentaConmigo,
      "Tu amiga Caro tuvo una semana muy difícil. *Escríbele* un mensaje (80–120 palabras): cómo te sientes por lo que le pasó, y ofrece ayuda.",
      FRIEND_MSG,
      `^${words(65)}${withSubj(2, EMOTION)}${HELP}${NO_IND_EMO}${NO_EMO_SAME}${notCopy(FRIEND_MSG)}${PARA}$`,
      "What counts: at least 65 words, two feelings with *que* + subjunctive (*siento mucho que…, me alegra que…*) and an offer of help (*cuenta conmigo, si necesitas…*).",
      {
        long: true,
        scene: { kind: "dialogue", lines: [{ who: "Platícame · Caro", es: "Ay, amiga/amigo, qué semana. El lunes me corrieron del trabajo y el miércoles, con la tormenta, se me inundó el depa. Por suerte mis papás viven cerca." }] },
      },
    ),
    wrapup(
      "U44.L04.a09",
      ["You reacted to good and bad news, asked how Toño felt and gave him advice.", "Try the call out loud too: speaking is practice for now."],
      ["Next: the Unit 44 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U44.L05 — check

const DIARY: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Diario de Ji-woo (estudiante de intercambio, de Corea)",
      es: "Lunes. Hoy fue un día raro. En la mañana me sentí muy sola, porque extraño a mi familia y aquí todavía no tengo amigas. Pero en la tarde mi compañera de clase, Itzel, me invitó a comer a su casa. Su mamá hizo mole y me dio pena decirle que pica mucho para mí, así que me lo comí todo y tomé mucha agua. Me alegra que la familia de Itzel sea tan cariñosa: su abuelita me dijo «mija» toda la tarde. Lo único que me preocupa es la clase de estadística: el profesor habla muy rápido y no entiendo casi nada. Mañana le voy a pedir ayuda a Itzel. Ojalá que tenga tiempo.",
    },
  ],
};
const TEAM_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Equipo de ventas · Sofi", es: "¡Equipo! Me aceptaron en la maestría. Empiezo en agosto, pero sigo con ustedes." },
    { who: "Raúl", es: "Les aviso que mañana no vengo: mi hijo se rompió el brazo jugando futbol y lo van a enyesar." },
  ],
};
const TEAM_REPLY = "¡Muchas felicidades, Sofi! Me da mucho gusto que te hayan aceptado, te lo mereces. Raúl, qué pena lo de tu hijo; ojalá que se recupere pronto. No te preocupes por el trabajo.";
const MY_LIFE =
  "Ahora mismo me alegra mucho que mi hermana viva cerca, porque comemos juntas los domingos. También me encanta que en mi trabajo haya gente tan amable. Lo que me preocupa es el dinero: me preocupa que la renta suba otra vez este año y que no me alcance para ahorrar. Y me da un poco de miedo que mi papá maneje de noche, porque ya no ve bien. Pero en general estoy contenta y tranquila.";

const L05: Lesson = {
  id: "U44.L05",
  slug: "u44-l05",
  title: "Comprobación de la Unidad 44",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can name feelings, say how you feel about what others do, and react with empathy.",
  version: "1",
  after: ["U44.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U44.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: el diario de una estudiante de intercambio, formas mezcladas de las Unidades 42 a 44, el chat de un equipo de trabajo y un texto sobre tu vida ahora." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U44.L05.a02", CARD.sentirse, "*Lee el diario y contesta*: ¿cómo se sintió Ji-woo en la mañana, y por qué?", DIARY, ["(sola|alone|lonely|triste|sad)", "(famil|extra|miss|amig|friend)"], "Muy sola, porque extraña a su familia y no tiene amigas.", "*Me sentí muy sola, porque extraño a mi familia.*"),
    read("U44.L05.a03", CARD.meDaPena, "*Contesta*: ¿por qué se comió todo el mole?", DIARY, ["(pena|embarrass|verguenza|shy|decir|tell|say|rude|grosera|polite|educad)"], "Porque le dio pena decir que picaba mucho.", "*Me dio pena decirle que pica*: she was embarrassed to say so."),
    read("U44.L05.a04", CARD.meAlegra, "*Contesta*: ¿qué le alegra a Ji-woo?", DIARY, ["(famil|carin|warm|kind|abuel|itzel|loving|amable|nice)"], "Que la familia de Itzel sea tan cariñosa.", "*Me alegra que la familia de Itzel sea tan cariñosa.*"),
    read("U44.L05.a05", CARD.mePreocupa, "*Contesta*: ¿qué le preocupa, y qué va a hacer?", DIARY, ["(estadistic|statistic|clase|class|profesor|teacher)", "(ayuda|help|itzel|pedir|ask)"], "La clase de estadística; le va a pedir ayuda a Itzel.", "*Mañana le voy a pedir ayuda a Itzel.*"),
    write("U44.L05.a06", CARD.meSorprende, "*Completa*: «Me sorprende que Hana no ___ (saber) la noticia.»", ["sepa"], "*Saber → sepa* (irregular).", { placeholder: "el verbo", wrong: [emotionInd("sabe", "sepa")] }),
    write("U44.L05.a07", CARD.meEncanta, "*Completa*: «Me encanta ___ (cocinar, yo) para mis amigos.»", ["cocinar"], "You love it and you cook: the infinitive.", {
      placeholder: "el verbo",
      wrong: [sameSubject("que cocine", "cocinar"), sameSubject("que yo cocine", "cocinar")],
    }),
    write("U44.L05.a08", "G60", "*Completa*: «Es importante que ___ (traer, tú) tu identificación.»", ["traigas"], "*Traigo → traigas.*", {
      placeholder: "el verbo",
      wrong: [{ answer: "traes", feedback: "*Es importante que* + subjunctive: *traigas*.", tag: "valoracion-indicativo" }],
    }),
    write("U44.L05.a09", "G59", "*Completa*: «Ojalá que ___ (haber) lugar en el restaurante.»", ["haya"], "*Haber → haya.*", {
      placeholder: "el verbo",
      wrong: [{ answer: "hay", feedback: "*Ojalá* takes the subjunctive: *haya*.", tag: "ojala-indicativo" }],
    }),
    write("U44.L05.a10", CARD.harto, "*Escribe* en español: «I'm fed up with the noise.»", ["Estoy harto del ruido", "Estoy harta del ruido"], "*Estar harto/a de.*", {
      placeholder: "en español",
      wrong: [serEmotion("Soy harto del ruido", "estoy harto del ruido"), serEmotion("Soy harta del ruido", "estoy harta del ruido")],
    }),
    turn(
      "U44.L05.a11",
      CARD.queBueno,
      "*Contesta* en el chat del equipo: reacciona a las dos noticias.",
      TEAM_REPLY,
      `^${GOOD}${BAD}${withSubj(2, `(${EMOTION}|${TRIGGER})`)}${withSubj(1, EMOTION)}${NO_IND_EMO}${NO_IND_AFTER}${notCopy(TEAM_REPLY)}${PARA}$`,
      "What counts: a happy reaction for Sofi and sympathy for Raúl, with two subjunctives, at least one a feeling (*me da gusto que…*).",
      { long: true, scene: TEAM_CHAT },
    ),
    own(
      "U44.L05.a12",
      CARD.mePreocupa,
      "*Escribe* (80–100 palabras) qué te alegra y qué te preocupa de tu vida ahora.",
      MY_LIFE,
      `^${words(65)}${HAPPY_SUBJ}${UPSET_SUBJ}${NO_IND_EMO}${NO_EMO_SAME}${NO_SER}${notCopy(MY_LIFE)}${PARA}$`,
      "What counts: at least 65 words, something that makes you happy and something that worries you, each with *que* + subjunctive.",
      { long: true },
    ),
    wrapup(
      "U44.L05.a13",
      ["Unit 44 check done: feelings, emotion + subjunctive, and empathy.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 45, *No lo hagas*: telling friends what to do and not to do."],
    ),
  ],
};

export const UNIT_44: Unit = {
  id: "U44",
  slug: "u44",
  number: 44,
  level: "b1",
  course: "B1.3",
  title: "Me alegra que",
  english: "I'm glad that…",
  purpose:
    "Feelings with nuance (estoy orgullosa, me da pena, me siento aliviado), feelings about what others do with the subjunctive (me alegra que vengas, me preocupa que trabaje tanto) and the infinitive for yourself (me alegra verte). Then a family chat, reacting with empathy, and offering help.",
  note: "Me da pena (embarrassed), me da coraje (angry), me corrieron (fired), bendiciones and súper are Mexican and taught. ¡Qué bueno que llegaste! with the indicative is accepted for what already happened. The chats are made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
