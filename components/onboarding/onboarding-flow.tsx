"use client";

import { useState, useTransition } from "react";
import { completeOnboarding } from "@/app/onboarding/actions";

const TOTAL_STEPS = 4;

const ACADEMIC_YEARS = [
  { value: "freshman", icon: "🌱", title: "Freshman", subtitle: "1st year" },
  { value: "sophomore", icon: "🌿", title: "Sophomore", subtitle: "2nd year" },
  { value: "junior", icon: "💡", title: "Junior", subtitle: "3rd year" },
  { value: "senior", icon: "🚀", title: "Senior", subtitle: "4th year" },
  {
    value: "graduate",
    icon: "🎓",
    title: "Graduate student",
    subtitle: "Master's or PhD",
    full: true,
  },
] as const;

const GPA_RANGES = [
  "Below 2.0",
  "2.0 – 2.5",
  "2.5 – 3.0",
  "3.0 – 3.5",
  "3.5 – 4.0",
  "Prefer not to say",
] as const;

const WORKLOADS = [
  { value: "light", icon: "☕", title: "Light", subtitle: "1–2 courses" },
  { value: "moderate", icon: "📖", title: "Moderate", subtitle: "3–4 courses" },
  { value: "full_time", icon: "🔥", title: "Full-time", subtitle: "5+ courses" },
  { value: "working", icon: "💼", title: "Working too", subtitle: "School + job" },
] as const;

const GRADUATION_OPTIONS = [
  "Fall 2026",
  "Spring 2027",
  "Fall 2027",
  "Spring 2028",
  "Fall 2028",
  "Spring 2029",
  "Fall 2029",
  "Spring 2030",
  "Later",
] as const;

const GOALS = [
  { value: "deadline_tracking", icon: "🗓️", label: "Deadline tracking" },
  { value: "graduation_planning", icon: "🎓", label: "Graduation planning" },
  { value: "course_scheduling", icon: "📚", label: "Course scheduling" },
  { value: "assignment_organizer", icon: "📝", label: "Assignment organizer" },
  { value: "gpa_alerts", icon: "⚠️", label: "GPA alerts" },
  { value: "repeat_reminders", icon: "🔁", label: "Repeat reminders" },
  { value: "advisor_prep", icon: "🎫", label: "Advisor prep" },
  { value: "work_life_balance", icon: "⚖️", label: "Work-life balance" },
  { value: "progress_reports", icon: "📈", label: "Progress reports" },
] as const;

const fieldClass =
  "w-full rounded-xl border border-cream-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";

type Data = {
  academicYear: string;
  major: string;
  minor: string;
  expectedGraduation: string;
  gpaRange: string;
  workload: string;
  goals: string[];
};

