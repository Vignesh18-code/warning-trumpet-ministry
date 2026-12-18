"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { LangToggle, ThemeToggle } from "@/components/ui/Toggles";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { T } from "@/components/ui/T";
import { Magnetic } from "@/components/motion/Magnetic";
import { easeOutExpo } from "@/components/motion/ease";
import { btn } from "@/lib/ui";
import { cn, whatsappLink } from "@/lib/utils";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  // Glass background after 40px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is in view
  useEffect(() => {
    const els = site.nav.map((n) => document.querySelector<HTMLElement>(n.href)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile overlay: lock scroll, trap focus, Esc closes
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const first = overlay.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && overlay.current) {
        const f = [...overlay.current.querySelectorAll<HTMLElement>("a,button")];
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      menuBtn.current?.focus();
    };
  }, [open, lenis]);

  const go = (href: string) => {
    setOpen(false);
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo(href); // CSS scroll-padding-top supplies the header offset
      else document.querySelector(href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", href);
    }, 60);
  };

  const onDark = !scrolled; // transparent over the dark hero photo

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-brand px-5 py-3 font-medium text-white transition-transform focus:translate-y-0"
      >
        <T v={site.ui.skip} />
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4">
        <motion.nav
          aria-label="Main"
          animate={{ y: scrolled ? -4 : 0, scale: scrolled ? 0.985 : 1 }}
          transition={{ duration: 0.4, ease: easeOutExpo }}
          className={cn(
            "relative mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pl-2 pr-1.5 2xl:max-w-6xl",
            onDark ? "text-white" : "text-fg"
          )}
        >
          {/* glass layer fades in on scroll (opacity/transform only) */}
          <motion.div
            aria-hidden="true"
            className="glass absolute inset-0 -z-10 rounded-full shadow-soft"
            initial={false}
            animate={{ opacity: scrolled ? 1 : 0 }}
            transition={{ duration: 0.35 }}
          />

          <a href="#home" onClick={(e) => (e.preventDefault(), go("#home"))} className="flex min-w-12 items-center gap-2.5 rounded-full py-1 pl-1 pr-3">
            <Image src={site.images.logo} alt="" width={40} height={40} priority className="h-10 w-10 shrink-0 rounded-full" />
            <span className="nav-name truncate text-[0.95rem] font-semibold tracking-tight xl:sr-only 2xl:not-sr-only">
              <T v={site.name} />
            </span>
          </a>

          <ul className="nav-links hidden items-center xl:flex">
            {site.nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => (e.preventDefault(), go(item.href))}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-sm font-medium transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className={cn("absolute inset-0 -z-10 rounded-full", onDark ? "bg-white/15" : "bg-brand/10 dark:bg-white/10")}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <T v={item.label} />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-0.5">
            <LangToggle className={onDark ? "hover:bg-white/15" : "hover:bg-fg/5"} />
            <ThemeToggle className={cn("hidden sm:inline-flex", onDark ? "hover:bg-white/15" : "hover:bg-fg/5")} />
            <Magnetic className="ml-1 hidden md:inline-flex">
              <a href="#branches" onClick={(e) => (e.preventDefault(), go("#branches"))} className={cn(btn.primary, "min-h-11 whitespace-nowrap px-5 py-2.5 text-sm")}>
                <T v={site.ui.planVisit} />
              </a>
            </Magnetic>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t(site.ui.menu)}
              className={cn("nav-burger inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden", onDark ? "hover:bg-white/15" : "hover:bg-fg/5")}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlay}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t(site.ui.menu)}
            data-lenis-prevent
            className="fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-bg text-fg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
          >
            <div aria-hidden="true" className="glow-red pointer-events-none absolute -right-24 -top-24 h-96 w-96" />
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="flex items-center gap-2.5 font-semibold">
                <Image src={site.images.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-full" />
                <T v={site.name} />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t(site.ui.close)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface shadow-soft"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-6 pt-8">
              <ul className="space-y-1">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: reduce ? 0 : 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.6, ease: easeOutExpo }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => (e.preventDefault(), go(item.href))}
                      className={cn(
                        "flex items-baseline gap-4 py-2 font-display text-[2.4rem] leading-tight tracking-tight",
                        active === item.href.slice(1) ? "text-brand" : "text-fg"
                      )}
                    >
                      <span className="font-sans text-xs font-medium tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <T v={item.label} />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="space-y-3 px-5 pb-8 pt-6"
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: easeOutExpo }}
            >
              <div className="flex items-center gap-2">
                <LangToggle className="bg-surface shadow-soft" />
                <ThemeToggle className="bg-surface shadow-soft" />
              </div>
              <a href={whatsappLink(site.contact.whatsapp, t(site.contactSection.greeting))} target="_blank" rel="noopener noreferrer" className={cn(btn.whatsapp, "w-full")}>
                <WhatsAppIcon className="h-5 w-5" />
                <T v={site.ui.chatWhatsapp} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
