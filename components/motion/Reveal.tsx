"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { easeOutExpo } from "./ease";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  amount?: number;
  className?: string;
  as?: "div" | "li" | "ul" | "ol" | "section" | "article" | "header";
};

/** Fade + rise when scrolled into view. Visible without JS (see noscript style in layout). */
export function Reveal({ children, delay = 0, y = 24, amount = 0.3, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      data-anim=""
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduce ? 0.3 : 0.7, delay, ease: easeOutExpo }}
    >
      {children}
    </M>
  );
}

/** Parent that staggers its <RevealItem> children by 0.08s */
export function RevealGroup({ children, className, amount = 0.2, as = "div" }: Omit<Props, "delay" | "y">) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </M>
  );
}

export function RevealItem({ children, className, as = "div" }: Pick<Props, "children" | "className" | "as">) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      data-anim=""
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 24 },
        show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.3 : 0.7, ease: easeOutExpo } },
      }}
    >
      {children}
    </M>
  );
}
