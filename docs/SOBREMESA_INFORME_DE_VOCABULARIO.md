# Informe de calidad del vocabulario

Generado por `npm run report:vocabulary` a partir del catálogo (`src/lib/vocabulary/`). Las comprobaciones automáticas encuentran **candidatos**; las decisiones lingüísticas las toma una persona (Tarjeta 06 §9). Los errores hacen fallar la integración continua; los avisos se revisan aquí.

Regla del estándar: [SOBREMESA_ESTANDAR_DE_VOCABULARIO.md](SOBREMESA_ESTANDAR_DE_VOCABULARIO.md) §14.

## 1. Resumen

| Dato | Valor |
|---|---|
| Entradas | 6535 |
| Sentidos (conceptos) | 6553 |
| Alias (duplicados guardados bajo un solo concepto) | 19 |
| Formas (género, artículo, plural, verbo) | 2594 |
| Ejemplos | 6562 |
| Variantes regionales | 219 |
| Relaciones | 8 |
| Colocaciones | 10 |
| Grupos pedagógicos | 10 |
| Enlaces con lecciones de la Tarjeta 05 | 1217 |
| Errores | 0 |
| Avisos | 265 |

## 2. Cobertura de los campos

Los campos opcionales se completan poco a poco, empezando por el vocabulario de Pre-A1 y A1. Un porcentaje bajo no es un error: indica el trabajo pendiente.

| Campo | Sentidos con el campo | Porcentaje |
|---|---|---|
| Nivel MCER asignado (desde el currículo) | 514 | 8 % |
| Categoría | 6484 | 99 % |
| Definición en español | 8 | 0 % |
| IPA | 2 | 0 % |
| Sílaba tónica | 3590 | 55 % |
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
| Pre-A1 | 218 |
| A1 | 296 |
| A2 | 0 |
| B1 | 0 |
| B2 | 0 |
| C1 | 0 |
| C2 | 0 |
| Sin asignar | 6020 |

## 4. Categorías

| Categoría | Sentidos |
|---|---|
| Trabajo y estudios | 1340 |
| Acciones y actividades | 927 |
| Interacción social y conversaciones | 848 |
| Descripciones y características | 370 |
| Ideas y conceptos | 278 |
| Palabras para unir y relacionar | 263 |
| Personas y relaciones | 258 |
| Compras y dinero | 241 |
| Hogar y objetos cotidianos | 214 |
| Salud y bienestar | 202 |
| Tiempo, fechas y calendario | 186 |
| Tecnología y comunicación | 175 |
| Emociones y sentimientos | 169 |
| Comida y bebidas | 161 |
| Ocio, deportes y cultura | 152 |
| Naturaleza y medioambiente | 144 |
| Sociedad, noticias y gobierno | 144 |
| Transporte y desplazamientos | 102 |
| Lugares y ubicaciones | 77 |
| Cuerpo y cuidado personal | 75 |
| Números y cantidades | 71 |
| (sin categoría) | 50 |
| Animales | 36 |
| Ropa y accesorios | 36 |
| Colores y formas | 15 |

## 5. Palabras del currículo que todavía no están en el catálogo

Términos que las lecciones de la Tarjeta 05 nombran y que no coinciden con ningún sentido (395). Algunos son metalenguaje o fórmulas que no necesitan entrada; los demás son trabajo de contenido (ítem 10 del blueprint). **No se crean automáticamente:** cada entrada nueva entra como «borrador» y se revisa (estándar §16).

