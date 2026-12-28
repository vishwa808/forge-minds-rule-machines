import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";

import automationImage from "@/assets/services-automation.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import labImage from "@/assets/projects-lab.jpg";
import productsImage from "@/assets/products-device.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl, BRAND, getWhatsAppHref } from "@/components/site/site-links";
import {
  DELIVERY_STANDARDS,
  ENGAGEMENT_MODELS,
  FAQS,
  PRODUCT_CATEGORIES,
  SERVICE_PILLARS,
  TECH_STACK_GROUPS,
} from "@/lib/content";

const PILLAR_IMAGES = {
  automation: automationImage,
  ai: labImage,
  iot: embeddedImage,
  cloud: productsImage,
  education: trainingImage,
} as const;

const PAGE_URL = absoluteUrl("/services");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "IT, AI, Automation, IoT & R&D Services in Tamil Nadu | A Square Innovations",
      },
      {
        name: "description",
        content:
          "Explore A Square Innovations services across Tamil Nadu: software & product engineering, AI workflow automation, IoT & smart industrial systems, cloud consulting, technical education, and engagement models.",
      },
      {
        property: "og:title",
        content: "IT, AI, Automation, IoT & R&D Services in Tamil Nadu | A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "5 engineering divisions, tech stack, engagement models, delivery standards, and FAQs mapped to our Udyam-registered activities.",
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
          "@graph": [
            {
              "@type": "WebPage",
              name: "Services — A Square Innovations",
              url: PAGE_URL,
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "Services", item: PAGE_URL },
                ],
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Services"
        title={
          <>
            Five engineering divisions built for{" "}
            <span className="text-gradient-emerald">real operations</span>
          </>
        }
        description={`${BRAND.baseRegion.display} (${BRAND.baseRegion.operatingModel}). Every capability below maps directly to our Udyam registration (${BRAND.udyam}) with transparent scoping.`}
      >
        <CtaPrimary to="/contact">Request a quote</CtaPrimary>
        <CtaSecondary to="/advisor">Try AI Advisor</CtaSecondary>
      </PageHero>

      <section
        className="border-b border-border bg-surface py-5"
        aria-label="Registration and scoping note"
      >
        <div className="container-site flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:items-start sm:gap-4">
          <span className="shrink-0 font-semibold text-primary">Scope note</span>
          <p>
            Udyam registration records business activities and is not a sector-specific license.
            Specialized compliance or enterprise requests (such as licensed ERP deployments or
            external security audits) are scoped case-by-case or partner-enabled.
          </p>
        </div>
      </section>

      {/* ---------------- 5-Pillar IT Architecture Grid ---------------- */}
      <section className="py-20 sm:py-24" aria-labelledby="pillars-heading">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Core Divisions"
              title={<span id="pillars-heading">Five IT &amp; engineering pillars</span>}
              description="Clear deliverables, Udyam activity alignment, and direct scoping across software, AI, IoT, cloud, and technical education."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {SERVICE_PILLARS.map((pillar, i) => {
              const spanCls = i < 2 ? "lg:col-span-3" : "lg:col-span-2";
              return (
                <Reveal key={pillar.slug} delay={i * 60} className={spanCls}>
                  <article
                    id={pillar.slug}
                    className="surface-card card-interactive group flex h-full flex-col overflow-hidden"
                    aria-labelledby={`pillar-${pillar.slug}`}
                  >
                    <div className="relative h-44 overflow-hidden border-b border-border/70">
                      <img
                        src={PILLAR_IMAGES[pillar.imageKey]}
                        alt=""
                        aria-hidden="true"
                        width={1280}
                        height={960}
                        loading="lazy"
                        decoding="async"
                        className="media-zoom h-full w-full object-cover opacity-75"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{ background: "var(--media-scrim-card)" }}
                      />
                      <span className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-card/90 text-primary ring-1 ring-inset ring-border">
                        <pillar.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="absolute right-4 bottom-3 flex flex-wrap gap-1.5">
                        {pillar.registrationCodes.map((code) => (
                          <span
                            key={code}
                            className="rounded-md border border-border bg-card/90 px-2 py-0.5 text-[11px] font-medium text-foreground tabular-nums"
                          >
                            NIC {code}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3
                        id={`pillar-${pillar.slug}`}
                        className="font-display text-xl font-bold text-foreground"
                      >
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {pillar.summary}
                      </p>
                      <ul className="mt-5 flex-1 space-y-2">
                        {pillar.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-foreground/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/60 pt-5">
                        <Link
                          to="/contact"
                          search={{ subject: pillar.title }}
                          className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/35 bg-primary/8 px-4 text-sm font-semibold text-primary hover:border-primary/60 hover:bg-primary/15"
                        >
                          Discuss this pillar
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={getWhatsAppHref(
                            `Hello A Square Innovations, I'd like to discuss ${pillar.title}.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Chat on WhatsApp about ${pillar.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Categorized Tech Stack Matrix ---------------- */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="tech-stack-heading"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Technology Matrix"
              title={<span id="tech-stack-heading">Practical stack we build and maintain</span>}
              description="Modern, maintainable tools selected for long-term reliability and clean source-code handover."
            />
          </Reveal>
          <div className="surface-card mt-12 divide-y divide-border/70 overflow-hidden">
            {TECH_STACK_GROUPS.map((group, i) => (
              <Reveal key={group.category} delay={i * 45}>
                <div className="grid gap-3 p-5 sm:grid-cols-[14rem_1fr] sm:items-center sm:gap-6 sm:px-7">
                  <h3 className="font-display text-sm font-semibold tracking-wide text-primary uppercase">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border/80 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Engagement Models ---------------- */}
      <section className="py-20 sm:py-24" aria-labelledby="engagement-models-heading">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement Models"
              title={<span id="engagement-models-heading">Three ways to work together</span>}
              description="Choose a structured build, ongoing maintenance retainer, or institutional training partnership."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal as="li" key={model.title} delay={i * 70}>
                <article className="surface-card card-interactive flex h-full flex-col p-6 sm:p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <model.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-bold text-foreground">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold tracking-wider text-[var(--gold)] uppercase">
                    Best for
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {model.bestFor}
                  </p>
                  <p className="mt-4 text-xs font-semibold tracking-wider text-primary uppercase">
                    What's included
                  </p>
                  <ul className="mt-2 flex-1 space-y-2">
                    {model.included.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-2">
                    <Link
                      to="/contact"
                      search={{ subject: model.subject }}
                      className="btn-sheen inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/8 px-4 text-sm font-semibold text-primary hover:border-primary/60 hover:bg-primary/15"
                    >
                      {model.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Delivery Standards & Process ---------------- */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="delivery-standards-heading"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Delivery Standards"
              title={<span id="delivery-standards-heading">Predictable engineering workflow</span>}
              description="From initial discovery to clean repository handover and post-launch support."
            />
          </Reveal>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DELIVERY_STANDARDS.steps.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 55}>
                <article className="surface-card flex h-full flex-col p-5">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-primary tabular-nums">
                    STEP {s.step}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                </article>
              </Reveal>
            ))}
          </ol>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STANDARDS.trustMarkers.map((marker, i) => (
              <Reveal as="li" key={marker.label} delay={i * 50}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-[var(--gold)]/30 bg-card/60 p-4">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">
                      {marker.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {marker.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Product Categories ---------------- */}
      <section className="py-16 sm:py-20" aria-labelledby="service-products-title">
        <div className="container-site">
          <Reveal>
            <h2
              id="service-products-title"
              className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Hardware &amp; lab product categories
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Hardware and system categories we build and supply. Specifications and scope are
              confirmed for each enquiry.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((product, i) => (
              <Reveal as="li" key={product.name} delay={i * 60}>
                <article className="surface-card card-interactive flex h-full flex-col p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <product.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <Link
                    to="/contact"
                    search={{ subject: `Product enquiry — ${product.name}` }}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Discuss this category
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- FAQ Accordion ---------------- */}
      <section
        id="faq"
        className="border-t border-border bg-surface py-20 sm:py-24"
        aria-labelledby="faq-heading"
      >
        <div className="container-site max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={<span id="faq-heading">Clarity before we scope</span>}
              description="Straight answers on timelines, proposals, IP ownership, and Tamil Nadu remote or on-site delivery."
            />
          </Reveal>
          <div className="mt-10 space-y-3">
            {FAQS.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 45}>
                <details className="surface-card group overflow-hidden border border-border/80">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-sm font-semibold text-foreground transition-colors hover:text-primary sm:px-6 sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-border/60 px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    {faq.answer}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Smart Entry Offer CTA Band ---------------- */}
      <section className="relative overflow-hidden border-t border-border py-16 sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-ambient-glow" />
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-site relative flex flex-col items-center gap-5 text-center">
          <p className="font-display text-xs font-semibold tracking-[0.24em] text-[var(--gold)] uppercase">
            Free 20-Min Discovery Call &amp; Audit
          </p>
          <h2 className="font-display max-w-2xl text-2xl font-bold sm:text-3xl">
            Start with an AI scope check or a free discovery call
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Get instant service mapping with our AI Solution Advisor, book a free 20-minute
            discovery call or website performance audit, or message us directly on WhatsApp.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              search={{ subject: "Free Discovery Call & Audit" }}
              className="btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase hover:bg-emerald-bright"
            >
              Book Discovery Call &amp; Audit
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <CtaSecondary to="/advisor">Try AI Advisor</CtaSecondary>
            <CtaSecondary to="/tools">Interactive Tools &amp; ROI</CtaSecondary>
            <a
              href={getWhatsAppHref(
                "Hello A Square Innovations, I'd like to book a free 20-min discovery call.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-5 font-display text-sm font-semibold tracking-[0.08em] text-foreground uppercase transition-colors hover:border-primary/50 hover:text-primary"
            >
              <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
            <a
              href="/docs/a2-capability-deck.pdf"
              download
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              Download Capability Deck (PDF · 44 KB)
            </a>
            <a
              href="/docs/a2-workshop-brochure.pdf"
              download
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              Download Workshop Brochure (PDF · 42 KB)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
