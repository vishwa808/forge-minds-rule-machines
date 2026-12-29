import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

import { openCookiePreferences } from "@/lib/cookie-consent";
import { BrandLogo } from "./BrandLogo";
import { BRAND, CONTACT, getWhatsAppHref, LEGAL_LINKS, NAV_LINKS } from "./site-links";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  const half = Math.ceil(NAV_LINKS.length / 2);
  const colA = NAV_LINKS.slice(0, half);
  const colB = NAV_LINKS.slice(half);
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  async function copyValue(kind: "phone" | "email", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      toast.success(kind === "phone" ? "Phone number copied" : "Email address copied");
      window.setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 2000);
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  }

  return (
    <footer className="relative border-t border-border bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
      />
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1.2fr] lg:py-16">
        <Reveal className="min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-md"
            aria-label={`${BRAND.legalName} — home`}
          >
            <BrandLogo className="h-14 w-auto" alt={`${BRAND.legalName} logo`} loading="lazy" />
          </Link>
          <p className="font-display mt-4 text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {BRAND.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {BRAND.legalName} builds AI, industrial automation, IoT, smart industrial systems,
            R&amp;D prototypes, and hands-on technical education for teams worldwide.
          </p>
          <p className="mt-4 inline-flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {BRAND.baseRegion.display} ({BRAND.baseRegion.operatingModel})
            </span>
          </p>
        </Reveal>

        <Reveal delay={60} className="min-w-0">
          <nav aria-label="Explore links">
            <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {colA.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <nav aria-label="Company links">
            <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {colB.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Interactive Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/decks"
                  className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Pitch Decks
                </Link>
              </li>
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={180} className="min-w-0">
          <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
            Direct Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-card/50 py-1 pr-1 pl-3">
              <a
                href={CONTACT.phoneHref}
                className="flex min-h-11 min-w-0 items-center gap-2 text-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="truncate">{CONTACT.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => copyValue("phone", CONTACT.phoneDisplay)}
                aria-label="Copy phone number"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:scale-95"
              >
                {copied === "phone" ? (
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </li>
            <li className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-card/50 py-1 pr-1 pl-3">
              <a
                href={`mailto:${CONTACT.emailGeneral}`}
                className="flex min-h-11 min-w-0 items-center gap-2 text-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="truncate">{CONTACT.emailGeneral}</span>
              </a>
              <button
                type="button"
                onClick={() => copyValue("email", CONTACT.emailGeneral)}
                aria-label="Copy general email address"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:scale-95"
              >
                {copied === "email" ? (
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </li>
            <li>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with A Square Innovations on WhatsApp"
                className="btn-sheen flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 text-xs font-semibold tracking-wide text-primary transition-colors hover:border-primary/50 hover:bg-primary/15"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Careers &amp; internships:{" "}
            <a
              href={`mailto:${CONTACT.emailHr}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {CONTACT.emailHr}
            </a>
          </p>
        </Reveal>
      </div>

      <div className="border-t border-border/60">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © {year} {BRAND.legalName} ({BRAND.name}). All rights reserved.
          </p>
          <p className="tracking-[0.14em] uppercase">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
