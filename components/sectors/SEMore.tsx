"use client";

import { photoAlt } from "@/lib/photo-alt";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { ArrowRight } from "lucide-react";
import PosterRail from "@/components/course-page/PosterRail";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { courses } from "@/components/home/sections/data";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { seFaqs } from "./data";

const numbers = [
  { k: "Restaurants and Food", n: ["Food cost as a share of sales", "Food thrown away", "Customers who came back"], img: "/images/women/tiffin.webp", pos: "36% 50%" },
  { k: "Kirana and Retail", n: ["Stock not moved in 60 days", "Money owed on credit", "Average bill"], img: "/images/msme/bills.webp", pos: "50% 40%" },
  { k: "Distribution", n: ["Credit days given", "Credit days received", "Sales on each delivery route"], img: "/images/msme/aisle.webp", pos: "50% 40%" },
  { k: "Manufacturing", n: ["Machine hours used", "Rejection rate", "Days to receive payment"], img: "/images/msme/grinder.webp", pos: "45% 40%" },
  { k: "Agency and IT", n: ["Billable hours", "Income from each client", "Share of the largest client"], img: "/images/course-linkedin.webp", pos: "46% 15%" },
  { k: "Coaching Classes", n: ["Enrolments in each batch", "Fees collected on time", "Students who stay"], img: "/images/gallery/reci-07.webp", pos: "60% 60%" },
  { k: "Salons", n: ["Customers who come again", "Average bill", "Days with empty chairs"], img: "/images/women/mehndi.webp", pos: "50% 45%" },
  { k: "Transport", n: ["Kilometres for each vehicle", "Fuel cost for each trip", "Days until payment"], img: "/images/msme/warehouse.webp", pos: "62% 55%" },
];

/* 8. Numbers: the home page's Our Courses track. Eight photo posters, each with three numbers to look at on Saturday. */
export function SENumbers() {
  const { t } = useLanguage();
  const slides: ReactNode[] = numbers.map((x) => (
    <article key={x.k} className="relative isolate flex h-[27rem] w-[80vw] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:w-[24rem] sm:p-8 lg:h-[min(32rem,68vh)] lg:w-[26rem]">
      <Image src={x.img} alt={photoAlt(x.img)} fill sizes="(max-width: 1024px) 115vw, 58rem" quality={90} style={{ objectPosition: x.pos }} className="pointer-events-none -z-20 object-cover" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-26% via-[#07070a]/75 via-50% to-transparent to-72%" />
      <h3 className="font-display text-[clamp(2.4rem,3.2vw,3rem)] leading-[0.92] tracking-wide">{t(x.k)}</h3>
      <ol className="mt-3">
        {x.n.map((n, i) => (
          <li key={n} className="flex items-baseline gap-3 border-t border-white/25 py-2.5 text-lg font-semibold leading-snug"><span className="font-display text-2xl font-normal leading-none text-[#ff3d5a]">{i + 1}</span>{t(n)}</li>
        ))}
      </ol>
    </article>
  ));
  return (
    <section aria-label={t("Numbers to watch by industry")} className="pt-24 lg:pt-32">
      <PosterRail kicker="Ten minutes every Saturday" title="Three Numbers for Your Trade" intro="You already look at sales and cash. Add these three for your own trade, and write them on the same sheet every week. After two months the sheet will show you what to fix." label="Trade" slides={slides} />
    </section>
  );
}

const cash = [
  { k: "A Kirana Store in Jalgaon", fig: "Month end", figK: "is when they promise to pay", why: "Regular customers buy on credit and settle “at the end of the month”, which keeps slipping. The wholesaler wants his money within a week.", fix: "In the credit register. One limit for each customer, one fixed date, and a polite reminder that goes to everybody.", img: "/images/msme/bills.webp", pos: "50% 45%", link: { label: "Rules for giving credit", href: "/stages/0-to-10-lakh#credit" } },
  { k: "A Fabrication Unit in Bhosari", fig: "60 to 90 days", figK: "until the client pays", why: "It buys the steel first, takes three weeks to finish the order, and then waits for a large company’s payment cycle.", fix: "In the terms. An advance on large orders, a bill at every stage, and a look at the client’s payment record before saying yes.", img: "/images/msme/welding.webp", pos: "42% 50%", link: { label: "Plan cash for a big order", href: "/stages/10-lakh-to-1-crore#big-order" } },
  { k: "A Digital Agency in Pune", fig: "“One small change”", figK: "for the fifth time", why: "Work begins on a handshake, the client keeps changing the brief, and then the last invoice is disputed.", fix: "In the contract. A written scope, an advance before the work begins, and a price for changes after the agreed rounds.", img: "/images/course-canvas.webp", pos: "50% 22%", link: { label: "Selling to companies", href: "/topics/sales" } },
];

/* 9. Cash: the stacking cards of the courses page. The same sentence in three trades, with the reason and the fix, and a real photo of each trade. */
export function SECash() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The same cash problem in three industries")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Three made-up examples" title="“Cash Is Always Short”" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Owners in every trade say this sentence. The reason is different each time, and so is the place where you fix it.")}</p>} />
      <ol className="gutter space-y-6">
        {cash.map((c, i) => (
          <li key={c.k} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[27rem] lg:grid-cols-2">
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: c.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 to-transparent to-65%" />
                <p className="absolute inset-x-6 bottom-5 text-paper sm:inset-x-9 sm:bottom-7"><span className="block font-display text-[clamp(2.8rem,4.6vw,4.4rem)] leading-[0.92] tracking-wide">{t(c.fig)}</span><span className="mt-1 block text-lg">{t(c.figK)}</span></p>
              </div>
              <div className="flex flex-col p-6 sm:p-9">
                <h3 className="font-display text-[clamp(2.3rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{t(c.k)}</h3>
                <dl className="mt-auto space-y-5 border-t border-veil/15 pt-6 max-lg:mt-6">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("Why it is short")}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-mist">{t(c.why)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-crimson-2">{t("Where to fix it")}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-bone/90">{t(c.fix)}</dd>
                  </div>
                </dl>
                <Link href={c.link.href} className="mt-3 inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t(c.link.label)} <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-7 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Now exchange the three fixes.")}</span> {t("Nothing improves. A credit register will not settle the agency’s invoice, and a written scope is no use to a kirana owner. That is why advice from another trade so often fails.")}</span></motion.p>
    </section>
  );
}

