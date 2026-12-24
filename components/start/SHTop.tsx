"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { ActionLink, Ignore, Matters, NextStep, Opening, SubHeading, type Action } from "./Parts";
import { situations } from "./data";

/* 1. Hero: he sits at his desk facing the visitor, the title is on the darker left side, and five sentences run along the bottom. Each one leads to its situation. */
export function SHHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="sh-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:flex-col">
      <motion.div className="relative h-[23rem] sm:h-[30rem] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[4.5rem] lg:-z-10 lg:h-auto" initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE }}>
        <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill preload sizes="(max-width: 1024px) 166vw, 130vw" quality={90} className="object-cover object-[60%_20%] lg:object-[6%_20%]" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45% lg:from-12% lg:via-[#07070a]/80 lg:via-32% lg:to-55%" />
        <span aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-[#07070a] from-10% via-[#07070a]/75 via-38% to-transparent to-60% lg:block" />
      </motion.div>
      <div className="gutter lg:flex lg:flex-1 lg:items-center lg:pb-6 lg:pt-28">
        <div className="lg:w-[46%] lg:max-w-[40rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-[#ff3d5a]">
            <span aria-hidden className="h-px w-8 shrink-0 bg-[#ff3d5a]" />
            {t("Start here")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="sh-title" className="mt-4 font-display text-[clamp(3.4rem,6.6vw,6.4rem)] leading-[0.88] tracking-wide">
            {t("How to Start a Business in Marathi")} <span className="mt-1 block font-serif text-[0.58em] normal-case italic leading-[1.04] tracking-normal text-[#ff3d5a]">{t("first, find where you stand")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-lg text-base leading-relaxed text-paper/90">
            {t("The internet will give you 500 ideas, 20 schemes and ten videos on marketing. You need one next step. Which of these five sentences did you say last?")}
          </motion.p>
        </div>
      </div>
      <motion.ol {...rise(0.28)} aria-label={t("Choose your situation")} className="gutter mt-7 grid pb-8 lg:mt-0 lg:grid-cols-5 lg:gap-4 lg:pb-8">
        {situations.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="group flex h-full items-start gap-4 border-t border-white/30 py-4 transition-colors hover:border-[#ff3d5a] lg:flex-col lg:gap-2">
              <span className="font-display text-[2rem] leading-none text-[#ff3d5a]">{i + 1}</span>
              <span className="flex-1">
                <span className="block font-serif text-[1.4rem] italic leading-[1.15] lg:min-h-[4.6em] xl:min-h-[3.5em]">“{t(s.quote)}”</span>
                <span className="mt-2 flex items-center gap-2 text-base font-semibold text-paper/90">{t(s.short)} <ArrowDown className="size-4 transition-transform group-hover:translate-y-1" aria-hidden /></span>
              </span>
            </a>
          </li>
        ))}
      </motion.ol>
    </section>
  );
}

