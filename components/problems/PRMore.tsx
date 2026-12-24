"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Search } from "lucide-react";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import Faq from "@/components/home/sections/Faq";
import { courses } from "@/components/home/sections/data";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { buyUrl } from "@/components/tools/CourseRail";
import { areas, common, help, prFaqs, signs } from "./data";

/* 6. The five we hear most: two wide posters over three, his photo on top and the short answer in the dark part under it, so the text never covers his face. */
export function PRCommon() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Five common problems")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A short answer to each" title="Five Problems Owners Raise Most" />
      <ul className="gutter grid gap-5 md:grid-cols-6">
        {common.map((c, i) => (
          <li key={c.say} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper ring-1 ring-white/10">
              <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/9]" : "aspect-[4/3]"}`}><Image src={`/images/${c.img}.webp`} alt={photoAlt(`/images/${c.img}.webp`)} fill sizes={i < 2 ? "(max-width: 768px) 92vw, 46vw" : "(max-width: 768px) 92vw, 30vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: c.pos }} /><span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0a0d] to-transparent" /></div>
              <div className="flex flex-1 flex-col p-6 pt-3 sm:p-7 sm:pt-3">
                <h3 className={`font-display leading-[0.95] tracking-wide ${i < 2 ? "text-[clamp(2.1rem,3.6vw,3.3rem)]" : "text-[clamp(2rem,2.6vw,2.4rem)]"}`}>{t(c.say)}</h3>
                <p className="mt-3 text-base leading-relaxed text-haze">{t(c.text)}</p>
                <Link href={c.href} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-base font-semibold text-paper hover:text-[#ff3d5a]">{t(c.link)} <ArrowRight aria-hidden className="size-4 text-[#ff3d5a]" /></Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 7. Every problem: a search box over six ruled columns of plain links. */
export function PRAll() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const found = useMemo(() => {
    const parts = query.toLowerCase().split(/\s+/).filter(Boolean);
    return areas.map((a) => ({ ...a, items: a.items.filter((x) => parts.every((p) => `${a.name} ${x.name} ${x.words ?? ""} ${t(a.name)} ${t(x.name)}`.toLowerCase().includes(p))) })).filter((a) => a.items.length);
  }, [query, t]);
  const n = found.reduce((s, a) => s + a.items.length, 0);
  return (
    <section id="all" aria-label={t("All problems by area")} className="scroll-mt-4 pt-20 lg:pt-28">
      <SectionHeading kicker="Go straight to the answer" title="All Problems by Area" />
      <div className="gutter">
        <label className="relative block max-w-xl">
          <span className="sr-only">{t("Search the problems")}</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" />
          <input type="search" value={query} autoComplete="off" placeholder={t("Type a word: udhari, staff, stock, Google")} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} className="min-h-12 w-full rounded-full border border-veil/25 bg-ink-2 pl-11 pr-4 text-base text-bone placeholder:text-mist focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
        </label>
        <p role="status" className="mt-3 text-sm text-mist">{t(!query.trim() ? "{n} answers on this site" : n === 1 ? "{n} answer found" : "{n} answers found").replace("{n}", String(n))}</p>
        <div className="mt-7 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {found.map((a) => (
            <section key={a.name} aria-label={t(a.name)}>
              <h3 className="border-b-2 border-bone pb-2 font-display text-[2rem] leading-none tracking-wide text-bone">{t(a.name)}</h3>
              <ul>{a.items.map((x) => <li key={x.name} className="border-b border-veil/15"><Link href={x.href} className="flex min-h-12 items-center py-2.5 text-base leading-snug text-bone transition-colors hover:text-crimson-2">{t(x.name)}</Link></li>)}</ul>
            </section>
          ))}
        </div>
        {n === 0 && <div className="border-t border-veil/15 pt-6"><p className="text-lg font-semibold text-bone">{t("Nothing found for “{word}”").replace("{word}", query.trim())}</p><p className="mt-1 text-base text-mist">{t("Try a shorter word, or")} <Link href="/contact" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4">{t("write to us")}</Link> {t("about your problem.")}</p></div>}
      </div>
    </section>
  );
}