**Introducidas como productivos (126):** U03.L06 *Más despacio* · U05.L07 *entrada* · U06.L02 *gracias. ¿Y tú?* · U06.L10 *¿Qué día es hoy? — Hoy es…* · U09.L04 *muchas; poco* · U10.L02 *nosotras* · U10.L03 *te llamas* · U10.L03 *se llama* · U10.L05 *español* · U10.L05 *inglés* · U10.L05 *música* · U10.L08 *enfermero* · U10.L08 *México* · U10.L08 *mexicano* · U10.L08 *Estados Unidos* · U10.L08 *estadounidense* · U10.L08 *Canadá* · U10.L08 *canadiense* · U10.L08 *¿De dónde es usted?* · U10.L09 *en casa* · U10.L12 *al* · U11.L05 *¿Con quién…?* · U11.L07 *por aquí* · U11.L08 *al lado de* · U11.L08 *enfrente de* · U11.L08 *cerca de* · U11.L08 *lejos de* · U11.L08 *del* · U11.L10 *tener … años* · U11.L10 *¿Cuántos años…?* · U11.L10 *¿De quién es* · U11.L10 *son…?* · U11.L11 *de él* · U11.L11 *de ella* · U11.L11 *de usted* · U11.L11 *de ellos* · U11.L11 *de ustedes* · U11.L12 *e* · U11.L12 *i-* · U11.L12 *hi-* · U12.L02 *de estatura mediana* · U12.L02 *chino* · U12.L02 *lacio* · U12.L02 *usar lentes* · U12.L03 *Es la una* · U12.L03 *Son las…* · U12.L03 *y cuarto* · U12.L03 *y media* · U12.L03 *menos cuarto* · U12.L03 *un cuarto para…* · U12.L03 *diez para…* · U12.L03 *a la* · U12.L03 *a las* · U12.L03 *de la mañana* · U12.L03 *de la tarde* · U12.L03 *de la noche* · U12.L03 *de… a…* · U12.L04 *tomar el camión* · U12.L04 *tomar el metro* · U12.L04 *duermo* · U12.L06 *gustan* · U12.L07 *a mí* · U12.L07 *a ti* · U12.L07 *me encantan* · U12.L07 *preferir* · U12.L07 *prefieres* · U12.L07 *prefiere* · U12.L07 *la música* · U12.L07 *las películas* · U12.L08 *ir a* · U12.L08 *hoy en la noche* · U12.L08 *mañana en la mañana* · U12.L09 *¿Puedes…?* · U12.L09 *¿Me puede ayudar?* · U13.L03 *arroba* · U13.L03 *punto* · U13.L03 *guion bajo* · U13.L07 *agua de jamaica* · U13.L07 *comida corrida* · U13.L07 *guisado* · U13.L08 *doscientos… novecientos* · U14.L01 *quiero inscribirme a…* · U14.L02 *mi hermano mayor* · U14.L05 *en la mañana* · U14.L05 *los fines de semana* · U14.L06 *¿Me trae…?* · U14.L06 *¿Qué hay de comer?* · U14.L06 *para comer aquí* · U14.L06 *¿Me pasas…?* · U14.L07 *¿Qué guisados hay?* · U14.L07 *¿Y de tomar?* · U14.L07 *sin carne* · U14.L07 *sin chile* · U14.L07 *Aquí tiene* · U14.L08 *¿A cómo…?* · U14.L08 *medio kilo* · U14.L08 *la pieza* · U14.L08 *a diez la pieza* · U14.L08 *Es todo* · U14.L09 *¿Me puede decir…?* · U14.L09 *¿Sabe dónde está…?* · U14.L09 *por aquí* · U14.L09 *¿Está lejos? ¿Está cerca?* · U14.L10 *¿Quieres…?* · U14.L10 *al…?* · U14.L10 *Nos vemos en…* · U14.L10 *tengo que…* · U14.L10 *¿Y si…?* · U14.L11 *el impermeable* · U14.L11 *la sombrilla* · U14.L11 *tener frío* · U14.L11 *tener calor* · U14.L12 *la muela* · U14.L12 *me duele(n)* · U14.L12 *¿Tiene algo para…?* · U14.L13 *los fines de semana* · U14.L13 *quiero aprender…* · U14.L13 *¿Platicamos?* · U15.L02 *cuídese* · U15.L02 *usted también* · U15.L02 *tú también* · U15.L04 *puedes hablarme de tú* · U15.L07 *¿Como a qué hora?* · U15.L07 *¿A qué hora exactamente?* · U15.L07 *Ahorita no* · U15.L07 *Nos vemos al rato*

