"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function WlrTemplatesBlogNewsletterBand() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--primary-foreground)]/70">
              Daily Briefing
            </p>
            <h2
              id="newsletter-heading"
              className="mt-3 font-serif text-2xl md:text-3xl text-[var(--primary-foreground)]"
            >
              Stay Ahead of the Curve
            </h2>
            <p className="mt-3 font-sans text-sm text-[var(--primary-foreground)]/80">
              Get daily energy, AI, and transit briefs delivered each morning.
            </p>
            <ul className="mt-4 space-y-1.5">
              <li className="flex items-center gap-2 font-sans text-sm text-[var(--primary-foreground)]/80">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--primary-foreground)]"
                />
                Free daily brief
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-[var(--primary-foreground)]/80">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--primary-foreground)]"
                />
                Unsubscribe anytime
              </li>
            </ul>
          </div>

          <div className="min-w-0 md:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="min-w-0">
              <Label
                htmlFor="newsletter-email"
                className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--primary-foreground)]/70"
              >
                Email address
              </Label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-status"
                  className="min-w-0 flex-1 border-[var(--primary-foreground)]/30 bg-[var(--primary-foreground)]/10 text-[var(--primary-foreground)] placeholder:text-[var(--primary-foreground)]/50 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)]"
                />
                <Link
                  href="/contact"
                  data-open-quote="true"
                  data-modal-mode="inquiry"
                  aria-label="Subscribe to the daily briefing"
                  className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
                >
                  Subscribe
                </Link>
              </div>
              <p
                id="newsletter-status"
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[1.25rem] font-sans text-sm text-[var(--primary-foreground)]/80"
              >
                {status === "error"
                  ? "Please enter a valid email address."
                  : status === "success"
                    ? "Thanks. Check your inbox to confirm your subscription."
                    : ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
