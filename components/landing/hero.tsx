"use client";

import { useWaitlist } from "@/components/waitlist/waitlist-provider";

export function Hero() {
  const { openWaitlist } = useWaitlist();

  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-20 text-center sm:pt-32 sm:pb-28">
      <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
        Turn your syllabus
        <br />
        into a plan.
      </h1>
      <p className="mt-6 max-w-xl text-base text-ink-muted sm:text-lg">
        Upload your syllabus and Clarifie automatically builds your semester plan in seconds.
      </p>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={openWaitlist}
          className="inline-flex h-11 items-center justify-center rounded-full bg-brand-soft px-6 text-sm font-semibold text-brand-deep transition hover:bg-brand hover:text-ink"
        >
          Get clarifie free
        </button>
        <a
          href="#how-it-works"
          className="inline-flex h-11 items-center justify-center rounded-full border border-brand-soft px-6 text-sm font-medium text-brand-deep transition hover:border-brand hover:bg-brand-soft/50"
        >
          See how it works
        </a>
      </div>
    </section>
  );
}
