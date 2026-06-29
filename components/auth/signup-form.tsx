"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { signup, type AuthState } from "@/app/(auth)/actions";
import { fieldClass, labelClass, primaryBtnClass } from "./field";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={primaryBtnClass}>
      {pending ? "Creating account…" : "Create my account"}
    </button>
  );
}

export function SignupForm() {
  const [state, formAction] = useActionState<AuthState, FormData>(signup, {});

  if (state.needsConfirmation) {
    return (
      <div className="rounded-2xl bg-brand-soft/50 px-5 py-6 text-center">
        <span className="text-3xl" aria-hidden="true">
          ✉️
        </span>
        <p className="mt-3 text-sm font-medium text-ink">Check your inbox</p>
        <p className="mt-1 text-sm text-ink-muted">
          We sent you a confirmation link. Click it to finish setting up your
          account, then come back to log in.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {/* First / last name */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="signup-first" className={labelClass}>
            First name
          </label>
          <input
            id="signup-first"
            name="first_name"
            type="text"
            required
            autoComplete="given-name"
            placeholder="Alex"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="signup-last" className={labelClass}>
            Last name
          </label>
          <input
            id="signup-last"
            name="last_name"
            type="text"
            required
            autoComplete="family-name"
            placeholder="Chen"
            className={fieldClass}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="signup-email" className={labelClass}>
          Email
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          className={fieldClass}
        />
      </div>

      {/* School type — optional, keeps the door open for high schoolers */}
      <div>
        <label htmlFor="signup-school" className={labelClass}>
          School{" "}
          <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <div className="relative">
          <select
            id="signup-school"
            name="school_type"
            defaultValue=""
            className={`${fieldClass} appearance-none pr-10`}
          >
            <option value="">Select your school</option>
            <option value="university">College / University</option>
            <option value="high_school">High school</option>
            <option value="other">Other</option>
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-muted"
          >
            ▾
          </span>
        </div>
      </div>

      {/* Password */}
      <div>
        <label htmlFor="signup-password" className={labelClass}>
          Password
        </label>
        <input
          id="signup-password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Min. 8 characters"
          className={fieldClass}
        />
      </div>

      {state.error ? (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700"
        >
          {state.error}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
