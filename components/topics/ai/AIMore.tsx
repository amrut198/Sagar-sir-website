"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PosterRail from "@/components/course-page/PosterRail";
import Faq from "@/components/home/sections/Faq";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { courses } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { buyUrl } from "@/components/tools/CourseRail";
import { aiFaqs, businesses, limits, mistakes, weeks } from "./data";

/* 5. Limits: a photo of him speaking runs down the left; the five limits are plain text beside it, no numbers and no icons. */
export function AILimits() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What AI cannot do")} className="pt-20 lg:pt-28">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="lg:self-start lg:sticky lg:top-24">
          <div className="relative aspect-[8/7] overflow-hidden rounded-2xl"><Image src="/images/gallery/reci-05.webp" alt="Sagar Babar speaking at a podium in an incubation centre" fill sizes="(max-width: 1024px) 92vw, 38vw" quality={90} className="object-cover object-top" /></div>
          <figcaption className="mt-2 text-sm text-mist">{t("Speaking at the Nutan Incubation Centre")}</figcaption>
        </figure>
        <div>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("What AI Cannot Do")}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">{t("AI is my day job, so I know where it saves time and where it makes things up. Learn these five limits here, and not in front of a customer.")}</p>
          <dl className="mt-7 border-t-2 border-bone">
            {limits.map((l) => <div key={l.t} className="border-b border-veil/15 py-5"><dt className="text-lg font-semibold leading-snug text-bone">{t(l.t)}</dt><dd className="mt-1.5 max-w-2xl text-base leading-relaxed text-mist">{t(l.d)}</dd></div>)}
          </dl>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">{t("For tax and scheme questions, begin with a page that shows its sources, such as our")} <Link href="/tools" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("free tools")}</Link>.</p>
        </div>
      </div>
    </section>
  );
}

