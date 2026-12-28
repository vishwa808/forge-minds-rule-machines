import { useEffect, useMemo, useRef, useState } from "react";
import { Sliders } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useGpuTier, dampFactor, clampDt } from "@/lib/use-motion";

export function ParametricGeometryDemo() {
  const [ribs, setRibs] = useState(8);
  const [twistDeg, setTwistDeg] = useState(24);
  const [heightLayers, setHeightLayers] = useState(10);
  const [diameter, setDiameter] = useState(120);
  const [orbitYaw, setOrbitYaw] = useState(0);
  const [orbitPitch, setOrbitPitch] = useState(0);
  const [energy, setEnergy] = useState(0);

  const { config } = useGpuTier();
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startCoast = () => {
    if (config.tier === "lite" || rafRef.current) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = clampDt(now, last);
      last = now;
      const damp = 1 - dampFactor(4.5, dt);
      dragRef.current.vx *= damp;
      dragRef.current.vy *= damp;
      const speed = Math.hypot(dragRef.current.vx, dragRef.current.vy);
      if (speed < 0.04) {
        dragRef.current.vx = 0;
        dragRef.current.vy = 0;
        setEnergy(0);
        rafRef.current = 0;
        return;
      }
      setOrbitYaw((y) => y + dragRef.current.vx * dt * 60);
      setOrbitPitch((p) => Math.max(-28, Math.min(28, p + dragRef.current.vy * dt * 40)));
      setEnergy(Math.min(1, speed / 3.2));
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const rings = useMemo(() => {
    const cx = 180;
    const cy = 155;
    const rxBase = diameter * 0.65;
    const ryBase = diameter * (0.28 + orbitPitch * 0.004);
    const list: Array<{ points: string; opacity: number; stroke: string }> = [];

    for (let layer = 0; layer < heightLayers; layer++) {
      const t = heightLayers > 1 ? layer / (heightLayers - 1) : 0;
      const yOffset = (0.5 - t) * 115;
      const scale = 0.72 + Math.sin(t * Math.PI) * 0.28;
      const twistRad = ((twistDeg * t + orbitYaw) * Math.PI) / 180;
      const pts: string[] = [];

      for (let r = 0; r < ribs; r++) {
        const angle = (r / ribs) * Math.PI * 2 + twistRad;
        const px = cx + Math.cos(angle) * rxBase * scale;
        const py = cy + yOffset + Math.sin(angle) * ryBase * scale;
        pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }

      const activeStroke =
        config.enableOrbitColorShift && energy > 0.45
          ? "var(--accent-gold)"
          : config.enableOrbitColorShift && energy > 0.15
            ? "#0D9488"
            : layer === heightLayers - 1
              ? "var(--accent-gold)"
              : "currentColor";

      list.push({
        points: pts.join(" "),
        opacity: 0.28 + t * 0.65,
        stroke: activeStroke,
      });
    }
    return list;
  }, [
    config.enableOrbitColorShift,
    diameter,
    energy,
    heightLayers,
    orbitPitch,
    orbitYaw,
    ribs,
    twistDeg,
  ]);

  return (
    <div className="surface-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="grid gap-5">
        <div>
          <Badge>Interactive Parametric Geometry Preview</Badge>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
            Parametric CAD &amp; Enclosure Prototyping Demo
          </h3>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            Adjust rib count, loft height, twist angle, and outer diameter — or drag the viewport to
            orbit with momentum inertia and double-click to reset.
          </p>
        </div>

        <div className="grid gap-4">
          <label className="grid gap-1.5 text-xs font-medium text-foreground">
            <div className="flex justify-between">
              <span>Radial ribs</span>
              <span className="font-display font-bold text-primary tabular-nums">{ribs}</span>
            </div>
            <input
              type="range"
              min={4}
              max={16}
              value={ribs}
              onChange={(e) => setRibs(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[var(--primary)]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-medium text-foreground">
            <div className="flex justify-between">
              <span>Loft height layers</span>
              <span className="font-display font-bold text-primary tabular-nums">
                {heightLayers}
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={16}
              value={heightLayers}
              onChange={(e) => setHeightLayers(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[var(--primary)]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-medium text-foreground">
            <div className="flex justify-between">
              <span>Helical twist angle</span>
              <span className="font-display font-bold text-primary tabular-nums">{twistDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={90}
              step={2}
              value={twistDeg}
              onChange={(e) => setTwistDeg(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[var(--primary)]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-medium text-foreground">
            <div className="flex justify-between">
              <span>Outer diameter (mm)</span>
              <span className="font-display font-bold text-primary tabular-nums">
                {diameter} mm
              </span>
            </div>
            <input
              type="range"
              min={70}
              max={150}
              step={5}
              value={diameter}
              onChange={(e) => setDiameter(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[var(--primary)]"
            />
          </label>
        </div>
      </div>

      <div
        data-cursor="ORBIT"
        onDoubleClick={() => {
          setOrbitYaw(0);
          setOrbitPitch(0);
          setEnergy(0);
        }}
        onPointerDown={(e) => {
          if (config.tier === "lite") return;
          if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = 0;
          }
          dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, vx: 0, vy: 0 };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
          dragRef.current.vx = dx * 0.45;
          dragRef.current.vy = dy * 0.3;
          setOrbitYaw((y) => y + dx * 0.65);
          setOrbitPitch((p) => Math.max(-28, Math.min(28, p + dy * 0.35)));
          setEnergy(Math.min(1, Math.hypot(dx, dy) / 18));
        }}
        onPointerUp={() => {
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          startCoast();
        }}
        onPointerLeave={() => {
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          startCoast();
        }}
        style={{ touchAction: config.tier === "lite" ? "auto" : "none" }}
        className="flex cursor-grab flex-col items-center justify-center rounded-2xl border border-border bg-surface-elevated p-4 active:cursor-grabbing"
      >
        <div className="flex w-full items-center justify-between px-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
            Living Resonance Orbit
          </span>
          <span className="tabular-nums">
            {ribs} ribs · {heightLayers} layers · {twistDeg}°
          </span>
        </div>
        <svg
          viewBox="0 0 360 310"
          role="img"
          aria-label={`Parametric wireframe geometry with ${ribs} ribs, ${heightLayers} layers, ${twistDeg} degree twist, and ${diameter}mm diameter`}
          className="mt-2 h-64 w-full max-w-sm text-primary"
        >
          {rings.map((ring, idx) => (
            <polygon
              key={idx}
              points={ring.points}
              fill="none"
              stroke={ring.stroke}
              strokeOpacity={ring.opacity}
              strokeWidth={idx === rings.length - 1 ? 2 : 1.25}
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
