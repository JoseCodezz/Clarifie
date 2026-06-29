"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  error?: string;
  // Set when Supabase requires email confirmation before a session is issued
  // (depends on the project's "Confirm email" auth setting).
  needsConfirmation?: boolean;
};

// Sign an existing user in, then send them where they were headed (or the
// dashboard). The proxy + dashboard layout handle the onboarding redirect.
export async function login(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: error.message };

  // Only allow internal redirect targets (avoid open-redirect via ?next=).
  redirect(next.startsWith("/") ? next : "/dashboard");
}

// Create a new account. On success a profile row is auto-created by the DB
// trigger; the user flows into onboarding to fill it in.
export async function signup(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const firstName = String(formData.get("first_name") ?? "").trim();
  const lastName = String(formData.get("last_name") ?? "").trim();
  const fullName = `${firstName} ${lastName}`.trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  // Optional — "" means the user didn't pick one. Stored as null in that case.
  const schoolType = String(formData.get("school_type") ?? "").trim() || null;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, school_type: schoolType } },
  });

  if (error) return { error: error.message };

  // If "Confirm email" is enabled in Supabase, no session is returned yet —
  // surface a "check your inbox" message instead of routing into the app.
  if (!data.session) return { needsConfirmation: true };

  redirect("/onboarding");
}

export async function signout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
