"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CourseArt, PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { courses, crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { ActionLink, Ignore, Matters, NextStep, Opening, SubHeading, type Action } from "./Parts";
import { shFaqs } from "./data";

const fourth: (Action & { palette: Palette })[] = [
  { time: "Half a day", k: "List Every Rupee Owed", v: "Name, amount and date. Then fix one day a week for calls.", link: { label: "How to collect it", href: "/stages/10-lakh-to-1-crore#dues" }, palette: crimson },
  { time: "15 minutes a day", k: "Start a Daily Sales Report", v: "Calls, visits, quotations and orders, on one line for each person.", link: { label: "Free report format", href: "/templates/daily-sales-report" }, palette: ember },
  { time: "2 hours", k: "Write One Job Down", v: "Take the task you repeat most. Write the steps so that a new person can follow them.", link: { label: "See a sample", href: "/topics/operations#sop" }, palette: gold },
];

/* 6. Situation 4: a wide photo with the stuck amount across it, the two lists under it, and the actions as the home page's How I Help cards. */
export function SHGrowing() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Situation 4: ₹10 lakh to ₹1 crore")} className="pt-24 lg:pt-36">
      <Opening n={4}>{t("you have a few staff and more customers than you can follow up yourself. Cash disappears into stock, credit and salaries. You work longer hours than when you began.")}</Opening>
      <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 115vw, 100vw" quality={90} className="object-cover object-[28%_30%] lg:object-[50%_24%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45% lg:bg-gradient-to-l lg:from-25% lg:via-[#07070a]/80 lg:via-50% lg:to-75%" />
        </div>
        <div className="gutter pb-9 lg:flex lg:min-h-[32rem] lg:items-center lg:justify-end lg:py-14">
          <div className="lg:w-[44%]">
            <p className="text-base font-semibold">{t("An HR consultancy, an example")}</p>
            <p className="mt-2 font-display text-[clamp(3.6rem,6vw,4.6rem)] leading-none tracking-wide">{t("₹6 lakh")}</p>
            <p className="mt-2 text-xl font-semibold leading-snug">{t("was lying with clients for more than 60 days.")}</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/90">{t("The firm bills ₹45 lakh a year, and the owner was looking for new clients to pay the salaries. The money for more than four months of salaries was already earned. A fixed day for follow-up, and an advance from every new client, brought most of it home in the next quarter.")}</p>
          </div>
        </div>
      </motion.div>
      <motion.div {...rise()} className="gutter mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Matters className="text-bone" items={[
          { k: "Sales that do not depend on your memory.", v: "Every enquiry on one list, with a name and a next date." },
          { k: "Money collected on time.", v: "Credit to customers can hold several months of your salaries." },
          { k: "The first proper hires.", v: "And how the work is done, written down before they join." },
        ]} />
        <Ignore className="text-bone" items={["Investor money", "A big brand campaign", "Copying a ₹50 crore company"]} note="Their problems are different from yours, and so are their answers." />
      </motion.div>
      <SubHeading>{t("Your First Three Actions")}</SubHeading>
      <ol className="gutter grid gap-6 lg:grid-cols-3 lg:gap-4">
        {fourth.map((a, i) => (
          <motion.li key={a.k} className="group relative flex h-[23rem] items-end" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-5% 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.1, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-7 shrink-0 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(12rem,20vw,18rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)]">{i + 1}</span>
            <div className="relative isolate z-10 flex h-[92%] min-w-0 flex-1 flex-col justify-end overflow-hidden rounded-lg p-5 text-paper ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30">
              <PosterBackdrop palette={a.palette} className="-z-10" />
              <p className="text-lg font-semibold">{t(a.time)}</p>
              <h4 className="mt-1 font-display text-[2.1rem] leading-[0.92] tracking-wide">{t(a.k)}</h4>
              <p className="mt-2.5 text-base leading-snug text-paper/90">{t(a.v)}</p>
              <ActionLink link={a.link} className="mt-2 text-paper" />
            </div>
          </motion.li>
        ))}
      </ol>
      <NextStep text="the guide for this stage follows one enquiry from the first call to the payment, and ends with a 90-day plan." links={[{ label: "₹10 LAKH TO ₹1 CRORE GUIDE", href: "/stages/10-lakh-to-1-crore" }, { label: "SALES & MARKETING, ₹2,999", href: "/courses/sales-marketing" }]} />
    </section>
  );
}

const fifth: Action[] = [
  { time: "1 week", k: "Write down your own hours", v: "Every task, and the name of somebody else who could do it.", link: { label: "What to hand over first", href: "/topics/team#delegation" } },
  { time: "Half a day", k: "Make a one-page dashboard", v: "Sales, gross margin, cash in the bank, and what customers owe.", link: { label: "See a sample page", href: "/topics/operations#dashboard" } },
  { time: "1 day", k: "Define three roles", v: "For your top three people: the result you expect, and what they may decide alone.", link: { label: "How to write a role", href: "/topics/team#the-role" } },
];

