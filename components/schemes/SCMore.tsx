"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { ArrowRight } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { RailButtons } from "@/components/home/sections/Rail";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { CHECKED, scFaqs, sources } from "./data";

const papers = [
  ["Aadhaar and PAN card", "The name must be spelled the same way on both."],
  ["Bank statements", "Usually of the last few months, from your main account."],
  ["Photographs", "Passport size, a few more than they ask for."],
  ["Proof of address", "One for your home and one for the business place. A rent agreement will do."],
  ["Project report", "Printed, with your signature on every page."],
  ["Quotations", "For each machine, with the supplier’s GST number if he has one."],
  ["Udyam certificate", "Print it from the official portal."],
  ["Caste or category certificate", "Only where the scheme gives something extra for it."],
  ["School certificate", "CMEGP and PMEGP ask for class 8 on larger projects."],
];

/* 6. Papers: a real desk of bills on the left, and the folder on the right as two ruled columns. */
export function SCPapers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Papers most schemes ask for")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="One folder, ready before the form" title="Collect These First" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Collecting papers takes longer than filling the form. Put the originals and two photocopies of each in one folder, and look at the scheme’s own list before you go.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative min-h-[20rem] overflow-hidden rounded-2xl sm:min-h-[26rem]">
          <Image src="/images/msme/calculator.webp" alt="A calculator and a receipt book on a desk of papers" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[52%_50%]" />
        </motion.div>
        <ol className="grid content-center gap-x-10 sm:grid-cols-2">
          {papers.map(([k, v], i) => (
            <motion.li key={k} {...rise((i % 2) * 0.06, 16)} className="border-t border-veil/15 py-4 text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(k)}</span><span className="mt-0.5 block">{t(v)}</span></motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const reasons: { k: string; v: string; palette: Palette }[] = [
  { k: "A Copied Report", v: "The officer has seen the same pages from ten others. He knows in a minute.", palette: crimson },
  { k: "Dream Numbers", v: "₹5 lakh of sales in the first month of a tiffin service. Write what you can defend.", palette: ember },
  { k: "Weak Quotations", v: "No letterhead, or a supplier who does not pick up the phone.", palette: gold },
  { k: "An Old Unpaid Loan", v: "Even a small card due can stop the file. See your credit report first.", palette: rose },
  { k: "The Wrong Scheme", v: "A new-unit scheme for an old shop, or a startup scheme for a trading business.", palette: silver },
  { k: "Two Spellings", v: "One name on Aadhaar and another at the bank. Correct it before you apply.", palette: crimson },
  { k: "Nobody Asked", v: "Files wait. Visit or call every two or three weeks, with the application number.", palette: ember },
];

/* 7. Why files stop: the home page's Trusted Excellence rail with seven cards. */
export function SCStuck() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section aria-label={t("Why applications get stuck")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Look at your own file with these eyes" title="Seven Reasons a File Stops" />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-3 pt-2">
          {reasons.map((r, i) => (
            <motion.article key={r.k} {...rise(Math.min(i, 4) * 0.07, 40)} className="group w-[76vw] shrink-0 snap-start sm:w-[20rem]">
              <div className="relative flex h-[17rem] flex-col justify-end overflow-hidden rounded-lg p-5 text-paper ring-1 ring-white/10 transition duration-500 group-hover:ring-[#ff3d5a]/60">
                <PosterBackdrop palette={r.palette} />
                <h3 className="relative font-display text-[2.4rem] leading-[0.92] tracking-wide">{t(r.k)}</h3>
                <p className="relative mt-2 min-h-[4.2rem] text-base leading-snug text-paper/90">{t(r.v)}</p>
              </div>
              <span aria-hidden className="mt-2 block h-[3px] overflow-hidden rounded bg-veil/15">
                <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: reduced ? 0 : 0.3 + i * 0.1 }} />
              </span>
            </motion.article>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* 8. The address: one official address in very large letters with its ending lit, and four rules under it. */
export function SCPortal() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to spot a look-alike website")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Before you type your Aadhaar number" title="Read the Address, Not the Logo" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Many private websites look like a government office. They use the same colours, and charge you for something that is free.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-2xl bg-paper p-6 text-[#0b0a0d] sm:p-10 lg:p-12">
          <p className="text-lg font-semibold">{t("The only official address for Udyam. It is free.")}</p>
          <p className="mt-2 break-words font-sans text-[clamp(1.5rem,4.6vw,4rem)] font-semibold leading-tight tracking-tight">udyamregistration<span className="text-crimson">.gov.in</span></p>
          <ul className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-2">
            {[
              { k: "Look at the last letters.", v: "Government portals usually end in .gov.in or .nic.in. A few real ones do not, such as mudra.org.in and msins.in, so open them from the list on this page." },
              { k: "Free means free.", v: "If somebody asks for money to register you on Udyam, you are paying for a private service." },
              { k: "Nobody can promise the loan.", v: "An agent who says “100% sanction” is selling something that only the bank can give." },
              { k: "Never read out an OTP.", v: "No officer needs the number that came to your phone. Put the phone down." },
            ].map((r) => (
              <li key={r.k} className="border-t border-[#0b0a0d]/20 pt-4 text-base leading-relaxed"><span className="block text-lg font-bold leading-snug">{t(r.k)}</span><span className="mt-1 block">{t(r.v)}</span></li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const tools = [
  ["CMEGP subsidy calculator", "/tools/cmegp-subsidy-calculator"],
  ["PMEGP subsidy calculator", "/tools/pmegp-subsidy-calculator"],
  ["Break-even calculator", "/business-ideas#break-even"],
  ["CMEGP project report", "/templates/cmegp-project-report"],
  ["PMEGP project report", "/templates/pmegp-project-report"],
  ["Mudra project report", "/templates/mudra-loan-project-report"],
];

/* 9. Before the loan: him at his desk on one side of a dark panel, the twenty-customer rule and six free tools on the other. */
export function SCFirst() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Before you take a loan")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="What a scheme cannot do" title="A Subsidy Will Not Bring Customers" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[60%]">
            <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="object-cover object-[60%_25%] lg:object-[64%_25%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-l lg:to-55%" />
          </div>
          <div className="px-6 pb-8 sm:px-9 lg:ml-[48%] lg:py-12 lg:pr-12">
            <p className="font-serif text-[clamp(1.7rem,2.7vw,2.4rem)] italic leading-[1.18]">{t("Sell to twenty people first. Write down what they paid, and who came back. Then decide the size of the loan.")}</p>
            <p className="mt-4 text-base leading-relaxed text-paper/85">{t("If the business was never tested, the first EMI can arrive before the first regular customer. These are free, and they will show you if the loan makes sense.")}</p>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {tools.map(([l, h]) => (
                <li key={h} className="border-t border-white/20"><Link href={h} className="group flex min-h-12 items-center justify-between gap-3 py-3 text-base font-semibold leading-snug">{t(l)} <ArrowRight className="size-4 shrink-0 text-[#ff3d5a] transition-transform group-hover:translate-x-1" aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ, and the sources we used. */
export function SCFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about loan schemes")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={scFaqs} kicker="Fees, subsidy and collateral" title="Questions Before You Apply" intro="Agents, two schemes at once, old businesses, and where the subsidy goes." />
      <div className="gutter mt-10 border-t border-veil/15 pt-6">
        <h2 className="text-lg font-semibold text-bone">{t("Where these figures come from")}</h2>
        <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-mist">{t("We checked this page on {date}. Some dates come from private guides, because we found no official notice. We do not process applications or take a fee for them.").replace("{date}", t(CHECKED))}</p>
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
          {sources.map((s) => (
            <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base text-mist underline decoration-veil/30 underline-offset-4 transition-colors hover:text-bone">{t(s.label)}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