/* 2. How to use it: his portrait on the left, who he is and three short rules as running text on the right. */
export function SHBegin() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to use this page")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you choose" title="Do Not Pick the One You Wish You Were In" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative min-h-[22rem] overflow-hidden rounded-2xl sm:min-h-[28rem]">
          <Image src="/images/course-sales-marketing.webp" alt="Sagar Babar in a light blue blazer in a garden" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[50%_22%]" />
        </motion.div>
        <div className="flex flex-col justify-center">
          <motion.p {...rise()} className="font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] italic leading-[1.22] text-bone">{t("“I worked at IBM for about ten years, and then co-founded Comsense Technologies in 2014. So I have made the first of these moves myself.”")}</motion.p>
          <motion.p {...rise(0.06)} className="mt-3 text-base text-mist"><span className="font-semibold text-bone">{t("Sagar Babar")}</span>{t(", who has mentored more than 5,000 learners and entrepreneurs.")}</motion.p>
          <ol className="mt-8 border-b border-veil/15">
            {[
              { k: "Read all five sentences once.", v: "A salaried engineer and a kirana owner need different first steps. Choose the sentence you say at home, and not the one you would say on a stage." },
              { k: "Look at what to ignore.", v: "Every situation has two lists: what matters now, and what can wait. The second list usually saves more money than the first." },
              { k: "Do three small actions.", v: "Each one says how long it takes. None of them asks you to buy anything." },
            ].map((r, i) => (
              <motion.li key={r.k} {...rise(i * 0.08)} className="grid grid-cols-[2.6rem_1fr] border-t border-veil/15 py-4">
                <span className="font-display text-3xl leading-none text-crimson-2">{i + 1}</span>
                <p className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(r.k)}</span><span className="mt-1 block">{t(r.v)}</span></p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const first: (Action & { palette: Palette })[] = [
  { time: "One evening", k: "Shortlist Three Ideas", v: "Beside each one, write the skill it needs, who would buy, and how much money it takes to begin.", link: { label: "Score your ideas", href: "/topics/startup#ideas" }, palette: crimson },
  { time: "1 hour each", k: "Do the Money Check", v: "Add up everything until the first sale. If an idea needs more than you can afford to lose, park it.", link: { label: "See a sample cost sheet", href: "/stages/idea-stage#money" }, palette: ember },
  { time: "1 week", k: "Talk to Ten Buyers", v: "People who do not know you. Ask what they buy today, from whom, and what annoys them about it.", link: { label: "Questions to ask", href: "/topics/startup#twenty" }, palette: gold },
];

/* 3. Situation 1: three ideas of one young man, shown as posters with the verdict, then the two lists, then three action cards. */
export function SHNoIdea() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const ideas = [
    { k: "A Tiffin Service", v: "Possible, but he does not cook. He would depend on one cook from the first day.", tag: "Kept for later", img: "/images/course-canvas.webp", pos: "50% 18%", hot: false },
    { k: "A Mobile Accessories Stall", v: "Rent and the first stock together cost more than the ₹1.5 lakh he has saved.", tag: "Out, on money", img: "/images/sagar-about.webp", pos: "45% 20%", hot: false },
    { k: "Videos for Local Shops", v: "He asked ten shop owners. Four said they would pay ₹3,000 a month for regular reels.", tag: "Test this first", img: "/images/course-linkedin.webp", pos: "46% 16%", hot: true },
  ];
  return (
    <section aria-label={t("Situation 1: no idea yet")} className="pt-14 lg:pt-20">
      <Opening n={1}>{t("you have some savings or time, maybe a job you want to leave, and a family that keeps asking what you are going to do. You have read lists of business ideas, and each one looks too risky or too small.")}</Opening>
      <motion.div {...rise()} className="gutter grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Matters className="text-bone" items={[
          { k: "An idea that fits you.", v: "Your skills, your contacts, your money. A good idea for your cousin in Mumbai can be a bad one for you in Satara." },
          { k: "The real cost, before you fall in love.", v: "How much to begin, and how much every month after that." },
          { k: "Buyers who do not know you.", v: "Friends will say that it is a very nice idea." },
        ]} />
        <Ignore className="text-bone" items={["Company registration", "A logo", "A website", "Instagram followers", "Investors", "Scheme applications"]} note="None of these will help you choose. They feel like progress, and that is why they are dangerous in the first month." />
      </motion.div>
      <SubHeading>{t("One Week, Three Ideas")}</SubHeading>
      <motion.p {...rise()} className="gutter -mt-2 mb-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl">{t("An example: a 27-year-old in Kolhapur has ₹1.5 lakh saved and three ideas on a page. Finding the right one costs him a week of conversations and no money.")}</span></motion.p>
      <ol className="gutter grid gap-4 lg:grid-cols-3">
        {ideas.map((d, i) => (
          <motion.li key={d.k} {...rise(i * 0.08, 40)} className={`relative isolate flex h-[25rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ${d.hot ? "ring-2 ring-crimson" : "ring-white/10"}`}>
            <Image src={d.img} alt={photoAlt(d.img)} fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} style={{ objectPosition: d.pos }} className={`-z-20 object-cover ${d.hot ? "" : "grayscale"}`} />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-22% via-[#07070a]/75 via-44% to-transparent to-66%" />
            <p className={`w-max rounded px-2.5 py-0.5 text-base font-semibold ${d.hot ? "bg-crimson text-white" : "bg-paper text-[#0b0a0d]"}`}>{t(d.tag)}</p>
            <h4 className="mt-2.5 font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-[0.92] tracking-wide">{t(d.k)}</h4>
            <p className="mt-2 text-base leading-snug text-paper/90">{t(d.v)}</p>
          </motion.li>
        ))}
      </ol>
      <SubHeading>{t("Your First Three Actions")}</SubHeading>
      <ol className="gutter grid gap-4 lg:grid-cols-3">
        {first.map((a, i) => (
          <motion.li key={a.k} {...rise(i * 0.08, 40)} className="relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-lg p-6 text-paper ring-1 ring-white/10">
            <PosterBackdrop palette={a.palette} className="-z-10" />
            <p className="text-lg font-semibold">{t(a.time)}</p>
            <h4 className="mt-1 font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-[0.92] tracking-wide">{t(a.k)}</h4>
            <p className="mt-2.5 text-base leading-snug text-paper/90 lg:min-h-[4.2rem]">{t(a.v)}</p>
            <ActionLink link={a.link} className="mt-2 text-paper" />
          </motion.li>
        ))}
      </ol>
      <NextStep text="read how to test one idea with real money, before you leave a job or pay a deposit." links={[{ label: "IDEA STAGE GUIDE", href: "/stages/idea-stage" }, { label: "STARTUP GUIDE", href: "/topics/startup" }]} />
    </section>
  );
}

