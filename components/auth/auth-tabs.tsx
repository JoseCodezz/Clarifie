import Link from "next/link";

// Log in / Sign up switcher that sits above the form. Each tab is just a link
// to the other route; `active` comes from the page so this stays a server
// component. The proxy keeps the routes in sync with auth state.
export function AuthTabs({ active }: { active: "login" | "signup" }) {
  return (
    <div className="flex items-center gap-6 border-b border-cream-border">
      <Tab href="/login" label="Log in" active={active === "login"} />
      <Tab href="/signup" label="Sign up" active={active === "signup"} />
    </div>
  );
}

function Tab({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`-mb-px border-b-2 pb-3 text-sm transition ${
        active
          ? "border-brand-deep font-semibold text-ink"
          : "border-transparent font-medium text-ink-muted hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}
