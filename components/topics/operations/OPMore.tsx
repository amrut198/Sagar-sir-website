"use client";

import { useLanguage } from "@/app/i18n";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ChartNoAxesColumn, NotebookPen, Package, RotateCw, type LucideIcon } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import Faq from "@/components/home/sections/Faq";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { opFaqs } from "./data";

/* 7. Quality: a wide photo of welding, because the example is a welding unit. The story and the three checks run under it as plain text. */
export function OPQuality() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Quality checks")} className="pt-20 lg:pt-24">
      <div className="relative h-64 sm:h-96 lg:h-[30rem]">
        <Image src="/images/msme/welding.webp" alt="A welder at work, with sparks flying across a dark workshop" fill sizes="(max-width: 640px) 96vw, 100vw" quality={90} className="object-cover object-[50%_55%]" />
      </div>
      <div className="gutter mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Forty Brackets Came Back")}</motion.h2>
          <p className="mt-5 text-base leading-relaxed text-bone/85">{t("Take a small fabrication unit that makes 1,000 brackets a month. Last month 40 were returned for poor welding. Repairing one costs ₹150, so the unit lost ₹6,000, and the customer has started to check every box.")}</p>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-bone/85 lg:pt-2">
          <p><strong className="font-semibold text-bone">{t("First, write down what “good” means.")}</strong> {t("For a tiffin it is taste, quantity, temperature and packing. For a bracket it is the size, the finish and the test result. If it is not written, every worker has his own idea of good.")}</p>
          <p><strong className="font-semibold text-bone">{t("Then check in two places.")}</strong> {t("Look at the raw material when it arrives, before anybody uses it. Look at the product before it leaves. One trained person at the gate would have caught most of those 40.")}</p>
          <p><strong className="font-semibold text-bone">{t("And count what comes back.")}</strong> {t("Write every return with its reason. Next month you will know whether the check worked, or whether you only felt better.")}</p>
          <p className="border-t border-veil/20 pt-5 text-mist">{t("Customers forgive a slightly higher price. They do not forgive a tiffin that tastes different every day.")}</p>
        </div>
      </div>
    </section>
  );
}

const advice = [
  { k: "Keep two for anything critical.", v: "One will let you down, and it is usually in your busiest week." },
  { k: "Do not choose on price alone.", v: "Ask how fast they deliver, how many days they give you to pay, and what they did the last time something went wrong." },
  { k: "Pay on the day you promised.", v: "When stock is short, a supplier sends it first to the person who pays on time." },
  { k: "Call two others once a year.", v: "Prices and service change slowly, and you may not notice." },
];

