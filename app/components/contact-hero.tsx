"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const keyPoints = [
  "Daily briefs on energy infrastructure, AI silicon supply chains, and urban transit",
  "Editorial desk staffed in Washington, DC",
];

export default function ContactHero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("subject");
    if (item) {
      setSubject(item);
      setMessage((prev) => prev || `I'm writing about: ${item}`);
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 600);
  }

  return (
    <section className="wlr-bg-editorial-rules bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left masthead column */}
          <div className="col-span-1 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              // Contact Desk
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight text-foreground md:text-6xl">
              Contact The Signal Ledger
            </h1>
            <p className="mt-5 max-w-xl font-sans text-base text-muted-foreground md:text-lg">
              Reach the newsroom for tips, corrections, partnerships, or
              subscriptions. Our editorial desk in Washington, DC reviews every
              message.
            </p>
            <ul className="mt-8 space-y-4">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span className="font-sans text-sm text-foreground md:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right inquiry card */}
          <div className="col-span-1 min-w-0 lg:col-span-5 lg:col-start-8">
            <div className="rounded-xl border border-border bg-surface p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email Address</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {subject ? (
                  <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                ) : null}
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status !== "idle"}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {status === "sending" ? "Sending..." : "Send Inquiry"}
                </Button>
                <p aria-live="polite" className="min-h-[1.25rem] font-mono text-xs text-muted-foreground">
                  {status === "sent"
                    ? "Thank you. Your inquiry has been received and the editorial desk will follow up."
                    : ""}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
