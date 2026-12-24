"use client";

import { Kalam } from "next/font/google";
import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const hand = Kalam({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap", preload: false });

const rows = [
  { w: "1", open: "12,000", inn: "11,500", out: "9,000", close: "14,500", owed: "4,000" },
  { w: "2", open: "14,500", inn: "8,200", out: "10,400", close: "12,300", owed: "5,500" },
  { w: "3", open: "12,300", inn: "13,600", out: "15,900", close: "10,000", owed: "7,200" },
  { w: "4", open: "10,000", inn: "11,700", out: "13,200", close: "8,500", owed: "9,000" },
];

/* Every line of writing is 2.5rem tall, the same as the ruling, so the words sit on the lines. */
const ruled = {
  backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent calc(2.5rem - 1px), rgba(7,26,52,0.16) calc(2.5rem - 1px), rgba(7,26,52,0.16) 2.5rem)",
  backgroundPositionY: "1.25rem",
};

/* 4. Saturday: her own notebook, open at one month. The sheet is on the left page, what she noticed is on the right, and the last figure is circled in red. */
export function TLSaturday() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const head = "h-20 pb-1.5 pl-1.5 text-right align-bottom text-[0.82rem] font-normal leading-[1.15] sm:pl-4 sm:text-base sm:leading-tight";
  const cell = "h-10 whitespace-nowrap p-0 pl-1.5 text-right align-bottom text-[1.02rem] leading-10 sm:pl-4 sm:text-[1.35rem]";
  const write = (i: number) => ({ initial: { opacity: reduced ? 1 : 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "-10% 0px" }, transition: { duration: 0.6, delay: reduced ? 0 : 0.3 + i * 0.25 } });
  return (
    <section aria-label={t("The weekly cash sheet")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Every Saturday" title="Twenty Minutes With a Notebook" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The accounts your CA prepares come too late to change anything. One line a week comes in time. This is a sample month from a small unit that collected ₹45,000.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className={`relative ${hand.className} text-[#071a34]`}>
          <span aria-hidden className="absolute -bottom-2.5 -left-1.5 -right-1.5 top-2 rounded-xl bg-crimson shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:-left-2.5 sm:-right-2.5" />
          <span aria-hidden className="absolute -bottom-1 left-0.5 right-0.5 top-1 rounded-lg bg-[#d6d3cc]" />
          <div className="relative grid overflow-hidden rounded-lg bg-paper lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="relative pb-5 pl-11 pr-3 pt-5 sm:pl-20 sm:pr-8 lg:pr-12" style={ruled}>
              <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-crimson/55 sm:left-16" />
              <p className="flex h-10 items-end justify-between gap-4 text-lg font-bold leading-10 sm:text-2xl">
                {t("Money this month")} <span className="text-base font-normal sm:text-lg">{t("all in ₹")}</span>
              </p>
              <table className="-ml-8 w-[calc(100%+2rem)] border-separate border-spacing-0 sm:-ml-12 sm:w-[calc(100%+3rem)]">
                <caption className="sr-only">{t("Sample weekly cash sheet for one month, in rupees")}</caption>
                <thead>
                  <tr>
                    <th scope="col" className="h-20 w-8 pb-1.5 text-left align-bottom text-[0.82rem] font-normal leading-tight sm:w-12 sm:text-base"><span aria-hidden>{t("Wk")}</span><span className="sr-only">{t("Week")}</span></th>
                    <th scope="col" className={`${head} max-sm:hidden`}>{t("At the start")}</th>
                    <th scope="col" className={head}>{t("Came in")}</th>
                    <th scope="col" className={head}>{t("Went out")}</th>
                    <th scope="col" className={`${head} !font-bold`}>{t("Left on Saturday")}</th>
                    <th scope="col" className={head}>{t("Customers owe")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <motion.tr key={r.w} {...write(i)}>
                      <th scope="row" className="h-10 p-0 text-left align-bottom text-[1.1rem] font-bold leading-10 sm:text-[1.35rem]">{r.w}</th>
                      <td className={`${cell} max-sm:hidden`}>{r.open}</td>
                      <td className={cell}>{r.inn}</td>
                      <td className={cell}>{r.out}</td>
                      <td className={`${cell} font-bold`}>
                        <span className={`relative inline-block ${i === 3 ? "text-crimson" : ""}`}>
                          {r.close}
                          {i === 3 && (
                            <svg aria-hidden viewBox="0 0 120 56" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-2 -bottom-1 -top-0.5 h-[calc(100%+0.35rem)] w-[calc(100%+1rem)] overflow-visible sm:-inset-x-3.5 sm:w-[calc(100%+1.75rem)]">
                              <motion.path d="M72 5C40 1 6 9 5 28c-1 17 30 25 60 23 30-2 52-11 50-26C113 10 84 3 50 7" fill="none" stroke="#e5132b" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: reduced ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: reduced ? 0 : 1.6, ease: EASE }} />
                            </svg>
                          )}
                        </span>
                      </td>
                      <td className={cell}>{r.owed}</td>
                    </motion.tr>
                  ))}
                  <motion.tr {...write(4)}>
                    <th scope="row" className="h-20 p-0 text-left align-bottom text-[0.95rem] font-bold leading-10 sm:text-xl"><span className="sr-only">{t("Month total")}</span><span aria-hidden>=</span></th>
                    <td className="p-0 max-sm:hidden" />
                    <td className={`${cell} font-bold`}><span className="border-t-2 border-[#071a34] pt-1">45,000</span></td>
                    <td className={`${cell} font-bold`}><span className="border-t-2 border-[#071a34] pt-1">48,500</span></td>
                    <td className="p-0" />
                    <td className="p-0" />
                  </motion.tr>
                </tbody>
              </table>
            </div>

            <div className="relative pb-5 pl-11 pr-4 pt-5 sm:pl-20 sm:pr-8 lg:pl-12 lg:pr-10" style={ruled}>
              <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-crimson/55 sm:left-16 lg:hidden" />
              <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-14 hidden w-28 bg-[linear-gradient(to_right,transparent,rgba(7,26,52,0.2)_49%,rgba(7,26,52,0.34)_50%,rgba(7,26,52,0.16)_52%,transparent)] lg:block" />
              <motion.div {...write(5)}>
                <p className="text-lg font-bold leading-10 sm:text-2xl sm:leading-10">{t("What I noticed")}</p>
                <ul className="text-[1.08rem] leading-10 sm:text-[1.22rem] sm:leading-10">
                  <li>{t("A busy month, but I have")} <span className="font-bold text-crimson">{t("3,500 less")}</span> {t("than when it began.")}</li>
                  <li className="mt-10">{t("Customers owe me 5,000 more. If they had paid, I would be ahead.")}</li>
                  <li className="mt-10 font-bold underline decoration-crimson decoration-2 underline-offset-[6px]">{t("Monday: call the oldest three.")}</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-6 lg:grid-cols-3">
          <p className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Read the last two columns together.")}</span> {t("She began the month with ₹12,000 and ended a busy month with ₹8,500. In the same four weeks, the money customers owe grew from ₹4,000 to ₹9,000. The work was done and the money was earned. It had not reached her.")}</p>
          <p className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Write only what reached you.")}</span> {t("“Came in” means cash in hand or in the bank. A bill you have made is not money yet. “Went out” includes everything: stock, rent, wages, electricity, EMI and your own salary.")}</p>
          <p className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The lines must join.")}</span> {t("What was left this Saturday is where next week starts. If the two do not match, some money moved and nobody wrote it down. Find it on the same day, while you still remember.")}</p>
        </div>
      </motion.div>
    </section>
  );
}
