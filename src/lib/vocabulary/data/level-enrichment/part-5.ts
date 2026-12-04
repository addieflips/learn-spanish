// Part 5 of the level enrichment: A2–C1 senses (see ../level-enrichment.ts).
import type { LevelEnrichment } from "../level-enrichment";

export const PART_5: Record<string, LevelEnrichment> = {
  // Gente y descripciones -----------------------------------------------------
  "gente-vecino": {
    definitionEs: "Persona que vive en la casa o el departamento de al lado, o muy cerca del tuyo.",
    examples: [
      { es: "Mi vecina me regaló unos tamales.", en: "My neighbor gave me some tamales." },
      { es: "Los vecinos de enfrente tienen un perro muy bravo.", en: "The neighbors across the street have a really fierce dog." },
    ],
    collocations: [
      { es: "el vecino de al lado", en: "the next-door neighbor" },
      { es: "los vecinos de enfrente", en: "the neighbors across the street" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-gente": {
    definitionEs: "Grupo de personas, en general o sin decir quiénes son.",
    examples: [
      { es: "La gente de mi pueblo es muy amable.", en: "The people in my town are very kind." },
      { es: "Había poca gente en el camión esta mañana.", en: "There weren't many people on the bus this morning." },
    ],
    collocations: [
      { es: "mucha gente", en: "a lot of people" },
      { es: "poca gente", en: "not many people" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-amistad": {
    definitionEs: "Relación de cariño y confianza entre personas que se quieren y se apoyan.",
    examples: [
      { es: "Para mí, la amistad es más importante que el dinero.", en: "For me, friendship matters more than money." },
      { es: "Ojalá que nuestra amistad dure muchos años.", en: "I hope our friendship lasts for many years." },
    ],
    collocations: [
      { es: "hacer amistad con alguien", en: "to make friends with someone" },
      { es: "una amistad de muchos años", en: "a long-standing friendship" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "gente-mijo": {
    definitionEs: "En lenguaje familiar, forma cariñosa de llamar a un hijo, a un niño o a alguien querido.",
    examples: [
      { es: "Mija, ¿ya hiciste la tarea?", en: "Sweetie, did you do your homework yet?", context: "En casa." },
      { es: "Cuídate mucho, mijo, y márcame en la noche.", en: "Take good care of yourself, honey, and call me tonight." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-mejor": {
    definitionEs: "Que es más bueno que otra cosa o que todas las demás.",
    examples: [
      { es: "Mi abuela hace las mejores tortillas del pueblo.", en: "My grandma makes the best tortillas in town." },
      { es: "Este celular es mejor que el otro, pero cuesta más.", en: "This phone is better than the other one, but it costs more." },
    ],
    collocations: [
      { es: "mi mejor amigo", en: "my best friend" },
      { es: "mejor que", en: "better than" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-peor": {
    definitionEs: "Que es más malo que otra cosa o que todas las demás.",
    examples: [
      { es: "Fue el peor día de mi vida.", en: "It was the worst day of my life." },
      { es: "Esta película es peor que la primera.", en: "This movie is worse than the first one." },
    ],
    collocations: [
      { es: "peor que", en: "worse than" },
      { es: "lo peor", en: "the worst part" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-rapido": {
    definitionEs: "Que se mueve o hace algo en poco tiempo.",
    examples: [
      { es: "Mi hermano es muy rápido para correr.", en: "My brother is a really fast runner." },
      { es: "En esa fonda el servicio es muy rápido.", en: "The service at that fonda is really quick." },
    ],
    collocations: [{ es: "comida rápida", en: "fast food" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural (evita confusión con «comida rápida»). Pendiente de validación lingüística especializada [V]." },
  },
  "descripciones-lento": {
    definitionEs: "Que se mueve o hace algo despacio y tarda mucho tiempo.",
    examples: [
      { es: "Mi computadora es muy lenta, necesito una nueva.", en: "My computer is really slow; I need a new one." },
      { es: "La fila del banco estuvo lenta toda la mañana.", en: "The line at the bank was slow all morning." },
    ],
    collocations: [{ es: "a fuego lento", en: "over low heat" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Frases ----------------------------------------------------------------------
  "frases-quiero-quiero-hablar-contigo": {
    definitionEs: "Sirve para pedirle a alguien de confianza un rato para platicar de algo.",
    examples: [
      { es: "Mamá, quiero hablar contigo. ¿Tienes un minuto?", en: "Mom, I want to talk to you. Do you have a minute?", context: "En casa." },
      { es: "Oye, Luis, quiero hablar contigo después de la clase.", en: "Hey, Luis, I want to talk to you after class." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-me-gusta-me-gustaria-ir-contigo": {
    definitionEs: "Sirve para decir con amabilidad que deseas acompañar a alguien a un lugar.",
    examples: [
      { es: "¿Vas al mercado? Me gustaría ir contigo.", en: "Are you going to the market? I'd like to go with you." },
      { es: "Me gustaría ir contigo al concierto, pero tengo que trabajar.", en: "I'd like to go to the concert with you, but I have to work." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-voy-vengo-ahorita-voy": {
    definitionEs: "Se dice en México para avisar que vas a ir pronto, a veces enseguida y a veces más tarde.",
    examples: [
      { es: "—¡Ya está la comida! —¡Ahorita voy!", en: "—Lunch is ready! —Coming!", context: "En casa." },
      { es: "Ahorita voy, mamá, nada más termino este juego.", en: "I'll be right there, Mom, I'm just finishing this game." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-voy-vengo-vienes-conmigo": {
    definitionEs: "Sirve para invitar a alguien a acompañarte a algún lugar.",
    examples: [
      { es: "Voy a la tienda. ¿Vienes conmigo?", en: "I'm going to the store. Are you coming with me?" },
      { es: "¿Vienes conmigo al doctor mañana? No quiero ir sola.", en: "Will you come with me to the doctor tomorrow? I don't want to go alone." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-puedo-puedes-puedo-pagar-con-tarjeta": {
    definitionEs: "Sirve para preguntar en una tienda o un restaurante si aceptan pago sin efectivo.",
    examples: [
      { es: "Joven, ¿puedo pagar con tarjeta?", en: "Excuse me, can I pay by card?", context: "En una tienda." },
      { es: "La cuenta, por favor. ¿Puedo pagar con tarjeta?", en: "The check, please. Can I pay by card?", context: "En un restaurante." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-puedo-puedes-no-puedo-encontrar-mis-llaves": {
    definitionEs: "Sirve para decir que buscas tus llaves y no aparecen.",
    examples: [
      { es: "No puedo encontrar mis llaves y ya voy tarde.", en: "I can't find my keys and I'm already late." },
      { es: "Amor, no puedo encontrar mis llaves. ¿Las viste?", en: "Honey, I can't find my keys. Did you see them?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-donde-esta-donde-esta-la-salida": {
    definitionEs: "Sirve para preguntar por dónde se sale de un edificio o de otro lugar.",
    examples: [
      { es: "Disculpe, ¿dónde está la salida? Creo que me perdí.", en: "Excuse me, where's the exit? I think I'm lost." },
      { es: "¿Dónde está la salida del metro hacia el museo?", en: "Where's the subway exit for the museum?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-de-compras-lo-tiene-en-otro-color": {
    definitionEs: "Sirve para preguntar en una tienda si una prenda o un objeto existe con otro tono.",
    examples: [
      { es: "Me gusta este suéter. ¿Lo tiene en otro color?", en: "I like this sweater. Do you have it in another color?" },
      { es: "Señorita, ¿lo tiene en otro color? El rojo no me gusta.", en: "Excuse me, do you have it in another color? I don't like the red." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-de-compras-lo-tiene-mas-grande": {
    definitionEs: "Sirve para pedir en una tienda una talla o un tamaño mayor.",
    examples: [
      { es: "Este pantalón me aprieta. ¿Lo tiene más grande?", en: "These pants are tight on me. Do you have them in a bigger size?" },
      { es: "Joven, ¿lo tiene más grande? Es para mi papá.", en: "Excuse me, do you have it in a bigger size? It's for my dad." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-de-compras-me-lo-puedo-probar": {
    definitionEs: "Sirve para pedir permiso en una tienda para ponerte una prenda antes de comprarla.",
    examples: [
      { es: "Me gusta este saco. ¿Me lo puedo probar?", en: "I like this jacket. Can I try it on?" },
      { es: "Señorita, ¿me lo puedo probar? ¿Dónde están los probadores?", en: "Excuse me, can I try it on? Where are the fitting rooms?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-mi-dia-me-levanto-temprano-entre-semana": {
    definitionEs: "Sirve para contar que de lunes a viernes sales de la cama a primera hora.",
    examples: [
      { es: "Me levanto temprano entre semana para ir al trabajo.", en: "I get up early on weekdays to go to work." },
      { es: "Me levanto temprano entre semana, pero los sábados duermo mucho.", en: "I get up early on weekdays, but on Saturdays I sleep a lot." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-en-casa-buenas-noches-que-descanses": {
    definitionEs: "Se dice al despedirse antes de dormir, para desearle a alguien un buen sueño.",
    examples: [
      { es: "Buenas noches, que descanses. Mañana platicamos.", en: "Good night, rest well. We'll talk tomorrow." },
      { es: "Buenas noches, que descanses, mamá. Te quiero.", en: "Good night, sleep well, Mom. Love you." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-ayer-fui-al-doctor": {
    definitionEs: "Sirve para contar que el día pasado tuviste una cita médica.",
    examples: [
      { es: "Ayer fui al doctor porque me dolía la garganta.", en: "Yesterday I went to the doctor because my throat hurt." },
      { es: "Ayer fui al doctor y me dio unas pastillas.", en: "Yesterday I went to the doctor and he gave me some pills." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-ya-comi-gracias": {
    definitionEs: "Sirve para rechazar con amabilidad la comida que te ofrecen, porque comiste hace poco.",
    examples: [
      { es: "—¿Quieres unos tacos? —No, ya comí, gracias.", en: "—Do you want some tacos? —No, I already ate, thanks." },
      { es: "Ya comí, gracias, pero sí te acepto un café.", en: "I already ate, thanks, but I'll take a coffee." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-ya-termine": {
    definitionEs: "Sirve para avisar que acabaste lo que estabas haciendo.",
    examples: [
      { es: "Maestra, ya terminé el examen.", en: "Miss, I've finished the test.", context: "En la escuela." },
      { es: "Ya terminé, ¿te ayudo con los trastes?", en: "I'm done. Do you want help with the dishes?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-perdi-mi-cartera": {
    definitionEs: "Sirve para decir que no sabes dónde quedó el objeto donde guardas tu dinero y tus tarjetas.",
    examples: [
      { es: "Perdí mi cartera en el camión.", en: "I lost my wallet on the bus." },
      { es: "Perdí mi cartera y tengo que cancelar las tarjetas.", en: "I lost my wallet and I have to cancel my cards." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-que-hiciste-ayer": {
    definitionEs: "Sirve para preguntarle a alguien cómo pasó el día anterior.",
    examples: [
      { es: "Oye, ¿qué hiciste ayer? No te vi en la escuela.", en: "Hey, what did you do yesterday? I didn't see you at school." },
      { es: "¿Qué hiciste ayer en la tarde? Te marqué y no contestaste.", en: "What did you do yesterday afternoon? I called you and you didn't answer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-como-te-fue": {
    definitionEs: "Sirve para preguntar a alguien si algo le salió bien o mal.",
    examples: [
      { es: "¡Hola, hijo! ¿Cómo te fue hoy en la escuela?", en: "Hi, son! How did school go today?" },
      { es: "¿Cómo te fue en tu primer día de trabajo?", en: "How did your first day at work go?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ayer-me-fue-muy-bien": {
    definitionEs: "Sirve para contestar que algo te salió como querías.",
    examples: [
      { es: "—¿Cómo te fue en la entrevista? —Me fue muy bien.", en: "—How did the interview go? —It went really well." },
      { es: "Me fue muy bien en el viaje, gracias por preguntar.", en: "The trip went really well, thanks for asking." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ya-todavia-ya-no-tengo-hambre": {
    definitionEs: "Sirve para decir que comiste lo suficiente y no quieres más comida.",
    examples: [
      { es: "Gracias, ya no tengo hambre. Estuvo delicioso.", en: "Thanks, I'm not hungry anymore. It was delicious." },
      { es: "No me sirvas más, ya no tengo hambre.", en: "Don't give me any more, I'm not hungry anymore." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-ya-todavia-todavia-estoy-en-la-oficina": {
    definitionEs: "Sirve para avisar que sigues en tu lugar de trabajo y no has salido.",
    examples: [
      { es: "Todavía estoy en la oficina; llego como a las ocho.", en: "I'm still at the office; I'll be home around eight." },
      { es: "Amor, todavía estoy en la oficina. ¿Ya cenaron los niños?", en: "Honey, I'm still at the office. Have the kids had dinner?", context: "Por teléfono." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-conectar-ideas-no-se-si-puedo-ir": {
    definitionEs: "Sirve para responder a una invitación sin comprometerte, mostrando duda de forma suave.",
    examples: [
      { es: "Gracias por la invitación, pero no sé si puedo ir; te confirmo el viernes.", en: "Thanks for the invitation, but I don't know if I can make it; I'll let you know on Friday." },
      { es: "No sé si puedo ir a la boda; depende de cómo me vaya con el trabajo esa semana.", en: "I don't know if I can go to the wedding; it depends on how work goes that week." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-problemas-y-emergencias-se-fue-la-luz": {
    definitionEs: "Se dice cuando de pronto deja de llegar la electricidad a una casa o a una zona.",
    examples: [
      { es: "Se fue la luz y no pude terminar la tarea.", en: "The power went out and I couldn't finish my homework." },
      { es: "Ayer en la noche se fue la luz en toda la colonia.", en: "Last night the power went out in the whole neighborhood." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-por-telefono-y-mensajes-esta-ana": {
    definitionEs: "Sirve para preguntar por teléfono o en la puerta si una persona se encuentra ahí.",
    examples: [
      { es: "¿Bueno? Buenas tardes, ¿está Ana?", en: "Hello? Good afternoon, is Ana there?", context: "Por teléfono." },
      { es: "Hola, soy Diego. ¿Está Ana? No contesta su celular.", en: "Hi, it's Diego. Is Ana there? She's not answering her cell." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-por-telefono-y-mensajes-no-te-escucho-bien": {
    definitionEs: "Sirve para decir en una llamada que la conexión es mala y no oyes claro.",
    examples: [
      { es: "¿Bueno? No te escucho bien, estoy en el metro.", en: "Hello? I can't hear you well, I'm on the subway." },
      { es: "Perdón, no te escucho bien. ¿Me marcas otra vez?", en: "Sorry, I can't hear you well. Can you call me back?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-por-telefono-y-mensajes-te-marco-mas-tarde": {
    definitionEs: "En México, sirve para avisar que vas a llamarle a alguien por teléfono después.",
    examples: [
      { es: "Ahorita estoy manejando. Te marco más tarde.", en: "I'm driving right now. I'll call you later." },
      { es: "Estoy en una junta; te marco más tarde, ¿sí?", en: "I'm in a meeting; I'll call you later, okay?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "frases-por-telefono-y-mensajes-ya-vi-tu-mensaje": {
    definitionEs: "Sirve para avisar que leíste lo que alguien te escribió.",
    examples: [
      { es: "Ya vi tu mensaje, ahorita te contesto.", en: "I saw your message; I'll answer you in a minute." },
      { es: "Perdón, ya vi tu mensaje. Sí puedo ir mañana.", en: "Sorry, I just saw your message. Yes, I can go tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: cortesía, respuestas y preguntas --------------------------------------
  "basico-palabras-de-cortesia-no-te-preocupes": {
    definitionEs: "Se dice a un amigo o familiar para calmarlo y decirle que todo va a estar bien.",
    examples: [
      { es: "No te preocupes, mañana te ayudo con la tarea.", en: "Don't worry, I'll help you with your homework tomorrow." },
      { es: "—Perdón, rompí un vaso. —No te preocupes, no pasa nada.", en: "—Sorry, I broke a glass. —Don't worry, it's no big deal." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-palabras-de-cortesia-felicidades": {
    definitionEs: "Se dice para alegrarse con alguien por algo bueno o por su cumpleaños.",
    examples: [
      { es: "¡Felicidades por tu cumpleaños, tía!", en: "Happy birthday, Auntie!" },
      { es: "Me dijeron que vas a ser papá. ¡Felicidades!", en: "They told me you're going to be a dad. Congratulations!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-claro-que-si": {
    definitionEs: "Sirve para responder que sí con mucho gusto y sin dudas.",
    examples: [
      { es: "—¿Me ayudas con las bolsas? —¡Claro que sí!", en: "—Can you help me with the bags? —Of course!" },
      { es: "Claro que sí, señora, ahorita se lo traigo.", en: "Yes, of course, ma'am, I'll bring it right away." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-a-lo-mejor": {
    definitionEs: "Se dice para expresar que algo puede pasar, pero no es seguro.",
    examples: [
      { es: "A lo mejor vamos a la playa en diciembre.", en: "Maybe we'll go to the beach in December." },
      { es: "No contesta; a lo mejor está dormida.", en: "She's not answering; maybe she's asleep." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-no-se": {
    definitionEs: "Sirve para decir que te falta una información o que desconoces la respuesta.",
    examples: [
      { es: "—¿A qué hora abre el banco? —No sé, pregúntale al policía.", en: "—What time does the bank open? —I don't know, ask the police officer." },
      { es: "No sé, mamá, yo no lo vi.", en: "I don't know, Mom, I didn't see it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-de-veras": {
    definitionEs: "En lenguaje coloquial, sirve para decir que algo es cierto o para preguntar, con sorpresa, si lo es.",
    examples: [
      { es: "¿De veras te vas a ir a vivir a Mérida? No me lo esperaba.", en: "Are you really moving to Mérida? I didn't see that coming." },
      { es: "Te lo digo de veras: si no fuera por ti, no habría terminado la tesis.", en: "I mean it: if it weren't for you, I wouldn't have finished my thesis." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-en-serio": {
    definitionEs: "Sirve para preguntar con sorpresa si algo es verdad.",
    examples: [
      { es: "¿En serio ganaste la rifa?", en: "Did you seriously win the raffle?" },
      { es: "—Me voy a casar. —¿En serio? ¡Qué gusto!", en: "—I'm getting married. —Really? That's great!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-si-no-y-respuestas-ya": {
    definitionEs: "Sirve para decir que algo ocurrió antes de este instante, o para pedir que algo termine.",
    examples: [
      { es: "Ya llegué a la casa, mamá.", en: "I'm home now, Mom.", context: "En un mensaje." },
      { es: "¿Ya comiste? Hay sopa en la cocina.", en: "Have you eaten yet? There's soup in the kitchen." },
    ],
    collocations: [
      { es: "ya no", en: "not anymore" },
      { es: "ya voy", en: "I'm coming" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-preguntas-utiles-que-paso": {
    definitionEs: "Sirve para preguntar lo que ocurrió; en México también es un saludo informal entre amigos.",
    examples: [
      { es: "¿Qué pasó? ¿Por qué estás llorando?", en: "What happened? Why are you crying?" },
      { es: "¿Qué pasó, Toño? ¿Cómo estás?", en: "What's up, Toño? How are you?", context: "Saludo entre amigos." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-salvavidas-puede-repetir": {
    definitionEs: "Sirve para pedir con cortesía a una persona que tratas de usted que diga algo otra vez.",
    examples: [
      { es: "Perdón, ¿puede repetir su nombre, por favor?", en: "Sorry, could you repeat your name, please?" },
      { es: "Disculpe, ¿puede repetir la pregunta? No entendí.", en: "Excuse me, could you repeat the question? I didn't understand." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-frases-salvavidas-un-momento": {
    definitionEs: "Sirve para pedir a alguien que espere un poco.",
    examples: [
      { es: "¿Bueno? Sí, un momento, ahorita le paso a mi mamá.", en: "Hello? Yes, just a moment, I'll put my mom on.", context: "Por teléfono." },
      { es: "Espérame un momento, voy por mi chamarra.", en: "Wait for me a second, I'm going to get my jacket." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-me-lo-llevo": {
    definitionEs: "Se dice en una tienda para avisar que decides comprar algo.",
    examples: [
      { es: "Me gusta mucho este reloj. Me lo llevo.", en: "I really like this watch. I'll take it." },
      { es: "¿Cuánto cuesta el sombrero? Bueno, me lo llevo.", en: "How much is the hat? Okay, I'll take it." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pedir-y-comprar-que-me-recomienda": {
    definitionEs: "Sirve para pedir con cortesía una sugerencia a un mesero o a un vendedor.",
    examples: [
      { es: "Joven, ¿qué me recomienda de postre?", en: "Excuse me, what do you recommend for dessert?", context: "En un restaurante." },
      { es: "Busco un regalo para mi esposa. ¿Qué me recomienda?", en: "I'm looking for a gift for my wife. What do you recommend?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Viaje y tiempo --------------------------------------------------------------
  "viaje-aeropuerto": {
    definitionEs: "Lugar donde salen y llegan los aviones.",
    examples: [
      { es: "Mi papá nos llevó al aeropuerto en la madrugada.", en: "My dad took us to the airport before dawn." },
      { es: "Te espero en el aeropuerto, en la sala de llegadas.", en: "I'll wait for you at the airport, in the arrivals hall." },
    ],
    collocations: [
      { es: "ir al aeropuerto", en: "to go to the airport" },
      { es: "llegar al aeropuerto", en: "to get to the airport" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-equipaje": {
    definitionEs: "Conjunto de maletas y bolsas que llevas cuando viajas.",
    examples: [
      { es: "¿Dónde recojo mi equipaje?", en: "Where do I pick up my luggage?" },
      { es: "Solo llevo equipaje de mano porque es un viaje corto.", en: "I'm only taking carry-on luggage because it's a short trip." },
    ],
    collocations: [
      { es: "equipaje de mano", en: "carry-on luggage" },
      { es: "recoger el equipaje", en: "to pick up the luggage" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-llegada": {
    definitionEs: "Acción de entrar a un lugar al final de un viaje, o el momento en que eso ocurre.",
    examples: [
      { es: "A nuestra llegada a Oaxaca, la familia ya nos esperaba con un mole recién hecho.", en: "When we arrived in Oaxaca, the family was already waiting for us with freshly made mole." },
      { es: "La llegada de tantos turistas ha cambiado por completo la vida del pueblo.", en: "The arrival of so many tourists has completely changed life in the town.", context: "En las noticias." },
    ],
    collocations: [
      { es: "la sala de llegadas", en: "the arrivals hall" },
      { es: "la hora de llegada", en: "the arrival time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-vuelo": {
    definitionEs: "Viaje que se hace en avión de un lugar a otro.",
    examples: [
      { es: "El vuelo a Cancún dura dos horas.", en: "The flight to Cancún takes two hours." },
      { es: "Cancelaron nuestro vuelo por la lluvia.", en: "They canceled our flight because of the rain." },
    ],
    collocations: [
      { es: "perder el vuelo", en: "to miss the flight" },
      { es: "un vuelo directo", en: "a direct flight" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-maleta": {
    definitionEs: "Caja con asa que sirve para llevar ropa y otras cosas cuando viajas.",
    examples: [
      { es: "Ya hice la maleta para el viaje.", en: "I've already packed my suitcase for the trip." },
      { es: "¿Me ayudas a bajar las maletas del carro?", en: "Can you help me get the suitcases out of the car?" },
    ],
    collocations: [{ es: "hacer la maleta", en: "to pack (a suitcase)" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "viaje-reservacion": {
    definitionEs: "Acuerdo para apartar un lugar en un hotel, un restaurante o un vuelo para cierta fecha.",
    examples: [
      { es: "Hice una reservación para cuatro personas el sábado.", en: "I made a reservation for four people on Saturday." },
      { es: "Buenas noches, ¿tienen reservación?", en: "Good evening, do you have a reservation?", context: "En un restaurante." },
    ],
    collocations: [{ es: "hacer una reservación", en: "to make a reservation" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-temprano": {
    definitionEs: "En las primeras horas del día, o antes de la hora normal.",
    examples: [
      { es: "Mañana salimos temprano para el pueblo.", en: "Tomorrow we're leaving early for the town." },
      { es: "Llegué temprano a la cita con el dentista.", en: "I got to my dentist appointment early." },
    ],
    collocations: [
      { es: "muy temprano", en: "very early" },
      { es: "levantarse temprano", en: "to get up early" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-ahora": {
    definitionEs: "En este mismo instante, en el tiempo presente.",
    examples: [
      { es: "Ahora vivo en Monterrey con mi familia.", en: "Now I live in Monterrey with my family." },
      { es: "Ven ahora, por favor, te necesito.", en: "Come now, please, I need you." },
    ],
    collocations: [{ es: "ahora mismo", en: "right now" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "tiempo-todavia": {
    definitionEs: "Sirve para decir que algo sigue pasando o que aún no ha pasado.",
    examples: [
      { es: "Mi abuela todavía vive en el rancho.", en: "My grandma still lives on the ranch." },
      { es: "¿Todavía tienes hambre? Hay más arroz.", en: "Are you still hungry? There's more rice." },
    ],
    collocations: [{ es: "todavía no", en: "not yet" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-plaza": {
    definitionEs: "Lugar abierto y amplio de una ciudad o un pueblo, con bancas y árboles, donde se junta la gente.",
    examples: [
      { es: "Los domingos hay música en la plaza del pueblo.", en: "On Sundays there's music in the town square." },
      { es: "Compramos unos elotes en la plaza.", en: "We bought some corn on the cob in the square." },
    ],
    collocations: [{ es: "la plaza principal", en: "the main square" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "ciudad-hospital": {
    definitionEs: "Lugar donde médicos y enfermeras atienden a personas enfermas o heridas.",
    examples: [
      { es: "Mi tía trabaja de enfermera en el hospital.", en: "My aunt works as a nurse at the hospital." },
      { es: "Llevamos a mi abuelo al hospital en la noche.", en: "We took my grandpa to the hospital at night." },
    ],
    collocations: [
      { es: "ir al hospital", en: "to go to the hospital" },
      { es: "estar en el hospital", en: "to be in the hospital" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-aunque": {
    definitionEs: "Sirve para unir dos ideas que se oponen, sin que la primera impida la segunda.",
    examples: [
      { es: "Aunque estoy cansada, voy a ir a la fiesta.", en: "Even though I'm tired, I'm going to the party." },
      { es: "Me gusta mucho esa playera, aunque es un poco cara.", en: "I really like that T-shirt, although it's a bit expensive." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "palabras-sin-embargo": {
    definitionEs: "Sirve para presentar una idea que se opone a lo que se dijo antes; es más común por escrito.",
    examples: [
      { es: "El examen fue difícil; sin embargo, todos lo pasaron.", en: "The exam was hard; however, everyone passed it." },
      { es: "Quería ir a la playa. Sin embargo, tuve que trabajar todo el fin de semana.", en: "I wanted to go to the beach. However, I had to work all weekend." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "sentimientos-extranar": {
    definitionEs: "Sentir tristeza porque alguien o algo está lejos o ya no está contigo.",
    examples: [
      { es: "Extraño mucho la comida de mi mamá.", en: "I really miss my mom's cooking." },
      { es: "Los niños extrañan a su papá cuando viaja.", en: "The kids miss their dad when he travels." },
    ],
    collocations: [
      { es: "extrañar a alguien", en: "to miss someone" },
      { es: "extrañar mucho", en: "to miss a lot" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-preguntar": {
    definitionEs: "Decir algo a alguien para saber una información.",
    examples: [
      { es: "Mi hijo siempre pregunta por qué el cielo es azul.", en: "My son always asks why the sky is blue." },
      { es: "Le pregunté al mesero si había mesa afuera.", en: "I asked the waiter if there was a table outside." },
    ],
    collocations: [
      { es: "preguntar por alguien", en: "to ask about someone" },
      { es: "preguntar la hora", en: "to ask the time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-contestar": {
    definitionEs: "Responder a una pregunta, una llamada o un mensaje.",
    examples: [
      { es: "Cuando le pregunté por su hermano, me contestó que prefería no hablar del tema.", en: "When I asked about his brother, he answered that he'd rather not talk about it." },
      { es: "Si me hubieras contestado el teléfono, te habría explicado todo.", en: "If you'd answered the phone, I would have explained everything." },
    ],
    collocations: [
      { es: "contestar el teléfono", en: "to answer the phone" },
      { es: "contestar un correo", en: "to answer an email" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-tirar": {
    definitionEs: "Lanzar algo con la mano, o echar a la basura lo que ya no sirve.",
    examples: [
      { es: "No tires basura en la calle.", en: "Don't throw trash on the street." },
      { es: "Ya tiré la comida que estaba echada a perder.", en: "I already threw out the food that had gone bad." },
    ],
    collocations: [
      { es: "tirar la basura", en: "to throw out the trash" },
      { es: "tirar a la basura", en: "to throw in the trash" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo más natural; traducción de colocación corregida. Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-prender": {
    definitionEs: "Hacer que funcione un aparato o que dé luz.",
    examples: [
      { es: "Prende la tele, ya va a empezar el partido.", en: "Turn on the TV, the game's about to start." },
      { es: "Hace frío; voy a prender el calentador.", en: "It's cold; I'm going to turn on the heater." },
    ],
    collocations: [
      { es: "prender la luz", en: "to turn on the light" },
      { es: "prender la tele", en: "to turn on the TV" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "verbos-accion-apagar": {
    definitionEs: "Hacer que un aparato deje de funcionar, o que una luz o un fuego se termine.",
    examples: [
      { es: "Apaguen sus celulares durante la clase, por favor.", en: "Please turn off your phones during class.", context: "En la escuela." },
      { es: "Olvidé apagar la estufa antes de salir.", en: "I forgot to turn off the stove before I left." },
    ],
    collocations: [
      { es: "apagar la luz", en: "to turn off the light" },
      { es: "apagar el celular", en: "to turn off your phone" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "naturaleza-montana": {
    definitionEs: "Terreno muy alto y grande, más alto que un cerro.",
    examples: [
      { es: "En la montaña hace mucho frío en la noche.", en: "It gets very cold in the mountains at night." },
      { es: "Vimos la nieve en las montañas desde el carro.", en: "We saw the snow on the mountains from the car." },
    ],
    collocations: [{ es: "subir una montaña", en: "to climb a mountain" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "naturaleza-rio": {
    definitionEs: "Corriente natural de agua que va hasta el mar o hasta un lago.",
    examples: [
      { es: "Mi abuelo pescaba en el río cuando era niño.", en: "My grandpa used to fish in the river when he was a boy." },
      { es: "Hay un puente viejo sobre el río.", en: "There's an old bridge over the river." },
    ],
    collocations: [{ es: "la orilla del río", en: "the riverbank" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "dinero-ahorrar": {
    definitionEs: "Guardar dinero y no gastarlo, para usarlo después.",
    examples: [
      { es: "Si ahorramos un poco cada mes, podremos comprar un carro.", en: "If we save a little every month, we'll be able to buy a car." },
      { es: "Este año he ahorrado más que nunca.", en: "This year I've saved more than ever." },
    ],
    collocations: [
      { es: "ahorrar dinero", en: "to save money" },
      { es: "ahorrar tiempo", en: "to save time" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: pronombres, números y familia -------------------------------------------
  "basico-pronombres-mio": {
    definitionEs: "Que pertenece a la persona que habla.",
    examples: [
      { es: "Ese celular no es mío, es de Laura.", en: "That phone isn't mine, it's Laura's." },
      { es: "—¿De quién son estos lentes? —Son míos.", en: "—Whose glasses are these? —They're mine." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-tuyo": {
    definitionEs: "Que pertenece a la persona con la que hablas, en trato de tú.",
    examples: [
      { es: "¿Esta chamarra es tuya? Estaba en la silla.", en: "Is this jacket yours? It was on the chair." },
      { es: "Mi casa está lejos; la tuya está más cerca.", en: "My house is far away; yours is closer." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-suyo": {
    definitionEs: "Que pertenece a él, a ella, a ellos o a la persona que tratas de usted.",
    examples: [
      { es: "Señora, ¿esta bolsa es suya?", en: "Ma'am, is this bag yours?" },
      { es: "—¿Es la maleta de Pedro? —Sí, es suya.", en: "—Is that Pedro's suitcase? —Yes, it's his." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-alguien": {
    definitionEs: "Una persona, sin decir quién es.",
    examples: [
      { es: "Alguien dejó un paquete en la puerta.", en: "Someone left a package at the door." },
      { es: "¿Hay alguien en el baño? La puerta está cerrada.", en: "Is anyone in the bathroom? The door is shut." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-pronombres-nadie": {
    definitionEs: "Ninguna persona.",
    examples: [
      { es: "No hay nadie en la oficina a esta hora.", en: "There's no one at the office at this hour." },
      { es: "Nadie quiere lavar los trastes hoy.", en: "Nobody wants to do the dishes today." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-numeros-millon": {
    definitionEs: "Número que equivale a mil veces mil.",
    examples: [
      { es: "En la Ciudad de México viven millones de personas.", en: "Millions of people live in Mexico City." },
      { es: "Mi tío ganó un millón de pesos en un concurso.", en: "My uncle won a million pesos in a contest." },
    ],
    collocations: [{ es: "un millón de pesos", en: "a million pesos" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-suegro": {
    definitionEs: "Padre de tu esposo o de tu esposa.",
    examples: [
      { es: "Mis suegros viven en Toluca.", en: "My in-laws live in Toluca." },
      { es: "Mi suegro nos invitó a comer barbacoa el domingo.", en: "My father-in-law invited us for barbacoa on Sunday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-suegra": {
    definitionEs: "Madre de tu esposo o de tu esposa.",
    examples: [
      { es: "Mi suegra me enseñó a hacer tamales.", en: "My mother-in-law taught me how to make tamales." },
      { es: "Mañana viene mi suegra a visitarnos.", en: "My mother-in-law is coming to visit us tomorrow." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-cunado": {
    definitionEs: "Hermano de tu esposo o esposa, o esposo de tu hermana.",
    examples: [
      { es: "Mi cuñado es mecánico y tiene un taller.", en: "My brother-in-law is a mechanic and has a garage." },
      { es: "Invité a mis cuñados a la fiesta.", en: "I invited my in-laws to the party." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-cunada": {
    definitionEs: "Hermana de tu esposo o esposa, o esposa de tu hermano.",
    examples: [
      { es: "Mi cuñada y yo vamos juntas al gimnasio.", en: "My sister-in-law and I go to the gym together." },
      { es: "Le marqué a mi cuñada para su cumpleaños.", en: "I called my sister-in-law on her birthday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-padrino": {
    definitionEs: "Hombre que acompaña a un niño en su bautizo, o que apoya a los novios en una boda.",
    examples: [
      { es: "Mis padrinos de bautizo viven en Querétaro.", en: "My baptism godparents live in Querétaro." },
      { es: "Mi tío fue padrino de anillos en la boda.", en: "My uncle was the ring sponsor at the wedding." },
    ],
    collocations: [
      { es: "padrino de bautizo", en: "baptism godfather" },
      { es: "padrino de anillos", en: "ring sponsor (at a wedding)" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-madrina": {
    definitionEs: "Mujer que acompaña a un niño en su bautizo, o que apoya a los novios en una boda.",
    examples: [
      { es: "Mi madrina me compró el vestido para mi primera comunión.", en: "My godmother bought me the dress for my first communion." },
      { es: "Mi prima va a ser madrina de pastel en la boda.", en: "My cousin is going to be the cake sponsor at the wedding." },
    ],
    collocations: [{ es: "madrina de bautizo", en: "baptism godmother" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-compadre": {
    definitionEs: "Padrino de tu hijo o padre de tu ahijado; también, un amigo muy cercano.",
    examples: [
      { es: "¿Qué tal, compadre? ¿Cómo está la familia?", en: "How's it going, buddy? How's the family?" },
      { es: "Mi compadre fue el padrino de bautizo de mi hija.", en: "My compadre was my daughter's baptism godfather." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-familia-y-personas-comadre": {
    definitionEs: "Madrina de tu hijo o madre de tu ahijado; también, una amiga muy cercana.",
    examples: [
      { es: "Voy a tomar un café con mi comadre.", en: "I'm going to have coffee with my comadre." },
      { es: "Mi comadre Lupe siempre me cuida a los niños.", en: "My friend Lupe always looks after my kids for me." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: conectores y tiempo -----------------------------------------------------
  "basico-conectores-y-palabras-utiles-sino": {
    definitionEs: "Sirve después de una negación para dar la idea correcta en lugar de la que se negó.",
    examples: [
      { es: "No vivo en Puebla, sino en Tlaxcala.", en: "I don't live in Puebla, but in Tlaxcala." },
      { es: "El examen no es el lunes, sino el martes.", en: "The exam isn't on Monday, it's on Tuesday." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-entonces": {
    definitionEs: "Sirve para sacar una conclusión o para decir lo que pasa después.",
    examples: [
      { es: "Entonces, ¿vas a venir a la fiesta o no?", en: "So, are you coming to the party or not?" },
      { es: "Se acabó el pan, entonces fui a la tienda.", en: "We ran out of bread, so I went to the store." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-mientras": {
    definitionEs: "Sirve para decir que dos cosas pasan al mismo tiempo.",
    examples: [
      { es: "Escucho música mientras manejo al trabajo.", en: "I listen to music while I drive to work." },
      { es: "Mi hermana estudiaba mientras yo veía la tele.", en: "My sister was studying while I watched TV." },
    ],
    collocations: [{ es: "mientras tanto", en: "meanwhile" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-por-eso": {
    definitionEs: "Sirve para presentar el resultado de lo que se dijo antes.",
    examples: [
      { es: "Estaba enfermo; por eso no fui a la escuela.", en: "I was sick; that's why I didn't go to school." },
      { es: "Mi mamá es de Veracruz, por eso le gusta tanto el café.", en: "My mom is from Veracruz; that's why she likes coffee so much." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-solamente": {
    definitionEs: "Nada más; sin otra cosa ni otra persona.",
    examples: [
      { es: "Solamente quiero un café, gracias.", en: "I just want a coffee, thanks." },
      { es: "La tienda abre solamente los fines de semana.", en: "The shop only opens on weekends." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-de-repente": {
    definitionEs: "De forma rápida y sin aviso; en México también puede significar «a veces».",
    examples: [
      { es: "Estábamos cenando y de repente se fue la luz.", en: "We were having dinner and suddenly the power went out." },
      { es: "De repente voy al cine con mis amigos, pero no muy seguido.", en: "Sometimes I go to the movies with my friends, but not very often." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-conectores-y-palabras-utiles-ojala": {
    definitionEs: "Sirve para expresar un deseo fuerte de que algo pase.",
    examples: [
      { es: "Ojalá que encuentres trabajo pronto.", en: "I hope you find a job soon." },
      { es: "¡Ojalá no llueva el día de la boda!", en: "I hope it doesn't rain on the wedding day!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-anoche": {
    definitionEs: "En la noche de ayer.",
    examples: [
      { es: "Anoche no dormí bien por el ruido de la calle.", en: "Last night I didn't sleep well because of the street noise." },
      { es: "¿Viste el partido anoche? ¡Qué golazo!", en: "Did you see the game last night? What a goal!" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-antier": {
    definitionEs: "En México, el día anterior a ayer.",
    examples: [
      { es: "Antier me llegó el paquete que pedí.", en: "The package I ordered arrived the day before yesterday." },
      { es: "Te mandé un correo antier; ¿no lo viste?", en: "I sent you an email the day before yesterday; didn't you see it?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-antes": {
    definitionEs: "En un tiempo anterior a otro.",
    examples: [
      { es: "Antes vivíamos en un departamento más chico.", en: "We used to live in a smaller apartment." },
      { es: "Siempre llego a la escuela antes que la maestra.", en: "I always get to school before the teacher." },
    ],
    collocations: [
      { es: "antes de", en: "before" },
      { es: "antes que nada", en: "first of all" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-tiempo-y-calendario-anteayer": {
    definitionEs: "El día anterior a ayer; se usa más al escribir o al hablar con formalidad.",
    examples: [
      { es: "La reunión fue anteayer, en la sala principal.", en: "The meeting was the day before yesterday, in the main room." },
      { es: "Anteayer recibí su carta, muchas gracias.", en: "I received your letter the day before yesterday, thank you very much." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: casa y comida --------------------------------------------------------------
  "basico-la-casa-toalla": {
    definitionEs: "Tela suave que sirve para secarse el cuerpo o las manos.",
    examples: [
      { es: "No olvides llevar tu toalla a la alberca.", en: "Don't forget to take your towel to the pool." },
      { es: "Cuelga la toalla mojada en el patio.", en: "Hang the wet towel in the yard." },
    ],
    collocations: [
      { es: "toalla de baño", en: "bath towel" },
      { es: "toalla de playa", en: "beach towel" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-la-casa-cepillo": {
    definitionEs: "Objeto con un mango y muchos pelitos cortos, que sirve para limpiar o arreglar algo.",
    examples: [
      { es: "Necesito un cepillo nuevo para el pelo.", en: "I need a new hairbrush." },
      { es: "Compré cepillos de dientes para toda la familia.", en: "I bought toothbrushes for the whole family." },
    ],
    collocations: [
      { es: "cepillo de dientes", en: "toothbrush" },
      { es: "cepillo para el pelo", en: "hairbrush" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-comida-pastel": {
    definitionEs: "Postre dulce y suave hecho con harina y azúcar, que se come en fiestas y cumpleaños.",
    examples: [
      { es: "Mi mamá hizo un pastel de chocolate.", en: "My mom made a chocolate cake." },
      { es: "¿Quién va a partir el pastel?", en: "Who's going to cut the cake?", context: "En una fiesta." },
    ],
    collocations: [
      { es: "pastel de cumpleaños", en: "birthday cake" },
      { es: "partir el pastel", en: "to cut the cake" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: verbos comunes 1 -----------------------------------------------------------
  "basico-verbos-comunes-1-mirar": {
    definitionEs: "Dirigir la vista hacia algo o alguien con atención; también, al hablar, sirve para llamar la atención.",
    examples: [
      { es: "Se quedó mirando por la ventana un buen rato, sin decir nada.", en: "She stood looking out the window for quite a while, without saying a word." },
      { es: "Mira, no quiero discutir, pero esto no se puede quedar así.", en: "Look, I don't want to argue, but we can't leave things like this." },
    ],
    collocations: [{ es: "mirar por la ventana", en: "to look out the window" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-recibir": {
    definitionEs: "Llegarle a uno algo que otra persona le da o le manda.",
    examples: [
      { es: "Recibí un mensaje de mi jefe muy temprano.", en: "I got a message from my boss very early." },
      { es: "Este mes no recibí mi sueldo a tiempo.", en: "This month I didn't get my pay on time." },
    ],
    collocations: [
      { es: "recibir un regalo", en: "to get a present" },
      { es: "recibir un mensaje", en: "to get a message" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo cambiado al sentido de la tarjeta (recibir algo, no recibir a personas). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-dejar": {
    definitionEs: "Poner algo en un lugar y no llevarlo; también, permitir que alguien haga algo.",
    examples: [
      { es: "Mis papás no me dejan salir entre semana.", en: "My parents don't let me go out on weekdays." },
      { es: "¿Dónde dejaste el control de la tele?", en: "Where did you leave the TV remote?" },
    ],
    collocations: [
      { es: "dejar un recado", en: "to leave a message" },
      { es: "dejar de", en: "to stop (doing something)" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-acostarse": {
    definitionEs: "Echarse en la cama para dormir o descansar.",
    examples: [
      { es: "Anoche me acosté muy tarde.", en: "Last night I went to bed very late." },
      { es: "Acuéstate un rato si te duele la cabeza.", en: "Lie down for a while if you have a headache." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-lavar": {
    definitionEs: "Limpiar algo con agua y jabón.",
    examples: [
      { es: "Hoy me toca lavar el carro.", en: "It's my turn to wash the car today." },
      { es: "Lava bien las fresas antes de comerlas.", en: "Wash the strawberries well before you eat them." },
    ],
    collocations: [
      { es: "lavar los trastes", en: "to do the dishes" },
      { es: "lavar la ropa", en: "to do the laundry" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-limpiar": {
    definitionEs: "Quitar la mugre o el polvo de algo.",
    examples: [
      { es: "Limpia la mesa, ya vamos a comer.", en: "Wipe the table, we're about to eat." },
      { es: "En la oficina limpian los baños cada mañana.", en: "At the office they clean the bathrooms every morning." },
    ],
    collocations: [{ es: "limpiar la casa", en: "to clean the house" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-vestirse": {
    definitionEs: "Ponerse la ropa.",
    examples: [
      { es: "Mi hijo ya se viste solo.", en: "My son gets dressed by himself now." },
      { es: "Me vestí de negro para el funeral de mi tío.", en: "I dressed in black for my uncle's funeral." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-peinarse": {
    definitionEs: "Arreglarse el pelo con un cepillo o algo parecido.",
    examples: [
      { es: "Péinate antes de salir, traes el pelo todo parado.", en: "Do your hair before you go out, it's sticking up all over." },
      { es: "Mi abuela se peinaba con una trenza larga.", en: "My grandma used to wear her hair in a long braid." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-sentarse": {
    definitionEs: "Ponerse en una silla, un sillón o el suelo para descansar.",
    examples: [
      { es: "Siéntate aquí junto a mí.", en: "Sit here next to me." },
      { es: "Nos sentamos en la última fila del cine.", en: "We sat in the back row at the movies." },
    ],
    collocations: [{ es: "sentarse a la mesa", en: "to sit down at the table" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-jugar": {
    definitionEs: "Hacer algo para divertirse, como un deporte o una actividad con reglas.",
    examples: [
      { es: "¿Jugamos cartas después de la cena?", en: "Shall we play cards after dinner?" },
      { es: "Mi papá jugaba beisbol cuando era joven.", en: "My dad played baseball when he was young." },
    ],
    collocations: [
      { es: "jugar futbol", en: "to play soccer" },
      { es: "jugar cartas", en: "to play cards" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-tocar": {
    definitionEs: "Poner la mano sobre algo; también, hacer sonar un instrumento o llamar a una puerta.",
    examples: [
      { es: "Alguien está tocando la puerta, ¿puedes abrir?", en: "Someone's knocking at the door, can you get it?" },
      { es: "En el museo no se pueden tocar las esculturas.", en: "You can't touch the sculptures in the museum." },
    ],
    collocations: [
      { es: "tocar la guitarra", en: "to play the guitar" },
      { es: "tocar la puerta", en: "to knock on the door" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-visitar": {
    definitionEs: "Ir a ver a alguien a su casa, o ir a conocer un lugar.",
    examples: [
      { es: "Cada diciembre visitamos a mis abuelos en Puebla.", en: "Every December we visit my grandparents in Puebla." },
      { es: "Ayer visité el centro histórico con unos amigos.", en: "Yesterday I visited the historic center with some friends." },
    ],
    collocations: [
      { es: "visitar a alguien", en: "to visit someone" },
      { es: "visitar un museo", en: "to visit a museum" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-morir": {
    definitionEs: "Dejar de vivir.",
    examples: [
      { es: "Si no las riegas, las plantas se mueren.", en: "If you don't water them, the plants die." },
      { es: "Muchas personas mueren cada año en accidentes de carretera.", en: "Many people die every year in highway accidents.", context: "En las noticias." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-nacer": {
    definitionEs: "Salir del cuerpo de la madre y empezar a vivir.",
    examples: [
      { es: "Yo nací en Morelia, pero crecí en Querétaro.", en: "I was born in Morelia, but I grew up in Querétaro." },
      { es: "¿En qué hospital naciste?", en: "Which hospital were you born in?" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-volver": {
    definitionEs: "Regresar al lugar de donde saliste.",
    examples: [
      { es: "Mis papás vuelven del viaje el domingo.", en: "My parents get back from their trip on Sunday." },
      { es: "¿A qué hora volviste anoche?", en: "What time did you get back last night?" },
    ],
    collocations: [{ es: "volver a casa", en: "to come back home" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-quedar": {
    definitionEs: "Haber todavía algo de una cosa; también, estar en un lugar o ser de la talla correcta.",
    examples: [
      { es: "¿Dónde queda la estación del metro?", en: "Where's the subway station?" },
      { es: "Esta chamarra me queda grande.", en: "This jacket is too big for me." },
    ],
    collocations: [
      { es: "quedar bien", en: "to fit well" },
      { es: "quedar cerca", en: "to be nearby" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-quedarse": {
    definitionEs: "Permanecer en un lugar y no irse.",
    examples: [
      { es: "Esta noche me quedo en casa de mi prima.", en: "Tonight I'm staying at my cousin's place." },
      { es: "Quédate aquí, ahorita vuelvo.", en: "Stay here, I'll be right back." },
    ],
    collocations: [
      { es: "quedarse en casa", en: "to stay home" },
      { es: "quedarse con algo", en: "to keep something" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-seguir": {
    definitionEs: "Ir detrás de alguien o de algo; también, no parar de hacer algo.",
    examples: [
      { es: "Vamos a seguir por esta calle hasta el parque.", en: "Let's keep going down this street to the park." },
      { es: "Mi hermano seguía dormido cuando salí.", en: "My brother was still asleep when I left." },
    ],
    collocations: [
      { es: "seguir derecho", en: "to keep going straight" },
      { es: "seguir trabajando", en: "to keep working" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-empezar": {
    definitionEs: "Hacer la primera parte de algo, o comenzar a pasar algo.",
    examples: [
      { es: "¿A qué hora empieza la película?", en: "What time does the movie start?" },
      { es: "Mañana empiezo a trabajar en una tienda.", en: "Tomorrow I start working at a store." },
    ],
    collocations: [{ es: "empezar a trabajar", en: "to start working" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Definición más clara. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-terminar": {
    definitionEs: "Llegar al final de algo, o acabarlo.",
    examples: [
      { es: "La película terminó muy tarde.", en: "The movie ended very late." },
      { es: "¿Ya terminaste de comer?", en: "Are you done eating?" },
    ],
    collocations: [{ es: "terminar la tarea", en: "to finish the homework" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-esperar": {
    definitionEs: "Estar en un lugar hasta que alguien llegue o algo pase; también, desear algo.",
    examples: [
      { es: "Espérame en la esquina, ya voy.", en: "Wait for me on the corner, I'm coming." },
      { es: "Te espero afuera del cine a las siete.", en: "I'll wait for you outside the movie theater at seven." },
    ],
    collocations: [{ es: "esperar el camión", en: "to wait for the bus" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-1-buscar": {
    definitionEs: "Tratar de encontrar algo o a alguien.",
    examples: [
      { es: "Busco un departamento cerca del metro.", en: "I'm looking for an apartment near the subway." },
      { es: "¿Me ayudas a buscar mis lentes?", en: "Can you help me look for my glasses?" },
    ],
    collocations: [
      { es: "buscar trabajo", en: "to look for work" },
      { es: "buscar en internet", en: "to search online" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: verbos comunes 2 -----------------------------------------------------------
  "basico-verbos-comunes-2-costar": {
    definitionEs: "Tener un precio: la cantidad de dinero que hay que pagar por algo.",
    examples: [
      { es: "Los boletos del concierto cuestan ochocientos pesos.", en: "The concert tickets cost eight hundred pesos." },
      { es: "La reparación del carro me costó tres mil pesos.", en: "The car repair cost me three thousand pesos." },
    ],
    collocations: [
      { es: "costar mucho", en: "to cost a lot" },
      { es: "costar caro", en: "to be expensive" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Solo el sentido de la tarjeta (precio): definición, un ejemplo y una colocación cambiados. Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-ensenar": {
    definitionEs: "Ayudar a alguien a aprender algo; también, mostrar algo.",
    examples: [
      { es: "Mi papá me enseñó a manejar.", en: "My dad taught me to drive." },
      { es: "Enséñame las fotos del viaje.", en: "Show me the photos from the trip." },
    ],
    collocations: [{ es: "enseñar a leer", en: "to teach to read" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-entender": {
    definitionEs: "Saber o captar qué quiere decir algo o alguien.",
    examples: [
      { es: "¿Entiendes lo que dice la maestra?", en: "Do you understand what the teacher is saying?" },
      { es: "No entendí el chiste, ¿me lo explicas?", en: "I didn't get the joke, can you explain it?" },
    ],
    collocations: [{ es: "entender bien", en: "to understand well" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-comprender": {
    definitionEs: "Captar el sentido de algo; también, aceptar con empatía lo que otra persona siente o hace.",
    examples: [
      { es: "Comprendo que estés cansado, pero hay que terminar esto hoy.", en: "I understand that you're tired, but we have to finish this today." },
      { es: "Con los años comprendí por qué mi abuelo nunca hablaba de esa época.", en: "Over the years I came to understand why my grandfather never talked about that time." },
    ],
    collocations: [{ es: "comprender la situación", en: "to understand the situation" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-creer": {
    definitionEs: "Pensar que algo es verdad o que puede pasar.",
    examples: [
      { es: "Creo que mi hermano llega mañana.", en: "I think my brother arrives tomorrow." },
      { es: "Mi hijo todavía cree en los Reyes Magos.", en: "My son still believes in the Three Kings." },
    ],
    collocations: [
      { es: "creer en", en: "to believe in" },
      { es: "creer que", en: "to think that" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-recordar": {
    definitionEs: "Traer a la mente algo del pasado; también, avisarle a alguien de algo para que no lo olvide.",
    examples: [
      { es: "Recuerdo muy bien mi primer día de escuela.", en: "I remember my first day of school very well." },
      { es: "Recuérdame comprar tortillas en la tarde.", en: "Remind me to buy tortillas this afternoon." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-sentir": {
    definitionEs: "Notar algo con el cuerpo o con el ánimo; también, lamentar algo que pasó.",
    examples: [
      { es: "Siento que alguien nos viene siguiendo desde la esquina.", en: "I feel like someone's been following us since the corner." },
      { es: "Sentí mucho que no pudieras venir a la boda.", en: "I was really sorry you couldn't come to the wedding." },
    ],
    collocations: [{ es: "sentir miedo", en: "to feel afraid" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-sentirse": {
    definitionEs: "Estar de cierta forma en el cuerpo o en el ánimo: bien, mal, triste o cansado.",
    examples: [
      { es: "Hoy me siento muy cansada.", en: "I feel really tired today." },
      { es: "Mi abuelo no se sintió bien en la fiesta.", en: "My grandpa didn't feel well at the party." },
    ],
    collocations: [
      { es: "sentirse bien", en: "to feel well" },
      { es: "sentirse mal", en: "to feel sick" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-llamar": {
    definitionEs: "Hablar a alguien por teléfono; también, decir su nombre en voz alta para que venga.",
    examples: [
      { es: "Mi mamá me llama todos los domingos.", en: "My mom calls me every Sunday." },
      { es: "Llama a los niños, ya está la cena.", en: "Call the kids, dinner's ready." },
    ],
    collocations: [{ es: "llamar por teléfono", en: "to call on the phone" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-mandar": {
    definitionEs: "Hacer que algo llegue a otra persona; también, decirle a alguien lo que debe hacer.",
    examples: [
      { es: "Mándame la foto por mensaje.", en: "Send me the photo in a message." },
      { es: "Mi jefe me mandó a la sucursal del centro.", en: "My boss sent me to the downtown branch." },
    ],
    collocations: [
      { es: "mandar un mensaje", en: "to send a message" },
      { es: "mandar un correo", en: "to send an email" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-contar": {
    definitionEs: "Decir los números en orden; también, decirle a alguien lo que pasó.",
    examples: [
      { es: "Mi hija ya sabe contar hasta cien.", en: "My daughter can already count to a hundred." },
      { es: "Mi abuelo nos contaba historias de cuando era niño.", en: "My grandpa used to tell us stories from when he was a boy." },
    ],
    collocations: [
      { es: "contar un chiste", en: "to tell a joke" },
      { es: "contar con alguien", en: "to count on someone" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-pedir": {
    definitionEs: "Decirle a alguien que te dé o haga algo; también, decir qué quieres comer.",
    examples: [
      { es: "Le pedí ayuda a mi vecino para cargar el sillón.", en: "I asked my neighbor for help carrying the couch." },
      { es: "Yo pido unas enchiladas verdes, por favor.", en: "I'll have the green enchiladas, please.", context: "En un restaurante." },
    ],
    collocations: [
      { es: "pedir la cuenta", en: "to ask for the check" },
      { es: "pedir ayuda", en: "to ask for help" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-prestar": {
    definitionEs: "Dar algo a alguien por un tiempo, para que luego lo regrese.",
    examples: [
      { es: "Mi hermano me prestó su carro el fin de semana.", en: "My brother lent me his car for the weekend." },
      { es: "¿Me prestas una pluma? La mía no pinta.", en: "Can I borrow a pen? Mine doesn't write." },
    ],
    collocations: [
      { es: "prestar dinero", en: "to lend money" },
      { es: "pedir prestado", en: "to borrow" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-devolver": {
    definitionEs: "Regresar algo a su dueño o a la tienda donde lo compraste.",
    examples: [
      { es: "Te devuelvo tu libro mañana.", en: "I'll give you your book back tomorrow." },
      { es: "Fui a la tienda a devolver la licuadora.", en: "I went to the store to return the blender." },
    ],
    collocations: [{ es: "devolver el dinero", en: "to give a refund" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-romper": {
    definitionEs: "Hacer pedazos algo, o dañarlo para que ya no sirva.",
    examples: [
      { es: "El niño rompió la ventana con la pelota.", en: "The boy broke the window with the ball." },
      { es: "Se me rompió el celular y no he podido llamarte.", en: "My phone broke and I haven't been able to call you." },
    ],
    collocations: [{ es: "romperse un hueso", en: "to break a bone" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-2-cortar": {
    definitionEs: "Separar algo en partes con un cuchillo o unas tijeras; también, terminar una llamada.",
    examples: [
      { es: "Voy a cortar el pastel en doce pedazos.", en: "I'm going to cut the cake into twelve pieces." },
      { es: "Se cortó la llamada; te marco otra vez.", en: "The call dropped; I'll call you again." },
    ],
    collocations: [{ es: "cortarse el pelo", en: "to get a haircut" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: verbos comunes 3 -----------------------------------------------------------
  "basico-verbos-comunes-3-casarse": {
    definitionEs: "Unirse en matrimonio con otra persona.",
    examples: [
      { es: "Mis papás se casaron en 1995.", en: "My parents got married in 1995." },
      { es: "¿Cuándo te vas a casar con tu novia?", en: "When are you going to marry your girlfriend?" },
    ],
    collocations: [
      { es: "casarse con alguien", en: "to marry someone" },
      { es: "casarse por la iglesia", en: "to have a church wedding" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-divorciarse": {
    definitionEs: "Terminar un matrimonio por medio de la ley.",
    examples: [
      { es: "Mi amiga se divorció y ahora vive sola con su hija.", en: "My friend got divorced and now lives alone with her daughter." },
      { es: "Sus papás se divorciaron cuando él era niño.", en: "His parents got divorced when he was a kid." },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-estacionar": {
    definitionEs: "Dejar un carro parado en un lugar por un tiempo.",
    examples: [
      { es: "Aquí no se puede estacionar, hay una cochera.", en: "You can't park here, there's a driveway." },
      { es: "Ojalá que encontremos dónde estacionar el carro.", en: "I hope we find somewhere to park the car." },
    ],
    collocations: [{ es: "estacionar el carro", en: "to park the car" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-deber": {
    definitionEs: "Tener que pagar algo a alguien; también, tener la obligación de hacer algo.",
    examples: [
      { es: "Debes descansar más, te ves cansado.", en: "You should rest more, you look tired." },
      { es: "¿Cuánto te debo por los tacos?", en: "How much do I owe you for the tacos?" },
    ],
    collocations: [{ es: "deber dinero", en: "to owe money" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-probar": {
    definitionEs: "Comer o beber un poco para saber qué sabor tiene; también, usar algo para ver si funciona.",
    examples: [
      { es: "Prueba la salsa, a ver si le falta sal.", en: "Taste the salsa and see if it needs salt." },
      { es: "Probé el carro antes de comprarlo.", en: "I test-drove the car before buying it." },
    ],
    collocations: [{ es: "probar la comida", en: "to taste the food" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-cambiar": {
    definitionEs: "Poner una cosa en lugar de otra, o hacer que algo sea diferente.",
    examples: [
      { es: "Mi hermana cambió de trabajo en enero.", en: "My sister changed jobs in January." },
      { es: "¿Me cambias este billete de doscientos?", en: "Can you change this two-hundred-peso bill for me?" },
    ],
    collocations: [
      { es: "cambiar de opinión", en: "to change your mind" },
      { es: "cambiar dinero", en: "to exchange money" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-cerrar": {
    definitionEs: "Mover una puerta, una ventana o una tapa para tapar una abertura; también, dejar de atender al público.",
    examples: [
      { es: "La farmacia de la esquina cierra a las diez.", en: "The pharmacy on the corner closes at ten." },
      { es: "Cierra la ventana del cuarto, que entra mucho aire.", en: "Close the bedroom window, there's a strong draft." },
    ],
    collocations: [
      { es: "cerrar con llave", en: "to lock" },
      { es: "cerrar la puerta", en: "to close the door" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-despertar": {
    definitionEs: "Dejar de dormir, o hacer que otra persona deje de dormir.",
    examples: [
      { es: "Despiértame a las siete, por favor.", en: "Wake me up at seven, please." },
      { es: "El perro del vecino nos despertó a las cuatro.", en: "The neighbor's dog woke us up at four." },
    ],
    collocations: [{ es: "despertarse temprano", en: "to wake up early" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-rentar": {
    definitionEs: "En México, pagar por usar una casa, un carro u otra cosa durante un tiempo.",
    examples: [
      { es: "Rentamos una casa en la playa para las vacaciones.", en: "We rented a beach house for the holidays." },
      { es: "Se renta cuarto amueblado cerca de la universidad.", en: "Furnished room for rent near the university.", context: "En un anuncio." },
    ],
    collocations: [
      { es: "rentar un departamento", en: "to rent an apartment" },
      { es: "rentar un carro", en: "to rent a car" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-firmar": {
    definitionEs: "Escribir tu nombre o tu marca personal en un papel para aprobarlo.",
    examples: [
      { es: "El maestro me pidió firmar la boleta de mi hijo.", en: "The teacher asked me to sign my son's report card." },
      { es: "Ya firmamos el contrato del departamento.", en: "We already signed the lease for the apartment." },
    ],
    collocations: [{ es: "firmar un contrato", en: "to sign a contract" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-revisar": {
    definitionEs: "Mirar algo con cuidado para ver si está bien o para encontrar errores.",
    examples: [
      { es: "Le pedí a mi jefa que revisara el informe antes de mandárselo al cliente.", en: "I asked my boss to look over the report before sending it to the client." },
      { es: "Convendría revisar las cifras otra vez; hay algo que no cuadra.", en: "It would be worth checking the figures again; something doesn't add up." },
    ],
    collocations: [
      { es: "revisar el correo", en: "to check your email" },
      { es: "revisar la tarea", en: "to check the homework" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-cancelar": {
    definitionEs: "Decidir que algo planeado ya no se va a hacer.",
    examples: [
      { es: "El doctor canceló mi cita de mañana.", en: "The doctor canceled my appointment for tomorrow." },
      { es: "Si llueve, cancelamos la fiesta.", en: "If it rains, we'll call off the party." },
    ],
    collocations: [
      { es: "cancelar una cita", en: "to cancel an appointment" },
      { es: "cancelar un vuelo", en: "to cancel a flight" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-celebrar": {
    definitionEs: "Hacer una fiesta o algo especial por un día importante o por un logro.",
    examples: [
      { es: "En la oficina celebramos el cumpleaños del jefe.", en: "At the office we celebrated the boss's birthday." },
      { es: "Mi familia celebra la Navidad con una cena grande.", en: "My family celebrates Christmas with a big dinner." },
    ],
    collocations: [{ es: "celebrar un cumpleaños", en: "to celebrate a birthday" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-regalar": {
    definitionEs: "Dar algo a alguien sin pedir nada a cambio, para hacerlo feliz.",
    examples: [
      { es: "¿Qué le vas a regalar a tu papá?", en: "What are you going to give your dad?" },
      { es: "Joven, ¿me regala una bolsa, por favor?", en: "Excuse me, could I have a bag, please?", context: "En una tienda." },
    ],
    collocations: [{ es: "regalar flores", en: "to give flowers" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-quejarse": {
    definitionEs: "Decir que algo te molesta o no te parece bien, o protestar por un mal servicio.",
    examples: [
      { es: "Varios vecinos se quejaron ante la alcaldía por el ruido de la obra.", en: "Several neighbors complained to the borough office about the construction noise.", context: "En las noticias." },
      { es: "Mi abuelo se quejaba de que los jóvenes ya no escribían cartas.", en: "My grandfather used to complain that young people no longer wrote letters." },
    ],
    collocations: [{ es: "quejarse de algo", en: "to complain about something" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-verbos-comunes-3-agradecer": {
    definitionEs: "Dar las gracias, o sentirse en deuda con alguien por un favor recibido.",
    examples: [
      { es: "Les agradecería que confirmaran su asistencia antes del viernes.", en: "I'd be grateful if you could confirm your attendance before Friday.", context: "En un correo formal." },
      { es: "Siempre le agradeceré a mi maestra que creyera en mí.", en: "I'll always be grateful to my teacher for believing in me." },
    ],
    collocations: [{ es: "agradecer la ayuda", en: "to be grateful for the help" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: adjetivos -------------------------------------------------------------------
  "basico-adjetivos-1-tranquilo": {
    definitionEs: "Que está en calma, sin ruido ni nervios.",
    examples: [
      { es: "Mi papá es una persona muy tranquila.", en: "My dad is a very calm person." },
      { es: "Hoy fue un día tranquilo en el trabajo.", en: "Today was a quiet day at work." },
    ],
    collocations: [{ es: "estar tranquilo", en: "to be calm" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-barato": {
    definitionEs: "Que cuesta poco dinero.",
    examples: [
      { es: "Ese restaurante es bueno y barato.", en: "That restaurant is good and cheap." },
      { es: "Compré unos lentes baratos en el centro.", en: "I bought some cheap glasses downtown." },
    ],
    collocations: [
      { es: "salir barato", en: "to work out cheap" },
      { es: "más barato", en: "cheaper" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-imposible": {
    definitionEs: "Que no puede pasar o no se puede hacer.",
    examples: [
      { es: "Me encantaría ir, pero este fin de semana me va a ser imposible.", en: "I'd love to go, but this weekend it's going to be impossible for me." },
      { es: "Era imposible que nos pusiéramos de acuerdo sin alguien que mediara.", en: "There was no way we could agree without someone to mediate." },
    ],
    collocations: [{ es: "parecer imposible", en: "to seem impossible" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-seguro": {
    definitionEs: "Que no tiene peligro; también, que no tiene dudas.",
    examples: [
      { es: "Este barrio es muy seguro de noche.", en: "This neighborhood is very safe at night." },
      { es: "No estoy segura de la dirección.", en: "I'm not sure about the address." },
    ],
    collocations: [
      { es: "estar seguro", en: "to be sure" },
      { es: "un lugar seguro", en: "a safe place" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-peligroso": {
    definitionEs: "Que puede causar daño o un accidente.",
    examples: [
      { es: "Manejar con el celular en la mano es peligroso.", en: "Driving with your phone in your hand is dangerous." },
      { es: "Esa carretera es peligrosa en la noche.", en: "That highway is dangerous at night." },
    ],
    collocations: [{ es: "muy peligroso", en: "very dangerous" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-adjetivos-2-seco": {
    definitionEs: "Que no tiene agua ni humedad.",
    examples: [
      { es: "Riega las plantas, la tierra está muy seca.", en: "Water the plants, the soil is very dry." },
      { es: "En el norte el clima es muy seco.", en: "In the north the climate is very dry." },
    ],
    collocations: [
      { es: "clima seco", en: "dry climate" },
      { es: "ropa seca", en: "dry clothes" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },

  // Básico: lugares y ropa ---------------------------------------------------------------
  "basico-lugares-pueblo": {
    definitionEs: "Lugar más chico que una ciudad, donde vive poca gente.",
    examples: [
      { es: "Mis abuelos viven en un pueblo cerca de Pachuca.", en: "My grandparents live in a small town near Pachuca." },
      { es: "Este fin de semana vamos a un pueblo mágico.", en: "This weekend we're going to a pueblo mágico." },
    ],
    collocations: [{ es: "pueblo mágico", en: "officially designated tourist town" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-kinder": {
    definitionEs: "Escuela para niños de tres a cinco años, antes de la primaria.",
    examples: [
      { es: "Voy por mi hijo al kínder a las doce.", en: "I pick up my son from kindergarten at twelve." },
      { es: "En el kínder los niños aprenden canciones y colores.", en: "In kindergarten the kids learn songs and colors." },
    ],
    collocations: [{ es: "ir al kínder", en: "to go to kindergarten" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-primaria": {
    definitionEs: "Escuela de seis años para niños de seis a doce años, más o menos.",
    examples: [
      { es: "Mi hija está en quinto de primaria.", en: "My daughter is in fifth grade." },
      { es: "En la primaria tuve una maestra muy buena.", en: "In elementary school I had a really good teacher." },
    ],
    collocations: [
      { es: "la escuela primaria", en: "elementary school" },
      { es: "terminar la primaria", en: "to finish elementary school" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-secundaria": {
    definitionEs: "Escuela de tres años, después de la primaria, para jóvenes de doce a quince años.",
    examples: [
      { es: "Mi hijo entra a la secundaria en agosto.", en: "My son starts middle school in August." },
      { es: "¿Dónde estudiaste la secundaria?", en: "Where did you go to middle school?" },
    ],
    collocations: [{ es: "terminar la secundaria", en: "to finish middle school" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-hotel": {
    definitionEs: "Edificio donde pagas por dormir y quedarte unos días cuando viajas.",
    examples: [
      { es: "El hotel tiene alberca y desayuno incluido.", en: "The hotel has a pool and breakfast included." },
      { es: "¿Me puede recomendar un hotel barato en el centro?", en: "Can you recommend a cheap hotel downtown?" },
    ],
    collocations: [{ es: "quedarse en un hotel", en: "to stay at a hotel" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-museo": {
    definitionEs: "Lugar donde se guardan y se muestran obras de arte o cosas de la historia.",
    examples: [
      { es: "Los niños fueron al museo con la escuela.", en: "The kids went to the museum with their school." },
      { es: "Me gustó mucho el museo de arte del centro.", en: "I really liked the art museum downtown." },
    ],
    collocations: [
      { es: "ir al museo", en: "to go to the museum" },
      { es: "visitar un museo", en: "to visit a museum" },
    ],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
  "basico-lugares-biblioteca": {
    definitionEs: "Lugar donde hay muchos libros que puedes leer allí o llevarte prestados por unos días.",
    examples: [
      { es: "Voy a sacar unos libros de la biblioteca para mi tarea.", en: "I'm going to check out some library books for my homework." },
      { es: "La biblioteca de mi colonia cierra a las ocho.", en: "The library in my neighborhood closes at eight." },
    ],
    collocations: [{ es: "sacar un libro de la biblioteca", en: "to check out a library book" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Ejemplo sin ambigüedad («abre hasta las ocho» en México significa «abre a las ocho»). Pendiente de validación lingüística especializada [V]." },
  },
  "basico-ropa-sudadera": {
    definitionEs: "Prenda de tela gruesa y suave, de manga larga, para el frío o para hacer ejercicio.",
    examples: [
      { es: "Me compré una sudadera gris para correr.", en: "I bought a gray sweatshirt for running." },
      { es: "¿Dónde está mi sudadera con gorro?", en: "Where's my hoodie?" },
    ],
    collocations: [{ es: "sudadera con gorro", en: "hoodie" }],
    status: "revisado",
    review: { by: "revisión editorial independiente (Claude)", on: "2026-11-25", note: "Pendiente de validación lingüística especializada [V]." },
  },
};
