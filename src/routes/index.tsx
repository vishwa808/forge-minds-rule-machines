import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import heroImage from "@/assets/hero-industrial.jpg";
import labImage from "@/assets/projects-lab.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { SERVICES, TRAINING_TRACKS } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "A² Innovations Chennai & Tamil Nadu — Software and Technology Services",
      },
      {
        name: "description",
        content:
          "Chennai-based A² Innovations offers software engineering, IT consultancy, engineering R&D, technical education, placement support, software publishing, hosting and e-commerce services across Tamil Nadu.",
      },
      {
        property: "og:title",
        content: "A² Innovations Chennai & Tamil Nadu — Forge the Mind. Rule the Machine.",
      },
      {
        property: "og:description",
        content:
          "Chennai and Tamil Nadu services in software, IT consultancy, engineering research, technical education, placement support, software publishing and online retail.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Chennai" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "A² Innovations",
          legalName: "A Square Innovations",
          slogan: "Forge the Mind. Rule the Machine.",
          founder: { "@type": "Person", name: "Vishwa M" },
          telephone: "+91-7708259562",
          email: "vishwas6m@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          areaServed: [
            { "@type": "City", name: "Chennai" },
            { "@type": "City", name: "Tirunelveli" },
            { "@type": "State", name: "Tamil Nadu" },
          ],
          identifier: {
            "@type": "PropertyValue",
            name: "Udyam Registration",
            value: "UDYAM-TN-18-0100597",
          },
          knowsAbout: [
            "Software engineering and IT consultancy",
            "Scientific research and engineering R&D",
            "Technical education and workshops",
            "Internship and career placement support",
            "Software publishing and hosting",
            "E-commerce and online retail",
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { value: 6, suffix: "", label: "Engineering domains under one roof" },
  { value: 4, suffix: "", label: "Structured training tracks" },
  { value: 3, suffix: "", label: "Ways to work with us — build, co-develop, train" },
] as const;

