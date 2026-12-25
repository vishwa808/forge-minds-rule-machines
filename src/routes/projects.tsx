import { createFileRoute } from "@tanstack/react-router";
import { Cpu } from "lucide-react";

import prizeDistributionPhotoOne from "@/assets/asi-forge-2026-prize-distribution-01.jpg.asset.json";
import prizeDistributionPhotoTwo from "@/assets/asi-forge-2026-prize-distribution-02.jpg.asset.json";
import prizeDistributionPhotoThree from "@/assets/asi-forge-2026-prize-distribution-03.jpg.asset.json";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/projects");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "ASI FORGE 2026 Gallery & Projects — A Square Innovations" },
      {
        name: "description",
        content:
          "Photos from A Square Innovations’ participation in ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari, including the prize distribution with participants and Principal Dr. J. D. Darwin.",
      },
      {
        property: "og:title",
        content: "ASI FORGE 2026 Gallery & Projects — A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "See moments from ASI FORGE 2026 at Loyola Institute of Technology & Science, Kanyakumari, including the prize distribution with participants and the institute principal.",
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
          "@type": "CollectionPage",
          name: "Gallery & Projects — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Gallery", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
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
        eyebrow="Gallery"
        title={
          <>
            ASI FORGE 2026, <span className="text-gradient-emerald">Kanyakumari</span>
          </>
        }
        description="A Square Innovations’ participation in ASI FORGE 2026 at Loyola Institute of Technology & Science, with photos from the prize distribution."
      >
        <CtaPrimary to="/contact">Discuss a project</CtaPrimary>
        <CtaSecondary to="/services">Explore services</CtaSecondary>
      </PageHero>

      <section className="py-16 sm:py-20" aria-labelledby="asi-forge-title">
        <div className="container-site">
          <div className="mb-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.22em] text-primary uppercase">
                Completed event · Kanyakumari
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

          <ul className="grid gap-5 md:grid-cols-3">
            {ASI_FORGE_PHOTOS.map((photo, i) => (
              <Reveal as="li" key={photo.src} delay={i * 70}>
                <figure className="surface-card card-interactive group overflow-hidden">
                  <div className="overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={1920}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="media-zoom aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                    ASI FORGE 2026 · Prize distribution
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>

          <div className="surface-card mt-12 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Upcoming R&amp;D &amp; Industrial Case Studies
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Additional automation, IoT telemetry, and lab prototype builds from Oddanchatram
                  and partner campuses will be published here as documentation clears.
                </p>
              </div>
            </div>
            <CtaSecondary to="/contact" className="shrink-0">
              Request a demo
            </CtaSecondary>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Have a project to discuss?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Share your goals and we can discuss a suitable AI, automation, IoT, R&amp;D or learning
            engagement.
          </p>
          <CtaPrimary to="/contact">Start an enquiry</CtaPrimary>
        </div>
      </section>
    </main>
  );
}
