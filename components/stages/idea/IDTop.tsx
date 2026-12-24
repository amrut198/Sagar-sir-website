"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Check, Minus } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: a large crimson 1 stands behind him, because this is the first of six stages. All six run along the bottom with the first one marked. */
export function IDHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="id-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:right-0 lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[56%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] left-[4%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:left-[12%] sm:[font-size:38rem] lg:left-0 lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          1
        </motion.span>
        <motion.div className="absolute inset-y-0 left-[14%] right-0 pt-4 lg:left-[12%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:pb-8 lg:pt-28">
        <div className="lg:w-[48%] lg:max-w-[40rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 1 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="id-title" className="mt-4 font-display text-[clamp(3.4rem,6.8vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("Test Your Business Idea")} <span className="block font-serif text-[0.8em] normal-case italic leading-none tracking-normal text-crimson-2">{t("before you spend")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-[34rem] text-base leading-relaxed text-bone/85">
            {t("You have an idea and some savings. Friends and family have all said it sounds good. Before you pay a rent deposit, answer one question: has anybody who is not related to you paid for it?")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#proof" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("SEE WHAT COUNTS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#verdict" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("STOP, CHANGE OR GO?")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={1} />
    </section>
  );
}

const facts = [
  { k: "Yearly turnover", v: "Nothing yet" },
  { k: "Team", v: "Just you" },
  { k: "Your main job", v: "Test with real customers" },
  { k: "The trap", v: "Spending before one sale" },
];

/* 2. Where you are: his portrait on the right, the signs as running text, and the stage in four plain lines, the way the courses page introduces him. */
export function IDSigns() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs that you are at the idea stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Where you are today" title="You Have an Idea and No Customers" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <motion.div {...rise()} className="max-w-2xl space-y-4 text-base leading-relaxed text-mist">
            <p>{t("Maybe you have two or three ideas, and one of them does not let you sleep. You have worked out a name. You know what the shop will look like. At the last wedding you told an uncle about it, and he said it was very good.")}</p>
            <p>{t("All of that is normal, and none of it is a business yet. A business that sells ₹5 lakh a year and one that sells ₹5 crore have completely different problems, and most advice on YouTube mixes them up. At this stage there is only one problem to solve. You need to find out, for very little money, if people will pay.")}</p>
          </motion.div>
          <motion.dl {...rise(0.1)} className="mt-8 border-b border-veil/15">
            {facts.map((f) => (
              <div key={f.k} className="grid items-baseline gap-x-6 border-t border-veil/15 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="text-base text-mist">{t(f.k)}</dt>
                <dd className="font-display text-[clamp(1.9rem,2.9vw,2.6rem)] leading-none tracking-wide text-bone">{t(f.v)}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div {...rise(0.1, 40)} className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-auto lg:min-h-[30rem]">
          <Image src="/images/sagar-about.webp" alt="Sagar Babar in his office" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[45%_30%]" />
        </motion.div>
      </div>
    </section>
  );
}

const proof: { t: string; why: string; ok: boolean }[] = [
  { t: "“Very nice idea, go ahead.”", why: "They are being kind. It costs them nothing to say it.", ok: false },
  { t: "Eighty likes on your post", why: "A like is free. Ask one of the eighty for an advance.", ok: false },
  { t: "“I would definitely buy that.”", why: "Almost everybody says yes to be polite. Ask when they last bought something like it.", ok: false },
  { t: "Your cousin placed an order", why: "Thank him, deliver it well, and leave him out of the count.", ok: false },
  { t: "A stranger paid in advance", why: "This person has chosen you over keeping the money.", ok: true },
  { t: "The same stranger came back", why: "Now you know the product is good, and that it can bring regular sales.", ok: true },
];

/* 3. Proof: the comparison table of the courses page, with one lit column that says if it counts. */
export function IDProof() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("What counts as proof")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Side by side" title="Likes Do Not Count" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("What matters now is money in hand from people who are not related to you. Go through your own list of “yes” answers with this table.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{t("Six kinds of response to a business idea and whether each one counts as proof")}</caption>
          <thead>
            <tr className="text-sm text-mist">
              <th scope="col" className="pb-4 pr-4 align-bottom font-medium">{t("What happened")}</th>
              <th scope="col" className="hidden pb-4 pr-6 align-bottom font-medium md:table-cell">{t("What it tells you")}</th>
              <th scope="col" className="w-24 rounded-t-2xl bg-crimson-2/[0.07] px-2 pb-4 pt-4 text-center align-bottom font-display text-[1.5rem] font-normal leading-none tracking-wide text-bone sm:w-36">{t("Counts?")}</th>
            </tr>
          </thead>
          <tbody>
            {proof.map((p, i) => (
              <tr key={p.t} className="group">
                <th scope="row" className="border-t border-veil/10 py-5 pr-4 text-lg font-semibold leading-snug text-bone transition-colors group-hover:bg-veil/[0.03] md:w-[36%]">
                  {t(p.t)}
                  <span className="mt-1 block text-base font-normal leading-relaxed text-mist md:hidden">{t(p.why)}</span>
                </th>
                <td className="hidden border-t border-veil/10 py-5 pr-6 text-base leading-relaxed text-mist transition-colors group-hover:bg-veil/[0.03] md:table-cell">{t(p.why)}</td>
                <td className={`border-t border-veil/10 bg-crimson-2/[0.07] px-2 py-5 text-center ${i === proof.length - 1 ? "rounded-b-2xl" : ""}`}>
                  <motion.span className={`inline-grid size-9 place-items-center rounded-full ${p.ok ? "bg-crimson text-white" : "text-mist"}`} initial={{ scale: reduced || !p.ok ? 1 : 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.45, delay: reduced ? 0 : 0.2, ease: EASE }}>
                    {p.ok ? <Check className="size-5" strokeWidth={3} aria-hidden /> : <Minus className="size-5" aria-hidden />}
                    <span className="sr-only">{t(p.ok ? "Yes" : "No")}</span>
                  </motion.span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}

const tests = [
  {
    head: "Cakes from a Home Oven",
    who: "A woman in Kolhapur who wants to open a bakery",
    figure: "6 weeks",
    did: "She did not buy the large oven or rent a shop. For six weeks she took cake orders from her building and her office WhatsApp group, and baked them at home.",
    learned: "Which cakes sell, what people really pay, and that most orders come for the weekend. Only after that did she make a list of equipment.",
    chips: ["Home oven", "Orders from people nearby"],
    img: "/images/course-sales-marketing.webp",
    pos: "52% 16%",
  },
  {
    head: "Seven of the Ten Tiffins",
    who: "Priya, 24, a BCom graduate in Pune",
    figure: "7 of 10",
    did: "She worked out that starting a home tiffin service costs about ₹38,000, and that ₹6,500 goes out every month in gas, phone and a helper. Each subscriber leaves her ₹650 after food.",
    learned: "She needs ten subscribers to cover her costs, and seven have already said yes. Her next job is to find three more people. The signboard can wait.",
    chips: ["₹38,000 to start", "₹650 left per tiffin subscriber"],
    img: "/images/course-canvas.webp",
    pos: "50% 22%",
  },
  {
    head: "Cameras Fitted on Weekends",
    who: "Sandeep, 34, eleven years in an auto-parts company in Chakan",
    figure: "6 jobs",
    did: "He has ₹3 lakh saved and wants to install CCTV. In the first month he spoke to 22 shop and society owners. By day ninety he had finished six installations, all on weekends.",
    learned: "Each job left him about ₹4,000. He still has his salary, and he now has six paid jobs to judge the idea by.",
    chips: ["22 conversations", "Job still in hand"],
    img: "/images/course-linkedin.webp",
    pos: "42% 18%",
  },
];

/* 4. Three small tests: the stacking cards of the courses page. The text is on the left, his poster with the key figure on the right. */
export function IDTests() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Three small tests")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Three examples" title="How Small Can a Test Be?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Sell twenty units, take ten orders or serve five clients. Any one of these is enough for a first test. Here are three people who did it before they signed anything.")}</p>} />
      <ol className="gutter space-y-6">
        {tests.map((x, i) => (
          <li key={x.head} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[27rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-base text-mist"><span className="mr-2 font-display text-2xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>{t(x.who)}</p>
                <h3 className="mt-3 font-display text-[clamp(2.4rem,4.2vw,4rem)] leading-[0.92] tracking-wide text-bone">{t(x.head)}</h3>
                <p className="mt-4 flex flex-wrap gap-2">
                  {x.chips.map((c) => (
                    <span key={c} className="inline-flex min-h-9 items-center rounded-full border border-veil/20 px-4 text-sm font-semibold text-bone">{t(c)}</span>
                  ))}
                </p>
                <dl className="mt-6 grid gap-6 border-t border-veil/15 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("The test")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(x.did)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-crimson-2">{t("What it showed")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-bone/90">{t(x.learned)}</dd>
                  </div>
                </dl>
              </div>
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={x.img} alt={photoAlt(x.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: x.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/90 to-transparent to-50%" />
                <p className="absolute bottom-5 left-6 font-display text-[clamp(3rem,5vw,4.6rem)] leading-none tracking-wide text-paper">{t(x.figure)}</p>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
      <p className="gutter mt-6 text-base leading-relaxed text-mist">{t("These three are made-up examples with round numbers.")}</p>
    </section>
  );
}

const spend = {
  now: ["Travel and phone calls, to meet twenty possible customers", "Ingredients or material for one small batch", "Samples to give away", "A borrowed or rented machine, if you cannot test without it"],
  wait: ["The rent deposit for a shop", "Interior work and a signboard", "A logo and printed visiting cards", "Three months of stock", "A business loan"],
};

/* 5. Money: the two joined panels of "Realistic Expectations" on the courses page, what to pay for now and what can wait. */
export function IDSpend() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const cols = [
    { h: "Pay for this now", list: spend.now, on: true },
    { h: "This can wait", list: spend.wait, on: false },
  ];
  return (
    <section aria-label={t("What to spend on and what can wait")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The most common mistake" title="The Signboard Came First" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Rent deposit, interior, logo, visiting cards and three months of stock, all paid for before the first sale. When the idea needs a change, and most ideas do, that money has already gone.")}</p>} />
      <div className="gutter">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 lg:grid-cols-2">
          {cols.map((c, i) => (
            <motion.div key={c.h} {...rise(i * 0.08)} className="bg-ink-2 p-6 sm:p-9">
              <h3 className={`font-display text-[clamp(2.1rem,3.2vw,3rem)] leading-none tracking-wide ${c.on ? "text-crimson-2" : "text-bone"}`}>{t(c.h)}</h3>
              <ul className="mt-5">
                {c.list.map((x) => (
                  <li key={x} className="flex gap-4 border-t border-veil/10 py-3.5 text-base leading-relaxed text-bone/90">
                    {c.on ? <Check className="mt-1 size-4 shrink-0 text-crimson-2" strokeWidth={3} aria-hidden /> : <Minus className="mt-1 size-4 shrink-0 text-mist" aria-hidden />} {t(x)}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Changing the idea in month two is cheap.")}</span> {t("Changing it in month twelve means a broken rent agreement, unsold stock, and a difficult conversation at home.")}</motion.p>
      </div>
    </section>
  );
}

const sheet = [
  { k: "Grinder and small equipment", v: "₹35,000" },
  { k: "First stock of chilli, turmeric and spices", v: "₹25,000" },
  { k: "Pouches, labels and a sealing machine", v: "₹15,000" },
  { k: "Samples for shops and buyers", v: "₹5,000" },
  { k: "Money to run the first two months", v: "₹20,000" },
];
const even = [
  { k: "Rent, electricity, helper, phone and transport", v: "₹18,000", n: "a month" },
  { k: "Left from each ₹100 packet after making and delivering it", v: "₹40", n: "a packet" },
  { k: "Packets to sell before the first rupee of profit", v: "450", n: "a month" },
];

/* 6. The sum: two plain ledgers side by side, what it costs to open and how much must be sold, then the answer in one line. */
export function IDSum() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Cost sheet and break-even")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A home masala unit in Sangli, an example" title="Fifteen Packets, Every Single Day" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Do two sums before you buy anything. The first tells you what it takes to open. The second tells you how much you must sell only to stop losing money.")}</p>} />
      <div className="gutter grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div {...rise()}>
          <h3 className="font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("What it costs to open")}</h3>
          <dl className="mt-5">
            {sheet.map((r) => (
              <div key={r.k} className="flex items-baseline justify-between gap-6 border-t border-veil/15 py-3.5">
                <dt className="text-base leading-snug text-mist">{t(r.k)}</dt>
                <dd className="whitespace-nowrap text-lg font-semibold text-bone">{t(r.v)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 border-t-2 border-bone pt-4">
              <dt className="text-lg font-semibold text-bone">{t("Total")}</dt>
              <dd className="font-display text-[clamp(2.6rem,4vw,3.8rem)] leading-none tracking-wide text-bone">₹1,00,000</dd>
            </div>
          </dl>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("Samples and the money for the first two months are the two lines people forget. Udyam registration is free. Food registration has a small government fee.")}</p>
        </motion.div>
        <motion.div {...rise(0.1)}>
          <h3 className="font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("How much must be sold")}</h3>
          <dl className="mt-5">
            {even.map((r, i) => (
              <div key={r.k} className="grid grid-cols-[1fr_auto] items-center gap-6 border-t border-veil/15 py-5">
                <dt className="text-base leading-snug text-mist">{t(r.k)}</dt>
                <dd className="text-right">
                  <span className={`block font-display text-[clamp(2.6rem,4vw,3.8rem)] leading-none tracking-wide ${i === 2 ? "text-crimson-2" : "text-bone"}`}>{t(r.v)}</span>
                  <span className="text-sm text-mist">{t(r.n)}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 border-t border-veil/15 pt-4 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("That is fifteen packets a day, only to reach zero.")}</span> {t("If fifteen sounds like too many for your area, change the price, the cost or the idea. Do it before you buy the grinder. And write your own salary into the sum, or you will call it profit.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const plan = [
  { when: "3 evenings", k: "Shortlist", v: "List three things you already know and three people who would take your call. Keep only the ideas that use one from each list." },
  { when: "2 hours", k: "One page", v: "Write down who will buy, what you give them, how they find you and what it costs. If a friend can explain it back to you, it is clear." },
  { when: "2 weeks", k: "Twenty people", v: "Ask what they buy today, from whom, how often and what annoys them. Do not try to sell. Visit three competitors as a customer." },
  { when: "4 to 6 weeks", k: "Sell a little", v: "Take ten orders, or make one small batch. Write down the date, the customer, the amount and how they found you." },
];

/* 7. The plan: the numbered line of "How Buying Works" on the courses page. The time each step takes is written large above it. */
export function IDPlan() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("A plan for the test")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Evenings and weekends" title="Your Test, in Two Months" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("You need about ten hours a week, and the courage to talk to twenty strangers. Do the steps in this order, because each one makes the next one cheaper.")}</p>} />
      <ol className="gutter relative grid gap-10 lg:grid-cols-4 lg:gap-8">
        {plan.map((s, i) => (
            <motion.li key={s.k} {...rise(i * 0.08)} className="relative">
              <span className="block font-serif text-[clamp(1.8rem,2.6vw,2.3rem)] italic leading-none text-bone">{t(s.when)}</span>
              <span aria-hidden className="mt-4 flex items-center">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-crimson font-display text-xl leading-none text-white">{i + 1}</span>
                <motion.span className={`h-px flex-1 origin-left bg-veil/25 lg:-mr-8 ${i === plan.length - 1 ? "lg:hidden" : ""}`} initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: reduced ? 0 : 0.2 + i * 0.2, ease: EASE }} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-bone">{t(s.k)}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-mist">{t(s.v)}</p>
            </motion.li>
        ))}
      </ol>
    </section>
  );
}
