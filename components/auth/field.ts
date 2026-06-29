// Shared styling for the auth forms (login + signup) so they stay consistent.
// Recolored to the Clarifie scheme: cream borders, baby-blue focus ring, a
// deep-blue primary button, and a neutral white Google button.

export const fieldClass =
  "w-full rounded-xl border border-cream-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-60";

export const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export const primaryBtnClass =
  "inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-deep px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70";

export const googleBtnClass =
  "inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-cream-border bg-white px-6 text-sm font-semibold text-ink transition hover:bg-cream-soft/50 disabled:cursor-not-allowed disabled:opacity-60";
