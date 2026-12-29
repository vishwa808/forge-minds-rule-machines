export const COOKIE_CONSENT_STORAGE_KEY = "a2-cookie-consent";
export const COOKIE_CONSENT_EVENT = "a2-cookie-consent-change";
export const COOKIE_PREFERENCES_OPEN_EVENT = "a2-cookie-preferences-open";

export interface CookieConsentState {
  version: 1;
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

const consentListeners = new Set<(state: CookieConsentState | null) => void>();
const openListeners = new Set<() => void>();

function isValidConsent(raw: unknown): raw is CookieConsentState {
  if (!raw || typeof raw !== "object") return false;
  const obj = raw as Record<string, unknown>;
  return (
    obj["version"] === 1 &&
    obj["essential"] === true &&
    typeof obj["preferences"] === "boolean" &&
    typeof obj["analytics"] === "boolean" &&
    typeof obj["updatedAt"] === "string"
  );
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidConsent(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function hasConsentDecision(): boolean {
  return getCookieConsent() !== null;
}

function emitConsentChange(state: CookieConsentState | null): void {
  for (const listener of consentListeners) {
    listener(state);
  }
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: state }));
    } catch {
      /* CustomEvent unavailable */
    }
  }
}

export function saveCookieConsent(next: {
  preferences: boolean;
  analytics: boolean;
}): CookieConsentState {
  const state: CookieConsentState = {
    version: 1,
    essential: true,
    preferences: Boolean(next.preferences),
    analytics: Boolean(next.analytics),
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }
  emitConsentChange(state);
  return state;
}

export function clearCookieConsent(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
  }
  emitConsentChange(null);
}

export function subscribeCookieConsent(
  listener: (state: CookieConsentState | null) => void,
): () => void {
  consentListeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      consentListeners.delete(listener);
    };
  }
  const onEvent = (ev: Event) => {
    const custom = ev as CustomEvent<CookieConsentState | null>;
    listener(custom.detail ?? getCookieConsent());
  };
  window.addEventListener(COOKIE_CONSENT_EVENT, onEvent);
  return () => {
    consentListeners.delete(listener);
    window.removeEventListener(COOKIE_CONSENT_EVENT, onEvent);
  };
}

export function openCookiePreferences(): void {
  for (const listener of openListeners) {
    listener();
  }
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_OPEN_EVENT));
    } catch {
      /* CustomEvent unavailable */
    }
  }
}

export function subscribeCookiePreferencesOpen(listener: () => void): () => void {
  openListeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      openListeners.delete(listener);
    };
  }
  const onEvent = () => listener();
  window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, onEvent);
  return () => {
    openListeners.delete(listener);
    window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, onEvent);
  };
}
