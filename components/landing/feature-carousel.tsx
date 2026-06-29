"use client";

import { useState } from "react";

export type CarouselSlide = {
  title: string;
  description: string;
  visual: React.ReactNode;
};

type Props = {
  id?: string;
  sectionTitle: string;
  kicker: string;
  headlineInsideCard: string;
  slides: CarouselSlide[];
  /** "right" places the textual card on the right, visual on the left. */
  textSide?: "left" | "right";
};

export function FeatureCarousel({
  id,
  sectionTitle,
  kicker,
  headlineInsideCard,
  slides,
  textSide = "left",
}: Props) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const textCard = (
    <div className="flex h-full flex-col justify-between gap-12 p-8 sm:p-10">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
          {kicker}
        </p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {headlineInsideCard}
        </h3>
      </div>
      <div>
        <h4 className="text-lg font-semibold text-ink">{slide.title}</h4>
        <p className="mt-1.5 max-w-xs text-sm text-ink-muted">
          {slide.description}
        </p>
        <div className="mt-6 flex gap-1.5" role="tablist" aria-label={sectionTitle}>
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const visualCard = (
    <div className="relative flex h-full min-h-[320px] items-center justify-center bg-gradient-to-br from-cream-soft via-cream to-cream-soft p-6 sm:min-h-[400px] sm:p-10">
      {/* TODO(video): once demo recordings are ready, replace the inner placeholder
          with <video src={slide.videoSrc} autoPlay muted loop playsInline className="h-full w-full object-cover" /> */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-cream-border bg-surface shadow-xl shadow-ink/15 ring-1 ring-ink/5">
        <div className="flex items-center gap-1.5 border-b border-cream-border bg-cream-soft/60 px-4 py-2.5">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="ml-auto rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-brand-deep">
            Preview
          </span>
        </div>
        <div className="flex items-center justify-center p-5">
          {slide.visual}
        </div>
      </div>
    </div>
  );

  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <h2
        className={`text-2xl font-bold tracking-tight text-ink sm:text-3xl ${
          textSide === "right" ? "text-right" : "text-left"
        }`}
      >
        {sectionTitle}
      </h2>
      <div className="mt-6 overflow-hidden rounded-3xl border border-cream-border bg-surface shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {textSide === "left" ? (
            <>
              {textCard}
              <div className="border-t border-cream-border md:border-l md:border-t-0">
                {visualCard}
              </div>
            </>
          ) : (
            <>
              <div className="border-b border-cream-border md:border-b-0 md:border-r">
                {visualCard}
              </div>
              {textCard}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
