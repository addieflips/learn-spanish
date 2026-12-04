// Quality checks for the vocabulary catalogue (Tarjeta 06 §9).
//
// Two severities:
//   - "error": the data is broken or breaks a rule that is never a judgement
//     call (unknown ids, impossible values, a draft used in a lesson, an
//     article that contradicts the gender). CI fails on any error.
//   - "aviso": something a person should look at (a likely duplicate, a
//     Spain-default word, an example that does not show the word). Automated
//     checks find candidates; people decide (Tarjeta 06 §9: "las decisiones
//     lingüísticas importantes deben poder revisarse y aprobarse por una persona").
//     Warnings go to the vocabulary report, not to CI.
import { LESSONS_BY_ID, UNITS } from "../curriculum";
import { DECKS } from "../decks";
import { DECK_FUNCTIONS, FUNCTIONS_BY_ID } from "./functions";
import { ACTIVITY_TYPES } from "./mastery";
import { COMMON_ERROR_KINDS, TRACKS } from "./types";

const TRACK_SET = new Set<string>(TRACKS);
const ERROR_KINDS = new Set<string>(COMMON_ERROR_KINDS);
const DECK_SLUGS = new Set(DECKS.map((d) => d.slug));
/** Every error tag a lesson puts on a wrong answer. */
const LESSON_TAGS = new Set(
  UNITS.flatMap((u) =>
    u.lessons.flatMap((l) =>
      l.activities.flatMap((a) => {
        if (a.kind === "choice") return Object.values(a.wrong ?? {}).flatMap((w) => (w.tag ? [w.tag] : []));
        if (a.kind === "type") return [...(a.wrong ?? []), ...(a.accepted ?? [])].flatMap((w) => (w.tag ? [w.tag] : []));
        return [];
      }),
    ),
  ),
);
import { CATEGORIES_BY_ID } from "./categories";
import {
  CONTRAST_DECK,
  FEMININE_WITH_EL,
  fold,
  normalize,
  regularPlural,
  withoutArticle,
  type CurriculumTerm,
  type VocabularyCatalogue,
} from "./catalog";
import { ENRICHED, COURSE_LINK_OVERRIDES } from "./enriched";
import { SITUATIONS } from "./groups";
import { NEW_ENTRIES_SOURCE } from "./data/new-entries";
import { SKIP_REASONS, TERM_LINKS, TERM_SKIPS } from "./data/curriculum-decisions";
import { LEVEL_ENRICHMENT } from "./data/level-enrichment";
import curriculumTerms from "./data/curriculum-terms.json";
import {
  CEFR_LEVELS,
  CONTENT_STATUSES,
  MEXICAN_USES,
  PARTS_OF_SPEECH,
  PUBLISHABLE_STATUSES,
  REGISTERS,
  RELATION_TYPES,
  VARIETIES,
  type VocabularyMeaning,
} from "./types";

export type Severity = "error" | "aviso";

export interface Issue {
  severity: Severity;
  /** Short check code, e.g. "articulo-genero". */
  check: string;
  /** The sense, entry or reference the issue is about. */
  id?: string;
  message: string;
}

