# Sobremesa project status

What has been fixed, what was tested, what is still incomplete, and what
needs Addie's decision. Each area of work has its own section; add new
sections rather than rewriting someone else's.

---

## C2 master curriculum (December 7, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_C2.md` details C2 lesson by lesson, the way
the C1 master curriculum did C1. Documentation only: no code, database,
screens or design changed.

### What it contains

- 10 units (U80–U89, numbering continues from C1) in the two Tarjeta 04
  courses, **42 lessons**, each with the 14 fields:
  - C2.1 «Estilo y registro», Units 80–84, 19 lessons (legal, administrative
    and youth/internet registers, plain-language rewriting; future
    subjunctive and literary tenses for recognition, *-ra / -se*, G100–G102;
    rhetorical devices, G103; one text for three audiences, the *crónica*,
    a style-revision workshop; mediation between registers and between
    Spanish and English, written interpreting; course check U84.L03);
  - C2.2 «Variación y cultura profunda», Units 85–89, 23 lessons (the
    regional varieties of Mexico and the Indigenous languages; Spain, the
    Caribbean, River Plate, Andes, Central America and US Spanish, all for
    recognition, never marked wrong; prestige, stigma, loanwords and
    Spanglish; historical and cultural references, film and music, political
    satire without taking sides; final project split into three lessons;
    course check U88.L05; C2 level check U89.L04).
- Cross-cutting sections as in C1, plus **C2 rubrics** (§10.3, M3): C1's
  E–H at C2 level and two new ones (I mediation, J style and rhetoric).

### Decisions (recommendations applied, CC2-1 to CC2-16)

Two lessons added (the final project split into three); C2.2 gets a course
check; no English notes in explanations (English only as mediation
material); comprehension answers always in Spanish; open objectives show
«Logrado por reglas · pendiente de revisión» until global marking is
validated (Tarjeta 04 §8.N); long-answer limit rises to 8,000 characters
with U83.L02; listening to accents waits for reviewed audio and is never
shown as achieved; real films, songs and books are named, never reproduced;
satire is about bureaucracy in general, with no parties or real people.
Full list in §15.2.

### Still to do

The lessons themselves (one PR per unit), listening parts (wait for audio,
and C2.2 needs voices from each variety), the ◐ rubric points (wait for the
tutor), and the specialist reviews in §15.1. Tarjeta 04 calls the Mexican
dialectology review of Unit 85 mandatory: like earlier [V] content, the
lessons go live marked for review, and that review is still owed.

---

## C1 lessons: Unit 79, Comprobación de nivel C1 (December 4, 2026)

`src/lib/curriculum/units/unit-79.ts` has 4 lessons (U79.L01–L04), from Unidad 79 of the C1 curriculum. No new concepts. With it, **all of C1 (Units 65–79) is built**.

