import { useEffect, useMemo, useState } from "react";
import { ACTIVITIES } from "~/lib/lessons/activities";
import { ACCENT_ONLY_SCORE, checkTyped, differOnlyInAccents, sameWords, seededShuffle } from "~/lib/lessons/check";
import type {
  ActivityStep,
  BuildStep,
  Capacity,
  ChooseStep,
  FillStep,
  FixStep,
  ListenStep,
  MatchStep,
  OrderStep,
  ScenarioStep,
  SpeakStep,
  TransformStep,
  WriteStep,
} from "~/lib/lessons/types";
import { canListen, listenOnce } from "~/lib/speech";
import { AudioButton } from "./AudioButton";

/** What an activity reports once the learner has answered. Score is 0–1. */
export interface StepResult {
  score: number;
  capacity: Capacity;
}

type Answer = (result: StepResult) => void;

export function capacityOf(step: ActivityStep): Capacity {
  return ("capacity" in step && step.capacity) || ACTIVITIES[step.type].capacity || "aplicacion";
}

// ---------------------------------------------------------------------------
// Shared pieces

function Prompt({ step, children }: { step: ActivityStep; children: React.ReactNode }) {
  const info = ACTIVITIES[step.type];
  return (
    <div>
      <p className="eyebrow text-terracotta">
        {info.name}
        {info.game ? <span className="ml-2 rounded-full bg-terracotta/10 px-2 py-0.5 text-[0.62rem]">Juego</span> : null}
      </p>
      <h2 className="display mt-2 text-[1.6rem] leading-tight sm:text-[1.9rem]">{children}</h2>
    </div>
  );
}

type Verdict = "right" | "close" | "wrong";

function Feedback({ verdict, title, children }: { verdict: Verdict; title: string; children?: React.ReactNode }) {
  const tone =
    verdict === "right"
      ? "border-olive bg-olive/10"
      : verdict === "close"
        ? "border-marigold bg-marigold/10"
        : "border-terracotta bg-terracotta/[0.08]";
  const color = verdict === "right" ? "text-olive" : verdict === "close" ? "text-marigold" : "text-terracotta";
  return (
    <div role="status" className={`slide-in mt-6 rounded-[4px] border-l-4 px-4 py-3.5 ${tone}`}>
      <p className={`display text-[1.2rem] ${color}`}>{title}</p>
      <div className="mt-1 text-[0.95rem] leading-relaxed text-ink">{children}</div>
    </div>
  );
}

function CheckButton({ onClick, disabled, children = "Comprobar" }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-5 rounded-full bg-ink px-6 py-2.5 text-[0.95rem] text-paper transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function TextAnswer({
  value,
  onChange,
  onSubmit,
  disabled,
  multiline = false,
  placeholder = "Escribe tu respuesta",
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  multiline?: boolean;
  placeholder?: string;
}) {
  const cls =
    "w-full rounded-[4px] border border-rule bg-card px-4 py-3 text-[1.1rem] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none disabled:bg-paper-deep/40";
  return multiline ? (
    <textarea value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled} rows={5} className={cls} placeholder={placeholder} lang="es" />
  ) : (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && value.trim()) onSubmit();
      }}
      disabled={disabled}
      className={cls}
      placeholder={placeholder}
      autoComplete="off"
      autoCapitalize="off"
      spellCheck={false}
      lang="es"
    />
  );
}

