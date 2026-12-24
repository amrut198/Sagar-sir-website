"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import Faq from "@/components/home/sections/Faq";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { tsFaqs } from "./data";
import { SLATS } from "./shutter";

const once = [["Kitchen equipment", "1,20,000"], ["Rent deposit", "50,000"], ["First stock and packing", "30,000"], ["Registrations, signboard, photos", "20,000"]];
const TORN = "polygon(0 0, 100% 0, 100% calc(100% - 12px), 95% 100%, 90% calc(100% - 12px), 85% 100%, 80% calc(100% - 12px), 75% 100%, 70% calc(100% - 12px), 65% 100%, 60% calc(100% - 12px), 55% 100%, 50% calc(100% - 12px), 45% 100%, 40% calc(100% - 12px), 35% 100%, 30% calc(100% - 12px), 25% 100%, 20% calc(100% - 12px), 15% 100%, 10% calc(100% - 12px), 5% 100%, 0 calc(100% - 12px))";

/* 7. The money: a long till receipt with a torn edge hangs over a table of spices; the advice sits on the other side. */
export function TSMoney() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const line = ([k, v]: string[]) => (
    <div key={k} className="flex justify-between gap-4 py-1.5">
      <dt>{t(k)}</dt>
      <dd className="tabular-nums">₹{v}</dd>
    </div>
  );
  return (
    <section aria-label={t("How much money you really need")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <Image src="/images/women/masala.webp" alt="Chilli, turmeric and whole spices spread on a dark table" fill sizes="(max-width: 1024px) 187vw, 100vw" quality={90} className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/55 lg:bg-transparent lg:bg-gradient-to-l lg:from-[#07070a] lg:from-35% lg:via-[#07070a]/80 lg:via-55% lg:to-transparent" />
        <div className="gutter grid gap-10 py-12 lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:items-center lg:gap-24 lg:py-0">
          <motion.div {...rise(0, -40)} className="order-last bg-paper px-6 pb-10 pt-8 text-base text-[#0b0a0d] sm:px-9 lg:order-none lg:pt-14" style={{ clipPath: TORN }}>
            <p className="text-center font-display text-4xl leading-none tracking-wide">{t("Cloud Kitchen")}</p>
            <p className="mt-1 text-center text-sm text-black/70">{t("Sample budget. Rates in your town will differ.")}</p>
            <p className="mt-5 border-b border-dashed border-black/40 pb-1 font-bold">{t("Paid once")}</p>
            <dl className="mt-1">{once.map(line)}</dl>
            <dl className="border-t border-dashed border-black/40 font-bold">{line(["Setup", "2,20,000"])}</dl>
            <p className="mt-5 border-b border-dashed border-black/40 pb-1 font-bold">{t("Paid each month")}</p>
            <dl className="mt-1">{line(["Rent, two staff, gas, app fees", "70,000"])}</dl>
            <dl className="border-t border-dashed border-black/40 font-bold">{line(["Kept for six months", "4,20,000"])}</dl>
            <dl className="mt-5 border-y-2 border-black py-1 text-lg font-bold">{line(["Total", "6,40,000"])}</dl>
          </motion.div>
          <motion.div {...rise(0.1)} className="lg:py-20">
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("The Setup Is the Smaller Bill")}</h2>
            <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed">
              <p>{t("New owners usually count the equipment, the deposit and the signboard. In this kitchen that comes to ₹2.2 lakh. The part they forget is nearly twice as large.")}</p>
              <p>{t("Sales take time to build, but rent, salaries and gas begin on the first day. Somebody who arranges only ₹2.2 lakh can be in trouble by the third month, even when the food is good.")}</p>
              <p>{t("So keep six months of running cost aside before you open. If you have left a job, add your household expenses to it. That money gives you time to correct a wrong price or a weak menu without borrowing in a hurry.")}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const boards = [
  { name: "Patil Tiffins", sub: "Prop. Sunita Patil", kind: "Proprietorship", text: "One owner and a small start. It is the simplest to begin. If the business has debts, you are personally responsible for them.", cls: "bg-[#b30f22] text-paper", font: "font-display uppercase tracking-wide", tilt: "" },
  { name: "Patil & Kale", sub: "Partners", kind: "Partnership", text: "Two or more people share ownership and responsibility. Write a clear partnership deed before the money comes in.", cls: "bg-paper text-[#b30f22]", font: "font-serif italic", tilt: "lg:-rotate-1" },
  { name: "Patil Kale Foods LLP", sub: "Limited liability", kind: "LLP", text: "For partners who want their personal property better protected. It needs more paperwork than a partnership.", cls: "bg-[#d9b46a] text-[#0b0a0d]", font: "font-display tracking-wide", tilt: "" },
  { name: "Patil Kale Foods Pvt. Ltd.", sub: "A company", kind: "Private limited", text: "For businesses that plan to raise money from investors. It has the most rules to follow every year.", cls: "bg-[#16161d] text-paper ring-1 ring-white/25", font: "font-sans font-semibold", tilt: "lg:rotate-1" },
];

/* 8. Legal structure: the same shop's name painted on four signboards, one for each way of owning it. */
export function TSBoards() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Choosing a legal structure")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Who owns the business?" title="What Will Your Signboard Say?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Most small businesses begin with the first board and change it later if they need to. The names here are made up. Ask a CA before you decide.")}</p>} />
      <ul className="gutter grid gap-7 lg:gap-5">
        {boards.map((b) => (
          <motion.li key={b.kind} {...rise(0, 30)} className="grid gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:items-center lg:gap-12">
            <div aria-hidden className={`relative flex min-h-28 items-center justify-between gap-5 rounded-md px-9 py-5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.75)] sm:px-14 lg:min-h-32 ${b.cls} ${b.tilt}`}>
              {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
                <span key={p} className={`absolute size-2.5 rounded-full bg-[#a7a6ad] shadow-inner ring-1 ring-black/40 ${p}`} />
              ))}
              <span className={`text-[clamp(1.8rem,4.2vw,4rem)] leading-[0.95] ${b.font} board-name`}>{t(b.name)}</span>
              <span className="hidden shrink-0 text-right text-base font-semibold sm:block">{t(b.sub)}</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-bone">{t(b.kind)}</h3>
              <p className="mt-1 text-base leading-relaxed text-mist">{t(b.text)}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const stamps = [
  { s: "PAN & bank", when: "From the first day", text: "Open a separate account, so that business money and house money never mix.", r: "-rotate-6" },
  { s: "Shop Act", when: "If you open a shop or office", text: "Needed for shops and establishments in Maharashtra.", r: "rotate-3" },
  { s: "FSSAI", when: "If you sell any food", text: "This includes food made at home and sold to neighbours.", r: "-rotate-3" },
  { s: "Udyam", when: "When you want to be known as an MSME", text: "It helps with some schemes and loans.", r: "rotate-6" },
  { s: "GST", when: "When your turnover crosses the limit", text: "Or earlier, if you sell online or your buyers ask for GST bills.", r: "-rotate-2" },
];

/* 9. Registrations: five rubber stamps pressed on one sheet of paper, each with the moment it is needed. */
export function TSStamps() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Registrations you need")} className="pt-16 lg:pt-24">
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-lg bg-paper px-6 py-10 text-[#0b0a0d] ring-1 ring-black/10 sm:px-10 lg:px-14 lg:py-14">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Which Stamps Do You Need Now?")}</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-black/75 lg:mt-0">{t("Some people spend weeks on papers before they sell anything. Others ignore them until there is a problem. Take each one when its time comes, and check the rule on the official portal.")}</p>
          </div>
          <ul className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {stamps.map((s) => (
              <li key={s.s} className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-5 lg:block">
                <span className={`grid size-28 place-items-center rounded-full border-[3px] border-[#b30f22] p-1.5 lg:size-36 ${s.r}`}>
                  <span className="grid size-full place-items-center rounded-full border border-[#b30f22] px-2 text-center font-display text-[1.6rem] uppercase leading-[0.95] tracking-wide text-[#b30f22] lg:text-[2rem]">{t(s.s)}</span>
                </span>
                <div className="lg:mt-5">
                  <h3 className="text-lg font-bold leading-snug">{t(s.when)}</h3>
                  <p className="mt-1 text-base leading-relaxed text-black/75">{t(s.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const pages = [
  { name: "First month", days: [1, 30], img: "/images/women/spice-box.webp", pos: "50% 50%", head: "Look after the first customers", text: "Serve them very well. Ask each one what they liked, what they did not, and whom they can send to you. Write down every sale and every expense from the first day." },
  { name: "Second month", days: [31, 60], img: "/images/women/spoon.webp", pos: "45% 50%", head: "Keep what sells", text: "See what sold and what stayed on the shelf. If your costs were higher than you thought, correct the price. Stop making the things nobody buys." },
  { name: "Third month", days: [61, 90], img: "/images/women/needle.webp", pos: "50% 60%", head: "Find one steady source", text: "Choose one way to get customers that you can repeat every week. It may be a society group, Google, a reseller or an office nearby. Do it every week without fail." },
];

/* 10. The first 90 days: three wall calendars, the photo on top and thirty dates below, the way they hang in every shop. */
export function TSCalendar() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The first 90 days after you start")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="After the shutter goes up" title="Your First 90 Days" />
      <ul className="gutter grid gap-12 lg:grid-cols-3 lg:gap-8">
        {pages.map((p, k) => (
          <motion.li key={p.name} {...rise(k * 0.08, 40)}>
            <span aria-hidden className="mx-auto block h-6 w-10 rounded-t-full border-2 border-b-0 border-veil/50" />
            <div className="overflow-hidden bg-paper text-[#0b0a0d] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-black/10">
              <span aria-hidden className="block h-3 bg-gradient-to-b from-[#a7a6ad] to-[#6d6c75]" />
              <div className="relative h-52 lg:h-60">
                <Image src={p.img} alt={photoAlt(p.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: p.pos }} className="object-cover" />
              </div>
              <div className="p-5">
                <p className="font-display text-4xl leading-none tracking-wide text-[#b30f22]">{t(p.name)}</p>
                <div aria-hidden className="mt-3 grid grid-cols-10 border-l border-t border-black/15 text-center text-sm font-semibold tabular-nums">
                  {Array.from({ length: 30 }, (_, i) => p.days[0] + i).map((d) => (
                    <span key={d} className={`border-b border-r border-black/15 py-1.5 ${d % 7 === 0 ? "text-[#b30f22]" : ""}`}>{d}</span>
                  ))}
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-lg font-semibold text-bone">{t(p.head)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(p.text)}</p>
          </motion.li>
        ))}
      </ul>
      <p className="gutter mt-8 text-base leading-relaxed text-mist">
        <span className="block max-w-4xl">{t("On day 90, put your real sales and costs next to the plan you made. They will not match, and nobody’s do. The biggest gap between the two is your work for the next 90 days.")}</span>
      </p>
    </section>
  );
}

const ads = [
  { h: "Shop interior, like new", t: "False ceiling, mirrors and spotlights. Used for two months. Owner spent on the interior before he had any customers.", s: "lg:col-span-5" },
  { h: "Running business", t: "Looks busy all day. Bought after watching the crowd from outside. Costs were never asked.", s: "lg:col-span-4" },
  { h: "Half a shop", t: "Two friends, no written agreement. Reason for sale: they do not talk now.", s: "lg:col-span-3" },
  { h: "Perfect logo", t: "Version 14. Six months of work, website almost ready. Nothing sold so far.", s: "lg:col-span-3" },
  { h: "Oven, one season old", t: "All my friends said they would buy my cakes. They did, once.", s: "lg:col-span-4" },
  { h: "Shop on rent, urgent", t: "Good location. Money for the setup was arranged, money for the next six months was not. Or: owner resigned from his job in the same week he opened, and the EMI did not wait.", s: "lg:col-span-5" },
];

/* 11. Common mistakes: a page of made-up “for sale” classifieds beside a photo of an empty shop. */
export function TSClassifieds() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common mistakes when starting")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Mistakes people make when starting" title="For Sale, Hardly Used" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("We made up these advertisements. The mistakes in them are common, and each one can be avoided before you spend.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="bg-[#f4f1ec] p-2 text-[#0b0a0d] ring-1 ring-black/15 sm:p-3">
          <div className="flex items-baseline justify-between gap-4 border-b-4 border-double border-black px-2 pb-2">
            <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-none">{t("Classifieds")}</p>
            <p className="text-sm font-semibold">{t("Shops, machines, partnerships")}</p>
          </div>
          <div className="relative mt-3 h-56 grayscale sm:h-72 lg:h-80">
            <Image src="/images/msme/night-chair.webp" alt="An empty chair in a dark, closed room" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover object-[50%_55%]" />
          </div>
          <ul className="mt-px grid gap-px bg-black/60 sm:grid-cols-2 lg:grid-cols-12">
            {ads.map((a) => (
              <li key={a.h} className={`bg-[#f4f1ec] p-5 ${a.s}`}>
                <h3 className="text-lg font-extrabold uppercase leading-tight tracking-tight">{t(a.h)}</h3>
                <p className="mt-2 font-serif text-xl leading-[1.35]">{t(a.t)}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const ready = [
  "I have compared at least two ideas.",
  "I have spoken to 20 possible customers who are not friends or family.",
  "I have taken a few advance orders or paid trials.",
  "All nine boxes of my canvas are filled.",
  "I know my one-time cost and my monthly cost.",
  "I have six months of running cost, or a clear plan to get it.",
  "I have chosen a legal structure and I know why.",
  "I know which registrations I need now.",
  "My family knows how much money is at risk.",
  "I have decided how I will get my first 20 customers.",
];

/* 12. Opening day: ten checks. Every tick lifts the shutter of the small shop a little more. Nothing is saved. */
export function TSOpen() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [done, setDone] = useState<string[]>([]);
  const n = done.length;
  const word = n === 0 ? "The shutter is down. Tick what you have done." : n < 5 ? "It has moved. Finish the rest before you pay any rent." : n < 10 ? "You are getting there. Look at what is still left." : "Open the shop. You have done the work.";
  return (
    <section aria-label={t("Self-check before you start")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Ten checks before opening day" title="Can You Lift the Shutter?" />
      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="max-lg:sticky max-lg:top-[4.75rem] max-lg:z-10 max-lg:self-start lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-t-lg bg-[#16161d] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]">
            <p aria-hidden className="bg-[#d9b46a] px-4 py-2 text-center font-display text-[clamp(1.5rem,3.4vw,3rem)] uppercase leading-none tracking-wide text-[#0b0a0d] lg:py-4">{t("Your shop’s name")}</p>
            <div className="relative mx-3 h-36 overflow-hidden sm:h-64 lg:mx-5 lg:h-[24rem]">
              <Image src="/images/women/sewing.webp" alt="Hands guiding white cloth through a sewing machine" fill sizes="(max-width: 1024px) 96vw, 55vw" quality={90} className="object-cover" />
              <motion.div aria-hidden className="absolute inset-0 border-b-[10px] border-[#101014]" style={{ backgroundImage: SLATS }} initial={false} animate={{ y: `${-n * 10}%` }} transition={{ duration: reduced ? 0 : 0.7, ease: [0.3, 0, 0.2, 1] }} />
            </div>
          </div>
          <p role="status" className="bg-ink pb-2 pt-3 text-lg font-semibold leading-snug text-bone">
            <span className="text-crimson-2">{t("{n} of 10.").replace("{n}", String(n))}</span> {t(word)}
          </p>
        </motion.div>
        <ul className="self-center">
          {ready.map((r) => {
            const on = done.includes(r);
            return (
              <li key={r}>
                <button type="button" aria-pressed={on} onClick={() => setDone((d) => (on ? d.filter((x) => x !== r) : [...d, r]))} className="group flex min-h-14 w-full items-center gap-4 border-b border-veil/15 py-2.5 text-left">
                  <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-md border-2 transition ${on ? "border-crimson bg-crimson text-white" : "border-veil/40 group-hover:border-crimson-2"}`}>{on && <Check className="size-5" strokeWidth={3} />}</span>
                  <span className={`text-base leading-snug transition-colors lg:text-lg ${on ? "font-semibold text-bone" : "text-mist group-hover:text-bone"}`}>{t(r)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const talks = [
  { id: "WWqDrADNlZE", name: "Vinod Jadhav", for: "If you have a job", text: "He spent 13 years in a job, and today he has a brand in Dubai. Listen to this one if you keep postponing your start because of the monthly salary." },
  { id: "MNBSxvriNJg", name: "Atul Shirodkar", for: "If you have no money or contacts", text: "He was born in a slum and is now in real estate. Listen to this one on the days you feel that your background is holding you back." },
];

/* 13. Two people who started: podcast covers one above the other, shifted left and right, with the words in the free corner. */
export function TSListen() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Listen to two founders")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="On Sagar’s podcast" title="Two People Who Did Start" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Sagar himself had a job at IBM for about ten years before he co-founded Comsense in 2014. These two guests began from very different places.")}</p>} />
      <div className="gutter grid gap-10 lg:gap-0">
        {talks.map((x, k) => (
          <motion.article key={x.id} {...rise(0, 40)} className={`grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 ${k ? "lg:-mt-20" : ""}`}>
            <Link href={`/podcast#ep-${x.id}`} aria-label={t("Listen to {name}").replace("{name}", t(x.name))} className={`group relative block aspect-video overflow-hidden rounded-2xl ring-1 ring-white/10 lg:col-span-7 ${k ? "lg:order-2" : ""}`}>
              <Image src={`/images/videos/${x.id}.webp`} alt={photoAlt(`/images/videos/${x.id}.webp`)} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </Link>
            <div className={`lg:col-span-5 ${k ? "lg:pb-10" : "lg:self-start lg:pt-8"}`}>
              <p className="font-serif text-2xl italic text-crimson-2">{t(x.for)}</p>
              <h3 className="mt-1 font-display text-[clamp(2.4rem,4vw,4rem)] leading-[0.92] tracking-wide text-bone">{t(x.name)}</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-mist">{t(x.text)}</p>
              <Link href={`/podcast#ep-${x.id}`} className="mt-4 inline-flex min-h-12 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-8 hover:text-crimson-2">
                {t("Listen to the conversation")} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TSFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about starting a business")} className="pt-16 lg:pt-24">
      <Faq items={tsFaqs} kicker="Before you begin" title="Questions New Founders Ask" intro="Money, registration, jobs and schemes, answered simply." />
    </section>
  );
}
