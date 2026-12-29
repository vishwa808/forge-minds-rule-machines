import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Intro } from "@/components/site/Intro";
import { KineticCursor } from "@/components/site/KineticCursor";
import { BackToTop } from "@/components/site/BackToTop";
import { CookieConsentBanner } from "@/components/site/CookieConsentBanner";
import { Toaster } from "@/components/ui/sonner";
import { absoluteUrl, BRAND, CONTACT, SITE_URL } from "@/components/site/site-links";
import { initPerfTier } from "@/lib/device-tier";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

function NotFoundComponent() {
  return (
    <main id="main" className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="surface-card glow-emerald max-w-lg p-8 text-center sm:p-10">
        <p className="font-display text-xs font-semibold tracking-[0.24em] text-primary uppercase">
          404 · Route Not Found
        </p>
        <h1 className="font-display mt-3 text-6xl font-bold tracking-tight text-foreground sm:text-7xl">
          404
        </h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The page you're looking for doesn't exist or has been moved. Jump back to a core section
          below.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="btn-sheen inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 font-display text-sm font-semibold text-primary-foreground transition-colors hover:bg-emerald-bright"
          >
            Go home
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/35 bg-primary/5 px-5 font-display text-sm font-semibold text-primary transition-colors hover:border-primary/60 hover:bg-primary/12"
          >
            View Projects
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-surface px-5 font-display text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <main id="main" className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

const DEFAULT_OG_IMAGE = absoluteUrl("/og-image.png");
const DEFAULT_TITLE = `${BRAND.legalName} (${BRAND.name}) — ${BRAND.tagline}`;
const DEFAULT_DESCRIPTION =
  "A Square Innovations (asquareinnovations) engineers AI systems, industrial automation, IoT telemetry, applied R&D, and practical technical education for teams worldwide.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "author", content: BRAND.legalName },
      { property: "og:site_name", content: BRAND.legalName },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: DEFAULT_TITLE },
      { name: "twitter:description", content: DEFAULT_DESCRIPTION },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "theme-color", content: "#FAFBF9", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#060B09", media: "(prefers-color-scheme: dark)" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: BRAND.legalName,
          alternateName: BRAND.name,
          url: SITE_URL,
          logo: absoluteUrl("/icon-512.png"),
          email: CONTACT.emailGeneral,
          telephone: CONTACT.phoneE164,
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-perf="balanced" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-background text-foreground">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const initialPathname = useRef(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  useLayoutEffect(() => initPerfTier(), []);

  useEffect(() => {
    if (pathname !== initialPathname.current) {
      setHasNavigated(true);
    }
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Intro />
      <KineticCursor />
      <div className="flex min-h-dvh flex-col">
        <Navbar />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <div
          key={hasNavigated ? pathname : "ssr-root"}
          className={hasNavigated ? "flex-1 page-transition" : "flex-1"}
        >
          <Outlet />
        </div>
        <Footer />
      </div>
      <BackToTop />
      <CookieConsentBanner />
      <Toaster position="top-right" />
      <SpeedInsights route={pathname} />
    </QueryClientProvider>
  );
}
