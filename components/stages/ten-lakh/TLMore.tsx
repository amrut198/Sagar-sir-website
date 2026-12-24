"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, BellRing, Check, Hand, NotebookPen, Timer, UserCheck, Wallet, type LucideIcon } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, type Palette } from "@/components/home/sections/data";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { tlFaqs } from "./data";

const credit: { icon: LucideIcon; k: string; v: string; span: string }[] = [
  { icon: UserCheck, k: "Only to people who have paid cash before", v: "Three or four purchases in cash come first. A new face who asks for credit on the first day can wait a little.", span: "lg:col-span-3" },
  { icon: Wallet, k: "A written limit for each customer", v: "For example ₹3,000 for a family and ₹25,000 for a hotel. Decide it on a calm day, away from the counter.", span: "lg:col-span-3" },
  { icon: Timer, k: "A fixed number of days", v: "Fifteen or thirty. Say it when you give the goods.", span: "lg:col-span-2" },
  { icon: Hand, k: "No new credit on old dues", v: "However much they buy. The old amount comes first.", span: "lg:col-span-2" },
  { icon: BellRing, k: "A message, then a call", v: "A polite WhatsApp on the due date, and a call three days later.", span: "lg:col-span-2" },
];

/* 6. Credit: the joined tiles of "How the Courses Are Built" on the courses page, two wide and three narrow. */
export function TLCredit() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Rules for giving credit")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Money you have already earned" title="Give Credit by Rule" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Credit makes you popular and leaves you short of cash. Many owners give it by mood, and nobody adds up the notebook. Write five rules once, and you will not have to argue every time.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-6">
          {credit.map((r, i) => (
            <motion.li key={r.k} {...rise(i * 0.06)} className={`group bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7 ${r.span} ${i === 4 ? "sm:col-span-2" : ""}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><r.icon className="size-5" aria-hidden /></span>
              </div>
              <h3 className={`mt-5 font-semibold leading-snug text-bone ${i < 2 ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(r.k)}</h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mist">{t(r.v)}</p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mt-6 flex max-w-3xl gap-4 text-base leading-relaxed text-mist"><NotebookPen className="mt-1 size-5 shrink-0 text-crimson-2" aria-hidden /><span><span className="font-semibold text-bone">{t("This week:")}</span> {t("write down the ten customers who owe you the most, and how old each amount is. Call the oldest three.")}</span></motion.p>
      </div>
    </section>
  );
}

/* 7. Salary and buffer: one tall photo on the right, two short pieces of advice in large headings on the left. */
export function TLSalary() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Your own salary and a buffer")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="On the same date every month" title="Pay Yourself Like an Employee" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="lg:py-4">
          <motion.div {...rise()}>
            <p className="max-w-2xl text-base leading-relaxed text-mist">{t("If you take “whatever is left”, the business looks rich in a good month, and in a bad month you borrow from it. You never see the truth. Look at your last six months. Choose a salary the business could have paid in at least five of them, even if it is small.")}</p>
            <p className="mt-6 max-w-2xl font-serif text-[clamp(1.6rem,2.7vw,2.4rem)] italic leading-[1.2] text-bone">{t("If the business cannot pay you even a modest salary after one year, that is important to know. Do not hide it from yourself.")}</p>
          </motion.div>
          <motion.div {...rise(0.08)} className="mt-10 border-t border-veil/15 pt-8">
            <h3 className="font-display text-[clamp(2.1rem,3.2vw,3rem)] leading-[0.95] tracking-wide text-bone">{t("Then ₹1,000 a week for a bad month")}</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist">{t("A machine breaks. A big customer pays late. The festival season is weaker than last year. Keep one month of rent, wages, EMI and electricity in an account you do not touch. Move a fixed amount every week, even ₹1,000, until you get there. Stock and festivals are not emergencies.")}</p>
          </motion.div>
        </div>
        <motion.div {...rise(0.1, 40)} className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] lg:aspect-auto lg:min-h-[34rem]">
          <Image src="/images/course-bundle.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[34%_35%]" />
        </motion.div>
      </div>
    </section>
  );
}

const back = [
  { k: "Ask for a Review", v: "When a customer thanks you, send the link to your Google listing the same day. Ten honest reviews help a new family in the area find you.", chip: "Two hours to set up", img: "course-linkedin", pos: "42% 15%" },
  { k: "One Message a Week", v: "Ask your regulars if you may send them a WhatsApp message. Then send one useful message on a fixed day: what is fresh, what is new, what is ready.", chip: "Five messages a day gets you blocked", img: "course-sales-marketing", pos: "52% 15%" },
  { k: "One Question at the Counter", v: "“Do you need batteries for that?” Keep related things together and ask one simple question. The bill grows and nobody feels pushed.", chip: "Train whoever stands at the counter", img: "course-canvas", pos: "50% 20%" },
  { k: "A Reason to Return", v: "A punch card, a small discount for regular families, or free delivery above a bill value. Pick one, and keep it for a year.", chip: "No software needed", img: "course-s4", pos: "64% 50%" },
];

