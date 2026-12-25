import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
          "Get a quote, ask about AI, industrial automation, IoT systems, R&D or training batches — contact A Square Innovations in Oddanchatram, Tamil Nadu.",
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
            <h2 id="contact-form-title" className="font-display text-2xl font-bold sm:text-3xl">
              Direct channels &amp; next steps
            </h2>

            <div className="surface-card mt-6 space-y-4 p-5 sm:p-6">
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

            <ol className="mt-8 space-y-6">
              {[
                {
                  step: "01",
                  title: "You send the form",
                  text: "Your inquiry is validated and stored securely — nothing is lost in a spam folder.",
                },
                {
                  step: "02",
                  title: "An engineer reads it",
                  text: "An engineer from the relevant discipline reviews your requirement, not a sales script.",
                },
                {
                  step: "03",
                  title: "We reply with specifics",
                  text: "A practical plan, honest timelines and a clear quote — or a straight answer if we're not the right fit.",
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span className="font-display shrink-0 text-sm font-bold text-primary">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 rounded-xl border border-border bg-card/60 p-5 text-sm leading-relaxed text-muted-foreground">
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
