import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accent, T } from "@/components/ui/T";
import { blurDataURL, cn } from "@/lib/utils";
import WeeklySchedule from "./WeeklySchedule";

/* Bento placement (lg, 4 cols × 3 rows): 1 large, 2 tall, 3 small */
const bento = [
  "lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-2", // large
  "lg:col-start-3 lg:row-start-1 lg:row-span-2", // tall
  "lg:col-start-4 lg:row-start-1", // small
  "lg:col-start-4 lg:row-start-2 lg:row-span-2", // tall
  "lg:col-start-1 lg:row-start-3", // small
  "lg:col-start-2 lg:col-span-2 lg:row-start-3", // small (wide)
];

export default function Ministries() {
  const { ministries } = site;

  return (
    <section id="ministries" aria-labelledby="ministries-title" className="section-y relative bg-surface-2/60 dark:bg-surface/40">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="ministries-title" number={ministries.number} label={ministries.label} title={ministries.title} intro={ministries.intro} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h3 className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
                <T v={ministries.weeklyTitle} />
              </h3>
            </Reveal>
            <WeeklySchedule />
          </div>
        </div>

        <Reveal className="mt-28 md:mt-36">
          <h3 className="text-h2 font-display font-medium">
            <Accent v={ministries.ourTitle} />
          </h3>
        </Reveal>

        <ul className="mt-10 grid auto-rows-[minmax(17rem,auto)] gap-4 md:grid-cols-2 lg:auto-rows-[minmax(14.5rem,auto)] lg:grid-cols-4">
          {ministries.list.map((m, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 0.08} amount={0.2} className={cn("relative", bento[i], i === 0 && "md:col-span-2 md:row-span-2", i === 5 && "md:col-span-2")}>
              <a
                href="#contact"
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-ink text-white shadow-soft transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
              >
                <Image
                  src={m.image}
                  alt={m.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"}
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                <span className={cn("relative flex items-end justify-between gap-3", i === 0 ? "p-6 md:p-8" : "p-5 xl:p-6")}>
                  <span className="min-w-0">
                    <span className={cn("block font-display font-medium tracking-tight", i === 0 ? "text-3xl md:text-5xl" : "text-xl xl:text-2xl")}>
                      <T v={m.title} />
                    </span>
                    <span className={cn("mt-1.5 block text-white/80", i === 0 ? "max-w-md md:text-lg" : "text-sm")}>
                      <T v={m.text} />
                    </span>
                  </span>
                  {i === 0 && <CardArrow />}
                </span>
                {/* Smaller cards: arrow in the top corner so the text gets the full card width */}
                {i !== 0 && <CardArrow className="absolute right-4 top-4 md:right-5 md:top-5" />}
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CardArrow({ className }: { className?: string }) {
  return (
    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-ink", className)}>
      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </span>
  );
}
