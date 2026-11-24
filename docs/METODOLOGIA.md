# Metodología de Sobremesa

Versión implementada a partir de la **Tarjeta 03 — Enfoque educativo centrado
en lecciones y juegos** (2026-11-24). Este documento explica cómo la
plataforma aplica cada punto, y dónde está en el código.

## Directriz fundamental

Sobremesa es una plataforma de aprendizaje basada en **lecciones
estructuradas, práctica guiada, juegos educativos y aplicación real del
español**. No es una aplicación de tarjetas de memoria.

- Las tarjetas existen como herramienta **opcional** de repaso (`/tarjetas`).
- Las tarjetas nunca definen el currículo, la estructura ni la experiencia
  diaria.

## 1. Jerarquía de la experiencia

Cada lección (`src/lib/lessons/types.ts`) se organiza en cinco etapas. El
estudiante las ve con un nombre corto:

| Etapa | Nombre visible | Qué hace | Pasos posibles |
|---|---|---|---|
| 1. Lección (presentación) | **Aprende** | Introduce y explica contenido nuevo con ejemplos en contexto y audio | explicación, vocabulario, conversación |
| 2. Práctica guiada | **Practica** | Practicar con distintos grados de ayuda | completar, construir, transformar, corregir, escuchar (máx. 2 de opción múltiple) |
| 3. Juegos educativos | **Juega** | Reforzar con un objetivo identificable | armar frases, relacionar, ordenar, escuchar, simulación, corregir, pronunciar |
| 4. Aplicación comunicativa | **Úsalo** | Usar lo aprendido en un contexto nuevo | simulación, escritura libre (Pre-A1: pronunciar, construir) |
| 5. Evaluación | **Demuéstralo** | Evidencia sin pistas, con material nuevo | mayoría productiva; como máximo una de opción múltiple |

**Revisión.** La página `/repaso` arma rondas de práctica mixta con
actividades de lecciones ya estudiadas. Empieza por las lecciones con menor
producción y alterna entre lecciones. Las tarjetas aparecen al lado, como
opción secundaria.

**Flexibilidad.** Las cinco etapas son fijas, pero su contenido varía con el
objetivo:

- Una lección de pronunciación se apoya en escucha, discriminación de sonidos
  y producción oral.
- Una de gramática necesita explicación explícita, comparación y
  construcción.
- Una situación real se apoya en conversación, simulación y escritura.

## 2. Integración entre enseñanza y juegos

La unidad «Comer y comprar» (A1) sigue la secuencia del ejemplo del
restaurante:

| Paso | Dónde ocurre |
|---|---|
| 1. Introducción al vocabulario | `a1-taqueria-carta`, Aprende |
| 2. Explicación de «Quisiera…», «¿Me da…?», «¿Qué me recomienda?» | `a1-taqueria-carta`, Aprende |
| 3. Comprensión: escuchar una conversación entre cliente y mesero | `a1-taqueria-pedir`, Aprende y Practica |
| 4. Práctica guiada: construir respuestas, completar intercambios | `a1-taqueria-pedir`, Practica |
| 5. Juego: simulación interactiva para pedir para dos personas y pagar | `a1-taqueria-pedir`, Juega |
| 6. Aplicación sin respuestas predeterminadas | `a1-taqueria-pedir`, Úsalo (pedido por teléfono y escritura en una fonda) |
| 7. Evaluación | `a1-taqueria-pedir`, Demuéstralo |
| 8. Consolidación | `a1-mercado` reutiliza «¿Me da…?», y `/repaso` vuelve a traer el contenido |

## 3. Los 17 métodos

> **Pendiente.** La lista de los 17 métodos no se ha compartido todavía.
> Cuando llegue, se completa esta tabla para cada método.

| Método | Cómo enseña contenido nuevo | Cómo entra en una lección | Práctica guiada | Juegos que lo refuerzan | Aplicación real | Evidencia que mide |
|---|---|---|---|---|---|---|
| *(pendiente)* | | | | | | |

**Criterio.** No todos los métodos necesitan un juego propio, ni aparecen en
todas las lecciones. Los juegos se eligen por su valor pedagógico.

