// Unit 77 — Leer literatura (Course C1.3, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §4, Unidad 77 (U77.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Reading literature: a complete short story with an open ending, three
// fragments with different narrators and tones, a critical review (rubric H)
// and the unit check on a new story. Every text is an original written for
// Sobremesa (CC1-11): «La llave del 4», the three fragments, «Las
// bugambilias» (by an invented author, in the invented magazine «Tinta de
// Jacaranda») and «El último camión». La vecindad, el zaguán, el tendedero
// and la azotea are the vocabulary of traditional urban housing in Mexico
// [V]. Open endings are read, not solved: any reading the text supports is
// accepted.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, words, wrapup } from "./a1";
import { PARA, at, times } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, RUBRIC_NOTE_C1, avoids, interpret, keeps } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_77_CONTENT_KEY = "sobremesa-lesson-content-u77";

const F37 = "F37";

/** Catalogue senses practised in this unit. */
const CARD = {
  narrador: "v-el-narrador",
  voz: "v-la-voz-narrativa",
  puntoDeVista: "v-el-punto-de-vista",
  trama: "v-la-trama",
  desenlace: "v-el-desenlace",
  lector: "v-el-lector",
  ironico: "v-ironico",
  nostalgico: "v-nostalgico",
  cercano: "v-cercano",
  distante: "v-distante",
  logrado: "v-lo-mas-logrado-es",
  convincente: "v-resulta-convincente",
  recomendable: "v-recomendable",
  aLoLargo: "v-a-lo-largo-de",
  vecindad: "v-la-vecindad",
  zaguan: "v-el-zaguan",
  tendedero: "v-el-tendedero",
  giro: "v-el-giro",
  empolvado: "v-empolvado",
  entornar: "v-entornar",
  indirectoLibre: "v-el-estilo-indirecto-libre",
  finalAbierto: "v-el-final-abierto",
  personaje: "extra-ideas-y-conceptos-3-personaje",
  nostalgia: "medio-emociones-nostalgia",
  azotea: "basico-la-casa-azotea",
  remitente: "trabajo-logistica-remitente",
  resena: "avanzado-arte-y-entretenimiento-resena",
  cuento: "basico-bebes-y-ninos-cuento",
  tono: "extra-ideas-y-conceptos-3-tono",
  llave: "ciudad-llave",
};

