import { useMemo, useState } from "react";
import { Sliders } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function ParametricGeometryDemo() {
  const [ribs, setRibs] = useState(8);
  const [twistDeg, setTwistDeg] = useState(24);
  const [heightLayers, setHeightLayers] = useState(10);
  const [diameter, setDiameter] = useState(120);

  const rings = useMemo(() => {
    const cx = 180;
    const cy = 155;
    const rxBase = diameter * 0.65;
    const ryBase = diameter * 0.28;
    const list: Array<{ points: string; opacity: number; stroke: string }> = [];

    for (let layer = 0; layer < heightLayers; layer++) {
      const t = heightLayers > 1 ? layer / (heightLayers - 1) : 0;
      const yOffset = (0.5 - t) * 115;
      const scale = 0.72 + Math.sin(t * Math.PI) * 0.28;
      const twistRad = (twistDeg * t * Math.PI) / 180;
      const pts: string[] = [];

      for (let r = 0; r < ribs; r++) {
        const angle = (r / ribs) * Math.PI * 2 + twistRad;
        const px = cx + Math.cos(angle) * rxBase * scale;
        const py = cy + yOffset + Math.sin(angle) * ryBase * scale;
        pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }

      list.push({
        points: pts.join(" "),
        opacity: 0.28 + t * 0.65,
        stroke: layer === heightLayers - 1 ? "var(--accent-gold)" : "currentColor",
      });
    }
    return list;
  }, [diameter, heightLayers, ribs, twistDeg]);

  return (
    <div className="surface-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="grid gap-5">
        <div>
          <Badge>Interactive Parametric Geometry Preview</Badge>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
            Parametric CAD &amp; Enclosure Prototyping Demo
          </h3>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            Adjust rib count, loft height, twist angle, and outer diameter to preview real-time
            parametric wireframe geometry rendered with zero heavy 3D bundle overhead.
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

      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface-elevated p-4">
        <div className="flex w-full items-center justify-between px-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
            SVG Parametric Viewport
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
