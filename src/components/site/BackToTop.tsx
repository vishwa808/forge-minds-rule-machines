import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-card/90 text-primary shadow-[0_8px_30px_-10px_oklch(0.72_0.19_152/50%)] backdrop-blur transition-all hover:border-primary/60 hover:bg-card sm:right-6 sm:bottom-6"
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}

// Re-exported so the footer and legal pages share one source of truth.
export { Link };
