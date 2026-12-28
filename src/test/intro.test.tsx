import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";

import { Intro } from "@/components/site/Intro";

function mockMatchMedia(reducedMotion = false, prefersDark = false) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        query === "(prefers-reduced-motion: reduce)"
          ? reducedMotion
          : query === "(prefers-color-scheme: dark)"
            ? prefersDark
            : query === "(hover: hover) and (pointer: fine)"
              ? true
              : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("Intro", () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    window.history.replaceState({}, "", "/");
    document.documentElement.classList.remove("dark");
    delete document.documentElement.dataset["theme"];
    delete document.documentElement.dataset["perf"];
    Object.defineProperty(navigator, "connection", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "hardwareConcurrency", {
      configurable: true,
      value: undefined,
    });
    mockMatchMedia(false, false);
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    cleanup();
    window.history.replaceState({}, "", "/");
    vi.restoreAllMocks();
  });

  it("renders nothing during SSR so page HTML is never blocked", () => {
    expect(renderToString(<Intro />)).toBe("");
  });

  it("skips MP4 fetch on reduced-motion, saveData, 2g, or <=2GB RAM without setting asi-intro-seen", () => {
    mockMatchMedia(true, false);
    const { container: reducedContainer } = render(<Intro />);
    expect(reducedContainer.querySelector("video")).toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    cleanup();
    mockMatchMedia(false, false);
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true, effectiveType: "4g" },
    });
    const { container: saveDataContainer } = render(<Intro />);
    expect(saveDataContainer.querySelector("video")).toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    cleanup();
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: false, effectiveType: "2g" },
    });
    const { container: twoGContainer } = render(<Intro />);
    expect(twoGContainer.querySelector("video")).toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    cleanup();
    Object.defineProperty(navigator, "connection", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: 2 });
    const { container: lowRamContainer } = render(<Intro />);
    expect(lowRamContainer.querySelector("video")).toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();
  });

  it("plays MP4 on 3g or mid-range 4GB/4-core devices and sets asi-intro-seen only when playing", () => {
    document.documentElement.dataset["perf"] = "lite";
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: false, effectiveType: "3g" },
    });
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: 4 });
    Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, value: 4 });

    const { container } = render(<Intro />);
    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    fireEvent(video!, new Event("playing"));
    expect(sessionStorage.getItem("asi-intro-seen")).toBe("1");
  });

  it("bypasses sessionStorage when ?intro=1 is present while still respecting reduced-motion", () => {
    sessionStorage.setItem("asi-intro-seen", "1");
    window.history.replaceState({}, "", "/?intro=1");
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const { container } = render(<Intro />);
    expect(container.querySelector("video")).not.toBeNull();
    expect(infoSpy).toHaveBeenCalled();

    cleanup();
    mockMatchMedia(true, false);
    const { container: reducedContainer } = render(<Intro />);
    expect(reducedContainer.querySelector("video")).toBeNull();
  });

  it("selects intro-dark.mp4 in dark mode and intro-light.mp4 in light mode", () => {
    document.documentElement.classList.add("dark");
    document.documentElement.dataset["theme"] = "dark";
    const { container: darkContainer } = render(<Intro />);
    const darkVideo = darkContainer.querySelector("video");
    expect(darkVideo).not.toBeNull();
    expect(darkVideo?.getAttribute("src")).toBe("/videos/intro-dark.mp4");

    cleanup();
    sessionStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.dataset["theme"] = "light";

    const { container: lightContainer } = render(<Intro />);
    const lightVideo = lightContainer.querySelector("video");
    expect(lightVideo).not.toBeNull();
    expect(lightVideo?.getAttribute("src")).toBe("/videos/intro-light.mp4");
  });
});
