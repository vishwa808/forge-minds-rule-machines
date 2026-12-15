import { createFileRoute } from "@tanstack/react-router";

import prizeDistributionPhotoOne from "@/assets/asi-forge-2026-prize-distribution-01.jpg.asset.json";
import prizeDistributionPhotoTwo from "@/assets/asi-forge-2026-prize-distribution-02.jpg.asset.json";
import prizeDistributionPhotoThree from "@/assets/asi-forge-2026-prize-distribution-03.jpg.asset.json";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";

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
          "See moments from ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari, including the prize distribution with participants and the institute principal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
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
        description="A² Innovations’ participation in ASI FORGE 2026 at Loyola Institute of Technology & Science, with photos from the prize distribution."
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