function Options({
  options,
  answer,
  picked,
  onPick,
}: {
  options: string[];
  answer: number;
  picked: number | null;
  onPick: (i: number) => void;
}) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {options.map((opt, i) => {
        const answered = picked !== null;
        const isRight = i === answer;
        const isPicked = picked === i;
        return (
          <button
            key={opt}
            type="button"
            disabled={answered}
            onClick={() => onPick(i)}
            className={`flex items-center gap-3 rounded-[4px] border px-4 py-3.5 text-left text-[1rem] transition-colors disabled:cursor-default ${
              answered && isRight
                ? "border-olive bg-olive/10"
                : answered && isPicked
                  ? "border-terracotta bg-terracotta/[0.08]"
                  : answered
                    ? "border-rule opacity-55"
                    : "border-rule bg-card hover:border-ink-faint"
            }`}
          >
            <span className="font-mono text-[0.72rem] text-ink-faint">{String.fromCharCode(65 + i)}</span>
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Activities

export function ListenActivity({ step, onAnswer }: { step: ListenStep; onAnswer: Answer }) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === step.answer;
  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <div className="mt-5 flex items-center gap-4 rounded-[4px] border border-rule bg-card px-5 py-4">
        <AudioButton text={step.audio} size="lg" autoPlay withSlow />
        <p className="text-[0.92rem] text-ink-soft">
          {picked === null ? "Escucha con atención. Puedes repetirlo las veces que quieras." : <span className="display text-[1.15rem] text-ink">«{step.audio}»</span>}
        </p>
      </div>
      <Options
        options={step.options}
        answer={step.answer}
        picked={picked}
        onPick={(i) => {
          setPicked(i);
          onAnswer({ score: i === step.answer ? 1 : 0, capacity: capacityOf(step) });
        }}
      />
      {picked !== null ? (
        <Feedback verdict={right ? "right" : "wrong"} title={right ? "¡Bien escuchado!" : `Era: ${step.options[step.answer]}`}>
          {step.explanation}
        </Feedback>
      ) : null}
    </div>
  );
}

export function ChooseActivity({ step, onAnswer }: { step: ChooseStep; onAnswer: Answer }) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === step.answer;
  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      {step.context ? (
        <div className="mt-4 flex items-start gap-3 rounded-[4px] border border-rule bg-card px-4 py-3">
          <AudioButton text={step.context} size="sm" />
          <p className="display text-[1.2rem] leading-snug">{step.context}</p>
        </div>
      ) : null}
      <Options
        options={step.options}
        answer={step.answer}
        picked={picked}
        onPick={(i) => {
          setPicked(i);
          onAnswer({ score: i === step.answer ? 1 : 0, capacity: capacityOf(step) });
        }}
      />
      {picked !== null ? (
        <Feedback verdict={right ? "right" : "wrong"} title={right ? "¡Correcto!" : `La respuesta es: ${step.options[step.answer]}`}>
          {step.explanation}
        </Feedback>
      ) : null}
    </div>
  );
}

