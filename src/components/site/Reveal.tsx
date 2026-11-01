import { useEffect, useState, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper. Adds .reveal-visible when the element enters the
 * viewport. Runs once per element. Falls back to visible immediately when
 * IntersectionObserver is unavailable (SSR renders the hidden state; a
 * no-JS visitor still sees content because the observer only ever *adds*
 * the class — so we also mark visible on mount when no observer exists).
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  const Component = Tag as "div";
  return (
    <Component
      ref={setRef}
      className={`reveal min-w-0 ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Component>
  );
}
