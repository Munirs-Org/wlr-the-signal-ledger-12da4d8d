import Link from "next/link";
import { Radio } from "lucide-react";

export default function HomeTicker() {
  return (
    <section
      aria-label="Breaking brief"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-hidden px-6 py-3 md:px-12">
        <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--primary-foreground)]">
          <Radio className="h-4 w-4" aria-hidden="true" />
          Breaking
        </span>
        <div
          aria-live="polite"
          className="group relative min-w-0 flex-1 overflow-hidden"
        >
          <div className="flex w-max animate-[ticker-marquee_28s_linear_infinite] items-center gap-16 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-[var(--primary-foreground)] group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:whitespace-normal">
            <span>Energy Dept. allocates $50M for grid resilience in the Northwest</span>
            <span>Energy Dept. allocates $50M for grid resilience in the Northwest</span>
          </div>
        </div>
        <Link
          href="/blog"
          className="shrink-0 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-[var(--primary-foreground)] underline decoration-1 underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-foreground)]"
        >
          Read the brief
        </Link>
      </div>
      <style>{`
        @keyframes ticker-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[ticker-marquee_28s_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </section>
  );
}
