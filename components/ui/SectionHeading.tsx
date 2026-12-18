import type { L } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Accent, T } from "./T";
import { cn } from "@/lib/utils";

type Props = {
  number?: string;
  label?: L;
  title: L;
  intro?: L;
  align?: "left" | "center";
  invert?: boolean; // on dark ink backgrounds
  className?: string;
  id?: string;
};

export function SectionLabel({ number, label, invert }: { number?: string; label?: L; invert?: boolean }) {
  if (!number && !label) return null;
  return (
    <p
      className={cn(
        "mb-5 inline-flex items-center gap-3 text-[0.78rem] font-medium uppercase tracking-[0.22em]",
        invert ? "text-white/70" : "text-muted"
      )}
    >
      {number && <span className={invert ? "text-white" : "text-brand dark:text-accent"}>{number}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      {label && <T v={label} />}
    </p>
  );
}

export function SectionHeading({ number, label, title, intro, align = "left", invert, className, id }: Props) {
  return (
    <Reveal className={cn("relative", align === "center" && "mx-auto text-center", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "glow-red pointer-events-none absolute -top-16 h-56 w-[28rem] max-w-full",
          align === "center" ? "left-1/2 -translate-x-1/2" : "-left-24"
        )}
      />
      <div className="relative @container">
        <SectionLabel number={number} label={label} invert={invert} />
        <h2 id={id} className={cn("heading-fit text-h2 font-display font-medium text-balance", invert ? "text-white" : "text-fg")}>
          <Accent v={title} />
        </h2>
        {intro && (
          <p className={cn("mt-5 max-w-xl text-lg text-pretty", align === "center" && "mx-auto", invert ? "text-white/75" : "text-muted")}>
            <T v={intro} />
          </p>
        )}
      </div>
    </Reveal>
  );
}
