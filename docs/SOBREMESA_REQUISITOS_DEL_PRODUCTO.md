# Sobremesa — Requisitos del producto y arquitectura general (Tarjeta 02)

**Fecha:** 24 de noviembre de 2026
**Versión del código revisada:** `main` en `291ec2d` (después de los PR #5 a #9).
**Tipo de documento:** requisitos y arquitectura propuesta. **No implementa nada.** No cambia código, base de datos, autenticación, infraestructura ni diseño. Documentar una propuesta no autoriza ejecutarla (sección 21).
**Diagrama:** [`SOBREMESA_DIAGRAMA_ARQUITECTURA.md`](SOBREMESA_DIAGRAMA_ARQUITECTURA.md).

### Fuentes y jerarquía

La jerarquía es la de la Tarjeta 00, sección 13. Un documento inferior respeta todos los superiores.

| Nivel | Documento | Estado | Uso aquí |
|---|---|---|---|
| 1 | [Tarjeta 00](TARJETA_00.md) | En `main` (PR #6) | Reglas que todo cumple |
| 2 | [Master Product Blueprint](MASTER_PRODUCT_BLUEPRINT.md) | Aprobado completo (secciones 1–14) el 24/11 (PR #8 y #9) | Define el *qué* y el *porqué*. Este documento define el *cómo*. Sus fases (§14) sustituyen las hojas de ruta de las dos auditorías |
| 3 | Blueprints especializados | No existen todavía | Se citan donde deberán ampliar este documento |
| 4 | [Auditoría aprobada](../SOBREMESA_AUDITORIA_DEL_PROYECTO.md) (PR #7, aprobada el 24/11) y [`SOBREMESA_PROJECT_STATUS.md`](../SOBREMESA_PROJECT_STATUS.md) | Aprobada | Qué existe hoy. Los códigos E1–E9, T1–T12 y P0–PD4 remiten a ella |

**Si hay diferencias, manda el blueprint.** La única diferencia encontrada es la navegación (sección 5.1): se explica y se recomienda una solución, como pide la Tarjeta 00 §13. Las referencias «ítem N» remiten a las fases del blueprint §14; los códigos P0-1…P4-5 remiten a la auditoría en español.

### Convenciones

- **Existe [H]**: comprobado en el código o en la auditoría. **Propuesto**: no existe; es una recomendación.
- Estados de un sistema (Tarjeta 02, §17.9): *Implementado*, *Parcial*, *Solo visual*, *Marcador de posición*, *Inexistente*, *Con errores*, *No verificado*.
- Decisiones de Addie usadas (24/11/2026): las lecciones, no las tarjetas, son el centro; la opción múltiple nunca otorga dominio; el dominio exige éxito repetido en repasos espaciados, separado en receptivo y productivo; la racha se pausa y nunca se reinicia; paleta cálida en toda la app; los mazos siguen abriéndose desde un área secundaria; ilustraciones de cuento generadas; navegación Explore · Journal · Me (Tarjeta 02); el audio va primero después de la Fase 0 y el tutor después del currículo, la evidencia y los escenarios. Decisiones del blueprint §14.4, aprobadas el 24/11: **D1** grabaciones de hablantes nativos para los sonidos de Pre-A1 y los pares mínimos, y voces sintéticas mexicanas de alta calidad para el resto, con revisión de muestras; **D2** interfaz en inglés con palabras fijas en español para ideas clave, y opción de interfaz en español desde A2; **D3** una comprobación breve permite saltar Pre-A1, sin obligar a nadie a repetirlo.

---

## 1. Resumen ejecutivo

**Qué existe.** Sobremesa es hoy una aplicación de tarjetas con repetición espaciada, pequeña, ordenada y estable: TanStack Start y React 19 en Netlify, Postgres (Netlify Database) con cuatro tablas, cuentas con Firebase y 6,697 tarjetas mayormente mexicanas en 294 mazos. No hay currículo, lecciones, audio, producción, tutor, Journal, configuración ni pruebas. El «dominio» actual no es confiable (E1, E2).

**Qué se recomienda.** Ampliar la arquitectura existente, no reconstruirla. Se conserva la pila, las tablas actuales y cada id de tarjeta. Encima se agregan, por etapas, los tres sistemas del blueprint:
1. **Currículo** (qué se enseña): niveles MCER → unidades → objetivos → conceptos con prerrequisitos. Datos versionados en el repositorio, como hoy.
2. **Enseñanza** (cómo se enseña): un motor de lecciones con un catálogo de tipos de actividad.
3. **Evaluación** (cómo se mide): eventos de evidencia de solo agregar, etapas y dominio receptivo y productivo por concepto.

Sobre esos tres sistemas se apoyan el selector del siguiente paso, el repaso, el progreso, el audio, el Journal y el tutor de IA.

**Qué se construye primero.** El orden es el del blueprint §14: terminar la Fase 0 (en curso) → pruebas y CI → contenido cargado desde el servidor → **audio**, en paralelo con el modelo curricular y la evidencia → motor de lecciones con Pre-A1. Luego las actividades hasta A2, y después ajustes y privacidad, Journal y tutor (sección 22).

**Qué necesita la aprobación de Addie.** Las decisiones de la sección 21. Las primeras que bloquean trabajo son: R20 (pruebas y CI, ítem 6), R15 y R16 (qué servicio de voces y dónde guardar el audio, ítem 9), R11 (los ids de concepto son los ids de tarjeta, ítem 10), R1 y R7 (tablas de evidencia y uso del progreso actual, ítem 11). La agrupación de pantallas en Explore · Journal · Me (PD4) ya está decidida.

---

## 2. Propósito del producto

| Aspecto | Definición |
|---|---|
| **Misión** | Llevar a un adulto desde cero hasta comprender, pensar y comunicarse por su cuenta en **español mexicano**, de Pre-A1 a C2 (blueprint §1.1). El nombre es la meta: participar en la conversación que sigue después de comer. |
| **Problema que resuelve** | Las apps comunes premian la constancia y las tarjetas, no la comunicación. Castigan los días perdidos y no saben si la persona realmente puede usar lo que vio. Los cursos estructurados exigen horarios rígidos. |
| **Objetivos educativos** | Cumplir la promesa de cada nivel (blueprint §3.1) en las cuatro habilidades, con evidencia de comprensión y producción independientes que se mantenga con el tiempo. |
| **Experiencia deseada** | Cálida, tranquila, estructurada y flexible. Un siguiente paso claro, sesiones de 5 a 30 minutos, pausa y reanudación en cualquier punto, regreso sin culpa. |
| **Diferenciadores** | (1) Currículo completo con prerrequisitos, no listas de palabras. (2) Dominio basado en evidencia, separado en entender y producir. (3) Español mexicano por defecto, con variantes etiquetadas y nunca marcadas como error. (4) Un mundo ilustrado tipo cuento. (5) Un tutor anclado al currículo y al progreso real. (6) Diseño para adultos con poco tiempo o dificultad para concentrarse. |
| **Lo que no es** | Una app de tarjetas, puntos, rachas o actividades sueltas. |

### Alcance funcional

El alcance sigue las fases del blueprint §14:

| Fase | Alcance | Terminada cuando |
|---|---|---|
| **0** (en curso) | Progreso honesto, errores amables, racha que se pausa, límites y encabezados, textos correctos | Ninguna pantalla exagera el aprendizaje, ningún SQL llega al visitante, un día perdido no reinicia nada |
| **1** | Pruebas y CI, contenido desde el servidor, contenido mexicano, audio, modelo curricular, modelo de evidencia | Currículo y evidencia pasan sus validaciones; el audio de Pre-A1 existe y fue revisado de oído |
| **2** | Motor de lecciones con Pre-A1, inicio con un solo paso, producción y escritura, A1, repaso v2, ayuda ante dificultades, escucha, lectura, habla paso 1, A2–B1, escenarios, comprobaciones y ubicación | Una persona nueva llega de Pre-A1 al final de A2 solo con lecciones, con progreso receptivo y productivo honesto, sin abrir un mazo |
| **3** | Ajustes y privacidad, Journal, tutor de IA, habla comprobada, B2 | El tutor pasa su conjunto de evaluación sin contenido fuera de nivel; el Journal es privado, exportable y borrable |
| **4** | C1–C2, variedades regionales para reconocimiento, refinamientos | — |

## 3. Público objetivo

Adultos (blueprint §1.2) que:
- trabajan muchas horas y estudian en ratos cortos e irregulares;
- se distraen o se abruman con facilidad;
- faltan días o semanas y necesitan volver sin culpa;
- quieren español mexicano real para la familia, la pareja, los amigos, los viajes, el trabajo o vivir en México. Incluye español laboral para atención a miembros y distribuidores (los materiales de Addie y el nivel Profesional).

| Necesidad | Requisito que genera |
|---|---|
| Poco tiempo | Sesiones corta (≈5 min), estándar (≈15) y larga (≈30); cada actividad se guarda al terminarla |
| Concentración variable | Una sola acción principal por pantalla; instrucciones de una línea; nada de tableros recargados |
| Horarios irregulares | Racha que se pausa; repaso con tope; actualización suave después de una ausencia |
| Partir de cero | Pre-A1 con letras, sonidos y audio desde la primera lección |
| Usar el idioma | Producción, escenarios y escritura propia, no solo reconocimiento |
| Accesibilidad | WCAG 2.2 AA; español marcado `lang="es"`; movimiento reducido; subtítulos y transcripciones del audio |

---

## 4. Recorridos principales

Cada recorrido indica qué existe hoy [H] y qué se propone. Las pantallas se describen en la sección 6.

### A. Primer ingreso

| | |
|---|---|
| **Hoy [H]** | Se entra directo a la biblioteca de mazos. La cuenta es opcional. No hay bienvenida, ubicación, preferencias ni metas. |
| **Punto de entrada** | Primera visita a `/` sin cookie de estudiante, o con cookie pero sin preferencias guardadas. |
| **Pantallas** | Bienvenida → (Iniciar sesión, opcional) → «¿Desde dónde empiezas?» → (Comprobación breve para saltar Pre-A1, opcional; decisión D3 del blueprint) → Preferencias mínimas → Explore con la primera lección recomendada. |
| **Sistemas** | Navegación, autenticación, perfil y preferencias, currículo, evaluación (ubicación), selector del siguiente paso. |
| **Datos** | Id anónimo (existe); cuenta de Firebase (existe); preferencias (nuevo: duración de sesión, tú/usted, meta, zona horaria); resultado de ubicación como evidencia «se asume conocido» (nuevo). |
| **Acciones** | Leer una explicación breve (máx. 3 pantallas, se puede saltar); elegir «Empiezo desde cero» o «Ya leo algo de español»; elegir la duración de sesión y el motivo (opcional); empezar. |
| **Resultado** | La persona está en la primera lección adecuada en menos de 2 minutos, con o sin cuenta. |
| **Excepciones** | Abandona a la mitad: se guarda lo elegido y la próxima vez se reanuda. Rechaza la comprobación o no la supera: empieza en Pre-A1, unidad 1. Estudiante con progreso anterior: se le ofrece la comprobación y nunca se le obliga a volver a Pre-A1 (D3). Ya tiene progreso anónimo y luego inicia sesión: se aplica la fusión existente, pero **se pregunta antes de fusionar** (riesgo de computadora compartida, auditoría §17; decisión R13). Falla la red: mensaje amable y reintento; nada se pierde. |

### B. Aprendizaje diario

| | |
|---|---|
| **Hoy [H]** | Inicio con un mazo destacado, sesión de 12 tarjetas, resumen. |
| **Punto de entrada** | Abrir la app (Explore). |
| **Pantallas** | Explore (Hoy) → Lección (reproductor) → Resumen de lección → Explore. |
| **Sistemas** | Selector del siguiente paso, motor de lecciones, currículo, contenido, audio, evaluación, repaso, progreso. |
| **Datos** | Avance de lecciones, estado por concepto, conceptos vencidos, preferencias, contenido de la lección (cargado desde el servidor). |
| **Acciones** | Pulsar la acción principal; resolver actividades; escuchar; escribir; pausar o salir cuando quiera. |
| **Resultado** | Cada intento escribe evidencia en el servidor. El resumen dice qué se aprendió y qué volverá, y cuándo, sin calificación numérica. Explore propone el siguiente paso. |
| **Excepciones** | Sin conexión a mitad de la lección: la actividad actual sigue en pantalla, el envío se reintenta y se avisa si no se guardó (no se pierde en silencio). Error del servidor: mensaje amable sin SQL (P0-2). Contenido faltante: error registrado y lección omitida en el selector. |

### C. Continuación del aprendizaje

| | |
|---|---|
| **Hoy [H]** | Al salir a mitad de la sesión se pierde la posición; las respuestas ya calificadas se guardan. |
| **Punto de entrada** | Explore después de una pausa, en el mismo dispositivo o en otro. |
| **Pantallas** | Explore → «Continuar: [lección], actividad 4 de 9» → Lección. |
| **Sistemas** | Avance de lecciones, selector, repaso, preferencias. |
| **Datos** | `lesson_progress` (nuevo): lección, actividad actual, versión del contenido, fecha. |
| **Acciones** | Continuar; o elegir otra duración de sesión para hoy («Tengo 5 minutos»). |
| **Resultado** | Reanuda en la misma actividad. Si pasaron más de 14 días, empieza con un repaso suave de 2–3 minutos de lo último aprendido (blueprint §4.7). |
| **Excepciones** | La lección cambió de versión desde la pausa: se reanuda en la primera actividad no completada que todavía existe; la evidencia anterior se conserva. Avance en dos dispositivos: gana el más reciente. |

### D. Repaso

| | |
|---|---|
| **Hoy [H]** | Los vencidos van primero dentro de cada mazo; solo tarjetas. |
| **Punto de entrada** | Calentamiento al inicio de una lección (lo normal), o un repaso breve propuesto como siguiente paso cuando hace falta (blueprint §4.4). El repaso **no tiene pantalla propia** (blueprint §12.1). |
| **Pantallas** | Lección (paso 0 de calentamiento), o el reproductor de lecciones con un repaso breve → Resumen. |
| **Sistemas** | Repaso, evaluación, currículo, motor de lecciones (mismas actividades), audio. |
| **Datos** | Estado por concepto (fuerza de repaso receptiva y productiva, vencimiento, errores recurrentes). |
| **Acciones** | Resolver actividades variadas: escribir el significado, escribir en español, dictado, completar una oración, entender un fragmento. |
| **Resultado** | Se actualizan la fuerza de repaso y la etapa. El dominio solo cambia con la regla del blueprint §7.3. |
| **Excepciones** | Muchos vencidos tras una ausencia: tope por sesión y prioridad por importancia y riesgo; nunca se muestra «312 pendientes». Nada vencido: no se ofrece repaso. |

### E. Comunicación con el tutor

| | |
|---|---|
| **Hoy [H]** | No existe. |
| **Punto de entrada** | Desde un escenario (conversaciones guionizadas de las lecciones) y desde una entrada del Journal (con permiso). No es un destino aparte de la navegación (blueprint §12.1). |
| **Pantallas** | Panel del tutor dentro del escenario o de la entrada (pantalla completa en móvil, panel lateral en escritorio). |
| **Sistemas** | Tutor de IA, currículo, evaluación, progreso, preferencias, privacidad. |
| **Datos** | Paquete de contexto (nivel, conceptos enseñados y su etapa, errores recurrentes, preferencias); nunca correo ni nombre real. Resumen de memoria del tutor (nuevo). |
| **Acciones** | Conversar en el escenario; preguntar una duda sobre lo que está practicando; pedir otra explicación; pedir retroalimentación de una entrada; pedir práctica adicional. |
| **Resultado** | Respuestas al nivel del estudiante que usan solo conceptos enseñados (más exposición marcada). Las prácticas producen evidencia de «aplicación en conversación», que cuenta solo junto con otras evidencias. |
| **Excepciones** | Proveedor caído o límite alcanzado: mensaje amable; el escenario sigue en su versión guionizada; la app sigue funcionando sin tutor. Pregunta fuera de tema o insegura: se redirige con cortesía. Respuesta que falla la validación: no se muestra; se reintenta una vez y si no, mensaje genérico. |

### F. Journal

| | |
|---|---|
| **Hoy [H]** | No existe. |
| **Punto de entrada** | Pestaña Journal; sugerencia de escritura al final de una lección. |
| **Pantallas** | Journal (lista) → Nueva entrada / Entrada → Retroalimentación. |
| **Sistemas** | Journal, currículo, evaluación, tutor (opcional, con permiso), privacidad. |
| **Datos** | Entradas privadas; versiones; retroalimentación; conceptos detectados; consentimiento. |
| **Acciones** | Escribir con o sin sugerencia; guardar un borrador; pedir retroalimentación (opcional); revisar y guardar una nueva versión; ver la evolución. |
| **Resultado** | La entrada queda guardada y es privada. Con retroalimentación: correcciones al nivel, palabras nuevas propuestas para repaso (la persona decide), y evidencia de uso de los conceptos objetivo. |
| **Excepciones** | Sin permiso de IA: se guarda y solo se aplican revisiones locales (ortografía básica y acentos). Texto vacío o muy largo: validación con mensaje claro. Pérdida de conexión: el borrador se conserva en el dispositivo hasta que se guarde. |

### G. Seguimiento personal

| | |
|---|---|
| **Hoy [H]** | `/progreso` con actividad, distribución de cajas y «más difíciles»; menú de cuenta en un diálogo; solo existe «Reset progress». |
| **Punto de entrada** | Pestaña Me. |
| **Pantallas** | Me → Progreso (incluye habilidades y objetivos) · Ajustes (preferencias, cuenta y privacidad). |
| **Sistemas** | Progreso, evaluación, preferencias, autenticación, privacidad. |
| **Datos** | Estado por concepto, objetivos cumplidos, retención, racha (pausada), preferencias, cuenta. |
| **Acciones** | Ver qué puede hacer («puedo…»), por habilidad; cambiar preferencias; iniciar o cerrar sesión; exportar datos; borrar la cuenta. |
| **Resultado** | Una imagen honesta: lo que entiende, lo que usa y lo que retiene. Nada de números crudos por defecto. |
| **Excepciones** | Sin datos aún: estado vacío que invita a la primera lección. Borrar cuenta: confirmación clara, irreversible, con exportación previa ofrecida. |

---

## 5. Navegación

### 5.1 Existente frente a propuesta

| Hoy [H] | Blueprint §12.1 | Propuesta (Tarjeta 02) | Motivo |
|---|---|---|---|
| «Mazos» (`/`): biblioteca de 294 mazos | Home | **Explore → Inicio** (`/`): el siguiente paso | Las lecciones son el centro; un solo siguiente paso |
| — | (camino dentro de Home) | **Explore → Tu camino** (`/camino`) | Ver el recorrido sin competir con el siguiente paso |
| `/estudiar/$deckSlug` | Vocabulary | **Explore → Vocabulario** (`/vocabulario`, mazos en `/estudiar/$deckSlug` sin cambios) | Los mazos siguen abriéndose, como área secundaria |
| — | Journal | **Journal** (`/journal`) | Igual en ambos |
| «Progreso» (`/progreso`) | Progress | **Me → Progreso** (`/yo/progreso`; `/progreso` redirige) | Reúne lo personal |
| Diálogo de cuenta | Settings + menú de cuenta | **Me → Ajustes** (`/yo/ajustes`) | Reúne lo personal |

**Diferencia con el blueprint y recomendación.** El blueprint (§12.1) nombra cinco destinos (Home, Vocabulary, Progress, Journal y el menú de cuenta con Settings). La Tarjeta 02 pide respetar tres: Explore · Journal · Me. Las pantallas son las mismas; solo cambia cómo se agrupan. Se recomienda agruparlas en tres pestañas como indica la tabla, porque tres destinos son más fáciles de recordar en móvil y no se agrega ninguna pantalla. Se mantienen las dos reglas del blueprint: el repaso no tiene pantalla propia y el tutor no es un destino de la navegación. **Decidido por Addie el 24/11 (PD4):** se agrupan en tres pestañas como indica la tabla.

No se rediseña ninguna pantalla en esta tarea. Las rutas propuestas son un plan.

### 5.2 Jerarquía

```
Explore (/)
├─ Inicio: siguiente paso y continuar ............... acción principal
├─ Tu camino (/camino): nivel → unidad → lección
│   └─ Lección (/leccion/$lessonId) ................ pantalla completa, sin pestañas
│       └─ Escenario → panel del tutor ............. Fase 3
├─ Vocabulario (/vocabulario): banco y mazos
│   └─ Mazo (/estudiar/$deckSlug) .................. existe
└─ Comprobación para saltar Pre-A1 (/ubicacion) .... opcional
Journal (/journal)
├─ Entrada nueva (/journal/nueva)
└─ Entrada (/journal/$entryId) → panel del tutor ... con permiso, Fase 3
Me (/yo)
├─ Progreso (/yo/progreso)
└─ Ajustes (/yo/ajustes): preferencias, cuenta, privacidad
Bienvenida (/bienvenida) ........................... solo el primer ingreso
```

**Accesos directos:** «Continuar» en Explore; «Escribe sobre esto» en el resumen de una lección (abre el Journal con una sugerencia); los atajos de teclado actuales (1–4, espacio, Enter) en las actividades.

**Estados de navegación:** la pestaña activa se resalta; dentro de una lección las pestañas se ocultan y hay un botón «Salir» que guarda; al volver se restaura la posición en las listas.

**Móvil:** barra inferior con tres pestañas (Explore · Journal · Me), con objetivos táctiles de al menos 44 px. En escritorio, cabecera superior como la actual. Sin desplazamiento horizontal a 320 px.

**Idioma de la interfaz** (decisión D2 del blueprint, aprobada): inglés para principiantes, con palabras fijas en español para ideas clave (*Nuevo, Practicando, Lo entiendo, Lo uso, Vocabulario, Sobremesa*); desde A2 se puede cambiar toda la interfaz a español. Explore, Journal y Me quedan en inglés como los nombró Addie.

## 6. Organización de pantallas

Para cada pantalla: propósito · información · funciones · sistemas · acción principal · estados. «Carga» usa esqueletos con la forma del contenido. «Error» usa el componente de error amable de P0-2 (sin SQL, con «Reintentar»).

| Pantalla | Propósito | Información | Funciones | Sistemas | Acción principal | Carga / error / vacío |
|---|---|---|---|---|---|---|
| **Bienvenida** | Orientar y empezar | Qué es Sobremesa (3 pasos) | Saltar, iniciar sesión, elegir punto de partida y duración | Perfil, autenticación, evaluación | «Empezar» | Carga mínima / error de red con reintento / n.a. |
| **Explore: Inicio** | Decir qué hacer ahora | Siguiente paso, duración, avance de la unidad actual | Continuar, cambiar duración, ir a Tu camino o Vocabulario | Selector, progreso, preferencias | «Continuar» o «Empezar» | Esqueleto / error con reintento / «Empieza tu primera lección» |
| **Tu camino** | Ver el recorrido | Niveles, unidades, lecciones con estado; objetivos «puedo…» | Abrir cualquier lección (no hay bloqueos; se recomienda el orden) | Currículo, progreso | Lección recomendada | Esqueleto / error / nivel sin contenido aún: «En preparación», sin enlaces falsos |
| **Lección** | Aprender y practicar | Una actividad a la vez, progreso «4 de 9» | Responder, escuchar, pedir pista (registra ayuda), salir y guardar | Motor de lecciones, contenido, audio, evaluación | La respuesta de la actividad | Esqueleto / fallo al guardar: aviso y reintento / n.a. |
| **Resumen de lección** | Cerrar con claridad | Qué se aprendió, qué volverá y cuándo | Siguiente paso, escribir sobre esto | Selector, repaso | «Siguiente» | — / — / — |
| **Vocabulario** | Banco de palabras y mazos | Mazos por nivel y tema; búsqueda; fuerza de repaso | Buscar, filtrar, abrir un mazo | Contenido, repaso | Abrir un mazo | Esqueleto / error / búsqueda sin resultados (ya existe) |
| **Mazo** (existe) | Estudio libre | Tarjetas, panel de regla | Voltear, opción múltiple | Repaso | Responder | Existe esqueleto y vacío; falta error amable (P0-2) |
| **Panel del tutor** (dentro de un escenario o una entrada) | Practicar y resolver dudas | Mensajes; objetivo del escenario | Escribir, (luego) hablar, pedir explicación | Tutor, currículo, evaluación | Enviar | Indicador «escribiendo» / proveedor caído: el escenario sigue guionizado / sugerencias de inicio |
| **Comprobación para saltar Pre-A1** | Saltar lo que ya sabe (D3) | Actividades independientes cortas | Responder, terminar antes | Evaluación, currículo | Responder | Esqueleto / error / n.a. |
| **Journal** | Escribir en español | Entradas por fecha, sugerencia del día | Nueva entrada, abrir, buscar | Journal | «Escribir» | Esqueleto / error / «Tu primera entrada» con sugerencia |
| **Entrada** | Escribir y revisar | Texto, versiones, retroalimentación | Guardar, pedir retroalimentación, revisar, borrar | Journal, tutor (opcional) | «Guardar» | Guardado automático / aviso si no se guardó / n.a. |
| **Me: Progreso** | Ver avance real | «Puedo…» por nivel; entiendo / uso por habilidad; retención; racha pausada | Ver detalle por unidad y concepto | Progreso, evaluación | Ninguna destacada (consulta) | Esqueleto / error / «Aún no hay datos» |
| **Me: Ajustes (preferencias)** | Ajustar la experiencia | Duración, tú/usted, velocidad del audio, idioma de interfaz (desde A2), recordatorio opcional, movimiento | Cambiar y guardar | Perfil | «Guardar» | — / error al guardar / valores por defecto |
| **Me: Ajustes (cuenta y privacidad)** | Controlar datos | Cuenta, permisos (IA, Journal, audio), aviso de privacidad | Iniciar o cerrar sesión, exportar, borrar, retirar permisos | Autenticación, privacidad | Según el caso | — / error con reintento / sin cuenta: invitación a crearla |
| **Error y 404** | Recuperarse | Mensaje humano | Reintentar, volver a Explore | Todas | «Volver» | — |

---

## 7. Arquitectura curricular

### 7.1 Estado actual [H]

Cinco niveles con nombre (Primer paso → Profesional), sin MCER, objetivos ni prerrequisitos. 294 mazos en 12 archivos TypeScript (`src/lib/decks*.ts`). Cada tarjeta tiene `id`, `es`, `en`, `say`, `kind`, `article?`, `note?` y `example`. Nueve mazos de gramática tienen un `lesson` con reglas. Se usan estructuras antes de enseñarlas (17 tarjetas con pretérito en Primer paso) y el vocabulario va después de las oraciones (auditoría §12).

### 7.2 Jerarquía recomendada

Se adopta la del blueprint (§2), que separa tres sistemas. La jerarquía sugerida por la tarjeta (Nivel → Etapa → Unidad → Objetivo → Concepto → Lección → Actividad → Ejercicio → Evaluación → Criterio de dominio) se cubre así:

| Elemento de la tarjeta | En Sobremesa | Sistema |
|---|---|---|
| Nivel | Nivel MCER (Pre-A1 … C2) | Currículo |
| Etapa o módulo | **No se agrega.** Las unidades bastan para ordenar un nivel; una capa más complica la navegación sin beneficio educativo. Si un nivel supera unas 15 unidades, se reconsidera | — |
| Unidad | Unidad temática con meta «puedo…» | Currículo |
| Objetivo | Enunciado «puedo…» con habilidades y tipo de dominio exigido (receptivo, productivo o ambos) | Currículo |
| Concepto | Unidad mínima: sonido, letra o patrón, sentido de palabra, frase, punto gramatical, función comunicativa, punto cultural | Currículo |
| Lección | Secuencia de 3–10 minutos que sirve a 1–3 objetivos | Enseñanza |
| Actividad / ejercicio | Una interacción de un tipo del catálogo (blueprint §5.3). «Ejercicio» = un ítem dentro de una actividad | Enseñanza |
| Evaluación | Comprobaciones de unidad y de nivel (actividades independientes) | Evaluación |
| Criterio de dominio | Regla del blueprint §7.3 | Evaluación |

### 7.3 Organización y secuencia

- **Niveles y promesas:** blueprint §3.1. Pre-A1 con 9 unidades (§3.2). Correspondencia de los niveles actuales: blueprint §3.5 (Primer paso ≈ A1; Segundo ≈ A1–A2; Tercero ≈ A2–B1; Cuarto ≈ B1–B2; Profesional = recorrido laboral desde B1; C1–C2 sin contenido).
- **Prerrequisitos:** grafo dirigido y sin ciclos entre conceptos. Las unidades heredan los prerrequisitos de sus conceptos.
- **Regla de exigencia** (blueprint §4.3): exponer, libre; exigir reconocimiento, solo de lo introducido; exigir producción, solo de conceptos en etapa 4 o más con prerrequisitos en etapa 3 o más.
- **Objetivos medibles:** cada objetivo declara qué evidencia lo cumple (tipos de actividad y dominio receptivo o productivo).
- **Progresión de dificultad:** dentro de una lección, de reconocer a aplicar (blueprint §5.2); entre lecciones, por el grafo.
- **Cobertura de habilidades:** cada unidad tiene al menos un objetivo de comprensión auditiva, de lectura, de expresión oral y de escritura (blueprint §3.3). El validador lo comprueba.
- **Vocabulario y gramática:** el vocabulario va primero en Pre-A1 y A1; las oraciones de Primer paso pasan a ser exposición de lectura y escucha hasta que se enseñe su gramática.
- **Cultura:** conceptos de tipo «punto cultural» dentro de las unidades, no como recorrido aparte.
- **Variantes:** cada concepto lleva `region` y `register`. Las variantes de otros países se introducen para reconocimiento desde B1 (blueprint §3.4). Las respuestas válidas en cualquier variante importante se aceptan con una nota.
- **Papel de la IA:** adapta ritmo, ejemplos y práctica dentro del grafo. No reordena unidades ni introduce conceptos fuera de secuencia.

### 7.4 Formato y almacenamiento del currículo

- **Dónde:** datos versionados en el repositorio, separados de la interfaz, como hoy. Se recomienda `src/content/` con archivos por nivel y unidad (conceptos, objetivos, lecciones), y los mazos actuales donde están. Se mantiene TypeScript, que ya ofrece tipos y validación al compilar. No se agrega una dependencia de esquemas (R22).
- **Carga:** solo en el servidor. Cada pantalla recibe lo que necesita (una lección, la lista del camino). Resuelve T1 (P1-2).
- **Validador** (se ejecuta en las pruebas y en CI): ids únicos y estables; prerrequisitos existentes y sin ciclos; ninguna actividad exige producir un concepto que su lección no introduce ni tiene como prerrequisito; cada unidad cubre las cuatro habilidades; cada concepto mexicano regional tiene etiqueta; cada ítem con audio tiene su archivo.

### 7.5 Cambios futuros sin perder historial

1. **Los ids son permanentes.** Un id de concepto, objetivo, lección o actividad nunca se renombra ni se reutiliza. Las tarjetas existentes conservan su id como id de concepto (blueprint §2.1; decisión R11). Una prueba congela la lista de ids existentes.
2. **Retirar, no borrar.** Un concepto retirado se marca `retired` y puede apuntar a su sustituto (`replacedBy`). La evidencia antigua se cuenta para el sustituto mediante ese alias.
3. **Versión de contenido.** Cada evento de evidencia guarda la versión de la lección y de la actividad. Si una actividad cambia de forma importante, cambia su id; la evidencia anterior sigue valiendo para el concepto.
4. **La evidencia es de solo agregar.** El estado se puede recalcular si cambian las reglas (blueprint §7.1).
5. **Migraciones solo aditivas**; cualquier excepción necesita autorización (sección 21).

---

## 8. Sistema de vocabulario

**Hoy [H]:** 6,697 tarjetas (2,600 sustantivos, 960 verbos, 468 adjetivos, 1,253 oraciones, 721 frases, más modismos y refranes), con guía de pronunciación revisada (PR #5), ejemplo, traducción y notas de registro o región. Sin audio, imagen, nivel MCER ni relaciones. El vocabulario crece en todos los niveles (auditoría §19).

**Unidad de aprendizaje:** el **sentido** de una palabra o frase (blueprint §6.1). *café* «bebida» y *café* «color» son conceptos distintos, como ya lo son las tarjetas.

**Modelo de datos del concepto léxico** (amplía `Card` sin romperlo; los campos existentes se conservan):

| Campo | Existe | Nota |
|---|---|---|
| `id` | Sí | Es el id del concepto. Nunca cambia |
| `es`, `en`, `say`, `kind`, `article`, `note`, `example` | Sí | `en` hoy tiene dos significados en gramática (auditoría §21); en el modelo nuevo, la respuesta de un ejercicio vive en la actividad, no en el concepto |
| `level` (MCER), `unitId`, `topic` | No | Nivel curricular y categoría temática |
| `forms` (género, plural, par m/f) | Parcial (`article`) | |
| `register`, `region` | Solo en `note`, como texto | Pasan a campos estructurados |
| `collocations`, `examples[]` | Un ejemplo | Combinaciones naturales (*tomar un café*) y varios contextos |
| `family`, `synonyms`, `falseFriends` | No | Relaciones entre palabras |
| `ipa`, `audio` | No | Audio por forma y por ejemplo (sección 10) |
| `image` | No | Solo para palabras concretas que se puedan ilustrar |

**Historial de aprendizaje:** no vive en el contenido. Está en la evidencia y en el estado por concepto del estudiante (sección 14).

**Conexiones:**

| Con | Cómo |
|---|---|
| Lecciones | Cada lección declara qué conceptos léxicos introduce, practica y evalúa; se presentan en escenas ilustradas y diálogos |
| Gramática | Las actividades de gramática usan vocabulario ya introducido; los conceptos léxicos y gramaticales comparten el grafo de prerrequisitos |
| Comprensión auditiva / lectura | Los textos se generan o escriben con vocabulario conocido más un margen marcado de palabras nuevas (objetivo: al menos 95 % de palabras conocidas en lectura graduada) |
| Expresión oral / escritura | Actividades productivas con el concepto como objetivo |
| Tutor | Recibe la lista de conceptos léxicos enseñados y su etapa; usa solo esos más exposición marcada |
| Repaso | Programa cada concepto por separado en receptivo y productivo |
| Evaluación | Comprobaciones de unidad incluyen vocabulario en contexto |
| Journal | Detecta conceptos usados (evidencia) y propone palabras nuevas para el banco personal, con permiso del estudiante |

**Mazos:** siguen abiertos desde Explore → Vocabulario. El estudio por mazo alimenta la fuerza de repaso, pero las tarjetas autoevaluadas y la opción múltiple **nunca** cuentan para el dominio (blueprint §5.3, §8.4).

**Ampliación:** los lotes nuevos entran como conceptos con unidad y nivel asignados, no como mazos sueltos. Addie dio permiso permanente para agregar palabras mexicanas sin duplicar las existentes; ese permiso se mantiene, siguiendo este modelo.

## 9. Sistema de gramática

**Hoy [H]:** 9 lecciones de gramática en Primer paso (el/la, plurales, concordancia, presente regular, ser/estar, tener/ir, negación y preguntas, posesivos y demostrativos), con 144 ejercicios autocalificados. Nada después.

**Concepto gramatical:** id, nombre, nivel, prerrequisitos, explicación por nivel, reglas (el caso más común primero), ejemplos, excepciones, errores comunes con su etiqueta (`error_tag`), estructuras relacionadas (por ejemplo, pretérito ↔ imperfecto) y tipos de actividad que lo practican. La secuencia A1–C2 es la del blueprint §6.2.

**Secuencia de enseñanza** (blueprint §5.2): ejemplos en contexto → explicación → comprobación → reconocimiento → práctica guiada (banco de palabras, fichas para ordenar) → producción independiente (escribir la oración, transformar, traducir) → aplicación (escenario, escritura propia).

**Cómo se evita exigir lo no enseñado:**
1. Cada actividad declara sus conceptos y si los **expone**, los pide **reconocer** o los pide **producir**.
2. El validador del currículo rechaza en CI cualquier actividad que pida producir algo que no esté introducido o en los prerrequisitos de su lección.
3. En tiempo de ejecución, el selector y el tutor aplican la regla de exigencia con la etapa real del estudiante (blueprint §4.3).
4. Las oraciones existentes que usan estructuras no enseñadas se marcan como exposición.

**Reconocer frente a usar:** son estados separados (etapa 3 frente a etapas 5–6, y dominio receptivo frente a productivo). Una estructura se domina productivamente cuando se usa bien con varias palabras distintas (blueprint §7.3).

**Retroalimentación:** cada error de gramática muestra una razón breve al nivel del estudiante, y su `error_tag` se registra para detectar patrones (blueprint §4.6).

**Lo existente:** los 9 paneles `LessonPanel` se convierten en pasos de explicación; los 144 ejercicios se reasignan a sus conceptos gramaticales y se reescriben como actividades verificables (no autocalificadas).

## 10. Sistema de pronunciación

**Hoy [H]:** sin audio. Guías escritas (`say`) revisadas para el español mexicano en el PR #5, con una verificación automática. La instrucción «Dilo en voz alta» no tiene nada detrás (auditoría §8).

**Contenido** (Pre-A1, blueprint §3.2, y después en todos los niveles): alfabeto; relación letra-sonido; cinco vocales puras; consonantes parecidas y distintas al inglés (*b = v*, *d* suave, *r* y *rr*, *j/g*, *h* muda, *ll = y*, *ñ*, *x* en *México*); sílabas; acentuación y tilde; entonación de preguntas y afirmaciones; ritmo silábico; sonidos difíciles para angloparlantes; pronunciación mexicana central como modelo; variantes regionales para reconocimiento desde B1.

**Práctica:** auditiva (distinguir pares mínimos: *pero/perro*, *casa/caza* con seseo; escuchar y elegir; dictado) y oral (repetir, grabar y comparar; luego decir sin modelo).

### Tecnologías, separadas por función

| Función | Qué es | Opciones | Recomendación |
|---|---|---|---|
| **Reproducción de audio** | Escuchar un modelo | (a) Grabaciones de hablantes mexicanos; (b) voces neuronales es-MX pregeneradas (Google Cloud Text-to-Speech, Azure AI Speech, Amazon Polly, ElevenLabs y otros); (c) síntesis del navegador | (a) para Pre-A1 (sonidos, pares mínimos, alfabeto), donde la exactitud es crítica. (b) para el banco y los ejemplos, **pregenerada** y revisada por muestreo, guardada como archivos estáticos con velocidad normal y lenta. (c) no, porque la calidad y la voz varían por dispositivo. **Fuentes decididas** (D1 del blueprint); el servicio concreto es R15 |
| **Comparación de pronunciación** | El estudiante se graba y escucha su voz junto al modelo | `MediaRecorder` del navegador; el audio no sale del dispositivo | Primer paso de la expresión oral. Sin servicio externo y sin guardar grabaciones |
| **Reconocimiento de voz** | Voz → texto | Web Speech API (no disponible en todos los navegadores; en Chrome envía audio a Google), servicios en la nube (Google, Azure, Whisper) | Solo para saber **qué palabras** dijo (por ejemplo, en escenarios). **No mide la pronunciación** |
| **Evaluación fonética** | Puntuación por fonema, fluidez y prosodia | Servicios especializados (por ejemplo, la evaluación de pronunciación de Azure; hay que comprobar que es-MX esté disponible) | Requiere investigación (R18). Solo cuenta como evidencia después de validarla con hablantes y aprendices reales |
| **Retroalimentación automatizada** | Qué mejorar y cómo | Reglas propias sobre la evaluación fonética + explicación | Solo cuando la evaluación sea fiable. Mientras tanto, la retroalimentación es la comparación más una explicación escrita del sonido |

**Requisitos de audio:** formato comprimido (por ejemplo, AAC u Opus) de pocos KB por palabra; precarga del audio de la actividad siguiente; transcripción visible; control de velocidad (normal y lenta) y repetición; funciona en iOS Safari y Android Chrome (que exigen interacción para reproducir).

**Almacenamiento de audio:** archivos en un CDN enlazados por id (blueprint §13.2); cuál, por decidir (R16). Opciones: carpeta estática del sitio (simple, pero hace crecer el repositorio), Netlify Blobs (dentro de la infraestructura actual) o almacenamiento externo con CDN.

---

## 11. Sistemas de las cuatro habilidades

Cada habilidad tiene tipos de actividad propios en el catálogo del blueprint (§5.3) y se mide por separado: cada evento de evidencia lleva un campo `skill` (`listening`, `speaking`, `reading`, `writing`). Dominar un concepto en una habilidad no lo marca como dominado en otra.

| Habilidad | Debe incluir | Actividades y evidencia | Depende de |
|---|---|---|---|
| **Comprensión auditiva** | Audio natural; diálogos y conversaciones; velocidad normal y lenta; contextos cotidianos mexicanos; comprensión global (¿de qué hablan?) y específica (¿a qué hora?); reconocer vocabulario; varios hablantes (edad, género, región, a partir de B1) | Escuchar y elegir (etapa 3, no cuenta); dictado (5, cuenta); fragmento con preguntas abiertas o sin opciones (6, cuenta). Escuchar con audio lento o repetido cuenta como ayuda (etapa 4) | Audio (R15, R16) |
| **Expresión oral** | Repetir; pronunciación; construir respuestas; respuestas espontáneas; conversaciones guiadas e independientes; retroalimentación | Repetir tras el audio (4, no cuenta); grabar y comparar (práctica, no cuenta); decir la palabra u oración con reconocimiento de voz (5, cuenta **solo cuando se valide la comprobación**); turno de escenario hablado (6) | Audio; reconocimiento de voz (R18) |
| **Lectura** | Palabras, oraciones, diálogos, textos cortos, lecturas graduadas, comprensión en contexto, vocabulario en contexto, textos más complejos | Escribir el significado sin opciones (5); lectura graduada con preguntas (6). Los textos usan al menos 95 % de vocabulario conocido | Currículo; contenido de lecturas |
| **Escritura** | Palabras, oraciones, respuestas breves, descripciones, párrafos, textos extensos, escritura en contexto, corrección y revisión | Escribir en español (5); escribir una oración propia con el concepto (6); escenario escrito (6); Journal (6). Corrector tolerante a acentos y mayúsculas, que acepta variantes regionales válidas (P2-3) | Motor de lecciones; corrector; para texto libre, tutor o reglas |

**Medición diferenciada:** el progreso (sección 15) muestra para cada habilidad qué objetivos «puedo…» están cumplidos y cuántos conceptos del nivel se entienden y se usan en esa habilidad.

**Corrección de texto libre:** las respuestas cortas con solución conocida se corrigen con reglas propias en el servidor (comparación normalizada y lista de respuestas válidas). Las oraciones propias y el Journal necesitan el tutor de IA o quedan como práctica sin evidencia hasta que exista (decisión de diseño, no de datos).

## 12. Tutor de IA

**Hoy [H]:** no existe (auditoría §14). Se construye en la Fase 3 (ítem 26), después del currículo, la evidencia, los escenarios y el Journal. Sigue el blueprint §11; esta sección define cómo.

### 12.1 Arquitectura funcional

```
Estudiante ─► Interfaz de conversación ─► Servidor: pasarela del tutor
                                            ├─ 1. arma el paquete de contexto (solo lo necesario)
                                            ├─ 2. llama al proveedor de IA (servidor, con clave secreta)
                                            ├─ 3. valida la respuesta contra el currículo
                                            ├─ 4. registra evidencia de práctica (si aplica)
                                            └─ 5. actualiza el resumen de memoria
```

### 12.2 Qué consulta y qué guarda

| Información | Consulta | Guarda | Nota |
|---|---|---|---|
| Nivel actual, unidad y lección | Sí | No | Del progreso |
| Conceptos enseñados, su etapa y sus prerrequisitos | Sí (lista compacta) | No | Del currículo y del estado por concepto |
| Errores recurrentes (`error_tag` con frecuencia) | Sí | No | De la evidencia |
| Dominio por habilidad | Sí (resumen) | No | |
| Preferencias (tú/usted, idioma de explicación, duración) | Sí | No | |
| Resumen de memoria del tutor | Sí | Sí | Texto corto con hechos de aprendizaje («confunde *ser/estar* con lugares»). Nunca datos personales sensibles. El estudiante puede verlo y borrarlo |
| Mensajes de la conversación | Sí (sesión actual) | Sí, con retención limitada (R26) | |
| Entradas del Journal | **Solo con permiso explícito** y solo la entrada que el estudiante envía | No por defecto | R24 |
| Correo, nombre, uid de Firebase, IP | **No** | — | Nunca se envían al proveedor |

### 12.3 Funciones

- **Explicaciones:** parte de la explicación validada del concepto (contenido curricular) y la adapta. No inventa reglas: si la duda no está en el currículo, lo dice y responde con cautela.
- **Correcciones:** lo que importa para el objetivo y el nivel, como máximo una o dos por turno con una razón breve; el resto se reformula de forma natural (blueprint §11.4). Lo no enseñado se señala como «lo verás más adelante», sin penalizar. Las variantes regionales válidas no se corrigen.
- **Conversaciones:** escenarios del currículo (café, mercado, médico) con objetivos; luego conversación libre limitada al nivel.
- **Práctica personalizada:** ejercicios sobre conceptos ya enseñados con errores recurrentes. Se generan con plantillas del catálogo de actividades, no como lecciones nuevas.
- **Recomendaciones:** sugiere al selector un repaso o una lección de refuerzo; no cambia la secuencia.
- **Adaptación de dificultad:** velocidad, longitud de las frases, cantidad de ayuda; siempre dentro de los conceptos permitidos.
- **Contexto persistente:** el resumen de memoria más el estado del aprendizaje, no el historial completo.

### 12.4 Contenido validado frente a generado

| | Validado (currículo) | Generado (tutor) |
|---|---|---|
| Fuente | Repositorio, revisado en PR | Proveedor de IA en tiempo real |
| Puede introducir conceptos | Sí, según el grafo | **No**; solo exposición marcada al nivel |
| Puede otorgar dominio | Sus actividades producen evidencia | Solo evidencia de «aplicación en conversación», que cuenta junto con otras evidencias y nunca por sí sola |
| Se guarda como contenido | Sí | No; no se convierte en currículo sin revisión editorial |

### 12.5 Límites, validación y errores

- **Límites:** instrucciones de sistema con las reglas de la Tarjeta 00; lista de conceptos permitidos; longitud máxima; temas fuera de lugar rechazados con cortesía; límite de mensajes por día y por estudiante.
- **Validación:** una comprobación en el servidor busca, en la respuesta, palabras y estructuras fuera de la lista permitida, con una tolerancia marcada como exposición. Si falla, se pide una reescritura una vez; si vuelve a fallar, se muestra un mensaje genérico.
- **Evaluación de calidad:** un conjunto fijo de casos de prueba (errores típicos, variantes mexicanas válidas, preguntas fuera de nivel) que se ejecuta antes de cada cambio de proveedor o de instrucciones (auditoría P3-3).
- **Errores:** proveedor caído, tiempo agotado o límite alcanzado → mensaje amable; el resto de la app no depende del tutor.

### 12.6 Costos y dependencias externas

- **Dependencia:** un proveedor de modelos de lenguaje con API (R17). Se llama solo desde el servidor (función de Netlify), con la clave en variables de entorno de Netlify.
- **Costo:** depende del proveedor, del modelo y del uso. Fórmula para estimarlo: mensajes por estudiante al día × (tokens de contexto + tokens de respuesta) × precio por token. El paquete de contexto compacto (sección 12.2) y el caché de instrucciones reducen el costo. **No se puede dar una cifra fiable sin elegir el proveedor y medir el uso real** (pendiente en R17).

---

## 13. Repaso y dominio

**Hoy [H]:** seis cajas Leitner por tarjeta (10 min → 1 d → 3 d → 1 sem → 16 d → 40 d). La caja se usa a la vez para programar y como «dominio», lo que causa E1 y E2. Las correcciones de la Fase 1 (P0-1) están en curso en otro hilo.

### 13.1 Estados

La tarjeta pide cinco estados. El blueprint define siete etapas internas (§4.2) y cuatro etiquetas visibles (§7.5). Correspondencia propuesta (decisión PD3):

| Estado (Tarjeta 02) | Etapas del blueprint | Se muestra como |
|---|---|---|
| **Introducido** | 1 Introducción, 2 Comprensión | *Nuevo* |
| **En desarrollo** | 3 Reconocimiento, 4 Práctica guiada | *Practicando* |
| **En práctica** | 5 Recuperación independiente, 6 Aplicación en contexto, sin cumplir aún la regla de dominio | *Practicando* |
| **Demostrado** | 7 Dominio demostrado (receptivo y/o productivo) | *Lo entiendo* / *Lo uso* |
| **Necesita refuerzo** | Un concepto dominado que se falla después (vuelve a la etapa 6, §7.4), o marcado como dificultad (§4.6) | *Practicando* con la indicación «vamos a repasarlo», sin tono de fracaso |

### 13.2 Dimensiones evaluadas por separado

| Dimensión | Cómo se mide |
|---|---|
| Comprensión receptiva | Evidencia receptiva independiente (escribir el significado, dictado, lectura y escucha con preguntas) |
| Producción independiente | Evidencia productiva independiente (escribir en español, decirlo, oración propia, turno de escenario, Journal) |
| Retención | Éxito independiente después de un intervalo de 14 días o más (blueprint §8.6) |
| Aplicación contextual | Evidencia de etapa 6 (dentro de lecturas, audios, escenarios o escritura) |

### 13.3 Evidencia para demostrar dominio (blueprint §7.3)

Por separado para receptivo y productivo: al menos **tres éxitos independientes**, en al menos **tres días distintos que abarquen siete días o más**, con al menos **dos tipos de actividad**, y el **último intento** de ese tipo correcto. Nunca cuentan: opción múltiple, emparejar, elegir imagen, cualquier respuesta con ayuda, tarjetas autoevaluadas, repeticiones inmediatas en la misma sesión.

### 13.4 Programación

- **Qué se programa:** conceptos, con una fuerza de repaso receptiva y otra productiva (blueprint §8.2).
- **Intervalos:** se parte de los seis actuales para que el progreso existente conserve su significado. Éxito independiente → alarga; éxito con ayuda → igual; error → acorta. Lo receptivo se alarga más rápido que lo productivo (§8.3).
- **Recuperación activa:** la mayoría de las actividades de repaso son sin opciones.
- **Variación:** el concepto vuelve con otro tipo de actividad, preferentemente en la habilidad más débil (§8.4).
- **Refuerzo de errores:** los `error_tag` frecuentes generan repaso dirigido y, si persisten, una mini lección sobre el prerrequisito más débil (§4.6).
- **Después de una ausencia:** tope de repaso por sesión según la duración; prioridad por importancia (frecuencia, prerrequisito de lo siguiente) y riesgo (más vencido y más débil). Nunca se muestra una pila de pendientes (§8.5).

### 13.5 Datos y migración

- `card_progress` se conserva tal cual. Se recomienda **leerlo como fuerza de repaso inicial** (receptiva) del concepto con el mismo id, sin copiar datos (R7). Su historial cuenta como reconocimiento, **nunca como dominio** (blueprint §4.5).
- Nuevas tablas, solo aditivas (R1): `evidence_events` y `concept_state` (sección 18.4).
- El estado se actualiza en la misma transacción que guarda la evidencia, y puede recalcularse desde los eventos si la regla cambia.

### 13.6 Conexiones

Currículo (qué conceptos y sus prerrequisitos) · lecciones (calentamiento con repaso) · vocabulario y gramática (conceptos programados) · cuatro habilidades (la actividad elegida depende de la habilidad más débil) · evaluación (las comprobaciones agregan evidencia) · progreso (lee el estado).

## 14. Seguimiento del progreso

**Hoy [H]:** caja por tarjeta, aciertos, actividad diaria (con el error de fecha UTC, E6), distribución de cajas y «más difíciles». Representa actividad, no aprendizaje (auditoría §13).

### 14.1 Niveles de detalle

| Nivel | Qué se muestra | Fuente |
|---|---|---|
| General | Nivel actual y objetivos «puedo…» cumplidos | Objetivos + evidencia |
| Por nivel | Promesas del nivel cumplidas; porcentaje de vocabulario del nivel que se entiende y que se usa | Estado por concepto |
| Por unidad | Lecciones terminadas y objetivos cumplidos | Avance de lecciones + objetivos |
| Por lección | Terminada / en curso, con la actividad actual | `lesson_progress` |
| Por concepto | *Nuevo / Practicando / Lo entiendo / Lo uso*; fuerza de repaso solo en Vocabulario | `concept_state` |
| Por habilidad | Comprensión auditiva, expresión oral, lectura y escritura por separado | Evidencia con `skill` |
| Vocabulario / gramática | Conteos por estado | Estado por tipo de concepto |
| Retención | Conceptos que siguen bien después de 14 días o más | Evidencia de retención |

### 14.2 Distinciones obligatorias

| Distinción | Cómo se registra | Cuenta como aprendizaje |
|---|---|---|
| Actividad completada | `lesson_progress`, `review_events` | No |
| Contenido introducido | Etapas 1–2 | No |
| Comprensión demostrada | Dominio receptivo | Sí |
| Producción independiente | Dominio productivo | Sí |
| Conocimiento retenido | Evidencia de retención | Sí |

El progreso que viene de tarjetas antiguas nunca se presenta como dominio ganado (blueprint §7.5).

### 14.3 Recuperación del estado al volver

Al abrir la app, el servidor devuelve en una sola consulta: lección en curso (si hay), siguiente paso, cantidad limitada de repaso y racha. Todo vive en Postgres, así que funciona en cualquier dispositivo con la misma cuenta. Sin cuenta, depende de la cookie de ese navegador (ya es así).

### 14.4 Racha flexible

Decisión de Addie: la racha **se pausa** y nunca se reinicia por días perdidos. Se usa la fecha local del estudiante, no la del servidor (corrige E6). Se muestra como dato tranquilo («Has estudiado 23 días»), sin mensajes de presión. La implementación es P0-3 (Fase 1), que usa las columnas existentes de `learners`.

## 15. Journal

**Hoy [H]:** no existe. Se construye en la Fase 3 (ítem 25), después de la escritura (ítem 14) y de ajustes y privacidad (ítem 24), y justo antes del tutor. Sigue el blueprint §10.3. Las entradas nunca se comparten ni se usan para entrenar modelos.

| Aspecto | Requisito |
|---|---|
| Creación | Desde la pestaña Journal o desde el resumen de una lección con una sugerencia ligada a sus objetivos. Siempre se puede escribir sin sugerencia |
| Edición | Guardado automático del borrador; cada guardado definitivo crea una versión |
| Almacenamiento | Postgres, tabla propia, aislada por estudiante (R4). Límite de tamaño por entrada (por ejemplo, 5,000 caracteres) |
| Historial | Lista por fecha; búsqueda en el propio Journal |
| Corrección y retroalimentación | Solo si el estudiante la pide. Tres capas: (1) señales locales sin IA (acentos, mayúsculas, signos ¿ ¡); (2) con permiso, retroalimentación del tutor; (3) el estudiante revisa y guarda una nueva versión |
| Contenido no enseñado | Se clasifica cada corrección como **del nivel** (se corrige con explicación), **adelantado** (se marca «lo verás en [unidad]» con una explicación de una línea, sin contar como error) o **variante válida** (no se corrige; se anota) |
| Patrones | Los `error_tag` de las correcciones se suman a los errores recurrentes |
| Vocabulario nuevo | Palabras que el estudiante usó y no están enseñadas se proponen para su banco personal; el estudiante decide |
| Estructuras utilizadas | Conceptos detectados en la entrada → evidencia productiva de etapa 6, solo si se usaron correctamente y sin ayuda |
| Evolución | Por mes: extensión media, variedad de vocabulario, estructuras nuevas usadas, errores frecuentes que bajan |
| Privacidad | Privado por defecto; nadie más lo ve. Enviar una entrada a un proveedor de IA requiere permiso explícito, que se puede retirar (R24). Exportable y borrable. No se usa para personalizar sin permiso |

## 16. Personalización y accesibilidad

**Hoy [H]:** sin configuración; sesión fija de 12 tarjetas; accesibilidad parcial (auditoría §15).

**Principio:** pocas opciones, buenos valores por defecto, y que la app decida lo demás.

| Dimensión | Cómo se adapta | Fuente | La persona lo elige |
|---|---|---|---|
| Tiempo disponible | Duración de sesión: corta (≈5), estándar (≈15), larga (≈30) | Preferencia + «Hoy tengo…» | Sí |
| Ritmo | Cantidad de conceptos nuevos por lección y tope de repaso según desempeño | Evidencia | No |
| Nivel | Punto del camino | Ubicación + evidencia | Puede saltar o volver |
| Dificultades | Refuerzo de prerrequisitos y explicaciones alternativas | `error_tag` | No |
| Historial | Selector del siguiente paso | Avance + estado | No |
| Habilidades | La actividad de repaso favorece la habilidad más débil | Evidencia | No |
| Registro (tú/usted) | Ejemplos y escenarios | Preferencia | Sí |
| Audio | Velocidad, reproducción automática, transcripción visible | Preferencia | Sí |
| Visual | Tamaño de texto, movimiento reducido (respeta el sistema), contraste | Preferencia + sistema | Sí |
| Pantalla | Diseño adaptable de 320 px en adelante | Dispositivo | No |
| Idioma de interfaz | Inglés con palabras fijas en español; interfaz en español opcional desde A2 (D2 del blueprint) | Preferencia | Sí, desde A2 |
| Recordatorios | Ninguno por defecto; un recordatorio suave opcional que la persona configura (blueprint §12.2) | Preferencia | Sí |

**Accesibilidad (requisitos):** WCAG 2.2 AA; contraste mínimo 4.5:1 en texto normal (hoy falla en rótulos, auditoría §15); `lang="es"` en todo el español; resultados de las respuestas anunciados con `aria-live`; todo usable con teclado; foco visible; objetivos táctiles de 44 px; subtítulos y transcripciones de todo el audio; alternativas de texto para ilustraciones con función educativa; ninguna actividad depende solo del color o solo del sonido (alternativa para quien no puede escuchar o hablar, sin perder la evidencia de las otras habilidades).

**Qué datos se usan para personalizar:** preferencias y evidencia de aprendizaje. **No** se usan el Journal (salvo permiso), el correo, la ubicación ni datos de dispositivo.

## 17. Administración de contenido y recursos multimedia

**Hoy [H]:** todo el contenido es TypeScript en el repositorio, revisado en PR; la verificación automática de guías de pronunciación (PR #5) es el primer control de calidad automatizado.

| Aspecto | Requisito |
|---|---|
| Organización | `src/content/` por nivel y unidad: conceptos, objetivos, lecciones, actividades, lecturas, diálogos, escenarios, evaluaciones, puntos culturales. Los mazos existentes se mantienen como banco |
| Metadatos | Por recurso: id, tipo, nivel, unidad, conceptos, habilidades, región, registro, estado editorial (`draft`, `reviewed`, `published`, `retired`), versión, autor o fuente |
| Clasificación por nivel | Campo `level` obligatorio, validado |
| Versiones | Git como historial; versión por lección y actividad registrada en la evidencia (sección 7.5) |
| Relaciones | Por id: lección → actividades → conceptos; concepto → audio, imagen |
| Revisión educativa | Todo contenido nuevo pasa por PR con: validador automático, revisión lingüística (español mexicano) y comprobación de prerrequisitos. Solo se publica lo marcado `reviewed` |
| Control de calidad | Validadores en CI (sección 7.4) + revisión por muestreo de audio e ilustraciones |
| Multimedia | Audio e imágenes con nombre derivado del id; manifiesto que liga id → archivo; tamaño y formato limitados; texto alternativo obligatorio |
| Reutilización | Un concepto, un audio o una ilustración se usan en varias lecciones por referencia, no por copia |
| Publicación | Fusión a `main` → despliegue de Netlify (proceso actual) |
| Actualizaciones | Solo aditivas o con alias (sección 7.5) |

**Contenido validado frente a generado:** el contenido del repositorio es la fuente de verdad. Lo generado por IA (conversaciones del tutor, ejercicios personalizados) no se guarda como currículo. Las **ilustraciones generadas** (decisión de Addie) y el **audio sintetizado** sí pasan a ser contenido, pero solo después de revisión humana, con su estado editorial.

**¿Hace falta una herramienta de administración o un CMS?** **Todavía no.** Mientras el contenido lo editen Addie y Claude por PR, Git más los validadores es más seguro y no agrega servicios. Se reconsidera (decisión R14) si se suman autores sin acceso a GitHub o si el volumen de audio e imágenes lo exige. No se implementa ninguna herramienta en esta tarea.

## 18. Seguridad y privacidad

**Hoy [H]** (auditoría §17): cookie `httpOnly`, `SameSite=Lax`, `Secure`; tokens de Firebase verificados en el servidor; SQL parametrizado; validación de entradas; sin secretos en el repositorio. Faltan: errores amables (E4), límite de peticiones, encabezados de seguridad, aviso de privacidad, borrar cuenta y exportar datos. El correo se guarda sin propósito declarado.

| Requisito | Definición |
|---|---|
| **Autenticación** | Firebase (Google y correo) se mantiene. El uid nunca es credencial; la identidad de la sesión es la cookie del estudiante (diseño actual) |
| **Autorización** | Toda consulta filtra por el `learner_id` de la cookie del servidor. No hay roles hoy; no se agregan hasta que haya una herramienta de administración (R14) |
| **Protección de cuentas** | Recuperación de contraseña de Firebase (existe); aviso visible si falla la vinculación (P0-5); pregunta antes de fusionar progreso anónimo (R13) |
| **Aislamiento de datos** | Cada tabla nueva lleva `learner_id` con `ON DELETE CASCADE` hacia `learners`; pruebas que intentan leer datos de otro estudiante |
| **Sesiones** | Cookie de un año como hoy; cerrar sesión borra la vinculación local |
| **Información personal** | Se guarda solo: correo (para la cuenta; propósito declarado en el aviso), preferencias, progreso, Journal. No se guardan nombre real, edad, ubicación ni grabaciones de voz |
| **Privacidad del Journal** | Privado; acceso solo del dueño; IA solo con permiso (R24) |
| **Progreso** | Postgres solo desde el servidor (como hoy); evidencia de solo agregar |
| **Integraciones** | Claves de proveedores (IA, audio) solo en variables de entorno de Netlify, nunca en el cliente. Límites de uso por estudiante |
| **Secretos** | Ningún secreto en el repositorio (como hoy); escaneo de secretos de Netlify activo |
| **Acceso del tutor** | Paquete de contexto mínimo (sección 12.2). Sin correo, uid ni IP |
| **Retención** | Propuesta (R26): mensajes del tutor 90 días; Journal hasta que se borre; estudiantes anónimos sin actividad en 24 meses se borran (R10) |
| **Eliminación** | Borrar cuenta elimina el estudiante y todo lo relacionado (cascada) y la cuenta de Firebase; exportación previa en JSON (R9) |
| **Consentimientos** | Permisos separados y revocables para: enviar texto al tutor de IA, enviar entradas del Journal, enviar voz a un servicio de reconocimiento (R6). Las grabaciones para comparar no salen del dispositivo |
| **Otros** | Errores sin detalles internos (P0-2); límite de peticiones (P0-4); encabezados CSP, `X-Frame-Options`, `Referrer-Policy` (P0-4); fuentes servidas desde el propio sitio para no revelar la IP a Google (R28) |

---

## 19. Fichas de especificación de los sistemas

Cada ficha sigue los 11 apartados de la Tarjeta 02, §17. Para no repetir, los apartados remiten a las secciones anteriores cuando ya están desarrollados. **Datos:** E = existentes, N = no existen, P = podrían necesitarse, A = requieren autorización para guardarse.

### S1. Interfaz y navegación
1. **Propósito:** que cada pantalla tenga un fin claro y una acción principal; navegación Explore · Journal · Me.
2. **Funciones:** moverse entre pestañas, continuar, salir de una lección guardando.
3. **Datos:** E: ninguno propio. N: última pestaña y posición (en el cliente).
4. **Dependencias:** S2, S10 (selector).
5. **Conexiones:** muestra lo que dan los demás sistemas mediante funciones de servidor.
6. **Funcionales:** sección 5 y 6; cada ruta con estados de carga, error y vacío.
7. **No funcionales:** primera carga del inicio en móvil < 300 KB comprimidos (P1-2); sin desplazamiento horizontal a 320 px; WCAG 2.2 AA.
8. **Aceptación:** (a) a 375 px y 1280 px, Explore, Journal y Me se abren con una sola pulsación; (b) ninguna ruta muestra SQL ni pila de errores al forzar un fallo de base de datos; (c) dentro de una lección no se ven pestañas y «Salir» guarda la posición; (d) Lighthouse móvil sin errores de accesibilidad graves.
9. **Estado:** *Parcial* (3 rutas, navegación Mazos/Progreso; error de ruta *Con errores*, E4).
10. **Pendiente:** P0-2, nuevas rutas, barra inferior móvil, contraste y `lang` (P4-2).
11. **Decisiones:** PD4 ya decidida (tres pestañas).

### S2. Autenticación y cuentas
1. **Propósito:** guardar el progreso entre dispositivos sin obligar a crear cuenta.
2. **Funciones:** usar sin cuenta; iniciar sesión con Google o correo; recuperar contraseña; cerrar sesión; borrar cuenta; exportar datos.
3. **Datos:** E: `learners`, `accounts` (uid, correo). N: consentimientos. A: ninguno nuevo más allá del correo actual.
4. **Dependencias:** Firebase.
5. **Conexiones:** toda tabla de estudiante cuelga de `learners.id`.
6. **Funcionales:** fusión de progreso con confirmación; aviso si falla la vinculación; borrado completo.
7. **No funcionales:** tokens verificados en servidor (existe); límite de intentos de inicio de sesión.
8. **Aceptación:** (a) si `signIn` falla, se muestra un aviso y la opción de reintentar (prueba simulada); (b) al borrar la cuenta no queda ninguna fila con ese `learner_id` en ninguna tabla y la cuenta de Firebase ya no existe; (c) la exportación incluye progreso, evidencia, preferencias y Journal.
9. **Estado:** *Parcial*; inicio de sesión y fusión *No verificados* en ejecución (auditoría §11).
10. **Pendiente:** P0-5, borrar y exportar, confirmación de fusión, pruebas con emulador de Firebase.
11. **Decisiones:** R9, R13.

### S3. Perfil y preferencias
1. **Propósito:** adaptar la experiencia con pocas opciones (sección 16).
2. **Funciones:** elegir duración, tú/usted, audio, idioma de interfaz, movimiento.
3. **Datos:** N: `learner_preferences`; zona horaria (A, R12).
4. **Dependencias:** S2.
5. **Conexiones:** lo leen S6, S10, S12, S14, S15.
6. **Funcionales:** valores por defecto sensatos; los cambios se aplican de inmediato.
7. **No funcionales:** lectura en la misma consulta que el inicio.
8. **Aceptación:** (a) elegir «corta» hace que la sesión siguiente dure 5 ± 2 minutos en una prueba guiada; (b) elegir *usted* cambia los ejemplos de registro en la siguiente lección; (c) las preferencias se conservan al cambiar de dispositivo con la misma cuenta.
9. **Estado:** *Parcial*: duración de sesión hecha (1 dic 2026, tabla `learner_preferences`, Inicio y Ajustes); tú/usted e idioma de interfaz hechos (16 dic 2026, columnas `address` e `interface_language`; el español se abre desde A2, D2; primera parte: Inicio, plan de hoy, lecciones, Repaso, unidades, menús y Ajustes). Hoy tú/usted cambia el español propio de la app, no el contenido de las lecciones.
10. **Pendiente:** aceptación (b), que *usted* cambie los ejemplos de registro dentro de las lecciones (necesita versiones en usted del contenido); interfaz en español para Diario, Vocabulario, Progreso, Tu camino y Sonidos; velocidad del audio, movimiento; elegir la duración en la bienvenida (P3-2).
11. **Decisiones:** R5 (tabla), R12.

### S4. Currículo
1. **Propósito:** definir qué se enseña, en qué orden y con qué prerrequisitos (sección 7).
2. **Funciones:** ver el camino; saber qué sigue y por qué.
3. **Datos:** E: mazos y tarjetas. N: niveles MCER, unidades, objetivos, conceptos, prerrequisitos, alias.
4. **Dependencias:** ninguna técnica; editorialmente, el blueprint especializado de currículo.
5. **Conexiones:** lo leen todos los sistemas educativos y el tutor.
6. **Funcionales:** grafo sin ciclos; regla de exigencia; cobertura de las cuatro habilidades.
7. **No funcionales:** se carga solo en el servidor; validador en CI en menos de 1 minuto.
8. **Aceptación:** (a) el validador falla si una actividad pide producir un concepto no introducido (prueba con un caso a propósito); (b) todos los ids de tarjeta existentes aparecen como ids de concepto; (c) Pre-A1 tiene sus 9 unidades con objetivos en las cuatro habilidades.
9. **Estado:** *Inexistente* (lista plana de mazos).
10. **Pendiente:** P1-4 y el blueprint especializado de currículo Pre-A1 → C2.
11. **Decisiones:** R11, R22.

### S5. Contenido educativo y recursos multimedia
1. **Propósito:** crear, revisar y publicar contenido con calidad (sección 17).
2. **Funciones (estudiante):** ver explicaciones, ilustraciones y audio de calidad.
3. **Datos:** E: tarjetas. N: lecciones, lecturas, diálogos, audio, imágenes, metadatos, estado editorial.
4. **Dependencias:** S4; proveedores de audio e imágenes.
5. **Conexiones:** lo sirve el servidor a S6; el manifiesto de multimedia liga ids con archivos.
6. **Funcionales:** solo se publica lo `reviewed`; carga por lección.
7. **No funcionales:** audio por palabra < 30 KB; imágenes en formato moderno y tamaño adaptable; nada del banco completo en el paquete del cliente.
8. **Aceptación:** (a) el paquete inicial del cliente no contiene texto de tarjetas (búsqueda en el build); (b) el validador falla si una actividad apunta a un audio inexistente; (c) cada ilustración tiene texto alternativo.
9. **Estado:** *Parcial* (contenido en el cliente, T1; sin multimedia).
10. **Pendiente:** P1-2, manifiesto, flujo editorial, ilustraciones (P4-3).
11. **Decisiones:** R14, R15, R16, R19.

### S6. Motor de lecciones
1. **Propósito:** enseñar mediante lecciones cortas con la forma del blueprint §5.2.
2. **Funciones:** hacer una lección, pedir pista, escuchar, pausar y reanudar.
3. **Datos:** N: `lesson_progress`; contenido de la lección (servidor).
4. **Dependencias:** S4, S5, S11.
5. **Conexiones:** envía cada intento a S11; pide el calentamiento a S12; avisa a S10 al terminar.
6. **Funcionales:** registro de tipos de actividad (tipo → componente + corrector); la corrección de actividades que cuentan se hace en el servidor; cada actividad se guarda al terminarla.
7. **No funcionales:** pasar de una actividad a otra < 300 ms con la siguiente precargada; funciona con teclado y lector de pantalla.
8. **Aceptación:** (a) prueba de punta a punta: empezar una lección, salir en la actividad 4, abrir en otro navegador con la misma cuenta y continuar en la 4; (b) cada intento crea exactamente un evento de evidencia con el tipo y la etapa correctos; (c) una respuesta con pista se registra como etapa 4.
9. **Estado:** *Inexistente* (solo el estudio de mazos).
10. **Pendiente:** P2-1 y el blueprint especializado de arquitectura de lecciones.
11. **Decisiones:** R3.

### S7. Vocabulario
1. **Propósito:** sección 8.
2. **Funciones:** aprender palabras en contexto; abrir mazos; ver su banco.
3. **Datos:** E: tarjetas. N: campos de la sección 8. A: banco personal (palabras del Journal).
4. **Dependencias:** S4, S5, S9 (audio).
5. **Conexiones:** sección 8.
6. **Funcionales:** concepto = sentido; ids conservados; regionales etiquetados.
7. **No funcionales:** búsqueda sin acentos (existe) en menos de 200 ms del lado del servidor.
8. **Aceptación:** (a) los 6,697 ids siguen existiendo; (b) ninguna tarjeta de Pre-A1/A1 usa un españolismo sin etiqueta (verificación automática con lista); (c) el estudio de un mazo no cambia el dominio de ningún concepto.
9. **Estado:** *Implementado* (contenido) / *Parcial* (modelo).
10. **Pendiente:** campos nuevos, mapa a unidades, E8.
11. **Decisiones:** R11.

### S8. Gramática
1. **Propósito:** sección 9.
2. **Funciones:** entender, practicar y usar estructuras.
3. **Datos:** E: 9 lecciones. N: conceptos gramaticales A1–C2, `error_tag`.
4. **Dependencias:** S4, S6, actividades de producción (P2-3).
5. **Conexiones:** sección 9.
6. **Funcionales:** regla de exigencia; explicaciones por nivel.
7. **No funcionales:** explicaciones legibles en móvil sin desplazamiento horizontal (tablas incluidas).
8. **Aceptación:** (a) ninguna actividad exige el pretérito antes de su lección (validador); (b) cada error de gramática muestra una razón y guarda un `error_tag`.
9. **Estado:** *Parcial* (solo A1 inicial, autocalificado).
10. **Pendiente:** P2-5; blueprint especializado de gramática.
11. **Decisiones:** ninguna de datos además de R1.

### S9. Pronunciación y audio
1. **Propósito:** sección 10.
2. **Funciones:** escuchar, ralentizar, repetir, grabar y comparar; luego hablar con comprobación.
3. **Datos:** N: archivos de audio, manifiesto. A: grabaciones de voz (no se guardan por defecto, R25).
4. **Dependencias:** proveedor y almacenamiento de audio.
5. **Conexiones:** S6, S7, S11 (evidencia de escucha y habla).
6. **Funcionales:** audio en todo concepto de Pre-A1 y A1; velocidad normal y lenta; transcripción.
7. **No funcionales:** reproducción en iOS Safari y Android Chrome; inicio del audio < 200 ms con precarga.
8. **Aceptación:** (a) cada concepto publicado de Pre-A1 y A1 tiene audio (validador); (b) revisión de 100 audios al azar por un hablante mexicano sin errores de sonido; (c) la grabación para comparar no genera ninguna petición de red.
9. **Estado:** *Inexistente* (guías escritas revisadas; «Dilo en voz alta» *Solo visual*).
10. **Pendiente:** P2-2, P2-7.
11. **Decisiones:** R15, R16, R18, R25.

### S10. Selector del siguiente paso
1. **Propósito:** decidir la única acción recomendada (blueprint §4.4).
2. **Funciones:** «Continuar» o «Empezar».
3. **Datos:** E: progreso de tarjetas. N: avance, estado por concepto, preferencias.
4. **Dependencias:** S4, S6, S11, S12, S3.
5. **Conexiones:** lee todo; escribe nada.
6. **Funcionales:** orden: lección sin terminar → repaso breve si hace falta → refuerzo → siguiente lección; ajustado a la duración.
7. **No funcionales:** respuesta < 300 ms en el servidor.
8. **Aceptación:** pruebas unitarias con estados simulados: (a) con una lección a medias, la recomienda; (b) tras 30 días sin estudiar, propone un repaso suave de ≤ 5 minutos y nunca más de 20 ítems; (c) sin historial, propone Pre-A1 unidad 1 o el resultado de la ubicación.
9. **Estado:** *Parcial* (`pickNextDeck`, sin currículo).
10. **Pendiente:** se reescribe con P2-1.
11. **Decisiones:** ninguna de datos.

### S11. Evaluación (evidencia y dominio)
1. **Propósito:** medir el aprendizaje real (secciones 13 y blueprint §7).
2. **Funciones:** ver *Lo entiendo / Lo uso*; hacer comprobaciones de unidad y ubicación.
3. **Datos:** E: `review_events`, `card_progress`. N: `evidence_events`, `concept_state`.
4. **Dependencias:** S4.
5. **Conexiones:** recibe de S6, S12, S15, S16; lo leen S10, S12, S14, S15.
6. **Funcionales:** regla de dominio; separación receptivo/productivo; pérdida de dominio sin reinicio.
7. **No funcionales:** escritura de evidencia en la misma transacción que el estado; recálculo completo posible.
8. **Aceptación:** pruebas con historiales simulados: (a) tres aciertos el mismo día no dan dominio; (b) diez aciertos de opción múltiple en diez días no dan dominio; (c) tres aciertos independientes en días 1, 4 y 8 con dos tipos de actividad sí lo dan; (d) un fallo posterior devuelve el concepto a la etapa 6 sin borrar eventos.
9. **Estado:** *Con errores* (E1, E2; Fase 1 en curso).
10. **Pendiente:** P0-1, P1-5, P2-9.
11. **Decisiones:** R1, R7, PD3.

### S12. Repaso
1. **Propósito:** sección 13.4.
2. **Funciones:** repasar en el calentamiento o en sesiones propias.
3. **Datos:** E: `card_progress` (fuerza inicial). N: fuerza receptiva y productiva en `concept_state`.
4. **Dependencias:** S11, S6, S4.
5. **Conexiones:** sección 13.6.
6. **Funcionales:** varía el tipo de actividad; tope por sesión; prioridad tras ausencias.
7. **No funcionales:** cálculo de la cola < 300 ms para 10,000 conceptos por estudiante (con índices).
8. **Aceptación:** (a) un concepto no vuelve dos veces seguidas con el mismo tipo de actividad si hay otro disponible; (b) con 500 vencidos, una sesión corta tiene como máximo el tope definido; (c) repetir la misma sesión no alarga intervalos.
9. **Estado:** *Parcial* (Leitner por tarjeta, inflable).
10. **Pendiente:** P0-1, luego motor por concepto con P1-5 y P2-1.
11. **Decisiones:** R7.

### S13. Cuatro habilidades
1. **Propósito:** sección 11.
2. **Funciones:** escuchar, hablar, leer y escribir con actividades propias.
3. **Datos:** N: campo `skill` en la evidencia; lecturas, audios, escenarios.
4. **Dependencias:** S6, S9 (escuchar y hablar), corrector de texto.
5. **Conexiones:** produce evidencia por habilidad para S11 y S14.
6. **Funcionales:** medición separada.
7. **No funcionales:** corrector tolerante a acentos con respuesta < 200 ms.
8. **Aceptación:** (a) el progreso muestra cuatro habilidades con valores independientes (un estudiante solo con actividades de lectura tiene escritura en *Nuevo*); (b) el corrector acepta *carro* y *coche* cuando ambos son válidos y anota la variante.
9. **Estado:** *Inexistente* (solo reconocimiento de palabras).
10. **Pendiente:** P2-3, P2-4, P2-6, P2-7, P2-8.
11. **Decisiones:** R18.

### S14. Seguimiento del progreso
1. **Propósito:** sección 14.
2. **Funciones:** ver lo que entiende, usa y retiene.
3. **Datos:** E: `learners` (racha), `review_events`. N: lectura de `concept_state` y objetivos.
4. **Dependencias:** S11, S4.
5. **Conexiones:** lee; no escribe.
6. **Funcionales:** distinciones de la sección 14.2; racha que se pausa con fecha local.
7. **No funcionales:** página de progreso < 1 s en el servidor.
8. **Aceptación:** (a) una persona con 1,000 tarjetas antiguas en caja 5 y sin evidencia nueva ve 0 conceptos en *Lo uso*; (b) tras 10 días sin estudiar, la racha muestra el mismo número que antes; (c) estudiar a las 23:00 en Ciudad de México cuenta para ese día.
9. **Estado:** *Parcial* / *Con errores* (E3, E6).
10. **Pendiente:** P0-3, nueva página Me → Progreso.
11. **Decisiones:** R12.

### S15. Tutor de IA
1. **Propósito:** sección 12.
2. **Funciones:** dudas, explicaciones, conversación, corrección, práctica.
3. **Datos:** N: `tutor_sessions`, `tutor_messages`, `tutor_memory`. A: envío de texto al proveedor (R23).
4. **Dependencias:** S4, S11, escenarios (P2-8), proveedor de IA.
5. **Conexiones:** lee S4, S11, S3; escribe evidencia de conversación en S11; con permiso, recibe entradas de S16.
6. **Funcionales:** sección 12.3–12.5.
7. **No funcionales:** primera respuesta visible < 3 s (con transmisión progresiva); límite diario; la app funciona si el tutor no.
8. **Aceptación:** (a) con el conjunto de evaluación, 0 respuestas que exijan producir estructuras fuera de nivel, y ≥ 95 % sin vocabulario fuera de la lista más exposición marcada; (b) el paquete enviado al proveedor no contiene correo ni uid (prueba que inspecciona la petición); (c) una conversación sola nunca cambia el dominio.
9. **Estado:** *Inexistente*.
10. **Pendiente:** P3-3 y el blueprint §11.
11. **Decisiones:** R5, R17, R23, R26.

### S16. Journal
1. **Propósito:** sección 15.
2. **Funciones:** escribir, revisar, pedir retroalimentación, ver la evolución.
3. **Datos:** N y A: `journal_entries`, `journal_versions`, `journal_feedback` (R4).
4. **Dependencias:** S2, S6 (escritura), S15 (retroalimentación), S18 (permisos).
5. **Conexiones:** evidencia a S11; palabras propuestas a S7; patrones a S12.
6. **Funcionales:** sección 15.
7. **No funcionales:** guardado automático cada pocos segundos; nunca se pierde texto escrito.
8. **Aceptación:** (a) otro estudiante no puede leer una entrada ajena (prueba); (b) sin permiso de IA no sale ninguna petición al proveedor; (c) un uso de un tiempo no enseñado se marca «lo verás más adelante» y no se cuenta como error.
9. **Estado:** *Inexistente*.
10. **Pendiente:** P3-1 y el blueprint §10.
11. **Decisiones:** R4, R24.

### S17. Almacenamiento y datos
1. **Propósito:** guardar el progreso de forma segura y recuperable.
2. **Funciones (estudiante):** nada visible; el progreso siempre está.
3. **Datos:** sección 18.4.
4. **Dependencias:** Netlify Database.
5. **Conexiones:** todos los sistemas por funciones de servidor.
6. **Funcionales:** migraciones solo aditivas; transacciones; `ON DELETE CASCADE`.
7. **No funcionales:** índices por `(learner_id, …)`; consultas de inicio en una sola ida al servidor.
8. **Aceptación:** (a) las migraciones nuevas no contienen `DROP`, `RENAME` ni `ALTER … TYPE` (verificación en CI); (b) prueba de integración con Postgres desechable para cada tabla nueva.
9. **Estado:** *Implementado* (4 tablas) / ejecución *No verificada* localmente.
10. **Pendiente:** P1-1 (base de pruebas), tablas nuevas.
11. **Decisiones:** R1–R10.

### S18. Seguridad y privacidad
1. **Propósito:** sección 18.
2. **Funciones:** permisos, exportar, borrar, aviso de privacidad.
3. **Datos:** N: `consents`.
4. **Dependencias:** S2, S17.
5. **Conexiones:** cada sistema consulta permisos antes de usar datos sensibles.
6. **Funcionales:** sección 18.
7. **No funcionales:** encabezados de seguridad; límite de peticiones.
8. **Aceptación:** (a) superar el límite de `recordReview` devuelve 429; (b) las respuestas incluyen CSP y `Referrer-Policy`; (c) retirar el permiso de IA impide el envío en la siguiente petición.
9. **Estado:** *Parcial*.
10. **Pendiente:** P0-2, P0-4, P3-2.
11. **Decisiones:** R6, R9, R10, R21, R23–R28.

### S19. Servicios externos
1. **Propósito:** usar solo los servicios necesarios.
2. **Funciones:** ninguna directa.
3. **Datos:** claves en variables de entorno (A).
4. **Existentes:** Netlify (hosting, funciones, base de datos), Firebase Auth, Google Fonts, GitHub. **Propuestos:** proveedor de audio (TTS y/o grabaciones), proveedor de IA, posible reconocimiento de voz, posible evaluación fonética, generador de ilustraciones (solo en producción de contenido, no en ejecución).
5. **Conexiones:** solo desde el servidor (excepto Firebase en el cliente, como hoy).
6. **Funcionales:** cada servicio tiene un adaptador propio para poder cambiarlo sin tocar los sistemas educativos.
7. **No funcionales:** tiempos de espera y reintentos; la app degrada con elegancia.
8. **Aceptación:** (a) con el proveedor de IA apagado, todas las pantallas funcionan y los escenarios siguen en su versión guionizada; (b) no hay claves en el paquete del cliente (escaneo).
9. **Estado:** *Implementado* para lo existente; lo demás *Inexistente*.
10. **Pendiente:** elegir proveedores.
11. **Decisiones:** R15–R19.

---

## 20. Arquitectura general

### 20.1 Existente y verificada [H] (auditoría §3–§5)

- **Cliente:** React 19 con TanStack Router; 3 rutas; estado local por pantalla; **todo el banco de tarjetas en el paquete JS** (T1); Firebase Auth cargado bajo demanda.
- **Servidor:** funciones de servidor de TanStack Start en una función de Netlify (Node). `functions.ts` (validación), `progress.server.ts` (SQL, rachas, sesiones, fusión), `auth.server.ts` (verificación de tokens).
- **Datos:** Postgres de Netlify con `learners`, `card_progress`, `review_events`, `accounts`; dos migraciones aditivas.
- **Contenido:** `src/lib/decks*.ts`; programación en `src/lib/scheduling.ts`.
- **Publicación:** fusión a `main` → Netlify. Sin pruebas ni CI.

### 20.2 Recomendada

Se **amplía** la misma pila. No se agregan frameworks, servidores ni bases de datos.

| Capa | Módulo propuesto | Qué hace |
|---|---|---|
| Contenido | `src/content/` + validador | Currículo y lecciones como datos; carga solo en servidor |
| Servidor | `content.server.ts` | Entrega una lección, el camino, un mazo |
| | `evidence.server.ts` | Registra evidencia y actualiza `concept_state` en una transacción |
| | `review.server.ts` | Calcula la cola de repaso por concepto (parte de `scheduling.ts`) |
| | `next-step.server.ts` | Selector del siguiente paso |
| | `lesson.server.ts` | Avance y reanudación |
| | `grading.server.ts` | Corrector de respuestas (tolerancia, variantes) |
| | `journal.server.ts` | Entradas, versiones, permisos |
| | `tutor.server.ts` | Pasarela del tutor: contexto, proveedor, validación |
| | `adapters/` | Un adaptador por servicio externo (IA, audio, voz) |
| | `progress.server.ts`, `auth.server.ts` | Se conservan; se amplían |
| Cliente | Reproductor de lección con registro de tipos de actividad | Cada tipo = componente + corrector declarado |
| | Rutas de la sección 5 | Pantallas |
| Multimedia | Archivos estáticos o Netlify Blobs + manifiesto | Audio e imágenes (R16) |
| Calidad | Vitest (o similar) + Playwright + GitHub Actions | Pruebas y CI (P1-1, R20) |

Principios: módulos con una responsabilidad; los sistemas educativos solo se comunican por los ids del currículo y por los eventos de evidencia, así que una actividad nueva o un cambio de regla de dominio no obliga a reconstruir lo demás.

### 20.3 Necesitan evaluación adicional

Proveedor de audio (R15), almacenamiento de audio (R16), proveedor de IA (R17), reconocimiento de voz y evaluación fonética (R18), generador de ilustraciones (R19), CMS (R14), biblioteca de pruebas (dentro de R20).

### 20.4 Todavía no existen

Currículo, motor de lecciones, evidencia, repaso por concepto, selector basado en currículo, audio, cuatro habilidades, tutor, Journal, preferencias, consentimientos, pruebas, CI.

### 20.5 Modelo de datos propuesto (todas las tablas son nuevas y aditivas; ninguna existe)

| Tabla | Campos principales | Decisión |
|---|---|---|
| `evidence_events` | id, learner_id, concept_id, direction (receptiva/productiva), skill, activity_type, stage, result, help_used, error_tag, lesson_id, activity_id, content_version, local_day, created_at | R1 |
| `concept_state` | learner_id, concept_id, direction, stage, review_strength, due_at, mastered_at, needs_reinforcement, updated_at (clave única por estudiante, concepto y dirección) | R1 |
| `lesson_progress` | learner_id, lesson_id, status, current_activity, content_version, started_at, updated_at, completed_at | R3 |
| `learner_preferences` | learner_id, session_length, formality, audio_speed, autoplay, ui_language, reduced_motion, time_zone | R5, R12 |
| `consents` | learner_id, kind, granted_at, revoked_at | R6 |
| `journal_entries`, `journal_versions`, `journal_feedback` | id, learner_id, texto, prompt_id, fechas; versión; correcciones con su clasificación | R4 |
| `tutor_sessions`, `tutor_messages`, `tutor_memory` | conversación, mensajes con fecha de expiración, resumen corto | R5 |

`learners`, `card_progress`, `review_events` y `accounts` se conservan sin cambios. Los alias de ids de contenido viven en el repositorio, no en la base de datos.

---

## 21. Decisiones que requieren autorización

Ninguna de estas decisiones se ejecuta con este documento. Clasificación: **[A]** requiere autorización explícita · **[I]** requiere investigación adicional (y después autorización) · **[L]** se puede resolver durante la implementación sin alterar datos ni sistemas sensibles.

### Base de datos

**R1. Crear `evidence_events` y `concept_state`** [A]
- **Motivo y beneficio:** dominio por evidencia, separado en receptivo y productivo; elimina la raíz de E1 y E2; permite recalcular.
- **Riesgos:** crecimiento de la tabla de eventos (un evento por intento); errores en la lógica de estado.
- **Sistemas:** S11, S12, S14, S10, S15.
- **Alternativas:** columnas nuevas en `card_progress` (mezcla tarjeta y concepto, impide más de una dirección); calcular todo al vuelo desde eventos (lento).
- **Si no se hace:** el dominio sigue sin ser confiable y el tutor no tiene base.
- **Aprobación:** Addie, antes de la migración de P1-5.
- **Decidido por Addie el 25/11/2026** (al aprobar la Tarjeta 06): se crean las dos tablas, aditivas, en la migración `20261130200000_evidence_and_concept_state`. Ver `docs/SOBREMESA_ESTANDAR_DE_VOCABULARIO.md`.

**R2. No eliminar, renombrar ni cambiar el tipo de ninguna tabla o columna existente** [A, como regla]
- **Motivo y beneficio:** proteger el progreso y la evidencia de todas las personas.
- **Riesgos:** algunas columnas quedan sin uso (por ejemplo, `card_progress.box` si un día deja de usarse).
- **Sistemas:** S17.
- **Alternativas:** limpiar con migraciones destructivas (no recomendado).
- **Si no se hace:** riesgo de pérdida de datos.
- **Aprobación:** Addie confirma la regla; cualquier excepción futura se pide por separado.

**R3. Crear `lesson_progress`** [A]
- **Motivo y beneficio:** pausar y reanudar en cualquier dispositivo (Tarjeta 00).
- **Riesgos:** conflictos entre dispositivos (gana el más reciente).
- **Sistemas:** S6, S10, S14.
- **Alternativas:** guardar en el navegador (se pierde entre dispositivos).
- **Si no se hace:** no se cumple «pausar y reanudar».
- **Aprobación:** Addie, con P2-1.

**R4. Crear las tablas del Journal** [A]
- **Motivo y beneficio:** escritura personal guardada y con historial.
- **Riesgos:** son datos personales sensibles; deben quedar aislados y borrables.
- **Sistemas:** S16, S18.
- **Alternativas:** guardar solo en el navegador (sin respaldo ni varios dispositivos).
- **Si no se hace:** no hay Journal.
- **Aprobación:** Addie, con P3-1.

**R5. Crear las tablas de preferencias y del tutor** [A]
- **Motivo y beneficio:** personalización y continuidad del tutor.
- **Riesgos:** los mensajes del tutor pueden contener datos personales que la persona escriba.
- **Sistemas:** S3, S15.
- **Alternativas:** no guardar conversaciones (el tutor pierde continuidad, pero el resumen de memoria basta en parte).
- **Si no se hace:** sin configuración; tutor sin memoria.
- **Aprobación:** Addie, por separado para preferencias (P3-2) y para el tutor (P3-3).

**R6. Crear `consents`** [A]
- **Motivo y beneficio:** permisos revocables para IA, Journal y voz.
- **Riesgos:** pocos.
- **Sistemas:** S18, S15, S16, S9.
- **Alternativas:** un solo permiso general (menos control para la persona).
- **Si no se hace:** no se pueden habilitar funciones que envían datos a terceros.
- **Aprobación:** Addie, antes del tutor.

**R7. Usar `card_progress` como fuerza de repaso inicial por lectura, sin copiar datos** [A]
- **Motivo y beneficio:** no hay migración de datos; el progreso actual conserva su significado.
- **Riesgos:** dos fuentes durante la transición; hay que leer ambas.
- **Sistemas:** S11, S12, S14.
- **Alternativas:** copiar `card_progress` a `concept_state` con una migración de datos (más simple a largo plazo, pero es una migración de información).
- **Si no se hace:** se pierde la historia de repaso o hay que migrar.
- **Aprobación:** Addie elige entre lectura y copia.
- **Decidido por Addie el 25/11/2026: lectura, sin copiar.** `card_progress` no cambia; se lee como fuerza de repaso receptiva inicial y nunca como dominio.

**R8. Cambiar cómo se calcula la racha (pausa)** [ya aprobada por Addie el 24/11]
- Se implementa en P0-3 con las columnas existentes. Se incluye solo para dejar constancia.

**R9. Borrar cuenta y exportar datos** [A]
- **Motivo y beneficio:** control de la persona sobre sus datos.
- **Riesgos:** el borrado es irreversible.
- **Sistemas:** S2, S17, S18 y todas las tablas.
- **Alternativas:** desactivar en lugar de borrar (conserva datos sin necesidad).
- **Si no se hace:** incumple buenas prácticas de privacidad.
- **Aprobación:** Addie, con P3-2.

**R10. Retención de estudiantes anónimos inactivos** [I, luego A]
- **Motivo y beneficio:** no acumular filas sin dueño (relacionado con T6).
- **Riesgos:** borrar progreso de alguien que vuelve tras mucho tiempo sin cuenta.
- **Sistemas:** S17.
- **Alternativas:** no borrar nunca; solo limitar la creación (P0-4).
- **Si no se hace:** crecimiento sin control de filas anónimas.
- **Aprobación:** Addie, después de medir cuántas filas hay.

**R11. Los ids de concepto son los ids de tarjeta, y los ids son permanentes** [A]
- **Motivo y beneficio:** el progreso guardado pasa al nuevo modelo sin migración (blueprint §2.1).
- **Riesgos:** ids con nombres poco claros quedan para siempre.
- **Sistemas:** S4, S7, S11.
- **Alternativas:** ids nuevos con tabla de equivalencias (más complejo).
- **Si no se hace:** riesgo de progreso huérfano (T4).
- **Aprobación:** Addie (confirma lo que el blueprint ya propone).
- **Decidido por Addie el 25/11/2026.** Los ids de entrada del vocabulario también son permanentes (`tests/fixtures/entry-ids.json`).

**R12. Guardar la zona horaria del estudiante** [A]
- **Motivo y beneficio:** «hoy» correcto para rachas y actividad (E6).
- **Riesgos:** es un dato que revela la región aproximada.
- **Sistemas:** S3, S14.
- **Alternativas:** enviar la fecha local en cada petición sin guardar la zona (ya se hace para la racha).
- **Si no se hace:** se mantiene E6 en tareas programadas.
- **Aprobación:** Addie; la alternativa sin guardar es aceptable si se prefiere.

### Autenticación

**R13. Preguntar antes de fusionar el progreso anónimo al iniciar sesión** [A]
- **Motivo y beneficio:** evita mezclar el progreso de otra persona en una computadora compartida (auditoría §17).
- **Riesgos:** un paso más al iniciar sesión.
- **Sistemas:** S2.
- **Alternativas:** fusionar siempre (hoy) o nunca.
- **Si no se hace:** riesgo de mezcla de datos.
- **Aprobación:** Addie (cambia la relación entre cuentas y perfiles).

**R14. Roles y herramienta de administración de contenido** [I]
- **Motivo y beneficio:** permitir autores sin GitHub.
- **Riesgos:** superficie de ataque nueva; más mantenimiento.
- **Sistemas:** S2, S5.
- **Alternativas:** seguir con Git y PR (recomendado por ahora).
- **Si no se hace:** nada cambia mientras los autores usen PR.
- **Aprobación:** solo si cambia el equipo de contenido.

No se propone cambiar el proveedor de autenticación, los métodos de inicio de sesión ni la recuperación de contraseña.

### Infraestructura

**R15. Servicio de voces sintéticas y forma de obtener las grabaciones** [I, luego A]
- **Ya decidido (D1 del blueprint):** grabaciones de hablantes nativos para los sonidos de Pre-A1 y los pares mínimos; voces sintéticas mexicanas de alta calidad para el resto, con revisión de muestras de oído. Queda por decidir **qué servicio de voces** y **cómo se consiguen las grabaciones** (hablantes contratados, banco con licencia).
- **Motivo y beneficio:** audio de calidad desde la primera lección (ítem 9).
- **Riesgos:** costo; errores de acentuación en voces sintéticas; licencias de uso de las voces y de las grabaciones.
- **Sistemas:** S9, S5, S13.
- **Alternativas:** Google Cloud Text-to-Speech, Azure AI Speech, Amazon Polly, ElevenLabs u otros con voces es-MX; comparar con las mismas 50 frases.
- **Si no se hace:** no hay comprensión auditiva ni Pre-A1.
- **Aprobación:** Addie, tras escuchar muestras y ver el costo estimado del banco completo.

**R16. Almacenamiento de audio e imágenes** [I, luego A]
- **Motivo y beneficio:** servir multimedia rápido sin inflar el repositorio.
- **Riesgos:** dependencia de un servicio más.
- **Sistemas:** S5, S9.
- **Ya decidido (blueprint §13.2):** archivos en un CDN enlazados por id. Queda por decidir cuál.
- **Alternativas:** carpeta del sitio (CDN de Netlify; hace crecer el repositorio), Netlify Blobs, almacenamiento externo con CDN.
- **Si no se hace:** no se puede publicar audio a escala.
- **Aprobación:** Addie.

**R17. Proveedor de IA para el tutor y la retroalimentación del Journal** [I, luego A]
- **Motivo y beneficio:** conversación y corrección personalizadas.
- **Riesgos:** costo variable; errores lingüísticos; privacidad.
- **Sistemas:** S15, S16.
- **Alternativas:** varios proveedores; sin tutor.
- **Si no se hace:** no hay tutor.
- **Aprobación:** Addie, con estimación de costo medida en una prueba.

**R18. Reconocimiento de voz y evaluación fonética** [I]
- **Motivo y beneficio:** evidencia de expresión oral.
- **Riesgos:** precisión dudosa con aprendices; privacidad de la voz.
- **Sistemas:** S9, S13.
- **Alternativas:** solo grabar y comparar (sin evidencia oral automática).
- **Si no se hace:** la expresión oral no produce evidencia de dominio.
- **Aprobación:** Addie, después de una prueba con hablantes reales.

**R19. Herramienta para generar ilustraciones** [I, luego A]
- **Motivo y beneficio:** la decisión de Addie de ilustraciones generadas, con un estilo consistente.
- **Riesgos:** licencias de uso; consistencia de estilo; exactitud cultural.
- **Sistemas:** S5.
- **Alternativas:** ilustrador humano; mezcla.
- **Si no se hace:** sin vocabulario visual.
- **Aprobación:** Addie.

**R20. Pruebas y CI con GitHub Actions** [A]
- **Motivo y beneficio:** verificar cada cambio (T2); bloquear PR con errores.
- **Riesgos:** minutos de CI; pruebas lentas.
- **Sistemas:** publicación.
- **Alternativas:** pruebas solo locales.
- **Si no se hace:** nada se puede verificar con seguridad.
- **Aprobación:** Addie (cambia el proceso de publicación).

**R21. Límite de peticiones y encabezados de seguridad** [A]
- **Motivo y beneficio:** evitar abuso (T6) y endurecer el sitio.
- **Riesgos:** un límite mal calibrado bloquea a estudiantes reales.
- **Sistemas:** S18, servidor, `netlify.toml`.
- **Alternativas:** funciones de Netlify para límite de peticiones o lógica propia.
- **Si no se hace:** riesgo de llenar la base de datos.
- **Aprobación:** Addie (P0-4).
- **Decidido por Addie el 25/11/2026** (al pedir el ítem 4 de la hoja de ruta): lógica propia en la base de datos, tabla `rate_limits` (migración `20261125170000_rate_limits`, aditiva). Límites iniciales, en `src/server/rate-limit.server.ts`: 60 respuestas por minuto por estudiante, 600 por minuto por IP, 30 estudiantes nuevos por hora por IP, 20 inicios de sesión cada 10 minutos por IP y 10 reinicios de progreso por hora. Quien se pasa recibe un 429 con un mensaje amable y no pierde nada. Encabezados: CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` y HSTS (`src/lib/security-headers.ts` y `netlify.toml`). En desarrollo la CSP solo informa (`Report-Only`).

**R22. Mantener el contenido en TypeScript y cargarlo en el servidor** [L]
- Mueve contenido del cliente al servidor sin cambiar datos ni ids. Se resuelve en P1-2.

### Privacidad

**R23. Enviar texto del estudiante a un proveedor de IA** [A]
- **Motivo y beneficio:** el tutor no funciona sin esto.
- **Riesgos:** el proveedor recibe lo que la persona escribe.
- **Sistemas:** S15.
- **Alternativas:** no ofrecer tutor.
- **Si no se hace:** no hay tutor.
- **Aprobación:** Addie, más permiso de cada estudiante (opt-in) y aviso de privacidad.

**R24. Usar entradas del Journal con IA o para personalizar** [A]
- **Motivo y beneficio:** retroalimentación de escritura.
- **Riesgos:** son textos personales.
- **Sistemas:** S16, S15.
- **Alternativas:** solo revisión local sin IA.
- **Si no se hace:** el Journal funciona, sin retroalimentación de IA.
- **Aprobación:** Addie, más permiso por estudiante, revocable.

**R25. No guardar grabaciones de voz** [A, como regla]
- **Motivo y beneficio:** privacidad; la comparación funciona en el dispositivo.
- **Riesgos:** no se puede revisar la evolución de la pronunciación.
- **Sistemas:** S9.
- **Alternativas:** guardar con permiso y caducidad.
- **Si no se hace:** se guardaría voz, que es un dato biométrico sensible.
- **Aprobación:** Addie.

**R26. Retención de mensajes del tutor (propuesta: 90 días)** [A]
- **Motivo y beneficio:** limitar datos guardados.
- **Riesgos:** menos contexto para el tutor (lo compensa el resumen).
- **Sistemas:** S15.
- **Alternativas:** 30 días; sin límite; no guardar.
- **Si no se hace:** acumulación indefinida.
- **Aprobación:** Addie.

**R27. Aviso de privacidad** [A]
- **Motivo y beneficio:** explicar qué se guarda y por qué (hoy no existe).
- **Riesgos:** requiere redacción cuidadosa; puede necesitar asesoría legal según el país.
- **Sistemas:** S18.
- **Alternativas:** ninguna razonable.
- **Si no se hace:** se guardan correos sin propósito declarado.
- **Aprobación:** Addie aprueba el texto.

**R28. Servir las fuentes desde el propio sitio** [L]
- Evita revelar la IP a Google (auditoría §17). No altera datos.
- **Hecho el 16/12/2026:** las tres familias (Fraunces, Instrument Sans, Spline Sans Mono) se sirven desde el sitio con los paquetes `@fontsource-variable/*`; la CSP ya no permite `fonts.googleapis.com` ni `fonts.gstatic.com`.

### Producto (decisiones de Addie, no técnicas)

| # | Decisión | Estado / recomendación |
|---|---|---|
| PD1 | Alcance por fases | **Ya decidido:** fases del blueprint §14 (sección 2) |
| PD2 | Idioma de la interfaz | **Ya decidido:** D2 del blueprint (sección 5.2) |
| PD3 | Correspondencia de los cinco estados de la tarjeta con las siete etapas del blueprint | **Recomendación vigente:** la de la sección 13.1. Se usa mientras Addie no indique otra cosa |
| PD4 | Agrupar las pantallas del blueprint (Home, Vocabulary, Progress, Journal, Settings) en Explore · Journal · Me | **Decidido (Addie, 24/11):** tres pestañas, como en la sección 5.1; el tutor y el repaso no son destinos de la navegación |

## 22. Dependencias y orden de desarrollo

El orden es el del blueprint §14, que sustituye las hojas de ruta de las dos auditorías. Esta sección lo traduce a sistemas y dependencias técnicas. Cada ítem es un área y un PR.

| Grupo | Ítems del blueprint §14 (código de la auditoría) | Sistemas | Depende de |
|---|---|---|---|
| **Fase 0 — honestidad y seguridad** (en curso) | 1–5 (P0-1 a P0-5) | S11, S12, S14, S18, S1 | — |
| **Fundamentos técnicos** | 6 pruebas y CI (P1-1); 7 contenido desde el servidor (P1-2) | S17, S5 | Fase 0; 6 |
| **Integración externa temprana** | 9 audio: fuente, producción, almacenamiento, reproductor (P2-2, adelantado) | S9, S5, S19 | 6; R15, R16. En paralelo con 10–11 |
| **Fundamentos educativos** | 8 contenido mexicano (P1-3); 10 modelo curricular con Pre-A1 (P1-4) | S4, S7 | 8: nada; 10: 6, 7 |
| **Sistemas centrales** | 11 evidencia (P1-5); 12 motor de lecciones con Pre-A1, paleta cálida e ilustraciones; 13 inicio con un solo paso | S11, S6, S10, S1 | 11: 10; 12: 9, 10, 11 |
| **Sistemas dependientes** | 14 producción y escritura; 15 A1; 16 repaso v2; 17 ayuda ante dificultades; 18 escucha; 19 lectura; 20 habla paso 1; 21 A2–B1; 22 escenarios; 23 comprobaciones y ubicación | S13, S8, S12, S14 | 12; 18 necesita 9; 22 necesita 14 y 18; 23 necesita 14–19 |
| **Personal y tutor** | 24 ajustes y privacidad; 25 Journal; 26 tutor de IA; 27 habla comprobada; 28 B2 | S3, S18, S16, S15 | 25: 14, 24; 26: 10, 11, 22, 25, R17; 27: R18 |
| **Avanzado** | 29 C1–C2; 30 variedades regionales; 31 refinamientos | S4, S12 | Fase 2–3 |

Los blueprints especializados se escriben justo antes del ítem que los necesita (blueprint §14.1): audio antes de 9, currículo antes de 10, evaluación antes de 11, lecciones e interfaz antes de 12, vocabulario y gramática antes de 15, motor adaptativo antes de 16, escucha y habla antes de 18 y 20, Journal antes de 25, tutor antes de 26.

### Dependencias clave

| Par | Relación |
|---|---|
| Currículo → lecciones | El motor muestra lecciones del currículo; sin currículo no hay lecciones |
| Currículo → tutor | El tutor necesita la lista de conceptos enseñados y sus prerrequisitos |
| Vocabulario → repaso | El repaso programa conceptos; los conceptos léxicos son los ids de tarjeta |
| Gramática → ejercicios | Las actividades productivas de gramática necesitan el corrector (ítem 14) |
| Pronunciación → audio | Pre-A1 no se puede enseñar sin audio; por eso el motor de lecciones abre con Pre-A1 y audio |
| Evaluación → progreso | El progreso solo lee el estado que produce la evidencia |
| Journal → seguimiento de la escritura | La evolución de la escritura sale de las versiones y correcciones del Journal |
| Journal → tutor | El Journal va justo antes del tutor, para que el tutor dé retroalimentación del Journal desde su lanzamiento |
| Autenticación → almacenamiento | Toda tabla nueva cuelga de `learners`; borrar la cuenta borra en cascada |
| Administración de contenido → publicación | Solo se publica lo revisado; el validador en CI es la puerta |

**Pueden ir en paralelo y de forma independiente:** contenido mexicano (ítem 8); audio (9) junto con currículo (10) y evidencia (11); investigación de proveedores (R15–R19); blueprints especializados; contraste y `lang="es"` (P4-2).

**No pueden adelantarse:** el motor de lecciones antes del audio, el currículo y la evidencia; el tutor antes del currículo, la evidencia, los escenarios y el Journal; el habla comprobada antes de validar el reconocimiento de voz.

**Qué desarrollar primero:** terminar la Fase 0 y después el ítem 6 (pruebas y CI), porque todo lo demás necesita poder verificarse.

## 23. Criterios de calidad y de aceptación

### 23.1 Criterios de calidad del producto (Tarjeta 02, §22)

| Tipo | Criterio | Cómo se comprueba |
|---|---|---|
| Educativo | Progresión Pre-A1 → C2 | Cada nivel tiene unidades con objetivos; validador |
| | Español mexicano por defecto | Lista de españolismos verificada; revisión lingüística en PR |
| | Prerrequisitos claros | Grafo sin ciclos; regla de exigencia en CI |
| | Vocabulario continuo | Cada unidad introduce conceptos léxicos nuevos |
| | Comprensión y producción diferenciadas | Estado por dirección |
| | Dominio basado en evidencia | Pruebas de la regla (S11) |
| | Práctica contextual | Cada lección tiene un paso de aplicación |
| | Retención | Evidencia de retención en las comprobaciones de nivel |
| Experiencia | Navegación sencilla; un siguiente paso; sesiones flexibles; continuidad; diseño cálido; accesibilidad; sin presión | Pruebas de punta a punta, Lighthouse, revisión de textos sin culpa |
| Técnico | Mantenible, modular, reutilizable | Módulos de la sección 20.2; sin duplicar sistemas |
| | Integridad de datos | Migraciones aditivas; transacciones; pruebas de integración |
| | Seguridad | Sección 18; aceptación de S18 |
| | Escalabilidad | Índices; carga por partes; metas de tiempo de las fichas |
| | Documentación | Cada PR actualiza `SOBREMESA_PROJECT_STATUS.md` |
| | Criterios verificables | Cada ficha tiene criterios observables |

### 23.2 Definición de «terminado» para cualquier funcionalidad

Una funcionalidad está terminada cuando:
1. Cumple los criterios de aceptación de su ficha (sección 19), comprobados con pruebas automatizadas que se ejecutaron y pasaron en CI.
2. Tiene estados de carga, error y vacío, y funciona a 375 px y 1280 px.
3. No rompe las pruebas existentes ni cambia ningún id.
4. No introduce dependencias, servicios ni datos personales sin la decisión aprobada correspondiente.
5. Cumple WCAG 2.2 AA en sus pantallas (comprobación automática más revisión con teclado).
6. Está documentada en `SOBREMESA_PROJECT_STATUS.md` con lo que se probó y lo que falta.

## 24. Limitaciones y preguntas pendientes

1. **Navegación:** la diferencia entre el blueprint §12.1 y la Tarjeta 02 quedó resuelta por Addie el 24/11 (PD4: tres pestañas). El blueprint §12.1 debería actualizarse para reflejarlo.
2. **No hay blueprints especializados.** El currículo detallado, la arquitectura de lecciones, el vocabulario por nivel y la gramática exacta se definirán en ellos.
3. **Costos sin cifras.** Audio, IA y voz no se pueden presupuestar sin elegir proveedores y medir (R15–R18).
4. **Evaluación fonética no comprobada.** No se ha probado ningún servicio con aprendices; hasta entonces, la expresión oral no produce evidencia automática de dominio.
5. **Partes no verificadas del sistema actual** (auditoría §27): guardado real, progreso con datos, inicio de sesión y fusión. Las fichas dan por buenos solo los resultados de la auditoría.
6. **Valores iniciales por ajustar:** duración de sesiones, tope de repaso, umbral de dificultad, regla de dominio y retención de 90 días son propuestas para calibrar con datos reales.
7. **Requisitos legales de privacidad** según el país de los estudiantes: no evaluados; pueden necesitar asesoría (R27).
8. **Preguntas para Addie:** las decisiones marcadas [A], cada una cuando llegue su ítem. PD3 queda con la recomendación de la sección 13.1 hasta que Addie indique otra cosa.

---

**Esta tarea no implementó nada.** No se modificó código, base de datos, autenticación, infraestructura ni diseño. Primero definir el producto. Después aprobar la arquitectura. Finalmente implementar por etapas.
