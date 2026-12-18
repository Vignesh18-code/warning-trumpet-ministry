"use client";

import { motion, useReducedMotion } from "motion/react";
import type { L } from "@/content/site";
import { splitAccent } from "@/lib/utils";
import { easeOutExpo } from "./ease";

/** Hero headline: each word rises and sharpens from a blur, 0.08s apart. */
export function WordReveal({ v, delay = 0.15, accentClassName }: { v: L; delay?: number; accentClassName?: string }) {
  const reduce = useReducedMotion();

  const render = (text: string) => {
    const words: { w: string; accent: boolean }[] = [];
    splitAccent(text).forEach((p) =>
      p.text
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => words.push({ w, accent: p.accent }))
    );
    return words.map(({ w, accent }, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
        <motion.span
          data-anim=""
          className={accent ? accentClassName ?? "inline-block font-display italic font-normal text-brand" : "inline-block"}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.55em", filter: "blur(10px)" }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: reduce ? 0.3 : 0.8, delay: delay + i * 0.08, ease: easeOutExpo }}
        >
          {w}
        </motion.span>
        {i < words.length - 1 && "\u00A0"}
      </span>
    ));
  };

  return (
    <>
      <span data-l="en">{render(v.en)}</span>
      <span data-l="ta" lang="ta">
        {render(v.ta)}
      </span>
    </>
  );
}
