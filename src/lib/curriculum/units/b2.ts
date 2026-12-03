// Builders shared by the B2 units (Unit 48 on): the present subjunctive
// after a conjunction (*para que, cuando, aunque…*), argument markers and
// concessions, and the B2 rubric note. Server-only, like the units that use
// them.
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
