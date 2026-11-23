// The seven decks. Card ids are stored in the database, so never rename an
// existing id: progress for that card would be orphaned.

export type Accent =
  | "terracotta"
  | "azulejo"
  | "marigold"
  | "olive"
  | "plum"
  | "sea"
  | "clay";

export interface Card {
  id: string;
  es: string;
  en: string;
  say: string;
  kind: string;
  article?: string;
  note?: string;
  example: { es: string; en: string };
}

export interface Deck {
  slug: string;
  title: string;
  english: string;
  blurb: string;
  level: string;
  accent: Accent;
  cards: Card[];
}

export const DECKS: Deck[] = [
  {
    slug: "saludos",
    title: "Saludos y cortesía",
    english: "Greetings & courtesy",
    blurb:
      "The dozen phrases that carry a whole first conversation — hello, sorry, thank you, goodbye.",
    level: "Primer paso",
    accent: "terracotta",
    cards: [
      {
        id: "saludos-buenos-dias",
        es: "buenos días",
        en: "good morning",
        say: "BWEH-nos DEE-ahs",
        kind: "phrase",
        note: 'Plural in Spanish — literally "good days".',
        example: {
          es: "Buenos días, ¿ya está abierta la panadería?",
          en: "Good morning, is the bakery open yet?",
        },
      },
      {
        id: "saludos-buenas-tardes",
        es: "buenas tardes",
        en: "good afternoon",
        say: "BWEH-nas TAR-des",
        kind: "phrase",
        note: "Used from roughly lunch until dark.",
        example: {
          es: "Buenas tardes, ¿tienen mesa para dos?",
          en: "Good afternoon, do you have a table for two?",
        },
      },
      {
        id: "saludos-buenas-noches",
        es: "buenas noches",
        en: "good evening / good night",
        say: "BWEH-nas NO-ches",
        kind: "phrase",
        note: "Both a greeting and a farewell after dark.",
        example: {
          es: "Buenas noches, hasta mañana.",
          en: "Good night, see you tomorrow.",
        },
      },
      {
        id: "saludos-como-estas",
        es: "¿cómo estás?",
        en: "how are you?",
        say: "KOH-mo es-TAHS",
        kind: "phrase",
        note: "Informal. Use ¿cómo está? with someone you address as usted.",
        example: {
          es: "¡Hola Marisol! ¿Cómo estás?",
          en: "Hi Marisol! How are you?",
        },
      },
      {
        id: "saludos-como-te-llamas",
        es: "¿cómo te llamas?",
        en: "what's your name?",
        say: "KOH-mo teh YAH-mas",
        kind: "phrase",
        note: 'Literally "how do you call yourself?"',
        example: {
          es: "¿Cómo te llamas? Yo soy Teo.",
          en: "What's your name? I'm Teo.",
        },
      },
      {
        id: "saludos-mucho-gusto",
        es: "mucho gusto",
        en: "nice to meet you",
        say: "MOO-cho GOOS-toh",
        kind: "phrase",
        example: {
          es: "Mucho gusto, he oído hablar de ti.",
          en: "Nice to meet you, I've heard about you.",
        },
      },
      {
        id: "saludos-por-favor",
        es: "por favor",
        en: "please",
        say: "por fah-VOR",
        kind: "phrase",
        example: {
          es: "Un café con leche, por favor.",
          en: "A coffee with milk, please.",
        },
      },
      {
        id: "saludos-gracias",
        es: "gracias",
        en: "thank you",
        say: "GRAH-syas",
        kind: "phrase",
        note: "Muchas gracias for extra warmth.",
        example: {
          es: "Muchas gracias por la ayuda.",
          en: "Thank you very much for the help.",
        },
      },
      {
        id: "saludos-de-nada",
        es: "de nada",
        en: "you're welcome",
        say: "deh NAH-dah",
        kind: "phrase",
        note: 'Literally "of nothing".',
        example: {
          es: "—Gracias. —De nada.",
          en: '"Thanks." "You\'re welcome."',
        },
      },
      {
        id: "saludos-lo-siento",
        es: "lo siento",
        en: "I'm sorry",
        say: "lo SYEN-toh",
        kind: "phrase",
        note: "For regret. For bumping into someone, use perdón.",
        example: {
          es: "Lo siento, llegué tardísimo.",
          en: "I'm sorry, I arrived incredibly late.",
        },
      },
      {
        id: "saludos-perdon",
        es: "perdón",
        en: "excuse me / sorry",
        say: "per-DOHN",
        kind: "phrase",
        note: "The all-purpose word for squeezing past someone.",
        example: {
          es: "Perdón, ¿me deja pasar?",
          en: "Excuse me, may I get through?",
        },
      },
      {
        id: "saludos-hasta-luego",
        es: "hasta luego",
        en: "see you later",
        say: "AHS-tah LWEH-go",
        kind: "phrase",
        example: {
          es: "Me voy corriendo. ¡Hasta luego!",
          en: "I'm running off. See you later!",
        },
      },
    ],
  },
  {
    slug: "comida",
    title: "Comida y bebida",
    english: "Food & drink",
    blurb:
      "Enough of a menu to order breakfast, ask for the bill, and say you are hungry.",
    level: "Primer paso",
    accent: "marigold",
    cards: [
      {
        id: "comida-desayuno",
        es: "desayuno",
        en: "breakfast",
        say: "deh-sah-YOO-no",
        kind: "noun",
        article: "el",
        example: {
          es: "El desayuno se sirve hasta las once.",
          en: "Breakfast is served until eleven.",
        },
      },
      {
        id: "comida-almuerzo",
        es: "almuerzo",
        en: "lunch",
        say: "al-MWER-so",
        kind: "noun",
        article: "el",
        note: "In Spain the midday meal is often just la comida.",
        example: {
          es: "El almuerzo es a las dos en punto.",
          en: "Lunch is at two o’clock sharp.",
        },
      },
      {
        id: "comida-cena",
        es: "cena",
        en: "dinner",
        say: "SEH-nah",
        kind: "noun",
        article: "la",
        example: {
          es: "¿Qué hay para la cena?",
          en: "What's for dinner?",
        },
      },
      {
        id: "comida-pan",
        es: "pan",
        en: "bread",
        say: "pahn",
        kind: "noun",
        article: "el",
        example: {
          es: "Compré pan recién hecho.",
          en: "I bought freshly made bread.",
        },
      },
      {
        id: "comida-queso",
        es: "queso",
        en: "cheese",
        say: "KEH-so",
        kind: "noun",
        article: "el",
        example: {
          es: "Un bocadillo de queso manchego.",
          en: "A manchego cheese sandwich.",
        },
      },
      {
        id: "comida-pollo",
        es: "pollo",
        en: "chicken",
        say: "PO-yo",
        kind: "noun",
        article: "el",
        example: {
          es: "El pollo al ajillo está buenísimo.",
          en: "The garlic chicken is delicious.",
        },
      },
      {
        id: "comida-verduras",
        es: "verduras",
        en: "vegetables",
        say: "ver-DOO-ras",
        kind: "noun",
        article: "las",
        example: {
          es: "Añade las verduras al final.",
          en: "Add the vegetables at the end.",
        },
      },
      {
        id: "comida-manzana",
        es: "manzana",
        en: "apple",
        say: "man-SAH-nah",
        kind: "noun",
        article: "la",
        note: "In some cities una manzana is also a city block.",
        example: {
          es: "Me llevo dos manzanas verdes.",
          en: "I'll take two green apples.",
        },
      },
      {
        id: "comida-agua",
        es: "agua",
        en: "water",
        say: "AH-gwah",
        kind: "noun",
        article: "el",
        note: "Feminine noun that takes el in the singular: el agua fría.",
        example: {
          es: "Un vaso de agua sin hielo, por favor.",
          en: "A glass of water without ice, please.",
        },
      },
      {
        id: "comida-cafe",
        es: "café",
        en: "coffee",
        say: "kah-FEH",
        kind: "noun",
        article: "el",
        example: {
          es: "Un café solo y un cortado.",
          en: "One espresso and one cortado.",
        },
      },
      {
        id: "comida-cuenta",
        es: "cuenta",
        en: "the bill / check",
        say: "KWEN-tah",
        kind: "noun",
        article: "la",
        note: "La cuenta, por favor is the whole sentence you need.",
        example: {
          es: "La cuenta, por favor.",
          en: "The bill, please.",
        },
      },
      {
        id: "comida-tengo-hambre",
        es: "tengo hambre",
        en: "I'm hungry",
        say: "TEN-go AHM-breh",
        kind: "phrase",
        note: 'Spanish "has" hunger rather than "is" hungry.',
        example: {
          es: "Tengo hambre, ¿cenamos ya?",
          en: "I'm hungry, shall we have dinner now?",
        },
      },
    ],
  },
  {
    slug: "viaje",
    title: "Viaje y direcciones",
    english: "Travel & directions",
    blurb:
      "Find the platform, buy the ticket, and understand the answer when you ask the way.",
    level: "Segundo paso",
    accent: "azulejo",
    cards: [
      {
        id: "viaje-aeropuerto",
        es: "aeropuerto",
        en: "airport",
        say: "ah-eh-ro-PWER-toh",
        kind: "noun",
        article: "el",
        example: {
          es: "¿Cuánto cuesta el taxi al aeropuerto?",
          en: "How much is the taxi to the airport?",
        },
      },
      {
        id: "viaje-estacion",
        es: "estación",
        en: "station",
        say: "es-tah-SYON",
        kind: "noun",
        article: "la",
        example: {
          es: "La estación está a dos paradas.",
          en: "The station is two stops away.",
        },
      },
      {
        id: "viaje-billete",
        es: "billete",
        en: "ticket",
        say: "bee-YEH-teh",
        kind: "noun",
        article: "el",
        note: "Latin America generally says el boleto or el pasaje.",
        example: {
          es: "Un billete de ida y vuelta, por favor.",
          en: "A return ticket, please.",
        },
      },
      {
        id: "viaje-calle",
        es: "calle",
        en: "street",
        say: "KAH-yeh",
        kind: "noun",
        article: "la",
        example: {
          es: "Vivo en la calle Olivar, número 9.",
          en: "I live at 9 Olivar Street.",
        },
      },
      {
        id: "viaje-derecha",
        es: "a la derecha",
        en: "to the right",
        say: "ah lah deh-REH-chah",
        kind: "phrase",
        example: {
          es: "Gira a la derecha en el semáforo.",
          en: "Turn right at the traffic light.",
        },
      },
      {
        id: "viaje-izquierda",
        es: "a la izquierda",
        en: "to the left",
        say: "ah lah ees-KYER-dah",
        kind: "phrase",
        example: {
          es: "El museo queda a la izquierda.",
          en: "The museum is on the left.",
        },
      },
      {
        id: "viaje-todo-recto",
        es: "todo recto",
        en: "straight ahead",
        say: "TOH-doh REK-toh",
        kind: "phrase",
        example: {
          es: "Sigue todo recto hasta la plaza.",
          en: "Keep going straight until the square.",
        },
      },
      {
        id: "viaje-donde-esta",
        es: "¿dónde está...?",
        en: "where is...?",
        say: "DON-deh es-TAH",
        kind: "phrase",
        example: {
          es: "Perdón, ¿dónde está el baño?",
          en: "Excuse me, where is the bathroom?",
        },
      },
      {
        id: "viaje-equipaje",
        es: "equipaje",
        en: "luggage",
        say: "eh-kee-PAH-heh",
        kind: "noun",
        article: "el",
        example: {
          es: "Mi equipaje no llegó en el vuelo.",
          en: "My luggage didn't arrive on the flight.",
        },
      },
      {
        id: "viaje-llegada",
        es: "llegada",
        en: "arrival",
        say: "yeh-GAH-dah",
        kind: "noun",
        article: "la",
        example: {
          es: "La llegada se ha retrasado una hora.",
          en: "The arrival has been delayed by an hour.",
        },
      },
      {
        id: "viaje-salida",
        es: "salida",
        en: "departure / exit",
        say: "sah-LEE-dah",
        kind: "noun",
        article: "la",
        note: "Same word for a train leaving and the door out.",
        example: {
          es: "La salida es por la puerta B.",
          en: "The exit is through door B.",
        },
      },
      {
        id: "viaje-estoy-perdido",
        es: "estoy perdido",
        en: "I'm lost",
        say: "es-TOY per-DEE-doh",
        kind: "phrase",
        note: "Say perdida if you are speaking about yourself in the feminine.",
        example: {
          es: "Creo que estoy perdido, ¿me ayuda?",
          en: "I think I'm lost, can you help me?",
        },
      },
    ],
  },
  {
    slug: "tiempo",
    title: "Números y tiempo",
    english: "Numbers & time",
    blurb:
      'Tell the time, name the day, and understand when someone says "next week".',
    level: "Segundo paso",
    accent: "sea",
    cards: [
      {
        id: "tiempo-que-hora-es",
        es: "¿qué hora es?",
        en: "what time is it?",
        say: "keh OH-rah es",
        kind: "phrase",
        example: {
          es: "Perdón, ¿qué hora es?",
          en: "Excuse me, what time is it?",
        },
      },
      {
        id: "tiempo-hora",
        es: "hora",
        en: "hour / time",
        say: "OH-rah",
        kind: "noun",
        article: "la",
        example: {
          es: "Falta media hora para el tren.",
          en: "There's half an hour until the train.",
        },
      },
      {
        id: "tiempo-hoy",
        es: "hoy",
        en: "today",
        say: "oy",
        kind: "adverb",
        example: {
          es: "Hoy no trabajo.",
          en: "I'm not working today.",
        },
      },
      {
        id: "tiempo-manana",
        es: "mañana",
        en: "tomorrow / morning",
        say: "mah-NYAH-nah",
        kind: "adverb",
        note: "La mañana is the morning; mañana alone means tomorrow.",
        example: {
          es: "Mañana por la mañana salimos temprano.",
          en: "Tomorrow morning we leave early.",
        },
      },
      {
        id: "tiempo-ayer",
        es: "ayer",
        en: "yesterday",
        say: "ah-YER",
        kind: "adverb",
        example: {
          es: "Ayer llovió todo el día.",
          en: "It rained all day yesterday.",
        },
      },
      {
        id: "tiempo-semana",
        es: "semana",
        en: "week",
        say: "seh-MAH-nah",
        kind: "noun",
        article: "la",
        example: {
          es: "La semana que viene voy a Cádiz.",
          en: "Next week I'm going to Cádiz.",
        },
      },
      {
        id: "tiempo-mes",
        es: "mes",
        en: "month",
        say: "mes",
        kind: "noun",
        article: "el",
        example: {
          es: "Llevo un mes estudiando español.",
          en: "I've been studying Spanish for a month.",
        },
      },
      {
        id: "tiempo-ano",
        es: "año",
        en: "year",
        say: "AH-nyo",
        kind: "noun",
        article: "el",
        note: "The tilde matters — ano means something else entirely.",
        example: {
          es: "El año pasado viví en Oaxaca.",
          en: "Last year I lived in Oaxaca.",
        },
      },
      {
        id: "tiempo-temprano",
        es: "temprano",
        en: "early",
        say: "tem-PRAH-no",
        kind: "adverb",
        example: {
          es: "Me levanto temprano los martes.",
          en: "I get up early on Tuesdays.",
        },
      },
      {
        id: "tiempo-tarde",
        es: "tarde",
        en: "late / afternoon",
        say: "TAR-deh",
        kind: "adverb",
        note: "La tarde is the afternoon; tarde on its own means late.",
        example: {
          es: "Llegué tarde otra vez.",
          en: "I arrived late again.",
        },
      },
      {
        id: "tiempo-ahora",
        es: "ahora",
        en: "now",
        say: "ah-OH-rah",
        kind: "adverb",
        note: 'Ahorita, in Mexico, can mean anything from "right now" to "eventually".',
        example: {
          es: "Ahora no puedo, te llamo luego.",
          en: "I can't right now, I'll call you later.",
        },
      },
      {
        id: "tiempo-siempre",
        es: "siempre",
        en: "always",
        say: "SYEM-preh",
        kind: "adverb",
        example: {
          es: "Siempre desayuno de pie.",
          en: "I always eat breakfast standing up.",
        },
      },
    ],
  },
  {
    slug: "gente",
    title: "Familia y gente",
    english: "Family & people",
    blurb:
      "The people you talk about most — parents, siblings, friends, the neighbour upstairs.",
    level: "Primer paso",
    accent: "plum",
    cards: [
      {
        id: "gente-madre",
        es: "madre",
        en: "mother",
        say: "MAH-dreh",
        kind: "noun",
        article: "la",
        example: {
          es: "Mi madre cocina los domingos.",
          en: "My mother cooks on Sundays.",
        },
      },
      {
        id: "gente-padre",
        es: "padre",
        en: "father",
        say: "PAH-dreh",
        kind: "noun",
        article: "el",
        note: 'Los padres means "the parents", not "the fathers".',
        example: {
          es: "Mi padre es de Valparaíso.",
          en: "My father is from Valparaíso.",
        },
      },
      {
        id: "gente-hermana",
        es: "hermana",
        en: "sister",
        say: "er-MAH-nah",
        kind: "noun",
        article: "la",
        example: {
          es: "Mi hermana toca el bajo.",
          en: "My sister plays bass.",
        },
      },
      {
        id: "gente-hermano",
        es: "hermano",
        en: "brother",
        say: "er-MAH-no",
        kind: "noun",
        article: "el",
        example: {
          es: "Tengo un hermano menor.",
          en: "I have a younger brother.",
        },
      },
      {
        id: "gente-hija",
        es: "hija",
        en: "daughter",
        say: "EE-hah",
        kind: "noun",
        article: "la",
        example: {
          es: "Su hija empieza el colegio.",
          en: "Their daughter is starting school.",
        },
      },
      {
        id: "gente-hijo",
        es: "hijo",
        en: "son",
        say: "EE-ho",
        kind: "noun",
        article: "el",
        example: {
          es: "El hijo de Beatriz estudia arquitectura.",
          en: "Beatriz's son studies architecture.",
        },
      },
      {
        id: "gente-amigo",
        es: "amigo",
        en: "friend",
        say: "ah-MEE-go",
        kind: "noun",
        article: "el",
        note: "Una amiga for a female friend.",
        example: {
          es: "Un amigo mío vive ahí.",
          en: "A friend of mine lives there.",
        },
      },
      {
        id: "gente-pareja",
        es: "pareja",
        en: "partner / couple",
        say: "pah-REH-hah",
        kind: "noun",
        article: "la",
        note: "Grammatically feminine whoever the partner is.",
        example: {
          es: "Vengo con mi pareja.",
          en: "I'm coming with my partner.",
        },
      },
      {
        id: "gente-abuelos",
        es: "abuelos",
        en: "grandparents",
        say: "ah-BWEH-los",
        kind: "noun",
        article: "los",
        example: {
          es: "Mis abuelos tienen un huerto.",
          en: "My grandparents have a vegetable garden.",
        },
      },
      {
        id: "gente-vecino",
        es: "vecino",
        en: "neighbour",
        say: "beh-SEE-no",
        kind: "noun",
        article: "el",
        example: {
          es: "El vecino de arriba toca la batería.",
          en: "The neighbour upstairs plays the drums.",
        },
      },
      {
        id: "gente-gente",
        es: "gente",
        en: "people",
        say: "HEN-teh",
        kind: "noun",
        article: "la",
        note: "Singular in Spanish: la gente es amable.",
        example: {
          es: "Hay mucha gente en la plaza.",
          en: "There are a lot of people in the square.",
        },
      },
      {
        id: "gente-nino",
        es: "niño",
        en: "child / boy",
        say: "NEE-nyo",
        kind: "noun",
        article: "el",
        example: {
          es: "Los niños juegan en el patio.",
          en: "The children are playing in the courtyard.",
        },
      },
    ],
  },
  {
    slug: "verbos",
    title: "Verbos del día a día",
    english: "Everyday verbs",
    blurb:
      "Twelve irregular workhorses. Learn these and most sentences become reachable.",
    level: "Tercer paso",
    accent: "olive",
    cards: [
      {
        id: "verbos-ser",
        es: "ser",
        en: "to be (essence)",
        say: "ser",
        kind: "verb",
        note: "Soy, eres, es. Used for identity and lasting traits.",
        example: {
          es: "Soy profesora de música.",
          en: "I'm a music teacher.",
        },
      },
      {
        id: "verbos-estar",
        es: "estar",
        en: "to be (state, place)",
        say: "es-TAR",
        kind: "verb",
        note: "Estoy, estás, está. Used for moods and locations.",
        example: {
          es: "Estoy en la cocina.",
          en: "I'm in the kitchen.",
        },
      },
      {
        id: "verbos-tener",
        es: "tener",
        en: "to have",
        say: "teh-NER",
        kind: "verb",
        note: "Tengo, tienes, tiene. Also carries age: tengo veinte años.",
        example: {
          es: "Tengo dos entradas de más.",
          en: "I have two spare tickets.",
        },
      },
      {
        id: "verbos-hacer",
        es: "hacer",
        en: "to do / to make",
        say: "ah-SER",
        kind: "verb",
        note: "Hago, haces, hace. Also weather: hace frío.",
        example: {
          es: "¿Qué haces el sábado?",
          en: "What are you doing on Saturday?",
        },
      },
      {
        id: "verbos-ir",
        es: "ir",
        en: "to go",
        say: "eer",
        kind: "verb",
        note: "Voy, vas, va. Ir a + infinitive builds the future.",
        example: {
          es: "Voy a llamarte esta noche.",
          en: "I'm going to call you tonight.",
        },
      },
      {
        id: "verbos-querer",
        es: "querer",
        en: "to want / to love",
        say: "keh-RER",
        kind: "verb",
        note: "Quiero, quieres, quiere. Te quiero is affectionate love.",
        example: {
          es: "Quiero aprender más rápido.",
          en: "I want to learn faster.",
        },
      },
      {
        id: "verbos-poder",
        es: "poder",
        en: "to be able to / can",
        say: "po-DER",
        kind: "verb",
        note: "Puedo, puedes, puede.",
        example: {
          es: "¿Puedes repetirlo más despacio?",
          en: "Can you repeat that more slowly?",
        },
      },
      {
        id: "verbos-saber",
        es: "saber",
        en: "to know (facts)",
        say: "sah-BER",
        kind: "verb",
        note: "Sé, sabes, sabe. For knowing people, use conocer.",
        example: {
          es: "No sé cómo se dice eso.",
          en: "I don't know how to say that.",
        },
      },
      {
        id: "verbos-decir",
        es: "decir",
        en: "to say / to tell",
        say: "deh-SEER",
        kind: "verb",
        note: "Digo, dices, dice.",
        example: {
          es: '¿Cómo se dice "spoon" en español?',
          en: 'How do you say "spoon" in Spanish?',
        },
      },
      {
        id: "verbos-venir",
        es: "venir",
        en: "to come",
        say: "beh-NEER",
        kind: "verb",
        note: "Vengo, vienes, viene.",
        example: {
          es: "¿Vienes con nosotros?",
          en: "Are you coming with us?",
        },
      },
      {
        id: "verbos-ver",
        es: "ver",
        en: "to see / to watch",
        say: "ber",
        kind: "verb",
        note: "Veo, ves, ve.",
        example: {
          es: "Nos vemos el jueves.",
          en: "We'll see each other on Thursday.",
        },
      },
      {
        id: "verbos-dar",
        es: "dar",
        en: "to give",
        say: "dar",
        kind: "verb",
        note: "Doy, das, da. Dar un paseo means to take a walk.",
        example: {
          es: "Me da igual, elige tú.",
          en: "I don't mind, you choose.",
        },
      },
    ],
  },
  {
    slug: "ciudad",
    title: "La casa y la ciudad",
    english: "Home & town",
    blurb:
      "Rooms, doors, keys, and the shops on the corner — the vocabulary of an ordinary day.",
    level: "Segundo paso",
    accent: "clay",
    cards: [
      {
        id: "ciudad-casa",
        es: "casa",
        en: "house / home",
        say: "KAH-sah",
        kind: "noun",
        article: "la",
        note: 'En casa means "at home", with no article.',
        example: {
          es: "Me quedo en casa hoy.",
          en: "I'm staying home today.",
        },
      },
      {
        id: "ciudad-cocina",
        es: "cocina",
        en: "kitchen",
        say: "ko-SEE-nah",
        kind: "noun",
        article: "la",
        note: "Also the verb cocinar, to cook.",
        example: {
          es: "La cocina huele a ajo.",
          en: "The kitchen smells of garlic.",
        },
      },
      {
        id: "ciudad-cuarto",
        es: "cuarto",
        en: "room",
        say: "KWAR-toh",
        kind: "noun",
        article: "el",
        note: 'Also means "a quarter" when telling time.',
        example: {
          es: "Mi cuarto da al patio.",
          en: "My room faces the courtyard.",
        },
      },
      {
        id: "ciudad-ventana",
        es: "ventana",
        en: "window",
        say: "ben-TAH-nah",
        kind: "noun",
        article: "la",
        example: {
          es: "Abre la ventana, hace calor.",
          en: "Open the window, it's hot.",
        },
      },
      {
        id: "ciudad-puerta",
        es: "puerta",
        en: "door / gate",
        say: "PWER-tah",
        kind: "noun",
        article: "la",
        example: {
          es: "Te espero en la puerta.",
          en: "I'll wait for you at the door.",
        },
      },
      {
        id: "ciudad-llave",
        es: "llave",
        en: "key",
        say: "YAH-beh",
        kind: "noun",
        article: "la",
        example: {
          es: "Olvidé las llaves dentro.",
          en: "I left the keys inside.",
        },
      },
      {
        id: "ciudad-tienda",
        es: "tienda",
        en: "shop",
        say: "TYEN-dah",
        kind: "noun",
        article: "la",
        example: {
          es: "La tienda cierra a las nueve.",
          en: "The shop closes at nine.",
        },
      },
      {
        id: "ciudad-mercado",
        es: "mercado",
        en: "market",
        say: "mer-KAH-doh",
        kind: "noun",
        article: "el",
        example: {
          es: "Los sábados vamos al mercado.",
          en: "On Saturdays we go to the market.",
        },
      },
      {
        id: "ciudad-plaza",
        es: "plaza",
        en: "square",
        say: "PLAH-sah",
        kind: "noun",
        article: "la",
        example: {
          es: "Nos vemos en la plaza mayor.",
          en: "Let's meet in the main square.",
        },
      },
      {
        id: "ciudad-barrio",
        es: "barrio",
        en: "neighbourhood",
        say: "BAH-rryo",
        kind: "noun",
        article: "el",
        note: "Roll the double r.",
        example: {
          es: "Es el mejor barrio de la ciudad.",
          en: "It's the best neighbourhood in the city.",
        },
      },
      {
        id: "ciudad-parada",
        es: "parada",
        en: "(bus) stop",
        say: "pah-RAH-dah",
        kind: "noun",
        article: "la",
        example: {
          es: "La parada del autobús está enfrente.",
          en: "The bus stop is across the street.",
        },
      },
      {
        id: "ciudad-ascensor",
        es: "ascensor",
        en: "lift / elevator",
        say: "ah-sen-SOR",
        kind: "noun",
        article: "el",
        note: "El elevador in much of Latin America.",
        example: {
          es: "El ascensor está averiado otra vez.",
          en: "The lift is broken again.",
        },
      },
    ],
  },
];

export type CardWithDeck = Card & { deckSlug: string };

export const ALL_CARDS: CardWithDeck[] = DECKS.flatMap((deck) =>
  deck.cards.map((card) => ({ ...card, deckSlug: deck.slug })),
);
export const CARDS_BY_ID = new Map(ALL_CARDS.map((card) => [card.id, card]));
export const DECKS_BY_SLUG = new Map(DECKS.map((deck) => [deck.slug, deck]));
export const TOTAL_CARDS = ALL_CARDS.length;
