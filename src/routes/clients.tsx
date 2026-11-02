import { createFileRoute } from "@tanstack/react-router";
import { Building2, Factory, GraduationCap, Rocket } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients & Partners — A² Innovations" },
      {
        name: "description",
        content:
          "A² Innovations works with manufacturers, engineering colleges, startups and technology teams. Client engagements are confidential by default — enquire for references.",
      },
      { property: "og:title", content: "Clients & Partners — A² Innovations" },
      {
        property: "og:description",
        content: "Who we build for — and how to become a client, partner or campus collaborator.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/clients" },
    ],
    links: [{ rel: "canonical", href: "/clients" }],
  }),
  component: ClientsPage,
});

const AUDIENCES = [
  {
    icon: Factory,
    title: "Manufacturing & process units",
    text: "Factories and workshops that need automation, monitoring or retrofits — sized and priced for real production floors.",
  },
  {
    icon: GraduationCap,
    title: "Colleges & training institutes",
    text: "Engineering departments running value-added programs, lab upgrades and student project mentoring at scale.",
  },
  {
    icon: Rocket,
    title: "Startups & product teams",
    text: "Founders who need a prototype that actually works — hardware, firmware and software built fast and built right.",
  },
  {
    icon: Building2,
    title: "Technology & system integrators",
    text: "Firms that white-label our engineering for panels, telemetry modules and embedded subsystems.",
  },
];

function ClientsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Clients & Partners"
        title={
          <>
            Trusted work, <span className="text-gradient-emerald">discreet by design</span>
          </>
        }
        description="We don't publish client names, logos or metrics without written permission — most of our industrial work sits behind confidentiality agreements. References and case studies are shared directly during an enquiry."
      >
        <CtaPrimary to="/contact">Request references</CtaPrimary>
        <CtaSecondary to="/services">What we deliver</CtaSecondary>
      </PageHero>

      <section className="py-20 sm:py-24" aria-labelledby="clients-who">
        <div className="container-site">
          <Reveal>
            <h2
              id="clients-who"
              className="font-display text-center text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Who we build for
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {AUDIENCES.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 70}>
                <article className="surface-card flex h-full gap-4 p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <a.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{a.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface py-20"
        aria-labelledby="clients-partner"
      >
        <div className="container-site">
          <Reveal>
            <div className="surface-card glow-emerald mx-auto max-w-3xl p-8 text-center sm:p-12">
              <h2 id="clients-partner" className="font-display text-2xl font-bold sm:text-3xl">
                Become a client or partner
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
                We partner on turnkey builds, co-developed products, campus programs and white-label
                engineering. Tell us who you are and what you need — we reply with a concrete
                proposal.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <CtaPrimary to="/contact">Start a partnership</CtaPrimary>
                <CtaSecondary to="/training">Campus programs</CtaSecondary>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
