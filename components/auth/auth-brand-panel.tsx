// Left half of the auth split-screen — the dark navy brand panel with a faint
// grid, the wordmark, and a couple of decorative "preview" cards that hint at
// what Clarifie does. Purely presentational; hidden on small screens.
export function AuthBrandPanel() {
  return (
    <aside className="relative hidden w-[44%] flex-col justify-between overflow-hidden bg-ink p-10 text-white lg:flex">
      {/* Faint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--brand) 1px, transparent 1px), linear-gradient(to bottom, var(--brand) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Wordmark + tagline */}
      <div className="relative">
        <span className="text-2xl font-semibold tracking-tight text-white">
          clarifie
        </span>
        <p className="mt-1 text-sm text-brand-soft/80">your academic co-pilot</p>
      </div>

      {/* Preview cards */}
      <div className="relative flex flex-col gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
          <p className="text-[11px] font-medium uppercase tracking-wide text-brand-soft/70">
            This semester
          </p>
          <p className="mt-1 text-2xl font-semibold text-white">4 of 5 on track</p>
          <p className="mt-1 text-sm font-medium text-brand">
            ↑ 92% completion rate
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
          <p className="text-[11px] font-medium uppercase tracking-wide text-brand-soft/70">
            Graduation plan
          </p>
          <p className="mt-1 text-2xl font-semibold text-white">Spring 2027</p>
          <p className="mt-1 text-sm text-brand-soft/70">12 credits remaining</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["COMP 301", "MATH 240", "+3 more"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-soft/90"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
