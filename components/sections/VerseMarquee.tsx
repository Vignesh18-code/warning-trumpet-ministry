import { site } from "@/content/site";
import { Marquee } from "@/components/motion/Marquee";
import { T } from "@/components/ui/T";

/** Infinite Bible-verse ribbon between sections */
export default function VerseMarquee() {
  const item = (
    <span className="mr-10 inline-flex items-center gap-10 whitespace-nowrap font-display text-[clamp(1.75rem,4vw,3.5rem)] font-normal italic tracking-tight">
      <T v={site.verse.text} />
      <span className="font-sans text-sm not-italic uppercase tracking-[0.2em] text-white/70">
        <T v={site.verse.ref} />
      </span>
      <span aria-hidden="true" className="text-white/50">✦</span>
    </span>
  );
  return (
    <div className="bg-[linear-gradient(135deg,#D82318,#BA1B15)] py-6 text-white md:py-8">
      <Marquee duration={45} label={`${site.verse.text.en} — ${site.verse.ref.en}`}>
        {item}
        {item}
      </Marquee>
    </div>
  );
}
