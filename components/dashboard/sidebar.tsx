"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/brand/wordmark";
import { signout } from "@/app/(auth)/actions";

// Primary dashboard navigation. `disabled` items are sections that don't have a
// route yet — they render dimmed and non-clickable so nothing 404s while the
// app is being built out. Drop the flag (and add the route) as each ships.
type NavItem = {
  label: string;
  href: string;
  icon: string;
  disabled?: boolean;
};

const NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "🏠" },
  { label: "Classes", href: "/dashboard/classes", icon: "📚", disabled: true },
  { label: "Calendar", href: "/dashboard/calendar", icon: "🗓️", disabled: true },
  { label: "Deadlines", href: "/dashboard/deadlines", icon: "⏰", disabled: true },
  { label: "Settings", href: "/dashboard/settings", icon: "⚙️", disabled: true },
];

export function Sidebar({ name, email }: { name: string; email: string }) {
  const pathname = usePathname();
  const initial = name.trim().charAt(0).toUpperCase() || "U";

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-cream-border bg-surface">
      <div className="flex h-16 items-center px-6">
        <Link
          href="/dashboard"
          aria-label="Clarifie dashboard"
          className="transition-opacity hover:opacity-80"
        >
          <Wordmark size="md" />
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {NAV.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          if (item.disabled) {
            return (
              <span
                key={item.label}
                aria-disabled="true"
                className="flex cursor-not-allowed items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-ink-muted/50"
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
                <span className="ml-auto rounded-full bg-cream-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted/70">
                  Soon
                </span>
              </span>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-brand-soft text-brand-deep"
                  : "text-ink-muted hover:bg-cream-soft hover:text-ink"
              }`}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-cream-border p-3">
        <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-ink">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{name}</p>
            <p className="truncate text-xs text-ink-muted">{email}</p>
          </div>
          <form action={signout}>
            <button
              type="submit"
              aria-label="Sign out"
              title="Sign out"
              className="rounded-full px-2 py-1 text-xs font-medium text-ink-muted transition hover:bg-cream-soft hover:text-ink"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