export function BuildActivity({ step, seed, onAnswer }: { step: BuildStep; seed: string; onAnswer: Answer }) {
  const tiles = useMemo(() => {
    const words = [...step.answer.split(" "), ...(step.distractors ?? [])];
    return seededShuffle(words.map((w, i) => ({ id: i, w })), seed);
  }, [step, seed]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [result, setResult] = useState<Verdict | null>(null);
  const sentence = chosen.map((id) => tiles.find((t) => t.id === id)!.w).join(" ");

  function check() {
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
    const ok = [step.answer, ...(step.alternatives ?? [])].some((a) => norm(a) === norm(sentence));
    setResult(ok ? "right" : "wrong");
    onAnswer({ score: ok ? 1 : 0, capacity: capacityOf(step) });
  }

  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <div
        aria-label="Tu frase"
        className={`mt-5 flex min-h-[64px] flex-wrap items-center gap-2 rounded-[4px] border-2 border-dashed px-3 py-3 ${
          result === "right" ? "border-olive bg-olive/5" : result === "wrong" ? "border-terracotta bg-terracotta/5" : "border-rule bg-card"
        }`}
      >
        {chosen.length === 0 ? <span className="px-1 text-[0.9rem] text-ink-faint">Toca las palabras en orden…</span> : null}
        {chosen.map((id) => (
          <button
            key={id}
            type="button"
            disabled={result !== null}
            onClick={() => setChosen((c) => c.filter((x) => x !== id))}
            className="pop rounded-[4px] border border-ink bg-ink px-3 py-1.5 text-[1.05rem] text-paper disabled:cursor-default"
          >
            {tiles.find((t) => t.id === id)!.w}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tiles.map((t) => {
          const used = chosen.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              disabled={used || result !== null}
              onClick={() => setChosen((c) => [...c, t.id])}
              className={`rounded-[4px] border px-3 py-1.5 text-[1.05rem] transition-all ${
                used ? "border-transparent bg-paper-deep/50 text-transparent" : "border-rule bg-card text-ink hover:-translate-y-0.5 hover:border-ink-faint"
              }`}
            >
              {t.w}
            </button>
          );
        })}
      </div>
      {result === null ? (
        <CheckButton onClick={check} disabled={chosen.length === 0} />
      ) : (
        <Feedback verdict={result} title={result === "right" ? "¡Frase correcta!" : "Casi. La frase es:"}>
          {result === "wrong" ? <p className="display mb-1 text-[1.15rem]">{step.answer}</p> : null}
          <p>{step.explanation}</p>
          <div className="mt-2">
            <AudioButton text={step.answer} size="sm" />
          </div>
        </Feedback>
      )}
    </div>
  );
}

function TypedFeedback({ verdict, matched, explanation, audio }: { verdict: Verdict; matched: string; explanation: string; audio?: string }) {
  return (
    <Feedback
      verdict={verdict}
      title={verdict === "right" ? "¡Correcto!" : verdict === "close" ? "Correcto, pero ojo con los acentos" : "No exactamente. Una respuesta correcta:"}
    >
      {verdict !== "right" ? <p className="display mb-1 text-[1.15rem]">{matched}</p> : null}
      <p>{explanation}</p>
      {audio ? (
        <div className="mt-2">
          <AudioButton text={audio} size="sm" />
        </div>
      ) : null}
    </Feedback>
  );
}

export function FillActivity({ step, onAnswer }: { step: FillStep; onAnswer: Answer }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{ verdict: Verdict; matched: string } | null>(null);
  const [before, after] = step.sentence.split("___");

  function check() {
    const r = checkTyped(value, step.answers);
    const verdict: Verdict = r.ok ? (r.accentsOnly ? "close" : "right") : "wrong";
    setResult({ verdict, matched: r.ok ? r.matched : r.closest });
    onAnswer({ score: r.ok ? (r.accentsOnly ? ACCENT_ONLY_SCORE : 1) : 0, capacity: capacityOf(step) });
  }

  const full = `${before}${result?.matched ?? step.answers[0]}${after}`;
  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <p className="display mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-2 text-[1.35rem] leading-relaxed">
        <span>{before.trim()}</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim() && !result) check();
          }}
          disabled={result !== null}
          aria-label="Palabra que falta"
          className="w-[min(100%,12rem)] rounded-[4px] border-b-2 border-ink bg-card px-2 py-1 text-[1.2rem] focus:outline-none"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang="es"
        />
        <span>{after.trim()}</span>
      </p>
      {step.translation ? <p className="mt-2 text-[0.92rem] text-ink-soft">{step.translation}</p> : null}
      {step.hint && !result ? <p className="mt-2 text-[0.85rem] text-ink-faint">Pista: {step.hint}</p> : null}
      {result === null ? (
        <CheckButton onClick={check} disabled={!value.trim()} />
      ) : (
        <TypedFeedback verdict={result.verdict} matched={result.matched} explanation={step.explanation} audio={full} />
      )}
    </div>
  );
}

