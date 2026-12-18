"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { T } from "@/components/ui/T";
import { btn } from "@/lib/ui";
import { cn, whatsappLink } from "@/lib/utils";

export default function FloatingActions() {
  const { t } = useLang();
  const [show, setShow] = useState(true);
  const lastY = useRef(0);

  // Mobile bar: hide while scrolling down, show while scrolling up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 8) return;
      setShow(y < lastY.current || y < 200);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = whatsappLink(site.contact.whatsapp, t(site.contactSection.greeting));

  return (
    <>
      {/* Desktop: round WhatsApp button */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(site.ui.chatWhatsapp)}
        className="group fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 ease-out-expo hover:scale-110 md:flex"
      >
        <span aria-hidden="true" className="motion-safe-only absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>

      {/* Mobile: sticky bottom bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-out-expo md:hidden",
          show ? "translate-y-0" : "translate-y-[120%]"
        )}
      >
        <div className="glass flex gap-2 rounded-full p-1.5 shadow-lift">
          <a href="#branches" className={cn(btn.primary, "flex-1 min-h-12 whitespace-nowrap px-3 text-sm")}>
            <T v={site.ui.planVisit} />
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={cn(btn.whatsapp, "flex-1 min-h-12 whitespace-nowrap px-3 text-sm")}>
            <WhatsAppIcon className="h-5 w-5" />
            <T v={site.ui.whatsapp} />
          </a>
        </div>
      </div>
    </>
  );
}
