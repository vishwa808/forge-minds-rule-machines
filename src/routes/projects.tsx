import { createFileRoute } from "@tanstack/react-router";
import { Cpu, Cog, GraduationCap } from "lucide-react";

import labImage from "@/assets/projects-lab.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import automationImage from "@/assets/services-automation.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — A² Innovations" },
      {
        name: "description",
        content:
          "Selected engineering work from A² Innovations: automation retrofits, connected devices and student builds. Detailed case studies shared on request.",
      },
      { property: "og:title", content: "Projects — A² Innovations" },
      {
        property: "og:description",
        content:
          "Automation, connected devices and student engineering builds from the A² Innovations lab.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const PROJECT_AREAS = [
  {
    icon: Cog,
    image: automationImage,
    title: "Machine automation & retrofits",
    text: "Bringing older machinery onto modern control — new PLC logic, HMI screens, safety interlocks and sensor suites, commissioned on site with operator training.",
    tags: ["PLC", "HMI", "Panel wiring", "Commissioning"],
  },
  {
    icon: Cpu,
    image: embeddedImage,
    title: "Connected devices & telemetry",
    text: "Custom PCBs, firmware and dashboards that give equipment a voice — condition monitoring, energy logging and alerting for machines that never had it.",
    tags: ["ESP32 / STM32", "PCB design", "IoT dashboards"],
  },
  {
    icon: GraduationCap,
    image: labImage,
    title: "Student & research builds",
    text: "Mentored final-year and research projects that go beyond the demo board — properly documented, defensible in a viva, and in several cases continued into real products.",
    tags: ["Mentoring", "Prototyping", "Documentation"],
  },
] as const;

function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Projects"
        title={
          <>
            Work from the <span className="text-gradient-emerald">bench</span>
          </>
        }
        description="A selection of the build areas our lab delivers. We keep client details confidential by default — full case studies, photos and references are shared on request under NDA."
      >
        <CtaPrimary to="/contact">Request case studies</CtaPrimary>
      </PageHero>

      <section className="py-20 sm:py-24" aria-label="Project areas">
        <div className="container-site space-y-16">
          {PROJECT_AREAS.map((area, i) => (
            <Reveal key={area.title}>
              <article className="surface-card grid overflow-hidden lg:grid-cols-2">
                <div
                  className={`relative min-h-64 lg:min-h-[22rem] ${i % 2 === 1 ? "lg:order-last" : ""}`}
                >
                  <img
                    src={area.image}
                    alt=""
                    aria-hidden
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <area.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="font-display mt-5 text-2xl font-bold text-foreground">
                    {area.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{area.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Your project could be next
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Whether it's one machine, one board or one batch of students — bring it to the bench.
          </p>
          <CtaPrimary to="/contact">Start your project</CtaPrimary>
        </div>
      </section>
    </main>
  );
}
