# Informe de calidad del vocabulario

Generado por `npm run report:vocabulary` a partir del catálogo (`src/lib/vocabulary/`). Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9). Los errores hacen fallar la integración continua; los avisos se revisan aquí.

Regla del estándar: [SOBREMESA_ESTANDAR_DE_VOCABULARIO.md](SOBREMESA_ESTANDAR_DE_VOCABULARIO.md) §14.

## 1. Resumen

| Dato | Valor |
|---|---|
| Entradas | 6653 |
| Sentidos (conceptos) | 6672 |
| Alias (duplicados guardados bajo un solo concepto) | 19 |
| Formas (género, artículo, plural, verbo) | 2637 |
| Ejemplos | 6681 |
| Variantes regionales | 219 |
| Relaciones | 8 |
| Colocaciones | 10 |
| Grupos pedagógicos | 10 |
| Enlaces con lecciones de la Tarjeta 05 | 1527 |
| Errores | 0 |
| Avisos | 268 |

## 2. Cobertura de los campos

Los campos opcionales se completan poco a poco, empezando por el vocabulario de Pre-A1 y A1. Un porcentaje bajo no es un error: indica el trabajo pendiente.

| Campo | Sentidos con el campo | Porcentaje |
|---|---|---|
| Nivel MCER asignado (desde el currículo) | 676 | 10 % |
| Categoría | 6603 | 99 % |
| Definición en español | 8 | 0 % |
| IPA | 2 | 0 % |
| Sílaba tónica | 3628 | 55 % |
| Dos ejemplos o más | 7 | 0 % |
| Colocaciones | 6 | 0 % |
| Situación | 96 | 1 % |
| Frecuencia y prioridad | 8 | 0 % |
| Audio | 0 | 0 % |
| Imagen | 0 | 0 % |

## 3. Niveles

El nivel solo se asigna con una razón (Tarjeta 06 §2E). Hoy viene del currículo de Pre-A1 y A1; el resto queda «sin asignar» hasta que lo decida el currículo de cada nivel o una revisión.

| Nivel | Sentidos |
|---|---|
| Pre-A1 | 232 |
| A1 | 444 |
| A2 | 0 |
| B1 | 0 |
| B2 | 0 |
| C1 | 0 |
| C2 | 0 |
| Sin asignar | 5977 |

## 4. Categorías

| Categoría | Sentidos |
|---|---|
| Trabajo y estudios | 1348 |
| Acciones y actividades | 927 |
| Interacción social y conversaciones | 867 |
| Descripciones y características | 377 |
| Ideas y conceptos | 278 |
| Palabras para unir y relacionar | 265 |
| Personas y relaciones | 258 |
| Compras y dinero | 250 |
| Hogar y objetos cotidianos | 217 |
| Tiempo, fechas y calendario | 206 |
| Salud y bienestar | 205 |
| Tecnología y comunicación | 178 |
| Comida y bebidas | 177 |
| Emociones y sentimientos | 169 |
| Ocio, deportes y cultura | 159 |
| Naturaleza y medioambiente | 146 |
| Sociedad, noticias y gobierno | 144 |
| Transporte y desplazamientos | 107 |
| Lugares y ubicaciones | 88 |
| Cuerpo y cuidado personal | 76 |
| Números y cantidades | 71 |
| (sin categoría) | 50 |
| Ropa y accesorios | 38 |
| Animales | 36 |
| Colores y formas | 16 |

## 5. Palabras del currículo que todavía no están en el catálogo

Términos que las lecciones de la Tarjeta 05 nombran y que no coinciden con ningún sentido (0). Algunos son metalenguaje o fórmulas que no necesitan entrada; los demás son trabajo de contenido (ítem 10 del blueprint). **No se crean automáticamente:** cada entrada nueva entra como «borrador» y se revisa (estándar §16).

**Introducidas como productivos (0):** ninguna

**Introducidas como receptivos (0):** ninguna

**Coincidencias ambiguas (0),** enlazadas al primer candidato y marcadas para revisión: ninguna

**Entradas en borrador que esperan revisión (0 usos en lecciones):** ninguna

