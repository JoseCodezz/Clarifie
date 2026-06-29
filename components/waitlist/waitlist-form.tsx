"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({ onSuccess }: { onSuccess?: () => void }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      setMessage("You're on the list. Talk soon.");
      setEmail("");
      onSuccess?.();
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  const disabled = status === "submitting" || status === "success";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <input
        id="waitlist-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@school.edu"
        disabled={disabled}
        className="w-full rounded-full border border-cream-border bg-cream-soft/60 px-5 py-3 text-sm text-ink placeholder:text-ink-muted/70 outline-none transition focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={disabled}
        className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-ink shadow-sm transition hover:bg-brand-deep hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting"
          ? "Adding you…"
          : status === "success"
            ? "You're in ✓"
            : "Join the waitlist"}
      </button>
      {message ? (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`text-xs ${status === "error" ? "text-red-600" : "text-brand-deep"}`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