const LLAVE_P = [
  "Doña Amparo barría el patio de la vecindad todos los días a las siete, antes de que bajaran las muchachas a lavar. Lo barría aunque estuviera limpio, aunque nadie se lo pidiera, porque así lo había hecho durante cuarenta años y porque, a su edad, una mañana sin escoba le parecía una mañana perdida. Después regaba los geranios del 2, que era su cuarto, y los del 4, que no era de nadie.",
  "Detrás de su puerta, colgada de un clavo, estaba la llave del 4. Era una llave grande, de las de antes, con un listón rojo que ya se había puesto color de rosa.",
  "Julián se la había dado once años atrás, la noche antes de irse. Tenía veintidós años, el pelo siempre parado en la coronilla, un remolino que ni su mamá, que en paz descanse, había podido peinar nunca. «Nomás es un año, doña Amparo», le dijo en el zaguán, con la mochila al hombro. «Usted guárdemela, que usted no se va a ningún lado.» Ella se rio, porque era verdad.",
  "El primer año llegaron cartas. Los sobres decían Chicago en el remitente, y adentro venían fotos de Julián con un gorro de lana, frente a un lago que parecía mar, y unos renglones torcidos: que hacía un frío que calaba, que trabajaba en una cocina, que ya mero. Cada mes llegaba también un giro para la renta del 4, y doña Amparo bajaba con el dinero a casa del dueño, don Fermín, que lo contaba dos veces delante de ella.",
  "El segundo año las cartas fueron más cortas. El tercero llegó una postal sin remitente, con un dibujo de un edificio muy alto y una sola línea: «Ya mero, doña Amparo. Cuídeme la llave.» Después ya no llegó nada.",
  "Una vez, con el número que venía en la última carta, doña Amparo fue a la caseta de la esquina y marcó a Chicago. Contestó un hombre que no hablaba español. Ella repitió «Julián, Julián Rosas» tres veces, cada vez más fuerte, como si el problema fuera la distancia, hasta que el hombre colgó. Pagó la llamada, que le costó lo de una semana de gelatinas, y no volvió a intentarlo. En la vecindad cada quien tenía su teoría: que se había casado con una gringa, que lo habían agarrado en la frontera, que andaba en malos pasos. Doña Amparo no discutía con nadie. Decía «ya volverá» y cambiaba de tema.",
  "Don Fermín esperó cuatro meses. Luego subió a decirle que iba a rentar el 4, que una familia de Tlaxcala lo andaba buscando, que él no era beneficencia. Doña Amparo lo escuchó con las manos en el delantal y, cuando terminó, le preguntó cuánto era. Desde entonces pagaba la mitad de la renta del 4 con su pensión, y la otra mitad con lo que sacaba de vender gelatinas los domingos en la puerta de la iglesia. Nadie en la vecindad supo nunca de dónde salía ese dinero, aunque todos lo sospechaban.",
  "Los domingos, después de misa, descolgaba la llave y abría el 4. Abría también las ventanas, para que no se encerrara el olor a humedad, y le pasaba un trapo a la foto de la mamá de Julián, que seguía sobre la cómoda, empolvada en las orillas. A veces se sentaba un rato en la cama, que seguía tendida como él la había dejado, y se quedaba mirando el tendedero vacío por la ventana. Luego cerraba con dos vueltas y colgaba otra vez la llave en su clavo.",
  "—¿Y si ya ni se acuerda de usted, doña Amparo? —le preguntó una vez Lupe, la del 6, mientras tendían la ropa en la azotea.",
  "—Ya volverá —dijo ella, y siguió poniendo pinzas.",
  "Pero esa noche no pudo dormir. ¿Y si no volvía? ¿Y si se había casado allá, y tenía hijos que hablaban inglés, y ni se acordaba del zaguán ni del patio ni de ella? Bueno, ¿y qué? Alguien tenía que abrir las ventanas. Alguien tenía que regar los geranios.",
  "Pasaron los años como pasan en las vecindades: se fue la familia del 5 y llegó otra, se murió el perro de don Chucho, pintaron el zaguán de verde y luego otra vez de café. A doña Amparo le empezaron a doler las rodillas, y ya no subía a la azotea más que una vez por semana. Las gelatinas las vendía sentada. La llave siguió en su clavo.",
  "Un jueves de agosto, a media tarde, se soltó un aguacero de esos que inundan la calle en cinco minutos. Doña Amparo estaba calentando su café cuando tocaron el zaguán: tres golpes, despacio, como de alguien que no sabe si está en el lugar correcto.",
  "Salió con el rebozo sobre la cabeza. En la puerta había una muchacha empapada, de unos treinta años, con un niño de la mano. El niño tendría cuatro o cinco años y la miraba muy serio desde abajo de una gorra de beisbol.",
  "—Buenas tardes —dijo la muchacha, con un acento que no era de Puebla—. ¿Aquí vive la señora Amparo?",
  "—Para servirle.",
  "—Me dijeron que usted tiene la llave del 4.",
  "Doña Amparo no contestó enseguida. Miró a la muchacha, que tenía los ojos cansados de quien ha viajado mucho, y miró al niño. El niño se quitó la gorra para sacudirle el agua, y doña Amparo vio el remolino. El mismo. Parado en la coronilla, terco, imposible de peinar.",
  "Sintió que le temblaban las rodillas, y no era por la humedad. Se hizo a un lado para que entraran al zaguán, donde no se mojaban, y entornó la puerta de la calle.",
  "—Pasen, pasen, que se van a enfermar.",
  "Fue hasta su cuarto despacio, apoyándose en la pared. Se secó las manos en el delantal. Descolgó la llave del clavo y se quedó un momento mirándola: el listón desteñido, el metal gastado por once años de domingos. Luego regresó al zaguán, donde la muchacha y el niño esperaban sin moverse.",
  "Antes de darle la llave, doña Amparo preguntó:",
  "—¿Y él?",
  "La muchacha bajó los ojos. Afuera seguía lloviendo.",
];
const FRAG1_P = [
  "La boda de mi tía Chela fue el sábado, y yo fui el encargado de los anillos, que es el trabajo más importante de una boda aunque nadie te lo agradezca. Mi mamá me puso un traje gris que me picaba en el cuello y me dijo que si me ensuciaba antes de la iglesia me iba a ir muy mal. No me ensucié antes de la iglesia. Me ensucié después, que no es lo mismo.",
  "En la misa el padre habló muchísimo. Yo creo que habló más que en Navidad. Mi primo Toñito se durmió en la banca y empezó a roncar, y su papá le tapaba la boca con la mano como si fuera un trapo. Cuando llegó mi turno, caminé por el pasillo con la almohadita y los anillos amarrados con un listón, muy despacio, como me habían enseñado. Todos me miraban. Una señora dijo «ay, qué chulo», y yo me puse rojo como un jitomate, pero no se me cayó nada.",
  "En la fiesta hubo mole, arroz y un pastel de tres pisos. Mi tía Chela lloró cuando bailó con mi abuelo, y mi abuelo también lloró, aunque dice que fue por el humo de los cigarros. Yo me comí tres rebanadas de pastel y me manché el traje de chocolate. Mi mamá me vio desde lejos y no me dijo nada, que es peor que cuando sí te dice.",
];
const FRAG2_P = [
  "El mercado abre a las seis, aunque los marchantes llegan a las cinco y media para tener la satisfacción de esperar. A esa hora el pasillo de las frutas ya huele a guayaba y a cloro, una combinación que ningún perfume ha logrado imitar, y doña Licha ya está sentada detrás de sus jitomates, que acomoda en pirámides con una precisión de arquitecta que nadie le ha pedido.",
  "Los clientes del mercado se dividen en dos especies. Están los que preguntan el precio, y están los que preguntan por la familia. Los primeros pagan más. Los segundos se llevan, además del kilo de tomate, la noticia de que el nieto de la de las tortillas se fue a Monterrey, de que el señor de los pollos por fin se casó y de que el ayuntamiento va a remodelar el mercado, como cada año desde 1994.",
  "A las diez llegan los turistas con sus cámaras. Fotografían los chiles, las pirámides de doña Licha y a doña Licha, que no sonríe porque nadie le ha comprado nada. Preguntan si el mole es picante. Se les dice que no, por cortesía. Compran un recuerdo, prueban un chapulín con cara de valentía y se van convencidos de haber conocido México. El mercado, que ha visto pasar a muchos, los despide con la misma indiferencia con la que los recibió.",
];
const FRAG3_P = [
  "Mi papá se levantaba a las cinco, incluso los domingos, incluso cuando ya no tenía que ir a ningún lado. Lo oía desde mi cama: el agua de la llave, la cuchara contra la taza, el radio bajito con las noticias que nunca escuchaba del todo. Yo tenía nueve años y creía que los papás no dormían, que así venían hechos.",
  "Tenía un taller de bicicletas en la esquina de la casa, un cuarto chiquito que olía a aceite y a hule. Ahí aprendí a parchar una llanta antes de aprender a dividir. Él no hablaba mucho mientras trabajaba. Me pasaba las herramientas sin decir para qué eran y esperaba a que yo lo adivinara. Si me equivocaba, no me corregía: tomaba la herramienta correcta y seguía, y yo entendía.",
  "Ahora tengo cincuenta y dos años y también me despierto a las cinco. No sé en qué momento empezó. Pongo el agua, busco la cuchara, prendo el radio bajito. A veces, mientras se calienta el café, me quedo quieto en la cocina oscura y me parece oír, desde algún lugar de la casa, el ruido de una llanta que gira despacio sobre su eje. Entonces apago el radio. No sé por qué. Supongo que para escuchar mejor.",
];
const EJEMPLO_P = [
  "«Las bugambilias», de Inés Carmona, es un cuento breve que forma parte de la antología Calles de Oaxaca, publicada este año. Cuenta la historia de Mateo, un taxista que todas las noches deja a la misma pasajera frente a una casa con bugambilias, sin saber nada de ella. A lo largo del cuento, la rutina se repite con pequeñas variaciones, hasta que una noche la casa aparece a oscuras.",
  "Lo más logrado es el narrador. Carmona elige una tercera persona muy cercana a Mateo, de modo que el lector sabe lo mismo que él: casi nada. Esa limitación, que podría ser un defecto, resulta convincente porque nos obliga a mirar a la pasajera con la misma curiosidad que el taxista. La voz es sobria, con frases cortas y casi sin adjetivos, y eso le da al texto una calma que contrasta con la inquietud que crece en cada página.",
  "Me parece menos convincente el tratamiento del tiempo. Hay saltos de semanas que se resuelven en una sola línea, y en algunos momentos cuesta saber cuánto ha pasado entre una noche y otra. Un poco más de precisión habría hecho más fuerte el desenlace, que llega casi sin aviso.",
  "Aun así, «Las bugambilias» es un cuento muy recomendable para quien disfrute de las historias donde lo importante no se dice. No es un texto para buscar respuestas, sino para quedarse con preguntas. Se lee en quince minutos y se recuerda durante días.",
];
const CAMION_P = [
  "Salgo del hospital a las once y media, cuando ya no queda nadie en la parada más que yo y un señor que vende chicles y que, según mis cálculos, nunca ha vendido uno. El último camión de la ruta 72 pasa a las once cuarenta. Eso dice el letrero. En tres años de turno de noche, nunca lo he visto pasar a las once cuarenta.",
  "Pasa cuando yo llego. A veces a las once treinta y cinco, si salgo temprano; a veces a las once cincuenta, si una paciente no se quería dormir o si la doctora de guardia se acordó de algo a última hora. Llego corriendo, con el uniforme debajo de la chamarra y los tenis desamarrados, y ahí está, con el motor prendido y las luces de adentro amarillas, como una cocina encendida en medio de la noche.",
  "El chofer se llama don Efrén. Lo sé porque lo dice un letrero escrito a mano sobre el parabrisas: «Conduce: Efrén. Dios lo bendiga». Tiene el pelo blanco, un suéter café que no se quita ni en mayo y un radio que siempre está en la misma estación de boleros. Cuando subo, me dice «buenas noches, señorita» y yo le digo «buenas noches, don Efrén», y eso es todo lo que hablamos. En tres años no hemos hablado de nada más. Yo me siento atrás, me quito los tenis y me quedo dormida hasta la colonia.",
  "Una vez le pregunté a una compañera de la mañana a qué hora pasaba el 72 de las once cuarenta. Se rio. Me dijo que ese camión no existía, que el último pasaba a las once y cuarto, que a ver si no me estaba subiendo a un camión pirata. Yo no le contesté. Pensé que se equivocaba, porque las compañeras de la mañana nunca saben nada de la noche.",
  "El martes pasado salí tarde. Una señora del cuarto 12 se puso mal y tuvimos que esperar a que se estabilizara. Llegué a la parada a las doce y cinco, segura de que esa vez sí me iba a tocar caminar. El camión estaba ahí. Pero las luces eran blancas, no amarillas, y en lugar de boleros sonaba una estación de noticias.",
  "El chofer era un muchacho de unos veinticinco años, con gorra y audífonos en el cuello. Me abrió la puerta sin mirarme.",
  "—¿Y don Efrén? —le pregunté.",
  "—Se jubiló el viernes —dijo—. Ya estaba grande, el señor. Le dolía mucho la espalda.",
  "Subí. Pagué. Me senté atrás, pero no me quité los tenis. No sé por qué, no tenía sueño. Miraba las calles vacías por la ventana y pensaba en el suéter café, en los boleros, en la palabra «grande», que en la boca del muchacho sonaba como algo que se acaba.",
  "En el semáforo de la avenida, el muchacho me miró por el espejo.",
  "—Usted es la enfermera, ¿verdad? —preguntó.",
  "Le dije que sí.",
  "—Me dijo don Efrén que no me fuera sin usted. Que siempre sale tarde, pero que siempre sale.",
  "No supe qué contestar. El semáforo se puso en verde. El muchacho se quitó los audífonos del cuello, los guardó en la guantera y, después de pensarlo un momento, le cambió a la estación del radio.",
  "Me quité los tenis. Afuera, la ciudad pasaba despacio, como si también tuviera sueño. Antes de llegar a la colonia ya estaba dormida, y soñé que alguien manejaba con cuidado para no despertarme.",
];
const MODELO = "«La llave del 4» es un cuento corto, escrito para Sobremesa, que transcurre en una vecindad del centro de Puebla. Su protagonista, doña Amparo, una mujer mayor que vive sola, guarda durante años la llave del departamento de un vecino joven que se fue a trabajar a Chicago. La historia sigue su rutina, sus pequeños sacrificios y su espera, hasta que un día de lluvia alguien toca el zaguán. El narrador cuenta en tercera persona, pero se queda muy cerca de la protagonista. Por eso el lector conoce sus dudas sin que ella las diga en voz alta: en una noche de insomnio, el texto pasa al estilo indirecto libre y escuchamos sus preguntas como si fueran nuestras. Lo más logrado es precisamente esa contención. El cuento nunca explica qué siente doña Amparo por Julián, y sin embargo todo lo muestra: la renta que paga en secreto, la foto que limpia cada domingo, los geranios que riega aunque no sean suyos. También resulta convincente la manera en que la vecindad funciona como un personaje más. El patio, la azotea y el tendedero no son un simple decorado, sino el espacio donde se mide el paso del tiempo, porque los vecinos cambian y solo ella permanece. El registro también ayuda: los personajes hablan con la oralidad del centro de México, con expresiones como «nomás» o «ya mero», y por eso los diálogos suenan verdaderos sin necesidad de explicarlos. Me parece menos convincente la escena de la llamada a Chicago, que se resuelve demasiado rápido y rompe un poco el ritmo lento del resto. Aun así, es un detalle menor frente a la fuerza del final, que deja abiertas casi todas las preguntas y obliga al lector a imaginar lo que doña Amparo todavía no sabe. Es un cuento muy recomendable para quien quiera practicar la lectura entre líneas, y también para quien alguna vez haya esperado a alguien que no volvió.";