**Entradas nuevas** (`data/new-entries.ts`): 119 en total, 0 en borrador, 119 revisadas, 0 aprobadas.

**Términos que no son objetivos de vocabulario** (85 usos; `data/curriculum-decisions.ts`):

| Razón | Términos |
|---|---|
| Gramática: un artículo, una terminación, una contracción o una forma conjugada que se enseña como gramática | *un*, *el*, *-o/-a*, *-ar*, *al*, *del*, *de él*, *de ella*, *de usted*, *de ellos*, *de ustedes*, *e*, *i-*, *hi-*, *u*, *o-*, *ho-*, *a mí*, *a ti* |
| Metalenguaje: un término para hablar de la lengua (sílaba, sujeto), no vocabulario de comunicación | *sílaba tónica*, *sílaba*, *sílaba abierta*, *sílaba cerrada*, *diptongo*, *vocal abierta*, *vocal cerrada*, *hiato*, *sílaba átona*, *aguda*, *llana (grave)*, *esdrújula*, *llana*, *signos de interrogación*, *signos de exclamación*, *nombre propio*, *masculino*, *femenino*, *singular*, *plural*, *concordancia*, *infinitivo*, *raíz*, *conjugar*, *sujeto*, *predicado* |
| Nombre propio de persona o de lugar, usado para practicar sonidos o tildes | *Toluca*, *Durango*, *Morelos*, *Monterrey*, *López*, *Pérez*, *Martínez*, *González*, *Hernández*, *Gómez* |
| Fragmento de un bloque («a la», «al…?»), cubierto por el bloque completo o por la gramática | *a la*, *a las*, *al…?* |
| Forma de otra variedad (España) o abreviatura de chat que solo se reconoce; está en las variantes o en la lección | *patata*, *vosotros*, *vosotras*, *vuestro*, *entradas*, *q*, *xq*, *tmb*, *gafas*, *zumo*, *móvil*, *ordenador*, *queréis* |
| Palabra que solo ilustra un sonido o un contraste en una lección de pronunciación, sin objetivo de vocabulario | *masa*, *paso*, *goma*, *col* |

## 6. Resultados de las comprobaciones

| Comprobación | Área | Gravedad | Casos |
|---|---|---|---|
| El ejemplo no muestra la palabra (`ejemplo-sin-palabra`) | Contenido pedagógico | aviso | 167 |
| Sentido sin categoría (`sin-categoria`) | Organización | aviso | 50 |
| Traducción igual al español o verbo sin «to» (`traduccion`) | Traducciones | aviso | 28 |
| El mismo ejemplo en varios sentidos (`ejemplo-repetido`) | Contenido pedagógico | aviso | 17 |
| Palabra habitual en España y poco natural en México, sin etiqueta regional (`variante-de-espana`) | Español mexicano | aviso | 4 |
| Terminación que no suele ir con ese género (puede ser una excepción real) (`genero-dudoso`) | Gramática | aviso | 2 |

Sin casos: `id-duplicado`, `valor-invalido`, `referencia-rota`, `publicacion`, `articulo-genero`, `registro`, `nivel-sin-fuente`, `signos`, `entrada-nueva`, `duplicado-probable`, `plural-dudoso`, `vosotros`, `definicion-compleja`, `grupo-pobre`, `enlace-ambiguo`.

### El ejemplo no muestra la palabra (167)

