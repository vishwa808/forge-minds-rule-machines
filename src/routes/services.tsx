import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileDown,
  Layers,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";

import { LiquidFilterBar } from "@/components/site/LiquidFilterBar";
import { Reveal } from "@/components/site/Reveal";
import { spawnKineticShockwave, updateKineticOrigin } from "@/lib/use-motion";
import { absoluteUrl, getWhatsAppHref } from "@/components/site/site-links";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CORE_SERVICES,
  COURSE_TRACKS,
  DELIVERY_STEPS,
  EXTENDED_SERVICES,
  FAQS,
  TEACHING_PILLARS,
  type CourseTrackCard,
  type ServiceSwitchCategory,
} from "@/lib/content";

const PAGE_URL = absoluteUrl("/services");
const OG_IMAGE = absoluteUrl("/og-image.png");

const SWITCH_OPTIONS: { value: ServiceSwitchCategory; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Build & Automate", label: "Build & Automate" },
  { value: "R&D & Support", label: "R&D & Support" },
  { value: "Courses", label: "Courses" },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Courses | A Square Innovations (A² Innovations)" },
      {
        name: "description",
        content:
          "Clear deliverables, honest timelines, and full handover across software, AI automation, R&D prototypes, and hands-on engineering courses.",
      },
      { property: "og:title", content: "Services & Courses | A Square Innovations" },
      {
        property: "og:description",
        content:
          "Software products, AI workflow automation, applied R&D prototypes, cloud support, and hands-on technical workshops.",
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
              name: "Services & Courses — A Square Innovations",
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
  const [selectedCourse, setSelectedCourse] = useState<CourseTrackCard | null>(null);

  const showServices = selectedCategory !== "Courses";
  const showCourses = selectedCategory === "All" || selectedCategory === "Courses";
  const visibleCore =
    selectedCategory === "All"
      ? CORE_SERVICES
      : CORE_SERVICES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!selectedCourse) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCourse]);

  return (
    <main id="main">
      {/* ---------------- Band 1: Calm Flagship Hero ---------------- */}
      <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-24">
        <div aria-hidden="true" className="bg-ambient-glow pointer-events-none absolute inset-0" />
        <div className="container-site relative">
          <Reveal immediate className="max-w-3xl">
            <p className="font-display inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              Services &amp; Courses
            </p>
            <h1 className="font-display mt-5 text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-balance">
              <span className="hero-mask-line">
                <span
                  className="hero-mask-inner text-foreground"
                  style={{ "--mask-delay": "40ms" } as React.CSSProperties}
                >
                  Built to ship.
                </span>
              </span>
              <span className="hero-mask-line">
                <span
                  className="hero-mask-inner bg-clip-text text-primary [background-image:var(--hero-rule-gradient)] [-webkit-text-fill-color:transparent]"
                  style={{ "--mask-delay": "130ms" } as React.CSSProperties}
                >
                  Taught to stick.
                </span>
              </span>
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Clear deliverables, honest timelines, and full handover across software, AI
              automation, R&amp;D prototypes, and hands-on engineering courses.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                search={{}}
                data-cursor="QUOTE"
                onPointerEnter={updateKineticOrigin}
                onPointerMove={updateKineticOrigin}
                onPointerDown={spawnKineticShockwave}
                className="btn-kinetic btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.03em] text-primary-foreground shadow-[0_12px_28px_-10px_rgba(5,150,105,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-bright"
              >
                <span className="kinetic-label">
                  <span className="kinetic-label-primary">Request a Quote</span>
                  <span className="kinetic-label-twin" aria-hidden="true">
                    Request a Quote
                  </span>
                </span>
                <span className="btn-arrow-relay" aria-hidden="true">
                  <span className="btn-arrow-primary inline-flex">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="btn-arrow-twin">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
              <a
                href="#courses"
                onClick={() => setSelectedCategory("All")}
                onPointerEnter={updateKineticOrigin}
                onPointerMove={updateKineticOrigin}
                onPointerDown={spawnKineticShockwave}
                className="btn-kinetic btn-sheen inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-card px-5 font-display text-sm font-semibold text-foreground transition-colors hover:border-border-hover hover:bg-surface-elevated"
              >
                Explore Courses
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Band 2: Interactive Category Switcher ---------------- */}
      <section
        className="border-b border-border/70 bg-surface py-5"
        aria-label="Filter services and courses"
      >
        <div className="container-site flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Explore by Focus
          </p>
          <LiquidFilterBar
            ariaLabel="Filter services and courses by category"
            value={selectedCategory}
            onChange={setSelectedCategory}
            pillRadiusClass="rounded-full"
            options={SWITCH_OPTIONS}
          />
        </div>
      </section>

      {/* ---------------- Band 3: What We Build (2x2 + 2-Col Extended) ---------------- */}
      {showServices && (
        <section className="py-16 sm:py-20" aria-labelledby="what-we-build-heading">
          <div className="container-site">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-display text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                  What We Build
                </p>
                <h2
                  id="what-we-build-heading"
                  className="font-display mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Focused engineering, scoped cleanly
                </h2>
              </div>
              <div className="hairline-draw mt-6 h-px w-full bg-border" aria-hidden="true" />
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {visibleCore.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <Card optical className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
                          <item.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-display text-xs font-semibold tracking-[0.16em] text-[var(--accent-gold)] uppercase tabular-nums">
                          {item.index} · {item.tag}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {item.outcome}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-sm text-foreground/90">
                        {item.deliverables.map((del) => (
                          <li key={del} className="flex items-center gap-2.5">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.transparencyTag}
                      </span>
                      <Link
                        to={item.ctaTo}
                        onPointerEnter={updateKineticOrigin}
                        onPointerMove={updateKineticOrigin}
                        onPointerDown={spawnKineticShockwave}
                        className="btn-kinetic btn-sheen group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-primary px-4 font-display text-xs font-semibold tracking-[0.06em] text-primary-foreground uppercase transition-colors hover:bg-emerald-bright sm:min-h-10"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="btn-arrow-glide h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>

            {selectedCategory === "All" && (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {EXTENDED_SERVICES.map((ext, idx) => (
                  <Reveal key={ext.id} delay={idx * 60}>
                    <article className="surface-card card-interactive flex h-full flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-elevated text-primary ring-1 ring-inset ring-border">
                          <ext.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                            {ext.tag}
                          </span>
                          <h3 className="font-display mt-1 text-base font-bold text-foreground">
                            {ext.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {ext.description}
                          </p>
                        </div>
                      </div>
                      <Link
                        to={ext.ctaTo}
                        search={{ subject: ext.title }}
                        onPointerEnter={updateKineticOrigin}
                        onPointerMove={updateKineticOrigin}
                        onPointerDown={spawnKineticShockwave}
                        className="btn-kinetic btn-sheen group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 font-display text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:min-h-10"
                      >
                        {ext.ctaLabel}
                        <ArrowRight className="btn-arrow-glide h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------------- Band 4: Courses & Hands-On Workshops (3x2 Grid) ---------------- */}
      {showCourses && (
        <section
          id="courses"
          className="border-t border-border bg-surface py-16 sm:py-20 [content-visibility:auto] [contain-intrinsic-size:1px_820px]"
          aria-labelledby="courses-heading"
        >
          <div className="container-site">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-display text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                  Technical Education
                </p>
                <h2
                  id="courses-heading"
                  className="font-display mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Courses built for real output.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Live practical coding, working mini-projects, and honest mentor feedback — online
                  or on-campus.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {COURSE_TRACKS.map((course, idx) => (
                <Reveal key={course.id} delay={idx * 45}>
                  <article className="surface-card card-interactive flex h-full flex-col justify-between p-6">
                    <div>
                      <Badge variant="secondary">{course.level}</Badge>
                      <h3 className="font-display mt-4 text-lg font-bold text-foreground">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {course.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      onPointerEnter={updateKineticOrigin}
                      onPointerMove={updateKineticOrigin}
                      onPointerDown={spawnKineticShockwave}
                      className="btn-kinetic btn-sheen mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/35 bg-card px-4 font-display text-xs font-semibold tracking-[0.06em] text-primary uppercase transition-colors hover:border-primary/65 hover:bg-primary/10"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      View Details
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* 3-Column "How Every Course Is Delivered" Trust Strip */}
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {TEACHING_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <pillar.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Band 5: Transparency Promise + Closing CTA ---------------- */}
      <section
        className="border-t border-border bg-background py-16 sm:py-20 [content-visibility:auto] [contain-intrinsic-size:1px_520px]"
        aria-labelledby="how-we-work-heading"
      >
        <div className="container-site">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                  How We Work
                </p>
                <h2
                  id="how-we-work-heading"
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Zero surprises, from scope to handover
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STEPS.map((s) => (
              <div key={s.step} className="surface-card p-5">
                <p className="font-display text-xs font-bold tracking-[0.18em] text-[var(--accent-gold)] tabular-nums">
                  {s.step}
                </p>
                <h3 className="font-display mt-2 text-base font-bold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
              </div>
            ))}
          </div>

          {/* Discreet Proof Links Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link
              to="/tools"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:min-h-10"
            >
              ROI Estimator
            </Link>
            <Link
              to="/decks"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:min-h-10"
            >
              <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Interactive Decks
            </Link>
            <a
              href="/docs/a2-capability-deck.pdf"
              download
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:min-h-10"
            >
              <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Download Capability PDF
            </a>
            <a
              href="/docs/a2-workshop-brochure.pdf"
              download
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:min-h-10"
            >
              <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Download Workshop Brochure
            </a>
          </div>

          {/* Single Calm Closing CTA Band */}
          <div className="surface-card mt-10 flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Ready to build something useful — or run a hands-on workshop?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Share your requirements or cohort goals and receive a clear written proposal.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                search={{}}
                className="btn-sheen inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-display text-xs font-semibold tracking-[0.06em] text-primary-foreground uppercase hover:bg-emerald-bright"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/advisor"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-primary/35 bg-surface px-4 font-display text-xs font-semibold tracking-[0.06em] text-primary uppercase hover:border-primary/60"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Try AI Advisor
              </Link>
              <a
                href={getWhatsAppHref(
                  "Hi A² Innovations, I'd like to discuss a project or course.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 font-display text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <MessageCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Modal Drawer */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-drawer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="surface-card glow-emerald page-transition max-h-[88dvh] w-full max-w-xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge>{selectedCourse.level}</Badge>
                <h3
                  id="course-drawer-title"
                  className="font-display mt-3 text-2xl font-bold text-foreground"
                >
                  {selectedCourse.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{selectedCourse.formatOptions}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-primary/50 hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Ideal Audience
                </p>
                <p className="mt-1 text-muted-foreground">{selectedCourse.audience}</p>
              </div>

              <div>
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  What Students Learn
                </p>
                <ul className="mt-2 space-y-2 text-muted-foreground">
                  {selectedCourse.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-surface-elevated p-4">
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Mini-Project Outcome
                </p>
                <p className="mt-1.5 text-muted-foreground">{selectedCourse.miniProjectOutcome}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                search={{ subject: selectedCourse.enquirySubject }}
                className="btn-sheen inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-display text-xs font-semibold tracking-[0.08em] text-primary-foreground uppercase hover:bg-emerald-bright"
              >
                Book This Workshop
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 text-xs font-semibold text-foreground hover:border-primary/40"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
