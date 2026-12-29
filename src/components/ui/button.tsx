import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { getGpuMotionConfig, getGpuTier } from "@/lib/device-tier";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-kinetic inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-display text-sm font-semibold tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-55",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-emerald-bright",
        outline:
          "border border-primary/35 bg-primary/5 text-primary hover:border-primary/60 hover:bg-primary/12",
        secondary:
          "border border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary",
        ghost: "text-foreground hover:bg-surface-elevated hover:text-primary",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-9 rounded-lg px-3.5 text-xs",
        lg: "min-h-12 px-6 text-sm",
        icon: "h-11 w-11 shrink-0 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  trailingIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      trailingIcon,
      onPointerEnter,
      onPointerMove,
      onPointerDown,
      children,
      ...props
    },
    ref,
  ) => {
    const updateOrigin = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (typeof window === "undefined" || !getGpuMotionConfig(getGpuTier()).enableLiquidBloom) {
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--bx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--by", `${e.clientY - rect.top}px`);
    };

    const spawnShockwave = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (
        asChild ||
        typeof window === "undefined" ||
        !getGpuMotionConfig(getGpuTier()).enableLiquidBloom
      ) {
        return;
      }
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const wave = document.createElement("span");
      wave.className = "btn-shockwave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.setProperty("--sx", `${e.clientX - rect.left}px`);
      wave.style.setProperty("--sy", `${e.clientY - rect.top}px`);
      wave.addEventListener("animationend", () => wave.remove(), { once: true });
      el.appendChild(wave);
    };

    const Comp = asChild ? Slot : "button";
    const labelNode =
      !asChild && typeof children === "string" && size !== "icon" ? (
        <span className="kinetic-label">
          <span className="kinetic-label-primary">{children}</span>
          <span className="kinetic-label-twin" aria-hidden="true">
            {children}
          </span>
        </span>
      ) : (
        children
      );

    const wrappedChildren =
      !asChild && trailingIcon && size !== "icon" ? (
        <>
          {labelNode}
          <span className="btn-arrow-relay" aria-hidden="true">
            <span className="btn-arrow-primary inline-flex">{trailingIcon}</span>
            <span className="btn-arrow-twin">{trailingIcon}</span>
          </span>
        </>
      ) : (
        labelNode
      );

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        onPointerEnter={(e) => {
          updateOrigin(e);
          onPointerEnter?.(e);
        }}
        onPointerMove={(e) => {
          updateOrigin(e);
          onPointerMove?.(e);
        }}
        onPointerDown={(e) => {
          spawnShockwave(e);
          onPointerDown?.(e);
        }}
        {...props}
      >
        {wrappedChildren}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
