import Link from "next/link";
import { FileText, BookOpen, ListChecks } from "lucide-react";
import {
  GeneratedImage_a53_about__features_1,
  GeneratedImage_a53_about__features_3,
} from "../../components/generated-assets";

const steps = [
  {
    index: "01",
    label: "Brief",
    title: "Daily concise digests",
    body:
      "Concise digests delivered by 6 AM ET, summarizing crucial developments across energy infrastructure, AI silicon, and urban transit without the noise.",
    icon: FileText,
    image: null as null | "features_1",
  },
  {
    index: "02",
    label: "Explainer",
    title: "Deep-dive analysis",
    body:
      "Long-form analysis that unpacks complex regulatory, technological, and economic concepts so you can act on what the headlines leave out.",
    icon: BookOpen,
    image: "features_1" as const,
  },
  {
    index: "03",
    label: "Tracker",
    title: "Structured policy index",
    body:
      "A structured index monitoring key legislation, funding opportunities, and policy milestones as they move through the pipeline.",
    icon: ListChecks,
    image: "features_3" as const,
  },
];

export default function AboutFeaturesNumbered() {
  return (
    <section
      id="how-we-work"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            // Method
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-foreground">
            How We Work
          </h2>
          <div className="mt-4 h-px w-24 bg-[var(--border)]" />
          <p className="mt-4 font-sans text-base text-muted-foreground">
            Three disciplined formats, one daily cadence.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.index}
                className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors focus-within:ring-2 focus-within:ring-[var(--primary)] hover:border-[var(--primary)]"
              >
                <Link
                  href="/blog"
                  aria-label={`Read the latest ${step.label} coverage`}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                />
                {step.image ? (
                  <div className="h-44 w-full overflow-hidden border-b border-[var(--border)]">
                    {step.image === "features_1" ? (
                      <GeneratedImage_a53_about__features_1 className="h-full w-full object-cover" />
                    ) : (
                      <GeneratedImage_a53_about__features_3 className="h-full w-full object-cover" />
                    )}
                  </div>
                ) : null}
                <div className="p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm tabular-nums text-[var(--primary)]">
                      {step.index}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {step.label}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-balance font-serif text-xl text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-sans text-base text-muted-foreground">
                    {step.body}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-[var(--primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="relative z-10 font-mono text-xs uppercase tracking-[0.2em]">
                      Read the latest
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-md bg-[var(--primary)] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Contact the Newsroom
          </Link>
        </div>
      </div>
    </section>
  );
}
