# Sobremesa — Estándar de vocabulario

**Tarjeta 06 · Documento de Nivel 3 (sistema de vocabulario)**
**Fecha:** 25 de noviembre de 2026
**Estado:** las decisiones que este documento aplica fueron **aprobadas por Addie el 25 de noviembre de 2026**: R1, R7 (opción de lectura), R11, la Tarjeta 05 con C05-1 a C05-17 y el alcance «fundamentos ahora» (sección 0.2). El documento describe **lo que está implementado** en la rama `claude/tarjeta-06-vocabulario` y se revisa con su pull request. Las cifras vienen del informe generado [`SOBREMESA_INFORME_DE_VOCABULARIO.md`](SOBREMESA_INFORME_DE_VOCABULARIO.md).
**Documentos superiores:** Tarjeta 00 (`docs/TARJETA_00.md`), Master Product Blueprint (`docs/MASTER_PRODUCT_BLUEPRINT.md`), Tarjeta 02 (`docs/SOBREMESA_REQUISITOS_DEL_PRODUCTO.md`), Tarjeta 04.5 (`docs/SOBREMESA_PRODUCT_FOUNDATION_BLUEPRINT.md`). **Documentos del mismo nivel con los que se coordina:** Tarjeta 03 (`docs/SOBREMESA_METODOLOGIA_DE_APRENDIZAJE.md`), Tarjeta 04 (`docs/SOBREMESA_MAPA_CURRICULAR.md`), Tarjeta 05 (`docs/SOBREMESA_CURRICULO_MAESTRO_A1.md`).
**Actualización 3/12/2026:** enlaces desde el código de las lecciones, prioridad (VF1) y prerrequisitos (secciones 7.1 y 13.2 bis). El informe de compatibilidad con los mazos existentes está en [`SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md`](SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md).
**Código que describe:** `src/lib/vocabulary/` (contenido, organización, validación, dominio y repaso), `src/server/evidence.server.ts` (datos del estudiante), la migración `netlify/database/migrations/20261130200000_evidence_and_concept_state/`, `scripts/extract-curriculum-vocabulary.mjs` y las pruebas `tests/unit/vocabulary*.test.ts` y `tests/db/evidence.test.ts`.

## Cómo leer este documento

Este es el estándar permanente del vocabulario de Sobremesa. Lo usa cualquier persona o IA que agregue, corrija, organice, enlace o mida vocabulario. Dice qué es una entrada, qué campos tiene y cuáles son obligatorios, de dónde sale cada valor, cómo se organiza, qué reglas de español mexicano se aplican, cómo se registra lo que el estudiante sabe, cuándo vuelve una palabra al repaso y qué comprobaciones protegen la calidad.

**Describe lo implementado.** Cada campo, regla y número de este documento existe en el código citado. Cuando algo todavía no existe (pantallas, audio, imágenes), se dice. Si el código y este documento difieren, el error se corrige en el mismo pull request que lo descubre.

**No sustituye a los documentos superiores.** Donde la Tarjeta 06 coincide o podría chocar con un documento aprobado, la sección 0 dice cómo se resolvió. Si aparece un conflicto nuevo, se nombra y se propone una solución **antes** de cambiar nada (Tarjeta 00 §13).

**Marcas** (las mismas de las Tarjetas 03, 04 y 05):

| Marca | Significado |
|---|---|
| **[D]** | Decisión de diseño de Sobremesa tomada en este estándar (o valor inicial que se ajustará con datos) |
| **[F]** | Fundamentado en una fuente: un documento aprobado o una decisión de Addie; se cita |
| **[V]** | Requiere validación por especialista antes de que el contenido afectado pase a «aprobado» |
| **[P]** | Pendiente: decisión de Addie o de un documento o ítem posterior |

**Nombres.** Los nombres de entidades y campos se dan como están en el código (`VocabularyMeaning`, `levelSource`), porque son la referencia exacta. Las explicaciones van en español.

## Contenido

