import Link from "next/link";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full border-t border-[#d8d4ca] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="inline-flex items-center"
            aria-label="The Signal Ledger home"
          >
            <img
              src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
              alt="The Signal Ledger logo"
              loading="eager"
              decoding="sync"
              className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
            />
            <span className="sr-only">The Signal Ledger</span>
          </Link>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {navLinks.map((link, i) => (
                <li key={link.href} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[#141414]/40">
                      ·
                    </span>
                  )}
                  <Link
                    href={link.href}
                    className="text-[15px] text-[#141414] transition-colors hover:text-[#c8102e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#d8d4ca] pt-6 text-center">
          <p className="text-sm text-[#141414]/70">
            © 2026 The Signal Ledger. All rights reserved.
            {contact?.serviceAreas && contact.serviceAreas.length > 0 && (
              <>
                {" | "}
                Serving {contact.serviceAreas.join(", ")}
              </>
            )}
          </p>
          {contact?.email && (
            <p className="mt-1 text-sm text-[#141414]/70">{contact.email}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
