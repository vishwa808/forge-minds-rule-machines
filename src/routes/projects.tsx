import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl } from "@/components/site/site-links";
import { CASE_STUDIES, type CaseStudy } from "@/lib/content";

const PAGE_URL = absoluteUrl("/projects");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

type CategoryFilter = "All" | CaseStudy["category"];
const CATEGORIES: CategoryFilter[] = [
  "All",
  "Business Software",
  "AI & Web",
  "IoT & R&D",
  "Events",
];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Solution Architectures, Case Studies & Events — A Square Innovations" },
      {
        name: "description",
        content:
          "Explore A Square Innovations solution architectures across business software, AI workflows, IoT systems, and our ASI FORGE 2026 engineering event gallery in Tamil Nadu.",
      },
      {
        property: "og:title",
        content: "Solution Architectures, Case Studies & Events — A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "Problem-to-architecture engineering breakdowns and photos from ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari.",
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
          "@type": "CollectionPage",
          name: "Solution Architectures & Events — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Gallery", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: ProjectsPage,
});

const ASI_FORGE_PHOTOS = [
  {
    src: "/images/asi-forge-2026-prize-distribution-01.jpg",
    alt: "Participants receive certificates during the ASI FORGE 2026 prize distribution at Loyola Institute of Technology & Science, Kanyakumari.",
  },
  {
    src: "/images/asi-forge-2026-prize-distribution-02.jpg",
    alt: "Participants stand with their certificates at the ASI FORGE 2026 prize distribution.",
  },
  {
    src: "/images/asi-forge-2026-prize-distribution-03.jpg",
    alt: "Participants and institute representatives at the ASI FORGE 2026 prize distribution in Kanyakumari.",
  },
];

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredStudies =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeCategory);

  return (
    <main id="main">
      <PageHero
        eyebrow="Gallery & Architectures"
        title={
          <>
            Solution architectures &amp;{" "}
            <span className="text-gradient-emerald">engineering events</span>
          </>
        }
        description="NDA-safe engineering breakdowns across business software, AI workflows, and IoT systems — alongside our completed ASI FORGE 2026 hackathon gallery."
      >
        <CtaPrimary to="/contact">Discuss a project</CtaPrimary>
        <CtaSecondary to="/services">Explore services</CtaSecondary>
      </PageHero>

      {/* ---------------- Section 1: Solution Architectures & Case Studies ---------------- */}
      <section className="py-16 sm:py-20" aria-labelledby="architectures-title">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Solution Architectures"
              title={<span id="architectures-title">How we structure real builds</span>}
              description="Client specifics are kept confidential under NDA; representative architectures show how we approach problem, system design, and stack."
            />
          </Reveal>

          {/* Category filter chips (>= 44px tap height) */}
          <div
            role="group"
            aria-label="Filter architectures by category"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-semibold transition-colors active:scale-[0.985] ${
                    selected
                      ? "border-primary/60 bg-primary/15 text-primary"
                      : "border-border bg-card/60 text-muted-foreground hover:border-primary/35 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <ul
            key={activeCategory}
            className="page-transition mt-8 grid gap-6 lg:grid-cols-2"
            aria-live="polite"
          >
            {filteredStudies.map((study) => (
              <li key={study.id}>
                <article className="surface-card card-interactive flex h-full flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      {study.category}
                    </span>
                    <span
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${
                        study.status === "published"
                          ? "border-[var(--gold)]/40 bg-[var(--gold)]/10 text-[var(--gold)]"
                          : "border-border bg-background/60 text-muted-foreground"
                      }`}
                    >
                      {study.status === "published"
                        ? "Completed Initiative"
                        : "Representative Architecture"}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-foreground">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{study.context}</p>

                  <dl className="mt-5 flex-1 space-y-3 text-sm">
                    <div>
                      <dt className="font-display text-xs font-semibold tracking-wider text-primary uppercase">
                        Problem
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {study.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-xs font-semibold tracking-wider text-primary uppercase">
                        Architecture
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {study.architecture}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-xs font-semibold tracking-wider text-primary uppercase">
                        Outcome / Status
                      </dt>
                      <dd className="mt-1 leading-relaxed text-foreground/90">{study.outcome}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                    {study.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border/80 bg-background/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <Link
                      to="/contact"
                      search={{ subject: `Architecture enquiry — ${study.title}` }}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Discuss a similar build
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Architecture Posters ---------------- */}
      <section className="border-t border-border py-16 sm:py-20" aria-labelledby="posters-title">
        <div className="container-site">
          <SectionHeading
            eyebrow="Visual Architecture Diagrams"
            title={<span id="posters-title">System blueprints at a glance</span>}
            description="High-resolution vector architecture posters summarizing problem, flow, stack, and outcomes."
          />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                src: "/posters/operations-billing-architecture.svg",
                title: "Operations, Billing & Inventory",
                alt: "Architecture poster for Business Operations, Billing & Inventory Platform showing portal, PostgreSQL with RLS, invoice engine, and reports.",
              },
              {
                src: "/posters/ai-advisor-intake-architecture.svg",
                title: "AI Advisor & Intake Pipeline",
                alt: "Architecture poster for AI Solution Advisor & Automated Intake Pipeline showing Zod schema, Gemini JSON, honeypot guard, and Supabase persistence.",
              },
              {
                src: "/posters/iot-telemetry-architecture.svg",
                title: "Shop-Floor IoT Telemetry",
                alt: "Architecture poster for Shop-Floor IoT Telemetry & Downtime Monitor showing edge sensor nodes, store-and-forward gateway, telemetry API, and dashboard.",
              },
            ].map((poster, i) => (
              <Reveal as="li" key={poster.src} delay={i * 70}>
                <figure className="surface-card card-interactive overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    width={1200}
                    height={680}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[1200/680] w-full object-cover"
                  />
                  <figcaption className="border-t border-border px-4 py-3 text-xs font-medium text-muted-foreground">
                    {poster.title}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Section 2: Events & Hackathons ---------------- */}
      <section
        className="border-t border-border bg-surface py-16 sm:py-20"
        aria-labelledby="asi-forge-title"
      >
        <div className="container-site">
          <div className="mb-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                Events &amp; Hackathons · Kanyakumari
              </p>
              <h2
                id="asi-forge-title"
                className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl"
              >
                ASI FORGE 2026
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                Conducted at Loyola Institute of Technology &amp; Science, Kanyakumari. These
                photographs capture the prize distribution with participants.
              </p>
            </div>
            <p className="border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              Prize distribution pictured with Dr. J. D. Darwin M.E., Ph.D., Principal, Loyola
              Institute of Technology &amp; Science.
            </p>
          </div>

          <ul className="grid gap-5 md:grid-cols-3">
            {ASI_FORGE_PHOTOS.map((photo, i) => (
              <Reveal as="li" key={photo.src} delay={i * 70}>
                <figure className="surface-card card-interactive group overflow-hidden">
                  <div className="overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={1920}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="media-zoom aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                    ASI FORGE 2026 · Prize distribution
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Have a project to discuss?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Share your goals and we can discuss a suitable AI, software, automation, IoT, or
            learning engagement.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CtaPrimary to="/contact">Start an enquiry</CtaPrimary>
            <CtaSecondary to="/advisor">Try AI Advisor</CtaSecondary>
          </div>
        </div>
      </section>
    </main>
  );
}