const changes = [
  { a: "Alterations, one by one", b: "Uniforms for two schools", v: "A tailoring unit adds one bulk contract. The same machines run full in the slow months." },
  { a: "One teacher’s evenings", b: "A second batch", v: "A trained teacher takes it, or the lessons are recorded. The founder’s hours stop being the limit." },
  { a: "Raw milk at a fixed rate", b: "Paneer, curd and ghee", v: "Now the quality decides the price, and not only the collection centre." },
  { a: "The lowest price in the market", b: "Price with fitting and delivery", v: "A trading business adds a service that customers are ready to pay for." },
];

/* 10. The ceiling: a tall photo of a sewing machine on the left, and four owners who changed how they earn, before and after in large type. */
export function SECeiling() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs that a business model has reached its limit")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Hard work, same income" title="When the Trade Itself Has a Ceiling" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("You work more every year and earn about the same. Often nothing is wrong with you. The way the business earns has a limit, and one change can lift it.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative min-h-[22rem] overflow-hidden rounded-2xl sm:min-h-[28rem]">
          <Image src="/images/women/sewing.webp" alt="Hands guiding white cloth through a sewing machine" fill sizes="(max-width: 1024px) 108vw, 90vw" quality={90} className="object-cover object-[52%_50%]" />
        </motion.div>
        <ul>
          {changes.map((c) => (
            <motion.li key={c.a} {...rise(0, 20)} className="border-t border-veil/15 py-6 first:border-t-0 first:pt-0">
              <p className="font-display text-[clamp(1.7rem,2.6vw,2.4rem)] leading-none tracking-wide text-mist">{t(c.a)}</p>
              <p className="mt-1.5 flex items-start gap-3 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.94] tracking-wide text-bone"><ArrowRight className="mt-[0.1em] size-[0.75em] shrink-0 text-crimson-2" aria-hidden /><span><span className="sr-only">{t("became")} </span>{t(c.b)}</span></p>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(c.v)}</p>
            </motion.li>
          ))}
          <motion.li {...rise()} className="border-t border-veil/15 pt-5 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Test it while the old business still pays the bills.")}</span> {t("Two schools, one batch, ten kilos of paneer. If it works for three months, make it bigger.")}</motion.li>
        </ul>
      </div>
    </section>
  );
}

const moves = [
  { q: "Who pays first in that trade, and who waits?", a: "Ask how long the gap is. This is the part that experience from your present trade will not teach you." },
  { q: "Which licences does it need?", a: "A food business, a pharmacy and a factory each bring their own papers." },
  { q: "Who will run the present business?", a: "Many owners damage a working business by looking away from it too early." },
  { q: "What if it needs a year to break even?", a: "Plan the cash for that year before you start." },
  { q: "Who will tell you the truth about it?", a: "Buy an experienced owner a cup of tea, and ask what the first year cost." },
];

