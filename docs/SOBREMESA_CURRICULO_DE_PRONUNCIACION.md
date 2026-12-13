# Sobremesa — Currículo de pronunciación y lectoescritura

**Tarjeta 07 · Documento de Nivel 3 (sistema de lectoescritura y pronunciación)**
**Fecha:** 13 de diciembre de 2026
**Estado:** Fase 2 de la Tarjeta 07. Propuesta para revisión de Addie; se aplica con las decisiones ya aprobadas (M1/C05-M1, M2, M5, M6, AU1, D1, decisión del 3/12 sobre revisión humana de errores comunes).
**Documentos superiores:** Tarjeta 00, Master Product Blueprint, Tarjeta 02, Tarjeta 04.5.
**Documentos del mismo nivel con los que se coordina:** Tarjeta 03 (metodología), Tarjeta 04 (mapa curricular, códigos F01–F47), Tarjeta 05 (`SOBREMESA_CURRICULO_MAESTRO_A1.md`, que ya detalla las lecciones de Pre-A1 y A1), Tarjeta 06 (`SOBREMESA_ESTANDAR_DE_VOCABULARIO.md`), blueprint de audio (`SOBREMESA_BLUEPRINT_DE_AUDIO.md`) y los currículos A2–C2.
**Documentos hermanos de esta tarjeta:** [`SOBREMESA_ESTANDAR_DE_PRONUNCIACION.md`](SOBREMESA_ESTANDAR_DE_PRONUNCIACION.md) (estándar editorial y lingüístico) y `SOBREMESA_ESPECIFICACION_DE_EJERCICIOS_PRONUNCIACION.md` (Fase 3: tipos de ejercicio y modelo de datos).

## Cómo leer este documento

**Este currículo no es un curso paralelo.** La Tarjeta 07 pide no duplicar lecciones (§9). La auditoría de la Fase 1 encontró que las unidades 1–8 de la tarjeta ya existen como lecciones en vivo (Unidades 1, 2, 4 y 5 del curso PA.1) y que la prosodia de A2 a C2 ya está repartida en los currículos de cada nivel. Por eso este documento hace tres cosas:

1. **Mapea** las 12 unidades de la Tarjeta 07 sobre los conceptos F01–F47 y las lecciones que ya los enseñan (sección 2).
2. **Fija** para cada unidad los objetivos, la explicación lingüística de referencia, los ejemplos, los ejercicios y los criterios de progreso (sección 3). Cuando una lección existente ya lo cumple, se cita; cuando no, se dice qué se añade.
3. **Especifica lo que falta** (sección 4): las lecciones de escucha de la Unidad 3 del curso, una lección con el procedimiento para leer palabras desconocidas, el Taller de sonidos (práctica por patrón en Explore), la producción oral con grabación privada y la base de errores de angloparlantes.

**Marcas** (las de las Tarjetas 03–06): **[D]** decisión de diseño de este documento; **[F]** fundamentado en fuente o decisión aprobada; **[V]** requiere validación de especialista; **[P]** pendiente de Addie.

**Dos "unidades" distintas.** «Unidad 1–12» con mayúscula y el prefijo **T7-** son las unidades de la Tarjeta 07 (T7-U1 … T7-U12). Las lecciones del curso se citan con su id (*U02.L06*).

## Contenido