const second: Action[] = [
  { time: "2 hours", k: "Put the idea on one page", v: "Fill a Business Model Canvas in one sitting. If you cannot fill the boxes for customers and income clearly, stop there and fix that first.", link: { label: "Free canvas template", href: "/templates/business-model-canvas" } },
  { time: "1 hour", k: "Find your break-even", v: "How many sales a month will cover your costs? Write the number where you will see it every day.", link: { label: "How to work it out", href: "/stages/idea-stage#sums" } },
  { time: "30 minutes", k: "List your registrations", v: "Udyam is free. You will need a current account. Food businesses need FSSAI, and many shops need a Shop Act registration. Take only what your business needs.", link: { label: "Which ones, and when", href: "/topics/startup#registrations" } },
];

/* 4. Situation 2: one glowing panel turns a fear into a sum, line by line; the two lists are joined panels, and the actions are the tiles of the courses page. */
export function SHIdea() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const sum = [
    { f: "₹9,000", k: "costs every month", v: "gas, packing, phone, a small rent share" },
    { f: "₹150", k: "left from one cake", v: "after flour, butter and the box" },
    { f: "60", k: "cakes a month", v: "₹9,000 ÷ ₹150, only to cover the costs" },
  ];
  return (
    <section aria-label={t("Situation 2: an idea, nothing started")} className="pt-24 lg:pt-36">
      <Opening n={2}>{t("you can describe your business in one line. You have looked at a shop for rent or the price of a machine. Now you are waiting for confidence, and it may never come on its own.")}</Opening>
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-9 lg:p-12">
          <PosterBackdrop palette={rose} className="-z-10" />
          <p className="text-lg font-semibold">{t("A home bakery in Nashik, an example")}</p>
          <dl className="mt-6 grid gap-7 lg:grid-cols-3 lg:gap-6">
            {sum.map((s, i) => (
              <motion.div key={s.k} {...rise(0.1 + i * 0.14)} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-base leading-relaxed text-paper/90"><span className="block text-lg font-semibold text-paper">{t(s.k)}</span>{t(s.v)}</dt>
                <dd className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide">{s.f}</dd>
              </motion.div>
            ))}
          </dl>
          <p className="mt-8 max-w-4xl border-t border-white/25 pt-6 font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] italic leading-[1.2]">{t("“Will it work?” is a fear. “Can I sell two cakes a day?” is a question, and she can answer it in two weeks by taking orders, before she buys a bigger oven.")}</p>
        </div>
        <div className="mt-6 grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[1.2fr_1fr]">
          <Matters className="bg-ink-2 p-6 text-bone sm:p-10" items={[
            { k: "The whole idea on one page.", v: "The gaps show themselves when you have to write them down." },
            { k: "Your break-even number.", v: "The sales a month that pay for the shop, before anything comes to you." },
            { k: "The basic registrations, done right.", v: "Only the ones that your business needs." },
          ]} />
          <Ignore className="bg-ink-3 p-6 text-bone sm:p-10" items={["Big branding", "Hiring", "A second location", "A large loan"]} note="A loan bigger than your first six months of expenses only makes the fear bigger." />
        </div>
      </motion.div>
      <SubHeading>{t("Your First Three Actions")}</SubHeading>
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 lg:grid-cols-3">
          {second.map((a, i) => (
            <motion.li key={a.k} {...rise(i * 0.06)} className="flex flex-col items-start bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-8">
              <p className="font-display text-[2.8rem] leading-none tracking-wide text-crimson-2">{t(a.time)}</p>
              <h4 className="mt-5 text-xl font-semibold leading-snug text-bone">{t(a.k)}</h4>
              <p className="mb-3 mt-2 text-base leading-relaxed text-mist">{t(a.v)}</p>
              <div className="mt-auto"><ActionLink link={a.link} /></div>
            </motion.li>
          ))}
        </ol>
      </div>
      <NextStep text="if you want to be taken through the canvas, or through the whole start, two short Marathi courses do that." links={[{ label: "BUSINESS 1.0, ₹999", href: "/courses/business-1.0" }, { label: "BUSINESS CANVAS, ₹499", href: "/courses/business-canvas" }]} />
    </section>
  );
}

