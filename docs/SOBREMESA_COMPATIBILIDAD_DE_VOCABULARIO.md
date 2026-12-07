# Sobremesa — Informe de compatibilidad del vocabulario

**Tarjeta 06 §16 (H) · Documento de Nivel 4 (auditoría antes de migrar)**
**Fecha:** 3 de diciembre de 2026
**Estado:** entregado para revisión de Addie. Ninguna migración de datos se ejecuta antes de este informe.
**Documentos superiores:** Tarjeta 00, Master Product Blueprint, Tarjeta 02 (R1, R7, R11), Tarjeta 06 (`docs/SOBREMESA_ESTANDAR_DE_VOCABULARIO.md`).
**Cómo se obtuvieron las cifras:** se leyeron los 294 mazos (`src/lib/decks*.ts`), el catálogo (`vocabularyCatalogue()`), las lecciones (`src/lib/curriculum/units/`, unidades 1–59) y las migraciones de `netlify/database/migrations/`, en la rama `claude/project-thread-sldwqd` (main del 3/12/2026 + el enlace con las lecciones de este mismo PR). Las comprobaciones son las de `src/lib/vocabulary/validate.ts`, que corren en la CI.

---

## 1. Resumen

| Pregunta de §16 H | Respuesta corta |
|---|---|
| ¿Qué se puede conservar? | Todo el contenido (6.703 tarjetas en 294 mazos), todos los ids, las tablas de progreso, la repetición espaciada, el catálogo y los validadores. Nada se reemplaza |
| ¿Qué necesita cambios? | El modelo de datos (tipos de contenido, diálogos, especialización profesional, errores frecuentes, versiones), el enlace de mazos con cursos, la página *Vocabulario* |
| ¿Qué contenido necesita revisión? | 82 ejemplos que no muestran la palabra, 50 sentidos sin categoría, 28 traducciones dudosas, 17 ejemplos repetidos, 2 palabras de España, 2 géneros dudosos (avisos, 0 errores) |
| ¿Qué información está incompleta? | Nivel MCER en 5.486 de 6.678 sentidos; sílaba tónica en unos 3.000; frecuencia en todos (VF1: se deja vacía); audio e imágenes en todos |
| ¿Qué datos necesitan migración? | **Ninguno de progreso.** El progreso antiguo se lee donde está (R7). Lo nuevo de este trabajo son datos derivados en el repositorio y, más adelante, tablas **nuevas** que solo se añaden |
| ¿Qué funcionalidades se mantienen? | Estudio por mazos (abierto desde *Vocabulario*), repaso tipado (*Repaso* y calentamiento), racha que se pausa, reinicio de progreso, fusión al iniciar sesión, exportar mis datos |
| ¿Qué podría afectar al progreso? | Renombrar un id, borrar una tarjeta, reescribir `card_progress` o `review_events`, o una migración que no ordene después de las aplicadas. Todas están bloqueadas por pruebas o reglas (sección 7) |

---

## 2. Auditoría del contenido existente (§16 A)

### 2.1 Los 294 mazos

| Nivel antiguo | Mazos | Tarjetas | Mazos de gramática |
|---|---|---|---|
| Primer paso | 51 | 761 | 9 (144 ejercicios) |
| Segundo paso | 38 | 989 | 0 |
| Tercer paso | 81 | 2.282 | 0 |
| Cuarto paso | 60 | 1.312 | 0 |
| Profesional | 64 | 1.359 | 0 |
| **Total** | **294** | **6.703** | **9** |

(La cifra de 6.697 de los informes anteriores subió a 6.703 con las palabras mexicanas añadidas después; ningún id se perdió.)

Cada tarjeta está en **un solo mazo** (0 tarjetas repetidas entre mazos). Las palabras que se repetían se resolvieron como **19 alias** (6 declarados y 13 del mazo de contraste España–México): el progreso de un alias se guarda bajo su sentido principal.

### 2.2 Qué tipo de material contiene cada tarjeta (§16 A3, C)

