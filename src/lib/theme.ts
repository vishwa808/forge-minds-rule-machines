export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "a2-theme";

/**
 * Inline script run in <head> before hydration to prevent light/dark flash.
 * Reads saved localStorage preference first, then falls back to OS prefers-color-scheme.
 */
export const THEME_INIT_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}");}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}try{var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t;d.classList.toggle("dark",t==="dark");}catch(e){}})();`;

export function getSavedTheme(): ThemeMode | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): ThemeMode {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
}

export function getEffectiveTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset["theme"];
    if (attr === "light" || attr === "dark") return attr;
  }
  const saved = getSavedTheme();
  if (saved) return saved;
  return getSystemTheme();
}

export function applyTheme(theme: ThemeMode, persist = true): void {
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.dataset["theme"] = theme;
    root.style.colorScheme = theme;
    root.classList.toggle("dark", theme === "dark");
  }
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }
}

export function subscribeSystemTheme(onChange: (theme: ThemeMode) => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = (e: MediaQueryListEvent) => {
    if (getSavedTheme() !== null) return;
    const next: ThemeMode = e.matches ? "dark" : "light";
    applyTheme(next, false);
    onChange(next);
  };
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }
  if (typeof media.addListener === "function") {
    media.addListener(handler);
    return () => media.removeListener(handler);
  }
  return () => {};
}
