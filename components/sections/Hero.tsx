"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { WordReveal } from "@/components/motion/WordReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { easeOutExpo } from "@/components/motion/ease";
import { Icon, YouTubeIcon } from "@/components/ui/Icons";
import { T } from "@/components/ui/T";
import { btn } from "@/lib/ui";
import { blurDataURL, cn } from "@/lib/utils";
import { formatCountdown, untilWeekly } from "@/lib/time";

function Countdown() {
  const { t } = useLang();
  const [state, setState] = useState<{ live: boolean; minutes: number } | null>(null);

  useEffect(() => {
    const { day, start, end } = site.mainService;
    const tick = () => setState(untilWeekly(day, start, end, site.timeZone));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-2 pl-3 pr-4 text-sm font-medium text-white backdrop-blur-xl">
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="motion-safe-only absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
      </span>
      {state === null ? (
        <T v={site.hero.strip[0].value} />
      ) : state.live ? (
        <span>{t(site.ui.liveNow)}</span>
      ) : (
        <span aria-live="polite">
          {t(site.ui.nextService)}{" "}
          <span className="tabular-nums">
            {formatCountdown(state.minutes, { d: t(site.ui.daysShort), h: t(site.ui.hoursShort), m: t(site.ui.minutesShort) })}
          </span>
        </span>
      )}
    </p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.35]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: easeOutExpo },
  });

  return (
    <section ref={ref} id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      {/* Background photo with slow parallax */}
      <motion.div className="absolute inset-0 -z-20 will-change-transform" style={reduce ? undefined : { y, scale: 1.12 }}>
        <Image
          src={site.images.hero}
          alt={site.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" />
      <div aria-hidden="true" className="glow-red absolute -left-40 bottom-10 -z-10 h-[34rem] w-[34rem] opacity-80" />
      <div className="grain -z-10" aria-hidden="true" />

      <motion.div style={reduce ? undefined : { opacity: fade }} className="container-x flex flex-1 flex-col justify-end pb-6 pt-32 md:pb-10">
        <motion.div data-anim="" {...enter(0)}>
          <Countdown />
        </motion.div>

        <h1 id="hero-title" className="text-h1 mt-6 max-w-5xl font-display font-medium text-balance">
          <WordReveal v={site.hero.headline} delay={0.15} />
        </h1>

        <motion.p data-anim="" {...enter(0.55)} className="mt-6 max-w-xl text-lg text-pretty text-white/80 md:text-xl">
          <T v={site.hero.welcome} />
        </motion.p>

        <motion.div data-anim="" {...enter(0.7)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Magnetic>
            <a href="#branches" className={cn(btn.primary, "group w-full px-7 sm:w-auto")}>
              <T v={site.ui.planYourVisit} />
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Magnetic>
          <a href={site.contact.youtube} target="_blank" rel="noopener noreferrer" className={cn(btn.glassDark, "px-7")}>
            <YouTubeIcon className="h-5 w-5" />
            <T v={site.ui.watchOnline} />
          </a>
        </motion.div>

        {/* Floating glass info strip */}
        <motion.ul
          data-anim=""
          {...enter(0.9)}
          className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl sm:grid-cols-3 md:mt-16"
        >
          {site.hero.strip.map((item) => (
            <li key={item.icon} className="flex items-center gap-4 bg-ink/20 px-5 py-4 md:px-6 md:py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-[0.18em] text-white/65">
                  <T v={item.label} />
                </span>
                <span className="block font-medium">
                  <T v={item.value} />
                </span>
              </span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white lg:flex"
        aria-label="Scroll to About"
      >
        <span className="[writing-mode:vertical-rl]">
          <T v={site.ui.scroll} />
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-white/25">
          <span className="motion-safe-only absolute inset-x-0 top-0 h-4 animate-scroll-cue bg-white" />
        </span>
      </a>
    </section>
  );
}
