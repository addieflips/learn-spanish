# Sobremesa — Auditoría completa del proyecto (Tarjeta 01)

**Fecha:** 24 de noviembre de 2026
**Versión auditada:** rama `main`, commit `bf11088` (la misma versión publicada en producción; despliegue de Netlify `6b05ac2e…`, publicado el 24/11/2026 a las 15:25 UTC). **Actualizada** con `main` en `17e8902`, que integra el PR #5 (corrección de pronunciación) y el PR #6 (Tarjeta 00 en `docs/`). Ese cambio solo toca contenido y documentación; el código de la aplicación es idéntico.
**Tipo de tarea:** auditoría de solo lectura. No se modificó código, contenido, base de datos, configuración ni dependencias del proyecto. El único cambio es este documento.
**Documentos de referencia:** Tarjeta 00 (`docs/TARJETA_00.md`, más su versión en inglés y `docs/TARJETA_00_RECONCILIATION.md`), las reglas permanentes de Sobremesa, las decisiones de Addie del 24/11/2026 y la auditoría anterior en inglés (`SOBREMESA_PROJECT_AUDIT.md`), que esta amplía y vuelve a verificar.

### Cómo leer este documento

Cada hallazgo indica su tipo de evidencia:

| Etiqueta | Significado |
|---|---|
| **[H]** Hecho comprobado | Verificado al leer el código, ejecutar la aplicación o un script, o consultar Netlify. |
| **[O]** Observación | Lo que se vio, sin juicio de gravedad. |
| **[R]** Riesgo potencial | Puede causar un problema; no se observó que ocurriera. |
| **[I]** Inferencia | Conclusión razonada que no se pudo comprobar directamente. |
| **[Rec]** Recomendación | Lo que se sugiere hacer. |

Clasificación de funcionalidades (sección 3 de la Tarjeta 01): **Funcional** (completamente implementada y funcional, verificada), **Parcial**, **Solo visual**, **Marcador de posición**, **No existe**, **Con errores** (presenta errores o no es confiable), **No verificada**.

### Método

1. Lectura completa de todo el código fuera de los archivos de contenido: rutas, componentes, servidor, programación de repasos, migraciones y configuración.
2. Scripts de análisis sobre todo el contenido (6,697 tarjetas): conteos por nivel y tipo, duplicados, guías de pronunciación, estructuras gramaticales usadas antes de enseñarse.
3. `npm run typecheck` → sin errores. `npm run build` → correcto, con advertencia de tamaño de bloque.
4. Ejecución local (`npm run dev`) y recorrido con navegador sin interfaz (Playwright) a 375 px (móvil) y 1280 px (escritorio) de `/`, `/estudiar/saludos`, `/estudiar/gramatica-plurales`, `/progreso` y una ruta inexistente.
5. Cálculo de contraste de colores según WCAG.
6. `npm audit` (solo lectura) sobre dependencias de producción.
7. Consulta de solo lectura en Netlify: estado del proyecto y del despliegue en producción.

**No se hizo** (ver sección 27): migrar la base de datos local (está prohibido modificar la base de datos), usar cuentas reales, iniciar sesión con Firebase ni abrir el sitio en producción desde el entorno de auditoría.

---

## 1. Resumen ejecutivo

Sobremesa hoy es una **aplicación de tarjetas de vocabulario con repetición espaciada**, bien construida, con un banco grande de contenido mexicano: 6,697 tarjetas en 294 mazos, cinco niveles y cuentas con Firebase. Técnicamente es pequeña, ordenada y estable. El código compila sin errores y la publicación en Netlify funciona.

Comparada con la Tarjeta 00 y con la dirección de producto de Addie («Sobremesa no debe convertirse en una aplicación de tarjetas»), **la brecha es de modelo, no de pulido**:

- **No existe un currículo.** No hay unidades, lecciones, objetivos, prerrequisitos ni relación con el MCER. Todo es una lista plana de mazos que se pueden abrir en cualquier orden. [H]
- **La única actividad es reconocer el significado** (español → inglés), en tarjeta autocalificada o en opción múltiple. No hay producción, comprensión auditiva, lectura, escritura, habla ni conversación. [H]
- **El «dominio» no es confiable.** La opción múltiple sube la tarjeta igual que el recuerdo. Además, repetir la sesión o hacer la «pasada extra» la vuelve a subir, así que una tarjeta puede marcarse como *Dominado* en minutos. Esto contradice dos decisiones ya tomadas por Addie. [H]
- **La racha se reinicia a cero** tras un día sin estudiar, cuando Addie decidió que debe pausarse. [H]
- **No existen** audio, tutor de IA, Journal, configuración, pruebas automatizadas ni ilustraciones. [H]
- **Riesgos críticos (P0):**
  - Los errores muestran al visitante la consulta SQL completa. [H, en local]
  - Cada página descarga las 6,697 tarjetas: 2.5 MB de JavaScript, 767 KB comprimidos. [H]
  - No hay ninguna prueba automatizada. [H]
