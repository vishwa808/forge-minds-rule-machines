import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { filterWorkshops, type WorkshopLevel, type WorkshopTrack } from "@/lib/tools";

const LEVELS: WorkshopLevel[] = ["All", "Beginner", "Intermediate", "College Workshop"];

export function WorkshopHub() {
  const [level, setLevel] = useState<WorkshopLevel>("All");
  const [selected, setSelected] = useState<WorkshopTrack | null>(null);

  const visibleTracks = filterWorkshops(level);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="surface-card grid gap-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge>Technical Workshops &amp; Lab Tracks</Badge>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
            Filter verified hands-on workshop syllabi
          </h3>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
            Select any track to inspect module outlines, prerequisites, duration ranges, and
            hands-on mini-project ideas for your college department or engineering team.
          </p>
        </div>

        <div role="group" aria-label="Filter workshops by level" className="flex flex-wrap gap-2">
          {LEVELS.map((item) => {
            const active = level === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setLevel(item)}
                className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:border-primary/45 hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTracks.map((track) => (
          <li key={track.id} className="flex">
            <article className="card-interactive flex w-full flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{track.level}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {track.durationRange.split("·")[0]?.trim()}
                  </span>
                </div>
                <h4 className="font-display mt-4 text-lg font-bold text-foreground">
                  {track.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {track.audience}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(track)}
                className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-primary/35 bg-card px-4 font-display text-xs font-semibold tracking-[0.06em] text-primary uppercase transition-colors hover:border-primary/60 hover:bg-primary/10"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                View syllabus &amp; projects
              </button>
            </article>
          </li>
        ))}
      </ul>

      {/* Accessible slide-over / modal syllabus drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workshop-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="surface-card glow-emerald max-h-[88dvh] w-full max-w-xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge>{selected.level}</Badge>
                <h4
                  id="workshop-modal-title"
                  className="font-display mt-3 text-2xl font-bold text-foreground"
                >
                  {selected.title}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">{selected.durationRange}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close syllabus drawer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-primary/50 hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Prerequisites
                </p>
                <p className="mt-1 text-muted-foreground">{selected.prerequisites}</p>
              </div>

              <div>
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Module Syllabus Outline
                </p>
                <ul className="mt-2 space-y-2 text-muted-foreground">
                  {selected.syllabus.map((mod) => (
                    <li key={mod} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Hands-On Mini-Project Ideas
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground">
                  {selected.miniProjects.map((proj) => (
                    <li key={proj}>{proj}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                search={{ subject: selected.enquirySubject }}
                className="btn-sheen inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-display text-xs font-semibold tracking-[0.08em] text-primary-foreground uppercase hover:bg-emerald-bright"
              >
                Enquire for this track
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 text-xs font-semibold text-foreground hover:border-primary/40"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
