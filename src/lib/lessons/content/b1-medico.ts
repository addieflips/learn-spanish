// Lesson "En el médico" (B1). Generated from validated lesson data; edit with care.
import type { Lesson } from "../types";

export const b1_medico: Lesson = {
  "slug": "b1-medico",
  "unit": "b1-contar",
  "title": "En el médico",
  "english": "At the doctor",
  "level": "B1",
  "kind": "situacion",
  "minutes": 24,
  "objective": "Al terminar podrás describir tus síntomas y desde cuándo los tienes, entender las indicaciones de un médico o farmacéutico y avisar por escrito que estás enfermo.",
  "canDo": [
    "Puedo decir qué me duele y qué síntomas tengo (me duele la garganta, tengo fiebre, estoy mareado).",
    "Puedo decir desde cuándo tengo un síntoma con desde hace y desde.",
    "Puedo entender indicaciones como tómese una pastilla cada ocho horas o tiene que descansar.",
    "Puedo escribirle a mi jefe que estoy enfermo y no voy a ir a trabajar."
  ],
  "prerequisites": [
    "a2-ayer"
  ],
  "newConcepts": [
    "me duele / me duelen + artículo",
    "tengo fiebre, tos, gripa",
    "estoy / me siento mareado",
    "desde hace + tiempo, ¿desde cuándo?",
    "tiene que / debe + infinitivo",
    "mandatos de usted: tómese, descanse, no coma",
    "receta, pastillas, jarabe, cada ocho horas"
  ],
  "connections": "You use the preterite from ¿Qué hiciste ayer? to say when symptoms started (empezó el lunes) and the present with desde hace to say they continue. The usted commands you learn to recognise here come back when you study the subjunctive in B2, since they share the same forms.",
  "sections": [
    {
      "stage": "presentacion",
      "title": "¿Qué le pasa?",
      "steps": [
        {
          "type": "vocab",
          "title": "Síntomas",
          "intro": "What you'll need to explain how you feel.",
          "items": [
            {
              "es": "Me duele la cabeza.",
              "en": "I have a headache.",
              "say": "meh DWEH-leh lah kah-BEH-sah"
            },
            {
              "es": "Me duele la garganta.",
              "en": "I have a sore throat.",
              "say": "meh DWEH-leh lah gahr-GAHN-tah"
            },
            {
              "es": "Me duele el estómago.",
              "en": "I have a stomachache.",
              "say": "meh DWEH-leh ehl ehs-TOH-mah-goh"
            },
            {
              "es": "Me duele la espalda.",
              "en": "My back hurts.",
              "say": "meh DWEH-leh lah ehs-PAHL-dah"
            },
            {
              "es": "Me duelen los oídos.",
              "en": "My ears hurt.",
              "say": "meh DWEH-lehn lohs oh-EE-dohs",
              "note": "Oído is the inner ear (hearing); oreja is the outer ear. Earache = me duele el oído."
            },
            {
              "es": "Tengo fiebre.",
              "en": "I have a fever.",
              "say": "TEHN-goh FYEH-breh"
            },
            {
              "es": "Tengo tos.",
              "en": "I have a cough.",
              "say": "TEHN-goh TOHS"
            },
            {
              "es": "Tengo gripa.",
              "en": "I have a cold / the flu.",
              "say": "TEHN-goh GREE-pah",
              "note": "Gripa is the Mexican word; in Spain it's gripe. 'Tengo un frío' does NOT mean 'I have a cold'."
            },
            {
              "es": "Tengo náuseas.",
              "en": "I feel nauseous.",
              "say": "TEHN-goh NOW-seh-ahs"
            },
            {
              "es": "Estoy mareado / mareada.",
              "en": "I feel dizzy.",
              "say": "ehs-TOY mah-reh-AH-doh",
              "note": "The adjective agrees with you: a woman says mareada."
            },
            {
              "es": "Me siento mal.",
              "en": "I feel sick / I don't feel well.",
              "say": "meh SYEHN-toh MAHL"
            }
          ]
        },
        {
          "type": "explain",
          "title": "How to describe what's wrong",
          "body": [
            "Doler works like gustar: the body part is the subject. One thing → me duele; more than one → me duelen. Me duele la cabeza. Me duelen los pies. For other people: te duele, le duele (él, ella, usted).",
            "Use the article, not a possessive, with body parts: Me duele la espalda, not 'me duele mi espalda'. The me already says whose back it is.",
            "Use tener + noun for many symptoms (tengo fiebre, tos, gripa, náuseas) and estar or sentirse + adjective for how you feel (estoy mareada, me siento cansado). Never 'estoy fiebre'.",
            "To say how long: present tense + desde hace + amount of time (Tengo tos desde hace tres días), or desde + a point in time (desde ayer, desde el lunes). The doctor asks ¿Desde cuándo…? For the moment it began, use the preterite: Empezó el lunes."
          ],
          "table": {
            "caption": "Saying what's wrong",
            "headers": [
              "You mean…",
              "En español",
              "Ojo"
            ],
            "rows": [
              [
                "My head hurts.",
                "Me duele la cabeza.",
                "one thing → duele"
              ],
              [
                "My feet hurt.",
                "Me duelen los pies.",
                "plural → duelen"
              ],
              [
                "Her back hurts.",
                "Le duele la espalda.",
                "le = a ella / a él / a usted"
              ],
              [
                "I have a fever.",
                "Tengo fiebre.",
                "tener, not estar"
              ],
              [
                "I feel dizzy.",
                "Me siento mareado / mareada.",
                "adjective agrees with you"
              ],
              [
                "…for three days (and still)",
                "…desde hace tres días",
                "verb in the present"
              ]
            ]
          },
          "examples": [
            {
              "es": "Me duele el estómago desde ayer.",
              "en": "My stomach has hurt since yesterday."
            },
            {
              "es": "Tengo fiebre desde hace dos días.",
              "en": "I've had a fever for two days."
            },
            {
              "es": "La tos empezó el sábado.",
              "en": "The cough started on Saturday."
            }
          ],
          "tip": "English says 'I have had… for', but Spanish uses the present: tengo… desde hace."
        },
        {
          "type": "dialogue",
          "title": "En el consultorio",
          "context": "Alex has felt sick for a few days and goes to see a doctor. The doctor uses usted.",
          "lines": [
            {
              "speaker": "Doctora",
              "es": "Buenas tardes. Pase, siéntese. ¿Qué le pasa?",
              "en": "Good afternoon. Come in, sit down. What's wrong?"
            },
            {
              "speaker": "Alex",
              "es": "Buenas tardes, doctora. Me siento muy mal. Me duele mucho la garganta y tengo tos.",
              "en": "Good afternoon, doctor. I feel really sick. My throat hurts a lot and I have a cough."
            },
            {
              "speaker": "Doctora",
              "es": "¿Desde cuándo tiene esos síntomas?",
              "en": "Since when have you had those symptoms?"
            },
            {
              "speaker": "Alex",
              "es": "Desde hace tres días. Y anoche empecé a tener fiebre.",
              "en": "For three days. And last night I started to get a fever."
            },
            {
              "speaker": "Doctora",
              "es": "A ver… Sí, tiene la garganta muy inflamada. ¿Le duele la cabeza también?",
              "en": "Let's see… Yes, your throat is very swollen. Does your head hurt too?"
            },
            {
              "speaker": "Alex",
              "es": "Sí, un poco. Y me duelen los oídos.",
              "en": "Yes, a little. And my ears hurt."
            },
            {
              "speaker": "Doctora",
              "es": "Es una infección de garganta. Le voy a dar una receta. Tómese estas pastillas cada ocho horas, después de comer, durante siete días.",
              "en": "It's a throat infection. I'm going to give you a prescription. Take these pills every eight hours, after meals, for seven days."
            },
            {
              "speaker": "Doctora",
              "es": "Además, tiene que tomar muchos líquidos y debe guardar reposo dos días. No coma nada muy frío ni picante.",
              "en": "Also, you have to drink lots of fluids and you should stay in bed for two days. Don't eat anything very cold or spicy."
            },
            {
              "speaker": "Alex",
              "es": "Muy bien. ¿Me puede dar un justificante para el trabajo?",
              "en": "OK. Can you give me a doctor's note for work?"
            },
            {
              "speaker": "Doctora",
              "es": "Sí, claro. Y si la fiebre no baja en tres días, regrese, por favor.",
              "en": "Yes, of course. And if the fever doesn't go down in three days, please come back."
            }
          ]
        },
        {
          "type": "explain",
          "title": "Understanding the doctor's advice",
          "body": [
            "Doctors and pharmacists give advice with tiene que + infinitive (you have to) and debe + infinitive (you should / must): Tiene que tomar muchos líquidos. Debe descansar.",
            "They also use usted commands. You don't need to produce them yet, but you must understand them. They look like the present with the 'other' vowel: tomar → tome, descansar → descanse, comer → coma, beber → beba. Some come from the yo form: hacer (hago) → haga.",
            "Pronouns attach to the end, so a written accent appears: tómese (take it for yourself), siéntese, acuéstese. Negative commands put no in front: No coma picante. No maneje.",
            "Listen carefully to frequency and timing: cada ocho horas (every eight hours = three times a day), dos veces al día, en ayunas (on an empty stomach), después de comer, durante cinco días."
          ],
          "table": {
            "caption": "Instructions you'll hear",
            "headers": [
              "Indicación",
              "Significa",
              "Infinitivo"
            ],
            "rows": [
              [
                "Tómese una pastilla.",
                "Take a pill.",
                "tomar(se)"
              ],
              [
                "Descanse.",
                "Rest.",
                "descansar"
              ],
              [
                "No coma picante.",
                "Don't eat spicy food.",
                "comer"
              ],
              [
                "Regrese en una semana.",
                "Come back in a week.",
                "regresar"
              ],
              [
                "Haga ejercicio ligero.",
                "Do some light exercise.",
                "hacer"
              ]
            ]
          }
        },
        {
          "type": "vocab",
          "title": "Consultorio y farmacia",
          "items": [
            {
              "es": "el consultorio",
              "en": "the doctor's office",
              "say": "ehl kohn-sool-TOH-ryoh"
            },
            {
              "es": "la receta",
              "en": "the prescription",
              "say": "lah reh-SEH-tah",
              "note": "Also means 'recipe'. Some medicines need one: ¿Necesito receta?"
            },
            {
              "es": "las pastillas",
              "en": "pills, tablets",
              "say": "lahs pahs-TEE-yahs"
            },
            {
              "es": "el jarabe",
              "en": "cough syrup / liquid medicine",
              "say": "ehl hah-RAH-beh"
            },
            {
              "es": "una cucharada",
              "en": "a spoonful",
              "say": "OO-nah koo-chah-RAH-dah"
            },
            {
              "es": "cada ocho horas",
              "en": "every eight hours",
              "say": "KAH-dah OH-choh OH-rahs"
            },
            {
              "es": "en ayunas",
              "en": "on an empty stomach",
              "say": "ehn ah-YOO-nahs"
            },
            {
              "es": "guardar reposo",
              "en": "to stay in bed, rest",
              "say": "gwahr-DAHR reh-POH-soh"
            },
            {
              "es": "el justificante (médico)",
              "en": "doctor's note for work or school",
              "say": "ehl hoos-tee-fee-KAHN-teh"
            },
            {
              "es": "Que se mejore.",
              "en": "Get well soon. (usted)",
              "say": "keh seh meh-HOH-reh",
              "note": "What the pharmacist says as you leave. Answer: Gracias."
            }
          ]
        }
      ]
    },
    {
      "stage": "practica",
      "title": "Practica con apoyo",
      "steps": [
        {
          "type": "fill",
          "prompt": "Completa con duele o duelen.",
          "sentence": "Caminé todo el día por Chapultepec y ahora me ___ los pies.",
          "answers": [
            "duelen"
          ],
          "translation": "I walked all day around Chapultepec and now my feet hurt.",
          "explanation": "Los pies is plural, and with doler the body part is the subject, so the verb is plural: duelen."
        },
        {
          "type": "fill",
          "prompt": "Completa la respuesta al doctor.",
          "sentence": "—¿Desde cuándo tiene tos? —Tengo tos desde ___ una semana.",
          "answers": [
            "hace"
          ],
          "translation": "—Since when have you had a cough? —I've had a cough for a week.",
          "explanation": "With an amount of time (una semana), use desde hace + the present: tengo tos desde hace una semana."
        },
        {
          "type": "fix",
          "prompt": "Corrige el error.",
          "sentence": "Me duele mi cabeza desde hace dos días.",
          "answers": [
            "Me duele la cabeza desde hace dos días."
          ],
          "explanation": "With body parts Spanish uses the article, not the possessive: me already shows it's your head, so la cabeza."
        },
        {
          "type": "transform",
          "prompt": "Contesta '¿Desde cuándo?' con el presente y 'desde hace'.",
          "source": "Empecé a tener fiebre hace dos días.",
          "answers": [
            "Tengo fiebre desde hace dos días."
          ],
          "hint": "The fever continues now → present.",
          "explanation": "The preterite (empecé… hace dos días) tells when it began; to say it's still going on, use the present + desde hace: tengo fiebre desde hace dos días."
        },
        {
          "type": "choose",
          "prompt": "La doctora le dice: 'No coma picante y descanse.' ¿Qué le está diciendo?",
          "options": [
            "Don't eat spicy food, and rest.",
            "She didn't eat spicy food and she rested.",
            "You don't eat spicy food and you rest.",
            "She isn't eating spicy food because she's resting."
          ],
          "answer": 0,
          "explanation": "Coma and descanse are usted commands: the present with the 'other' vowel (come → coma, descansa → descanse). She's telling you what to do."
        },
        {
          "type": "build",
          "prompt": "Arma la frase: 'My back has been hurting since Monday.'",
          "answer": "Me duele la espalda desde el lunes.",
          "distractors": [
            "duelen",
            "mi",
            "hace"
          ],
          "explanation": "One body part → duele; the article la, not mi; and desde + a point in time (el lunes), not desde hace."
        },
        {
          "type": "fill",
          "prompt": "Completa el consejo de la doctora.",
          "sentence": "Usted ___ que tomar muchos líquidos y descansar.",
          "answers": [
            "tiene"
          ],
          "translation": "You have to drink lots of fluids and rest.",
          "explanation": "Tener que + infinitive expresses obligation; with usted it's tiene que."
        }
      ]
    },
    {
      "stage": "juego",
      "title": "Descifra la receta",
      "steps": [
        {
          "type": "listen",
          "prompt": "Escucha la indicación del médico. ¿Qué tienes que hacer?",
          "audio": "Tómese una pastilla cada ocho horas, después de comer, durante cinco días.",
          "options": [
            "One pill a day, before meals, for eight days.",
            "One pill three times a day, after meals, for five days.",
            "Eight pills a day, after meals, for five days.",
            "One pill every eight days, for five weeks."
          ],
          "answer": 1,
          "explanation": "Cada ocho horas means every eight hours, so three times a day; después de comer is after meals; durante cinco días is for five days."
        },
        {
          "type": "match",
          "prompt": "Del consultorio a la casa: une cada indicación con lo que tienes que hacer.",
          "pairs": [
            {
              "left": "Guarde reposo dos días.",
              "right": "Stay home in bed for two days."
            },
            {
              "left": "Tómese el jarabe en ayunas.",
              "right": "Take the syrup before eating anything in the morning."
            },
            {
              "left": "No coma irritantes.",
              "right": "Avoid spicy, greasy or acidic food."
            },
            {
              "left": "Regrese si la fiebre no baja.",
              "right": "Come back if your temperature stays high."
            },
            {
              "left": "Tiene que hacerse unos análisis.",
              "right": "You need to get some lab tests done."
            },
            {
              "left": "Debe tomar muchos líquidos.",
              "right": "Drink plenty of fluids."
            }
          ],
          "explanation": "Guarde, tómese, no coma and regrese are usted commands; tiene que and debe + infinitive express obligation and advice. Irritantes is what Mexican doctors call spicy, greasy or acidic food."
        },
        {
          "type": "fix",
          "prompt": "El traductor automático: tu app tradujo 'My stomach hurts and I have a cold' palabra por palabra. Corrige la frase.",
          "sentence": "Mi estómago duele y tengo un frío.",
          "answers": [
            "Me duele el estómago y tengo gripa.",
            "Me duele el estómago y tengo un resfriado.",
            "Me duele el estómago y estoy resfriado.",
            "Me duele el estómago y estoy resfriada."
          ],
          "explanation": "Pain uses me duele + article (me duele el estómago), and 'a cold' is gripa in Mexico (or resfriado); tengo frío only means 'I feel cold'."
        }
      ]
    },
    {
      "stage": "aplicacion",
      "title": "En la farmacia y en el trabajo",
      "steps": [
        {
          "type": "scenario",
          "title": "En la farmacia",
          "setting": "You have a cold and a sore throat, but you don't want to go to the doctor. You go into a pharmacy near your house.",
          "goal": "Explain your symptoms, understand the instructions and pay.",
          "turns": [
            {
              "speaker": "Farmacéutica",
              "line": "Buenas tardes, ¿qué se le ofrece?",
              "lineEn": "Good afternoon, how can I help you?",
              "options": [
                {
                  "text": "Buenas tardes. Tengo gripa y me duele mucho la garganta. ¿Qué me recomienda?",
                  "verdict": "best",
                  "feedback": "You greet, describe your symptoms clearly and ask for a recommendation politely."
                },
                {
                  "text": "Quiero medicina.",
                  "verdict": "ok",
                  "feedback": "Understandable, but abrupt and vague: she doesn't know what's wrong."
                },
                {
                  "text": "Soy enfermo de la garganta.",
                  "verdict": "wrong",
                  "feedback": "Soy enfermo sounds like you're a chronically ill person; a temporary state uses estar or tener: tengo gripa, estoy enfermo."
                }
              ]
            },
            {
              "speaker": "Farmacéutica",
              "line": "¿Desde cuándo tiene los síntomas?",
              "lineEn": "How long have you had the symptoms?",
              "options": [
                {
                  "text": "Desde hace dos días. Empezó con tos y ayer tuve un poco de fiebre.",
                  "verdict": "best",
                  "feedback": "Desde hace answers ¿desde cuándo?, and the preterite (empezó, tuve) tells when things happened."
                },
                {
                  "text": "Dos días.",
                  "verdict": "ok",
                  "feedback": "She understands, but a full answer helps her choose the right medicine."
                },
                {
                  "text": "Hace dos días que no tengo síntomas.",
                  "verdict": "wrong",
                  "feedback": "That means you've had NO symptoms for two days, the opposite of what you mean."
                }
              ]
            },
            {
              "speaker": "Farmacéutica",
              "line": "Le doy este jarabe para la tos. Tómese una cucharada cada ocho horas.",
              "lineEn": "I'll give you this cough syrup. Take a spoonful every eight hours.",
              "options": [
                {
                  "text": "Perfecto. Entonces, tres veces al día. ¿Antes o después de comer?",
                  "verdict": "best",
                  "feedback": "You show you understood (every eight hours = three times a day) and ask a useful follow-up question."
                },
                {
                  "text": "Ok, gracias.",
                  "verdict": "ok",
                  "feedback": "Fine, but you didn't check the instructions."
                },
                {
                  "text": "¿Ocho cucharadas cada hora?",
                  "verdict": "wrong",
                  "feedback": "You misunderstood: it's one spoonful (una cucharada) every eight hours (cada ocho horas)."
                }
              ]
            },
            {
              "speaker": "Farmacéutica",
              "line": "También le recomiendo estas pastillas para la garganta. No necesitan receta.",
              "lineEn": "I also recommend these throat lozenges. They don't need a prescription.",
              "options": [
                {
                  "text": "Muy bien, me las llevo. ¿Cuánto es todo?",
                  "verdict": "best",
                  "feedback": "Natural: me las llevo (I'll take them) and you ask the total."
                },
                {
                  "text": "Sí, pastillas.",
                  "verdict": "ok",
                  "feedback": "Understandable, but very minimal."
                },
                {
                  "text": "Pero no tengo la receta.",
                  "verdict": "wrong",
                  "feedback": "She just said they don't need a prescription (no necesitan receta)."
                }
              ]
            },
            {
              "speaker": "Farmacéutica",
              "line": "Son ciento ochenta y cinco pesos. Y si en tres días no se siente mejor, tiene que ir al médico.",
              "lineEn": "That's 185 pesos. And if you don't feel better in three days, you have to go to the doctor.",
              "options": [
                {
                  "text": "Entendido. Si no me siento mejor, voy al médico. Muchas gracias.",
                  "verdict": "best",
                  "feedback": "You pay attention to the condition (si en tres días no…) and confirm the advice."
                },
                {
                  "text": "Sí, sí.",
                  "verdict": "ok",
                  "feedback": "Polite enough, but it doesn't show you understood the advice."
                },
                {
                  "text": "¿Tengo que ir al médico ahora?",
                  "verdict": "wrong",
                  "feedback": "She said only if you don't feel better in three days, not now."
                }
              ]
            }
          ]
        },
        {
          "type": "write",
          "prompt": "Escribe un mensaje a tu jefe o jefa.",
          "situation": "You went to the doctor yesterday and you're still sick this morning. Write a message to your boss saying you won't come in today.",
          "requirements": [
            "Say what symptoms you have (me duele… / tengo…)",
            "Say since when (desde hace… / desde…)",
            "Say what the doctor told you to do (me dijo que tengo que… / debo…)",
            "Say you won't come in and offer something (the doctor's note, answering urgent messages…)"
          ],
          "modelAnswers": [
            "Buenos días, licenciada Torres. Le escribo para avisarle que hoy no voy a poder ir a la oficina. Tengo fiebre y me duele mucho la garganta desde hace dos días. Ayer fui al médico y me dijo que tengo que guardar reposo hasta el jueves. Le mando el justificante por correo. Si necesita algo urgente, puedo contestar mensajes. Gracias por su comprensión.",
            "Hola, Memo. Perdón por avisar tan tarde, pero hoy no voy a ir a trabajar. Me siento muy mal: tengo gripa y tos, y me duele todo el cuerpo desde el domingo. La doctora me dijo que debo descansar y tomar muchos líquidos. Ya le pasé mis pendientes a Karla. Mañana te aviso cómo sigo. ¡Gracias!"
          ],
          "minWords": 35
        }
      ]
    },
    {
      "stage": "evaluacion",
      "title": "Demuestra lo que sabes",
      "steps": [
        {
          "type": "fill",
          "prompt": "Completa con la forma correcta de doler.",
          "sentence": "A mi hijo le ___ los dientes desde ayer.",
          "answers": [
            "duelen"
          ],
          "translation": "My son's teeth have been hurting since yesterday.",
          "explanation": "Los dientes is plural, so the verb is duelen; le refers to mi hijo."
        },
        {
          "type": "transform",
          "prompt": "Di lo mismo con 'desde hace'.",
          "source": "Hace tres días que me duele el oído.",
          "answers": [
            "Me duele el oído desde hace tres días."
          ],
          "explanation": "Hace + time + que + present and present + desde hace + time mean the same: the pain started three days ago and continues."
        },
        {
          "type": "fix",
          "prompt": "Corrige los errores.",
          "sentence": "Mi hija está fiebre y le duelen el estómago.",
          "answers": [
            "Mi hija tiene fiebre y le duele el estómago."
          ],
          "explanation": "Fever uses tener (tiene fiebre), and el estómago is singular, so le duele."
        },
        {
          "type": "listen",
          "prompt": "Escucha la indicación. ¿Qué tienes que hacer?",
          "audio": "Tómese una cucharada de jarabe dos veces al día, en la mañana y en la noche, y no maneje.",
          "options": [
            "One spoonful twice a day, morning and night, and don't drive.",
            "Two spoonfuls in the morning, and don't drink.",
            "One spoonful every two hours, and don't drive at night.",
            "One spoonful only at night, and you can drive."
          ],
          "answer": 0,
          "explanation": "Una cucharada = one spoonful, dos veces al día = twice a day (en la mañana y en la noche), and no maneje is a negative usted command: don't drive."
        },
        {
          "type": "build",
          "prompt": "Arma la frase: 'I have the flu and my whole body aches.'",
          "answer": "Tengo gripa y me duele todo el cuerpo.",
          "distractors": [
            "duelen",
            "Estoy",
            "mi"
          ],
          "explanation": "Gripa goes with tener, and todo el cuerpo is singular with an article, so me duele todo el cuerpo."
        },
        {
          "type": "transform",
          "prompt": "Convierte la indicación en un consejo con 'tiene que'.",
          "source": "Tómese la pastilla antes de dormir.",
          "answers": [
            "Tiene que tomarse la pastilla antes de dormir.",
            "Tiene que tomar la pastilla antes de dormir."
          ],
          "explanation": "Tómese is the usted command of tomarse; with tiene que you use the infinitive: tiene que tomarse (or tomar) la pastilla."
        }
      ]
    }
  ]
};
