import { useCallback, useEffect, useRef, useState } from "react";

import logoMark from "@/assets/logo-mark.webp";
import { BRAND } from "./site-links";

const SESSION_KEY = "a2-intro-played";
const EXIT_AT_MS = 1850;
const DONE_AT_MS = 2350;

/**
 * Royal 4-beat opening sequence (~2.35s total, once per tab session):
 * 1) Champagne-gold (#C9A96E) 1px corner brackets draw in
 * 2) Official logo-mark settles (0.93 -> 1) with a soft diagonal sheen sweep
 * 3) Wordmark + tagline settle (<p>, never <h1>) as progress hairline completes
 * 4) Smooth upward curtain wipe revealing the live Hero beneath
 *
 * Bypasses immediately on prefers-reduced-motion and never hides SSR HTML.
 */
export function Intro() {
  const [phase, setPhase] = useState<"hidden" | "play" | "exit">("hidden");
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(
    (markPlayed = true) => {
      clearTimers();
      if (markPlayed) {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* storage unavailable */
        }
      }
      setPhase("hidden");
    },
    [clearTimers],
  );

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      /* continue */
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish(true);
      return;
    }

    setPhase("play");
    timers.current.push(
      window.setTimeout(() => setPhase("exit"), EXIT_AT_MS),
      window.setTimeout(() => finish(true), DONE_AT_MS),
    );

    return clearTimers;
  }, [clearTimers, finish]);

  useEffect(() => {
    if (phase === "hidden") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish, phase]);

  if (phase === "hidden") return null;

  return (
    <div
      aria-label={`${BRAND.legalName} introduction`}
      className={`fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[oklch(0.085_0.015_162)] ${
        phase === "exit" ? "pointer-events-none" : ""
      }`}
      style={{
        willChange: "transform, opacity",
        animation:
          phase === "exit" ? "intro-curtain-up 500ms var(--ease-royal) forwards" : undefined,
      }}
    >
      {/* Subtle static ambient radial behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,oklch(0.71_0.175_153/12%),transparent_55%)]"
      />

      {/* Beat 1: Whisper-thin champagne-gold 1px corner brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative flex flex-col items-center px-8 py-10 sm:px-14 sm:py-12"
        style={{ animation: "intro-bracket-in 520ms var(--ease-royal) both" }}
      >
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[var(--gold)]/70" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-[var(--gold)]/70" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[var(--gold)]/70" />
        <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-[var(--gold)]/70" />

        {/* Beat 2: Official emblem + single diagonal sheen sweep */}
        <div
          className="relative overflow-hidden"
          style={{ animation: "intro-logo-settle 650ms var(--ease-royal) 140ms both" }}
        >
          <img
            src={logoMark}
            alt=""
            aria-hidden="true"
            width={200}
            height={93}
            className="h-auto w-[min(48vw,200px)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            style={{ animation: "intro-sheen-sweep 850ms var(--ease-royal) 520ms both" }}
          />
        </div>

        {/* Beat 3: Wordmark & tagline (<p>, never <h1>) */}
        <p
          className="font-display mt-6 text-center text-lg font-bold tracking-[0.2em] text-foreground uppercase sm:text-xl"
          style={{ animation: "intro-wordmark-in 560ms var(--ease-royal) 480ms both" }}
        >
          {BRAND.name}
        </p>
        <p
          className="mt-2 text-center text-xs font-semibold tracking-[0.24em] text-[var(--gold)] uppercase"
          style={{ animation: "intro-wordmark-in 560ms var(--ease-royal) 640ms both" }}
        >
          {BRAND.tagline}
        </p>
      </div>

      {/* Bottom progress hairline above safe-area-inset-bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 flex justify-center px-8"
        style={{ bottom: "calc(1.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="h-[1.5px] w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[var(--gold)] to-primary"
            style={{
              animation: `intro-progress-bar ${EXIT_AT_MS}ms var(--ease-royal) both`,
            }}
          />
        </div>
      </div>

      {/* Thumb-friendly Skip button */}
      <button
        type="button"
        onClick={() => finish(true)}
        aria-label="Skip brand introduction"
        className="absolute right-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border/80 bg-card/80 px-4 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:border-primary/50 hover:text-foreground active:scale-[0.985] sm:right-8"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        Skip
      </button>
    </div>
  );
}
