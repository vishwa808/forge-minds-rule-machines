import { useEffect, useRef } from "react";

import {
  getGpuMotionConfig,
  getGpuTier,
  reportFrameDelta,
  subscribeGpuTier,
} from "@/lib/device-tier";
import { clampDt, dampFactor } from "@/lib/use-motion";

interface NodePoint {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  spark: boolean;
  teal: boolean;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  life: number;
}

/**
 * Feather-light Canvas 2D force-field lattice behind the Home Hero.
 * Automatically scales density/DPR per GPU tier, pauses off-screen or when tab is hidden,
 * and renders a single crisp static frame on lite / prefers-reduced-motion.
 */
export function HeroFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let tier = getGpuTier();
    let config = getGpuMotionConfig(tier);
    let nodes: NodePoint[] = [];
    const waves: Shockwave[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = true;
    let isHidden = document.hidden;

    const isDark = () =>
      document.documentElement.classList.contains("dark") ||
      document.documentElement.dataset["theme"] === "dark";

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, config.canvasDprCap);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = config.canvasNodeSpacing;
      const cols = Math.max(2, Math.floor(width / spacing));
      const rows = Math.max(2, Math.floor(height / spacing));
      const raw: NodePoint[] = [];
      for (let r = 0; r <= rows; r += 1) {
        for (let c = 0; c <= cols; c += 1) {
          const hx = (c / cols) * width;
          const hy = (r / rows) * height;
          const seed = r * 31 + c * 17;
          raw.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            phase: seed * 0.43,
            spark: seed % 13 === 0,
            teal: seed % 3 === 0,
          });
        }
      }

      const maxNodes =
        config.canvasMaxNodes === 0 ? Math.min(raw.length, 32) : config.canvasMaxNodes;
      nodes =
        raw.length > maxNodes
          ? raw.filter((_, idx) => idx % Math.ceil(raw.length / maxNodes) === 0)
          : raw;
    };

    const drawFrame = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDark();
      const baseAlpha = dark ? 0.24 : 0.19;
      const emerald = dark ? "0, 185, 106" : "5, 150, 105";
      const teal = dark ? "45, 212, 191" : "13, 148, 136";
      const amber = dark ? "201, 169, 110" : "217, 119, 6";

      const springK = 14;
      const damping = 5.5;
      const linkDist = config.canvasNodeSpacing * 1.48;

      if (tier !== "lite") {
        // Advance shockwaves
        for (let i = waves.length - 1; i >= 0; i -= 1) {
          const w = waves[i];
          if (!w) continue;
          w.radius += 260 * dt;
          w.life -= dt * 0.9;
          if (w.life <= 0) {
            waves.splice(i, 1);
          } else {
            ctx.beginPath();
            ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${emerald}, ${(w.life * 0.22).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }

        // Update nodes with refresh-rate normalized damped spring physics
        const timeSec = now / 1000;
        for (const n of nodes) {
          const driftX = Math.sin(timeSec * 0.8 + n.phase) * 4;
          const driftY = Math.cos(timeSec * 0.7 + n.phase) * 4;
          let tx = n.hx + driftX;
          let ty = n.hy + driftY;

          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              const force = (1 - dist / 140) * 26;
              tx += (dx / dist) * force;
              ty += (dy / dist) * force;
            }
          }

          for (const w of waves) {
            const dx = n.x - w.x;
            const dy = n.y - w.y;
            const dist = Math.hypot(dx, dy);
            if (Math.abs(dist - w.radius) < 32 && dist > 1) {
              const push = (1 - Math.abs(dist - w.radius) / 32) * 18 * w.life;
              n.vx += (dx / dist) * push;
              n.vy += (dy / dist) * push;
            }
          }

          n.vx += (tx - n.x) * springK * dt;
          n.vy += (ty - n.y) * springK * dt;
          const damp = 1 - dampFactor(damping, dt);
          n.vx *= damp;
          n.vy *= damp;
          n.x += n.vx;
          n.y += n.vy;
        }
      }

      // Draw hairline struts
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!a) continue;
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          if (!b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (dark ? 0.14 : 0.11);
            ctx.strokeStyle = `rgba(${a.teal ? teal : emerald}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active && tier !== "lite") {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < 150) {
            const alpha = (1 - pd / 150) * 0.28;
            ctx.strokeStyle = `rgba(${emerald}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw micro nodes
      for (const n of nodes) {
        const color = n.spark ? amber : n.teal ? teal : emerald;
        const radius = n.spark ? 2.4 : 1.7;
        ctx.fillStyle = `rgba(${color}, ${(n.spark ? baseAlpha + 0.2 : baseAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = (now: number) => {
      rafId = 0;
      if (tier === "lite" || !isVisible || isHidden) return;
      const rawDelta = now - lastTime;
      const dt = clampDt(now, lastTime);
      lastTime = now;
      reportFrameDelta(rawDelta);
      drawFrame(now, dt);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (tier === "lite") {
        drawFrame(performance.now(), 0);
        return;
      }
      if (!rafId && isVisible && !isHidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    buildGrid();
    startLoop();

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (tier === "lite") return;
      const rect = parent.getBoundingClientRect();
      waves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 6,
        life: 1,
      });
    };

    let resizeTimer = 0;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
              buildGrid();
              if (tier === "lite") drawFrame(performance.now(), 0);
            }, 120);
          })
        : null;
    ro?.observe(parent);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((entry) => entry.isIntersecting);
              if (isVisible) startLoop();
              else stopLoop();
            },
            { threshold: 0.01 },
          )
        : null;
    io?.observe(parent);

    const onVisibility = () => {
      isHidden = document.hidden;
      if (isHidden) stopLoop();
      else startLoop();
    };

    const unsubTier = subscribeGpuTier((nextTier) => {
      tier = nextTier;
      config = getGpuMotionConfig(nextTier);
      stopLoop();
      buildGrid();
      startLoop();
    });

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    parent.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      window.clearTimeout(resizeTimer);
      ro?.disconnect();
      io?.disconnect();
      unsubTier();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      parent.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
