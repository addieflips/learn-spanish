// Lesson "En la taquería: pedir y pagar" (A1). Generated from validated lesson data; edit with care.
import type { Lesson } from "../types";

export const a1_taqueria_pedir: Lesson = {
  "slug": "a1-taqueria-pedir",
  "unit": "a1-restaurante",
  "title": "En la taquería: pedir y pagar",
  "english": "At the taco stand: ordering and paying",
  "level": "A1",
  "kind": "situacion",
  "minutes": 24,
  "objective": "Al terminar podrás tener una conversación completa en una taquería: entender las preguntas del mesero, pedir para ti y para otra persona con un cambio especial, y pedir la cuenta y pagar.",
  "canDo": [
    "Puedo entender las preguntas del mesero: ¿Qué les sirvo?, ¿Y de tomar?, ¿Algo más?",
    "Puedo pedir para mí y para otra persona, con un cambio especial.",
    "Puedo pedir la cuenta, preguntar cuánto es y si aceptan tarjeta."
  ],
  "prerequisites": [
    "a1-taqueria-carta"
  ],
  "newConcepts": [
    "¿Qué le sirvo? / ¿Qué les sirvo?",
    "¿Y de tomar? / ¿Algo más?",
    "Es todo, gracias",
    "Para mí… / para él, para ella",
    "mí (me) vs mi (my)",
    "¿Me trae…? / ¿Nos trae la cuenta?",
    "¿Cuánto es? / ¿Aceptan tarjeta? / solo efectivo",
    "La propina y ¡provecho!"
  ],
  "connections": "Reuses the menu, Quisiera…, ¿Me da…?, sin… and con todo from En la taquería: la carta, now inside a full conversation with a waiter. Next, En el mercado adds numbers and prices, so you'll understand exactly how much you're paying.",
  "sections": [
    {
      "stage": "presentacion",
      "title": "Una comida completa",
      "steps": [
        {
          "type": "dialogue",
          "title": "Ana y Mark en la taquería",
          "context": "Ana and her friend Mark, who doesn't speak Spanish yet, sit down at Taquería Los Cuates. The conversation jumps from ordering to the end of the meal. Listen to it all first, without the translation, and try to catch three things: what each of them orders, Mark's special request, and how Ana pays.",
          "hideTranslation": true,
          "lines": [
            {
              "speaker": "Mesero",
              "es": "¡Buenas tardes! Pásenle. ¿Qué les sirvo?",
              "en": "Good afternoon! Come on in. What can I get you?"
            },
            {
              "speaker": "Ana",
              "es": "Buenas tardes. Para mí, tres tacos de pastor con todo, por favor.",
              "en": "Good afternoon. For me, three pastor tacos with everything, please."
            },
            {
              "speaker": "Mesero",
              "es": "¿Y para el joven?",
              "en": "And for the young man?"
            },
            {
              "speaker": "Ana",
              "es": "Para él, dos de bistec, pero sin cebolla.",
              "en": "For him, two steak tacos, but no onion."
            },
            {
              "speaker": "Mesero",
              "es": "Muy bien. ¿Y de tomar?",
              "en": "Very good. And to drink?"
            },
            {
              "speaker": "Ana",
              "es": "Un agua de horchata y un refresco, por favor.",
              "en": "A horchata and a soda, please."
            },
            {
              "speaker": "Mesero",
              "es": "¿Algo más?",
              "en": "Anything else?"
            },
            {
              "speaker": "Ana",
              "es": "Es todo, gracias.",
              "en": "That's all, thanks."
            },
            {
              "speaker": "Mesero",
              "es": "Ahorita se los traigo.",
              "en": "I'll bring them right away."
            },
            {
              "speaker": "Ana",
              "es": "Joven, ¿nos trae la cuenta, por favor?",
              "en": "Excuse me, could you bring us the bill, please?"
            },
            {
              "speaker": "Mesero",
              "es": "Claro. Son ciento cincuenta pesos.",
              "en": "Sure. It's a hundred and fifty pesos."
            },
            {
              "speaker": "Ana",
              "es": "¿Aceptan tarjeta?",
              "en": "Do you take cards?"
            },
            {
              "speaker": "Mesero",
              "es": "Sí, ahorita le traigo la terminal.",
              "en": "Yes, I'll bring you the card machine right away."
            },
            {
              "speaker": "Ana",
              "es": "Gracias. Y aquí está la propina.",
              "en": "Thanks. And here's the tip."
            },
            {
              "speaker": "Mesero",
              "es": "¡Gracias a ustedes! Que les vaya bien.",
              "en": "Thank you! Have a good one."
            }
          ]
        },
        {
          "type": "vocab",
          "title": "Lo que dice el mesero… y lo que dices tú",
          "intro": "The waiter talks to one customer with usted (le) and to a group with ustedes (les). These are his questions and your answers.",
          "items": [
            {
              "es": "¿Qué le sirvo?",
              "en": "What can I get you?",
              "say": "keh leh SEER-boh",
              "note": "To one person. To a group: ¿Qué les sirvo?"
            },
            {
              "es": "¿Y de tomar?",
              "en": "And to drink?",
              "say": "ee deh toh-MAHR"
            },
            {
              "es": "¿Algo más?",
              "en": "Anything else?",
              "say": "AHL-goh MAHS"
            },
            {
              "es": "Es todo, gracias.",
              "en": "That's all, thanks.",
              "say": "ehs TOH-doh GRAH-syahs"
            },
            {
              "es": "para mí…",
              "en": "for me…",
              "say": "PAH-rah MEE",
              "note": "Mí with an accent means 'me'. Mi without it means 'my': para mi amigo."
            },
            {
              "es": "para él / para ella",
              "en": "for him / for her",
              "say": "PAH-rah EHL / PAH-rah EH-yah"
            },
            {
              "es": "¡Joven! / Disculpe.",
              "en": "Excuse me! (to call the waiter)",
              "say": "HOH-behn / dees-KOOL-peh",
              "note": "Joven is used for any male waiter, whatever his age. For a waitress: señorita or disculpe."
            },
            {
              "es": "¿Nos trae la cuenta?",
              "en": "Could you bring us the bill?",
              "say": "nohs TRAH-eh lah KWEHN-tah",
              "note": "On your own: ¿Me trae la cuenta?"
            },
            {
              "es": "¿Cuánto es?",
              "en": "How much is it?",
              "say": "KWAHN-toh EHS"
            },
            {
              "es": "¿Aceptan tarjeta?",
              "en": "Do you take cards?",
              "say": "ah-SEHP-tahn tahr-HEH-tah"
            },
            {
              "es": "Solo efectivo.",
              "en": "Cash only.",
              "say": "SOH-loh eh-fehk-TEE-boh"
            },
            {
              "es": "¡Provecho!",
              "en": "Enjoy your meal!",
              "say": "proh-BEH-choh",
              "note": "Said to people who are eating, even strangers, as you pass their table or leave."
            }
          ]
        },
        {
          "type": "explain",
          "title": "Cómo funciona la conversación",
          "body": [
            "A taquería conversation has a fixed shape: greeting → ¿Qué les sirvo? → you order the food → ¿Y de tomar? → you order drinks → ¿Algo más? → Es todo, gracias → later, the bill and paying. If you know the shape, you always know which question is coming next.",
            "You already know how to order: Quisiera…, ¿Me da…?, sin…, con todo. To order for two, start each part with para: Para mí, tres de pastor. Para ella, una quesadilla. Write mí with an accent when it means 'me'; mi without an accent means 'my': para mi amiga.",
            "At a table, ¿Me trae…? or ¿Nos trae…? (Could you bring me / us…?) is the natural way to ask the waiter for more things or for the bill. At a street stand, where you pay the taquero directly, ¿Cuánto es? is all you need.",
            "Tipping: at sit-down taquerías and restaurants, leave about 10 to 15 % (la propina). At street stands it isn't expected, but rounding up is appreciated. If you pay by card, the waiter usually brings la terminal (the card machine) to your table."
          ],
          "table": {
            "caption": "The shape of the conversation",
            "headers": [
              "The waiter says",
              "You answer"
            ],
            "rows": [
              [
                "¿Qué les sirvo?",
                "Para mí…, y para él…"
              ],
              [
                "¿Y de tomar?",
                "Un agua de jamaica, por favor."
              ],
              [
                "¿Algo más?",
                "Es todo, gracias."
              ],
              [
                "¿Todo bien?",
                "Sí, muy rico, gracias."
              ],
              [
                "Son … pesos.",
                "¿Aceptan tarjeta?"
              ]
            ]
          },
          "examples": [
            {
              "es": "Para mí, una quesadilla, y para mi amigo, dos tacos.",
              "en": "For me, a quesadilla, and for my friend, two tacos.",
              "note": "mí = me, mi = my"
            },
            {
              "es": "¿Me trae otra salsa, por favor?",
              "en": "Could you bring me another salsa, please?"
            },
            {
              "es": "¿Me trae la cuenta, por favor?",
              "en": "Could you bring me the bill, please?"
            }
          ],
          "tip": "Don't wave or whistle for the waiter: catch his eye and say ¡Joven! or Disculpe."
        }
      ]
    },
    {
      "stage": "practica",
      "title": "Escucha y practica",
      "steps": [
        {
          "type": "listen",
          "prompt": "From Ana's conversation: listen to her order for Mark. What does he get?",
          "audio": "Para él, dos de bistec, pero sin cebolla.",
          "options": [
            "Two steak tacos without onion",
            "Two steak tacos with everything",
            "Two pastor tacos without onion",
            "Two steak tacos with extra onion"
          ],
          "answer": 0,
          "explanation": "Para él = for him, dos de bistec = two steak tacos, sin cebolla = without onion: that's Mark's special request."
        },
        {
          "type": "listen",
          "prompt": "A waiter comes to your table. What is he offering?",
          "audio": "¿Les traigo algo de tomar?",
          "options": [
            "Can I bring you something to drink?",
            "Can I bring you the bill?",
            "Is it for here or to go?",
            "Do you want it spicy?"
          ],
          "answer": 0,
          "explanation": "Les traigo = I bring you (all), algo de tomar = something to drink. Compare ¿Y de tomar? from the conversation."
        },
        {
          "type": "listen",
          "prompt": "At a small stand you asked ¿Aceptan tarjeta? What's the answer?",
          "audio": "No, joven, aquí solo efectivo.",
          "options": [
            "No, cash only here.",
            "Yes, we take cards.",
            "Yes, but the tip is cash only.",
            "The card machine is on its way."
          ],
          "answer": 0,
          "explanation": "Solo efectivo = cash only. Vendors also call customers joven, so here it just means 'young man' or 'sir'."
        },
        {
          "type": "fill",
          "prompt": "The waiter asks ¿Algo más? You don't want anything else.",
          "sentence": "No, gracias, es ___.",
          "answers": [
            "todo"
          ],
          "translation": "No, thanks, that's all.",
          "explanation": "Es todo means 'that's all': the polite way to close your order after ¿Algo más?"
        },
        {
          "type": "fill",
          "prompt": "You order for yourself first. Type 'me', and watch the accent.",
          "sentence": "Para ___, una quesadilla de queso, por favor.",
          "answers": [
            "mí"
          ],
          "translation": "For me, a cheese quesadilla, please.",
          "explanation": "After para, 'me' is mí, with a written accent. Without the accent, mi means 'my' (para mi hermana)."
        },
        {
          "type": "fill",
          "prompt": "You want to pay by card. Ask if they take cards.",
          "sentence": "Disculpe, ¿aceptan ___?",
          "answers": [
            "tarjeta",
            "tarjetas"
          ],
          "translation": "Excuse me, do you take cards?",
          "explanation": "¿Aceptan tarjeta? is the standard question; ask it before you eat at small places, where it's often solo efectivo."
        },
        {
          "type": "build",
          "prompt": "You and your friend need more tortillas. Ask the waiter: Could you bring us more tortillas, please?",
          "answer": "¿Nos trae más tortillas, por favor?",
          "distractors": [
            "traes",
            "las"
          ],
          "explanation": "¿Nos trae…? = Could you bring us…? Trae is the usted form, the safe choice with a waiter you don't know; traes is the tú form."
        },
        {
          "type": "transform",
          "prompt": "Too blunt for a waiter. Turn it into a polite question with ¿Me trae…? (otro = another)",
          "source": "Quiero otro refresco.",
          "answers": [
            "¿Me trae otro refresco, por favor?",
            "¿Me trae otro refresco?"
          ],
          "explanation": "¿Me trae…? + item + por favor turns a demand into a polite request to the waiter."
        }
      ]
    },
    {
      "stage": "juego",
      "title": "Simulación: mesa para dos",
      "steps": [
        {
          "type": "order",
          "prompt": "Here's a new conversation at another taquería. Put it in order, from the greeting to the bill.",
          "items": [
            "¡Buenas noches! ¿Qué le sirvo?",
            "Quisiera dos quesadillas de queso, por favor.",
            "Muy bien. ¿Y de tomar?",
            "Un agua de jamaica, por favor.",
            "¿Algo más?",
            "Es todo, gracias. ¿Cuánto es?",
            "Son noventa pesos."
          ],
          "explanation": "The waiter's questions set the order: ¿Qué le sirvo? (food) → ¿Y de tomar? (drinks) → ¿Algo más? → Es todo, and then the price."
        },
        {
          "type": "match",
          "prompt": "What do you say? Match each situation with the right line.",
          "pairs": [
            {
              "left": "You need the waiter's attention",
              "right": "¡Joven! / Disculpe."
            },
            {
              "left": "You walk past people who are eating",
              "right": "¡Provecho!"
            },
            {
              "left": "The waiter asks ¿Algo más? and you're done",
              "right": "Es todo, gracias."
            },
            {
              "left": "You want to pay by card",
              "right": "¿Aceptan tarjeta?"
            },
            {
              "left": "You're ordering for your friend Luis",
              "right": "Para mi amigo, dos de pastor."
            },
            {
              "left": "You've finished and want to pay",
              "right": "¿Nos trae la cuenta?"
            }
          ],
          "explanation": "Each moment of the meal has its line. Note para mi amigo: mi without an accent means 'my'."
        },
        {
          "type": "scenario",
          "title": "Mesa para dos en Coyoacán",
          "setting": "You and your friend Sam sit down at Taquería El Fogón. Sam doesn't speak Spanish. He wants two steak tacos without onion and a hibiscus water; you want three pastor tacos with everything and a horchata. At the end, you want to pay by card.",
          "goal": "Order for both of you, include Sam's special request, and pay.",
          "turns": [
            {
              "speaker": "Mesero",
              "line": "¡Buenas tardes! ¿Qué les sirvo?",
              "lineEn": "Good afternoon! What can I get you?",
              "options": [
                {
                  "text": "Buenas tardes. Para mí, tres tacos de pastor con todo, por favor.",
                  "verdict": "best",
                  "feedback": "Greeting + para mí + your order + por favor: clear and polite."
                },
                {
                  "text": "Tres de pastor.",
                  "verdict": "ok",
                  "feedback": "He'll understand, but with no greeting and no por favor it sounds curt."
                },
                {
                  "text": "Buenas tardes. Para llevar, por favor.",
                  "verdict": "wrong",
                  "feedback": "You're sitting down to eat, and he asked what you want, not whether it's to go."
                }
              ]
            },
            {
              "speaker": "Mesero",
              "line": "¿Y para el joven?",
              "lineEn": "And for the young man?",
              "options": [
                {
                  "text": "Para él, dos de bistec sin cebolla, por favor.",
                  "verdict": "best",
                  "feedback": "Para él = for him, and sin cebolla is Sam's special request."
                },
                {
                  "text": "Para él, dos de bistec, por favor.",
                  "verdict": "ok",
                  "feedback": "Clear and polite, but you forgot the special request: Sam's tacos will come with onion."
                },
                {
                  "text": "Para mí, dos de bistec con todo.",
                  "verdict": "wrong",
                  "feedback": "Para mí means 'for me', and con todo adds the onion Sam doesn't want."
                }
              ]
            },
            {
              "speaker": "Mesero",
              "line": "Muy bien. ¿Y de tomar?",
              "lineEn": "Very good. And to drink?",
              "options": [
                {
                  "text": "Un agua de horchata y un agua de jamaica, por favor.",
                  "verdict": "best",
                  "feedback": "Both drinks, each with un agua, and por favor."
                },
                {
                  "text": "Dos aguas, por favor.",
                  "verdict": "ok",
                  "feedback": "Polite, but he'll have to ask which flavors."
                },
                {
                  "text": "No, gracias, es todo.",
                  "verdict": "wrong",
                  "feedback": "That says you don't want anything to drink, but you both want aguas."
                }
              ]
            },
            {
              "speaker": "Mesero",
              "line": "¿Algo más?",
              "lineEn": "Anything else?",
              "options": [
                {
                  "text": "Es todo, gracias.",
                  "verdict": "best",
                  "feedback": "The natural way to close your order."
                },
                {
                  "text": "No.",
                  "verdict": "ok",
                  "feedback": "Understood, but a bare no sounds abrupt. Add gracias, or say es todo."
                },
                {
                  "text": "Sí, gracias.",
                  "verdict": "wrong",
                  "feedback": "Sí tells him you do want something else, so he'll wait for more."
                }
              ]
            },
            {
              "speaker": "Mesero",
              "line": "¿Todo bien? ¿Les traigo algo más?",
              "lineEn": "Is everything OK? Can I bring you anything else?",
              "options": [
                {
                  "text": "Todo muy rico, gracias. ¿Nos trae la cuenta, por favor?",
                  "verdict": "best",
                  "feedback": "A compliment and a polite request for the bill: perfect."
                },
                {
                  "text": "La cuenta.",
                  "verdict": "ok",
                  "feedback": "Understood, but curt. ¿Nos trae la cuenta, por favor? sounds friendlier."
                },
                {
                  "text": "¿Qué me recomienda?",
                  "verdict": "wrong",
                  "feedback": "That asks for a recommendation, so he'll suggest more food instead of bringing the bill."
                }
              ]
            },
            {
              "speaker": "Mesero",
              "line": "Aquí está la cuenta. Son doscientos diez pesos.",
              "lineEn": "Here's the bill. It's two hundred and ten pesos.",
              "options": [
                {
                  "text": "Gracias. ¿Aceptan tarjeta?",
                  "verdict": "best",
                  "feedback": "Thank him and ask before you pull out your card."
                },
                {
                  "text": "Tarjeta.",
                  "verdict": "ok",
                  "feedback": "He'll probably get it, but one word sounds abrupt. Ask: ¿Aceptan tarjeta?"
                },
                {
                  "text": "¿Cuánto es?",
                  "verdict": "wrong",
                  "feedback": "He just told you the total. To pay by card, ask ¿Aceptan tarjeta?"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "stage": "aplicacion",
      "title": "Situaciones nuevas",
      "steps": [
        {
          "type": "scenario",
          "title": "Pedido por teléfono",
          "setting": "It's Friday night and you call Taquería El Paisa to order tacos to pick up for you and your roommate. In Mexico people answer the phone with ¿Bueno?",
          "goal": "Order for two people to take away, give your name, and find out how to pay.",
          "turns": [
            {
              "speaker": "Empleado",
              "line": "¿Bueno? Taquería El Paisa, buenas noches.",
              "lineEn": "Hello? Taquería El Paisa, good evening.",
              "options": [
                {
                  "text": "Buenas noches. Quisiera hacer un pedido para llevar.",
                  "verdict": "best",
                  "feedback": "A greeting and exactly what you want: an order (un pedido) to take away."
                },
                {
                  "text": "Hola. Tacos.",
                  "verdict": "ok",
                  "feedback": "He'll work it out, but it's very abrupt and doesn't say it's to take away."
                },
                {
                  "text": "Para aquí, por favor.",
                  "verdict": "wrong",
                  "feedback": "You're on the phone: para aquí means you'll eat at the taquería."
                }
              ]
            },
            {
              "speaker": "Empleado",
              "line": "Claro. ¿Qué le preparamos?",
              "lineEn": "Sure. What can we make for you?",
              "options": [
                {
                  "text": "Para mí, cuatro de pastor con todo, y para mi amiga, tres de bistec sin cebolla.",
                  "verdict": "best",
                  "feedback": "Para mí and para mi amiga (no accent: 'my') make it clear, with a special request."
                },
                {
                  "text": "Siete tacos, por favor.",
                  "verdict": "ok",
                  "feedback": "Polite, but he doesn't know which tacos or how you want them."
                },
                {
                  "text": "¿Nos trae la cuenta, por favor?",
                  "verdict": "wrong",
                  "feedback": "There's no waiter or table on the phone, and you haven't ordered yet."
                }
              ]
            },
            {
              "speaker": "Empleado",
              "line": "¿Algo de tomar?",
              "lineEn": "Anything to drink?",
              "options": [
                {
                  "text": "Sí, un agua de jamaica grande, por favor.",
                  "verdict": "best",
                  "feedback": "Says what you want and the size, politely."
                },
                {
                  "text": "Agua.",
                  "verdict": "ok",
                  "feedback": "He'll have to ask: plain water, or an agua de jamaica or de horchata?"
                },
                {
                  "text": "Sin cebolla, por favor.",
                  "verdict": "wrong",
                  "feedback": "He asked about drinks; there's no onion to take out of a drink."
                }
              ]
            },
            {
              "speaker": "Empleado",
              "line": "Muy bien. ¿A nombre de quién?",
              "lineEn": "Great. What name is it under?",
              "options": [
                {
                  "text": "A nombre de Alex, por favor.",
                  "verdict": "best",
                  "feedback": "Repeats his phrase: a nombre de + your name."
                },
                {
                  "text": "Alex.",
                  "verdict": "ok",
                  "feedback": "That works on the phone, it's just a little short."
                },
                {
                  "text": "Para él.",
                  "verdict": "wrong",
                  "feedback": "He asked for a name for the order, not who the food is for."
                }
              ]
            },
            {
              "speaker": "Empleado",
              "line": "Listo. Son doscientos cuarenta pesos. Queda en veinte minutos.",
              "lineEn": "Done. It's 240 pesos. It'll be ready in twenty minutes.",
              "options": [
                {
                  "text": "Perfecto, gracias. ¿Aceptan tarjeta?",
                  "verdict": "best",
                  "feedback": "Now you know whether to bring cash."
                },
                {
                  "text": "Gracias, adiós.",
                  "verdict": "ok",
                  "feedback": "Polite, but you still don't know if you can pay by card when you get there."
                },
                {
                  "text": "¿Me trae la cuenta, por favor?",
                  "verdict": "wrong",
                  "feedback": "Nobody can bring you a bill over the phone; ask how to pay instead: ¿Aceptan tarjeta?"
                }
              ]
            }
          ]
        },
        {
          "type": "write",
          "prompt": "Write what you say to Doña Lupe, from ordering to paying.",
          "situation": "It's 2 p.m. and you and your coworker Paula go to Fonda Doña Lupe, a small family restaurant. The board says: MENÚ DEL DÍA $95 · Sopa de fideo (noodle soup) o crema de elote (corn soup) · Arroz o frijoles · Guisado (main dish): pollo en mole, chiles rellenos (stuffed peppers) o bistec a la mexicana (steak with tomato, onion and chile) · Agua del día: limón · Postre: gelatina. Paula doesn't eat meat. You don't like very spicy food. Doña Lupe comes over: ¿Qué van a querer?",
          "requirements": [
            "Order a menú del día for you and for Paula (para mí…, para ella…)",
            "Ask one question or make one special request (¿pica?, sin…, ¿qué me recomienda?)",
            "Order the drinks",
            "Ask for the bill or how to pay (¿cuánto es?, ¿aceptan tarjeta?)"
          ],
          "modelAnswers": [
            "Buenas tardes. Para mí, sopa de fideo, arroz y bistec a la mexicana. ¿Pica mucho? Para ella, crema de elote, frijoles y chiles rellenos, por favor. ¿Son de queso? Y dos aguas de limón. (Más tarde) ¿Nos trae la cuenta, por favor? ¿Aceptan tarjeta?",
            "Hola, buenas tardes. Quisiera dos menús del día, por favor. Para mí, crema de elote, arroz y pollo en mole. ¿Qué me recomienda? Para mi compañera, sopa de fideo, frijoles y chiles rellenos de queso, sin carne. ¿Me da también dos aguas de limón? (Más tarde) ¿Cuánto es?"
          ],
          "minWords": 25
        }
      ]
    },
    {
      "stage": "evaluacion",
      "title": "Prueba final",
      "steps": [
        {
          "type": "listen",
          "prompt": "You're about to pay at a new taquería. Listen to the waiter. What's the problem?",
          "audio": "Lo siento, hoy la terminal no funciona. Solo efectivo.",
          "options": [
            "The card machine isn't working today, so it's cash only.",
            "They don't take cash today, only cards.",
            "The bill is wrong and he'll bring a new one.",
            "They've run out of tortillas today."
          ],
          "answer": 0,
          "explanation": "La terminal (card machine) no funciona (isn't working), so solo efectivo: cash only."
        },
        {
          "type": "transform",
          "prompt": "Rewrite this the way you'd say it to a waiter, with para mí… and para mi amigo…",
          "source": "Yo quiero tres tacos de pastor y mi amigo quiere una quesadilla.",
          "answers": [
            "Para mí, tres tacos de pastor, y para mi amigo, una quesadilla.",
            "Para mí, tres tacos de pastor, y para mi amigo, una quesadilla, por favor.",
            "Para mí, tres de pastor, y para mi amigo, una quesadilla.",
            "Para mí, tres de pastor, y para mi amigo, una quesadilla, por favor.",
            "Para mi amigo, una quesadilla, y para mí, tres tacos de pastor.",
            "Para mi amigo, una quesadilla, y para mí, tres de pastor.",
            "Para mi amigo, una quesadilla, y para mí, tres tacos de pastor, por favor.",
            "Para mi amigo, una quesadilla, y para mí, tres de pastor, por favor."
          ],
          "explanation": "Para + person introduces each part of a shared order: para mí (me, with accent) and para mi amigo (my friend, no accent)."
        },
        {
          "type": "build",
          "prompt": "The waitress asks what your friend wants to drink. Say: And for her, a hibiscus water without ice. (ice = hielo)",
          "answer": "Y para ella, un agua de jamaica sin hielo.",
          "distractors": [
            "mí",
            "con",
            "él"
          ],
          "explanation": "Para ella = for her; un agua (agua takes un, like el agua); sin hielo = without ice."
        },
        {
          "type": "transform",
          "prompt": "This sounds too blunt for a waiter you don't know. Rewrite it as a polite question.",
          "source": "Dame la cuenta.",
          "answers": [
            "¿Me trae la cuenta, por favor?",
            "¿Me trae la cuenta?",
            "¿Nos trae la cuenta, por favor?",
            "¿Nos trae la cuenta?",
            "¿Me da la cuenta, por favor?",
            "¿Me da la cuenta?"
          ],
          "explanation": "Dame is a direct command, fine with friends but curt with a waiter. ¿Me trae…? or ¿Me da…? + por favor is the polite request."
        },
        {
          "type": "fill",
          "prompt": "The waiter asks ¿Algo más? You're done and want to know the total.",
          "sentence": "Es todo, gracias. ¿Cuánto ___?",
          "answers": [
            "es"
          ],
          "translation": "That's all, thanks. How much is it?",
          "explanation": "¿Cuánto es? asks for the total: the quickest way to pay at a stand."
        }
      ]
    }
  ]
};
