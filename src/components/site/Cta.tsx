import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/** Primary emerald CTA — renders as an internal link or a button. */
export function CtaPrimary({
  to,
  children,
  onClick,
  type,
  className = "",
  disabled,
}: {
  to?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
}) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase shadow-[0_10px_36px_-12px_oklch(0.72_0.19_152/60%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-bright hover:shadow-[0_14px_44px_-12px_oklch(0.72_0.19_152/75%)] focus-visible:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 ${className}`;
  if (to) {
    return (
      <Link to={to} {...(to === "/contact" ? { search: {} } : {})} className={cls}>
        {children}
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>
      {children}
      {type !== "submit" && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </button>
  );
}

/** Secondary outlined CTA. */
export function CtaSecondary({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      {...(to === "/contact" ? { search: {} } : {})}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/5 px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/12 focus-visible:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      {children}
    </Link>
  );
}

/** Consistent section heading block. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
}) {
  const alignCls =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignCls}`}>
      <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
