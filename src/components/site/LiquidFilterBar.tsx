import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { useDragRail } from "@/lib/use-motion";
import { cn } from "@/lib/utils";

export interface LiquidFilterOption<T extends string> {
  value: T;
  label: string;
}

interface LiquidFilterBarProps<T extends string> {
  options: LiquidFilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  pillRadiusClass?: string;
}

export function LiquidFilterBar<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
  pillRadiusClass = "rounded-xl",
}: LiquidFilterBarProps<T>) {
  const dragRail = useDragRail<HTMLDivElement>();
  const buttonRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<{ x: number; w: number; h: number; y: number } | null>(
    null,
  );

  const measure = useCallback(() => {
    const rail = dragRail.ref.current;
    const activeBtn = buttonRefs.current.get(value);
    if (!rail || !activeBtn) return;

    const railRect = rail.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (btnRect.width <= 0 || btnRect.height <= 0) {
      setIndicator(null);
      return;
    }

    setIndicator({
      x: btnRect.left - railRect.left + rail.scrollLeft,
      y: btnRect.top - railRect.top + rail.scrollTop,
      w: btnRect.width,
      h: btnRect.height,
    });
  }, [dragRail.ref, value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => measure();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);

  return (
    <div
      ref={dragRail.ref}
      role="group"
      aria-label={ariaLabel}
      onPointerDown={dragRail.onPointerDown}
      onPointerMove={dragRail.onPointerMove}
      onPointerUp={dragRail.onPointerUp}
      onPointerLeave={dragRail.onPointerLeave}
      onPointerCancel={dragRail.onPointerCancel}
      className={cn(
        "relative flex cursor-grab items-center gap-2 overflow-x-auto pb-1 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {indicator && (
        <span
          aria-hidden="true"
          className={cn("liquid-pill-indicator z-0", pillRadiusClass)}
          style={{
            height: `${indicator.h}px`,
            transform: `translate3d(${indicator.x.toFixed(1)}px, ${indicator.y.toFixed(1)}px, 0) scaleX(${(indicator.w / 100).toFixed(4)})`,
          }}
        />
      )}

      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              if (el) buttonRefs.current.set(opt.value, el);
              else buttonRefs.current.delete(opt.value);
            }}
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (dragRail.wasDragged()) return;
              onChange(opt.value);
            }}
            className={cn(
              "relative z-10 min-h-11 shrink-0 px-4 font-display text-xs font-semibold tracking-[0.06em] whitespace-nowrap transition-colors duration-200",
              pillRadiusClass,
              active
                ? indicator
                  ? "text-primary-foreground"
                  : "bg-primary text-primary-foreground"
                : "border border-border bg-card/85 text-foreground hover:border-border-hover hover:text-primary",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
