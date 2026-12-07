// Builders shared by the B2 units (Unit 48 on): the present subjunctive
// after a conjunction (*para que, cuando, aunque…*), argument markers and
// concessions, and the B2 rubric note. Server-only, like the units that use
// them.
import { esc } from "./a1";
import { at } from "./a2";
import { CLITICS, IND_SLIP, SUBJ } from "./b1";

const END = "(?=[ ,.;:!?]|$)";

/**
 * More present indicatives that the generic subjunctive check would let
 * through (an *-er/-ir* form ends in *-e*, an *-ar* form in *-a*): the slips
 * the B2 clauses name (*para que vive, cuando llega, aunque cuesta*).
 */
const IND_MORE =
  "(vive|viven|vives|come|comen|comes|aprende|aprenden|entiende|entienden|entiendes|escribe|escriben|lee|leen|corre|corren|sube|suben|abre|abren|decide|deciden|recibe|reciben|bebe|beben|cree|creen|crees|debe|deben|debes|vende|venden|pierde|pierden|pierdes|siente|sienten|sientes|prefiere|prefieren|cuesta|cuestan|olvida|olvidan|olvidas|entra|entras|entran|compra|compras|compran|juega|juegas|juegan|cierra|cierran|empieza|empiezan|piensa|piensan|encuentra|encuentran|ocurre|sucede|existe|existen|sirve|sirven|conoce|conocen|parece|parecen|ofrece|ofrecen|crece|crecen|cae|caen|trae|traen|lleva|llevan|toma|toman|necesita|necesitan|paga|pagan|cambia|cambian|usa|usan|deja|dejan|queda|quedan|termina|terminan|funciona|funcionan|termina|regresa|regresan|regresas|sale|salen|vuelven|tienen|hacen|ponen|dicen|saben|pueden|quieren|vienen|son|hay|haces|tienes|vienes|sales|sabes|puedes|quieres|enoja|enojan|moja|mojan|despierta|despiertan|acuesta|acuestan|levanta|levantan|baña|bañan|preocupa|preocupan|cansa|aburre|aburren|ensucia|rompe|rompen|apaga|apagan|prende|prenden|limpia|limpian|lava|lavan|cocina|cocinan|espera|esperan|esperas|llama|llamas|llaman|avisa|avisas|avisan|manda|mandas|mandan|baja|bajan|sube|empieza|empiezas|acaba|acabas|acaban|cierra|abres|cierras|olvidas|ganas|gana|ganan|trabaja|trabajan|viaja|viajan|viajas|habla|hablan|hablas|acepta|aceptan|fuma|fuman|fumas|incluye|incluyen|cuida|cuidan|maneja|manejan|enseña|enseñan|cobra|cobran|arregla|arreglan|presta|prestan|abre|cocina|vende|cuenta|cuentan|entiende|ayudan|llegan|hablamos|baila|bailan|organiza|organizan|canta|cantan|camina|caminan|escucha|escuchan|explica|explican|resuelve|resuelven|platica|platican|prepara|preparan|atiende|atienden|contesta|contestan|respeta|respetan|ríe|ríen)";
export const IND = `(${IND_SLIP}|${IND_MORE})`;

/**
 * A conjunction followed by a present subjunctive (and not by a frequent
 * indicative or future): *para que entres, cuando llegues, aunque llueva*.
 * `conj` is grouped here, so an alternation is safe.
 */
export const subjAfter = (conj: string) => `(^|[ ¿¡,])(${conj}) ${CLITICS}(?!${IND}${END})${SUBJ}${END}`;
/** At least n conjunctions with their subjunctive. */
export const subjAfterN = (n: number, conj: string) => `(?=(.*?${subjAfter(conj)}){${n}})`;
/** No frequent indicative (or future) right after the conjunction (*para que entras, cuando llegarás*). */
export const noIndAfter = (conj: string) => `(?!.*${at(`(${conj}) ${CLITICS}${IND}`)})`;

/** *Para* + infinitive (same subject): *para comprar, para no olvidarme*. */
export const PARA_INF = "para (no )?[a-záéíóúñü]+(ar|er|ir)(me|te|se|lo|la|los|las|le|les|nos)?";
/** Purpose with a change of subject (G70). */
export const PARA_QUE = "(para que|a fin de que|con el fin de que)";
/** *Para que yo…* + subjunctive with the same subject is the slip the lesson names (*vine para que yo te ayude*). */
export const NO_PARA_QUE_YO = `(?!.*${at("para que yo")})`;

/** Cause and consequence connectors (G65, B1). */
export const CAUSE = "(porque|ya que|como|puesto que|por eso|as[ií] que|entonces|por lo tanto|debido a)";
/** Contrast to face an objection (G65): *pero, sin embargo, aunque, aun así*. */
export const CONTRAST = "(pero|sin embargo|aunque|aun as[ií]|de todos modos|de todas formas|a pesar de|si bien|no obstante)";

