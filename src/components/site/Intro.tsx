import { useCallback, useEffect, useRef, useState } from "react";

import { getPerfTier } from "@/lib/device-tier";
import { THEME_STORAGE_KEY, type ThemeMode } from "@/lib/theme";
import { BRAND } from "./site-links";

const SESSION_KEY = "asi-intro-seen";
const FADE_DURATION_MS = 500;
const LANDSCAPE_STARTUP_TIMEOUT_MS = 4000;
const PORTRAIT_STARTUP_TIMEOUT_MS = 5000;
const STALL_TIMEOUT_MS = 2500;
const FALLBACK_TIMEOUT_MS = 7500;

export type IntroOrientation = "landscape" | "portrait";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
};

const VERY_SLOW_CONNECTION_TYPES = new Set(["slow-2g", "2g"]);

function isIntroDebugMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("intro") === "1";
  } catch {
    return false;
  }
}

export function getIntroSkipReason(): string | null {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "ssr";
  }

  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true) {
    return "prefers-reduced-motion";
  }

  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData === true) {
    return "save-data";
  }

  const effectiveType = nav.connection?.effectiveType;
  if (typeof effectiveType === "string" && VERY_SLOW_CONNECTION_TYPES.has(effectiveType)) {
    return `slow-network:${effectiveType}`;
  }

  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return `low-memory:${nav.deviceMemory}gb`;
  }

  return null;
}

export function shouldSkipIntroVideo(): boolean {
  return getIntroSkipReason() !== null;
}

export function detectInitialThemeWithSource(): { theme: ThemeMode; source: string } {
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      return { theme: "dark", source: "dom-class" };
    }
    if (root.dataset["theme"] === "dark") {
      return { theme: "dark", source: "dom-data-theme" };
    }
    if (root.dataset["theme"] === "light") {
      return { theme: "light", source: "dom-data-theme" };
    }
  }
  if (typeof window !== "undefined") {
    try {
      const a2Saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (a2Saved === "dark" || a2Saved === "light") {
        return { theme: a2Saved, source: `localStorage:${THEME_STORAGE_KEY}` };
      }
      const legacySaved = window.localStorage.getItem("theme");
      if (legacySaved === "dark" || legacySaved === "light") {
        return { theme: legacySaved, source: "localStorage:theme" };
      }
    } catch {
      /* storage unavailable */
    }
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return { theme: "dark", source: "matchMedia" };
    }
  }
  return { theme: "light", source: "default" };
}

export function detectInitialTheme(): ThemeMode {
  return detectInitialThemeWithSource().theme;
}

export function detectInitialOrientation(): IntroOrientation {
  if (typeof window === "undefined") return "landscape";
  if (window.matchMedia?.("(orientation: portrait)").matches === true) {
    return "portrait";
  }
  if (window.innerHeight > window.innerWidth) {
    return "portrait";
  }
  return "landscape";
}

