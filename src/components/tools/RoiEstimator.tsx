import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { calculateAutomationRoi, formatInrCompact } from "@/lib/tools";
import { clampDt, dampFactor, useGpuTier } from "@/lib/use-motion";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

function OdometerText({ value, animated }: { value: string; animated: boolean }) {
  if (!animated) {
    return <span>{value}</span>;
  }

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {Array.from(value).map((ch, idx) => {
          const digit = ch >= "0" && ch <= "9" ? Number(ch) : -1;
          if (digit < 0) {
            return (
              <span key={`${idx}-${ch}`} className="inline-block">
                {ch}
              </span>
            );
          }
          return (
            <span key={idx} className="odometer-reel">
              <span
                className="odometer-track"
                style={{ transform: `translate3d(0, -${digit * 10}%, 0)` }}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="odometer-digit">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

export function RoiEstimator() {
  const { config } = useGpuTier();
  const [teamSize, setTeamSize] = useState(5);
  const [manualHoursPerDay, setManualHoursPerDay] = useState(2);
  const [hourlyCostInr, setHourlyCostInr] = useState(350);
  const [automationSharePct, setAutomationSharePct] = useState(60);
  const [workingDaysPerMonth, setWorkingDaysPerMonth] = useState(22);
  const [draggingSlider, setDraggingSlider] = useState(false);

  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const targetTiltRef = useRef(0);
  const tiltRef = useRef(0);
  const lastValRef = useRef(automationSharePct);
  const lastMoveRef = useRef(0);
  const rafRef = useRef(0);

  const result = useMemo(
    () =>
      calculateAutomationRoi({
        teamSize,
        manualHoursPerDay,
        hourlyCostInr,
        automationSharePct,
        workingDaysPerMonth,
      }),
    [teamSize, manualHoursPerDay, hourlyCostInr, automationSharePct, workingDaysPerMonth],
  );

  useEffect(() => {
    if (!config.enableOdometer) {
      if (bubbleRef.current) bubbleRef.current.style.transform = "translate3d(-50%, 0, 0)";
      return;
    }

    let lastTime = performance.now();
    let decayTimer = 0;

    const step = (now: number) => {
      rafRef.current = 0;
      const dt = clampDt(now, lastTime);
      lastTime = now;
      const k = dampFactor(18, dt);
      tiltRef.current += (targetTiltRef.current - tiltRef.current) * k;

      if (bubbleRef.current) {
        bubbleRef.current.style.transform = `translate3d(-50%, 0, 0) rotate(${tiltRef.current.toFixed(2)}deg)`;
      }

      if (Math.abs(targetTiltRef.current - tiltRef.current) > 0.12) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const now = performance.now();
    const dtMs = Math.max(now - lastMoveRef.current, 16);
    const delta = automationSharePct - lastValRef.current;
    lastValRef.current = automationSharePct;
    lastMoveRef.current = now;

    if (delta !== 0) {
      const velocityTilt = Math.max(-10, Math.min(10, -(delta / dtMs) * 38));
      targetTiltRef.current = velocityTilt;
      if (!rafRef.current) {
        lastTime = now;
        rafRef.current = requestAnimationFrame(step);
      }
      decayTimer = window.setTimeout(() => {
        targetTiltRef.current = 0;
        if (!rafRef.current) {
          lastTime = performance.now();
          rafRef.current = requestAnimationFrame(step);
        }
      }, 90);
    }

    return () => {
      window.clearTimeout(decayTimer);
    };
  }, [automationSharePct, config.enableOdometer]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const sliderPct = ((automationSharePct - 10) / 80) * 100;
  const monthlyHrsStr = `${result.monthlyHoursSaved.toLocaleString("en-IN")} hrs`;
  const annualHrsStr = `${result.annualHoursSaved.toLocaleString("en-IN")} hrs`;
  const monthlyInrStr = formatInrCompact(result.monthlySavingsInr);
  const annualInrStr = formatInrCompact(result.annualSavingsInr);

  return (
    <div className="surface-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid gap-5">
        <div>
          <Badge>Automation ROI &amp; Time-Saved Estimator</Badge>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
            Estimate hours &amp; operational cost saved
          </h3>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
            Model how much repetitive manual work your team handles today across spreadsheets,
            reporting, or machine logging.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium text-foreground">
            <span>Team members involved</span>
            <input
              type="number"
              min={1}
              max={10000}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value) || 1)}
              className="min-h-11 rounded-lg border border-input bg-background/60 px-3.5 text-sm text-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40 focus:outline-none"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-foreground">
            <span>Manual hours / day / person</span>
            <input
              type="number"
              min={0}
              max={24}
              step={0.5}
              value={manualHoursPerDay}
              onChange={(e) => setManualHoursPerDay(Number(e.target.value) || 0)}
              className="min-h-11 rounded-lg border border-input bg-background/60 px-3.5 text-sm text-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40 focus:outline-none"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-foreground">
            <span>Blended hourly cost (₹ INR)</span>
            <input
              type="number"
              min={0}
              max={100000}
              step={50}
              value={hourlyCostInr}
              onChange={(e) => setHourlyCostInr(Number(e.target.value) || 0)}
              className="min-h-11 rounded-lg border border-input bg-background/60 px-3.5 text-sm text-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40 focus:outline-none"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-foreground">
            <span>Working days / month</span>
            <input
              type="number"
              min={1}
              max={31}
              value={workingDaysPerMonth}
              onChange={(e) => setWorkingDaysPerMonth(Number(e.target.value) || 1)}
              className="min-h-11 rounded-lg border border-input bg-background/60 px-3.5 text-sm text-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40 focus:outline-none"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          <div className="flex items-center justify-between">
            <span>Estimated automation share</span>
            <span className="font-display font-bold text-primary tabular-nums">
              {automationSharePct}%
            </span>
          </div>
          <div className="relative pt-6 pb-1">
            <span
              ref={bubbleRef}
              aria-hidden="true"
              style={{ left: `${sliderPct}%`, transform: "translate3d(-50%, 0, 0)" }}
              className={`pointer-events-none absolute top-0 rounded-md border border-primary/40 bg-card px-2 py-0.5 font-display text-[11px] font-bold text-primary shadow-xs transition-opacity duration-150 tabular-nums ${
                draggingSlider ? "opacity-100" : "opacity-85"
              }`}
            >
              {automationSharePct}%
            </span>
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={automationSharePct}
              onPointerDown={() => setDraggingSlider(true)}
              onPointerUp={() => setDraggingSlider(false)}
              onBlur={() => setDraggingSlider(false)}
              onChange={(e) => setAutomationSharePct(Number(e.target.value))}
              style={{
                background: `linear-gradient(90deg, var(--primary) 0%, var(--emerald-bright) ${sliderPct}%, var(--border) ${sliderPct}%, var(--border) 100%)`,
              }}
              className="roi-slider w-full cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>10% (assisted)</span>
            <span>50% (partial)</span>
            <span>90% (automated)</span>
          </div>
        </label>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-primary/25 bg-surface-elevated p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Illustrative Estimate
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Monthly hours saved</p>
              <p className="font-display mt-1 text-2xl font-bold text-foreground tabular-nums">
                <OdometerText value={monthlyHrsStr} animated={config.enableOdometer} />
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Annual hours saved</p>
              <p className="font-display mt-1 text-2xl font-bold text-foreground tabular-nums">
                <OdometerText value={annualHrsStr} animated={config.enableOdometer} />
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Monthly savings (INR)</p>
              <p className="font-display mt-1 text-2xl font-bold text-primary tabular-nums">
                <OdometerText value={monthlyInrStr} animated={config.enableOdometer} />
              </p>
            </div>
            <div className="rounded-xl border border-primary/35 bg-card p-4">
              <p className="text-xs text-muted-foreground">Annual savings (INR)</p>
              <p className="font-display mt-1 text-2xl font-bold text-primary tabular-nums">
                <OdometerText value={annualInrStr} animated={config.enableOdometer} />
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            <strong className="text-foreground">
              Illustrative estimate — actual savings depend on workflow audit.
            </strong>{" "}
            Payback depends on project scope, existing data quality, and team adoption.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/advisor"
            className="btn-sheen inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-display text-xs font-semibold tracking-[0.08em] text-primary-foreground uppercase hover:bg-emerald-bright"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Scope with AI Advisor
          </Link>
          <Link
            to="/contact"
            search={{ subject: "Workflow Automation ROI Audit" }}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-primary/35 bg-card px-4 font-display text-xs font-semibold tracking-[0.08em] text-primary uppercase hover:border-primary/60"
          >
            Request audit
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
