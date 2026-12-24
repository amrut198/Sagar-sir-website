"use client";

import { useLanguage } from "@/app/i18n";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, HandHelping, Search } from "lucide-react";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import Faq from "@/components/home/sections/Faq";
import { courses, crimson, ember, gold } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { buyUrl } from "@/components/tools/CourseRail";
import { CHECKED, paperOf, papers, type PaperId } from "@/lib/licences/papers";
import { cases, liFaqs, mistakes, sources } from "./data";
import { useValues } from "./Values";

const all = (Object.keys(papers) as PaperId[]).filter((id) => id !== "place");

/* 4. Every paper: a search box over large ruled rows. The name is on the left, who needs it in the middle, and the fee, the validity and the official address on the right. */
export function LIAll() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const found = useMemo(() => {
    const parts = query.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter((id) => { const p = paperOf(id); return parts.every((x) => `${p.name} ${p.what} ${p.who} ${t(p.name)} ${t(p.what)} ${t(p.who)}`.toLowerCase().includes(x)); });
  }, [query, t]);
  return (
    <section id="all" aria-label={t("Every licence explained")} className="scroll-mt-14 pt-20 lg:pt-28">
      <SectionHeading kicker={`${all.length} papers, one by one`} title="Every Licence, Explained" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("We checked these on {date}. Rules change, so open the official website before you pay anybody.").replace("{date}", t(CHECKED))}</p>} />
      <div className="gutter">
        <label className="relative block max-w-xl">
          <span className="sr-only">{t("Search the licences")}</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" />
          <input type="search" value={query} autoComplete="off" placeholder={t("Type a word: food, workers, tax, name")} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} className="min-h-12 w-full rounded-full border border-veil/25 bg-ink-2 pl-11 pr-4 text-base text-bone placeholder:text-mist focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
        </label>
        <p role="status" className="mt-3 text-sm text-mist">{query.trim() ? t(found.length === 1 ? "{n} paper found" : "{n} papers found").replace("{n}", String(found.length)) : ""}</p>
        <ul className="mt-3 border-t-2 border-bone">
          {found.map((id) => {
            const p = paperOf(id);
            return (
              <li key={id} className="grid gap-4 border-b border-veil/15 py-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)] lg:gap-10">
                <div><h3 className="font-display text-[clamp(1.8rem,2.5vw,2.3rem)] leading-[0.98] tracking-wide text-bone">{t(p.name)}</h3><p className="mt-2 text-base leading-relaxed text-mist">{t(p.what)}</p></div>
                <p className="text-base leading-relaxed text-mist"><strong className="block font-semibold text-bone">{t("Who needs it")}</strong>{t(p.who)}</p>
                <dl className="text-base leading-relaxed text-mist">
                  <div><dt className="inline font-semibold text-bone">{t("Fee:")} </dt><dd className="inline">{t(p.fee)}.</dd></div>
                  <div className="mt-1.5"><dt className="inline font-semibold text-bone">{t("Valid:")} </dt><dd className="inline">{t(p.valid)}.</dd></div>
                  {p.within && <div className="mt-1.5"><dt className="inline font-semibold text-bone">{t("Last date:")} </dt><dd className="inline">{t("{n} days after you begin.").replace("{n}", String(p.within))}</dd></div>}
                  {(p.portal || p.help) && <div className="mt-2.5 flex flex-col items-start gap-1.5"><dt className="sr-only">{t("Where to go")}</dt>{p.portal && <dd><a href={p.portal.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-bone underline decoration-crimson-2 underline-offset-4 [overflow-wrap:anywhere] hover:text-crimson-2">{p.portal.label}<ArrowUpRight className="size-4 shrink-0" aria-hidden /></a></dd>}{p.help && <dd><Link href={p.help.href} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t(p.help.label)}</Link></dd>}</div>}
                </dl>
              </li>
            );
          })}
        </ul>
        {found.length === 0 && <p className="border-b border-veil/15 py-6 text-base text-mist">{t("Nothing found for “{word}”. Try a shorter word, such as food, staff or export.").replace("{word}", query.trim())}</p>}
      </div>
    </section>
  );
}

const shades = [crimson, gold, ember];

/* 5. Three examples: the home page's Case Studies panel. The tabs under it change the business, and one button puts its answers into the checklist above. */
export function LICases() {
  const { t } = useLanguage();
  const { load } = useValues();
  const reduced = useReducedMotionPref();
  const [at, setAt] = useState(0);
  const c = cases[at];
  const shade = shades[at];
  return (
    <section aria-label={t("Three examples")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Three made-up businesses" title="How the Order Works Out" />
      <div className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl text-paper ring-1 ring-white/10">
          <div aria-hidden className="absolute inset-0 -z-10 transition-colors duration-500" style={{ background: `radial-gradient(80% 90% at 100% 0%, ${shade.via}d0 0%, transparent 60%), linear-gradient(160deg, ${shade.from} 0%, #0b0a0d 75%)` }} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={at} id="li-case" role="tabpanel" aria-labelledby={`li-tab-${at}`} initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.35, ease: EASE }} className="grid gap-8 p-6 sm:p-9 lg:min-h-[24rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14 lg:p-12">
              <div>
                <p className="text-lg font-semibold">{t(c.who)}, {t(c.place)}</p>
                <h3 className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.92] tracking-wide">{t(c.title)}</h3>
                <p className="mt-5 flex flex-wrap items-center gap-2 text-base"><span className="rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-paper/80">{t(c.before)}</span><ArrowRight className="size-4 text-haze" aria-hidden /><span className="rounded-full px-4 py-1.5 font-semibold text-[#0b0a0d]" style={{ background: shade.accent }}>{t(c.after)}</span></p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/85">{t(c.story)}</p>
              </div>
              <div className="flex flex-col justify-end gap-6">
                <p className="border-l-2 pl-5 font-serif text-[1.6rem] italic leading-[1.2]" style={{ borderColor: shade.accent }}>{t(c.lesson)}</p>
                <a href="#checklist" onClick={() => load(c.values)} className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-white px-6 text-sm font-bold text-[#0b0a0d] transition hover:bg-[#f4f1ec]">{t("See the full list for this one")}</a>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
        <div role="tablist" aria-label={t("Choose an example")} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (at + d + cases.length) % cases.length; setAt(n); document.getElementById(`li-tab-${n}`)?.focus(); }} className="mt-3 grid gap-3 sm:grid-cols-3">
          {cases.map((x, i) => <button key={x.who} id={`li-tab-${i}`} type="button" role="tab" aria-selected={i === at} aria-controls="li-case" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={`min-h-16 rounded-xl px-5 py-3 text-left ring-1 transition-colors ${i === at ? "bg-ink-3 ring-crimson-2" : "bg-ink-2 ring-veil/10 hover:ring-veil/40"}`}><span className="block text-base font-semibold text-bone">{t(x.who)}</span><span className="block text-sm text-mist">{t(x.place)}</span></button>)}
        </div>
      </div>
    </section>
  );
}

