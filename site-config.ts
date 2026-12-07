/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "The Signal Ledger",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Blog","href":"/blog"}] },
    cta: {"label":"Read Today's Briefings","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    headerBackground: "#f7f5f0",
    navAlignment: "center",
  },
  footer: {
    siteName: "The Signal Ledger",
    columns: [{"title":"Navigation","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Blog","href":"/blog"}]},{"title":"Locations","links":[{"label":"Washington, DC","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"serviceAreas":["Washington, DC"]},
    legal: "© 2026 The Signal Ledger. All rights reserved.",
  },
};