- `colores-rojo` «rojo» no aparece en «¿Me pasas la salsa roja?»
- `descripciones-malo` «malo» no aparece en «Hoy fue un mal día, pero mañana será mejor.»
- `animales-pez` «pez» no aparece en «Hay peces de colores en el arrecife.»
- `ciudad-supermercado` «supermercado» no aparece en «Paso al súper por leche.»
- `verbos-accion-soltar` «soltar» no aparece en «¡No sueltes la mano de tu hermanito!»
- `verbos-accion-apretar` «apretar» no aparece en «Aprieta el botón verde para abrir.»
- `naturaleza-volcan` «volcán» no aparece en «Desde Puebla se ve el Popocatépetl.»
- `basico-verbos-comunes-1-haber` «haber» no aparece en «Hemos comido tacos en ese puesto muchas veces.»
- `basico-verbos-comunes-1-acostarse` «acostarse» no aparece en «Los niños se acuestan temprano entre semana.»
- `basico-verbos-comunes-1-vestirse` «vestirse» no aparece en «Vístete rápido, que ya vamos tarde.»
- `basico-verbos-comunes-1-sentarse` «sentarse» no aparece en «Siéntese, por favor, el doctor ya la va a atender.»
- `basico-verbos-comunes-1-jugar` «jugar» no aparece en «Los niños juegan fútbol en la calle todas las tardes.»
- `basico-verbos-comunes-1-morir` «morir» no aparece en «Mi abuelo murió hace dos años, en diciembre.»
- `basico-verbos-comunes-1-sonreir` «sonreír» no aparece en «La enfermera sonrió para tranquilizar al niño.»
- `basico-verbos-comunes-1-volver` «volver» no aparece en «Vuelvo en diez minutos, voy por el pan.»
- `basico-verbos-comunes-1-seguir` «seguir» no aparece en «Siga derecho dos cuadras y ahí está la farmacia.»
- `basico-verbos-comunes-1-empezar` «empezar» no aparece en «La clase empieza a las ocho en punto.»
- `basico-verbos-comunes-2-costar` «costar» no aparece en «¿Cuánto cuesta el kilo de tortillas?»
- `basico-verbos-comunes-2-recordar` «recordar» no aparece en «¿Recuerdas el nombre del mesero de ayer?»
- `basico-verbos-comunes-2-acordarse` «acordarse» no aparece en «No me acuerdo dónde dejé el boleto.»
- `basico-verbos-comunes-2-sentir` «sentir» no aparece en «Siento un dolor aquí, en el lado derecho.»
- `basico-verbos-comunes-2-sentirse` «sentirse» no aparece en «¿Cómo te sientes hoy? ¿Ya se te quitó la fiebre?»
- `basico-verbos-comunes-2-amar` «amar» no aparece en «Amo a mi familia más que a nada en el mundo.»
- `basico-verbos-comunes-2-contar` «contar» no aparece en «Cuéntame cómo te fue en la entrevista.»
- `basico-verbos-comunes-3-cerrar` «cerrar» no aparece en «Cierra bien la puerta cuando salgas, por favor.»
- `basico-verbos-comunes-3-despertar` «despertar» no aparece en «Me despierto a las seis para ir al trabajo.»
- `basico-verbos-comunes-3-despedirse` «despedirse» no aparece en «Ya me despido, mañana tengo que madrugar.»
- `basico-verbos-comunes-3-agradecer` «agradecer» no aparece en «Le agradezco mucho su paciencia, señora.»
- `basico-adjetivos-1-frio` «frío» no aparece en «La sopa ya está fría, ¿la calentamos?»
- `basico-adjetivos-2-caro` «caro» no aparece en «Las fresas están muy caras en esta temporada.»
- `basico-adjetivos-2-seco` «seco» no aparece en «La ropa ya está seca, hay que doblarla.»
- `basico-sentimientos-tener-miedo` «tener miedo» no aparece en «Mi hijo tiene miedo de dormir con la luz apagada.»
- `basico-sentimientos-tener-ganas-de` «tener ganas de» no aparece en «¿Tienes ganas de ir al cine esta noche?»
- `basico-sentimientos-tener-sed` «tener sed» no aparece en «Los albañiles tienen sed; llévales agua fresca, por favor.»
- `basico-sentimientos-tener-sueno` «tener sueño» no aparece en «La niña ya tiene sueño; vamos a acostarla.»
- `basico-sentimientos-tener-razon` «tener razón» no aparece en «Tienes razón, la tienda cierra a las ocho.»
- `verbos-ser` «ser» no aparece en «Soy profesora de música.»
- `verbos-ir` «ir» no aparece en «Voy a llamarte esta noche.»
- `verbos-querer` «querer» no aparece en «Quiero aprender más rápido.»
- `verbos-poder` «poder» no aparece en «¿Puedes repetirlo más despacio?»
- `verbos-saber` «saber» no aparece en «No sé cómo se dice eso.»
- `verbos-decir` «decir» no aparece en «¿Cómo se dice "spoon" en español?»
- `verbos-venir` «venir» no aparece en «¿Vienes con nosotros?»
- `verbos-ver` «ver» no aparece en «Nos vemos el jueves.»
- `verbos-dar` «dar» no aparece en «Me da igual, elige tú.»
- `verbos-conocer` «conocer» no aparece en «No conozco Guanajuato, ¿vale la pena?»
- `verbos-pensar` «pensar» no aparece en «Pienso que va a llover.»
- `verbos-oir` «oír» no aparece en «No te oigo bien, hay mucho ruido.»
- `verbos-dormir` «dormir» no aparece en «Duermo mejor con la ventana abierta.»
- `verbos-almorzar` «almorzar» no aparece en «Los sábados almuerzo chilaquiles.»
- `verbos-comenzar` «comenzar» no aparece en «Comienzo un trabajo nuevo el lunes.»
- `verbos-perder` «perder» no aparece en «Siempre pierdo los lentes.»
- `verbos-mentir` «mentir» no aparece en «No te miento, la vi ayer.»
- `verbos-servir` «servir» no aparece en «Yo sirvo el café, tú siéntate.»
- `verbos-mover` «mover» no aparece en «¿Me ayudas? No muevo este sillón yo sola.»
- `verbos-volar` «volar» no aparece en «Vuelo a Mérida el viernes.»
- `verbos-reir` «reír» no aparece en «Siempre me río con tus historias.»
- `verbos-encontrar` «encontrar» no aparece en «No encuentro mi celular.»
- `verbos-tener-que` «tener que» no aparece en «Tengo que irme, mañana entro temprano.»
- `verbos-mas-adquirir` «adquirir» no aparece en «La empresa adquiere equipo nuevo cada año.»
- … y 107 más.

