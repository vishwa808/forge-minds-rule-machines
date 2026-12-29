import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import {
  detectPerfTier,
  getGpuMotionConfig,
  getGpuTier,
  initPerfTier,
  reportFrameDelta,
  resetGpuTierGovernor,
} from "@/lib/device-tier";
import { useCipherReveal, usePerfTier } from "@/lib/use-motion";
import { Button } from "@/components/ui/button";
import { HeroFieldCanvas } from "@/components/site/HeroFieldCanvas";
import { KineticCursor } from "@/components/site/KineticCursor";
import { LiquidFilterBar } from "@/components/site/LiquidFilterBar";
import { Navbar } from "@/components/site/Navbar";
import { DeckViewer } from "@/components/decks/DeckViewer";
import { RoiEstimator } from "@/components/tools/RoiEstimator";

vi.mock("@tanstack/react-router", async () => {
  const actual =
    await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
      ...rest
    }: {
      to: string;
      children: ReactNode;
      className?: string;
    }) => (
      <a href={to} className={className} {...rest}>
        {children}
      </a>
    ),
    useRouterState: ({ select }: { select: (s: { location: { pathname: string } }) => string }) =>
      select({ location: { pathname: "/" } }),
  };
});

function CipherProbe({ text }: { text: string }) {
  const value = useCipherReveal(text);
  return <span data-testid="cipher">{value}</span>;
}

function TierProbe() {
  const tier = usePerfTier();
  return <span data-testid="tier">{tier}</span>;
}

