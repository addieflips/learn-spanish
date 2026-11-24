# Sobremesa project status

What has been fixed, what was tested, what is still incomplete, and what
needs Addie's decision. Each area of work has its own section; add new
sections rather than rewriting someone else's.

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

## Tarjeta 02 — product requirements and architecture (November 24, 2026)

**Status:** Needs review. Documents only; no code, database, sign-in, infrastructure or design changed.

- `docs/SOBREMESA_REQUISITOS_DEL_PRODUCTO.md` (Spanish): learner journeys, navigation and screens, the curriculum, vocabulary, grammar, pronunciation, four-skill, tutor, review and mastery, progress, journal, personalisation, content, security and privacy requirements; one specification sheet per system (S1–S19) with testable acceptance criteria; existing vs recommended architecture; decisions needing approval (R1–R28, PD3–PD4); dependencies mapped to Blueprint section 14.
- `docs/SOBREMESA_DIAGRAMA_ARQUITECTURA.md`: Mermaid diagrams (overall architecture, student–tutor–curriculum, learning → evidence → progress, data model, build dependencies), with existing and proposed parts styled differently.
- Tested: nothing to run. The Mermaid diagrams were checked by reading only; rendering them in a browser was not possible in this environment.
- Decided by Addie (24 Nov): PD4, the blueprint's screens are grouped into three tabs, Explore · Journal · Me.
- Needs Addie's decision: PD3 (mapping the card's five learning states to the blueprint's seven stages), then each [A] decision when its build item starts.
