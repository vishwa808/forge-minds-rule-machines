import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { CORE_SERVICES, COURSE_TRACKS, EXTENDED_SERVICES, SERVICES } from "@/lib/content";
import { ServicesPage } from "@/routes/services";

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
  };
});

const FORBIDDEN_PATTERNS = [
  /udyam/i,
  /0100597/i,
  /\bmsme\b/i,
  /\bnic\b/i,
  /58202|62099|62020|62013|63119|72100|85499|85500|78100|47912|62011/,
];

describe("services zero-leak & scope integrity", () => {
  afterEach(() => {
    cleanup();
  });

  it("contains zero Udyam, MSME, or NIC references in service/course data", () => {
    const serialized = JSON.stringify({
      SERVICES,
      CORE_SERVICES,
      EXTENDED_SERVICES,
      COURSE_TRACKS,
    });
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("renders /services cleanly with zero Udyam/MSME/NIC references and filters categories", () => {
    const { container } = render(<ServicesPage />);
    const text = container.textContent ?? "";

    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(text).not.toMatch(pattern);
    }
    expect(text.toLowerCase()).not.toContain("cybersecurity");
    expect(text.toLowerCase()).not.toContain("pcb manufacturing");

    fireEvent.click(screen.getByRole("button", { name: "R&D & Support" }));
    expect(screen.getByText("Applied R&D & IoT Prototypes")).toBeInTheDocument();
    expect(screen.queryByText("Software & SaaS Products")).not.toBeInTheDocument();
  });
});