| Tipo de tarjeta (`kind`) | Tarjetas | Qué es en realidad |
|---|---|---|
| noun, verb, adjective, adverb, pronoun, preposition, conjunction, number, question word, interjection | 4.417 | Palabras individuales |
| phrase | 721 | Expresiones y frases frecuentes; 113 son preguntas y 54 son patrones con hueco («un cuarto para…») |
| sentence | 1.253 | Oraciones completas: 216 preguntas habituales, el resto funciones comunicativas y ejemplos de situación (1 patrón) |
| expression, idiom, saying, slang | 208 | Locuciones, modismos, refranes y jerga |
| grammar | 144 | Ejercicios de gramática (no son vocabulario: son conceptos G) |

**Diálogos:** ninguna tarjeta es un diálogo (solo 1 tiene forma de diálogo). Los diálogos viven en las **lecciones**: 944 bloques de diálogo con 2.492 líneas en las unidades 1–59. Hoy no están enlazados con las entradas de las palabras que usan.

**Vocabulario profesional:** los 64 mazos *Profesional* tienen 611 sustantivos, 67 verbos, 43 adjetivos, 355 oraciones y 272 frases (llamadas, correos, pedidos, juntas, recursos humanos…). Es vocabulario **especializado**, no una competencia general más alta (sección 4).

### 2.3 Información lingüística ya guardada (§16 A4, A7)

| Dato | Cobertura | Comentario |
|---|---|---|
| Español, inglés, transcripción, ejemplo con traducción | 100 % | Toda tarjeta los tiene |
| Artículo y género de los sustantivos | 2.636 de 2.646 | Los 10 sin artículo son gentilicios en pareja (*chilango / chilanga*) y un nombre propio (*México*): correcto |
| Plural | Calculado por reglas; 2 dudosos | |
| Sílaba tónica | 3.627 de 6.659 sentidos principales | Sale de la transcripción; falta en unos 3.000 (sobre todo frases y oraciones, donde no aplica una sola sílaba) |
| Categoría temática | 6.628 de 6.678 | 50 sin categoría (sobre todo el mazo de falsos amigos) |
| Nivel MCER | 1.192 de 6.678 | Viene del currículo (sección 4); nunca se adivina |
| Definición en español | 676 (todo Pre-A1 y A1) | |
| Frecuencia | 8 | VF1: vacía hasta elegir una lista con licencia |
| Prioridad | 1.192 | VF1: sale del currículo (470 núcleo, 722 apoyo) |
| Prerrequisitos | 268 | Expresiones que usan palabras enseñadas antes (*tener sueño* → *tener*) |
| Audio, imágenes | 0 | Esperan Azure (en pausa) y la herramienta de ilustración |

### 2.4 Duplicados, traducciones, español mexicano y niveles (§16 A5, A6, A8, A9)

Resultado de las comprobaciones de la CI sobre el catálogo completo: **0 errores** y estos avisos para revisar:

| Comprobación | Avisos | Ejemplo |
|---|---|---|
| El ejemplo no muestra la palabra | 82 | «supermercado» en «Paso al súper por leche.» |
| Sentido sin categoría | 50 | *librería* (mazo de falsos amigos) |
| Traducción igual al español o verbo sin «to» | 28 | «me» → «me» |
| El mismo ejemplo en varios sentidos | 17 | «Un café con leche, por favor» en dos tarjetas |
| Palabra de España sin etiqueta | 2 | *conducir* (México: *manejar*), *coche* (*carro*) |
| Género dudoso | 2 | *el IVA*, *el depa* (correctos: excepciones reales) |
| Duplicado probable | 0 | Los 19 casos ya son alias |