/* 7. Situation 5: his office photo joined to the three actions in one dark panel, then three rising posters that lead to the three stage guides above ₹1 crore. */
export function SHLarge() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const guides = [
    { k: "₹1 to ₹2 Crore", v: "Turnover is up. Where is the profit?", href: "/stages/1-to-2-crore", img: "/images/course-bundle.webp", pos: "36% 28%", h: "lg:h-[21rem]" },
    { k: "₹2 to ₹10 Crore", v: "You hired managers. Who still decides?", href: "/stages/2-to-10-crore", img: "/images/course-canvas.webp", pos: "50% 16%", h: "lg:h-[24rem]" },
    { k: "₹10 Crore and Above", v: "Are you the owner, or still the manager?", href: "/stages/10-crore-plus", img: "/images/course-business-1.webp", pos: "46% 16%", h: "lg:h-[27rem]" },
  ];
  return (
    <section aria-label={t("Situation 5: above ₹1 crore")} className="pt-24 lg:pt-36">
      <Opening n={5}>{t("turnover is above ₹1 crore and you have a team, but every important decision still comes to you. You know that you need managers and systems, and you are afraid of losing control.")}</Opening>
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[58%]">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in the office, with his team at work behind him" fill sizes="(max-width: 1024px) 96vw, 75vw" quality={90} className="object-cover object-[34%_20%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-l lg:to-55%" />
          </div>
          <div className="px-6 pb-8 sm:px-9 lg:ml-[48%] lg:py-11 lg:pr-12">
            <h3 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-wide">{t("Your First Three Actions")}</h3>
            <ol className="mt-5">
              {fifth.map((a) => (
                <li key={a.k} className="border-t border-white/20 py-4">
                  <p className="text-base font-semibold text-[#ff3d5a]">{t(a.time)}</p>
                  <h4 className="mt-0.5 text-xl font-semibold leading-snug">{t(a.k)}</h4>
                  <p className="mt-1 text-base leading-relaxed text-paper/85">{t(a.v)}</p>
                  <ActionLink link={a.link} className="text-paper" />
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Matters className="text-bone" items={[
            { k: "You, moving out of daily work.", v: "One function at a time, and never all of them on one Monday." },
            { k: "Monthly numbers that you trust.", v: "Four lines are enough to begin." },
            { k: "People who can run things while you are away.", v: "They need a clear area and a rupee limit, more than they need a title." },
          ]} />
          <Ignore className="text-bone" items={["Growth for show", "New product lines", "Senior people without a role"]} note="A bigger office does not remove a single decision from your table." />
        </div>
      </motion.div>
      <SubHeading>{t("Then Open the Guide for Your Size")}</SubHeading>
      <ul className="gutter grid items-end gap-4 lg:grid-cols-3">
        {guides.map((g, i) => (
          <motion.li key={g.href} {...rise(i * 0.1, 50)}>
            <Link href={g.href} className={`group relative isolate flex h-[22rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 transition hover:ring-[#ff3d5a] ${g.h}`}>
              <Image src={g.img} alt={photoAlt(g.img)} fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} style={{ objectPosition: g.pos }} className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-12% via-[#07070a]/70 via-36% to-transparent to-62%" />
              <h4 className="font-display text-[clamp(2.4rem,3.4vw,3.2rem)] leading-[0.92] tracking-wide">{t(g.k)}</h4>
              <p className="mt-1.5 flex items-end justify-between gap-3 text-base leading-snug text-paper/90">{t(g.v)} <ArrowUpRight className="size-6 shrink-0" aria-hidden /></p>
            </Link>
          </motion.li>
        ))}
      </ul>
      <NextStep text="if you know what to do and it still does not happen, somebody has to ask you about it every week." links={[{ label: "6-MONTH MENTORSHIP", href: "/mentorship" }]} />
    </section>
  );
}

const lives: { k: string; v: string; href: string; palette: Palette }[] = [
  { k: "First in the Family", v: "Nobody around you has run a business, and you begin from zero.", href: "/topics/startup", palette: crimson },
  { k: "Leaving a Job", v: "You have a salary, and you do not want to put your family at risk.", href: "/topics/mindset#job", palette: ember },
  { k: "Building From Home", v: "Your orders and your home share the same kitchen and the same hours.", href: "/business-coach-for-women", palette: rose },
  { k: "Running a Shop", v: "Kirana, medical, mobile or cloth. You want better margins and regular customers.", href: "/topics/marketing", palette: gold },
  { k: "Selling Your Skill", v: "An agency, consultancy, coaching or repair. You are paid for time.", href: "/topics/sales", palette: silver },
  { k: "Making a Product", v: "A workshop or a small factory, with material, machines and bills to collect.", href: "/business-coach-for-msme", palette: crimson },
  { k: "Joining Your Parents", v: "They built it over thirty years. You have ideas, and no authority yet.", href: "/stages/10-crore-plus#next-generation", palette: ember },
  { k: "Past Survival", v: "It runs. Now it must run on systems, and leave a profit.", href: "/stages/1-to-2-crore", palette: gold },
];

/* 8. Life situations: the home page's Trusted Excellence rail. Eight cards, each one a link. */
export function SHLife() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section aria-label={t("Guides by life situation")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="If your case is more specific" title="Your Life Decides What You Can Risk" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Turnover tells you what the business needs. Your life tells you how much you can lose while you try. Two people with the same sales may need very different plans.")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-3 pt-2">
          {lives.map((l, i) => (
            <motion.div key={l.k} {...rise(Math.min(i, 4) * 0.07, 40)} className="w-[76vw] shrink-0 snap-start sm:w-[20rem]">
              <Link href={l.href} className="group block">
                <span className="relative flex h-[17rem] flex-col justify-end overflow-hidden rounded-lg p-5 text-paper ring-1 ring-white/10 transition duration-500 group-hover:ring-[#ff3d5a]">
                  <PosterBackdrop palette={l.palette} />
                  <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/40 transition group-hover:border-crimson group-hover:bg-crimson"><ArrowUpRight className="size-5" aria-hidden /></span>
                  <span className="relative font-display text-[2.3rem] leading-[0.92] tracking-wide">{t(l.k)}</span>
                  <span className="relative mt-2 block min-h-[4.2rem] text-base leading-snug text-paper/90">{t(l.v)}</span>
                </span>
                <span aria-hidden className="mt-2 block h-[3px] overflow-hidden rounded bg-veil/15">
                  <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: reduced ? 0 : 0.3 + i * 0.1 }} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

const free = [
  { label: "Six stage guides, from idea to ₹10 crore", href: "/stages/idea-stage" },
  { label: "Seven topic guides, from sales to team", href: "/topics/sales" },
  { label: "Calculators", href: "/tools" },
  { label: "Ready formats and templates", href: "/templates" },
  { label: "The podcast, in Marathi", href: "/podcast" },
  { label: "The WhatsApp community", href: "/growth" },
];

const why: Record<string, string> = {
  "business-1": "15 modules, from the idea to mentorship. Situations 1 to 3.",
  "sales-marketing": "For owners who have the basics and need customers.",
  "ultimate-bundle": "Both of these, and Business Canvas. Situations 3 and 4.",
};

/* 9. Free or paid: one crimson panel with everything that is free, joined by three course posters with their price. */
export function SHFree() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What is free and what is paid")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="You can go a long way without paying" title="Free First. Pay When It Saves Time." aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Pay when you are tired of searching for the next step, and want the lessons in order, in Marathi, with worksheets.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <motion.div {...rise()} className="rounded-2xl bg-crimson p-6 text-white sm:p-9">
          <h3 className="font-display text-[clamp(3rem,5vw,4.6rem)] leading-none tracking-wide">{t("Free")}</h3>
          <ul className="mt-5">
            {free.map((f) => (
              <li key={f.href} className="border-t border-white/35">
                <Link href={f.href} className="group flex min-h-12 items-center justify-between gap-4 py-3 text-lg font-semibold leading-snug">{t(f.label)} <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
              </li>
            ))}
          </ul>
        </motion.div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {["business-1", "sales-marketing", "ultimate-bundle"].map((id, i) => {
            const c = courses.find((x) => x.id === id)!;
            return (
              <motion.li key={id} {...rise(i * 0.08, 40)}>
                <Link href={c.href} className="group relative flex h-[23rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-paper ring-1 ring-white/10 transition hover:ring-[#ff3d5a] sm:h-full sm:min-h-[27rem]">
                  <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><CourseArt course={c} sizes="(max-width: 640px) 96vw, 45vw" /></span>
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] from-10% via-[#07070a]/70 via-38% to-transparent to-62%" />
                  <span className="relative font-display text-[2.2rem] leading-[0.92] tracking-wide">{t(c.title)}</span>
                  <span className="relative mt-1 text-2xl font-bold">{c.price}</span>
                  <span className="relative mt-2 block text-base leading-snug text-paper/90 lg:min-h-[4.2rem]">{t(why[id])}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl">{t("Above ₹1 crore, a recorded course is rarely enough, and the")} <Link href="/mentorship" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4">{t("6-month mentorship")}</Link> {t("suits you better. Still not sure? Three questions on")} <Link href="/courses/which-course" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4">{t("which course to choose")}</Link> {t("will settle it.")}</span></motion.p>
    </section>
  );
}

/* The site's standard FAQ. */
export function SHFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions before you start")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={shFaqs} kicker="Before you begin" title="Questions Before the First Step" intro="Language, registration, schemes, and what to do when no situation fits." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The people in the examples are made up and the numbers are rounded. Rules for schemes and registrations change, so check the official portal before you apply.")}</span></p>
    </section>
  );
}