const LLAVE = LLAVE_P.join(" ");
const CAMION = CAMION_P.join(" ");
const story = (title: string, parts: string[]): Block => ({
  kind: "dialogue",
  lines: parts.map((es, i) => ({ who: i === 0 ? `${title} (1/${parts.length})` : `(${i + 1}/${parts.length})`, es })),
});
const LLAVE_BLOCK = story("«La llave del 4» · cuento original de Sobremesa", LLAVE_P);
const FRAG1 = story("Fragmento 1 · «La boda»", FRAG1_P);
const FRAG2 = story("Fragmento 2 · «El mercado»", FRAG2_P);
const FRAG3 = story("Fragmento 3 · «Las cinco»", FRAG3_P);
const EJEMPLO = story("Reseña · revista «Tinta de Jacaranda»", EJEMPLO_P);
const CAMION_BLOCK = story("«El último camión» · cuento original de Sobremesa", CAMION_P);

/** Terms of literary analysis (rubric H: at least one). */
const ANALYSIS = "(narrador|narradora|la voz|una voz|su voz|voz narrativa|el tono|un tono|su tono|punto de vista|estilo indirecto libre|primera persona|tercera persona|registro)";
/** A valuation: what works, what convinces less. */
const VALUATION =
  "(lo m[aá]s logrado|lo menos logrado|(resulta|es|me parece|me pareci[oó]|parece) (muy |poco |m[aá]s |menos |bastante |algo )?(convincente|lograd[oa]|acertad[oa]|eficaz|conmovedor[a]?|original|d[eé]bil|lent[oa]|predecible|forzad[oa]|brillante|precis[oa]|verdader[oa]|cre[ií]ble)|me (gust[oó]|gusta|convenci[oó]|convence|conmovi[oó]|conmueve|sorprendi[oó])|un acierto|el (gran |mayor )?acierto|el punto (d[eé]bil|fuerte)|(no )?funciona (muy )?bien)";
