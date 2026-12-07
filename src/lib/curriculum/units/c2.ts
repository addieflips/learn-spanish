// Builders shared by the C2 units (Unit 80 on): comprehension answered in
// Spanish only (CC2-4), the C2 rubric note (CC2-6), and the checks for plain
// language and mediation (rubric I). Server-only, like the units that use them.
import type { Block, TypeActivity } from "../types";
import { at } from "./a2";
import { interpret } from "./c1";

/**
 * The note for open texts checked with a C2 rubric (CC2-5, CC2-6, curriculum
 * §10.3): the rule-checked points count now; Tarjeta 04 §8.N asks for a
 * validated rubric before anything in C2 shows as mastered, so the overall
 * judgement stays «pendiente de revisión».
 */
export const RUBRIC_NOTE_C2 =
  "Rúbrica de C2: los puntos de la lista se comprueban ya. El juicio global (estilo, naturalidad, profundidad) queda «pendiente de revisión» hasta que el tutor pueda corregirlo; mientras tanto, lo que escribes cuenta como «Logrado por reglas».";

/**
 * An open question on a text, answered in Spanish (CC2-4): like c1.interpret,
 * with Spanish keys only and a Spanish placeholder.
 */
export function understand(
  id: string,
  concept: string,
  prompt: string,
  scene: Block,
  keys: string[],
  model: string,
  explanation: string,
  extra: Partial<TypeActivity> & { not?: string } = {},
): TypeActivity {
  return interpret(id, concept, prompt, scene, keys, model, explanation, { placeholder: "en español", ...extra });
}

/**
 * The formulas of legal and administrative Spanish (U80): a plain-language
 * rewrite leaves them out (claro-sigue-nominal).
 */
export const LEGAL_FORMULAS =
  "(por medio del presente|en lo sucesivo|de conformidad con|sin perjuicio|quedan? obligad[oa]s?|se obligan? a|el inmueble|dar[aá] lugar|dicho plazo|hace del conocimiento|con motivo de|se llevar[aá] a cabo|el suministro|horario comprendido|con cargo al|cuota extraordinaria|sin responsabilidad para|efectuar el pago|monto adeudado|consentimiento previo|previo al ingreso|las disposiciones|el presente reglamento|los usuarios)";
/** None of them. */
export const NO_LEGAL = `(?!.*${at(LEGAL_FORMULAS)})`;