export function FixActivity({ step, onAnswer }: { step: FixStep; onAnswer: Answer }) {
  const [value, setValue] = useState(step.sentence);
  const [result, setResult] = useState<{ verdict: Verdict; matched: string } | null>(null);
  // When the mistake is the accent itself, a missing accent can't count as right.
  const strictAccents = step.answers.some((a) => differOnlyInAccents(a, step.sentence));
  function check() {
    const r = checkTyped(value, step.answers, { strictAccents });
    const verdict: Verdict = r.ok ? (r.accentsOnly ? "close" : "right") : "wrong";
    setResult({ verdict, matched: r.ok ? r.matched : r.closest });
    onAnswer({ score: r.ok ? (r.accentsOnly ? ACCENT_ONLY_SCORE : 1) : 0, capacity: capacityOf(step) });
  }
  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <p className="mt-4 rounded-[4px] border border-dashed border-terracotta/50 bg-terracotta/[0.04] px-4 py-3 display text-[1.2rem]">
        <span className="eyebrow mr-2 text-terracotta">Con error</span>
        {step.sentence}
      </p>
      <p className="mt-4 text-[0.88rem] text-ink-soft">Corrige la frase:</p>
      <div className="mt-1.5">
        <TextAnswer value={value} onChange={setValue} onSubmit={check} disabled={result !== null} />
      </div>
      {step.hint && !result ? <p className="mt-2 text-[0.85rem] text-ink-faint">Pista: {step.hint}</p> : null}
      {result === null ? (
        <CheckButton onClick={check} disabled={!value.trim() || value.trim() === step.sentence.trim()} />
      ) : (
        <TypedFeedback verdict={result.verdict} matched={result.matched} explanation={step.explanation} audio={result.matched} />
      )}
    </div>
  );
}

export function TransformActivity({ step, onAnswer }: { step: TransformStep; onAnswer: Answer }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{ verdict: Verdict; matched: string } | null>(null);
  function check() {
    const r = checkTyped(value, step.answers);
    const verdict: Verdict = r.ok ? (r.accentsOnly ? "close" : "right") : "wrong";
    setResult({ verdict, matched: r.ok ? r.matched : r.closest });
    onAnswer({ score: r.ok ? (r.accentsOnly ? ACCENT_ONLY_SCORE : 1) : 0, capacity: capacityOf(step) });
  }
  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <div className="mt-4 flex items-start gap-3 rounded-[4px] border border-rule bg-card px-4 py-3">
        <AudioButton text={step.source} size="sm" />
        <p className="display text-[1.2rem] leading-snug">{step.source}</p>
      </div>
      <div className="mt-4">
        <TextAnswer value={value} onChange={setValue} onSubmit={check} disabled={result !== null} />
      </div>
      {step.hint && !result ? <p className="mt-2 text-[0.85rem] text-ink-faint">Pista: {step.hint}</p> : null}
      {result === null ? (
        <CheckButton onClick={check} disabled={!value.trim()} />
      ) : (
        <TypedFeedback verdict={result.verdict} matched={result.matched} explanation={step.explanation} audio={result.matched} />
      )}
    </div>
  );
}

