# Sobremesa — Estándar de pronunciación

**Tarjeta 07 · Documento de Nivel 3 (estándar editorial y lingüístico)**
**Fecha:** 13 de diciembre de 2026
**Estado:** Fase 2 de la Tarjeta 07, para revisión de Addie. Se aplica a todo contenido nuevo o corregido de pronunciación, lectoescritura, guías `say`, audio y ejercicios.
**Se coordina con:** [`SOBREMESA_CURRICULO_DE_PRONUNCIACION.md`](SOBREMESA_CURRICULO_DE_PRONUNCIACION.md), `SOBREMESA_ESTANDAR_DE_VOCABULARIO.md` §8–9 (Tarjeta 06), `SOBREMESA_BLUEPRINT_DE_AUDIO.md` y `SOBREMESA_PASE_ESPANOL_MEXICANO.md`.

## Cómo usar este estándar

Lo usa cualquier persona o IA que escriba, corrija o revise contenido de pronunciación. Cada regla dice **qué** se exige y, cuando existe, **qué comprobación automática** la vigila (sección 7). Si una regla choca con un documento superior, se nombra el conflicto antes de cambiar nada (Tarjeta 00 §13).

## 1. Referencia: español mexicano

1. **Base:** español mexicano general; para el audio, el centro de México (`mx-centro`). Etiqueta en datos: `variety` (lista cerrada en `src/lib/vocabulary/types.ts`).
2. **Rasgos de referencia** que todo contenido respeta: cinco vocales plenas; seseo; yeísmo; *b = v*; *h* muda; /x/ velar suave para *j, ge, gi*; *tl* en la misma sílaba; *x* según la palabra; *r* simple / *rr* múltiple; *d, b, g* suaves entre vocales.
3. **Rasgos que no se presentan como universales:** *¿mande?*, *-ito* afectivo, entonación del centro, *ch* [ʃ] del norte, *s* aspirada de costas, *n* final de Yucatán. Se etiquetan con su región.
4. **Fuera de México** (España, Caribe, Río de la Plata, Andes): se nombran como variedades, nunca como error ni como «el español correcto».
5. **Variación individual:** dentro de México no todas las personas pronuncian igual. Las explicaciones dicen «usually», «in most of Mexico», nunca «always» si hay variación conocida.

## 2. Explicaciones en inglés

Cada explicación de un sonido sigue este orden (Tarjeta 07 §1):

1. Cómo se produce (una frase).
2. Lengua, labios o garganta, solo si ayuda.
3. Comparación con el inglés **solo si es fiable** (lista de la sección 4).
4. Aviso cuando no hay equivalente exacto: «English has no exact match».
5. Dos o tres ejemplos en español, de vocabulario del curso.
6. El error típico de angloparlantes (id EP-xx del currículo §6).
7. Una actividad (escuchar, comparar, grabarse o escribir).

**Estilo:** frases cortas, sin jerga. Términos técnicos solo cuando se enseñan (*sílaba tónica* desde U04.L05; *diptongo* desde U04.L03). Español en cursiva con la marca `*…*` (se muestra con `lang="es"`). Nada de «easy», «just», «obviously»; nada que avergüence.

## 3. Guías de pronunciación para principiantes (`say`)

Las reglas de respelling ya en vigor (verificadas por `scripts/check-pronunciation.mjs`, 0 problemas el 13/12/2026):

- Sílabas separadas con guion; la tónica en MAYÚSCULAS: *mañana* «mah-NYAH-nah».
- Vocales: **ah, eh, ee, oh, oo**; nunca una vocal suelta (*a, e, o*) que el inglés leería de otro modo.
- Deslizamientos: **y, w**. Diptongos: **ay** (*seis* «SAYS»), **eye** (*hay* «EYE»), **oy**, **ow** (*auto*), **ehw** (*Europa*).
- *b* y *v* → **b**. *j, ge, gi* → **h**. *ll, y* → **y**. *z, ce, ci* → **s**. *ñ* → **ny**. *rr* y *r* fuerte → **rr**. *-ción* → **SYOHN**. *x* de *México, Oaxaca* → **h**. *tl* en una sílaba (*ah-tleh-TEES-moh*).
- **Advertencia obligatoria** la primera vez que un estudiante ve guías (ya en U01): the respelling is a guide, not a sound: «eh» and «oh» are said **without** the glide English adds.
- Una guía nunca contiene *v*, *th*, *z* ni *j* (comprobación).

