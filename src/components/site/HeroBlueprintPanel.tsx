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
}

const DEFAULT_TAB: BlueprintTab = {
  id: "ai",
  tabLabel: "01 AI",
  scope: "Structured LLM intake, document triage, and deterministic workflow automation.",
  ctaLabel: "Explore AI & Automation",
  to: "/services",
  nodes: ["Input Schema", "Gemini Engine", "Action Pipeline"],
  sub: ["Zod Validation", "Structured JSON", "Verified Output"],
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
  },
  {
    id: "web",
    tabLabel: "03 Web",
    scope: "Role-based business portals, billing engines, and PostgreSQL row-level security.",
    ctaLabel: "Explore Web Platforms",
    to: "/services",
    nodes: ["Client Portal", "Server RPC", "PostgreSQL"],
    sub: ["Type-Safe UI", "Strict Auth", "RLS Storage"],
  },
  {
    id: "labs",
    tabLabel: "04 Labs",
    scope: "Hands-on engineering workshops across Python, Java, C++, DSA, OS, and Verilog.",
    ctaLabel: "View Workshop Tracks",
    to: "/services",
    nodes: ["Core Theory", "Hardware / Code", "Capstone Build"],
    sub: ["Guided Labs", "Real Tooling", "Verified Demo"],
  },
];

export function HeroBlueprintPanel() {
  const [activeId, setActiveId] = useState<string>(DEFAULT_TAB.id);
  const active = BLUEPRINT_TABS.find((t) => t.id === activeId) ?? DEFAULT_TAB;

  return (
    <div className="surface-card relative w-full max-w-[460px] p-5 shadow-[var(--shadow-card)]">
      {/* Subtle gold corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 rounded-tl-2xl border-t border-l border-[var(--accent-gold)]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 rounded-tr-2xl border-t border-r border-[var(--accent-gold)]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 rounded-bl-2xl border-b border-l border-[var(--accent-gold)]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 rounded-br-2xl border-r border-b border-[var(--accent-gold)]/55"
      />

      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
          A² SYSTEM ARCHITECTURE
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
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
              className={`min-h-9 rounded-lg px-2 font-display text-[11px] font-semibold tracking-[0.06em] transition-colors duration-200 ${
                selected
                  ? "bg-primary/14 text-primary ring-1 ring-inset ring-primary/40"
                  : "bg-surface-elevated/70 text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Inline SVG mini-diagram with GPU-only fade/translate key */}
      <div
        key={active.id}
        className="page-transition mt-4 rounded-xl border border-border bg-surface-elevated/70 p-3.5"
      >
        <svg
          viewBox="0 0 420 112"
          className="h-auto w-full"
          role="img"
          aria-label={`${active.tabLabel} architecture flow: ${active.nodes.join(" to ")}`}
        >
          {/* Connector lines */}
          <line
            x1="122"
            y1="56"
            x2="146"
            y2="56"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <polygon points="144,52 152,56 144,60" fill="var(--primary)" />
          <line
            x1="268"
            y1="56"
            x2="292"
            y2="56"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <polygon points="290,52 298,56 290,60" fill="var(--primary)" />

          {active.nodes.map((node, idx) => {
            const x = idx * 146 + 6;
            const isCenter = idx === 1;
            return (
              <g key={node}>
                <rect
                  x={x}
                  y="18"
                  width="116"
                  height="76"
                  rx="10"
                  fill="var(--surface-card)"
                  stroke={isCenter ? "var(--primary)" : "var(--border)"}
                  strokeOpacity={isCenter ? "0.7" : "1"}
                  strokeWidth="1.25"
                />
                <text
                  x={x + 58}
                  y="40"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill="var(--accent-gold)"
                >
                  {`0${idx + 1}`}
                </text>
                <text
                  x={x + 58}
                  y="59"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="var(--foreground)"
                >
                  {node}
                </text>
                <text
                  x={x + 58}
                  y="76"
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
