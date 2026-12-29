import { describe, expect, it, vi } from "vitest";

import { detectPerfTier, isFinePointerDevice } from "@/lib/device-tier";

describe("detectPerfTier", () => {
  it("returns lite when prefers-reduced-motion is enabled", () => {
    expect(detectPerfTier({ reducedMotion: true, finePointer: true, deviceMemory: 16 })).toBe(
      "lite",
    );
  });

  it("returns lite when saveData or slow network is active", () => {
    expect(detectPerfTier({ saveData: true, finePointer: true })).toBe("lite");
    expect(detectPerfTier({ effectiveType: "3g", finePointer: true })).toBe("lite");
    expect(detectPerfTier({ effectiveType: "2g", finePointer: true })).toBe("lite");
  });

  it("returns lite for low-RAM or constrained budget devices", () => {
    expect(detectPerfTier({ deviceMemory: 2, finePointer: false })).toBe("lite");
    expect(detectPerfTier({ deviceMemory: 4, hardwareConcurrency: 4, finePointer: false })).toBe(
      "lite",
    );
  });

  it("returns high for desktop fine-pointer or high-spec mobile devices", () => {
    expect(detectPerfTier({ finePointer: true })).toBe("high");
    expect(
      detectPerfTier({
        finePointer: false,
        deviceMemory: 8,
        hardwareConcurrency: 8,
        effectiveType: "4g",
      }),
    ).toBe("high");
  });

  it("defaults to balanced when RAM/network hints are omitted on touch devices", () => {
    expect(detectPerfTier({ finePointer: false })).toBe("balanced");
  });

  it("treats Windows 11 touchscreen laptops with any-pointer: fine as fine-pointer high tier", () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("any-pointer: fine") || query.includes("any-hover: hover"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      expect(isFinePointerDevice()).toBe(true);
      expect(detectPerfTier({ finePointer: isFinePointerDevice() })).toBe("high");
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });
});
