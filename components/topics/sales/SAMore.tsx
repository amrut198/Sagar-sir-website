"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, PhoneMissed, Plus } from "lucide-react";
import Faq from "@/components/home/sections/Faq";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { fifteen, topics } from "@/components/videos/data";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import { saFaqs } from "./data";

const crops = ["30% 60%", "52% 50%", "78% 60%", "42% 80%", "62% 30%"];

/* 6. Discounts: two photo rows of equal width and equal profit. Three blouses fill the first; with 10% off it takes five. */
export function SADiscount() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const row = (count: number) => (
    <ul aria-hidden className={`grid gap-1.5 sm:gap-3 ${count === 3 ? "grid-cols-3" : "grid-cols-5"}`}>
      {Array.from({ length: count }, (_, k) => (
        <motion.li key={k} {...rise(k * 0.08, 30)} className="relative h-40 overflow-hidden rounded-lg ring-1 ring-white/10 sm:h-60 lg:h-64 lg:rounded-xl">
          <Image src={`/images/women/${k % 2 ? "needle" : "sewing"}.webp`} alt={photoAlt(`/images/women/${k % 2 ? "needle" : "sewing"}.webp`)} fill sizes="(max-width: 1024px) 75vw, 42vw" quality={90} style={{ objectPosition: k % 2 ? "50% 55%" : crops[k] }} className={`object-cover ${k > 2 ? "grayscale" : ""}`} />
          {k > 2 && <span className="absolute inset-0 grid place-items-center bg-[#07070a]/55 px-1 text-center font-display text-[clamp(1.5rem,2.8vw,2.8rem)] leading-[0.95] tracking-wide text-paper">{t("Extra work")}</span>}
        </motion.li>
      ))}
    </ul>
  );
  const line = (what: string, keep: string) => (
    <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <span className="text-lg font-semibold leading-snug text-bone">{t(what)}</span>
      <span className="text-base text-mist">
        {t(keep)} <span className="ml-1 font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-none tracking-wide text-bone">₹750</span>
      </span>
    </p>
  );
  return (
    <section aria-label={t("What a discount really costs")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="“Give me a little discount”" title="Three Blouses or Five?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("A tailor charges ₹1,000 for a blouse and keeps ₹250 after the cloth, the thread and the helper. Then she starts giving 10% off. An example, with round numbers.")}</p>} />
      <div className="gutter">
        {row(3)}
        {line("3 blouses at the full price, ₹1,000", "She keeps ₹250 on each, in all")}
        <div className="mt-8 lg:mt-10">{row(5)}</div>
        {line("5 blouses at 10% off, ₹900", "She keeps ₹150 on each, in all")}
        <div className="mt-9 grid gap-6 border-t border-veil/20 pt-7 text-base leading-relaxed text-mist lg:grid-cols-3 lg:gap-12">
          <p>{t("The cost of a blouse does not come down when the price does. The whole ₹100 comes out of her own share. She now stitches two more blouses for the same money, which is 67% more work.")}</p>
          <p>{t("A discount can still be right. It helps you clear old stock, win a first order from a large buyer or fill a slow season. Decide the limit in advance, before anybody asks at the counter.")}</p>
          <p>{t("At other times, add something and leave the price alone: free delivery, a small alteration or an extra service visit. If you want to reward people, begin with those who come back.")}</p>
        </div>
      </div>
    </section>
  );
}

const pairs = [
  { a: "/images/women/slice.webp", ap: "55% 50%", b: "/images/women/cake.webp", bp: "50% 60%", head: "Offer the bigger one", text: "She asks for one slice. Tell her what a half-kilo cake costs, in case the family is at home." },
  { a: "/images/women/cake.webp", ap: "50% 60%", b: "/images/women/candles.webp", bp: "50% 78%", head: "Offer what goes with it", text: "A birthday cake needs candles. A notebook needs a geometry box. The customer would have bought it somewhere anyway." },
  { a: "/images/women/dinner.webp", ap: "50% 50%", b: "/images/women/tiffin.webp", bp: "35% 60%", head: "Offer it for the month", text: "He orders lunch three days in a row. Show him the monthly plan. A service visit can become a yearly service plan in the same way." },
];

