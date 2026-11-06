import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { SERVICES } from "@/lib/content";
import { recommendServices, type AdvisorResult } from "@/lib/advisor.functions";

export const Route = createFileRoute("/advisor")({
  head: () => ({
    meta: [
      { title: "AI Solution Advisor — A² Innovations" },
      {
        name: "description",
        content:
          "Describe your technology or automation need and get instant AI-suggested A² Innovations services and practical next steps.",
      },
      { property: "og:title", content: "AI Solution Advisor — A² Innovations" },
      {
        property: "og:description",
        content: "Describe your need, get matching services and next steps in seconds.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
        description="Tell us about the machine, product, system or skill gap you're dealing with. Our AI advisor suggests relevant services and next steps — an engineer confirms everything before any quote."
      />
      <section className="py-16 sm:py-20">
        <div className="container-site grid max-w-4xl gap-10">
          <form
            onSubmit={onSubmit}
            className="grid gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <label htmlFor="need" className="font-display text-sm font-semibold tracking-wide">
              What do you want to build, automate or learn?
            </label>
            <textarea
              id="need"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              rows={6}
              maxLength={2000}
              placeholder="e.g. Our packaging line stops often and we have no visibility into why. We'd like sensors and a dashboard showing downtime."
              className="rounded-xl border border-input bg-background p-4 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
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
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase transition hover:opacity-90 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                {loading ? "Analysing…" : "Get recommendations"}
              </button>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </form>

          {result && (
            <div aria-live="polite" className="grid gap-6">
              <p className="text-lg text-foreground">{result.summary}</p>
              {result.outOfScope || result.recommendations.length === 0 ? (
                <p className="text-muted-foreground">
                  This doesn't match our current services closely — feel free to contact us anyway.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {result.recommendations.map((r) => {
                    const s = SERVICES.find((x) => x.slug === r.slug);
                    if (!s) return null;
                    const Icon = s.icon;
                    return (
                      <div
                        key={r.slug}
                        className="rounded-2xl border border-primary/30 bg-card p-5"
                      >
                        <Icon className="size-6 text-primary" />
                        <h3 className="mt-3 font-display font-bold">{s.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{r.reason}</p>
                      </div>
                    );
                  })}
                </div>
              )}
              {result.nextSteps.length > 0 && (
                <div>
                  <h3 className="font-display font-bold">Suggested next steps</h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                    {result.nextSteps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  search={{ subject: "Project / quote" }}
                  className="inline-flex min-h-12 items-center rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase"
                >
                  Request a quote
                </Link>
                <Link
                  to="/services"
                  className="inline-flex min-h-12 items-center rounded-xl border border-primary/35 px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary uppercase"
                >
                  View all services
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
