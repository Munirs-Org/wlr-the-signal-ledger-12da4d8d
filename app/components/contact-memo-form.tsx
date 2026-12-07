"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const TOPICS = [
  "Tips & Leaks",
  "Corrections",
  "Partnerships",
  "Advertising",
  "General Info",
];

export default function ContactMemoForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [dateLine, setDateLine] = useState("");

  useEffect(() => {
    const d = new Date();
    setDateLine(
      d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
      })
    );
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model") || params.get("order");
    const subject = params.get("subject");
    if (item) {
      const match = TOPICS.find((t) => t.toLowerCase() === item.toLowerCase());
      if (match) setTopic(match);
      setMessage((m) => m || `Regarding: ${item}`);
    }
    if (subject) {
      const match = TOPICS.find((t) => t.toLowerCase() === subject.toLowerCase());
      if (match) setTopic(match);
      else setMessage((m) => m || subject);
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete the required fields so your signal can be routed.");
      return;
    }
    setError("");
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setSent(true);
      try {
        window.dispatchEvent(
          new CustomEvent("wlr:open-quote", { detail: { mode: "inquiry" } })
        );
      } catch {
        /* fallback: confirmation state below */
      }
    }, 600);
  }

  return (
    <section
      id="contact-contact-memo-form"
      aria-labelledby="memo-form-heading"
      className="wlr-bg-grid bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-xl">
          <div className="rounded-xl border border-border bg-background p-6 md:p-10 shadow-sm">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
              MEMO
            </p>
            <h2
              id="memo-form-heading"
              className="mt-2 font-serif text-3xl text-ink"
            >
              Send a Signal
            </h2>
            <p className="mt-3 font-sans text-base text-ink/70">
              Contact The Signal Ledger directly. Fields marked required are
              needed to route your message to the right desk.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1 border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.15em] text-ink/50">
              <span className="tabular-nums">DATE: {dateLine || "\u00a0"}</span>
              <span>FROM: READER</span>
              <span>TO: THE SIGNAL LEDGER</span>
            </div>

            {sent ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-lg border border-border bg-surface-alt p-6 text-center"
              >
                <p className="font-serif text-xl text-ink">Signal received.</p>
                <p className="mt-2 font-sans text-sm text-ink/70">
                  Thank you. Your message has been routed to the right desk and
                  the team will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-6" noValidate>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="memo-name">
                      Name <span aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="memo-name"
                      name="name"
                      required
                      aria-required="true"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="focus-visible:ring-2"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="memo-email">
                      Email <span aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="memo-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="focus-visible:ring-2"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="memo-topic">Topic</Label>
                  <select
                    id="memo-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-10 w-full rounded-md border border-border bg-background px-3 font-sans text-sm text-ink focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="memo-message">
                    Message <span aria-hidden="true">*</span>
                  </Label>
                  <Textarea
                    id="memo-message"
                    name="message"
                    required
                    aria-required="true"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What should the Ledger know?"
                    className="focus-visible:ring-2"
                  />
                </div>

                <div aria-live="polite">
                  {error ? (
                    <p className="font-sans text-sm text-primary">{error}</p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  disabled={pending}
                  className="w-full bg-primary text-primary-foreground"
                >
                  {pending ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground"
                      />
                      Sending
                    </span>
                  ) : (
                    "Submit Signal"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
