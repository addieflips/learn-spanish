# Blueprint de audio de Sobremesa

**Nivel 3, blueprint especializado** (Tarjeta 00 §13). Desarrolla el Master Product Blueprint §9 y la Tarjeta 02 S9, sin contradecirlos. Prepara el ítem 9 de la hoja de ruta (*Audio pipeline*) y las decisiones **R15** (servicio de voces y grabaciones) y **R16** (almacenamiento).

**Estado:** propuesta del 25/11/2026, con una decisión tomada el 30/11/2026:

- **AU1 decidido (Addie, 30/11/2026):** Azure AI Speech, voces neurales es-MX, plan Standard S0. Addie pidió voces generadas por IA **también para los sonidos de Pre-A1** en lugar de grabaciones nativas, así que esta decisión sustituye por ahora la parte de grabaciones de D1 y AU2. Cada clip lo revisa una persona antes de servirse (§8).
- **Implementado (rama del ítem 9):** manifiesto en `src/lib/audio/data/manifest.json` (no en `content/audio/`, para que solo lo importe el servidor), guion generado desde las lecciones, script de generación en GitHub Actions, script de revisión, reproductor y versión de lectura.
- **Pendientes:** AU3 (por ahora los archivos se sirven desde el propio sitio, en `public/audio/`), y la prueba de 50 frases. La cuenta de Azure (S0, East US) y los secretos de GitHub quedaron listos el 16/12/2026.

**Leyenda.** **[Decidido]** ya aprobado en otro documento. **[Recomendación]** propuesta de este documento. **[Sin confirmar]** dato que no se pudo verificar en la página oficial del proveedor (ver §11).

---

## 1. Qué ya está decidido

| Tema | Decisión | Fuente |
|---|---|---|
| El audio va primero | Es la primera capacidad nueva después de la Fase 0; el camino guiado no se abre sin audio | Blueprint §9.1; Addie, 24/11 |
| Fuentes | **Grabaciones nativas** para los sonidos de Pre-A1 y los pares mínimos; **voces sintéticas mexicanas de alta calidad** para el resto, revisadas por muestreo | D1 (blueprint §14.4) |
| Banco nativo | Al menos **cuatro voces del centro de México** (hombres y mujeres, jóvenes y mayores) y **una voz infantil** para palabras sueltas. La versión lenta se **graba aparte**: no se ralentiza por programa | Tarjeta 05 §8, U03 §G |
| Variedad | Español del centro de México. Otros acentos solo donde una lección los enseña (B2 en adelante), etiquetados | Blueprint §9.2 |
| Pregenerado | El audio se produce antes y se guarda como archivos. **Nunca** se genera mientras el estudiante espera | Blueprint §9.2 |
| Velocidades | Natural y lenta; la lenta conserva los sonidos naturales | Blueprint §9.2 |
| Ayuda | Repetir o escuchar en lento cuenta como «con ayuda» (etapa 4) | Blueprint §5.3 |
| Coincidencia | El audio sale del texto exacto que se muestra; si el texto cambia, el audio se marca para regenerar | Blueprint §9.2 |
| Archivos | En un CDN, enlazados por id | Blueprint §13.2 |
| Cobertura y aceptación | Todo concepto publicado de Pre-A1 y A1 tiene audio (validador). Un hablante mexicano revisa 100 audios al azar sin errores de sonido. La grabación para comparar no hace ninguna petición de red | Tarjeta 02 S9 |
| Rendimiento | Reproduce en iOS Safari y Android Chrome; empieza en menos de 200 ms con precarga | Tarjeta 02 S9 |
| Accesibilidad | Transcripción o subtítulos para todo audio; `lang="es"` | Blueprint §12.5 |
| Navegador | La voz del navegador (Web Speech) **no** se usa: la calidad varía por dispositivo | Tarjeta 02 §9; foundation X2 |
| Voz del estudiante | No se guarda por defecto | R25 |

Este documento no reabre nada de esta tabla.

## 2. Tamaño del trabajo

Medido en el repositorio el 25/11/2026:

| Contenido | Cantidad | Caracteres (una voz, velocidad natural) |
|---|---|---|
| Palabras de las 6,697 tarjetas | 6,697 textos | 102,451 |
| Ejemplos de las tarjetas | 6,697 textos | 318,702 |
| **Tarjetas en total** (13,134 textos únicos) | | **421,153** |
| Lecciones de Pre-A1 y A1 (169; diálogos, escuchas, instrucciones en español) | estimado | ≈ 300,000 [Recomendación: medir cuando existan los datos de lección, ítem 12] |

