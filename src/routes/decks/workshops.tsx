import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { WORKSHOP_DECK_SLIDES } from "@/lib/decks";
import { absoluteUrl } from "@/components/site/site-links";

const DeckViewer = lazy(() =>
  import("@/components/decks/DeckViewer").then((m) => ({ default: m.DeckViewer })),
);

const PAGE_URL = absoluteUrl("/decks/workshops");

export const Route = createFileRoute("/decks/workshops")({
  head: () => ({
    meta: [
      { title: "Technical Workshops Deck — A Square Innovations" },
      {
        name: "description",
        content:
          "Interactive technical workshops presentation for colleges and engineering teams across Tamil Nadu.",
      },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: () => (
    <main id="main">
      <Suspense fallback={<div className="min-h-[70vh] bg-background" />}>
        <DeckViewer
          title="A² Innovations — Technical Workshops & Lab Deck"
          slides={WORKSHOP_DECK_SLIDES}
        />
      </Suspense>
    </main>
  ),
});
