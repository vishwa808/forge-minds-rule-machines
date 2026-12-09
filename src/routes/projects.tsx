import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import deviceImage from "@/assets/products-device.jpg";
import labImage from "@/assets/projects-lab.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { SERVICES } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Project Gallery — A² Innovations Chennai" },
      {
        name: "description",
        content:
          "Explore representative images and service details for A² Innovations' software, engineering research and technical education work in Chennai and Tamil Nadu.",
      },
      { property: "og:title", content: "Project Gallery — A² Innovations Chennai" },
      {
        property: "og:description",
        content:
          "A visual overview of A² Innovations' software, engineering research and technical education service areas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "software-it-consultancy": {
    src: deviceImage,
    alt: "Representative image of a compact technology device with a touchscreen",
  },
  "research-development": {
    src: labImage,
    alt: "Representative image of an engineering research workspace",
  },
  "technical-education": {
    src: trainingImage,
    alt: "Representative image of hands-on technical learning at a workbench",
  },
};

const GALLERY_ITEMS = SERVICES.flatMap((service) => {
  const visual = SERVICE_IMAGES[service.slug];
  return visual ? [{ ...service, ...visual }] : [];
});

function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Engineering work, <span className="text-gradient-emerald">by focus area</span>
          </>
        }
        description="A visual overview of A² Innovations’ software, engineering research and technical education services in Chennai and across Tamil Nadu."
      >
        <CtaPrimary to="/services">Explore services</CtaPrimary>
        <CtaSecondary to="/contact">Discuss a project</CtaSecondary>
      </PageHero>

      <section className="py-16 sm:py-20" aria-labelledby="gallery-title">
        <div className="container-site">
          <h2 id="gallery-title" className="sr-only">
            Gallery of service areas
          </h2>
          <p className="mb-8 max-w-3xl border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
            These representative photos illustrate service areas; they are not presented as
            individual client projects or verified project outcomes.
          </p>

          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {GALLERY_ITEMS.map((item, index) => (
              <li key={item.slug}>
                <article className="surface-card group h-full overflow-hidden">
                  <figure className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={1280}
                      height={960}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                    <figcaption className="absolute bottom-3 left-3 rounded-sm border border-border bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground">
                      Representative image
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <p className="font-display text-xs font-semibold uppercase text-primary">
                      Service area
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {item.details.slice(0, 3).map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-sm text-foreground/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/services"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Service details
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Have a project to discuss?</h2>
          <p className="max-w-xl text-muted-foreground">
            Share your goals and we can discuss a suitable software, research or learning engagement.
          </p>
          <CtaPrimary to="/contact">Start an enquiry</CtaPrimary>
        </div>
      </section>
    </main>
  );
}