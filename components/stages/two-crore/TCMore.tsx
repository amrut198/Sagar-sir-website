"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, CalendarClock, HandCoins, Percent, UserMinus, UserPlus, type LucideIcon } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { tcFaqs } from "./data";

const places = [
  { k: "In Your Price List", who: "The fastest place to look", fig: "+₹6 lakh", did: "He had not touched most prices for three years. Diesel, wages and rent went up in that time, and he paid for it himself.", learned: "Four percent more margin on ₹1.5 crore is ₹6 lakh a year. Selling 20 percent more at the old margin would bring about ₹5.4 lakh, with a lot more work.", img: "/images/course-canvas.webp", pos: "50% 22%" },
  { k: "In Other People’s Pockets", who: "The largest place", fig: "₹20 lakh", did: "Customers hold about ₹20 lakh of his money on any day. He pays his own suppliers in 30 days, and waits up to 90 days for his share.", learned: "If the big client pays in 45 days in place of 90, about ₹5.5 lakh comes back once, and stays back. He does not have to sell one extra box for it.", img: "/images/course-bundle.webp", pos: "36% 32%" },
  { k: "On Your Own Shelf", who: "The place nobody counts", fig: "60 days", did: "A supplier offered a scheme, so he bought for four months. The goods are still there, behind the goods that sell.", learned: "Anything that has not moved in 60 days is cash in a box. Sell it with something that moves, return it, or let it go at cost. Then buy for 15 days at a time.", img: "/images/sagar-about.webp", pos: "45% 28%" },
];