/** An argument for a valuation. */
const CAUSE = "(porque|ya que|pues|por eso|de modo que|gracias a|debido a|puesto que|dado que|as[ií] que)";
/** A recommendation. */
const RECOMMEND = "(recomendable|recomiendo|lo recomiendo|la recomiendo|recomendar[ií]a|vale la pena|para quien|para quienes|no se lo pierdan?)";
/** A text with at least two sentence ends before the last one: three sentences. */
const THREE_SENTENCES = "(?=(.*?[.!?;] ){2})";
const READING_NOTE = "Any reading the text supports is accepted: say what you think and, if you can, what in the text makes you think so.";

// ---------------------------------------------------------------------------
// U77.L01 — Leer un cuento

const REALLY =
  "En apariencia es la historia de una llave, pero en realidad trata de la espera y de la lealtad. Doña Amparo cuida el cuarto de Julián como si fuera su hijo, aunque nadie se lo pide. El final sugiere que él no va a volver, y que la espera termina de otra manera.";
const THEME =
  "(esper[a-záéíóúñü]*|lealtad|fidelidad|leal|fiel|soledad|sol[oa]|migraci[oó]n|migrante|emigr[a-záéíóúñü]*|ausencia|amor|cari[ñn]o|cuid[a-záéíóúñü]*|p[eé]rdida|perder|esperanza|promesa|familia|madre|hijo|abandono|duelo|memoria|olvido|irse|quedarse|se quedan|los que se van|tiempo)";

