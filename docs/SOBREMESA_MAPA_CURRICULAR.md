# Sobremesa — Mapa curricular Pre-A1 → C2

**Tarjeta 04 · Documento de Nivel 3 (currículo)**
**Fecha:** 25 de noviembre de 2026
**Estado:** aprobado por Addie el 25 de noviembre de 2026, con las decisiones CU1–CU5 (sección 17.1). Solo documentación: no cambia código, base de datos, arquitectura, autenticación, infraestructura, pantallas ni identidad visual.
**Documento complementario:** [`SOBREMESA_DEPENDENCIAS_CURRICULARES.md`](SOBREMESA_DEPENDENCIAS_CURRICULARES.md) (grafo de dependencias, prerrequisitos, secuencia recomendada, contenidos paralelos y puntos de validación). Este documento dice **qué se enseña y en qué orden general**; el complementario dice **qué depende de qué**. No se repiten.

## Cómo leer este documento

Este es el mapa de **todo lo que Sobremesa enseña**, desde un estudiante que nunca ha oído español hasta el dominio C2, con el español mexicano como base. No contiene lecciones escritas, juegos, conversaciones de IA ni diseño de pantallas. Contiene la estructura, los objetivos, la secuencia y la información que esos sistemas necesitarán.

**Marcas que se usan en todo el documento** (las mismas de la Tarjeta 03):

| Marca | Significado |
|---|---|
| **[D]** | Decisión de diseño de Sobremesa propuesta aquí |
| **[F]** | Fundamentado en una fuente (MCER, PCIC, blueprint, Tarjeta 03); se cita |
| **[V]** | Requiere validación por especialista antes de publicar (sección 13) |
| **[P]** | Pendiente: decisión de Addie o de un documento posterior (sección 15) |

**Profundidad desigual, a propósito.** Pre-A1, A1 y A2 tienen cada lección descrita con sus siete campos, porque son lo que se construye primero (blueprint §14, ítems 10–12: currículo, evidencia, reproductor de lecciones y Pre-A1). B1–C2 tienen cursos, unidades, objetivos y la secuencia de lecciones con su objetivo y sus conceptos; el detalle completo de cada lección de esos niveles se redacta en el blueprint curricular especializado cuando su fase empiece. La sección 14 lo declara como límite, no como algo terminado.

## Contenido