/** The note for open texts checked with a B2 rubric (CB2-5, curriculum §10.3). */
export const RUBRIC_NOTE = "B2 rubric: the points listed are checked now; overall judgement (relevance, flow, accuracy) is «pendiente de revisión» until the tutor can mark it.";

// ---------------------------------------------------------------------------
// Hypotheses and the imperfect subjunctive (B2.2, Unit 54 on)

/** An optional subject pronoun before the verb (*si yo fuera…*). */
export const PRON = "((yo|t[uú]|[eé]l|ella|usted|nosotros|nosotras|ellos|ellas|ustedes) )?";
/**
 * An imperfect subjunctive in *-ra* (or *-se*, recognised): *hablara,
 * tuviéramos, fueran, leyera, hablase*. Words like *para, cara, ahora* are
 * excluded.
 */
export const IMP_SUBJ =
  "(?!(para|cara|clara|ahora|hora|afuera|pera|madera|carrera|era|eras|eran|éramos|fiera|sera|tierra|guerra|perra|barra|parra)(?=[ ,.;:!?]|$))([a-záéíóúñü]*(ara|aras|áramos|aramos|aran|iera|ieras|iéramos|ieramos|ieran|yera|yeras|yéramos|yeran|era|eras|éramos|eran|ase|ases|ásemos|asen|iese|ieses|iésemos|iesen))";
/** A conditional: *iría, tendríamos, harían* (nouns in *-ería* like *enfermería, panadería* excluded). */
export const COND =
  "(?!(enfermer|panader|librer|cafeter|carnicer|pescader|joyer|papeler|tortiller|lavander|zapater|ferreter|galer|loter|ingenier|tesorer|porter|bater|categor|teor|mayor|histor|glor|memor|secretar|primar|diar|feri|seri|alegr|energ|pizzer|frutar|verdular|panaderi)[a-záéíóúñü]*(?=[ ,.;:!?]|$))[a-záéíóúñü]*(ar|er|ir|dr|br|rr)(í|i)(a|as|amos|an)";
/** *Si* + imperfect subjunctive (an unreal condition). */
export const SI_IRREAL = `si ${PRON}${CLITICS}${IMP_SUBJ}`;
/** Never the conditional after *si* (*si tendría*). */
export const NO_SI_COND = `(?!.*${at(`si ${PRON}${CLITICS}${COND}`)})`;
/** Never the present subjunctive after *si* (*si tenga*). */
export const NO_SI_PRES_SUBJ = `(?!.*${at(`si ${PRON}${CLITICS}(tenga|tengas|tengamos|tengan|sea|seas|seamos|sean|pueda|puedas|podamos|puedan|haya|hayas|vaya|vayas|sepa|sepas|est[eé]|est[eé]s|haga|hagas|quiera|quieras|viva|vivas|gane|ganes)`)})`;
/** *Ojalá* + imperfect subjunctive (an unlikely wish). */
export const OJALA_IMP = `ojal[aá]( que)? ${PRON}${CLITICS}${IMP_SUBJ}`;
/** Never the conditional after *ojalá* or *como si* (*ojalá podría, como si sería*). */
export const NO_OJALA_COND = `(?!.*${at(`(ojal[aá]( que)?|como si) ${PRON}${CLITICS}${COND}`)})`;

/** A past participle, regular or irregular: *sabido, venido, hecho, visto, puesto*. */
export const PART = "[a-záéíóúñü]+(ado|ada|ido|ída|ído|cho|to)";
/** *había* + participle. */
export const PLUSC = `(hab[ií]a|hab[ií]as|hab[ií]amos|hab[ií]an) ${PART}`;
/** *Si* + past perfect subjunctive (an unreal past condition): *si hubiera sabido*. */
export const SI_PAST = `si ${PRON}${CLITICS}(hubiera|hubieras|hubi[eé]ramos|hubieran|hubiese|hubieses|hubiesen) ${PART}`;
/** A perfect conditional result (*habría venido*; *hubiera venido*, frequent in Mexico, also counts), not right after *si*. */
export const COND_PERF = `(?<!si )(?<!si (yo|t[uú]|me|te|se|nos|le|les|lo|la|no) )(habr[ií]a|habr[ií]as|habr[ií]amos|habr[ií]an|hubiera|hubieras|hubi[eé]ramos|hubieran) ${PART}`;
/** Never *si habría*. */
export const NO_SI_HABRIA = `(?!.*${at(`si ${PRON}${CLITICS}habr[ií](a|as|amos|an)`)})`;

