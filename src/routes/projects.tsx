import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import deviceImage from "@/assets/products-device.jpg";
import labImage from "@/assets/projects-lab.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import prizeDistributionPhotoOne from "@/assets/asi-forge-2026-prize-distribution-01.jpg.asset.json";
import prizeDistributionPhotoTwo from "@/assets/asi-forge-2026-prize-distribution-02.jpg.asset.json";
import prizeDistributionPhotoThree from "@/assets/asi-forge-2026-prize-distribution-03.jpg.asset.json";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { SERVICES } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "ASI FORGE 2026 Gallery — A² Innovations" },
      {
        name: "description",
        content:
          "Photos from A² Innovations’ participation in ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari, including the prize distribution with participants and Principal Dr. J. D. Darwin.",
      },
      { property: "og:title", content: "ASI FORGE 2026 Gallery — A² Innovations" },
      {
        property: "og:description",
        content:
          "See moments from ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari, alongside illustrative A² Innovations service-area images.",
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

const ASI_FORGE_PHOTOS = [
  {
    src: prizeDistributionPhotoOne.url,
    alt: "Participants receive certificates during the ASI FORGE 2026 prize distribution at Loyola Institute of Technology & Science, Kanyakumari.",
  },
  {
    src: prizeDistributionPhotoTwo.url,
    alt: "Participants stand with their certificates at the ASI FORGE 2026 prize distribution.",
  },
  {
    src: prizeDistributionPhotoThree.url,
    alt: "Participants and institute representatives at the ASI FORGE 2026 prize distribution in Kanyakumari.",
  },
];

function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Completed project"
        title={
          <>
            ASI FORGE 2026, <span className="text-gradient-emerald">Kanyakumari</span>
          </>
        }
        description="A² Innovations’ participation in ASI FORGE 2026 at Loyola Institute of Technology & Science, with photos from the prize distribution and additional illustrative service-area images."
      >
        <CtaPrimary to="/contact">Discuss a project</CtaPrimary>
        <CtaSecondary to="/services">Explore services</CtaSecondary>
      </PageHero>

      <section className="py-12 sm:py-16" aria-labelledby="asi-forge-title">
        <div className="container-site">
          <div className="mb-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase text-primary">
                Completed project · Kanyakumari
              </p>
              <h2
                id="asi-forge-title"
                className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl"
              >
                ASI FORGE 2026
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                Conducted at Loyola Institute of Technology &amp; Science, Kanyakumari. These
                photographs capture the prize distribution with participants.
              </p>
            </div>
            <p className="border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              Prize distribution pictured with Dr. J. D. Darwin M.E., Ph.D., Principal, Loyola
              Institute of Technology &amp; Science.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {ASI_FORGE_PHOTOS.map((photo) => (
              <li key={photo.src}>
                <figure className="overflow-hidden rounded-md border border-border bg-surface">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1920}
                    height={1280}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <figcaption className="px-3 py-2 text-xs text-muted-foreground">
                    ASI FORGE 2026 · Prize distribution
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-12 sm:py-16" aria-labelledby="gallery-title">
        <div className="container-site">
          <div className="mb-7">
            <p className="font-display text-xs font-semibold uppercase text-primary">
              Additional visuals
            </p>
            <h2 id="gallery-title" className="font-display mt-2 text-2xl font-bold text-foreground">
              Service areas
            </h2>
          </div>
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
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Have a project to discuss?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Share your goals and we can discuss a suitable software, research or learning
            engagement.
          </p>
          <CtaPrimary to="/contact">Start an enquiry</CtaPrimary>
        </div>
      </section>
    </main>
  );
}
