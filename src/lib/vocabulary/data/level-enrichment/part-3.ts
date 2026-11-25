// Part 3 of the Pre-A1 and A1 enrichment (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_3: Record<string, LevelEnrichment> = {
  "basico-comida-fruta": {
    definitionEs: "Alimento dulce que nace de una planta, como el mango o la manzana.",
    examples: [
      { es: "Mi mamá compra fruta los sábados.", en: "My mom buys fruit on Saturdays." },
      { es: "¿Quieres fruta picada de postre?", en: "Do you want chopped fruit for dessert?" },
    ],
    collocations: [
      { es: "fruta picada", en: "chopped fruit" },
      { es: "fruta de temporada", en: "seasonal fruit" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-propina": {
    definitionEs: "Dinero extra que se deja al mesero por un buen servicio.",
    examples: [
      { es: "¿Cuánto dejamos de propina, Memo?", en: "How much should we leave as a tip, Memo?", context: "En un restaurante." },
      { es: "La propina no está incluida en la cuenta.", en: "The tip isn't included in the bill." },
    ],
    collocations: [
      { es: "dejar propina", en: "to leave a tip" },
      { es: "dar propina", en: "to give a tip" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-mesero": {
    definitionEs: "Persona que sirve la comida y las bebidas en un restaurante.",
    examples: [
      { es: "El mesero trae la cuenta.", en: "The waiter brings the check." },
      { es: "Mi hermano es mesero en Puebla.", en: "My brother is a waiter in Puebla." },
    ],
    collocations: [{ es: "llamar al mesero", en: "to call the waiter over" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-platicar": {
    definitionEs: "Hablar con alguien de manera tranquila y amistosa.",
    examples: [
      { es: "Me gusta platicar con mi abuela en la tarde.", en: "I like chatting with my grandma in the afternoon." },
      { es: "Los vecinos platican afuera de la tiendita.", en: "The neighbors chat outside the corner store." },
    ],
    collocations: [
      { es: "platicar con alguien", en: "to chat with someone" },
      { es: "platicar un rato", en: "to chat for a while" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-llevar": {
    definitionEs: "Mover algo o a alguien de un lugar a otro; también tener puesta ropa.",
    examples: [
      { es: "¿Es para comer aquí o para llevar?", en: "Is it for here or to go?", context: "En una taquería." },
      { es: "Hoy llevo una chamarra porque hace frío.", en: "I'm wearing a jacket today because it's cold." },
    ],
    collocations: [
      { es: "para llevar", en: "to go (food)" },
      { es: "llevar a los niños a la escuela", en: "to take the kids to school" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-levantarse": {
    definitionEs: "Salir de la cama después de dormir; ponerse de pie.",
    examples: [
      { es: "Los domingos me levanto tarde.", en: "On Sundays I get up late." },
      { es: "¿A qué hora se levantan tus hijos?", en: "What time do your kids get up?" },
    ],
    collocations: [
      { es: "levantarse temprano", en: "to get up early" },
      { es: "levantarse tarde", en: "to get up late" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-banarse": {
    definitionEs: "Lavarse todo el cuerpo con agua y jabón.",
    examples: [
      { es: "Los niños se bañan en la noche.", en: "The kids take their bath at night." },
      { es: "Necesito bañarme, hace mucho calor.", en: "I need to shower, it's really hot." },
    ],
    collocations: [{ es: "bañarse con agua caliente", en: "to shower with hot water" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más general (no solo regadera). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-cantar": {
    definitionEs: "Hacer música con la voz.",
    examples: [
      { es: "Mi hermana canta muy bonito.", en: "My sister sings really nicely." },
      { es: "Vamos a cantar «Las mañanitas» a mi abuelo.", en: "We're going to sing «Las mañanitas» to my grandpa.", context: "En un cumpleaños." },
    ],
    collocations: [
      { es: "cantar una canción", en: "to sing a song" },
      { es: "cantar las mañanitas", en: "to sing the Mexican birthday song" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-bailar": {
    definitionEs: "Mover el cuerpo al ritmo de la música.",
    examples: [
      { es: "¿Quieres bailar conmigo, Ximena?", en: "Do you want to dance with me, Ximena?" },
      { es: "En la boda vamos a bailar cumbia.", en: "We're going to dance cumbia at the wedding." },
    ],
    collocations: [
      { es: "bailar cumbia", en: "to dance cumbia" },
      { es: "salir a bailar", en: "to go out dancing" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-vivir": {
    definitionEs: "Tener la casa y pasar la vida en un lugar.",
    examples: [
      { es: "Mi abuela vive en Oaxaca.", en: "My grandma lives in Oaxaca." },
      { es: "¿Vives en un departamento?", en: "Do you live in an apartment?" },
    ],
    collocations: [
      { es: "vivir en", en: "to live in" },
      { es: "vivir con mis papás", en: "to live with my parents" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-llegar": {
    definitionEs: "Alcanzar el lugar adonde una persona va.",
    examples: [
      { es: "El camión llega en diez minutos.", en: "The bus gets here in ten minutes." },
      { es: "Siempre llego tarde a la clase de inglés.", en: "I'm always late for English class." },
    ],
    collocations: [
      { es: "llegar tarde", en: "to arrive late" },
      { es: "llegar temprano", en: "to arrive early" },
      { es: "llegar a casa", en: "to get home" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-regresar": {
    definitionEs: "Volver otra vez a un lugar.",
    examples: [
      { es: "Regreso a casa a las siete.", en: "I get back home at seven." },
      { es: "¿Cuándo regresas de Guadalajara?", en: "When are you coming back from Guadalajara?" },
    ],
    collocations: [
      { es: "regresar a casa", en: "to go back home" },
      { es: "regresar del trabajo", en: "to come back from work" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-pasar": {
    definitionEs: "Ir de un lugar a otro; también dar algo a alguien o suceder.",
    examples: [
      { es: "Pásale, estás en tu casa.", en: "Come on in, make yourself at home." },
      { es: "¿Qué pasa? ¿Por qué estás triste?", en: "What's wrong? Why are you sad?" },
    ],
    collocations: [
      { es: "pasar la sal", en: "to pass the salt" },
      { es: "pasar por alguien", en: "to pick someone up" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado: repetía el de la tarjeta «pásale». Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-comprar": {
    definitionEs: "Dar dinero para recibir una cosa.",
    examples: [
      { es: "Voy a comprar tortillas para la comida.", en: "I'm going to buy tortillas for lunch." },
      { es: "¿Dónde compras tu ropa?", en: "Where do you buy your clothes?" },
    ],
    collocations: [
      { es: "comprar en el mercado", en: "to shop at the market" },
      { es: "ir a comprar", en: "to go shopping" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-vender": {
    definitionEs: "Dar una cosa a cambio de dinero.",
    examples: [
      { es: "Don Pepe vende elotes en la esquina.", en: "Don Pepe sells corn on the cob on the corner." },
      { es: "¿Venden pan dulce aquí?", en: "Do you sell sweet bread here?" },
    ],
    collocations: [
      { es: "se vende", en: "for sale" },
      { es: "vender en el mercado", en: "to sell at the market" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-trabajar": {
    definitionEs: "Hacer una actividad, normalmente a cambio de dinero.",
    examples: [
      { es: "Trabajo en una oficina.", en: "I work in an office." },
      { es: "Lupita trabaja de mesera.", en: "Lupita works as a waitress." },
    ],
    collocations: [
      { es: "trabajar en una oficina", en: "to work in an office" },
      { es: "trabajar de mesero", en: "to work as a waiter" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-estudiar": {
    definitionEs: "Leer y practicar para aprender algo.",
    examples: [
      { es: "Estudio español en la tarde.", en: "I study Spanish in the afternoon." },
      { es: "Mi hija estudia en Puebla.", en: "My daughter studies in Puebla." },
    ],
    collocations: [
      { es: "estudiar para un examen", en: "to study for a test" },
      { es: "estudiar inglés", en: "to study English" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-aprender": {
    definitionEs: "Llegar a saber algo nuevo con práctica o estudio.",
    examples: [
      { es: "Quiero aprender a cocinar mole.", en: "I want to learn to make mole." },
      { es: "Los niños aprenden inglés en la escuela.", en: "The kids learn English at school." },
    ],
    collocations: [
      { es: "aprender a manejar", en: "to learn to drive" },
      { es: "aprender español", en: "to learn Spanish" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-leer": {
    definitionEs: "Mirar letras y palabras y entender lo que dicen.",
    examples: [
      { es: "Mi papá lee el periódico.", en: "My dad reads the newspaper." },
      { es: "¿Lees en español?", en: "Do you read in Spanish?" },
    ],
    collocations: [
      { es: "leer un libro", en: "to read a book" },
      { es: "leer el periódico", en: "to read the newspaper" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-escribir": {
    definitionEs: "Poner letras y palabras en papel o en una pantalla.",
    examples: [
      { es: "Escribo mi nombre aquí.", en: "I write my name here." },
      { es: "Te escribo un mensaje mañana.", en: "I'll text you tomorrow." },
    ],
    collocations: [
      { es: "escribir un mensaje", en: "to write a message" },
      { es: "escribir un correo", en: "to write an email" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-encantar": {
    definitionEs: "Gustar mucho una cosa a alguien.",
    examples: [
      { es: "Me encantan los tacos de canasta.", en: "I love tacos de canasta." },
      { es: "A Memo le encanta el futbol.", en: "Memo loves soccer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-llamarse": {
    definitionEs: "Tener un nombre.",
    examples: [
      { es: "¿Cómo se llama tu perro?", en: "What's your dog's name?" },
      { es: "Mi maestra se llama Ximena.", en: "My teacher's name is Ximena." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-descansar": {
    definitionEs: "Dejar de hacer actividades para recuperar energía.",
    examples: [
      { es: "Los domingos descanso en casa.", en: "On Sundays I rest at home." },
      { es: "Necesitas descansar, estás muy cansado.", en: "You need to rest, you're really tired." },
    ],
    collocations: [{ es: "descansar un rato", en: "to rest for a while" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-abrir": {
    definitionEs: "Mover una puerta o una tapa para poder pasar o ver adentro.",
    examples: [
      { es: "¿A qué hora abre el banco?", en: "What time does the bank open?" },
      { es: "¿Puedes abrir la ventana, por favor?", en: "Can you open the window, please?" },
    ],
    collocations: [
      { es: "abrir la puerta", en: "to open the door" },
      { es: "abrir la ventana", en: "to open the window" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-beber": {
    definitionEs: "Pasar un líquido por la boca, como agua o jugo.",
    examples: [
      { es: "Bebo mucha agua en el trabajo.", en: "I drink a lot of water at work." },
      { es: "Los niños beben jugo de naranja.", en: "The kids drink orange juice." },
    ],
    collocations: [{ es: "beber agua", en: "to drink water" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-cocinar": {
    definitionEs: "Preparar comida con fuego o calor.",
    examples: [
      { es: "Hoy voy a cocinar arroz y frijoles.", en: "Today I'm going to cook rice and beans." },
      { es: "¿Quién cocina en tu casa?", en: "Who does the cooking at your house?" },
    ],
    collocations: [{ es: "aprender a cocinar", en: "to learn to cook" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-desayunar": {
    definitionEs: "Comer la primera comida del día, en la mañana.",
    examples: [
      { es: "Desayuno café con pan dulce.", en: "I have coffee and sweet bread for breakfast." },
      { es: "¿Qué quieres desayunar mañana?", en: "What do you want for breakfast tomorrow?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-cenar": {
    definitionEs: "Comer algo en la noche, la última comida del día.",
    examples: [
      { es: "Siempre cenamos a las nueve.", en: "We always have dinner at nine." },
      { es: "Esta noche vamos a cenar tamales.", en: "Tonight we're having tamales for dinner." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-confirmar": {
    definitionEs: "Decir que algo es seguro o correcto.",
    examples: [
      { es: "Quiero confirmar la hora de la junta.", en: "I want to confirm the time of the meeting." },
      { es: "¿Me puede confirmar su nombre, por favor?", en: "Could you confirm your name, please?", context: "Por teléfono." },
    ],
    collocations: [
      { es: "confirmar una cita", en: "to confirm an appointment" },
      { es: "confirmar la hora", en: "to confirm the time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-chico": {
    definitionEs: "Que no es grande; de poco tamaño.",
    examples: [
      { es: "Quiero un café chico.", en: "I'd like a small coffee." },
      { es: "Mi departamento es muy chico.", en: "My apartment is really small." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-largo": {
    definitionEs: "Que mide mucho de un extremo al otro.",
    examples: [
      { es: "Mi hermana tiene el pelo largo.", en: "My sister has long hair." },
      { es: "El camino a Puebla es largo.", en: "The road to Puebla is long." },
    ],
    collocations: [{ es: "pelo largo", en: "long hair" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-corto": {
    definitionEs: "Que mide poco de un extremo al otro.",
    examples: [
      { es: "Mi papá tiene el pelo corto.", en: "My dad has short hair." },
      { es: "Es un viaje corto, solo dos horas.", en: "It's a short trip, just two hours." },
    ],
    collocations: [
      { es: "pelo corto", en: "short hair" },
      { es: "manga corta", en: "short sleeves" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-alto": {
    definitionEs: "Que mide mucho hacia arriba.",
    examples: [
      { es: "Mi primo Memo es muy alto.", en: "My cousin Memo is very tall." },
      { es: "Ese edificio es muy alto.", en: "That building is really tall." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-bajo": {
    definitionEs: "Que mide poco hacia arriba.",
    examples: [
      { es: "Mi abuelo es bajo y delgado.", en: "My grandpa is short and thin." },
      { es: "El volumen está muy bajo.", en: "The volume is really low." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-gordo": {
    definitionEs: "Que tiene mucho peso o mucha grasa en el cuerpo.",
    examples: [
      { es: "Mi perro está un poco gordo.", en: "My dog is a little fat." },
      { es: "El gato de Lupita es gordo y blanco.", en: "Lupita's cat is fat and white." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-delgado": {
    definitionEs: "Que tiene poco peso o poca grasa en el cuerpo.",
    examples: [
      { es: "Memo está más delgado este año.", en: "Memo is slimmer this year." },
      { es: "La maestra es delgada y tiene el pelo chino.", en: "The teacher is slim and has curly hair." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "«pelo chino» en vez de «rizado», uso mexicano. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-bonito": {
    definitionEs: "Que es agradable de ver o de oír.",
    examples: [
      { es: "¡Qué bonita casa!", en: "What a pretty house!" },
      { es: "Tu playera es muy bonita.", en: "Your T-shirt is really nice." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-feo": {
    definitionEs: "Que no es agradable de ver.",
    examples: [
      { es: "Ese carro es muy feo.", en: "That car is really ugly." },
      { es: "Los zapatos son feos pero cómodos.", en: "The shoes are ugly but comfortable." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-rico": {
    definitionEs: "Que tiene buen sabor; también, que tiene mucho dinero.",
    examples: [
      { es: "Este mole está muy rico.", en: "This mole is delicious." },
      { es: "Los tamales de mi tía están ricos.", en: "My aunt's tamales are delicious." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-inteligente": {
    definitionEs: "Que entiende y aprende las cosas con facilidad.",
    examples: [
      { es: "Tu hermano es muy inteligente.", en: "Your brother is very smart." },
      { es: "Los perros son animales inteligentes.", en: "Dogs are intelligent animals." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-amable": {
    definitionEs: "Que trata bien a los demás, con cariño y respeto.",
    examples: [
      { es: "Muy amable, gracias.", en: "That's very kind of you, thanks." },
      { es: "Los vecinos son muy amables con nosotros.", en: "The neighbors are very kind to us." },
    ],
    collocations: [{ es: "muy amable", en: "very kind of you" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-simpatico": {
    definitionEs: "Que cae bien a los demás; agradable en el trato.",
    examples: [
      { es: "Tu novia es muy simpática.", en: "Your girlfriend is really nice." },
      { es: "El maestro de inglés es simpático y paciente.", en: "The English teacher is likable and patient." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-divertido": {
    definitionEs: "Que hace reír o pasar un buen rato.",
    examples: [
      { es: "Este juego es muy divertido.", en: "This game is really fun." },
      { es: "Mis primos son muy divertidos.", en: "My cousins are a lot of fun." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-joven": {
    definitionEs: "Que tiene pocos años; que no es viejo.",
    examples: [
      { es: "Mi maestra es muy joven.", en: "My teacher is very young." },
      { es: "Los jóvenes juegan futbol en la calle.", en: "The young people play soccer in the street." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-mayor": {
    definitionEs: "Que tiene más años que otro; persona de edad.",
    examples: [
      { es: "Mi hermano mayor vive en Puebla.", en: "My older brother lives in Puebla." },
      { es: "Es una señora mayor.", en: "She's an elderly lady." },
    ],
    collocations: [
      { es: "hermano mayor", en: "older brother" },
      { es: "persona mayor", en: "elderly person" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-menor": {
    definitionEs: "Que tiene menos años que otro.",
    examples: [
      { es: "Tengo dos hermanos menores.", en: "I have two younger brothers." },
      { es: "Mi prima menor se llama Ximena.", en: "My younger cousin's name is Ximena." },
    ],
    collocations: [
      { es: "hermano menor", en: "younger brother" },
      { es: "menor de edad", en: "minor (under 18)" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-frio": {
    definitionEs: "Que tiene una temperatura baja.",
    examples: [
      { es: "El café está frío.", en: "The coffee is cold." },
      { es: "Hoy hace mucho frío.", en: "It's really cold today." },
    ],
    collocations: [
      { es: "hace frío", en: "it's cold (weather)" },
      { es: "tener frío", en: "to be cold" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-1-facil": {
    definitionEs: "Que no cuesta trabajo hacer o entender.",
    examples: [
      { es: "La tarea es fácil.", en: "The homework is easy." },
      { es: "Esta receta es muy fácil.", en: "This recipe is really easy." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-dificil": {
    definitionEs: "Que cuesta mucho esfuerzo hacer o entender.",
    examples: [
      { es: "El examen es difícil.", en: "The test is hard." },
      { es: "Manejar en la ciudad es difícil.", en: "Driving in the city is hard." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-caro": {
    definitionEs: "Que cuesta mucho dinero.",
    examples: [
      { es: "Este celular es muy caro.", en: "This cell phone is really expensive." },
      { es: "Los boletos de avión son caros.", en: "Plane tickets are expensive." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-propio": {
    definitionEs: "Que pertenece a una persona y a nadie más.",
    examples: [
      { es: "Quiero mi propio cuarto.", en: "I want my own room." },
      { es: "Ximena tiene su propio carro.", en: "Ximena has her own car." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-cerca": {
    definitionEs: "A poca distancia de un lugar.",
    examples: [
      { es: "Mi trabajo está cerca de mi casa.", en: "My job is close to my house." },
      { es: "¿Hay un cajero cerca?", en: "Is there an ATM nearby?" },
    ],
    collocations: [
      { es: "cerca de", en: "near" },
      { es: "aquí cerca", en: "near here" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-lejos": {
    definitionEs: "A mucha distancia de un lugar.",
    examples: [
      { es: "Oaxaca está lejos de aquí.", en: "Oaxaca is far from here." },
      { es: "Mis papás viven lejos.", en: "My parents live far away." },
    ],
    collocations: [{ es: "lejos de", en: "far from" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-derecho": {
    definitionEs: "Que va recto, sin dar vuelta; también, lo contrario de izquierdo.",
    examples: [
      { es: "Vaya todo derecho hasta el semáforo.", en: "Go straight ahead to the traffic light." },
      { es: "Me duele la mano derecha.", en: "My right hand hurts." },
    ],
    collocations: [
      { es: "todo derecho", en: "straight ahead" },
      { es: "la mano derecha", en: "the right hand" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-sentimientos-tener-sed": {
    definitionEs: "Querer o necesitar tomar agua o algo de beber.",
    examples: [
      { es: "Tengo mucha sed, ¿hay agua?", en: "I'm really thirsty, is there any water?" },
      { es: "Tenemos sed, vamos por un agua fresca.", en: "We're thirsty, let's go get an agua fresca." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-sentimientos-tener-sueno": {
    definitionEs: "Querer dormir porque el cuerpo está cansado.",
    examples: [
      { es: "Ya tengo sueño, me voy a dormir.", en: "I'm sleepy now, I'm going to bed." },
      { es: "Tenemos sueño porque es muy tarde.", en: "We're sleepy because it's really late." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-ciudad": {
    definitionEs: "Lugar grande con muchas calles, edificios y personas.",
    examples: [
      { es: "Vivo en la ciudad.", en: "I live in the city." },
      { es: "Puebla es una ciudad bonita.", en: "Puebla is a pretty city." },
    ],
    collocations: [
      { es: "la Ciudad de México", en: "Mexico City" },
      { es: "el centro de la ciudad", en: "downtown" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-colonia": {
    definitionEs: "Parte de una ciudad donde vive la gente, con su propio nombre.",
    examples: [
      { es: "Mi colonia es muy tranquila.", en: "My neighborhood is very quiet." },
      { es: "Hay un tianguis en mi colonia los martes.", en: "There's a street market in my neighborhood on Tuesdays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-avenida": {
    definitionEs: "Calle grande y ancha de una ciudad.",
    examples: [
      { es: "Hay mucho tráfico en la avenida.", en: "There's a lot of traffic on the avenue." },
      { es: "El banco está en la avenida Juárez.", en: "The bank is on Juárez Avenue." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-esquina": {
    definitionEs: "Lugar donde se juntan dos calles.",
    examples: [
      { es: "Nos vemos en la esquina de la tienda.", en: "See you at the corner by the store." },
      { es: "En la esquina hay una tiendita.", en: "There's a little store on the corner." },
    ],
    collocations: [
      { es: "a la vuelta de la esquina", en: "just around the corner" },
      { es: "en la esquina", en: "on the corner" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-cuadra": {
    definitionEs: "Distancia de una calle entre dos esquinas.",
    examples: [
      { es: "La farmacia está a tres cuadras.", en: "The pharmacy is three blocks away." },
      { es: "Mi escuela está a una cuadra de aquí.", en: "My school is a block from here." },
    ],
    collocations: [{ es: "a dos cuadras", en: "two blocks away" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-centro": {
    definitionEs: "Parte más antigua y principal de una ciudad.",
    examples: [
      { es: "El centro de Oaxaca es muy bonito.", en: "Downtown Oaxaca is really pretty." },
      { es: "¿Este camión va al centro?", en: "Does this bus go downtown?" },
    ],
    collocations: [
      { es: "ir al centro", en: "to go downtown" },
      { es: "centro comercial", en: "shopping mall" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-pais": {
    definitionEs: "Territorio con su gobierno y sus fronteras, como México.",
    examples: [
      { es: "Mi país es México.", en: "My country is Mexico." },
      { es: "¿De qué país eres?", en: "What country are you from?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-iglesia": {
    definitionEs: "Edificio donde las personas van a rezar.",
    examples: [
      { es: "La iglesia está en la plaza principal.", en: "The church is on the main square." },
      { es: "Mi abuela va a la iglesia los domingos.", en: "My grandma goes to church on Sundays." },
    ],
    collocations: [{ es: "ir a la iglesia", en: "to go to church" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-parque": {
    definitionEs: "Lugar con árboles y pasto para pasear o jugar.",
    examples: [
      { es: "Los niños juegan en el parque.", en: "The kids play in the park." },
      { es: "¿Hay un parque por aquí?", en: "Is there a park around here?" },
    ],
    collocations: [{ es: "ir al parque", en: "to go to the park" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-short": {
    definitionEs: "Pantalón que llega arriba de la rodilla, para el calor.",
    examples: [
      { es: "Mi hijo siempre usa short en casa.", en: "My son always wears shorts at home." },
      { es: "¿Me pongo un short o un pantalón?", en: "Should I wear shorts or pants?" },
    ],
    collocations: [{ es: "ponerse un short", en: "to put on shorts" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-sandalias": {
    definitionEs: "Zapatos abiertos que dejan ver los dedos del pie.",
    examples: [
      { es: "Necesito unas sandalias para el viaje.", en: "I need some sandals for the trip." },
      { es: "En la playa todos usan sandalias.", en: "At the beach everyone wears sandals." },
    ],
    collocations: [{ es: "ponerse las sandalias", en: "to put on your sandals" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-lentes": {
    definitionEs: "Dos cristales en un marco que se ponen frente a los ojos para ver mejor.",
    examples: [
      { es: "Mi abuelo usa lentes para leer.", en: "My grandpa wears glasses to read." },
      { es: "¿Dónde están mis lentes de sol?", en: "Where are my sunglasses?" },
    ],
    collocations: [
      { es: "usar lentes", en: "to wear glasses" },
      { es: "lentes de sol", en: "sunglasses" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-cartera": {
    definitionEs: "Objeto pequeño para guardar dinero y tarjetas.",
    examples: [
      { es: "Mi cartera está en la mochila.", en: "My wallet is in my backpack." },
      { es: "¿Tienes tu cartera?", en: "Do you have your wallet?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-bufanda": {
    definitionEs: "Tela larga que se pone alrededor del cuello para el frío.",
    examples: [
      { es: "Ponte la bufanda, hace mucho frío.", en: "Put on your scarf, it's really cold." },
      { es: "Esta bufanda es de lana.", en: "This scarf is made of wool." },
    ],
    collocations: [{ es: "ponerse la bufanda", en: "to put on a scarf" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-guantes": {
    definitionEs: "Prendas que cubren las manos y cada dedo.",
    examples: [
      { es: "Mis guantes están en la bolsa de la chamarra.", en: "My gloves are in my jacket pocket." },
      { es: "En diciembre uso guantes en la mañana.", en: "In December I wear gloves in the morning." },
    ],
    collocations: [{ es: "ponerse los guantes", en: "to put on gloves" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-el-cuerpo-oido": {
    definitionEs: "Parte de dentro de la oreja que sirve para escuchar.",
    examples: [
      { es: "Me duele el oído derecho.", en: "My right ear hurts." },
      { es: "Tengo agua en el oído.", en: "I have water in my ear." },
    ],
    collocations: [{ es: "dolor de oído", en: "earache" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-el-cuerpo-garganta": {
    definitionEs: "Parte del cuello por donde pasan la comida y el aire.",
    examples: [
      { es: "Me duele la garganta.", en: "My throat hurts." },
      { es: "La doctora me revisa la garganta.", en: "The doctor checks my throat." },
    ],
    collocations: [{ es: "dolor de garganta", en: "sore throat" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-doctor": {
    definitionEs: "Persona que cura a los enfermos.",
    examples: [
      { es: "Buenos días, doctor.", en: "Good morning, doctor." },
      { es: "Mi tía es doctora.", en: "My aunt is a doctor." },
    ],
    collocations: [{ es: "ir al doctor", en: "to go to the doctor" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-enfermera": {
    definitionEs: "Persona que cuida a los pacientes y ayuda al médico.",
    examples: [
      { es: "La enfermera trabaja en el turno de noche.", en: "The nurse works the night shift." },
      { es: "Mi hermana estudia para ser enfermera.", en: "My sister is studying to be a nurse." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-farmacia": {
    definitionEs: "Tienda donde se venden medicinas.",
    examples: [
      { es: "Voy a la farmacia por medicina.", en: "I'm going to the pharmacy for medicine." },
      { es: "La farmacia está junto al mercado.", en: "The pharmacy is next to the market." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-pastilla": {
    definitionEs: "Medicina pequeña y dura que se traga con agua.",
    examples: [
      { es: "Tómate esta pastilla con agua.", en: "Take this pill with water." },
      { es: "Necesito una pastilla para el dolor de cabeza.", en: "I need something for my headache." },
    ],
    collocations: [
      { es: "tomar una pastilla", en: "to take a pill" },
      { es: "pastilla para el dolor", en: "painkiller" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-cita": {
    definitionEs: "Hora y día acordados para ver a alguien, como al médico.",
    examples: [
      { es: "Quiero hacer una cita con la doctora.", en: "I want to make an appointment with the doctor." },
      { es: "Mi cita es a las cuatro.", en: "My appointment is at four." },
    ],
    collocations: [
      { es: "hacer una cita", en: "to make an appointment" },
      { es: "tener cita", en: "to have an appointment" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-dolor": {
    definitionEs: "Sensación que molesta y lastima en una parte del cuerpo.",
    examples: [
      { es: "Tengo dolor de estómago.", en: "I have a stomachache." },
      { es: "¿Dónde tiene el dolor?", en: "Where does it hurt?", context: "En el consultorio." },
    ],
    collocations: [
      { es: "dolor de cabeza", en: "headache" },
      { es: "dolor de estómago", en: "stomachache" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-fiebre": {
    definitionEs: "Temperatura alta del cuerpo cuando una persona está enferma.",
    examples: [
      { es: "Mi hijo tiene fiebre y tos.", en: "My son has a fever and a cough." },
      { es: "Si tienes fiebre, quédate en casa.", en: "If you have a fever, stay home." },
    ],
    collocations: [
      { es: "tener fiebre", en: "to have a fever" },
      { es: "bajar la fiebre", en: "to bring down a fever" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-plato": {
    definitionEs: "Pieza redonda donde se sirve la comida.",
    examples: [
      { es: "Lava los platos, por favor.", en: "Wash the dishes, please." },
      { es: "Quiero un plato de pozole.", en: "I'd like a bowl of pozole." },
    ],
    collocations: [
      { es: "lavar los platos", en: "to wash the dishes" },
      { es: "plato del día", en: "dish of the day" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-vaso": {
    definitionEs: "Recipiente sin asa para tomar agua u otra bebida.",
    examples: [
      { es: "El vaso está en la mesa.", en: "The glass is on the table." },
      { es: "Quiero un vaso de horchata.", en: "I'd like a glass of horchata." },
    ],
    collocations: [{ es: "un vaso de agua", en: "a glass of water" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-taza": {
    definitionEs: "Recipiente con asa para tomar café o té.",
    examples: [
      { es: "Quiero una taza de café.", en: "I'd like a cup of coffee." },
      { es: "Mi taza es azul.", en: "My mug is blue." },
    ],
    collocations: [{ es: "una taza de café", en: "a cup of coffee" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-carro": {
    definitionEs: "Vehículo de cuatro ruedas para viajar por la calle.",
    examples: [
      { es: "Mi carro es rojo.", en: "My car is red." },
      { es: "Vamos en carro a Puebla.", en: "We're driving to Puebla." },
    ],
    collocations: [
      { es: "ir en carro", en: "to go by car" },
      { es: "estacionar el carro", en: "to park the car" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-coche": {
    definitionEs: "Vehículo de cuatro ruedas, igual que el carro.",
    examples: [
      { es: "Mi tía tiene un coche nuevo.", en: "My aunt has a new car." },
      { es: "¿Vamos en coche o en metro?", en: "Are we going by car or by metro?" },
    ],
    collocations: [{ es: "ir en coche", en: "to go by car" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-moto": {
    definitionEs: "Vehículo de dos ruedas que funciona con gasolina.",
    examples: [
      { es: "La moto de Memo es negra.", en: "Memo's motorcycle is black." },
      { es: "Mi papá va en moto.", en: "My dad goes by motorcycle." },
    ],
    collocations: [{ es: "ir en moto", en: "to go by motorcycle" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-boleto": {
    definitionEs: "Papel o código que pagas para viajar o entrar a un evento.",
    examples: [
      { es: "¿Cuánto cuesta el boleto a Oaxaca?", en: "How much is the ticket to Oaxaca?" },
      { es: "Necesito dos boletos para el concierto.", en: "I need two tickets for the concert." },
    ],
    collocations: [
      { es: "comprar boletos", en: "to buy tickets" },
      { es: "boleto de camión", en: "bus ticket" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-izquierda": {
    definitionEs: "El lado del cuerpo donde está el corazón.",
    examples: [
      { es: "Dé vuelta a la izquierda en la esquina.", en: "Turn left at the corner." },
      { es: "El baño está a la izquierda.", en: "The restroom is on the left." },
    ],
    collocations: [
      { es: "a la izquierda", en: "on the left / to the left" },
      { es: "dar vuelta a la izquierda", en: "to turn left" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-adelante": {
    definitionEs: "Hacia el frente, o más allá en el mismo camino.",
    examples: [
      { es: "Camina adelante, yo voy atrás.", en: "You walk ahead, I'll go behind." },
      { es: "Siéntate adelante conmigo.", en: "Sit up front with me.", context: "En el carro." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Sentido: la tarjeta glosa forward/ahead; se cambió el ejemplo «—Con permiso. —Adelante.» (come in) y se quitó ese sentido de la definición. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-abajo": {
    definitionEs: "Hacia el suelo, o en el piso de la casa más cerca del suelo.",
    examples: [
      { es: "Mis llaves están abajo, en la sala.", en: "My keys are downstairs, in the living room." },
      { es: "Te espero abajo, en la entrada.", en: "I'll wait for you downstairs, at the entrance." },
    ],
    collocations: [
      { es: "aquí abajo", en: "down here" },
      { es: "para abajo", en: "downwards" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición ampliada a «down/below», no solo «downstairs». Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-ahi": {
    definitionEs: "Palabra para un lugar cerca de la persona que escucha.",
    examples: [
      { es: "Tu celular está ahí.", en: "Your phone is right there." },
      { es: "Ahí está la parada del camión.", en: "There's the bus stop." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-alla": {
    definitionEs: "Palabra para un lugar lejos de los dos que platican.",
    examples: [
      { es: "Mi casa está allá.", en: "My house is over there." },
      { es: "¿Qué hay allá arriba?", en: "What's up there?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-enfrente": {
    definitionEs: "Delante de algo, o al otro lado de la calle.",
    examples: [
      { es: "Mi casa está enfrente del parque.", en: "My house is across from the park." },
      { es: "Lupita vive enfrente, en la casa azul.", en: "Lupita lives across the street, in the blue house." },
    ],
    collocations: [{ es: "enfrente de", en: "across from / in front of" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-al-lado": {
    definitionEs: "Muy cerca de algo, junto a él.",
    examples: [
      { es: "El baño está al lado de la cocina.", en: "The bathroom is next to the kitchen." },
      { es: "Mi vecina de al lado se llama Lupita.", en: "My next-door neighbor's name is Lupita." },
    ],
    collocations: [{ es: "al lado de", en: "next to" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-reunion": {
    definitionEs: "Momento en que varias personas se juntan para hablar o convivir.",
    examples: [
      { es: "Tengo una reunión a las diez.", en: "I have a meeting at ten." },
      { es: "¿A qué hora es la reunión de padres?", en: "What time is the parents' meeting?" },
    ],
    collocations: [
      { es: "tener una reunión", en: "to have a meeting" },
      { es: "reunión familiar", en: "family get-together" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-correo-electronico": {
    definitionEs: "Mensaje que se manda por internet a otra persona.",
    examples: [
      { es: "¿Me das tu correo electrónico?", en: "Can I have your email address?" },
      { es: "Voy a revisar mi correo electrónico.", en: "I'm going to check my email." },
    ],
    collocations: [
      { es: "mandar un correo electrónico", en: "to send an email" },
      { es: "dirección de correo electrónico", en: "email address" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-centavo": {
    definitionEs: "Parte pequeña de un peso; cien hacen un peso.",
    examples: [
      { es: "Esta moneda es de cincuenta centavos.", en: "This coin is fifty cents." },
      { es: "No tengo ni un centavo.", en: "I don't have a cent." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado: se parecía al de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-problema": {
    definitionEs: "Cosa difícil o mala que hay que resolver.",
    examples: [
      { es: "Tengo un problema con el carro.", en: "I have a problem with the car." },
      { es: "¿Cuál es el problema?", en: "What's the problem?" },
    ],
    collocations: [
      { es: "no hay problema", en: "no problem" },
      { es: "tener un problema", en: "to have a problem" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-clase": {
    definitionEs: "Tiempo en que un maestro enseña a un grupo.",
    examples: [
      { es: "Hoy no tengo clase.", en: "I don't have class today." },
      { es: "Mi clase de baile es los martes.", en: "My dance class is on Tuesdays." },
    ],
    collocations: [
      { es: "clase de inglés", en: "English class" },
      { es: "ir a clase", en: "to go to class" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-tarea": {
    definitionEs: "Trabajo de la escuela que se hace en casa.",
    examples: [
      { es: "Hoy no tengo tarea de inglés.", en: "I don't have English homework today." },
      { es: "Mi mamá me ayuda con la tarea.", en: "My mom helps me with my homework." },
    ],
    collocations: [{ es: "hacer la tarea", en: "to do homework" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-examen": {
    definitionEs: "Prueba para ver cuánto sabe un estudiante.",
    examples: [
      { es: "El examen es el viernes.", en: "The test is on Friday." },
      { es: "Voy a estudiar para el examen de inglés.", en: "I'm going to study for the English test." },
    ],
    collocations: [
      { es: "hacer un examen", en: "to take a test" },
      { es: "pasar el examen", en: "to pass the test" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-libro": {
    definitionEs: "Hojas de papel con letras, unidas para leer.",
    examples: [
      { es: "Mi libro está en la mesa.", en: "My book is on the table." },
      { es: "¿Te gusta este libro?", en: "Do you like this book?" },
    ],
    collocations: [{ es: "leer un libro", en: "to read a book" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-lapiz": {
    definitionEs: "Objeto de madera para escribir o dibujar; lo escrito se puede borrar.",
    examples: [
      { es: "Necesito un lápiz y una goma.", en: "I need a pencil and an eraser." },
      { es: "Mi lápiz es amarillo.", en: "My pencil is yellow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-pluma": {
    definitionEs: "Objeto para escribir con tinta.",
    examples: [
      { es: "¿Tienes una pluma azul?", en: "Do you have a blue pen?" },
      { es: "Escribo con pluma negra.", en: "I write with a black pen." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-mochila": {
    definitionEs: "Bolsa que se lleva en la espalda.",
    examples: [
      { es: "Mi mochila es verde.", en: "My backpack is green." },
      { es: "Los cuadernos están en la mochila.", en: "The notebooks are in the backpack." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-naturaleza-y-clima-llover": {
    definitionEs: "Caer agua de las nubes.",
    examples: [
      { es: "No quiero salir si va a llover.", en: "I don't want to go out if it's going to rain." },
      { es: "En la tarde puede llover, lleva paraguas.", en: "It might rain this afternoon, take an umbrella." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-naturaleza-y-clima-viento": {
    definitionEs: "Aire que se mueve afuera, a veces con mucha fuerza.",
    examples: [
      { es: "Hoy hay mucho viento.", en: "It's really windy today." },
      { es: "El viento está muy fuerte en la playa.", en: "The wind is really strong at the beach." },
    ],
    collocations: [{ es: "hace viento", en: "it's windy" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-naturaleza-y-clima-hace-calor": {
    definitionEs: "Se dice cuando la temperatura está alta.",
    examples: [
      { es: "Hoy hace calor, vamos a la alberca.", en: "It's hot today, let's go to the pool." },
      { es: "¿Hace calor en Monterrey en mayo?", en: "Is it hot in Monterrey in May?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-a": {
    definitionEs: "Palabra que marca la dirección, la hora o la persona que recibe algo.",
    examples: [
      { es: "Llego a casa a las siete.", en: "I get home at seven." },
      { es: "Le doy el libro a Memo.", en: "I give the book to Memo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-entre": {
    definitionEs: "En medio de dos cosas o personas.",
    examples: [
      { es: "Mi casa está entre la escuela y el parque.", en: "My house is between the school and the park." },
      { es: "Lo hacemos entre todos.", en: "We'll all do it together." },
    ],
    collocations: [{ es: "entre semana", en: "on weekdays" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-sobre": {
    definitionEs: "Encima de algo; también, acerca de un tema.",
    examples: [
      { es: "El celular está sobre la cama.", en: "The phone is on the bed." },
      { es: "Vamos a platicar sobre el viaje.", en: "Let's talk about the trip." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-encima-de": {
    definitionEs: "En la parte de arriba de algo, tocándolo.",
    examples: [
      { es: "Tu mochila está encima de la silla.", en: "Your backpack is on top of the chair." },
      { es: "Hay ropa encima de la cama.", en: "There are clothes on top of the bed." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-detras-de": {
    definitionEs: "Del otro lado de algo, en la parte que no se ve.",
    examples: [
      { es: "El patio está detrás de la cocina.", en: "The patio is behind the kitchen." },
      { es: "El parque está detrás de la iglesia.", en: "The park is behind the church." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-bebes-y-ninos-cancion": {
    definitionEs: "Pieza de música con letra y melodía.",
    examples: [
      { es: "Me gusta esta canción.", en: "I like this song." },
      { es: "Es una canción muy bonita.", en: "It's a really pretty song." },
    ],
    collocations: [{ es: "cantar una canción", en: "to sing a song" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-ofrenda": {
    definitionEs: "Altar del Día de Muertos con fotos, flores, velas y comida.",
    examples: [
      { es: "Ponemos pan de muerto en la ofrenda.", en: "We put pan de muerto on the altar." },
      { es: "La ofrenda tiene flores de cempasúchil.", en: "The altar has marigold flowers." },
    ],
    collocations: [{ es: "poner la ofrenda", en: "to set up the Day of the Dead altar" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-ser": {
    definitionEs: "Verbo para decir la identidad, el origen o las cualidades de algo.",
    examples: [
      { es: "Quiero ser doctora, como mi mamá.", en: "I want to be a doctor, like my mom." },
      { es: "Mi hermano va a ser papá.", en: "My brother is going to be a dad." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-estar": {
    definitionEs: "Verbo para decir dónde se encuentra algo o cómo se siente alguien.",
    examples: [
      { es: "Estamos en el parque.", en: "We're at the park." },
      { es: "Mi mamá está muy cansada.", en: "My mom is really tired." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-tener": {
    definitionEs: "Verbo para decir lo que alguien posee o su edad.",
    examples: [
      { es: "Tengo dos hermanos y una hermana.", en: "I have two brothers and a sister." },
      { es: "Tenemos un perro blanco.", en: "We have a white dog." },
    ],
    collocations: [
      { es: "tener hambre", en: "to be hungry" },
      { es: "tener prisa", en: "to be in a hurry" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-hacer": {
    definitionEs: "Realizar una acción o fabricar algo.",
    examples: [
      { es: "¿Qué hace tu papá los sábados?", en: "What does your dad do on Saturdays?" },
      { es: "Hoy hacemos tamales en casa.", en: "Today we're making tamales at home." },
    ],
    collocations: [
      { es: "hacer la tarea", en: "to do homework" },
      { es: "hacer ejercicio", en: "to exercise" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-ir": {
    definitionEs: "Moverse de un lugar a otro lugar.",
    examples: [
      { es: "Mañana vamos a ir al cine.", en: "Tomorrow we're going to go to the movies." },
      { es: "¿Quieres ir al mercado conmigo?", en: "Do you want to go to the market with me?" },
    ],
    collocations: [
      { es: "ir a pie", en: "to go on foot" },
      { es: "ir en camión", en: "to go by bus" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-querer": {
    definitionEs: "Desear algo; también, sentir cariño por alguien.",
    examples: [
      { es: "Quiero dos tacos de pastor, por favor.", en: "I'd like two tacos al pastor, please." },
      { es: "Te quiero mucho, mamá.", en: "I love you so much, Mom." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplos más naturales (no «queremos» dos veces); uno muestra el sentido de cariño. Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-poder": {
    definitionEs: "Ser capaz de hacer algo, o tener permiso para hacerlo.",
    examples: [
      { es: "¿Puedo pagar en efectivo?", en: "Can I pay in cash?" },
      { es: "Mañana no podemos ir a la fiesta.", en: "We can't go to the party tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural (no «podemos» dos veces). Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-ver": {
    definitionEs: "Percibir con los ojos; mirar algo, como una película.",
    examples: [
      { es: "Vamos a ver una película.", en: "Let's watch a movie." },
      { es: "Quiero ver el partido con mis amigos.", en: "I want to watch the game with my friends." },
    ],
    collocations: [
      { es: "ver la tele", en: "to watch TV" },
      { es: "ver una película", en: "to watch a movie" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-salir": {
    definitionEs: "Ir de dentro hacia fuera de un lugar.",
    examples: [
      { es: "¿A qué hora sales de la escuela?", en: "What time do you get out of school?" },
      { es: "Los viernes salgo con mis amigos.", en: "On Fridays I go out with my friends." },
    ],
    collocations: [
      { es: "salir de casa", en: "to leave home" },
      { es: "salir con amigos", en: "to go out with friends" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-dormir": {
    definitionEs: "Descansar con los ojos cerrados, sobre todo en la noche.",
    examples: [
      { es: "Los niños necesitan dormir mucho.", en: "Kids need a lot of sleep." },
      { es: "Los domingos duermo hasta tarde.", en: "On Sundays I sleep in." },
    ],
    collocations: [
      { es: "dormir bien", en: "to sleep well" },
      { es: "irse a dormir", en: "to go to bed" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural, con «duermo». Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-manejar": {
    definitionEs: "Llevar un carro o un camión por la calle.",
    examples: [
      { es: "Mi mamá maneja muy bien.", en: "My mom drives really well." },
      { es: "No puedo manejar, estoy muy cansado.", en: "I can't drive, I'm really tired." },
    ],
    collocations: [{ es: "aprender a manejar", en: "to learn to drive" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-gustar": {
    definitionEs: "Parecer bueno o agradable a alguien.",
    examples: [
      { es: "¿Te gusta el café de olla?", en: "Do you like café de olla?" },
      { es: "A mis papás les gusta bailar.", en: "My parents like to dance." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-hay": {
    definitionEs: "Forma para decir que algo existe o está en un lugar.",
    examples: [
      { es: "Hay pan en la cocina.", en: "There's bread in the kitchen." },
      { es: "No hay agua fría.", en: "There's no cold water." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-tener-que": {
    definitionEs: "Necesitar hacer algo; ser una obligación.",
    examples: [
      { es: "No me gusta tener que esperar el camión.", en: "I don't like having to wait for the bus." },
      { es: "¿Vas a tener que trabajar el sábado?", en: "Are you going to have to work on Saturday?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-que-onda": {
    definitionEs: "Saludo informal entre amigos para preguntar cómo estás.",
    examples: [
      { es: "¿Qué onda, Memo? ¿Todo bien?", en: "What's up, Memo? All good?" },
      { es: "—¿Qué onda? —Nada, aquí en casa.", en: "“What's up?” “Nothing, just at home.”" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-que-padre": {
    definitionEs: "Se dice para mostrar que algo te gusta mucho.",
    examples: [
      { es: "¡Qué padre tu playera nueva!", en: "Your new T-shirt is so cool!" },
      { es: "—Tengo boletos para el concierto. —¡Qué padre!", en: "“I've got tickets for the concert.” “How cool!”" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-sale": {
    definitionEs: "Se dice para aceptar un plan entre amigos.",
    examples: [
      { es: "—¿Te marco en la tarde? —Sale.", en: "“Should I call you this afternoon?” “Okay.”" },
      { es: "Sale, nos vemos en el parque.", en: "Deal, see you at the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-ahorita": {
    definitionEs: "En un momento, muy pronto; a veces significa en este instante.",
    examples: [
      { es: "Ahorita voy, mamá.", en: "Coming in a sec, Mom." },
      { es: "—¿Ya está la comida? —Ahorita, ya casi.", en: "“Is lunch ready?” “In a minute, almost.”" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-chamba": {
    definitionEs: "Palabra informal para el empleo de una persona.",
    examples: [
      { es: "Tengo mucha chamba esta semana.", en: "I've got a ton of work this week." },
      { es: "¿Qué tal tu nueva chamba?", en: "How's your new job?" },
    ],
    collocations: [{ es: "buscar chamba", en: "to look for work" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-lana": {
    definitionEs: "Palabra informal para el dinero.",
    examples: [
      { es: "Necesito lana para el camión.", en: "I need some cash for the bus." },
      { es: "¿Tienes lana para el cine?", en: "Do you have money for the movies?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-mas-incluir": {
    definitionEs: "Poner algo dentro de un grupo, una cuenta o un precio.",
    examples: [
      { es: "La comida corrida incluye agua y postre.", en: "The set lunch comes with a drink and dessert." },
      { es: "¿La renta incluye el gas?", en: "Is gas included in the rent?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "herramientas-escalera": {
    definitionEs: "Escalones fijos o que se mueven, para subir o bajar.",
    examples: [
      { es: "La escalera está al fondo, a la derecha.", en: "The stairs are at the back, on the right." },
      { es: "Necesito una escalera para pintar el techo.", en: "I need a ladder to paint the ceiling." },
    ],
    collocations: [{ es: "subir la escalera", en: "to go up the stairs" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición cubre escalera fija y de mano; ejemplo corregido («alta» no es «steep»). Pendiente de validación lingüística especializada [V]." },
  },
  "herramientas-horario": {
    definitionEs: "Tiempo fijo en que un lugar abre o una actividad se hace.",
    examples: [
      { es: "Mi horario de trabajo es de nueve a seis.", en: "My work hours are nine to six." },
      { es: "¿Cuál es tu horario de clases?", en: "What's your class schedule?" },
    ],
    collocations: [
      { es: "horario de trabajo", en: "work hours" },
      { es: "horario de atención", en: "opening hours" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-verdad": {
    definitionEs: "Se dice al final de una frase para buscar acuerdo.",
    examples: [
      { es: "Hace frío, ¿verdad?", en: "It's cold, isn't it?" },
      { es: "Tú eres de Guadalajara, ¿verdad?", en: "You're from Guadalajara, right?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-oye": {
    definitionEs: "Se dice para llamar la atención de un amigo.",
    examples: [
      { es: "Oye, ¿a qué hora es la fiesta?", en: "Hey, what time is the party?" },
      { es: "Oye, Memo, ¿tienes tiempo?", en: "Hey, Memo, do you have a minute?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-mira": {
    definitionEs: "Se dice para llamar la atención antes de explicar algo.",
    examples: [
      { es: "Mira, el camión ya viene.", en: "Look, the bus is coming." },
      { es: "Mira, mañana no puedo, pero el sábado sí.", en: "Look, I can't tomorrow, but Saturday works." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado: muestra «mira» antes de una explicación. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-va": {
    definitionEs: "Se dice entre amigos para aceptar algo.",
    examples: [
      { es: "—¿Comemos tacos? —Va.", en: "“Shall we have tacos?” “Sure.”" },
      { es: "Va, nos vemos el sábado.", en: "Okay, see you Saturday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-prefiero": {
    definitionEs: "Sirve para decir qué opción te gusta más.",
    examples: [
      { es: "Prefiero el té, gracias.", en: "I'd rather have tea, thanks." },
      { es: "Prefiero ir en metro, es más rápido.", en: "I'd rather take the metro, it's faster." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-la-proxima-semana": {
    definitionEs: "Los siete días que vienen después de estos.",
    examples: [
      { es: "La próxima semana tengo examen de inglés.", en: "I have an English test next week." },
      { es: "Vamos a Oaxaca la próxima semana.", en: "We're going to Oaxaca next week." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-al-rato": {
    definitionEs: "Dentro de un tiempo, no ahora; más tarde.",
    examples: [
      { es: "Al rato paso por ti.", en: "I'll come by for you in a bit." },
      { es: "Al rato voy a la tienda.", en: "I'm going to the store in a while." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-todos-los-dias": {
    definitionEs: "Siempre, de lunes a domingo, sin excepción.",
    examples: [
      { es: "Mi papá corre todos los días.", en: "My dad runs every day." },
      { es: "Como tortillas todos los días.", en: "I eat tortillas every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-en-la-tarde": {
    definitionEs: "Después del mediodía y antes de la noche.",
    examples: [
      { es: "En la tarde voy al gimnasio.", en: "In the afternoon I go to the gym." },
      { es: "¿Nos vemos en la tarde?", en: "Shall we meet in the afternoon?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-en-la-noche": {
    definitionEs: "Cuando ya está oscuro, después de la tarde.",
    examples: [
      { es: "En la noche veo la tele.", en: "At night I watch TV." },
      { es: "En la noche vemos una película.", en: "In the evening we watch a movie." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-hacer-planes-te-late-ir": {
    definitionEs: "Sirve para invitar a un amigo a un plan, de forma informal.",
    examples: [
      { es: "¿Te late ir al cine el sábado?", en: "Do you feel like going to the movies on Saturday?" },
      { es: "¿Te late ir por unos tacos?", en: "Want to go get some tacos?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-hacer-planes-avisame": {
    definitionEs: "Se dice para pedir a un amigo que te dé una noticia.",
    examples: [
      { es: "Avísame si vienes a la fiesta.", en: "Let me know if you're coming to the party." },
      { es: "Avísame si necesitas algo.", en: "Let me know if you need anything." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-hacer-planes-otro-dia": {
    definitionEs: "En una fecha diferente, más adelante.",
    examples: [
      { es: "¿Lo platicamos otro día?", en: "Can we talk about it another day?" },
      { es: "Otro día vamos al museo, ¿va?", en: "We'll go to the museum another day, okay?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-trabajo-en-que-le-puedo-ayudar": {
    definitionEs: "Pregunta formal para ofrecer ayuda a un cliente.",
    examples: [
      { es: "Buenos días, señora, ¿en qué le puedo ayudar?", en: "Good morning, ma'am, how can I help you?" },
      { es: "Pase, por favor. ¿En qué le puedo ayudar?", en: "Come in, please. How can I help you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-tengo-gripa": {
    definitionEs: "Se dice cuando estás enfermo con tos, nariz tapada y cansancio.",
    examples: [
      { es: "Doctora, creo que tengo gripa.", en: "Doctor, I think I have the flu." },
      { es: "Tengo gripa y me duele todo el cuerpo.", en: "I have the flu and my whole body aches." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-tengo-tos": {
    definitionEs: "Se dice cuando sacas aire con fuerza y ruido por la garganta.",
    examples: [
      { es: "Tengo tos y me duele la garganta.", en: "I have a cough and a sore throat." },
      { es: "Tengo tos, ¿me da un jarabe?", en: "I have a cough, could I get some syrup?", context: "En la farmacia." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-tengo-fiebre": {
    definitionEs: "Se dice cuando el cuerpo está muy caliente por una enfermedad.",
    examples: [
      { es: "Mamá, tengo fiebre y frío.", en: "Mom, I have a fever and I'm cold." },
      { es: "Tengo fiebre desde la mañana.", en: "I've had a fever since this morning." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-desde-cuando": {
    definitionEs: "Pregunta por el momento en que algo empezó.",
    examples: [
      { es: "—Me duele el oído. —¿Desde cuándo?", en: "“My ear hurts.” “Since when?”" },
      { es: "¿Desde cuándo vives en Puebla?", en: "How long have you lived in Puebla?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-desde-ayer": {
    definitionEs: "A partir del día antes de hoy.",
    examples: [
      { es: "Estoy en Puebla desde ayer.", en: "I've been in Puebla since yesterday." },
      { es: "Mi hijo tiene tos desde ayer.", en: "My son has had a cough since yesterday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-cada-ocho-horas": {
    definitionEs: "Tres veces al día, con la misma pausa entre una y otra.",
    examples: [
      { es: "Tómese esta medicina cada ocho horas.", en: "Take this medicine every eight hours." },
      { es: "Le doy el jarabe a mi hijo cada ocho horas.", en: "I give my son the syrup every eight hours." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-diligencias-cuanto-le-debo": {
    definitionEs: "Pregunta formal para saber el precio que hay que pagar.",
    examples: [
      { es: "Gracias, doctor. ¿Cuánto le debo?", en: "Thank you, doctor. How much do I owe you?" },
      { es: "Señora, ¿cuánto le debo por las tortillas?", en: "Ma'am, how much do I owe you for the tortillas?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-marcar": {
    definitionEs: "Llamar a alguien por teléfono.",
    examples: [
      { es: "Márcame mañana, por favor.", en: "Call me tomorrow, please." },
      { es: "Voy a marcar a la farmacia.", en: "I'm going to call the pharmacy." },
    ],
    collocations: [{ es: "marcar un número", en: "to dial a number" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-doler": {
    definitionEs: "Causar una molestia fuerte en una parte del cuerpo.",
    examples: [
      { es: "Con esos zapatos te van a doler los pies.", en: "Your feet are going to hurt in those shoes." },
      { es: "Me duelen los pies de tanto caminar.", en: "My feet hurt from all the walking." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición corregida (lo que duele es la parte del cuerpo); ejemplo más variado. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-serio": {
    definitionEs: "Que no se ríe mucho y habla con calma.",
    examples: [
      { es: "Mi jefe es muy serio.", en: "My boss is very serious." },
      { es: "Mi papá es serio, pero muy amable.", en: "My dad is serious, but very kind." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-platicador": {
    definitionEs: "Que habla mucho con todos.",
    examples: [
      { es: "Mi abuela es muy platicadora.", en: "My grandma is really chatty." },
      { es: "Memo es platicador y simpático.", en: "Memo is chatty and likable." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-timido": {
    definitionEs: "Que siente vergüenza al hablar con otras personas.",
    examples: [
      { es: "Mi hijo es tímido con la gente nueva.", en: "My son is shy around new people." },
      { es: "Soy un poco tímido en las fiestas.", en: "I'm a little shy at parties." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-trabajador": {
    definitionEs: "Que hace sus tareas con mucho esfuerzo y constancia.",
    examples: [
      { es: "Mi mamá es muy trabajadora.", en: "My mom is very hard-working." },
      { es: "Es un estudiante trabajador y serio.", en: "He's a hard-working, serious student." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-puesto": {
    definitionEs: "Lugar o cargo que ocupa una persona en una empresa.",
    examples: [
      { es: "Busco un puesto de mesero.", en: "I'm looking for a job as a waiter." },
      { es: "Ximena tiene un puesto nuevo.", en: "Ximena has a new position." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-informe": {
    definitionEs: "Documento que explica los datos o resultados de algo.",
    examples: [
      { es: "Tengo que escribir un informe para el lunes.", en: "I have to write a report for Monday." },
      { es: "El informe está en tu correo.", en: "The report is in your inbox." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
