import type { Metadata } from "next";
import Link from "next/link";
import { AuthTabs } from "@/components/auth/auth-tabs";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create your account — Clarifie",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-6">
      <AuthTabs active="signup" />

      <SignupForm />

      <p className="text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-brand-deep transition hover:text-ink"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