- **Una pasada completa** con versión natural y lenta se cobra dos veces: unos **1.5 millones de caracteres**.
- **Archivos.** Unos 27,000 para las tarjetas. Un clip mide unos 2–3 s y pesa unos 15 KB en MP3 de 48 kbps, así que el banco completo ocupa **menos de 1 GB**.
- **Banco nativo de Pre-A1** (unidades 1–5). Estimación: **400–600 clips cortos por voz** (sonidos, sílabas, pares mínimos, alfabeto, palabras de lectura), cada uno en natural y lento, con 4 voces más la infantil. Son unos 20–40 minutos finales por voz. Se confirma al contar las actividades de U01–U05.

## 3. R15: servicio de voces sintéticas

### 3.1 Comparación

Datos del 25/11/2026. Precios en dólares por millón de caracteres.

| Servicio | Voces es-MX | Precio | Una pasada (≈1.5 M) | Lento exacto (`prosody rate`) | Pronunciación controlable | Datos del texto | Uso comercial y aviso |
|---|---|---|---|---|---|---|---|
| **Azure AI Speech** (neural) | **La mejor oferta:** unas 14 (Dalia, Jorge, Beatriz, Candela, Carlota, Cecilio, Gerardo, Nuria, Pelayo, Renata, Yago, Marina infantil, más multilingües) | ≈ 15–16 **[Sin confirmar]**; 0.5 M gratis al mes | ≈ 24 | Sí en neural estándar; **no** en las voces HD | SSML `<phoneme>` con IPA y léxicos propios | No se guarda en síntesis en tiempo real | Permitido en el plan de pago; el uso gratuito es dudoso **[Sin confirmar]**. **Exige avisar que la voz es sintética** |
| **Amazon Polly** (neural) | **Solo 2:** Mia (mujer), Andrés (hombre) | 16; generativa 30 | ≈ 24 | Sí | SSML con IPA y léxicos | No se guarda para entrenar | El más claro: guardar y redistribuir está permitido |
| **Google Cloud TTS** | **Ninguna es-MX** en las líneas principales: solo es-US. es-MX solo en Gemini-TTS (vista previa) | 4–30 | — | Depende del modelo | SSML | No se guarda | — |
| **ElevenLabs** | Voces de la biblioteca etiquetadas como mexicanas; sin ajuste de acento | 40–80, más suscripción | ≈ 60–120 | No: solo una etiqueta `[slowly]` | IPA solo en inglés; diccionarios en v3/v4 | **Se usa para entrenar por defecto** (se puede desactivar) | Comercial en planes de pago |
| **Cartesia** (Sonic) | Sí, `locale: "es-MX"` (2026) | ≈ 38–65 | ≈ 60–100 | Parcial | Limitado | **Se usa para entrenar** salvo que se pida no hacerlo | Tiene página de requisitos de aviso (no leída) |
| OpenAI TTS | Sin es-MX | — | — | — | — | — | **Los modelos de voz se retiran el 6/1/2027.** Descartado |

### 3.2 Recomendación

[Recomendación] **Azure AI Speech, voces neurales es-MX estándar, en plan de pago**, por cuatro razones:

- Es el único servicio con **muchas voces mexicanas**. El blueprint pide varias voces constantes por personaje.
- Hace la versión **lenta exacta** con `prosody rate`.
- Permite **corregir la pronunciación** con IPA y un léxico, por ejemplo para *Xochimilco*, *tlacoyo* o *huitlacoche*.
- **No guarda** el texto.

Una pasada cuesta unos 24 dólares, así que el precio no decide.

**Condición.** La elección final se hace **después de escuchar** la prueba de 50 frases (§3.3), como pide R15 («tras escuchar muestras y ver el costo»). Se comparan tres candidatos:

1. **Azure neural**, con dos o tres voces;
2. **Polly** (Mia y Andrés), como respaldo;
3. **una voz de ElevenLabs o Cartesia**, como referencia de naturalidad. Si ganara, habría que desactivar el uso para entrenamiento y aceptar que no hay lento exacto.

**Lo que se descarta:**

- **Google**, porque no tiene voz es-MX estable.
- **OpenAI**, porque sus voces se retiran.
- **Las voces Azure HD**, porque no permiten velocidad lenta exacta.

### 3.3 La prueba de 50 frases

