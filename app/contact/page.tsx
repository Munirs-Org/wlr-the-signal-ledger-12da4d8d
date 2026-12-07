import type { Metadata } from "next";
import ContactCta from "../components/contact-cta";
import ContactDirectory from "../components/contact-directory";
import ContactEditorialAside from "../components/contact-editorial-aside";
import ContactHero from "../components/contact-hero";

export const metadata: Metadata = {
  title: "The Signal Ledger | Contact The Signal Ledger (HQ)",
  description:
    "Discover contact the signal ledger with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Call us now.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#f7f5f0] text-[#141414]">
      <ContactHero />
      <ContactDirectory />
      <ContactEditorialAside />
      <ContactCta />
    </div>
  );
}
