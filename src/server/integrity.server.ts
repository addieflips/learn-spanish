// Tarjeta 06 §16 B and H: verify, on the real database, that the content and
// every learner's progress survived the vocabulary work. It only reads: the
// whole check runs inside a READ ONLY transaction, so Postgres itself refuses
// any write. The report holds counts and content ids (card, concept, lesson),
// never a learner id, an account or anything a learner wrote.
//
// Run it with `npm run check:integrity` (see scripts/integrity.md).
import { ALL_CARDS } from "~/lib/decks";
import { LESSONS_BY_ID } from "~/lib/curriculum";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { db as getDatabase } from "./db.server";

/** Tables holding learner progress, in the order they are reported. */
export const PROGRESS_TABLES = [
  "learners",
  "accounts",
  "card_progress",
  "review_events",
  "evidence_events",
  "concept_state",
  "lesson_progress",
  "saved_words",
] as const;

export interface IntegrityProblem {
  check: string;
  description: string;
  /** How many rows are affected. */
  rows: number;
  /** Up to 20 of the content ids involved (never learner ids). */
  examples: string[];
}

export interface IntegrityReport {
  counts: Record<(typeof PROGRESS_TABLES)[number], number>;
  problems: IntegrityProblem[];
}

interface Client {
  query<T = Record<string, unknown>>(text: string, values?: unknown[]): Promise<{ rows: T[] }>;
}

/** Every id a progress row may legitimately point to. */
function knownIds() {
  const catalogue = vocabularyCatalogue();
  const cards = new Set(ALL_CARDS.map((card) => card.id));
  const concepts = new Set<string>([...cards, ...catalogue.meaningsById.keys(), ...catalogue.aliases.keys(), ...CURRICULUM_CONCEPTS_BY_ID.keys()]);
  const meanings = new Set<string>([...catalogue.meaningsById.keys(), ...catalogue.aliases.keys()]);
  return { cards, concepts, meanings, lessons: new Set(LESSONS_BY_ID.keys()) };
}

/** Distinct values of a column with their row counts. */
async function distinct(client: Client, table: string, column: string): Promise<Map<string, number>> {
  const { rows } = await client.query<{ id: string; n: number }>(
    `SELECT ${column} AS id, count(*)::int AS n FROM ${table} WHERE ${column} IS NOT NULL GROUP BY ${column}`,
  );
  return new Map(rows.map((r) => [r.id, r.n]));
}

function unknown(found: Map<string, number>, known: Set<string>, check: string, description: string): IntegrityProblem | null {
  const missing = [...found].filter(([id]) => !known.has(id));
  if (!missing.length) return null;
  return {
    check,
    description,
    rows: missing.reduce((sum, [, n]) => sum + n, 0),
    examples: missing.map(([id]) => id).sort().slice(0, 20),
  };
}

async function single(client: Client, sql: string): Promise<number> {
  const { rows } = await client.query<{ n: number }>(sql);
  return rows[0]?.n ?? 0;
}

/** Runs every check on an open client. Exported for the tests. */
export async function checkIntegrityWith(client: Client): Promise<IntegrityReport> {
  const ids = knownIds();
  const counts = {} as IntegrityReport["counts"];
  for (const table of PROGRESS_TABLES) counts[table] = await single(client, `SELECT count(*)::int AS n FROM ${table}`);

  const problems: (IntegrityProblem | null)[] = [
    unknown(await distinct(client, "card_progress", "card_id"), ids.cards, "tarjeta-desconocida", "Progreso de mazos para una tarjeta que ya no existe"),
    unknown(await distinct(client, "review_events", "card_id"), ids.cards, "tarjeta-desconocida-historial", "Respuestas de mazos para una tarjeta que ya no existe"),
    unknown(await distinct(client, "evidence_events", "concept_id"), ids.concepts, "concepto-desconocido", "Evidencia para un concepto que ya no existe"),
    unknown(await distinct(client, "concept_state", "concept_id"), ids.concepts, "concepto-desconocido-estado", "Estado de dominio para un concepto que ya no existe"),
    unknown(await distinct(client, "saved_words", "meaning_id"), ids.meanings, "palabra-guardada-desconocida", "Palabra guardada que ya no existe en el catálogo"),
    unknown(await distinct(client, "lesson_progress", "lesson_id"), ids.lessons, "leccion-desconocida", "Progreso de una lección que ya no existe"),
    unknown(await distinct(client, "evidence_events", "lesson_id"), ids.lessons, "leccion-desconocida-evidencia", "Evidencia que cita una lección que ya no existe"),
  ];

  const badBoxes = await single(client, `SELECT count(*)::int AS n FROM card_progress WHERE box < 0 OR box > 5`);
  if (badBoxes) problems.push({ check: "caja-fuera-de-rango", description: "Caja de repaso fuera de 0–5", rows: badBoxes, examples: [] });

  // concept_state is derived from evidence_events: a state with no evidence behind it cannot be recomputed.
  const orphanStates = await single(
    client,
    `SELECT count(*)::int AS n FROM concept_state s
      WHERE NOT EXISTS (SELECT 1 FROM evidence_events e
                         WHERE e.learner_id = s.learner_id AND e.concept_id = s.concept_id AND e.direction = s.direction)`,
  );
  if (orphanStates) problems.push({ check: "estado-sin-evidencia", description: "Estado de dominio sin evidencia que lo respalde (no se podría recalcular)", rows: orphanStates, examples: [] });

  const unlinkedAccounts = await single(client, `SELECT count(*)::int AS n FROM accounts a WHERE NOT EXISTS (SELECT 1 FROM learners l WHERE l.id = a.learner_id)`);
  if (unlinkedAccounts) problems.push({ check: "cuenta-sin-estudiante", description: "Cuenta enlazada a un estudiante que no existe", rows: unlinkedAccounts, examples: [] });

  return { counts, problems: problems.filter((p): p is IntegrityProblem => p !== null) };
}

/** Runs the whole check in a READ ONLY transaction and always rolls it back. */
export async function checkIntegrity(): Promise<IntegrityReport> {
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN TRANSACTION READ ONLY");
    return await checkIntegrityWith(client);
  } finally {
    await client.query("ROLLBACK").catch(() => {});
    client.release();
  }
}

/** A plain-text report for a person. */
export function formatIntegrityReport(report: IntegrityReport): string {
  const lines = ["Comprobación de integridad del progreso (solo lectura)", ""];
  for (const [table, n] of Object.entries(report.counts)) lines.push(`  ${table.padEnd(16)} ${n} filas`);
  lines.push("");
  if (!report.problems.length) {
    lines.push("Sin problemas: todo el progreso apunta a contenido que existe.");
  } else {
    lines.push(`${report.problems.length} problema(s):`);
    for (const p of report.problems) {
      lines.push(`  - ${p.description} (${p.check}): ${p.rows} filas${p.examples.length ? `; por ejemplo: ${p.examples.join(", ")}` : ""}`);
    }
  }
  return lines.join("\n");
}
