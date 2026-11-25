# Sobremesa — Metodología de aprendizaje (Tarjeta 03)

**Fecha:** 25 de noviembre de 2026
**Estado:** aprobado por Addie el 25 de noviembre de 2026, con las decisiones M1, M2, M3 y M6 (sección 11). M4, M5 y M7–M9 quedan como recomendaciones vigentes hasta que Addie indique otra cosa. Solo documentación: no cambia código, base de datos, arquitectura, autenticación, infraestructura, pantallas ni identidad visual.
**Lugar en la documentación:** documento especializado (Nivel 3) del **Sistema 2, cómo se enseña** (Tarjeta 00 §5; blueprint §2.2). También fija los criterios pedagógicos que conectan la enseñanza con el Sistema 3 (cómo se mide), sin cambiar la regla de dominio del blueprint §7.3.
**Respeta, en este orden:** [Tarjeta 00](TARJETA_00.md) (Nivel 1) → [Master Product Blueprint](MASTER_PRODUCT_BLUEPRINT.md) (Nivel 2, aprobado completo el 24/11) → [Requisitos del producto, Tarjeta 02](SOBREMESA_REQUISITOS_DEL_PRODUCTO.md) → [auditoría aprobada](../SOBREMESA_AUDITORIA_DEL_PROYECTO.md).

## Cómo leer este documento

**Qué es.** La referencia permanente de *cómo* enseña Sobremesa: qué principios gobiernan cada lección, qué métodos se usan, cuándo y para qué, cómo cambian de Pre-A1 a C2 y cómo se distingue aprender de solo completar actividades. Las lecciones, actividades, evaluaciones, el motor de repaso y el tutor de IA se diseñan contra este documento.

**Qué no es.** No es el currículo (qué se enseña y en qué orden: Tarjeta 04, mapa curricular), no es la arquitectura de lecciones ni el diseño de pantallas, y no cambia ninguna decisión aprobada. Donde encontré una tensión con documentos superiores, la sección 11 la describe y recomienda una solución; no la resuelve por su cuenta.

**Tres tipos de afirmación.** Para cumplir la petición de la tarjeta de separar ciencia, pedagogía y diseño, cada afirmación importante lleva una marca:

| Marca | Significa | Ejemplo |
|---|---|---|
| **[E]** | **Evidencia empírica**: resultado de investigación publicada, normalmente con metaanálisis o revisiones | Recuperar información de la memoria mejora la retención más que volver a estudiarla (Roediger y Karpicke, 2006; Rowland, 2014) |
| **[P]** | **Principio pedagógico** reconocido en la enseñanza de lenguas, con apoyo teórico o práctico amplio pero sin un resultado experimental único que lo demuestre | Las tareas comunicativas deben tener un resultado que no sea solo practicar una forma |
| **[D]** | **Decisión de diseño de Sobremesa**: una elección del producto, coherente con [E] y [P] pero que podría ser distinta | Un concepto vuelve al repaso con un tipo de actividad diferente al de la última vez |

Las citas usan (Autor, año) y remiten a la bibliografía de la sección 10.2. La sección 10.3 dice qué referencias se comprobaron en línea al escribir este documento.

**Vocabulario del documento.** Se usan los términos ya aprobados: *nivel, unidad, objetivo («puedo…»), concepto, lección, actividad, evidencia, etapa (1–7), dominio receptivo y productivo* (blueprint §2, §4.2, §7). Los estados que ve el estudiante son *Nuevo, Practicando, Lo entiendo, Lo uso* (blueprint §7.5). «Con ayuda» significa con pista, traducción, banco de palabras, modelo para copiar o audio lento o repetido (blueprint §5.3).

## Contenido

