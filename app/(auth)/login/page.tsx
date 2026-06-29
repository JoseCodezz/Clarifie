import type { Metadata } from "next";
import Link from "next/link";
import { AuthTabs } from "@/components/auth/auth-tabs";
import { LoginForm } from "@/components/auth/login-form";
import { GoogleButton } from "@/components/auth/google-button";

export const metadata: Metadata = {
  title: "Sign in — Clarifie",
};

export default async function LoginPage({
  searchParams,
}: PageProps<"/login">) {
  // Preserve the page the user was trying to reach before being bounced here.
  const { next } = await searchParams;
  const nextPath = typeof next === "string" ? next : undefined;

  return (
    <div className="flex flex-col gap-6">
      <AuthTabs active="login" />

      <LoginForm next={nextPath} />

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-cream-border" />
        <span className="text-xs font-medium text-ink-muted">or</span>
        <span className="h-px flex-1 bg-cream-border" />
      </div>

      <GoogleButton next={nextPath} />

      <p className="text-center text-sm text-ink-muted">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-brand-deep transition hover:text-ink"
        >
          Sign up free
        </Link>
      </p>
    </div>
  );
}
