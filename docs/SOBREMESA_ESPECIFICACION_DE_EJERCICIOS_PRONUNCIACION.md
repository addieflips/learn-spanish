# Sobremesa — Especificación de ejercicios de pronunciación

**Tarjeta 07 · Documento de Nivel 3 (Fase 3: modelo de datos y ejercicios)**
**Fecha:** 13 de diciembre de 2026
**Estado:** Fases 3–6 de la Tarjeta 07, implementadas: el modelo (`src/lib/pronunciation/`), los formatos marcados **[F4]** (`src/lib/curriculum/types.ts`, `grade.ts`, `src/components/lesson/SoundInputs.tsx`), el Taller de sonidos (`patterns.ts`, `src/server/taller.server.ts`, `/sonidos`) y la lección U05.L10. Si el código y este documento difieren, se corrige en el mismo pull request.
**Se coordina con:** [`SOBREMESA_CURRICULO_DE_PRONUNCIACION.md`](SOBREMESA_CURRICULO_DE_PRONUNCIACION.md), [`SOBREMESA_ESTANDAR_DE_PRONUNCIACION.md`](SOBREMESA_ESTANDAR_DE_PRONUNCIACION.md), `SOBREMESA_ESTANDAR_DE_VOCABULARIO.md` (evidencia y dominio), `SOBREMESA_BLUEPRINT_DE_AUDIO.md` (manifiesto).

## 0. Principio: un solo motor

La Tarjeta 07 pide ejercicios definidos por datos y reutilizables en todo el currículo (§4, §9). Sobremesa **ya tiene** ese motor: las actividades de lección (`src/lib/curriculum/types.ts`) son datos, se corrigen en el servidor (`grade.ts`), guardan exactamente un evento de evidencia (`evidence.server.ts`) y se muestran con los mismos componentes (`src/components/lesson/`). Vocabulario, gramática y repaso ya lo comparten.

Por eso [D]:

- **No se crea un segundo motor ni una segunda base de datos.** Los ejercicios de pronunciación son actividades de lección; los del Taller de sonidos son las mismas actividades agrupadas por patrón (`SoundPattern`).
- **Se añaden solo los formatos que faltan** (§2): dividir en sílabas tocando, tocar la sílaba fuerte, ¿igual o distinto? (con audio), decirlo en voz alta con autoevaluación, y el modelo de audio **después** de responder.
- **No todos los ejercicios tienen el mismo formato** (Tarjeta 07 §9): cada `kind` tiene sus campos.

## 1. Tipos de ejercicio de la tarjeta → formatos

| Tipo (Tarjeta 07 §4) | Formato (`kind`) | Código de actividad | ¿Cuenta? | Audio |
|---|---|---|---|---|
| **A** Reconocimiento auditivo | `choice` con `listen`; `type` con `listen` (dictado) | OM (no) / DI (sí) | Solo DI y AU | Obligatorio |
| **B** Discriminación | `discriminate` **[F4]** | OM | No (es binaria) | Obligatorio (dos clips) |
| **C** Asociación letra-sonido | `choice`, `type` (completar letras) | OM / TS | Solo TS | Opcional |
| **D** Identificación silábica | `syllables` **[F4]**, `choice` con `layout: "syllables"` **[F4]**, `type` | TS / OM | `syllables` y `type`: sí | Opcional |
| **E** Acentuación | `choice` con `layout: "syllables"` (tocar la tónica), `type` (escribir con tilde), `choice` (clasificar), `type` (explicar) | OM / TS / CC | TS sí | Opcional |
| **F** Lectura | `type`, `syllables`, `choice` sobre texto; `modelAfter` **[F4]** | TS / LG / TM | Sí, salvo `choice` | Solo **después** |
| **G** Ortografía | `type` con `listen` (dictado), `type` (corregir, completar), `choice` en contexto | DI / TS / OM | DI, TS | Según el ítem |
| **H** Producción oral | `speak` **[F4]** | LV / DV | **Nunca** (M6) | Modelo opcional |
| **I** Entonación y ritmo | `choice` con `listen` (¿pregunta o afirmación?), `type` con `listen` (puntuar), `speak` | OM / DI / LV | DI sí; LV no | Obligatorio salvo `speak` |
| **J** Aplicación independiente | `type`/`syllables` sobre palabras nuevas, sin audio previo; `modelAfter` | TS | Sí | Solo después |

**Regla de dominio** (sin cambios): opción múltiple, bancos de palabras, copias, respuestas con pista y respuestas habladas **nunca** cuentan (`countsForMastery` en `mastery.ts`). El dominio exige ≥3 éxitos independientes en ≥3 días, en ≥7 días de margen, con ≥2 tipos de actividad y ≥2 contextos (`MASTERY_RULE`).

