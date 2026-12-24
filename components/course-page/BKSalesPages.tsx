"use client";

import type { ReactNode } from "react";
import { Kalam } from "next/font/google";
import { motion } from "motion/react";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { salesBook as book } from "./worksheet-books";

const hand = Kalam({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap", preload: false });
const PEN = `${hand.className} text-[1.2rem] leading-snug text-[#071a34] sm:text-[1.35rem]`;

/** Handwriting that is written from left to right when its sheet comes into view. The wrapper is never clipped, so the trigger always has a size. */
function Pen({ children, at = 0, className = "" }: { children: ReactNode; at?: number; className?: string }) {
  const { reduced } = useRise();
  return (
    <motion.span className={`block ${PEN} ${className}`} initial={reduced ? "done" : "blank"} whileInView="done" viewport={{ once: true, margin: "-12% 0px" }}>
      <motion.span
        className="block"
        variants={{
          blank: { clipPath: "inset(-30% 100% -30% 0%)" },
          done: { clipPath: "inset(-30% -4% -30% 0%)", transition: { duration: 0.9, delay: 0.15 + at * 0.22, ease: "easeInOut" } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

function Sheet({ title, ask, className = "", children }: { title: string; ask: string; className?: string; children: ReactNode }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <motion.li {...rise(0, 40)} className={`flex flex-col rounded-2xl bg-paper p-5 text-[#0b0a0d] ring-1 ring-veil/10 sm:p-7 ${className}`}>
      <h3 className="font-display text-[clamp(1.8rem,2.5vw,2.3rem)] leading-none tracking-wide">{t(title)}</h3>
      <p className="mt-2 text-sm leading-snug text-black/70">{t(ask)}</p>
      <div className="mt-5 flex flex-1 flex-col">{children}</div>
    </motion.li>
  );
}

/* 7. The sales book: six of its worksheets laid out together, already filled in by one shop owner. The printed questions stay still and the handwriting appears as you scroll. */
export function BKSalesPages() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const { funnel, objections, customers, rivals, known, plan } = book;
  return (
    <section aria-label={t("What is in the Sales and Marketing book")} className="pt-16 lg:pt-24">
      <SectionHeading kicker={book.kicker} title={book.title} aside={<p className="max-w-md text-base leading-relaxed text-mist">{t(book.intro)}</p>} />
      <ul className="gutter grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        <Sheet title={funnel.title} ask={funnel.ask} className="lg:col-span-5">
          <dl>
            {funnel.rows.map((r, i) => (
              <div key={r.k} className="flex items-baseline justify-between gap-4 border-b border-black/15 py-2">
                <dt className="text-base">{t(r.k)}</dt>
                <dd className="relative w-20 text-right">
                  <Pen at={i} className="!text-[1.7rem] !leading-none font-bold">
                    {r.n}
                  </Pen>
                  {r.mark && (
                    <svg aria-hidden viewBox="0 0 120 56" preserveAspectRatio="none" className="pointer-events-none absolute -right-3 -top-2 h-[calc(100%+0.9rem)] w-[4.6rem] overflow-visible">
                      <motion.path
                        d="M72 5C40 1 6 9 5 28c-1 17 30 25 60 23 30-2 52-11 50-26C113 10 84 3 50 7"
                        fill="none"
                        stroke="#e5132b"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-12% 0px" }}
                        transition={{ duration: 0.8, delay: reduced ? 0 : 1.5, ease: EASE }}
                      />
                    </svg>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-5">
            <Pen at={6}>{t(funnel.note)}</Pen>
          </div>
        </Sheet>

        <Sheet title={objections.title} ask={objections.ask} className="lg:col-span-7">
          <ol className="flex flex-1 flex-col justify-between">
            {objections.rows.map((o, i) => (
              <li key={o.says} className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-black/15 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <span className="text-base font-semibold leading-snug">&ldquo;{t(o.says)}&rdquo;</span>
                <Pen at={i * 1.6}>{t(o.answer)}</Pen>
              </li>
            ))}
          </ol>
        </Sheet>

        <Sheet title={customers.title} ask={customers.ask} className="lg:col-span-7">
          <ul className="grid flex-1 grid-cols-1 content-between sm:grid-cols-2 sm:gap-x-8">
            {customers.rows.map((c, i) => (
              <li key={c.who} className="border-t border-black/15 py-3.5">
                <span className="block text-sm text-black/70">{t(c.who)}</span>
                <Pen at={i}>{t(c.said)}</Pen>
              </li>
            ))}
          </ul>
        </Sheet>

        <Sheet title={rivals.title} ask={rivals.ask} className="lg:col-span-5">
          <dl className="flex flex-1 flex-col justify-between">
            {rivals.rows.map((r, i) => (
              <div key={r.k} className="border-t border-black/15 py-3.5">
                <dt className="text-sm text-black/70">{t(r.k)}</dt>
                <dd>
                  <Pen at={i * 1.4} className={r.key ? "font-bold" : ""}>
                    {t(r.v)}
                  </Pen>
                </dd>
              </div>
            ))}
          </dl>
        </Sheet>

        <Sheet title={plan.title} ask={plan.ask} className="md:col-span-2 lg:col-span-12">
          <ol className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
            {plan.weeks.map((w, i) => (
              <li key={w} className="border-t border-black/15 py-3.5">
                <span className="block text-sm text-black/70">{t(`Week ${i + 1}`)}</span>
                <Pen at={i * 1.4}>{t(w)}</Pen>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-black/15 pt-4 sm:flex sm:items-baseline sm:gap-6">
            <span className="block shrink-0 text-base font-semibold">{t(known.ask)}</span>
            <Pen at={6} className="mt-1 font-bold sm:mt-0">
              {t(known.line)}
            </Pen>
          </p>
        </Sheet>
      </ul>
      <p className="gutter mt-4 text-sm text-mist">{t(book.note)}</p>
    </section>
  );
}