Cada frase pone a prueba algo que una voz sintética suele hacer mal en español de México. Las mismas frases pasan por cada candidato, en natural y en lento.

**Quién escucha:** Addie y, si es posible, un hablante del centro de México.

**Cómo se puntúa cada audio de 1 a 5 en cinco aspectos:**

- acento mexicano;
- sílaba tónica correcta;
- naturalidad;
- claridad en lento;
- errores de lectura: números, siglas, palabras del náhuatl.

| # | Frase | Qué prueba |
|---|---|---|
| 1 | Vivo en México, pero mi familia es de Oaxaca. | *x* = j |
| 2 | El domingo vamos a Xochimilco. | *x* = s |
| 3 | Mis abuelos son de Tlaxcala. | *tl* |
| 4 | ¿Has probado los tlacoyos con nopales? | náhuatl, *tl* inicial |
| 5 | El huitlacoche es un hongo del maíz. | náhuatl, *hui* |
| 6 | ¿Has probado los chapulines? | náhuatl |
| 7 | Pero el perro no quiere comer. | *r* / *rr* |
| 8 | El carro es caro. | *r* / *rr* |
| 9 | Mi papá compró papas. | acento que cambia el sentido |
| 10 | Termino a las seis; ayer terminó tarde. | acento verbal |
| 11 | Hablo con él todos los días; ayer habló conmigo. | acento verbal |
| 12 | La sábana está sobre la cama. | esdrújula |
| 13 | ¿Bueno? ¿Quién habla? | teléfono, entonación |
| 14 | ¿Dónde está el baño? | pregunta con interrogativo |
| 15 | ¿Ya llegó el jefe? | pregunta sí/no (sube) |
| 16 | Ya llegó el jefe. | afirmación (baja) |
| 17 | ¡Qué padre! | exclamación |
| 18 | ¿Mande? | fórmula mexicana |
| 19 | Ahorita vengo. | diminutivo mexicano |
| 20 | ¿Qué onda? ¿Cómo estás? | registro informal |
| 21 | Ándale, pues. | entonación coloquial |
| 22 | Son las tres y media. | hora |
| 23 | Son $1,250 pesos. | cifra con signo |
| 24 | El 16 de septiembre es feriado. | fecha |
| 25 | Mi celular es 55 1234 5678. | teléfono por grupos |
| 26 | Hace 25 °C en Monterrey. | símbolo de grados |
| 27 | Vivo en la calle 5 de Mayo número 42. | número en nombre propio |
| 28 | ¿Ud. es la Lic. Pérez? | abreviaturas |
| 29 | Mi correo es ana.lopez@gmail.com. | correo (*arroba, punto*) |
| 30 | El wifi no funciona. | préstamo del inglés |
| 31 | Voy al súper. | apócope |
| 32 | Deme tres cuartos de kilo de tortillas. | cantidades |
| 33 | Llévate un suéter por si las dudas. | *ll*, yeísmo |
| 34 | Yo me llamo Guillermo. | *y* / *ll*, *gui* |
| 35 | Mi amigo el güero tiene un pingüino. | *gü* |
| 36 | Hoy hay huevos. | *h* muda, *hu* |
| 37 | Leí el periódico. | hiato |
| 38 | Se me antojó un agua de jamaica. | *j*, *el agua* |
| 39 | El jitomate y el chile están en el refri. | vocabulario mexicano |
| 40 | Vivo en un departamento en la colonia Roma. | frase larga |
| 41 | Da vuelta a la derecha en el semáforo. | indicaciones |
| 42 | ¿Me regala un vaso con agua, por favor? | cortesía mexicana |
| 43 | Ustedes van a llegar tarde. | *ustedes* |
| 44 | Disculpe, ¿sabe dónde queda la parada del camión? | pregunta larga y cortés |
| 45 | Necesito un boleto redondo a Guadalajara. | viaje |
| 46 | El tianguis se pone los martes. | náhuatl común |
| 47 | Vivo en la Ciudad de México. | *d* final |
| 48 | Si quieres, nos vemos mañana, ¿no? | coletilla |
| 49 | Lo siento, no entiendo. ¿Puede repetir más despacio? | frase de aula |
| 50 | Me llamo Sofía. Soy de Puebla. | lenta: claridad sin sonar robótica |

**Resultado esperado:** una tabla de puntuaciones, el costo real de la pasada y la elección de R15. Los números y las siglas mal leídos (frases 22–29) no descalifican a una voz: se resuelven con el texto para la voz (§5.3).

