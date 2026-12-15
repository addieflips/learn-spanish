// The "Today" plan (today-plan.ts): review that's due, then the next lesson,
// then a short task that puts it to use, sized by session length, respecting
// the day's new words, and ticking off from what the learner already did.
import { describe, expect, test } from "vitest";
import { WELCOME_BACK_DAYS, buildTodayPlan, isWelcomeBack, lessonMinutesLeft, refreshSize, type PlanLesson, type TodayFacts } from "~/lib/today-plan";

const TODAY = "2026-12-15";
// Noon UTC, so the local day is the same in any test time zone within ±11 h.
const TODAY_AT = "2026-12-15T12:00:00.000Z";
const YESTERDAY_AT = "2026-12-14T12:00:00.000Z";

const lesson = (over: Partial<PlanLesson> = {}): PlanLesson => ({
  slug: "u06-l03",
  title: "Los colores",
  objective: "Name colours.",
  minutes: "8–10",
  status: "nueva",
  done: 0,
  total: 12,
  unitNumber: 6,
  lessonNumber: 3,
  lessonsInUnit: 8,
  brandNew: false,
  ...over,
});

const facts = (over: Partial<TodayFacts> = {}): TodayFacts => ({
  sessionLength: "estandar",
  serverToday: TODAY,
  review: { due: 6, available: 8, answeredByDay: {} },
  lesson: lesson(),
  lessonsCompleted: [],
  newWordsByDay: {},
  prompts: [
    { id: "J.U05", title: "Mi lista", unitNumber: 5 },
    { id: "J.U06", title: "Lo que hay a mi alrededor", unitNumber: 6 },
  ],
  journalSaved: [],
  studyDays: ["2026-12-14", "2026-12-13"],
  refresh: null,
  ...over,
});

const kinds = (f: TodayFacts) => buildTodayPlan(f, TODAY).steps.map((s) => `${s.kind}:${s.state}`);

