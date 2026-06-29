const features = [
  {
    title: "Auto-extracted planning",
    body: "Turns your syllabus into a full schedule of deadlines, exams, and assignments.",
  },
  {
    title: "Smart reminders & sync",
    body: "Syncs with your calendar and reminds you at your own pace.",
  },
  {
    title: "Track academic progress",
    body: "Shows your progress across courses and graduation requirements.",
  },
  {
    title: "One unified system",
    body: "Keeps your classes, deadlines, and degree progress in one place.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h2 className="text-center text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        Made for Every Part of College
      </h2>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-cream-border bg-surface px-6 py-5 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-sm font-semibold text-ink">{f.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