/* 7. A bigger bill: photo pairs joined by a plus sign, then the sum for a stationery shop on one line. */
export function SABill() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Raising the bill size")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="The same customer, one more thing" title="Would You Like Candles With That?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Finding a new customer costs time and money. Somebody who is already standing at your counter trusts you. One useful suggestion is enough.")}</p>} />
      <ul className="gutter grid gap-10 lg:grid-cols-3 lg:gap-8">
        {pairs.map((p, k) => (
          <motion.li key={p.head} {...rise(k * 0.08, 40)}>
            <div className="relative grid grid-cols-2 gap-1.5">
              {[[p.a, p.ap, "rounded-l-2xl"], [p.b, p.bp, "rounded-r-2xl"]].map(([src, pos, r]) => (
                <div key={src} className={`relative h-52 overflow-hidden sm:h-72 lg:h-60 ${r}`}>
                  <Image src={src} alt={photoAlt(src)} fill sizes="(max-width: 1024px) 90vw, 34vw" quality={90} style={{ objectPosition: pos }} className="object-cover" />
                </div>
              ))}
              <span aria-hidden className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-crimson text-white ring-4 ring-ink">
                <Plus className="size-7" strokeWidth={3} />
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-bone">{t(p.head)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(p.text)}</p>
          </motion.li>
        ))}
      </ul>
      <motion.div {...rise()} className="gutter mt-12">
        <div className="border-y border-veil/20 py-7 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <p className="max-w-2xl text-base leading-relaxed text-mist">{t("Take a stationery shop with 120 bills a day. The staff suggest one extra item that makes sense, and the average bill goes up by only ₹20. Over 26 working days, that is the extra sale from the same customers. Pushing a random item at the counter does the opposite, because people stop listening.")}</p>
          <p className="mt-5 shrink-0 font-display text-[clamp(3rem,7vw,4.6rem)] leading-none text-bone lg:mt-0">
            + ₹62,400 <span className="block font-serif text-2xl italic text-crimson-2">{t("every month")}</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

const script: { who: "Owner" | "Customer"; line: string; note?: string }[] = [
  { who: "Owner", line: "Namaskar. Is this for your home or for an office?", note: "Greet, and listen first" },
  { who: "Customer", line: "Home. We moved in last week." },
  { who: "Owner", line: "How many of you are there? And is it borewell water or corporation water?", note: "Ask two or three questions" },
  { who: "Customer", line: "Five of us. Borewell." },
  { who: "Owner", line: "Then take this one. It is made for hard water, and it fills fast enough for five people.", note: "Recommend one, and say why" },
  { who: "Owner", line: "A family in the next lane has been using it since June. This is their kitchen.", note: "Show some proof" },
  { who: "Owner", line: "It is ₹14,500 with fitting. Yearly service is separate.", note: "Give the full price, and what is not in it" },
  { who: "Owner", line: "Shall I send the fitter on Monday?", note: "Ask for the order" },
  { who: "Customer", line: "Hmm. Let me think about it." },
  { who: "Owner", line: "Of course. Is it the price, the timing, or something about the machine?", note: "Ask what is holding them back" },
];

/* 8. The script: a page of a film screenplay, with the seven steps pencilled in the margin. */
export function SAScript() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A simple sales script")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A simple sales script" title="Write Down Your Best Sale" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Think of the best sale you made last month. A script is only the questions and points you used that day, written down so that your staff can do it too.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="mx-auto max-w-[68rem] bg-paper px-5 py-9 text-[#0b0a0d] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-black/10 [font-family:ui-monospace,'Courier_New',monospace] sm:px-12 lg:py-14">
          <p className="text-base font-bold uppercase">{t("Int. A water purifier shop. Morning.")}</p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed">{t("A customer walks in, looks at six machines on the wall and says nothing. The owner puts down his phone and comes to the front of the counter.")}</p>
          <ol className="mt-7 space-y-5">
            {script.map((s) => (
              <li key={s.line} className="grid gap-x-10 gap-y-1.5 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center">
                <div className={`max-w-xl ${s.who === "Customer" ? "ml-8 sm:ml-24" : "sm:ml-10"}`}>
                  <p className="text-base font-bold uppercase">{t(s.who)}</p>
                  <p className="text-base leading-[1.55]">{t(s.line)}</p>
                </div>
                {s.note && <p className="font-serif text-xl italic leading-tight text-[#b30f22] sm:ml-10 lg:ml-0 lg:border-l-2 lg:border-[#b30f22] lg:pl-4">{t(s.note)}</p>}
              </li>
            ))}
          </ol>
          <p className="mt-9 text-right text-base font-bold uppercase">{t("Cut to: Monday, the fitter arrives.")}</p>
        </div>
        <p className="mx-auto mt-5 max-w-[68rem] text-base leading-relaxed text-mist">{t("This scene is made up. Write your own with the words you use at your counter, and read it with your staff once a month.")}</p>
      </motion.div>
    </section>
  );
}

