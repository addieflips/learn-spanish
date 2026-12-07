# Informe de calidad del vocabulario

Generado por `npm run report:vocabulary` a partir del catálogo (`src/lib/vocabulary/`). Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9). Los errores hacen fallar la integración continua; los avisos se revisan aquí.

Regla del estándar: [SOBREMESA_ESTANDAR_DE_VOCABULARIO.md](SOBREMESA_ESTANDAR_DE_VOCABULARIO.md) §14.

## 1. Resumen

| Dato | Valor |
|---|---|
| Entradas | 6740 |
| Sentidos (conceptos) | 6760 |
| Alias (duplicados guardados bajo un solo concepto) | 19 |
| Formas (género, artículo, plural, verbo) | 2671 |
| Ejemplos | 8105 |
| Variantes regionales | 222 |
| Relaciones | 8 |
| Colocaciones | 354 |
| Grupos pedagógicos | 49 |
| Enlaces con lecciones (Tarjeta 05 y código de las lecciones) | 2672 |
| Entradas por tipo | expresion 776 · palabra 4357 · pregunta 386 · frase 1036 · colocacion 121 · patron 64 |
| Especialización profesional | 1359 sentidos |
| Con función comunicativa | 1021 |
| Con prioridad del currículo (VF1) | 1374 |
| Con prerrequisitos | 327 |
| Diálogos de las lecciones indexados | 1179 (2946 líneas) |
| Mazos como vistas (con unidades sugeridas) | 285 (85) |
| Errores frecuentes del inglés (publicados / borradores) | 0 / 21 |
| Cambios registrados (significativos) | 0 (0) |
| Errores | 0 |
| Avisos | 192 |

## 2. Cobertura de los campos

Los campos opcionales se completan poco a poco, empezando por el vocabulario de Pre-A1 y A1. Un porcentaje bajo no es un error: indica el trabajo pendiente.

| Campo | Sentidos con el campo | Porcentaje |
|---|---|---|
| Nivel MCER asignado (desde el currículo) | 1374 | 20 % |
| Categoría | 6691 | 99 % |
| Definición en español | 676 | 10 % |
| IPA | 2 | 0 % |
| Sílaba tónica | 3667 | 54 % |
| Dos ejemplos o más | 675 | 10 % |
| Colocaciones | 243 | 4 % |
| Situación | 1296 | 19 % |
| Frecuencia y prioridad | 8 | 0 % |
| Audio | 0 | 0 % |
| Imagen | 0 | 0 % |

## 3. Niveles

El nivel solo se asigna con una razón (Tarjeta 06 §2E). Hoy viene del currículo de Pre-A1 y A1; el resto queda «sin asignar» hasta que lo decida el currículo de cada nivel o una revisión.

| Nivel | Sentidos |
|---|---|
| Pre-A1 | 243 |
| A1 | 468 |
| A2 | 345 |
| B1 | 103 |
| B2 | 37 |
| C1 | 178 |
| C2 | 0 |
| Sin asignar | 5367 |

## 4. Categorías

| Categoría | Sentidos |
|---|---|
| Trabajo y estudios | 1357 |
| Acciones y actividades | 929 |
| Interacción social y conversaciones | 903 |
| Descripciones y características | 380 |
| Ideas y conceptos | 278 |
| Palabras para unir y relacionar | 274 |
| Personas y relaciones | 259 |
| Compras y dinero | 251 |
| Hogar y objetos cotidianos | 217 |
| Tiempo, fechas y calendario | 210 |
| Salud y bienestar | 205 |
| Tecnología y comunicación | 179 |
| Comida y bebidas | 178 |
| Emociones y sentimientos | 170 |
| Ocio, deportes y cultura | 164 |
| Sociedad, noticias y gobierno | 156 |
| Naturaleza y medioambiente | 146 |
| Transporte y desplazamientos | 108 |
| Lugares y ubicaciones | 90 |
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

**Entradas nuevas** (`data/new-entries.ts`): 201 en total, 0 en borrador, 201 revisadas, 0 aprobadas.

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
| El ejemplo no muestra la palabra (`ejemplo-sin-palabra`) | Contenido pedagógico | aviso | 93 |
| Sentido sin categoría (`sin-categoria`) | Organización | aviso | 50 |
| Traducción igual al español o verbo sin «to» (`traduccion`) | Traducciones | aviso | 28 |
| El mismo ejemplo en varios sentidos (`ejemplo-repetido`) | Contenido pedagógico | aviso | 17 |
| Palabra habitual en España y poco natural en México, sin etiqueta regional (`variante-de-espana`) | Español mexicano | aviso | 2 |
| Terminación que no suele ir con ese género (puede ser una excepción real) (`genero-dudoso`) | Gramática | aviso | 2 |

