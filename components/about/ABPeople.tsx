"use client";

import { useLanguage } from "@/app/i18n";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useDesktopLayout } from "@/components/home/fx";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { prints, roles } from "./data";

/* 5. People: named photo prints lie loose on one table. They can be picked up and moved; the one in hand comes to the top. */
export function ABPeople() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const wide = useDesktopLayout();
  const table = useRef<HTMLUListElement>(null);
  const [order, setOrder] = useState(prints.map((_, k) => k));
  const lift = (k: number) => setOrder((o) => [...o.filter((x) => x !== k), k]);
  return (
    <section aria-label={t("People and places")} className="overflow-clip pt-16 lg:pt-28">
      <SectionHeading
        kicker="People and places"
        title="The Rooms I Work In"
        aside={
          <Link href="/gallery" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone">
            {t("See all photos")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      <ul ref={table} className="gutter grid grid-cols-2 items-start gap-x-3 gap-y-5 lg:relative lg:block lg:h-[52rem]">
        {prints.map((p, k) => (
          <motion.li
            key={p.name}
            drag={wide}
            dragConstraints={table}
            dragElastic={0.12}
            dragTransition={{ power: 0.18, timeConstant: 180 }}
            onPointerDown={() => wide && lift(k)}
            initial={{ opacity: 0, scale: reduced ? 1 : 1.25, rotate: wide ? p.tilt * 3 : 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: wide ? p.tilt : p.tilt / 3 }}
            whileDrag={{ scale: 1.05, rotate: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.6, delay: reduced ? 0 : wide ? k * 0.12 : 0 }}
            style={{ zIndex: order.indexOf(k) + 1, ["--l" as string]: p.left, ["--t" as string]: p.top, ["--w" as string]: p.width }}
            className={`bg-paper p-2 pb-3 text-[#0b0a0d] shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:p-3 lg:absolute lg:left-(--l) lg:top-(--t) lg:w-(--w) lg:cursor-grab lg:active:cursor-grabbing ${p.span ?? ""}`}
          >
            <div className="relative" style={{ aspectRatio: p.shape }}>
              <Image src={p.img} alt={photoAlt(p.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} draggable={false} style={{ objectPosition: p.pos }} className="object-cover" />
            </div>
            <p className="px-1 pt-3 leading-tight">
              <span className="block text-base font-semibold lg:text-lg">{t(p.name)}</span>
              <span className="mt-0.5 block text-sm text-[#57555e]">{t(p.note)}</span>
            </p>
          </motion.li>
        ))}
      </ul>
      <motion.dl {...rise()} className="gutter mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
        {roles.map((r) => (
          <div key={r.org}>
            <dt className="font-display text-[1.8rem] leading-[0.95] tracking-wide text-bone">{t(r.org)}</dt>
            <dd className="mt-1.5 text-base leading-snug text-mist">{t(r.role)}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
