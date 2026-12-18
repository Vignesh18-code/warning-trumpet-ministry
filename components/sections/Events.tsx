"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { CalendarPlus, Clock } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { formatTimeRange, googleCalendarLink, nextNthWeekday } from "@/lib/time";
import { blurDataURL, cn } from "@/lib/utils";

type Next = ReturnType<typeof nextNthWeekday>;

export default function Events() {
  const { events } = site;
  const { lang, t } = useLang();
  const [dates, setDates] = useState<Next[] | null>(null);

  useEffect(() => {
    setDates(events.list.map((e) => nextNthWeekday(e.nth, e.day, e.end, site.timeZone)));
  }, [events.list]);

  const nextIndex = useMemo(() => {
    if (!dates) return -1;
    let best = 0;
    dates.forEach((d, i) => {
      if (d.sortKey < dates[best].sortKey) best = i;
    });
    return best;
  }, [dates]);

  const month = (m: number) =>
    new Intl.DateTimeFormat(lang === "ta" ? "ta-IN" : "en-IN", { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2000, m, 1)));

  return (
    <section id="events" aria-labelledby="events-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="events-title" number={events.number} label={events.label} title={events.title} intro={events.intro} />
      </div>

      <RevealGroup
        as="ul"
        amount={0.15}
        className="no-scrollbar container-x mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
      >
        {events.list.map((e, i) => {
          const d = dates?.[i];
          const isNext = i === nextIndex;
          const location = site.branches.list[0] ? t(site.branches.list[0].address) : "";
          return (
            <RevealItem as="li" key={i} className="w-[82vw] max-w-sm shrink-0 snap-center sm:w-[60vw] md:w-[44vw] lg:w-auto lg:max-w-none">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-soft transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={e.image}
                    alt={e.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 82vw"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  {/* Date block */}
                  <div className="absolute left-4 top-4 flex min-w-[4.5rem] flex-col items-center rounded-2xl bg-surface px-3 py-2 text-fg shadow-soft">
                    {d ? (
                      <>
                        <span className="font-display text-3xl font-medium leading-none tabular-nums">{d.date}</span>
                        <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand dark:text-accent">{month(d.month)}</span>
                      </>
                    ) : (
                      <span className="py-1 text-xs font-semibold text-brand dark:text-accent">
                        <T v={e.when} />
                      </span>
                    )}
                  </div>
                  {isNext && (
                    <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="motion-safe-only absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-80" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                      </span>
                      <T v={site.ui.next} />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand dark:text-accent">
                    <T v={e.when} />
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">
                    <T v={e.title} />
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      {formatTimeRange(e.start, e.end, lang)}
                    </span>
                  </p>
                  <p className="mt-3 text-muted text-pretty">
                    <T v={e.text} />
                  </p>
                  {d && (
                    <a
                      href={googleCalendarLink({
                        title: `${t(e.title)} · ${t(site.name)}`,
                        details: t(e.text),
                        location,
                        year: d.year,
                        month: d.month,
                        date: d.date,
                        start: e.start,
                        end: e.end,
                        nth: e.nth,
                        weekday: e.day,
                        timeZone: site.timeZone,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full pt-5 text-sm font-medium text-fg underline-offset-4 hover:text-brand hover:underline dark:hover:text-accent"
                      )}
                    >
                      <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                      <T v={site.ui.addToCalendar} />
                    </a>
                  )}
                </div>
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
