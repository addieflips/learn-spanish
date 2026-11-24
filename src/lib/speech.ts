// Browser speech: Mexican Spanish text-to-speech for listening, and speech
// recognition for pronunciation challenges. Both are optional: every place
// that uses them has a fallback when the browser doesn't support them.

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null; // not loaded yet; try again next time
  cachedVoice =
    voices.find((v) => v.lang === "es-MX") ??
    voices.find((v) => v.lang === "es-US") ??
    voices.find((v) => v.lang.startsWith("es-419")) ??
    voices.find((v) => v.lang.startsWith("es")) ??
    null;
  return cachedVoice;
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Say Spanish text aloud. Resolves when finished (or immediately if unsupported). */
export function speak(text: string, { slow = false }: { slow?: boolean } = {}): Promise<void> {
  if (!canSpeak()) return Promise.resolve();
  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-MX";
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.rate = slow ? 0.7 : 0.95;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function canListen() {
  return recognitionCtor() !== null;
}

/** Listen once for Spanish speech; resolves with what was heard (alternatives). */
export function listenOnce(): Promise<string[]> {
  const Ctor = recognitionCtor();
  if (!Ctor) return Promise.reject(new Error("unsupported"));
  return new Promise((resolve, reject) => {
    const rec = new Ctor();
    rec.lang = "es-MX";
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    let done = false;
    rec.onresult = (e) => {
      done = true;
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript);
      resolve(alts);
    };
    rec.onerror = (e) => {
      if (!done) reject(new Error(e.error));
      done = true;
    };
    rec.onend = () => {
      if (!done) resolve([]);
    };
    rec.start();
  });
}