// Past triggers + imperfect subjunctive (Unit 55 on)

/** Influence, wishes and value in the past or the conditional. */
export const PAST_INF =
  "(quer[ií]a|quer[ií]as|quer[ií]amos|quer[ií]an|quiso|quisieron|quisiera|ped[ií]a|ped[ií]an|pidi[oó]|pidieron|ped[ií]|pedimos|recomend[oó]|recomendaron|recomend[eé]|recomendaba|aconsej[oó]|aconsejaron|aconsejaba|prohibi[oó]|prohibieron|prohib[ií]a|prohib[ií]an|permiti[oó]|permitieron|permit[ií]a|dejaba|dejaban|dej[oó]|dejaron|exig[ií]a|exigi[oó]|exig[ií]an|esperaba|esperaban|necesitaba|necesitaban|prefer[ií]a|prefer[ií]an|ser[ií]a mejor|ser[ií]a bueno|era importante|era necesario|gustar[ií]a)";
/** Emotion in the past. */
export const PAST_EMO =
  "(alegr[oó]|alegraba|molest[oó]|molestaba|sorprendi[oó]|sorprend[ií]a|preocup[oó]|preocupaba|doli[oó]|encant[oó]|encantaba|gust[oó]|gustaba|enoj[oó]|enojaba|dio (mucho )?(gusto|pena|miedo|coraje|risa)|daba (mucho )?(gusto|pena|miedo|coraje|risa))";
export const PAST_TRIG = `(${PAST_INF}|${PAST_EMO})`;
/** A past trigger (or *dijo que* asking) + imperfect subjunctive. */
export const PAST_SUBJ = `(${PAST_TRIG}|dijo|dijeron|dec[ií]a|dec[ií]an) que ${PRON}${CLITICS}${IMP_SUBJ}`;

// Guessing about the past and the perfect subjunctive (Unit 58 on)

/** A participle after *haber*, which never changes (*habrá salido*): not feminine, and not frequent nouns in -to/-cho (*habrá mucho, habría un rato*). */
export const HPART =
  "(?!(mucho|muchos|tanto|tantos|junto|juntos|gusto|texto|resto|cuarto|rato|momento|centro|asunto|contacto|proyecto|objeto|alto|plato|platos|boleto|boletos|auto|autos|puesto de)(?=[ ,.;:!?]|$))[a-záéíóúñü]+(ado|ido|ído|cho|to)";
/** Future perfect: *habrá salido* (a guess about what has just happened). */
export const FUT_PERF = `(habr[eé]|habr[aá]s|habr[aá]|habremos|habr[aá]n) ${HPART}`;
/** Perfect conditional of probability: *se habría ido* (a guess about a moment in the past). */
export const COND_PERF_GUESS = `(habr[ií]a|habr[ií]as|habr[ií]amos|habr[ií]an) ${HPART}`;
/** A guess about the past with a compound tense. */
export const GUESS_PAST = `(${FUT_PERF}|${COND_PERF_GUESS})`;
/** Any guess: a compound tense, a simple future or conditional of probability (*estará, serían*), or *a lo mejor, tal vez, seguramente*. */
export const GUESS_ANY = `(${GUESS_PAST}|a lo mejor|tal vez|quiz[aá]s?|seguramente|probablemente|(estar|tendr|ser|andar|habr)([aá]|[aá]n|[ií]a|[ií]an))`;
/** Perfect subjunctive: *haya llegado*. */
export const PERF_SUBJ = `(haya|hayas|hayamos|hayan) ${HPART}`;
/** No regularised participles after any *haber* (*haya ponido, habrá hacido*). */
export const NO_REGULARISED_PART = `(?!.*${at("(he|has|ha|hemos|han|hab[ií]a|hab[ií]as|hab[ií]amos|hab[ií]an|haya|hayas|hayamos|hayan|habr[eé]|habr[aá]s|habr[aá]|habremos|habr[aá]n|habr[ií]a|habr[ií]as|habr[ií]amos|habr[ií]an|hubiera|hubieras|hubi[eé]ramos|hubieran) (ponido|hacido|decido|escribido|abrido|rompido|volvido|morido|vido|cubrido|resolvido|devolvido|descubrido)")})`;

// ---------------------------------------------------------------------------
// Unit 61: formal emails (shared with the B2.3 course check)

