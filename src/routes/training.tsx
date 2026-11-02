import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Users } from "lucide-react";

import trainingImage from "@/assets/training-lab.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { TRAINING_TRACKS } from "@/lib/content";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training Programs — A² Innovations" },
      {
        name: "description",
        content:
          "Hands-on training tracks in industrial automation, embedded systems and IoT, full-stack development, and corporate or campus skill programs — taught on real hardware by working engineers.",
      },
      { property: "og:title", content: "Training Programs — A² Innovations" },
      {
        property: "og:description",
        content:
          "Real hardware, real projects, real outcomes. Training tracks for students, technicians and teams.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/training" },
    ],
    links: [{ rel: "canonical", href: "/training" }],
  }),
  component: TrainingPage,
});

function TrainingPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Training"
        title={
          <>
            Learn on real hardware, <span className="text-gradient-emerald">not slideshows</span>
          </>
        }
        description="Our tracks are built and taught by the same engineers who deliver client automation and product work. Every batch ends with a working capstone you can demo and defend."
      >
        <CtaPrimary to="/contact">Enquire &amp; enroll</CtaPrimary>
        <CtaSecondary to="/projects">See student work</CtaSecondary>
      </PageHero>

      <section className="py-20 sm:py-24" aria-label="Training tracks">
        <div className="container-site space-y-8">
          {TRAINING_TRACKS.map((track, i) => (
            <Reveal key={track.title}>
              <article
                className="surface-card grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr]"
                aria-labelledby={`track-${i}`}
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                      <track.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h2
                        id={`track-${i}`}
                        className="font-display text-xl font-bold text-foreground sm:text-2xl"
                      >
                        {track.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-primary">{track.duration}</p>
                    </div>
                  </div>
                  <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" aria-hidden />
                    <span>
                      <span className="font-semibold text-foreground">Who it's for: </span>
                      {track.audience}
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background/40 p-6">
                  <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-primary uppercase">
                    What you'll be able to do
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {track.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden
                        />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20" aria-labelledby="training-cta">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2
              id="training-cta"
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Batches, schedules &amp; fees
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We keep batch sizes small and publish schedules as cohorts open, so every learner gets
              bench time. Upcoming batch dates, seat availability and program fees are shared
              directly during your enquiry — ask us and we'll send the current schedule for your
              track.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaPrimary to="/contact">Request batch details</CtaPrimary>
              <CtaSecondary to="/contact">Corporate training enquiry</CtaSecondary>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={trainingImage}
              alt="Trainee building an electronic circuit under a work lamp in the training lab"
              width={1280}
              height={960}
              loading="lazy"
              className="glow-emerald aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
