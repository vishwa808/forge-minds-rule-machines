import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { CORE_SERVICES, COURSE_TRACKS, EXTENDED_SERVICES, SERVICES } from "@/lib/content";
import { Footer } from "@/components/site/Footer";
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

const UNOFFERED_CLAIMS = [
  "cybersecurity",
  "control panel fabrication",
  "pcb manufacturing",
  "hmi",
  "scada",
];

describe("services Apple-style page & zero-leak integrity", () => {
  afterEach(() => {
    cleanup();
  });

  it("contains zero Udyam, MSME, or NIC references in service/course data or Footer", () => {
    const serialized = JSON.stringify({
      SERVICES,
      CORE_SERVICES,
      EXTENDED_SERVICES,
      COURSE_TRACKS,
    });
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }

    const { container } = render(<Footer />);
    const footerText = container.textContent ?? "";
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(footerText).not.toMatch(pattern);
    }
  });

  it("renders 4 flagship services, 2 extended offerings, and 6 courses without old duplicate sections", () => {
    const { container } = render(<ServicesPage />);
    const text = container.textContent ?? "";

    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(text).not.toMatch(pattern);
    }
    for (const claim of UNOFFERED_CLAIMS) {
      expect(text.toLowerCase()).not.toContain(claim);
    }

    expect(text).not.toContain("Five IT & engineering pillars");
    expect(text).not.toContain("Registered Activity Index");
    expect(text).not.toContain("Scope note");

    for (const service of CORE_SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }
    for (const ext of EXTENDED_SERVICES) {
      expect(screen.getByText(ext.title)).toBeInTheDocument();
    }
    for (const course of COURSE_TRACKS) {
      expect(screen.getByText(course.title)).toBeInTheDocument();
    }
  });

  it("filters cleanly via category switcher and opens/closes Course Details drawer", () => {
    render(<ServicesPage />);

    fireEvent.click(screen.getByRole("button", { name: "R&D & Support" }));
    expect(screen.getByText("Applied R&D & IoT Prototypes")).toBeInTheDocument();
    expect(screen.queryByText("Software & SaaS Products")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Courses" }));
    expect(screen.queryByText("Applied R&D & IoT Prototypes")).not.toBeInTheDocument();
    expect(screen.getByText("Python (with Matplotlib)")).toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", { name: /View Details/i });
    expect(detailButtons).toHaveLength(6);
    fireEvent.click(detailButtons[0]!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Book This Workshop")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close course details" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