/** A formal greeting. */
export const GREET = "(estimad[oa]s?|a quien corresponda|distinguid[oa]s?)";
/** The reason for writing. */
export const MOTIVE = "(le escribo|les escribo|me dirijo a usted|me dirijo a ustedes|me pongo en contacto|el motivo de)";
/** A formal closing. */
export const CLOSE = "(quedo atent[oa]|quedamos atent[oa]s|atentamente|saludos cordiales|cordialmente|agradezco de antemano|le agradezco|les agradezco|reciba un cordial saludo|sin otro particular|quedo a sus [oó]rdenes|en espera de su respuesta)";
/** A polite request: conditional or *le solicito*. */
export const POLITE = "(le agradecer[ií]a|les agradecer[ií]a|podr[ií]a|podr[ií]an|ser[ií]a posible|quisiera|me gustar[ií]a|le solicito|les solicito|le pedir[ií]a|les pedir[ií]a)";
/** *Oye* the tú interjection, not the verb *oír* (*la música se oye fuerte, usted no oye*). */
export const OYE_TU = "(?<!(se|no|lo|la|le|me|nos|ya|[eé]l|ella|usted|nadie|quien|que) )oye";
/** No *tú* in a formal text (*¿me puedes…?, te escribo, tu pedido*). */
export const NO_TU = `(?!.*${at(`(puedes|podr[ií]as|tienes|quieres|te|ti|t[uú]|tus|contigo|eres|est[aá]s|sabes|mandas|env[ií]as|${OYE_TU}|querid[oa]s?)`)})`;
/** No comma after a formal greeting (*Estimado señor Ramírez,*). */
export const NO_GREET_COMMA = `(?!.*${at(`${GREET}( [a-záéíóúñü.]+){0,4},`)})`;
/** No shouting or insults in a complaint. */
export const CALM = `(?!.*!{2,})(?!.*\\?{2,})(?!.*${at("(idiotas?|in[uú]til(es)?|incompetentes?|rateros?|ladr[oó]n(es)?|estafadores?|basura|p[eé]sim[oa]s?)")})`;
/** A deadline: *en un plazo de diez días hábiles, a más tardar el viernes*. */
export const DEADLINE = "(plazo|d[ií]as h[aá]biles|a m[aá]s tardar|antes del?|en (los pr[oó]ximos )?[0-9a-z]+ d[ií]as)";
/** Everything a formal email needs. */
export const FORMAL_EMAIL = `(?=.*${at(GREET)})(?=.*${at(MOTIVE)})(?=.*${at(CLOSE)})${NO_TU}${NO_GREET_COMMA}`;

// ---------------------------------------------------------------------------
// Argumentative texts (Unit 53 on; rubric A) and summaries (Unit 62 on)

/** Markers that organise an argument (G85). */
export const ARG_MARK =
  "(hoy en d[ií]a|se habla mucho de|en primer lugar|en segundo lugar|en tercer lugar|primero|por un lado|por otro lado|adem[aá]s|por [uú]ltimo|por ejemplo|es decir|por lo tanto|en conclusi[oó]n|en resumen|en definitiva|as[ií] que|sin embargo|en cambio|no obstante|aun as[ií]|de todos modos)";
/** A concession (U50). */
export const CONCEDE = "(aunque|es cierto que|es verdad que|si bien|a pesar de|tiene raz[oó]n|tienes raz[oó]n|reconozco que|entiendo que)";
/** A clear position. */
export const STANCE = "(estoy a favor|estoy en contra|creo que|pienso que|considero que|me parece que|mi postura|en mi opini[oó]n|desde mi punto de vista|yo s[ií] (creo|pienso)|no creo que)";
/** A closing marker. */
export const ARG_CLOSE = "(en resumen|en conclusi[oó]n|en definitiva|para terminar|para cerrar|en pocas palabras|por lo tanto)";
/** At least n of the patterns, each a different one. */
export function distinctN(n: number, patterns: readonly string[]): string {
  const combos: string[] = [];
  const walk = (from: number, chosen: number[]) => {
    if (chosen.length === n) return void combos.push(chosen.map((i) => `(?=.*${patterns[i]})`).join(""));
    for (let i = from; i < patterns.length; i++) walk(i + 1, [...chosen, i]);
  };
  walk(0, []);
  return `(${combos.join("|")})`;
}
/** No run of six words copied from the source (punctuation between them ignored; runs with names are allowed). */
export function noCopyFrom(source: string): string {
  const tokens = source
    .replace(/[«»"“”¿¡()]/g, "")
    .split(/\s+/)
    .map((w) => w.replace(/[.,;:!?]+$/, ""))
    .filter(Boolean);
  const grams = new Set<string>();
  for (let i = 0; i + 6 <= tokens.length; i++) {
    const run = tokens.slice(i, i + 6);
    // Runs with a capitalised word (names such as *Museo del Ferrocarril de Santa María*) may be repeated.
    if (run.some((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))) continue;
    grams.add(run.map((w) => esc(w.toLowerCase())).join("[.,;:]? "));
  }
  return `(?!.*(${[...grams].join("|")}))`;
}
