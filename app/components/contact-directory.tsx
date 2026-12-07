const desks = [
  { label: "NEWSROOM TIPS", email: "tips@thesignalledger.com" },
  { label: "CORRECTIONS", email: "corrections@thesignalledger.com" },
  { label: "PARTNERSHIPS", email: "partnership@thesignalledger.com" },
  { label: "GENERAL INQUIRIES", email: "general@thesignalledger.com" },
];

export default function ContactDirectory() {
  return (
    <section
      id="desk-directory"
      aria-labelledby="desk-directory-heading"
      className="wlr-bg-editorial-rules bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            // Wire Feed
          </p>
          <h2
            id="desk-directory-heading"
            className="mt-3 font-mono text-sm uppercase tracking-[0.15em] text-foreground"
          >
            Contact The Signal Ledger Directly
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm text-muted-foreground">
            Route your message to the right desk for the fastest response.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
            {desks.map((desk) => (
              <div key={desk.email} className="min-w-0 border-l-2 border-primary pl-4">
                <p className="font-mono text-xs uppercase tracking-[0.15em] tabular-nums text-foreground">
                  {desk.label}
                </p>
                <a
                  href={`mailto:${desk.email}`}
                  className="mt-2 inline-block break-words font-sans text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {desk.email}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-border" aria-hidden="true" />
      </div>
    </section>
  );
}
