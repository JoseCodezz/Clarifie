// Lightweight mock visuals used in the feature carousels.
// Pure presentational — no logic. Swap for real product screenshots later.

function MockCard({ children }: { children: React.ReactNode }) {
  // Inner content shown inside the carousel video-frame placeholder.
  // Borderless on purpose — the surrounding "Preview" frame provides containment.
  return <div className="w-full max-w-sm">{children}</div>;
}

export function DeadlinesVisual() {
  const items = [
    { date: "Sep 12", label: "Reading Response #1", tone: "bg-brand-soft text-brand-deep" },
    { date: "Sep 26", label: "Midterm Essay Draft", tone: "bg-amber-100 text-amber-700" },
    { date: "Oct 10", label: "Group Project Pitch", tone: "bg-emerald-100 text-emerald-700" },
    { date: "Nov 02", label: "Midterm Exam", tone: "bg-rose-100 text-rose-700" },
  ];
  return (
    <MockCard>
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
        Extracted from PHIL 220.pdf
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li
            key={it.label}
            className="flex items-center gap-3 rounded-lg border border-cream-border/60 px-3 py-2"
          >
            <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${it.tone}`}>
              {it.date}
            </span>
            <span className="text-sm text-ink">{it.label}</span>
          </li>
        ))}
      </ul>
    </MockCard>
  );
}

export function CalendarSyncVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const events = [
    { day: 0, top: 10, height: 28, label: "CS 101 Lab" },
    { day: 2, top: 40, height: 22, label: "Essay due" },
    { day: 3, top: 18, height: 30, label: "Office hours" },
    { day: 4, top: 55, height: 24, label: "Midterm prep" },
  ];
  return (
    <MockCard>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
          This week
        </p>
        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-deep">
          Synced · Google
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className="relative h-32 rounded-lg bg-cream-soft/70">
            <div className="absolute inset-x-0 top-0 py-1 text-center text-[10px] font-medium text-ink-muted">
              {d}
            </div>
            {events
              .filter((e) => e.day === i)
              .map((e) => (
                <div
                  key={e.label}
                  className="absolute inset-x-1 rounded-md bg-brand px-1.5 py-1 text-[9px] font-semibold leading-tight text-ink"
                  style={{ top: `${e.top}%`, height: `${e.height}%` }}
                >
                  {e.label}
                </div>
              ))}
          </div>
        ))}
      </div>
    </MockCard>
  );
}

export function RemindersVisual() {
  const reminders = [
    { time: "Tomorrow · 8:00 AM", text: "Start outline for Essay #2" },
    { time: "Fri · 3:00 PM", text: "Submit lab report before weekend" },
    { time: "Mon · 9:00 AM", text: "Review notes for midterm" },
  ];
  return (
    <MockCard>
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
          <span aria-hidden="true">🔔</span>
        </span>
        <p className="text-sm font-semibold">Upcoming for you</p>
      </div>
      <ul className="mt-3 space-y-2">
        {reminders.map((r) => (
          <li
            key={r.text}
            className="rounded-lg border border-cream-border/60 px-3 py-2"
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-brand-deep">
              {r.time}
            </p>
            <p className="text-sm text-ink">{r.text}</p>
          </li>
        ))}
      </ul>
    </MockCard>
  );
}

export function UnifiedVisual() {
  return (
    <MockCard>
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
        Fall semester
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {["CS 101", "PHIL 220", "MATH 215", "ENG 102"].map((course) => (
          <div
            key={course}
            className="rounded-lg border border-cream-border/60 bg-cream-soft/40 px-3 py-3"
          >
            <p className="text-sm font-semibold text-ink">{course}</p>
            <p className="mt-1 text-[11px] text-ink-muted">3 upcoming · on pace</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-brand-soft/60 px-3 py-2 text-xs text-brand-deep">
        Everything synced — calendar, deadlines, progress.
      </div>
    </MockCard>
  );
}

export function GraduationVisual() {
  const reqs = [
    { label: "Core requirements", pct: 82 },
    { label: "Major (CS)", pct: 64 },
    { label: "Electives", pct: 40 },
  ];
  return (
    <MockCard>
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
          Degree progress
        </p>
        <p className="text-2xl font-bold text-ink">62%</p>
      </div>
      <ul className="mt-4 space-y-3">
        {reqs.map((r) => (
          <li key={r.label}>
            <div className="flex justify-between text-xs text-ink-muted">
              <span>{r.label}</span>
              <span>{r.pct}%</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-cream-soft">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${r.pct}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[11px] text-brand-deep">
        On track to graduate Spring 2028.
      </p>
    </MockCard>
  );
}

export function InsightsVisual() {
  const bars = [62, 78, 55, 84, 70, 88];
  const labels = ["F23", "S24", "F24", "S25", "F25", "S26"];
  return (
    <MockCard>
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
        On-time submission rate
      </p>
      <div className="mt-4 flex h-28 items-end gap-2">
        {bars.map((h, i) => (
          <div key={labels[i]} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className="w-full rounded-md bg-brand"
              style={{ height: `${h}%` }}
            />
            <span className="text-[10px] text-ink-muted">{labels[i]}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-brand-deep">
        Your strongest semester yet.
      </p>
    </MockCard>
  );
}

export function StudySupportVisual() {
  const tasks = [
    "Review Chapter 4 vocab (PHIL 220)",
    "Practice 5 derivative problems (MATH 215)",
    "Outline essay thesis (ENG 102)",
  ];
  return (
    <MockCard>
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
        Today&apos;s suggested study
      </p>
      <ul className="mt-3 space-y-2">
        {tasks.map((t) => (
          <li
            key={t}
            className="flex items-start gap-2 rounded-lg border border-cream-border/60 px-3 py-2"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-brand text-[10px] text-brand-deep"
            >
              ✓
            </span>
            <span className="text-sm text-ink">{t}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-brand-deep">
        Built from your own syllabi.
      </p>
    </MockCard>
  );
}