- **L01 Lectura y escucha auténticas (RI):** an ironic column («Esta junta pudo ser un correo», about 560 words) and a conversation among three friends with sayings and an indirect refusal, read until there is reviewed audio. Five open questions on position, tone and implicit meaning, and a 40–90 word summary of the column.
- **L02 Ensayo (RI):** rubric E in full as a checklist, and a 500–700 word essay (same checks as Unit 75; the essay builder is now exported from `unit-75.ts`).
- **L03 Conversación con registro cambiante (ES):** Carmen Ortega's farewell dinner: *usted* to *tú* (`tu-usted`), stepping out of a double-meaning joke with humour (CU5: recognised, never produced), a firm but friendly limit (`rechazo-seco`), condolence without advice (`pesame-consejo`), and a toast with a saying.
- **L04 Comprobación de nivel C1:** `C1_LEVEL_CHECK` in `level-check.ts`, first in `LEVEL_CHECKS_BY_LEVEL` so Progreso shows it first. Reading 5 (a short essay on telework and the city and a story fragment; answers in Spanish only, CC1-4), writing 5 (precision, two mood items, a cleft and a 400–600 word essay; 4 of 5), written interaction 2 (declining the boss's request, giving a friend bad news; 2 of 2). Listening waits for reviewed audio and speaking is practice (M6), so both are listed as pending. Spaced one day, never locked; C2 is recommended in the skills achieved (CU3).

Journal prompt: J.U79. Still open for C1: the recommended readings by Mexican authors [P], the audio for the listening parts, the tutor's judgement on rubric points marked «pendiente de revisión», and the review weighting by the learner's field (CC1-12).

Tested: grading tests for every lesson, the C1 level check content tests, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 78, Lenguaje académico y especializado, and the C1.3 course check (December 4, 2026)

`src/lib/curriculum/units/unit-78.ts` has 4 lessons (U78.L01–L04), from Unidad 78 of the C1 curriculum. New concept: G98 (absolute constructions, the perfect infinitive, impersonal academic forms). The field (health, education, business) is context, not a professional track (CU4). All studies and surveys are invented.

- **L01 Rasgos del registro académico (CO):** a summary of Hana's study (about 330 words; the curriculum suggested 800, shortened to keep the lesson within 16 minutes), three practice picks, two open questions, five transformations (`absoluta-concordancia`, `infinitivo-compuesto-forma`, `absoluta-ausente`), a colloquial sentence into academic register (`academico-coloquial`) and three sentences on the learner's own project.
- **L02 Vocabulario académico y de tu campo (PE):** the common academic words and four per field; *abordar* vs the calque *dirigir* (`colocacion-calco`); ten gaps without a word bank; a problem of the learner's field in 80–130 words. Giving more review weight to the learner's own field («mi mundo», CC1-12) is not built yet: all three fields are practised.
- **L03 Informe (ES):** Lucía's report for «Ruedas Libres» on a bike lane as the model, and the learner's own report of 400–600 words (rubric H): objective, method, results, conclusions, recommendations; two impersonal forms, two nominalisations, an absolute construction or perfect infinitive, a cited source, *se recomienda*, no *tú*, no colloquial words, nothing copied from Lucía's method and results. Objectivity in the results is «pendiente de revisión».
- **L04 Comprobación del curso C1.3:** `C1_3_COURSE_CHECK` in `level-check.ts`. Reading 5 (a study on teenage reading in Toluca and a literary fragment: thesis, data, limitation, implicit meaning, narrator), reinforced with Unit 77. Writing 6 (punctuation, three rewrites into academic register, one nominalisation, and a 300–400 word report from survey data), 5 of 6 to pass, reinforced with Unit 78. Spaced one day, never locked.

The report check uses its own *no tú* rule: b2's `NO_TU` reads *estas* (the demonstrative in *estas medidas*) as *estás*. Vocabulary: sixteen new reviewed entries (*abordar un tema, dar cuenta de, en la medida en que, se observa que, conviene destacar, tras haber revisado, una vez revisados los datos, conclusión, limitación, evaluación, rentabilidad, indicador, encuestado, se recomienda, el objetivo de este informe es…, metodología*); the rest were already cards. Journal prompt: J.U78.

Tested: grading tests for every lesson, the C1.3 course check content tests, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 77, Leer literatura (December 4, 2026)

`src/lib/curriculum/units/unit-77.ts` has 4 lessons (U77.L01–L04), from Unidad 77 of the C1 curriculum. Every text is an original written for Sobremesa (CC1-11): the story «La llave del 4» (about 1,000 words, a vecindad in Puebla, open ending), three fragments with different narrators, the review «Las bugambilias» in the invented magazine *Tinta de Jacaranda*, and «El último camión» (about 570 words) for the check. Open questions on open endings accept any reading the text supports.

- **L01 Leer un cuento (CO):** a glossary in the explanation (the curriculum's tap-to-gloss isn't built yet), the story, ordering five moments, two practice picks, five open questions (LG) and three sentences on what the story is really about (`moraleja`).
- **L02 Narrador y voz (CO):** a child with humour, an ironic chronicler, a man remembering his father; free indirect style (`indirecto-libre`), narrator vs author (`autor-narrador`, `narrador-tiempo`); how each tone shows, with an example; two ironic sentences rewritten neutrally (`tono-ironico`). Reading aloud is practice (M6).
- **L03 Reseña crítica (ES):** classifying the parts of the model review, not giving the ending away (`final-contado`), and a 300–450 word review (rubric H): a term of analysis, two valuations, a reason, a recommendation, no six words copied from the story (`resena-resumen`). The 40% summary limit is «pendiente de revisión».
- **L04 Comprobación de la Unidad 77:** five open questions on «El último camión», narrator and tone with an example, and a valuation paragraph. Spaced one day after the unit, never locked.

Vocabulary: twenty-two new reviewed entries, including *el narrador, la voz, el punto de vista, la trama, el desenlace, el lector, irónico, nostálgico, cercano, distante, lo más logrado es…, resulta convincente, recomendable, a lo largo de, el estilo indirecto libre, el final abierto* and the vecindad words (*la vecindad, el zaguán, el tendedero, el giro, empolvado, entornar*) [V]. *Personaje, nostalgia, azotea, remitente, reseña, cuento, tono* and *llave* were already cards. Journal prompt: J.U77. Still open: a list of recommended readings by Mexican authors (no fragments) [P].

Tested: grading tests for every lesson, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 76, Exponer (December 4, 2026)

`src/lib/curriculum/units/unit-76.ts` has 4 lessons (U76.L01–L04), from Unidad 76 of the C1 curriculum. New concept: F37 (prosody of formal speech). Until the voice check is validated (M6), the talk is prepared and checked in writing, and reading it aloud is practice, so F37 stays «práctica».

- **L01 Estructura de una exposición (CO):** Hana's invented seminar talk on walking in central Puebla, read until there is audio. Three practice items on the signals (`transicion-cierre`), three open questions, and the learner's own opening (`partes-sin-anunciar`).
- **L02 Prosodia del discurso (SL):** the learner marks a script with / and // and puts one to three stressed words in capitals.
  - These activities are case-sensitive, and punctuation counts.
  - Tags: `lectura-de-corrido`, `enfasis-exceso`.
- **L03 Exposición (ES):** a 500–700 word script (rubric G, written part), checked for:
  - the opening with topic and parts;
  - three transitions;
  - an emphasis;
  - a closing with thanks.

  Then three audience questions: rephrase and answer, a figure you don't have (`dato-inventado` catches any invented number), and a doubt to acknowledge and answer (`respuesta-seca`).
- **L04 Comprobación de la Unidad 76:** a recycling project for the neighbours: four signals to complete, an outline with opening and closing, and two questions from the audience. It is spaced one day after the unit and never locked.

The "C1 model answers" test now respects case-sensitive and punctuation activities. Vocabulary: fifteen new reviewed entries, including *la exposición oral*, *los avances*, *la diapositiva*, *el público*, *la ronda de preguntas*, *hoy les voy a hablar de*, *paso ahora a*, *esto me lleva a*, *lo que quiero que se lleven es*, *les agradezco su atención*, *es una muy buena pregunta*, *se lo hago llegar*, *si entiendo bien* and *el énfasis*. *Quedo a sus órdenes* [V] was already a card. Journal prompt: J.U76.

Tested: grading tests for every lesson, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 75, El ensayo (December 4, 2026)

`src/lib/curriculum/units/unit-75.ts` has 6 lessons (U75.L01–L06), from Unidad 75 of the C1 curriculum, and opens course C1.3. New essay checks are in `c1.ts`: `THESIS`, `ADDITION`, `EXAMPLE`, `OBJECTION`, `REFUTE`, `CONCLUDE`, `ESSAY_PARTS`, `NO_MARKER_WITHOUT_COMMA`, `REVISION_VERB` and `LONG_TEXT`.
- `ESSAY_PARTS` asks for a thesis, an addition, an example, an objection answered after it, and a conclusion. That gives five or six different markers by construction, without a huge pattern.
- `LONG_TEXT` lets essays use parentheses and dashes.

- **L01 Anatomía de un ensayo (CO):** a 750-word model essay by an invented urbanist about the invented city of Santa María (L-6). It has three practice items on its parts and five open questions (thesis, arguments, objection and rebuttal, consequence, and "is the objection her view?"), then the thesis in the learner's own words.
- **L02 Tesis, argumentos, contraargumentos (GR):** markers by function. There are four practice items and five gaps (`marcador-funcion`), two objections with their rebuttals (`refutacion-ausente`), and the outline of the learner's own essay.
- **L03 Borrador (ES):** the 600–800 word essay, written as a Journal task, so the draft lands in the Journal for L05. It is checked against rubric E's verifiable points (`essay()` in the unit).
- **L04 Puntuar un texto largo (GR):** F39, and punctuation counts here (`keepPunctuation`).
  - Two paragraphs to punctuate, six sentences to correct, and the first paragraph of the learner's draft punctuated again.
  - Tags: `coma-sujeto-verbo`, `marcador-sin-coma`, `punto-y-coma-ausente`, `tilde-interrogativo`.
  - The grader strips quotation marks, so « » and “ ” are taught but not checked.
- **L05 Revisión guiada (RI):** four revision passes. The learner finds the problems in Hana's short draft, fixes its punctuation and rewrites its conclusion, then writes the final version (a Journal task) with a note naming at least three changes.
- **L06 Comprobación de la Unidad 75:** a paragraph to punctuate, three questions on a short column about school hours, and a 500–700 word essay on fast food in schools. It is spaced one day after the unit and never locked.

Limits to know:
- A Journal entry holds at most 5,000 characters, enough for about 800 words. The draft and final version stay at 5,000, not the 6,000 of CC1-7.
- L05 can't compare the final version with the learner's own draft. Only the note of changes is checked; the revision itself is «pendiente de revisión».
- The "C1 model answers" test now also removes the noCopyFrom guard that keeps long models from being copied.

Vocabulary: sixteen new reviewed entries: *el contraargumento*, *la refutación*, *objetar*, *ahora bien*, *en suma*, *se podría objetar que*, *hay quien sostiene que*, *basta pensar en*, *por todo lo anterior*, *por otra parte*, *la coma*, *el punto y coma*, *los dos puntos*, *el inciso*, *las comillas* and *la banqueta* [V]. Journal prompt: J.U75.

Tested: grading tests for every lesson, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 74, Temas delicados, and the C1.2 course check (December 4, 2026)

`src/lib/curriculum/units/unit-74.ts` has 4 lessons (U74.L01–L04), from Unidad 74 of the C1 curriculum. The unit is taught as communication, never as a position. No text takes a political or religious side, and no check looks at the learner's opinions. Velorio and novenario are presented as customs, without assuming the learner's beliefs.

- **L01 Eufemismos (PE):** euphemisms for death, illness, money, age, work and the body. There are three practice items, eight rewrites, and a message to a friend who lost their job.
  - `eufemismo-ausente` catches blunt words such as *se murió*, *viejo* or *te corrieron*.
  - `eufemismo-exceso` names wording that is too flowery.
- **L02 Dar el pésame y malas noticias (PE):** fixed condolence phrases, plus short condolences to a friend (*tú*) and to the boss (*usted*). The learner then gives bad news to a client: prepare, say it clearly, offer something.
  - `pesame-consejo` catches advice to someone grieving (*no llores, tienes que ser fuerte*).
  - `pesame-creencia` catches *ya está en un lugar mejor*.
  - `mala-noticia-rodeo` catches news buried in a detour.
- **L03 Una conversación difícil (ES, scenario):** the sobremesa at Toño's birthday. A tío asks who you'll vote for and insists, a cousin's mother is ill, and Toño asks for a loan in front of everyone.
  - `postura-politica` catches a vote, party or candidate in the answer.
  - `rechazo-seco` catches humiliating Toño in front of everyone.
- **L04 Comprobación del curso C1.2:** `C1_2_COURSE_CHECK` in `level-check.ts`, with two parts, each «Logrado» at 80 %.
  - **Lectura (5 items):** an office conversation with an indirect telling-off, irony, a cut saying, *ahí vemos*, and a pun. Answers can be in Spanish or English.
  - **Escritura (9 items):** four messages to soften, two pairs of euphemisms, a short condolence, and the same delicate message in two registers (refusing a cousin a loan; telling the boss you can't pay for the trip).
  - The lesson is spaced one day after U74.L03 and never locked.

Also changed:
- P19's name now covers condolences as well as congratulations, which is how the curriculum uses it.
- `NO_TU` now also catches *tú* with an accent. It used to miss *¿Y tú?*.

Vocabulary: eighteen new reviewed entries, including *fallecer*, *estar delicado de salud*, *andar corto de dinero*, *una persona mayor*, *la tercera edad*, *un recorte de personal*, *quedarse sin trabajo*, *mi más sentido pésame*, *te acompaño en tu dolor*, *el velorio*, *el novenario*, *es un tema complicado*, *prefiero no hablar de eso* and *luego lo platicamos*. Journal prompt: J.U74.

Tested: grading tests for every lesson, the C1.2 course check tests, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 73, Cambiar de registro (December 4, 2026)

`src/lib/curriculum/units/unit-73.ts` has 4 lessons (U73.L01–L04), from Unidad 73 of the C1 curriculum. Concepts: P18 (register) and P15 (formal writing). The shared register checks (`SOFT`, `NO_UD`, `NO_COLLOQ`) now live in `c1.ts`, and Unit 70 imports them from there.

- **L01 Escalera de registros (PE):** five steps, from intimate to ceremonial. The learner puts the steps in order, does two practice items, and then raises and lowers requests, greetings and goodbyes by one step.
  - `registro-salto` catches a jump of two steps.
  - `registro-mezclado` catches *usted* mixed with *porfa*.
- **L02 El correo al jefe y el mensaje al compañero (ES):** the same facts are written twice: an 80–140 word formal email to the boss, then a WhatsApp message to a colleague. The facts must survive the change, and the email must stay free of *tú* and colloquial words.
- **L03 Una comida con la familia de tu pareja (CO, scenario):** *usted* with the parents until they offer *tú*, *tú* with the siblings, praise for the food, an offer to help, a kind "no" to a second helping, and a dodge of a question about salary. Tags: `tuteo-prematuro`, `rechazo-seco`, `pregunta-indiscreta`. Turns are written until the scenario partner exists (CC1-9).
  - Keeping *usted* after *háblame de tú* is accepted, with a note that it sounds distant, per CC1-16.
- **L04 Comprobación de la Unidad 73:** fresh situations at every step of the ladder, plus the same news written for a boss and for a friend. It is spaced one day after the unit and never locked.

Vocabulary: seven new reviewed entries: *¿sería tan amable de…?*, *le ruego que…*, *consuegro*, *¿le ayudo en algo?*, *ya no puedo más*, *tutear* and *registro lingüístico*. *¿De veras?* was already a card and is linked. Journal prompt: J.U73.

Grader fixes found while checking every C1 model answer against its own rule:
- *Se oye* (the verb *oír*) was read as the *tú* word *oye*, so *la música se oye fuerte* was marked as *tú*. This is fixed in `NO_TU` (b2.ts) and in the two B1 checks with the same list (Units 39 and 47).
- An ellipsis typed as one character (…), which phones and Macs often insert, broke every free-writing answer. It is now read as three dots.
- Five C1 models were adjusted so they meet their own rule. These are in U66.L01, U69.L01, U69.L04, U70.L02, U70.L07 and U72.L03.
- A new test checks that every model from Unit 65 on passes its own pattern.
- The same check on earlier units flags 35 more activities (A1–B2). Some may be intended. They are listed for a separate pass and were not changed here: U13.L11.a06, U16.L05.a10, U17.L02.a11, U18.L04.a04, U23.L08.a04, U23.L08.a08, U24.L07.a13, U25.L02.a11, U25.L03.a09, U30.L05.a07, U32.L05.a10, U32.L06.a03, U33.L04.a03, U34.L05.a08, U35.L05.a07, U36.L02.a10, U36.L04.a14, U37.L06.a03, U41.L01.a09, U41.L05.a08, U48.L03.a03, U51.L03.a04, U51.L04.a04, U52.L01.a12, U53.L04.a06, U53.L05.a15, U54.L04.a03, U55.L03.a03, U56.L03.a03, U57.L04.a03, U59.L05.a12, U61.L01.a08, U62.L03.a14, U62.L07.a04, U63.L05.a15.

Tested: grading tests for every lesson, the model-answer test, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 72, Refranes y expresiones (December 4, 2026)

`src/lib/curriculum/units/unit-72.ts` has 5 lessons (U72.L01–L05), from Unidad 72 of the C1 curriculum. There is no new grammar code: each activity's concept is the catalogue sense of the saying or idiom it practises.

- **L01 Refranes (PE):** ten common sayings, learned as blocks. Three situation items (practice), three guided completions with a hint, six completions without help, one explanation in the learner's own words with an example, and a story from the learner's life that ends with a saying.
  - Close variants (*más vale tarde que jamás*, *ciento volando*) are accepted with a note (`refran-alterado`).
  - English images (*no se le mira la boca*) are marked wrong (`refran-literal`).
- **L02 Expresiones con el cuerpo y la comida (PE):** twelve idioms, with the Mexican ones marked [V]. Three meaning items (practice), six gaps, four rewrites, and a bad day told to a friend with three idioms.
  - `expresion-alterada` catches *me cayó el diez*.
- **L03 En contexto (CO):** an invented Sunday *sobremesa* at doña Chayo's, where the family uses half-sayings about Diego leaving the bank to open a café. There is also a short advice text from the invented magazine *Vida Diaria*. Three practice items, five open questions, and a plain summary that must use no sayings or idioms.
- **L04 Usarlos bien (ES):** when a saying fits and when it doesn't (`refran-contexto`, `expresion-registro`). The learner replies to four friends' messages, then writes 80–120 words of advice with one saying and one idiom, three at most in total.
- **L05 Comprobación de la Unidad 72:** four sayings, four idioms in context, two explanations, and a reply to a colleague with a fitting saying. It is spaced one day after the unit and never locked.

Vocabulary: eight new reviewed entries: *refrán*, *frase hecha*, *hablar hasta por los codos*, *estar como agua para chocolate*, *importar un comino*, *dar atole con el dedo*, *ponerse rojo como un jitomate* and *la mera mera*. The ten sayings and the other idioms were already cards. Journal prompt: J.U72. Tested: grading tests for every lesson, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 71, Humor y doble sentido (December 4, 2026)

`src/lib/curriculum/units/unit-71.ts`, 4 lessons (U71.L01–L04), from Unidad 71 of the C1 curriculum. New concepts: P16 (humour and double meanings) and P20 (swearing and taboo, for awareness only).

- **L01 Juegos de palabras (CO):** three mechanisms: two meanings, a similar sound, and a set phrase taken literally. The learner matches three jokes to their mechanism (practice), explains four clean jokes in their own words, and explains why a joke from their own language wouldn't translate.
- **L02 El albur: qué es y cómo evitarlo (CO) [V]:** a respectful description with no albur written anywhere. It covers how to notice one and how to get out of it (*yo ahí no me meto*), plus the softened forms *¡no manches!, ¡híjole!, ¡chin!* (P20). The learner gets four situations (practice), three open questions, and writes a light way out.
- **L03 Humor en series y redes (CO):** an invented sitcom scene (*Vecindad*, a residents' meeting about the building's colour) and five invented neighbourhood posts about water, gas, *ahorita*, the rubbish truck and the pothole. There are three practice items and four open questions, and the learner writes a clean post of their own.
- **L04 Comprobación de la Unidad 71:** three new jokes to explain, a family lunch with an always-late uncle, and what to do when a new colleague starts an albur. It is spaced one day after the unit and never locked.

**CU5 and CC1-10:** every answer the learner writes in this unit is checked to contain no swear words and none of the common double-meaning trigger words. Those words appear only in the code's filter and are never shown to the learner. No activity asks for an albur.

Vocabulary: eleven new reviewed entries:
- *juego de palabras*, *doble sentido*, *contar un chiste*, *¡qué malo!*
- *albur*, *alburear* (both recognition only), *grosería*, *¡chin!*
- *meme*, *¡ya merito!*, *yo ahí no me meto*

The journal prompt is J.U71. Tested: grading tests for every lesson, including the clean-answer checks, typecheck, and the lesson e2e on phone and desktop. **Needs review by a specialist in Mexican humour and pragmatics before release [V].**

---

## C1 lessons: Unit 70, Decirlo sin decirlo (December 4, 2026)

`src/lib/curriculum/units/unit-70.ts`, 7 lessons (U70.L01–L07), from Unidad 70 of the C1 curriculum. This is the first unit of course C1.2, *Lo implícito*. New concepts: G94 (hedging and softening) and P17 (implicature and irony).

- **L01 Análisis de una conversación (CO):** an invented office script where Iván never asks directly, Lucía says a soft no, and the boss is ironic. Learners mark four lines as literal or indirect (practice), answer four open questions, and write what each person meant in one direct sentence.
- **L02 Estrategias de atenuación (GR):** the politeness ladder (ordering, practice) and three guided softenings. Then six softenings for different people, checked for the right *tú* or *usted*. After that, a softened criticism to a boss and a request to doña Chayo about her music.
  - New tags: `imperativo-desnudo` (a bare command), `atenuacion-registro` (*¿cómo ves si…?* or *tantito* with a client), `atenuacion-exceso` (five or more softeners in one answer) and `medio-concordancia` (*media cara*).
- **L03 Rechazar una invitación aquí y allá (CO) [V]:** Toño's carne asada, with a direct no from Rafa (from Madrid) and a Mexican soft no from Lucía. Three "where is this typical" items (practice), three open questions and a Mexican-style refusal to a boss. Neither variety is presented as more polite.
- **L04 Reescribir en tres registros (ES):** register pairs (*checar/revisar, chamba/trabajo, ahorita/en este momento*), an informal message rewritten for a director, and three 40–80-word versions of one message, checked with rubric F's countable points.
  - Rubric F checks: the same data in all three, *tú* or *usted* kept throughout, two softeners in versions 2 and 3, and no colloquial words in the formal one.
  - Tags: `registro-mezclado` (the existing tag, reused), `registro-coloquial-formal` and `registro-frio`.
- **L05 Tres situaciones (ES):** three scenes with an obstacle (the neighbour's boxes, a colleague's weak presentation, the boss asking for Saturday). Each turn is checked for register, a softener, and a reason or an alternative. The turns are written until the scenario partner exists (CC1-9).
- **L06 Una columna irónica (CO):** an invented column called *Elogio del bache*. Three irony items (practice), four open questions and a direct complaint of 40–80 words, with no irony and no six words copied from the column.
- **L07 Comprobación de la Unidad 70:** four indirect or ironic lines (a family lunch and the neighbours' group chat), six softenings, and one message in two registers. It is spaced one day after the unit and never locked.

Vocabulary: fourteen new reviewed entries:
- *medio* (softener), *quería ver si…*, *habría que…*, *ahí vemos*, *a ver si llego*, *para la próxima sin falta*, *madrugar*, *checar*
- *ironía*, *indirecta*, *bache*, *obra pública*, *asfalto*, *elogio*

The rest were already cards. The journal prompt is J.U70. Tested: grading tests for every lesson, typecheck, and the lesson e2e on phone and desktop. Still to come: intonation for irony (F36) arrives with reviewed audio.

---

## C1 lessons: Unit 69, Lo que importa es… and the C1.1 course check (December 4, 2026)

`src/lib/curriculum/units/unit-69.ts`, 4 lessons (U69.L01–L04), from Unidad 69 of the C1 curriculum. New concepts G95 (cleft sentences) and G96 (word order and focus).

- **L01 Fue ella quien…, lo que pasa es que… (GR):** clefts for a person, a thing, a place, a time and a reason; four corrections with a cleft, three sentences with *lo que más… es*, and a calm reply in a work chat. *Fue en Puebla que* and *es por eso que* are accepted with a note (`hendida-relativo`, CC1-16); *lo que necesitamos tiempo* (`lo-que-sin-ser`) and a tense mismatch (`hendida-tiempo`) are marked wrong.
- **L02 Orden y foco (GR):** known first, new last; a fronted object takes its pronoun (`anteposicion-sin-pronombre` for *las llaves dejé*); subject after the verb for news; *a mí* for contrast; a building notice rewritten, and a water-cut notice of the learner's own.
- **L03 Un discurso público (CO):** an invented mayor's speech opening a neighbourhood library, as a script with intonation cues until its audio is reviewed; the central message (not the thanks), open questions, and a two-sentence summary with a cleft and no six words copied.
- **L04 Comprobación del curso C1.1:** `C1_1_COURSE_CHECK` in level-check.ts. Reading 5 (an invented column on returning to the office, 4 of 5 to pass) and writing 9 (three collocation and precision items, three mood items, two focus items and a 250–350-word response checked with rubric A's countable points, 8 of 9). Spaced one day, never locked, no multiple choice. The doc's longer check (6 + 4 + 3 items) was trimmed to fit the 16-activity limit per lesson.

New helper in `units/c1.ts`: `CLEFT` (a cleft with *ser* + relative, or *lo que … es*). A bare *que* only counts after a place, time or reason, and *es decir* and *no es que* are not counted as clefts. `REFORM` and `NOMINAL` moved from unit-68 into c1.ts. Vocabulary: six new reviewed entries (*lo que importa es, inaugurar, acervo, agradecimiento, patronato, sala de lectura*). Journal prompt J.U69. Tested: grading tests for every lesson and the response essay, the C1.1 course-check parts and pass marks, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 68, Decirlo con otras palabras (December 4, 2026)

`src/lib/curriculum/units/unit-68.ts`, 4 lessons (U68.L01–L04), from Unidad 68 of the C1 curriculum. New concepts G93 (reformulating) and G92 (nominal style).

- **L01 O sea, es decir, en otras palabras (PE):** clarifying, correcting yourself and summing up; three formal sentences explained to a friend, and a building rule explained to doña Chayo with two reformulations. *O sea* in a formal text is accepted with a note (`o-sea-muletilla`), never marked wrong.
- **L02 Nominalizar (GR):** nouns from verbs and adjectives (`nominal-sufijo` for *la decidición, el aumentación*), verbal ↔ nominal rewrites, a headline as a sentence, and three nominal headlines for the learner's neighbourhood.
- **L03 Resumen de un artículo (ES):** an invented ~600-word article on a pedestrian street and a local study; picking the main idea, two open questions, and a 120–180-word summary checked with rubric D's countable points (three key ideas, the author cited, a reformulator, two nominalisations, no opinion, no six words in a row from the article).
- **L04 Comprobación de la Unidad 68:** six nouns, three reformulators, an invented note on rooftop gardens, and an 80–120-word summary. Spaced one day, never locked.

Vocabulary: twelve new reviewed entries (*dicho de otro modo, en pocas palabras, reducción, cierre, apertura, mejora, deterioro, propuesta, movilidad, afluencia, comerciante, revertir*); the rest were cards. Journal prompt J.U68. Tested: grading tests for every lesson, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 67, Concordancia de tiempos (December 4, 2026)

`src/lib/curriculum/units/unit-67.ts`, 4 lessons (U67.L01–L04), from Unidad 67 of the C1 curriculum. New concept G91 (tense agreement across a long text).

- **L01 Correlación completa (GR):** a past reference point: before (*había* + participle), at the same time (imperfect), after (*vendría, iba a*), wishes and fears back then (*temía que llegara, esperaba que hubiera guardado*), what's still true in the present; a paragraph moved to the past and a short story of something that didn't happen.
- **L02 Narrar y citar (RI):** Hana's invented first meeting with her thesis supervisor (open questions), reporting verbs with their mood (*advertir* + indicative or subjunctive, *rogar, quejarse de que, reconocer*), a six-turn dialogue told as a story with five different reporting verbs, and the learner's own conversation (120–180 words, four verbs).
- **L03 Un relato largo (ES):** the six-step skeleton (ordered) and a 400–600-word story checked with rubric E's countable points: three past perfects, two futures of the past, two past subjunctives in quotes or wishes, three reporting verbs, no future after *dijo que*.
- **L04 Comprobación de la Unidad 67:** a blackout told in the past, ten forms, and a job interview told as a story. Spaced one day, never locked.

**Longer answers (CC1-7):** a type activity can now set `maxChars` (with `long`), up to 6,000 characters; the default for long answers stays 3,000. The grader (`textLimit` in grade.ts), the server's response check (6,000 at most), the public lesson and the text box all use it. U67.L03 is the first to use it. *Temía que llegue* and the other present-subjunctive correlations are accepted with a note in conversation-like gaps (CC1-16); the transformation tasks ask for the written model. New helpers in `units/c1.ts`: `PLUPERF`, `FUT_PAST`, `NO_SAY_FUTURE`, `CITE` (reporting verbs for `distinctN`), and `looseKey`, so open-question keys can use character classes safely.

Vocabulary: five new reviewed entries (*comentar, posgrado, seminario, bibliografía, director de tesis*); the reporting verbs and *maestría, tesis* were cards. Journal prompt J.U67. Tested: grading tests for every lesson (including the 6,000 and 3,000 limits), typecheck, and the lesson e2e on phone and desktop (the story box's limit).

---

## C1 lessons: Unit 66, El subjuntivo que cambia el sentido (December 4, 2026)

`src/lib/curriculum/units/unit-66.ts`, 5 lessons (U66.L01–L05), from Unidad 66 of the C1 curriculum. New concept G90 (the subjunctive as a system: mood that changes the meaning). New helpers in `units/c1.ts`: `moodSubj` / `moodSubjN` / `noMoodInd` (a subjunctive, present or past, after a conjunction or a verb + *que*, with a subject allowed), `CONCESSIVE`, `NO_CONCESSIVE_FUTURE`, `REQUEST_PAST` and `NO_REQUEST_PAST_IND`.

- **L01 Aunque es, aunque sea (GR):** a fact you tell (indicative) or something that doesn't count (subjunctive), *aunque fuera* for a hypothesis, *por más que, por mucho que, aun cuando*; explaining the difference (Spanish or English) and answering a friend's three excuses.
- **L02 Dice que viene, dice que vengas (GR):** reporting or asking (*decir, insistir en*), sensing or regretting (*sentir*), realising or accepting (*comprender, entender*); a pair of the learner's own, and telling a colleague what a doctor said in a meeting (two facts, two requests in the past subjunctive).
- **L03 El hecho de que, no es que (GR):** *no es que* + subjunctive with *sino que*, *el hecho de que, que* as subject, *no significa que, no porque*; three misunderstandings and a message to a friend. *El hecho de que* + indicative is accepted with a note (CC1-16).
- **L04 Textos de opinión (CO):** an invented column on homework by a retired teacher; open questions on what she defends, grants, rejects with *no es que* and proposes; her position in two sentences.
- **L05 Comprobación de la Unidad 66:** interleaved forms, reported messages, an invented letter to the editor, and a reply to an aunt in the family group. Spaced one day, never locked.

Vocabulary: eight new reviewed entries (*por más que, por mucho que, aun cuando, el hecho de que, no porque, a costa de, rezago, autonomía*); the rest were cards. Known limit: the generic subjunctive check can take *la* + a noun ending in *-a* for a clitic and a verb (*dice que la junta…*), as in B2; the tests use unambiguous negatives. Journal prompt J.U66. Tested: grading tests for every lesson, typecheck, and the lesson e2e on phone and desktop.

---

## C1 lessons: Unit 65, Palabras casi iguales (December 4, 2026)

`src/lib/curriculum/units/unit-65.ts`, 5 lessons (U65.L01–L05), from Unidad 65 of the C1 curriculum, the first C1 unit (course C1.1). The Mastery level is now the only one "In preparation" on Tu camino. New shared helpers for the C1 units in `units/c1.ts`: `interpret` (open interpretation questions, up to 600 characters, Spanish or English, CC1-4), `keeps` (facts a rewrite must keep, CC1-6), `avoids`, `stem`, the restricted `COLLOCATIONS` and `NO_CALQUE`, and `RUBRIC_NOTE_C1`.

- **L01 Mirar, ver, observar, contemplar (PE):** intention and attention (*ver, mirar, observar, contemplar, fijarse en*), saying (*afirmar, sostener / insinuar*), asking (*pedir, rogar, exigir*) and reacting (*molestarse, enojarse, indignarse*); register (*¿Viste el partido?*, not *contemplaste*); a description of the learner's street with no *ver* or *decir*.
- **L02 Cometer un error, tomar una decisión (PE):** restricted collocations, with the English calques (*hacer un error / una decisión / medidas*) tagged `colocacion-calco`; a story of a decision with three different collocations.
- **L03 Connotación (CO):** two invented reviews of the same invented restaurant with the same facts and opposite judgements (*económico / barato, firme / terco, tradicional / anticuado*); interpretation questions; a positive rewrite that keeps the price. *Codo* and *metiche* are recognition only.
- **L04 Reescribir con precisión (ES):** a three-pass checklist, four sentence rewrites, and Iván's email rewritten for his boss (120–250 words): the five facts kept, three collocations, no calques, no *cosa*, *usted* throughout.
- **L05 Comprobación de la Unidad 65:** interleaved forms, a theatre review, and a neighbours' notice rewritten with its four facts. Spaced one day, never locked.

Vocabulary: every activity's concept is a catalogue sense, so the unit's words are linked at C1 (Tarjeta 06). Eleven new reviewed entries in `new-entries.ts` (*indignarse, tomar medidas, dar un giro, poner en duda, poner en marcha, llevar a cabo, fracaso rotundo, económico, anticuado, ambicioso, metiche*); the rest were already cards. The C1 rubric's overall judgement is «pendiente de revisión». Journal prompt J.U65. Tested: grading tests for every lesson, typecheck, the unit suite, and the lesson and navigation e2e.

---

## C1 master curriculum (December 3, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_C1.md` details C1 lesson by lesson, the way
the B2 master curriculum did B2. Documentation only: no code, database,
screens or design changed.

### What it contains

- 15 units (U65–U79, numbering continues from B2) in the three Tarjeta 04
  courses, **68 lessons**, each with the 14 fields:
  - C1.1 «Matiz y precisión», Units 65–69, 22 lessons (near-synonyms,
    collocations and connotation; the subjunctive changing meaning, G90;
    full sequence of tenses, G91; reformulating and nominalising, G92–G93;
    cleft sentences and focus, G95–G96; course check U69.L04);
  - C1.2 «Lo implícito», Units 70–74, 24 lessons (irony and indirect
    politeness, hedging G94; humour and double meaning, with *albur* and
    swearing for recognition only (CU5); sayings and idioms; register
    shifts and *tú/usted* with in-laws; euphemisms, condolences and
    delicate topics; course check U74.L04);
  - C1.3 «Textos y discursos», Units 75–79, 22 lessons (the 600–800-word
    essay with academic punctuation and guided revision; a structured
    presentation prepared in writing, speaking as practice (M6); reading
    original short stories, narrator and voice, critical review; academic
    register, G98; course check U78.L04; C1 level check U79.L04).
- Cross-cutting sections as in B2, plus **C1 rubrics** (§10.3, M3): B2's
  rubrics A–D at C1 level and four new ones (E essay and long story, F
  pragmatic appropriateness and register, G presentation, H review and
  report). ✔ indicators are rule-checked; ◐ show «pendiente de revisión».

### Decisions (recommendations applied, CC1-1 to CC1-16)

Two lessons added to Tarjeta 04 (a Unit 70 check; academic punctuation
U75.L04); the long-answer limit rises from 3,000 to 6,000 characters with
the first lesson that needs it (U67.L03); scenarios run as rule-checked open
turns until the AI scenario partner exists; literature uses original texts
only (no copyrighted extracts); the field-vocabulary lesson teaches common
academic words plus three fields, with review favouring the learner's «mi
mundo» area; no new grammar codes. Full list in §15.2.

### Still to do

The lessons themselves (one PR per unit), the C1 course checks and level
check in code, listening parts (wait for reviewed audio), the ◐ rubric
points (wait for the tutor), and the specialist reviews in §15.1.

---

## B2 lessons: Unit 64, Comprobación de nivel B2 (December 3, 2026)

`src/lib/curriculum/units/unit-64.ts`, 4 lessons (U64.L01–L04), from Unidad 64 of the B2 curriculum. No new concepts: this unit puts all of B2 together. With it, B2 (Units 48–64) is complete.

- **L01 Un tema de debate (RI):** short-term rentals in the invented barrio de San Juan: a column for regulating them and an interview with the owner of an invented hostel; who says what, where they agree, a two-sentence synthesis with a contrast marker.
- **L02 Texto argumentativo (RI):** rubric A as a checklist, a commented model checked with four questions (do not count), then a 250–350-word argumentative text: a position, four markers, a concession, a conclusion, three different B2 structures with their mood, and no six words in a row copied from the texts.
- **L03 Negociación sin guion (ES):** Lucía rents the invented Salón Los Arcos (*usted*), with notes on her goal, minimum and concessions; turning down, a counter-offer with a condition, a concession with a question, the close (rubric C). The doc's two branches (CB2-16) are played one after the other: price first, then "someone else wants the date". A scenario partner that reacts to the learner's own words comes later.
- **L04 Comprobación de nivel B2:** `B2_LEVEL_CHECK` in level-check.ts, now first in `LEVEL_CHECKS_BY_LEVEL`. Reading 5 (a column on working from home and the city, a park's rules: 4 of 5), writing 5 (four interleaved forms and an argumentative text: 4 of 5), written interaction 4 (a complaint email to an invented airline and three chat turns: 4 of 4). Listening (the radio debate) and speaking stay pending, as at B1.

Rubrics A–C are applied by their rule-checkable points; the overall judgement, and paragraphing (the grader joins lines), are «pendiente de revisión». The argument and copy-check patterns are now shared in `b2.ts` (`ARG_MARK`, `CONCEDE`, `STANCE`, `ARG_CLOSE`, `distinctN`, `noCopyFrom`), used by Units 53, 62 and 64. Journal prompt J.U64. Tested: grading tests for every lesson, the level-check parts, and the lesson e2e.

---

## B2 lessons: Unit 63, El español en el mundo, and the B2.3 course check (December 3, 2026)

`src/lib/curriculum/units/unit-63.ts`, 5 lessons (U63.L01–L05), from Unidad 63 of the B2 curriculum. Recognition only (G104 and F35, new concepts): the learner always answers in Mexican Spanish, and, as CB2-11 says, a *vosotros* or *vos* form in the learner's own answer is never marked wrong. Only the "rewrite it in Mexican Spanish" tasks ask for the Mexican forms, because converting is the task.

- **L01 Vosotros (GR):** Rafa's chat from Madrid: *venís → vienen, os → los, ¡venid! → ¡vengan!*; rewriting it in Mexican Spanish and replying with *ustedes*.
- **L02 Vos (GR):** Vale's chat from Rosario: *tenés, sos, mirá, avisame*; rewriting it with *tú* and replying.
- **L03 Cómo suena (SL):** the distinción of central and northern Spain, the aspirated *s* (Caribbean, coasts, Veracruz), *ll/y* like *sh*, Yucatán's Mayan features; explaining "grathias" to a friend. The listening part waits for reviewed audio (CB2-15); multiple choice here never counts.
- **L04 Coche, carro, auto (PE):** *móvil, ordenador, piso, zumo, pileta, colectivo* and their Mexican words (cards from the "local, ojo" deck), two messages rewritten, three Mexican words explained to Rafa.
- **L05 Comprobación del curso B2.3:** an invented press release about a light-rail line and a reader from Spain (reading 4), nine interleaved forms of the course and a 180–250-word formal email (writing 10). `B2_3_COURSE_CHECK` in level-check.ts, «Logrado / Todavía no» per part at 80 %; the email's overall judgement is «pendiente de revisión».

Journal prompt J.U63. Tested: grading tests for every lesson, the course-check parts, and the lesson e2e.

---

## B2 lessons: Unit 62, Noticias y televisión (December 3, 2026)

`src/lib/curriculum/units/unit-62.ts`, 8 lessons (U62.L01–L08), from Unidad 62 of the B2 curriculum.

- **L01 Lo que, lo cual (GR):** commenting on a whole idea (G84, new concept), *que* alone changes the meaning (`lo-cual-que`), *el cual* needs a noun (`cual-sin-lo`).
- **L02 Cuyo, en el que, con quien (GR):** the preposition goes before the relative (`relativo-sin-preposicion`), *cuyo* agrees with what is owned (`cuyo-concordancia`); spoken *la señora que su hijo…* is labelled as everyday speech (`cuyo-que-su`), five definitions, a short paragraph.
- **L03 Pensar en, depender de (GR):** verbs with a fixed preposition (G86, new concept); English prepositions (*depender en, soñar de*) are caught (`preposicion-ingles`); *me di cuenta que* labelled as spoken Mexican usage.
- **L04 Llevo dos años estudiando (GR):** aspect periphrases (G87, new concept): *llevar*, *seguir* + gerund or *sin* + infinitive (`seguir-infinitivo`, `llevar-sin-gerundio`), *ir* and *andar* + gerund [V].
- **L05 El noticiero (CO):** the invented programme «Hoy en la ciudad», transcript-only until audio exists; questions on what, where and who says what.
- **L06 Columna de opinión (CO):** an invented column in «La Voz de Santa María»: thesis, arguments, concession, tone.
- **L07 Comentar la noticia (PE):** a summary and comment of 200–300 words that cites the source twice and uses the unit's structures; it may not copy six words in a row from the news text.
- **L08 Comprobación:** a new news story: reading questions, gaps, a 60–100-word summary in the learner's own words.

Journal prompt J.U62. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 61, Estimado señor (December 3, 2026)

`src/lib/curriculum/units/unit-61.ts`, 6 lessons (U61.L01–L06), from Unidad 61 of the B2 curriculum.

- **L01 Fórmulas del correo formal (PE):** the Mexican formal email (P15, new concept): five parts, greeting with a colon (`saludo-coma`), register (*solicitar, informar, enviar, resolver*; `registro-mezclado`), three rewrites, greeting–reason–closing for three situations, an 80–120-word email asking about a course.
- **L02 Tildes y puntuación (PE):** a six-point checklist; corrections where accent marks, capitals and punctuation count (`tilde-formal`, `mayuscula-mes`, `coma-sujeto-verbo`, `diacritica`), two dictations, a self-check (does not count).
- **L03 La queja (CO):** two complaint letters about the same damaged sofa from the invented *Muebles Ocotlán*, one vague and angry, one clear; six reading questions; Iván's request rewritten formally.
- **L04 Reclamar sin pelear (ES):** scenario «Atención a clientes» with the invented *Aerolíneas del Bajío* (*usted*): data, facts, a polite request with *para que*, escalating, the agreement; then a 150–220-word complaint email (rule-checkable points, B2 rubric note). No shouting or insults (`queja-tono` checks).
- **L05 Negociar (ES):** scenario «El vale»: turning down store credit, a counter-proposal with a condition, a concession, an explicit agreement.
- **L06 Comprobación:** an invented gym's reply to a double charge, two formal corrections, a 150–200-word reply with a counter-proposal.

P13 (complaints and negotiation) and P15 added to the concepts. Profeco is named only as the consumer office one can turn to. Learner paragraphs may now include `$` and `%` (*$650*). Journal prompt J.U61. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 60, Se dice (December 2, 2026)

`src/lib/curriculum/units/unit-60.ts`, 5 lessons (U60.L01–L05), from Unidad 60 of the B2 curriculum.

- **L01 Se vende, se venden (GR):** the passive *se* with agreement (G82, new concept): correcting signs, eight signs and instructions (`se-concordancia`; *se vende casas* on real signs is explained without mocking it), *se buscan meseros* vs *se busca a* (`se-con-persona`, recognition), a recipe with four *se*, a shop notice.
- **L02 Se dice que, se cree que (GR):** the impersonal *se* (`se-impersonal-plural`, `se-espera-indicativo`); five generalisations about your city, the metro rules for a tourist.
- **L03 Fue construido (GR):** the passive with *ser* for recognition only (G83, new concept): who did it in three headlines, five headlines rewritten in the active or with *se* (checked by pattern, so any natural rewrite counts), a plaque on an invented building.
- **L04 Instrucciones y normas (CO):** the rules of the invented Condominio Jacarandas (silence hours, pets, rubbish, roof garden [V], party room, sanctions): classifying norms and five concrete cases; three rules for your own home.
- **L05 Comprobación:** library rules, eight *se* gaps, two passive headlines, the steps of a process with four *se*.

Grading never counts *se cocina dos horas* or *se hierve 20 minutos* as a disagreement (time words are excluded). Journal prompt J.U60. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 59, Me dijo que (December 2, 2026)

`src/lib/curriculum/units/unit-59.ts`, 5 lessons (U59.L01–L05), from Unidad 59 of the B2 curriculum. Opens course B2.3.

- **L01 Dijo que vendría (GR):** reported speech in the past (G81, new concept): tenses, persons and references move back; eight transformations (`indirecto-sin-cambio`, `indirecto-persona`, `indirecto-referencia`; keeping the tense for what is still true is accepted with a note), three things people said this week, and Iván's phone call told to Lucía.
- **L02 Me preguntó si (GR):** questions (*si*, accented question words, `pregunta-indirecta-tilde`; *me preguntó que si…* accepted with a note [V]) and requests (*que* + *-ra*, `peticion-indicativo`); ten interleaved transformations, a conversation with a doctor or boss, Beto's job interview.
- **L03 Ponerse las pilas (PE):** twelve frequent idioms in four groups, labelled when Mexican or informal (`modismo-literal`, `registro-modismo`); six mini stories, three meanings in other words, two sentences about the week. *Irse de boca* in Mexico usually means falling flat on your face, so the lesson teaches *se me fue la lengua* for letting something slip (a deliberate change from the curriculum text, for accuracy).
- **L04 El chisme (ES):** scenario «¿Supiste lo de la junta?» with Hana (*tú*): what doña Chayo and señor Fermín said at the residents' meeting (four reported statements, a verb other than *dijo*), correcting Hana's misunderstanding, a reported question and request, an opinion with an idiom.
- **L05 Comprobación:** ten interleaved transformations from a work chat, an 80–120-word summary of a landlord's call, two idioms.

Six idiom cards added to the upcoming «Modismos» deck (standing permission for new Mexican Spanish cards): *echarle la culpa, sacar de quicio, írsele la lengua, dar su brazo a torcer, estar entre la espada y la pared, hacerse el occiso*. Journal prompt J.U59. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 58, Habrá sido, and the B2.2 course check (December 2, 2026)

`src/lib/curriculum/units/unit-58.ts`, 4 lessons (U58.L01–L04), from Unidad 58 of the B2 curriculum. Closes course B2.2.

- **L01 Habrá salido, habría llegado (GR):** guessing about the past (G80, new concept): *estará* now, *habrá salido* just now, *se habría ido* at a past moment; eight interleaved gaps (`probabilidad-literal`, `probabilidad-sin-participio`), two suppositions for each of five situations, and three about Iván.
- **L02 Espero que hayas (GR):** the perfect subjunctive (G88, new concept); eight gaps mixing present and perfect subjunctive (`perfecto-subj-tiempo`, `haya-participio-irregular`); *me alegra que les gustó* is accepted with a note, as everyday Mexican usage.
- **L03 ¿Qué habrá pasado? (ES):** scenario «Toño no llega» (Lucía and Toño, *tú*): two guesses, a worried message and one of relief with the perfect subjunctive, a teasing *si me hubieras avisado…*; *se me ponchó una llanta* [V].
- **L04 Comprobación del curso B2.2 (CP):** Part 1, a life story («El viaje que no planeé», 4 reading questions); Part 2, nine interleaved gaps with every tense of the course and a 180–250-word text «Una decisión que cambió mi vida» (two past perfects, two unreal hypotheses, two past subjunctives after influence or emotion, one guess about the past); B2 rubric note. `B2_2_COURSE_CHECK` in `level-check.ts`: reading 4 (all needed), writing 10 (8 needed). The curriculum asks for 12 gaps; nine keep the lesson within the 16-activity limit, as in the B2.1 check.

`units/b2.ts`: `HPART` (a participle after *haber*, which never changes, so *habrá mucho* or *habría comida* never count), `FUT_PERF`, `COND_PERF_GUESS`, `GUESS_PAST`, `GUESS_ANY`, `PERF_SUBJ`, `NO_REGULARISED_PART`; the past-trigger patterns from Unit 55 (`PAST_SUBJ`) now live there too. Journal prompt J.U58. Tested: grading tests for every lesson, the course check parts, and the lesson e2e.

---

## B2 lessons: Unit 57, Si hubiera sabido (December 2, 2026)

`src/lib/curriculum/units/unit-57.ts`, 5 lessons (U57.L01–L05), from Unidad 57 of the B2 curriculum.

- **L01 Si hubiera… habría (GR):** unreal past (G79, new concept), real/unreal-present/unreal-past interleaved (`si-habria`, `hipotesis-pasado-simple`); *hubiera… hubiera* always accepted with a note (`hubiera-hubiera`), the most frequent form in Mexico [V].
- **L02 Hipótesis mixtas (GR):** past → now and always → past (`hipotesis-mixta-tiempo`); a reply to Hana.
- **L03 Arrepentimientos (CO):** an interview with a Guadalajara chef on the invented show «Voces de la tarde» (transcript until reviewed audio).
- **L04 Lo que cambiaría (ES):** a 150–220-word Journal reflection (two past hypotheses, one mixed, two preterites, one past perfect); B2 rubric note.
- **L05 Comprobación:** a regrets forum, eight mixed gaps and advice for Lucía.

`units/b2.ts`: `PART`, `PLUSC`, `SI_PAST`, `COND_PERF`, `NO_SI_HABRIA`; the conditional pattern no longer takes nouns in *-ería* (*enfermería, panadería*). Journal prompt J.U57. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 56, Ya había salido (December 2, 2026)

`src/lib/curriculum/units/unit-56.ts`, 4 lessons (U56.L01–L04), from Unidad 56 of the B2 curriculum. The past perfect becomes productive (CU2).

- **L01 Había, habías (GR):** *había* + participle (G78, new concept): before another past, first times, earlier causes, interleaved with preterite and imperfect (`pluscuam-por-preterito`, `participio-regularizado`).
- **L02 Un cuento policiaco (CO):** «El pan que se esfumó», a mystery in a Coyoacán *vecindad* in early November: rebuild the real order, the clue, the alibi.
- **L03 ¿Qué había pasado? (ES):** the learner's 150–220-word Journal story (three past perfects, three preterites, two imperfects, two markers); B2 rubric note.
- **L04 Comprobación:** a news story about stolen school bikes, the four pasts (`preterito-por-imperfecto`), a dictation and an earlier cause.

Journal prompt J.U56. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 55, Quería que (December 2, 2026)

`src/lib/curriculum/units/unit-55.ts`, 4 lessons (U55.L01–L04), from Unidad 55 of the B2 curriculum.

- **L01 Quería que fuera (GR):** sequence of tenses (G77, new concept): present and past interleaved (`correlacion-presente`; *quería que vengas* accepted with a note where it can be pending [V]); a past surprise with *me sorprendió que, me alegró que*.
- **L02 Me pidió que (GR):** past requests, advice and orders (`influencia-pasado-indicativo`, `decir-informa-pide`); childhood rules; a message about what the boss asked.
- **L03 Mis papás querían que… (ES):** Hana's text about her family (her own story, no stereotypes) and the learner's 150–220-word Journal text (four past subjunctives, two preterites, two imperfects); a chat with Hana.
- **L04 Comprobación:** mixed present and past, four requests from a first day at work, and a paragraph about someone's expectations.

Journal prompt J.U55. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 54, Si tuviera (December 2, 2026)

`src/lib/curriculum/units/unit-54.ts`, 5 lessons (U54.L01–L05), from Unidad 54 of the B2 curriculum. Opens course B2.2.

- **L01 Hablara, tuviera, fuera (GR):** the imperfect subjunctive from the *ellos* preterite (G75, new concept): twelve forms and a dictation; *nosotros* accent marks count (M5, `imp-subj-tilde`); infinitive roots tagged (`imp-subj-raiz`); *-se* forms accepted with a note (`imp-subj-se-produccion`, CB2-8).
- **L02 Si tuviera tiempo… (GR):** real and unreal *si* interleaved (G76, new concept): `si-condicional`, `si-presente-subjuntivo`, `si-irreal-presente`; three «¿Qué harías si…?» answers and advice to Toño.
- **L03 Ojalá pudiera, como si fuera (GR, new lesson):** possible and unlikely wishes, unreal comparisons (`ojala-condicional`, `como-si-presente`).
- **L04 Si yo fuera alcalde (ES):** a 150–220-word Journal text (three *si* + imperfect subjunctive, three conditionals, one *para que*) and a radio interview with *usted*; B2 rubric note.
- **L05 Comprobación:** ten forms in context (accent marks count), a dictation and advice for Iván with a wish.

`units/b2.ts`: `IMP_SUBJ`, `COND`, `SI_IRREAL`, `NO_SI_COND`, `NO_SI_PRES_SUBJ`, `OJALA_IMP`, `NO_OJALA_COND` for the B2.2 units. Journal prompt J.U54. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 53, El debate, and the B2.1 course check (December 2, 2026)

`src/lib/curriculum/units/unit-53.ts`, 5 lessons (U53.L01–L05), from Unidad 53 of the B2 curriculum. Closes course B2.1.

- **L01 En primer lugar, por lo tanto (PE):** markers by function (G85): introduce, order, give examples, conclude (`marcador-funcion`); a paragraph with four markers.
- **L02 Un debate televisado (CO):** the invented programme «Mesa de café»: a teacher and a father on phones at school (transcript until reviewed audio; *pa', 'tons* [V]).
- **L03 Interrumpir y retomar (PE):** turn-taking (P14, new concept) with *usted* and *tú* (`turno-registro`).
- **L04 El debate (ES):** the scenario: position, a concession with a B2.1 subjunctive answering the guest's data, taking the turn back, closing; B2 rubric note.
- **L05 Comprobación del curso B2.1:** `level-check.ts` `B2_1_COURSE_CHECK`: comprehension 4 (an opinion article on the four-day week, all 4 needed) and writing 10 (nine interleaved clauses and markers, a 200–300-word argument with three different B2.1 subjunctive clauses), each «Logrado / Todavía no» at 80 %. Overall judgement of the text stays «pendiente de revisión» (CB2-5).

Long answers now go up to **3,000 characters** (CB2-7): `grade.ts`, the text box in `Graded.tsx`, `functions.ts`. `units/b1.ts`: the subject before a verb can start with a demonstrative (*esa encuesta sea*). Journal prompt J.U53. Tested: grading tests for every lesson, the course-check tests and the lesson e2e.

---

## B2 lessons: Unit 52, Dudo que (December 2, 2026)

`src/lib/curriculum/units/unit-52.ts`, 5 lessons (U52.L01–L05), from Unidad 52 of the B2 curriculum.

- **L01 No creo que, dudo que (GR):** the certainty scale (G74, new concept): affirming with the indicative, denying or doubting with the subjunctive (`no-creo-indicativo`, `creo-subjuntivo`); *estoy seguro que* accepted with a note (`seguro-sin-de`) [V].
- **L02 A lo mejor, quizás (GR):** *a lo mejor* + indicative (`a-lo-mejor-subjuntivo`), *quizás, tal vez* with either mood (both accepted), the future of probability.
- **L03 Rumores (CO):** the closed bakery: what is known, supposed and doubted; Fermín's northern voice is noted for the audio. Transcript-only (LG) until reviewed audio exists. *Me late que, nomás, el chisme* [V].
- **L04 ¿Será cierto? (ES):** a viral post in the family chat: cousin with *tú*, aunt with *usted* (doubt + source + proposal), B2 rubric note.
- **L05 Comprobación:** an office rumour, eight mixed gaps and three headlines judged with degrees of certainty.

Journal prompt J.U52. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 51, Busco a alguien que (December 2, 2026)

`src/lib/curriculum/units/unit-51.ts`, 5 lessons (U51.L01–L05), from Unidad 51 of the B2 curriculum.

- **L01 Busco un depa que tenga (GR):** the subjunctive in relative clauses (G73, new concept) for what you haven't found, against what you know (`relativo-desconocido-indicativo`, `relativo-conocido-subjuntivo`); *el depa, el roomie, rentar* as Mexico City usage [V].
- **L02 No hay nadie que (GR):** denied or asked-about antecedents (`negado-indicativo`), mixed with L01; affectionate exaggerations.
- **L03 Anuncios (CO):** a room in the Narvarte, a barista job and a volunteer call (all invented): what they offer and what they ask for, who they suit.
- **L04 Se busca (ES):** the learner's own ad (60–100 words: three requirements in the subjunctive, two offers in the indicative) and a reply with *usted* (80+ words, two relative clauses about real experience), B2 rubric note.
- **L05 Comprobación:** a language school's ad, eight mixed gaps and the profile of the person they're looking for.

`units/b2.ts`: more indicative slips (*habla, fuma, incluye, baila…*). Journal prompt J.U51. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 50, Aunque (December 2, 2026)

`src/lib/curriculum/units/unit-50.ts`, 4 lessons (U50.L01–L04), from Unidad 50 of the B2 curriculum.

- **L01 Aunque llueve / aunque llueva (GR):** concession (G72, new concept): indicative for a fact you tell, subjunctive for what is possible or beside the point; the future after *aunque* is tagged (`aunque-futuro`, `aunque-indicativo-posible`, `aunque-subjuntivo-hecho`). Where both moods work, the other is accepted with a note (`aunque-modo`).
- **L02 A pesar de, si bien (PE):** concessive markers by register (G85, new concept, in part); *a pesar de* + noun or infinitive, *a pesar de que* + verb (`a-pesar-de-sin-que`, `aunque-sustantivo`); *aun así* without an accent mark (`aun-asi-tilde`).
- **L03 Sí, pero… (ES):** Toño wants to buy a car: three written turns that recognise, concede and keep a position (P12). *El camión* and *la ciclovía* as Mexican usage [V].
- **L04 Comprobación:** both moods in new contexts, *a pesar de(l)*, a dictation, and a reply in a neighbourhood forum about shop hours.

Journal prompt J.U50. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 49, Cuando llegues (December 2, 2026)

`src/lib/curriculum/units/unit-49.ts`, 5 lessons (U49.L01–L05), from Unidad 49 of the B2 curriculum.

- **L01 Cuando, en cuanto, hasta que (GR):** the subjunctive for what hasn't happened yet (G71, new concept); *cuando* + future and *cuando* + present for a future event are tagged (`cuando-futuro`, `cuando-presente-futuro`); *apenas* as a time word [V].
- **L02 Cuando llego / cuando llegue (GR):** habit, past or still to come, mixed (`cuando-subjuntivo-habito`).
- **L03 Antes de que, sin que (GR):** always subjunctive; the infinitive for the same person (`antes-de-que-indicativo`, `antes-de-que-mismo-sujeto`).
- **L04 Planes condicionados (ES):** Hana's move (keys only on Sunday, the van only on Saturday): four written turns checked by their time clauses.
- **L05 Comprobación:** a night nurse's routine and plans, a dictation, and instructions for Iván.

`units/b2.ts`: the list of indicative slips after a conjunction is wider (*enoja, despierta, llama…*). Journal prompt J.U49. Tested: grading tests for every lesson and the lesson e2e.

---

## B2 lessons: Unit 48, Para que (December 2, 2026)

`src/lib/curriculum/units/unit-48.ts`, 4 lessons (U48.L01–L04), from Unidad 48 of the B2 curriculum (`docs/SOBREMESA_CURRICULO_MAESTRO_B2.md`). The first B2 unit: Tu camino now shows B2 with a unit, and two levels (C1, C2) stay «In preparation».

- **L01 Para que (GR):** *para* + infinitive when the same person does both things, *para que* + subjunctive when it changes (G70, new concept); slips tagged `para-que-indicativo`, `para-que-mismo-sujeto`, `para-infinitivo-otro-sujeto`.
- **L02 Una propuesta vecinal (CO):** Lucía's letter to the residents' meeting (made up): problem, proposal, purposes, objections; open answers in Spanish or English (CB2-4).
- **L03 Mi propuesta (ES):** a 150–220-word proposal checked by the rule-checkable points of the B2 argument rubric (CB2-5): two *para que*, one *para* + infinitive, two cause connectors, an objection with a contrast connector. Overall judgement is shown as pending.
- **L04 Comprobación:** mixed *para / para que*, two sentence joins, a dictation (written from English until reviewed audio exists) and an explanation of a change at work.

New shared builders in `units/b2.ts`: `subjAfter`, `subjAfterN`, `noIndAfter` (a conjunction + subjunctive, with a wider list of indicative slips), `PARA_INF`, `PARA_QUE`, `CAUSE`, `CONTRAST`, `RUBRIC_NOTE`. Journal prompt J.U48. Tested: unit grading tests for every lesson, the lesson e2e and Tu camino e2e.

---

## B2 master curriculum (December 2, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_B2.md` details B2 lesson by lesson, the way
the B1 master curriculum did B1. Documentation only: no code, database,
screens or design changed.

### What it contains

- 17 units (U48–U64, numbering continues from B1) in the three Tarjeta 04
  courses, **83 lessons**, each with the 14 fields:
  - B2.1 «Argumentar y convencer», Units 48–53, 28 lessons (subjunctive in
    purpose, time, concession and relative clauses; doubt and negated
    opinion; *a lo mejor / quizás*; argument markers; turn-taking; debate);
  - B2.2 «Lo que habría pasado», Units 54–58, 22 lessons (past subjunctive,
    unreal *si*, *ojalá / como si*, sequence of tenses, the pluperfect now
    produced (CU2), *si hubiera… habría*, mixed conditionals, probability in
    the past, present perfect subjunctive);
  - B2.3 «Medios, trabajo y sociedad», Units 59–64, 33 lessons (reported
    speech in the past, frequent idioms, impersonal and passive *se*, the
    *ser* passive for recognition, formal email, accents and punctuation,
    complaints and negotiation, complex relatives, verbs with prepositions,
    aspectual periphrases, news and opinion columns, *vosotros* / *vos* and
    other varieties for recognition, B2 level check).
- Cross-cutting sections as in B1, plus **B2 rubrics** (§10.3, M3): four
  CEFR-based rubrics (argumentative text, formal email and complaint,
  negotiation, summary and commentary). Indicators marked ✔ are checked by
  rules from the start; indicators marked ◐ need overall judgement and show
  «pendiente de revisión» until the AI tutor's marking exists.

### Decisions (recommendations applied, CB2-1 to CB2-16)

Units U48–U64; 83 lessons (one two-concept lesson split, four new ones:
*ojalá / como si*, a B2.2 integration scenario, idioms, formal accents and
punctuation); Spanish throughout with one short English note per new rule;
comprehension answers in Spanish or English; the rubrics above; reading
lengths; long-answer limit 2,000 → 3,000 characters when U53.L05 is built;
*-se* past subjunctive for recognition (accepted if written); *a lo mejor*
always indicative; course and level checks at 80 %; *vosotros* / *vos* never
marked wrong; no new grammar codes; cast adds licenciada Ortega and Rafa;
frequent Mexican usage accepted (§11.2, e.g. *si hubiera sabido, hubiera
venido*); listening read on the page until reviewed audio; the level
negotiation is a branching scenario until the AI scenario partner exists.
Addie can change any of them; until then lessons follow them.

### Still to do

- Specialist review of every [V] item (§15.1).
- Rubric indicators that need judgement (◐), audio (paused until Azure),
  voice validation, tap-to-translate and the AI scenario partner remain
  pending (§15.3).

---

## B1 lessons: Unit 47, Comprobación de nivel B1 (December 2, 2026)

`src/lib/curriculum/units/unit-47.ts`, 4 lessons (U47.L01–L04), from Unidad 47 of the B1 curriculum. This finishes the B1 lessons (Units 32–47).

- **L01 (RI):** a month in Guadalajara in five pieces (Hana's blog, her landlady's voice message as a transcript, a traffic forum, a chat with Lucía, a culture news item), two open questions each with inference, and recommendations for her second month.
- **L02 (RI):** «Te escribo para contarte…» (170+ words, Journal), checked by elements: two imperfects, three preterites, a present perfect, an opinion with a reason and a contrast, a request for advice, two subjunctives (rubric pending, CB1-9).
- **L03 (ES):** an unscripted lunch with Toño and a waiter, five turns with one element each: a reaction and a question, an opinion with a reason, empathy and advice with the subjunctive, a polite complaint with *usted*, a wish.
- **L04 (the B1 level check, `B1_LEVEL_CHECK` in `level-check.ts`):** reading 6 (an article about people returning to villages, with an inference and a tone question), writing 1 (a 150+-word reply to a friend asking for advice, by elements, rubric pending) and written interaction 5 (a landlord, a pharmacy, a neighbours' meeting), each «Logrado / Todavía no» at 80 %. Listening and speaking stay pending, as at A1 and A2. Progreso now shows the B1 result once a learner has started it (`LEVEL_CHECKS_BY_LEVEL`: B1, A2, A1). Nothing is locked.
- **Journal prompt:** J.U47. No new concepts.
- **Differences from the curriculum doc:** the radio interview (Part 1, listening) waits for reviewed audio, so listening is pending rather than read as a transcript; the article is about 350 words (doc: 600–700); the email asks for 170+ words in L02 and 150+ in the check (doc: 200–250 and 180–220), the same margin as earlier units; L01's voice message and news item replace the doc's audio and newspaper as transcripts.
- **Known limit:** the writing part has one item, so it is Logrado only when that email meets every element.
- **Tests:** grading tests for Unit 47, a level-check test for the B1 check (and the Progreso order), every model answer checked against its own pattern, and an end-to-end test of the unit page and the check on phone and desktop.

## B1 lessons: Unit 46, Trámites y consultas, and the B1.3 course check (December 2, 2026)

`src/lib/curriculum/units/unit-46.ts`, 5 lessons (U46.L01–L05), from Unidad 46 of the B1 curriculum. This finishes course B1.3 (Units 42–46).

- **L01 (CO):** a consultation at a made-up clinic as a transcript until audio is reviewed: symptoms, diagnosis, three instructions, why an X-ray; *la incapacidad* [V]; *receta* = prescription. General content that doesn't replace a doctor (review by a health professional pending). A note with the instructions in *usted*.
- **L02 (G66):** reported speech in the present: information (*dice que está*), requests (*dice que lo llames*), questions (*pregunta si / dónde*), with persons and possessives changed (`estilo-indirecto-persona`, `decir-informa-pide`, `pregunta-si`); *pregunta que si* [V] is accepted with a note. Passing a grandmother's message to her grandson.
- **L03 (CO):** an information page about a first passport for a child, written as a dated example: the lesson says requirements change and must be checked on the official page, and it gives no fees or form numbers. A message to a friend with what the page asks.
- **L04 (ES):** a counter with two problems (*fíjese que* [V], *se me olvidó*): explain, ask politely with the conditional (never *necesito que me atienda ya*), confirm with *¿me dice que* + subjunctive, and tell a friend how it went (preterite and imperfect, 65+ words).
- **L05 (the B1.3 course check, `B1_3_COURSE_CHECK` in `level-check.ts`):** comprehension 7 (a pharmacy consultation, hostel rules) and writing 7 (four interleaved forms, reactions to a chat, passing on a water-office notice to a neighbour, a welcome message of 85+ words with wishes, advice and negative commands), each «Logrado / Todavía no» at 80 %.
- **Shared builders:** the subjunctive check in `units/b1.ts` now allows a short adverb between *que* and the verb (*me alegra que por fin te cases, ojalá que mañana no llueva*). All earlier units' tests still pass.
- **New concept:** G66. Journal prompt J.U46.
- **Differences from the curriculum doc:** the consultation is a transcript (doc: 3-minute audio); the passport page is about 200 words (doc: 500); the course check has seven items per part (lessons hold at most 16 activities), with four interleaved forms and no separate listening part until audio is reviewed.
- **Tests:** grading tests for Unit 46, a level-check test for the B1.3 course check, every model answer checked against its own pattern, and an end-to-end test of L02 and the course check on phone and desktop.

## B1 lessons: Unit 45, No lo hagas (December 2, 2026)

`src/lib/curriculum/units/unit-45.ts`, 5 lessons (U45.L01–L05), from Unidad 45 of the B1 curriculum (course B1.3).

- **L01 (G62):** negative commands as *no* + subjunctive for *tú, usted, ustedes* (*ve → no vayas, haz → no hagas*). The affirmative (`negativo-con-afirmativo`) and the indicative (`negativo-indicativo`) have their own feedback; *no tirar* on a sign is accepted with a note. Two dictations and five tips for a first trip to Mexico City.
- **L02 (G63):** two pronouns together, to whom then what, *le/les → se* (`le-lo`, `orden-pronombres`, `doble-concordancia`). Mexican *se los* for «to you all» [V] is accepted and explained, never a serious error. A party chat about who brings what.
- **L03 (G62, G63, F23):** pronouns at the end of affirmative commands with the accent mark, before negative ones (`tilde-mandato`, `pronombre-pegado-negativo`, `pronombre-antes-afirmativo`); accents count here and in the dictations. Advice to a friend about lending his car.
- **L04 (ES):** «Bienvenidos a mi depa» (120+ words, *ustedes*) for the Journal, and a chat with a guest (*usted*): where the keys are, and calm instructions after he left the gas on.
- **L05:** the unit check (spaced one day): pool rules and other negative commands, double pronouns, commands with pronouns and accents, instructions for a babysitter (65+ words), and a dictation.
- **Shared builders:** `units/b1.ts` adds `NEG_CMD`, `negCmds`, `negCmdsUds`, `DOUBLE`, `doubles`, `NO_LE_LO`, `NO_TILDE_MISSING` and `NO_ATTACHED_NEG`.
- **New concepts:** G62, G63. Journal prompt J.U45.
- **Differences from the curriculum doc:** L01 has six sign and situation items (doc: six signs) and two dictations (doc: five); L02 has six two-pronoun answers (doc: eight); L03 has nine commands (doc: twelve) and two dictations (doc: four); the check has four negative commands, three pronoun pairs and three commands (doc: eight, six and eight). The guest scenario has two turns.
- **Known limit:** open writing accepts only plain text (letters, digits and basic punctuation, not «» or quotation marks), as in earlier units.
- **Tests:** grading tests for Unit 45, every model answer checked against its own pattern, and an end-to-end test of the unit page and L01 on phone and desktop.

## B1 lessons: Unit 44, Me alegra que (December 2, 2026)

`src/lib/curriculum/units/unit-44.ts`, 5 lessons (U44.L01–L05), from Unidad 44 of the B1 curriculum (course B1.3).

- **L01 (PE):** feelings three ways: *estar* + adjective, verbs like *gustar* (*me da pena* = embarrassed and *me da coraje* = angry, both Mexican [V]) and reflexive verbs. *Soy preocupado* (`ser-emocion`) and *estoy embarazada* for embarrassed (`falso-amigo`) have their own feedback. Five situations as a transcript until audio is reviewed, and «Esta semana me sentí…» (45+ words) for the Journal.
- **L02 (G61):** emotion + *que* + subjunctive for what others do, the infinitive for yourself (`emocion-indicativo`, `emocion-mismo-sujeto`); *estoy feliz que* is accepted with a note [V]; *ojalá* and *te recomiendo que* interleaved. Things about your city, and a polite word with a flatmate.
- **L03 (CO):** a made-up family chat (a baby on the way, a knee operation, a grandfather learning to send photos): six open questions with one inference and one on tone, and your own reactions. A joyful reaction to worrying news is `reaccion-inadecuada`.
- **L04 (ES, P19):** reacting with empathy: a call with Toño (good news, hard news with a question, advice), and an 80–120-word message to a friend who lost her job, with an offer of help. *¡Qué bueno que te dieron…!* with the indicative is accepted for what already happened [V].
- **L05:** the unit check (spaced one day): an exchange student's diary, five mixed forms from Units 42–44, a work chat with good and bad news, and 80–100 words on what makes you happy and worries you now.
- **Shared builders:** `units/b1.ts` adds `EMOTION`, `EMOTION_STRICT`, `NO_IND_EMO` and `NO_EMO_SAME`. *¡Qué bueno / qué pena que…!* count with a subjunctive but are never failed for an indicative, because of the Mexican usage above.
- **New concept:** G61. Journal prompt J.U44.
- **Differences from the curriculum doc:** the AU listening task is a transcript (LG) until audio is reviewed; L01 has six written items instead of eight situations; L02 asks for five things about the city instead of ten; the family chat is about 230 words (doc: about 400).
- **Tests:** grading tests for Unit 44, every model answer checked against its own pattern, and an end-to-end test of the unit page and L02 on phone and desktop.

## B1 lessons: Unit 43, Te recomiendo que (December 2, 2026)

`src/lib/curriculum/units/unit-43.ts`, 5 lessons (U43.L01–L05), from Unidad 43 of the B1 curriculum (course B1.3).

- **L01 (G60, part 1):** influence: *te recomiendo / sugiero / aconsejo / pido que* + subjunctive. *Me dice que viene* (informs) vs *me dice que venga* (asks) has its own feedback (`decir-informa-pide`); *recomiendo tú probar* is `recomiendo-tu-infinitivo`; the indicative after influence is `influencia-indicativo`.
- **L02 (G60, part 2):** value: *es importante / necesario / normal / mejor que, más vale que* + subjunctive, and the infinitive when the advice is for everyone. *Es verdad que* + indicative is contrasted. House rules for a shared flat: two general, two personal.
- **L03 (CO):** a made-up clinic leaflet for the hot season (with its note that it does not replace a doctor): what, for whom and why; then three recommendations for a neighbour with *usted* only.
- **L04 (ES):** «Bienvenido a mi ciudad» (120+ words) for the Journal, mixing the conditional, influence, value and a wish; then a chat with a new neighbour: ask first, advise with what he said, and say honestly what you don't know.
- **L05:** the unit check (spaced one day): a Protección Civil rain leaflet, five forms (including *dice que* informing and *ojalá* review), and a reply to an exchange student with three kinds of advice.
- **Shared builders:** `units/b1.ts` splits the triggers into `INFLUENCE` and `VALUE` and adds `withSubj(n, trigger)`, which counts subjunctives after one kind of trigger.
- **New concept:** G60. Journal prompt J.U43.
- **Known limit:** the subjunctive check is rule-based. Indicative forms that look like a subjunctive (*traes*) are not caught in open writing (rubric pending, CB1-9).
- **Tests:** grading tests for Unit 43, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 42, Ojalá (December 2, 2026)

`src/lib/curriculum/units/unit-42.ts`, 6 lessons (U42.L01–L06), from Unidad 42 of the B1 curriculum. First unit of course B1.3.

- **L01 (G58, part 1):** the present subjunctive presented as the *usted* commands the learner knows (*¡Pase! ¡Siga!*), formed in three steps from *yo*. Starting from the infinitive (*tena*), the indicative (*hablas*) and lost spelling changes (*busce*) each have their own feedback.
- **L02 (G58, part 2):** *dé, vaya, sea, haya, esté, sepa* (DISHES as an optional English mnemonic); accent marks on *dé / esté* count.
- **L03 (G59, part 1):** wishes with *ojalá (que)* [V], *espero que* and farewell *¡que…!*; *ojalá* + indicative or future is `ojala-indicativo`. Replies to four chat messages.
- **L04 (G59, part 2):** same subject → infinitive, another subject → *que* + subjunctive; *quiero tú venir* (`quiero-tu-infinitivo`) and *quiero que yo vaya* (`mismo-sujeto-subjuntivo`) are flagged.
- **L05 (ES, P19):** wishes for each occasion, «Mis deseos para este año» (90+ words) for the Journal, and a retirement message to a boss with *usted*.
- **L06:** the unit check (spaced one day): six forms, three infinitive-or-subjunctive items, a wedding chat, a grandmother's letter and a dictation.
- **Shared builders:** `units/b1.ts` now has the subjunctive checks for open writing (`WISH`, `wishes(n)`, `TRIGGER`, `NO_IND_AFTER`, `NO_WANT_CALQUE`): a wish counts when a trigger (*ojalá que, espero que, quiero que…*, or a farewell *que*) is followed by a subjunctive-looking form, and frequent indicative or future forms after a trigger fail the answer. This is a rule-based check, not a full analysis (rubric pending, CB1-9).
- **New concepts:** G58, G59. Journal prompt J.U42.
- **Differences from the curriculum doc:** six forms and two dictations in L01 instead of a six-form dictation; L03 has four chat replies instead of eight situations; the journal asks for 90+ words (doc: 100–140); the check has six forms instead of twelve and one dictation instead of three.
- **Tests:** grading tests for Unit 42, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 41, Trabajo y estudios, and the B1.2 course check (December 2, 2026)

`src/lib/curriculum/units/unit-41.ts`, 5 lessons (U41.L01–L05), from Unidad 41 of the B1 curriculum. This finishes course B1.2 (Units 37–41).

- **L01:** work and study words with Mexican institutions and register [V] (*el aguinaldo, las prestaciones, titularse, el servicio social; la chamba, echarle ganas*). Three people talk about their work as a transcript until audio is reviewed. *Trabajo por una empresa* and *soy una contadora* get their own feedback (the second is accepted with a note).
- **L02:** the false friends *actualmente, realizar, librería, éxito, asistir, molestar*, each in a translation with its trap (`falso-amigo`); *aplicar a un trabajo* is accepted with a note [V].
- **L03 (CO):** a made-up job offer at a café in Querétaro and a CV: what they ask for and offer, the one requirement missing from the CV, and whether she's a good candidate.
- **L04 (P18):** an interview with *usted* (any *tú* form fails the turn): experience with the perfect, two reasons, an honest «no, pero…», a goal in the future and a polite question; «El trabajo de mis sueños» for the Journal.
- **L05, B1.2 course check:** `B1_2_COURSE_CHECK` in `level-check.ts`, two parts at 80 %: comprehension 8 (a forum about the four-day week with inference and intention, and a cooking-workshop ad) and writing 6 (future, conditional, *si* + present and a relative, interleaved; advice to Toño with a condition and an opinion; an opinion of 120+ words). Listening and speaking are pending. Nothing is locked.
- **Also:** the Unit 40 model review («Mi lugar favorito») now has the 120 words it asks for.
- **New concept:** P18. Journal prompt J.U41.
- **Differences from the curriculum doc:** L01's listening is a transcript; L02 has eight translations, no email to correct; the check's forum is about 250 words (doc: 450), the advice asks for 80+ words (doc: 100–140) and the opinion 120+ (doc: 140–180), within the 16-activity limit.
- **Tests:** grading tests for Unit 41, B1.2 course check tests, and an end-to-end test of the check's first part on phone and desktop.

## B1 lessons: Unit 40, El lugar donde vivo (December 2, 2026)

`src/lib/curriculum/units/unit-40.ts`, 7 lessons (U40.L01–L07), from Unidad 40 of the B1 curriculum.

- **L01 (G64, part 1):** relative *que* for people and things; a dropped *que* (`que-omitido`), *el señor quien atiende* and agreement after *que* have their own feedback.
- **L02 (G64, part 2):** *donde* (no accent: `donde-tilde`), a preposition + *quien*, *lo que* (`lo-que`); *no entiendo qué dices* is accepted.
- **L03:** explaining a word you don't know (*es una cosa que sirve para…, es un lugar donde…*): definitions are checked for the structure and for not using the word; asking for a screwdriver in a made-up hardware shop.
- **L04 (G129):** *quedar* (where, arranging, fit, left over), *pasar por, ¡pásale!*, *llevar*, and *llevar* + time + gerund. *Tengo tres años viviendo aquí* is correct [V]; *llevo tres años de vivir* is accepted with a note; *estoy … por dos horas* is `llevar-tiempo`.
- **L05 (CO):** reviews of a made-up fonda in Coyoacán in a made-up app: fact or opinion, what each review praises and criticises, who the place suits, the owner's reply.
- **L06 (ES):** «Mi lugar favorito», 120+ words (three relatives of two kinds, *queda*, two reasons, a tip), saved to the Journal; helping Hana (vegetarian, no car) choose a place and explaining *comida corrida*.
- **L07:** the unit check (spaced one day): hostel reviews in San Cristóbal de las Casas, relatives, two definitions, *quedar / llevar / pasar*, and a recommendation for Iván.
- **New concepts:** G64, G129. Journal prompt J.U40.
- **Differences from the curriculum doc:** L01–L03 have fewer items than the doc lists (four definitions instead of eight, no illustrated street yet: illustrations are pending); L04 has eight sense items instead of twelve; the check's recommendation asks for 45+ words (prompt: 60–100).
- **Tests:** grading tests for Unit 40, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 39, Creo que… (December 2, 2026)

`src/lib/curriculum/units/unit-39.ts`, 7 lessons (U39.L01–L07), from Unidad 39 of the B1 curriculum.

- **L01 (G67):** opinion formulas with the indicative (*creo que es…*); *no creo que sea* is recognition only (B2), and an affirmative *creo que sea* is flagged. *Pienso de que* and *según yo* are accepted [V].
- **L02 (G65, part 1):** cause and consequence: *porque, como* (always first: `como-causal-final`), *ya que*; *así que, por eso, entonces* [V]. *Porque* opening a sentence is accepted with a note.
- **L03 (G65, part 2):** *pero / sino* (`pero-sino`), *sin embargo*, *aunque* + a fact (*aunque sea* accepted with a note: another meaning, B2), *en cambio*; an interleaved set of all connectors.
- **L04 (P12, part 2):** the agreement scale and the Mexican habit of softening disagreement; *estar de acuerdo* without *de* and *tengo razón* for *tienes razón* are flagged. Four written exchanges.
- **L05 (CO):** a made-up neighbourhood app forum in Guadalajara about closing an avenue on Sundays: five voices, with opinion, reason, fact, partial agreement, inference and intention.
- **L06 (ES):** «Mi opinión», 140+ words (opinion, two reasons, a concession, a conclusion, four connectors), saved to the Journal; a residents' meeting with doña Chayo (*usted*).
- **L07:** the unit check (spaced one day): a forum about phones in restaurants, interleaved connectors, two partial agreements and an opinion of 80+ words.
- **New concepts:** G65, G67. Journal prompt J.U39.
- **Differences from the curriculum doc:** L01 has one three-topic opinion instead of six; L02–L03 have three rewrites and two advantage/disadvantage items instead of more; L04 has four reply exchanges instead of six; L05 has no table (not an activity type yet), its parts are open questions; the check's opinion asks for 80+ words (doc: 100–140) and the prompt says 100–140.
- **Tests:** grading tests for Unit 39, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 38, Yo que tú (December 2, 2026)

`src/lib/curriculum/units/unit-38.ts`, 6 lessons (U38.L01–L06), from Unidad 38 of the B1 curriculum.

- **L01 (G56):** the conditional's forms: the future's stem + *-ía*. Accent marks count; the imperfect for the conditional (*podía* for *podría*) and regularised stems (*hacería*) have their own feedback. Imperfects that look like a conditional (*quería, prefería*) don't count in open writing. *Quisiera* is explained as a polite form without naming it (B2).
- **L02 (G56, P12):** advice from strong to soft (*tienes que → deberías → yo que tú… → ¿y si…?*) and favours by person (*tú* with Toño, *usted* with doña Chayo and a boss). *Yo que tú* + present is flagged; *deberías de* is accepted with a note [V].
- **L03 (G57):** *si* + present for real conditions. The future or conditional after *si* (also after a subject: *si tu novia estará*) is `si-futuro`; *si / sí* is practised.
- **L04 (CO):** a made-up advice column (a bridesmaid without money): the problem, what was already tried, each piece of advice and its reason, *me da pena* [V], and the columnist's tone.
- **L05 (ES):** helping Toño decide about a job in Monterrey: two questions first, soft advice with *si*, a new idea after he says no, what you would do; then the answer to the column (100+ words) saved to the Journal.
- **L06:** the unit check (spaced one day): six forms, a parents' forum, two *si* sentences, a forum reply and a favour to señor Fermín.
- **New concepts:** G56, G57, P12. Journal prompt J.U38.
- **Differences from the curriculum doc:** L01 has two dictations instead of six forms dictated; L02 has three advice problems instead of six; L04 has no «underline» activity (not an activity type yet), its parts are open questions; the check has six forms instead of eight.
- **Tests:** grading tests for Unit 38, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 37, Lo que vendrá (December 2, 2026)

`src/lib/curriculum/units/unit-37.ts`, 7 lessons (U37.L01–L07), from Unidad 37 of the B1 curriculum. First unit of course B1.2.

- **L01–L02 (G55):** the regular future (accent marks count; *hablará* is not *hablara*) and the twelve frequent irregular stems. Regularised forms (*teneré, saliré*) get their own feedback (`futuro-regularizado`). *Habrán* with plural things is accepted with a note (`haber-plural`); *habrá* is the model.
- **L03:** *ir a* or the future, as Mexico uses them: *ir a* for plans in a chat, the future for forecasts, promises and news. The other choice is accepted with a note (`ir-a-futuro`), never marked wrong; the present for a sure, near plan is accepted too.
- **L04:** the future of probability about now (*¿Dónde estará? Estará en el tráfico*), alongside *a lo mejor, seguramente, tal vez*. Reading it as a future gets `probabilidad-literal`.
- **L05 (CO):** a weather forecast and a humorous horoscope from a made-up magazine, both as transcripts until audio is reviewed.
- **L06 (ES):** «Dentro de diez años», 120+ words with *ir a* twice, three futures (one irregular) and a guess, saved to the Journal; three turns with Hana.
- **L07:** the unit check (spaced one day), with forms, a festival announcement, guesses and a message.
- **New concept:** G55. Journal prompt J.U37.
- **Tests:** grading tests for Unit 37, and an end-to-end test of the first lesson on phone and desktop.

## B1 lessons: Unit 36, Noticias de la colonia, and the B1.1 course check (December 2, 2026)

`src/lib/curriculum/units/unit-36.ts`, 4 lessons (U36.L01–L04), from Unidad 36 of the B1 curriculum. This finishes course B1.1 (Units 32–36).

- **L01 (G54, recognition only):** *había* + participle as «what had happened before»: Lucía's Saturday without *conchas*, order and cause questions, and *había* = there was kept apart. No activity in B1 asks for the pluperfect (CU2); a test checks that no written model uses it.
- **L02 (CO):** a news item in the made-up «La Voz de Santa María» (a tree falls on two cars in a storm): the six questions, what had happened before, an inference and the paper's intention, and the learner's own headline.
- **L03 (ES):** summarising in one's own words: `noLongCopy()` (new, `units/b1.ts`) rejects any run of six words copied from the source; a summary of a plant fair and a chat with Toño, including saying the news doesn't say (*No dice, pero…*).
- **L04, B1.1 course check:** `B1_1_COURSE_CHECK` in `level-check.ts`, two parts reported «Logrado / Todavía no» at 80 %: comprehension 7 (a neighbour's flood story as a transcript, and a book-fair news item with a pluperfect order question) and writing 7 (five interleaved past forms, a 120+ word story from four panels with *se le…*, three markers and two lines of dialogue, and a summary). Listening and speaking are listed as pending, as in the earlier checks. Nothing is locked.
- **Shared B1 builders:** `units/b1.ts` (markers, *estaba* + gerund, the accidental *se*, dialogue lines, `noLongCopy`); Unit 35 uses it. Unit 32 still has its own copies of the first two (already in its PR), to fold in later.
- **New concept:** G54. Journal prompt J.U36.
- **Differences from the curriculum doc:** the check has 7 comprehension questions instead of 10 and 5 interleaved forms instead of 12, and the story asks for 120+ words (doc: 150–200), within the 16-activity limit; the two parts are one lesson that can be paused between parts, not two separate sittings.
- **Tests:** grading tests for Unit 36, B1.1 course check tests, and an end-to-end test of the check's first part on phone and desktop.

## B1 lessons: Unit 35, ¡No me digas! (December 2, 2026)

`src/lib/curriculum/units/unit-35.ts`, 6 lessons (U35.L01–L06), from Unidad 35 of the B1 curriculum.

- **L01 (G69, new):** the accidental *se* (*se me olvidó, se le cayeron*): the verb agrees with the thing, *a Juan se le…* says who. Agreement (`se-accidental-concordancia`) and pronoun slips (`se-accidental-pronombre`: *Iván se cayó el café*, *te se*, *se le* for two people) have their own feedback. A chaotic Monday in the office, three accidents of one's own, and an apology for being late.
- **L02 (P10):** reactions by feeling and register: neutral, colloquial with friends (*¡No manches!, ¿Neta?, ¡Qué oso!*, labelled [V], not rude), and formal. Written reactions are checked for content (no *¡Qué padre!* for bad news) and register (nothing colloquial with a boss, `reaccion-registro`); a family chat with three pieces of news.
- **L03 (CO, F32 new):** three anecdotes in natural speech, with *pa', 'tá, 'ora, 'tons, pos* for recognition only and one speaker from Monterrey; *mi jefa* = my mom labelled.
- **L04 (F39 at B1):** dialogue with the dash: lowercase after the narrator's dash (case-sensitive items, `raya-dialogo`); a hyphen is accepted where the keyboard has no dash.
- **L05 (ES):** a Sunday sobremesa: an anecdote with an announcement and *se me…*, doña Chayo interrupting (*¿Y eso cuándo fue?*), a formal reaction with *usted* to her story and a colloquial one to Toño's; the Journal text «Una anécdota» (120+ words, two lines of dialogue).
- **L06 (check, a day later):** a teacher locked in her school, five *se* transformations, three reactions in a work chat (one to the director), and a four-panel strip told as an anecdote with dialogue.
- **New concepts:** G69, F32. Journal prompt J.U35.
- **Differences from the curriculum doc:** L03 has three reduction items (doc: five); L02 has four written reactions plus the family chat (doc: six); the strip anecdote asks for 60+ words (doc: 100–140).
- **Found while building (not fixed here, affects A2 and B1):** an open activity's model is also its first accepted answer, so a learner who sees the model after a miss can copy it exactly and it counts. `notCopy` only blocks the pattern route. Fixing it means the grader skipping the model match for OP/EC/JO activities with a pattern; it touches every unit since A2, so it should be its own change.
- **Tests:** grading tests for Unit 35 and an end-to-end test of the unit page and L01 on phone and desktop.

## B1 lessons: Unit 34, Lo que he vivido (December 2, 2026)

`src/lib/curriculum/units/unit-34.ts`, 6 lessons (U34.L01–L06), from Unidad 34 of the B1 curriculum.

- **L01–L02 (G53, form):** *haber* + participle with regular participles, then the frequent irregular ones (*visto, puesto, vuelto, roto, escrito, abierto, hecho, dicho, resuelto*). Own feedback for *tener* instead of *haber*, regularised participles (*ponido*), a pronoun between *haber* and the participle, an agreeing participle (*ha comida*) and *echo* for *hecho*; *a comido* is accepted with a spelling note.
- **L03 (G53, use, Mexico as the model [V]):** the present perfect for life experience and open periods; the preterite for anything with a time (*he ido en 2019* is wrong, `perfecto-con-fecha`) and, in Mexico, for today (*¿Ya comiste?*). The preterite for an experience (*¿Alguna vez probaste…?*) and *has comido* for today are accepted with notes, never marked wrong.
- **L04 (CO):** a video call between Lucía (Mexico City) and her cousin Marta (Madrid): both ways are correct, *vosotros habéis* for recognition; rewriting Marta's day the Mexican way.
- **L05 (ES):** the game «Yo nunca he…» with Hana and Toño: a *nunca he* turn, a question with *¿Alguna vez has…?*, a short story in the preterite and imperfect, doubting an exaggeration (*¿A poco?*), and an optional Journal text.
- **L06 (check, a day later):** six forms, three perfect/preterite choices, a volunteer's profile for a made-up NGO, the learner's own profile and a three-sentence dictation.
- **New concept:** G53. Journal prompt J.U34.
- **Differences from the curriculum doc:** L03's mixed round has 8 items (doc: 10); the check has 6 forms and 3 choices instead of 10 and a full round, and the own profile asks for 45+ words (doc: 80–100), within the 16-activity limit.
- **Tests:** grading tests for Unit 34 and an end-to-end test of the unit page and L01 on phone and desktop.

## B1 lessons: Unit 33, Antes y ahora (December 2, 2026)

`src/lib/curriculum/units/unit-33.ts`, 5 lessons (U33.L01–L05), from Unidad 33 of the B1 curriculum.

- **L01 (G52, part 1):** *soler* + infinitive, *suelo* for now and *solía* for then; *solí*, *soler de* and the unchanged stem (*sole*) have their own feedback; *acostumbrar* + infinitive taught for recognition [V].
- **L02 (G52, part 2):** the four boxes (*ya, todavía no, ya no, todavía*), *seguir* + gerund (never + infinitive), *dejar de*; Hana's two photos; catching up with an old friend.
- **L03 (CO):** doña Chayo's chronicle of Santa María la Ribera (about 300 words, a real neighbourhood, a balanced opinion), with detail, main idea, inference and tone questions answered in Spanish or English.
- **L04 (ES):** «Mi vida antes y ahora», 120+ words in two paragraphs, saved to the Journal (*soler* ×2, *ya no / todavía / seguir* ×2, a comparison, an opinion; rubric pending), and a reunion with Iván where he remembers something wrong and the learner corrects him kindly.
- **L05 (check, a day later):** an interview with señor Fermín about 40 years in his bakery, five transformations, two photos of a made-up beach compared in 60+ words, and four past-tense forms (U32 review).
- **New concept:** G52. Journal prompt J.U33.
- **Differences from the curriculum doc:** L01 asks for two customs then and two now (doc: four and four); the check's comparison asks for 60+ words (doc: 80–100) and has four past-tense forms instead of six (16-activity limit); the before/after table in L03 is a reading strategy, not an activity.
- **Tests:** grading tests for Unit 33 and an end-to-end test of the unit page and L01 on phone and desktop.

## B1 lessons: Unit 32, Te cuento lo que pasó (December 2, 2026)

`src/lib/curriculum/units/unit-32.ts`, 7 lessons (U32.L01–L07), from Unidad 32 of the B1 curriculum. The first B1 unit, built on the model unit of Tarjeta 03 §6.2.

- **L01 (CO):** Toño tells Lucía about a night in a village near Oaxaca (transcript until reviewed audio exists): ordering the events, five open questions answered in Spanish or English (one inference, one on *íbamos a cenar* as a plan), two dictations, and noticing which verbs describe and which move the story.
- **L02–L03 (GR, G51):** scene in the imperfect, action in the preterite, decided by the verb's job (*ayer estaba cansada* is right); then what the tense changes (*cuando llegué, todos dormían / se fueron*), a mixed round with the present, a rewrite into the past, and a 4–5 sentence story.
- **L04 (G128, new):** *estaba* + gerund for the action that gets interrupted, the interruption in the preterite; *estuve* + gerund, made-up gerunds (*dormiendo*) and an imperfect interruption have their own feedback; a missing accent on *bañandome* is accepted with a note.
- **L05:** story markers by function (*resulta que, de repente, mientras, al final, por fin, total que* [colloquial]); *de repente* + imperfect is caught.
- **L06 (ES):** «Un viaje que no olvido», 120+ words in two paragraphs, saved to the Journal (≥3 imperfect, ≥4 preterite, *estaba* + gerund, ≥3 markers; narrative rubric pending, CB1-9), and four turns with Hana, including a reaction turn (*¡No me digas!, ¿Y luego?, ¡Qué susto!*).
- **L07 (check, a day later):** doña Chayo's childhood earthquake (told with respect), five interleaved forms, three *estaba* + gerund forms, a four-panel comic strip told in 60+ words, and a dictation.
- **Long answers now up to 2,000 characters** (CB1-12): `MAX_LONG_TEXT` in `grade.ts`, the text box in `Graded.tsx` and the server check in `functions.ts`. Short answers stay at 200.
- **New concepts:** G51 (preterite or imperfect in a story) and G128 (past progressive). Journal prompt J.U32.
- **Differences from the curriculum doc:** the trip story asks for 120+ words without an upper limit; the comic strip asks for 60+ words (doc: 80–120); the check has one two-sentence dictation and eight forms instead of ten; L03's twelve listening sentences are three reading items until audio exists; the interactive timeline is described in words (no new component).
- **Tests:** grading tests for Unit 32 (comprehension in either language, scene/action tags, *estaba* + gerund, markers, the 600+ character story), the long-answer limit test, an end-to-end test of the unit page and L01 on phone and desktop, and the Explore page now shows three levels in preparation.

## B1 master curriculum (December 2, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_B1.md` details B1 lesson by lesson, the way
the A2 master curriculum did A2. Documentation only: no code, database,
screens or design changed.

### What it contains

- 16 units (U32–U47, numbering continues from A2) in the three Tarjeta 04
  courses, **90 lessons**, each with the 14 fields:
  - B1.1 «Contar historias», Units 32–36, 28 lessons (preterite vs imperfect,
    *estaba* + gerund, story markers, *soler*, *ya no / todavía*, present
    perfect and its Mexican use, accidental *se*, reactions by register,
    dialogue dash, pluperfect for recognition only);
  - B1.2 «Planes, opiniones y razones», Units 37–41, 32 lessons (future and
    future of probability, conditional, *si* + present, opinions,
    connectors, agreeing and disagreeing politely, relative clauses,
    *quedar/pasar/llevar*, work and study, false friends);
  - B1.3 «Deseos, consejos y emociones», Units 42–47, 30 lessons (present
    subjunctive for wishes, advice, evaluation and emotion; negative
    commands; double pronouns; reported speech in the present; doctor and
    paperwork; B1 level check).
- Cross-cutting sections: path and scaffold fading (§5), grammar (§6),
  pronunciation (§7), vocabulary (§8), scenarios and B1 speaking criteria
  (§9), assessment (§10), Mexican Spanish (§11), CEFR (§12), mapping from
  every Tarjeta 04 B1 lesson (§13), quality check (§14), review, decisions
  and limits (§15).

### Decisions (recommendations applied, CB1-1 to CB1-14)

Units U32–U47; 90 lessons (4 two-concept lessons split, 5 new ones);
explanations in Spanish with one short English note per new rule while
tap-to-translate is not built; comprehension answers in Spanish or English;
new codes G128 (*estaba* + gerund) and G129 (*llevar/tener* + time);
subjunctive introduced from the *usted* commands learners already know;
Mexican use of the preterite for recent events and *ir a* for plans; open
writing checked by rule-based target elements marked «rúbrica pendiente»
until the assessment blueprint defines B1 rubrics; course and level checks
«Logrado / Todavía no» at 80 %; reading lengths per course; the long-answer
limit (600 characters) must rise to about 2,000 for the B1 email; a small
recurring cast; frequent Mexican non-standard forms accepted (list in §11.2).
Addie can change any of them; until then lessons follow them.

### Still to do

- Specialist review of every [V] item (§15.1).
- B1 rubrics (M3), audio (paused until Azure), voice validation, tap-to-
  translate and the AI scenario partner remain pending (§15.3).

---

## A2 lessons: Unit 31, Comprobación de nivel A2 (December 2, 2026)

`src/lib/curriculum/units/unit-31.ts`, 4 lessons (U31.L01–L04), from Unidad 31 of the A2 curriculum. This finishes the A2 lessons (Units 16–31).

- **L01–L03 (no new content):** Lucía's week in five pieces (a voicemail, a building notice, a chat, a call, a blog), each changing the next, ending with what she has to do on Monday; an email to a friend abroad that asks for every A2 piece (past, imperfect, a reflexive verb, a comparison, *voy a*, connectors, questions); and a problem solved in three connected scenes (a call, a shop without the receipt, rescheduling a technician) plus a note.
- **The A2 level check (U31.L04):** `A2_LEVEL_CHECK` in `level-check.ts`, built like the A1 check. Reading a02–a06 (5: a dance school's ad and rules, a new neighbour's email, an article about an antiques market), writing a07–a13 (7: a reply to the neighbour, three dictations where accent marks count, three interleaved forms), written interaction a14–a15 (2: changing a garage appointment with *usted*; organising a friend's move with *tú* and turning down a job with a reason). «Logrado / Todavía no» per skill at 80 %, never one score; no multiple choice counts; nothing is locked. All situations are new.
- **Progreso shows the highest level check taken:** `loadLevelCheck` (server) now reads both checks and shows A2 once the learner has answered any of it, otherwise A1 (`LEVEL_CHECKS_BY_LEVEL`). The AI tutor's context uses the same summary.
- **Pending, as at A1:** listening (Part 1 of the doc: the garage voicemail, the neighbours' conversation, the retirement party) joins once reviewed audio exists; speaking (Part 5) stays practice (M6).
- **Grading change:** `at()` in `units/a2.ts` now also accepts a colon or semicolon after a word (*avísame: tengo un diablito*). It only makes patterns more permissive; all earlier tests pass.
- **Differences from the curriculum doc:** emails ask for 70–100 words (L02) and 50–80 words (the check) instead of 100–150 (600-character answer limit); the check has 3 dictations and 3 forms instead of 6 and 10 (16-activity limit); reading texts are shorter than 150–350 words; L01 is a fixed text, not built from each learner's due concepts; a part marked «Todavía no» does not yet get a new version on retry (the same check is shown again).
- **Regional notes:** *más grande* for «older» accepted with a note (very common in Mexico); *diablito* (hand truck) is asked as meaning in context; *tenis* for trainers.
- **Also:** made-up shop, dental clinic, garage, dance school and market. Journal prompt J.U31.
- **Tests:** grading tests for Unit 31, A2 level check tests, and an end-to-end test of the unit page and the check's first part on phone and desktop; the A1 Progreso test still passes with the new summary.

## A2 lessons: Unit 30, Avisos, mensajes y recados, and the A2.3 course check (December 2, 2026)

`src/lib/curriculum/units/unit-30.ts`, 6 lessons (U30.L01–L06), from Unidad 30 of the A2 curriculum.

- **What it teaches:** reading classified ads with *se renta, se vende, se solicita* as blocks (G47, recognition only), building and metro notices (what, when, who, what to do), chat messages with common Mexican abbreviations (*q, xq, tqm, ntp, dnd*: recognition only, never required in writing, and when to write in full), then writing a note with the five parts, commands and pronouns, and an informal email with greeting, paragraphs, closing and punctuation (F39).
- **A2.3 course check (U30.L06):** reading a02–a06 (5), writing a07–a13 (7: gaps for *lo/le*, *por/para*, *nadie*; two dictations where accent marks count; a note), written interaction a14–a15 (2). `A2_3_COURSE_CHECK` in `level-check.ts`, same «Logrado / Todavía no» per skill as A2.1 and A2.2. Nothing is locked.
- **Shared patterns:** `CMD_TU`, `CMD_UD`, `CMD_UDS`, `ATTACHED` and `CONNECTOR` moved from Unit 28 to `units/a2.ts` so Units 28 and 30 share them.
- **New error tags:** `se-reflexivo`, `porque-por-que`, `registro-chat`, `dice-que-peticion`, `dice-que-forma`, `coma-saludo`, `coma-sujeto-verbo`, `coma-enumeracion`, `od-genero`.
- **Regional and register notes:** *llámale, márcale* accepted alongside *llámala*; a comma after the greeting is accepted in messages; the metro notice follows the type of message used on the Mexico City metro (women-and-children carriages) [V].
- **Differences from the curriculum doc:** the email asks for 60–90 words instead of 100–150 (600-character answer limit); the check has 14 graded items instead of the doc's longer list (16-activity limit: 15 gaps became 4, five dictations became 2); the store voicemail and metro notices are transcripts until audio passes review.
- **Also:** made-up café, furniture shop and chat app («Platícame»). No vulgar abbreviations (CU5). Journal prompt J.U30.
- **Tests:** grading tests for Unit 30, A2.3 course check tests, and an end-to-end test of lesson 1 on phone and desktop.

## A2 lessons: Unit 29, Citas y trámites (December 2, 2026)

`src/lib/curriculum/units/unit-29.ts`, 8 lessons (U29.L01–L08), from Unidad 29 of the A2 curriculum.

- **What it teaches:** services and errands in Mexico (the clinic, the bank, bills, *el trámite, hacer fila, la INE, el comprobante de domicilio*) and false friends (*receta, asistir, carpeta*). *Para* for purpose, recipient, destination and deadline (G44), then *por* for cause, means, exchange, rough place and part of the day. Indefinites and double negation (G45: *no hay nadie, nadie vino, ningún problema, yo tampoco*). Obligation (G124: *hay que* for everyone, *tener que*, *deber*). A phone call to book a clinic appointment (read for now, audio later), then making, changing and cancelling an appointment.
- **New concepts:** G44, G45, G124. New error tags: `hacer-linea`, `falso-amigo`, `por-para-finalidad`, `por-para-causa`, `por-para-precio`, `doble-negacion`, `nada-nadie`, `ningunos`, `ningun-apocope`, `tampoco`, `hay-que`, `hay-que-persona`.
- **Regional forms:** *debo de* + infinitive (very common in Mexico for obligation) accepted with a note, tag `debo-de`; *hacer cola* accepted alongside *hacer fila*; *abrimos hasta las 10* explained as «we don't open until 10» (central Mexico).
- **Grading detail:** *por* + infinitive for a purpose (*por abrir la cuenta*) is caught, but not after *gracias, perdón, disculpe, lo siento*, where it is correct (*gracias por avisar*).
- **Differences from the curriculum doc:** the *por* and *para* lessons cover only the A2 uses (more in B1); the phone call is a transcript until audio passes review; the check has 13 practice items instead of 20 (16-activity limit).
- **Also:** made-up bank and clinic names (Banco Ceiba, Clínica Los Fresnos). Journal prompt J.U29.
- **Tests:** grading tests for Unit 29 and an end-to-end test of lesson 1 on phone and desktop.

## A2 lessons: Unit 28, Hazlo así (December 2, 2026)

`src/lib/curriculum/units/unit-28.ts`, 8 lessons (U28.L01–L08), from Unidad 28 of the A2 curriculum.

- **What it teaches:** affirmative commands (G43): regular *tú* (the *él* form, stem changes kept), the eight short ones (*ven, pon, haz, di, sal, ten, ve, sé*), *usted* and *ustedes* (the A1 direction chunks *siga, dé vuelta, pásenle* now as grammar), and pronouns attached with the accent mark they need (*cómpralo, siéntese, dígale, tráiganlos*; *ponlo, dime, hazlo* without). Then softening a request in Mexico (P05, P11: *¿me pasa…?, porfa, tantito*), a recipe for *chilaquiles verdes*, and explaining your own recipe (Journal).
- **Accent marks count (M5)** in Lesson 4 and the check's dictations: the unaccented command is wrong, tagged `tilde-mandato`. `strictAccents` in `units/a2.ts` now takes the tag as an optional third argument.
- **Negative commands** are not asked for anywhere (they need the subjunctive, B1.3.4); *dámelo, pruébatelo* are recognised only.
- **New concepts:** G43 and P11. New error tags: `mandato-forma-tu`, `mandato-infinitivo`, `mandato-raiz`, `mandato-irregular`, `tilde-mandato`, `haz-has`, `mandato-usted`, `ortografico-mandato`, `pronombre-antes-mandato`, `mandato-seco`.
- **Regional forms:** *vos* commands (*vení, poné*) accepted with a note that they aren't used in Mexico; *enciende* accepted alongside *prende*; *tomate verde / jitomate* explained.
- **Differences from the curriculum doc:** the Lesson 4 and check dictations have 4 sentences each instead of 10 and 8; the horchata conversion has 3 steps; the Journal recipe asks for 60–90 words (600-character limit).
- **Also:** made-up washing-machine brand («Brisa»). Journal prompt J.U28.
- **Tests:** grading tests for Unit 28 and an end-to-end test of lesson 1 on phone and desktop.

## A2 lessons: Unit 27, Le escribo, le doy (December 2, 2026)

`src/lib/curriculum/units/unit-27.ts`, 7 lessons (U27.L01–L07), from Unidad 27 of the A2 curriculum.

- **What it teaches:** indirect object pronouns (G42): *me, te, le, nos, les* for to / for whom («¿qué cosa o a quién?»); *le … a* + person, the everyday Mexican form; verbs like *gustar* (*me queda grande, me faltan diez pesos, le interesa, no me importa*); pronouns after a preposition (G50: *para mí, sin ti, conmigo, contigo*). Then three siblings choosing a Mother's Day present (10 May), deciding a present with your brother, and writing the card.
- **Two pronouns together** (*te lo, se lo*) and *no le cuentes* appear only for recognition, as the curriculum asks (B1.3.4).
- **New concepts:** G42 and G50. New error tags: `oi-lo-por-le`, `oi-la-por-le`, `od-le-cosa`, `oi-despues-del-verbo`, `a-mi-sin-me`, `como-gustar-concordancia`, `como-gustar-sujeto`, `conmigo`, `pronombre-preposicion`, `ti-tilde`, `mi-tilde`, `querido-concordancia`.
- **Accepted with a note:** *le* for several people (*le mandé fotos a mis primos*, very common in Mexican speech; `le-plural`), leaving out the doubled *le* (`le-redundante-omitido`, correct but formal), *bolígrafo* for *pluma*, *estar interesado en*. *La* for «to her» (*laísmo*) is marked wrong with a note that it's heard in parts of Spain.
- **Differences from the curriculum doc:** the check has 7 interleaved gaps instead of 12, to stay within 16 activities.
- **Also:** Journal prompt J.U27.
- **Tests:** grading tests for Unit 27 and an end-to-end test of lesson 1 on phone and desktop.

## A2 lessons: Unit 26, Lo quiero, lo compro (December 2, 2026)

`src/lib/curriculum/units/unit-26.ts`, 6 lessons (U26.L01–L06), from Unidad 26 of the A2 curriculum. First unit of Course A2.3.

- **What it teaches:** direct object pronouns (G41): *lo, la, los, las* before the conjugated verb, or attached to an infinitive or gerund (*lo voy a comprar / voy a comprarlo; estoy buscándola*), never in the middle; *la conozco, te llamo* for people. Then returns and sizes (*el ticket, la talla / el número, cambiar, devolver o regresar, no sirve, me queda chico*), following *lo* and *la* through a conversation about a blender, and doing your own return with *usted* (*fíjese que…*).
- **Language of explanations (CA2-3):** from this course on, explanations are in simple Spanish. «Translation on tap» is not built yet, so each explanation ends with a short **In English** note instead; feedback is in simple Spanish.
- **New concept:** G41. New error tags: `od-despues-del-verbo`, `od-genero`, `od-numero`, `od-en-medio`, `od-redundante`, `od-separado`, `od-persona`, `od-repeticion`, `le-por-lo`, `talla-numero`, `quedar-ser`.
- **Regional forms:** *leísmo* (*le veo* for a man, common in Spain) accepted with a note; *regresar* and *devolver*, *no sirve* and *no funciona*, *el ticket* and *el recibo* all accepted.
- **Also:** made-up shops and brand («Casa Lince», «Zapatería Paso Firme», «Turbomix»). Journal prompt J.U26.
- **Tests:** grading tests for Unit 26 and an end-to-end test of lesson 1 on phone and desktop.

## A2 lessons: Unit 25, Vidas, and the A2.2 course check (December 2, 2026)

`src/lib/curriculum/units/unit-25.ts`, 6 lessons (U25.L01–L06), from Unidad 25 of the A2 curriculum.

- **What it teaches:** years and numbers over a thousand (*mil novecientos siete, dos mil veintiséis, un millón de pesos, el siglo XXI*) and the stages of a life (*nacer, casarse con, graduarse, jubilarse, morir*); the phase verbs (G49: *empezar a, acabar de, volver a, dejar de*); story connectors (G127: *primero, después, al día siguiente, al final, por fin, cuando*); a graded biography of Frida Kahlo; the life of someone important to you (Journal), with a classmate's questions.
- **A2.2 course check (U25.L06):** reading (a cook's story, given as a transcript, and a short biography of Rodolfo Neri Vela), writing (two dictations where spelling and accent marks count, five interleaved past forms, and a 60–80-word holiday message) and written interaction (childhood and a trip). Reported skill by skill as *Logrado / Todavía no* at the end of the lesson, with the same 80 % rule (`A2_2_COURSE_CHECK` in `level-check.ts`).
- **Differences from the curriculum doc:** the check has 2 dictations instead of 6, 5 forms instead of 15, four reading questions instead of nine, and a 60–80-word message instead of 100–150; the Journal text asks for 70–100 words instead of 120–160. Both keep the lesson within 16 activities and the 600-character answer limit.
- **Facts about real people:** only well-documented dates and events (Frida Kahlo: 1907, polio, the 1925 bus accident, the mirror over her bed, 1929, the United States, the 1953 exhibition, 1954, the Casa Azul museum; Rodolfo Neri Vela: born 1952 in Chilpancingo, UNAM, a doctorate in England, Atlantis 1985, the Morelos II satellite, tortillas in space). A content reviewer should still check them [V].
- **New concepts:** G49 and G127. New error tags: `anio-calco`, `un-mil`, `miles-plural`, `millon-de`, `orden-numero`, `casarse-con`, `perifrasis-preposicion`, `segundo-verbo-conjugado`, `acabar-de-tiempo`, `despues-de`, `conector`; *ya llegué* for «I've just arrived» is accepted with a note (`otra-forma`).
- **Also:** it counts imperfect forms with the shared `IMPF` pattern in `units/a2.ts` (moved there with Unit 24). Journal prompt J.U25. *El camión* taught as «the bus» in Mexico.
- **Tests:** grading tests for Unit 25, course-check tests in `level-check.test.ts`, and an end-to-end test of lesson 2 on phone and desktop.

## A2 lessons: Unit 24, Cuando era niño (December 2, 2026)

`src/lib/curriculum/units/unit-24.ts`, 7 lessons (U24.L01–L07), from Unidad 24 of the A2 curriculum.

- **What it teaches:** childhood words (*la primaria, el recreo, la tiendita, la colonia, la prepa, las escondidas*); the imperfect (G38) only for its two clear uses (CA2-7): habits (*jugaba, comíamos, vivía*) and descriptions (*era, iba, veía, había*); *antes / ahora* and *ya no* with comparisons (G33 again). Then doña Rosa's memories (both past forms heard together, never chosen between: that contrast is B1), comparing childhoods with Beto, a journal entry and the unit check.
- **Accent marks count** in the check's dictations (*comíamos, trabajaba*).
- **New concept:** G38. New error tags: `imperfecto-terminacion` (*jugía, comaba*), `imperfecto-tilde`, `era-iba` (*seía, iía*), `antes-presente`, `preterito-por-habito`, `preterito-por-descripcion`; `habian` (*habían muchos árboles*) is accepted with a note, since it is heard widely in Mexico.
- **Regional forms:** *barrio* accepted with a note (*colonia* in Mexican cities).
- **Also:** journal prompt J.U24 «Cuando era niño/a».
- **Tests:** grading tests for Unit 24 and an end-to-end test of lesson 2 on phone and desktop.

## A2 lessons: Unit 23, De viaje (December 2, 2026)

`src/lib/curriculum/units/unit-23.ts`, 9 lessons (U23.L01–L09), from Unidad 23 of the A2 curriculum.

- **What it teaches:** travelling in Mexico (*la central, la taquilla, el boleto redondo, la caseta, la reservación, quedarse en*); the rest of the preterite (G37): spelling changes in *yo* (*llegué, busqué, empecé*), *-y-* (*leyó, oyó, se me cayó*) and the *-ir* stem change in *él / ellos* only (*pidió, durmió, se sintió*: «the sandal»); the weather in the past (*hizo calor, llovió, estuvo nublado*; closes C05-15); *hace* + time and *desde hace* (G40). Then a travel blog from Oaxaca, telling your last trip at the *sobremesa* (*usted* with the host, *tú* with her son), and the unit check.
- **Spelling and accent marks count** in the dictations (Lesson 2 and the check).
- **New concepts:** G37 and G40. New error tags: `ortografico-yo`, `y-entre-vocales`, `raiz-ir-preterito`, `clima-fue`, `lluvio`, `hace-for`, `hace-orden`, `llevar-gerundio` (accepted with a note: correct, practised later).
- **Regional forms:** *reserva* (outside Mexico) accepted with a note; *ticket* for a bus ticket flagged as a false friend (in Mexico it's a receipt); *empacar* and *hacer la maleta* both taught.
- **Also:** made-up bus line and hostel («Autobuses del Sur», «Hostal La Ceiba»); real places (Monte Albán, San Bartolo Coyotepec). Journal prompt J.U23.
- **Tests:** grading tests for Unit 23 and an end-to-end test of lesson 4 on phone and desktop.

## A2 lessons: Unit 22, Fui, hice, tuve (December 2, 2026)

`src/lib/curriculum/units/unit-22.ts`, 7 lessons (U22.L01–L07), from Unidad 22 of the A2 curriculum.

- **What it teaches:** the frequent irregular preterites (G36), grouped by stem: *fui, fue* for both *ser* and *ir* (and *¿Cómo te fue?*); stems in *-u-* and *-i-* (*tuve, estuve, pude, puse, supe, hice/hizo, quise, vine*) with endings that carry no accent mark; *dije, traje* (*-eron* after *j*); *di, vi*. Then an interleaved round with the regular forms, a wedding in Morelia (the *víbora de la mar*, a long speech, mariachis at midnight), telling a special day to a curious friend, the Journal «El mejor día del año» (JO), and the unit check.
- **Accent marks count** in the dictations of Lesson 4 and the check (shared `strictAccents` helper, now in `units/a2.ts` with `PRET`, `IRR_PRET` and `PAST_MARKER`, used by Units 21 and 22).
- **New concept:** G36. New error tags: `irregular-regularizado`, `tilde-irregular`, `jieron`, `ser-ir-pret`, `di-vi-tilde` (accepted with a note), `ir-a`, `ortografia-hizo`.
- **Differences from the curriculum doc:** the interleaved round has 8 forms, a rewrite and 3 dictations (not 20 forms and 6 dictations) and the check has 5 forms and 2 dictations (not 15 and 5), to keep each lesson within 16 activities; the forms come back in reviews.
- **Also:** Journal prompt J.U22 «El mejor día del año».
- **Tests:** grading tests for Unit 22 and an end-to-end test of lesson 2 on phone and desktop.

## A2 lessons: Unit 21, ¿Ya comiste? (December 2, 2026)

`src/lib/curriculum/units/unit-21.ts`, 8 lessons (U21.L01–L08), the first unit of Course A2.2 *Lo que pasó*.

- **What it teaches:** past time words (*ayer, anoche, antier, la semana pasada, hace dos días*), the regular preterite of *-ar* and *-er/-ir* verbs (G35), the accent mark that separates *hablo* from *habló* (F23 applied), and *ya / todavía no* with the preterite, the Mexican way to ask about the recent past (*¿Ya comiste?*, G39). Then Ana's Saturday (a story with a lost phone), a Monday chat at the office with reactions (*¡Qué padre!*), and the unit check.
- **Accent marks count (M5)** in Lesson 4 and in the unit check's dictations: there the form without the accent mark is marked wrong with the tag `preterito-tilde` (it's another word), instead of being accepted with a note as elsewhere.
- **New concepts:** G35 and G39. New error tags: `presente-por-pasado`, `preterito-ar-en-er`, `preterito-tilde`, `ya-todavia`, `hablastes` (accepted with a note: heard a lot, not standard), `persona-preterito`, `salgue`, `imperfecto-por-preterito`, `pasado-concordancia`, `hace-atras`.
- **Regional forms:** *¿Has comido?* and *ya he terminado* (Spain) accepted with a note; *ayer noche* accepted as another country's form; *antier* taught as Mexican with *anteayer* shown; *regresar algo* = to give back.
- **Also:** Journal prompt J.U21; dictations carry a `listen` version and become real dictation once reviewed audio exists.
- **Tests:** grading tests for Unit 21 (including the strict accent marks) and an end-to-end test of lesson 4 on phone and desktop.

## A2 lessons: Unit 20, Mi gente, and the A2.1 course check (December 2, 2026)

`src/lib/curriculum/units/unit-20.ts`, 8 lessons (U20.L01–L08), from Unidad 20 of the A2 curriculum.

- **What it teaches:** relationships (*novio, pareja, compañero de trabajo, vecino, conocido, suegro, cuñado*) and the compadrazgo; the long possessives (G34: *es mío, la tuya, un primo mío*, and *es de ella* as the usual Mexican choice over *suyo*); *saber* or *conocer* and the personal *a* (G48, two lessons); *ser* for where and when an event takes place (G126); a quinceañera invitation and a conversation between two cousins; answering an invitation with your compadre (congratulate, explain with *es que*, ask details, say who you're bringing) and a card.
- **A2.1 course check (U20.L08):** reading (a podcast transcript, a wedding invitation, two gyms), writing (7 interleaved forms from Units 16–20, a sentence and a 60–80-word paragraph) and written interaction (a coworker's invitation). It is reported skill by skill as *Logrado* / *Todavía no* at the end of the lesson, with the same 80 % rule as the A1 level check (`A2_1_COURSE_CHECK` in `level-check.ts`). Listening joins once reviewed audio exists; speaking stays practice.
- **Differences from the curriculum doc:** the check has 7 interleaved forms instead of 12, and the paragraph asks for 60–80 words instead of 80–120, so the lesson stays within 16 activities and the 600-character answer limit. The *Me* page still shows only the A1 level check result; the A2.1 result shows at the end of the lesson.
- **New concepts:** G34, G48, G126, P19. New error tags: `posesivo-concordancia`, `posesivo-articulo`, `posesivo-de-mi`, `suyo-ambiguo`, `saber-conocer`, `a-personal-omitida`, `a-personal-con-cosa`, `a-el`, `esperar-por`, `ser-estar-evento`.
- **Regional forms:** *echo de menos* (Spain) and *me da vergüenza* accepted with a note; *le hablo a mi jefe* accepted as Mexican for «I call»; *cachucha* for cap.
- **Also:** Journal prompt J.U20; a new test checks that every answer pattern in every unit is a valid regular expression (a bracket inside a reading key had silently broken one pattern while writing this unit).
- **Tests:** grading tests for Unit 20, course-check tests in `level-check.test.ts`, and an end-to-end test of lesson 5 on phone and desktop.

## A2 lessons: Unit 19, Comparar (December 1, 2026)

`src/lib/curriculum/units/unit-19.ts`, 8 lessons (U19.L01–L08), from Unidad 19 of the A2 curriculum.

- **What it teaches:** *más / menos … que* and *más de* with numbers, *tan … como* and *tanto/a/os/as … como*, the four irregular comparatives (*mejor, peor, mayor, menor*), the superlative (*el más barato de…*) and *-ísimo* with its spelling changes (*riquísimo, larguísimo*), then *qué* or *cuál* (G125). A reading comparing two flats, a listening comparing Monterrey and Guadalajara (transcript until reviewed audio), a phone-shop scenario with made-up models, and the unit check.
- **New concepts:** G33 and G125. New error tags: `comparativo-de-que`, `mas-mejor`, `tan-que`, `tanto-tan`, `superlativo-en`, `que-cual`, `cual-plural`, `comparativo-concordancia`, `mejor-adverbio`, `que-mi`, `muy-isimo`, `ortografia-isimo`.
- **Regional forms:** *¿Cuál película…?* (cuál + noun) is accepted with a note: common in Mexican speech, *qué* in writing.
- **Also:** Journal prompt J.U19 «Dos lugares».
- **Tests:** grading tests for Unit 19 and an end-to-end test of lesson 5 on phone and desktop.

## A2 lessons: Unit 18, ¿Qué estás haciendo? (December 1, 2026)

`src/lib/curriculum/units/unit-18.ts`, 7 lessons (U18.L01–L07), from Unidad 18 of the A2 curriculum.

- **What it teaches:** *estar* + gerund (G32), irregular gerunds (*leyendo, durmiendo, diciendo*), the pronoun with a gerund (*estoy bañándome*), and when not to use the progressive (habits, states like *tener*, and never for future plans). Then the phone in Mexico (P07: *¿Bueno?, ¿De parte de quién?, Habla…, Ahorita no está, Te marco*), *ahorita / al rato / ahorita no* (P08, now produced), three voice messages, a call to leave a four-piece message, and the unit check.
- **New concepts:** G32 and P07. New error tags: `progresivo-sin-estar`, `gerundio-irregular`, `gerundio-concordado`, `iendo-en-ar`, `progresivo-futuro`, `progresivo-estado`, `progresivo-habito` (accepted with a note: correct in Mexico for something temporary), `registro-telefono`, `ahorita-ambiguo`, `recado-incompleto`.
- **Regional forms:** *¿Aló?* and *¿Diga?* are labelled as other countries' correct forms; *Soy Sam* on the phone is accepted with a note (*Habla Sam* is usual).
- **Also:** Journal prompt J.U18; voice messages are transcripts and phone numbers are read in words until reviewed audio exists (then they're played).
- **Tests:** grading tests for Unit 18 and an end-to-end test of lesson 3 on phone and desktop.

## A2 lessons: Unit 17, Lo que puedo y quiero (December 1, 2026)

`src/lib/curriculum/units/unit-17.ts`, 8 lessons (U17.L01–L08), from Unidad 17 of the A2 curriculum.

- **What it teaches:** verbs irregular only with *yo* (G123: *hago, pongo, salgo, traigo, doy, veo*), the three stem-change «boots» (G30: *e → ie*, *o → ue* and *jugar*, *e → i*, plus *decir* and *venir*), with *nosotros* outside the boot; *pedir* or *preguntar*. L05 mixes every pattern with regular verbs (interleaved practice, M7). L06 is a group chat making plans, to understand (polite refusals: *es que…, a lo mejor, ¿y si mejor…?*), L07 a written negotiation, L08 the unit check.
- **New concepts:** G123 and G30. New error tags: `yo-irregular-regularizado`, `go-en-otras-personas`, `bota-nosotros`, `sin-cambio-de-raiz`, `cambio-de-mas`, `pedir-preguntar`, `rechazo-sin-razon`, `salir-de`, `ortografia-gu`, `falso-amigo`.
- **Shared A2 builders:** `units/a2.ts` (whole-word counting in paragraphs, paragraphs, times, days, dictations that wait for reviewed audio); Unit 16 now uses it too.
- **Also:** Journal prompt J.U17; listening as transcripts and speaking as practice, as in Unit 16. The vulgar regularised form of *pedir* is only mentioned in a note, never shown (CU5).
- **Tests:** grading tests for Unit 17 and an end-to-end test of lesson 2 on phone and desktop.

## A2 lessons: Unit 16, Mi rutina (December 1, 2026)

The first A2 unit is built from docs/SOBREMESA_CURRICULO_MAESTRO_A2.md (Unidad 16), the same way as Units 1–15: `src/lib/curriculum/units/unit-16.ts`, 9 lessons (U16.L01–L09).

- **What it teaches:** the routine as words (*me levanto, me baño, me visto*), reflexive verbs for every person (G31), the pronoun with a second verb (*me voy a bañar / voy a bañarme*), *ponerse / quitarse* with *la*, not *mi*, frequency (*siempre, a veces, nunca*, both *nunca* patterns) and adverbs in *-mente* (G46). Then a nurse's routine to understand, the flatmate scenario with the Journal text *Un día normal*, and the unit check (one day after L08).
- **New concepts:** G31 and G46 in `concepts.ts`. New error tags for review: `reflexivo-sin-pronombre`, `reflexivo-concordancia`, `pronombre-en-medio`, `pronombre-duplicado`, `posesivo-con-ropa`, `nunca-no-antepuesto`, `mente-desde-masculino`, `letra-enie`.
- **A2.1 language (CA2-3):** activity instructions are short Spanish blocks (*Escribe, Completa, Lee y contesta, Ordena*); explanations and feedback stay in English. The curriculum's «translation on tap» for instructions is not built: the blocks used are ones learners have seen since A1.
- **Listening (CA2-11):** the curriculum's audios (the mother dressing her children, the survey, Rocío, the baker) are transcripts read on the page; dictations are written from an English sentence and switch to real dictation once a reviewed clip exists (the audio script `guion.json` is regenerated). Speaking stays practice (M6).
- **Also:** Journal prompt J.U16; the Journal now falls back to the last unit's prompt instead of a fixed U15; Tu camino shows A2 with its first unit (four levels left «In preparation»).
- **Tests:** unit tests for the key grading rules of Unit 16; an end-to-end test of the Unit 16 page and lesson 2 on phone and desktop; the Tu camino test updated.
- **Next:** Unit 17 (*Lo que puedo y quiero*), then the rest of A2 unit by unit.

## A2 master curriculum (December 1, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_A2.md` details A2 lesson by lesson, the way
Tarjeta 05 did Pre-A1 and A1. Documentation only: no code, database, screens or
design changed.

### What it contains

- 16 units (U16–U31, numbering continues from A1) in the three Tarjeta 04
  courses, **116 lessons**, each with the 14 fields:
  - A2.1 «Mi rutina y mi gente», Units 16–20, 40 lessons (reflexives, stem
    changes, irregular *yo*, progressive, phone calls, comparisons,
    *qué/cuál*, *saber/conocer*, personal *a*);
  - A2.2 «Lo que pasó», Units 21–25, 37 lessons (preterite regular,
    irregular, spelling and stem changes; imperfect for habits and
    descriptions only; years; connectors);
  - A2.3 «Resolver la vida diaria», Units 26–31, 39 lessons (object
    pronouns, commands and polite requests, *por/para*, indefinites,
    requirements, notices, notes and emails, A2 level check).
- Cross-cutting sections: path (§5), grammar (§6), pronunciation (§7),
  vocabulary (§8), speaking and scenarios (§9), assessment (§10), Mexican
  Spanish (§11), CEFR (§12), mapping from every Tarjeta 04 A2 lesson (§13),
  quality check (§14), review, decisions and limits (§15).

### Decisions (recommendations applied, CA2-1 to CA2-14)

Units U16–U31; 116 lessons (11 two-concept lessons split, 12 new ones);
instructions move into Spanish across A2; new codes G123–G127; weather
returns in U23 (closes C05-15); imperfect without the preterite contrast
(that is B1.1.1); scripted scenarios until the AI tutor; no real brands;
A1 thresholds reused; course and level checks «Logrado / Todavía no» at
80 %; one inference question per text; higher-level forms only as
receptive chunks; frequent Mexican non-standard forms accepted in
comprehension. Addie can change any of them; until then lessons follow them.

### Still to do

- Specialist review of every [V] item (§15.1).
- Listening lessons count as AU only once their audio passes review (audio is
  paused until Azure is set up); until then the script is offered as reading.
- A2 writing rubric (M3) and calibration of thresholds.

---

## AI tutor Phase A: your data and the tutor's foundation (December 1, 2026)

Addie approved the tutor plan (https://claude.ai/artifact/Uce9j3PGh5A2bbRLoxXMLJ)
on Dec 1: Claude Opus 5.5 (`claude-opus-5-5`), a $25 monthly spend cap set in
the Claude Console, learner opt-in before any text is sent, and tutor messages
deleted after 90 days. Phase A builds everything that needs no API key and
makes no AI call.

### What was built

- **Your data (Me → Settings → Tus datos).** "Download all my data" saves one
  JSON file with everything stored about the learner (account email, study
  days, lessons, evidence, cards, journal with versions, preferences, consents
  and all tutor tables). "Delete everything…" asks the learner to type
  *borrar*, then deletes the learner row (every table cascades), their
  rate-limit rows and the cookie, and removes the Firebase sign-in (or signs
  out if Firebase refuses). Blueprint item 24 requires this before the tutor.
- **Consents** (`consents` table, kinds `tutor` and `journal_feedback`):
  stored, merged on sign-in (the latest choice wins), exported and deleted.
  The switch itself appears with the tutor in Phase B, so there is no
  placeholder control now.
- **Tutor tables** (`tutor_sessions`, `tutor_messages` with `expires_at` =
  90 days, `tutor_memory` capped at 1,200 characters, `tutor_usage` for
  tokens and cost). All additive migrations. `src/server/tutor/store.server.ts`
  holds sessions, messages, memory, usage, daily limits (40 tutor turns and
  10 journal feedbacks per learner per day) and the sign-in merge.
- **Daily cleanup**: `netlify/functions/tutor-cleanup.mts` deletes expired
  tutor messages every day.
- **Privacy guard** (`src/lib/tutor/privacy.ts`): masks email addresses and
  refuses to send anything containing the learner id, email, Firebase id or IP.
- **Context builder** (`src/server/tutor/context.server.ts`): what the tutor
  will know, all from the structured curriculum and real progress: level,
  current unit, concepts and words taught, recurring error tags (twice in 30
  days, regional variants excluded), skill results and the memory summary.
- **Evaluation set** (`src/lib/tutor/eval-cases.ts`): 160 cases in 8
  categories (real errors, valid Mexican and regional variants, untaught
  grammar, restraint, off-level requests, grounding, off-topic, prompt
  injection). A unit test checks every correction it demands is an error tag
  the curriculum already uses at or before the learner's unit.

### Tested

Typecheck, all 313 unit and database tests (19 new), the build and bundle
check, and the e2e specs for lessons and your data on phone and desktop.

### Still to do

- Phase B needs the API key in Netlify first (plan section 6). It brings the
  first AI calls: the eval runner, journal feedback with the opt-in switch,
  and the updated Journal privacy note (it says entries are never sent to an
  AI service, true until Phase B).
- Phases C and D (scenes, explanations) follow the plan.

## A1 level check: «Logrado / Todavía no» skill by skill (December 1, 2026)

Curriculum §11.3 (U15.L12), CU3 (per-skill levels), M2 (nothing locked), M6,
M9. The A1 level check already existed as a lesson; it now reports its result
skill by skill, with no overall score.

### What was built

- **Pass mark: 80% per skill**, the same as the skip check (decided by the team
  as a minor item under project rule 11; calibration with real data is still
  [P]). Reading 6 of 7, writing 2 of 2, written interaction 4 of 4.
- **Finished screen of U15.L12**: a "Skill by skill" list. Each counted skill
  shows «Logrado · A1» or «Todavía no» with "x of y right"; a «Todavía no» says
  what to reinforce and links the unit (13, 14 or 15). Listening shows that it
  joins once reviewed audio is ready; speaking shows practice-only (M6).
- **Me → Progreso**: "Comprobación de nivel A1" with the latest result per
  skill, once the check has been answered at least once, and a link to it.
- Shared rules moved to `src/lib/curriculum/checks.ts` (pass mark, early
  settle, latest settled attempt); the skip check uses them unchanged.
  `src/lib/curriculum/level-check.ts` holds the parts (client-safe, ids only);
  `src/server/level-check.server.ts` recomputes the result from evidence. No
  migration, nothing new stored.

### Tested

- Unit: parts cover exactly the graded activities of U15.L12, no multiple
  choice, 80% edges (6/7 yes, 5/7 no; any miss in 2- and 4-item parts),
  unfinished part has no result, latest attempt wins across retakes.
- End-to-end: the whole check in a browser with one interaction answer wrong:
  reading and writing «Logrado», interaction «Todavía no» with its link, the
  same on Progreso, no side scroll at phone width. Full unit/db suite, build,
  bundle check and the lesson, placement and navigation e2e specs pass.

### Not done

- A «Todavía no» part should be retried with a **new version** (curriculum
  §11.3); only one version exists, so "do this lesson again" repeats it.
- The interval before a retry is a suggestion ("a few days"), still [P].
- The skill levels don't yet change a displayed level anywhere else (Tu camino
  shows no per-skill level).

---

## Session length: short, standard or long (December 1, 2026)

Blueprint §4.4, §8.5, §12.2; Tarjeta 02 S3 (acceptance a and c); decision R5
(preferences table). Learners with little time or concentration choose how long
they have, and the app fits itself to it. Never a daily goal.

### What was built

- **The choice.** Short (about 5 minutes), standard (about 15, the default) or
  long (about 30), the blueprint's starting values. On Inicio as a quiet
  "Time today: 5 · 15 · 30 min" row under the one next step, and in
  Me → Ajustes ("Tu tiempo") with what each length holds. Saving is immediate,
  with a saved / error message; a failed save puts the old choice back.
- **Lessons.** Once the chosen time has been used in a sitting, the player
  offers "Un buen lugar para parar" between two steps (never mid-activity,
  never right before the wrap-up): "Stop here" goes to Inicio with the place
  saved; "Keep going" continues and isn't asked again that sitting. The
  finished screen then makes "Done for now" the main button, with the next
  lesson beside it. On Inicio, when the next lesson is longer than the time,
  a line says you'll do part of it and can stop after any step.
- **Review.** Repaso rounds are 5 / 8 / 12 items and lesson warm-ups at most
  2 / 3 / 4 (still none with fewer than 2 due). The Repaso header and Inicio's
  review card show the chosen minutes; the summary suggests stopping once the
  time is used.
- **The sitting** (how long you've been studying) is kept only in the browser:
  it starts with the first lesson or review step and ends after a quiet half
  hour. If browser storage is blocked, nothing breaks; there's just no stop
  suggestion.

### Database

New table `learner_preferences` (migration 20261201190000, additive, sorts
after every applied migration): one row per learner who chose, holding
`session_length`. Signing in brings a signed-out choice into the account (the
more recent choice wins); resetting progress keeps it; deleting a learner
deletes it. Saving is rate limited (30 a minute per learner).

### Tested

tests/db/preferences.test.ts (10: default, saving, constraint, isolation,
reset, sign-in merges, round and warm-up sizes per length),
tests/unit/session-length.test.ts (6), tests/e2e/session-length.spec.ts
(5, phone and desktop: choose on Inicio and Ajustes, keyboard, stop point once,
stop and resume at the same step, standard not interrupted). Full unit,
database and browser suites, typecheck, build and bundle check.

### Still incomplete

- One length for every day: choosing 5 minutes on Inicio stays until changed
  (a "just for today" choice would need the learner's local date on the
  server; not built).
- The welcome flow that asks for it on first visit doesn't exist yet; new
  learners get standard and see the choice on Inicio.
- Inicio's next-step chooser doesn't yet swap a lesson for a short review on
  short days (Blueprint §4.4 step 2); lessons simply pause part-way.
- Per-skill «Logrado / Todavía no» for the A1 level check: built separately
  (see its section above).

---

## The Journal (December 1, 2026)

Blueprint §10.3 and §14 item 25; Tarjeta 02 §15 and S16; decision R4 (tables).
The Journal tab is now a real, private writing space, replacing the
"isn't open yet" page.

### What was built

- **Journal tab (/journal).** One main action: "Write today", with a prompt for
  the learner's current unit (the unit of their next lesson), "Another idea"
  (earlier units' prompts only, never later ones) and "Write freely instead".
  Unfinished drafts, then saved entries by date, with search once there are
  five or more. Empty state "Your first entry". No word counts, goals, streaks
  or reminders.
- **Prompts.** src/lib/curriculum/journal-prompts.ts, one per unit (U01–U15),
  server-only. Pre-A1 prompts stay at word and phrase level (C05-M1); A1
  prompts ask for sentences and short texts.
- **Writing (/journal/nueva, /journal/$entryId).** Draft autosaves two seconds
  after typing stops and when the tab is hidden or left; resumes on any device
  with the same sign-in. A copy stays in the browser until the server has it,
  and is offered back after a failed save. "Save entry" keeps a version each
  time; earlier versions stay readable. Edit, "go back to the saved version",
  delete (asks once, inline). Spanish letter keys as in lessons.
- **From lessons.** Lesson Journal tasks (activity type JO: U12.L12, U14 ×4,
  U15 ×2) save the learner's text as an entry with the task's prompt, in the
  same transaction as the answer; a copy of the model text is not saved. The
  lesson feedback links to it, and the lessons no longer say "keep a copy".
  The lesson-finished screen offers "Write about it in your journal" with the
  unit's prompt.
- **Privacy.** Every query is filtered by the learner's own id; another
  learner's entry id behaves like one that doesn't exist. Nothing is sent to
  any outside service. "Download my journal" (.txt). Signing in moves entries
  to the account; resetting progress leaves the Journal alone (it's writing,
  not progress). Rate limit: 60 Journal saves a minute per learner.
- **Database.** Migration 20261201160000_journal: new tables journal_entries
  and journal_versions. Additive only; no existing table or row changes.

### Tested

- tests/db/journal.test.ts (16): prompts per level, drafts, save and versions,
  discard, delete, limits, export, privacy between learners, lesson tasks
  (incl. retried request and copied model), reset, sign-in merge. Full
  `npm test`: 264 passed.
- tests/e2e/journal.spec.ts on phone and desktop: empty state, write → leave →
  resume → save → edit → versions → delete, download, failed save with the
  text kept and restored, unknown entry, friendly load error, no side scroll.

### Not built yet

- Checking prompted Journal-tab entries by their target items (recording
  evidence); today only lesson Journal tasks are checked, in the lesson.
- The "Saved" words list (FQ11), AI feedback (needs R24 consent and the tutor),
  monthly "how your writing has grown" summaries, account-wide data export and
  account deletion (item 24).

## The check to skip Pre-A1 (December 1, 2026)

Decision D3 (Master Blueprint §4.5; Tarjeta 05 U09.L08 skip mode and §6.4):
someone who already reads Spanish can take a short check and start further
along. Optional, can't be failed, locks nothing (M2).

### What was built

- **The check (/comprobacion).** Full screen, about 10–12 minutes. The same six
  parts as the course-mode final check of Pre-A1 (letters and sounds;
  syllables and accent marks; reading; words; word types and agreement;
  greetings and introductions), 3–4 items each, 20 in all, all new material.
  Typed answers only: no options, models or hints. Content in
  src/lib/curriculum/placement.ts (server-only).
- **Early end.** A part stops once its result can't change (D3: «termina antes
  si el resultado ya es claro»), so a true beginner is done in a few minutes.
- **Result by part.** A part is achieved at the course-mode threshold, at least
  80 % right (with 3–4 items that means all right). A unit is placed out when
  every part covering it is achieved. Inicio, Tu camino, unit pages and Repaso
  then skip placed-out units when they suggest the next lesson. A part not
  achieved recommends its own units (e.g. Units 3–4 for accent marks), not
  Unit 1. The result page always offers Unit 10 directly as well.
- **Honest evidence.** Each answer is one ordinary evidence event (lesson id
  PA.SALTO, its real activity type), so it feeds mastery exactly like the same
  answer in a lesson: one success on one day, never mastery by itself. Placing
  out writes no mastery; the units are «assumed», labelled "Placed out", and
  stay open.
- **Pause and resume.** The place is saved after every answer (lesson_progress
  row PA.SALTO). Taking it again is possible; each part keeps its earlier
  result until it is redone.
- **Offered gently.** One quiet line under the next-lesson card on Inicio while
  the next lesson is in Foundations and the check isn't finished, and a line
  under Foundations on Tu camino (or the result once taken).
- No database migration.
- Also fixed: U09.L08 a15 (sign-up introduction) only accepted the example name
  «Ana» because its case-sensitive pattern began in lower case; any
  capitalised name now works.

### Tested

Unit tests (tests/unit/placement.test.ts: content rules, grading, threshold,
early end, retakes), database tests (tests/db/placement.test.ts: evidence,
resume, early end, placement, retake, reset) and browser tests on phone and
desktop (tests/e2e/placement.spec.ts). Full unit, database and browser suites,
typecheck, build and bundle check pass.

### Still incomplete

- The 80 % threshold and part length follow the curriculum but need
  calibration by an assessment specialist [V] and Addie's approval [P].
- No listening items yet: dictation in parts 1–2 is shown in writing until
  reviewed audio exists; the listening part (AU) waits for audio.
- "If a gap shows up later, the app offers the missing lesson": not built.
  Placed-out units' words also don't enter Repaso until their lessons are
  done (review only uses lessons the learner reached).
- Placement above A1 (e.g. skipping A1.1) is not built; D3 covers Pre-A1 only.

---

## Typed review and the lesson warm-up (December 1, 2026)

Blueprint §5.2 step 0 and §8 (Phase 1 item 16, first part): review that
brings learned material back through typed activities, not cards.

### What was built

- **Practice bank.** Every lesson activity answered by typing, with no model
  to copy, that can count toward mastery (type the Spanish, type the meaning,
  reading questions, scenario turns, own sentences): about 1,350 activities
  from Units 1–15. Never multiple choice, word banks, copying, spoken answers
  or long texts. Steps that lean on the one before («Same message…», «Now…»)
  stay in their lesson.
- **Only what the learner has reached.** Finished lessons, and the steps
  already done in a lesson in progress. Review never previews a lesson.
- **Varied.** A due concept comes back through a different activity type than
  last time where there's one, then a different context (activity).
- **Lesson warm-up.** A lesson started fresh opens with 2–3 due items (the
  concepts the lesson builds on first, never its own steps), with "Skip to
  the lesson". No warm-up when fewer than 2 are due, when the lesson is being
  resumed, or within an hour of other review answers.
- **Repaso (/repaso).** A full-screen round of up to 8 items: due items first
  (ranked, never a backlog after a break), then extra practice on concepts not
  mastered yet. "Another round" for a longer session. Linked from Inicio, and
  it is the next step on Inicio once every built lesson is finished.
- **Evidence.** Each answer is graded on the server and stored as one evidence
  event with its activity id and no lesson id. Mastery rules are unchanged: a
  right independent answer counts like in a lesson, a hint makes it practice
  with help, answering before a concept is due leaves its schedule alone, a
  miss brings it back sooner. Review answers are study days for the racha.
  Lesson positions are never moved by review.
- No database migration. The lesson player's answer screens moved into a
  shared component (src/components/lesson/Graded.tsx) used by both.

### Tested

New database tests (tests/db/practice.test.ts, 17) and browser tests on phone
and desktop (tests/e2e/review.spec.ts); the full unit, database and browser
suites, typecheck, build and bundle check pass.

### Still incomplete

- Review uses only typed activities that already exist in lessons; reading or
  listening passages built for review, and sentence-writing prompts generated
  per concept, come later. Listening review waits for audio.
- Spoken practice: none yet; it stays practice-only (M6) when it arrives.
- Session length setting (short/standard/long) is not built; rounds are 8.
- Per-skill Logrado / Todavía no display and saving texts (Journal) are not
  part of this work.

---

## Pronunciation guides (November 24, 2026)

Every card has a `say` field: an English-reader respelling of the Spanish,
shown under the word on the study screen. The audit found 981 guides teaching
Spanish *v* as English *v*. This pass reviewed all 6,697 guides, not only
those.

### How the review worked

1. A script read every card's Spanish and its guide, split both into words,
   and converted each into sounds using Mexican Spanish rules (b = v, seseo,
   j/ge/gi as *h*, ll = y, x in México as *h*, *tl* kept together, silent h,
   stress from the written accent or the default rule).
2. Each guide's sounds, syllable count and stressed syllable were compared
   with the Spanish. 5,048 distinct word guides matched; every mismatch was
   read by hand.
3. Corrections were made word by word. Words with a genuine or widely heard
   alternative (see "Kept on purpose") were left alone.

### What was fixed (1,698 cards changed in 12 content files)

| Problem | Cards | Example (before → after) |
|---|---|---|
| Spanish *v* written as English *v* | 989 | por favor: `por fah-VOR` → `pohr fah-BOHR` |
| Bare vowels an English reader says wrong (*per*, *TAR*, *nos*) | 696 | buenas tardes: `BWEH-nas TAR-des` → `BWEH-nahs TAHR-dehs` |
| One-syllable sounds split into two (-ción as *see-OHN*, -io as *ee-oh*, *bee-EH*, *eh-oo*) | about 95 | canción: `kahn-see-OHN` → `kahn-SYOHN`; criterio: `kree-TEH-ree-oh` → `kree-TEH-ryoh` |
| Wrong stressed syllable | a few | vacaciones: `vah-kah-syoh-NEHS` → `bah-kah-SYOH-nehs`; cliente: `KLEE-ehn-teh` → `klee-EHN-teh` |
| *x* in México and mexicana read as *ks* | 6 | `MEHK-see-koh` → `MEH-hee-koh` |
| Other wrong sounds | about 12 | ejercicio `ek-sehr-SEE-syoh` → `eh-hehr-SEE-syoh`; clic `klees` → `kleek`; hay / aire written `AY` (reads as "say") → `EYE` |
| *tl* split the Spain way | 2 | atletismo `aht-leh-TEES-moh` → `ah-tleh-TEES-moh`; chipotle → `chee-POH-tleh` |
| Numbers left as digits | 21 | `deh 24 OH-rahs` → `deh bayn-tee-KWAH-troh OH-rahs`; phone numbers read in pairs, the Mexican way |
| Guide stopped partway through the phrase | 8 | ¿me ayuda, por favor?: `meh ah-YOO-dah` → `meh ah-YOO-dah, pohr fah-BOHR` |
| *-o / -a* pairs with only the masculine guide | 13 | contento / contenta: `kohn-TEHN-toh` → `kohn-TEHN-toh / kohn-TEHN-tah` |

Also fixed: the Spanish text of card `medio-adverbios-desafortunadamen-te`
read "desafortunadamen te"; it now reads "desafortunadamente". Its card id is
unchanged, so saved progress is kept.

No card ids, deck slugs, meanings, examples or notes changed, so no learner
progress is affected. No app code changed.

### Kept on purpose

- **-uir verbs and a few hiatus words** (construir `kohns-troo-EER`,
  reunión, guion, confiar, enviar, prohibir, cliente): both one-syllable and
  two-syllable readings are normal in Mexico; the existing guides were kept.
- **reloj** `rreh-LOH`: the final *j* is usually silent in Mexico.
- **psicólogo** `see-KOH-loh-goh`: the *p* is silent in everyday speech.
- **English loanwords** (laptop, boiler, ticket, software, home office,
  streaming, coaching) keep a Mexican pronunciation of the English word.

### Added: a check that stops these errors coming back

`scripts/check-pronunciation.mjs` reads every content file and fails if any
guide uses English *v*, *th*, *z*, English *j*, digits, *-ción* as
*see-OHN*, *ks* in México, a bare vowel, or *sh* outside the allowed words.
Run it with `node scripts/check-pronunciation.mjs`. It has no dependencies,
so it can be added to the test suite and CI when those exist.
The README's "Editing content" section now states the respelling rules.

### What was tested

- `node scripts/check-pronunciation.mjs`: 6,697 guides checked, 0 problems.
  On the old content it reports 1,595 cards with problems (989 of them for
  English *v*), so the check really catches them.
- The phonetic comparison script, run again on the corrected content: the
  only differences left are the "Kept on purpose" words, the two-stress
  *-mente* adverbs and *gmail*.
- `npm run typecheck` and `npm run build`: both pass.
- Study screen in the browser at 320 px, 375 px and 1280 px with the longest
  new guide (a phone number): it wraps inside the card, with no horizontal
  scrolling.

### Rate limits and security headers (Phase 0 item 4, decision R21)

- **Rate limits** live in the database (table `rate_limits`, fixed windows).
  Starting limits, in `src/server/rate-limit.server.ts`:
  - 60 answers a minute per learner;
  - 600 answers a minute per IP address (a school or office shares one);
  - 30 new learners an hour per IP;
  - 20 sign-ins every 10 minutes per IP;
  - 10 progress resets an hour per learner.

  Going over returns HTTP 429 with "You're going a little fast. Wait a minute
  and try again; nothing was lost." Old windows are pruned after a day.
- **Security headers** on every page: Content-Security-Policy (allowing only
  this site, Google Fonts and Firebase sign-in), X-Frame-Options DENY,
  nosniff, Referrer-Policy, Permissions-Policy (microphone for this site only)
  and HSTS. The CSP is set by request middleware (`src/start.ts`), enforced
  in production and report-only in development; the others are also in
  `netlify.toml`.
- If a real learner is ever blocked, raise the number in `LIMITS`; no
  migration is needed.

### Still incomplete

- **No audio.** A written respelling cannot teach the softer *b* between
  vowels, the tapped *r*, or vowel quality on its own. Recorded or
  high-quality Mexican Spanish audio remains part of the roadmap.
- **No pronunciation lessons.** There is still no unit on letters and sounds,
  syllables and stress that explains these respellings to a beginner (for
  example, that `b` between vowels is softer than English b).

### Decisions for Addie

1. **pijama**: the guide says `pee-YAH-mah` (the *piyama* pronunciation, common
   in Mexico). The standard reading is `pee-HAH-mah`. Keep, or show both?
2. **mexica**: the guide says `meh-SHEE-kah`, as many Mexicans and historians
   say it; the dictionary reading is `meh-HEE-kah`. Kept, since the card's
   note explains it.
3. **gmail**: now `YEE-mayl`, a best guess at the usual Mexican reading.
4. **Case number 48217**: written as one full number (*cuarenta y ocho mil
   doscientos diecisiete*). Call-centre staff often read such numbers digit by
   digit instead. Say if you prefer that.

---

## Honest progress, racha, errors, performance and tests (November 24, 2026)

Phase 0 items 1–3 and 5, and Phase 1 items 6–7, of the build phases in
`docs/MASTER_PRODUCT_BLUEPRINT.md`. One pull request, one commit per area of
work is not practical here because the areas share the same files, so the PR
description lists each area separately.

### What was fixed

**Progress no longer overstates learning.**
- Answering a card before it is due (re-running a session, the extra pass)
  is now *practice*: it is saved and counted in accuracy, but it never moves
  the card up. Before, a card could reach the top box in a few minutes.
- Multiple choice can lift a card only to *Asentado* (box 2). It never adds
  recall evidence.
- The top box needs successful recall on at least 3 different days, and
  "Too easy" can no longer jump straight into it.
- A miss still always counts and brings the card back in 10 minutes.
- Following the approved blueprint (section 7 and Phase 0 item 1), deck
  study is now shown as **review strength**, not mastery: self-graded
  flashcards and multiple choice never count toward mastery. The top box is
  renamed *Dominado* → *Arraigado* ("rooted"), "mastered" wording is gone from
  every screen, and the progress page says plainly that mastery will be
  measured in lessons.
- Existing progress saved before these rules: boxes are left exactly as they
  were, but a card in the top box shows as *Sólido* until it has recall on 3
  different days (calculated from the learner's past answers).

**The racha pauses instead of resetting.** It counts every day the learner
has studied and never drops back. After a break the home and progress pages
say "Paused. It picks up whenever you're back"; nothing says "study today to
keep it". The progress page also shows "this week: n of 7 days" in place of
"best run". Existing learners' racha is counted from their full history, so
anyone whose old streak was reset gets those days back.

**The activity grid uses the learner's own date**, not the server's UTC date.

**No raw errors reach learners.** Every server function now catches
failures, writes the full detail (SQL, stack trace) to the server log with a
6-character reference, and sends the page a plain message. Every route has a
friendly error screen with "Try again" and "Back to the decks", and a
not-found page. A failed answer save keeps the learner's place and says so;
a failed reset says nothing was erased. The browser console still logs the
details for debugging.

**Account-link failures are visible.** If sign-in works but linking progress
to the account fails, the account button shows a dot and the menu explains it
with a "Try again" button.

**Pages load only the cards they need.** All 6,697 cards used to be bundled
into a 2.5 MB script (767 KB compressed) that every page downloaded. Now:
- the browser bundle has no card content at all (largest script 295 KB,
  94 KB compressed, mostly React and Firebase);
- the study page gets its deck details and the session's 12 cards, with the
  multiple-choice options built on the server (about 5 KB compressed);
- search runs on the server, accent-insensitive as before;
- the database reads only the current deck's rows for a session, and one
  shared connection pool replaces a new pool per query.

**The study screen uses the warm paper palette** (cream, beige, card white,
ink and the deck's accent), as do the header and the grammar rule panel on
study pages. The old near-black theme is gone.

Also: footer copy updated (it no longer claims progress is browser-only and
no longer imports every card); `npm run dev` applies migrations to the local
database first; multiple-choice questions never show two options with the
same English; Spanish text on the study screen is marked `lang="es"`; the
unturned card back is hidden from screen readers.

### Database change (runs automatically when this is merged)

Migration `20261124160000_mastery_evidence` is additive only:
- adds `card_progress.recall_days` (default 0) and `card_progress.last_recall_on`;
- fills them from each learner's existing correct flashcard answers
  (one per distinct day);
- adds `review_events.counted` (left empty for old answers);
- adds an index on `card_progress (learner_id, deck_slug)`.

No row or column is deleted or rewritten; boxes, due dates, counts and
history are untouched. Tested on a copy of the old schema with old-style data
(see below).

### What was tested (all run, all passing)

- **43 unit and database tests** (`npm test`), run against a real Postgres
  (in-memory PGlite, the engine Netlify's local tooling uses) with every
  migration applied. They call the real server code: saving answers, practice
  versus counted answers, multiple choice capped at Asentado, the 3-day rule,
  racha pausing over a 10-day gap, session queue order (due first, then new,
  resting cards left out, extra pass), progress and home totals, reset only
  touching one learner, the migration on old-style data, and a database
  outage producing only friendly messages. Also: every shipped card id still
  exists, ids are unique, choices never duplicate, search, and the
  pronunciation check from the pronunciation thread.
- **16 browser tests** (`npm run test:e2e`), 8 journeys on a Pixel 7-sized
  phone and a 1280 px desktop, against the real dev server and a throwaway
  database: answers save and appear on the progress and home pages; re-running
  a session promotes nothing; multiple choice saves and explains itself;
  search; a failed save (simulated) shows a plain message and keeps the card;
  a failed page load shows the friendly screen and recovers on "Try again";
  unknown decks and addresses; no sideways scrolling on any page; the study
  screen background is the paper colour.
- **Database switched off entirely** (dev server pointed at a dead address):
  home, progress and study pages return the friendly screen with a reference;
  the HTML contains no SQL, address or password.
- `npm run typecheck`, `npm run build`, `npm run check:bundle` (also confirmed
  it fails on the old 2.5 MB bundle), `npm run check:pronunciation`.
- Screenshots of the study screen (front, back, multiple choice) and progress
  page at phone and desktop sizes, checked by eye.

A CI workflow (`.github/workflows/ci.yml`) runs all of the above on every pull
request.

### Still incomplete

- **Mastery itself is not measured yet.** Under the approved rule it needs
  typed, spoken or written evidence from at least two activity types over
  several days. Today's app has only multiple choice and self-graded
  flashcards, neither of which counts, so nothing can be mastered until the
  evidence model (Phase 1 item 11) and production activities (Phase 2) exist.
  `recall_days` and `review_events.counted` are a start on that evidence.
- **Session length** choice (short / standard / long) is not done; sessions
  are still 12 cards.
- The home page still receives the details of all 294 decks (about 55 KB
  compressed) because it lists them all; loading each level's decks on demand
  would trim it further.
- Remaining accessibility items from the audit (announcing flashcard
  feedback, an `<h1>` per study state) were not part of this pass.
- Audio, the journal and the AI tutor were out of scope for this thread
  (blueprint Phase 1 item 9 and Phase 3).
- The CI workflow will run for the first time on this pull request.

### Decisions (accepted by Addie when PR #11 was merged, 25 Nov 2026)

1. **New name for the top review-strength box: *Arraigado*** ("rooted"),
   replacing *Dominado*, since deck study can no longer claim mastery. Easy to
   change if you prefer another word.
2. **The racha is "study days"**: it counts every day you have studied and
   never goes down. Paired with "this week: n of 7 days" as the gentle
   consistency measure.
3. **Multiple choice stops at *Asentado*** (box 2, a 3-day rest). A higher
   or lower cap is a one-line change.

---

## Tarjeta 02 — product requirements and architecture (November 24, 2026)

**Status:** Approved and merged (PR #10, 24 Nov 2026). Documents only; no code, database, sign-in, infrastructure or design changed.

- `docs/SOBREMESA_REQUISITOS_DEL_PRODUCTO.md` (Spanish): learner journeys, navigation and screens, the curriculum, vocabulary, grammar, pronunciation, four-skill, tutor, review and mastery, progress, journal, personalisation, content, security and privacy requirements; one specification sheet per system (S1–S19) with testable acceptance criteria; existing vs recommended architecture; decisions needing approval (R1–R28, PD3–PD4); dependencies mapped to Blueprint section 14.
- `docs/SOBREMESA_DIAGRAMA_ARQUITECTURA.md`: Mermaid diagrams (overall architecture, student–tutor–curriculum, learning → evidence → progress, data model, build dependencies), with existing and proposed parts styled differently.
- Tested: nothing to run. The Mermaid diagrams were checked by reading only; rendering them in a browser was not possible in this environment.
- Decided by Addie (24 Nov): PD4, the blueprint's screens are grouped into three tabs, Explore · Journal · Me.
- PD3 remains a standing recommendation (Tarjeta 04.5 FQ4 approved mapping the five states onto the seven stages with no new learner label); each [A] decision is taken when its build item starts.

---

## Tarjeta 04 — curriculum map Pre-A1 → C2 (November 25, 2026)

**Status:** Approved by Addie on November 25, 2026. Documents only; no code, database, sign-in, infrastructure or design changed.

- `docs/SOBREMESA_MAPA_CURRICULAR.md` (Spanish): levels → courses → units → lessons → objectives for Pre-A1 to C2 plus the professional track (17 courses and 100 units on the main path, 2 courses and 10 units in the professional track). Pre-A1, A1 and A2 have every lesson with all seven fields; B1–B2 lessons have objective, concepts, skills and evidence; C1–C2 and the professional track have lesson sequences, with full detail left to each phase's curriculum blueprint. Per-level template A–O; vocabulary map with an 8-level depth scale; grammar map G00–G105; pronunciation and literacy map F01–F42; four skills; conversation and pragmatics P01–P20; Mexican Spanish in five variation categories; evaluation; what lessons, games and the AI tutor need from the curriculum; specialist validation table; quality check.
- `docs/SOBREMESA_DEPENDENCIAS_CURRICULARES.md` (Spanish): Mermaid dependency graphs with four relation types (mandatory, recommended, parallel, later reinforcement), prerequisites per concept, roles per unit, recommended sequence, parallel content, validation points.
- Tested: nothing to run. Codes and ids were cross-checked with a script; the Mermaid graphs were checked by reading only.
- Decided by Addie (25 Nov): CU1–CU5 (adopt "course" as a grouping with a course check and no new tab; pluperfect recognised in B1 and produced in B2; show level per skill; professional track shown when a work goal is set; albur and swearing for recognition only).

---

## Tarjeta 04.5 — product foundation and learning experience blueprint (November 25, 2026)

**Status:** Approved by Addie on November 25, 2026 (FQ0–FQ11 as recommended; FD1: the current look may be changed freely and the main design is practice-first, not flashcards). Documents only; no code, content, database, design or deploy changed.

- `docs/SOBREMESA_PRODUCT_FOUNDATION_BLUEPRINT.md` (English): project foundation summary and source-of-truth register (approved product, educational and visual requirements; unapproved recommendations; prototype functionality; conflicts X1–X10), product definition, target student and experience, educational philosophy, educational architecture, learning paths and CEFR alignment, lesson architecture, activity framework, review and mastery, information architecture (Explore · Journal · Me), visual and interaction principles, audit of the current site with keep / adapt / replace / remove / investigate classification, technical reuse, roadmap mapped onto Blueprint §14 with a proposed first release, and open decisions FQ0–FQ11.
- Done phase by phase; each phase re-checked against every step of the card before the next.
- Tested: `npm test` (43 of 43 passed) and `npm run check:pronunciation` (6,697 guides, 0 problems) on `main` at `4aaaf9c`; the same commit run locally and screenshotted at 390 px and 1280 px. The live site could not be opened from the build environment; Netlify confirms production runs `4aaaf9c`. Browser tests not re-run.
- Not verified: production database contents; sign-in and merge on the live site.
- Decided: FQ0–FQ11 as recommended, incl. FQ1 (close PR #12, keep branch as reference) and FQ9 (Release 1 = Foundations + A1). FQ2 done: Blueprint §12.1 navigation text and older status labels updated (25 Nov). FQ1 done: PR #12 closed, branch kept as reference.

---

## Tarjeta 05: Pre-A1 and A1 master curriculum (November 25, 2026)

`docs/SOBREMESA_CURRICULO_MAESTRO_A1.md` is complete and was **approved by
Addie on 25 November 2026**, with all recommendations C05-1 to C05-17. It now
replaces Tarjeta 04 sections 2–3. It is documentation only: no code, database, screens or
design changed.

### What it contains

- 15 units in four courses, 169 lessons, each with the 14 fields that
  Tarjeta 05 asks for:
  - PA.1 «Letras y sonidos», Units 1–5, 48 lessons;
  - PA.2 «Palabras y cómo funcionan», Units 6–9, 41 lessons;
  - A1.1 «Construir oraciones», Units 10–12, 40 lessons;
  - A1.2 «La vida diaria en español», Units 13–15, 40 lessons.
- Cross-cutting sections: progression and the recommended path (§6),
  grammar (§7), pronunciation and literacy (§8), vocabulary (§9), oral
  progression (§10), assessment (§11), Mexican Spanish and validation (§12),
  and CEFR alignment (§13).
- A lesson-by-lesson match with Tarjeta 04 (§14), the 29-point quality check
  (§15), and specialist review, pending decisions and limitations (§16).

### How it was checked

- **Accuracy review:** each unit was reviewed by someone other than its
  writer, split into linguistics and spelling, grammar, and pragmatics and
  register. The review made 60 corrections in Units 3–15 and 5 in Units 1–2.
- **Automated checks:**
  - every lesson has all its fields;
  - every lesson reference resolves;
  - the recommended A1.2 path respects every lesson's prerequisites;
  - no vulgar or excluded expressions;
  - no real brands used as role-play settings.

### Decided

- Approved by Addie on 25 Nov 2026, with C05-1 to C05-17.

### Before A2

- thresholds for the A1 level check, the writing rubric (M3) and
  the voice-validation timeline (M6).

### Still to do

- Specialist validation of every item marked [V] (§16.1): phonetics,
  central-Mexican usage and register, assessment thresholds, and a health
  review of the pharmacy texts.
- Native audio recordings (D1).

---

## Tarjeta 06: vocabulary system (November 25, 2026)

Branch `claude/tarjeta-06-vocabulario`. Addie chose the scope "foundations
now": data model, standard, organisation, mastery tracking and review logic as
tested server code, and quality checks in CI. The screens come with the
roadmap items that build them (12 lesson player, 13 home and *Vocabulario*,
14 production checking, 16 review v2).

### Decisions (Addie, 25 Nov 2026)

- **R1:** `evidence_events` and `concept_state` are created, as one new
  additive migration. They hold the learner side of Tarjeta 06
  (StudentVocabularyProgress, VocabularyLearningEvent,
  VocabularyReviewSchedule) and will hold grammar and sounds too.
- **R7, read option:** `card_progress` is read as the starting receptive
  review strength. It is never copied and never counts as mastery.
- **R11:** concept id = card id, permanent. Entry ids are permanent too.

### What was built

- **Content model** (`src/lib/vocabulary/`), in the repository as typed data:
  - entries, senses, forms, examples, audio, images, categories, relations,
    collocations, regional variants, course links, situations and groups;
  - all 6,697 cards mapped with their ids unchanged: 6,553 senses in 6,535
    entries, and 144 grammar drills left to grammar;
  - 19 duplicates stored as aliases of one concept.
- **Organisation:**
  - 24 categories (the 20 required plus 4) and 68 subcategories;
  - 10 situation groups, including Tarjeta 06's kitchen example;
  - 8 fully worked example entries.
- **Curriculum links:**
  - 1,527 links to Tarjeta 05 lessons, extracted with
    `scripts/extract-curriculum-vocabulary.mjs`;
  - CEFR levels set only from the curriculum, never guessed: 676 senses so
    far;
  - the 395 curriculum terms that had no entry are resolved (see below).
- **Mastery and review:**
  - receptive and productive mastery computed from evidence, using the
    Blueprint §7.3 rule; losing mastery per §7.4, with no reset;
  - the Tarjeta 06 states mapped to Nuevo / Practicando / Lo entiendo / Lo
    uso;
  - a review schedule and selector: a capacity cap and no backlog, the weaker
    direction first, varied activities, confused pairs together.
- **Server:** `src/server/evidence.server.ts` records evidence and reads
  state; reset and sign-in merge include the new tables. No endpoint is
  exposed yet.
- **Quality:**
  - 20 checks: errors fail CI; warnings go to
    `docs/SOBREMESA_INFORME_DE_VOCABULARIO.md`;
  - today: 0 errors and 267 warnings for review (Spain-default words for the
    item 8 pass, examples that don't show the word, 50 unclassified senses,
    and others).

### The 395 curriculum gaps (added 25 Nov)

Every curriculum term with no entry now has a decision, recorded in
`src/lib/vocabulary/data/curriculum-decisions.ts`:

- **115 terms are linked to an existing sense.** These are conjugated
  forms, usted forms with the same sense, and variants.
- **75 terms are marked as not vocabulary,** each with its reason (85 uses
  in the lessons): grammar, metalanguage, names, fragments, Spain forms that
  are only recognised, and sound illustrations.
- **119 Mexican words and chunks are new entries** in
  `src/lib/vocabulary/data/new-entries.ts`.

**How the new entries were reviewed.** One writer drafted them, then a
separate reviewer checked each one against the standard:

- 17 were corrected;
- 1 duplicate was removed;
- 3 decisions were changed.

The five entries that reviewer wrote got a third reading. All 119 are
"revisado" (reviewed), not "aprobado" (approved): specialist validation
[V] is still pending. The report now shows 0 gaps and 0 drafts. See
standard §13.9.

### Tested

- Type check passes.
- 106 unit and database tests pass, 63 of them new. The database tests run
  on PGlite with every migration.
- The production build and the bundle check pass: no card content reaches
  the browser.
- All 6,697 pronunciation guides pass.

### Still to do

- Field coverage beyond Pre-A1/A1: IPA, frequency, images and audio
  (item 9). Pre-A1 and A1 now have definitions and examples (below).
- Specialist validation [V] of the 119 new entries (they are reviewed, not
  approved).
- Screens and in-lesson activities (items 12, 13, 14 and 16).
- Specialist validation of every item marked [V].

## Mexican Spanish content pass (roadmap item 8, November 25, 2026)

The full change list and the decisions are in
[`docs/SOBREMESA_PASE_ESPANOL_MEXICANO.md`](docs/SOBREMESA_PASE_ESPANOL_MEXICANO.md).

- **What was reviewed:** all 6,697 cards, read card by card in four
  independent passes, plus an automated search for Spain-default words.
- **What was found:** the cards were already largely Mexican. The remaining
  Spain defaults were mostly in the seven original decks:
  - *almuerzo* glossed as "lunch";
  - *billete* and *ascensor*;
  - *bocadillo*, *café solo* and *cortado*;
  - *todo recto* and *gira a la derecha*;
  - a trip to Cádiz.
- **What changed:** 44 cards (81 field edits). The headword changed on 8
  of them: *boleto redondo*, *todo derecho*, *elevador*, *jitomates*,
  *¿Te paso a recoger?*, *por si las dudas*, *medio tiempo* and *contrato
  por tiempo indeterminado*. The rest are examples and notes. No card id
  changed, so saved progress is unaffected.
- **New check:** `tests/unit/mexican-spanish.test.ts` fails if any card
  uses a Spain-default word without a label (Tarjeta 02 S7, acceptance b).
- **Decisions for Addie:** MX1 to MX7 in the document, plus the four
  pronunciation choices from N5 (recommendation: keep all four as they are).

## Audio blueprint (roadmap item 9 groundwork, November 25, 2026)

[`docs/SOBREMESA_BLUEPRINT_DE_AUDIO.md`](docs/SOBREMESA_BLUEPRINT_DE_AUDIO.md)
is a proposal and documentation only.

- **What's in it:** the audio system (manifest, text-for-the-voice,
  validator, format, player), a comparison of voice services for R15 and of
  storage for R16, a 50-sentence listening test, and a plan for the native
  Pre-A1 recordings.
- **Size and cost:** the 6,697 cards are 421,153 characters. A full pass with
  normal and slow versions costs about 24 US dollars with Azure or Polly.
- **Recommendations:**
  - Azure AI Speech Mexican neural voices, confirmed only after Addie hears
    the 50-sentence test;
  - Bunny.net for storage;
  - native recordings from at least four central-Mexico voices plus a
    child's voice, under a written commercial-rights contract.
- **Decisions for Addie:** AU1 to AU6.

## Pre-A1 and A1 definitions and examples (item 2, November 25, 2026)

Branch `claude/item-2-definiciones`. Details are in the vocabulary standard
§13.10.

- **What was added:** all 668 Pre-A1/A1 senses that had no definition now
  have:
  - a simple Spanish definition (16 words or fewer);
  - two new examples in different everyday contexts;
  - frequent collocations where they exist (344 in total).

  The file is `src/lib/vocabulary/data/level-enrichment.ts`. Only reviewed
  items reach the catalogue; drafts never do.
- **How it was reviewed:**
  - four writers drafted the entries;
  - two separate reviewers checked every entry: 613 passed unchanged, 55
    were corrected (wrong sense, repeated or stiff examples, imprecise
    definitions);
  - a final pass rewrote 8 examples that repeated another card's.

  All 668 are "revisado" (reviewed), not "aprobado" (approved): specialist
  validation [V] is still pending.
- **Checks:**
  - the word-in-example check now understands gender, plural, stem changes
    and common irregular verbs, so its warnings fell from 168 to 76;
  - a new test fails if any new example doesn't show its word or repeats
    another example.
- **Report:** 0 errors and 175 warnings (was 267).


---

## Three-tab navigation: Explore, Journal, Me (November 30, 2026)

Branch `claude/project-thread-bu8yl8`. Builds decision PD4 as laid out in the
Foundation blueprint §9 (screens) and §9.5 (navigation rules).

- **Tabs:** Explore · Journal · Me (labels in English, as decided). On phones
  they are a bar along the bottom (targets ≥ 44 px, safe-area aware); from
  640 px up they sit in the header. Both are one `nav` named "Main" with
  `aria-current` on the current tab. The lesson player hides the header and
  tabs (full screen, Leave saves). Tab rules live in `src/lib/navigation.ts`.
- **Explore**
  - *Inicio* (`/`): one recommended next step (the next lesson; when every
    built lesson is finished, a short round in the deck with the most words
    due) and a quiet "Where you are" line. No deck grid or stats.
  - *Tu camino* (`/camino`): the seven levels with their Blueprint §3.1
    promises; Unit 1 under Foundations with progress and "Recommended next";
    levels without lessons say "In preparation" with no link.
  - *Vocabulario* (`/vocabulario`): the deck bank, search, stats and "how the
    scheduling works", moved unchanged from the old home page. Every deck
    still opens directly at `/estudiar/$deckSlug`.
- **Journal** (`/journal`): an honest empty state that lists what is coming
  (Blueprint §10.3). No entries, no text box, nothing that pretends to save.
- **Me**
  - *Progreso* (`/yo/progreso`): the existing progress page, unchanged.
    `/progreso` redirects (301), `/yo` redirects to Progreso.
  - *Ajustes* (`/yo/ajustes`): the account (sign in, sign out, the "progress
    not connected" warning with Try again). The header account menu is gone
    (§9.5 rule 1); the account still links on every page, and Me shows a dot
    if linking failed. Preferences are not shown until the features they
    control exist.
- **No data changes:** no migration; saved progress, card ids and lesson ids
  are untouched. The Unit type gained a `level` field (code only).
- **Tests:** unit tests for the tab rules and a database test for Tu camino;
  a new browser suite (`tests/e2e/navigation.spec.ts`) on a phone and a
  desktop; existing browser tests updated to the new addresses.
- **Still open (other areas):**
  - study days count deck answers only, not lesson answers, so Inicio does
    not show a study-days line yet;
  - Progreso still shows deck practice only. Lesson evidence, can-do
    statements and per-skill levels belong to the progress-tracking work;
  - Ajustes preferences, data export and account deletion arrive with their
    features;
  - the journal itself is Phase 3 (Blueprint §14 item 25).

## A2–C1 definitions and examples (Tarjeta 06 §16 follow-up, December 4, 2026)

Details are in the vocabulary standard §13.11.

- **What was added:** the 663 A2–C1 senses that had no definition (A2 345,
  B1 103, B2 37, C1 178) now have:
  - a Spanish definition;
  - two new examples whose grammar fits the level;
  - frequent collocations where they exist.
- **How it was reviewed:** four writers drafted the entries, and two separate
  reviewers checked every one: 607 passed unchanged, 56 were corrected.
  All 663 are "revisado" (reviewed), not "aprobado" (approved): specialist
  validation [V] is still pending.
- **Change log:** each sense has an entry in `data/changelog.ts` (version 2),
  and its fingerprints were refreshed.
- **Checker:** the word-in-example check now understands conjugated verbs
  inside expressions, attached pronouns, past stems and spelling changes.
  False warnings fell from 82 to 31, and a new test pins the behaviour.
- **Recommended next:** add the "afirmar" sense of *sostener*, which a C1
  lesson (U65.L01) uses.

## The "Today" plan on Inicio (December 15, 2026)

- **What it is:** Inicio's one next step is now a plan for the day, with one
  button that always opens the next step:
  1. Repaso, when at least 2 things are due (the usual round: 5 / 8 / 12);
  2. the next lesson, or part of it when the time is short;
  3. "use it": a few lines in the Journal with the prompt of the unit the
     learner is working in (standard and long sessions only).
  With more than one step, a short numbered list ticks off as the day goes.
  When everything is done the card says so and offers more, with no pressure.
- **Sizing and limits:** short sessions get review and the lesson only. When
  today's new words already reach the day's amount (6 / 10 / 15), the lesson
  waits for tomorrow, but it is never locked and a lesson already started is
  never held back. Use-it never picks a unit the learner hasn't started, and a
  prompt written in the last week isn't suggested again.
- **How it works:** nothing new is stored and there is no migration. The plan
  is worked out on each visit (`src/lib/today-plan.ts`) from data the app
  already keeps (`src/server/today.server.ts`): review answers per local day,
  lessons finished, new words first met, and Journal entries. Days follow the
  learner's own time zone. Repaso, the lesson wrap-up and a saved Journal entry
  opened from the plan (`?hoy=true`) lead back to it.
- **Tests:** unit tests for the plan rules, database tests for the facts, and
  browser tests on phone and desktop (new learner, review then lesson, short
  day, lesson then Journal).
- **Not part of this:** the welcome-back mode after a gap, smarter review of
  repeated mistakes, and speaking practice.

## Welcome-back mode after a long break (December 15, 2026)

- **What it is:** the approved "returning after a break" journey (Blueprint
  §4.7; foundation blueprint §2.2 row 15). When the learner's last study day
  was 14 or more days ago, Inicio says *¡Qué gusto verte!* and Tu plan de hoy
  becomes:
  1. *Para retomar*: a 2–3 minute refresh (3 items on short sessions, 4
     otherwise) of what they learned last, taken from the lessons they worked
     on most recently, one item per concept, meaning-first items leading;
  2. their lesson, picking up exactly where they left off.
  That day has no full review round and no Journal task, so coming back never
  feels like catching up. The next day is an ordinary plan again.
- **Tone:** nothing counts the days away or says anything was "forgotten";
  study days stay paused, never reset. If there's nothing typed to refresh,
  the plan goes straight to the lesson with a short welcome line.
- **How it works:** no new table or migration. `isWelcomeBack` and the
  `retomar` step live in `src/lib/today-plan.ts`; the refresh round is
  `getRefreshData` / `chooseRefresh` in `src/server/practice.server.ts`, shown
  by `/repaso?retomar=true`. Its answers are ordinary review evidence: right
  answers to concepts not yet due are practice and leave schedules alone.
- **Tested:** unit (plan rules, 14-day line, ticking off), database (facts,
  refresh choice, nothing moved, short sessions) and browser tests on phone and
  desktop (welcome, refresh round, back to the plan).
- **Tunable:** `WELCOME_BACK_DAYS` (14) and `refreshSize` are single constants.

## Smarter review of repeated mistakes (December 15, 2026)

- **What was there:** since the vocabulary work of December 3, a word missed
  twice in 30 days came back early in a few reserved places of a review round
  (about a quarter), along with words often confused with it.
- **What changed:**
  1. **A fixed mistake clears.** Mistakes on a word are settled once the
     learner answers it right on two different days after the latest miss.
     Before, a word kept coming back as "needs a little more practice" for the
     whole 30 days even after it was fixed. A slip after a fix starts a new
     count, so one slip is just information again.
  2. **Kinds of mistake across words.** Lessons already tag wrong answers by
     kind (ser/estar, *buenos días* vs *buenas tardes*, a missing ñ…). When
     the same tag has 2 open misses, even on different words, review brings
     back an activity built to catch that mistake: the words missed with it
     first, then other reached activities with that tag. One item per kind of
     mistake per round, inside the same reserved places, never a drill. It is
     settled by right answers on activities that catch it on two different
     days. The item says "A slip that has come up a few times".
  3. Valid variants (`variante`, `variante-regional`) and catch-all tags
     (`respuesta-incompleta`, `ortografia-palabra`, `copia-modelo`) are never
     treated as mistakes to work back in.
- **How it works:** no new table, screen or setting, and no migration. Rules
  are pure functions in `src/lib/vocabulary/review.ts` (`openMistakes`,
  `repeatedPatterns`, `selectReview`); `src/server/practice.server.ts` reads the
  last 30 days of answers (`mistakesFrom`, `activityTags`) and prefers an
  activity that catches the mistake. Repaso, the lesson warm-up and the Today
  plan all use it.
- **Tested:** unit tests for settling and patterns, database tests (a word
  settles after two right days; one slip on each of two greetings brings back
  a *saludo-hora* activity; variants never do), the full suite, and the review
  and Today browser tests.
- **Noted, not changed:** some multiple-choice options tagged
  `variante-regional` are still graded wrong (e.g. U18 "¿Aló?"); they never
  count as a mistake here, but their grading is a separate content question.

## Fonts served from the site (decision R28, December 16, 2026)

- **Why:** the December 15 review of every template found that pages still
  loaded Fraunces, Instrument Sans and Spline Sans Mono from Google Fonts,
  which sends each learner's IP address to Google (Tarjeta 02 R28, audit §17).
- **What changed:** the fonts come from the `@fontsource-variable/*`
  packages and are bundled with the site's own stylesheet (`src/styles.css`).
  The Google Fonts links are gone from `__root.tsx`, and the Content Security
  Policy now allows fonts and styles from the site only. Same families, same
  axes (Fraunces optical size and italics), so the look does not change.
- **Tested:** a unit test (`tests/unit/fonts.test.ts`) checks that no page
  links to Google Fonts and that the policy allows only the site; the build
  and bundle check pass; in a browser the home page loads all four font
  faces with no request leaving the site and no console errors.
- **Status:** Completed, Tested.

## Guided practice steps in lessons (template review fix 2, December 16, 2026)

- **Problem:** the curriculum docs give many lessons a guided-practice step
  (GU, method step 4: the learner builds the answer with help in view) between
  recognition and independent practice. The December 15 review found it built
  in only some lessons; about 112 lessons went straight from recognition to
  typed recall.
- **What changed:** 131 guided steps in 123 lessons, from Pre-A1 (U02) to C2
  (U89). Each one keeps the rule or table of the lesson in view and asks the
  learner to complete it: a word bank (`bank`), tiles to put in order
  (`tiles`) or a word to split into syllables (`split`), new helpers in
  `src/lib/curriculum/build.ts`. They sit right before the lesson's first
  independent step; in reading lessons, after the reading questions and
  before the writing task, so they never give away a reading answer.
- **Rules kept:** guided steps are productive practice that never counts
  toward mastery (`GU`, `counts: false`); wrong options reuse existing error
  tags so smarter review can bring a repeated mistake back; existing activity
  ids are unchanged (new ids continue each lesson's numbering).
- **Not added:** lessons already at the 16-activity limit (for example
  U06.L06, U06.L09, U06.L11, U10.L05–L07, U10.L10, U10.L12, U10.L13, U11.L05,
  U11.L09, U12.L02, U12.L03) keep their current shape; their existing
  supported steps already play that role.
- **Tested:** typecheck, the full unit and database suite, and the lessons and
  Sonidos browser tests (updated to answer the new steps).

## Speaking practice in A1–A2 lessons (template review fix 3, December 16, 2026)

- **Problem:** the A1 and A2 curriculum docs ask many lessons for a spoken
  step: read it out loud (LV) or say it from memory (DV). Only U05.L10 had one.
- **What changed:** 31 lessons from U01 to U25 now end their practice with a
  speaking step, right before the wrap-up. Sound lessons (U01–U05) read words
  aloud with the pronunciation guide; situation lessons (greetings, courtesy,
  ordering, asking the way, introducing yourself and your family) ask the
  learner to say it from memory. New helpers `aloud` and `sayIt` in
  `src/lib/curriculum/build.ts`; a say-it step (`recall: true`) keeps the
  Spanish hidden until the learner ticks «I said it out loud», then shows it
  as the model. Each step uses the existing optional private recorder and the
  self-check criteria (vowels, stress, r/rr, melody…).
- **Rules kept:** speaking stays practice only until a voice check is
  validated (M6): LV/DV evidence never counts toward mastery, and the screen
  says so. Recordings never leave the device.
- **Also fixed:** the recorder decided whether the browser can record while
  rendering, which made the server and browser disagree when a lesson opened
  straight on a speaking step. It now checks after loading.
- **Not added:** unit and course checks (their speaking part waits for the
  voice check, like the level checks) and lessons already at the 16-activity
  limit (U01.L03, U06.L06, U10.L03).
- **Tested:** typecheck; unit tests (new `speaking-practice.test.ts`: every
  step LV/DV with valid criteria, say-it steps hide the model, never counts
  without voice validation); browser tests (new `speaking.spec.ts` on phone
  and desktop, plus the lessons, Sonidos, placement, Today and review specs).

## Struggle help with short refreshers (template review fix 4, December 16, 2026)

- **Problem:** Blueprint §4.6 (and Tarjeta 00 §7): when a learner keeps
  missing something, look for the missing earlier knowledge instead of just
  repeating the question. Review already brought repeated mistakes back, but
  nothing checked prerequisites and there was no short refresher.
- **What changed:**
  1. A concept is a struggle with 3 open mistakes on at least 2 different
     days, when the latest answer on it is still a miss (open mistakes settle
     as in review: right answers on two days). Rules in
     `src/lib/vocabulary/struggle.ts`.
  2. Required prerequisites come from the dependencies doc §3 «Obligatorios»
     (`src/lib/curriculum/prerequisites.ts`; a unit test re-reads the doc so
     they can't drift), and from the catalogue for words. The weakest one the
     learner has met is chosen: open mistakes first, then review strength 0.
  3. The Today plan opens with one optional step, «Una ayuda» (about 3–4
     minutes): `/repaso?ayuda=true` shows that prerequisite's explanation from
     the lesson that taught it, up to 3 items on it, then a fresh activity on
     the struggling concept, never one of the ones missed. If no prerequisite
     is weak, the concept is explained again from the latest lesson that
     explains it, with activities other than the ones missed.
  4. Once a day at most: after review answers on it today, the step shows as
     done and the day moves on. Not on the welcome-back day.
- **How it works:** no new table, migration, screen or setting.
  `chooseHelp`/`getHelpData` in `src/server/practice.server.ts` (reads the same
  30 days of answers review already reads), `helpOffer` on the practice round
  feeds the Today facts; `TodayCard.tsx` and `repaso.tsx` show it. Answers are
  ordinary review answers.
- **Tested:** unit tests (`struggle-help.test.ts`: doc parity, struggle rule,
  weakest prerequisite, Today step), database tests (`tests/db/struggle-help.test.ts`:
  prerequisite refresher, re-teach, settles after a right answer, once a day,
  no new table), browser tests (`struggle-help.spec.ts` on phone and desktop,
  plus Today, review and session-length specs), full unit and database suite.
- **Not yet:** the AI tutor (when it exists) can use the same struggle list.

## Tú/usted and the Spanish interface (template review fix 5, December 16, 2026)

- **Problem:** Blueprint §12.3 (decision D2) and the product requirements
  (S3, §16): the learner chooses tú or usted, and from A2 can switch the
  interface to Spanish. Neither existed.
- **What changed:**
  1. Two new preferences in `learner_preferences`: `address` (`tu`/`usted`,
     default `tu`) and `interface_language` (`en`/`es`, default `en`), with
     check constraints. Migration `20261216120000_address_and_interface`
     (additive; rollback script in `netlify/database/rollback/`). They follow
     the learner when they sign in, like the session length.
  2. Me → Ajustes has two new sections, «¿Tú o usted?» and «Idioma». Spanish
     is disabled, with a note, until the learner reaches A2: the A1 level
     check (U15.L12) finished, or any A2+ lesson started. The server refuses
     Spanish before A2 too.
  3. `src/lib/ui-language.ts`: `t(english, spanish)` where Spanish is one
     string or `[tú, usted]`; `es([tú, usted])` for the app's own Spanish
     shown in either language (for example «Lo que aprendiste/aprendió»).
     Strings live next to the component that shows them.
  4. First part, as Addie chose on Dec 16 ("Daily screens first"): Inicio and
     the Today plan, lessons (player, graded steps, sound steps, warm-up),
     Repaso, unit pages, menus, footer, error pages and all of Ajustes
     (including account and data panels). `<html lang>` follows the choice.
     Tab labels become Explorar / Diario / Yo in Spanish.
- **Second part (same day, second PR):** Diario (list, entry, editor, words to
  keep), Vocabulario (themes, saved words, decks, deck study), Progreso, Tu
  camino, Sonidos and the level-check result switch too. Fixed on the way: a
  failed save in a theme sort or a word save showed an internal key
  («themeAnswer didn't save…») instead of a sentence.
- **Not yet:** the placement check (/comprobacion) stays in English: it is for
  learners before A2, when Spanish can't be chosen. Deck and unit content
  (deck blurbs, English glosses) stays as written. Sign-in error messages from
  the sign-in provider stay in English. Requirements S3 acceptance (b), usted
  changing the register of examples inside lessons, isn't done: lesson
  content is written in tú and would need usted versions (a curriculum task).
  Lessons always teach and accept both forms.
- **Tested:** unit tests (`ui-language.test.ts`: picking text, and a source
  scan that no [tú, usted] pair repeats itself or slips tú words into the
  usted text), database tests (`preferences.test.ts`: defaults, Spanish
  refused before A2, opened by the A1 check or an A2 lesson, carried on sign
  in, database rejects unknown values), browser tests (`ui-language.spec.ts`
  on phone and desktop: closed before A2, then Spanish with usted on Inicio,
  menus, Repaso and a lesson, and back to English), full suites.