## 2. Formatos nuevos [F4]

### 2.1 `syllables` — dividir una palabra tocando los huecos

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `word` | string | sí | La palabra, tal como se escribe |
| `answer` | string[] | no | Las sílabas. Si falta, se calcula con `syllabify(word)`. Si se declara, la prueba comprueba que coincida con `syllabify` o que la palabra esté en `RULE_EXCEPTIONS` |
| `markStress` | boolean | no | Además, tocar la sílaba fuerte (respuesta: `stress`) |

Respuesta del navegador: `{ kind: "syllables", parts: string[], stress?: number }`. Se corrige comparando las partes (sin distinguir mayúsculas) y, si se pide, el índice de la tónica (`stressIndex`). Feedback: la división correcta con la regla que se aplicó («two consonants: one goes each way», «*ch, ll, rr* never split»).

### 2.2 `choice` con `layout: "syllables"` — tocar la sílaba fuerte

Las opciones son las sílabas de una palabra, mostradas juntas como palabra; el estudiante toca una. Es elegir entre opciones: **OM, no cuenta**. Sirve para práctica guiada antes de escribir la tónica (TS).

### 2.3 `discriminate` — ¿igual o distinto? / ¿cuál oíste?

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `pair` | [string, string] | sí | Dos palabras. Deben ser un par de `MINIMAL_PAIRS` o la misma palabra dos veces (respuesta «igual»). **Nunca** homófonos (`HOMOPHONES`) |
| `same` | boolean | sí | Si las dos grabaciones dicen lo mismo |
| `voices` | "una" \| "distintas" | no | Distintas voces para la misma palabra (U03.L01) |

Solo se sirve si **los dos** clips están revisados en el manifiesto; si no, el ítem no aparece (no hay versión escrita: no tendría sentido). OM: práctica.

### 2.4 `speak` — decirlo en voz alta (producción oral)

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `text` | string | sí | Lo que se dice (sílaba, palabra o frase) |
| `guide` | string | no | Guía `say` (debe pasar `check-pronunciation`) |
| `criteria` | `SpeakCriterionId[]` | sí (1–3) | Qué se autoevalúa, de `SPEAK_CRITERIA` (`criteria.ts`) |
| `activityType` | "LV" \| "DV" | sí | Leer en voz alta o decirlo sin texto |

Respuesta: `{ kind: "speak", met: SpeakCriterionId[], recorded: boolean }`. Resultado: `correcto` si marca todos los criterios; si no, `incorrecto` con la etiqueta de error del primer criterio no marcado y su `tip` como feedback. Se guarda como evidencia **productiva, skill Or**, que nunca cuenta para dominio (M6). La grabación, si la hay, **no** se envía al servidor: `recorded` solo dice si se usó.

### 2.5 `modelAfter` — el modelo de audio después de intentar

Campo opcional de cualquier actividad corregida: un texto en español. Tras responder, si existe un clip revisado de ese texto, se ofrece «Now listen to the model». Nunca antes de responder. Implementa los pasos 9–10 del procedimiento de lectura (currículo §3.9).

## 3. Modelo de datos

### 3.1 Campos de la Tarjeta 07 §4 → dónde viven

| Campo pedido | Dónde | Notas |
|---|---|---|
| Identificador único y estable | `id` de la actividad (`U05.L10.a03`, `taller.rr.04`) | Nunca se renombra: la evidencia apunta a él |
| Tipo de ejercicio | `kind` + `activityType` | Formato y familia de evidencia |
| Objetivo pedagógico | `Lesson.objective`; en el Taller, `SoundPattern.title` + `explanation` | |
| Unidad y lección | El `Lesson`/`Unit` que la contiene; en el Taller, `SoundPattern.introducedBy` y `cardUnit` | |
| Nivel MCER | `Unit.level`; `SoundPattern.level` | |
| Concepto o patrón | `concept` (F01–F47) | Patrones más finos = `SoundPattern.id` |
| Instrucciones en inglés | `prompt` | |
| Contenido en español | `cue`, `word`, `text`, `options`, `scene` | Marcado `*…*` |
| Audio de referencia | `listen.text`, `pair`, `text` (speak), `modelAfter` → manifiesto | El archivo nunca está en el contenido: el manifiesto lo resuelve |
| Respuesta esperada | `answer`, `answers`, `items`, `same` | Nunca llega al navegador |
| Variantes aceptables | `answers[]`, `accepted[]` (con nota, p. ej. variante regional) | |
| Explicación | `explanation` | |
| Error frecuente | `wrong[].tag` → `SoundPattern.errorTags` → EP-xx (`commonErrors`) | |
| Dificultad | `TallerItem.difficulty` (1–3) | En lecciones, el paso (`step`) |
| Criterios de evaluación | `grade.ts` por `kind`; `criteria` en `speak`; `MASTERY_RULE` | |
| Intentos y resultados | `evidence_events` (una fila por intento) | `result`, `help_used`, `error_tag`, `response_ms`, `activity_id`, `content_version` |
| Historial de progreso | `concept_state` + `soundSkills()` | §4 |
| Requisitos previos | `Lesson.after`; `SoundPattern.introducedBy`; `TallerItem.after` | Nunca bloquean lecciones (M2) |

