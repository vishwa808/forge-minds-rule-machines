import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import automationImage from "@/assets/services-automation.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import labImage from "@/assets/projects-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { SERVICES } from "@/lib/content";

const SERVICE_IMAGES = [automationImage, embeddedImage, labImage] as const;

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — A² Innovations" },
      {
        name: "description",
        content:
          "Industrial automation and control systems, software and product development, embedded systems and IoT, R&D, technical training and student project support — delivered end to end by A² Innovations.",
      },
      { property: "og:title", content: "Services — A² Innovations" },
      {
        property: "og:description",
        content:
          "Automation, embedded systems, IoT, software, R&D and technical training — one engineering team, end to end.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Services"
        title={
          <>
            From control panel to cloud —{" "}
            <span className="text-gradient-emerald">we build it all</span>
          </>
        }
        description="Six engineering disciplines, one accountable team. Every service below is delivered in-house: designed, prototyped, tested and documented in our lab before it reaches yours."
      >
        <CtaPrimary to="/contact" search={{}}>
          Request a quote
        </CtaPrimary>
        <CtaSecondary to="/projects">See our work</CtaSecondary>
      </PageHero>

      <section className="py-20 sm:py-24" aria-label="Service details">
        <div className="container-site space-y-16">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug}>
              <article
                id={service.slug}
                className="surface-card overflow-hidden"
                aria-labelledby={`service-${service.slug}`}
              >
                <div className="grid lg:grid-cols-[1fr_1.2fr]">
                  <div
                    className={`relative min-h-56 overflow-hidden lg:min-h-full ${i % 2 === 1 ? "lg:order-last" : ""}`}
                  >
                    <img
                      src={SERVICE_IMAGES[i % SERVICE_IMAGES.length]}
                      alt=""
                      aria-hidden
                      width={1280}
                      height={960}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-70"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40 lg:bg-gradient-to-r lg:from-transparent lg:via-background/20 lg:to-background/60"
                    />
                    <span className="absolute top-5 left-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background/70 text-primary ring-1 ring-inset ring-primary/30 backdrop-blur">
                      <service.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-display absolute bottom-4 left-5 text-5xl font-bold text-foreground/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-7 sm:p-10">
                    <h2
                      id={`service-${service.slug}`}
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      {service.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {service.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <span
                            aria-hidden
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        to="/contact"
                        search={{}}
                        className="group inline-flex items-center gap-2 rounded-lg border border-primary/35 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:border-primary/60 hover:bg-primary/12"
                      >
                        Discuss this service
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16" aria-label="Next step">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Not sure which service fits?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Describe your machine, product or problem in plain words — we'll map it to the right
            approach in our first reply.
          </p>
          <CtaPrimary to="/contact" search={{}}>
            Get in touch
          </CtaPrimary>
        </div>
      </section>
    </main>
  );
}
