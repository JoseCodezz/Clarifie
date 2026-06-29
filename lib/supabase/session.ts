import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Routes that require a signed-in user. Anything under these prefixes is gated.
const PROTECTED_PREFIXES = ["/dashboard", "/onboarding"];
// Auth pages a signed-in user shouldn't see — they get bounced to the app.
const AUTH_PAGES = ["/login", "/signup"];

// Runs from `proxy.ts` on every matched request. Two jobs:
//   1. Refresh the Supabase auth session (rotates cookies so they don't expire).
//   2. Optimistic auth gate — redirect based on whether a session exists.
// The deeper "has the user onboarded?" check lives in the server components
// (dashboard layout / onboarding page), not here — the proxy stays light.
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: getUser() revalidates the token with Supabase. Do not trust
  // getSession() in server code — it isn't guaranteed authentic.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  const isAuthPage = AUTH_PAGES.some((p) => pathname.startsWith(p));

  // Not signed in + visiting a protected route → send to login (remember where
  // they were headed so we can return them after sign-in).
  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // Already signed in but sitting on login/signup → send into the app.
  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
