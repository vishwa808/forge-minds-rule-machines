import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, X } from "lucide-react";

import {
  getCookieConsent,
  hasConsentDecision,
  saveCookieConsent,
  subscribeCookiePreferencesOpen,
} from "@/lib/cookie-consent";
import { spawnKineticShockwave, updateKineticOrigin } from "@/lib/use-motion";

function isIntroOverlayPresent(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(document.querySelector(".intro-overlay"));
}

export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [introActive, setIntroActive] = useState(true);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draftPreferences, setDraftPreferences] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dialogCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const syncIntro = () => {
      setIntroActive(isIntroOverlayPresent());
    };
    syncIntro();

    const observer =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            syncIntro();
          })
        : null;

    if (observer && document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }

    const unsubOpen = subscribeCookiePreferencesOpen(() => {
      const current = getCookieConsent();
      setDraftPreferences(current?.preferences ?? false);
      setDraftAnalytics(current?.analytics ?? false);
      if (document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      setPrefsOpen(true);
    });

    return () => {
      observer?.disconnect();
      unsubOpen();
    };
  }, []);

  useEffect(() => {
    if (!mounted || introActive || prefsOpen) return;
    if (hasConsentDecision()) {
      setBannerVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (!isIntroOverlayPresent() && !hasConsentDecision()) {
        setBannerVisible(true);
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [mounted, introActive, prefsOpen]);

  useEffect(() => {
    if (!prefsOpen) return;
    dialogCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setPrefsOpen(false);
        previousFocusRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prefsOpen]);

  if (!mounted) return null;

  const handleAcceptAll = () => {
    saveCookieConsent({ preferences: true, analytics: true });
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleEssentialOnly = () => {
    saveCookieConsent({ preferences: false, analytics: false });
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleSavePreferences = () => {
    saveCookieConsent({ preferences: draftPreferences, analytics: draftAnalytics });
    setBannerVisible(false);
    setPrefsOpen(false);
    previousFocusRef.current?.focus();
  };

  const handleOpenCustomize = () => {
    const current = getCookieConsent();
    setDraftPreferences(current?.preferences ?? false);
    setDraftAnalytics(current?.analytics ?? false);
    if (document.activeElement instanceof HTMLElement) {
      previousFocusRef.current = document.activeElement;
    }
    setPrefsOpen(true);
  };

  const handleCloseModal = () => {
    setPrefsOpen(false);
    previousFocusRef.current?.focus();
  };

  return (
    <>
      {!introActive && bannerVisible && !prefsOpen && (
        <aside
          role="region"
          aria-label="Privacy and cookie preferences"
          data-testid="cookie-consent-banner"
          className="cookie-banner-enter fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] md:inset-x-auto md:bottom-5 md:left-5 md:w-full md:max-w-xl md:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-sm font-semibold text-foreground">
                Your privacy choices
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                We use essential browser storage to keep this site working (including your
                Light/Dark theme). Optional preferences and analytics stay off unless you allow
                them.{" "}
                <Link
                  to="/privacy"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  onPointerEnter={updateKineticOrigin}
                  onPointerMove={updateKineticOrigin}
                  onPointerDown={spawnKineticShockwave}
                  className="btn-kinetic btn-sheen inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 font-display text-xs font-semibold text-primary-foreground transition-colors hover:bg-emerald-bright"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  onPointerEnter={updateKineticOrigin}
                  onPointerMove={updateKineticOrigin}
                  onPointerDown={spawnKineticShockwave}
                  className="btn-kinetic inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border bg-surface px-4 font-display text-xs font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={handleOpenCustomize}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-3 font-display text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {prefsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 sm:items-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            data-testid="cookie-preferences-dialog"
            className="cookie-modal-enter w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cookie-prefs-title"
                  className="font-display text-lg font-bold tracking-tight text-foreground"
                >
                  Cookie &amp; Privacy Preferences
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Manage how A² Innovations uses browser storage on your device. Essential storage
                  cannot be disabled because core navigation and theme settings depend on it.
                </p>
              </div>
              <button
                ref={dialogCloseRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close privacy preferences"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface p-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-semibold text-foreground">
                      Strictly Necessary
                    </span>
                    <span className="rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-primary uppercase">
                      Always Active
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Keeps navigation, security, theme preference, and this privacy choice working.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-disabled="true"
                  aria-label="Strictly Necessary storage always active"
                  disabled
                  className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-not-allowed items-center rounded-full bg-primary/80 px-0.5 opacity-80"
                >
                  <span className="h-5 w-5 translate-x-5 rounded-full bg-primary-foreground shadow-xs" />
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface p-3.5">
                <div>
                  <span className="font-display text-sm font-semibold text-foreground">
                    Preferences
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Remembers optional display and interface convenience settings.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftPreferences}
                  aria-label="Toggle Preferences storage"
                  onClick={() => setDraftPreferences((prev) => !prev)}
                  className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                    draftPreferences ? "border-primary bg-primary" : "border-border bg-card"
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full shadow-xs transition-transform ${
                      draftPreferences
                        ? "translate-x-5 bg-primary-foreground"
                        : "translate-x-0.5 bg-muted-foreground"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface p-3.5">
                <div>
                  <span className="font-display text-sm font-semibold text-foreground">
                    Analytics
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Helps understand overall site usage once optional analytics are enabled (no
                    advertising trackers).
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftAnalytics}
                  aria-label="Toggle Analytics storage"
                  onClick={() => setDraftAnalytics((prev) => !prev)}
                  className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                    draftAnalytics ? "border-primary bg-primary" : "border-border bg-card"
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full shadow-xs transition-transform ${
                      draftAnalytics
                        ? "translate-x-5 bg-primary-foreground"
                        : "translate-x-0.5 bg-muted-foreground"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border bg-surface px-4 font-display text-xs font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-primary/35 bg-primary/10 px-4 font-display text-xs font-semibold text-primary transition-colors hover:border-primary/60 hover:bg-primary/15"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                onPointerEnter={updateKineticOrigin}
                onPointerMove={updateKineticOrigin}
                onPointerDown={spawnKineticShockwave}
                className="btn-kinetic btn-sheen inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 font-display text-xs font-semibold text-primary-foreground transition-colors hover:bg-emerald-bright"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