function HomePage() {
  return (
    <main id="main">
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Robotic arms working in a green-lit automated factory line"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_75%_35%,oklch(0.72_0.19_152/14%),transparent_70%)]"
        />
        <div className="container-site relative py-20 sm:py-24">
          <Reveal>
            <p className="font-display inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.3em] text-primary uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Engineering · Automation · Education
            </p>
            <h1 className="font-display mt-6 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              <span className="text-gradient-emerald">Forge the Mind.</span>
              <br />
              <span className="text-foreground">Rule the Machine.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A² Innovations builds the systems that run modern industry — automation, embedded
              electronics, IoT and software — and trains the engineers who create them. One team,
              from first sketch to working machine.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <CtaPrimary to="/services">Explore Our Services</CtaPrimary>
              <CtaSecondary to="/contact">Get a Quote</CtaSecondary>
            </div>
          </Reveal>
        </div>
        <div
          aria-hidden
          className="absolute right-6 bottom-6 hidden items-center gap-2 text-xs text-muted-foreground lg:flex"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Scroll to explore
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section className="relative py-20 sm:py-24" aria-labelledby="home-services-title">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={<span id="home-services-title">Six disciplines, one engineering team</span>}
              description="Every engagement is handled end to end — design, build, test and support — by the same people who will train your team or maintain your system."
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Reveal as="li" key={service.slug} delay={i * 70}>
                <Link
                  to="/services"
                  className="surface-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_48px_-16px_oklch(0.72_0.19_152/40%)]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25 transition-colors group-hover:bg-primary/20">
                    <service.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Chennai & Tamil Nadu services ---------------- */}
      <section
        className="border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="chennai-services-title"
      >
        <div className="container-site">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              Chennai · Tamil Nadu
            </p>
            <h2
              id="chennai-services-title"
              className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Technology services for Chennai and Tamil Nadu
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              A² Innovations operates from Chennai and welcomes enquiries from across Tamil Nadu.
              Services are organized around the activities recorded in the company’s Udyam
              registration.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 3).map((service, i) => (
              <Reveal key={service.slug} delay={i * 70}>
                <article className="h-full border-t border-primary/35 pt-5">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            The registered activity list also includes internship and placement support, software
            publishing and hosting, and online retail. Availability and requirements are confirmed
            for each enquiry.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CtaPrimary to="/services">View all services</CtaPrimary>
            <Link
              to="/chennai-services-faq"
              className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Chennai service FAQs
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- Split feature: R&D lab ---------------- */}
      <section
        className="relative border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="home-lab-title"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              Inside the lab
            </p>
            <h2
              id="home-lab-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Ideas become machines on our bench first
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Our lab is where uncertain ideas get tested before they reach your production floor —
              prototypes printed, boards soldered, firmware flashed and control logic simulated. If
              it can fail, we'd rather it fail here.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Rapid prototyping with 3D printing and PCB fabrication",
                "Instrumented testing with scopes, loads and loggers",
                "Documented results you can take to your stakeholders",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaSecondary to="/about">About A² Innovations</CtaSecondary>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <img
                src={labImage}
                alt="A² Innovations engineering lab with workbenches, a robotic arm prototype and green accent lighting"
                width={1280}
                height={960}
                loading="lazy"
                className="glow-emerald aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div aria-hidden className="absolute -inset-3 rounded-2xl border border-primary/15" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Embedded / IoT feature ---------------- */}
      <section className="py-20 sm:py-24" aria-labelledby="home-iot-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal delay={120} className="order-last lg:order-first">
            <div className="relative">
              <img
                src={embeddedImage}
                alt="Custom printed circuit board with microcontroller and glowing green LEDs"
                width={1280}
                height={960}
                loading="lazy"
                className="glow-emerald aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div aria-hidden className="absolute -inset-3 rounded-2xl border border-primary/15" />
            </div>
          </Reveal>
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              Connected hardware
            </p>
            <h2
              id="home-iot-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Machines that sense, report and think
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We design the electronics and firmware that turn ordinary equipment into intelligent,
              connected systems — monitoring conditions, streaming telemetry and alerting you before
              small faults become downtime.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaPrimary to="/products">See our products</CtaPrimary>
              <CtaSecondary to="/projects">Project portfolio</CtaSecondary>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Training ---------------- */}
      <section
        className="relative border-y border-border bg-surface py-20 sm:py-24"
        aria-labelledby="home-training-title"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              Forge the mind
            </p>
            <h2
              id="home-training-title"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              We don't just teach theory — we build engineers
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Every training track runs on real hardware and real projects. Learners leave with
              working builds they can demo, defend and show employers — not just certificates.
            </p>
            <ul className="mt-8 space-y-4">
              {TRAINING_TRACKS.slice(0, 4).map((track) => (
                <li
                  key={track.title}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card/60 p-4"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <track.icon className="h-5 w-5" aria-hidden />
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
              <CtaPrimary to="/training">View training programs</CtaPrimary>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={trainingImage}
              alt="Trainee soldering a circuit board at an electronics lab workbench"
              width={1280}
              height={960}
              loading="lazy"
              className="glow-emerald aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="py-20 sm:py-24" aria-label="A² Innovations at a glance">
        <div className="container-site">
          <Reveal>
            <ul className="grid gap-10 sm:grid-cols-3">
              {STATS.map((stat, i) => (
                <li key={stat.label} className="text-center">
                  <p
                    className="font-display text-5xl font-bold text-primary text-glow sm:text-6xl"
                    style={{ animation: `stat-pulse-line 3s ease-in-out ${i * 0.4}s infinite` }}
                  >
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <span
                    aria-hidden
                    className="mx-auto mt-4 block h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent"
                  />
                  <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {stat.label}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CTA band ---------------- */}
      <section
        className="relative overflow-hidden border-t border-border py-20"
        aria-labelledby="home-cta-title"
      >
        <div aria-hidden className="absolute inset-0 bg-ambient-glow" />
        <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-site relative text-center">
          <Reveal>
            <h2
              id="home-cta-title"
              className="font-display mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Have a machine, a product idea, or a team to train?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Tell us what you're building. We'll respond with a practical plan, an honest timeline
              and a clear quote.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <CtaPrimary to="/contact">Get a Quote</CtaPrimary>
              <CtaSecondary to="/services">Explore Our Services</CtaSecondary>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
