import Image from "next/image";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/ui/Icons";
import { Accent, T } from "@/components/ui/T";
import { formatTime } from "@/lib/time";
import { btn } from "@/lib/ui";
import { cn, whatsappLink } from "@/lib/utils";

export default function Footer() {
  const f = site.footer;
  const year = new Date().getFullYear();
  const social = [
    { href: whatsappLink(site.contact.whatsapp, site.contactSection.greeting.en), label: "WhatsApp", Icon: WhatsAppIcon },
    { href: site.contact.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.contact.youtube, label: "YouTube", Icon: YouTubeIcon },
  ];

  return (
    <footer className="relative">
      {/* CTA band */}
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#D82318,#BA1B15)] text-white">
        <div className="grain -z-10" aria-hidden="true" />
        <div aria-hidden="true" className="absolute -left-20 -top-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
          <Reveal>
            <SectionLabel number={f.number} label={site.ui.planVisit} invert />
            <h2 id="cta-title" className="text-h2 font-display font-medium text-balance">
              <Accent v={f.ctaTitle} className="font-display italic font-normal text-white underline decoration-white/40 decoration-2 underline-offset-[0.15em]" />
            </h2>
            <p className="mt-3 text-lg text-white/85">
              <T v={f.ctaText} />
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic>
              <a href="#branches" className={cn(btn.white, "group px-8 text-base")}>
                <T v={site.ui.planVisit} />
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      {/* Dark footer */}
      <div className="relative overflow-hidden bg-ink pb-28 text-white/75 md:pb-0">
        <div className="container-x grid gap-10 pt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <a href="#home" className="flex items-center gap-3 text-white">
              <Image src={site.images.logo} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
              <span className="font-display text-xl font-medium">
                <T v={site.name} />
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              <T v={f.about} />
            </p>
          </div>

          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className="text-sm font-medium uppercase tracking-[0.2em] text-white">
              <T v={f.quickLinks} />
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 text-sm">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-flex min-h-11 items-center hover:text-white">
                    <T v={n.label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-white">
              <T v={f.serviceTimes} />
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {site.ministries.weekly.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <span className="block text-white">
                    <T v={s.title} />
                  </span>
                  <span className="tabular-nums">
                    <span data-l="en">{s.day === "daily" ? site.ui.daily.en : site.ui.weekdays.en[s.day]} · {formatTime(s.start, "en")}</span>
                    <span data-l="ta" lang="ta">{s.day === "daily" ? site.ui.daily.ta : site.ui.weekdays.ta[s.day]} · {formatTime(s.start, "ta")}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-white">
              <T v={f.contactTitle} />
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <a href={`tel:${site.contact.phoneHref}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-11 items-center gap-2 break-all hover:text-white">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
            </ul>
            <ul className="mt-4 flex gap-2">
              {social.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-[transform,background-color] duration-200 ease-out-expo hover:-translate-y-0.5 hover:bg-brand"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x relative z-10 mt-14 flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {year} <T v={site.name} />. <T v={f.rights} />
          </p>
          <p>
            <T v={site.tagline} />
          </p>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center font-display text-[8.6vw] font-medium leading-none tracking-[-0.04em] text-white/[0.04]"
        >
          {site.name.en}
        </p>
      </div>
    </footer>
  );
}