/* 8. Coming back: the home page's Our Courses track, four large posters that the page scroll moves sideways. */
export function TLBack() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Bring customers back")} className="pt-20 lg:pt-10">
      <PosterRail
        kicker="What to count now"
        title="Who Came Back?"
        intro="A regular customer who visits ten times a year and spends ₹400 each time brings ₹4,000. In three years that is ₹12,000. Losing one because of a rude reply costs you much more than one bill. Here are four ways to see the same faces again."
        label="way"
        slides={back.map((r, i) => (
          <article key={r.k} className="group relative aspect-[4/5] w-[84vw] shrink-0 overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/25 sm:aspect-[16/12] sm:w-[62vw] lg:aspect-auto lg:h-[66vh] lg:w-[44vw] xl:w-[40vw]">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
              <Image src={`/images/${r.img}.webp`} alt={photoAlt(`/images/${r.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} draggable={false} className="object-cover" style={{ objectPosition: r.pos }} />
            </div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/70 via-38% to-black/10" />
            <span aria-hidden className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold sm:right-7 sm:top-7">{String(i + 1).padStart(2, "0")}</span>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <h3 className="font-display text-[clamp(2.3rem,4.4vw,4rem)] leading-[0.9] tracking-wide">{t(r.k)}</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/90">{t(r.v)}</p>
              <p className="mt-4 inline-flex min-h-10 items-center rounded-full border border-white/25 bg-black/40 px-4 text-sm font-semibold">{t(r.chip)}</p>
            </div>
          </article>
        ))}
      />
    </section>
  );
}

const weeks: { when: string; k: string; v: string; palette: Palette }[] = [
  { when: "Week 1", k: "Open the account", v: "Send every payment to it, and print a separate UPI code for the counter.", palette: crimson },
  { when: "Week 2", k: "Start the sheet", v: "Fill the last four weeks from your bank statement, even roughly. Begin the credit list.", palette: ember },
  { when: "Week 3", k: "Check three prices", v: "Find the full cost of your top three items. Change one price if it needs changing.", palette: gold },
  { when: "Week 4", k: "Fix your salary", v: "Choose the amount and the date. Move the first ₹1,000 to the bad-month account.", palette: rose },
];

/* 9. Four weeks: the home page's Trusted Excellence cards in one row, each with a crimson line that fills under it. */
export function TLWeeks() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Your first four weeks")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One job a week" title="Your First Four Weeks" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Do only this for a month. Then keep the Saturday habit for three months before you change anything else. Twelve filled rows will show you where the money goes.")}</p>} />
      <ol className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {weeks.map((w, i) => (
          <motion.li key={w.k} {...rise(i * 0.08, 40)} className="group">
            <div className="relative flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-lg p-5 text-paper ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-[#ff3d5a]/60 lg:min-h-[17rem]">
              <PosterBackdrop palette={w.palette}>
                <span aria-hidden className="absolute -right-1 -top-5 font-display text-[9rem] leading-none text-white/[0.07]">{i + 1}</span>
              </PosterBackdrop>
              <p className="relative text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t(w.when)}</p>
              <h3 className="relative mt-1.5 font-display text-[clamp(2rem,2.7vw,2.6rem)] leading-[0.92] tracking-wide">{t(w.k)}</h3>
              <p className="relative mt-2 text-base leading-snug text-paper/90 lg:min-h-[5.5rem]">{t(w.v)}</p>
            </div>
            <span aria-hidden className="mt-2 block h-[3px] overflow-hidden rounded bg-veil/15">
              <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: reduced ? 0 : 0.3 + i * 0.25, ease: EASE }} />
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const later = [
  { k: "An app or an expensive website.", v: "Your customers are already on WhatsApp and on Google." },
  { k: "A big team.", v: "Family may help for now. Hire when you can name the work that person will take from you." },
  { k: "A second shop or a second city.", v: "It doubles every problem you have not solved in the first one." },
  { k: "Bulk stock because of a scheme.", v: "Buy for fifteen days if the item is easy to get. Goods that sit for sixty days are your cash on a shelf." },
  { k: "Lending business money to relatives “for a few days”.", v: "If you want to help, help from your own salary." },
];

/* 10. What can wait: running text on the left, one founder who began very small on video on the right. */
export function TLWait() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What to ignore for now")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Say no for one year" title="Things You Can Ignore for Now" />
      <div className="gutter grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div {...rise(0, 40)}>
          <Screen slot="tl-nibe" video={{ id: "HAWqseDSg8A", title: "Ganesh Nibe, from selling sugarcane juice to owning a company", len: "1:14:12" }} sizes="(max-width: 1024px) 100vw, 48vw" />
          <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("Ganesh Nibe sold sugarcane juice")}</h3>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t("Today he runs a company. Listen to how small the beginning was, and to how long he stayed with it. The conversation is in Marathi.")}</p>
        </motion.div>
        <ul className="space-y-6 lg:pt-1">
          {later.map((l) => (
            <motion.li key={l.k} {...rise(0, 16)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(l.k)}</span><span className="mt-1 block">{t(l.v)}</span></motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const signs = ["Most months look alike, and you can guess the next one", "You know last month’s profit without opening a notebook", "Many of this month’s customers bought from you before", "You are saying no to work because the day is too short"];

/* 11. Next stage: his office photo as one wide poster, with four signs over its dark side. */
export function TLNext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs that you are ready for the next stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Stage 3: ₹10 lakh to ₹1 crore" title="When Are You Ready to Hire?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#07070a] text-paper">
          <div className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[68%]">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office, with staff at work behind him" fill sizes="(max-width: 1024px) 101vw, 75vw" quality={90} className="object-cover object-[34%_20%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-40% lg:bg-[linear-gradient(to_left,#07070a_2%,rgba(7,7,10,0.7)_28%,transparent_58%)]" />
          </div>
          <div className="p-6 sm:p-9 lg:ml-auto lg:w-[47%] lg:py-12 lg:pr-12">
            <p className="text-lg font-semibold leading-snug">{t("Look for these four signs together.")}</p>
            <ul className="mt-4">
              {signs.map((s) => (
                <li key={s} className="flex gap-4 border-t border-white/20 py-3.5 text-base leading-relaxed text-paper/95"><Check className="mt-1 size-4 shrink-0 text-[#ff3d5a]" strokeWidth={3} aria-hidden /> {t(s)}</li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/20 pt-5 text-base leading-relaxed text-paper/90">{t("The first salary bill is a shock, because it comes every month even when sales do not. Hire for the task that eats most of your time and needs the least of your judgement. You may also decide to stay at this size, with a steady profit and time for the family. That is a good choice when you have made it yourself.")}</p>
            <Link href="/topics/team#when-to-hire" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("WHEN TO HIRE")} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </motion.div>
      <p className="gutter mt-6">
        <Link href="/stages/10-lakh-to-1-crore" className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
          {t("Go to stage 3: ₹10 lakh to ₹1 crore")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </p>
    </section>
  );
}

/* 12. The course: a full-width course card in the style of the courses page, with the words of a learner who runs a home food business. */
export function TLCourse() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Business 1.0")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The course for this stage" title="Learn It With the Sheet Open" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col items-start p-6 sm:p-9">
            <h3 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] tracking-wide text-bone">{t("Business 1.0")}</h3>
            <p className="mt-2 text-lg font-bold text-bone">₹999 <s className="ml-1 text-base font-normal text-mist">₹3,999</s></p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist">{t("Investment and Cash Flow are two of its 15 modules, and the Excel cash-flow sheet comes with it, so you are not left guessing what goes in which column. It is in Marathi and about three hours long. The course is planned for the road from zero to ₹2 crore, so it will still be useful at the next stage.")}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["15 modules", "About 3 hours", "Excel sheet", "Lifetime access"].map((c) => (
                <li key={c} className="inline-flex min-h-9 items-center rounded-full border border-veil/20 px-4 text-sm font-semibold text-bone">{t(c)}</li>
              ))}
            </ul>
            <Link href="/courses/business-1.0" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">{t("VIEW THE COURSE")} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="relative h-72 sm:h-96 lg:h-auto">
            <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling with his arms folded, in a light blue blazer" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[45%_25%]" />
          </div>
        </motion.div>
        <motion.figure {...rise()} className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <Image src="/images/avatar-vanita.webp" alt="Vanita Kanade, course learner" width={112} height={112} quality={90} className="size-20 shrink-0 rounded-full object-cover sm:size-24" />
          <div>
            <blockquote className="max-w-4xl font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.2] text-bone">{t("“It provided clear mentorship and direction for growing my business.”")}</blockquote>
            <figcaption className="mt-2 text-base text-mist"><span className="font-semibold text-bone">{t("Vanita Kanade")}</span>{t(", home food business, Pune")}</figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TLFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions at the ₹0 to ₹10 lakh stage")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={tlFaqs} kicker="Accounts, credit and salary" title="Questions Small Owners Ask" intro="Time, customers, GST and the next stage, answered simply." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The tailoring units, the weekly sheet and the kirana shop on this page are made-up examples with round numbers. Your CA should have the last word on GST and tax.")}</span></p>
    </section>
  );
}
