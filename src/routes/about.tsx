import { createFileRoute } from "@tanstack/react-router";
import { Compass, Eye, Hammer, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";

import labImage from "@/assets/projects-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { ENGAGEMENT_MODES } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — A² Innovations" },
      {
        name: "description",
        content:
          "A² Innovations is an engineering company working across industrial automation, embedded systems, IoT, software and hands-on technical education. Learn about our mission, vision and values.",
      },
      { property: "og:title", content: "About Us — A² Innovations" },
      {
        property: "og:description",
        content:
          "Practical innovation, engineering craft and technical education — the story behind A² Innovations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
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
        description="A² Innovations exists at the intersection of two things we care about deeply: building technology that industry actually uses, and passing the craft on to the next generation of engineers."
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
              A² Innovations is a technology and engineering company delivering industrial
              automation, control systems, embedded electronics, IoT devices and custom software.
              Alongside client work, we run structured training programs that take students and
              technicians from fundamentals to industry-ready practice.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The name says it: <strong className="text-foreground">A²</strong> — the square of
              ambition and ability. We believe capability multiplies when sharp minds meet the right
              tools. That's why our lab doubles as a classroom, and every project we ship doubles as
              a lesson in what good engineering looks like.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={labImage}
              alt="Engineering lab with prototype workbenches and robotic equipment in emerald lighting"
              width={1280}
              height={960}
              loading="lazy"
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
              <article className="surface-card glow-emerald h-full p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                  <Compass className="h-5 w-5" aria-hidden />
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
            <Reveal delay={100}>
              <article className="surface-card glow-emerald h-full p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                  <Eye className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold text-foreground">
                  Our Vision
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  A generation of engineers who treat machines as collaborators — and a region where
                  world-class automation, electronics and software are designed and built locally,
                  by people trained here.
                </p>
              </article>
            </Reveal>
          </div>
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
              <Reveal as="li" key={v.title} delay={i * 70}>
                <article className="surface-card flex h-full gap-4 p-6">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" aria-hidden />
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
              <Reveal as="li" key={mode.title} delay={i * 80}>
                <article className="surface-card h-full p-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <mode.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="font-display mt-4 font-semibold text-foreground">{mode.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{mode.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12 text-center">
            <CtaPrimary to="/contact">Start a conversation</CtaPrimary>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
