"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Check } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: the second page of the stage family. A large crimson 2 stands behind him, this time on the left with the text on the right, and the six stages run along the bottom. */
export function TLHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="tl-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:left-0 lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[54%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] right-[2%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:right-[12%] sm:[font-size:38rem] lg:right-0 lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          2
        </motion.span>
        <motion.div className="absolute inset-y-0 left-0 right-[22%] pt-4 lg:right-[24%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:justify-end lg:pb-8 lg:pt-28">
        <div className="lg:w-[42%] lg:max-w-[36rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 2 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="tl-title" className="mt-4 font-display text-[clamp(3.4rem,6.6vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("₹0 to ₹10 Lakh")} <span className="block font-serif text-[0.62em] normal-case italic leading-[1.02] tracking-normal text-crimson-2">{t("sales come, but does the money stay?")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 text-base leading-relaxed text-bone/85">
            {t("You have customers now. Some months are good and some are empty. You make, sell, deliver and collect, mostly on your own. At the end of the month you still cannot say what you earned.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#saturday" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("SEE THE WEEKLY SHEET")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#four-weeks" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("MY FIRST 4 WEEKS")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={2} />
    </section>
  );
}

/* 2. The tailor: his portrait in the middle, what she believed on the left and what she found on the right. */
export function TLTailor() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("An example from Satara")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A tailoring unit in Satara, an example" title="₹45,000 Came In. Where Did It Go?" />
      <div className="gutter grid gap-8 lg:grid-cols-[1fr_minmax(0,24rem)_1fr] lg:items-stretch lg:gap-10">
        <motion.div {...rise()} className="flex flex-col justify-end border-t border-veil/20 pt-5 lg:pb-2">
          <p className="font-serif text-2xl italic text-mist">{t("What she believed")}</p>
          <p className="mt-2 font-display text-[clamp(3.4rem,5.6vw,4.6rem)] leading-[0.9] tracking-wide text-bone">₹45,000</p>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("That was a good month. The machines ran till late, customers were happy, and there was always some cash in the drawer. So she thought the business was doing well. When vegetables were needed at home, the money came from the same drawer.")}</p>
        </motion.div>
        <motion.div {...rise(0.08, 40)} className="relative order-first aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] lg:order-none lg:aspect-[4/5]">
          <Image src="/images/course-business-1.webp" alt="Sagar Babar in a blue suit beside a tall window" fill sizes="(max-width: 1024px) 96vw, 26rem" quality={90} className="object-cover object-[45%_22%]" />
        </motion.div>
        <motion.div {...rise(0.16)} className="flex flex-col justify-end border-t border-crimson-2 pt-5 lg:pb-2">
          <p className="font-serif text-2xl italic text-crimson-2">{t("What she found")}</p>
          <p className="mt-2 font-display text-[clamp(3.4rem,5.6vw,4.6rem)] leading-[0.9] tracking-wide text-crimson-2">{t("₹6,000 to ₹9,000")}</p>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("She kept two separate accounts for three months. After rent, thread, electricity and the helper’s wages, this is all that was left for a month of her own work. It changed how she prices the stitching of a blouse.")}</p>
        </motion.div>
      </div>
      <motion.p {...rise()} className="gutter mt-10 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("She had enough customers all along.")}</span> {t("A business at this stage can have plenty of buyers and still close, because the owner never knew if it was making money. That is why this page spends more time on your money than on your marketing.")}</span></motion.p>
    </section>
  );
}

const moves: { t: string; note: string; home: boolean }[] = [
  { t: "Every sale, in cash, UPI or card", note: "Use a separate UPI code for the business", home: false },
  { t: "Stock, material and supplier bills", note: "Pay from the account, so there is a record", home: false },
  { t: "Wages, even to somebody from the family", note: "Write it as an expense of the business", home: false },
  { t: "Your own salary", note: "A fixed amount moves across on the same date", home: true },
  { t: "Groceries, school fees and the mobile bill", note: "Paid from your salary, after it has moved", home: true },
  { t: "The EMI on your own bike or home loan", note: "If the business pays it, write it as your drawing", home: true },
];