1. [Principios fundamentales](#1-principios-fundamentales)
2. [Modelo general de enseñanza](#2-modelo-general-de-enseñanza)
3. [Los 17 métodos](#3-los-17-métodos)
4. [Progresión metodológica Pre-A1 – C2](#4-progresión-metodológica-pre-a1--c2)
5. [Integración de los métodos](#5-integración-de-los-métodos)
6. [Ejemplos de unidades educativas](#6-ejemplos-de-unidades-educativas)
7. [Reconocimiento, comprensión, recuperación, producción, aplicación y retención](#7-reconocimiento-comprensión-recuperación-producción-aplicación-y-retención)
8. [Errores pedagógicos que Sobremesa debe evitar](#8-errores-pedagógicos-que-sobremesa-debe-evitar)
9. [Criterios de calidad educativa y lista de verificación](#9-criterios-de-calidad-educativa-y-lista-de-verificación)
10. [Fuentes y fundamento pedagógico](#10-fuentes-y-fundamento-pedagógico)
11. [Contradicciones y decisiones pendientes](#11-contradicciones-y-decisiones-pendientes)
12. [Cómo sirve este documento a los siguientes](#12-cómo-sirve-este-documento-a-los-siguientes)

---

## 1. Principios fundamentales

Estos doce principios gobiernan todo lo demás. Si un método, lección o función contradice uno de ellos, el principio manda (después de la Tarjeta 00 y el blueprint).

### Principio 1. El aprendizaje es progresivo

**Qué significa.** Cada concepto se apoya en conocimientos y habilidades que el estudiante ya desarrolló. [P] Los conocimientos previos determinan qué se puede entender de una explicación nueva; la carga cognitiva de material nuevo aumenta cuando faltan esquemas previos (Sweller, 1988). [E]

**En Sobremesa.** El currículo es un grafo de prerrequisitos entre conceptos (Tarjeta 02 §7.3). Ninguna lección pide producir un concepto cuyos prerrequisitos no estén al menos en etapa 3 (blueprint §4.3), y el validador del currículo lo comprueba en CI (Tarjeta 02 §9). Cuando el estudiante tiene dificultades, primero se revisa el prerrequisito más débil, no se repite la pregunta (Tarjeta 00 §7; blueprint §4.6). [D]

### Principio 2. La comprensión precede a la exigencia de producción independiente

**Qué significa.** Mientras el estudiante no tiene las herramientas para producir algo, se le pide entenderlo, no producirlo. La comprensión de input es condición necesaria para la adquisición (Krashen, 1985; Long, 1996), aunque no suficiente (Swain, 1985). [P/E]

**En Sobremesa.** Se distinguen cuatro grados de exigencia: **exponer** (puede aparecer cualquier lenguaje del nivel, con apoyo), **pedir reconocer** (solo lo introducido), **pedir producir con ayuda** (desde etapa 4) y **pedir producir sin ayuda** (desde que hubo práctica guiada). Esta es la regla de exigencia del blueprint §4.3, aplicada a cada actividad. [D]

### Principio 3. Instrucción explícita y adquisición por exposición se complementan

**Qué significa.** Ni solo reglas ni solo exposición. Los metaanálisis encuentran ventajas de la instrucción explícita sobre la implícita en resultados medidos (Norris y Ortega, 2000; Goo et al., 2015; Spada y Tomita, 2010), pero la instrucción explícita no sustituye la gran cantidad de input necesaria para el uso fluido (Lightbown y Spada, 2013). [E]

**En Sobremesa.** Cada concepto tiene una explicación validada (Tarjeta 02 §9) y, además, aparece muchas veces en lecturas, diálogos y audios antes y después de enseñarse. La sección 2.3 define cuándo va primero el ejemplo y cuándo la regla. [D]

### Principio 4. Vocabulario, gramática, pronunciación y habilidades se desarrollan integrados

**Qué significa.** Las palabras se aprenden con su sonido, su forma escrita, su gramática (género, conjugación, construcción) y su uso; la gramática se practica con vocabulario conocido; la pronunciación se enseña con palabras útiles. [P]

**En Sobremesa.** Cada unidad tiene objetivos en las cuatro habilidades (blueprint §3.3; validador de Tarjeta 02 §7.3). Cada lección declara qué conceptos léxicos, gramaticales y fonológicos introduce, practica y evalúa (Tarjeta 02 §8). No hay «módulo de gramática» separado del resto. [D]

### Principio 5. Uso activo frecuente, no solo reconocimiento

**Qué significa.** Producir lenguaje obliga a procesar la forma de una manera que comprender no exige (hipótesis del output, Swain, 1985) [P], y recuperar de la memoria fortalece el recuerdo (Karpicke y Roediger, 2008). [E]

**En Sobremesa.** Toda lección con contenido nuevo termina con al menos una actividad de recuperación sin opciones o de aplicación (etapas 5–6), salvo las lecciones de exposición de Pre-A1, donde la producción es repetir sonidos y escribir letras. La opción múltiple sirve para introducir y comprobar, nunca para dominar (Addie, 24/11). [D]

### Principio 6. De la práctica guiada a la comunicación independiente

**Qué significa.** El apoyo («andamiaje») se da al principio y se retira gradualmente (Wood, Bruner y Ross, 1976). [P] El apoyo que ayuda a un principiante estorba a un estudiante avanzado (efecto de inversión de la pericia, Kalyuga et al., 2003). [E]

**En Sobremesa.** Cada concepto recorre ayudas decrecientes: modelo completo → banco de palabras → primera letra o pista → sin ayuda → en contexto nuevo. Una respuesta con ayuda se registra como etapa 4 (blueprint §5.3). La sección 2.4 define cuándo se retira la ayuda. [D]

### Principio 7. El error es información, no castigo

**Qué significa.** Los errores muestran qué entiende el estudiante y qué le falta; muchos son propios de la etapa de desarrollo (Lightbown y Spada, 2013; Pienemann, 1998). [E/P] La retroalimentación correctiva ayuda al aprendizaje (Li, 2010; Lyster y Saito, 2010). [E]

**En Sobremesa.** Cada error recibe una razón breve al nivel del estudiante (blueprint §5.4), se etiqueta con un `error_tag` (Tarjeta 02 §9) y alimenta el repaso y la ayuda por dificultad. Nunca hay pantallas rojas, vidas perdidas ni mensajes de fracaso (blueprint §12.2). [D]

### Principio 8. Repetir fortalece sin volverse una serie interminable de ejercicios

**Qué significa.** Las palabras y estructuras necesitan muchos encuentros (Webb, 2007; Nation, 2013) [E], pero la repetición idéntica produce poca mejora adicional y desmotiva. La variación de contexto y de tarea favorece la transferencia. [P]

**En Sobremesa.** Lo que vuelve, vuelve de otra forma: otra actividad, otro contexto, otra habilidad (blueprint §8.4). Repetir una ronda en la misma sesión es práctica y no suma éxitos espaciados (blueprint §7.1). El repaso tiene tope por sesión (blueprint §8.5). [D]

### Principio 9. El progreso refleja habilidades demostradas

**Qué significa.** El rendimiento durante una sesión no es un buen indicador del aprendizaje duradero (Soderstrom y Bjork, 2015). [E]

**En Sobremesa.** El progreso se calcula a partir de evidencia independiente, en varios tipos de actividad y en días distintos (blueprint §7.3). Ni el tiempo de uso, ni las lecciones completadas, ni la opción múltiple, ni las tarjetas autoevaluadas otorgan dominio. [D]

### Principio 10. Adaptar al estudiante sin alterar la secuencia curricular

**Qué significa.** Se adapta *cómo* se enseña (ritmo, ejemplos, cantidad de práctica, explicaciones), no *qué* ni en qué orden de prerrequisitos (Tarjeta 00 §5, §11). [D]

**En Sobremesa.** El Sistema 2 varía; el Sistema 1 no. El tutor y el selector del siguiente paso trabajan dentro del grafo (Tarjeta 02 §7.3, §12.3). Ver método 3.16. [D]

### Principio 11. Conocimiento del idioma y uso en situaciones reales

**Qué significa.** Saber una regla no equivale a poder usarla en tiempo real: el conocimiento explícito y el implícito se miden y se comportan de forma distinta (Ellis, 2005). [E] La competencia comunicativa incluye conocimiento gramatical, sociolingüístico, discursivo y estratégico (Canale y Swain, 1980). [P]

**En Sobremesa.** Cada unidad termina en una situación mexicana concreta (pedir en una fonda, quejarse con el casero, explicar un trámite) y cada objetivo es un «puedo…» observable (blueprint §2.1). [D]

### Principio 12. Las cuatro habilidades se mantienen equilibradas

**Qué significa.** Comprensión auditiva, lectura, expresión oral y escritura se desarrollan a lo largo de todos los niveles, aunque no al mismo ritmo. [P]

**En Sobremesa.** Cada unidad cubre las cuatro (validador). El progreso se muestra por habilidad y las habilidades pueden ir a niveles distintos (Tarjeta 02 §11): nadie queda bloqueado en lectura por no poder hablar todavía. El selector favorece la habilidad más débil en el repaso (blueprint §8.4). [D] **Limitación actual:** hasta que la comprobación de voz se valide, la expresión oral no genera evidencia de dominio (blueprint §9.5); ver sección 11, M6.

---

## 2. Modelo general de enseñanza

### 2.1 Las once etapas y su relación con las siete etapas del blueprint

La tarjeta describe once etapas pedagógicas. Son **momentos de enseñanza** (Sistema 2). Las siete etapas del blueprint §4.2 son **estados de evidencia del estudiante** (Sistema 3). Se relacionan así:

| # | Etapa pedagógica (Tarjeta 03) | Qué hace el estudiante | Paso de lección (blueprint §5.2) | Etapa de evidencia que puede producir |
|---|---|---|---|---|
| 1 | Exposición a lenguaje nuevo | Escucha, ve o lee el lenguaje en una escena o diálogo | 1. Introducir | 1 Introducción |
| 2 | Comprensión inicial | Entiende el significado general con apoyo de imagen, contexto o glosa | 1–2 | 1–2 |
| 3 | Instrucción explícita (si hace falta) | Recibe una explicación breve con ejemplos | 1. Introducir | 1 |
| 4 | Identificación de patrones | Observa, compara, descubre la regularidad (con o sin guía) | 2–3 | 2 Comprensión |
| 5 | Práctica guiada | Usa el concepto con apoyo | 3–4 | 3 Reconocimiento, 4 Práctica guiada |
| 6 | Recuperación sin apoyo | Lo recuerda sin opciones ni pistas | 5. Independiente | 5 Recuperación independiente |
| 7 | Aplicación en otros contextos | Lo entiende o usa en un texto, audio o situación nueva | 6. Aplicar | 6 Aplicación |
| 8 | Comunicación significativa | Lo usa para lograr algo en un intercambio | 6. Aplicar (escenario) | 6 |
| 9 | Retroalimentación correctiva | Recibe información sobre su respuesta | En toda la lección | — (acompaña a todas) |
| 10 | Consolidación y revisión | Lo encuentra de nuevo días después, en otras formas | 0. Calentamiento; repaso | 5–6 espaciadas |
| 11 | Evaluación del dominio | El sistema reúne evidencia suficiente | Comprobaciones de unidad y nivel | 7 Dominio demostrado |

La retroalimentación (9) no es un paso: acompaña a todas las etapas en las que el estudiante responde. La consolidación (10) y la evaluación (11) casi nunca ocurren en la misma lección que la exposición (1): ocurren en días posteriores, porque el dominio exige tiempo (blueprint §7.3). [D]

### 2.2 No hay una secuencia obligatoria idéntica

Las once etapas son un repertorio, no un guion. [D] Cada lección elige las que su objetivo necesita. Para que el diseño no sea arbitrario, se definen **perfiles de lección**. La arquitectura de lecciones (Nivel 3) los detallará; aquí se fijan sus rasgos pedagógicos:

| Perfil | Para qué | Etapas típicas | Etapas que normalmente no usa |
|---|---|---|---|
| **Sonido y letra** (Pre-A1 y puntos de pronunciación) | Percibir, distinguir, leer y producir un sonido o patrón ortográfico | 1, 3, 4, 5 (discriminación), 6 (dictado, leer en voz alta), 9 | 8 |
| **Palabras en escena** | Introducir 6–10 palabras o frases de un tema | 1, 2, 5, 6, 7, 9 | 3 (salvo notas de género o uso) |
| **Gramática** | Enseñar un punto gramatical | 1, 3 o 4 (según 2.3), 5, 6, 7, 9 | 8 en la primera lección del punto |
| **Comprensión** (lectura o escucha) | Entender un texto o audio de la unidad | 1, 2, 7, 9 | 3 |
| **Escenario** | Lograr algo en una situación comunicativa | 7, 8, 9 (diferida) | 3 (solo un recordatorio breve si hace falta) |
| **Repaso integrado** | Consolidar conceptos vencidos dentro de una tarea | 6, 7, 10 | 1, 3 |
| **Comprobación** (unidad o nivel) | Reunir evidencia independiente | 6, 7, 8, 11 | 3, 5 (sin ayudas) |

### 2.3 ¿Primero el ejemplo o primero la regla?

La investigación no da una respuesta única: la instrucción explícita es eficaz tanto para rasgos «simples» como «complejos» (Spada y Tomita, 2010) [E]; los enfoques inductivos y deductivos tienen resultados mixtos según el estudiante y la estructura. [E] La regla de Sobremesa es pragmática [D]:

**Presentar primero un ejemplo comprensible** cuando:
- el significado se deduce del contexto o de la imagen (vocabulario concreto, frases sociales, *¿Me da…?*);
- el patrón es regular y visible en pocos ejemplos (plural con *-s/-es*, *-o/-a* en adjetivos);
- se quiere que el estudiante *note* la forma antes de explicarla (hipótesis de la atención, Schmidt, 1990) [P];
- el estudiante ya tiene la terminología necesaria para entender la regla después.

**Explicar directamente la regla** cuando:
- el contraste no se descubre fácilmente con pocos ejemplos o los ejemplos llevan a una hipótesis equivocada (*ser/estar*, pretérito/imperfecto, *por/para*, subjuntivo);
- la forma es poco visible o poco frecuente en el input (clíticos, concordancia de tiempos) (VanPatten, 2004) [P];
- un error es predecible por transferencia del inglés (*Soy 25 años*, *Estoy aburrido* vs *Soy aburrido*);
- se trata de pronunciación: el estudiante no percibe la diferencia sin que se le señale (la *r* simple, las vocales puras);
- el estudiante es avanzado y pide precisión.

En ambos casos la explicación es corta, usa el lenguaje del estudiante (inglés en los niveles iniciales, según D2), y va seguida de inmediato de ejemplos y práctica. Nunca hay una explicación sin práctica ni una práctica que exija una regla no explicada. [D]

### 2.4 Práctica guiada y retirada de la ayuda

**Se necesita práctica guiada** cuando el estudiante acaba de recibir una explicación, cuando la forma tiene varias piezas que coordinar (conjugación + concordancia + pronombre), y cada vez que la evidencia muestra errores repetidos. [P]

**La ayuda se retira** según la evidencia, no según el tiempo: [D]

| Señal | Siguiente paso |
|---|---|
| 2 respuestas correctas seguidas con ayuda | Se ofrece la misma tarea con menos ayuda (de banco de palabras a escribir con la primera letra) |
| 1 respuesta correcta sin ayuda | La siguiente aparición es en otro tipo de actividad o en contexto |
| Error sin ayuda | Retroalimentación con la razón; un intento más con ayuda parcial; el concepto vuelve más tarde en la sesión |
| 3 errores en dos sesiones | Ayuda por dificultad: prerrequisito más débil, nueva explicación (blueprint §4.6) |

Los números son valores iniciales para calibrar con datos, como los del blueprint. La ayuda siempre está disponible a petición (botón «pista»), pero usarla registra la respuesta como etapa 4. Esto protege la honestidad de la evidencia sin castigar a quien la usa. [D]

### 2.5 Cuándo el estudiante está preparado para el uso independiente

Un concepto se considera **listo para exigir uso independiente** (no dominado) cuando: [D]
1. fue explicado y el estudiante pasó la comprobación de comprensión (etapa 2);
2. tuvo práctica guiada con éxito (etapa 4);
3. sus prerrequisitos están en etapa 3 o más (blueprint §4.3).

Estar listo permite que lecciones, escenarios y el tutor *pidan* usarlo. El **dominio** solo llega con la regla del blueprint §7.3 (tres éxitos independientes, tres días que abarquen siete o más, dos tipos de actividad, último intento correcto).

### 2.6 Cómo se conectan las lecciones

- **Dentro de una unidad**, las lecciones avanzan de introducir a aplicar y la unidad termina en un escenario y una comprobación breve que usan todo lo aprendido. [D]
- **Entre unidades**, el grafo de prerrequisitos decide el orden; cada unidad recicla vocabulario y estructuras de las anteriores en sus textos y escenarios (al menos la mitad del lenguaje de un escenario es conocido de unidades previas). [D]
- **El calentamiento** de cada lección trae conceptos vencidos relacionados con el tema del día (blueprint §5.2), lo que une repaso y lección nueva. [D]
- **Espiral:** los grandes temas (presentarse, comer, moverse por la ciudad, el trabajo, la salud) vuelven en varios niveles con lenguaje más complejo. Una unidad de B1 sobre comida no repite la de A1: usa pasado, opiniones y recomendaciones. [P]

---
## 3. Los 17 métodos

Cada método sigue la estructura obligatoria: **A** definición · **B** fundamento educativo · **C** aplicación en Sobremesa · **D** experiencias de aprendizaje · **E** progresión Pre-A1 → C2 · **F** medición · **G** errores que deben evitarse.

Ningún método aparece en todas las lecciones. La sección 5 explica cómo se combinan.

### 3.1 Contenido comprensible (Comprehensible Input)

**A. Definición.** Lenguaje en español que el estudiante puede entender casi por completo gracias al contexto, las imágenes, la situación, lo que ya sabe y apoyos puntuales, y que contiene una pequeña proporción de lenguaje nuevo.

**B. Fundamento.** Sin input comprensible no hay adquisición: es el material del que el estudiante extrae formas, significados y patrones (Krashen, 1985; Long, 1996). [P] La investigación sobre cobertura léxica muestra que la comprensión lectora cae rápidamente cuando el lector desconoce más de un 2–5 % de las palabras (Laufer, 1989; Hu y Nation, 2000; Laufer y Ravenhorst-Kalovski, 2010); en la escucha, una cobertura cercana al 95 % ya permite una comprensión aceptable (van Zeeland y Schmitt, 2013). [E] Limitación: la exposición sola no garantiza que el estudiante note formas poco visibles ni que pueda producirlas (Swain, 1985; Schmidt, 1990). [E/P]

**C. Aplicación en Sobremesa.** [D]
- Cada texto y audio se escribe con vocabulario y estructuras conocidos más un margen marcado de lenguaje nuevo. Objetivo de cobertura: **95 % de palabras conocidas** en lectura graduada con glosas (blueprint §10.1; Tarjeta 02 §8). Para lectura amplia sin glosas se recomienda **98 %** (ver sección 11, M4).
- Lo nuevo se apoya con ilustraciones de escena (cada ilustración tiene función didáctica, blueprint §12.4), glosas al tocar (que se registran como ayuda), audio lento y transcripción.
- Los contextos son mexicanos y cotidianos: mercado, fonda, combi, consultorio, trámites, familia, trabajo.
- Las oraciones de Primer paso que usan gramática no enseñada se usan como exposición hasta que esa gramática se enseñe (blueprint §3.5).

**D. Experiencias.** Escenas ilustradas con audio; diálogos cortos; historias graduadas; mensajes de voz; anuncios; lecturas por tema; conversaciones del tutor limitadas al nivel (Tarjeta 02 §12.5).

**E. Progresión.**

| Nivel | Input típico | Apoyos |
|---|---|---|
| Pre-A1 | Palabras sueltas con imagen y audio; saludos en escenas | Imagen siempre, audio lento, inglés para instrucciones |
| A1 | Diálogos de 4–8 turnos; textos de 50–120 palabras | Imagen, glosa, audio normal y lento |
| A2 | Historias y mensajes de 150–300 palabras; diálogos más largos | Glosas, transcripción opcional |
| B1 | Conversaciones a velocidad natural; textos de 400–800 palabras | Glosas de palabras poco frecuentes; menos imágenes |
| B2 | Entrevistas, noticias adaptadas y auténticas; varios hablantes | Glosas mínimas; transcripción después de escuchar |
| C1–C2 | Material auténtico: radio, series, ensayo, literatura, registros especializados | Notas culturales y de registro, no traducciones |

Las longitudes son orientativas para el currículo; no son reglas fijas. [D]

**F. Medición.** El input en sí no produce evidencia de dominio. Las preguntas de comprensión sin opciones sobre un texto o audio sí (etapa 6, receptiva). Se registra también cuántas glosas tocó el estudiante, como señal de que el texto era demasiado difícil para él. [D]

**G. Errores que deben evitarse.**
- Suponer que escuchar o leer pasivamente produce adquisición.
- Textos tan fáciles que no contienen nada nuevo (sin progreso) o tan difíciles que el estudiante solo adivina (sin comprensión).
- Audio auténtico rápido sin apoyo en A1–A2.
- Lecturas que repiten las mismas frases de la lección sin contexto nuevo.
- Contextos ajenos a México presentados como neutros.

### 3.2 Instrucción explícita (Explicit Instruction)

**A. Definición.** Enseñar directamente un concepto: qué es, cómo funciona, cuándo se usa, con ejemplos correctos e incorrectos y sus límites.

**B. Fundamento.** Los metaanálisis de instrucción en segundas lenguas encuentran efectos mayores para la instrucción explícita que para la implícita en las pruebas usadas (Norris y Ortega, 2000; Goo et al., 2015), tanto para rasgos sencillos como complejos (Spada y Tomita, 2010). [E] La instrucción directa con ejemplos resueltos reduce la carga cognitiva de los principiantes (Atkinson et al., 2000; Rosenshine, 2012). [E] Limitaciones: muchas pruebas de esos estudios miden conocimiento explícito, no uso espontáneo (Norris y Ortega, 2000, lo señalan); el conocimiento de la regla no se convierte automáticamente en uso (Ellis, 2005; DeKeyser, 2007). [E]

**C. Aplicación en Sobremesa.** [D]
- Cada concepto gramatical, fonológico y morfológico tiene una explicación validada en el currículo (Tarjeta 02 §9): regla con el caso más común primero, 3–5 ejemplos en contexto, un contraste con la estructura más parecida, un ejemplo incorrecto marcado como tal cuando el error es previsible, y sus excepciones importantes.
- Las explicaciones son cortas (una pantalla), sin terminología innecesaria. Los términos se introducen solo cuando se usarán después («sustantivo», «verbo», «femenino»).
- El idioma de la explicación sigue D2: inglés al principio, español progresivamente.
- El tutor adapta la redacción, nunca el contenido de la regla (blueprint §11.4).
- Las excepciones se enseñan cuando son frecuentes (*el día, la mano*), no todas de golpe.

**D. Experiencias.** Pantalla de explicación con ejemplos y audio; comparaciones lado a lado (*soy de / estoy en*); «¿cuál está mal y por qué?»; mini lecciones de refuerzo de 2–3 minutos; explicaciones a petición desde la retroalimentación.

**E. Progresión.** Pre-A1: explicaciones de sonidos y ortografía, muy visuales, con audio. A1–A2: reglas simples con un caso a la vez. B1–B2: contrastes (pretérito/imperfecto, indicativo/subjuntivo) y matices de uso. C1–C2: explicaciones de registro, estilo, matiz semántico y variación; el estudiante puede analizar ejemplos auténticos.

**F. Medición.** La comprobación tras la explicación produce etapa 2 (no cuenta para dominio). El conocimiento de la regla se demuestra con la aplicación correcta en actividades posteriores, no repitiendo la regla. [D]

**G. Errores que deben evitarse.**
- Explicaciones largas o con metalenguaje que el estudiante no necesita.
- Dar la regla y pasar a otra cosa sin práctica.
- Confiar solo en el descubrimiento («ya lo notarás»).
- Reglas simplificadas que luego son falsas («el subjuntivo es para dudas») sin advertir que es una primera aproximación.
- Inventar reglas (prohibido también al tutor, Tarjeta 00 §11).

### 3.3 Adquisición de vocabulario

**A. Definición.** Desarrollar el conocimiento de palabras y expresiones (forma, significado y uso) hasta poder entenderlas y usarlas en contexto, a lo largo de todos los niveles.

**B. Fundamento.** Saber una palabra incluye forma oral y escrita, partes de la palabra, relación forma-significado, conceptos y referentes, asociaciones, funciones gramaticales, colocaciones y restricciones de uso (registro, frecuencia), tanto receptiva como productivamente (Nation, 2013). [P] Se necesitan muchos encuentros (Webb, 2007) [E]; las tareas que exigen buscar, evaluar y usar la palabra aumentan la retención (hipótesis de la carga de implicación, Laufer y Hulstijn, 2001) [E]; una gran parte del lenguaje se procesa en bloques prefabricados (Wray, 2002) [P]. La enseñanza explícita y el aprendizaje incidental se complementan (Schmitt, 2008). [E]

**C. Aplicación en Sobremesa.** [D]
- **La unidad de aprendizaje es el sentido** de una palabra o frase (blueprint §6.1).
- Cada concepto léxico lleva: formas, género y plural, pronunciación con audio, significado, registro y región, colocaciones (*tomar un café, hacer cola*), varios ejemplos, familia léxica, imagen si es concreto (Tarjeta 02 §8).
- **Selección:** frecuencia en español (Davies y Davies, 2018, como referencia general) corregida por uso en México (Diccionario del español de México) y por utilidad en las situaciones de la unidad.
- **Bloques y frases** desde el inicio: *¿Me da…?, ¿Cuánto cuesta?, Con permiso, Ahorita vengo*. Se enseñan como unidades y se analizan después, cuando su gramática llegue.
- **Verbos con su construcción:** *gustar* + *a mí me*, *pensar en*, *depender de*, *soñar con*.
- **Registro y región:** *chamba* (México, informal), *carro* (México) frente a *coche*; *mande* y *¿qué onda?* con su registro (blueprint §3.2, §3.4).
- **Varios sentidos:** *café* bebida y *café* color son conceptos distintos; *ahorita* se enseña con sus usos sociales.
- **Cuatro grados de conocimiento** distinguidos en la evidencia (ver sección 7): comprender la palabra, reconocerla en contexto, recordarla sin ayuda, usarla correctamente.
- **Los mazos** se mantienen como banco y modo de estudio secundario; el autoestudio por tarjetas alimenta la fuerza de repaso pero no el dominio (Tarjeta 02 §8).

**D. Experiencias.** Escena ilustrada con palabras nuevas; escuchar y señalar; escribir la palabra desde la imagen; completar colocaciones; clasificar por campo semántico; elegir la palabra más natural según el registro; usar tres palabras nuevas en el Journal; deducir el significado desde el contexto en una lectura.

**E. Progresión.** Sigue la Tarjeta 00 §2: Pre-A1 palabras familiares y primeras asociaciones imagen-palabra; A1 vocabulario cotidiano y frases fundamentales; A2 situaciones familiares; B1 temas variados y conversaciones independientes; B2 vocabulario abstracto, profesional e idiomático; C1 matizado y especializado; C2 precisión léxica, lenguaje figurado y variación estilística. En niveles iniciales domina la enseñanza explícita con imágenes; desde B1 crece el aprendizaje desde el contexto (lecturas con glosas) y el trabajo con colocaciones, sinónimos parciales y matices. Muchas palabras de B2–C2 solo necesitan dominio receptivo (blueprint §7.3). [D]

**F. Medición.** Receptiva: escribir el significado sin opciones, entender la palabra en lectura o audio con preguntas. Productiva: escribir la palabra desde imagen o inglés, usarla en una oración propia, en un escenario o en el Journal. Regla de dominio del blueprint §7.3, por separado. [D]

**G. Errores que deben evitarse.**
- Listas de traducciones sin contexto ni audio.
- Tratar el reconocimiento de una traducción como conocimiento de la palabra.
- Dejar de enseñar vocabulario después de A2.
- Enseñar expresiones coloquiales sin su registro.
- Mezclar sentidos distintos en un solo concepto.
- Introducir más palabras nuevas de las que una lección puede trabajar (orientativo: 6–10 por lección de vocabulario, menos si son abstractas).

### 3.4 Pronunciación y reconocimiento de sonidos

**A. Definición.** Desarrollar la capacidad de percibir, distinguir y producir los sonidos, el acento, el ritmo y la entonación del español, y de relacionarlos con la escritura.

**B. Fundamento.** La instrucción de pronunciación tiene efectos medibles (Lee, Jang y Plonsky, 2015; Thomson y Derwing, 2015). [E] El objetivo útil es la **inteligibilidad** y la **comprensibilidad**, no el acento nativo: el acento extranjero no impide necesariamente ser entendido (Munro y Derwing, 1995; Derwing y Munro, 2015; Levis, 2005). [E] El entrenamiento perceptivo con muchas voces distintas mejora la discriminación de contrastes difíciles (Logan, Lively y Pisoni, 1991). [E] La descripción del sistema fónico del español sigue a Hualde (2005) y a RAE y ASALE (2011). [P]

**C. Aplicación en Sobremesa.** [D]
- Pre-A1 enseña el sistema de sonidos paso a paso (blueprint §3.2, unidades 1–7): escuchar, ver cómo se escribe, comparar con el inglés, decirlo, comprobarlo (blueprint §9.3).
- **Modelo:** pronunciación mexicana central (blueprint §3.4): seseo; *ll* = *y*; *x* de *México* = *j*; vocales plenas; *b/v* iguales; *d* y *b* suaves entre vocales; *r* simple y *rr* múltiple.
- **Audio:** grabaciones nativas para sonidos y pares mínimos; voces sintéticas mexicanas de alta calidad revisadas para el resto (D1). Varias voces para que el estudiante oiga variedad.
- **Prioridad por inteligibilidad:** primero lo que impide ser entendido (vocales reducidas del inglés, *pero/perro*, acento léxico en la sílaba equivocada: *papa/papá*), después lo que solo suena extranjero (*d* suave, aspiración de *p/t/k*).
- **Tres capacidades distintas:** producir un sonido, entenderlo cuando otro lo dice y reconocerlo dentro del habla continua. Se practican y miden por separado.
- La guía escrita (`say`) es un apoyo que se muestra a petición después de Pre-A1, para que el estudiante lea ortografía española (blueprint §9.3).
- Cada lección posterior incluye un punto breve de pronunciación cuando las palabras nuevas traen un patrón nuevo.

**D. Experiencias.** Pares mínimos (*pero/perro, papa/papá*); escuchar y elegir la grafía; dictado de palabras; leer en voz alta palabras nuevas; separar en sílabas y marcar la tónica; escuchar y repetir con grabación y comparación; imitar la entonación de una pregunta; detectar enlaces (*los_hombres*, *va_a*) en frases naturales.

**E. Progresión.** Pre-A1: sonidos aislados, sílabas, palabras, acento y tilde. A1–A2: frases cortas, entonación de preguntas y afirmaciones, enlace entre palabras, ritmo silábico. B1–B2: habla natural, reducciones frecuentes en México (*pa'* por *para* en registro coloquial, reconocimiento), entonación expresiva, acentos regionales para reconocimiento (blueprint §3.4). C1–C2: prosodia para matiz (ironía, énfasis, cortesía), variación sociolingüística, lectura expresiva.

**F. Medición.** Receptiva: discriminación de pares mínimos sin ayuda, dictado (etapa 5). Productiva: solo cuando la comprobación de voz esté validada con hablantes mexicanos y aprendices (blueprint §9.5, Tarjeta 02 §10). Hasta entonces, grabar y comparar es práctica sin evidencia. Criterios cuando haya comprobación: inteligibilidad (¿se entiende la palabra prevista?) primero; precisión del sonido objetivo después. [D]

**G. Errores que deben evitarse.**
- Aproximaciones incorrectas («la *r* es como la *tt* de *butter*» sin advertir sus límites; «la *j* es como la *h* inglesa» sin matiz) o respellings con sonidos ingleses (el error de la *v* corregido en el PR #5).
- Exigir acento nativo o penalizar variantes legítimas (seseo, *y/ll*, aspiración regional).
- Voces robóticas o con acento de España como modelo.
- Repetir sin escuchar primero ni recibir comparación.
- Calificar pronunciación con un reconocedor no validado.

### 3.5 Estructura de las palabras (morfología y formación de palabras)

**A. Definición.** Enseñar cómo se forman y transforman las palabras: raíces, prefijos, sufijos, género y número, terminaciones verbales, derivación, familias léxicas y patrones productivos con sus excepciones.

**B. Fundamento.** El conocimiento de las partes de la palabra es un componente del conocimiento léxico (Nation, 2013) y permite inferir palabras nuevas y ampliar el vocabulario con menos esfuerzo. [P] El español tiene una morfología flexiva rica y regular en gran parte (RAE y ASALE, 2009), lo que hace rentable enseñar patrones. [P]

**C. Aplicación en Sobremesa.** [D]
- **Flexión desde el principio:** género (*-o/-a* como tendencia, no regla absoluta) y número (*-s/-es*) se notan en Pre-A1 y se enseñan en A1. La conjugación se enseña por patrones (persona = terminación) antes que por tablas completas.
- **Familias léxicas** en los conceptos (*trabajar, trabajo, trabajador*; Tarjeta 02 §8) y visibles al estudiante.
- **Derivación productiva** con ejemplos de alta frecuencia: *-ero/-era* (oficio o lugar: *mesero, panadería*), *-ción*, *-dad*, *-mente*, *des-*, *re-*, *in-*; diminutivos con su valor social mexicano (*cafecito, ahorita*; blueprint §6.2).
- **Patrones y excepciones juntos:** cuando se enseña un patrón se muestra la excepción frecuente (*el mapa, la mano*) para evitar sobregeneralización, sin listas exhaustivas.
- **Usar los patrones:** actividades que piden entender o formar una palabra nueva a partir de una conocida.

**D. Experiencias.** Clasificar sustantivos por género con las pistas de terminación; formar el plural; completar la familia de una palabra; adivinar el significado de una palabra derivada en una lectura; transformar adjetivo en adverbio; detectar la persona del verbo por su terminación en un audio.

**E. Progresión.** Pre-A1: notar *el/la* y *-o/-a*, *-s*. A1: género, número, concordancia, presente regular. A2: irregularidades por patrones (cambios de raíz), reflexivos, formación de adverbios. B1: derivación frecuente, participios y gerundios como familia. B2: prefijación y sufijación abstracta (*-ismo, -izar*), nominalización. C1–C2: formación culta, neologismos, valores expresivos y regionales de sufijos.

**F. Medición.** Evidencia de que el patrón se usa con palabras distintas: un punto morfológico se domina productivamente cuando el estudiante lo aplica bien con varias palabras, no con una sola memorizada (blueprint §7.3; Tarjeta 02 §9). [D]

**G. Errores que deben evitarse.**
- Memorizar tablas de terminaciones sin uso.
- Presentar tendencias como reglas absolutas.
- Listas de excepciones antes de que el patrón esté asentado.
- Ignorar el valor social de los diminutivos en México.

### 3.6 Enseñanza de gramática

**A. Definición.** Desarrollar el conocimiento y el uso de las estructuras del español desde la concordancia básica hasta la subordinación compleja, integradas con vocabulario y comunicación.

**B. Fundamento.** La instrucción gramatical explícita es eficaz (Norris y Ortega, 2000; Spada y Tomita, 2010) [E], sobre todo cuando se integra en actividades con significado (*focus on form*, Long, 1991; Doughty y Williams, 1998) [P]. La teoría de adquisición de habilidades explica el paso de conocimiento declarativo a uso automatizado mediante práctica significativa (DeKeyser, 2007). [P] Los aprendices siguen secuencias de desarrollo que la instrucción no puede saltarse del todo (Pienemann, 1998; Lightbown y Spada, 2013). [E] La instrucción basada en procesamiento ayuda con formas que el input oculta (VanPatten, 2004). [E/P]

**C. Aplicación en Sobremesa.** [D]
- **Secuencia** del blueprint §6.2, ordenada con prerrequisitos en el blueprint de gramática.
- **Recorrido de cada punto** (Tarjeta 02 §9): ejemplos en contexto → explicación (o al revés, según 2.3) → comprobación → reconocimiento → práctica guiada (banco de palabras, fichas) → producción independiente (escribir, transformar, traducir) → aplicación (escenario, escritura propia).
- **Actividades de procesamiento** antes de producir en estructuras que el input oculta: por ejemplo, decidir quién hace la acción en *A Ana la ve Juan*, o si una frase habla del pasado por la terminación.
- **Contraste** sistemático entre estructuras cercanas (*ser/estar, pretérito/imperfecto, por/para, indicativo/subjuntivo*), después de que cada una se haya practicado por separado.
- **Conocer la regla ≠ usarla:** el dominio productivo exige usar la estructura correctamente en oraciones propias con varias palabras y en contextos comunicativos.
- **Uso mexicano** integrado: pretérito para acciones recientes (*¿Ya comiste?*), solo *ustedes*, *le* intensificador (*ándale*) (blueprint §6.2).
- **Nada se exige antes de enseñarse:** el validador del currículo rechaza actividades que lo hagan (Tarjeta 02 §9).

**Cómo se enseñan las grandes áreas** (resumen; el blueprint de gramática las detalla):

| Área | Enfoque |
|---|---|
| Tiempos verbales | Primero el significado temporal en contexto (línea de tiempo, historia), después las formas, después el contraste con el tiempo cercano |
| Modos (subjuntivo) | Por funciones comunicativas (deseos, consejos, emociones, duda), no como regla abstracta; luego por estructuras (*cuando, para que, aunque*) |
| Pronombres | Sujeto (A1) → objeto directo/indirecto (A2) con mucho procesamiento → dobles (B1); posición con infinitivo y gerundio |
| Artículos | Género y concordancia (A1); usos y ausencias del artículo (A2–B1); valores genéricos (B2) |
| Preposiciones | Como parte de construcciones (*pensar en*), no aisladas; *por/para* por usos frecuentes primero |
| Concordancia | Sustantivo–artículo–adjetivo desde A1; sujeto–verbo; con colectivos y casos difíciles en B2 |
| Sintaxis y subordinación | Coordinación (A1–A2) → relativas y completivas (B1) → adverbiales con subjuntivo (B2) → estructuras complejas y marcadores del discurso (C1) |

**D. Experiencias.** Notar formas en un diálogo; explicación con ejemplos; procesamiento de input; completar con banco; ordenar fichas; transformar (presente → pasado); traducir una oración corta; escribir una oración propia con la estructura; escenario que necesita la estructura; corregir un texto con errores frecuentes (B1+).

**E. Progresión.** Pre-A1: ninguna gramática formal; notar *el/la*, *es*, *hay* como bloques (blueprint §6.2; decisión M1). A1–A2: un punto a la vez, explicaciones breves, mucha práctica guiada. B1–B2: contrastes, gramática para narrar, opinar y argumentar; menos ayuda. C1–C2: gramática del discurso, registro, estilo, variación; análisis de textos auténticos.

**F. Medición.** Receptiva: entender el significado que aporta la estructura en lectura o audio sin opciones. Productiva: producirla correctamente en oraciones propias y en contexto, con varias palabras distintas, según la regla del blueprint §7.3. Los `error_tag` muestran si el error persiste. [D]

**G. Errores que deben evitarse.**
- Introducir estructuras avanzadas antes que sus prerrequisitos (como las 17 tarjetas con pretérito en Primer paso, auditoría §12).
- Ejercicios mecánicos sin significado como única práctica.
- Confundir saber la regla con usarla.
- Contrastar dos estructuras antes de que cada una se conozca por separado.
- Enseñar gramática de España como norma (*vosotros*, perfecto para pasado reciente) sin etiquetarla.

### 3.7 Práctica de recuperación (Retrieval Practice)

**A. Definición.** Sacar información de la memoria sin tenerla delante: recordar una palabra, una forma o una estructura, o construir una respuesta, en lugar de volver a leerla.

**B. Fundamento.** Es uno de los efectos más sólidos de la psicología del aprendizaje: recuperar mejora la retención a largo plazo más que reestudiar (Roediger y Karpicke, 2006; Karpicke y Roediger, 2008), con efectos confirmados por metaanálisis (Rowland, 2014; Adesope, Trevisan y Sundararajan, 2017) y calificado de alta utilidad (Dunlosky et al., 2013). [E] La recuperación es más útil cuando es algo difícil pero posible y va seguida de retroalimentación (Bjork y Bjork, 2011; Rowland, 2014). [E] Limitación: gran parte de la evidencia viene de material verbal en laboratorio; su extensión a habilidades complejas de una lengua es razonable pero menos estudiada. [E]

**C. Aplicación en Sobremesa.** [D]
- **Reconocimiento y recuperación son distintos.** La opción múltiple, emparejar y elegir imagen son reconocimiento (etapa 3): sirven para introducir y comprobar, **nunca cuentan para el dominio** (Addie, 24/11).
- **Recuperación real:** escribir sin opciones, dictado, decir sin modelo (cuando se valide), oración propia, respuesta abierta, describir una imagen, contar algo.
- **Retirada de pistas** (sección 2.4): banco de palabras → primera letra → nada → contexto nuevo. Cualquier ayuda registra etapa 4.
- **Recuperación dentro de contextos nuevos:** el concepto se pide en una situación distinta a la de la lección donde se aprendió.
- **Retroalimentación inmediata** después de cada intento de recuperación en lecciones; en escenarios, diferida (método 3.15).
- La mayoría de las actividades de repaso son sin opciones (Tarjeta 02 §13.4).

**D. Experiencias.** Escribir la palabra desde la imagen; escribir el significado; completar sin banco; traducir una oración corta; responder una pregunta sobre la propia vida; describir una escena; contar lo que se hizo ayer; resumir un audio.

**E. Progresión.** Pre-A1: recuperar sonidos y letras (dictado, leer en voz alta) y palabras con imagen. A1–A2: palabras, frases fijas, formas verbales, oraciones cortas. B1–B2: oraciones complejas, narración, explicación, recuperación bajo presión de tiempo moderada en escenarios. C1–C2: recuperación de matices y colocaciones precisas, reformulación, elección de registro.

**F. Medición.** Cada recuperación sin ayuda produce evidencia de etapa 5 o 6, receptiva o productiva según la actividad (blueprint §5.3). Es la base de la regla de dominio. [D]

**G. Errores que deben evitarse.**
- Llamar «práctica» a releer o ver la respuesta antes de intentar.
- Contar como recuperación una respuesta con opciones visibles o con pista.
- Recuperación demasiado difícil sin apoyo previo (frustra y produce errores que no enseñan).
- Pedir siempre la misma dirección (solo español → inglés).

### 3.8 Repetición espaciada (Spaced Repetition)

**A. Definición.** Distribuir los encuentros con un concepto en el tiempo, con intervalos que se ajustan al desempeño, en vez de concentrarlos en una sola sesión.

**B. Fundamento.** La práctica distribuida produce mejor retención que la concentrada (Cepeda et al., 2006; Dunlosky et al., 2013), también en segundas lenguas (Kim y Webb, 2022). [E] El intervalo óptimo depende de cuánto tiempo se quiere retener (Cepeda et al., 2008). [E] La evidencia sobre intervalos crecientes frente a fijos es mixta (Karpicke y Bauernschmidt, 2011; Nakata, 2015). [E] Existen modelos entrenables a partir de datos de estudiantes de idiomas (Settles y Meeder, 2016). [E]

**C. Aplicación en Sobremesa.** [D] (detalle técnico en blueprint §8 y Tarjeta 02 §13.4)
- Se programan **conceptos**, con fuerza receptiva y productiva separadas.
- **Revisión inicial** dentro de la misma sesión (el concepto vuelve al final de la lección) y **revisiones posteriores** con los seis intervalos actuales (10 min, 1, 3, 7, 16, 40 días) como punto de partida, para que el progreso existente conserve su significado.
- **Intervalos adaptados:** éxito sin ayuda alarga; éxito con ayuda mantiene; error acorta. Lo receptivo se alarga más rápido que lo productivo.
- **Dificultad de recuperación:** la elección del tipo de actividad busca una dificultad deseable: un concepto fuerte vuelve en un contexto más exigente (oración propia, lectura), uno débil en una actividad más guiada.
- **Errores recurrentes:** generan repaso dirigido y, si persisten, ayuda por prerrequisito (blueprint §4.6).
- **Conocimiento dominado:** sigue volviendo con intervalos largos; un éxito tras 14 días o más es evidencia de retención (blueprint §8.6).
- **Reintroducción contextualizada:** los conceptos vuelven dentro de calentamientos, lecturas, escenarios y el Journal, no como tarjetas (blueprint §8.4).
- **Sin pilas:** tope por sesión y priorización tras una ausencia (blueprint §8.5). La repetición espaciada es una herramienta de consolidación, no el centro de la app.

**D. Experiencias.** Calentamiento de lección; lectura que reutiliza vocabulario vencido; escenario que necesita estructuras vencidas; sugerencia del Journal con palabras vencidas; repaso breve independiente solo cuando hace falta.

**E. Progresión.** Pre-A1–A2: muchos conceptos nuevos, intervalos cortos al principio, repaso muy integrado en lecciones. B1–B2: el repaso pesa más en lo productivo y en contrastes gramaticales. C1–C2: el repaso se centra en matices, colocaciones y lo receptivo de baja frecuencia; gran parte del repaso ocurre por exposición en textos y audios auténticos.

**F. Medición.** Éxitos independientes en días distintos (regla §7.3) y éxitos tras intervalos largos (retención). La fuerza de repaso no es dominio y solo se muestra en el área de Vocabulario (blueprint §8.3). [D]

**G. Errores que deben evitarse.**
- Convertir la app en una cola de tarjetas.
- Interrumpir la lección con repasos no relacionados.
- Mostrar cantidades de pendientes que culpabilizan.
- Usar la repetición espaciada como sustituto de enseñar.
- Contar repeticiones inmediatas como éxitos espaciados.

### 3.9 Práctica intercalada (Interleaved Practice)

**A. Definición.** Mezclar en una misma sesión o actividad conceptos o tipos de problema distintos, en lugar de practicar un solo tipo en bloque.

**B. Fundamento.** Intercalar ayuda a aprender a *distinguir* entre categorías parecidas y a elegir la estrategia correcta (Kornell y Bjork, 2008; Rohrer y Taylor, 2007). [E] Un metaanálisis encontró que el beneficio depende de la similitud: es mayor cuando las categorías son difíciles de distinguir y puede ser nulo o negativo con material como listas de palabras (Brunmair y Richter, 2019). [E] La investigación específica en segundas lenguas es todavía limitada; su aplicación aquí es en parte una extrapolación razonable. [E/P]

**C. Aplicación en Sobremesa.** [D]
- **Primero en bloque, después intercalado.** Un concepto nuevo se practica concentrado en su primera lección; se intercala con otros cuando el estudiante ya lo reconoce y lo produce con ayuda (etapa 4).
- **Se intercalan contrastes que hay que distinguir:** *ser/estar*, pretérito/imperfecto, *por/para*, tú/usted, indicativo/subjuntivo, *el/la* con sustantivos irregulares, pares de vocabulario que se confunden (*pedir/preguntar*, *saber/conocer*).
- **Se intercalan habilidades:** comprensión y producción del mismo concepto en la misma sesión.
- **Se intercalan conocimientos anteriores** en calentamientos y escenarios.
- **No se intercala** lo completamente nuevo con lo nuevo, ni vocabulario nuevo sin relación solo por mezclar.
- Cada mezcla tiene un objetivo explícito (distinguir, transferir o consolidar). [D]

**D. Experiencias.** Ejercicio mixto de *ser/estar* después de enseñarse ambos; historia que exige alternar pretérito e imperfecto; calentamiento con conceptos de unidades distintas; escenario que combina estructuras de varias unidades.

**E. Progresión.** Pre-A1: poco intercalado (sonidos parecidos solo después de presentarse por separado: *r/rr*). A1–A2: mezcla de conceptos ya practicados y repaso intercalado en calentamientos. B1–B2: contrastes gramaticales intercalados como práctica principal; mezcla de tiempos en narraciones. C1–C2: intercalado constante de registros, estilos y matices.

**F. Medición.** El acierto en actividades intercaladas es mejor evidencia de dominio que el acierto en bloque, porque exige elegir la forma. La evidencia registra si la actividad era intercalada; el blueprint de evaluación decidirá si eso pesa más (sección 11, M7). [D]

**G. Errores que deben evitarse.**
- Mezclar contenidos desconocidos al mismo tiempo.
- Mezclar sin razón pedagógica.
- Intercalar listas de vocabulario nuevo (la evidencia sugiere que no ayuda).
- Mantener todo en bloque para siempre (rinde en la sesión pero se olvida y no enseña a elegir).

### 3.10 Comprensión auditiva (Listening Comprehension)

**A. Definición.** Desarrollar la capacidad de entender español hablado: desde sonidos y palabras hasta conversaciones naturales con varios hablantes, velocidades y acentos.

**B. Fundamento.** La escucha combina procesos de abajo arriba (segmentar sonidos y palabras en el habla continua) y de arriba abajo (usar contexto y conocimiento previo); los principiantes fallan sobre todo en la segmentación (Field, 2008). [P] La enseñanza de estrategias metacognitivas de escucha (predecir, verificar, resolver problemas) mejora la comprensión (Vandergrift y Goh, 2012). [E/P] La cobertura léxica necesaria para una comprensión aceptable ronda el 95 % (van Zeeland y Schmitt, 2013). [E]

**C. Aplicación en Sobremesa.** [D]
- Audio natural mexicano en todos los niveles (blueprint §9.2), con velocidad normal y lenta; repetir o ralentizar registra ayuda.
- **Escuchar antes de leer** en los niveles iniciales: el texto aparece después de escuchar, salvo en lecciones de sonido-grafía.
- **Ciclo de escucha:** preparar (contexto e imagen) → escuchar para la idea general → escuchar para detalles → revisar con transcripción → notar formas útiles.
- **Comprensión real:** preguntas sin opciones (¿a qué hora llega?, ¿por qué se queja?) y tareas de acción (anotar la dirección, completar un pedido), no solo reconocer palabras.
- **Variedad de voces**: edad, género; otras regiones de México y otros países solo para reconocimiento desde B1–B2, etiquetadas (blueprint §3.4).
- **Inferencia:** desde A2, preguntas que exigen deducir (¿cómo se siente?, ¿qué va a hacer?).

**D. Experiencias.** Distinguir sonidos; escuchar y elegir (práctica); dictado; diálogos en lugares cotidianos; mensajes de voz; anuncios en el metro o el aeropuerto; entrevistas; escenas tipo serie; podcasts graduados.

**E. Progresión.** (Blueprint §9.4.) Pre-A1: sonidos y palabras. A1–A2: diálogos lentos y cortos sobre temas conocidos; dictado de oraciones. B1: conversaciones a velocidad natural, mensajes, historias. B2: radio, entrevistas, varios hablantes, solapamientos, acentos etiquetados. C1–C2: material auténtico sin adaptar, humor, ironía, implícitos, registros especializados.

**F. Medición.** Dictado (etapa 5) y fragmentos con preguntas abiertas o sin opciones (etapa 6) cuentan como evidencia receptiva de los conceptos del audio. Escuchar y elegir es etapa 3 y no cuenta. Desde B1, las comprobaciones de escucha usan solo velocidad natural (blueprint §9.2). Se distingue la comprensión global de la de detalle. [D]

**G. Errores que deben evitarse.**
- Confundir reconocer palabras sueltas con entender una conversación.
- Audio demasiado difícil sin apoyo, o siempre lento (el estudiante nunca oye español real).
- Audio de una sola voz.
- Preguntas que se responden buscando una palabra igual en el audio sin entender.
- Mostrar el texto mientras se escucha en todas las actividades (se convierte en lectura).

### 3.11 Expresión oral (Speaking Production)

**A. Definición.** Desarrollar la capacidad de producir español hablado de forma inteligible, fluida, precisa y adecuada: desde sonidos y palabras hasta la argumentación espontánea.

**B. Fundamento.** Producir obliga a procesar la gramática y revela lo que falta (Swain, 1985). [P] La práctica oral repetida con significado desarrolla la automatización (DeKeyser, 2007). [P] El desempeño oral se describe en complejidad, precisión y fluidez, que pueden competir entre sí (Skehan, 1998; Housen y Kuiken, 2009). [E/P] La inteligibilidad y la comprensibilidad son los criterios centrales de la pronunciación en el habla (Derwing y Munro, 2015). [E]

**C. Aplicación en Sobremesa.** [D]
- **Dos pasos técnicos** (blueprint §9.5): primero escuchar, grabar y comparar (práctica, sin evidencia; la grabación no sale del dispositivo); después habla comprobada por reconocimiento de voz, que cuenta como evidencia solo cuando se valide con español mexicano y acentos de aprendices.
- **Progresión de tareas:** repetir (con modelo) → responder con una frase aprendida → construir una oración nueva → responder preguntas personales → describir una imagen → narrar → explicar → opinar → argumentar.
- **Preparación antes de producir:** en tareas largas, unos segundos para planear (mejora complejidad y precisión) y una lista de palabras útiles que se retira con el nivel.
- **Repetir no es hablar.** Repetir una grabación es etapa 4. Hablar de forma independiente es responder sin modelo a algo que no se acaba de oír.
- **Criterios de evaluación oral** (para rúbricas futuras del blueprint de expresión oral):

| Criterio | Pregunta | Desde |
|---|---|---|
| Inteligibilidad | ¿Se entiende lo que quiso decir? | Pre-A1 |
| Pronunciación | ¿Los sonidos y el acento objetivo son correctos o al menos no impiden entender? | Pre-A1 |
| Precisión | ¿La gramática y el vocabulario del objetivo son correctos? | A1 |
| Fluidez | ¿Habla sin pausas que rompen la comunicación? | A2 |
| Capacidad comunicativa | ¿Logra la tarea (pedir, explicar, convencer)? | A1 |
| Complejidad y adecuación | ¿Usa estructuras y registro apropiados al nivel y la situación? | B1 |

**D. Experiencias.** Repetir sonidos y palabras; leer en voz alta; responder preguntas en un escenario; describir una ilustración; contar el fin de semana; dejar un mensaje de voz; explicar un problema al casero; defender una opinión con el tutor.

**E. Progresión.** Pre-A1: sonidos, sílabas, palabras, saludos. A1: frases fijas y oraciones cortas guiadas. A2: respuestas personales, descripciones, pasado simple. B1: narraciones y opiniones con razones, conversaciones sin preparación. B2: argumentación, quejas, negociación. C1–C2: exposición estructurada, matiz, humor, registro formal y especializado.

**F. Medición.** Hoy no hay evidencia oral de dominio (blueprint §9.5; Tarjeta 02 §10). Cuando exista la comprobación de voz: decir la palabra u oración (etapa 5) y turno de escenario hablado (etapa 6), con los criterios anteriores. Para niveles B2+ la evaluación oral necesitará rúbricas y un evaluador validado (sección 11, M6). [D]

**G. Errores que deben evitarse.**
- Confundir repetir correctamente con poder hablar.
- Calificar el habla con un reconocedor no validado o penalizar el acento.
- Exigir hablar espontáneamente antes de tener vocabulario y estructuras.
- Medir solo precisión (desalienta) o solo fluidez (fosiliza errores).

### 3.12 Comprensión lectora (Reading Comprehension)

**A. Definición.** Desarrollar la capacidad de entender español escrito: desde descifrar letras y palabras hasta interpretar tono e intención en textos complejos.

**B. Fundamento.** La lectura en segunda lengua depende sobre todo del vocabulario y del procesamiento fluido de palabras (Grabe, 2009). [E/P] La cobertura léxica condiciona la comprensión (Hu y Nation, 2000; Laufer y Ravenhorst-Kalovski, 2010). [E] La lectura extensa de material fácil aporta exposición abundante y aprendizaje incidental (Day y Bamford, 1998; Nation, 2013). [P/E] La ortografía española es muy transparente, lo que hace eficaz enseñar decodificación al inicio (RAE y ASALE, 2010). [P]

**C. Aplicación en Sobremesa.** [D] (Blueprint §10.1.)
- **Pre-A1:** decodificar: leer en voz alta palabras desconocidas a partir de la ortografía.
- **Lectura graduada:** textos con 95 % de palabras conocidas y glosas al tocar (registradas como ayuda).
- **Lectura intensiva y extensa:** intensiva en lecciones (preguntas, notar formas); extensa como biblioteca opcional de historias fáciles (98 % recomendado, M4) que el estudiante lee por gusto.
- **Lenguaje auténtico sin limitar artificialmente:** desde A2, textos auténticos cortos (menús, letreros, mensajes de WhatsApp, avisos) con tareas adaptadas al nivel: el texto es real, la tarea es sencilla.
- **Preguntas de significado, no de búsqueda de palabras:** idea principal, detalles, inferencias, intención y tono (B1+).
- **Textos mexicanos**: barrios, mercados, familia, trabajo, comida, fiestas, con notas regionales.

**D. Experiencias.** Leer palabras en voz alta; emparejar texto e imagen (práctica); leer un menú y decidir qué pedir; mensaje de un amigo con preguntas; historia graduada; artículo adaptado; reseña; columna de opinión; cuento; texto académico breve.

**E. Progresión.** Pre-A1: letras, sílabas, palabras, etiquetas. A1: oraciones, mensajes, menús, letreros, diálogos escritos. A2: textos cortos narrativos e informativos. B1: historias largas, artículos sencillos, correos. B2: artículos, opinión, informes. C1: textos académicos y profesionales, literatura contemporánea. C2: literatura compleja, textos especializados, ironía, alusiones culturales.

**F. Medición.** Escribir el significado (etapa 5) y lectura con preguntas abiertas (etapa 6) cuentan como evidencia receptiva de los conceptos del texto. Las glosas tocadas cuentan como ayuda para el concepto glosado. [D]

**G. Errores que deben evitarse.**
- Preguntas que se responden copiando una frase igual del texto.
- Textos auténticos difíciles sin tarea adaptada, o solo textos fabricados que nunca se parecen al español real.
- Leer siempre con traducción visible.
- Lecturas sin relación con el vocabulario y la gramática de la unidad.

### 3.13 Expresión escrita (Writing Production)

**A. Definición.** Desarrollar la capacidad de escribir en español: desde palabras correctamente escritas hasta textos complejos, organizados, cohesionados y adecuados al registro.

**B. Fundamento.** Escribir da tiempo para planear y revisar, lo que favorece atender a la forma (Swain, 1985) [P]. La retroalimentación escrita focalizada puede mejorar la precisión (Bitchener y Ferris, 2012) [E], aunque hay un debate sobre su eficacia general (Truscott, 1996) [E]. La progresión de la escritura guiada a la independiente sigue el principio de retirada del andamiaje (Wood, Bruner y Ross, 1976). [P]

**C. Aplicación en Sobremesa.** [D]
- **Pasos del blueprint §10.2:** copiar y deletrear → escribir desde imagen o inglés → construir oraciones con fichas y luego sin ellas → oración propia con un elemento objetivo → mensajes para una situación → párrafos, opiniones, historias, formal e informal.
- **Distinción obligatoria** entre cuatro operaciones: **copiar** (etapa 4, no cuenta), **completar** (con banco: etapa 4; sin banco: etapa 5), **transformar** (cambiar tiempo, persona o registro: etapa 5), **redactar** de forma independiente (etapa 6).
- **Corrección:** tolerante con tildes y mayúsculas salvo cuando son el objetivo (blueprint §5.4; ver M5); acepta variantes regionales válidas; en texto libre, primero se comprueba solo el elemento objetivo; la retroalimentación completa llega con el tutor (blueprint §10.2; Tarjeta 02 §11).
- **Organización, cohesión y coherencia** se enseñan desde B1 con marcadores (*primero, luego, sin embargo, por eso*) y modelos de texto.
- **El Journal** es el espacio de escritura libre y personal (blueprint §10.3).

**D. Experiencias.** Deletrear palabras con *ñ* y tildes; escribir la palabra desde la imagen; ordenar fichas; responder un mensaje; escribir una lista de compras; describir la casa; correo formal para pedir información; narrar un viaje; escribir una reseña; ensayo de opinión; carta de reclamación.

**E. Progresión.** Pre-A1: letras, palabras, signos *¿ ¡*. A1: oraciones y mensajes muy breves. A2: oraciones propias, mensajes, descripciones cortas. B1: párrafos, narraciones, correos. B2: textos argumentativos, formales e informales. C1: textos largos bien estructurados, informes. C2: control estilístico, textos complejos para distintos públicos.

**F. Medición.** Escribir en español (5), oración propia (6), escenario escrito (6), Journal con elementos objetivo (6) son evidencia productiva. Mientras el tutor no exista, la oración propia y el Journal solo cuentan por el elemento objetivo comprobado con reglas; lo demás queda como práctica (Tarjeta 02 §11). [D]

**G. Errores que deben evitarse.**
- Tratar copiar o completar con banco como escribir.
- Corregir cada error de un texto libre (abruma; Truscott, 1996, advierte de efectos negativos).
- Reescribir la voz del estudiante en lugar de señalar.
- Escribir solo frases sueltas hasta niveles altos.

### 3.14 Conversación (Conversational Interaction)

**A. Definición.** Participar en intercambios con otra persona: iniciar, responder, preguntar, mantener, pedir aclaración, confirmar, reaccionar, cambiar de tema, interrumpir con cortesía, resolver malentendidos y adaptar el lenguaje.

**B. Fundamento.** La interacción ayuda a adquirir lengua porque obliga a negociar significado, recibir retroalimentación y modificar lo dicho (Long, 1996), con efectos confirmados por metaanálisis (Mackey y Goo, 2007). [E] La competencia estratégica (cómo resolver problemas de comunicación) es parte de la competencia comunicativa (Canale y Swain, 1980). [P] Interactuar no es lo mismo que hablar en monólogo: exige escuchar, reaccionar y gestionar turnos. [P]

**C. Aplicación en Sobremesa.** [D]
- **Escenarios del currículo** con objetivo comunicativo concreto (pedir comida en una fonda, preguntar por un camión, negociar en el tianguis, resolver un cobro equivocado), primero con turnos guiados y luego abiertos (blueprint §5.3; Tarjeta 02 §12.3).
- **Funciones de interacción** enseñadas como conceptos del currículo (*¿Mande?, ¿Cómo dice?, ¿Me lo repite más despacio?, O sea…, A ver, déjame ver, Perdón que te interrumpa*).
- **Adaptación al interlocutor:** tú/usted, cortesía mexicana (*¿Me regala…?, con permiso, ¿sería tan amable…?*), registro según la relación.
- **Tutor de IA** como interlocutor limitado al nivel, después del currículo y la evidencia (Addie, 24/11).
- **Expresión oral ≠ interacción:** la evaluación de un escenario incluye si el estudiante entendió al otro y reaccionó adecuadamente, no solo si su frase era correcta.

**D. Experiencias.** Escenarios guiados con opciones de turno (práctica); escenarios abiertos escritos o hablados; conversaciones con el tutor sobre la vida del estudiante; juego de roles con un conflicto (malentendido, queja); conversación con objetivos ocultos (descubrir algo preguntando).

**E. Progresión.** A1: intercambios previsibles de 3–5 turnos (saludar, pedir, pagar). A2: conversaciones sociales cortas, citas, compras, teléfono. B1: conversaciones sin preparación sobre temas conocidos, aclaraciones, opiniones. B2: discusiones, negociaciones, quejas, conversaciones de trabajo. C1–C2: interacción espontánea en cualquier registro, humor, desacuerdo cortés, gestión de malentendidos sutiles. En Pre-A1 solo hay intercambios sociales mínimos (saludar, agradecer).

**F. Medición.** El turno de escenario es evidencia de etapa 6, receptiva (entender al otro) y productiva (el propio turno) (blueprint §5.3). La evidencia del tutor cuenta junto con otras, nunca sola (Tarjeta 02 §12.4). El logro del objetivo del escenario es evidencia del objetivo «puedo…». [D]

**G. Errores que deben evitarse.**
- Conversaciones con respuestas de opción múltiple presentadas como conversación real.
- Diálogos que solo repiten el diálogo modelo.
- Un tutor que habla por encima del nivel o corrige cada turno.
- Enseñar solo a responder, nunca a iniciar, preguntar o pedir aclaración.

### 3.15 Retroalimentación correctiva (Corrective Feedback)

**A. Definición.** Información que recibe el estudiante sobre sus errores: qué ocurrió, por qué y cómo mejorar.

**B. Fundamento.** La retroalimentación correctiva tiene efectos positivos y duraderos (Russell y Spada, 2006; Li, 2010; Lyster y Saito, 2010). [E] Las reformulaciones implícitas (*recasts*) son frecuentes pero el estudiante a menudo no las nota; las incitaciones a autocorregirse (*prompts*) y la retroalimentación explícita tienden a dar mejores resultados (Lyster y Ranta, 1997; Lyster y Saito, 2010). [E] La retroalimentación es más útil cuando dice dónde se está, a dónde se va y cuál es el siguiente paso (Hattie y Timperley, 2007). [P/E] En escritura, la corrección focalizada parece más útil que corregir todo (Bitchener y Ferris, 2012). [E]

**C. Aplicación en Sobremesa.** [D]
- **Cada error recibe una razón breve** al nivel del estudiante, con un ejemplo correcto (blueprint §5.4): «*la* mesa: *mesa* es femenino; la mayoría de los sustantivos en *-a* lo son».
- **Inmediata en lecciones** (práctica y recuperación): el objetivo es la forma.
- **Diferida en comunicación** (escenarios, tutor, Journal): se deja terminar el intercambio y luego se dan una o dos correcciones, las que importan para el objetivo y el nivel; el resto se reformula de forma natural (blueprint §11.4).
- **Tipos de error**, que reciben trato distinto:

| Tipo | Ejemplo | Trato |
|---|---|---|
| Impide entender | *Tengo hambre* dicho como *tengo hombre* | Siempre se corrige, en el momento si bloquea la comunicación |
| Error del objetivo actual | Concordancia en una lección de concordancia | Siempre se corrige, con explicación |
| Error recurrente (`error_tag` frecuente) | *Soy en casa* varias veces | Se corrige y se programa repaso dirigido o ayuda por prerrequisito |
| Error de algo no enseñado todavía | Subjuntivo en A2 | No se penaliza; «lo verás más adelante», con la forma correcta como modelo (Tarjeta 02 §12.3) |
| Error menor que no afecta | Tilde olvidada fuera de lecciones de ortografía | Se acepta con nota |
| Registro inadecuado | *¿Qué onda?* a una doctora | Se explica el registro y se ofrece la alternativa |
| Poco natural pero correcto | *¿Puedo tener un café?* | Se acepta y se ofrece la forma natural (*¿Me da un café?*) |
| Variante regional válida | *coche*, *vosotros* en recepción | **No es error.** Se acepta con nota si no es mexicano (blueprint §3.4) |

- **Incitar antes de dar la respuesta** en práctica: primer error → pista sobre dónde está el problema; segundo → la respuesta con la razón. [D]
- **Errores propios de la etapa** (sobregeneralización como *poní*) se tratan como señales de aprendizaje, con tono neutro.

**D. Experiencias.** Retroalimentación tras cada respuesta; resumen de corrección al final de un escenario; «encuentra el error»; revisión del Journal (opcional); mini lección de refuerzo tras errores recurrentes.

**E. Progresión.** Pre-A1–A1: retroalimentación explícita y breve, en inglés cuando ayuda. A2–B1: más incitación a autocorregirse; correcciones diferidas en escenarios. B2: atención a precisión, registro y naturalidad. C1–C2: retroalimentación sobre matiz, estilo, adecuación y precisión léxica; el estudiante revisa sus propios textos.

**F. Medición.** La frecuencia de cada `error_tag` a lo largo del tiempo muestra si la retroalimentación funciona: un error que desaparece en actividades independientes posteriores indica aprendizaje. [D]

**G. Errores que deben evitarse.**
- Corregir todo en cada turno o interrumpir constantemente.
- Dar solo la respuesta correcta, sin razón.
- Marcar como error el español regional válido.
- Tono de fracaso (rojo, sonidos de error, vidas).
- Corregir lo que todavía no se ha enseñado como si fuera un fallo.

### 3.16 Aprendizaje adaptativo (Adaptive Learning)

**A. Definición.** Ajustar la experiencia de cada estudiante (explicaciones, ejemplos, cantidad de práctica, repaso, ritmo) a partir de lo que ha demostrado, respetando la secuencia curricular.

**B. Fundamento.** Los sistemas que modelan el conocimiento del estudiante por habilidad y adaptan la práctica mejoran el aprendizaje (Corbett y Anderson, 1994). [E] La ayuda debe disminuir a medida que aumenta la pericia (Kalyuga et al., 2003). [E] Adaptar la enseñanza a «estilos de aprendizaje» (visual, auditivo…) no tiene apoyo empírico (Pashler et al., 2008). [E] El rendimiento en una sesión sobreestima el aprendizaje duradero (Soderstrom y Bjork, 2015). [E]

**C. Aplicación en Sobremesa.** [D]

| Dato | Viene de | Qué adapta |
|---|---|---|
| Conocimientos demostrados (etapa por concepto) | Evidencia | Qué se puede exigir (regla de exigencia), qué se repasa |
| Dificultades recurrentes (`error_tag`) | Evidencia | Repaso dirigido, ayuda por prerrequisito, explicación alternativa |
| Velocidad de aprendizaje | Evidencia (éxitos por exposición) | Cantidad de práctica guiada antes de retirar ayuda |
| Comprensión (comprobaciones, glosas tocadas) | Evidencia | Apoyos en lecturas y audios, explicación adicional |
| Recuperación independiente | Evidencia | Intervalos de repaso |
| Habilidades receptivas y productivas | Evidencia por habilidad | Habilidad que se practica en el repaso |
| Historial de errores | Evidencia | Ejemplos que se eligen; puntos del tutor |
| Retención a largo plazo | Éxitos tras 14+ días | Intervalos largos, comprobaciones de nivel |
| Preferencias relevantes | Ajustes | tú/usted, velocidad del audio, idioma de la interfaz, temas de ejemplos |
| Tiempo disponible | Ajustes (duración de sesión) | Tamaño de la sesión y tope de repaso |
| Objetivos personales | Perfil | Temas de escenarios, recorrido profesional desde B1, vocabulario extra |

- **Límites (Tarjeta 00 §11; blueprint §11.3):** la adaptación cambia el *cómo*; nunca el *qué* ni los prerrequisitos. La IA puede explicar de otra manera, elegir otros ejemplos o proponer práctica, pero no decide que un estudiante puede aprender algo cuyos prerrequisitos no estudió, ni otorga dominio.
- **Preferencias, no estilos:** se respeta lo que el estudiante prefiere (por ejemplo, más audio) y lo que necesita por accesibilidad, pero no se clasifica a nadie como «aprendiz visual».
- **Una buena sesión no es dominio:** el dominio exige días distintos y tipos de actividad distintos (regla §7.3).

**D. Experiencias.** Calentamientos personalizados; ayuda por dificultad; explicación alternativa tras errores; ejemplos con los temas del estudiante; sesiones de 5, 15 o 30 minutos; escenarios según objetivos (viaje, familia, trabajo).

**E. Progresión.** En niveles bajos la adaptación es sobre todo de cantidad de práctica y apoyos. En niveles altos crece la personalización de temas, géneros textuales y registros, y la colocación del estudiante (por ejemplo, dominio receptivo de un nivel superior en lectura que en expresión oral).

**F. Medición.** La adaptación se evalúa por sus resultados agregados: menos errores repetidos, más éxitos tras intervalos largos, menos abandono de lecciones. Esto lo define el blueprint del motor adaptativo. [D]

**G. Errores que deben evitarse.**
- Dejar que el algoritmo o la IA reordene el currículo.
- Saltar fundamentos porque una sesión salió bien.
- Adaptar a supuestos estilos de aprendizaje.
- Hacer el contenido cada vez más fácil para mantener aciertos (el estudiante deja de progresar).
- Hacer que el estudiante gestione su propio currículo.

### 3.17 Dominio demostrado (Demonstrated Mastery)

**A. Definición.** Un concepto o habilidad está dominado cuando hay evidencia de que el estudiante puede recuperarlo y usarlo sin ayuda, en contextos distintos, y lo conserva con el tiempo.

**B. Fundamento.** El aprendizaje para el dominio (avanzar cuando hay evidencia de logro) tiene efectos positivos (Kulik, Kulik y Bangert-Drowns, 1990). [E] Rendimiento inmediato y aprendizaje duradero son distintos (Bjork, 1994; Soderstrom y Bjork, 2015). [E] El conocimiento explícito y la capacidad de uso se miden con pruebas distintas (Ellis, 2005). [E]

**C. Aplicación en Sobremesa.** [D]

**Estados de un contenido** y cómo se relacionan con las etapas del blueprint §4.2:

| Estado pedido por la tarjeta | Qué lo demuestra | Etapa | ¿Dominio? |
|---|---|---|---|
| Presentado | Apareció en explicación, escena, diálogo o lectura | 1 | No |
| Comprendido | Pasó la comprobación tras la explicación | 2 | No |
| Reconocido | Lo eligió entre opciones, emparejó, señaló | 3 | No |
| Practicado | Lo usó en práctica guiada | 3–4 | No |
| Recuperado con ayuda | Lo produjo con pista, banco, modelo, traducción o audio lento | 4 | No |
| Recuperado independientemente | Lo recordó sin opciones ni ayuda | 5 | Cuenta para dominio |
| Usado correctamente en contextos diferentes | Lo entendió o usó en lectura, audio, oración propia, escenario, Journal | 6 | Cuenta para dominio |
| Retenido a lo largo del tiempo | Éxitos espaciados (regla §7.3) y éxito tras 14+ días | 7 + retención | Es dominio; la retención lo confirma |

**Regla de dominio de un concepto** (blueprint §7.3, sin cambios): por separado para receptivo y productivo, al menos tres éxitos independientes, en tres días distintos que abarquen siete días o más, con dos tipos de actividad o más, y el último intento correcto. **Nunca** cuentan: completar una lección, escuchar una explicación, leer un texto, elegir entre opciones, repetir justo después de ver la respuesta, puntuaciones altas en reconocimiento, tarjetas autoevaluadas.

**Transferencia:** para gramática y morfología, los éxitos deben darse con palabras distintas; para vocabulario, en contextos distintos (no la misma oración). [D]

**Dominio de un concepto frente a dominio de una habilidad:**
- El **dominio de un concepto** es la regla anterior.
- El **dominio de una habilidad en un nivel** («puedo entender conversaciones lentas sobre temas conocidos») se demuestra con los objetivos «puedo…» del nivel en esa habilidad, cumplidos con evidencia de etapa 6 y confirmados por las comprobaciones de unidad y nivel (blueprint §7.6). No es la suma mecánica de conceptos dominados. En B2–C2, donde los objetivos son abiertos (argumentar, captar ironía), se necesitarán rúbricas basadas en los descriptores del MCER (sección 11, M3).
- **Las habilidades no avanzan al mismo ritmo.** El progreso se muestra por habilidad; nadie queda bloqueado en una por otra.
- **No todo necesita dominio productivo:** cada objetivo declara si exige receptivo, productivo o ambos (blueprint §7.3).

**Pérdida y recuperación:** si un concepto dominado se falla después sin ayuda, vuelve a la etapa 6 y debe demostrarse otra vez en un repaso espaciado; la evidencia anterior se conserva (blueprint §7.4). Se muestra como «vamos a repasarlo», sin tono de fracaso (Tarjeta 02 §13.1).

**D. Experiencias.** No es una actividad: es el resultado de varias. Las comprobaciones de unidad y nivel son la ocasión principal para reunir evidencia de aplicación y retención.

**E. Progresión.** En Pre-A1–A1 el dominio se refiere sobre todo a sonidos, palabras, frases y estructuras concretas. En B1–B2 crece el peso de los objetivos de habilidad (narrar, opinar). En C1–C2 el dominio es casi siempre de habilidad y de uso adecuado (registro, matiz), juzgado con rúbricas.

**F. Medición.** Es la medición. Lo que ve el estudiante: *Nuevo, Practicando, Lo entiendo, Lo uso* (blueprint §7.5). El dominio que viene de progreso de tarjetas antiguo nunca se muestra como ganado (blueprint §4.5).

**G. Errores que deben evitarse.**
- Dominio por completar lecciones, por tiempo o por opción múltiple.
- Dominio en una sola sesión.
- Dominio de una habilidad deducido del dominio de otra.
- Mostrar al estudiante un dominio inflado (desconfianza) o castigar la pérdida de dominio (culpa).

---

## 4. Progresión metodológica Pre-A1 – C2

No cambia solo la dificultad del contenido. Cambian **cómo se enseña, cómo se practica y cómo se evalúa**. [D]

### 4.1 Resumen comparativo

| Dimensión | Pre-A1 | A1–A2 | B1–B2 | C1–C2 |
|---|---|---|---|---|
| Papel de la instrucción explícita | Muy alto: sonidos, letras, ortografía | Alto: un punto a la vez | Medio: contrastes y matices | Puntual: registro, estilo, precisión |
| Ejemplo o regla primero | Demostración audiovisual primero | Ejemplo primero en patrones visibles; regla primero en contrastes con el inglés | Regla primero en contrastes difíciles; descubrimiento guiado en el resto | Análisis de ejemplos auténticos |
| Input | Palabras con imagen y audio | Diálogos y textos graduados | Natural y semi-auténtico | Auténtico |
| Apoyos | Imagen, audio lento, inglés | Glosas, audio lento, transcripción | Glosas mínimas | Notas culturales y de registro |
| Producción | Repetir, deletrear, palabras | Oraciones guiadas → propias | Narración, opinión, argumentación | Discurso extenso y matizado |
| Interacción | Saludos mínimos | Intercambios previsibles | Conversación sin preparar | Interacción en cualquier registro |
| Retroalimentación | Explícita, inmediata | Explícita + incitación | Diferida en comunicación | Sobre matiz y estilo |
| Repaso | Integrado en lecciones, intervalos cortos | Integrado, más productivo | Contrastes, productivo | Matices, receptivo de baja frecuencia |
| Evaluación | Discriminación, dictado, lectura en voz alta | Recuperación sin opciones, oraciones, escenarios | Escenarios, textos, comprobaciones por habilidad | Rúbricas de habilidad con descriptores MCER |
| Idioma de instrucciones | Inglés (D2) | Inglés → español | Español | Español |

### 4.2 Pre-A1 — Fundamentos absolutos

**Objetivo:** que el estudiante pueda leer en voz alta y escribir cualquier palabra española sencilla, oír y decir todos los sonidos, reconocer palabras familiares con imágenes y saludar, agradecer y despedirse (blueprint §3.1).

**Cómo se enseña.** [D]
- **Explícito, visual, comprensible y muy gradual.** Una idea por pantalla. Cada sonido: escucharlo, verlo escrito, compararlo con el inglés, decirlo, comprobarlo.
- **Alfabeto y relación letra-sonido** con las nueve unidades del blueprint §3.2: vocales, alfabeto (mayúsculas, minúsculas, *ñ*, *ch* y *ll* como dígrafos), consonantes parecidas y distintas, sílabas y acento, leer palabras, escribir palabras, primeras palabras con imágenes, expresiones sociales.
- **Formación de palabras inicial:** notar *el/la* y *-o/-a*, plural *-s* en las palabras con imagen (sin exigir reglas).
- **Comprensión de instrucciones sencillas:** las instrucciones de actividad en español se introducen como bloques fijos con icono y traducción (*Escucha, Repite, Escribe, Elige*), y se retira la traducción cuando se reconocen.
- **Primeras estructuras** como bloques: *Me llamo…, Es…, Hay…, ¿Qué es?* (sin análisis; decisión M1).
- **Comprensión auditiva elemental:** distinguir sonidos y reconocer palabras conocidas.
- **Producción oral muy guiada:** repetir sonidos, sílabas, palabras y saludos; grabar y comparar.
- **Lectura y escritura inicial:** decodificar palabras desconocidas; dictado; tildes y *¿ ¡*.
- **No presupone nada:** ni que conocer el alfabeto inglés ayude a pronunciar, ni que el estudiante sepa qué es un sustantivo.

**Cómo se evalúa.** Discriminación de pares mínimos sin ayuda, dictado de palabras, leer en voz alta (práctica hasta que haya comprobación de voz), escribir palabras desde imagen. En Pre-A1 la ortografía sí es objetivo, así que las tildes cuentan (blueprint §5.4). Una comprobación breve permite saltar Pre-A1 a quien ya lee español (D3).

### 4.3 A1–A2 — Comunicación básica

**Objetivo:** comprender y comunicar necesidades, experiencias y situaciones cotidianas (blueprint §3.1).

**Cómo se enseña.** [D]
- **Vocabulario primero en A1:** una base amplia de palabras concretas y frecuentes antes de exigir construir oraciones con ellas (Tarjeta 00 §2; blueprint §6.1). Las oraciones aparecen desde el principio como exposición y frases fijas.
- **Gramática fundamental** un punto a la vez, siguiendo el blueprint §6.2, con el recorrido completo del método 3.6.
- **Oraciones independientes:** de fichas a oraciones propias (A2).
- **Conversaciones sencillas:** escenarios previsibles con objetivos concretos.
- **Comprensión de diálogos** lentos y luego a velocidad normal en temas conocidos.
- **Producción oral guiada y espontánea:** de frases fijas a respuestas personales cortas.
- **Lectura y escritura de textos sencillos:** mensajes, menús, letreros, historias graduadas, descripciones cortas.
- **Recuperación independiente de lo básico:** la mayor parte del repaso es sin opciones.
- **Las instrucciones** pasan al español gradualmente; la interfaz puede cambiarse a español desde A2 (D2).

**Cómo se evalúa.** Recuperación sin opciones, oraciones propias con el elemento objetivo, lecturas y audios con preguntas abiertas, escenarios guiados, comprobaciones de unidad en las cuatro habilidades.

### 4.4 B1–B2 — Independencia comunicativa

**Objetivo:** comunicarse con autonomía y flexibilidad en situaciones menos previsibles (blueprint §3.1).

**Cómo se enseña.** [D]
- **Las ayudas se reducen** sistemáticamente: menos glosas, menos imágenes, menos bancos de palabras, más velocidad natural.
- **Conversaciones prolongadas** y sin preparación; escenarios con complicaciones (malentendidos, quejas, negociaciones).
- **Narraciones, explicaciones, opiniones y argumentación** como objetivos de unidad.
- **Comprensión de lenguaje natural:** velocidad real, varios hablantes, reducciones, acentos etiquetados (otras regiones y países para reconocimiento, blueprint §3.4).
- **Textos más extensos** y auténticos adaptados por la tarea.
- **Mayor variedad gramatical** enseñada por contraste (pretérito/imperfecto, subjuntivo, *si*), con práctica intercalada como práctica principal.
- **Expresiones idiomáticas frecuentes y diferencias de registro**, siempre con contexto y etiqueta.
- **Recorrido profesional** paralelo desde B1 (blueprint §3.5).

**Cómo se evalúa.** Escenarios abiertos, textos escritos propios, comprensión auditiva a velocidad natural, comprobaciones por habilidad; el peso pasa del dominio de conceptos al cumplimiento de objetivos «puedo…».

### 4.5 C1–C2 — Dominio avanzado

**Objetivo:** comprensión profunda y uso flexible, preciso y natural del idioma (blueprint §3.1).

**Cómo se enseña.** [D]
- **No se limita a vocabulario raro o reglas aisladas.** El trabajo central es de discurso: cómo se construye un argumento, cómo cambia el registro, cómo se expresa un matiz, cómo se entiende lo que no se dice.
- **Lenguaje abstracto, matices semánticos y precisión léxica:** sinónimos parciales, colocaciones restringidas, connotación.
- **Expresiones idiomáticas, ironía, humor y lenguaje figurado**, con análisis de por qué funcionan en su contexto cultural.
- **Registro formal, informal y especializado:** académico, legal, periodístico, coloquial juvenil.
- **Textos complejos y literatura;** material auténtico sin adaptar.
- **Argumentación avanzada y expresión oral sofisticada** con el tutor como interlocutor exigente.
- **Escritura compleja:** ensayo, informe, reseña crítica, textos para públicos distintos, revisión propia.
- **Variación regional y sociolingüística:** principales variedades del español para comprensión (Lipski, 1994; Moreno Fernández, 2009), con el español mexicano como base de producción.
- **Interpretación de intención, tono y contexto cultural.**
- **Instrucción explícita como recurso puntual**, a petición o ante errores persistentes; el estudiante analiza ejemplos y formula él mismo la regla.

**Cómo se evalúa.** Rúbricas de habilidad basadas en los descriptores del MCER y su volumen complementario (Consejo de Europa, 2001, 2020), aplicadas a textos y conversaciones; comprensión de textos y audios auténticos con preguntas de interpretación. Requiere el evaluador validado de M3 y M6.

---

## 5. Integración de los métodos

### 5.1 Cómo se combinan

Los 17 métodos no son módulos separados. Cada lección usa varios a la vez, según su perfil (sección 2.2). Esta matriz muestra el uso típico (● central, ○ presente, vacío = normalmente ausente): [D]

| Método | Sonido y letra | Palabras en escena | Gramática | Comprensión | Escenario | Repaso integrado | Comprobación |
|---|---|---|---|---|---|---|---|
| 3.1 Contenido comprensible | ○ | ● | ● | ● | ● | ○ | ○ |
| 3.2 Instrucción explícita | ● | ○ | ● | | | | |
| 3.3 Vocabulario | ○ | ● | ○ | ● | ○ | ● | ○ |
| 3.4 Pronunciación | ● | ● | ○ | ○ | ○ | | ○ |
| 3.5 Estructura de las palabras | ○ | ○ | ● | ○ | | ○ | ○ |
| 3.6 Gramática | | ○ | ● | ○ | ○ | ○ | ○ |
| 3.7 Recuperación | ● | ● | ● | ○ | ● | ● | ● |
| 3.8 Repetición espaciada | ○ (calentamiento) | ○ | ○ | ○ | ○ | ● | ○ |
| 3.9 Práctica intercalada | | | ○ | | ● | ● | ● |
| 3.10 Comprensión auditiva | ● | ● | ○ | ● | ● | ○ | ● |
| 3.11 Expresión oral | ● | ○ | ○ | | ● | ○ | ● |
| 3.12 Comprensión lectora | ● | ○ | ○ | ● | ○ | ○ | ● |
| 3.13 Expresión escrita | ● | ○ | ● | ○ | ○ | ○ | ● |
| 3.14 Conversación | | | | | ● | | ● |
| 3.15 Retroalimentación | ● | ● | ● | ● | ● (diferida) | ● | ○ (al final) |
| 3.16 Aprendizaje adaptativo | ○ | ○ | ○ | ○ | ○ | ● | ○ |
| 3.17 Dominio demostrado | ○ | ○ | ○ | ○ | ● | ● | ● |

### 5.2 Reglas de combinación

1. **Una lección, uno a tres objetivos** (blueprint §5.1). Los métodos sirven a esos objetivos, no al revés.
2. **Lo nuevo entra de una sola vía.** Una lección no introduce a la vez sonido nuevo, palabras nuevas y gramática nueva. Si hay gramática nueva, el vocabulario de la lección es conocido. [D]
3. **Cada unidad cierra el ciclo completo:** exposición → instrucción → práctica → recuperación → aplicación → comunicación, aunque cada lección use solo una parte.
4. **La evaluación aparece días después de la enseñanza**, a través del repaso, los escenarios y la comprobación de unidad.
5. **El repaso entra por el calentamiento y por los textos**, no interrumpiendo la lección.

---

## 6. Ejemplos de unidades educativas

Los ejemplos ilustran la metodología; el contenido y la secuencia reales los fija el currículo (Tarjeta 04). Cada unidad dura varias sesiones; las lecciones son de 3–10 minutos.

### 6.1 Unidad A1: «En la fonda: pedir de comer»

**Qué aprenderá.** Puedo entender un menú sencillo, pedir comida y bebida con cortesía, preguntar el precio y pagar en una fonda mexicana (escucha, lectura, expresión oral, escritura).

**Conocimientos previos.** Pre-A1 completo (o saltado con la comprobación D3); números 1–100; artículos y género (A1); *querer* en presente (1.ª y 3.ª persona); saludos y *por favor, gracias, con permiso*.

**Métodos.** Contenido comprensible (escena y diálogo), vocabulario en escena, pronunciación (diptongos en *agua, quiero*), instrucción explícita breve (*¿Me da…?* como bloque y *quiero* frente a *quisiera* sin análisis del condicional), recuperación, comprensión auditiva y lectora, expresión escrita y oral, conversación (escenario), retroalimentación, repaso espaciado.

**Desarrollo (6 lecciones):**

| Lección | Perfil | Qué ocurre |
|---|---|---|
| 1. La fonda | Palabras en escena | Escena ilustrada de una fonda con 8 palabras (*agua de jamaica, comida corrida, sopa, guisado, tortillas, la cuenta, el mesero, la mesera*) con audio; escuchar y señalar (práctica); escribir la palabra desde la imagen con banco y luego sin banco |
| 2. ¿Qué va a querer? | Comprensión | Diálogo de 6 turnos (audio primero, texto después). Preguntas sin opciones: ¿qué pide?, ¿cuánto paga? Nota cultural: *comida corrida*, *joven* para llamar al mesero |
| 3. Pedir con cortesía | Gramática (bloques) | Notar *¿Me da…?, Quiero…, ¿Me trae…?* en el diálogo; explicación breve de cortesía (*usted*); práctica guiada con fichas; oración propia: pedir dos cosas |
| 4. ¿Cuánto es? | Palabras + números | Precios en pesos; dictado de cantidades; leer una cuenta real |
| 5. En la mesa | Escenario | Escenario guiado con el mesero: turnos escritos (o hablados cuando haya comprobación) para pedir, preguntar y pagar. Retroalimentación al final, máximo dos correcciones |
| 6. Cierre | Comprobación breve | Escuchar un pedido nuevo y anotarlo; escribir un pedido propio; leer un menú desconocido y responder preguntas |

**Retirada de ayudas.** Imagen + audio + banco (lección 1) → audio sin texto (2) → fichas (3) → sin fichas (3, oración propia) → menú nuevo sin glosas (6) → días después, el calentamiento pide *escribir* las palabras sin imagen y una lectura nueva (una reseña de una fonda) las reutiliza.

**Aplicación.** El escenario de la lección 5 y, después, una entrada del Journal: «¿Qué comes normalmente al mediodía?».

**Evidencia del progreso.** Productiva: escribir las palabras sin ayuda, oración propia con *¿Me da…?*, turno de escenario. Receptiva: preguntas sobre el diálogo y el menú nuevo, dictado de precios. El dominio de *la cuenta* o *¿Me da…?* llega solo cuando esos éxitos se repiten en días distintos (≥7 días) y en dos tipos de actividad. El estudiante ve *Practicando* al terminar la unidad y *Lo entiendo / Lo uso* semanas después.

### 6.2 Unidad B1: «Te cuento lo que pasó: narrar una experiencia»

**Qué aprenderá.** Puedo contar una experiencia pasada con orden, contexto y reacciones, y entender a otros cuando narran (las cuatro habilidades).

**Conocimientos previos.** Pretérito regular e irregular frecuente (A2), imperfecto (A2, introducción), marcadores temporales básicos, vocabulario de viajes y vida diaria.

**Métodos.** Contenido comprensible (relato oral de un amigo sobre un viaje a Oaxaca), instrucción explícita (contraste pretérito/imperfecto: acción frente a escenario), gramática por procesamiento, práctica intercalada, vocabulario (marcadores: *de repente, mientras, al final, resulta que*), comprensión auditiva a velocidad natural, expresión escrita (narración de un párrafo), conversación (contar y reaccionar: *¡No manches!*, etiquetado como coloquial mexicano; *¡No me digas!*), retroalimentación diferida, repaso espaciado, dominio.

**Desarrollo.**
1. **Escuchar** el relato (velocidad natural, con opción lenta registrada como ayuda); preguntas abiertas sobre qué pasó y cómo se sintió.
2. **Notar** las formas: el estudiante marca en la transcripción qué verbos cuentan acciones y cuáles describen la escena.
3. **Explicación** del contraste con línea de tiempo y ejemplos correctos e incorrectos (*Estaba lloviendo cuando llegamos* / **Llovió cuando llegamos* con el significado de escena).
4. **Procesamiento:** escuchar frases y decidir si son escena o acción, sin producir.
5. **Práctica guiada:** completar una historia eligiendo la forma (práctica), luego conjugando sin opciones.
6. **Intercalado:** ejercicios que mezclan pretérito, imperfecto y presente.
7. **Producción:** escribir un párrafo sobre un viaje propio con al menos tres marcadores.
8. **Conversación:** escenario con el tutor (cuando exista) o escenario guiado escrito: contar el viaje y reaccionar al relato del otro.

**Retirada de ayudas.** Línea de tiempo visible → oculta; banco de marcadores → sin banco; párrafo con plantilla → sin plantilla; audio lento disponible → comprobación solo a velocidad natural.

**Evidencia del progreso.** Uso correcto de pretérito e imperfecto con verbos distintos en textos propios y escenarios (productivo), comprensión de relatos nuevos sin ayuda (receptivo). El `error_tag` «pretérito por imperfecto en descripciones» se sigue en el tiempo; si persiste, mini lección de refuerzo. El objetivo «puedo contar una experiencia pasada» se marca cumplido con evidencia de etapa 6 en dos habilidades y la comprobación de unidad.

### 6.3 Unidad C1: «Decirlo sin decirlo: ironía, cortesía y lo implícito»

**Qué aprenderá.** Puedo interpretar ironía, cortesía indirecta y significados implícitos en conversaciones y textos mexicanos, y ajustar mi propio discurso para suavizar, insinuar o marcar distancia según la situación.

**Conocimientos previos.** Subjuntivo completo, condicional de cortesía, marcadores del discurso (B2), registro formal e informal (B2), vocabulario abstracto.

**Métodos.** Contenido comprensible auténtico (fragmentos de columnas de opinión, una escena de conversación familiar, mensajes de trabajo), instrucción explícita puntual (estrategias de atenuación: condicional, diminutivo, *fíjate que…*, *a lo mejor*), vocabulario (matiz y connotación), pronunciación (entonación irónica), comprensión auditiva y lectora con inferencia, expresión escrita (reescribir un mensaje en tres registros), conversación (rechazar una invitación sin ofender; negociar con un jefe), retroalimentación sobre adecuación, aprendizaje adaptativo (temas profesionales o personales según objetivos), dominio de habilidad.

**Desarrollo.**
1. **Análisis** de una conversación grabada: ¿qué quiere decir realmente cada hablante? ¿Cómo lo sabes?
2. **El estudiante formula** las estrategias que observa; la explicación las confirma y completa.
3. **Contraste regional:** cómo se rechaza una invitación en México frente a otras variedades (reconocimiento, etiquetado).
4. **Transformación:** reescribir un correo directo para que sea cortés e indirecto, y otro para que sea irónico.
5. **Conversación** con el tutor: tres situaciones con distinto grado de formalidad.
6. **Texto auténtico:** columna de opinión con ironía; preguntas de interpretación.

**Retirada de ayudas.** Se parte de ejemplos anotados → ejemplos sin anotar → textos nuevos → producción propia sin modelos.

**Evidencia del progreso.** Rúbrica de adecuación pragmática y registro aplicada a los textos y conversaciones (decisiones M3 y M6; requiere las rúbricas y el evaluador validado), interpretación correcta de implícitos en textos y audios nuevos, y retención en una comprobación semanas después. No se mide por «conceptos dominados» sino por el objetivo de habilidad.

---

## 7. Reconocimiento, comprensión, recuperación, producción, aplicación y retención

Esta distinción es **obligatoria** en lecciones, actividades, evaluaciones, repaso y tutor. Son **dimensiones**, no una escalera estricta: un estudiante puede comprender algo que todavía no reconoce rápido, o reconocerlo sin entender su función. La secuencia de enseñanza sigue las etapas del blueprint §4.2 (ver M8 sobre el orden).

| Capacidad | Definición | Cómo se desarrolla | Actividades que la miden | Etapa | ¿Cuenta para dominio? |
|---|---|---|---|---|---|
| **Reconocimiento** | Identifica una palabra, estructura o respuesta cuando se le presenta | Exposición, emparejar, señalar, escuchar y elegir | Opción múltiple, emparejar, elegir imagen o sonido | 3 | **No** |
| **Comprensión** | Entiende su significado y su función en un contexto | Explicación, ejemplos en contexto, comprobación | Comprobación tras explicación (etapa 2, no cuenta); preguntas abiertas sobre textos y audios (etapa 6, sí cuenta, receptivo) | 2 y 6 | Solo la comprensión en contexto sin ayuda |
| **Recuperación** | Lo recuerda sin tener la respuesta visible | Práctica de recuperación con retirada de pistas | Escribir el significado, escribir en español, dictado, decirlo sin modelo | 5 | **Sí** |
| **Producción** | Lo usa para construir una expresión propia | Práctica guiada → oraciones propias | Oración propia, transformar, describir, narrar | 5–6 | **Sí** (productivo) |
| **Aplicación** | Lo usa o entiende apropiadamente en contextos diferentes | Lecturas, audios, escenarios, Journal, tutor | Lectura y escucha con preguntas, escenario, Journal | 6 | **Sí** |
| **Retención** | Lo sigue pudiendo usar después de un intervalo | Repetición espaciada, reaparición en contextos | Éxito independiente tras 7+ días (regla de dominio) y tras 14+ días (retención) | 7 | Es el dominio y su confirmación |

**Reglas que se derivan:** [D]
- La opción múltiple da evidencia de reconocimiento o comprensión, **nunca dominio productivo ni receptivo** (decisión de Addie, más estricta que la Tarjeta 00 §8, que solo lo prohíbe para el productivo).
- Una respuesta correcta con ayuda es práctica guiada (etapa 4), aunque la actividad sea de producción.
- Una respuesta correcta inmediatamente después de ver la solución no cuenta.
- La retención no se supone: se comprueba.
- Cada tipo de evidencia lleva su habilidad (`skill`) y su dirección (receptivo o productivo) (Tarjeta 02 §11).

---

## 8. Errores pedagógicos que Sobremesa debe evitar

Cada error lleva su prevención en Sobremesa. Los 20 primeros son los de la tarjeta; del 21 en adelante son añadidos.

| # | Error | Por qué perjudica | Cómo se previene |
|---|---|---|---|
| 1 | Enseñar con traducciones aisladas sin contexto | La palabra no se asocia a uso, colocaciones ni registro | Conceptos con ejemplos, escenas y audio; traducción como apoyo, no como contenido (3.3) |
| 2 | Depender exclusivamente de tarjetas de memoria | Reconocimiento sin uso; el producto se convierte en lo que Addie descartó | Lecciones en el centro; mazos en área secundaria; autoevaluación sin valor de dominio (blueprint P1) |
| 3 | Confundir reconocimiento con dominio | Progreso inflado; el estudiante cree saber lo que no puede usar | Opción múltiple nunca cuenta; sección 7 |
| 4 | Introducir gramática sin prerrequisitos | Incomprensión, memorización sin sentido | Grafo de prerrequisitos y validador (Tarjeta 02 §9) |
| 5 | Exigir producción independiente antes de instrucción y práctica | Frustración, errores que fosilizan | Regla de exigencia (blueprint §4.3); sección 2.5 |
| 6 | Demasiado contenido nuevo a la vez | Sobrecarga cognitiva (Sweller, 1988) | Una vía de novedad por lección; 6–10 palabras por lección de vocabulario (5.2) |
| 7 | Repetir actividades sin aumentar la capacidad de aplicación | Rinde en la sesión, no transfiere | Ayudas decrecientes y contextos nuevos (2.4, 3.8) |
| 8 | Corregir constantemente hasta interrumpir la comunicación | Ansiedad, conversaciones cortadas | Corrección diferida en comunicación; máximo dos por turno (3.15) |
| 9 | Audio demasiado difícil sin apoyo | El estudiante solo oye ruido y se desanima | Cobertura ~95 %, audio lento, preparación previa (3.10) |
| 10 | Enseñar pronunciación con aproximaciones incorrectas | Hábitos erróneos difíciles de corregir | Descripciones basadas en fonética española; audio nativo para Pre-A1 (3.4) |
| 11 | Limitar el vocabulario a niveles iniciales | Techo en B1; comprensión pobre de textos reales | Vocabulario en todos los niveles (Tarjeta 00 §2) |
| 12 | Expresiones sin contexto ni registro | Uso inadecuado (*güey* con un cliente) | Etiquetas de registro y región obligatorias (3.3) |
| 13 | Evaluar solo con opción múltiple | Mide reconocimiento, no uso | Catálogo de actividades con evidencia (blueprint §5.3) |
| 14 | Otorgar dominio por completar lecciones | Progreso falso | Regla §7.3 |
| 15 | IA que altera la progresión | Contenido sin prerrequisitos, reglas inventadas | Límites del tutor (Tarjeta 00 §11; blueprint §11.4) |
| 16 | Confundir fluidez con precisión | Se premia hablar rápido con errores, o se paraliza por exactitud | Criterios separados (3.11) |
| 17 | Confundir conocimiento gramatical con capacidad comunicativa | El estudiante explica la regla pero no la usa | Dominio por uso, no por explicación (3.6, 3.17) |
| 18 | Repetición espaciada como sustituto de enseñar | Se repasa lo que nunca se entendió | Repaso solo de lo enseñado; dificultad → enseñanza, no más repaso (3.8) |
| 19 | Mezclar contenidos sin razón pedagógica | Confusión, sin beneficio de discriminación | Intercalado con objetivo (3.9) |
| 20 | Avanzar de nivel sin evidencia | Huecos que se acumulan | Objetivos de nivel con evidencia y comprobaciones (3.17; M2) |
| 21 | Gamificación que premia actividad (puntos, rachas que se pierden) | Confunde actividad con aprendizaje; culpa | Racha que se pausa; progreso por evidencia (blueprint P6) |
| 22 | Presentar el español de España (u otra variedad) como neutro | Contradice la promesa mexicana | Contenido mexicano por defecto, otras variedades etiquetadas (Tarjeta 00 §6) |
| 23 | Marcar como error una variante válida | Enseña inseguridad y es lingüísticamente falso | Aceptar con nota (blueprint §3.4) |
| 24 | Adaptar a «estilos de aprendizaje» | Sin evidencia (Pashler et al., 2008); limita la variedad | Adaptar por evidencia, tiempo, objetivos y accesibilidad (3.16) |
| 25 | Hacer el contenido cada vez más fácil para mantener aciertos | Sensación de éxito sin progreso | Dificultad deseable en el repaso (3.8) |
| 26 | Ocultar la ayuda usada | Evidencia falsa | Toda ayuda se registra (blueprint §5.3) |
| 27 | Explicaciones que simplifican hasta ser falsas sin avisar | Hay que desaprender después | Marcar las primeras aproximaciones como tales (3.2) |
| 28 | Mostrar el texto mientras se escucha siempre | La escucha se vuelve lectura | Audio primero, texto después (3.10) |
| 29 | Aceptar evidencia de una sola fuente generada por IA | Riesgo de errores del modelo | La evidencia del tutor nunca cuenta sola (Tarjeta 02 §12.4) |
| 30 | Tratar el error de desarrollo como fracaso | Desmotiva un proceso normal | Tono neutro, razón breve (3.15) |

---

## 9. Criterios de calidad educativa y lista de verificación

### 9.1 Criterios

Una lección o material está bien diseñado si cumple estos doce criterios: [D]

| # | Criterio | Cómo se comprueba |
|---|---|---|
| C1 | Tiene un objetivo de aprendizaje específico | Declara 1–3 objetivos «puedo…» del currículo y los conceptos que introduce, practica y evalúa |
| C2 | Respeta los conocimientos previos | El validador no encuentra producción de conceptos sin introducir ni prerrequisitos ausentes |
| C3 | Usa métodos apropiados para el objetivo | Su perfil (2.2) corresponde al objetivo; justifica ejemplo o regla primero (2.3) |
| C4 | Presenta contenido comprensible | Cobertura léxica ≥ 95 % en textos y audios; lo nuevo tiene apoyo |
| C5 | Ofrece instrucción suficiente | Todo concepto nuevo que se exige tiene explicación validada o es deducible del contexto con comprobación |
| C6 | Incluye práctica apropiada | Hay práctica guiada antes de pedir recuperación independiente |
| C7 | Permite recuperar sin pistas | Al menos una actividad de etapa 5 o 6 (salvo perfiles de exposición de Pre-A1, justificados) |
| C8 | Da retroalimentación útil | Cada actividad que puede fallarse tiene razones de error previstas al nivel |
| C9 | Tiene aplicación significativa | La unidad incluye un uso en situación real (texto, escenario, Journal) |
| C10 | Evalúa con coherencia | La evidencia que produce cada actividad coincide con el catálogo del blueprint §5.3 |
| C11 | No confunde completar con dominar | Nada en la lección otorga dominio por completarla |
| C12 | Se integra en la progresión | Recicla lenguaje de unidades anteriores; sus conceptos vuelven en el repaso y en unidades posteriores |

### 9.2 Lista de verificación para revisar lecciones y materiales

Para usar en cada revisión de contenido (PR de currículo o lecciones). Cada casilla debe poder marcarse o justificarse.

**Objetivo y lugar en el currículo**
- [ ] La lección declara sus objetivos «puedo…» y sus conceptos (introduce / practica / evalúa).
- [ ] Los prerrequisitos de todo lo que se exige producir están enseñados antes.
- [ ] La lección recicla vocabulario o estructuras de unidades anteriores.

**Contenido**
- [ ] El español es mexicano por defecto; lo regional y lo de otras variedades está etiquetado.
- [ ] Cada expresión coloquial o idiomática tiene registro.
- [ ] Los textos y audios tienen ≥ 95 % de vocabulario conocido; lo nuevo está glosado.
- [ ] Hay audio para todo lo que se enseña; la voz es mexicana y natural.
- [ ] Las ilustraciones tienen función didáctica y texto alternativo.
- [ ] No hay más de una vía de novedad (sonido, vocabulario o gramática).

**Enseñanza**
- [ ] La decisión ejemplo-primero o regla-primero está justificada (2.3).
- [ ] Las explicaciones son cortas, correctas, sin terminología innecesaria, con ejemplos y el contraste relevante.
- [ ] Hay práctica guiada antes de la recuperación independiente.
- [ ] Las ayudas se retiran dentro de la lección o de la unidad.
- [ ] La opción múltiple solo se usa para introducir o comprobar.

**Práctica y evidencia**
- [ ] Al menos una actividad de etapa 5 o 6.
- [ ] Cada actividad produce la evidencia que indica el catálogo; las ayudas se registran.
- [ ] Se trabajan al menos dos habilidades en la lección y las cuatro en la unidad.

**Retroalimentación**
- [ ] Hay razones de error previstas para los errores más probables.
- [ ] Se aceptan variantes válidas y errores menores según las reglas (3.15).
- [ ] En escenarios, la corrección es diferida y limitada.

**Experiencia**
- [ ] La lección dura 3–10 minutos y se puede pausar después de cualquier actividad.
- [ ] Las instrucciones son claras y en el idioma que corresponde al nivel (D2).
- [ ] No hay elementos de culpa, puntos de actividad ni penalizaciones.

**Dominio**
- [ ] Nada otorga dominio por completar la lección.
- [ ] Los conceptos de la lección quedan programados para volver en otras formas.

---

## 10. Fuentes y fundamento pedagógico

### 10.1 Qué aporta cada enfoque, sus límites y cómo se complementan

Ninguna teoría explica todo el aprendizaje de una lengua. Sobremesa combina enfoques porque cada uno cubre lo que otros no.

| Enfoque | Qué aporta | Limitaciones | Cómo se complementa en Sobremesa | Tipo |
|---|---|---|---|---|
| **Contenido comprensible** (Krashen, 1982, 1985) | La necesidad de mucho input significativo y ligeramente por encima del nivel | La «hipótesis del input» es difícil de comprobar empíricamente (McLaughlin, 1987); el input solo no basta para la precisión productiva (Swain, 1985) | Se combina con instrucción explícita, *focus on form* y producción | [P], con [E] parcial (cobertura léxica) |
| **Instrucción explícita** (Norris y Ortega, 2000; Spada y Tomita, 2010; Goo et al., 2015) | Aprendizaje más rápido y medible de reglas y formas | Muchas medidas favorecen el conocimiento explícito; no garantiza uso espontáneo | Seguida siempre de práctica significativa y mucho input | [E] |
| **Práctica de recuperación** (Roediger y Karpicke, 2006; Rowland, 2014; Adesope et al., 2017) | Retención a largo plazo | Evidencia sobre todo con material verbal; menos con habilidades complejas | Base de la evidencia de dominio y del repaso | [E] |
| **Práctica espaciada** (Cepeda et al., 2006, 2008; Kim y Webb, 2022) | Retención duradera | Intervalos óptimos inciertos; dependen del horizonte de retención | Programación del repaso; regla de 7 días | [E] |
| **Práctica intercalada** (Kornell y Bjork, 2008; Brunmair y Richter, 2019) | Discriminación entre conceptos parecidos | Beneficio depende de la similitud; puede perjudicar con listas de palabras; poca investigación en L2 | Solo para contrastes y tras práctica en bloque | [E] con extrapolación |
| **Teoría de adquisición de habilidades** (DeKeyser, 2007) | Explica el paso de saber la regla a usarla con fluidez mediante práctica | No explica las secuencias de desarrollo; funciona mejor con reglas sencillas y estudiantes que pueden aprenderlas explícitamente | Justifica la progresión práctica guiada → independiente → automatizada | [P] con [E] parcial |
| **Focus on Form** (Long, 1991; Doughty y Williams, 1998) | Atender a la forma dentro de la comunicación, cuando surge la necesidad | Difícil de planear en una app; depende de detectar el momento | Notas de forma dentro de escenarios y lecturas; retroalimentación diferida | [P] con [E] |
| **Enseñanza comunicativa** (Canale y Swain, 1980; Richards y Rodgers, 2014) | La meta es la competencia comunicativa, no solo la gramática | Versiones «fuertes» descuidaron la precisión | Objetivos «puedo…», escenarios, registro y cultura, con instrucción explícita | [P] |
| **Enseñanza basada en tareas** (Ellis, 2003; Long, 2015; Bryfonski y McKay, 2019) | Tareas con resultado real que integran habilidades | En principiantes absolutos requiere mucho apoyo; la evaluación automática de tareas abiertas es difícil | Escenarios al final de cada unidad; las tareas abiertas cuentan como evidencia solo cuando se pueden evaluar con fiabilidad | [E/P] |
| **Interacción** (Long, 1996; Mackey y Goo, 2007) | Negociación de significado y retroalimentación en contexto | La interacción con IA no está tan estudiada como la humana | Escenarios y tutor dentro de límites | [E] |
| **Retroalimentación correctiva** (Lyster y Ranta, 1997; Russell y Spada, 2006; Li, 2010; Lyster y Saito, 2010; Bitchener y Ferris, 2012) | Mejora la precisión | Debate en escritura (Truscott, 1996); eficacia según tipo y momento | Explícita en lecciones, diferida y limitada en comunicación | [E] |
| **Pronunciación por inteligibilidad** (Munro y Derwing, 1995; Levis, 2005; Derwing y Munro, 2015; Lee et al., 2015) | Prioridades realistas y eficaces | Evaluación automática de pronunciación aún poco fiable para L2 | Prioridad a lo que impide entender; sin evidencia oral hasta validar | [E] |
| **Vocabulario** (Nation, 2013; Webb, 2007; Laufer y Hulstijn, 2001; Schmitt, 2008) | Qué significa saber una palabra; cuántos encuentros hacen falta | Los umbrales numéricos varían por estudio | Modelo de concepto léxico y repaso por sentido | [E/P] |
| **MCER / CEFR** (Consejo de Europa, 2001, 2020; Instituto Cervantes, 2006) | Niveles y descriptores «puede…» comunes | No es una teoría de adquisición ni un currículo; sus descriptores no fijan el orden gramatical | Niveles y promesas de nivel; el Plan Curricular del Instituto Cervantes como inventario de referencia para el español, adaptado al uso mexicano | Marco de referencia |
| **Aprendizaje para el dominio y diferencia aprendizaje/rendimiento** (Kulik et al., 1990; Soderstrom y Bjork, 2015) | Avanzar con evidencia; desconfiar del rendimiento inmediato | Los estudios clásicos son de otras materias | Regla de dominio espaciada | [E] |
| **Carga cognitiva y andamiaje** (Sweller, 1988; Kalyuga et al., 2003; Wood, Bruner y Ross, 1976) | Dosificar lo nuevo; retirar la ayuda con la pericia | Medir la carga en tiempo real es difícil | Una vía de novedad por lección; ayudas decrecientes | [E/P] |

**Decisiones propias de Sobremesa [D] que no derivan directamente de la investigación:** los números de la regla de dominio (3 éxitos, 3 días, 7 días, 2 tipos); la exclusión total de la opción múltiple para el dominio (más estricta que la investigación exige: la opción múltiple también produce efecto de recuperación, pero mide reconocimiento); los seis intervalos iniciales; el 95 % de cobertura con glosas; los límites de ayuda de la sección 2.4; los perfiles de lección; el tope de dos correcciones por turno. Son razonables y coherentes con la evidencia, pero son elecciones de producto que se calibrarán con datos.

### 10.2 Bibliografía

**Adquisición de segundas lenguas y enseñanza**
- Bitchener, J., y Ferris, D. R. (2012). *Written Corrective Feedback in Second Language Acquisition and Writing*. Routledge.
- Bryfonski, L., y McKay, T. H. (2019). TBLT implementation and evaluation: A meta-analysis. *Language Teaching Research, 23*(5), 603–632.
- Canale, M., y Swain, M. (1980). Theoretical bases of communicative approaches to second language teaching and testing. *Applied Linguistics, 1*(1), 1–47.
- Day, R. R., y Bamford, J. (1998). *Extensive Reading in the Second Language Classroom*. Cambridge University Press.
- DeKeyser, R. (2007). Skill acquisition theory. En B. VanPatten y J. Williams (Eds.), *Theories in Second Language Acquisition: An Introduction* (pp. 97–113). Lawrence Erlbaum.
- Doughty, C., y Williams, J. (Eds.). (1998). *Focus on Form in Classroom Second Language Acquisition*. Cambridge University Press.
- Ellis, R. (2003). *Task-based Language Learning and Teaching*. Oxford University Press.
- Ellis, R. (2005). Measuring implicit and explicit knowledge of a second language: A psychometric study. *Studies in Second Language Acquisition, 27*(2), 141–172.
- Field, J. (2008). *Listening in the Language Classroom*. Cambridge University Press.
- Goo, J., Granena, G., Yilmaz, Y., y Novella, M. (2015). Implicit and explicit instruction in L2 learning: Norris & Ortega (2000) revisited and updated. En P. Rebuschat (Ed.), *Implicit and Explicit Learning of Languages* (pp. 443–482). John Benjamins.
- Grabe, W. (2009). *Reading in a Second Language: Moving from Theory to Practice*. Cambridge University Press.
- Housen, A., y Kuiken, F. (2009). Complexity, accuracy, and fluency in second language acquisition. *Applied Linguistics, 30*(4), 461–473.
- Krashen, S. D. (1982). *Principles and Practice in Second Language Acquisition*. Pergamon.
- Krashen, S. D. (1985). *The Input Hypothesis: Issues and Implications*. Longman.
- Li, S. (2010). The effectiveness of corrective feedback in SLA: A meta-analysis. *Language Learning, 60*(2), 309–365.
- Lightbown, P. M., y Spada, N. (2013). *How Languages Are Learned* (4.ª ed.). Oxford University Press.
- Long, M. H. (1991). Focus on form: A design feature in language teaching methodology. En K. de Bot, R. Ginsberg y C. Kramsch (Eds.), *Foreign Language Research in Cross-Cultural Perspective* (pp. 39–52). John Benjamins.
- Long, M. H. (1996). The role of the linguistic environment in second language acquisition. En W. C. Ritchie y T. K. Bhatia (Eds.), *Handbook of Second Language Acquisition* (pp. 413–468). Academic Press.
- Long, M. H. (2015). *Second Language Acquisition and Task-Based Language Teaching*. Wiley-Blackwell.
- Lyster, R., y Ranta, L. (1997). Corrective feedback and learner uptake: Negotiation of form in communicative classrooms. *Studies in Second Language Acquisition, 19*(1), 37–66.
- Lyster, R., y Saito, K. (2010). Oral feedback in classroom SLA: A meta-analysis. *Studies in Second Language Acquisition, 32*(2), 265–302.
- Mackey, A., y Goo, J. (2007). Interaction research in SLA: A meta-analysis and research synthesis. En A. Mackey (Ed.), *Conversational Interaction in Second Language Acquisition* (pp. 407–452). Oxford University Press.
- McLaughlin, B. (1987). *Theories of Second-Language Learning*. Edward Arnold.
- Norris, J. M., y Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. *Language Learning, 50*(3), 417–528.
- Pienemann, M. (1998). *Language Processing and Second Language Development: Processability Theory*. John Benjamins.
- Richards, J. C., y Rodgers, T. S. (2014). *Approaches and Methods in Language Teaching* (3.ª ed.). Cambridge University Press.
- Russell, J., y Spada, N. (2006). The effectiveness of corrective feedback for the acquisition of L2 grammar: A meta-analysis of the research. En J. M. Norris y L. Ortega (Eds.), *Synthesizing Research on Language Learning and Teaching* (pp. 133–164). John Benjamins.
- Schmidt, R. W. (1990). The role of consciousness in second language learning. *Applied Linguistics, 11*(2), 129–158.
- Skehan, P. (1998). *A Cognitive Approach to Language Learning*. Oxford University Press.
- Spada, N., y Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. *Language Learning, 60*(2), 263–308.
- Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. En S. Gass y C. Madden (Eds.), *Input in Second Language Acquisition* (pp. 235–253). Newbury House.
- Truscott, J. (1996). The case against grammar correction in L2 writing classes. *Language Learning, 46*(2), 327–369.
- Vandergrift, L., y Goh, C. C. M. (2012). *Teaching and Learning Second Language Listening: Metacognition in Action*. Routledge.
- VanPatten, B. (Ed.). (2004). *Processing Instruction: Theory, Research, and Commentary*. Lawrence Erlbaum.

**Vocabulario y cobertura léxica**
- Hu, M., y Nation, I. S. P. (2000). Unknown vocabulary density and reading comprehension. *Reading in a Foreign Language, 13*(1), 403–430.
- Laufer, B. (1989). What percentage of text-lexis is essential for comprehension? En C. Laurén y M. Nordman (Eds.), *Special Language: From Humans Thinking to Thinking Machines* (pp. 316–323). Multilingual Matters.
- Laufer, B., y Hulstijn, J. (2001). Incidental vocabulary acquisition in a second language: The construct of task-induced involvement. *Applied Linguistics, 22*(1), 1–26.
- Laufer, B., y Ravenhorst-Kalovski, G. C. (2010). Lexical threshold revisited: Lexical text coverage, learners' vocabulary size and reading comprehension. *Reading in a Foreign Language, 22*(1), 15–30.
- Nation, I. S. P. (2006). How large a vocabulary is needed for reading and listening? *Canadian Modern Language Review, 63*(1), 59–82.
- Nation, I. S. P. (2013). *Learning Vocabulary in Another Language* (2.ª ed.). Cambridge University Press.
- Schmitt, N. (2008). Instructed second language vocabulary learning. *Language Teaching Research, 12*(3), 329–363.
- van Zeeland, H., y Schmitt, N. (2013). Lexical coverage in L1 and L2 listening comprehension: The same or different from reading comprehension? *Applied Linguistics, 34*(4), 457–479.
- Webb, S. (2007). The effects of repetition on vocabulary knowledge. *Applied Linguistics, 28*(1), 46–65.
- Wray, A. (2002). *Formulaic Language and the Lexicon*. Cambridge University Press.

**Pronunciación**
- Derwing, T. M., y Munro, M. J. (2015). *Pronunciation Fundamentals: Evidence-based Perspectives for L2 Teaching and Research*. John Benjamins.
- Lee, J., Jang, J., y Plonsky, L. (2015). The effectiveness of second language pronunciation instruction: A meta-analysis. *Applied Linguistics, 36*(3), 345–366.
- Levis, J. M. (2005). Changing contexts and shifting paradigms in pronunciation teaching. *TESOL Quarterly, 39*(3), 369–377.
- Logan, J. S., Lively, S. E., y Pisoni, D. B. (1991). Training Japanese listeners to identify English /r/ and /l/: A first report. *Journal of the Acoustical Society of America, 89*(2), 874–886.
- Munro, M. J., y Derwing, T. M. (1995). Foreign accent, comprehensibility, and intelligibility in the speech of second language learners. *Language Learning, 45*(1), 73–97.
- Thomson, R. I., y Derwing, T. M. (2015). The effectiveness of L2 pronunciation instruction: A narrative review. *Applied Linguistics, 36*(3), 326–344.

**Psicología cognitiva y diseño instruccional**
- Adesope, O. O., Trevisan, D. A., y Sundararajan, N. (2017). Rethinking the use of tests: A meta-analysis of practice testing. *Review of Educational Research, 87*(3), 659–701.
- Atkinson, R. K., Derry, S. J., Renkl, A., y Wortham, D. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214.
- Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings. En J. Metcalfe y A. Shimamura (Eds.), *Metacognition: Knowing about Knowing* (pp. 185–205). MIT Press.
- Bjork, E. L., y Bjork, R. A. (2011). Making things hard on yourself, but in a good way: Creating desirable difficulties to enhance learning. En M. A. Gernsbacher et al. (Eds.), *Psychology and the Real World* (pp. 56–64). Worth.
- Brunmair, M., y Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. *Psychological Bulletin, 145*(11), 1029–1052.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., y Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.
- Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., y Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science, 19*(11), 1095–1102.
- Corbett, A. T., y Anderson, J. R. (1994). Knowledge tracing: Modeling the acquisition of procedural knowledge. *User Modeling and User-Adapted Interaction, 4*(4), 253–278.
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., y Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58.
- Hattie, J., y Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81–112.
- Kalyuga, S., Ayres, P., Chandler, P., y Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist, 38*(1), 23–31.
- Karpicke, J. D., y Bauernschmidt, A. (2011). Spaced retrieval: Absolute spacing enhances learning regardless of relative spacing. *Journal of Experimental Psychology: Learning, Memory, and Cognition, 37*(5), 1250–1257.
- Karpicke, J. D., y Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science, 319*(5865), 966–968.
- Kim, S. K., y Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. *Language Learning, 72*(1), 269–319.
- Kornell, N., y Bjork, R. A. (2008). Learning concepts and categories: Is spacing the "enemy of induction"? *Psychological Science, 19*(6), 585–592.
- Kulik, C.-L. C., Kulik, J. A., y Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: A meta-analysis. *Review of Educational Research, 60*(2), 265–299.
- Mayer, R. E. (2009). *Multimedia Learning* (2.ª ed.). Cambridge University Press.
- Nakata, T. (2015). Effects of expanding and equal spacing on second language vocabulary learning: Does gradually increasing spacing increase vocabulary learning? *Studies in Second Language Acquisition, 37*(4), 677–711.
- Pashler, H., McDaniel, M., Rohrer, D., y Bjork, R. (2008). Learning styles: Concepts and evidence. *Psychological Science in the Public Interest, 9*(3), 105–119.
- Roediger, H. L., y Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255.
- Rohrer, D., y Taylor, K. (2007). The shuffling of mathematics problems improves learning. *Instructional Science, 35*(6), 481–498.
- Rosenshine, B. (2012). Principles of instruction: Research-based strategies that all teachers should know. *American Educator, 36*(1), 12–19, 39.
- Rowland, C. A. (2014). The effect of testing versus restudy on retention: A meta-analytic review of the testing effect. *Psychological Bulletin, 140*(6), 1432–1463.
- Settles, B., y Meeder, B. (2016). A trainable spaced repetition model for language learning. En *Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics* (pp. 1848–1858).
- Soderstrom, N. C., y Bjork, R. A. (2015). Learning versus performance: An integrative review. *Perspectives on Psychological Science, 10*(2), 176–199.
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2), 257–285.
- Wood, D., Bruner, J. S., y Ross, G. (1976). The role of tutoring in problem solving. *Journal of Child Psychology and Psychiatry, 17*(2), 89–100.

**Marco de referencia y descripción del español**
- Consejo de Europa (2001). *Common European Framework of Reference for Languages: Learning, Teaching, Assessment*. Cambridge University Press. Traducción: Instituto Cervantes (2002), *Marco común europeo de referencia para las lenguas: aprendizaje, enseñanza, evaluación*. Ministerio de Educación, Cultura y Deporte / Anaya.
- Consejo de Europa (2020). *Common European Framework of Reference for Languages: Learning, Teaching, Assessment — Companion Volume*. Council of Europe Publishing.
- Instituto Cervantes (2006). *Plan curricular del Instituto Cervantes: Niveles de referencia para el español*. Biblioteca Nueva.
- Real Academia Española y Asociación de Academias de la Lengua Española (2009). *Nueva gramática de la lengua española*. Espasa.
- Real Academia Española y Asociación de Academias de la Lengua Española (2010). *Ortografía de la lengua española*. Espasa.
- Real Academia Española y Asociación de Academias de la Lengua Española (2011). *Nueva gramática de la lengua española: Fonética y fonología*. Espasa.
- Butt, J., y Benjamin, C. (2011). *A New Reference Grammar of Modern Spanish* (5.ª ed.). Hodder Education.
- Davies, M., y Davies, K. H. (2018). *A Frequency Dictionary of Spanish: Core Vocabulary for Learners* (2.ª ed.). Routledge.
- El Colegio de México. *Diccionario del español de México* (DEM). En línea: dem.colmex.mx.
- Hualde, J. I. (2005). *The Sounds of Spanish*. Cambridge University Press.
- Lipski, J. M. (1994). *Latin American Spanish*. Longman.
- Moreno Fernández, F. (2009). *La lengua española en su geografía*. Arco/Libros.

### 10.3 Verificación de las referencias y límites de la evidencia

- **Comprobadas en línea al escribir este documento** (título, autores, revista y año): Kim y Webb (2022), Brunmair y Richter (2019), Bryfonski y McKay (2019), Goo et al. (2015), Soderstrom y Bjork (2015), Lee, Jang y Plonsky (2015).
- **El resto** son obras publicadas y ampliamente citadas en la disciplina, tomadas del conocimiento del autor sin consultarlas una por una en esta sesión. Antes de usar una cita textual o un número concreto de ellas en materiales públicos, debe comprobarse en la fuente original (sobre todo volumen y páginas).
- **No se incluyen citas textuales** ni porcentajes de efecto concretos, para no atribuir a los autores cifras no comprobadas.
- **Límites de la evidencia** que afectan a decisiones de Sobremesa:
  1. La práctica intercalada en segundas lenguas está poco estudiada; su uso aquí extrapola desde otras materias.
  2. Los umbrales de cobertura léxica (95 % y 98 %) vienen sobre todo de estudios con inglés como segunda lengua.
  3. La interacción con tutores de IA tiene mucha menos investigación que la interacción humana.
  4. La evaluación automática de pronunciación y de expresión libre para aprendices de español mexicano no está validada (Tarjeta 02 §10, §24).
  5. Las cifras de la regla de dominio no salen de un estudio concreto: son una decisión de diseño razonable (sección 10.1).
  6. La mayor parte de la investigación sobre español como lengua extranjera usa como referencia la norma peninsular o una «norma panhispánica»; para el uso mexicano se citan el DEM y obras dialectológicas, pero no hay un inventario curricular mexicano equivalente al del Instituto Cervantes.

---

## 11. Contradicciones y decisiones pendientes

No encontré contradicciones con la Tarjeta 00, el blueprint ni la Tarjeta 02 que obliguen a cambiar nada aprobado. Sí encontré **puntos que la Tarjeta 03 pide y que los documentos superiores no definen todavía, o que pueden leerse de dos maneras**. **Addie aprobó M1, M2, M3 y M6 el 25 de noviembre de 2026** (marcadas «Decidido»); son las que el currículo (Tarjeta 04) necesitaba. Las demás son recomendaciones vigentes: se aplican mientras Addie no indique otra cosa, y ninguna cambia un documento superior.

| # | Punto | Qué dicen los documentos | Decisión o recomendación |
|---|---|---|---|
| **M1** · Decidido (Addie, 25/11) | **Gramática en Pre-A1** | La Tarjeta 03 pide «primeras estructuras gramaticales» y «formación de palabras» en Pre-A1; el blueprint §6.2 dice que en Pre-A1 no se enseña gramática formal, solo notar *el/la*, *es*, *hay* como bloques. La Tarjeta 00 §2 pone género, número y artículos entre los fundamentos | **Notar y notas breves, sin exigir producción.** En Pre-A1, notas de una línea sobre *el/la*, *-o/-a* y *-s* al presentar palabras con imagen, y bloques fijos (*Me llamo…, Es…, Hay…*). La gramática como lección, con práctica y evidencia, empieza en A1. Así se cumplen las dos lecturas sin cambiar el blueprint |
| **M2** · Decidido (Addie, 25/11) | **Qué significa «avanzar de nivel»** | La Tarjeta 03 prohíbe avanzar de nivel sin evidencia (error 20); el blueprint §7.6 dice que las comprobaciones nunca bloquean contenido | **El camino recomendado avanza; nada se bloquea.** El selector del siguiente paso pasa a las unidades del nivel siguiente cuando los objetivos del nivel actual tienen la evidencia que declaran, o tras la comprobación de nivel. El estudiante puede abrir lecciones de cualquier nivel por su cuenta, pero el nivel mostrado en su progreso cambia solo con evidencia |
| **M3** · Decidido (Addie, 25/11) | **Dominio de una habilidad** (no de un concepto) | El blueprint §7.3 define el dominio por concepto; los objetivos de B2–C2 (argumentar, captar ironía) no se miden bien con conceptos | **Rúbricas por objetivo basadas en los descriptores del MCER**, aplicadas en las comprobaciones de unidad y nivel. Se definen en el blueprint de evaluación. Hasta que existan, los objetivos de habilidad abiertos se marcan como «sin evaluar» y no se muestran como cumplidos |
| M4 | **Cobertura léxica para lectura amplia** | El blueprint §10.1 y la Tarjeta 02 fijan 95 % con glosas | **Mantener 95 % para lecturas de lección con glosas y añadir 98 % para lectura amplia sin glosas** (biblioteca opcional). Es una ampliación, no un cambio |
| M5 | **Tildes y ortografía después de Pre-A1** | El blueprint §5.4 acepta tildes olvidadas con nota excepto en ortografía de Pre-A1 | **Contarlas también cuando son el objetivo de la lección** (lecciones de acentuación en A1–A2, y escritura formal en B2+). En el resto, aceptar con nota como hoy |
| **M6** · Decidido (Addie, 25/11) | **Expresión oral sin evidencia hasta validar la voz** | El blueprint §9.5 no da evidencia oral hasta validar el reconocimiento; las promesas de nivel incluyen hablar | **Mostrar la expresión oral como «práctica» sin dominio hasta la Fase 3 (ítem 27)**, y decirlo con claridad en la pantalla de progreso. No sustituir con evidencia escrita. Cuando haya comprobación, usar los criterios del método 3.11 |
| M7 | **Peso de la práctica intercalada en la evidencia** | Nada definido | Registrar si una actividad era intercalada; que el blueprint de evaluación decida si un éxito intercalado vale más. No cambia la regla actual |
| M8 | **Orden reconocimiento → comprensión** | La sección 6 de la Tarjeta 03 lista reconocimiento antes de comprensión; el blueprint §4.2 pone comprensión (etapa 2) antes que reconocimiento (etapa 3) | **Mantener las etapas del blueprint** y tratar las seis capacidades de la sección 7 como dimensiones, no como orden. No requiere decisión salvo que Addie prefiera otra cosa |
| M9 | **Opción múltiple y dominio receptivo** | La Tarjeta 00 §8 solo impide que la opción múltiple otorgue dominio productivo; Addie decidió que no cuente para ningún dominio | **Se mantiene la decisión de Addie** (más estricta). Se documenta para que nadie lo «corrija» leyendo solo la Tarjeta 00 |

---

## 12. Cómo sirve este documento a los siguientes

| Documento siguiente | Qué toma de aquí |
|---|---|
| **Tarjeta 04, mapa curricular Pre-A1 → C2** | Los principios 1–2 y 4 (progresión, exigencia, integración), la progresión por nivel (sección 4), los perfiles de lección y las reglas de combinación (2.2, 5.2), las respuestas a M1–M3 |
| Arquitectura de lecciones | Las once etapas y su relación con los pasos (2.1), los perfiles (2.2), ejemplo o regla primero (2.3), retirada de ayuda (2.4), criterios y lista de verificación (sección 9) |
| Sistema de vocabulario | Método 3.3 y 3.5; cobertura léxica (3.1, M4) |
| Sistema de gramática | Método 3.6, tabla de grandes áreas, procesamiento de input, contrastes intercalados (3.9) |
| Evaluación y dominio | Sección 7, método 3.17, M2, M3, M6, M7; los criterios orales (3.11) |
| Motor adaptativo y repaso | Métodos 3.8, 3.9, 3.16; reglas de retirada de ayuda (2.4) |
| Comprensión auditiva, expresión oral, audio | Métodos 3.4, 3.10, 3.11 |
| Journal y escritura | Método 3.13 |
| Tutor de IA | Métodos 3.14, 3.15, 3.16; errores 15 y 29; límites de la evidencia del tutor |
| Revisión de contenido (PR de lecciones) | Lista de verificación 9.2 |

Este documento se actualiza si Addie cambia alguna recomendación vigente (M4, M5, M7–M9) y cuando los datos reales de los estudiantes permitan calibrar los valores iniciales.
