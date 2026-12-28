export type PerfTier = "high" | "balanced" | "lite";
export type GpuTier = "lite" | "balanced" | "ultra";

export interface GpuMotionConfig {
  tier: GpuTier;
  canvasDprCap: number;
  canvasNodeSpacing: number;
  canvasMaxNodes: number;
  enableCursorReticle: boolean;
  enableMagnetic: boolean;
  enableTilt3D: boolean;
  enableScrollShear: boolean;
  enableCipher: boolean;
  enableOdometer: boolean;
  enableLiquidBloom: boolean;
  enableOrbitColorShift: boolean;
  targetFrameMs: number;
}

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
};

const SLOW_CONNECTION_TYPES = new Set(["slow-2g", "2g", "3g"]);
const SESSION_TIER_KEY = "a2-gpu-tier-override";

const GPU_CONFIGS: Record<GpuTier, GpuMotionConfig> = {
  lite: {
    tier: "lite",
    canvasDprCap: 1,
    canvasNodeSpacing: 160,
    canvasMaxNodes: 0,
    enableCursorReticle: false,
    enableMagnetic: false,
    enableTilt3D: false,
    enableScrollShear: false,
    enableCipher: false,
    enableOdometer: false,
    enableLiquidBloom: false,
    enableOrbitColorShift: false,
    targetFrameMs: 33,
  },
  balanced: {
    tier: "balanced",
    canvasDprCap: 1.25,
    canvasNodeSpacing: 120,
    canvasMaxNodes: 56,
    enableCursorReticle: false,
    enableMagnetic: false,
    enableTilt3D: false,
    enableScrollShear: false,
    enableCipher: false,
    enableOdometer: false,
    enableLiquidBloom: true,
    enableOrbitColorShift: true,
    targetFrameMs: 16.7,
  },
  ultra: {
    tier: "ultra",
    canvasDprCap: 2,
    canvasNodeSpacing: 92,
    canvasMaxNodes: 110,
    enableCursorReticle: true,
    enableMagnetic: true,
    enableTilt3D: true,
    enableScrollShear: true,
    enableCipher: true,
    enableOdometer: true,
    enableLiquidBloom: true,
    enableOrbitColorShift: true,
    targetFrameMs: 16.7,
  },
};

export function perfToGpuTier(tier: PerfTier): GpuTier {
  if (tier === "high") return "ultra";
  return tier;
}

export function gpuToPerfTier(tier: GpuTier): PerfTier {
  if (tier === "ultra") return "high";
  return tier;
}

/**
 * Pure, one-time device capability classification.
 * Zero rAF benchmark loops, zero WebGL context creation, zero WEBGL_debug_renderer_info.
 * Safe on SSR, Safari/iOS, and Firefox (when deviceMemory / connection are absent).
 */
export function detectPerfTier(env?: {
  reducedMotion?: boolean;
  finePointer?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  saveData?: boolean;
  effectiveType?: string;
}): PerfTier {
  const isBrowser = typeof window !== "undefined" && typeof navigator !== "undefined";

  const reducedMotion =
    env?.reducedMotion ??
    (isBrowser && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true);

  const nav = isBrowser ? (navigator as NavigatorWithHints) : undefined;
  const saveData = env?.saveData ?? nav?.connection?.saveData === true;
  const effectiveType = env?.effectiveType ?? nav?.connection?.effectiveType;
  const deviceMemory = env?.deviceMemory ?? nav?.deviceMemory;
  const hardwareConcurrency = env?.hardwareConcurrency ?? nav?.hardwareConcurrency;

  if (
    reducedMotion ||
    saveData ||
    (typeof effectiveType === "string" && SLOW_CONNECTION_TYPES.has(effectiveType)) ||
    (typeof deviceMemory === "number" && deviceMemory <= 2) ||
    (typeof deviceMemory === "number" &&
      deviceMemory <= 4 &&
      typeof hardwareConcurrency === "number" &&
      hardwareConcurrency <= 4)
  ) {
    return "lite";
  }

  const finePointer =
    env?.finePointer ??
    (isBrowser && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches === true);

  const highSpecs =
    typeof deviceMemory === "number" &&
    deviceMemory >= 6 &&
    typeof hardwareConcurrency === "number" &&
    hardwareConcurrency >= 6;

  if (finePointer || highSpecs) {
    return "high";
  }

  return "balanced";
}

