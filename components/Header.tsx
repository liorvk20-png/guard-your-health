"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import { nav } from "@/lib/content";

export default function Header({ markSrc }: { markSrc: string | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        {/* Brand lockup — shield mark + wordmark (see components/Logo.tsx) */}
        <Link href="/" className="flex items-center gap-3" aria-label="Guard Your Health — home">
          <Logo markSrc={markSrc} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 py-2 text-sm text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </Link>
                <div className="invisible absolute left-0 top-full min-w-44 rounded-lg border border-line bg-panel py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-muted transition-colors hover:text-accent"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="py-2 text-sm text-ink transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Phone + CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/#lead"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-accent-soft"
          >
            Free Analysis Call
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded p-2 text-ink md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-line bg-panel md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto max-w-6xl px-4 py-3">
            {nav.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block py-2.5 text-ink"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="block py-2 pl-4 text-sm text-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
