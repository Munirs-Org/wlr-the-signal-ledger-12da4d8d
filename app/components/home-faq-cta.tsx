"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "What is The Signal Ledger?",
    a: "A daily brief covering energy infrastructure, AI silicon supply chains, and urban transit, written for readers who need the signal without the noise.",
  },
  {
    q: "How often is it published?",
    a: "Every weekday morning. Each edition pairs concise news briefs with a deep-dive explainer and the latest policy tracker updates.",
  },
  {
    q: "How do I subscribe?",
    a: "The daily email is free, and the policy trackers carry no paywall. Sign up once and the briefing lands in your inbox each weekday.",
  },
];

export default function HomeFaqCta() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="wlr-bg-grid bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_420px] md:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink">
              Reader Questions
            </h2>
            <p className="mt-3 max-w-xl font-sans text-base text-muted-foreground">
              How the Ledger works, subscriptions, and how to reach the desk.
            </p>

            <div className="mt-8 border-t border-border">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="border-b border-border">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-base font-medium text-ink transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <span>{item.q}</span>
                      <Plus
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      className={`grid transition-all duration-200 ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pb-5 pr-8 font-sans text-base text-muted-foreground">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              The Daily Brief
            </p>
            <h3 className="mt-3 font-serif text-2xl md:text-3xl text-ink">
              Read Today&apos;s Briefings
            </h3>
            <p className="mt-3 font-sans text-base text-muted-foreground">
              Concise briefs, deep-dive explainers, and policy trackers from
              Washington, DC, delivered every weekday morning.
            </p>
            <Button asChild className="mt-6 w-full">
              <Link href="/contact">Contact the Desk</Link>
            </Button>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              Free daily email · No paywall on trackers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
