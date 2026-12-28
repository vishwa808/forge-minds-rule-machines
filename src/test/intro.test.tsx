import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";

import { Intro } from "@/components/site/Intro";
import { applyTheme, THEME_STORAGE_KEY } from "@/lib/theme";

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

  it("skips MP4 fetch on normal visits with reduced-motion, saveData, 2g, or <=2GB RAM", () => {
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

  it("forces playback with ?intro=1 even when asi-intro-seen and prefers-reduced-motion are set", () => {
    sessionStorage.setItem("asi-intro-seen", "1");
    mockMatchMedia(true, false);
    window.history.replaceState({}, "", "/?intro=1");
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const { container } = render(<Intro />);
    expect(container.querySelector("video")).not.toBeNull();
    expect(infoSpy).toHaveBeenCalled();
  });

  it("strictly matches Light theme (DOM, localStorage, OS) to intro-light.mp4 and light backdrop", () => {
    // 1. OS prefers-color-scheme: light
    mockMatchMedia(false, false);
    const osLight = render(<Intro />);
    expect(osLight.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-light.mp4",
    );
    expect(osLight.container.querySelector("[data-intro-theme='light']")?.className).toContain(
      "bg-[#F7F8F7]",
    );
    cleanup();

    // 2. Saved localStorage["theme"] = "light" (even if OS is dark)
    sessionStorage.clear();
    mockMatchMedia(false, true);
    localStorage.setItem("theme", "light");
    const lsThemeLight = render(<Intro />);
    expect(lsThemeLight.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-light.mp4",
    );
    cleanup();

    // 3. Saved localStorage["a2-theme"] = "light"
    sessionStorage.clear();
    localStorage.clear();
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    const lsA2Light = render(<Intro />);
    expect(lsA2Light.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-light.mp4",
    );
    cleanup();

    // 4. DOM data-theme="light"
    sessionStorage.clear();
    document.documentElement.dataset["theme"] = "light";
    const domLight = render(<Intro />);
    expect(domLight.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-light.mp4",
    );
  });

  it("strictly matches Dark theme (DOM, localStorage, OS) to intro-dark.mp4 and dark backdrop", () => {
    // 1. OS prefers-color-scheme: dark
    mockMatchMedia(false, true);
    const osDark = render(<Intro />);
    expect(osDark.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-dark.mp4",
    );
    expect(osDark.container.querySelector("[data-intro-theme='dark']")?.className).toContain(
      "bg-[#0B1F17]",
    );
    cleanup();

    // 2. Saved localStorage["theme"] = "dark" (even if OS is light)
    sessionStorage.clear();
    mockMatchMedia(false, false);
    localStorage.setItem("theme", "dark");
    const lsThemeDark = render(<Intro />);
    expect(lsThemeDark.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-dark.mp4",
    );
    cleanup();

    // 3. Saved localStorage["a2-theme"] = "dark"
    sessionStorage.clear();
    localStorage.clear();
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    const lsA2Dark = render(<Intro />);
    expect(lsA2Dark.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-dark.mp4",
    );
    cleanup();

    // 4. DOM class="dark" + data-theme="dark"
    sessionStorage.clear();
    document.documentElement.classList.add("dark");
    document.documentElement.dataset["theme"] = "dark";
    const domDark = render(<Intro />);
    expect(domDark.container.querySelector("video")?.getAttribute("src")).toBe(
      "/videos/intro-dark.mp4",
    );
  });

  it("does not replay or swap video when theme is toggled later in the same session", () => {
    applyTheme("light", true);
    const { container } = render(<Intro />);
    const video = container.querySelector("video");
    expect(video?.getAttribute("src")).toBe("/videos/intro-light.mp4");
    fireEvent(video!, new Event("playing"));
    expect(sessionStorage.getItem("asi-intro-seen")).toBe("1");

    // Toggling theme via applyTheme does not alter the already-playing video src
    applyTheme("dark", true);
    expect(container.querySelector("video")?.getAttribute("src")).toBe("/videos/intro-light.mp4");

    // Remounting in the same session does not replay
    cleanup();
    const { container: secondMount } = render(<Intro />);
    expect(secondMount.querySelector("video")).toBeNull();
  });
});
