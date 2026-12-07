# Informe de calidad del vocabulario

Generado por `npm run report:vocabulary` a partir del catálogo (`src/lib/vocabulary/`). Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9). Los errores hacen fallar la integración continua; los avisos se revisan aquí.

Regla del estándar: [SOBREMESA_ESTANDAR_DE_VOCABULARIO.md](SOBREMESA_ESTANDAR_DE_VOCABULARIO.md) §14.

## 1. Resumen

| Dato | Valor |
|---|---|
| Entradas | 6948 |
| Sentidos (conceptos) | 6969 |
| Alias (duplicados guardados bajo un solo concepto) | 19 |
| Formas (género, artículo, plural, verbo) | 2790 |
| Ejemplos | 9640 |
| Variantes regionales | 222 |
| Relaciones | 8 |
| Colocaciones | 709 |
| Grupos pedagógicos | 58 |
| Enlaces con lecciones (Tarjeta 05 y código de las lecciones) | 3121 |
| Entradas por tipo | expresion 815 · palabra 4514 · pregunta 387 · frase 1036 · colocacion 122 · patron 74 |
| Especialización profesional | 1359 sentidos |
| Con función comunicativa | 1021 |
| Con prioridad del currículo (VF1) | 1672 |
| Con prerrequisitos | 368 |
| Diálogos de las lecciones indexados | 1429 (4457 líneas) |
| Mazos como vistas (con unidades sugeridas) | 285 (89) |
| Errores frecuentes del inglés (publicados / borradores) | 0 / 21 |
| Cambios registrados (significativos) | 663 (0) |
| Errores | 0 |
| Avisos | 138 |

## 2. Cobertura de los campos

Los campos opcionales se completan poco a poco, empezando por el vocabulario de Pre-A1 y A1. Un porcentaje bajo no es un error: indica el trabajo pendiente.

| Campo | Sentidos con el campo | Porcentaje |
|---|---|---|
| Nivel MCER asignado (desde el currículo) | 1672 | 24 % |
| Categoría | 6900 | 99 % |
| Definición en español | 1339 | 19 % |
| IPA | 2 | 0 % |
| Sílaba tónica | 3749 | 54 % |
| Dos ejemplos o más | 1338 | 19 % |
| Colocaciones | 478 | 7 % |
| Situación | 1540 | 22 % |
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
| C1 | 309 |
| C2 | 167 |
| Sin asignar | 5278 |

## 4. Categorías

| Categoría | Sentidos |
|---|---|
| Trabajo y estudios | 1408 |
| Interacción social y conversaciones | 932 |
| Acciones y actividades | 931 |
| Descripciones y características | 389 |
| Ideas y conceptos | 302 |
| Palabras para unir y relacionar | 283 |
| Personas y relaciones | 270 |
| Compras y dinero | 262 |
| Hogar y objetos cotidianos | 228 |
| Tiempo, fechas y calendario | 213 |
| Salud y bienestar | 208 |
| Comida y bebidas | 185 |
| Tecnología y comunicación | 183 |
| Ocio, deportes y cultura | 178 |
| Emociones y sentimientos | 174 |
| Sociedad, noticias y gobierno | 166 |
| Naturaleza y medioambiente | 146 |
| Transporte y desplazamientos | 114 |
| Lugares y ubicaciones | 91 |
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

**Entradas nuevas** (`data/new-entries.ts`): 410 en total, 0 en borrador, 410 revisadas, 0 aprobadas.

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
| Sentido sin categoría (`sin-categoria`) | Organización | aviso | 50 |
| El ejemplo no muestra la palabra (`ejemplo-sin-palabra`) | Contenido pedagógico | aviso | 36 |
| Traducción igual al español o verbo sin «to» (`traduccion`) | Traducciones | aviso | 29 |
| El mismo ejemplo en varios sentidos (`ejemplo-repetido`) | Contenido pedagógico | aviso | 18 |
| Terminación que no suele ir con ese género (puede ser una excepción real) (`genero-dudoso`) | Gramática | aviso | 3 |
| Palabra habitual en España y poco natural en México, sin etiqueta regional (`variante-de-espana`) | Español mexicano | aviso | 2 |

Sin casos: `id-duplicado`, `valor-invalido`, `referencia-rota`, `publicacion`, `articulo-genero`, `registro`, `nivel-sin-fuente`, `signos`, `entrada-nueva`, `duplicado-probable`, `plural-dudoso`, `vosotros`, `definicion-compleja`, `grupo-pobre`, `error-frecuente`, `funcion`, `cambio`, `enlace-ambiguo`.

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

### El ejemplo no muestra la palabra (36)

