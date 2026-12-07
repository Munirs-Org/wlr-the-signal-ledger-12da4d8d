import Link from "next/link";

const HEADLINES = [
  { text: "DOE hydrogen hub funding", href: "/blog/grid-storage-briefs" },
  { text: "CHIPS Act notice update", href: "/blog/ai-silicon-supply" },
  { text: "Washington Metro bus network plan", href: "/blog/urban-transit-outlook" },
  { text: "Clean energy policy tracker", href: "/blog/clean-energy-policy" },
  { text: "Grid storage briefs: policy shifts explained", href: "/blog/grid-storage-briefs-policy-shifts-explained" },
  { text: "AI silicon supply: cost drivers in 2026", href: "/blog/ai-silicon-supply-cost-drivers-in-2026" },
  { text: "What drives urban transit outlook", href: "/blog/what-drives-urban-transit-outlook" },
  { text: "Clean energy policy vs legacy infrastructure", href: "/blog/clean-energy-policy-vs-legacy-infrastructure" },
  { text: "How teams evaluate grid storage briefs", href: "/blog/how-teams-evaluate-grid-storage-briefs" },
  { text: "5 signals shaping AI silicon supply", href: "/blog/5-signals-shaping-ai-silicon-supply" },
];

export default function BlogWireFeed() {
  const track = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex w-max shrink-0 items-center gap-0 whitespace-nowrap animate-[wire-scroll_48s_linear_infinite] motion-reduce:animate-none"
    >
      {HEADLINES.map((item) => (
        <span key={item.text} className="flex items-center font-mono text-sm">
          <Link
            href={item.href}
            tabIndex={hidden ? -1 : 0}
            className="px-4 text-[var(--primary-foreground)]/90 transition-colors hover:text-[var(--primary-foreground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-foreground)]"
          >
            {item.text}
          </Link>
          <span className="text-[var(--primary-foreground)]/50">//</span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Wire Feed"
      className="w-full overflow-hidden bg-[var(--accent)] py-3"
    >
      <div
        className="relative flex w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex">
          {track(false)}
          {track(true)}
        </div>
      </div>
      <style>{`
        @keyframes wire-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .motion-reduce\\:animate-none { animation: none; }
        }
      `}</style>
    </section>
  );
}
