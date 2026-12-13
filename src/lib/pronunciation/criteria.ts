// What a learner checks after saying something out loud (Tarjeta 07 §4.H,
// §6, §10; currículo §4.4). Self-assessment with concrete criteria, never one
// overall score. Spoken answers are practice until a voice check is
// validated (decision M6): these never count toward mastery.

export interface SpeakCriterion {
  id: string;
  /** What the learner checks, in English, as a statement they can tick. */
  label: string;
  /** Kind feedback when it isn't ticked: what to try next. */
  tip: string;
  /** Error tag recorded when it isn't ticked; links to the common-error base (EP-xx). */
  errorTag: string;
}

export const SPEAK_CRITERIA = {
  vowels: {
    id: "vowels",
    label: "Every vowel was clear and steady, even in weak syllables",
    tip: "Hold your mouth still on each vowel. No glide at the end of *e* or *o*, and no «uh».",
    errorTag: "vocal-ingles",
  },
  stress: {
    id: "stress",
    label: "The strong syllable was in the right place",
    tip: "Find the strong syllable first (the mark, or the rule), then say the word slowly with it a little longer.",
    errorTag: "tonica",
  },
  tap: {
    id: "tap",
    label: "A single *r* was one quick tap",
    tip: "The tongue touches once behind the top teeth, like the quick *tt* in American *butter*.",
    errorTag: "r-rr",
  },
  trill: {
    id: "trill",
    label: "*rr* (and *r* at the start) was a longer, stronger *r*",
    tip: "Several quick taps. If it doesn't roll yet, a longer, stronger tap is understood: keep practising without pressure.",
    errorTag: "r-rr",
  },
  silentH: {
    id: "silentH",
    label: "No *h* sound",
    tip: "Start straight on the vowel: *hola* begins like *ola*.",
    errorTag: "h-pronunciada",
  },
  bv: {
    id: "bv",
    label: "*b* and *v* sounded the same, with the lips (no teeth)",
    tip: "Keep your top teeth off your lip. *vaso* starts like *beso*.",
    errorTag: "v-labiodental",
  },
  enye: {
    id: "enye",
    label: "*ñ* sounded like the *ny* in *canyon*, as one sound",
    tip: "Press the middle of your tongue against the roof of your mouth.",
    errorTag: "n-ñ",
  },
  silentU: {
    id: "silentU",
    label: "In *que, qui, gue, gui* the *u* was silent",
    tip: "*queso* is «KEH-soh», *guitarra* «gee-TAH-rrah». Only *güe, güi* say the *u*.",
    errorTag: "u-muda",
  },
  noPuff: {
    id: "noPuff",
    label: "*p, t, k* had no puff of air",
    tip: "Hold a tissue in front of your mouth: it should barely move.",
    errorTag: "aspiracion",
  },
  linking: {
    id: "linking",
    label: "The words flowed together without pauses inside the phrase",
    tip: "Join a final consonant to the next vowel: *mis amigos* → «mee-sah-MEE-gohs».",
    errorTag: "segmentacion",
  },
  melody: {
    id: "melody",
    label: "The melody matched: up at the end for a yes/no question, down for a statement",
    tip: "Say it twice: once as news (down at the end), once as a question (up at the end).",
    errorTag: "entonacion",
  },
} as const satisfies Record<string, SpeakCriterion>;

export type SpeakCriterionId = keyof typeof SPEAK_CRITERIA;
export const SPEAK_CRITERION_IDS = Object.keys(SPEAK_CRITERIA) as SpeakCriterionId[];