/** What each check looks for, for the report. */
export const CHECKS: Record<string, { severity: Severity; area: string; description: string }> = {
  "id-duplicado": { severity: "error", area: "Duplicados", description: "Dos sentidos o dos entradas con el mismo id" },
  "valor-invalido": { severity: "error", area: "Estructura", description: "Un campo con un valor fuera de su lista (nivel, registro, estado…)" },
  "referencia-rota": { severity: "error", area: "Estructura", description: "Un id que no existe (categoría, situación, sentido, lección)" },
  "publicacion": { severity: "error", area: "Contenido pedagógico", description: "Un borrador o un elemento archivado usado en una lección o un grupo; un «aprobado» sin revisor" },
  "articulo-genero": { severity: "error", area: "Gramática", description: "El artículo contradice el género" },
  "registro": { severity: "error", area: "Español mexicano", description: "Lo vulgar solo puede ser receptivo y desde C1; lo receptivo no puede pedirse en producción" },
  "nivel-sin-fuente": { severity: "error", area: "Contenido pedagógico", description: "Un nivel MCER asignado sin decir de dónde viene" },
  "signos": { severity: "error", area: "Gramática", description: "¿? o ¡! sin pareja en un ejemplo" },
  "entrada-nueva": { severity: "error", area: "Duplicados", description: "Una entrada nueva que repite un sentido existente, con un id sin «v-» o publicada sin revisión" },
  "duplicado-probable": { severity: "aviso", area: "Duplicados", description: "La misma palabra con la misma categoría gramatical en dos sentidos que no están declarados como alias" },
  "genero-dudoso": { severity: "aviso", area: "Gramática", description: "Terminación que no suele ir con ese género (puede ser una excepción real)" },
  "plural-dudoso": { severity: "aviso", area: "Gramática", description: "Plural distinto del que dan las reglas" },
  "variante-de-espana": { severity: "aviso", area: "Español mexicano", description: "Palabra habitual en España y poco natural en México, sin etiqueta regional" },
  "vosotros": { severity: "aviso", area: "Español mexicano", description: "Formas de vosotros en un ejemplo que no está etiquetado como de España" },
  "ejemplo-sin-palabra": { severity: "aviso", area: "Contenido pedagógico", description: "El ejemplo no muestra la palabra" },
  "ejemplo-repetido": { severity: "aviso", area: "Contenido pedagógico", description: "El mismo ejemplo en varios sentidos" },
  "traduccion": { severity: "aviso", area: "Traducciones", description: "Traducción igual al español o verbo sin «to»" },
  "sin-categoria": { severity: "aviso", area: "Organización", description: "Sentido sin categoría" },
  "definicion-compleja": { severity: "aviso", area: "Contenido pedagógico", description: "Definición demasiado larga para el nivel" },
  "grupo-pobre": { severity: "aviso", area: "Organización", description: "Grupo o sección con muy pocas palabras" },
  "error-frecuente": { severity: "error", area: "Interferencia del inglés", description: "Un error frecuente con un tipo, una actividad, un sentido o una etiqueta de lección que no existen, o sin ejemplos" },
  "funcion": { severity: "error", area: "Organización", description: "Una función comunicativa o una especialización fuera de su lista" },
  "cambio": { severity: "error", area: "Versionado", description: "Un registro de cambios de un sentido que no existe, sin campos o sin resumen" },
  "enlace-ambiguo": { severity: "aviso", area: "Integración con cursos", description: "Una palabra de una lección coincide con varios sentidos: una persona debe elegir" },
};

const STATUS = new Set<string>(CONTENT_STATUSES);
const LEVELS = new Set<string>(CEFR_LEVELS);
const POS = new Set<string>(PARTS_OF_SPEECH);
const REG = new Set<string>(REGISTERS);
const VAR = new Set<string>(VARIETIES);
const MXU = new Set<string>(MEXICAN_USES);
const REL = new Set<string>(RELATION_TYPES);

/** Masculine nouns in -a and feminine nouns in -o that are correct. */
const MASCULINE_IN_A = new Set([
  "día", "mapa", "problema", "sistema", "programa", "idioma", "tema", "clima", "planeta", "sofá", "papá",
  "drama", "poema", "esquema", "dilema", "fantasma", "panorama", "cometa", "tranvía", "diploma", "lema",
  "síntoma", "enigma", "dogma", "aroma", "pijama", "piyama", "guardia", "policía", "cura", "atleta", "artista",
]);
const FEMININE_IN_O = new Set(["mano", "foto", "moto", "radio", "libido", "modelo", "testigo", "soprano", "seño", "macro"]);

/**
 * Words that are the everyday choice in Spain but sound foreign in Mexico,
 * with the Mexican word. Only the clear cases; each warning is for a person
 * to confirm (Tarjeta 04 §10.6: Spain usage is accepted, never the default).
 */
const SPAIN_DEFAULT: Record<string, string> = {
  coche: "carro",
  ordenador: "computadora",
  zumo: "jugo",
  móvil: "celular",
  billete: "boleto",
  ascensor: "elevador",
  gafas: "lentes",
  patata: "papa",
  melocotón: "durazno",
  nevera: "refrigerador",
  aparcar: "estacionar",
  camarero: "mesero",
  vale: "sale / está bien",
  guay: "padre / chido",
  tiza: "gis",
  zapatillas: "tenis",
  aseo: "baño",
  coger: "tomar / agarrar",
  conducir: "manejar",
};

// The pronoun "os" and the vosotros verb endings (habláis, coméis); "-ís" is
// left out because it also ends ordinary words (país, maíz).
const VOSOTROS = /(?<![\p{L}])(vosotros|vosotras|os)(?![\p{L}])|\p{L}+(?<!s)(?:áis|éis)(?![\p{L}])/iu; // not dieciséis