/* 5. Three places: the stacking cards of the courses page. What happened and what it is worth on the left, his poster with the figure on the right. */
export function TCPlaces() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Three places where the money is")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Back to the distributor" title="Three Places the Money Is Hiding" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Before you look for new customers or a new loan, look here. All three are already inside the business.")}</p>} />
      <ol className="gutter space-y-6">
        {places.map((c, i) => (
          <li key={c.k} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[27rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-base text-mist"><span className="mr-2 font-display text-2xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>{t(c.who)}</p>
                <h3 className="mt-3 font-display text-[clamp(2.5rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide text-bone">{t(c.k)}</h3>
                <dl className="mt-auto grid gap-6 border-t border-veil/15 pt-6 max-lg:mt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("How it got there")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.did)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-crimson-2">{t("What it is worth")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-bone/90">{t(c.learned)}</dd>
                  </div>
                </dl>
              </div>
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: c.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/90 to-transparent to-45%" />
                <p className="absolute bottom-5 left-6 font-display text-[clamp(3rem,5vw,4.6rem)] leading-none tracking-wide text-paper">{t(c.fig)}</p>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

const talk = [
  { k: "Begin with thanks and a number.", v: "“You are our largest customer. Last year we supplied you goods worth ₹45 lakh, and never missed a Monday.”" },
  { k: "Say what must change, and from when.", v: "“From April we need payment in 45 days. We are asking all our customers for this.”" },
  { k: "Give them a way to say yes.", v: "“If 45 is difficult, pay half on delivery and the rest in 60 days. Or keep 90 days, at our normal price.”" },
];

/* 6. The conversation: a wide photo of him on stage in conversation, and the three things to say set in large serif under it. */
export function TCTalk() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to talk to a big client about payment")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The talk you keep postponing" title="How to Ask a Big Client to Pay Sooner" />
      <motion.figure {...rise(0, 40)}>
        <div className="relative h-60 overflow-hidden sm:h-96 lg:h-[min(27rem,54vh)]">
          <Image src="/images/course-s1.webp" alt="Sagar Babar in conversation on an MEDC stage" fill sizes="(max-width: 1024px) 137vw, 100vw" quality={90} className="object-cover object-[24%_25%] sm:object-[50%_20%]" />
        </div>
        <figcaption className="gutter mt-3 text-sm text-mist">{t("Sagar in conversation on stage at MEDC")}</figcaption>
      </motion.figure>
      <ol className="gutter mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-3">
        {talk.map((x, i) => (
          <motion.li key={x.k} {...rise(i * 0.08)} className="border-t border-veil/20 pt-5">
            <h3 className="text-base font-semibold text-crimson-2">{i + 1}. {t(x.k)}</h3>
            <p className="mt-3 font-serif text-[clamp(1.5rem,2.1vw,1.85rem)] italic leading-[1.22] text-bone">{t(x.v).split("₹").flatMap((p, k) => (k ? [<span key={k} className="mr-[0.04em] font-sans text-[0.8em] not-italic">₹</span>, p] : [p]))}</p>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-8 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Prepare before you go.")}</span> {t("If this client leaves, the distributor loses about ₹5 lakh of gross profit in a year, and gets ₹11 lakh of his own money back. He first spends two months visiting the twelve shops and finding five more like them. Then he can ask calmly, because he will survive a no.")}</span></motion.p>
    </section>
  );
}

const limits = [
  { who: "Salesperson", d: "Up to 3%", c: "15 days, up to ₹25,000", p: "Samples and small expenses", cls: "bg-ink-2 text-bone", sub: "text-mist", line: "border-veil/15" },
  { who: "Manager", d: "Up to 7%", c: "30 days, up to ₹1 lakh", p: "Purchases up to ₹50,000", cls: "bg-ink-3 text-bone", sub: "text-mist", line: "border-veil/15" },
  { who: "You", d: "Above 7%", c: "Anything longer or larger", p: "New machines, new people, new lines", cls: "bg-crimson text-white", sub: "text-white/90", line: "border-white/35" },
];

/* 7. Who can say yes: three joined panels that get stronger from left to right, with the same three limits in each. */
export function TCLimits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Who can approve what")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Ten people, one page" title="Who Is Allowed to Say Yes?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("What worked with five people breaks with fifteen. Everybody says yes to customers in their own way, or everybody waits for you. Write the limits once. These are sample figures, so put in your own.")}</p>} />
      <div className="gutter">
        <ol className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-3">
          {limits.map((l, i) => (
            <motion.li key={l.who} {...rise(i * 0.08)} className={`p-6 sm:p-9 ${l.cls}`}>
              <h3 className="font-display text-[clamp(2.4rem,3.8vw,3.6rem)] leading-none tracking-wide">{t(l.who)}</h3>
              <dl className="mt-6">
                {[["Discount", l.d], ["Credit to a customer", l.c], ["Spending", l.p]].map(([k, v]) => (
                  <div key={k} className={`border-t py-4 ${l.line}`}>
                    <dt className={`text-base ${l.sub}`}>{t(k)}</dt>
                    <dd className="mt-0.5 text-lg font-semibold leading-snug">{t(v)}</dd>
                  </div>
                ))}
              </dl>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Read it out in the next weekly meeting.")}</span> {t("Half of the quarrels at this size are about work that nobody has written down. When somebody makes a mistake inside their limit, talk to them later, alone, and do not take the limit back.")}</motion.p>
      </div>
    </section>
  );
}

const numbers: { icon: LucideIcon; k: string; f: string; v: string; span: string }[] = [
  { icon: Percent, k: "Margin by customer group", f: "18%, but 11% from one client", v: "One overall figure hides everything. Cut it by customer, or by product, and the weak part shows itself.", span: "lg:col-span-3" },
  { icon: CalendarClock, k: "Days you wait and days you get", f: "You wait 49, you get 30", v: "For the nineteen days in between you use your own money, or the bank’s. Watch if the gap is growing.", span: "lg:col-span-3" },
  { icon: UserPlus, k: "Cost of one new customer", f: "₹48,000 ÷ 6 = ₹8,000", v: "Salesperson, travel and advertising for a month, divided by the new customers who came.", span: "lg:col-span-2" },
  { icon: UserMinus, k: "Customers who stopped", f: "Bought last quarter, not in this one", v: "Call each of them yourself. It costs less than ₹8,000.", span: "lg:col-span-2" },
  { icon: HandCoins, k: "Money owed for over 60 days", f: "Name, amount, date", v: "Read the list aloud every Monday, until it gets shorter.", span: "sm:col-span-2 lg:col-span-2" },
];

/* 8. Five numbers: the joined tiles of "How the Courses Are Built" on the courses page, each with its own small sum. */
export function TCNumbers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Five numbers for the fifth of every month")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="On the fifth of every month" title="Five Numbers on One Page" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Turnover is not one of them. Ask your accountant for these, and keep twelve months in a row on the same sheet.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-6">
          {numbers.map((n, i) => (
            <motion.li key={n.k} {...rise(i * 0.06)} className={`group bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7 ${n.span}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><n.icon className="size-5" aria-hidden /></span>
              </div>
              <h3 className={`mt-5 font-semibold leading-snug text-bone ${i < 2 ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(n.k)}</h3>
              <p className="mt-1.5 text-base font-semibold text-crimson-2">{t(n.f)}</p>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mist">{t(n.v)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const jobs: { k: string; v: string; palette: Palette }[] = [
  { k: "Cut the sales by customer", v: "Four groups, five columns, one afternoon with your accountant.", palette: crimson },
  { k: "Raise one price", v: "Take the item with the thinnest margin. Raise it, or stop selling it.", palette: ember },
  { k: "Visit the quiet customers", v: "The ones who pay on time and never call. Ask what else they buy, and from whom.", palette: gold },
  { k: "Have the big talk", v: "Only after job three. Take the numbers with you.", palette: rose },
  { k: "Go away for two days", v: "Leave the page of limits on the wall. Note every call you still get.", palette: silver },
];

/* 9. This quarter: the home page's How I Help rail. Five jobs in order, because the fourth is safe only after the third. */
export function TCQuarter() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("What to fix first")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="In this order" title="Five Jobs for One Quarter" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Do not push sales for these three months. You will probably sell a little less, and keep a little more.")}</p>} />
      <ol className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-2">
        {jobs.map((j, i) => (
          <motion.li key={j.k} className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[420px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(13rem,29vw,23rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8">{i + 1}</span>
            <div className="relative z-10 h-[85%] w-[230px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 light:shadow-none sm:w-[270px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={j.palette} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-paper">
                <h3 className="font-display text-[2rem] leading-[0.92] tracking-wide sm:text-[2.3rem]">{t(j.k)}</h3>
                <p className="mt-2.5 text-base leading-snug text-paper/85">{t(j.v)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const wait = [
  { k: "A bigger office to look bigger.", v: "Customers at this size care about delivery and dues." },
  { k: "New products that take your team’s attention.", v: "First sell more of what already leaves you 22 percent." },
  { k: "A senior manager without a clear job.", v: "Write the job and the limits first. A title alone will cost you a year." },
  { k: "One more client like the big one.", v: "If nearly a third of sales already comes from one customer, look for ten small ones." },
];

/* 10. What can wait: Dr. Prasad Pradhaan's talk large on the left, four things to refuse as running text on the right. */
export function TCWait() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What can wait")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you grow again" title="What You Can Refuse This Year" />
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <motion.div {...rise(0, 40)}>
          <Screen slot="tc-prasad" video={{ id: "KmK1s3d32Gc", title: "Dr. Prasad Pradhaan on going from ₹1 crore to ₹1,000 crore", len: "45:21" }} sizes="(max-width: 1024px) 100vw, 58vw" />
          <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("Dr. Prasad Pradhaan begins at ₹1 crore")}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">{t("His subject is taking a company from ₹1 crore to ₹1,000 crore, so his story starts where you are today. Listen for how the owner’s own job changes on the way. In Marathi.")}</p>
        </motion.div>
        <ul className="space-y-6 lg:pt-1">
          {wait.map((l) => (
            <motion.li key={l.k} {...rise(0, 16)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(l.k)}</span><span className="mt-1 block">{t(l.v)}</span></motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 11. Bundle or mentorship: the joined panels of "Courses or Mentorship?" on the courses page, with the words of a learner who was scaling an agency. */
export function TCHelp() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Bundle or mentorship")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="If you want help with this" title="Learn It, or Do It Together?" />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <motion.div {...rise()} className="flex flex-col items-start bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide text-bone">{t("Ultimate Bundle")}</h3>
            <p className="mt-1 font-display text-3xl leading-none tracking-wide text-crimson-2">₹3,499</p>
            <p className="mb-7 mt-4 max-w-lg text-base leading-relaxed text-mist">{t("If your team is still small and you want the method: pricing, cash flow, follow-up and the sales report, in three Marathi courses. You and one person from your team can watch them together.")}</p>
            <Link href="/courses/ultimate-business-bundle" className="mt-auto inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">{t("SEE THE BUNDLE")} <ArrowRight className="size-4" aria-hidden /></Link>
          </motion.div>
          <motion.div {...rise(0.08)} className="flex flex-col items-start bg-crimson p-6 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t("6-Month Mentorship")}</h3>
            <p className="mt-1 font-display text-3xl leading-none tracking-wide">{t("By application")}</p>
            <p className="mb-7 mt-4 max-w-lg text-base leading-relaxed">{t("If you know what to do and it still does not happen. One four-hour session a month, about 20 minutes on your own numbers in each, and a review call from Sagar’s team every week.")}</p>
            <Link href="/mentorship" className="mt-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("SEE THE MENTORSHIP")} <ArrowRight className="size-4" aria-hidden /></Link>
          </motion.div>
        </div>
        <motion.figure {...rise()} className="mt-10 max-w-4xl">
          <blockquote className="font-serif text-[clamp(1.6rem,2.6vw,2.3rem)] italic leading-[1.2] text-bone">{t("“I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective.”")}</blockquote>
          <figcaption className="mt-3 text-base text-mist"><span className="font-semibold text-bone">{t("Rohan Deshmukh")}</span>, {t("digital marketing agency, Mumbai. Course learner.")}</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TCFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions at the ₹1 to ₹2 crore stage")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={tcFaqs} kicker="Profit, clients and people" title="Questions About Growing With Profit" intro="Thin margins, big clients, loans and a team that has outgrown you." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The distributor and the electrical shop on this page are made-up examples, and the approval limits are samples. Take your CA’s advice before you change credit terms or borrow.")}</span></p>
    </section>
  );
}
