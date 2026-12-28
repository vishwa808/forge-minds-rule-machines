import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { calculateAutomationRoi, formatInrCompact } from "@/lib/tools";

export function RoiEstimator() {
  const [teamSize, setTeamSize] = useState(5);
  const [manualHoursPerDay, setManualHoursPerDay] = useState(2);
  const [hourlyCostInr, setHourlyCostInr] = useState(350);
  const [automationSharePct, setAutomationSharePct] = useState(60);
  const [workingDaysPerMonth, setWorkingDaysPerMonth] = useState(22);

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
            <span className="font-display font-bold text-primary">{automationSharePct}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={90}
            step={5}
            value={automationSharePct}
            onChange={(e) => setAutomationSharePct(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-[var(--primary)]"
          />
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
                {result.monthlyHoursSaved.toLocaleString("en-IN")} hrs
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Annual hours saved</p>
              <p className="font-display mt-1 text-2xl font-bold text-foreground tabular-nums">
                {result.annualHoursSaved.toLocaleString("en-IN")} hrs
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Monthly savings (INR)</p>
              <p className="font-display mt-1 text-2xl font-bold text-primary tabular-nums">
                {formatInrCompact(result.monthlySavingsInr)}
              </p>
            </div>
            <div className="rounded-xl border border-primary/35 bg-card p-4">
              <p className="text-xs text-muted-foreground">Annual savings (INR)</p>
              <p className="font-display mt-1 text-2xl font-bold text-primary tabular-nums">
                {formatInrCompact(result.annualSavingsInr)}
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