### Sentido sin categoría (50)

- `medio-falsos-amigos-libreria` «librería» (medio-falsos-amigos)
- `medio-falsos-amigos-lectura` «lectura» (medio-falsos-amigos)
- `medio-falsos-amigos-asistir` «asistir» (medio-falsos-amigos)
- `medio-falsos-amigos-grabar` «grabar» (medio-falsos-amigos)
- `medio-falsos-amigos-pariente` «pariente» (medio-falsos-amigos)
- `medio-falsos-amigos-constipado` «constipado» (medio-falsos-amigos)
- `medio-falsos-amigos-fabrica` «fábrica» (medio-falsos-amigos)
- `medio-falsos-amigos-tela` «tela» (medio-falsos-amigos)
- `medio-falsos-amigos-introducir` «introducir» (medio-falsos-amigos)
- `medio-falsos-amigos-sensible` «sensible» (medio-falsos-amigos)
- `medio-falsos-amigos-sensato` «sensato» (medio-falsos-amigos)
- `medio-mas-sustantivos-aviso` «aviso» (medio-mas-sustantivos)
- `medio-mas-sustantivos-cartel` «cartel» (medio-mas-sustantivos)
- `medio-mas-sustantivos-letrero` «letrero» (medio-mas-sustantivos)
- `medio-mas-sustantivos-senal` «señal» (medio-mas-sustantivos)
- `medio-mas-sustantivos-cola` «cola» (medio-mas-sustantivos)
- `medio-mas-sustantivos-fila` «fila» (medio-mas-sustantivos)
- `medio-mas-sustantivos-lado` «lado» (medio-mas-sustantivos)
- `medio-mas-sustantivos-borde` «borde» (medio-mas-sustantivos)
- `medio-mas-sustantivos-fondo` «fondo» (medio-mas-sustantivos)
- `medio-mas-sustantivos-punta` «punta» (medio-mas-sustantivos)
- `medio-mas-sustantivos-orilla` «orilla» (medio-mas-sustantivos)
- `medio-mas-sustantivos-superficie` «superficie» (medio-mas-sustantivos)
- `medio-mas-sustantivos-pedazo` «pedazo» (medio-mas-sustantivos)
- `medio-mas-sustantivos-trozo` «trozo» (medio-mas-sustantivos)
- `medio-mas-sustantivos-monton` «montón» (medio-mas-sustantivos)
- `medio-mas-sustantivos-grupo` «grupo» (medio-mas-sustantivos)
- `medio-mas-sustantivos-par` «par» (medio-mas-sustantivos)
- `medio-mas-sustantivos-docena` «docena» (medio-mas-sustantivos)
- `medio-mas-sustantivos-resto` «resto» (medio-mas-sustantivos)
- `medio-mas-sustantivos-total` «total» (medio-mas-sustantivos)
- `medio-mas-sustantivos-promedio` «promedio» (medio-mas-sustantivos)
- `medio-mas-sustantivos-porcentaje` «porcentaje» (medio-mas-sustantivos)
- `medio-mas-sustantivos-medida` «medida» (medio-mas-sustantivos)
- `medio-mas-sustantivos-milla` «milla» (medio-mas-sustantivos)
- `medio-mas-sustantivos-temporada` «temporada» (medio-mas-sustantivos)
- `medio-mas-sustantivos-epoca` «época» (medio-mas-sustantivos)
- `medio-mas-sustantivos-siglo` «siglo» (medio-mas-sustantivos)
- `medio-mas-sustantivos-decada` «década» (medio-mas-sustantivos)
- `medio-mas-sustantivos-fecha-de-nacimiento` «fecha de nacimiento» (medio-mas-sustantivos)
- `medio-mas-sustantivos-direccion` «dirección» (medio-mas-sustantivos)
- `medio-mas-sustantivos-codigo-postal` «código postal» (medio-mas-sustantivos)
- `medio-mas-sustantivos-firma` «firma» (medio-mas-sustantivos)
- `medio-mas-sustantivos-identificacion` «identificación» (medio-mas-sustantivos)
- `medio-mas-sustantivos-credencial` «credencial» (medio-mas-sustantivos)
- `medio-mas-sustantivos-tramite` «trámite» (medio-mas-sustantivos)
- `medio-mas-sustantivos-cita-previa` «cita previa» (medio-mas-sustantivos)
- `medio-mas-sustantivos-formulario` «formulario» (medio-mas-sustantivos)
- `medio-mas-sustantivos-requisito` «requisito» (medio-mas-sustantivos)
- `medio-mas-sustantivos-permiso` «permiso» (medio-mas-sustantivos)