/* 6. Five businesses: the home page's Our Courses track, one large poster for each. */
export function AIBusinesses() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Five ways to use it")} className="pt-20 lg:pt-10">
      <PosterRail
        kicker="Five made-up businesses"
        title="Who Asks for What"
        intro="These are examples and not case studies. Look for the one that is closest to you, and copy the way the owner uses it. Each one gives a small job, and checks the answer."
        label="example"
        slides={businesses.map((r, i) => (
          <motion.article key={r.k} className="group relative aspect-[4/5] w-[84vw] shrink-0 overflow-hidden rounded-2xl bg-[#07070a] text-paper ring-1 ring-white/10 max-sm:min-h-[31rem] sm:aspect-[16/12] sm:w-[62vw] lg:aspect-auto lg:h-[66vh] lg:w-[46vw] xl:w-[42vw]" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px -10% 0px 0px" }} transition={{ duration: 0.9, ease: EASE }}>
            <div className="absolute inset-x-0 top-0 h-[54%] transition-transform sm:h-full duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"><Image src={`/images/${r.img}.webp`} alt={photoAlt(`/images/${r.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} draggable={false} className="object-cover" style={{ objectPosition: r.pos }} /></div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] from-45% to-transparent to-75% sm:from-0% sm:via-[#07070a]/70 sm:via-40% sm:to-black/20 sm:to-100%" />
            <span aria-hidden className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold sm:right-7 sm:top-7">{String(i + 1).padStart(2, "0")}</span>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="mb-2 text-sm font-semibold text-paper/85">{t(r.who)}</p>
              <h3 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide">{t(r.k)}</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/90">{t(r.v)}</p>
              <p className="mt-5 inline-flex min-h-10 items-center rounded-full border border-white/25 bg-black/40 px-4 text-sm font-semibold backdrop-blur">{t(r.chip)}</p>
            </div>
          </motion.article>
        ))}
        outro={
          <a href="#plan" className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/20 px-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]">
            <span className="flex size-16 items-center justify-center rounded-full border border-veil/25 text-bone transition group-hover:border-crimson-2 group-hover:text-crimson-2"><ArrowDown className="size-6" aria-hidden /></span>
            <span className="font-display text-3xl tracking-wide text-bone">{t("Now Your Turn")}</span>
            <span className="text-base text-mist">{t("Four weeks, one tool, 15 to 30 minutes a day")}</span>
          </a>
        }
      />
    </section>
  );
}

/* 7. Thirty days: the home page's "4 Seasons". One large row for each week; the open one fills with colour and shows what to do. */
export function AIPlan() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Your first 30 days")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One tool, four weeks" title="Your First 30 Days" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Pick one tool and stay with it for the month. Each week adds one job. Do not go to the next until the first one feels easy.")}</p>} />
      <ol className="gutter">
        {weeks.map((w, i) => {
          const on = open === i;
          return (
            <li key={w.word} className="border-t border-veil/15 last:border-b" style={on ? { borderTopColor: "var(--crimson-2)" } : undefined}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`ai-week-${i}`} onClick={() => setOpen(i)} className="flex w-full items-center gap-4 py-5 text-left sm:gap-8 sm:py-6">
                  <span className="w-14 shrink-0 text-sm font-semibold sm:w-20 sm:text-base" style={{ color: on ? "var(--crimson-2)" : "var(--mist)" }}>{t(`Week ${i + 1}`)}</span>
                  <span className="min-w-0 flex-1 font-display text-[clamp(2.4rem,6.4vw,5.6rem)] uppercase leading-[0.9] tracking-wide transition-colors duration-300" style={{ color: on ? "var(--crimson-2)" : "var(--smoke)" }}>{t(w.word)}</span>
                  <span className="hidden shrink-0 text-base text-mist sm:block">{t(w.time)}</span>
                  <ArrowUpRight aria-hidden className="size-6 shrink-0 transition-transform duration-300 sm:size-7" style={{ color: on ? "var(--crimson-2)" : "var(--mist)", rotate: on ? "90deg" : "0deg" }} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={`ai-week-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }} className="overflow-hidden">
                    <div className="flex flex-col gap-6 pb-8 sm:pl-28 md:flex-row md:items-center md:gap-10">
                      <div className="relative aspect-[16/10] w-full max-w-sm shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15"><Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover" style={{ objectPosition: w.pos }} /></div>
                      <div className="max-w-2xl">
                        <p className="text-sm font-semibold text-mist sm:hidden">{t(w.time)}</p>
                        <p className="text-lg leading-relaxed text-bone">{t(w.what)}</p>
                        <p className="mt-3 text-base leading-relaxed text-mist">{t(w.done)}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
      <p className="gutter mt-7 max-w-4xl text-base leading-relaxed text-mist"><strong className="font-semibold text-bone">{t("On the last day, ask yourself one question:")}</strong> {t("which job takes less time now? Keep that one. Drop what did not help, and add one new job next month.")}</p>
    </section>
  );
}

/* 8. Mistakes: running text in two columns, the mistake in bold and what to do right after it. */
export function AIMistakes() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Common mistakes")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Easy to avoid" title="Six Common Mistakes" />
      <div className="gutter gap-14 text-base leading-relaxed text-mist md:columns-2">
        {mistakes.map(([a, b]) => <p key={a} className="mb-6 break-inside-avoid"><strong className="font-semibold text-bone">{t(a)}</strong> {t(b)}</p>)}
      </div>
    </section>
  );
}

const pair: { id: string; when: string }[] = [
  { id: "business-1", when: "You are still choosing an idea, or you do not know your margin. AI will only give you a wrong price faster." },
  { id: "sales-marketing", when: "You need more customers. AI writes the message quickly, but this course teaches what the message should say." },
  { id: "linkedin-growth", when: "You sell to companies. Learn how to place yourself first, and then use AI for the first draft of a post." },
];

/* 9. Courses: three wide rows, the reason first, then the course with its poster and a direct buy button. */
export function AICourses() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What to learn along with AI")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="AI makes a good method faster" title="Learn This Along With It" />
      <ul className="gutter">
        {pair.map((p) => {
          const c = courses.find((x) => x.id === p.id)!;
          return (
            <li key={p.id} className="grid gap-5 border-t border-veil/15 py-7 last:border-b md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-center md:gap-10">
              <Link href={c.href} aria-label={t("{name}: read more").replace("{name}", t(c.title))} className="relative block aspect-[16/10] overflow-hidden rounded-xl"><CourseArt course={c} sizes="(max-width: 768px) 92vw, 208px" /></Link>
              <div><h3 className="font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-none tracking-wide text-bone">{t(c.title)}</h3><p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">{t(p.when)}</p></div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:flex-col md:items-end"><a href={buyUrl[p.id]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Buy now for {price}").replace("{price}", c.price)}</a>{c.mrp && <s className="text-sm text-mist">{c.mrp}</s>}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function AIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about AI")} className="py-14 sm:py-20">
      <Faq items={aiFaqs} kicker="Before you begin" title="Questions About AI" intro="Language, cost, safety and which tool to open first." />
    </section>
  );
}
