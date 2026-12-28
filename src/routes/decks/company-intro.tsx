import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { COMPANY_INTRO_SLIDES } from "@/lib/decks";
import { absoluteUrl } from "@/components/site/site-links";

const DeckViewer = lazy(() =>
  import("@/components/decks/DeckViewer").then((m) => ({ default: m.DeckViewer })),
);

const PAGE_URL = absoluteUrl("/decks/company-intro");

export const Route = createFileRoute("/decks/company-intro")({
  head: () => ({
    meta: [
      { title: "Company Capability Deck — A Square Innovations" },
      {
        name: "description",
        content:
          "Interactive company capability presentation covering A Square Innovations services, engineering process, and contact.",
      },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: () => (
    <main id="main">
      <Suspense fallback={<div className="min-h-[70vh] bg-background" />}>
        <DeckViewer
          title="A² Innovations — Company Capability Deck"
          slides={COMPANY_INTRO_SLIDES}
        />
      </Suspense>
    </main>
  ),
});
