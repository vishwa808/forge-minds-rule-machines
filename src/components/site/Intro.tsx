import { useCallback, useEffect, useRef, useState } from "react";

import { THEME_STORAGE_KEY, type ThemeMode } from "@/lib/theme";
import { BRAND } from "./site-links";

const SESSION_KEY = "asi-intro-seen";
const FADE_DURATION_MS = 500;
const FALLBACK_TIMEOUT_MS = 6500;

function detectInitialTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    if (root.classList.contains("dark") || root.dataset["theme"] === "dark") {
      return "dark";
    }
    if (root.dataset["theme"] === "light") {
      return "light";
    }
  }
  if (typeof window !== "undefined") {
    try {
      const saved =
        window.localStorage.getItem(THEME_STORAGE_KEY) ?? window.localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      /* storage unavailable */
    }
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  }
  return "light";
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

/**
 * Theme-aware fullscreen video intro splash.
 * - Renders null during SSR and before client check so page HTML is never hidden.
 * - Loads ONLY the single video matching the initial active theme.
 * - Plays once per browser session (sessionStorage `asi-intro-seen`), honors
 *   `prefers-reduced-motion`, supports `Escape` & `Skip Intro`, and fades out cleanly.
 */
export function Intro() {
  const [phase, setPhase] = useState<"hidden" | "play" | "exit">("hidden");
  const [introTheme, setIntroTheme] = useState<ThemeMode>("light");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitingRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(
    (immediate = false) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      markIntroSeen();
      clearTimers();

      if (immediate) {
        setPhase("hidden");
        return;
      }

      setPhase("exit");
      fadeTimerRef.current = window.setTimeout(() => {
        setPhase("hidden");
      }, FADE_DURATION_MS);
    },
    [clearTimers],
  );

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      /* continue */
    }

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      markIntroSeen();
      return;
    }

    setIntroTheme(detectInitialTheme());
    setPhase("play");

    fallbackTimerRef.current = window.setTimeout(() => {
      dismiss(false);
    }, FALLBACK_TIMEOUT_MS);

    return clearTimers;
  }, [clearTimers, dismiss]);

  useEffect(() => {
    if (phase !== "play") return;

    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          dismiss(true);
        });
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismiss, phase]);

  if (phase === "hidden") return null;

  const isDark = introTheme === "dark";
  const videoSrc = isDark ? "/videos/intro-dark.mp4" : "/videos/intro-light.mp4";

  return (
    <div
      role="region"
      aria-label={`${BRAND.legalName} introduction`}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        isDark ? "bg-[#0B1F17]" : "bg-[#F7F8F7]"
      } ${phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => dismiss(false)}
        onError={() => dismiss(true)}
        className="h-full w-full max-h-[100dvh] max-w-full object-contain"
      />

      <button
        type="button"
        onClick={() => dismiss(false)}
        aria-label="Skip intro video"
        className={`fixed right-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-4 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur-sm transition-colors active:scale-[0.98] sm:right-8 ${
          isDark
            ? "border-[#E6EEEA]/20 bg-[#060B09]/80 text-[#F4F6F5] hover:border-[#34D399]/60 hover:text-[#34D399]"
            : "border-[#0B1A14]/15 bg-white/85 text-[#101A16] hover:border-[#065F46]/50 hover:text-[#065F46]"
        }`}
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        Skip Intro
      </button>
    </div>
  );
}