## 4. R15: grabaciones nativas (Pre-A1)

[Decidido] Las grabaciones son nativas, con al menos 4 voces más una infantil, y la versión lenta se graba aparte.

[Recomendación] **Cómo conseguirlas:**

1. **Locutores.** Contratar locutores del centro de México en un mercado de locución (Voices.com, Fiverr o similar), o en una escuela de locución de la Ciudad de México. Se hace una prueba breve con las frases 1–12 de §3.3.
2. **Contrato escrito con cesión de derechos comerciales y sin límite de tiempo.** En los mercados, los derechos comerciales suelen cobrarse aparte. La voz infantil requiere el permiso de quien tenga su tutela.
3. **Guion por clip:** id, texto, velocidad y nota fonética. El fonetista de la Tarjeta 05 §16 (español de México) revisa el guion antes de grabar y una muestra después.
4. **Especificación técnica:** WAV de 48 kHz y 24 bits, sala seca y sin música, un archivo por clip con el id en el nombre, y la versión lenta leída por la misma persona.
5. **Costo [Sin confirmar].**
   - Las tarifas públicas van de unos 0.10–0.60 dólares por palabra, o 20–50 dólares por minuto terminado.
   - Para 4 voces y una infantil, con 400–600 clips cortos por voz, el orden de magnitud es de **1,000 a 4,000 dólares en total**.
   - Se confirma con presupuestos reales.

**Si el texto cambia**, hay que volver a llamar a la misma voz. Por eso solo se graba lo que es estable: sonidos, sílabas, pares mínimos y alfabeto. Todo lo demás es sintético.

## 5. Cómo funciona el sistema

### 5.1 Flujo

```
texto aprobado (tarjeta, ejemplo, línea de lección)
  → texto para la voz (normalizado: números, siglas)
  → clave de audio = hash(voz + velocidad + texto para la voz)
  → ¿ya existe ese archivo? sí: se reutiliza · no: se genera o se pide la grabación
  → normalización de volumen y conversión a MP3
  → subida al CDN con la clave como nombre
  → entrada en el manifiesto
  → revisión por muestreo → «revisado»
```

- **Dónde se genera.** Con un script (`scripts/generate-audio.mjs`, ítem 9) que se corre a mano o en CI. La llave del servicio vive solo en ese entorno, como secreto, nunca en el repositorio ni en el navegador (blueprint §13: «server-side keys for audio»).
- **Qué se envía.** Al servicio solo se envía **texto del curso**. Nunca se envía texto ni voz del estudiante.

### 5.2 El manifiesto

[Recomendación] Un archivo en el repositorio, `content/audio/manifest.json`. Es pequeño: guarda datos, no audio.

| Campo | Ejemplo | Para qué |
|---|---|---|
| `ref` | `ciudad-mesa` · `ciudad-mesa#ejemplo` · `U03.L02#par-3` | A qué contenido pertenece: id de concepto, ejemplo o línea de lección |
| `text` | «La mesa está lista.» | El texto exacto que se muestra |
| `speakText` | (solo si difiere) | El texto para la voz (§5.3) |
| `voice` | `azure:es-MX-DaliaNeural` · `grabacion:voz-2` | Qué voz; las grabaciones usan un alias, nunca el nombre de la persona |
| `speed` | `natural` · `lenta` | |
| `file` | `a/3f9c…e1.mp3` | Nombre por hash: un archivo nunca cambia, así que se puede guardar en caché para siempre |
| `durationMs` | 1840 | Para la precarga y la interfaz |
| `status` | `borrador` · `revisado` · `rechazado` | Como el contenido (Tarjeta 06) |
| `review` | `{ by, on, note }` | Quién lo escuchó |

**Reglas del validador** (para CI, ítem 9):

1. **Cobertura.** Todo concepto publicado de Pre-A1 y A1 tiene audio natural y lento (S9, aceptación a).
2. **Coincidencia.** Si el `text` del manifiesto ya no es igual al texto actual, el audio queda «desactualizado». No se publica hasta regenerarlo.
3. **Revisión.** Lo que se muestra al estudiante tiene estado «revisado».
4. **Fuente.** Los sonidos y pares mínimos de U01–U05 usan una voz `grabacion:` (D1).

### 5.3 Texto para la voz

La pantalla muestra «$1,250» o «Lic.», pero la voz debe leer «mil doscientos cincuenta pesos» o «licenciada». Cuando una frase tiene cifras, siglas o símbolos, se guarda un `speakText`. El validador comprueba que exista en esos casos.