const selling = topics.find((t) => t.name === "Sales")!.videos[0];
const market = fifteen.find((f) => f.word === "Marketing")!.video;

/* 9. Watch: Sagar's selling video large, the marketing one small beside it for owners who get few enquiries. */
export function SAWatch() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Watch Sagar on selling")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Free on YouTube" title="Watch It Before You Try It" />
      <PlayerProvider>
        <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-10">
          <motion.div {...rise(0, 40)}>
            <Screen slot="sa-main" video={selling} sizes="(max-width: 1024px) 100vw, 66vw" />
            <p className="mt-4 text-lg font-semibold text-bone">{t(selling.title)}</p>
            <p className="mt-1 max-w-2xl text-base leading-relaxed text-mist">{t("In Marathi. Watch it with whoever stands at your counter, and pick one line to try the same day.")}</p>
          </motion.div>
          <motion.div {...rise(0.1, 40)} className="lg:self-end">
            <p className="font-serif text-2xl italic leading-snug text-crimson-2">{t("Few people ask at all?")}</p>
            <p className="mt-2 text-base leading-relaxed text-mist">{t("Then your problem comes before selling. Start with this short one on how customers get to know about you.")}</p>
            <Screen slot="sa-side" video={market} sizes="(max-width: 1024px) 100vw, 34vw" small className="mt-5" />
            <Link href="/videos" className="mt-4 inline-flex min-h-12 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-8 hover:text-crimson-2">
              {t("All videos")} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </PlayerProvider>
    </section>
  );
}

const notes = [
  { head: "Every evening, four lines", text: "Enquiries handled, follow-ups done, quotes sent, orders closed. It takes five minutes to write.", cls: "bg-[#d9b46a] lg:-rotate-3" },
  { head: "Every week, a target they control", text: "Sales depend a little on luck. Follow-ups and visits do not. Set the target on those.", cls: "bg-paper lg:rotate-2 lg:translate-y-8" },
  { head: "Every Saturday, fifteen minutes", text: "Look at the numbers together. Talk about two deals that were lost, and agree on one thing to try next week.", cls: "bg-[#ff3d5a] lg:-rotate-1" },
];

/* 10. Salespeople: three sticky notes on the lower edge of an office photo. */
export function SATeam() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Managing salespeople")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="When somebody sells for you" title="Know Their Day Without Watching Them" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative h-72 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-96 lg:h-[34rem]">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office with two colleagues at their desks" fill sizes="(max-width: 1024px) 122vw, 96vw" quality={90} className="object-cover object-[45%_15%]" />
        </motion.div>
        <ul className="relative -mt-10 grid gap-4 px-4 sm:px-8 lg:-mt-40 lg:grid-cols-3 lg:gap-8 lg:px-14 lg:pb-8">
          {notes.map((n, k) => (
            <motion.li key={n.head} {...rise(k * 0.09, 50)}>
              <div className={`h-full p-6 text-[#0b0a0d] shadow-[0_24px_40px_-14px_rgba(0,0,0,0.65)] lg:min-h-64 lg:p-8 ${n.cls}`}>
                <h3 className="font-display text-[clamp(1.9rem,2.5vw,2.5rem)] leading-[0.95] tracking-wide">{t(n.head)}</h3>
                <p className="mt-3 text-base font-medium leading-relaxed">{t(n.text)}</p>
              </div>
            </motion.li>
          ))}
        </ul>
        <p className="mt-9 max-w-4xl text-base leading-relaxed text-mist">{t("Do not hire a salesperson to find out how your product sells. Sell it yourself first, write down what works, and then teach it.")}</p>
      </div>
    </section>
  );
}