- **Pronunciación:** las 981 guías que escribían la *v* española como la *v* inglesa ya se corrigieron en `main` (PR #5), junto con otros errores de sonido y acento en 1,698 tarjetas. El script `scripts/check-pronunciation.mjs` revisa las 6,697 guías y reporta 0 problemas. Sigue sin haber audio. [H]

El contenido existente es un activo valioso. La recomendación central es **conservarlo como banco de vocabulario y repaso**, sin cambiar los identificadores de tarjeta, y construir encima un modelo curricular con lecciones y dominio basado en evidencia.

## 2. Estado general del proyecto

| Aspecto | Estado |
|---|---|
| Estabilidad técnica | Buena: compila, se publica, sin errores de tipos. [H] |
| Producción | Despliegue `ready` del commit `bf11088`, sin migraciones pendientes, escaneo de secretos sin coincidencias. [H, Netlify] |
| Contenido | Grande y mayormente mexicano; organizado por temas, no por objetivos. [H] |
| Modelo educativo | Tarjetas de reconocimiento; lejos de la visión de la Tarjeta 00. [H] |
| Medición del aprendizaje | No confiable: dominio inflable y basado en una sola actividad. [H] |
| Pruebas | No existen. [H] |
| Integrado desde la primera versión de esta auditoría | PR #5: corrección de las guías de pronunciación y script de verificación. PR #6: Tarjeta 00 en `docs/`, documento de conciliación y `SOBREMESA_PROJECT_STATUS.md`. [H] |
| Trabajo en curso (no está en `main`) | Correcciones de la Fase 1 (dominio, errores, racha, etc.) en otro hilo. **Se consideran pendientes, no resueltas.** [H] |

## 3. Arquitectura existente

```
Navegador (React 19)
  ├─ rutas: /  ·  /estudiar/$deckSlug  ·  /progreso
  ├─ contenido: TODO el banco de tarjetas incluido en el paquete JS
  └─ Firebase Auth (cargado bajo demanda) ──► token de identidad
        │ funciones de servidor (TanStack Start, HTTP)
        ▼
Servidor (función de Netlify, Node 24)
  ├─ src/server/functions.ts      validación de entradas
  ├─ src/server/progress.server.ts consultas SQL, rachas, sesiones, fusión de cuentas
  └─ src/server/auth.server.ts     verifica tokens de Firebase con claves públicas de Google
        ▼
Netlify Database (Postgres): learners · card_progress · review_events · accounts
```

- **Identidad:** un id aleatorio de estudiante en una cookie `httpOnly` (`sobremesa_learner`, un año). Al iniciar sesión, la tabla `accounts` vincula el uid de Firebase con ese id. El uid nunca se usa como credencial. [H]
- **Estado en el cliente:** `useState` local en cada pantalla y datos de los `loader` de TanStack Router. No hay almacén global, caché de cliente ni almacenamiento local. [H]
- **Separación de contenido e interfaz:** cumplida. El contenido vive en `src/lib/decks*.ts` y la interfaz en `src/routes` y `src/components`. [H]

## 4. Tecnologías utilizadas

| Capa | Tecnología | Versión instalada |
|---|---|---|
| Framework | TanStack Start + TanStack Router | 1.169.7 / 1.170.46 |
| UI | React | 19.3.1 |
| Lenguaje | TypeScript (estricto) | 5.9.3 |
| Compilación | Vite | 8.3.8 |
| Estilos | Tailwind CSS 4 + `src/styles.css` | 4.3.5 |
| Base de datos | `@netlify/database` (Postgres) | 2.0.3 |
| Autenticación | Firebase Auth (cliente) + `jose` (servidor) | 11.10.0 / 6.2.18 |
| Publicación | Netlify, `@netlify/vite-plugin-tanstack-start` | 1.3.19 |
| Fuentes | Google Fonts: Fraunces, Instrument Sans, Spline Sans Mono | — |

Dependencias de producción: 7, todas en uso. No hay dependencias innecesarias. [H]
`npm audit` reporta 4 vulnerabilidades altas en `@grpc/grpc-js`, que llega como dependencia transitiva de `firebase`. La app solo usa `firebase/app` y `firebase/auth` en el navegador. [H] Se infiere que ese código no se ejecuta, así que el riesgo práctico es bajo, pero conviene actualizar. [I]
Hay dos paquetes «extraneous» en `node_modules` (`@emnapi/runtime`, `@img/sharp-wasm32`), artefactos de la instalación local sin efecto en producción. [O]

## 5. Estructura de carpetas

```
learn-spanish/
├─ README.md                      guía (parcialmente desactualizada: habla de «siete mazos»)
├─ SOBREMESA_PROJECT_AUDIT.md     auditoría anterior (inglés)
├─ SOBREMESA_PROJECT_STATUS.md    estado del trabajo: qué se corrigió, qué se probó, qué falta
├─ docs/                          TARJETA_00.md (es), TARJETA_00.en.md, TARJETA_00_RECONCILIATION.md, README.md
├─ scripts/check-pronunciation.mjs  verificación de las guías de pronunciación (no está en package.json)
├─ netlify.toml                   build, dev, omisión del escaneo de la clave web pública de Firebase
├─ vite.config.ts · tsconfig.json · package.json · package-lock.json
├─ netlify/database/migrations/
│   ├─ 20260908194210_create_learners_and_progress/   learners, card_progress, review_events
│   └─ 20261124120000_create_accounts/                 accounts
├─ public/favicon.ico
├─ dist/client/favicon.ico        ⚠ versionado aunque dist/ está en .gitignore
└─ src/
   ├─ routes/      __root.tsx · index.tsx (573 líneas) · estudiar.$deckSlug.tsx (578) · progreso.tsx (409)
   ├─ components/  AccountMenu · Azulejo · LessonPanel · Pips · ProgressBar · SiteFooter · SiteHeader · StudyShell
   ├─ lib/         decks.ts + 11 decks-upcoming-*.ts (≈3.5 MB de contenido) · scheduling.ts · accent.ts · firebase-*.ts
   ├─ server/      functions.ts · progress.server.ts · auth.server.ts
   └─ styles.css
```

**Código obsoleto o sin uso** [H]:
- `Pips` se importa en `progreso.tsx` pero nunca se usa.
- `decksForLevel()` en `decks.ts` no se usa.
- El nombre `decks-upcoming-*` («próximos») ya no describe nada: todos esos mazos están visibles.

**Variables de entorno y secretos** [H]:
- No hay archivos `.env` en el repositorio.
- La única variable leída es `NODE_ENV`.
- La configuración web de Firebase está en `src/lib/firebase-config.ts`. Es pública por diseño: la recibe cualquier navegador.
- No hay claves privadas, cuentas de servicio ni tokens en el repositorio.

## 6. Funcionalidades completamente implementadas y funcionales

Solo se listan las verificadas de punta a punta o cuya parte observable se comprobó.

| Funcionalidad | Evidencia | Archivos |
|---|---|---|
| Página de inicio con 294 mazos agrupados en 5 niveles, vista previa de 6 por nivel, «Mostrar todos» | [H] cargada a 375 y 1280 px | `src/routes/index.tsx` |
| Búsqueda sin acentos en títulos y texto de tarjetas; filtros por nivel | [H] código y render | `index.tsx` (`fold`) |
| Sesión de estudio: tarjeta que se voltea, opción múltiple, atajos de teclado, resumen final | [H] render en ambos tamaños; volteo con barra espaciadora | `estudiar.$deckSlug.tsx` |
| Panel «La regla» en los 9 mazos de gramática | [H] render en `/estudiar/gramatica-plurales` | `LessonPanel.tsx` |
| Página 404 de mazo inexistente | [H] `/estudiar/nope` → 404 con mensaje amable | `DeckNotFound` |
| Compilación, tipos y publicación en Netlify | [H] typecheck, build y despliegue `ready` | `netlify.toml` |
| Diseño responsivo sin desplazamiento horizontal | [H] `scrollWidth = clientWidth` a 375 px | — |

## 7. Funcionalidades parcialmente implementadas

| Funcionalidad | Qué funciona | Qué falta | Archivos |
|---|---|---|---|
| Guardado de respuestas | Transacción por respuesta: crea estudiante, actualiza racha, caja, `review_events` [H, código] | Verificación de punta a punta sin base local migrada (**No verificada** en ejecución) | `recordReviewData` |
| Repetición espaciada | 6 cajas Leitner (10 min → 1 d → 3 d → 1 sem → 16 d → 40 d); los vencidos van primero [H] | Inflación por repeticiones; no adapta intervalos al desempeño real; no separa reconocimiento de producción | `scheduling.ts`, `getDeckSessionData` |
| Seguimiento del progreso | Caja por tarjeta, aciertos, actividad diaria, distribución de cajas, «más difíciles» [H, código] | No hay progreso por lección, unidad ni habilidad; el dominio no es confiable | `progreso.tsx`, `getProgressData` |
| Cuentas | Registro y acceso con correo o Google, recuperación de contraseña, cierre de sesión, fusión del progreso anónimo [H, código] | Gestión de perfil, borrar cuenta, exportar datos, aviso si falla la vinculación | `AccountMenu.tsx`, `signInData` |
| Gramática | 9 lecciones de nivel inicial con reglas, ejemplos, tabla y 144 ejercicios | Nada después del primer nivel; ejercicios autocalificados | `decks-upcoming-gramatica.ts` |
| Recomendación «siguiente paso» | Un mazo destacado: el de más vencidos, o el siguiente sin empezar | No sigue un currículo ni prerrequisitos | `pickNextDeck` |
| Accesibilidad | Foco visible, botones etiquetados, `prefers-reduced-motion`, `<dialog>` nativo | Idioma, lectores de pantalla y contraste (sección 15) | varios |

## 8. Funcionalidades solamente visuales

| Elemento | Detalle |
|---|---|
| Rótulo *Dominado* / «Dominadas» | Se muestra como dominio, pero solo significa «caja 5», alcanzable sin evidencia real (sección 11). [H] |
| Instrucciones «Dilo en voz alta» | Invitan a hablar, pero no hay micrófono, grabación ni evaluación. Es una instrucción sin funcionalidad detrás. [H] |
| Guía de pronunciación (`say`) | Texto de respaldo sin audio. [H] |

## 9. Marcadores de posición

No se encontraron botones, pantallas ni rutas falsas ni de demostración. [H]
Hay un texto estático que no refleja el estado real: el pie de página dice «Progress saved to this browser», aunque ya existen cuentas. [H]

## 10. Funcionalidades inexistentes

| Área | Estado |
|---|---|
| Currículo estructurado (unidades, lecciones, objetivos, prerrequisitos, MCER) | **No existe** |
| Lecciones con flujo (explicar → practicar guiado → recordar → aplicar → evaluar) | **No existe** |
| Alfabeto, sonidos, sílabas y acento | **No existe** (no hay ningún mazo ni lección de esto) |
| Audio (grabado o generado), velocidad, repetición de fragmentos | **No existe** (0 elementos `<audio>`) |
| Reconocimiento de voz y evaluación de pronunciación | **No existe** |
| Ejercicios: completar espacios, ordenar palabras, construir oraciones, traducir al español, comprensión auditiva o lectora, escritura, producción oral, conversación | **No existen** |
| Prueba de ubicación y evaluaciones de unidad | **No existen** |
| Tutor de IA | **No existe** (no hay código, dependencia ni proveedor) |
| Journal | **No existe** |
| Preferencias y configuración (perfil, idioma de interfaz, audio, notificaciones, metas, duración de sesión) | **No existen** |
| Ilustraciones | **No existen** (0 imágenes en la app) |
| Pruebas automatizadas y CI | **No existen** |
| Aviso de privacidad, borrar cuenta, exportar datos | **No existen** |
| Monitoreo y registro de errores propio | **No existe**. Solo los registros de funciones de Netlify. |
| Encabezados de seguridad (CSP, etc.) | **No existen**. Netlify reporta «No header rules processed». |
| Navegación Explore / Journal / Me | **No existe** (sección 15) |

## 11. Funcionalidades con errores o no verificadas

### Con errores o no confiables [H]

| # | Problema | Efecto | Ubicación |
|---|---|---|---|
| E1 | **Inflación del dominio.** «Run the same cards again» y la «pasada extra» llaman a la misma calificación que un repaso real. | Una tarjeta sube varias cajas en una sola sentada; puede llegar a *Dominado* en minutos. Contradice la decisión de Addie. | `SessionSummary` (`onRestart`), `getDeckSessionData` (`isExtraPass`), `recordReviewData` |
| E2 | **La opción múltiple otorga dominio.** Acertar = «Got it» (+1 caja). | Reconocer entre 4 opciones cuenta igual que recordar. Los distractores son tarjetas al azar del mismo mazo, a menudo fáciles de descartar. Contradice la decisión de Addie. | `estudiar.$deckSlug.tsx` (`buildChoices`, `submit`) |
| E3 | **La racha se reinicia a 0** si pasa más de un día; mensaje «Study today to keep it». | Presión y castigo por días perdidos. Contradice la Tarjeta 00 y la decisión de Addie (la racha debe pausarse). | `liveStreak()` y el `UPDATE` de rachas en `progress.server.ts` |
| E4 | **Errores técnicos visibles.** Ninguna ruta tiene `errorComponent`; el error por defecto muestra «Something went wrong!» con la consulta SQL completa. | Exposición de detalles internos y mala experiencia. Comprobado en local en `/progreso`. | `__root.tsx` y todas las rutas |
| E5 | ~~**981 guías de pronunciación** escribían *v* como la *v* inglesa.~~ **Resuelto en `main` (PR #5).** | Se corrigieron 1,698 tarjetas; `node scripts/check-pronunciation.mjs` → «6697 pronunciation guides checked, 0 with problems» (ejecutado en esta auditoría). Pendiente: el script no corre automáticamente en cada PR. | `say` en `src/lib/decks*.ts`, `scripts/check-pronunciation.mjs` |
| E6 | **El calendario de actividad usa la fecha UTC del servidor** como «hoy», mientras las rachas usan la fecha local del navegador. | Por la tarde y la noche en México, el repaso de hoy aparece en la casilla de mañana o no aparece. | `getProgressData` (`current_date`) |
| E7 | **Fallo silencioso al vincular la cuenta.** Si `signIn` falla, el error se ignora. | La persona se ve con la sesión iniciada, pero su progreso se guarda en un estudiante anónimo. | `AccountMenu.tsx` (`catch { linkedUid.current = null }`) |
| E8 | **Contradicciones de contenido.** *almuerzo* = «lunch» en un mazo, y en otro una nota correcta dice que en México es comida de media mañana. *billete* (México: *boleto*), *ascensor*, *bocadillo de queso manchego*, ejemplo con Cádiz. | Español de España presentado por defecto en mazos iniciales. | `decks.ts` (`comida-almuerzo`, `viaje-billete`, etc.) |
| E9 | **Texto desactualizado.** Pie de página «Progress saved to this browser»; README con «the seven decks». | Información falsa para el estudiante y el desarrollador. | `SiteFooter.tsx`, `README.md` |

### No verificadas

| Funcionalidad | Por qué no se verificó | Qué haría falta |
|---|---|---|
| Guardado real de respuestas y actualización de caja | La base local no está migrada; migrarla está fuera del alcance (modifica datos) | Base de pruebas desechable o pruebas de integración con Postgres temporal |
| Página `/progreso` con datos | Igual (500 en local por tablas inexistentes) | Igual |
| Inicio de sesión, registro, recuperación, fusión de cuentas | Requiere cuentas reales de Firebase | Proyecto Firebase de pruebas o emulador |
| Comportamiento en producción | El entorno de auditoría no tiene acceso de red al sitio | Pruebas de humo contra producción o vista previa |
| Lectores de pantalla reales | No hay VoiceOver ni NVDA en el entorno | Prueba manual |

## 12. Evaluación del currículo

### Niveles existentes [H]

| Nivel en la app | Mazos | Tarjetas | Composición | MCER aproximado (inferido [I]) |
|---|---|---|---|---|
| Primer paso | 51 | 761 | 312 oraciones, 146 frases, 144 ejercicios de gramática, **84 sustantivos** | A1 (sin Pre-A1) |
| Segundo paso | 38 | 989 | 563 sustantivos, 169 verbos, 90 adjetivos, números | A1–A2 |
| Tercer paso | 81 | 2,282 | 860 sustantivos, 472 verbos, 278 oraciones | A2–B1 |
| Cuarto paso | 60 | 1,306 | subjuntivo, refranes, modismos, lenguaje formal | B1–B2 |
| Profesional | 64 | 1,359 | llamadas, correos, pedidos, atención a distribuidores | B1–B2, para el trabajo |

### Progresión Pre-A1 → C2

| Nivel MCER | Estado |
|---|---|
| Pre-A1 (letras, sonidos, alfabetización) | **No existe** |
| A1 | **Parcial.** Vocabulario y patrones presentes; gramática básica en 9 lecciones; sin audio ni producción |
| A2 | **Superficial.** Vocabulario y oraciones; tiempos pasados usados en oraciones sin lección |
| B1 | **Superficial.** Solo vocabulario y oraciones modelo |
| B2 | **Superficial.** Oraciones con subjuntivo, sin explicación |
| C1 | **No existe** |
| C2 | **No existe** |

Ningún mazo declara nivel MCER, objetivo ni prerrequisitos. Los niveles de la app tampoco están definidos con criterios MCER. [H]

### Secuencia y prerrequisitos [H]

- **No hay unidades ni orden obligatorio.** Cualquier mazo se abre en cualquier momento, y el texto de la página lo anima («Pick anything»).
- **Se usan estructuras antes de enseñarlas:**
  - 17 tarjetas de Primer paso usan pretérito (*Ayer fui al mercado*, *¿Por qué no viniste ayer?*, el mazo `frases-ayer`). El pretérito no tiene lección en ningún nivel.
  - 2 tarjetas usan subjuntivo (*que tengas buen día*).
  - Los mazos `frases-medio-el-preterito`, `-el-imperfecto`, `-el-futuro`, `-verbos-reflexivos`, `-pronombres-de-objeto`, `-por-y-para` y `frases-avanzado-*` (subjuntivo) presentan oraciones modelo **sin ninguna lección**.
- **Orden dentro de Primer paso poco lógico:** el mazo `basico-saludos` (6 tarjetas) aparece después de 40 mazos de frases, mientras `saludos` (26) va primero. Hay dos mazos de saludos en el mismo nivel.
- **Vocabulario antes de construcción (Tarjeta 00):** invertido al inicio. Primer paso tiene 312 oraciones completas y solo 84 sustantivos; la mayor parte del vocabulario básico está en Segundo paso.

### Cobertura de habilidades [H]

Lectura de palabras sueltas: sí. Comprensión lectora de textos: no. Comprensión auditiva: no. Habla: no. Escritura: no. Conversación: no. Cultura: notas y mazos «Hablar como en México», sin lecciones.

### Precisión lingüística

- Muestras revisadas a mano: los ejemplos son naturales y mayormente mexicanos, con notas de registro y variantes regionales. [O]
- Errores sistemáticos encontrados: E8 (españolismos en los mazos originales). E5 (pronunciación) ya se corrigió en el PR #5. [H]
- Duplicados reales: solo 28 tarjetas repiten el texto en español de otra, casi todas a propósito (homógrafos como *café*, o el mazo de contraste España–México). [H]
- No se revisaron una por una las 6,697 tarjetas. La revisión fue por muestreo y por patrones automáticos. [O]

## 13. Evaluación del sistema educativo

### Componentes de lecciones (sección J) [H]

| Mecanismo | ¿Existe? |
|---|---|
| Introducir y explicar conceptos | Parcial: solo el panel «La regla» en 9 mazos |
| Presentar ejemplos | Sí: cada tarjeta tiene un ejemplo con traducción |
| Usar imágenes | No |
| Reproducir audio | No |
| Practicar reconocimiento | Sí: tarjeta y opción múltiple |
| Construir respuestas | No |
| Recuperar sin opciones | Parcial: la tarjeta pide decir la respuesta, pero la autocalificación no verifica nada |
| Aplicar conocimientos en contexto | No |
| Retroalimentación | Parcial: correcto o incorrecto más el ejemplo; las notas de gramática explican trampas |
| Evaluar el aprendizaje | No |

Arquitectura: hay **un solo componente de estudio reutilizable** para todos los mazos, lo cual es bueno. Pero no existe un modelo de «lección» ni de «actividad», solo «mazo de tarjetas». [H]

### Ejercicios y evaluaciones (sección K) [H]

| Tipo | Existe | Clase |
|---|---|---|
| Opción múltiple (español → inglés) | Sí | Reconocimiento |
| Tarjeta autocalificada | Sí | Recuerdo autodeclarado (no verificado) |
| Completar espacios | Solo como texto en algunos ejercicios de gramática, autocalificado | — |
| Ordenar palabras, construir oraciones, traducir al español | No | Producción |
| Comprensión auditiva o lectora | No | Comprensión |
| Escritura, producción oral, conversación | No | Producción |

- **La opción múltiple se usa como evidencia de dominio** (E2). Esto es exactamente lo que la Tarjeta 01 pide detectar. [H]
- El sistema **no mide por separado** las habilidades receptivas y productivas: solo hay una caja por tarjeta. [H]
- Completar una sesión no implica dominio en la interfaz, pero el rótulo *Dominado* sí se otorga por reconocimiento repetido en poco tiempo. [H]

### Repetición espaciada (sección O) [H]

- **Algoritmo:** sistema Leitner de 6 cajas. Fallar regresa a la caja 0, «Got it» sube una y «Too easy» sube dos.
- **Es repetición espaciada real**, no solo una lista: los intervalos se guardan por tarjeta (`due_at`) y los vencidos se priorizan.
- Limitaciones:
  - No se adapta al desempeño más allá de la caja.
  - No separa vocabulario de gramática, ni reconocimiento de producción.
  - No intercala mazos (cada sesión es de un solo mazo).
  - Se infla con las repeticiones (E1).
  - Hoy el repaso **es** la experiencia completa: la aplicación está dominada por tarjetas, lo contrario de lo pedido.

### Seguimiento del progreso (sección N) [H]

| Aspecto | Estado |
|---|---|
| Registro de actividades | Sí (`review_events`: tarjeta, acierto, modo, fecha) |
| Progreso por nivel | Parcial: barra por nivel en inicio, basada en cajas |
| Progreso por unidad o lección | No existe (no hay unidades ni lecciones) |
| Habilidades individuales | No |
| Historial de errores | Parcial: «más difíciles» por porcentaje de aciertos; no registra qué error se cometió |
| Retención | Implícita en la caja; no se mide |
| Dominio demostrado | No confiable (E1, E2) |
| Persistencia | Sí, en Postgres (código; ejecución no verificada) |
| Retomar donde quedó | No dentro de una sesión: si sale a la mitad, pierde la posición (las respuestas ya calificadas sí se guardan) |

**Conclusión:** el progreso hoy representa **actividad realizada**, no aprendizaje demostrado. [I]

## 14. Evaluación del tutor de IA

**No existe.** No hay código, dependencia, proveedor, claves ni endpoint de IA. [H]

Ninguno de los puntos L1–L15 aplica todavía. Para que un tutor cumpla la Tarjeta 00 («conoce el nivel, el currículo, los prerrequisitos, el vocabulario aprendido, los errores recurrentes y el dominio demostrado»), hoy **falta todo lo que necesitaría conocer**:

- No hay nivel del estudiante.
- No hay currículo con conceptos enseñados ni prerrequisitos.
- El dominio no es confiable.
- No se registran los errores concretos, solo acierto o fallo.

[I] Si se construyera un tutor ahora, solo podría apoyarse en una lista de tarjetas vistas. Tendría alto riesgo de introducir contenido fuera de nivel o de inventar reglas. Por eso el tutor depende del currículo, del dominio por evidencia y del registro de errores (sección 25).

### Audio y pronunciación (sección M) [H]

| Aspecto | Estado |
|---|---|
| Proveedor y reproducción de audio | No existe |
| Audio generado dinámicamente | No existe |
| Velocidad y repetición de fragmentos | No existe |
| Reconocimiento de voz | No existe |
| Evaluación de pronunciación | No existe |
| Pronunciación mexicana | Solo por escrito (`say`); las guías ya siguen reglas mexicanas (PR #5) |
| Funcionalidad solo visual | Instrucciones «Dilo en voz alta» sin micrófono (sección 8) |

### Journal (sección P)

**No existe** ninguno de los 10 puntos: creación, edición, almacenamiento, historial, privacidad, correcciones, retroalimentación, integración, evolución, personalización. [H]

### Preferencias y configuración (sección Q)

**No existe una página de configuración.** [H]

- El tamaño de sesión es fijo: 12 tarjetas (`SESSION_SIZE`).
- La interfaz solo está en inglés, con rótulos sueltos en español.
- No hay preferencias de audio, notificaciones, metas, tú o usted, ni gestión de cuenta.
- La única acción disponible es «Reset progress», que pide confirmación.

## 15. Evaluación de la experiencia visual

### Navegación (sección E) [H]

| Esperado (Tarjeta 01) | Existente |
|---|---|
| **Explore** | «Mazos» (`/`): biblioteca de mazos, no un espacio para explorar lecciones |
| **Journal** | No existe |
| **Me** | «Progreso» (`/progreso`) más el botón de cuenta (diálogo, sin página de perfil) |

- **Rutas:** solo 3. No hay rutas incompletas ni enlaces rotos (todos los `Link` apuntan a `/`, `/progreso` o `/estudiar/$deckSlug`).
- La ruta `/progreso` falla con 500 si la base no responde (E4).
- No hay pantallas inaccesibles.
- En móvil la cabecera cabe (Sobremesa, Mazos, Progreso, cuenta) sin desbordarse.

*No se proponen cambios de navegación en esta auditoría; solo se documenta la diferencia.*

### Sistema visual (sección F)

| Aspecto | Estado |
|---|---|
| Paleta | Crema (`#f4ece0`), beige (`#e7d9c4`), terracota (`#bf4f39`), café oscuro (`#241c15`), oliva (`#64743d`), azulejo (`#2f5d78`), dorado (`#c98b1c`), ciruela, verde mar, arcilla. **Coincide en gran parte** con la identidad. Falta un verde salvia y un azul grisáceo como tales; el «olive» y el «azulejo» son más saturados. [H] |
| Pantalla de estudio | Casi negra (`#17130f`). Addie decidió pasarla a la paleta cálida de papel. **Pendiente.** [H] |
| Tipografía | Fraunces (títulos), Instrument Sans (texto), Spline Sans Mono (rótulos). Coherente. [H] |
| Ilustraciones | **Ninguna.** Solo un patrón de azulejo en SVG. Addie decidió que las ilustraciones tipo cuento se generarán. [H] |
| Iconografía | Mínima: flechas y un ícono de cuenta. Coherente. [O] |
| Estados de carga | Esqueleto en estudio (`StudyPending`); inicio y progreso sin estado de carga propio. [H] |
| Estados vacíos | Buenos: «Nothing due here», «Nothing recorded yet», búsqueda sin resultados. [H] |
| Mensajes de error | Bueno al guardar una respuesta (`role="alert"`); malo en errores de ruta (E4). [H] |
| Retroalimentación visual | Correcto o incorrecto con color y texto; barra de progreso de la sesión. [H] |
| Jerarquía | Inicio largo: héroe, banda de estadísticas, mazo destacado, filtros, búsqueda, 5 niveles y una sección explicativa. Roza la advertencia «demasiadas tarjetas en una pantalla». [O] |

### Accesibilidad (sección S) [H]

| Aspecto | Hallazgo |
|---|---|
| Contraste | `ink-faint #9d8b79` sobre papel: **2.8:1** (falla AA, 4.5:1). Se usa en muchos rótulos. Dorado sobre papel: 2.5:1. Texto `paper/35–40` sobre fondo nocturno: **2.9–3.5:1** (falla AA), usado en pistas del estudio. `ink-soft` (5.6:1) y la terracota (4.1:1, válida solo para texto grande) son las mejores opciones. |
| Tamaño de texto | Rótulos en 0.6–0.7 rem en mayúsculas; pequeños para lectura cómoda. |
| Teclado | Bueno: atajos 1–4, espacio y Enter, foco visible terracota. |
| Lectores de pantalla | `lang="en"` en todo el documento y el español nunca se marca `lang="es"`: se lee con voz inglesa. El reverso de la tarjeta es legible antes de voltearla. Las páginas de estudio no tienen `<h1>`. El resultado de cada respuesta no se anuncia. El calendario de actividad no tiene alternativa textual. |
| Etiquetas | Buenas: 0 botones sin nombre accesible en las páginas probadas. |
| Subtítulos y transcripciones | No aplica (no hay audio). |
| Movimiento | Respeta `prefers-reduced-motion`. |

## 16. Evaluación de la experiencia móvil

[H] Probado a 375 × 800 px:

- Sin desplazamiento horizontal.
- La tarjeta, los botones y los filtros se reacomodan en una columna.
- El texto largo se reduce para caber.
- Los botones táctiles son amplios.

Problemas:

- **Rendimiento:** cada página descarga 2.5 MB de JavaScript (767 KB comprimidos) con todo el contenido. En datos móviles lentos, la primera carga es pesada. La compilación lo advierte. [H]
- La primera carga local de inicio tardó unos 3.5 s y la de estudio unos 0.8 s. Son tiempos en local y no representan una red móvil. [O]
- Audio móvil: no aplica (no existe).
- Formularios: el diálogo de acceso se adapta al ancho (`min(92vw, 400px)`). [H]
- Interacción: el volteo de la tarjeta funciona con toque. [H] No se probó en dispositivos físicos. [O]

## 17. Evaluación de seguridad y privacidad

| Punto | Estado |
|---|---|
| Protección de datos | Cookie `httpOnly`, `SameSite=Lax` y `Secure` en producción. El id de estudiante es aleatorio (UUID). [H] |
| Autenticación | El token de Firebase se verifica en el servidor (firma RS256, emisor, audiencia, `auth_time`). [H] |
| Autorización | El dueño de los datos es quien tiene la cookie. Cada consulta filtra por `learner_id`; no hay forma de leer datos de otro estudiante por parámetro. [H] |
| Reglas de acceso a la BD | La BD solo es accesible desde el servidor. No hay acceso directo desde el cliente. [H] |
| Exposición de información sensible | **E4:** los errores muestran SQL al visitante. [H] |
| Gestión de secretos | No hay secretos en el repositorio. La clave web de Firebase es pública por diseño y está en la lista de omisión del escaneo de Netlify. Escaneo de producción: 0 coincidencias. [H] |
| Validación de entradas | `functions.ts` valida mazo, calificación, modo, fecha y tamaño del token. [H] |
| Protección de API | **Sin límite de peticiones.** Cualquiera puede crear filas de estudiante sin límite llamando a `recordReview`. [H] Riesgo de llenar la BD. [R] |
| Encabezados | No hay CSP, `X-Frame-Options` ni `Referrer-Policy` configurados. [H] |
| Integraciones | Firebase (Google) y Google Fonts. Las fuentes revelan la IP del visitante a Google. [O] |
| Journal e IA | No existen. Cuando existan, las entradas del Journal y los datos enviados a un modelo de IA necesitarán reglas de privacidad explícitas. [R] |
| Información del estudiante | Se guarda el correo en `accounts.email`. No hay aviso de privacidad, borrado de cuenta ni exportación de datos. [H] |
| Cuenta en computadora compartida | Al iniciar sesión, el progreso anónimo del navegador se fusiona en la cuenta. En una computadora compartida, el progreso de otra persona podría mezclarse. [R] |

## 18. Riesgos técnicos

| # | Riesgo | Evidencia | Gravedad |
|---|---|---|---|
| T1 | **Todo el contenido viaja al navegador** en cada página | 2.5 MB de JS / 767 KB comprimidos; crecerá con cada lote de contenido [H] | Alta |
| T2 | **Sin pruebas automatizadas** | 0 archivos de prueba, sin CI [H] | Alta |
| T3 | **Errores internos visibles** | E4 [H] | Alta |
| T4 | **Los ids de tarjeta son el único vínculo entre contenido y progreso** | Si se renombra un id, el progreso queda huérfano en silencio (`loadProgressRows` lo filtra) [H] | Alta en cuanto se reorganice el contenido |
| T5 | **Contenido como código** (≈3.5 MB de TypeScript) | Difícil de revisar en PRs; mezclarle metadatos curriculares lo hará más pesado [O] | Media |
| T6 | **Sin límite de peticiones** | Sección 17 [H] | Media |
| T7 | **Fecha UTC frente a fecha local** | E6 [H] | Media |
| T8 | **Fusión de cuentas sin pruebas** | Lógica SQL compleja sin cobertura (`mergeLearner`) [H] | Media |
| T9 | **Vulnerabilidades transitivas** en `@grpc/grpc-js` vía `firebase` | `npm audit` [H] | Baja (código no usado en el navegador) [I] |
| T10 | **El desarrollo local necesita migrar la base a mano** | `/progreso` da 500 sin migrar; se confunde con un fallo real [H] | Baja |
| T11 | **Archivo de compilación versionado** | `dist/client/favicon.ico` [H] | Baja |
| T12 | **Pérdida de datos por reinicio** | «Reset progress» borra todo de forma permanente, con confirmación de un paso [H] | Baja (es intencional) |

Escalabilidad: Postgres con índices en `(learner_id, due_at)` y `(learner_id, reviewed_on)`. [H] `getHomeData` carga todas las filas de progreso del estudiante en cada visita; con miles de tarjetas vistas por estudiante crecerá linealmente. [R]

## 19. Deficiencias educativas

| Deficiencia | Evidencia |
|---|---|
| Contenido sin secuencia lógica | No hay orden ni prerrequisitos; mazos duplicados de saludos en el mismo nivel [H] |
| Falta de fundamentos | No hay alfabeto, sonidos, sílabas ni acento (Pre-A1) [H] |
| Prerrequisitos ausentes | Pretérito y subjuntivo usados en Primer paso; tiempos verbales intermedios y avanzados sin lección [H] |
| Exceso de reconocimiento | 100 % de las actividades son de reconocimiento español → inglés [H] |
| Evaluación sin producción independiente | No hay ninguna actividad de producción verificable [H] |
| Falta de práctica contextual | No hay textos, diálogos interactivos ni escenarios [H] |
| Retención a largo plazo | Hay espaciado, pero inflable y medido con una sola caja [H] |
| Contenido poco natural | Bajo: los ejemplos son naturales (muestreo) [O] |
| Uso incorrecto del español mexicano | Españolismos en los mazos originales (E8). La pronunciación de la *v* (E5) ya se corrigió [H] |
| Vocabulario antes de construcción | Invertido en Primer paso [H] |
| Desarrollo continuo del vocabulario | **Sí se cumple:** el vocabulario crece en todos los niveles (Segundo paso 563 sustantivos, Tercero 860, Cuarto 482, Profesional 611) [H] |

## 20. Inconsistencias visuales

1. La **pantalla de estudio es oscura** y el resto es crema. Rompe la cohesión; ya hay una decisión de cambiarla. [H]
2. **Mezcla de idiomas sin regla:** *Racha*, *Dominadas*, *Sin ver*, *Nivel 01* junto a «Show all», «Missed it» y «Clean sweep». [H]
3. **Contraste insuficiente** en rótulos secundarios (sección 15). [H]
4. **Sin ilustraciones:** la identidad de «mundos ilustrados acogedores» no está presente. [H]
5. **Estados de error distintos:** amable en el guardado, técnico en las rutas. [H]
6. **Estados de carga desiguales:** esqueleto solo en estudio. [H]
7. Componentes visuales coherentes entre pantallas: misma tarjeta, botones redondeados, rótulos tipo «eyebrow». No se encontraron componentes duplicados para la misma función. [H]

## 21. Sistemas duplicados

| Posible duplicado | Valoración |
|---|---|
| `saludos` y `basico-saludos` en Primer paso | **Accidental.** Dos mazos de saludos en el mismo nivel, con orden poco lógico. Conviene unificarlos en el currículo, conservando los ids. |
| `ProgressBar` y `Pips` | **Obsoleto.** `Pips` ya no se usa. |
| Mazos de registro tú/usted | **Necesario.** Duplican oraciones a propósito para practicar el registro. |
| Mazo de contraste España–México | **Necesario.** Repite palabras para compararlas. |
| Campo `en` con dos significados (traducción o respuesta del ejercicio) | **Potencialmente problemático.** En gramática, la opción múltiple muestra «respuestas», no traducciones. Funciona, pero complica un modelo de actividades futuro. |
| Caja Leitner usada a la vez para programar repasos y como «dominio» | **Problemático.** Es la raíz de E1 y E2. Deben separarse la fuerza de repaso y el dominio demostrado. |
| Fecha local (rachas) y fecha del servidor (actividad) | **Accidental**, causa E6. |

No hay sistemas de estado, servicios ni almacenes de datos duplicados. [H]

## 22. Comparación con TARJETA 00

| Principio | Estado | Evidencia |
|---|---|---|
| Español mexicano como variante principal | **Parcial (mayormente cumplido)** | Contenido mexicano con notas regionales; guías de pronunciación corregidas (PR #5); E8 pendiente |
| Currículo completo Pre-A1 → C2 | **No cumplido** | Sección 12 |
| Enseñanza progresiva | **No cumplido** | Sin orden ni lecciones |
| Respeto a prerrequisitos | **No cumplido** | Pretérito y subjuntivo antes de enseñarse |
| Desarrollo continuo del vocabulario | **Cumplido** | Sección 19 |
| Separación entre comprensión y producción | **No cumplido** | Una sola caja, sin producción |
| Dominio basado en evidencia real | **Contradice** | E1, E2 |
| Tutor de IA alineado con el currículo | **No implementado** | Sección 14 |
| Repaso mediante actividades variadas | **No cumplido** | Solo tarjetas |
| Experiencia flexible y sin presión | **Parcial** | Sesiones cortas, sin notificaciones; racha que castiga |
| Rachas que se pausan | **Contradice** (decidido, pendiente de implementar) | E3 |
| Opción múltiple sin otorgar dominio | **Contradice** (decidido, pendiente) | E2 |
| Interfaz cálida, sencilla y accesible | **Parcial** | Paleta cálida; estudio oscuro, sin ilustraciones, contraste bajo |
| Un siguiente paso recomendado | **Parcial** | Un mazo destacado, sin currículo |
| Pausar y retomar | **Parcial** | Las respuestas se guardan; la posición en la sesión no |
| Sesiones cortas y largas | **No cumplido** | 12 tarjetas fijas |
| Audio nativo o de alta calidad | **No implementado** | — |
| Explicaciones claras y corrección que explica el porqué | **Parcial** | Notas en tarjetas y gramática; la opción múltiple no explica el error |
| Contenido separado de la interfaz | **Cumplido** | `src/lib/decks*` |
| No inventar resultados de pruebas | **Cumplido** en el trabajo reciente | — |
| Documentación del proyecto actualizada | **Parcial** | Tarjeta 00, conciliación y `SOBREMESA_PROJECT_STATUS.md` ya están en el repo; el README sigue desactualizado |

**Decisiones técnicas que podrían dificultar el desarrollo futuro:**
- Un modelo de datos con «tarjeta + caja» como única unidad de progreso.
- Todo el contenido incluido en el cliente.
- Contenido en TypeScript sin metadatos curriculares.
[I]

**Inconsistencias entre documentos y código:**
- El README describe «siete mazos».
- El pie de página dice que el progreso solo se guarda en el navegador.
- La auditoría anterior lista decisiones que todavía no están en el código. Esto es correcto: son decisiones, no implementación.
[H]

## 23. Comparación con Master Product Blueprint

**No fue posible realizar esta comparación.** El documento «SOBREMESA — Master Product Blueprint» y los blueprints especializados **no existen** en el repositorio, en la carpeta compartida del proyecto ni en las instrucciones del proyecto al momento de esta auditoría. `docs/TARJETA_00_RECONCILIATION.md` lo confirma («Not written yet», con un esquema propuesto en espera de aprobación). [H]

No se inventa su contenido. Cuando exista, esta sección deberá completarse comparando cada requisito con las secciones 6 a 22.

Mientras tanto, las referencias de visión disponibles son la Tarjeta 00 (`docs/TARJETA_00.md`), las recomendaciones propuestas en `docs/TARJETA_00_RECONCILIATION.md`, las reglas permanentes del proyecto y las decisiones de Addie del 24/11/2026:
- Sobremesa no debe ser una aplicación de tarjetas.
- El dominio se basa en evidencia de varias actividades.
- La racha se pausa.
- La opción múltiple no otorga dominio.
- La pantalla de estudio usa la paleta cálida.
- Los mazos de palabras siguen disponibles.
- Las ilustraciones se generarán.

## 24. Mejoras recomendadas

Resumen; el detalle por prioridad está en la sección 26.

1. **Corregir lo que hoy exagera el aprendizaje:**
   - Las repeticiones no suben de caja.
   - La opción múltiple no otorga dominio.
   - Separar «fuerza de repaso» de «dominio».
2. **Errores amables** en todas las rutas, con el detalle técnico solo en los registros.
3. **Racha que se pausa** y sesiones de distinta duración.
4. **Cargar el contenido por partes desde el servidor**, no todo en el cliente.
5. **Pruebas automatizadas** de servidor, programación de repasos, rachas y fusión de cuentas, más pruebas de punta a punta con una base desechable. CI en cada PR.
6. **Pasada de español mexicano** en los mazos originales, conservando ids. La corrección de pronunciación ya está integrada (PR #5); falta ejecutar su verificación en CI.
7. **Modelo curricular:** unidades, lecciones, actividades, nivel MCER, objetivos y prerrequisitos. Los mazos actuales pasan a ser el banco de vocabulario.
8. **Dominio por evidencia:** registro por concepto y tipo de actividad, con éxito repetido y espaciado.
9. **Reproductor de lecciones** y camino guiado; los mazos siguen disponibles en un área secundaria de repaso.
10. **Actividades nuevas**, una a la vez: pronunciación y alfabetización con audio, producción y escritura, comprensión auditiva, gramática A2–B2, lectura graduada, habla, conversaciones y escenarios, evaluaciones y ubicación.
11. **Tutor de IA** anclado al currículo y a la evidencia, luego **Journal**, y **configuración y privacidad**.
12. **Identidad visual:** pantalla de estudio cálida, contraste AA, ilustraciones generadas tipo cuento, `lang="es"`.

## 25. Dependencias entre funcionalidades

```
P0  Dominio honesto · Errores amables · Racha que se pausa · Rate limit
        │
P1  Pruebas + CI ──► Carga de contenido en servidor ──► Modelo curricular ──► Dominio por evidencia
        │                                                     │
        │                         Contenido mexicano (paralelo; pronunciación ya corregida)
        ▼                                                     ▼
P2  Reproductor de lecciones + camino guiado ──► Pronunciación y audio ──► Comprensión auditiva · Habla
                                          ├──► Producción y escritura ──► Gramática A2–B2 ──► Conversaciones
                                          ├──► Lectura graduada
                                          └──► Evaluaciones y ubicación
P3  Tutor de IA (necesita currículo, evidencia, errores, conversaciones) · Journal (necesita escritura) · Configuración y privacidad
P4  Paleta cálida en estudio, contraste, ilustraciones, accesibilidad fina, texto y README
```

Regla aplicada: no construir una función antes que aquello de lo que depende (Tarjeta 00, «no avanzar con una dependencia incompleta»).

## 26. Hoja de ruta priorizada

Cada punto se entrega como un PR independiente. La prioridad refleja importancia, no facilidad.

### P0 — Crítico

**P0-1. Dominio honesto**
- **Problema:** E1 y E2. Se puede «dominar» en minutos, y la opción múltiple cuenta como dominio.
- **Por qué importa:** el progreso mostrado es falso; contradice dos decisiones de Addie y la Tarjeta 00.
- **Dependencias:** ninguna.
- **Qué hacer:**
  - Las repeticiones y la pasada extra se registran como práctica sin mover de caja.
  - La opción múltiple nunca otorga *Dominado*.
  - Exigir éxitos repetidos en días distintos.
  - Mostrar «fuerza de repaso» en lugar de «dominio» hasta que exista P1-4.
- **Antes:** nada.
- **Verificación:** pruebas unitarias de `nextBox` y de la sesión; prueba de punta a punta que repita una sesión y compruebe que la caja no sube.

**P0-2. Errores amables**
- **Problema:** E4, SQL visible.
- **Por qué importa:** expone detalles internos y confunde al estudiante.
- **Dependencias:** ninguna.
- **Qué hacer:** `errorComponent` en la raíz y en cada ruta, con mensaje claro y opción de reintentar; registrar el detalle solo en el servidor.
- **Antes:** nada.
- **Verificación:** forzar un fallo de BD en pruebas y comprobar que no aparece SQL en el HTML.

**P0-3. Racha que se pausa**
- **Problema:** E3.
- **Por qué importa:** castiga días perdidos; contradice la decisión de Addie.
- **Dependencias:** ninguna.
- **Qué hacer:** la racha se conserva tras días sin estudio; mensajes sin culpa; corregir también la fecha UTC del calendario (E6).
- **Antes:** nada.
- **Verificación:** pruebas con fechas simuladas (día siguiente, 3 días, 30 días) y cambio de zona horaria.

**P0-4. Límite de peticiones y encabezados de seguridad**
- **Problema:** escritura ilimitada y sin CSP.
- **Por qué importa:** abuso de la BD y endurecimiento básico.
- **Dependencias:** ninguna.
- **Qué hacer:** límite por IP o cookie en `recordReview` y `signIn`; encabezados básicos en `netlify.toml`.
- **Antes:** nada.
- **Verificación:** prueba que supere el límite; revisión de encabezados en la vista previa.

**P0-5. Aviso visible si falla la vinculación de la cuenta**
- **Problema:** E7.
- **Por qué importa:** pérdida silenciosa de progreso en la cuenta.
- **Dependencias:** ninguna.
- **Qué hacer:** mostrar el error y permitir reintentar.
- **Antes:** nada.
- **Verificación:** prueba simulando el fallo de `signIn`.

*Estado: las correcciones de la Fase 1 están en marcha en otro hilo. Esta auditoría las considera **pendientes** hasta que lleguen a `main`.*

### P1 — Fundamentos

**P1-1. Pruebas automatizadas y CI**
- **Problema:** T2.
- **Por qué importa:** nada de lo anterior se puede verificar con seguridad.
- **Dependencias:** P0 (para fijar el comportamiento correcto).
- **Qué hacer:**
  - Pruebas unitarias: programación de repasos, rachas, cola de sesión.
  - Pruebas de integración con Postgres desechable: guardar respuesta, progreso, fusión de cuentas.
  - Pruebas de punta a punta con Playwright a 375 y 1280 px.
  - Una prueba que congele los ids de tarjeta existentes.
  - CI con typecheck, build y pruebas en cada PR.
- **Antes:** P0.
- **Verificación:** CI en verde en un PR; una prueba que falla a propósito y bloquea el PR.

**P1-2. Cargar contenido desde el servidor por partes**
- **Problema:** T1.
- **Por qué importa:** rendimiento móvil; base para lecciones que solo piden lo que usan.
- **Dependencias:** P1-1.
- **Qué hacer:** el inicio recibe solo títulos y resúmenes; la sesión recibe solo las tarjetas de la cola.
- **Antes:** P1-1.
- **Verificación:** tamaño del paquete inicial (meta: menos de 300 KB comprimidos); Lighthouse móvil; pruebas de punta a punta sin cambios.

**P1-3. Contenido mexicano**
- **Problema:** E8. (E5, pronunciación, ya se resolvió en el PR #5.)
- **Por qué importa:** precisión lingüística.
- **Dependencias:** ninguna (en paralelo).
- **Qué hacer:**
  - Corregir *billete*, *almuerzo*, *ascensor* y los ejemplos españoles, conservando los ids.
  - Ejecutar `scripts/check-pronunciation.mjs` en CI (P1-1) para que las guías no vuelvan a desviarse.
- **Antes:** nada.
- **Verificación:** revisión por muestreo; el script de pronunciación en verde en cada PR.

**P1-4. Modelo curricular**
- **Problema:** no hay currículo.
- **Por qué importa:** todo lo educativo depende de él.
- **Dependencias:** P1-1, P1-2.
- **Qué hacer:**
  - Definir unidades → lecciones → actividades, con nivel MCER, objetivo, prerrequisitos y conceptos (vocabulario, gramática, sonidos).
  - Mapear los mazos actuales como banco.
  - Reordenar Primer paso: vocabulario antes que patrones.
  - Pre-A1 explícito.
  - Solo datos; sin pantallas nuevas.
- **Antes:** P1-1, P1-2.
- **Verificación:** una prueba que compruebe que ningún concepto se usa antes de su lección prerrequisito.

**P1-5. Dominio por evidencia**
- **Problema:** una sola caja por tarjeta.
- **Por qué importa:** separar reconocimiento de producción; dominio real.
- **Dependencias:** P1-4.
- **Qué hacer:**
  - Nuevas tablas (migración solo aditiva) con evidencia por concepto y tipo de actividad.
  - Dominio = éxitos repetidos y espaciados en al menos dos tipos «fuertes», al menos uno de producción.
  - La caja actual se conserva como fuerza de repaso.
- **Antes:** P1-4.
- **Verificación:** pruebas de las reglas de dominio con historiales simulados.

### P2 — Funcionalidad principal

**P2-1. Reproductor de lecciones y camino guiado**
- **Qué hacer:**
  - Explicación → vocabulario visual en contexto → práctica guiada → comprobación breve → aplicación.
  - El siguiente paso es la siguiente lección, con repaso intercalado.
  - Los mazos de palabras siguen abiertos en un área secundaria (decisión de Addie).
  - Retomar la lección donde quedó.
- **Depende de:** P1-4, P1-5.
- **Verificación:** prueba de punta a punta de una lección completa, pausa y reanudación.

**P2-2. Pronunciación y alfabetización, con audio**
- **Qué hacer:** letras, sonidos, sílabas y acento; audio de calidad en español mexicano, con velocidad lenta y repetición.
- **Depende de:** P2-1.
- **Verificación:** cada elemento de lección tiene audio; reproducción probada en móvil.

**P2-3. Producción y escritura**
- **Qué hacer:** recuerdo escrito con tolerancia a acentos, ordenar palabras, construir oraciones, traducir al español, escribir oraciones propias.
- **Depende de:** P2-1.
- **Verificación:** pruebas del corrector (acentos, mayúsculas, variantes regionales válidas aceptadas).

**P2-4. Comprensión auditiva**
- **Depende de:** P2-2.

**P2-5. Gramática A2 → B2**
- **Qué hacer:** pretérito, imperfecto, futuro, condicional, subjuntivo, imperativo, pronombres de objeto, reflexivos, por/para, cada uno construido sobre los anteriores.
- **Depende de:** P1-4, P2-3.

**P2-6. Lectura graduada**
- **Qué hacer:** textos breves que reutilizan vocabulario conocido.
- **Depende de:** P2-1.

**P2-7. Habla**
- **Qué hacer:** escuchar, grabar y comparar primero; reconocimiento de voz después.
- **Depende de:** P2-2.

**P2-8. Conversaciones y escenarios**
- **Qué hacer:** situaciones mexicanas guionizadas (café, mercado, médico, llamada de trabajo).
- **Depende de:** P2-3, P2-4.

**P2-9. Evaluaciones de unidad y prueba de ubicación**
- **Depende de:** P2-3 a P2-6.

### P3 — Expansión

**P3-1. Tutor de IA**
- **Qué hacer:** compañero de conversación (y después retroalimentación del Journal), anclado al currículo, al nivel, a la evidencia y a los errores recurrentes. Nunca sustituye las lecciones. Con control de costos y revisión de exactitud lingüística.
- **Depende de:** P1-4, P1-5, P2-8. Sigue el orden ya registrado (audio → tutor → Journal), pero solo después del modelo curricular y de evidencia, como recomienda `docs/TARJETA_00_RECONCILIATION.md` (C4).
- **Verificación:** conjunto de evaluación con errores típicos y comprobación de que no introduce contenido fuera de nivel.

**P3-2. Journal**
- **Qué hacer:** entradas privadas con sugerencias ligadas a la lección actual; historial; retroalimentación opcional.
- **Depende de:** P2-3 (escritura), P3-3 (privacidad). La retroalimentación del Journal con IA usa el tutor (P3-1).

**P3-3. Configuración y privacidad**
- **Qué hacer:** perfil, tú/usted, duración de sesión, audio, metas, idioma de interfaz; borrar cuenta, exportar datos, aviso de privacidad.
- **Depende de:** P0-3, P2-2.

**P3-4. Niveles C1–C2**
- **Depende de:** P2 completo.

### P4 — Refinamiento

**P4-1. Paleta cálida en la pantalla de estudio** (decisión de Addie)
- Puede adelantarse, porque es pequeño e independiente.

**P4-2. Contraste AA en rótulos secundarios**
- Rótulos más grandes y `lang="es"` en todo el español.
- Ocultar el reverso de la tarjeta a lectores de pantalla.
- `<h1>` en las páginas de estudio y anuncio de resultados.

**P4-3. Ilustraciones generadas tipo cuento** (decisión de Addie)
- Empezar por el reproductor de lecciones y el vocabulario visual (en realidad se necesitan desde P2-1).

**P4-4. Texto y documentación**
- Pie de página, README, regla de idioma de la interfaz, eliminar `Pips` y `decksForLevel` sin uso, quitar `dist/client/favicon.ico` del repositorio.

**P4-5. Actualizar `firebase`** para resolver las alertas transitivas de `npm audit`.

## 27. Limitaciones de la auditoría

1. **Base de datos local sin migrar.** No se pudo ejecutar el guardado de respuestas, la página de progreso con datos ni la fusión de cuentas. Están clasificadas como **No verificadas** en ejecución y evaluadas solo por el código. Para verificarlas hace falta una base desechable (P1-1).
2. **Sin cuentas reales.** No se probaron el registro, el acceso, la recuperación de contraseña ni el cierre de sesión con Firebase.
3. **Producción no accesible** desde el entorno de auditoría. Se consultó el estado del despliegue en Netlify (solo lectura), pero no el comportamiento del sitio en vivo.
4. **Sin dispositivos físicos ni lectores de pantalla reales.** La experiencia móvil se probó con emulación de 375 px.
5. **Contenido revisado por muestreo y patrones.** No se leyeron una por una las 6,697 tarjetas; puede haber errores lingüísticos no detectados.
6. **Master Product Blueprint inexistente** (sección 23).
7. **Trabajo en curso no evaluado como terminado:** las correcciones de la Fase 1 se tratan como pendientes hasta que lleguen a `main`. La corrección de pronunciación (PR #5) sí está integrada y se verificó con su script.
8. **Tiempos de carga** medidos en local; no representan una red móvil real.

---

**No se ha implementado ninguna mejora de esta hoja de ruta como parte de esta tarea.** Primero comprender. Después planificar. Finalmente implementar.