### 3.2 Obligatorio y opcional

- **Toda actividad corregida:** `id`, `kind`, `step`, `activityType`, `concept`, `direction`, `prompt`, `explanation` y los campos de respuesta de su `kind`.
- **Opcionales:** `skill`, `cue`, `cueKind`, `scene`, `listen`, `modelAfter`, `wrong`, `accepted`, `hint`, `model`, `placeholder`.
- **Ítem del Taller:** además, `difficulty`; opcional `after`.
- **Patrón:** todos los campos de `SoundPattern` son obligatorios; `alternative` y `commonErrors` pueden ser listas vacías solo si se justifica en revisión.

### 3.3 Subpatrones

Un concepto F agrupa a veces varios patrones (F11: *g* suave, *gue/gui*, *güe/güi*). La evidencia se guarda bajo el concepto F (así cuenta para el dominio del curso); el patrón concreto se reconoce por el prefijo del id del ítem (`taller.gue.*`) y por la etiqueta de error. No hay tabla nueva.

### 3.4 Audio

- **Formato:** MP3 (ya en el blueprint de audio), mono, 48 kbps o más, nombre por hash de voz + velocidad + texto; dos velocidades (`natural`, `lenta`).
- **Estado:** solo `revisado` se sirve. Un texto sin clip revisado ⇒ sin botón (§3 de la tarjeta).
- **Variedad y voz:** cada clip guarda `voice`; la variedad se deduce de la voz (`es-MX` → `mx-centro`) y se muestra con la etiqueta de voz sintética (AU4).
- **Transcripción:** el texto del clip. En escucha se muestra solo después de responder.
- **Grabaciones del estudiante:** `MediaRecorder` del navegador, en memoria, nunca se suben ni se guardan (estándar §9).

## 4. Evaluación: reconocimiento y producción

`soundSkills(conceptId, events)` (`src/lib/pronunciation/skills.ts`) deriva tres estados independientes por concepto:

| Habilidad | Eventos | Estado máximo |
|---|---|---|
| Reconocimiento | `direction = receptiva` | Recognition shown (criterio de dominio receptivo) |
| Producción (escrita y lectura) | `productiva`, tipo no hablado | Production shown (criterio de dominio productivo) |
| Habla | `productiva`, tipo hablado (LV, DV) | **Production developing** hasta validar la voz (M6) |

Estados: los ocho de la Tarjeta 07 §5 (`SKILL_STATE_LABEL`). Ninguno se deduce de otro: un 100 % en reconocimiento no cambia la producción; repetir tras un audio (LV con modelo) no cambia la lectura independiente.

**Criterios de reconocimiento** (cuentan): dictado (DI) y escucha abierta (AU) del patrón; escribir la sílaba fuerte de palabras oídas.
**Criterios de producción escrita y lectura** (cuentan): escribir palabras **nuevas** que se oyen por primera vez con patrones predecibles; dividir y marcar la tónica de palabras desconocidas (`syllables` con `markStress`, TS); poner tildes por regla.
**Criterios orales** (práctica): autoevaluación con criterios concretos (§2.4); en el futuro, la comprobación de voz validada.

## 5. Retroalimentación

1. **Específica:** cada respuesta incorrecta previsible tiene `wrong[]` con su explicación y etiqueta; en `syllables` y `speak`, el feedback se genera desde la regla o el criterio.
2. **Al nivel del estudiante:** inglés accesible, el término técnico solo si ya se enseñó.
3. **Amable:** nunca «wrong!»; el componente muestra «Not quite» y la explicación.
4. **Con camino:** si la misma etiqueta aparece ≥2 veces en una sesión del Taller, se muestra `alternative` del patrón y el siguiente ítem baja de dificultad (Tarjeta 07 §8).

