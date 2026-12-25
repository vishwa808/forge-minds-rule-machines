import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";

import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl } from "@/components/site/site-links";
import { SERVICES } from "@/lib/content";
import { recommendServices, type AdvisorResult } from "@/lib/advisor.functions";

const PAGE_URL = absoluteUrl("/advisor");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/advisor")({
  head: () => ({
    meta: [
      { title: "AI Solution Advisor — A Square Innovations" },
      {
        name: "description",
        content:
          "Describe your AI, industrial automation, IoT, R&D or training need and get instant service recommendations and practical next steps from A Square Innovations.",
      },
      { property: "og:title", content: "AI Solution Advisor — A Square Innovations" },
      {
        property: "og:description",
        content: "Describe your need, get matching services and next steps in seconds.",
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
          name: "AI Solution Advisor — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "AI Advisor", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: AdvisorPage,
});

function AdvisorPage() {
  const run = useServerFn(recommendServices);
  const [need, setNeed] = useState("");
  const [hp, setHp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorResult | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 20) {
      setError("Please describe your need in at least 20 characters.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await run({ data: { need, website: hp } });
      if (res.ok) setResult(res.result);
      else setError(res.error);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main">
      <PageHero
        eyebrow="AI Solution Advisor"
        title={
          <>
            Describe your need. Get a <span className="text-gradient-emerald">starting plan</span>
          </>
        }
        description="Tell us about the machine, IoT system, R&D prototype, software platform, or skill gap you're dealing with. Our AI advisor maps it to relevant services — an engineer confirms everything before any quote."
      />
      <section className="py-16 sm:py-20" aria-labelledby="advisor-form-heading">
        <div className="container-site grid max-w-4xl gap-10">
          <SectionHeading
            align="left"
            eyebrow="Scope your requirement"
            title={<span id="advisor-form-heading">Tell us what you are building</span>}
          />

          <form onSubmit={onSubmit} className="surface-card grid gap-4 p-6 sm:p-8">
            <label htmlFor="need" className="font-display text-sm font-semibold tracking-wide">
              What do you want to build, automate, or learn?
            </label>
            <textarea
              id="need"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              rows={6}
              maxLength={2000}
              placeholder="e.g. Our packaging line stops often and we have no visibility into why. We'd like IoT sensors and a dashboard showing downtime."
              className="rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                AI suggestions are guidance only. Don't include confidential or personal data.
              </p>
              <CtaPrimary type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Analysing…
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" aria-hidden="true" />
                    Get recommendations
                  </>
                )}
              </CtaPrimary>
            </div>
            {error && (
              <p role="alert" className="field-error-enter text-sm text-destructive">
                {error}
              </p>
            )}
          </form>

          {result && (
            <div aria-live="polite" className="surface-card page-transition grid gap-6 p-6 sm:p-8">
              <p className="text-lg leading-relaxed text-foreground">{result.summary}</p>
              {result.outOfScope || result.recommendations.length === 0 ? (
                <p className="text-muted-foreground">
                  This doesn't match our current services closely — feel free to contact us anyway.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {result.recommendations.map((r, i) => {
                    const s = SERVICES.find((x) => x.slug === r.slug);
                    if (!s) return null;
                    const Icon = s.icon;
                    return (
                      <div
                        key={r.slug}
                        className="card-interactive rounded-xl border border-primary/30 bg-background/50 p-5"
                        style={{
                          animation: `page-enter 380ms var(--ease-royal) ${i * 80}ms both`,
                        }}
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-3 font-display font-bold text-foreground">{s.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {r.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
              {result.nextSteps.length > 0 && (
                <div>
                  <h3 className="font-display font-bold text-foreground">Suggested next steps</h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                    {result.nextSteps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <CtaPrimary to="/contact">Request a quote</CtaPrimary>
                <CtaSecondary to="/services">View all services</CtaSecondary>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
