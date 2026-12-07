"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const siteName = siteConfig.header?.siteName ?? "The Signal Ledger";
  const logoSrc = siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png";

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/85">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
          aria-label={`${siteName} home`}
        >
          <img
            src={logoSrc}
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
          className="hidden items-center gap-2 md:flex"
        >
          {navItems.map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-3 text-[var(--border)]"
                >
                  ·
                </span>
              )}
              <Link
                href={item.href}
                aria-current={
                  pathname === item.href ? "page" : undefined
                }
                className={`font-body text-[15px] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] ${
                  pathname === item.href
                    ? "font-semibold text-[var(--foreground)]"
                    : "text-[var(--foreground)]/80"
                }`}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden shrink-0 whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-5 py-2.5 font-body text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] sm:inline-flex"
          >
            Read Today&apos;s Briefings
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--foreground)] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={
                    pathname === item.href ? "page" : undefined
                  }
                  className={`block rounded-md px-3 py-2.5 font-body text-[15px] ${
                    pathname === item.href
                      ? "bg-[var(--surface-alt)] font-semibold text-[var(--foreground)]"
                      : "text-[var(--foreground)]/80 hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block rounded-[8px] bg-[var(--primary)] px-5 py-2.5 text-center font-body text-sm font-semibold text-[var(--primary-foreground)]"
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