const signs = [
  { role: "The person who uses it", d: "M6 34 C18 6 24 8 22 30 S36 8 44 22 S58 34 70 16 S96 30 118 12" },
  { role: "The person who approves it", d: "M8 24 C24 2 34 40 20 38 S40 4 56 20 S66 40 80 18 S92 30 120 22" },
  { role: "The person who pays", d: "M6 30 C12 10 22 12 20 28 S34 34 38 14 S50 30 62 26 S78 6 88 24 S104 30 122 8" },
];
const b2b = [
  ["It takes longer", "Weeks or months, where a shop needs minutes. Write down the next step with every company and do it on time."],
  ["Papers matter", "They will ask for a GST invoice, a proper quotation, vendor registration and payment terms. Keep all of it ready before the meeting."],
  ["Trust beats a small saving", "A buyer who can depend on you will not change for a slightly lower price."],
];

/* 11. Selling to companies: a quotation that needs three signatures, with the differences written beside it. */
export function SAB2B() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Selling to businesses")} className="pt-16 lg:pt-24">
      <div className="gutter grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden rounded-2xl px-5 py-10 sm:px-12 lg:py-14">
          <Image src="/images/msme/reports.webp" alt="A phone calculator lying on printed charts" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="-z-20 object-cover" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/55" />
          <div className="bg-paper p-6 text-[#0b0a0d] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:p-9 lg:rotate-1">
            <p className="flex items-baseline justify-between gap-4 border-b-2 border-black pb-2">
              <span className="font-display text-4xl tracking-wide">{t("Quotation")}</span>
              <span className="text-sm">{t("For a school, 60 benches")}</span>
            </p>
            <ul className="mt-5 space-y-4">
              {signs.map((s, k) => (
                <li key={s.role} className="grid grid-cols-[minmax(0,1fr)_8.5rem] items-end gap-4">
                  <span className="text-base font-semibold leading-snug">{t(s.role)}</span>
                  <svg aria-hidden viewBox="0 0 128 46" className="w-full border-b border-black/50">
                    <motion.path d={s.d} fill="none" stroke="#b30f22" strokeWidth="2.6" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.1, delay: 0.3 + k * 0.8, opacity: { duration: 0.01, delay: 0.3 + k * 0.8 } }} />
                  </svg>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-relaxed text-black/75">{t("You may have met only the first one.")}</p>
          </div>
        </motion.div>
        <motion.div {...rise(0.1)}>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("A Company Signs Three Times")}</h2>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("If you sell to schools, hospitals, factories or offices, more than one person decides. Find out who they are in the first meeting.")}</p>
          <dl className="mt-6 space-y-5">
            {b2b.map(([k, v]) => (
              <div key={k}>
                <dt className="text-lg font-semibold text-bone">{t(k)}</dt>
                <dd className="mt-1 text-base leading-relaxed text-mist">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <Link href="/courses/linkedin-growth" className="mt-6 inline-flex min-h-12 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-8 hover:text-crimson-2">
            {t("Reach company buyers on LinkedIn")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

const tests = [
  ["New enquiries", "38", "31", "Whether your marketing brings people in"],
  ["Replies within a day", "82%", "64%", "Whether enquiries are wasted at the first step"],
  ["Quotes sent", "14", "12", "How many serious buyers you have"],
  ["Orders closed", "5", "3", "The result"],
  ["Orders out of enquiries", "13%", "10%", "How well you sell, whatever the number of enquiries"],
  ["Average bill", "₹1,850", "₹1,790", "Whether your pricing and suggestions work"],
  ["Repeat customers", "9", "11", "Whether people come back"],
];

/* 12. The weekly numbers: a laboratory report for a shop, with this week, last week and what each test shows. */
export function SAReport() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const up = (a: string, b: string) => Number(a.replace(/[^\d]/g, "")) >= Number(b.replace(/[^\d]/g, ""));
  return (
    <section aria-label={t("What to measure every week")} className="pt-16 lg:pt-24">
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="bg-paper text-[#0b0a0d] ring-1 ring-black/10">
          <div className="grid gap-6 border-b-[6px] border-crimson px-5 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-14">
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Your Shop’s Weekly Test Report")}</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 text-base">
              <dt className="text-black/65">{t("Patient")}</dt>
              <dd className="font-semibold">{t("Your business (sample figures)")}</dd>
              <dt className="text-black/65">{t("Collected")}</dt>
              <dd className="font-semibold">{t("Saturday, after closing")}</dd>
            </dl>
          </div>
          <table className="block px-5 pb-8 text-left sm:px-10 lg:table lg:w-full lg:px-0">
            <thead className="sr-only lg:not-sr-only">
              <tr className="text-base text-black/65">
                <th scope="col" className="py-3 font-semibold lg:pl-14">{t("Test")}</th>
                <th scope="col" className="py-3 font-semibold">{t("This week")}</th>
                <th scope="col" className="py-3 font-semibold">{t("Last week")}</th>
                <th scope="col" className="py-3 font-semibold lg:pr-14">{t("What it shows")}</th>
              </tr>
            </thead>
            <tbody className="block lg:table-row-group">
              {tests.map(([k, a, b, why]) => (
                <tr key={k} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-baseline gap-x-5 border-t border-black/15 py-3.5 lg:table-row lg:py-0">
                  <th scope="row" className="text-lg font-bold lg:py-3.5 lg:pl-14">{t(k)}</th>
                  <td className={`font-display text-3xl leading-none tabular-nums lg:py-3.5 ${up(a, b) ? "" : "text-[#b30f22]"}`}>
                    {a} <span aria-hidden className="text-base">{up(a, b) ? "↑" : "↓"}</span>
                  </td>
                  <td className="text-base tabular-nums text-black/60 lg:py-3.5">{b}</td>
                  <td className="col-span-3 text-base leading-snug text-black/75 lg:py-3.5 lg:pr-14">{t(why)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-black/15 px-5 py-6 font-serif text-[clamp(1.3rem,1.9vw,1.8rem)] italic leading-snug sm:px-10 lg:px-14">{t("Remark: selling is better than last week, but fewer old customers came. Call ten of them on Monday.")}</p>
        </div>
      </motion.div>
    </section>
  );
}

const missed = [
  ["Sunita, enquiry", "Asked on Monday. We were waiting for walk-ins."],
  ["Mr. Pawar", "We described the product for ten minutes and never asked what he needed."],
  ["WhatsApp enquiry", "We sent only a price, with no explanation and no call after it."],
  ["Kulkarni Stores", "He raised one doubt, and we took it as a no."],
  ["Every customer", "We gave everyone the same discount, so nobody felt it was special."],
  ["New salesman", "Hired before we had a way of selling that we could teach him."],
  ["Last month’s report", "It had the sales. Nobody wrote the enquiries or the follow-ups."],
  ["Old customers (64)", "They bought once and liked it. We forgot to call them again."],
];

/* 13. Common mistakes: a phone lying on a dark desk, showing eight missed calls. */
export function SAMissed() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common sales mistakes")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <Image src="/images/msme/dark-desk.webp" alt="An office desk and monitor in a dark room late in the evening" fill sizes="(max-width: 1024px) 187vw, 100vw" quality={90} className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/45" />
        <div className="gutter grid gap-9 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:py-20">
          <motion.div {...rise()}>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Eight Missed Calls")}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed">{t("Every one of these was a sale that somebody could have made. The names are made up, but the mistakes are common ones.")}</p>
            <p className="mt-4 max-w-md text-base leading-relaxed">{t("Look at the last one first. People who have already bought from you are usually the easiest next sale.")}</p>
          </motion.div>
          <motion.div {...rise(0.1, 60)} className="mx-auto w-full max-w-[27rem] rounded-[2.6rem] bg-[#16161d] p-3 shadow-[0_40px_90px_-20px_#000] ring-1 ring-white/20">
            <div className="rounded-[2rem] bg-[#0b0a0d] px-5 pb-7 pt-4">
              <span aria-hidden className="mx-auto mb-4 block h-6 w-28 rounded-full bg-black ring-1 ring-white/10" />
              <p className="text-lg font-bold">{t("Recents")}</p>
              <ul className="mt-2">
                {missed.map(([who, why]) => (
                  <li key={who} className="flex gap-3.5 border-b border-white/10 py-3 last:border-b-0">
                    <PhoneMissed className="mt-1 size-4 shrink-0 text-[#ff3d5a]" aria-hidden />
                    <div>
                      <h3 className="text-base font-bold text-[#ff3d5a]">{t(who)}</h3>
                      <p className="text-base leading-[1.45] text-paper/85">{t(why)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const health = [
  { when: "When they ask", list: ["I know how many people enquired last month.", "Every enquiry gets a reply within one working day.", "I have a written sales script, even a short one.", "I have a good answer to my top five objections."] },
  { when: "While they decide", list: ["Every open quote has a next follow-up date.", "I follow up at least three times before I stop.", "I decide discounts with a number.", "I see a daily report from my salespeople."] },
  { when: "After they buy", list: ["I know how many enquiries become orders.", "I know my average bill.", "My staff suggest one useful extra item.", "Old customers hear from me every two months."] },
];

/* 14. Self-check: one wide photo of a full store. It starts grey, and each yes brings another slice of it into colour. Nothing is saved. */
export function SAHealth() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const word = n === 0 ? "Choose the lines that are true in your business today." : n <= 8 ? "You can grow from the people who already come to you. Fix the missing ones before you spend on more marketing." : n < 12 ? "Your selling is in good health. Work on the last few." : "Everything is in place. Now bring in more people.";
  const photo = { src: "/images/msme/stock.webp", fill: true, sizes: "(max-width: 1024px) 144vw, 100vw", quality: 90 } as const;
  return (
    <section aria-label={t("How healthy is your selling")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image {...photo} alt="A large store full of packed orders" className="object-cover object-[50%_40%] brightness-75 grayscale" />
          <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - (n / 12) * 100}% 0 0)`, transition: reduced ? "none" : "clip-path 0.8s cubic-bezier(0.22,1,0.36,1)" }}>
            <Image {...photo} alt="Colour photo of a store full of packed orders, uncovered as your answers improve" className="object-cover object-[50%_40%]" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45% lg:from-35% lg:to-90%" />
        </div>
        <div className="gutter relative -mt-16 pb-12 lg:mt-0 lg:pb-16 lg:pt-64">
          <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-14">
            <h2 className="max-w-[13ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("How Healthy Is Your Selling?")}</h2>
            <div role="status" className="mt-4 max-w-md lg:mt-0">
              <p className="font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-none">{t("{n} of 12").replace("{n}", String(n))}</p>
              <p className="mt-1.5 text-base leading-relaxed lg:min-h-[4.9rem]">{t(word)}</p>
            </div>
          </motion.div>
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-12">
            {health.map((g) => (
              <div key={g.when}>
                <h3 className="border-b border-paper/40 pb-3 font-serif text-[clamp(1.5rem,2vw,1.9rem)] italic leading-none">{t(g.when)}</h3>
                <ul>
                  {g.list.map((q) => {
                    const yes = on.includes(q);
                    return (
                      <li key={q}>
                        <button type="button" aria-pressed={yes} onClick={() => setOn((o) => (yes ? o.filter((x) => x !== q) : [...o, q]))} className="group flex min-h-14 w-full items-center gap-3.5 border-b border-paper/15 py-2.5 text-left">
                          <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full border-2 transition ${yes ? "border-crimson bg-crimson text-white" : "border-paper/60 group-hover:border-paper"}`}>{yes && <Check className="size-4" strokeWidth={3} />}</span>
                          <span className={`text-base leading-snug ${yes ? "font-semibold text-paper" : "text-paper/90"}`}>{t(q)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function SAFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about selling")} className="pt-16 lg:pt-24">
      <Faq items={saFaqs} kicker="Before you try" title="Questions About Selling" intro="Short answers on discounts, follow-ups, salespeople and where to begin." />
    </section>
  );
}
