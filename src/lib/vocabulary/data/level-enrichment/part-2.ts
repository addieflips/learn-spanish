// Part 2 of the Pre-A1 and A1 enrichment (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_2: Record<string, LevelEnrichment> = {
  "tiempo-semana": {
    definitionEs: "Siete días seguidos, de lunes a domingo.",
    examples: [
      { es: "Trabajo cinco días a la semana.", en: "I work five days a week." },
      { es: "Esta semana visito a mi abuela.", en: "I'm visiting my grandma this week." },
    ],
    collocations: [
      { es: "esta semana", en: "this week" },
      { es: "la próxima semana", en: "next week" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-ano": {
    definitionEs: "Tiempo de doce meses, de enero a diciembre.",
    examples: [
      { es: "El próximo año vamos a vivir en Puebla.", en: "Next year we're going to live in Puebla." },
      { es: "¿Cuántos años tiene tu hermano?", en: "How old is your brother?" },
    ],
    collocations: [
      { es: "el próximo año", en: "next year" },
      { es: "cada año", en: "every year" },
      { es: "tener ... años", en: "to be ... years old" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-tarde": {
    definitionEs: "Después de la hora acordada; también, parte del día entre el mediodía y la noche.",
    examples: [
      { es: "Ya es tarde, me voy.", en: "It's late, I'm off." },
      { es: "En la tarde voy al mercado.", en: "I'm going to the market in the afternoon." },
    ],
    collocations: [
      { es: "llegar tarde", en: "to arrive late" },
      { es: "en la tarde", en: "in the afternoon" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-siempre": {
    definitionEs: "En todo momento; todas las veces.",
    examples: [
      { es: "Memo siempre toma el camión a las siete.", en: "Memo always catches the bus at seven." },
      { es: "En casa de Lupita siempre hay café.", en: "There's always coffee at Lupita's house." },
    ],
    collocations: [
      { es: "como siempre", en: "as always" },
      { es: "para siempre", en: "forever" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-dia": {
    definitionEs: "Tiempo de veinticuatro horas; también, las horas con luz del sol.",
    examples: [
      { es: "Hoy es un día bonito.", en: "It's a nice day today." },
      { es: "Trabajo todo el día.", en: "I work all day." },
    ],
    collocations: [
      { es: "todos los días", en: "every day" },
      { es: "todo el día", en: "all day" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-clima": {
    definitionEs: "El tiempo que hace en un lugar: frío, calor, lluvia o sol.",
    examples: [
      { es: "¿Cómo está el clima en Guadalajara?", en: "What's the weather like in Guadalajara?" },
      { es: "En Oaxaca el clima es muy agradable.", en: "The climate in Oaxaca is very pleasant." },
    ],
    collocations: [
      { es: "¿cómo está el clima?", en: "what's the weather like?" },
      { es: "buen clima", en: "nice weather" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-sol": {
    definitionEs: "La estrella grande que da luz y calor a la Tierra.",
    examples: [
      { es: "Hoy hace sol en la playa.", en: "It's sunny at the beach today." },
      { es: "Mis plantas necesitan mucho sol.", en: "My plants need a lot of sun." },
    ],
    collocations: [
      { es: "hace sol", en: "it's sunny" },
      { es: "lentes de sol", en: "sunglasses" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-lluvia": {
    definitionEs: "Agua que cae de las nubes.",
    examples: [
      { es: "En julio hay mucha lluvia en Puebla.", en: "There's a lot of rain in Puebla in July." },
      { es: "No me gusta caminar bajo la lluvia.", en: "I don't like walking in the rain." },
    ],
    collocations: [
      { es: "bajo la lluvia", en: "in the rain" },
      { es: "mucha lluvia", en: "a lot of rain" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-a-veces": {
    definitionEs: "De vez en cuando; no todo el tiempo.",
    examples: [
      { es: "A veces Memo cocina para su familia.", en: "Sometimes Memo cooks for his family." },
      { es: "A veces llueve en la tarde.", en: "Sometimes it rains in the afternoon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-luego": {
    definitionEs: "Después de otra cosa; más tarde.",
    examples: [
      { es: "Voy al banco y luego al mercado.", en: "I'm going to the bank and then to the market." },
      { es: "Ahorita no puedo, te llamo luego.", en: "I can't right now, I'll call you later." },
    ],
    collocations: [{ es: "hasta luego", en: "see you later" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-otra-vez": {
    definitionEs: "Sirve para decir que algo se repite: de nuevo.",
    examples: [
      { es: "Por favor, dilo otra vez.", en: "Please say it again." },
      { es: "¿Otra vez tacos? ¡Qué rico!", en: "Tacos again? Yum!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-uno": {
    definitionEs: "El primer número; va antes del dos.",
    examples: [
      { es: "Solo tengo uno, lo siento.", en: "I've only got one, sorry." },
      { es: "Uno, dos, tres: ¡vamos!", en: "One, two, three: let's go!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-cinco": {
    definitionEs: "El número que va después del cuatro.",
    examples: [
      { es: "Mi hermana tiene cinco años.", en: "My sister is five." },
      { es: "La clase empieza a las cinco de la tarde.", en: "The class starts at five in the afternoon." },
    ],
    collocations: [{ es: "a las cinco", en: "at five o'clock" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-cien": {
    definitionEs: "El número 100: diez veces diez.",
    examples: [
      { es: "En mi escuela hay cien estudiantes.", en: "There are a hundred students at my school." },
      { es: "Necesito un billete de cien pesos.", en: "I need a hundred-peso bill." },
    ],
    collocations: [
      { es: "cien pesos", en: "a hundred pesos" },
      { es: "cien por ciento", en: "a hundred percent" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-casa": {
    definitionEs: "Edificio o lugar donde vive una persona o una familia.",
    examples: [
      { es: "Mi casa es pequeña.", en: "My house is small." },
      { es: "Vamos a casa de Lupita.", en: "Let's go to Lupita's place." },
    ],
    collocations: [
      { es: "en casa", en: "at home" },
      { es: "ir a casa", en: "to go home" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-cocina": {
    definitionEs: "Cuarto de la casa donde se prepara la comida.",
    examples: [
      { es: "Mamá está en la cocina.", en: "Mom is in the kitchen." },
      { es: "La cocina es muy pequeña.", en: "The kitchen is very small." },
    ],
    collocations: [{ es: "la mesa de la cocina", en: "the kitchen table" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-cuarto": {
    definitionEs: "Espacio de una casa separado por paredes, sobre todo para dormir.",
    examples: [
      { es: "Mi cuarto es azul.", en: "My room is blue." },
      { es: "La casa tiene tres cuartos.", en: "The house has three rooms." },
    ],
    collocations: [{ es: "compañero de cuarto", en: "roommate" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-ventana": {
    definitionEs: "Abertura en la pared con vidrio para ver afuera y dejar entrar luz.",
    examples: [
      { es: "La ventana está abierta.", en: "The window is open." },
      { es: "Mi gato duerme en la ventana.", en: "My cat sleeps in the window." },
    ],
    collocations: [
      { es: "abrir la ventana", en: "to open the window" },
      { es: "cerrar la ventana", en: "to close the window" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-puerta": {
    definitionEs: "Parte que se abre y se cierra para entrar o salir de un lugar.",
    examples: [
      { es: "Cierra la puerta, por favor.", en: "Close the door, please." },
      { es: "Alguien toca la puerta.", en: "Someone's knocking at the door." },
    ],
    collocations: [
      { es: "tocar la puerta", en: "to knock on the door" },
      { es: "abrir la puerta", en: "to open the door" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-llave": {
    definitionEs: "Objeto pequeño de metal para abrir y cerrar una puerta o un candado.",
    examples: [
      { es: "¿Tienes la llave de la casa?", en: "Do you have the house key?" },
      { es: "Mis llaves están en la mesa.", en: "My keys are on the table." },
    ],
    collocations: [{ es: "perder las llaves", en: "to lose your keys" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-tienda": {
    definitionEs: "Lugar donde se venden cosas.",
    examples: [
      { es: "Voy a la tienda.", en: "I'm going to the store." },
      { es: "La tienda está en la esquina.", en: "The store is on the corner." },
    ],
    collocations: [
      { es: "ir a la tienda", en: "to go to the store" },
      { es: "tienda de ropa", en: "clothes shop" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-mercado": {
    definitionEs: "Lugar con muchos puestos donde se venden frutas, verduras, carne y más.",
    examples: [
      { es: "Compro fruta en el mercado.", en: "I buy fruit at the market." },
      { es: "El mercado abre muy temprano.", en: "The market opens very early." },
    ],
    collocations: [{ es: "ir al mercado", en: "to go to the market" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-barrio": {
    definitionEs: "Parte de una ciudad con sus casas, calles y vecinos.",
    examples: [
      { es: "Mi barrio es muy tranquilo.", en: "My neighborhood is very quiet." },
      { es: "Hay un parque en el barrio.", en: "There's a park in the neighborhood." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-parada": {
    definitionEs: "Lugar de la calle donde el camión se detiene para subir y bajar gente.",
    examples: [
      { es: "¿Dónde está la parada del camión?", en: "Where's the bus stop?" },
      { es: "Te espero en la parada, enfrente del mercado.", en: "I'll wait for you at the stop, across from the market." },
    ],
    collocations: [
      { es: "parada del camión", en: "bus stop" },
      { es: "parada del metro", en: "metro stop" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-trabajo": {
    definitionEs: "Actividad que hace una persona para ganar dinero; también, el lugar donde la hace.",
    examples: [
      { es: "Voy al trabajo en metro.", en: "I take the metro to work." },
      { es: "Mi trabajo es muy interesante.", en: "My job is really interesting." },
    ],
    collocations: [
      { es: "ir al trabajo", en: "to go to work" },
      { es: "buscar trabajo", en: "to look for a job" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-departamento": {
    definitionEs: "Vivienda dentro de un edificio, con varios cuartos.",
    examples: [
      { es: "Vivo en un departamento en la colonia Roma.", en: "I live in an apartment in Colonia Roma." },
      { es: "El departamento de Memo tiene dos recámaras y un baño.", en: "Memo's apartment has two bedrooms and a bathroom." },
    ],
    collocations: [{ es: "rentar un departamento", en: "to rent an apartment" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-sala": {
    definitionEs: "Cuarto de la casa donde la familia platica y ve la tele.",
    examples: [
      { es: "La sala es grande.", en: "The living room is big." },
      { es: "Mis papás platican en la sala.", en: "My parents are chatting in the living room." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-recamara": {
    definitionEs: "Cuarto de la casa donde se duerme.",
    examples: [
      { es: "Mi recámara tiene una ventana.", en: "My bedroom has a window." },
      { es: "Los niños duermen en esa recámara.", en: "The kids sleep in that bedroom." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-bano": {
    definitionEs: "Cuarto con regadera y excusado, donde la gente se lava.",
    examples: [
      { es: "Disculpe, ¿hay baño aquí?", en: "Excuse me, is there a bathroom here?" },
      { es: "El baño está ocupado.", en: "The bathroom is occupied." },
    ],
    collocations: [{ es: "ir al baño", en: "to go to the bathroom" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-cama": {
    definitionEs: "Mueble para dormir o descansar.",
    examples: [
      { es: "Mi cama es muy cómoda.", en: "My bed is very comfortable." },
      { es: "El gato duerme en mi cama.", en: "The cat sleeps on my bed." },
    ],
    collocations: [{ es: "tender la cama", en: "to make the bed" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-silla": {
    definitionEs: "Mueble con respaldo para que se siente una persona.",
    examples: [
      { es: "Hay cuatro sillas en la cocina.", en: "There are four chairs in the kitchen." },
      { es: "Esta silla está rota.", en: "This chair is broken." },
    ],
    collocations: [{ es: "sentarse en una silla", en: "to sit on a chair" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-refri": {
    definitionEs: "Aparato de la cocina que mantiene fría la comida.",
    examples: [
      { es: "Guarda las tortillas en el refri, por favor.", en: "Put the tortillas in the fridge, please." },
      { es: "Mi refri es pequeño, pero funciona bien.", en: "My fridge is small, but it works fine." },
    ],
    collocations: [{ es: "guardar en el refri", en: "to keep in the fridge" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-estufa": {
    definitionEs: "Aparato de la cocina con fuego para calentar y preparar la comida.",
    examples: [
      { es: "La estufa de mi abuela es muy vieja.", en: "My grandma's stove is really old." },
      { es: "Apaga la estufa, por favor; la sopa ya está.", en: "Turn off the stove, please; the soup is ready." },
    ],
    collocations: [
      { es: "prender la estufa", en: "to turn on the stove" },
      { es: "apagar la estufa", en: "to turn off the stove" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-escuela": {
    definitionEs: "Lugar donde los niños y jóvenes van a aprender con maestros.",
    examples: [
      { es: "Mi hijo va a la escuela.", en: "My son goes to school." },
      { es: "La escuela es grande y bonita.", en: "The school is big and nice." },
    ],
    collocations: [{ es: "ir a la escuela", en: "to go to school" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-banco": {
    definitionEs: "Lugar donde la gente guarda, saca y cambia su dinero.",
    examples: [
      { es: "El banco está cerrado hoy.", en: "The bank is closed today." },
      { es: "Mi hermana trabaja en un banco.", en: "My sister works at a bank." },
    ],
    collocations: [{ es: "ir al banco", en: "to go to the bank" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-taller": {
    definitionEs: "Lugar donde se reparan cosas, como carros; también, una clase práctica.",
    examples: [
      { es: "El mecánico del taller es amigo de mi papá.", en: "The mechanic at the garage is a friend of my dad's." },
      { es: "Los sábados voy a un taller de pintura.", en: "On Saturdays I go to a painting workshop." },
    ],
    collocations: [
      { es: "llevar el carro al taller", en: "to take the car to the garage" },
      { es: "taller mecánico", en: "car repair shop" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-libre-futbol": {
    definitionEs: "Deporte de dos equipos que patean un balón para meter goles.",
    examples: [
      { es: "Mi hermano juega futbol en la escuela.", en: "My brother plays soccer at school." },
      { es: "¿Vamos a ver el futbol en la tele?", en: "Shall we watch the soccer on TV?" },
    ],
    collocations: [
      { es: "jugar futbol", en: "to play soccer" },
      { es: "partido de futbol", en: "soccer game" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-libre-tenis": {
    definitionEs: "Deporte con raqueta y pelota; en México, también zapatos deportivos.",
    examples: [
      { es: "Mi prima toma clases de tenis los sábados.", en: "My cousin takes tennis lessons on Saturdays." },
      { es: "Necesito unos tenis nuevos para correr.", en: "I need some new sneakers for running." },
    ],
    collocations: [{ es: "jugar tenis", en: "to play tennis" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-libre-tele": {
    definitionEs: "Aparato con pantalla para ver programas, noticias y películas.",
    examples: [
      { es: "Mi abuelo ve la tele en la sala.", en: "My grandpa watches TV in the living room." },
      { es: "¿Puedes apagar la tele, por favor?", en: "Can you turn off the TV, please?" },
    ],
    collocations: [
      { es: "ver la tele", en: "to watch TV" },
      { es: "prender la tele", en: "to turn on the TV" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-pero": {
    definitionEs: "Palabra para unir dos ideas cuando la segunda es distinta o contraria.",
    examples: [
      { es: "Es bonito, pero caro.", en: "It's nice, but expensive." },
      { es: "Quiero café, pero no hay.", en: "I want coffee, but there isn't any." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-o": {
    definitionEs: "Palabra para dar a elegir entre dos o más cosas.",
    examples: [
      { es: "¿Agua o refresco?", en: "Water or soda?" },
      { es: "¿Vamos en carro o en metro?", en: "Shall we go by car or by metro?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-porque": {
    definitionEs: "Palabra que introduce la razón o la causa de algo.",
    examples: [
      { es: "No voy a la fiesta porque tengo que trabajar.", en: "I'm not going to the party because I have to work." },
      { es: "Estudio español porque mi novia es de Puebla.", en: "I'm learning Spanish because my girlfriend is from Puebla." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-tambien": {
    definitionEs: "Palabra para decir que algo es igual en otro caso; además.",
    examples: [
      { es: "Ximena habla inglés y también francés.", en: "Ximena speaks English and French too." },
      { es: "Yo también quiero un café, por favor.", en: "I'd like a coffee too, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-tampoco": {
    definitionEs: "Palabra para decir que algo negativo es igual en otro caso.",
    examples: [
      { es: "Memo no come carne, y tampoco pescado.", en: "Memo doesn't eat meat, or fish either." },
      { es: "Yo tampoco tengo tiempo hoy.", en: "I don't have time today either." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Puntuación del ejemplo. Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-con": {
    definitionEs: "Palabra que indica compañía o lo que va junto a algo.",
    examples: [
      { es: "Vivo con mis abuelos.", en: "I live with my grandparents." },
      { es: "Tacos con salsa, por favor.", en: "Tacos with salsa, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-sin": {
    definitionEs: "Palabra que indica que algo falta o no está.",
    examples: [
      { es: "Quiero un café sin azúcar, por favor.", en: "I'd like a coffee with no sugar, please." },
      { es: "No puedo trabajar sin mi computadora.", en: "I can't work without my computer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-de": {
    definitionEs: "Palabra que indica origen, material o a quién pertenece algo.",
    examples: [
      { es: "Lupita es de Oaxaca.", en: "Lupita is from Oaxaca." },
      { es: "Es la casa de mi abuela.", en: "It's my grandma's house." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-en": {
    definitionEs: "Palabra que indica el lugar donde está algo o alguien.",
    examples: [
      { es: "Mi mamá está en casa.", en: "My mom is at home." },
      { es: "Vivo en Guadalajara.", en: "I live in Guadalajara." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-para": {
    definitionEs: "Palabra que indica a quién va algo o el objetivo de una acción.",
    examples: [
      { es: "Este regalo es para ti.", en: "This present is for you." },
      { es: "Ahorro dinero para viajar.", en: "I'm saving money to travel." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-muy": {
    definitionEs: "Palabra que hace más fuerte a un adjetivo o a un adverbio.",
    examples: [
      { es: "Mi abuela es muy simpática.", en: "My grandma is really nice." },
      { es: "La sopa está muy caliente.", en: "The soup is very hot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-mucho": {
    definitionEs: "En gran cantidad; bastante.",
    examples: [
      { es: "Me gusta mucho bailar.", en: "I really like dancing." },
      { es: "Memo trabaja mucho.", en: "Memo works a lot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-poco": {
    definitionEs: "En pequeña cantidad; no bastante.",
    examples: [
      { es: "Como poco en la noche.", en: "I don't eat much at night." },
      { es: "Este carro gasta poco.", en: "This car uses very little gas." },
    ],
    collocations: [{ es: "un poco", en: "a little" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-mas": {
    definitionEs: "Palabra que indica una cantidad mayor.",
    examples: [
      { es: "Necesito más tiempo para estudiar.", en: "I need more time to study." },
      { es: "¿Me da más salsa, por favor?", en: "Could I have some more salsa, please?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-amor": {
    definitionEs: "Sentimiento fuerte de cariño hacia alguien; también, forma cariñosa de llamarlo.",
    examples: [
      { es: "Te quiero mucho, mi amor.", en: "I love you so much, sweetheart." },
      { es: "Es una canción de amor.", en: "It's a love song." },
    ],
    collocations: [
      { es: "mi amor", en: "my love, sweetheart" },
      { es: "canción de amor", en: "love song" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-feliz": {
    definitionEs: "Que está muy contento.",
    examples: [
      { es: "Mi abuela está muy feliz.", en: "My grandma is very happy." },
      { es: "¡Feliz Navidad a todos!", en: "Merry Christmas, everyone!" },
    ],
    collocations: [
      { es: "feliz cumpleaños", en: "happy birthday" },
      { es: "Feliz Navidad", en: "Merry Christmas" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-triste": {
    definitionEs: "Que siente pena o ganas de llorar.",
    examples: [
      { es: "Mi hijo está triste porque llueve.", en: "My son is sad because it's raining." },
      { es: "Es una película muy triste.", en: "It's a really sad movie." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-cansado": {
    definitionEs: "Que tiene poca energía y necesita dormir o reposar.",
    examples: [
      { es: "Ximena está cansada después del trabajo.", en: "Ximena is tired after work." },
      { es: "¿Estás cansado? Vamos a descansar un rato.", en: "Are you tired? Let's rest for a bit." },
    ],
    collocations: [{ es: "estar cansado", en: "to be tired" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-novio": {
    definitionEs: "Persona con quien tienes una relación de amor, sin estar casados.",
    examples: [
      { es: "Mi novio trabaja en Guadalajara.", en: "My boyfriend works in Guadalajara." },
      { es: "¿Tienes novia, Memo?", en: "Do you have a girlfriend, Memo?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-hablar": {
    definitionEs: "Decir palabras para comunicarse con otra persona.",
    examples: [
      { es: "Hablo español e inglés.", en: "I speak Spanish and English." },
      { es: "Memo habla mucho por teléfono.", en: "Memo talks on the phone a lot." },
    ],
    collocations: [
      { es: "hablar español", en: "to speak Spanish" },
      { es: "hablar por teléfono", en: "to talk on the phone" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-escuchar": {
    definitionEs: "Poner atención a un sonido, a una persona o a la música.",
    examples: [
      { es: "Escucho música en casa.", en: "I listen to music at home." },
      { es: "Escucha, por favor.", en: "Listen, please." },
    ],
    collocations: [{ es: "escuchar música", en: "to listen to music" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-caminar": {
    definitionEs: "Ir de un lugar a otro a pie.",
    examples: [
      { es: "Caminamos en el parque.", en: "We walk in the park." },
      { es: "Me gusta caminar por la colonia.", en: "I like walking around the neighborhood." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-nadar": {
    definitionEs: "Moverse en el agua con brazos y piernas.",
    examples: [
      { es: "Mis hijos nadan en la alberca los sábados.", en: "My kids swim in the pool on Saturdays." },
      { es: "Quiero aprender a nadar este año.", en: "I want to learn to swim this year." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-comer": {
    definitionEs: "Tomar alimentos; en México, también tomar el alimento principal, en la tarde.",
    examples: [
      { es: "Comemos tacos en la calle.", en: "We eat tacos on the street." },
      { es: "Hoy como en casa de mi abuela.", en: "Today I'm having lunch at my grandma's." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-viajar": {
    definitionEs: "Ir a otro lugar, ciudad o país, normalmente por unos días.",
    examples: [
      { es: "Me gusta viajar en camión.", en: "I like traveling by bus." },
      { es: "Mis papás van a viajar a Oaxaca en diciembre.", en: "My parents are going to travel to Oaxaca in December." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-necesitar": {
    definitionEs: "Sentir que algo te hace falta o que es indispensable.",
    examples: [
      { es: "Necesitamos tortillas para la comida.", en: "We need tortillas for lunch." },
      { es: "¿Necesitas ayuda con la tarea?", en: "Do you need help with your homework?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-cabeza": {
    definitionEs: "Parte de arriba del cuerpo, donde están los ojos, la boca y el cerebro.",
    examples: [
      { es: "Me duele la cabeza por el sol.", en: "My head hurts from the sun." },
      { es: "Ponte la gorra en la cabeza; hace sol.", en: "Put your cap on; it's sunny." },
    ],
    collocations: [{ es: "dolor de cabeza", en: "headache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-ojo": {
    definitionEs: "Parte de la cara que sirve para ver.",
    examples: [
      { es: "Mi hija tiene los ojos verdes.", en: "My daughter has green eyes." },
      { es: "Me duele un ojo por la computadora.", en: "One of my eyes hurts from the computer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-oreja": {
    definitionEs: "Parte de afuera a cada lado de la cabeza, que sirve para oír.",
    examples: [
      { es: "El niño tiene las orejas frías.", en: "The little boy's ears are cold." },
      { es: "Mi hermana lleva aretes en las orejas.", en: "My sister wears earrings." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-pelo": {
    definitionEs: "Los hilos finos que crecen en la cabeza y el cuerpo.",
    examples: [
      { es: "Ximena tiene el pelo largo y negro.", en: "Ximena has long black hair." },
      { es: "Necesito cortarme el pelo este fin de semana.", en: "I need to get a haircut this weekend." },
    ],
    collocations: [{ es: "cortarse el pelo", en: "to get a haircut" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-mano": {
    definitionEs: "Parte del cuerpo al final del brazo, con cinco dedos.",
    examples: [
      { es: "Dame la mano para cruzar la calle.", en: "Hold my hand to cross the street." },
      { es: "Siempre escribo con la mano izquierda.", en: "I always write with my left hand." },
    ],
    collocations: [{ es: "lavarse las manos", en: "to wash your hands" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-brazo": {
    definitionEs: "Parte del cuerpo entre el hombro y la mano.",
    examples: [
      { es: "Me duele el brazo derecho.", en: "My right arm hurts." },
      { es: "La niña lleva al gato en los brazos.", en: "The girl is carrying the cat in her arms." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-pierna": {
    definitionEs: "Parte del cuerpo entre la cadera y el pie; sirve para caminar.",
    examples: [
      { es: "Estira las piernas antes de correr.", en: "Stretch your legs before you run." },
      { es: "Mi abuelo camina despacio porque le duele una pierna.", en: "My grandpa walks slowly because one of his legs hurts." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-pie": {
    definitionEs: "Parte del cuerpo que toca el suelo al caminar, con cinco dedos.",
    examples: [
      { es: "Mi hijo tiene los pies grandes.", en: "My son has big feet." },
      { es: "¿Vamos a pie o en camión?", en: "Shall we walk or take the bus?" },
    ],
    collocations: [{ es: "a pie", en: "on foot" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-espalda": {
    definitionEs: "Parte de atrás del cuerpo, entre el cuello y la cintura.",
    examples: [
      { es: "Me duele la espalda por la silla.", en: "My back hurts because of the chair." },
      { es: "Lleva la mochila en la espalda.", en: "Carry the backpack on your back." },
    ],
    collocations: [{ es: "dolor de espalda", en: "backache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-panza": {
    definitionEs: "Forma cotidiana de nombrar el vientre, la parte de enfrente bajo el pecho.",
    examples: [
      { es: "Tengo la panza llena.", en: "My tummy is full." },
      { es: "Al bebé le duele la panza.", en: "The baby has a tummy ache." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "cuerpo-estomago": {
    definitionEs: "Órgano dentro del cuerpo donde llega la comida después de tragarla.",
    examples: [
      { es: "Con el estómago lleno no puedo correr.", en: "I can't run on a full stomach." },
      { es: "Me duele el estómago por la comida picante.", en: "My stomach hurts from the spicy food." },
    ],
    collocations: [{ es: "dolor de estómago", en: "stomachache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-camisa": {
    definitionEs: "Prenda con botones y cuello que cubre el pecho y los brazos.",
    examples: [
      { es: "Mi papá lleva camisa blanca al trabajo.", en: "My dad wears a white shirt to work." },
      { es: "Esta camisa me queda chica.", en: "This shirt is too small for me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-playera": {
    definitionEs: "Prenda ligera de algodón, sin botones y con manga corta.",
    examples: [
      { es: "Me gusta tu playera roja.", en: "I like your red T-shirt." },
      { es: "Necesito una playera limpia para el gimnasio.", en: "I need a clean T-shirt for the gym." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-pantalon": {
    definitionEs: "Prenda que cubre desde la cintura hasta los pies, con dos piernas.",
    examples: [
      { es: "Ximena busca un pantalón negro.", en: "Ximena is looking for black pants." },
      { es: "Los pantalones de mezclilla están en oferta.", en: "The jeans are on sale." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-falda": {
    definitionEs: "Prenda de mujer que cuelga desde la cintura, sin separar las piernas.",
    examples: [
      { es: "La falda azul es muy bonita.", en: "The blue skirt is really pretty." },
      { es: "Mi hermana lleva falda a la escuela.", en: "My sister wears a skirt to school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-vestido": {
    definitionEs: "Prenda de mujer de una sola pieza, de los hombros hacia abajo.",
    examples: [
      { es: "Lupita quiere un vestido rojo para la fiesta.", en: "Lupita wants a red dress for the party." },
      { es: "Ese vestido cuesta mil pesos.", en: "That dress costs a thousand pesos." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-zapatos": {
    definitionEs: "Lo que se pone en los pies para caminar por la calle.",
    examples: [
      { es: "Necesito zapatos negros para la boda.", en: "I need black shoes for the wedding." },
      { es: "¿Dónde están mis zapatos?", en: "Where are my shoes?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-chamarra": {
    definitionEs: "Prenda gruesa con mangas que se pone encima de la ropa.",
    examples: [
      { es: "Mi chamarra está en el carro.", en: "My jacket is in the car." },
      { es: "En Toluca necesitas chamarra en la noche.", en: "In Toluca you need a jacket at night." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-sueter": {
    definitionEs: "Prenda de lana o tela gruesa, con mangas, para el frío.",
    examples: [
      { es: "Hace frío, ponte un suéter.", en: "It's cold, put on a sweater." },
      { es: "Mi abuela me teje un suéter cada invierno.", en: "My grandma knits me a sweater every winter." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ropa-gorra": {
    definitionEs: "Prenda para la cabeza con visera para el sol.",
    examples: [
      { es: "Memo lleva una gorra azul.", en: "Memo is wearing a blue cap." },
      { es: "¿Cuánto cuesta esta gorra?", en: "How much is this cap?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "naturaleza-playa": {
    definitionEs: "Orilla del mar, con arena, donde la gente nada y descansa.",
    examples: [
      { es: "En verano vamos a la playa con los niños.", en: "In summer we go to the beach with the kids." },
      { es: "La playa está muy limpia hoy.", en: "The beach is very clean today." },
    ],
    collocations: [{ es: "ir a la playa", en: "to go to the beach" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-efectivo": {
    definitionEs: "Dinero en billetes y monedas, no en tarjeta.",
    examples: [
      { es: "No traigo efectivo, ¿aceptan tarjeta?", en: "I don't have any cash on me. Do you take cards?" },
      { es: "Necesito sacar efectivo del cajero.", en: "I need to get cash from the ATM." },
    ],
    collocations: [
      { es: "pagar en efectivo", en: "to pay in cash" },
      { es: "sacar efectivo", en: "to withdraw cash" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-cajero": {
    definitionEs: "Máquina para sacar dinero; también, persona que cobra en una tienda.",
    examples: [
      { es: "El cajero de la esquina no tiene dinero.", en: "The ATM on the corner is out of cash." },
      { es: "La cajera me da el ticket.", en: "The cashier gives me the receipt." },
    ],
    collocations: [{ es: "cajero automático", en: "ATM, cash machine" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-cambio": {
    definitionEs: "Dinero que te regresan cuando pagas con más de lo que cuesta algo.",
    examples: [
      { es: "Aquí está su cambio, señora.", en: "Here's your change, ma'am." },
      { es: "No tengo cambio, solo un billete de doscientos.", en: "I don't have change, just a two-hundred bill." },
    ],
    collocations: [{ es: "casa de cambio", en: "currency exchange office" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-peso": {
    definitionEs: "Moneda de México; también, cuántos kilos tiene algo o alguien.",
    examples: [
      { es: "Un dulce cuesta cinco pesos.", en: "A candy costs five pesos." },
      { es: "La renta son ocho mil pesos al mes.", en: "The rent is eight thousand pesos a month." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-kilo": {
    definitionEs: "Medida de mil gramos para comprar fruta, carne o tortillas.",
    examples: [
      { es: "Quiero un kilo de jitomate.", en: "I'd like a kilo of tomatoes." },
      { es: "Dos kilos de naranjas, por favor.", en: "Two kilos of oranges, please." },
    ],
    collocations: [
      { es: "medio kilo", en: "half a kilo" },
      { es: "un kilo de tortillas", en: "a kilo of tortillas" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-me": {
    definitionEs: "Palabra que se refiere a la persona que habla; va antes del verbo.",
    examples: [
      { es: "Mi mamá me llama todos los días.", en: "My mom calls me every day." },
      { es: "¿Me ayudas con la tarea?", en: "Can you help me with my homework?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-te": {
    definitionEs: "Palabra que se refiere a la persona con quien hablas con confianza.",
    examples: [
      { es: "¿Te gusta el pozole?", en: "Do you like pozole?" },
      { es: "Te espero en la parada.", en: "I'll wait for you at the stop." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-lo": {
    definitionEs: "Palabra que sustituye a una cosa o a un hombre ya mencionados.",
    examples: [
      { es: "El café, lo tomo sin azúcar.", en: "I take my coffee without sugar." },
      { es: "¿Tu celular? No lo veo.", en: "Your phone? I can't see it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-la": {
    definitionEs: "Palabra que sustituye a una cosa o a una mujer ya mencionadas.",
    examples: [
      { es: "¿La llave? La tengo yo.", en: "The key? I've got it." },
      { es: "A Lupita la veo mañana.", en: "I'm seeing Lupita tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-le": {
    definitionEs: "Palabra que indica a quién va algo: a él, a ella o a usted.",
    examples: [
      { es: "Le doy un regalo a mi mamá.", en: "I'm giving my mom a present." },
      { es: "¿Le traigo la cuenta, señor?", en: "Shall I bring you the check, sir?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-nos": {
    definitionEs: "Palabra que se refiere a mí y a otras personas juntas.",
    examples: [
      { es: "Mi abuela nos visita los domingos.", en: "My grandma visits us on Sundays." },
      { es: "¿Nos llevas al centro, por favor?", en: "Can you take us downtown, please?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo con «nos» como objeto, no repetido. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-les": {
    definitionEs: "Palabra que indica a quiénes va algo: a ellos, a ellas o a ustedes.",
    examples: [
      { es: "Les mando un abrazo a todos.", en: "I'm sending you all a hug." },
      { es: "La maestra les da tarea a los niños.", en: "The teacher gives the kids homework." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-mi-2": {
    definitionEs: "Palabra que dice que algo es de la persona que habla.",
    examples: [
      { es: "Mi casa está cerca del metro.", en: "My house is near the metro." },
      { es: "Este es mi hermano Memo.", en: "This is my brother Memo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-tu": {
    definitionEs: "Palabra que dice que algo es de la persona a quien hablas con confianza.",
    examples: [
      { es: "¿Tu hermana vive en Puebla?", en: "Does your sister live in Puebla?" },
      { es: "Me gusta mucho tu casa.", en: "I really like your house." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-ese": {
    definitionEs: "Palabra para señalar algo un poco lejos de quien habla.",
    examples: [
      { es: "¿Cuánto cuesta ese suéter?", en: "How much is that sweater?" },
      { es: "Ese camión va al centro.", en: "That bus goes downtown." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-aquel": {
    definitionEs: "Palabra para señalar algo lejos de las dos personas que platican.",
    examples: [
      { es: "Aquel señor es mi vecino.", en: "That man over there is my neighbor." },
      { es: "¿Ves aquel árbol grande?", en: "Do you see that big tree over there?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-esto": {
    definitionEs: "Palabra para señalar una cosa cercana sin decir su nombre.",
    examples: [
      { es: "¿Cuánto cuesta esto?", en: "How much is this?" },
      { es: "Esto es para ti.", en: "This is for you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-eso": {
    definitionEs: "Palabra para señalar una cosa o una idea que no está cerca.",
    examples: [
      { es: "¡Eso es! Muy bien.", en: "That's it! Well done." },
      { es: "No me gusta eso.", en: "I don't like that." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-algo": {
    definitionEs: "Palabra para hablar de una cosa sin decir cuál.",
    examples: [
      { es: "¿Necesitas algo del mercado?", en: "Do you need anything from the market?" },
      { es: "Quiero comer algo rico.", en: "I want to eat something tasty." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-nada": {
    definitionEs: "Ninguna cosa; lo contrario de algo.",
    examples: [
      { es: "Hoy no tengo nada que hacer.", en: "I've got nothing to do today." },
      { es: "No quiero nada, gracias.", en: "I don't want anything, thanks." },
    ],
    collocations: [{ es: "de nada", en: "you're welcome" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo con «nada» = ninguna cosa (el anterior repetía la tarjeta de «de nada»). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-numeros-ciento": {
    definitionEs: "Forma de decir 100 cuando le sigue otro número, como en 120.",
    examples: [
      { es: "El pastel cuesta ciento cincuenta pesos.", en: "The cake costs a hundred and fifty pesos." },
      { es: "En mi escuela hay ciento veinte niños.", en: "There are a hundred and twenty kids at my school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-numeros-doscientos": {
    definitionEs: "El número 200: dos veces 100.",
    examples: [
      { es: "La chamarra cuesta doscientos pesos.", en: "The jacket costs two hundred pesos." },
      { es: "En el salón de fiestas caben doscientos invitados.", en: "The party hall holds two hundred guests." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-numeros-mil": {
    definitionEs: "El número 1000: diez veces 100.",
    examples: [
      { es: "El boleto de avión cuesta tres mil pesos.", en: "The plane ticket costs three thousand pesos." },
      { es: "En el estadio hay cinco mil personas.", en: "There are five thousand people in the stadium." },
    ],
    collocations: [{ es: "mil pesos", en: "a thousand pesos" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-numeros-numero": {
    definitionEs: "Signo o palabra para contar o para identificar algo, como un teléfono.",
    examples: [
      { es: "¿Cuál es el número de tu casa?", en: "What's your house number?" },
      { es: "Mi número de teléfono es el 55 1234 5678.", en: "My phone number is 55 1234 5678." },
    ],
    collocations: [
      { es: "número de teléfono", en: "phone number" },
      { es: "número de celular", en: "cell phone number" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-familia": {
    definitionEs: "Grupo formado por padres, hijos y otros parientes.",
    examples: [
      { es: "Mi familia vive en Puebla.", en: "My family lives in Puebla." },
      { es: "Te presento a mi familia.", en: "Let me introduce you to my family." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-mama": {
    definitionEs: "Forma cariñosa y cotidiana de decir madre.",
    examples: [
      { es: "Mi mamá trabaja en un hospital.", en: "My mom works at a hospital." },
      { es: "Mamá, ¿dónde está mi playera?", en: "Mom, where's my T-shirt?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-papa": {
    definitionEs: "Forma cariñosa y cotidiana de decir padre.",
    examples: [
      { es: "Mi papá cocina los domingos.", en: "My dad cooks on Sundays." },
      { es: "Papá, ¿vamos al parque?", en: "Dad, shall we go to the park?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-papas": {
    definitionEs: "La madre y el padre de una persona, juntos.",
    examples: [
      { es: "Mis papás viven en Oaxaca.", en: "My parents live in Oaxaca." },
      { es: "¿Tus papás hablan inglés?", en: "Do your parents speak English?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-abuelo": {
    definitionEs: "El padre de tu padre o de tu madre.",
    examples: [
      { es: "Mi abuelo tiene ochenta años.", en: "My grandpa is eighty." },
      { es: "El abuelo de Memo es muy alegre.", en: "Memo's grandpa is very cheerful." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-abuela": {
    definitionEs: "La madre de tu padre o de tu madre.",
    examples: [
      { es: "Mi abuela hace tortillas a mano.", en: "My grandma makes tortillas by hand." },
      { es: "Visito a mi abuela los sábados.", en: "I visit my grandma on Saturdays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-nieto": {
    definitionEs: "Hijo de tu hijo o de tu hija.",
    examples: [
      { es: "Don Pepe tiene cinco nietos.", en: "Don Pepe has five grandchildren." },
      { es: "Mi abuela juega con su nieto en el parque.", en: "My grandma plays with her grandson in the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-tio": {
    definitionEs: "Hermano de tu padre o de tu madre.",
    examples: [
      { es: "Mi tío vive en Guadalajara.", en: "My uncle lives in Guadalajara." },
      { es: "El tío Memo siempre trae dulces.", en: "Uncle Memo always brings candy." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-tia": {
    definitionEs: "Hermana de tu padre o de tu madre.",
    examples: [
      { es: "Mi tía Lupita es maestra.", en: "My aunt Lupita is a teacher." },
      { es: "Voy a comer con mi tía el domingo.", en: "I'm having lunch with my aunt on Sunday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-primo": {
    definitionEs: "Hijo de tu tío o de tu tía.",
    examples: [
      { es: "Mi primo tiene doce años.", en: "My cousin is twelve." },
      { es: "Mis primos vienen a la fiesta.", en: "My cousins are coming to the party." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-prima": {
    definitionEs: "Hija de tu tío o de tu tía.",
    examples: [
      { es: "Mi prima Ximena estudia en Puebla.", en: "My cousin Ximena studies in Puebla." },
      { es: "Voy al cine con mi prima.", en: "I'm going to the movies with my cousin." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-sobrino": {
    definitionEs: "Hijo de tu hermano o de tu hermana.",
    examples: [
      { es: "Mi sobrino juega futbol muy bien.", en: "My nephew plays soccer really well." },
      { es: "Tengo tres sobrinos pequeños.", en: "I have three little nephews." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-sobrina": {
    definitionEs: "Hija de tu hermano o de tu hermana.",
    examples: [
      { es: "Mi sobrina quiere ser doctora.", en: "My niece wants to be a doctor." },
      { es: "Voy a llevar a mi sobrina al parque.", en: "I'm going to take my niece to the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-nina": {
    definitionEs: "Persona de sexo femenino que todavía no es adulta.",
    examples: [
      { es: "La niña tiene seis años.", en: "The girl is six." },
      { es: "Esa niña es mi hija.", en: "That girl is my daughter." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-hombre": {
    definitionEs: "Persona adulta de sexo masculino.",
    examples: [
      { es: "Ese hombre es mi vecino.", en: "That man is my neighbor." },
      { es: "El hombre del carro rojo es doctor.", en: "The man with the red car is a doctor." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-mujer": {
    definitionEs: "Persona adulta de sexo femenino.",
    examples: [
      { es: "Esa mujer vende tamales.", en: "That woman sells tamales." },
      { es: "La mujer de la tienda es amable.", en: "The woman at the store is nice." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-senor": {
    definitionEs: "Forma respetuosa de llamar o nombrar a un hombre adulto.",
    examples: [
      { es: "Señor, ¿me ayuda, por favor?", en: "Excuse me, sir, could you help me, please?" },
      { es: "El señor Ramírez vive aquí.", en: "Mr. Ramírez lives here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-senora": {
    definitionEs: "Forma respetuosa de llamar o nombrar a una mujer adulta.",
    examples: [
      { es: "La señora vende fruta.", en: "The lady sells fruit." },
      { es: "Buenos días, señora López.", en: "Good morning, Mrs. López." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-senorita": {
    definitionEs: "Forma respetuosa de llamar o nombrar a una mujer joven.",
    examples: [
      { es: "Señorita, ¿me da la cuenta, por favor?", en: "Miss, could I have the check, please?" },
      { es: "La señorita de la recepción se llama Ximena.", en: "The young woman at reception is called Ximena." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-persona": {
    definitionEs: "Ser humano: un hombre, una mujer, un niño o una niña.",
    examples: [
      { es: "Es una persona muy amable.", en: "He's a very kind person." },
      { es: "Hay tres personas en la fila.", en: "There are three people in line." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-amiga": {
    definitionEs: "Mujer a quien quieres y en quien confías, sin ser de tu familia.",
    examples: [
      { es: "Mi amiga vive en Puebla.", en: "My friend lives in Puebla." },
      { es: "Ximena es mi mejor amiga.", en: "Ximena is my best friend." },
    ],
    collocations: [{ es: "mejor amiga", en: "best friend" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-companero": {
    definitionEs: "Persona que estudia, trabaja o vive contigo.",
    examples: [
      { es: "Mi compañero de clase se llama Memo.", en: "My classmate's name is Memo." },
      { es: "Mis compañeros de trabajo son muy amables.", en: "My coworkers are really nice." },
    ],
    collocations: [
      { es: "compañero de trabajo", en: "coworker" },
      { es: "compañero de clase", en: "classmate" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-esposo": {
    definitionEs: "El hombre con quien una persona está casada.",
    examples: [
      { es: "Mi esposo trabaja en un taller.", en: "My husband works at a garage." },
      { es: "Su esposo es de Guadalajara.", en: "Her husband is from Guadalajara." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-esposa": {
    definitionEs: "La mujer con quien una persona está casada.",
    examples: [
      { es: "Don Pepe y su esposa viven en Oaxaca.", en: "Don Pepe and his wife live in Oaxaca." },
      { es: "Mi esposa habla tres idiomas.", en: "My wife speaks three languages." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-y": {
    definitionEs: "Palabra para unir dos palabras o dos ideas.",
    examples: [
      { es: "Quiero tacos y agua.", en: "I'd like tacos and water." },
      { es: "Lupita y Memo son hermanos.", en: "Lupita and Memo are brother and sister." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-noche": {
    definitionEs: "Parte del día sin luz del sol, después de la tarde.",
    examples: [
      { es: "Buenas noches, mamá.", en: "Good night, Mom." },
      { es: "Trabajo en la noche.", en: "I work at night." },
    ],
    collocations: [
      { es: "en la noche", en: "at night" },
      { es: "buenas noches", en: "good evening / good night" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-mediodia": {
    definitionEs: "Las doce en punto, entre la mañana y la tarde.",
    examples: [
      { es: "Al mediodía hace mucho calor.", en: "It's very hot at noon." },
      { es: "La tienda cierra al mediodía los domingos.", en: "The store closes at noon on Sundays." },
    ],
    collocations: [{ es: "al mediodía", en: "at noon" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-medianoche": {
    definitionEs: "Las doce en punto, cuando termina un día y empieza otro.",
    examples: [
      { es: "El último camión pasa a medianoche.", en: "The last bus comes by at midnight." },
      { es: "Mis vecinos hacen ruido hasta la medianoche.", en: "My neighbors make noise until midnight." },
    ],
    collocations: [{ es: "a medianoche", en: "at midnight" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-martes": {
    definitionEs: "El día que va después del lunes.",
    examples: [
      { es: "Hoy es martes.", en: "Today is Tuesday." },
      { es: "Los martes voy al mercado.", en: "I go to the market on Tuesdays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-miercoles": {
    definitionEs: "El día que va después del martes.",
    examples: [
      { es: "El miércoles tengo examen.", en: "I have an exam on Wednesday." },
      { es: "Los miércoles como con mi abuela.", en: "On Wednesdays I have lunch with my grandma." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-jueves": {
    definitionEs: "El día que va después del miércoles.",
    examples: [
      { es: "El jueves tengo clase de baile.", en: "I have dance class on Thursday." },
      { es: "El jueves no trabajo.", en: "I'm not working on Thursday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo que repetía el de otra tarjeta, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-viernes": {
    definitionEs: "El día que va después del jueves.",
    examples: [
      { es: "El viernes vamos al cine.", en: "We're going to the movies on Friday." },
      { es: "Los viernes salgo temprano.", en: "I leave early on Fridays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-sabado": {
    definitionEs: "El día que va después del viernes, al inicio del descanso.",
    examples: [
      { es: "El sábado es mi cumpleaños.", en: "Saturday is my birthday." },
      { es: "Trabajo el sábado en la mañana.", en: "I'm working on Saturday morning." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-domingo": {
    definitionEs: "El último día de la semana, después del sábado.",
    examples: [
      { es: "El domingo no hay escuela.", en: "There's no school on Sunday." },
      { es: "Los domingos comemos barbacoa.", en: "On Sundays we eat barbacoa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-fin-de-semana": {
    definitionEs: "El sábado y el domingo, los días de descanso.",
    examples: [
      { es: "Este fin de semana voy a Puebla.", en: "I'm going to Puebla this weekend." },
      { es: "Los fines de semana duermo mucho.", en: "I sleep a lot on weekends." },
    ],
    collocations: [{ es: "este fin de semana", en: "this weekend" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-despues": {
    definitionEs: "Más tarde; en un momento que sigue a otro.",
    examples: [
      { es: "Te llamo después, estoy en el trabajo.", en: "I'll call you later, I'm at work." },
      { es: "Después de la escuela, mis hijos comen en casa.", en: "After school, my kids have lunch at home." },
    ],
    collocations: [{ es: "después de comer", en: "after eating" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-nunca": {
    definitionEs: "En ningún momento; ninguna vez.",
    examples: [
      { es: "Mi papá nunca toma café.", en: "My dad never drinks coffee." },
      { es: "Nunca llego tarde al trabajo.", en: "I'm never late for work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-lunes": {
    definitionEs: "El primer día de la semana de trabajo, después del domingo.",
    examples: [
      { es: "El lunes empiezan las clases.", en: "Classes start on Monday." },
      { es: "Los lunes hay mucho tráfico.", en: "There's a lot of traffic on Mondays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-fecha": {
    definitionEs: "El día, el mes y el año en que pasa algo.",
    examples: [
      { es: "¿Cuál es la fecha de la fiesta?", en: "What's the date of the party?" },
      { es: "Escribe la fecha en el formulario, por favor.", en: "Write the date on the form, please." },
    ],
    collocations: [{ es: "fecha de nacimiento", en: "date of birth" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-cumpleanos": {
    definitionEs: "Día en que alguien celebra que nació, cada doce meses.",
    examples: [
      { es: "Mi cumpleaños es en marzo.", en: "My birthday is in March." },
      { es: "Vamos a comprar un pastel para el cumpleaños de Memo.", en: "We're going to buy a cake for Memo's birthday." },
    ],
    collocations: [
      { es: "feliz cumpleaños", en: "happy birthday" },
      { es: "fiesta de cumpleaños", en: "birthday party" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-comedor": {
    definitionEs: "Cuarto o mesa de la casa donde la familia toma sus alimentos.",
    examples: [
      { es: "La familia come en el comedor los domingos.", en: "The family eats in the dining room on Sundays." },
      { es: "El comedor tiene seis sillas.", en: "The dining table has six chairs." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-patio": {
    definitionEs: "Espacio abierto, sin techo, dentro o detrás de la casa.",
    examples: [
      { es: "Mi perro duerme en el patio.", en: "My dog sleeps in the yard." },
      { es: "Hay muchas plantas en el patio de mi casa.", en: "There are lots of plants in my yard." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo que repetía el de otra tarjeta, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-piso": {
    definitionEs: "Parte de abajo de un cuarto, donde caminamos; también, cada nivel de un edificio.",
    examples: [
      { es: "El piso está limpio.", en: "The floor is clean." },
      { es: "Vivo en el segundo piso.", en: "I live on the second floor." },
    ],
    collocations: [{ es: "barrer el piso", en: "to sweep the floor" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-sillon": {
    definitionEs: "Asiento grande y cómodo, con brazos, para una o varias personas.",
    examples: [
      { es: "El perro duerme en el sillón.", en: "The dog sleeps on the armchair." },
      { es: "Este sillón es muy cómodo.", en: "This armchair is really comfortable." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-refrigerador": {
    definitionEs: "Aparato eléctrico de la cocina que guarda la comida fría.",
    examples: [
      { es: "El refrigerador nuevo es muy grande.", en: "The new refrigerator is really big." },
      { es: "No hay jugo en el refrigerador.", en: "There's no juice in the refrigerator." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-computadora": {
    definitionEs: "Máquina electrónica con pantalla y teclado para escribir, buscar y trabajar.",
    examples: [
      { es: "Mi computadora es nueva.", en: "My computer is new." },
      { es: "Trabajo en la computadora.", en: "I work on the computer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-celular": {
    definitionEs: "Teléfono pequeño que llevas contigo a todas partes.",
    examples: [
      { es: "Te mando la dirección al celular.", en: "I'll text the address to your phone." },
      { es: "Mi celular no tiene batería.", en: "My phone's battery is dead." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-luz": {
    definitionEs: "Lo que nos deja ver, del sol o de un foco; también, electricidad.",
    examples: [
      { es: "Apaga la luz, por favor.", en: "Turn off the light, please." },
      { es: "No hay luz en la calle.", en: "There's no power on the street." },
    ],
    collocations: [
      { es: "prender la luz", en: "to turn on the light" },
      { es: "pagar la luz", en: "to pay the electricity bill" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-pan-dulce": {
    definitionEs: "Piezas horneadas y azucaradas, como las conchas, para el café o el chocolate.",
    examples: [
      { es: "Me gusta el pan dulce.", en: "I like Mexican sweet bread." },
      { es: "Compro pan dulce en la mañana.", en: "I buy sweet bread in the morning." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-tortilla": {
    definitionEs: "Disco delgado de masa de maíz o de harina que se come con casi todo.",
    examples: [
      { es: "Quiero tortillas de maíz.", en: "I'd like corn tortillas." },
      { es: "Las tortillas están calientes.", en: "The tortillas are hot." },
    ],
    collocations: [{ es: "tortillas de maíz", en: "corn tortillas" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-frijoles": {
    definitionEs: "Semillas pequeñas, negras o cafés, que se cocinan en olla.",
    examples: [
      { es: "Me gustan los frijoles negros.", en: "I like black beans." },
      { es: "Hay frijoles y arroz.", en: "There are beans and rice." },
    ],
    collocations: [{ es: "frijoles refritos", en: "refried beans" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-arroz": {
    definitionEs: "Granos blancos y pequeños que se cocinan y acompañan muchos platillos.",
    examples: [
      { es: "Mi mamá prepara arroz con pollo los domingos.", en: "My mom makes chicken and rice on Sundays." },
      { es: "¿Quieres más arroz?", en: "Do you want more rice?" },
    ],
    collocations: [{ es: "arroz rojo", en: "Mexican red rice" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-carne": {
    definitionEs: "Parte de los animales que se come, como la res, el puerco o el pollo.",
    examples: [
      { es: "No como carne, soy vegetariana.", en: "I don't eat meat, I'm a vegetarian." },
      { es: "Compro un kilo de carne en el mercado.", en: "I buy a kilo of meat at the market." },
    ],
    collocations: [{ es: "carne asada", en: "grilled beef; a cookout" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-pescado": {
    definitionEs: "Animal del mar o del río, ya sacado del agua, para comer.",
    examples: [
      { es: "Los viernes comemos pescado.", en: "We eat fish on Fridays." },
      { es: "El pescado está muy fresco.", en: "The fish is very fresh." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-tomate": {
    definitionEs: "En el centro de México, fruto verde y ácido para la salsa verde.",
    examples: [
      { es: "Compro tomate para la salsa.", en: "I'm buying tomatillos for the salsa." },
      { es: "El tomate verde es ácido.", en: "Tomatillos are tart." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-nopal": {
    definitionEs: "Hoja verde y gruesa de una planta con espinas, que se come.",
    examples: [
      { es: "Mi abuela prepara una ensalada de nopales.", en: "My grandma makes a cactus salad." },
      { es: "¿Cuánto cuestan los nopales?", en: "How much are the cactus paddles?" },
    ],
    collocations: [{ es: "ensalada de nopales", en: "cactus salad" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-verdura": {
    definitionEs: "Planta o parte de una planta que se come, como la zanahoria.",
    examples: [
      { es: "Compro verduras en el mercado.", en: "I buy vegetables at the market." },
      { es: "Los niños no comen verdura.", en: "The kids don't eat vegetables." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
