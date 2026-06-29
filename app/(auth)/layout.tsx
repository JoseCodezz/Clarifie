import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";

// Split-screen shell for /login and /signup: dark brand panel on the left,
// the form on the right. Lives in the (auth) route group so it wraps only the
// auth pages — the landing Navbar/Footer never render here.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-dvh flex-1 bg-surface">
      <AuthBrandPanel />
      <div className="flex flex-1 items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </main>
  );
}
