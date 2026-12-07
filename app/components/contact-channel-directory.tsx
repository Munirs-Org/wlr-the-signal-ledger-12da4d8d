"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

const CHANNELS: { label: string; description: string }[] = [
  {
    label: "Tips & Leaks",
    description:
      "Secure channels and encrypted signal methods for whistleblowers sharing documents with our newsroom.",
  },
  {
    label: "Corrections",
    description:
      "Report inaccuracies and typos in any briefing. Every submission receives immediate editorial review.",
  },
  {
    label: "Partnerships",
    description:
      "Collaborations, event co-hosting, and joint initiatives with newsrooms, researchers, and civic groups.",
  },
  {
    label: "Advertising",
    description:
      "Sponsored briefings and site-wide ad placements. Ask for the current media kit and rate schedule.",
  },
  {
    label: "General Info",
    description:
      "Questions, feedback, and general comments about The Signal Ledger and our coverage beats.",
  },
];

export default function ContactChannelDirectory() {
  const router = useRouter();

  const openInquiry = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { service: "General Inquiries", mode: "inquiry" },
      })
    );
    // Fallback: if no modal is mounted, route to the contact form.
    window.setTimeout(() => {
      if (!document.querySelector("[data-quote-modal]")) {
        router.push("/contact");
      }
    }, 350);
  }, [router]);

  return (
    <section
      id="contact-channel-directory"
      aria-labelledby="channel-directory-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
          Direct Lines
        </p>
        <h2
          id="channel-directory-heading"
          className="mt-3 font-serif text-4xl text-ink"
        >
          Mono Channel List
        </h2>
        <p className="mt-3 max-w-xl font-sans text-base text-ink/70">
          Route your message to the right desk.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={openInquiry}
            className="inline-flex items-center rounded-[8px] bg-primary px-5 py-2.5 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            General Inquiries
          </button>
        </div>

        <dl className="mt-12 border-t border-border">
          {CHANNELS.map((channel) => (
            <div
              key={channel.label}
              className="grid grid-cols-1 gap-4 border-b border-border py-6 md:grid-cols-[220px_1fr] md:gap-x-8"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60 md:pt-1">
                {channel.label}
              </dt>
              <dd className="min-w-0 font-sans text-base text-ink/70">
                {channel.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
