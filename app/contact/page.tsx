import type { Metadata } from "next";
import ContactChannelDirectory from "../components/contact-channel-directory";
import ContactCtaBand from "../components/contact-cta-band";
import ContactFaqExcerpt from "../components/contact-faq-excerpt";
import ContactHero from "../components/contact-hero";
import ContactMemoForm from "../components/contact-memo-form";

export const metadata: Metadata = {
  title: "The Signal Ledger | Contact The Signal Ledger (HQ)",
  description:
    "Discover contact the signal ledger with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMemoForm />
      <ContactChannelDirectory />
      <ContactFaqExcerpt />
      <ContactCtaBand />
    </>
  );
}
