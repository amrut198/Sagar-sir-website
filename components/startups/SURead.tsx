"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const reasons = [
  {
    head: "They build before anyone has asked",
    img: "/images/msme/dark-desk.webp",
    pos: "60% 50%",
    text: [
      "A founder spends six months and most of their savings on an app or a product. Then they show it to people, and nobody wants to pay for it.",
      "The work itself may be good. The trouble is that no customer was involved until the end. Twenty conversations in the first month would have told them the same thing for the price of some tea and petrol.",
    ],
  },
  {
    head: "They cannot say who it is for",
    img: "/images/gallery/conclave-05.webp",
    pos: "50% 25%",
    text: [
      "When I ask who the customer is, I often hear “everyone”. A platform for everyone is very hard to sell, because you cannot tell where to find these people or what to say to them.",
      "Pick one kind of customer and one problem that already costs them money or sleep. A billing app for kirana shops in one taluka is easier to sell than a business app for India. You can always add more later.",
    ],
  },
  {
    head: "They chase investors instead of sales",
    img: "/images/gallery/conclave-09.webp",
    pos: "50% 25%",
    text: [
      "Raising money takes months of meetings. During that time the business often stands still, and the founder starts building what investors like to hear about, which may not be what customers need.",
      "A sale teaches you faster. If ten people pay, you know the price is right and the problem is real. If nobody pays, you have saved yourself from spending somebody else’s money on the wrong thing.",
    ],
  },
];

