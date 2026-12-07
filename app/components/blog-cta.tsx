import Link from "next/link";

export default function BlogCta() {
  return (
    <section
      aria-labelledby="blog-cta-heading"
      className="w-full bg-[#141414] py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2
          id="blog-cta-heading"
          className="font-serif text-4xl tracking-tight text-[#f7f5f0] md:text-5xl"
        >
          Daily Insights, Straight to Your Inbox
        </h2>
        <p className="mt-4 font-sans text-lg text-[#d8d4ca]">
          Concise. Authoritative. Essential.
        </p>
        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-[8px] bg-[#c8102e] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
          >
            Read Today&apos;s Briefings
          </Link>
        </div>
      </div>
    </section>
  );
}
