"use client";

import { useWaitlist } from "@/components/waitlist/waitlist-provider";

export function FinalCTA() {
  const { openWaitlist } = useWaitlist();
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Built from Experience, not Assumption.
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted">
        Clarifie was built after struggling to keep up with multiple courses,
        deadlines, and scattered tools every semester.
      </p>
      <div className="mt-8">
        <button
          type="button"
          onClick={openWaitlist}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-brand-soft px-6 text-sm font-semibold text-brand-deep transition hover:bg-brand hover:text-ink"
        >
          Get started <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
