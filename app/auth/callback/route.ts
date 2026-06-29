import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// OAuth (and email-confirmation) redirect target. Supabase sends the user here
// with a `?code=`, which we exchange for a session cookie, then forward them
// into the app. The dashboard layout handles the onboarding redirect.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next");
  const redirectTo = next?.startsWith("/") ? next : "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