**Introducidas como receptivos (220):** U01.L01 *alfabeto* · U01.L06 *México* · U02.L02 *masa* · U02.L08 *zapato* · U03.L01 *un* · U03.L01 *el* · U03.L02 *dos pesos* · U03.L02 *paso* · U03.L02 *goma* · U03.L02 *col* · U03.L03 *patata* · U03.L04 *el* · U03.L04 *un* · U03.L05 *Es…* · U03.L05 *¿Es…?* · U03.L07 *buen día* · U04.L01 *sílaba* · U04.L01 *sílaba abierta* · U04.L01 *sílaba cerrada* · U04.L03 *diptongo* · U04.L03 *vocal abierta* · U04.L03 *vocal cerrada* · U04.L03 *auto* · U04.L04 *hiato* · U04.L04 *teatro* · U04.L05 *sílaba tónica* · U04.L05 *sílaba átona* · U04.L06 *aguda* · U04.L06 *llana (grave)* · U04.L06 *esdrújula* · U04.L06 *llana* · U04.L06 *Toluca* · U04.L06 *Durango* · U04.L06 *Morelos* · U04.L06 *Monterrey* · U04.L07 *López* · U04.L07 *Pérez* · U04.L07 *Martínez* · U04.L07 *González* · U04.L07 *Hernández* · U04.L07 *Gómez* · U04.L09 *signos de interrogación* · U04.L09 *signos de exclamación* · U05.L01 *foto* · U05.L07 *prohibido fumar* · U06.L01 *pase* · U06.L01 *aquí tiene* · U06.L03 *-o/-a* · U06.L04 *un* · U06.L05 *¿De qué color es?* · U06.L06 *café de olla* · U06.L06 *¿Algo más?* · U06.L07 *medio kilo* · U06.L11 *la música* · U07.L01 *come* · U07.L01 *duerme* · U07.L01 *lee* · U07.L03 *Es…* · U07.L05 *el* · U07.L05 *un* · U07.L10 *caminan* · U08.L01 *nombre propio* · U08.L02 *masculino* · U08.L02 *femenino* · U08.L03 *la lección* · U08.L04 *el agua fría* · U08.L06 *singular* · U08.L06 *plural* · U08.L07 *¿Dónde están…?* · U08.L09 *concordancia* · U08.L09 *aguas frescas* · U09.L01 *¿Cómo es?* · U09.L04 *buen* · U09.L04 *gran* · U09.L06 *son* · U10.L01 *Ud.* · U10.L02 *Uds.* · U10.L02 *vosotros* · U10.L02 *vosotras* · U10.L03 *nos llamamos* · U10.L03 *se llaman* · U10.L04 *infinitivo* · U10.L04 *raíz* · U10.L05 *conjugar* · U10.L06 *sujeto* · U10.L10 *¡Está rico!* · U10.L13 *Pase* · U11.L01 *sujeto* · U11.L01 *predicado* · U11.L02 *llega* · U11.L03 *No… nada* · U11.L03 *No… nunca* · U11.L05 *¿Cuál es…?* · U11.L06 *¿Cuál es tu número?* · U11.L08 *arriba de* · U11.L08 *abajo de* · U11.L08 *frente a* · U11.L09 *al fondo* · U11.L11 *vuestro* · U11.L12 *u* · U11.L12 *o-* · U11.L12 *ho-* · U12.L02 *moreno* · U12.L02 *chaparro* · U12.L02 *gordito* · U12.L02 *moreno* · U12.L02 *Chaparro* · U12.L02 *gordito* · U12.L03 *¿Qué horas son?* · U12.L03 *en punto* · U12.L04 *me levanto* · U12.L04 *me baño* · U13.L01 *enfermero* · U13.L01 *me dicen…* · U13.L02 *pelo lacio* · U13.L02 *pelo chino* · U13.L03 *nombre completo* · U13.L03 *apellido paterno* · U13.L03 *materno* · U13.L03 *domicilio* · U13.L03 *¿Me da su…?* · U13.L04 *¿A cuántos estamos?* · U13.L04 *confirma* · U13.L05 *de… a…* · U13.L05 *con destino a* · U13.L05 *habla…* · U13.L06 *se levanta* · U13.L06 *se duerme* · U13.L06 *ve* · U13.L07 *¿Qué va a querer?* · U13.L07 *¿y de tomar?* · U13.L07 *el postre* · U13.L07 *pollo en mole* · U13.L09 *medio kilo* · U13.L09 *la pieza* · U13.L10 *siga derecho* · U13.L10 *dé vuelta a la derecha* · U13.L10 *cruce la calle* · U13.L10 *camine* · U13.L10 *a dos cuadras* · U13.L10 *en la esquina* · U13.L10 *a mano derecha* · U13.L10 *la parada del camión* · U13.L10 *la estación del metro* · U13.L11 *el depa* · U13.L11 *amueblado* · U13.L11 *incluye* · U13.L11 *al mes* · U13.L11 *se renta* · U13.L11 *se vende* · U13.L12 *¿Te late?* · U13.L12 *entradas* · U13.L12 *las palomitas* · U13.L12 *la película* · U13.L12 *la entrada* · U13.L12 *lleven* · U13.L12 *avísenme* · U13.L12 *q* · U13.L12 *xq* · U13.L12 *tmb* · U13.L13 *llueve* · U13.L13 *grados* · U13.L13 *la sombrilla* · U13.L13 *cada… horas* · U13.L13 *de estómago* · U13.L13 *tome* · U13.L13 *no tome* · U13.L13 *No se deje al alcance de los niños* · U14.L01 *tome asiento* · U14.L03 *canoso* · U14.L03 *canosa* · U14.L03 *gafas* · U14.L05 *como a las…* · U14.L06 *¿Algo más?* · U14.L06 *Ahorita se lo traigo* · U14.L06 *¿Me regala…?* · U14.L07 *la tinga* · U14.L07 *las calabacitas* · U14.L07 *los chiles rellenos* · U14.L07 *la sopa de fideo* · U14.L07 *de postre* · U14.L08 *aquella* · U14.L08 *la guayaba* · U14.L08 *¿Qué le damos?* · U14.L09 *mire* · U14.L09 *ándele* · U14.L09 *como a cinco minutos* · U14.L10 *¿Te late?* · U14.L11 *traer puesto* · U14.L11 *¿Qué traes puesto?* · U14.L12 *el dolor de…* · U14.L13 *el intercambio de idiomas* · U14.L13 *jubilado* · U14.L13 *jubilada* · U15.L01 *ahí la llevo* · U15.L02 *a usted* · U15.L02 *¿me regala…?* · U15.L02 *bye* · U15.L02 *bai* · U15.L03 *oiga* · U15.L03 *güerito* · U15.L03 *güerita* · U15.L04 *licenciado* · U15.L04 *licenciada* · U15.L04 *vosotros* · U15.L05 *depa* · U15.L07 *luego luego* · U15.L07 *ahorita no* · U15.L08 *entre semana* · U15.L08 *el Grito* · U15.L08 *las fiestas patrias* · U15.L08 *el pan de muerto* · U15.L09 *troca* · U15.L09 *lonche* · U15.L09 *¡ira!* · U15.L09 *zumo* · U15.L09 *móvil* · U15.L09 *ordenador* · U15.L09 *vosotros* · U15.L09 *queréis*