/* 8. Warning signs and help: an evening photo of an empty chair runs the full height on the right; the five signs and the small table of who to call stand beside it. */
export function PRSigns() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Warning signs and when to get help")} className="pt-20 lg:pt-28">
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Do Not Wait With These")}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">{t("Some problems stay small for years. Others grow quietly. If even one of these is true today, give it your time this week.")}</p>
          <ul className="mt-6 border-t-2 border-bone">{signs.map(([a, b]) => <li key={a} className="border-b border-veil/15 py-4 text-base leading-relaxed text-mist"><strong className="block text-lg font-semibold leading-snug text-bone">{t(a)}</strong>{t(b)}</li>)}</ul>
        </div>
        <div className="relative min-h-[24rem] overflow-hidden rounded-2xl"><Image src="/images/msme/chair.webp" alt="An empty chair in a dark workshop, with light through the door" fill sizes="(max-width: 1024px) 92vw, 38vw" className="object-cover object-[50%_60%]" /></div>
      </div>
      <div className="gutter mt-14">
        <h3 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-none tracking-wide text-bone">{t("Who to call, and what to take with you")}</h3>
        <div className="mt-5 overflow-x-auto" role="region" aria-label={t("Who to call")} tabIndex={0}>
          <table className="w-full min-w-[42rem] text-left text-base leading-relaxed">
            <thead><tr className="border-b-2 border-bone text-bone"><th scope="col" className="py-3 pr-6 font-semibold">{t("If this is the problem")}</th><th scope="col" className="py-3 pr-6 font-semibold">{t("Talk to")}</th><th scope="col" className="py-3 font-semibold">{t("First step")}</th></tr></thead>
            <tbody>{help.map((h) => <tr key={h.when} className="border-b border-veil/15 align-top text-mist"><th scope="row" className="py-4 pr-6 font-semibold text-bone">{t(h.when)}</th><td className="py-4 pr-6">{t(h.who)}</td><td className="py-4">{t(h.first)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const next = [
  { id: "sales-marketing", line: "Too few people ask, or they ask and do not buy.", text: "The course works on both sides in Marathi: how people find you, and what you say when they call." },
  { id: "business-1", line: "No cash, unclear prices, or you do not know where to begin.", text: "Business 1.0 takes the basics in order: idea, price, cash flow, team and sales, in 15 modules." },
];

/* 9. Next step: two course rows with the owner's sentence as the heading, then mentorship as one plain line for problems that need a conversation. */
export function PRNext() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Learn to fix it")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="When one page is not enough" title="Learn to Fix It Yourself" />
      <div className="gutter">
        {next.map((x) => {
          const c = courses.find((k) => k.id === x.id)!;
          return (
            <article key={x.id} className="grid gap-6 border-t border-veil/15 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-12">
              <Link href={c.href} aria-label={`${t(c.title)}: ${t("read more")}`} className="relative block aspect-[16/9] overflow-hidden rounded-2xl"><CourseArt course={c} sizes="(max-width: 768px) 92vw, 40vw" /></Link>
              <div>
                <h3 className="max-w-2xl text-lg font-semibold leading-snug text-crimson-2">{t(x.line)}</h3>
                <p className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-wide text-bone">{t(c.title)}</p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-mist">{t(x.text)}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"><a href={buyUrl[x.id]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Buy now for {price}").replace("{price}", c.price)}</a>{c.mrp && <s className="text-sm text-mist">{c.mrp}</s>}</div>
              </div>
            </article>
          );
        })}
        <p className="max-w-4xl border-t border-veil/15 pt-7 text-base leading-relaxed text-mist"><strong className="font-semibold text-bone">{t("People leave, or everything waits for you?")}</strong> {t("That needs a conversation, and a recorded course cannot give you one. In the")} <Link href="/mentorship" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("6-month mentorship")}</Link>{t(", somebody asks about your number every week.")}</p>
      </div>
    </section>
  );
}

export function PRFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about business problems")} className="py-14 sm:py-20">
      <Faq items={prFaqs} kicker="Before you begin" title="Common Questions" intro="Where to start, how long it takes, and what this page cannot do." />
    </section>
  );
}
