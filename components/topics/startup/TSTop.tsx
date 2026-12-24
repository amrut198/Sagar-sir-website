"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const CLOSED = "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)";
const OPEN = "polygon(63% 0%, 100% 0%, 100% 100%, 46% 100%)";
const EDGE_CLOSED = "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)";
const EDGE_OPEN = "polygon(62.4% 0%, 63% 0%, 46% 100%, 45.4% 100%)";

/* 1. Hero: one frame, two moments. An empty dark room on the left; light sweeps in from the right and shows somebody already at work. */
export function TSHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const sweep = { duration: reduced ? 0 : 1.7, delay: reduced ? 0 : 0.5, ease: [0.7, 0, 0.2, 1] as const };
  const tag = "absolute bottom-3 rounded-full bg-[#07070a]/80 px-3.5 py-1.5 text-sm font-semibold text-paper lg:bottom-auto lg:top-28 lg:px-4 lg:py-2";
  return (
    <section aria-labelledby="ts-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:items-end">
      <div className="relative h-[46svh] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image src="/images/msme/night-chair.webp" alt="An empty chair in a dark room" fill preload sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[62%_50%] brightness-150 lg:object-[50%_40%]" />
        <motion.div className="absolute inset-0" initial={{ clipPath: reduced ? OPEN : CLOSED }} animate={{ clipPath: OPEN }} transition={sweep}>
          <div className="absolute inset-y-0 left-[16%] w-full">
            <Image src="/images/women/sewing.webp" alt="Hands guiding white cloth through a sewing machine" fill preload sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[52%_50%]" />
          </div>
        </motion.div>
        <motion.span aria-hidden className="absolute inset-0 bg-crimson" initial={{ clipPath: reduced ? EDGE_OPEN : EDGE_CLOSED }} animate={{ clipPath: EDGE_OPEN }} transition={sweep} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-30% lg:bg-gradient-to-tr lg:from-[#07070a] lg:from-15% lg:via-[#07070a]/45 lg:via-38% lg:to-transparent lg:to-55%" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07070a]/85 to-transparent" />
        <span className={`${tag} left-[var(--gutter)]`}>{t("Today, an idea")}</span>
        <span className={`${tag} right-[var(--gutter)]`}>{t("Soon, the first order")}</span>
      </div>
      <div className="gutter relative pb-12 pt-6 lg:pb-14 lg:pt-52">
        <p className="font-serif text-[clamp(1.4rem,2.2vw,2.1rem)] italic lg:[text-shadow:0_1px_14px_#07070a]">{t("I want to start. Where do I begin?")}</p>
        <h1 id="ts-title" className="mt-2 font-display text-[clamp(3.4rem,8.8vw,8rem)] uppercase leading-[0.82] tracking-[0.02em]">
          {t("Startup")} <br />
          {t("in Marathi")}
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed">{t("You have an idea, some savings, and ten people giving you eleven opinions. This page gives you the order: what to do first, what can wait, and how much money to keep aside before you open.")}</p>
        <a href="#order" className="sb-slide-btn mt-6 inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
          {t("See the six steps")} <ArrowDown className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

const order = [
  { step: "Pick two or three ideas that suit your skills, money and place", cost: "Nothing", href: "#ideas" },
  { step: "Talk to at least 20 possible customers about each one", cost: "Your time and some chai", href: "#twenty" },
  { step: "Put the strongest idea on one page", cost: "One quiet evening", href: "#nine" },
  { step: "Work out what it will cost to start and to survive", cost: "A few phone calls", href: "#money" },
  { step: "Sell a small first batch or take advance orders", cost: "One small batch", href: "#tickets" },
  { step: "Register only what the law needs at your stage", cost: "The fees that apply", href: "#registrations" },
];

/* 2. The order: a shop rate card with dotted leaders. The price column says what each step really costs. */
export function TSOrder() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Six steps in order")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="The rate card" title="Six Steps, in This Order" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Five of the six cost almost nothing. Most people start from the other end, with the rent, the furniture and the signboard.")}</p>} />
      <ol className="gutter">
        {order.map((o, k) => (
          <motion.li key={o.step} {...rise(k * 0.04, 16)}>
            <a href={o.href} className="group flex flex-col gap-1 py-3.5 text-bone sm:flex-row sm:items-baseline sm:gap-4 lg:py-4">
              <span className="font-display text-[clamp(1.7rem,2.6vw,2.6rem)] leading-none tracking-wide transition-colors group-hover:text-crimson-2 sm:max-w-[68%]">{t(o.step)}</span>
              <span aria-hidden className="hidden min-w-8 flex-1 translate-y-[-0.3em] border-b-[3px] border-dotted border-veil/30 sm:block" />
              <span className="shrink-0 font-serif text-[clamp(1.35rem,1.8vw,1.7rem)] italic text-crimson-2">{t(o.cost)}</span>
            </a>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const marks = ["Skill", "Money", "Demand nearby", "Buys again"];
const ideas = [
  { name: "Tiffin service", img: "/images/women/dinner.webp", pos: "50% 50%", s: [4, 5, 4, 5], note: "His wife cooks well, there are offices nearby, and people eat every day." },
  { name: "Weekend tuition", img: "/images/gallery/reci-07.webp", pos: "50% 70%", s: [5, 5, 3, 4], note: "He trained as a teacher. It needs little money, and students stay for the year." },
  { name: "Mobile accessories", img: "/images/msme/reports.webp", pos: "50% 45%", s: [2, 2, 3, 2], note: "It needs stock and rent, and there are already many shops. People buy once in a while." },
];

/* 3. Scoring ideas: each photo is cut into 20 tiles, one row per question. A tile lights up for every mark the idea earns. */
export function TSIdeas() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Choosing an idea")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="An example from Nashik" title="Which Idea Lights Up?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("A salaried man is comparing three ideas. He gives each one up to five marks on four questions. Every mark lights one tile of the photo.")}</p>} />
      <ul className="gutter grid gap-10 lg:grid-cols-3 lg:gap-6">
        {ideas.map((d) => {
          const total = d.s.reduce((a, b) => a + b, 0);
          return (
            <motion.li key={d.name} {...rise(0, 30)}>
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#07070a] ring-1 ring-white/10">
                <Image src={d.img} alt={photoAlt(d.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: d.pos }} className="object-cover" />
                <div aria-hidden className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-[3px]">
                  {d.s.flatMap((n, row) =>
                    Array.from({ length: 5 }, (_, col) => (
                      <motion.span
                        key={`${row}-${col}`}
                        className="bg-[#0b0a0d] outline outline-[3px] outline-[#07070a]"
                        initial={{ opacity: reduced && col < n ? 0 : 0.93 }}
                        whileInView={{ opacity: col < n ? 0 : 0.93 }}
                        viewport={{ once: true, margin: "-15% 0px" }}
                        transition={{ duration: 0.45, delay: reduced ? 0 : 0.2 + (row * 5 + col) * 0.045 }}
                      />
                    )),
                  )}
                </div>
                <div className="absolute inset-0 grid grid-rows-4">
                  {marks.map((m, row) => (
                    <p key={m} className="self-end p-2">
                      <span className="rounded bg-[#07070a]/85 px-2 py-1 text-sm font-semibold text-paper">
                        {t(m)} {d.s[row]}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-none tracking-wide text-bone">{t(d.name)}</h3>
                <p className="shrink-0 font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-none text-crimson-2">
                  {total}<span className="text-mist"> / 20</span>
                </p>
              </div>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(d.note)}</p>
            </motion.li>
          );
        })}
      </ul>
      <motion.div {...rise()} className="gutter mt-10 grid gap-6 text-base leading-relaxed text-mist lg:grid-cols-2 lg:gap-16">
        <p>{t("The mobile shop needs the most money and suits him least. Many people would still start with it, because the one down the road always looks busy. The marks do not decide for you, but they show you when you are choosing with excitement and skipping the hard questions.")}</p>
        <p>{t("Do the same with two or three ideas of your own. Can you do the work, or learn it quickly? Can you pay for the setup and six slow months? Will people near you pay for it again and again? Friends who say “good idea” do not count as customers.")}</p>
      </motion.div>
    </section>
  );
}

const questions = [
  { q: "Where do you buy this today?", why: "Tells you who you are really up against.", turn: "lg:-rotate-[10deg] lg:translate-y-10" },
  { q: "How much do you usually spend on it?", why: "Gives you a price people already pay.", turn: "lg:-rotate-[5deg] lg:translate-y-2" },
  { q: "What irritates you about it?", why: "This is what you can do better.", turn: "lg:-translate-y-2" },
  { q: "When did you last buy it?", why: "Last week is a customer. Last year may not be.", turn: "lg:rotate-[5deg] lg:translate-y-2" },
  { q: "What would make you switch?", why: "Write the exact words. You can use them later to sell.", turn: "lg:rotate-[10deg] lg:translate-y-10" },
];

/* 4. Twenty customers: five question cards held open like a hand of cards, over a photo of people talking at a stall. */
export function TSTwenty() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Talk to twenty customers")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-64 sm:h-96 lg:absolute lg:inset-x-0 lg:top-0 lg:-z-10 lg:h-[34rem]">
          <Image src="/images/gallery/conclave-05.webp" alt="People meeting and talking at an event" fill sizes="(max-width: 1024px) 108vw, 100vw" quality={90} className="object-cover object-[50%_25%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/20 to-transparent" />
        </div>
        <div className="gutter relative pb-14 pt-6 lg:pb-20 lg:pt-[17rem]">
          <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <h2 className="max-w-[13ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Ask Twenty People Who Would Pay")}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed lg:mt-0">{t("Leave out your friends and family. Ask about what people do now, and keep your idea to yourself until the end. If you ask “Would you buy from me?”, almost everyone will say yes to be polite.")}</p>
          </motion.div>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:flex lg:justify-center lg:gap-0 lg:pb-12">
            {questions.map((c, k) => (
              <motion.li key={c.q} {...rise(k * 0.07, 60)} className="lg:-mx-3 lg:w-[17.5rem] lg:hover:z-10">
                <div className={`flex h-full flex-col justify-between gap-6 rounded-2xl bg-paper p-6 text-[#0b0a0d] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] ring-1 ring-black/15 transition duration-500 lg:min-h-[21rem] lg:pr-12 lg:hover:-translate-y-5 lg:hover:rotate-0 ${c.turn}`}>
                  <h3 className="font-serif text-[clamp(1.6rem,2vw,2rem)] italic leading-[1.15]">“{t(c.q)}”</h3>
                  <p className="border-t border-black/15 pt-3 text-base leading-[1.55] text-black/75">{t(c.why)}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const orders = Array.from({ length: 30 }, (_, i) => ["Chocolate, 1 kg", "Pineapple, half kg", "Eggless, 1 kg", "Fruit cake, half kg", "Chocolate, half kg"][(i * 3) % 5]);

/* 5. The bakery weekend: thirty paid order slips clipped to a rail over the cake, and one rail with only three. */
export function TSTickets() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const rail = (list: string[], from = 0) => (
    <div className="relative border-t-8 border-[#d6d3cc] pt-0">
      <ul className="flex flex-wrap gap-x-1.5 gap-y-2.5 px-2">
        {list.map((o, k) => (
          <li key={k} className="w-[4.6rem] bg-paper px-1.5 pb-2 pt-1.5 text-[11px] leading-tight text-[#0b0a0d] shadow-md sm:w-[5.4rem]" style={{ transform: `rotate(${((k * 7) % 5) - 2}deg)` }}>
            <span className="block font-bold">{t("No.")} {from + k + 1}</span>
            {t(o)}
            <span className="mt-1 block font-bold text-blaze-deep">{t("PAID")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section aria-label={t("Sell before you build")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A home bakery in Pune, an example" title="Sell First. Buy the Oven Later." aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Before buying a large oven, a home baker posts in two society groups. Cakes for one festival weekend, advance payment only.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-6">
        <motion.div {...rise(0, 40)}>
          <div className="relative isolate overflow-hidden rounded-2xl bg-[#07070a] p-3 pb-60 ring-1 ring-white/10 sm:p-5 sm:pb-72">
            <Image src="/images/women/cake.webp" alt="A chocolate cake with cherries on a white plate" fill sizes="(max-width: 1024px) 115vw, 66vw" quality={90} className="-z-10 object-cover object-[50%_70%]" />
            <div aria-hidden>{rail(orders)}</div>
          </div>
          <h3 className="mt-5 font-display text-[clamp(2rem,3vw,3rem)] leading-none tracking-wide text-bone">{t("If thirty orders come")}</h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist">{t("People have paid, so the demand is real. The advance pays for the material. She also has a list of thirty customers she can call for feedback, and for the next festival. Now the oven makes sense.")}</p>
        </motion.div>
        <motion.div {...rise(0.1, 40)} className="flex flex-col">
          <div className="relative isolate min-h-64 flex-1 overflow-hidden rounded-2xl bg-[#07070a] p-3 ring-1 ring-white/10 sm:p-5">
            <Image src="/images/women/slice.webp" alt="One slice of chocolate cake" fill sizes="(max-width: 1024px) 115vw, 60vw" quality={90} className="-z-10 object-cover object-[55%_50%]" />
            <div aria-hidden>{rail(orders.slice(0, 3))}</div>
          </div>
          <h3 className="mt-5 font-display text-[clamp(2rem,3vw,3rem)] leading-none tracking-wide text-bone">{t("If only three come")}</h3>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("She has saved the price of an oven. She bakes three good cakes, asks those customers what nearly stopped them, and changes the price or the product.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const boxes = [
  { x: 42.4, y: 40.4, k: "Customers", v: "Working people and students who live alone in the area." },
  { x: 51, y: 22.9, k: "Your promise", v: "Home-style food, on time, at a fixed monthly price." },
  { x: 65, y: 15.4, k: "How they find you", v: "WhatsApp, society groups and office reception desks." },
  { x: 79, y: 24, k: "Staying in touch", v: "A group with the daily menu, and quick replies to complaints." },
  { x: 84.5, y: 44.4, k: "Money coming in", v: "Monthly subscriptions, and extra items on weekends." },
  { x: 85, y: 67.6, k: "What you need", v: "A clean kitchen, a reliable cook and a delivery person." },
  { x: 72.2, y: 80, k: "Daily work", v: "Buying vegetables, cooking, packing, and delivering by a fixed time." },
  { x: 55.5, y: 78.4, k: "Who helps you", v: "The vegetable vendor, the packaging supplier, a delivery partner." },
  { x: 44.8, y: 62, k: "Money going out", v: "Ingredients, gas, packing, salary and delivery." },
];

/* 6. One page, nine boxes: a thali with nine bowls. Each bowl is numbered and explained around the photo. */
export function TSNine() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The business model canvas, with a tiffin service")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="The Business Model Canvas" title="Nine Bowls, One Business" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("The canvas is one page with nine boxes. It makes you think about the whole business along with the product. Here it is for a tiffin service.")}</p>} />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative mx-auto aspect-[2000/1397] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:max-h-[80vh] lg:w-full">
          <div className="absolute left-0 top-1/2 aspect-[2000/1397] w-full -translate-y-1/2">
            <Image src="/images/women/thali.webp" alt="A thali with nine bowls, seen from above" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover" />
            {boxes.map((b, i) => (
              <span key={b.k} aria-hidden className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#07070a] text-sm font-bold text-paper ring-2 ring-paper sm:size-11" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
                {i + 1}
              </span>
            ))}
          </div>
        </motion.div>
        <ol className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {boxes.map((b, i) => (
            <motion.li key={b.k} {...rise((i % 3) * 0.05, 16)} className="flex gap-4">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-crimson font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-bone">{t(b.k)}</h3>
                <p className="mt-0.5 text-base leading-relaxed text-mist">{t(b.v)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <p className="mt-8 max-w-4xl text-base leading-relaxed text-mist">
          {t("When all nine are filled, the weak one is easy to spot. Delivery may cost too much for the price of one tiffin, or there may be no plan to reach anybody beyond your friends. To fill your own page with help, see")}{" "}
          <Link href="/courses/business-canvas" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("Business Canvas for ₹499")}</Link>.
        </p>
      </div>
    </section>
  );
}