export function validateCatalogue(c: VocabularyCatalogue): Issue[] {
  const issues: Issue[] = [];
  const SITUATION_IDS = new Set([...SITUATIONS, ...c.situations].map((s) => s.id));
  const add = (check: string, message: string, id?: string) =>
    issues.push({ severity: CHECKS[check].severity, check, message, ...(id ? { id } : {}) });

  // Ids ---------------------------------------------------------------------
  const seen = new Set<string>();
  for (const m of c.meanings) {
    if (seen.has(m.id)) add("id-duplicado", `Sentido repetido: ${m.id}`, m.id);
    seen.add(m.id);
  }
  const seenEntries = new Set<string>();
  for (const e of c.entries) {
    if (seenEntries.has(e.id)) add("id-duplicado", `Entrada repetida: ${e.id}`, e.id);
    seenEntries.add(e.id);
    if (!STATUS.has(e.status)) add("valor-invalido", `Estado «${e.status}»`, e.id);
    for (const id of e.meaningIds) if (!c.meaningsById.has(id)) add("referencia-rota", `La entrada cita ${id}`, e.id);
  }

  // Each sense --------------------------------------------------------------
  const linkedProductive = new Set(c.courseLinks.filter((l) => l.depth === "productivo").map((l) => l.meaningId));
  for (const m of c.meanings) {
    checkMeaning(m, add, linkedProductive.has(m.id));
    for (const id of m.situationIds) if (!SITUATION_IDS.has(id)) add("referencia-rota", `Situación «${id}»`, m.id);
  }

  // Forms -------------------------------------------------------------------
  for (const f of c.forms) {
    const m = c.meaningsById.get(f.meaningId);
    if (!m) {
      add("referencia-rota", `Forma de un sentido que no existe: ${f.meaningId}`);
      continue;
    }
    const head = f.singular ?? withoutArticle(m.es);
    if (f.articleDef === "la" || f.articleDef === "las") {
      if (f.gender && f.gender !== "femenino") add("articulo-genero", `«${f.articleDef} ${head}» marcado como ${f.gender}`, m.id);
    }
    if (f.articleDef === "los" && f.gender === "femenino") add("articulo-genero", `«los ${head}» marcado como femenino`, m.id);
    if (f.articleDef === "el" && f.gender === "femenino" && !FEMININE_WITH_EL.has(head.split(" ")[0])) {
      add("articulo-genero", `«el ${head}» marcado como femenino`, m.id);
    }
    if (f.singular && f.gender) {
      // In a compound (el fin de semana, el agua fresca) the first word carries the gender.
      const w = f.singular.split(" ")[0];
      if (f.gender === "masculino" && /a$/.test(w) && !MASCULINE_IN_A.has(w) && !/(ista|día|grama|sistema|digma)$/.test(w)) {
        add("genero-dudoso", `«el ${w}»: masculino terminado en -a`, m.id);
      }
      if (f.gender === "femenino" && /o$/.test(w) && !FEMININE_IN_O.has(w)) {
        add("genero-dudoso", `«la ${w}»: femenino terminado en -o`, m.id);
      }
    }
    if (f.singular && f.plural) {
      const expected = regularPlural(f.singular);
      if (expected && expected !== f.plural) add("plural-dudoso", `${f.singular} → ${f.plural} (la regla da ${expected})`, m.id);
    }
  }

  // Examples ----------------------------------------------------------------
  const exampleCount = new Map<string, string[]>();
  for (const ex of c.examples) {
    const m = c.meaningsById.get(ex.meaningId);
    if (!m) {
      add("referencia-rota", `Ejemplo de un sentido que no existe: ${ex.id}`);
      continue;
    }
    if (count(ex.es, "¿") !== count(ex.es, "?") || count(ex.es, "¡") !== count(ex.es, "!")) {
      add("signos", `«${ex.es}»`, m.id);
    }
    if (ex.situationId && !SITUATION_IDS.has(ex.situationId)) add("referencia-rota", `Situación «${ex.situationId}»`, ex.id);
    const spain = m.regions.includes("es-ES");
    if (!spain && VOSOTROS.test(ex.es) && !/\b(vosotros|vosotras)\b/i.test(m.es)) add("vosotros", `«${ex.es}»`, m.id);
    if (m.pos !== "frase" && !showsWord(m, ex.es)) add("ejemplo-sin-palabra", `«${withoutArticle(m.es)}» no aparece en «${ex.es}»`, m.id);
    const key = normalize(ex.es);
    exampleCount.set(key, [...(exampleCount.get(key) ?? []), m.id]);
  }
  for (const [text, ids] of exampleCount) {
    const distinct = [...new Set(ids)].filter((id) => !c.aliases.has(id));
    if (distinct.length > 1) add("ejemplo-repetido", `«${text}» en ${distinct.join(", ")}`, distinct[0]);
  }

  // Duplicates --------------------------------------------------------------
  const byKey = new Map<string, VocabularyMeaning[]>();
  for (const m of c.meanings) {
    if (c.aliases.has(m.id) || m.source.deckSlug === CONTRAST_DECK) continue;
    for (const part of m.es.split(/\s*\/\s*/)) {
      const key = `${fold(withoutArticle(part))}|${m.pos}`;
      const list = byKey.get(key) ?? [];
      if (!list.includes(m)) byKey.set(key, [...list, m]);
    }
  }
  for (const [key, list] of byKey) {
    if (list.length < 2) continue;
    // Different English means probably different senses (café/coffee, café/brown share no POS anyway).
    const sameMeaning = list.filter((m) => overlap(m.en, list[0].en));
    if (sameMeaning.length > 1) {
      add("duplicado-probable", `«${key.split("|")[0]}»: ${sameMeaning.map((m) => `${m.id} (${m.en})`).join(" · ")}`, sameMeaning[0].id);
    }
  }

  // New entries ---------------------------------------------------------------
  const existingKeys = new Map<string, string>();
  for (const m of c.meanings) {
    if (m.source.deckSlug === NEW_ENTRIES_SOURCE) continue;
    for (const part of m.es.split(/\s*\/\s*/)) existingKeys.set(`${fold(withoutArticle(part))}|${m.pos}`, m.id);
  }
  for (const m of c.meanings) {
    if (m.source.deckSlug !== NEW_ENTRIES_SOURCE) continue;
    if (!m.id.startsWith("v-")) add("entrada-nueva", `El id de una entrada nueva empieza con «v-»: ${m.id}`, m.id);
    const dup = existingKeys.get(`${fold(withoutArticle(m.es))}|${m.pos}`);
    if (dup) add("entrada-nueva", `«${m.es}» ya existe como ${dup}: declárala como alias o enlázala, no la dupliques`, m.id);
    if (PUBLISHABLE_STATUSES.includes(m.status) && !m.review?.by) add("entrada-nueva", "Publicada sin revisión registrada", m.id);
  }

  // Curriculum decisions -----------------------------------------------------
  const termSet = new Set((curriculumTerms as CurriculumTerm[]).map((t) => t.term));
  for (const [term, id] of Object.entries(TERM_LINKS)) {
    if (!termSet.has(term)) add("referencia-rota", `Enlace de término que ninguna lección nombra: «${term}»`);
    if (!c.meaningsById.has(id)) add("referencia-rota", `«${term}» enlazado a ${id}, que no existe`);
  }
  for (const [term, reason] of Object.entries(TERM_SKIPS)) {
    if (!termSet.has(term)) add("referencia-rota", `Término omitido que ninguna lección nombra: «${term}»`);
    if (!(reason in SKIP_REASONS)) add("valor-invalido", `Razón «${reason}» para «${term}»`);
    if (term in TERM_LINKS) add("valor-invalido", `«${term}» está a la vez enlazado y omitido`);
  }

  // Pre-A1/A1 enrichment (data/level-enrichment.ts) -------------------------
  // Checked for drafts too, so problems show up before review.
  for (const [id, item] of Object.entries(LEVEL_ENRICHMENT)) {
    const m = c.meaningsById.get(id);
    if (!m) {
      add("referencia-rota", `Enriquecimiento para ${id}, que no existe`);
      continue;
    }
    if (!STATUS.has(item.status)) add("valor-invalido", `Estado «${item.status}» en el enriquecimiento`, id);
    if (PUBLISHABLE_STATUSES.includes(item.status) && !item.review?.by) add("publicacion", "Enriquecimiento publicado sin revisión registrada", id);
    const words = item.definitionEs.split(/\s+/).length;
    const maxWords = definitionLimit(m.level);
    if (words > maxWords) add("definicion-compleja", `${words} palabras en la definición nueva (máximo ${maxWords} para ${m.level ?? "sin nivel"})`, id);
    if (fold(item.definitionEs).includes(fold(withoutArticle(m.es))) && withoutArticle(m.es).length > 3) {
      add("definicion-compleja", `La definición usa la palabra que define: «${item.definitionEs}»`, id);
    }
    for (const ex of item.examples) {
      if (!PUBLISHABLE_STATUSES.includes(item.status) && m.pos !== "frase" && !showsWord(m, ex.es)) {
        add("ejemplo-sin-palabra", `«${withoutArticle(m.es)}» no aparece en «${ex.es}» (borrador)`, id);
      }
      if (!/[.!?…»]$/.test(ex.es.trim())) add("signos", `Ejemplo sin puntuación final: «${ex.es}»`, id);
      if (count(ex.es, "¿") !== count(ex.es, "?") || count(ex.es, "¡") !== count(ex.es, "!")) add("signos", `¿? o ¡! sin pareja: «${ex.es}»`, id);
    }
  }

  // Aliases -----------------------------------------------------------------
  for (const [from, to] of c.aliases) {
    if (!c.meaningsById.has(from)) add("referencia-rota", `Alias desde un sentido que no existe: ${from}`);
    if (!c.meaningsById.has(to)) add("referencia-rota", `Alias hacia un sentido que no existe: ${to}`, from);
    if (c.aliases.has(to)) add("referencia-rota", `Alias en cadena: ${from} → ${to} → ${c.aliases.get(to)}`, from);
  }

  // Curated data ------------------------------------------------------------
  for (const id of Object.keys(ENRICHED)) if (!c.meaningsById.has(id)) add("referencia-rota", `Ampliación de un sentido que no existe: ${id}`);
  for (const r of c.relations) {
    if (!REL.has(r.type)) add("valor-invalido", `Relación «${r.type}»`, r.from);
    for (const id of [r.from, r.to]) if (!c.meaningsById.has(id)) add("referencia-rota", `Relación con ${id}`, r.from);
  }
  for (const col of c.collocations) {
    for (const id of [col.meaningId, ...(col.withMeaningIds ?? [])]) {
      if (!c.meaningsById.has(id)) add("referencia-rota", `Colocación «${col.es}» cita ${id}`, col.id);
    }
  }
  for (const v of c.variants) if (!VAR.has(v.variety)) add("valor-invalido", `Variedad «${v.variety}»`, v.meaningId);

  // Groups ------------------------------------------------------------------
  for (const g of c.groups) {
    if (g.situationId && !SITUATION_IDS.has(g.situationId)) add("referencia-rota", `Situación «${g.situationId}»`, g.id);
    const total = g.sections.reduce((n, s) => n + s.meaningIds.length, 0);
    if (total < 6) add("grupo-pobre", `«${g.titleEs}» tiene ${total} palabras`, g.id);
    for (const s of g.sections) {
      if (!s.meaningIds.length) add("grupo-pobre", `«${g.titleEs}»: sección «${s.kind}» vacía`, g.id);
      for (const id of s.meaningIds) {
        const m = c.meaningsById.get(id);
        if (!m) add("referencia-rota", `«${g.titleEs}» cita ${id}`, g.id);
        else if (!PUBLISHABLE_STATUSES.includes(m.status)) add("publicacion", `«${g.titleEs}» usa ${id} (${m.status})`, g.id);
      }
    }
  }

  // Course links ------------------------------------------------------------
  const lessons = new Set([...(curriculumTerms as CurriculumTerm[]).map((t) => t.lesson), ...LESSONS_BY_ID.keys()]);
  const termKeys = new Set((curriculumTerms as CurriculumTerm[]).map((t) => `${t.lesson}|${t.term}`));
  for (const key of Object.keys(COURSE_LINK_OVERRIDES)) {
    if (!termKeys.has(key)) add("referencia-rota", `Elección manual para un término que la lección no tiene: ${key}`);
    const target = COURSE_LINK_OVERRIDES[key];
    if (target && !c.meaningsById.has(target)) add("referencia-rota", `Elección manual hacia ${target}`, key);
  }
  for (const link of c.courseLinks) {
    const m = c.meaningsById.get(link.meaningId);
    if (!m) {
      add("referencia-rota", `Enlace a un sentido que no existe: ${link.meaningId}`);
      continue;
    }
    if (link.lesson && !lessons.has(link.lesson)) add("referencia-rota", `Lección ${link.lesson}`, m.id);
    if (!PUBLISHABLE_STATUSES.includes(m.status)) add("publicacion", `${link.lesson} usa ${m.id} (${m.status})`, m.id);
    if (link.needsReview) add("enlace-ambiguo", `${link.lesson} «${m.es}»: elegido ${m.id}`, m.id);
  }

  // Tarjeta 06 §16: functions, tracks, dialogues, deck views ------------------
  for (const m of c.meanings) {
    if (!TRACK_SET.has(m.track)) add("funcion", `Especialización «${m.track}»`, m.id);
    if (m.functionId && !FUNCTIONS_BY_ID.has(m.functionId)) add("funcion", `Función «${m.functionId}»`, m.id);
    if (!Number.isInteger(m.version) || m.version < 1) add("valor-invalido", `Versión «${m.version}»`, m.id);
  }
  for (const [deck, fn] of Object.entries(DECK_FUNCTIONS)) {
    if (!FUNCTIONS_BY_ID.has(fn)) add("funcion", `El mazo ${deck} usa la función «${fn}»`);
    if (!DECK_SLUGS.has(deck)) add("referencia-rota", `Función asignada a un mazo que no existe: ${deck}`);
  }
  for (const d of c.dialogues) {
    if (!LESSONS_BY_ID.has(d.lessonId)) add("referencia-rota", `Diálogo de una lección que no existe: ${d.id}`);
    for (const line of d.lines) for (const id of [...line.meaningIds, ...(line.knownIds ?? [])]) if (!c.meaningsById.has(id)) add("referencia-rota", `Diálogo ${d.id} cita ${id}`);
  }
  for (const dl of c.deckLinks) for (const id of dl.meaningIds) if (!c.meaningsById.has(id)) add("referencia-rota", `Mazo ${dl.deckSlug} cita ${id}`);

  // English-transfer errors (§6): a person reviews before publishing ---------
  const seenErrors = new Set<string>();
  for (const e of c.commonErrors) {
    if (seenErrors.has(e.id)) add("id-duplicado", `Error frecuente repetido: ${e.id}`, e.id);
    seenErrors.add(e.id);
    if (!ERROR_KINDS.has(e.kind)) add("error-frecuente", `Tipo «${e.kind}»`, e.id);
    if (!ACTIVITY_TYPES[e.activity]) add("error-frecuente", `Actividad «${e.activity}»`, e.id);
    if (!LEVELS.has(e.level)) add("valor-invalido", `Nivel «${e.level}»`, e.id);
    if (!STATUS.has(e.status)) add("valor-invalido", `Estado «${e.status}»`, e.id);
    if (!e.wrongExample.trim() || !e.fixedExample.trim() || !e.why.trim()) add("error-frecuente", "Falta la explicación o un ejemplo", e.id);
    if (normalize(e.wrongExample) === normalize(e.fixedExample)) add("error-frecuente", "El ejemplo corregido es igual al incorrecto", e.id);
    for (const id of e.meaningIds) {
      if (!c.meaningsById.has(id)) add("error-frecuente", `Cita ${id}, que no existe`, e.id);
      else if (c.aliases.has(id)) add("error-frecuente", `Cita el alias ${id}: usa ${c.aliases.get(id)}`, e.id);
    }
    for (const tag of e.errorTags) if (!LESSON_TAGS.has(tag)) add("error-frecuente", `Etiqueta «${tag}» que ninguna lección usa`, e.id);
    if (PUBLISHABLE_STATUSES.includes(e.status) && !e.review?.by) add("publicacion", "Error frecuente publicado sin revisión de una persona", e.id);
  }

  // Change log (§13) --------------------------------------------------------
  for (const ch of c.changes) {
    if (!c.meaningsById.has(ch.meaningId)) add("cambio", `Cambio de un sentido que no existe: ${ch.meaningId}`);
    if (!ch.fields.length || !ch.summary.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(ch.on)) add("cambio", "Cambio sin campos, resumen o fecha", ch.meaningId);
  }

  return issues;
}