**Coincidencias ambiguas (0),** enlazadas al primer candidato y marcadas para revisión: ninguna

## 6. Resultados de las comprobaciones

| Comprobación | Área | Gravedad | Casos |
|---|---|---|---|
| El ejemplo no muestra la palabra (`ejemplo-sin-palabra`) | Contenido pedagógico | aviso | 165 |
| Sentido sin categoría (`sin-categoria`) | Organización | aviso | 50 |
| Traducción igual al español o verbo sin «to» (`traduccion`) | Traducciones | aviso | 28 |
| El mismo ejemplo en varios sentidos (`ejemplo-repetido`) | Contenido pedagógico | aviso | 17 |
| Palabra habitual en España y poco natural en México, sin etiqueta regional (`variante-de-espana`) | Español mexicano | aviso | 4 |
| Terminación que no suele ir con ese género (puede ser una excepción real) (`genero-dudoso`) | Gramática | aviso | 1 |

Sin casos: `id-duplicado`, `valor-invalido`, `referencia-rota`, `publicacion`, `articulo-genero`, `registro`, `nivel-sin-fuente`, `signos`, `duplicado-probable`, `plural-dudoso`, `vosotros`, `definicion-compleja`, `grupo-pobre`, `enlace-ambiguo`.

### El ejemplo no muestra la palabra (165)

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
- … y 105 más.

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

### Terminación que no suele ir con ese género (puede ser una excepción real) (1)

- `trabajo-contabilidad-y-finanzas-iva` «el iva»: masculino terminado en -a
