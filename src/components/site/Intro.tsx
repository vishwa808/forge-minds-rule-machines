import { useCallback, useEffect, useRef, useState } from "react";

import logoMark from "@/assets/logo-mark.webp";

const SESSION_KEY = "a2-intro-played";

type Phase = "hidden" | "energy" | "logo" | "brand" | "exit";

const TIMELINE: Array<[Phase, number]> = [
  ["energy", 0],
  ["logo", 1200],
  ["brand", 3000],
  ["exit", 4900],
];

const TOTAL_MS = 6000;

/** Deterministic pseudo-random particle field (stable between SSR and client). */
const PARTICLES = Array.from({ length: 26 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: 4 + r(1) * 92,
    top: 8 + r(2) * 84,
    size: 1.5 + r(3) * 3,
    dx: (r(4) - 0.5) * 90,
    dy: -30 - r(5) * 70,
    delay: r(6) * 2.2,
    duration: 2.6 + r(7) * 2.4,
    opacity: 0.25 + r(8) * 0.55,
  };
});

export function Intro() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const timers = useRef<number[]>([]);
  const playedRef = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(
    (markPlayed: boolean) => {
      clearTimers();
      if (markPlayed && !playedRef.current) {
        playedRef.current = true;
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* storage unavailable — intro simply replays next visit */
        }
      }
      setPhase("hidden");
    },
    [clearTimers],
  );

  useEffect(() => {
    let played = false;
    try {
      played = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      played = false;
    }
    if (played) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = media.matches;
    setReducedMotion(reduced);

    if (reduced) {
      // Near-instant transition: brief static brand moment, no animation.
      setPhase("brand");
      timers.current.push(window.setTimeout(() => finish(true), 1400));
      return;
    }

    setPhase("energy");
    for (const [p, at] of TIMELINE.slice(1)) {
      timers.current.push(
        window.setTimeout(() => {
          setPhase(p);
          if (p === "exit") {
            timers.current.push(window.setTimeout(() => finish(true), 1100));
          }
        }, at),
      );
    }

    return clearTimers;
  }, [finish, clearTimers]);

  if (phase === "hidden") return null;

  const showLogo = phase === "logo" || phase === "brand" || phase === "exit";
  const showBrandText = phase === "brand" || phase === "exit";

  return (
    <div
      role="dialog"
      aria-label="A² Innovations brand introduction"
      aria-modal="false"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[oklch(0.09_0.02_165)]"
      style={{
        animation:
          phase === "exit"
            ? "intro-exit 1.1s cubic-bezier(0.4, 0, 0.2, 1) forwards"
            : reducedMotion
              ? "intro-fade-out 0.5s ease 0.9s forwards"
              : undefined,
        pointerEvents: phase === "exit" ? "none" : undefined,
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") finish(true);
      }}
    >
      {/* Energy awakening: particles + pulse + fine lines */}
      {(phase === "energy" || phase === "logo" || phase === "brand") && !reducedMotion && (
        <div aria-hidden className="absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.72 0.19 152 / 22%) 0%, oklch(0.58 0.13 160 / 8%) 45%, transparent 70%)",
              animation: "intro-pulse 2.6s ease-in-out infinite",
            }}
          />
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="intro-particle"
              style={
                {
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: p.size,
                  height: p.size,
                  "--particle-dx": `${p.dx}px`,
                  "--particle-dy": `${p.dy}px`,
                  "--particle-delay": `${p.delay}s`,
                  "--particle-duration": `${p.duration}s`,
                  "--particle-opacity": p.opacity,
                } as React.CSSProperties
              }
            />
          ))}
          {[18, 42, 66, 84].map((top, i) => (
            <span
              key={i}
              className="absolute right-0 left-0 h-px origin-left bg-gradient-to-r from-transparent via-[oklch(0.72_0.19_152/35%)] to-transparent"
              style={{
                top: `${top}%`,
                animation: `intro-line-grow 1.6s ease-out ${0.15 + i * 0.18}s both`,
              }}
            />
          ))}
        </div>
      )}

      {/* Logo formation + brand reveal */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          className="relative"
          style={{
            opacity: showLogo ? undefined : 0,
            animation: showLogo
              ? "intro-logo-in 1.1s cubic-bezier(0.22, 1, 0.36, 1) both"
              : undefined,
          }}
        >
          {!imgFailed ? (
            <>
              <img
                src={logoMark}
                alt="A² Innovations emblem"
                width={240}
                height={112}
                className="h-auto w-[min(56vw,240px)] drop-shadow-[0_0_45px_oklch(0.72_0.19_152/45%)]"
                onError={() => setImgFailed(true)}
              />
              {!reducedMotion && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ animation: showLogo ? "intro-sheen 1.4s ease 1.15s both" : undefined }}
                >
                  <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </span>
              )}
            </>
          ) : (
            /* Safe fallback if the logo asset fails to load */
            <div
              className="font-display text-6xl font-bold text-emerald-bright text-glow"
              aria-hidden={false}
            >
              A²
            </div>
          )}
        </div>

        <h1
          className="font-display mt-6 text-xl font-bold tracking-[0.14em] text-foreground text-glow uppercase sm:text-2xl"
          style={{
            opacity: showBrandText ? undefined : 0,
            animation: showBrandText
              ? "intro-text-in 1s cubic-bezier(0.22, 1, 0.36, 1) both"
              : undefined,
          }}
        >
          A² INNOVATIONS
        </h1>
        <div
          className="mt-4 h-px w-40 origin-center bg-gradient-to-r from-transparent via-primary to-transparent"
          style={{
            opacity: showBrandText ? undefined : 0,
            animation: showBrandText ? "intro-line-grow 0.9s ease 0.35s both" : undefined,
          }}
        />
        <p
          className="mt-4 text-[0.65rem] font-semibold tracking-[0.34em] text-primary/90 uppercase sm:text-xs"
          style={{
            opacity: showBrandText ? undefined : 0,
            animation: showBrandText
              ? "intro-text-in 1s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both"
              : undefined,
          }}
        >
          Forge the Mind. Rule the Machine.
        </p>
      </div>

      {/* Skip control — always visible, never blocks interaction */}
      <button
        type="button"
        onClick={() => finish(true)}
        className="absolute right-4 bottom-6 z-20 min-h-11 rounded-lg border border-border/80 bg-black/30 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase backdrop-blur transition-colors hover:border-primary/50 hover:text-foreground sm:right-8"
      >
        Skip Intro
      </button>
    </div>
  );
}
