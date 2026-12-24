"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { PHONES_AS_ON, diFaqs, sources } from "./data";

const log = [
  { d: "3 March", a: "Submitted on the portal", b: "Saved the number and all the pages", hot: false },
  { d: "24 March", a: "Called the office", b: "One quotation has no letterhead", hot: true },
  { d: "26 March", a: "Gave the new quotation", b: "Received by the clerk, name noted", hot: false },
  { d: "14 April", a: "Called again", b: "File sent to the bank. Now ask the branch", hot: false },
];

/* 6. Following up: one applicant's page of notes as a comparison table, with the call that saved him weeks lit. */
export function DIFollow() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to follow up")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="A fabrication unit in Parbhani, an example" title="One Missing Letterhead" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("A file can lie for weeks because of one signature or one paper, and nobody will call you about it. This applicant kept a single page of notes. Look at the second line.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <ol>
          {log.map((l) => (
            <li key={l.d} className={`grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_1fr_1.2fr] sm:items-baseline ${l.hot ? "-mx-4 rounded-xl bg-crimson px-4 text-white sm:-mx-6 sm:px-6" : "border-t border-veil/15 text-bone"}`}>
              <p className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide">{t(l.d)}</p>
              <p className="text-lg font-semibold leading-snug">{t(l.a)}</p>
              <p className={`text-lg leading-snug ${l.hot ? "" : "text-mist"}`}>{t(l.b)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid gap-x-12 gap-y-6 border-t border-veil/15 pt-8 lg:grid-cols-3">
          {[
            { k: "Every two or three weeks.", v: "A short, polite call with the application number ready. More often than that only irritates people." },
            { k: "Answer within days.", v: "If they ask for a paper on Monday, give it by Wednesday. Your file is at the top of the pile for a short time only." },
            { k: "Then change the address.", v: "Once the file reaches the bank, the branch is the place to ask. The office can no longer tell you much." },
          ].map((x) => (
            <p key={x.k} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(x.k)}</span><span className="mt-1.5 block">{t(x.v)}</span></p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* 7. At the bank: a photo of spices joined to the story of a woman who carried three letters, and four things to prepare under it. */
export function DIBank() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Talking to the bank")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="The harder questions come here" title="Three Letters Won the Banker" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[68%]">
            <Image src="/images/women/masala.webp" alt="Turmeric, chilli and whole spices on a dark table" fill sizes="(max-width: 1024px) 96vw, 90vw" quality={90} className="object-cover object-[50%_45%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-r lg:via-[#0b0a0d]/55 lg:via-28% lg:to-60%" />
          </div>
          <div className="px-6 pb-8 pt-1 sm:px-9 lg:min-h-[27rem] lg:w-[54%] lg:py-12 lg:pl-12 lg:pr-6">
            <p className="text-base font-semibold text-paper/85">{t("A papad and masala unit in Jalna, an example")}</p>
            <p className="mt-4 font-serif text-[clamp(1.7rem,2.7vw,2.4rem)] italic leading-[1.18]">{t("She carried letters from three grocery shops that had agreed to keep her packets on trial, and photos of what she had already sold at the weekly market.")}</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/90">{t("Her project was small. But the officer’s first question is always “who will buy this?”, and she had answered it before he could ask.")}</p>
          </div>
        </div>
        <ul className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Know five numbers by heart.", v: "Project cost, your own share, monthly sales, monthly costs, and the EMI." },
            { k: "Name your first customers.", v: "Shops you have spoken to, advance orders, or one buyer who has agreed." },
            { k: "Say what you do not know.", v: "If the trade is new to you, tell them how you are learning it, and with whom." },
            { k: "Ask what they need next.", v: "Write it down in front of them. Then bring it before they expect it." },
          ].map((x) => (
            <li key={x.k} className="border-t border-veil/20 pt-4 text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(x.k)}</span><span className="mt-1.5 block">{t(x.v)}</span></li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

/* 8. The result: two joined panels, what to do if the file comes back and what to do if it is approved. */
export function DIAfter() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const back = [
    ["A paper was missing or wrong", "Correct it and submit again. CMEGP allows a new application after you fix the points."],
    ["They did not believe the sales", "Make the plan smaller, or sell more before you return, and show the bills."],
    ["An old loan came up", "Get your credit report, clear what you can, and ask what would change their mind."],
    ["You were not eligible", "Look for a scheme that fits. A running business usually needs Mudra."],
  ];
  const yes = [
    ["Buy exactly what you wrote", "The same machines, from the same suppliers. Keep every bill."],
    ["Use one business account", "All income and all expenses go through it, from the first day."],
    ["Keep three EMIs aside", "The first months are usually slower than the plan."],
    ["Run it for three years", "The subsidy sits in a deposit until then. If the unit closes early, you can lose it."],
  ];
  const col = (title: string, lead: string, rows: string[][], hot: boolean) => (
    <div className={`p-6 sm:p-10 ${hot ? "bg-crimson text-white" : "bg-ink-2 text-bone"}`}>
      <h3 className="font-display text-[clamp(2.5rem,4.2vw,4rem)] leading-[0.92] tracking-wide">{t(title)}</h3>
      <p className={`mt-3 text-base leading-relaxed ${hot ? "" : "text-mist"}`}>{t(lead)}</p>
      <dl className="mt-6">
        {rows.map(([k, v]) => (
          <div key={k} className={`border-t py-3.5 ${hot ? "border-white/35" : "border-veil/15"}`}>
            <dt className="text-lg font-semibold leading-snug">{t(k)}</dt>
            <dd className={`mt-0.5 text-base leading-relaxed ${hot ? "" : "text-mist"}`}>{t(v)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
  return (
    <section aria-label={t("After the decision")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="One of these two letters will come" title="Returned, or Approved" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-2">
          {col("If It Comes Back", "Ask for the exact reason, in writing if you can. You will prepare better the second time, because you now know what this office looks for.", back, false)}
          {col("If It Is Approved", "The office and the bank may come to see the unit. These four habits keep your record clean.", yes, true)}
        </div>
      </motion.div>
    </section>
  );
}

const myths = [
  { q: "Somebody inside can pass my file for a fee.", a: "No real process asks for a private payment. If anybody asks, do not pay, and note the name." },
  { q: "I cannot apply without an agent.", a: "Many people fill the form themselves, or with a son, a daughter or a CA. An agent is a choice." },
  { q: "The DIC accepted it, so the bank must pay.", a: "The bank decides on its own, from your project, your papers and your credit history." },
  { q: "The subsidy will come into my hand.", a: "The bank keeps it in a deposit for three years, and then takes it off your loan." },
];

/* 9. What people say outside the office: he sits at his desk on the left, and four sentences with a plain answer run down the right. */
export function DIMyths() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common misunderstandings")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="What you will hear at the tea stall" title="Four Sentences Not to Believe" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative min-h-[22rem] overflow-hidden rounded-2xl sm:min-h-[28rem]">
          <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 151vw, 100vw" quality={90} className="object-cover object-[62%_25%]" />
        </motion.div>
        <ul>
          {myths.map((m) => (
            <motion.li key={m.q} {...rise(0, 20)} className="border-t border-veil/15 py-6 first:border-t-0 first:pt-0">
              <p className="font-serif text-[clamp(1.6rem,2.5vw,2.2rem)] italic leading-[1.16] text-crimson-2">“{t(m.q)}”</p>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(m.a)}</p>
            </motion.li>
          ))}
          <motion.li {...rise()} className="border-t border-veil/15 pt-5 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("One thing helps more than any contact.")}</span> {t("Sell to a few customers before you apply, even at a weekly market. A report with real bills behind it is easy to defend.")} <Link href="/stages/idea-stage" className="font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t("How to test an idea")}</Link></motion.li>
        </ul>
      </div>
    </section>
  );
}

/* The site's standard FAQ, and where the office details come from. */
export function DIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the DIC")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={diFaqs} kicker="Visits, districts and groups" title="Questions About the District Office" intro="Who has to go, which district counts, and what to do when nobody picks up." />
      <div className="gutter mt-10 border-t border-veil/15 pt-6">
        <h2 className="text-lg font-semibold text-bone">{t("Where the office details come from")}</h2>
        <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-mist">{t("The phone numbers and emails are from two government lists, of {date} and June 2026. The lists print the codes of Beed and Jalna the wrong way round, and we corrected that. Most addresses are from a page of the Directorate of Industries that was last updated in 2016. The examples on this page are made up.").replace("{date}", t(PHONES_AS_ON))}</p>
        <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1">
          {sources.map((s) => (
            <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base text-mist underline decoration-veil/30 underline-offset-4 transition-colors hover:text-bone">{t(s.label)}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
