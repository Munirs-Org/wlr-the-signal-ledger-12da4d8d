"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const siteName = siteConfig.header?.siteName ?? "The Signal Ledger";

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/90">
      {/* Main bar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:h-20">
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center"
          aria-label={`${siteName} home`}
        >
          <img
            src={siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt={`${siteName} logo`}
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Center nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center md:flex"
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item, i) => (
              <li key={item.href} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-2 text-[var(--border)]"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className={`rounded px-2 py-1 font-body text-sm tracking-wide transition-colors hover:text-[var(--primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] ${
                    pathname === item.href
                      ? "text-[var(--primary)]"
                      : "text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA (desktop) */}
        <div className="hidden shrink-0 md:block">
          <Link
            href="/contact"
            className="inline-flex items-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-4 py-2 font-body text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Read Today&apos;s Briefings
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-md p-2 text-[var(--foreground)] hover:bg-[var(--surface-alt)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Utility wire-feed bar */}
      <div className="hidden border-t border-[var(--border)] md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-[var(--primary)]" />
            Breaking News
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-[var(--primary)]" />
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--foreground)]">
            Tuesday, October 26, 2024 <span aria-hidden="true">|</span> 6:00 AM ET
          </p>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-[var(--primary)]" />
            Breaking News
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-[var(--primary)]" />
          </p>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--border)] bg-[var(--background)] md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-6 py-4">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-[var(--border)] last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 font-body text-base ${
                    pathname === item.href
                      ? "text-[var(--primary)]"
                      : "text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-[8px] bg-[var(--primary)] px-4 py-2.5 font-body text-sm font-medium text-[var(--primary-foreground)]"
              >
                Read Today&apos;s Briefings
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
