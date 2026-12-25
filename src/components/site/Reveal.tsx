import { useEffect, useRef, useState, type ReactNode } from "react";

// Shared module-level IntersectionObserver pool to avoid per-element observer overhead.
const observerCallbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" },
    );
  }
  return sharedObserver;
}

/**
 * Progressive scroll-reveal wrapper using a single shared IntersectionObserver.
 * SSR and above-the-fold elements render immediately at opacity: 1.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [animatePending, setAnimatePending] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    const observer = getSharedObserver();
    if (!el || !observer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) return;

    setAnimatePending(true);
    setVisible(false);

    observerCallbacks.set(el, () => setVisible(true));
    observer.observe(el);

    return () => {
      observerCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [immediate]);

  const cappedDelay = Math.min(delay, 320);
  const Component = Tag as "div";
  const revealCls = animatePending ? `reveal-animate ${visible ? "reveal-visible" : ""}` : "";

  return (
    <Component
      ref={ref}
      className={`min-w-0 ${revealCls} ${className}`}
      style={
        animatePending
          ? ({ "--reveal-delay": `${cappedDelay}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </Component>
  );
}
