// Part 6 of the level enrichment: A2–C1 senses (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_6: Record<string, LevelEnrichment> = {
  // Básico: salud, cocina, transporte, trabajo, escuela, naturaleza --------
  "basico-salud-receta": {
    definitionEs: "Papel del médico que dice qué medicina tomar; también, los pasos para preparar un platillo.",
    examples: [
      { es: "La doctora me dio una receta para la tos.", en: "The doctor gave me a prescription for my cough." },
      { es: "Mi abuela me pasó su receta de mole.", en: "My grandma gave me her mole recipe." },
    ],
    collocations: [
      { es: "receta médica", en: "doctor's prescription" },
      { es: "seguir la receta", en: "to follow the recipe" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-embarazada": {
    definitionEs: "Que espera un bebé; se dice de una mujer.",
    examples: [
      { es: "Mi maestra está embarazada y va a tener una niña.", en: "My teacher is pregnant and is going to have a girl." },
      { es: "Cuando estaba embarazada, mi mamá comía mucho mango.", en: "When she was pregnant, my mom ate a lot of mango." },
    ],
    collocations: [
      { es: "estar embarazada", en: "to be pregnant" },
      { es: "quedar embarazada", en: "to get pregnant" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-salud-dentista": {
    definitionEs: "Médico que revisa y cura los dientes y las muelas.",
    examples: [
      { es: "Mañana tengo cita con el dentista a las cuatro.", en: "I have a dentist appointment tomorrow at four." },
      { es: "La dentista de mi hijo es muy paciente.", en: "My son's dentist is very patient." },
    ],
    collocations: [{ es: "ir al dentista", en: "to go to the dentist" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-olla": {
    definitionEs: "Traste hondo de metal o barro para cocinar sopa, frijoles o café.",
    examples: [
      { es: "Mi abuela hace el café de olla con canela.", en: "My grandma makes café de olla with cinnamon." },
      { es: "Lava la olla grande, por favor.", en: "Please wash the big pot." },
    ],
    collocations: [
      { es: "olla exprés", en: "pressure cooker" },
      { es: "café de olla", en: "spiced coffee brewed in a clay pot" },
      { es: "frijoles de la olla", en: "pot-cooked beans" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-sarten": {
    definitionEs: "Traste plano de metal, con mango largo, para freír o calentar comida.",
    examples: [
      { es: "Mi papá hizo las quesadillas en el sartén.", en: "My dad made the quesadillas in the frying pan." },
      { es: "No se pega nada en este sartén nuevo.", en: "Nothing sticks to this new frying pan." },
    ],
    collocations: [{ es: "calentar el sartén", en: "to heat the pan" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-licuadora": {
    definitionEs: "Aparato eléctrico de cocina que muele y mezcla frutas o salsas.",
    examples: [
      { es: "Hice un licuado de plátano en la licuadora.", en: "I made a banana smoothie in the blender." },
      { es: "La licuadora hace mucho ruido en la mañana.", en: "The blender is really loud in the morning." },
    ],
    collocations: [{ es: "prender la licuadora", en: "to turn on the blender" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-cocina-y-utensilios-caja": {
    definitionEs: "Objeto de cartón, madera o plástico, con lados, para guardar o llevar cosas.",
    examples: [
      { es: "Los libros viejos están en una caja debajo de la cama.", en: "The old books are in a box under the bed." },
      { es: "Me llegó una caja con regalos de mi tía.", en: "A box of presents from my aunt arrived for me." },
    ],
    collocations: [
      { es: "caja de cartón", en: "cardboard box" },
      { es: "caja de zapatos", en: "shoebox" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-autobus": {
    definitionEs: "Vehículo grande que lleva a muchas personas por la ciudad o de una ciudad a otra.",
    examples: [
      { es: "Compramos los boletos del autobús en la central.", en: "We bought the bus tickets at the bus station." },
      { es: "El autobús de la escuela pasa por los niños a las siete.", en: "The school bus picks the kids up at seven." },
    ],
    collocations: [
      { es: "tomar el autobús", en: "to take the bus" },
      { es: "central de autobuses", en: "bus station" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-bicicleta": {
    definitionEs: "Vehículo de dos ruedas que se mueve con los pies, usando pedales.",
    examples: [
      { es: "Mi hermano me prestó su bicicleta el domingo.", en: "My brother lent me his bike on Sunday." },
      { es: "Los domingos mucha gente pasea en bicicleta por el centro.", en: "On Sundays lots of people ride their bikes downtown." },
    ],
    collocations: [
      { es: "andar en bicicleta", en: "to ride a bike" },
      { es: "pasear en bicicleta", en: "to go for a bike ride" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-transporte-y-direcciones-carretera": {
    definitionEs: "Camino ancho y largo para carros que une ciudades o pueblos.",
    examples: [
      { es: "Comimos en una fonda de la carretera.", en: "We ate at a little roadside restaurant." },
      { es: "La carretera a Oaxaca tiene muchas curvas.", en: "The highway to Oaxaca has a lot of curves." },
    ],
    collocations: [{ es: "por carretera", en: "by road" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-recibo": {
    definitionEs: "Papel que muestra lo que pagaste o lo que debes pagar, como la luz o el agua.",
    examples: [
      { es: "¿Me da un recibo, por favor?", en: "Can I get a receipt, please?" },
      { es: "Pagué el recibo del agua en el banco.", en: "I paid the water bill at the bank." },
    ],
    collocations: [
      { es: "recibo de la luz", en: "electricity bill" },
      { es: "pagar el recibo", en: "to pay the bill" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-descuento": {
    definitionEs: "Dinero que te quitan del precio normal de algo.",
    examples: [
      { es: "Hoy hay descuento en toda la ropa de niño.", en: "Today there's a discount on all the kids' clothes." },
      { es: "Los estudiantes tienen descuento en el museo.", en: "Students get a discount at the museum." },
    ],
    collocations: [
      { es: "hacer un descuento", en: "to give a discount" },
      { es: "con descuento", en: "discounted" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-trabajo-y-dinero-mensaje": {
    definitionEs: "Texto corto o grabación que se manda a otra persona, por ejemplo por celular.",
    examples: [
      { es: "Ayer te mandé un mensaje, pero no contestaste.", en: "I texted you yesterday, but you didn't answer." },
      { es: "Mi mamá me deja mensajes de voz muy largos.", en: "My mom leaves me really long voice messages." },
    ],
    collocations: [
      { es: "mandar un mensaje", en: "to send a message" },
      { es: "mensaje de voz", en: "voice message" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-escuela-recreo": {
    definitionEs: "Rato de descanso en la escuela, entre clases, para jugar y comer.",
    examples: [
      { es: "Los niños juegan futbol en el recreo.", en: "The kids play soccer at recess." },
      { es: "¿A qué hora salen al recreo?", en: "What time do they go out for recess?" },
    ],
    collocations: [
      { es: "salir al recreo", en: "to go out for recess" },
      { es: "la hora del recreo", en: "recess time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-naturaleza-y-clima-calor": {
    definitionEs: "Temperatura alta que se siente en el cuerpo o en el aire.",
    examples: [
      { es: "En mayo hace mucho calor en Monterrey.", en: "It's really hot in Monterrey in May." },
      { es: "Con este calor, nadie quiere cocinar.", en: "In this heat, nobody wants to cook." },
    ],
    collocations: [
      { es: "hacer calor", en: "to be hot (weather)" },
      { es: "tener calor", en: "to feel hot" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-naturaleza-y-clima-planta": {
    definitionEs: "Ser vivo verde que nace en la tierra y necesita agua y sol.",
    examples: [
      { es: "Mi mamá tiene muchas plantas en el patio.", en: "My mom has lots of plants in the yard." },
      { es: "Esta planta necesita más sol.", en: "This plant needs more sun." },
    ],
    collocations: [{ es: "regar las plantas", en: "to water the plants" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preposiciones-segun": {
    definitionEs: "Indica de quién viene lo que se dice: de acuerdo con esa persona o ese texto.",
    examples: [
      { es: "Según las noticias, mañana va a llover.", en: "According to the news, it's going to rain tomorrow." },
      { es: "Según mi mamá, la fiesta empieza a las seis.", en: "According to my mom, the party starts at six." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-bebes-y-ninos-pelota": {
    definitionEs: "Objeto redondo para jugar, que se tira, se patea o rebota.",
    examples: [
      { es: "La pelota cayó en el patio del vecino.", en: "The ball landed in the neighbor's yard." },
      { es: "Mi perro siempre me trae la pelota.", en: "My dog always brings me the ball." },
    ],
    collocations: [{ es: "aventar la pelota", en: "to throw the ball" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-bebes-y-ninos-columpio": {
    definitionEs: "Asiento que cuelga de cuerdas o cadenas, donde los niños se mecen.",
    examples: [
      { es: "Mi hija se subió al columpio sola.", en: "My daughter got on the swing by herself." },
      { es: "En el parque hay dos columpios y una resbaladilla.", en: "There are two swings and a slide in the park." },
    ],
    collocations: [{ es: "subirse al columpio", en: "to get on the swing" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: celebraciones --------------------------------------------------
  "basico-celebraciones-fiesta": {
    definitionEs: "Reunión de personas para celebrar algo, con comida, música y baile.",
    examples: [
      { es: "¿Vas a ir a la fiesta de la oficina?", en: "Are you going to the office party?" },
      { es: "Ayer hicimos una fiesta en casa de Memo.", en: "Yesterday we threw a party at Memo's place." },
    ],
    collocations: [
      { es: "hacer una fiesta", en: "to throw a party" },
      { es: "ir a una fiesta", en: "to go to a party" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-quinceanera": {
    definitionEs: "Gran celebración cuando una muchacha cumple 15 años; también, la muchacha que los cumple.",
    examples: [
      { es: "La quinceañera bailó un vals con su papá.", en: "The birthday girl danced a waltz with her dad." },
      { es: "Mañana vamos a una quinceañera en Puebla.", en: "Tomorrow we're going to a quinceañera in Puebla." },
    ],
    collocations: [{ es: "vestido de quinceañera", en: "quinceañera dress" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-boda": {
    definitionEs: "Fiesta y ceremonia cuando dos personas se casan.",
    examples: [
      { es: "En la boda de mi primo bailamos toda la noche.", en: "We danced all night at my cousin's wedding." },
      { es: "Mis papás guardan las fotos de su boda.", en: "My parents keep the photos from their wedding." },
    ],
    collocations: [
      { es: "ir a una boda", en: "to go to a wedding" },
      { es: "boda civil", en: "civil wedding" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-bautizo": {
    definitionEs: "Ceremonia religiosa en la que un bebé entra a la Iglesia; también, la fiesta después.",
    examples: [
      { es: "Mis compadres nos invitaron al bautizo de su hija.", en: "Our compadres invited us to their daughter's baptism." },
      { es: "En el bautizo comimos mole y arroz.", en: "We had mole and rice at the baptism." },
    ],
    collocations: [{ es: "padrinos de bautizo", en: "baptism godparents" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-regalo": {
    definitionEs: "Cosa que le das a alguien sin cobrarle, por ejemplo en su cumpleaños.",
    examples: [
      { es: "Gracias por el regalo, ¡me encanta!", en: "Thanks for the gift, I love it!" },
      { es: "Envolví los regalos de Navidad anoche.", en: "I wrapped the Christmas presents last night." },
    ],
    collocations: [
      { es: "dar un regalo", en: "to give a gift" },
      { es: "envolver un regalo", en: "to wrap a present" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-celebraciones-dia-de-las-madres": {
    definitionEs: "Fiesta del 10 de mayo en México para celebrar a las mamás.",
    examples: [
      { es: "En la escuela hicieron un festival por el Día de las Madres.", en: "The school put on a show for Mother's Day." },
      { es: "Para el Día de las Madres le compré flores a mi abuela.", en: "I bought my grandma flowers for Mother's Day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Verbos -----------------------------------------------------------------
  "verbos-saber": {
    definitionEs: "Tener una información o un dato en la mente.",
    examples: [
      { es: "¿Sabes dónde está la farmacia?", en: "Do you know where the pharmacy is?" },
      { es: "¿Ya sabes que Lupita se va a casar?", en: "Have you heard Lupita's getting married?" },
    ],
    collocations: [{ es: "saber la respuesta", en: "to know the answer" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Solo el sentido de la tarjeta (saber datos): definición, un ejemplo y una colocación cambiados. Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-decir": {
    definitionEs: "Expresar algo con palabras a otra persona.",
    examples: [
      { es: "Mi mamá dice que la comida ya está lista.", en: "My mom says lunch is ready." },
      { es: "¿Me puedes decir la hora?", en: "Can you tell me the time?" },
    ],
    collocations: [
      { es: "decir la verdad", en: "to tell the truth" },
      { es: "decir mentiras", en: "to tell lies" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-venir": {
    definitionEs: "Moverse hacia el lugar donde está la persona que habla.",
    examples: [
      { es: "Mis primos vienen a comer el domingo.", en: "My cousins are coming over for lunch on Sunday." },
      { es: "¿A qué hora viene el técnico?", en: "What time is the repairman coming?" },
    ],
    collocations: [{ es: "venir a visitar", en: "to come visit" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-dar": {
    definitionEs: "Pasar algo a otra persona para que lo tenga.",
    examples: [
      { es: "Te doy mi número de celular.", en: "I'll give you my cell number." },
      { es: "La maestra nos da mucha tarea.", en: "The teacher gives us a lot of homework." },
    ],
    collocations: [
      { es: "dar las gracias", en: "to say thank you" },
      { es: "dar un paseo", en: "to take a walk" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-conocer": {
    definitionEs: "Saber quién es una persona, o haber estado antes en un lugar.",
    examples: [
      { es: "¿Conoces a mi novio?", en: "Have you met my boyfriend?" },
      { es: "Quiero conocer Oaxaca el próximo año.", en: "I want to visit Oaxaca next year." },
    ],
    collocations: [{ es: "conocer a alguien", en: "to meet someone; to know someone" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-pensar": {
    definitionEs: "Usar la mente para formar ideas u opiniones.",
    examples: [
      { es: "¿En qué piensas?", en: "What are you thinking about?" },
      { es: "Mi papá piensa que el equipo va a perder.", en: "My dad thinks the team is going to lose." },
    ],
    collocations: [{ es: "pensar en algo", en: "to think about something" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Solo el sentido de la tarjeta (opinar): definición y un ejemplo cambiados. Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-poner": {
    definitionEs: "Colocar algo en un lugar.",
    examples: [
      { es: "¿Dónde pongo las bolsas del súper?", en: "Where do I put the grocery bags?" },
      { es: "Pon la mesa, por favor, ya vamos a comer.", en: "Set the table, please, we're about to eat." },
    ],
    collocations: [{ es: "poner la mesa", en: "to set the table" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-traer": {
    definitionEs: "Llevar algo al lugar donde está quien habla; en México, también tener algo contigo.",
    examples: [
      { es: "¿Traes cambio de quinientos?", en: "Do you have change for a 500-peso bill?" },
      { es: "Mi hermana trajo pastel para todos.", en: "My sister brought cake for everyone." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-almorzar": {
    definitionEs: "Comer algo fuerte a media mañana, entre el desayuno y la comida.",
    examples: [
      { es: "¿Ya almorzaste o vamos por unos tacos?", en: "Have you had brunch yet, or should we go get some tacos?" },
      { es: "En la oficina almorzamos a las once.", en: "At the office we have our mid-morning meal at eleven." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-comenzar": {
    definitionEs: "Hacer la primera parte de algo; empezar.",
    examples: [
      { es: "La película comienza a las ocho.", en: "The movie starts at eight." },
      { es: "Mañana comenzamos las clases de inglés.", en: "We start English classes tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-perder": {
    definitionEs: "Dejar de tener algo o no saber dónde está; también llegar tarde a un camión o avión.",
    examples: [
      { es: "Perdí mi cartera en el metro.", en: "I lost my wallet on the subway." },
      { es: "Si no te apuras, vamos a perder el camión.", en: "If you don't hurry, we're going to miss the bus." },
    ],
    collocations: [
      { es: "perder el camión", en: "to miss the bus" },
      { es: "perder las llaves", en: "to lose your keys" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-servir": {
    definitionEs: "Poner comida o bebida para alguien; también funcionar bien.",
    examples: [
      { es: "Este control ya no sirve.", en: "This remote doesn't work anymore." },
      { es: "¿Te sirvo más agua?", en: "Can I pour you more water?" },
    ],
    collocations: [
      { es: "servir la comida", en: "to serve lunch" },
      { es: "no servir", en: "to not work; to be useless" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-enviar": {
    definitionEs: "Hacer que algo llegue a otra persona o a otro lugar, por correo o por internet; mandar.",
    examples: [
      { es: "Si me hubieras enviado el archivo ayer, ya lo habría revisado.", en: "If you'd sent me the file yesterday, I'd have already gone over it." },
      { es: "La tienda enviará tu pedido en cuanto confirmen el pago.", en: "The store will ship your order as soon as they confirm the payment." },
    ],
    collocations: [
      { es: "enviar un correo", en: "to send an email" },
      { es: "enviar un paquete", en: "to send a package" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-encontrar": {
    definitionEs: "Hallar algo que buscabas; también ver a alguien sin planearlo.",
    examples: [
      { es: "Encontré cien pesos en mi chamarra.", en: "I found a hundred pesos in my jacket." },
      { es: "Ayer me encontré a Lupita en el mercado.", en: "I ran into Lupita at the market yesterday." },
    ],
    collocations: [{ es: "encontrar trabajo", en: "to find a job" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // México: expresiones ----------------------------------------------------
  "mexico-no-manches": {
    definitionEs: "En lenguaje coloquial mexicano, se dice para mostrar sorpresa ante algo difícil de creer.",
    examples: [
      { es: "¡No manches! ¿Ya te vas a casar?", en: "No way! You're getting married?" },
      { es: "¡No manches! Está carísimo ese celular.", en: "You're kidding! That phone is so expensive." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-hijole": {
    definitionEs: "En lenguaje coloquial mexicano, se dice ante un problema pequeño o algo que sorprende.",
    examples: [
      { es: "¡Híjole! Ya cerraron el banco y no alcancé a pagar.", en: "Oh, man! The bank already closed and I didn't make it in time to pay." },
      { es: "Híjole, si hubiera sabido que venías, habría hecho más comida.", en: "Yikes, if I'd known you were coming, I'd have made more food." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-buena-onda": {
    definitionEs: "En lenguaje coloquial, persona amable y agradable, o algo que da buen ambiente.",
    examples: [
      { es: "El nuevo maestro es muy buena onda con todos.", en: "The new teacher is really nice to everyone." },
      { es: "¡Qué buena onda que viniste!", en: "How cool that you came!" },
    ],
    collocations: [{ es: "ser buena onda", en: "to be a nice, easygoing person" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "mexico-guey": {
    definitionEs: "En jerga mexicana, palabra para llamar a un amigo; con desconocidos o mayores puede sonar grosera.",
    examples: [
      { es: "Güey, ¿ya viste la hora? Vamos a llegar tarde.", en: "Dude, have you seen the time? We're going to be late." },
      { es: "No sabes lo que me pasó ayer, güey; te vas a morir de risa.", en: "You won't believe what happened to me yesterday, man; you're going to die laughing." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Herramientas -----------------------------------------------------------
  "herramientas-herramienta": {
    definitionEs: "Objeto que se usa con las manos para hacer un trabajo, como un martillo.",
    examples: [
      { es: "¿Me prestas tu caja de herramientas este fin de semana?", en: "Can I borrow your toolbox this weekend?" },
      { es: "Mi abuelo guardaba sus herramientas en el patio.", en: "My grandpa kept his tools out in the yard." },
    ],
    collocations: [{ es: "caja de herramientas", en: "toolbox" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "herramientas-empresa": {
    definitionEs: "Organización de personas que produce cosas o da servicios para ganar dinero.",
    examples: [
      { es: "Mi hermana abrió su propia empresa de pasteles.", en: "My sister started her own cake business." },
      { es: "La empresa va a contratar a diez personas el próximo mes.", en: "The company is going to hire ten people next month." },
    ],
    collocations: [
      { es: "trabajar en una empresa", en: "to work for a company" },
      { es: "empresa familiar", en: "family business" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Para conversar ---------------------------------------------------------
  "medio-para-conversar-o-sea": {
    definitionEs: "Sirve para explicar mejor lo que se acaba de decir o para corregirlo.",
    examples: [
      { es: "No me gustó la película; o sea, no está mala, pero es larguísima.", en: "I didn't like the movie; I mean, it's not bad, but it's way too long." },
      { es: "O sea, ¿me estás diciendo que siempre no vas a venir?", en: "So you're telling me you're not coming after all?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-fijate-que": {
    definitionEs: "En lenguaje coloquial, sirve para empezar a contar una noticia o algo interesante a un amigo.",
    examples: [
      { es: "Fíjate que ayer me encontré a tu exnovio en el súper.", en: "Guess what, I ran into your ex at the supermarket yesterday." },
      { es: "Fíjate que no voy a poder ir; se me complicó el trabajo.", en: "You know what, I won't be able to make it; things got complicated at work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-total-que": {
    definitionEs: "En lenguaje coloquial, sirve para ir directo al final de una historia larga.",
    examples: [
      { es: "Total que el mecánico no tenía la pieza y me quedé sin carro toda la semana.", en: "So in the end the mechanic didn't have the part and I was without a car all week." },
      { es: "Total que, después de tanto pleito, se volvieron a juntar.", en: "So, after all that fighting, they ended up getting back together." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-que-susto": {
    definitionEs: "Se dice cuando algo te da miedo de repente.",
    examples: [
      { es: "¡Qué susto! No te oí llegar.", en: "You scared me! I didn't hear you come in." },
      { es: "Tembló a las tres de la mañana, ¡qué susto!", en: "There was an earthquake at three in the morning. What a scare!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-que-pena": {
    definitionEs: "Se dice cuando algo te da vergüenza o, a veces, tristeza.",
    examples: [
      { es: "¡Qué pena! Llegué tarde a tu fiesta.", en: "How embarrassing! I was late to your party." },
      { es: "Se me cayó el café en tu tapete, ¡qué pena!", en: "I spilled my coffee on your rug, how embarrassing!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-a-poco": {
    definitionEs: "En lenguaje coloquial mexicano, se usa en pregunta para mostrar sorpresa o duda: ¿de verdad?",
    examples: [
      { es: "¿A poco ya tienes novia?", en: "No way, you have a girlfriend now?" },
      { es: "¿A poco no te gustan los tacos al pastor?", en: "Don't tell me you don't like tacos al pastor!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-para-conversar-esta-padrisimo": {
    definitionEs: "En lenguaje coloquial mexicano, se dice cuando algo es muy bonito, divertido o bueno.",
    examples: [
      { es: "Tu vestido está padrísimo, ¿dónde lo compraste?", en: "Your dress is awesome, where did you buy it?" },
      { es: "La playera que me regalaste está padrísima.", en: "The T-shirt you gave me is super cool." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Opiniones --------------------------------------------------------------
  "medio-opiniones-creo-que": {
    definitionEs: "Sirve para dar una opinión sin estar totalmente seguro.",
    examples: [
      { es: "Creo que la tienda cierra a las diez.", en: "I think the store closes at ten." },
      { es: "Creo que Memo ya no trabaja aquí.", en: "I think Memo doesn't work here anymore." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo sin ambigüedad («abre hasta» en México). Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-me-parece-que": {
    definitionEs: "Sirve para dar una opinión de forma suave, sin sonar muy seguro.",
    examples: [
      { es: "Me parece que este camión no pasa por el centro.", en: "I don't think this bus goes downtown." },
      { es: "Me parece que tienes fiebre; déjame tocarte la frente.", en: "I think you've got a fever; let me feel your forehead." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-en-mi-opinion": {
    definitionEs: "Sirve para presentar lo que una persona piensa sobre un tema; suena un poco formal.",
    examples: [
      { es: "En mi opinión, deberíamos esperar hasta el lunes.", en: "In my opinion, we should wait until Monday." },
      { es: "En mi opinión, el libro es mejor que la película.", en: "In my opinion, the book is better than the movie." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-estoy-de-acuerdo": {
    definitionEs: "Se dice para mostrar que piensas igual que otra persona.",
    examples: [
      { es: "Estoy de acuerdo, vamos al cine el sábado.", en: "I agree, let's go to the movies on Saturday." },
      { es: "No estoy de acuerdo con la nueva regla de la escuela.", en: "I don't agree with the school's new rule." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-tienes-razon": {
    definitionEs: "Se le dice a un amigo para aceptar que lo que dice es verdad o correcto.",
    examples: [
      { es: "Tienes razón, se me olvidó apagar la estufa.", en: "You're right, I forgot to turn off the stove." },
      { es: "Ay, tienes razón, hoy no hay clases.", en: "Oh, you're right, there's no school today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-puede-ser": {
    definitionEs: "Sirve para decir que algo es posible, pero sin estar seguro.",
    examples: [
      { es: "¿Vas a la fiesta de Gaby? Puede ser, todavía no sé.", en: "Are you going to Gaby's party? Maybe, I don't know yet." },
      { es: "Puede ser que llueva, mejor lleva paraguas.", en: "It might rain, so you'd better take an umbrella." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-no-creo": {
    definitionEs: "Se dice para contestar que algo probablemente no es verdad o no va a pasar.",
    examples: [
      { es: "¿Mañana abre el banco? No creo, es día festivo.", en: "Is the bank open tomorrow? I don't think so, it's a holiday." },
      { es: "No creo que puedan terminar la obra hoy.", en: "I don't think they'll be able to finish the work today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-opiniones-que-opinas": {
    definitionEs: "Pregunta para pedirle a un amigo su idea sobre algo.",
    examples: [
      { es: "¿Qué opinas de pintar la sala de azul?", en: "What do you think about painting the living room blue?" },
      { es: "Quiero cambiarme de carrera, ¿tú qué opinas?", en: "I want to switch majors. What do you think?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Sentimientos -----------------------------------------------------------
  "medio-sentimientos-estoy-preocupada": {
    definitionEs: "Lo dice una mujer cuando piensa mucho en un problema y se siente nerviosa.",
    examples: [
      { es: "Estoy preocupada por mi mamá, no contesta el teléfono.", en: "I'm worried about my mom; she's not answering the phone." },
      { es: "Estoy preocupada porque no he estudiado para el examen.", en: "I'm worried because I haven't studied for the test." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-sentimientos-me-da-miedo": {
    definitionEs: "Se dice cuando algo te hace sentir que estás en peligro.",
    examples: [
      { es: "Me da miedo subirme al avión.", en: "I'm scared of getting on the plane." },
      { es: "Me da miedo la oscuridad desde que era niña.", en: "I've been afraid of the dark since I was a little girl." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo con la frase exacta de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-sentimientos-me-da-pena": {
    definitionEs: "En México, se dice cuando algo te da vergüenza.",
    examples: [
      { es: "Me da pena hablar inglés en público.", en: "I feel embarrassed speaking English in public." },
      { es: "Me da pena pedirle dinero a mi papá.", en: "I'm embarrassed to ask my dad for money." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-sentimientos-me-alegra": {
    definitionEs: "Se dice cuando algo te pone contento.",
    examples: [
      { es: "Me alegra verte tan bien, Rocío.", en: "I'm so glad to see you looking so well, Rocío." },
      { es: "Me alegra que te guste el regalo.", en: "I'm glad you like the present." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-sentimientos-te-extrano": {
    definitionEs: "Se dice a alguien que está lejos y a quien quieres ver.",
    examples: [
      { es: "Te extraño, abuelita. Te voy a llamar el domingo.", en: "I miss you, Grandma. I'm going to call you on Sunday." },
      { es: "—Te extraño, amor. —Yo también. Ya casi nos vemos.", en: "—I miss you, love. —Me too. We'll see each other soon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo con la frase exacta de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-sentimientos-no-pasa-nada": {
    definitionEs: "Se dice para calmar a alguien o contestar una disculpa: todo está bien.",
    examples: [
      { es: "¿Llegaste tarde? No pasa nada, apenas vamos a empezar.", en: "You're late? It's fine, we're just about to start." },
      { es: "No llores, mi amor, no pasa nada.", en: "Don't cry, sweetheart, it's okay." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Tiempo y frecuencia ----------------------------------------------------
  "medio-tiempo-y-frecuencia-hace-rato": {
    definitionEs: "Sirve para decir que algo pasó unos minutos u horas antes.",
    examples: [
      { es: "Te llamé hace rato, pero no contestaste.", en: "I called you a while ago, but you didn't answer." },
      { es: "Los niños se durmieron hace rato.", en: "The kids fell asleep a while ago." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo con el sentido «hace un rato» de la tarjeta. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-la-semana-pasada": {
    definitionEs: "Sirve para hablar de los siete días antes de los actuales.",
    examples: [
      { es: "La semana pasada empecé a ir al gimnasio.", en: "Last week I started going to the gym." },
      { es: "¿Fuiste a la escuela la semana pasada?", en: "Did you go to school last week?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-el-mes-pasado": {
    definitionEs: "Se refiere a los treinta días, más o menos, antes del periodo actual; por ejemplo, octubre si ahora es noviembre.",
    examples: [
      { es: "El mes pasado pagamos mucho de luz.", en: "Last month our electricity bill was really high." },
      { es: "Mi sobrino nació el mes pasado.", en: "My nephew was born last month." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más precisa. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-el-ano-pasado": {
    definitionEs: "Se refiere a los doce meses anteriores; por ejemplo, 2025 si ahora es 2026.",
    examples: [
      { es: "El año pasado fuimos a Mérida de vacaciones.", en: "Last year we went to Mérida on vacation." },
      { es: "Mi hija entró a la secundaria el año pasado.", en: "My daughter started middle school last year." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-una-vez": {
    definitionEs: "En una sola ocasión; también sirve para empezar a contar una historia.",
    examples: [
      { es: "Una vez vi un tlacuache en el jardín.", en: "Once I saw an opossum in the yard." },
      { es: "Lavo el carro una vez a la semana.", en: "I wash the car once a week." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-dos-veces": {
    definitionEs: "Sirve para decir que algo pasa en dos ocasiones.",
    examples: [
      { es: "Mi mamá me llamó dos veces hoy.", en: "My mom called me twice today." },
      { es: "Voy al gimnasio dos veces por semana.", en: "I go to the gym twice a week." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-casi-nunca": {
    definitionEs: "Muy pocas veces; en raras ocasiones.",
    examples: [
      { es: "Casi nunca veo la tele en la noche.", en: "I almost never watch TV at night." },
      { es: "Mi hermano casi nunca contesta el celular.", en: "My brother hardly ever answers his phone." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-casi-siempre": {
    definitionEs: "La mayoría de las veces; con mucha frecuencia.",
    examples: [
      { es: "Casi siempre llego a la oficina a las nueve.", en: "I almost always get to the office at nine." },
      { es: "El camión casi siempre viene lleno.", en: "The bus is almost always full." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-a-tiempo": {
    definitionEs: "Sin llegar tarde; a la hora acordada.",
    examples: [
      { es: "¡Llegaste a tiempo! La película apenas va a empezar.", en: "You made it on time! The movie is just about to start." },
      { es: "Entregué la tarea a tiempo.", en: "I turned in my homework on time." },
    ],
    collocations: [
      { es: "llegar a tiempo", en: "to arrive on time" },
      { es: "justo a tiempo", en: "just in time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-al-principio": {
    definitionEs: "En la primera parte de algo, cuando apenas empieza.",
    examples: [
      { es: "Al principio el trabajo era difícil, pero ya me acostumbré.", en: "At first the job was hard, but I've gotten used to it." },
      { es: "Al principio de la película no entendía nada.", en: "At the beginning of the movie I didn't understand a thing." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-al-final": {
    definitionEs: "En la última parte de algo, o cuando algo termina.",
    examples: [
      { es: "Al final no fuimos a la fiesta porque llovió.", en: "In the end we didn't go to the party because it rained." },
      { es: "El baño está al final del pasillo.", en: "The bathroom is at the end of the hall." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-tiempo-y-frecuencia-ultimamente": {
    definitionEs: "En los días o semanas más recientes; desde hace poco.",
    examples: [
      { es: "Últimamente he estado muy cansada.", en: "I've been really tired lately." },
      { es: "¿Has visto a Beto últimamente?", en: "Have you seen Beto lately?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Hacer planes, trabajo, médico, niños -----------------------------------
  "medio-hacer-planes-no-puedo-tengo-un-compromiso": {
    definitionEs: "Sirve para rechazar con amabilidad una invitación, diciendo que ya hay otro plan.",
    examples: [
      { es: "Me encantaría acompañarte, pero no puedo, tengo un compromiso con mis suegros.", en: "I'd love to go with you, but I can't, I have plans with my in-laws." },
      { es: "¿El sábado? No puedo, tengo un compromiso; si me hubieras avisado antes…", en: "Saturday? I can't, I have a prior engagement; if only you'd told me sooner…" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-hacer-planes-cuenta-conmigo": {
    definitionEs: "Se dice para avisar que vas a ayudar o participar en algo.",
    examples: [
      { es: "¿Necesitas ayuda con la mudanza? Cuenta conmigo.", en: "Do you need help with the move? You can count on me." },
      { es: "Si vas a hacer la posada, cuenta conmigo para los tamales.", en: "If you're throwing the posada, count me in for the tamales." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-hacer-planes-se-me-olvido": {
    definitionEs: "Se dice cuando no te acuerdas de algo que tenías que hacer o decir.",
    examples: [
      { es: "Perdón, se me olvidó traer el cargador.", en: "Sorry, I forgot to bring the charger." },
      { es: "Se me olvidó la contraseña del correo.", en: "I forgot my email password." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-trabajo-que-tenga-buen-dia": {
    definitionEs: "Despedida formal y amable para desearle a alguien, de usted, que todo le salga bien.",
    examples: [
      { es: "Aquí tiene su cambio, que tenga buen día.", en: "Here's your change. Have a good day." },
      { es: "Su trámite quedó listo, licenciado; que tenga buen día.", en: "Your paperwork is all set, sir. Have a good day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-necesito-una-cita": {
    definitionEs: "Sirve para pedir una hora para ver a un médico u otro profesional.",
    examples: [
      { es: "Necesito una cita para mi hijo, tiene fiebre.", en: "I need an appointment for my son; he has a fever." },
      { es: "¿Bueno? Necesito una cita con la doctora Ramírez.", en: "Hello? I need an appointment with Dr. Ramírez." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-en-el-medico-que-te-mejores": {
    definitionEs: "Se le dice a un amigo enfermo para desear que pronto se sienta bien.",
    examples: [
      { es: "Supe que tienes gripa, ¡que te mejores!", en: "I heard you have the flu. Get well soon!" },
      { es: "Que te mejores pronto, Ximena; mañana te llevo la tarea.", en: "Feel better soon, Ximena; I'll bring you the homework tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-con-los-ninos-ten-cuidado": {
    definitionEs: "Se dice a un amigo o a un niño para avisarle de un peligro.",
    examples: [
      { es: "Ten cuidado con las escaleras, mi amor.", en: "Careful on the stairs, sweetie." },
      { es: "Ten cuidado con el perro del vecino.", en: "Watch out for the neighbor's dog." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo nuevo (repetía el de otra tarjeta). Pendiente de validación lingüística especializada [V]." },
  },
  "medio-con-los-ninos-te-quiero-mucho": {
    definitionEs: "Se dice a la familia o a los amigos para mostrar mucho cariño.",
    examples: [
      { es: "Gracias por todo, mamá, te quiero mucho.", en: "Thanks for everything, Mom. I love you so much." },
      { es: "Te quiero mucho, hermanita, aunque a veces me enojo contigo.", en: "I love you lots, little sister, even if I get mad at you sometimes." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Más verbos -------------------------------------------------------------
  "medio-mas-verbos-1-atender": {
    definitionEs: "Ocuparse de alguien para darle un servicio o ayudarle, como en una tienda o un hospital.",
    examples: [
      { es: "En ese restaurante siempre nos atienden muy bien.", en: "They always look after us really well at that restaurant." },
      { es: "La doctora no puede atenderla hoy, ¿le doy cita para mañana?", en: "The doctor can't see you today. Shall I book you for tomorrow?" },
    ],
    collocations: [
      { es: "atender a un cliente", en: "to serve a customer" },
      { es: "atender el teléfono", en: "to answer the phone" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-colgar": {
    definitionEs: "Poner algo para que quede suspendido en el aire; también terminar una llamada.",
    examples: [
      { es: "Cuelga tu chamarra detrás de la puerta.", en: "Hang your jacket behind the door." },
      { es: "Mi hermano me colgó sin decir adiós.", en: "My brother hung up on me without saying goodbye." },
    ],
    collocations: [
      { es: "colgar el teléfono", en: "to hang up the phone" },
      { es: "colgar la ropa", en: "to hang up the laundry" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-convencer": {
    definitionEs: "Lograr con razones que otra persona piense o haga algo.",
    examples: [
      { es: "No me convence este color para la sala.", en: "I'm not sold on this color for the living room." },
      { es: "Mis hijos me convencieron de comprar un perro.", en: "My kids talked me into getting a dog." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-cumplir": {
    definitionEs: "Hacer lo que prometiste o lo que debías; también llegar a cierta edad.",
    examples: [
      { es: "Mi hijo va a cumplir diez años en marzo.", en: "My son is turning ten in March." },
      { es: "Mi jefe siempre cumple lo que dice.", en: "My boss always does what he says he will." },
    ],
    collocations: [
      { es: "cumplir años", en: "to have a birthday" },
      { es: "cumplir una promesa", en: "to keep a promise" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-darse-cuenta": {
    definitionEs: "Notar o entender algo que antes no veías.",
    examples: [
      { es: "¿Te diste cuenta de que Ana se cortó el pelo?", en: "Did you notice Ana got her hair cut?" },
      { es: "Mi papá tardó en darse cuenta de que le faltaba la cartera.", en: "It took my dad a while to realize his wallet was missing." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural, con verbo conjugado. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-informar": {
    definitionEs: "Dar a alguien noticias o datos sobre algo, sobre todo de manera formal.",
    examples: [
      { es: "Nos informaron que el vuelo se retrasaría dos horas.", en: "They informed us that the flight would be delayed two hours." },
      { es: "Si me hubieran informado a tiempo, habría cambiado mis planes.", en: "If they had let me know in time, I would have changed my plans." },
    ],
    collocations: [{ es: "mantener informado", en: "to keep someone informed" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-1-interesar": {
    definitionEs: "Hacer que una persona quiera saber más de algo o le guste.",
    examples: [
      { es: "¿Te interesa ir al museo conmigo?", en: "Would you be interested in going to the museum with me?" },
      { es: "A mí no me interesan los deportes.", en: "I'm not interested in sports." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-molestar": {
    definitionEs: "Hacer que alguien se sienta incómodo o enojado; también interrumpir.",
    examples: [
      { es: "No molestes a tu hermana, está estudiando.", en: "Don't bother your sister, she's studying." },
      { es: "Me molesta mucho el ruido de la calle.", en: "The street noise really bothers me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-desear": {
    definitionEs: "Querer mucho algo, o pedir algo bueno para otra persona.",
    examples: [
      { es: "¿Qué desea tomar, señor?", en: "What would you like to drink, sir?" },
      { es: "Les deseamos una feliz Navidad.", en: "We wish you a merry Christmas." },
    ],
    collocations: [{ es: "desear suerte", en: "to wish luck" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-evitar": {
    definitionEs: "Hacer lo necesario para que algo malo no pase, o alejarse de algo.",
    examples: [
      { es: "Evita comer en la calle si estás enfermo.", en: "Avoid eating street food if you're sick." },
      { es: "El doctor me dijo que debo evitar el azúcar.", en: "The doctor told me I should avoid sugar." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-exigir": {
    definitionEs: "Pedir algo con fuerza, porque se tiene derecho o porque es necesario.",
    examples: [
      { es: "Este trabajo exige mucha paciencia y buena organización.", en: "This job requires a lot of patience and good organization." },
      { es: "Los clientes exigieron que les devolvieran su dinero.", en: "The customers demanded their money back." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-2-faltar": {
    definitionEs: "No estar algo o alguien que debería estar; también quedar poco para algo.",
    examples: [
      { es: "Me faltan cinco pesos para el camión.", en: "I'm five pesos short for the bus." },
      { es: "Falta poco para Navidad.", en: "Christmas is almost here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-importar": {
    definitionEs: "Ser algo valioso o interesante para alguien.",
    examples: [
      { es: "No importa, mañana lo terminamos.", en: "It doesn't matter, we'll finish it tomorrow." },
      { es: "A mis papás les importa mucho la escuela.", en: "School really matters to my parents." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-prometer": {
    definitionEs: "Decirle a alguien que de verdad vas a hacer algo.",
    examples: [
      { es: "Mi papá prometió llevarnos a la playa en verano.", en: "My dad promised to take us to the beach this summer." },
      { es: "Prométeme que vas a manejar con cuidado.", en: "Promise me you'll drive carefully." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-reconocer": {
    definitionEs: "Saber quién es alguien al verlo u oírlo; también aceptar que algo es verdad, como un error.",
    examples: [
      { es: "Reconoció que se había equivocado y pidió disculpas.", en: "He admitted he'd been wrong and apologized." },
      { es: "Si no fuera por su voz, no la habría reconocido.", en: "If it weren't for her voice, I wouldn't have recognized her." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-recomendar": {
    definitionEs: "Decirle a alguien que algo es bueno o útil para él.",
    examples: [
      { es: "Mi amiga me recomendó un dentista muy bueno.", en: "My friend recommended a really good dentist." },
      { es: "¿Me recomiendas una película para hoy?", en: "Can you recommend a movie for tonight?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-rogar": {
    definitionEs: "Pedir algo con mucha insistencia y humildad; en avisos formales, pedir con respeto.",
    examples: [
      { es: "Se ruega a los pasajeros no dejar su equipaje sin vigilancia.", en: "Passengers are kindly asked not to leave their luggage unattended." },
      { es: "Le rogó a su hermano que no se fuera sin despedirse.", en: "She begged her brother not to leave without saying goodbye." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-sugerir": {
    definitionEs: "Dar una idea a alguien para que la piense o la use.",
    examples: [
      { es: "¿Qué nos sugieres para la cena de Navidad?", en: "What do you suggest for Christmas dinner?" },
      { es: "El mesero nos sugirió el pescado del día.", en: "The waiter suggested the catch of the day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-suponer": {
    definitionEs: "Creer que algo es cierto aunque no se sepa con seguridad.",
    examples: [
      { es: "Supongo que ya te enteraste de lo que pasó en la oficina.", en: "I suppose you've already heard about what happened at the office." },
      { es: "Supongamos que el proveedor no llega a tiempo: ¿tenemos un plan B?", en: "Let's say the supplier doesn't show up on time: do we have a plan B?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-verbos-3-temer": {
    definitionEs: "Tener miedo de algo, o pensar con preocupación que algo malo puede pasar.",
    examples: [
      { es: "Los vecinos temen que vuelvan a subir las rentas.", en: "The neighbors are afraid the rents will go up again." },
      { es: "Temía que no le alcanzara el dinero para la colegiatura.", en: "She was afraid she wouldn't have enough money for tuition." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Adjetivos útiles -------------------------------------------------------
  "medio-adjetivos-utiles-1-comodo": {
    definitionEs: "Que hace sentir bien al cuerpo, sin dolor ni molestias.",
    examples: [
      { es: "Estos tenis son muy cómodos para caminar.", en: "These sneakers are really comfortable for walking." },
      { es: "¿Estás cómoda en esa silla, abuela?", en: "Are you comfortable in that chair, Grandma?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-incomodo": {
    definitionEs: "Que no hace sentir bien, en el cuerpo o en una situación con otras personas.",
    examples: [
      { es: "Esta silla de la oficina es muy incómoda.", en: "This office chair is really uncomfortable." },
      { es: "Me sentí incómoda en la cena con mis suegros.", en: "I felt awkward at dinner with my in-laws." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-sencillo": {
    definitionEs: "Que no es difícil ni tiene muchos adornos; de una persona, que es humilde y natural.",
    examples: [
      { es: "Aunque gana muy bien, sigue siendo una persona sencilla.", en: "Even though she earns a lot, she's still a down-to-earth person." },
      { es: "Prefirieron una boda sencilla, solo con la familia más cercana.", en: "They chose a simple wedding with just their closest family." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-1-orgulloso": {
    definitionEs: "Que se siente contento por algo bueno que hizo él mismo o alguien cercano.",
    examples: [
      { es: "Mis papás están orgullosos de mí.", en: "My parents are proud of me." },
      { es: "Me siento orgulloso de mi equipo de trabajo.", en: "I'm proud of my team at work." },
    ],
    collocations: [{ es: "estar orgulloso de", en: "to be proud of" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-2-grave": {
    definitionEs: "Que es serio y puede tener malas consecuencias, como una enfermedad o un problema.",
    examples: [
      { es: "El accidente fue grave, pero afortunadamente nadie murió.", en: "The accident was serious, but fortunately nobody died." },
      { es: "Si la situación fuera grave, ya nos habrían avisado.", en: "If the situation were serious, they would have told us by now." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-2-humedo": {
    definitionEs: "Que tiene un poco de agua, o que hay mucha agua en el aire.",
    examples: [
      { es: "La ropa todavía está húmeda.", en: "The clothes are still damp." },
      { es: "Limpia la mesa con un trapo húmedo.", en: "Wipe the table with a damp cloth." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-2-redondo": {
    definitionEs: "Que tiene forma de círculo o de pelota.",
    examples: [
      { es: "Las tortillas son redondas.", en: "Tortillas are round." },
      { es: "Pon el pastel en el plato redondo.", en: "Put the cake on the round plate." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adjetivos-utiles-2-terco": {
    definitionEs: "Que no cambia de idea aunque le den buenas razones.",
    examples: [
      { es: "No seas terca y ve al doctor de una vez.", en: "Don't be stubborn and just go to the doctor already." },
      { es: "Por más que le insistimos, el abuelo siguió terco con la idea de manejar.", en: "However much we insisted, Grandpa stubbornly stuck to the idea of driving." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Personalidad y relaciones ----------------------------------------------
  "medio-personalidad-y-relaciones-compromiso": {
    definitionEs: "Acuerdo de dos personas para casarse; también, obligación que alguien acepta.",
    examples: [
      { es: "Le dio el anillo de compromiso en la playa.", en: "He gave her the engagement ring on the beach." },
      { es: "Su compromiso con el proyecto fue clave para terminarlo a tiempo.", en: "Her commitment to the project was key to finishing it on time." },
    ],
    collocations: [
      { es: "anillo de compromiso", en: "engagement ring" },
      { es: "compromiso con", en: "commitment to" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-abrazo": {
    definitionEs: "Acción de apretar a alguien contra el pecho para mostrar cariño.",
    examples: [
      { es: "Mi hijo me dio un abrazo muy fuerte.", en: "My son gave me a really big hug." },
      { es: "Te mando un abrazo, nos vemos pronto.", en: "Hugs, see you soon." },
    ],
    collocations: [
      { es: "dar un abrazo", en: "to give a hug" },
      { es: "un abrazo fuerte", en: "a big hug" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-consejo": {
    definitionEs: "Idea u opinión que se le da a alguien para ayudarle a decidir.",
    examples: [
      { es: "Mi abuela siempre me da buenos consejos.", en: "My grandma always gives me good advice." },
      { es: "¿Me puedes dar un consejo? No sé qué carrera elegir.", en: "Can you give me some advice? I don't know which major to choose." },
    ],
    collocations: [
      { es: "dar un consejo", en: "to give a piece of advice" },
      { es: "pedir consejo", en: "to ask for advice" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-favor": {
    definitionEs: "Ayuda que se le da a alguien sin pedir nada a cambio.",
    examples: [
      { es: "Te debo un favor por ayudarme con la mudanza.", en: "I owe you one for helping me with the move." },
      { es: "¿Me harías un favor? Necesito que me prestes tu carro.", en: "Could you do me a favor? I need to borrow your car." },
    ],
    collocations: [
      { es: "hacer un favor", en: "to do a favor" },
      { es: "pedir un favor", en: "to ask a favor" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-promesa": {
    definitionEs: "Palabra que alguien da de que hará algo con seguridad.",
    examples: [
      { es: "Le hizo la promesa a su madre de terminar la carrera.", en: "He promised his mother he would finish his degree." },
      { es: "Si no pensabas cumplirla, no debiste hacer esa promesa.", en: "If you weren't planning to keep it, you shouldn't have made that promise." },
    ],
    collocations: [
      { es: "cumplir una promesa", en: "to keep a promise" },
      { es: "hacer una promesa", en: "to make a promise" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-chiste": {
    definitionEs: "Historia corta o frase graciosa que se cuenta para hacer reír.",
    examples: [
      { es: "Los chistes de mi tío funcionan porque los cuenta con una cara muy seria.", en: "My uncle's jokes work because he tells them with a totally straight face." },
      { es: "Ese chiste ya me lo habías contado mil veces.", en: "You'd already told me that joke a thousand times." },
    ],
    collocations: [{ es: "contar un chiste", en: "to tell a joke" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo nuevo (repetía uno de «entender»). Pendiente de validación lingüística especializada [V]." },
  },
  "medio-personalidad-y-relaciones-sorpresa": {
    definitionEs: "Algo que pasa o que se recibe sin esperarlo.",
    examples: [
      { es: "¡Qué sorpresa verte aquí!", en: "What a surprise to see you here!" },
      { es: "Tengo una sorpresa para ti.", en: "I have a surprise for you." },
    ],
    collocations: [
      { es: "fiesta sorpresa", en: "surprise party" },
      { es: "dar una sorpresa", en: "to surprise someone" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Vida y sociedad, ideas abstractas --------------------------------------
  "medio-vida-y-sociedad-juventud": {
    definitionEs: "Época de la vida entre la niñez y la edad adulta.",
    examples: [
      { es: "Mi papá jugaba futbol en su juventud.", en: "My dad played soccer when he was young." },
      { es: "La juventud de hoy usa mucho el celular.", en: "Young people today use their phones a lot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-vida-y-sociedad-vejez": {
    definitionEs: "Última etapa de la vida, cuando una persona tiene muchos años.",
    examples: [
      { es: "Mis abuelos pasan su vejez en un pueblo tranquilo.", en: "My grandparents are spending their old age in a quiet town." },
      { es: "En la vejez es importante caminar todos los días.", en: "In old age it's important to walk every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-vida-y-sociedad-accidente": {
    definitionEs: "Algo malo que pasa sin querer y causa daños o heridas.",
    examples: [
      { es: "Mi tío tuvo un accidente en la moto.", en: "My uncle had an accident on his motorcycle." },
      { es: "Perdón, rompí el vaso; fue un accidente.", en: "Sorry, I broke the glass; it was an accident." },
    ],
    collocations: [{ es: "tener un accidente", en: "to have an accident" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-vida-y-sociedad-anuncio": {
    definitionEs: "Texto, cartel o mensaje que da a conocer algo, como un producto o una noticia.",
    examples: [
      { es: "Pusimos un anuncio para rentar el cuarto.", en: "We put up an ad to rent out the room." },
      { es: "En la carretera hay muchos anuncios enormes.", en: "There are lots of huge billboards along the highway." },
    ],
    collocations: [{ es: "poner un anuncio", en: "to place an ad" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-vida-y-sociedad-comunidad": {
    definitionEs: "Grupo de personas que viven en un lugar o comparten intereses y se apoyan.",
    examples: [
      { es: "La comunidad organizó una colecta para las familias afectadas por la inundación.", en: "The community organized a collection for the families hit by the flood." },
      { es: "Si la comunidad no se hubiera unido, el parque seguiría abandonado.", en: "If the community hadn't pulled together, the park would still be abandoned." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-vida-y-sociedad-contaminacion": {
    definitionEs: "Suciedad en el aire, el agua o la tierra que daña la salud.",
    examples: [
      { es: "La contaminación del río ha matado a muchos peces.", en: "The pollution in the river has killed a lot of fish." },
      { es: "Cuando hay mucha contaminación, a mi hijo le duele la garganta.", en: "When the pollution is bad, my son gets a sore throat." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-ideas-abstractas-memoria": {
    definitionEs: "Capacidad de la mente para guardar y recordar cosas.",
    examples: [
      { es: "Tengo muy mala memoria para las fechas.", en: "I have a really bad memory for dates." },
      { es: "Con los años, mi abuelo perdió la memoria.", en: "Over the years, my grandpa lost his memory." },
    ],
    collocations: [{ es: "tener buena memoria", en: "to have a good memory" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-ideas-abstractas-experiencia": {
    definitionEs: "Lo que aprendes al hacer algo muchas veces o al vivir algo.",
    examples: [
      { es: "Tengo cinco años de experiencia como mesero.", en: "I have five years of experience as a waiter." },
      { es: "Vivir en otro país fue una gran experiencia.", en: "Living in another country was a great experience." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-ideas-abstractas-meta": {
    definitionEs: "Lo que una persona quiere lograr; también, el lugar donde termina una carrera.",
    examples: [
      { es: "Este año cumplí mi meta de correr diez kilómetros.", en: "This year I reached my goal of running ten kilometers." },
      { es: "El primer corredor llegó a la meta en treinta minutos.", en: "The first runner crossed the finish line in thirty minutes." },
    ],
    collocations: [
      { es: "alcanzar una meta", en: "to reach a goal" },
      { es: "cumplir una meta", en: "to meet a goal" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-ideas-abstractas-paciencia": {
    definitionEs: "Capacidad de esperar o aguantar algo difícil sin enojarse.",
    examples: [
      { es: "Con los niños pequeños hay que tener mucha paciencia.", en: "With young children you need a lot of patience." },
      { es: "Se me está acabando la paciencia con este trámite.", en: "I'm running out of patience with this paperwork." },
    ],
    collocations: [
      { es: "tener paciencia", en: "to be patient" },
      { es: "perder la paciencia", en: "to lose patience" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Trabajo y oficina ------------------------------------------------------
  "medio-trabajo-y-oficina-turno": {
    definitionEs: "Horas de trabajo de una persona; también, el momento en que le toca a alguien.",
    examples: [
      { es: "Mi mamá trabaja en el turno de la mañana.", en: "My mom works the morning shift." },
      { es: "Espere su turno, por favor.", en: "Please wait your turn." },
    ],
    collocations: [{ es: "esperar su turno", en: "to wait your turn" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-aumento": {
    definitionEs: "Subida de una cantidad, por ejemplo del sueldo o de los precios.",
    examples: [
      { es: "Con el aumento de la gasolina, todo se ha puesto más caro.", en: "With the rise in gas prices, everything has gotten more expensive." },
      { es: "Si me dieran un aumento, podría pagar una mejor escuela para mis hijos.", en: "If they gave me a raise, I could pay for a better school for my kids." },
    ],
    collocations: [
      { es: "pedir un aumento", en: "to ask for a raise" },
      { es: "aumento de sueldo", en: "pay raise" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-prestaciones": {
    definitionEs: "En México, lo que da un trabajo además del sueldo, como seguro médico, aguinaldo y vacaciones.",
    examples: [
      { es: "Este trabajo paga menos, pero tiene buenas prestaciones.", en: "This job pays less, but it has good benefits." },
      { es: "¿El puesto incluye prestaciones de ley?", en: "Does the position come with the legally required benefits?" },
    ],
    collocations: [{ es: "prestaciones de ley", en: "legally required benefits" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-jubilacion": {
    definitionEs: "Momento en que una persona deja de trabajar por su edad y recibe una pensión.",
    examples: [
      { es: "Después de su jubilación, mi tío se fue a vivir a Veracruz.", en: "After he retired, my uncle moved to Veracruz." },
      { es: "Me faltan diez años para la jubilación.", en: "I have ten years left until retirement." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-entrevista": {
    definitionEs: "Reunión en la que alguien hace preguntas a otra persona, por ejemplo para darle un trabajo.",
    examples: [
      { es: "¿Cómo te fue en la entrevista?", en: "How did the interview go?" },
      { es: "Vi una entrevista con el alcalde en la tele.", en: "I saw an interview with the mayor on TV." },
    ],
    collocations: [{ es: "entrevista de trabajo", en: "job interview" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-curriculum": {
    definitionEs: "Documento con tus estudios y trabajos anteriores que entregas para buscar empleo.",
    examples: [
      { es: "Actualicé mi currículum antes de la entrevista.", en: "I updated my résumé before the interview." },
      { es: "Ya mandé mi currículum a tres empresas.", en: "I've already sent my résumé to three companies." },
    ],
    collocations: [{ es: "mandar el currículum", en: "to send your résumé" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-trabajo-y-oficina-pantalla": {
    definitionEs: "Parte plana de un aparato, como la tele o el celular, donde se ven las imágenes.",
    examples: [
      { es: "Baja el brillo de la pantalla, que me lastima los ojos.", en: "Turn down the screen brightness, it's hurting my eyes." },
      { es: "La pantalla de mi computadora está muy sucia.", en: "My computer screen is really dirty." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado al sentido de la tarjeta (pantalla, no televisor). Pendiente de validación lingüística especializada [V]." },
  },

  // Casa y vida diaria -----------------------------------------------------
  "medio-casa-y-vida-diaria-renta": {
    definitionEs: "Dinero que pagas cada mes por vivir en un lugar o usar algo que no es tuyo.",
    examples: [
      { es: "La renta subió otra vez este año.", en: "The rent went up again this year." },
      { es: "¿Cuánto pagas de renta?", en: "How much do you pay in rent?" },
    ],
    collocations: [
      { es: "pagar la renta", en: "to pay the rent" },
      { es: "casa en renta", en: "house for rent" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-casa-y-vida-diaria-vecinos": {
    definitionEs: "Personas que viven cerca de tu casa, en la misma calle o edificio.",
    examples: [
      { es: "Invitamos a todos los vecinos a la posada.", en: "We invited all the neighbors to the posada." },
      { es: "Los vecinos se juntaron para limpiar el parque.", en: "The neighbors got together to clean up the park." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo nuevo (repetía uno de «vecino»). Pendiente de validación lingüística especializada [V]." },
  },
  "medio-casa-y-vida-diaria-sacar-la-basura": {
    definitionEs: "Llevar afuera los desechos de la casa para que se los lleven.",
    examples: [
      { es: "Hoy te toca sacar la basura.", en: "It's your turn to take out the trash today." },
      { es: "Mi hijo saca la basura todas las noches.", en: "My son takes out the trash every night." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Comida y cocina --------------------------------------------------------
  "medio-comida-y-cocina-1-ingrediente": {
    definitionEs: "Cada cosa que se usa para preparar un platillo.",
    examples: [
      { es: "Este pastel solo tiene cuatro ingredientes.", en: "This cake has only four ingredients." },
      { es: "Compré los ingredientes para el pozole.", en: "I bought the ingredients for the pozole." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-1-pizca": {
    definitionEs: "Cantidad muy pequeña de algo, como la sal que cabe entre dos dedos.",
    examples: [
      { es: "Échale una pizca de azúcar a la salsa.", en: "Add a pinch of sugar to the salsa." },
      { es: "Esta sopa no tiene ni una pizca de sal.", en: "This soup doesn't have even a pinch of salt." },
    ],
    collocations: [{ es: "una pizca de sal", en: "a pinch of salt" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-1-freir": {
    definitionEs: "Cocinar algo en aceite muy caliente.",
    examples: [
      { es: "Mi mamá fríe los plátanos con poquito aceite.", en: "My mom fries the plantains in a little oil." },
      { es: "Vamos a freír papas para la comida.", en: "We're going to fry potatoes for lunch." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-1-hervir": {
    definitionEs: "Calentar un líquido hasta que salen burbujas.",
    examples: [
      { es: "El agua ya está hirviendo.", en: "The water's already boiling." },
      { es: "Hierve las papas veinte minutos.", en: "Boil the potatoes for twenty minutes." },
    ],
    collocations: [{ es: "poner a hervir", en: "to bring to a boil" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-comida-y-cocina-1-mezclar": {
    definitionEs: "Juntar dos o más cosas para que formen una sola.",
    examples: [
      { es: "Mezclamos la pintura blanca con la azul.", en: "We mixed the white paint with the blue." },
      { es: "No mezcles la ropa blanca con la de color.", en: "Don't mix the whites with the colors." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Salud, emociones, viajes -----------------------------------------------
  "medio-salud-y-bienestar-operacion": {
    definitionEs: "Trabajo en el que un médico abre el cuerpo para curar algo.",
    examples: [
      { es: "La operación de mi papá será el próximo martes.", en: "My dad's operation will be next Tuesday." },
      { es: "Después de la operación, tendrás que descansar dos semanas.", en: "After the operation, you'll have to rest for two weeks." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-presion": {
    definitionEs: "Fuerza con la que corre la sangre en el cuerpo; los médicos la miden.",
    examples: [
      { es: "La enfermera me tomó la presión.", en: "The nurse took my blood pressure." },
      { es: "Hoy tengo la presión baja y me siento débil.", en: "My blood pressure is low today and I feel weak." },
    ],
    collocations: [
      { es: "tomar la presión", en: "to take someone's blood pressure" },
      { es: "presión alta", en: "high blood pressure" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-mareo": {
    definitionEs: "Sensación de que todo da vueltas, a veces con ganas de vomitar.",
    examples: [
      { es: "En la lancha me dio mucho mareo.", en: "I got really seasick on the boat." },
      { es: "Si sientes mareo, siéntate un momento.", en: "If you feel dizzy, sit down for a moment." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-salud-y-bienestar-recuperarse": {
    definitionEs: "Volver a estar bien después de una enfermedad, un golpe o un problema.",
    examples: [
      { es: "Mi tío ya se recuperó de la operación.", en: "My uncle has already recovered from the operation." },
      { es: "Ojalá te recuperes pronto.", en: "I hope you recover soon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-emociones-alivio": {
    definitionEs: "Sensación de calma cuando termina un dolor, un miedo o una preocupación.",
    examples: [
      { es: "¡Qué alivio que llegaste bien!", en: "What a relief you got here safely!" },
      { es: "Esta pomada me dio alivio para el dolor de espalda.", en: "This ointment gave me relief for my back pain." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-viajes-habitacion": {
    definitionEs: "Cuarto de un hotel o de una casa, sobre todo para dormir.",
    examples: [
      { es: "La habitación tiene dos camas y un baño.", en: "The room has two beds and a bathroom." },
      { es: "Reservé una habitación para tres noches.", en: "I booked a room for three nights." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-viajes-caseta": {
    definitionEs: "Lugar en la autopista donde se paga para poder pasar.",
    examples: [
      { es: "Pagamos tres casetas para llegar a Querétaro.", en: "We paid three tolls to get to Querétaro." },
      { es: "Hay mucha fila en la caseta.", en: "There's a long line at the toll booth." },
    ],
    collocations: [
      { es: "caseta de cobro", en: "toll booth" },
      { es: "pagar la caseta", en: "to pay the toll" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Adverbios --------------------------------------------------------------
  "medio-adverbios-realmente": {
    definitionEs: "De verdad; sin duda.",
    examples: [
      { es: "La comida estuvo realmente buena.", en: "The food was really good." },
      { es: "Realmente no sé qué hacer.", en: "I really don't know what to do." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-generalmente": {
    definitionEs: "Casi siempre; en la mayoría de los casos.",
    examples: [
      { es: "Generalmente me levanto a las seis.", en: "I generally get up at six." },
      { es: "En diciembre generalmente hace frío en la noche.", en: "In December it's generally cold at night." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-rapidamente": {
    definitionEs: "De manera veloz; en poco tiempo.",
    examples: [
      { es: "Los bomberos llegaron rápidamente.", en: "The firefighters arrived quickly." },
      { es: "Terminé la tarea rápidamente para salir a jugar.", en: "I finished my homework quickly so I could go out and play." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-lentamente": {
    definitionEs: "Poco a poco; sin prisa y con poca velocidad.",
    examples: [
      { es: "La abuela subió la escalera lentamente.", en: "Grandma slowly climbed the stairs." },
      { es: "El río corre lentamente por el pueblo.", en: "The river flows slowly through the town." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-facilmente": {
    definitionEs: "Sin mucho esfuerzo ni problemas.",
    examples: [
      { es: "Mi hija aprende los idiomas fácilmente.", en: "My daughter picks up languages easily." },
      { es: "Desde la plaza se llega fácilmente al mercado.", en: "You can easily get to the market from the square." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-actualmente": {
    definitionEs: "En este momento; en la época de ahora.",
    examples: [
      { es: "Actualmente vivimos en Querétaro.", en: "We currently live in Querétaro." },
      { es: "Actualmente, mucha gente trabaja desde casa.", en: "Nowadays, lots of people work from home." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-en-realidad": {
    definitionEs: "Sirve para decir lo que de verdad pasa, aunque parezca otra cosa.",
    examples: [
      { es: "Dice que no le importa, pero en realidad está triste.", en: "She says she doesn't care, but actually she's sad." },
      { es: "En realidad no tengo hambre, solo quiero un café.", en: "Actually, I'm not hungry; I just want a coffee." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-despacio": {
    definitionEs: "Sin prisa; a poca velocidad.",
    examples: [
      { es: "Habla más despacio, por favor.", en: "Speak more slowly, please." },
      { es: "Caminamos despacio por el centro.", en: "We strolled slowly around downtown." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-adverbios-mas-bien": {
    definitionEs: "Sirve para corregir o precisar lo que se acaba de decir.",
    examples: [
      { es: "No es que no quiera ir; más bien, no tengo dinero esta semana.", en: "It's not that I don't want to go; it's more that I'm out of money this week." },
      { es: "El departamento no es chico, más bien es acogedor.", en: "The apartment isn't small; it's cozy, rather." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Expresiones con tener, hacer y dar; falsos amigos ----------------------
  "medio-expresiones-con-tener-hacer-y-dar-hacer-fila": {
    definitionEs: "En México, esperar en orden detrás de otras personas para que te atiendan.",
    examples: [
      { es: "Tuvimos que hacer fila una hora para entrar al concierto.", en: "We had to wait in line for an hour to get into the concert." },
      { es: "Siempre hago fila en el banco los viernes.", en: "I always wait in line at the bank on Fridays." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-expresiones-con-tener-hacer-y-dar-echarle-ganas": {
    definitionEs: "En lenguaje coloquial mexicano, poner mucho esfuerzo y entusiasmo en algo.",
    examples: [
      { es: "Le eché muchas ganas a la entrevista y me dieron el trabajo.", en: "I gave the interview everything I had, and they gave me the job." },
      { es: "Voy a echarle ganas para pasar el examen de manejo.", en: "I'm going to put real effort in to pass my driving test." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural, con verbo conjugado. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-expresiones-con-tener-hacer-y-dar-tomar-una-decision": {
    definitionEs: "Elegir entre dos o más opciones después de pensarlo.",
    examples: [
      { es: "Me costó mucho tomar una decisión sobre la mudanza.", en: "It was really hard for me to make a decision about the move." },
      { es: "Si yo fuera tú, tomaría una decisión cuanto antes.", en: "If I were you, I'd make a decision as soon as possible." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-falsos-amigos-asistir": {
    definitionEs: "Ir a un lugar o a un evento, como una clase o una reunión.",
    examples: [
      { es: "Mis papás no asistieron a la junta de la escuela.", en: "My parents didn't attend the school meeting." },
      { es: "Asisto a clases de inglés los martes.", en: "I attend English classes on Tuesdays." },
    ],
    collocations: [
      { es: "asistir a clases", en: "to attend classes" },
      { es: "asistir a una reunión", en: "to attend a meeting" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
