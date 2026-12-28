import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";

import {
  BUSINESS_TAX_CONFIG,
  FUTURE_NIC_ACTIVITIES,
  REGISTERED_NIC_ACTIVITIES,
  SERVICES,
} from "@/lib/content";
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

const EXPECTED_10_CODES = [
  "47912",
  "58202",
  "62013",
  "62020",
  "62099",
  "63119",
  "72100",
  "78100",
  "85499",
  "85500",
].sort();

describe("services mapped to Udyam certificate activities", () => {
  afterEach(() => {
    cleanup();
  });

  it("includes exactly the 10 certificate activity codes in SERVICES and REGISTERED_NIC_ACTIVITIES", () => {
    const serviceCodes = SERVICES.flatMap((service) => service.registrationCodes).sort();
    const nicCodes = REGISTERED_NIC_ACTIVITIES.map((a) => a.nicCode).sort();

    expect(serviceCodes).toEqual(EXPECTED_10_CODES);
    expect(nicCodes).toEqual(EXPECTED_10_CODES);
    expect(REGISTERED_NIC_ACTIVITIES.every((a) => a.isRegistered)).toBe(true);
  });

  it("keeps NIC 62011 hidden as unregistered and keeps gstin unset by default", () => {
    expect(FUTURE_NIC_ACTIVITIES.map((a) => a.nicCode)).toContain("62011");
    expect(FUTURE_NIC_ACTIVITIES.every((a) => a.isRegistered === false)).toBe(true);
    expect(BUSINESS_TAX_CONFIG.gstin).toBeUndefined();
  });

  it("renders all 10 registered NIC codes on /services, excludes 62011 and unregistered claims, and filters by category", () => {
    const { container, getByRole } = render(<ServicesPage />);
    const text = container.textContent ?? "";

    for (const code of EXPECTED_10_CODES) {
      expect(text).toContain(code);
    }

    expect(text).not.toContain("62011");
    expect(text).not.toContain("GSTIN:");
    expect(text.toLowerCase()).not.toContain("cybersecurity");
    expect(text.toLowerCase()).not.toContain("control panel fabrication");
    expect(text.toLowerCase()).not.toContain("pcb manufacturing");
    expect(text).not.toContain("Industrial Control Panels");

    // Filter to R&D (only NIC 72100)
    fireEvent.click(getByRole("button", { name: "R&D" }));
    const rdText =
      container.querySelector("[aria-labelledby='nic-catalogue-heading']")?.textContent ?? "";
    expect(rdText).toContain("NIC 72100");
    expect(rdText).not.toContain("NIC 58202");
    expect(rdText).not.toContain("NIC 47912");

    // Filter to E-Commerce (only NIC 47912)
    fireEvent.click(getByRole("button", { name: "E-Commerce" }));
    const ecomText =
      container.querySelector("[aria-labelledby='nic-catalogue-heading']")?.textContent ?? "";
    expect(ecomText).toContain("NIC 47912");
    expect(ecomText).not.toContain("NIC 72100");
  });
});
