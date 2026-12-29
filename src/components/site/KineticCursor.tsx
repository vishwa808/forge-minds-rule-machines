import { useEffect, useRef, useState } from "react";

import { getGpuMotionConfig, getGpuTier, subscribeGpuTier } from "@/lib/device-tier";
import { clampDt, dampFactor } from "@/lib/use-motion";

/**
 * Precision emerald cursor reticle badge.
 * Mounts strictly on ultra tier + desktop fine-pointer devices.
 * Never hides the native OS cursor (pointer-events: none).
 */
export function KineticCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches === true;
    const check = () => {
      setEnabled(fine && getGpuMotionConfig(getGpuTier()).enableCursorReticle);
    };
    check();
    return subscribeGpuTier(check);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let lastTime = performance.now();
    let rafId = 0;
    let idleTimer = 0;
    let active = false;

    const tick = (now: number) => {
      rafId = 0;
      const dt = clampDt(now, lastTime);
      lastTime = now;
      const k = dampFactor(16, dt);
      const dx = tx - x;
      const dy = ty - y;
      x += dx * k;
      y += dy * k;

      const speed = Math.min(Math.hypot(dx, dy) / 36, 0.24);
      const sx = 1 + speed;
      const sy = Math.max(0.84, 1 - speed * 0.55);
      ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      ring.style.opacity = active ? "1" : "0";

      if (Math.hypot(dx, dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      active = true;
      const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      const nextLabel = target?.getAttribute("data-cursor") ?? "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      schedule();

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        active = false;
        ring.style.opacity = "0";
        ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(0.65)`;
      }, 1400);
    };

    const onLeave = () => {
      active = false;
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full border border-primary/65 bg-primary/10 text-primary opacity-0 transition-[width,height,opacity] duration-200 ${
        label ? "h-8 min-w-16 px-2.5 text-[10px] font-bold tracking-[0.14em]" : "h-6 w-6"
      }`}
    >
      {label ? <span className="font-display uppercase">{label}</span> : null}
    </div>
  );
}
