import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import {
  clearCookieConsent,
  COOKIE_CONSENT_STORAGE_KEY,
  getCookieConsent,
} from "@/lib/cookie-consent";
import { applyTheme, getSavedTheme, THEME_STORAGE_KEY } from "@/lib/theme";
import { CookieConsentBanner } from "@/components/site/CookieConsentBanner";
import { Footer } from "@/components/site/Footer";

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

describe("Cookie consent banner, preferences modal, and Footer trigger", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    clearCookieConsent();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    localStorage.clear();
  });

  it("stays hidden while intro overlay is present and appears once intro is removed", async () => {
    const overlay = document.createElement("div");
    overlay.className = "intro-overlay";
    document.body.appendChild(overlay);

    render(<CookieConsentBanner />);
    await act(async () => {
      await Promise.resolve();
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();

    // Remove intro overlay -> MutationObserver fires -> banner appears after settle delay
    await act(async () => {
      overlay.remove();
      await Promise.resolve();
    });
    await act(async () => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByTestId("cookie-consent-banner")).toBeInTheDocument();
  });

  it("stores Accept All decision and dismisses banner", () => {
    render(<CookieConsentBanner />);
    act(() => {
      vi.advanceTimersByTime(250);
    });
    fireEvent.click(screen.getByRole("button", { name: "Accept All" }));

    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();
    const saved = getCookieConsent();
    expect(saved).toMatchObject({
      version: 1,
      essential: true,
      preferences: true,
      analytics: true,
    });
    expect(typeof saved?.updatedAt).toBe("string");
  });

  it("stores Essential Only decision, dismisses banner, and still allows saving a2-theme", () => {
    render(<CookieConsentBanner />);
    act(() => {
      vi.advanceTimersByTime(250);
    });
    fireEvent.click(screen.getByRole("button", { name: "Essential Only" }));

    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();
    expect(getCookieConsent()).toMatchObject({
      version: 1,
      essential: true,
      preferences: false,
      analytics: false,
    });

    // Strictly necessary theme preference still persists when Essential Only is selected
    applyTheme("dark", true);
    expect(getSavedTheme()).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("allows customizing Preferences ON and Analytics OFF via Customize modal", () => {
    render(<CookieConsentBanner />);
    act(() => {
      vi.advanceTimersByTime(250);
    });
    fireEvent.click(screen.getByRole("button", { name: "Customize" }));

    const dialog = screen.getByTestId("cookie-preferences-dialog");
    expect(dialog).toBeInTheDocument();

    const prefsSwitch = screen.getByRole("switch", { name: /toggle preferences storage/i });
    const analyticsSwitch = screen.getByRole("switch", { name: /toggle analytics storage/i });
    expect(prefsSwitch).toHaveAttribute("aria-checked", "false");
    expect(analyticsSwitch).toHaveAttribute("aria-checked", "false");

    fireEvent.click(prefsSwitch);
    expect(prefsSwitch).toHaveAttribute("aria-checked", "true");

    fireEvent.click(screen.getByRole("button", { name: "Save Preferences" }));
    expect(screen.queryByTestId("cookie-preferences-dialog")).toBeNull();
    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();
    expect(getCookieConsent()).toMatchObject({
      version: 1,
      essential: true,
      preferences: true,
      analytics: false,
    });
  });

  it("stays hidden on remount when a consent decision is already saved", () => {
    localStorage.setItem(
      COOKIE_CONSENT_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        essential: true,
        preferences: false,
        analytics: false,
        updatedAt: new Date().toISOString(),
      }),
    );

    render(<CookieConsentBanner />);
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();
  });

  it("reopens Preferences dialog from Footer Cookie Preferences button and closes on Escape", () => {
    localStorage.setItem(
      COOKIE_CONSENT_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        essential: true,
        preferences: true,
        analytics: false,
        updatedAt: new Date().toISOString(),
      }),
    );

    render(
      <>
        <Footer />
        <CookieConsentBanner />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Cookie Preferences" }));
    expect(screen.getByTestId("cookie-preferences-dialog")).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: /toggle preferences storage/i })).toHaveAttribute(
      "aria-checked",
      "true",
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByTestId("cookie-preferences-dialog")).toBeNull();
  });
});