- [0. Relación con los documentos aprobados](#0-relación-con-los-documentos-aprobados)
- [1. Propósito del sistema](#1-propósito-del-sistema)
- [2. Principios pedagógicos](#2-principios-pedagógicos)
- [3. Estructura de datos](#3-estructura-de-datos)
- [4. Definición de cada campo](#4-definición-de-cada-campo)
- [5. Relaciones entre entidades](#5-relaciones-entre-entidades)
- [6. Categorías y subcategorías](#6-categorías-y-subcategorías)
- [7. Criterios de clasificación MCER](#7-criterios-de-clasificación-mcer)
- [8. Estándares de español mexicano](#8-estándares-de-español-mexicano)
- [9. Criterios de pronunciación y audio](#9-criterios-de-pronunciación-y-audio)
- [10. Estados de dominio receptivo y productivo](#10-estados-de-dominio-receptivo-y-productivo)
- [11. Sistema de evaluación](#11-sistema-de-evaluación)
- [12. Sistema de repetición espaciada](#12-sistema-de-repetición-espaciada)
- [13. Reglas de integración con cursos](#13-reglas-de-integración-con-cursos)
- [14. Validaciones y controles de calidad](#14-validaciones-y-controles-de-calidad)
- [15. Ejemplos de entradas completas](#15-ejemplos-de-entradas-completas)
- [16. Reglas para incorporar nuevo vocabulario en el futuro](#16-reglas-para-incorporar-nuevo-vocabulario-en-el-futuro)
- [17. Ampliaciones del 3 de diciembre de 2026](#17-ampliaciones-del-3-de-diciembre-de-2026-tarjeta-06-6-y-16)
- [Estado actual y trabajo pendiente](#estado-actual-y-trabajo-pendiente)

---

## 0. Relación con los documentos aprobados

### 0.1 Puntos de contacto y cómo se resolvieron

| # | Punto de la Tarjeta 06 | Documento aprobado | Riesgo de conflicto | Resolución |
|---|---|---|---|---|
| **V1** | Tres entidades del estudiante: *StudentVocabularyProgress*, *VocabularyLearningEvent*, *VocabularyReviewSchedule* | Tarjeta 02 §13.5, §20.5 y **R1**: dos tablas generales, `evidence_events` y `concept_state`, para todos los conceptos (léxicos, gramaticales, fonológicos, pragmáticos) | Tres tablas solo de vocabulario duplicarían el sistema de evidencia y separarían el vocabulario de la gramática y los sonidos | **R1 aprobada (Addie, 25/11).** No hay tablas propias del vocabulario. *VocabularyLearningEvent* = una fila de `evidence_events` con `concept_kind = 'lexico'`. *StudentVocabularyProgress* y *VocabularyReviewSchedule* = la fila de `concept_state` de ese estudiante, concepto y dirección: el estado y el dominio en unas columnas, la fuerza de repaso y la fecha de vuelta (`review_strength`, `due_at`) en otras. La gramática y los sonidos usarán las mismas tablas (sección 13.7) [F] |
| **V2** | Siete estados de aprendizaje | Blueprint §4.2 (siete etapas internas), §7.5 (cuatro etiquetas visibles); Tarjeta 02 §13.1 (cinco estados, PD3); Tarjeta 04.5 §8.1 | Un cuarto vocabulario de estados, distinto de etapas, estados PD3 y etiquetas | Los siete estados son **nombres internos calculados sobre las etapas** del blueprint, por dirección. El estudiante solo ve las cuatro etiquetas: *Nuevo, Practicando, Lo entiendo, Lo uso*. La correspondencia exacta está en la sección 10.2 [F][D] |
| **V3** | «Nunca se pierde el progreso» | Blueprint §7.4: un concepto dominado que se falla después **pierde** el dominio | Parece contradictorio | **Compatible.** La evidencia nunca se borra ni se reescribe por un fallo o por un cambio de regla; nada vuelve a cero; el concepto vuelve a la etapa 6 y la etiqueta pasa a *Practicando* hasta que se demuestra otra vez en un repaso espaciado (sección 11.6). Lo único que borra evidencia es una acción explícita del estudiante: reiniciar el progreso o borrar la cuenta [F] |
| **V4** | Audio de cada palabra y ejemplo | Blueprint §9.2 y **D1**; Tarjeta 02 §10 | La síntesis de voz del navegador (la usaba el prototipo cerrado del PR #12) | **Nunca síntesis del navegador.** Solo dos fuentes: grabaciones de hablantes nativos (sonidos de Pre-A1 y pares mínimos) y voces neuronales mexicanas **pregeneradas** y revisadas por muestreo. El tipo `VocabularyAudio.source` solo admite esos dos valores. Proveedor y almacenamiento siguen pendientes (**R15, R16**) [F][P] |
| **V5** | Pantallas, actividades y repaso del vocabulario | Blueprint §14 (orden de construcción): evidencia es el ítem 11; las pantallas llegan con los ítems 12, 13, 14 y 16; el blueprint de vocabulario se pide «antes del ítem 15» | Construir pantallas ahora adelantaría ítems que dependen del audio (9) y del reproductor de lecciones (12) | **Alcance elegido por Addie: fundamentos ahora.** Modelo de datos, estándar, organización, lógica de seguimiento y de repaso como código de servidor probado, y validadores en CI. Ninguna pantalla, ningún endpoint. Las pantallas se construyen con sus ítems (sección 1.3) [F] |
| **V6** | Integración con *Speak*, *Read*, *Listen*, *Journal* y el tutor | Blueprint §14, ítems 18–20, 25 y 26: todavía no existen | Diseñar hoy pantallas o datos para sistemas inexistentes | Se integran por **un contrato** (sección 13.5): registran eventos de evidencia con habilidad y tipo de actividad, y leen el estado del concepto. Ninguno guarda su propio dominio [D] |
| **V7** | Nivel MCER de cada palabra | Blueprint §6.1 (nivel y unidad por concepto); Tarjeta 04 §10.1 (sin número fijo por nivel); Tarjeta 00 §15 (no inventar resultados) | Rellenar niveles a ojo o desde las etiquetas antiguas de los mazos | **El nivel nunca se adivina.** Vale `null` con `levelSource: "pendiente"` hasta que lo fije el currículo o una revisión. Hoy solo viene de la Tarjeta 05 (Pre-A1 y A1). Un nivel sin fuente es un error del validador (sección 7) [D] |
| **V8** | Ids de concepto y de entrada | Blueprint §13.2; Tarjeta 02 **R11** | Renombrar ids dejaría progreso huérfano | **R11 aprobada:** id de concepto = id de la tarjeta, permanente. Los ids de entrada también son permanentes y una prueba los congela (`tests/fixtures/entry-ids.json`) [F] |
| **V9** | Estudio por mazos y progreso existente | Blueprint §4.5, §8.3; Tarjeta 02 **R7** | Copiar `card_progress` o contarlo como dominio | **R7 aprobada, opción de lectura:** la caja de `card_progress` se lee como fuerza de repaso receptiva inicial; nunca se copia ni se modifica; el estudio por mazos nunca cuenta como dominio (sección 12.4) [F] |
| **V10** | Papeles de un concepto en el currículo | Tarjeta 04 §12.1 (ocho papeles); Tarjeta 05 (solo marca N y R) | Inventar papeles que el currículo no declara | Se guardan los que la Tarjeta 05 declara: `introduce` (N) y `recicla` (R). El tipo admite además `practica`, `evalua` y `expone`, reservados para cuando un currículo los declare [D][P] |
| **V11** | Familias de actividades (Tarjeta 06 §5) | Catálogo de actividades del blueprint §5.3 y códigos de la Tarjeta 04 §1.4 | Un segundo catálogo de actividades | Las familias son **una agrupación** de los mismos códigos (EX, CC, OM…); no se crean códigos. RB (rúbrica, M3) aún no está en el catálogo (sección 11.2) [D] |
| **V12** | Interfaz del vocabulario (Tarjeta 06 §11) | FD1 (practicar primero, nunca tarjetas primero); PD4 (*Explore · Journal · Me*, *Vocabulario* dentro de *Explore*) | Una pantalla de vocabulario como destino principal | La sección de interfaz se convierte en **reglas para las pantallas futuras** (sección 13.8), coherentes con FD1 y PD4 [F] |
| **V13** | Advertencias sobre dobles sentidos | Tarjeta 04 §10.6, regla 4 (el albur y las malas palabras se explican para reconocerlos y evitarlos) y CU5 (lo vulgar, solo reconocimiento y desde C1) | Explicar significados vulgares en niveles bajos | De Pre-A1 a B2, la advertencia **nombra** el doble sentido y da la alternativa segura, sin explicar el significado vulgar. El contenido de reconocimiento de C1 es una decisión aparte, con especialista [D][V][P] |
| **V14** | Dónde vive el contenido | Tarjeta 02 §8, §20.5 (contenido en el repositorio; datos del estudiante en la base de datos; los alias de ids viven en el repositorio) | Guardar contenido en la base de datos | El contenido es **código TypeScript tipado**, revisado en pull requests y validado en CI. La base de datos solo guarda lo del estudiante [F] |

### 0.2 Decisiones que este documento aplica

| Decisión | Quién y cuándo | Qué significa aquí |
|---|---|---|
| **R1** | Addie, 25/11/2026 | `evidence_events` y `concept_state`, en una migración aditiva nueva; contienen las tres entidades del estudiante de la Tarjeta 06 |
| **R7** (lectura) | Addie, 25/11/2026 | `card_progress` se lee como fuerza de repaso receptiva inicial; no se copia; nunca es dominio |
| **R11** | Addie, 25/11/2026 | Id de concepto = id de tarjeta, permanente. Ids de entrada permanentes, protegidos por `tests/fixtures/entry-ids.json` |
| **Tarjeta 05** con C05-1 a C05-17 | Addie, 25/11/2026 | Los enlaces con lecciones salen de las lecciones de la Tarjeta 05; la regla de cobertura del 95 % es C05-7; el filtro de registro de los mazos es C05-14 |
| **Alcance «fundamentos ahora»** | Addie, 25/11/2026 | Modelo, estándar, organización, seguimiento y repaso como código de servidor probado; validadores en CI. Las pantallas, las actividades dentro de las lecciones y el repaso dentro de las lecciones llegan con los ítems 12, 13 (*Vocabulario* en *Explore*, PD4), 14 y 16 |
| **Contenido como datos tipados** | Tarjeta 02 §8, §20.5 | Contenido en el repositorio, revisado y validado; datos del estudiante en la base de datos |

---

## 1. Propósito del sistema

### 1.1 Para qué sirve

El vocabulario es una parte grande de todos los niveles (Tarjeta 00 §2, «Desarrollo continuo del vocabulario»). Este estándar hace que cada palabra o expresión de Sobremesa:

1. sea un **concepto con id permanente**, que el currículo, las lecciones, el repaso y el progreso nombran igual;
2. tenga la información que las actividades necesitan (forma, género, plural, ejemplos, registro, región, pronunciación, audio);
3. esté **organizada** por tema y por situación, sin duplicados;
4. respete el **español mexicano** como base, con la variación etiquetada;
5. se **mida con evidencia**, receptiva y productiva por separado;
6. vuelva al **repaso** según lo que el estudiante demuestra;
7. pase **comprobaciones automáticas** antes de llegar a un estudiante, y una revisión humana para las decisiones lingüísticas.

### 1.2 Qué cubre y qué no

| Cubre | No cubre |
|---|---|
| El modelo de datos del contenido léxico y de los registros del estudiante para conceptos léxicos | El contenido de los conceptos gramaticales, fonológicos y pragmáticos (usan las mismas tablas de evidencia; sus estándares se escriben aparte) |
| Las reglas que convierten las 6.697 tarjetas existentes en entradas y sentidos | La redacción de lecciones, escenas o diálogos (Tarjetas 03 y 05) |
| Categorías, situaciones, grupos, niveles, registro, variación, pronunciación y audio como datos | La producción del audio y de las imágenes (ítem 9 y guía de ilustración) |
| Estados, evidencia, dominio, olvido y programación del repaso | El diseño visual de las pantallas (solo reglas, sección 13.8) |
| Validadores, informe y procedimiento para añadir vocabulario | Listas de palabras por nivel: las decide el currículo de cada nivel |

### 1.3 Qué está construido y qué llega después

| Parte | Estado (25/11/2026) | Llega con |
|---|---|---|
| Modelo de datos del contenido (`types.ts`) | Implementado | — |
| Catálogo derivado de las tarjetas (`catalog.ts`) | Implementado y probado | — |
| Categorías, situaciones y grupos | Implementado; 50 sentidos sin categoría | Clasificación tarjeta por tarjeta |
| Ocho entradas de ejemplo completas (`enriched.ts`) | Implementado; pendientes de validación [V] | — |
| Enlaces con las lecciones de la Tarjeta 05 | Implementado (1.527 enlaces) | — |
| Enlaces, niveles, prioridad y prerrequisitos desde el código de las lecciones (A2–B2) | Implementado y probado (3/12/2026, sección 13.2 bis) | — |
| Tablas `evidence_events` y `concept_state` | Implementado (migración aditiva) y probado con PGlite | — |
| Cálculo de estados, dominio, olvido y retención (`mastery.ts`) | Implementado y probado | — |
| Programación y selección del repaso (`review.ts`) | Implementado y probado | Ítem 16 lo conecta a las sesiones |
| Registro y lectura de evidencia en el servidor (`evidence.server.ts`) | Implementado y probado; lo usa el reproductor de lecciones (Unidad 1) | Ítem 12 (reproductor de lecciones) |
| Validadores en CI e informe | Implementado | — |
| Audio e imágenes | Solo el tipo de datos; 0 archivos | Ítem 9 (audio); guía de ilustración (ítem 12) |
| Pantalla *Vocabulario* dentro de *Explore* | No existe | Ítem 13 (PD4) |
| Actividades de vocabulario dentro de las lecciones | No existen | Ítems 12 y 14 |
| Repaso dentro de las lecciones | No existe | Ítem 16 |
| *Listen*, *Read*, *Speak*, *Journal*, tutor | No existen | Ítems 18–20, 25, 26 (contrato en la sección 13.5) |

### 1.4 Dónde vive cada cosa

| Archivo | Contenido |
|---|---|
| `src/lib/vocabulary/types.ts` | Entidades y listas de valores permitidos |
| `src/lib/vocabulary/catalog.ts` | Construcción del catálogo desde las tarjetas: derivación, alias, ids de entrada, enlaces con cursos, niveles. **Solo servidor y pruebas** (carga las 6.697 tarjetas; `check:bundle` falla si llega al navegador) |
| `src/lib/vocabulary/categories.ts` | Las 24 categorías, sus 68 subcategorías y la categoría de cada mazo |
| `src/lib/vocabulary/enriched.ts` | Datos curados a mano: las 8 entradas de ejemplo, alias declarados, relaciones, colocaciones, elecciones manuales de enlaces |
| `src/lib/vocabulary/groups.ts` | Situaciones y grupos pedagógicos |
| `src/lib/vocabulary/data/curriculum-terms.json` | Términos de vocabulario extraídos de la Tarjeta 05 (generado) |
| `src/lib/vocabulary/validate.ts` | Las 20 comprobaciones de calidad |
| `src/lib/vocabulary/report.ts` | El informe de calidad |
| `src/lib/vocabulary/mastery.ts` | Catálogo de actividades, regla de dominio, estados, etiquetas, olvido, retención |
| `src/lib/vocabulary/review.ts` | Programación y selección del repaso |
| `src/server/evidence.server.ts` | Registro de evidencia, lectura del estado, reinicio y fusión de estudiantes |
| `netlify/database/migrations/20261130200000_evidence_and_concept_state/migration.sql` | Las dos tablas nuevas |
| `scripts/extract-curriculum-vocabulary.mjs` | Extrae el vocabulario de las lecciones de la Tarjeta 05 |
| `tests/fixtures/entry-ids.json` | Los 6.535 ids de entrada congelados |
| `docs/SOBREMESA_INFORME_DE_VOCABULARIO.md` | Informe generado (cifras actuales y avisos) |

---

## 2. Principios pedagógicos

| # | Principio | Cómo se aplica | Fuente |
|---|---|---|---|
| 1 | La unidad de aprendizaje es el **sentido**, no la palabra escrita | *café* «coffee» y *café* «brown» son dos sentidos de una entrada (`e-cafe`) | [F] Blueprint §6.1; Tarjeta 05 §9.1 |
| 2 | **Lecciones, no mazos** | El vocabulario se enseña en escenas dentro de las lecciones; los mazos son estudio opcional en *Vocabulario* | [F] Tarjeta 00 §10; FD1 |
| 3 | **Receptivo y productivo por separado** | Cada concepto tiene dos direcciones con su propio estado, dominio y repaso | [F] Tarjeta 00 §8; Blueprint §7.2 |
| 4 | **Evidencia observada, no autoevaluación** | La opción múltiple, emparejar, las tarjetas autoevaluadas y lo respondido con ayuda nunca cuentan para el dominio | [F] Blueprint §5.3, §7.2; M9 |
| 5 | **Español mexicano por defecto**, con la variación etiquetada | Variedad de referencia `mx-centro`; las formas de otros países son variantes con etiqueta | [F] Tarjeta 00 §6; Blueprint §3.4; Tarjeta 04 §10.6 |
| 6 | **Los ids no cambian** | Cambiar una traducción, un ejemplo o una categoría nunca cambia un id | [F] R11 |
| 7 | **Contenido en el repositorio, aprendizaje en la base de datos** | Datos tipados revisados en PR; evidencia y estado en Postgres | [F] Tarjeta 02 §8, §20.5 |
| 8 | **Nunca adivinar** | Nivel, plural o variante: si la regla no es segura, el campo queda vacío y una persona decide | [D] |
| 9 | **Las máquinas encuentran candidatos; las personas deciden** | Los avisos van al informe; las decisiones lingüísticas las toma una persona | [D] Tarjeta 06 §9 |
| 10 | **Nada escrito por IA se publica sin revisión** | Lo nuevo entra como `borrador`; solo `revisado` y `aprobado` se usan en lecciones | [F] Tarjeta 02 §22 («solo se publica lo revisado») |
| 11 | **Sin duplicados** | Una palabra repetida en dos mazos se guarda bajo un solo concepto (alias) | [F] Tarjeta 02 §8 |
| 12 | **Olvidar es información, no castigo** | Un fallo acorta el repaso y puede quitar el dominio, pero no borra evidencia ni pone nada a cero | [F] Blueprint §7.4, §8.5 |

---

## 3. Estructura de datos

El sistema separa dos clases de datos (Tarjeta 02 §8, §20.5):

| Clase | Dónde vive | Quién la cambia | Entidades |
|---|---|---|---|
| **Contenido** | En el repositorio, como datos tipados (`src/lib/vocabulary/`), revisados en pull requests y validados en la integración continua | Personas, con revisión | `VocabularyEntry`, `VocabularyMeaning`, `VocabularyForm`, `VocabularyExample`, `VocabularyAudio`, `VocabularyImage`, `VocabularyCategory`, `VocabularyRelation`, `VocabularyCollocation`, `VocabularyRegionalVariant`, `VocabularyCourseLink`, `VocabularySituation`, `VocabularyGroup` |
| **Datos del estudiante** | En la base de datos (Postgres de Netlify), tablas aditivas de la decisión R1 | La aplicación, a partir de lo que el estudiante hace | `evidence_events` (un registro por intento o exposición) y `concept_state` (estado y programación por concepto y dirección) |

**Cómo encajan.** Una **entrada** agrupa los **sentidos** de una palabra (*café* bebida y *café* color). El sentido es el concepto que se aprende y se mide: su id es el id de la tarjeta (R11). Alrededor del sentido cuelgan sus formas, ejemplos, audio, imágenes, colocaciones, variantes regionales, enlaces con lecciones y relaciones con otros sentidos; las categorías, situaciones y grupos lo organizan. Del lado del estudiante, cada intento se guarda como evidencia de un sentido en una dirección (receptiva o productiva), y el estado del concepto se calcula a partir de esa evidencia.

**Las tres entidades de estudiante de la Tarjeta 06** (StudentVocabularyProgress, VocabularyLearningEvent, VocabularyReviewSchedule) son las dos tablas de R1: `evidence_events` es el registro de aprendizaje y `concept_state` guarda a la vez el progreso y la programación del repaso (sección 0).

**Escala.** Ninguna entidad depende de cuántas entradas haya: el catálogo se construye una vez por proceso, solo en el servidor (nunca llega al navegador), y las tablas tienen índices por estudiante y concepto. Agregar miles de entradas no cambia la arquitectura.

La sección 4 define cada campo de cada entidad y de dónde sale hoy; la sección 5 muestra las relaciones entre entidades.

## 4. Definición de cada campo


El modelo está dividido en entidades pequeñas para que cada una crezca sin tocar las demás (`types.ts`). En las tablas, **Obligatorio** significa que el tipo TypeScript no lo marca como opcional; una lista obligatoria puede estar vacía cuando se indica.

### 4.1 Listas de valores compartidas

| Lista | Valores | Uso |
|---|---|---|
| `CEFR_LEVELS` | `Pre-A1`, `A1`, `A2`, `B1`, `B2`, `C1`, `C2` | Nivel del sentido y del grupo. Pre-A1 no es un nivel del MCER (Tarjeta 04 §1.2); se usa como etiqueta de la etapa de fundamentos |
| `ENTRY_TYPES` | `palabra`, `expresion`, `frase`, `colocacion`, `construccion` | Tipo de entrada (Tarjeta 06 §2A) |
| `CONTENT_STATUSES` | `borrador`, `revisado`, `aprobado`, `archivado` | Estado editorial (sección 4.15) |
| `PUBLISHABLE_STATUSES` | `revisado`, `aprobado` | Lo único que puede usarse en una lección o un grupo |
| `PARTS_OF_SPEECH` | `sustantivo`, `verbo`, `adjetivo`, `adverbio`, `pronombre`, `preposicion`, `conjuncion`, `interjeccion`, `numeral`, `interrogativo`, `expresion`, `frase` | Categoría gramatical del sentido |
| `REGISTERS` | `neutro`, `formal`, `informal`, `coloquial`, `jerga`, `vulgar` | Formalidad (sección 8.3) |
| `VARIETIES` | `mx-general`, `mx-centro`, `mx-norte`, `mx-occidente`, `mx-sureste`, `mx-yucatan`, `pan-hispanico`, `es-ES`, `rioplatense`, `caribe`, `andino`, `centroamerica` | Dónde se usa una forma (sección 8.4) |
| `MEXICAN_USES` | `general`, `regional`, `poco-usado-en-mexico` | Lugar del sentido en el español de México (Tarjeta 06 §2F) |
| `Skill` | `Au` (comprensión auditiva), `Or` (expresión oral), `Le` (comprensión lectora), `Es` (expresión escrita), `In` (interacción) | Habilidad de un enlace o de un evento (Tarjeta 04 §1.4) |
| `Direction` | `receptiva`, `productiva` | Dirección del conocimiento |
| `RELATION_TYPES` | `familia`, `sinonimo`, `antonimo`, `semantica`, `falso-amigo`, `confusion`, `par-registro`, `variante-regional` | Tipo de relación entre sentidos |
| `COURSE_ROLES` | `introduce`, `practica`, `recicla`, `evalua`, `expone` | Papel del sentido en una lección (hoy solo se usan `introduce` y `recicla`) |
| `GROUP_SECTION_KINDS` | `personas`, `objetos`, `alimentos`, `lugares`, `acciones`, `descripciones`, `cuerpo`, `salud`, `expresiones` | Secciones de un grupo pedagógico |

### 4.2 `VocabularyEntry` (entrada)

Agrupa los sentidos de una palabra o expresión tal como un estudiante la buscaría.

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | `e-` + forma de la palabra sin tildes ni signos (`e-cafe`, `e-tener-hambre`). **Permanente**: nunca se reutiliza ni se renombra (sección 4.25) |
| `headword` | texto | Sí | La palabra sin artículo, en minúsculas y sin signos de interrogación o exclamación (`café`, `mande`) |
| `entryType` | `ENTRY_TYPES` | Sí | El tipo de su primer sentido |
| `meaningIds` | lista de ids de sentido | Sí (≥1) | Los sentidos, en orden de enseñanza. Cada sentido pertenece a una sola entrada |
| `status` | `CONTENT_STATUSES` | Sí | |
| `createdOn`, `updatedOn` | fecha `AAAA-MM-DD` | Sí | |

### 4.3 `VocabularyMeaning` (sentido; el concepto que se aprende)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | **Id de concepto = id de la tarjeta (R11).** Permanente; se guarda en el progreso de los estudiantes |
| `entryId` | id de entrada | Sí | La entrada a la que pertenece |
| `es` | texto | Sí | La forma española como se enseña, sin el artículo (el artículo va en la forma). Hoy es el texto de la tarjeta |
| `en` | texto | Sí | Significado principal en inglés. Los verbos empiezan con «to» |
| `secondaryEn` | lista de textos | No | Otras traducciones del **mismo** sentido |
| `definitionEs` | texto | No | Definición sencilla en español, a la altura del nivel o por debajo; para Pre-A1 y A1, como máximo 16 palabras |
| `pos` | `PARTS_OF_SPEECH` | Sí | |
| `subPos` | texto | No | Precisión libre: «verbo transitivo», «expresión con tener», «fórmula de cortesía» |
| `countable` | sí/no | No | Sustantivos: contable o no contable |
| `regular` | sí/no | No | Verbos: regular o irregular |
| `level` | `CEFR_LEVELS` o `null` | Sí (puede ser `null`) | `null` hasta que se asigne con una razón (sección 7) |
| `levelSource` | `curriculo`, `revision`, `pendiente` | Sí | De dónde viene el nivel. `pendiente` exige `level: null` |
| `difficulty` | 1–5 | No | 1 fácil, 5 difícil: forma, significado y transferencia desde el inglés |
| `frequencyBand` | `muy-alta`, `alta`, `media`, `baja` | No | Frecuencia en el español de México [V] |
| `priority` | `nucleo`, `apoyo`, `ampliacion` | No | Importancia para el estudiante |
| `prerequisites` | lista de ids de sentido o códigos de gramática (`G01`…) | No | Lo que conviene saber antes |
| `categoryIds` | lista de ids de categoría | Sí (puede estar vacía, con aviso) | La primera es la principal; la categoría madre se incluye también |
| `situationIds` | lista de ids de situación | Sí (puede estar vacía) | Se calcula desde los grupos (sección 6.4) |
| `register` | `REGISTERS` | Sí | |
| `regions` | lista de `VARIETIES` | Sí (≥1) | Dónde se usa esta forma |
| `mexicanUse` | `MEXICAN_USES` | Sí | |
| `note` | texto | No | Nota de uso para el estudiante (la nota de la tarjeta, en inglés) |
| `warnings` | lista de textos | No | Dobles sentidos (se nombran, nunca se explican), usos poco naturales en México, falsos amigos |
| `receptiveOnly` | sí/no | No | Se enseña solo para entender (variantes de España, jerga, muchas palabras de B2–C2) |
| `pronunciation` | `Pronunciation` | Sí | Ver abajo |
| `status` | `CONTENT_STATUSES` | Sí | |
| `review` | `Review` | No (obligatorio si `status` es `aprobado`) | Ver abajo |
| `createdOn`, `updatedOn` | fecha | Sí | |
| `source` | `{ deckSlug, kind }` | Sí | El mazo y el tipo de la tarjeta de origen |

**`Pronunciation`**

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `guide` | texto | Sí | Transcripción para lectores de inglés, sílaba tónica en mayúsculas (`kah-FEH`) (sección 9.1) |
| `ipa` | texto | No | AFI, solo donde ayuda (sección 9.2) |
| `stressedSyllable` | número | No | Sílaba tónica contando desde 1 |
| `variety` | `VARIETIES` | Sí | La pronunciación de referencia; `mx-centro` salvo que se indique otra |

**`Review`**

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `by` | texto | Sí | Nombre o papel de quien revisó. **Una comprobación automática no es un revisor** |
| `on` | fecha | Sí | |
| `note` | texto | No | |

### 4.4 `VocabularyForm` (forma)

Como máximo una por sentido.

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `meaningId` | id de sentido | Sí | |
| `gender` | `masculino`, `femenino`, `comun` | No | `comun` = el mismo sustantivo para los dos géneros (`el / la estudiante`) |
| `articleDef` | texto | No | Artículo definido como se enseña: `el`, `la`, `los`, `las`, `el / la` |
| `articleIndef` | texto | No | `un`, `una`, `unos`, `unas` |
| `singular`, `plural` | texto | No | Solo cuando son seguros (sección 4.20) |
| `masculine`, `feminine` | texto | No | Par de personas o animales: *el doctor / la doctora* |
| `verb` | `{ infinitive, irregular, keyForms? }` | No | Verbos: infinitivo, si es irregular y las formas que el estudiante conoce primero |
| `notes` | texto | No | |

### 4.5 `VocabularyExample` (ejemplo)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | `<id del sentido>#<n>`: `#1` es el ejemplo de la tarjeta; los curados siguen con `#2`, `#3`… |
| `meaningId` | id de sentido | Sí | |
| `es`, `en` | texto | Sí | Oración en español mexicano natural y su traducción idiomática; signos ¿? y ¡! en pareja |
| `context` | texto | No | Dónde o cuándo se diría |
| `situationId` | id de situación | No | |
| `audioId` | id de audio | No | |

### 4.6 `VocabularyAudio` (audio)

Definido; todavía **no hay ningún archivo** (ítem 9).

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | |
| `target` | `{ kind: "meaning" \| "form" \| "example", id }` | Sí | Qué suena: el sentido, una forma o un ejemplo |
| `variety` | `VARIETIES` | Sí | `mx-centro` como base |
| `source` | `grabacion-nativa`, `voz-neural-pregenerada` | Sí | **Ninguna otra fuente** (D1) |
| `speed` | `normal`, `lenta` | Sí | |
| `url` | texto | Sí | Archivo estático enlazado por id (R16 pendiente) |
| `status` | `CONTENT_STATUSES` | Sí | Revisión por muestreo de oído antes de `revisado` |

### 4.7 `VocabularyImage` (imagen)

Definida; todavía **no hay ninguna imagen**. Solo donde una imagen ayuda de verdad.

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id`, `meaningId`, `src` | texto | Sí | |
| `alt` | texto | Sí | Texto alternativo; la imagen nunca lleva información que no esté también en texto |
| `purpose` | `objeto`, `alimento`, `animal`, `lugar`, `accion`, `concepto` | Sí | |
| `status` | `CONTENT_STATUSES` | Sí | |

### 4.8 `VocabularyCategory` (categoría)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | Categoría: `comida-y-bebidas`; subcategoría: `comida-y-bebidas/alimentos` |
| `nameEs`, `nameEn` | texto | Sí | |
| `parentId` | id de categoría | Solo en subcategorías | |

### 4.9 `VocabularyRelation` (relación)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `from`, `to` | ids de sentido | Sí | Las relaciones simétricas se guardan una vez |
| `type` | `RELATION_TYPES` | Sí | Ver abajo |
| `note` | texto | No | |

| Tipo | Significa | Ejemplo |
|---|---|---|
| `familia` | Familia de palabras | *trabajar, trabajo, trabajador* |
| `sinonimo` | Mismo significado | *tomar* – *agarrar* |
| `antonimo` | Contrario | *barato* – *caro* |
| `semantica` | Mismo campo o función | *perdón* – *disculpe* |
| `falso-amigo` | Parece una palabra inglesa con otro significado | *librería* – *library* |
| `confusion` | Se confunden al aprender; el repaso las trae juntas (sección 12.5) | *derecha* – *izquierda*; *café* bebida – *café* color |
| `par-registro` | El mismo uso en otro registro | *perdón* – *disculpe* |
| `variante-regional` | La misma cosa en otra variedad | *jitomate* – *tomate* |

### 4.10 `VocabularyCollocation` (colocación)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `id` | texto | Sí | `col-` + la combinación (`col-tomar-un-cafe`) |
| `meaningId` | id de sentido | Sí | El sentido con el que se enseña |
| `es`, `en` | texto | Sí | |
| `withMeaningIds` | ids de sentido | No | Los otros sentidos de la combinación, cuando son entradas |

### 4.11 `VocabularyRegionalVariant` (variante regional)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `meaningId` | id de sentido | Sí | El sentido mexicano |
| `variety` | `VARIETIES` | Sí | Dónde se usa la variante |
| `form` | texto | Sí | La forma en esa variedad (*coche* en `es-ES` para *carro*) |
| `preferredInMexico` | sí/no | Sí | `true` solo para variantes dentro de México que se prefieren en su región |
| `note` | texto | No | |

### 4.12 `VocabularyCourseLink` (enlace con el currículo)

| Campo | Tipo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `meaningId` | id de sentido | Sí | |
| `course` | texto | Sí | `PA.1`, `PA.2`, `A1.1`, `A1.2` (Tarjeta 05 §1.3) |
| `unit` | texto | Sí | `U01`…`U15` |
| `lesson` | texto | No | `U06.L06` |
| `role` | `COURSE_ROLES` | Sí | `introduce` (N) o `recicla` (R) hoy |
| `depth` | `productivo`, `receptivo` | Sí | La profundidad que busca esa lección |
| `skill`, `situationId`, `activityId` | | No | Reservados para cuando el currículo en datos los declare |
| `source` | texto | Sí | De dónde salió el enlace: `tarjeta-05` |
| `needsReview` | sí/no | No | La coincidencia entre la palabra de la lección y el sentido debe confirmarla una persona |

### 4.13 `VocabularySituation` y `VocabularyGroup`

| Entidad | Campo | Obligatorio | Valores y reglas |
|---|---|---|---|
| `VocabularySituation` | `id`, `nameEs`, `nameEn` | Sí | Escenas de la Tarjeta 05 (`en-la-fonda`) |
| `VocabularyGroup` | `id` | Sí | `grupo-` + nombre |
| | `titleEs`, `titleEn` | Sí | |
| | `situationId` | No | |
| | `level` | No | |
| | `sections` | Sí (≥1) | Lista de `{ kind: GROUP_SECTION_KINDS, meaningIds }` |

### 4.14 Alias y huecos (estructuras del catálogo, no entidades de contenido)

- **Alias:** un mapa `id de sentido duplicado → id del sentido principal`. El progreso se guarda bajo el principal; los dos ids de tarjeta siguen siendo válidos (sección 4.26).
- **Hueco (`CatalogueGap`):** un término de una lección de la Tarjeta 05 que no se pudo enlazar: `sin-entrada` (no hay sentido) o `ambiguo` (hay varios y una persona debe elegir), con sus candidatos.

### 4.15 Estado editorial

| Estado | Significa | ¿Se publica o se usa en una lección? |
|---|---|---|
| `borrador` | Escrito, sin revisar. Todo lo que escribe una IA entra así | **No.** El validador da error si una lección o un grupo lo usa |
| `revisado` | Revisado por una persona (editorial) | Sí |
| `aprobado` | Validado por especialista cuando hace falta [V]; exige `review.by` | Sí |
| `archivado` | Retirado. El id sigue vivo para no dejar progreso huérfano | **No** |

Hoy los 6.553 sentidos y las 6.535 entradas están en `revisado`. Ninguno está `aprobado` (sección 4.29).

### 4.16 Registros del estudiante (R1)

Viven en la base de datos (migración `20261130200000_evidence_and_concept_state`, aditiva: no cambia ninguna tabla existente). Ambas cuelgan de `learners` con borrado en cascada.

**`evidence_events`** — *VocabularyLearningEvent*. Una fila por intento (o exposición) sobre un concepto en una dirección. Es el registro del que se calcula el dominio, así que el estado siempre puede recalcularse si la regla cambia.

| Columna | Tipo | Obligatoria | Valores y reglas |
|---|---|---|---|
| `id` | bigserial | Sí | Clave |
| `learner_id` | texto | Sí | → `learners.id` |
| `concept_id` | texto | Sí | Id de sentido principal (un alias se guarda bajo su principal) |
| `concept_kind` | texto | Sí (por defecto `lexico`) | `lexico`, `gramatica`, `sonido`, `pragmatica` |
| `direction` | texto | Sí | `receptiva`, `productiva` |
| `skill` | texto | No | `Au`, `Or`, `Le`, `Es`, `In` |
| `activity_type` | texto | Sí | Código del catálogo (sección 11.2) |
| `stage` | smallint | No | Etapa nominal de la actividad |
| `result` | texto | Sí | `correcto`, `incorrecto`, `visto` |
| `help_used` | boolean | Sí (por defecto `false`) | Cualquier ayuda: pista, banco de palabras, traducción, modelo, audio lento o repetido |
| `error_tag` | texto | No | Patrón de error (`genero`, `ser-estar`…) |
| `response_ms` | entero ≥ 0 | No | |
| `confidence` | 1–3 | No | Solo si el estudiante eligió decir cuán seguro estaba |
| `lesson_id`, `activity_id`, `content_version` | texto | No | |
| `local_day` | fecha | Sí | Fecha local del estudiante |
| `created_at` | timestamptz | Sí | |

**`concept_state`** — *StudentVocabularyProgress* y *VocabularyReviewSchedule*. Una fila por estudiante, concepto y dirección (clave primaria compuesta). Se actualiza en la misma transacción que guarda la evidencia.

| Columna | Tipo | Valores y reglas |
|---|---|---|
| `learner_id`, `concept_id`, `direction` | texto | Clave primaria |
| `concept_kind` | texto | Por defecto `lexico` |
| `state` | texto | Uno de los siete estados (sección 10.2) |
| `stage` | smallint 0–7 | Etapa del blueprint |
| `review_strength` | smallint 0–5 | Fuerza de repaso |
| `due_at` | timestamptz | Cuándo vuelve |
| `mastered_at` | timestamptz | Cuándo se alcanzó el dominio vigente |
| `needs_reinforcement` | boolean | Dominado una vez y fallado después |
| `retained` | boolean | Retención demostrada (≥14 días) |
| `exposures`, `attempts`, `correct`, `incorrect`, `success_days` | enteros | Resumen |
| `last_activity_type` | texto | Para variar la actividad |
| `first_seen_at`, `last_seen_at`, `updated_at` | timestamptz | |

Índices: `(learner_id, concept_id, direction, created_at)` y `(learner_id, local_day)` en `evidence_events`; `(learner_id, due_at)` en `concept_state`. Respecto a la Tarjeta 02 §20.5, se añadieron columnas de resumen (`state`, `retained`, contadores, `last_activity_type`, fechas) y `concept_kind`, `response_ms` y `confidence`; ninguna cambia lo que la Tarjeta 02 propuso.

---

### Cómo se llenan hoy los campos a partir de las tarjetas

Las subsecciones 4.17 a 4.29 explican de dónde sale cada campo para el vocabulario que ya existía (las 6.697 tarjetas).


`catalog.ts` construye el catálogo una vez por proceso a partir de los mazos (`DECKS`). **Nada aquí cambia una tarjeta ni un id.** Los archivos de mazos siguen siendo la fuente del texto (español, inglés, nota, ejemplo, transcripción); el catálogo deriva los campos estructurados y guarda las reglas de derivación en un solo lugar.

Campos de una tarjeta: `id`, `es`, `en`, `say` (transcripción), `kind` (tipo, a veces con « · formal» o « · informal»), `article`, `note`, `example { es, en }`.

### 4.17 Qué tarjetas son vocabulario

| Mazos | Tarjetas | Qué son |
|---|---|---|
| 285 mazos de vocabulario | 6.553 | Un sentido cada una |
| 9 mazos de gramática (con panel de regla, `deck.lesson`) | 144 | Ejercicios de gramática: **no** son vocabulario; serán conceptos gramaticales |
| **Total** | **6.697** | Todas conservan su id |

### 4.18 Del tipo de tarjeta a la categoría gramatical, el tipo de entrada y el registro

| `kind` (parte antes de « · ») | `pos` | `entryType` |
|---|---|---|
| `noun` | `sustantivo` | `palabra` |
| `verb` | `verbo` | `palabra` |
| `adjective` | `adjetivo` | `palabra` |
| `adverb` | `adverbio` | `palabra` |
| `pronoun` | `pronombre` | `palabra` |
| `preposition` | `preposicion` | `palabra` |
| `conjunction` | `conjuncion` | `palabra` |
| `interjection` | `interjeccion` | `palabra` |
| `number` | `numeral` | `palabra` |
| `question word` | `interrogativo` | `palabra` |
| `phrase`, `expression`, `idiom`, `saying`, `slang` | `expresion` | `expresion` |
| `sentence` | `frase` | `frase` |
| Cualquiera, en el mazo `medio-expresiones-con-tener-hacer-y-dar` | según su tipo | `colocacion` |
| `verb` de varias palabras (*tener hambre*, *tomar el camión*) | `verbo` | `colocacion` |

`construccion` no se deriva de ninguna tarjeta: queda para entradas nuevas.

**Registro:**

| Tipo de tarjeta | `register` |
|---|---|
| Base `slang` | `jerga` |
| Etiqueta « · formal» | `formal` |
| Etiqueta « · informal» | `informal` |
| Cualquier otro | `neutro` |

`coloquial` y `vulgar` no se derivan nunca: los asigna una persona. Hoy: 5.904 `neutro`, 346 `formal`, 296 `informal` y 7 `jerga` (el mazo `mexico`: *güey, carnal, compa, mana, chamba, lana, chela*).

### 4.19 Género desde el artículo

Solo para sustantivos con artículo. En un compuesto (*el agua fresca*, *el fin de semana*) decide la primera palabra.

| `article` | `gender` |
|---|---|
| `el` | `masculino`, salvo los sustantivos femeninos con *a* tónica inicial de la lista de abajo, que son `femenino` |
| `los` | `masculino` |
| `la`, `las` | `femenino` |
| `el / la` | `comun` |
| Sin artículo | Sin género |

**Femeninos con «el»** (`FEMININE_WITH_EL`): *agua, acta, águila, alma, arma, ala, área, aula, hambre, hacha, hada, ancla, alga, arpa, haba, asma, ave*. Solo estos pueden ir con `el` y género femenino sin error (*el agua fría, las aguas*). Una palabra nueva de este tipo se añade a la lista en el mismo PR. [D]

Hoy hay 2.594 formas: 1.346 masculinas, 1.180 femeninas y 67 comunes.

### 4.20 Plural

Si el artículo es plural (`los`, `las`), la forma es el plural y no hay singular. Si no, la forma es el singular y el plural se calcula con `regularPlural` **solo cuando las reglas son seguras**; si no lo son, el campo queda vacío. Nunca se adivina.

| Caso | Regla | Ejemplos |
|---|---|---|
| Más de una palabra, mayúsculas o signos | Sin plural | *fin de semana* |
| Excepciones donde se mueve el acento | Lista fija | *carácter → caracteres, régimen → regímenes, espécimen → especímenes* |
| Termina en *a, e, i, o, u, é, ó* | + *s* | *mesa → mesas, café → cafés* |
| Termina en *á, í, ú* | Sin plural (se usan *-s* y *-es*) | *menú* |
| Termina en *z* | *z → ces* | *lápiz → lápices* |
| Termina en *s* o *x*, última sílaba átona | Invariable (si tiene más de una sílaba) | *lunes → lunes* |
| Termina en *s*, una sola sílaba | + *es* | *mes → meses* |
| Termina en *s*, última sílaba tónica | Quita la tilde final + *es* | *autobús → autobuses, inglés → ingleses*; el hiato la conserva: *país → países* |
| Termina en *n, l, r, d, j, y* con tilde | Quita la tilde de la última sílaba + *es*; una tilde anterior se conserva | *canción → canciones, árbol → árboles* |
| Llana terminada en *n*, dos sílabas o más | Pasa a esdrújula y gana tilde | *examen → exámenes, joven → jóvenes, imagen → imágenes* |
| Otra terminación en *n, l, r, d, j, y* | + *es* | *flor → flores, ciudad → ciudades, reloj → relojes, rey → reyes* |
| Cualquier otra terminación | Sin plural | |

### 4.21 Sílaba tónica desde la transcripción

`stressedSyllable` se lee de `say` cuando la transcripción es **una sola palabra**: es la posición (desde 1) de la sílaba escrita toda en mayúsculas. *kah-FEH* → 2; *MEH-sah* → 1; *BWEH-nohs DEE-ahs* → sin valor. Hoy la tienen 3.590 sentidos (55 %).

### 4.22 Variantes de España desde las notas

Una nota con la forma «Spain says X[ for …][;.]» produce una `VocabularyRegionalVariant` con `variety: "es-ES"` y `preferredInMexico: false` por cada forma, separando por comas y por « or ». Ejemplo: la nota de *jugo* en el mazo de contraste produce la variante *zumo*. Hoy hay 216 variantes de España derivadas así, más las curadas.

**Limitación conocida.** El patrón recorta mal algunas notas y produce variantes que no son formas: por ejemplo «which is also understood» (`basico-la-casa-papel-de-bano`), «cubo and much of South America says balde» (`medio-casa-y-vida-diaria-cubeta`), «which comes from Nahuatl tizatl» (`local-palabras-del-nahuatl-gis`), o el refrán de `avanzado-refranes-mexicanos-el-que-madruga-dios-lo-ayuda` partido en dos por su coma. Ninguna comprobación lo detecta todavía. Hasta corregir el patrón, estas variantes no deben mostrarse ni usarse para aceptar respuestas sin revisión [P].

### 4.23 Advertencias desde las notas

| Origen | Advertencia |
|---|---|
| La nota contiene «Avoid», «crude», «vulgar» o «double meaning» | La nota completa |
| El mazo es `medio-falsos-amigos` | «Falso amigo: » + la nota (o la traducción) |
| Datos curados (`enriched.ts`) | Las que escribió una persona |

Hoy 28 sentidos tienen advertencias.

### 4.24 Ejemplos

El ejemplo de la tarjeta es `<id>#1`. Los ejemplos curados se añaden como `#2`, `#3`… con contexto y situación. Hoy hay 6.563 ejemplos; 8 sentidos tienen dos o más.

### 4.25 Entradas y sus ids

1. **Forma normalizada** (`normalize`): NFC, minúsculas, sin lo que va entre paréntesis, sin ¿ ¡ ? ! . , … ; : comillas ni espacios de más. **Conserva las tildes:** *papa* y *papá* son entradas distintas.
2. **Palabra de entrada** (`headword`): la forma normalizada sin artículo inicial (*el, la, los, las, un, una, unos, unas*). Los sentidos con la misma palabra de entrada forman una entrada.
3. **Id:** `e-` + la palabra sin tildes, *ñ → n*, y todo lo que no sea letra o número convertido en guion. Si dos palabras dan el mismo id (*como* y *cómo*, *papa* y *papá*, *te* y *té*), la segunda en orden alfabético recibe `-2`, la tercera `-3`. Hoy hay 13 ids con ese sufijo, por ejemplo `e-como-2`, `e-papa-2`, `e-futbol-2` (los números de otros ids, como `e-911`, son parte de la palabra).
4. **Permanencia:** `tests/fixtures/entry-ids.json` guarda los 6.535 ids que ya existen; la prueba «every entry id that has ever shipped still exists» falla si alguno desaparece. Si una corrección de ortografía o una palabra nueva cambiaría un id existente (también por el orden de los sufijos), el id se fija en `ENTRY_ID_OVERRIDES` (`palabra de entrada → id`) en el mismo PR.
5. **Tipo y estado:** la entrada toma el tipo de su primer sentido y queda `revisado`.

Hoy 18 entradas tienen más de un sentido: *café* (bebida y color), *naranja* (fruta y color), *bueno* (adjetivo y el «¿Bueno?» del teléfono), *verdad* (*la verdad* y *¿verdad?*), *desafortunadamente*, y las palabras del mazo de contraste que repiten otra tarjeta.

### 4.26 Alias: duplicados guardados bajo un solo concepto

| Tipo | Regla | Hoy |
|---|---|---|
| Declarados (`ALIASES` en `enriched.ts`) | Una persona decide que dos tarjetas son el mismo sentido | 6: *contento*, *enfermo*, *ocupado*, *fútbol*, *fútbol americano*, *desafortunadamente* |
| Automáticos | Misma palabra sin artículo y misma categoría gramatical, cuando una de las copias está en el mazo de contraste España–México (`local-ojo-espana-y-doble-sentido`): la copia del mazo de contraste es alias de la otra | 13 (*jugo, papa, ustedes, tengo calor, departamento, baño, tenis, chamarra, computadora, celular, mesero, estacionar, gis*) |

Un alias declarado siempre gana. Un alias no puede apuntar a otro alias (error `referencia-rota`). `conceptIdFor(id)` devuelve el id principal: la evidencia y el estado se guardan bajo él, y el estudio por mazos de cualquiera de los dos ids se lee (R7). **Nunca se borra ni se renombra una tarjeta duplicada:** se declara el alias.

### 4.27 Situaciones

`situationIds` se calcula desde los grupos: si un sentido aparece en un grupo con situación, recibe esa situación. Hoy la tienen 96 sentidos.

### 4.28 Datos curados

`ENRICHED` (en `enriched.ts`) añade a un sentido, por su id de tarjeta, campos que la tarjeta no tiene: cualquier campo del sentido salvo `id`, `entryId`, `es` y `source`; la forma; ejemplos; variantes. Lo curado **reemplaza** lo derivado en los campos que trae. El validador rechaza claves que no son ids de sentido, para que un error de escritura no pase en silencio.

### 4.29 Estado de lo que existía antes del estándar

Todos los sentidos derivados quedan `revisado` con esta revisión:

```yaml
by: "revisión editorial de los mazos"
on: "2026-11-24"
note: "Contenido anterior al estándar de vocabulario; pendiente de validación lingüística especializada."
```

Las tarjetas pasaron revisión editorial y la comprobación automática de pronunciación antes de publicarse; ninguna ha tenido validación especializada, así que ninguna es `aprobado`. Fechas: `createdOn` y `updatedOn` = `2026-11-24`; las entradas curadas tienen `updatedOn: 2026-11-25`. Variedad de pronunciación: `mx-centro`. Regiones: `["mx-general"]`. Uso en México: `general`. Una persona cambia estos valores cuando hacen falta (sección 8).

---

## 5. Relaciones entre entidades


```mermaid
erDiagram
  VocabularyEntry ||--|{ VocabularyMeaning : "agrupa"
  VocabularyMeaning |o--o{ VocabularyMeaning : "alias de"
  VocabularyMeaning ||--o| VocabularyForm : "forma"
  VocabularyMeaning ||--|{ VocabularyExample : "ejemplos"
  VocabularyMeaning ||--o{ VocabularyRegionalVariant : "variantes"
  VocabularyMeaning ||--o{ VocabularyCollocation : "colocaciones"
  VocabularyRelation }o--|| VocabularyMeaning : "from"
  VocabularyRelation }o--|| VocabularyMeaning : "to"
  VocabularyMeaning }o--o{ VocabularyCategory : "categorias"
  VocabularyCategory |o--o{ VocabularyCategory : "subcategorias"
  VocabularyMeaning }o--o{ VocabularySituation : "situaciones"
  VocabularyGroup }o--o| VocabularySituation : "escena"
  VocabularyGroup }o--|{ VocabularyMeaning : "secciones"
  VocabularyMeaning ||--o{ VocabularyCourseLink : "lecciones"
  VocabularyMeaning ||--o{ VocabularyAudio : "audio"
  VocabularyExample ||--o{ VocabularyAudio : "audio"
  VocabularyMeaning ||--o{ VocabularyImage : "imagen"
  learners ||--o{ evidence_events : "learner_id"
  learners ||--o{ concept_state : "learner_id"
  learners ||--o{ card_progress : "learner_id"
  VocabularyMeaning ||--o{ evidence_events : "concept_id"
  VocabularyMeaning ||--o{ concept_state : "concept_id"
  VocabularyMeaning ||--o{ card_progress : "card_id, solo lectura R7"

  VocabularyEntry {
    string id PK "e-cafe"
    string headword
    string entryType
    string status
  }
  VocabularyMeaning {
    string id PK "id de tarjeta, R11"
    string entryId FK
    string es
    string en
    string pos
    string level "null hasta asignarse"
    string levelSource
    string register
    string mexicanUse
    string status
  }
  evidence_events {
    bigint id PK
    string learner_id FK
    string concept_id
    string direction
    string activity_type
    string result
    boolean help_used
    date local_day
  }
  concept_state {
    string learner_id PK
    string concept_id PK
    string direction PK
    string state
    int stage
    int review_strength
    timestamp due_at
    timestamp mastered_at
  }
```

Lo que está arriba de `learners` vive en el repositorio (contenido); `learners`, `evidence_events`, `concept_state` y `card_progress` viven en la base de datos. `card_progress` no se modifica nunca desde el sistema de vocabulario: solo se lee (R7).

---

## 6. Categorías y subcategorías

Un sentido tiene **categorías** (qué es) y puede pertenecer a **grupos** (dónde se usa junto con otras palabras). Los grupos nunca sustituyen a las categorías.

### 6.1 Las 24 categorías

Veinte son las que pide la Tarjeta 06; cuatro más recogen vocabulario existente que no cabe en ninguna de ellas. Hay 68 subcategorías. «Mazos» es cuántos mazos tienen esa categoría (o una subcategoría suya) como principal; «Sentidos» cuenta los sentidos principales (sin alias), según el informe.

| # | Id | Categoría | Subcategorías | Mazos | Sentidos |
|---|---|---|---|---|---|
| 1 | `personas-y-relaciones` | Personas y relaciones | Familia · Personas · Profesiones · Relaciones y personalidad | 9 | 258 |
| 2 | `hogar-y-objetos` | Hogar y objetos cotidianos | La casa · Cocina y utensilios · Herramientas y materiales · Objetos personales | 7 | 198 |
| 3 | `comida-y-bebidas` | Comida y bebidas | Alimentos · Bebidas · Cocinar · En el restaurante y la fonda | 5 | 161 |
| 4 | `animales` | Animales | — | 2 | 36 |
| 5 | `naturaleza-y-medioambiente` | Naturaleza y medioambiente | El clima · Medioambiente · Naturaleza | 6 | 144 |
| 6 | `colores-y-formas` | Colores y formas | Formas | 2 | 15 |
| 7 | `descripciones-y-caracteristicas` | Descripciones y características | Aspecto de las personas · Carácter · Cómo son las cosas | 11 | 370 |
| 8 | `numeros-y-cantidades` | Números y cantidades | Medidas y cantidades · Números | 2 | 71 |
| 9 | `tiempo-y-calendario` | Tiempo, fechas y calendario | Celebraciones · Días, meses y fechas · Frecuencia y duración · La hora · Planes | 10 | 186 |
| 10 | `lugares-y-ubicaciones` | Lugares y ubicaciones | La ciudad y el barrio · Direcciones y ubicación | 4 | 93 |
| 11 | `acciones-y-actividades` | Acciones y actividades | Expresiones con verbos · Verbos frecuentes · La vida diaria | 28 | 927 |
| 12 | `emociones-y-sentimientos` | Emociones y sentimientos | — | 10 | 169 |
| 13 | `transporte-y-desplazamientos` | Transporte y desplazamientos | Ir y venir · Transporte · Viajes | 5 | 102 |
| 14 | `compras-y-dinero` | Compras y dinero | De compras · Dinero y finanzas · Trámites y servicios | 11 | 241 |
| 15 | `ropa-y-accesorios` | Ropa y accesorios | — | 2 | 36 |
| 16 | `cuerpo-y-cuidado-personal` | Cuerpo y cuidado personal | Apariencia · El cuerpo · Cuidado personal | 4 | 75 |
| 17 | `salud-y-bienestar` | Salud y bienestar | Problemas y emergencias · En el médico | 10 | 202 |
| 18 | `trabajo-y-estudios` | Trabajo y estudios | Atención al cliente · Comunicación profesional · Escuela y estudios · Oficina y administración · El trabajo | 62 | 1.340 |
| 19 | `tecnologia-y-comunicacion` | Tecnología y comunicación | Mundo digital · Teléfono, mensajes y correo | 9 | 175 |
| 20 | `interaccion-social` | Interacción social y conversaciones | Contar lo que pasó · Conversación cotidiana · Expresiones mexicanas · Opiniones · Pedir y ofrecer · Preguntar · Presentarse y conocer a alguien · Saludos y cortesía | 54 | 848 |
| 21 | `ocio-deportes-y-cultura` | Ocio, deportes y cultura | Arte y entretenimiento · Cultura e historia de México · Deportes · Gustos | 6 | 152 |
| 22 | `sociedad-noticias-y-gobierno` | Sociedad, noticias y gobierno | Gobierno y ley · Medios y noticias · Vida y sociedad | 5 | 144 |
| 23 | `ideas-y-conceptos` | Ideas y conceptos | — | 7 | 278 |
| 24 | `palabras-funcionales` | Palabras para unir y relacionar | Adverbios · Conectores · Preposiciones · Pronombres | 12 | 263 |
| — | (sin categoría) | | | 2 | 50 |

Los ids de las subcategorías son `categoría/subcategoría` (por ejemplo `interaccion-social/saludos-y-cortesia`); la lista completa está en `categories.ts`.

**Por qué hay cuatro más** [D]. El vocabulario que ya existe incluye mazos que no caben en las veinte sin forzarlos:

| Categoría añadida | Qué recoge | Mazos de ejemplo |
|---|---|---|
| Ocio, deportes y cultura | Deportes, gustos, arte y entretenimiento, cultura e historia de México | `tiempo-libre`, `frases-me-gusta`, `avanzado-deportes`, `avanzado-cultura-e-historia-de-mexico` |
| Sociedad, noticias y gobierno | Vida social, medios, leyes y gobierno (B1 en adelante) | `medio-vida-y-sociedad`, `extra-noticias-gobierno-y-ley`, `avanzado-medios-y-noticias` |
| Ideas y conceptos | Sustantivos abstractos e ideas | `medio-ideas-abstractas`, `extra-ideas-y-conceptos-1` a `-3`, `avanzado-sustantivos-abstractos-1` y `-2` |
| Palabras para unir y relacionar | Pronombres, preposiciones, conectores, adverbios | `basico-pronombres`, `basico-preposiciones`, `medio-conectores`, `medio-adverbios` |

Las categorías son datos: añadir una no cambia el modelo. Sus ids se guardan en el contenido, no en los datos del estudiante, así que pueden renombrarse en un PR si hace falta; se mantienen estables por defecto.

### 6.2 Cómo recibe un sentido su categoría

1. Cada mazo de vocabulario tiene una categoría principal en `DECK_CATEGORIES` (los 285 están ahí; una prueba lo exige).
2. Cada tarjeta del mazo recibe esa categoría y su categoría madre (`withParents`): `["comida-y-bebidas/alimentos", "comida-y-bebidas"]`.
3. `CARD_CATEGORY_OVERRIDES` (vacío hoy) asigna categorías tarjeta por tarjeta cuando la del mazo es incorrecta o falta.
4. Dos mazos tienen `null` porque sus tarjetas son demasiado variadas: **`medio-falsos-amigos`** (11 tarjetas) y **`medio-mas-sustantivos`** (39). Sus 50 sentidos salen como aviso `sin-categoria` hasta que se clasifiquen una por una.

**Limitación conocida.** La categoría por mazo es gruesa: *mesa* (`ciudad-mesa`) queda en «La ciudad y el barrio» porque su mazo es `ciudad`, y el mazo `tiempo` queda en «Números». Se corrige con `CARD_CATEGORY_OVERRIDES`, sin cambiar ids [P].

### 6.3 Situaciones

Escenas de la Tarjeta 05 donde las palabras se usan juntas.

| Id | Situación |
|---|---|
| `saludos-y-cortesia` | Saludar y ser cortés |
| `en-el-cafe` | En el café |
| `en-la-cocina` | En la cocina |
| `en-casa` | En casa |
| `en-el-mercado` | En el mercado y el tianguis |
| `de-compras` | De compras |
| `en-la-fonda` | En la fonda |
| `por-la-ciudad` | Por la ciudad |
| `el-clima-y-la-ropa` | El clima y la ropa |
| `en-la-farmacia` | En la farmacia |

### 6.4 Grupos pedagógicos

Un grupo presenta palabras **como una escena, no como una lista**: las divide por lo que hacen (personas, objetos, alimentos, lugares, acciones, descripciones, cuerpo, salud, expresiones). Una lección o un repaso puede usar el grupo para presentar o volver a traer las palabras juntas.

| Id | Título | Situación | Nivel | Secciones |
|---|---|---|---|---|
| `grupo-la-cocina` | La cocina | `en-la-cocina` | — | objetos · alimentos · acciones · descripciones · expresiones |
| `grupo-en-el-cafe` | En el café | `en-el-cafe` | Pre-A1 | alimentos · objetos · expresiones |
| `grupo-en-el-mercado` | En el mercado | `en-el-mercado` | Pre-A1 | alimentos · descripciones · expresiones |
| `grupo-en-casa` | En casa | `en-casa` | Pre-A1 | lugares · objetos |
| `grupo-de-compras` | De compras | `de-compras` | A1 | acciones · objetos · descripciones · expresiones |
| `grupo-en-la-fonda` | En la fonda | `en-la-fonda` | A1 | personas · alimentos · expresiones |
| `grupo-por-la-ciudad` | Por la ciudad | `por-la-ciudad` | A1 | lugares · objetos · descripciones · acciones |
| `grupo-saludos-y-cortesia` | Saludar y ser cortés | `saludos-y-cortesia` | Pre-A1 | expresiones |
| `grupo-el-clima-y-la-ropa` | El clima y la ropa | `el-clima-y-la-ropa` | A1 | expresiones · objetos |
| `grupo-en-la-farmacia` | En la farmacia | `en-la-farmacia` | A1 | lugares · personas · cuerpo · salud |

**El ejemplo de la Tarjeta 06: la cocina** (`grupo-la-cocina`)

| Sección | Palabras (ids) |
|---|---|
| Objetos | *plato* (`basico-cocina-y-utensilios-plato`), *vaso* (`…-vaso`), *cuchara* (`…-cuchara`), *tenedor* (`…-tenedor`), *taza* (`…-taza`), *mesa* (`ciudad-mesa`) |
| Alimentos | *arroz* (`basico-comida-arroz`), *pollo* (`comida-pollo`), *verduras* (`comida-verduras`) |
| Acciones | *cocinar* (`basico-verbos-comunes-3-cocinar`), *cortar* (`basico-verbos-comunes-2-cortar`), *servir* (`verbos-servir`), *lavar* (`basico-verbos-comunes-1-lavar`) |
| Descripciones | *caliente* (`basico-adjetivos-1-caliente`), *frío* (`basico-adjetivos-1-frio`), *salado* (`basico-adjetivos-2-salado`) |
| Expresiones | *tener hambre* (`basico-sentimientos-tener-hambre`) |

**Reglas de los grupos** [D]: todos los ids deben existir y ser publicables (error `referencia-rota` o `publicacion`); un grupo con menos de 6 palabras o una sección vacía es aviso `grupo-pobre`; una palabra puede estar en varios grupos (*mesa* está en la cocina y en casa); el nivel del grupo es orientativo y no asigna nivel a sus palabras.

---

## 7. Criterios de clasificación MCER

### 7.1 La regla implementada

| Paso | Regla |
|---|---|
| Por defecto | `level: null`, `levelSource: "pendiente"`. En los informes: «sin asignar» |
| Desde el currículo | Para cada enlace con una lección de la Tarjeta 05 con papel `introduce` y sin `needsReview`, el sentido recibe el nivel de la unidad: **U01–U09 → Pre-A1**, **U10–U15 → A1**. Si hay varios, gana el más temprano. `levelSource: "curriculo"` |
| Excepción: Unidades 1–5 | Una introducción **receptiva** en las Unidades 1–5 **no** fija nivel: allí las palabras ilustran sonidos y letras (Tarjeta 05 §9.2). Una introducción productiva en esas unidades sí lo fija (*¿mande?*, U03.L06) |
| Desde las lecciones (3/12/2026) | Las unidades que solo existen como código (A2, B1, B2…) fijan nivel igual: el sentido recibe el nivel (`Unit.level`) de la **primera** unidad que lo usa (sección 13.2 bis). Las Unidades 1–5 nunca lo fijan por esta vía, y las comprobaciones de unidad (`evalua`) tampoco. Un nivel de la Tarjeta 05 solo baja si una lección lo enseña antes; un nivel `revision` no se toca |
| Reciclajes | Un enlace `recicla` nunca fija nivel |
| Desde una revisión | Una persona puede fijar el nivel con `levelSource: "revision"` y un registro `review` |
| Nunca | Desde las etiquetas antiguas de los mazos (*Primer paso*…*Profesional*), que no son niveles del MCER (Blueprint §3.5); desde la frecuencia sola; a ojo |
| Comprobación | Un nivel con `levelSource: "pendiente"` es **error** `nivel-sin-fuente`; un nivel fuera de la lista es error `valor-invalido` |

Cursos por unidad: U01–U05 → `PA.1`, U06–U09 → `PA.2`, U10–U12 → `A1.1`, U13–U15 → `A1.2` (Tarjeta 05 §1.2).

**Hoy** (sentidos principales): 218 en Pre-A1, 296 en A1 y 6.020 sin asignar. Ejemplo de la excepción: *tenedor* aparece en las Unidades 1–5 solo para ilustrar un sonido, así que no recibe Pre-A1 por eso.

### 7.2 Criterios para asignar niveles en el futuro

Cuando se escriba el currículo de A2 en adelante, o cuando una revisión asigne niveles, se usan estos criterios, juntos y con una razón escrita [D][V]:

| Criterio | Qué se mira | Fuente |
|---|---|---|
| **Frecuencia** | Frecuencia en el español de México; primero lo más frecuente dentro de cada campo. La fuente de frecuencia (por ejemplo, un corpus del español mexicano) está por definir con el especialista | Tarjeta 04 §10.1 [V][P] |
| **Complejidad de la forma** | Irregularidad, ortografía, sonidos difíciles para anglohablantes, excepciones de género (*el agua*, *la mano*), plural irregular | Tarjeta 04 §10.1 («Alcance por clase de palabra») |
| **Significado** | Concreto antes que abstracto; transparente antes que falso amigo; cada acepción que no se deduce de la básica es un sentido aparte y puede tener otro nivel (*quedar* «permanecer» frente a *quedar* «acordar») | Tarjeta 04 §10.1 |
| **Necesidad comunicativa** | Lo que piden los objetivos y las situaciones de la unidad («puedo pedir en una fonda»), más lo que los textos necesitan para la cobertura del 95 % | Blueprint §6.1 («Selección»); Tarjeta 04 §10.1; M4 |

Los campos `difficulty`, `frequencyBand` y `priority` ayudan a decidir, pero **no asignan nivel** por sí solos. El nivel de un sentido es el de la **primera unidad que lo introduce como objetivo**; una palabra puede aparecer antes como exposición sin cambiar su nivel.

---

## 8. Estándares de español mexicano

### 8.1 Referencia

- **Variedad de referencia:** el español del centro de México, entendido en todo el país (`mx-centro` en la pronunciación; `mx-general` en el uso) [F] Blueprint §3.4; Tarjeta 04 §10.6.
- ***Ustedes*** es el único plural de «you». *Vosotros* y *vos* no se enseñan para producir; se reconocen desde B2 [F].
- **Nada regional se presenta como universal**, ni lo mexicano como «el español» [F] Tarjeta 00 §6.
- **Una forma válida en otra variedad mayor nunca se marca como error**: se acepta con una nota (Blueprint §3.4). El corrector del ítem 14 debe leer las variantes de la sección 4.11 para eso [D][P].
- Palabras de referencia (Tarjeta 04 §10.6): *carro, celular, computadora, jugo, departamento, platicar, mesero, refri, recámara, ¿mande?, ahorita*, «¿Bueno?» al teléfono, pesos.

### 8.2 Las cinco categorías de la Tarjeta 04 §10.6 en los campos

| Categoría | Cómo se marca en los datos | Se enseña para | Regla |
|---|---|---|---|
| 1. Español mexicano de referencia | `mexicanUse: "general"`, `regions: ["mx-general"]` (o `mx-centro`), registro `neutro`, `formal` o `informal` | Comprensión y producción | Base por defecto |
| 2. Variación dentro de México | `mexicanUse: "regional"`; `regions` con la región (`mx-norte`, `mx-occidente`, `mx-sureste`, `mx-yucatan`); advertencia que nombra la región; variantes con `preferredInMexico: true` para la forma regional | Comprensión desde B1; producción si el estudiante la elige | Nunca como general [V] |
| 3. Otros países | `VocabularyRegionalVariant` con `es-ES`, `rioplatense`, `caribe`, `andino` o `centroamerica` y `preferredInMexico: false`; o un sentido con esa región y `receptiveOnly: true` | Comprensión desde B1 (léxico) y B2 (gramática: *vosotros, vos*) | Nunca es error; se acepta con nota |
| 4. Coloquial o local | `register: "coloquial"` o `"jerga"`; advertencia con el contexto (con quién sí, con quién no) | Comprensión; producción en contextos seguros | [V] |
| 5. Registro | `register` (sección 8.3) | Según nivel | Toda forma no neutra se etiqueta; lo vulgar, solo reconocimiento |

`mexicanUse: "poco-usado-en-mexico"` marca un sentido que existe en el catálogo pero no es natural en México (por ejemplo, una palabra de España que todavía no se ha corregido en el ítem 8).

**Formas de referencia con variante regional** [D]: el centro de México es la referencia (Tarjeta 04 §10.6, categoría 1). Una palabra como *jitomate* se marca `mexicanUse: general` y `regions: [mx-general]`, y su alternativa regional (*tomate* en el norte) se guarda como `VocabularyRegionalVariant` con `preferredInMexico: true` y la marca [V]. `regional` se reserva para formas que **no** son de referencia (categoría 2), que se enseñan para comprender desde B1. Así no se presenta como universal lo regional, ni como regional la forma que se enseña desde Pre-A1.

### 8.3 Registro

| Valor | Significa | Reglas |
|---|---|---|
| `neutro` | Sirve con cualquiera | Por defecto |
| `formal` | Trato de respeto (*usted*, fórmulas de trabajo) | Etiquetado |
| `informal` | Entre amigos y familia (*tú*) | Etiquetado |
| `coloquial` | Habla cotidiana relajada | Etiquetado, con contexto [V] |
| `jerga` | Argot de un grupo (*güey, chela*) | Etiquetado, con contexto; el mazo `mexico` no entra al repaso de A1 salvo lo que el currículo usa (C05-14) |
| `vulgar` | Malsonante | **Solo receptivo** (`receptiveOnly: true`) y **desde C1** (CU5). El validador da error si no se cumple. Nunca en producción |

Las tarjetas «· formal» y «· informal» de los mazos de registro (`frases-*-de-tu`, `frases-*-de-usted`) son pares de registro: pueden enlazarse con la relación `par-registro`.

### 8.4 Variedades

| Valor | Significa |
|---|---|
| `mx-general` | Se entiende y se usa en todo México |
| `mx-centro` | Centro de México (referencia de pronunciación) |
| `mx-norte`, `mx-occidente`, `mx-sureste`, `mx-yucatan` | Regiones de México |
| `pan-hispanico` | Común a todo el mundo hispanohablante |
| `es-ES` | España |
| `rioplatense`, `caribe`, `andino`, `centroamerica` | Otras regiones hispanohablantes |

### 8.5 Advertencias

Una advertencia (`warnings`) avisa de algo que el estudiante debe saber para no equivocarse:

- **Dobles sentidos:** se **nombran** y se da la alternativa segura; **nunca se explica el significado vulgar**. Ejemplo (*tomar*): «En México «tomar» es lo habitual para bebidas y transporte; «coger» no se usa (tiene otro sentido).» Lo mismo con *agarrar/tomar* o *blanquillos* [D].
- **Poco natural en México:** «En México el color se dice «café»; «marrón» se entiende, pero suena a España.»
- **Falsos amigos:** «Falso amigo: …» (mazo `medio-falsos-amigos`).
- **Diferencia de uso entre países:** «En México «camión» es el autobús de la ciudad; en otros países solo significa vehículo de carga.»
- **Errores típicos:** «Se dice «tengo hambre», no «estoy hambre»: en español el hambre se tiene.»

Las afirmaciones sobre región o uso que no están confirmadas llevan [V] dentro de la advertencia hasta que el especialista las valide.

### 8.6 Palabras habituales en España: la lista del validador

La comprobación `variante-de-espana` avisa cuando la palabra de un sentido es una de estas y el sentido no está etiquetado con `es-ES`. Son solo los casos claros; cada aviso lo confirma una persona (el uso de España se acepta, pero nunca es la opción por defecto: Tarjeta 04 §10.6).

| España | México |
|---|---|
| *coche* | *carro* |
| *ordenador* | *computadora* |
| *zumo* | *jugo* |
| *móvil* | *celular* |
| *billete* | *boleto* |
| *ascensor* | *elevador* |
| *gafas* | *lentes* |
| *patata* | *papa* |
| *melocotón* | *durazno* |
| *nevera* | *refrigerador* |
| *aparcar* | *estacionar* |
| *camarero* | *mesero* |
| *vale* | *sale / está bien* |
| *guay* | *padre / chido* |
| *tiza* | *gis* |
| *zapatillas* | *tenis* |
| *aseo* | *baño* |
| *coger* | *tomar / agarrar* |
| *conducir* | *manejar* |

Hoy avisa de 4 sentidos: *billete* (`viaje-billete`), *ascensor* (`ciudad-ascensor`), *conducir* (`basico-verbos-comunes-3-conducir`) y *coche* (`basico-transporte-y-direcciones-coche`). Se resuelven en la **pasada mexicana del ítem 8** (sección 16, paso 10). El Blueprint §6.1 nombra también *almuerzo* («lunch» en España); no está en la lista porque en México *almuerzo* existe con otro sentido, así que necesita revisión manual [P].

La comprobación `vosotros` avisa de ejemplos con *vosotros, vosotras, os* o terminaciones *-áis, -éis* en sentidos no etiquetados como de España (hoy: 0).

### 8.7 Exactitud del texto

- Toda tilde, ¿ y ¡ correctas (comprobación `signos` para los signos en pareja) [F].
- Traducciones idiomáticas; los verbos en inglés con «to» (aviso `traduccion`).
- Sin palabras vulgares en el contenido de Pre-A1 a B2 [F].
- Sin organizaciones reales en los ejemplos de situaciones laborales.

---

## 9. Criterios de pronunciación y audio

### 9.1 Transcripción para lectores de inglés (`pronunciation.guide`)

Es el campo `say` de la tarjeta. Convenciones [F] (`scripts/check-pronunciation.mjs`, PR #5):

| Regla | Ejemplo |
|---|---|
| Sílabas separadas por guiones; la tónica en MAYÚSCULAS | *café* → `kah-FEH`; *jitomate* → `hee-toh-MAH-teh` |
| Vocales siempre como *ah, eh, ee, oh, oo* (o deslizadas: *y, w, ay, oy, ow, eye*); nunca una *a, e, o* sueltas | *mesa* → `MEH-sah` |
| *b* y *v* se escriben *b* | *favor* → `fah-BOHR` |
| Sin *th*: *z, ce, ci* se escriben *s* (seseo) | |
| *j, ge, gi* se escriben *h* | *jefe* → `HEH-feh` |
| Sin *zh* ni *sh*, salvo préstamos y palabras del náhuatl permitidos | |
| Números con letras | `TRAYN-tah`, nunca `30` |
| *-ción* es una sílaba | `SYOHN` |
| La *x* de *México, mexicano, Oaxaca* suena como *j* | `MEH-hee-koh` |

`npm run check:pronunciation` comprueba las 6.697 transcripciones en CI. Después de Pre-A1 la transcripción se muestra **a petición**, para que el estudiante lea la ortografía española (Blueprint §9.3).

### 9.2 AFI

Solo donde ayuda [D]: sonidos que la transcripción no puede mostrar (*b, d, g* suaves entre vocales; vibrante simple frente a múltiple; diptongo frente a hiato; la *x* de los topónimos) y como referencia para especialistas. Transcripción amplia, del centro de México, con seseo [V]. Hoy la tienen 2 sentidos: *café* `kaˈfe` y *mesa* `ˈmesa`.

### 9.3 Variedad de referencia

`pronunciation.variety` es `mx-centro` en todos los sentidos. Otros acentos solo donde una lección los enseña (B2 en adelante), etiquetados (Blueprint §9.2) [F].

### 9.4 Audio

| Regla | Detalle | Fuente |
|---|---|---|
| Fuentes | **Grabaciones de hablantes nativos** para los sonidos de Pre-A1, el alfabeto y los pares mínimos (Unidades 2–4); **voces neuronales mexicanas pregeneradas** para el resto del banco y los ejemplos. **Nunca** síntesis del navegador | [F] D1; Tarjeta 02 §10 |
| Qué tiene audio | Cada concepto de vocabulario, cada ejemplo que usa una lección, cada diálogo y cada audio de comprensión | [F] Blueprint §9.2 |
| Ejemplos en oración | La palabra suena sola **y** dentro de al menos una oración de ejemplo (`target.kind: "example"`), porque así se oyen la entonación y los enlaces | [D] |
| Velocidades | `normal` y `lenta`. La lenta conserva los sonidos naturales (no es habla estirada). Desde las comprobaciones de escucha de B1, solo velocidad natural | [F] Blueprint §9.2 |
| Ayuda | Repetir o usar la velocidad lenta marca la respuesta como «con ayuda» (`help_used`) | [F] Blueprint §5.3 |
| Texto exacto | El audio se graba o genera desde el texto exacto que se muestra; si el texto cambia, el audio se marca para regenerar | [F] Blueprint §9.2 |
| Voces | Varias voces coherentes (hombres, mujeres, edades); el mismo personaje siempre con la misma voz | [F] Blueprint §9.2 |
| Revisión | Una muestra de cada lote se revisa de oído (acento, acentuación, naturalidad) antes de pasar a `revisado` | [F] Blueprint §9.2 |
| Almacenamiento | Archivos estáticos en un CDN, enlazados por id; nunca se genera mientras el estudiante espera | [F] Blueprint §13.2 |
| Pendiente | Servicio de voces y obtención de grabaciones (**R15**); almacenamiento (**R16**) | [P] |

Hoy no hay ningún archivo de audio (cobertura 0 %).

---

## 10. Estados de dominio receptivo y productivo

### 10.1 Por estudiante, concepto y dirección

Cada concepto tiene dos estados independientes, uno receptivo y uno productivo (Tarjeta 00 §8; Blueprint §7.2). Se calculan con `directionState` a partir de **todos** los eventos de esa dirección, del más antiguo al más reciente, y se guardan en `concept_state`. Si la regla cambia, se pueden recalcular desde los eventos.

### 10.2 Los siete estados y su correspondencia

| Estado (Tarjeta 06) | Cuándo, según el código | Etapa del blueprint (§4.2) | Estado PD3 (Tarjeta 02 §13.1) | Estado de la Tarjeta 04.5 §8.1 | El estudiante ve |
|---|---|---|---|---|---|
| `no-introducida` | Sin eventos en esa dirección | 0 | — | — | *Nuevo* |
| `introducida` | Etapa 1–2: solo exposición o comprobación de comprensión | 1 Introducción, 2 Comprensión | Introducido | Exposure | *Nuevo* |
| `en-desarrollo` | Etapa 3–4: reconocimiento, práctica con ayuda, o un error | 3 Reconocimiento, 4 Práctica guiada | En desarrollo | Practice | *Practicando* |
| `comprendida` | Receptiva en etapa 5–6 con menos de 2 éxitos que cuentan | 5–6 (receptiva) | En práctica | Developing | *Practicando* |
| `en-consolidacion` | Etapa 5–6 con 2 éxitos que cuentan o más; o productiva en etapa 5–6; o dominada y fallada después (`needs_reinforcement`, etapa 6) | 5 Recuperación, 6 Aplicación | En práctica; Necesita refuerzo | Developing | *Practicando* |
| `dominio-receptivo` | Regla de dominio cumplida en la dirección receptiva | 7 Dominio demostrado (receptivo) | Demostrado | Demonstrated mastery | *Lo entiendo* |
| `dominio-productivo` | Regla de dominio cumplida en la dirección productiva | 7 Dominio demostrado (productivo) | Demostrado | Demonstrated mastery | *Lo uso* |

La **retención** (Tarjeta 04.5, *Retained mastery*) no es un estado aparte: es la marca `retained` sobre un concepto dominado (sección 11.7).

### 10.3 Cómo se calcula la etapa

| Evento | Etapa que muestra |
|---|---|
| `visto` (exposición) | La etapa de la actividad (EX 1, CC 2…) |
| `correcto`, sin ayuda | La etapa de la actividad |
| `correcto`, con ayuda | Como máximo 4 |
| `incorrecto` | Como máximo 3 |
| Al final | La mayor etapa alcanzada, como máximo 6; **7** si está dominado; **6** si estaba dominado y se falló después |

### 10.4 Estado general y etiqueta visible

- **Estado general del concepto:** el más avanzado de las dos direcciones, en este orden: `no-introducida` < `introducida` < `en-desarrollo` < `comprendida` < `en-consolidacion` < `dominio-receptivo` < `dominio-productivo`.
- **Etiqueta visible** (`visibleLabel`, Blueprint §7.5):
  1. dominio productivo → *Lo uso*;
  2. si no, dominio receptivo → *Lo entiendo*;
  3. si no, alguna dirección en etapa 3 o más, o con refuerzo pendiente → *Practicando*;
  4. si no → *Nuevo*.
- **Sin números a la vista** por defecto. La fuerza de repaso solo se muestra en *Vocabulario* (Blueprint §8.3).
- **Progreso traído de los mazos (R7):** si el concepto no tiene estado pero sí `card_progress`, la dirección receptiva se lee como `en-desarrollo`, etapa 3, con la caja como fuerza y `carriedOver: true`. Se ve como *Practicando*; **nunca** como *Lo entiendo* ni *Lo uso* (Blueprint §7.5) [F].
- **Resumen** (`getVocabularySummary`): cuántos conceptos léxicos tiene el estudiante en cada etiqueta. Solo cuenta conceptos con evidencia; el estudio por mazos solo nunca cuenta.

---

## 11. Sistema de evaluación

### 11.1 Un evento de evidencia

Cada intento en una actividad que tiene como objetivo un concepto escribe **un** evento (Blueprint §7.1). `recordEvidence(learnerId, input)` lo valida y, en una sola transacción: guarda el evento, recalcula el estado de esa dirección desde todos sus eventos y mueve el repaso un paso.

| Campo de entrada | Obligatorio | Regla |
|---|---|---|
| `conceptId` | Sí | Un id de sentido existente; un alias se guarda bajo su sentido principal |
| `direction` | Sí | `receptiva` o `productiva`, y la actividad debe dar evidencia de esa dirección |
| `activityType` | Sí | Un código del catálogo (11.2) |
| `result` | Sí | `correcto`, `incorrecto` o `visto` |
| `helpUsed` | No (por defecto no) | Verdadero si hubo **cualquier** ayuda: pista, traducción, banco de palabras, modelo para copiar, audio lento o repetido |
| `skill` | No | `Au`, `Or`, `Le`, `Es`, `In` |
| `errorTag` | No | Patrón de error |
| `responseMs` | No | Entero ≥ 0 |
| `confidence` | No | 1, 2 o 3 |
| `lessonId`, `activityId`, `contentVersion` | No | |
| `localDay` | Sí | `AAAA-MM-DD`, fecha local del estudiante |

Una entrada imposible (concepto o actividad desconocidos, dirección que la actividad no da, fecha mal escrita, confianza fuera de 1–3) lanza `EvidenceError` **antes** de escribir nada.

### 11.2 Catálogo de actividades

Los códigos son los de la Tarjeta 04 §1.4 y la Tarjeta 05 §1.5 (blueprint §5.3). «Cuenta» significa que un éxito independiente puede contar para el dominio.

| Código | Actividad | Familia | Dirección | Cuenta | Etapa |
|---|---|---|---|---|---|
| EX | Explicación con ejemplos | descubrimiento | receptiva | No | 1 |
| CC | Comprobación de comprensión | descubrimiento | receptiva | No | 2 |
| OM | Elegir, emparejar, elegir imagen (también escuchar y elegir, pares mínimos por elección) | reconocimiento | receptiva | **No** (M9) | 3 |
| CL | Clasificar | clasificación | receptiva | No | 3 |
| GU | Con ayuda (banco de palabras, fichas, repetir) | recuerdo activo | productiva | No | 4 |
| TM | Escribir el significado | recuerdo activo | receptiva | Sí | 5 |
| TS | Escribir en español sin opciones | recuerdo activo | productiva | Sí | 5 |
| DI | Dictado | ortografía | receptiva y productiva | Sí | 5 |
| DV | Decirlo | recuerdo activo | productiva | Solo con voz validada (M6) | 5 |
| LV | Leer en voz alta | comprensión auditiva | productiva | Solo con voz validada (M6) | 5 |
| AU | Escucha con preguntas abiertas | comprensión auditiva | receptiva | Sí | 6 |
| LG | Lectura con preguntas abiertas | uso contextual | receptiva | Sí | 6 |
| OP | Oración propia | uso contextual | productiva | Sí | 6 |
| EC | Turno de escenario | uso contextual | receptiva y productiva (entender al otro y producir el propio turno, Blueprint §7.2) | Sí (escrito; oral, M6) | 6 |
| JO | Entrada de Journal | uso contextual | productiva | Sí | 6 |

No están en el catálogo: la tarjeta autoevaluada («Lo sé / Otra vez»), que nunca es evidencia, y **RB** (rúbrica de habilidad, M3), que se añadirá cuando exista la rúbrica [P].

### 11.3 Las siete familias (Tarjeta 06 §5)

| Familia | Para qué sirve | Códigos |
|---|---|---|
| `descubrimiento` | Conocer la palabra y comprobar que se entendió | EX, CC |
| `reconocimiento` | Identificarla entre opciones | OM |
| `clasificacion` | Ordenarla por categoría o función | CL |
| `recuerdo-activo` | Recordarla sin opciones (o con ayuda, como práctica) | GU, TM, TS, DV |
| `ortografia` | Escribirla bien al oírla | DI |
| `comprension-auditiva` | Oírla y entenderla en un audio | AU, LV |
| `uso-contextual` | Entenderla o usarla en un texto, una oración o una conversación | LG, OP, EC, JO |

### 11.4 Qué cuenta para el dominio

Un evento cuenta (`countsForMastery`) solo si se cumplen **todas** estas condiciones:

1. la actividad existe y puede contar;
2. da evidencia de esa dirección;
3. si es oral (DV, LV), la voz ya está validada (opción `voiceValidated`, ítem 27);
4. es independiente (sin ayuda) y no es una exposición (`visto`);
5. **no es una repetición inmediata:** pasaron al menos **10 minutos** desde el intento anterior en esa dirección [D].

Nunca cuentan: opción múltiple, emparejar, elegir imagen, cualquier respuesta con ayuda, tarjetas autoevaluadas, repeticiones inmediatas (Tarjeta 02 §13.3) [F].

**Evidencia «Pre-A1 gramatical»** (C05-M1, C05-17): escribir *la mesa* desde una imagen en las Unidades 7–9 cuenta para la palabra *mesa*, aunque no cuente para el punto gramatical [F].

### 11.5 La regla de dominio

Valores iniciales aprobados con el blueprint (§7.3), que se ajustarán con datos reales [F]:

| Condición | Valor (`MASTERY_RULE`) |
|---|---|
| Éxitos independientes que cuentan, de esa dirección | **≥ 3** (`minSuccesses`) |
| En días distintos | **≥ 3** (`minDays`) |
| Que abarcan, del primero al último | **≥ 7 días** (`minSpanDays`) |
| De tipos de actividad distintos | **≥ 2** (`minActivityTypes`) |
| En contextos distintos, cuando la actividad registra su id | **≥ 2** (`minContexts`) |
| El último intento que cuenta de esa dirección | **correcto** |

Receptivo y productivo se juzgan por separado. Ejemplo: TS el día 0, OP el día 3, TS el día 8 → dominio productivo. Tres éxitos en una sesión, tres días en menos de una semana o un solo tipo de actividad no bastan (pruebas en `tests/unit/vocabulary-mastery.test.ts`).

**Contextos distintos** [F] Tarjeta 03 §3.17 (citada en la Tarjeta 05 §9.1): para el vocabulario, los éxitos deben darse en contextos distintos, no en la misma oración. Cuando las actividades registran su `activity_id`, hacen falta al menos dos ids distintos entre los éxitos que cuentan; tres aciertos en el mismo ejercicio no dan dominio (prueba en `tests/unit/vocabulary-mastery.test.ts`). Por eso el reproductor de lecciones (ítem 12) debe registrar siempre el id de la actividad.

**No todo concepto necesita dominio productivo** (Blueprint §7.3): un sentido con `receptiveOnly: true` nunca se pide en producción (sección 12.5) y un enlace productivo a él es error del validador.

### 11.6 Olvido y reaprendizaje

| Momento | Qué pasa |
|---|---|
| Un concepto dominado se falla **de forma independiente** en una actividad que cuenta | Pierde el dominio en esa dirección; `needs_reinforcement = true`; vuelve a la **etapa 6**; la etiqueta pasa a *Practicando* (Blueprint §7.4) [F] |
| La evidencia anterior | **Se conserva entera.** El contador de éxitos no baja; nada vuelve a cero [F] |
| Para volver a dominarlo | **≥ 2 éxitos que cuentan en días distintos** desde el fallo, y el último intento que cuenta correcto (`relearnSuccesses: 2`) [D] |
| Un fallo **antes** del primer dominio | No borra los éxitos anteriores; solo exige que el último intento sea un éxito |
| Un fallo **con ayuda** o en una actividad que no cuenta | No quita el dominio |

Al estudiante nunca se le dice que algo se «perdió» o se «olvidó» (Blueprint §8.5): ve *Practicando* y, en el futuro, un «vamos a repasarlo» sin tono de fracaso (Tarjeta 02 §13.1).

### 11.7 Retención

Un éxito que cuenta, **con el concepto dominado**, que llega **≥ 14 días** (`retentionGapDays`) después del éxito anterior que contaba, es evidencia de retención: `retained = true` mientras el concepto siga dominado (Blueprint §8.6; Tarjeta 02 §13.2) [F]. Las comprobaciones de nivel miran la retención, no solo el primer dominio.

### 11.8 Otros datos que se calculan

- **Errores recurrentes:** las etiquetas de error que aparecen 2 veces o más, de más a menos frecuente. Sirven para el repaso dirigido y la ayuda ante dificultades (ítem 17).
- **Tiempo típico de respuesta:** mediana de las respuestas correctas independientes con tiempo medido.
- **Contadores:** exposiciones, intentos, correctas, incorrectas, éxitos que cuentan, días con éxito, primera y última vez.

---

## 12. Sistema de repetición espaciada

### 12.1 Principios

La fuerza de repaso **no es dominio**: solo decide cuándo vuelve un concepto. El dominio sale de la evidencia (sección 11). El repaso programa **conceptos**, con una fuerza receptiva y otra productiva (Blueprint §8.2), y los trae de vuelta con **actividades variadas**, no como tarjetas (Tarjeta 00 §10) [F].

### 12.2 La programación

Valores iniciales, para ajustar con datos reales [D]; los seis intervalos son los aprobados [F] (Blueprint §8.3):

| Fuerza | Descanso receptivo | Descanso productivo (× 0,6, mínimo 10 min) |
|---|---|---|
| 0 | 10 minutos | 10 minutos |
| 1 | 1 día | 14,4 horas |
| 2 | 3 días | 1,8 días |
| 3 | 7 días | 4,2 días |
| 4 | 16 días | 9,6 días |
| 5 | 40 días | 24 días |

Los descansos receptivos son los seis de la caja Leitner actual (`BOX_INTERVAL_MINUTES`), así que el progreso existente conserva su significado (R7). Los productivos son más cortos a la misma fuerza (`PRODUCTIVE_REST_FACTOR = 0.6`): lo receptivo se alarga más rápido (Blueprint §8.3).

| Resultado (`nextSchedule`) | Fuerza | Próxima vuelta |
|---|---|---|
| Primera exposición (`visto`) sin programación | 0 | En 10 minutos |
| Exposición con programación existente | Sin cambio | Sin cambio |
| Éxito independiente en una actividad que puede contar | +1 (máximo 5) | Ahora + descanso de la nueva fuerza |
| Éxito con ayuda, o en una actividad de reconocimiento (OM, CL, EX, CC, GU) | Igual | Ahora + descanso de la fuerza actual |
| Error | **−2** (`MISS_STEPS`), mínimo 0 | Ahora + descanso de la nueva fuerza |

Un error **nunca devuelve a cero** de golpe salvo desde las fuerzas 0–2, y no toca la evidencia. Las actividades orales (DV, LV) mueven la programación como las demás aunque todavía no cuenten para el dominio.

### 12.3 Responder antes de tiempo

Un **éxito** antes de la fecha de vuelta es **práctica**: se registra como evidencia, pero la programación no cambia (no se asciende por repetir). Un **error** antes de tiempo sí acorta el descanso: es información sobre lo que el estudiante no recuerda [D].

### 12.4 La lectura de `card_progress` (R7)

| Situación | Qué se hace |
|---|---|
| El concepto no tiene programación receptiva y el estudiante estudió su tarjeta (o la de un alias) en un mazo | La caja más alta de esas tarjetas, con su fecha, es la **fuerza de repaso receptiva inicial** (`scheduleFromCardProgress`, entre 0 y 5). El primer intento receptivo parte de ahí |
| `card_progress` | **Nunca se escribe ni se copia** desde el sistema de vocabulario; la prueba lo comprueba |
| Dirección productiva | Siempre empieza en 0: el estudio por mazos no es evidencia productiva |
| Dominio | El estudio por mazos **nunca** cuenta como dominio ni se muestra como logro (Blueprint §4.5, §7.5) |

### 12.5 Qué se repasa en una sesión (`selectReview`)

| Paso | Regla |
|---|---|
| 1. Capacidad | Nunca más de `capacity` elementos; la capacidad la fija la duración de sesión del estudiante (corta ≈ 5 min, estándar ≈ 15, larga ≈ 30; Blueprint §4.4, §8.5) |
| 2. Hueco mínimo | Un concepto visto hace menos de **30 minutos** (`minGapMinutes`) no vuelve en la misma sesión [D] |
| 3. Dirección | Solo direcciones vencidas. Si las dos lo están, **primero la más débil** (la productiva si su fuerza es menor o igual). Un concepto `receptiveOnly` nunca se pide en producción |
| 4. Prioridad | Puntuación = importancia × 2 + retraso (cuánto pasó de la fecha, relativo a su descanso, con tope de 3) + debilidad (1 − fuerza / 5). La importancia la da quien llama: núcleo, frecuencia, o necesario para la próxima lección |
| 5. Sin pila de pendientes | Lo vencido se **ordena**, no se acumula: tras una pausa solo entra lo más importante y más en riesgo, hasta la capacidad. El estudiante nunca ve «312 repasos pendientes» (Blueprint §8.5) |
| 6. Actividad variada | Receptivo: LG, AU, TM, DI; productivo: OP, EC, TS, DI. Se elige la primera de la lista que **no** sea la usada la última vez; se prefiere el uso en contexto |
| 7. Pares que se confunden | Si un concepto tiene relaciones `confusion` (*derecha / izquierda*), su pareja entra justo después, aunque no esté vencida, con el motivo `confusion` |

Cada elemento sale con su concepto, su dirección, el código de actividad y el motivo (`vencido`, `confusion` o `refuerzo`, sección 17.9).

### 12.6 Lo que todavía no está conectado

`selectReview` y `nextSchedule` son funciones puras probadas, pero ninguna pantalla las llama: el repaso en el calentamiento de las lecciones llega con los ítems 12 y 16 [P]. Quedan para esos ítems: calcular la importancia desde `priority`, `frequencyBand` y los prerrequisitos de la próxima lección; leer la duración de sesión; y aplicar el **filtro de registro de C05-14** (las tarjetas del mazo `mexico` y de algunos `local-*` no entran al repaso de A1 salvo lo que el currículo usa).

### 12.7 Reinicio y fusión de estudiantes

- **Reiniciar el progreso** (`/progreso`) borra la evidencia y el estado del estudiante, pero conserva el estudiante para que la cuenta siga enlazada. Es una acción explícita del estudiante.
- **Iniciar sesión en otro dispositivo** mueve **todos** los eventos del estudiante sin sesión a la cuenta (no se pierde ninguno). Para cada concepto y dirección, la programación del que practicó más recientemente gana, y el dominio se **recalcula** con los eventos combinados (tres días en dos dispositivos pueden completar la regla).
- **Borrar al estudiante** borra en cascada su evidencia y su estado.

**Conflicto con «la evidencia nunca se reescribe»** [P]: el blueprint (§2.3, §7.1, §13.3) dice que los registros de evidencia son de solo añadir y nunca se reescriben. Al fusionar, cada evento cambia de **dueño** (`learner_id`), pero no de contenido: el intento, el resultado, la ayuda, la fecha y el día quedan igual, y el dominio se puede recalcular exactamente. Es lo mismo que ya hace la fusión con `review_events`. **Recomendación:** aceptar que el cambio de dueño en una fusión no es reescribir la evidencia, y decidirlo junto con R13 (preguntar antes de fusionar el progreso al iniciar sesión), que sigue pendiente. La alternativa (copiar los eventos a la cuenta y borrar los originales al borrar al estudiante sin sesión) tiene el mismo efecto con más filas.

---

## 13. Reglas de integración con cursos

### 13.1 Identificadores

| Elemento | Formato | Permanencia |
|---|---|---|
| Concepto léxico (sentido) | Id de la tarjeta (`comida-cafe`). Un concepto sin tarjeta recibe un id nuevo con la misma convención (Tarjeta 04 §1.3) | **Permanente** (R11). Se guarda en `evidence_events`, `concept_state` y `card_progress` |
| Entrada | `e-` + palabra (sección 4.25) | **Permanente**; congelado en `tests/fixtures/entry-ids.json` |
| Ejemplo | `<id del sentido>#<n>` | Estable |
| Colocación | `col-…` | Estable |
| Categoría | `categoria` o `categoria/subcategoria` | Estable; se puede renombrar en un PR (no está en datos del estudiante) |
| Situación, grupo | `en-la-fonda`, `grupo-en-la-fonda` | Estable |
| Lección, unidad, curso | `U06.L06`, `U06`, `PA.2` (Tarjeta 05 §1.3) | Códigos de documento hasta que el currículo en datos asigne ids permanentes (Tarjeta 02 §7.4) |

### 13.2 Enlaces con las lecciones (Tarjeta 05)

- **Origen:** el campo **Vocabulario** de cada lección de la Tarjeta 05. Las marcas **N** y **R** dan el papel (`introduce`, `recicla`); «productivo», «receptivo» y «exposición» dan la profundidad (la exposición cuenta como receptiva).
- **Hoy:** 1.612 términos de 145 lecciones → **1.527 enlaces** con 741 sentidos (`source: "tarjeta-05"`), **85 usos** de términos que no son vocabulario (gramática, metalenguaje, nombres propios, fragmentos, formas de otra variedad, palabras que solo ilustran un sonido) y **0 huecos**. Hasta el 25/11 había 395 huecos; se resolvieron como se explica en la sección 13.9.

| Papel / profundidad | Enlaces |
|---|---|
| `introduce` / `productivo` | 436 |
| `introduce` / `receptivo` | 421 |
| `recicla` / `receptivo` | 357 |
| `recicla` / `productivo` | 3 |

| Curso | Enlaces |
|---|---|
| PA.1 | 261 |
| PA.2 | 315 |
| A1.1 | 238 |
| A1.2 | 403 |

### 13.2 bis Enlaces desde el código de las lecciones (3/12/2026)

Las unidades posteriores a la Tarjeta 05 (A2, B1 y B2, U16 en adelante) solo existen como lecciones en `src/lib/curriculum/units/`. `src/lib/vocabulary/lesson-links.ts` (`linkLessons`) las lee después de construir el catálogo: cada sentido que una actividad usa (`concept` de una actividad calificada o `concepts` de una explicación; un alias cuenta como su sentido principal) queda enlazado con la lección (`source: "lecciones"`, con curso, unidad, habilidad y la primera actividad). No se duplica un enlace que la Tarjeta 05 ya tenía.

| Papel | Regla |
|---|---|
| `introduce` | La primera lección que usa el sentido, salvo que la Tarjeta 05 ya lo introdujera antes |
| `practica` | Una lección posterior de la misma unidad |
| `recicla` | Una lección de una unidad posterior |
| `evalua` | Una comprobación de unidad (lección con `spacedDays`) |

La profundidad es `productivo` si la lección pide el sentido en producción. **Hoy:** 855 enlaces nuevos (516 `introduce`, 51 `practica`, 200 `recicla`, 88 `evalua`); 1.254 sentidos enlazados en total; 1.192 con nivel (243 Pre-A1, 468 A1, 345 A2, 103 B1, 33 B2). Una prueba (`tests/unit/vocabulary-lesson-links.test.ts`) exige que **todo** sentido usado por una lección esté enlazado con ella.

**Prioridad (decisión VF1, Addie, 3/12/2026).** `priority` sale del currículo: `nucleo` si se pide en producción y su nivel es Pre-A1 o A1; `apoyo` si el currículo lo usa más tarde o solo para reconocerlo. Lo que el currículo no usa queda sin prioridad. **`frequencyBand` queda vacío** hasta elegir una lista de frecuencias con licencia; nunca se rellena a ojo. Hoy: 470 `nucleo`, 722 `apoyo`.

**Prerrequisitos (Tarjeta 06 §4).** Una expresión de varias palabras (*tener sueño*, *¿Dónde está la salida?*) lista las palabras que el catálogo enseña por separado (*tener*; *¿dónde?*, *salida*), solo si la palabra tiene un sentido claro (*banco* queda para una persona), está publicada y no se enseña después de la expresión. Se omiten artículos, preposiciones y pronombres átonos. Orientan; nunca bloquean (M2). Hoy: 268 sentidos con prerrequisitos.

### 13.3 El script de extracción y las elecciones manuales

`scripts/extract-curriculum-vocabulary.mjs` (`npm run extract:curriculum-vocabulary`) lee `docs/SOBREMESA_CURRICULO_MAESTRO_A1.md` y escribe `src/lib/vocabulary/data/curriculum-terms.json`. **Se ejecuta cada vez que cambia el currículo.**

| Regla de lectura | Detalle |
|---|---|
| Lecciones | Cada encabezado `##### Uxx.Lyy` |
| Campo | Desde `- **Vocabulario:**` hasta el siguiente campo de primer nivel |
| Papel | «N» introduce, «R» recicla. Una «R» entre paréntesis («(R, U08.L05)») es una referencia, no una marca |
| Profundidad | La palabra de profundidad más cercana entre la marca y el término; si no hay, receptiva |
| Términos | Las palabras en *cursiva*; las listas con comas dentro de una cursiva y los pares «a / b» se separan; «el/la estudiante» es un solo término |
| Encabezados en negrita | Cuentan como una marca «N» (la Unidad 15 los usa) |
| Se ignoran | Notas de pronunciación, «Nota», «Instrucciones», «Metalenguaje»; términos de más de 40 caracteres |

**Cómo se enlaza un término** (`catalog.ts`):

1. se busca la forma exacta sin artículo, y cada parte de un sentido con barra (*contento / contenta*);
2. si no aparece, sus **formas base** (*doctora → doctor*, *muchas → mucho*, *estos → este*, *flores → flor*, *lápices → lápiz*);
3. un término con artículo (*el café*) solo enlaza sustantivos;
4. se prefieren los mazos normales a las copias del mazo de contraste;
5. entre varios candidatos, primero las palabras antes que las oraciones y luego el mazo de nivel más temprano;
6. si los candidatos tienen **significados distintos**, el enlace se marca `needsReview` y sale como hueco `ambiguo` (hoy: 0);
7. si no hay candidato, hueco `sin-entrada` (hoy: 0).

**Elecciones manuales** (`COURSE_LINK_OVERRIDES` en `enriched.ts`, clave `"lección|término"`): un id de sentido fija el enlace; `null` indica que el término no es un objetivo de vocabulario (por ejemplo, metalenguaje). Hoy hay 11: *café* bebida en U03.L05, U04.L05, U04.L08, U06.L06 y U06.L11, y color en U06.L05 y U09.L03; *bueno* adjetivo (no el «¿Bueno?» del teléfono) en U04.L03, U09.L04 y U09.L05; *¿verdad?* como pregunta de confirmación en U11.L04. El validador da error si una elección cita un término que la lección no tiene o un sentido que no existe.

### 13.4 Alias en lugar de duplicados

Si una lección, un texto o un lote nuevo trae una palabra que ya existe, **no se crea otro sentido**: se enlaza el existente, o se declara un alias si ya hay dos tarjetas (sección 4.26). Así el progreso de un concepto nunca se reparte entre dos ids.

### 13.5 El contrato para los demás sistemas

El reproductor de lecciones (ítem 12), el repaso (16), *Listen* (18), *Read* (19), *Speak* (20, 27), *Journal* (25) y el tutor (26) se integran **solo** por este contrato [D]:

**Escriben evidencia** con `recordEvidence`, un evento por concepto objetivo e intento:

- `conceptId`: el id de sentido (vale un id de alias);
- `direction`, `activityType` (código del catálogo), `result`, `helpUsed`;
- `skill` (`Au`, `Or`, `Le`, `Es`, `In`), y `lessonId`, `activityId`, `contentVersion` cuando existan;
- `errorTag` cuando el corrector identifica el error;
- las exposiciones (un texto leído, un audio escuchado sin pregunta sobre la palabra) se registran como `result: "visto"` con el código de la actividad.

**Leen el estado** con `getConceptProgress` y `getVocabularySummary`. **Nunca** guardan su propio dominio ni lo calculan de otra manera.

| Sistema | Evidencia que escribe | Qué lee |
|---|---|---|
| Lecciones (12, 14, 15) | Todos los códigos, según la actividad | Etapa por concepto para la regla de exigencia: producción solo de conceptos en etapa ≥4 con prerrequisitos en etapa ≥3 (Blueprint §4.3) |
| Repaso (16) | Los mismos códigos, dentro del calentamiento | `concept_state` (vencidos, fuerza, última actividad) |
| *Listen* (18) | AU receptiva (`Au`); DI receptiva y productiva | Qué palabras son conocidas, para la cobertura (13.6) |
| *Read* (19) | LG receptiva (`Le`); el uso de una glosa es `helpUsed` | Lo mismo |
| *Speak* (20, 27) | DV, LV y turnos orales de EC (`Or`): práctica hasta validar la voz (M6) | Palabras productivas de la unidad |
| *Journal* (25) | JO productiva (`Es`) por cada palabra objetivo usada correctamente | Palabras de la unidad para las propuestas de escritura |
| Tutor (26) | EC (`In`, `Es` u `Or`) solo a través de actividades con corrección | Conceptos enseñados y su etapa: usa solo esos, más exposición marcada; nunca marca como error una forma regional válida |

### 13.6 Cobertura del 95 % (M4, C05-7)

Los textos y audios con preguntas de las lecciones (AU, LG) deben tener **≥ 95 % de palabras conocidas** [F] (Tarjeta 03 M4; Tarjeta 05 §9.8, aprobada como C05-7):

| Punto | Regla |
|---|---|
| Qué se cuenta | Cada aparición de cada palabra del texto o audio, sin contar nombres propios de personas y lugares |
| Qué es «conocida» | Toda palabra presentada antes en el curso (receptiva o productiva, según los enlaces de la sección 13.2) más las preenseñadas en la preparación de la misma lección |
| Preenseñanza | Como máximo **6–8 palabras nuevas** por texto, con imagen y audio, repetidas 2–3 veces |
| Glosas | El resto de lo no visto no pasa del **5 %** y lleva glosa al tocar; usar una glosa se registra como ayuda; una palabra glosada nunca es objeto de pregunta |
| Lectura amplia | 98 % sin glosas (biblioteca opcional, no forma parte de las lecciones de A1) |
| No se aplica | A la decodificación de Pre-A1 (U05) |

El cálculo de cobertura todavía no está implementado: llega con los textos de las lecciones (ítems 12, 15, 18, 19) y usará los enlaces de este catálogo [P].

### 13.7 Gramática, sonidos y pragmática

`evidence_events` y `concept_state` sirven también para los conceptos `gramatica`, `sonido` y `pragmatica` (columna `concept_kind`). Hoy `recordEvidence` solo acepta conceptos léxicos (valida contra el catálogo de vocabulario y escribe `lexico`); cada estándar posterior añade su propia validación de ids sin crear tablas nuevas [P].

### 13.8 Reglas para las pantallas futuras (Tarjeta 06 §11)

La interfaz del vocabulario llega con los ítems 12, 13, 14 y 16. Estas reglas la gobiernan, coherentes con FD1 y PD4:

1. **Practicar primero, nunca tarjetas primero** (FD1). Ninguna cuadrícula de mazos como inicio; la tarjeta que se voltea vive solo como estudio opcional dentro de *Vocabulario* [F].
2. ***Vocabulario* vive dentro de *Explore*** (PD4): búsqueda insensible a tildes, mazos por tema, fuerza de repaso por mazo. No es una pestaña propia ni un destino de repaso [F].
3. **Cuatro etiquetas y nada más:** *Nuevo, Practicando, Lo entiendo, Lo uso*. Sin porcentajes ni notas; la fuerza de repaso solo en *Vocabulario* [F].
4. **El progreso traído de los mazos nunca se muestra como logro** (`carriedOver`) [F].
5. **Nunca una pila de pendientes** ni mensajes de «perdiste» u «olvidaste» [F].
6. **La etiqueta va con la palabra:** registro y región se ven en la ficha, la lección y el tutor, con los mismos valores de la sección 8 [F] (Tarjeta 04 §10.6, regla 3).
7. **Ficha de una palabra:** forma con artículo, plural, traducción, ejemplos en contexto, colocaciones, advertencias, audio normal y lento, transcripción a petición después de Pre-A1, imagen solo para palabras que se pueden dibujar [D].
8. **Las palabras se presentan en escenas** (grupos de la sección 6.4), no en listas sueltas [F] (Tarjeta 05 §9.1).
9. **Accesibilidad:** texto en español marcado con `lang="es"`, transcripción visible del audio, objetivos táctiles ≥ 44 px, sin desplazamiento horizontal a 320 px, información nunca solo por color [F] (Blueprint §12.5; Tarjeta 04.5 §10.2).
10. **Palabras guardadas desde una lección o una lectura** van a la lista *Saved* del *Journal*, y el estudiante decide si entran a su repaso [F] (Tarjeta 04.5 §9.3).

---

### 13.9 Cómo se resolvieron los 395 huecos (25/11/2026)

Los 395 usos sin sentido (336 términos distintos) se clasificaron uno por uno en `src/lib/vocabulary/data/curriculum-decisions.ts`:

| Decisión | Términos | Dónde |
|---|---|---|
| **Enlace a un sentido existente** con otra forma: conjugaciones (*duermo* → *dormir*), formas de *usted* cuyo sentido es el mismo (*oiga* → *oye*, *mire* → *mira*), variantes (*gordito* → *gordo*) | 115 | `TERM_LINKS` (el validador comprueba que el sentido exista) |
| **No es vocabulario** (85 usos): gramática, metalenguaje, nombres propios, fragmentos, formas de otra variedad que solo se reconocen, palabras que solo ilustran un sonido | 75 | `TERM_SKIPS`, con la razón (`SKIP_REASONS`) |
| **Entrada nueva**: 119 palabras y bloques mexicanos que los mazos no tenían (*México, el depa, ¿Te late?, ahorita se lo traigo, apellido paterno, se renta, ¡bomba!*…) | 119 | `src/lib/vocabulary/data/new-entries.ts` (ids `v-…`); otras 22 grafías del currículo apuntan a ellas desde `TERM_LINKS` (*materno*, *dé vuelta*…) |

**Revisión.** Un redactor escribió las entradas como «borrador». Un revisor distinto revisó cada una contra este estándar:
- corrigió 17 (región de *¡ira!* y *lonche*, traducción de *moreno*, ejemplos que no mostraban la forma, tónicas, registro formal de *siga derecho*);
- quitó 1 por duplicar una tarjeta (*para comer aquí* → `basico-pedir-y-comprar-para-aqui`);
- cambió 3 decisiones: *cuídese* tiene sentido propio porque U15.L02 practica elegir entre *cuídese* y *cuídate*; *auto*, *teatro* y *alfabeto* son vocabulario, no metalenguaje; *¡bomba!* yucateca no es la bomba de las noticias.

Las 5 entradas que escribió ese revisor las revisó una tercera lectura. Las 119 están **«revisado»**, con `review` firmado y la nota «Pendiente de validación lingüística especializada [V]»; ninguna está «aprobada».

### 13.10 Definiciones y ejemplos de Pre-A1 y A1 (25/11/2026)

Los 668 sentidos de Pre-A1 y A1 que no tenían definición tienen ahora, en `src/lib/vocabulary/data/level-enrichment.ts` (partes en `level-enrichment/`):

- una **definición en español** sencilla (16 palabras como máximo, sin usar la palabra definida);
- **dos ejemplos nuevos** en contextos distintos (casa, calle, mercado, escuela, trabajo, teléfono), con gramática de A1 y en el registro del sentido;
- **colocaciones** frecuentes cuando existen (344 en total).

**Cómo entra al catálogo.** Solo lo que está «revisado» o «aprobado» llega al catálogo (`catalog.ts`); un borrador nunca se muestra. El validador revisa también los borradores: id existente, revisión registrada, longitud de la definición, la palabra definida dentro de la definición, puntuación y ¿? ¡! en pareja, y que el ejemplo muestre la palabra. La prueba `tests/unit/level-enrichment.test.ts` falla si un ejemplo nuevo no muestra su palabra, repite otro ejemplo del catálogo o repite el de la tarjeta.

**Revisión.** Cuatro redactores escribieron las 668 entradas como «borrador». Dos revisores distintos de los redactores las revisaron contra este estándar: 613 sin cambios y 55 con correcciones (ejemplos repetidos, sentidos que no eran el de la tarjeta —*¿quién es?*, *nada*, *nos*, *adelante*—, definiciones imprecisas, ejemplos rígidos hechos naturales, *pelo chino*, *de la colonia*). Una última comprobación cambió 8 ejemplos que repetían el de otra tarjeta. Las 668 están «revisado», con la nota «Pendiente de validación lingüística especializada [V]»; ninguna está «aprobada».

**Comprobación de la palabra en el ejemplo.** Reconoce ahora el género y el número (*roja*, *malos*, *doscientas*, *peces*), los cambios de raíz (*prefiero*, *duermo*, *juego*) y las formas irregulares frecuentes (*soy*, *va*, *tengo*, *lee*). Con eso bajaron de 168 a 76 los avisos `ejemplo-sin-palabra` de las tarjetas, casi todos falsos.

### 13.11 Definiciones y ejemplos de A2 a C1 (4/12/2026)

Con el mismo procedimiento que la sección 13.10, los **663 sentidos de A2 a C1** que no tenían definición (A2 345, B1 103, B2 37, C1 178) tienen ahora una definición en español, dos ejemplos nuevos y colocaciones frecuentes (partes 5–8 de `level-enrichment/`).

- **Límites por nivel:** la definición tiene como máximo 16 palabras hasta A1, 20 en A2 y 25 desde B1 (`definitionLimit` en `validate.ts`). La gramática de los ejemplos no supera la del nivel: A2 con pretérito e imperfecto; B1 añade perfecto, futuro, condicional y subjuntivo frecuente; B2 y C1 sin límite.
- **C1:** muchas palabras sencillas tienen nivel C1 porque una lección de C1 las usa con un sentido o un registro avanzado (*mirar* frente a *ver*, *sentir* con subjuntivo, *madrugar* como excusa cortés). Sus ejemplos muestran ese uso, no solo gramática difícil.
- **Revisión:** cuatro redactores escribieron los borradores; dos revisores distintos los revisaron: 607 sin cambios y 56 con correcciones. Las correcciones incluyen:
  - ejemplos con un sentido que la tarjeta no enseña (*costar trabajo*, *saber nadar*, *pensar ir*, *hace rato que*);
  - *abre hasta las…* (en México significa «abre a las…»);
  - modismos conjugados con naturalidad (*se le fue la lengua*, *se puso las pilas*);
  - una institución real quitada de un ejemplo;
  - ejemplos repetidos.
- **Estado:** las 663 están «revisado», ninguna «aprobado». Cada una tiene su entrada en `data/changelog.ts` (versión 2: `sentido` y `ejemplos`) y sus huellas actualizadas.
- **Comprobación de la palabra en el ejemplo:** reconoce también los verbos conjugados dentro de expresiones (*me puse las pilas*, *échale ganas*, *metí la pata*), los pronombres pegados (*írsele*), las raíces del pasado (*estuve*, *hicimos*, *dijo*, *fue*) y los cambios de ortografía (*toque*, *empecé*, *sigo*, *murió*, *agradezco*). La prueba `tests/unit/vocabulary-shows-word.test.ts` lo fija. Los avisos falsos de `ejemplo-sin-palabra` bajaron de 82 a 31.
- **Recomendación pendiente:** la lección U65.L01 usa *sostener* con el sentido de «afirmar» (*sostener que…*), pero la tarjeta solo enseña «sostener con las manos / apoyar». Conviene añadir ese sentido (nuevo sentido en la misma entrada, sección 16).

## 14. Validaciones y controles de calidad

### 14.1 Dos gravedades

| Gravedad | Qué significa | Qué pasa |
|---|---|---|
| **error** | Datos rotos o una regla que nunca es cuestión de criterio | **Hace fallar la integración continua** (prueba «there are no errors» en `tests/unit/vocabulary.test.ts`, dentro de `npm test`) |
| **aviso** | Algo que una persona debe mirar | Va al informe `docs/SOBREMESA_INFORME_DE_VOCABULARIO.md`, no a la CI |

Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9).

### 14.2 Las 20 comprobaciones (`validate.ts`)

| Código | Gravedad | Área | Qué detecta |
|---|---|---|---|
| `id-duplicado` | error | Duplicados | Dos sentidos o dos entradas con el mismo id |
| `valor-invalido` | error | Estructura | Un valor fuera de su lista: estado de entrada o sentido, categoría gramatical, nivel, registro, uso en México, variedad (del sentido o de una variante), tipo de relación |
| `referencia-rota` | error | Estructura | Un id que no existe: sentido citado por una entrada, categoría, situación (de un sentido, un ejemplo o un grupo), sentido de una forma, ejemplo, relación, colocación o grupo; un alias desde o hacia un sentido inexistente, o en cadena; una ampliación de un sentido inexistente; una lección inexistente en un enlace; una elección manual para un término que la lección no tiene o hacia un sentido inexistente |
| `publicacion` | error | Contenido pedagógico | Un sentido `borrador` o `archivado` usado en una lección o en un grupo; un `aprobado` sin revisor |
| `articulo-genero` | error | Gramática | El artículo contradice el género: *la/las* no femenino; *los* femenino; *el* femenino fuera de la lista de *a* tónica |
| `registro` | error | Español mexicano | Un sentido `vulgar` que no es `receptiveOnly` o no es C1–C2; un sentido `receptiveOnly` que una lección pide en producción |
| `nivel-sin-fuente` | error | Contenido pedagógico | Un nivel asignado con `levelSource: "pendiente"` |
| `signos` | error | Gramática | ¿? o ¡! sin pareja en un ejemplo |
| `duplicado-probable` | aviso | Duplicados | La misma palabra (sin tildes ni artículo), con la misma categoría gramatical y una traducción que comparte una palabra de contenido, en dos sentidos que no son alias (no mira el mazo de contraste) |
| `genero-dudoso` | aviso | Gramática | Masculino terminado en *-a* o femenino en *-o*, salvo las excepciones conocidas (*día, mapa, problema, sistema…*; *mano, foto, moto, radio…*) |
| `plural-dudoso` | aviso | Gramática | Un plural distinto del que dan las reglas de la sección 4.20 |
| `variante-de-espana` | aviso | Español mexicano | Una palabra de la lista de la sección 8.6 sin la región `es-ES` |
| `vosotros` | aviso | Español mexicano | Formas de *vosotros* en un ejemplo no etiquetado como de España |
| `ejemplo-sin-palabra` | aviso | Contenido pedagógico | El ejemplo no muestra la palabra (compara raíces: *pagar → pago* y *mesa → mesas* sí cuentan; un cambio de raíz como *soltar → suelto* o otra palabra como *súper* lo decide una persona). No se aplica a las oraciones |
| `ejemplo-repetido` | aviso | Contenido pedagógico | El mismo ejemplo en varios sentidos que no son alias |
| `traduccion` | aviso | Traducciones | Traducción igual al español (salvo sustantivos y oraciones, donde los préstamos son legítimos); verbo de una palabra sin «to» |
| `sin-categoria` | aviso | Organización | Sentido sin categoría |
| `definicion-compleja` | aviso | Contenido pedagógico | Definición de más de 16 palabras en un sentido de Pre-A1 o A1 |
| `grupo-pobre` | aviso | Organización | Grupo con menos de 6 palabras, o una sección vacía |
| `enlace-ambiguo` | aviso | Integración con cursos | Una palabra de una lección coincide con varios sentidos y una persona debe elegir |

### 14.3 Otras protecciones en la CI

| Protección | Dónde |
|---|---|
| Cada tarjeta de vocabulario es un sentido con el mismo id; los 144 ejercicios de gramática no son vocabulario | `tests/unit/vocabulary.test.ts` |
| Los 6.697 ids de tarjeta están congelados | `tests/unit/catalog.test.ts` con `tests/fixtures/card-ids.json` |
| Los 6.535 ids de entrada están congelados; cada sentido pertenece a una sola entrada | `tests/unit/vocabulary.test.ts` con `tests/fixtures/entry-ids.json` |
| Género, plurales, sílaba tónica, registro, variantes de España, formas base | `tests/unit/vocabulary.test.ts` |
| Los niveles solo vienen del currículo; las Unidades 1–5 receptivas no fijan nivel | `tests/unit/vocabulary.test.ts` |
| Las 20 categorías pedidas existen; todo mazo tiene categoría o `null` explícito; el grupo de la cocina tiene sus cinco secciones | `tests/unit/vocabulary.test.ts` |
| Las comprobaciones detectan datos rotos (borrador en lección, nivel sin fuente, artículo contra género) | `tests/unit/vocabulary.test.ts` |
| Estados, regla de dominio, olvido, retención, programación y selección del repaso | `tests/unit/vocabulary-mastery.test.ts` |
| Registro en Postgres real (PGlite con todas las migraciones), R7, alias, rechazo de evidencia imposible, reinicio, fusión, borrado en cascada | `tests/db/evidence.test.ts` |
| Transcripciones de pronunciación | `npm run check:pronunciation` |
| El catálogo no llega al navegador | `npm run check:bundle` |

### 14.4 Publicación y revisión

- **Lo escrito por una IA nunca se publica automáticamente.** Toda entrada, sentido, ejemplo, audio o imagen nueva entra como `borrador`. El validador impide que un borrador llegue a una lección o a un grupo [F] (Tarjeta 02 §22).
- **Pasar a `revisado`** exige que una persona lo revise y lo firme en `review` (nombre o papel, fecha). Una comprobación automática no es un revisor.
- **Pasar a `aprobado`** exige además la validación especializada de todo lo marcado [V] (fonética, variación mexicana, ELE; Tarjeta 04 §15). El validador da error si un `aprobado` no tiene revisor.
- **Los avisos se revisan**, no se silencian: se corrige el dato, o se deja con una razón (por ejemplo, una excepción real de género).

### 14.5 Comandos

```bash
npm test                                   # todas las pruebas; falla con cualquier error de vocabulario
npm run report:vocabulary                  # regenera docs/SOBREMESA_INFORME_DE_VOCABULARIO.md
npm run extract:curriculum-vocabulary      # vuelve a extraer el vocabulario de la Tarjeta 05
npm run check:pronunciation                # transcripciones
npm run check:bundle                       # el catálogo no llega al navegador
npm run typecheck                          # tipos
```

### 14.6 Resultado actual

0 errores y 265 avisos: 165 `ejemplo-sin-palabra`, 50 `sin-categoria`, 28 `traduccion`, 17 `ejemplo-repetido`, 4 `variante-de-espana` y 1 `genero-dudoso`. El detalle está en el informe.

---

## 15. Ejemplos de entradas completas

Las ocho entradas de `ENRICHED` son los ejemplos completos del estándar. Están `revisado`, nunca `aprobado`, hasta su validación especializada [V]. Todas comparten esta revisión:

```yaml
review:
  by: "estándar de vocabulario (Tarjeta 06)"
  on: "2026-11-25"
  note: "Entrada de ejemplo, ampliada a mano. Pendiente de validación lingüística especializada [V]."
```

Los campos que no se repiten valen, en las ocho: `regions: [mx-general]` y `mexicanUse: general`, `status: revisado`, `createdOn: 2026-11-24`, `updatedOn: 2026-11-25`, `pronunciation.variety: mx-centro`. Los enlaces son los que produce hoy el catálogo.

### 15.1 *café* «coffee» — sustantivo

```yaml
entry:     { id: e-cafe, headword: café, entryType: palabra, meaningIds: [comida-cafe, colores-cafe], status: revisado }
meaning:
  id: comida-cafe
  es: café
  en: coffee
  secondaryEn: ["a (cup of) coffee"]
  definitionEs: "Bebida caliente que se prepara con granos de café tostados y molidos."
  pos: sustantivo
  countable: false
  level: Pre-A1            # levelSource: curriculo (U06.L06, introduce, productivo)
  difficulty: 1
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [comida-y-bebidas/alimentos, comida-y-bebidas]
  situationIds: [en-el-cafe]
  register: neutro
  pronunciation: { guide: kah-FEH, ipa: "kaˈfe", stressedSyllable: 2 }
  source: { deckSlug: comida, kind: noun }
form:      { gender: masculino, articleDef: el, articleIndef: un, singular: café, plural: cafés }
examples:
  - { id: "comida-cafe#1", es: "Un café solo y un cortado.", en: "One espresso and one cortado." }
  - { id: "comida-cafe#2", es: "¿Me da un café con leche, por favor?", en: "Could I have a coffee with milk, please?",
      context: "Pedir en una cafetería o una fonda.", situationId: en-el-cafe }
  - { id: "comida-cafe#3", es: "En la mañana tomo café de olla.", en: "In the morning I drink café de olla.",
      context: "Hablar de la rutina." }
variants:  []
collocations:
  - { id: col-cafe-con-leche, es: "café con leche", en: "coffee with milk", withMeaningIds: [mercado-leche] }
  - { id: col-cafe-de-olla, es: "café de olla", en: "café de olla (spiced pot coffee)" }
  - { id: col-tomar-un-cafe, es: "tomar un café", en: "to have a coffee" }   # enseñada con «tomar»
relations:
  - { to: colores-cafe, type: confusion, note: "Misma palabra: la bebida y el color." }
courseLinks:
  - { lesson: U03.L05, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U04.L05, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U04.L08, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U06.L06, course: PA.2, role: introduce, depth: productivo }
  - { lesson: U06.L11, course: PA.2, role: recicla,   depth: receptivo }
groups:    [grupo-en-el-cafe (alimentos)]
```

*Observación* [V]: el ejemplo de la tarjeta (`#1`, «Un café solo y un cortado») suena más a España que a México; el especialista debe revisarlo en la pasada mexicana.

### 15.2 *café* «brown» — adjetivo

```yaml
entry:     e-cafe   # la misma entrada que 15.1
meaning:
  id: colores-cafe
  es: café
  en: brown
  definitionEs: "Color como el de la tierra o el chocolate."
  pos: adjetivo
  level: Pre-A1            # curriculo (U06.L05, introduce, productivo)
  difficulty: 2
  frequencyBand: alta
  priority: nucleo
  categoryIds: [colores-y-formas]
  situationIds: []
  register: neutro
  note: "In Mexico brown is usually café (ojos cafés). Marrón is more common in Spain."
  warnings:
    - "En México el color se dice «café»; «marrón» se entiende, pero suena a España."
    - "En México se oye «ojos cafés» con plural, aunque «café» como color también se usa invariable [V]."
  pronunciation: { guide: kah-FEH, stressedSyllable: 2 }
  source: { deckSlug: colores, kind: adjective }
form:      ninguna
examples:
  - { id: "colores-cafe#1", es: "Tiene los ojos cafés.", en: "She has brown eyes." }
  - { id: "colores-cafe#2", es: "Tiene los ojos cafés.", en: "She has brown eyes.", context: "Describir a una persona." }
variants:
  - { variety: es-ES, form: marrón, preferredInMexico: false, note: "Se entiende; poco natural en México." }
collocations: []
relations:
  - { to: comida-cafe, type: confusion }
courseLinks:
  - { lesson: U06.L05, course: PA.2, role: introduce, depth: productivo }
  - { lesson: U09.L03, course: PA.2, role: recicla,   depth: receptivo }
groups:    []
```

*Observación*: el ejemplo curado `#2` repite el de la tarjeta `#1`; `ejemplo-repetido` no lo detecta porque solo compara sentidos distintos. Debe sustituirse por otro ejemplo.

### 15.3 *mesa* — sustantivo

```yaml
entry:     { id: e-mesa, headword: mesa, entryType: palabra, meaningIds: [ciudad-mesa], status: revisado }
meaning:
  id: ciudad-mesa
  es: mesa
  en: table
  definitionEs: "Mueble con una superficie plana y patas, para comer, trabajar o poner cosas."
  pos: sustantivo
  countable: true
  level: Pre-A1            # curriculo (U06.L08, introduce, productivo; U02.L02 receptivo no cuenta)
  difficulty: 1
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [lugares-y-ubicaciones/ciudad, lugares-y-ubicaciones]   # por el mazo «ciudad»; ver 6.2
  situationIds: [en-la-cocina, en-casa]
  register: neutro
  note: "Poner la mesa = to set the table."
  pronunciation: { guide: MEH-sah, ipa: "ˈmesa", stressedSyllable: 1 }
  source: { deckSlug: ciudad, kind: noun }
form:      { gender: femenino, articleDef: la, articleIndef: una, singular: mesa, plural: mesas }
examples:
  - { id: "ciudad-mesa#1", es: "Pon la mesa, ya casi está la comida.", en: "Set the table, the food is almost ready." }
  - { id: "ciudad-mesa#2", es: "¿Me ayudas a poner la mesa?", en: "Can you help me set the table?",
      context: "En casa, antes de comer.", situationId: en-la-cocina }
variants:  []
collocations:
  - { id: col-poner-la-mesa, es: "poner la mesa", en: "to set the table" }
  - { id: col-levantar-la-mesa, es: "levantar la mesa", en: "to clear the table" }
relations: []
courseLinks:
  - { lesson: U02.L01, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U02.L02, course: PA.1, role: introduce, depth: receptivo }
  - { lesson: U03.L01, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U03.L02, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U06.L08, course: PA.2, role: introduce, depth: productivo }
  - { lesson: U06.L08, course: PA.2, role: recicla,   depth: receptivo }
  - { lesson: U14.L04, course: A1.2, role: recicla,   depth: receptivo }
groups:    [grupo-la-cocina (objetos), grupo-en-casa (objetos)]
```

### 15.4 *tomar* — verbo

```yaml
entry:     { id: e-tomar, headword: tomar, entryType: palabra, meaningIds: [basico-verbos-comunes-1-tomar], status: revisado }
meaning:
  id: basico-verbos-comunes-1-tomar
  es: tomar
  en: to take / to drink
  secondaryEn: ["to drink", "to catch (a bus, the metro)"]
  definitionEs: "Agarrar algo con la mano. También: beber, y usar un transporte."
  pos: verbo
  subPos: verbo transitivo
  regular: true
  level: Pre-A1            # curriculo (U06.L11, introduce, productivo)
  difficulty: 2
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [acciones-y-actividades/verbos-frecuentes, acciones-y-actividades]
  situationIds: [por-la-ciudad]
  register: neutro
  note: "Also means to drink: tomar agua. In Mexico say tomar, not coger, for 'take'."
  warnings:
    - "En México «tomar» es lo habitual para bebidas y transporte; «coger» no se usa (tiene otro sentido)."
  pronunciation: { guide: toh-MAHR, stressedSyllable: 2 }
  source: { deckSlug: basico-verbos-comunes-1, kind: verb }
form:
  verb:
    infinitive: tomar
    irregular: false
    keyForms: { yo: tomo, tú: tomas, "él/ella/usted": toma, nosotros: tomamos, "ellos/ustedes": toman }
examples:
  - { id: "basico-verbos-comunes-1-tomar#1", es: "¿Quieres tomar un café conmigo después del trabajo?",
      en: "Do you want to grab a coffee with me after work?" }
  - { id: "basico-verbos-comunes-1-tomar#2", es: "Tomo el camión a las siete.", en: "I catch the bus at seven.",
      context: "Contar la rutina.", situationId: por-la-ciudad }
  - { id: "basico-verbos-comunes-1-tomar#3", es: "¿Qué vas a tomar?", en: "What are you going to have (to drink)?",
      context: "En la fonda o con amigos." }
variants:  []
collocations:
  - { id: col-tomar-un-cafe, es: "tomar un café", en: "to have a coffee", withMeaningIds: [comida-cafe] }
  - { id: col-tomar-el-camion, es: "tomar el camión", en: "to catch the bus", withMeaningIds: [viaje-camion] }
  - { id: col-tomar-agua, es: "tomar agua", en: "to drink water", withMeaningIds: [comida-agua] }
relations:
  - { to: local-ojo-espana-y-doble-sentido-agarrar-tomar, type: sinonimo }
courseLinks:
  - { lesson: U06.L11, course: PA.2, role: introduce, depth: productivo }
groups:    [grupo-por-la-ciudad (acciones)]
```

### 15.5 *jitomate* — sustantivo, forma de referencia del centro de México con variante del norte

```yaml
entry:     { id: e-jitomate, headword: jitomate, entryType: palabra, meaningIds: [comida-jitomate], status: revisado }
meaning:
  id: comida-jitomate
  es: jitomate
  en: (red) tomato
  definitionEs: "Fruto rojo y jugoso que se usa en salsas y ensaladas."
  pos: sustantivo
  countable: true
  level: Pre-A1            # curriculo (U06.L07, introduce, productivo)
  difficulty: 2
  frequencyBand: alta
  priority: nucleo
  categoryIds: [comida-y-bebidas/alimentos, comida-y-bebidas]
  situationIds: [en-el-mercado]
  register: neutro
  regions: [mx-general]
  mexicanUse: general      # forma de referencia (categoría 1); la variante del norte va en las variantes
  note: "Central Mexico says jitomate for the red tomato; there tomate often means the green tomatillo. Most other places just say tomate."
  warnings:
    - "Uso del centro y el sur de México; en el norte se dice «tomate» para el rojo [V]."
    - "En el centro, «tomate» (o «tomate verde») suele ser el tomate verde de la salsa verde [V]."
  pronunciation: { guide: hee-toh-MAH-teh, stressedSyllable: 3 }
  source: { deckSlug: comida, kind: noun }
form:      { gender: masculino, articleDef: el, articleIndef: un, singular: jitomate, plural: jitomates }
examples:
  - { id: "comida-jitomate#1", es: "Necesito medio kilo de jitomate para la salsa.", en: "I need half a kilo of tomatoes for the salsa." }
  - { id: "comida-jitomate#2", es: "Deme un kilo de jitomate, por favor.", en: "A kilo of tomatoes, please.",
      context: "Comprar en el mercado.", situationId: en-el-mercado }
variants:
  - { variety: mx-norte, form: tomate, preferredInMexico: true, note: "Norte de México [V]." }
  - { variety: es-ES, form: tomate, preferredInMexico: false }
collocations:
  - { id: col-salsa-de-jitomate, es: "salsa de jitomate", en: "tomato sauce" }
relations: []
courseLinks:
  - { lesson: U06.L07, course: PA.2, role: introduce, depth: productivo }
  - { lesson: U13.L09, course: A1.2, role: recicla,   depth: receptivo }
  - { lesson: U14.L08, course: A1.2, role: recicla,   depth: receptivo }
groups:    [grupo-en-el-mercado (alimentos)]
```

### 15.6 *¿mande?* — expresión de cortesía

```yaml
entry:     { id: e-mande, headword: mande, entryType: expresion, meaningIds: [saludos-mande], status: revisado }
meaning:
  id: saludos-mande
  es: ¿mande?
  en: pardon? / sorry, what?
  secondaryEn: ["yes? (when called)"]
  definitionEs: "Respuesta cortés cuando alguien te llama o cuando no oíste bien."
  pos: expresion
  subPos: fórmula de cortesía
  level: Pre-A1            # curriculo (U03.L06, introduce, productivo: una introducción productiva en U01–U05 sí cuenta)
  difficulty: 1
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [interaccion-social/saludos-y-cortesia, interaccion-social]
  situationIds: [saludos-y-cortesia]
  register: neutro
  note: "Very Mexican and very polite: what you say when you didn't catch something or someone calls your name."
  warnings:
    - "Muy mexicano y cortés. Fuera de México puede sonar extraño; allí se dice «¿Perdón?» o «¿Cómo?»."
  pronunciation: { guide: MAHN-deh, stressedSyllable: 1 }
  source: { deckSlug: saludos, kind: phrase }
form:      ninguna
examples:
  - { id: "saludos-mande#1", es: "—¡Rosa! —¿Mande?", en: "\"Rosa!\" \"Yes?\"" }
  - { id: "saludos-mande#2", es: "—¡Ana! —¿Mande? —Ven, por favor.", en: "“Ana!” “Yes?” “Come here, please.”",
      context: "Responder cuando te llaman.", situationId: saludos-y-cortesia }
variants:
  - { variety: pan-hispanico, form: "¿Perdón?", preferredInMexico: false, note: "También se usa en México." }
collocations: []
relations: []
courseLinks:
  - { lesson: U03.L06, course: PA.1, role: introduce, depth: productivo }
  - { lesson: U05.L05, course: PA.1, role: recicla,   depth: receptivo }
  - { lesson: U15.L02, course: A1.2, role: recicla,   depth: receptivo }
groups:    [grupo-saludos-y-cortesia (expresiones)]
```

### 15.7 *tener hambre* — expresión con *tener*

```yaml
entry:     { id: e-tener-hambre, headword: tener hambre, entryType: palabra, meaningIds: [basico-sentimientos-tener-hambre], status: revisado }
meaning:
  id: basico-sentimientos-tener-hambre
  es: tener hambre
  en: to be hungry
  definitionEs: "Sentir ganas de comer."
  pos: verbo
  subPos: expresión con tener
  level: A1                # curriculo (U14.L11, introduce, productivo)
  difficulty: 2
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [emociones-y-sentimientos]
  situationIds: [en-la-cocina, en-la-fonda]
  register: neutro
  note: "Literally 'to have hunger'. Use mucha, not muy: tengo mucha hambre."
  warnings:
    - "Se dice «tengo hambre», no «estoy hambre»: en español el hambre se tiene."
  pronunciation: { guide: teh-NEHR AHM-breh }   # dos palabras: sin sílaba tónica única
  source: { deckSlug: basico-sentimientos, kind: verb }
form:      ninguna
examples:
  - { id: "basico-sentimientos-tener-hambre#1", es: "Ya tengo hambre, ¿comemos algo en el mercado?",
      en: "I'm hungry now, shall we eat something at the market?" }
  - { id: "basico-sentimientos-tener-hambre#2", es: "Tengo mucha hambre. ¿Vamos a la fonda?",
      en: "I'm really hungry. Shall we go to the fonda?", context: "Proponer ir a comer.", situationId: en-la-fonda }
variants:  []
collocations:
  - { id: col-tener-mucha-hambre, es: "tener mucha hambre", en: "to be very hungry" }
relations: []
courseLinks:
  - { lesson: U14.L11, course: A1.2, role: introduce, depth: productivo }
groups:    [grupo-la-cocina (expresiones), grupo-en-la-fonda (expresiones)]
```

*Observación*: el tipo de entrada derivado es `palabra` porque la tarjeta es de tipo `verb`; por su forma es una colocación con *tener* (`colocacion`). Se corrige con una ampliación curada, sin cambiar ids.

### 15.8 *camión* — sustantivo con sentido mexicano

```yaml
entry:     { id: e-camion, headword: camión, entryType: palabra, meaningIds: [viaje-camion], status: revisado }
meaning:
  id: viaje-camion
  es: camión
  en: bus (in Mexico); truck
  secondaryEn: ["truck"]
  definitionEs: "Vehículo grande de transporte público; también, vehículo para llevar carga."
  pos: sustantivo
  countable: true
  level: Pre-A1            # curriculo (U06.L09, introduce, receptivo: en U06 ya cuenta)
  difficulty: 2
  frequencyBand: muy-alta
  priority: nucleo
  categoryIds: [transporte-y-desplazamientos/viajes, transporte-y-desplazamientos]
  situationIds: [por-la-ciudad]
  register: neutro
  note: "In Mexico a city bus is un camión. Autobús is understood everywhere."
  warnings:
    - "En México «camión» es el autobús de la ciudad; en otros países solo significa vehículo de carga."
  pronunciation: { guide: kah-MYOHN, stressedSyllable: 2 }
  source: { deckSlug: viaje, kind: noun }
form:      { gender: masculino, articleDef: el, articleIndef: un, singular: camión, plural: camiones }
examples:
  - { id: "viaje-camion#1", es: "Tomo el camión en la esquina.", en: "I catch the bus on the corner." }
  - { id: "viaje-camion#2", es: "¿Este camión pasa por el centro?", en: "Does this bus go through the town centre?",
      context: "Preguntar en la parada.", situationId: por-la-ciudad }
variants:
  - { variety: es-ES, form: autobús, preferredInMexico: false, note: "También se entiende y se usa en México." }
  - { variety: rioplatense, form: colectivo, preferredInMexico: false }
  - { variety: caribe, form: guagua, preferredInMexico: false, note: "Cuba, Puerto Rico, República Dominicana [V]." }
collocations:
  - { id: col-parada-del-camion, es: "la parada del camión", en: "the bus stop", withMeaningIds: [ciudad-parada] }
  - { id: col-tomar-el-camion, es: "tomar el camión", en: "to catch the bus" }   # enseñada con «tomar»
relations: []
courseLinks:
  - { lesson: U04.L07, course: PA.1, role: introduce, depth: receptivo }
  - { lesson: U05.L03, course: PA.1, role: introduce, depth: receptivo }
  - { lesson: U06.L09, course: PA.2, role: introduce, depth: receptivo }
  - { lesson: U06.L09, course: PA.2, role: recicla,   depth: receptivo }
  - { lesson: U11.L02, course: A1.1, role: introduce, depth: receptivo }
  - { lesson: U15.L05, course: A1.2, role: introduce, depth: productivo }
  - { lesson: U15.L08, course: A1.2, role: recicla,   depth: receptivo }
groups:    [grupo-por-la-ciudad (objetos)]
```

---

## 16. Reglas para incorporar nuevo vocabulario en el futuro

Sirve para una palabra suelta o un lote nuevo (así se resolvieron los 395 términos que pedía el currículo, sección 13.9). Addie dio permiso permanente para agregar palabras mexicanas **sin duplicar las existentes** (Tarjeta 02 §8); este procedimiento es la forma de hacerlo.

| Paso | Qué hacer | Cómo se comprueba |
|---|---|---|
| **1. Buscar antes de crear** | Buscar la palabra en el catálogo **sin tildes y sin artículo** (`fold(withoutArticle(…))`), en todas sus formas (singular, plural, masculino, femenino, infinitivo) y en las partes de los sentidos con barra. Mirar también el mazo de contraste | El informe y la comprobación `duplicado-probable` |
| **2. Decidir: sentido nuevo, alias o enlace** | Si el **mismo sentido** ya existe, no se crea nada: se enlaza. Si dos tarjetas existentes son el mismo sentido, se declara un **alias** en `ALIASES`. Si es **otro sentido** de una palabra existente (una acepción que no se deduce de la básica), se crea un sentido nuevo en la misma entrada | `conceptIdFor`; prueba de alias |
| **3. Ids** | Sentido: el id de su tarjeta, o uno nuevo con la convención `mazo-palabra` (Tarjeta 04 §1.3). Entrada: la calcula el catálogo (`e-…`). **Añadir el id de entrada nuevo a `tests/fixtures/entry-ids.json`** en el mismo PR. Si la prueba de ids de entrada falla por un sufijo que se movió (`-2`, `-3`), fijar el id antiguo en `ENTRY_ID_OVERRIDES` | Pruebas de ids |
| **4. Escribir los campos obligatorios** | Español mexicano de referencia, traducción idiomática (verbos con «to»), categoría gramatical, registro, regiones, uso en México, transcripción con las reglas de la sección 9.1, al menos un ejemplo en contexto con ¿? y ¡! en pareja, categoría | Validador; `check:pronunciation` |
| **5. Escribir lo que ayuda** | Género y artículo (y la lista de *a* tónica si aplica), plural si no sale de las reglas, verbo con formas clave, definición sencilla, colocaciones, relaciones (sobre todo `confusion` y `falso-amigo`), advertencias, situación y grupo | Validador |
| **6. Nivel** | Dejar `level: null` y `levelSource: "pendiente"`, salvo que el currículo lo introduzca (se calcula solo) o una persona lo decida con `levelSource: "revision"` y su razón (sección 7.2) | `nivel-sin-fuente` |
| **7. Estado** | Todo entra como **`borrador`**, también lo que escribe una IA. Nunca se usa en una lección ni en un grupo hasta pasar a `revisado` | `publicacion` |
| **8. Revisión** | Una persona revisa y firma `review` (`by`, `on`, `note`) y pasa el estado a `revisado`. Lo marcado [V] espera al especialista para `aprobado` | `publicacion` (aprobado sin revisor) |
| **9. Enlazar con el currículo** | Si el término viene de una lección: volver a ejecutar `npm run extract:curriculum-vocabulary`. Si la lección cita una palabra ambigua, fijar el sentido en `COURSE_LINK_OVERRIDES` (`"Uxx.Lyy|término"`); si el término no es vocabulario (metalenguaje, fórmula de instrucción), fijarlo a `null` | `referencia-rota`, `enlace-ambiguo`; sección 4 del informe |
| **10. Pasada mexicana (ítem 8)** | Para cada aviso `variante-de-espana` o palabra de España: si el sentido es mexicano, corregir el texto de la tarjeta al uso de México **sin cambiar el id** y pasar la forma de España a una variante `es-ES`; si el sentido es de España a propósito (mazo de contraste, U15.L09), etiquetarlo con `es-ES` y `receptiveOnly: true`. Revisar también los ejemplos con sabor a España | `variante-de-espana`, `vosotros` |
| **10 bis. Versión** | Si cambias el significado, la pronunciación o los ejemplos de un sentido que ya existía, añade una entrada en `data/changelog.ts` y ejecuta `npm run vocab:fingerprints`. Para un sentido nuevo, solo el comando (sección 17.7) | `vocabulary-versions.test.ts` |
| **11. Validar e informar** | `npm test` (sin errores), `npm run report:vocabulary` (revisar los avisos nuevos), `npm run check:pronunciation`, `npm run typecheck`. Subir el informe regenerado en el PR | CI |
| **12. Nunca** | Renombrar ni borrar un id de sentido, de tarjeta o de entrada; reutilizar un id retirado (se archiva con `archivado`); publicar un `borrador`; asignar un nivel sin fuente; explicar un significado vulgar | Pruebas de ids; validador |

## 17. Ampliaciones del 3 de diciembre de 2026 (Tarjeta 06 §6 y §16)

Respuesta al informe de compatibilidad ([`SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md`](SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md)). Ningún id, tarjeta ni dato del estudiante cambia.

### 17.1 Tipos de contenido (§16 C)

`ENTRY_TYPES` suma dos tipos: **`pregunta`** (una frase u oración que empieza con «¿»: *¿Cómo te llamas?*) y **`patron`** (un marco con hueco «…»: *un cuarto para…*, *¿Me da…?*). Hoy: palabra 4.304, frase 1.036, expresión 753, pregunta 384, colocación 121, patrón 61. Las construcciones gramaticales siguen siendo conceptos G (los 144 ejercicios), no vocabulario.

### 17.2 Especialización profesional (§16 E)

Cada sentido tiene **`track`**: `general` o `profesional`. Los 1.359 sentidos de los mazos *Profesional* son `profesional`. Es una especialización **paralela** al MCER, no un nivel: un término de trabajo recibe nivel solo si una lección lo usa o una persona lo decide, y se ofrece solo con un objetivo de trabajo (CU4).

### 17.3 Funciones comunicativas (§16 C8)

`src/lib/vocabulary/functions.ts` define una **lista fija de 26 funciones** (saludar, pedir y comprar, opinar, atender una llamada de trabajo…). Las frases y oraciones reciben `functionId` del mazo que las contiene, **solo** si el mazo está organizado por función (`DECK_FUNCTIONS`); los mazos organizados por gramática o por registro no dan función, para no adivinar. Hoy: 1.021 sentidos. El validador rechaza una función fuera de la lista (`funcion`).

### 17.4 Diálogos (§16 C7)

`VocabularyDialogue` indexa los **944 diálogos** de las lecciones (2.492 líneas); no son entradas. Id: `${idDeActividad}#d${n}`. Cada línea tiene:

- `meaningIds`: sentidos que **su propia lección** enseña o practica y aparecen en la línea. Fiable.
- `knownIds`: otras palabras conocidas (un solo sentido, enseñadas a ese nivel o antes) encontradas por su forma. Automático: sirve para traer palabras al repaso en contexto, pero una persona confirma antes de mostrarlas como definición (*cuarto* «room» en *un cuarto de cebolla*).

### 17.5 Mazos como vistas (§16 D)

`VocabularyDeckLink` describe cada mazo de vocabulario (285) como una **vista** sobre sentidos (un alias cuenta como su sentido principal) con las unidades que enseñan al menos 3 de sus sentidos (`DECK_UNIT_MIN`). 81 mazos tienen unidades sugeridas. El texto sigue en los archivos de mazos; la identidad de la palabra es el id del sentido.

### 17.6 Errores frecuentes del inglés (§6)

`src/lib/vocabulary/data/common-errors.ts` guarda `VocabularyCommonError`: tipo (falso amigo, traducción literal, género, artículo, estructura, ser/estar, pronunciación, sin equivalente), el error, por qué ocurre, la forma correcta, un ejemplo incorrecto y uno corregido, la actividad recomendada (código del catálogo), los sentidos implicados y las **etiquetas de error que las lecciones ya usan** (`wrong[].tag`: *falso-amigo*, *ser-estar*, *edad-tener*, *el-agua*…).

**Revisión humana obligatoria (decisión de Addie, 3/12/2026).** Las 21 entradas iniciales están en **`borrador`**: no se muestran, no se usan en el repaso ni se envían al tutor. Se publican cuando una persona cambia el estado a `revisado` y firma `review`. Un error publicado sin revisor es un error del validador (`publicacion`). La comprobación `error-frecuente` exige que el tipo, la actividad, los sentidos y las etiquetas existan.

### 17.7 Versiones y registro de cambios (§13)

- Cada sentido tiene **`version`** = 1 + sus entradas en `src/lib/vocabulary/data/changelog.ts` (`VocabularyChange`: sentido, fecha, campos `sentido` / `pronunciacion` / `ejemplos`, resumen, `significant` y el texto anterior en `before`).
- `tests/fixtures/meaning-fingerprints.json` guarda la versión y una huella corta del significado (español, inglés, categoría gramatical, definición), la pronunciación y los ejemplos de cada sentido.
- `tests/unit/vocabulary-versions.test.ts` **falla** si uno de esos campos cambia sin una entrada nueva que nombre el campo. Después, `npm run vocab:fingerprints` registra el estado nuevo (se niega mientras falte una entrada). Un sentido nuevo se registra igual.
- Un sentido nunca desaparece de las huellas: se retira con `archivado`. La evidencia sigue con el mismo id de concepto (R11), así que ningún cambio borra progreso. Un cambio `significant` obliga a revisar las actividades que usan el sentido.

### 17.8 Una situación y un grupo por unidad (§3, paso B)

Además de los 10 grupos curados a mano (sección 6.4), `addUnitGroups` (`lesson-links.ts`) crea **una situación y un grupo por unidad del currículo**: el tema es el de la unidad (su título, del currículo, no inventado) y las palabras son las que la unidad **introduce o practica** (no las que recicla ni las de la comprobación). Se reparten por lo que hacen en la escena: personas, lugares, objetos, alimentos, cuerpo, salud, acciones (verbos), descripciones (adjetivos) y expresiones (todo lo que no es una palabra suelta). Cada palabra va a una sección **solo cuando la respuesta es clara**, porque la actividad de clasificar (17.10) necesita una sola respuesta correcta: las habitaciones son lugares, los vehículos son cosas, un doctor es una persona (listas cortas en `lesson-links.ts`). Quedan fuera de la escena los adverbios (*hoy, muy, aquí*), los posesivos y demostrativos (*mi, ese*), las palabras de tiempo (*lunes, semana*), los animales y los sustantivos abstractos (*beso, amor, tráfico*); las lecciones y el repaso las siguen enseñando. Las unidades 1–5 (letras, sonidos, sílabas y lectura) **no tienen tema**: sus palabras son ejemplos de un sonido, no palabras enseñadas por su significado (tampoco fijan nivel). Una unidad con menos de 6 palabras (`UNIT_GROUP_MIN`) no tiene grupo. Hoy: 31 grupos de unidad (41 en total) y 1.129 sentidos con situación (eran 96).

### 17.9 Refuerzo, palabras que se confunden y palabras nuevas por día (§5D, §8, §11; paso C)

**Errores repetidos.** `practice.server.ts` cuenta las respuestas incorrectas de cada concepto en los últimos 30 días (`RECENT_ERROR_DAYS`) y las pasa a `selectReview` como `recentErrors`. Desde 2 (`REPEATED_ERRORS`):

- si el concepto está vencido, sube en la lista y sale con el motivo `refuerzo` («Needs a little more practice»);
- si todavía no está vencido, puede volver antes, en **lugares reservados**: como mucho una cuarta parte de la sesión (1 de 5, 2 de 8, 3 de 12), y solo si pasaron 12 horas desde la última vez (`REINFORCE_GAP_MINUTES`). Así un error trae la palabra de vuelta pronto sin convertir el repaso en un ejercicio repetitivo.

Un solo error es información, no motivo para volver antes. Responder un refuerzo antes de su fecha es práctica (sección 12.3): no cambia la programación ni quita progreso.

**Palabras que se confunden.** `confusionPartners()` reúne las relaciones `confusion` y `falso-amigo` y los sentidos de cada error frecuente **publicado** (los borradores no cuentan, sección 17.6). Cuando una de esas palabras vuelve al repaso, su pareja vuelve justo después (sección 12.5, paso 7).

**Palabras nuevas por día (Addie, 3/12/2026).** Cada duración de sesión tiene un número orientativo de palabras nuevas al día: corta **6**, estándar **10**, larga **15** (`SessionLengthInfo.newWords`). La lección recibe del servidor cuántas palabras conoció el estudiante por primera vez en los últimos días (`newWords.firstMetByDay`), cuántas de ellas son de esta misma lección y cuántas palabras nuevas trae cada paso. Con eso:

- **una lección nunca se corta**: el aviso solo aparece si las palabras de **otras** lecciones de hoy ya llegan a la cifra y el paso siguiente trae palabras nuevas;
- el aviso es el mismo «Un buen lugar para parar» de la duración de sesión, con el motivo *Palabras nuevas*, una sola vez por sesión, y seguir es igual de fácil;
- al terminar una lección que deja el día en la cifra o por encima, la pantalla final sugiere parar y deja la lección siguiente como segunda opción.

Nunca es un bloqueo (M2) ni una obligación diaria.

La actividad de clasificar (CL) llegó con la página *Vocabulario* (17.10).

### 17.10 Vocabulario por temas (§15, paso D)

*Explore → Vocabulario* abre ahora con **temas**, no con mazos (`themes.server.ts`, `components/vocabulary/Themes.tsx`, ruta `/tema/$groupId`):

- **Tus temas**: los temas de las unidades que el estudiante ya empezó (una lección de la unidad empezada o terminada), la más reciente primero. Sin ninguna, un texto lleva a *Tu camino*.
- **Coming up on your path**: los 3 temas siguientes del camino (`UPCOMING_THEMES`). Nada está bloqueado (M2): se pueden abrir.
- **Everyday scenes**: los 10 grupos hechos a mano (la cocina, el café, el mercado…).
- Cada tarjeta de tema muestra unas palabras de muestra y, si ya conoció alguna, una barra tranquila con cuántas entiende o usa. Sin listas de traducciones ni contadores de tarjetas.

**La página de un tema** muestra cada palabra en su sección con su traducción, su primera frase de ejemplo y la etiqueta visible (*Nuevo · Practicando · Lo entiendo · Lo uso*, sección 10). El estudio de mazos solo (R7) se muestra como *Nuevo*, igual que en el resto de la app.

**Clasificar (CL).** Al final de la página: hasta 8 palabras (`SORT_WORDS`) de 2 o 3 secciones, en un orden que cambia cada día. El servidor revisa la sección, nunca la manda a la página antes de la respuesta, y guarda un evento `CL` receptivo por palabra (`activityId` = `<grupo>#clasificar`) en la misma transacción que marca el día de estudio. CL **nunca cuenta para el dominio** (sección 7.2): una palabra bien clasificada pasa a *Practicando*, no a *Lo entiendo*. Palabras que no son del tema, repetidas o temas desconocidos se rechazan.

**Los mazos siguen** en la misma página, debajo, con su buscador y filtros, y cada mazo se abre directamente (decisión del 24/11); el botón principal de la página es el tema, y el de los mazos queda como segunda opción.

Probado: `tests/db/themes.test.ts` (7 pruebas), `tests/unit/vocabulary-unit-groups.test.ts`, y `tests/e2e/themes.spec.ts` en teléfono y escritorio (temas, clasificar y guardar, tema desconocido, sin desplazamiento lateral).

### 17.11 Palabras guardadas, sin mazo (extra aprobado por Addie, 3/12/2026)

El estudiante puede **guardar una palabra** desde un tema (botón *Save* junto a cada palabra) o desde una entrada de su Journal (*Words to keep*: las palabras del catálogo que escribió y que todavía no entiende ni usa, hasta 12, con la frase en que las escribió). El tutor usará la misma llamada cuando funcione. Tabla nueva `saved_words` (migración `20261203120000_saved_words`, solo añade; deshacer: `netlify/database/rollback/20261203120000_saved_words.down.sql`).

- **Solo sentidos del catálogo**, nunca texto libre: así el repaso sabe qué significa, tiene ejemplos y puede corregir la respuesta en el servidor. Los patrones con «…» no se pueden guardar (no se escriben tal cual).
- **Vuelven en Repaso sin mazo** (`word-practice.ts`): un recuerdo escrito en español (TS, productivo, cuenta como evidencia). Si la palabra aparece tal cual en una de sus frases de ejemplo, se completa la frase (*Pon la ___, ya casi está la comida*), con solo la forma que la frase necesita; si no, se pide a partir del significado y se aceptan otras palabras del catálogo con el mismo significado, con una nota. 6.558 sentidos se pueden practicar así, 4.315 en una frase.
- Una palabra guardada que todavía no se ha practicado entra **enseguida**, con el motivo «A word you saved»; después sigue la programación normal (sección 12). Si además tiene actividades de lecciones ya vistas, el repaso las alterna.
- **Guardar no es evidencia** y no cuenta para el dominio; solo las respuestas cuentan. Quitar una palabra la saca del repaso; sus respuestas se quedan.
- Solo quien guardó la palabra puede responder su actividad. Al iniciar sesión se juntan las palabras de los dos dispositivos; reiniciar el progreso las conserva (son elección del estudiante, como el Journal); *Download my data* las incluye; borrar al estudiante las borra.
- En *Vocabulario*, la sección **Tus palabras** las lista (12 y *Show all*), con su etiqueta y de dónde vienen, y deja quitarlas.

Probado: `tests/db/saved-words.test.ts` (10), `tests/unit/vocabulary-word-practice.test.ts` (5) y `tests/e2e/saved-words.spec.ts` en teléfono y escritorio.

**Pendiente:** guardar desde lecturas y desde el tutor cuando existan.

### 17.12 «Mi mundo» (extra aprobado por Addie, 3/12/2026)

En *Me → Ajustes → Mi mundo* el estudiante elige las partes de su vida de las que quiere hablar, de una **lista fija** (`LIFE_AREAS` en `my-world.ts`): el trabajo, los estudios, la familia y los amigos, la casa, la comida, la salud, viajar y moverse, las compras, el tiempo libre, la tecnología, la naturaleza. Se guarda en `learner_preferences.life_areas` (migración `20261203130000_life_areas`, una columna nueva con valor por defecto; deshacer con su `.down.sql` en `netlify/database/rollback/`). Elegir nada está bien: el tema no aparece.

*Vocabulario* muestra entonces un tema propio, **Mi mundo** (`/tema/mi-mundo`), con una sección por área y hasta 12 palabras en cada una:

1. primero las que el currículo enseña hasta **un nivel por encima** del alcanzado (el de la unidad más avanzada que empezó; Pre-A1 si ninguna), en orden de nivel y con las de núcleo primero;
2. después palabras cotidianas del área que el currículo aún no enseña, palabras sueltas antes que frases, en el orden del catálogo (los mazos de principiante van primero; el nivel de un mazo solo ordena, nunca es nivel MCER);
3. se dejan fuera las que ya entiende o usa, las de solo reconocimiento y las que no se pueden practicar por escrito.

Elegir **el trabajo** es la meta de trabajo de CU4: desde B1 suma palabras del itinerario profesional; antes, nunca. Mi mundo no cambia las lecciones ni el camino; es un lugar para mirar y **guardar** palabras (17.11), que entonces vuelven en el repaso. No tiene actividad de clasificar (las áreas no son partes de una escena).

Probado: `tests/db/my-world.test.ts` (5), `tests/unit/vocabulary-my-world.test.ts` (4) y `tests/e2e/my-world.spec.ts` en teléfono y escritorio.

---

## Estado actual y trabajo pendiente

### Informe final de la Tarjeta 06 (3 de diciembre de 2026)

**Qué ya existía** (PR #19, 25/11): el modelo de datos (entradas, sentidos, formas, ejemplos, variantes, relaciones, colocaciones), el catálogo construido desde los mazos sin tocar sus ids, el validador, el informe, la evidencia por concepto y dirección con las reglas de dominio, y el repaso espaciado de las lecciones. La auditoría y el informe de compatibilidad (`SOBREMESA_COMPATIBILIDAD_DE_VOCABULARIO.md`) lo documentan.

**Qué se añadió, por pasos** (cada uno probado y con su propio PR):

| Paso | Qué | Sección |
|---|---|---|
| Auditoría | Informe de compatibilidad (§16); enlaces, niveles, prioridad (VF1) y prerrequisitos desde el código de las lecciones | 13.2 bis, `COMPATIBILIDAD` |
| A | Tipos de contenido (pregunta, patrón), itinerario profesional paralelo, funciones comunicativas, diálogos indexados, mazos como vistas, errores frecuentes del inglés (borradores con revisión humana), versiones con huellas | 17.1–17.7 |
| B | Una situación y un grupo por unidad | 17.8 |
| C | Refuerzo tras errores repetidos, palabras que se confunden juntas, tope de palabras nuevas por día | 17.9 |
| D | *Vocabulario* por temas, con palabras en frases y la actividad de clasificar | 17.10 |
| E | Palabras guardadas sin mazo; «Mi mundo» | 17.11, 17.12 |
| F | Prueba de que las migraciones conservan los datos y de que deshacerlas devuelve la base tal como estaba (`tests/db/vocabulary-migrations.test.ts`) | 16 |

**Datos de los estudiantes:** ninguna fila existente se cambia ni se borra. Las dos migraciones nuevas solo añaden (`saved_words`; la columna `learner_preferences.life_areas`) y tienen su script para deshacerlas en `netlify/database/rollback/`.

### Cifras actuales (informe del 4 de diciembre de 2026)

| Dato | Valor |
|---|---|
| Entradas / sentidos | 6.740 / 6.760 |
| Ejemplos | 8.105 |
| Grupos pedagógicos | 49 (10 hechos a mano y 39 de unidades) |
| Enlaces con lecciones | 2.672 |
| Niveles asignados (desde el currículo) | 1.374 sentidos (Pre-A1 243, A1 468, A2 345, B1 103, B2 37, C1 178) |
| Con prioridad del currículo (VF1) | 1.374 |
| Con situación | 1.296 |
| Itinerario profesional | 1.359 sentidos |
| Errores frecuentes (publicados / borradores) | 0 / 21 |
| Errores del validador / avisos | 0 / 192 |

Las cifras exactas y al día están siempre en `SOBREMESA_INFORME_DE_VOCABULARIO.md` (`npm run report:vocabulary`).

### Lo que falta

1. **Revisión humana de los 21 errores frecuentes** (falsos amigos y errores del inglés). Siguen en borrador y no se usan en el repaso hasta que una persona los revise (decisión del 3/12).
2. **Frecuencia** (VF1): queda vacía hasta elegir una lista con licencia. La prioridad viene del currículo.
3. **Cobertura de campos:** AFI, imágenes y audio (el audio espera Azure); definiciones y ejemplos de C2 cuando tenga lecciones (A2–C1 hechos el 4/12, sección 13.11); niveles de C2 cuando su currículo tenga lecciones (C1 ya los tiene desde el 4/12: 178 sentidos).
4. **Guardar palabras desde lecturas y desde el tutor**, cuando existan (la llamada ya está lista).
5. **Validación especializada** de todo lo marcado [V] (regiones, registro, variantes). Hasta entonces nada está `aprobado`.
6. **Recepción por escrito para palabras guardadas:** hoy vuelven como recuerdo productivo; un ejercicio receptivo fiable (escribir el significado) necesita aceptar sinónimos en inglés, y se deja para el tutor.

### Problemas conocidos

Encontrados al escribir este estándar. Los marcados «Corregido» se arreglaron en el mismo pull request.

| Problema | Estado |
|---|---|
| Algunas variantes de España salían mal recortadas de las notas («which is also understood») | **Corregido**: `spainVariants` recorta las explicaciones y respeta los refranes entre comillas; hay pruebas |
| *el alta* salía como masculino dudoso | **Corregido**: *alta* está en `FEMININE_WITH_EL` |
| `colores-cafe` tenía el mismo ejemplo dos veces | **Corregido** |
| La categoría por mazo era gruesa (*mesa* en «La ciudad») | **Corregido** para el mazo «Home & town»: sus palabras de la casa van a «La casa» (`CARD_CATEGORY_OVERRIDES`). Otros mazos mezclados se revisan con el informe |
| *tener hambre* tenía tipo de entrada `palabra` | **Corregido**: los verbos de varias palabras son `colocacion` |
| El comentario de `types.ts` citaba un archivo que no existe | **Corregido** |
| *jitomate* marcado `regional` y productivo en Pre-A1 | **Corregido**: forma de referencia con variante del norte (sección 8.2) |
| La regla de «contextos distintos» no se comprobaba | **Corregido**: `minContexts` (sección 11.5) |
| El turno de escenario solo daba evidencia productiva | **Corregido**: da receptiva y productiva (Blueprint §7.2) |
| La fusión de estudiantes cambia el dueño de los eventos de evidencia | **Pendiente de decisión** junto con R13 (sección 12.7) |