### Traducción igual al español o verbo sin «to» (28)

- `basico-pronombres-me` Traducción igual al español: «me»
- `basico-lugares-yucatan` Traducción igual al español: «Yucatán»
- `basico-lugares-veracruz` Traducción igual al español: «Veracruz»
- `basico-lugares-cancun` Traducción igual al español: «Cancún»
- `basico-salud-911` Traducción igual al español: «911 (emergency number)»
- `verbos-hay` Verbo sin «to»: «there is, there are»
- `medio-con-los-ninos-comparte` Verbo sin «to»: «share»
- `medio-adjetivos-utiles-2-terrible` Traducción igual al español: «terrible»
- `medio-adjetivos-utiles-2-horrible` Traducción igual al español: «horrible»
- `extra-adjetivos-1-civil` Traducción igual al español: «civil»
- `extra-adjetivos-1-cruel` Traducción igual al español: «cruel»
- `extra-adjetivos-2-invisible` Traducción igual al español: «invisible»
- `extra-adjetivos-2-local` Traducción igual al español: «local»
- `extra-adjetivos-2-noble` Traducción igual al español: «noble»
- `extra-adjetivos-2-normal` Traducción igual al español: «normal»
- `extra-adjetivos-2-popular` Traducción igual al español: «popular»
- `extra-adjetivos-2-rural` Traducción igual al español: «rural»
- `extra-adjetivos-2-tropical` Traducción igual al español: «tropical»
- `extra-adjetivos-2-visible` Traducción igual al español: «visible»
- `avanzado-adjetivos-avanzados-1-crucial` Traducción igual al español: «crucial»
- `avanzado-adjetivos-avanzados-1-indispensable` Traducción igual al español: «indispensable»
- `avanzado-adjetivos-avanzados-1-notable` Traducción igual al español: «notable»
- `avanzado-adjetivos-avanzados-2-flexible` Traducción igual al español: «flexible»
- `avanzado-adjetivos-avanzados-2-vulnerable` Traducción igual al español: «vulnerable»
- `avanzado-leyes-y-gobierno-legal` Traducción igual al español: «legal»
- `avanzado-medios-y-noticias-viral` Traducción igual al español: «viral»
- `trabajo-adjetivos-profesionales-formal` Traducción igual al español: «formal»
- `trabajo-adjetivos-profesionales-adaptable` Traducción igual al español: «adaptable»

