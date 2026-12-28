import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, ArrowRight, Loader2, RotateCcw, Sparkles } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CtaPrimary, CtaSecondary, SectionHeading } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl } from "@/components/site/site-links";
import { SERVICES } from "@/lib/content";
import { recommendServices, type AdvisorResult } from "@/lib/advisor.functions";

const PAGE_URL = absoluteUrl("/advisor");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

const EXAMPLE_PROMPTS = [
  {
    label: "Shop-floor IoT & downtime",
    text: "Our packaging line stops often and we have no visibility into why. We'd like IoT sensors and a dashboard showing machine downtime.",
  },
  {
    label: "Billing & inventory portal",
    text: "We manage wholesale orders and stock in spreadsheets and need a role-based web portal for invoicing, GST-ready reports, and inventory tracking.",
  },
  {
    label: "Campus workshop & lab",
    text: "Our engineering department wants a 3-day hands-on workshop on Python with Matplotlib and embedded IoT prototyping for final-year students.",
  },
] as const;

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

  async function submitRequirement() {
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

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitRequirement();
  }

  const trimmedLength = need.trim().length;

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
        <div className="container-site grid max-w-4xl gap-8">
          <SectionHeading
            align="left"
            eyebrow="Scope your requirement"
            title={<span id="advisor-form-heading">Tell us what you are building</span>}
          />

          {/* Quick-start example chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Try an example:</span>
            {EXAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  setNeed(sample.text);
                  setError(null);
                }}
                className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="surface-card grid gap-4 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="need" className="font-display text-sm font-semibold tracking-wide">
                What do you want to build, automate, or learn?
              </label>
              <span className="text-xs text-muted-foreground">{trimmedLength} / 2000</span>
            </div>
            <textarea
              id="need"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              rows={6}
              maxLength={2000}
              aria-describedby="advisor-hint"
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
              <p id="advisor-hint" className="text-xs text-muted-foreground">
                Minimum 20 characters. AI suggestions are guidance only — avoid confidential data.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {need.length > 0 && !loading && (
                  <button
                    type="button"
                    onClick={() => {
                      setNeed("");
                      setError(null);
                      setResult(null);
                    }}
                    className="inline-flex min-h-12 items-center rounded-xl border border-border px-4 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    Clear
                  </button>
                )}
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
            </div>
            {error && (
              <Alert variant="destructive" className="field-error-enter">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <AlertTitle>Unable to generate recommendations</AlertTitle>
                <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={() => void submitRequirement()}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-destructive/40 bg-background/80 px-3 text-xs font-semibold text-destructive transition-colors hover:bg-background"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry
                  </button>
                </AlertDescription>
              </Alert>
            )}
          </form>

          {loading && (
            <div
              aria-busy="true"
              aria-label="Generating recommendations"
              className="surface-card relative grid gap-5 overflow-hidden p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="advisor-scanline pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-primary/14 to-transparent"
              />
              <div className="relative flex items-center gap-3">
                <div className="flex h-6 items-end gap-1" aria-hidden="true">
                  {[0, 120, 240, 360, 480].map((delayMs) => (
                    <span
                      key={delayMs}
                      className="advisor-wave-bar h-5 w-1 origin-bottom rounded-full bg-primary"
                      style={{ animationDelay: `${delayMs}ms` }}
                    />
                  ))}
                </div>
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Mapping requirement to registered services
                </span>
              </div>
              <div className="relative grid gap-4 sm:grid-cols-2">
                <div className="h-32 rounded-xl border border-border bg-surface-elevated/80" />
                <div className="h-32 rounded-xl border border-border bg-surface-elevated/80" />
              </div>
            </div>
          )}

          {!loading && result && (
            <div aria-live="polite" className="surface-card page-transition grid gap-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge>Recommended Scope</Badge>
              </div>
              <p className="max-w-[68ch] text-lg leading-relaxed text-foreground">
                {result.summary}
              </p>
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
                      <Link
                        key={r.slug}
                        to="/services"
                        hash={s.slug}
                        className="card-interactive group flex flex-col rounded-xl border border-primary/30 bg-background/50 p-5"
                        style={{
                          animation: `page-enter 380ms var(--ease-royal) ${i * 80}ms both`,
                        }}
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-3 font-display font-bold text-foreground">{s.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {r.reason}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          Explore service
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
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
