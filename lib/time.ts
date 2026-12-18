import type { Day } from "@/content/site";

/** Current weekday / time / date in the church's time zone */
export function nowIn(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return {
    day: wd,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    seconds: Number(get("second")),
    year: Number(get("year")),
    month: Number(get("month")) - 1,
    date: Number(get("day")),
  };
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Minutes until the next weekly occurrence, or live=true while it is running */
export function untilWeekly(day: Day, start: string, end: string, timeZone: string) {
  const now = nowIn(timeZone);
  const s = toMinutes(start);
  const e = toMinutes(end);
  const isToday = day === "daily" || day === now.day;
  if (isToday && now.minutes >= s && now.minutes < e) return { live: true, minutes: 0 };
  const targetDay = day === "daily" ? now.day : day;
  let diff = ((targetDay - now.day + 7) % 7) * 1440 + (s - now.minutes);
  if (diff <= 0) diff += day === "daily" ? 1440 : 7 * 1440;
  return { live: false, minutes: diff };
}

export function formatCountdown(totalMinutes: number, units: { d: string; h: string; m: string }) {
  const d = Math.floor(totalMinutes / 1440);
  const h = Math.floor((totalMinutes % 1440) / 60);
  const m = totalMinutes % 60;
  return [d ? `${d}${units.d}` : "", h || d ? `${h}${units.h}` : "", `${m}${units.m}`].filter(Boolean).join(" ");
}

/** Next date of e.g. "2nd Sunday of the month" that has not finished yet */
export function nextNthWeekday(nth: number, weekday: number, end: string, timeZone: string) {
  const now = nowIn(timeZone);
  for (let offset = 0; offset < 3; offset++) {
    const y = now.year + Math.floor((now.month + offset) / 12);
    const m = (now.month + offset) % 12;
    const firstDay = new Date(Date.UTC(y, m, 1)).getUTCDay();
    const date = 1 + ((weekday - firstDay + 7) % 7) + (nth - 1) * 7;
    const isPast =
      offset === 0 && (date < now.date || (date === now.date && now.minutes >= toMinutes(end)));
    if (!isPast) {
      const sortKey = Date.UTC(y, m, date);
      return { year: y, month: m, date, sortKey };
    }
  }
  return { year: now.year, month: now.month, date: now.date, sortKey: 0 };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Google Calendar "add event" link, repeating monthly on the nth weekday */
export function googleCalendarLink(opts: {
  title: string;
  details: string;
  location: string;
  year: number;
  month: number;
  date: number;
  start: string;
  end: string;
  nth: number;
  weekday: number;
  timeZone: string;
}) {
  const ymd = `${opts.year}${pad(opts.month + 1)}${pad(opts.date)}`;
  const hm = (t: string) => t.replace(":", "") + "00";
  const byday = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][opts.weekday];
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    details: opts.details,
    location: opts.location,
    dates: `${ymd}T${hm(opts.start)}/${ymd}T${hm(opts.end)}`,
    ctz: opts.timeZone,
    recur: `RRULE:FREQ=MONTHLY;BYDAY=${opts.nth}${byday}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * "9:00 AM" / "காலை 9:00" from "09:00".
 * Deterministic (no Intl) so server and browser render identical text.
 */
export function formatTime(hhmm: string, lang: "en" | "ta" = "en") {
  const [h, m] = hhmm.split(":").map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const clock = `${h12}:${String(m).padStart(2, "0")}`;
  if (lang === "en") return `${clock} ${h < 12 ? "AM" : "PM"}`;
  const period = h < 5 ? "இரவு" : h < 12 ? "காலை" : h < 16 ? "மதியம்" : h < 19 ? "மாலை" : "இரவு";
  return `${period} ${clock}`;
}

/** "9:00 AM – 11:00 AM" / "காலை 9:00 – 11:00" (Tamil drops a repeated period word) */
export function formatTimeRange(start: string, end: string, lang: "en" | "ta" = "en") {
  const a = formatTime(start, lang);
  const b = formatTime(end, lang);
  if (lang === "ta") {
    const [pa] = a.split(" ");
    const [pb, ...rest] = b.split(" ");
    if (pa === pb) return `${a} – ${rest.join(" ")}`;
  }
  return `${a} – ${b}`;
}