/* 8. Why startups fail: three long rows, each photo reaching the edge of the screen on alternating sides. */
export function SUReasons() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why early startups fail")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="What goes wrong" title="Why Early Startups Fail" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("There are many reasons. These three are the common ones, and you can avoid all three.")}</p>} />
      <div className="grid gap-12 lg:gap-0">
        {reasons.map((r, k) => (
          <motion.article key={r.head} {...rise(0, 40)} className="grid lg:grid-cols-2 lg:items-center">
            <div className={`relative h-60 overflow-hidden sm:h-80 lg:h-[25rem] ${k % 2 ? "lg:order-2" : ""}`}>
              <Image src={r.img} alt={photoAlt(r.img)} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: r.pos }} className="object-cover" />
            </div>
            <div className="gutter pt-6 lg:px-16 lg:pt-0 xl:px-20">
              <h3 className="font-display text-[clamp(2.1rem,3.2vw,3.2rem)] leading-[0.95] tracking-wide text-bone">{t(r.head)}</h3>
              {r.text.map((line) => (
                <p key={line} className="mt-4 max-w-xl text-base leading-relaxed text-mist">
                  {t(line)}
                </p>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const pages = [
  {
    head: "A small business",
    text: [
      "It wants to make a profit early and grow at a steady pace. A café, an agency, a coaching class and a manufacturing unit are all small businesses. Most of them grow with the owner’s own money, the profit they put back, and bank loans.",
      "You keep the whole company. You also carry the risk yourself, so cash flow matters from the first month.",
    ],
  },
  {
    head: "A startup",
    text: [
      "In the way investors use the word, it wants to grow very fast in a large market. It may lose money for some years to get there. For that it usually needs outside investment, and it gives away part of the company in return.",
      "Investors expect that speed. If you would rather grow slowly and keep control, their money will not make you happy.",
    ],
  },
];

/* 9. Small business or startup: an open spread, one definition on each page and the advice across the bottom. */
export function SUWhich() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Startup or small business")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Decide this early" title="Startup or Small Business?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10">
          <div className="grid lg:grid-cols-2">
            {pages.map((p, k) => (
              <div key={p.head} className={`p-6 sm:p-10 lg:p-14 ${k ? "border-t border-veil/15 lg:border-l lg:border-t-0" : ""}`}>
                <h3 className="font-serif text-[clamp(2rem,3vw,2.9rem)] italic leading-none text-crimson-2">{t(p.head)}</h3>
                {p.text.map((line) => (
                  <p key={line} className="mt-5 text-base leading-[1.75] text-bone/85 lg:text-lg lg:leading-[1.7]">
                    {t(line)}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className="border-t border-veil/15 p-6 text-base leading-relaxed text-mist sm:px-10 lg:px-14 lg:py-9 lg:text-lg">
            {t("Both are good ways to earn a living. I ask founders to choose because the plan for money and hiring is different for each. Many people call their shop or agency a startup, then lose a year meeting investors who only fund the other kind. Some do the opposite. They have an idea that could grow very large, and they run it like a local shop.")}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

const terms = [
  { t: "Who owns how much", d: "Write down the split and the reason for it. An equal split is fine if both of you will give the same time and money. If not, say so now." },
  { t: "How shares are earned", d: "Shares should be earned over time, so that a co-founder who leaves after six months does not keep a large part of the company. Four years, with nothing earned until the first year is over, is a common arrangement." },
  { t: "Who decides what", d: "One person should have the last word on the product, one on money and one on hiring. It can be the same person, as long as everybody knows." },
  { t: "How much time each gives", d: "Is everybody full-time? If someone is keeping their job for now, agree on the date they will leave it." },
  { t: "What happens if someone leaves", d: "People move cities, get married, fall ill or simply lose interest. Decide what happens to their shares while you are still friends." },
];

/* 10. Co-founders: a photo of two people talking, with five terms written out under it in columns. */
export function SUCofounders() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Agree with your co-founder")} className="pt-16 lg:pt-24">
      <motion.div {...rise(0, 40)} className="relative isolate flex min-h-[24rem] items-end overflow-hidden text-paper lg:min-h-[32rem]">
        <Image src="/images/gallery/conclave-01.webp" alt="Two guests talking on stage at the Global Entrepreneurs Conclave in Dubai" fill sizes="(max-width: 1024px) 137vw, 100vw" quality={90} className="-z-20 object-cover object-[50%_25%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] via-[#07070a]/45 to-transparent" />
        <div className="gutter pb-8 lg:pb-12">
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Starting With a Friend?")}</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/90 lg:text-lg">{t("Good startups have closed because the founders stopped talking to each other. Settle these five things in writing in the first month, then ask a lawyer to turn them into a founders’ agreement. It costs far less than a dispute.")}</p>
        </div>
      </motion.div>
      <dl className="gutter mt-8 gap-10 sm:columns-2 lg:mt-10 lg:columns-3 lg:gap-14">
        {terms.map((x) => (
          <div key={x.t} className="mb-8 break-inside-avoid">
            <dt className="text-lg font-semibold leading-snug text-bone">{t(x.t)}</dt>
            <dd className="mt-2 text-base leading-relaxed text-mist">{t(x.d)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* The answers belong to the made-up kirana app used elsewhere on this page. */
const looks = [
  { q: "Why you?", a: "They want to know why you and your team are right for this problem.", weak: "We are very passionate about this.", good: "I supplied kirana shops for eight years. My partner has built billing software before." },
  { q: "How bad is the problem?", a: "They ask how much it hurts, and how many people have it.", weak: "Everybody has this problem.", good: "Each shop spends about two hours a day writing credit in a notebook. We sat in 20 shops and watched." },
  { q: "What have you proved?", a: "They ask who has paid. The six steps at the top of this page help you here.", weak: "People love the idea.", good: "Twelve shops pay us ₹499 a month, and nine of them have paid more than once." },
  { q: "How large can it get?", a: "The company must grow enough to earn their money back many times over.", weak: "The market is huge.", good: "Our district has about 4,000 shops like these. We want 400 of them first, then the next district." },
  { q: "What will the money do?", a: "Say what you will spend it on, and what will be different by which month.", weak: "Marketing and growth.", good: "₹30 lakh for two salespeople and one developer. By March we want 300 paying shops." },
];

/* 11. What investors ask: a panel of three looks out over a board of questions, each with a weak answer and a better one. */
export function SUInvestors() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const cols = "lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)] lg:gap-10";
  return (
    <section aria-label={t("What investors look at")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="If you do decide to raise" title="What Investors Will Ask You" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("You can give the better answers only after spending time with customers. These are for the kirana app from the example above.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="overflow-hidden rounded-2xl bg-[#0e0e13] text-paper ring-1 ring-white/10">
          <div className="relative h-56 sm:h-80 lg:h-[23rem]">
            <Image src="/images/gallery/conclave-06.webp" alt="Three guests on a panel at the Global Entrepreneurs Conclave in Dubai" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover object-[50%_42%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/20 via-45% to-transparent" />
          </div>
          <div className="px-5 pb-5 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
            <div aria-hidden className={`hidden pb-4 text-base font-bold ${cols}`}>
              <span>{t("They ask")}</span>
              <span className="text-paper/65">{t("A weak answer")}</span>
              <span className="text-[#d9b46a]">{t("A better answer")}</span>
            </div>
            {looks.map((x) => (
              <div key={x.q} className={`border-t border-white/20 py-6 lg:items-center ${cols}`}>
                <div>
                  <h3 className="font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-[0.95] tracking-wide">{t(x.q)}</h3>
                  <p className="mt-2 text-base leading-snug text-paper/80">{t(x.a)}</p>
                </div>
                <p className="mt-4 flex gap-3 text-base leading-snug text-paper/65 lg:mt-0">
                  <X className="mt-0.5 size-5 shrink-0 text-[#ff3d5a]" strokeWidth={3} aria-hidden />
                  <span>
                    <span className="sr-only">{t("Weak answer:")} </span>“{t(x.weak)}”
                  </span>
                </p>
                <p className="mt-3 flex gap-3 rounded-xl bg-[#d9b46a] p-4 text-base font-semibold leading-snug text-[#0b0a0d] lg:mt-0 lg:text-lg lg:leading-snug">
                  <Check className="mt-0.5 size-5 shrink-0" strokeWidth={3} aria-hidden />
                  <span>
                    <span className="sr-only">{t("Better answer:")} </span>“{t(x.good)}”
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
