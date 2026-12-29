import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import {
  detectPerfTier,
  getGpuMotionConfig,
  getGpuTier,
  reportFrameDelta,
  resetGpuTierGovernor,
} from "@/lib/device-tier";
import { useCipherReveal } from "@/lib/use-motion";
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

  it("auto-downgrades tier on sustained slow frames (> 30ms) while ignoring tab-switch spikes (> 100ms)", () => {
    document.documentElement.dataset["perf"] = "high";
    expect(getGpuTier()).toBe("ultra");

    // Background tab spikes > 100ms must be ignored
    for (let i = 0; i < 60; i += 1) {
      expect(reportFrameDelta(250)).toBe("ultra");
    }

    // 50 consecutive slow frames (~42ms) step ultra -> balanced
    let tier = getGpuTier();
    for (let i = 0; i < 50; i += 1) {
      tier = reportFrameDelta(42);
    }
    expect(tier).toBe("balanced");
    expect(document.documentElement.dataset["perf"]).toBe("balanced");
  });

  it("renders Button with accessible label and aria-hidden kinetic twin", () => {
    const { getByRole, container } = render(<Button>Launch</Button>);
    const btn = getByRole("button", { name: "Launch" });
    expect(btn).toBeTruthy();
    const twin = container.querySelector(".kinetic-label-twin");
    expect(twin?.getAttribute("aria-hidden")).toBe("true");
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
