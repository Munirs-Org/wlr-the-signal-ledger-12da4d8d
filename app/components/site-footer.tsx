import Link from "next/link";
import { siteConfig } from "../../site-config";

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;
  const serviceAreas = contact?.serviceAreas ?? [];

  return (
    <footer className="w-full bg-[#f7f5f0] border-t border-[#d8d4ca]">
      {/* Wire-feed status bar */}
      <div className="w-full bg-[#141414] text-[#f7f5f0]">
        <p className="mx-auto max-w-6xl px-6 py-3 font-mono text-xs tracking-widest uppercase text-center">
          // The Signal Ledger | Published from Washington, DC
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block" aria-label="The Signal Ledger home">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="The Signal Ledger logo"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">The Signal Ledger</span>
            </Link>
            {serviceAreas.length > 0 && (
              <p className="mt-4 text-sm text-[#141414]/70">
                Serving {serviceAreas.join(", ")}
              </p>
            )}
          </div>

          {/* Navigation column */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#141414]/60">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="text-[#141414] hover:text-[#c8102e]">Home</Link></li>
              <li><Link href="/about" className="text-[#141414] hover:text-[#c8102e]">About</Link></li>
              <li><Link href="/contact" className="text-[#141414] hover:text-[#c8102e]">Contact</Link></li>
              <li><Link href="/blog" className="text-[#141414] hover:text-[#c8102e]">Blog</Link></li>
            </ul>
          </nav>

          {/* Locations column */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#141414]/60">
              Locations
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-[#141414] hover:text-[#c8102e]">
                  Washington, DC
                </Link>
              </li>
            </ul>
            {contact?.email && (
              <p className="mt-4 text-sm text-[#141414]/70">{contact.email}</p>
            )}
            {contact?.phone && (
              <p className="mt-1 text-sm text-[#141414]/70">{contact.phone}</p>
            )}
            {contact?.address && (
              <p className="mt-1 text-sm text-[#141414]/70">{contact.address}</p>
            )}
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-10 border-t border-[#d8d4ca] pt-6">
          <p className="text-sm text-[#141414]/70">
            © 2026 The Signal Ledger. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
