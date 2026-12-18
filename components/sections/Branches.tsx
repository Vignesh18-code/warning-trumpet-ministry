import { Clock, MapPin, Navigation, PhoneCall } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";

export default function Branches() {
  const { branches } = site;
  return (
    <section id="branches" aria-labelledby="branches-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="branches-title" number={branches.number} label={branches.label} title={branches.title} intro={branches.intro} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {branches.list.map((b, i) => (
            <Reveal key={i} delay={i * 0.08} as="article" className="flex flex-col overflow-hidden rounded-3xl bg-surface p-3 shadow-soft">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-surface-2">
                {b.mapsEmbed ? (
                  <iframe
                    src={b.mapsEmbed}
                    title={`Map: ${b.name.en}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0 grayscale-[30%] dark:invert-[0.9] dark:hue-rotate-180"
                  />
                ) : (
                  <div className="map-grid absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span className="relative flex h-14 w-14 items-center justify-center">
                      <span className="motion-safe-only absolute inset-0 animate-pulse-ring rounded-full bg-brand/40" />
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-brand">
                        <MapPin className="h-6 w-6" />
                      </span>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-7">
                <h3 className="font-display text-3xl font-medium tracking-tight">
                  <T v={b.name} />
                </h3>
                <ul className="mt-5 space-y-3 text-muted">
                  <li className="flex gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand dark:text-accent" aria-hidden="true" />
                    <span>
                      <T v={b.address} />
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-brand dark:text-accent" aria-hidden="true" />
                    <span>
                      <T v={b.serviceTime} />
                    </span>
                  </li>
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-7">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.primary, "flex-1")}>
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <T v={site.ui.directions} />
                  </a>
                  <a href={`tel:${b.phoneHref}`} className={cn(btn.outline, "flex-1")} aria-label={`Call ${b.name.en} — ${b.phone}`}>
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <T v={site.ui.call} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