function getIntroSources(theme: ThemeMode, orientation: IntroOrientation) {
  if (orientation === "portrait") {
    return theme === "dark"
      ? [{ src: "/videos/intro-dark-mobile.mp4", type: "video/mp4" }]
      : [{ src: "/videos/intro-light-mobile.mp4?v=2", type: "video/mp4" }];
  }
  return theme === "dark"
    ? [
        { src: "/videos/intro-dark.webm", type: "video/webm" },
        { src: "/videos/intro-dark.mp4", type: "video/mp4" },
      ]
    : [
        { src: "/videos/intro-light.webm", type: "video/webm" },
        { src: "/videos/intro-light.mp4", type: "video/mp4" },
      ];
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
    for (const source of Array.from(video.querySelectorAll("source"))) {
      source.removeAttribute("src");
    }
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
 * - Locks both initial theme and orientation once on mount, mounting ONLY the
 *   matching WebM/MP4 sources (landscape 16:9 WebM+MP4 or portrait 9:16 mobile MP4).
 * - Uses pure-CSS aspect-ratio auto-fit (.intro-overlay / .intro-video) and `h-dvh w-full`.
 * - Marks `sessionStorage["asi-intro-seen"]` only when playback starts or on dismiss.
 * - Supports `?intro=1` to force playback for manual testing with `console.info` diagnostics.
 */
export function Intro() {
  const [phase, setPhase] = useState<"hidden" | "play" | "exit">("hidden");
  const [introTheme, setIntroTheme] = useState<ThemeMode | null>(null);
  const [introOrientation, setIntroOrientation] = useState<IntroOrientation>("landscape");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitingRef = useRef(false);
  const hasStartedRef = useRef(false);
  const debugRef = useRef(false);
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
    (immediate = false, reason = "dismiss") => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      markIntroSeen();
      clearAllTimers();

      if (debugRef.current) {
        console.info("[Intro]", {
          event: "dismiss",
          reason,
          immediate,
          readyState: videoRef.current?.readyState ?? null,
        });
      }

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
    exitingRef.current = false;
    hasStartedRef.current = false;
    const debug = isIntroDebugMode();
    debugRef.current = debug;

    const perf = getPerfTier();
    const { theme: resolvedTheme, source: themeSource } = detectInitialThemeWithSource();
    const resolvedOrientation = detectInitialOrientation();
    const chosenSources = getIntroSources(resolvedTheme, resolvedOrientation);

    if (!debug) {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      } catch {
        /* continue */
      }

      const skipReason = getIntroSkipReason();
      if (skipReason) {
        return;
      }
    }

    if (debug) {
      const nav = navigator as NavigatorWithHints;
      const reducedMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
      const viewportRatio = Number(
        (window.innerWidth / Math.max(1, window.innerHeight)).toFixed(3),
      );
      console.info("[Intro]", {
        event: "mounted",
        themeSource,
        theme: resolvedTheme,
        orientation: resolvedOrientation,
        viewportRatio,
        sources: chosenSources.map((s) => s.src),
        reducedMotion,
        perf,
        conn: nav.connection
          ? { saveData: nav.connection.saveData, effectiveType: nav.connection.effectiveType }
          : null,
        deviceMemory: nav.deviceMemory ?? null,
      });
    }

    setIntroTheme(resolvedTheme);
    setIntroOrientation(resolvedOrientation);
    setPhase("play");

    const startupMs =
      resolvedOrientation === "portrait"
        ? PORTRAIT_STARTUP_TIMEOUT_MS
        : LANDSCAPE_STARTUP_TIMEOUT_MS;

    startupTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (!hasStartedRef.current && (!video || video.currentTime === 0)) {
        dismiss(false, "startup-timeout");
      }
    }, startupMs);

    fallbackTimerRef.current = window.setTimeout(() => {
      dismiss(false, "fallback-timeout");
    }, FALLBACK_TIMEOUT_MS);

    return () => {
      clearAllTimers();
      releaseVideoDecoder(videoRef.current);
    };
  }, [clearAllTimers, dismiss]);

  useEffect(() => {
    if (phase !== "play") return;

    let cancelled = false;
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      if (typeof video.load === "function") {
        video.load();
      }
      const playPromise = video.play?.();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(
          () => {
            if (!cancelled && debugRef.current) {
              console.info("[Intro]", {
                event: "play-resolved",
                currentSrc: video.currentSrc || null,
                readyState: video.readyState,
              });
            }
          },
          (err: unknown) => {
            if (cancelled) return;
            const name = err instanceof Error ? err.name : "unknown";
            if (name === "AbortError") return;
            if (debugRef.current) {
              console.info("[Intro]", {
                event: "play-rejected",
                error: name,
                readyState: video.readyState,
              });
            }
            dismiss(true, `play-rejected:${name}`);
          },
        );
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss(false, "escape-key");
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        dismiss(true, "tab-hidden");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [dismiss, phase]);

  const handlePlaying = () => {
    hasStartedRef.current = true;
    markIntroSeen();
    if (startupTimerRef.current !== null) {
      window.clearTimeout(startupTimerRef.current);
      startupTimerRef.current = null;
    }
    clearStallTimer();
    if (debugRef.current) {
      console.info("[Intro]", {
        event: "playing",
        currentSrc: videoRef.current?.currentSrc || null,
        readyState: videoRef.current?.readyState ?? null,
      });
    }
  };

  const handleStallOrWaiting = () => {
    if (!hasStartedRef.current || exitingRef.current || stallTimerRef.current !== null) return;
    stallTimerRef.current = window.setTimeout(() => {
      dismiss(false, "stall-timeout");
    }, STALL_TIMEOUT_MS);
  };

  if (phase === "hidden" || introTheme === null) return null;

  const isDark = introTheme === "dark";
  const sources = getIntroSources(introTheme, introOrientation);

  return (
    <div
      role="region"
      aria-label={`${BRAND.legalName} introduction`}
      data-intro-theme={introTheme}
      data-intro-orientation={introOrientation}
      className={`intro-overlay transition-opacity duration-500 ${
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        data-intro-orientation={introOrientation}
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
        onEnded={() => dismiss(false, "ended")}
        onError={() => dismiss(true, "video-error")}
        className="intro-video"
      >
        {sources.map((source, idx) => (
          <source
            key={source.src}
            src={source.src}
            type={source.type}
            onError={idx === sources.length - 1 ? () => dismiss(true, "source-error") : undefined}
          />
        ))}
      </video>

      <button
        type="button"
        onClick={() => dismiss(false, "skip-button")}
        aria-label="Skip intro video"
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border px-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors active:scale-[0.98] sm:right-6 ${
          isDark
            ? "border-[#E6EEEA]/20 bg-[#060B09]/92 text-[#F4F6F5] hover:border-[#34D399]/60 hover:text-[#34D399]"
            : "border-[#0B1A14]/15 bg-white/95 text-[#101A16] hover:border-[#065F46]/50 hover:text-[#065F46]"
        }`}
      >
        Skip Intro
      </button>
    </div>
  );
}
