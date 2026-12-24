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
import { biFaqs } from "./data";

const costs = [
  { k: "Grinder and small equipment", v: "₹35,000" },
  { k: "First stock of chilli, turmeric, coriander and spices", v: "₹25,000" },
  { k: "Pouches, labels and a sealing machine", v: "₹15,000" },
  { k: "Samples given to shops and buyers", v: "₹5,000", mark: true },
  { k: "Money to run the first two months", v: "₹20,000", mark: true },
];

/* 5. Check 3: the cost of a masala unit as one pale typed sheet beside his photo. The two lines that people forget are marked in crimson. */
export function BICost() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Check 3: write a cost sheet")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Check 3 of 6" title="Put Every Rupee on Paper" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <div className="relative min-h-[20rem] sm:min-h-[26rem]">
            <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[50%_20%]" />
          </div>
          <div className="bg-paper p-6 text-[#0b0a0d] sm:p-10 lg:p-12">
            <h3 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] italic leading-[1.1]">{t("A small masala unit at home, in Sangli")}</h3>
            <p className="mt-2 text-base text-[#0b0a0d]/75">{t("An example at a modest size. Your own quotes will differ.")}</p>
            <dl className="mt-6">
              {costs.map((c) => (
                <div key={c.k} className={`flex items-baseline justify-between gap-6 border-t border-[#0b0a0d]/20 py-3.5 text-lg ${c.mark ? "font-semibold text-crimson" : ""}`}>
                  <dt className="leading-snug">{t(c.k)}</dt>
                  <dd className="whitespace-nowrap font-semibold">{t(c.v)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-t border-[#0b0a0d]/20 py-3.5 text-lg">
                <dt className="leading-snug">{t("FSSAI basic registration, and Udyam")}</dt>
                <dd className="text-right font-semibold">{t("A small fee. Udyam is free.")}</dd>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-t-2 border-[#0b0a0d] pt-5">
                <dt className="text-lg font-bold">{t("To begin")}</dt>
                <dd className="font-display text-[clamp(3rem,5vw,4.6rem)] leading-none tracking-wide">{t("about ₹1,00,000")}</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The two red lines are the ones people forget.")}</span> {t("Shops will ask for samples, and money will go out for two months before it comes in regularly. Without these lines, the sheet says ₹75,000, and you run short in the sixth week.")}</p>
      </motion.div>
    </section>
  );
}

/* 7. Checks 5 and 6: two joined panels, the papers you need and the schemes that may help, each ending in tools that are on this site. */
export function BIPapers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const need = [
    { k: "Any food business", v: "FSSAI" },
    { k: "A shop", v: "Shop Act registration" },
    { k: "A medical store", v: "Drug licence" },
    { k: "Some village businesses", v: "Gram panchayat NOC" },
  ];
  const link = "group flex min-h-12 items-center justify-between gap-4 border-t py-3 text-lg font-semibold leading-snug";
  return (
    <section aria-label={t("Checks 5 and 6: licences and schemes")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Checks 5 and 6" title="Which Papers, and Any Help?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-2">
          <div className="flex flex-col bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide text-bone">{t("Which Licences?")}</h3>
            <p className="mt-4 text-base leading-relaxed text-mist">{t("Check before you sign a rent agreement, because some licences depend on the property itself.")}</p>
            <dl className="mb-8 mt-5">
              {need.map((n) => (
                <div key={n.k} className="flex items-baseline justify-between gap-6 border-t border-veil/15 py-3 text-lg">
                  <dt className="text-mist">{t(n.k)}</dt>
                  <dd className="text-right font-semibold text-bone">{t(n.v)}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-auto text-bone">
              {[["Which registrations, and when", "/topics/startup#registrations"], ["FSSAI fee calculator", "/tools/fssai-fee-calculator"], ["Gram panchayat NOC format", "/templates/gram-panchayat-noc-format"]].map(([l, h]) => (
                <li key={h}><Link href={h} className={`${link} border-veil/15`}>{t(l)} <ArrowRight className="size-5 shrink-0 text-crimson-2 transition-transform group-hover:translate-x-1" aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col bg-crimson p-6 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t("Which Schemes?")}</h3>
            <p className="mt-4 text-base leading-relaxed">{t("CMEGP and PMEGP give a subsidy on a new unit, and Mudra is a loan. They can reduce what you put in from your own pocket.")}</p>
            <p className="mb-8 mt-4 text-base leading-relaxed">{t("They do not replace the first four checks. A subsidy on a business that nobody buys from is still a loss, and the bank will want its instalment. Check if you are eligible first, and then prepare the project report. Rules change, so confirm them on the official portal.")}</p>
            <ul className="mt-auto">
              {[["CMEGP subsidy calculator", "/tools/cmegp-subsidy-calculator"], ["PMEGP subsidy calculator", "/tools/pmegp-subsidy-calculator"], ["Mudra loan project report", "/templates/mudra-loan-project-report"]].map(([l, h]) => (
                <li key={h}><Link href={h} className={`${link} border-white/35`}>{t(l)} <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const flags = [
  { q: "Earn ₹50,000 a month, guaranteed.", a: "In which town, with what rent, and with how many hours of the owner’s work? If the answer is missing, so is the truth." },
  { q: "No experience needed, zero risk.", a: "Every business has a risk. Ask how much you could lose, and if your family could manage that." },
  { q: "Buy this machine. We will buy back everything you make.", a: "The seller earns from the machine and not from your product. Ask for the promise in a written agreement, and see who has been paid under it." },
  { q: "A famous franchise. Pay the fee today, only two left.", a: "Ask for the numbers of three owners who already run one. Call them yourself, in the evening." },
  { q: "100 business ideas in ten minutes.", a: "No costs, no licences, no hard part. You cannot plan anything from a list like that." },
];

/* 8. Red flags: his portrait stays on the left while five lines from advertisements pass on the right, each one crossed out by a plain answer. */
export function BIFlags() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Warning signs in business idea advice")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Before you believe a video" title="Five Lines That Should Stop You" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <motion.div {...rise(0, 40)} className="relative h-[22rem] overflow-hidden rounded-2xl sm:h-[28rem] lg:sticky lg:top-28 lg:h-[32rem]">
            <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling with his arms folded, in a light blue blazer" fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} className="object-cover object-[45%_25%]" />
          </motion.div>
        </div>
        <ul>
          {flags.map((f) => (
            <motion.li key={f.q} {...rise(0, 20)} className="border-t border-veil/15 py-7 first:border-t-0 first:pt-0">
              <p className="font-serif text-[clamp(1.7rem,2.8vw,2.4rem)] italic leading-[1.15] text-crimson-2">“{t(f.q).split("₹").flatMap((p, k) => (k ? [<span key={k} className="mr-[0.04em] font-sans text-[0.8em] not-italic">₹</span>, p] : [p]))}”</p>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-mist">{t(f.a)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const lives = [
  { who: "A homemaker in Chhatrapati Sambhajinagar", fig: "₹40,000", figK: "and four free hours each afternoon", k: "One Food Product, From Home", no: "A shop with fixed hours is hard to manage around school timings.", yes: "She sells one product in her building, in two WhatsApp groups and through two nearby shops. The second product comes only when the first sells steadily, after about two months.", link: { label: "For women in business", href: "/business-coach-for-women" }, img: "/images/course-sales-marketing.webp", pos: "50% 20%" },
  { who: "A farmer’s son near Baramati", fig: "Land", figK: "and family labour, with free months", k: "What the Family Already Knows", no: "A new city business would mean learning everything from zero.", yes: "Dairy, a small processing unit or a farm supplies shop carry less to learn. His first question is about selling: who buys, at what rate, and how regularly.", link: { label: "Goat and dairy calculator", href: "/tools/goat-dairy-profit-calculator" }, img: "/images/course-business-1.webp", pos: "46% 20%" },
  { who: "An IT employee in Hinjewadi", fig: "₹6 lakh", figK: "saved, and a steady salary", k: "Weekends Before the Café", no: "He wants to resign and open a café next month.", yes: "He tests a part-time service for six months instead. His rule for resigning is written down: the business must have paid three months of household expenses on its own.", link: { label: "Plan leaving a job", href: "/topics/mindset#job" }, img: "/images/course-bundle.webp", pos: "36% 30%" },
];

/* 9. Three people: the stacking cards of the courses page. What each one has is written on the photo, what they decide is beside it. */
export function BILives() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Matching an idea to your life")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Three made-up examples" title="Same Six Checks, Three Different Answers" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The right idea depends as much on your life as on the market. Look at what each person has, before you look at what they chose.")}</p>} />
      <ol className="gutter space-y-6">
        {lives.map((c, i) => (
          <li key={c.k} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[27rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: c.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 to-transparent to-55%" />
                <p className="absolute inset-x-6 bottom-5 text-paper"><span className="block font-display text-[clamp(3rem,5vw,4.2rem)] leading-none tracking-wide">{t(c.fig)}</span><span className="block text-base">{t(c.figK)}</span></p>
              </div>
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-base font-semibold text-crimson-2">{t(c.who)}</p>
                <h3 className="mt-2 font-display text-[clamp(2.5rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide text-bone">{t(c.k)}</h3>
                <dl className="mt-auto grid gap-6 border-t border-veil/15 pt-6 max-lg:mt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("What would not fit")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.no)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("What fits better")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.yes)}</dd>
                  </div>
                </dl>
                <Link href={c.link.href} className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t(c.link.label)} <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

const questions = [
  "How many hours a week can I give this, for the next year?",
  "How many months can my family manage if it earns nothing?",
  "Do I enjoy the daily work, or only the idea of owning it?",
  "Who in my area has tried this before, and what happened to them?",
  "If I had to stop after six months, how much would I lose?",
];

/* 10. Five questions: he stands in his office across the full width, and the questions run down the dark side in large serif. */
export function BIQuestions() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Five questions to answer on paper")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="One quiet evening, with a pen" title="Five Questions Only You Can Answer" />
      <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-72 sm:h-[26rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in the office, with his team at work behind him" fill sizes="(max-width: 1024px) 96vw, 100vw" quality={90} className="object-cover object-[34%_20%] lg:object-[50%_14%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45% lg:bg-gradient-to-l lg:from-30% lg:via-[#07070a]/85 lg:via-52% lg:to-75%" />
        </div>
        <div className="gutter pb-10 lg:flex lg:justify-end lg:py-16">
          <div className="lg:w-[50%]">
            <ol>
              {questions.map((q, i) => (
                <li key={q} className="grid grid-cols-[2.4rem_1fr] border-t border-white/25 py-4 first:border-t-0">
                  <span className="font-display text-3xl leading-none text-[#ff3d5a]">{i + 1}</span>
                  <span className="font-serif text-[clamp(1.5rem,2.3vw,2rem)] italic leading-[1.18]">{t(q)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 border-t border-white/25 pt-5 text-base leading-relaxed text-paper/90"><span className="font-semibold text-paper">{t("Do the answers make you uncomfortable?")}</span> {t("Change the size of the plan before you change the idea. Half the stock, one product, or only weekends.")}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 11. Not on the list: how good ideas are noticed, as running text, and the Business 1.0 poster as the next step. */
export function BINext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const c = courses.find((x) => x.id === "business-1")!;
  return (
    <section aria-label={t("Your idea is not on the list")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Your idea is not here?" title="Good Businesses Are on Nobody’s List" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <motion.p {...rise()} className="max-w-2xl text-lg leading-relaxed text-bone">{t("Many of them begin when somebody notices a small problem in their own area, and gets tired of waiting for another person to solve it.")}</motion.p>
          <ul className="mt-6">
            {[
              { k: "A new IT park, and no good lunch.", v: "Four hundred people order from an app every day, and complain about it every day." },
              { k: "One machine that nobody can repair.", v: "Every farmer in the taluka sends it to the city, and loses a week each time." },
              { k: "A product your town is proud of.", v: "Relatives in Pune and Mumbai ask you to bring it, and nobody sells it online." },
            ].map((x) => (
              <motion.li key={x.k} {...rise(0, 16)} className="border-t border-veil/15 py-4 text-base leading-relaxed text-mist"><span className="block text-xl font-semibold leading-snug text-bone">{t(x.k)}</span><span className="mt-1 block">{t(x.v)}</span></motion.li>
            ))}
          </ul>
          <motion.p {...rise()} className="border-t border-veil/15 pt-5 text-base leading-relaxed text-mist">{t("For one week, write down every complaint you hear at home, at work and in the market. Run the best one through the six checks. When it passes, put it on one page and give it a name.")}</motion.p>
          <motion.div {...rise()} className="mt-5 flex flex-wrap gap-3">
            {[["CANVAS TEMPLATE", "/templates/business-model-canvas"], ["NAME GENERATOR", "/tools/business-name-generator"]].map(([l, h]) => (
              <Link key={h} href={h} className="inline-flex min-h-12 items-center rounded-full border border-veil/30 px-6 text-sm font-bold tracking-[0.1em] text-bone transition hover:border-bone">{t(l)}</Link>
            ))}
          </motion.div>
        </div>
        <motion.div {...rise(0.08, 40)}>
          <Link href={c.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper ring-1 ring-white/10 transition hover:ring-[#ff3d5a]">
            <span className="relative block min-h-[17rem] flex-1 overflow-hidden"><span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><CourseArt course={c} sizes="(max-width: 1024px) 96vw, 50vw" /></span></span>
            <span className="block p-6 sm:p-8">
              <span className="block font-display text-[clamp(2.4rem,3.4vw,3rem)] leading-[0.92] tracking-wide">{t("An Idea Is Step One of Fifteen")}</span>
              <span className="mt-3 block text-base leading-relaxed text-paper/90">{t("Business 1.0 takes you through the rest in Marathi, from market research to cash flow, sales and customer service. If your idea has passed even two of the six checks, start there.")}</span>
              <span className="mt-5 flex items-center justify-between gap-4 text-2xl font-bold">{c.price} <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm tracking-[0.1em]">{t("SEE THE COURSE")} <ArrowRight className="size-4" aria-hidden /></span></span>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function BIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about business ideas")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={biFaqs} kicker="Profit, money and time" title="Questions Before You Choose" intro="The most profitable business, zero investment, two ideas at once, and loans." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The masala unit and the three people on this page are made-up examples. We never promise earnings, because they depend on the owner, the place and the effort. Get your own quotes, and check licences on the official portal before you spend.")}</span></p>
    </section>
  );
}