export function OnboardingFlow() {
  // step 0 = welcome, steps 1..4 = the questions.
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>({
    academicYear: "",
    major: "",
    minor: "",
    expectedGraduation: "",
    gpaRange: "",
    workload: "",
    goals: [],
  });
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isLastStep = step === TOTAL_STEPS;

  function set<K extends keyof Data>(key: K, value: Data[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function toggleGoal(value: string) {
    setData((d) => ({
      ...d,
      goals: d.goals.includes(value)
        ? d.goals.filter((g) => g !== value)
        : [...d.goals, value],
    }));
  }

  function next() {
    if (isLastStep) {
      setError(null);
      startTransition(async () => {
        try {
          await completeOnboarding(data);
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Something went wrong. Try again.",
          );
        }
      });
      return;
    }
    setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-surface">
      {/* Brand bar */}
      <header className="bg-ink px-6 py-4">
        <span className="text-xl font-semibold tracking-tight text-white">
          clarifie
        </span>
      </header>

      {/* Progress (hidden on the welcome screen) */}
      {step >= 1 && (
        <div className="h-1 w-full bg-cream-border">
          <div
            className="h-full bg-gradient-to-r from-brand to-brand-deep transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      )}

      {/* Content */}
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-10">
        <div className="flex-1">
          {step === 0 && <Welcome />}

          {step === 1 && (
            <Step
              label="Step 1 of 4"
              title="Where are you in your journey?"
              description="Select your current academic year."
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ACADEMIC_YEARS.map((y) => (
                  <OptionCard
                    key={y.value}
                    icon={y.icon}
                    title={y.title}
                    subtitle={y.subtitle}
                    selected={data.academicYear === y.value}
                    onClick={() => set("academicYear", y.value)}
                    className={"full" in y && y.full ? "sm:col-span-2" : ""}
                  />
                ))}
              </div>
            </Step>
          )}

          {step === 2 && (
            <Step
              label="Step 2 of 4"
              title="What's your major?"
              description="This helps us suggest relevant courses and plan your credits."
            >
              <div className="flex flex-col gap-4">
                <Field label="Major">
                  <input
                    value={data.major}
                    onChange={(e) => set("major", e.target.value)}
                    placeholder="e.g. Computer Science"
                    className={fieldClass}
                  />
                </Field>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Minor (optional)">
                    <input
                      value={data.minor}
                      onChange={(e) => set("minor", e.target.value)}
                      placeholder="e.g. Mathematics"
                      className={fieldClass}
                    />
                  </Field>
                  <Field label="Expected graduation">
                    <div className="relative">
                      <select
                        value={data.expectedGraduation}
                        onChange={(e) =>
                          set("expectedGraduation", e.target.value)
                        }
                        className={`${fieldClass} appearance-none pr-10`}
                      >
                        <option value="">Select semester</option>
                        {GRADUATION_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-muted"
                      >
                        ▾
                      </span>
                    </div>
                  </Field>
                </div>
              </div>
            </Step>
          )}

          {step === 3 && (
            <Step
              label="Step 3 of 4"
              title="How are you doing academically?"
              description="We use this to personalize recommendations. This stays private."
            >
              <div className="flex flex-col gap-6">
                <div>
                  <p className="mb-2 text-sm font-medium text-ink">
                    Current GPA
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {GPA_RANGES.map((g) => (
                      <Chip
                        key={g}
                        label={g}
                        selected={data.gpaRange === g}
                        onClick={() =>
                          set("gpaRange", data.gpaRange === g ? "" : g)
                        }
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-ink">
                    How would you describe your current workload?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {WORKLOADS.map((w) => (
                      <OptionCard
                        key={w.value}
                        icon={w.icon}
                        title={w.title}
                        subtitle={w.subtitle}
                        selected={data.workload === w.value}
                        onClick={() =>
                          set(
                            "workload",
                            data.workload === w.value ? "" : w.value,
                          )
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Step>
          )}

          {step === 4 && (
            <Step
              label="Step 4 of 4"
              title="What do you need most?"
              description="Pick everything that applies — we'll prioritize these for you."
            >
              <div className="flex flex-wrap gap-3">
                {GOALS.map((g) => (
                  <Chip
                    key={g.value}
                    label={g.label}
                    icon={g.icon}
                    selected={data.goals.includes(g.value)}
                    onClick={() => toggleGoal(g.value)}
                  />
                ))}
              </div>
            </Step>
          )}
        </div>

        {error ? (
          <p
            role="alert"
            className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-center text-sm text-red-700"
          >
            {error}
          </p>
        ) : null}

        {/* Controls */}
        <div className="mt-10 flex items-center justify-between">
          {step === 0 ? (
            <span className="text-sm text-ink-muted">Takes about 2 minutes</span>
          ) : (
            <button
              type="button"
              onClick={back}
              disabled={isPending}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-cream-border px-5 text-sm font-medium text-ink transition hover:bg-cream-soft disabled:opacity-60"
            >
              Back
            </button>
          )}

          <button
            type="button"
            onClick={next}
            disabled={isPending}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-deep px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending
              ? "Setting up…"
              : step === 0
                ? "Let's go →"
                : isLastStep
                  ? "Finish setup ✓"
                  : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Welcome() {
  const bullets = [
    { lead: "Track tasks", rest: " across all your courses this semester" },
    {
      lead: "Map your path",
      rest: " to graduation with a smart course planner",
    },
    {
      lead: "Stay on track",
      rest: " with reminders, deadlines, and progress insights",
    },
  ];

  return (
    <div>
      <span className="text-3xl" aria-hidden="true">
        👋
      </span>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-deep">
        Welcome to Clarifie
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        Let&apos;s get to know you!
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        Answer a few quick questions and we&apos;ll build your personalized
        academic plan.
      </p>

      <ul className="mt-6 flex flex-col gap-3">
        {bullets.map((b) => (
          <li key={b.lead} className="flex items-center gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs text-brand-deep">
              ✓
            </span>
            <span className="text-sm text-ink">
              <span className="font-semibold">{b.lead}</span>
              {b.rest}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Step({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-deep">
        {label}
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
        {title}
      </h1>
      <p className="mt-1 text-sm text-ink-muted">{description}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

function OptionCard({
  icon,
  title,
  subtitle,
  selected,
  onClick,
  className = "",
}: {
  icon: string;
  title: string;
  subtitle: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
        selected
          ? "border-brand-deep bg-brand-soft/30 ring-1 ring-brand-deep"
          : "border-cream-border bg-white hover:border-brand"
      } ${className}`}
    >
      <span className="text-lg" aria-hidden="true">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="block text-xs text-ink-muted">{subtitle}</span>
      </span>
    </button>
  );
}

function Chip({
  label,
  icon,
  selected,
  onClick,
}: {
  label: string;
  icon?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
        selected
          ? "border-brand-deep bg-brand-deep text-white"
          : "border-cream-border bg-white text-ink hover:border-brand"
      }`}
    >
      {icon ? (
        <span aria-hidden="true">{icon}</span>
      ) : null}
      {label}
    </button>
  );
}