## 4. Equivalencias prohibidas y fiables

| Prohibido (enseña algo incorrecto) | Por qué | Usar en su lugar |
|---|---|---|
| «Spanish *v* like English *v*» | No hay *v* labiodental en el español mexicano general | «*v* sounds exactly like *b*» |
| «*e* like in *day*», «*o* like in *go*» | Son diptongos en inglés | «*e* as in *bet* but held steady», «*o* with rounded lips, no *w* at the end» |
| «*ll* like *l-l*» / «*ll* like *lli* in *million*» | En México *ll* = *y* | «like *y* in *yes*» |
| «*j* like English *j*» | /x/ no es [dʒ] | «a breathy sound at the back of the mouth, softer than Scottish *loch*» |
| «*z* like English *z*» | En México *z* = /s/ sorda | «like *s*» |
| «*h* like English *h*» | Muda | «silent» |
| «*r* like English *r*» | Retrofleja/aproximante | «a quick tap, like *tt* in American *butter*» |
| «*d* always like *th* in *the*» | Solo entre vocales se acerca | «tongue on the back of the top teeth; softer between vowels» |
| *casa/caza* (u otro homófono) como contraste de sonido | Se oyen igual en México | Ejercicio de ortografía en contexto |
| «Spaniards pronounce it correctly» / «the Mexican accent» como desviación | Jerarquía falsa | «In Spain…, in Mexico…: both are correct» |

**Fiables** (se pueden usar): *ñ* ≈ *ny* de *canyon*; *r* simple ≈ *tt/dd* de *butter/ladder* en inglés americano; *i* ≈ vocal de *ski* sin alargar; *u* ≈ vocal de *food* sin deslizar; *ch* = *ch* de *church*; *p, t, k* sin el soplo de *pin, tin, kin* (≈ *spin, sting, skin*).

## 5. Símbolos fonéticos (AFI)

- **No** se exige AFI al principiante. Las guías `say` y las descripciones son la vía principal.
- El AFI aparece solo (a) en el campo `ipa` del vocabulario cuando ayuda, (b) como etiqueta opcional en el Taller («[β]: lips almost touching») y (c) en documentos internos.
- Convenciones: barras para fonemas (/b/), corchetes para realizaciones ([β]); acento primario ˈ antes de la sílaba; símbolos de Hualde (2005): [ɾ] simple, [r] múltiple, [ʝ] *y/ll*, [x] *j*, [β ð ɣ] aproximantes, [ɲ] *ñ*, [tʃ] *ch*.

## 6. Criterios de inteligibilidad

La meta es que un oyente mexicano entienda sin esfuerzo, no imitar un acento.

| Rasgo | Afecta la comprensión (se trabaja y se marca) | No la afecta (no se penaliza) |
|---|---|---|
| Vocales | Cambiar una vocal por otra (*peso → piso*); reducirlas a «uh» | Ligera diferencia de timbre |
| Tónica | Sílaba fuerte en otro lugar (*papa/papá*, *término/terminó*) | — |
| *r/rr* | Un toque donde va *rr* en pares (*perro → pero*) | Una *rr* aproximada que se entiende; *r* final asibilada |
| *n/ñ* | *año → ano* | — |
| *b/v, d, g* | — | Oclusiva donde iría aproximante |
| *h* | — (rara vez cambia la palabra) | Se corrige con amabilidad |
| Aspiración *p, t, k* | — | Leve |
| Ritmo y enlace | Pausas que parten palabras o hacen irreconocible la frase | Ritmo «extranjero» comprensible |

Hasta validar la comprobación de voz (M6), estos criterios se usan en la **autoevaluación** y en los criterios orales definidos en las lecciones; nunca para dar dominio.

## 7. Control de calidad lingüística

