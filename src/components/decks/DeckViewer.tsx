import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, Printer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { DeckSlide } from "@/lib/decks";

export function DeckViewer({ title, slides }: { title: string; slides: DeckSlide[] }) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    lastT: number;
    vx: number;
    width: number;
  }>({
    active: false,
    startX: 0,
    lastX: 0,
    lastT: 0,
    vx: 0,
    width: 600,
  });
  const total = slides.length;
  const active = slides[index] ?? slides[0]!;

  const goPrev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setIndex((i) => Math.min(total - 1, i + 1)), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setIndex(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, total]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* fullscreen unsupported */
    }
  }

  const onCardPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest("a, button, input, select, textarea")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    dragState.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastT: performance.now(),
      vx: 0,
      width: rect.width || 600,
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore in jsdom */
    }
  };

  const onCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragState.current.active) return;
    const now = performance.now();
    const dt = Math.max(now - dragState.current.lastT, 8);
    dragState.current.vx = (e.clientX - dragState.current.lastX) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastT = now;

    let dx = e.clientX - dragState.current.startX;
    // Rubber-band elasticity at first/last slide boundaries
    if ((index === 0 && dx > 0) || (index === total - 1 && dx < 0)) {
      dx *= 0.32;
    }
    setDragX(dx);
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    const dx = dragState.current.lastX - dragState.current.startX;
    const threshold = Math.max(55, dragState.current.width * 0.18);
    const flickedNext = dragState.current.vx < -0.55 && dx < -24;
    const flickedPrev = dragState.current.vx > 0.55 && dx > 24;

    if ((dx <= -threshold || flickedNext) && index < total - 1) {
      goNext();
    } else if ((dx >= threshold || flickedPrev) && index > 0) {
      goPrev();
    }
    setDragX(0);
  };

  const tiltDeg = Math.max(-10, Math.min(10, dragX * 0.032));
  const progressPct = ((index + 1) / Math.max(1, total)) * 100;

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col justify-between bg-background px-4 py-6 sm:px-8">
      {/* Top bar (hidden when printing) */}
      <div className="container-site flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            to="/decks"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Decks
          </Link>
          <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-display rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground tabular-nums">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print all slides"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="container-site mt-4 print:hidden">
        <div className="h-1 w-full overflow-hidden rounded-full bg-surface-elevated">
          <div
            className="h-full origin-left bg-primary transition-transform duration-300"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      {/* Active slide (screen — 3D perspective card-stack drag) */}
      <div className="container-site my-auto py-8 print:hidden" style={{ perspective: "1200px" }}>
        <article
          key={active.id}
          aria-live="polite"
          data-cursor="DRAG"
          onPointerDown={onCardPointerDown}
          onPointerMove={onCardPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          style={{
            touchAction: "pan-y",
            transform: `translate3d(${dragX.toFixed(1)}px, 0, 0) rotateY(${tiltDeg.toFixed(2)}deg)`,
            transition: isDragging ? "none" : "transform 360ms var(--ease-out-expo)",
            willChange: isDragging ? "transform" : "auto",
          }}
          className="surface-card glow-emerald page-transition mx-auto flex min-h-[24rem] max-w-4xl cursor-grab flex-col justify-center p-8 active:cursor-grabbing sm:p-12"
        >
          <div>
            <Badge>{active.eyebrow}</Badge>
          </div>
          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            {active.title}
          </h1>
          {active.subtitle && (
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              {active.subtitle}
            </p>
          )}

          {active.bullets && (
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {active.highlightCards && (
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {active.highlightCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-border bg-surface-elevated p-4"
                >
                  <p className="font-display text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground">{card.detail}</p>
                </div>
              ))}
            </div>
          )}

          {active.cta && (
            <div className="mt-8">
              <Link
                to={active.cta.to}
                className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold text-primary-foreground hover:bg-emerald-bright"
              >
                {active.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </article>
      </div>

      {/* Bottom controls */}
      <div className="container-site flex items-center justify-between gap-4 print:hidden">
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          aria-label="Previous slide"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex flex-wrap justify-center gap-1.5" aria-label="Slide selector">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}: ${s.title}`}
              aria-current={i === index ? "step" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-7 bg-primary" : "w-2.5 bg-border hover:bg-primary/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={index === total - 1}
          aria-label="Next slide"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Print-all-slides view */}
      <div className="hidden print:block">
        {slides.map((slide, i) => (
          <section
            key={slide.id}
            style={{ pageBreakAfter: i < slides.length - 1 ? "always" : "auto" }}
            className="p-8"
          >
            <p className="text-xs font-bold tracking-widest text-primary uppercase">
              {slide.eyebrow} ({i + 1}/{total})
            </p>
            <h2 className="mt-2 text-3xl font-bold">{slide.title}</h2>
            {slide.subtitle && <p className="mt-3 text-base">{slide.subtitle}</p>}
            {slide.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
                {slide.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {slide.highlightCards && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {slide.highlightCards.map((c) => (
                  <div key={c.label} className="rounded border p-3">
                    <strong>{c.label}:</strong> {c.detail}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
