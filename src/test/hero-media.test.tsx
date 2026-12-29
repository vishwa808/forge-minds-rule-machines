import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";

import { Route } from "@/routes/index";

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

const ROOT = process.cwd();
const HERO_WEBP_FILES = [
  "hero-light.webp",
  "hero-light-960.webp",
  "hero-dark.webp",
  "hero-dark-960.webp",
  "hero-light-mobile.webp",
  "hero-dark-mobile.webp",
] as const;

describe("Dual-theme hero banners and invariants", () => {
  const originalImage = globalThis.Image;
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  const createdImageSrcs: string[] = [];

  beforeEach(() => {
    createdImageSrcs.length = 0;
    document.documentElement.classList.remove("dark");
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-perf");
    localStorage.clear();

    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as typeof originalGetContext;

    class MockImage {
      decoding = "";
      private _src = "";
      get src() {
        return this._src;
      }
      set src(value: string) {
        this._src = value;
        createdImageSrcs.push(value);
      }
    }
    globalThis.Image = MockImage as unknown as typeof Image;

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    cleanup();
    globalThis.Image = originalImage;
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    vi.restoreAllMocks();
  });

  it("keeps all 6 optimized WebP hero assets in public/images/ with non-zero sizes", () => {
    for (const file of HERO_WEBP_FILES) {
      const filePath = path.join(ROOT, "public/images", file);
      expect(fs.existsSync(filePath), `Missing ${file}`).toBe(true);
      expect(fs.statSync(filePath).size, `Empty ${file}`).toBeGreaterThan(1000);
    }
  });

  it("renders responsive portrait and landscape <picture> elements for both themes", () => {
    const HomePage = Route.options.component!;
    const { container } = render(<HomePage />);

    const lightSource = container.querySelector(
      'picture.hero-banner-light source[media="(max-width: 767px)"]',
    );
    const darkSource = container.querySelector(
      'picture.hero-banner-dark source[media="(max-width: 767px)"]',
    );
    expect(lightSource?.getAttribute("srcset")).toBe("/images/hero-light-mobile.webp");
    expect(darkSource?.getAttribute("srcset")).toBe("/images/hero-dark-mobile.webp");

    const lightImg = container.querySelector("picture.hero-banner-light img");
    const darkImg = container.querySelector("picture.hero-banner-dark img");
    expect(lightImg?.getAttribute("decoding")).toBe("async");
    expect(darkImg?.getAttribute("decoding")).toBe("async");
    expect(lightImg?.getAttribute("fetchpriority")).toBe("high");
    expect(darkImg?.getAttribute("fetchpriority")).toBe("low");
    expect(lightImg?.getAttribute("srcset")).toContain("/images/hero-light-960.webp 960w");
    expect(darkImg?.getAttribute("srcset")).toContain("/images/hero-dark-960.webp 960w");
  });

  it("skips opposite-theme idle preload when data-perf is lite", async () => {
    document.documentElement.setAttribute("data-perf", "lite");
    const HomePage = Route.options.component!;
    render(<HomePage />);

    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(createdImageSrcs).toHaveLength(0);
  });

  it("preserves BrandLogo lock, favicon.svg deletion, and HeroBlueprintPanel removal", () => {
    expect(fs.existsSync(path.join(ROOT, "src/components/site/BrandLogo.tsx"))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, "src/components/site/HeroBlueprintPanel.tsx"))).toBe(
      false,
    );
    expect(fs.existsSync(path.join(ROOT, "public/favicon.svg"))).toBe(false);
  });
});