Sin casos: `id-duplicado`, `valor-invalido`, `referencia-rota`, `publicacion`, `articulo-genero`, `registro`, `nivel-sin-fuente`, `signos`, `entrada-nueva`, `duplicado-probable`, `plural-dudoso`, `vosotros`, `definicion-compleja`, `grupo-pobre`, `error-frecuente`, `funcion`, `cambio`, `enlace-ambiguo`.

### El ejemplo no muestra la palabra (93)

- `viaje-todo-recto` «todo derecho» no aparece en «Sigue derecho hasta la plaza.»
- `ciudad-supermercado` «supermercado» no aparece en «Paso al súper por leche.»
- `verbos-accion-usar` «usar» no aparece en «¿Usas lentes para leer?»
- `naturaleza-volcan` «volcán» no aparece en «Desde Puebla se ve el Popocatépetl.»
- `basico-verbos-comunes-1-haber` «haber» no aparece en «Hemos comido tacos en ese puesto muchas veces.»
- `basico-verbos-comunes-1-morir` «morir» no aparece en «Mi abuelo murió hace dos años, en diciembre.»
- `basico-verbos-comunes-1-seguir` «seguir» no aparece en «Siga derecho dos cuadras y ahí está la farmacia.»
- `basico-verbos-comunes-2-amar` «amar» no aparece en «Amo a mi familia más que a nada en el mundo.»
- `basico-verbos-comunes-3-agradecer` «agradecer» no aparece en «Le agradezco mucho su paciencia, señora.»
- `basico-salud-911` «911» no aparece en «Hubo un choque en la esquina, llama al 911.»
- `verbos-ir` «ir» no aparece en «Voy a llamarte esta noche.»
- `verbos-caer` «caer» no aparece en «Tu amiga me cae muy bien.»
- `verbos-tener-que` «tener que» no aparece en «Tengo que irme, mañana entro temprano.»
- `verbos-mas-adquirir` «adquirir» no aparece en «La empresa adquiere equipo nuevo cada año.»
- `verbos-mas-dirigir` «dirigir» no aparece en «Dirijo un equipo de seis personas.»
- `verbos-mas-distinguir` «distinguir» no aparece en «No distingo entre los dos gemelos.»
- `medio-mas-verbos-1-contar-con` «contar con» no aparece en «Cuenta conmigo para la mudanza del sábado.»
- `medio-mas-verbos-1-darse-cuenta` «darse cuenta» no aparece en «Me di cuenta de que olvidé mi cartera en casa.»
- `medio-mas-verbos-1-mantener` «mantener» no aparece en «Mi papá mantuvo a toda la familia con su taller.»
- `medio-mas-verbos-2-obtener` «obtener» no aparece en «Obtuvo su licencia de manejo la semana pasada.»
- `medio-mas-verbos-2-oler` «oler» no aparece en «Huele a pan recién hecho en toda la casa.»
- `medio-mas-verbos-2-prestar-atencion` «prestar atención» no aparece en «Presta atención a las instrucciones del médico.»
- `medio-mas-verbos-2-detener` «detener» no aparece en «La policía detuvo al conductor por ir a exceso de velocidad.»
- `medio-mas-verbos-2-equivocarse` «equivocarse» no aparece en «Perdón, creo que me equivoqué de número.»
- `medio-mas-verbos-3-hacer-caso` «hacer caso» no aparece en «No le hagas caso a tu primo, solo está bromeando.»
- `medio-mas-verbos-3-huir` «huir» no aparece en «El ladrón huyó corriendo cuando escuchó la sirena de la patrulla.»
- `medio-mas-verbos-3-reconocer` «reconocer» no aparece en «Casi no te reconozco con el pelo tan corto.»
- `medio-mas-verbos-3-tropezar` «tropezar» no aparece en «Me tropecé en la banqueta y se me cayeron las bolsas del mandado.»
- `medio-expresiones-con-tener-hacer-y-dar-tener-exito` «tener éxito» no aparece en «Su taquería tuvo mucho éxito desde el primer mes.»
- `medio-expresiones-con-tener-hacer-y-dar-hacer-cola` «hacer cola» no aparece en «Hicimos cola dos horas para entrar al concierto.»
- `medio-expresiones-con-tener-hacer-y-dar-echarle-ganas` «echarle ganas» no aparece en «Échale ganas al examen, tú puedes.»
- `medio-expresiones-con-tener-hacer-y-dar-hacer-las-paces` «hacer las paces» no aparece en «Después de dos semanas sin hablarse, hicieron las paces.»
- `medio-expresiones-con-tener-hacer-y-dar-dar-a-luz` «dar a luz» no aparece en «Mi cuñada dio a luz a una niña anoche.»
- `medio-expresiones-con-tener-hacer-y-dar-darse-prisa` «darse prisa» no aparece en «Date prisa, que el camión pasa en cinco minutos.»
- `medio-falsos-amigos-introducir` «introducir» no aparece en «Introduzca su tarjeta y espere las instrucciones.»
- `medio-verbos-de-la-vida-diaria-mandar-un-mensaje` «mandar un mensaje» no aparece en «Mándame un mensaje cuando llegues a tu casa.»
- `medio-verbos-de-la-vida-diaria-contestar-el-telefono` «contestar el teléfono» no aparece en «Nadie contestó el teléfono en la clínica esta mañana.»
- `local-palabras-casuales-hacer-el-oso` «hacer el oso» no aparece en «Hice el oso: le dije «mamá» a la maestra.»
- `extra-verbos-1-bostezar` «bostezar» no aparece en «Bostecé toda la junta porque dormí mal.»
- `extra-verbos-2-componer` «componer» no aparece en «¿Ya te compusieron la lavadora o sigue descompuesta?»
- `extra-verbos-2-desconocer` «desconocer» no aparece en «Desconozco el motivo de la cancelación, señora.»
- `extra-verbos-3-permanecer` «permanecer» no aparece en «Permanezca en la línea, un asesor le atenderá.»
- `extra-verbos-3-perseguir` «perseguir» no aparece en «El perro persiguió al gato por toda la casa.»
- `extra-verbos-4-rascar` «rascar» no aparece en «No te rasques la picadura, se te va a infectar.»
- `extra-verbos-4-utilizar` «utilizar» no aparece en «No utilice el elevador en caso de incendio.»
- `avanzado-modismos-estar-en-las-nubes` «estar en las nubes» no aparece en «Perdón, no te escuché; estaba en las nubes.»
- `avanzado-modismos-ponerse-las-pilas` «ponerse las pilas» no aparece en «Si quieres pasar el examen, tienes que ponerte las pilas.»
- `avanzado-modismos-echar-la-mano` «echar la mano» no aparece en «¿Me echas la mano con las bolsas del mercado?»
- `avanzado-modismos-dar-el-avion` «dar el avión» no aparece en «Le pedí ayuda a mi hermano y nomás me dio el avión.»
- `avanzado-modismos-hacerse-bolas` «hacerse bolas» no aparece en «Me hice bolas con las fechas y llegué un día antes.»
- `avanzado-modismos-hacerse-el-tonto` «hacerse el tonto» no aparece en «No te hagas el tonto, tú rompiste el vaso.»
- `avanzado-modismos-tomar-el-pelo` «tomar el pelo» no aparece en «¿En serio ganaste la rifa o me estás tomando el pelo?»
- `avanzado-modismos-costar-un-ojo-de-la-cara` «costar un ojo de la cara» no aparece en «Las colegiaturas de esa escuela cuestan un ojo de la cara.»
- `avanzado-modismos-estar-hasta-el-gorro` «estar hasta el gorro» no aparece en «Ya estoy hasta el gorro del tráfico de esta ciudad.»
- `avanzado-modismos-meter-la-pata` «meter la pata» no aparece en «Metí la pata y le conté a Ana de su fiesta sorpresa.»
- `avanzado-modismos-no-tener-pelos-en-la-lengua` «no tener pelos en la lengua» no aparece en «Mi abuela no tiene pelos en la lengua; dice lo que piensa.»
- `avanzado-modismos-ser-pan-comido` «ser pan comido» no aparece en «El examen de manejo fue pan comido.»
- `avanzado-modismos-llover-sobre-mojado` «llover sobre mojado» no aparece en «Perdí el trabajo y luego se enfermó mi mamá: llueve sobre mojado.»
- `avanzado-modismos-dar-en-el-clavo` «dar en el clavo» no aparece en «Diste en el clavo con el regalo; le encantó.»
- `avanzado-modismos-estar-como-pez-en-el-agua` «estar como pez en el agua» no aparece en «En la cocina mi papá está como pez en el agua.»
- … y 33 más.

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

### Palabra habitual en España y poco natural en México, sin etiqueta regional (2)

- `basico-verbos-comunes-3-conducir` «conducir»: en México se dice «manejar»
- `basico-transporte-y-direcciones-coche` «coche»: en México se dice «carro»

### Terminación que no suele ir con ese género (puede ser una excepción real) (2)

- `trabajo-contabilidad-y-finanzas-iva` «el iva»: masculino terminado en -a
- `v-depa` «el depa»: masculino terminado en -a
