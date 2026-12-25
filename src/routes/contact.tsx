import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { absoluteUrl, BRAND, CONTACT, getWhatsAppHref } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/contact");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { subject?: string } => {
    const subject = search["subject"];
    return typeof subject === "string" ? { subject } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact A Square Innovations — Oddanchatram, Tamil Nadu" },
      {
        name: "description",
        content:
          "Get a quote, book a free 20-min discovery call or website audit, or ask about AI, automation, IoT, R&D or training — contact A Square Innovations in Tamil Nadu.",
      },
      {
        property: "og:title",
        content: "Contact A Square Innovations — Oddanchatram, Tamil Nadu",
      },
      {
        property: "og:description",
        content: "Tell us what you're building. We reply with a practical plan and a clear quote.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { subject } = Route.useSearch();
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
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you're <span className="text-gradient-emerald">building</span>
          </>
        }
        description="A machine to automate, an IoT system to prototype, an AI workflow, or a team to train — reach our engineering team directly for remote or on-site engagements."
      />

      <section className="py-20 sm:py-24" aria-labelledby="contact-form-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            {/* Compact Discovery Call & Audit Entry Card */}
            <div className="surface-card mb-6 border-[var(--gold)]/35 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--gold)]/12 text-[var(--gold)]">
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.16em] text-[var(--gold)] uppercase">
                    Free 20-Min Discovery Call
                  </p>
                  <h2 className="font-display mt-1 text-lg font-bold text-foreground">
                    Website, Performance &amp; Workflow Audit
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Not sure where to start? Request a free 20-minute call or site/workflow review
                    with an engineer — zero obligation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Link
                      to="/contact"
                      search={{ subject: "Free Discovery Call & Audit" }}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--gold)]/45 bg-[var(--gold)]/10 px-3.5 text-xs font-semibold text-[var(--gold)] transition-colors hover:bg-[var(--gold)]/20"
                    >
                      Pre-fill audit request
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/services"
                      hash="faq"
                      className="inline-flex min-h-10 items-center rounded-lg border border-border px-3.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      Read FAQs
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <h2 id="contact-form-title" className="font-display text-2xl font-bold sm:text-3xl">
              Direct channels
            </h2>

            <div className="surface-card mt-5 space-y-4 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    Location &amp; Operations
                  </p>
                  <p className="mt-1 text-sm text-foreground">{BRAND.baseRegion.display}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {BRAND.baseRegion.operatingModel}.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-4">
                <a
                  href={CONTACT.phoneHref}
                  className="flex min-h-11 min-w-0 items-center gap-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="truncate">{CONTACT.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", CONTACT.phoneDisplay)}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground active:scale-95"
                >
                  {copied === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy phone
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-4">
                <a
                  href={`mailto:${CONTACT.emailGeneral}`}
                  className="flex min-h-11 min-w-0 items-center gap-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="truncate">{CONTACT.emailGeneral}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("email", CONTACT.emailGeneral)}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground active:scale-95"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-border/60 pt-4">
                <a
                  href={getWhatsAppHref(
                    subject
                      ? `Hello A Square Innovations, I'd like to discuss: ${subject}`
                      : undefined,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message A Square Innovations on WhatsApp"
                  className="btn-sheen flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:border-primary/55 hover:bg-primary/15"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              </div>
            </div>

            {/* 3 crisp trust reminders */}
            <ul className="mt-6 space-y-2.5">
              {[
                "NDA available on request before sharing proprietary specs",
                "Full source-code handover upon final milestone completion",
                "Remote & on-site engagements across Tamil Nadu",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-xl border border-border bg-card/60 p-4 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Privacy:</span> we use your details
              only to respond to this inquiry. See our{" "}
              <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
                privacy policy
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ContactForm defaultSubject={subject ?? ""} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
