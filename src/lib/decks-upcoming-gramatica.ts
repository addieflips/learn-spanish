// Beginner grammar: short rule lessons with drill cards (prompt on the front, answer on the back).
// 9 decks, 144 cards. Merged into DECKS through decks-upcoming.ts.
// Card ids are stored in the database, so never rename an existing id.

import type { Deck } from "./decks";

export const GRAMATICA_DECKS: Deck[] = [
  {
    slug: "gramatica-el-y-la",
    title: "El, la, un, una",
    english: "Grammar · Gender & articles",
    blurb: "Know whether a noun is masculine or feminine and pick el, la, un or una, including sneaky exceptions like el día.",
    level: "Primer paso",
    accent: "terracotta",
    lesson: {
      "intro": "Every Spanish noun is either masculine or feminine, even things like tables and cars. The gender decides which word you use for “the” (el / la) and “a” (un / una).",
      "points": [
        {
          "rule": "Nouns ending in -o are usually masculine: use el (the) and un (a).",
          "examples": "el libro · un carro · el niño"
        },
        {
          "rule": "Nouns ending in -a are usually feminine: use la (the) and una (a).",
          "examples": "la casa · una mesa · la niña"
        },
        {
          "rule": "Nouns ending in -e or a consonant can be either, so learn each one with its article.",
          "examples": "el café · la leche · el lápiz · la flor"
        },
        {
          "rule": "Nouns ending in -ción, -dad and -tad are always feminine.",
          "examples": "la canción · la ciudad · la amistad"
        },
        {
          "rule": "A few common nouns break the -o / -a pattern, so memorize them.",
          "examples": "el día · el mapa · el problema · la mano · la foto · la moto"
        }
      ],
      "table": {
        "caption": "The articles",
        "headers": [
          "",
          "masculine",
          "feminine"
        ],
        "rows": [
          [
            "the",
            "el",
            "la"
          ],
          [
            "a / an",
            "un",
            "una"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-el-y-la-libro",
        es: "libro → el or la?",
        en: "el libro — the book",
        say: "ehl LEE-broh",
        kind: "grammar",
        note: "Most nouns ending in -o are masculine, so they take el.",
        example: {
          es: "El libro de mi hermano está en la mesa.",
          en: "My brother's book is on the table.",
        },
      },
      {
        id: "gramatica-el-y-la-casa",
        es: "casa → el or la?",
        en: "la casa — the house",
        say: "lah KAH-sah",
        kind: "grammar",
        note: "Most nouns ending in -a are feminine and take la.",
        example: {
          es: "La casa de mis abuelos tiene un jardín enorme.",
          en: "My grandparents' house has a huge garden.",
        },
      },
      {
        id: "gramatica-el-y-la-carro",
        es: "carro → a / an",
        en: "un carro — a car",
        say: "oon KAH-rroh",
        kind: "grammar",
        note: "Masculine nouns use un for “a”: un carro.",
        example: {
          es: "Mi papá quiere comprar un carro nuevo.",
          en: "My dad wants to buy a new car.",
        },
      },
      {
        id: "gramatica-el-y-la-mesa",
        es: "mesa → a / an",
        en: "una mesa — a table",
        say: "OO-nah MEH-sah",
        kind: "grammar",
        note: "Feminine nouns use una for “a”: una mesa.",
        example: {
          es: "Necesitamos una mesa más para la fiesta.",
          en: "We need one more table for the party.",
        },
      },
      {
        id: "gramatica-el-y-la-nina",
        es: "el niño → girl",
        en: "la niña — the girl",
        say: "lah NEE-nyah",
        kind: "grammar",
        note: "For many people, -o becomes -a and el becomes la: el niño, la niña.",
        example: {
          es: "La niña juega en el parque con su perro.",
          en: "The girl is playing in the park with her dog.",
        },
      },
      {
        id: "gramatica-el-y-la-cafe",
        es: "café → el or la?",
        en: "el café — the coffee",
        say: "ehl kah-FEH",
        kind: "grammar",
        note: "Café ends in -e but is masculine; -e nouns must be learned one by one.",
        example: {
          es: "El café de este lugar está muy rico.",
          en: "The coffee at this place is really good.",
        },
      },
      {
        id: "gramatica-el-y-la-leche",
        es: "leche → el or la?",
        en: "la leche — the milk",
        say: "lah LEH-cheh",
        kind: "grammar",
        note: "Leche also ends in -e, but this one is feminine: la leche.",
        example: {
          es: "La leche está en el refrigerador.",
          en: "The milk is in the fridge.",
        },
      },
      {
        id: "gramatica-el-y-la-lapiz",
        es: "lápiz → a / an",
        en: "un lápiz — a pencil",
        say: "oon LAH-pees",
        kind: "grammar",
        note: "Lápiz ends in a consonant and is masculine: un lápiz.",
        example: {
          es: "¿Me prestas un lápiz para el examen?",
          en: "Can I borrow a pencil for the test?",
        },
      },
      {
        id: "gramatica-el-y-la-flor",
        es: "flor → a / an",
        en: "una flor — a flower",
        say: "OO-nah FLOHR",
        kind: "grammar",
        note: "Flor ends in a consonant but is feminine: una flor.",
        example: {
          es: "Le regalé una flor a mi mamá.",
          en: "I gave my mom a flower.",
        },
      },
      {
        id: "gramatica-el-y-la-ciudad",
        es: "ciudad → el or la?",
        en: "la ciudad — the city",
        say: "lah see-oo-DAHD",
        kind: "grammar",
        note: "Nouns ending in -dad are always feminine: la ciudad.",
        example: {
          es: "La ciudad tiene mucho tráfico en la tarde.",
          en: "The city has a lot of traffic in the afternoon.",
        },
      },
      {
        id: "gramatica-el-y-la-cancion",
        es: "canción → a / an",
        en: "una canción — a song",
        say: "OO-nah kahn-see-OHN",
        kind: "grammar",
        note: "Nouns ending in -ción are always feminine: una canción.",
        example: {
          es: "Mi abuela me cantó una canción muy bonita.",
          en: "My grandma sang me a very pretty song.",
        },
      },
      {
        id: "gramatica-el-y-la-dia",
        es: "día → el or la?",
        en: "el día — the day",
        say: "ehl DEE-ah",
        kind: "grammar",
        note: "Trap: día ends in -a but is masculine, so it's el día.",
        example: {
          es: "El día de mi cumpleaños vamos a comer tacos.",
          en: "On my birthday we're going to eat tacos.",
        },
      },
      {
        id: "gramatica-el-y-la-problema",
        es: "problema → a / an",
        en: "un problema — a problem",
        say: "oon proh-BLEH-mah",
        kind: "grammar",
        note: "Many nouns ending in -ma are masculine: un problema.",
        example: {
          es: "Tengo un problema con mi computadora.",
          en: "I have a problem with my computer.",
        },
      },
      {
        id: "gramatica-el-y-la-mapa",
        es: "mapa → el or la?",
        en: "el mapa — the map",
        say: "ehl MAH-pah",
        kind: "grammar",
        note: "Mapa is another masculine noun ending in -a: el mapa.",
        example: {
          es: "Busca el mapa en tu celular, por favor.",
          en: "Look up the map on your phone, please.",
        },
      },
      {
        id: "gramatica-el-y-la-mano",
        es: "mano → el or la?",
        en: "la mano — the hand",
        say: "lah MAH-noh",
        kind: "grammar",
        note: "Trap: mano ends in -o but is feminine, so it's la mano.",
        example: {
          es: "Me duele la mano derecha desde ayer.",
          en: "My right hand has hurt since yesterday.",
        },
      },
      {
        id: "gramatica-el-y-la-foto",
        es: "foto → a / an",
        en: "una foto — a photo",
        say: "OO-nah FOH-toh",
        kind: "grammar",
        note: "Foto is short for fotografía, so it stays feminine (like la moto).",
        example: {
          es: "¿Nos tomas una foto enfrente de la catedral?",
          en: "Can you take a photo of us in front of the cathedral?",
        },
      },
    ],
  },
  {
    slug: "gramatica-plurales",
    title: "Plurales",
    english: "Grammar · Making plurals",
    blurb: "Turn one into many: make any noun plural, switch the article to match, and handle tricky words like lápices and camiones.",
    level: "Primer paso",
    accent: "azulejo",
    lesson: {
      "intro": "To talk about more than one thing, add -s or -es to the noun. The article in front changes too, so “the book” changes in two places: el libro → los libros.",
      "points": [
        {
          "rule": "Nouns ending in a vowel add -s.",
          "examples": "libro → libros · casa → casas · calle → calles"
        },
        {
          "rule": "Nouns ending in a consonant add -es, and a final -z becomes -c.",
          "examples": "ciudad → ciudades · flor → flores · lápiz → lápices"
        },
        {
          "rule": "The articles change too: el → los, la → las, un → unos, una → unas.",
          "examples": "los carros · las mesas · unos libros · unas casas"
        },
        {
          "rule": "Watch the written accent: -ón words lose it, and words like joven gain one.",
          "examples": "camión → camiones · canción → canciones · joven → jóvenes"
        },
        {
          "rule": "A group of males and females together takes the masculine plural.",
          "examples": "los niños = the kids · mis papás = my parents · los tíos = aunts and uncles"
        }
      ],
      "table": {
        "caption": "Articles in the plural",
        "headers": [
          "",
          "singular",
          "plural"
        ],
        "rows": [
          [
            "the (masc.)",
            "el libro",
            "los libros"
          ],
          [
            "the (fem.)",
            "la casa",
            "las casas"
          ],
          [
            "a / some (masc.)",
            "un carro",
            "unos carros"
          ],
          [
            "a / some (fem.)",
            "una mesa",
            "unas mesas"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-plurales-libros",
        es: "el libro → plural",
        en: "los libros — the books",
        say: "lohs LEE-brohs",
        kind: "grammar",
        note: "A noun ending in a vowel just adds -s, and el becomes los.",
        example: {
          es: "Los libros de la escuela están en mi mochila.",
          en: "The school books are in my backpack.",
        },
      },
      {
        id: "gramatica-plurales-casas",
        es: "la casa → plural",
        en: "las casas — the houses",
        say: "lahs KAH-sahs",
        kind: "grammar",
        note: "Vowel ending, so add -s; la becomes las.",
        example: {
          es: "Las casas de esta colonia son muy bonitas.",
          en: "The houses in this neighborhood are very pretty.",
        },
      },
      {
        id: "gramatica-plurales-calles",
        es: "la calle → plural",
        en: "las calles — the streets",
        say: "lahs KAH-yehs",
        kind: "grammar",
        note: "Nouns ending in -e also add only -s: calle → calles.",
        example: {
          es: "Las calles del centro están llenas de gente.",
          en: "The streets downtown are full of people.",
        },
      },
      {
        id: "gramatica-plurales-ciudades",
        es: "la ciudad → plural",
        en: "las ciudades — the cities",
        say: "lahs see-oo-DAH-dehs",
        kind: "grammar",
        note: "Nouns ending in a consonant add -es: ciudad → ciudades.",
        example: {
          es: "Las ciudades grandes tienen mucho tráfico en la mañana.",
          en: "Big cities have a lot of traffic in the morning.",
        },
      },
      {
        id: "gramatica-plurales-flores",
        es: "la flor → plural",
        en: "las flores — the flowers",
        say: "lahs FLOH-rehs",
        kind: "grammar",
        note: "Consonant at the end? Add -es: flor → flores.",
        example: {
          es: "Las flores del mercado son muy baratas.",
          en: "The flowers at the market are very cheap.",
        },
      },
      {
        id: "gramatica-plurales-meses",
        es: "el mes → plural",
        en: "los meses — the months",
        say: "lohs MEH-sehs",
        kind: "grammar",
        note: "Mes ends in a consonant, so it adds -es: meses.",
        example: {
          es: "Los meses de verano son muy calurosos aquí.",
          en: "The summer months are very hot here.",
        },
      },
      {
        id: "gramatica-plurales-lapices",
        es: "el lápiz → plural",
        en: "los lápices — the pencils",
        say: "lohs LAH-pee-sehs",
        kind: "grammar",
        note: "A final -z changes to -c before -es: lápiz → lápices.",
        example: {
          es: "Los lápices de colores están en la mesa.",
          en: "The colored pencils are on the table.",
        },
      },
      {
        id: "gramatica-plurales-luces",
        es: "la luz → plural",
        en: "las luces — the lights",
        say: "lahs LOO-sehs",
        kind: "grammar",
        note: "Same -z → -ces change: luz → luces, never “luzes”.",
        example: {
          es: "Apaga las luces cuando salgas del cuarto.",
          en: "Turn off the lights when you leave the room.",
        },
      },
      {
        id: "gramatica-plurales-unos-carros",
        es: "un carro → plural",
        en: "unos carros — some cars",
        say: "OO-nohs KAH-rrohs",
        kind: "grammar",
        note: "In the plural, un becomes unos, meaning “some”.",
        example: {
          es: "Hay unos carros estacionados enfrente de mi casa.",
          en: "There are some cars parked in front of my house.",
        },
      },
      {
        id: "gramatica-plurales-unas-mesas",
        es: "una mesa → plural",
        en: "unas mesas — some tables",
        say: "OO-nahs MEH-sahs",
        kind: "grammar",
        note: "Una becomes unas: unas mesas = some tables.",
        example: {
          es: "Mis tíos trajeron unas mesas para la fiesta.",
          en: "My aunt and uncle brought some tables for the party.",
        },
      },
      {
        id: "gramatica-plurales-camiones",
        es: "el camión → plural",
        en: "los camiones — the buses",
        say: "lohs kah-mee-OH-nehs",
        kind: "grammar",
        note: "The accent on -ón drops in the plural: camiones. In Mexico, camión means bus.",
        example: {
          es: "Los camiones pasan por aquí cada diez minutos.",
          en: "The buses come by here every ten minutes.",
        },
      },
      {
        id: "gramatica-plurales-canciones",
        es: "la canción → plural",
        en: "las canciones — the songs",
        say: "lahs kahn-see-OH-nehs",
        kind: "grammar",
        note: "-ción words lose their accent when they add -es: canciones.",
        example: {
          es: "Mi abuela sabe todas las canciones de la radio.",
          en: "My grandma knows all the songs on the radio.",
        },
      },
      {
        id: "gramatica-plurales-jovenes",
        es: "el joven → plural",
        en: "los jóvenes — the young people",
        say: "lohs HOH-beh-nehs",
        kind: "grammar",
        note: "Joven gains an accent in the plural to keep the stress on jo-: jóvenes.",
        example: {
          es: "Los jóvenes del barrio juegan futbol en el parque.",
          en: "The young people from the neighborhood play soccer in the park.",
        },
      },
      {
        id: "gramatica-plurales-examenes",
        es: "el examen → plural",
        en: "los exámenes — the exams",
        say: "lohs ehk-SAH-meh-nehs",
        kind: "grammar",
        note: "Examen → exámenes: the plural needs an accent to keep the same stress.",
        example: {
          es: "Los exámenes finales son la próxima semana.",
          en: "The final exams are next week.",
        },
      },
      {
        id: "gramatica-plurales-ninos",
        es: "el niño y la niña → plural",
        en: "los niños — the kids",
        say: "lohs NEE-nyohs",
        kind: "grammar",
        note: "A mixed group of boys and girls takes the masculine plural: los niños.",
        example: {
          es: "Los niños están jugando en el patio.",
          en: "The kids are playing in the yard.",
        },
      },
      {
        id: "gramatica-plurales-papas",
        es: "mi papá y mi mamá → plural",
        en: "mis papás — my parents",
        say: "mees pah-PAHS",
        kind: "grammar",
        note: "Dad + mom = mis papás: mixed groups use the masculine. Mi becomes mis.",
        example: {
          es: "Mis papás viven en Guadalajara desde hace muchos años.",
          en: "My parents have lived in Guadalajara for many years.",
        },
      },
    ],
  },
  {
    slug: "gramatica-concordancia",
    title: "Concordancia",
    english: "Grammar · Making adjectives agree",
    blurb: "Describe people and things correctly: put the adjective after the noun and match its ending, from casa bonita to carros rojos.",
    level: "Primer paso",
    accent: "marigold",
    lesson: {
      "intro": "An adjective is a describing word, like “pretty” or “big”. In Spanish it usually comes after the noun and changes its ending to match it: masculine or feminine, singular or plural.",
      "points": [
        {
          "rule": "Adjectives usually go after the noun.",
          "examples": "una casa bonita · el carro nuevo · la comida mexicana"
        },
        {
          "rule": "Adjectives ending in -o have four forms to match gender and number.",
          "examples": "carro bonito · casa bonita · carros bonitos · casas bonitas"
        },
        {
          "rule": "Adjectives ending in -e or a consonant only change for number.",
          "examples": "grande → grandes · azul → azules · fácil → fáciles"
        },
        {
          "rule": "They agree after ser and estar too, and muy never changes.",
          "examples": "Mi mamá es alta. · Las tiendas están cerradas. · Los tacos están muy ricos."
        },
        {
          "rule": "Bueno and malo can go before a masculine singular noun, and then they drop the -o.",
          "examples": "un buen día · un mal momento · but: una buena idea"
        }
      ],
      "table": {
        "caption": "The four forms of bonito",
        "headers": [
          "",
          "singular",
          "plural"
        ],
        "rows": [
          [
            "masculine",
            "el carro bonito",
            "los carros bonitos"
          ],
          [
            "feminine",
            "la casa bonita",
            "las casas bonitas"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-concordancia-casa-bonita",
        es: "la casa + bonito",
        en: "la casa bonita — the pretty house",
        say: "lah KAH-sah boh-NEE-tah",
        kind: "grammar",
        note: "The adjective goes after the noun and takes -a for a feminine noun.",
        example: {
          es: "Mis tíos viven en una casa bonita cerca del mar.",
          en: "My aunt and uncle live in a pretty house near the sea.",
        },
      },
      {
        id: "gramatica-concordancia-carro-nuevo",
        es: "el carro + nuevo",
        en: "el carro nuevo — the new car",
        say: "ehl KAH-rroh NWEH-boh",
        kind: "grammar",
        note: "Masculine singular noun, so the adjective keeps its -o: carro nuevo.",
        example: {
          es: "El carro nuevo de mi papá es gris.",
          en: "My dad's new car is gray.",
        },
      },
      {
        id: "gramatica-concordancia-carros-rojos",
        es: "los carros + rojo",
        en: "los carros rojos — the red cars",
        say: "lohs KAH-rrohs RROH-hohs",
        kind: "grammar",
        note: "Masculine plural noun, so the adjective ends in -os.",
        example: {
          es: "En el estacionamiento hay dos carros rojos.",
          en: "There are two red cars in the parking lot.",
        },
      },
      {
        id: "gramatica-concordancia-casas-bonitas",
        es: "las casas + bonito",
        en: "las casas bonitas — the pretty houses",
        say: "lahs KAH-sahs boh-NEE-tahs",
        kind: "grammar",
        note: "Feminine plural noun, so the adjective ends in -as.",
        example: {
          es: "En Guanajuato hay muchas casas bonitas de colores.",
          en: "In Guanajuato there are lots of pretty, colorful houses.",
        },
      },
      {
        id: "gramatica-concordancia-comida-mexicana",
        es: "la comida + mexicano",
        en: "la comida mexicana — Mexican food",
        say: "lah koh-MEE-dah meh-hee-KAH-nah",
        kind: "grammar",
        note: "Nationality adjectives agree too and are lowercase in Spanish: mexicana.",
        example: {
          es: "A mis amigos de Canadá les encanta la comida mexicana.",
          en: "My friends from Canada love Mexican food.",
        },
      },
      {
        id: "gramatica-concordancia-depa-grande",
        es: "un departamento + grande",
        en: "un departamento grande — a big apartment",
        say: "oon deh-pahr-tah-MEHN-toh GRAHN-deh",
        kind: "grammar",
        note: "Adjectives in -e have one form for masculine and feminine: grande.",
        example: {
          es: "Buscamos un departamento grande para toda la familia.",
          en: "We're looking for a big apartment for the whole family.",
        },
      },
      {
        id: "gramatica-concordancia-ciudades-grandes",
        es: "las ciudades + grande",
        en: "las ciudades grandes — the big cities",
        say: "lahs see-oo-DAH-dehs GRAHN-dehs",
        kind: "grammar",
        note: "-e adjectives just add -s for the plural: grandes.",
        example: {
          es: "Monterrey y Guadalajara son ciudades grandes y modernas.",
          en: "Monterrey and Guadalajara are big, modern cities.",
        },
      },
      {
        id: "gramatica-concordancia-ojos-azules",
        es: "los ojos + azul",
        en: "los ojos azules — the blue eyes",
        say: "lohs OH-hohs ah-SOO-lehs",
        kind: "grammar",
        note: "Adjectives ending in a consonant add -es in the plural: azul → azules.",
        example: {
          es: "La bebé de mi prima tiene los ojos azules.",
          en: "My cousin's baby has blue eyes.",
        },
      },
      {
        id: "gramatica-concordancia-preguntas-faciles",
        es: "las preguntas + fácil",
        en: "las preguntas fáciles — the easy questions",
        say: "lahs preh-GOON-tahs FAH-see-lehs",
        kind: "grammar",
        note: "Fácil has no feminine form; the plural adds -es and keeps the accent: fáciles.",
        example: {
          es: "El maestro nos hizo preguntas fáciles en el examen.",
          en: "The teacher asked us easy questions on the test.",
        },
      },
      {
        id: "gramatica-concordancia-tiendas-cerradas",
        es: "Las tiendas están ___. (cerrados / cerradas)",
        en: "Las tiendas están cerradas. — The stores are closed.",
        say: "lahs tee-EHN-dahs ehs-TAHN seh-RRAH-dahs",
        kind: "grammar",
        note: "After estar the adjective still agrees with the subject: tiendas → cerradas.",
        example: {
          es: "Ya es muy tarde y las tiendas están cerradas.",
          en: "It's very late and the stores are closed.",
        },
      },
      {
        id: "gramatica-concordancia-mama-alta",
        es: "Mi mamá es ___. (alto / alta)",
        en: "Mi mamá es alta. — My mom is tall.",
        say: "mee mah-MAH ehs AHL-tah",
        kind: "grammar",
        note: "After ser, match the person: mamá is feminine, so alta.",
        example: {
          es: "Mi mamá es alta, pero mi papá es bajito.",
          en: "My mom is tall, but my dad is short.",
        },
      },
      {
        id: "gramatica-concordancia-ninos-cansados",
        es: "Los niños están ___. (cansado / cansados)",
        en: "Los niños están cansados. — The kids are tired.",
        say: "lohs NEE-nyohs ehs-TAHN kahn-SAH-dohs",
        kind: "grammar",
        note: "Trap: niños is plural, so the adjective must be plural too: cansados.",
        example: {
          es: "Después de nadar, los niños están cansados y con hambre.",
          en: "After swimming, the kids are tired and hungry.",
        },
      },
      {
        id: "gramatica-concordancia-tacos-muy-ricos",
        es: "Los tacos están muy ___. (rico / ricos)",
        en: "Los tacos están muy ricos. — The tacos are really tasty.",
        say: "lohs TAH-kohs ehs-TAHN mooy RREE-kohs",
        kind: "grammar",
        note: "Muy never changes; only the adjective agrees: muy ricos.",
        example: {
          es: "Los tacos de esa esquina están muy ricos.",
          en: "The tacos at that corner stand are really tasty.",
        },
      },
      {
        id: "gramatica-concordancia-buen-dia",
        es: "un día + bueno",
        en: "un buen día — a good day",
        say: "oon BWEHN DEE-ah",
        kind: "grammar",
        note: "Bueno drops its -o right before a masculine singular noun: un buen día.",
        example: {
          es: "¡Que tengas un buen día en el trabajo!",
          en: "Have a good day at work!",
        },
      },
      {
        id: "gramatica-concordancia-mal-momento",
        es: "un momento + malo",
        en: "un mal momento — a bad time",
        say: "oon MAHL moh-MEHN-toh",
        kind: "grammar",
        note: "Malo becomes mal before a masculine singular noun: un mal momento.",
        example: {
          es: "Perdón, me llamaste en un mal momento.",
          en: "Sorry, you called me at a bad time.",
        },
      },
      {
        id: "gramatica-concordancia-buena-idea",
        es: "una idea + bueno",
        en: "una buena idea — a good idea",
        say: "OO-nah BWEH-nah ee-DEH-ah",
        kind: "grammar",
        note: "Trap: only masculine nouns shorten it. Idea is feminine, so buena, never “buen idea”.",
        example: {
          es: "Ir a la playa el sábado es una buena idea.",
          en: "Going to the beach on Saturday is a good idea.",
        },
      },
    ],
  },
  {
    slug: "gramatica-presente-ar",
    title: "Presente: verbos -ar",
    english: "Grammar · Present tense of -ar verbs",
    blurb: "Talk about what you do every day — speak, work, study, buy, cook — with the right ending for each person.",
    level: "Primer paso",
    accent: "olive",
    lesson: {
      "intro": "Most Spanish verbs end in -ar, and they all change their ending the same way to show who is doing the action. Learn one, like hablar (to speak), and you know hundreds.",
      "points": [
        {
          "rule": "Drop -ar from the verb and add the ending for the person doing it.",
          "examples": "hablar → habl- → hablo · hablas · habla · hablamos · hablan"
        },
        {
          "rule": "The yo form always ends in -o, and the nosotros form always ends in -amos.",
          "examples": "trabajo · estudio · compramos · cocinamos"
        },
        {
          "rule": "Usted uses the él/ella form, and ustedes uses the ellos/ellas form.",
          "examples": "usted habla · ustedes hablan · usted llega · ustedes compran"
        },
        {
          "rule": "The ending already shows who it is, so the subject pronoun is usually left out.",
          "examples": "Hablo inglés. · Trabajamos mucho. · ¿Estudias español?"
        },
        {
          "rule": "In Mexico, ustedes is the only plural 'you', for friends and strangers alike; vosotros is not used.",
          "examples": "¿Ustedes trabajan aquí? · ¿Ustedes cocinan en casa?"
        }
      ],
      "table": {
        "caption": "hablar (to speak)",
        "headers": [
          "Person",
          "Ending",
          "hablar"
        ],
        "rows": [
          [
            "yo",
            "-o",
            "hablo"
          ],
          [
            "tú",
            "-as",
            "hablas"
          ],
          [
            "él / ella / usted",
            "-a",
            "habla"
          ],
          [
            "nosotros / nosotras",
            "-amos",
            "hablamos"
          ],
          [
            "ellos / ellas / ustedes",
            "-an",
            "hablan"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-presente-ar-hablar-yo",
        es: "hablar → yo",
        en: "hablo — I speak",
        say: "AH-bloh",
        kind: "grammar",
        note: "For yo, drop -ar and add -o.",
        example: {
          es: "Yo hablo español con mi abuela.",
          en: "I speak Spanish with my grandma.",
        },
      },
      {
        id: "gramatica-presente-ar-hablar-tu",
        es: "hablar → tú",
        en: "hablas — you speak",
        say: "AH-blahs",
        kind: "grammar",
        note: "The tú form ends in -as: habl- + -as.",
        example: {
          es: "¿Hablas inglés con tus amigos de la escuela?",
          en: "Do you speak English with your friends from school?",
        },
      },
      {
        id: "gramatica-presente-ar-hablar-el",
        es: "hablar → él",
        en: "habla — he speaks",
        say: "AH-blah",
        kind: "grammar",
        note: "Él, ella and usted all share the -a ending.",
        example: {
          es: "Mi papá habla mucho por teléfono en la mañana.",
          en: "My dad talks on the phone a lot in the morning.",
        },
      },
      {
        id: "gramatica-presente-ar-hablar-nosotros",
        es: "hablar → nosotros",
        en: "hablamos — we speak",
        say: "ah-BLAH-mohs",
        kind: "grammar",
        note: "Nosotros and nosotras take -amos.",
        example: {
          es: "Nosotros hablamos español en casa todos los días.",
          en: "We speak Spanish at home every day.",
        },
      },
      {
        id: "gramatica-presente-ar-hablar-ellos",
        es: "hablar → ellos",
        en: "hablan — they speak",
        say: "AH-blahn",
        kind: "grammar",
        note: "Ellos and ellas take -an; it's just the él form plus -n.",
        example: {
          es: "Mis primos hablan inglés y español muy bien.",
          en: "My cousins speak English and Spanish very well.",
        },
      },
      {
        id: "gramatica-presente-ar-trabajar-yo",
        es: "trabajar → yo",
        en: "trabajo — I work",
        say: "trah-BAH-hoh",
        kind: "grammar",
        note: "Every regular -ar verb makes its yo form with -o.",
        example: {
          es: "Trabajo en una oficina de lunes a viernes.",
          en: "I work in an office Monday through Friday.",
        },
      },
      {
        id: "gramatica-presente-ar-trabajar-ustedes",
        es: "trabajar → ustedes",
        en: "trabajan — you all work",
        say: "trah-BAH-hahn",
        kind: "grammar",
        note: "Ustedes uses the ellos form (-an), even though it means 'you all'.",
        example: {
          es: "¿Ustedes trabajan en el centro de la ciudad?",
          en: "Do you all work downtown?",
        },
      },
      {
        id: "gramatica-presente-ar-estudiar-tu",
        es: "estudiar → tú",
        en: "estudias — you study",
        say: "ehs-TOO-dyahs",
        kind: "grammar",
        note: "Keep the i of the stem estudi- and add -as.",
        example: {
          es: "¿Estudias en la universidad o todavía en la prepa?",
          en: "Do you study at the university or still in high school?",
        },
      },
      {
        id: "gramatica-presente-ar-estudiar-nosotros",
        es: "estudiar → nosotros",
        en: "estudiamos — we study",
        say: "ehs-too-DYAH-mohs",
        kind: "grammar",
        note: "Stem estudi- plus -amos; don't drop the i.",
        example: {
          es: "Estudiamos inglés juntos en la biblioteca.",
          en: "We study English together at the library.",
        },
      },
      {
        id: "gramatica-presente-ar-necesitar-yo",
        es: "necesitar → yo",
        en: "necesito — I need",
        say: "neh-seh-SEE-toh",
        kind: "grammar",
        note: "Yo form: necesit- + -o. No pronoun needed.",
        example: {
          es: "Necesito un carro nuevo para ir al trabajo.",
          en: "I need a new car to get to work.",
        },
      },
      {
        id: "gramatica-presente-ar-comprar-nosotros",
        es: "comprar → nosotros",
        en: "compramos — we buy",
        say: "kohm-PRAH-mohs",
        kind: "grammar",
        note: "Nosotros form: compr- + -amos.",
        example: {
          es: "Compramos tortillas en la tienda de la esquina.",
          en: "We buy tortillas at the corner store.",
        },
      },
      {
        id: "gramatica-presente-ar-comprar-ustedes",
        es: "comprar → ustedes",
        en: "compran — you all buy",
        say: "KOHM-prahn",
        kind: "grammar",
        note: "Ustedes takes -an, the same form as ellos.",
        example: {
          es: "¿Ustedes compran la fruta en el mercado?",
          en: "Do you all buy your fruit at the market?",
        },
      },
      {
        id: "gramatica-presente-ar-llegar-usted",
        es: "llegar → usted",
        en: "llega — you arrive (formal)",
        say: "YEH-gah",
        kind: "grammar",
        note: "Trap: usted means 'you' but uses the él form, -a.",
        example: {
          es: "¿A qué hora llega usted a la oficina?",
          en: "What time do you get to the office?",
        },
      },
      {
        id: "gramatica-presente-ar-cocinar-ella",
        es: "cocinar → ella",
        en: "cocina — she cooks",
        say: "koh-SEE-nah",
        kind: "grammar",
        note: "Ella takes -a, just like él.",
        example: {
          es: "Mi mamá cocina frijoles los domingos.",
          en: "My mom cooks beans on Sundays.",
        },
      },
      {
        id: "gramatica-presente-ar-escuchar-ellas",
        es: "escuchar → ellas",
        en: "escuchan — they listen",
        say: "ehs-KOO-chahn",
        kind: "grammar",
        note: "Ellas uses the same -an ending as ellos.",
        example: {
          es: "Ellas escuchan música en el carro.",
          en: "They listen to music in the car.",
        },
      },
      {
        id: "gramatica-presente-ar-drop-yo",
        es: "Yo hablo inglés. → drop yo",
        en: "Hablo inglés. — I speak English.",
        say: "AH-bloh een-GLEHS",
        kind: "grammar",
        note: "The -o ending already means 'I', so yo is usually left out.",
        example: {
          es: "Hablo inglés, pero también estudio español.",
          en: "I speak English, but I'm also studying Spanish.",
        },
      },
    ],
  },
  {
    slug: "gramatica-presente-er-ir",
    title: "Presente: verbos -er, -ir",
    english: "Grammar · Present tense of -er and -ir verbs",
    blurb: "Say what you eat, drink, read and write, and where you live, using the endings for -er and -ir verbs.",
    level: "Primer paso",
    accent: "plum",
    lesson: {
      "intro": "Verbs ending in -er (comer, to eat) and -ir (vivir, to live) change their endings to show who does the action, just like -ar verbs. The good news: -er and -ir use almost the same endings.",
      "points": [
        {
          "rule": "Drop -er or -ir and add the ending for the person.",
          "examples": "comer → com- → como · vivir → viv- → vivo"
        },
        {
          "rule": "For yo, tú, él/ella/usted and ellos/ustedes, -er and -ir verbs use the same endings: -o, -es, -e, -en.",
          "examples": "como / vivo · comes / vives · come / vive · comen / viven"
        },
        {
          "rule": "Only nosotros is different: -emos for -er verbs, -imos for -ir verbs.",
          "examples": "comemos · aprendemos · vivimos · escribimos"
        },
        {
          "rule": "Usted and ustedes use the él and ellos forms, and the pronoun is usually dropped.",
          "examples": "usted bebe · ustedes viven · Vivo en Monterrey."
        }
      ],
      "table": {
        "caption": "comer (to eat) and vivir (to live)",
        "headers": [
          "Person",
          "comer",
          "vivir"
        ],
        "rows": [
          [
            "yo",
            "como",
            "vivo"
          ],
          [
            "tú",
            "comes",
            "vives"
          ],
          [
            "él / ella / usted",
            "come",
            "vive"
          ],
          [
            "nosotros / nosotras",
            "comemos",
            "vivimos"
          ],
          [
            "ellos / ellas / ustedes",
            "comen",
            "viven"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-presente-er-ir-comer-yo",
        es: "comer → yo",
        en: "como — I eat",
        say: "KOH-moh",
        kind: "grammar",
        note: "For yo, drop -er and add -o, same as -ar verbs.",
        example: {
          es: "Como tacos con mi familia los domingos.",
          en: "I eat tacos with my family on Sundays.",
        },
      },
      {
        id: "gramatica-presente-er-ir-comer-tu",
        es: "comer → tú",
        en: "comes — you eat",
        say: "KOH-mehs",
        kind: "grammar",
        note: "The tú form of -er verbs ends in -es, not -as.",
        example: {
          es: "¿Comes en casa o en el trabajo?",
          en: "Do you eat at home or at work?",
        },
      },
      {
        id: "gramatica-presente-er-ir-comer-ella",
        es: "comer → ella",
        en: "come — she eats",
        say: "KOH-meh",
        kind: "grammar",
        note: "Él, ella and usted take -e with -er verbs.",
        example: {
          es: "Mi hermana come mucha fruta en la mañana.",
          en: "My sister eats a lot of fruit in the morning.",
        },
      },
      {
        id: "gramatica-presente-er-ir-comer-nosotros",
        es: "comer → nosotros",
        en: "comemos — we eat",
        say: "koh-MEH-mohs",
        kind: "grammar",
        note: "-er verbs make the nosotros form with -emos.",
        example: {
          es: "Comemos a las tres de la tarde.",
          en: "We eat lunch at three in the afternoon.",
        },
      },
      {
        id: "gramatica-presente-er-ir-comer-ellos",
        es: "comer → ellos",
        en: "comen — they eat",
        say: "KOH-mehn",
        kind: "grammar",
        note: "Ellos, ellas and ustedes take -en.",
        example: {
          es: "Los niños comen en la escuela a mediodía.",
          en: "The kids eat at school at noon.",
        },
      },
      {
        id: "gramatica-presente-er-ir-vivir-yo",
        es: "vivir → yo",
        en: "vivo — I live",
        say: "VEE-voh",
        kind: "grammar",
        note: "-ir verbs also make the yo form with -o.",
        example: {
          es: "Vivo en un departamento cerca del centro.",
          en: "I live in an apartment near downtown.",
        },
      },
      {
        id: "gramatica-presente-er-ir-vivir-nosotros",
        es: "vivir → nosotros",
        en: "vivimos — we live",
        say: "vee-VEE-mohs",
        kind: "grammar",
        note: "Trap: -ir verbs use -imos for nosotros, not -emos.",
        example: {
          es: "Vivimos en Guadalajara desde hace dos años.",
          en: "We've lived in Guadalajara for two years.",
        },
      },
      {
        id: "gramatica-presente-er-ir-vivir-ustedes",
        es: "vivir → ustedes",
        en: "viven — you all live",
        say: "VEE-vehn",
        kind: "grammar",
        note: "Ustedes takes the ellos ending -en, the same for -er and -ir.",
        example: {
          es: "¿Ustedes viven en la misma ciudad que sus papás?",
          en: "Do you all live in the same city as your parents?",
        },
      },
      {
        id: "gramatica-presente-er-ir-beber-usted",
        es: "beber → usted",
        en: "bebe — you drink (formal)",
        say: "BEH-beh",
        kind: "grammar",
        note: "Usted uses the él form: beb- + -e. For drinks, Mexicans often say tomar.",
        example: {
          es: "¿Usted bebe café o prefiere un té?",
          en: "Do you drink coffee, or would you prefer tea?",
        },
      },
      {
        id: "gramatica-presente-er-ir-aprender-nosotros",
        es: "aprender → nosotros",
        en: "aprendemos — we learn",
        say: "ah-prehn-DEH-mohs",
        kind: "grammar",
        note: "aprender is an -er verb, so nosotros ends in -emos.",
        example: {
          es: "Aprendemos palabras nuevas en la clase de español.",
          en: "We learn new words in Spanish class.",
        },
      },
      {
        id: "gramatica-presente-er-ir-leer-yo",
        es: "leer → yo",
        en: "leo — I read",
        say: "LEH-oh",
        kind: "grammar",
        note: "Drop -er from leer, leaving le-, then add -o.",
        example: {
          es: "Leo las noticias en el celular cada mañana.",
          en: "I read the news on my phone every morning.",
        },
      },
      {
        id: "gramatica-presente-er-ir-vender-ellas",
        es: "vender → ellas",
        en: "venden — they sell",
        say: "VEHN-dehn",
        kind: "grammar",
        note: "Ellas, like ellos, takes -en.",
        example: {
          es: "Ellas venden comida en el mercado los sábados.",
          en: "They sell food at the market on Saturdays.",
        },
      },
      {
        id: "gramatica-presente-er-ir-escribir-tu",
        es: "escribir → tú",
        en: "escribes — you write",
        say: "ehs-KREE-behs",
        kind: "grammar",
        note: "-ir verbs share the -es tú ending with -er verbs.",
        example: {
          es: "¿Le escribes mensajes a tu mamá todos los días?",
          en: "Do you text your mom every day?",
        },
      },
      {
        id: "gramatica-presente-er-ir-abrir-el",
        es: "abrir → él",
        en: "abre — he opens",
        say: "AH-breh",
        kind: "grammar",
        note: "Él form of an -ir verb: abr- + -e.",
        example: {
          es: "Mi papá abre la tienda a las nueve.",
          en: "My dad opens the store at nine.",
        },
      },
      {
        id: "gramatica-presente-er-ir-recibir-nosotros",
        es: "recibir → nosotros",
        en: "recibimos — we receive",
        say: "rreh-see-BEE-mohs",
        kind: "grammar",
        note: "recibir ends in -ir, so it's -imos; recibemos is wrong.",
        example: {
          es: "Recibimos visitas de la familia cada diciembre.",
          en: "We get visits from family every December.",
        },
      },
      {
        id: "gramatica-presente-er-ir-compartir-ustedes",
        es: "compartir → ustedes",
        en: "comparten — you all share",
        say: "kohm-PAHR-tehn",
        kind: "grammar",
        note: "Only nosotros changes with -ir; ustedes still takes -en.",
        example: {
          es: "¿Ustedes comparten el carro para ir al trabajo?",
          en: "Do you all share the car to get to work?",
        },
      },
    ],
  },
  {
    slug: "gramatica-ser-y-estar",
    title: "Ser y estar: presente",
    english: "Grammar · Ser and estar in the present",
    blurb: "Say who you are, where you're from, where you are and how you feel, choosing correctly between ser and estar.",
    level: "Primer paso",
    accent: "sea",
    lesson: {
      "intro": "Spanish has two verbs for 'to be': ser and estar. As a start, use ser for what someone or something is, and estar for where it is and how it is right now.",
      "points": [
        {
          "rule": "Use ser for who or what someone is, including their job.",
          "examples": "Soy Ana. · Mi papá es doctor. · Somos amigos."
        },
        {
          "rule": "Use ser for where someone is from, for lasting traits, and to tell the time.",
          "examples": "Soy de Utah. · Mi amiga es simpática. · Son las tres."
        },
        {
          "rule": "Use estar for where someone or something is.",
          "examples": "Mi mamá está en casa. · Estamos en el trabajo."
        },
        {
          "rule": "Use estar for how someone feels right now.",
          "examples": "Estoy cansado. · ¿Cómo estás? · Están contentos."
        },
        {
          "rule": "Both are irregular, so memorize them; usted uses es / está and ustedes uses son / están.",
          "examples": "Usted es muy amable. · ¿Cómo está usted? · Ustedes son de México."
        }
      ],
      "table": {
        "caption": "ser and estar (to be)",
        "headers": [
          "Person",
          "ser",
          "estar"
        ],
        "rows": [
          [
            "yo",
            "soy",
            "estoy"
          ],
          [
            "tú",
            "eres",
            "estás"
          ],
          [
            "él / ella / usted",
            "es",
            "está"
          ],
          [
            "nosotros / nosotras",
            "somos",
            "estamos"
          ],
          [
            "ellos / ellas / ustedes",
            "son",
            "están"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-ser-y-estar-ser-yo",
        es: "ser → yo",
        en: "soy — I am",
        say: "soy",
        kind: "grammar",
        note: "Ser is irregular: the yo form is soy.",
        example: {
          es: "Soy maestra y trabajo en una primaria.",
          en: "I'm a teacher and I work at an elementary school.",
        },
      },
      {
        id: "gramatica-ser-y-estar-ser-tu",
        es: "ser → tú",
        en: "eres — you are",
        say: "EH-rehs",
        kind: "grammar",
        note: "Tú form of ser: eres.",
        example: {
          es: "¿Eres de Monterrey o de Puebla?",
          en: "Are you from Monterrey or from Puebla?",
        },
      },
      {
        id: "gramatica-ser-y-estar-ser-el",
        es: "ser → él",
        en: "es — he is",
        say: "ehs",
        kind: "grammar",
        note: "Él, ella and usted all use es.",
        example: {
          es: "Mi hermano es muy alto y simpático.",
          en: "My brother is very tall and nice.",
        },
      },
      {
        id: "gramatica-ser-y-estar-ser-nosotros",
        es: "ser → nosotros",
        en: "somos — we are",
        say: "SOH-mohs",
        kind: "grammar",
        note: "Nosotros form of ser: somos.",
        example: {
          es: "Nosotros somos de Oaxaca, pero vivimos aquí.",
          en: "We're from Oaxaca, but we live here.",
        },
      },
      {
        id: "gramatica-ser-y-estar-ser-ellos",
        es: "ser → ellos",
        en: "son — they are",
        say: "sohn",
        kind: "grammar",
        note: "Ellos, ellas and ustedes all use son.",
        example: {
          es: "Ellos son mis primos de Guadalajara.",
          en: "They're my cousins from Guadalajara.",
        },
      },
      {
        id: "gramatica-ser-y-estar-estar-yo",
        es: "estar → yo",
        en: "estoy — I am",
        say: "ehs-TOY",
        kind: "grammar",
        note: "Estar is irregular in the yo form: estoy, stressed on -toy.",
        example: {
          es: "Estoy en el trabajo hasta las seis.",
          en: "I'm at work until six.",
        },
      },
      {
        id: "gramatica-ser-y-estar-estar-tu",
        es: "estar → tú",
        en: "estás — you are",
        say: "ehs-TAHS",
        kind: "grammar",
        note: "Tú form of estar: estás, with an accent on the á.",
        example: {
          es: "¿Dónde estás? Ya llegué al restaurante.",
          en: "Where are you? I'm already at the restaurant.",
        },
      },
      {
        id: "gramatica-ser-y-estar-estar-usted",
        es: "estar → usted",
        en: "está — you are (formal)",
        say: "ehs-TAH",
        kind: "grammar",
        note: "Usted uses the él form; don't forget the accent: está.",
        example: {
          es: "Buenos días, ¿cómo está usted, señora?",
          en: "Good morning, how are you, ma'am?",
        },
      },
      {
        id: "gramatica-ser-y-estar-estar-nosotros",
        es: "estar → nosotros",
        en: "estamos — we are",
        say: "ehs-TAH-mohs",
        kind: "grammar",
        note: "Nosotros form of estar: estamos, with no written accent.",
        example: {
          es: "Estamos muy contentos con el departamento nuevo.",
          en: "We're very happy with the new apartment.",
        },
      },
      {
        id: "gramatica-ser-y-estar-estar-ustedes",
        es: "estar → ustedes",
        en: "están — you all are",
        say: "ehs-TAHN",
        kind: "grammar",
        note: "Ustedes uses the ellos form: están, with an accent.",
        example: {
          es: "¿Ustedes están listos para ir al cine?",
          en: "Are you all ready to go to the movies?",
        },
      },
      {
        id: "gramatica-ser-y-estar-origen",
        es: "Yo ___ de Utah. (ser / estar)",
        en: "Yo soy de Utah. — I'm from Utah.",
        say: "yoh soy deh YOO-tah",
        kind: "grammar",
        note: "Where you're from uses ser, never estar.",
        example: {
          es: "Yo soy de Utah, pero vivo en México.",
          en: "I'm from Utah, but I live in Mexico.",
        },
      },
      {
        id: "gramatica-ser-y-estar-lugar",
        es: "Mi mamá ___ en casa. (ser / estar)",
        en: "Mi mamá está en casa. — My mom is at home.",
        say: "mee mah-MAH ehs-TAH ehn KAH-sah",
        kind: "grammar",
        note: "Where someone is takes estar.",
        example: {
          es: "Mi mamá está en casa todas las tardes.",
          en: "My mom is at home every afternoon.",
        },
      },
      {
        id: "gramatica-ser-y-estar-sentimiento",
        es: "Yo ___ muy cansado. (ser / estar)",
        en: "Yo estoy muy cansado. — I'm very tired.",
        say: "yoh ehs-TOY mooy kahn-SAH-doh",
        kind: "grammar",
        note: "How you feel right now takes estar.",
        example: {
          es: "Estoy muy cansado y quiero dormir un rato.",
          en: "I'm really tired and I want to sleep for a bit.",
        },
      },
      {
        id: "gramatica-ser-y-estar-profesion",
        es: "Mi papá ___ doctor. (ser / estar)",
        en: "Mi papá es doctor. — My dad is a doctor.",
        say: "mee pah-PAH ehs dohk-TOHR",
        kind: "grammar",
        note: "Jobs take ser, and Spanish drops the 'a': es doctor.",
        example: {
          es: "Mi papá es doctor en un hospital de Puebla.",
          en: "My dad is a doctor at a hospital in Puebla.",
        },
      },
      {
        id: "gramatica-ser-y-estar-hora",
        es: "___ las tres. (ser / estar)",
        en: "Son las tres. — It's three o'clock.",
        say: "sohn lahs trehs",
        kind: "grammar",
        note: "Telling time uses ser: es la una for one o'clock, son las for every other hour.",
        example: {
          es: "Ya son las tres, vamos a comer.",
          en: "It's already three, let's go eat.",
        },
      },
      {
        id: "gramatica-ser-y-estar-caracter",
        es: "Mi amiga ___ simpática. (ser / estar)",
        en: "Mi amiga es simpática. — My friend is nice.",
        say: "mee ah-MEE-gah ehs seem-PAH-tee-kah",
        kind: "grammar",
        note: "A lasting personality trait takes ser.",
        example: {
          es: "Mi amiga Lupita es muy simpática y divertida.",
          en: "My friend Lupita is very nice and fun.",
        },
      },
    ],
  },
  {
    slug: "gramatica-tener-e-ir",
    title: "Tener e ir: presente",
    english: "Grammar · Tener and ir in the present",
    blurb: "Say how old you are, that you're hungry, what you have to do, and where you're going this weekend.",
    level: "Primer paso",
    accent: "clay",
    lesson: {
      "intro": "Tener (to have) and ir (to go) are irregular: they don't follow the usual pattern, so you learn their forms by heart. You'll use them every day for age, feelings, obligations and plans.",
      "points": [
        {
          "rule": "Tener means 'to have': yo is tengo, and tú, él and ellos change e to ie.",
          "examples": "Tengo un carro. · ¿Tienes hijos? · Tenemos tiempo."
        },
        {
          "rule": "Use tener (not ser or estar) for age, hunger, thirst, cold and heat.",
          "examples": "Tengo 30 años. · Tengo hambre. · Tengo sed. · Tengo frío."
        },
        {
          "rule": "Tener que + infinitive (the basic -ar, -er, -ir form) means 'have to'.",
          "examples": "Tengo que trabajar. · Tienes que comer."
        },
        {
          "rule": "Ir means 'to go'; use a before the place, and a + el always becomes al.",
          "examples": "Voy al súper. · Vamos a la playa. · Van al trabajo."
        },
        {
          "rule": "Ir a + infinitive talks about plans: 'going to do something'.",
          "examples": "Voy a comer. · Vamos a ver una película."
        }
      ],
      "table": {
        "caption": "Present tense",
        "headers": [
          "",
          "tener (to have)",
          "ir (to go)"
        ],
        "rows": [
          [
            "yo",
            "tengo",
            "voy"
          ],
          [
            "tú",
            "tienes",
            "vas"
          ],
          [
            "él / ella / usted",
            "tiene",
            "va"
          ],
          [
            "nosotros",
            "tenemos",
            "vamos"
          ],
          [
            "ellos / ustedes",
            "tienen",
            "van"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-tener-e-ir-tener-yo",
        es: "tener → yo",
        en: "tengo — I have",
        say: "TEHN-goh",
        kind: "grammar",
        note: "The yo form of tener adds a g: tengo, not 'teno'.",
        example: {
          es: "Tengo dos hermanos y vivo con ellos en Monterrey.",
          en: "I have two brothers and I live with them in Monterrey.",
        },
      },
      {
        id: "gramatica-tener-e-ir-tener-tu",
        es: "tener → tú",
        en: "tienes — you have",
        say: "TYEH-nehs",
        kind: "grammar",
        note: "Tú form: the e of tener changes to ie, then add -es.",
        example: {
          es: "¿Tienes frío? Te presto mi suéter.",
          en: "Are you cold? I'll lend you my sweater.",
        },
      },
      {
        id: "gramatica-tener-e-ir-tener-el",
        es: "tener → él / ella / usted",
        en: "tiene — he / she has, you (usted) have",
        say: "TYEH-neh",
        kind: "grammar",
        note: "Él, ella and usted share one form: tiene, with the same e → ie change.",
        example: {
          es: "Mi papá tiene un carro rojo muy viejo.",
          en: "My dad has a very old red car.",
        },
      },
      {
        id: "gramatica-tener-e-ir-tener-nosotros",
        es: "tener → nosotros",
        en: "tenemos — we have",
        say: "teh-NEH-mohs",
        kind: "grammar",
        note: "Nosotros keeps the plain e: tenemos, not 'tienemos'.",
        example: {
          es: "Tenemos una casa pequeña cerca del centro.",
          en: "We have a small house near downtown.",
        },
      },
      {
        id: "gramatica-tener-e-ir-tener-ellos",
        es: "tener → ellos / ustedes",
        en: "tienen — they have, you all have",
        say: "TYEH-nehn",
        kind: "grammar",
        note: "Ellos and ustedes share tienen; in Mexico ustedes is the only 'you all'.",
        example: {
          es: "Mis vecinos tienen tres perros y un gato.",
          en: "My neighbors have three dogs and a cat.",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-yo",
        es: "ir → yo",
        en: "voy — I go, I'm going",
        say: "VOY",
        kind: "grammar",
        note: "The yo form of ir is voy: it looks nothing like ir, so learn it by heart.",
        example: {
          es: "Voy al trabajo en camión todos los días.",
          en: "I go to work by bus every day.",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-tu",
        es: "ir → tú",
        en: "vas — you go, you're going",
        say: "VAHS",
        kind: "grammar",
        note: "Tú form of ir: vas, ending in -s like most tú forms.",
        example: {
          es: "¿Vas a la fiesta de Ana el sábado?",
          en: "Are you going to Ana's party on Saturday?",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-el",
        es: "ir → él / ella / usted",
        en: "va — he / she goes, you (usted) go",
        say: "VAH",
        kind: "grammar",
        note: "Él, ella and usted all use va.",
        example: {
          es: "Mi hermana va a la escuela en bicicleta.",
          en: "My sister goes to school by bike.",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-nosotros",
        es: "ir → nosotros",
        en: "vamos — we go, we're going",
        say: "VAH-mohs",
        kind: "grammar",
        note: "Nosotros form of ir; on its own, ¡Vamos! also means 'Let's go!'",
        example: {
          es: "Los domingos vamos al mercado con mi abuela.",
          en: "On Sundays we go to the market with my grandma.",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-ellos",
        es: "ir → ellos / ustedes",
        en: "van — they go, you all go",
        say: "VAHN",
        kind: "grammar",
        note: "Ellos and ustedes share van.",
        example: {
          es: "Mis papás van a Oaxaca cada diciembre.",
          en: "My parents go to Oaxaca every December.",
        },
      },
      {
        id: "gramatica-tener-e-ir-edad",
        es: "Yo ___ 30 años. (soy / tengo)",
        en: "Tengo 30 años. — I'm 30 years old.",
        say: "TEHN-goh TRAYN-tah AH-nyohs",
        kind: "grammar",
        note: "Age uses tener ('I have 30 years'), never ser: not 'soy 30'.",
        example: {
          es: "Mi hijo tiene ocho años y ya lee muy bien.",
          en: "My son is eight years old and already reads very well.",
        },
      },
      {
        id: "gramatica-tener-e-ir-hambre",
        es: "Yo ___ hambre. (estoy / tengo)",
        en: "Tengo hambre. — I'm hungry.",
        say: "TEHN-goh AHM-breh",
        kind: "grammar",
        note: "Hunger, thirst, cold and heat use tener + noun: tengo hambre, tengo sed.",
        example: {
          es: "Tengo mucha hambre, ¿vamos a comer unos tacos?",
          en: "I'm really hungry, shall we go eat some tacos?",
        },
      },
      {
        id: "gramatica-tener-e-ir-tener-que",
        es: "Tengo que ___. (trabajo / trabajar)",
        en: "Tengo que trabajar. — I have to work.",
        say: "TEHN-goh keh trah-bah-HAHR",
        kind: "grammar",
        note: "Tener que is followed by the infinitive (-ar, -er, -ir), never a conjugated verb.",
        example: {
          es: "Hoy tengo que trabajar hasta las ocho de la noche.",
          en: "Today I have to work until eight at night.",
        },
      },
      {
        id: "gramatica-tener-e-ir-al",
        es: "Voy ___ súper. (a el / al)",
        en: "Voy al súper. — I'm going to the store.",
        say: "VOY ahl SOO-pehr",
        kind: "grammar",
        note: "A + el always joins into al; 'a el' is never written.",
        example: {
          es: "Voy al súper por tortillas y leche, ¿necesitas algo?",
          en: "I'm going to the store for tortillas and milk, do you need anything?",
        },
      },
      {
        id: "gramatica-tener-e-ir-a-la",
        es: "Vamos ___ playa. (a la / al)",
        en: "Vamos a la playa. — We're going to the beach.",
        say: "VAH-mohs ah lah PLAH-yah",
        kind: "grammar",
        note: "Only a + el contracts; a + la stays as two words: a la playa.",
        example: {
          es: "En Semana Santa vamos a la playa en Acapulco.",
          en: "During Holy Week we go to the beach in Acapulco.",
        },
      },
      {
        id: "gramatica-tener-e-ir-ir-a-comer",
        es: "Voy a ___. (como / comer)",
        en: "Voy a comer. — I'm going to eat.",
        say: "VOY ah koh-MEHR",
        kind: "grammar",
        note: "Plans: ir a + infinitive. Conjugate ir, keep the second verb in its basic form.",
        example: {
          es: "Mañana voy a comer con mis primos en Coyoacán.",
          en: "Tomorrow I'm going to eat with my cousins in Coyoacán.",
        },
      },
    ],
  },
  {
    slug: "gramatica-no-y-preguntas",
    title: "No y preguntas",
    english: "Grammar · Negatives and questions",
    blurb: "Say what you don't do, ask yes-or-no questions, and ask where, when, how much and who like a local.",
    level: "Primer paso",
    accent: "terracotta",
    lesson: {
      "intro": "To say 'not' in Spanish you just add no, and to ask a yes/no question you often don't change any words at all. Written questions get ¿ at the start and ? at the end.",
      "points": [
        {
          "rule": "Put no right before the verb; Spanish has no word for 'don't'.",
          "examples": "No hablo inglés. · Ana no trabaja hoy."
        },
        {
          "rule": "To answer no, say no twice: one means 'no', the other goes before the verb.",
          "examples": "—¿Tienes carro? —No, no tengo."
        },
        {
          "rule": "Double negatives are correct: keep no before the verb with nada, nadie and nunca.",
          "examples": "No tengo nada. · No veo a nadie. · No voy nunca."
        },
        {
          "rule": "Yes/no questions keep the same words with a rising voice; add ¿verdad? or ¿no? to mean 'right?'.",
          "examples": "¿Tienes hijos? · Hace calor, ¿verdad? · Eres de aquí, ¿no?"
        },
        {
          "rule": "Question words (qué, dónde, cuándo, cómo, cuánto, quién) always carry an accent and usually go first.",
          "examples": "¿Qué quieres? · ¿Dónde vives? · ¿Cuánto cuesta?"
        }
      ]
    },
    cards: [
      {
        id: "gramatica-no-y-preguntas-no-hablo",
        es: "Hablo inglés. → negative",
        en: "No hablo inglés. — I don't speak English.",
        say: "noh AH-bloh een-GLEHS",
        kind: "grammar",
        note: "Put no right before the verb; there's no separate word for 'don't'.",
        example: {
          es: "Perdón, no hablo inglés, pero mi hijo sí.",
          en: "Sorry, I don't speak English, but my son does.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-no-tengo-carro",
        es: "Tengo carro. → negative",
        en: "No tengo carro. — I don't have a car.",
        say: "noh TEHN-goh KAH-rroh",
        kind: "grammar",
        note: "No goes before the verb, never after it: not 'tengo no carro'.",
        example: {
          es: "No tengo carro, así que voy al trabajo en metro.",
          en: "I don't have a car, so I go to work on the metro.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-no-trabaja",
        es: "Mi papá trabaja hoy. → negative",
        en: "Mi papá no trabaja hoy. — My dad isn't working today.",
        say: "mee pah-PAH noh trah-BAH-hah OY",
        kind: "grammar",
        note: "With a subject, the order is subject + no + verb.",
        example: {
          es: "Los domingos mi papá no trabaja y comemos todos juntos.",
          en: "On Sundays my dad doesn't work and we all eat together.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-no-no-tengo",
        es: "¿Tienes hijos? → answer no",
        en: "No, no tengo. — No, I don't.",
        say: "noh, noh TEHN-goh",
        kind: "grammar",
        note: "Answering no takes two noes: the first answers, the second negates the verb.",
        example: {
          es: "—¿Tienes hijos? —No, no tengo, pero tengo dos sobrinos.",
          en: "\"Do you have kids?\" \"No, I don't, but I have two nephews.\"",
        },
      },
      {
        id: "gramatica-no-y-preguntas-nada",
        es: "Tengo algo. → negative",
        en: "No tengo nada. — I don't have anything.",
        say: "noh TEHN-goh NAH-dah",
        kind: "grammar",
        note: "Algo becomes nada, and no stays before the verb: the double negative is correct.",
        example: {
          es: "No tengo nada en el refri, vamos a pedir pizza.",
          en: "I don't have anything in the fridge, let's order pizza.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-nadie",
        es: "Veo a alguien. → negative",
        en: "No veo a nadie. — I don't see anyone.",
        say: "noh VEH-oh ah NAH-dyeh",
        kind: "grammar",
        note: "Alguien becomes nadie; keep both no and the a before a person.",
        example: {
          es: "Toco el timbre, pero no veo a nadie en la casa.",
          en: "I ring the bell, but I don't see anyone in the house.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-nunca",
        es: "Voy siempre. → negative",
        en: "No voy nunca. — I never go.",
        say: "noh VOY NOON-kah",
        kind: "grammar",
        note: "Siempre becomes nunca: no voy nunca. Nunca can also go first, without no: nunca voy.",
        example: {
          es: "Al gimnasio no voy nunca, prefiero caminar en el parque.",
          en: "I never go to the gym, I prefer walking in the park.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-tienes-hijos",
        es: "Tienes hijos. → question",
        en: "¿Tienes hijos? — Do you have kids?",
        say: "TYEH-nehs EE-hohs",
        kind: "grammar",
        note: "Yes/no question: same words, rising voice, ¿ at the start and ? at the end. No 'do' needed.",
        example: {
          es: "Y tú, ¿tienes hijos? Yo tengo dos niñas.",
          en: "And you, do you have kids? I have two girls.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-verdad",
        es: "Hace calor. → add ¿verdad?",
        en: "Hace calor, ¿verdad? — It's hot, isn't it?",
        say: "AH-seh kah-LOHR, vehr-DAHD",
        kind: "grammar",
        note: "Add ¿verdad? to check something; the ¿ opens only the tag, not the whole sentence.",
        example: {
          es: "Hoy hace mucho calor, ¿verdad? Vamos por una nieve.",
          en: "It's really hot today, isn't it? Let's go get some ice cream.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-no-tag",
        es: "Eres de aquí. → add ¿no?",
        en: "Eres de aquí, ¿no? — You're from here, right?",
        say: "EH-rehs deh ah-KEE, NOH",
        kind: "grammar",
        note: "¿No? at the end works like ¿verdad?, and it's very common in Mexico.",
        example: {
          es: "Tú eres de Puebla, ¿no? Mi esposa también.",
          en: "You're from Puebla, right? So is my wife.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-donde",
        es: "Vives aquí. → ask where",
        en: "¿Dónde vives? — Where do you live?",
        say: "DOHN-deh VEE-vehs",
        kind: "grammar",
        note: "Dónde (where) has an accent in questions and goes first.",
        example: {
          es: "¿Dónde vives? Yo vivo en la colonia Roma.",
          en: "Where do you live? I live in the Roma neighborhood.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-que",
        es: "Quieres un café. → ask what",
        en: "¿Qué quieres? — What do you want?",
        say: "keh KYEH-rehs",
        kind: "grammar",
        note: "Qué (what) needs its accent; without it, que means 'that'.",
        example: {
          es: "¿Qué quieres de comer, tacos o enchiladas?",
          en: "What do you want to eat, tacos or enchiladas?",
        },
      },
      {
        id: "gramatica-no-y-preguntas-cuando",
        es: "La fiesta es el sábado. → ask when",
        en: "¿Cuándo es la fiesta? — When is the party?",
        say: "KWAHN-doh ehs lah FYEHS-tah",
        kind: "grammar",
        note: "Cuándo (when) goes first, and the verb usually comes before the subject.",
        example: {
          es: "¿Cuándo es la fiesta de tu hermana, el viernes o el sábado?",
          en: "When is your sister's party, Friday or Saturday?",
        },
      },
      {
        id: "gramatica-no-y-preguntas-como",
        es: "Te llamas Ana. → ask name",
        en: "¿Cómo te llamas? — What's your name?",
        say: "KOH-moh teh YAH-mahs",
        kind: "grammar",
        note: "Trap: to ask a name, Spanish uses cómo (how), not qué: 'How do you call yourself?'",
        example: {
          es: "Hola, ¿cómo te llamas? Yo soy Diego, el vecino.",
          en: "Hi, what's your name? I'm Diego, the neighbor.",
        },
      },
      {
        id: "gramatica-no-y-preguntas-cuanto",
        es: "El café cuesta 30 pesos. → ask price",
        en: "¿Cuánto cuesta el café? — How much is the coffee?",
        say: "KWAHN-toh KWEHS-tah ehl kah-FEH",
        kind: "grammar",
        note: "Cuánto (how much) carries an accent; ¿Cuánto cuesta? is how you ask a price.",
        example: {
          es: "Disculpe, ¿cuánto cuesta el kilo de aguacate?",
          en: "Excuse me, how much is a kilo of avocados?",
        },
      },
      {
        id: "gramatica-no-y-preguntas-quien",
        es: "Ella es la maestra. → ask who",
        en: "¿Quién es ella? — Who is she?",
        say: "KYEHN ehs EH-yah",
        kind: "grammar",
        note: "Quién (who) has an accent; use quiénes when asking about more than one person.",
        example: {
          es: "¿Quién es ella? ¿Es la nueva maestra de inglés?",
          en: "Who is she? Is she the new English teacher?",
        },
      },
    ],
  },
  {
    slug: "gramatica-mi-tu-su-este-ese",
    title: "Mi, tu, su · este, ese",
    english: "Grammar · Possessives and this / that",
    blurb: "Talk about my house, your car and our family, and point to this table or that store with confidence.",
    level: "Primer paso",
    accent: "azulejo",
    lesson: {
      "intro": "Possessives (my, your, our) and demonstratives (this, that) go before the noun. Like adjectives, they change to match the noun they describe.",
      "points": [
        {
          "rule": "Possessives agree with the thing owned, not the owner: one thing or several.",
          "examples": "mi casa · mis casas · nuestra casa · nuestros amigos"
        },
        {
          "rule": "Su / sus can mean his, her, its, their or your (usted, ustedes); context decides.",
          "examples": "Ana y su mamá · Pedro y sus hijos · Señor, ¿es su carro?"
        },
        {
          "rule": "Tu (your) has no accent; tú (you) does.",
          "examples": "Tú tienes tu libro. · ¿Tú vives con tus papás?"
        },
        {
          "rule": "This: este, esta, estos, estas (near me). That: ese, esa, esos, esas (near you).",
          "examples": "este libro · esta mesa · ese carro · esas casas"
        },
        {
          "rule": "Esto and eso point to an unknown thing or an idea; they never go before a noun.",
          "examples": "¿Qué es esto? · Eso es todo. · No entiendo eso."
        }
      ],
      "table": {
        "caption": "Possessives",
        "headers": [
          "Owner",
          "One thing",
          "Several things"
        ],
        "rows": [
          [
            "yo (my)",
            "mi",
            "mis"
          ],
          [
            "tú (your)",
            "tu",
            "tus"
          ],
          [
            "él, ella, usted (his, her, its, your)",
            "su",
            "sus"
          ],
          [
            "nosotros (our)",
            "nuestro / nuestra",
            "nuestros / nuestras"
          ],
          [
            "ellos, ustedes (their, your)",
            "su",
            "sus"
          ]
        ]
      }
    },
    cards: [
      {
        id: "gramatica-mi-tu-su-este-ese-mi-casa",
        es: "casa → my",
        en: "mi casa — my house",
        say: "mee KAH-sah",
        kind: "grammar",
        note: "Mi = my before one thing, masculine or feminine.",
        example: {
          es: "Bienvenidos a mi casa, pásenle, por favor.",
          en: "Welcome to my house, come on in, please.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-mis-amigos",
        es: "amigos → my",
        en: "mis amigos — my friends",
        say: "mees ah-MEE-gohs",
        kind: "grammar",
        note: "Several things owned → mis, even though there's only one owner (me).",
        example: {
          es: "El sábado vienen mis amigos a ver el partido.",
          en: "My friends are coming on Saturday to watch the game.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-tu-carro",
        es: "carro → your (tú)",
        en: "tu carro — your car",
        say: "too KAH-rroh",
        kind: "grammar",
        note: "Tu (your) has no accent; tú with an accent is the word 'you'.",
        example: {
          es: "¿Tu carro es el rojo que está afuera?",
          en: "Is your car the red one outside?",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-tus-libros",
        es: "libros → your (tú)",
        en: "tus libros — your books",
        say: "toos LEE-brohs",
        kind: "grammar",
        note: "Plural thing owned → tus: tus libros, tus llaves.",
        example: {
          es: "Tus libros están en la mesa de la cocina.",
          en: "Your books are on the kitchen table.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-su-mama",
        es: "mamá → his",
        en: "su mamá — his mom",
        say: "soo mah-MAH",
        kind: "grammar",
        note: "His, her, its and their are all su; context tells you who the owner is.",
        example: {
          es: "Carlos vive con su mamá en Guadalajara.",
          en: "Carlos lives with his mom in Guadalajara.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-sus-hijos",
        es: "hijos → their",
        en: "sus hijos — their children",
        say: "soos EE-hohs",
        kind: "grammar",
        note: "Plural thing → sus, whoever owns it: his, her, their or your kids.",
        example: {
          es: "Mis vecinos llevan a sus hijos a la escuela a las siete.",
          en: "My neighbors take their kids to school at seven.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-su-casa-usted",
        es: "casa → your (usted)",
        en: "su casa — your house",
        say: "soo KAH-sah",
        kind: "grammar",
        note: "Trap: polite 'your' (usted, ustedes) is su, not tu.",
        example: {
          es: "Señora López, su casa está muy bonita.",
          en: "Mrs. López, your house looks lovely.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-nuestra-familia",
        es: "familia → our",
        en: "nuestra familia — our family",
        say: "NWEHS-trah fah-MEE-lyah",
        kind: "grammar",
        note: "Nuestro becomes nuestra before a feminine noun like familia.",
        example: {
          es: "Nuestra familia come junta todos los domingos.",
          en: "Our family eats together every Sunday.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-nuestros-papas",
        es: "papás → our",
        en: "nuestros papás — our parents",
        say: "NWEHS-trohs pah-PAHS",
        kind: "grammar",
        note: "Nuestros matches papás (masculine plural), not the people speaking.",
        example: {
          es: "Nuestros papás llegan de Puebla el viernes en la noche.",
          en: "Our parents arrive from Puebla on Friday night.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-este-libro",
        es: "libro → this",
        en: "este libro — this book",
        say: "EHS-teh LEE-broh",
        kind: "grammar",
        note: "Este = this, for a masculine noun near you, the speaker.",
        example: {
          es: "Este libro es de mi hermano, pero te lo presto.",
          en: "This book is my brother's, but I'll lend it to you.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-esta-mesa",
        es: "mesa → this",
        en: "esta mesa — this table",
        say: "EHS-tah MEH-sah",
        kind: "grammar",
        note: "Esta = this (feminine). Don't confuse it with está (is), which has an accent.",
        example: {
          es: "¿Está libre esta mesa? Somos cuatro.",
          en: "Is this table free? There are four of us.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-estos-zapatos",
        es: "zapatos → these",
        en: "estos zapatos — these shoes",
        say: "EHS-tohs sah-PAH-tohs",
        kind: "grammar",
        note: "These = estos for masculine plurals, estas for feminine: estas casas.",
        example: {
          es: "¿Cuánto cuestan estos zapatos negros?",
          en: "How much are these black shoes?",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-ese-carro",
        es: "carro → that",
        en: "ese carro — that car",
        say: "EH-seh KAH-rroh",
        kind: "grammar",
        note: "Ese = that, for something near the person you're talking to. Not 'eso carro'.",
        example: {
          es: "Ese carro azul es de mi tío Roberto.",
          en: "That blue car is my uncle Roberto's.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-esa-casa",
        es: "casa → that",
        en: "esa casa — that house",
        say: "EH-sah KAH-sah",
        kind: "grammar",
        note: "Esa = that, before a feminine noun: esa casa, esa calle.",
        example: {
          es: "Mis primos viven en esa casa amarilla.",
          en: "My cousins live in that yellow house.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-esos-ninos",
        es: "niños → those",
        en: "esos niños — those kids",
        say: "EH-sohs NEE-nyohs",
        kind: "grammar",
        note: "Those = esos (masculine) or esas (feminine): esos niños, esas niñas.",
        example: {
          es: "Esos niños juegan fútbol en la calle todas las tardes.",
          en: "Those kids play soccer in the street every afternoon.",
        },
      },
      {
        id: "gramatica-mi-tu-su-este-ese-esto",
        es: "¿Qué es ___? (este / esto)",
        en: "¿Qué es esto? — What is this?",
        say: "keh ehs EHS-toh",
        kind: "grammar",
        note: "Esto (this thing) is for something you can't name yet; it never goes before a noun.",
        example: {
          es: "Mamá, ¿qué es esto? Huele muy rico.",
          en: "Mom, what's this? It smells really good.",
        },
      },
    ],
  },
];
