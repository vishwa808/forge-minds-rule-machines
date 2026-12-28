import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface BlueprintTab {
  id: string;
  tabLabel: string;
  scope: string;
  ctaLabel: string;
  to: "/services" | "/tools";
  nodes: readonly [string, string, string];
  sub: readonly [string, string, string];
  accents: readonly [string, string, string];
}

const DEFAULT_TAB: BlueprintTab = {
  id: "ai",
  tabLabel: "01 AI",
  scope: "Structured LLM intake, document triage, and deterministic workflow automation.",
  ctaLabel: "Explore AI & Automation",
  to: "/services",
  nodes: ["Input Schema", "Gemini Engine", "Action Pipeline"],
  sub: ["Zod Validation", "Structured JSON", "Verified Output"],
  accents: ["#0D9488", "#059669", "#D97706"],
};

const BLUEPRINT_TABS: readonly BlueprintTab[] = [
  DEFAULT_TAB,
  {
    id: "iot",
    tabLabel: "02 IoT",
    scope: "Shop-floor telemetry nodes, buffered gateways, and live operator dashboards.",
    ctaLabel: "Open IoT Explorer",
    to: "/tools",
    nodes: ["Edge Sensors", "Gateway Buffer", "Telemetry UI"],
    sub: ["Machine Signals", "Store & Forward", "Shift Alerts"],
    accents: ["#059669", "#0D9488", "#D97706"],
  },
  {
    id: "web",
    tabLabel: "03 Web",
    scope: "Role-based business portals, billing engines, and PostgreSQL row-level security.",
    ctaLabel: "Explore Web Platforms",
    to: "/services",
    nodes: ["Client Portal", "Server RPC", "PostgreSQL"],
    sub: ["Type-Safe UI", "Strict Auth", "RLS Storage"],
    accents: ["#0D9488", "#059669", "#D97706"],
  },
  {
    id: "labs",
    tabLabel: "04 Labs",
    scope: "Hands-on engineering workshops across Python, Java, C++, DSA, OS, and Verilog.",
    ctaLabel: "View Workshop Tracks",
    to: "/services",
    nodes: ["Core Theory", "Hardware / Code", "Capstone Build"],
    sub: ["Guided Labs", "Real Tooling", "Verified Demo"],
    accents: ["#D97706", "#059669", "#0D9488"],
  },
];

export function HeroBlueprintPanel() {
  const [activeId, setActiveId] = useState<string>(DEFAULT_TAB.id);
  const active = BLUEPRINT_TABS.find((t) => t.id === activeId) ?? DEFAULT_TAB;

  return (
    <div className="surface-card relative w-full max-w-[468px] rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      {/* Subtle top specular accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
          A² SYSTEM ARCHITECTURE
        </span>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Interactive
        </span>
      </div>

      {/* 4 capability tabs */}
      <div
        className="mt-3 grid grid-cols-4 gap-1.5"
        role="tablist"
        aria-label="Architecture domains"
      >
        {BLUEPRINT_TABS.map((tab) => {
          const selected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-9 rounded-lg px-2 font-display text-[11px] font-semibold tracking-[0.05em] transition-colors duration-200 ${
                selected
                  ? "bg-primary/12 text-primary ring-1 ring-inset ring-primary/35"
                  : "bg-surface-elevated text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Inline SVG mini-diagram with vibrant emerald, teal & amber accents */}
      <div
        key={active.id}
        className="page-transition mt-4 rounded-xl border border-border bg-surface-elevated/85 p-3.5"
      >
        <svg
          viewBox="0 0 420 116"
          className="h-auto w-full"
          role="img"
          aria-label={`${active.tabLabel} architecture flow: ${active.nodes.join(" to ")}`}
        >
          {/* Connector lines */}
          <line
            x1="122"
            y1="58"
            x2="146"
            y2="58"
            stroke="#059669"
            strokeWidth="1.75"
            strokeOpacity="0.7"
          />
          <polygon points="144,54 152,58 144,62" fill="#059669" />
          <line
            x1="268"
            y1="58"
            x2="292"
            y2="58"
            stroke="#0D9488"
            strokeWidth="1.75"
            strokeOpacity="0.7"
          />
          <polygon points="290,54 298,58 290,62" fill="#0D9488" />

          {active.nodes.map((node, idx) => {
            const x = idx * 146 + 6;
            const accent = active.accents[idx] ?? "#059669";
            return (
              <g key={node}>
                <rect
                  x={x}
                  y="16"
                  width="116"
                  height="84"
                  rx="12"
                  fill="var(--surface-card)"
                  stroke={accent}
                  strokeOpacity="0.45"
                  strokeWidth="1.25"
                />
                <circle cx={x + 58} cy="34" r="3" fill={accent} />
                <text
                  x={x + 58}
                  y="56"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--foreground)"
                >
                  {node}
                </text>
                <text
                  x={x + 58}
                  y="75"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--muted-foreground)"
                >
                  {active.sub[idx]}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{active.scope}</p>
      </div>

      <div className="mt-3.5 flex items-center justify-between pt-1">
        <span className="font-display text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          Verified Capability
        </span>
        <Link
          to={active.to}
          className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-primary transition-colors hover:text-emerald-bright"
        >
          {active.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
