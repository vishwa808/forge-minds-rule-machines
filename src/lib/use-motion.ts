import { useEffect, useRef, useState, type RefObject } from "react";

import {
  getGpuMotionConfig,
  getGpuTier,
  gpuToPerfTier,
  subscribeGpuTier,
  type GpuMotionConfig,
  type GpuTier,
  type PerfTier,
} from "./device-tier";

/** Refresh-rate independent exponential smoothing factor (identical feel across 60/90/120/144Hz). */
export function dampFactor(lambda: number, dtSec: number): number {
  return 1 - Math.exp(-lambda * Math.min(Math.max(dtSec, 0), 0.05));
}

export function clampDt(now: number, last: number): number {
  return Math.min(Math.max((now - last) / 1000, 0), 0.05);
}

/** SSR-safe reactive GPU tier and motion config hook. */
export function useGpuTier(): { tier: GpuTier; config: GpuMotionConfig } {
  const [tier, setTier] = useState<GpuTier>("balanced");

  useEffect(() => {
    const sync = () => setTier(getGpuTier());
    sync();
    const unsub = subscribeGpuTier(setTier);
    window.addEventListener("a2-perf-change", sync);
    return () => {
      unsub();
      window.removeEventListener("a2-perf-change", sync);
    };
  }, []);

  return { tier, config: getGpuMotionConfig(tier) };
}

/** Reactive PerfTier hook ("high" | "balanced" | "lite") synced with dataset.perf. */
export function usePerfTier(): PerfTier {
  const { tier } = useGpuTier();
  return gpuToPerfTier(tier);
}

/** Shared cursor-origin radial bloom (--bx/--by) + click shockwave handlers for buttons and <Link> CTAs. */
export function updateKineticOrigin(e: React.PointerEvent<HTMLElement>): void {
  if (typeof window === "undefined" || !getGpuMotionConfig(getGpuTier()).enableLiquidBloom) {
    return;
  }
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--bx", `${(e.clientX - rect.left).toFixed(1)}px`);
  e.currentTarget.style.setProperty("--by", `${(e.clientY - rect.top).toFixed(1)}px`);
}

export function spawnKineticShockwave(e: React.PointerEvent<HTMLElement>): void {
  if (typeof window === "undefined" || !getGpuMotionConfig(getGpuTier()).enableLiquidBloom) {
    return;
  }
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const wave = document.createElement("span");
  wave.className = "btn-shockwave";
  wave.setAttribute("aria-hidden", "true");
  wave.style.setProperty("--sx", `${(e.clientX - rect.left).toFixed(1)}px`);
  wave.style.setProperty("--sy", `${(e.clientY - rect.top).toFixed(1)}px`);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
  el.appendChild(wave);
}

/** Subtle damped magnetic pull toward pointer on ultra + fine-pointer desktops. */
export function useMagnetic<T extends HTMLElement>(
  strength = 5,
): {
  ref: RefObject<T | null>;
  onPointerMove: (e: React.PointerEvent<T>) => void;
  onPointerLeave: () => void;
} {
  const ref = useRef<T | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const update = (tier: GpuTier) => {
      enabledRef.current = getGpuMotionConfig(tier).enableMagnetic;
    };
    update(getGpuTier());
    return subscribeGpuTier(update);
  }, []);

  const onPointerMove = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || !enabledRef.current || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
    el.style.willChange = "transform";
    el.style.transform = `translate3d(${(relX * strength).toFixed(2)}px, ${(relY * strength).toFixed(2)}px, 0)`;
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.willChange = "auto";
  };

  return { ref, onPointerMove, onPointerLeave };
}

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·";

/**
 * Decodes eyebrow text via crisp glyph scramble on ultra tier (~320ms technical cadence).
 * Always renders exact final text in SSR, DOM aria-label, tests, and lite/balanced tiers.
 */
