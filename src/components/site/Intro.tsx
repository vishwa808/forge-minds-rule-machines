import { useCallback, useEffect, useRef, useState } from "react";

import { THEME_STORAGE_KEY, type ThemeMode } from "@/lib/theme";
import { BRAND } from "./site-links";

const SESSION_KEY = "asi-intro-seen";
const FADE_DURATION_MS = 500;
const STARTUP_TIMEOUT_MS = 4000;
const STALL_TIMEOUT_MS = 2500;
const FALLBACK_TIMEOUT_MS = 6500;

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
};

const VERY_SLOW_CONNECTION_TYPES = new Set(["slow-2g", "2g"]);

export function shouldSkipIntroVideo(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }

  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true) {
    return true;
  }

  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData === true) {
    return true;
  }

  const effectiveType = nav.connection?.effectiveType;
  if (typeof effectiveType === "string" && VERY_SLOW_CONNECTION_TYPES.has(effectiveType)) {
    return true;
  }

  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return true;
  }

  return false;
}

export function detectInitialTheme(): ThemeMode {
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

function releaseVideoDecoder(video: HTMLVideoElement | null) {
  if (!video) return;
  try {
    video.pause();
    video.removeAttribute("src");
    if (typeof video.load === "function") {
      video.load();
    }
  } catch {
    /* ignore cleanup errors in restricted environments */
  }
}

/**
 * Adaptive, GPU-composited fullscreen video intro splash.
 * - Renders null during SSR and before client check so page HTML is never hidden.
 * - Skips MP4 download/decode only on reduced-motion, saveData, slow-2g/2g, or <=2 GB RAM.
 * - Loads ONLY the single video matching the initial active theme.
 * - Includes 4s startup bailout, 2.5s stall bailout, 6.5s max safety timeout,
 *   visibilitychange dismiss, Escape/Skip Intro, and decoder cleanup on unmount.
 */
export function Intro() {
  const [phase, setPhase] = useState<"hidden" | "play" | "exit">("hidden");
  const [introTheme, setIntroTheme] = useState<ThemeMode>("light");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitingRef = useRef(false);
  const hasStartedRef = useRef(false);
  const startupTimerRef = useRef<number | null>(null);
  const stallTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    if (startupTimerRef.current !== null) {
      window.clearTimeout(startupTimerRef.current);
      startupTimerRef.current = null;
    }
    clearStallTimer();
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, [clearStallTimer]);

  const dismiss = useCallback(
    (immediate = false) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      markIntroSeen();
      clearAllTimers();

      if (immediate) {
        releaseVideoDecoder(videoRef.current);
        setPhase("hidden");
        return;
      }

      setPhase("exit");
      fadeTimerRef.current = window.setTimeout(() => {
        releaseVideoDecoder(videoRef.current);
        setPhase("hidden");
      }, FADE_DURATION_MS);
    },
    [clearAllTimers],
  );

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      /* continue */
    }

    if (shouldSkipIntroVideo()) {
      return;
    }

    setIntroTheme(detectInitialTheme());
    markIntroSeen();
    setPhase("play");

    startupTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (!hasStartedRef.current && (!video || video.currentTime === 0)) {
        dismiss(false);
      }
    }, STARTUP_TIMEOUT_MS);

    fallbackTimerRef.current = window.setTimeout(() => {
      dismiss(false);
    }, FALLBACK_TIMEOUT_MS);

    return () => {
      clearAllTimers();
      releaseVideoDecoder(videoRef.current);
    };
  }, [clearAllTimers, dismiss]);

  useEffect(() => {
    if (phase !== "play") return;

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const playPromise = video.play?.();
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

    const onVisibilityChange = () => {
      if (document.hidden) {
        dismiss(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [dismiss, phase]);

  const handlePlaying = () => {
    hasStartedRef.current = true;
    if (startupTimerRef.current !== null) {
      window.clearTimeout(startupTimerRef.current);
      startupTimerRef.current = null;
    }
    clearStallTimer();
  };

  const handleStallOrWaiting = () => {
    if (!hasStartedRef.current || exitingRef.current || stallTimerRef.current !== null) return;
    stallTimerRef.current = window.setTimeout(() => {
      dismiss(false);
    }, STALL_TIMEOUT_MS);
  };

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
      style={{
        contain: "strict",
        overscrollBehavior: "contain",
        transform: "translate3d(0, 0, 0)",
        backfaceVisibility: "hidden",
        willChange: "opacity, transform",
      }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        onPlaying={handlePlaying}
        onTimeUpdate={clearStallTimer}
        onWaiting={handleStallOrWaiting}
        onStalled={handleStallOrWaiting}
        onEnded={() => dismiss(false)}
        onError={() => dismiss(true)}
        className="h-full max-h-[100dvh] w-full max-w-full object-contain"
      />

      <button
        type="button"
        onClick={() => dismiss(false)}
        aria-label="Skip intro video"
        className={`fixed right-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-4 text-xs font-semibold tracking-[0.16em] uppercase transition-colors active:scale-[0.98] sm:right-8 ${
          isDark
            ? "border-[#E6EEEA]/20 bg-[#060B09]/92 text-[#F4F6F5] hover:border-[#34D399]/60 hover:text-[#34D399]"
            : "border-[#0B1A14]/15 bg-white/95 text-[#101A16] hover:border-[#065F46]/50 hover:text-[#065F46]"
        }`}
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        Skip Intro
      </button>
    </div>
  );
}