/* 6. Yourself or a CA: the two joined panels of "Realistic Expectations" on the courses page, with three things to ask from anybody you pay in large serif beside them. */
export function LIHelp() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Do it yourself or take help")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you pay somebody" title="Yourself, or With a CA?" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div className="grid gap-px self-start overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2">
          <div className="bg-ink-2 p-6 sm:p-7">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-bone"><span className="grid size-8 place-items-center rounded-full bg-crimson text-white"><Check className="size-4" strokeWidth={3} aria-hidden /></span> {t("Do it yourself")}</h3>
            <ul className="mt-4 text-base leading-relaxed text-mist">{["Udyam. It is free, and you need only your Aadhaar and PAN.", "Basic FSSAI registration for a small kitchen or shop.", "Shop Act intimation, if you have fewer than 20 workers.", "Opening the current account.", "Asking the ward office or the gram panchayat about the place."].map((x) => <li key={x} className="border-t border-veil/10 py-3 first:border-0 first:pt-0">{t(x)}</li>)}</ul>
          </div>
          <div className="bg-ink-2 p-6 sm:p-7">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-bone"><span className="grid size-8 place-items-center rounded-full border border-veil/25 text-mist"><HandHelping className="size-4" aria-hidden /></span> {t("Take help")}</h3>
            <ul className="mt-4 text-base leading-relaxed text-mist">{["Choosing between a proprietorship, a partnership, an LLP and a company.", "GST, because the returns begin at once and continue.", "Registering an LLP or a company.", "EPF and ESIC, when you reach the number of workers.", "A trademark, because the wrong class protects nothing."].map((x) => <li key={x} className="border-t border-veil/10 py-3 first:border-0 first:pt-0">{t(x)}</li>)}</ul>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-base font-semibold text-crimson-2">{t("Ask for three things in writing")}</h3>
          <ol className="mt-4 space-y-5 font-serif text-[clamp(1.5rem,2.3vw,2rem)] italic leading-[1.2] text-bone"><li>{t("What exactly will you file?")}</li><li>{t("What is the government fee, and what is yours?")}</li><li>{t("Will every login be on my phone and email?")}</li></ol>
          <p className="mt-6 border-t border-veil/10 pt-5 text-base leading-relaxed text-mist">{t("The account belongs to your business, and not to the agent. If somebody does not like the third question, find another person.")}</p>
        </div>
      </div>
    </section>
  );
}

