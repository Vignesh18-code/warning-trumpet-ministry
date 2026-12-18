import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite CSS marquee (transform only). Pauses on hover/focus and stops
 * entirely for prefers-reduced-motion (see globals.css).
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
  label,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn("marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", className)}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div
        className="marquee-track flex w-max shrink-0 animate-marquee"
        style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
