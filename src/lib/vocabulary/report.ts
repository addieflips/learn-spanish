// The vocabulary quality report (docs/SOBREMESA_INFORME_DE_VOCABULARIO.md),
// regenerated with `npm run report:vocabulary`. It lists what the automated
// checks found for a person to review: nothing in it changes data.
import { CATEGORIES_BY_ID } from "./categories";
import type { VocabularyCatalogue } from "./catalog";
import { CHECKS, summarize, type Issue } from "./validate";
import { SKIP_REASONS } from "./data/curriculum-decisions";
import { NEW_ENTRIES_SOURCE } from "./data/new-entries";
import { CEFR_LEVELS } from "./types";

const pct = (n: number, total: number) => (total ? `${Math.round((n / total) * 100)} %` : "—");

export function buildReport(c: VocabularyCatalogue, issues: Issue[]): string {
  const lines: string[] = [];
  const total = c.meanings.length;
  const primary = c.meanings.filter((m) => !c.aliases.has(m.id));
  const examplesPer = new Map<string, number>();
  for (const ex of c.examples) examplesPer.set(ex.meaningId, (examplesPer.get(ex.meaningId) ?? 0) + 1);
  const collocated = new Set(c.collocations.map((x) => x.meaningId));

  lines.push("# Informe de calidad del vocabulario");
  lines.push("");
  lines.push(
    "Generado por `npm run report:vocabulary` a partir del catálogo (`src/lib/vocabulary/`). Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9). Los errores hacen fallar la integración continua; los avisos se revisan aquí.",
  );
  lines.push("");
  lines.push("Regla del estándar: [SOBREMESA_ESTANDAR_DE_VOCABULARIO.md](SOBREMESA_ESTANDAR_DE_VOCABULARIO.md) §14.");
  lines.push("");

  lines.push("## 1. Resumen");
  lines.push("");
  lines.push("| Dato | Valor |");
  lines.push("|---|---|");
  lines.push(`| Entradas | ${c.entries.length} |`);
  lines.push(`| Sentidos (conceptos) | ${total} |`);
  lines.push(`| Alias (duplicados guardados bajo un solo concepto) | ${c.aliases.size} |`);
  lines.push(`| Formas (género, artículo, plural, verbo) | ${c.forms.length} |`);
  lines.push(`| Ejemplos | ${c.examples.length} |`);
  lines.push(`| Variantes regionales | ${c.variants.length} |`);
  lines.push(`| Relaciones | ${c.relations.length} |`);
  lines.push(`| Colocaciones | ${c.collocations.length} |`);
  lines.push(`| Grupos pedagógicos | ${c.groups.length} |`);
  lines.push(`| Enlaces con lecciones (Tarjeta 05 y código de las lecciones) | ${c.courseLinks.length} |`);
  const types = new Map<string, number>();
  for (const e of c.entries) types.set(e.entryType, (types.get(e.entryType) ?? 0) + 1);
  lines.push(`| Entradas por tipo | ${[...types].map(([t, n]) => `${t} ${n}`).join(" · ")} |`);
  lines.push(`| Especialización profesional | ${primary.filter((m) => m.track === "profesional").length} sentidos |`);
  lines.push(`| Con función comunicativa | ${primary.filter((m) => m.functionId).length} |`);
  lines.push(`| Con prioridad del currículo (VF1) | ${primary.filter((m) => m.priority).length} |`);
  lines.push(`| Con prerrequisitos | ${primary.filter((m) => m.prerequisites?.length).length} |`);
  lines.push(`| Diálogos de las lecciones indexados | ${c.dialogues.length} (${c.dialogues.reduce((n, d) => n + d.lines.length, 0)} líneas) |`);
  lines.push(`| Mazos como vistas (con unidades sugeridas) | ${c.deckLinks.length} (${c.deckLinks.filter((d) => d.units.length).length}) |`);
  lines.push(`| Errores frecuentes del inglés (publicados / borradores) | ${c.commonErrors.filter((e) => e.status === "revisado" || e.status === "aprobado").length} / ${c.commonErrors.filter((e) => e.status === "borrador").length} |`);
  lines.push(`| Cambios registrados (significativos) | ${c.changes.length} (${c.changes.filter((x) => x.significant).length}) |`);
  lines.push(`| Errores | ${issues.filter((i) => i.severity === "error").length} |`);
  lines.push(`| Avisos | ${issues.filter((i) => i.severity === "aviso").length} |`);
  lines.push("");

  lines.push("## 2. Cobertura de los campos");
  lines.push("");
  lines.push("Los campos opcionales se completan poco a poco, empezando por el vocabulario de Pre-A1 y A1. Un porcentaje bajo no es un error: indica el trabajo pendiente.");
  lines.push("");
  lines.push("| Campo | Sentidos con el campo | Porcentaje |");
  lines.push("|---|---|---|");
  const row = (name: string, n: number) => lines.push(`| ${name} | ${n} | ${pct(n, primary.length)} |`);
  row("Nivel MCER asignado (desde el currículo)", primary.filter((m) => m.level).length);
  row("Categoría", primary.filter((m) => m.categoryIds.length).length);
  row("Definición en español", primary.filter((m) => m.definitionEs).length);
  row("IPA", primary.filter((m) => m.pronunciation.ipa).length);
  row("Sílaba tónica", primary.filter((m) => m.pronunciation.stressedSyllable).length);
  row("Dos ejemplos o más", primary.filter((m) => (examplesPer.get(m.id) ?? 0) >= 2).length);
  row("Colocaciones", primary.filter((m) => collocated.has(m.id)).length);
  row("Situación", primary.filter((m) => m.situationIds.length).length);
  row("Frecuencia y prioridad", primary.filter((m) => m.frequencyBand && m.priority).length);
  row("Audio", 0);
  row("Imagen", 0);
  lines.push("");

  lines.push("## 3. Niveles");
  lines.push("");
  lines.push("El nivel solo se asigna con una razón (Tarjeta 06 §2E). Hoy viene del currículo de Pre-A1 y A1; el resto queda «sin asignar» hasta que lo decida el currículo de cada nivel o una revisión.");
  lines.push("");
  lines.push("| Nivel | Sentidos |");
  lines.push("|---|---|");
  for (const level of CEFR_LEVELS) lines.push(`| ${level} | ${primary.filter((m) => m.level === level).length} |`);
  lines.push(`| Sin asignar | ${primary.filter((m) => !m.level).length} |`);
  lines.push("");

  lines.push("## 4. Categorías");
  lines.push("");
  lines.push("| Categoría | Sentidos |");
  lines.push("|---|---|");
  const byCategory = new Map<string, number>();
  for (const m of primary) {
    const top = m.categoryIds.find((id) => !CATEGORIES_BY_ID.get(id)?.parentId);
    const key = top ?? "(sin categoría)";
    byCategory.set(key, (byCategory.get(key) ?? 0) + 1);
  }
  for (const [id, n] of [...byCategory.entries()].sort((a, b) => b[1] - a[1])) {
    lines.push(`| ${CATEGORIES_BY_ID.get(id)?.nameEs ?? id} | ${n} |`);
  }
  lines.push("");

  const missing = c.gaps.filter((g) => g.reason === "sin-entrada");
  lines.push("## 5. Palabras del currículo que todavía no están en el catálogo");
  lines.push("");
  lines.push(
    `Términos que las lecciones de la Tarjeta 05 nombran y que no coinciden con ningún sentido (${missing.length}). Algunos son metalenguaje o fórmulas que no necesitan entrada; los demás son trabajo de contenido (ítem 10 del blueprint). **No se crean automáticamente:** cada entrada nueva entra como «borrador» y se revisa (estándar §16).`,
  );
  lines.push("");
  for (const depth of ["productivo", "receptivo"] as const) {
    const list = missing.filter((g) => g.depth === depth && g.role === "introduce");
    lines.push(`**Introducidas como ${depth}s (${list.length}):** ${list.map((g) => `${g.lesson} *${g.term}*`).join(" · ") || "ninguna"}`);
    lines.push("");
  }
  const ambiguous = c.gaps.filter((g) => g.reason === "ambiguo");
  lines.push(`**Coincidencias ambiguas (${ambiguous.length}),** enlazadas al primer candidato y marcadas para revisión: ${ambiguous.map((g) => `${g.lesson} *${g.term}* (${g.candidates?.join(", ")})`).join(" · ") || "ninguna"}`);
  lines.push("");

  const drafts = c.gaps.filter((g) => g.reason === "borrador");
  lines.push(`**Entradas en borrador que esperan revisión (${drafts.length} usos en lecciones):** ${[...new Set(drafts.flatMap((g) => g.candidates ?? []))].map((id) => `\`${id}\``).join(", ") || "ninguna"}`);
  lines.push("");
  const fresh = c.meanings.filter((m) => m.source.deckSlug === NEW_ENTRIES_SOURCE);
  lines.push(`**Entradas nuevas** (\`data/new-entries.ts\`): ${fresh.length} en total, ${fresh.filter((m) => m.status === "borrador").length} en borrador, ${fresh.filter((m) => m.status === "revisado").length} revisadas, ${fresh.filter((m) => m.status === "aprobado").length} aprobadas.`);
  lines.push("");
  lines.push(`**Términos que no son objetivos de vocabulario** (${c.skipped.length} usos; \`data/curriculum-decisions.ts\`):`);
  lines.push("");
  lines.push("| Razón | Términos |");
  lines.push("|---|---|");
  for (const [reason, text] of Object.entries(SKIP_REASONS)) {
    const terms = [...new Set(c.skipped.filter((x) => x.reason === reason).map((x) => x.term))];
    if (terms.length) lines.push(`| ${text} | ${terms.map((t) => `*${t}*`).join(", ")} |`);
  }
  lines.push("");

  lines.push("## 6. Resultados de las comprobaciones");
  lines.push("");
  lines.push("| Comprobación | Área | Gravedad | Casos |");
  lines.push("|---|---|---|---|");
  const groups = summarize(issues);
  for (const g of groups) lines.push(`| ${CHECKS[g.check].description} (\`${g.check}\`) | ${CHECKS[g.check].area} | ${g.severity} | ${g.count} |`);
  const clean = Object.keys(CHECKS).filter((k) => !groups.some((g) => g.check === k));
  if (clean.length) lines.push(`\nSin casos: ${clean.map((k) => `\`${k}\``).join(", ")}.`);
  lines.push("");
  for (const g of groups) {
    const all = issues.filter((i) => i.check === g.check);
    lines.push(`### ${CHECKS[g.check].description} (${g.count})`);
    lines.push("");
    for (const i of all.slice(0, 60)) lines.push(`- ${i.id ? `\`${i.id}\` ` : ""}${i.message}`);
    if (all.length > 60) lines.push(`- … y ${all.length - 60} más.`);
    lines.push("");
  }
  return lines.join("\n");
}
