"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "@/components/shared/SiteLink";
import { useInView } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { Rich } from "@/components/tools/T";
import MiniPaper from "../MiniPaper";
import { templateBySlug } from "../registry";

type Step = { slug: string; why: string; or?: string[] };
const paths: { who: string; line: string; steps: Step[] }[] = [
  { who: "Starting up", line: "See if the idea holds together before you spend money on it.", steps: [
    { slug: "business-model-canvas", why: "One page shows who buys, what it costs and where the plan is weak." },
    { slug: "quotation-format", why: "Send a real price to your first customer. The answer teaches you more than a survey." },
    { slug: "stock-register", why: "Begin on the first day, when there are only ten items to write." },
  ] },
  { who: "Taking a loan", line: "Fill the canvas first. The long report becomes much easier after it.", steps: [
    { slug: "business-model-canvas", why: "If you cannot fill the nine boxes, the bank’s questions will be hard too." },
    { slug: "cmegp-project-report", why: "Choose one report, for the scheme you will use. CMEGP is for Maharashtra.", or: ["pmegp-project-report", "mudra-loan-project-report"] },
    { slug: "quotation-format", why: "Ask each machine supplier for a price in this form. The report needs them." },
  ] },
  { who: "Slow sales", line: "Put the price in writing, and then write down who has to be called.", steps: [
    { slug: "quotation-format", why: "A clear price with a last date gives you a reason to call again." },
    { slug: "daily-sales-report", why: "Every enquiry gets a next call date, so nobody is forgotten." },
    { slug: "gst-invoice-format", why: "Send the bill on the same day, with the date on which it must be paid." },
  ] },
  { who: "Hiring", line: "Give the letter before the first day, and a slip with every salary.", steps: [
    { slug: "offer-letter-format", why: "Pay, hours and weekly off, in writing, before they leave their old job." },
    { slug: "salary-slip-format", why: "It shows what you paid and what you cut. That ends most arguments." },
    { slug: "daily-sales-report", why: "For a salesperson, begin this report in the first week." },
  ] },
  { who: "With a partner", line: "Agree on the exit while you are still good friends.", steps: [
    { slug: "business-model-canvas", why: "Fill it separately, then compare. The differences are what you must discuss." },
    { slug: "partnership-deed", why: "Capital, profit, duties and exit. Take the filled sample to a lawyer." },
    { slug: "gram-panchayat-noc-format", why: "Only if the business will run in a village." },
  ] },
];

/* 5. Which paper first: five situations as large tabs, and under them the three papers themselves, in order, joined by one line. */
export function TPOrder() {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const near = useInView(ref, { once: true, margin: "500px 0px" });
  const p = paths[at];
  const key = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + paths.length) % paths.length;
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-label={t("Which paper to fill first")} className="py-14 sm:py-20">
      <SectionHeading kicker="In this order" title="Which paper first?" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Do not download all of them. Three papers that you really use are worth more than twelve in a folder.")}</p>} />
      <div ref={ref} className="gutter">
        <div role="tablist" aria-label={t("Your situation")} onKeyDown={key} className="-mx-[var(--gutter)] flex gap-7 overflow-x-auto border-b border-veil/15 px-[var(--gutter)] [scrollbar-width:none] lg:mx-0 lg:justify-between lg:gap-4 lg:px-0">
          {paths.map((x, i) => (
            <button key={x.who} ref={(el) => { tabs.current[i] = el; }} id={`${id}-t${i}`} type="button" role="tab" aria-selected={i === at} aria-controls={`${id}-p`} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={`shrink-0 border-b-4 pb-3 font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-none tracking-wide transition-colors ${i === at ? "border-crimson text-bone" : "border-transparent text-smoke hover:text-bone"}`}>{t(x.who)}</button>
          ))}
        </div>

        <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${at}`} className="pt-7">
          <p className="max-w-3xl text-base leading-relaxed text-mist">{t(p.line)}</p>
          <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-3 md:gap-7 lg:gap-10">
            {p.steps.map((s, i) => {
              const info = templateBySlug(s.slug);
              return (
                <li key={at + s.slug} className="relative min-w-0">
                  <div aria-hidden className="mb-4 flex items-center gap-4">
                    <span className="font-display text-[3.4rem] leading-none text-crimson-2">{i + 1}</span>
                    {i < p.steps.length - 1 && <span className="hidden h-px flex-1 bg-veil/25 md:block md:-mr-7 lg:-mr-10" />}
                  </div>
                  <Link href={`/templates/${s.slug}`} className="group block">
                    <MiniPaper slug={s.slug} load={near} className="h-64 lg:h-80" />
                    <span className="mt-4 block text-lg font-semibold leading-snug text-bone group-hover:text-crimson-2">{t(info.name)}</span>
                  </Link>
                  <p className="mt-1 text-base leading-relaxed text-mist">{t(s.why)}</p>
                  {s.or && <p className="mt-2 text-base text-mist"><Rich text="Or take {list}." parts={{ list: s.or.map((o, k) => <span key={o}>{k > 0 && ` ${t("or")} `}<Link href={`/templates/${o}`} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t(templateBySlug(o).name)}</Link></span>) }} /></p>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
