"use client";

import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { courses } from "@/components/home/sections/data";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const byId = (id: string) => courses.find((c) => c.id === id)!;

const steps = [
  { id: "business-canvas", stage: "Plan", text: "Business Canvas helps you see the business clearly." },
  { id: "business-1", stage: "Basics", text: "Business 1.0 fixes the foundations: customer, money, team and routine." },
  { id: "sales-marketing", stage: "Selling", text: "Sales & Marketing then brings in more customers to a business that can handle them." },
];

export default function CourseOrder() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const linkedin = byId("linkedin-growth");

  return (
    <section aria-label={t("The order matters")} className="pt-16">
      <SectionHeading
        kicker="If you take more than one course"
        title="The Order Matters"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Plan first, then basics, then selling.")}</p>}
      />

      <ol className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible">
        {steps.map((s, i) => {
          const c = byId(s.id);
          return (
            <motion.li
              key={s.id}
              className="group relative flex h-[380px] w-[86vw] shrink-0 snap-start items-end sm:h-[440px] sm:w-[60vw] lg:w-auto"
              initial={{ opacity: 0, x: reduced ? 0 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            >
              <span
                aria-hidden
                className="text-outline -mr-4 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-5"
                style={{ fontSize: "clamp(11rem, 16vw, 17rem)" }}
              >
                {i + 1}
              </span>
              <Link
                href={c.href}
                className="relative z-10 h-[88%] min-w-0 flex-1 overflow-hidden rounded-xl lg:shadow-[-12px_0_30px_rgba(0,0,0,0.6)] light:lg:shadow-[-8px_0_20px_-8px_rgba(0,0,0,0.25)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30"
              >
                <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <CourseArt course={c} sizes="(max-width: 1024px) 70vw, 25vw" />
                </span>
                <span className="absolute inset-0 flex flex-col justify-between p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-paper/80">
                    {t("Step")} {i + 1} · {t(s.stage)}
                  </span>
                  <span>
                    <span className="block font-display text-[2.2rem] leading-[0.9] tracking-wide text-paper">{t(c.title)}</span>
                    <span className="mt-2 block text-sm leading-snug text-haze">{t(s.text)}</span>
                    <span className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-lg font-bold text-paper">{c.price}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-paper">
                        {t("View")} <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ol>

      <div className="gutter mt-10 grid gap-4 lg:grid-cols-2">
        <motion.div
          className="rounded-2xl bg-crimson-2/[0.06] p-6 ring-1 ring-crimson-2/25 sm:p-7"
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">
            <TriangleAlert className="size-4" aria-hidden /> {t("The expensive mistake")}
          </p>
          <p className="mt-4 font-serif text-[clamp(1.4rem,2.2vw,1.8rem)] italic leading-snug text-bone">{t("Doing it the other way round is a common and expensive mistake.")}</p>
          <p className="mt-3 text-base leading-relaxed text-mist">
            {t("More customers arriving at a business with no grip on cash or delivery can make things worse: bigger orders, more credit given, more complaints, and an owner even more stretched than before.")}
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col rounded-2xl border border-dashed border-veil/25 p-6 sm:p-7"
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-smoke">{t("After the basics, if you sell to businesses")}</p>
          <p className="mt-4 font-display text-4xl leading-none tracking-wide text-bone">{t(linkedin.title)}</p>
          <p className="mt-3 flex-1 text-base leading-relaxed text-mist">
            {t("LinkedIn comes when you sell to businesses and your basics are in place. A strong profile brings conversations; you need a clear offer and a sales routine to turn those conversations into orders.")}
          </p>
          <Link
            href={linkedin.href}
            className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone hover:bg-veil/10"
          >
            {linkedin.price} · {t("View course")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
