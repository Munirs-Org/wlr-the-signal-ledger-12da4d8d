import { GeneratedImage_a53_home__product_grid_1 } from "../../components/generated-assets";

const headlines = [
  "DOE announces $7B for hydrogen hubs",
  "CHIP Act funding update",
  "Grid interconnection queue hits record length",
  "Transit ridership recovers in Washington, DC",
];

function TickerTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-6 pr-6 font-mono text-sm tabular-nums text-[var(--primary-foreground)]"
    >
      {headlines.map((h, i) => (
        <span key={i} className="flex shrink-0 items-center gap-6 whitespace-nowrap">
          <span>{h}</span>
          <span className="text-[var(--primary)]">//</span>
        </span>
      ))}
    </div>
  );
}

export default function HomeTickerBand() {
  return (
    <section
      aria-label="Wire feed"
      className="relative w-full overflow-hidden border-y border-[var(--border)] bg-[var(--accent)] py-3"
    >
      <div className="pointer-events-none absolute inset-0 h-full w-full opacity-20">
        <GeneratedImage_a53_home__product_grid_1 className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--primary-foreground)]">
          Wire Feed
        </h2>
      </div>
      <div className="relative mt-2 flex w-max animate-[ticker-scroll_40s_linear_infinite] motion-reduce:animate-none">
        <TickerTrack />
        <TickerTrack hidden />
      </div>
      <style>{`@keyframes ticker-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}
