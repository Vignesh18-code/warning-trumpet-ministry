"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { Plus } from "lucide-react";
import { asset } from "@/lib/asset";
import { site, type GalleryTag } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { easeOutExpo } from "@/components/motion/ease";
import { blurDataURL, cn } from "@/lib/utils";

type Filter = "all" | GalleryTag;

export default function Gallery() {
  const { gallery } = site;
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState(-1);
  const reduce = useReducedMotion();
  const lenis = useLenis();

  const items = useMemo(() => (filter === "all" ? gallery.images : gallery.images.filter((g) => g.tag === filter)), [filter, gallery.images]);
  const slides = items.map((g) => ({ src: asset(g.src), width: g.width, height: g.height, alt: g.alt, description: g.alt }));

  const chips: { id: Filter; label: typeof site.ui.all }[] = [{ id: "all", label: site.ui.all }, ...gallery.filters];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y relative bg-surface-2/60 dark:bg-surface/40">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="gallery-title" number={gallery.number} label={gallery.label} title={gallery.title} />
          <div role="group" aria-label="Filter photos" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
            {chips.map((c) => {
              const on = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c.id)}
                  className={cn(
                    "relative min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors duration-200",
                    on ? "text-white" : "text-muted hover:text-fg"
                  )}
                >
                  {on && (
                    <motion.span layoutId="gallery-chip" className="absolute inset-0 -z-0 rounded-full bg-ink dark:bg-brand" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">
                    <T v={c.label} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((g, i) => (
              <motion.button
                key={g.src}
                type="button"
                data-anim=""
                onClick={() => setIndex(i)}
                aria-label={`Open photo: ${g.alt}`}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-[2rem] bg-surface shadow-soft"
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: easeOutExpo }}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,transform] duration-300 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                >
                  <Plus className="h-5 w-5" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Captions, Counter]}
        captions={{ descriptionTextAlign: "center" }}
        on={{ entered: () => lenis?.stop(), exited: () => lenis?.start() }}
        animation={reduce ? { fade: 0, swipe: 0 } : { fade: 300, swipe: 400 }}
        controller={{ closeOnBackdropClick: true }}
      />
    </section>
  );
}