/* 11. A new trade: him in conversation on stage across the full width, and five questions in columns under the photo. */
export function SEMove() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Before moving into a new industry")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="A kirana owner opening a restaurant" title="Before You Enter a New Trade" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Success in one trade gives you courage for the next. The courage moves with you, and the knowledge only partly. Answer these five first.")}</p>} />
      <motion.figure {...rise(0, 40)}>
        <div className="relative h-60 overflow-hidden sm:h-96 lg:h-[min(28rem,56vh)]">
          <Image src="/images/course-s1.webp" alt="Sagar Babar in conversation on an MEDC stage" fill sizes="(max-width: 1024px) 137vw, 100vw" quality={90} className="object-cover object-[24%_25%] sm:object-[50%_20%]" />
        </div>
        <figcaption className="gutter mt-3 text-sm text-mist">{t("Sagar in conversation on stage at MEDC")}</figcaption>
      </motion.figure>
      <ol className="gutter mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
        {moves.map((m, i) => (
          <motion.li key={m.q} {...rise((i % 3) * 0.07)} className={`border-t border-veil/20 pt-5 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
            <h3 className="font-serif text-[clamp(1.6rem,2.3vw,2rem)] italic leading-[1.15] text-bone">{t(m.q)}</h3>
            <p className="mt-2 max-w-lg text-base leading-relaxed text-mist">{t(m.a)}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const voices = [
  { id: "GsJCCjTZhZg", trade: "Food", who: "Rahul Papal", v: "Ladachi Kulfi, and how it reached 650+ outlets", len: "42:57" },
  { id: "oiziuHopi3A", trade: "Farming", who: "Vilas Shinde", v: "Turning farming into a ₹2,600 crore company", len: "1:33:11" },
  { id: "ab2rj_SV4BY", trade: "Poultry", who: "Saurabh Tapkir", v: "A company that began in a small shed", len: "1:17:11" },
  { id: "MNBSxvriNJg", trade: "Property", who: "Atul Shirodkar", v: "From a slum to real estate", len: "41:40" },
  { id: "Th8L-mwMXKM", trade: "IT services", who: "Sunil Kulkarni", v: "How he listed his company on the share market", len: "29:23" },
  { id: "myxqk0iUkFc", trade: "Education", who: "Sarika Babar", v: "Leaving an IT job to build a school business", len: "47:42" },
];

/* 12. Founders: six podcast talks in two rows, each marked with its trade. */
export function SEVoices() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Founders from different trades")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="From Sagar’s podcast, in Marathi" title="Hear It From Your Own Trade" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Six founders, six trades. Listen for one thing in each talk: how the money moved in the first two years.")}</p>} />
      <ul className="gutter grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {voices.map((x, i) => (
          <motion.li key={x.id} {...rise((i % 3) * 0.07)}>
            <Screen slot={`se-${x.id}`} video={{ id: x.id, title: `${t(x.who)}: ${t(x.v)}`, len: x.len }} small sizes="(max-width: 640px) 100vw, 33vw" />
            <p className="mt-3 text-base font-semibold text-crimson-2">{t(x.trade)}</p>
            <h3 className="font-display text-[2rem] leading-none tracking-wide text-bone">{t(x.who)}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-mist">{t(x.v)}</p>
          </motion.li>
        ))}
      </ul>
      <p className="gutter mt-6 text-base text-mist">{t("These founders are podcast guests, not course students.")}</p>
    </section>
  );
}

/* 13. The bundle: the basics that every trade shares, in one wide panel with the course poster. */
export function SEHelp() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const c = courses.find((x) => x.id === "ultimate-bundle")!;
  return (
    <section aria-label={t("The basics that every trade shares")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="A dairy and an agency both need these" title="The Same Basics Under Every Trade" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl bg-crimson text-white lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-6 sm:p-10 lg:p-12">
            <h3 className="font-display text-[clamp(2.6rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide">{t("The Ultimate Business Bundle")}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed">{t("This page tells you what is special about your trade. Under it lie the same few things for everybody: the right price, a way to sell, and a sheet that shows the cash. The bundle teaches them in Marathi, in three courses.")}</p>
            <ul className="mt-6 border-b border-white/35">
              {["Business 1.0", "Sales & Marketing", "Business Canvas"].map((x) => (
                <li key={x} className="border-t border-white/35 py-3 text-lg font-semibold">{t(x)}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href={c.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("SEE THE BUNDLE")} <ArrowRight className="size-4" aria-hidden /></Link>
              <span className="font-display text-[3rem] leading-none tracking-wide">{c.price}</span>
            </div>
          </div>
          <div className="relative min-h-[20rem] sm:min-h-[26rem]">
            <CourseArt course={c} sizes="(max-width: 1024px) 96vw, 50vw" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function SEFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the industry guide")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={seFaqs} kicker="Two trades, no trade, new trade" title="Questions About Your Industry" intro="What to read first, what is missing, and where the examples come from." />
    </section>
  );
}
