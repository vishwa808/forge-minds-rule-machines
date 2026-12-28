import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import {
  calculateAutomationRoi,
  filterWorkshops,
  formatInrCompact,
  WORKSHOP_CATALOG,
} from "@/lib/tools";
import { IotArchitectureExplorer } from "@/components/tools/IotArchitectureExplorer";
import { ParametricGeometryDemo } from "@/components/tools/ParametricGeometryDemo";

describe("tools math and data", () => {
  afterEach(() => {
    cleanup();
  });

  it("calculates ROI accurately and guards against NaN/zero/negative inputs", () => {
    const standard = calculateAutomationRoi({
      teamSize: 5,
      manualHoursPerDay: 2,
      hourlyCostInr: 400,
      automationSharePct: 50,
      workingDaysPerMonth: 20,
    });
    expect(standard.monthlyHoursSaved).toBe(100);
    expect(standard.annualHoursSaved).toBe(1200);
    expect(standard.monthlySavingsInr).toBe(40_000);
    expect(standard.annualSavingsInr).toBe(480_000);

    const edge = calculateAutomationRoi({
      teamSize: Number.NaN,
      manualHoursPerDay: -5,
      hourlyCostInr: Number.NaN,
      automationSharePct: 200,
      workingDaysPerMonth: 0,
    });
    expect(Number.isFinite(edge.monthlyHoursSaved)).toBe(true);
    expect(edge.monthlyHoursSaved).toBe(0);
    expect(edge.annualSavingsInr).toBe(0);
  });

  it("formats INR values in compact en-IN, Lakhs, and Crores", () => {
    expect(formatInrCompact(45_000)).toBe("₹45,000");
    expect(formatInrCompact(480_000)).toBe("₹4.80 L");
    expect(formatInrCompact(12_500_000)).toBe("₹1.25 Cr");
  });

  it("filters verified workshop tracks and contains zero cybersecurity tracks", () => {
    expect(filterWorkshops("All").length).toBe(6);
    expect(filterWorkshops("Beginner").length).toBe(2);
    expect(filterWorkshops("Intermediate").length).toBe(2);
    expect(filterWorkshops("College Workshop").length).toBe(2);

    const hasCyber = WORKSHOP_CATALOG.some((w) =>
      `${w.title} ${w.syllabus.join(" ")}`.toLowerCase().includes("cyber"),
    );
    expect(hasCyber).toBe(false);
  });

  it("renders interactive IoT explorer stages and updates on click", () => {
    render(<IotArchitectureExplorer />);
    const gatewayBtn = screen.getByRole("button", { name: /Connectivity & Gateway/i });
    fireEvent.click(gatewayBtn);
    expect(gatewayBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/Stage 02 — Connectivity & Gateway/i)).toBeInTheDocument();
  });

  it("renders ParametricGeometryDemo SVG viewport", () => {
    render(<ParametricGeometryDemo />);
    expect(screen.getByRole("img", { name: /Parametric wireframe geometry/i })).toBeInTheDocument();
  });
});