/* 7. Mistakes: "Studying While Running a Business" from the courses page. Five numbered rows on the left, and one large warning on a panel on the right. */
export function LIMistakes() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Common mistakes")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Easy to avoid" title="Where Owners Lose Time" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <ol className="border-t border-veil/10">{mistakes.map(([a, b], i) => <li key={a} className="grid grid-cols-[2.6rem_minmax(0,1fr)] gap-x-4 border-b border-veil/10 py-5"><span aria-hidden className="font-display text-3xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span><span><strong className="block text-lg font-semibold leading-snug text-bone">{t(a)}</strong><span className="mt-1 block text-base leading-relaxed text-mist">{t(b)}</span></span></li>)}</ol>
        <div className="flex flex-col justify-center rounded-2xl bg-crimson p-7 text-white sm:p-10">
          <p className="font-display text-[clamp(2.8rem,5.4vw,4.6rem)] leading-[0.9] tracking-wide">{t("Udyam is free. Always.")}</p>
          <p className="mt-5 text-base leading-relaxed">{t("Many websites look official and ask for ₹500 or ₹2,000 for the same form. The only address is udyamregistration.gov.in. Look for “gov.in” at the end of the name, before the first slash.")}</p>
          <a href="https://udyamregistration.gov.in" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-white px-6 text-sm font-bold text-[#0b0a0d] transition hover:bg-[#f4f1ec]">{t("Open the official portal")} <ArrowUpRight className="size-4" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

/* 8. From home: one wide photo of him by the window with the title on it, and three short answers in columns under it. */
export function LIHome() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="li-home" className="pt-20 lg:pt-28">
      <div className="gutter">
        <div className="relative isolate flex min-h-[22rem] items-end overflow-hidden rounded-2xl sm:min-h-[27rem]">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="96vw" className="-z-20 object-cover object-[50%_35%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/10 lg:bg-gradient-to-l lg:from-black/90 lg:via-black/75 lg:via-45% lg:to-transparent lg:to-70%" />
          <div className="p-6 sm:p-10 lg:ml-auto lg:w-[47%]"><h2 id="li-home" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-paper">{t("Starting From Home?")}</h2><p className="mt-3 max-w-xl text-base leading-relaxed text-paper/90">{t("Tiffin, baking, tuition and tailoring often begin at the dining table. A home business still needs one or two papers.")}</p></div>
        </div>
        <div className="grid gap-x-10 md:grid-cols-3">
          {[["You sell food", "Take the basic FSSAI registration before the first paid order. It is ₹100 a year, and the number goes on every pack and bill."], ["You give a service", "Begin with Udyam. It is free and helps you open a current account. Add others when customers ask for them."], ["Customers visit you", "Ask the housing society first, and then the ward office. A small board outside the door can change the rules for you."]].map(([a, b]) => <div key={a} className="border-b border-veil/15 py-6"><h3 className="text-lg font-semibold text-bone">{t(a)}</h3><p className="mt-2 text-base leading-relaxed text-mist">{t(b)}</p></div>)}
        </div>
        <p className="mt-6 text-base leading-relaxed text-mist">{t("Still looking for the right idea? See")} <Link href="/business-ideas" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("business ideas with their costs")}</Link>{t(", or")} <Link href="/business-coach-for-women" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("coaching for women who run a home business")}</Link>.</p>
      </div>
    </section>
  );
}

