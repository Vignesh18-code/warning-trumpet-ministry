import { Check } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import QrCard from "./QrCard";

export default function Offering() {
  const { offering } = site;
  return (
    <section id="offering" aria-labelledby="offering-title" className="section-y relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="glow-red absolute -right-40 top-0 -z-10 h-[40rem] w-[40rem]" />
      <div className="grain -z-10" aria-hidden="true" />
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="offering-title" number={offering.number} label={offering.label} title={offering.title} invert />
          <Reveal delay={0.1}>
            <blockquote className="mt-8 max-w-xl border-l-2 border-brand pl-5 font-display text-xl italic leading-relaxed text-white/85 md:text-2xl">
              <T v={offering.verse} />
              <footer className="mt-3 font-sans text-sm not-italic text-white/60">
                — <T v={offering.verseRef} />
              </footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-3">
              {offering.why.map((w, i) => (
                <li key={i} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <T v={w} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} y={40}>
          <QrCard />
        </Reveal>
      </div>
    </section>
  );
}
