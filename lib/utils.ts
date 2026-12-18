import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge our custom fluid font sizes so they aren't dropped as colours
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["h1", "h2", "h3"] }] } },
});

/** shadcn/ui-style class name helper */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** wa.me link with an optional pre-filled message */
export function whatsappLink(number: string, message?: string) {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** upi:// deep link that opens the visitor's UPI app (mobile) */
export function upiLink(upiId: string, name: string) {
  const params = new URLSearchParams({ pa: upiId, pn: name, cu: "INR" });
  return `upi://pay?${params.toString()}`;
}

/** Splits "A place to find *hope*" into plain and accent parts */
export function splitAccent(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), accent: true }
        : { text: part, accent: false }
    );
}

/** Tiny brand-tinted blur used as next/image placeholder for every photo */
export const blurDataURL =
  "data:image/svg+xml;base64," +
  (typeof Buffer !== "undefined"
    ? Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9dfd8"/><stop offset="1" stop-color="#d9c8bf"/></linearGradient></defs><rect width="8" height="8" fill="url(#g)"/></svg>`
      ).toString("base64")
    : "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNlOWRmZDgiLz48L3N2Zz4=");
