"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/utils";

const round =
  "relative inline-flex h-11 min-w-11 items-center justify-center rounded-full text-sm font-medium transition-colors duration-200";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? t(site.ui.themeLight) : t(site.ui.themeDark)}
      className={cn(round, className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          className="inline-flex"
        >
          {dark ? <Sun className="h-[18px] w-[18px]" aria-hidden="true" /> : <Moon className="h-[18px] w-[18px]" aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "en" ? "தமிழில் பார்க்க (Switch to Tamil)" : "Switch to English"}
      className={cn(round, "px-3", className)}
    >
      <span lang={lang === "en" ? "ta" : "en"}>{lang === "en" ? site.ui.language.en : site.ui.language.ta}</span>
    </button>
  );
}
