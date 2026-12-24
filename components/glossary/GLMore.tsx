"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { courses } from "@/components/home/sections/data";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { glFaqs, slug, word } from "./data";

const pairs = [
  { a: "Turnover", av: "₹50 lakh of sales in a year. People will congratulate you.", b: "Profit", bv: "Maybe ₹4 lakh, or a loss. Turnover alone cannot tell you.", ask: "When somebody tells you their turnover, ask what was left." },
  { a: "Profit", av: "What your accounts show for the whole year.", b: "Cash", bv: "What the bank shows this morning.", ask: "You can have one without the other. Salaries need the second one." },
  { a: "Markup", av: "Buy at ₹80 and sell at ₹100. You added ₹20 to ₹80, so the markup is 25%.", b: "Margin", bv: "The same ₹20 out of ₹100. So the margin is 20%.", ask: "If you mix these up, you will price too low on every item." },
  { a: "Udyam", av: "Says that you are a small business. It is free, and you do it once.", b: "GST", bv: "Says that you collect tax. It brings returns to file, on time.", ask: "They do different jobs. Having one does not give you the other." },
  { a: "Loan", av: "You return all of it, with interest.", b: "Subsidy", bv: "Lowers what you return, if you follow the rules for three years.", ask: "A subsidy usually comes together with a loan, and not in place of it." },
];

/* 4. Pairs: stacking cards cut in two. One word is on the dark half and the word it is confused with is on the crimson half; one line under them settles it. */
export function GLPairs() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Words that people mix up")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="The costly mistakes" title="Five Pairs People Mix Up" />
      <ol className="gutter space-y-6">
        {pairs.map((p, i) => (
          <li key={p.a + p.b} className="lg:sticky" style={{ top: `${5.6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="overflow-hidden rounded-2xl ring-1 ring-veil/10">
              <div className="grid sm:grid-cols-2">
                <div className="bg-ink-2 p-6 sm:p-9 lg:min-h-[17rem]">
                  <h3 className="font-display text-[clamp(3rem,5.4vw,4.6rem)] leading-none tracking-wide text-bone">{t(p.a)}</h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed text-mist">{t(p.av)}</p>
                </div>
                <div className="bg-crimson p-6 text-white sm:p-9">
                  <h3 className="font-display text-[clamp(3rem,5.4vw,4.6rem)] leading-none tracking-wide">{t(p.b)}</h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed">{t(p.bv)}</p>
                </div>
              </div>
              <p className="bg-ink-3 px-6 py-5 text-lg font-semibold leading-snug text-bone sm:px-9">{t(p.ask)}</p>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

const meetings = [
  { k: "The Bank", v: "Ten minutes, the evening before", words: ["Working capital", "Margin money", "Collateral", "Project report", "Balance sheet"], img: "/images/msme/reports.webp", pos: "50% 45%" },
  { k: "Your CA", v: "So that you ask, and do not only listen", words: ["Net profit", "Depreciation", "ITC", "TDS", "Profit and loss"], img: "/images/msme/calculator.webp", pos: "50% 50%" },
  { k: "A Company Buyer", v: "Before you give the quotation", words: ["Credit period", "Invoice", "B2B", "Unit economics", "TDS"], img: "/images/msme/press.webp", pos: "50% 45%" },
  { k: "Your Own Team", v: "So that everybody means the same thing", words: ["Lead", "Conversion rate", "USP", "SOP", "KPI"], img: "/images/sagar-office-team.webp", pos: "36% 15%" },
];

/* 5. Meetings: four tall photo posters, one for each meeting, with the five words to read before it. Every word is a link. */
export function GLMeetings() {
  const { lang, t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Which words to read before a meeting")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Whom do you meet this week?" title="Five Words Before Each Meeting" />
      <ul className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {meetings.map((m, i) => (
          <motion.li key={m.k} {...rise(i * 0.08, 40)} className="relative isolate flex min-h-[33rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10">
            <Image src={m.img} alt={photoAlt(m.img)} fill sizes="(max-width: 640px) 122vw, (max-width: 1024px) 90vw, 60vw" quality={90} style={{ objectPosition: m.pos }} className="-z-20 object-cover" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-42% via-[#07070a]/80 via-62% to-transparent to-85%" />
            <h3 className="font-display text-[clamp(2.3rem,2.9vw,2.8rem)] leading-[0.92] tracking-wide">{t(m.k)}</h3>
            <p className="mt-1.5 text-base leading-snug text-paper/85">{t(m.v)}</p>
            <ul className="mt-4">
              {m.words.map((w) => (
                <li key={w} className="border-t border-white/25"><a href={`#${slug(w)}`} className="flex min-h-11 items-center text-lg font-semibold transition-colors hover:text-[#ff8a9b]">{word(w, lang)}</a></li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const asks = [
  { q: "When you say margin, do you mean on the cost or on the selling price?", w: "To a supplier" },
  { q: "Please show me the EMI on paper, for the first month and for the last.", w: "To the bank" },
  { q: "Which of these numbers should worry me, and why?", w: "To your CA" },
  { q: "I want to be sure that I understood. Can you say it once more, in simple words?", w: "To anybody" },
];

/* 6. Asking: he sits at his desk on the left of one wide dark panel, and four sentences to use are set in large serif on the right. */
export function GLAsk() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to ask when you do not understand")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="When the word is not in any list" title="How to Ask Without Feeling Small" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("People who know their subject can explain it in simple words. If somebody gets irritated by your question, be careful with the paper they want you to sign.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[60%]">
            <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="object-cover object-[60%_25%] lg:object-[64%_25%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-l lg:to-55%" />
          </div>
          <ul className="px-6 pb-7 sm:px-9 lg:ml-[48%] lg:py-10 lg:pr-12">
            {asks.map((a, i) => (
              <li key={a.q} className={`py-5 ${i ? "border-t border-white/20" : ""}`}>
                <p className="text-base font-semibold text-[#ff3d5a]">{t(a.w)}</p>
                <p className="mt-1.5 font-serif text-[clamp(1.5rem,2.3vw,2rem)] italic leading-[1.18]">“{t(a.q)}”</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

/* 7. The course: the Business 1.0 poster joined to one crimson panel. */
export function GLCourse() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const c = courses.find((x) => x.id === "business-1")!;
  return (
    <section aria-label={t("Learn to use these words")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="From words to numbers" title="Now Work Them Out for Your Shop" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl bg-crimson text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative min-h-[20rem] sm:min-h-[26rem]"><CourseArt course={c} sizes="(max-width: 1024px) 96vw, 50vw" /></div>
          <div className="p-6 sm:p-10 lg:p-12">
            <h3 className="font-display text-[clamp(2.6rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide">{t("Business 1.0")}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed">{t("Knowing what break-even means is a start. Knowing your own break-even changes what you do on Monday. The course takes you through it in Marathi, from the basics, with worksheets and an Excel sheet for your cash flow.")}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href={c.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("SEE THE COURSE")} <ArrowRight className="size-4" aria-hidden /></Link>
              <span className="font-display text-[3rem] leading-none tracking-wide">{c.price}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function GLFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the glossary")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={glFaqs} kicker="About this list" title="Questions About the Words" intro="Marathi, sharing one word, and which ones to learn first." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The shops and amounts in the examples are invented. Scheme and tax rules change, so confirm them with your CA or on the official portal.")}</span></p>
    </section>
  );
}