function checkMeaning(m: VocabularyMeaning, add: (check: string, message: string, id?: string) => void, productive: boolean) {
  if (!POS.has(m.pos)) add("valor-invalido", `Categoría gramatical «${m.pos}» (tipo de tarjeta «${m.source.kind}»)`, m.id);
  if (m.level !== null && !LEVELS.has(m.level)) add("valor-invalido", `Nivel «${m.level}»`, m.id);
  if (m.level !== null && m.levelSource === "pendiente") add("nivel-sin-fuente", `Nivel ${m.level} sin fuente`, m.id);
  if (!REG.has(m.register)) add("valor-invalido", `Registro «${m.register}»`, m.id);
  if (!MXU.has(m.mexicanUse)) add("valor-invalido", `Uso en México «${m.mexicanUse}»`, m.id);
  if (!STATUS.has(m.status)) add("valor-invalido", `Estado «${m.status}»`, m.id);
  for (const r of m.regions) if (!VAR.has(r)) add("valor-invalido", `Variedad «${r}»`, m.id);
  for (const id of m.categoryIds) if (!CATEGORIES_BY_ID.has(id)) add("referencia-rota", `Categoría «${id}»`, m.id);
  if (!m.categoryIds.length) add("sin-categoria", `«${m.es}» (${m.source.deckSlug})`, m.id);
  if (m.status === "aprobado" && !m.review?.by) add("publicacion", "Aprobado sin revisor", m.id);

  if (m.register === "vulgar") {
    const late = m.level === "C1" || m.level === "C2";
    if (!m.receptiveOnly || !late) add("registro", "Vulgar: solo receptivo y desde C1", m.id);
  }
  if (m.receptiveOnly && productive) add("registro", "Receptivo solo, pero una lección lo pide en producción", m.id);

  const head = fold(withoutArticle(m.es));
  for (const [spain, mexico] of Object.entries(SPAIN_DEFAULT)) {
    if (head === fold(spain) && !m.regions.includes("es-ES")) add("variante-de-espana", `«${m.es}»: en México se dice «${mexico}»`, m.id);
  }

  // Loanwords and cognates (hospital, mole) are legitimate translations for nouns.
  if (normalize(m.en) === normalize(m.es) && !["frase", "sustantivo"].includes(m.pos)) {
    add("traduccion", `Traducción igual al español: «${m.en}»`, m.id);
  }
  if (m.pos === "verbo" && !/^to\b/i.test(m.en.trim()) && !/\s/.test(withoutArticle(m.es))) {
    add("traduccion", `Verbo sin «to»: «${m.en}»`, m.id);
  }
  if (m.definitionEs && (m.level === "Pre-A1" || m.level === "A1") && m.definitionEs.split(/\s+/).length > 16) {
    add("definicion-compleja", `${m.definitionEs.split(/\s+/).length} palabras para ${m.level}`, m.id);
  }
}