- [0. Fuentes, contradicciones y decisiones que toma este documento](#0-fuentes-contradicciones-y-decisiones-que-toma-este-documento)
- [1. Estructura general](#1-estructura-general)
- [2. Pre-A1 — Fundamentos](#2-pre-a1--fundamentos)
- [3. A1 — Supervivencia](#3-a1--supervivencia)
- [4. A2 — Vida cotidiana](#4-a2--vida-cotidiana)
- [5. B1 — Independencia](#5-b1--independencia)
- [6. B2 — Confianza](#6-b2--confianza)
- [7. C1 — Fluidez](#7-c1--fluidez)
- [8. C2 — Maestría](#8-c2--maestría)
- [9. Recorrido profesional (desde B1)](#9-recorrido-profesional-desde-b1)
- [10. Mapas transversales](#10-mapas-transversales): vocabulario, gramática, pronunciación y alfabetización, cuatro habilidades, conversación y pragmática, español mexicano y variación
- [11. Dependencias (resumen)](#11-dependencias-resumen)
- [12. Secuencia de introducción y revisión](#12-secuencia-de-introducción-y-revisión)
- [13. Evaluación por nivel](#13-evaluación-por-nivel)
- [14. Conexión con lecciones, juegos e IA](#14-conexión-con-lecciones-juegos-e-ia)
- [15. Validación por especialistas](#15-validación-por-especialistas)
- [16. Control de calidad](#16-control-de-calidad)
- [17. Decisiones pendientes y limitaciones](#17-decisiones-pendientes-y-limitaciones)

---

## 0. Fuentes, contradicciones y decisiones que toma este documento

### 0.1 Fuentes y jerarquía

| Fuente | Qué aporta aquí | Estado |
|---|---|---|
| Tarjeta 00 (`docs/TARJETA_00.md`) | Reglas de Nivel 1: el producto no es de tarjetas; vocabulario primero en A1; Pre-A1 propio; dominio con evidencia; opción múltiple sin dominio productivo | Aprobada |
| Master Product Blueprint (`docs/MASTER_PRODUCT_BLUEPRINT.md`) | Promesas por nivel (§3.1), unidades de Pre-A1 (§3.2), variedades (§3.4), mapeo de niveles actuales (§3.5), siete etapas (§4.2), regla de exigencia (§4.3), catálogo de actividades (§5.3), secuencia gramatical (§6.2), regla de dominio (§7.3), audio (§9), lectura y escritura (§10), fases (§14) | Aprobado (PR #8, #9) |
| Auditoría en español, Tarjeta 01 (`SOBREMESA_AUDITORIA_DEL_PROYECTO.md`) | Contenido existente: 294 mazos, 6.697 tarjetas; niveles actuales son etiquetas de mazo, no niveles MCER | Aprobada (PR #7) |
| Requisitos y arquitectura, Tarjeta 02 (`docs/SOBREMESA_REQUISITOS_DEL_PRODUCTO.md`) | Jerarquía curricular (§7.2), contenido en TypeScript en el repositorio (§7.4), identificadores de concepto = identificadores de tarjeta (R11), estados de repaso (§13.1, PD3), navegación en tres pestañas (PD4) | Aprobada (PR #10) |
| Metodología, Tarjeta 03 (`docs/SOBREMESA_METODOLOGIA_DE_APRENDIZAJE.md`) | Once etapas pedagógicas, siete perfiles de lección, reglas de combinación, progresión metodológica por nivel, unidades de ejemplo, decisiones M1–M9 | Aprobada con M1, M2, M3, M6 (PR #13) |
| MCER (Consejo de Europa, 2001) y su volumen complementario (2020) | Niveles A1–C2, escalas de actividades comunicativas, descriptores de Pre-A1 en varias escalas | Referencia externa [F] |
| Plan Curricular del Instituto Cervantes (PCIC), *Niveles de referencia para el español* (2006) | Inventarios por nivel (gramática, pronunciación y prosodia, ortografía, funciones, tácticas pragmáticas, géneros discursivos, nociones, referentes culturales, saberes socioculturales) | Referencia externa [F]; su base es peninsular, así que se adapta al español mexicano [V] |

**Cómo se usan el MCER y el PCIC.** Los descriptores del MCER no se copian. Cada nivel traduce la *intención* de las escalas a objetivos observables en situaciones mexicanas («puedo pedir comida en una fonda y pagar»). Cuando un objetivo se apoya en una escala concreta, se nombra la escala (por ejemplo «Interacción oral general», «Comprensión de lectura general») sin reproducir su texto. Donde el MCER no atribuye una competencia a un nivel, este mapa tampoco lo hace. La asignación de puntos gramaticales a niveles sigue el blueprint §6.2, que es coherente con el reparto general del PCIC; donde el PCIC (de base peninsular) difiere por razones de variedad, manda el uso mexicano y se marca [V].

### 0.2 Contradicciones encontradas y recomendación

Ninguna obliga a cambiar una decisión aprobada. Se resuelven así:

| # | Contradicción | Dónde | Recomendación [D] |
|---|---|---|---|
| **K1** | La tarjeta pide la jerarquía **Nivel → Curso → Unidad → Lección → Objetivos**. El blueprint §2.1 y la Tarjeta 02 §7.2 usan **Nivel → Unidad → Objetivo → Concepto**, y la Tarjeta 02 dice que no se agrega «etapa o módulo» salvo que un nivel supere unas 15 unidades | Tarjeta 02 §7.2 | **Adoptar «curso» como agrupación de unidades dentro de un nivel**, porque varios niveles sí superan las 15 unidades (A1 y B2: 17; A2 y B1: 16), que es justo el umbral que la Tarjeta 02 dejó previsto. El curso **no es una pestaña ni una pantalla nueva** (PD4 se mantiene): es un hito con nombre en *Tu camino* y una comprobación de curso. Cambio de datos: un campo de agrupación en el currículo en TypeScript; no toca la base de datos |
| **K2** | La tarjeta pone **objetivos** en la lección; el blueprint pone objetivos «puedo…» en la unidad | Blueprint §2.1, §5.1 | **Las dos cosas.** Cada unidad tiene 2–4 objetivos «puedo…» (lo que se evalúa); cada lección tiene un objetivo principal que sirve a uno de ellos (lo que se enseña). Un objetivo de unidad se cumple con evidencia, no al terminar sus lecciones |
| **K3** | La tarjeta pide conectar el currículo con **juegos**; el blueprint no los define | Blueprint §5.3 | Los juegos se tratan como **formatos de actividad** ligados a objetivos (sección 14). Un juego basado en elegir opciones no da evidencia de dominio (M9). Sus reglas se escriben en un blueprint especializado posterior. Este mapa solo marca qué objetivos se prestan a un juego |
| **K4** | La tarjeta pide ocho estados de seguimiento (Introducción, Práctica inicial, Recuperación, Consolidación, Revisión, Ampliación, Transferencia, Evaluación); el blueprint tiene siete etapas de evidencia y la Tarjeta 02 cinco estados de repaso | Blueprint §4.2; Tarjeta 02 §13.1 | Los ocho estados son **papeles curriculares**: dicen en qué unidad aparece un concepto y con qué función. No son estados del estudiante. La sección 12 da su equivalencia con las etapas de evidencia |
| **K5** | Pre-A1 aparece en la tarjeta junto a los niveles del MCER; el MCER no lo define como nivel completo | MCER 2001 y 2020 | Pre-A1 es **la etapa de fundamentos de Sobremesa**, no un nivel MCER. La sección 1.2 explica la relación |
| **K6** | El blueprint §3.2 pone *ch* y *ll* como «pares de letras» y no menciona *rr*, *qu*, *gu*; la tarjeta pide «alfabeto completo» | Blueprint §3.2 | Se enseñan las 27 letras de la *Ortografía* de la RAE y la ASALE (2010) y se presentan *ch, ll, rr, qu, gu* como dígrafos. Coincide con el blueprint y lo completa |
| **K7** | El blueprint §6.2 pone el **pluscuamperfecto** en B2 («perfect tenses»), pero los relatos de B1 lo necesitan para entenderse | Blueprint §6.2 | **Reconocimiento en B1** (lectura y escucha, con glosa), **producción en B2**. Respeta la regla de exigencia (§4.3): exponer cualquier cosa, exigir solo lo enseñado |
| **K8** | El blueprint §6.2 pone **mandatos afirmativos** en A2, pero A1 necesita entender indicaciones (*siga derecho, dé vuelta*) | Blueprint §6.2 | En A1 las indicaciones entran como **bloques fijos de comprensión** (M1 aplicado a A1); el mandato como gramática con práctica y evidencia empieza en A2 |
| **K9** | El recorrido Profesional es un nivel en la app actual; el blueprint §3.5 lo define como recorrido paralelo desde B1 | Blueprint §3.5 | Se mantiene el blueprint: sección 9 |

### 0.3 Decisiones aprobadas que este mapa respeta

- **Lecciones, no tarjetas, son el centro.** Los mazos siguen abiertos en *Vocabulario* (decisión de Addie), pero el orden lo dan las unidades.
- **Opción múltiple no cuenta para ningún dominio** (Addie, 24/11; M9).
- **Pre-A1:** audio nativo para sonidos y pares mínimos, TTS mexicano para el resto (D1); comprobación breve para saltarlo (D3).
- **Interfaz en inglés con palabras fijas en español; interfaz en español opcional desde A2** (D2).
- **M1:** en Pre-A1 solo se notan *el/la*, *-o/-a*, *-s* y bloques fijos; la gramática como lección empieza en A1.
- **M2:** el camino recomendado avanza con evidencia; nada se bloquea.
- **M3:** los objetivos de habilidad abiertos (argumentar, captar ironía) se miden con rúbricas basadas en el MCER; hasta que existan, quedan «sin evaluar».
- **M6:** la expresión oral se muestra como práctica, sin dominio, hasta validar la voz (Fase 3, ítem 27).
- **Recomendaciones vigentes** de la Tarjeta 03 que se aplican aquí: M4 (cobertura léxica 95 % con glosas, 98 % sin glosas), M5 (las tildes cuentan cuando son objetivo), M8 (orden de etapas del blueprint).
- **PD3** (equivalencia de cinco estados de repaso con siete etapas): recomendación vigente de la Tarjeta 02.

---

## 1. Estructura general

### 1.1 Jerarquía

```
Nivel (Pre-A1, A1 … C2)
 └─ Curso (agrupa unidades con un propósito comunicativo común; termina en comprobación de curso)
     └─ Unidad (temática y lingüística; 2–4 objetivos «puedo…»; termina en escenario y comprobación breve)
         └─ Lección (3–10 minutos; 1–3 objetivos; un perfil de la Tarjeta 03)
             └─ Objetivo de lección → conceptos (palabras, frases, puntos gramaticales, sonidos, patrones)
```

| Elemento | Qué es | Qué no es |
|---|---|---|
| **Nivel** | Una banda de competencia con promesa pública (blueprint §3.1) | Un contenedor de tarjetas |
| **Curso** | Un tramo con propósito comunicativo («Lo que pasó», «Argumentar y convencer»). Da un hito visible y una comprobación de curso | Una pestaña, una compra ni un requisito que bloquee (M2) |
| **Unidad** | Un tema de la vida real unido a un objetivo lingüístico. Cierra el ciclo completo de la Tarjeta 03 §5.2 | Un tema de vocabulario aislado («los colores») |
| **Lección** | Una sesión breve con perfil, objetivo, conceptos y evidencia | Un mazo |
| **Objetivo** | Lo que el estudiante podrá hacer, observable | Una lista de palabras |
| **Concepto** | La unidad mínima que se sigue con evidencia (blueprint §2.1) | — |

**Por qué los cursos no son simétricos.** El número de cursos por nivel depende del volumen y la complejidad del contenido, de los prerrequisitos y del tiempo de aprendizaje, no de la simetría:

| Nivel | Cursos | Unidades | Razón |
|---|---|---|---|
| Pre-A1 | 1 | 9 | Un solo propósito (leer, escribir, oír y decir el español; primeras palabras y saludos). Las nueve unidades del blueprint §3.2 |
| A1 | 2 | 17 | Primero el yo y el entorno inmediato (presente, *ser/estar/tener*), después la ciudad y las transacciones (más verbos, *gustar*, *ir a*). La división coincide con el momento en que el vocabulario acumulado permite salir de casa |
| A2 | 3 | 16 | Tres grandes bloques gramaticales y funcionales que no conviene mezclar: rutina y presente ampliado; el pasado; resolver trámites con pronombres y mandatos |
| B1 | 3 | 16 | Narrar (pretérito/imperfecto), opinar y planear (futuro, condicional, conectores), y desear y aconsejar (subjuntivo presente) |
| B2 | 3 | 17 | Argumentar (subjuntivo en cláusulas), hipótesis y pasado complejo (subjuntivo imperfecto, *si*, tiempos compuestos), y textos sociales y de medios |
| C1 | 3 | 15 | Precisión, implícito y discurso extenso. Menos gramática nueva, más trabajo de discurso |
| C2 | 2 | 10 | Estilo y variación. El volumen nuevo es menor y gran parte del trabajo es lectura y escritura amplia |
| Profesional | 2 | 10 | Recorrido paralelo desde B1 (sección 9) |

**Tiempo de aprendizaje.** Las horas de aprendizaje guiado que publican los centros de evaluación (por ejemplo Cambridge English, para inglés) sitúan cada nivel en cientos de horas acumuladas, y cada nivel pide aproximadamente el doble que el anterior. Sobremesa no promete horas: el tiempo depende del estudiante y del uso fuera de la app. Lo que se toma de esas cifras es la **proporción**: B1–C2 tienen menos unidades nuevas que A2 pero mucho más trabajo por unidad (lectura amplia, escritura, conversación). Las cifras reales se calibrarán con datos de uso [P].

### 1.2 Pre-A1 y el MCER

- El MCER de 2001 habla de una banda por debajo de A1 sin desarrollarla. El volumen complementario de 2020 añade descriptores Pre-A1 en muchas escalas, pero no lo presenta como un nivel completo con su propio perfil. [F]
- El PCIC empieza en A1. [F]
- **Sobremesa usa «Pre-A1» como nombre de su etapa de fundamentos** [D]: alfabetización en español (relación sonido-letra, lectura y escritura de palabras), percepción y producción de los sonidos, primeras palabras con imagen y fórmulas sociales. Esto coincide en espíritu con los descriptores Pre-A1 del volumen complementario (reconocer palabras y expresiones muy familiares, fórmulas sociales básicas), pero lo amplía con alfabetización explícita, que el MCER no trata como objetivo propio.
- En la app se presenta como **«Fundamentos (antes de A1)»**, nunca como certificación de un nivel. El estudiante que completa Pre-A1 no «tiene Pre-A1 del MCER»: puede leer y escribir palabras españolas sencillas y saludar.

### 1.3 Identificadores

| Elemento | Formato | Ejemplo |
|---|---|---|
| Nivel | `PA`, `A1`, `A2`, `B1`, `B2`, `C1`, `C2`, `PR` (profesional) | `A2` |
| Curso | nivel.curso | `A2.2` |
| Unidad | nivel.curso.unidad | `A2.2.3` |
| Lección | nivel.curso.unidad.lección | `A2.2.3.4` |
| Objetivo de unidad | unidad + «o» + número | `A2.2.3-o1` |
| Concepto gramatical | `G` + número (sección 10.2) | `G27` |
| Concepto fonológico u ortográfico | `F` + número (sección 10.3) | `F09` |
| Concepto pragmático | `P` + número (sección 10.5) | `P04` |
| Concepto léxico | El identificador permanente de la tarjeta (R11) o, si no existe tarjeta, uno nuevo con la misma convención | `basico-comida-…` |

Los códigos `G`, `F`, `P` son **códigos de documento**: sirven para que este mapa y el de dependencias se hablen. El blueprint curricular especializado les asignará identificadores permanentes en el currículo en TypeScript (Tarjeta 02 §7.4) y nunca se renombrarán después. [D] Los números de lección son posiciones en la propuesta; si una unidad cambia, se agregan identificadores nuevos y no se reutilizan los retirados (Tarjeta 02 §7.5).

### 1.4 Perfiles de lección y códigos

Los perfiles son los de la Tarjeta 03 §2.2:

| Código | Perfil | Uso principal |
|---|---|---|
| **SL** | Sonido y letra | Pre-A1 y puntos de pronunciación posteriores |
| **PE** | Palabras en escena | Introducir 6–10 palabras o frases de un tema |
| **GR** | Gramática | Un punto gramatical (ejemplo o regla primero según Tarjeta 03 §2.3) |
| **CO** | Comprensión | Lectura o escucha de un texto de la unidad |
| **ES** | Escenario | Lograr algo en una situación (escrito; oral como práctica, M6) |
| **RI** | Repaso integrado | Consolidar lo vencido dentro de una tarea |
| **CP** | Comprobación | Evidencia independiente de unidad, curso o nivel |

**Habilidades:** Au (comprensión auditiva), Or (expresión oral), Le (comprensión lectora), Es (expresión escrita), In (interacción).

**Evidencia esperada** (catálogo del blueprint §5.3; solo las marcadas con ✔ cuentan para dominio):

| Código | Actividad | Etapa | Cuenta |
|---|---|---|---|
| EX | Explicación con ejemplos | 1 | — |
| CC | Comprobación de comprensión | 2 | — |
| OM | Opción múltiple, emparejar, elegir imagen, escuchar y elegir, pares mínimos por elección | 3 | — (M9) |
| GU | Banco de palabras, fichas, repetir audio, cualquier respuesta con ayuda | 4 | — |
| TS | Escribir el español sin opciones (desde inglés o imagen) | 5 | ✔ productiva |
| TM | Escribir el significado sin opciones | 5 | ✔ receptiva |
| DI | Dictado | 5 | ✔ receptiva y productiva |
| DV | Decirlo (voz comprobada) | 5 | Práctica hasta validar la voz (M6) |
| LV | Leer en voz alta | 5 | Práctica hasta validar la voz (M6) |
| LG | Lectura graduada con preguntas abiertas | 6 | ✔ receptiva |
| AU | Escucha con preguntas abiertas | 6 | ✔ receptiva |
| OP | Oración propia con el elemento objetivo | 6 | ✔ productiva |
| EC | Turno de escenario o conversación | 6 | ✔ (escrito); oral como práctica (M6) |
| JO | Entrada de Journal con elementos objetivo | 6 | ✔ productiva |
| RB | Rúbrica de habilidad (M3) | 6–7 | ✔ cuando la rúbrica exista; antes, «sin evaluar» |

**Regla por defecto para las tablas de lecciones** [D]: salvo que la columna «Previo / relación» diga otra cosa, cada lección **presupone** los prerrequisitos de su unidad y las lecciones anteriores de la misma unidad, y **prepara** la siguiente y el escenario o la comprobación de la unidad. La columna solo anota lo que se añade a esa regla.

### 1.5 Reglas que gobiernan todo el mapa

1. **Lo nuevo entra de una sola vía** (Tarjeta 03 §5.2): una lección de gramática usa vocabulario conocido; una de palabras usa estructuras conocidas.
2. **Cada unidad cierra el ciclo:** exposición → instrucción → práctica → recuperación → aplicación → comunicación. Por eso casi todas terminan con un escenario (ES) y una comprobación breve (CP).
3. **Al menos la mitad del lenguaje de un escenario viene de unidades anteriores** (Tarjeta 03). Los temas vuelven en espiral: la comida aparece en A1 (pedir), A2 (recetas, pasado), B1 (recomendar con razones), B2 (debatir hábitos), C1 (crítica gastronómica).
4. **Regla de exigencia** (blueprint §4.3): se expone cualquier cosa; se exige reconocimiento solo de lo introducido; se exige producción solo de conceptos en etapa ≥4 con prerrequisitos en etapa ≥3.
5. **Terminar no es dominar.** Una unidad terminada muestra *Practicando*; *Lo entiendo / Lo uso* llegan con evidencia espaciada (blueprint §7.3, ≥3 éxitos independientes en ≥3 días que abarcan ≥7 días, ≥2 tipos de actividad).
6. **Las habilidades pueden ir a ritmos distintos.** El progreso se muestra por habilidad; un estudiante puede leer en B1 y hablar en A2.
7. **La gamificación no ordena el currículo.** Ningún orden se elige porque «da mejor juego».

---
## 2. Pre-A1 — Fundamentos

### A. Propósito
Que una persona que nunca ha estudiado español pueda **oír, decir, leer y escribir** el español de forma fiable antes de empezar a comunicarse: que cada letra le sugiera un sonido y cada sonido una letra, que reconozca sus primeras palabras con imagen y que pueda saludar, agradecer y despedirse con la cortesía mexicana básica. No es un mazo de principiante: es alfabetización en español (blueprint §3.2; Tarjeta 03 §4.2).

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… |
|---|---|
| Competencia comunicativa | Saludar según la hora, presentarse con *Me llamo…*, agradecer, pedir permiso y despedirse; entender *mande* y *¿qué onda?* y saber cuándo se usan |
| Vocabulario | Reconocer con imagen y escribir unas palabras frecuentes de casa, café, mercado, personas, números 0–10 y colores; entender las instrucciones de actividad en español (*Escucha, Repite, Escribe, Elige*) |
| Gramática | Notar *el/la*, *-o/-a* y *-s* en las palabras con imagen; usar como bloques fijos *Me llamo…, Es…, Hay…, ¿Qué es?* (M1). No se exige análisis |
| Pronunciación y alfabetización | Pronunciar las cinco vocales puras; distinguir y producir los sonidos del español mexicano central; dividir en sílabas; saber dónde va el acento; leer en voz alta cualquier palabra sencilla desconocida; escribir al dictado palabras sencillas con tildes, *ñ*, *¿ ¡* |
| Comprensión auditiva | Reconocer sonidos, palabras conocidas y saludos en audio claro |
| Expresión oral | Repetir y producir sonidos, sílabas, palabras y saludos (práctica, M6) |
| Comprensión lectora | Decodificar palabras y frases cortas; leer letreros sencillos con imagen |
| Expresión escrita | Escribir palabras y su nombre; deletrear |
| Interacción | Intercambio mínimo de saludo y presentación |
| Cultura y pragmática | Saludo según la hora, *usted* con desconocidos y mayores, *con permiso*, *mande* como respuesta cortés |

### C. Conocimientos previos
Ninguno. No se presupone que el estudiante sepa español, que el alfabeto inglés ayude a pronunciar, ni que conozca términos como «sustantivo» o «sílaba» (se explican con ejemplos). Quien ya lee español puede saltar Pre-A1 con la comprobación breve (D3), que coincide con `PA.1.9.6`.

### D. Cursos y unidades
Un curso: **PA.1 «Primeros sonidos, primeras palabras»**, con las nueve unidades del blueprint §3.2. Las unidades 1–7 son de sonido y letra; la 8 y la 9 de palabras y expresiones. Desde la unidad 3, cada unidad de sonido usa como ejemplos palabras que reaparecen en la 8, para que la alfabetización ya construya vocabulario.

**Unidad PA.1.1 — Las cinco vocales**
Objetivos: o1 puedo pronunciar *a e i o u* cortas y puras; o2 puedo distinguirlas al oír palabras; o3 puedo escribir la vocal que oigo.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.1.1 | *a* y *o* (SL) | Oír y decir *a*, *o* sin diptongar | F01 | Primera lección del producto. Enseña también las instrucciones *Escucha, Repite* | Au Or | GU, LV |
| PA.1.1.2 | *e* e *i* (SL) | Oír y decir *e*, *i*; no confundir con las vocales inglesas | F01 | — | Au Or | GU, LV |
| PA.1.1.3 | *u* y las cinco juntas (SL) | Producir las cinco en serie y aisladas | F01 | — | Au Or | GU, LV |
| PA.1.1.4 | *mesa, misa, masa* (SL) | Distinguir palabras que solo cambian una vocal | F01 | Usa consonantes que aún no se enseñan, solo como soporte auditivo | Au | OM (práctica), DI de la vocal |
| PA.1.1.5 | Escribir vocales (SL) | Escribir la vocal oída en sílabas y palabras | F01, F03 (minúsculas) | Introduce la instrucción *Escribe* | Au Es | DI |
| PA.1.1.6 | Comprobación (CP) | Reunir evidencia de o1–o3 sin ayudas | F01 | — | Au Es Or | DI; LV (práctica) |

**Unidad PA.1.2 — El alfabeto**
Objetivos: o1 puedo decir y reconocer el nombre de las letras; o2 puedo deletrear mi nombre; o3 puedo reconocer mayúsculas, minúsculas, la *ñ* y los dígrafos.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.2.1 | Letras de la A a la M (SL) | Nombres de las letras A–M | F02 | Requiere PA.1.1 (los nombres de las letras usan vocales) | Au Or Le | GU, LV |
| PA.1.2.2 | Letras de la N a la Z y la *ñ* (SL) | Nombres de las letras N–Z y *ñ* | F02, F16 (solo nombre) | — | Au Or Le | GU, LV |
| PA.1.2.3 | Mayúsculas y minúsculas (SL) | Emparejar y escribir ambas formas | F03 | — | Le Es | OM (práctica), TS de letras |
| PA.1.2.4 | Letras que van en pareja (SL) | Reconocer *ch, ll, rr, qu, gu* como dígrafos (dos letras, un sonido) | F04 | Anticipa PA.1.3–1.4, donde se aprende su sonido | Le | OM (práctica), CC |
| PA.1.2.5 | ¿Cómo se escribe? (SL) | Deletrear y escribir al deletreo | F02 | Enseña la frase fija *¿Cómo se escribe?* | Au Es Or In | DI de letras deletreadas |
| PA.1.2.6 | Comprobación (CP) | Deletrear su nombre y escribir palabras deletreadas | F02–F04 | — | Au Es | DI; LV (práctica) |

**Unidad PA.1.3 — Consonantes parecidas al inglés**
Objetivos: o1 puedo leer y decir sílabas con *m, n, l, s, f, p, t, k, ch, y*; o2 puedo pronunciar *p, t, k* sin soplo de aire; o3 puedo escribir sílabas que oigo con esas letras.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.3.1 | *m, n, l, s, f* (SL) | Formar y leer sílabas consonante + vocal | F05, F20 (sílaba como noción) | Requiere PA.1.1 | Au Or Le | GU, LV |
| PA.1.3.2 | *p, t, k* sin aire (SL) | Producir oclusivas sordas no aspiradas; *t* dental | F06 | Dificultad típica de hablantes de inglés [V] | Au Or | GU, LV |
| PA.1.3.3 | El sonido /k/: *ca, que, qui, co, cu* (SL) | Relacionar /k/ con *c* y *qu*; la *k* en préstamos (*kilo*) | F07, F04 | Usa los dígrafos de PA.1.2.4 | Le Es | DI |
| PA.1.3.4 | *ch* y la *y* consonante (SL) | Leer y decir *ch* y *y* inicial | F08, F15 (solo *y*) | Prepara *ll = y* (PA.1.4.6) | Au Or Le | GU, LV |
| PA.1.3.5 | Palabras con lo aprendido (SL) | Leer y escribir palabras de dos sílabas con estas letras (*mamá, papá, taco, casa, mesa*) | F05–F08 | Las palabras reaparecen en PA.1.8 | Le Es | DI, TS desde imagen |
| PA.1.3.6 | Comprobación (CP) | Evidencia de o1–o3 | F05–F08 | — | Au Le Es | DI; LV (práctica) |

**Unidad PA.1.4 — Consonantes distintas al inglés**
Objetivos: o1 puedo distinguir y producir *r* y *rr*; o2 puedo leer correctamente *b/v, d, g, j, h, ll, ñ, c, z, x, tl*; o3 puedo escribir palabras con estas letras cuando la ortografía es predecible.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.4.1 | *b* y *v* suenan igual (SL) | Pronunciar *b/v* igual; versión suave entre vocales | F09 | Dificultad típica: el inglés distingue *b/v* | Au Or Le | GU, LV |
| PA.1.4.2 | La *d* suave (SL) | Producir *d* entre vocales (*nada, todo*) y *d* inicial | F10 | — | Au Or | GU, LV |
| PA.1.4.3 | *r* y *rr* (SL) | Distinguir *pero/perro, caro/carro*; producir vibrante simple; intentar la múltiple | F12 | Pares mínimos con audio nativo (D1). La *rr* puede tardar; nunca se bloquea por ella | Au Or | DI de pares; LV (práctica) |
| PA.1.4.4 | *g* y *j* (SL) | /x/ en *j* y en *ge, gi*; *g* de *gato*; *gue, gui, güe, güi* | F11, F13, F04 | Usa *gu* de PA.1.2.4 | Au Le Es | DI |
| PA.1.4.5 | *h*, *ñ* y *ll = y* (SL) | *h* muda; producir *ñ*; *ll* y *y* suenan igual en México | F14, F16, F15 | — | Au Or Le | DI, LV |
| PA.1.4.6 | *c, z, s* (SL) | En México *ce, ci, z* y *s* suenan igual (seseo); la ortografía se aprende por palabra | F17 | Variación: la distinción de España se reconoce en B2 (F35) | Au Le Es | DI |
| PA.1.4.7 | La *x* y el *tl* de México (SL) | *x* como /ks/ (*taxi*), /x/ (*México, Oaxaca*), /s/ (*Xochimilco*); *tl* en *tlapalería, Mazatlán* | F18, F19 | Nahuatlismos: validación fonética [V] | Au Le | CC, LV |
| PA.1.4.8 | Comprobación (CP) | Evidencia de o1–o3 | F09–F19 | — | Au Le Es | DI; LV (práctica) |

**Unidad PA.1.5 — Sílabas y acento**
Objetivos: o1 puedo dividir palabras en sílabas; o2 puedo oír qué sílaba es más fuerte; o3 puedo explicar por qué una palabra lleva o no tilde con las reglas generales.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.5.1 | Contar sílabas (SL) | Dividir palabras en sílabas oyendo y leyendo | F20 | Requiere PA.1.3–1.4 | Au Le | CC, TS (escribir la división) |
| PA.1.5.2 | Vocales que se juntan (SL) | Diptongos (*bueno, aire*) e hiatos (*día, país*) | F21 | — | Au Le | CC, DI |
| PA.1.5.3 | La sílaba fuerte (SL) | Oír la sílaba tónica (*papa/papá, término/termino/terminó*) | F22 | — | Au Or | OM (práctica), LV |
| PA.1.5.4 | Agudas, llanas, esdrújulas (SL) | Clasificar y predecir la sílaba tónica | F22 | Regla primero (contraste con el inglés, Tarjeta 03 §2.3) | Le | TM/TS de la regla aplicada |
| PA.1.5.5 | Cuándo se escribe la tilde (SL) | Aplicar las reglas generales; tilde en hiato | F23 | — | Le Es | DI con tildes (cuentan, M5) |
| PA.1.5.6 | Palabras que cambian con la tilde (SL) | *tú/tu, él/el, sí/si, mí/mi* | F24 | Introducción; se refuerza en A1 con los pronombres | Le Es | DI |
| PA.1.5.7 | Comprobación (CP) | Evidencia de o1–o3 | F20–F24 | — | Au Le Es | DI |

**Unidad PA.1.6 — Leer palabras**
Objetivos: o1 puedo leer en voz alta palabras desconocidas solo por la ortografía; o2 puedo leer nombres de lugares de México; o3 puedo leer una frase corta con la entonación correcta.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.6.1 | Palabras de dos sílabas (SL) | Decodificar palabras nuevas de dos sílabas | F01–F22 | — | Le Or | LV; TM no aplica (palabras sin significado enseñado) |
| PA.1.6.2 | Palabras largas (SL) | Decodificar 3–5 sílabas respetando el acento | F20–F23 | — | Le Or | LV, DI |
| PA.1.6.3 | Grupos de consonantes (SL) | *pl, bl, tr, dr, cr, gr, fl, fr* | F25 | — | Le Or Au | LV, DI |
| PA.1.6.4 | Lugares de México (SL) | Leer *Guadalajara, Querétaro, Michoacán, Chihuahua, Xalapa* | F18, F19, F23 | Prepara referentes culturales de A1 [V] | Le Or | LV |
| PA.1.6.5 | Leer una frase (SL) | Leer *¿Dónde está el baño?*; entonación de pregunta y afirmación; enlace | F28, F29 | Primer contacto con entonación | Le Or | LV |
| PA.1.6.6 | Comprobación (CP) | Leer en voz alta y transcribir palabras nuevas | F01–F29 | — | Le Or Au | DI; LV (práctica) |

**Unidad PA.1.7 — Escribir palabras**
Objetivos: o1 puedo escribir al dictado palabras sencillas; o2 puedo poner tildes, *ñ*, *¿ ¡* y mayúsculas; o3 sé escribirlas en el teléfono.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.7.1 | Sonidos con varias letras (SL) | Saber qué sonidos tienen dos escrituras (*b/v, s/c/z, y/ll, g/j, h*) y cómo aprenderlas por palabra | F38 (introducción) | Retoma PA.1.4 | Au Es | DI |
| PA.1.7.2 | Escribir en el teléfono (SL) | Teclear *á é í ó ú ñ ü ¿ ¡* | F27 | Práctico; no depende de nada lingüístico | Es | TS |
| PA.1.7.3 | *¿ ¡* y mayúsculas (SL) | Abrir y cerrar signos; mayúscula al inicio y en nombres | F26, F41 | — | Es Le | DI |
| PA.1.7.4 | Dictado de palabras (SL) | Escribir palabras desconocidas oídas | F01–F27 | — | Au Es | DI |
| PA.1.7.5 | Comprobación (CP) | Evidencia de o1–o3 | F23–F27 | — | Au Es | DI |

**Unidad PA.1.8 — Primeras palabras con imagen**
Objetivos: o1 puedo reconocer con imagen y escribir palabras de casa, café, mercado y personas; o2 puedo contar de 0 a 10 y nombrar colores; o3 noto que las palabras llevan *el* o *la* y que *-s* indica plural (M1).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.8.1 | En el café (PE) | 8 palabras: *café, agua, jugo, pan, leche, taza, mesa, la cuenta* | léxico; nota *el/la* | Requiere PA.1.6–1.7 (leer y escribir). Mexicanismos primero (*jugo*) | Au Le Es | TS desde imagen, DI |
| PA.1.8.2 | En casa (PE) | *casa, cuarto, cocina, baño, cama, puerta, ventana* | léxico; *el/la* | — | Au Le Es | TS, DI |
| PA.1.8.3 | En el mercado (PE) | *mercado, fruta, jitomate, aguacate, tortilla, frijoles, kilo* | léxico; nota *jitomate* (México) frente a *tomate* | Variación etiquetada [V] | Au Le Es | TS, DI |
| PA.1.8.4 | Personas (PE) | *el señor, la señora, el niño, la niña, el amigo, la amiga, la familia* | léxico; notar *-o/-a* y *-s* (M1) | — | Au Le Es | TS, DI |
| PA.1.8.5 | Números 0–10 y colores (PE) | Contar y escribir 0–10; seis colores | léxico; F42 (cifras) | Los números son prerrequisito de A1.1.3 | Au Le Es | DI de números, TS |
| PA.1.8.6 | Cosas que llevo (PE) | *celular, llaves, cartera, carro, camión* (bus en México) | léxico | *camión* etiquetado: en México, autobús urbano [V] | Au Le Es | TS, DI |
| PA.1.8.7 | Comprobación (CP) | Escribir palabras desde imagen y reconocerlas al oír | todo lo anterior | — | Au Le Es | TS, DI |

**Unidad PA.1.9 — Expresiones sociales básicas**
Objetivos: o1 puedo saludar y despedirme según la hora y la persona; o2 puedo agradecer, pedir permiso y disculparme; o3 puedo decir mi nombre y preguntar el de otra persona con *tú* y con *usted*; o4 entiendo *mande* y *¿qué onda?* y sé cuándo se usan.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| PA.1.9.1 | Saludos del día (PE) | *Hola, buenos días, buenas tardes, buenas noches* y cuándo | P01 | — | Au Or Le | DI, TS |
| PA.1.9.2 | Cortesía (PE) | *Gracias, de nada, por favor, con permiso, disculpe, perdón* | P03 | — | Au Or Le | TS, DI |
| PA.1.9.3 | Despedidas (PE) | *Adiós, hasta luego, nos vemos, que le vaya bien* | P01 | — | Au Or | TS |
| PA.1.9.4 | ¿Cómo te llamas? (PE) | *Me llamo…, ¿Cómo te llamas?, ¿Cómo se llama?, Mucho gusto* | G00 (bloques), P02 (nota) | Primera nota de *tú/usted*; se desarrolla en A1.1.1 | Au Or Es In | TS, EC guiado (GU) |
| PA.1.9.5 | *Mande* y *¿qué onda?* (PE) | Entender y usar *mande* (cortés) y reconocer *¿qué onda?* (informal entre conocidos) | P04, P10 | Etiquetas de registro [V] | Au Le | CC, TM |
| PA.1.9.6 | Comprobación final de Pre-A1 (CP) | Saludar, presentarse, leer y escribir palabras nuevas, dictado | todo Pre-A1 | **Es también la comprobación para saltar Pre-A1 (D3)** | Au Le Es Or | DI, TS, LV (práctica), EC escrito |

### E. Vocabulario
- **Campos:** comida y bebida básicas, casa, mercado, personas y familia mínima, números 0–10, colores, objetos personales, transporte urbano, saludos y cortesía, instrucciones de actividad.
- **Profundidad esperada** (escala de 8 niveles de la sección 10.1): niveles 1–2 (reconocer y entender con imagen) para casi todo; nivel 4 (recordar sin ayuda) para saludos, cortesía y números; nada por encima de 5.
- **Clases de palabras:** sustantivos concretos con artículo, numerales, algunos adjetivos de color, fórmulas sociales. Los verbos aparecen solo dentro de bloques (*Me llamo, Es, Hay*).
- **Continuidad:** todo el vocabulario de Pre-A1 reaparece en A1.1 y A1.2 con gramática, de modo que nada queda aislado.

### F. Gramática
Solo notar (M1): *el/la*, *un/una* en ejemplos, *-o/-a*, *-s*; bloques *Me llamo…, Es…, Hay…, ¿Qué es?*. Sin explicación de reglas ni evidencia de gramática. La gramática como lección empieza en A1.1.2.

### G. Pronunciación y alfabetización
Núcleo del nivel: F01–F29, F38 (introducción), F41, F42. Profundidad: reconocer, discriminar, identificar en la palabra y producir (sección 10.3). La producción oral es práctica (M6); la evidencia de dominio de los sonidos viene del dictado.

### H. Comprensión auditiva
Sonidos aislados, pares mínimos, palabras con imagen, saludos y frases muy cortas. Audio nativo para sonidos y pares mínimos (D1). Velocidad lenta y normal disponibles; la lenta cuenta como ayuda.

### I. Expresión oral
Repetir sonidos, sílabas, palabras y saludos; grabarse y comparar. Sin evaluación automática hasta validar la voz (M6).

### J. Comprensión lectora
Decodificación de palabras y frases cortas; letreros sencillos con imagen (*Baño, Salida, Abierto, Cerrado*).

### K. Expresión escrita
Letras, sílabas, palabras al dictado y desde imagen, su nombre, saludos escritos.

### L. Conversación e interacción
Intercambio mínimo: saludo, nombre, *mucho gusto*, despedida; en escrito guiado (EC guiado, etapa 4).

### M. Cultura y pragmática
Saludo según la hora; *usted* con desconocidos y personas mayores; *con permiso* al pasar o al salir; *mande* como respuesta cortés al ser llamado; *provecho* (nota); *¿qué onda?* solo entre conocidos.

### N. Evaluación
Comprobación breve al final de cada unidad y comprobación final (PA.1.9.6), que también sirve para saltar Pre-A1. Evidencia: dictado, escribir desde imagen, escenario escrito guiado. La lectura en voz alta se registra como práctica.

### O. Conexión con A1
A1 empieza presentándose (A1.1.1) con lo que el estudiante ya sabe leer y decir. Todo el vocabulario de PA.1.8 reaparece en A1 con artículos y concordancia (A1.1.2, A1.1.4). La tilde diacrítica (*tú/tu, él/el*) se vuelve funcional con los pronombres (A1.1.1, A1.1.2). Los números 0–10 se amplían a 0–100 (A1.1.3).

---
## 3. A1 — Supervivencia

### A. Propósito
Que el estudiante pueda **arreglárselas en situaciones cotidianas previsibles en México**: presentarse, hablar de sí y de su gente, preguntar y responder sobre lugares, comida, tiempo y números, pedir, comprar y preguntar el camino, y entender habla lenta y clara sobre temas conocidos (blueprint §3.1). El vocabulario va primero (Tarjeta 00 §2): una base amplia de palabras concretas antes de exigir oraciones construidas con ellas.

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER en la que se apoya [F] |
|---|---|---|
| Competencia comunicativa | Presentarse y presentar a otros; dar y pedir datos personales; describir a personas y su casa; hablar de su día; pedir comida y comprar; preguntar y entender indicaciones sencillas; decir cómo se siente; hacer planes simples | Interacción oral general; Intercambio de información |
| Vocabulario | Usar con seguridad el vocabulario frecuente de identidad, familia, casa, comida, mercado, ciudad, transporte, tiempo, ropa, cuerpo y salud, números hasta 1.000, hora y fecha | Riqueza de vocabulario (rango) |
| Gramática | Presente regular e irregulares frecuentes; *ser, estar, tener, ir*; género, número, artículos, concordancia; pronombres sujeto con *tú/usted/ustedes*; *ir a* + infinitivo; *gustar*; preguntas y negación; posesivos y demostrativos; *hay* | Corrección gramatical |
| Pronunciación y alfabetización | Pronunciación inteligible de frases conocidas; entonación de preguntas; ortografía correcta del vocabulario estudiado con tildes | Control fonológico; Control ortográfico |
| Comprensión auditiva | Entender diálogos lentos y claros en temas de la vida diaria; números, precios y horas | Comprensión auditiva general |
| Expresión oral | Frases y oraciones cortas sobre sí mismo (práctica, M6) | Monólogo sostenido: describir experiencias (nivel inicial) |
| Comprensión lectora | Menús, letreros, formularios, mensajes cortos, textos graduados breves | Comprensión de lectura general; Leer para orientarse |
| Expresión escrita | Rellenar un formulario; escribir mensajes cortos y oraciones sobre sí mismo | Expresión escrita general |
| Interacción | Intercambios breves y previsibles con apoyo del interlocutor (pedir, comprar, preguntar) | Interacción oral general; Transacciones para obtener bienes y servicios |
| Cultura y pragmática | Tú y usted; saludos y cortesía; la fonda, el mercado y el tianguis; el camión y el Oxxo; precios en pesos; *ahorita* (reconocimiento) | Adecuación sociolingüística |

### C. Conocimientos previos
Pre-A1 completo o saltado con la comprobación (D3): leer y escribir palabras, sonidos, primeras palabras, saludos.

### D. Cursos y unidades

#### Curso A1.1 «Mucho gusto» — yo, mi gente y mi casa

**Unidad A1.1.1 — Presentarme**
Objetivos: o1 puedo presentarme y decir de dónde soy; o2 puedo preguntar a otra persona con *tú* o *usted* según la situación; o3 entiendo una presentación breve.
Prerrequisitos de la unidad: PA.1.9.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.1.1 | Gente que conocemos (PE) | Nacionalidades y lugares frecuentes; *soy de…* | léxico (países, ciudades, gentilicios); F41 (minúscula en gentilicios) | — | Au Le Es | TS, DI |
| A1.1.1.2 | Yo soy, tú eres, usted es (GR) | *ser* en singular para nombre, origen y profesión | G05, G06 (singular) | Retoma *Es…* de Pre-A1 | Le Es | TS, OP |
| A1.1.1.3 | ¿Tú o usted? (GR) | Elegir *tú/usted* según edad, relación y lugar; *ustedes* para el plural | G05, P02 | Regla primero (no existe en inglés) | Le Es | OP, CC |
| A1.1.1.4 | Una presentación (CO) | Entender a tres personas que se presentan | todo lo anterior | — | Au | AU |
| A1.1.1.5 | En la recepción (ES) | Presentarse ante un recepcionista (*usted*) y ante un compañero (*tú*) | P02, G06 | Primer escenario | In Es | EC |
| A1.1.1.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, TS, OP |

**Unidad A1.1.2 — Mi familia**
Objetivos: o1 puedo nombrar y describir a mi familia; o2 puedo hablar de lo que tiene cada persona con *mi, tu, su*; o3 entiendo a alguien que habla de su familia.
Prerrequisitos: A1.1.1; PA.1.8.4.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.2.1 | La familia (PE) | 10 palabras de familia (*mamá, papá, hermano/a, hijo/a, abuelo/a, esposo/a, primo/a*) | léxico | — | Au Le Es | TS, DI |
| A1.1.2.2 | El, la, los, las (GR) | Género y artículos definidos e indefinidos | G01, G03 | Formaliza la nota de PA.1.8 (M1) | Le Es | TS, OP |
| A1.1.2.3 | Uno o muchos (GR) | Plural *-s, -es*, *-z → -ces* | G02 | — | Le Es | TS, DI |
| A1.1.2.4 | Mi, tu, su (GR) | Posesivos átonos; *su* ambiguo y cómo aclarar | G18 | Requiere G05 | Le Es | OP |
| A1.1.2.5 | La familia de Lupita (CO) | Leer y escuchar una descripción de familia | todo lo anterior | Texto con 95 % de vocabulario conocido (M4) | Le Au | LG, AU |
| A1.1.2.6 | Una foto familiar (ES) | Presentar a la familia a partir de una foto | todo | — | Es In | EC, OP |
| A1.1.2.7 | Comprobación (CP) | o1–o3 | — | — | Au Le Es | LG, TS, OP |

**Unidad A1.1.3 — Números y datos**
Objetivos: o1 puedo dar y entender números de teléfono, edades y fechas; o2 puedo llenar un formulario sencillo; o3 puedo deletrear mi correo.
Prerrequisitos: PA.1.8.5; A1.1.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.3.1 | Del 11 al 100 (PE) | Números 11–100 | G21, F42 | — | Au Es | DI |
| A1.1.3.2 | ¿Cuántos años tienes? (GR) | *tener* en presente para edad y posesión | G09 | Primer verbo irregular frecuente | Le Es | TS, OP |
| A1.1.3.3 | Días, meses y fechas (PE) | Días, meses, *el 16 de septiembre*; minúsculas | G25, F41 | — | Au Le Es | DI, TS |
| A1.1.3.4 | Mi número es… (PE) | Teléfonos dichos en pares (*55 12 34…*); *arroba, punto* | F42, F02 | Usa el deletreo de PA.1.2 | Au Es | DI |
| A1.1.3.5 | Un formulario (CO) | Leer y llenar un registro (nombre, apellidos, fecha de nacimiento, CURP como referencia cultural) | todo | Nota: dos apellidos en México | Le Es | LG, TS |
| A1.1.3.6 | En la oficina (ES) | Dar datos por teléfono o en ventanilla | P02 | — | Au In Es | EC, DI |
| A1.1.3.7 | Comprobación (CP) | o1–o3 | — | — | Au Le Es | DI, LG |

**Unidad A1.1.4 — ¿Cómo es?**
Objetivos: o1 puedo describir el físico y el carácter de una persona; o2 hago concordar adjetivos y sustantivos; o3 entiendo descripciones de personas.
Prerrequisitos: A1.1.2 (género y número).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.4.1 | Alto, chaparro, güero, moreno (PE) | Adjetivos de físico frecuentes en México | léxico; etiquetas de uso (*güero, chaparro*: coloquiales, cuidado con el registro) [V] | — | Au Le Es | TS, DI |
| A1.1.4.2 | Simpático y trabajador (PE) | Adjetivos de carácter | léxico | — | Au Le Es | TS |
| A1.1.4.3 | Concordancia (GR) | Adjetivo con género y número del sustantivo; posición habitual | G04 | Ejemplo primero (patrón visible) | Le Es | OP, TS |
| A1.1.4.4 | Es muy… (GR) | *ser* completo en presente; *muy*, *un poco* | G06, G27 | Completa G06 | Le Es | OP |
| A1.1.4.5 | ¿Quién es quién? (CO) | Identificar personas por su descripción | todo | Formato que se presta a un juego de adivinanza (sección 14) | Au Le | AU, LG |
| A1.1.4.6 | Describe a alguien (ES) | Describir a un amigo para que otro lo reconozca | todo | — | Es In | EC, OP |
| A1.1.4.7 | Comprobación (CP) | o1–o3 | — | — | Au Le Es | OP, LG |

**Unidad A1.1.5 — Mi casa**
Objetivos: o1 puedo describir mi casa o mi depa; o2 puedo decir qué hay y dónde está algo; o3 entiendo un anuncio sencillo de renta.
Prerrequisitos: PA.1.8.2; A1.1.4.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.5.1 | Cuartos y muebles (PE) | *sala, recámara, cocina, baño, patio, sillón, refri*; *depa* (coloquial) | léxico | *recámara* y *refri* como uso mexicano [V] | Au Le Es | TS, DI |
| A1.1.5.2 | Hay (GR) | *hay* + indefinido para existencia | G20 (parte 1) | Retoma el bloque *Hay…* de Pre-A1 | Le Es | OP |
| A1.1.5.3 | ¿Dónde está? (GR) | *estar* para ubicación; *en, sobre, debajo de, al lado de, enfrente de* | G07 (ubicación), G22, G24 | — | Le Es | OP, TS |
| A1.1.5.4 | Hay o está (GR) | Contraste *hay un/una* frente a *el/la… está* | G20 | Regla primero; error típico | Le Es | OP (intercalada) |
| A1.1.5.5 | Se renta depa (CO) | Leer un anuncio de renta | todo; «Se renta» como bloque (G47 reconocimiento) | — | Le | LG |
| A1.1.5.6 | Mi casa (ES) | Describir la casa a un amigo por mensaje | todo | — | Es | EC, OP |
| A1.1.5.7 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A1.1.6 — Mi día**
Objetivos: o1 puedo contar qué hago en un día normal; o2 puedo decir y preguntar la hora; o3 puedo hacer preguntas y negar.
Prerrequisitos: A1.1.3 (números).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.6.1 | Acciones del día (PE) | 10 verbos *-ar* frecuentes (*trabajar, estudiar, desayunar, cenar, llegar, tomar*) | léxico | Solo infinitivo y yo-forma como bloque | Au Le Es | TS |
| A1.1.6.2 | Yo trabajo, tú trabajas (GR) | Presente regular *-ar* en todas las personas | G11 | Ejemplo primero | Le Es | TS, OP |
| A1.1.6.3 | ¿Qué hora es? (PE) | *Es la una, son las…, a las…*, *y media, menos cuarto*; mañana/tarde/noche | G25 | — | Au Es | DI, TS |
| A1.1.6.4 | Preguntas (GR) | *qué, quién, dónde, cuándo, cuánto, cómo, por qué*; tilde en interrogativos; entonación | G16, F28, F40 | Retoma F24 | Le Es Au | OP |
| A1.1.6.5 | No (GR) | Negación con *no*; *nunca* básico | G17 | — | Le Es | OP |
| A1.1.6.6 | Un día de Carlos (CO) | Entender una rutina narrada | todo | — | Au Le | AU, LG |
| A1.1.6.7 | ¿Y tú qué haces? (ES) | Preguntar y contar rutinas en un intercambio | todo | Primera entrada sugerida de Journal: «Mi día» | In Es | EC, JO |
| A1.1.6.8 | Comprobación (CP) | o1–o3 | — | — | Au Le Es | AU, OP |

**Unidad A1.1.7 — ¿Cómo estás?**
Objetivos: o1 puedo decir cómo me siento y preguntar por otros; o2 distingo *ser* y *estar* en los usos básicos; o3 entiendo cómo responde la gente a *¿cómo estás?* en México.
Prerrequisitos: G06, G07 (A1.1.4, A1.1.5).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.7.1 | Cansado, contento, ocupado (PE) | Adjetivos de estado | léxico | — | Au Le Es | TS |
| A1.1.7.2 | Estoy… (GR) | *estar* para estados | G07 (completo) | — | Le Es | OP |
| A1.1.7.3 | Ser o estar (GR) | Contraste básico: característica frente a estado y ubicación (*es aburrido / está aburrido*) | G08 | Regla primero; contraste con el inglés; práctica intercalada | Le Es | OP (intercalada), TS |
| A1.1.7.4 | Bien, gracias, ¿y usted? (CO) | Escuchar saludos reales y sus respuestas (*bien, aquí nomás, ahí la llevo*) | P01, P10 (reconocimiento, etiquetado) [V] | — | Au | AU |
| A1.1.7.5 | Encuentro en la calle (ES) | Saludar a un vecino mayor y a un amigo | P01, P02 | — | In | EC |
| A1.1.7.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | OP, AU |

**Unidad A1.1.8 — Una semana en la colonia (repaso y comprobación del curso)**
Objetivos: o1 puedo presentarme, hablar de mi familia, mi casa y mi día en una conversación sencilla; o2 puedo leer y escribir un mensaje de presentación.
Prerrequisitos: A1.1.1–A1.1.7.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.1.8.1 | Vecinos nuevos (RI) | Reutilizar todo el curso en una historia ilustrada | conceptos vencidos | Sin contenido nuevo | Le Au | LG, AU |
| A1.1.8.2 | Mensaje de presentación (RI) | Escribir un mensaje para el grupo de vecinos | G05–G20 | — | Es | OP, JO |
| A1.1.8.3 | La junta de vecinos (ES) | Escenario: presentarse y responder preguntas | todo el curso | ≥50 % lenguaje de unidades anteriores | In Au | EC |
| A1.1.8.4 | Comprobación del curso A1.1 (CP) | Evidencia independiente en cuatro habilidades | todo el curso | Hito visible en *Tu camino*; no bloquea (M2) | Au Le Es | AU, LG, OP, TS |

#### Curso A1.2 «En la ciudad» — comer, comprar, moverse y planear

**Unidad A1.2.1 — ¿Qué comes?**
Objetivos: o1 puedo decir qué como y bebo normalmente; o2 uso el presente de verbos *-er/-ir*; o3 puedo decir lo que quiero.
Prerrequisitos: A1.1.6 (presente *-ar*); PA.1.8.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.1.1 | Comidas del día (PE) | *desayuno, comida, cena*; comida a mediodía; 10 alimentos | léxico; nota cultural: *la comida* = comida principal | Retoma PA.1.8.1 | Au Le Es | TS, DI |
| A1.2.1.2 | Como, bebo, vivo (GR) | Presente regular *-er/-ir* | G12 | Analogía con G11 | Le Es | TS, OP |
| A1.2.1.3 | Quiero (GR) | *querer* (e→ie) como irregular frecuente: *quiero, quieres, quiere* + sustantivo | G13 (*querer*) | El patrón e→ie se sistematiza en A2.1.2 | Le Es | OP |
| A1.2.1.4 | ¿Qué desayunas? (CO) | Encuesta escuchada sobre hábitos de comida | todo | — | Au | AU |
| A1.2.1.5 | Mis comidas (ES) | Contar hábitos y preguntar a otro | todo | Journal: «¿Qué comes normalmente?» | Es In | EC, JO |
| A1.2.1.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A1.2.2 — En la fonda: pedir de comer** (ejemplo de la Tarjeta 03 §6.1, que fija su desarrollo)
Objetivos: o1 puedo entender un menú sencillo; o2 puedo pedir comida y bebida con cortesía; o3 puedo preguntar el precio y pagar.
Prerrequisitos: A1.2.1; A1.1.3 (números); PA.1.9 (cortesía).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.2.1 | La fonda (PE) | 8 palabras de la fonda (*agua de jamaica, comida corrida, sopa, guisado, tortillas, la cuenta, el mesero, la mesera*) | léxico | — | Au Le Es | TS, DI |
| A1.2.2.2 | ¿Qué va a querer? (CO) | Entender un diálogo de pedido | léxico; *joven* para llamar al mesero (P06) | — | Au Le | AU |
| A1.2.2.3 | Pedir con cortesía (GR, bloques) | *¿Me da…?, Quiero…, ¿Me trae…?*; *quisiera* sin análisis del condicional | P05, G13 | El condicional se enseña en B1.2.2 | Le Es | OP |
| A1.2.2.4 | ¿Cuánto es? (PE) | Precios en pesos; leer una cuenta | G21, F42 | — | Au Le | DI, LG |
| A1.2.2.5 | En la mesa (ES) | Pedir, preguntar y pagar | todo | — | In | EC |
| A1.2.2.6 | Cierre (CP) | Anotar un pedido oído, escribir uno propio, leer un menú nuevo | todo | — | Au Le Es | AU, OP, LG |

**Unidad A1.2.3 — En el mercado y el tianguis**
Objetivos: o1 puedo preguntar precios y pedir cantidades; o2 puedo señalar cosas con *este, ese*; o3 entiendo a un vendedor que ofrece.
Prerrequisitos: A1.2.2; PA.1.8.3.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.3.1 | Frutas y verduras (PE) | 12 productos del mercado mexicano | léxico | Variación: *jitomate, elote, chile* [V] | Au Le Es | TS, DI |
| A1.2.3.2 | Cien, doscientos, mil (PE) | Números 100–1.000; *cien/ciento*; medio kilo | G21 | — | Au Es | DI |
| A1.2.3.3 | Este, ese, aquel (GR) | Demostrativos; *aquel* para reconocimiento | G19 | — | Le Es | OP |
| A1.2.3.4 | ¿Qué le damos, güera? (CO) | Escuchar a vendedores (*¿qué va a llevar?, ¿algo más?*) | P06, P10 (reconocimiento) [V] | — | Au | AU |
| A1.2.3.5 | De compras en el tianguis (ES) | Comprar tres cosas con presupuesto | todo | — | In | EC |
| A1.2.3.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | DI, OP |

**Unidad A1.2.4 — Me gusta**
Objetivos: o1 puedo decir qué me gusta y qué no; o2 puedo coincidir o no con otros (*a mí también, a mí tampoco*); o3 entiendo a otros hablar de su tiempo libre.
Prerrequisitos: A1.2.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.4.1 | Tiempo libre (PE) | Actividades (*bailar, leer, ver series, jugar futbol, salir con amigos*) | léxico | — | Au Le Es | TS |
| A1.2.4.2 | Me gusta, me gustan (GR) | *gustar* con *me, te, le, nos, les* | G15 | Regla primero: estructura inversa al inglés | Le Es | OP |
| A1.2.4.3 | También y tampoco (GR) | *A mí también / tampoco / sí / no*; *encantar* | G27, G15 | — | Le Es | OP |
| A1.2.4.4 | Perfiles (CO) | Leer perfiles de una app de intercambio de idiomas | todo | — | Le | LG |
| A1.2.4.5 | Mi perfil (ES) | Escribir su perfil y comentar el de otro | todo | Journal: «Lo que me gusta» | Es In | OP, JO |
| A1.2.4.6 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A1.2.5 — Por la ciudad**
Objetivos: o1 puedo preguntar dónde está un lugar; o2 entiendo indicaciones sencillas; o3 puedo decir adónde voy.
Prerrequisitos: A1.1.5 (*estar*, preposiciones).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.5.1 | Lugares de la ciudad (PE) | *banco, farmacia, Oxxo, parada del camión, metro, mercado, parque, iglesia, zócalo* | léxico | — | Au Le Es | TS |
| A1.2.5.2 | Voy al centro (GR) | *ir* + *a/al*; *del* | G10, G24 | — | Le Es | OP |
| A1.2.5.3 | Siga derecho (CO) | Entender indicaciones: *siga derecho, dé vuelta a la derecha, a dos cuadras* | G28 (bloques de comprensión, K8) | El mandato como gramática llega en A2.3.3 | Au Le | AU, LG |
| A1.2.5.4 | ¿Me puede decir dónde está…? (PE) | Preguntar el camino con cortesía | P03, P06; *poder* como bloque | — | Es In | OP |
| A1.2.5.5 | Perdido en Coyoacán (ES) | Preguntar y seguir indicaciones en un mapa | todo | Se presta a un juego de mapa (sección 14) | In Au | EC |
| A1.2.5.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A1.2.6 — Planes para el fin**
Objetivos: o1 puedo decir qué voy a hacer; o2 puedo invitar y aceptar o rechazar con sencillez; o3 puedo decir lo que tengo que hacer o puedo hacer.
Prerrequisitos: A1.2.5 (*ir*); A1.1.3 (días y horas).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.6.1 | Voy a… (GR) | *ir a* + infinitivo para planes | G14 | Requiere G10 | Le Es | OP |
| A1.2.6.2 | Tengo que, puedo, quiero (GR) | Perífrasis *tener que, poder, querer* + infinitivo | G23, G13 (*poder*) | — | Le Es | OP |
| A1.2.6.3 | ¿Vamos al cine? (PE) | Invitar, aceptar, rechazar (*¿te late?* etiquetado coloquial) | P09 (inicio), P10 [V] | — | Au Or Es | OP |
| A1.2.6.4 | Mensajes del grupo (CO) | Leer un chat donde amigos hacen planes | todo | — | Le | LG |
| A1.2.6.5 | El plan del sábado (ES) | Ponerse de acuerdo con un amigo por mensaje | todo | — | In Es | EC |
| A1.2.6.6 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A1.2.7 — El clima y la ropa**
Objetivos: o1 puedo hablar del clima; o2 puedo describir la ropa que llevo o quiero comprar; o3 entiendo un pronóstico sencillo.
Prerrequisitos: A1.1.4 (concordancia); G09 (*tener*).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.7.1 | Hace calor, llueve (PE) | Expresiones de clima con *hacer, estar, llover* | léxico; G13 (*hacer* como bloque) | — | Au Le Es | TS |
| A1.2.7.2 | Tengo frío (GR) | *tener* + sustantivo (*frío, calor, hambre, sed, sueño*) frente a *hace* | G09 | Error típico: *estoy frío* | Le Es | OP |
| A1.2.7.3 | La ropa (PE) | Prendas y colores con concordancia | léxico, G04 | Retoma colores de PA.1.8.5 | Au Le Es | TS |
| A1.2.7.4 | El pronóstico (CO) | Escuchar el clima de tres ciudades | todo | — | Au | AU |
| A1.2.7.5 | ¿Qué me pongo? (ES) | Elegir ropa para un viaje según el clima | todo | — | Es In | EC |
| A1.2.7.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A1.2.8 — Me siento mal**
Objetivos: o1 puedo decir qué me duele; o2 puedo pedir algo en la farmacia; o3 entiendo instrucciones sencillas de un medicamento.
Prerrequisitos: A1.2.4 (*gustar*, estructura de pronombre); A1.1.7 (*estar*).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.8.1 | El cuerpo (PE) | 12 partes del cuerpo | léxico | — | Au Le Es | TS |
| A1.2.8.2 | Me duele (GR) | *doler* como *gustar*: *me duele la cabeza, me duelen los pies* | G26 | Requiere G15 | Le Es | OP |
| A1.2.8.3 | Estoy enfermo (PE) | Síntomas (*tengo gripa, tos, fiebre*) | léxico; *gripa* (México) [V] | — | Au Le Es | TS |
| A1.2.8.4 | En la farmacia (CO) | Diálogo en la farmacia; leer una caja de medicina | todo | — | Au Le | AU, LG |
| A1.2.8.5 | Pedir ayuda (ES) | Explicar el malestar y pedir algo | todo | — | In | EC |
| A1.2.8.6 | Comprobación (CP) | o1–o3 | — | — | Au Le Es | AU, LG, OP |

**Unidad A1.2.9 — Comprobación de nivel A1**
Objetivos: el conjunto de objetivos de A1 en las cuatro habilidades y la interacción.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A1.2.9.1 | Un sábado en la ciudad (RI) | Lectura y escucha integradoras con todo A1 | conceptos vencidos | Sin contenido nuevo | Le Au | LG, AU |
| A1.2.9.2 | Escribirle a un amigo (RI) | Mensaje de 60–80 palabras: quién soy, qué hago, qué voy a hacer | todo A1 | — | Es | OP, JO |
| A1.2.9.3 | Un día completo (ES) | Escenario encadenado: comprar, pedir, preguntar el camino | todo A1 | — | In | EC |
| A1.2.9.4 | Comprobación de nivel A1 (CP) | Evidencia por habilidad | todo A1 | Cambia el nivel mostrado si hay evidencia (M2). Habilidades pueden quedar en niveles distintos | Au Le Es Or | AU, LG, OP, TS; oral como práctica (M6) |

### E. Vocabulario
- **Campos:** identidad y origen, familia, números y datos, descripción física y de carácter, casa, rutina y hora, estados de ánimo, comida, fonda y mercado, gustos y tiempo libre, ciudad y transporte, planes, clima y ropa, cuerpo y salud.
- **Clases de palabras:** sustantivos concretos, adjetivos frecuentes, verbos de alta frecuencia (regulares *-ar/-er/-ir* y *ser, estar, tener, ir, querer, poder, hacer*), adverbios básicos (*muy, también, tampoco, aquí, allá, hoy, mañana*), interrogativos, preposiciones de lugar, fórmulas.
- **Colocaciones y bloques:** *tener hambre, hacer calor, tomar el camión, dar vuelta, ¿me da…?, a las…*.
- **Mexicanismos frecuentes** (etiquetados): *jugo, carro, celular, camión, depa, recámara, refri, jitomate, elote, gripa, güero, chaparro, Oxxo, tianguis, fonda, comida corrida*.
- **Profundidad:** niveles 4–5 (recordar sin ayuda y usar correctamente) para el núcleo de cada unidad; niveles 1–3 para el vocabulario de exposición de los textos.
- **Mazos existentes** que alimentan A1 (sin renombrar): `basico-*` de temas cotidianos, `frases-soy`, `frases-estoy`, `frases-tengo-tengo-que`, `frases-quiero`, `frases-necesito`, `frases-me-gusta`, `frases-voy-a`, `frases-hay`, `frases-donde-esta`, `frases-pedir-en-un-restaurante`, `frases-de-compras`, `frases-preguntas-para-conocer-a-alguien`, `frases-mi-dia`, `frases-en-casa`, `frases-el-tiempo-y-el-clima`, `gramatica-el-y-la`, `gramatica-plurales`, `gramatica-concordancia`, `gramatica-presente-ar`, `gramatica-presente-er-ir`, `gramatica-ser-y-estar`, `gramatica-tener-e-ir`, `gramatica-no-y-preguntas`, `gramatica-mi-tu-su-este-ese`, `mercado`, `mexico`. La asignación tarjeta por tarjeta se hace en el ítem 10 (blueprint §14); las frases completas de *Primer paso* se usan como exposición hasta que su gramática se enseña (blueprint §3.5).

### F. Gramática
G01–G28 (sección 10.2). Orden: G05–G06 → G01–G03 → G18 → G21/G09 → G04 → G20/G07/G22 → G11/G16/G17 → G08 → G12/G13 → G19 → G15/G27 → G10/G24 → G14/G23 → G26. *Querer* y *poder* entran como irregulares frecuentes; el patrón de cambio de raíz se sistematiza en A2.

### G. Pronunciación y alfabetización
Consolidación de F01–F29 en palabras nuevas; entonación de preguntas (F28); tilde en interrogativos (F40); mayúsculas y minúsculas en nombres, días, meses y gentilicios (F41); números (F42). Puntos de pronunciación dentro de lecciones PE (diptongos en *agua, quiero, bueno*; *r/rr* en *carro, perro, rico*).

### H. Comprensión auditiva
Diálogos lentos y claros de 4–8 turnos; números, precios y horas; anuncios breves; vendedores (reconocimiento). Velocidad lenta disponible como ayuda.

### I. Expresión oral
Respuestas cortas sobre sí mismo, describir a alguien, pedir, comprar, preguntar el camino. Práctica sin dominio (M6).

### J. Comprensión lectora
Menús, letreros, formularios, anuncios de renta, perfiles, chats, prospectos sencillos. Textos graduados con 95 % de vocabulario conocido y glosas (M4).

### K. Expresión escrita
Formularios, mensajes de 20–80 palabras, perfiles, primeras entradas de Journal guiadas por pregunta.

### L. Conversación e interacción
Escenarios previsibles con objetivo concreto: presentarse, comprar, pedir, preguntar el camino, invitar, explicar un malestar. El interlocutor colabora (habla despacio, repite).

### M. Cultura y pragmática
*Tú/usted/ustedes* (P02); llamar al mesero o vendedor (P06); comida corrida y horarios de comida; mercado y tianguis; el camión, el metro y el Oxxo; dos apellidos; fiestas patrias como referencia; *mande*, *ahorita* (reconocimiento, P08); adjetivos de físico como *güero* o *gordito* y su carga social [V].

### N. Evaluación
Comprobación breve por unidad, comprobación de curso (A1.1.8.4) y de nivel (A1.2.9.4). Detalles en la sección 13.

### O. Conexión con A2
A2 amplía el presente (cambio de raíz, reflexivos), abre el pasado y los pronombres. Prerrequisitos que A2 da por hechos (con evidencia de etapa ≥3, regla de exigencia): G01–G12, G15, G16, G17, G20. Los temas vuelven en espiral: rutina (A1.1.6 → A2.1.1), familia (A1.1.2 → A2.1.5), salud (A1.2.8 → A2.3.4), compras (A1.2.3 → A2.3.1).

---
## 4. A2 — Vida cotidiana

### A. Propósito
Que el estudiante pueda **vivir el día a día en español**: hablar de su rutina, su familia, su fin de semana pasado y sus planes; resolver compras, transporte, citas y llamadas sencillas; leer mensajes y avisos cortos (blueprint §3.1). Es el nivel donde aparece el pasado y donde el estudiante pasa de frases hechas a oraciones propias.

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER [F] |
|---|---|---|
| Competencia comunicativa | Describir rutinas y personas cercanas; contar qué hizo y cómo era algo en el pasado; comparar; resolver compras, devoluciones, citas y trámites sencillos; dar instrucciones | Monólogo sostenido: describir experiencias; Transacciones |
| Vocabulario | Rutina y hogar, relaciones y celebraciones, viajes, infancia, trabajo y estudios básicos, servicios, citas, salud ampliada, tecnología cotidiana | Rango y control del vocabulario |
| Gramática | Presente con cambio de raíz, reflexivos, *estar* + gerundio, comparativos, pretérito regular e irregular, imperfecto (introducción), pronombres de objeto directo e indirecto, mandatos afirmativos, *por/para* básicos, indefinidos | Corrección gramatical |
| Pronunciación y alfabetización | Ritmo y enlace en frases frecuentes; entonación de mandatos y peticiones; tildes del pretérito (*habló/hablo*) como objetivo (M5) | Control fonológico y ortográfico |
| Comprensión auditiva | Entender lo esencial de conversaciones cotidianas a velocidad normal en temas conocidos; mensajes de voz; anuncios | Comprensión auditiva general; Escuchar avisos e instrucciones |
| Expresión oral | Contar el fin de semana; describir su rutina y su gente (práctica, M6) | Monólogo sostenido |
| Comprensión lectora | Mensajes personales, avisos, instrucciones, biografías breves, textos graduados de 200–400 palabras | Leer correspondencia; Leer para orientarse |
| Expresión escrita | Mensajes, notas, correos informales cortos, narración breve de un día pasado, entradas de Journal de un párrafo | Expresión escrita general; Correspondencia |
| Interacción | Conversaciones cotidianas breves; llamadas sencillas; resolver un problema en una tienda | Interacción oral general; Conversación |
| Cultura y pragmática | Llamadas (*¿Bueno?*), quinceañeras y celebraciones, *¿ya comiste?*, *ahorita*, citas y puntualidad, servicios (*la CFE*, el gas, la tintorería) [V] | Adecuación sociolingüística |

### C. Conocimientos previos
A1 con evidencia de etapa ≥3 en G01–G12, G15–G17, G20 (regla de exigencia). Las habilidades pueden llegar desiguales; el selector propone refuerzos de A1 cuando falta evidencia (blueprint §4.6).

### D. Cursos y unidades

#### Curso A2.1 «Mi rutina y mi gente» — el presente ampliado

**Unidad A2.1.1 — Mi rutina**
Objetivos: o1 puedo describir mi rutina con verbos reflexivos; o2 puedo decir con qué frecuencia hago algo; o3 entiendo la rutina de otra persona.
Prerrequisitos: A1.1.6.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.1.1.1 | Me levanto, me baño (PE) | 10 verbos de rutina reflexivos como palabras | léxico | — | Au Le Es | TS |
| A2.1.1.2 | Me, te, se (GR) | Verbos reflexivos en presente; posición del pronombre | G31 | Ejemplo primero | Le Es | OP, TS |
| A2.1.1.3 | Siempre, a veces, nunca (GR) | Frecuencia y adverbios en *-mente* | G46 | — | Le Es | OP |
| A2.1.1.4 | La rutina de una enfermera (CO) | Audio de 1 minuto a velocidad normal | todo | — | Au | AU |
| A2.1.1.5 | Mi semana (ES) | Comparar rutinas con un compañero | todo | Journal: «Un día normal» | In Es | EC, JO |
| A2.1.1.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A2.1.2 — Lo que puedo y quiero**
Objetivos: o1 uso verbos con cambio de raíz en presente; o2 puedo hablar de preferencias y capacidades; o3 puedo proponer y rechazar planes con razones simples.
Prerrequisitos: A1.2.1 (*querer*), A1.2.6 (*poder*).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.1.2.1 | e → ie (GR) | *pensar, empezar, preferir, entender*; sistematiza *querer* | G30 | Regla primero (patrón «bota») | Le Es | TS, OP |
| A2.1.2.2 | o → ue, u → ue (GR) | *poder, volver, dormir, costar, jugar* | G30 | — | Le Es | TS, OP |
| A2.1.2.3 | e → i (GR) | *pedir, servir, repetir, seguir* | G30 | — | Le Es | TS |
| A2.1.2.4 | Mezcla (RI) | Práctica intercalada de los tres patrones con verbos regulares | G11, G12, G30 | — | Es | TS, OP |
| A2.1.2.5 | ¿Prefieres cine o fútbol? (ES) | Negociar un plan con preferencias | G30, P09 | — | In | EC |
| A2.1.2.6 | Comprobación (CP) | o1–o3 | — | — | Le Es | TS, OP, LG |

**Unidad A2.1.3 — ¿Qué estás haciendo?**
Objetivos: o1 puedo decir lo que pasa en este momento; o2 puedo contestar y hacer una llamada sencilla; o3 entiendo un mensaje de voz corto.
Prerrequisitos: G07 (*estar*), G11–G12.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.1.3.1 | Estoy comiendo (GR) | *estar* + gerundio; gerundios irregulares frecuentes | G32 | — | Le Es | OP |
| A2.1.3.2 | ¿Bueno? (PE) | Fórmulas de teléfono en México (*¿Bueno?, ¿De parte de quién?, Ahorita no está*) | P07, P08 | *¿Bueno?* como uso mexicano [V] | Au Or | TS, DI |
| A2.1.3.3 | Un mensaje de voz (CO) | Entender un mensaje de voz real | todo | — | Au | AU, DI |
| A2.1.3.4 | Te marco (ES) | Llamada: preguntar por alguien y dejar recado | todo | Se retoma en A2.3.5 y en el recorrido profesional | In Au | EC |
| A2.1.3.5 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A2.1.4 — Comparar**
Objetivos: o1 puedo comparar personas, lugares y cosas; o2 puedo decir cuál es el mejor o el más…; o3 entiendo comparaciones en reseñas y anuncios.
Prerrequisitos: G04 (concordancia).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.1.4.1 | Más que, menos que (GR) | Comparativos de superioridad e inferioridad | G33 | — | Le Es | OP |
| A2.1.4.2 | Tan… como (GR) | Igualdad; *mejor, peor, mayor, menor* | G33 | — | Le Es | OP |
| A2.1.4.3 | El más barato (GR) | Superlativo relativo; *-ísimo* | G33 | — | Le Es | OP |
| A2.1.4.4 | Dos ciudades (CO) | Leer una comparación entre Guadalajara y Monterrey | todo | Referentes culturales [V] | Le | LG |
| A2.1.4.5 | ¿Cuál compro? (ES) | Elegir entre dos celulares comparándolos | todo | — | In Es | EC |
| A2.1.4.6 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A2.1.5 — Mi gente**
Objetivos: o1 puedo hablar de mis relaciones y de la gente que conozco; o2 distingo *saber* y *conocer*; o3 puedo felicitar e invitar a una celebración; o4 (curso) puedo usar el presente ampliado en una conversación sobre mi vida.
Prerrequisitos: A1.1.2.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.1.5.1 | Amigos, novios, compadres (PE) | Relaciones (*novio/a, pareja, compadre, comadre, vecino, compañero*) | léxico; *compadrazgo* como referente cultural [V] | — | Au Le Es | TS |
| A2.1.5.2 | Es mío (GR) | Posesivos tónicos | G34 | Requiere G18 | Le Es | OP |
| A2.1.5.3 | Sé y conozco (GR) | *saber* frente a *conocer*; *a* personal | G48 | Regla primero | Le Es | OP |
| A2.1.5.4 | La quinceañera (CO) | Leer una invitación y escuchar una conversación sobre la fiesta | P19 | — | Le Au | LG, AU |
| A2.1.5.5 | ¡Felicidades! (ES) | Felicitar, aceptar una invitación, preguntar detalles | P19, P09 | — | In Es | EC |
| A2.1.5.6 | Comprobación del curso A2.1 (CP) | Evidencia integrada del curso | todo A2.1 | Hito de curso (M2) | Au Le Es | AU, LG, OP |

#### Curso A2.2 «Lo que pasó» — el pasado

**Unidad A2.2.1 — ¿Ya comiste?**
Objetivos: o1 puedo contar acciones terminadas con verbos regulares; o2 uso marcadores de tiempo pasado; o3 entiendo preguntas mexicanas sobre el pasado reciente.
Prerrequisitos: G11, G12; F23 (tildes).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.2.1.1 | Ayer, anoche, la semana pasada (PE) | Marcadores de pasado | G39 | — | Au Le Es | TS |
| A2.2.1.2 | Hablé, comí, viví (GR) | Pretérito regular | G35 | Ejemplo primero | Le Es | TS, OP |
| A2.2.1.3 | Hablo o habló (SL) | La tilde distingue tiempo y persona (*hablo/habló, canto/cantó*) | F23, G35 | Tildes cuentan (M5) | Au Es | DI |
| A2.2.1.4 | ¿Ya comiste? (GR) | Pretérito con *ya / todavía no* para el pasado reciente (uso mexicano) | G35, G39 | Nota: en España se usaría el perfecto [V] | Le Es | OP |
| A2.2.1.5 | El fin de semana de Ana (CO) | Relato breve en pretérito | todo | — | Au Le | AU, LG |
| A2.2.1.6 | ¿Qué hiciste el sábado? (ES) | Contar y preguntar | todo | *hiciste* como bloque; *hacer* se estudia en A2.2.2 | In | EC |
| A2.2.1.7 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP, DI |

**Unidad A2.2.2 — Fui, hice, tuve**
Objetivos: o1 uso los pretéritos irregulares más frecuentes; o2 puedo contar un día especial; o3 distingo *fui* (ser) y *fui* (ir) por el contexto.
Prerrequisitos: A2.2.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.2.2.1 | Fui y fue (GR) | *ser* e *ir* en pretérito | G36 | — | Le Es | OP |
| A2.2.2.2 | Hice, tuve, estuve, pude (GR) | Raíces irregulares en *-u-* e *-i-* | G36 | Regla primero (agrupar por raíz) | Le Es | TS |
| A2.2.2.3 | Dije, vine, di, vi (GR) | Otros irregulares frecuentes | G36 | — | Le Es | TS |
| A2.2.2.4 | Mezcla (RI) | Intercalado regular e irregular | G35, G36 | — | Es | TS, OP |
| A2.2.2.5 | Un día especial (CO) | Relato de una boda | todo | — | Le Au | LG, AU |
| A2.2.2.6 | Cuéntame (ES) | Contar un día especial con preguntas del interlocutor | todo | Journal: «El mejor día del año» | In Es | EC, JO |
| A2.2.2.7 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A2.2.3 — De viaje**
Objetivos: o1 puedo contar un viaje; o2 uso pretéritos con cambio ortográfico y de raíz; o3 puedo decir cuánto tiempo hace que pasó algo.
Prerrequisitos: A2.2.2.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.2.3.1 | Viajar (PE) | Transporte, alojamiento, equipaje (*la central de autobuses, el boleto, la caseta*) | léxico [V] | — | Au Le Es | TS |
| A2.2.3.2 | Llegué, busqué, empecé (GR) | Cambios ortográficos *-car, -gar, -zar*; *leyó, oyó* | G37, F38 | — | Es | DI, TS |
| A2.2.3.3 | Pidió, durmió (GR) | Cambio de raíz en pretérito de verbos *-ir* | G37 | Requiere G30 | Le Es | TS |
| A2.2.3.4 | Hace dos años (GR) | *hace* + tiempo; *desde hace* | G40 | Retoma `frases-medio-hace` | Le Es | OP |
| A2.2.3.5 | Un blog de viaje (CO) | Leer una entrada sobre un viaje a Oaxaca | todo | — | Le | LG |
| A2.2.3.6 | Mi último viaje (ES) | Contar el viaje y responder preguntas | todo | — | In Es | EC, OP |
| A2.2.3.7 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A2.2.4 — Cuando era niño**
Objetivos: o1 puedo describir cómo era mi vida de niño; o2 puedo decir lo que hacía habitualmente en el pasado; o3 entiendo un recuerdo contado por otro.
Prerrequisitos: A2.2.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.2.4.1 | Mi infancia (PE) | Escuela, juegos, barrio (*la primaria, el recreo, la tiendita*) | léxico | — | Au Le Es | TS |
| A2.2.4.2 | Jugaba, vivía (GR) | Imperfecto regular para hábitos | G38 | Ejemplo primero; sin contraste aún | Le Es | TS, OP |
| A2.2.4.3 | Era, iba, veía (GR) | Los tres irregulares; describir personas y lugares del pasado | G38 | — | Le Es | OP |
| A2.2.4.4 | Recuerdos de mi abuela (CO) | Escuchar un recuerdo | todo | Exposición al contraste con el pretérito, sin exigirlo (se enseña en B1.1.1) | Au | AU |
| A2.2.4.5 | De niño yo… (ES) | Comparar infancias | todo; G33 | — | In Es | EC, JO |
| A2.2.4.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A2.2.5 — Vidas**
Objetivos: o1 puedo contar la vida de una persona con fechas; o2 uso perífrasis de inicio, fin y repetición; o3 (curso) puedo contar mi pasado con pretérito e imperfecto introductorio.
Prerrequisitos: A2.2.2, A2.2.4.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.2.5.1 | Nació en 1907 (PE) | Años, siglos, etapas de la vida | léxico; F42 (años) | — | Au Es | DI |
| A2.2.5.2 | Empezó a pintar (GR) | *empezar a, acabar de, volver a, dejar de* + infinitivo | G49 | — | Le Es | OP |
| A2.2.5.3 | Frida Kahlo (CO) | Biografía graduada | todo | Referente cultural | Le Au | LG, AU |
| A2.2.5.4 | Una persona importante (ES) | Escribir la biografía breve de alguien cercano | todo | — | Es | OP, JO |
| A2.2.5.5 | Comprobación del curso A2.2 (CP) | Evidencia integrada del pasado | todo A2.2 | Hito de curso | Au Le Es | AU, LG, OP |

#### Curso A2.3 «Resolver la vida diaria» — pronombres, mandatos y trámites

**Unidad A2.3.1 — Lo quiero, lo compro**
Objetivos: o1 uso pronombres de objeto directo para no repetir; o2 puedo cambiar o devolver algo en una tienda.
Prerrequisitos: A1.2.3; G05.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.1.1 | Lo, la, los, las (GR) | Pronombres de objeto directo; posición | G41 | Regla primero (orden distinto al inglés) | Le Es | TS, OP |
| A2.3.1.2 | Lo voy a comprar / voy a comprarlo (GR) | Posición con perífrasis y gerundio | G41, G14, G32 | — | Es | OP |
| A2.3.1.3 | El ticket y la garantía (PE) | Devoluciones (*cambiar, devolver, la talla, no me queda*) | léxico | *ticket* (México) [V] | Au Le Es | TS |
| A2.3.1.4 | Quiero devolverlo (ES) | Escenario de devolución | todo | — | In | EC |
| A2.3.1.5 | Comprobación (CP) | o1–o2 | — | — | Es | OP, TS |

**Unidad A2.3.2 — Le escribo, le doy**
Objetivos: o1 uso pronombres de objeto indirecto; o2 puedo hablar de regalos y favores; o3 uso *quedar, faltar, interesar* como *gustar*.
Prerrequisitos: A2.3.1; G15.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.2.1 | Me, te, le, nos, les (GR) | Objeto indirecto; *le* redundante (*le di el libro a Juan*) | G42 | — | Le Es | OP |
| A2.3.2.2 | Me queda grande, me falta… (GR) | Verbos como *gustar* | G42, G15 | Retoma `frases-medio-me-duele-me-falta-me-queda` | Le Es | OP |
| A2.3.2.3 | Para mí, conmigo (GR) | Preposición + pronombre | G50 | — | Es | TS |
| A2.3.2.4 | Regalos (CO) | Conversación sobre qué regalar | todo | — | Au | AU |
| A2.3.2.5 | El regalo de Mamá (ES) | Decidir un regalo y escribir la tarjeta | todo; P19 | — | In Es | EC, OP |
| A2.3.2.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A2.3.3 — Hazlo así**
Objetivos: o1 puedo dar instrucciones con mandatos afirmativos de *tú, usted, ustedes*; o2 puedo seguir y explicar una receta; o3 entiendo instrucciones escritas.
Prerrequisitos: A2.3.1 (pronombres); G28 (indicaciones como bloque).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.3.1 | Habla, come, escribe (GR) | Mandato afirmativo de *tú* regular e irregular (*ven, pon, haz, di, sal, ten, ve, sé*) | G43 | — | Le Es | TS |
| A2.3.3.2 | Siga, dé vuelta (GR) | Mandato de *usted* y *ustedes*; convierte en gramática las indicaciones de A1.2.5 | G43, G28 | — | Le Es | TS, OP |
| A2.3.3.3 | Dámelo, siéntese (GR) | Pronombres pegados y tilde | G43, G41, F23 | Tildes cuentan (M5) | Es | TS, DI |
| A2.3.3.4 | Chilaquiles verdes (CO) | Receta en video o texto | todo | — | Au Le | AU, LG |
| A2.3.3.5 | Tu receta (ES) | Explicar a alguien cómo preparar algo | todo | Journal: «Mi receta favorita» | Es In | OP, JO |
| A2.3.3.6 | Comprobación (CP) | o1–o3 | — | — | Le Es | LG, OP |

**Unidad A2.3.4 — Citas y trámites**
Objetivos: o1 puedo pedir una cita y resolver un trámite sencillo; o2 uso *por* y *para* en sus usos básicos; o3 uso *algo, nada, alguien, nadie*.
Prerrequisitos: A1.2.8 (salud); A2.1.3 (teléfono).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.4.1 | Servicios (PE) | Doctor, dentista, banco, tintorería, la luz, el gas | léxico [V] | — | Au Le Es | TS |
| A2.3.4.2 | Por y para (GR) | Finalidad, destino, plazo (*para*); causa, medio, intercambio, lugar aproximado (*por*) | G44 | Regla primero; solo usos básicos. Se amplía en B1 | Le Es | OP |
| A2.3.4.3 | Algo, nada, nadie (GR) | Indefinidos y doble negación | G45 | Contraste con el inglés | Le Es | OP |
| A2.3.4.4 | Llamar al consultorio (CO) | Escuchar una llamada para pedir cita | todo | — | Au | AU |
| A2.3.4.5 | Pedir cita (ES) | Pedir, cambiar o cancelar una cita | todo; P08 (*ahorita*) | — | In | EC |
| A2.3.4.6 | Comprobación (CP) | o1–o3 | — | — | Au Es | AU, OP |

**Unidad A2.3.5 — Avisos, mensajes y recados**
Objetivos: o1 entiendo avisos públicos y mensajes cortos; o2 puedo escribir un recado o un mensaje claro; o3 (curso) puedo resolver situaciones prácticas por escrito y por teléfono.
Prerrequisitos: A2.3.3, A2.3.4.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.5.1 | Se renta, se vende (CO) | Leer avisos con *se* como bloque | G47 (reconocimiento) | La gramática del *se* llega en B2.3.2 | Le | LG |
| A2.3.5.2 | Avisos del edificio (CO) | Leer avisos de la administración y del metro | todo | — | Le | LG |
| A2.3.5.3 | Un recado (ES) | Escribir un recado para un compañero de casa | G43, G41 | — | Es | OP |
| A2.3.5.4 | Mensajes de WhatsApp (CO) | Entender abreviaturas frecuentes (*q, xq, tqm*) [V] | léxico (reconocimiento) | Registro informal escrito | Le | LG |
| A2.3.5.5 | Comprobación del curso A2.3 (CP) | Evidencia integrada del curso | todo A2.3 | Hito de curso | Au Le Es | AU, LG, OP |

**Unidad A2.3.6 — Comprobación de nivel A2**

| ID | Lección (perfil) | Objetivo principal | Conceptos | Previo / relación | Hab. | Evidencia |
|---|---|---|---|---|---|---|
| A2.3.6.1 | Una semana complicada (RI) | Lectura y escucha integradoras de todo A2 | conceptos vencidos | Sin contenido nuevo | Le Au | LG, AU |
| A2.3.6.2 | Cuéntale a tu amiga (RI) | Correo informal de 100–150 palabras sobre lo que pasó y lo que vas a hacer | todo A2 | — | Es | OP, JO |
| A2.3.6.3 | Resolver un problema (ES) | Escenario encadenado: llamada, tienda, cita | todo A2 | — | In | EC |
| A2.3.6.4 | Comprobación de nivel A2 (CP) | Evidencia por habilidad | todo A2 | Cambia el nivel mostrado con evidencia (M2) | Au Le Es Or | AU, LG, OP, TS; oral como práctica (M6) |

### E. Vocabulario
- **Campos nuevos:** rutina y cuidado personal, relaciones y celebraciones, tecnología cotidiana, viajes y transporte interurbano, infancia y escuela, etapas de la vida, compras y devoluciones, regalos, cocina y recetas, servicios y trámites, avisos y mensajes.
- **Clases de palabras:** verbos reflexivos y de cambio de raíz, adverbios de frecuencia y en *-mente*, marcadores temporales, indefinidos, conectores simples (*y, pero, porque, entonces, después, luego*).
- **Colocaciones:** *hacer una cita, pedir prestado, dar las gracias, tomar una decisión, hacer la maleta, sacar copias*.
- **Mexicanismos y registro:** *¿Bueno?, ahorita, compadre, la tiendita, la caseta, el ticket, padrísimo, ¿neta?* (coloquial, reconocimiento).
- **Profundidad:** niveles 4–5 para el núcleo; nivel 6 (combinar con naturalidad) empieza en colocaciones frecuentes.
- **Mazos existentes:** `frases-medio-el-preterito`, `frases-medio-el-imperfecto`, `frases-medio-estaba-ando`, `frases-medio-verbos-reflexivos`, `frases-medio-pronombres-de-objeto`, `frases-medio-me-duele-me-falta-me-queda`, `frases-medio-mandatos`, `frases-medio-por-y-para`, `frases-medio-hace`, `frases-medio-comparar`, `frases-medio-diligencias-y-servicios`, `frases-ayer`, `frases-ya-todavia`, `frases-por-telefono-y-mensajes`, `frases-voy-vengo`, `frases-puedo-puedes`, mazos `medio-*` y `basico-*` temáticos.

### F. Gramática
G30–G50 (sección 10.2). El imperfecto entra solo como hábito y descripción; el contraste con el pretérito es objetivo de B1.

### G. Pronunciación y alfabetización
Tilde como marca de tiempo y persona (F23, M5); tilde en mandatos con pronombre; ortografía del pretérito (*-qué, -gué, -cé*, F38); ritmo y enlace en frases frecuentes (F29, F30); entonación de mandatos y peticiones corteses (F28).

### H. Comprensión auditiva
Conversaciones de 1–2 minutos a velocidad normal en temas conocidos, mensajes de voz, llamadas, recetas en video, avisos grabados. La velocidad lenta sigue disponible como ayuda.

### I. Expresión oral
Contar el fin de semana, describir la infancia, dar instrucciones, llamar por teléfono. Práctica sin dominio (M6).

### J. Comprensión lectora
Mensajes, avisos, recetas, biografías, entradas de blog; textos graduados de 200–400 palabras con 95 % de cobertura y glosas (M4).

### K. Expresión escrita
Mensajes, recados, correos informales, narración de un día pasado, receta, biografía breve; Journal con un párrafo.

### L. Conversación e interacción
Conversaciones cotidianas con preguntas del interlocutor; llamadas; resolver un problema en una tienda o al pedir una cita. El interlocutor colabora menos que en A1.

### M. Cultura y pragmática
*¿Bueno?* al teléfono; *¿Ya comiste?* como saludo afectuoso; quinceañeras, cumpleaños con *Las mañanitas*, compadrazgo; puntualidad y *ahorita* (P08); trámites y servicios mexicanos; abreviaturas en mensajes; *hasta* en el centro de México (*abre hasta las 10* = abre a las 10) como reconocimiento [V].

### N. Evaluación
Comprobación por unidad, comprobaciones de curso (A2.1.5.6, A2.2.5.5, A2.3.5.5) y de nivel (A2.3.6.4).

### O. Conexión con B1
B1 empieza por el contraste pretérito/imperfecto (B1.1.1), que necesita G35–G38 en etapa ≥3. Los pronombres (G41–G42) se combinan en pronombres dobles (B1.3.4). Los mandatos afirmativos se completan con los negativos (B1.3.4), que dependen del subjuntivo presente (B1.3.1). *Por/para* se amplía. Los temas vuelven: viajes (A2.2.3 → B1.1.1), infancia (A2.2.4 → B1.1.2), citas y trámites (A2.3.4 → B1.3.5).

---
## Formato de B1 a C2

Desde B1 cada unidad lista sus objetivos, sus prerrequisitos y la secuencia de lecciones con perfil, objetivo, conceptos, habilidades y evidencia. Se aplica la regla por defecto de la sección 1.4 para conocimientos previos y relación entre lecciones. El blueprint curricular especializado de cada fase completará cada lección con el mismo detalle que A1–A2 (sección 17).

Desde B1 **las comprobaciones pesan más por objetivo que por concepto**: los objetivos abiertos («puedo argumentar…») se evalúan con rúbricas (RB, M3) y quedan «sin evaluar» hasta que la rúbrica exista.

## 5. B1 — Independencia

### A. Propósito
Que el estudiante pueda **comunicarse sin preparación en temas conocidos**: mantener una conversación, contar una historia en pasado con orden y contexto, explicar planes, opiniones y razones, y resolver la mayoría de situaciones de viaje y de la vida diaria en México (blueprint §3.1). Es el paso de «sobrevivir» a «desenvolverse».

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER [F] |
|---|---|---|
| Competencia comunicativa | Narrar experiencias y anécdotas; describir cambios entre antes y ahora; hablar de experiencias vividas; predecir y planear; aconsejar; opinar con razones; expresar deseos y emociones sobre lo que hacen otros | Monólogo sostenido: describir experiencias; Argumentar (nivel inicial); Conversación |
| Vocabulario | Vida personal y laboral, estudios, noticias locales, salud y trámites, sentimientos, medio ambiente básico; marcadores narrativos; primeras expresiones idiomáticas frecuentes | Rango del vocabulario; Control del vocabulario |
| Gramática | Pretérito/imperfecto, *soler*, pretérito perfecto, pluscuamperfecto (reconocimiento), futuro, condicional, *si* + presente, subjuntivo presente con deseos, consejos y emociones, mandatos negativos, pronombres dobles, relativos, conectores | Corrección gramatical |
| Pronunciación y alfabetización | Entonación narrativa; enlace y ritmo en habla espontánea; reconocer reducciones frecuentes (F32); puntuación del diálogo y del párrafo (F39) | Control fonológico; Control ortográfico |
| Comprensión auditiva | Entender lo esencial de conversaciones y relatos a velocidad natural; programas de radio o pódcast sobre temas conocidos; varios hablantes | Comprensión auditiva general; Escuchar medios |
| Expresión oral | Contar una historia, explicar un plan, dar una opinión con razones (práctica, M6) | Monólogo sostenido |
| Comprensión lectora | Artículos sencillos, relatos, correos, opiniones en foros; textos semiauténticos de 400–800 palabras | Comprensión de lectura general |
| Expresión escrita | Narraciones de varios párrafos, correos personales, opiniones breves con razones, solicitudes sencillas | Escritura creativa; Informes y ensayos (inicial) |
| Interacción | Conversación sin preparar en temas conocidos; resolver malentendidos; reaccionar a lo que otros cuentan | Conversación; Interacción oral general |
| Cultura y pragmática | Reaccionar a relatos (*¡No manches!, ¡No me digas!, ¡Qué onda con…!*) con etiqueta de registro; atenuar consejos; *usted* y *tú* en el trabajo; trámites mexicanos; noticias locales | Adecuación sociolingüística; Flexibilidad |

### C. Conocimientos previos
A2 con evidencia de etapa ≥3 en G35–G38, G41–G43 y G30.

### D. Cursos y unidades

#### Curso B1.1 «Contar historias»

**Unidad B1.1.1 — Te cuento lo que pasó** (ejemplo de la Tarjeta 03 §6.2, que fija su desarrollo)
Objetivos: o1 puedo contar una experiencia pasada con acciones y contexto; o2 entiendo relatos de otros a velocidad natural; o3 uso marcadores narrativos. Prerrequisitos: A2.2 completo.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.1.1.1 | El viaje a Oaxaca (CO) | Entender un relato a velocidad natural | G35–G38 (exposición del contraste) | Au | AU |
| B1.1.1.2 | Escena o acción (GR) | Notar y explicar el contraste pretérito/imperfecto | G51 | Le Es | CC, TS |
| B1.1.1.3 | ¿Escena o acción? (GR) | Procesar el contraste sin producir, luego conjugar | G51 | Au Es | TS (intercalada) |
| B1.1.1.4 | De repente, mientras (PE) | Marcadores narrativos | léxico (*de repente, mientras, al final, resulta que*) | Le Es | OP |
| B1.1.1.5 | Mi viaje (ES) | Escribir un párrafo y contarlo con reacciones del interlocutor | G51, P10 | Es In | OP, EC, JO |
| B1.1.1.6 | Comprobación (CP) | o1–o3 | — | Au Es | AU, OP |

**Unidad B1.1.2 — Antes y ahora**
Objetivos: o1 puedo describir cambios en mi vida y en mi ciudad; o2 uso *soler*, *ya no*, *todavía*. Prerrequisitos: B1.1.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.1.2.1 | Solía ir al mercado (GR) | *soler* en presente e imperfecto | G52 | Le Es | OP |
| B1.1.2.2 | Ya no, todavía (GR) | Cambio y continuidad | G52, G39 | Le Es | OP |
| B1.1.2.3 | La ciudad que cambió (CO) | Crónica sobre una colonia de la CDMX | todo | Le Au | LG, AU |
| B1.1.2.4 | Antes y ahora (ES) | Comparar la vida de antes y de hoy | G51, G52, G33 | Es In | OP, EC |
| B1.1.2.5 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B1.1.3 — Lo que he vivido**
Objetivos: o1 puedo hablar de experiencias de vida con el pretérito perfecto; o2 sé cuándo en México se prefiere el pretérito. Prerrequisitos: B1.1.1; G36 (participios irregulares se enseñan aquí).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.1.3.1 | He comido, he visto (GR) | Formación; participios irregulares | G53 | Le Es | TS |
| B1.1.3.2 | ¿Alguna vez has…? (GR) | Experiencias y *hasta ahora* frente al pretérito para hechos concretos | G53, G35 | Le Es | OP (intercalada) |
| B1.1.3.3 | México y España (CO) | Notar que en México *hoy comí* es normal y en España *hoy he comido* [V] | G53, variación | Au Le | CC, AU |
| B1.1.3.4 | Nunca he… (ES) | Juego conversacional de experiencias | G53 | In | EC |
| B1.1.3.5 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B1.1.4 — ¡No me digas!**
Objetivos: o1 puedo contar una anécdota y reaccionar a la de otro; o2 uso *se me olvidó, se me cayó*; o3 reconozco el registro de las reacciones coloquiales. Prerrequisitos: B1.1.1; G42.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.1.4.1 | Se me olvidó (GR) | *se* accidental | G69 | Le Es | OP |
| B1.1.4.2 | ¡No manches! (PE) | Reacciones de sorpresa, empatía y duda con su registro | P10 [V] | Au Le | TM, CC |
| B1.1.4.3 | Anécdotas (CO) | Escuchar tres anécdotas con reducciones del habla | F32 (reconocimiento) | Au | AU |
| B1.1.4.4 | Te va a dar risa (ES) | Contar una anécdota y reaccionar | todo | In | EC |
| B1.1.4.5 | Comprobación (CP) | o1–o3 | — | Au Es | AU, OP |

**Unidad B1.1.5 — Noticias de la colonia**
Objetivos: o1 entiendo noticias locales con pasados anteriores a otros (*ya había…*); o2 puedo resumir lo que pasó; o3 (curso) puedo narrar con los pasados de B1. Prerrequisitos: B1.1.1–B1.1.3.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.1.5.1 | Cuando llegó, ya se había ido (CO) | Reconocer el pluscuamperfecto en relatos (K7) | G54 (reconocimiento) | Le Au | LG, AU |
| B1.1.5.2 | La noticia (CO) | Nota periodística local graduada | todo | Le | LG |
| B1.1.5.3 | Resumir (ES) | Resumir una noticia para un amigo | G51 | Es | OP |
| B1.1.5.4 | Comprobación del curso B1.1 (CP) | Narración evaluada con rúbrica | todo B1.1 | Au Le Es | AU, LG, OP, RB |

#### Curso B1.2 «Planes, opiniones y razones»

**Unidad B1.2.1 — Lo que vendrá**
Objetivos: o1 puedo hacer predicciones y planes con el futuro; o2 expreso probabilidad en el presente (*¿Dónde estará?*). Prerrequisitos: G14.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.2.1.1 | Será, tendrá, podrá (GR) | Futuro regular e irregular | G55 | Le Es | TS |
| B1.2.1.2 | ¿Ir a o futuro? (GR) | Uso en México: *ir a* para planes, futuro para predicción y probabilidad | G55, G14 | Le Es | OP |
| B1.2.1.3 | ¿Dónde estará? (GR) | Futuro de probabilidad | G55 | Le Es | OP |
| B1.2.1.4 | El horóscopo y el pronóstico (CO) | Textos con predicción | todo | Le Au | LG, AU |
| B1.2.1.5 | En diez años (ES) | Escribir y comentar planes de vida | todo | Es In | OP, JO |
| B1.2.1.6 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B1.2.2 — Yo que tú**
Objetivos: o1 puedo dar consejos y pedir con cortesía con el condicional; o2 puedo hablar de condiciones reales con *si*. Prerrequisitos: B1.2.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.2.2.1 | Sería, tendría (GR) | Condicional simple; explica el *quisiera* de A1 | G56 | Le Es | TS |
| B1.2.2.2 | Yo que tú… (GR) | Consejo y cortesía | G56, P12 | Le Es | OP |
| B1.2.2.3 | Si llueve, no vamos (GR) | *si* + presente + presente/futuro/mandato | G57 | Le Es | OP |
| B1.2.2.4 | El consultorio sentimental (CO) | Carta y respuesta de consejo | todo | Le | LG |
| B1.2.2.5 | ¿Qué hago? (ES) | Aconsejar a un amigo | todo | In | EC |
| B1.2.2.6 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B1.2.3 — Creo que…**
Objetivos: o1 puedo dar mi opinión con razones; o2 uso conectores de causa, consecuencia y contraste; o3 entiendo opiniones en un foro. Prerrequisitos: A2.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.2.3.1 | Creo que, me parece que (GR) | Opinión con indicativo; *no creo que* solo como reconocimiento (su producción llega en B2.1.5) | G67 | Le Es | OP |
| B1.2.3.2 | Porque, como, así que (GR) | Conectores de causa y consecuencia | G65 | Le Es | OP |
| B1.2.3.3 | Pero, sin embargo, aunque (GR) | Contraste con indicativo | G65 | Le Es | OP |
| B1.2.3.4 | Un foro (CO) | Opiniones sobre el tráfico en la ciudad | todo; P12 | Le | LG |
| B1.2.3.5 | Mi opinión (ES) | Escribir y defender una opinión breve | todo | Es In | OP, EC |
| B1.2.3.6 | Comprobación (CP) | o1–o3 | — | Le Es | LG, OP, RB |

**Unidad B1.2.4 — El lugar donde vivo**
Objetivos: o1 uso oraciones de relativo para describir y definir; o2 puedo recomendar un lugar con detalles. Prerrequisitos: G04, G06.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.2.4.1 | Que, donde, quien (GR) | Relativos con indicativo | G64 | Le Es | OP |
| B1.2.4.2 | Es una cosa que sirve para… (PE) | Definir y parafrasear (estrategia de compensación) | G64 | Es Or | OP |
| B1.2.4.3 | Reseñas (CO) | Reseñas de restaurantes y lugares | todo | Le | LG |
| B1.2.4.4 | Te recomiendo un lugar (ES) | Recomendar con razones | todo | Es In | OP, EC |
| B1.2.4.5 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B1.2.5 — Trabajo y estudios**
Objetivos: o1 puedo hablar de mi formación, mi trabajo y mis metas; o2 puedo responder preguntas en una entrevista sencilla; o3 (curso) puedo planear, opinar y aconsejar. Prerrequisitos: B1.2.1–B1.2.3.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.2.5.1 | Mi trabajo (PE) | Profesiones, tareas, horarios, *chamba* (coloquial) [V] | léxico | Au Le Es | TS |
| B1.2.5.2 | El currículum (CO) | Leer una oferta y un CV | todo | Le | LG |
| B1.2.5.3 | La entrevista (ES) | Entrevista de trabajo con *usted* | P02, P18 | In | EC |
| B1.2.5.4 | Comprobación del curso B1.2 (CP) | Evidencia integrada con rúbrica | todo B1.2 | Au Le Es | AU, LG, OP, RB |

#### Curso B1.3 «Deseos, consejos y emociones»

**Unidad B1.3.1 — Ojalá**
Objetivos: o1 formo el presente de subjuntivo; o2 expreso deseos para mí y para otros. Prerrequisitos: G11–G13, G30 (el subjuntivo se forma desde la 1.ª persona del presente).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.1.1 | Hable, coma, viva (GR) | Formación regular desde *yo* | G58 | Le Es | TS |
| B1.3.1.2 | Tenga, vaya, sea (GR) | Irregulares | G58 | Le Es | TS |
| B1.3.1.3 | Ojalá que… (GR) | Deseos con *ojalá* y *espero que*; *que* + subjuntivo en despedidas (*que te vaya bien*) | G59 | Le Es | OP |
| B1.3.1.4 | Quiero que vengas (GR) | Cambio de sujeto: infinitivo frente a subjuntivo | G59 | Le Es | OP (intercalada) |
| B1.3.1.5 | Buenos deseos (ES) | Escribir tarjetas y mensajes de buenos deseos | G59, P19 | Es | OP, JO |
| B1.3.1.6 | Comprobación (CP) | o1–o2 | — | Es | TS, OP |

**Unidad B1.3.2 — Te recomiendo que**
Objetivos: o1 doy consejos y recomendaciones con subjuntivo; o2 entiendo recomendaciones oficiales. Prerrequisitos: B1.3.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.2.1 | Te recomiendo que, es importante que (GR) | Influencia y valoración | G60 | Le Es | OP |
| B1.3.2.2 | Recomendaciones de salud (CO) | Folleto del centro de salud | todo | Le | LG |
| B1.3.2.3 | Consejos para el recién llegado (ES) | Aconsejar a alguien que se muda a tu ciudad | G60, G56 | Es In | OP, EC |
| B1.3.2.4 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B1.3.3 — Me alegra que**
Objetivos: o1 expreso emociones sobre lo que hacen o les pasa a otros; o2 reacciono con empatía. Prerrequisitos: B1.3.1; G42.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.3.1 | Sentimientos (PE) | Vocabulario emocional matizado | léxico | Au Le Es | TS |
| B1.3.3.2 | Me molesta que (GR) | Emoción + subjuntivo | G61 | Le Es | OP |
| B1.3.3.3 | Mensajes de un chat familiar (CO) | Noticias y reacciones | todo | Le | LG |
| B1.3.3.4 | ¡Qué bueno que…! (ES) | Reaccionar a noticias buenas y malas | G61, P19 | In | EC |
| B1.3.3.5 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B1.3.4 — No lo hagas**
Objetivos: o1 doy mandatos negativos; o2 uso dos pronombres juntos (*se lo, me la*). Prerrequisitos: B1.3.1; G41–G43.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.4.1 | No hables, no comas (GR) | Mandatos negativos de *tú, usted, ustedes* | G62 | Le Es | TS |
| B1.3.4.2 | Se lo doy (GR) | Pronombres dobles; *le → se* | G63 | Le Es | TS, OP |
| B1.3.4.3 | Dáselo, no se lo des (GR) | Posición y tilde en mandatos | G62, G63, F23 | Es | TS (M5) |
| B1.3.4.4 | Reglas de la casa (ES) | Explicar reglas a un huésped | todo | Es In | OP, EC |
| B1.3.4.5 | Comprobación (CP) | o1–o2 | — | Es | TS, OP |

**Unidad B1.3.5 — Trámites y consultas**
Objetivos: o1 puedo explicar un problema y entender instrucciones de un médico o de una oficina; o2 transmito lo que alguien dice (*dice que…*); o3 (curso) uso el subjuntivo de B1 en situaciones prácticas. Prerrequisitos: A2.3.4; B1.3.2.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.5.1 | En el médico (CO) | Consulta médica a velocidad natural | léxico de salud; G60 | Au | AU |
| B1.3.5.2 | Dice que… (GR) | Estilo indirecto en presente | G66 | Le Es | OP |
| B1.3.5.3 | La oficina de gobierno (CO) | Requisitos para un trámite (pasaporte, INE como referente) [V] | todo | Le | LG |
| B1.3.5.4 | Explicar el problema (ES) | Escenario con complicación (falta un documento) | todo | In | EC |
| B1.3.5.5 | Comprobación del curso B1.3 (CP) | Evidencia integrada | todo B1.3 | Au Le Es | AU, LG, OP |

**Unidad B1.3.6 — Comprobación de nivel B1**

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B1.3.6.1 | Un mes en Guadalajara (RI) | Lectura y escucha integradoras | conceptos vencidos | Le Au | LG, AU |
| B1.3.6.2 | Un correo largo (RI) | Correo de 200–250 palabras: contar, opinar, pedir consejo | todo B1 | Es | OP, RB |
| B1.3.6.3 | Conversación sin guion (ES) | Escenario abierto con complicaciones | todo B1 | In | EC, RB |
| B1.3.6.4 | Comprobación de nivel B1 (CP) | Evidencia por habilidad | todo B1 | Au Le Es Or | AU, LG, OP, RB; oral como práctica (M6) |

### E. Vocabulario
Campos: experiencias y viajes, cambios personales y urbanos, anécdotas, noticias locales, futuro y planes de vida, consejos, opiniones, vivienda y barrio, trabajo y estudios, emociones, salud y trámites. Marcadores narrativos y conectores; primeras expresiones idiomáticas frecuentes (*echarle ganas, estar en las nubes, no tener pelos en la lengua*) con etiqueta. Profundidad: nivel 6 (combinar con naturalidad) para colocaciones frecuentes; nivel 7 (varios significados) para verbos de alta frecuencia (*quedar, pasar, llevar, echar*). Mazos existentes: `frases-medio-preterito-o-imperfecto`, `frases-medio-el-futuro`, `frases-medio-dar-tu-opinion`, `frases-medio-contar-lo-que-paso`, `frases-medio-sentimientos`, `frases-medio-en-el-medico`, `frases-medio-hacer-planes-y-quedar`, `frases-medio-de-viaje`, `frases-avanzado-quiero-que`, `frases-avanzado-me-alegra-que`, `frases-avanzado-es-importante-que`, `frases-avanzado-ojala`, `frases-avanzado-donde-estara`, `frases-conectar-ideas`, `frases-sentimientos-y-reacciones`, `frases-problemas-y-emergencias`.

### F. Gramática
G51–G69 (sección 10.2), con pluscuamperfecto (G54) solo en reconocimiento (K7).

### G. Pronunciación y alfabetización
Reducciones del habla natural en reconocimiento (F32); entonación narrativa y de sorpresa (F28); puntuación del diálogo y del párrafo (F39); ortografía de dudas frecuentes en escritura propia (F38).

### H–L. Habilidades e interacción
- **Comprensión auditiva:** relatos y conversaciones a velocidad natural, pódcast y radio sobre temas conocidos, consultas médicas, varios hablantes; acentos de otras regiones de México en reconocimiento con etiqueta (F34) [V].
- **Expresión oral:** narrar, opinar, aconsejar, explicar un problema (práctica, M6).
- **Comprensión lectora:** crónicas, reseñas, foros, folletos, notas periodísticas graduadas o semiauténticas; lectura amplia opcional con 98 % de cobertura (M4).
- **Expresión escrita:** narraciones, opiniones, correos personales, mensajes de buenos deseos; Journal de varios párrafos.
- **Conversación:** sin preparación en temas conocidos, con malentendidos y complicaciones; reaccionar y mantener la conversación.

### M. Cultura y pragmática
Reacciones coloquiales etiquetadas (P10); atenuar consejos y opiniones (P12); *usted* en la entrevista de trabajo (P18); trámites y documentos mexicanos; uso mexicano del pretérito frente al perfecto [V].

### N. Evaluación
Comprobaciones de unidad, de curso (B1.1.5.4, B1.2.5.4, B1.3.5.5) y de nivel (B1.3.6.4), con rúbricas para narrar y opinar (M3).

### O. Conexión con B2
B2 extiende el subjuntivo a cláusulas (G70–G74) y al imperfecto (G75), lo que exige G58 en etapa ≥3. La opinión negada (*no creo que*) pasa a producción. El pluscuamperfecto pasa de reconocimiento a producción (G78). Los temas vuelven: noticias (B1.1.5 → B2.3.4), trabajo (B1.2.5 → B2.3.3 y recorrido profesional), consejos (B1.3.2 → B2.1).

---

## 6. B2 — Confianza

### A. Propósito
Que el estudiante pueda **usar el español con confianza en situaciones exigentes**: seguir habla a velocidad natural y la televisión, defender un punto de vista, manejar conversaciones de trabajo, quejas y negociaciones, leer artículos y escribir correos claros (blueprint §3.1).

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER [F] |
|---|---|---|
| Competencia comunicativa | Argumentar a favor y en contra; plantear hipótesis presentes y pasadas; transmitir lo que otros dijeron; quejarse y negociar; escribir correos formales | Argumentar; Negociar; Correspondencia formal |
| Vocabulario | Sociedad, medios, trabajo, medio ambiente, tecnología, consumo, derechos; vocabulario abstracto; expresiones idiomáticas frecuentes; registro formal | Rango y control del vocabulario |
| Gramática | Subjuntivo en cláusulas finales, temporales, concesivas y relativas; duda; imperfecto de subjuntivo; *si* irreal; correlación de tiempos; tiempos compuestos; estilo indirecto; *se* impersonal y pasivo; relativos complejos | Corrección gramatical |
| Pronunciación y alfabetización | Comprender habla rápida con reducciones; entonación para argumentar y matizar; ortografía y puntuación de textos formales (M5) | Control fonológico; Control ortográfico |
| Comprensión auditiva | Televisión, noticias, entrevistas, debates a velocidad natural; acentos de otros países (reconocimiento) | Comprensión auditiva general; Ver televisión |
| Expresión oral | Exponer y defender un punto de vista (práctica, M6) | Monólogo sostenido: argumentar |
| Comprensión lectora | Artículos de opinión y de prensa, informes breves, cartas formales; textos auténticos con apoyo mínimo | Leer para informarse y argumentar |
| Expresión escrita | Correos formales, quejas, textos argumentativos de 250–400 palabras, resúmenes | Informes y ensayos; Correspondencia |
| Interacción | Debates, negociaciones, quejas, reuniones | Discusión informal y formal; Negociar |
| Cultura y pragmática | Registro formal escrito; cortesía en quejas; medios mexicanos; variedades del español en reconocimiento (*vosotros*, *vos*) | Adecuación sociolingüística |

### C. Conocimientos previos
B1 con evidencia de etapa ≥3 en G51, G53, G55–G60, G62–G65.

### D. Cursos y unidades

#### Curso B2.1 «Argumentar y convencer»

**Unidad B2.1.1 — Para que**
Objetivos: o1 expreso finalidad con *para* + infinitivo y *para que* + subjuntivo; o2 explico el propósito de una propuesta. Prerrequisitos: G58, G44.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.1.1 | Para que (GR) | Finalidad con cambio de sujeto | G70 | Le Es | OP |
| B2.1.1.2 | Una propuesta vecinal (CO) | Leer una propuesta para el barrio | todo | Le | LG |
| B2.1.1.3 | Mi propuesta (ES) | Proponer una mejora y justificarla | G70, G65 | Es | OP |
| B2.1.1.4 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B2.1.2 — Cuando llegues**
Objetivos: o1 uso el subjuntivo en cláusulas temporales con futuro; o2 distingo hábito (indicativo) de futuro (subjuntivo). Prerrequisitos: G58, G55.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.2.1 | Cuando, en cuanto, hasta que (GR) | Subjuntivo para lo no ocurrido | G71 | Le Es | OP |
| B2.1.2.2 | Cuando llego / cuando llegue (GR) | Contraste intercalado | G71 | Le Es | OP (intercalada) |
| B2.1.2.3 | Antes de que (GR) | Conjunciones que siempre piden subjuntivo | G71 | Le Es | TS |
| B2.1.2.4 | Planes condicionados (ES) | Negociar un calendario de mudanza | todo | In | EC |
| B2.1.2.5 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B2.1.3 — Aunque**
Objetivos: o1 concedo y contraargumento con *aunque* + indicativo o subjuntivo; o2 uso conectores concesivos. Prerrequisitos: B2.1.2; G65.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.3.1 | Aunque llueve / aunque llueva (GR) | Hecho conocido frente a posibilidad o hecho no relevante | G72 | Le Es | OP |
| B2.1.3.2 | A pesar de, si bien (PE) | Conectores concesivos | G72, G85 | Le Es | OP |
| B2.1.3.3 | Sí, pero… (ES) | Conceder y contraargumentar | todo | In Es | EC |
| B2.1.3.4 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B2.1.4 — Busco a alguien que**
Objetivos: o1 describo personas y cosas desconocidas o inexistentes con subjuntivo; o2 escribo un anuncio de búsqueda. Prerrequisitos: G64, G58.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.4.1 | Busco un depa que tenga (GR) | Relativo con antecedente desconocido | G73 | Le Es | OP |
| B2.1.4.2 | No hay nadie que (GR) | Antecedente negado | G73 | Le Es | OP |
| B2.1.4.3 | Anuncios (CO) | Anuncios de empleo y de renta | todo | Le | LG |
| B2.1.4.4 | Se busca (ES) | Escribir un anuncio y responder a uno | todo | Es | OP |
| B2.1.4.5 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B2.1.5 — Dudo que**
Objetivos: o1 expreso duda, probabilidad y opinión negada con subjuntivo; o2 uso *quizás, a lo mejor, tal vez* con su modo. Prerrequisitos: G67, G58.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.5.1 | No creo que, dudo que (GR) | Duda y opinión negada | G74, G67 | Le Es | OP |
| B2.1.5.2 | A lo mejor, quizás (GR) | *a lo mejor* + indicativo (muy mexicano) frente a *quizás* + ambos [V] | G74 | Le Es | OP |
| B2.1.5.3 | Rumores (CO) | Conversación con especulaciones | todo | Au | AU |
| B2.1.5.4 | ¿Será cierto? (ES) | Valorar la credibilidad de una noticia | todo | In Es | EC |
| B2.1.5.5 | Comprobación (CP) | o1–o2 | — | Au Es | AU, OP |

**Unidad B2.1.6 — El debate**
Objetivos: o1 estructuro un argumento con marcadores; o2 participo en un debate respetando turnos; o3 (curso) argumento con el subjuntivo de B2.1. Prerrequisitos: B2.1.1–B2.1.5.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.1.6.1 | En primer lugar, por lo tanto (PE) | Marcadores para organizar un argumento | G85 | Le Es | OP |
| B2.1.6.2 | Un debate televisado (CO) | Seguir un debate a velocidad natural | P14 | Au | AU |
| B2.1.6.3 | Interrumpir y retomar (PE) | Tomar y ceder el turno | P14, P12 | Au Or | CC, EC |
| B2.1.6.4 | El debate (ES) | Debatir un tema con el tutor o en escenario escrito | todo | In | EC, RB |
| B2.1.6.5 | Comprobación del curso B2.1 (CP) | Texto argumentativo con rúbrica | todo B2.1 | Es Le | LG, OP, RB |

#### Curso B2.2 «Lo que habría pasado»

**Unidad B2.2.1 — Si tuviera**
Objetivos: o1 formo el imperfecto de subjuntivo (*-ra*; *-se* en reconocimiento); o2 planteo hipótesis irreales sobre el presente. Prerrequisitos: G36 (raíz del pretérito), G56.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.2.1.1 | Hablara, tuviera, fuera (GR) | Formación desde la 3.ª persona plural del pretérito | G75 | Le Es | TS |
| B2.2.1.2 | Si tuviera tiempo… (GR) | *si* + imperfecto de subjuntivo + condicional | G76 | Le Es | OP |
| B2.2.1.3 | Si fuera presidente (ES) | Hipótesis sobre la ciudad o el país | G76 | Es In | OP, EC |
| B2.2.1.4 | Comprobación (CP) | o1–o2 | — | Es | TS, OP |

**Unidad B2.2.2 — Quería que**
Objetivos: o1 uso subjuntivo en pasado tras verbos de influencia y emoción; o2 cuento lo que otros querían o pedían. Prerrequisitos: B2.2.1; G59–G61.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.2.2.1 | Quería que fuera (GR) | Correlación de tiempos en pasado | G77 | Le Es | OP |
| B2.2.2.2 | Me pidió que (GR) | Influencia en pasado | G77 | Le Es | OP |
| B2.2.2.3 | Mis papás querían que… (ES) | Contar expectativas familiares | todo | Es In | OP, JO |
| B2.2.2.4 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B2.2.3 — Ya había salido**
Objetivos: o1 produzco el pluscuamperfecto para ordenar el pasado; o2 narro con todos los pasados del indicativo. Prerrequisitos: G54 (reconocimiento), G51.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.2.3.1 | Había, habías (GR) | Producción del pluscuamperfecto | G78 | Le Es | TS, OP |
| B2.2.3.2 | Un cuento policiaco (CO) | Relato con saltos temporales | G51, G78 | Le | LG |
| B2.2.3.3 | ¿Qué había pasado? (ES) | Reconstruir una historia | todo | Es | OP |
| B2.2.3.4 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B2.2.4 — Si hubiera sabido**
Objetivos: o1 hablo de hipótesis sobre el pasado y arrepentimientos; o2 combino tiempos en hipótesis mixtas. Prerrequisitos: B2.2.1, B2.2.3.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.2.4.1 | Si hubiera… habría (GR) | Pluscuamperfecto de subjuntivo y condicional compuesto | G79 | Le Es | OP |
| B2.2.4.2 | Hipótesis mixtas (GR) | *Si hubiera estudiado, ahora sería…* | G79, G76 | Le Es | OP |
| B2.2.4.3 | Arrepentimientos (CO) | Entrevista sobre decisiones de vida | todo | Au | AU |
| B2.2.4.4 | Lo que cambiaría (ES) | Reflexión personal | todo | Es | OP, JO |
| B2.2.4.5 | Comprobación (CP) | o1–o2 | — | Au Es | AU, OP |

**Unidad B2.2.5 — Habrá sido**
Objetivos: o1 expreso probabilidad sobre el pasado; o2 uso el perfecto de subjuntivo; o3 (curso) manejo hipótesis y pasados complejos. Prerrequisitos: G55, G53.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.2.5.1 | Habrá salido, habría llegado (GR) | Futuro perfecto y condicional compuesto de probabilidad | G80 | Le Es | OP |
| B2.2.5.2 | Espero que hayas (GR) | Perfecto de subjuntivo | G88 | Le Es | OP |
| B2.2.5.3 | Comprobación del curso B2.2 (CP) | Texto y escucha con rúbrica | todo B2.2 | Au Le Es | AU, LG, OP, RB |

#### Curso B2.3 «Medios, trabajo y sociedad»

**Unidad B2.3.1 — Me dijo que**
Objetivos: o1 transmito lo que otros dijeron con cambios de tiempo; o2 resumo una conversación. Prerrequisitos: G66, G77.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.1.1 | Dijo que vendría (GR) | Estilo indirecto en pasado | G81 | Le Es | OP |
| B2.3.1.2 | Me preguntó si (GR) | Preguntas y órdenes indirectas | G81, G77 | Le Es | OP |
| B2.3.1.3 | El chisme (ES) | Contar lo que dijo cada quien | todo | In Es | EC |
| B2.3.1.4 | Comprobación (CP) | o1–o2 | — | Es | OP |

**Unidad B2.3.2 — Se dice**
Objetivos: o1 uso el *se* impersonal y la pasiva refleja; o2 reconozco la pasiva con *ser* en textos formales. Prerrequisitos: G47 (bloque).

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.2.1 | Se vende, se venden (GR) | Pasiva refleja y concordancia | G82 | Le Es | OP |
| B2.3.2.2 | Se dice que, se cree que (GR) | Impersonal | G82 | Le Es | OP |
| B2.3.2.3 | Fue construido (GR) | Pasiva con *ser* en textos formales | G83 | Le | LG |
| B2.3.2.4 | Instrucciones y normas (CO) | Reglamentos y procedimientos | todo | Le | LG |
| B2.3.2.5 | Comprobación (CP) | o1–o2 | — | Le Es | LG, OP |

**Unidad B2.3.3 — Estimado señor**
Objetivos: o1 escribo correos formales con la estructura y las fórmulas adecuadas; o2 presento una queja y negocio una solución. Prerrequisitos: B2.1; P02.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.3.1 | Fórmulas del correo formal (PE) | Saludos, cierres, atenuación | P15 | Le Es | OP |
| B2.3.3.2 | La queja (CO) | Leer y analizar una queja eficaz | P13 | Le | LG |
| B2.3.3.3 | Reclamar sin pelear (ES) | Queja por teléfono y por escrito | P13, G56, G70 | In Es | EC, OP |
| B2.3.3.4 | Negociar (ES) | Negociar un reembolso o un descuento | P12, P13 | In | EC, RB |
| B2.3.3.5 | Comprobación (CP) | o1–o2 | — | Es | OP, RB |

**Unidad B2.3.4 — Noticias y televisión**
Objetivos: o1 sigo noticias y programas a velocidad natural; o2 resumo y comento una noticia; o3 uso relativos complejos y verbos con preposición. Prerrequisitos: B2.3.1.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.4.1 | Lo que, el cual, cuyo (GR) | Relativos complejos | G84 | Le Es | OP |
| B2.3.4.2 | Pensar en, depender de (GR) | Verbos con preposición | G86 | Le Es | TS, OP |
| B2.3.4.3 | Llevo dos años estudiando (GR) | Perífrasis aspectuales (*llevar, seguir, ir* + gerundio) | G87 | Le Es | OP |
| B2.3.4.4 | El noticiero (CO) | Noticiero mexicano a velocidad natural | todo | Au | AU |
| B2.3.4.5 | Columna de opinión (CO) | Artículo auténtico con apoyo mínimo | todo | Le | LG |
| B2.3.4.6 | Comentar la noticia (ES) | Resumir y opinar por escrito | todo | Es | OP, RB |
| B2.3.4.7 | Comprobación (CP) | o1–o3 | — | Au Le Es | AU, LG, OP |

**Unidad B2.3.5 — El español en el mundo**
Objetivos: o1 reconozco *vosotros* y *vos* y los principales rasgos de otras variedades; o2 entiendo hablantes de otras regiones de México y de otros países con apoyo; o3 (curso) manejo textos sociales y de medios. Prerrequisitos: B2.3.4.

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.5.1 | Vosotros (GR, reconocimiento) | Reconocer formas de *vosotros* en lectura y escucha (blueprint §3.4) | G104 (parte) | Le Au | TM, AU |
| B2.3.5.2 | Vos (GR, reconocimiento) | Voseo rioplatense y centroamericano; también en Chiapas [V] | G104 (parte), F35 | Le Au | TM, AU |
| B2.3.5.3 | Cómo suena (SL, reconocimiento) | Distinción *s/θ*, aspiración de *s*, *ll/y* rehilada; acentos del norte, la costa y Yucatán | F34, F35 [V] | Au | AU |
| B2.3.5.4 | Coche, carro, auto (PE) | Equivalencias léxicas entre variedades, con etiqueta | léxico; mazo `local-ojo-espana-y-doble-sentido` | Le | TM |
| B2.3.5.5 | Comprobación del curso B2.3 (CP) | Evidencia integrada | todo B2.3 | Au Le Es | AU, LG, OP, RB |

**Unidad B2.3.6 — Comprobación de nivel B2**

| ID | Lección (perfil) | Objetivo principal | Conceptos | Hab. | Evidencia |
|---|---|---|---|---|---|
| B2.3.6.1 | Un tema de debate (RI) | Lectura y escucha auténticas sobre un tema social | conceptos vencidos | Le Au | LG, AU |
| B2.3.6.2 | Texto argumentativo (RI) | 300–400 palabras con rúbrica | todo B2 | Es | OP, RB |
| B2.3.6.3 | Negociación sin guion (ES) | Escenario con objetivo y obstáculos | todo B2 | In | EC, RB |
| B2.3.6.4 | Comprobación de nivel B2 (CP) | Evidencia por habilidad | todo B2 | Au Le Es Or | AU, LG, OP, RB; oral como práctica (M6) |

### E. Vocabulario
Campos: sociedad, política local, medios, medio ambiente, tecnología, consumo, derechos y trámites, trabajo, relaciones personales complejas. Vocabulario abstracto (*desarrollo, desigualdad, compromiso, propuesta*), expresiones idiomáticas frecuentes, colocaciones de registro formal (*presentar una queja, llevar a cabo, tomar en cuenta*). Profundidad: nivel 7 (varios significados) y nivel 8 (adaptar al registro) empiezan aquí. Mazos existentes: `frases-avanzado-dudo-que`, `frases-avanzado-busco-a-alguien-que`, `frases-avanzado-si`, `frases-avanzado-el-imperfecto-de-subjuntivo`, `frases-avanzado-he-hecho-habia-hecho`, `frases-avanzado-se-dice-se-vende`, `frases-avanzado-lo-que-el-cual-cuyo`, `frases-avanzado-decir-lo-que-otro-dijo`, `frases-avanzado-conectores-avanzados`, `frases-avanzado-verbos-con-preposicion`, `frases-avanzado-noticias-y-sociedad`, `frases-avanzado-dinero-y-vivienda`, `frases-avanzado-lenguaje-cortes`, `frases-avanzado-de-usted-*`, `local-ojo-espana-y-doble-sentido`, y los mazos de *Cuarto paso*.

### F. Gramática
G70–G88 (sección 10.2). *Vosotros* y *vos* solo para reconocimiento (blueprint §3.4).

### G. Pronunciación y alfabetización
Comprensión de habla rápida con reducciones (F32); acentos de México y de otros países en reconocimiento (F34, F35); entonación argumentativa (F28); ortografía y puntuación formales con las tildes como objetivo en escritura formal (F39, F40, M5).

### H–L. Habilidades e interacción
- **Comprensión auditiva:** noticieros, debates, entrevistas, series a velocidad natural sin apoyo lento en las comprobaciones.
- **Expresión oral:** exponer y defender un punto de vista, plantear hipótesis, quejarse (práctica, M6).
- **Comprensión lectora:** artículos de opinión y de prensa auténticos, anuncios, reglamentos.
- **Expresión escrita:** correos formales, quejas, textos argumentativos, resúmenes de noticias.
- **Conversación:** debates, negociaciones, quejas; manejo de turnos.

### M. Cultura y pragmática
Correo formal mexicano (P15); quejas y negociación con cortesía (P13); turnos de palabra (P14); medios de comunicación mexicanos; variedades del español en reconocimiento.

### N. Evaluación
Comprobaciones de unidad, de curso (B2.1.6.5, B2.2.5.3, B2.3.5.5) y de nivel (B2.3.6.4). Rúbricas de argumentación, correo formal y negociación (M3).

### O. Conexión con C1
C1 ya no introduce grandes bloques gramaticales: trabaja el subjuntivo completo como sistema (G90–G91), el discurso (G92–G96) y lo implícito. Requiere G70–G81 en etapa ≥3 y los objetivos «puedo argumentar» y «puedo escribir un correo formal» cumplidos o en curso.

---
## 7. C1 — Fluidez

### A. Propósito
Que el estudiante pueda **usar el español con flexibilidad y eficacia para fines sociales, académicos y profesionales**: entender lo implícito, el humor y el registro, y producir textos largos bien estructurados (blueprint §3.1). El trabajo central es de discurso, no de gramática nueva (Tarjeta 03 §4.5).

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER [F] |
|---|---|---|
| Competencia comunicativa | Ajustar el discurso a la situación; matizar, atenuar, enfatizar e insinuar; exponer temas complejos; interpretar intenciones | Flexibilidad; Adecuación sociolingüística; Monólogo sostenido |
| Vocabulario | Precisión léxica (sinónimos parciales, connotación), colocaciones restringidas, refranes y expresiones idiomáticas, vocabulario académico y especializado | Rango y precisión del vocabulario |
| Gramática | Subjuntivo como sistema (incluidos los contrastes de significado), correlación de tiempos completa, nominalización, construcciones enfáticas, orden de palabras y foco, atenuación gramatical | Corrección gramatical (alto grado) |
| Pronunciación y alfabetización | Entonación irónica, enfática y atenuada (F36); prosodia del discurso formal (F37); ortografía y puntuación de textos académicos | Control fonológico; Control ortográfico |
| Comprensión auditiva | Conversaciones rápidas entre nativos, humor, películas y series sin subtítulos con esfuerzo moderado | Comprensión auditiva general; Entender conversaciones entre nativos |
| Expresión oral | Exposiciones estructuradas, conversación matizada (práctica hasta validar la voz, M6) | Monólogo sostenido; Hablar en público |
| Comprensión lectora | Literatura contemporánea, ensayo, textos académicos y especializados auténticos | Comprensión de lectura general |
| Expresión escrita | Ensayo, informe, reseña crítica, correspondencia profesional; revisión propia | Informes y ensayos; Escritura creativa |
| Interacción | Conversación en cualquier registro, incluidas situaciones delicadas | Conversación; Discusión formal |
| Cultura y pragmática | Ironía, humor y doble sentido (reconocimiento), cortesía indirecta, temas delicados, referentes culturales profundos | Adecuación sociolingüística |

### C. Conocimientos previos
B2 con G70–G81 en etapa ≥3 y objetivos de argumentación y correo formal con evidencia o en curso.

### D. Cursos y unidades

#### Curso C1.1 «Matiz y precisión»

| Unidad | Objetivos | Prerrequisitos | Lecciones (perfil · objetivo · conceptos · evidencia) |
|---|---|---|---|
| **C1.1.1 Palabras casi iguales** | o1 elijo entre sinónimos parciales por matiz y connotación; o2 uso colocaciones restringidas | B2 | 1 *Mirar, ver, observar, contemplar* (PE · matiz · léxico · OP) · 2 *Cometer un error, librar una batalla* (PE · colocaciones · léxico · TS, OP) · 3 Connotación (CO · notar valoraciones en textos · léxico · LG) · 4 Reescribir con precisión (ES · OP, RB) · 5 Comprobación (CP · LG, OP) |
| **C1.1.2 El subjuntivo que cambia el sentido** | o1 uso el contraste de modo para cambiar el significado; o2 manejo *el hecho de que, no es que* | G58–G79 | 1 *Aunque es / aunque sea* revisado (GR · G90 · OP) · 2 *Dice que venga / dice que viene* (GR · G90 · OP) · 3 *El hecho de que, no es que* (GR · G90 · OP) · 4 Textos de opinión (CO · LG) · 5 Comprobación (CP · OP) |
| **C1.1.3 Concordancia de tiempos** | o1 encadeno tiempos en textos largos sin errores de correlación | B2.2, B2.3.1 | 1 Correlación completa (GR · G91 · TS, OP) · 2 Narrar y citar (RI · G81, G91 · OP) · 3 Relato largo (ES · escribir un relato de 500 palabras · OP, RB) · 4 Comprobación (CP · OP) |
| **C1.1.4 Decirlo con otras palabras** | o1 reformulo y resumo; o2 uso estilo nominal en registro formal | G85 | 1 *O sea, es decir, en otras palabras* (PE · G93 · OP) · 2 Nominalizar (GR · G92 · TS, OP) · 3 Resumen de un artículo (ES · OP, RB) · 4 Comprobación (CP · LG, OP) |
| **C1.1.5 Lo que importa es…** | o1 enfatizo y pongo el foco con construcciones hendidas y orden de palabras; o2 (curso) escribo con precisión y matiz | C1.1.1–C1.1.4 | 1 *Fue ella quien…, lo que pasa es que…* (GR · G95 · OP) · 2 Orden y foco (GR · G96 · OP) · 3 Discurso político (CO · AU) · 4 Comprobación del curso C1.1 (CP · LG, OP, RB) |

#### Curso C1.2 «Lo implícito»

| Unidad | Objetivos | Prerrequisitos | Lecciones |
|---|---|---|---|
| **C1.2.1 Decirlo sin decirlo** (ejemplo de la Tarjeta 03 §6.3, que fija su desarrollo) | o1 interpreto ironía, cortesía indirecta e implícitos; o2 suavizo, insinúo o marco distancia según la situación | G56, G85, P12 | 1 Análisis de una conversación (CO · P17 · AU) · 2 Estrategias de atenuación (GR · G94: condicional, imperfecto de cortesía, diminutivo, *fíjate que, a lo mejor* · OP) · 3 Contraste regional al rechazar una invitación (CO · P09, variación · AU) [V] · 4 Reescribir en tres registros (ES · OP, RB) · 5 Tres situaciones con el tutor (ES · EC, RB) · 6 Columna irónica (CO · LG) |
| **C1.2.2 Humor y doble sentido** | o1 entiendo chistes, juegos de palabras y doble sentido frecuentes; o2 sé cuándo no conviene usarlos | C1.2.1 | 1 Juegos de palabras (CO · P16 · LG) · 2 El albur: qué es, por qué existe, cómo reconocerlo y evitarlo (CO · P16, P20 · CC; **solo reconocimiento, sin producción, sin contenido vulgar explícito**) [V] · 3 Humor en series y memes (CO · AU, LG) · 4 Comprobación (CP · LG, AU) |
| **C1.2.3 Refranes y expresiones** | o1 entiendo y uso refranes y expresiones idiomáticas frecuentes en México; o2 explico su sentido figurado | B2 | 1 Refranes (PE · *más vale tarde que nunca, camarón que se duerme…* · TM, OP) · 2 Expresiones con partes del cuerpo y comida (PE · TM, OP) · 3 En contexto (CO · LG, AU) · 4 Usarlos bien (ES · OP) · 5 Comprobación (CP · TM, OP) |
| **C1.2.4 Cambiar de registro** | o1 paso de lo formal a lo coloquial según el interlocutor; o2 manejo *usted/tú* en el trabajo y la familia política | P02, P18 | 1 Escalera de registros (PE · P18 · OP) · 2 Correos al jefe y al compañero (ES · P15, P18 · OP, RB) · 3 Una comida con la familia de tu pareja (ES · EC, RB) · 4 Comprobación (CP · OP, RB) |
| **C1.2.5 Temas delicados** | o1 hablo de dinero, política, religión, salud o pérdida con tacto; o2 uso eufemismos; o3 (curso) interpreto y produzco lo implícito | C1.2.1, C1.2.4 | 1 Eufemismos (PE · TM, OP) · 2 Dar el pésame y malas noticias (PE · P19 · OP) · 3 Una conversación difícil (ES · EC, RB) · 4 Comprobación del curso C1.2 (CP · AU, LG, OP, RB) |

#### Curso C1.3 «Textos y discursos»

| Unidad | Objetivos | Prerrequisitos | Lecciones |
|---|---|---|---|
| **C1.3.1 El ensayo** | o1 escribo un ensayo argumentativo estructurado de 600–800 palabras; o2 reviso mi propio texto | B2.1, C1.1.4 | 1 Anatomía de un ensayo (CO · LG) · 2 Tesis, argumentos, contraargumentos (GR · G85, G93 · OP) · 3 Borrador (ES · OP) · 4 Revisión guiada (RI · OP) · 5 Comprobación (CP · RB) |
| **C1.3.2 Exponer** | o1 preparo y doy una exposición oral estructurada; o2 respondo preguntas | C1.3.1 | 1 Estructura de una exposición (CO · AU) · 2 Prosodia del discurso (SL · F37 · práctica M6) · 3 Exposición (ES · práctica M6, RB cuando haya voz) · 4 Comprobación (CP · RB) |
| **C1.3.3 Leer literatura** | o1 leo cuentos y fragmentos de novela mexicana contemporánea; o2 comento estilo y sentido | C1.2 | 1 Leer un cuento (CO · LG) · 2 Narrador y voz (CO · LG) · 3 Reseña crítica (ES · OP, RB) · 4 Comprobación (CP · LG) — selección de textos sujeta a derechos de autor [P] |
| **C1.3.4 Lenguaje académico y especializado** | o1 entiendo y produzco textos académicos o de mi campo; o2 uso vocabulario técnico con precisión | C1.1 | 1 Rasgos del registro académico (CO · G92 · LG) · 2 Vocabulario del campo del estudiante (PE · adaptativo · TS) · 3 Informe (ES · OP, RB) · 4 Comprobación (CP · LG, RB) |
| **C1.3.5 Comprobación de nivel C1** | Todos los objetivos de C1 | C1.1–C1.3 | 1 Lectura y escucha auténticas (RI · LG, AU) · 2 Ensayo (RI · RB) · 3 Conversación con registro cambiante (ES · EC, RB) · 4 Comprobación de nivel (CP · por habilidad; oral como práctica M6) |

### E. Vocabulario
Precisión y matiz; connotación; colocaciones restringidas; refranes; eufemismos; vocabulario académico (*plantear, abordar, cabe señalar*) y del campo del estudiante (adaptativo, sin cambiar la secuencia, principio 10 de la Tarjeta 03). Profundidad: niveles 7–8 para el vocabulario frecuente; nivel 6 para el especializado. Mazos existentes: `frases-avanzado-expresiones-naturales`, `frases-avanzado-lenguaje-cortes`, `local-muletillas-y-diminutivos`, `local-cortesia-y-rituales`, `local-palabras-del-nahuatl`, mazos de *Cuarto paso* marcados como C1 (blueprint §3.5).

### F. Gramática
G90–G98 (sección 10.2).

### G. Pronunciación y alfabetización
Entonación expresiva (F36), prosodia formal (F37), puntuación académica (F39).

### H–L. Habilidades e interacción
Auténtico sin adaptar. Lectura de literatura y ensayo; escucha de conversaciones entre nativos y medios; escritura de ensayo, informe y reseña; exposición oral; conversación en cualquier registro con el tutor como interlocutor exigente (cuando exista).

### M. Cultura y pragmática
Ironía y lo implícito (P17), humor y doble sentido en reconocimiento (P16), malas palabras y tabú con advertencia (P20), cortesía en el trabajo y la familia (P18), temas delicados y condolencias (P19).

### N. Evaluación
Rúbricas de habilidad basadas en el MCER (M3) para ensayo, exposición, adecuación pragmática y registro. Comprensión de textos y audios auténticos con preguntas de interpretación. Hasta que haya rúbricas y evaluador validado, los objetivos abiertos quedan «sin evaluar».

### O. Conexión con C2
C2 profundiza en estilo y variación. Requiere los objetivos de C1 con evidencia por rúbrica; el estudiante puede tener C1 en lectura y B2 en expresión oral, y el camino lo refleja.

---

## 8. C2 — Maestría

### A. Propósito
Que el estudiante **entienda prácticamente todo lo que oye o lee** y se exprese **con precisión, control estilístico y lenguaje figurado**, reconociendo la variación regional y estilística (blueprint §3.1).

### B. Resultados de aprendizaje
| Área | Al terminar, el estudiante puede… | Escala del MCER [F] |
|---|---|---|
| Competencia comunicativa | Expresarse con precisión y naturalidad en cualquier situación; reformular para distintos públicos; mediar entre textos y personas | Mediación; Flexibilidad |
| Vocabulario | Lenguaje figurado y literario, arcaísmos frecuentes en textos formales, variación léxica regional | Rango y precisión del vocabulario |
| Gramática | Reconocimiento de tiempos literarios y del futuro de subjuntivo; *-ra/-se* según registro y región; estructuras retóricas; variación gramatical | Corrección gramatical |
| Pronunciación y alfabetización | Reconocimiento de las principales variedades; lectura expresiva | Control fonológico |
| Comprensión auditiva | Cualquier habla, incluidos acentos regionales marcados, en condiciones reales | Comprensión auditiva general |
| Expresión oral | Discurso fluido y matizado (práctica, M6) | Monólogo sostenido |
| Comprensión lectora | Literatura, textos jurídicos y especializados, textos de otras épocas | Comprensión de lectura general |
| Expresión escrita | Textos con estilo propio; traducción y mediación | Escritura creativa; Mediación |
| Interacción | Interacción natural con cualquier hablante | Interacción general |
| Cultura y pragmática | Sociolingüística del español, identidad y lengua en México, referentes culturales profundos | Adecuación sociolingüística |

### C. Conocimientos previos
C1 con evidencia por rúbrica en sus objetivos.

### D. Cursos y unidades

#### Curso C2.1 «Estilo y registro»

| Unidad | Objetivos | Prerrequisitos | Lecciones |
|---|---|---|---|
| **C2.1.1 Registros extremos** | o1 entiendo textos jurídicos y administrativos; o2 entiendo el habla juvenil y de internet | C1.2.4 | 1 Un contrato (CO · LG) · 2 Habla juvenil y de redes (CO · reconocimiento [V] · LG, AU) · 3 Traducir un texto legal a lenguaje claro (ES · OP, RB) · 4 Comprobación (CP) |
| **C2.1.2 Tiempos de otros textos** | o1 reconozco el futuro de subjuntivo, el pretérito anterior y otros usos literarios; o2 elijo *-ra* o *-se* según el registro | G75 | 1 *Quien fuere, donde fueres* (GR · G100 · TM) · 2 *Apenas hubo terminado* (GR · G101 · TM) · 3 *-ra* y *-se* (GR · G102 · OP) · 4 Comprobación (CP · LG) |
| **C2.1.3 Recursos retóricos** | o1 identifico y uso recursos retóricos y estructuras figuradas | C1.2.3 | 1 Metáfora y metonimia (CO · G103 · LG) · 2 Paralelismo, antítesis, quiasmo (CO · G103 · LG) · 3 Un discurso (ES · OP, RB) · 4 Comprobación (CP) |
| **C2.1.4 Estilo propio** | o1 reescribo un texto para públicos y propósitos distintos; o2 desarrollo una voz propia | C1.3 | 1 Un texto, tres públicos (ES · RB) · 2 Crónica (ES · RB) · 3 Taller de revisión (RI · RB) · 4 Comprobación (CP · RB) |
| **C2.1.5 Mediar** | o1 resumo, explico y traduzco entre registros y lenguas; o2 (curso) controlo el estilo | C2.1.1–C2.1.4 | 1 Mediación de un texto especializado (ES · RB) · 2 Interpretar una conversación (ES · práctica M6) · 3 Comprobación del curso C2.1 (CP · RB) |

#### Curso C2.2 «Variación y cultura profunda»

| Unidad | Objetivos | Prerrequisitos | Lecciones |
|---|---|---|---|
| **C2.2.1 Los Méxicos** | o1 reconozco las principales variedades del español de México (norte, centro, occidente, costas, sureste y Yucatán); o2 conozco el español en contacto con lenguas indígenas | B2.3.5 | 1 Mapa de acentos (SL · F34 · AU) · 2 Léxico regional (PE · TM) · 3 Español y lenguas originarias (CO · LG) · 4 Comprobación (CP · AU) — **validación dialectológica obligatoria** [V] |
| **C2.2.2 Las variedades del español** | o1 entiendo hablantes de las grandes variedades; o2 reconozco su gramática y léxico característicos | B2.3.5 | 1 España (SL, GR · F35, G104 · AU) · 2 Caribe (AU) · 3 Río de la Plata y Andes (AU) · 4 Centroamérica (AU) · 5 Español en Estados Unidos (CO · LG, AU) · 6 Comprobación (CP · AU) |
| **C2.2.3 Lengua y sociedad** | o1 analizo actitudes lingüísticas, prestigio e identidad; o2 entiendo el *spanglish* y los préstamos | C2.2.1 | 1 Prestigio y estigma (CO · LG) · 2 Préstamos e identidad (CO · LG) · 3 Ensayo de reflexión (ES · RB) · 4 Comprobación (CP) |
| **C2.2.4 Cultura en profundidad** | o1 entiendo referencias culturales, históricas y del humor político; o2 comento obras culturales mexicanas | C1.3.3 | 1 Referentes históricos (CO · LG) · 2 Cine y música (CO · AU) · 3 Humor político (CO · AU, LG) · 4 Comentario cultural (ES · RB) · 5 Comprobación (CP) |
| **C2.2.5 Proyecto final y comprobación de nivel C2** | Todos los objetivos de C2 | C2.1, C2.2.1–C2.2.4 | 1 Proyecto: investigar, leer, entrevistar y escribir sobre un tema elegido (ES · RB) · 2 Comprobación de nivel C2 (CP · por habilidad; oral como práctica M6) |

### E. Vocabulario
Lenguaje figurado, literario y de otras épocas; arcaísmos frecuentes en textos formales; variación léxica regional (reconocimiento, con su etiqueta); préstamos y neologismos. Profundidad: nivel 8 (adaptar al registro) como norma. No se mide por cantidad de palabras raras (Tarjeta 03 §4.5).

### F. Gramática
G100–G105 (sección 10.2); el resto es revisión y precisión.

### G. Pronunciación y alfabetización
Reconocimiento de variedades (F34, F35); lectura expresiva (F37).

### H–L. Habilidades e interacción
Material auténtico de cualquier tipo; mediación (resumir, explicar, traducir); proyecto final integrador.

### M. Cultura y pragmática
Sociolingüística del español, identidad, lenguas originarias, humor político, referentes históricos.

### N. Evaluación
Rúbricas de habilidad (M3) y proyecto final. Ninguna parte de C2 se marca como dominada sin rúbrica validada.

### O. Conexión
C2 es el final del camino principal. El mantenimiento sigue por el repaso, la biblioteca de lectura amplia (M4), el Journal y el tutor.

---

## 9. Recorrido profesional (desde B1)

El blueprint §3.5 lo define como **recorrido paralelo** que se abre desde B1, no como nivel posterior a *Cuarto paso*. Los 64 mazos de nivel *Profesional* y los mazos `trabajo-*` y `frases-trabajo-*` se reorganizan aquí. El estudiante puede tomarlo a la vez que el camino principal; el selector lo propone solo si el estudiante declara un objetivo laboral (adaptación sin cambiar la secuencia, Tarjeta 03 principio 10).

| Curso | Abre con | Unidades | Conceptos principales | Mazos existentes |
|---|---|---|---|---|
| **PR.1 «Atención por teléfono y correo»** | B1.2 terminado (condicional, cortesía, *usted*) | PR.1.1 Abrir la llamada y entender el problema · PR.1.2 Poner en espera, transferir y buzón de voz · PR.1.3 Correos y chat · PR.1.4 Dar malas noticias con cortesía · PR.1.5 Comprobación del curso | P07, P13, P15, P18; G56, G60 | `frases-trabajo-abrir-la-llamada`, `-entender-el-problema`, `-poner-en-espera-y-transferir`, `-buzon-de-voz`, `-correos-y-chat`, `-dar-malas-noticias`, `-de-usted`, `-de-tu-1…7`, `-cortesia-en-la-oficina` |
| **PR.2 «Cuentas, pedidos y reuniones»** | B2.1 terminado (argumentar, subjuntivo en cláusulas) | PR.2.1 Pedidos, envíos y productos · PR.2.2 Patrocinio, inscripción, volumen y comisiones · PR.2.3 Juntas y presentaciones · PR.2.4 Datos, reportes y cumplimiento · PR.2.5 Equipo, capacitación, RR. HH. y viajes de trabajo (con comprobación del curso) | G70, G81, G82, G85; P12, P14, P15 | `frases-trabajo-pedidos-y-envios`, `-productos-y-bienestar`, `-patrocinador-e-inscripcion`, `-volumen-rangos-y-comisiones`, `-juntas`, `-presentaciones`, `-datos-y-reportes`, `-cumplimiento`, `-mensajes-al-equipo`, `-capacitacion`, `-recursos-humanos-y-carrera`, `-viajes-de-trabajo`, mazos `trabajo-*` |

Cada unidad profesional tiene la misma forma que las del camino principal (objetivos «puedo…», lecciones con perfil, escenario y comprobación); su detalle por lección se redacta cuando su fase empiece. El vocabulario de cumplimiento y de productos de bienestar requiere revisión de un especialista del sector [V].

---
## 10. Mapas transversales

### 10.1 Mapa de vocabulario

#### Escala de profundidad (8 niveles)
Saber una palabra no es un sí o un no. Cada concepto léxico se sigue en esta escala; cada nivel tiene una evidencia que lo demuestra. Los niveles 1–3 son receptivos, 4–8 productivos o de uso. La escala **describe el conocimiento**; las siete etapas del blueprint §4.2 **describen la evidencia reunida**; la correspondencia es aproximada:

| Nivel | Nombre | El estudiante… | Evidencia que lo demuestra | Etapa del blueprint |
|---|---|---|---|---|
| 1 | Reconocer | Sabe que la ha visto u oído; la identifica entre otras | OM (no cuenta para dominio) | 3 |
| 2 | Comprender | Sabe qué significa en un contexto típico | TM sin opciones | 5 (receptiva) |
| 3 | Comprender en contextos | La entiende en textos y audios nuevos | LG, AU | 6 (receptiva) |
| 4 | Recordar sin ayuda | La produce desde el significado o la imagen | TS, DI | 5 (productiva) |
| 5 | Usar correctamente | La usa en una oración propia con forma y sentido correctos | OP, EC | 6 (productiva) |
| 6 | Combinar con naturalidad | La usa con sus colocaciones y estructuras habituales | OP, EC, JO revisadas por colocación | 6–7 |
| 7 | Conocer varios significados | Entiende y usa sus acepciones frecuentes (*quedar, pasar, echar*) | LG/AU con acepciones distintas; OP con dos acepciones | 6–7 por acepción |
| 8 | Adaptar al registro | Elige entre ella y sus alternativas según situación y región | EC, RB con criterio de registro | 7 (objetivo de habilidad, M3) |

Una acepción distinta es un concepto distinto cuando su significado no se deduce del básico (*quedar* «permanecer» frente a *quedar* «acordar» frente a *me queda grande*). [D]

#### Alcance por clase de palabra y nivel
| Clase | Pre-A1 | A1 | A2 | B1 | B2 | C1 | C2 |
|---|---|---|---|---|---|---|---|
| Sustantivos | Concretos con imagen | Vida diaria | Servicios, viajes, relaciones | Trabajo, emociones, sociedad | Abstractos, medios | Académicos, especializados | Literarios, arcaicos |
| Verbos | En bloques | Alta frecuencia | Reflexivos, cambio de raíz | De opinión, emoción, influencia | Con preposición, perífrasis | Matiz (*ver/observar*) | Figurados |
| Adjetivos | Colores | Físico, carácter, estado | Comparación | Emoción, valoración | Abstractos | Connotación | Estilísticos |
| Adverbios | — | *muy, aquí, hoy* | Frecuencia, *-mente* | Marcadores narrativos | Modalizadores | Atenuadores e intensificadores | — |
| Pronombres y determinantes | *el/la* (notar) | Sujeto, posesivos, demostrativos | Objeto, tónicos, indefinidos | Dobles, relativos | Relativos complejos | — | — |
| Preposiciones | — | Lugar | *por/para* básicos | *por/para* ampliado | Régimen verbal | — | — |
| Conectores | — | *y, pero, porque* | *entonces, después, luego* | Causa, consecuencia, contraste | Argumentativos, concesivos | Reformulación | Retóricos |
| Fórmulas sociales | Saludos, cortesía | Teléfono, compra | Felicitar, invitar | Reaccionar, aconsejar | Quejarse, negociar | Pésame, temas delicados | — |

#### Tipos de vocabulario y dónde entran
| Tipo | Entra en | Cómo se trata |
|---|---|---|
| Colocaciones (*tomar una decisión, hacer una cita*) | A1 como bloques; objetivo explícito desde A2 | Se enseñan juntas, nunca palabra suelta; profundidad 6 |
| Expresiones idiomáticas mexicanas (*echarle ganas, estar de pelos, no manches*) | Reconocimiento desde A2; uso desde B1 | Siempre con registro y región; en contexto |
| Refranes | C1.2.3 | Sentido figurado y uso real |
| Lenguaje figurado | B2 reconocimiento; C1–C2 uso | Metáfora cotidiana primero (*me cayó el veinte*) |
| Vocabulario abstracto | B1 inicio; B2 núcleo | Con ejemplos concretos y contraste |
| Vocabulario académico | C1.3.4 | Por géneros textuales |
| Vocabulario profesional | Recorrido PR desde B1 | Por tareas laborales |
| Registro (formal, neutro, coloquial, vulgar) | Etiqueta desde Pre-A1 (*mande* frente a *¿qué onda?*) | Toda palabra no neutra lleva etiqueta (sección 10.6) |
| Variación regional | Etiqueta desde Pre-A1; contrastes desde B1–B2 | Sección 10.6 |
| Nahuatlismos y otras lenguas originarias | Pre-A1 (pronunciación de *tl, x*); A1–A2 en léxico (*aguacate, chile, tianguis, papalote*); C2 en sociolingüística | Mazo `local-palabras-del-nahuatl`; validación [V] |

#### Organización por nivel y continuidad
- **Por unidad, no por lista.** Cada palabra entra en una unidad con su escena. Los mazos siguen abiertos en *Vocabulario*, pero el camino los presenta por unidad.
- **Volumen.** No se fija un número de palabras por nivel (restricción de la tarjeta). La guía es funcional: el vocabulario que necesitan los objetivos de la unidad, más el de exposición que los textos requieren con cobertura de 95 % (M4). El ítem 10 medirá cuántas tarjetas existentes cubre cada unidad y dónde faltan.
- **Continuidad.** Una palabra no desaparece tras su unidad: vuelve en el calentamiento (repaso), en textos de unidades posteriores (exposición) y en escenarios en espiral. La sección 12 da las reglas de reaparición.
- **Frecuencia.** Dentro de cada campo, primero las palabras más frecuentes en el español de México. Fuente de frecuencia a definir con el especialista (por ejemplo, corpus del español mexicano) [V][P].

### 10.2 Mapa gramatical

**Cómo leer la tabla.** *Intro* = lección donde se enseña; la primera práctica guiada ocurre en esa misma lección (perfil GR). *Aplicación* = escenario o tarea donde se usa para comunicar. *Revisión y ampliación* = dónde vuelve y dónde se amplía. *Dominio* = qué evidencia demuestra el dominio (además de la regla de espaciado del blueprint §7.3). *Prerrequisitos* lista los códigos; el tipo de cada relación (obligatoria, recomendada) está en el documento de dependencias. **Explicación**: E = ejemplo primero; R = regla primero (Tarjeta 03 §2.3).

**Dificultades por lengua materna.** La columna indica primero la dificultad típica para hablantes de inglés (la mayoría prevista) y después, cuando es relevante, para otras lenguas. No se presupone que todos los estudiantes hablen inglés: la explicación nunca depende de conocer la gramática inglesa, y las notas contrastivas se muestran según la lengua del estudiante cuando ese dato exista [P].

| Código | Concepto | Intro | Prerreq. | Expl. | Aplicación | Revisión y ampliación | Dominio | Dificultades |
|---|---|---|---|---|---|---|---|---|
| G00 | Bloques fijos (*Me llamo, Es, Hay, ¿Qué es?*) | PA.1.9.4 | — | E | PA.1.9.6 | A1.1.1, A1.1.5 | No se evalúa como gramática (M1) | — |
| G01 | Género del sustantivo | A1.1.2.2 | — | E | A1.1.2.6 | A1.1.4; excepciones (*el día, la mano, el mapa*) en repaso | TS con artículo; OP | Inglés: no hay género. Lenguas con género distinto (francés, alemán): transferencia de género errónea |
| G02 | Número | A1.1.2.3 | G01 | E | A1.1.2.6 | A1.1.4 | TS, DI | Plural *-z → -ces* |
| G03 | Artículos | A1.1.2.2 | G01 | E | A1.1.2.6 | Uso con generalizaciones (*me gusta el café*) en A1.2.4 | OP | Inglés: omitir artículo en generalizaciones. Lenguas sin artículos (ruso, chino, japonés): omisión general |
| G04 | Concordancia sustantivo–adjetivo | A1.1.4.3 | G01, G02 | E | A1.1.4.6 | A1.2.7, A2.1.4 | OP | Posición del adjetivo |
| G05 | Pronombres sujeto; *tú/usted/ustedes*; omisión | A1.1.1.2–3 | — | R | A1.1.1.5 | Todo A1 | OP, EC | Inglés: uso excesivo del sujeto; *usted* no tiene equivalente |
| G06 | *ser* en presente | A1.1.1.2 (sg.), A1.1.4.4 (completo) | G05 | E | A1.1.1.5 | A1.1.7 | TS, OP | — |
| G07 | *estar* en presente | A1.1.5.3 (lugar), A1.1.7.2 (estado) | G05 | E | A1.1.5.6, A1.1.7.5 | A2.1.3 | OP | Un solo verbo *to be* en inglés |
| G08 | *ser* frente a *estar* (básico) | A1.1.7.3 | G06, G07 | R | A1.1.7.5 | B1 (adjetivos que cambian de sentido: *ser/estar listo*), C1 | OP intercalada | Dificultad persistente para hablantes de inglés; sigue con `error_tag` |
| G09 | *tener* en presente; *tener años, hambre…* | A1.1.3.2 | G05 | E | A1.1.3.6 | A1.2.7.2 | OP | Inglés: *to be hungry* → *tener hambre* |
| G10 | *ir* en presente; *ir a/al* | A1.2.5.2 | G05 | E | A1.2.5.5 | A1.2.6 | OP | — |
| G11 | Presente regular *-ar* | A1.1.6.2 | G05 | E | A1.1.6.7 | A1.2.1, A2.1 | TS, OP | Muchas terminaciones frente a casi ninguna en inglés |
| G12 | Presente regular *-er/-ir* | A1.2.1.2 | G11 | E | A1.2.1.5 | A2.1 | TS, OP | — |
| G13 | Presente: irregulares frecuentes (*querer, poder, hacer*, como formas) | A1.2.1.3 | G11, G12 | E | A1.2.2.5 | Sistematización en A2.1.2 (G30) | OP | — |
| G14 | *ir a* + infinitivo | A1.2.6.1 | G10 | E | A1.2.6.5 | B1.2.1 (frente al futuro) | OP | — |
| G15 | *gustar* y verbos similares | A1.2.4.2 | G05 | R | A1.2.4.5 | A1.2.8 (*doler*), A2.3.2 (*quedar, faltar*) | OP | Inglés: sujeto y objeto invertidos (*I like* → *me gusta*) |
| G16 | Preguntas; interrogativos | A1.1.6.4 | G11 | E | A1.1.6.7 | Todo | OP | Tilde en interrogativos |
| G17 | Negación | A1.1.6.5 | G11 | E | A1.1.6.7 | A2.3.4 (doble negación, G45) | OP | — |
| G18 | Posesivos átonos | A1.1.2.4 | G05 | E | A1.1.2.6 | A2.1.5 (tónicos) | OP | *su* ambiguo |
| G19 | Demostrativos | A1.2.3.3 | G01 | E | A1.2.3.5 | — | OP | Tres grados frente a dos en inglés |
| G20 | *hay* frente a *está(n)* | A1.1.5.2–4 | G07 | R | A1.1.5.6 | A1.2.5 | OP intercalada | Inglés: *there is* frente a *is* |
| G21 | Números cardinales | PA.1.8.5 → A1.1.3.1 → A1.2.3.2 | — | E | A1.2.2.5, A1.2.3.5 | Años (A2.2.5), cifras grandes (B2) | DI | Lectura de teléfonos en pares en México |
| G22 | Preposiciones de lugar | A1.1.5.3 | G07 | E | A1.1.5.6 | A1.2.5 | OP | — |
| G23 | *tener que, poder, querer* + infinitivo | A1.2.6.2 | G09, G13 | E | A1.2.6.5 | A2 | OP | — |
| G24 | Contracciones *al, del* | A1.1.5.3 | G03 | E | A1.2.5.5 | — | TS, OP | — |
| G25 | Hora y fecha | A1.1.3.3, A1.1.6.3 | G21 | E | A1.1.6.7 | A2.3.4 (citas) | DI, OP | *Es la una / son las dos* |
| G26 | *doler* | A1.2.8.2 | G15 | E | A1.2.8.5 | A2.3.2 | OP | Inglés: *my head hurts* → *me duele la cabeza* (artículo, no posesivo) |
| G27 | *muy/mucho*, *también/tampoco* | A1.1.4.4, A1.2.4.3 | — | E | A1.2.4.5 | — | OP | *muy* frente a *mucho* |
| G28 | Indicaciones con mandato de *usted* (bloques de comprensión) | A1.2.5.3 | — | E | A1.2.5.5 | Gramática en A2.3.3 (G43) | AU (receptivo) | — |
| G30 | Presente con cambio de raíz | A2.1.2.1–3 | G11–G13 | R | A2.1.2.5 | B1.3.1 (subjuntivo), A2.2.3 (pretérito) | TS, OP intercalada | Patrón «bota» |
| G31 | Verbos reflexivos | A2.1.1.2 | G11, G12 | E | A2.1.1.5 | A2.3.3 (con mandatos) | OP | Inglés usa pocos reflexivos |
| G32 | *estar* + gerundio | A2.1.3.1 | G07 | E | A2.1.3.4 | B2.3.4 (perífrasis) | OP | Inglés usa el progresivo más (futuro, estados) |
| G33 | Comparativos y superlativos | A2.1.4.1–3 | G04 | E | A2.1.4.5 | B1.1.2 | OP | — |
| G34 | Posesivos tónicos | A2.1.5.2 | G18 | E | A2.1.5.5 | — | OP | — |
| G35 | Pretérito regular | A2.2.1.2 | G11, G12, F23 | E | A2.2.1.6 | B1.1.1 | TS, OP | Tilde (*habló*) |
| G36 | Pretérito irregular frecuente | A2.2.2.1–3 | G35 | R | A2.2.2.6 | B1.1.1, B2.2.1 (base del imperfecto de subjuntivo) | TS, OP | *fui* compartido por *ser/ir* |
| G37 | Pretérito: cambios ortográficos y de raíz | A2.2.3.2–3 | G35, G30 | R | A2.2.3.6 | — | DI, TS | — |
| G38 | Imperfecto (introducción) | A2.2.4.2–3 | G11, G12 | E | A2.2.4.5 | B1.1.1 (contraste) | TS, OP | — |
| G39 | Marcadores de pasado; *ya / todavía no* | A2.2.1.1, A2.2.1.4 | — | E | A2.2.1.6 | B1.1.2 | OP | En México *¿ya comiste?* en pretérito [V] |
| G40 | *hace* + tiempo | A2.2.3.4 | G35 | E | A2.2.3.6 | B2.3.4 (*llevar* + gerundio) | OP | Inglés: *ago*, *for* |
| G41 | Pronombres de objeto directo | A2.3.1.1–2 | G05, G03 | R | A2.3.1.4 | B1.3.4 (dobles) | OP | Posición antes del verbo conjugado |
| G42 | Pronombres de objeto indirecto | A2.3.2.1–2 | G41, G15 | R | A2.3.2.5 | B1.3.4 | OP | *le* redundante |
| G43 | Mandatos afirmativos | A2.3.3.1–3 | G41, G28 | R | A2.3.3.5 | B1.3.4 (negativos) | TS (con tilde, M5) | Pronombres pegados y tilde |
| G44 | *por* y *para* (básicos) | A2.3.4.2 | — | R | A2.3.4.5 | B1 (ampliación en lecturas), B2 | OP | Inglés: *for* para ambos |
| G45 | Indefinidos y doble negación | A2.3.4.3 | G17 | R | A2.3.4.5 | — | OP | Inglés estándar evita la doble negación |
| G46 | Frecuencia; adverbios en *-mente* | A2.1.1.3 | G04 | E | A2.1.1.5 | — | OP | — |
| G47 | *se* en anuncios (*Se renta*) como bloque | A1.1.5.5, A2.3.5.1 | — | E | — | Gramática en B2.3.2 (G82) | Receptivo | — |
| G48 | *saber* frente a *conocer*; *a* personal | A2.1.5.3 | G11 | R | A2.1.5.5 | — | OP | Inglés: *to know* para ambos; *a* personal no existe |
| G49 | Perífrasis *empezar a, acabar de, volver a, dejar de* | A2.2.5.2 | G23 | E | A2.2.5.4 | B2.3.4 | OP | — |
| G50 | Preposición + pronombre (*para mí, conmigo*) | A2.3.2.3 | G05 | E | A2.3.2.5 | — | TS | — |
| G51 | Pretérito frente a imperfecto | B1.1.1.2–3 | G35–G38 | R | B1.1.1.5 | B1.1.2, B2.2.3, C1.1.3 | OP intercalada; RB narrativa | Dificultad persistente; `error_tag` «pretérito por imperfecto en descripciones» |
| G52 | *soler*; *ya no*, *todavía* | B1.1.2.1–2 | G38 | E | B1.1.2.4 | — | OP | — |
| G53 | Pretérito perfecto compuesto | B1.1.3.1–2 | G35 | R | B1.1.3.4 | B2.2.5 (G88) | OP | Uso distinto en México y España [V] |
| G54 | Pluscuamperfecto (reconocimiento) | B1.1.5.1 | G53, G38 | E | — | Producción en B2.2.3 (G78) | LG, AU | — |
| G55 | Futuro simple; probabilidad | B1.2.1.1–3 | G14 | E | B1.2.1.5 | B2.1.2 | OP | Probabilidad no existe en el futuro inglés |
| G56 | Condicional simple | B1.2.2.1–2 | G55 | E | B1.2.2.5 | B2.2.1 | OP | — |
| G57 | *si* + presente | B1.2.2.3 | G55 | E | B1.2.2.5 | B2.2.1 (irreal) | OP | — |
| G58 | Presente de subjuntivo (forma) | B1.3.1.1–2 | G11–G13, G30 | R | B1.3.1.5 | Todo B2 | TS | El concepto de modo no se marca en inglés |
| G59 | Subjuntivo: deseos | B1.3.1.3–4 | G58 | R | B1.3.1.5 | B2.2.2 (pasado) | OP intercalada (infinitivo/subjuntivo) | — |
| G60 | Subjuntivo: influencia y valoración | B1.3.2.1 | G58 | R | B1.3.2.3 | B2.2.2 | OP | — |
| G61 | Subjuntivo: emoción | B1.3.3.2 | G58, G42 | R | B1.3.3.4 | B2.2.2 | OP | — |
| G62 | Mandatos negativos | B1.3.4.1 | G58, G43 | R | B1.3.4.4 | — | TS | — |
| G63 | Pronombres dobles | B1.3.4.2–3 | G41, G42 | R | B1.3.4.4 | — | TS, OP | *le lo* → *se lo* |
| G64 | Relativos con indicativo | B1.2.4.1 | G06 | E | B1.2.4.4 | B2.1.4 (subjuntivo), B2.3.4 (complejos) | OP | — |
| G65 | Conectores de causa, consecuencia y contraste | B1.2.3.2–3 | — | E | B1.2.3.5 | B2.1.6 (G85) | OP | — |
| G66 | Estilo indirecto en presente | B1.3.5.2 | G05 | E | B1.3.5.4 | B2.3.1 (G81) | OP | — |
| G67 | Opinión con indicativo (*creo que*) | B1.2.3.1 | — | E | B1.2.3.5 | B2.1.5 (negada con subjuntivo) | OP | — |
| G69 | *se* accidental (*se me olvidó*) | B1.1.4.1 | G42 | R | B1.1.4.4 | — | OP | Inglés: el agente es el sujeto |
| G70 | Subjuntivo en finales (*para que*) | B2.1.1.1 | G58, G44 | R | B2.1.1.3 | C1.1.2 | OP | — |
| G71 | Subjuntivo en temporales | B2.1.2.1–3 | G58, G55 | R | B2.1.2.4 | C1.1.2 | OP intercalada | Inglés usa presente (*when I arrive*) |
| G72 | Concesivas (*aunque*) | B2.1.3.1 | G58, G65 | R | B2.1.3.3 | C1.1.2 | OP | — |
| G73 | Subjuntivo en relativas | B2.1.4.1–2 | G64, G58 | R | B2.1.4.4 | C1.1.2 | OP | — |
| G74 | Duda, probabilidad, opinión negada | B2.1.5.1–2 | G58, G67 | R | B2.1.5.4 | — | OP | *a lo mejor* + indicativo [V] |
| G75 | Imperfecto de subjuntivo | B2.2.1.1 | G36, G58 | R | B2.2.1.3 | C2.1.2 (*-ra/-se*) | TS | — |
| G76 | *si* + imperfecto de subjuntivo + condicional | B2.2.1.2 | G75, G56, G57 | R | B2.2.1.3 | B2.2.4 | OP | Inglés: *if I were* (parecido) |
| G77 | Correlación de tiempos en influencia y emoción | B2.2.2.1–2 | G75, G59–G61 | R | B2.2.2.3 | C1.1.3 | OP | — |
| G78 | Pluscuamperfecto (producción) | B2.2.3.1 | G54 | E | B2.2.3.3 | C1.1.3 | OP | — |
| G79 | Pluscuamperfecto de subjuntivo y condicional compuesto | B2.2.4.1–2 | G75, G78 | R | B2.2.4.4 | — | OP | — |
| G80 | Futuro perfecto y condicional compuesto (probabilidad) | B2.2.5.1 | G55, G56, G53 | R | B2.2.5.3 | — | OP | — |
| G81 | Estilo indirecto en pasado | B2.3.1.1–2 | G66, G77 | R | B2.3.1.3 | C1.1.3 | OP | — |
| G82 | *se* impersonal y pasiva refleja | B2.3.2.1–2 | G47 | R | B2.3.2.4 | C1.3.4 | OP | Concordancia *se venden* |
| G83 | Pasiva con *ser* | B2.3.2.3 | G06 | E | — | C1.3.4 | LG (receptivo); OP en registro formal | Inglés la usa mucho más |
| G84 | Relativos complejos (*lo que, el cual, cuyo*) | B2.3.4.1 | G64 | R | B2.3.4.6 | C1.3.1 | OP | — |
| G85 | Marcadores argumentativos | B2.1.6.1 | G65 | E | B2.1.6.4 | C1.1.4, C1.3.1 | OP, RB | — |
| G86 | Verbos con preposición | B2.3.4.2 | — | E | B2.3.4.6 | — | TS, OP | Preposición distinta del inglés (*pensar en*) |
| G87 | Perífrasis aspectuales (*llevar, seguir, ir* + gerundio) | B2.3.4.3 | G32 | E | B2.3.4.6 | — | OP | — |
| G88 | Perfecto de subjuntivo | B2.2.5.2 | G53, G58 | R | B2.2.5.3 | — | OP | — |
| G90 | Subjuntivo como sistema (contrastes de significado) | C1.1.2 | G58–G79 | R | C1.1.2.4 | C1.3.1 | RB | — |
| G91 | Correlación de tiempos completa | C1.1.3.1 | G77, G81 | R | C1.1.3.3 | — | RB | — |
| G92 | Nominalización | C1.1.4.2 | — | E | C1.1.4.3 | C1.3.4 | RB | — |
| G93 | Reformulación | C1.1.4.1 | G85 | E | C1.1.4.3 | C1.3.1 | RB | *o sea* como muletilla frente a reformulador |
| G94 | Atenuación gramatical | C1.2.1.2 | G56, G38 | E | C1.2.1.4 | C1.2.4 | RB | — |
| G95 | Construcciones enfáticas y hendidas | C1.1.5.1 | G64 | E | C1.1.5.4 | — | RB | — |
| G96 | Orden de palabras y foco | C1.1.5.2 | — | E | C1.1.5.4 | — | RB | — |
| G98 | Construcciones absolutas e infinitivo compuesto | C1.3.4 | — | E | C1.3.4.3 | — | LG, RB | — |
| G100 | Futuro de subjuntivo (reconocimiento) | C2.1.2.1 | G75 | E | — | — | TM, LG | — |
| G101 | Pretérito anterior y tiempos literarios (reconocimiento) | C2.1.2.2 | G78 | E | — | — | TM, LG | — |
| G102 | *-ra* frente a *-se* | C2.1.2.3 | G75 | E | C2.1.4 | — | RB | — |
| G103 | Estructuras retóricas | C2.1.3 | — | E | C2.1.3.3 | — | RB | — |
| G104 | Variación gramatical entre países (*vosotros, vos*, leísmo, uso del perfecto) | B2.3.5.1–2 (reconocimiento), C2.2.2 | G05, G53 | E | — | C2.2.2 | TM, AU (receptivo) | Nunca se marca como error (blueprint §3.4) |
| G105 | Usos gramaticales mexicanos (*hasta* «a partir de», *nomás*, *mero*, *luego luego*, *¿qué tanto?*, diminutivos en adverbios) | Reconocimiento en A2–B1 dentro de unidades; análisis en C2.2.1 | — | E | — | — | TM, AU | Validación dialectológica [V] |

(Los códigos G29, G68, G89, G97 y G99 quedan sin uso; se reservan para no renumerar.)

### 10.3 Mapa de pronunciación y alfabetización

**Seis capacidades.** Para cada sonido o patrón se distingue: **R** reconocer (sabe que existe y lo asocia a su letra), **D** discriminar (distingue dos sonidos parecidos), **I** identificar en la palabra (lo localiza en palabras nuevas), **C** entender en habla continua (lo percibe a velocidad natural), **P** producir (lo dice de forma inteligible), **N** usar con naturalidad (lo produce sin atención consciente en habla espontánea). Cada celda dice en qué nivel se espera cada capacidad. **No se exige acento nativo:** el criterio es inteligibilidad y que el sonido no cambie el significado. Las capacidades P y N son práctica hasta validar la voz (M6).

**Modelo de referencia:** español del centro de México (blueprint §3.4). Las grabaciones de sonidos y pares mínimos son nativas (D1).

| Código | Contenido | R | D | I | C | P | N | Nota |
|---|---|---|---|---|---|---|---|---|
| F01 | Vocales puras *a e i o u* | PA | PA | PA | A1 | PA | A2 | Inglés diptonga y reduce vocales átonas |
| F02 | Nombres de las letras | PA | — | — | — | PA | A1 | — |
| F03 | Mayúsculas y minúsculas | PA | — | PA | — | PA (escrito) | A1 | — |
| F04 | Dígrafos *ch, ll, rr, qu, gu* | PA | — | PA | — | PA | A1 | *ch* y *ll* no son letras aparte desde 2010 (RAE-ASALE) |
| F05 | *m n l s f* | PA | — | PA | A1 | PA | A1 | *l* clara, no velar |
| F06 | *p t k* sin aspiración; *t* dental | PA | PA | PA | A1 | PA | B1 | Inglés aspira; difícil de automatizar [V] |
| F07 | /k/: *c, qu, k* | PA | — | PA | — | PA | A1 | — |
| F08 | *ch* | PA | — | PA | A1 | PA | A1 | — |
| F09 | *b = v*; [b] y [β] | PA | PA | PA | A2 | PA | B1 | Inglés distingue *b/v*; la aproximante [β] es difícil |
| F10 | *d* oclusiva y aproximante [ð] | PA | PA | PA | A2 | PA | B1 | — |
| F11 | *g* oclusiva y suave; *gue, gui, güe, güi* | PA | — | PA | A2 | PA | B1 | — |
| F12 | *r* simple frente a *rr* | PA | PA | PA | A1 | PA | B1 | La *rr* puede tardar meses; nunca bloquea el avance |
| F13 | /x/ en *j, ge, gi* | PA | — | PA | A1 | PA | A2 | Realización suave en México [V] |
| F14 | *h* muda | PA | — | PA | — | PA | A1 | — |
| F15 | *ll = y* (yeísmo) | PA | — | PA | A1 | PA | A1 | Rehilamiento rioplatense: reconocimiento en B2 (F35) |
| F16 | *ñ* | PA | PA | PA | A1 | PA | A1 | — |
| F17 | *c(e,i), z, s* = /s/ (seseo) | PA | — | PA | — | PA | A1 | Ortografía por palabra (F38) |
| F18 | *x*: /ks/, /x/, /s/, /ʃ/ | PA | — | PA | — | PA | A2 | Topónimos y nahuatlismos [V] |
| F19 | *tl* | PA | — | PA | — | PA | A2 | [V] |
| F20 | Sílaba y silabeo | PA | — | PA | — | PA | A1 | — |
| F21 | Diptongo, triptongo, hiato | PA | PA | PA | A1 | PA | A2 | — |
| F22 | Acento prosódico; agudas, llanas, esdrújulas | PA | PA | PA | A1 | PA | A2 | El acento cambia el significado (*papa/papá*) |
| F23 | Reglas de la tilde | PA | — | PA | — | PA (escrito) | A2 | Objetivo en Pre-A1 y en lecciones de acentuación (M5) |
| F24 | Tilde diacrítica | PA | — | PA | — | PA (escrito) | A2 | — |
| F25 | Grupos consonánticos | PA | — | PA | A1 | PA | A2 | Hablantes de lenguas sin grupos (japonés, coreano) insertan vocales |
| F26 | *¿ ¡* y mayúsculas iniciales | PA | — | — | — | PA | A1 | — |
| F27 | Teclear *á é í ó ú ñ ü ¿ ¡* | PA | — | — | — | PA | A1 | — |
| F28 | Entonación enunciativa, interrogativa, exclamativa | PA | A1 | — | A1 | A1 | B1 | Preguntas con pronombre bajan al final |
| F29 | Enlace y resilabificación | PA | — | — | A1 | A2 | B1 | *los otros* → *lo-so-tros* |
| F30 | Ritmo silábico | A1 | — | — | A2 | A2 | B2 | Inglés tiene ritmo acentual |
| F31 | Entonación del centro de México | A2 | — | — | A2 | B1 | C1 | Validación fonética [V] |
| F32 | Reducciones del habla natural (*pa', 'ta, 'ora*) | B1 | — | — | B1 | — | — | Solo comprensión; no se enseña a producir |
| F33 | Debilitamiento de vocales átonas (centro de México) | B2 | — | — | B2 | — | — | Solo comprensión [V] |
| F34 | Acentos de México (norte, occidente, costas, sureste, Yucatán) | B1 | — | — | B2 | — | — | Solo comprensión; validación dialectológica [V] |
| F35 | Variedades de otros países (*θ*, aspiración de *s*, *ll/y* rehilada) | B2 | B2 | — | B2–C1 | — | — | Solo comprensión |
| F36 | Entonación irónica, enfática y atenuada | C1 | C1 | — | C1 | C1 | C2 | [V] |
| F37 | Prosodia de lectura en voz alta y discurso formal | B2 | — | — | — | C1 | C2 | — |
| F38 | Ortografía de dudas (*b/v, g/j, h, ll/y, c/s/z, x*) | PA | — | — | — | A1 | B1 | Se aprende por palabra, no por regla |
| F39 | Puntuación | A1 | — | — | — | A2 | B2 | Raya de diálogo en B1 |
| F40 | Tilde en interrogativos y exclamativos | A1 | — | — | — | A1 | A2 | — |
| F41 | Mayúsculas y minúsculas en nombres, días, meses, gentilicios | PA | — | — | — | A1 | A2 | Inglés usa mayúscula en días y meses |
| F42 | Números: cifras, teléfonos, precios, años | PA | — | — | A1 | A1 | A2 | — |

**Contenido que requiere revisión fonética antes de publicar** [V]: F06 (grado de aspiración aceptable), F09–F11 (aproximantes), F13 (realización mexicana de /x/), F18–F19 (topónimos y nahuatlismos), F31 (entonación de referencia), F33–F34 (descripción de variedades de México), F36. Todas las grabaciones de pares mínimos (D1).

### 10.4 Las cuatro habilidades

Cada habilidad tiene su propia progresión; el estudiante puede ir más rápido en unas que en otras y el progreso se muestra por habilidad (Tarjeta 02 §14.2).

| Nivel | Comprensión auditiva | Expresión oral (práctica, M6) | Comprensión lectora | Expresión escrita |
|---|---|---|---|---|
| Pre-A1 | Sonidos, pares mínimos, palabras con imagen, saludos; audio lento y normal | Repetir sonidos, sílabas, palabras, saludos | Decodificar palabras y frases; letreros con imagen | Letras, palabras al dictado y desde imagen; su nombre |
| A1 | Diálogos lentos de 4–8 turnos; números, precios, horas | Respuestas cortas, presentarse, pedir | Menús, formularios, mensajes, textos graduados de 50–150 palabras | Formularios, mensajes de 20–80 palabras |
| A2 | Conversaciones de 1–2 min a velocidad normal en temas conocidos; mensajes de voz | Contar el fin de semana; dar instrucciones; llamar | Avisos, recetas, biografías; 200–400 palabras | Recados, correos informales, narración de un día; párrafo de Journal |
| B1 | Relatos y conversaciones a velocidad natural; pódcast; varios hablantes | Narrar, opinar, aconsejar sin preparar | Crónicas, reseñas, foros, noticias graduadas; 400–800 palabras | Narraciones de varios párrafos; opiniones; correos personales |
| B2 | Noticieros, debates, series a velocidad natural; otros acentos (reconocimiento) | Argumentar, plantear hipótesis, quejarse | Artículos auténticos, reglamentos | Correos formales, quejas, textos argumentativos de 300–400 palabras |
| C1 | Conversaciones rápidas entre nativos; humor; cine sin subtítulos | Exponer, conversar con matiz y registro | Literatura, ensayo, textos académicos | Ensayo, informe, reseña crítica |
| C2 | Cualquier habla en condiciones reales | Discurso fluido y matizado; mediación oral | Textos jurídicos, de otras épocas, literarios complejos | Textos con estilo propio; mediación escrita |

**Apoyos que se retiran** (Tarjeta 03 §2.4): imagen → glosa → nada; audio lento → normal → natural; transcripción visible → a petición → sin transcripción; banco de palabras → sin banco; plantilla → sin plantilla. Cada apoyo usado se registra como ayuda (evidencia de etapa 4).

**Integración.** Cada unidad tiene objetivos en al menos tres habilidades y su escenario integra comprensión y producción (blueprint §3.3). Las reglas:
1. **Escuchar antes de leer** el mismo texto en las lecciones CO de A1–A2, para que la lectura no sustituya a la escucha.
2. **Leer y escuchar alimentan la producción:** el escenario de la unidad reutiliza el lenguaje de sus lecciones CO.
3. **La escritura sostiene la expresión oral** mientras la voz no tenga evidencia (M6), pero no la sustituye en el progreso.
4. **Las comprobaciones de curso y nivel reportan cada habilidad por separado.**
5. **La interacción** (escenarios, tutor) combina escucha o lectura con producción y se mide como habilidad propia.

### 10.5 Conversación y pragmática

**Progresión.**
| Nivel | Conversación | Funciones nuevas |
|---|---|---|
| Pre-A1 | Saludo, nombre, despedida | Saludar, agradecer, pedir permiso, disculparse |
| A1 | Intercambios previsibles de 2–6 turnos con objetivo concreto | Presentarse, pedir, comprar, preguntar el camino, invitar, decir cómo se siente |
| A2 | Conversaciones cotidianas con preguntas del otro; llamadas | Contar el pasado, comparar, felicitar, pedir una cita, resolver un problema simple |
| B1 | Conversación sin preparar en temas conocidos; malentendidos | Narrar y reaccionar, opinar con razones, aconsejar, expresar deseos y emociones |
| B2 | Debate, queja, negociación | Argumentar, conceder, contraargumentar, negociar, transmitir lo dicho |
| C1 | Cualquier registro; temas delicados | Atenuar, insinuar, ironizar, cambiar de registro, dar el pésame |
| C2 | Interacción natural con cualquier hablante | Mediar, adaptar el estilo, humor |

**Conceptos pragmáticos** (P01–P20):

| Código | Concepto | Intro | Amplía | Registro | [V] |
|---|---|---|---|---|---|
| P01 | Saludos según la hora y la relación | PA.1.9.1 | A1.1.7 | Neutro | |
| P02 | *tú / usted / ustedes* | PA.1.9.4 | A1.1.1, B1.2.5, C1.2.4 | — | |
| P03 | Fórmulas de cortesía (*con permiso, provecho, disculpe*) | PA.1.9.2 | A1.2.5 | Neutro | |
| P04 | Pedir repetición (*mande, ¿cómo?, ¿perdón?*) | PA.1.9.5 | A1 | *mande*: cortés, mexicano | ✔ |
| P05 | Pedir con cortesía (*¿me da…?, ¿me regala…?*) | A1.2.2.3 | B1.2.2 | Neutro; *¿me regala?* regional | ✔ |
| P06 | Llamar la atención (*joven, señorita, disculpe, oiga*) | A1.2.2.2 | A1.2.3 | *señorita* y *joven*: uso y sensibilidad | ✔ |
| P07 | Teléfono (*¿Bueno?, ¿de parte de quién?*) | A2.1.3.2 | PR.1 | Mexicano | ✔ |
| P08 | *ahorita, al rato, luego* | A1 (reconocimiento), A2.1.3.2 | C1.2.1 | Mexicano, ambiguo a propósito | ✔ |
| P09 | Invitar, aceptar, rechazar | A1.2.6.3 | A2.1.2, C1.2.1 | Rechazo indirecto como norma | ✔ |
| P10 | Reacciones y muletillas (*¿neta?, ¡qué padre!, ¡no manches!, este…, o sea*) | PA.1.9.5 (*¿qué onda?*), A1.1.7.4 | B1.1.4 | Coloquial; etiquetado | ✔ |
| P11 | Diminutivos afectivos y atenuadores (*cafecito, tantito, ahorita*) | A2 (reconocimiento) | C1.2.1 | Coloquial y cortés | ✔ |
| P12 | Acuerdo, desacuerdo y opinión atenuados | B1.2.2.2 | B2.1, C1.2 | — | |
| P13 | Quejarse y reclamar | B2.3.3 | PR.1.4 | Formal | |
| P14 | Turnos: interrumpir, retomar, cerrar | B2.1.6.3 | C1 | — | |
| P15 | Correo formal | B2.3.3.1 | C1.2.4, PR | Formal | ✔ |
| P16 | Humor y doble sentido; albur | C1.2.2 | C2.2.4 | Solo reconocimiento | ✔ |
| P17 | Ironía e implícitos | C1.2.1 | C2 | — | ✔ |
| P18 | Cortesía en el trabajo | B1.2.5.3 | C1.2.4, PR | — | ✔ |
| P19 | Felicitar, celebrar, condolencias | A2.1.5 | B1.3.3, C1.2.5 | — | ✔ |
| P20 | Malas palabras y tabú | C1.2.2 (advertencia) | — | Vulgar; nunca para producir | ✔ |

**Las conversaciones no son preguntas y respuestas predeterminadas.** Un escenario se define por: objetivo comunicativo, papel del estudiante y del interlocutor, información que cada uno tiene, lenguaje esperado (conceptos de la unidad y de unidades anteriores), complicación (desde B1: algo no sale como se esperaba), registro y criterios de éxito. Se acepta cualquier respuesta que logre el objetivo con lenguaje adecuado, no solo la «correcta» prevista. Los escenarios de A1–A2 pueden tener respuestas abiertas evaluadas por reglas; los de B1 en adelante necesitan el tutor o rúbricas (sección 14).

### 10.6 Español mexicano y variación

**Cinco categorías.** Todo contenido que no sea neutro lleva una etiqueta de una de estas categorías (blueprint §3.4):

| Categoría | Definición | Se enseña para | Ejemplos | Regla |
|---|---|---|---|---|
| 1. Español mexicano de referencia | Uso general culto e informal del centro de México, comprendido en todo el país | Comprensión y producción | *carro, celular, jugo, ustedes, ¿mande?, ahorita, platicar, recámara* | Es la base por defecto de todo el curso |
| 2. Variación dentro de México | Usos de una región del país | Comprensión desde B1; producción si el estudiante la elige | Norte: *troca*; Yucatán: *¡bomba!*; occidente: *¡ira!*; *lonche* | Etiqueta con región; nunca presentado como general [V] |
| 3. Otros países | Usos de otras variedades del español | Comprensión desde B1 (léxico) y B2 (gramática: *vosotros, vos*) | *coche, ordenador, vosotros, vos tenés, guagua, chévere* | Nunca se marca como error (blueprint §3.4); se acepta con nota |
| 4. Coloquial o local | Usos informales, juveniles o de un grupo | Comprensión; producción en contextos seguros | *¿qué onda?, chido, güey, neta, chamba, no manches* | Etiqueta de registro y de contexto (con quién sí, con quién no) [V] |
| 5. Registro | Formal, neutro, informal, vulgar | Según nivel | *disculpe* frente a *perdón*; *quedo a sus órdenes*; malas palabras | Toda forma no neutra se etiqueta; lo vulgar solo para reconocimiento |

**Reglas.**
1. **Nada regional se presenta como universal**, ni lo mexicano como «el español».
2. **La respuesta válida en cualquier variedad mayor se acepta**, con nota si no es mexicana (blueprint §3.4).
3. **La etiqueta acompaña a la palabra** en la tarjeta, la lección y el tutor, con el mismo vocabulario de etiquetas (lo define el sistema de vocabulario).
4. **El albur y las malas palabras** se explican para que el estudiante los reconozca y los evite; nunca se practican en producción.
5. **Los contenidos de las categorías 2 y 4 se validan con especialista** antes de publicarse (sección 15).

---

## 11. Dependencias (resumen)

El detalle está en [`SOBREMESA_DEPENDENCIAS_CURRICULARES.md`](SOBREMESA_DEPENDENCIAS_CURRICULARES.md). Las cadenas críticas, que determinan el orden de los cursos, son:

1. **Alfabetización → todo:** F01–F23 (Pre-A1) son prerrequisito de cualquier lección con lectura o escritura. Quien salta Pre-A1 con la comprobación (D3) los tiene con evidencia.
2. **Presente → subjuntivo:** G11–G13 → G30 → G58 → G59–G62 → G70–G74 → G75 → G76–G79. El subjuntivo se forma desde la primera persona del presente; el imperfecto de subjuntivo desde la tercera plural del pretérito.
3. **Pasado:** G35 → G36 → G38 → G51 → G54 → G78 → G79.
4. **Pronombres:** G05 → G15 → G41 → G42 → G43 → G63; G62 necesita además G58.
5. **Futuro e hipótesis:** G14 → G55 → G56 → G57 → G76.
6. **Discurso:** G65 → G85 → G93 → C1.3.1.

**Contenido paralelo** (puede tomarse en cualquier orden dentro de su nivel): unidades de vocabulario temático sin gramática nueva (por ejemplo A1.2.7 y A1.2.8), el recorrido profesional, la biblioteca de lectura amplia y el Journal.

---

## 12. Secuencia de introducción y revisión

### 12.1 Los ocho papeles curriculares
Los ocho estados que pide la tarjeta son **papeles que un concepto tiene en una unidad** (K4). Para cada concepto, el currículo dice en qué unidades tiene cada papel. El estado del estudiante lo calcula el sistema de evidencia (siete etapas, blueprint §4.2) y la pantalla lo muestra con cuatro etiquetas (*Nuevo, Practicando, Lo entiendo, Lo uso*).

| Papel | Qué ocurre con el concepto en esa unidad | Etapa de evidencia que puede producir | Ejemplo con G51 (pretérito/imperfecto) |
|---|---|---|---|
| **Introducción** | Se presenta (exposición y, si hace falta, explicación) | 1–2 | B1.1.1.1–2 |
| **Práctica inicial** | Práctica guiada en la misma unidad | 3–4 | B1.1.1.3 |
| **Recuperación** | Se pide sin ayudas | 5 | B1.1.1.5, B1.1.1.6 |
| **Consolidación** | Aparece en la unidad siguiente en otro contexto | 5–6 | B1.1.2 |
| **Revisión** | Vuelve por el repaso espaciado y en el calentamiento | 5–6 espaciadas | Repaso tras 1, 3, 7… días (blueprint §8) |
| **Ampliación** | Se extiende a usos nuevos | 1–4 (de la ampliación) | B2.2.3 (con pluscuamperfecto) |
| **Transferencia** | Se usa en una situación o habilidad nueva sin que sea el foco | 6 | B1.3.6.3, C1.1.3.3 |
| **Evaluación** | Entra en una comprobación de unidad, curso o nivel | 6–7 | B1.1.5.4, B1.3.6.4 |

### 12.2 Reglas de reaparición [D]
1. **Todo concepto con papel de introducción tiene al menos un papel de consolidación en las dos unidades siguientes** y uno de transferencia antes de terminar el nivel. Si no, el currículo está incompleto (lo comprueba la sección 16).
2. **La revisión no la fija el currículo**, la fija el repaso espaciado según la evidencia del estudiante (blueprint §8). El currículo solo garantiza que el concepto **aparezca** en textos y escenarios posteriores para que la revisión ocurra en contexto.
3. **Los contrastes difíciles** (G08, G20, G51, G58 frente a indicativo, G44) tienen papel de consolidación en al menos tres unidades y entran en la práctica intercalada (Tarjeta 03 §3.9).
4. **La ampliación nunca reemplaza la consolidación:** no se amplía un concepto que el estudiante no ha recuperado (regla de exigencia).
5. **El vocabulario** de una unidad reaparece como exposición en los textos de al menos dos unidades posteriores del mismo nivel.

La tabla de papeles por concepto está en el documento de dependencias, sección 4.

---

## 13. Evaluación por nivel

### 13.1 Seis dimensiones
| Dimensión | Qué demuestra | Actividades | Cuenta para dominio |
|---|---|---|---|
| Reconocimiento | Lo identifica entre opciones | OM | No (M9) |
| Comprensión | Entiende su significado | TM, CC | TM sí; CC no |
| Recuperación independiente | Lo recuerda sin ayuda | TS, TM, DI | Sí |
| Producción | Lo produce en una oración o turno propio | OP, EC, JO | Sí |
| Aplicación | Lo usa en un contexto nuevo con un fin | EC, LG, AU, RB | Sí |
| Retención | Lo sigue sabiendo días o semanas después | Cualquiera de las anteriores, espaciada | Sí (es la condición de espaciado del blueprint §7.3) |

Estas dimensiones no son un orden obligatorio (M8): se siguen las siete etapas del blueprint.

### 13.2 Criterios por nivel en ocho áreas

| Área | Pre-A1 | A1 | A2 | B1 | B2 | C1 | C2 |
|---|---|---|---|---|---|---|---|
| Vocabulario | Escribe desde imagen y entiende al oír las palabras de PA.1.8 | Recupera sin ayuda el núcleo de cada unidad | Lo usa en oraciones propias | Combina con colocaciones frecuentes | Elige por registro | Precisión y matiz | Lenguaje figurado y estilístico |
| Gramática | — (M1) | Forma correcta en oraciones propias de G01–G28 | G30–G50 en oraciones y textos breves | Contrastes (G51, G58) en textos propios | Subjuntivo en cláusulas y correlación | Sistema completo sin errores que afecten al sentido | Control estilístico |
| Pronunciación | Dictado sin errores de sonido; lectura en voz alta (práctica) | Inteligible en frases conocidas (práctica) | Inteligible en habla preparada (práctica) | Inteligible sin preparar (práctica) | Entonación adecuada (práctica) | Prosodia expresiva (práctica) | — |
| Comprensión auditiva | Palabras y saludos | Diálogos lentos | Velocidad normal, temas conocidos | Velocidad natural | Medios | Nativos entre sí | Todo |
| Expresión oral | Práctica (M6) en todos los niveles hasta validar la voz | | | | | | |
| Comprensión lectora | Decodificación | Textos de 50–150 palabras | 200–400 | 400–800 | Auténticos | Literatura y académicos | Todo |
| Expresión escrita | Palabras | Mensajes de 20–80 palabras | Párrafo, correo informal | Varios párrafos | Correo formal, argumentación | Ensayo, informe | Estilo propio |
| Conversación | Saludo | Escenario previsible logrado | Escenario con preguntas del otro | Escenario con complicación | Debate, negociación | Registro cambiante | Mediación |

### 13.3 Reglas
1. **La opción múltiple nunca otorga dominio** (M9).
2. **Completar una unidad no demuestra competencia:** la unidad terminada muestra *Practicando*.
3. **Las comprobaciones no bloquean** (M2, blueprint §7.6); cambian el nivel mostrado por habilidad.
4. **Se permite un nivel distinto por habilidad.** El perfil del estudiante muestra, por ejemplo, «Lectura B1 · Escritura A2 · Habla: práctica».
5. **Las comprobaciones evalúan días después de la enseñanza** (Tarjeta 03 §5.2, regla 4).
6. **Los objetivos abiertos** (B1 en adelante) se evalúan con rúbrica (M3); sin rúbrica, «sin evaluar».
7. **Los datos reales calibrarán** cuántos ítems tiene cada comprobación y qué umbral se exige [P]; el blueprint de evaluación lo define.

---
## 14. Conexión con lecciones, juegos e IA

Este mapa no diseña lecciones, juegos ni conversaciones. Define **qué información tendrá que leer cada sistema** del currículo en TypeScript (Tarjeta 02 §7.4).

### 14.1 Información por elemento curricular
| Elemento | Campos que el currículo debe declarar |
|---|---|
| Nivel | id, nombre, promesa (sección B de cada nivel), cursos |
| Curso | id, nombre, unidades, comprobación de curso |
| Unidad | id, título, objetivos «puedo…» con habilidad, prerrequisitos (unidades y conceptos), temas en espiral, escenario, comprobación, contenido paralelo |
| Lección | id, perfil, objetivo principal, conceptos nuevos, conceptos que reutiliza, prerrequisitos adicionales, habilidades, evidencia esperada, ayudas disponibles, duración estimada |
| Concepto | id permanente, tipo (léxico, gramatical, fonológico, pragmático), etiqueta de variedad y registro, prerrequisitos con tipo de relación, papeles por unidad (sección 12), profundidad esperada por nivel (sección 10.1), `error_tags` previstos |
| Objetivo | id, texto «puedo…», habilidad, conceptos que lo sostienen, evidencia que lo cumple, rúbrica (M3) si es abierto |

### 14.2 Lecciones
El reproductor de lecciones (ítem 12) recibe una lección con su perfil y construye los pasos del blueprint §5.2. Del currículo toma: qué es nuevo (entra de una sola vía), qué conceptos vencidos del estudiante puede usar en el calentamiento, qué ayudas ofrecer y qué evidencia registrar.

### 14.3 Juegos
- **Un juego es un formato de actividad ligado a un objetivo**, no un contenido aparte (K3). Se diseña en un blueprint posterior.
- **Se usa solo cuando sirve al objetivo.** Ejemplos en este mapa: describir y adivinar personas (A1.1.4.5), mapa para seguir indicaciones (A1.2.5.5), «Nunca he…» (B1.1.3.4), reconstruir una historia (B2.2.3.3). No se fuerza un juego en cada tema.
- **La evidencia la da la actividad, no el juego:** un juego de elegir opciones registra OM (sin dominio); uno que exige escribir o decir sin ayuda registra TS, DI, OP o EC.
- **La gamificación no ordena el currículo:** el selector nunca adelanta o retrasa una unidad porque tenga mejor juego.
- Un juego declara: objetivo y conceptos, actividad de evidencia, ayudas que ofrece, nivel mínimo.

### 14.4 Tutor de IA
Cuando exista (ítem 26), el tutor lee del currículo y del estado del estudiante:
- **Nivel y unidad actual** por habilidad.
- **Conceptos dominados, en práctica y no introducidos.** Aplica la regla de exigencia (blueprint §4.3): puede exponer cualquier cosa, pero solo exige reconocer lo introducido y producir lo que está en etapa ≥4 con prerrequisitos en etapa ≥3.
- **Vocabulario y estructuras aprendidos**, para que su lenguaje tenga la cobertura de M4 (95 % con glosas) y no introduzca estructuras que el estudiante no ha visto sin glosarlas.
- **Objetivos de la unidad y del escenario,** con sus criterios de éxito.
- **Etiquetas de variedad y registro**, para no presentar lo regional como general.
- **Errores frecuentes del estudiante** (`error_tags`), para retroalimentar sin corregir todo (Tarjeta 03 §3.15).

El tutor no cambia la secuencia, no marca dominio por su cuenta (sus evaluaciones son evidencia sujeta a las reglas del blueprint §11) y no evalúa la voz hasta su validación (M6).

### 14.5 Evaluaciones
Las comprobaciones de unidad, curso y nivel se generan desde los objetivos y conceptos declarados, con las actividades de la columna «Evidencia». Las rúbricas de M3 se asocian a objetivos, no a lecciones.

---

## 15. Validación por especialistas

### 15.1 Obligatoria antes de publicar el contenido afectado
| Contenido | Motivo | Especialista | Riesgo si no se valida | Prioridad |
|---|---|---|---|---|
| Pares mínimos, grabaciones y descripción de sonidos de Pre-A1 (F01–F29) | Son el modelo que el estudiante imita; D1 exige audio nativo | Fonetista del español mexicano y locutores nativos | Fosilizar una pronunciación errónea desde el primer día | Alta (ítems 9 y 12) |
| Realización de /x/, aproximantes, *x* y *tl* (F09–F13, F18, F19) | Descripciones variables en la bibliografía; nahuatlismos | Fonetista; especialista en náhuatl para topónimos | Enseñar pronunciaciones incorrectas de nombres de lugar | Alta |
| Etiquetas de registro y región de Pre-A1–A2 (*mande, ¿qué onda?, güero, chaparro, depa, gripa, jitomate, camión*) | Afectan cómo el estudiante se presenta socialmente | Lingüista o profesor de ELE mexicano | Ofender o sonar fuera de lugar | Alta |
| Asignación de puntos gramaticales a niveles (sección 10.2) | Coherencia con el MCER y el PCIC adaptada a México | Profesor de ELE con experiencia en el PCIC | Niveles inflados o desiguales frente a otros cursos | Alta (ítem 10) |
| Comprobación para saltar Pre-A1 (PA.1.9.6) y comprobaciones de nivel | Deciden qué ve el estudiante y su nivel mostrado | Especialista en evaluación de lenguas | Saltos mal calibrados; niveles mostrados falsos | Alta |
| Rúbricas de habilidad (M3) | Base de la evaluación B1–C2 | Especialista en evaluación con experiencia en el MCER | Marcar como cumplidos objetivos no logrados | Alta (antes de B1) |
| Albur, doble sentido, malas palabras (P16, P20; C1.2.2) | Riesgo de contenido ofensivo o mal explicado | Lingüista mexicano; revisión editorial | Contenido inapropiado o estereotipado | Alta (antes de C1) |
| Variación dentro de México (F34, C2.2.1) y lenguas originarias | Riesgo de estereotipos | Dialectólogo; especialistas en lenguas originarias | Representaciones inexactas o estigmatizantes | Alta (antes de B1 para F34) |

### 15.2 Durante el desarrollo de cada fase
| Contenido | Motivo | Especialista | Riesgo | Prioridad |
|---|---|---|---|---|
| Textos graduados y su cobertura léxica (M4) | Que respeten el nivel y suenen naturales | Profesor de ELE; editor | Textos demasiado difíciles o artificiales | Media |
| Referentes culturales (fonda, tianguis, quinceañera, trámites, INE, CURP) | Exactitud y actualidad | Revisor cultural mexicano | Información desactualizada o estereotipada | Media |
| Uso mexicano del pretérito frente al perfecto (G53) y de *a lo mejor* (G74) | Descripciones variables | Lingüista | Reglas presentadas como absolutas | Media |
| Vocabulario profesional (PR), incluido el de cumplimiento y productos de bienestar | Terminología del sector | Especialista del sector y revisor legal | Errores con consecuencias laborales o legales | Media |
| Variedades de otros países (F35, G104, B2.3.5, C2.2.2) | Exactitud | Lingüista hispanista | Caricaturas de otras variedades | Media |
| Selección de textos literarios (C1.3.3, C2.2.4) | Calidad y derechos de autor | Especialista en literatura; revisión legal | Infringir derechos; selección poco representativa | Media [P] |
| Fuente de frecuencia léxica | Orden del vocabulario dentro de cada campo | Lingüista de corpus | Orden arbitrario | Baja |
| Habla juvenil y de internet (C2.1.1) | Cambia rápido | Revisor joven nativo | Contenido anticuado | Baja |

---

## 16. Control de calidad

Revisión hecha con la lista de la tarjeta. Un componente se marca **completo** solo si tiene contenido sustancial, no solo un título o una lista superficial.

| Requisito de la tarjeta | Estado | Dónde |
|---|---|---|
| Fuentes revisadas y contradicciones identificadas con recomendación | Completo | 0.1–0.3 |
| Jerarquía Nivel → Curso → Unidad → Lección → Objetivos | Completo | 1.1, K1, K2 |
| Pre-A1 propio y su relación con el MCER sin presentarlo como nivel formal | Completo | 1.2 |
| Número de cursos justificado por nivel | Completo | 1.1 |
| Unidades temáticas y lingüísticas | Completo para todos los niveles | 2–9 |
| Cada lección con id, objetivo, conceptos, conocimientos previos, habilidades, relación y evidencia | **Completo para Pre-A1, A1 y A2.** B1 y B2 tienen id, perfil, objetivo, conceptos, habilidades y evidencia, con previos y relación por la regla 1.4 y los prerrequisitos de unidad. **C1, C2 y el recorrido profesional tienen la secuencia de lecciones con perfil, objetivo y evidencia, pero no el detalle de conceptos por lección** | 2–9; límite declarado en 17.2 |
| Resultados por nivel en las seis áreas de la tarjeta | Completo | Sección B de cada nivel |
| Plantilla A–O por nivel | Completo; en B1–C2 algunas secciones H–L se agrupan | 2–8 |
| Mapa de vocabulario con clases, colocaciones, idiomas, figurado, abstracto, académico, profesional, registro, variación, 8 niveles de profundidad, organización y continuidad | Completo | 10.1 |
| Mapa gramatical con introducción, prerrequisitos, explicación, práctica, aplicación, revisión, ampliación, dominio y dificultades | Completo (G00–G105) | 10.2 |
| Mapa de pronunciación con las seis capacidades, variación legítima y revisión fonética | Completo (F01–F42) | 10.3 |
| Cuatro habilidades con progresión separada e integración | Completo | 10.4 |
| Conversación y pragmática de saludos a humor e ironía, con registros y sin preguntas predeterminadas | Completo | 10.5 |
| Español mexicano y variación en cinco categorías | Completo | 10.6 |
| Dependencias con grafo editable | Completo | Documento complementario |
| Ocho estados de seguimiento | Completo como papeles curriculares (K4); tabla por concepto en el documento complementario | 12, DEP §4 |
| Evaluación por nivel, seis dimensiones, ocho áreas | Completo | 13 |
| Conexión con lecciones, juegos e IA sin diseñarlos | Completo | 14 |
| Tabla de validación por especialistas separada en obligatoria y durante el desarrollo | Completo | 15 |
| Sin lecciones escritas, juegos, conversaciones de IA, código ni cambios técnicos | Cumplido | Todo el documento |
| Sin descriptores del MCER inventados ni copiados | Cumplido: se nombran escalas, no se reproduce su texto | Sección B de cada nivel |
| Sin cantidades arbitrarias de palabras, lecciones o cursos | Cumplido: no hay metas de palabras; los conteos de lecciones son consecuencia de los objetivos y pueden cambiar | 1.1, 10.1 |
| Completar no es dominar | Cumplido | 1.5, 13.3 |
| La gamificación no determina el orden | Cumplido | 1.5, 14.3 |

**Comprobaciones internas hechas:** cada código G, F y P citado en una lección existe en su tabla; cada prerrequisito de unidad se enseña antes que la unidad (excepto los marcados como reconocimiento, K7 y K8); cada unidad de A1–B2 termina en escenario o comprobación; los ejemplos de la Tarjeta 03 están en su lugar (A1.2.2, B1.1.1, C1.2.1).

---

## 17. Decisiones pendientes y limitaciones

### 17.1 Decisiones de Addie
Addie aprobó las cinco recomendaciones el 25 de noviembre de 2026.

| # | Decisión | Decidido |
|---|---|---|
| **CU1** · Decidido (Addie, 25/11) | Adoptar «curso» como agrupación con nombre y comprobación de curso, sin pestaña nueva (K1) | Sí. Es una agrupación de datos, no cambia la navegación de PD4 |
| **CU2** · Decidido (Addie, 25/11) | Pluscuamperfecto: reconocimiento en B1 y producción en B2 (K7) | Sí. Respeta el blueprint y la regla de exigencia |
| **CU3** · Decidido (Addie, 25/11) | Mostrar el nivel por habilidad («Lectura B1 · Escritura A2 · Habla: práctica») | Sí. Es la consecuencia de M2, M3 y M6 |
| **CU4** · Decidido (Addie, 25/11) | Recorrido profesional visible solo si el estudiante declara un objetivo laboral | Sí, con acceso abierto desde *Vocabulario* como hoy |
| **CU5** · Decidido (Addie, 25/11) | Albur y malas palabras: solo reconocimiento en C1, sin producción | Sí |

Ninguna cambia una decisión aprobada anteriormente.

### 17.2 Limitaciones declaradas
1. **Detalle de lecciones B1–C2 y del recorrido profesional.** El detalle completo por lección se escribe en el blueprint curricular de cada fase. No se presenta como terminado.
2. **Asignación tarjeta por tarjeta.** Este mapa nombra los mazos que alimentan cada nivel; asignar las 6.697 tarjetas a unidades y conceptos es trabajo del ítem 10 (blueprint §14). Allí se verá dónde falta contenido (Pre-A1, C1, C2 casi completos) y dónde sobra.
3. **Referencias externas.** Las menciones del MCER, su volumen complementario, el PCIC y la *Ortografía* de 2010 se hicieron sin consultar los textos en esta tarea; un especialista debe verificar la correspondencia antes de publicar las promesas de nivel [V].
4. **Duración.** No se dan horas por nivel; se calibrarán con datos.
5. **Lengua materna.** Las dificultades se describen sobre todo para hablantes de inglés; las de otras lenguas son indicativas.
6. **Expresión oral.** Sin evidencia hasta la Fase 3 (M6); todos los objetivos orales se muestran como práctica.

### 17.3 Cómo sirve este documento a los siguientes
| Documento o ítem | Qué toma de aquí |
|---|---|
| Ítem 10, currículo en datos | Jerarquía, identificadores, campos de la sección 14.1, mazos por nivel |
| Ítem 11, evidencia y dominio | Códigos de evidencia (1.4), escala de profundidad (10.1), seis dimensiones (13.1) |
| Ítem 12, reproductor de lecciones y Pre-A1 | Sección 2 completa; perfiles; ayudas |
| Blueprints de vocabulario, gramática y pronunciación | 10.1, 10.2, 10.3 |
| Blueprint de evaluación | Sección 13; rúbricas M3; validación 15 |
| Blueprint de juegos | 14.3 |
| Tutor de IA (ítem 26) | 14.4; 10.5; 10.6 |
| Journal (ítem 25) | Preguntas de Journal por unidad (columna Evidencia, JO) |
