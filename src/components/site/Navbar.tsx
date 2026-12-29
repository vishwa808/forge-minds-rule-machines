import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import { Mail, Menu, MessageCircle, Moon, Phone, Sun, X } from "lucide-react";

import { applyTheme, getEffectiveTheme, subscribeSystemTheme, type ThemeMode } from "@/lib/theme";
import { spawnKineticShockwave, updateKineticOrigin } from "@/lib/use-motion";
import { BrandLogo } from "./BrandLogo";
import { BRAND, CONTACT, getWhatsAppHref, NAV_LINKS } from "./site-links";

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<ThemeMode | null>(null);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [glide, setGlide] = useState<{ x: number; w: number } | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const navLinkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    setTheme(getEffectiveTheme());
    return subscribeSystemTheme(setTheme);
  }, []);

  const measureNavGlide = useCallback(() => {
    const list = navListRef.current;
    if (!list) return;
    const desktopLinks = NAV_LINKS.filter((link) => link.to !== "/careers");
    const targetLink =
      desktopLinks.find((link) => link.to === hoveredPath) ??
      desktopLinks.find((link) => isActive(pathname, link.to));
    if (!targetLink) {
      setGlide(null);
      return;
    }
    const anchor = navLinkRefs.current.get(targetLink.to);
    if (!anchor) {
      setGlide(null);
      return;
    }
    const listRect = list.getBoundingClientRect();
    const linkRect = anchor.getBoundingClientRect();
    if (linkRect.width <= 0) {
      setGlide(null);
      return;
    }
    const inset = 12;
    const width = Math.max(16, linkRect.width - inset * 2);
    setGlide({ x: linkRect.left - listRect.left + inset, w: width });
  }, [hoveredPath, pathname]);

  useLayoutEffect(() => {
    measureNavGlide();
  }, [measureNavGlide]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => measureNavGlide();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [measureNavGlide]);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const current = theme ?? getEffectiveTheme();
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    const doc = document as ViewTransitionDoc;
    const root = document.documentElement;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

    if (
      typeof doc.startViewTransition === "function" &&
      root.dataset["perf"] === "high" &&
      !reduced
    ) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
      );
      root.style.setProperty("--iris-x", `${cx.toFixed(1)}px`);
      root.style.setProperty("--iris-y", `${cy.toFixed(1)}px`);
      root.style.setProperty("--iris-r", `${maxR.toFixed(1)}px`);
      root.classList.add("theme-iris-active");

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          applyTheme(next, true);
          setTheme(next);
        });
      });
      transition.finished.finally(() => {
        root.classList.remove("theme-iris-active");
      });
      return;
    }

    applyTheme(next, true);
    setTheme(next);
  };

  // Single passive scroll listener throttled with rAF for GPU scaleX progress bar + header border.
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 8);

      const bar = progressBarRef.current;
      if (bar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll and manage focus when mobile drawer opens/closes.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const raf = requestAnimationFrame(() => firstMobileLinkRef.current?.focus());
      return () => {
        cancelAnimationFrame(raf);
        document.body.style.overflow = "";
      };
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? "border-border bg-background shadow-[var(--shadow-header)]"
            : "border-transparent bg-background"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="container-site grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:h-[4.25rem] lg:flex lg:justify-between"
        >
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-md"
            aria-label={`${BRAND.legalName} — home`}
          >
            <BrandLogo className="h-9 w-auto sm:h-10" alt={`${BRAND.legalName} logo`} />
            <span className="font-display truncate text-sm font-semibold tracking-[0.16em] text-foreground sm:text-base">
              A² INNOVATIONS
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5">
            <ul
              ref={navListRef}
              onMouseLeave={() => setHoveredPath(null)}
              className="relative hidden items-center gap-1 lg:flex"
            >
              {NAV_LINKS.filter((link) => link.to !== "/careers").map((link) => (
                <li key={link.to}>
                  <Link
                    ref={(el) => {
                      if (el) navLinkRefs.current.set(link.to, el);
                      else navLinkRefs.current.delete(link.to);
                    }}
                    to={link.to}
                    onMouseEnter={() => setHoveredPath(link.to)}
                    aria-current={isActive(pathname, link.to) ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive(pathname, link.to)
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {glide && (
                <span
                  aria-hidden="true"
                  className="nav-glide-indicator"
                  style={{
                    transform: `translate3d(${glide.x.toFixed(1)}px, 0, 0) scaleX(${(glide.w / 100).toFixed(4)})`,
                  }}
                />
              )}
            </ul>

            <Link
              to="/contact"
              search={{}}
              onPointerEnter={updateKineticOrigin}
              onPointerMove={updateKineticOrigin}
              onPointerDown={spawnKineticShockwave}
              className="btn-kinetic btn-sheen hidden shrink-0 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_6px_18px_-6px_rgba(5,150,105,0.45)] transition-all hover:bg-emerald-bright lg:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              onPointerEnter={updateKineticOrigin}
              onPointerMove={updateKineticOrigin}
              onPointerDown={spawnKineticShockwave}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : theme === "light"
                    ? "Switch to dark theme"
                    : "Toggle color theme"
              }
              aria-pressed={theme === "dark"}
              title={
                theme === "dark"
                  ? "Switch to light theme"
                  : theme === "light"
                    ? "Switch to dark theme"
                    : "Toggle color theme"
              }
              className="btn-kinetic theme-toggle-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card/80 text-foreground transition-colors hover:border-primary/50 hover:text-primary active:scale-[0.96]"
            >
              {theme === "dark" ? (
                <Sun className="theme-toggle-icon h-4 w-4" aria-hidden="true" />
              ) : theme === "light" ? (
                <Moon className="theme-toggle-icon h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="theme-toggle-icon h-4 w-4 opacity-0" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground ring-1 ring-inset ring-border transition-colors active:scale-[0.96] lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* GPU scaleX scroll progress hairline */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
          <div
            ref={progressBarRef}
            className="relative h-full w-full origin-left bg-gradient-to-r from-primary via-[#0D9488] to-[var(--accent-gold)]"
            style={{ transform: "scaleX(0)" }}
          >
            <span className="absolute -right-1 -top-[2px] h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
          </div>
        </div>
      </header>

      {/* Full-viewport mobile navigation drawer with fixed thumb-zone contact bar */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 top-16 z-50 flex h-[calc(100dvh-4rem)] flex-col border-t border-border bg-[var(--surface-drawer)] backdrop-blur-sm transition-all duration-300 ease-[var(--ease-royal)] sm:top-[4.5rem] sm:h-[calc(100dvh-4.5rem)] lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="container-site flex-1 overflow-y-auto py-4">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.to}
              className="transition-all duration-300 ease-[var(--ease-royal)]"
              style={{
                transitionDelay: open ? `${Math.min(i * 35, 210)}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "translate3d(0,0,0)" : "translate3d(0,8px,0)",
              }}
            >
              <Link
                ref={i === 0 ? firstMobileLinkRef : undefined}
                to={link.to}
                tabIndex={open ? 0 : -1}
                aria-current={isActive(pathname, link.to) ? "page" : undefined}
                className={`flex min-h-13 items-center justify-between border-b border-border/60 px-2 text-base font-medium transition-colors active:scale-[0.99] ${
                  isActive(pathname, link.to)
                    ? "text-primary"
                    : "text-foreground/90 hover:text-primary"
                }`}
              >
                {link.label}
                <span aria-hidden="true" className="text-primary/60">
                  →
                </span>
              </Link>
            </li>
          ))}
          <li className="pt-5 pb-4">
            <Link
              to="/contact"
              search={{}}
              tabIndex={open ? 0 : -1}
              className="btn-sheen flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.12em] text-primary-foreground uppercase"
            >
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* Fixed thumb-zone contact bar: Call, WhatsApp, Email */}
        <div
          className="border-t border-border bg-surface/95 px-4 py-3"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
            <a
              href={CONTACT.phoneHref}
              tabIndex={open ? 0 : -1}
              aria-label={`Call ${CONTACT.phoneDisplay}`}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border bg-card/70 px-2 text-xs font-semibold text-foreground transition-colors active:scale-[0.97]"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              Call
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              aria-label="Message A Square Innovations on WhatsApp"
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-primary/35 bg-primary/10 px-2 text-xs font-semibold text-primary transition-colors active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.emailGeneral}`}
              tabIndex={open ? 0 : -1}
              aria-label={`Email ${CONTACT.emailGeneral}`}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border bg-card/70 px-2 text-xs font-semibold text-foreground transition-colors active:scale-[0.97]"
            >
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