- [0. Fuentes y relación con lo aprobado](#0-fuentes-y-relación-con-lo-aprobado)
- [1. Principios pedagógicos](#1-principios-pedagógicos)
- [2. Mapa: Tarjeta 07 → conceptos → lecciones](#2-mapa-tarjeta-07--conceptos--lecciones)
- [3. Las 12 unidades](#3-las-12-unidades)
- [4. Lo que se añade](#4-lo-que-se-añade)
- [5. Pares mínimos válidos en español mexicano](#5-pares-mínimos-válidos-en-español-mexicano)
- [6. Dificultades frecuentes de hablantes de inglés](#6-dificultades-frecuentes-de-hablantes-de-inglés)
- [7. Progreso: reconocimiento y producción](#7-progreso-reconocimiento-y-producción)
- [8. Español mexicano y variación](#8-español-mexicano-y-variación)
- [9. Comprobación de saltos pedagógicos](#9-comprobación-de-saltos-pedagógicos)
- [10. Decisiones y pendientes](#10-decisiones-y-pendientes)

---

## 0. Fuentes y relación con lo aprobado

| Asunto | Cómo se resuelve aquí |
|---|---|
| Lecciones de Pre-A1 (Tarjeta 05) | Se conservan tal cual. Sus ids son permanentes (el progreso apunta a ellos). Este documento las cita y solo **añade** |
| Códigos F01–F47 (Tarjeta 04) | Son los conceptos de pronunciación y ortografía en `src/lib/curriculum/concepts.ts`. No se crean códigos nuevos [D]: los patrones más finos (p. ej. «gue/gui») se registran como **subpatrones** de un código existente (sección 7.3 de la especificación) |
| Audio (AU1, en pausa) | Todo se construye listo para audio. Ningún control de reproducción aparece sin un clip **revisado** (blueprint de audio §5; Tarjeta 07 §3). Las lecciones que solo tienen sentido con audio esperan |
| Producción oral (M6) | La voz es práctica: nunca cuenta para dominio hasta validar una comprobación de voz. Grabar es opcional y privado. No se afirma que el reconocimiento de voz funcione |
| Opción múltiple | Nunca cuenta para dominio (decisión del 24/11) |
| Errores comunes (decisión del 3/12) | Las entradas de la sección 6 se escriben como **borrador** y se publican cuando una persona las revisa |
| Fuentes lingüísticas | Hualde, *The Sounds of Spanish* (2005); RAE/ASALE, *Ortografía de la lengua española* (2010) y *Nueva gramática: Fonética y fonología* (2011); Moreno de Alba, *El español en América* (2001); Lope Blanch, *Atlas lingüístico de México*. Las descripciones del español mexicano marcadas [V] necesitan revisión de especialista |

## 1. Principios pedagógicos

Estos principios repiten la Tarjeta 07 §1 en la forma en que el código y el contenido los aplican.

1. **Desde cero, un concepto a la vez.** El orden es letra → sonido → combinación → sílaba → acento → palabra desconocida → frase → habla conectada. Nada se exige antes de enseñarse (sección 9 lo comprueba).
2. **Regla antes que aplicación.** Cada lección explica el patrón (paso 1 «Introduce») antes de la práctica guiada y de la independiente (pasos 4–5 de la arquitectura de lección).
3. **Explicaciones en inglés accesible; ejemplos en español.** Cada sonido se describe: cómo se produce, dónde van lengua y labios, comparación con el inglés **solo si es fiable**, aviso cuando no hay equivalente, ejemplos, error típico y una actividad. Las comparaciones prohibidas están en el estándar §4.
4. **Escuchar, leer, escribir y hablar juntos**, pero **registrados por separado**: reconocer un sonido no demuestra producirlo; repetir tras un audio no demuestra leer una palabra nueva.
5. **Palabras reales y frecuentes del español mexicano**, del vocabulario que el curso ya enseña o va a enseñar. Las pseudopalabras solo aparecen en comprobaciones, marcadas como tales (Tarjeta 05, U05 §G).
6. **Recuperar lo anterior.** Cada patrón vuelve en lecciones posteriores (tabla de la Tarjeta 05 §8.1, columna «Práctica en U06–U15») y en el repaso espaciado.
7. **Sin presión.** Se puede repetir, pausar y retomar. La velocidad nunca es criterio de dominio. No se exige imitar a un hablante de referencia: el criterio es la **inteligibilidad**.
8. **Autonomía.** El objetivo final es leer una palabra que nunca se ha visto aplicando reglas (T7-U9). El audio llega **después** del intento, nunca antes, en las actividades de lectura independiente.

## 2. Mapa: Tarjeta 07 → conceptos → lecciones

Nivel MCER: «Pre-A1» es el curso PA.1 (Letras y sonidos). La columna «Estado» se refiere al contenido en `main` el 13/12/2026.

| Unidad de la Tarjeta 07 | Conceptos | Lecciones existentes | Nivel | Estado y lo que se añade |
|---|---|---|---|---|
| **T7-U1** Alfabeto | F02, F03, F04, F43, F44, F27 | U01.L01–L10 | Pre-A1 | Completa. Audio de los nombres de letra listo para generar (guion) |
| **T7-U2** Vocales | F01 | U02.L01–L02; repaso en U03.L01, U05.L01 | Pre-A1 | Completa. Se añaden ejercicios de discriminación al oído en el Taller (con audio) |
| **T7-U3** Consonantes | F05–F19 | U02.L04–L10 | Pre-A1 | Completa. Se añaden explicaciones de [β ð ɣ] graduales (§3.3) y prácticas de producción en el Taller |
| **T7-U4** Letra y sonido | F43, F45, F38 | U01.L04, U02.L03, U05.L04 | Pre-A1 | Completa |
| **T7-U5** Combinaciones | F04, F07, F11, F12, F13 | U01.L05, U02.L05, U02.L07, U02.L08 | Pre-A1 | Completa |
| **T7-U6** Sílabas | F20, F21, F25, F46 | U04.L01–L04, U05.L02 | Pre-A1 | Completa. Triptongos: se añade una actividad en el Taller (*Uruguay, buey, guau*) |
| **T7-U7** Acentuación y tildes | F22, F23, F24, F26, F40 | U03.L03 (sin construir), U04.L05–L09, U10, U11.L05 | Pre-A1 → A1 | Completa en escritura. *termino/término/terminó* se añade al Taller tras U10 |
| **T7-U8** Ortografía | F38, F39, F41, F42, F26 | U05.L03–L05; dictados de U12.L13, U15.L12; F39 en A2–C2 | Pre-A1 → C2 | Completa |
| **T7-U9** Palabras desconocidas | F20–F23, F45 | U05.L01, L02, L06, L07 | Pre-A1 | **Parcial.** Se añade **U05.L10** con el procedimiento de 10 pasos (§4.2) y la práctica «lee primero, escucha después» del Taller |
| **T7-U10** Ritmo y entonación | F28, F29, F30, F31, F32, F33, F36, F37 | U03.L04–L05 (sin construir), U05.L08, U11.L04; A2 U16/U18.L03/U26/U27; B1 U45; C1 U69–U76; C2 U84, U88 | Pre-A1 → C2 | **Hueco en Pre-A1** (espera audio). A2–C2: ya repartido; se añade la práctica por patrón en el Taller |
| **T7-U11** Escucha | F01, F06, F09–F12, F22, F28, F29, F47 | U03.L01–L03, L08 (sin construir) | Pre-A1 | **Hueco** (espera audio). Especificado en la Tarjeta 05 §2 Unidad 3; se construye cuando haya clips revisados |
| **T7-U12** Producción oral | todos (capacidad P) | Prácticas LV/DV previstas en cada unidad, **sin grabación** | Pre-A1 → C2 | **Hueco.** Se añade la grabación privada con autoevaluación (§4.4) |

## 3. Las 12 unidades

Para cada unidad: objetivos (O), explicación de referencia (lo que el contenido debe enseñar; la redacción exacta para el estudiante está en las lecciones), ejemplos, ejercicios (por tipo de la Tarjeta 07 §4: A–J), criterios de progreso (R = reconocimiento, P = producción) y notas de español mexicano. Las dificultades de angloparlantes remiten a la sección 6 (ids **EP-01** … **EP-14**).

### 3.1 T7-U1 — El alfabeto español

- **O:** nombrar las 27 letras (*a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, eñe, o, pe, cu, erre, ese, te, u, ve/uve, doble ve/uve doble, equis, ye/i griega, zeta*); distinguir nombre y sonido; mayúsculas y minúsculas; orden alfabético; deletrear.
- **Explicación:** el alfabeto actual tiene 27 letras (RAE/ASALE 2010). *ch* y *ll* son **dígrafos**, no letras: se ordenan dentro de *c* y *l* (diccionarios posteriores a 1994). Nombre ≠ sonido: *hache* no suena; *ge* nombra una letra que suena distinto ante *a/o/u* y ante *e/i*.
- **Mexicano:** en México se dice *ve* (y para distinguir *be grande/be larga*, *ve chica/ve corta*); *doble ve* para *w*; *i griega* para *y* es frecuente junto a *ye* (RAE). Se enseñan las formas mexicanas y se reconoce *uve* [F: U01.L03].
- **Ejercicios:** C (ver letra → nombre), A (oír el nombre → elegir la letra, con audio), G (deletreo al dictado), J (deletrear el propio nombre).
- **Progreso:** R: identificar letras por su nombre al oído en ≥3 sesiones espaciadas con dictado (DI). P escrita: deletreo correcto (DI/TS). P oral: práctica.
- **Lecciones:** U01.L01–L10. Nada que añadir salvo el audio.

### 3.2 T7-U2 — Las vocales

- **O:** reconocer y producir cinco vocales estables /a e i o u/; reconocerlas en palabras; no diptongarlas.
- **Explicación de referencia:**
  - Spanish has five vowel sounds, and each letter keeps **one** sound, stressed or not. English has many more and changes them.
  - *a*: mouth open, tongue low and flat. *e*: tongue a bit higher, lips relaxed, **no glide into "y"** at the end. *i*: tongue high and forward, lips spread, short. *o*: lips rounded, **no glide into "w"**. *u*: lips rounded and pushed forward, tongue high and back.
  - Spanish vowels are short and steady: hold the mouth still while you say them. The English vowels of *say* and *go* move; the Spanish *e* and *o* don't.
  - Unstressed vowels keep their sound: *chocolate* has four clear vowels, not "uh".
  - **Fiable:** la *i* española se parece a la vocal de *ski* sin alargarla; la *u*, a la de *food* sin deslizar. **No fiable** (prohibido como equivalencia): «*e* como en *day*», «*o* como en *go*» (enseñan un diptongo; ver estándar §4).
- **Ejemplos:** *mesa / misa / masa*; *peso / piso / paso*; *mi, me, ma, mo, mu*; *casa, tele, kiwi, foto, uva*.
- **Ejercicios:** A (oír → vocal), B (¿igual o distinto? *peso/piso*), D (vocal en la sílaba), G (dictado de palabras con una vocal cambiada), H (grabarse diciendo *mesa, misa, masa* y comparar).
- **Progreso:** R: DI de palabras que solo difieren en una vocal, ≥90 % en ≥3 sesiones. P: práctica oral (M6); P escrita: DI.
- **Dificultades:** EP-01 (diptongar), EP-02 (vocales átonas reducidas).
- **Lecciones:** U02.L01–L02.

### 3.3 T7-U3 — Consonantes

Las explicaciones por letra ya están en U02.L04–L10. Aquí se fija la **referencia** que todo contenido debe respetar.

| Grafía | Sonido en México (referencia) | Lo que se enseña | Nunca enseñar |
|---|---|---|---|
| **b, v** | Un solo fonema /b/: [b] tras pausa y tras *m/n* (*vamos, un vaso*); [β] (labios casi juntos, el aire pasa) entre vocales y en otros contextos (*uva, Cuba, la vaca*) | «b and v are the same sound». En Pre-A1 solo: «lips closed at the start or after *m/n*; lips almost closed between vowels». El símbolo [β] llega como etiqueta opcional en el Taller [D] | *v* labiodental como la inglesa (EP-03). La «be de burro / ve de vaca» como diferencia de sonido |
| **c, s, z** | Seseo: /s/ en *sa, se, si, so, su*, *ce, ci*, *za, zo, zu* y *z* final. /k/ en *ca, co, cu*, *que, qui*, *k* | Mexico (and most of Latin America and the Canary Islands) say *s* for *c* before *e/i* and for *z*. Central and northern Spain say a *th*-like /θ/ there: it's a different variety, not a mistake | Que *casa/caza* suenan distinto en México. Que la /θ/ es «el español correcto» |
| **d** | [d] tras pausa, *n*, *l* (*dos, onda*); [ð] suave (lengua tocando apenas los dientes) entre vocales (*nada, todo*); final a menudo muy débil (*usted, ciudad*) [V] | La *d* toca los dientes, no la encía como en inglés. Entre vocales, más suave | «*d* como *th* de *the*» como regla general (solo es parecida entre vocales) |
| **g, j** | /g/: [g] tras pausa y *n* (*gato, tengo*), [ɣ] entre vocales (*amigo*). /x/ en *j* y *ge, gi*: velar, en México más suave que en España; algunos hablantes lo acercan a [h] [V] | *ga, go, gu, gue, gui* = *g* de *go*; *ge, gi, j* = a breathy sound made at the back of the mouth, softer than a Scottish *loch* | La *j* como la *j* inglesa (*jam*) |
| **h** | Muda (*hola, ahora, búho*). *hie-, hue-* inician con [ʝ] y [w] (*hielo, huevo*). Préstamos con [x]: *hámster*, *Hawái* [V] | «*h* is silent» + los casos de *hie/hue* y los préstamos como excepciones | Pronunciar *h* inglesa (EP-04) |
| **ll, y** | Yeísmo: /ʝ/ para *ll* y *y* consonante. Realización habitual central: fricativa suave; tras *n/l* o con énfasis puede ser africada, cercana a la *j* de *jam* (*un yate, ¡yo!*) [V]. *y* final o conjunción = vocal [i] (*hoy, rey, y*) | «ll and y sound the same in Mexico, roughly like the *y* of *yes*, sometimes a bit stronger». Rioplatense [ʃ ʒ] y la distinción *ll/y* de zonas andinas se **reconocen** en B2 (F35) | Que *ll* suena «l-l» o «ly» en México. Que todos los mexicanos pronuncian igual |
| **r, rr** | [ɾ] vibrante simple entre vocales y en grupos (*pero, tres*); [r] múltiple en *rr*, en *r* inicial, tras *n, l, s* (*rosa, honra, alrededor, Israel*). *r* final asibilada frecuente en el centro de México (reconocer) [V] | Tap: the tongue taps once behind the top teeth, like the quick *tt* in American *butter*. Trill: several taps; it takes practice, and an approximation is understood. Ver *pero/perro* | Exigir la *rr* perfecta desde el principio. Usar la *r* inglesa retrofleja (EP-05) |
| **ñ** | [ɲ]: el centro de la lengua contra el paladar | Like the *ny* in *canyon*, said as one sound. *año/ano*, *pena/peña* | Que es una *n* «con adorno» (EP-06) |
| **x** | Depende de la palabra: [ks]/[gs] (*taxi, examen*); [x] (*México, Oaxaca, Texas* en México); [s] (*Xochimilco, Taxco*); [ʃ] (*Xola, xoconostle*, nombres mayas) [F: U02.L10; V] | No hay una regla única: se aprende por palabra, y muchas palabras con *x* vienen del náhuatl o del maya | Una regla general para *x* |
| **tl** | En México se pronuncia junto, en la misma sílaba (*a-tle-ta, Tlá-loc*) | Herencia del náhuatl; en España se separa (*at-le-ta*) | — |
| **w, k** | Préstamos y nombres: *kilo, kiwi, karate*; *wifi, web* ([w] o [gw]) | Poco frecuentes; no se les da más peso | — |
| **p, t, k** | Sin aspiración | No puff of air: hold a tissue in front of your mouth, it shouldn't move much (EP-07) | — |
| **f, l, m, n, s, ch** | Cercanas al inglés; *l* siempre «clara» (nunca la *l* oscura final de *ball*); *ch* [tʃ] (en Chihuahua y Sonora a menudo [ʃ], reconocer) | — | — |

- **Ejercicios:** A, B, C, G y H para cada contraste; J con palabras nuevas.
- **Progreso:** R por patrón (DI en ≥3 sesiones espaciadas con ≥2 tipos de tarea). P oral: práctica (M6). P escrita de patrones predecibles (*c/qu, g/gu, r/rr*) cuenta por DI de palabras nuevas; la de patrones no predecibles (*b/v, s/c/z, y/ll, g/j, h*) solo por palabra estudiada (F38).

### 3.4 T7-U4 — Relación entre letras y sonidos

- **O:** saber que una letra puede tener varios sonidos (*c, g, x, y, r*), que varias letras pueden dar un sonido (*b/v; c/s/z; c/qu/k; g/j; ll/y*), que hay letras que no suenan (*h*; *u* en *que, qui, gue, gui*) y que la escritura **no siempre** permite deducir la pronunciación (*x*, préstamos).
- **Clave para el estudiante:** reading Spanish is almost fully predictable; writing it is not. When you see a word, the rules tell you how to say it. When you hear a word, some spellings must be learned word by word.
- **Lecciones:** U01.L04, U02.L03, U05.L04. **Ejercicios:** C, G (elegir la escritura en contexto).

### 3.5 T7-U5 — Combinaciones de letras

| Combinación | Sonido | La *u* | Ejemplos |
|---|---|---|---|
| *ch* | [tʃ] | — | *leche, noche, chile* |
| *ll* | /ʝ/ (= *y*) | — | *llave, calle, pollo* |
| *rr* | [r] múltiple; solo entre vocales | — | *perro, carro, tierra* |
| *que, qui* | [ke], [ki] | no suena | *queso, quince, aquí* |
| *ge, gi* | [xe], [xi] | — | *gente, gira, página* |
| *gue, gui* | [ge], [gi] | no suena | *guerra, guitarra, hoguera* |
| *güe, güi* | [gwe], [gwi] | **suena** (diéresis) | *pingüino, vergüenza, agüita* (dim. MX), *güero* (MX) |
| *gua, guo* | [gwa], [gwo] | suena (sin diéresis: no hace falta) | *agua, Guadalajara, antiguo* |

- **Lecciones:** U01.L05, U02.L05, U02.L08. **Ejercicios:** C, E-like completar (*__eso → que/gue*), F con palabras nuevas, G.

### 3.6 T7-U6 — Sílabas y estructura de las palabras

- **O:** contar y separar sílabas, sílabas abiertas y cerradas, grupos consonánticos (*pl, bl, cl, gl, fl, pr, br, tr, dr, cr, gr, fr*; *tl* en México), diptongos, triptongos, hiatos.
- **Reglas de referencia (RAE 2010):**
  1. Una consonante entre vocales va con la vocal siguiente: *ca-sa*.
  2. Dos consonantes entre vocales se separan: *can-to*, salvo los grupos inseparables (consonante + *l/r*) y los dígrafos *ch, ll, rr, qu, gu*: *li-bro, ca-lle, pe-rro*.
  3. Tres consonantes: las dos primeras con la sílaba anterior salvo que las dos últimas formen grupo: *ins-tan-te*, *com-pra*.
  4. Vocales abiertas (*a, e, o*) y cerradas (*i, u*): abierta + cerrada átona o dos cerradas distintas = **diptongo** (*ai-re, cui-dar*); dos abiertas = **hiato** (*le-er, ca-os*); cerrada **tónica** junto a abierta = hiato con tilde (*dí-a, ba-úl*). Triptongo: cerrada + abierta + cerrada (*U-ru-guay, buey*).
  5. La *u* muda de *que, qui, gue, gui* no forma diptongo.
- **Advertencia:** la separación ortográfica (de diccionario) y la silabificación fonética al hablar pueden no coincidir: en el habla, las palabras se encadenan (*los otros* → *lo-so-tros*, T7-U10).
- **Ejercicios:** D (contar, dividir, tocar la tónica, diptongo/hiato), A (oír y contar golpes, con audio), F (leer palabras largas por partes).
- **Lecciones:** U04.L01–L04, U05.L02. El Taller añade triptongos y palabras largas de 4–6 sílabas.

### 3.7 T7-U7 — Acentuación y tildes

- **O:** sílaba tónica; acento (prosódico) ≠ tilde (gráfica); agudas, llanas (graves), esdrújulas, sobresdrújulas; reglas generales; tilde en hiatos; tildes diacríticas; interrogativos y exclamativos; palabras que cambian de significado.
- **Reglas de referencia:** agudas con tilde si terminan en vocal, *-n* o *-s* (*café, canción, después*); llanas con tilde si **no** terminan en vocal, *-n* o *-s* (*árbol, lápiz, fácil*); esdrújulas y sobresdrújulas siempre (*México, dígamelo*). Hiato de cerrada tónica: siempre (*día, país, reúne*). Monosílabos sin tilde salvo diacrítica (*fue, dio, vio, pie*). Desde 2010 no llevan tilde *solo* ni los demostrativos; *guion* es monosílabo ortográfico.
- **Pares en contexto** (la tarjeta los pide; cada uno con frase):
  - *papa / papá*: *Quiero una papa.* / *Mi papá cocina.*
  - *si / sí*: *Si llueve, no voy.* / *¿Vienes? —Sí.*
  - *tu / tú*: *¿Es tu café?* / *¿Y tú?*
  - *el / él*: *el libro* / *Él lee.*
  - *como / cómo*: *Como tacos.* / *¿Cómo te llamas?*
  - *que / qué*: *Dice que viene.* / *¿Qué es?*
  - *termino / terminó / término*: *Hoy termino a las 5.* / *Ayer terminó tarde.* / *Es un término técnico.*
- **Clave:** la tilde no es decoración: dice dónde va la fuerza o qué palabra es. Leer *papa* con la fuerza al final cambia el significado.
- **Ejercicios:** E (tónica, colocar tilde, clasificar, explicar por qué), A (oír *papa/papá*, con audio), G (dictado de palabras estudiadas; la tilde cuenta cuando es el objetivo, M5).
- **Progreso:** R: identificar la tónica al oído (U03.L03) y por escrito (U04.L05–L06). P escrita: poner tildes en palabras nuevas aplicando la regla (U04.L07, DI/TS).
- **Lecciones:** U03.L03 (pendiente de audio), U04.L05–L09, U10 (*hablo/habló*), U11.L05. El Taller añade *termino/término/terminó* tras U10.

### 3.8 T7-U8 — Patrones ortográficos

- **Distinguir cuatro cosas** (la tarjeta lo exige):
  1. **Reglas de pronunciación** (leer): *c* ante *e/i* = /s/. Sin excepciones prácticas salvo préstamos.
  2. **Reglas de escritura** (escribir): */k/ ante e, i* se escribe *qu*; */g/ ante e, i*, *gu*; *rr* solo entre vocales; *m* antes de *p, b* (con excepciones raras como *bienvenido*).
  3. **Convenciones**: mayúsculas solo en nombres propios e inicio (días, meses, idiomas y nacionalidades en minúscula); *¿ ?* y *¡ !* en los dos extremos; números.
  4. **Palabra por palabra**: *b/v*, *s/c/z*, *y/ll*, *g/j* ante *e, i*, *h*. Las «reglas» escolares de *b/v* no se enseñan como absolutas porque tienen excepciones (Tarjeta 05 §8.2).
- **Errores de angloparlantes** (ortografía): mayúscula en días y nacionalidades (*Lunes*, *Mexicano*), *¿* olvidado, dobles consonantes del inglés (*communicación*, *profesor* → *proffesor*), *ph* y *th* (*fotografía*, *teatro*), *-tion* → *-ción*, *y* en vez de *i* (*sistema*).
- **Lecciones:** U05.L03–L05, U04.L09, U06.L10, U08.L01, U10.L01, U10.L08, U11.L05, U12.L13, U15.L12; F39 en A2–C2.

### 3.9 T7-U9 — Lectura de palabras desconocidas

Unidad central de la tarjeta. Existe la base (U05.L01–L02, L06–L07: decodificar, palabras largas, topónimos, letreros), pero **falta el procedimiento explícito**. Se añade U05.L10 (§4.2) y la práctica «Lee primero» del Taller (§4.3).

**El procedimiento** (para el estudiante, en inglés; diez pasos de la tarjeta agrupados en cuatro momentos para que sea fácil de recordar) [D]:

| Momento | Pasos de la tarjeta | Lo que hace el estudiante |
|---|---|---|
| **1. Mira** | 1 letras, 2 combinaciones | Find the letter teams first: *ch, ll, rr, qu, gu, gü*, and *c/g* before *e, i* |
| **2. Corta** | 3 sonidos, 4 sílabas, 5 diptongo o hiato | Say each piece with its sound; split into syllables; decide if two vowels go together |
| **3. Pon la fuerza** | 6 reglas de acentuación, 7 sílaba tónica | Is there an accent mark? It's there. If not: ends in vowel, *n* or *s* → second-to-last; otherwise → last |
| **4. Dila y compara** | 8 pronunciar, 9 escuchar el modelo, 10 comparar y corregir | Say the whole word. Only then listen (if audio exists) and fix one thing |

- **Ejemplos** (palabras reales que no aparecen antes en el curso): *chapulín, aguacate, guajolote, pingüino, quesadilla, cacahuate, jícara, zócalo, molcajete, huarache, chiquihuite* [V: frecuencia], *murciélago, ferretería, refrigerador*.
- **Ejercicios:** F «Lee primero» (escribir dónde va la fuerza y cómo se divide antes de oír), J (palabra nueva sin audio previo; aplicar varias reglas), H (leerla en voz alta, grabarse, luego escuchar el modelo).
- **Progreso:** R: no aplica. P lectura (escrita, cuenta): dividir y marcar la tónica de palabras nuevas, ≥85 % en ≥3 sesiones espaciadas. P lectura oral: práctica (M6).

### 3.10 T7-U10 — Ritmo, entonación y habla natural

| Contenido | Concepto | Dónde |
|---|---|---|
| Ritmo silábico; vocales átonas plenas | F30 | U03.L04 (pendiente de audio); todas las escuchas |
| Acento de palabra y de frase | F22, F37 | U03.L03; C1 U70–U76 (énfasis en una palabra, F37) |
| Pregunta / afirmación; preguntas con palabra interrogativa | F28 | U03.L05 (pendiente), U05.L08, U11.L04 |
| Entonación del centro de México | F31 | A2 U18.L03 (*¿Bueno?*), reconocimiento |
| Expresiones emocionales; ironía, énfasis, atenuación | F28, F36 | A1 U12 (*¡A mí también!*); C1 U69–U76; C2 U88 |
| Pausas y agrupación | F37 | C1, C2 |
| Enlace y resilabificación | F29 | U03.L04; A2 U16, U26, U27; B1 U45 |
| Reducciones (*pa', 'tá, pos*) | F32 | B1 U34 (reconocimiento) |
| Vocales átonas debilitadas del centro de México | F33 | C2 U84 (reconocimiento) [V] |

- **Explicación clave:** Spanish gives syllables a fairly even beat and keeps vowels clear; English squeezes unstressed syllables. Don't imitate mechanically: aim for clear vowels and the right strong syllable, and the rhythm follows.
- **Formato de ejemplo** (para cuando haya audio): la misma palabra sola → dentro de una frase → frase lenta → frase natural; pregunta y afirmación con las mismas palabras; dos voces distintas (AU1 ofrece varias voces es-MX; el blueprint de audio fija la etiqueta de voz sintética).
- **Ejercicios:** I (¿pregunta o afirmación?, pausas, leer con melodía, aislado vs conectado), A, H.
- **Progreso:** R: puntuar según la entonación oída, segmentar frases con enlace. P: práctica (M6).

### 3.11 T7-U11 — Escucha y reconocimiento auditivo

- Especificado lección por lección en la Tarjeta 05, Unidad 3 (U03.L01–L05, L08): voces distintas, *peso/beso, tos/dos, coma/goma*, sílaba fuerte al oído, enlace, entonación.
- **Pares mínimos:** solo los de la sección 5. *casa/caza* aparece como **homófono** (se oye igual; la escritura depende del significado), nunca como contraste.
- **Estado:** se construye cuando existan clips revisados (las actividades necesitan oír sin ver el texto). Las versiones escritas no sustituyen la escucha: no se publican como «escucha».

### 3.12 T7-U12 — Producción oral

- **O:** producir vocales, consonantes, sílabas, palabras, palabras largas, frases; leer en voz alta; repetir de forma consciente; producir de forma espontánea; autocorregirse.
- **Cómo, sin reconocimiento de voz:** grabación opcional en el dispositivo + escuchar la propia grabación + comparar con el modelo (cuando exista) + **autoevaluación con criterios concretos** (§4.4). Nunca una puntuación global.
- **Progreso:** P oral queda en «Producción en desarrollo» como máximo hasta que se valide una comprobación de voz (M6). Se registra la práctica para recomendar repaso, no para dominio.

## 4. Lo que se añade

### 4.1 Lecciones de la Unidad 3 del curso (U03.L01–L05, L08)

Sin cambios de diseño: se construyen tal como las especifica la Tarjeta 05 cuando el manifiesto tenga clips revisados de su guion. Hasta entonces la unidad sigue mostrando su nota («arrive with recorded Mexican voices»).

### 4.2 Nueva lección U05.L10 — «Leer una palabra que nunca has visto» (Pre-A1, ~8 min)

- **Lugar:** dentro de la Unidad 5, **antes** de la comprobación del curso (U05.L09), con `after: ["U05.L08"]` [D]. El id L10 es nuevo (los ids existentes no cambian). Justificación pedagógica: la comprobación del curso ya evalúa decodificación (bloque 4 de U05.L09); el procedimiento explícito la prepara y no cambia el orden de lo ya aprendido.
- **Objetivo:** aplicar el procedimiento Mira → Corta → Pon la fuerza → Dila a palabras reales que no han salido en el curso.
- **Previo:** U04.L02 (dividir), U04.L03–L04 (diptongo e hiato), U04.L06–L07 (tónica y tilde), U05.L01–L02.
- **Actividades:** explicación del procedimiento con *chapulín*; dividir (orden de fichas) *a-gua-ca-te*; elegir diptongo o hiato en *mareo*, *guajolote*; escribir la sílaba fuerte de *zócalo*, *molcajete*, *huarache*, *ferretería* (TS, cuenta); escribir cómo se lee una palabra con *gü* (*pingüino*); una frase de un letrero de mercado con dos palabras nuevas (LG); grabarse leyendo (práctica, opcional, con modelo solo después).
- **Evidencia:** TS y LG cuentan para F20–F23 en dirección productiva (lectura); OM y orden son práctica; la grabación es práctica.

### 4.3 El Taller de sonidos (práctica por patrón en Explore)

**Problema que resuelve:** las lecciones enseñan cada patrón una vez y el repaso general recupera vocabulario, pero un estudiante con un problema concreto (*r/rr*, la tónica, *gue/gui*) no tiene dónde practicarlo de forma corta y enfocada. **No** es un curso: no tiene lecciones nuevas que enseñar, solo práctica de patrones **ya introducidos** [D].

- **Dónde:** una sección «Sonidos» dentro de Explore (junto a Tu camino y Vocabulario), sin pestaña nueva.
- **Qué muestra:** **una** práctica recomendada (el patrón con más errores etiquetados o con repaso pendiente) y, debajo, la lista de patrones ya vistos, agrupados por las unidades de la tarjeta. Un patrón no introducido en una lección no aparece.
- **Sesiones:** corta (5 ítems, ~3 min) o larga (12 ítems), según la preferencia de duración ya guardada. Se puede salir en cualquier momento y retomar.
- **Adaptación** (Tarjeta 07 §8): si fallan ≥2 de un patrón en una sesión → más ejemplos, palabras más cortas, el contraste explícito y otra explicación (la «explicación alternativa» de cada patrón); el patrón vuelve en otra sesión con otro tipo de ejercicio. Si aciertan en ≥3 sesiones espaciadas → menos frecuencia, palabras nuevas y ejercicios J. El orden del currículo no cambia: el Taller solo usa patrones ya introducidos.
- **Contenido inicial** (patrones; cada uno con ítems de varios tipos, ver especificación): vocales; *b/v*; seseo y homófonos; *g/j*; *h*; *ll/y*; *r/rr*; *ñ*; *x*; *que/qui/gue/gui/güe/güi*; sílabas; diptongo/hiato/triptongo; tónica; tilde; diacríticas; «Lee primero» (palabras desconocidas); ¿pregunta o afirmación? (con audio).
- **Sin audio:** los ítems que necesitan escuchar no aparecen; los de lectura, sílaba, tilde y ortografía sí.

### 4.4 Producción oral con grabación privada

- **Grabar es opcional** (un botón «Record yourself (optional)»; nunca bloquea avanzar). Si el navegador no permite micrófono o la persona rechaza el permiso, se ofrece la alternativa: leer en voz alta sin grabar y autoevaluarse, o una actividad de escucha y comparación.
- **Privado:** la grabación se queda **en el dispositivo, en memoria**; no se sube, no se guarda en la base de datos y se borra al salir de la actividad. Se puede repetir sin límite.
- **Comparar:** reproducir la propia grabación y, si existe, el modelo revisado (natural y lento).
- **Autoevaluación con criterios concretos** (Tarjeta 07 §6): según el objetivo del ítem, la persona marca solo lo pertinente: «every vowel clear», «the strong syllable in the right place», «one tap / a trill where needed», «no *h* sound», «*b* and *v* the same», «no extra vowel before *s* + consonant». Feedback amable y específico para cada criterio no marcado (con la explicación del error común correspondiente).
- **Registro:** cada autoevaluación es evidencia **de práctica** (LV o DV, `spoken`), que nunca cuenta para dominio (M6). Sirve para recomendar práctica en el Taller.

### 4.5 Base de errores de angloparlantes

Las 14 entradas de la sección 6 se añaden a `common-errors.ts` como `kind: "pronunciacion"`, en **borrador** (decisión del 3/12). El Taller usa sus etiquetas de error para recomendar práctica; su texto explicativo se muestra solo cuando Addie o un especialista las revise.

## 5. Pares mínimos válidos en español mexicano

**Regla:** solo es par mínimo de discriminación si las dos palabras **se oyen distintas** en el español mexicano general. El estándar §7 incluye esta lista como comprobación automática.

| Contraste | Pares válidos |
|---|---|
| Vocales | *mesa/misa/masa, peso/piso/paso/puso, mudo/modo, lima/loma* |
| *r / rr* | *pero/perro, caro/carro, coro/corro, para/parra, cero/cerro* (en MX *cero* y *cerro* se distinguen por la *rr*; *cero* = *sero*) |
| *r / l* | *pelo/pero, pala/para* (opcional) |
| *n / ñ* | *ano/año, pena/peña, mono/moño, cana/caña* |
| *p / b* | *peso/beso, paso/vaso, pala/bala* |
| *t / d* | *tos/dos, tía/día, toma/doma* |
| *k / g* | *coma/goma, col/gol, cama/gama* |
| Tónica | *papa/papá, sábana/sabana, termino/término/terminó, esta/está, ánimo/animo/animó* |
| Diptongo / hiato | *Mario/mareo, seis/país* (cantidad de sílabas) |

**Homófonos en México (nunca como contraste; sí para ortografía en contexto):** *casa/caza, cocer/coser, ciervo/siervo, vello/bello, tubo/tuvo, botar/votar, hola/ola, hay/ay* (casi; *ahí* no), *haya/halla/aya, rayar/rallar, as/has/haz, asar/azar, ves/vez*.

## 6. Dificultades frecuentes de hablantes de inglés

Cada entrada tiene los siete campos que pide la tarjeta. Se recuerda que **no todos** los angloparlantes cometen estos errores; el sistema solo los recomienda cuando la etiqueta aparece en las respuestas del estudiante.

| Id | Descripción | Causa probable | Ejemplo incorrecto → modelo | Explicación (inglés) | Actividad correctiva | Evidencia de mejora |
|---|---|---|---|---|---|---|
| **EP-01** | Vocales diptongadas | *e, o* del inglés se deslizan a «y», «w» | *mesa* «MAY-sah» → «MEH-sah»; *no* «NOW» → «NOH» | Hold the mouth still: Spanish *e* and *o* don't glide | B *peso/piso*; H grabarse con *me, no, de, lo* | DI de pares de vocales ≥90 % en 3 sesiones; P oral: práctica |
| **EP-02** | Vocales átonas reducidas | El inglés reduce las sílabas débiles a «uh» | *chocolate* «chuh-kuh-LAH-tee» → «choh-koh-LAH-teh» | Every vowel keeps its sound, stressed or not | D contar golpes; I aislado/conectado | DI de palabras largas sin error de vocal átona |
| **EP-03** | *v* labiodental | Transferencia de la *v* inglesa | *vaso* con dientes en el labio → «BAH-soh» | Spanish *v* = *b*. Lips, not teeth | C *b/v* = mismo sonido; H *vaso, beso, uva* | Explica que *tubo/tuvo* suenan igual (TS); P oral: práctica |
| **EP-04** | Pronunciar la *h* | La *h* inglesa suena | *hola* «HOH-lah» con aire → «OH-lah» | *h* is silent in Spanish words | A/C; F leer *ahora, búho, hielo* | Lee palabras con *h* nuevas sin *h* (P lectura escrita: guía) |
| **EP-05** | *r* inglesa; *r/rr* confundidas | No hay vibrante en inglés | *pero* con *r* retrofleja; *perro* con un solo toque → tap / trill | Tap = the quick *tt* of American *butter*; trill = several taps | B *pero/perro*; H con *caro/carro* | DI de pares *r/rr* ≥90 %; P oral: práctica |
| **EP-06** | *ñ* como *n* | El inglés no tiene el sonido como fonema | *año* como *ano* | Middle of the tongue against the roof of the mouth: like *ny* in *canyon* | B *ano/año*; C | DI ≥90 % de *n/ñ* |
| **EP-07** | Aspirar *p, t, k* | Aspiración inglesa al inicio | *taco* con soplo → sin soplo | Hold a tissue: it barely moves | H con *papá, tú, casa* | P oral: práctica (sin evidencia automática) |
| **EP-08** | Leer *gue, gui, que, qui* con *u* | Leer letra por letra | *queso* «KWEH-soh» → «KEH-soh»; *guitarra* «gwee-» → «gee-» | In *que, qui, gue, gui* the *u* is silent; *güe, güi* say it | C completar; F palabras nuevas | DI y TS de palabras nuevas con *gue/güe* |
| **EP-09** | Tónica equivocada | Patrones de acento del inglés; cognados | *animal* «AH-nee-mahl» → «ah-nee-MAHL»; *hospital* | Use the rule: vowel, *n*, *s* → second-to-last; others → last; mark wins | E tónica; F «Lee primero» | Marca la tónica de palabras nuevas ≥85 % en 3 sesiones |
| **EP-10** | Ignorar tildes | El inglés no las usa | *papa* por *papá*; *esta* por *está* | The mark tells you where the strength goes, or which word it is | E colocar tildes; pares en contexto | DI con tilde como objetivo ≥90 % (M5) |
| **EP-11** | Sonidos añadidos: una *y* o *w* de enlace entre vocales en hiato, o una vocal dentro de un grupo consonántico | En inglés dos vocales seguidas se unen con un deslizamiento; los grupos se leen letra por letra al principio [V] | *leer* «leh-YEHR» → «leh-EHR»; *teatro* «tee-YAH-troh» → «teh-AH-troh»; *plato* «puh-LAH-toh» → «PLAH-toh» | Two vowels side by side: just go from one to the other, no *y* or *w* between. In *pl, tr, br*, no vowel between the consonants | D diptongo/hiato; F; H | Divide y lee palabras con hiato y grupos (TS); P oral: práctica |
| **EP-12** | Ritmo del inglés | Ritmo acentual: comprime sílabas | *chocolate* con dos golpes fuertes y dos débiles | Give each syllable a similar beat | I aislado/conectado; D contar golpes | R: segmenta frases con enlace; P: práctica |
| **EP-13** | Separar demasiado las palabras | Hablar palabra por palabra | *mis · amigos* → *mi-sa-mi-gos* | Join the final consonant to the next vowel | I; H leer frase con arcos de enlace | R: DI con segmentación ≥80 % |
| **EP-14** | Leer cada letra por separado | Ignorar dígrafos | *calle* «cal-le»; *perro* «per-ro»; *chile* «c-hile» | *ch, ll, rr, qu, gu* are teams: one sound each | C; F | Divide palabras con dígrafos sin partirlos (TS) |

Además, las etiquetas existentes en lecciones (`vocal-ingles`, `v-labiodental`, `tonica`, `e-final`, `lectura-inglesa`, `p-b`, `t-d`, `k-g`, `r-rr`, `tonica-oido`, `segmentacion`, `entonacion`…) se asignan a estas entradas para que la repetición de un error lleve a su práctica.

## 7. Progreso: reconocimiento y producción

La tarjeta pide estados independientes por habilidad. Se **derivan** de la evidencia existente (`evidence_events`, `concept_state`), sin una base de datos nueva [D]. El detalle técnico está en la especificación de ejercicios.

| Habilidad | Qué evidencia cuenta | Dónde se registra |
|---|---|---|
| **Reconocimiento** | DI (escuchar y escribir), AU, LG de patrones, identificar tónica/sílabas por escrito (TS de la regla) | `direction = receptiva` del concepto F |
| **Producción escrita y lectura** | TS/DI de palabras nuevas aplicando el patrón (escribir lo que se oye por primera vez; dividir y marcar la tónica de palabras desconocidas) | `direction = productiva`, `skill` Es o Le |
| **Producción oral** | Autoevaluaciones y lecturas en voz alta (LV, DV) | `direction = productiva`, `skill = Or`, siempre práctica (M6) |

**Estados** (uno por habilidad y patrón; se muestran en inglés con estas etiquetas):

| Estado (Tarjeta 07) | Etiqueta | Regla |
|---|---|---|
| No introducido | Not started | Sin evidencia |
| Introducido | Introduced | Solo exposición (EX, «visto») |
| En desarrollo | Developing | Intentos, menos de 2 días con acierto en tipos que cuentan |
| En práctica | Practising | ≥2 días con acierto, aún no cumple el criterio |
| Reconocimiento demostrado | Recognition shown | Receptivo: criterio de dominio de `mastery.ts` (≥3 días espaciados, ≥2 tipos que cuentan) |
| Producción en desarrollo | Production developing | Hay evidencia productiva (escrita) o práctica oral, sin criterio cumplido |
| Producción demostrada | Production shown | Productivo **escrito/lectura**: criterio de dominio. Oral: **no alcanzable** hasta validar la voz (M6) |
| Necesita refuerzo | Needs a refresh | `needs_reinforcement` (errores repetidos con la misma etiqueta o repaso fallado) |

Un mismo patrón puede estar en «Recognition shown» y «Production developing» a la vez. Nunca se fusionan en un estado general.

## 8. Español mexicano y variación

- **Referencia:** el español mexicano general, con el centro de México como base de audio (variedad `mx-centro` del vocabulario) [F: Tarjeta 06].
- **Variación dentro de México** (se nombra, no se corrige): *ch* como [ʃ] en Chihuahua y Sonora; *s* final aspirada en costas del Golfo y el Pacífico; *n* final velar en costas; oclusivas glotales y *n* final como *m* en Yucatán; entonación «cantada» del occidente; vocales átonas debilitadas del centro (F33, F34).
- **Fuera de México** (reconocimiento desde B2, F35): distinción /s/–/θ/ de España; aspiración de *s* del Caribe; *ll/y* como [ʃ ʒ] en el Río de la Plata; distinción *ll/y* en partes de los Andes.
- **Regla:** ninguna variedad es «mejor». Una respuesta que refleja una pronunciación o escritura regional válida no se marca como error (Tarjeta 00; Tarjeta 07 §11).
- **Acento propio:** el objetivo es la inteligibilidad. Diferencias de acento que no cambian una palabra (una *d* poco suave, una *rr* aproximada) no se penalizan.

## 9. Comprobación de saltos pedagógicos

| Requisito | Se enseña antes en | OK |
|---|---|---|
| Letras y nombres antes de deletrear | U01.L02–L03 → U01.L09 | Sí |
| Vocales antes que consonantes en sílaba | U02.L01 → U02.L04 | Sí |
| Sílaba antes que tónica | U04.L01 → U04.L05 | Sí |
| Tónica al oído antes que tilde | U03.L03 → U04.L06 | **No en la práctica**: U03.L03 no está construida. U04.L05 explica la tónica desde cero en escritura, así que no hay hueco real; cuando exista audio, U03.L03 la precede [D] |
| Diptongo/hiato antes que palabras desconocidas | U04.L03–L04 → U05.L10 | Sí |
| Tilde antes que «Lee primero» | U04.L07 → U05.L10 y Taller | Sí |
| Patrón introducido antes de aparecer en el Taller | Regla del Taller (§4.3) | Sí, por construcción |
| *termino/terminó* | Pretérito en U10 (A1) → Taller | Sí: el par solo aparece tras U10 |

## 10. Decisiones y pendientes

- **[D] T7-D1:** la Tarjeta 07 se integra en las lecciones existentes + U05.L10 + Taller de sonidos en Explore; sin curso paralelo ni pestaña nueva.
- **[D] T7-D2:** las grabaciones nunca salen del dispositivo y no se guardan.
- **[D] T7-D3:** los estados por habilidad se derivan de la evidencia existente (sin tabla nueva).
- **[P] T7-P1:** revisión humana de EP-01 a EP-14 antes de mostrar su texto (Addie o especialista).
- **[P] T7-P2:** audio (AU1 en pausa): U03.L01–L05, L08, los ítems de escucha del Taller y los modelos de comparación esperan los clips revisados.
- **[V]** descripciones marcadas en §3.3 y §8; lista de homófonos y pares de §5; frecuencia de los ejemplos de §3.9.