export function useCipherReveal(text: string, durationMs = 320): string {
  const [display, setDisplay] = useState(text);
  const { config } = useGpuTier();

  useEffect(() => {
    if (typeof window === "undefined" || !config.enableCipher) {
      setDisplay(text);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const lockedCount = Math.floor(progress * text.length);
      let out = "";
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i] ?? "";
        if (i < lockedCount || ch === " " || ch === "·") {
          out += ch;
        } else {
          out += CIPHER_CHARS[(i * 7 + Math.floor(now / 32)) % CIPHER_CHARS.length] ?? ch;
        }
      }
      setDisplay(out);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      setDisplay(text);
    };
  }, [config.enableCipher, durationMs, text]);

  return display;
}

/** Restrained 3D micro-tilt (±3.5deg) + hairline specular border coordinates on ultra + fine-pointer devices. */
export function useTilt3D<T extends HTMLElement>(maxDeg = 3.5) {
  const ref = useRef<T | null>(null);
  const enabledRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const update = (tier: GpuTier) => {
      enabledRef.current = getGpuMotionConfig(tier).enableTilt3D;
    };
    update(getGpuTier());
    return subscribeGpuTier(update);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onPointerMove = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || !enabledRef.current || e.pointerType === "touch") return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      const nx = (clientX - rect.left) / (rect.width || 1) - 0.5;
      const ny = (clientY - rect.top) / (rect.height || 1) - 0.5;
      el.style.willChange = "transform";
      el.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
      el.style.transform = `perspective(960px) rotateX(${(-ny * maxDeg * 2).toFixed(2)}deg) rotateY(${(nx * maxDeg * 2).toFixed(2)}deg) translate3d(0,-2px,0)`;
    });
  };

  const onPointerLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.willChange = "auto";
  };

  return { ref, onPointerMove, onPointerLeave };
}

/** Smooth click-drag horizontal scroll rail for filter chip rows (ignores clicks when drag delta > 6px). */
export function useDragRail<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const state = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || e.button !== 0) return;
    state.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || !state.current.active) return;
    const dx = e.clientX - state.current.startX;
    if (Math.abs(dx) > 6) state.current.moved = true;
    el.scrollLeft = state.current.startScroll - dx;
  };

  const end = () => {
    state.current.active = false;
  };

  const wasDragged = () => {
    const dragged = state.current.moved;
    state.current.moved = false;
    return dragged;
  };

  return {
    ref,
    wasDragged,
    onPointerDown,
    onPointerMove,
    onPointerUp: end,
    onPointerLeave: end,
    onPointerCancel: end,
  };
}

/**
 * Passive scroll-linked micro-depth (±maxPx capped) on ultra tier while element is in viewport.
 * Never attaches to Navbar or BrandLogo ancestors.
 */
export function useScrollDepth<T extends HTMLElement>(maxPx = 10): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const { tier, config } = useGpuTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (!config.enableScrollShear) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!getGpuMotionConfig(getGpuTier()).enableScrollShear) {
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 || 1);
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      const offset = (-clamped * maxPx).toFixed(2);
      const scale = (1 - Math.abs(clamped) * 0.012).toFixed(4);
      el.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      el.style.transform = "";
    };
  }, [maxPx, tier, config.enableScrollShear]);

  return ref;
}

/** Passive scroll velocity tracker returning clamped degrees (-1.2 to +1.2) on ultra tier. */
export function useScrollVelocity(maxDeg = 1.2): number {
  const [skew, setSkew] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!getGpuMotionConfig(getGpuTier()).enableScrollShear) return;

    let lastY = window.scrollY;
    let lastT = performance.now();
    let timer = 0;

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastT, 16);
      const dy = window.scrollY - lastY;
      const v = dy / dt;
      const next = Math.max(-maxDeg, Math.min(maxDeg, v * 0.6));
      setSkew(Number(next.toFixed(2)));
      lastY = window.scrollY;
      lastT = now;

      window.clearTimeout(timer);
      timer = window.setTimeout(() => setSkew(0), 120);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [maxDeg]);

  return skew;
}