const free = [
  { label: "Gram panchayat NOC application", href: "/templates/gram-panchayat-noc-format" },
  { label: "FSSAI licence and fee finder", href: "/tools/fssai-fee-calculator" },
  { label: "Professional tax late payment", href: "/tools/professional-tax-calculator-maharashtra" },
  { label: "Marathi business name generator", href: "/tools/business-name-generator" },
  { label: "Government schemes and loans", href: "/schemes" },
];

/* 9. Next: the large course card of the courses page for Business 1.0, and five free pages as ruled links beside the sources. */
export function LINext() {
  const { t } = useLanguage();
  const c = courses.find((x) => x.id === "business-1")!;
  return (
    <section aria-label={t("After the papers")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The papers are ready" title="Now You Need Customers" />
      <div className="gutter">
        <article className="grid overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper ring-1 ring-white/10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] tracking-wide">{t(c.title)}</h3>
            <p className="mt-3 text-lg font-semibold">{c.price} {c.mrp && <s className="ml-1 text-sm font-normal text-haze">{c.mrp}</s>}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-haze">{t("A licence lets you open the door. It does not bring anybody through it. Business 1.0 covers market research, price, cash flow and sales in Marathi, in 15 modules, with worksheets for your own business.")}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><a href={buyUrl["business-1"]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Buy now for {price}").replace("{price}", c.price)}</a><Link href={c.href} className="inline-flex min-h-11 items-center text-base font-semibold text-paper underline decoration-[#ff3d5a] underline-offset-4">{t("What is in the course")}</Link></div>
          </div>
          <div className="relative min-h-64 max-lg:order-first"><CourseArt course={c} sizes="(max-width: 1024px) 92vw, 40vw" /></div>
        </article>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div><h3 className="text-lg font-semibold text-bone">{t("Free help on this site")}</h3><ul className="mt-3 border-t border-veil/15">{free.map((f) => <li key={f.href} className="border-b border-veil/15"><Link href={f.href} className="group flex min-h-13 items-center justify-between gap-4 py-3 text-base font-semibold text-bone hover:text-crimson-2">{t(f.label)}<ArrowRight className="size-4 text-crimson-2 transition-transform group-hover:translate-x-1" aria-hidden /></Link></li>)}</ul></div>
          <div><h3 className="text-lg font-semibold text-bone">{t("Where we checked")}</h3><p className="mt-2 text-base leading-relaxed text-mist">{t("Last checked on {date}. For GST, trademark, company costs, the drug licence and the trade licence we could not open an official page, so we used tax and compliance websites. Confirm those on the portal.").replace("{date}", t(CHECKED))}</p><details className="mt-3 border-y border-veil/15 py-3"><summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">{t("See all {n} sources").replace("{n}", String(sources.length))}</summary><ul className="space-y-2 pb-2 pt-1 text-base">{sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t(s.label)}</a></li>)}</ul></details></div>
        </div>
      </div>
    </section>
  );
}

export function LIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about licences")} className="py-14 sm:py-20">
      <Faq items={liFaqs} kicker="Before you apply" title="Licence Questions" intro="Cost, order, GST and the papers that people mix up." />
    </section>
  );
}
