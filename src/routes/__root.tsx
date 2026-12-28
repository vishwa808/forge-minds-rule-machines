import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Intro } from "@/components/site/Intro";
import { BackToTop } from "@/components/site/BackToTop";
import { Toaster } from "@/components/ui/sonner";
import { absoluteUrl, BRAND } from "@/components/site/site-links";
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

const DEFAULT_OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${BRAND.legalName} (${BRAND.name}) — ${BRAND.tagline}` },
      {
        name: "description",
        content:
          "A Square Innovations (asquareinnovations) in Oddanchatram, Tamil Nadu builds AI, industrial automation, IoT, smart industrial systems, R&D and technical education.",
      },
      { name: "author", content: BRAND.legalName },
      { property: "og:site_name", content: BRAND.legalName },
      { property: "og:locale", content: "en_IN" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Oddanchatram, Dindigul, Tamil Nadu" },
      { name: "theme-color", content: "#F7F8F7", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#060B09", media: "(prefers-color-scheme: dark)" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap",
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

  useEffect(() => initPerfTier(), []);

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
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}
