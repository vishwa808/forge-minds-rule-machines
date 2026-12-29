import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import {
  getEffectiveTheme,
  getSavedTheme,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
} from "@/lib/theme";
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

function setupMatchMedia(prefersDark: boolean) {
  let listener: ((e: MediaQueryListEvent) => void) | null = null;
  const mock = vi.fn().mockImplementation((query: string) => ({
    matches: query === "(prefers-color-scheme: dark)" ? prefersDark : false,
    media: query,
    onchange: null,
    addListener: vi.fn((cb: (e: MediaQueryListEvent) => void) => {
      listener = cb;
    }),
    removeListener: vi.fn(() => {
      listener = null;
    }),
    addEventListener: vi.fn((_ev: string, cb: (e: MediaQueryListEvent) => void) => {
      listener = cb;
    }),
    removeEventListener: vi.fn(() => {
      listener = null;
    }),
    dispatchEvent: vi.fn(),
  }));
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: mock,
  });
  return {
    emitChange(nextDark: boolean) {
      prefersDark = nextDark;
      listener?.({ matches: nextDark } as MediaQueryListEvent);
    },
  };
}

describe("System theme default & persistent manual override", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    delete document.documentElement.dataset["theme"];
    document.documentElement.style.colorScheme = "";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    delete document.documentElement.dataset["theme"];
    document.documentElement.style.colorScheme = "";
  });

  it("resolves dark when no saved a2-theme exists and OS prefers dark without writing localStorage", () => {
    setupMatchMedia(true);
    new Function(THEME_INIT_SCRIPT)();

    expect(getEffectiveTheme()).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.dataset["theme"]).toBe("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(getSavedTheme()).toBeNull();
  });

  it("resolves light when no saved a2-theme exists and OS prefers light without writing localStorage", () => {
    setupMatchMedia(false);
    new Function(THEME_INIT_SCRIPT)();

    expect(getEffectiveTheme()).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.dataset["theme"]).toBe("light");
    expect(document.documentElement.style.colorScheme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it("honors saved light preference even when OS prefers dark", () => {
    setupMatchMedia(true);
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    new Function(THEME_INIT_SCRIPT)();

    expect(getEffectiveTheme()).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.dataset["theme"]).toBe("light");
  });

  it("honors saved dark preference even when OS prefers light", () => {
    setupMatchMedia(false);
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    new Function(THEME_INIT_SCRIPT)();

    expect(getEffectiveTheme()).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.dataset["theme"]).toBe("dark");
  });

  it("persists manual Sun/Moon toggle to a2-theme and ignores subsequent OS change events", () => {
    const mm = setupMatchMedia(false);
    new Function(THEME_INIT_SCRIPT)();
    render(<Navbar />);

    // OS switches to dark while no manual override is saved -> follows OS
    act(() => {
      mm.emitChange(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();

    // User clicks Sun toggle -> locks to light and persists in localStorage
    const toggle = screen.getByRole("button", { name: /switch to light theme/i });
    fireEvent.click(toggle);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    // Subsequent OS change events are ignored once manual override is saved
    act(() => {
      mm.emitChange(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("falls back cleanly to prefers-color-scheme when localStorage throws SecurityError", () => {
    setupMatchMedia(true);
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Storage blocked", "SecurityError");
    });
    try {
      expect(() => new Function(THEME_INIT_SCRIPT)()).not.toThrow();
      expect(document.documentElement.classList.contains("dark")).toBe(true);
      expect(document.documentElement.dataset["theme"]).toBe("dark");
      expect(getEffectiveTheme()).toBe("dark");
    } finally {
      spy.mockRestore();
    }
  });
});
