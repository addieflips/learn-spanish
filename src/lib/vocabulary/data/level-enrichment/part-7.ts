// Part 7 of the level enrichment: A2–C1 senses (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_7: Record<string, LevelEnrichment> = {
  "medio-mas-sustantivos-aviso": {
    definitionEs: "Nota o letrero con información importante para la gente.",
    examples: [
      { es: "En la puerta de la escuela hay un aviso para los papás.", en: "There's a notice for parents on the school door." },
      { es: "Cortaron la luz sin previo aviso.", en: "They cut the power without warning." },
    ],
    collocations: [{ es: "sin previo aviso", en: "without warning" }, { es: "poner un aviso", en: "to put up a notice" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-fila": {
    definitionEs: "Grupo de personas que esperan su turno una detrás de otra; también, línea de asientos.",
    examples: [
      { es: "En el banco había una fila muy larga.", en: "There was a really long line at the bank." },
      { es: "Siempre me siento en la primera fila de la clase.", en: "I always sit in the front row in class." },
    ],
    collocations: [{ es: "hacer fila", en: "to wait in line" }, { es: "formarse en la fila", en: "to get in line" }, { es: "la primera fila", en: "the front row" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-siglo": {
    definitionEs: "Periodo de cien años.",
    examples: [
      { es: "En el museo vimos ropa del siglo diecinueve.", en: "At the museum we saw clothes from the nineteenth century." },
      { es: "Esa casa de mis abuelos tiene más de un siglo.", en: "My grandparents' house is more than a century old." },
    ],
    collocations: [{ es: "hace un siglo", en: "a century ago" }, { es: "a principios del siglo", en: "at the beginning of the century" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-identificacion": {
    definitionEs: "Documento oficial con tu foto y tu nombre que muestra quién eres.",
    examples: [
      { es: "En el banco me pidieron una identificación.", en: "At the bank they asked me for ID." },
      { es: "Se me olvidó mi identificación en la casa.", en: "I left my ID at home." },
    ],
    collocations: [{ es: "identificación oficial", en: "official ID" }, { es: "pedir una identificación", en: "to ask for ID" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-tramite": {
    definitionEs: "Serie de pasos y papeles que haces en una oficina para conseguir algo oficial.",
    examples: [
      { es: "Fui a la oficina a hacer un trámite para mi pasaporte.", en: "I went to the office to do the paperwork for my passport." },
      { es: "Los trámites del carro son muy lentos.", en: "The car paperwork is really slow." },
    ],
    collocations: [{ es: "hacer un trámite", en: "to do paperwork / go through a procedure" }, { es: "trámite en línea", en: "online procedure" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-formulario": {
    definitionEs: "Hoja con preguntas y espacios en blanco que llenas con tus datos.",
    examples: [
      { es: "En la escuela me dieron un formulario para inscribir a mi hijo.", en: "At the school they gave me a form to enroll my son." },
      { es: "Llené el formulario en línea desde mi celular.", en: "I filled out the form online on my phone." },
    ],
    collocations: [{ es: "llenar un formulario", en: "to fill out a form" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-mas-sustantivos-requisito": {
    definitionEs: "Cosa que necesitas tener o hacer para poder conseguir algo, como un papel o un permiso.",
    examples: [
      { es: "Hablar inglés es un requisito para ese trabajo.", en: "Speaking English is a requirement for that job." },
      { es: "Ya tengo todos los requisitos para sacar mi pasaporte.", en: "I already have everything I need to get my passport." },
    ],
    collocations: [{ es: "cumplir los requisitos", en: "to meet the requirements" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-conectores-asi-que": {
    definitionEs: "Sirve para presentar el resultado de lo que se acaba de decir.",
    examples: [
      { es: "No tenía dinero, así que me quedé en casa.", en: "I didn't have any money, so I stayed home." },
      { es: "El jefe no vino, así que se canceló la junta.", en: "The boss didn't come, so the meeting was canceled." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-conectores-ya-que": {
    definitionEs: "Sirve para dar la causa de algo, casi siempre una causa que el otro conoce.",
    examples: [
      { es: "Ya que vas a la tienda, cómprame unas tortillas.", en: "Since you're going to the store, buy me some tortillas." },
      { es: "No hubo clases ya que no había luz en la escuela.", en: "There were no classes since there was no power at the school." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-conectores-en-cambio": {
    definitionEs: "Sirve para mostrar que lo siguiente es muy distinto de lo anterior.",
    examples: [
      { es: "El centro es muy ruidoso; mi colonia, en cambio, es tranquila.", en: "Downtown is really noisy; my neighborhood, on the other hand, is quiet." },
      { es: "Este celular es caro; ese, en cambio, cuesta la mitad.", en: "This phone is expensive; that one, on the other hand, costs half as much." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-conectores-es-decir": {
    definitionEs: "Sirve para explicar con otras palabras lo que se acaba de mencionar.",
    examples: [
      { es: "La reunión es en dos semanas, es decir, el quince de marzo.", en: "The meeting is in two weeks, that is, on March fifteenth." },
      { es: "El precio de la gasolina subió un diez por ciento, es decir, casi dos pesos por litro.", en: "The price of gas went up ten percent, that is, almost two pesos a liter." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-maquillarse": {
    definitionEs: "Ponerse pintura y otros productos en la cara para verse mejor.",
    examples: [
      { es: "Mi hermana se maquilló para la boda de su amiga.", en: "My sister put on makeup for her friend's wedding." },
      { es: "Antes de la foto, me maquillo un poco.", en: "Before the photo, I put on a little makeup." },
    ],
    collocations: [{ es: "maquillarse los ojos", en: "to put on eye makeup" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-rasurarse": {
    definitionEs: "Cortarse los pelos de la cara o del cuerpo muy cerca de la piel.",
    examples: [
      { es: "Mi papá se rasura todas las mañanas.", en: "My dad shaves every morning." },
      { es: "Rasúrate antes de la foto de la boda.", en: "Shave before the wedding photo." },
    ],
    collocations: [{ es: "rasurarse la barba", en: "to shave one's beard" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-secarse": {
    definitionEs: "Quitarse el agua del cuerpo con una toalla o con aire.",
    examples: [
      { es: "Después de nadar, los niños se secaron con una toalla.", en: "After swimming, the kids dried off with a towel." },
      { es: "Me seco el pelo con la secadora.", en: "I dry my hair with the hair dryer." },
    ],
    collocations: [{ es: "secarse el pelo", en: "to dry one's hair" }, { es: "secarse las manos", en: "to dry one's hands" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-quitarse": {
    definitionEs: "Dejar de llevar puesta una prenda de ropa, los zapatos o los lentes.",
    examples: [
      { es: "Me quito los lentes para dormir.", en: "I take off my glasses to sleep." },
      { es: "Hace calor, quítate la chamarra.", en: "It's hot, take off your jacket." },
    ],
    collocations: [{ es: "quitarse los zapatos", en: "to take off one's shoes" }, { es: "quitarse los lentes", en: "to take off one's glasses" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-ponerse": {
    definitionEs: "Vestirse con una prenda de ropa, zapatos o algo que se lleva encima.",
    examples: [
      { es: "Siempre me pongo los lentes para leer.", en: "I always put on my glasses to read." },
      { es: "Ponte los zapatos, ya nos vamos.", en: "Put your shoes on, we're leaving." },
    ],
    collocations: [{ es: "ponerse los zapatos", en: "to put on one's shoes" }, { es: "ponerse la ropa", en: "to get dressed" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-irse": {
    definitionEs: "Salir de un lugar para ir a otro.",
    examples: [
      { es: "¿A qué hora se van tus primos?", en: "What time are your cousins leaving?" },
      { es: "Ya nos vamos, gracias por la comida.", en: "We're off now, thanks for the meal." },
    ],
    collocations: [{ es: "irse de viaje", en: "to go away on a trip" }, { es: "irse temprano", en: "to leave early" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-apurarse": {
    definitionEs: "Hacer algo más rápido porque hay poco tiempo.",
    examples: [
      { es: "Nos apuramos para no perder el camión.", en: "We hurried so we wouldn't miss the bus." },
      { es: "Apúrense, niños, ya va a sonar la campana.", en: "Hurry up, kids, the bell's about to ring." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "medio-verbos-de-la-vida-diaria-mandar-un-mensaje": {
    definitionEs: "Escribir una nota corta en el celular y enviarla a otra persona.",
    examples: [
      { es: "Voy a mandar un mensaje al grupo de la familia.", en: "I'm going to send a message to the family group chat." },
      { es: "¿Le puedes mandar un mensaje a tu papá?", en: "Can you text your dad?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-casuales-como-ves": {
    definitionEs: "Se dice para pedir la opinión de alguien sobre una idea o un plan.",
    examples: [
      { es: "Pienso cambiarme de trabajo el próximo año, ¿cómo ves?", en: "I'm thinking of changing jobs next year. What do you think?" },
      { es: "—Quiero pintar la sala de azul, ¿cómo ves? —Me parece buena idea.", en: "—I want to paint the living room blue. What do you think? —Sounds like a good idea." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-me-hace-el-favor-de": {
    definitionEs: "Sirve para pedir algo con mucha cortesía a alguien que tratas de usted.",
    examples: [
      { es: "Señora, ¿me hace el favor de pasarme la sal?", en: "Ma'am, would you please pass me the salt?" },
      { es: "Licenciada, ¿me hace el favor de firmar aquí?", en: "Would you please sign here, ma'am?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-de-parte-de-quien": {
    definitionEs: "Sirve para preguntar quién llama por teléfono o quién busca a alguien.",
    examples: [
      { es: "—¿Está el licenciado Ruiz? —¿De parte de quién?", en: "—Is Mr. Ruiz there? —Who's calling?" },
      { es: "Sí, ahorita le aviso. ¿De parte de quién?", en: "Sure, I'll let him know right away. Who should I say is here?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-ahorita-se-lo-paso": {
    definitionEs: "Se dice por teléfono para avisar que vas a dar el aparato a la persona que buscan.",
    examples: [
      { es: "—¿Está tu mamá? —Sí, ahorita se la paso.", en: "—Is your mom there? —Yes, I'll put her on." },
      { es: "Un momento, señor, ahorita se lo paso.", en: "One moment, sir, I'll put him on." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-cortesia-y-rituales-tan-temprano": {
    definitionEs: "Se dice por cortesía cuando un invitado anuncia que ya se va de la casa.",
    examples: [
      { es: "—Ya nos vamos. —¿Tan temprano? Quédense a cenar.", en: "—We're heading out. —So early? Stay for dinner." },
      { es: "¿Tan temprano te vas? Todavía hay pastel.", en: "You're leaving so early? There's still cake." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-tantito": {
    definitionEs: "En México, una cantidad pequeña o un momento corto; sirve para pedir algo con suavidad.",
    examples: [
      { es: "¿Me das tantito más de arroz?", en: "Can you give me a little more rice?" },
      { es: "Súbele tantito al radio, por favor.", en: "Turn the radio up a little, please." },
    ],
    collocations: [{ es: "tantito más", en: "a little bit more" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-esperame-tantito": {
    definitionEs: "Se dice para pedir a alguien de confianza que te dé un momento.",
    examples: [
      { es: "Espérame tantito, voy por mi chamarra.", en: "Wait a sec, I'm going to get my jacket." },
      { es: "—¿Ya estás lista? —Espérame tantito, me falta peinarme.", en: "—Are you ready? —Wait a sec, I still have to do my hair." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-un-ratito": {
    definitionEs: "Tiempo corto, aunque no se sabe exactamente cuánto.",
    examples: [
      { es: "Pásale, siéntate un ratito y platicamos.", en: "Come on in, sit down for a little while and we'll chat." },
      { es: "El doctor dijo que lo esperáramos un ratito, pero pasó casi una hora.", en: "The doctor said to wait a little while, but almost an hour went by." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-me-haces-un-favorcito": {
    definitionEs: "Sirve para pedir ayuda a alguien de confianza de una forma suave y cariñosa.",
    examples: [
      { es: "Oye, ¿me haces un favorcito? Pásame el control de la tele.", en: "Hey, can you do me a little favor? Hand me the TV remote." },
      { es: "Mija, ¿me haces un favorcito? Ve a la tienda por tortillas.", en: "Sweetie, can you do me a little favor? Go to the store for tortillas." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-es-que": {
    definitionEs: "Sirve para empezar a dar una excusa o explicar por qué pasó algo.",
    examples: [
      { es: "—¿Por qué no hiciste la tarea? —Es que estaba enfermo.", en: "—Why didn't you do your homework? —It's just that I was sick." },
      { es: "Perdón por llegar tarde, es que había mucho tráfico.", en: "Sorry I'm late, it's just that there was a lot of traffic." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-muletillas-y-diminutivos-como-que": {
    definitionEs: "En lenguaje coloquial, sirve para suavizar una opinión o decir algo con poca seguridad.",
    examples: [
      { es: "Ese restaurante como que ya no me gusta tanto.", en: "I kind of don't like that restaurant so much anymore." },
      { es: "Tu primo como que anda medio raro, ¿no crees?", en: "Your cousin's acting kind of weird, don't you think?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-palabras-del-nahuatl-chapulin": {
    definitionEs: "Insecto verde o café que salta mucho; en Oaxaca se come tostado.",
    examples: [
      { es: "En el jardín había un chapulín enorme.", en: "There was a huge grasshopper in the garden." },
      { es: "Mi tía trajo chapulines de Oaxaca para botanear.", en: "My aunt brought grasshoppers from Oaxaca to snack on." },
    ],
    collocations: [{ es: "chapulines tostados", en: "toasted grasshoppers" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-en-la-calle-el-camion-de-la-basura": {
    definitionEs: "Vehículo grande que recoge los desechos de las casas de una colonia.",
    examples: [
      { es: "Corrí con las bolsas porque ya se iba el camión de la basura.", en: "I ran out with the bags because the garbage truck was already leaving." },
      { es: "En mi colonia el camión de la basura no ha pasado desde el lunes y ya huele mal.", en: "The garbage truck hasn't come through my neighborhood since Monday, and it already smells bad." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-ojo-espana-y-doble-sentido-padre-chido": {
    definitionEs: "En México, que gusta mucho por ser bonito o divertido. Se usa en conversación; la segunda forma es más coloquial.",
    examples: [
      { es: "Estuvo bien padre el concierto de anoche.", en: "Last night's concert was really cool." },
      { es: "¡Qué chida está tu chamarra! ¿Dónde la compraste?", en: "Your jacket's so cool! Where did you buy it?" },
    ],
    collocations: [{ es: "¡Qué padre!", en: "How cool!" }, { es: "bien padre", en: "really cool" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Signos de exclamación añadidos. Pendiente de validación lingüística especializada [V]." },
  },
  "local-ojo-espana-y-doble-sentido-bueno": {
    definitionEs: "En México, se dice al contestar el teléfono.",
    examples: [
      { es: "¿Bueno? Sí, aquí es la casa de los Martínez.", en: "Hello? Yes, this is the Martínez residence." },
      { es: "¿Bueno? ¿Bueno? No se oye nada, voy a colgar.", en: "Hello? Hello? I can't hear anything, I'm going to hang up." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "local-ojo-espana-y-doble-sentido-blanquillos": {
    definitionEs: "En México, forma educada de llamar a los huevos de gallina que se usan en la cocina.",
    examples: [
      { es: "En el mercado, la docena de blanquillos cuesta cuarenta pesos.", en: "At the market, a dozen eggs costs forty pesos." },
      { es: "De desayunar hay blanquillos con jamón y frijoles.", en: "For breakfast there are eggs with ham and beans." },
    ],
    collocations: [{ es: "una docena de blanquillos", en: "a dozen eggs" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición precisa el uso cortés. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-preterito-tuve-que-cancelar-la-cita": {
    definitionEs: "Sirve para decir que una obligación te hizo suspender un encuentro planeado.",
    examples: [
      { es: "Me enfermé y tuve que cancelar la cita con el dentista.", en: "I got sick and had to cancel my dentist appointment." },
      { es: "Perdón, doctora, tuve que cancelar la cita por el trabajo.", en: "Sorry, doctor, I had to cancel the appointment because of work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-preterito-le-di-el-regalo-a-mi-mama": {
    definitionEs: "Sirve para contar que entregaste un regalo a tu mamá.",
    examples: [
      { es: "Ayer le di el regalo a mi mamá y le encantó.", en: "Yesterday I gave my mom the gift and she loved it." },
      { es: "Ya le di el regalo a mi mamá; ahora falta la tarjeta.", en: "I already gave my mom the gift; now I just need the card." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-preterito-vinieron-mis-primos-a-visitarnos": {
    definitionEs: "Sirve para contar que unos familiares llegaron a tu casa para verte.",
    examples: [
      { es: "El domingo vinieron mis primos a visitarnos desde Puebla.", en: "On Sunday my cousins came from Puebla to visit us." },
      { es: "En Navidad vinieron mis primos a visitarnos y jugamos toda la tarde.", en: "At Christmas my cousins came to visit us and we played all afternoon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-preterito-por-que-no-viniste-a-la-fiesta": {
    definitionEs: "Sirve para preguntar a un amigo la razón por la que faltó a una celebración.",
    examples: [
      { es: "Oye, Luis, ¿por qué no viniste a la fiesta?", en: "Hey, Luis, why didn't you come to the party?" },
      { es: "Te esperamos toda la noche. ¿Por qué no viniste a la fiesta?", en: "We waited for you all night. Why didn't you come to the party?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-cuando-era-nina-vivia-en-un-rancho": {
    definitionEs: "Sirve para contar dónde vivías en tu infancia.",
    examples: [
      { es: "Cuando era niña, vivía en un rancho y tenía un caballo.", en: "When I was a girl, I lived on a ranch and had a horse." },
      { es: "Mi mamá siempre dice: «Cuando era niña, vivía en un rancho».", en: "My mom always says, \"When I was a girl, I lived on a ranch.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-todos-los-veranos-ibamos-a-la-playa": {
    definitionEs: "Sirve para contar algo que tu familia hacía cada año en vacaciones.",
    examples: [
      { es: "De niños, todos los veranos íbamos a la playa en Veracruz.", en: "As kids, we went to the beach in Veracruz every summer." },
      { es: "Todos los veranos íbamos a la playa con mis tíos.", en: "Every summer we used to go to the beach with my aunt and uncle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-mi-abuela-hacia-tortillas-a-mano": {
    definitionEs: "Sirve para recordar algo que una persona mayor de tu familia hacía con frecuencia.",
    examples: [
      { es: "Mi abuela hacía tortillas a mano todas las mañanas.", en: "My grandmother used to make tortillas by hand every morning." },
      { es: "Cuando yo era chico, mi abuela hacía tortillas a mano en el comal.", en: "When I was little, my grandmother made tortillas by hand on the griddle." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-de-chico-jugaba-futbol-todos-los-dias": {
    definitionEs: "Sirve para contar un deporte que practicabas siempre en tu infancia.",
    examples: [
      { es: "De chico jugaba futbol todos los días con mis vecinos.", en: "As a kid I played soccer every day with my neighbors." },
      { es: "Mi papá dice que de chico jugaba futbol todos los días.", en: "My dad says that as a kid he played soccer every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-antes-trabajaba-en-un-banco": {
    definitionEs: "Sirve para decir dónde tenías empleo en el pasado.",
    examples: [
      { es: "Antes trabajaba en un banco; ahora tengo mi propia tienda.", en: "I used to work at a bank; now I have my own store." },
      { es: "Mi tío antes trabajaba en un banco en el centro.", en: "My uncle used to work at a bank downtown." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-la-casa-era-grande-y-tenia-un-jardin": {
    definitionEs: "Sirve para describir cómo era una vivienda en el pasado.",
    examples: [
      { es: "La casa era grande y tenía un jardín con un árbol de limón.", en: "The house was big and had a garden with a lime tree." },
      { es: "—¿Cómo era tu casa en Puebla? —La casa era grande y tenía un jardín.", en: "—What was your house in Puebla like? —The house was big and had a garden." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-el-imperfecto-donde-vivias-antes": {
    definitionEs: "Sirve para preguntar a alguien en qué lugar tenía su casa en el pasado.",
    examples: [
      { es: "Eres nuevo en la colonia, ¿no? ¿Dónde vivías antes?", en: "You're new in the neighborhood, right? Where did you live before?" },
      { es: "—¿Dónde vivías antes? —En Toluca, con mis papás.", en: "—Where did you live before? —In Toluca, with my parents." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-viste-mi-celular-no-no-lo-vi": {
    definitionEs: "Sirve para preguntar por algo perdido y contestar que no lo encontraste.",
    examples: [
      { es: "—¿Viste mi celular? —No, no lo vi. ¿Ya buscaste en la cocina?", en: "—Did you see my phone? —No, I didn't see it. Did you check the kitchen?" },
      { es: "—Mamá, ¿viste mi celular? —No, no lo vi.", en: "—Mom, did you see my phone? —No, I didn't see it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-tienes-las-llaves-si-aqui-las-tengo": {
    definitionEs: "Sirve para preguntar si alguien trae las llaves y contestar que sí.",
    examples: [
      { es: "—¿Tienes las llaves del carro? —Sí, aquí las tengo.", en: "—Do you have the car keys? —Yes, I have them here." },
      { es: "—Ya nos vamos. ¿Tienes las llaves? —Sí, aquí las tengo.", en: "—We're leaving. Do you have the keys? —Yes, I've got them here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-le-dije-la-verdad": {
    definitionEs: "Sirve para contar que hablaste con honestidad a otra persona.",
    examples: [
      { es: "Le dije la verdad a mi maestra: no hice la tarea.", en: "I told my teacher the truth: I didn't do the homework." },
      { es: "Rompí el vaso, pero le dije la verdad a mi papá.", en: "I broke the glass, but I told my dad the truth." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-les-mande-un-mensaje-a-todos": {
    definitionEs: "Sirve para contar que escribiste lo mismo a varias personas por el celular.",
    examples: [
      { es: "Les mandé un mensaje a todos para cambiar la hora de la junta.", en: "I sent everyone a message to change the meeting time." },
      { es: "Ya les mandé un mensaje a todos los primos.", en: "I already sent all the cousins a message." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-te-lo-explico-otra-vez": {
    definitionEs: "Sirve para ofrecer repetir una explicación a alguien que no entendió.",
    examples: [
      { es: "No te preocupes, te lo explico otra vez más despacio.", en: "Don't worry, I'll explain it to you again more slowly." },
      { es: "¿No quedó claro? Te lo explico otra vez con un ejemplo.", en: "Wasn't it clear? I'll explain it again with an example." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-se-lo-di-a-mi-jefe": {
    definitionEs: "Sirve para contar que entregaste algo a la persona que manda en tu trabajo.",
    examples: [
      { es: "—¿Dónde está el reporte? —Ya se lo di a mi jefe.", en: "—Where's the report? —I already gave it to my boss." },
      { es: "Terminé el informe ayer y se lo di a mi jefe en la mañana.", en: "I finished the report yesterday and gave it to my boss in the morning." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-me-lo-prestas": {
    definitionEs: "Sirve para pedir a un amigo que te deje usar algo por un tiempo.",
    examples: [
      { es: "Qué bonito libro. ¿Me lo prestas?", en: "What a nice book. Can I borrow it?" },
      { es: "Se me olvidó mi cargador. ¿Me lo prestas?", en: "I forgot my charger. Can I borrow yours?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-pronombres-de-objeto-compraselo-le-va-a-encantar": {
    definitionEs: "Sirve para animar a alguien a comprar algo como regalo para otra persona.",
    examples: [
      { es: "¿Ese collar para tu mamá? Cómpraselo, le va a encantar.", en: "That necklace for your mom? Buy it for her, she'll love it." },
      { es: "Mira ese balón para tu sobrino. Cómpraselo, le va a encantar.", en: "Look at that ball for your nephew. Buy it for him, he'll love it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-me-duele-me-falta-me-queda-me-falta-un-ingrediente": {
    definitionEs: "Sirve para decir que no tienes una de las cosas necesarias para cocinar algo.",
    examples: [
      { es: "No puedo hacer el pastel; me falta un ingrediente.", en: "I can't make the cake; I'm missing one ingredient." },
      { es: "Voy a la tienda, me falta un ingrediente para la salsa.", en: "I'm going to the store, I'm missing an ingredient for the salsa." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-me-duele-me-falta-me-queda-me-queda-chico-el-pantalon": {
    definitionEs: "Sirve para decir que una prenda es demasiado pequeña para tu cuerpo.",
    examples: [
      { es: "Ya crecí mucho; me queda chico el pantalón de la escuela.", en: "I've grown a lot; my school pants are too small now." },
      { es: "¿Tiene una talla más grande? Me queda chico el pantalón.", en: "Do you have a bigger size? These pants are too small on me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-me-duele-me-falta-me-queda-te-queda-muy-bien-ese-color": {
    definitionEs: "Sirve para decir a alguien que un tono de ropa le hace verse bien.",
    examples: [
      { es: "¡Qué bonita playera! Te queda muy bien ese color.", en: "What a nice T-shirt! That color looks great on you." },
      { es: "Te queda muy bien ese color. ¡Cómpralo!", en: "That color really suits you. Buy it!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-me-duele-me-falta-me-queda-me-interesa-mucho-la-historia": {
    definitionEs: "Sirve para decir que te atrae aprender sobre el pasado de este país.",
    examples: [
      { es: "Me interesa mucho la historia de México, por eso fui al museo.", en: "I'm very interested in Mexican history, so I went to the museum." },
      { es: "Soy maestra y me interesa mucho la historia de México.", en: "I'm a teacher and I'm really interested in Mexican history." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-me-duele-me-falta-me-queda-no-me-importa-lo-que-digan": {
    definitionEs: "Sirve para decir que la opinión de otras personas no cambia lo que piensas o haces.",
    examples: [
      { es: "Voy a estudiar arte. No me importa lo que digan.", en: "I'm going to study art. I don't care what they say." },
      { es: "Me gusta mi pelo así; no me importa lo que digan mis primas.", en: "I like my hair this way; I don't care what my cousins say." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-ven-aqui": {
    definitionEs: "Sirve para pedir a alguien de confianza que se acerque a ti.",
    examples: [
      { es: "Ven aquí, mi amor, te quiero enseñar algo.", en: "Come here, sweetheart, I want to show you something." },
      { es: "Ven aquí, hijo, ayúdame con las bolsas.", en: "Come here, son, help me with the bags." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-dime-la-verdad": {
    definitionEs: "Sirve para pedir a alguien de confianza que sea honesto contigo.",
    examples: [
      { es: "Dime la verdad, ¿tú rompiste la ventana?", en: "Tell me the truth, did you break the window?" },
      { es: "No me voy a enojar, pero dime la verdad.", en: "I'm not going to get mad, but tell me the truth." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-hazme-un-favor": {
    definitionEs: "Sirve para pedir ayuda a un amigo o a alguien de tu familia.",
    examples: [
      { es: "Hazme un favor: saca la basura antes de irte.", en: "Do me a favor: take out the trash before you leave." },
      { es: "Hazme un favor, cuida a mi perro el fin de semana.", en: "Do me a favor and look after my dog this weekend." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-ponlo-en-la-mesa": {
    definitionEs: "Sirve para indicar a alguien de confianza dónde dejar un objeto.",
    examples: [
      { es: "¿El pastel? Ponlo en la mesa, por favor.", en: "The cake? Put it on the table, please." },
      { es: "Gracias por el café, ponlo en la mesa del comedor.", en: "Thanks for the coffee, put it on the dining table." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-sal-temprano-para-no-llegar-tarde": {
    definitionEs: "Sirve para aconsejar a alguien de confianza que se vaya con tiempo y llegue puntual.",
    examples: [
      { es: "Hay mucho tráfico hoy. Sal temprano para no llegar tarde.", en: "There's a lot of traffic today. Leave early so you're not late." },
      { es: "Mañana es tu examen; sal temprano para no llegar tarde.", en: "Your exam is tomorrow; leave early so you're not late." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-ten-paciencia": {
    definitionEs: "Sirve para pedir a alguien que espere con calma.",
    examples: [
      { es: "Ten paciencia, el doctor ya casi te atiende.", en: "Be patient, the doctor will see you soon." },
      { es: "Aprender español toma tiempo. Ten paciencia.", en: "Learning Spanish takes time. Be patient." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-no-toques-la-estufa-esta-caliente": {
    definitionEs: "Sirve para advertir a alguien, sobre todo a un niño, que se puede quemar.",
    examples: [
      { es: "¡Cuidado, mijo! No toques la estufa, está caliente.", en: "Careful, sweetie! Don't touch the stove, it's hot." },
      { es: "Acabo de hacer la sopa. No toques la estufa, está caliente.", en: "I just made the soup. Don't touch the stove, it's hot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-no-le-digas-a-nadie": {
    definitionEs: "Sirve para pedir a alguien que guarde un secreto.",
    examples: [
      { es: "Estoy embarazada, pero no le digas a nadie todavía.", en: "I'm pregnant, but don't tell anyone yet." },
      { es: "Te cuento algo, pero no le digas a nadie, ¿sale?", en: "I'll tell you something, but don't tell anyone, okay?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-sientese-aqui-por-favor-ahorita-lo-atienden": {
    definitionEs: "Sirve para pedir con cortesía a un cliente que espere sentado su turno.",
    examples: [
      { es: "Buenos días, señor. Siéntese aquí, por favor, ahorita lo atienden.", en: "Good morning, sir. Please sit here, someone will be right with you." },
      { es: "Señora, siéntese aquí, por favor, ahorita la atienden.", en: "Ma'am, please have a seat here, they'll be right with you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-pase-esta-abierto": {
    definitionEs: "Sirve para invitar con cortesía a alguien a entrar.",
    examples: [
      { es: "¡Pase, está abierto! Ahorita bajo.", en: "Come in, it's open! I'll be right down." },
      { es: "Buenas tardes, señora. Pase, está abierto.", en: "Good afternoon, ma'am. Come in, it's open." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-espere-aqui-un-momento": {
    definitionEs: "Sirve para pedir con cortesía a alguien que no se mueva de un lugar por poco tiempo.",
    examples: [
      { es: "Espere aquí un momento, voy por su pedido.", en: "Wait here a moment, I'll go get your order." },
      { es: "Señor, espere aquí un momento, por favor.", en: "Sir, please wait here a moment." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-llameme-cuando-pueda": {
    definitionEs: "Sirve para pedir con cortesía, de usted, que alguien te hable por teléfono después.",
    examples: [
      { es: "Licenciado, llámeme cuando pueda, es urgente.", en: "Please call me when you can, sir, it's urgent." },
      { es: "Le dejé un recado a la doctora: «Llámeme cuando pueda».", en: "I left the doctor a message: \"Call me when you can.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-mandatos-tome-dos-pastillas-al-dia": {
    definitionEs: "Sirve para indicar con cortesía cuánta medicina debe tomar alguien.",
    examples: [
      { es: "Tome dos pastillas al día, después de comer.", en: "Take two pills a day, after meals." },
      { es: "La doctora me dijo: «Tome dos pastillas al día».", en: "The doctor told me, \"Take two pills a day.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-este-pastel-es-para-la-fiesta-de-manana": {
    definitionEs: "Sirve para decir el uso que va a tener un postre.",
    examples: [
      { es: "Este pastel es para la fiesta de mañana; hoy hay gelatina.", en: "This cake is for tomorrow's party; today there's gelatin." },
      { es: "Compré dos postres. Este pastel es para la fiesta de mañana.", en: "I bought two desserts. This cake is for tomorrow's party." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-estudio-para-ser-enfermera": {
    definitionEs: "Sirve para decir que tu meta en la escuela es trabajar cuidando a pacientes.",
    examples: [
      { es: "Estudio para ser enfermera; me faltan dos años.", en: "I'm studying to become a nurse; I have two years left." },
      { es: "—¿Qué estudias? —Estudio para ser enfermera.", en: "—What are you studying? —I'm studying to become a nurse." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo sin institución real. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-salimos-para-monterrey-manana": {
    definitionEs: "Sirve para decir hacia qué ciudad y cuándo empieza tu viaje.",
    examples: [
      { es: "Ya tenemos los boletos. Salimos para Monterrey mañana.", en: "We already have the tickets. We leave for Monterrey tomorrow." },
      { es: "Salimos para Monterrey mañana temprano.", en: "We leave for Monterrey early tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-lo-necesito-para-el-viernes-a-mas-tardar": {
    definitionEs: "Sirve para dar a alguien una fecha límite para entregar algo.",
    examples: [
      { es: "El reporte lo necesito para el viernes a más tardar.", en: "I need the report by Friday at the latest." },
      { es: "Puedes hacerlo con calma, pero lo necesito para el viernes a más tardar.", en: "You can take your time, but I need it by Friday at the latest." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-gracias-por-todo": {
    definitionEs: "Sirve para agradecer a alguien toda su ayuda o atención.",
    examples: [
      { es: "Gracias por todo, maestra. La voy a extrañar.", en: "Thanks for everything, teacher. I'm going to miss you." },
      { es: "Ya nos vamos. ¡Gracias por todo!", en: "We're heading out. Thanks for everything!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-pasamos-por-el-centro": {
    definitionEs: "Sirve para contar que tu camino cruzó la parte principal de la ciudad.",
    examples: [
      { es: "Camino al aeropuerto pasamos por el centro.", en: "On the way to the airport we went through downtown." },
      { es: "Ayer pasamos por el centro y vimos la catedral.", en: "Yesterday we went through downtown and saw the cathedral." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-te-lo-cambio-por-el-tuyo": {
    definitionEs: "Sirve para ofrecer a alguien un intercambio de objetos.",
    examples: [
      { es: "Mi sándwich es de jamón. ¿Te lo cambio por el tuyo?", en: "My sandwich is ham. Want to trade for yours?" },
      { es: "Este lápiz es rojo; te lo cambio por el tuyo.", en: "This pencil is red; I'll trade you for yours." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-llamame-por-telefono": {
    definitionEs: "Sirve para pedir a alguien de confianza que te hable usando el celular o el teléfono.",
    examples: [
      { es: "Llámame por teléfono esta noche, por favor.", en: "Call me on the phone tonight, please." },
      { es: "Es más fácil hablar. Llámame por teléfono.", en: "It's easier to talk. Give me a call." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-por-y-para-no-fui-por-la-lluvia": {
    definitionEs: "Sirve para explicar que no asististe a algo a causa del mal clima.",
    examples: [
      { es: "—¿Fuiste al partido? —No fui por la lluvia.", en: "—Did you go to the game? —I didn't go because of the rain." },
      { es: "Ayer no fui por la lluvia; la calle estaba inundada.", en: "I didn't go yesterday because of the rain; the street was flooded." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-llegue-hace-dos-semanas": {
    definitionEs: "Sirve para decir cuánto tiempo pasó desde que llegaste a un lugar.",
    examples: [
      { es: "—¿Cuándo llegaste a México? —Llegué hace dos semanas.", en: "—When did you get to Mexico? —I arrived two weeks ago." },
      { es: "Llegué hace dos semanas y ya conozco a mis vecinos.", en: "I arrived two weeks ago and I already know my neighbors." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-hace-tres-anos-que-vivo-aqui": {
    definitionEs: "Sirve para decir desde cuándo vives en un lugar.",
    examples: [
      { es: "Hace tres años que vivo aquí y me encanta la colonia.", en: "I've lived here for three years and I love the neighborhood." },
      { es: "—¿Eres nuevo? —No, hace tres años que vivo aquí.", en: "—Are you new? —No, I've lived here for three years." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-cuanto-tiempo-hace-que-estudias-espanol": {
    definitionEs: "Sirve para preguntar desde cuándo alguien aprende este idioma.",
    examples: [
      { es: "Hablas muy bien. ¿Cuánto tiempo hace que estudias español?", en: "You speak really well. How long have you been studying Spanish?" },
      { es: "—¿Cuánto tiempo hace que estudias español? —Un año y medio.", en: "—How long have you been studying Spanish? —A year and a half." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-lo-conoci-hace-mucho": {
    definitionEs: "Sirve para decir que viste a alguien por primera vez en un pasado lejano.",
    examples: [
      { es: "¿Mario? Lo conocí hace mucho, en la secundaria.", en: "Mario? I met him a long time ago, in middle school." },
      { es: "Lo conocí hace mucho, pero casi no platicamos.", en: "I met him a long time ago, but we hardly ever talk." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-acabo-de-hablar-con-ella": {
    definitionEs: "Sirve para decir que platicaste con una mujer hace muy poco tiempo.",
    examples: [
      { es: "¿Tu hermana? Acabo de hablar con ella por teléfono.", en: "Your sister? I just talked to her on the phone." },
      { es: "Acabo de hablar con ella y ya viene para acá.", en: "I just talked to her and she's on her way here." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-deje-de-fumar-hace-un-ano": {
    definitionEs: "Sirve para decir que abandonaste el cigarro hace doce meses.",
    examples: [
      { es: "Dejé de fumar hace un año y me siento mucho mejor.", en: "I quit smoking a year ago and I feel much better." },
      { es: "—¿Un cigarro? —No, gracias, dejé de fumar hace un año.", en: "—A cigarette? —No, thanks, I quit smoking a year ago." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-hace-empece-a-estudiar-en-enero": {
    definitionEs: "Sirve para decir en qué mes comenzaron tus clases o tu aprendizaje.",
    examples: [
      { es: "Empecé a estudiar en enero y ya entiendo mucho.", en: "I started studying in January and I already understand a lot." },
      { es: "—¿Cuándo comenzaste las clases? —Empecé a estudiar en enero.", en: "—When did you start classes? —I started studying in January." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-en-el-medico-estoy-tomando-una-medicina-para-la-presion": {
    definitionEs: "Sirve para avisar al doctor que sigues un tratamiento para controlar la presión de la sangre.",
    examples: [
      { es: "Doctora, estoy tomando una medicina para la presión.", en: "Doctor, I'm taking medicine for my blood pressure." },
      { es: "No puedo tomar café; estoy tomando una medicina para la presión.", en: "I can't drink coffee; I'm taking medicine for blood pressure." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición corregida. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-en-el-medico-necesito-una-receta": {
    definitionEs: "Sirve para preguntar en la farmacia si te pueden vender algo sin papel del doctor.",
    examples: [
      { es: "Quiero estas pastillas. ¿Necesito una receta?", en: "I'd like these pills. Do I need a prescription?" },
      { es: "Disculpe, ¿necesito una receta para comprar este jarabe?", en: "Excuse me, do I need a prescription to buy this syrup?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-en-el-trabajo-manana-trabajo-desde-casa": {
    definitionEs: "Sirve para avisar que al día siguiente no vas a ir a la oficina.",
    examples: [
      { es: "No voy a la oficina; mañana trabajo desde casa.", en: "I'm not going to the office; tomorrow I'm working from home." },
      { es: "Mañana trabajo desde casa y puedo recoger a los niños.", en: "Tomorrow I'm working from home and I can pick up the kids." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-vengo-a-recoger-un-paquete": {
    definitionEs: "Sirve para explicar en un mostrador que vienes por un envío.",
    examples: [
      { es: "Buenas tardes, vengo a recoger un paquete a nombre de Laura Ríos.", en: "Good afternoon, I'm here to pick up a package for Laura Ríos." },
      { es: "Vengo a recoger un paquete; aquí está mi identificación.", en: "I'm here to pick up a package; here's my ID." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-se-me-perdio-la-tarjeta-del-banco": {
    definitionEs: "Sirve para avisar que, sin querer, ya no tienes tu tarjeta para pagar o sacar dinero.",
    examples: [
      { es: "Ayer se me perdió la tarjeta del banco en el súper.", en: "Yesterday I lost my bank card at the supermarket." },
      { es: "Necesito ayuda, se me perdió la tarjeta del banco.", en: "I need help, I lost my bank card." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-me-puede-dar-el-ticket-por-favor": {
    definitionEs: "Sirve para pedir con cortesía el papel que muestra lo que pagaste en una tienda.",
    examples: [
      { es: "Gracias, señorita. ¿Me puede dar el ticket, por favor?", en: "Thank you, miss. Can you give me the receipt, please?" },
      { es: "A lo mejor lo devuelvo. ¿Me puede dar el ticket, por favor?", en: "I might return it. Could I have the receipt, please?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-vengo-a-pagar-el-recibo-de-la-luz": {
    definitionEs: "Sirve para decir en una ventanilla que quieres pagar el servicio de electricidad.",
    examples: [
      { es: "Buenos días, vengo a pagar el recibo de la luz.", en: "Good morning, I'm here to pay the electric bill." },
      { es: "Vengo a pagar el recibo de la luz; ¿aquí es la fila?", en: "I'm here to pay the electric bill; is this the line?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-hice-una-cita-para-cortarme-el-pe": {
    definitionEs: "Sirve para contar que apartaste una hora en la estética o la peluquería.",
    examples: [
      { es: "Hice una cita para cortarme el pelo el sábado.", en: "I made an appointment to get my hair cut on Saturday." },
      { es: "Ya hice una cita para cortarme el pelo antes de la boda.", en: "I already made an appointment to get my hair cut before the wedding." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-diligencias-y-servicios-para-cuando-estaria-listo": {
    definitionEs: "Sirve para preguntar con cortesía qué día van a terminar un trabajo o un encargo.",
    examples: [
      { es: "Le dejo el carro. ¿Para cuándo estaría listo?", en: "I'll leave the car with you. When would it be ready?" },
      { es: "Quiero un pastel de chocolate. ¿Para cuándo estaría listo?", en: "I'd like a chocolate cake. When would it be ready?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-sentimientos-estoy-harto-del-trafico": {
    definitionEs: "Sirve para quejarte de que ya no aguantas la cantidad de carros en las calles.",
    examples: [
      { es: "Estoy harto del tráfico; voy a empezar a usar la bici.", en: "I'm fed up with the traffic; I'm going to start riding my bike." },
      { es: "Estoy harta del tráfico de esta ciudad, todos los días es igual.", en: "I'm sick of this city's traffic, it's the same every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-ser-y-estar-la-fiesta-es-en-mi-casa": {
    definitionEs: "Sirve para decir en qué lugar se va a celebrar una reunión.",
    examples: [
      { es: "¡Están invitados! La fiesta es en mi casa el sábado.", en: "You're all invited! The party is at my house on Saturday." },
      { es: "—¿Dónde va a ser? —La fiesta es en mi casa, a las ocho.", en: "—Where's it going to be? —The party is at my house, at eight." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-contar-lo-que-paso-primero-fuimos-al-mercado-y-luego-comi": {
    definitionEs: "Sirve para contar en orden lo que hiciste durante un paseo.",
    examples: [
      { es: "El domingo primero fuimos al mercado y luego comimos en una fonda.", en: "On Sunday we went to the market first and then ate at a little restaurant." },
      { es: "Primero fuimos al mercado y luego comimos en una fonda muy barata.", en: "First we went to the market and then ate at a really cheap little restaurant." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-contar-lo-que-paso-despues-de-comer-dimos-una-vuelta-por": {
    definitionEs: "Sirve para contar que saliste a caminar por la ciudad al terminar la comida.",
    examples: [
      { es: "Ayer, después de comer, dimos una vuelta por el centro.", en: "Yesterday, after eating, we took a walk downtown." },
      { es: "Después de comer, dimos una vuelta por el centro y tomamos un helado.", en: "After eating, we took a walk downtown and had some ice cream." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-contar-lo-que-paso-de-repente-se-puso-a-llover-muy-fuerte": {
    definitionEs: "Sirve para contar que empezó a caer mucha agua del cielo sin aviso.",
    examples: [
      { es: "Íbamos caminando y, de repente, se puso a llover muy fuerte.", en: "We were walking along and suddenly it started pouring." },
      { es: "Estábamos en el parque cuando de repente se puso a llover muy fuerte.", en: "We were in the park when suddenly it started raining really hard." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-medio-contar-lo-que-paso-te-cuento-lo-que-me-paso-hoy": {
    definitionEs: "Sirve para empezar a contar a alguien de confianza algo que te sucedió en el día.",
    examples: [
      { es: "¿Tienes tiempo? Te cuento lo que me pasó hoy en el camión.", en: "Do you have a minute? Let me tell you what happened to me on the bus today." },
      { es: "Siéntate, te cuento lo que me pasó hoy. ¡No lo vas a creer!", en: "Sit down, let me tell you what happened today. You won't believe it!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-local-de-usted-espereme-tantito": {
    definitionEs: "Forma cortés, de usted, para pedir a alguien que aguarde un momento.",
    examples: [
      { es: "Espéreme tantito, señora, ahorita le traigo su cambio.", en: "Just a moment, ma'am, I'll bring you your change right away." },
      { es: "Espéreme tantito, voy a buscar al encargado.", en: "Wait just a moment, I'll go find the manager." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-conectores-y-adverbios-por-fin": {
    definitionEs: "Sirve para decir que algo esperado llega después de mucho tiempo.",
    examples: [
      { es: "Por fin terminé la tarea.", en: "I finally finished my homework." },
      { es: "Después de dos horas en el tráfico, por fin llegamos.", en: "After two hours in traffic, we finally got there." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-conectores-y-adverbios-todavia-no": {
    definitionEs: "Sirve para decir que algo no pasó aún, pero se espera que pase.",
    examples: [
      { es: "—¿Ya llegó tu papá? —Todavía no.", en: "—Is your dad home yet? —Not yet." },
      { es: "Todavía no compro los boletos para el concierto.", en: "I haven't bought the concert tickets yet." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-1-aconsejar": {
    definitionEs: "Decir a alguien lo que crees que es mejor hacer.",
    examples: [
      { es: "El doctor me aconsejó caminar todos los días.", en: "The doctor advised me to walk every day." },
      { es: "Mis papás siempre me aconsejan que ahorre dinero.", en: "My parents always advise me to save money." },
    ],
    collocations: [{ es: "te aconsejo que", en: "I advise you to" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-1-admitir": {
    definitionEs: "Reconocer que algo es cierto aunque no guste; también, dejar entrar a alguien en una escuela o un hospital.",
    examples: [
      { es: "Tengo que admitir que tenías razón.", en: "I have to admit you were right." },
      { es: "La universidad lo admitió en la carrera de medicina.", en: "The university admitted him to the medical program." },
    ],
    collocations: [{ es: "admitir un error", en: "to admit a mistake" }, { es: "admitir la culpa", en: "to admit guilt" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-1-afirmar": {
    definitionEs: "Decir algo con seguridad, sobre todo en público o en las noticias.",
    examples: [
      { es: "La empresa afirmó en un comunicado que no habrá despidos este año.", en: "The company stated in a press release that there will be no layoffs this year." },
      { es: "Los testigos afirman que el carro iba muy rápido cuando chocó.", en: "Witnesses say the car was going very fast when it crashed." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-1-cometer": {
    definitionEs: "Hacer algo malo o equivocado, como un error o un delito.",
    examples: [
      { es: "Si cometes un error en el formulario, tienes que llenarlo de nuevo.", en: "If you make a mistake on the form, you have to fill it out again." },
      { es: "La policía busca a los hombres que cometieron el robo.", en: "The police are looking for the men who committed the robbery." },
    ],
    collocations: [{ es: "cometer un error", en: "to make a mistake" }, { es: "cometer un delito", en: "to commit a crime" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-3-felicitar": {
    definitionEs: "Decir a alguien que estás contento por algo bueno que le pasó.",
    examples: [
      { es: "Felicitamos a mi abuelo por su cumpleaños.", en: "We wished my grandpa a happy birthday." },
      { es: "El maestro me felicitó por mi examen.", en: "The teacher congratulated me on my test." },
    ],
    collocations: [{ es: "felicitar por su cumpleaños", en: "to wish someone a happy birthday" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-3-fumar": {
    definitionEs: "Meter y sacar por la boca el humo de un cigarro.",
    examples: [
      { es: "Mi abuelo fumaba mucho, pero ya no.", en: "My grandpa used to smoke a lot, but not anymore." },
      { es: "¿Se puede fumar en el patio?", en: "Is smoking allowed on the patio?" },
    ],
    collocations: [{ es: "dejar de fumar", en: "to quit smoking" }, { es: "prohibido fumar", en: "no smoking" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-3-jurar": {
    definitionEs: "Prometer o asegurar con mucha fuerza que algo es verdad.",
    examples: [
      { es: "Te lo juro, mañana te pago.", en: "I swear, I'll pay you tomorrow." },
      { es: "Mi hermano juró que no se comió el último tamal.", en: "My brother swore he didn't eat the last tamale." },
    ],
    collocations: [{ es: "te lo juro", en: "I swear" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-3-observar": {
    definitionEs: "Mirar algo con atención para notar los detalles.",
    examples: [
      { es: "Me gusta observar a las aves desde el balcón.", en: "I like watching the birds from the balcony." },
      { es: "La enfermera observó al paciente toda la noche para ver si le bajaba la fiebre.", en: "The nurse watched the patient all night to see if his fever went down." },
    ],
    collocations: [{ es: "observar con atención", en: "to watch closely" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo muestra la observación atenta y con método (U65.L01). Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-4-repartir": {
    definitionEs: "Llevar cosas a varias personas o lugares; también, dividir algo entre varios.",
    examples: [
      { es: "La maestra repartió los exámenes.", en: "The teacher handed out the tests." },
      { es: "Vamos a repartir el pastel entre todos.", en: "Let's share the cake among everyone." },
    ],
    collocations: [{ es: "repartir volantes", en: "to hand out flyers" }, { es: "repartir el pastel", en: "to cut and share the cake" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-4-reservar": {
    definitionEs: "Pedir con tiempo que guarden para ti un cuarto, una mesa o un lugar.",
    examples: [
      { es: "Reservamos un cuarto en un hotel de Puebla.", en: "We booked a room at a hotel in Puebla." },
      { es: "Voy a reservar una mesa para el cumpleaños de mi mamá.", en: "I'm going to book a table for my mom's birthday." },
    ],
    collocations: [{ es: "reservar una mesa", en: "to book a table" }, { es: "reservar un cuarto", en: "to book a room" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-verbos-4-sostener": {
    definitionEs: "Tener algo en las manos o por debajo para que no se caiga.",
    examples: [
      { es: "¿Me sostienes la bolsa mientras busco las llaves?", en: "Can you hold my bag while I look for the keys?" },
      { es: "Las columnas sostienen el techo de la iglesia.", en: "The columns hold up the church roof." },
    ],
    collocations: [{ es: "sostener en brazos", en: "to hold in one's arms" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-adjetivos-1-conocido": {
    definitionEs: "Que mucha gente sabe quién es o lo que es.",
    examples: [
      { es: "Esta taquería es muy conocida en el barrio.", en: "This taco place is very well known in the neighborhood." },
      { es: "Mi tío es un doctor conocido en Puebla.", en: "My uncle is a well-known doctor in Puebla." },
    ],
    collocations: [{ es: "muy conocido", en: "very well known" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-adjetivos-1-delicioso": {
    definitionEs: "Que tiene un sabor muy agradable.",
    examples: [
      { es: "Todo estuvo delicioso, señora; muchas gracias por la invitación.", en: "Everything was delicious, ma'am; thank you so much for having us." },
      { es: "Huele delicioso, ¿qué estás cocinando?", en: "It smells delicious, what are you cooking?" },
    ],
    collocations: [{ es: "estar delicioso", en: "to be delicious" }, { es: "oler delicioso", en: "to smell delicious" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo muestra el elogio cortés en la mesa (U73.L03). Pendiente de validación lingüística especializada [V]." },
  },
  "extra-adjetivos-1-gracioso": {
    definitionEs: "Que hace reír a los demás.",
    examples: [
      { es: "Lo más gracioso fue que nadie se dio cuenta del error.", en: "The funniest part was that nobody noticed the mistake." },
      { es: "El chiste es gracioso porque juega con los dos significados de una palabra.", en: "The joke is funny because it plays on the two meanings of a word." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo muestra el uso de U71.L03 (explicar por qué algo es gracioso). Pendiente de validación lingüística especializada [V]." },
  },
  "extra-adjetivos-2-tradicional": {
    definitionEs: "Que se hace o se usa igual desde hace muchos años.",
    examples: [
      { es: "En Navidad comemos platillos tradicionales.", en: "At Christmas we eat traditional dishes." },
      { es: "Mi pueblo tiene una fiesta tradicional en mayo.", en: "My town has a traditional festival in May." },
    ],
    collocations: [{ es: "comida tradicional", en: "traditional food" }, { es: "música tradicional", en: "traditional music" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-personas-y-sociedad-peaton": {
    definitionEs: "Persona que va caminando por la calle.",
    examples: [
      { es: "Los conductores deben ceder el paso a los peatones en los cruces.", en: "Drivers must yield to pedestrians at crosswalks." },
      { es: "Un peatón resultó herido anoche en la avenida principal.", en: "A pedestrian was injured last night on the main avenue." },
    ],
    collocations: [{ es: "calle peatonal", en: "pedestrian street" }, { es: "paso peatonal", en: "crosswalk" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Colocación corregida (ceder el paso). Pendiente de validación lingüística especializada [V]." },
  },
  "extra-personas-y-sociedad-pintor": {
    definitionEs: "Persona que hace cuadros con colores, o que da color a las paredes de una casa.",
    examples: [
      { es: "Mi abuelo era pintor y vendía sus cuadros en el parque.", en: "My grandpa was a painter and sold his paintings in the park." },
      { es: "Necesitamos un pintor para la recámara de los niños.", en: "We need a painter for the kids' bedroom." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-ideas-y-conceptos-1-defecto": {
    definitionEs: "Falla o problema pequeño que tiene una cosa o una persona.",
    examples: [
      { es: "El celular venía con un defecto en la pantalla.", en: "The phone came with a flaw in the screen." },
      { es: "Todos tenemos defectos, nadie es perfecto.", en: "We all have flaws, nobody's perfect." },
    ],
    collocations: [{ es: "tener un defecto", en: "to have a flaw" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-ideas-y-conceptos-1-desventaja": {
    definitionEs: "Lado malo de una situación o de una decisión.",
    examples: [
      { es: "Trabajar de noche tiene muchas desventajas.", en: "Working nights has a lot of disadvantages." },
      { es: "La desventaja de este carro es que gasta mucha gasolina.", en: "The downside of this car is that it uses a lot of gas." },
    ],
    collocations: [{ es: "estar en desventaja", en: "to be at a disadvantage" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-ideas-y-conceptos-2-funcion": {
    definitionEs: "Para qué sirve una cosa; también, cada presentación de una película o una obra.",
    examples: [
      { es: "Compramos boletos para la función de las siete.", en: "We bought tickets for the seven o'clock show." },
      { es: "La función del corazón es mover la sangre.", en: "The heart's function is to pump blood." },
    ],
    collocations: [{ es: "la función de las ocho", en: "the eight o'clock showing" }, { es: "cumplir una función", en: "to serve a purpose" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-ideas-y-conceptos-3-ventaja": {
    definitionEs: "Lado bueno de algo, o lo que te pone delante de los demás.",
    examples: [
      { es: "Hablar dos idiomas es una gran ventaja en el trabajo.", en: "Speaking two languages is a big advantage at work." },
      { es: "Nuestro equipo lleva dos goles de ventaja.", en: "Our team is two goals ahead." },
    ],
    collocations: [{ es: "llevar ventaja", en: "to be ahead" }, { es: "sacar ventaja", en: "to take advantage" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "extra-objetos-y-materiales-bateria": {
    definitionEs: "Aparato que guarda energía para que funcione un celular, una computadora o un carro.",
    examples: [
      { es: "Al carro se le acabó la batería en el estacionamiento.", en: "The car's battery died in the parking lot." },
      { es: "La batería de mi computadora dura cinco horas.", en: "My computer's battery lasts five hours." },
    ],
    collocations: [{ es: "cargar la batería", en: "to charge the battery" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-objetos-y-materiales-cuerda": {
    definitionEs: "Hilo grueso y largo que sirve para amarrar o colgar cosas.",
    examples: [
      { es: "Colgamos la ropa en una cuerda en el patio.", en: "We hung the laundry on a line in the yard." },
      { es: "Los niños saltan la cuerda en el recreo.", en: "The kids jump rope at recess." },
    ],
    collocations: [{ es: "saltar la cuerda", en: "to jump rope" }, { es: "amarrar con una cuerda", en: "to tie with a rope" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-objetos-y-materiales-uniforme": {
    definitionEs: "Ropa igual que usan todas las personas de una escuela o de un trabajo.",
    examples: [
      { es: "Mi uniforme de la escuela es azul y blanco.", en: "My school uniform is blue and white." },
      { es: "Los meseros de ese restaurante usan uniforme negro.", en: "The waiters at that restaurant wear a black uniform." },
    ],
    collocations: [{ es: "usar uniforme", en: "to wear a uniform" }, { es: "el uniforme escolar", en: "the school uniform" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-naturaleza-ciencia-y-lugares-1-circo": {
    definitionEs: "Espectáculo con payasos, acróbatas y animales, casi siempre bajo una carpa grande.",
    examples: [
      { es: "Llevamos a los niños al circo el domingo.", en: "We took the kids to the circus on Sunday." },
      { es: "En el circo había payasos y malabaristas.", en: "At the circus there were clowns and jugglers." },
    ],
    collocations: [{ es: "ir al circo", en: "to go to the circus" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-noticias-gobierno-y-ley-construccion": {
    definitionEs: "Trabajo de levantar edificios, casas o puentes; también, la obra que se está haciendo.",
    examples: [
      { es: "La construcción del nuevo hospital va a durar dos años.", en: "Construction of the new hospital will take two years." },
      { es: "No pude dormir por el ruido de la construcción de enfrente.", en: "I couldn't sleep because of the noise from the construction across the street." },
    ],
    collocations: [{ es: "en construcción", en: "under construction" }, { es: "materiales de construcción", en: "building materials" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-tecnologia-viajes-y-emergencias-autopista": {
    definitionEs: "Carretera ancha y rápida, con varios carriles, donde muchas veces hay que pagar.",
    examples: [
      { es: "La autopista a Puebla estaba cerrada por un accidente.", en: "The highway to Puebla was closed because of an accident." },
      { es: "En la autopista pagamos doscientos pesos de caseta.", en: "On the highway we paid two hundred pesos in tolls." },
    ],
    collocations: [{ es: "autopista de cuota", en: "toll highway" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "extra-tecnologia-viajes-y-emergencias-camara": {
    definitionEs: "Aparato para tomar fotos o hacer videos.",
    examples: [
      { es: "Le regalé una cámara a mi hija para su cumpleaños.", en: "I gave my daughter a camera for her birthday." },
      { es: "La cámara de mi celular toma fotos muy bonitas.", en: "My phone's camera takes really nice photos." },
    ],
    collocations: [{ es: "cámara de video", en: "video camera" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-quiero-que-quiero-que-vengas-a-mi-cumpleanos": {
    definitionEs: "Sirve para invitar a alguien de confianza a la celebración del día en que naciste.",
    examples: [
      { es: "El sábado hago una carne asada. Quiero que vengas a mi cumpleaños.", en: "I'm having a cookout on Saturday. I want you to come to my birthday." },
      { es: "Quiero que vengas a mi cumpleaños; va a estar toda la familia.", en: "I want you to come to my birthday; the whole family will be there." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-quiero-que-necesito-que-me-ayudes-con-la-mudanza": {
    definitionEs: "Sirve para pedir apoyo a alguien para cambiarte de casa.",
    examples: [
      { es: "¿Estás libre el domingo? Necesito que me ayudes con la mudanza.", en: "Are you free on Sunday? I need you to help me with the move." },
      { es: "Hermano, necesito que me ayudes con la mudanza; tú tienes camioneta.", en: "Bro, I need you to help me move; you have a pickup truck." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-quiero-que-mi-mama-quiere-que-estudie-medicina": {
    definitionEs: "Sirve para contar que tu mamá desea que seas doctor.",
    examples: [
      { es: "Mi mamá quiere que estudie medicina, pero a mí me gusta el diseño.", en: "My mom wants me to study medicine, but I like design." },
      { es: "Mi mamá quiere que estudie medicina como mi abuelo.", en: "My mom wants me to study medicine like my grandfather." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-quiero-que-prefiero-que-hablemos-en-persona": {
    definitionEs: "Sirve para pedir una plática cara a cara en lugar de por teléfono o mensaje.",
    examples: [
      { es: "Es un tema delicado; prefiero que hablemos en persona.", en: "It's a sensitive subject; I'd rather we talk in person." },
      { es: "Te escribo luego, pero prefiero que hablemos en persona.", en: "I'll text you later, but I'd rather we talk in person." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-quiero-que-el-doctor-me-dijo-que-descanse": {
    definitionEs: "Sirve para repetir la indicación del médico de no hacer esfuerzos y reposar.",
    examples: [
      { es: "No voy a ir a trabajar; el doctor me dijo que descanse toda la semana.", en: "I'm not going to work; the doctor told me to rest all week." },
      { es: "Mamá, el doctor me dijo que descanse, así que hoy no lavo los platos.", en: "Mom, the doctor told me to rest, so I'm not washing the dishes today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-me-alegra-que-me-preocupa-que-no-conteste": {
    definitionEs: "Sirve para decir que estás nervioso porque alguien no responde tus llamadas o mensajes.",
    examples: [
      { es: "Le he llamado a mi papá tres veces. Me preocupa que no conteste.", en: "I've called my dad three times. I'm worried he's not answering." },
      { es: "Me preocupa que no conteste los mensajes; nunca hace eso.", en: "I'm worried she's not answering her messages; she never does that." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-me-alegra-que-me-molesta-que-lleguen-tarde": {
    definitionEs: "Sirve para quejarte de que otras personas no son puntuales.",
    examples: [
      { es: "Me molesta que lleguen tarde a las juntas.", en: "It bothers me when they show up late to meetings." },
      { es: "Chicos, me molesta que lleguen tarde a clase todos los días.", en: "Guys, it bothers me that you come late to class every day." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-me-alegra-que-siento-mucho-que-no-puedas-venir": {
    definitionEs: "Sirve para decir que te da pena que alguien falte a un evento.",
    examples: [
      { es: "Siento mucho que no puedas venir a la boda.", en: "I'm so sorry you can't come to the wedding." },
      { es: "¡Qué lástima! Siento mucho que no puedas venir el sábado.", en: "What a shame! I'm so sorry you can't come on Saturday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-me-alegra-que-me-encanta-que-los-ninos-jueguen-juntos": {
    definitionEs: "Sirve para decir que te da mucho gusto ver a los pequeños divertirse en grupo.",
    examples: [
      { es: "Me encanta que los niños jueguen juntos en el parque.", en: "I love that the kids play together in the park." },
      { es: "En las reuniones familiares me encanta que los niños jueguen juntos.", en: "At family get-togethers I love that the kids play together." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-me-alegra-que-que-bueno-que-hayas-llegado-bien": {
    definitionEs: "Sirve para mostrar alivio cuando alguien termina un viaje sin problemas.",
    examples: [
      { es: "¡Qué bueno que hayas llegado bien! Me tenías preocupada.", en: "I'm so glad you got there safely! You had me worried." },
      { es: "Ya vi tu mensaje. Qué bueno que hayas llegado bien a Mérida.", en: "I just saw your message. I'm so glad you got to Mérida safely." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-dudo-que-no-creo-que-llueva-hoy": {
    definitionEs: "Sirve para decir que piensas que hoy no va a caer agua del cielo.",
    examples: [
      { es: "Deja el paraguas, no creo que llueva hoy.", en: "Leave the umbrella, I don't think it'll rain today." },
      { es: "El cielo está despejado; no creo que llueva hoy.", en: "The sky is clear; I don't think it's going to rain today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-dudo-que-quizas-venga-manana": {
    definitionEs: "Sirve para decir, con duda, que alguien tal vez llegue al día siguiente.",
    examples: [
      { es: "Mi hermana no pudo llegar hoy; quizás venga mañana.", en: "My sister couldn't make it today; maybe she'll come tomorrow." },
      { es: "—¿Ya vino el plomero? —No, quizás venga mañana temprano.", en: "—Has the plumber come yet? —No, maybe he'll come early tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-dudo-que-creo-que-viene-manana": {
    definitionEs: "Sirve para decir, con bastante seguridad, que alguien llega al día siguiente.",
    examples: [
      { es: "—¿Cuándo llega tu tía? —Creo que viene mañana.", en: "—When is your aunt arriving? —I think she's coming tomorrow." },
      { es: "El técnico no vino hoy; creo que viene mañana a las diez.", en: "The technician didn't come today; I think he's coming tomorrow at ten." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-es-importante-que-es-importante-que-tomes-mucha-agua": {
    definitionEs: "Sirve para aconsejar a alguien de confianza que beba líquidos con frecuencia.",
    examples: [
      { es: "Con este calor, es importante que tomes mucha agua.", en: "In this heat, it's important that you drink lots of water." },
      { es: "Si vas a correr, es importante que tomes mucha agua.", en: "If you're going to run, it's important to drink plenty of water." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-es-importante-que-es-necesario-que-traiga-una-identifi": {
    definitionEs: "Sirve para indicar con cortesía, de usted, que alguien debe llevar un documento con su foto.",
    examples: [
      { es: "Para el trámite, es necesario que traiga una identificación.", en: "For the procedure, you need to bring an ID." },
      { es: "Señora, es necesario que traiga una identificación para recoger el paquete.", en: "Ma'am, you need to bring an ID to pick up the package." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-es-importante-que-es-normal-que-te-sientas-asi": {
    definitionEs: "Sirve para tranquilizar a alguien diciéndole que sus emociones son comunes.",
    examples: [
      { es: "Acabas de cambiar de escuela; es normal que te sientas así.", en: "You just changed schools; it's normal for you to feel that way." },
      { es: "No te preocupes, es normal que te sientas así después de la operación.", en: "Don't worry, it's normal to feel that way after the surgery." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-es-importante-que-mas-vale-que-te-apures": {
    definitionEs: "Sirve para advertir a alguien de confianza que debe darse prisa.",
    examples: [
      { es: "El camión sale en cinco minutos; más vale que te apures.", en: "The bus leaves in five minutes; you'd better hurry." },
      { es: "Más vale que te apures o vas a llegar tarde al examen.", en: "You'd better hurry or you'll be late for the exam." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-cuando-llegues-mandame-un-mensaje": {
    definitionEs: "Sirve para pedir a alguien de confianza que te avise al terminar su viaje.",
    examples: [
      { es: "Maneja con cuidado y, cuando llegues, mándame un mensaje.", en: "Drive carefully and send me a message when you get there." },
      { es: "Cuando llegues, mándame un mensaje para saber que estás bien.", en: "When you get there, send me a message so I know you're okay." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-en-cuanto-sepa-algo-te-aviso": {
    definitionEs: "Sirve para prometer que vas a dar noticias apenas las tengas.",
    examples: [
      { es: "Todavía no me dan los resultados; en cuanto sepa algo, te aviso.", en: "They haven't given me the results yet; as soon as I know something, I'll let you know." },
      { es: "Estoy esperando la llamada del doctor. En cuanto sepa algo, te aviso.", en: "I'm waiting for the doctor's call. As soon as I hear anything, I'll tell you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-vamos-a-esperar-hasta-que-deje-de-llover": {
    definitionEs: "Sirve para proponer no salir mientras sigue cayendo agua del cielo.",
    examples: [
      { es: "No salgan todavía; vamos a esperar hasta que deje de llover.", en: "Don't go out yet; we'll wait until it stops raining." },
      { es: "Vamos a esperar hasta que deje de llover para irnos al centro.", en: "Let's wait until it stops raining to head downtown." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-vamonos-antes-de-que-haya-trafico": {
    definitionEs: "Sirve para proponer salir pronto para no quedarse atorado entre muchos carros.",
    examples: [
      { es: "Ya son las cinco; vámonos antes de que haya tráfico.", en: "It's already five; let's go before there's traffic." },
      { es: "Vámonos antes de que haya tráfico en el Periférico.", en: "Let's go before there's traffic on the Periférico." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-te-lo-explico-para-que-lo-entiendas": {
    definitionEs: "Sirve para ofrecer una aclaración a alguien con el fin de que comprenda algo.",
    examples: [
      { es: "Siéntate, te lo explico para que lo entiendas bien.", en: "Sit down, I'll explain it so you understand it properly." },
      { es: "Te lo explico con un dibujo para que lo entiendas.", en: "I'll explain it with a drawing so you understand." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-lo-dejo-aqui-para-que-no-se-te-olvide": {
    definitionEs: "Sirve para decir que pones algo a la vista de alguien para que lo recuerde.",
    examples: [
      { es: "Tu lonche lo dejo aquí para que no se te olvide.", en: "I'll leave your lunch here so you don't forget it." },
      { es: "Lo dejo aquí, junto a la puerta, para que no se te olvide.", en: "I'll leave it here by the door so you don't forget it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-aunque-llueva-vamos-a-ir": {
    definitionEs: "Sirve para decir que un plan sigue en pie aunque quizá haya mal clima.",
    examples: [
      { es: "Ya compramos los boletos; aunque llueva, vamos a ir al concierto.", en: "We already bought the tickets; even if it rains, we're going to the concert." },
      { es: "Aunque llueva, vamos a ir a la playa el sábado.", en: "Even if it rains, we're going to the beach on Saturday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-ojala-aunque-esta-lloviendo-vamos-a-ir": {
    definitionEs: "Sirve para decir que un plan sigue en pie a pesar del mal clima que ya hay.",
    examples: [
      { es: "Aunque está lloviendo, vamos a ir al partido; llevamos impermeables.", en: "Even though it's raining, we're going to the game; we've got raincoats." },
      { es: "Aunque está lloviendo, vamos a ir a la fiesta de Rosa.", en: "Even though it's raining, we're going to Rosa's party." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-busco-a-alguien-que-busco-un-departamento-que-tenga-do": {
    definitionEs: "Sirve para describir la vivienda que quieres rentar o comprar, sin saber si existe.",
    examples: [
      { es: "Busco un departamento que tenga dos recámaras y que esté cerca del metro.", en: "I'm looking for an apartment with two bedrooms that's close to the subway." },
      { es: "Somos cuatro, así que busco un departamento que tenga dos recámaras.", en: "There are four of us, so I'm looking for an apartment with two bedrooms." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-busco-a-alguien-que-no-hay-nadie-que-sepa-la-respuesta": {
    definitionEs: "Sirve para decir que ninguna persona del grupo puede contestar una pregunta.",
    examples: [
      { es: "Pregunté en la oficina y no hay nadie que sepa la respuesta.", en: "I asked at the office and there's nobody who knows the answer." },
      { es: "¿En serio no hay nadie que sepa la respuesta? Es fácil.", en: "Seriously, there's no one who knows the answer? It's easy." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-si-si-tengo-tiempo-paso-a-verte": {
    definitionEs: "Sirve para ofrecer una visita corta que depende de tu horario.",
    examples: [
      { es: "Mañana salgo temprano; si tengo tiempo, paso a verte.", en: "I get off early tomorrow; if I have time, I'll stop by to see you." },
      { es: "Si tengo tiempo, paso a verte al hospital en la tarde.", en: "If I have time, I'll come see you at the hospital in the afternoon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-si-si-viviera-en-la-playa-nadaria-todos-los-dias": {
    definitionEs: "Sirve para imaginar lo que harías si tu casa estuviera junto al mar.",
    examples: [
      { es: "Me encanta el mar. Si viviera en la playa, nadaría todos los días.", en: "I love the ocean. If I lived at the beach, I'd swim every day." },
      { es: "Mi papá siempre dice: «Si viviera en la playa, nadaría todos los días».", en: "My dad always says, \"If I lived at the beach, I'd swim every day.\"" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-si-habla-como-si-fuera-el-jefe": {
    definitionEs: "Sirve para criticar a alguien que da órdenes sin tener el puesto para hacerlo.",
    examples: [
      { es: "Mi compañero nuevo habla como si fuera el jefe.", en: "My new coworker talks as if he were the boss." },
      { es: "Lleva dos días en la oficina y ya habla como si fuera el jefe.", en: "He's been at the office for two days and already talks like he's the boss." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-he-hecho-habia-hecho-alguna-vez-has-probado-los-chapul": {
    definitionEs: "Sirve para preguntar si alguien ya comió estos insectos tostados típicos de Oaxaca.",
    examples: [
      { es: "En Oaxaca son muy típicos. ¿Alguna vez has probado los chapulines?", en: "They're very typical in Oaxaca. Have you ever tried grasshoppers?" },
      { es: "—¿Alguna vez has probado los chapulines? —No, pero me dan curiosidad.", en: "—Have you ever tried grasshoppers? —No, but I'm curious." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural. Pendiente de validación lingüística especializada [V]." },
  },
  "frases-avanzado-he-hecho-habia-hecho-todavia-no-he-terminado": {
    definitionEs: "Sirve para decir que una tarea o actividad sigue sin completarse.",
    examples: [
      { es: "—¿Ya puedo usar la computadora? —Todavía no he terminado.", en: "—Can I use the computer now? —I haven't finished yet." },
      { es: "Espérame, todavía no he terminado la tarea.", en: "Wait for me, I haven't finished my homework yet." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