Las palabras del náhuatl y los nombres propios que la voz lee mal se corrigen con un **léxico** común (IPA), no frase por frase.

El `say` (respelling) **no** se le da a la voz: es ayuda visual para el estudiante.

### 5.4 Formato

[Recomendación]

- **Formato:** MP3 mono a 48 kbps y 24 kHz. Se reproduce en todos los navegadores, también en iOS Safari, y un clip pesa unos 15 KB.
- **Volumen:** normalizado a −16 LUFS, para que no haya saltos entre clips.
- **Silencio:** 100 ms al principio y al final.
- **Velocidad lenta sintética:** con `prosody rate="-25%"` en el servicio. No se estira el archivo.
- **Grabaciones:** se guarda el WAV original fuera del CDN, para poder volver a convertirlo.

### 5.5 Reproductor (ítem 9 y siguientes)

- Al abrir una lección se **precargan** sus clips: unos 40 clips son unos 600 KB. Así se cumple el inicio en menos de 200 ms.
- Botones: escuchar, repetir y lento. Repetir o escuchar en lento registra «con ayuda» (etapa 4).
- Transcripción visible u ocultable según la etapa (foundation §425: «visible → a petición → ninguna»).
- **Grabar y comparar** se hace solo en el navegador: la grabación no sale del dispositivo (S9, aceptación c; R25).

## 6. R16: almacenamiento

| Opción | Costo para menos de 1 GB | Entrega | A favor | En contra |
|---|---|---|---|---|
| **Bunny.net** (Storage + CDN) | Mínimo 1 USD al mes; 0.01 USD/GB entregado en Norteamérica | CDN propio, con dirección `*.b-cdn.net` lista para producción | Sencillo; **no necesita dominio propio**; barato | Un proveedor más |
| **Cloudflare R2** | Gratis dentro de 10 GB; **la salida no se cobra** | CDN de Cloudflare | Lo más barato a escala | Para producción necesita **dominio propio con DNS en Cloudflare**: la dirección `r2.dev` tiene límites y no usa caché |
| **AWS S3 + CloudFront** | CloudFront: 1 TB al mes gratis | CDN de AWS | Muy maduro; generoso | Más piezas que configurar |
| **Netlify** (archivos del sitio) | Sin costo de almacenamiento; **20 créditos por GB entregado** (≈ 0.13–0.20 USD; el precio se duplicó en abril de 2026) | CDN de Netlify | No añade proveedor | Con el plan gratis (300 créditos), unos 15 GB al mes pausan el sitio. Si el audio está en el repositorio, este crece con cada regeneración. *Large Media* ya no existe |
| Netlify Blobs | Sin precio por GB publicado | Solo a través de una función | Dentro de Netlify | No da direcciones públicas: cada audio pasa por una función |

[Recomendación]

- **Bunny.net:** funciona hoy, sin dominio propio, cuesta casi nada y saca el audio del repositorio.
- **Cloudflare R2**, si Addie compra un dominio para Sobremesa y pone su DNS en Cloudflare, porque a escala es más barato. Cambiar de uno a otro es solo volver a subir los archivos y cambiar una dirección base, porque los nombres son hashes.
- **Netlify solo para la prueba de 50 frases** y la primera muestra de Pre-A1. No para el banco completo.

Cálculo de tráfico de referencia:
- Una sesión usa unos 40 clips, unos 0.6 MB.
- 1,000 estudiantes con 20 sesiones al mes son unos 12 GB al mes.
- Eso cuesta unos 0.12 USD en Bunny, o unos 240 créditos de Netlify.

## 7. Aviso de voz sintética

Microsoft exige avisar que la voz es sintética, y es lo honesto en cualquier caso.

[Recomendación] Una línea en *Me → Acerca de* y en la ayuda del reproductor:

> Los ejemplos usan voces sintéticas mexicanas, generadas por computadora y revisadas de oído. Los sonidos de las primeras lecciones los grabaron hablantes del centro de México.

## 8. Calidad y revisión

