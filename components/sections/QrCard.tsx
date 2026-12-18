"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { CopyButton } from "@/components/ui/CopyButton";
import { T } from "@/components/ui/T";
import { btn } from "@/lib/ui";
import { cn, upiLink } from "@/lib/utils";

/** Floating giving card — QR tilts subtly in 3D on desktop */
export default function QrCard() {
  const { offering } = site;
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const tilt = fine && !reduce;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl @container md:p-8">
      {/* Side-by-side only when the card itself is wide enough */}
      <div className="grid gap-8 @md:grid-cols-[auto_1fr] @md:items-center">
        <div style={{ perspective: 800 }} className="mx-auto">
          <motion.div
            onPointerMove={(e) => {
              if (!tilt) return;
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            style={tilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
            className="rounded-3xl bg-white p-4 shadow-2xl"
          >
            <Image src={site.images.qr} alt={`UPI QR code to give to ${site.name.en}`} width={200} height={200} className="h-44 w-44 md:h-48 md:w-48" />
          </motion.div>
        </div>
        <div className="text-center @md:text-left">
          <h3 className="font-display text-2xl font-medium text-white">
            <T v={offering.qrTitle} />
          </h3>
          <p className="mt-1 text-sm text-white/70">
            <T v={offering.qrText} />
          </p>
          <p className="mt-4 inline-flex max-w-full items-center gap-1 rounded-full bg-white/10 py-1 pl-4 pr-1 text-sm text-white">
            <span className="whitespace-nowrap font-medium">{offering.upiId}</span>
            <CopyButton value={offering.upiId} label="UPI ID" className="h-9 w-9 hover:bg-white/15" />
          </p>
          <a href={upiLink(offering.upiId, offering.upiName)} className={cn(btn.primary, "mt-4 w-full md:hidden")}>
            <T v={offering.payUpi} />
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          <T v={offering.bankTitle} />
        </h3>
        <dl className="mt-3 divide-y divide-white/10">
          {offering.bank.map((row) => (
            <div key={row.label.en} className="flex flex-wrap items-center justify-between gap-x-3 py-1.5">
              <dt className="shrink-0 text-sm text-white/65">
                <T v={row.label} />
              </dt>
              <dd className="ml-auto flex min-w-0 items-center gap-1 text-right font-medium tracking-wide text-white">
                {/* Never truncate bank details: wrap at spaces instead */}
                <span className="break-words">{row.value}</span>
                <CopyButton value={row.value} label={t(row.label)} className="hover:bg-white/15" />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-white/65">
          <T v={offering.note} />
        </p>
      </div>
    </div>
  );
}