| Riesgo (Tarjeta 07 §11) | Mecanismo | Estado |
|---|---|---|
| Guías fonéticas engañosas | `scripts/check-pronunciation.mjs` (vocales, *v*, *j*, *ll*, *z*, *th*) | Existe |
| *v* labiodental en explicaciones | Prueba que busca frases prohibidas de §4 en el texto de lecciones y del Taller | Se añade (Fase 4) |
| Pares mínimos que no contrastan en MX | Prueba: todo ítem de discriminación (tipo B) usa un par de la lista del currículo §5 y nunca un homófono | Se añade (Fase 4) |
| Separaciones silábicas incorrectas | Silabeador de referencia (reglas del currículo §3.6) que verifica cada respuesta de dividir y cada guía | Se añade (Fase 4) |
| Tildes incorrectas | Verificador de reglas de acentuación: la tilde de cada palabra del Taller coincide con lo que la regla predice o la palabra está en la lista de excepciones (diacríticas, hiatos) | Se añade (Fase 4) |
| Ejemplos no mexicanos | `SOBREMESA_PASE_ESPANOL_MEXICANO.md` + revisión [V] | Existe |
| Reglas universales con excepciones | Revisión editorial: palabras «always/never» en explicaciones se justifican | Manual |
| Audios inconsistentes / transcripciones que contradicen el audio | Puerta de revisión del manifiesto (`borrador → revisado`); el texto del clip es la transcripción exacta; cambiar el texto invalida el clip | Existe |
| Respuestas ambiguas | Validador de ejercicios: respuestas aceptadas sin duplicados; en ítems de dividir, una sola división válida o variantes declaradas | Se añade (Fase 4) |
| Feedback que no corresponde al error | Cada `wrong[]` lleva etiqueta; prueba de que la etiqueta existe en la tabla de errores | Se añade (Fase 4) |

**Actualizar sin perder progreso:** los ids de actividades e ítems son permanentes; un cambio de contenido sube `version` (lección) o se registra en el changelog del vocabulario; la evidencia guarda `content_version`.

## 8. Audio: crear y revisar

1. **Voces:** Azure es-MX neural (AU1), varias voces (mujer, hombre, distintas edades cuando existan). Nunca una sola voz para todo. Se muestra la etiqueta de voz sintética que exige Microsoft (AU4).
2. **Etiquetas:** cada clip guarda voz, velocidad (`natural`, `lenta`), variedad y estado.
3. **Velocidad:** la lenta se genera con prosodia natural (SSML), nunca acelerando o ralentizando el archivo hasta deformarlo.
4. **Texto = transcripción:** lo que dice el clip es exactamente su texto; si se necesita otra forma (SSML, respelling), va en `speakText` y no cambia la transcripción.
5. **Revisión humana** antes de servir: pronunciación, tónica, naturalidad, que no haya *v* labiodental ni distinción *s/θ*. Un clip rechazado deja la actividad en su versión escrita.
6. **Sin clip, sin botón:** no se muestra un control de reproducción sin clip revisado. Las actividades que solo existen como escucha no se muestran.
7. **Escuchar antes de leer:** en ejercicios de escucha, la transcripción aparece solo tras responder (o por accesibilidad, a petición, registrada como ayuda).

## 9. Grabaciones del estudiante

- Opcionales, privadas, en el dispositivo; no se suben ni se guardan; se borran al salir.
- Nunca se reproducen fuera de la actividad ni se comparan con «nativos».
- Mensajes amables y específicos; nada de puntuaciones globales.
- Sin micrófono: alternativa de lectura en voz alta con autoevaluación o de escucha y comparación.

## 10. Lista de revisión para contenido nuevo

- [ ] Sigue el orden de explicación (§2) y no usa equivalencias prohibidas (§4).
- [ ] Las guías pasan `check-pronunciation`.
- [ ] Los pares de discriminación están en la lista válida; los homófonos solo como ortografía.
- [ ] La variación regional está etiquetada; ninguna variedad se llama incorrecta.
- [ ] Cada respuesta incorrecta previsible tiene feedback y etiqueta de error.
- [ ] Las palabras de «Lee primero» son nuevas para el estudiante en ese punto del curso.
- [ ] Nada oral cuenta para dominio (M6); nada de opción múltiple tampoco.
- [ ] Ningún control de audio sin clip revisado.