describe("today plan", () => {
  test("standard day: review, then the lesson, then use it, with review as the one button", () => {
    const plan = buildTodayPlan(facts(), TODAY);
    expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["repaso:ahora", "leccion:despues", "usar:despues"]);
    expect(plan.current?.kind).toBe("repaso");
    expect(plan.steps[0]).toMatchObject({ items: 8 });
    expect(plan.minutesLeft).toBeGreaterThan(10);
  });

  test("the review round is the session's size, never more than what's there", () => {
    expect(buildTodayPlan(facts({ sessionLength: "larga", review: { due: 20, available: 12, answeredByDay: {} } }), TODAY).steps[0]).toMatchObject({ items: 12 });
    expect(buildTodayPlan(facts({ sessionLength: "corta", review: { due: 20, available: 5, answeredByDay: {} } }), TODAY).steps[0]).toMatchObject({ items: 5 });
    expect(buildTodayPlan(facts({ review: { due: 3, available: 3, answeredByDay: {} } }), TODAY).steps[0]).toMatchObject({ items: 3 });
  });

  test("fewer than two things due: no review step", () => {
    expect(kinds(facts({ review: { due: 1, available: 4, answeredByDay: {} } }))).toEqual(["leccion:ahora", "usar:despues"]);
  });

  test("short day: review and the lesson only, and the lesson is only partly expected", () => {
    const plan = buildTodayPlan(facts({ sessionLength: "corta" }), TODAY);
    expect(plan.steps.map((s) => s.kind)).toEqual(["repaso", "leccion"]);
    expect(plan.steps[1]).toMatchObject({ partOnly: true });
  });

  test("a long day fits the whole lesson after review", () => {
    const plan = buildTodayPlan(facts({ sessionLength: "larga" }), TODAY);
    expect(plan.steps[1]).toMatchObject({ kind: "leccion", partOnly: false });
  });

  test("review done today ticks off and the lesson becomes the button", () => {
    const plan = buildTodayPlan(facts({ review: { due: 0, available: 3, answeredByDay: { [TODAY]: 8 } } }), TODAY);
    expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["repaso:hecho", "leccion:ahora", "usar:despues"]);
    expect(plan.current?.kind).toBe("leccion");
  });

  test("a full round already done today isn't asked for again, even if more came due", () => {
    expect(kinds(facts({ review: { due: 5, available: 8, answeredByDay: { [TODAY]: 8 } } }))[0]).toBe("repaso:hecho");
  });

  test("yesterday's review doesn't count for today", () => {
    expect(kinds(facts({ review: { due: 4, available: 8, answeredByDay: { "2026-12-14": 8 } } }))[0]).toBe("repaso:ahora");
  });

  test("a lesson finished today ticks off, and use it follows with that lesson's unit prompt", () => {
    const plan = buildTodayPlan(
      facts({
        review: { due: 0, available: 0, answeredByDay: { [TODAY]: 8 } },
        lesson: lesson({ slug: "u07-l01", unitNumber: 7, lessonNumber: 1 }),
        lessonsCompleted: [{ slug: "u06-l08", title: "Repaso de la unidad", unitNumber: 6, at: TODAY_AT }],
      }),
      TODAY,
    );
    expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["repaso:hecho", "leccion-hecha:hecho", "usar:ahora"]);
    expect(plan.current).toMatchObject({ kind: "usar", prompt: { id: "J.U06" } });
  });

  test("use it never asks for a unit not started: lesson 1 of a unit uses the unit before", () => {
    const plan = buildTodayPlan(facts({ lesson: lesson({ unitNumber: 6, lessonNumber: 1 }) }), TODAY);
    expect(plan.steps.at(-1)).toMatchObject({ kind: "usar", prompt: { id: "J.U05" } });
    // The very first lesson has no unit before it: no use-it step.
    expect(kinds(facts({ lesson: lesson({ unitNumber: 1, lessonNumber: 1, brandNew: true }), review: { due: 0, available: 0, answeredByDay: {} } }))).toEqual([
      "leccion:ahora",
    ]);
  });

  test("use it saved today ticks off; written in the last week, it isn't suggested again", () => {
    const today = facts({ journalSaved: [{ promptId: "J.U06", at: TODAY_AT }] });
    expect(kinds(today).at(-1)).toBe("usar:hecho");
    const lately = facts({ journalSaved: [{ promptId: "J.U06", at: YESTERDAY_AT }] });
    expect(kinds(lately)).toEqual(["repaso:ahora", "leccion:despues"]);
  });

  test("everything done: no current step (the card says so and offers more without pressure)", () => {
    const plan = buildTodayPlan(
      facts({
        review: { due: 0, available: 2, answeredByDay: { [TODAY]: 8 } },
        lessonsCompleted: [{ slug: "u06-l02", title: "Los números", unitNumber: 6, at: TODAY_AT }],
        journalSaved: [{ promptId: "J.U06", at: TODAY_AT }],
      }),
      TODAY,
    );
    expect(plan.current).toBeNull();
    expect(plan.minutesLeft).toBe(0);
    expect(plan.nextLesson?.slug).toBe("u06-l03");
  });

  test("the day's new words reached: the lesson waits for tomorrow, review and use it stay", () => {
    const plan = buildTodayPlan(facts({ newWordsByDay: { [TODAY]: 10 } }), TODAY);
    expect(plan.steps.map((s) => s.kind)).toEqual(["repaso", "usar"]);
    expect(plan.wordsResting).toMatchObject({ count: 10, lesson: { slug: "u06-l03" } });
    // The amount follows the session length: 10 is fine on a long day (15).
    expect(buildTodayPlan(facts({ sessionLength: "larga", newWordsByDay: { [TODAY]: 10 } }), TODAY).wordsResting).toBeNull();
    // Yesterday's words don't count today.
    expect(buildTodayPlan(facts({ newWordsByDay: { "2026-12-14": 30 } }), TODAY).wordsResting).toBeNull();
  });

  test("a lesson already started is never held back by the word amount (a lesson is never split)", () => {
    const plan = buildTodayPlan(facts({ lesson: lesson({ status: "en-curso", done: 6 }), newWordsByDay: { [TODAY]: 12 } }), TODAY);
    expect(plan.wordsResting).toBeNull();
    expect(plan.steps.map((s) => s.kind)).toContain("leccion");
  });

  test("a missed day changes nothing: no backlog, just today's plan", () => {
    const plan = buildTodayPlan(facts({ review: { due: 40, available: 8, answeredByDay: { "2026-12-01": 8 } } }), TODAY);
    expect(plan.steps[0]).toMatchObject({ kind: "repaso", items: 8 });
  });

  test("lesson minutes left: full when new, the share left when part-way", () => {
    expect(lessonMinutesLeft({ minutes: "8–10", status: "nueva", done: 0, total: 12 })).toBe(8);
    expect(lessonMinutesLeft({ minutes: "8–10", status: "en-curso", done: 9, total: 12 })).toBe(2);
  });

  describe("welcome back after a long break", () => {
    const REFRESH = { items: 4, lesson: { slug: "u06-l02", title: "En la tienda", unitNumber: 6 } };
    const back = (over: Partial<TodayFacts> = {}) => facts({ studyDays: ["2026-11-20", "2026-11-19"], refresh: REFRESH, ...over });

    test("14 days or more since the last study day is a day back; 13 is not", () => {
      expect(WELCOME_BACK_DAYS).toBe(14);
      expect(isWelcomeBack(["2026-12-01"], TODAY)).toBe(true);
      expect(isWelcomeBack(["2026-12-02"], TODAY)).toBe(false);
      expect(isWelcomeBack([], TODAY)).toBe(false);
    });

    test("the day starts with a gentle refresh of the last lessons, then the lesson; no full review, no journal task", () => {
      const plan = buildTodayPlan(back(), TODAY);
      expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["retomar:ahora", "leccion:despues"]);
      expect(plan.steps[0]).toMatchObject({ items: 4, lessonTitle: "En la tienda" });
      expect(plan.welcomeBack).toEqual({ lastLessonTitle: "En la tienda" });
      // About 3 minutes for the refresh, then the lesson.
      expect(plan.minutesLeft).toBeLessThan(15);
    });

    test("studying today keeps it a day back (the last day before today counts), and the refresh ticks off once answered", () => {
      const plan = buildTodayPlan(back({ studyDays: [TODAY, "2026-11-20"], review: { due: 30, available: 8, answeredByDay: { [TODAY]: 4 } } }), TODAY);
      expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["retomar:hecho", "leccion:ahora"]);
      expect(plan.current?.kind).toBe("leccion");
    });

    test("halfway through the refresh it's still the step to do", () => {
      const plan = buildTodayPlan(back({ studyDays: [TODAY, "2026-11-20"], review: { due: 30, available: 8, answeredByDay: { [TODAY]: 2 } } }), TODAY);
      expect(plan.current?.kind).toBe("retomar");
    });

    test("nothing to refresh: straight to the lesson, still a welcome-back day", () => {
      const plan = buildTodayPlan(back({ refresh: { items: 1, lesson: REFRESH.lesson } }), TODAY);
      expect(plan.steps.map((s) => s.kind)).toEqual(["leccion"]);
      expect(plan.welcomeBack).not.toBeNull();
    });

    test("the next day is a usual day again", () => {
      const plan = buildTodayPlan(back({ studyDays: ["2026-12-14", "2026-11-20"] }), TODAY);
      expect(plan.welcomeBack).toBeNull();
      expect(plan.steps[0].kind).toBe("repaso");
    });

    test("a short break changes nothing, and a brand-new learner is never welcomed back", () => {
      expect(buildTodayPlan(facts({ studyDays: ["2026-12-05"] }), TODAY).welcomeBack).toBeNull();
      expect(buildTodayPlan(facts({ studyDays: [] }), TODAY).welcomeBack).toBeNull();
    });

    test("refresh size: about 2–3 minutes", () => {
      expect(refreshSize("corta")).toBe(3);
      expect(refreshSize("estandar")).toBe(4);
      expect(refreshSize("larga")).toBe(4);
    });
  });
});
