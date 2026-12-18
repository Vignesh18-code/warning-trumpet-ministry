"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icons";
import { T } from "@/components/ui/T";
import { formatTimeRange, nowIn } from "@/lib/time";
import { cn } from "@/lib/utils";

export default function WeeklySchedule() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(nowIn(site.timeZone).day), []);

  // Both languages are rendered; CSS shows the active one (no re-render, no flash)
  const dayLabel = (d: (typeof site.ministries.weekly)[number]["day"]) =>
    d === "daily" ? site.ui.daily : { en: site.ui.weekdays.en[d], ta: site.ui.weekdays.ta[d] };

  return (
    <RevealGroup as="div" amount={0.15} className="relative">
      <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[2rem] before:top-6 before:w-px before:bg-line md:before:left-[2.5rem]">
        {site.ministries.weekly.map((s, i) => {
          const isToday = today !== null && s.day === today;
          return (
            <RevealItem as="li" key={i} className="relative">
              <div
                className={cn(
                  "grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 rounded-3xl p-3 pr-5 transition-colors duration-300 md:grid-cols-[auto_12.5rem_1fr] md:gap-x-6 md:p-4 md:pr-6",
                  isToday ? "bg-brand text-white shadow-brand" : "bg-surface shadow-soft"
                )}
              >
                <span
                  className={cn(
                    "relative flex h-10 w-10 items-center justify-center rounded-full md:h-12 md:w-12",
                    isToday ? "bg-white/20" : "bg-brand-tint text-brand dark:bg-brand/15 dark:text-accent"
                  )}
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] font-semibold leading-snug md:text-base">
                    <T v={dayLabel(s.day)} />
                    {isToday && (
                      <span className="rounded-full bg-white px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-brand-dark">
                        <T v={site.ui.today} />
                      </span>
                    )}
                  </span>
                  <span className={cn("mt-0.5 block whitespace-nowrap text-sm font-medium tabular-nums", isToday ? "text-white/90" : "text-fg/75")}>
                    <T v={{ en: formatTimeRange(s.start, s.end, "en"), ta: formatTimeRange(s.start, s.end, "ta") }} />
                  </span>
                </span>
                <span className="col-span-2 min-w-0 md:col-span-1">
                  <span className="block font-display text-xl font-medium tracking-tight">
                    <T v={s.title} />
                  </span>
                  <span className={cn("block text-sm", isToday ? "text-white/85" : "text-muted")}>
                    <T v={s.text} />
                  </span>
                </span>
              </div>
            </RevealItem>
          );
        })}
      </ol>
    </RevealGroup>
  );
}
