"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { divisions, mapLink, tel } from "./data";

/* 2. All 36: six divisions in columns, like a printed phone book. The number is visible at once; opening a row shows the email, the address and the map. */
export function DIList() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("All offices by division")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Six divisions, 36 districts" title="Every Office, One List" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Touch a number to call. Open a district for its email and address. Some names changed recently, and old papers may still say Ahmednagar, Aurangabad or Osmanabad. That is not a mistake on your side.")}</p>} />
      <div className="gutter gap-x-12 sm:columns-2 lg:columns-3">
        {divisions.map((d) => (
          <motion.div key={d.name} {...rise()} className="mb-10 break-inside-avoid">
            <h3 className="font-display text-[clamp(1.9rem,2.5vw,2.4rem)] leading-none tracking-wide text-bone">{t(d.name)}</h3>
            <ul className="mt-3">
              {d.offices.map((o) => (
                <li key={o.name} className="border-t border-veil/15">
                  <details className="group">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-2 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-bone">{t(o.name)}</span>
                      <a href={tel(o.phones[0])} className="inline-flex min-h-11 shrink-0 items-center text-base text-mist underline decoration-veil/30 underline-offset-4 transition-colors hover:text-bone">{o.phones[0]}</a>
                      <ChevronDown className="size-4 shrink-0 text-crimson-2 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <div className="space-y-1.5 pb-4 text-base leading-snug text-mist">
                      {o.phones[1] && <p>{t("Second number:")} <a href={tel(o.phones[1])} className="text-bone underline underline-offset-4">{o.phones[1]}</a></p>}
                      <p><a href={`mailto:${o.email}`} className="break-all text-bone underline underline-offset-4">{o.email}</a></p>
                      <p>{t(o.address ?? "Address not confirmed. Please ask on the phone.")}{o.note ? ` ${t(o.note)}` : ""}</p>
                      <p><a href={mapLink(o)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t("Open in Google Maps")}</a></p>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* 3. Who does what: three joined panels, the office, the bank and the applicant. The applicant's panel is the lit one. */
export function DIRoles() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const roles = [
    { k: "The Office", v: "The DIC takes in CMEGP files for the district, checks them and sends them forward. It also tells you about other state schemes and industrial areas.", not: "It does not give the loan, and it cannot write your report.", cls: "bg-ink-2 text-bone", sub: "text-mist", line: "border-veil/15" },
    { k: "The Bank", v: "The money comes from here. The officer studies your project, your papers and your old loans, and makes the bank’s own decision.", not: "It does not have to say yes because the DIC sent the file.", cls: "bg-ink-3 text-bone", sub: "text-mist", line: "border-veil/15" },
    { k: "You", v: "You know who will buy, at what price, and how you will repay. You keep the papers ready, and you ask where the file is.", not: "Nobody else will do this part for you.", cls: "bg-crimson text-white", sub: "text-white", line: "border-white/35" },
  ];
  return (
    <section aria-label={t("What the DIC, the bank and you do")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you expect too much" title="The DIC Does Not Give the Loan" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("People who go there to “get the loan sanctioned” come back disappointed. The office was never the one to sanction it. Three parties move your file, and each has its own work.")}</p>} />
      <div className="gutter">
        <ol className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-3">
          {roles.map((r, i) => (
            <motion.li key={r.k} {...rise(i * 0.08)} className={`flex flex-col p-6 sm:p-9 ${r.cls}`}>
              <h3 className="font-display text-[clamp(2.6rem,4vw,3.8rem)] leading-none tracking-wide">{t(r.k)}</h3>
              <p className={`mt-4 text-base leading-relaxed ${r.sub}`}>{t(r.v)}</p>
              <p className={`mt-auto border-t pt-4 text-lg font-semibold leading-snug max-lg:mt-5 ${r.line}`}><span className="block lg:mt-1">{t(r.not)}</span></p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const visit = [
  { when: "The day before", k: "Pack One Folder", img: "/images/msme/bills.webp", pos: "50% 45%", items: ["Call, and ask when the officer will be there.", "Write your business in three lines: what you make, who buys it, what it costs to start.", "Print a rough project report. A draft is enough for the first visit.", "Work out your subsidy, so that you have a number to talk about.", "Keep originals and photocopies of identity, address and school papers."], links: [["Project report format", "/templates/cmegp-project-report"], ["Subsidy calculator", "/tools/cmegp-subsidy-calculator"]] },
  { when: "At the table", k: "Talk Like an Owner", img: "/images/course-s1.webp", pos: "24% 30%", items: ["Begin with your three lines. Do not begin with “How much subsidy will I get?”", "Show the report, and ask what is missing in it.", "Ask your questions from paper, and write the answers in front of the officer.", "Note the officer’s name and the date at the top of the page."], links: [["Take the seven questions", "#ask"]] },
  { when: "The same evening", k: "Correct the Report", img: "/images/course-linkedin.webp", pos: "46% 16%", items: ["Change what they told you to change: the category, the size or a paper.", "Submit the form on maha-cmegp.gov.in only after that.", "Save every page that you submitted, and the application number.", "Write the date of your next call in your phone."], links: [["All papers to collect", "/schemes#papers"]] },
];

/* 4. The first visit: the stacking cards of the courses page, one for the day before, one for the table and one for the evening. */
export function DIVisit() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Planning your first visit")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="One trip, not four" title="Your First Visit" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Think of it as a meeting and not as a queue. Somebody who comes with a folder gets better answers than somebody who comes with a wish.")}</p>} />
      <ol className="gutter space-y-6">
        {visit.map((c, i) => (
          <li key={c.k} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[28rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-lg font-semibold text-crimson-2">{t(c.when)}</p>
                <h3 className="mt-1 font-display text-[clamp(2.5rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide text-bone">{t(c.k)}</h3>
                <ul className="mt-5">
                  {c.items.map((x) => (
                    <li key={x} className="border-t border-veil/15 py-2.5 text-base leading-relaxed text-bone/90">{t(x)}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-7 border-t border-veil/15 pt-3">
                  {c.links.map(([l, h]) => (
                    <Link key={h} href={h} className="inline-flex min-h-11 items-center text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t(l)}</Link>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[16rem] max-lg:order-first sm:min-h-[20rem]">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 108vw, 70vw" quality={90} style={{ objectPosition: c.pos }} className="object-cover" />
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

const ask = [
  "Is my business allowed under CMEGP, and in which category?",
  "What is the process today, and which steps happen in this office?",
  "Which papers do you need for my category, and in what format?",
  "Is there an interview, and what will you ask me?",
  "Which banks in this district usually take these files?",
  "When and where is the entrepreneurship training?",
  "Whom should I call to follow up, and on which number?",
];

/* 5. Seven questions on one pale sheet, with a button that copies them so that they can be sent on WhatsApp. */
export function DIAsk() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${t("Questions for the District Industries Centre")}\n\n${ask.map((q, i) => `${i + 1}. ${t(q)}`).join("\n")}`);
      setState("done");
    } catch {
      setState("failed");
    }
  };
  return (
    <section aria-label={t("Questions to ask at the DIC")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Take these with you" title="Seven Questions for the Officer" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-2xl bg-paper p-6 text-[#0b0a0d] sm:p-10 lg:p-12">
          <ol className="grid gap-x-14 lg:grid-cols-2">
            {ask.map((q, i) => (
              <li key={q} className="grid grid-cols-[2.6rem_1fr] border-t border-[#0b0a0d]/20 py-4">
                <span className="font-display text-3xl leading-none text-crimson">{i + 1}</span>
                <span className="font-serif text-[clamp(1.4rem,2.1vw,1.8rem)] italic leading-[1.2]">{t(q)}</span>
              </li>
            ))}
            <li className="flex flex-col items-start justify-center gap-2 border-t border-[#0b0a0d]/20 py-4">
              <button type="button" onClick={copy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
                {state === "done" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />} {t(state === "done" ? "Copied" : "Copy the questions")}
              </button>
              <p aria-live="polite" className="text-base text-[#0b0a0d]/75">{t(state === "failed" ? "Your browser did not allow it. Take a screenshot of this page." : "Then send them to yourself on WhatsApp.")}</p>
            </li>
          </ol>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("About question six.")}</span> {t("Under CMEGP you can apply first, but you have to finish the training before the bank releases the money. It is one week for a service unit and two weeks for manufacturing.")}</p>
      </motion.div>
    </section>
  );
}