export function OrderActivity({ step, seed, onAnswer }: { step: OrderStep; seed: string; onAnswer: Answer }) {
  const shuffled = useMemo(() => seededShuffle(step.items.map((text, id) => ({ id, text })), seed), [step, seed]);
  const [seq, setSeq] = useState<number[]>([]);
  const [result, setResult] = useState<Verdict | null>(null);
  const correctCount = seq.filter((id, i) => id === i).length;

  function check() {
    const ok = seq.every((id, i) => id === i);
    setResult(ok ? "right" : "wrong");
    onAnswer({ score: correctCount / step.items.length, capacity: capacityOf(step) });
  }

  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <ol className="mt-5 flex flex-col gap-2">
        {seq.map((id, pos) => (
          <li key={id}>
            <button
              type="button"
              disabled={result !== null}
              onClick={() => setSeq((s) => s.filter((x) => x !== id))}
              className={`pop flex w-full items-start gap-3 rounded-[4px] border px-4 py-2.5 text-left disabled:cursor-default ${
                result === null ? "border-ink bg-ink text-paper" : id === pos ? "border-olive bg-olive/10" : "border-terracotta bg-terracotta/[0.08]"
              }`}
            >
              <span className="font-mono text-[0.75rem] opacity-60">{pos + 1}</span>
              <span className="text-[1.02rem]">{step.items[id]}</span>
            </button>
          </li>
        ))}
      </ol>
      {seq.length < step.items.length ? (
        <>
          <p className="mt-4 text-[0.85rem] text-ink-faint">{seq.length === 0 ? "Toca primero lo que va primero." : "Sigue: ¿qué va después?"}</p>
          <div className="mt-2 flex flex-col gap-2">
            {shuffled
              .filter((t) => !seq.includes(t.id))
              .map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSeq((s) => [...s, t.id])}
                  className="rounded-[4px] border border-rule bg-card px-4 py-2.5 text-left text-[1.02rem] hover:border-ink-faint"
                >
                  {t.text}
                </button>
              ))}
          </div>
        </>
      ) : null}
      {result === null ? (
        <CheckButton onClick={check} disabled={seq.length < step.items.length} />
      ) : (
        <Feedback verdict={result} title={result === "right" ? "¡Orden perfecto!" : `${correctCount} de ${step.items.length} en su lugar. El orden correcto:`}>
          {result === "wrong" ? (
            <ol className="mb-2 list-decimal pl-5 text-[0.95rem]">
              {step.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ol>
          ) : null}
          <p>{step.explanation}</p>
        </Feedback>
      )}
    </div>
  );
}

