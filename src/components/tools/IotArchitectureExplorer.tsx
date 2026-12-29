import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { IOT_ARCHITECTURE_STAGES } from "@/lib/tools";
import { useGpuTier } from "@/lib/use-motion";

export function IotArchitectureExplorer() {
  const [activeId, setActiveId] = useState(IOT_ARCHITECTURE_STAGES[0]!.id);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { tier } = useGpuTier();

  const activeIdx = Math.max(
    0,
    IOT_ARCHITECTURE_STAGES.findIndex((item) => item.id === activeId),
  );
  const stage = IOT_ARCHITECTURE_STAGES[activeIdx] ?? IOT_ARCHITECTURE_STAGES[0]!;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const signalActive = tier !== "lite" && inView;

  return (
    <div ref={containerRef} className="surface-card grid gap-6 p-6 sm:p-8">
      <div>
        <Badge>IoT &amp; Smart System Architecture Explorer</Badge>
        <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
          Inspect how field hardware connects to live dashboards
        </h3>
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
          Select any stage in the 4-layer industrial telemetry pipeline to review protocols,
          hardware choices, security practices, and shop-floor use-cases.
        </p>
      </div>

      {/* Optical telemetry signal bus (desktop) */}
      <div aria-hidden="true" className="-mb-3 hidden px-12 md:block">
        <svg viewBox="0 0 900 18" className="h-4.5 w-full overflow-visible">
          <line
            x1="40"
            y1="9"
            x2="860"
            y2="9"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-border"
          />
          {activeIdx > 0 && (
            <line
              x1="40"
              y1="9"
              x2={40 + (820 / 3) * activeIdx}
              y2="9"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
              className={signalActive ? "iot-signal-pulse" : "iot-signal-pulse iot-signal-paused"}
            />
          )}
          {IOT_ARCHITECTURE_STAGES.map((item, idx) => {
            const cx = 40 + (820 / 3) * idx;
            const lit = idx <= activeIdx;
            return (
              <circle
                key={item.id}
                cx={cx}
                cy="9"
                r={idx === activeIdx ? 4.5 : 3}
                fill={lit ? "var(--primary)" : "var(--border)"}
              />
            );
          })}
        </svg>
      </div>

      {/* 4-stage interactive flow */}
      <div role="group" aria-label="IoT architecture stages" className="grid gap-3 md:grid-cols-4">
        {IOT_ARCHITECTURE_STAGES.map((item, idx) => {
          const selected = item.id === stage.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(item.id)}
              className={`group relative flex min-h-20 flex-col justify-between rounded-xl border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                selected
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-primary">
                  STAGE {item.step}
                </span>
                {idx < IOT_ARCHITECTURE_STAGES.length - 1 && (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 text-primary/60 md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="mt-2">
                <p className="font-display text-sm font-bold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.shortLabel}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected stage details */}
      <div
        aria-live="polite"
        className="grid gap-6 rounded-2xl border border-border bg-surface-elevated p-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            Stage {stage.step} — {stage.title}
          </div>
          <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-foreground">
            {stage.summary}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <h4 className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Protocols &amp; Stack
          </h4>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[...stage.protocols, ...stage.hardwareAndStack].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <h4 className="font-display flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Security Basics
          </h4>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
            {stage.securityBasics.map((sec) => (
              <li key={sec} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{sec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <h4 className="font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Practical Deployments
          </h4>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
            {stage.useCases.map((uc) => (
              <li key={uc} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