const third: Action[] = [
  { time: "1 day", k: "Open a second account, and pay yourself", v: "A fixed amount on a fixed date. The rest belongs to the business, even in a good month.", link: { label: "How two accounts work", href: "/stages/0-to-10-lakh#two-accounts" } },
  { time: "Half a day", k: "Check the margin on five items", v: "Take your five best sellers. Owners often find one popular item that earns almost nothing.", link: { label: "Shop profit calculator", href: "/tools/shop-profit-calculator" } },
  { time: "1 week", k: "Set up a small customer system", v: "A Google Business Profile, one WhatsApp list, and the habit of asking every happy customer to send one friend.", link: { label: "Set up your Google listing", href: "/topics/marketing#google" } },
];

/* 5. Situation 3: the kirana shop as one joined strip, thin margin on the left, him in the middle, healthy margin on the right; the actions are wide ruled rows with the time set large. */
export function SHSmall() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Situation 3: running, under ₹10 lakh a year")} className="pt-24 lg:pt-36">
      <Opening n={3}>{t("the business has customers, and you do almost everything yourself. Money comes in, and you are not sure where it goes. Home and business share one pocket.")}</Opening>
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[1fr_minmax(0,22rem)_1fr]">
          <div className="flex flex-col justify-end bg-ink-2 p-6 sm:p-9">
            <p className="text-base font-semibold text-bone">{t("Loose sugar and oil")}</p>
            <p className="mt-2 font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide text-bone">{t("2 to 4%")}</p>
            <p className="mt-3 text-base leading-relaxed text-mist">{t("His biggest sellers. They fill the shop with people, and leave almost nothing in the drawer.")}</p>
          </div>
          <div className="relative min-h-[20rem] max-lg:order-first lg:min-h-[25rem]">
            <Image src="/images/course-business-1.webp" alt="Sagar Babar in a blue suit beside a tall window" fill sizes="(max-width: 1024px) 96vw, 30rem" quality={90} className="object-cover object-[46%_20%]" />
          </div>
          <div className="flex flex-col justify-end bg-crimson p-6 text-white sm:p-9">
            <p className="text-base font-semibold">{t("Dry fruits and home-made snacks")}</p>
            <p className="mt-2 font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide">{t("15 to 20%")}</p>
            <p className="mt-3 text-base leading-relaxed">{t("They stood on the back shelf. He moved them to the counter, and told his regular customers about them.")}</p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("A kirana shop near Pune, an example.")}</span> {t("It sells about ₹70,000 a month. The month changes without a single new customer.")}</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Matters className="text-bone" items={[
            { k: "Business money kept apart from home money.", v: "Begin today. Everything else on this list depends on it." },
            { k: "What each item leaves in your hand.", v: "After every cost, and that includes wastage and your own time." },
            { k: "A way to get customers that you can repeat.", v: "So that you do not sit and wait for word of mouth." },
          ]} />
          <Ignore className="text-bone" items={["A fancy app", "A big team", "A second city", "Paid ads"]} note="Advertising before you know your margin only sells more of the item that earns nothing." />
        </div>
      </motion.div>
      <SubHeading>{t("Your First Three Actions")}</SubHeading>
      <ol className="gutter">
        {third.map((a, i) => (
          <motion.li key={a.k} {...rise(i * 0.06)} className="grid gap-x-8 gap-y-2 border-t border-veil/15 py-6 last:border-b lg:grid-cols-[16rem_1fr_auto] lg:items-center">
            <p className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-none tracking-wide text-crimson-2">{t(a.time)}</p>
            <div className="max-w-2xl">
              <h4 className="text-xl font-semibold leading-snug text-bone">{t(a.k)}</h4>
              <p className="mt-1 text-base leading-relaxed text-mist">{t(a.v)}</p>
            </div>
            <ActionLink link={a.link} />
          </motion.li>
        ))}
      </ol>
      <NextStep text="the guide for this stage has a weekly money sheet, a way to price one item, and rules for giving credit." links={[{ label: "₹0 TO ₹10 LAKH GUIDE", href: "/stages/0-to-10-lakh" }, { label: "MARKETING GUIDE", href: "/topics/marketing" }]} />
    </section>
  );
}