## 4. Diseño pedagógico de los juegos

### Ficha de cada tipo de actividad

Cada tipo de actividad declara su objetivo y lo que mide en
`src/lib/lessons/activities.ts`. Los campos de la ficha:

| # | Campo | Dónde se define |
|---|---|---|
| 1 | Objetivo de aprendizaje | `objective` de la lección |
| 2 | Nivel | `level` de la lección |
| 3 | Conocimientos previos | `prerequisites` |
| 4 | Habilidad lingüística | Tipo de actividad |
| 5 | Conceptos que practica | Contenido del paso |
| 6 | Instrucciones | `prompt` del paso |
| 7 | Mecánica | `activities.ts` |
| 8 | Retroalimentación | `explanation` de cada paso |
| 9 | Dificultad | Etapa y nivel |
| 10 | Evidencia que produce | Capacidad del paso |
| 11 | Relación con el currículo | Unidad, lección y etapa |
| 12 | Reutilización | `connections` y `/repaso` |

### Qué mide cada actividad

| Actividad | Juego | Mecánica | Mide | Evidencia | Retroalimentación |
|---|---|---|---|---|---|
| Escucha (`listen`) | Sí | Oír sin ver el texto y elegir el significado | Comprensión | Entiende la forma oral | Respuesta, texto oído y por qué |
| Elige (`choose`) | No | Elegir la opción correcta | Reconocimiento | Reconoce la forma; **no** es uso productivo | Respuesta y por qué |
| Arma la frase (`build`) | Sí | Ordenar fichas de palabras, con fichas que sobran | Construcción | Orden y forma correctos | Frase correcta y regla |
| Completa (`fill`) | No | Escribir lo que falta, sin opciones | Recuperación | Produce la forma sin ayuda | Respuesta, aviso de acentos y por qué |
| Ordena (`order`) | Sí | Ordenar una conversación o una historia | Comprensión | Entiende la estructura del intercambio | Orden correcto y la pista |
| Relaciona (`match`) | Sí | Emparejar expresión con situación o respuesta | Comprensión | Conecta lengua y contexto | Cada pareja, al momento |
| Corrige (`fix`) | Sí | Detectar el error y reescribir | Recuperación | Nota el error y produce la forma correcta | Frase corregida y qué estaba mal |
| Transforma (`transform`) | No | Reescribir según una instrucción | Aplicación | Aplica la regla a algo nuevo | Versiones aceptadas y regla |
| Pronuncia (`speak`) | Sí | Decirlo en voz alta; reconocimiento de voz o comparación con el modelo | Comunicación | Producción oral comprensible | Lo que se oyó, comparado con el modelo, y un consejo |
| Simulación (`scenario`) | Sí | Elegir qué decir en cada turno de una situación | Aplicación | Lengua adecuada a significado y registro | Cada elección: ideal, funciona o malentendido, y por qué |
| Escribe (`write`) | No | Escribir libremente y autoevaluarse | Comunicación | Producción escrita independiente | Lista de requisitos y dos modelos |

### Tipos de juego y qué mide cada uno

| Tipo de juego | Qué mide | Actividades |
|---|---|---|
| Reconocimiento | Reconocer la forma o el significado | Elige |
| Comprensión | Entender un texto, un audio o una situación | Escucha, Ordena, Relaciona |
| Recuperación | Producir de memoria, sin opciones | Completa, Corrige |
| Construcción | Armar estructuras correctas | Arma la frase |
| Aplicación | Usar lo aprendido en un contexto nuevo | Transforma, Simulación |
| Comunicación | Cumplir una tarea comunicativa | Pronuncia, Escribe |

### Puntaje frente a dominio

Una puntuación alta en un juego **no** equivale a dominio:

- Una lección se supera solo con la **evaluación final** (70% o más).
- La evaluación usa material nuevo y no da pistas.
- El resumen muestra por separado:
  - **reconocimiento**, que no cuenta como dominio;
  - **comprensión**;
  - **producción**;
  - **comunicación**.

**Acentos:**

- Una respuesta correcta salvo por los acentos recibe crédito parcial (75%).
- Si el error que se corrige es el propio acento, no recibe crédito.