### El mismo ejemplo en varios sentidos (17)

- `saludos-por-favor` «un café con leche por favor» en saludos-por-favor, palabras-con
- `comida-desayuno` «el desayuno se sirve hasta las once» en comida-desayuno, tiempo-once
- `frases-tengo-tengo-que-tengo-dolor-de-estomago` «tengo dolor de cabeza» en frases-tengo-tengo-que-tengo-dolor-de-estomago, cuerpo-cabeza
- `frases-voy-vengo-vienes-conmigo` «vienes con nosotros» en frases-voy-vengo-vienes-conmigo, verbos-venir
- `frases-hay-hay-un-bano-por-aqui` «hay un cajero por aquí» en frases-hay-hay-un-bano-por-aqui, dinero-cajero
- `frases-en-casa-lavate-los-dientes-antes-de-dormir` «lávate las manos antes de comer» en frases-en-casa-lavate-los-dientes-antes-de-dormir, tiempo-antes-de, cuerpo-mano
- `ciudad-bano` «el baño está al fondo a la derecha» en ciudad-bano, medio-mas-sustantivos-fondo
- `palabras-por` «gracias por la ayuda» en palabras-por, frases-medio-por-y-para-gracias-por-todo
- `basico-familia-y-personas-prima` «mi prima se casa en diciembre en guadalajara» en basico-familia-y-personas-prima, basico-verbos-comunes-3-casarse
- `basico-conectores-y-palabras-utiles-que` «creo que la farmacia cierra a las nueve» en basico-conectores-y-palabras-utiles-que, basico-verbos-comunes-2-creer
- `basico-comida-mantequilla` «unta mantequilla en el pan antes de meterlo al horno» en basico-comida-mantequilla, extra-verbos-4-untar
- `basico-verbos-comunes-2-cargar` «me ayudas a cargar las bolsas del súper» en basico-verbos-comunes-2-cargar, basico-verbos-comunes-3-ayudar
- `basico-verbos-comunes-3-aceptar` «aceptan tarjeta de crédito o solo efectivo» en basico-verbos-comunes-3-aceptar, avanzado-finanzas-personales-tarjeta-de-credito
- `medio-mas-verbos-3-guardar` «guarda las tortillas en el refri para que no se echen a perder» en medio-mas-verbos-3-guardar, local-ojo-espana-y-doble-sentido-refrigerador-refri
- `medio-conectores-con-tal-de-que` «te presto el carro con tal de que lo cuides» en medio-conectores-con-tal-de-que, frases-avanzado-de-usted-4-le-presto-el-carro-con-tal-de-que-lo-cuide
- `frases-avanzado-busco-a-alguien-que-busco-un-departamento-que-tenga-do` «busco un departamento que tenga estacionamiento» en frases-avanzado-busco-a-alguien-que-busco-un-departamento-que-tenga-do, frases-avanzado-dinero-y-vivienda-busco-un-departamento-que-acepte-mas
- `trabajo-servicio-al-cliente-verificacion` «le enviamos un código de verificación a su celular» en trabajo-servicio-al-cliente-verificacion, trabajo-tecnologia-y-sistemas-codigo-de-verificacion

### Palabra habitual en España y poco natural en México, sin etiqueta regional (4)

- `viaje-billete` «billete»: en México se dice «boleto»
- `ciudad-ascensor` «ascensor»: en México se dice «elevador»
- `basico-verbos-comunes-3-conducir` «conducir»: en México se dice «manejar»
- `basico-transporte-y-direcciones-coche` «coche»: en México se dice «carro»

### Terminación que no suele ir con ese género (puede ser una excepción real) (2)

- `trabajo-contabilidad-y-finanzas-iva` «el iva»: masculino terminado en -a
- `v-depa` «el depa»: masculino terminado en -a
