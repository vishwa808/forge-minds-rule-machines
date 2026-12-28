import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Presentation } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/decks");
const OG_IMAGE = absoluteUrl("/og-image.png");

export const Route = createFileRoute("/decks/")({
  head: () => ({
    meta: [
      { title: "Interactive Pitch Decks — A Square Innovations" },
      {
        name: "description",
        content:
          "Browse interactive browser-native presentations for A Square Innovations company capabilities and technical campus workshops.",
      },
      { property: "og:title", content: "Interactive Pitch Decks — A Square Innovations" },
      {
        property: "og:description",
        content: "Company capability deck and technical workshop presentation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: DecksIndexPage,
});

const DECKS = [
  {
    to: "/decks/company-intro",
    badge: "7 Slides · Business & Industry",
    title: "Company Capability Deck",
    description:
      "Mission, five IT & engineering divisions, delivery standards, flagship architectures, and discovery call details.",
  },
  {
    to: "/decks/workshops",
    badge: "7 Slides · Colleges & HODs",
    title: "Technical Workshops & Lab Deck",
    description:
      "Verified tracks (Python/Matplotlib, Java Full Stack, C++, DSA, OS, Verilog), lab structure, and ASI FORGE outcomes.",
  },
] as const;

function DecksIndexPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Presentations"
        title={
          <>
            Interactive <span className="text-gradient-emerald">pitch decks</span>
          </>
        }
        description="Browser-native, keyboard- and swipe-navigable presentations for prospective clients, industrial partners, and college HODs."
      />
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {DECKS.map((deck) => (
            <Link
              key={deck.to}
              to={deck.to}
              className="surface-card card-interactive group flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge>{deck.badge}</Badge>
                  <Presentation className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-5 text-2xl font-bold text-foreground">
                  {deck.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {deck.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-primary">
                Open presentation
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
