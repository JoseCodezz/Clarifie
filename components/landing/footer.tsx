import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

const links = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-cream-border/70 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Wordmark size="sm" />
        <nav className="flex gap-8 text-sm text-ink-muted">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
