import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";

import { BrandLogo } from "@/components/site/BrandLogo";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";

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

const ROOT = process.cwd();

describe("Brand logo lock", () => {
  afterEach(() => {
    cleanup();
  });

  it("keeps official logo-white.png and logo-dark.png on disk and keeps favicon.svg deleted", () => {
    const whitePath = path.join(ROOT, "public/logo-white.png");
    const darkPath = path.join(ROOT, "public/logo-dark.png");
    const svgPath = path.join(ROOT, "public/favicon.svg");

    expect(fs.existsSync(whitePath)).toBe(true);
    expect(fs.existsSync(darkPath)).toBe(true);
    expect(fs.statSync(whitePath).size).toBeGreaterThan(1000);
    expect(fs.statSync(darkPath).size).toBeGreaterThan(1000);
    expect(fs.existsSync(svgPath)).toBe(false);
  });

  it("renders both theme-matched logos in BrandLogo, Navbar, and Footer without favicon.svg", () => {
    for (const ui of [<BrandLogo key="b" />, <Navbar key="n" />, <Footer key="f" />]) {
      const { container } = render(ui);
      const lightImg = container.querySelector("img.brand-logo-light");
      const darkImg = container.querySelector("img.brand-logo-dark");

      expect(lightImg).not.toBeNull();
      expect(darkImg).not.toBeNull();
      expect(lightImg?.getAttribute("src")).toBe("/logo-white.png");
      expect(darkImg?.getAttribute("src")).toBe("/logo-dark.png");
      expect(container.innerHTML).not.toContain("favicon.svg");
      cleanup();
    }
  });

  it("defines CSS theme visibility and blend modes in src/styles.css", () => {
    const css = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
    expect(css).toContain(".brand-logo-light");
    expect(css).toContain(".brand-logo-dark");
    expect(css).toContain("mix-blend-mode: multiply");
    expect(css).toContain("mix-blend-mode: lighten");
  });
});
