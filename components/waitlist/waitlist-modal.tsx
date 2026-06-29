"use client";

import { WaitlistForm } from "./waitlist-form";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function WaitlistModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-title"
    >
      <button
        type="button"
        aria-label="Close waitlist dialog"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-surface p-8 shadow-2xl shadow-ink/10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-ink-muted transition hover:bg-cream-soft hover:text-ink"
        >
          <span aria-hidden="true" className="text-lg leading-none">×</span>
        </button>
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-deep">
            Join the waitlist
          </p>
          <h2 id="waitlist-title" className="mt-2 text-2xl font-semibold tracking-tight">
            Be first to try Clarifie.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Drop your email and we&apos;ll let you know the moment we open access.
          </p>
        </div>
        <WaitlistForm onSuccess={() => setTimeout(onClose, 1800)} />
      </div>
    </div>
  );
}
