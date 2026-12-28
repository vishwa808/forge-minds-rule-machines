import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl } from "@/components/site/site-links";

const RoiEstimator = lazy(() =>
  import("@/components/tools/RoiEstimator").then((m) => ({ default: m.RoiEstimator })),
);
const IotArchitectureExplorer = lazy(() =>
  import("@/components/tools/IotArchitectureExplorer").then((m) => ({
    default: m.IotArchitectureExplorer,
  })),
);
const WorkshopHub = lazy(() =>
  import("@/components/tools/WorkshopHub").then((m) => ({ default: m.WorkshopHub })),
);
const ParametricGeometryDemo = lazy(() =>
  import("@/components/tools/ParametricGeometryDemo").then((m) => ({
    default: m.ParametricGeometryDemo,
  })),
);

const PAGE_URL = absoluteUrl("/tools");
const OG_IMAGE = absoluteUrl("/og-image.png");

function ToolSkeleton() {
  return (
    <div
      aria-busy="true"
      className="surface-card h-64 animate-pulse rounded-2xl border border-border bg-surface-elevated p-6"
    />
  );
}

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      {
        title: "Interactive Engineering Tools, ROI Estimator & Workshop Hub — A Square Innovations",
      },
      {
        name: "description",
        content:
          "Estimate workflow automation ROI in INR, explore our 4-stage IoT architecture, browse verified college workshop syllabi, and preview parametric CAD geometry.",
      },
      {
        property: "og:title",
        content: "Interactive Engineering Tools & R&D Hub — A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "Automation ROI estimator, IoT system explorer, filterable workshop tracks, and parametric geometry preview.",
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
          "@type": "WebPage",
          name: "Interactive Engineering Tools & R&D Hub — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Tools & R&D Hub", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Tools & R&D Hub"
        title={
          <>
            Interactive engineering{" "}
            <span className="text-gradient-emerald">calculators &amp; explorers</span>
          </>
        }
        description="Estimate automation ROI, inspect our 4-stage IoT architecture, filter verified technical workshop syllabi, and test parametric geometry in real time."
      >
        <CtaPrimary to="/advisor">Launch AI Advisor</CtaPrimary>
        <CtaSecondary to="/services">Explore Services</CtaSecondary>
      </PageHero>

      <section className="py-16 sm:py-20" aria-label="Interactive engineering tools">
        <div className="container-site grid gap-10">
          <Reveal immediate>
            <Suspense fallback={<ToolSkeleton />}>
              <RoiEstimator />
            </Suspense>
          </Reveal>

          <Reveal>
            <Suspense fallback={<ToolSkeleton />}>
              <IotArchitectureExplorer />
            </Suspense>
          </Reveal>

          <Reveal>
            <Suspense fallback={<ToolSkeleton />}>
              <WorkshopHub />
            </Suspense>
          </Reveal>

          <Reveal>
            <Suspense fallback={<ToolSkeleton />}>
              <ParametricGeometryDemo />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
