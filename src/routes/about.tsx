import { createFileRoute } from "@tanstack/react-router";
import { Compass, Eye, Hammer, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";

import labImage from "@/assets/projects-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl, BRAND } from "@/components/site/site-links";
import { ENGAGEMENT_MODES } from "@/lib/content";

const PAGE_URL = absoluteUrl("/about");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About A Square Innovations — Global AI, Automation & R&D" },
      {
        name: "description",
        content:
          "A Square Innovations (A² Innovations) engineers AI, industrial automation, IoT, smart industrial systems, applied R&D, and hands-on technical education for teams worldwide.",
      },
      {
        property: "og:title",
        content: "About A Square Innovations — Global AI, Automation & R&D",
      },
      {
        property: "og:description",
        content:
          "Practical innovation, engineering craft and technical education — the story behind A Square Innovations.",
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
          "@type": "AboutPage",
          name: "About A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Hammer,
    title: "Practical first",
    text: "We measure our work in machines that run and skills that hold up on the job — not in slideware.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity with discipline",
    text: "New ideas are welcome; every idea is tested, documented and built to a standard before it ships.",
  },
  {
    icon: HeartHandshake,
    title: "Teach as we build",
    text: "Knowledge compounds. Everything we learn in client work flows back into how and what we teach.",
  },
  {
    icon: ShieldCheck,
    title: "Own the outcome",
    text: "We stand behind our systems with documentation, support and honest advice — before and after delivery.",
  },
];

function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About"
        title={
          <>
            Engineering that <span className="text-gradient-emerald">thinks</span> — and teaches
          </>
        }
        description={`${BRAND.legalName} (${BRAND.name}) exists at the intersection of two commitments: building intelligent industrial systems that work in the field, and passing engineering craft on to teams and learners worldwide.`}
      >
        <CtaPrimary to="/services">What we do</CtaPrimary>
        <CtaSecondary to="/contact">Talk to us</CtaSecondary>
      </PageHero>

      {/* Overview */}
      <section className="py-20 sm:py-24" aria-labelledby="about-overview">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2
              id="about-overview"
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Who we are
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              {BRAND.baseRegion.display} ({BRAND.baseRegion.operatingModel}), {BRAND.legalName}{" "}
              delivers software publishing and SaaS tools, AI workflow automation, IT consultancy,
              managed hosting, software AMC, and experimental IoT &amp; engineering R&amp;D
              prototypes ({BRAND.udyam}). Alongside client engagements, we run structured technical
              workshops, hackathon support, and talent coordination programs.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The name says it: <strong className="text-foreground">A²</strong> — the square of
              ambition and ability. We believe capability multiplies when sharp minds meet the right
              tools. That's why our lab doubles as a classroom, and every project we ship doubles as
              a lesson in what good engineering looks like.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <img
              src={labImage}
              alt="Engineering lab with prototype workbenches and robotic equipment"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
              className="glow-emerald aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="about-mission"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Direction"
              title={<span id="about-mission">Mission &amp; Vision</span>}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="surface-card card-interactive glow-emerald h-full p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold text-foreground">
                  Our Mission
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  To engineer reliable, intelligent systems for industry and to forge engineers who
                  can build, question and improve them — turning practical technology education into
                  real careers and real products.
                </p>
              </article>
            </Reveal>
            <Reveal delay={90}>
              <article className="surface-card card-interactive glow-emerald h-full p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold text-foreground">
                  Our Vision
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  A generation of engineers who treat machines as collaborators — designing reliable
                  automation workflows, applied R&amp;D prototypes, and intelligent software for
                  teams worldwide.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 sm:py-24" aria-labelledby="about-leadership-title">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <figure className="surface-card glow-emerald mx-auto max-w-sm overflow-hidden rounded-2xl p-2.5">
              <img
                src="/images/founder-vishwa.jpg"
                alt={`${BRAND.founder.name}, ${BRAND.founder.role} of ${BRAND.legalName}`}
                width={1024}
                height={1536}
                loading="lazy"
                decoding="async"
                className="aspect-[2/3] w-full rounded-xl object-cover object-top"
              />
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              Leadership
            </p>
            <h2
              id="about-leadership-title"
              className="font-display mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              The mind behind <span className="text-gradient-emerald">the machine</span>.
            </h2>
            <p className="mt-8 inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Founder protocol
            </p>
            <h3 className="font-display mt-6 text-2xl font-semibold text-foreground">
              {BRAND.founder.name}
            </h3>
            <p className="mt-1 text-sm font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {BRAND.founder.role}
            </p>
            <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">
              A dedicated technologist and strategic planner driven by a commitment to excellence.
              Vishwa founded <strong className="text-foreground">{BRAND.name}</strong> to architect
              reliable corporate tech solutions while empowering the next generation of IT
              professionals.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24" aria-labelledby="about-values">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title={<span id="about-values">Values we build by</span>}
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60}>
                <article className="surface-card card-interactive flex h-full gap-4 p-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Engagement modes */}
      <section
        className="border-t border-border bg-surface py-20 sm:py-24"
        aria-labelledby="about-engage"
      >
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Ways to work with us"
              title={<span id="about-engage">Three doors into the lab</span>}
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {ENGAGEMENT_MODES.map((mode, i) => (
              <Reveal as="li" key={mode.title} delay={i * 70}>
                <article className="surface-card card-interactive h-full p-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <mode.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 font-semibold text-foreground">{mode.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{mode.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12 flex flex-wrap justify-center gap-3 text-center">
            <CtaPrimary to="/contact">Start a conversation</CtaPrimary>
            <a
              href="/docs/a2-capability-deck.pdf"
              download
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-primary/35 bg-primary/5 px-6 font-display text-sm font-semibold tracking-[0.08em] text-primary uppercase transition-colors hover:border-primary/60 hover:bg-primary/12"
            >
              Capability Deck (PDF · 172 KB)
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