/** Longest definition, in words, for a level: simple at the start, richer later (standard §4). */
export function definitionLimit(level: VocabularyMeaning["level"]): number {
  if (!level || level === "Pre-A1" || level === "A1") return 16;
  if (level === "A2") return 20;
  return 25;
}

function count(text: string, ch: string): number {
  return text.split(ch).length - 1;
}

/**
 * Whether an example shows the word. Compares stems, so inflected forms count
 * (pagar → pago, mesa → mesas, rojo → roja); a stem change (soltar → suelto)
 * or a different word (súper for supermercado) is left for a person to judge.
 */
export function showsWord(m: VocabularyMeaning, example: string): boolean {
  const ex = fold(example);
  const exWords = new Set(ex.split(/[^a-zñü]+/).filter(Boolean));
  const parts = m.es.split(/\s*\/\s*/).map((p) => fold(withoutArticle(p)));
  return parts.some((part) => {
    const words = part.split(" ").filter((w) => w.length > 2 || (m.pos === "verbo" && looksLikeInfinitive(w)));
    if (!words.length) return ex.includes(part);
    return words.every((w) =>
      // Inside a multi-word expression, an infinitive is a verb too (me puse las pilas, échale ganas).
      stems(w, m.pos === "verbo" || (words.length > 1 && looksLikeInfinitive(w)) ? "verbo" : m.pos).some(({ text, whole }) =>
        // Short noun and adjective stems match the word or the stem plus a short ending
        // (malo → mala, malos; never maleta; mesa never mes); irregular forms (es, va) match whole words.
        whole
          ? exWords.has(text)
          : text.length <= 3 && !looksLikeInfinitive(w) && m.pos !== "verbo"
            ? [...exWords].some((x) => x === w || (x.startsWith(text) && x.length > text.length && x.length <= text.length + 2))
            : ex.includes(text),
      ),
    );
  });
}