- `descripciones-malo` «malo» no aparece en «Hoy fue un mal día, pero mañana será mejor.»
- `viaje-todo-recto` «todo derecho» no aparece en «Sigue derecho hasta la plaza.»
- `ciudad-supermercado` «supermercado» no aparece en «Paso al súper por leche.»
- `verbos-accion-usar` «usar» no aparece en «¿Usas lentes para leer?»
- `naturaleza-volcan` «volcán» no aparece en «Desde Puebla se ve el Popocatépetl.»
- `basico-verbos-comunes-1-haber` «haber» no aparece en «Hemos comido tacos en ese puesto muchas veces.»
- `basico-verbos-comunes-2-amar` «amar» no aparece en «Amo a mi familia más que a nada en el mundo.»
- `basico-salud-911` «911» no aparece en «Hubo un choque en la esquina, llama al 911.»
- `verbos-caer` «caer» no aparece en «Tu amiga me cae muy bien.»
- `verbos-mas-adquirir` «adquirir» no aparece en «La empresa adquiere equipo nuevo cada año.»
- `verbos-mas-dirigir` «dirigir» no aparece en «Dirijo un equipo de seis personas.»
- `verbos-mas-distinguir` «distinguir» no aparece en «No distingo entre los dos gemelos.»
- `medio-mas-verbos-1-contar-con` «contar con» no aparece en «Cuenta conmigo para la mudanza del sábado.»
- `medio-mas-verbos-1-mantener` «mantener» no aparece en «Mi papá mantuvo a toda la familia con su taller.»
- `medio-mas-verbos-2-obtener` «obtener» no aparece en «Obtuvo su licencia de manejo la semana pasada.»
- `medio-mas-verbos-2-oler` «oler» no aparece en «Huele a pan recién hecho en toda la casa.»
- `medio-mas-verbos-2-detener` «detener» no aparece en «La policía detuvo al conductor por ir a exceso de velocidad.»
- `medio-mas-verbos-3-hacer-caso` «hacer caso» no aparece en «No le hagas caso a tu primo, solo está bromeando.»
- `medio-mas-verbos-3-huir` «huir» no aparece en «El ladrón huyó corriendo cuando escuchó la sirena de la patrulla.»
- `medio-expresiones-con-tener-hacer-y-dar-darse-prisa` «darse prisa» no aparece en «Date prisa, que el camión pasa en cinco minutos.»
- `extra-verbos-2-componer` «componer» no aparece en «¿Ya te compusieron la lavadora o sigue descompuesta?»
- `avanzado-modismos-hacerse-el-tonto` «hacerse el tonto» no aparece en «No te hagas el tonto, tú rompiste el vaso.»
- `avanzado-modismos-dar-en-el-clavo` «dar en el clavo» no aparece en «Diste en el clavo con el regalo; le encantó.»
- `avanzado-modismos-ser-mala-onda` «ser mala onda» no aparece en «No seas mala onda, préstame tu cargador un ratito.»
- `avanzado-verbos-avanzados-1-contradecir` «contradecir» no aparece en «No le gusta que lo contradigan delante de sus hijos.»
- `avanzado-verbos-avanzados-1-deducir` «deducir» no aparece en «Por su acento, deduje que era de Monterrey.»
- `avanzado-mas-verbos-avanzados-1-abstenerse` «abstenerse» no aparece en «El doctor me pidió que me abstuviera de tomar alcohol un mes.»
- `avanzado-mas-verbos-avanzados-2-imponer` «imponer» no aparece en «El gobierno impuso una multa a la empresa por contaminar el río.»
- `v-de-a` «de a» no aparece en «Trabajo de lunes a viernes, de nueve a seis.»
- `v-como-agua-para-chocolate` «estar como agua para chocolate» no aparece en «Cuando vio la cuenta, se puso como agua para chocolate.»
- `v-registro-linguistico` «registro lingüístico» no aparece en «En un correo a la directora, cuida el registro.»
- `v-abordar-un-tema` «abordar un tema» no aparece en «El estudio aborda la relación entre el transporte y la salud.»
- `v-aspirar-la-s` «aspirar la s» no aparece en «En Veracruz mucha gente aspira la s al final de las palabras.»
- `v-el-prestamo-linguistico` «préstamo lingüístico» no aparece en ««Tianguis» es un préstamo del náhuatl.»
- `v-coger-el-autobus` «coger el autobús» no aparece en «Cojo el autobús a las ocho.»
- `v-la-norma` «norma lingüística» no aparece en «La norma culta mexicana no es la de Madrid.»

### Traducción igual al español o verbo sin «to» (29)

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
- `v-haiga` Verbo sin «to»: «haya (old form, stigmatized)»

### El mismo ejemplo en varios sentidos (18)

- `saludos-por-favor` «un café con leche por favor» en saludos-por-favor, palabras-con
- `comida-desayuno` «el desayuno se sirve hasta las once» en comida-desayuno, tiempo-once
- `gente-jefe` «mi jefa no me deja salir entre semana» en gente-jefe, v-mi-jefa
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

### Terminación que no suele ir con ese género (puede ser una excepción real) (3)

- `trabajo-contabilidad-y-finanzas-iva` «el iva»: masculino terminado en -a
- `v-depa` «el depa»: masculino terminado en -a
- `v-el-estigma` «el estigma»: masculino terminado en -a

### Palabra habitual en España y poco natural en México, sin etiqueta regional (2)

- `basico-verbos-comunes-3-conducir` «conducir»: en México se dice «manejar»
- `basico-transporte-y-direcciones-coche` «coche»: en México se dice «carro»
