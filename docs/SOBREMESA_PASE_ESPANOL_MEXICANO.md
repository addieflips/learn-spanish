# Pase de español mexicano (ítem 8 de la hoja de ruta)

**Estado:** cambios aplicados en este PR; **esperan la confirmación de Addie** (blueprint de fundación §13.4: «Addie confirms the list»). Fecha: 25/11/2026.

## 1. Qué se hizo

- Se leyeron las **6,697 tarjetas** de los 12 archivos de mazos (`src/lib/decks*.ts`), tarjeta por tarjeta, en cuatro lecturas independientes, más una búsqueda automática de palabras de España.
- Criterio: español del centro de México (Master Blueprint §3.4 y §6.1). Se corrige lo que es normal en España y poco natural en México. **No** se corrigen palabras panhispánicas normales en México (*piso* = planta, *autobús*, *billete* = papel moneda, *folio* = número de caso, *conducir* un programa).
- **Ningún id cambia.** Solo cambia el texto de la tarjeta; el progreso guardado sigue intacto.
- El mazo de contraste `local-ojo-espana-y-doble-sentido` es deliberado y no se tocó.
- Resultado: las tarjetas ya eran muy mexicanas. Lo que quedaba de España estaba casi todo en los **siete mazos originales** (`src/lib/decks.ts`).

## 2. Comprobación automática (Tarjeta 02, S7, aceptación b)

`tests/unit/mexican-spanish.test.ts` falla si una tarjeta usa, en la palabra o en el ejemplo, una palabra habitual en España y poco natural en México **sin etiqueta**. Cuenta como etiqueta una nota que nombra España o da la palabra mexicana.

- La lista cubre unas 30 palabras y formas: *coche, conducir, móvil, ordenador, zumo, patata, gafas, nevera, aparcar, bolígrafo, grifo, camarero, enfadarse, constipado, chaqueta, vale* como interjección, *¿diga?*, *vosotros* y las formas -áis/-éis, *coger*, *euros*, y *billete* en el sentido de boleto.
- Hay una prueba de la propia comprobación: detecta lo que debe y deja en paz los usos mexicanos (*billete de quinientos*, *no vale la pena*, *ríos*).
- Corre en CI con el resto de las pruebas. Si aparece una excepción real, se añade a `EXCEPTIONS` con su razón.

## 3. Decisiones para Addie

| # | Caso | Qué se hizo | Alternativa |
|---|---|---|---|
| MX1 | `viaje-billete` (Primer paso) enseñaba *billete* («ticket»). *Boleto* ya existe como tarjeta en otro mazo, y no se permiten duplicados | Ahora enseña **boleto redondo** («round-trip ticket»), con una nota sobre *boleto sencillo* y sobre *billete* = papel moneda | Dejar *billete* con la etiqueta «España» |
| MX2 | `viaje-todo-recto` → **todo derecho**. Se parece a la frase «Está todo derecho.» de otro mazo, pero no es igual | Cambiado | Dejar *todo recto* con etiqueta |
| MX3 | Buzón de voz formal: «mañana **por** la mañana» (y su gemela de tú, que explica el paso a «en la mañana») | **Sin cambio**: en registro formal es aceptable en México y la pareja lo usa para enseñar registro | Cambiar las dos tarjetas a «en la mañana» |
| MX4 | `frases-pedir-en-un-restaurante-tienen-menu-del-dia` | **Sin cambio**: también se usa en México, y la nota ya da *comida corrida* | Cambiar a *comida corrida* |
| MX5 | `avanzado-adjetivos-avanzados-2-fiable` | **Sin cambio**: es de nivel avanzado y la nota ya lo marca | Cambiar a *confiable* |
| MX6 | Notas nuevas en `gente-madre` y `gente-padre`, que llevan a *mamá* y *papá* | Añadidas. Solo dicen que *madre* aparece en expresiones fuertes, sin explicarlas (regla de contenido) | Quitarlas |
| MX7 | *fútbol* → **futbol** en 3 tarjetas | Cambiado. La RAE acepta las dos; los mazos ya decían que la tilde es de España | Dejar *fútbol* |