/**
 * Forms of common irregular verbs (folded), so «soy» shows «ser» and «hicimos» shows «hacer».
 * A form ending in "-" is a stem (hic- matches hice, hicimos); any other form is a whole word.
 */
const IRREGULAR: Record<string, string[]> = {
  ser: ["soy", "eres", "es", "somos", "son", "sea", "sean", "fui", "fue", "fuiste", "fuimos", "fueron", "era", "eran", "eras", "eramos"],
  ir: ["voy", "vas", "va", "vamos", "van", "vaya", "fui", "fue", "fuiste", "fuimos", "fueron", "iba", "iban", "ibas", "ibamos"],
  ver: ["veo", "ves", "ve", "vemos", "ven", "vi", "vio", "vimos", "vieron", "veia-"],
  dar: ["doy", "das", "da", "damos", "dan", "de", "den", "di", "dio", "dimos", "dieron"],
  estar: ["estoy", "esta", "estan", "estuv-"],
  haber: ["hay", "ha", "han", "hub-"],
  saber: ["se", "sabe-", "sup-"],
  tener: ["tengo", "tien-", "tuv-"],
  venir: ["vengo", "vien-", "vin-"],
  decir: ["digo", "dic-", "dig-", "dij-"],
  hacer: ["hago", "hac-", "hic-", "hiz-"],
  poner: ["pongo", "pon-", "pus-"],
  salir: ["salgo", "sal-"],
  traer: ["traigo", "trae-", "traj-"],
  oir: ["oigo", "oy-"],
  conocer: ["conozco"],
  leer: ["leo", "lee-", "ley-"],
  creer: ["creo", "cree-", "crey-"],
  reir: ["rio", "rie-"],
  andar: ["anduv-"],
  poder: ["pued-", "pud-"],
  querer: ["quier-", "quis-"],
  conducir: ["conduzc-", "conduj-"],
  caber: ["quep-", "cup-"],
};

