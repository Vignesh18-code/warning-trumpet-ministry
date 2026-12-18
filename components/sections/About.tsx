import Image from "next/image";
import { site } from "@/content/site";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { CountUp } from "@/components/motion/CountUp";
import { Marquee } from "@/components/motion/Marquee";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { Accent, T } from "@/components/ui/T";
import { Icon } from "@/components/ui/Icons";
import { blurDataURL, cn } from "@/lib/utils";
import { card } from "@/lib/ui";

export default function About() {
  const { about } = site;

  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-x">
        {/* Sticky split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="about-title" number={about.number} label={about.label} title={about.title} intro={about.intro} />
              <dl className="mt-10 grid grid-cols-3 gap-3">
                {about.stats.map((s, i) => (
                  <Reveal key={i} delay={i * 0.08} className={cn(card, "flex flex-col-reverse px-3 py-4 min-[400px]:p-4 sm:p-5 lg:p-4 xl:p-5")}>
                    <dt className="stat-label mt-1 text-xs text-muted sm:text-sm">
                      <T v={s.label} />
                    </dt>
                    <dd className="font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7 lg:pt-24">
            {about.cards.map((c, i) => (
              <Reveal key={i} className={cn(card, "group relative overflow-hidden p-7 md:p-10")}>
                <span aria-hidden="true" className="absolute right-6 top-6 font-display text-6xl leading-none text-fg/[0.05] md:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-tint text-brand transition-transform duration-300 ease-out-expo group-hover:scale-110 dark:bg-brand/15 dark:text-accent">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-h3 mt-6 font-display font-medium">
                  <T v={c.title} />
                </h3>
                <p className="mt-3 max-w-xl text-muted text-pretty">
                  <T v={c.text} />
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Senior pastor feature */}
        <div className="mt-28 grid items-center gap-10 md:mt-36 lg:grid-cols-12 lg:gap-16">
          <ImageReveal className="aspect-[4/5] rounded-[2rem] bg-surface-2 lg:col-span-5">
            <Image
              src={site.images.pastor}
              alt={about.pastor.photoAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="object-cover"
            />
          </ImageReveal>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel label={about.pastor.label} />
              <blockquote className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-normal italic leading-[1.15] tracking-tight text-balance">
                <span aria-hidden="true" className="mr-1 text-brand">“</span>
                <T v={about.pastor.quote} />
                <span aria-hidden="true" className="ml-1 text-brand">”</span>
              </blockquote>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-4 text-muted">
              {about.pastor.bio.map((p, i) => (
                <p key={i} className="text-pretty">
                  <T v={p} />
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-brand" />
              <span>
                <span className="block font-display text-2xl italic text-fg">
                  <T v={about.pastor.name} />
                </span>
                <span className="block text-sm text-muted">
                  <T v={about.pastor.role} />
                </span>
              </span>
            </Reveal>
          </div>
        </div>

        {/* Pastor & leaders — snap row */}
        <div className="mt-28 md:mt-36">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-h2 font-display font-medium">
                <Accent v={about.leadersTitle} />
              </h3>
              <p className="mt-2 text-muted">
                <T v={about.leadersSubtitle} />
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-10 !pr-0 md:!pr-[clamp(1rem,4vw,2.5rem)]">
        <RevealGroup
          as="div"
          className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pr-4 md:grid md:grid-cols-3 md:overflow-visible md:pr-1 lg:grid-cols-6"
        >
          {about.leaders.map((l, i) => (
            <RevealItem key={i} className="w-[70vw] max-w-[16rem] shrink-0 snap-start md:w-auto md:max-w-none">
              <figure className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-surface-2">
                  <Image
                    src={l.photo}
                    alt={`${l.name.en}, ${l.role.en}`}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 70vw"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 px-1">
                  <span className="block font-medium">
                    <T v={l.name} />
                  </span>
                  <span className="block text-sm text-muted">
                    <T v={l.role} />
                  </span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* Core values */}
      <div className="mt-28 md:mt-36">
        <div className="container-x">
          <Reveal>
            <h3 className="text-h2 font-display font-medium">
              <Accent v={about.valuesTitle} />
            </h3>
          </Reveal>
        </div>

        <Marquee className="mt-10 py-2" duration={50} label="Core values">
          {about.values.map((v, i) => (
            <span
              key={i}
              className="mr-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-surface px-5 py-3 text-sm font-medium shadow-soft"
            >
              <span className="font-display italic text-brand dark:text-accent">{String(i + 1).padStart(2, "0")}</span>
              <T v={v.title} />
            </span>
          ))}
        </Marquee>

        <RevealGroup as="div" amount={0.1} className="container-x mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v, i) => (
            <RevealItem
              key={i}
              className={cn(i === 0 && "md:col-span-2", i === 6 && "lg:col-span-2", i === 9 && "md:col-span-2 lg:col-span-1")}
            >
              <article
                className={cn(
                  card,
                  "group relative h-full overflow-hidden p-7 transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift",
                  i === 0 && "bg-brand text-white dark:bg-brand"
                )}
              >
                <span className={cn("font-display text-sm italic", i === 0 ? "text-white/80" : "text-brand dark:text-accent")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className={cn("mt-3 font-display font-medium tracking-tight", i === 0 ? "text-3xl md:text-4xl" : "text-xl")}>
                  <T v={v.title} />
                </h4>
                <p className={cn("mt-2 text-pretty", i === 0 ? "max-w-md text-white/85 md:text-lg" : "text-sm text-muted")}>
                  <T v={v.text} />
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