const L01: Lesson = {
  id: "U77.L01",
  slug: "u77-l01",
  title: "Leer un cuento",
  profile: "CO",
  minutes: "18–22",
  objective: "Read a complete short story and understand the plot, the characters and what the text suggests without saying it.",
  version: "1",
  after: ["U76.L04"],
  activities: [
    {
      id: "U77.L01.a01",
      kind: "explain",
      step: 1,
      title: "Primero, todo sin parar",
      concepts: [CARD.cuento, CARD.personaje, CARD.lector, CARD.finalAbierto, CARD.vecindad, CARD.zaguan, CARD.tendedero, CARD.azotea, CARD.remitente, CARD.giro, CARD.empolvado, CARD.entornar, CARD.llave],
      blocks: [
        { kind: "text", text: "**Primero lee todo sin parar.** No busques cada palabra. Después pregúntate: ¿qué cambia entre el principio y el final? ¿Qué sabe el lector que el personaje no sabe? Un cuento no siempre tiene moraleja, y un **final abierto** no es un error: te deja la última parte a ti." },
        {
          kind: "examples",
          items: [
            { es: "la vecindad", en: "homes around a shared courtyard, with shared washing areas [V]" },
            { es: "el zaguán", en: "the covered entrance and big door from the street" },
            { es: "el tendedero · la azotea", en: "the clothesline · the flat roof where washing is hung" },
            { es: "el remitente", en: "the sender's name and address on an envelope" },
            { es: "un giro", en: "a money transfer, often from the United States" },
            { es: "empolvado · entornar la puerta", en: "dusty · to leave the door ajar" },
            { es: "nomás · ya mero · que en paz descanse", en: "just · almost there · may she rest in peace (everyday Mexican speech)" },
          ],
        },
        LLAVE_BLOCK,
        { kind: "note", text: "**In English:** «La llave del 4» is an original story written for Sobremesa, set in a vecindad in the centre of Puebla. The narrator speaks in the third person but stays close to doña Amparo. Read it once for the story; the questions come after." },
      ],
    },
    build("U77.L01.a02", CARD.trama, "*Ordena* cinco momentos del cuento.", ["Julián le deja la llave a doña Amparo y se va a Chicago.", "Llegan cartas y una postal; luego, nada.", "Doña Amparo empieza a pagar la renta del 4.", "Pasan los años y le empiezan a doler las rodillas.", "Una muchacha con un niño toca el zaguán."], "Departure, letters, the rent, the years, the visit."),
    pick("U77.L01.a03", CARD.giro, "Cuando dejan de llegar los giros, ¿quién paga la renta del 4?", ["Doña Amparo, sin decírselo a nadie", "Don Fermín, el dueño"], 0, "Half with her pension and half with what she makes selling gelatinas; nobody knows, though everyone suspects.", { scene: LLAVE_BLOCK }),
    pick("U77.L01.a04", CARD.personaje, "¿Qué ve doña Amparo en el niño cuando se quita la gorra?", ["El remolino de Julián", "Una foto de Julián"], 0, "The same cowlick «parado en la coronilla»: the text doesn't say who the boy is, but it shows you.", { scene: LLAVE_BLOCK }),
    interpret("U77.L01.a05", CARD.llave, "¿Por qué guarda doña Amparo la llave durante tantos años?", LLAVE_BLOCK, ["(prometi|promesa|promise|se la (dio|encarg)|gave|asked|pidi[oó]|gu[aá]rdemela|c[uú]ideme|esper|wait|hope|esperanza|vuelv|volver|come back|return|cari[ñn]o|quiere|love|cares|hijo|son|fiel|loyal|leal)"], "Porque Julián se la encargó («usted guárdemela») y porque, aunque nunca lo dice, lo quiere como a un hijo y sigue esperando que vuelva.", "He asked her to; and, without saying so, she loves him and keeps hoping. " + READING_NOTE),
    interpret("U77.L01.a06", CARD.remitente, "¿Qué sabemos de Julián, y cómo lo sabemos?", LLAVE_BLOCK, ["(chicago|estados unidos|united states|norte|cocina|kitchen|remolino|cowlick|veintid[oó]s|22|mam[aá]|madre|mother|fr[ií]o|cold)", "(carta|letter|postal|postcard|foto|photo|recuerd|memor|remember|vecin|neighbo|teor[ií]a|rumor|dice|dijo|narrador|narrator|giro|sobre|envelope)"], "Que se fue a Chicago a los veintidós años, trabajaba en una cocina y tenía un remolino. Lo sabemos por sus cartas y la postal, por lo que recuerda doña Amparo y por las teorías de los vecinos; nunca habla él.", "His letters, the postcard, her memories, the neighbours' theories: we never hear him directly."),
    interpret("U77.L01.a07", CARD.personaje, "¿Quién podría ser la muchacha, y quién el niño? ¿Qué pistas da el texto?", LLAVE_BLOCK, ["(remolino|cowlick|pelo|hair|acento|accent|viaj|travel|ojos cansados|tired eyes|la llave del 4)", "(hij[oa]|son|esposa|wife|pareja|partner|novia|girlfriend|familia|family|mujer de)"], "Probablemente la pareja de Julián y su hijo: el niño tiene el mismo remolino, ella tiene un acento de fuera y viene a pedir la llave del 4.", "Probably Julián's partner and son: the cowlick, the accent, the key. " + READING_NOTE),
    interpret("U77.L01.a08", CARD.finalAbierto, "«—¿Y él? La muchacha bajó los ojos.» ¿Qué sugiere ese final?", LLAVE_BLOCK, ["(mala noticia|bad news|muri|muert|dead|died|no va a volver|no volver|won.?t (come|return)|not coming|isn.?t coming|no viene|no vino|pas[oó] algo|something (bad )?happened|triste|sad|pena|grief|preso|c[aá]rcel|prison|jail|deport|no puede|can.?t come|perdid|lost)"], "Que algo le pasó a Julián: quizá murió, quizá está preso o deportado, o simplemente no va a volver. El texto no lo dice; lo deja abierto.", "Something happened to him, and he isn't coming. The ending stays open: that silence is the answer. " + READING_NOTE),
    interpret("U77.L01.a09", CARD.empolvado, "¿Qué ha cambiado en doña Amparo entre el principio y el final del cuento?", LLAVE_BLOCK, ["(mayor|vieja|envejec|older|old|aged|edad|age|rodillas|knees|cansad|tired|d[eé]bil|weak|duda|doubt|miedo|fear|teme|tembl|trembl|ya no sube|sentada|termin|ends?|acab|over|entreg|hand|dar la llave|give|sabe|knows|la espera)"], "Ha envejecido: le duelen las rodillas y ya casi no sube a la azotea. Y al final la espera se termina: tiene que entregar la llave, y quizá recibir una mala noticia.", "She has aged, and her waiting is ending: the key goes back. " + READING_NOTE),
    own(
      "U77.L01.a10",
      CARD.cuento,
      "*Escribe* en tres oraciones de qué trata el cuento «en realidad»: no la historia, sino el sentido.",
      REALLY,
      `^${words(20)}(?!(\\S+\\s+){120})${THREE_SENTENCES}(?=.*${at(THEME)})${noCopyFrom(LLAVE)}${notCopy(REALLY)}${PARA}$`,
      "What counts: three sentences, 20–120 words, about what the story is really about (waiting, loyalty, absence…), in your own words.",
      { long: true, placeholder: "tres oraciones", wrong: [{ answer: "Hay que cumplir siempre las promesas.", feedback: "That's a moral, and stories don't always have one: say what it's about (the waiting, the absence…) in three sentences.", tag: "moraleja" }] },
    ),
    wrapup(
      "U77.L01.a11",
      ["Read once without stopping, then ask what changes and what the reader knows.", "An open ending isn't a mistake: the text shows (the cowlick, the lowered eyes) instead of saying."],
      ["Next: who tells a story, and in what voice."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U77.L02 — Narrador y voz

const NEUTRAL = "Doña Licha ya está sentada detrás de sus jitomates, que acomoda en pirámides con mucho cuidado. Los turistas compran un recuerdo, prueban un chapulín y se van.";
const IRONIC = "Doña Licha ya está sentada detrás de sus jitomates, que acomoda en pirámides con una precisión de arquitecta que nadie le ha pedido. Compran un recuerdo, prueban un chapulín con cara de valentía y se van convencidos de haber conocido México.";

const L02: Lesson = {
  id: "U77.L02",
  slug: "u77-l02",
  title: "Narrador y voz",
  profile: "CO",
  minutes: "14–16",
  objective: "Tell narrators apart and recognise the voice and the tone of a passage.",
  version: "1",
  after: ["U77.L01"],
  activities: [
    {
      id: "U77.L02.a01",
      kind: "explain",
      step: 1,
      title: "¿Quién cuenta, y cómo suena?",
      concepts: [CARD.narrador, CARD.voz, CARD.tono, CARD.puntoDeVista, CARD.ironico, CARD.nostalgico, CARD.nostalgia, CARD.cercano, CARD.distante, CARD.indirectoLibre, F37],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "narrador en primera persona", en: "yo: the protagonist, or a witness who tells someone else's story" },
            { es: "narrador en tercera persona", en: "knows everything, or stays close (cercano) to one character" },
            { es: "la voz", en: "how the narrator sounds: formal, colloquial, ironic, nostalgic" },
            { es: "el tono", en: "the attitude: humour, irony, distance (distante), nostalgia, tenderness" },
          ],
        },
        { kind: "text", text: "**El narrador no es el autor.** El niño de la boda tiene nueve años; quien escribió el texto, no necesariamente." },
        { kind: "text", text: "**Estilo indirecto libre:** los pensamientos del personaje entran en la narración sin *pensó que*. En «La llave del 4»: *¿Y si no volvía? (…) Bueno, ¿y qué? Alguien tenía que abrir las ventanas.* Es doña Amparo quien se pregunta, pero el narrador no lo anuncia." },
        FRAG1,
        FRAG2,
        FRAG3,
        { kind: "note", text: "**In English:** read each passage and listen for who is speaking and how. Then read one aloud in the narrator's voice: speaking is practice for now (M6), and it will count once the voice check is ready." },
      ],
    },
    pick("U77.L02.a02", CARD.narrador, "Fragmento 1: ¿quién narra, y con qué tono?", ["Un niño, en primera persona, con humor", "Un narrador en tercera persona, con nostalgia"], 0, "*Yo fui el encargado de los anillos*: a child's logic (*me ensucié después, que no es lo mismo*) makes it funny.", { scene: FRAG1 }),
    pick("U77.L02.a03", CARD.ironico, "Fragmento 2: ¿quién narra, y con qué tono?", ["Una cronista en tercera persona, con ironía distante", "Una vendedora del mercado, en primera persona, con humor"], 0, "No *yo*: she watches from outside, and the irony is in the details (*dos especies*, *como cada año desde 1994*).", { scene: FRAG2 }),
    pick("U77.L02.a04", CARD.nostalgico, "Fragmento 3: ¿quién narra, y con qué tono?", ["Un hombre que recuerda a su padre, en primera persona, con nostalgia", "Un niño de nueve años que cuenta su día, con humor"], 0, "He was nine then; now he's fifty-two and remembers.", { scene: FRAG3, wrong: { 1: { feedback: "The boy of nine is the man remembering: *ahora tengo cincuenta y dos años*. The narrator speaks from now.", tag: "narrador-tiempo" } } }),
    pick("U77.L02.a05", CARD.indirectoLibre, "«¿Y si no volvía? ¿Y si se había casado allá…? Bueno, ¿y qué?» ¿Quién se hace esas preguntas?", ["Doña Amparo: son sus pensamientos, sin «pensó que»", "El narrador, que le pregunta al lector"], 0, "Free indirect style: her thoughts inside the narration.", { scene: LLAVE_BLOCK, wrong: { 1: { feedback: "These are doña Amparo's thoughts that night, told without *pensó que*: free indirect style.", tag: "indirecto-libre" } } }),
    pick("U77.L02.a06", CARD.narrador, "Fragmento 3: «Ahora tengo cincuenta y dos años.» ¿Quién tiene cincuenta y dos años?", ["El narrador", "El autor del texto"], 0, "The narrator is a voice inside the text; we know nothing about the author's age.", { scene: FRAG3, wrong: { 1: { feedback: "That's the narrator speaking: the author and the narrator aren't the same person.", tag: "autor-narrador" } } }),
    interpret("U77.L02.a07", CARD.tono, "Fragmento 1: ¿cómo se nota el humor? Da un ejemplo del texto.", FRAG1, ["(ensuci|no es lo mismo|ronc|snor|jitomate|tomato|rojo|tres rebanadas|three slices|peor|worse|trabajo m[aá]s importante|most important|humo|smoke|navidad|christmas|trapo|picaba|itch|abuelo)"], "El niño cuenta todo con su lógica: dice que no se ensució antes de la iglesia, sino después, «que no es lo mismo», y que el silencio de su mamá «es peor que cuando sí te dice».", "A child's logic and exaggeration (*habló más que en Navidad*), told very seriously."),
    interpret("U77.L02.a08", CARD.distante, "Fragmento 2: ¿cómo se nota la ironía? Da un ejemplo del texto.", FRAG2, ["(especies|species|satisfacci[oó]n de esperar|arquitecta|architect|nadie le ha pedido|1994|como cada a[ñn]o|every year|convencidos|convinced|conocido m[eé]xico|valent|brav|cortes[ií]a|courtesy|politeness|indiferencia|indifferen|perfume)"], "Dice lo contrario de lo que piensa o exagera con seriedad: el mercado se remodela «como cada año desde 1994», y los turistas se van «convencidos de haber conocido México».", "Saying one thing to mean another: the promised remodelling, the tourists' «conocer México»."),
    interpret("U77.L02.a09", CARD.nostalgia, "Fragmento 3: ¿cómo se nota la nostalgia? Da un ejemplo del texto.", FRAG3, ["(cinco|five|radio|cuchara|spoon|llanta|tire|tyre|taller|workshop|aceite|oil|herramienta|tool|caf[eé]|coffee|cocina|kitchen|apago|turn(s|ed)? off|escuchar mejor)"], "Repite los gestos de su padre: se despierta a las cinco, prende el radio bajito, y al final cree oír una llanta que gira. Apaga el radio «para escuchar mejor»: lo extraña.", "He repeats his father's mornings, and listens for him. The tone is quiet, with short sentences."),
    own(
      "U77.L02.a10",
      CARD.ironico,
      `*Reescribe* con tono neutro, sin ironía (los turistas compran, prueban y se van): «${IRONIC}»`,
      NEUTRAL,
      `^${words(12)}${keeps("jitomat", "chapul")}${avoids("arquitecta")}(?!.*nadie le ha pedido)(?!.*valent)(?!.*convencid)(?!.*conocido m[eé]xico)${notCopy(NEUTRAL)}${PARA}$`,
      "What counts: the same facts (the tomatoes in pyramids, the tourists and the chapulín) without the ironic comments (*precisión de arquitecta, cara de valentía, convencidos de haber conocido México*).",
      { long: true, placeholder: "las dos oraciones, con tono neutro", wrong: [{ answer: IRONIC, feedback: "Still ironic: take out the comments (*de arquitecta que nadie le ha pedido, con cara de valentía, convencidos de…*) and keep the facts.", tag: "tono-ironico" }] },
    ),
    wrapup(
      "U77.L02.a11",
      ["First or third person, close or distant; the voice (how it sounds) and the tone (the attitude).", "The narrator isn't the author; free indirect style lets a character think without *pensó que*."],
      ["Next: writing a critical review."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U77.L03 — Reseña crítica

const REVIEW_CHECK =
  "Rubric H, points checked now: 300–450 words, at least one term of analysis (*narrador, voz, tono, punto de vista*), at least two valuations (*lo más logrado es…, resulta convincente, me parece menos convincente…*) with at least one reason (*porque, ya que…*), a recommendation, and no six words in a row copied from the story. Whether the summary stays under 40% and doesn't give the ending away is «pendiente de revisión».";

const L03: Lesson = {
  id: "U77.L03",
  slug: "u77-l03",
  title: "Reseña crítica",
  profile: "ES",
  minutes: "20–25",
  objective: "Write a 300–450 word critical review of a story from this unit.",
  version: "1",
  after: ["U77.L02"],
  activities: [
    {
      id: "U77.L03.a01",
      kind: "explain",
      step: 4,
      title: "Resumir poco, analizar y valorar",
      concepts: [CARD.resena, CARD.logrado, CARD.convincente, CARD.recomendable, CARD.aLoLargo, CARD.desenlace, CARD.trama, CARD.lector],
      blocks: [
        { kind: "text", text: "**Las partes de una reseña:** 1) presentación (título, tipo de texto); 2) un resumen breve, **sin contar el final**; 3) análisis: el narrador, la voz, un recurso; 4) valoración con argumentos; 5) recomendación." },
        {
          kind: "examples",
          items: [
            { es: "Lo más logrado es…", en: "the best thing about it is…" },
            { es: "Resulta convincente porque… · Me parece menos convincente…", en: "a valuation, with a reason" },
            { es: "A lo largo del cuento…", en: "throughout the story" },
            { es: "Es muy recomendable para quien…", en: "a recommendation" },
          ],
        },
        EJEMPLO,
        { kind: "text", text: "**Rúbrica H:** 300–450 palabras; el resumen, como mucho el 40 %; al menos un término de análisis; al menos dos valoraciones argumentadas; una recomendación; nada copiado del cuento (seis palabras seguidas o más)." },
        { kind: "note", text: `**In English:** a review that only retells the story isn't a review. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U77.L03.a02", CARD.trama, "«Cuenta la historia de Mateo, un taxista que todas las noches deja a la misma pasajera…» ¿Qué parte de la reseña es?", ["El resumen", "La valoración"], 0, "It tells what happens, briefly, without the ending.", { scene: EJEMPLO }),
    pick("U77.L03.a03", CARD.narrador, "«Carmona elige una tercera persona muy cercana a Mateo, de modo que el lector sabe lo mismo que él.» ¿Qué parte es?", ["El análisis", "La presentación"], 0, "It describes a choice of the text (the narrator) and its effect.", { scene: EJEMPLO }),
    pick("U77.L03.a04", CARD.convincente, "«Me parece menos convincente el tratamiento del tiempo.» ¿Qué parte es?", ["La valoración", "El resumen"], 0, "A judgement, followed by its reason (*hay saltos de semanas…*).", { scene: EJEMPLO }),
    pick("U77.L03.a05", CARD.recomendable, "«Es un cuento muy recomendable para quien disfrute de las historias donde lo importante no se dice.» ¿Qué parte es?", ["La recomendación", "El análisis"], 0, "Who it's for: the closing of a review.", { scene: EJEMPLO }),
    pick("U77.L03.a06", CARD.desenlace, "Una reseña de «La llave del 4» dice: «Al final llega la esposa de Julián con su hijo y le cuenta que él murió en Chicago.» ¿Qué problema tiene?", ["Cuenta el final, y además lo cierra cuando el cuento lo deja abierto", "Ninguno: es un buen resumen"], 0, "A review doesn't give the ending away, and this one invents an answer the story doesn't give.", { wrong: { 1: { feedback: "It gives the ending away, and closes what the story leaves open.", tag: "final-contado" } } }),
    own(
      "U77.L03.a07",
      CARD.resena,
      "*Escribe* una reseña crítica (300–450 palabras) de «La llave del 4» o de uno de los tres fragmentos: presentación, resumen breve sin el final, análisis, valoración con argumentos y recomendación.",
      MODELO,
      `^${words(300)}(?!(\\S+\\s+){470})(?=.*${at(ANALYSIS)})${times(2, VALUATION)}(?=.*${at(CAUSE)})(?=.*${at(RECOMMEND)})${noCopyFrom(LLAVE)}${noCopyFrom([...FRAG1_P, ...FRAG2_P, ...FRAG3_P].join(" "))}${notCopy(MODELO)}${LONG_TEXT}$`,
      REVIEW_CHECK,
      {
        long: true,
        maxChars: 5000,
        placeholder: "tu reseña",
        wrong: [{ answer: "«La llave del 4» cuenta la historia de doña Amparo, que vive en una vecindad de Puebla. Un vecino joven, Julián, se va a Chicago y le deja la llave de su cuarto. Primero manda cartas y dinero, luego deja de escribir. Doña Amparo paga la renta y limpia el cuarto cada domingo. Pasan los años y un día de lluvia alguien toca el zaguán.", feedback: "This only retells the story: add the analysis (the narrator, the voice), two valuations with reasons and a recommendation.", tag: "resena-resumen" }],
      },
    ),
    wrapup(
      "U77.L03.a08",
      ["A review: presentation, a short summary without the ending, analysis, argued valuation, recommendation.", "*Lo más logrado es…, resulta convincente porque…, me parece menos convincente…*"],
      ["Next: the Unit 77 check, on a new story, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U77.L04 — Comprobación de la Unidad 77

const VALUE_MODEL =
  "Lo más logrado de «El último camión» es la narradora, porque cuenta todo con cansancio y con humor, sin explicar nunca lo que siente. El lector entiende antes que ella que don Efrén la esperaba cada noche. Me parece menos convincente la escena de la compañera de la mañana, que adelanta demasiado la sorpresa. Aun así, el final resulta conmovedor. Es un cuento muy recomendable.";

const L04: Lesson = {
  id: "U77.L04",
  slug: "u77-l04",
  title: "Comprobación de la Unidad 77",
  profile: "CP",
  minutes: "20–25",
  objective: "Show, on your own, that you can read a new story, its narrator and its tone, and value it with arguments.",
  version: "1",
  after: ["U77.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U77.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 77",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas ni glosas. Lee «El último camión», un cuento nuevo: **1)** contesta cinco preguntas de sentido; **2)** di quién narra y con qué tono, con ejemplos; **3)** escribe un párrafo de valoración. Nada se bloquea." },
        CAMION_BLOCK,
        { kind: "note", text: `${READING_NOTE} ${RUBRIC_NOTE_C1}` },
      ],
    },
    interpret("U77.L04.a02", CARD.personaje, "¿Por qué la narradora siempre alcanza el camión, aunque llega a horas distintas?", CAMION_BLOCK, ["(esper|wait|aguard)"], "Porque don Efrén la espera cada noche, aunque ella no lo sabe.", "Don Efrén waits for her."),
    interpret("U77.L04.a03", CARD.lector, "¿Qué sugiere lo que dice la compañera de la mañana sobre el camión de las once cuarenta?", CAMION_BLOCK, ["(no exist|doesn.?t exist|did ?n.?t exist|didn.?t exist|no hay|no es (oficial|real)|not (official|real|scheduled)|pirata|once y cuarto|11:15|quarter past|extra|fuera de horario|unofficial|por ella|for her|la esper|waits? for her|waited)"], "Que oficialmente no hay camión a esa hora: don Efrén hace el último viaje más tarde, o la espera, solo por ella.", "Officially there's no 11:40 bus: the last one is at 11:15. The reader understands before she does."),
    interpret("U77.L04.a04", CARD.tono, "Esa noche, con el chofer nuevo, ¿por qué no se quita los tenis?", CAMION_BLOCK, ["(conf[ií]|trust|insegur|unsafe|safe|segur|extra[ñn]|miss|triste|sad|cambi|chang|alert|nervi|desconoc|stranger|no (lo )?conoc|doesn.?t know|sin don efr|without|tranquil|relax|c[oó]mod|comfortable|en casa|at home|sue[ñn]o|sleep|preocup|worr|inquiet|uneasy|duel|pena|grief|algo se acab|something (has )?end)"], "Porque ya no se siente segura ni en casa: el camión no es el mismo sin don Efrén, y algo se acabó.", "Without don Efrén, the bus isn't home anymore."),
    interpret("U77.L04.a05", CARD.desenlace, "¿Qué significa que el muchacho le cambie a la estación del radio?", CAMION_BLOCK, ["(bolero|efr[eé]n|misma|same|como (lo hac[ií]a )?[eé]l|continu|cuid|care|look(s|ing)? after|tradici|costumbre|habit|ritual|hered|inherit|promesa|promise|respet|respect|ahora [eé]l|now he|toma el lugar|takes (over|his place)|replace)"], "Que pone los boleros de don Efrén: va a cuidarla como él, cumple lo que le pidió.", "He puts on don Efrén's boleros: he takes over the care."),
    interpret("U77.L04.a06", CARD.finalAbierto, "¿Qué ha cambiado para la narradora al final del cuento?", CAMION_BLOCK, ["(dorm|sleep|asleep|segur|safe|tranquil|calm|alivi|relie|conf[ií]|trust|cuid|cared|alguien|someone|no est[aá] sola|not alone|compa[ñn]|sabe que|knows|entiende|understands|descubr|discover|realiz)"], "Sabe ahora que alguien la cuidaba sin decirlo, y que alguien sigue cuidándola: se quita los tenis y vuelve a dormir tranquila.", "She knows she was cared for, and still is: she sleeps again."),
    interpret("U77.L04.a07", CARD.narrador, "¿Quién narra «El último camión» y con qué tono? Da un ejemplo del texto.", CAMION_BLOCK, ["(primera persona|first person|ella misma|herself|la enfermera|enfermera|nurse|protagonist|yo)", "(cansad|tired|tiern|tender|c[aá]lid|warm|humor|funny|ir[oó]ni|iron|nostal|melanc|sencill|simple|cotidian|everyday|tranquil|calm|suave|soft|emoti|dulce|sweet|ternura|triste|sad)", "(chicle|gum|letrero|sign|bolero|su[eé]ter|sweater|cocina encendida|kitchen|tenis|sneakers|grande|compa[ñn]eras de la ma[ñn]ana|once cuarenta|11:40|aud[ií]fono|headphone|radio|dios lo bendiga|bless)"], "La narradora es la propia enfermera, en primera persona. El tono es cansado pero tierno, con un poco de humor: el señor de los chicles «nunca ha vendido uno», y el camión parece «una cocina encendida en medio de la noche».", "First person, the nurse herself; tired, tender and a little funny."),
    own(
      "U77.L04.a08",
      CARD.logrado,
      "*Escribe* un párrafo de valoración de «El último camión» (50–180 palabras): al menos un término de análisis, dos valoraciones y por qué.",
      VALUE_MODEL,
      `^${words(50)}(?!(\\S+\\s+){190})(?=.*${at(ANALYSIS)})${times(2, VALUATION)}(?=.*${at(CAUSE)})${noCopyFrom(CAMION)}${notCopy(VALUE_MODEL)}${LONG_TEXT}$`,
      "Rubric H, points checked now: 50–180 words, a term of analysis (*narradora, voz, tono…*), two valuations (*lo más logrado es…, me parece menos convincente…*) with a reason, and nothing copied from the story.",
      { long: true, placeholder: "tu párrafo" },
    ),
    wrapup(
      "U77.L04.a09",
      ["Unit 77 check done: a new story read, its narrator and tone described, and a valuation argued.", "Anything to reinforce comes back in your reviews."],
      ["Next: academic and specialised language (Unit 78)."],
    ),
  ],
};

export const UNIT_77: Unit = {
  id: "U77",
  slug: "u77",
  number: 77,
  level: "c1",
  course: "C1.3",
  title: "Leer literatura",
  english: "Reading literature",
  purpose:
    "Read a complete story and fragments with different voices: understand what is said and what is only suggested, name the narrator, the voice and the tone, and write a critical review with argued valuations.",
  note: "Every story is an original written for Sobremesa; open endings accept any reading the text supports. Reading a passage aloud is practice (M6).",
  lessons: [L01, L02, L03, L04],
};