/** True for an infinitive, with or without attached pronouns (echar, darse, echarle, irsele, ser, ir). */
function looksLikeInfinitive(word: string): boolean {
  return /^(ser|ir|ver|dar)(se|me|te|nos)?(le|les|lo|la|los|las)?$/.test(word) || /^[a-zñü]{2,}(ar|er|ir)(se|me|te|nos)?(le|les|lo|la|los|las)?$/.test(word);
}

/** The bare infinitive: pronouns attached at the end come off (echarle → echar, irsele → ir). */
function bareInfinitive(word: string): string {
  return word.replace(/(ar|er|ir)(se|me|te|nos)?(le|les|lo|la|los|las)?$/, "$1");
}

/** Stems that count as the word: gender, number and, for verbs, stem changes and irregular forms. */
function stems(word: string, pos: VocabularyMeaning["pos"]): { text: string; whole: boolean }[] {
  const out: { text: string; whole: boolean }[] = [];
  if (pos === "verbo") {
    const inf = bareInfinitive(word);
    let s = inf.replace(/(ar|er|ir)$/, "");
    if (s.length < 3) s = inf; // ser, ir, ver, dar: the infinitive itself
    out.push({ text: s, whole: false });
    if (s !== inf) {
      // Stem changes in the last vowel: e → ie / i, o → ue / u, u → ue (prefiero, sigo, duermo, murió, juego).
      // In -guir/-quir verbs the u is silent (seguir: the e changes, sigo).
      const core = /[gq]u$/.test(s) ? s.slice(0, -1) : s;
      const last = Math.max(core.lastIndexOf("e"), core.lastIndexOf("o"), core.lastIndexOf("u"));
      if (last >= 0) {
        for (const c of core[last] === "e" ? ["ie", "i"] : core[last] === "o" ? ["ue", "u"] : ["ue"]) out.push({ text: core.slice(0, last) + c + core.slice(last + 1), whole: false });
      }
      // Spelling before e: toque, llegue, empecé; and -cer/-cir → zc (agradezco, conozco).
      if (/car$/.test(inf)) out.push({ text: s.slice(0, -1) + "qu", whole: false });
      if (/gar$/.test(inf)) out.push({ text: s + "u", whole: false });
      if (/zar$/.test(inf)) out.push({ text: s.slice(0, -1) + "c", whole: false });
      if (/[aeiou]c(er|ir)$/.test(inf)) out.push({ text: s.slice(0, -1) + "zc", whole: false });
    }
    for (const form of IRREGULAR[inf] ?? []) out.push(form.endsWith("-") ? { text: form.slice(0, -1), whole: false } : { text: form, whole: true });
  } else {
    let s = word;
    if (s.length > 3) s = s.replace(/(os|as|es|o|a|e|s)$/, "");
    out.push({ text: s.length >= 3 ? s : word.slice(0, 3), whole: false });
    if (word.endsWith("z")) out.push({ text: word.slice(0, -1) + "c", whole: false }); // pez → peces
  }
  return out;
}

/** Whether two English glosses share a content word (a cheap sameness test for duplicates). */
function overlap(a: string, b: string): boolean {
  const words = (s: string) =>
    new Set(
      normalize(s)
        .split(/[\s/;,]+/)
        .filter((w) => w.length > 2 && !["the", "and", "for", "you", "your", "with", "one"].includes(w)),
    );
  const wa = words(a);
  for (const w of words(b)) if (wa.has(w)) return true;
  return false;
}

/** Issues grouped by check, most severe first. */
export function summarize(issues: Issue[]): { check: string; severity: Severity; count: number; examples: Issue[] }[] {
  const by = new Map<string, Issue[]>();
  for (const i of issues) by.set(i.check, [...(by.get(i.check) ?? []), i]);
  return [...by.entries()]
    .map(([check, list]) => ({ check, severity: list[0].severity, count: list.length, examples: list.slice(0, 8) }))
    .sort((a, b) => Number(a.severity === "aviso") - Number(b.severity === "aviso") || b.count - a.count);
}