## 5. Progresión de los juegos por nivel

| Nivel | Lecciones actuales | Qué exigen los juegos |
|---|---|---|
| **Pre-A1** | `pre-vocales`, `pre-letras`, `pre-saludos` | Identificar sonidos (pares como pero/perro), asociar palabra y sonido, construir sílabas y palabras, elegir expresiones básicas, pronunciar |
| **A1–A2** | `a1-*`, `a2-*` | Construir oraciones, ordenar conversaciones, vocabulario en contexto, situaciones cotidianas simuladas (taquería, mercado, planes), respuestas guiadas |
| **B1–B2** | `b1-*`, `b2-*` | Razonar el tiempo o el modo (pretérito o imperfecto, subjuntivo), narrar, opinar con matices, resolver situaciones menos predecibles, condiciones reales o hipotéticas |
| **C1** | `c1-registro`, `c1-matices` | Adaptar el registro (tú o usted, suavizar), interpretar ironía, refranes y doble sentido, elegir lo adecuado al contexto |
| **Profesional** | `pro-llamada` | Llamada de soporte completa en usted: verificar datos, decir que no con cortesía, calmar a un cliente molesto, escribir un correo de seguimiento |

Los juegos avanzados piden **razonamiento lingüístico y flexibilidad
comunicativa**, no solo vocabulario más difícil.

## 6. Requisitos para las lecciones

Cada lección especifica, cuando corresponde:

- **Objetivo:** `objective`, más `canDo` (frases «Puedo…»).
- **Nivel y conocimientos previos:** `level`, `prerequisites`.
- **Conceptos nuevos:** `newConcepts`.
- **Explicación y ejemplos en contexto:** etapa Aprende.
- **Material auditivo:** cada ejemplo, palabra y línea de diálogo se escucha
  con voz de español de México.
- **Práctica guiada:** etapa Practica.
- **Oportunidades de recuperación:** completar, corregir, transformar.
- **Actividades interactivas:** etapa Juega.
- **Aplicación comunicativa:** etapa Úsalo.
- **Retroalimentación:** cada paso con puntaje explica por qué.
- **Evidencia de aprendizaje:** etapa Demuéstralo, más el resumen por tipo de
  evidencia.
- **Conexión con lecciones anteriores y posteriores:** `connections`, más los
  avisos de prerrequisitos en la portada de la lección.

**Cómo se verifica:** las reglas de redacción están en
`content/lessons/LESSON_SPEC.md`, y `content/lessons/validate.py` las
comprueba automáticamente. Entre otras cosas, verifica que:

- las etapas estén completas y en orden;
- la evaluación sea mayormente productiva;
- la evaluación no reutilice frases anteriores;
- cada lección desde A1 tenga escritura;
- cada simulación tenga exactamente una respuesta ideal por turno.

## 7. Criterios de calidad educativa (lista de verificación)

- [ ] La lección enseña algo concreto y nuevo, o desarrolla una habilidad identificable.
- [ ] El estudiante comprende qué está aprendiendo y por qué (objetivo y frases «Puedo…» en la portada).
- [ ] La explicación es apropiada para su nivel (idioma de instrucción según el nivel).
- [ ] La práctica está relacionada directamente con el objetivo.
- [ ] Los juegos refuerzan conocimientos y no son actividades desconectadas.
- [ ] Las actividades avanzan de la comprensión a la aplicación.
- [ ] Existe una oportunidad de usar el conocimiento de forma independiente (Úsalo).
- [ ] La experiencia no depende de tarjetas ni de preguntas de opción múltiple.
- [ ] La revisión complementa el aprendizaje principal.
- [ ] La evaluación usa evidencia coherente con la habilidad que se pretende desarrollar.

## 8. Restricción permanente

- Las flashcards no son el núcleo del currículo.
- Las lecciones no se organizan como sucesiones de tarjetas.
- La revisión espaciada no determina la experiencia diaria.
- Las preguntas de opción múltiple no son la principal forma de práctica.
- Los juegos tienen objetivos pedagógicos reales.
- Las actividades deben estar conectadas con una… *(el texto de la Tarjeta 03
  se corta aquí; falta completar este punto)*.
