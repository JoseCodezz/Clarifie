"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { useWaitlist } from "@/components/waitlist/waitlist-provider";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
];

const SCROLL_THRESHOLD = 24;

export function Navbar() {
  const { openWaitlist } = useWaitlist();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300 ease-out ${
        compact ? "px-4 pt-3 sm:pt-4" : "px-0 pt-0"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`flex items-center transition-all duration-300 ease-out ${
          compact
            ? "h-12 gap-5 rounded-full border border-cream-border/80 bg-cream/90 px-5 shadow-lg shadow-ink/10 backdrop-blur-md supports-[backdrop-filter]:bg-cream/75 sm:gap-7 sm:px-6"
            : "h-16 w-full max-w-6xl justify-between gap-8 border-b border-transparent px-6"
        }`}
      >
        <Link
          href="/"
          aria-label="Clarifie home"
          className="shrink-0 transition-transform duration-300"
        >
          <Wordmark size={compact ? "sm" : "md"} />
        </Link>

        <div
          className={`items-center transition-all duration-300 ${
            compact ? "flex gap-4 sm:gap-6" : "hidden gap-8 md:flex"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-ink-muted transition hover:text-ink ${
                compact ? "text-xs sm:text-sm" : "text-sm"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={openWaitlist}
          className={`inline-flex items-center justify-center rounded-full bg-brand-soft font-medium text-brand-deep transition hover:bg-brand hover:text-ink ${
            compact ? "h-8 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm" : "h-9 px-4 text-sm"
          }`}
        >
          Get started
        </button>
      </nav>
    </header>
  );
}