export function getGpuMotionConfig(tier: GpuTier): GpuMotionConfig {
  return GPU_CONFIGS[tier];
}

// ---------- Runtime Tier Listeners & Frame-Budget Auto-Downgrade Governor ----------

const tierListeners = new Set<(tier: GpuTier) => void>();
let runtimeOverride: GpuTier | null = null;
let frameSum = 0;
let frameCount = 0;
const SLOW_FRAME_AVG_MS = 30;
const SLOW_FRAME_WINDOW = 50;
const MAX_VALID_FRAME_MS = 100;

function readSessionOverride(): GpuTier | null {
  if (runtimeOverride) return runtimeOverride;
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_TIER_KEY);
    if (raw === "lite" || raw === "balanced" || raw === "ultra") {
      runtimeOverride = raw;
      return raw;
    }
  } catch {
    /* sessionStorage unavailable */
  }
  return null;
}

function writeSessionOverride(tier: GpuTier): void {
  runtimeOverride = tier;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(SESSION_TIER_KEY, tier);
    } catch {
      /* sessionStorage unavailable */
    }
  }
  if (typeof document !== "undefined") {
    document.documentElement.dataset["perf"] = gpuToPerfTier(tier);
  }
  for (const listener of tierListeners) {
    listener(tier);
  }
}

export function getPerfTier(): PerfTier {
  if (typeof document === "undefined") return "balanced";
  const override = readSessionOverride();
  if (override) return gpuToPerfTier(override);
  const current = document.documentElement.dataset["perf"];
  if (current === "high" || current === "balanced" || current === "lite") {
    return current;
  }
  if (current === "ultra") return "high";
  return detectPerfTier();
}

export function getGpuTier(): GpuTier {
  const override = readSessionOverride();
  if (override) return override;
  return perfToGpuTier(getPerfTier());
}

export function subscribeGpuTier(listener: (tier: GpuTier) => void): () => void {
  tierListeners.add(listener);
  return () => {
    tierListeners.delete(listener);
  };
}

/**
 * Feeds a single active animation frame delta (ms) to the auto-downgrade governor.
 * Ignores spikes > 100ms (background tab switches) so they never cause false downgrades.
 */
export function reportFrameDelta(deltaMs: number): GpuTier {
  const current = getGpuTier();
  if (current === "lite" || deltaMs <= 0 || deltaMs > MAX_VALID_FRAME_MS) {
    return current;
  }

  frameSum += deltaMs;
  frameCount += 1;

  if (frameCount >= SLOW_FRAME_WINDOW) {
    const avg = frameSum / frameCount;
    frameSum = 0;
    frameCount = 0;
    if (avg > SLOW_FRAME_AVG_MS) {
      const next: GpuTier = current === "ultra" ? "balanced" : "lite";
      writeSessionOverride(next);
      return next;
    }
  }

  return current;
}

export function resetGpuTierGovernor(): void {
  runtimeOverride = null;
  frameSum = 0;
  frameCount = 0;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(SESSION_TIER_KEY);
    } catch {
      /* ignore */
    }
  }
}

/**
 * Sets document.documentElement.dataset["perf"] and dataset["pointer"] once on
 * client hydration and updates if OS prefers-reduced-motion changes.
 */
export function initPerfTier(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  const apply = () => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches === true;
    document.documentElement.dataset["pointer"] = fine ? "fine" : "coarse";

    const override = readSessionOverride();
    const nextPerf = override ? gpuToPerfTier(override) : detectPerfTier();
    document.documentElement.dataset["perf"] = nextPerf;

    const nextGpu = perfToGpuTier(nextPerf);
    for (const listener of tierListeners) {
      listener(nextGpu);
    }
  };

  apply();

  const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  if (!media) return () => {};

  const onChange = () => {
    runtimeOverride = null;
    apply();
  };
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
