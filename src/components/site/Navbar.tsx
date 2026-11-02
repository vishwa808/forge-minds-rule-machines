import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import logoMark from "@/assets/logo-mark.webp";
import { NAV_LINKS } from "./site-links";

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock body scroll while open.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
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
            ? "border-border bg-background/85 shadow-[0_8px_32px_-16px_oklch(0.72_0.19_152/25%)] backdrop-blur-md"
            : "border-transparent bg-background/60 backdrop-blur-sm"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="container-site grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:h-[4.5rem] lg:flex lg:justify-between"
        >
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3 rounded-md"
            aria-label="A² Innovations — home"
          >
            <img
              src={logoMark}
              alt="A² Innovations logo"
              width={56}
              height={26}
              className="h-7 w-auto shrink-0 sm:h-8"
            />
            <span className="font-display truncate text-sm font-semibold tracking-[0.18em] text-foreground sm:text-base">
              A² INNOVATIONS
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={isActive(pathname, link.to) ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(pathname, link.to)
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 ${
                        isActive(pathname, link.to) ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              search={{}}
              className="hidden rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/30 transition-all hover:bg-primary/20 hover:ring-primary/50 lg:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-accent lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — rendered outside the header so its fixed positioning
          isn't trapped by the header's backdrop-filter containing block */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-background/97 backdrop-blur-lg lg:hidden"
      >
        <ul className="container-site flex flex-col py-4">
          {NAV_LINKS.map((link, i) => (
            <li key={link.to}>
              <Link
                to={link.to}
                aria-current={isActive(pathname, link.to) ? "page" : undefined}
                className={`flex min-h-14 items-center justify-between border-b border-border/60 px-2 text-base font-medium transition-colors ${
                  isActive(pathname, link.to)
                    ? "text-primary"
                    : "text-foreground/90 hover:text-primary"
                }`}
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                {link.label}
                <span aria-hidden className="text-primary/50">
                  →
                </span>
              </Link>
            </li>
          ))}
          <li className="pt-6 pb-8">
            <Link
              to="/contact"
              search={{}}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.12em] text-primary-foreground uppercase transition-colors hover:bg-primary/90"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