## 6. Historial de intentos

- Una fila de `evidence_events` por intento (ya existe). Se puede recalcular el estado si cambian las reglas.
- `content_version`: versión de la lección o `taller-v<n>` del patrón; cambiar un ítem sube la versión sin borrar el historial.
- Las autoevaluaciones orales quedan como intentos LV/DV (sin audio).
- Borrar datos («Mis datos») ya elimina la evidencia; no hay grabaciones que borrar porque nunca se guardan.

## 7. Integración

- **Vocabulario (Tarjeta 06):** una palabra del catálogo aporta su guía, `stressedSyllable` y `variety`; la prueba del Taller compara la tónica de cada palabra con `stressIndex()` y con `stressedSyllable` del catálogo cuando existe. No se copian entradas.
- **Currículo:** el Taller solo ofrece patrones cuyo `introducedBy` está terminado (o saltado por la comprobación de nivel) y los ítems cuyo `after` se cumple.
- **Repaso:** los conceptos F con repaso pendiente o `needs_reinforcement` dan prioridad a su patrón en la recomendación del Taller.
- **Sesión:** usa la duración elegida (`learner_preferences`): corta 5 ítems, estándar 8, larga 12.

## 8. Ejemplos completos

```ts
// D + E · Dividir y marcar la tónica de una palabra desconocida (J). Cuenta (TS).
{
  id: "taller.lee-primero.03", kind: "syllables", step: 5, difficulty: 2,
  activityType: "TS", concept: "F22", direction: "productiva", skill: "Le",
  prompt: "A word you haven't seen. Split it into syllables, then tap the strong one.",
  word: "molcajete", markStress: true,
  explanation: "*mol-ca-JE-te*: *lc* splits (two consonants), ends in a vowel with no mark → second-to-last.",
  modelAfter: "molcajete",
}

// B · ¿Igual o distinto? Solo con los dos clips revisados. Práctica (OM).
{
  id: "taller.rr.02", kind: "discriminate", step: 3, difficulty: 1,
  activityType: "OM", concept: "F12", direction: "receptiva", skill: "Au",
  prompt: "Listen to both. Same word or different?",
  pair: ["pero", "perro"], same: false,
  explanation: "*pero* has one tap; *perro* has a trill.",
}

// H · Decirlo en voz alta con autoevaluación. Nunca cuenta (M6).
{
  id: "taller.rr.07", kind: "speak", step: 4, difficulty: 1,
  activityType: "LV", concept: "F12", direction: "productiva", skill: "Or",
  prompt: "Say it out loud. Record yourself if you like: it stays on your device.",
  text: "El perro come pero no corre.", guide: "ehl PEH-rroh KOH-meh peh-roh noh KOH-rreh",
  criteria: ["tap", "trill"],
  explanation: "*pero*: one tap. *perro, corre*: a trill.",
  modelAfter: "El perro come pero no corre.",
}

// G · Ortografía en contexto con homófonos (nunca como contraste de sonido). Práctica (OM).
{
  id: "taller.seseo.04", kind: "choice", step: 3, difficulty: 2,
  activityType: "OM", concept: "F17", direction: "receptiva", skill: "Le",
  prompt: "In Mexico these sound the same. Which spelling fits? *Vivo en una ___ azul.*",
  options: ["casa", "caza"], answer: 0,
  explanation: "*casa* is a house; *caza* is hunting. Same sound in Mexico: the meaning decides the spelling.",
}
```

## 9. Comprobaciones automáticas (pruebas)

| Comprobación | Prueba |
|---|---|
| Silabeador y reglas de tilde correctas en palabras de referencia | `tests/unit/pronunciation-system.test.ts` |
| Pares mínimos válidos; ningún homófono como contraste | ídem y, sobre todos los `discriminate`, `pronunciation-taller.test.ts` |
| Guías `say` de ítems y `speak` pasan `check-pronunciation` | `tests/unit/pronunciation-taller.test.ts` |
| Equivalencias prohibidas ausentes de explicaciones del Taller y de U05.L10; división y tónica de cada ítem coherentes con la regla y con su explicación; tildes de las respuestas; ningún `discriminate` en lecciones | `tests/unit/pronunciation-taller.test.ts` |
| Disponibilidad tras la lección, evidencia separada de la posición de la lección, habla nunca cuenta | `tests/db/taller.test.ts` |
| Pantallas en teléfono y escritorio | `tests/e2e/sonidos.spec.ts` |
| Estados por habilidad independientes; el habla nunca llega a «Production shown» sin voz validada | ídem |
