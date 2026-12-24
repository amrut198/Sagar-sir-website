"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const asks = [
  { id: "asked", q: "How many people asked?" },
  { id: "called", q: "How many did you call back?" },
  { id: "bought", q: "How many bought?" },
] as const;

function verdict(asked: number, called: number, bought: number) {
  const silent = asked - called;
  const unsure = called - bought;
  if (asked < 10) return { big: "Only {n} asked", n: asked, text: "Your problem comes before selling. More people have to know about you first.", go: "Go to marketing", href: "/topics/marketing" };
  if (!silent && !unsure) return { big: "Everybody bought", n: 0, text: "Your selling is in very good health. Now work on the size of each bill.", go: "Raise the bill", href: "#bill" };
  if (silent >= unsure) return { big: "{n} never heard from you", n: silent, text: "They were interested enough to ask. You do not need more advertising yet. You need to call them back.", go: "Fix my follow-up", href: "#follow-up" };
  return { big: "{n} said no to you", n: unsure, text: "You did call them, and something in the talk did not work. Look at what you say when they hesitate.", go: "See what to say", href: "#objections" };
}

/* 1. Hero: Sagar across the desk, asking his three questions. The visitor puts in three numbers and the answer changes with them. */
export function SAHero() {
  const { t } = useLanguage();
  const [n, setN] = useState({ asked: 40, called: 12, bought: 3 });
  const set = (id: keyof typeof n, raw: number) => {
    const v = Math.max(0, Math.min(999, Math.round(raw) || 0));
    setN((o) => {
      const asked = id === "asked" ? v : id === "called" ? Math.max(o.asked, v) : Math.max(o.asked, v);
      const called = id === "called" ? v : id === "asked" ? Math.min(o.called, v) : Math.max(o.called, v);
      const bought = id === "bought" ? v : Math.min(o.bought, called);
      return { asked, called, bought };
    });
  };
  const r = verdict(n.asked, n.called, n.bought);

  return (
    <section aria-labelledby="sa-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:items-end">
      <div className="relative h-[40svh] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image src="/images/course-s4.webp" alt="Sagar Babar at his desk, listening" fill preload sizes="(max-width: 1024px) 187vw, 130vw" quality={90} className="object-cover object-[64%_30%] lg:object-[92%_20%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-35% lg:from-20% lg:to-75%" />
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-2/5 bg-gradient-to-l from-[#07070a]/90 to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07070a]/80 to-transparent" />
      </div>
      <div className="gutter relative flex w-full flex-col pb-10 lg:pb-12 lg:pt-[42svh]">
        <div className="contents lg:flex lg:items-end lg:justify-between lg:gap-14">
          <div className="lg:shrink-0">
            <p className="font-serif text-[clamp(1.4rem,2.2vw,2.1rem)] italic">{t("“Sales are down.” Then I ask three questions.")}</p>
            <h1 id="sa-title" className="mt-2 font-display text-[clamp(3.4rem,8.8vw,8rem)] uppercase leading-[0.82] tracking-[0.02em]">
              {t("Sales")} <br className="hidden lg:block" />
              {t("in Marathi")}
            </h1>
          </div>
          <div aria-live="polite" className="order-3 mt-6 lg:mt-0 lg:max-w-[21rem] lg:text-right">
            <p className="font-display text-[clamp(2.2rem,4vw,4rem)] leading-[0.95] tracking-wide">{t(r.big).replace("{n}", String(r.n))}</p>
            <p className="mt-2 text-base leading-relaxed lg:ml-auto lg:max-w-md">{t(r.text)}</p>
            <Link href={r.href} className="sb-slide-btn mt-4 inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
              {t(r.go)} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <ul className="order-2 mt-6 grid border-t border-paper/35 sm:grid-cols-3 lg:mt-9">
          {asks.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 border-b border-paper/20 py-3 sm:block sm:border-b-0 sm:border-r sm:px-6 sm:pb-0 sm:pt-4 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
              <label htmlFor={`sa-${a.id}`} className="text-base font-semibold leading-snug">{t(a.q)}</label>
              <span className="flex shrink-0 items-center gap-2 sm:mt-2 sm:justify-between">
                <button type="button" aria-label={`${t("Fewer:")} ${t(a.q)}`} onClick={() => set(a.id, n[a.id] - 1)} className="grid size-11 place-items-center rounded-full bg-[#07070a]/60 ring-1 ring-paper/50 transition hover:bg-crimson hover:ring-crimson">
                  <Minus className="size-4" aria-hidden />
                </button>
                <input id={`sa-${a.id}`} type="number" inputMode="numeric" min={0} max={999} value={n[a.id]} onChange={(e) => set(a.id, Number(e.target.value))} onFocus={(e) => e.target.select()} className="w-[4.2rem] rounded bg-transparent text-center font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-none text-paper [appearance:textfield] sm:w-32 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                <button type="button" aria-label={`${t("More:")} ${t(a.q)}`} onClick={() => set(a.id, n[a.id] + 1)} className="grid size-11 place-items-center rounded-full bg-[#07070a]/60 ring-1 ring-paper/50 transition hover:bg-crimson hover:ring-crimson">
                  <Plus className="size-4" aria-hidden />
                </button>
              </span>
            </li>
          ))}
        </ul>
        <p className="order-4 mt-5 text-sm text-haze lg:mt-3">{t("These are sample numbers for one month. Put in your own. Nothing is saved.")}</p>
      </div>
    </section>
  );
}

const stuck = [
  { see: "Many people ask, few buy", cause: "They asked, and then nobody called them back, or the talk ended without a clear question.", go: "Fix the follow-up", href: "#follow-up", img: "/images/gallery/conclave-02.webp", pos: "50% 60%", cls: "lg:col-span-7", h: "h-64 sm:h-96 lg:h-[27rem]" },
  { see: "Few people ask", cause: "Not enough people know about you. This one needs marketing first.", go: "Go to marketing", href: "/topics/marketing", img: "/images/msme/night-chair.webp", pos: "50% 50%", cls: "lg:col-span-5", h: "h-64 sm:h-96 lg:h-[27rem]" },
  { see: "They say it is too costly", cause: "They saw the price before they understood what they get for it.", go: "See what to say", href: "#objections", img: "/images/msme/bills.webp", pos: "50% 40%", cls: "lg:col-span-4", h: "h-64 lg:h-72" },
  { see: "They buy only once", cause: "You gave them no reason to come back, and no reminder.", go: "Bring them back", href: "#bill", img: "/images/msme/aisle.webp", pos: "50% 70%", cls: "lg:col-span-4", h: "h-64 lg:h-72" },
  { see: "Staff are busy, sales are flat", cause: "Nobody has a target or writes a daily report.", go: "Guide your team", href: "#team", img: "/images/msme/welding.webp", pos: "55% 50%", cls: "lg:col-span-4", h: "h-64 lg:h-72" },
];

/* 2. Diagnosis: five uneven photos laid out like a magazine spread, two wide over three small, the problem and its cause under each. */
export function SAStuck() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Find where your sales are stuck")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Find the cause first" title="Where Are Your Sales Stuck?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Few enquiries and poor follow-up need opposite treatment. Find the picture that looks like your business and go straight to that part.")}</p>} />
      <ul className="gutter grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
        {stuck.map((s, k) => (
          <motion.li key={s.see} {...rise((k % 3) * 0.07, 40)} className={`${k === 0 ? "sm:col-span-2" : ""} ${s.cls}`}>
            <Link href={s.href} className="group block">
              <span className={`relative block overflow-hidden rounded-2xl ring-1 ring-white/10 ${s.h}`}>
                <Image src={s.img} alt={photoAlt(s.img)} fill sizes={k < 2 ? "(max-width: 1024px) 96vw, 62vw" : "(max-width: 1024px) 96vw, 45vw"} quality={90} style={{ objectPosition: s.pos }} className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${k === 1 ? "brightness-150" : ""}`} />
              </span>
              <h3 className={`mt-4 font-display leading-[0.95] tracking-wide text-bone ${k < 2 ? "text-[clamp(2rem,3.4vw,3.4rem)]" : "text-[clamp(2rem,2.4vw,2.4rem)]"}`}>{t(s.see)}</h3>
              <span className="mt-2 block max-w-lg text-base leading-relaxed text-mist">{t(s.cause)}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-8 group-hover:text-crimson-2">
                {t(s.go)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
      <p className="gutter mt-10 text-base leading-relaxed text-mist"><span className="block max-w-3xl">{t("Not sure which one is yours? For one week, write down three numbers every evening: enquiries, follow-ups and orders. By Sunday you will know.")}</span></p>
    </section>
  );
}

function Tally({ n, className = "" }: { n: number; className?: string }) {
  const groups = Array.from({ length: Math.ceil(n / 5) }, (_, g) => Math.min(5, n - g * 5));
  return (
    <span aria-hidden className={`flex flex-wrap gap-x-5 gap-y-3 ${className}`}>
      {groups.map((c, g) => (
        <svg key={g} viewBox="0 0 64 60" className="h-14 w-auto lg:h-20">
          {Array.from({ length: Math.min(c, 4) }, (_, k) => (
            <path key={k} d={`M${11 + k * 13 + ((k + g) % 2)} ${7 + ((k * 3 + g) % 4)} q${(k % 2) * 3 - 1} 24 ${((k + g) % 3) - 1} 46`} stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          ))}
          {c === 5 && <path d="M3 46 Q30 32 61 13" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" fill="none" />}
        </svg>
      ))}
    </span>
  );
}

const lost = [
  { n: 10, head: "never got a reply", text: "The message came at lunch, or during a site visit. By evening it was far down the list. Reply to everybody the same day, even if it is only one line saying when you will call." },
  { n: 5, head: "waited too long for a quote", text: "The owner visited the site and then got busy with other work. Meanwhile somebody else sent a price. Give the date of the quote before you leave the site, and keep it." },
  { n: 7, head: "went quiet after the quote", text: "Nobody called them back. They were comparing, or asking at home, or they forgot. Call every quote twice within a week." },
];

/* 3. Where they went: the lost customers counted in chalk tally marks on a workshop wall. */
export function SATally() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where the customers went")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <Image src="/images/msme/workshop.webp" alt="An old green lathe in a crowded machine shop" fill sizes="(max-width: 1024px) 202vw, 100vw" quality={90} className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/80" />
        <div className="gutter py-14 lg:py-24">
          <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-14">
            <h2 className="max-w-[15ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("He Thought He Needed More Leads")}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed lg:mt-0">{t("An interior contractor in Pune had 40 enquiries in a month and got 3 orders. Then he counted where the others stopped. Fifteen did not book a visit. The remaining 22 were his to save.")}</p>
          </motion.div>
          <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-14">
            {lost.map((l, k) => (
              <motion.li key={l.head} {...rise(k * 0.1, 30)}>
                <Tally n={l.n} className="min-h-14 text-paper lg:min-h-20" />
                <h3 className="mt-5 text-lg font-semibold leading-snug">
                  <span className="text-[#ff3d5a]">{l.n}</span> {t(l.head)}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-paper/90">{t(l.text)}</p>
              </motion.li>
            ))}
          </ul>
          <motion.p {...rise()} className="mt-12 max-w-4xl font-serif text-[clamp(1.5rem,2.5vw,2.4rem)] italic leading-[1.3]">{t("If only two more of these people buy, he goes from 3 orders to 5. That is about two-thirds more sales from the same 40 enquiries, and he has not spent a rupee on advertising.")}</motion.p>
        </div>
      </div>
    </section>
  );
}

const rows = [
  { who: "Joshi, kitchen", amt: "₹2,40,000", day: "Day 10", next: "Today" },
  { who: "Sai Clinic, partition", amt: "₹85,000", day: "Day 5", next: "Today" },
  { who: "Shaikh, wardrobe", amt: "₹62,000", day: "Day 2", next: "Tomorrow" },
  { who: "More, full flat", amt: "₹6,10,000", day: "Day 0", next: "Friday" },
];
const calls = [
  { d: "Day 0", how: "Send the price", say: "“This includes the material and fitting. Painting is separate.”" },
  { d: "Day 2", how: "Call, or send a voice note", say: "“Did you get a chance to look? Any question?”" },
  { d: "Day 5", how: "Send something useful", say: "“This is a kitchen of the same size that we finished last month.”" },
  { d: "Day 10", how: "Ask directly", say: "“Should I keep this slot for you, or close it for now?”" },
];

/* 4. Follow-up: a hand-kept register of open quotes, and the four things to say on four dates. */
export function SARegister() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A follow-up register")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Silence is rarely a no" title="Keep One Register of Open Quotes" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Ask owners how often they call after sending a price. Usually it is once, and sometimes never. Buyers are busy, or waiting for somebody at home to decide.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <motion.div {...rise(0, 40)} className="relative overflow-hidden rounded-r-xl rounded-l-sm bg-paper text-[#0b0a0d] shadow-[0_30px_70px_-26px_rgba(0,0,0,0.8)] ring-1 ring-black/10 lg:-rotate-1">
          <span aria-hidden className="absolute inset-y-0 left-0 w-5 bg-crimson sm:w-7" />
          <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-crimson/60 sm:left-14" />
          <div className="py-6 pl-12 pr-4 sm:py-8 sm:pl-[4.5rem] sm:pr-8">
            <p className="font-display text-4xl tracking-wide">{t("Open quotes")}</p>
            <p className="text-sm text-black/65">{t("Sample names and amounts")}</p>
            <ul className="mt-4">
              {rows.map((r) => (
                <li key={r.who} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-[#6d6c75]/40 py-3.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)_6.5rem]">
                  <span className="font-serif text-2xl italic leading-tight">{t(r.who)}</span>
                  <span className="text-right text-base tabular-nums sm:text-left">{r.amt}</span>
                  <span className="text-base text-black/70">{t(r.day)}</span>
                  <span className={`justify-self-end text-base font-bold sm:justify-self-start ${r.next === "Today" ? "rounded-full bg-crimson px-3 py-0.5 text-white" : ""}`}>{t(r.next)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-md text-base leading-relaxed text-black/75">{t("The last column matters most. Every open quote has a next date, so nobody has to remember. WhatsApp Business labels work just as well as paper.")}</p>
          </div>
        </motion.div>
        <ol className="space-y-6">
          {calls.map((c, k) => (
            <motion.li key={c.d} {...rise(k * 0.07)} className="grid grid-cols-[5.2rem_minmax(0,1fr)] gap-4">
              <span className="font-display text-3xl leading-none tracking-wide text-crimson-2">{t(c.d)}</span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-bone">{t(c.how)}</h3>
                <p className="mt-1 font-serif text-xl italic leading-snug text-mist">{t(c.say)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const stills = [
  { en: "It is expensive.", img: "/images/women/cake.webp", pos: "50% 55%", mean: "They are comparing you with something.", say: "Keep the price where it is and ask what they are comparing with. Then explain the difference: material, warranty, time, service after the sale. If your offer really is the same as the cheaper one, the offer has to change." },
  { en: "I will think and tell you.", img: "/images/msme/chair.webp", pos: "50% 62%", mean: "One doubt is still left.", say: "“Of course. Is it the price, the timing, or something about the work?” One gentle question often brings it out." },
  { en: "I get it cheaper elsewhere.", img: "/images/msme/stock.webp", pos: "50% 60%", mean: "Tell me why I should pay you more.", say: "Agree that cheaper ones exist. Then name one or two things that you do and they do not. If there is nothing to name, you are competing only on price." },
  { en: "Show me your work first.", img: "/images/msme/grinder.webp", pos: "60% 50%", mean: "I am interested, but I have no proof.", say: "This is a fair request. Keep photos, short videos and customers’ messages in one folder on your phone. If you are new, offer a small paid trial." },
  { en: "I will ask at home.", img: "/images/women/dinner.webp", pos: "50% 50%", mean: "I do not decide this alone.", say: "Offer to explain it to the other person too, on a call or a visit. Your customer cannot repeat your reasons as well as you can." },
];

/* 5. Objections: five film stills with the customer's line as a subtitle, and the reply written under the frame. */
export function SAStills() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What to say when the customer objects")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Five lines you hear every week" title="What They Say. What You Say." aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("An objection is often a question that the customer did not ask clearly. Say the replies aloud once, and change any word you would not use yourself.")}</p>} />
      <ul className="gutter grid gap-x-6 gap-y-12 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
        {stills.map((s, k) => (
          <motion.li key={s.en} {...rise((k % 2) * 0.08, 40)} className={k === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-10" : ""}>
            <div className="bg-black py-5 ring-1 ring-white/10 sm:py-7">
              <div className={`relative isolate flex items-end justify-center overflow-hidden ${k === 0 ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[16/9]"}`}>
                <Image src={s.img} alt={photoAlt(s.img)} fill sizes={k === 0 ? "(max-width: 1024px) 130vw, 75vw" : "(max-width: 1024px) 96vw, 60vw"} quality={90} style={{ objectPosition: s.pos }} className="-z-10 object-cover" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
                <h3 className={`px-3 pb-4 text-center font-bold leading-tight text-[#d9b46a] [text-shadow:0_2px_6px_#000,0_0_2px_#000] sm:pb-6 ${k === 0 ? "text-[clamp(2rem,4.2vw,4rem)]" : "text-[clamp(1.6rem,2.5vw,2.4rem)]"}`}>{t(s.en)}</h3>
              </div>
            </div>
            <div className={k === 0 ? "mt-5 lg:mt-0 lg:pb-5" : "mt-5"}>
              <p className="font-serif text-[clamp(1.4rem,1.9vw,1.8rem)] italic leading-snug text-crimson-2">{t(s.mean)}</p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">{t(s.say)}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