**Español mexicano:** la pasada mexicana (PR #21) dejó solo 2 palabras de España sin etiqueta. Las variedades regionales salen de una **lista fija** de 12 (`VARIETIES`: *mx-general, mx-centro, mx-norte, mx-occidente, mx-sureste, mx-yucatan, pan-hispanico, es-ES, rioplatense, caribe, andino, centroamerica*) y el validador rechaza cualquier otra (`valor-invalido`). Esto ya cumple el punto 4 aprobado por Addie el 3/12.

**Niveles mal asignados:** ninguna tarjeta tenía nivel MCER antes del estándar; los niveles antiguos (*Primer paso*…) **no se usan** como MCER (sección 4). Lo que sí hay que revisar es lo que el validador marca como ambiguo (`enlace-ambiguo`).

### 2.5 Qué se puede reutilizar directamente (§16 A10)

Todo el texto de las tarjetas (español, inglés, transcripción, nota, ejemplo) se reutiliza sin copiarlo: el catálogo lo lee de los mazos y deriva los campos estructurados. **No se asume que todo es correcto**: el estado editorial de lo heredado es «revisado» por la revisión editorial del 23–24/11, nunca «aprobado» hasta que lo valide un especialista [V].

---

## 3. Conservación y migración (§16 B)

### 3.1 Dónde vive hoy el progreso

| Tabla | Qué guarda | Quién la escribe | Qué hace el nuevo sistema |
|---|---|---|---|
| `card_progress` | Caja Leitner (0–5), fecha de vuelta, vistas y aciertos por tarjeta | Estudio por mazos | **La lee** como fuerza de repaso receptiva inicial (R7). Nunca la copia ni la modifica |
| `review_events` | Cada respuesta en un mazo, con día | Estudio por mazos | La lee para la racha y *Mis datos*. No se toca |
| `evidence_events` | Cada intento en lecciones, *Repaso* y comprobaciones: concepto, dirección, habilidad, actividad, resultado, ayuda, error, tiempo, confianza, versión del contenido | Lecciones y repaso | Fuente única del dominio. Solo se añade |
| `concept_state` | Estado, etapa, fuerza de repaso, fecha de vuelta, dominio y contadores por concepto y dirección | Calculado desde la evidencia | Se puede **recalcular entero** desde `evidence_events` |
| `lesson_progress`, `learner_preferences`, `journal_*`, `consents`, `tutor_*` | Lecciones, preferencias, diario, permisos, tutor | Sus pantallas | No cambian |

Todas cuelgan de `learners` con `ON DELETE CASCADE`, y `learners` se enlaza con la cuenta (Firebase) desde la migración `20261124120000_create_accounts`. **Las relaciones con las cuentas no cambian.**

### 3.2 Qué se migra

**Ningún dato del estudiante.** Las palabras conservan su id (= id de tarjeta, R11), así que el progreso de los mazos y la evidencia de las lecciones ya apuntan al mismo concepto. Lo que este trabajo añade es:

1. **Datos derivados en el repositorio** (enlaces con lecciones, niveles, prioridad, prerrequisitos, tipos de contenido): código revisado en PR, sin base de datos. Volver atrás es revertir el PR.
2. **Tablas nuevas, solo cuando hagan falta** (palabras guardadas por el estudiante, «mi mundo»): cada una en una migración **aditiva** nueva, con nombre que ordena después de `20261201210000_tutor`, sin `DROP`, `RENAME` ni `UPDATE` de filas existentes.

### 3.3 Reversibilidad y verificación

| Requisito de §16 B | Cómo se cumple |
|---|---|
| Conservar ids | `tests/fixtures/card-ids.json` y `entry-ids.json` congelan cada id publicado; la CI falla si uno desaparece |
| Mantener tarjeta ↔ mazo | `source.deckSlug` de cada sentido; el mazo sigue en `decks*.ts` |
| No duplicar | Validador `duplicado-probable` y `entrada-nueva`; alias en lugar de copias |
| Preservar progreso, historial y calendarios | Ninguna escritura en `card_progress` ni `review_events` desde el vocabulario (lo comprueba `tests/db/evidence.test.ts`); el calendario antiguo se respeta al leerlo |
| Migraciones reversibles | Cada migración nueva trae un archivo `.down.sql` documentado en `netlify/database/rollback/` (fuera de la carpeta de migraciones, para que Netlify no lo ejecute) que la deshace sin tocar tablas anteriores; como solo crean tablas, deshacer = borrar lo nuevo |
| Verificar después de migrar | Prueba de base de datos que aplica todas las migraciones sobre datos de muestra (tarjetas en cajas, eventos, evidencia) y comprueba que filas, cajas, fechas y dominio recalculado son idénticos antes y después. **Sobre la base real** (añadido el 4/12/2026): `npm run check:integrity` comprueba en solo lectura que todo el progreso (mazos, evidencia, estados, lecciones, palabras guardadas) apunta a contenido que existe, sin mostrar datos de estudiantes (`scripts/integrity.md`) |
| No borrar lo anterior antes de comprobar | No se borra nada: los mazos y sus tablas siguen funcionando junto al sistema nuevo |

---

## 4. Niveles: los cinco antiguos frente al MCER (§16 E)

Los niveles antiguos se pusieron por mazo, no por palabra. Comparados con el nivel que el currículo da a las palabras que de verdad enseña (1.374 sentidos; cifras actualizadas el 4/12/2026, cuando ya existían las lecciones de C1, unidades 65–73):

| Nivel antiguo | Pre-A1 | A1 | A2 | B1 | B2 | C1 | Sin nivel todavía |
|---|---|---|---|---|---|---|---|
| Primer paso | 80 | 77 | 39 | 7 | 0 | 2 | 412 |
| Segundo paso | 135 | 197 | 121 | 13 | 0 | 9 | 511 |
| Tercer paso | 19 | 78 | 173 | 60 | 1 | 41 | 1.896 |
| Cuarto paso | 0 | 9 | 11 | 23 | 36 | 41 | 1.190 |
| Profesional | 0 | 4 | 1 | 0 | 0 | 3 | 1.351 |
| Entradas nuevas (sin mazo) | 9 | 103 | 0 | 0 | 0 | 82 | 7 |

Las lecciones de C1 confirman la conclusión: sus 178 sentidos vienen de **todos** los niveles antiguos, incluso de Primer y Segundo paso (palabras sencillas usadas en un registro o sentido avanzado), y casi nada de Profesional.

**Conclusión:** los niveles antiguos se parecen al MCER solo a grandes rasgos (Tercer paso ≈ A2–B1, Cuarto paso ≈ B1–B2), pero cada uno mezcla varios niveles. Por eso:

1. El nivel antiguo **nunca** fija un nivel MCER (regla ya vigente, estándar §7).
2. El nivel MCER sale del currículo (Tarjeta 05 y las lecciones de A2, B1 y B2) o de una revisión firmada.
3. Lo que el currículo todavía no usa queda «pendiente» y se asigna cuando lleguen C1–C2 y la revisión por especialista. El nivel antiguo solo sirve como **pista** para ordenar esa revisión.
4. **Profesional no es C1 ni C2.** Pasa a ser una **especialización paralela** (`track: "profesional"`), que convive con cualquier nivel MCER y solo se ofrece a quien tenga un objetivo de trabajo (CU4). Un término profesional sencillo (*el pedido*) puede ser A2 dentro de su especialización.

---

## 5. Tipos de contenido (§16 C)

Hoy el modelo tiene cinco tipos de entrada (`palabra`, `expresion`, `frase`, `colocacion`, `construccion`). Lo que se añade en el paso A:

| Tipo de §16 C | Dónde vive | Cambio |
|---|---|---|
| 1. Palabras individuales | `VocabularyEntry` tipo `palabra` | Ninguno |
| 2. Expresiones y frases frecuentes | `expresion`, `frase` | Ninguno |
| 3. Colocaciones | `colocacion` y `VocabularyCollocation` | Ninguno |
| 4. Construcciones gramaticales | Conceptos G del currículo (los 144 ejercicios) | Ninguno: no son vocabulario |
| 5. Patrones de oración | Nuevo tipo `patron` | Se detectan por el hueco («…») |
| 6. Preguntas y respuestas habituales | Nuevo tipo `pregunta` | Se detectan por «¿» inicial |
| 7. Diálogos | Nueva entidad `VocabularyDialogue` (no es una entrada) | Índice de los diálogos de las lecciones con las palabras de cada línea enlazadas |
| 8. Funciones comunicativas | Nuevo campo `functionId` (lista fija de 26) en las frases | Se asignan desde los mazos organizados por función; nunca se adivinan |
| 9. Vocabulario profesional | Campo `track: "profesional"` | Especialización paralela (sección 4) |
| 10. Ejemplos y situaciones | `VocabularyExample` y `VocabularySituation` | Ninguno |

---

## 6. Mazos como forma de presentación (§16 D) y repetición espaciada (§16 F)

### 6.1 Mazos

Un mazo pasa a ser **una vista** sobre sentidos, no la identidad de una palabra: el id del sentido no depende del mazo, y una vista puede citar sentidos de cualquier mazo (como ya hacen los grupos pedagógicos). Se añade un enlace mazo → curso y unidad, calculado desde los enlaces de lecciones (las unidades que usan sus palabras), para que *Vocabulario* pueda sugerir el mazo de lo que se está aprendiendo. El estudio por mazos sigue abierto (decisión de Addie del 24/11) pero ya no es la forma principal de aprender.

### 6.2 Repetición espaciada: qué funciona y qué se distingue

| Concepto de §16 F | Dónde se guarda hoy | Estado |
|---|---|---|
| Fuerza de recuerdo | `concept_state.review_strength` (0–5) y `card_progress.box` para los mazos | Funciona; separada del dominio |
| Dominio receptivo | `concept_state` con `direction = 'receptiva'` | Funciona |
| Dominio productivo | `concept_state` con `direction = 'productiva'` | Funciona |
| Exposición | Eventos `visto` (EX) y `concept_state.exposures` | Funciona; no cuenta como dominio |
| Evidencia de uso en contexto | Eventos con actividad de uso (EC, TS, CC…) | Funciona; pesa más en lo productivo |

Una tarjeta repasada bien **no** equivale a dominada: el estudio por mazos nunca cuenta como dominio y la opción múltiple tampoco (decisiones del 24/11). **Limitaciones a mejorar** (pasos C y E): los errores repetidos aún no adelantan el repaso; las palabras que se confunden solo tienen 8 relaciones; no hay tope de palabras nuevas por sesión; el estudiante no puede guardar palabras propias.

---

### 6.3 Infraestructura e interfaz (§16 G)

El vocabulario (datos, lógica, evidencia, temas, palabras guardadas y práctica) **no depende de ninguna pantalla**: ningún módulo de `src/lib/vocabulary/` ni el código de servidor que guarda el aprendizaje importa páginas, componentes o React, ni directa ni indirectamente. Por eso las mismas palabras ya aparecen en lecciones, *Vocabulario* por temas, *Repaso*, el diario y «Mi mundo», y el estudio por mazos es solo una de esas presentaciones: su aspecto puede cambiar o desaparecer sin tocar el contenido ni el progreso. La prueba `tests/unit/vocabulary-independence.test.ts` sigue las importaciones y falla si alguna llega a la interfaz (se añadió el 4/12/2026).

## 7. Riesgos para el progreso existente

| Riesgo | Protección |
|---|---|
| Renombrar o borrar un id de tarjeta o entrada | Pruebas de ids congelados; retirar = `archivado`, nunca borrar |
| Escribir en `card_progress` o `review_events` desde el vocabulario | Prueba de base de datos que lo impide |
| Una migración que ordena antes de una ya aplicada (pasó el 30/11) | Regla: toda migración nueva ordena después de la última aplicada; la prueba de migraciones las aplica en orden |
| Cambiar el sentido de una palabra con progreso | Versionado de entradas (paso A): un cambio importante sube la versión y deja constancia; la evidencia guarda la versión |
| Fusionar estudiantes al iniciar sesión | Ya probado: mueve eventos, recalcula el dominio; la decisión R13 sigue pendiente |
| El bundle del navegador crece con el contenido | `check:bundle` en la CI |

---

## 8. Qué sigue

| Paso | Contenido |
|---|---|
| **A** | Tipos de contenido nuevos, diálogos, especialización profesional, mazo → curso, errores frecuentes con revisión humana, versionado (este informe ya incluye el enlace con las lecciones, los niveles, la prioridad y los prerrequisitos) |
| **B** | Grupos temáticos y situaciones para cada unidad |
| **C** | Errores repetidos y pares que se confunden en el repaso; actividad de clasificar; tope de palabras nuevas por sesión |
| **D** | *Vocabulario* por temas y en contexto |
| **E** | Palabras guardadas desde el diario, la lectura y el tutor; conjunto «mi mundo» |
| **F** | Validación completa, verificación del progreso y informe final |
