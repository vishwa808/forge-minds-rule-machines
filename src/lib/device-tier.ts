export type PerfTier = "high" | "balanced" | "lite";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
};

const SLOW_CONNECTION_TYPES = new Set(["slow-2g", "2g", "3g"]);

/**
 * Pure, one-time device capability classification.
 * Zero rAF benchmark loops, zero polling, safe on SSR and Safari/Firefox.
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

export function getPerfTier(): PerfTier {
  if (typeof document === "undefined") return "balanced";
  const current = document.documentElement.dataset["perf"];
  if (current === "high" || current === "balanced" || current === "lite") {
    return current;
  }
  return detectPerfTier();
}

/**
 * Sets document.documentElement.dataset["perf"] once on client hydration and
 * updates only if the user toggles OS prefers-reduced-motion.
 */
export function initPerfTier(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  const apply = () => {
    document.documentElement.dataset["perf"] = detectPerfTier();
  };

  apply();

  const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  if (!media) return () => {};

  const onChange = () => apply();
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
