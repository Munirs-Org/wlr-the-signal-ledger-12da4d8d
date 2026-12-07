export default function ContactEditorialAside() {
  return (
    <section
      id="response-expectations"
      aria-labelledby="response-expectations-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl rounded-[14px] border border-dashed border-muted-foreground/30 px-6 py-12 text-center md:px-12 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            // Response Expectations
          </p>
          <h2
            id="response-expectations-heading"
            className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl"
          >
            What happens next
          </h2>
          <p className="mt-5 font-sans text-base text-muted-foreground">
            Our editorial team reviews submissions within two business days.
            Include enough detail in your message for a timely, accurate reply.
          </p>
        </div>
      </div>
    </section>
  );
}
