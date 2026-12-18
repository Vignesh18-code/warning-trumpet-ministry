"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin brand-red reading-progress bar at the very top of the page */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[linear-gradient(135deg,#D82318,#BA1B15)]"
      style={{ scaleX }}
    />
  );
}