describe("Adaptive GPU engine & kinetic motion system", () => {
  beforeEach(() => {
    resetGpuTierGovernor();
    document.documentElement.dataset["perf"] = "high";
  });

  afterEach(() => {
    cleanup();
    resetGpuTierGovernor();
    delete document.documentElement.dataset["perf"];
  });

  it("returns accurate tier budgets for lite, balanced, and ultra", () => {
    const lite = getGpuMotionConfig("lite");
    expect(lite.canvasMaxNodes).toBe(0);
    expect(lite.enableCursorReticle).toBe(false);
    expect(lite.enableMagnetic).toBe(false);
    expect(lite.enableTilt3D).toBe(false);
    expect(lite.enableCipher).toBe(false);
    expect(lite.enableOdometer).toBe(false);

    const balanced = getGpuMotionConfig("balanced");
    expect(balanced.canvasDprCap).toBeLessThanOrEqual(1.25);
    expect(balanced.enableLiquidBloom).toBe(true);
    expect(balanced.enableTilt3D).toBe(false);

    const ultra = getGpuMotionConfig("ultra");
    expect(ultra.canvasDprCap).toBe(2);
    expect(ultra.enableCursorReticle).toBe(true);
    expect(ultra.enableMagnetic).toBe(true);
    expect(ultra.enableTilt3D).toBe(true);
    expect(ultra.enableCipher).toBe(true);
    expect(ultra.enableOdometer).toBe(true);
  });

  it("classifies gracefully when Chromium-only deviceMemory and connection are absent (Safari/Firefox)", () => {
    expect(detectPerfTier({ finePointer: false, hardwareConcurrency: 4 })).toBe("balanced");
    expect(detectPerfTier({ finePointer: true, hardwareConcurrency: 8 })).toBe("high");
  });

  it("auto-downgrades tier on sustained slow frames (> 45ms) while ignoring tab-switch spikes (> 80ms) and never persisting lite", () => {
    const focusSpy = vi.spyOn(document, "hasFocus").mockReturnValue(true);
    try {
      document.documentElement.dataset["perf"] = "high";
      expect(getGpuTier()).toBe("ultra");

      // Background tab spikes > 80ms must be ignored
      for (let i = 0; i < 150; i += 1) {
        expect(reportFrameDelta(250)).toBe("ultra");
      }

      // 120 consecutive slow frames (52ms) step ultra -> balanced (never lite, never persisted to sessionStorage)
      let tier = getGpuTier();
      for (let i = 0; i < 120; i += 1) {
        tier = reportFrameDelta(52);
      }
      expect(tier).toBe("balanced");
      expect(document.documentElement.dataset["perf"]).toBe("balanced");
      expect(sessionStorage.getItem("a2-gpu-tier-override")).toBeNull();

      // Even further slow frames stay at balanced (never drop to lite)
      for (let i = 0; i < 150; i += 1) {
        tier = reportFrameDelta(55);
      }
      expect(tier).toBe("balanced");
    } finally {
      focusSpy.mockRestore();
    }
  });

  it("ignores slow frames during 3000ms startup grace period after initPerfTier", () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("pointer: fine") || query.includes("hover: hover"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const cleanupInit = initPerfTier();
    try {
      let tier = getGpuTier();
      for (let i = 0; i < 150; i += 1) {
        tier = reportFrameDelta(60);
      }
      expect(tier).toBe("ultra");
      expect(document.documentElement.dataset["perf"]).toBe("high");
    } finally {
      cleanupInit();
      window.matchMedia = origMatchMedia;
    }
  });

  it("renders Button with accessible label, aria-hidden kinetic twin, and asChild Link bloom/shockwave", () => {
    const { getByRole, container } = render(<Button>Launch</Button>);
    const btn = getByRole("button", { name: "Launch" });
    expect(btn).toBeTruthy();
    const twin = container.querySelector(".kinetic-label-twin");
    expect(twin?.getAttribute("aria-hidden")).toBe("true");

    cleanup();
    const asChildView = render(
      <Button asChild>
        <a href="/services">Explore</a>
      </Button>,
    );
    const link = asChildView.getByRole("link", { name: "Explore" });
    fireEvent.pointerEnter(link, { clientX: 20, clientY: 10 });
    expect(link.style.getPropertyValue("--bx")).not.toBe("");
    fireEvent.pointerDown(link, { clientX: 20, clientY: 10 });
    expect(link.querySelector(".btn-shockwave")).not.toBeNull();
  });

  it("updates usePerfTier reactively when a2-perf-change fires", () => {
    document.documentElement.dataset["perf"] = "balanced";
    const { getByTestId } = render(<TierProbe />);
    expect(getByTestId("tier").textContent).toBe("balanced");

    act(() => {
      document.documentElement.dataset["perf"] = "high";
      window.dispatchEvent(new CustomEvent("a2-perf-change", { detail: "high" }));
    });
    expect(getByTestId("tier").textContent).toBe("high");
  });

  it("preserves exact readable text in useCipherReveal when tier is lite", () => {
    document.documentElement.dataset["perf"] = "lite";
    const { getByTestId } = render(<CipherProbe text="AI · AUTOMATION · IOT · R&D" />);
    expect(getByTestId("cipher").textContent).toBe("AI · AUTOMATION · IOT · R&D");
  });

  it("mounts HeroFieldCanvas and skips KineticCursor on lite tier", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    document.documentElement.dataset["perf"] = "lite";
    const { container } = render(
      <div>
        <HeroFieldCanvas />
        <KineticCursor />
      </div>,
    );
    expect(container.querySelector("canvas")).not.toBeNull();
    expect(container.querySelector("[aria-hidden='true'].fixed")).toBeNull();
  });

  it("supports 3D drag threshold advance and cancels short drags in DeckViewer", () => {
    const slides = [
      { id: "s1", eyebrow: "01", title: "Slide One" },
      { id: "s2", eyebrow: "02", title: "Slide Two" },
    ];
    const { container } = render(<DeckViewer title="Test Deck" slides={slides} />);
    const card = container.querySelector("article")!;

    const emitPointer = (type: string, clientX: number) => {
      act(() => {
        const ev = new MouseEvent(type, { bubbles: true, cancelable: true, clientX });
        Object.defineProperty(ev, "pointerId", { value: 1 });
        card.dispatchEvent(ev);
      });
    };

    // Short drag cancels
    emitPointer("pointerdown", 200);
    emitPointer("pointermove", 185);
    emitPointer("pointerup", 185);
    expect(container.querySelector("article")?.textContent).toContain("Slide One");

    // Drag past threshold advances
    emitPointer("pointerdown", 400);
    emitPointer("pointermove", 180);
    emitPointer("pointerup", 180);
    expect(container.querySelector("article")?.textContent).toContain("Slide Two");
  });

  it("keeps exact accessible savings strings in RoiEstimator alongside odometer reels", () => {
    document.documentElement.dataset["perf"] = "high";
    const { container } = render(<RoiEstimator />);
    expect(container.querySelectorAll(".odometer-reel").length).toBeGreaterThan(0);
    expect(screen.getByText("132 hrs")).toBeInTheDocument();

    cleanup();
    document.documentElement.dataset["perf"] = "lite";
    const liteView = render(<RoiEstimator />);
    expect(liteView.container.querySelectorAll(".odometer-reel").length).toBe(0);
    expect(screen.getByText("132 hrs")).toBeInTheDocument();
  });

  it("renders LiquidFilterBar and handles resize/click cleanly in jsdom", () => {
    const onChange = vi.fn();
    render(
      <LiquidFilterBar
        ariaLabel="Test filter"
        value="all"
        onChange={onChange}
        options={[
          { value: "all", label: "All" },
          { value: "ai", label: "AI" },
        ]}
      />,
    );
    fireEvent(window, new Event("resize"));
    fireEvent.click(screen.getByRole("button", { name: "AI" }));
    expect(onChange).toHaveBeenCalledWith("ai");
  });

  it("falls back cleanly on Navbar theme toggle when startViewTransition is absent or tier is lite", () => {
    document.documentElement.dataset["perf"] = "lite";
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: /switch to (dark|light) theme/i });
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("theme-iris-active")).toBe(false);
  });

  it("keeps zero dead [data-perf='ultra'] selectors and zero cursor:none in src/styles.css", () => {
    const css = fs.readFileSync(path.join(process.cwd(), "src/styles.css"), "utf8");
    expect(css).not.toContain('data-perf="ultra"');
    expect(css).not.toContain("cursor: none");
  });
});
