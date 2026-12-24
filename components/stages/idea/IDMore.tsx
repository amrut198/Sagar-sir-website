"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { idFaqs } from "./data";

const five: { q: string; t: string; palette: Palette }[] = [
  { q: "How many hours a week?", t: "Honestly, for the next one year, after your job and your family.", palette: crimson },
  { q: "How long can home wait?", t: "Count the months your family can manage if the business earns nothing.", palette: ember },
  { q: "Do I like the daily work?", t: "Tiffin means cooking at six in the morning, Sundays too. Watch somebody do it for two weeks.", palette: gold },
  { q: "Who tried it here before?", t: "Find that person and ask what happened. Most will tell you.", palette: rose },
  { q: "What if I stop in six months?", t: "Write the amount you would lose. If it frightens you, make the plan smaller.", palette: silver },
];

/* 8. Fit: a top-5 rail, the home page's How I Help. */
export function IDFit() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced } = useRise();
  return (
    <section aria-label={t("Does the idea fit your life")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Five questions to answer on paper" title="Does It Fit Your Life?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("People often choose an idea because somebody they know did well with it. It is a fair place to begin and a poor reason to finish. If these answers make you uncomfortable, change the size of the plan before you change the idea.")}</p>} />
      <div ref={rail} className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-2">
        {five.map((f, i) => (
          <motion.div key={f.q} className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[420px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(13rem,29vw,23rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8">{i + 1}</span>
            <div className="relative z-10 h-[85%] w-[230px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 light:shadow-none sm:w-[270px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={f.palette} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <h3 className="font-display text-[2rem] leading-[0.92] tracking-wide text-paper sm:text-[2.3rem]">{t(f.q)}</h3>
                <p className="mt-2.5 text-base leading-snug text-paper/85">{t(f.t)}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const flags = [
  { k: "A fixed monthly income is promised.", v: "Nobody can tell you what a tiffin service earns without asking about your lane, your rent and your hours." },
  { k: "“No experience needed, zero risk.”", v: "Every business has risk. Ask how much you could lose, and if your family could manage it." },
  { k: "The adviser is selling the machine.", v: "Many videos about a “business opportunity” are advertisements for equipment. The promise to buy your product back is hard to enforce." },
  { k: "A franchise with a high fee and vague support.", v: "Ask for the numbers of three owners who already run one, and call them yourself." },
];

/* 9. Advice: warnings as running text on the left, and on the right one founder who began with nothing, to listen to in its place. */
export function IDAdvice() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Advice to be careful with")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you believe a video" title="Who Is Selling You the Idea?" />
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
        <ul>
          {flags.map((f) => (
            <motion.li key={f.k} {...rise(0, 18)} className="border-t border-veil/15 py-5 last:border-b">
              <h3 className="text-lg font-semibold leading-snug text-bone">{t(f.k)}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-mist">{t(f.v)}</p>
            </motion.li>
          ))}
        </ul>
        <motion.div {...rise(0.1, 40)}>
          <Screen slot="id-atul" video={{ id: "MNBSxvriNJg", title: "Atul Shirodkar: born in a slum, now in real estate", len: "41:40" }} sizes="(max-width: 1024px) 100vw, 48vw" />
          <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("Listen to Atul Shirodkar")}</h3>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t("He was born in a slum and is now in real estate. Nobody at home had done business before him. If you compare yourself with founders who began with family money, spend forty minutes with him first. The conversation is in Marathi.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const verdict: { k: string; when: string; do: string; palette: Palette; drop: string }[] = [
  { k: "Stop", when: "You spoke to twenty people and fewer than three would pay.", do: "Keep the list of people. Ask what they do pay for, and begin again with that. You have lost a few weekends.", palette: silver, drop: "lg:mt-20" },
  { k: "Change", when: "People pay, but at a price that does not cover your cost. Or you would need more customers than you can serve.", do: "Change one thing at a time: the price, the customer or the product. Then sell another small batch.", palette: gold, drop: "lg:mt-10" },
  { k: "Go", when: "Ten strangers have paid, a few came back, and the break-even number looks possible for your area.", do: "Open a separate bank account, take the registrations you need, and plan the equipment for these customers.", palette: crimson, drop: "" },
];

/* 10. Verdict: three posters on rising steps, the home page's Who I Work With. */
export function IDVerdict() {
  const { lang, t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Stop, change or go")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="At the end of the test" title="Stop, Change or Go" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Watch only three numbers during the test: how many possible customers you spoke to, how many paid, and what they paid. Together they will tell you which of these you are.")}</p>} />
      <ol className="gutter grid gap-4 text-paper lg:-mt-6 lg:grid-cols-3 lg:gap-5">
        {verdict.map((v, i) => (
          <motion.li key={v.k} {...rise(i * 0.1, 50)} className={`relative flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8 ${v.drop}`}>
            <PosterBackdrop palette={v.palette} />
            <h3 className="relative font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-[0.85] tracking-wide" style={{ color: v.palette.accent }}>{lang === "mr" ? t(`${v.k} verdict`) : v.k}</h3>
            <p className="relative mt-5 text-lg font-semibold leading-snug lg:min-h-[7rem]">{t(v.when)}</p>
            <p className="relative mt-4 border-t border-white/20 pt-4 text-base leading-relaxed text-paper/90">{t(v.do)}</p>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-8 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Two more reasons to pause.")}</span> {t("You would have to borrow more than you could repay from a salary if the business closed. Or you have spent more time on the logo and the Instagram page than with buyers.")}</span></motion.p>
    </section>
  );
}

const next = [
  { k: "Income becomes irregular.", v: "Some months are good and some are empty. Keep three to six months of household expenses aside, so the business does not have to feed the family from the first day." },
  { k: "Money starts to mix.", v: "Home expenses come out of the business and nobody can say what it earns. Open a separate account and write down every rupee, even if it is in a notebook." },
  { k: "Regular customers matter more than new ones.", v: "Begin to count how many people came back a second time. At stage 2 it is the number to watch." },
];

/* 11. After the test: a wide photo of him by the window, and what changes at stage 2 in three columns of text under it. */
export function IDNext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Moving to the next stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Stage 2: ₹0 to ₹10 lakh" title="After the First Ten Customers" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative h-64 overflow-hidden rounded-2xl sm:h-96 lg:h-[min(30rem,60vh)]">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 108vw, 96vw" quality={90} className="object-cover object-[25%_30%] lg:object-[50%_32%]" />
        </div>
      </motion.div>
      <ul className="gutter mt-8 grid gap-x-10 gap-y-7 lg:grid-cols-3">
        {next.map((n, i) => (
          <motion.li key={n.k} {...rise(i * 0.08)}>
            <h3 className="text-lg font-semibold leading-snug text-bone">{t(n.k)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(n.v)}</p>
          </motion.li>
        ))}
      </ul>
      <p className="gutter mt-7">
        <Link href="/stages/0-to-10-lakh" className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
          {t("Go to stage 2: ₹0 to ₹10 lakh")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </p>
    </section>
  );
}

/* 12. Two courses for this stage, the joined panels of "Courses or Mentorship?" on the courses page, with a learner's words under them. */
export function IDCourses() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Courses for the idea stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="If you want help with the test" title="One Page or the Whole Road?" />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <motion.div {...rise()} className="flex flex-col items-start bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide text-bone">{t("Business Canvas")}</h3>
            <p className="mt-1 font-display text-3xl leading-none tracking-wide text-crimson-2">₹499</p>
            <p className="mb-7 mt-4 max-w-lg text-base leading-relaxed text-mist">{t("For when you have one idea and want to put it on one page. You fill nine boxes and see the weak ones before you spend.")}</p>
            <Link href="/courses/business-canvas" className="mt-auto inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">{t("SEE THE CANVAS")} <ArrowRight className="size-4" aria-hidden /></Link>
          </motion.div>
          <motion.div {...rise(0.08)} className="flex flex-col items-start bg-crimson p-6 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t("Business 1.0")}</h3>
            <p className="mt-1 font-display text-3xl leading-none tracking-wide">₹999</p>
            <p className="mb-7 mt-4 max-w-lg text-base leading-relaxed">{t("For when you want every step in order. 15 modules in Marathi, about three hours in all. It begins with Idea, Passion, Market Research and Niche, and goes on to money, marketing and sales.")}</p>
            <Link href="/courses/business-1.0" className="mt-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("SEE BUSINESS 1.0")} <ArrowRight className="size-4" aria-hidden /></Link>
          </motion.div>
        </div>
        <motion.figure {...rise()} className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <Image src="/images/avatar-datta.webp" alt="Datta Dhige, organic vegetable seller and course learner" width={112} height={112} quality={90} className="size-20 shrink-0 rounded-full object-cover sm:size-24" />
          <div>
            <blockquote className="max-w-4xl font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.2] text-bone">{t("“The real-life examples made everything clear, and applying this knowledge has directly benefited my business.”")}</blockquote>
            <figcaption className="mt-2 text-base text-mist"><span className="font-semibold text-bone">{t("Datta Dhige")}</span>{t(", organic vegetables, Chikhli, Buldhana")}</figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function IDFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions at the idea stage")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={idFaqs} kicker="Before you spend" title="Questions About Testing an Idea" intro="Proof, loans, family and your job, answered simply." />
    </section>
  );
}
