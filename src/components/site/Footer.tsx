import { Link } from "@tanstack/react-router";

import logoMark from "@/assets/logo-mark.webp";
import { NAV_LINKS, LEGAL_LINKS } from "./site-links";

export function Footer() {
  const year = new Date().getFullYear();
  const half = Math.ceil(NAV_LINKS.length / 2);
  const colA = NAV_LINKS.slice(0, half);
  const colB = NAV_LINKS.slice(half);

  return (
    <footer className="relative border-t border-border bg-[oklch(0.11_0.016_165)]">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-16">
        <div className="min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-md"
            aria-label="A² Innovations — home"
          >
            <img
              src={logoMark}
              alt="A² Innovations logo"
              width={120}
              height={56}
              loading="lazy"
              className="h-14 w-auto"
            />
          </Link>
          <p className="font-display mt-4 text-[0.68rem] font-semibold tracking-[0.28em] text-primary/90 uppercase">
            Forge the Mind. Rule the Machine.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Industrial automation, embedded systems, software and technical training — engineered
            end to end.
          </p>
        </div>

        <nav aria-label="Footer navigation (first half)" className="min-w-0">
          <h2 className="font-display text-xs font-semibold tracking-[0.22em] text-foreground uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {colA.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer navigation (second half)" className="min-w-0">
          <h2 className="font-display text-xs font-semibold tracking-[0.22em] text-foreground uppercase">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5">
            {colB.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <h2 className="font-display text-xs font-semibold tracking-[0.22em] text-foreground uppercase">
            Legal
          </h2>
          <ul className="mt-4 space-y-2.5">
            {LEGAL_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Prefer to write directly? Use the{" "}
            <Link
              to="/contact"
              search={{}}
              className="text-primary underline-offset-4 hover:underline"
            >
              contact form
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {year} A² Innovations. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">Forge the Mind. Rule the Machine.</p>
        </div>
      </div>
    </footer>
  );
}
