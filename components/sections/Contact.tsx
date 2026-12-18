import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyButton } from "@/components/ui/CopyButton";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { T } from "@/components/ui/T";
import { btn, card } from "@/lib/ui";
import { cn, whatsappLink } from "@/lib/utils";
import ContactForm from "./ContactForm";

export default function Contact() {
  const c = site.contactSection;
  const info = site.contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="contact-title" number={c.number} label={c.label} title={c.title} intro={c.intro} />

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              <li className={cn(card, "flex items-center gap-4 p-4 pr-3")}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand dark:bg-brand/15 dark:text-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">
                    <T v={c.phoneLabel} />
                  </span>
                  <a href={`tel:${info.phoneHref}`} className="font-medium hover:text-brand dark:hover:text-accent">
                    {info.phone}
                  </a>
                </span>
              </li>
              <li className={cn(card, "flex items-center gap-4 p-4 pr-3")}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand dark:bg-brand/15 dark:text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">
                    <T v={c.emailLabel} />
                  </span>
                  <a href={`mailto:${info.email}`} className="block font-medium [overflow-wrap:anywhere] hover:text-brand dark:hover:text-accent">
                    {info.email}
                  </a>
                </span>
                <CopyButton value={info.email} label="email" className="text-muted hover:bg-fg/5 hover:text-fg" />
              </li>
              <li className={cn(card, "flex items-center gap-4 p-4 pr-3")}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand dark:bg-brand/15 dark:text-accent">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">
                    <T v={c.hoursLabel} />
                  </span>
                  <span className="font-medium">
                    <T v={c.hours} />
                  </span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={whatsappLink(info.whatsapp, site.contactSection.greeting.en)} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}>
              <WhatsAppIcon className="h-5 w-5" />
              <T v={site.ui.chatWhatsapp} />
            </a>
            <a
              href={info.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(btn.outline, "relative isolate overflow-hidden")}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(45deg,#F77737,#E1306C,#833AB4)] text-white">
                <InstagramIcon className="h-4 w-4" />
              </span>
              <T v={site.ui.followInstagram} />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className={cn(card, "relative overflow-hidden p-6 md:p-10")}>
            <div aria-hidden="true" className="glow-red pointer-events-none absolute -right-20 -top-20 h-64 w-64" />
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
