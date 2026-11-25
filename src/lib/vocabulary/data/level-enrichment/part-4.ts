// Part 4 of the Pre-A1 and A1 enrichment (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_4: Record<string, LevelEnrichment> = {
  "medio-trabajo-y-oficina-escritorio": {
    definitionEs: "Mesa para trabajar o estudiar; también, la pantalla principal de la computadora.",
    examples: [
      { es: "Mi computadora está en el escritorio de la oficina.", en: "My computer is on the desk at the office." },
      { es: "Puedes guardar el archivo en el escritorio.", en: "You can save the file on the desktop." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Colocación dudosa eliminada. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-casa-y-vida-diaria-closet": {
    definitionEs: "Mueble o espacio en la pared para guardar ropa.",
    examples: [
      { es: "Tu chamarra está en el clóset de la entrada.", en: "Your jacket is in the hall closet." },
      { es: "El departamento tiene dos recámaras con clóset.", en: "The apartment has two bedrooms with closets." },
    ],
    collocations: [{ es: "guardar en el clóset", en: "to put away in the closet" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-1-fresco": {
    definitionEs: "Que está recién hecho o cortado; no está viejo ni congelado.",
    examples: [
      { es: "Las tortillas están frescas, son de hoy.", en: "The tortillas are fresh; they're from today." },
      { es: "Quiero comprar fruta fresca para la semana.", en: "I want to buy fresh fruit for the week." },
    ],
    collocations: [
      { es: "pan fresco", en: "fresh bread" },
      { es: "fruta fresca", en: "fresh fruit" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-2-horchata": {
    definitionEs: "Bebida fría y dulce de arroz con canela.",
    examples: [
      { es: "¿Me da una horchata grande, por favor?", en: "Can I have a large horchata, please?" },
      { es: "Mi mamá prepara horchata los domingos.", en: "My mom makes horchata on Sundays." },
    ],
    collocations: [{ es: "agua de horchata", en: "horchata (rice drink)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-gimnasio": {
    definitionEs: "Lugar con aparatos para hacer ejercicio.",
    examples: [
      { es: "El gimnasio de la colonia abre a las seis.", en: "The neighborhood gym opens at six." },
      { es: "Hoy no puedo ir al gimnasio, tengo que trabajar.", en: "I can't go to the gym today; I have to work." },
    ],
    collocations: [{ es: "ir al gimnasio", en: "to go to the gym" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-dolor-de-cabeza": {
    definitionEs: "Malestar que se siente en la frente o detrás de los ojos.",
    examples: [
      { es: "¿Tienes algo para el dolor de cabeza?", en: "Do you have anything for a headache?" },
      { es: "Con tanto ruido en la oficina me da dolor de cabeza.", en: "All the noise at the office gives me a headache." },
    ],
    collocations: [{ es: "tener dolor de cabeza", en: "to have a headache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición en forma impersonal. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-consultorio": {
    definitionEs: "Lugar donde un médico recibe y revisa a sus pacientes.",
    examples: [
      { es: "¿A qué hora abre el consultorio?", en: "What time does the doctor's office open?" },
      { es: "El consultorio de la doctora Ruiz está en la colonia Roma.", en: "Dr. Ruiz's office is in the Roma neighborhood." },
    ],
    collocations: [{ es: "consultorio médico", en: "doctor's office" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-viajes-mapa": {
    definitionEs: "Dibujo de un lugar que muestra calles, ciudades o países.",
    examples: [
      { es: "Necesito un mapa de Oaxaca.", en: "I need a map of Oaxaca." },
      { es: "El mapa está en la pared.", en: "The map is on the wall." },
    ],
    collocations: [{ es: "ver el mapa", en: "to look at the map" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-viajes-trafico": {
    definitionEs: "Muchos carros en la calle al mismo tiempo.",
    examples: [
      { es: "Hoy hay mucho tráfico en el centro.", en: "There's a lot of traffic downtown today." },
      { es: "Salgo temprano de la casa por el tráfico.", en: "I leave home early because of the traffic." },
    ],
    collocations: [
      { es: "hay mucho tráfico", en: "there's a lot of traffic" },
      { es: "estar en el tráfico", en: "to be stuck in traffic" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-normalmente": {
    definitionEs: "Casi siempre; como pasa todos los días.",
    examples: [
      { es: "Normalmente como en casa con mi familia.", en: "I usually eat at home with my family." },
      { es: "¿Normalmente tomas el camión o el metro?", en: "Do you usually take the bus or the subway?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-total": {
    definitionEs: "La suma de todo; la cantidad final que hay que pagar.",
    examples: [
      { es: "¿Cuál es el total, joven?", en: "What's the total, young man?" },
      { es: "En total son ciento veinte pesos.", en: "That's a hundred and twenty pesos in all." },
    ],
    collocations: [
      { es: "en total", en: "in all" },
      { es: "el total de la cuenta", en: "the total bill" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-firma": {
    definitionEs: "Nombre escrito a mano por una persona al final de un documento.",
    examples: [
      { es: "Necesito su firma aquí, por favor.", en: "I need your signature here, please." },
      { es: "La maestra quiere la firma de tus papás en la tarea.", en: "The teacher wants your parents' signature on the homework." },
    ],
    collocations: [{ es: "poner su firma", en: "to sign (to put one's signature)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-dormirse": {
    definitionEs: "Pasar de estar despierto a entrar en el sueño.",
    examples: [
      { es: "No puedo dormirme con tanto ruido.", en: "I can't fall asleep with all this noise." },
      { es: "Los niños tienen que dormirse a las nueve.", en: "The kids have to be asleep by nine." },
    ],
    collocations: [{ es: "dormirse temprano", en: "to fall asleep early" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-casuales-pasale-pasele": {
    definitionEs: "Se dice para invitar a alguien a entrar.",
    examples: [
      { es: "Pásele, señora, está abierto.", en: "Come on in, ma'am, we're open." },
      { es: "¡Hola, Memo! Pásale, siéntate.", en: "Hi, Memo! Come in, have a seat." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-casuales-la-tiendita": {
    definitionEs: "Negocio pequeño de la colonia que vende refrescos, botanas y cosas básicas.",
    examples: [
      { es: "La tiendita de don Pepe abre temprano.", en: "Don Pepe's corner store opens early." },
      { es: "Voy a la tiendita por tortillas.", en: "I'm going to the corner store for tortillas." },
    ],
    collocations: [{ es: "ir a la tiendita", en: "to go to the corner store" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "«colonia» en vez de «barrio». Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-casuales-guero-guera": {
    definitionEs: "Persona de pelo claro o piel blanca; también, forma amable de llamar a alguien.",
    examples: [
      { es: "Mi prima es güera y tiene ojos verdes.", en: "My cousin is blonde and has green eyes." },
      { es: "Pásale, güero, ¿qué vas a llevar?", en: "Come on over, what are you getting?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-provecho": {
    definitionEs: "Se dice a personas que están comiendo, para desearles una buena comida.",
    examples: [
      { es: "—¡Provecho! —Gracias, igualmente.", en: "\"Enjoy your meal!\" \"Thanks, you too.\"" },
      { es: "¡Provecho, doña Lupe! Huele muy rico.", en: "Enjoy your meal, Doña Lupe! It smells great." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-gusta-gustas": {
    definitionEs: "Sirve para ofrecer tu comida a alguien que está contigo.",
    examples: [
      { es: "Hay pan dulce, licenciado, ¿gusta?", en: "There's pan dulce, sir. Would you like some?" },
      { es: "Estoy comiendo palomitas, ¿gustas?", en: "I'm eating popcorn. Want some?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-nos-hablamos-de-tu": {
    definitionEs: "Sirve para proponer un trato menos formal, sin usar «usted».",
    examples: [
      { es: "Somos vecinos, ¿nos hablamos de tú?", en: "We're neighbors. Shall we use tú?" },
      { es: "Ximena, ya somos compañeras. ¿Nos hablamos de tú?", en: "Ximena, we work together now. Shall we use tú?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-hablame-de-tu": {
    definitionEs: "Sirve para pedir a alguien que no use «usted» contigo.",
    examples: [
      { es: "Soy Lupita. Háblame de tú, por favor.", en: "I'm Lupita. Please use tú with me." },
      { es: "Somos compañeros de trabajo, Memo. Háblame de tú.", en: "We're coworkers, Memo. You can use tú with me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Traducción más idiomática. Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-que-le-vaya-bien": {
    definitionEs: "Se dice al despedirse, para desear un buen día a alguien.",
    examples: [
      { es: "Adiós, señora, que le vaya bien.", en: "Goodbye, ma'am. Have a good day." },
      { es: "Gracias, joven. ¡Que le vaya bien!", en: "Thank you, young man. Have a good one!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-una-disculpa": {
    definitionEs: "Sirve para pedir perdón de forma amable y algo formal.",
    examples: [
      { es: "Una disculpa, ya no hay tamales.", en: "My apologies, we're out of tamales." },
      { es: "Una disculpa por llegar tarde a la junta.", en: "My apologies for being late to the meeting." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural («por llegar tarde»). Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-seno": {
    definitionEs: "Palabra amable para llamar a una mujer en el mercado o la calle.",
    examples: [
      { es: "Seño, ¿me da dos kilos de naranja?", en: "Ma'am, can I have two kilos of oranges?" },
      { es: "¿Qué va a llevar, seño?", en: "What are you getting, ma'am?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-don-dona": {
    definitionEs: "Palabra de respeto antes del nombre de una persona mayor.",
    examples: [
      { es: "Buenos días, don Luis.", en: "Good morning, Don Luis." },
      { es: "Doña Carmen es mi vecina.", en: "Doña Carmen is my neighbor." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-marchante-marchanta": {
    definitionEs: "Cliente que compra en el mismo puesto; así llaman los vendedores a la gente.",
    examples: [
      { es: "Pásele, marchante, hoy hay naranja barata.", en: "Come on over, my friend, oranges are cheap today." },
      { es: "Soy marchanta de doña Lupe desde hace años.", en: "I've been a regular at Doña Lupe's stall for years." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-del-nahuatl-popote": {
    definitionEs: "Tubo delgado de plástico o papel para tomar bebidas.",
    examples: [
      { es: "¿Quieres un popote para tu refresco?", en: "Do you want a straw for your soda?" },
      { es: "En esta cafetería no dan popotes de plástico.", en: "This café doesn't give out plastic straws." },
    ],
    collocations: [{ es: "tomar con popote", en: "to drink through a straw" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-en-la-calle-pica": {
    definitionEs: "Sirve para preguntar si una comida o salsa es muy fuerte.",
    examples: [
      { es: "¿Pica la salsa verde, joven?", en: "Is the green salsa spicy?" },
      { es: "Esta salsa roja, ¿pica mucho?", en: "This red salsa, is it very hot?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-en-la-calle-que-le-damos-guerita": {
    definitionEs: "Lo dice un vendedor para preguntar a una clienta qué quiere comprar.",
    examples: [
      { es: "¿Qué le damos, güerita? El jitomate está barato.", en: "What can we get you, miss? Tomatoes are cheap today." },
      { es: "Buenos días, ¿qué le damos, güerita?", en: "Good morning, what can we get you, miss?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-en-la-calle-a-como-el-kilo": {
    definitionEs: "Sirve para preguntar el precio de un kilo en el mercado.",
    examples: [
      { es: "Joven, ¿a cómo el kilo de limón?", en: "How much for a kilo of limes?" },
      { es: "¿A cómo el kilo de tortillas, seño?", en: "How much is a kilo of tortillas, ma'am?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-en-la-calle-deme-medio-kilo": {
    definitionEs: "Sirve para pedir con cortesía la mitad de un kilo.",
    examples: [
      { es: "Deme medio kilo de jitomate.", en: "Half a kilo of tomatoes, please." },
      { es: "Deme medio kilo de tortillas, por favor.", en: "Could I get half a kilo of tortillas, please?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-frases-para-aprender-como-se-escribe": {
    definitionEs: "Sirve para preguntar las letras de una palabra o un nombre.",
    examples: [
      { es: "Su apellido, ¿cómo se escribe?", en: "Your last name, how do you spell it?" },
      { es: "¿Cómo se escribe «Xochimilco»?", en: "How do you spell \"Xochimilco\"?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-2-cruzar": {
    definitionEs: "Pasar de un lado al otro de una calle, un río o un lugar.",
    examples: [
      { es: "Siempre cruzo la avenida en el semáforo.", en: "I always cross the avenue at the light." },
      { es: "Para llegar al mercado, tienes que cruzar el puente.", en: "To get to the market, you have to cross the bridge." },
    ],
    collocations: [{ es: "cruzar la calle", en: "to cross the street" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-adjetivos-2-maximo": {
    definitionEs: "Que es lo más alto o lo más grande posible.",
    examples: [
      { es: "El precio máximo es de doscientos pesos.", en: "The top price is two hundred pesos." },
      { es: "El elevador tiene un peso máximo de ochocientos kilos.", en: "The elevator has a maximum load of eight hundred kilos." },
    ],
    collocations: [
      { es: "como máximo", en: "at most" },
      { es: "al máximo", en: "to the max" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-personas-y-sociedad-cantante": {
    definitionEs: "Persona que hace música con su voz.",
    examples: [
      { es: "Mi cantante favorita es mexicana.", en: "My favorite singer is Mexican." },
      { es: "Ese cantante es de Guadalajara.", en: "That singer is from Guadalajara." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-personas-y-sociedad-muchacha": {
    definitionEs: "Mujer joven, entre niña y adulta.",
    examples: [
      { es: "Esa muchacha es mi prima.", en: "That girl is my cousin." },
      { es: "La muchacha de la tienda es amable.", en: "The young woman at the store is nice." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-personas-y-sociedad-muchacho": {
    definitionEs: "Hombre joven, entre niño y adulto.",
    examples: [
      { es: "El muchacho del mercado es simpático.", en: "The young guy at the market is friendly." },
      { es: "Ese muchacho estudia en mi escuela.", en: "That boy goes to my school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-objetos-y-materiales-paraguas": {
    definitionEs: "Objeto que abres sobre la cabeza para no mojarte con la lluvia.",
    examples: [
      { es: "¿Tienes un paraguas? Está lloviendo mucho.", en: "Do you have an umbrella? It's pouring." },
      { es: "Mi paraguas está en el carro.", en: "My umbrella is in the car." },
    ],
    collocations: [{ es: "abrir el paraguas", en: "to open the umbrella" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-naturaleza-ciencia-y-lugares-1-aguila": {
    definitionEs: "Ave grande que vuela muy alto y caza animales pequeños.",
    examples: [
      { es: "El águila vuela muy alto.", en: "The eagle flies very high." },
      { es: "En el zoológico hay un águila real.", en: "There's a golden eagle at the zoo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado: repetía la bandera del ejemplo de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "extra-naturaleza-ciencia-y-lugares-1-alberca": {
    definitionEs: "Lugar con agua, hecho por personas, para nadar.",
    examples: [
      { es: "El hotel tiene una alberca muy grande.", en: "The hotel has a very big pool." },
      { es: "Los sábados voy a la alberca con mis hijos.", en: "On Saturdays I go to the pool with my kids." },
    ],
    collocations: [{ es: "nadar en la alberca", en: "to swim in the pool" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-naturaleza-ciencia-y-lugares-2-rancho": {
    definitionEs: "Terreno en el campo con casa, animales y cultivos.",
    examples: [
      { es: "Mi abuelo tiene un rancho.", en: "My grandpa has a ranch." },
      { es: "En el rancho hay vacas y caballos.", en: "There are cows and horses on the ranch." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-tecnologia-viajes-y-emergencias-anden": {
    definitionEs: "Lugar junto a las vías donde esperas el metro o el tren.",
    examples: [
      { es: "Hay mucha gente en el andén a esta hora.", en: "The platform is crowded at this time of day." },
      { es: "El metro para Universidad llega a este andén.", en: "The train to Universidad stops at this platform." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-tecnologia-viajes-y-emergencias-tableta": {
    definitionEs: "Aparato plano con pantalla, más grande que un celular.",
    examples: [
      { es: "Mi hijo ve caricaturas en la tableta.", en: "My son watches cartoons on the tablet." },
      { es: "Necesito cargar la tableta para la clase.", en: "I need to charge the tablet for class." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-lenguaje-formal-favor-de": {
    definitionEs: "Sirve en avisos y correos para pedir algo con cortesía.",
    examples: [
      { es: "Favor de no fumar en el edificio.", en: "Please do not smoke in the building." },
      { es: "Favor de enviar sus documentos antes del viernes.", en: "Please send your documents before Friday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-mundo-digital-perfil": {
    definitionEs: "Página con la foto y los datos de una persona en una red social.",
    examples: [
      { es: "Tu perfil no tiene foto.", en: "Your profile doesn't have a photo." },
      { es: "Tengo que actualizar mi perfil en la página de la escuela.", en: "I have to update my profile on the school website." },
    ],
    collocations: [{ es: "foto de perfil", en: "profile picture" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-mundo-digital-videollamada": {
    definitionEs: "Plática por internet donde las personas se ven y se escuchan.",
    examples: [
      { es: "Mañana tengo una videollamada con mi jefe.", en: "I have a video call with my boss tomorrow." },
      { es: "¿Hacemos una videollamada en la noche?", en: "Shall we do a video call tonight?" },
    ],
    collocations: [{ es: "hacer una videollamada", en: "to make a video call" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-profesiones-ingeniero": {
    definitionEs: "Persona que estudia y diseña máquinas, edificios o caminos.",
    examples: [
      { es: "Mi hermana es ingeniera en una fábrica de Puebla.", en: "My sister is an engineer at a factory in Puebla." },
      { es: "Buenos días, ingeniero, ¿cómo está?", en: "Good morning, sir. How are you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-cultura-e-historia-de-mexico-cempasuchil": {
    definitionEs: "Flor naranja que se pone en los altares de Día de Muertos.",
    examples: [
      { es: "El altar de mi casa tiene mucho cempasúchil.", en: "The altar at my house has lots of marigolds." },
      { es: "Vamos a comprar flores de cempasúchil en el mercado.", en: "We're going to buy marigolds at the market." },
    ],
    collocations: [{ es: "flor de cempasúchil", en: "marigold flower" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-cultura-e-historia-de-mexico-zocalo": {
    definitionEs: "Plaza principal de una ciudad mexicana.",
    examples: [
      { es: "Hay un concierto en el zócalo de Oaxaca.", en: "There's a concert in the main square in Oaxaca." },
      { es: "El zócalo está a dos cuadras del hotel.", en: "The main square is two blocks from the hotel." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-cultura-e-historia-de-mexico-grito-de": {
    definitionEs: "Ceremonia de la noche del 15 de septiembre que recuerda el inicio de la Independencia.",
    examples: [
      { es: "Vamos a ver el Grito de Independencia en la plaza.", en: "We're going to watch the Independence Day cry in the square." },
      { es: "En mi pueblo, el presidente municipal da el Grito de Dolores.", en: "In my town, the mayor gives the Grito de Dolores." },
    ],
    collocations: [{ es: "dar el Grito", en: "to give the Independence Day cry" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-cuerpo-y-apariencia-barba": {
    definitionEs: "Pelo que le crece al hombre en la cara, abajo de la boca.",
    examples: [
      { es: "Mi papá tiene barba blanca.", en: "My dad has a white beard." },
      { es: "Memo quiere dejarse la barba.", en: "Memo wants to grow a beard." },
    ],
    collocations: [{ es: "dejarse la barba", en: "to grow a beard" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "avanzado-cuerpo-y-apariencia-bigote": {
    definitionEs: "Pelo que crece arriba de la boca.",
    examples: [
      { es: "Mi tío tiene un bigote muy grande.", en: "My uncle has a really big mustache." },
      { es: "El mesero de bigote es muy amable.", en: "The waiter with the mustache is very nice." },
    ],
    collocations: [{ es: "tener bigote", en: "to have a mustache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "trabajo-correos-electronicos-saludos": {
    definitionEs: "Sirve para despedirse en un correo o mandar buenos deseos.",
    examples: [
      { es: "Gracias por la información. Saludos, Ximena.", en: "Thanks for the information. Regards, Ximena." },
      { es: "Saludos a tu familia.", en: "Say hi to your family." },
    ],
    collocations: [{ es: "mandar saludos", en: "to send one's regards" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "trabajo-servicio-al-cliente-ticket": {
    definitionEs: "Reporte que abres en soporte técnico para pedir ayuda con un problema.",
    examples: [
      { es: "Tengo que abrir un ticket con soporte.", en: "I have to open a ticket with support." },
      { es: "¿Me da el número de ticket, por favor?", en: "Could you give me the ticket number, please?" },
    ],
    collocations: [
      { es: "levantar un ticket", en: "to open a ticket" },
      { es: "número de ticket", en: "ticket number" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "trabajo-contabilidad-y-finanzas-iva": {
    definitionEs: "Impuesto que se suma al precio de muchas cosas en México.",
    examples: [
      { es: "¿El precio incluye IVA?", en: "Does the price include sales tax?" },
      { es: "Son mil pesos más IVA.", en: "It's a thousand pesos plus tax." },
    ],
    collocations: [
      { es: "más IVA", en: "plus VAT" },
      { es: "IVA incluido", en: "VAT included" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "trabajo-legal-y-cumplimiento-terminacion": {
    definitionEs: "Fin de un contrato o de un acuerdo.",
    examples: [
      { es: "Necesito una carta de terminación de contrato.", en: "I need a contract termination letter." },
      { es: "La terminación del servicio de internet tiene un costo.", en: "Canceling the internet service has a fee." },
    ],
    collocations: [{ es: "terminación de contrato", en: "termination of contract" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-mexico": {
    definitionEs: "País de América del Norte, entre Estados Unidos y Guatemala.",
    examples: [
      { es: "Vivo en la Ciudad de México.", en: "I live in Mexico City." },
      { es: "¿Conoces México? Es muy bonito.", en: "Have you been to Mexico? It's beautiful." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-estados-unidos": {
    definitionEs: "País grande de América del Norte, entre Canadá y México.",
    examples: [
      { es: "Mi tío trabaja en Estados Unidos.", en: "My uncle works in the United States." },
      { es: "¿Vas a viajar a Estados Unidos en diciembre?", en: "Are you going to travel to the United States in December?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-canada": {
    definitionEs: "País muy grande y frío al norte de Estados Unidos.",
    examples: [
      { es: "Mi primo estudia en Canadá.", en: "My cousin studies in Canada." },
      { es: "Voy a ir a Canadá en el verano.", en: "I'm going to Canada in the summer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-mexicano": {
    definitionEs: "Que nació en el país al sur de Estados Unidos o viene de allí.",
    examples: [
      { es: "La comida mexicana es muy rica.", en: "Mexican food is delicious." },
      { es: "Mi novia es mexicana, de Guadalajara.", en: "My girlfriend is Mexican, from Guadalajara." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-estadounidense": {
    definitionEs: "Que nació en el país entre Canadá y México o viene de allí.",
    examples: [
      { es: "Mi jefe es estadounidense, pero habla español.", en: "My boss is American, but he speaks Spanish." },
      { es: "Hay muchos turistas estadounidenses en Oaxaca.", en: "There are lots of American tourists in Oaxaca." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-canadiense": {
    definitionEs: "Que nació en el país al norte de Estados Unidos o viene de allí.",
    examples: [
      { es: "Mi maestra de inglés es canadiense.", en: "My English teacher is Canadian." },
      { es: "Tengo dos amigos canadienses en Puebla.", en: "I have two Canadian friends in Puebla." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-espanol": {
    definitionEs: "Lengua que hablan en México y en casi toda América Latina.",
    examples: [
      { es: "¿Hablas español?", en: "Do you speak Spanish?" },
      { es: "Mi clase de español es los martes.", en: "My Spanish class is on Tuesdays." },
    ],
    collocations: [
      { es: "hablar español", en: "to speak Spanish" },
      { es: "clase de español", en: "Spanish class" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-ingles": {
    definitionEs: "Lengua de Estados Unidos, Canadá y muchos otros países.",
    examples: [
      { es: "Mi hija estudia inglés en la escuela.", en: "My daughter studies English at school." },
      { es: "¿Usted habla inglés?", en: "Do you speak English?" },
    ],
    collocations: [
      { es: "hablar inglés", en: "to speak English" },
      { es: "clase de inglés", en: "English class" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-musica": {
    definitionEs: "Sonidos con ritmo y melodía para escuchar, cantar o bailar.",
    examples: [
      { es: "Me gusta la música mexicana.", en: "I like Mexican music." },
      { es: "Mi hijo escucha música en su celular.", en: "My son listens to music on his phone." },
    ],
    collocations: [
      { es: "escuchar música", en: "to listen to music" },
      { es: "poner música", en: "to put on some music" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-leccion": {
    definitionEs: "Parte de un curso donde aprendes un tema nuevo.",
    examples: [
      { es: "La lección dos es muy fácil.", en: "Lesson two is very easy." },
      { es: "Mañana vamos a estudiar otra lección.", en: "Tomorrow we're going to study another lesson." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-entrada": {
    definitionEs: "Lugar por donde pasas para llegar adentro de un edificio.",
    examples: [
      { es: "¿Dónde está la entrada del metro?", en: "Where's the entrance to the subway?" },
      { es: "Te espero en la entrada.", en: "I'll wait for you at the entrance." },
    ],
    collocations: [{ es: "la entrada principal", en: "the main entrance" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-que-color-es": {
    definitionEs: "Sirve para preguntar si algo es rojo, azul, verde, etcétera.",
    examples: [
      { es: "¿De qué color es tu casa?", en: "What color is your house?" },
      { es: "Su mochila, ¿de qué color es?", en: "Your backpack, what color is it?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-cafe-de-olla": {
    definitionEs: "Bebida caliente mexicana con canela y piloncillo, preparada en barro.",
    examples: [
      { es: "Mi abuela prepara café de olla.", en: "My grandma makes café de olla." },
      { es: "¿Hay café de olla, joven?", en: "Do you have café de olla?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-algo-mas": {
    definitionEs: "Lo pregunta un vendedor o mesero antes de cobrar.",
    examples: [
      { es: "Dos tacos y un refresco. ¿Algo más?", en: "Two tacos and a soda. Anything else?" },
      { es: "Aquí están sus tortillas. ¿Algo más?", en: "Here are your tortillas. Anything else?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-que-dia-es-hoy": {
    definitionEs: "Sirve para preguntar el día de la semana o la fecha.",
    examples: [
      { es: "Oye, Memo, ¿qué día es hoy?", en: "Hey, Memo, what day is it today?" },
      { es: "¿Qué día es hoy, martes o miércoles?", en: "What day is it today, Tuesday or Wednesday?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-como-es": {
    definitionEs: "Sirve para pedir una descripción de una persona, cosa o lugar.",
    examples: [
      { es: "Tu departamento nuevo, ¿cómo es?", en: "What's your new apartment like?" },
      { es: "¿Cómo es tu maestra de inglés?", en: "What's your English teacher like?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-es-la-una": {
    definitionEs: "Sirve para decir la hora.",
    examples: [
      { es: "Ya es la una, vamos a comer.", en: "It's already one o'clock; let's go eat." },
      { es: "Son las ocho y el camión no llega.", en: "It's eight o'clock and the bus still isn't here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-y-cuarto": {
    definitionEs: "Quince minutos después de la hora.",
    examples: [
      { es: "La clase empieza a las nueve y cuarto.", en: "Class starts at a quarter past nine." },
      { es: "Son las dos y cuarto, tengo que irme.", en: "It's a quarter past two; I have to go." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-y-media": {
    definitionEs: "Treinta minutos después de la hora.",
    examples: [
      { es: "El camión pasa a las siete y media.", en: "The bus comes by at seven thirty." },
      { es: "Nos vemos a la una y media.", en: "See you at one thirty." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-menos-cuarto": {
    definitionEs: "Quince minutos antes de la hora.",
    examples: [
      { es: "Son las diez menos cuarto.", en: "It's a quarter to ten." },
      { es: "La película empieza a las ocho menos cuarto.", en: "The movie starts at a quarter to eight." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-un-cuarto-para": {
    definitionEs: "Forma mexicana de decir quince minutos antes de la hora.",
    examples: [
      { es: "Ya es un cuarto para las nueve.", en: "It's already a quarter to nine." },
      { es: "Salgo de la casa a un cuarto para las siete.", en: "I leave the house at a quarter to seven." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-diez-para": {
    definitionEs: "Forma mexicana de decir los minutos que faltan para la hora.",
    examples: [
      { es: "Son cinco para las doce.", en: "It's five to twelve." },
      { es: "Te veo a diez para las cuatro.", en: "I'll see you at ten to four." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-en-punto": {
    definitionEs: "A la hora exacta, sin minutos de más.",
    examples: [
      { es: "El camión sale a las seis en punto.", en: "The bus leaves at six sharp." },
      { es: "Llega a las nueve en punto, por favor.", en: "Please be here at nine on the dot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-la-manana": {
    definitionEs: "Indica una hora temprana, antes del mediodía.",
    examples: [
      { es: "Mi vuelo sale a las cinco de la mañana.", en: "My flight leaves at five in the morning." },
      { es: "La tienda abre a las ocho de la mañana.", en: "The store opens at eight a.m." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-la-tarde": {
    definitionEs: "Indica una hora después del mediodía y antes de la noche.",
    examples: [
      { es: "Salgo del trabajo a las seis de la tarde.", en: "I get off work at six p.m." },
      { es: "Te llamo a las cuatro de la tarde.", en: "I'll call you at four in the afternoon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-la-noche": {
    definitionEs: "Indica una hora después de que oscurece.",
    examples: [
      { es: "Llego a la casa a las diez de la noche.", en: "I get home at ten at night." },
      { es: "Mis hijos se duermen a las nueve de la noche.", en: "My kids go to sleep at nine p.m." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-a": {
    definitionEs: "Sirve para decir dónde empieza y dónde termina un tiempo o un camino.",
    examples: [
      { es: "De aquí a mi casa son diez minutos.", en: "It's ten minutes from here to my house." },
      { es: "La alberca abre de abril a octubre.", en: "The pool is open from April to October." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-que-horas-son": {
    definitionEs: "Sirve para preguntar la hora; es muy común en México.",
    examples: [
      { es: "Oye, ¿qué horas son? Ya tengo hambre.", en: "Hey, what time is it? I'm getting hungry." },
      { es: "¿Qué horas son? Mi celular no tiene pila.", en: "What time is it? My phone's battery is dead." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-tomar-el-camion": {
    definitionEs: "Subir al autobús de la ciudad para ir a algún lugar.",
    examples: [
      { es: "Tienes que tomar el camión en la esquina.", en: "You have to catch the bus on the corner." },
      { es: "¿Dónde tomo el camión para el centro?", en: "Where do I catch the bus to go downtown?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Traducción corregida. Pendiente de validación lingüística especializada [V]." },
  },
  "v-tomar-el-metro": {
    definitionEs: "Usar el tren de la ciudad que va bajo tierra.",
    examples: [
      { es: "Voy a tomar el metro en Insurgentes.", en: "I'm going to take the subway at Insurgentes." },
      { es: "Mi esposa toma el metro todos los días.", en: "My wife takes the subway every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-hoy-en-la-noche": {
    definitionEs: "Más tarde, cuando oscurece, en este mismo día.",
    examples: [
      { es: "¿Qué vas a hacer hoy en la noche?", en: "What are you doing tonight?" },
      { es: "Hoy en la noche hay partido de futbol.", en: "There's a soccer game tonight." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-manana-en-la-manana": {
    definitionEs: "En las primeras horas del día que sigue a hoy.",
    examples: [
      { es: "Mañana en la mañana tengo cita con el doctor.", en: "I have a doctor's appointment tomorrow morning." },
      { es: "Le mando los documentos mañana en la mañana.", en: "I'll send you the documents tomorrow morning." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-en-la-manana": {
    definitionEs: "Durante las primeras horas del día.",
    examples: [
      { es: "Tomo café en la mañana.", en: "I drink coffee in the morning." },
      { es: "En la mañana llevo a los niños a la escuela.", en: "In the morning I take the kids to school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-preferir": {
    definitionEs: "Querer o gustar más una cosa que otra.",
    examples: [
      { es: "Mi esposo prefiere la playa.", en: "My husband prefers the beach." },
      { es: "¿Prefieres ir en metro o en camión?", en: "Would you rather take the subway or the bus?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplos más naturales, con «prefiere» y «prefieres» (no «preferimos» dos veces). Pendiente de validación lingüística especializada [V]." },
  },
  "v-pelo-lacio": {
    definitionEs: "Cabello recto, sin ondas ni rizos.",
    examples: [
      { es: "Mi mamá tiene el pelo lacio y largo.", en: "My mom has long, straight hair." },
      { es: "Lupita quiere tener el pelo lacio.", en: "Lupita wants to have straight hair." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-pelo-chino": {
    definitionEs: "Cabello con muchos rizos.",
    examples: [
      { es: "La niña de pelo chino es mi sobrina.", en: "The girl with curly hair is my niece." },
      { es: "Mi novio tiene el pelo chino y corto.", en: "My boyfriend has short, curly hair." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-moreno": {
    definitionEs: "Que tiene la piel o el cabello de color oscuro.",
    examples: [
      { es: "Mi hermana es morena y tiene ojos cafés.", en: "My sister has dark hair and brown eyes." },
      { es: "El muchacho moreno es mi primo.", en: "The dark-haired guy is my cousin." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-chaparro": {
    definitionEs: "Que es de poca estatura; bajito.",
    examples: [
      { es: "Soy chaparra, no alcanzo la repisa.", en: "I'm short; I can't reach the shelf." },
      { es: "Mi novio es chaparrito y muy guapo.", en: "My boyfriend is short and really cute." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-estatura-mediana": {
    definitionEs: "Que no es alto ni bajo.",
    examples: [
      { es: "Mi hermano es de estatura mediana.", en: "My brother is of medium height." },
      { es: "Busco a un señor de estatura mediana con chamarra azul.", en: "I'm looking for a medium-height man in a blue jacket." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-canoso": {
    definitionEs: "Que tiene el pelo blanco o gris por la edad.",
    examples: [
      { es: "Mi papá ya está canoso.", en: "My dad is already going gray." },
      { es: "La señora canosa es mi maestra.", en: "The gray-haired lady is my teacher." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-me-dicen": {
    definitionEs: "Sirve para decir tu apodo, cómo te llaman tus amigos.",
    examples: [
      { es: "Me llamo Guillermo, pero me dicen Memo.", en: "My name is Guillermo, but people call me Memo." },
      { es: "En la oficina me dicen Pepe.", en: "At the office they call me Pepe." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-nombre-completo": {
    definitionEs: "Cómo se llama una persona, con su apellido paterno y materno.",
    examples: [
      { es: "Escribe tu nombre completo en el examen.", en: "Write your full name on the test." },
      { es: "¿Cuál es su nombre completo, señor?", en: "What's your full name, sir?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-apellido-paterno": {
    definitionEs: "Primer nombre de familia, el que viene del papá.",
    examples: [
      { es: "¿Cuál es su apellido paterno?", en: "What's your first surname?" },
      { es: "Escribe tu apellido paterno aquí, por favor.", en: "Write your father's surname here, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-apellido-materno": {
    definitionEs: "Segundo nombre de familia, el que viene de la mamá.",
    examples: [
      { es: "¿Me da su apellido materno, por favor?", en: "Could I have your second surname, please?" },
      { es: "Mi apellido materno es López.", en: "My mother's surname is López." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-domicilio": {
    definitionEs: "Lugar donde vive una persona: su calle, número y colonia.",
    examples: [
      { es: "¿Cuál es su domicilio, señora?", en: "What's your address, ma'am?" },
      { es: "Necesito un comprobante de domicilio.", en: "I need a proof of address." },
    ],
    collocations: [
      { es: "comprobante de domicilio", en: "proof of address" },
      { es: "cambio de domicilio", en: "change of address" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-arroba": {
    definitionEs: "El signo @ que va en las direcciones de correo electrónico.",
    examples: [
      { es: "Es memo arroba ejemplo punto com.", en: "It's memo at ejemplo dot com." },
      { es: "¿Dónde está la arroba en el teclado?", en: "Where's the at sign on the keyboard?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Dominio de ejemplo neutro. Pendiente de validación lingüística especializada [V]." },
  },
  "v-punto": {
    definitionEs: "Signo pequeño y redondo que separa partes de un correo o una página web.",
    examples: [
      { es: "Mi correo lleva un punto entre el nombre y el apellido.", en: "My email has a dot between my first and last names." },
      { es: "La página de la escuela termina en punto mx.", en: "The school's website ends in dot mx." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado: casi igual al de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "v-guion-bajo": {
    definitionEs: "El signo _, una raya corta al pie de las letras.",
    examples: [
      { es: "¿Tu correo lleva guion bajo o punto?", en: "Does your email have an underscore or a dot?" },
      { es: "Escribe memo, guion bajo, y luego tu número.", en: "Type memo, underscore, and then your number." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición sin la raíz «bajo». Pendiente de validación lingüística especializada [V]." },
  },
  "v-a-cuantos-estamos": {
    definitionEs: "Sirve para preguntar la fecha de hoy.",
    examples: [
      { es: "Oye, ¿a cuántos estamos hoy?", en: "Hey, what's the date today?" },
      { es: "¿A cuántos estamos? Tengo que escribir la fecha.", en: "What's the date? I have to write it down." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-con-destino-a": {
    definitionEs: "Que va hacia un lugar; se oye en estaciones y aeropuertos.",
    examples: [
      { es: "El vuelo con destino a Cancún sale a las tres.", en: "The flight to Cancún leaves at three." },
      { es: "¿Este es el camión con destino a Oaxaca?", en: "Is this the bus to Oaxaca?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-agua-de-jamaica": {
    definitionEs: "Bebida fría y dulce hecha con flores secas de color rojo.",
    examples: [
      { es: "Quiero un vaso grande de agua de jamaica.", en: "I'd like a large glass of hibiscus water." },
      { es: "En la fonda hay agua de jamaica y de horchata.", en: "The fonda has hibiscus water and horchata." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-comida-corrida": {
    definitionEs: "Menú del día con sopa, arroz, guisado y agua, a precio fijo.",
    examples: [
      { es: "¿Hay comida corrida hoy?", en: "Is there a set lunch today?" },
      { es: "Cerca de la oficina hay una fonda con comida corrida.", en: "There's a fonda with a set lunch near the office." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-guisado": {
    definitionEs: "Comida cocinada en salsa, como tinga o calabacitas, para tacos o platos.",
    examples: [
      { es: "Mi guisado favorito es la tinga.", en: "My favorite stew is tinga." },
      { es: "Los tacos de guisado cuestan quince pesos.", en: "The stew tacos cost fifteen pesos." },
    ],
    collocations: [{ es: "tacos de guisado", en: "tacos filled with home-style stews" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-que-va-a-querer": {
    definitionEs: "Lo pregunta un mesero o vendedor para tomar su pedido.",
    examples: [
      { es: "Señor, ¿qué va a querer hoy?", en: "What will you have today, sir?" },
      { es: "¿Qué va a querer, señorita? Hay tacos y tortas.", en: "What would you like, miss? We have tacos and tortas." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-y-de-tomar": {
    definitionEs: "Lo pregunta un mesero para saber qué bebida quieres.",
    examples: [
      { es: "Dos enchiladas verdes. ¿Y de tomar?", en: "Two green enchiladas. And to drink?" },
      { es: "Muy bien, señora. ¿Y de tomar?", en: "Very good, ma'am. And to drink?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-postre": {
    definitionEs: "Comida dulce que se come al final.",
    examples: [
      { es: "¿Qué hay de postre?", en: "What's for dessert?" },
      { es: "Mi postre favorito es el pastel de chocolate.", en: "My favorite dessert is chocolate cake." },
    ],
    collocations: [{ es: "de postre", en: "for dessert" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-pieza": {
    definitionEs: "Cada cosa o fruta de un grupo, contada una por una.",
    examples: [
      { es: "¿Cuánto cuesta la pieza de pan?", en: "How much is each piece of bread?" },
      { es: "Quiero tres piezas de pan dulce.", en: "I'd like three pieces of pan dulce." },
    ],
    collocations: [{ es: "a diez pesos la pieza", en: "ten pesos each" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-siga-derecho": {
    definitionEs: "Sirve para indicar a alguien que camine sin dar vuelta.",
    examples: [
      { es: "Siga derecho y ahí está el metro.", en: "Go straight ahead and the subway is right there." },
      { es: "Siga derecho por esta calle, por favor.", en: "Keep going straight down this street, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-vuelta-a-la-derecha": {
    definitionEs: "Indicación formal para girar hacia el lado contrario a la izquierda.",
    examples: [
      { es: "En la esquina, dé vuelta a la derecha.", en: "At the corner, turn right." },
      { es: "Dé vuelta a la derecha después del banco.", en: "Turn right after the bank." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "v-a-mano-derecha": {
    definitionEs: "Del lado contrario a la izquierda.",
    examples: [
      { es: "El baño está a mano derecha.", en: "The restroom is on the right." },
      { es: "Hay una tiendita a mano derecha, junto al parque.", en: "There's a corner store on the right, next to the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-depa": {
    definitionEs: "Forma casual de llamar a una vivienda en un edificio.",
    examples: [
      { es: "¿Te gusta mi depa nuevo?", en: "Do you like my new place?" },
      { es: "Busco un depa cerca de la universidad.", en: "I'm looking for an apartment near the university." },
    ],
    collocations: [{ es: "rentar un depa", en: "to rent an apartment" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-amueblado": {
    definitionEs: "Que ya tiene cama, mesa, sillas y otros objetos para vivir.",
    examples: [
      { es: "Busco un cuarto amueblado en la colonia Roma.", en: "I'm looking for a furnished room in the Roma neighborhood." },
      { es: "El departamento no está amueblado.", en: "The apartment isn't furnished." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-al-mes": {
    definitionEs: "Cada treinta días, más o menos.",
    examples: [
      { es: "Pago trescientos pesos de internet al mes.", en: "I pay three hundred pesos a month for internet." },
      { es: "¿Cuánto ganas al mes?", en: "How much do you make a month?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-se-renta": {
    definitionEs: "Aviso para decir que un lugar o una cosa está disponible para alquilar.",
    examples: [
      { es: "Se renta local comercial en el centro.", en: "Commercial space for rent downtown." },
      { es: "Mira, ahí dice «se renta». ¿Llamamos?", en: "Look, that sign says \"for rent.\" Should we call?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-se-vende": {
    definitionEs: "Aviso que indica que una cosa o una casa está disponible para comprar.",
    examples: [
      { es: "Se vende casa con jardín.", en: "House with garden for sale." },
      { es: "Hay un letrero de «se vende» en el carro de Memo.", en: "There's a \"for sale\" sign on Memo's car." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-palomitas": {
    definitionEs: "Granos de maíz que se abren con calor; se comen en el cine.",
    examples: [
      { es: "Vamos a hacer palomitas en casa.", en: "Let's make popcorn at home." },
      { es: "Unas palomitas grandes con mantequilla, por favor.", en: "A large buttered popcorn, please." },
    ],
    collocations: [{ es: "hacer palomitas", en: "to make popcorn" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-pelicula": {
    definitionEs: "Historia en video que ves en el cine o la tele.",
    examples: [
      { es: "¿Qué película quieres ver hoy?", en: "What movie do you want to see today?" },
      { es: "Esta noche hay una película buena en la tele.", en: "There's a good movie on TV tonight." },
    ],
    collocations: [{ es: "ver una película", en: "to watch a movie" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-grado": {
    definitionEs: "Unidad para medir qué tan caliente o frío está algo.",
    examples: [
      { es: "En Monterrey hay cuarenta grados en verano.", en: "It gets up to forty degrees in Monterrey in summer." },
      { es: "El niño tiene fiebre de treinta y nueve grados.", en: "The boy has a fever of thirty-nine degrees." },
    ],
    collocations: [{ es: "estar a … grados", en: "to be … degrees" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-sombrilla": {
    definitionEs: "Objeto que abres para cubrirte de la lluvia o del sol.",
    examples: [
      { es: "Siempre llevo una sombrilla en la mochila.", en: "I always carry an umbrella in my backpack." },
      { es: "En la playa rentamos una sombrilla.", en: "At the beach we rent an umbrella." },
    ],
    collocations: [{ es: "abrir la sombrilla", en: "to open the umbrella" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-dolor-de-estomago": {
    definitionEs: "Malestar en la panza, a veces por comer algo malo.",
    examples: [
      { es: "Tengo dolor de estómago, no quiero cenar.", en: "I have a stomachache; I don't want dinner." },
      { es: "Mi hija no va a la escuela, tiene dolor de estómago.", en: "My daughter isn't going to school; she has a stomachache." },
    ],
    collocations: [{ es: "tener dolor de estómago", en: "to have a stomachache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-no-se-deje-al-alcance-de-los-ninos": {
    definitionEs: "Aviso en medicinas y productos de limpieza para proteger a los pequeños.",
    examples: [
      { es: "La botella de cloro dice: «No se deje al alcance de los niños».", en: "The bleach bottle says, \"Keep out of reach of children.\"" },
      { es: "Este jarabe dice «no se deje al alcance de los niños».", en: "This syrup says \"keep out of reach of children.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-inscribirse": {
    definitionEs: "Poner tu nombre en una lista para entrar a una clase o actividad.",
    examples: [
      { es: "¿Dónde me inscribo para el curso de inglés?", en: "Where do I sign up for the English course?" },
      { es: "Mis hijos van a inscribirse en futbol.", en: "My kids are going to sign up for soccer." },
    ],
    collocations: [{ es: "inscribirse a un curso", en: "to sign up for a course" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-tome-asiento": {
    definitionEs: "Sirve para invitar a alguien, con respeto, a sentarse.",
    examples: [
      { es: "Buenos días, señora, tome asiento.", en: "Good morning, ma'am. Have a seat." },
      { es: "Tome asiento, el doctor ya viene.", en: "Have a seat; the doctor will be right with you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-como-a": {
    definitionEs: "Sirve para dar una hora o distancia aproximada.",
    examples: [
      { es: "La farmacia está como a dos cuadras.", en: "The pharmacy is about two blocks away." },
      { es: "Te veo como a las cuatro.", en: "I'll see you around four." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-me-trae": {
    definitionEs: "Sirve para pedir con cortesía que alguien te lleve algo.",
    examples: [
      { es: "Joven, ¿me trae la cuenta, por favor?", en: "Excuse me, could you bring me the check, please?" },
      { es: "¿Me trae un café de olla, por favor?", en: "Could you bring me a café de olla, please?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-que-hay-de-comer": {
    definitionEs: "Sirve para preguntar qué comida hay en un lugar o en casa.",
    examples: [
      { es: "Mamá, ¿qué hay de comer?", en: "Mom, what's for lunch?" },
      { es: "¿Qué hay de comer en la fonda hoy?", en: "What's on the menu at the fonda today?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-me-pasas": {
    definitionEs: "Sirve para pedir a un amigo que te dé algo que está cerca.",
    examples: [
      { es: "¿Me pasas las tortillas, Memo?", en: "Can you pass me the tortillas, Memo?" },
      { es: "¿Me pasas tu cargador? No tengo pila.", en: "Can you pass me your charger? My battery's dead." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-ahorita-se-lo-traigo": {
    definitionEs: "Lo dice un mesero o vendedor para prometer algo muy pronto.",
    examples: [
      { es: "Sí, señor, ahorita se lo traigo.", en: "Yes, sir, I'll bring it right away." },
      { es: "Su café, ¿verdad? Ahorita se lo traigo.", en: "Your coffee, right? I'll bring it right over." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-me-regala": {
    definitionEs: "Sirve para pedir algo con cortesía al comprar; sí se paga.",
    examples: [
      { es: "¿Me regala una bolsa, por favor?", en: "Could I have a bag, please?" },
      { es: "Buenas tardes, ¿me regala un refresco de manzana?", en: "Good afternoon, could I get an apple soda?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-aqui-tiene": {
    definitionEs: "Se dice al dar algo a otra persona.",
    examples: [
      { es: "Aquí tienes tu café, Lupita.", en: "Here's your coffee, Lupita." },
      { es: "Aquí tiene la cuenta, señor.", en: "Here's the check, sir." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-tinga": {
    definitionEs: "Guisado de pollo deshebrado con jitomate, cebolla y chipotle.",
    examples: [
      { es: "Los viernes hay tinga en la fonda.", en: "On Fridays the fonda has tinga." },
      { es: "Mi mamá prepara tinga para la fiesta.", en: "My mom is making tinga for the party." },
    ],
    collocations: [
      { es: "tostadas de tinga", en: "tinga tostadas" },
      { es: "tinga de pollo", en: "chicken tinga" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-calabacitas": {
    definitionEs: "Verdura verde y pequeña que se cocina con elote o queso.",
    examples: [
      { es: "No me gustan las calabacitas.", en: "I don't like zucchini." },
      { es: "Compramos un kilo de calabacitas en el mercado.", en: "We buy a kilo of zucchini at the market." },
    ],
    collocations: [{ es: "calabacitas con queso", en: "zucchini with cheese" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-chiles-rellenos": {
    definitionEs: "Poblanos con queso o carne adentro, cubiertos de huevo, fritos y en salsa de jitomate.",
    examples: [
      { es: "Hoy hay chiles rellenos en la comida corrida.", en: "Today the set lunch has chiles rellenos." },
      { es: "Mi abuela hace chiles rellenos de picadillo.", en: "My grandma makes chiles rellenos stuffed with picadillo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más simple (sin «capeados»). Pendiente de validación lingüística especializada [V]." },
  },
  "v-sopa-de-fideo": {
    definitionEs: "Caldo de jitomate con pasta muy delgada; muy común en casa.",
    examples: [
      { es: "A mis hijos les encanta la sopa de fideo.", en: "My kids love noodle soup." },
      { es: "¿Hay sopa de fideo hoy, joven?", en: "Is there noodle soup today?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-es-todo": {
    definitionEs: "Sirve para decir que ya no quieres nada más.",
    examples: [
      { es: "Un kilo de jitomate y es todo.", en: "A kilo of tomatoes and that's all." },
      { es: "Es todo, ¿cuánto le debo?", en: "That's all. How much do I owe you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-guayaba": {
    definitionEs: "Fruta pequeña, amarilla o verde, con muchas semillas y olor fuerte.",
    examples: [
      { es: "En diciembre compramos guayabas para el ponche.", en: "In December we buy guavas for the ponche." },
      { es: "Me gusta mucho el ate de guayaba.", en: "I really like guava paste." },
    ],
    collocations: [{ es: "agua de guayaba", en: "guava water (agua fresca)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-sabe-donde-esta": {
    definitionEs: "Sirve para preguntar con respeto por un lugar.",
    examples: [
      { es: "Disculpe, ¿sabe dónde está la farmacia?", en: "Excuse me, do you know where the pharmacy is?" },
      { es: "Señora, ¿sabe dónde está la parada del camión?", en: "Ma'am, do you know where the bus stop is?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-y-si": {
    definitionEs: "Sirve para proponer un plan o una idea.",
    examples: [
      { es: "¿Y si comemos tacos hoy?", en: "How about we have tacos today?" },
      { es: "¿Y si tomamos un taxi? Ya es tarde.", en: "What if we take a taxi? It's late." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-impermeable": {
    definitionEs: "Chamarra o abrigo que no deja pasar el agua.",
    examples: [
      { es: "Llevo el impermeable en la mochila.", en: "I carry my raincoat in my backpack." },
      { es: "Los niños necesitan impermeable para la escuela.", en: "The kids need raincoats for school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-traer-puesto": {
    definitionEs: "Tener ropa o accesorios sobre el cuerpo en este momento.",
    examples: [
      { es: "¿Qué traes puesto para la fiesta?", en: "What are you wearing to the party?" },
      { es: "Memo trae puesto un sombrero muy grande.", en: "Memo is wearing a really big hat." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-muela": {
    definitionEs: "Diente grande de atrás de la boca, para masticar.",
    examples: [
      { es: "Tengo cita con el dentista por una muela.", en: "I have a dentist appointment for a molar." },
      { es: "El dentista me va a sacar una muela.", en: "The dentist is going to pull a molar." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-intercambio-de-idiomas": {
    definitionEs: "Encuentro para practicar lenguas: tú enseñas la tuya y aprendes otra.",
    examples: [
      { es: "Busco un intercambio de idiomas en línea.", en: "I'm looking for an online language exchange." },
      { es: "En el intercambio de idiomas platico con Ximena.", en: "At the language exchange I chat with Ximena." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-jubilado": {
    definitionEs: "Que ya no trabaja por su edad y recibe una pensión.",
    examples: [
      { es: "Mi papá está jubilado y viaja mucho.", en: "My dad is retired and travels a lot." },
      { es: "Mi vecina es maestra jubilada.", en: "My neighbor is a retired teacher." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-ahi-la-llevo": {
    definitionEs: "Respuesta casual para decir que estás más o menos bien.",
    examples: [
      { es: "—¿Qué onda, cómo te va? —Ahí la llevo.", en: "\"Hey, how's it going?\" \"Getting by.\"" },
      { es: "Pues ahí la llevo, con mucho trabajo.", en: "Well, I'm getting by, with lots of work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-tu-tambien": {
    definitionEs: "Sirve para devolver un buen deseo a otra persona.",
    examples: [
      { es: "—Buen fin de semana. —Tú también.", en: "\"Have a good weekend.\" \"You too.\"" },
      { es: "—Feliz año nuevo, don Pepe. —Usted también.", en: "\"Happy New Year, Don Pepe.\" \"You too.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-a-usted": {
    definitionEs: "Respuesta amable cuando alguien te da las gracias.",
    examples: [
      { es: "—Gracias por todo, doctora. —A usted.", en: "\"Thank you for everything, doctor.\" \"Thank you.\"" },
      { es: "—Gracias por la comida. —A usted por venir.", en: "\"Thanks for the meal.\" \"Thank you for coming.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-bye": {
    definitionEs: "Palabra casual para despedirse, tomada del inglés.",
    examples: [
      { es: "Bye, mamá, ya me voy.", en: "Bye, Mom, I'm leaving." },
      { es: "Ok, nos vemos en la clase. ¡Bai!", en: "OK, see you in class. Bye!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-licenciado": {
    definitionEs: "Título de respeto para una persona con carrera universitaria.",
    examples: [
      { es: "El licenciado Pérez está en una junta.", en: "Mr. Pérez is in a meeting." },
      { es: "Licenciada, aquí están los documentos.", en: "Here are the documents, ma'am." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-luego-luego": {
    definitionEs: "En este momento, sin esperar nada.",
    examples: [
      { es: "Te llamo luego luego, ¿sale?", en: "I'll call you right away, OK?" },
      { es: "Llego a la casa y luego luego me baño.", en: "I get home and shower right away." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-ahorita-no": {
    definitionEs: "Sirve para decir que no, con cortesía, a un vendedor.",
    examples: [
      { es: "Ahorita no, joven, muchas gracias.", en: "Not right now, thanks very much." },
      { es: "Ahorita no puedo, estoy en el trabajo.", en: "I can't right now; I'm at work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-entre-semana": {
    definitionEs: "De lunes a viernes, en los días de trabajo o de clases.",
    examples: [
      { es: "Entre semana como en la oficina.", en: "On weekdays I eat at the office." },
      { es: "El gimnasio está lleno entre semana.", en: "The gym is packed during the week." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-fiestas-patrias": {
    definitionEs: "Celebraciones de septiembre por la Independencia de México.",
    examples: [
      { es: "En fiestas patrias comemos pozole.", en: "During the Independence celebrations we eat pozole." },
      { es: "En fiestas patrias hay banderas en todas las calles.", en: "During the Independence celebrations there are flags on every street." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-pan-de-muerto": {
    definitionEs: "Pieza dulce y redonda, con azúcar encima, que se come a principios de noviembre.",
    examples: [
      { es: "Vamos a comprar pan de muerto en la panadería.", en: "We're going to buy pan de muerto at the bakery." },
      { es: "El pan de muerto con chocolate es delicioso.", en: "Pan de muerto with hot chocolate is delicious." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición sin «bollo» (palabra de España). Pendiente de validación lingüística especializada [V]." },
  },
  "v-troca": {
    definitionEs: "Camioneta con caja atrás para cargar cosas.",
    examples: [
      { es: "Súbete a la troca, vamos al rancho.", en: "Hop in the truck; we're going to the ranch." },
      { es: "Mi compa tiene una troca nueva.", en: "My buddy has a new pickup." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-lonche": {
    definitionEs: "Comida que llevas de casa para comer en la escuela o el trabajo.",
    examples: [
      { es: "¿Ya traes tu lonche para la escuela?", en: "Do you have your lunch for school?" },
      { es: "Mi mamá me hace el lonche todos los días.", en: "My mom packs my lunch every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-ira": {
    definitionEs: "Sirve para llamar la atención de alguien hacia algo.",
    examples: [
      { es: "¡Ira, qué bonito carro!", en: "Look, what a nice car!" },
      { es: "¡Ira, ahí viene el camión!", en: "Look, here comes the bus!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-por-aqui": {
    definitionEs: "Cerca de este lugar; también, por este camino.",
    examples: [
      { es: "Pase por aquí, por favor.", en: "Come this way, please." },
      { es: "¿Hay una papelería por aquí?", en: "Is there a stationery store around here?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-al-fondo": {
    definitionEs: "En la parte de atrás o al final de un lugar.",
    examples: [
      { es: "Mi cuarto está al fondo del pasillo.", en: "My room is at the end of the hall." },
      { es: "Las tortillas están al fondo de la tienda.", en: "The tortillas are at the back of the store." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-me-da-su": {
    definitionEs: "Sirve para pedir con cortesía datos como nombre o teléfono.",
    examples: [
      { es: "¿Me da su teléfono, por favor?", en: "Could I have your phone number, please?" },
      { es: "Señora, ¿me da su correo electrónico?", en: "Ma'am, could I have your email address?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-de-quien-es": {
    definitionEs: "Sirve para preguntar quién es el dueño de algo.",
    examples: [
      { es: "¿De quién es este celular?", en: "Whose phone is this?" },
      { es: "¿De quién son las mochilas?", en: "Whose backpacks are these?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-cuidese": {
    definitionEs: "Sirve para despedirse de alguien con respeto y cariño.",
    examples: [
      { es: "Adiós, doña Carmen, cuídese.", en: "Goodbye, Doña Carmen. Take care." },
      { es: "Cuídese mucho, maestro. Nos vemos el lunes.", en: "Take good care, sir. See you Monday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "v-bomba": {
    definitionEs: "Grito de Yucatán antes de decir un verso corto y chistoso.",
    examples: [
      { es: "En la jarana, el señor grita «¡Bomba!» y dice un verso.", en: "At the jarana, the man shouts \"¡Bomba!\" and recites a verse." },
      { es: "¡Bomba! Ahora mi tío va a decir un verso.", en: "Bomba! Now my uncle is going to recite a verse." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