| Momento | Qué se revisa | Quién |
|---|---|---|
| Antes de elegir el servicio | La prueba de 50 frases (§3.3) | Addie y, si es posible, un hablante mexicano |
| Cada lote sintético | El 10 % al azar, con un mínimo de 30 clips. Si el 2 % o más tiene errores, se revisa el lote entero | Revisión de oído; los errores se corrigen en el léxico o en el `speakText` |
| Antes de publicar Pre-A1 y A1 | 100 audios al azar, sin errores de sonido (S9, aceptación b) | Hablante del centro de México |
| Grabaciones nativas | El guion antes de grabar y una muestra después | Fonetista (Tarjeta 05 §16) |

## 9. Orden de trabajo (ítem 9)

1. Addie decide R15 y R16 (§10).
2. **Prueba de 50 frases** con los tres candidatos. Addie escucha y elige.
3. Script de generación, manifiesto y validador. Las pruebas usan audio falso: no se llama a ningún servicio en CI.
4. **Lote 1:** conceptos y ejemplos de Pre-A1 y A1 usados por la Tarjeta 05, sintéticos y revisados.
5. **Grabaciones nativas** de U01–U05, en paralelo a los pasos 3 y 4, porque es lo que más tarda: contratar, guion, grabar y revisar.
6. Reproductor con precarga, repetir y lento. Llega con el reproductor de lecciones (ítem 12), o antes en los mazos.
7. **Lote 2:** el resto de las tarjetas.

## 10. Decisiones para Addie

| # | Decisión | Recomendación | Alternativas |
|---|---|---|---|
| **AU1** (R15) | Servicio de voces sintéticas | **Azure AI Speech neural es-MX**, plan de pago, confirmado tras la prueba de 50 frases | Amazon Polly (solo 2 voces); ElevenLabs o Cartesia (más naturales, sin lento exacto, entrenan con el texto salvo que se pida lo contrario) |
| **AU2** (R15) | Cómo conseguir las grabaciones nativas | Locutores del centro de México contratados con **cesión escrita de derechos comerciales**, guion revisado por fonetista; presupuesto estimado de 1,000–4,000 USD | Banco con licencia, si existe uno mexicano de calidad; grabar con conocidos (sin garantía técnica) |
| **AU3** (R16) | Dónde guardar el audio | **Bunny.net**; R2 si se compra un dominio con DNS en Cloudflare | Netlify (sube el costo de ancho de banda y engorda el repositorio); S3 + CloudFront |
| **AU4** | Aviso de voz sintética | La línea de §7 | Otro texto |
| **AU5** | Formato | MP3 mono a 48 kbps, −16 LUFS | AAC o Opus (Opus en iOS es menos fiable) |
| **AU6** | Orden | §9: prueba → lote 1 y grabaciones en paralelo → reproductor → lote 2 | — |

## 11. Fuentes y límites de esta investigación

- **Cómo se obtuvieron los datos.** Se consultaron el 25/11/2026. La mayoría de las páginas de los proveedores no se pudieron abrir directamente desde el entorno de trabajo, así que los datos salen de extractos de las páginas oficiales en buscadores.
- **Precios de Azure.** La página oficial mostraba los precios en blanco, por eso aparecen como [Sin confirmar]. **Antes de pagar, hay que revisar las páginas de precios en un navegador.**
- **Páginas consultadas:**
  - **Azure:**
    - azure.microsoft.com/pricing/details/speech
    - learn.microsoft.com/azure/ai-services/speech-service/language-support
    - las páginas de SSML, voces HD, nota de transparencia y código de conducta de TTS
    - la página de privacidad de datos
  - **Amazon:**
    - aws.amazon.com/polly/pricing
    - docs.aws.amazon.com/polly/latest/dg/available-voices.html
    - la documentación de léxicos
    - aws.amazon.com/cloudfront/pricing
  - **Google:**
    - cloud.google.com/text-to-speech/pricing
    - docs.cloud.google.com/text-to-speech/docs/list-voices-and-types
    - las páginas de Gemini-TTS y de registro de datos
  - **ElevenLabs:** elevenlabs.io/pricing/api, los modelos, los términos de uso y el uso de datos para entrenamiento.
  - **Cartesia:** cartesia.ai/pricing, el registro de cambios de 2026, los términos y la privacidad.
  - **OpenAI:** developers.openai.com/api/docs/guides/text-to-speech (retiro de los modelos de voz).
  - **Almacenamiento y CDN:**
    - las páginas de precios de Netlify (créditos y ancho de banda)
    - la documentación de Netlify Blobs
    - el anuncio del fin de Large Media
    - los precios de Cloudflare R2
    - los precios de Bunny.net
  - **Grabaciones:** las tarifas de Voices.com y las ofertas públicas de Fiverr.
