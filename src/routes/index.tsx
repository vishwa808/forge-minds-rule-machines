import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import labImage from "@/assets/projects-lab.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import { HeroFieldCanvas } from "@/components/site/HeroFieldCanvas";
import { Reveal } from "@/components/site/Reveal";
import { getGpuMotionConfig, getGpuTier } from "@/lib/device-tier";
import { getEffectiveTheme } from "@/lib/theme";
import {
  useCipherReveal,
  useScrollDepth,
  spawnKineticShockwave,
  updateKineticOrigin,
} from "@/lib/use-motion";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { absoluteUrl, BRAND, CONTACT, SITE_URL } from "@/components/site/site-links";
import {
  ENGAGEMENT_MODELS,
  ENGINEERING_PROCESS,
  SERVICE_PILLARS,
  TRAINING_TRACKS,
} from "@/lib/content";

const PAGE_URL = absoluteUrl("/");
const OG_IMAGE = absoluteUrl("/og-image.png");
const LOGO_URL = absoluteUrl("/logo-white.png");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "A Square Innovations (A² Innovations) — AI, Automation, IoT & Applied R&D | Global Engineering",
      },
      {
        name: "description",
        content:
          "A Square Innovations (asquareinnovations) engineers intelligent software, industrial automation, IoT telemetry, applied R&D, and practical technical education for teams worldwide.",
      },
      {
        property: "og:title",
        content:
          "A Square Innovations (A² Innovations) — AI, Automation, IoT & Applied R&D | Global Engineering",
      },
      {
        property: "og:description",
        content:
          "Intelligent software, IoT & embedded R&D, and applied engineering built for ambitious businesses and teams worldwide.",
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
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: BRAND.legalName,
              alternateName: [...BRAND.alternateNames],
              url: PAGE_URL,
              logo: LOGO_URL,
              image: OG_IMAGE,
              slogan: BRAND.tagline,
              founder: { "@type": "Person", name: BRAND.founder.name },
              telephone: CONTACT.phoneE164,
              email: CONTACT.emailGeneral,
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer service",
                  telephone: CONTACT.phoneE164,
                  email: CONTACT.emailGeneral,
                  availableLanguage: ["English", "Tamil"],
                },
                {
                  "@type": "ContactPoint",
                  contactType: "human resources",
                  email: CONTACT.emailHr,
                  availableLanguage: ["English", "Tamil"],
                },
              ],
              areaServed: "Worldwide",
              knowsAbout: [
                "Artificial intelligence and intelligent automation",
                "Industrial automation and control systems",
                "IoT and smart industrial systems",
                "Scientific research and engineering R&D",
                "Custom software engineering and web platforms",
                "Technical education and engineering workshops",
              ],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: BRAND.legalName,
              alternateName: "asquareinnovations",
              url: PAGE_URL,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const eyebrowText = useCipherReveal("AI · AUTOMATION · IOT · R&D", 320);
  const heroRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const iotShowcaseRef = useScrollDepth<HTMLDivElement>(10);
  const [activeTheme, setActiveTheme] = useState<"light" | "dark">("light");

  // Sync active theme for fetchPriority and warm only orientation-matched opposite banner when idle.
  useEffect(() => {
    const theme = getEffectiveTheme();
    setActiveTheme(theme);

    const tier = getGpuTier();
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    if (tier === "lite" || saveData) return;

    const warmOpposite = () => {
      const opp = theme === "dark" ? "light" : "dark";
      const isMobile = window.matchMedia?.("(max-width: 767px)").matches === true;
      const img = new window.Image();
      img.decoding = "async";
      img.src = isMobile ? `/images/hero-${opp}-mobile.webp` : `/images/hero-${opp}.webp`;
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(warmOpposite);
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmOpposite, 900);
    return () => window.clearTimeout(timer);
  }, []);

  // Subtle ±5px damped pointer parallax on ultra fine-pointer desktop only.
  useEffect(() => {
    const hero = heroRef.current;
    const layer = parallaxRef.current;
    if (!hero || !layer || typeof window === "undefined") return;

    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches === true;
    if (!fine) return;

    let settleTimer = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !getGpuMotionConfig(getGpuTier()).enableMagnetic) return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / (rect.width || 1) - 0.5;
      const ny = (e.clientY - rect.top) / (rect.height || 1) - 0.5;
      layer.style.willChange = "transform";
      layer.style.transform = `translate3d(${(-nx * 10).toFixed(2)}px, ${(-ny * 8).toFixed(2)}px, 0) scale(1.02)`;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        layer.style.willChange = "auto";
      }, 280);
    };

    const onLeave = () => {
      layer.style.transform = "";
      layer.style.willChange = "auto";
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <main id="main">
      {/* ---------------- Hero ---------------- */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-border bg-background transition-colors duration-300"
      >
        {/* Layer 0: Dual-theme responsive studio banners */}
        <div
          ref={parallaxRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none transition-transform duration-300 ease-[var(--ease-out-expo)]"
        >
          <picture className="hero-banner-layer hero-banner-light pointer-events-none absolute inset-0 block h-full w-full">
            <source media="(max-width: 767px)" srcSet="/images/hero-light-mobile.webp" />
            <img
              src="/images/hero-light.webp"
              srcSet="/images/hero-light-960.webp 960w, /images/hero-light.webp 1600w"
              sizes="100vw"
              width={1600}
              height={900}
              alt=""
              decoding="async"
              fetchPriority={activeTheme === "light" ? "high" : "low"}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom md:object-[78%_center]"
            />
          </picture>
          <picture className="hero-banner-layer hero-banner-dark pointer-events-none absolute inset-0 block h-full w-full">
            <source media="(max-width: 767px)" srcSet="/images/hero-dark-mobile.webp" />
            <img
              src="/images/hero-dark.webp"
              srcSet="/images/hero-dark-960.webp 960w, /images/hero-dark.webp 1600w"
              sizes="100vw"
              width={1600}
              height={900}
              alt=""
              decoding="async"
              fetchPriority={activeTheme === "dark" ? "high" : "low"}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom md:object-[78%_center]"
            />
          </picture>
        </div>

        {/* Layer 1: Calibrated theme & breakpoint content-blend scrim */}
        <div
          aria-hidden="true"
          className="hero-banner-scrim pointer-events-none absolute inset-0 z-[1]"
        />

        {/* Layer 2: Masked blueprint grid + adaptive 2D force-field lattice */}
        <div
          aria-hidden="true"
          className="hero-canvas-mask pointer-events-none absolute inset-0 z-[2] overflow-hidden"
        >
          <div className="bg-grid absolute inset-0 opacity-45" />
          <div className="container-site relative h-full">
            <span className="absolute inset-y-0 left-5 w-px bg-foreground/[0.045] sm:left-8" />
            <span className="absolute inset-y-0 left-1/2 hidden w-px bg-foreground/[0.035] lg:block" />
            <span className="absolute inset-y-0 right-5 w-px bg-foreground/[0.045] sm:right-8" />
          </div>
          <HeroFieldCanvas />
        </div>

        {/* Layer 3: Seamless Hero content */}
        <div className="container-site relative z-10 my-auto py-8 sm:py-12">
          <Reveal immediate className="max-w-3xl">
            <p
              aria-label="AI · AUTOMATION · IOT · R&D"
              className="font-display inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase transition-colors duration-300 tabular-nums"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span aria-hidden="true">{eyebrowText}</span>
            </p>
            <h1 className="font-display mt-5 text-[clamp(2.85rem,5.4vw,5.15rem)] leading-[0.98] font-bold tracking-[-0.04em] text-balance">
              <span className="hero-mask-line">
                <span
                  className="hero-mask-inner text-foreground transition-colors duration-300"
                  style={{ "--mask-delay": "60ms" } as React.CSSProperties}
                >
                  Forge the Mind.
                </span>
              </span>
              <span className="hero-mask-line">
                <span
                  className="hero-mask-inner bg-clip-text text-primary [background-image:var(--hero-rule-gradient)] [-webkit-text-fill-color:transparent]"
                  style={{ "--mask-delay": "160ms" } as React.CSSProperties}
                >
                  Rule the Machine.
                </span>
              </span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--body)] transition-colors duration-300 sm:text-lg">
              Intelligent software, IoT &amp; embedded R&amp;D, and applied engineering built for
              ambitious businesses and teams worldwide.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/services"
                data-cursor="EXPLORE"
                onPointerEnter={updateKineticOrigin}
                onPointerMove={updateKineticOrigin}
                onPointerDown={spawnKineticShockwave}
                className="btn-kinetic btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.03em] text-primary-foreground shadow-[0_12px_28px_-10px_rgba(5,150,105,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-bright"
              >
                <span className="kinetic-label">
                  <span className="kinetic-label-primary">Explore Capabilities</span>
                  <span className="kinetic-label-twin" aria-hidden="true">
                    Explore Capabilities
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
              <Link
                to="/advisor"
                data-cursor="OPEN"
                onPointerEnter={updateKineticOrigin}
                onPointerMove={updateKineticOrigin}
                onPointerDown={spawnKineticShockwave}
                className="btn-kinetic btn-sheen group inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-5 font-display text-sm font-semibold text-foreground shadow-xs transition-colors duration-200 hover:border-border-hover hover:bg-surface-elevated"
              >
                <span className="kinetic-label">
                  <span className="kinetic-label-primary">Try AI Solution Advisor</span>
                  <span className="kinetic-label-twin" aria-hidden="true">
                    Try AI Solution Advisor
                  </span>
                </span>
                <span className="btn-arrow-relay text-primary" aria-hidden="true">
                  <span className="btn-arrow-primary inline-flex">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="btn-arrow-twin">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Bottom Fold Anchor Strip */}
        <div className="relative z-10 border-t border-border/80 bg-[#FAFBF9]/80 transition-colors duration-300 dark:bg-[#060B09]/80">
          <div className="container-site flex items-center justify-between gap-6 py-3.5 sm:py-4">
            <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              <div>
                <dt className="font-display text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                  DELIVERY
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-foreground sm:text-sm">
                  Remote Worldwide
                </dd>
              </div>
              <div>
                <dt className="font-display text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                  APPROACH
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-foreground sm:text-sm">
                  Milestone-Based
                </dd>
              </div>
              <div>
                <dt className="font-display text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                  FOCUS
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-foreground sm:text-sm">
                  Build · Automate · Teach
                </dd>
              </div>
              <div>
                <dt className="font-display text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                  RESOURCES
                </dt>
                <dd className="mt-0.5">
                  <Link
                    to="/tools"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-emerald-bright sm:text-sm"
                  >
                    AI Advisor &amp; ROI Tools
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </dd>
              </div>
            </dl>

            <div
              aria-hidden="true"
              className="hidden shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase xl:inline-flex"
            >
              Scroll
              <ArrowDown className="h-3 w-3 text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Core Capabilities (5 IT Pillars) ---------------- */}
      <section className="relative py-20 sm:py-24" aria-labelledby="home-services-title">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Core Divisions"
              title={
                <span id="home-services-title">
                  Five IT &amp; engineering pillars under one roof
                </span>
              }
              description="Software platforms, AI workflow automation, IoT & embedded R&D prototypes, cloud consulting, and hands-on technical education."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {SERVICE_PILLARS.map((pillar, i) => (
              <Reveal
                as="li"
                key={pillar.slug}
                delay={i * 60}
                className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <Link
                  to="/services"
                  hash={pillar.slug}
                  className="surface-card card-interactive group flex h-full flex-col p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25 transition-colors group-hover:bg-primary/20">
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {pillar.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Explore pillar
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- How We Engineer ---------------- */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="home-process-title"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="How We Engineer"
              title={<span id="home-process-title">From problem statement to working system</span>}
              description="Every industrial build, IoT deployment, or R&D prototype follows a disciplined four-stage engineering workflow."
            />
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_PROCESS.map((item, i) => (
              <Reveal as="li" key={item.step} delay={i * 70}>
                <article className="surface-card card-interactive flex h-full flex-col p-6">
                  <span className="font-display text-xs font-bold tracking-[0.22em] text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Split feature: R&D lab ---------------- */}
      <section className="py-20 sm:py-24" aria-labelledby="home-lab-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              Research &amp; Prototyping
            </p>
            <h2
              id="home-lab-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Applied R&amp;D grounded in measurable outcomes
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We take on scientific and engineering R&amp;D work — clarifying the technical
              question, validating hardware and software feasibility in our lab, and documenting
              every finding for production.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Define the engineering problem and operating constraints",
                "Build and bench-test exploratory hardware or AI prototypes",
                "Deliver clean schematics, codebases, and practical next steps",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground/90">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaSecondary to="/about">About {BRAND.name}</CtaSecondary>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="group relative overflow-hidden rounded-2xl">
              <img
                src={labImage}
                alt="A Square Innovations engineering lab with workbenches and robotic arm prototype"
                width={1280}
                height={960}
                loading="lazy"
                decoding="async"
                className="glow-emerald media-zoom aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/15"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Smart Industrial & IoT feature ---------------- */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="home-iot-title"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal delay={100} className="order-last lg:order-first">
            <div ref={iotShowcaseRef} className="group relative overflow-hidden rounded-2xl">
              <img
                src={embeddedImage}
                alt="Experimental embedded microcontroller R&D prototype with IoT telemetry electronics"
                width={1280}
                height={960}
                loading="lazy"
                decoding="async"
                className="glow-emerald media-zoom aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/15"
              />
            </div>
          </Reveal>
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              Applied Engineering R&amp;D
            </p>
            <h2
              id="home-iot-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Experimental IoT prototypes &amp; connected telemetry
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              From experimental IoT sensor prototypes and proof-of-concept demos to published
              telemetry dashboards and cloud platforms, we bridge physical signals with clear
              operational software.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaPrimary to="/services">Browse product categories</CtaPrimary>
              <CtaSecondary to="/contact">Discuss a prototype</CtaSecondary>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Training ---------------- */}
      <section className="py-20 sm:py-24" aria-labelledby="home-training-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              Forge the Mind
            </p>
            <h2
              id="home-training-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Technical education with real hardware
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Structured workshops, bootcamps, and collaborative engineering programs — bridging
              classroom theory with embedded R&amp;D boards, algorithms, and production software.
            </p>
            <ul className="mt-8 space-y-3.5">
              {TRAINING_TRACKS.map((track) => (
                <li
                  key={track.title}
                  className="card-interactive flex items-center gap-4 rounded-xl border border-border bg-card/65 p-4"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <track.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display truncate font-semibold text-foreground">
                      {track.title}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">{track.duration}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaPrimary to="/services">Explore training tracks</CtaPrimary>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="group relative overflow-hidden rounded-2xl">
              <img
                src={trainingImage}
                alt="Engineering trainee assembling and soldering hardware at an electronics workbench"
                width={1280}
                height={960}
                loading="lazy"
                decoding="async"
                className="glow-emerald media-zoom aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Compact Engagement Models ---------------- */}
      <section
        className="border-t border-border bg-surface py-16 sm:py-20"
        aria-labelledby="home-engagement-title"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement Models"
              title={<span id="home-engagement-title">Flexible ways to start</span>}
              description="Work with us on a fixed-scope build, a monthly maintenance retainer, or an institutional training partnership."
            />
          </Reveal>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal as="li" key={model.title} delay={i * 60}>
                <Link
                  to="/contact"
                  search={{ subject: model.subject }}
                  className="surface-card card-interactive group flex h-full flex-col p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <model.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {model.title}
                    </h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {model.bestFor}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {model.ctaLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- CTA band ---------------- */}
      <section
        className="relative overflow-hidden border-t border-border py-20"
        aria-labelledby="home-cta-title"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-ambient-glow" />
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-site relative text-center">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-[var(--gold)] uppercase">
              Free 20-Min Discovery Call &amp; AI Scope Check
            </p>
            <h2
              id="home-cta-title"
              className="font-display mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Have a machine to automate, a system to prototype, or a team to train?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Book a free 20-minute discovery call and website/workflow audit, or use the AI
              Solution Advisor to scope your requirement in seconds.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                search={{ subject: "Free Discovery Call & Audit" }}
                className="btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase hover:bg-emerald-bright"
              >
                Book Discovery Call
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <CtaSecondary to="/advisor">Launch AI Advisor</CtaSecondary>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
