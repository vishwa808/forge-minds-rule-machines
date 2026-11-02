import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Handshake, Wrench } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CareersForm } from "@/components/forms/CareersForm";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Join Us — Careers & Internships — A² Innovations" },
      {
        name: "description",
        content:
          "Careers, internships and collaborations at A² Innovations. Work on real automation, electronics and software builds in a hands-on engineering lab.",
      },
      { property: "og:title", content: "Join Us — Careers & Internships — A² Innovations" },
      {
        property: "og:description",
        content:
          "Build real machines and software with us. Careers, internships and collaborations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const PATHS = [
  {
    icon: Wrench,
    title: "Engineers & technicians",
    text: "Automation, embedded, PCB and software roles. We hire for bench skill and curiosity first — degrees open doors, builds prove them.",
  },
  {
    icon: GraduationCap,
    title: "Interns & freshers",
    text: "Structured internships inside live client projects and lab builds. You'll ship something real and leave with a defensible portfolio.",
  },
  {
    icon: Handshake,
    title: "Trainers & collaborators",
    text: "Domain experts who want to teach, and firms or freelancers who want to co-deliver — we grow the bench together.",
  },
];

function CareersPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Join the bench. <span className="text-gradient-emerald">Forge the mind.</span>
          </>
        }
        description="We don't keep a static vacancy list — we're always open to people who can build. Tell us what you make, and we'll tell you honestly whether there's a place for you here."
      />

      <section className="py-20 sm:py-24" aria-labelledby="careers-paths">
        <div className="container-site">
          <Reveal>
            <h2
              id="careers-paths"
              className="font-display text-center text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Three ways in
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {PATHS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80}>
                <article className="surface-card h-full p-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <p.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="font-display mt-4 font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface py-20 sm:py-24"
        aria-labelledby="careers-apply"
      >
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2
              id="careers-apply"
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Apply — it goes straight to the team
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Use the form to introduce yourself. Every application is stored securely and read by a
              human — no portals, no black holes. If your profile fits an opening, an internship
              batch or a collaboration, we'll contact you on the details you provide.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Tip: a link to something you've built — a GitHub repo, a video of your machine, a
              portfolio — says more than any résumé line.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <CareersForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