/* 8. Suppliers: a real photo of a conversation, four pieces of advice as text, and a sample of the message that puts the terms in writing. */
export function OPSuppliers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Working with suppliers")} className="pt-20 lg:pt-24">
      <div className="gutter">
        <motion.h2 {...rise()} className="max-w-5xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Your Supplier Is Late, and Your Customer Blames You")}</motion.h2>
        <div className="mt-8 grid gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div>
            <dl className="border-t border-veil/20">
              {advice.map((a) => (
                <div key={a.k} className="border-b border-veil/20 py-4">
                  <dt className="text-lg font-semibold text-bone">{t(a.k)}</dt>
                  <dd className="mt-1 max-w-2xl text-base leading-relaxed text-mist">{t(a.v)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <figure>
              <div className="relative aspect-[16/10]">
                <Image src="/images/gallery/conclave-01.webp" alt="Sagar Babar listening to another speaker on stage" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[60%_45%]" />
              </div>
              <figcaption className="mt-2 text-sm text-mist">{t("Sagar in a conversation on stage, Global Entrepreneurs Conclave, Dubai.")}</figcaption>
            </figure>
            <h3 className="mt-7 text-lg font-semibold text-bone">{t("Put it in writing. A WhatsApp message will do.")}</h3>
            <blockquote className="mt-3 border-l-4 border-crimson pl-5 font-serif text-[clamp(1.3rem,1.8vw,1.6rem)] italic leading-snug text-bone">{t("“Rate stays the same till March. Delivery every Tuesday before noon. I pay within 15 days of the bill. Anything damaged, you replace in the next delivery.”")}</blockquote>
            <p className="mt-3 text-base leading-relaxed text-mist">{t("Price, delivery, payment, damaged goods. If those four are clear, most quarrels never start.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const reasons: { label: string; k: string; v: string; palette: Palette }[] = [
  { label: "7 of 12 complaints", k: "Late delivery", v: "All seven orders came after 6 pm. Promise a later time for evening orders, or add a second pickup.", palette: crimson },
  { label: "1 of 12", k: "A stain on a shirt", v: "Show the customer any mark when the clothes come in, and note it on the slip.", palette: gold },
  { label: "1 of 12", k: "A missing button", v: "Check the buttons before washing, and again before packing.", palette: ember },
  { label: "1 of 12", k: "A wrong bill", v: "Count the clothes with the customer, and write the bill in front of him.", palette: rose },
  { label: "1 of 12", k: "Two bags exchanged", v: "Write the name and the bill number on every bag.", palette: silver },
  { label: "1 of 12", k: "Poor ironing", v: "One person looks at each piece before it is folded.", palette: gold },
];
const standard = [
  { k: "Reply", v: "Decide how soon every message gets an answer during working hours, and keep to it." },
  { k: "Listen, then fix", v: "Hear the whole complaint. Say sorry without arguing, offer something fair, and call again afterwards." },
  { k: "Write it down", v: "Read the register once a month and remove the cause, not only the case." },
];

/* 9. Complaints: the home page's How I Help rail. The outlined numbers rank the reasons in one register, and each poster says what to change. */
export function OPComplaints() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Customer complaints")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="A sample register from a laundry" title="Twelve Complaints, One Cause" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("A customer who complains is giving you a second chance. Others only stop coming. Write each complaint down, and look at what repeats.")}</p>} />
      <ol className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-3" tabIndex={0} aria-label={t("Reasons for complaints, the most common first")}>
        {reasons.map((r, i) => (
          <motion.li key={r.k} className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[420px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 23rem)" }}>{i + 1}</span>
            <div className="relative z-10 h-[88%] w-[230px] overflow-hidden rounded-lg text-paper shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 light:shadow-none sm:w-[270px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><PosterBackdrop palette={r.palette} /></div>
              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
                <p className="text-sm font-semibold text-paper/85">{t(r.label)}</p>
                <div>
                  <h3 className="font-display text-[1.8rem] leading-[0.92] tracking-wide sm:text-[2.1rem]">{t(r.k)}</h3>
                  <p className="mt-2 text-base leading-snug text-paper/85">{t(r.v)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <div className="gutter">
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-bone/85">{t("Without the register, the owner would only remember that people complain a lot, and keep saying sorry. With it, he can see that one change would remove more than half of the list.")}</p>
        <dl className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-3">
          {standard.map((s, i) => (
            <motion.div key={s.k} {...rise(i * 0.08)} className="border-t border-veil/20 pt-4">
              <dt className="text-lg font-semibold text-bone">{t(s.k)}</dt>
              <dd className="mt-1 text-base leading-relaxed text-mist">{t(s.v)}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const tools = [
  ["A billing app", "for proper bills, with GST if you are registered"],
  ["A spreadsheet", "for cash, stock and simple reports"],
  ["WhatsApp Business", "for orders, labels and replies"],
  ["UPI and a current account", "so that every payment leaves a record"],
  ["A cloud backup", "for the bills and files you cannot lose"],
];

/* 10. Technology: five tools as a plain list in large type, and two questions before buying a sixth. */
export function OPTools() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Technology for a small business")} className="pt-20 lg:pt-24">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,7.4fr)] lg:gap-16">
        <div>
          <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("You Need Five Tools, Not Fifteen")}</motion.h2>
          <p className="mt-5 text-base leading-relaxed text-bone/85">{t("Software cannot repair a process that is not clear on paper. Add something new only when work done by hand is costing you time, money or mistakes.")}</p>
          <p className="mt-4 text-base leading-relaxed text-bone/85">{t("Before you buy, ask who will enter the data every day, and which decision it will help you make. If nobody has an answer, wait.")}</p>
        </div>
        <ul className="border-t border-veil/20">
          {tools.map(([k, v]) => (
            <li key={k} className="border-b border-veil/20 py-4 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <span className="block text-xl font-semibold text-bone sm:text-2xl">{t(k)}</span>
              <span className="mt-1 block text-base leading-relaxed text-mist">{t(v)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const sheet = [
  ["Sales", "₹84,000", "₹79,500"],
  ["Money received", "₹71,200", "₹74,000"],
  ["Owed by customers", "₹1,12,000", "₹99,200"],
  ["Items to reorder", "6", "4"],
  ["Returns and complaints", "3", "5"],
  ["Orders that went late", "4", "1"],
  ["Days staff were absent", "2", "2"],
  ["New customers", "11", "9"],
];

/* 11. The weekly dashboard: one sample sheet with eight lines and two weeks, how to read it, and his photo at the desk. */
export function OPDashboard() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A one-page weekly dashboard")} className="pt-20 lg:pt-24">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,7.4fr)_minmax(0,4.6fr)] lg:gap-16">
        <div>
          <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("One Sheet Every Saturday")}</motion.h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-bone/85">{t("Eight numbers are plenty. Write them on the same day every week, next to last week’s. This is a sample from a made-up shop.")}</p>
          <table className="mt-7 w-full text-left tabular-nums">
            <caption className="sr-only">{t("A sample weekly sheet with eight numbers for two weeks")}</caption>
            <thead>
              <tr className="border-b-2 border-bone text-sm text-mist">
                <th scope="col" className="pb-2 font-semibold"><span className="sr-only">{t("Number")}</span></th>
                <th scope="col" className="pb-2 text-right font-semibold">{t("This week")}</th>
                <th scope="col" className="pb-2 pl-3 text-right font-semibold">{t("Last week")}</th>
              </tr>
            </thead>
            <tbody>
              {sheet.map(([k, a, b]) => (
                <tr key={k} className="border-b border-veil/20 text-base text-bone sm:text-lg">
                  <th scope="row" className="py-3 pr-3 font-normal">{t(k)}</th>
                  <td className={`py-3 text-right font-semibold ${k === "Money received" || k === "Orders that went late" ? "text-crimson-2" : ""}`}>{a}</td>
                  <td className="py-3 pl-3 text-right text-mist">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col">
          <div className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[24rem] lg:flex-1">
            <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[50%_25%]" />
          </div>
          <h3 className="mt-6 text-lg font-semibold text-bone">{t("How to read this one")}</h3>
          <p className="mt-2 text-base leading-relaxed text-bone/85">{t("Sales went up and the money received went down, so customers now owe ₹12,800 more than last week. Four orders were late, against one. The owner has two jobs for Monday: call the people who owe him, and find out what happened to those four orders.")}</p>
        </div>
      </div>
    </section>
  );
}

const ready = ["The first one has made a profit for at least a year", "Staff follow written steps for the main tasks", "A manager can run it for a week without calling you", "You see its numbers on one sheet every week", "You have money to set up, and to run the new one for several months", "You can buy and count stock for two places"];

/* 12. A second branch: two panels of the same size. The first is lit and has him in it; the second is only a dashed outline until six things are true. */
export function OPBranch() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Before you open a second branch")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Before you open a second one" title="Can the First Run Alone?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("A second branch doubles your problems before it doubles your profit. If two or three of these are missing, put them right first.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-2 lg:gap-6">
        <motion.div {...rise(0, 40)} className="relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper sm:p-9 lg:min-h-[38rem]">
          <Image src="/images/course-business-1.webp" alt="Sagar Babar in a blue suit" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="-z-10 object-cover object-[50%_12%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] via-[#07070a]/70 via-28% to-transparent to-60%" />
          <h3 className="font-display text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.9] tracking-wide">{t("Your first branch")}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/90">{t("It should open, sell, collect and close for a week while your phone stays quiet. That week is the best proof that you are ready.")}</p>
        </motion.div>
        <motion.div {...rise(0.12, 40)} className="flex flex-col rounded-2xl border-2 border-dashed border-veil/30 p-6 sm:p-9">
          <h3 className="font-display text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.9] tracking-wide text-outline" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>{t("Your second branch")}</h3>
          <ol className="mt-auto pt-8">
            {ready.map((r, i) => (
              <li key={r} className="flex items-baseline gap-5 border-t border-veil/15 py-3.5 text-lg font-semibold leading-snug text-bone"><span aria-hidden className="w-6 shrink-0 font-display text-2xl leading-none text-crimson-2">{i + 1}</span> {t(r)}</li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

const checks: { step: string; tag: string; k: string; line: string; icon: LucideIcon; start: number; items: string[]; palette: Palette; h: string }[] = [
  { step: "Step 01", tag: "Statements 1 to 3", k: "It is written down", line: "Not only in your head", icon: NotebookPen, start: 1, items: ["I have passed the three-day test, or I know exactly what fails.", "My three most frequent tasks are on paper.", "Closing and other critical daily tasks have a checklist."], palette: ember, h: "lg:h-[420px]" },
  { step: "Step 02", tag: "Statements 4 to 7", k: "Stock and quality are in control", line: "No guessing, no surprises", icon: Package, start: 4, items: ["Important items have a number at which we order again.", "I look for dead stock at least every three months.", "I have two suppliers for every critical item.", "Quality is checked before goods leave."], palette: gold, h: "lg:h-[480px]" },
  { step: "Step 03", tag: "Statements 8 to 10", k: "You can see it from anywhere", line: "Even from a wedding in Satara", icon: ChartNoAxesColumn, start: 8, items: ["Complaints are written down and read every month.", "I see one sheet of numbers every week.", "Bills and accounts are backed up."], palette: rose, h: "lg:h-[540px]" },
];
const mistakes = ["Keeping every process in your own head", "Writing steps so long that nobody reads them", "Buying software before the process is clear", "Ordering stock by guess", "Depending on one supplier", "Settling each complaint but never the cause", "Opening a second branch to escape the first"];

function CheckCard({ i }: { i: number }) {
  const { t } = useLanguage();
  const c = checks[i];
  const hue = c.palette.accent;
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  return (
    <motion.li className={`relative h-[400px] sm:max-lg:h-[540px] [perspective:1400px] ${c.h}`} initial={{ opacity: 0, y: reduced ? 0 : 90 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.18, ease: EASE }} onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)} onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}>
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${t(c.k)}. ${c.items.map((x) => t(x)).join(" ")}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative size-full cursor-pointer rounded-2xl outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-crimson-2"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
      >
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 [backface-visibility:hidden] sm:p-7" style={{ background: `radial-gradient(120% 70% at 20% 0%, ${c.palette.via} 0%, ${c.palette.from} 50%, ${c.palette.to} 100%)` }}>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>{t(c.step)}</span>
            <span className="rounded-full border border-white/20 px-2.5 py-1 text-xs font-semibold text-paper/80">{t(c.tag)}</span>
          </div>
          <span className="mt-8 grid size-16 place-items-center rounded-2xl" style={{ background: `${hue}1f`, color: hue, boxShadow: `inset 0 0 0 1px ${hue}55` }} aria-hidden><c.icon className="size-7" strokeWidth={1.7} /></span>
          <div className="mt-auto">
            <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-[0.95] tracking-wide text-paper">{t(c.k)}</h3>
            <span className="mt-3 inline-flex rounded px-2 py-0.5 text-sm font-bold text-[#0b0a0d]" style={{ background: hue }}>{t(c.line)}</span>
            <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-paper/75"><RotateCw className="size-3.5" aria-hidden /> {t(fine ? "Hover to read the statements" : "Tap to read the statements")}</span>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7" style={{ boxShadow: `inset 0 0 0 1px ${hue}66` }}>
          <p className="text-lg font-semibold text-bone">{t("Is this true today?")}</p>
          <ol start={c.start} className="mt-3">
            {c.items.map((x, k) => (
              <li key={x} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline border-t border-veil/15 py-3 text-base leading-snug text-bone lg:text-lg lg:leading-snug">
                <span aria-hidden className="font-display text-2xl leading-none text-crimson-2">{c.start + k}</span> {t(x)}
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </motion.li>
  );
}

/* 13. Self-check: the home page's Who I Work With cards. Three flip cards rise from left to right, with the ten statements on their backs. */
export function OPCheck() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("How systemised is your business")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="3 steps, 10 statements" title="Read These Ten Slowly" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Stop at the first one that is not true. That is your work for this month. Leave the others for later.")}</p>} />
      <div className="gutter">
        <ul className="grid gap-5 md:grid-cols-3 lg:items-end lg:gap-6">
          {checks.map((c, i) => <CheckCard key={c.k} i={i} />)}
        </ul>
        <div className="mt-12 grid gap-6 border-t border-veil/25 pt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <h3 className="text-xl font-semibold text-bone sm:text-2xl">{t("Common mistakes")}</h3>
          <ul className="gap-x-16 text-base leading-relaxed text-bone/85 sm:columns-2">
            {mistakes.map((m) => (
              <li key={m} className="mb-3 break-inside-avoid">{t(m)}.</li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-4xl text-base leading-relaxed text-mist">
          {t("If you are setting up your first routines,")} <Link href="/courses/business-1.0" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("Business 1.0")}</Link> {t("has modules on technology, execution and customer service. If you have staff and the rules are forgotten after a week, the")} <Link href="/mentorship" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("6-month mentorship")}</Link> {t("will suit you better. The team calls every week to ask what was done and what slipped.")}
        </p>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function OPFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about business systems")} className="py-14 sm:py-20">
      <Faq items={opFaqs} kicker="Before you write the first page" title="Questions About Systems" intro="SOPs, software, stock and second branches, answered simply." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist">{t("The masala order, the tea, the brackets, the laundry and the weekly sheet on this page are samples with made-up numbers. Rewrite the steps in the words your own staff use.")}</p>
    </section>
  );
}
