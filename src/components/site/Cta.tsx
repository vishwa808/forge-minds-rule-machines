import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { spawnKineticShockwave, updateKineticOrigin } from "@/lib/use-motion";

/** Primary emerald CTA — GPU-composited hover sheen, kinetic bloom, shockwave & mobile tactile press. */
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
  const cls = `btn-kinetic btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase hover:bg-emerald-bright disabled:pointer-events-none disabled:opacity-60 ${className}`;
  if (to) {
    return (
      <Link
        to={to}
        {...(to === "/contact" ? { search: {} } : {})}
        onPointerEnter={updateKineticOrigin}
        onPointerMove={updateKineticOrigin}
        onPointerDown={spawnKineticShockwave}
        className={cls}
      >
        {children}
        <ArrowRight className="btn-arrow-glide h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      onPointerEnter={updateKineticOrigin}
      onPointerMove={updateKineticOrigin}
      onPointerDown={spawnKineticShockwave}
      className={cls}
    >
      {children}
      {type !== "submit" && <ArrowRight className="btn-arrow-glide h-4 w-4" aria-hidden="true" />}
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
      onPointerEnter={updateKineticOrigin}
      onPointerMove={updateKineticOrigin}
      onPointerDown={spawnKineticShockwave}
      className={`btn-kinetic btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/5 px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary uppercase hover:border-primary/60 hover:bg-primary/12 ${className}`}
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
      <p className="font-display text-xs font-semibold tracking-[0.26em] text-primary uppercase">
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
