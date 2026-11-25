// Part 1 of the Pre-A1 and A1 enrichment (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_1: Record<string, LevelEnrichment> = {
  // Saludos ------------------------------------------------------------------
  "saludos-buenos-dias": {
    definitionEs: "Se dice para saludar en la mañana.",
    examples: [
      { es: "Buenos días, maestra Lupita.", en: "Good morning, Ms. Lupita.", context: "En la escuela." },
      { es: "¡Buenos días, mamá! ¿Hay café?", en: "Morning, Mom! Is there any coffee?", context: "En casa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-buenas-tardes": {
    definitionEs: "Se dice para saludar después de mediodía y antes de la noche.",
    examples: [
      { es: "Buenas tardes, don Pepe.", en: "Good afternoon, Don Pepe.", context: "En la calle." },
      { es: "Buenas tardes, ¿está el doctor?", en: "Good afternoon, is the doctor in?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-buenas-noches": {
    definitionEs: "Se dice para saludar o despedirse cuando ya está oscuro.",
    examples: [
      { es: "Buenas noches, Memo. Descansa.", en: "Good night, Memo. Sleep well.", context: "En casa." },
      { es: "Buenas noches, ¿tienen habitación?", en: "Good evening, do you have a room?", context: "En un hotel." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-como-estas": {
    definitionEs: "Sirve para saludar a un amigo y preguntar por su ánimo.",
    examples: [
      { es: "Hola, Ximena, ¿cómo estás?", en: "Hi, Ximena, how are you?" },
      { es: "¿Cómo estás, abuelita? ¿Bien?", en: "How are you, Grandma? Doing okay?", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-como-te-llamas": {
    definitionEs: "Sirve para preguntar el nombre a alguien de tu edad o a un niño.",
    examples: [
      { es: "Me llamo Memo. ¿Cómo te llamas?", en: "I'm Memo. What's your name?", context: "En la escuela." },
      { es: "Hola, vecina, ¿cómo te llamas?", en: "Hi, neighbor, what's your name?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-mucho-gusto": {
    definitionEs: "Se dice al conocer a una persona por primera vez.",
    examples: [
      { es: "Mucho gusto, soy Lupita.", en: "Nice to meet you, I'm Lupita." },
      { es: "Memo, mucho gusto. Pásale.", en: "Memo, nice to meet you. Come on in.", context: "En casa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-por-favor": {
    definitionEs: "Sirve para pedir algo con cortesía.",
    examples: [
      { es: "Dos tacos, por favor.", en: "Two tacos, please.", context: "En la taquería." },
      { es: "Por favor, cierra la puerta.", en: "Please close the door.", context: "En casa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-gracias": {
    definitionEs: "Se dice cuando alguien te ayuda o te da algo.",
    examples: [
      { es: "Gracias, don Pepe.", en: "Thanks, Don Pepe.", context: "En la tienda." },
      { es: "¡Gracias por el regalo, tía!", en: "Thanks for the present, Auntie!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-de-nada": {
    definitionEs: "Respuesta amable cuando alguien te agradece algo.",
    examples: [
      { es: "—¡Gracias por el café! —De nada.", en: "—Thanks for the coffee! —You're welcome." },
      { es: "De nada, para eso estamos.", en: "Don't mention it, that's what we're here for." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-perdon": {
    definitionEs: "Sirve para disculparse o pedir paso entre la gente.",
    examples: [
      { es: "Perdón, llego tarde.", en: "Sorry I'm late.", context: "En el trabajo." },
      { es: "Perdón, ¿me repites tu nombre?", en: "Sorry, can you tell me your name again?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-hasta-luego": {
    definitionEs: "Se dice al despedirse de alguien que vas a ver otra vez.",
    examples: [
      { es: "Hasta luego, señora Ruiz.", en: "See you later, Mrs. Ruiz." },
      { es: "¡Hasta luego, Memo! Te llamo.", en: "See you later, Memo! I'll call you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-muy-bien-y-tu": {
    definitionEs: "Respuesta a «¿cómo estás?» para decir que estás contento y devolver la pregunta.",
    examples: [
      { es: "Muy bien, ¿y tú, Lupita?", en: "Really good, and you, Lupita?" },
      { es: "Muy bien, gracias, ¿y tú? ¿Qué tal el trabajo?", en: "Very well, thanks, and you? How's work?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más exacta; ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-de-donde-eres": {
    definitionEs: "Sirve para preguntarle a alguien su país o ciudad de origen.",
    examples: [
      { es: "¿De dónde eres? ¿De Oaxaca?", en: "Where are you from? Oaxaca?" },
      { es: "Tu acento es muy bonito. ¿De dónde eres?", en: "Your accent is really nice. Where are you from?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-cuantos-anos": {
    definitionEs: "Sirve para preguntar la edad a un amigo o a un niño.",
    examples: [
      { es: "¿Cuántos años tienes, Ximena? ¿Seis?", en: "How old are you, Ximena? Six?" },
      { es: "Oye, ¿cuántos años tienes? Pareces muy joven.", en: "Hey, how old are you? You look really young." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-adios": {
    definitionEs: "Se dice al despedirse, a veces por mucho tiempo.",
    examples: [
      { es: "Adiós, abuela. ¡Buen viaje!", en: "Bye, Grandma. Have a good trip!" },
      { es: "Adiós, señor. Gracias.", en: "Goodbye, sir. Thank you.", context: "En la tienda." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-nos-vemos": {
    definitionEs: "Despedida diaria en México, entre amigos, compañeros y vecinos.",
    examples: [
      { es: "Nos vemos mañana en la escuela.", en: "See you tomorrow at school." },
      { es: "¡Nos vemos el sábado, Memo!", en: "See you Saturday, Memo!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "saludos-hasta-manana": {
    definitionEs: "Se dice al despedirse de alguien que vas a encontrar al día siguiente.",
    examples: [
      { es: "Hasta mañana, maestra.", en: "See you tomorrow, Miss.", context: "En la escuela." },
      { es: "Me voy a dormir. ¡Hasta mañana!", en: "I'm off to bed. See you tomorrow!", context: "En casa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Comida -------------------------------------------------------------------
  "comida-desayuno": {
    definitionEs: "Primera comida del día, en la mañana.",
    examples: [
      { es: "Mi desayuno favorito son los chilaquiles.", en: "My favorite breakfast is chilaquiles." },
      { es: "¿Qué quieres de desayuno, mi amor?", en: "What do you want for breakfast, honey?", context: "En casa." },
    ],
    collocations: [{ es: "hacer el desayuno", en: "to make breakfast" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-cena": {
    definitionEs: "Comida ligera de la noche.",
    examples: [
      { es: "La cena es a las nueve.", en: "Dinner is at nine." },
      { es: "Esta noche voy a hacer la cena.", en: "I'm going to make dinner tonight.", context: "En casa." },
    ],
    collocations: [
      { es: "hacer la cena", en: "to make dinner" },
      { es: "la cena de Navidad", en: "Christmas dinner" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-pan": {
    definitionEs: "Alimento de harina, agua y sal, cocido en el horno.",
    examples: [
      { es: "Compro pan en la esquina.", en: "I buy bread at the shop on the corner." },
      { es: "¿Quieres pan dulce con tu café?", en: "Do you want some pan dulce with your coffee?", context: "En casa." },
    ],
    collocations: [
      { es: "pan dulce", en: "Mexican sweet bread" },
      { es: "pan de caja", en: "sliced bread" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-manzana": {
    definitionEs: "Fruta redonda, roja, verde o amarilla, que cruje al morderla.",
    examples: [
      { es: "Una manzana roja, por favor.", en: "A red apple, please.", context: "En el mercado." },
      { es: "Hay manzanas en el refri.", en: "There are apples in the fridge." },
    ],
    collocations: [{ es: "un kilo de manzanas", en: "a kilo of apples" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-agua": {
    definitionEs: "Líquido sin color ni sabor que bebemos todos los días.",
    examples: [
      { es: "¿Me das agua, mamá?", en: "Can I have some water, Mom?" },
      { es: "Llevo agua a la escuela.", en: "I take water to school." },
    ],
    collocations: [
      { es: "un vaso de agua", en: "a glass of water" },
      { es: "agua natural", en: "plain water" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-cuenta": {
    definitionEs: "Papel con el total que hay que pagar en un restaurante.",
    examples: [
      { es: "¿Nos trae la cuenta, por favor?", en: "Could you bring us the check, please?", context: "En el restaurante." },
      { es: "Hoy yo pago la cuenta.", en: "I'm paying the bill today." },
    ],
    collocations: [
      { es: "pedir la cuenta", en: "to ask for the check" },
      { es: "pagar la cuenta", en: "to pay the bill" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-comida": {
    definitionEs: "Alimentos en general; en México, también el alimento principal, en la tarde.",
    examples: [
      { es: "La comida es a las tres en casa de mi abuela.", en: "Lunch is at three at my grandma's." },
      { es: "¿Te gusta la comida mexicana?", en: "Do you like Mexican food?" },
    ],
    collocations: [
      { es: "la comida corrida", en: "set-menu lunch" },
      { es: "hacer la comida", en: "to make lunch" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "comida-mole": {
    definitionEs: "Salsa espesa de chiles, especias y a veces chocolate, típica de México.",
    examples: [
      { es: "Mi abuela hace mole para las fiestas.", en: "My grandma makes mole for celebrations." },
      { es: "¿El mole de aquí pica mucho?", en: "Is the mole here very spicy?", context: "En la fonda." },
    ],
    collocations: [
      { es: "mole poblano", en: "mole poblano (from Puebla)" },
      { es: "enchiladas de mole", en: "enchiladas in mole sauce" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-aguacate": {
    definitionEs: "Fruta verde por fuera, de pulpa suave y cremosa, con un hueso grande.",
    examples: [
      { es: "¿A cómo está el aguacate?", en: "How much are the avocados?", context: "En el mercado." },
      { es: "Quiero un aguacate maduro.", en: "I want a ripe avocado." },
    ],
    collocations: [{ es: "un kilo de aguacate", en: "a kilo of avocados" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-cebolla": {
    definitionEs: "Verdura redonda de sabor fuerte que hace llorar al cortarla.",
    examples: [
      { es: "No me gusta la cebolla cruda.", en: "I don't like raw onion." },
      { es: "Necesito una cebolla para la salsa.", en: "I need an onion for the salsa.", context: "En la cocina." },
    ],
    collocations: [
      { es: "picar la cebolla", en: "to chop the onion" },
      { es: "cebolla morada", en: "red onion" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-cilantro": {
    definitionEs: "Hierba verde de olor fuerte que se pone en tacos y salsas.",
    examples: [
      { es: "La salsa verde lleva mucho cilantro.", en: "Green salsa has lots of cilantro." },
      { es: "¿Me da un manojo de cilantro?", en: "Can I have a bunch of cilantro?", context: "En el mercado." },
    ],
    collocations: [{ es: "un manojo de cilantro", en: "a bunch of cilantro" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "comida-limon": {
    definitionEs: "Fruta pequeña, verde y ácida; en México se le pone a casi todo.",
    examples: [
      { es: "Tacos con limón, por favor.", en: "Tacos with lime, please.", context: "En la taquería." },
      { es: "Hay limones en la cocina.", en: "There are limes in the kitchen." },
    ],
    collocations: [{ es: "agua de limón", en: "limeade" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Gente --------------------------------------------------------------------
  "gente-hermana": {
    definitionEs: "Mujer que tiene los mismos padres que otra persona.",
    examples: [
      { es: "Mi hermana vive en Puebla.", en: "My sister lives in Puebla." },
      { es: "Tengo dos hermanas mayores.", en: "I have two older sisters." },
    ],
    collocations: [
      { es: "hermana mayor", en: "older sister" },
      { es: "hermana menor", en: "younger sister" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-hermano": {
    definitionEs: "Hombre que tiene los mismos padres que otra persona.",
    examples: [
      { es: "Mi hermano trabaja de mesero.", en: "My brother works as a waiter." },
      { es: "Mi hermano mayor se llama Memo.", en: "My older brother's name is Memo." },
    ],
    collocations: [
      { es: "hermano mayor", en: "older brother" },
      { es: "hermano menor", en: "younger brother" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-hija": {
    definitionEs: "Mujer o niña, vista en relación con su papá o su mamá.",
    examples: [
      { es: "Mi hija tiene cinco años.", en: "My daughter is five." },
      { es: "La hija de Lupita es maestra.", en: "Lupita's daughter is a teacher." },
    ],
    collocations: [{ es: "hija única", en: "only child (daughter)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-hijo": {
    definitionEs: "Hombre o niño, visto en relación con su papá o su mamá.",
    examples: [
      { es: "Mi hijo come mucho.", en: "My son eats a lot." },
      { es: "Don Pepe tiene tres hijos.", en: "Don Pepe has three children." },
    ],
    collocations: [{ es: "hijo único", en: "only child (son)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-amigo": {
    definitionEs: "Persona a la que quieres y con la que te gusta pasar tiempo.",
    examples: [
      { es: "Memo es mi mejor amigo.", en: "Memo is my best friend." },
      { es: "Hoy voy a casa de una amiga.", en: "Today I'm going to a friend's house." },
    ],
    collocations: [
      { es: "mejor amigo", en: "best friend" },
      { es: "hacer amigos", en: "to make friends" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-pareja": {
    definitionEs: "Persona con la que tienes una relación de amor; también, dos personas juntas.",
    examples: [
      { es: "Mi pareja es de Guadalajara.", en: "My partner is from Guadalajara." },
      { es: "Ellos son una pareja muy bonita.", en: "They're a lovely couple." },
    ],
    collocations: [{ es: "tener pareja", en: "to have a partner" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-nino": {
    definitionEs: "Persona de pocos años, que todavía no es joven ni adulta.",
    examples: [
      { es: "El niño tiene hambre.", en: "The boy is hungry." },
      { es: "Hay muchos niños en el parque.", en: "There are lots of kids in the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-jefe": {
    definitionEs: "Persona que manda en un trabajo; entre amigos, también el papá o la mamá.",
    examples: [
      { es: "Mi jefe es muy amable.", en: "My boss is really nice.", context: "En el trabajo." },
      { es: "Hoy como con mis jefes.", en: "I'm having lunch with my folks today.", context: "Entre amigos." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-maestro": {
    definitionEs: "Persona que enseña en una escuela.",
    examples: [
      { es: "La maestra de inglés es de Oaxaca.", en: "The English teacher is from Oaxaca." },
      { es: "Mi papá es maestro de primaria.", en: "My dad is an elementary school teacher." },
    ],
    collocations: [{ es: "maestro de primaria", en: "elementary school teacher" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-estudiante": {
    definitionEs: "Persona que va a la escuela o a la universidad para aprender.",
    examples: [
      { es: "Ximena es estudiante de música.", en: "Ximena is a music student." },
      { es: "Hay treinta estudiantes en mi clase.", en: "There are thirty students in my class." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Colores ------------------------------------------------------------------
  "colores-rojo": {
    definitionEs: "Del color de la sangre o del jitomate maduro.",
    examples: [
      { es: "¿Tienes una pluma roja?", en: "Do you have a red pen?", context: "En la escuela." },
      { es: "Quiero el vestido rojo.", en: "I want the red dress.", context: "En la tienda." },
    ],
    collocations: [{ es: "salsa roja", en: "red salsa" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "colores-azul": {
    definitionEs: "Del color del cielo en un día sin nubes.",
    examples: [
      { es: "Mi playera es azul.", en: "My T-shirt is blue." },
      { es: "El camión azul va al centro.", en: "The blue bus goes downtown.", context: "En la calle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-verde": {
    definitionEs: "Del color de las hojas de los árboles y del pasto.",
    examples: [
      { es: "Me gusta la salsa verde.", en: "I like green salsa." },
      { es: "La puerta de mi casa es verde.", en: "My front door is green." },
    ],
    collocations: [{ es: "salsa verde", en: "green salsa" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-amarillo": {
    definitionEs: "Del color del sol o del plátano maduro.",
    examples: [
      { es: "Mi cuarto es amarillo.", en: "My room is yellow." },
      { es: "Compro unas flores amarillas.", en: "I'm buying some yellow flowers.", context: "En el mercado." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-naranja": {
    definitionEs: "Del color entre el rojo y el amarillo, como la mandarina.",
    examples: [
      { es: "Mi mochila es naranja.", en: "My backpack is orange." },
      { es: "Me gusta la playera naranja.", en: "I like the orange T-shirt.", context: "En la tienda." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-blanco": {
    definitionEs: "Del color de la nieve o de las nubes.",
    examples: [
      { es: "Mi celular es blanco.", en: "My phone is white." },
      { es: "Quiero arroz blanco, por favor.", en: "I'd like white rice, please.", context: "En la fonda." },
    ],
    collocations: [{ es: "arroz blanco", en: "white rice" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-negro": {
    definitionEs: "Del color de la noche sin luz.",
    examples: [
      { es: "Tengo un gato negro.", en: "I have a black cat." },
      { es: "Busco unos zapatos negros.", en: "I'm looking for some black shoes.", context: "En la tienda." },
    ],
    collocations: [{ es: "frijoles negros", en: "black beans" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-gris": {
    definitionEs: "Del color entre el blanco y el negro, como un cielo de lluvia.",
    examples: [
      { es: "El carro gris es de Memo.", en: "The grey car is Memo's." },
      { es: "Me pongo la chamarra gris.", en: "I'm putting on the grey jacket." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-rosa": {
    definitionEs: "Del color rojo muy claro, mezclado con blanco.",
    examples: [
      { es: "La casa rosa es de mi tía.", en: "The pink house is my aunt's." },
      { es: "Mi hija quiere una mochila rosa.", en: "My daughter wants a pink backpack." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "colores-morado": {
    definitionEs: "Del color de la uva oscura o de las jacarandas.",
    examples: [
      { es: "Me gusta el color morado.", en: "I like the color purple." },
      { es: "Lupita tiene un vestido morado.", en: "Lupita has a purple dress." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Descripciones ------------------------------------------------------------
  "descripciones-grande": {
    definitionEs: "Que tiene mucho tamaño, más de lo normal.",
    examples: [
      { es: "Mi casa es muy grande.", en: "My house is really big." },
      { es: "Un refresco grande, por favor.", en: "A large soda, please.", context: "En la taquería." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-pequeno": {
    definitionEs: "Que tiene poco tamaño, menos de lo normal.",
    examples: [
      { es: "El perro es pequeño.", en: "The dog is small." },
      { es: "Mi departamento es pequeño pero bonito.", en: "My apartment is small but nice." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-bueno": {
    definitionEs: "Que está bien hecho, es útil o es agradable.",
    examples: [
      { es: "Este pan está muy bueno.", en: "This bread is really good." },
      { es: "La película es muy buena.", en: "The movie is really good." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-malo": {
    definitionEs: "Que no está bien, hace daño o no sirve.",
    examples: [
      { es: "El café de aquí es malo.", en: "The coffee here is bad." },
      { es: "La señal aquí es muy mala.", en: "The signal here is really bad." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-nuevo": {
    definitionEs: "Que tiene poco tiempo o que se usa por primera vez.",
    examples: [
      { es: "Tengo un celular nuevo.", en: "I have a new phone." },
      { es: "Es mi maestra nueva.", en: "She's my new teacher.", context: "En la escuela." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-viejo": {
    definitionEs: "Que tiene muchos años o mucho tiempo de uso.",
    examples: [
      { es: "Mi carro ya es viejo.", en: "My car is old now." },
      { es: "Me pongo unos tenis viejos para correr.", en: "I put on some old sneakers to go running." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-primero": {
    definitionEs: "Que va antes de todos los demás en un orden.",
    examples: [
      { es: "Hoy es mi primer día de trabajo.", en: "Today is my first day at work." },
      { es: "La primera clase es a las ocho.", en: "The first class is at eight." },
    ],
    collocations: [
      { es: "el primer día", en: "the first day" },
      { es: "la primera vez", en: "the first time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Preguntas y pronombres ---------------------------------------------------
  "preguntas-que": {
    definitionEs: "Palabra para preguntar por una cosa o una acción.",
    examples: [
      { es: "¿Qué quieres de comer?", en: "What do you want to eat?" },
      { es: "¿Qué es eso, mamá?", en: "What's that, Mom?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo que repetía el de otra tarjeta, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-quien": {
    definitionEs: "Palabra para preguntar por una persona.",
    examples: [
      { es: "¿Quién es tu maestra?", en: "Who's your teacher?" },
      { es: "¿Quién tiene mi celular?", en: "Who has my phone?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-donde": {
    definitionEs: "Palabra para preguntar por un lugar.",
    examples: [
      { es: "¿Dónde vives, Memo?", en: "Where do you live, Memo?" },
      { es: "¿Dónde hay un cajero?", en: "Where's there an ATM?", context: "En la calle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-cuando": {
    definitionEs: "Palabra para preguntar por el momento o la fecha.",
    examples: [
      { es: "¿Cuándo es tu cumpleaños?", en: "When's your birthday?" },
      { es: "¿Cuándo vamos al mercado?", en: "When are we going to the market?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-como": {
    definitionEs: "Palabra para preguntar de qué manera se hace o está algo.",
    examples: [
      { es: "¿Cómo se dice «window» en español?", en: "How do you say \"window\" in Spanish?", context: "En la clase." },
      { es: "¿Cómo vas al trabajo?", en: "How do you get to work?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-cual": {
    definitionEs: "Palabra para preguntar por una cosa entre varias, o por un dato.",
    examples: [
      { es: "¿Cuál es tu color favorito?", en: "What's your favorite color?" },
      { es: "¿Cuál quieres, la roja o la azul?", en: "Which one do you want, the red one or the blue one?", context: "En la tienda." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-por-que": {
    definitionEs: "Palabras para preguntar la razón o la causa de algo.",
    examples: [
      { es: "¿Por qué hay tanto tráfico hoy?", en: "Why is there so much traffic today?" },
      { es: "¿Por qué no vienes a la fiesta?", en: "Why aren't you coming to the party?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo que repetía el de otra tarjeta, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-cuanto": {
    definitionEs: "Palabra para preguntar por una cantidad o un precio.",
    examples: [
      { es: "¿Cuánto es, señora?", en: "How much is it, ma'am?", context: "En el mercado." },
      { es: "¿Cuánto cuesta el boleto?", en: "How much is the ticket?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-yo": {
    definitionEs: "Palabra que usa la persona que habla para nombrarse a sí misma.",
    examples: [
      { es: "Yo soy Memo, el hermano de Ximena.", en: "I'm Memo, Ximena's brother." },
      { es: "Yo hago la tarea con mi hermano.", en: "I do my homework with my brother." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-tu": {
    definitionEs: "Palabra para hablarle con confianza a un amigo, a la familia o a un niño.",
    examples: [
      { es: "Tú eres el nuevo, ¿verdad?", en: "You're the new guy, right?", context: "En el trabajo." },
      { es: "¿Tú quieres ir al cine?", en: "Do you want to go to the movies?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-usted": {
    definitionEs: "Palabra de respeto para hablarle a una persona mayor, desconocida o del trabajo.",
    examples: [
      { es: "¿Usted habla inglés, señor?", en: "Do you speak English, sir?" },
      { es: "Pase usted, por favor.", en: "After you, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-el-ella": {
    definitionEs: "Palabras para hablar de otro hombre o de otra mujer.",
    examples: [
      { es: "Él es mi papá.", en: "He's my dad." },
      { es: "Ella trabaja en un hospital.", en: "She works at a hospital." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-nosotros": {
    definitionEs: "Palabra para hablar de un grupo que incluye a quien habla.",
    examples: [
      { es: "Nosotros vivimos en la colonia Roma.", en: "We live in the Roma neighborhood." },
      { es: "¿Nosotros pagamos la cuenta?", en: "Are we paying the bill?", context: "En el restaurante." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-ustedes": {
    definitionEs: "Palabra para hablarle a dos o más personas, con o sin confianza.",
    examples: [
      { es: "¿Ustedes son hermanos?", en: "Are you two brothers?" },
      { es: "¿De dónde son ustedes?", en: "Where are you all from?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-ellos": {
    definitionEs: "Palabras para hablar de un grupo de otras personas.",
    examples: [
      { es: "Ellas son mis primas.", en: "They're my cousins." },
      { es: "Ellos van a la escuela en camión.", en: "They go to school by bus." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-este": {
    definitionEs: "Palabras para señalar algo cercano a quien habla.",
    examples: [
      { es: "Esta piña no está madura.", en: "This pineapple isn't ripe.", context: "En el tianguis." },
      { es: "Me gusta este departamento.", en: "I like this apartment." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-su": {
    definitionEs: "Palabra para decir de quién es algo: de él, de ella, de ellos o de usted.",
    examples: [
      { es: "Señora, ¿es su bolsa?", en: "Ma'am, is this your bag?" },
      { es: "Memo vive con su mamá.", en: "Memo lives with his mom." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "preguntas-nuestro": {
    definitionEs: "Palabra para decir que algo es de un grupo que incluye a quien habla.",
    examples: [
      { es: "Nuestra casa está cerca del mercado.", en: "Our house is near the market." },
      { es: "Ellos son nuestros vecinos.", en: "They're our neighbors." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Animales -----------------------------------------------------------------
  "animales-perro": {
    definitionEs: "Animal de cuatro patas que ladra y cuida la casa.",
    examples: [
      { es: "Mi perro se llama Chocolate.", en: "My dog's name is Chocolate." },
      { es: "Hay un perro en la calle.", en: "There's a dog in the street." },
    ],
    collocations: [{ es: "sacar a pasear al perro", en: "to walk the dog" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "animales-gato": {
    definitionEs: "Animal pequeño de cuatro patas que maúlla y caza ratones.",
    examples: [
      { es: "Tengo un gato gris.", en: "I have a grey cat." },
      { es: "El gato come en la cocina.", en: "The cat eats in the kitchen." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "animales-mascota": {
    definitionEs: "Animal que vive con una familia y recibe su cariño.",
    examples: [
      { es: "Mi mascota es un perro chiquito.", en: "My pet is a little dog." },
      { es: "En este edificio no aceptan mascotas.", en: "This building doesn't allow pets." },
    ],
    collocations: [{ es: "tener mascota", en: "to have a pet" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "animales-vaca": {
    definitionEs: "Animal grande de rancho, con cuernos, que come pasto.",
    examples: [
      { es: "La vaca come en el campo.", en: "The cow is grazing in the field." },
      { es: "Hay vacas en el rancho.", en: "There are cows on the ranch." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "animales-caballo": {
    definitionEs: "Animal grande de cuatro patas en el que se puede montar.",
    examples: [
      { es: "El caballo es blanco.", en: "The horse is white." },
      { es: "Me gusta montar a caballo.", en: "I like horseback riding." },
    ],
    collocations: [{ es: "montar a caballo", en: "to ride a horse" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "animales-pajaro": {
    definitionEs: "Animal con plumas y alas que casi siempre vuela.",
    examples: [
      { es: "Hay un pájaro en la ventana.", en: "There's a bird at the window." },
      { es: "Mi abuela tiene dos pájaros en una jaula.", en: "My grandma has two birds in a cage." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más claramente literal. Pendiente de validación lingüística especializada [V]." },
  },
  "animales-pez": {
    definitionEs: "Animal que vive y nada en el agua.",
    examples: [
      { es: "Mi hijo tiene un pez.", en: "My son has a fish." },
      { es: "Hay un pez rojo en la pecera.", en: "There's a red fish in the fish tank." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },

  // Mercado ------------------------------------------------------------------
  "mercado-platano": {
    definitionEs: "Fruta larga y amarilla, dulce y suave por dentro.",
    examples: [
      { es: "Me como un plátano en la mañana.", en: "I eat a banana in the morning." },
      { es: "¿A cómo están los plátanos?", en: "How much are the bananas?", context: "En el mercado." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-pina": {
    definitionEs: "Fruta grande, amarilla por dentro, con hojas duras arriba.",
    examples: [
      { es: "Quiero un agua de piña, por favor.", en: "I'd like a pineapple agua fresca, please." },
      { es: "Esta piña está muy dulce.", en: "This pineapple is really sweet.", context: "En el mercado." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-papa": {
    definitionEs: "Verdura redonda que crece bajo la tierra; se come frita o cocida.",
    examples: [
      { es: "Quiero papas fritas con mi hamburguesa.", en: "I want fries with my burger." },
      { es: "Necesito un kilo de papa para la sopa.", en: "I need a kilo of potatoes for the soup." },
    ],
    collocations: [{ es: "papas fritas", en: "French fries" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-elote": {
    definitionEs: "Mazorca de maíz tierno que se come cocida o asada.",
    examples: [
      { es: "En la esquina venden elotes.", en: "They sell corn on the cob on the corner." },
      { es: "¿Quieres un elote con limón?", en: "Do you want an elote with lime?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-chile": {
    definitionEs: "Fruto verde o rojo que da sabor picante a la comida.",
    examples: [
      { es: "La salsa tiene mucho chile.", en: "The salsa has a lot of chili in it." },
      { es: "Compro chiles verdes en el mercado.", en: "I buy green chilies at the market." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-frijol": {
    definitionEs: "Semilla pequeña, negra o café, que se come cocida con caldo.",
    examples: [
      { es: "Hoy hay arroz con frijoles.", en: "Today there's rice and beans." },
      { es: "Un taco de frijol, por favor.", en: "A bean taco, please.", context: "En la fonda." },
    ],
    collocations: [
      { es: "frijoles de olla", en: "pot beans (whole beans in broth)" },
      { es: "frijoles refritos", en: "refried beans" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-jugo": {
    definitionEs: "Bebida que sale al exprimir frutas o verduras.",
    examples: [
      { es: "Un jugo de naranja, por favor.", en: "An orange juice, please." },
      { es: "Mi hijo toma jugo en el desayuno.", en: "My son drinks juice at breakfast." },
    ],
    collocations: [{ es: "jugo de naranja", en: "orange juice" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-agua-fresca": {
    definitionEs: "Bebida fría y dulce de fruta, flor o arroz, como la horchata.",
    examples: [
      { es: "Hay agua fresca de jamaica.", en: "There's hibiscus agua fresca.", context: "En la fonda." },
      { es: "Quiero un agua fresca de horchata.", en: "I'd like a horchata." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mercado-leche": {
    definitionEs: "Bebida blanca que dan las vacas; se usa en el café o el cereal.",
    examples: [
      { es: "Compro leche en la tienda.", en: "I buy milk at the store." },
      { es: "Mi hijo toma leche con chocolate.", en: "My son drinks chocolate milk." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Frases -------------------------------------------------------------------
  "frases-quiero-quiero-aprender-espanol": {
    definitionEs: "Sirve para decir que deseas estudiar este idioma.",
    examples: [
      { es: "Quiero aprender español para viajar a Oaxaca.", en: "I want to learn Spanish so I can travel to Oaxaca." },
      { es: "Hola, me llamo Ana. Quiero aprender español.", en: "Hi, I'm Ana. I want to learn Spanish.", context: "En la clase." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-puedo-puedes-puedo-pasar": {
    definitionEs: "Sirve para pedir permiso antes de entrar a un lugar.",
    examples: [
      { es: "Buenas tardes, maestra. ¿Puedo pasar?", en: "Good afternoon, Miss. May I come in?", context: "En la escuela." },
      { es: "—¿Puedo pasar? —Sí, pásale.", en: "—Can I come in? —Sure, come on in.", context: "En casa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-puedo-puedes-me-puede-ayudar-con-esto": {
    definitionEs: "Sirve para pedir apoyo con cortesía a alguien que tratas de usted.",
    examples: [
      { es: "Disculpe, ¿me puede ayudar con esto?", en: "Excuse me, could you help me with this?" },
      { es: "Señor, ¿me puede ayudar con esto? Pesa mucho.", en: "Sir, could you help me with this? It's really heavy." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-puedo-puedes-me-puede-decir-donde-esta-el-metro": {
    definitionEs: "Sirve para preguntar con cortesía por la estación del tren de la ciudad.",
    examples: [
      { es: "Perdón, ¿me puede decir dónde está el metro?", en: "Excuse me, can you tell me where the subway is?" },
      { es: "Joven, ¿me puede decir dónde está el metro?", en: "Young man, could you tell me where the subway is?", context: "En la calle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-donde-esta-esta-a-dos-cuadras": {
    definitionEs: "Sirve para decir que un lugar queda cerca, a corta distancia caminando.",
    examples: [
      { es: "La farmacia está a dos cuadras.", en: "The pharmacy is two blocks away." },
      { es: "¿El mercado? Está a dos cuadras.", en: "The market? It's two blocks away." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-donde-esta-esta-en-la-esquina": {
    definitionEs: "Sirve para decir que un lugar queda donde se juntan dos calles.",
    examples: [
      { es: "La tiendita está en la esquina.", en: "The little shop is on the corner." },
      { es: "¿El banco? Está en la esquina, a la derecha.", en: "The bank? It's on the corner, on the right." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-pedir-en-un-restaurante-sin-chile-por-favor": {
    definitionEs: "Sirve para pedir tu comida sin nada picante.",
    examples: [
      { es: "Unos tacos de pollo. Sin chile, por favor.", en: "Some chicken tacos. No chili, please.", context: "En la taquería." },
      { es: "Para el niño, sin chile, por favor.", en: "For the boy, no chili, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-de-compras-tiene-algo-para-el-dolor-de-cabeza": {
    definitionEs: "Sirve para pedir una medicina en la farmacia.",
    examples: [
      { es: "Buenas tardes, ¿tiene algo para el dolor de cabeza?", en: "Good afternoon, do you have anything for a headache?" },
      { es: "Joven, ¿tiene algo para el dolor de cabeza?", en: "Excuse me, do you have something for a headache?", context: "En la farmacia." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-preguntas-para-conocer-a-alguien-cual-es-tu-numero-de-telefono": {
    definitionEs: "Sirve para pedirle a un amigo los dígitos para llamarle o escribirle.",
    examples: [
      { es: "Oye, Memo, ¿cuál es tu número de teléfono?", en: "Hey, Memo, what's your phone number?" },
      { es: "¿Cuál es tu número de teléfono? Te mando un mensaje.", en: "What's your phone number? I'll text you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-el-tiempo-y-el-clima-esta-nublado": {
    definitionEs: "Sirve para decir que el cielo está gris y no se ve el sol.",
    examples: [
      { es: "Está nublado. ¿Llevo paraguas?", en: "It's cloudy. Should I take an umbrella?" },
      { es: "Hoy está nublado en Puebla.", en: "It's cloudy in Puebla today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-por-telefono-y-mensajes-habla-laura": {
    definitionEs: "Sirve para decir quién llama, al empezar una llamada.",
    examples: [
      { es: "¿Bueno? Hola, Memo, habla Laura.", en: "Hello? Hi, Memo, it's Laura.", context: "Por teléfono." },
      { es: "Buenos días, habla Laura, la vecina del 3.", en: "Good morning, this is Laura, your neighbor from number 3.", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: saludos y estados ------------------------------------------------
  "basico-saludos-cuidate": {
    definitionEs: "Se dice al despedirse, para desearle a un amigo que esté bien.",
    examples: [
      { es: "Bueno, cuídate mucho, Memo.", en: "Okay, take good care of yourself, Memo." },
      { es: "¡Cuídate! Nos vemos el lunes.", en: "Take care! See you Monday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-saludos-que-te-vaya-bien": {
    definitionEs: "Se dice a alguien que se va, para desearle un buen día o viaje.",
    examples: [
      { es: "Adiós, Lupita. ¡Que te vaya bien!", en: "Bye, Lupita. Have a good one!" },
      { es: "¿Ya te vas? Que te vaya bien.", en: "Leaving already? Take care." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-como-esta": {
    definitionEs: "Sirve para saludar con respeto y preguntar por la salud de alguien.",
    examples: [
      { es: "Don Pepe, ¿cómo está?", en: "Don Pepe, how are you?", context: "En la calle." },
      { es: "Buenas tardes, doctora. ¿Cómo está?", en: "Good afternoon, Doctor. How are you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-como-estan": {
    definitionEs: "Sirve para saludar a un grupo y preguntar si todos se sienten bien.",
    examples: [
      { es: "Hola, chicos, ¿cómo están?", en: "Hi, guys, how's everyone doing?" },
      { es: "Buenos días, señores, ¿cómo están ustedes?", en: "Good morning, gentlemen, how are you all?", context: "En el trabajo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-bien": {
    definitionEs: "De forma correcta o agradable; sin problemas.",
    examples: [
      { es: "Mi abuela ya está bien.", en: "My grandma is fine now." },
      { es: "Tu hija habla muy bien inglés.", en: "Your daughter speaks English really well." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-y-tu": {
    definitionEs: "Sirve para devolverle la misma pregunta a un amigo.",
    examples: [
      { es: "Me gusta el café, ¿y tú?", en: "I like coffee, how about you?" },
      { es: "Estoy bien, gracias, ¿y tú?", en: "I'm fine, thanks, and you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-y-usted": {
    definitionEs: "Sirve para devolver la misma pregunta con respeto.",
    examples: [
      { es: "Muy bien, gracias, ¿y usted?", en: "Very well, thank you, and you?" },
      { es: "Yo soy de Guadalajara, ¿y usted?", en: "I'm from Guadalajara, and you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-mal": {
    definitionEs: "De forma incorrecta o desagradable; con problemas.",
    examples: [
      { es: "Hoy estoy mal, tengo gripa.", en: "I'm not doing well today, I have a cold." },
      { es: "Esta palabra está mal escrita.", en: "This word is spelled wrong.", context: "En la clase." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-contento-contenta": {
    definitionEs: "Que siente alegría o está satisfecho con algo.",
    examples: [
      { es: "Estoy muy contento con mi trabajo nuevo.", en: "I'm really happy with my new job." },
      { es: "Lupita está contenta porque es su cumpleaños.", en: "Lupita is happy because it's her birthday." },
    ],
    collocations: [{ es: "estar contento con algo", en: "to be happy with something" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-ocupado-ocupada": {
    definitionEs: "Que tiene mucho que hacer y no tiene tiempo libre.",
    examples: [
      { es: "Mi mamá está muy ocupada hoy.", en: "My mom is really busy today." },
      { es: "Perdón, el baño está ocupado.", en: "Sorry, the bathroom is occupied." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-enfermo-enferma": {
    definitionEs: "Que no tiene buena salud; que se siente mal del cuerpo.",
    examples: [
      { es: "Hoy no voy a trabajar; estoy enferma.", en: "I'm not going to work today; I'm sick." },
      { es: "Mi perro está enfermo y vamos al veterinario.", en: "My dog is sick and we're going to the vet." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-como-estas-aqui-nomas": {
    definitionEs: "Respuesta informal para decir que todo sigue igual, sin novedades.",
    examples: [
      { es: "—¿Qué haces? —Aquí nomás, en la casa.", en: "—What are you up to? —Not much, just at home." },
      { es: "—¿Cómo estás, Toño? —Aquí nomás, ¿y tú?", en: "—How's it going, Toño? —Same old, you?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: nombres y presentaciones -----------------------------------------
  "basico-nombres-y-presentaciones-como-se-llama": {
    definitionEs: "Sirve para preguntar con respeto el nombre de alguien.",
    examples: [
      { es: "Buenos días, señor. ¿Cómo se llama?", en: "Good morning, sir. What's your name?" },
      { es: "Y su hija, ¿cómo se llama?", en: "And your daughter, what's her name?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-me-llamo": {
    definitionEs: "Sirve para decir tu nombre al presentarte.",
    examples: [
      { es: "Me llamo Ximena. ¿Y tú?", en: "My name's Ximena. And you?" },
      { es: "Hola, me llamo Memo y soy de Puebla.", en: "Hi, I'm Memo and I'm from Puebla." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-mi-nombre-es": {
    definitionEs: "Sirve para presentarse de forma un poco más formal, por ejemplo al teléfono.",
    examples: [
      { es: "Mi nombre es Lupita Hernández.", en: "My name is Lupita Hernández." },
      { es: "¿Bueno? Sí, mi nombre es Carlos Ruiz.", en: "Hello? Yes, my name is Carlos Ruiz.", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-encantado-encantada": {
    definitionEs: "Se dice al conocer a alguien, para mostrar alegría por conocerlo.",
    examples: [
      { es: "Encantado, señora. Soy Memo.", en: "Pleased to meet you, ma'am. I'm Memo." },
      { es: "—Te presento a mi hermana. —Encantada.", en: "—This is my sister. —Pleased to meet you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-igualmente": {
    definitionEs: "Respuesta para devolver un saludo o un buen deseo: lo mismo para ti.",
    examples: [
      { es: "—Buen fin de semana. —Igualmente.", en: "—Have a good weekend. —You too." },
      { es: "—¡Feliz año! —¡Igualmente, Memo!", en: "—Happy New Year! —Same to you, Memo!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-el-gusto-es-mio": {
    definitionEs: "Respuesta amable a quien dice que le alegra conocerte.",
    examples: [
      { es: "Gracias, señora. El gusto es mío.", en: "Thank you, ma'am. The pleasure is mine." },
      { es: "—Mucho gusto, Lupita. —El gusto es mío, Memo.", en: "—Nice to meet you, Lupita. —The pleasure is mine, Memo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo en su contexto real (respuesta a «mucho gusto»). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-nombres-y-presentaciones-tengo-treinta-anos": {
    definitionEs: "Sirve para decir tu edad: tres décadas de vida.",
    examples: [
      { es: "Me llamo Laura y tengo treinta años.", en: "My name is Laura and I'm thirty." },
      { es: "Tengo treinta años y vivo en Oaxaca.", en: "I'm thirty and I live in Oaxaca." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: cortesía y respuestas --------------------------------------------
  "basico-palabras-de-cortesia-muchas-gracias": {
    definitionEs: "Sirve para mostrar gran aprecio por un favor, un regalo o un apoyo.",
    examples: [
      { es: "¡Muchas gracias, maestra!", en: "Thank you so much, Miss!", context: "En la escuela." },
      { es: "Muchas gracias por el café.", en: "Thanks so much for the coffee." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-de-cortesia-disculpe": {
    definitionEs: "Sirve para llamar la atención o pedir perdón con respeto.",
    examples: [
      { es: "Disculpe, ¿está libre esta silla?", en: "Excuse me, is this chair free?" },
      { es: "Disculpe, ¿tiene cambio de cien pesos?", en: "Excuse me, do you have change for a hundred pesos?", context: "En la tienda." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-de-cortesia-con-permiso": {
    definitionEs: "Se dice al pasar entre personas o al salir de un lugar.",
    examples: [
      { es: "Con permiso, voy al baño.", en: "Excuse me, I'm going to the restroom." },
      { es: "Con permiso, ¿puedo pasar?", en: "Excuse me, may I get through?", context: "En el camión." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-si": {
    definitionEs: "Palabra para responder que algo es cierto o que aceptas.",
    examples: [
      { es: "Sí, me gusta mucho el mole.", en: "Yes, I really like mole." },
      { es: "—¿Eres Memo? —Sí, soy yo.", en: "—Are you Memo? —Yes, that's me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-no": {
    definitionEs: "Palabra para negar o rechazar algo.",
    examples: [
      { es: "No, gracias, estoy bien.", en: "No, thanks, I'm fine." },
      { es: "No me gusta el café.", en: "I don't like coffee." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo repetido en otra entrada, cambiado. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-claro": {
    definitionEs: "Sirve para aceptar algo con gusto o decir que es obvio.",
    examples: [
      { es: "—¿Vienes a la fiesta? —¡Claro!", en: "—Are you coming to the party? —Of course!" },
      { es: "Claro, ahorita te ayudo.", en: "Sure, I'll help you in a sec." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-que-lastima": {
    definitionEs: "Sirve para mostrar pena cuando algo sale mal o no se puede.",
    examples: [
      { es: "¿Está cerrado? ¡Qué lástima!", en: "It's closed? What a shame!" },
      { es: "¡Qué lástima! Hoy no hay tamales.", en: "What a pity! There are no tamales today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-andale": {
    definitionEs: "Expresión mexicana para animar, apurar o decir que alguien tiene razón.",
    examples: [
      { es: "¡Ándale, vamos a llegar tarde!", en: "Come on, we're going to be late!" },
      { es: "—¿Así? —¡Ándale, así!", en: "—Like this? —That's it, just like that!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: palabras para preguntar ------------------------------------------
  "basico-palabras-para-preguntar-quienes": {
    definitionEs: "Palabra para preguntar por varias personas.",
    examples: [
      { es: "¿Quiénes son ellos?", en: "Who are they?" },
      { es: "¿Quiénes van al partido el sábado?", en: "Who's going to the game on Saturday?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-para-preguntar-adonde": {
    definitionEs: "Palabra para preguntar a qué lugar va alguien.",
    examples: [
      { es: "¿Adónde vas, Memo?", en: "Where are you going, Memo?" },
      { es: "¿Adónde vamos a comer hoy?", en: "Where are we going to eat today?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-para-preguntar-de-donde": {
    definitionEs: "Palabras para preguntar el lugar de origen de alguien o algo.",
    examples: [
      { es: "¿De dónde es usted, señora?", en: "Where are you from, ma'am?" },
      { es: "¿De dónde son estos aguacates?", en: "Where are these avocados from?", context: "En el mercado." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-para-preguntar-cuantos": {
    definitionEs: "Palabra para preguntar el número de cosas o personas.",
    examples: [
      { es: "¿Cuántos hermanos tienes?", en: "How many brothers and sisters do you have?" },
      { es: "¿Cuántos boletos quiere?", en: "How many tickets would you like?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-para-preguntar-a-que-hora": {
    definitionEs: "Sirve para preguntar el momento del día en que pasa algo.",
    examples: [
      { es: "¿A qué hora es la clase?", en: "What time is the class?" },
      { es: "¿A qué hora sale el camión a Puebla?", en: "What time does the bus to Puebla leave?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preguntas-utiles-puedo": {
    definitionEs: "Sirve para pedir permiso para hacer algo.",
    examples: [
      { es: "¿Puedo abrir la ventana?", en: "Can I open the window?" },
      { es: "Mamá, ¿puedo ir al parque?", en: "Mom, can I go to the park?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preguntas-utiles-quien-es": {
    definitionEs: "Sirve para saber qué persona toca la puerta o llama por teléfono.",
    examples: [
      { es: "¿Quién es? Ahorita abro.", en: "Who is it? I'll get the door.", context: "En casa." },
      { es: "¿Bueno? ¿Quién es?", en: "Hello? Who is this?", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado al sentido de la tarjeta (quién toca o llama). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preguntas-utiles-vamos": {
    definitionEs: "Sirve para invitar a alguien a salir o ir juntos ya.",
    examples: [
      { es: "Ya es tarde. ¿Vamos?", en: "It's late. Shall we go?" },
      { es: "Estoy listo, ¿vamos?", en: "I'm ready, shall we?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: frases salvavidas y sencillas ------------------------------------
  "basico-frases-salvavidas-no-entiendo": {
    definitionEs: "Sirve para decir que no comprendes lo que te dicen.",
    examples: [
      { es: "Perdón, no entiendo.", en: "Sorry, I don't understand." },
      { es: "No entiendo esta palabra.", en: "I don't understand this word.", context: "En la clase." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-salvavidas-mas-despacio-por-favor": {
    definitionEs: "Sirve para pedir a alguien que hable con menos velocidad.",
    examples: [
      { es: "Más despacio, por favor, no entiendo.", en: "Slower, please, I don't understand." },
      { es: "Memo, más despacio, por favor.", en: "Memo, slow down, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-salvavidas-ayuda": {
    definitionEs: "Se grita en una emergencia, cuando alguien está en peligro.",
    examples: [
      { es: "¡Ayuda! ¡Mi papá no respira!", en: "Help! My dad isn't breathing!" },
      { es: "¡Ayuda, por favor! Hay un incendio.", en: "Help, please! There's a fire." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-estoy-en-casa": {
    definitionEs: "Sirve para decir que te encuentras en tu hogar.",
    examples: [
      { es: "Hoy no salgo; estoy en casa.", en: "I'm not going out today; I'm at home." },
      { es: "Mamá, ya estoy en casa.", en: "Mom, I'm home now.", context: "Por mensaje." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-tengo-frio": {
    definitionEs: "Sirve para decir que tu cuerpo siente baja temperatura.",
    examples: [
      { es: "Tengo frío. ¿Me prestas tu chamarra?", en: "I'm cold. Can I borrow your jacket?" },
      { es: "Tengo frío en los pies.", en: "My feet are cold." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-tengo-calor": {
    definitionEs: "Sirve para decir que tu cuerpo siente alta temperatura.",
    examples: [
      { es: "Tengo calor, voy a abrir la ventana.", en: "I'm hot, I'm going to open the window." },
      { es: "Tengo calor. ¿Hay agua fría?", en: "I'm hot. Is there any cold water?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-quisiera": {
    definitionEs: "Forma muy amable de pedir algo en un restaurante o una tienda.",
    examples: [
      { es: "Quisiera dos boletos para Oaxaca.", en: "I'd like two tickets to Oaxaca.", context: "En la central de autobuses." },
      { es: "Quisiera ver el menú, por favor.", en: "I'd like to see the menu, please.", context: "En el restaurante." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Traducción corregida. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-me-encanta": {
    definitionEs: "Sirve para decir que algo te gusta muchísimo.",
    examples: [
      { es: "Me encanta la música de mariachi.", en: "I love mariachi music." },
      { es: "Me encanta tu playera nueva.", en: "I love your new T-shirt." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-voy-a": {
    definitionEs: "Sirve para hablar de tus planes y de lo que pasa pronto.",
    examples: [
      { es: "Mañana voy a visitar a mi abuela.", en: "Tomorrow I'm going to visit my grandma." },
      { es: "Voy a llamar a Memo.", en: "I'm going to call Memo." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-vamos-a": {
    definitionEs: "Sirve para proponer algo juntos o decir un plan del grupo.",
    examples: [
      { es: "Vamos a ver una película hoy.", en: "Let's watch a movie today." },
      { es: "Esta noche vamos a cenar en casa.", en: "Tonight we're going to have dinner at home." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-no-puedo": {
    definitionEs: "Sirve para decir que algo no es posible para ti.",
    examples: [
      { es: "Lo siento, no puedo ir.", en: "Sorry, I can't go." },
      { es: "No puedo abrir la puerta.", en: "I can't open the door." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-no-hay": {
    definitionEs: "Sirve para decir que algo falta o no existe en un lugar.",
    examples: [
      { es: "No hay camiones a esta hora.", en: "There are no buses at this time." },
      { es: "Lo siento, ya no hay pan.", en: "Sorry, we're out of bread.", context: "En la panadería." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-sencillas-te-quiero": {
    definitionEs: "Sirve para decir cariño a la familia, la pareja o los amigos.",
    examples: [
      { es: "Te quiero mucho, abuelita.", en: "I love you so much, Grandma." },
      { es: "Buenas noches, hijo. Te quiero.", en: "Good night, son. I love you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-me-da": {
    definitionEs: "Sirve para pedir algo en una tienda o un puesto.",
    examples: [
      { es: "¿Me da un agua, por favor?", en: "Can I get a water, please?", context: "En la tiendita." },
      { es: "¿Me da medio kilo de jitomate, por favor?", en: "Can I get half a kilo of tomatoes, please?", context: "En el mercado." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Signos de pregunta añadidos. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-para-llevar": {
    definitionEs: "Sirve para pedir comida y comerla en otro lugar.",
    examples: [
      { es: "¿Es para llevar?", en: "Is it to go?" },
      { es: "Tres tacos al pastor para llevar.", en: "Three tacos al pastor to go." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-para-aqui": {
    definitionEs: "Sirve para decir que vas a comer en el mismo lugar.",
    examples: [
      { es: "—¿Para aquí o para llevar? —Para aquí.", en: "—For here or to go? —For here." },
      { es: "Dos tortas para aquí, por favor.", en: "Two tortas for here, please." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-esta-muy-rico": {
    definitionEs: "Sirve para decir que una comida tiene muy buen sabor.",
    examples: [
      { es: "¡Mmm, el pozole está muy rico!", en: "Mmm, the pozole is delicious!" },
      { es: "Mamá, el pastel está muy rico.", en: "Mom, the cake is delicious." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Viaje --------------------------------------------------------------------
  "viaje-estacion": {
    definitionEs: "Lugar donde paran el tren, el metro o el camión.",
    examples: [
      { es: "La estación del metro está cerca.", en: "The subway station is close by." },
      { es: "Te espero en la estación.", en: "I'll wait for you at the station." },
    ],
    collocations: [{ es: "estación del metro", en: "subway station" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-calle": {
    definitionEs: "Camino en la ciudad, con casas y edificios a los lados.",
    examples: [
      { es: "Mi casa está en esta calle.", en: "My house is on this street." },
      { es: "Cruza la calle con cuidado.", en: "Cross the street carefully." },
    ],
    collocations: [{ es: "cruzar la calle", en: "to cross the street" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-derecha": {
    definitionEs: "Hacia el lado de la mano que casi todos usan para escribir.",
    examples: [
      { es: "El baño está a la derecha.", en: "The restroom is on the right." },
      { es: "En la esquina, das vuelta a la derecha.", en: "At the corner, you turn right." },
    ],
    collocations: [{ es: "dar vuelta a la derecha", en: "to turn right" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-izquierda": {
    definitionEs: "Hacia el lado contrario a la mano que casi todos usan para escribir.",
    examples: [
      { es: "Mi casa es la azul, a la izquierda.", en: "My house is the blue one on the left." },
      { es: "La farmacia está a la izquierda del banco.", en: "The pharmacy is to the left of the bank." },
    ],
    collocations: [{ es: "dar vuelta a la izquierda", en: "to turn left" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-donde-esta": {
    definitionEs: "Sirve para preguntar en qué lugar se encuentra algo o alguien.",
    examples: [
      { es: "¿Dónde está mi celular?", en: "Where's my phone?", context: "En casa." },
      { es: "Disculpe, ¿dónde está la estación?", en: "Excuse me, where's the station?", context: "En la calle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-salida": {
    definitionEs: "Puerta para dejar un lugar; también, momento en que parte un tren o camión.",
    examples: [
      { es: "¿Dónde está la salida?", en: "Where's the exit?" },
      { es: "La salida es a las ocho.", en: "Departure is at eight.", context: "En la central de autobuses." },
    ],
    collocations: [{ es: "salida de emergencia", en: "emergency exit" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-aqui": {
    definitionEs: "En este lugar, cerca de quien habla.",
    examples: [
      { es: "Ven aquí, por favor.", en: "Come here, please." },
      { es: "Aquí vive mi abuela.", en: "My grandma lives here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-arriba": {
    definitionEs: "En un lugar más alto; en el piso de encima.",
    examples: [
      { es: "Mi cuarto está arriba.", en: "My room is upstairs." },
      { es: "Los vasos están arriba del refri.", en: "The glasses are on top of the fridge." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-debajo-de": {
    definitionEs: "En un lugar más bajo que otra cosa, cubierto por ella.",
    examples: [
      { es: "El gato está debajo de la cama.", en: "The cat is under the bed." },
      { es: "Hay una tienda debajo de mi departamento.", en: "There's a shop below my apartment." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Tiempo -------------------------------------------------------------------
  "tiempo-que-hora-es": {
    definitionEs: "Sirve para preguntar el momento exacto del día.",
    examples: [
      { es: "Oye, ¿qué hora es? Ya tengo hambre.", en: "Hey, what time is it? I'm already hungry." },
      { es: "¿Qué hora es en Guadalajara?", en: "What time is it in Guadalajara?", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-hora": {
    definitionEs: "Cada una de las 24 partes del día; también, el momento exacto.",
    examples: [
      { es: "La clase dura una hora.", en: "The class lasts an hour." },
      { es: "Tengo que trabajar ocho horas.", en: "I have to work eight hours." },
    ],
    collocations: [
      { es: "media hora", en: "half an hour" },
      { es: "la hora de comer", en: "lunchtime" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-hoy": {
    definitionEs: "Este día, el día en que estamos.",
    examples: [
      { es: "Hoy es lunes.", en: "Today is Monday." },
      { es: "Hoy comemos en casa de Lupita.", en: "Today we're having lunch at Lupita's." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-manana": {
    definitionEs: "El día después de hoy; también, la primera parte del día.",
    examples: [
      { es: "Mañana es mi cumpleaños.", en: "Tomorrow is my birthday." },
      { es: "Trabajo en la mañana.", en: "I work in the morning." },
    ],
    collocations: [
      { es: "en la mañana", en: "in the morning" },
      { es: "mañana temprano", en: "early tomorrow" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-ayer": {
    definitionEs: "El día antes de hoy.",
    examples: [
      { es: "El pan es de ayer.", en: "The bread is from yesterday." },
      { es: "¿Tienes la tarea de ayer?", en: "Do you have yesterday's homework?", context: "En la escuela." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
