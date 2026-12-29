import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";

import { Intro } from "@/components/site/Intro";
import { applyTheme, getEffectiveTheme, THEME_INIT_SCRIPT, THEME_STORAGE_KEY } from "@/lib/theme";

function mockMatchMedia({
  reducedMotion = false,
  prefersDark = false,
  portrait = false,
}: {
  reducedMotion?: boolean;
  prefersDark?: boolean;
  portrait?: boolean;
} = {}) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        query === "(prefers-reduced-motion: reduce)"
          ? reducedMotion
          : query === "(prefers-color-scheme: dark)"
            ? prefersDark
            : query === "(orientation: portrait)"
              ? portrait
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

function getSourceList(container: HTMLElement) {
  return Array.from(container.querySelectorAll("video source")).map((el) => ({
    src: el.getAttribute("src"),
    type: el.getAttribute("type"),
  }));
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
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1440 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 900 });
    mockMatchMedia();
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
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

  it("skips video fetch on normal visits with reduced-motion, saveData, 2g, or <=2GB RAM", () => {
    mockMatchMedia({ reducedMotion: true });
    const { container: reducedContainer } = render(<Intro />);
    expect(reducedContainer.querySelector("video")).toBeNull();
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    cleanup();
    mockMatchMedia();
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true, effectiveType: "4g" },
    });
    const { container: saveDataContainer } = render(<Intro />);
    expect(saveDataContainer.querySelector("video")).toBeNull();

    cleanup();
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: false, effectiveType: "2g" },
    });
    const { container: twoGContainer } = render(<Intro />);
    expect(twoGContainer.querySelector("video")).toBeNull();

    cleanup();
    Object.defineProperty(navigator, "connection", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: 2 });
    const { container: lowRamContainer } = render(<Intro />);
    expect(lowRamContainer.querySelector("video")).toBeNull();
  });

  it("plays video on 3g or mid-range 4GB/4-core devices and sets asi-intro-seen only when playing", () => {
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
    expect(video?.hasAttribute("src")).toBe(false);
    expect(sessionStorage.getItem("asi-intro-seen")).toBeNull();

    fireEvent(video!, new Event("playing"));
    expect(sessionStorage.getItem("asi-intro-seen")).toBe("1");
  });

  it("forces playback with ?intro=1 even when asi-intro-seen and prefers-reduced-motion are set", () => {
    sessionStorage.setItem("asi-intro-seen", "1");
    mockMatchMedia({ reducedMotion: true });
    window.history.replaceState({}, "", "/?intro=1");
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const { container } = render(<Intro />);
    expect(container.querySelector("video")).not.toBeNull();
    expect(infoSpy).toHaveBeenCalled();
  });

  it("uses .intro-overlay (no w-screen/h-screen) and sets data-intro-orientation", () => {
    const { container } = render(<Intro />);
    const overlay = container.querySelector("[data-intro-theme]");
    expect(overlay?.className).toContain("intro-overlay");
    expect(overlay?.className).not.toContain("w-screen");
    expect(overlay?.className).not.toContain("h-screen");
    expect(overlay?.getAttribute("data-intro-orientation")).toBe("landscape");
  });

  it("selects ONLY landscape WebM + MP4 sources in landscape mode for Light and Dark themes", () => {
    mockMatchMedia({ prefersDark: false, portrait: false });
    const light = render(<Intro />);
    expect(getSourceList(light.container)).toEqual([
      { src: "/videos/intro-light.webm", type: "video/webm" },
      { src: "/videos/intro-light.mp4", type: "video/mp4" },
    ]);
    expect(
      light.container
        .querySelector("[data-intro-theme='light']")
        ?.getAttribute("data-intro-orientation"),
    ).toBe("landscape");
    cleanup();

    sessionStorage.clear();
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    const dark = render(<Intro />);
    expect(getSourceList(dark.container)).toEqual([
      { src: "/videos/intro-dark.webm", type: "video/webm" },
      { src: "/videos/intro-dark.mp4", type: "video/mp4" },
    ]);
    expect(
      dark.container
        .querySelector("[data-intro-theme='dark']")
        ?.getAttribute("data-intro-orientation"),
    ).toBe("landscape");
  });

  it("selects ONLY portrait mobile MP4 sources in portrait mode for Light and Dark themes", () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 390 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 844 });
    mockMatchMedia({ prefersDark: false, portrait: true });

    const lightMobile = render(<Intro />);
    expect(getSourceList(lightMobile.container)).toEqual([
      { src: "/videos/intro-light-mobile.mp4?v=2", type: "video/mp4" },
    ]);
    expect(
      lightMobile.container
        .querySelector("[data-intro-theme='light']")
        ?.getAttribute("data-intro-orientation"),
    ).toBe("portrait");
    cleanup();

    sessionStorage.clear();
    document.documentElement.classList.add("dark");
    document.documentElement.dataset["theme"] = "dark";
    const darkMobile = render(<Intro />);
    expect(getSourceList(darkMobile.container)).toEqual([
      { src: "/videos/intro-dark-mobile.mp4", type: "video/mp4" },
    ]);
    expect(
      darkMobile.container
        .querySelector("[data-intro-theme='dark']")
        ?.getAttribute("data-intro-orientation"),
    ).toBe("portrait");
  });

  it("does not replay or swap sources when theme is toggled later in the same session", () => {
    applyTheme("light", true);
    const { container } = render(<Intro />);
    expect(getSourceList(container)).toEqual([
      { src: "/videos/intro-light.webm", type: "video/webm" },
      { src: "/videos/intro-light.mp4", type: "video/mp4" },
    ]);
    fireEvent(container.querySelector("video")!, new Event("playing"));
    expect(sessionStorage.getItem("asi-intro-seen")).toBe("1");

    applyTheme("dark", true);
    expect(getSourceList(container)).toEqual([
      { src: "/videos/intro-light.webm", type: "video/webm" },
      { src: "/videos/intro-light.mp4", type: "video/mp4" },
    ]);

    cleanup();
    const { container: secondMount } = render(<Intro />);
    expect(secondMount.querySelector("video")).toBeNull();
  });

  it("defaults fresh visits to light even on dark OS while preserving saved dark preference", () => {
    mockMatchMedia({ prefersDark: true, portrait: false });
    // Simulate <head> THEME_INIT_SCRIPT running before React hydration
    new Function(THEME_INIT_SCRIPT)();
    expect(getEffectiveTheme()).toBe("light");

    const light = render(<Intro />);
    expect(getSourceList(light.container)).toEqual([
      { src: "/videos/intro-light.webm", type: "video/webm" },
      { src: "/videos/intro-light.mp4", type: "video/mp4" },
    ]);
    cleanup();

    sessionStorage.clear();
    delete document.documentElement.dataset["theme"];
    document.documentElement.classList.remove("dark");
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    new Function(THEME_INIT_SCRIPT)();
    expect(getEffectiveTheme()).toBe("dark");
    const dark = render(<Intro />);
    expect(getSourceList(dark.container)).toEqual([
      { src: "/videos/intro-dark.webm", type: "video/webm" },
      { src: "/videos/intro-dark.mp4", type: "video/mp4" },
    ]);
  });
});