export function MatchActivity({ step, seed, onAnswer }: { step: MatchStep; seed: string; onAnswer: Answer }) {
  const rights = useMemo(() => seededShuffle(step.pairs.map((p, i) => ({ i, text: p.right })), seed), [step, seed]);
  const [activeLeft, setActiveLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]); // lefts that had at least one wrong try
  const [flash, setFlash] = useState<number | null>(null);
  const done = matched.length === step.pairs.length;

  useEffect(() => {
    if (done) onAnswer({ score: (step.pairs.length - missed.length) / step.pairs.length, capacity: capacityOf(step) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function pickRight(i: number) {
    if (activeLeft === null) return;
    if (i === activeLeft) {
      setMatched((m) => [...m, i]);
      setActiveLeft(null);
    } else {
      setMissed((m) => (m.includes(activeLeft) ? m : [...m, activeLeft]));
      setFlash(i);
      setTimeout(() => setFlash(null), 500);
    }
  }

  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <p className="mt-2 text-[0.85rem] text-ink-faint">Elige una opción de la izquierda y luego su pareja.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          {step.pairs.map((p, i) => {
            const isDone = matched.includes(i);
            return (
              <button
                key={p.left}
                type="button"
                disabled={isDone}
                onClick={() => setActiveLeft(i)}
                className={`rounded-[4px] border px-3 py-2.5 text-left text-[0.98rem] transition-colors ${
                  isDone ? "border-olive bg-olive/10 text-ink-soft" : activeLeft === i ? "border-ink bg-ink text-paper" : "border-rule bg-card hover:border-ink-faint"
                }`}
              >
                {p.left}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          {rights.map((r) => {
            const isDone = matched.includes(r.i);
            return (
              <button
                key={r.text}
                type="button"
                disabled={isDone || activeLeft === null}
                onClick={() => pickRight(r.i)}
                className={`rounded-[4px] border px-3 py-2.5 text-left text-[0.98rem] transition-colors ${
                  isDone
                    ? "border-olive bg-olive/10 text-ink-soft"
                    : flash === r.i
                      ? "border-terracotta bg-terracotta/10"
                      : "border-rule bg-card hover:border-ink-faint disabled:hover:border-rule"
                }`}
              >
                {r.text}
              </button>
            );
          })}
        </div>
      </div>
      {done ? (
        <Feedback
          verdict={missed.length === 0 ? "right" : "close"}
          title={missed.length === 0 ? "¡Todas a la primera!" : `${step.pairs.length - missed.length} de ${step.pairs.length} a la primera`}
        >
          {step.explanation}
        </Feedback>
      ) : null}
    </div>
  );
}

export function SpeakActivity({ step, onAnswer }: { step: SpeakStep; onAnswer: Answer }) {
  const [mode, setMode] = useState<"idle" | "listening" | "heard" | "self">("idle");
  const [heard, setHeard] = useState<string>("");
  const [tries, setTries] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [supported, setSupported] = useState(false);
  const [match, setMatch] = useState(0);

  useEffect(() => setSupported(canListen()), []);

  function finish(score: number) {
    if (answered) return;
    setAnswered(true);
    onAnswer({ score, capacity: "comunicacion" });
  }

  async function record() {
    setMode("listening");
    try {
      const alts = await listenOnce();
      const best = alts.reduce((b, a) => (sameWords(a, step.text) > sameWords(b, step.text) ? a : b), alts[0] ?? "");
      const m = best ? sameWords(best, step.text) : 0;
      setHeard(best);
      setMatch(m);
      setTries((t) => t + 1);
      setMode("heard");
      if (m >= 0.8) finish(1);
    } catch {
      setMode("self");
    }
  }

  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <div className="mt-5 rounded-[4px] border border-rule bg-card px-5 py-4">
        <div className="flex items-start gap-3">
          <AudioButton text={step.text} withSlow />
          <div>
            <p className="display text-[1.5rem] leading-snug">{step.text}</p>
            <p className="mt-1 font-mono text-[0.82rem] tracking-[0.04em] text-ink-faint">{step.say}</p>
          </div>
        </div>
        <p className="mt-3 text-[0.9rem] text-ink-soft">
          <span className="eyebrow mr-2 text-marigold">Consejo</span>
          {step.tip}
        </p>
      </div>

      {supported && mode !== "self" && !answered ? (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void record()}
            disabled={mode === "listening"}
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-[0.95rem] text-paper disabled:opacity-60"
          >
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full bg-paper ${mode === "listening" ? "animate-pulse" : ""}`} />
            {mode === "listening" ? "Te escucho…" : tries === 0 ? "Grabar y decirlo" : "Intentar otra vez"}
          </button>
          <button type="button" onClick={() => setMode("self")} className="text-[0.88rem] text-ink-soft underline-offset-4 hover:underline">
            No puedo usar el micrófono
          </button>
        </div>
      ) : null}

      {mode === "heard" ? (
        <Feedback verdict={match >= 0.8 ? "right" : match >= 0.5 ? "close" : "wrong"} title={match >= 0.8 ? "¡Se entendió perfectamente!" : "Se escuchó así:"}>
          <p className="display text-[1.1rem]">«{heard || "(nada)"}»</p>
          {match < 0.8 ? (
            <p className="mt-1">
              Escucha el modelo otra vez y fíjate en: {step.tip}{" "}
              {tries >= 2 && !answered ? (
                <button type="button" className="ml-1 underline underline-offset-4" onClick={() => finish(match)}>
                  Seguir adelante
                </button>
              ) : null}
            </p>
          ) : null}
        </Feedback>
      ) : null}

      {(!supported || mode === "self") && !answered ? (
        <div className="mt-5">
          <p className="text-[0.92rem] text-ink-soft">Escucha el modelo, dilo en voz alta dos veces y compáralo con honestidad:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => finish(1)} className="rounded-full border border-olive bg-olive/10 px-4 py-2 text-[0.92rem]">
              Sonó igual que el modelo
            </button>
            <button type="button" onClick={() => finish(0.5)} className="rounded-full border border-rule bg-card px-4 py-2 text-[0.92rem]">
              Casi; necesito practicarlo
            </button>
          </div>
        </div>
      ) : null}
      {answered && mode !== "heard" ? (
        <Feedback verdict="right" title="Anotado">
          Repetir en voz alta es lo que fija la pronunciación. Vuelve a este sonido cuando aparezca en otras lecciones.
        </Feedback>
      ) : null}
    </div>
  );
}

const VERDICT_SCORE = { best: 1, ok: 0.5, wrong: 0 } as const;

export function ScenarioActivity({ step, seed, onAnswer }: { step: ScenarioStep; seed: string; onAnswer: Answer }) {
  const [turn, setTurn] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [showEn, setShowEn] = useState(false);
  const current = step.turns[turn];
  const options = useMemo(
    () => (current ? seededShuffle(current.options.map((o, i) => ({ ...o, i })), `${seed}-${turn}`) : []),
    [current, seed, turn],
  );
  const picked = picks[turn];
  const finished = turn >= step.turns.length;

  useEffect(() => {
    if (finished) {
      const score = picks.reduce((s, p, t) => s + VERDICT_SCORE[step.turns[t].options[p].verdict], 0) / step.turns.length;
      onAnswer({ score, capacity: "aplicacion" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  return (
    <div>
      <p className="eyebrow text-terracotta">
        Simulación <span className="ml-2 rounded-full bg-terracotta/10 px-2 py-0.5 text-[0.62rem]">Juego</span>
      </p>
      <h2 className="display mt-2 text-[1.6rem] leading-tight sm:text-[1.9rem]">{step.title}</h2>
      <div className="mt-3 rounded-[4px] border border-rule bg-card px-4 py-3 text-[0.94rem] text-ink-soft">
        <p>{step.setting}</p>
        <p className="mt-1 text-ink">
          <span className="eyebrow mr-2 text-azulejo">Tu objetivo</span>
          {step.goal}
        </p>
      </div>

      <ol className="mt-5 flex flex-col gap-3">
        {step.turns.slice(0, Math.min(turn + 1, step.turns.length)).map((t, ti) => {
          const p = picks[ti];
          return (
            <li key={ti} className="flex flex-col gap-2">
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-[10px] border border-rule bg-card px-4 py-3">
                  <p className="eyebrow text-ink-faint">{t.speaker}</p>
                  <div className="mt-1 flex items-start gap-2">
                    <p className="display text-[1.12rem] leading-snug">{t.line}</p>
                    <AudioButton text={t.line} size="sm" autoPlay={ti === turn && p === undefined} />
                  </div>
                  {showEn ? <p className="mt-1 text-[0.85rem] text-ink-soft">{t.lineEn}</p> : null}
                </div>
              </div>
              {p !== undefined ? (
                <div className="flex justify-end">
                  <div
                    className={`max-w-[85%] rounded-[10px] border px-4 py-3 ${
                      t.options[p].verdict === "best"
                        ? "border-olive bg-olive/10"
                        : t.options[p].verdict === "ok"
                          ? "border-marigold bg-marigold/10"
                          : "border-terracotta bg-terracotta/[0.08]"
                    }`}
                  >
                    <p className="eyebrow text-ink-faint">Tú</p>
                    <p className="display mt-1 text-[1.12rem] leading-snug">{t.options[p].text}</p>
                    <p className="mt-1.5 text-[0.88rem] text-ink">
                      <strong className="font-medium">
                        {t.options[p].verdict === "best" ? "Perfecto. " : t.options[p].verdict === "ok" ? "Funciona, pero… " : "Uy. "}
                      </strong>
                      {t.options[p].feedback}
                    </p>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {!finished && picked === undefined ? (
        <div className="mt-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.88rem] text-ink-soft">¿Qué le dices?</p>
            <button type="button" onClick={() => setShowEn((v) => !v)} className="text-[0.82rem] text-ink-faint underline-offset-4 hover:underline">
              {showEn ? "Ocultar traducción" : "Ver traducción"}
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-2">
            {options.map((o) => (
              <button
                key={o.i}
                type="button"
                onClick={() => setPicks((p) => [...p, o.i])}
                className="rounded-[4px] border border-rule bg-card px-4 py-3 text-left text-[1.02rem] hover:border-ink-faint"
              >
                {o.text}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {!finished && picked !== undefined ? (
        <CheckButton onClick={() => setTurn((t) => t + 1)}>{turn + 1 < step.turns.length ? "Siguiente turno" : "Terminar la situación"}</CheckButton>
      ) : null}
      {finished ? (
        <Feedback
          verdict={picks.every((p, t) => step.turns[t].options[p].verdict === "best") ? "right" : "close"}
          title={`${picks.filter((p, t) => step.turns[t].options[p].verdict === "best").length} de ${step.turns.length} respuestas ideales`}
        >
          Lo que cuenta es que la otra persona te entienda y que el tono sea el adecuado. Las respuestas en amarillo funcionan, pero suenan menos naturales.
        </Feedback>
      ) : null}
    </div>
  );
}

export function WriteActivity({ step, onAnswer }: { step: WriteStep; onAnswer: Answer }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"writing" | "checking" | "done">("writing");
  const [ticks, setTicks] = useState<boolean[]>(step.requirements.map(() => false));
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div>
      <Prompt step={step}>{step.prompt}</Prompt>
      <p className="mt-3 rounded-[4px] border border-rule bg-card px-4 py-3 text-[0.98rem] text-ink">{step.situation}</p>
      <div className="mt-4">
        <TextAnswer value={text} onChange={setText} onSubmit={() => {}} disabled={phase !== "writing"} multiline placeholder="Escribe en español…" />
        <p className={`mt-1.5 text-right font-mono text-[0.75rem] ${words >= step.minWords ? "text-olive" : "text-ink-faint"}`}>
          {words} / {step.minWords} palabras como mínimo
        </p>
      </div>
      {phase === "writing" ? (
        <CheckButton onClick={() => setPhase("checking")} disabled={words < step.minWords}>
          Revisar mi texto
        </CheckButton>
      ) : (
        <div className="slide-in mt-5 rounded-[4px] border border-rule bg-card px-4 py-4">
          <p className="eyebrow text-azulejo">Autoevaluación</p>
          <p className="mt-1 text-[0.92rem] text-ink-soft">Lee tu texto y marca lo que de verdad hiciste:</p>
          <ul className="mt-3 flex flex-col gap-2">
            {step.requirements.map((r, i) => (
              <li key={r}>
                <label className="flex cursor-pointer items-start gap-3 text-[0.98rem]">
                  <input
                    type="checkbox"
                    checked={ticks[i]}
                    disabled={phase === "done"}
                    onChange={(e) => setTicks((t) => t.map((v, j) => (j === i ? e.target.checked : v)))}
                    className="mt-1 h-4 w-4 accent-[var(--color-olive)]"
                  />
                  {r}
                </label>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-5 text-ink-faint">Dos respuestas modelo</p>
          <ul className="mt-2 flex flex-col gap-2">
            {step.modelAnswers.map((m) => (
              <li key={m} className="flex items-start gap-2 rounded-[4px] bg-paper px-3 py-2">
                <AudioButton text={m} size="sm" />
                <p className="text-[0.98rem]">{m}</p>
              </li>
            ))}
          </ul>
          {phase === "checking" ? (
            <CheckButton
              onClick={() => {
                setPhase("done");
                onAnswer({ score: ticks.filter(Boolean).length / step.requirements.length, capacity: "comunicacion" });
              }}
            >
              Confirmar
            </CheckButton>
          ) : (
            <p className="mt-4 text-[0.88rem] text-ink-soft">
              Cumpliste {ticks.filter(Boolean).length} de {step.requirements.length} puntos. Hay muchas formas correctas de escribirlo: tu texto no tiene que parecerse a los modelos.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
