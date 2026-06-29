import { createClient } from "@/lib/supabase/server";

// The dashboard is per-user: every query below is scoped to the signed-in user
// by RLS, so two different accounts see entirely different data here.
export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The layout already guarantees an onboarded user, but we still read the
  // profile here for the greeting.
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .single();

  const firstName = profile?.full_name?.trim().split(" ")[0];
  const now = new Date();
  const nowIso = now.toISOString();
  const weekAgoIso = new Date(
    now.getTime() - 7 * 24 * 60 * 60 * 1000,
  ).toISOString();

  // Counts (head:true returns only the count, no rows) + the upcoming list.
  const [classes, upcoming, completed, upcomingList] = await Promise.all([
    supabase.from("classes").select("*", { count: "exact", head: true }),
    supabase
      .from("deadlines")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending")
      .gte("due_at", nowIso),
    supabase
      .from("deadlines")
      .select("*", { count: "exact", head: true })
      .eq("status", "done")
      .gte("created_at", weekAgoIso),
    supabase
      .from("deadlines")
      .select("id, title, due_at")
      .eq("status", "pending")
      .gte("due_at", nowIso)
      .order("due_at", { ascending: true })
      .limit(5),
  ]);

  const stats = [
    {
      label: "Active classes",
      value: classes.count ?? 0,
      hint:
        (classes.count ?? 0) === 0 ? "Add your first syllabus" : "Across this term",
    },
    {
      label: "Upcoming deadlines",
      value: upcoming.count ?? 0,
      hint: (upcoming.count ?? 0) === 0 ? "Nothing due yet" : "Stay ahead",
    },
    {
      label: "Completed this week",
      value: completed.count ?? 0,
      hint: (completed.count ?? 0) === 0 ? "Let's get started" : "Nice work",
    },
  ];

  const deadlines = upcomingList.data ?? [];

  return (
    <>
      {/* Topbar */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-cream-border bg-surface px-8">
        <h1 className="text-lg font-semibold tracking-tight text-ink">
          Dashboard
        </h1>
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-ink shadow-sm transition hover:bg-brand-deep hover:text-white"
        >
          + Add class
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Welcome back{firstName ? `, ${firstName}` : ""} 👋
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Here&apos;s what&apos;s happening with your semester.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-cream-border bg-surface p-5"
              >
                <p className="text-sm font-medium text-ink-muted">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{stat.hint}</p>
              </div>
            ))}
          </div>

          {/* Two-column body */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Upcoming deadlines */}
            <section className="rounded-3xl border border-cream-border bg-surface p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-ink">
                  Upcoming deadlines
                </h3>
                <span className="text-xs font-medium text-ink-muted">
                  Soonest first
                </span>
              </div>

              {deadlines.length === 0 ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cream-border bg-cream-soft/40 px-6 py-12 text-center">
                  <span className="text-3xl" aria-hidden="true">
                    📭
                  </span>
                  <p className="mt-3 text-sm font-medium text-ink">
                    No deadlines yet
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-ink-muted">
                    Upload a syllabus and Clarifie will pull out every due date
                    for you automatically.
                  </p>
                </div>
              ) : (
                <ul className="mt-4 flex flex-col divide-y divide-cream-border">
                  {deadlines.map((d) => (
                    <li
                      key={d.id}
                      className="flex items-center justify-between py-3"
                    >
                      <span className="text-sm font-medium text-ink">
                        {d.title}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {d.due_at
                          ? new Date(d.due_at).toLocaleDateString(undefined, {
                              month: "short",
                              day: "numeric",
                            })
                          : "No date"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Your classes */}
            <section className="rounded-3xl border border-cream-border bg-surface p-6">
              <h3 className="text-base font-semibold text-ink">Your classes</h3>
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cream-border bg-cream-soft/40 px-4 py-12 text-center">
                <span className="text-3xl" aria-hidden="true">
                  📚
                </span>
                <p className="mt-3 text-sm font-medium text-ink">
                  {(classes.count ?? 0) === 0
                    ? "No classes added"
                    : `${classes.count} class${classes.count === 1 ? "" : "es"}`}
                </p>
                <button
                  type="button"
                  className="mt-4 inline-flex h-9 items-center justify-center rounded-full bg-brand px-4 text-xs font-semibold text-ink transition hover:bg-brand-deep hover:text-white"
                >
                  + Add your first class
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