/* 3. Two accounts: the comparison table of the courses page with two columns, the business side lit. */
export function TLAccounts() {
  const { lang, t } = useLanguage();
  const { rise } = useRise();
  const dot = <span className="inline-grid size-9 place-items-center rounded-full bg-crimson text-white"><Check className="size-5" strokeWidth={3} aria-hidden /><span className="sr-only">{t("Yes")}</span></span>;
  const homeDot = <span className="inline-grid size-9 place-items-center rounded-full bg-veil/15 text-bone"><Check className="size-5" strokeWidth={3} aria-hidden /><span className="sr-only">{t("Yes")}</span></span>;
  return (
    <section aria-label={t("Separate business money from home money")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The one thing to fix first" title="One Drawer, Two Families" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The business and your home are living out of the same drawer. Open a separate account for the business and decide, once, which side each payment belongs to. Everything else on this page depends on it.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{t("Which payments belong to the business account and which to the home account")}</caption>
          <thead>
            <tr>
              <th scope="col" className="pb-4 pr-4 align-bottom text-sm font-medium text-mist">{t("The payment")}</th>
              <th scope="col" className="w-[5.4rem] rounded-t-2xl bg-crimson-2/[0.07] px-1 pb-4 pt-4 text-center align-bottom font-display text-[1.3rem] font-normal leading-none tracking-wide text-bone sm:w-40 sm:text-[1.6rem]">{t("Business")}</th>
              <th scope="col" className="w-[4.4rem] px-1 pb-4 pt-4 text-center align-bottom font-display text-[1.3rem] font-normal leading-none tracking-wide text-bone sm:w-40 sm:text-[1.6rem]">{lang === "mr" ? t("Home account") : "Home"}</th>
            </tr>
          </thead>
          <tbody>
            {moves.map((m, i) => (
              <tr key={m.t} className="group">
                <th scope="row" className="border-t border-veil/10 py-4 pr-4 font-normal transition-colors group-hover:bg-veil/[0.03]">
                  <span className="block text-lg font-semibold leading-snug text-bone">{t(m.t)}</span>
                  <span className="mt-0.5 block text-base leading-snug text-mist">{t(m.note)}</span>
                </th>
                <td className={`border-t border-veil/10 bg-crimson-2/[0.07] px-1 py-4 text-center ${i === moves.length - 1 ? "rounded-b-2xl" : ""}`}>{!m.home && dot}</td>
                <td className="border-t border-veil/10 px-1 py-4 text-center">{m.home && homeDot}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Cannot get to the bank this week?")}</span> {t("Begin with a notebook. Write down every rupee that comes in and goes out, every day. Your head remembers the sales. It forgets the ₹400 here and the ₹700 there.")}</p>
      </motion.div>
    </section>
  );
}

const cost = [
  { k: "Lining, thread and hooks", v: "₹45" },
  { k: "Helper, ₹9,000 across 300 blouses", v: "₹30" },
  { k: "Rent, ₹6,000 across 300 blouses", v: "₹20" },
  { k: "Electricity and machine upkeep", v: "₹5" },
];

/* 5. Price: the cost of one blouse as a short bill, joined to two panels that show the same month at two prices. */
export function TLPrice() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Check your price")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A two-machine unit, 300 blouses a month" title="₹30 More on One Blouse" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("No sheet can rescue a price that is too low. Work out what one unit really costs you, with its share of the rent and the helper. Another example, from Chhatrapati Sambhajinagar.")}</p>} />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[1.25fr_1fr_1fr]">
          <motion.div {...rise()} className="bg-ink-2 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-bone">{t("What one blouse costs her")}</h3>
            <dl className="mt-4">
              {cost.map((c) => (
                <div key={c.k} className="flex items-baseline justify-between gap-5 border-t border-veil/15 py-3">
                  <dt className="text-base leading-snug text-mist">{t(c.k)}</dt>
                  <dd className="text-lg font-semibold text-bone">{t(c.v)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-5 border-t-2 border-bone pt-3">
                <dt className="text-lg font-semibold text-bone">{t("Full cost")}</dt>
                <dd className="font-display text-[2.8rem] leading-none tracking-wide text-bone">₹100</dd>
              </div>
            </dl>
          </motion.div>
          <motion.div {...rise(0.08)} className="flex flex-col bg-ink-3 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-bone">{t("She charges ₹150")}</h3>
            <p className="mt-auto pt-8 font-display text-[clamp(3.2rem,4.8vw,4.6rem)] leading-none tracking-wide text-bone">₹15,000</p>
            <p className="mt-2 text-base leading-relaxed text-mist">{t("left for a full month of her work. She wants a salary of ₹20,000, and this price cannot pay it.")}</p>
          </motion.div>
          <motion.div {...rise(0.16)} className="flex flex-col bg-crimson p-6 text-white sm:p-8">
            <h3 className="text-lg font-semibold">{t("She charges ₹180")}</h3>
            <p className="mt-auto pt-8 font-display text-[clamp(3.2rem,4.8vw,4.6rem)] leading-none tracking-wide">₹24,000</p>
            <p className="mt-2 text-base leading-relaxed">{t("left from the same 300 blouses. It covers her salary, and ₹4,000 can go aside for a bad month.")}</p>
          </motion.div>
        </div>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Check your five best sellers this week.")}</span> {t("A kirana owner who did this found that loose sugar and oil, his biggest items, left him 2 to 4 percent. Dry fruits and home-made snacks left 15 to 20 percent, and they were sitting on the back shelf. He moved them to the counter.")}</motion.p>
      </div>
    </section>
  );
}