**Decisiones de pronunciación pendientes (N5)**, que el blueprint de fundación asigna a este ítem. Ninguna se cambió, y se recomienda **mantener las cuatro**:

1. *pijama* `pee-YAH-mah`: la forma mexicana común. Se puede mencionar *pee-HAH-mah* en la nota.
2. *mexica* `meh-SHEE-kah`: la nota ya lo explica.
3. *gmail* `YEE-mayl`.
4. El número de caso 48217 se lee como número completo.

## 4. Cambios aplicados

Las columnas muestran el texto en español; también se ajustaron la pronunciación y la traducción del ejemplo cuando cambió la palabra o el ejemplo.

| Tarjeta (id sin cambios) | Campo | Antes | Ahora |
|---|---|---|---|
| `comida-almuerzo` | inglés | lunch | late breakfast, brunch |
| `comida-almuerzo` | nota | In Spain the midday meal is often just la comida. | In Mexico el almuerzo is a hearty late breakfast, around 10 to 12; the main midday meal is la comida (2 to 4 p.m.). In Spain and much of Latin America almuerzo means lunch. |
| `comida-almuerzo` | ejemplo | El almuerzo es a las dos en punto. | Los domingos el almuerzo es a las once: chilaquiles con café. |
| `comida-queso` | ejemplo | Un bocadillo de queso manchego. | Una torta de queso manchego. |
| `comida-pollo` | ejemplo | El pollo al ajillo está buenísimo. | El pollo al mojo de ajo está buenísimo. |
| `comida-verduras` | ejemplo | Añade las verduras al final. | Agrega las verduras al final. |
| `comida-cafe` | ejemplo | Un café solo y un cortado. | Un americano y un café de olla, por favor. |
| `viaje-todo-recto` | ejemplo | Sigue todo recto hasta la plaza. | Sigue derecho hasta la plaza. |
| `viaje-todo-recto` | palabra | todo recto | todo derecho |
| `viaje-todo-recto` | nota | — | Mexico says (todo) derecho; Spain says todo recto. |
| `viaje-derecha` | ejemplo | Gira a la derecha en el semáforo. | Da vuelta a la derecha en el semáforo. |
| `viaje-llegada` | ejemplo | La llegada se ha retrasado una hora. | La llegada se retrasó una hora. |
| `tiempo-semana` | ejemplo | La semana que viene voy a Cádiz. | La semana que entra voy a Veracruz. |
| `gente-madre` | nota | — | In everyday Mexican speech people say mi mamá. Madre sounds formal and turns up in many strong slang expressions, so use mamá in conversation. |
| `gente-padre` | nota | Los padres means "the parents", not "the fathers". | Los padres means "the parents", not "the fathers". Day to day Mexicans say mi papá and mis papás; ¡qué padre! means "how cool!". |
| `gente-hija` | ejemplo | Su hija empieza el colegio. | Su hija ya entra a la primaria. |
| `verbos-tener` | ejemplo | Tengo dos entradas de más. | Tengo dos boletos de más. |
| `ciudad-plaza` | ejemplo | Nos vemos en la plaza mayor. | Nos vemos en la plaza principal. |
| `ciudad-barrio` | nota | Roll the double r. | Roll the double r. In Mexican cities the everyday word for a neighbourhood is la colonia; barrio is used for old, traditional neighbourhoods and has a warm, close-knit feel. |
| `ciudad-llave` | ejemplo | Olvidé las llaves dentro. | Se me olvidaron las llaves adentro. |
| `ciudad-ascensor` | palabra | ascensor | elevador |
| `ciudad-ascensor` | inglés | lift / elevator | elevator |
| `ciudad-ascensor` | nota | El elevador in much of Latin America. | Mexico says elevador; Spain says ascensor. |
| `ciudad-ascensor` | ejemplo | El ascensor está averiado otra vez. | El elevador está descompuesto otra vez. |
| `saludos-perdon` | nota | The all-purpose word for squeezing past someone. | For bumping into someone or a small slip. To squeeze past someone, Mexicans usually say con permiso. |
| `verbos-accion-escuchar` | nota | No word for "to" needed: escucho la radio. | No word for "to" needed: escucho el radio. |
| `basico-salud-farmacia` | ejemplo | ¿Hay una farmacia de guardia cerca de aquí? | ¿Hay una farmacia de 24 horas cerca de aquí? |
| `basico-el-cuerpo-cabello` | ejemplo | Mi hermana tiene el cabello largo y rizado. | Mi hermana tiene el cabello largo y chino. |
| `basico-nombres-y-presentaciones-estoy-casada` | ejemplo | Estoy casada desde hace cinco años con un chico de Puebla. | Estoy casada desde hace cinco años con un muchacho de Puebla. |
| `basico-verbos-comunes-1-jugar` | nota | Mexico says jugar fútbol (Spain adds 'al'). For instruments use tocar. | Mexico says jugar futbol (Spain adds 'al'). For instruments use tocar. |
| `basico-verbos-comunes-1-jugar` | ejemplo | Los niños juegan fútbol en la calle todas las tardes. | Los niños juegan futbol en la calle todas las tardes. |
| `basico-la-casa-enchufe` | inglés | plug / outlet | plug (on a cord) |
| `gramatica-plurales-canciones` | ejemplo | Mi abuela sabe todas las canciones de la radio. | Mi abuela se sabe todas las canciones del radio. |
| `gramatica-mi-tu-su-este-ese-esos-ninos` | ejemplo | Esos niños juegan fútbol en la calle todas las tardes. | Esos niños juegan futbol en la calle todas las tardes. |
| `viaje-billete` | palabra | billete | boleto redondo |
| `viaje-billete` | inglés | ticket | round-trip ticket |
| `viaje-billete` | nota | Latin America generally says el boleto or el pasaje. | In Mexico a ticket is el boleto; one way is un boleto sencillo. Spain says billete, but in Mexico un billete is a banknote: un billete de quinientos. |
| `viaje-billete` | ejemplo | Un billete de ida y vuelta, por favor. | Un boleto redondo a Puebla, por favor. |
| `frases-de-compras-cuanto-cuestan-los-tomates` | palabra | ¿Cuánto cuestan los tomates? | ¿Cuánto cuestan los jitomates? |
| `frases-de-compras-cuanto-cuestan-los-tomates` | nota | Plural: cuestan for more than one thing. At the market you'll also hear jitomates. | Plural: cuestan for more than one thing. In central Mexico the red tomato is el jitomate; at the market, tomate on its own often means the green tomatillo. |
| `frases-hacer-planes-te-paso-a-buscar` | palabra | ¿Te paso a buscar? | ¿Te paso a recoger? |
| `frases-avanzado-hablar-de-ti-cuanto-mas-practico-mas-me-gusta` | nota | Cuanto más…, más…: the more…, the more…. In Mexico you'll also hear entre más. | Cuanto más…, más…: the more…, the more…. Correct everywhere, but in everyday Mexican speech mientras más or entre más is more common: mientras más practico, más me gusta. |
| `extra-tecnologia-viajes-y-emergencias-socorro` | nota | A desperate cry for help, stronger than auxilio; also a noun meaning aid or rescue. | A cry for help, and also a noun meaning aid or rescue. In Mexico the usual shout is ¡Auxilio!; ¡Socorro! is understood but sounds more Spanish or literary. |
| `extra-ideas-y-conceptos-2-juego` | nota | In Mexico also a match: el juego del América. Spain says partido. | In Mexico also a match: el juego del América. Partido is just as common in Mexico. |
| `avanzado-expresiones-naturales-por-las-dudas` | palabra | por las dudas | por si las dudas |
| `avanzado-expresiones-naturales-por-las-dudas` | ejemplo | Llévate un suéter por las dudas, en la noche hace frío. | Llévate un suéter por si las dudas, en la noche hace frío. |
| `medio-falsos-amigos-constipado` | ejemplo | Ando constipado y no puedo respirar bien por la nariz. | En España, «estoy constipado» quiere decir que tienes un resfriado. |
| `medio-falsos-amigos-constipado` | inglés | stuffed up / having a head cold | having a cold (Spain) / stuffed up |
| `medio-en-el-medico-me-duele-el-estomago` | ejemplo | Me duele el estómago después de comer; creo que fue el marisco. | Me duele el estómago después de comer; creo que fueron los mariscos. |
| `medio-mas-verbos-3-sacar` | nota | Sacar buenas notas = get good grades; sacar una foto = take a photo. | Sacar buenas calificaciones = get good grades (Mexico says calificaciones; notas is more Spain); sacar una foto = take a photo. |
| `medio-hacer-planes-quedamos-a-las-cinco` | nota | Quedar here means to agree to meet; also quedamos en que… (we agreed that…). | Quedar here means to agree to meet; in Mexico you'll also hear quedamos de vernos a las cinco. Also quedamos en que… (we agreed that…). |
| `trabajo-recursos-humanos-contrato-indefinido` | palabra | contrato indefinido | contrato por tiempo indeterminado |
| `trabajo-recursos-humanos-contrato-indefinido` | nota | Also called contrato de planta or de base in Mexico. | Mexico's legal term (Ley Federal del Trabajo); at the office people say contrato de planta or de base. Spain says contrato indefinido. |
| `trabajo-recursos-humanos-contrato-indefinido` | ejemplo | Lo que busco es estabilidad, o sea, un contrato indefinido. | Lo que busco es estabilidad, o sea, un contrato por tiempo indeterminado. |
| `trabajo-terminos-de-oficina-adicionales-media-jornada` | palabra | media jornada | medio tiempo |
| `trabajo-terminos-de-oficina-adicionales-media-jornada` | nota | Medio tiempo is the more common Mexican term for a part-time job. | The usual Mexican term: un empleo de medio tiempo. Spain says media jornada. Its pair is tiempo completo. |
| `trabajo-terminos-de-oficina-adicionales-media-jornada` | ejemplo | Busco un empleo de media jornada mientras termino la carrera. | Busco un empleo de medio tiempo mientras termino la carrera. |
| `trabajo-terminos-de-oficina-adicionales-media-jornada` | artículo | la | el |
| `trabajo-ventas-y-mercadotecnia-seguimiento-de-ventas` | ejemplo | Hacemos seguimiento de ventas con una llamada a los tres días. | Para el seguimiento de ventas, le marcamos al cliente a los tres días. |
| `trabajo-mensajes-al-equipo-podemos-hablar-despues-de-la-junta` | nota | Junta is the Mexican word for a meeting; Spain says reunión. | Junta is the everyday Mexican word for a work meeting; reunión is also normal in Mexico, and it's the usual word in Spain. |
| `trabajo-oficina-y-administracion-sala-de-juntas` | nota | Junta = meeting in Mexico; Spain says reunión and sala de reuniones. | Junta = meeting in Mexico, so the room is la sala de juntas; Spain says sala de reuniones. Reunión is also normal in Mexico. |
| `trabajo-tecnologia-y-sistemas-celda` | nota | A spreadsheet cell, and also a jail cell. A phone's cell is la célula. | A spreadsheet cell, and also a jail cell. A cell phone is el celular; a living cell is la célula. |
| `trabajo-bienestar-y-aceites-esenciales-diluir` | nota | Takes an accent in some forms: diluyo, diluí, dilúyalo. | Adds a y in some forms (diluyo, diluyó); the command dilúyalo takes a written accent. |

## 5. Revisado y sin cambio

Estos casos se revisaron y se dejaron igual, porque ya tienen etiqueta o el uso es normal en México:

- **Formas de España ya etiquetadas, sin duplicar tarjetas:** *ducharse* (ya existe *bañarse*), *echar de menos* (*extrañar*), *darse prisa* (*apurarse*), *hacer cola* (*hacer fila*), *coche* (con nota y con *carro* en el mismo mazo), *conducir* (nota a *manejar*), *alquilar* (nota a *rentar*), *añadir* (nota a *agregar*).
- **Nivel avanzado, ya etiquetadas:** *agobiado*, *agobio*, *fiable*.
- **Usos mexicanos o panhispánicos:**
  - *billete* como papel moneda;
  - *conductor* (registro de noticias y policía);
  - *vale la pena*, *más vale que*, *vale oro*;
  - *autobús*;
  - *piso* como planta;
  - *folio*;
  - *reunión* (también normal en México);
  - *fallo* (resolución judicial);
  - *contrato temporal*;
  - *cocido* (caldo de res en el norte).
