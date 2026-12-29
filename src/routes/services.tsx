import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { LiquidFilterBar } from "@/components/site/LiquidFilterBar";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl, BRAND, getWhatsAppHref } from "@/components/site/site-links";
import {
  CORE_SERVICES,
  DELIVERY_STEPS,
  EXTENDED_SERVICES,
  FAQS,
  type ServiceSwitchCategory,
} from "@/lib/content";

const PAGE_URL = absoluteUrl("/services");
const OG_IMAGE = absoluteUrl("/og-image.png");

const CATEGORIES: { value: ServiceSwitchCategory; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Build & Automate", label: "Build & Automate" },
  { value: "R&D & Support", label: "R&D & Support" },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Courses | A Square Innovations (A² Innovations)" },
      {
        name: "description",
        content:
          "Software products, AI workflow automation, applied engineering R&D, cloud hosting & maintenance, and hands-on technical workshops for teams worldwide.",
      },
      { property: "og:title", content: "Services & Courses | A Square Innovations" },
      {
        property: "og:description",
        content:
          "Clear deliverables, honest timelines, and full handover across software, AI automation, R&D prototypes, and hands-on engineering courses.",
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

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceSwitchCategory>("All");

  const visibleServices =
    selectedCategory === "All"
      ? CORE_SERVICES
      : CORE_SERVICES.filter((item) => item.category === selectedCategory);

  return (
    <main id="main">
      <PageHero
        eyebrow="Services & Courses"
        title={
          <>
            Built to ship. <span className="text-gradient-emerald">Taught to stick.</span>
          </>
        }
        description={`${BRAND.baseRegion.display} (${BRAND.baseRegion.operatingModel}). Clear deliverables, honest timelines, and full handover.`}
      >
        <CtaPrimary to="/contact">Request a quote</CtaPrimary>
        <CtaSecondary to="/advisor">Try AI Advisor</CtaSecondary>
      </PageHero>

      <section className="py-20 sm:py-24" aria-labelledby="services-catalogue-heading">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Core Capabilities"
              title={<span id="services-catalogue-heading">What we build and support</span>}
              description="Filter by focus area to explore deliverables, technical scope, and next steps."
            />
          </Reveal>

          <LiquidFilterBar
            className="mt-8"
            ariaLabel="Filter services by category"
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={CATEGORIES}
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleServices.map((item) => (
              <article key={item.id} className="surface-card card-interactive flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    {item.index} · {item.tag}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.outcome}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/90">
                  {item.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <CtaPrimary to={item.ctaTo}>{item.ctaLabel}</CtaPrimary>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {EXTENDED_SERVICES.map((ext) => (
              <article key={ext.id} className="surface-card flex flex-col p-6">
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {ext.tag}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-foreground">{ext.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{ext.description}</p>
                <div className="mt-auto pt-4">
                  <CtaSecondary to={ext.ctaTo}>{ext.ctaLabel}</CtaSecondary>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STEPS.map((s) => (
            <div key={s.step} className="surface-card p-5">
              <p className="font-display text-xs font-bold tracking-[0.18em] text-primary">
                {s.step}
              </p>
              <h3 className="font-display mt-2 text-base font-bold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.detail}</p>
            </div>
          ))}
        </div>
        <div className="container-site mt-10 flex flex-wrap gap-3">
          <CtaPrimary to="/contact">Request a Quote</CtaPrimary>
          <a
            href={getWhatsAppHref("Hi A² Innovations, I'd like to discuss a project or course.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground hover:border-primary/40"
          >
            WhatsApp <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
